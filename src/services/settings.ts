import { GRAMMAR_KEYS, KEYS, loadJson, saveJson } from './storage'

export type Settings = {
  newPerDay: number
  reviewsPerDay: number
}

export const DEFAULT_SETTINGS: Settings = { newPerDay: 15, reviewsPerDay: 200 }
export const GRAMMAR_SETTINGS: Settings = { newPerDay: 4, reviewsPerDay: 12 }

export const STUDY_SETTINGS = [
  { key: KEYS.settings, title: 'Words Anki', max: { newPerDay: 100, reviewsPerDay: 500 } },
  { key: GRAMMAR_KEYS.settings, title: 'Grammar Anki', max: { newPerDay: 10, reviewsPerDay: 40 } },
] as const

function normalize(settings: unknown, key: string): Settings {
  const grammar = key === GRAMMAR_KEYS.settings
  const defaults = grammar ? GRAMMAR_SETTINGS : DEFAULT_SETTINGS
  const { max } = STUDY_SETTINGS[grammar ? 1 : 0]
  const values = settings as Partial<Settings> | null
  const limit = (value: unknown, fallback: number, ceiling: number) =>
    typeof value === 'number' && Number.isInteger(value) ? Math.max(0, Math.min(value, ceiling)) : fallback
  return {
    newPerDay: limit(values?.newPerDay, defaults.newPerDay, max.newPerDay),
    reviewsPerDay: limit(values?.reviewsPerDay, defaults.reviewsPerDay, max.reviewsPerDay),
  }
}

export function getSettings(key: string = KEYS.settings): Settings {
  return normalize(loadJson(key, null), key)
}

export function saveSettings(key: string, settings: Settings): void {
  saveJson(key, normalize(settings, key))
}
