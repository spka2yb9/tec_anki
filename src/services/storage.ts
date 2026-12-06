// localStorage の型付きラッパー。ストレージ不可・破損データでもアプリは動作する。

import { noteProgressWrite, progressKeys, schedulePush } from './sync'

const unsaved = new Map<string, string>()

export function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = unsaved.get(key) ?? localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function saveJson(key: string, value: unknown): void {
  const next = JSON.stringify(value)
  try {
    const previous = localStorage.getItem(key)
    localStorage.setItem(key, next)
    unsaved.delete(key)
    noteProgressWrite(key, previous, next)
    schedulePush()
  } catch {
    // 保存できない間も、このタブ内のカード状態を維持する。
    unsaved.set(key, next)
  }
}

/** 進捗キーを消す。同期の設定(トークン・Gist)は残す。 */
export function resetProgress(prefixes: readonly string[]): void {
  for (const key of unsaved.keys()) {
    if (prefixes.some((prefix) => key.startsWith(prefix))) unsaved.delete(key)
  }
  try {
    for (const key of progressKeys()) {
      if (!prefixes.some((prefix) => key.startsWith(prefix))) continue
      const previous = localStorage.getItem(key)
      localStorage.removeItem(key)
      noteProgressWrite(key, previous, null)
    }
    schedulePush()
  } catch {
    // ストレージ不可なら消すものが無いだけ
  }
}

// GitHub Pages のプロジェクトページは `username.github.io` が同一オリジンなので、
// 元アプリ(eng.*)と衝突しないよう tecanki.* の接頭辞を使う。
export const KEYS = {
  /** Record<wordId, StoredCard>。ts-fsrs のカードをシリアライズして保存する。 */
  cards: 'tecanki.cards.v1',
  /** Record<YYYY-MM-DD, DailyStat>。その日に覚えた枚数・評価の内訳。 */
  daily: 'tecanki.daily.v1',
  /** string[] 学習した日(YYYY-MM-DD)。ストリークと合計日数に使う。 */
  studyDays: 'tecanki.studyDays.v1',
  settings: 'tecanki.settings.v1',
  session: 'tecanki.session.v1',
} as const

export const GRAMMAR_KEYS: DeckKeys = {
  cards: 'tecanki.grammar.cards.v1',
  daily: 'tecanki.grammar.daily.v1',
  studyDays: 'tecanki.grammar.studyDays.v1',
  settings: 'tecanki.grammar.settings.v1',
  session: 'tecanki.grammar.session.v1',
}

export type DeckKeys = Readonly<Record<keyof typeof KEYS, string>>
