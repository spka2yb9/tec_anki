import { advanceSession, startSession, type SessionState } from './session'
import type { Settings } from './settings'
import { isLearningState, isNew, type CardMap, type StoredCard } from './srs'
import { sessionIds, type TodayPlan } from './studyPlan'

export type StudyRun = {
  session: SessionState
  revealed: boolean
  /** 追加学習中の当日上限、またはその日の追加学習を終えた印。 */
  additional?: Settings | 'completed'
}

export type SavedStudy = StudyRun & {
  date: string
  updatedAt: number
  observed: Record<string, string>
}

function pendingIds(session: SessionState): string[] {
  return [...(session.current ? [session.current] : []), ...session.queue, ...session.learning.map(({ id }) => id)]
}

export function cardRevision(card: StoredCard | undefined): string {
  return card && !isNew(card) ? `${card.lastReviewAt}:${card.reps}:${card.state}:${card.dueAt}` : ''
}

export function snapshotStudy(run: StudyRun, date: string, cards: CardMap): SavedStudy {
  return {
    ...run,
    date,
    updatedAt: Date.now(),
    observed: Object.fromEntries(pendingIds(run.session).map((id) => [id, cardRevision(cards[id])])),
  }
}

export function resumeStudy(
  saved: SavedStudy | null,
  plan: TodayPlan,
  date: string,
  cards: CardMap,
  canStudy: (id: string) => boolean,
  canRepeat: boolean,
  now: number,
): StudyRun {
  if (saved?.date !== date || !Array.isArray(saved.session?.queue) || !Array.isArray(saved.session?.learning)) {
    return { session: startSession(sessionIds(plan)), revealed: false }
  }
  const { session } = saved
  const resumableNew = plan.resumableNewIds ?? plan.newIds
  const eligible = new Set([...plan.reviewIds, ...resumableNew])
  const unchanged = (id: string) => canStudy(id) && saved.observed?.[id] === cardRevision(cards[id])
  const learning = canRepeat ? session.learning.filter(({ id }) => unchanged(id)) : []
  let queue = session.queue.filter((id) => eligible.has(id) && unchanged(id))
  const current = session.current
  if (plan.resumableNewIds && !session.finished) {
    // 教材追加と端末間の同期で未学習の前提が増えた場合は、先にそのカードを補う。
    const selected = new Set(pendingIds(session))
    const lastSelected = resumableNew.findLastIndex((id) => selected.has(id))
    const orderedNew = resumableNew.slice(0, lastSelected + 1)
    const pendingNew = new Set(resumableNew)
    queue = [...orderedNew.filter((id) => id !== current), ...queue.filter((id) => !pendingNew.has(id))]
    if (current && pendingNew.has(current) && current !== orderedNew[0]) {
      queue = [...orderedNew, ...queue.filter((id) => !pendingNew.has(id))]
      return { session: advanceSession({ ...session, current: null, queue, learning }, now), revealed: false }
    }
  }
  const storedCurrent = current === null ? undefined : cards[current]
  const earlyRepeat = canRepeat && storedCurrent && isLearningState(storedCurrent) &&
    Date.parse(storedCurrent.dueAt) > now
  const hasCurrent = current !== null && unchanged(current) && (eligible.has(current) || earlyRepeat)
  if (hasCurrent) return { session: { ...session, queue, learning }, revealed: saved.revealed === true }
  if (session.finished) return { session, revealed: false }

  // 前の端末で回答済みになった項目は二重に数えず、残りの項目から再開する。
  return { session: advanceSession({ ...session, current: null, queue, learning }, now), revealed: false }
}
