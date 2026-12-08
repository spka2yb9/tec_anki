// イラスト対応表。既存8,800語(baseIllustrations)、新規語彙(new/illustrations)、
// 例文由来の追加語(exampleIllustrations)を合成する。

import { baseVocabularyIllustrations, type VocabularyIllustration } from './baseIllustrations.ts'
import { newVocabularyIllustrations } from './new/illustrations.ts'
import { exampleWordIllustrations } from './exampleIllustrations.ts'

export type { VocabularyIllustration }

export const vocabularyIllustrations: Readonly<Record<string, VocabularyIllustration>> = {
  ...baseVocabularyIllustrations,
  ...newVocabularyIllustrations,
  ...exampleWordIllustrations,
}
