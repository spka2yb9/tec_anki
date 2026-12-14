import { isDue, type CardMap } from './srs'
import type { DailyStat } from './daily'
import type { Settings } from './settings'

/** 期日が来ている復習カード。期日が早い順。 */
export function dueReviewIds(cards: CardMap, now: number = Date.now()): string[] {
  return Object.entries(cards)
    .filter(([, card]) => isDue(card, now))
    .sort((a, b) => new Date(a[1].dueAt).getTime() - new Date(b[1].dueAt).getTime())
    .map(([id]) => id)
}

export type TodayPlan = {
  /** 今日の復習(上限で切った後) */
  reviewIds: string[]
  /** 今日の新規(上限で切った後) */
  newIds: string[]
  /** 中断前に選出されたカードの再開用。新規を抑える条件だけ除いた候補。 */
  resumableNewIds?: string[]
  /** 上限に関係なく、いま期日が来ている復習の総数 */
  dueTotal: number
  /** 上限に関係なく、残っている未学習語の総数 */
  unseenTotal: number
  /** 今日すでに答えた復習数 */
  reviewsDone: number
  /** 今日すでに導入した新規数 */
  newDone: number
}

/** セッションの出題順。新規と復習を1本のキューにまとめ、新規から出す。 */
export function sessionIds(plan: TodayPlan): string[] {
  return [...plan.newIds, ...plan.reviewIds]
}

export function limitTodayPlan(
  due: string[],
  unseen: string[],
  settings: Settings,
  daily: DailyStat,
  newLimit = settings.newPerDay,
): TodayPlan {
  const reviewSlots = Math.max(0, settings.reviewsPerDay - daily.reviews)
  const newSlots = Math.max(0, Math.min(newLimit, settings.newPerDay - daily.newCards))
  return {
    reviewIds: due.slice(0, reviewSlots),
    newIds: unseen.slice(0, newSlots),
    dueTotal: due.length,
    unseenTotal: unseen.length,
    reviewsDone: daily.reviews,
    newDone: daily.newCards,
  }
}
