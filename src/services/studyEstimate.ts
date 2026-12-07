// 設定した1日の新規枚数から、未出題のカードをすべて一度出すまでの日数を見積もる。

import { grammarEntries } from '../content/grammar'
import { allVocabulary } from '../content/vocabulary'
import { shiftDate, todayString } from './dates'
import { State, type CardMap } from './srs'

export type DeckId = 'words' | 'grammar'

const CATALOG: Record<DeckId, readonly { id: string }[]> = {
  words: allVocabulary,
  grammar: grammarEntries,
}

/** まだ一度も出題していないカード(記録が無い、または New)の枚数。 */
export function unseenCards(deck: DeckId, cards: CardMap): number {
  let count = 0
  for (const entry of CATALOG[deck]) {
    const card = cards[entry.id]
    if (!card || card.cardId !== entry.id || card.state === State.New) count += 1
  }
  return count
}

export type IntroductionEstimate = {
  /** 未出題の枚数 */
  remaining: number
  /** 1日に出す新規の枚数 */
  newPerDay: number
  /** 今日すでに導入した新規の枚数 */
  newDoneToday: number
  /** すべて一度出題するまでの日数(今日に残り枠があれば今日を1日目に数える) */
  days: number
  /** 出題し終える予定日(YYYY-MM-DD) */
  finishDate: string
}

/**
 * 未出題のカードをすべて一度出すまでの日数を見積もる。
 * 新規が0枚/日で未出題が残る場合は、終わらないので null を返す。
 */
export function estimateIntroductionDays(
  remaining: number,
  newPerDay: number,
  newDoneToday = 0,
  today = todayString(),
): IntroductionEstimate | null {
  const left = Math.max(0, remaining)
  const perDay = Math.max(0, newPerDay)
  const doneToday = Math.max(0, newDoneToday)
  if (left === 0) {
    return { remaining: 0, newPerDay: perDay, newDoneToday: doneToday, days: 0, finishDate: today }
  }
  if (perDay === 0) return null

  const todaySlots = Math.max(0, perDay - doneToday)
  if (todaySlots >= left) {
    return { remaining: left, newPerDay: perDay, newDoneToday: doneToday, days: 1, finishDate: today }
  }

  const afterToday = left - todaySlots
  if (todaySlots > 0) {
    const days = 1 + Math.ceil(afterToday / perDay)
    return { remaining: left, newPerDay: perDay, newDoneToday: doneToday, days, finishDate: shiftDate(today, days - 1) }
  }

  // 今日の新規枠はもう使い切っているので、明日から数える。
  const days = Math.ceil(afterToday / perDay)
  return { remaining: left, newPerDay: perDay, newDoneToday: doneToday, days, finishDate: shiftDate(today, days) }
}
