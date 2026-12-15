import { describe, expect, it } from 'vitest'
import { grammarCardId, grammarTopics, topicById } from '../index'
import { GRAMMAR_LEVELS, PRACTICE_FOCUSES, type GrammarFace, type PracticeFocus } from '../types'
import { grammarUnitsFor } from '../units'

const practice = grammarTopics.filter((topic) => topic.focus)
const faces = (topic: (typeof practice)[number]) =>
  topic.cards.flatMap((card) => [{ card, face: card as GrammarFace }, ...(card.variant ? [{ card, face: card.variant }] : [])])

// 2026-12 の実践・応用拡充で決めた、領域とCEFRごとの追加枚数。
const PLANNED: Record<PracticeFocus, readonly [number, number, number, number]> = {
  contrast: [15, 25, 40, 40],
  composition: [5, 15, 35, 45],
  'l1-errors': [25, 30, 25, 20],
  spoken: [10, 20, 25, 25],
  parsing: [0, 10, 25, 45],
  nuance: [5, 10, 20, 25],
  // 文型・文構造（2026-12-15）。学習内容別の枚数は syntax/syntax.test.ts で確認する。
  syntax: [46, 46, 62, 53],
}

describe('実践・応用の文法カード', () => {
  it('領域とCEFRごとに計画した枚数を収録する', () => {
    for (const focus of Object.keys(PRACTICE_FOCUSES) as PracticeFocus[]) {
      GRAMMAR_LEVELS.forEach((level, index) => {
        const count = practice
          .filter((topic) => topic.focus === focus && topic.level === level)
          .reduce((total, topic) => total + topic.cards.length, 0)
        expect(count, `${level} ${focus}`).toBe(PLANNED[focus][index])
      })
    }
  })

  it('拡充前の1,992枚のカードIDを変えず、学習記録を引き継ぐ', () => {
    const ids = grammarTopics.filter((topic) => !topic.focus)
      .flatMap((topic) => topic.cards.map((card) => grammarCardId(topic.id, card.id))).sort()
    // 並べたIDの FNV-1a。既存カードを意図して増やしたときだけ値を更新する。
    let hash = 0x811c9dc5
    for (const char of ids.join('\n')) hash = Math.imul(hash ^ char.codePointAt(0)!, 0x01000193) >>> 0
    expect(ids).toHaveLength(1992)
    expect(hash.toString(16)).toBe('62fe68b5')
  })

  it('既存の基礎を前提にし、同じレベルの基礎より前に出ない', () => {
    for (const topic of practice) {
      expect(topic.prerequisites.length, topic.id).toBeGreaterThan(0)
      const position = grammarTopics.indexOf(topic)
      for (const id of topic.prerequisites) {
        expect(grammarTopics.indexOf(topicById.get(id)!), `${topic.id} → ${id}`).toBeLessThan(position)
      }
    }
  })

  it('既存の単元に含まれ、独立したコースにしない', () => {
    for (const level of GRAMMAR_LEVELS) {
      const units = grammarUnitsFor(level)
      for (const topic of practice.filter((item) => item.level === level)) {
        const unit = units.find(({ topics }) => topics.includes(topic))
        expect(unit?.topics.some((item) => !item.focus), topic.id).toBe(true)
      }
    }
  })

  it('英作文には別解があり、スマートフォンで読める長さに収める', () => {
    for (const topic of practice) {
      for (const { card, face } of faces(topic)) {
        const id = `${topic.id}:${card.id}`
        if (card.kind === 'composition') expect(face.alternatives?.length, id).toBeGreaterThan(0)
        expect(face.prompt.length, id).toBeLessThanOrEqual(100)
        expect(face.answer.length, id).toBeLessThanOrEqual(220)
        expect(face.explanation.length, id).toBeLessThanOrEqual(240)
        expect((face.front ?? []).join('').length, id).toBeLessThanOrEqual(450)
        expect([face.prompt, face.answer, face.explanation].join(''), id).not.toMatch(/\*\*/)
      }
    }
  })

  it('既存カードの英文をそのまま問題に使わない', () => {
    const existing = new Map<string, string>()
    for (const topic of grammarTopics.filter((item) => !item.focus)) {
      for (const card of topic.cards) {
        for (const face of [card, card.variant]) {
          for (const line of face?.front ?? []) existing.set(line.trim(), `${topic.id}:${card.id}`)
        }
      }
    }
    for (const topic of practice) {
      for (const { card, face } of faces(topic)) {
        for (const line of face.front ?? []) {
          expect(existing.get(line.trim()), `${topic.id}:${card.id} 「${line}」`).toBeUndefined()
        }
      }
    }
  })
})
