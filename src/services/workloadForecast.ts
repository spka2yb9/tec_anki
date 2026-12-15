import { fnv1aMulberry32Rng } from 'ts-fsrs'
import { statFor, type DailyMap } from './daily'
import { dateString, shiftDate } from './dates'
import { compareGrammarReviews, grammarNewLimit, unseenGrammarIds } from './grammarPlan'
import { unseenWordIds } from './queue'
import type { Settings } from './settings'
import { getCardScheduler, isNew, Rating, requeueAfterMs, restoreScheduledCard, type CardMap, type ReviewGrade, type SchedulerCard } from './srs'
import { ratingTotals } from './stats'
import { estimateIntroductionDays, type DeckId } from './studyEstimate'

export const WORKLOAD_PERIODS = [7, 30, 90, 180, 365] as const
export const WORKLOAD_TRIALS = 8
const SECONDS_PER_ANSWER = 30
const INITIAL_RATINGS = { again: 4, hard: 3, good: 11, easy: 2 }
const MIN_RATING_HISTORY = 20

export type WorkloadDeckSnapshot = { cards: CardMap; daily: DailyMap; settings: Settings }
export type WorkloadForecastInput = { today: string; days: number; words: WorkloadDeckSnapshot; grammar: WorkloadDeckSnapshot }

export type WorkloadDay = {
  date: string
  newCards: number
  neededReviews: number
  reviews: number
  expectedCards: number
  minutes: number
  reviewLimit: number
  backlog: number
  overLimit: boolean
}

export type WorkloadForecast = {
  days: WorkloadDay[]
  averageReviews: number
  peakReviews: number
  overLimitDays: number
  backlog: number
  allIntroduced: boolean
  finishDate: string | null
  finishEstimated: boolean
  usedInitialRatings: boolean
  secondsPerAnswer: number
}

export type WorkloadForecastResult = Record<'words' | 'grammar' | 'all', WorkloadForecast>

type CardScheduler = Awaited<ReturnType<typeof getCardScheduler>>
type DueCard = { card: SchedulerCard; dueAt: number; date: string }
type SimulatedDay = { newCards: number; reviews: number; backlog: number }
type RatingModel = ReturnType<typeof buildRatingModel>

const CATALOG = { words: new Set(unseenWordIds({})), grammar: new Set(unseenGrammarIds({})) }

function buildRatingModel(daily: DailyMap) {
  const actual = ratingTotals(daily)
  const correct = actual.hard + actual.good + actual.easy
  const useInitial = correct + actual.again < MIN_RATING_HISTORY
  const again = actual.again + INITIAL_RATINGS.again
  const hard = actual.hard + INITIAL_RATINGS.hard
  const good = actual.good + INITIAL_RATINGS.good
  const easy = actual.easy + INITIAL_RATINGS.easy
  return { useInitial, again: again / (again + hard + good + easy), hard: hard / (hard + good + easy), good: good / (hard + good + easy) }
}

function sampleGrade(model: RatingModel, card: SchedulerCard, trial: number, recall?: number): ReviewGrade {
  // 同じカードの同じ回答回数には、期間・設定が異なっても同じ乱数を使う。
  const draw = fnv1aMulberry32Rng(`${card.cardId}:${card.reps}:${trial}`)()
  const forget = recall === undefined ? model.again : 0.75 * (1 - recall) + 0.25 * model.again
  if (draw < forget) return Rating.Again
  const correctDraw = (draw - forget) / (1 - forget)
  if (correctDraw < model.hard) return Rating.Hard
  return correctDraw < model.hard + model.good ? Rating.Good : Rating.Easy
}

function groupDueCard(buckets: Map<string, DueCard[]>, item: DueCard, day = item.date) {
  const bucket = buckets.get(day)
  if (bucket) bucket.push(item)
  else buckets.set(day, [item])
}

/** 短期ステップを期日の早い順に出す。大量の新規を一度に学んでも挿入・取り出しは対数時間。 */
class LearningQueue {
  items: DueCard[] = []

  add(card: DueCard) {
    const items = this.items
    let index = items.length
    items.push(card)
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2)
      if (items[parent].dueAt <= card.dueAt) break
      items[index] = items[parent]
      index = parent
    }
    items[index] = card
  }

  take(): DueCard {
    const items = this.items
    const first = items[0]
    const last = items.pop()!
    if (!items.length) return first
    let index = 0
    while (index * 2 + 1 < items.length) {
      let child = index * 2 + 1
      if (child + 1 < items.length && items[child + 1].dueAt < items[child].dueAt) child += 1
      if (last.dueAt <= items[child].dueAt) break
      items[index] = items[child]
      index = child
    }
    items[index] = last
    return first
  }
}

function startOfStudy(date: string): Date {
  return new Date(`${date}T18:00:00`)
}

