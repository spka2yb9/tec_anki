import type { GrammarCard, GrammarTopic } from './types'

export function a2Topic(id: string, title: string, difficulty: number, prerequisites: string[], cards: GrammarCard[]): GrammarTopic {
  return { id, title, level: 'A2', difficulty, prerequisites, cards }
}

export function a2Card(
  id: string,
  kind: GrammarCard['kind'],
  prompt: string,
  answer: string,
  explanation: string,
  english: string,
  japanese: string,
  front?: string[],
): GrammarCard {
  return { id, kind, prompt, answer, explanation, examples: [{ english, japanese }], front }
}

export function a2Write(
  id: string,
  kind: 'translation' | 'ordering' | 'correction' | 'application',
  prompt: string,
  english: string,
  japanese: string,
  explanation: string,
  front?: string[],
): GrammarCard {
  return a2Card(id, kind, prompt, english, explanation, english, japanese, front)
}
