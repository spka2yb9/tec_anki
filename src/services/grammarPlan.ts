import { grammarById, grammarEntries } from '../content/grammar'
import { dateString } from './dates'
import type { DailyStat } from './daily'
import type { Settings } from './settings'
import { isNew, type CardMap } from './srs'
import { dueReviewIds, limitTodayPlan } from './studyPlan'

export function buildGrammarPlan(cards: CardMap, settings: Settings, daily: DailyStat, now = Date.now()) {
  const due = dueReviewIds(cards, now).filter((id) => grammarById.has(id))
  // 同じ期日の中では忘れた回数や難易度が高いカードを先に復習する。
  due.sort((a, b) =>
    dateString(new Date(cards[a].dueAt)).localeCompare(dateString(new Date(cards[b].dueAt))) ||
    cards[b].lapses - cards[a].lapses ||
    cards[b].difficulty - cards[a].difficulty,
  )
  const unseen = grammarEntries
    .filter(({ id }) => !cards[id] || isNew(cards[id]))
    .map(({ id }) => id)
  const remaining = Math.max(0, settings.reviewsPerDay - daily.reviews)
  const newLimit = settings.reviewsPerDay > 0 && due.length > 0 && due.length >= remaining
    ? 0
    : settings.reviewsPerDay > 0 && due.length * 2 >= settings.reviewsPerDay
      ? Math.ceil(settings.newPerDay / 2)
      : settings.newPerDay
  return {
    ...limitTodayPlan(due, unseen, settings, daily, newLimit),
    resumableNewIds: unseen.slice(0, Math.max(0, settings.newPerDay - daily.newCards)),
  }
}