function simulateTrial(
  deck: DeckId,
  scheduler: CardScheduler,
  snapshot: WorkloadDeckSnapshot,
  scheduled: Map<string, DueCard[]>,
  newIds: readonly string[],
  model: RatingModel,
  calendar: readonly { date: string; at: Date }[],
  trial: number,
) {
  const settings = snapshot.settings
  const today = calendar[0].date
  const doneToday = statFor(snapshot.daily, today)
  const buckets = new Map([...scheduled].map(([date, cards]) => [date, [...cards]]))
  const grammar = deck === 'grammar'
  const compareDue = (a: DueCard, b: DueCard) => (grammar ? compareGrammarReviews(a.card, b.card, a.date, b.date) : 0) ||
    a.dueAt - b.dueAt || a.card.cardId.localeCompare(b.card.cardId)
  let backlog: DueCard[] = []
  let newCursor = 0
  let completion = newIds.length === 0 ? today : null
  const rows: SimulatedDay[] = []

  for (const { date, at } of calendar) {
    const stillDue = buckets.get(date) ?? []
    buckets.delete(date)
    const pending = backlog.length ? [...backlog, ...stillDue] : stillDue
    // 復習を休止している日は枚数だけ繰り越し、不要な全件ソートを避ける。
    if (settings.reviewsPerDay > 0 && stillDue.length > 0) {
      pending.sort(compareDue)
    }
    const firstDay = date === today
    const alreadyReviewed = firstDay ? doneToday.reviews : 0
    const alreadyIntroduced = firstDay ? doneToday.newCards : 0
    const effectiveReviewLimit = Math.max(0, settings.reviewsPerDay - alreadyReviewed)
    const effectiveNewLimit = Math.max(0, settings.newPerDay - alreadyIntroduced)
    const repeats = new LearningQueue()
    const deferred: DueCard[] = []
    let newCards = 0
    let reviews = 0
    let dueCursor = 0
    let sessionAt = at

    const study = (card: SchedulerCard, when: Date, initial: boolean) => {
      const recall = initial ? undefined : scheduler.retrievability(card, when)
      const next = scheduler.review(card, sampleGrade(model, card, trial, recall), when)
      const item = { card: next, dueAt: next.dueAt.getTime(), date: dateString(next.dueAt) }
      if (item.date > date) groupDueCard(buckets, item)
      else if (requeueAfterMs(next, when.getTime()) !== null) repeats.add(item)
      else deferred.push(item)
    }

    // 文法では復習が片付いた後、抑制されていた通常の新規枠が再び使える。
    for (;;) {
      const dueCount = pending.length - dueCursor
      const newLimit = grammar ? grammarNewLimit(settings, dueCount, alreadyReviewed + reviews) : settings.newPerDay
      const introduce = Math.min(newLimit, effectiveNewLimit - newCards, newIds.length - newCursor)
      const review = Math.min(dueCount, Math.max(0, effectiveReviewLimit - reviews))
      if (introduce === 0 && review === 0) break

      for (let i = 0; i < introduce; i += 1) {
        const id = newIds[newCursor++]
        const saved = snapshot.cards[id]
        const card = saved?.cardId === id ? restoreScheduledCard(saved) : scheduler.newCard(id, sessionAt)
        study(card, sessionAt, true)
      }
      newCards += introduce
      for (let i = 0; i < review; i += 1) {
        const item = pending[dueCursor++]
        if (item.dueAt > sessionAt.getTime()) sessionAt = new Date(item.dueAt)
        study(item.card, sessionAt, false)
      }
      reviews += review

      // 単語は通常どおりセッション内の短期再出題を継続し、文法は復習上限を適用する。
      while (repeats.items.length > 0 && (!grammar || reviews < effectiveReviewLimit)) {
        const item = repeats.take()
        if (item.dueAt > sessionAt.getTime()) sessionAt = new Date(item.dueAt)
        study(item.card, sessionAt, false)
        reviews += 1
      }
    }

    backlog = [...pending.slice(dueCursor), ...deferred, ...repeats.items]
    // 翌日に新着が無い場合でも、積み残した短期カードを通常の優先順に戻す。
    if (settings.reviewsPerDay > 0 && (deferred.length > 0 || repeats.items.length > 0)) {
      backlog.sort(compareDue)
    }
    if (!completion && newCursor === newIds.length) completion = date
    rows.push({ newCards, reviews, backlog: backlog.length })
  }

  // 文法の完了が予測期間の外なら、終盤30日の新規学習ペースを使う概算。
  const recent = rows.slice(-30)
  const introductionRate = recent.reduce((total, row) => total + row.newCards, 0) / recent.length
  const nextDate = shiftDate(calendar.at(-1)!.date, 1)
  const remaining = newIds.length - newCursor
  const estimate = completion || !grammar ? null : estimateIntroductionDays(remaining, introductionRate, 0, nextDate)
  return { rows, completion, projected: estimate?.finishDate ?? null }
}

export function summarizeWorkload(days: WorkloadDay[]): Pick<WorkloadForecast, 'averageReviews' | 'peakReviews' | 'overLimitDays' | 'backlog'> {
  return {
    averageReviews: days.length ? days.reduce((sum, day) => sum + day.neededReviews, 0) / days.length : 0,
    peakReviews: Math.max(0, ...days.map((day) => day.neededReviews)),
    overLimitDays: days.filter((day) => day.overLimit).length,
    backlog: days.at(-1)?.backlog ?? 0,
  }
}

