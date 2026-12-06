import { grammarTimelines } from '../content/grammar/timelines'
import type { GrammarFace } from '../content/grammar/types'
import { AudioButton } from './AudioButton'

export function GrammarCardAnswer({
  cardId, face, alternativeHeading: AlternativeHeading = 'h3',
}: { cardId: string; face: GrammarFace; alternativeHeading?: 'h3' | 'h4' }) {
  const timeline = grammarTimelines[cardId]

  return (
    <>
      <p className="study-meaning grammar-answer">{face.answer}</p>
      <p className="grammar-explanation">{face.explanation}</p>
      {timeline && (
        <ol className="grammar-timeline" aria-label="時間の流れ">
          {timeline.map((point) => <li key={point}>{point}</li>)}
        </ol>
      )}
      {face.examples.map(({ english, japanese }, index) => (
        <div className="study-example" key={index}>
          <p className="example-en">
            <span lang="en">{english}</span>
            <span className="example-audio">
              <AudioButton text={english} />
              <AudioButton text={english} slow />
            </span>
          </p>
          <p className="example-ja">{japanese}</p>
        </div>
      ))}
      {!!face.alternatives?.length && (
        <div className="grammar-alternatives">
          <AlternativeHeading className="grammar-alternatives-title">別解</AlternativeHeading>
          <ul>
            {face.alternatives.map((text) => (
              <li key={text}><span lang="en">{text}</span> <AudioButton text={text} /></li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
