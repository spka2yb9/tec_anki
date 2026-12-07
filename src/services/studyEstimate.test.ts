import { describe, expect, it } from 'vitest'
import { grammarEntries } from '../content/grammar'
import { allVocabulary } from '../content/vocabulary'
import { shiftDate } from './dates'
import { State, type StoredCard } from './srs'
import { estimateIntroductionDays, unseenCards } from './studyEstimate'

const TODAY = '2026-12-07'

function card(id: string, state: number = State.Review): StoredCard {
  return {
    cardId: id,
    dueAt: new Date(`${TODAY}T00:00:00`).toISOString(),
    lastReviewAt: null,
    state,
    stability: 1,
    difficulty: 1,
    reps: 1,
    lapses: 0,
    scheduledDays: 1,
    learningStep: 0,
  }
}

describe('estimateIntroductionDays', () => {
  it('未出題が無ければ0日で今日に完了する', () => {
    expect(estimateIntroductionDays(0, 15, 0, TODAY)).toEqual({
      remaining: 0, newPerDay: 15, newDoneToday: 0, days: 0, finishDate: TODAY,
    })
  })

  it('今日の残り枠を1日目として数える', () => {
    expect(estimateIntroductionDays(30, 15, 0, TODAY)).toMatchObject({
      days: 2,
      finishDate: shiftDate(TODAY, 1),
    })
  })

  it('今日すでに新規を出し終えていれば明日から数える', () => {
    expect(estimateIntroductionDays(30, 15, 15, TODAY)).toMatchObject({
      days: 2,
      finishDate: shiftDate(TODAY, 2),
    })
  })

  it('今日の途中まで使った新規数を差し引く', () => {
    expect(estimateIntroductionDays(20, 15, 5, TODAY)).toMatchObject({
      days: 2,
      finishDate: shiftDate(TODAY, 1),
    })
  })

  it('今日の残り枠で収まるなら今日で終わる', () => {
    expect(estimateIntroductionDays(10, 15, 5, TODAY)).toMatchObject({
      days: 1,
      finishDate: TODAY,
    })
  })

  it('新規が0枚/日なら終わらないので null を返す', () => {
    expect(estimateIntroductionDays(10, 0, 0, TODAY)).toBeNull()
  })
})

describe('unseenCards', () => {
  it('記録が無いカードと New のカードを未出題として数える', () => {
    const [first, second] = allVocabulary
    const cards = { [first.id]: card(first.id), [second.id]: card(second.id, State.New) }
    expect(unseenCards('words', cards)).toBe(allVocabulary.length - 1)
  })

  it('単語と文法で別々のカタログを使う', () => {
    const [grammar] = grammarEntries
    const cards = { [grammar.id]: card(grammar.id) }
    expect(unseenCards('words', cards)).toBe(allVocabulary.length)
    expect(unseenCards('grammar', cards)).toBe(grammarEntries.length - 1)
  })
})
