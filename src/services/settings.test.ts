import { beforeEach, describe, expect, it } from 'vitest'
import { getSettings, saveSettings } from './settings'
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
})
