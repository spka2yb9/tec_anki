import { useEffect, useState } from 'react'
import { getSettings, saveSettings, STUDY_SETTINGS, type Settings as StudyLimits } from '../services/settings'
import { SyncPanel } from '../components/SyncPanel'
import { PROGRESS_SYNCED_EVENT } from '../services/sync'

export function Settings() {
  const [, refreshSettings] = useState(0)
  useEffect(() => {
    const update = () => refreshSettings((count) => count + 1)
    window.addEventListener(PROGRESS_SYNCED_EVENT, update)
    return () => window.removeEventListener(PROGRESS_SYNCED_EVENT, update)
  }, [])
  return (
    <div className="page settings-page">
      <h1>設定</h1>
      <p className="page-lead">1日の学習量を変更し、端末間の同期と復習の設定を確認できます。</p>

      <section className="panel" id="study-limits" aria-labelledby="study-limits-title">
        <h2 id="study-limits-title">1日の学習量</h2>
        <p>0枚にすると、その種類の出題を休止します。</p>
        {STUDY_SETTINGS.map((deck) => {
          const initial = getSettings(deck.key)
          return <StudyLimitForm key={`${deck.key}:${initial.newPerDay}:${initial.reviewsPerDay}`} deck={deck} initial={initial} />
        })}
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

function StudyLimitForm({ deck, initial }: { deck: typeof STUDY_SETTINGS[number]; initial: StudyLimits }) {
  const [saved, setSaved] = useState(false)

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
            max={deck.max[field]}
            step={1}
            required
            defaultValue={initial[field]}
            onChange={() => setSaved(false)}
          />
        </label>
      ))}
      <div className="settings-actions">
        <button className="btn-secondary" type="submit">保存</button>
        {saved && <span className="settings-saved" role="status">保存しました</span>}
      </div>
    </form>
  )
}
