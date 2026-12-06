export const GRAMMAR_LEVELS = ['A1', 'A2', 'B1', 'B2'] as const
export type GrammarLevel = typeof GRAMMAR_LEVELS[number]

export const CARD_KINDS = {
  concept: '概念理解',
  structure: '構造理解',
  example: '例文理解',
  comparison: '比較',
  cloze: '穴埋め',
  ordering: '並べ替え',
  correction: '誤文訂正',
  translation: '瞬間英作文',
  nuance: 'ニュアンス理解',
  situation: '使用場面',
  application: '応用',
} as const

export type GrammarExample = { english: string; japanese: string }

export type GrammarFace = {
  prompt: string
  /** 問題の英文。表では訳や音声を表示しない。 */
  front?: string[]
  answer: string
  explanation: string
  examples: GrammarExample[]
  alternatives?: string[]
}

export type GrammarCard = GrammarFace & {
  id: string
  kind: keyof typeof CARD_KINDS
  /** 同じ学習目的を別の例で問う復習用の問題。 */
  variant?: GrammarFace
}

export type GrammarTopic = {
  id: string
  title: string
  level: GrammarLevel
  difficulty: number
  prerequisites: string[]
  /** 教えるカードから練習カードへの順序。 */
  cards: GrammarCard[]
}
