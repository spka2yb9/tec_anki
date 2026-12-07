import { GRAMMAR_KEYS, KEYS, loadJson, saveJson, type DeckKeys } from './storage'

export type Settings = {
  newPerDay: number
  reviewsPerDay: number
}

export const DEFAULT_SETTINGS: Settings = { newPerDay: 15, reviewsPerDay: 200 }
export const GRAMMAR_SETTINGS: Settings = { newPerDay: 4, reviewsPerDay: 12 }

export type StudyDeckSetting = {
  key: string
  keys: DeckKeys
  deck: 'words' | 'grammar'
  title: string
  /** 学習対象の呼び名(例: 単語)。推定表示に使う。 */
  subject: string
  /** 枚数の単位(例: 語 / 枚)。 */
  unit: string
  /** 推定が実際とずれやすい場合の補足。 */
  note?: string
}

export const STUDY_SETTINGS: readonly StudyDeckSetting[] = [
  { key: KEYS.settings, keys: KEYS, deck: 'words', title: 'Words Anki', subject: '単語', unit: '語' },
  {
    key: GRAMMAR_KEYS.settings,
    keys: GRAMMAR_KEYS,
    deck: 'grammar',
    title: 'Grammar Anki',
    subject: '文法カード',
    unit: '枚',
    note: '復習の多い日は新規が減るため、実際にはこれより日数がかかることがあります。',
  },
]

function normalize(settings: unknown, key: string): Settings {
  const grammar = key === GRAMMAR_KEYS.settings
  const defaults = grammar ? GRAMMAR_SETTINGS : DEFAULT_SETTINGS
  const values = settings as Partial<Settings> | null
  // 上限は設けない。0以上の整数だけを受け付け、それ以外は既定値に戻す。
  const limit = (value: unknown, fallback: number) =>
    typeof value === 'number' && Number.isInteger(value) ? Math.max(0, value) : fallback
  return {
    newPerDay: limit(values?.newPerDay, defaults.newPerDay),
    reviewsPerDay: limit(values?.reviewsPerDay, defaults.reviewsPerDay),
  }
}

export function getSettings(key: string = KEYS.settings): Settings {
  return normalize(loadJson(key, null), key)
}

export function saveSettings(key: string, settings: Settings): void {
  saveJson(key, normalize(settings, key))
}
