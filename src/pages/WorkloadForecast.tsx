import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { getCards } from '../services/cards'
import { getDaily } from '../services/daily'
import { dateString } from '../services/dates'
import { getSettings, saveSettings, type Settings } from '../services/settings'
import { GRAMMAR_KEYS, KEYS } from '../services/storage'
import { PROGRESS_SYNCED_EVENT } from '../services/sync'
import type { WorkloadDay, WorkloadForecast as Forecast, WorkloadForecastInput, WorkloadForecastResult } from '../services/workloadForecast'
import type { WorkloadWorkerInput } from '../services/workloadForecast.worker'
import './WorkloadForecast.css'

const DECKS = [
  { id: 'words', name: 'Words Anki', keys: KEYS },
  { id: 'grammar', name: 'Grammar Anki', keys: GRAMMAR_KEYS },
] as const
const SCOPES = [{ id: 'all', name: '全学習の合計' }, ...DECKS] as const
const PERIODS = [7, 30, 90, 180, 365]
const OBSERVED_KEYS = new Set(DECKS.flatMap(({ keys }) => [keys.cards, keys.daily, keys.settings]))

type DeckId = typeof DECKS[number]['id']
type Scope = typeof SCOPES[number]['id']
type Pace = Pick<Settings, 'newPerDay' | 'reviewsPerDay'>
type Paces = Record<DeckId, Pace>
type Snapshot = Omit<WorkloadForecastInput, 'days'>
type WorkerReply = { result: WorkloadForecastResult } | { error: string }

function readSnapshot(): Snapshot {
  const deck = ({ keys }: typeof DECKS[number]) => ({
    cards: getCards(keys.cards), daily: getDaily(keys.daily), settings: getSettings(keys.settings),
  })
  return { today: dateString(new Date()), words: deck(DECKS[0]), grammar: deck(DECKS[1]) }
}

function useForecast(snapshot: Snapshot, days: number, proposal?: Paces | null, baseline?: WorkloadForecastResult) {
  const [cache, setCache] = useState(() => ({ snapshot, results: new Map<string, WorkloadForecastResult>() }))
  const [attempt, setAttempt] = useState(0)
  const [failure, setFailure] = useState<{ snapshot: Snapshot; key: string; attempt: number; error: string }>()
  const enabled = proposal !== null
  const words = proposal?.words ?? snapshot.words.settings
  const grammar = proposal?.grammar ?? snapshot.grammar.settings
  const key = [days, words.newPerDay, words.reviewsPerDay, grammar.newPerDay, grammar.reviewsPerDay].join('/')
  const result = cache.snapshot === snapshot ? cache.results.get(key) : undefined
  const error = failure?.snapshot === snapshot && failure.key === key && failure.attempt === attempt ? failure.error : undefined

  useEffect(() => {
    if (!enabled || result || error) return

    let active = true
    let worker: Worker | undefined
    const receive = (value: WorkerReply) => {
      if (!active) return
      active = false
      if ('result' in value) {
        setCache((previous) => {
          const results = previous.snapshot === snapshot ? new Map(previous.results) : new Map<string, WorkloadForecastResult>()
          if (results.size >= 10) results.delete(results.keys().next().value!)
          results.set(key, value.result)
          return { snapshot, results }
        })
      } else {
        setFailure({ snapshot, key, attempt, error: value.error })
      }
    }
    const fail = () => receive({ error: '復習負荷を計算できませんでした。' })
    try {
      worker = new Worker(new URL('../services/workloadForecast.worker.ts', import.meta.url), { type: 'module' })
      worker.onmessage = ({ data }: MessageEvent<WorkerReply>) => receive(data)
      worker.onerror = fail
      worker.onmessageerror = fail
      const input: WorkloadWorkerInput = {
        today: snapshot.today, days,
        words: { ...snapshot.words, settings: { ...snapshot.words.settings, ...words } },
        grammar: { ...snapshot.grammar, settings: { ...snapshot.grammar.settings, ...grammar } },
      }
      if (baseline) {
        input.reuse = {}
        for (const { id } of DECKS) {
          if (samePace(input[id].settings, snapshot[id].settings)) input.reuse[id] = baseline[id]
        }
      }
      worker.postMessage(input)
    } catch {
      fail()
    }
    return () => {
      active = false
      worker?.terminate()
    }
  }, [attempt, baseline, days, enabled, error, grammar, key, result, snapshot, words])

  return { result, error, retry: () => setAttempt((count) => count + 1) }
}

