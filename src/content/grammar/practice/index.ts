import { a1Practice } from './a1'
import { a2ChooseComposeNuance } from './a2-choose-compose-nuance'
import { a2ErrorsSpokenParsing } from './a2-errors-spoken-parsing'
import { b1ChooseNuance } from './b1-choose-nuance'
import { b1ComposeErrors } from './b1-compose-errors'
import { b1SpokenParsing } from './b1-spoken-parsing'
import { b2ChooseNuance } from './b2-choose-nuance'
import { b2ComposeErrors } from './b2-compose-errors'
import { b2ParsingDocuments } from './b2-parsing-documents'
import { b2SpokenParsing } from './b2-spoken-parsing'

/** 実践・応用の文法事項。前提と難易度により、各レベルの既存カリキュラムの間に並ぶ。 */
export const practiceTopics = [
  ...a1Practice,
  ...a2ChooseComposeNuance, ...a2ErrorsSpokenParsing,
  ...b1ChooseNuance, ...b1ComposeErrors, ...b1SpokenParsing,
  ...b2ChooseNuance, ...b2ComposeErrors, ...b2SpokenParsing, ...b2ParsingDocuments,
]
