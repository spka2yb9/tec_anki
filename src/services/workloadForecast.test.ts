// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { EMPTY_DAY } from './daily'
import { shiftDate } from './dates'
import { unseenGrammarIds } from './grammarPlan'
import { unseenWordIds } from './queue'
import { getCardScheduler, newCard, Rating, reviewCard, State, storeScheduledCard, type StoredCard } from './srs'
import { simulateDeckWorkload, simulateWorkload, type WorkloadDeckSnapshot } from './workloadForecast'

const TODAY = '2026-12-15'
const FIRST_REVIEW = new Date(`${shiftDate(TODAY, -4)}T18:00:00`)
const WORDS = unseenWordIds({})
const GRAMMAR = unseenGrammarIds({})

function snapshot(newPerDay: number, reviewsPerDay: number): WorkloadDeckSnapshot {
  return { cards: {}, daily: {}, settings: { newPerDay, reviewsPerDay } }
}

async function reviewed(id: string, dueAt = new Date(`${TODAY}T12:00:00`)): Promise<StoredCard> {
  const card = await reviewCard(await newCard(id, FIRST_REVIEW), Rating.Easy, FIRST_REVIEW)
  return { ...card, dueAt: dueAt.toISOString() }
}

describe('FSRS による学習負荷予測', () => {
  it('通常の回答処理と予測で新規、短期学習、復習のFSRS状態が一致する', async () => {
    const scheduler = await getCardScheduler()
    let actual = await newCard(WORDS[0], FIRST_REVIEW)
    let simulated = scheduler.newCard(WORDS[0], FIRST_REVIEW)
    expect(storeScheduledCard(simulated)).toEqual(actual)
    for (const grade of [Rating.Good, Rating.Good, Rating.Again, Rating.Good]) {
      const at = new Date(actual.dueAt)
      actual = await reviewCard(actual, grade, at)
      simulated = scheduler.review(simulated, grade, at)
      expect(storeScheduledCard(simulated)).toEqual(actual)
    }
    const earlier = new Date(simulated.dueAt)
    const later = new Date(earlier.getTime() + 30 * 86_400_000)
    expect(scheduler.retrievability(simulated, earlier)).toBeGreaterThan(scheduler.retrievability(simulated, later))
  })

  it('新規の導入で当日・後日の復習が発生し、同一条件の期間が重なる日は予測が一致する', async () => {
    const input = snapshot(1, 10)
    const baseline = await simulateDeckWorkload('words', input, TODAY, 7)
    const extended = await simulateDeckWorkload('words', input, TODAY, 30)
    expect(baseline.days).toEqual(extended.days.slice(0, 7))
    expect(baseline.days[0].newCards).toBe(1)
    expect(baseline.days[0].reviews).toBeGreaterThan(0)
    expect(baseline.days.slice(1).some((day) => day.neededReviews > 1)).toBe(true)
    expect(baseline.usedInitialRatings).toBe(true)
    expect(baseline.finishDate).toBe(shiftDate(TODAY, WORDS.length - 1))
    expect(baseline.days[0].minutes).toBe(baseline.days[0].expectedCards / 2)
  })

  it('復習上限で残った期日到来済みカードを繰り越し、設定が0なら休止する', async () => {
    const input = snapshot(0, 1)
    const cards = await Promise.all(WORDS.slice(0, 3).map((id) => reviewed(id)))
    input.cards = Object.freeze(Object.fromEntries(cards.map((card) => [card.cardId, Object.freeze(card)])))
    input.daily[TODAY] = { ...EMPTY_DAY, easy: 30 }
    const saved = structuredClone(input)
    const forecast = await simulateDeckWorkload('words', input, TODAY, 7)
    expect(forecast.days.slice(0, 3).map((day) => day.backlog)).toEqual([2, 1, 0])
    expect(forecast.days[0].overLimit).toBe(true)
    expect(forecast.days.every((day) => day.newCards === 0)).toBe(true)
    expect(forecast.finishDate).toBeNull()
    expect(forecast.usedInitialRatings).toBe(false)
    const paused = await simulateDeckWorkload('words', { ...input, settings: { newPerDay: 0, reviewsPerDay: 0 } }, TODAY, 7)
    expect(paused.days.every((day) => day.neededReviews === 3 && day.reviews === 0)).toBe(true)
    expect(input).toEqual(saved)
  })

  it('文法では復習を優先し、今日の実績を差し引き、各デッキを合計しても上限超過の日を識別できる', async () => {
    const words = snapshot(3, 12)
    words.daily[TODAY] = { ...EMPTY_DAY, newCards: 2, reviews: 1 }
    const grammar = snapshot(4, 1)
    const cards = await Promise.all(GRAMMAR.slice(0, 3).map((id) => reviewed(id)))
    grammar.cards = Object.fromEntries(cards.map((card) => [card.cardId, card]))
    const forecast = await simulateWorkload({ today: TODAY, days: 7, words, grammar })
    expect(forecast.words.days[0]).toMatchObject({ newCards: 1, reviewLimit: 11 })
    expect(forecast.grammar.days[0]).toMatchObject({ newCards: 0, reviewLimit: 1, reviews: 1, overLimit: true })
    expect(forecast.grammar.days.some((day) => day.newCards > 0)).toBe(true)
    for (const [index, row] of forecast.all.days.entries()) {
      const words = forecast.words.days[index]
      const grammar = forecast.grammar.days[index]
      for (const key of ['newCards', 'neededReviews', 'reviews', 'minutes', 'backlog', 'reviewLimit', 'expectedCards'] as const) {
        expect(row[key]).toBe(words[key] + grammar[key])
      }
    }
    expect(forecast.all.days[0].neededReviews).toBeLessThan(forecast.all.days[0].reviewLimit)
    expect(forecast.all.days[0].overLimit).toBe(true)
    expect(forecast.all.allIntroduced).toBe(false)

    const comparison = await simulateWorkload({ today: TODAY, days: 7, words, grammar: snapshot(0, 0) }, { words: forecast.words })
    expect(comparison.words).toBe(forecast.words)
    expect(comparison.grammar.days[0].newCards).toBe(0)
  })

  it('学習途中のカードを復習し、全カードが導入済みなら初回学習の完了日を保持する', async () => {
    const allStarted = snapshot(0, 1)
    const later = new Date(`${shiftDate(TODAY, 30)}T18:00:00`)
    const template = await reviewed(WORDS[0], later)
    allStarted.cards = Object.fromEntries(WORDS.map((id) => [id, { ...template, cardId: id }]))
    const learning = await reviewCard(await newCard(WORDS[0], FIRST_REVIEW), Rating.Good, FIRST_REVIEW)
    expect(learning.state).toBe(State.Learning)
    allStarted.cards[WORDS[0]] = learning
    const forecast = await simulateDeckWorkload('words', allStarted, TODAY, 7)
    expect(forecast.days[0].reviews).toBeGreaterThanOrEqual(1)
    expect(forecast.days.every((day) => day.newCards === 0)).toBe(true)
    expect(forecast.finishDate).toBe(TODAY)
    expect(forecast.allIntroduced).toBe(true)

    allStarted.cards[WORDS[1]] = await newCard(WORDS[1], FIRST_REVIEW)
    const oneUnseen = await simulateDeckWorkload('words', allStarted, TODAY, 7)
    expect(oneUnseen.finishDate).toBeNull()
    expect(oneUnseen.allIntroduced).toBe(false)
  })

  it('本番規模のカードで365日分を処理できる', async () => {
    const words = snapshot(15, 200)
    const grammar = snapshot(4, 12)
    const template = await reviewed(WORDS[0])
    function learnedCards(ids: string[]) {
      return Object.fromEntries(ids.slice(0, Math.floor(ids.length * 0.8)).map((id, index) => [id, {
        ...template,
        cardId: id,
        dueAt: new Date(`${shiftDate(TODAY, index % 45)}T12:00:00`).toISOString(),
      }]))
    }
    words.cards = learnedCards(WORDS)
    grammar.cards = learnedCards(GRAMMAR)
    const started = performance.now()
    const result = await simulateWorkload({ today: TODAY, days: 365, words, grammar })
    const elapsed = performance.now() - started
    console.info(`365日・全${WORDS.length + GRAMMAR.length}枚（学習済み${Object.keys(words.cards).length + Object.keys(grammar.cards).length}枚）: ${Math.round(elapsed)} ms`)
    expect(result.all.days).toHaveLength(365)
    expect(Number.isFinite(result.all.averageReviews)).toBe(true)
    expect(result.all.peakReviews).toBeGreaterThan(0)
  }, 90_000)
})
