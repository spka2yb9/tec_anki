// 今日の学習キューを作る。
//
// - 復習: 期日が来ているカード(新規以外)。期日の早い順。
// - 新規: まだ一度も学習していない語。レベル昇順で導入する(A1 → A2 → B1 → B2)。
//   同レベル内は「短い語 → アルファベット順」で、易しい語から並べる(頻度リストの代替)。
// - 日次上限は「今日すでに導入した新規数」「今日すでに答えた復習数」を差し引いて残りを出す。

import { allVocabulary, levelRank } from '../content/vocabulary'
import { isNew, type CardMap } from './srs'
import { dueReviewIds, limitTodayPlan, type TodayPlan } from './studyPlan'

import type { DailyStat } from './daily'
import type { Settings } from './settings'

export { dueReviewIds } from './studyPlan'

/** 新規導入の並び。レベル → 語の短さ → アルファベット。 */
const NEW_ORDER: readonly string[] = [...allVocabulary]
  .sort((a, b) => {
    const byLevel = levelRank(a.level) - levelRank(b.level)
    if (byLevel !== 0) return byLevel
    const byLength = a.word.length - b.word.length
    if (byLength !== 0) return byLength
    return a.word.localeCompare(b.word)
  })
  .map((entry) => entry.id)

const WORD_INDEX = new Map(allVocabulary.map((entry, index) => [entry.id, index]))

/** まだ一度も学習していない語を、導入順に並べて返す。 */
export function unseenWordIds(cards: CardMap): string[] {
  return NEW_ORDER.filter((id) => !cards[id] || isNew(cards[id]))
}

export function buildTodayPlan(cards: CardMap, settings: Settings, daily: DailyStat, now = Date.now()): TodayPlan {
  return limitTodayPlan(dueReviewIds(cards, now), unseenWordIds(cards), settings, daily)
}

/** 単語一覧の並び(レベル → アルファベット)。 */
export function listOrderIds(): string[] {
  return [...allVocabulary]
    .sort((a, b) => levelRank(a.level) - levelRank(b.level) || a.word.localeCompare(b.word))
    .map((entry) => entry.id)
}

export function orderOf(id: string): number {
  return WORD_INDEX.get(id) ?? Number.MAX_SAFE_INTEGER
}
