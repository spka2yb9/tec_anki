import { useEffect, useState } from 'react'
import { GRAMMAR_LEVELS } from '../content/grammar/types'
import { getCards } from '../services/cards'
import { getDaily, statFor, type DailyMap, type DailyStat } from '../services/daily'
import { dateString } from '../services/dates'
import { getSettings, type Settings } from '../services/settings'
import { GRAMMAR_KEYS, KEYS } from '../services/storage'
import { currentStreak, getStudyDays, longestStreak } from '../services/studyDays'
import {
  activityCalendar,
  activitySummary,
  answerSummary,
  combineDailyLogs,
  combineStudyDays,
  dailySeries,
  deckStats,
  ratingTotals,
  weekTotals,
  type CalendarCell,
  type DayActivity,
  type MaturityBuckets,
} from '../services/stats'
import { PROGRESS_SYNCED_EVENT } from '../services/sync'

const DECKS = [
  { id: 'words', label: '単語', keys: KEYS },
  { id: 'grammar', label: '文法', keys: GRAMMAR_KEYS },
] as const

const SCOPES = [{ id: 'all', label: 'すべて' }, ...DECKS] as const
type Scope = typeof SCOPES[number]['id']
type DeckView = ReturnType<typeof readDeck>

const MATURITY = [
  { key: 'mature', label: '成熟', color: 'var(--teal)' },
  { key: 'young', label: '育成', color: 'var(--blue)' },
  { key: 'learning', label: '学習中', color: 'var(--gold)' },
  { key: 'fresh', label: '未学習', color: '#cfdadd' },
] as const

const RATINGS = [
  { key: 'again', label: 'もう一度' },
  { key: 'hard', label: '難しい' },
  { key: 'good', label: '普通' },
  { key: 'easy', label: '簡単' },
] as const

function readDeck({ id, label, keys }: typeof DECKS[number], now: Date) {
  const daily = getDaily(keys.daily)
  return {
    id, label, daily,
    ...deckStats(getCards(keys.cards), id, now),
    days: combineStudyDays(getStudyDays(keys.studyDays), [], daily),
    today: statFor(daily, dateString(now)),
    settings: getSettings(keys.settings),
  }
}

function percent(value: number, total: number) {
  return total > 0 ? Math.round(100 * value / total) : 0
}

const number = (value: number) => value.toLocaleString()

function readStats() {
  const now = new Date()
  const words = readDeck(DECKS[0], now)
  const grammar = readDeck(DECKS[1], now)
  return {
    today: dateString(now),
    words,
    grammar,
    combinedDaily: combineDailyLogs(words.daily, grammar.daily),
    combinedDays: combineStudyDays(words.days, grammar.days),
  }
}

