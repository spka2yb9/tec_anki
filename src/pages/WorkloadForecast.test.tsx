import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../App'
import { EMPTY_DAY } from '../services/daily'
import { shiftDate } from '../services/dates'
import { GRAMMAR_KEYS, KEYS } from '../services/storage'
import { PROGRESS_SYNCED_EVENT } from '../services/sync'
import type { WorkloadForecast as Forecast, WorkloadForecastInput } from '../services/workloadForecast'
import type { WorkloadWorkerInput } from '../services/workloadForecast.worker'
import { WorkloadForecast } from './WorkloadForecast'

const requests: { worker: TestWorker; input: WorkloadWorkerInput }[] = []

class TestWorker extends EventTarget {
  onmessage: ((event: MessageEvent) => void) | null = null

  postMessage(input: WorkloadWorkerInput) {
    requests.push({ worker: this, input: structuredClone(input) })
  }

  terminate = vi.fn()

  send(data: unknown) {
    const event = new MessageEvent('message', { data })
    this.onmessage?.(event)
    this.dispatchEvent(event)
  }
}

function forecast(input: WorkloadForecastInput, newCards: number, neededReviews: number, reviewLimit: number): Forecast {
  const reviews = Math.min(neededReviews, reviewLimit)
  const backlog = neededReviews - reviews
  return {
    days: Array.from({ length: input.days }, (_, index) => ({
      date: shiftDate(input.today, index),
      newCards,
      neededReviews,
      reviews,
      reviewLimit,
      backlog,
      expectedCards: newCards + reviews,
      minutes: (newCards + reviews) / 2,
      overLimit: neededReviews > reviewLimit,
    })),
    averageReviews: neededReviews,
    peakReviews: neededReviews,
    overLimitDays: backlog ? input.days : 0,
    backlog,
    finishDate: shiftDate(input.today, 90),
    finishEstimated: true,
    allIntroduced: false,
    usedInitialRatings: true,
    secondsPerAnswer: 30,
  }
}

async function respond(index: number) {
  await waitFor(() => expect(requests[index]).toBeDefined())
  const { worker, input } = requests[index]
  const words = forecast(input, input.words.settings.newPerDay,
    8 + (input.words.daily[input.today]?.reviews ?? 0), input.words.settings.reviewsPerDay)
  const grammar = forecast(input, input.grammar.settings.newPerDay, 3, input.grammar.settings.reviewsPerDay)
  const all = forecast(input, words.days[0].newCards + grammar.days[0].newCards,
    words.averageReviews + grammar.averageReviews, words.days[0].reviewLimit + grammar.days[0].reviewLimit)
  act(() => worker.send({ result: { words, grammar, all } }))
}

beforeAll(async () => {
  await import('./Settings')
})

