import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { getCards, saveCards } from '../services/cards'
import { getSettings, type Settings } from '../services/settings'
import { todayStat, recordReview, type DailyStat } from '../services/daily'
import { recordStudyDay } from '../services/studyDays'
import { dateString } from '../services/dates'
import {
  newCard, previewGrades, reviewCard, requeueAfterMs, isNew, Rating,
  type CardMap, type GradePreview, type ReviewGrade, type StoredCard,
} from '../services/srs'
import { completeCard, continueNow, remainingCount, startSession } from '../services/session'
import { cardRevision, resumeStudy, snapshotStudy, type SavedStudy, type StudyRun } from '../services/studyResume'
import { sessionIds, type TodayPlan } from '../services/studyPlan'
import { loadJson, saveJson, type DeckKeys } from '../services/storage'
import { flushPush, PROGRESS_SYNCED_EVENT } from '../services/sync'
import { NORMAL_RATE, speechService } from '../services/speech'
import { ListeningPrompt } from '../components/ListeningMode'

const STUDY_SAVED_EVENT = 'anki-study-saved'

const RATING_BUTTONS = [
  { grade: Rating.Again, key: '1', label: 'もう一度', tone: 'again' },
  { grade: Rating.Hard, key: '2', label: '難しい', tone: 'hard' },
  { grade: Rating.Good, key: '3', label: '普通', tone: 'good' },
  { grade: Rating.Easy, key: '4', label: '簡単', tone: 'easy' },
] as const

export type StudyDeck = {
  keys: DeckKeys
  title: string
  listUrl: string
  listLabel: string
  progressLink?: { to: string; label: string }
  /** 学習ステップの再出題にも1日の復習上限を適用する。 */
  limitRepeats?: boolean
  startNote?: (plan: TodayPlan) => ReactNode
  hasCard: (id: string) => boolean
  plan: (cards: CardMap, settings: Settings, daily: DailyStat, now: number) => TodayPlan
  presentation: (id: string, stored?: StoredCard) => {
    front: ReactNode
    back: ReactNode
    hint: string
    audio?: string
  } | undefined
}

function readStudy(deck: StudyDeck, now = new Date()) {
  const date = dateString(now)
  const cards = getCards(deck.keys.cards)
  const saved = loadJson<SavedStudy | null>(deck.keys.session, null)
  const settings = getSettings(deck.keys.settings)
  const daily = todayStat(now, deck.keys.daily)
  const knownCards = Object.fromEntries(Object.entries(cards).filter(([id]) => deck.hasCard(id)))
  const regularPlan = deck.plan(knownCards, settings, daily, now.getTime())
  const additional = saved?.date === date ? saved.additional : undefined
  const activeLimits = additional === 'completed' ? undefined : additional
  const planAdditional = (limits: Settings): TodayPlan => {
    const plan = deck.plan(knownCards, limits, daily, now.getTime())
    // 文法の通常出題で復習量に応じて抑えた新規も、追加枠では前提順に出す。
    return { ...plan, newIds: plan.resumableNewIds ?? plan.newIds }
  }
  const plan = activeLimits ? planAdditional(activeLimits) : regularPlan
  const canRepeat = !deck.limitRepeats || daily.reviews < (activeLimits ?? settings).reviewsPerDay
  const resumed = resumeStudy(saved, plan, date, cards, deck.hasCard, canRepeat, now.getTime())
  let run: StudyRun = { ...resumed, additional }
  if (run.session.finished) {
    if (activeLimits) {
      run = { ...run, additional: 'completed' }
    } else if (sessionIds(regularPlan).length > 0) {
      // 文法では、復習を終えると通常の新規枠が出題できる場合がある。
      run = { ...run, session: startSession(sessionIds(regularPlan)) }
    }
  }

  let offer: { limits: Settings; plan: TodayPlan } | null = null
  if (run.session.finished && !run.additional && daily.newCards + daily.reviews > 0) {
    const limits = {
      newPerDay: daily.newCards + Math.floor(settings.newPerDay / 3),
      reviewsPerDay: daily.reviews + Math.floor(settings.reviewsPerDay / 3),
    }
    const extraPlan = planAdditional(limits)
    if (sessionIds(extraPlan).length > 0) offer = { limits, plan: extraPlan }
  }
  return { date, cards, run, plan: regularPlan, offer, started: !deck.startNote || saved?.date === date }
}