export async function simulateDeckWorkload(deck: DeckId, snapshot: WorkloadDeckSnapshot, today: string, days: number): Promise<WorkloadForecast> {
  const calendar = Array.from({ length: Math.max(1, Math.min(days, 365)) }, (_, offset) => {
    const date = shiftDate(today, offset)
    return { date, at: startOfStudy(date) }
  })
  const known = Object.fromEntries(Object.entries(snapshot.cards).filter(([id, card]) => card?.cardId === id && CATALOG[deck].has(id)))
  const newIds = deck === 'grammar' ? unseenGrammarIds(known) : unseenWordIds(known)
  const scheduled = new Map<string, DueCard[]>()
  for (const card of Object.values(known)) {
    const dueAt = Date.parse(card.dueAt)
    if (isNew(card) || !Number.isFinite(dueAt)) continue
    const date = dateString(new Date(dueAt))
    groupDueCard(scheduled, { card: restoreScheduledCard(card), dueAt, date }, date < today ? today : date)
  }
  const model = buildRatingModel(snapshot.daily)
  const scheduler = await getCardScheduler()
  const trials = Array.from({ length: WORKLOAD_TRIALS }, (_, trial) => simulateTrial(deck, scheduler, snapshot, scheduled, newIds, model, calendar, trial))
  const rows = calendar.map(({ date }, index): WorkloadDay => {
    const average = (key: keyof SimulatedDay) => trials.reduce((sum, trial) => sum + trial.rows[index][key], 0) / WORKLOAD_TRIALS
    const newCards = average('newCards')
    const reviews = average('reviews')
    const backlog = average('backlog')
    const neededReviews = reviews + backlog
    const reviewLimit = Math.max(0, snapshot.settings.reviewsPerDay - (index === 0 ? statFor(snapshot.daily, today).reviews : 0))
    const expectedCards = newCards + reviews
    return { date, newCards, neededReviews, reviews, expectedCards, minutes: expectedCards * SECONDS_PER_ANSWER / 60, reviewLimit, backlog, overLimit: neededReviews > reviewLimit }
  })

  const finishDates = trials.flatMap(({ completion, projected }) => completion ?? projected ?? []).sort()
  const finishDate = deck === 'words'
    ? estimateIntroductionDays(newIds.length, snapshot.settings.newPerDay, statFor(snapshot.daily, today).newCards, today)?.finishDate ?? null
    : finishDates.length > WORKLOAD_TRIALS / 2 ? finishDates[Math.floor(WORKLOAD_TRIALS / 2)] : null
  return {
    days: rows,
    ...summarizeWorkload(rows),
    allIntroduced: newIds.length === 0,
    finishDate,
    finishEstimated: deck === 'grammar' && newIds.length > 0 && trials.some(({ completion }) => !completion),
    usedInitialRatings: model.useInitial,
    secondsPerAnswer: SECONDS_PER_ANSWER,
  }
}

export function combineWorkloads(words: WorkloadForecast, grammar: WorkloadForecast): WorkloadForecast {
  const days = words.days.map((word, index): WorkloadDay => {
    const rule = grammar.days[index]
    return {
      date: word.date,
      newCards: word.newCards + rule.newCards,
      neededReviews: word.neededReviews + rule.neededReviews,
      reviews: word.reviews + rule.reviews,
      expectedCards: word.expectedCards + rule.expectedCards,
      minutes: word.minutes + rule.minutes,
      reviewLimit: word.reviewLimit + rule.reviewLimit,
      backlog: word.backlog + rule.backlog,
      overLimit: word.overLimit || rule.overLimit,
    }
  })
  return {
    days,
    ...summarizeWorkload(days),
    allIntroduced: words.allIntroduced && grammar.allIntroduced,
    finishDate: words.finishDate && grammar.finishDate ? [words.finishDate, grammar.finishDate].sort().at(-1)! : null,
    finishEstimated: words.finishEstimated || grammar.finishEstimated,
    usedInitialRatings: words.usedInitialRatings || grammar.usedInitialRatings,
    secondsPerAnswer: SECONDS_PER_ANSWER,
  }
}

export async function simulateWorkload(
  { today, days, words, grammar }: WorkloadForecastInput,
  reuse: Partial<Pick<WorkloadForecastResult, 'words' | 'grammar'>> = {},
): Promise<WorkloadForecastResult> {
  const matchingForecast = (result?: WorkloadForecast) =>
    result?.days.length === days && result.days[0]?.date === today ? result : undefined
  const [wordResult, grammarResult] = await Promise.all([
    matchingForecast(reuse.words) ?? simulateDeckWorkload('words', words, today, days),
    matchingForecast(reuse.grammar) ?? simulateDeckWorkload('grammar', grammar, today, days),
  ])
  return { words: wordResult, grammar: grammarResult, all: combineWorkloads(wordResult, grammarResult) }
}
