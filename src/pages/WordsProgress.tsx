import { Link } from 'react-router-dom'
import { findWord } from '../content/vocabulary'
import { getCards } from '../services/cards'
import { getDaily, todayStat } from '../services/daily'
import { levelProgress } from '../services/stats'
import { dueReviewIds } from '../services/studyPlan'
import { getStudyDays } from '../services/studyDays'
import { KEYS } from '../services/storage'

export function WordsProgress() {
  const cards = getCards(KEYS.cards)
  const today = todayStat(new Date(), KEYS.daily)
  const history = Object.entries(getDaily(KEYS.daily)).sort(([a], [b]) => b.localeCompare(a)).slice(0, 7)

  return (
    <div className="page grammar-progress">
      <h1>単語の進捗</h1>
      <p className="page-lead">習得は、FSRSの学習ステップを終えて復習に進んだカードの枚数です。</p>
      <div className="home-actions">
        <Link className="btn-primary" to="/study">Words Ankiへ戻る</Link>
        <Link className="btn-secondary" to="/settings#study-limits">学習量を設定する</Link>
      </div>
      <section className="panel">
        <h2>学習状況</h2>
        <p>今日の新規 {today.newCards}枚 ／ 今日の復習 {today.reviews}回 ／ 学習日数 {getStudyDays(KEYS.studyDays).length}日</p>
        <p>期日が来た復習 {dueReviewIds(cards).filter((id) => findWord(id)).length}枚</p>
      </section>
      {levelProgress(cards).map(({ level, total, started, learned }) => (
        <section className="panel grammar-level" key={level}>
          <span className={`level-badge level-${level.toLowerCase()}`}>{level}</span>
          <span>学習開始 {started}/{total}語 ・ 習得 {learned}/{total}語</span>
          <span className="level-track" aria-hidden="true">
            <span className="level-track-started" style={{ width: `${100 * started / total}%` }} />
            <span className="level-track-learned" style={{ width: `${100 * learned / total}%` }} />
          </span>
        </section>
      ))}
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
