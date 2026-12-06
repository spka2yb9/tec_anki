import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { grammarEntries } from '../content/grammar'
import { allVocabulary } from '../content/vocabulary'
import { EMPTY_DAY } from '../services/daily'
import { shiftDate, todayString } from '../services/dates'
import { State, type StoredCard } from '../services/srs'
import { GRAMMAR_KEYS, KEYS } from '../services/storage'
import { PROGRESS_SYNCED_EVENT } from '../services/sync'
import { Stats } from './Stats'

beforeEach(() => {
  window.localStorage.clear()
})

function renderStats() {
  return render(<MemoryRouter><Stats /></MemoryRouter>)
}

function reviewCard(id: string, reviewed: string, due: string): StoredCard {
  return {
    cardId: id,
    dueAt: new Date(`${due}T12:00:00`).toISOString(),
    lastReviewAt: new Date(`${reviewed}T12:00:00`).toISOString(),
    state: State.Review,
    stability: 6,
    difficulty: 5,
    reps: 2,
    lapses: 0,
    scheduledDays: 1,
    learningStep: 0,
  }
}

function seedProgress() {
  const today = todayString()
  const yesterday = shiftDate(today, -1)
  const tomorrow = shiftDate(today, 1)
  const word = allVocabulary.find(({ level }) => level === 'A1')!
  const grammar = grammarEntries.filter(({ topic }) => topic.level === 'B2')
  const [firstGrammar, secondGrammar] = grammar

  localStorage.setItem(KEYS.cards, JSON.stringify({
    [word.id]: reviewCard(word.id, yesterday, tomorrow),
    [firstGrammar.id]: reviewCard(firstGrammar.id, yesterday, tomorrow),
  }))
  localStorage.setItem(GRAMMAR_KEYS.cards, JSON.stringify({
    [firstGrammar.id]: reviewCard(firstGrammar.id, yesterday, tomorrow),
    [secondGrammar.id]: reviewCard(secondGrammar.id, yesterday, tomorrow),
    'retired-card-id': reviewCard('retired-card-id', yesterday, tomorrow),
  }))
  localStorage.setItem(KEYS.daily, JSON.stringify({
    [today]: { ...EMPTY_DAY, newCards: 2, reviews: 3, again: 1, good: 3, easy: 1 },
  }))
  localStorage.setItem(GRAMMAR_KEYS.daily, JSON.stringify({
    [yesterday]: { ...EMPTY_DAY, reviews: 2, good: 2 },
    [today]: { ...EMPTY_DAY, newCards: 1, reviews: 6, again: 2, hard: 1, good: 3, easy: 1 },
  }))
  localStorage.setItem(KEYS.studyDays, JSON.stringify([today]))
  localStorage.setItem(GRAMMAR_KEYS.studyDays, JSON.stringify([yesterday, today]))

  return { today, yesterday, tomorrow, grammarTotal: grammar.length }
}

