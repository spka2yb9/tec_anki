import type { GrammarCard, GrammarFace, GrammarLevel, GrammarTopic, PracticeFocus } from '../types'

export type FaceDraft = {
  prompt: string
  /** 表に出す英文。 */
  front?: string[]
  answer: string
  explanation: string
  examples: [english: string, japanese: string][]
  /** 別解。英作文では必須。 */
  alternatives?: string[]
  /** 答えの後に示す文構造の図。 */
  diagram?: string[]
}

function face({ examples, ...rest }: FaceDraft): GrammarFace {
  return { ...rest, examples: examples.map(([english, japanese]) => ({ english, japanese })) }
}

export function practiceCard(id: string, kind: GrammarCard['kind'], main: FaceDraft, variant?: FaceDraft): GrammarCard {
  return { id, kind, ...face(main), ...(variant && { variant: face(variant) }) }
}

export function practiceTopic(
  level: GrammarLevel, focus: PracticeFocus, id: string, title: string, difficulty: number,
  prerequisites: string[], cards: GrammarCard[],
): GrammarTopic {
  return { id, title, level, focus, difficulty, prerequisites, cards }
}
