import { describe, expect, it } from 'vitest'
import { orderTopics } from './curriculum'
import { grammarEntries, grammarTopics } from './index'
import { CARD_KINDS, GRAMMAR_LEVELS, type GrammarTopic } from './types'
import { grammarUnitsFor } from './units'

describe('文法カリキュラム', () => {
  it('CEFR・難易度・前提の順序を守り、全形式に訳付きの例文がある', () => {
    const ids = new Set<string>()
    const counts = Object.fromEntries(GRAMMAR_LEVELS.map((level) => [level, 0]))
    let previous = grammarTopics[0]
    for (const topic of grammarTopics) {
      expect(GRAMMAR_LEVELS.indexOf(topic.level)).toBeGreaterThanOrEqual(GRAMMAR_LEVELS.indexOf(previous.level))
      if (topic.level === previous.level) expect(topic.difficulty).toBeGreaterThanOrEqual(previous.difficulty)
      for (const prerequisite of topic.prerequisites) expect(ids.has(prerequisite), topic.id).toBe(true)
      ids.add(topic.id)
      counts[topic.level] += 1
      expect(topic.cards.length, topic.id).toBeGreaterThanOrEqual(3)
      expect(['concept', 'structure', 'example', 'comparison', 'nuance', 'situation'], topic.id).toContain(topic.cards[0].kind)
      previous = topic
    }
    expect(new Set(grammarEntries.map(({ id }) => id)).size).toBe(grammarEntries.length)
    expect(new Set(grammarEntries.map(({ content }) => content.kind))).toEqual(new Set(Object.keys(CARD_KINDS)))
    for (const count of Object.values(counts)) expect(count).toBeGreaterThanOrEqual(20)
    for (const { id, content } of grammarEntries) {
      expect(id).toMatch(/^grammar:[a-z0-9-]+:[a-z0-9-]+$/)
      for (const face of [content, content.variant]) {
        if (!face) continue
        expect([face.prompt, face.answer, face.explanation].every((text) => text.trim()), id).toBe(true)
        expect(face.examples.length, id).toBeGreaterThan(0)
        for (const { english, japanese } of face.examples) {
          expect(english.trim(), id).toMatch(/[a-z]/i)
          expect(japanese.trim(), id).toMatch(/[ぁ-んァ-ヶ一-龠]/)
        }
      }
    }
  })

  it('欠落・循環・難易度の逆転を検出する', () => {
    const topic: GrammarTopic = { ...grammarTopics[0], id: 'one', prerequisites: [] }
    const next = { ...topic, id: 'two', prerequisites: ['one'] }
    expect(orderTopics([next, topic])).toEqual([topic, next])
    expect(() => orderTopics([next])).toThrow('見つかりません')
    expect(() => orderTopics([{ ...topic, prerequisites: ['two'] }, next])).toThrow('循環')
    expect(() => orderTopics([{ ...topic, level: 'A2' }, next])).toThrow('難易度')
  })

  it('一覧の単元に全事項が一度ずつ含まれる', () => {
    for (const level of GRAMMAR_LEVELS) {
      const units = grammarUnitsFor(level)
      expect(units.map(({ id }) => id)).not.toContain('other')
      const listed = units.flatMap(({ topics }) => topics.map(({ id }) => id)).sort()
      expect(listed).toEqual(grammarTopics.filter((topic) => topic.level === level).map(({ id }) => id).sort())
    }
  })

  it('同じ設問と提示文を繰り返し登録しない', () => {
    const faces = new Map<string, string>()
    for (const { id, content } of grammarEntries) {
      for (const face of [content, content.variant]) {
        if (!face) continue
        const key = JSON.stringify([face.prompt, ...(face.front ?? [])].map((line) => line.trim()))
        expect(faces.get(key), `${id} と ${faces.get(key)} の設問が重複しています`).toBeUndefined()
        faces.set(key, id)
      }
    }
  })
})