beforeEach(() => {
  window.localStorage.clear()
  requests.length = 0
  vi.stubGlobal('Worker', TestWorker)
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('復習負荷予測', () => {
  it('設定画面から開け、30日間を初期表示して期間と学習区分を切り替えられる', async () => {
    const user = userEvent.setup()
    window.history.pushState({}, '', '/settings')
    render(<App />)
    await user.click(await screen.findByRole('link', { name: '復習負荷予測を見る' }, { timeout: 10000 }))

    expect(window.location.pathname).toBe('/settings/workload')
    expect(await screen.findByRole('heading', { level: 1, name: '復習負荷予測' }, { timeout: 10000 })).toBeInTheDocument()
    const range = screen.getByRole('combobox', { name: '予測期間' })
    expect(range).toHaveValue('30')
    expect(within(range).getAllByRole('option').map((option) => option.textContent)).toEqual([
      '7日間', '30日間', '90日間', '180日間', '365日間',
    ])
    const scope = within(screen.getByRole('group', { name: '学習区分' }))
    expect(scope.getByRole('button', { name: '全学習の合計' })).toHaveAttribute('aria-pressed', 'true')
    await respond(0)
    expect(requests[0].input.days).toBe(30)
    expect(await screen.findByText('平均復習必要数')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '日別の詳細' })).toBeInTheDocument()
    await user.click(scope.getByRole('button', { name: 'Words Anki' }))
    expect(scope.getByRole('button', { name: 'Words Anki' })).toHaveAttribute('aria-pressed', 'true')
    await user.click(scope.getByRole('button', { name: 'Grammar Anki' }))
    expect(scope.getByRole('button', { name: 'Grammar Anki' })).toHaveAttribute('aria-pressed', 'true')
    expect(scope.getByRole('button', { name: '全学習の合計' })).toHaveAttribute('aria-pressed', 'false')
    const date = screen.getByRole('combobox', { name: '日付' })
    const secondDate = shiftDate(requests[0].input.today, 1)
    await user.selectOptions(date, secondDate)
    expect(date).toHaveValue(secondDate)
    expect(requests).toHaveLength(1)

    await user.selectOptions(range, '7')
    await waitFor(() => expect(requests[1]?.input.days).toBe(7))
    await user.selectOptions(range, '365')
    expect(range).toHaveValue('365')
    await respond(2)
    await respond(1)
    expect(requests[1].worker.terminate).toHaveBeenCalled()
    expect(requests[2].input.days).toBe(365)
    expect(within(screen.getByRole('combobox', { name: '日付' })).getAllByRole('option')).toHaveLength(365)
    expect(screen.getByText('月ごとの1日平均（未消化は各期間の末日時点）')).toBeInTheDocument()
    await user.selectOptions(range, '30')
    expect(within(screen.getByRole('combobox', { name: '日付' })).getAllByRole('option')).toHaveLength(30)
    expect(requests).toHaveLength(3)
    expect(localStorage.getItem(KEYS.settings)).toBeNull()
    expect(localStorage.getItem(GRAMMAR_KEYS.settings)).toBeNull()
  })

  it('比較条件を実際の設定と別に計算し、明示的に適用した場合だけ保存する', async () => {
    const baseline = { newPerDay: 15, reviewsPerDay: 100 }
    const grammar = { newPerDay: 4, reviewsPerDay: 12 }
    const savedWords = { ...baseline, listeningMode: true }
    localStorage.setItem(KEYS.settings, JSON.stringify(savedWords))
    localStorage.setItem(GRAMMAR_KEYS.settings, JSON.stringify(grammar))
    localStorage.setItem(KEYS.cards, '{}')
    const user = userEvent.setup()
    render(<MemoryRouter><WorkloadForecast /></MemoryRouter>)
    await respond(0)

    const comparison = within(screen.getByRole('form', { name: '学習ペースの比較' }))
    const newLimit = comparison.getByRole('spinbutton', { name: 'Words Anki 新規カードの上限' })
    const reviewLimit = comparison.getByRole('spinbutton', { name: 'Words Anki 復習カードの上限' })
    expect(newLimit).toHaveValue(15)
    await user.clear(newLimit)
    await user.type(newLimit, '5')
    await user.clear(reviewLimit)
    await user.type(reviewLimit, '6')
    await user.click(comparison.getByRole('button', { name: '変更後を予測する' }))
    expect(localStorage.getItem(KEYS.settings)).toBe(JSON.stringify(savedWords))
    expect(comparison.getByRole('button', { name: '変更後の設定を適用する' })).toBeDisabled()
    await respond(1)

    expect(requests[0].input.words.settings).toMatchObject(baseline)
    expect(requests[1].input.words.settings).toMatchObject({ newPerDay: 5, reviewsPerDay: 6 })
    expect(requests[1].input.grammar.settings).toMatchObject(grammar)
    expect(requests[1].input.reuse?.grammar?.days).toHaveLength(30)
    expect(requests[1].input.reuse?.words).toBeUndefined()
    expect(requests[1].input.today).toBe(requests[0].input.today)
    expect(localStorage.getItem(KEYS.settings)).toBe(JSON.stringify(savedWords))
    expect(localStorage.getItem(GRAMMAR_KEYS.settings)).toBe(JSON.stringify(grammar))
    expect(localStorage.getItem(KEYS.cards)).toBe('{}')

    await user.click(comparison.getByRole('button', { name: '変更後の設定を適用する' }))
    expect(JSON.parse(localStorage.getItem(KEYS.settings)!)).toMatchObject({ newPerDay: 5, reviewsPerDay: 6, listeningMode: true })
    expect(JSON.parse(localStorage.getItem(GRAMMAR_KEYS.settings)!)).toMatchObject(grammar)
    expect(localStorage.getItem(KEYS.cards)).toBe('{}')
  })

  it('同期後の新しい進捗で再計算し、古い予測結果で上書きしない', async () => {
    render(<MemoryRouter><WorkloadForecast /></MemoryRouter>)
    await waitFor(() => expect(requests).toHaveLength(1))
    const { today } = requests[0].input
    localStorage.setItem(KEYS.daily, JSON.stringify({ [today]: { ...EMPTY_DAY, reviews: 5, good: 5 } }))
    act(() => window.dispatchEvent(new Event(PROGRESS_SYNCED_EVENT)))
    await respond(1)
    await respond(0)

    expect(requests[0].worker.terminate).toHaveBeenCalled()
    expect(requests[1].input.words.daily[today].reviews).toBe(5)
    const summary = within(screen.getByRole('table', { name: '期間内の予測の要約' }))
    expect(summary.getByRole('row', { name: /平均復習必要数/ })).toHaveTextContent('16枚／日')
  })

  it('予測に失敗した場合に学習データを変更せず、同じ条件で再試行できる', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><WorkloadForecast /></MemoryRouter>)
    await waitFor(() => expect(requests).toHaveLength(1))
    act(() => requests[0].worker.send({ error: '計算エラー' }))
    await user.click(await screen.findByRole('button', { name: '予測をやり直す' }))
    await respond(1)

    expect(requests[1].input).toEqual(requests[0].input)
    expect(await screen.findByText('平均復習必要数')).toBeInTheDocument()
    expect(localStorage.getItem(KEYS.cards)).toBeNull()
    expect(localStorage.getItem(GRAMMAR_KEYS.cards)).toBeNull()
  })
})