export function Stats() {
  const [scope, setScope] = useState<Scope>('all')
  const [data, setData] = useState(readStats)
  useEffect(() => {
    const refresh = () => setData(readStats())
    window.addEventListener(PROGRESS_SYNCED_EVENT, refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener(PROGRESS_SYNCED_EVENT, refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  const decks = scope === 'all' ? [data.words, data.grammar] : [data[scope]]
  const daily = scope === 'all' ? data.combinedDaily : data[scope].daily
  const days = scope === 'all' ? data.combinedDays : data[scope].days
  const week = weekTotals(daily, data.today)

  return (
    <div className="page stats-page stats-dashboard">
      <h1>統計</h1>

      <section aria-labelledby="overview-stats">
        <h2 className="stats-section-title" id="overview-stats">学習の全体像</h2>
        <div className="stats-decks">
          <DeckSummary deck={data.words} />
          <DeckSummary deck={data.grammar} />
        </div>
      </section>

      <section className="stats-detail" aria-labelledby="detail-stats">
        <div className="stats-detail-heading">
          <h2 className="stats-section-title" id="detail-stats">学習の内訳</h2>
          <div className="chip-row" role="group" aria-label="集計対象">
            {SCOPES.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className={`chip${id === scope ? ' active' : ''}`}
                aria-pressed={id === scope}
                onClick={() => setScope(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="stat-cards" aria-label="学習の指標">
          <div className="stat-card">
            <span className="stat-label">直近7日</span>
            <strong className="stat-value">{number(week.thisWeek)}<small>回</small></strong>
            <span className="stat-sub">その前の7日 {number(week.lastWeek)}回</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">連続学習</span>
            <strong className="stat-value">{currentStreak(data.today, days)}<small>日</small></strong>
            <span className="stat-sub">最長 {longestStreak(days)}日</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">学習日数</span>
            <strong className="stat-value">{number(days.length)}<small>日</small></strong>
          </div>
        </div>

        <div className="stats-two">
          <LevelPanel decks={decks} />
          <MaturityPanel decks={decks} />
        </div>
        <ForecastPanel decks={decks} />
        <div className="stats-two">
          <ActivityPanel daily={daily} today={data.today} />
          <CalendarPanel daily={daily} today={data.today} />
        </div>
        <div className="stats-two">
          <RatingPanel daily={daily} />
          <HistoryPanel daily={daily} />
        </div>
      </section>
    </div>
  )
}

function DeckSummary({ deck }: { deck: DeckView }) {
  const { counts, today, settings } = deck
  const started = counts.total - counts.unseen
  const learnedPercent = percent(counts.review, counts.total)

  return (
    <article className={`stats-deck stats-deck-${deck.id}`} aria-label={deck.label}>
      <div className="stats-deck-heading">
        <h3>{deck.label}</h3>
        <span className={`stats-due${deck.due ? ' stats-due-active' : ''}`}>復習の期日到来 {number(deck.due)}枚</span>
      </div>
      <p className="stats-deck-progress">
        <span>定着 <strong>{number(counts.review)}</strong> / {number(counts.total)}枚</span>
        <span>{learnedPercent}%</span>
      </p>
      <LevelTrack started={started} learned={counts.review} total={counts.total} />
      <p className="stat-sub">着手 {number(started)}枚</p>
      <DeckGoals today={today} settings={settings} />
    </article>
  )
}

function DeckGoals({ today, settings }: { today: DailyStat; settings: Settings }) {
  return (
    <div className="goal-block">
      <p className="goal-title">今日の学習 / 上限</p>
      <GoalBar label="新規" done={today.newCards} goal={settings.newPerDay} tone="new" />
      <GoalBar label="復習" done={today.reviews} goal={settings.reviewsPerDay} tone="review" />
    </div>
  )
}

function GoalBar({ label, done, goal, tone }: { label: string; done: number; goal: number; tone: 'new' | 'review' }) {
  return (
    <div className="goal-row">
      <span className="goal-label">{label}</span>
      <span className={`goal-track goal-${tone}`} aria-hidden="true">
        <span className="goal-fill" style={{ width: `${Math.min(100, percent(done, goal))}%` }} />
      </span>
      <span className="goal-count">{number(done)} / {number(goal)}</span>
    </div>
  )
}

function LevelTrack({ started, learned, total }: { started: number; learned: number; total: number }) {
  return (
    <span className="level-track" aria-hidden="true">
      <span className="level-track-started" style={{ width: `${percent(started, total)}%` }} />
      <span className="level-track-learned" style={{ width: `${percent(learned, total)}%` }} />
    </span>
  )
}

function LevelPanel({ decks }: { decks: DeckView[] }) {
  return (
    <section className="panel" aria-labelledby="level-stats">
      <div className="panel-head">
        <h2 id="level-stats">レベル別の定着</h2>
        <span className="panel-sub">淡色は着手・濃色は定着</span>
      </div>
      <table className="stats-table stats-level-table">
        <thead>
          <tr>
            <th scope="col">CEFR</th>
            {decks.map(({ id, label }) => <th key={id} scope="col">{label}</th>)}
          </tr>
        </thead>
        <tbody>
          {GRAMMAR_LEVELS.map((level, index) => (
            <tr key={level}>
              <th scope="row"><span className={`level-badge level-${level.toLowerCase()}`}>{level}</span></th>
              {decks.map(({ id, levels }) => {
                const row = levels[index]
                return (
                  <td key={id}>
                    <span className="level-num">{number(row.learned)} / {number(row.total)}</span>
                    <LevelTrack started={row.started} learned={row.learned} total={row.total} />
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="panel-note">定着は、学習ステップを終えて復習に進んだカードです。</p>
    </section>
  )
}

function MaturityPanel({ decks }: { decks: DeckView[] }) {
  const total = decks.reduce((sum, deck) => sum + deck.maturity.total, 0)
  const segments = MATURITY.map((segment) => ({
    ...segment,
    value: decks.reduce((sum, deck) => sum + deck.maturity[segment.key], 0),
  }))

  return (
    <section className="panel" aria-labelledby="maturity-stats">
      <div className="panel-head"><h2 id="maturity-stats">カードの成熟度</h2></div>
      <div className="stats-maturity">
        <StateDonut segments={segments} total={total} />
        <ul className="donut-legend" aria-label="成熟度の内訳">
          {segments.map(({ key, label, color, value }) => (
            <li key={key} className="donut-legend-row">
              <span className="donut-swatch" style={{ background: color }} aria-hidden="true" />
              <span className="donut-legend-label">{label}</span>
              <span className="donut-legend-value">{number(value)}</span>
              <span className="donut-legend-pct">{percent(value, total)}%</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="panel-note">復習間隔が21日以上のカードを成熟として数えます。</p>
    </section>
  )
}

function StateDonut({ segments, total }: {
  segments: { key: keyof MaturityBuckets; label: string; value: number; color: string }[];
  total: number;
}) {
  const radius = 54
  const circumference = 2 * Math.PI * radius
  let offset = 0
  const label = segments.map((segment) => `${segment.label} ${number(segment.value)}枚`).join('、')
  return (
    <div className="donut-wrap">
      <svg className="donut" viewBox="0 0 140 140" role="img" aria-label={label}>
        <g transform="rotate(-90 70 70)">
          <circle className="donut-track" cx="70" cy="70" r={radius} />
          {total > 0 && segments.filter(({ value }) => value > 0).map(({ key, value, color }) => {
            const length = value / total * circumference
            const style = { stroke: color, strokeDasharray: `${length} ${circumference - length}`, strokeDashoffset: -offset }
            offset += length
            return <circle key={key} className="donut-seg" cx="70" cy="70" r={radius} style={style} />
          })}
        </g>
      </svg>
      <div className="donut-center">
        <strong>{percent(segments[0].value, total)}%</strong>
        <span>成熟率</span>
      </div>
    </div>
  )
}

function ForecastPanel({ decks }: { decks: DeckView[] }) {
  const days = decks[0].forecast.map(({ date }, index) => {
    const parts = decks.map(({ id, label, forecast }) => ({ id, label, count: forecast[index].count }))
    return { date, count: parts.reduce((sum, part) => sum + part.count, 0), parts }
  })
  const max = Math.max(1, ...days.map(({ count }) => count))
  const total = days.reduce((sum, { count }) => sum + count, 0)
  const overdue = decks.reduce((sum, deck) => sum + deck.overdue, 0)

  return (
    <section className="panel" aria-labelledby="forecast-stats">
      <div className="panel-head">
        <h2 id="forecast-stats">今後14日の復習</h2>
        <span className="panel-sub">合計 {number(total)}枚</span>
        {overdue > 0 && <span className="forecast-overdue">延滞 {number(overdue)}枚</span>}
      </div>
      <div className="forecast-scroll">
        <div className="forecast" role="img" aria-label={`今後14日の復習: ${days.map(({ date, count }) => `${short(date)} ${number(count)}枚`).join('、')}`}>
          {days.map(({ date, count, parts }, index) => (
            <div key={date} className="forecast-col" title={`${short(date)} ${parts.map((part) => `${part.label} ${part.count}枚`).join('・')}`}>
              <span className="forecast-count">{count}</span>
              <span className="forecast-bar stats-forecast-bar" style={{ height: `${count > 0 ? Math.max(4, count / max * 100) : 0}%` }}>
                {parts.filter((part) => part.count > 0).map((part) => (
                  <span key={part.id} className={`stats-color-${part.id}`} style={{ flexGrow: part.count }} />
                ))}
              </span>
              <span className="forecast-label">{index === 0 ? '今日' : index % 3 === 0 ? short(date) : ''}</span>
            </div>
          ))}
        </div>
      </div>
      {total > 0 && decks.length > 1 && (
        <ul className="chart-legend">
          {decks.map(({ id, label }) => <li key={id}><span className={`chart-legend-swatch stats-color-${id}`} aria-hidden="true" />{label}</li>)}
        </ul>
      )}
      {total === 0 && <p className="panel-note">今後14日に予定された復習はありません。</p>}
      {overdue > 0 && <p className="panel-note">延滞したカードは今日の棒に含めています。</p>}
    </section>
  )
}

function ActivityPanel({ daily, today }: { daily: DailyMap; today: string }) {
  const series = dailySeries(daily, 14, today)
  const activity = activitySummary(daily, 14, today)
  const max = Math.max(0, ...series.map((day) => day.total))

  return (
    <section className="panel" aria-labelledby="activity-stats">
      <div className="panel-head">
        <h2 id="activity-stats">直近14日の学習量</h2>
        <span className="panel-sub">学習 {activity.activeDays}日・平均 {activity.averagePerActiveDay}回</span>
      </div>
      <div className="activity-bars" role="img" aria-label={activityAlt(series)}>
        {series.map(({ date, total, newCards, reviews }) => (
          <span key={date} className="activity-slot" title={`${short(date)} 復習${reviews}・新規${newCards}`}>
            <span className="activity-bar" style={{ height: `${total > 0 ? Math.max(4, total / max * 100) : 0}%` }}>
              <span className="activity-seg activity-seg-new" style={{ height: `${percent(newCards, total)}%` }} />
              <span className="activity-seg activity-seg-review" style={{ height: `${percent(reviews, total)}%` }} />
            </span>
          </span>
        ))}
      </div>
      <p className="chart-axis"><span>{short(series[0].date)}</span><span className="chart-axis-max">最大 {max}回/日</span><span>{short(today)}</span></p>
      <ul className="chart-legend">
        <li><span className="chart-legend-swatch activity-seg-review" aria-hidden="true" />復習</li>
        <li><span className="chart-legend-swatch activity-seg-new" aria-hidden="true" />新規</li>
      </ul>
    </section>
  )
}

function CalendarPanel({ daily, today }: { daily: DailyMap; today: string }) {
  const { weeks } = activityCalendar(daily, 12, today)
  const active = weeks.flat().filter((cell): cell is CalendarCell => cell !== null && cell.total > 0)
  const total = active.reduce((sum, cell) => sum + cell.total, 0)

  return (
    <section className="panel" aria-labelledby="calendar-stats">
      <div className="panel-head">
        <h2 id="calendar-stats">学習カレンダー</h2>
        <span className="panel-sub">直近12週間で {active.length}日・合計 {number(total)}回</span>
      </div>
      <div className="heatmap" role="img" aria-label={`直近12週間の学習カレンダー: 学習した日 ${active.length}日`}>
        {weeks.map((week, index) => (
          <div key={index} className="heatmap-week">
            {week.map((cell, day) => cell ? (
              <span key={cell.date} className={`heatmap-day heat-${cell.level}`} title={`${cell.date} ${cell.total}回`} />
            ) : <span key={day} className="heatmap-day heat-empty" aria-hidden="true" />)}
          </div>
        ))}
      </div>
      <p className="chart-legend heatmap-legend">
        <span>少</span>
        {[0, 1, 2, 3, 4].map((level) => <span key={level} className={`chart-legend-swatch heat-${level}`} aria-hidden="true" />)}
        <span>多</span>
      </p>
    </section>
  )
}

function RatingPanel({ daily }: { daily: DailyMap }) {
  const totals = ratingTotals(daily)
  const answers = answerSummary(totals)
  return (
    <section className="panel" aria-labelledby="rating-stats">
      <div className="panel-head">
        <h2 id="rating-stats">評価の内訳</h2>
        <span className="panel-sub">全期間 {number(answers.total)}回</span>
      </div>
      <div className="rating-stack" aria-hidden="true">
        {RATINGS.filter(({ key }) => totals[key] > 0).map(({ key }) => (
          <span key={key} className={`rating-seg rating-${key}`} style={{ flexGrow: totals[key] }} />
        ))}
      </div>
      <div className="rating-totals">
        {RATINGS.map(({ key, label }) => (
          <span className={`rating-total ${key}`} key={key}>
            <span className="rating-label">{label}</span>
            <strong>{number(totals[key])}</strong>
            <span className="rating-pct">{percent(totals[key], answers.total)}%</span>
          </span>
        ))}
      </div>
      <p className="panel-note">「もう一度」以外 {number(answers.correct)}回（{answers.accuracyPct}%）。保存済みの自己評価を集計しています。</p>
    </section>
  )
}

function HistoryPanel({ daily }: { daily: DailyMap }) {
  const rows = Object.keys(daily).sort((a, b) => b.localeCompare(a))
    .map((date) => ({ date, ...statFor(daily, date) }))
    .filter(({ newCards, reviews }) => newCards + reviews > 0)
    .slice(0, 7)

  return (
    <section className="panel" aria-labelledby="history-stats">
      <div className="panel-head"><h2 id="history-stats">最近の学習履歴</h2></div>
      {rows.length === 0 ? <p className="panel-note">まだ学習履歴がありません。</p> : (
        <table className="stats-table stats-history">
          <thead><tr>{['日付', '新規', '復習', '合計'].map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>
            {rows.map(({ date, newCards, reviews }) => (
              <tr key={date}>
                <th scope="row"><time dateTime={date}>{date}</time></th>
                <td>{number(newCards)}</td>
                <td>{number(reviews)}</td>
                <td>{number(newCards + reviews)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}

function short(date: string): string {
  return `${Number(date.slice(5, 7))}/${Number(date.slice(8, 10))}`
}

function activityAlt(days: DayActivity[]): string {
  const active = days.filter((day) => day.total > 0)
  return active.length === 0
    ? '直近14日は学習記録がありません'
    : `直近14日の学習量: ${active.map((day) => `${short(day.date)} 復習${day.reviews}・新規${day.newCards}`).join('、')}`
}
