import { beforeEach, describe, expect, it } from 'vitest'
import { getListeningMode, getSettings, saveListeningMode, saveSettings } from './settings'
import { GRAMMAR_KEYS, KEYS } from './storage'

beforeEach(() => {
  window.localStorage.clear()
})

describe('settings', () => {
  it('単語の設定に上限を設けず、100枚を超える値も保存する', () => {
    saveSettings(KEYS.settings, { newPerDay: 250, reviewsPerDay: 900 })
    expect(getSettings(KEYS.settings)).toEqual({ newPerDay: 250, reviewsPerDay: 900 })
  })

  it('文法の設定にも上限を設けない', () => {
    saveSettings(GRAMMAR_KEYS.settings, { newPerDay: 25, reviewsPerDay: 80 })
    expect(getSettings(GRAMMAR_KEYS.settings)).toEqual({ newPerDay: 25, reviewsPerDay: 80 })
  })

  it('負の値は0に、整数でない値は既定値に戻す', () => {
    saveSettings(KEYS.settings, { newPerDay: -3, reviewsPerDay: 2.5 })
    expect(getSettings(KEYS.settings)).toEqual({ newPerDay: 0, reviewsPerDay: 200 })
  })

  it('従来の設定ではリスニングを無効にし、学習量を保存しても切り替えを維持する', () => {
    saveSettings(KEYS.settings, { newPerDay: 7, reviewsPerDay: 90 })
    expect(getListeningMode()).toBe(false)
    saveListeningMode(true)
    expect(getSettings(KEYS.settings)).toEqual({ newPerDay: 7, reviewsPerDay: 90 })
    saveSettings(KEYS.settings, { newPerDay: 8, reviewsPerDay: 95 })
    expect(getListeningMode()).toBe(true)
    saveListeningMode(false)
    expect(getSettings(KEYS.settings)).toEqual({ newPerDay: 8, reviewsPerDay: 95 })
    expect(JSON.parse(localStorage.getItem(KEYS.settings)!)).toMatchObject({ listeningMode: false })
  })
})
