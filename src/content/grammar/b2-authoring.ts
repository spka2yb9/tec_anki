import type { GrammarCard, GrammarExample, GrammarTopic } from './types'

export function topic(id: string, title: string, difficulty: number, prerequisites: string[], cards: GrammarCard[]): GrammarTopic {
  return { id, title, difficulty, prerequisites, cards, level: 'B2' }
}

export function card(
  id: string, kind: GrammarCard['kind'], prompt: string, front: string | string[] | null,
  answer: string, explanation: string, english: string, japanese: string, alternatives?: string[],
  moreExamples: GrammarExample[] = [],
): GrammarCard {
  return {
    id, kind, prompt, front: typeof front === 'string' ? [front] : front ?? undefined,
    answer, explanation, examples: [{ english, japanese }, ...moreExamples], alternatives,
  }
}
