import { a1 } from './a1'
import { a2 } from './a2'
import { b1 } from './b1'
import { b2 } from './b2'
import { orderTopics } from './curriculum'
import { withFoundationVariants } from './foundation-variants'
import { practiceTopics } from './practice'
import { syntaxTopics } from './syntax'
import { existingDiagrams } from './syntax/existing'
import type { GrammarTopic } from './types'

/** 既存カードのIDと本文を保ったまま、文構造の図を加える。 */
function withDiagrams(topics: GrammarTopic[]): GrammarTopic[] {
  return topics.map((topic) => ({
    ...topic,
    cards: topic.cards.map((card) => {
      const main = existingDiagrams[`${topic.id}:${card.id}`]
      const variant = existingDiagrams[`${topic.id}:${card.id}:variant`]
      if (!main && !variant) return card
      return {
        ...card,
        ...(main && { diagram: [...main] }),
        ...(variant && card.variant && { variant: { ...card.variant, diagram: [...variant] } }),
      }
    }),
  }))
}

export const grammarTopics = orderTopics(withDiagrams([
  ...withFoundationVariants([...a1, ...a2]), ...b1, ...b2, ...practiceTopics, ...syntaxTopics,
]))

export function grammarCardId(topicId: string, cardId: string): string {
  return `grammar:${topicId}:${cardId}`
}

export const grammarEntries = grammarTopics.flatMap((topic) =>
  topic.cards.map((content) => ({ id: grammarCardId(topic.id, content.id), topic, content })),
)

export const grammarById = new Map(grammarEntries.map((entry) => [entry.id, entry]))
export const topicById = new Map(grammarTopics.map((topic) => [topic.id, topic]))
