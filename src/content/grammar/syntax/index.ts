import type { GrammarTopic } from '../types'
import { syntaxA1 } from './a1'
import { syntaxA2 } from './a2'
import { syntaxB1 } from './b1'
import { syntaxB2 } from './b2'

/** 文型・文構造の学習内容。カードの集計とテストに使う。 */
export const SYNTAX_AREAS = {
  parts: '品詞・文の構成要素',
  patterns: '5文型の理解・識別',
  verbs: '自動詞・他動詞・動詞の語法',
  elements: '目的語・補語・修飾語',
  phrases: '句・節・準動詞の構造',
  analysis: '複雑な英文の構造分析',
} as const

export type SyntaxArea = keyof typeof SYNTAX_AREAS

export const syntaxAreaOf: Readonly<Record<string, SyntaxArea>> = {
  'a1-syntax-word-classes': 'parts',
  'a1-syntax-sentence-elements': 'parts',
  'a1-syntax-modifiers': 'parts',
  'a1-syntax-sv-svc': 'patterns',
  'a1-syntax-svo': 'patterns',
  'a1-syntax-verbs-and-objects': 'verbs',
  'a1-syntax-svoo': 'patterns',
  'a1-syntax-svoc': 'patterns',
  'a1-syntax-adverb-prep-conj': 'parts',
  'a1-syntax-five-patterns-practice': 'patterns',
  'a2-syntax-pattern-meanings': 'patterns',
  'a2-syntax-o-or-c': 'elements',
  'a2-syntax-adjective-or-adverb-complement': 'elements',
  'a2-syntax-svoo-rewrite': 'elements',
  'a2-syntax-transitive-verbs': 'verbs',
  'a2-syntax-word-class-by-role': 'parts',
  'a2-syntax-build-by-pattern': 'patterns',
  'a2-syntax-phrase-and-clause': 'phrases',
  'a2-syntax-verbs-both-ways': 'verbs',
  'b1-syntax-passive-patterns': 'analysis',
  'b1-syntax-beyond-five-patterns': 'patterns',
  'b1-syntax-adjective-clauses': 'phrases',
  'b1-syntax-noun-clauses': 'phrases',
  'b1-syntax-prepositional-phrases': 'elements',
  'b1-syntax-one-verb-many-patterns': 'verbs',
  'b1-syntax-verb-pairs': 'verbs',
  'b1-syntax-required-or-optional': 'elements',
  'b1-syntax-infinitive-roles': 'phrases',
  'b1-syntax-ing-ed-roles': 'phrases',
  'b1-syntax-causative-perception': 'analysis',
  'b1-syntax-find-the-skeleton': 'analysis',
  'b1-syntax-adverb-clauses': 'phrases',
  'b2-syntax-secondary-complements': 'elements',
  'b2-syntax-dummy-it': 'analysis',
  'b2-syntax-existential-there': 'analysis',
  'b2-syntax-verb-complement-patterns': 'verbs',
  'b2-syntax-nested-clauses': 'phrases',
  'b2-syntax-structural-ambiguity': 'analysis',
  'b2-syntax-ellipsis-insertion': 'analysis',
  'b2-syntax-participle-clause-structure': 'phrases',
  'b2-syntax-long-sentences': 'analysis',
  'b2-syntax-cleft-or-dummy': 'analysis',
  'b2-syntax-inversion-structure': 'analysis',
}

/** 文型・文構造の事項。前提と難易度により、各レベルの既存カリキュラムの間に並ぶ。 */
export const syntaxTopics: GrammarTopic[] = [...syntaxA1, ...syntaxA2, ...syntaxB1, ...syntaxB2]
