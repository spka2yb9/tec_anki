import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, expect, it, vi } from 'vitest'

vi.mock('../services/speech', () => ({
  NORMAL_RATE: 1,
  SLOW_RATE: 0.5,
  speechService: { isSupported: () => true, speak: vi.fn(), stop: vi.fn() },
}))

import { exampleWordVocabulary } from '../content/vocabulary/exampleWords'
import { unseenWordIds } from '../services/queue'
import { newCard } from '../services/srs'
import { KEYS } from '../services/storage'
import { WordsStudy } from './WordsStudy'

beforeEach(() => localStorage.clear())

it('例文由来の追加語も出題され、回答が進捗に保存される', async () => {
  // 追加語より前に並ぶ語を学習済みにして、次の新規を追加語にする。
  const added = new Set(exampleWordVocabulary.map((entry) => entry.id))
  const order = unseenWordIds({})
  const target = order.find((id) => added.has(id))!
  const before = order.slice(0, order.indexOf(target))
  const cards = Object.fromEntries(await Promise.all(before.map(async (id) => [id, await newCard(id)] as const)))
  localStorage.setItem(KEYS.cards, JSON.stringify(cards))
  localStorage.setItem(KEYS.settings, JSON.stringify({ newPerDay: 1, reviewsPerDay: 0 }))

  const user = userEvent.setup()
  render(<MemoryRouter><WordsStudy /></MemoryRouter>)
  await user.click(await screen.findByRole('button', { name: '学習を始める' }))
  await user.click(await screen.findByRole('button', { name: /答えを表示/ }))
  expect(screen.getByRole('img', { name: /イラスト。$/ })).toHaveAttribute('src', `/images/vocabulary/example/${target}.svg`)
  await user.click(screen.getByRole('button', { name: /普通/ }))

  const saved = JSON.parse(localStorage.getItem(KEYS.cards)!)
  expect(saved[target].reps).toBe(1)
  const daily = JSON.parse(localStorage.getItem(KEYS.daily)!)
  expect(Object.values(daily)).toMatchObject([{ newCards: 1 }])
})