describe('Stats', () => {
  it('主要なセクションと指標を表示する', () => {
    renderStats()
    expect(screen.getByRole('heading', { level: 1, name: '統計' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '学習の全体像' })).toBeInTheDocument()
    const overview = screen.getByRole('region', { name: '学習の全体像' })
    expect(within(overview).getByRole('heading', { level: 3, name: '単語' })).toBeInTheDocument()
    expect(within(overview).getByRole('heading', { level: 3, name: '文法' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'レベル別の定着' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '今後14日の復習' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '学習カレンダー' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '評価の内訳' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '最近の学習履歴' })).toBeInTheDocument()
  })

  it('成熟度ドーナツとチャートに説明を付ける', () => {
    renderStats()
    expect(screen.getByRole('img', { name: /成熟/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /直近12週間の学習カレンダー/ })).toBeInTheDocument()
  })

  it('記録が無くても0で表示する', () => {
    renderStats()
    expect(screen.getAllByText('0%').length).toBeGreaterThan(0)
    expect(screen.getByRole('region', { name: '最近の学習履歴' })).toHaveTextContent('まだ学習履歴がありません。')
    expect(screen.getByRole('img', { name: /直近12週間の学習カレンダー/ })).toHaveAccessibleName(/学習した日 0日/)
  })

  it('表示中に同期された学習記録を集計し直す', () => {
    renderStats()
    const calendar = screen.getByRole('img', { name: /直近12週間の学習カレンダー/ })
    expect(calendar).toHaveAccessibleName(/学習した日 0日/)

    seedProgress()
    fireEvent(window, new Event(PROGRESS_SYNCED_EVENT))
    expect(calendar).toHaveAccessibleName(/学習した日 2日/)
    expect(within(screen.getByRole('region', { name: '評価の内訳' })).getByText('全期間 14回')).toBeInTheDocument()
  })

  it('両デッキの同日の回答を同じ日に合算し、単語・文法だけに切り替えられる', async () => {
    const user = userEvent.setup()
    const { today, yesterday } = seedProgress()
    renderStats()

    const wordsSummary = screen.getByRole('article', { name: '単語' })
    const grammarSummary = screen.getByRole('article', { name: '文法' })
    expect(within(wordsSummary).getByText('2 / 15')).toBeInTheDocument()
    expect(within(wordsSummary).getByText('3 / 200')).toBeInTheDocument()
    expect(within(grammarSummary).getByText('1 / 4')).toBeInTheDocument()
    expect(within(grammarSummary).getByText('6 / 12')).toBeInTheDocument()

    const calendar = () => screen.getByRole('img', { name: /直近12週間の学習カレンダー/ })
    const activity = () => screen.getByRole('img', { name: /直近14日の学習量/ })
    const ratings = () => screen.getByRole('region', { name: '評価の内訳' })
    const history = () => within(screen.getByRole('region', { name: '最近の学習履歴' })).getAllByRole('row').slice(1)
    expect(screen.getByRole('button', { name: 'すべて' })).toHaveAttribute('aria-pressed', 'true')
    expect(within(calendar()).getByTitle(`${today} 12回`)).toBeInTheDocument()
    expect(within(calendar()).getByTitle(`${yesterday} 2回`)).toBeInTheDocument()
    expect(activity()).toHaveAccessibleName(/復習9・新規3/)
    expect(within(ratings()).getByText(/全期間\s*14回/)).toBeInTheDocument()
    expect(history()).toHaveLength(2)
    expect(within(history()[0]).getAllByRole('cell').at(-1)).toHaveTextContent(/^12(?:回)?$/)

    const words = screen.getByRole('button', { name: '単語' })
    await user.click(words)
    expect(words).toHaveAttribute('aria-pressed', 'true')
    expect(within(calendar()).getByTitle(`${today} 5回`)).toBeInTheDocument()
    expect(within(calendar()).queryByTitle(`${yesterday} 2回`)).not.toBeInTheDocument()
    expect(activity()).toHaveAccessibleName(/復習3・新規2/)
    expect(within(ratings()).getByText(/全期間\s*5回/)).toBeInTheDocument()
    expect(history()).toHaveLength(1)
    expect(within(history()[0]).getAllByRole('cell').at(-1)).toHaveTextContent(/^5(?:回)?$/)

    const grammar = screen.getByRole('button', { name: '文法' })
    await user.click(grammar)
    expect(grammar).toHaveAttribute('aria-pressed', 'true')
    expect(words).toHaveAttribute('aria-pressed', 'false')
    expect(within(calendar()).getByTitle(`${today} 7回`)).toBeInTheDocument()
    expect(within(calendar()).getByTitle(`${yesterday} 2回`)).toBeInTheDocument()
    expect(activity()).toHaveAccessibleName(/復習6・新規1/)
    expect(within(ratings()).getByText(/全期間\s*9回/)).toBeInTheDocument()
    expect(history()).toHaveLength(2)
    expect(within(history()[0]).getAllByRole('cell').at(-1)).toHaveTextContent(/^7(?:回)?$/)
  })

  it('レベル別の習得と復習予定をデッキごとに集計し、別の教材や廃止したIDを除く', async () => {
    const user = userEvent.setup()
    const { tomorrow, grammarTotal } = seedProgress()
    const a1Words = allVocabulary.filter(({ level }) => level === 'A1').length
    const next = `${Number(tomorrow.slice(5, 7))}/${Number(tomorrow.slice(8, 10))}`
    renderStats()

    const forecast = () => screen.getByRole('img', { name: /今後14日の復習/ })
    const levelRow = (level: 'A1' | 'B2') => within(screen.getByRole('region', { name: 'レベル別の定着' }))
      .getByRole('row', { name: new RegExp(`^${level}(?:\\s|$)`) })
    expect(forecast()).toHaveAccessibleName(new RegExp(`${next} 3枚`))

    await user.click(screen.getByRole('button', { name: '単語' }))
    expect(forecast()).toHaveAccessibleName(new RegExp(`${next} 1枚`))
    expect(levelRow('A1')).toHaveTextContent(`1 / ${a1Words.toLocaleString()}`)

    await user.click(screen.getByRole('button', { name: '文法' }))
    expect(forecast()).toHaveAccessibleName(new RegExp(`${next} 2枚`))
    expect(levelRow('B2')).toHaveTextContent(`2 / ${grammarTotal.toLocaleString()}`)
  })
})
