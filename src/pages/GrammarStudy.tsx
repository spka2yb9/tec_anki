import { grammarById, topicById } from '../content/grammar'
import { CARD_KINDS } from '../content/grammar/types'
import { GrammarCardAnswer } from '../components/GrammarCardAnswer'
import { buildGrammarPlan } from '../services/grammarPlan'
import { GRAMMAR_KEYS } from '../services/storage'
import { isNew, State } from '../services/srs'
import { Study, type StudyDeck } from './Study'

const deck: StudyDeck = {
  keys: GRAMMAR_KEYS,
  title: 'Grammar Anki',
  listUrl: '/grammar/list',
  listLabel: '文法一覧を見る',
  progressLink: { to: '/grammar/progress', label: '文法の進捗を見る' },
  limitRepeats: true,
  plan: buildGrammarPlan,
  hasCard: (id) => grammarById.has(id),
  startNote(plan) {
    const next = grammarById.get(plan.newIds[0] ?? '')
    return (
      <>
        <p>今日の出題 {plan.newIds.length + plan.reviewIds.length}枚（新規 {plan.newIds.length}・復習 {plan.reviewIds.length}）</p>
        {plan.dueTotal > plan.reviewIds.length && (
          <p>今回の上限を超えた復習 {plan.dueTotal - plan.reviewIds.length}枚は、次回の学習に残ります。</p>
        )}
        {next && <p>次に学ぶ文法は {next.topic.level}「{next.topic.title}」です。</p>}
      </>
    )
  },
  presentation(id, stored) {
    const entry = grammarById.get(id)
    if (!entry) return undefined
    const { topic, content } = entry
    const face = stored && !isNew(stored) && stored.reps % 2 === 1 ? content.variant ?? content : content
    const teaching = content === topic.cards[0] || content.kind === 'concept' || content.kind === 'structure' || content.kind === 'example'
    const needsHelp = (stored?.lapses ?? 0) > 0 || stored?.state === State.Relearning
    return {
      front: (
        <>
          <div className="study-meta">
            <span className={`level-badge level-${topic.level.toLowerCase()}`}>{topic.level}</span>
            <span className="study-pos">{topic.title}</span>
            <span className="study-pos">{CARD_KINDS[content.kind]}</span>
          </div>
          <h2 className="grammar-prompt">{face.prompt}</h2>
          {face.front?.map((line, index) => <p key={index} className="grammar-front-en" lang="en">{line}</p>)}
        </>
      ),
      hint: teaching && (!stored || isNew(stored))
        ? '答えを開いて、説明と例文を読んでください。'
        : content.kind === 'composition'
          ? '自分で英文を作ってから表示してください。模範解答と違っても、意味と文法が合っていれば正解です。'
          : '答えを思い出してから表示してください。',
      audio: face.examples[0]?.english,
      back: (
        <>
          <GrammarCardAnswer cardId={id} face={face} />
          {topic.prerequisites.length > 0 && (
            <details className="grammar-prerequisites">
              <summary>{needsHelp ? '迷ったら前提の文法を復習する' : '前提の文法を確認する'}</summary>
              {topic.prerequisites.map((dependency) => {
                const prerequisite = topicById.get(dependency)!
                return (
                  <div key={dependency}>
                    <h3>{prerequisite.title}</h3>
                    <p>{prerequisite.cards[0].answer}</p>
                    <p>{prerequisite.cards[0].explanation}</p>
                  </div>
                )
              })}
            </details>
          )}
        </>
      ),
    }
  },
}

export function GrammarStudy() {
  return <Study deck={deck} />
}
