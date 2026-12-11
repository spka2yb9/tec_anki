import { a1 } from './a1'
import { a2 } from './a2'
import { b1 } from './b1'
import { b2 } from './b2'
import { orderTopics } from './curriculum'
import { withFoundationVariants } from './foundation-variants'
import { practiceTopics } from './practice'

export const grammarTopics = orderTopics([...withFoundationVariants([...a1, ...a2]), ...b1, ...b2, ...practiceTopics])

export function grammarCardId(topicId: string, cardId: string): string {
  return `grammar:${topicId}:${cardId}`
}

export const grammarEntries = grammarTopics.flatMap((topic) =>
  topic.cards.map((content) => ({ id: grammarCardId(topic.id, content.id), topic, content })),
)

export const grammarById = new Map(grammarEntries.map((entry) => [entry.id, entry]))
export const topicById = new Map(grammarTopics.map((topic) => [topic.id, topic]))
