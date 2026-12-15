import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  getSettings,
  saveSettings,
  STUDY_SETTINGS,
  type Settings as StudyLimits,
  type StudyDeckSetting,
} from '../services/settings'
import { getCards } from '../services/cards'
import { todayStat } from '../services/daily'
import { estimateIntroductionDays, unseenCards } from '../services/studyEstimate'
import { SyncPanel } from '../components/SyncPanel'
import { ListeningModeToggle } from '../components/ListeningMode'
import { PROGRESS_SYNCED_EVENT } from '../services/sync'

const number = (value: number) => value.toLocaleString()

function formatDate(iso: string): string {
  const [year, month, day] = iso.split('-')
  return `${Number(year)}年${Number(month)}月${Number(day)}日`
}

export function Settings() {
  const [, refreshSettings] = useState(0)
  useEffect(() => {
    const update = () => refreshSettings((count) => count + 1)
    window.addEventListener(PROGRESS_SYNCED_EVENT, update)
    return () => window.removeEventListener(PROGRESS_SYNCED_EVENT, update)
  }, [])
  const now = new Date()
  return (
    <div className="page settings-page">
      <h1>設定</h1>
      <p className="page-lead">1日の学習量を変更できます。設定した新規枚数から、すべてのカードを一度出題し終えるまでの日数も確認できます。</p>

      <section className="panel" id="study-limits" aria-labelledby="study-limits-title">
        <h2 id="study-limits-title">1日の学習量</h2>
        <p>0枚にすると、その種類の出題を休止します。</p>
        {STUDY_SETTINGS.map((deck) => {
          const initial = getSettings(deck.key)
          const remaining = unseenCards(deck.deck, getCards(deck.keys.cards))
          const doneToday = todayStat(now, deck.keys.daily).newCards
          return (
            <StudyLimitForm
              key={`${deck.key}:${initial.newPerDay}:${initial.reviewsPerDay}`}
              deck={deck}
              initial={initial}
              remaining={remaining}
              doneToday={doneToday}
            />
          )
        })}
      </section>

      <section className="panel" aria-labelledby="workload-link-title">
        <h2 id="workload-link-title">復習負荷予測</h2>
        <p>今の学習ペースで今後どのくらい復習が必要になるか、設定を変えた場合と比較できます。</p>
        <Link className="btn-secondary" to="/settings/workload">復習負荷予測を見る</Link>
      </section>

      <SyncPanel />

      <section className="panel" aria-labelledby="fsrs-title">
        <h2 id="fsrs-title">復習アルゴリズム</h2>
        <dl className="settings-info">
          <div><dt>方式</dt><dd>FSRS-6（Anki と同系統）</dd></div>
          <div><dt>評価</dt><dd>もう一度 / 難しい / 普通 / 簡単 の4段階</dd></div>
          <div><dt>学習ステップ</dt><dd>1分 → 10分（再学習は10分）</dd></div>
          <div><dt>目標保持率</dt><dd>90%</dd></div>
          <div><dt>最大間隔</dt><dd>36,500日</dd></div>
        </dl>
      </section>
    </div>
  )
}

function StudyLimitForm({ deck, initial, remaining, doneToday }: {
  deck: StudyDeckSetting
  initial: StudyLimits
  remaining: number
  doneToday: number
}) {
  const [saved, setSaved] = useState(false)
  const [previewNewPerDay, setPreviewNewPerDay] = useState<number | null>(initial.newPerDay)

  return (
    <form className="settings-form" onSubmit={(event) => {
      event.preventDefault()
      const form = new FormData(event.currentTarget)
      saveSettings(deck.key, {
        newPerDay: Number(form.get('newPerDay')),
        reviewsPerDay: Number(form.get('reviewsPerDay')),
      })
      setSaved(true)
    }}>
      <h3>{deck.title}</h3>
      {([
        ['newPerDay', '新規カードの上限'],
        ['reviewsPerDay', '復習カードの上限'],
      ] as const).map(([field, label]) => (
        <label className="settings-field" key={field}>
          {label}
          <input
            aria-label={`${deck.title} ${label}`}
            type="number"
            name={field}
            min={0}
            step={1}
            required
            defaultValue={initial[field]}
            onChange={(event) => {
              setSaved(false)
              if (field !== 'newPerDay') return
              const raw = event.currentTarget.value
              const value = raw === '' ? null : Number(raw)
              setPreviewNewPerDay(value !== null && Number.isFinite(value) ? value : null)
            }}
          />
        </label>
      ))}
      <div className="settings-guide">
        <p>目安</p>
        <ul>
          {deck.guides.map((guide) => (
            <li key={guide.label}>
              <span>{guide.label}</span>新規{guide.newPerDay}・復習{guide.reviewsPerDay}
              {guide.note && `（${guide.note}）`}
            </li>
          ))}
        </ul>
        <p>{deck.guideNote}</p>
      </div>
      <EstimateNote deck={deck} remaining={remaining} newPerDay={previewNewPerDay} newDoneToday={doneToday} />
      <div className="settings-actions">
        <button className="btn-secondary" type="submit">保存</button>
        {saved && <span className="settings-saved" role="status">保存しました</span>}
        {deck.deck === 'words' && <ListeningModeToggle />}
      </div>
    </form>
  )
}

function EstimateNote({ deck, remaining, newPerDay, newDoneToday }: {
  deck: StudyDeckSetting
  remaining: number
  newPerDay: number | null
  newDoneToday: number
}) {
  if (newPerDay === null) {
    return (
      <p className="settings-estimate">
        1日の新規枚数を入力すると、すべての{deck.subject}を一度ずつ出題し終えるまでの日数を表示します。
      </p>
    )
  }

  const estimate = estimateIntroductionDays(remaining, newPerDay, newDoneToday)
  if (!estimate) {
    return (
      <p className="settings-estimate">
        新規の上限が0{deck.unit}のため、未出題の{deck.subject}{number(remaining)}{deck.unit}はこの設定では出題されません。
      </p>
    )
  }
  if (estimate.days === 0) {
    return <p className="settings-estimate">すべての{deck.subject}を一度は出題済みです。</p>
  }

  return (
    <div className="settings-estimate">
      <p>
        未出題の{deck.subject}<strong>{number(remaining)}{deck.unit}</strong>を、1日
        <strong>{number(newPerDay)}{deck.unit}</strong>ずつ出題すると、約
        <strong>{number(estimate.days)}日</strong>（{formatDate(estimate.finishDate)}ごろ）で一度ずつ出題し終えます。
      </p>
      {deck.note && <p className="settings-estimate-note">{deck.note}</p>}
    </div>
  )
}
