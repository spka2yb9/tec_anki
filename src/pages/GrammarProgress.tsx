import { Link } from 'react-router-dom'
import { grammarCardId, grammarTopics } from '../content/grammar'
import { GRAMMAR_LEVELS } from '../content/grammar/types'
import { getCards } from '../services/cards'
import { getDaily, todayStat } from '../services/daily'
import { dueReviewIds } from '../services/studyPlan'
import { getStudyDays } from '../services/studyDays'
import { isNew, State } from '../services/srs'
import { GRAMMAR_KEYS } from '../services/storage'

export function GrammarProgress() {
  const cards = getCards(GRAMMAR_KEYS.cards)
  const due = new Set(dueReviewIds(cards))
  const today = todayStat(new Date(), GRAMMAR_KEYS.daily)
  const daily = getDaily(GRAMMAR_KEYS.daily)
  const history = Object.entries(daily).sort(([a], [b]) => b.localeCompare(a)).slice(0, 7)
  const progress = grammarTopics.map((topic) => {
    const ids = topic.cards.map((card) => grammarCardId(topic.id, card.id))
    return {
      topic,
      total: ids.length,
      introduced: ids.filter((id) => cards[id] && !isNew(cards[id])).length,
      learned: ids.filter((id) => cards[id]?.state === State.Review).length,
      due: ids.filter((id) => due.has(id)).length,
    }
  })

  return (
    <div className="page grammar-progress">
      <h1>文法の進捗</h1>
      <p className="page-lead">習得は、FSRSの学習ステップを終えて復習に進んだカードの枚数です。</p>
      <div className="home-actions">
        <Link className="btn-primary" to="/grammar">Grammar Ankiへ戻る</Link>
        <Link className="btn-secondary" to="/settings#study-limits">学習量を設定する</Link>
      </div>
      <section className="panel">
        <h2>学習状況</h2>
        <p>今日の新規 {today.newCards}枚 ／ 今日の復習 {today.reviews}回 ／ 学習日数 {getStudyDays(GRAMMAR_KEYS.studyDays).length}日</p>
        <p>期日が来た復習 {progress.reduce((sum, row) => sum + row.due, 0)}枚</p>
      </section>
      {GRAMMAR_LEVELS.map((level) => {
        const rows = progress.filter(({ topic }) => topic.level === level)
        const completed = rows.filter(({ learned, total }) => learned === total).length
        const introduced = rows.filter((row) => row.introduced > 0).length
        return (
          <details className="panel grammar-level" key={level}>
            <summary>
              <span className={`level-badge level-${level.toLowerCase()}`}>{level}</span>
              <span>学習開始 {introduced}/{rows.length}項目 ・ 習得 {completed}/{rows.length}項目</span>
              <span className="level-track" aria-hidden="true">
                <span className="level-track-started" style={{ width: `${100 * introduced / rows.length}%` }} />
                <span className="level-track-learned" style={{ width: `${100 * completed / rows.length}%` }} />
              </span>
            </summary>
            <ul className="grammar-topics">
              {rows.map(({ topic, learned, total, introduced: started, due: dueCount }) => (
                <li key={topic.id}>
                  <span>{topic.title}</span>
                  <small>学習 {started}/{total} ・ 習得 {learned}/{total} ・ 期日到来 {dueCount}</small>
                </li>
              ))}
            </ul>
          </details>
        )
      })}
      <section className="panel">
        <h2>最近の学習履歴</h2>
        {history.length ? (
          <ul className="grammar-topics">
            {history.map(([date, stat]) => <li key={date}><time dateTime={date}>{date}</time><small>新規 {stat.newCards}枚 ・ 復習 {stat.reviews}回</small></li>)}
          </ul>
        ) : <p>まだ学習履歴がありません。</p>}
      </section>
    </div>
  )
}
