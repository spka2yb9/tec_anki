import { describe, expect, it } from 'vitest'
import { diagramText, parseDiagram, splitCaption } from '../diagram'
import { grammarEntries, grammarTopics } from '../index'
import { GRAMMAR_LEVELS, type GrammarCard, type GrammarFace } from '../types'
import { existingDiagrams } from './existing'
import { SYNTAX_AREAS, syntaxAreaOf, syntaxTopics, type SyntaxArea } from './index'

const syntaxEntries = grammarEntries.filter(({ topic }) => topic.focus === 'syntax')
const faces = (card: GrammarCard): GrammarFace[] => [card, ...(card.variant ? [card.variant] : [])]
const normalize = (text: string) => text.replaceAll('’', "'").replace(/\s+/g, ' ').trim()
const fnv = (text: string) => {
  let hash = 0x811c9dc5
  for (const char of text) hash = Math.imul(hash ^ char.codePointAt(0)!, 0x01000193) >>> 0
  return hash.toString(16)
}

// 2026-12 の文型・文構造の拡充で決めた、学習内容とCEFRごとの枚数。
const PLANNED: Record<SyntaxArea, readonly [number, number, number, number]> = {
  parts: [16, 5, 0, 0],
  patterns: [25, 11, 5, 0],
  verbs: [5, 10, 10, 5],
  elements: [0, 15, 10, 5],
  phrases: [0, 5, 22, 11],
  analysis: [0, 0, 15, 32],
}

/** 図の本文。行頭の「解釈1：」などの見出しは除く。 */
const diagramSentence = (line: string) => normalize(diagramText(parseDiagram(splitCaption(line)[1])))

describe('文構造の図の書式', () => {
  it('入れ子の要素とラベルを読み取り、記号を除いた本文を返す', () => {
    const nodes = parseDiagram('[S I] [V know] [O:名詞節 that [s Ken] [v is] [c busy]].')
    expect(nodes[4]).toEqual({
      role: 'O', label: 'O 名詞節', children: ['that ', { role: 's', label: 's 主語', children: ['Ken'] }, ' ',
        { role: 'v', label: 'v 動詞', children: ['is'] }, ' ', { role: 'c', label: 'c 補語', children: ['busy'] }],
    })
    expect(diagramText(nodes)).toBe('I know that Ken is busy.')
    expect(splitCaption('解釈1（手段）：[S I] [V saw]')).toEqual(['解釈1（手段）：', '[S I] [V saw]'])
    expect(splitCaption('[S I] [V said]：')).toEqual(['', '[S I] [V said]：'])
  })

  it('書式の誤りは例外にする', () => {
    for (const line of ['[X I]', '[S I', 'I] [V go]', '[_ There]', '[S:主語I]']) expect(() => parseDiagram(line), line).toThrow()
  })
})

describe('文型・文構造のカード', () => {
  it('学習内容とCEFRごとに計画した枚数を収録する', () => {
    expect(Object.keys(syntaxAreaOf).sort()).toEqual(syntaxTopics.map(({ id }) => id).sort())
    for (const area of Object.keys(SYNTAX_AREAS) as SyntaxArea[]) {
      GRAMMAR_LEVELS.forEach((level, index) => {
        const count = syntaxTopics
          .filter((topic) => syntaxAreaOf[topic.id] === area && topic.level === level)
          .reduce((total, topic) => total + topic.cards.length, 0)
        expect(count, `${level} ${area}`).toBe(PLANNED[area][index])
      })
    }
  })

  it('問題の形式を、概念・識別・構造分析・作文・訂正・比較・文脈に配分する', () => {
    const types: Record<string, string> = {
      concept: '概念', example: '識別', structure: '識別', analysis: '構造分析',
      composition: '英作文', translation: '英作文', ordering: '英作文',
      correction: '誤文訂正', judgment: '誤文訂正', comparison: '書き換え・比較', application: '書き換え・比較',
      situation: '文脈・曖昧', nuance: '文脈・曖昧',
    }
    const counts: Record<string, number> = {}
    for (const { content } of syntaxEntries) counts[types[content.kind]] = (counts[types[content.kind]] ?? 0) + 1
    expect(counts).toEqual({
      概念: 29, 識別: 35, 構造分析: 52, 英作文: 35, 誤文訂正: 24, '書き換え・比較': 24, '文脈・曖昧': 8,
    })
  })

  it('すべての図が書式どおりで、記号を除くとカードの英文と一致する', () => {
    for (const { id, topic, content } of grammarEntries) {
      for (const face of faces(content)) {
        const sources = [
          ...(face.front ?? []), face.answer, ...face.examples.map(({ english }) => english), ...(face.alternatives ?? []),
        ].map(normalize)
        for (const line of face.diagram ?? []) {
          const sentence = diagramSentence(line)
          expect(sentence, `${id}: ${line}`).toMatch(/[a-z]/i)
          expect(sources.some((source) => source.includes(sentence)), `${id}: ${sentence}`).toBe(true)
          // 節の中を小文字で示すのは、名詞節で読み方を学ぶ B1 から。
          if (topic.level === 'A1' || topic.level === 'A2') expect(line, id).not.toMatch(/\[[svocm][ :]/)
        }
      }
    }
  })

  it('問題の表示中に、図の記号や答えになる色分けを出さない', () => {
    for (const { id, content } of grammarEntries) {
      for (const face of faces(content)) {
        expect([face.prompt, ...(face.front ?? [])].join('\n'), id).not.toMatch(/\[[SVOCMsvocm_][ :]/)
      }
    }
  })

  it('構文解析のカードには図がある', () => {
    for (const { id, content } of syntaxEntries) {
      for (const face of faces(content)) if (content.kind === 'analysis') expect(face.diagram?.length, id).toBeGreaterThan(0)
    }
  })

  it('既存カードへの図は、IDの一致するカードにだけ加える', () => {
    const byId = new Map(grammarEntries.map((entry) => [`${entry.topic.id}:${entry.content.id}`, entry]))
    for (const key of Object.keys(existingDiagrams)) {
      const variant = key.endsWith(':variant')
      const entry = byId.get(variant ? key.slice(0, -':variant'.length) : key)
      expect(entry, key).toBeDefined()
      expect(entry!.topic.focus, key).not.toBe('syntax')
      expect((variant ? entry!.content.variant : entry!.content)?.diagram, key).toBeDefined()
    }
  })

  it('拡充前の2,532枚のIDと、既存の事項どうしの順序を変えない', () => {
    const existing = grammarTopics.filter((topic) => topic.focus !== 'syntax')
    const ids = existing.flatMap((topic) => topic.cards.map((card) => `grammar:${topic.id}:${card.id}`)).sort()
    expect(ids).toHaveLength(2532)
    expect(fnv(ids.join('\n'))).toBe('41a38c44')
    expect(fnv(existing.map(({ id }) => id).join('\n'))).toBe('8c7d3c1d')
  })
})
