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
  composition: '英作文',
  analysis: '構文解析',
  judgment: '正誤判断',
} as const

/** 基礎を学んだ後に、使い分け・英作文・誤り・会話・読解・ニュアンスへ応用する文法事項の領域。 */
export const PRACTICE_FOCUSES = {
  contrast: '類似文法の使い分け',
  composition: '複数の文法を組み合わせた英作文',
  'l1-errors': '日本語話者が間違えやすい文法',
  spoken: '口語・日常会話特有の文法',
  parsing: '長文の構文解析',
  nuance: '文法とニュアンス',
  syntax: '文型・文構造',
} as const

export type PracticeFocus = keyof typeof PRACTICE_FOCUSES

export type GrammarExample = { english: string; japanese: string }

export type GrammarFace = {
  prompt: string
  /** 問題の英文。表では訳や音声を表示しない。 */
  front?: string[]
  answer: string
  explanation: string
  examples: GrammarExample[]
  alternatives?: string[]
  /** 答えの後に示す文構造の図。1行に1文で、[S ...] [V ...] のように要素を角かっこで囲む（書式は diagram.ts）。 */
  diagram?: string[]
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
  /** 実践・応用の文法事項だけが持つ領域。 */
  focus?: PracticeFocus
  /** 教えるカードから練習カードへの順序。 */
  cards: GrammarCard[]
}
