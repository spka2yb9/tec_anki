import { useSyncExternalStore } from 'react'
import { findWord } from '../content/vocabulary'
import { vocabularyIllustrations } from '../content/vocabulary/illustrations'
import { AudioButton } from '../components/AudioButton'
import { ExampleSentence } from '../components/ExampleSentence'
import { VocabularyMemoryImage } from '../components/VocabularyMemoryImage'
import { ListeningModeToggle } from '../components/ListeningMode'
import { KEYS } from '../services/storage'
import { buildTodayPlan } from '../services/queue'
import { getListeningMode, subscribeListeningMode } from '../services/settings'
import { Study, type StudyDeck } from './Study'

const deck: StudyDeck = {
  keys: KEYS,
  title: 'Words Anki',
  listUrl: '/words',
  listLabel: '単語一覧を見る',
  progressLink: { to: '/study/progress', label: '単語の進捗を見る' },
  startNote: (plan) => <p>今日の出題 {plan.newIds.length + plan.reviewIds.length}枚（新規 {plan.newIds.length}・復習 {plan.reviewIds.length}）</p>,
  hasCard: (id) => Boolean(findWord(id)),
  plan: buildTodayPlan,
  presentation(id) {
    const word = findWord(id)
    if (!word) return undefined
    return {
      front: (
        <p className="study-word" lang="en">
          {word.word}
          <AudioButton text={word.word} />
        </p>
      ),
      hint: '意味を思い出してから答えを表示してください。',
      audio: word.word,
      back: (
        <>
          <div className="study-meta">
            {word.pronunciation && <span className="study-ipa" lang="en">{word.pronunciation}</span>}
            <span className="study-pos">{word.partOfSpeech}</span>
            <span className={`level-badge level-${word.level.toLowerCase()}`}>{word.level}</span>
          </div>
          <p className="study-meaning">{word.meaningsJa.join('、')}</p>
          <div className="study-example">
            <p className="example-en">
              <ExampleSentence sentence={word.exampleSentence} card={word} />
              <span className="example-audio">
                <AudioButton text={word.exampleSentence} />
                <AudioButton text={word.exampleSentence} slow />
              </span>
            </p>
            <p className="example-ja">{word.exampleTranslationJa}</p>
          </div>
          {vocabularyIllustrations[id] && (
            <VocabularyMemoryImage illustration={vocabularyIllustrations[id]} />
          )}
        </>
      ),
    }
  },
}

export function WordsStudy() {
  const listening = useSyncExternalStore(subscribeListeningMode, getListeningMode)
  return <Study deck={deck} listening={listening} modeControl={<ListeningModeToggle prepareAudio />} />
}
