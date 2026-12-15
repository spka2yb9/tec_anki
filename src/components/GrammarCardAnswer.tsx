import { parseDiagram, splitCaption, type DiagramNode } from '../content/grammar/diagram'
import { grammarTimelines } from '../content/grammar/timelines'
import type { GrammarFace } from '../content/grammar/types'
import { AudioButton } from './AudioButton'

/** S・V・O・C・M を色と記号・名称の両方で示す。色は役割ごとに一定。 */
function DiagramParts({ nodes }: { nodes: DiagramNode[] }) {
  return nodes.map((node, index) => typeof node === 'string' ? node : (
    <span key={index} className={`syntax-part syntax-${node.role === '_' ? 'x' : node.role.toLowerCase()}`}>
      <span className="syntax-text"><DiagramParts nodes={node.children} /></span>
      <span className="syntax-label" lang="ja">{node.label}</span>
    </span>
  ))
}

export function GrammarCardAnswer({
  cardId, face, alternativeHeading: AlternativeHeading = 'h3',
}: { cardId: string; face: GrammarFace; alternativeHeading?: 'h3' | 'h4' }) {
  const timeline = grammarTimelines[cardId]

  return (
    <>
      <p className="study-meaning grammar-answer">{face.answer}</p>
      {face.diagram && (
        <div className="syntax-diagram" role="group" aria-label="文の構造">
          {face.diagram.map((line) => {
            const [caption, body] = splitCaption(line)
            return (
              <p key={line} className="syntax-line">
                {caption && <span className="syntax-caption" lang="ja">{caption}</span>}
                <span lang="en"><DiagramParts nodes={parseDiagram(body)} /></span>
              </p>
            )
          })}
        </div>
      )}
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
