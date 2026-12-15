import { grammarById, grammarEntries } from '../content/grammar'
import { dateString } from './dates'
import type { DailyStat } from './daily'
import type { Settings } from './settings'
import { isNew, type CardMap, type StoredCard } from './srs'
import { dueReviewIds, limitTodayPlan } from './studyPlan'

/** 同じ期日の中では忘れた回数や難易度が高いカードを先に復習する。 */
export function compareGrammarReviews(a: Pick<StoredCard, 'lapses' | 'difficulty'>, b: Pick<StoredCard, 'lapses' | 'difficulty'>, dateA: string, dateB: string): number {
  return (dateA < dateB ? -1 : dateA > dateB ? 1 : 0) || b.lapses - a.lapses || b.difficulty - a.difficulty
}

export function unseenGrammarIds(cards: CardMap): string[] {
  return grammarEntries.filter(({ id }) => !cards[id] || isNew(cards[id])).map(({ id }) => id)
}

export function grammarNewLimit(settings: Settings, dueCount: number, reviewsDone: number): number {
  const remaining = Math.max(0, settings.reviewsPerDay - reviewsDone)
  return settings.reviewsPerDay > 0 && dueCount > 0 && dueCount >= remaining
    ? 0
    : settings.reviewsPerDay > 0 && dueCount * 2 >= settings.reviewsPerDay
      ? Math.ceil(settings.newPerDay / 2)
      : settings.newPerDay
}

export function buildGrammarPlan(cards: CardMap, settings: Settings, daily: DailyStat, now = Date.now()) {
  const due = dueReviewIds(cards, now).filter((id) => grammarById.has(id))
  due.sort((a, b) => compareGrammarReviews(cards[a], cards[b], dateString(new Date(cards[a].dueAt)), dateString(new Date(cards[b].dueAt))))
  const unseen = unseenGrammarIds(cards)
  const newLimit = grammarNewLimit(settings, due.length, daily.reviews)
  return {
    ...limitTodayPlan(due, unseen, settings, daily, newLimit),
    resumableNewIds: unseen.slice(0, Math.max(0, settings.newPerDay - daily.newCards)),
  }
}