const amount = (value: number) => value.toLocaleString('ja-JP', { maximumFractionDigits: 1 })
const shortDate = (date: string) => date.slice(5).split('-').map(Number).join('/')
const fullDate = (date: string) => date.split('-').map(Number).join('/')
const samePace = (left: Pace, right: Pace) => left.newPerDay === right.newPerDay && left.reviewsPerDay === right.reviewsPerDay

function showFinish(forecast: Forecast): string {
  if (forecast.allIntroduced) return 'すでに全カードを出題済み'
  if (!forecast.finishDate) return '完了日を見積もれません'
  return `${fullDate(forecast.finishDate)}${forecast.finishEstimated ? 'ごろ（概算）' : 'ごろ'}`
}

const METRICS = [
  { label: '平均復習必要数', value: (value: Forecast) => `${amount(value.averageReviews)}枚／日` },
  { label: '最大復習必要数', value: (value: Forecast) => `${amount(value.peakReviews)}枚` },
  { label: '復習上限の超過日数', value: (value: Forecast) => `${amount(value.overLimitDays)}日` },
  { label: '期間末の未消化復習', value: (value: Forecast) => `${amount(value.backlog)}枚` },
  { label: '全カードの初回学習完了予定', value: showFinish },
]

export function WorkloadForecast() {
  const [snapshot, setSnapshot] = useState(readSnapshot)
  const [scope, setScope] = useState<Scope>('all')
  const [period, setPeriod] = useState(30)
  const [proposal, setProposal] = useState<Paces | null>(null)
  const [applied, setApplied] = useState(false)
  const baseline = useForecast(snapshot, period)
  const comparison = useForecast(snapshot, period, baseline.result ? proposal : null, baseline.result)
  const current = baseline.result?.[scope]
  const proposed = proposal ? comparison.result?.[scope] : undefined
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const refresh = (event: Event) => {
      if (event instanceof StorageEvent && event.key && !OBSERVED_KEYS.has(event.key)) return
      setSnapshot(readSnapshot())
      setProposal(null)
      setApplied(false)
      setNotice('')
    }
    window.addEventListener(PROGRESS_SYNCED_EVENT, refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener(PROGRESS_SYNCED_EVENT, refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  const decks = scope === 'all' ? DECKS : DECKS.filter(({ id }) => id === scope)
  const compare = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const next = { words: snapshot.words.settings, grammar: snapshot.grammar.settings }
    let changed = false
    for (const { id } of decks) {
      const newPerDay = Number(form.get(`${id}-newPerDay`))
      const reviewsPerDay = Number(form.get(`${id}-reviewsPerDay`))
      if (!samePace(next[id], { newPerDay, reviewsPerDay })) changed = true
      next[id] = { ...next[id], newPerDay, reviewsPerDay }
    }
    setApplied(false)
    setNotice(changed ? '' : '現在の設定と同じです。')
    setProposal(changed ? next : null)
  }

  const apply = () => {
    if (!proposal || !proposed) return
    for (const { id, keys } of decks) {
      const saved = getSettings(keys.settings)
      if (!samePace(saved, proposal[id])) saveSettings(keys.settings, proposal[id])
    }
    setApplied(true)
    setProposal(null)
    setSnapshot(readSnapshot())
  }

  return (
    <div className="page workload-page">
      <Link className="workload-back" to="/settings">設定に戻る</Link>
      <h1>復習負荷予測</h1>
      <p className="page-lead">今日の残りから、毎日学習を続けた場合の出題数を見積もります。</p>

      <div className="workload-filters">
        <div className="chip-row" role="group" aria-label="学習区分">
          {SCOPES.map(({ id, name }) => (
            <button type="button" key={id} className={`chip${scope === id ? ' active' : ''}`} aria-pressed={scope === id} onClick={() => {
              if (scope === id) return
              setScope(id)
              setProposal(null)
              setNotice('')
              setApplied(false)
            }}>{name}</button>
          ))}
        </div>
        <label className="workload-select">予測期間
          <select value={period} onChange={(event) => setPeriod(Number(event.target.value))}>
            {PERIODS.map((days) => <option value={days} key={days}>{days}日間</option>)}
          </select>
        </label>
      </div>

      {current ? (
        <section className="panel workload-panel" aria-labelledby="workload-results">
          <h2 id="workload-results">毎日の出題見込み</h2>
          <table className="workload-table" aria-label="期間内の予測の要約">
            <thead><tr><th scope="col">指標</th><th scope="col">現在の設定</th>{proposed && <th scope="col">変更後</th>}</tr></thead>
            <tbody>{METRICS.map(({ label, value }) => (
              <tr key={label}><th scope="row">{label}</th><td>{value(current)}</td>{proposed && <td>{value(proposed)}</td>}</tr>
            ))}</tbody>
          </table>
          {current.usedInitialRatings && <p className="workload-note">回答履歴が少ない学習区分は、初期値を補って予測しています。</p>}
          {scope === 'all' && <p className="workload-note">片方のデッキだけが上限を超えた日も、超過日数に含めます。</p>}
          <WorkloadChart current={current} proposed={proposed} key={`${scope}:${period}`} />
          <p className="workload-note">学習時間は実測がないため、1回答{amount(current.secondsPerAnswer)}秒で見積もります。任意の追加学習は予測に含みません。実際の出題数は回答や学習ペースによって変わります。</p>
        </section>
      ) : baseline.error ? (
        <div className="panel"><p role="alert">{baseline.error}</p><button type="button" className="btn-secondary" onClick={baseline.retry}>予測をやり直す</button></div>
      ) : <p className="panel" role="status">現在の設定で予測を計算しています…</p>}

      <section className="panel workload-panel" aria-labelledby="workload-comparison">
        <h2 id="workload-comparison">学習ペースの比較</h2>
        <p>試したい枚数を入力して、現在の設定と比べられます。</p>
        <form aria-labelledby="workload-comparison" className="workload-pace" onSubmit={compare}
          key={`${scope}:${decks.map(({ id }) => `${snapshot[id].settings.newPerDay}/${snapshot[id].settings.reviewsPerDay}`).join(':')}`}
          onChange={() => { setProposal(null); setApplied(false); setNotice('') }}>
          <div className="workload-pace-grid">
            {decks.map(({ id, name }) => (
              <fieldset key={id}>
                <legend>{name}</legend>
                {(['newPerDay', 'reviewsPerDay'] as const).map((field) => {
                  const label = field === 'newPerDay' ? '新規カードの上限' : '復習カードの上限'
                  return <label className="settings-field" key={field}>{label}
                    <input type="number" required min={0} step={1} name={`${id}-${field}`} aria-label={`${name} ${label}`} defaultValue={snapshot[id].settings[field]} />
                  </label>
                })}
              </fieldset>
            ))}
          </div>
          <div className="workload-actions">
            <button type="submit" className="btn-secondary" disabled={!current}>変更後を予測する</button>
            {proposal && <button type="button" className="btn-primary" disabled={!proposed} onClick={apply}>変更後の設定を適用する</button>}
          </div>
        </form>
        {applied && <p role="status">学習設定に適用しました。</p>}
        {notice && <p role="status">{notice}</p>}
        {proposal && (proposed ? <p role="status">変更後の予測を表示しました。</p> : comparison.error ? (
          <div><p role="alert">{comparison.error}</p><button type="button" className="btn-secondary" onClick={comparison.retry}>予測をやり直す</button></div>
        ) : <p role="status">変更後の予測を計算しています…</p>)}
      </section>
    </div>
  )
}

type ChartGroup = {
  first: string
  last: string
  newCards: number
  reviews: number
  neededReviews: number
  reviewLimit: number
  backlog: number
}

function groupDays(days: WorkloadDay[]): ChartGroup[] {
  const groups: WorkloadDay[][] = []
  days.forEach((day, index) => {
    const previous = groups.at(-1)
    const newGroup = days.length <= 30 || (days.length <= 180
      ? index % 7 === 0
      : previous?.[0]?.date.slice(0, 7) !== day.date.slice(0, 7))
    if (!previous || newGroup) groups.push([day])
    else previous.push(day)
  })
  return groups.map((group) => {
    const average = (field: 'newCards' | 'reviews' | 'neededReviews' | 'reviewLimit') =>
      group.reduce((sum, day) => sum + day[field], 0) / group.length
    return {
      first: group[0].date, last: group.at(-1)!.date, newCards: average('newCards'),
      reviews: average('reviews'), neededReviews: average('neededReviews'), reviewLimit: average('reviewLimit'),
      backlog: group.at(-1)!.backlog,
    }
  })
}

function WorkloadChart({ current, proposed }: { current: Forecast; proposed?: Forecast }) {
  const [date, selectDate] = useState(current.days[0]?.date ?? '')
  if (!current.days.length) return null
  const selected = current.days.find((day) => day.date === date) ?? current.days[0]
  const proposalDay = proposed?.days.find((day) => day.date === selected.date)
  const groups = groupDays(current.days)
  const proposalGroups = proposed ? groupDays(proposed.days) : []
  const max = Math.max(1, ...[...groups, ...proposalGroups].map((group) => Math.max(
    group.newCards + group.reviews, group.neededReviews, group.reviewLimit, group.backlog,
  )))
  const aggregation = current.days.length > 180 ? '月' : current.days.length > 30 ? '週' : null

  return (
    <>
      <p className="workload-note">{aggregation ? `${aggregation}ごとの1日平均（未消化は各期間の末日時点）` : '1日あたりの枚数'}{proposed && '。各期間の左が現在、右が変更後です。'}</p>
      <ul className="workload-legend" aria-label="凡例">
        <li><span className="workload-swatch workload-new" />新規</li>
        <li><span className="workload-swatch workload-review" />出題される復習</li>
        <li><span className="workload-swatch workload-needed" />復習必要数</li>
        <li><span className="workload-swatch workload-limit" />復習上限</li>
        <li><span className="workload-swatch workload-backlog" />未消化の復習</li>
      </ul>
      <div className="workload-chart" role="group" aria-label="新規と復習の積み上げ棒グラフ">
        <div className="workload-axis" aria-hidden="true"><span>{amount(max)}</span><span>0</span></div>
        <div className="workload-chart-scroll">
          <div className="workload-columns" style={{ gridTemplateColumns: `repeat(${groups.length}, minmax(${proposed ? 46 : 32}px, 1fr))` }}>
            {groups.map((group, index) => {
              const label = group.first === group.last ? fullDate(group.first) : `${fullDate(group.first)}〜${fullDate(group.last)}`
              const active = selected.date >= group.first && selected.date <= group.last
              return (
                <button type="button" key={group.first} className="workload-column" aria-label={label} aria-pressed={active} onClick={() => selectDate(group.first)}>
                  <span className="workload-bars" aria-hidden="true">
                    <WorkloadBar group={group} max={max} />
                    {proposalGroups[index] && <WorkloadBar group={proposalGroups[index]} max={max} />}
                  </span>
                  <span className="workload-column-date" aria-hidden="true">{index % (groups.length > 16 ? 3 : 2) === 0 || active ? shortDate(group.first) : '\u00a0'}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <h3>日別の詳細</h3>
      <label className="workload-select">日付
        <select value={selected.date} onChange={(event) => selectDate(event.target.value)}>
          {current.days.map((day) => <option value={day.date} key={day.date}>{fullDate(day.date)}</option>)}
        </select>
      </label>
      <table className="workload-table" aria-label={`${fullDate(selected.date)}の予測`}>
        <thead><tr><th scope="col">出題の内訳</th><th scope="col">現在の設定</th>{proposalDay && <th scope="col">変更後</th>}</tr></thead>
        <tbody>{([
          ['newCards', '出題される新規', '枚'], ['neededReviews', '必要な復習', '枚'], ['reviews', '出題される復習', '枚'],
          ['reviewLimit', '利用できる復習枠', '枚'], ['expectedCards', '出題見込みの合計', '枚'],
          ['backlog', '翌日へ繰り越す復習', '枚'], ['minutes', '推定学習時間', '分'],
        ] as const).map(([field, label, unit]) => (
          <tr key={field}><th scope="row">{label}</th><td>{amount(selected[field])}{unit}</td>{proposalDay && <td>{amount(proposalDay[field])}{unit}</td>}</tr>
        ))}</tbody>
      </table>
    </>
  )
}

function WorkloadBar({ group, max }: { group: ChartGroup; max: number }) {
  const percent = (value: number) => `${100 * value / max}%`
  return (
    <span className="workload-bar">
      <span className="workload-new" style={{ height: percent(group.newCards) }} />
      <span className="workload-review" style={{ height: percent(group.reviews) }} />
      <span className="workload-needed" style={{ bottom: percent(group.neededReviews) }} />
      <span className="workload-limit" style={{ bottom: percent(group.reviewLimit) }} />
      {group.backlog > 0 && <span className="workload-backlog" style={{ bottom: percent(group.backlog) }} />}
    </span>
  )
}
