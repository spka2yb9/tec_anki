// 語ごとの FSRS カードの永続化。

import { KEYS, loadJson, saveJson } from './storage'
import type { CardMap, StoredCard } from './srs'

export function getCards(key: string = KEYS.cards): CardMap {
  const raw = loadJson<CardMap>(key, {})
  return raw && typeof raw === 'object' ? raw : {}
}

export function saveCards(cards: CardMap, key: string = KEYS.cards): void {
  saveJson(key, cards)
}

export function putCard(cards: CardMap, id: string, card: StoredCard): CardMap {
  return { ...cards, [id]: card }
}
