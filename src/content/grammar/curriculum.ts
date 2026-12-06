import { GRAMMAR_LEVELS, type GrammarTopic } from './types'

function compareTopics(a: GrammarTopic, b: GrammarTopic): number {
  return GRAMMAR_LEVELS.indexOf(a.level) - GRAMMAR_LEVELS.indexOf(b.level) || a.difficulty - b.difficulty
}

/** 前提を満たす候補のうち、CEFR・難易度・定義順で先頭の文法事項を選ぶ。 */
export function orderTopics(topics: readonly GrammarTopic[]): GrammarTopic[] {
  const byId = new Map(topics.map((topic) => [topic.id, topic]))
  if (byId.size !== topics.length) throw new Error('文法事項のIDが重複しています')
  for (const topic of topics) {
    if (!GRAMMAR_LEVELS.includes(topic.level) || !Number.isInteger(topic.difficulty) || topic.difficulty < 1) {
      throw new Error(`文法事項の難易度が不正です: ${topic.id}`)
    }
    if (!topic.cards.length || new Set(topic.cards.map(({ id }) => id)).size !== topic.cards.length) {
      throw new Error(`文法カードが空、またはIDが重複しています: ${topic.id}`)
    }
    for (const id of topic.prerequisites) {
      const prerequisite = byId.get(id)
      if (!prerequisite) throw new Error(`前提の文法事項が見つかりません: ${topic.id} → ${id}`)
      if (compareTopics(prerequisite, topic) > 0) throw new Error(`前提の難易度が高すぎます: ${topic.id} → ${id}`)
    }
  }

  const ordered: GrammarTopic[] = []
  const visited = new Set<string>()
  const pending = [...topics].sort(compareTopics)
  while (pending.length) {
    const next = pending.findIndex((topic) => topic.prerequisites.every((id) => visited.has(id)))
    if (next < 0) throw new Error(`文法事項の前提が循環しています: ${pending.map(({ id }) => id).join(', ')}`)
    const [topic] = pending.splice(next, 1)
    ordered.push(topic)
    visited.add(topic.id)
  }
  return ordered
}
