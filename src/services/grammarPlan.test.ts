import { expect, it } from 'vitest'
import { grammarEntries } from '../content/grammar'
import { EMPTY_DAY } from './daily'
import { buildGrammarPlan } from './grammarPlan'
import { GRAMMAR_SETTINGS } from './settings'
import { State, type StoredCard } from './srs'
import { startSession } from './session'
import { resumeStudy, snapshotStudy } from './studyResume'

const date = '2026-12-05'
const now = Date.parse(`${date}T12:00:00Z`)

function learned(id: string, dueAt = now - 60_000): StoredCard {
  return {
    cardId: id, dueAt: new Date(dueAt).toISOString(), lastReviewAt: new Date(now - 86_400_000).toISOString(),
    state: State.Review, stability: 1, difficulty: 1, reps: 1, lapses: 0, scheduledDays: 1, learningStep: 0,
  }
}

it('新規は前提のカードから順に出し、既習のカードと知らないIDを文法の新規に含めない', () => {
  const first = grammarEntries[0].id
  const cards = { curious: learned('curious'), [first]: learned(first, now + 5000) }
  const plan = buildGrammarPlan(cards, GRAMMAR_SETTINGS, EMPTY_DAY, now)
  expect(plan.newIds).toEqual(grammarEntries.slice(1, 5).map(({ id }) => id))
  expect(plan.reviewIds).toEqual([])
})

it('復習の負担に応じて新規を減らし、上限を超えた期日は変えずに残す', () => {
  const cards = Object.fromEntries(grammarEntries.slice(0, 15).map(({ id }) => [id, learned(id)]))
  const snapshot = JSON.stringify(cards)
  const half = Object.fromEntries(Object.entries(cards).slice(0, 6))
  expect(buildGrammarPlan(half, GRAMMAR_SETTINGS, EMPTY_DAY, now).newIds).toHaveLength(2)
  const plan = buildGrammarPlan(cards, GRAMMAR_SETTINGS, { ...EMPTY_DAY, reviews: 2 }, now)
  expect(plan.reviewIds).toHaveLength(10)
  expect(plan.newIds).toHaveLength(0)
  expect(plan.dueTotal).toBe(15)
  expect(JSON.stringify(cards)).toBe(snapshot)
})

it('再開時は送信元で開いていた答えを表示し、他端末で回答したカードを重複して出さない', () => {
  const [first, second] = grammarEntries.map(({ id }) => id)
  const saved = snapshotStudy({ session: startSession([first, second]), revealed: true }, date, {})
  const plan = buildGrammarPlan({}, GRAMMAR_SETTINGS, EMPTY_DAY, now)
  expect(resumeStudy(saved, plan, date, {}, () => true, true, now)).toMatchObject({
    revealed: true, session: { current: first },
  })
  const cards = { [first]: learned(first, now + 86_400_000) }
  const updatedPlan = buildGrammarPlan(cards, GRAMMAR_SETTINGS, EMPTY_DAY, now)
  expect(resumeStudy(saved, updatedPlan, date, cards, () => true, true, now)).toMatchObject({
    revealed: false, session: { current: second, answered: 0 },
  })
})

it('復習を休止しても新規は出題する', () => {
  const first = grammarEntries[0].id
  const plan = buildGrammarPlan({ [first]: learned(first) }, { ...GRAMMAR_SETTINGS, reviewsPerDay: 0 }, EMPTY_DAY, now)
  expect(plan.newIds).toHaveLength(4)
  expect(plan.reviewIds).toHaveLength(0)
  expect(plan.dueTotal).toBe(1)
})

it('中断中に復習期日が来ても、選出済みの新規カードの答えを保持する', () => {
  const [first, second] = grammarEntries.map(({ id }) => id)
  const cards = { [first]: learned(first) }
  const saved = snapshotStudy({ session: startSession([second]), revealed: true }, date, cards)
  const plan = buildGrammarPlan(cards, { ...GRAMMAR_SETTINGS, reviewsPerDay: 1 }, EMPTY_DAY, now)
  expect(plan.newIds).toEqual([])
  expect(resumeStudy(saved, plan, date, cards, () => true, true, now)).toMatchObject({
    revealed: true, session: { current: second },
  })
})

it('追加された前提カードを再開時の新規カードより先に出す', () => {
  const [first, second] = grammarEntries.map(({ id }) => id)
  const saved = snapshotStudy({ session: startSession([second]), revealed: true }, date, {})
  const plan = buildGrammarPlan({}, GRAMMAR_SETTINGS, EMPTY_DAY, now)
  expect(resumeStudy(saved, plan, date, {}, () => true, true, now)).toMatchObject({
    revealed: false, session: { current: first, queue: [second] },
  })
})

it('新規と復習を1本のキューにまとめ、新規から出す', () => {
  const [first] = grammarEntries.map(({ id }) => id)
  const cards = { [first]: learned(first) }
  const plan = buildGrammarPlan(cards, GRAMMAR_SETTINGS, EMPTY_DAY, now)
  const { session } = resumeStudy(null, plan, date, cards, () => true, true, now)
  expect([session.current, ...session.queue]).toEqual([...plan.newIds, first])
})

it('既存の学習記録を変えずに、追加した文型・文構造のカードを新規として出す', () => {
  const existing = grammarEntries.filter(({ topic }) => topic.focus !== 'syntax')
  const cards = Object.fromEntries(existing.map(({ id }) => [id, learned(id, now + 86_400_000)]))
  const snapshot = JSON.stringify(cards)
  const plan = buildGrammarPlan(cards, GRAMMAR_SETTINGS, EMPTY_DAY, now)
  expect(plan.reviewIds).toEqual([])
  expect(plan.newIds).toEqual(grammarEntries.filter(({ topic }) => topic.focus === 'syntax').slice(0, 4).map(({ id }) => id))
  expect(plan.newIds[0]).toMatch(/^grammar:a1-syntax-/)
  expect(JSON.stringify(cards)).toBe(snapshot)
})
