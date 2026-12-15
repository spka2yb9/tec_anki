import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, expect, it, vi } from 'vitest'

vi.mock('../services/speech', () => ({
  NORMAL_RATE: 1,
  SLOW_RATE: 0.5,
  speechService: { isSupported: () => true, prepare: vi.fn(), speak: vi.fn(), stop: vi.fn() },
}))

import { findWord } from '../content/vocabulary'
import { exampleWordVocabulary } from '../content/vocabulary/exampleWords'
import { todayStat } from '../services/daily'
import { unseenWordIds } from '../services/queue'
import { newCard, Rating, reviewCard } from '../services/srs'
import { speechService } from '../services/speech'
import { KEYS } from '../services/storage'
import { PROGRESS_SYNCED_EVENT } from '../services/sync'
import { Settings } from './Settings'
import { WordsStudy } from './WordsStudy'

const speak = vi.mocked(speechService.speak)

beforeEach(() => {
  localStorage.clear()
  vi.clearAllMocks()
  speak.mockReset().mockResolvedValue(undefined)
})

it('例文由来の追加語も出題され、回答が進捗に保存される', async () => {
  // 追加語より前に並ぶ語を学習済みにして、次の新規を追加語にする。
  const added = new Set(exampleWordVocabulary.map((entry) => entry.id))
  const order = unseenWordIds({})
  const target = order.find((id) => added.has(id))!
  const before = order.slice(0, order.indexOf(target))
  const learned = await reviewCard(await newCard(target), Rating.Easy)
  const cards = Object.fromEntries(before.map((id) => [id, { ...learned, cardId: id }]))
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

it('設定画面と単語画面のトグルは同じ設定を保存し、画面を開き直しても状態を保持する', async () => {
  const user = userEvent.setup()
  const settings = render(<MemoryRouter><Settings /></MemoryRouter>)
  const toggle = () => screen.getByRole('button', { name: 'リスニングモード' })
  expect(toggle()).toHaveAttribute('aria-pressed', 'false')
  await user.click(toggle())
  expect(toggle()).toHaveAttribute('aria-pressed', 'true')
  settings.unmount()

  const study = render(<MemoryRouter><WordsStudy /></MemoryRouter>)
  expect(toggle()).toHaveAttribute('aria-pressed', 'true')
  await user.click(toggle())
  expect(toggle()).toHaveAttribute('aria-pressed', 'false')
  study.unmount()
  render(<MemoryRouter><Settings /></MemoryRouter>)
  expect(toggle()).toHaveAttribute('aria-pressed', 'false')
})

it('同じカードの出題形式を切り替え、答えの表示後は次のカードから切り替える', async () => {
  localStorage.setItem(KEYS.settings, JSON.stringify({ newPerDay: 2, reviewsPerDay: 0 }))
  const [firstId, secondId] = unseenWordIds({})
  const first = findWord(firstId)!
  const second = findWord(secondId)!
  let finish!: () => void
  speak.mockImplementationOnce(() => new Promise<void>((resolve) => { finish = resolve }))

  const user = userEvent.setup()
  render(<MemoryRouter><WordsStudy /></MemoryRouter>)
  await user.click(await screen.findByRole('button', { name: '学習を始める' }))
  const article = await screen.findByRole('article')
  const toggle = screen.getByRole('button', { name: 'リスニングモード' })
  const originalSession = localStorage.getItem(KEYS.session)
  expect(article.querySelector('.study-word')).toHaveTextContent(first.word)
  expect(speak).not.toHaveBeenCalled()

  await user.click(toggle)
  expect(speak).toHaveBeenCalledExactlyOnceWith(first.word, { rate: 1, onPlaybackStart: expect.any(Function) })
  expect(article.querySelector('[lang="en"]')).toBeNull()
  expect(article.querySelector('.study-meaning, .study-ipa')).toBeNull()
  expect(within(article).queryByRole('button', { name: /^音声を再生:/ })).not.toBeInTheDocument()
  expect(screen.getByRole('status')).toHaveTextContent('音声を準備中')
  expect(localStorage.getItem(KEYS.session)).toBe(originalSession)
  expect(todayStat().newCards).toBe(0)
  act(() => speak.mock.calls[0][1]?.onPlaybackStart?.())
  expect(screen.getByRole('status')).toHaveTextContent('音声を再生中')
  await user.click(screen.getByRole('button', { name: '音声を聞く' }))
  expect(speak).toHaveBeenCalledTimes(1)

  await user.click(toggle)
  expect(speechService.stop).toHaveBeenCalledTimes(1)
  await act(async () => finish())
  expect(article.querySelector('.study-word')).toHaveTextContent(first.word)
  await user.click(screen.getByRole('button', { name: /答えを表示/ }))
  const answer = article.textContent
  const revealedSession = localStorage.getItem(KEYS.session)
  await user.click(toggle)
  expect(speak).toHaveBeenCalledTimes(1)
  expect(article.textContent).toBe(answer)
  expect(localStorage.getItem(KEYS.session)).toBe(revealedSession)
  await user.click(within(article).getByRole('button', { name: /簡単/ }))

  const replay = await screen.findByRole('button', { name: '音声を聞く' })
  expect(speak).toHaveBeenNthCalledWith(2, second.word, { rate: 1, onPlaybackStart: expect.any(Function) })
  await user.click(replay)
  expect(speak).toHaveBeenNthCalledWith(3, second.word, { rate: 1, onPlaybackStart: expect.any(Function) })
  expect(todayStat()).toMatchObject({ newCards: 1, reviews: 0 })
  await user.click(screen.getByRole('button', { name: /答えを表示/ }))
  const secondAnswer = screen.getByRole('article')
  expect(secondAnswer.querySelector('.study-word')).toHaveTextContent(second.word)
  expect(secondAnswer.querySelector('.study-meaning')).toHaveTextContent(second.meaningsJa.join('、'))
  await user.click(within(secondAnswer).getByRole('button', { name: /簡単/ }))
  expect(await screen.findByRole('heading', { name: '出題するカードがありません' })).toBeInTheDocument()
  expect(todayStat()).toMatchObject({ newCards: 2, reviews: 0, easy: 2 })
  expect(Object.keys(JSON.parse(localStorage.getItem(KEYS.cards)!))).toEqual([firstId, secondId])
})

it('再生の失敗時には回答を記録せず、再試行と離脱時の停止に対応する', async () => {
  localStorage.setItem(KEYS.settings, JSON.stringify({ newPerDay: 1, reviewsPerDay: 0, listeningMode: true }))
  speak.mockRejectedValueOnce(new Error('audio blocked'))
  const user = userEvent.setup()
  const { unmount } = render(<MemoryRouter><WordsStudy /></MemoryRouter>)
  await user.click(await screen.findByRole('button', { name: '学習を始める' }))
  const retry = await screen.findByRole('button', { name: '音声を再試行' })
  expect(screen.getByRole('status')).toHaveTextContent('通常モードに切り替えてください')
  expect(localStorage.getItem(KEYS.cards)).toBeNull()
  expect(todayStat().newCards).toBe(0)
  await user.click(retry)
  expect(speak).toHaveBeenCalledTimes(2)
  unmount()
  expect(speechService.stop).toHaveBeenCalled()
})

it('同期で進捗を読み直しても同じカードの音声を再生し直さない', async () => {
  localStorage.setItem(KEYS.settings, JSON.stringify({ newPerDay: 1, reviewsPerDay: 0, listeningMode: true }))
  const user = userEvent.setup()
  render(<MemoryRouter><WordsStudy /></MemoryRouter>)
  await user.click(await screen.findByRole('button', { name: '学習を始める' }))
  await screen.findByRole('button', { name: '音声を聞く' })
  expect(speak).toHaveBeenCalledTimes(1)
  await act(async () => { window.dispatchEvent(new Event(PROGRESS_SYNCED_EVENT)) })
  await screen.findByRole('button', { name: '音声を聞く' })
  expect(speak).toHaveBeenCalledTimes(1)
  expect(speechService.stop).not.toHaveBeenCalled()
})

it('出題形式を切り替えても通常の復習上限と残りの復習予定を共有する', async () => {
  const [firstId, secondId] = unseenWordIds({})
  const old = new Date(Date.now() - 30 * 86_400_000)
  const learned = await Promise.all([firstId, secondId].map(async (id) => reviewCard(await newCard(id, old), Rating.Easy, old)))
  const [first, second] = learned.sort((a, b) => Date.parse(a.dueAt) - Date.parse(b.dueAt))
  localStorage.setItem(KEYS.cards, JSON.stringify({ [first.cardId]: first, [second.cardId]: second }))
  localStorage.setItem(KEYS.settings, JSON.stringify({ newPerDay: 0, reviewsPerDay: 1 }))

  const user = userEvent.setup()
  render(<MemoryRouter><WordsStudy /></MemoryRouter>)
  await user.click(await screen.findByRole('button', { name: '学習を始める' }))
  await screen.findByRole('article')
  await user.click(screen.getByRole('button', { name: 'リスニングモード' }))
  await user.click(screen.getByRole('button', { name: /答えを表示/ }))
  expect(speak.mock.calls[0][0]).toBe(findWord(first.cardId)?.word)
  await user.click(screen.getByRole('button', { name: /簡単/ }))
  expect(await screen.findByRole('heading', { name: '出題するカードがありません' })).toBeInTheDocument()
  expect(todayStat()).toMatchObject({ newCards: 0, reviews: 1 })
  const cards = JSON.parse(localStorage.getItem(KEYS.cards)!)
  expect(cards[first.cardId].reps).toBe(first.reps + 1)
  expect(cards[second.cardId]).toEqual(second)
})