export function Study({ deck, listening = false, modeControl }: {
  deck: StudyDeck
  listening?: boolean
  modeControl?: ReactNode
}) {
  const [initial] = useState(() => readStudy(deck))
  const [run, setRun] = useState(initial.run)
  const [plan, setPlan] = useState(initial.plan)
  const [offer, setOffer] = useState(initial.offer)
  const [started, setStarted] = useState(initial.started)
  const [prepared, setPrepared] = useState<{
    id: string; answered: number; card: StoredCard; grades: Record<ReviewGrade, GradePreview>
  } | null>(null)
  const [busy, setBusy] = useState(false)
  const [tick, setTick] = useState(Date.now)
  const [error, setError] = useState('')
  const cardsRef = useRef(initial.cards)
  const runRef = useRef(initial.run)
  const dateRef = useRef(initial.date)
  const answering = useRef(false)
  const { session, revealed } = run
  const isAdditional = Boolean(run.additional && run.additional !== 'completed')
  const currentId = started ? session.current : null
  const waitUntil = session.waitUntil
  const ready = prepared?.id === currentId && prepared.answered === session.answered ? prepared : null
  const content = currentId ? deck.presentation(currentId, ready?.card) : undefined
  const listeningPrompt = listening && !revealed ? content?.audio : undefined

  const saveRun = useCallback((next: StudyRun) => {
    runRef.current = next
    setRun(next)
    saveJson(deck.keys.session, snapshotStudy(next, dateRef.current, cardsRef.current))
  }, [deck])

  const applyStudy = useCallback((next: ReturnType<typeof readStudy>) => {
    dateRef.current = next.date
    cardsRef.current = next.cards
    runRef.current = next.run
    setRun(next.run)
    setPlan(next.plan)
    setOffer(next.offer)
    setStarted(next.started)
    // prepared は残す。同じカードなら再マウントせず、同期のたびにリスニング音声を再生し直さない。
    // 別のカードや回答回数なら ready が外れ、カードの再読込は下の effect が run.session の変化で行う。
    setError('')
  }, [])

  const refresh = useCallback(() => applyStudy(readStudy(deck)), [applyStudy, deck])

  useEffect(() => {
    const onProgress = (event: Event) => {
      if (answering.current) return
      if (event instanceof StorageEvent && !Object.values(deck.keys).includes(event.key ?? '')) return
      if (event instanceof CustomEvent && event.detail !== deck.keys.session) return
      refresh()
    }
    window.addEventListener(PROGRESS_SYNCED_EVENT, onProgress)
    window.addEventListener('storage', onProgress)
    window.addEventListener(STUDY_SAVED_EVENT, onProgress)
    return () => {
      window.removeEventListener(PROGRESS_SYNCED_EVENT, onProgress)
      window.removeEventListener('storage', onProgress)
      window.removeEventListener(STUDY_SAVED_EVENT, onProgress)
    }
  }, [deck, refresh])

  useEffect(() => {
    if (!currentId) return
    let cancelled = false
    void (async () => {
      try {
        const card = cardsRef.current[currentId] ?? await newCard(currentId)
        const grades = await previewGrades(card)
        if (!cancelled) setPrepared({ id: currentId, answered: session.answered, card, grades })
      } catch {
        if (!cancelled) setError('カードを読み込めませんでした。もう一度読み込んでください。')
      }
    })()
    return () => { cancelled = true }
  }, [currentId, session.answered, run.session])

  const advanceWaiting = useCallback(() => {
    if (dateRef.current !== dateString(new Date())) return refresh()
    saveRun({ ...runRef.current, session: continueNow(runRef.current.session), revealed: false })
  }, [refresh, saveRun])

  useEffect(() => {
    if (!started || currentId !== null || waitUntil === null) return
    const timer = setInterval(() => {
      const now = Date.now()
      setTick(now)
      if (now >= waitUntil && runRef.current.session.waitUntil === waitUntil) advanceWaiting()
    }, 500)
    return () => clearInterval(timer)
  }, [advanceWaiting, currentId, started, waitUntil])

  const reveal = useCallback(() => {
    if (dateRef.current !== dateString(new Date())) return refresh()
    saveRun({ ...runRef.current, revealed: true })
  }, [refresh, saveRun])

  const start = useCallback((mode: 'regular' | 'additional' = 'regular') => {
    const next = readStudy(deck)
    if (mode === 'additional') {
      if (!next.offer) return applyStudy(next)
      const { plan, limits } = next.offer
      next.run = { session: startSession(sessionIds(plan)), revealed: false, additional: limits }
      next.offer = null
    }
    if (listening && !next.run.session.finished && !next.run.revealed) speechService.prepare?.()
    applyStudy({ ...next, started: true })
    saveRun(next.run)
  }, [applyStudy, deck, listening, saveRun])

  const rate = useCallback(async (grade: ReviewGrade) => {
    if (!ready || !revealed || answering.current) return
    const at = new Date()
    const date = dateString(at)
    if (date !== dateRef.current) return refresh()
    const keys = deck.keys
    const id = ready.id
    const wasNew = isNew(ready.card)
    if (listening) speechService.prepare?.()

    answering.current = true
    setBusy(true)
    setError('')
    try {
      const next = await reviewCard(ready.card, grade, at)
      const cards = getCards(keys.cards)
      const daily = todayStat(at, keys.daily)
      const active = runRef.current
      const additional = active.additional
      const settings = additional && additional !== 'completed' ? additional : getSettings(keys.settings)
      if (
        cardRevision(cards[id]) !== cardRevision(ready.card) ||
        (wasNew && daily.newCards >= settings.newPerDay) ||
        (!wasNew && deck.limitRepeats && daily.reviews >= settings.reviewsPerDay)
      ) return refresh()
      cardsRef.current = { ...cards, [id]: next }
      saveCards(cardsRef.current, keys.cards)
      const stat = recordReview(grade, wasNew, at, keys.daily)
      recordStudyDay(date, keys.studyDays)
      const limited = deck.limitRepeats && stat.reviews >= settings.reviewsPerDay
      const delta = limited ? null : requeueAfterMs(next, at.getTime())
      const remaining = limited ? {
        ...active.session,
        learning: [],
        queue: active.session.queue.filter((cardId) => {
          const card = cardsRef.current[cardId]
          return !card || isNew(card)
        }),
      } : active.session
      saveRun({ ...active, session: completeCard(remaining, delta === null ? null : at.getTime() + delta, at.getTime()), revealed: false })
      if (runRef.current.session.finished) {
        start()
        flushPush()
      }
      setTick(Date.now())
      window.dispatchEvent(new CustomEvent(STUDY_SAVED_EVENT, { detail: keys.session }))
    } catch {
      setError('回答を保存できませんでした。もう一度お試しください。')
    } finally {
      answering.current = false
      setBusy(false)
    }
  }, [deck, listening, ready, refresh, revealed, saveRun, start])

  const audio = content?.audio
  useEffect(() => {
    if (!ready) return
    let playedFromKeyboard = false
    const onKey = (e: KeyboardEvent) => {
      if (
        e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented ||
        (e.target instanceof Element && e.target.closest('input, select, textarea, [contenteditable]'))
      ) return
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) {
        if (e.target instanceof Element && e.target.closest('button, a, summary')) return
        e.preventDefault()
        reveal()
      }
      if (!revealed) return
      if (audio && e.key.toLowerCase() === 'r') {
        e.preventDefault()
        playedFromKeyboard = true
        void Promise.resolve(speechService.speak(audio, { rate: NORMAL_RATE })).catch(() => {})
      }
      const found = RATING_BUTTONS.find((button) => button.key === e.key)
      if (found) {
        e.preventDefault()
        void rate(found.grade)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      if (playedFromKeyboard) speechService.stop()
    }
  }, [audio, ready, revealed, rate, reveal])

  if (!started || session.finished) {
    const additionalCompleted = run.additional === 'completed' && session.finished
    let title = session.finished ? '出題するカードがありません' : '今日の学習'
    if (offer) title = '今日の学習が完了しました'
    if (additionalCompleted) title = '今日の追加学習が完了しました'
    return (
      <section className="page study-page" aria-label={deck.title}>
        <div className="study-complete">
          <h2>{title}</h2>
          {offer ? (
            <p>追加で新規 {offer.plan.newIds.length}枚・復習 {offer.plan.reviewIds.length}枚を学習できます。</p>
          ) : !additionalCompleted && deck.startNote?.(plan)}
          <div className="home-actions">
            {offer && (
              <button type="button" className="btn-primary btn-large" onClick={() => start('additional')}>
                追加学習を始める
              </button>
            )}
            {!session.finished && (
              <button type="button" className="btn-primary btn-large" onClick={() => start()}>
                学習を始める
              </button>
            )}
            <Link className="btn-secondary btn-large" to={deck.listUrl}>{deck.listLabel}</Link>
            {deck.progressLink && (
              <Link className="btn-secondary btn-large" to={deck.progressLink.to}>{deck.progressLink.label}</Link>
            )}
            {modeControl}
          </div>
        </div>
      </section>
    )
  }

  const remaining = remainingCount(session)
  const progress = Math.max(0, Math.min(100, (1 - remaining / Math.max(session.total, 1)) * 100))
  const waiting = currentId === null && waitUntil !== null
  const seconds = waitUntil === null ? 0 : Math.max(0, Math.ceil((waitUntil - tick) / 1000))

  return (
    <section className="page study-page" aria-label={deck.title}>
      <div className="study-head">
        <div className="study-progress-text">
          <span>{isAdditional && '追加学習 ・ '}残り {remaining}枚 ・ {session.answered}回回答</span>
          {deck.progressLink && (
            <Link className="study-progress-link" to={deck.progressLink.to}>{deck.progressLink.label}</Link>
          )}
        </div>
        {modeControl}
      </div>
      <div className="study-progress" role="progressbar" aria-label="セッションの進捗" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
        <span style={{ width: `${progress}%` }} />
      </div>

      {error && <p className="sync-error" role="alert">{error}</p>}
      {waiting ? (
        <div className="study-wait" role="status">
          <p className="study-wait-label">学習ステップの待ち時間です</p>
          <p className="study-wait-time">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</p>
          <p className="study-wait-note">あと{seconds}秒で次のカードを出します。待たずに続けることもできます。</p>
          <button type="button" className="btn-primary" onClick={() => {
            if (listening) speechService.prepare?.()
            advanceWaiting()
          }}>今すぐ続ける</button>
        </div>
      ) : !content || !ready ? (
        error ? <button type="button" className="btn-secondary" onClick={refresh}>もう一度読み込む</button> :
          <div className="page-loading" role="status">カードを準備しています…</div>
      ) : (
        <article key={`${currentId}:${session.answered}`} className={`study-card${revealed ? ' revealed' : ''}`}>
          <div className="study-front">
            {listeningPrompt ? <ListeningPrompt text={listeningPrompt} /> : content.front}
            {!revealed && (
              <>
                {!listeningPrompt && <p className="study-front-hint">{content.hint}</p>}
                <button type="button" className="btn-primary btn-large study-reveal" onClick={reveal}>
                  答えを表示 <span className="study-key">Space</span>
                </button>
              </>
            )}
          </div>
          {revealed && (
            <div className="study-back">
              {content.back}
              <div className="rating-row" role="group" aria-label="回答を評価">
                {RATING_BUTTONS.map((button) => (
                  <button
                    key={button.grade}
                    type="button"
                    className={`rating-btn rating-${button.tone}`}
                    disabled={busy}
                    onClick={() => void rate(button.grade)}
                  >
                    <span className="rating-label">{button.label}</span>
                    <span className="rating-next">{ready.grades[button.grade]?.label ?? '…'}</span>
                    <span className="rating-key">{button.key}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </article>
      )}
      {!revealed && <div className="study-keybar"><p>Space または Enter で答えを表示</p></div>}
    </section>
  )
}
