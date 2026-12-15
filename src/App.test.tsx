import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('./services/speech', () => ({
  NORMAL_RATE: 1,
  SLOW_RATE: 0.5,
  speechService: { isSupported: () => true, speak: vi.fn(), stop: vi.fn() },
}))

import App from './App'
import { grammarEntries, grammarTopics } from './content/grammar'
import { todayStat } from './services/daily'
import { newCard, Rating, reviewCard, State } from './services/srs'
import { GRAMMAR_KEYS, KEYS } from './services/storage'

function visit(path: string) {
  window.history.pushState({}, '', path)
  render(<App />)
}

beforeAll(async () => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  await Promise.all([
    import('./pages/WordsStudy'),
    import('./pages/Words'),
    import('./pages/GrammarStudy'),
    import('./pages/Settings'),
  ])
}, 120_000)

beforeEach(() => {
  window.localStorage.clear()
})

describe('Anki Card の画面', () => {
  it('初期表示でWords Ankiを開き、ページ名を学習画面内に重ねて表示しない', async () => {
    const user = userEvent.setup()
    visit('/')
    await user.click(await screen.findByRole('button', { name: '学習を始める' }, { timeout: 5000 }))
    expect(await screen.findByRole('button', { name: /答えを表示/ })).toBeInTheDocument()
    expect(document.title).toBe('Words Anki | Anki Card')
    expect(screen.queryByRole('heading', { level: 1, name: 'Words Anki' })).not.toBeInTheDocument()
  })

  it('単語一覧を表示する', async () => {
    visit('/words')
    expect(await screen.findByRole('heading', { level: 1, name: '単語一覧' }, { timeout: 5000 })).toBeInTheDocument()
    expect(screen.getByRole('searchbox')).toBeInTheDocument()
  })

  it('共通ナビゲーションから文法一覧を開き、レベルごとの単元を切り替える', async () => {
    const user = userEvent.setup()
    visit('/words')
    const navigation = screen.getByRole('navigation', { name: 'メインナビゲーション' })
    await user.click(within(navigation).getByRole('link', { name: '文法一覧' }))

    expect(await screen.findByRole('heading', { level: 1, name: '文法一覧' }, { timeout: 5000 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: '英文の基本構造・語順・品詞・文型' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 2, name: '過去形・過去進行形・時制の使い分け' })).not.toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(grammarTopics.filter(({ level }) => level === 'A1').length)
    const a1 = screen.getByRole('link', { name: 'A1' })
    expect(a1).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('status')).toHaveTextContent(`${grammarEntries.filter(({ topic }) => topic.level === 'A1').length}枚`)

    const topic = screen.getByRole('button', { name: /文の基本の語順と品詞/ })
    const prompt = '英語で「鳥が鳴く」と言うとき、「鳥が」と「鳴く」のどちらを先に置きますか？'
    expect(topic).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('button', { name: prompt })).not.toBeInTheDocument()
    await user.click(topic)
    const card = screen.getByRole('button', { name: prompt })
    expect(screen.queryByText('「鳥が」を先に置きます。')).not.toBeInTheDocument()
    await user.click(card)
    expect(screen.getByText('「鳥が」を先に置きます。')).toBeInTheDocument()
    expect(screen.getByText('鳥が鳴きます。')).toBeInTheDocument()
    expect(window.localStorage.getItem(GRAMMAR_KEYS.cards)).toBeNull()

    const levelUnits = [
      ['A2', '過去形・過去進行形・時制の使い分け'],
      ['B1', '現在完了形・現在完了進行形・過去完了形'],
      ['B2', '仮定法過去完了・混合仮定法'],
    ] as const
    for (const [level, unit] of levelUnits) {
      await user.click(screen.getByRole('link', { name: level }))
      expect(window.location.pathname + window.location.search).toBe(`/grammar/list?level=${level}`)
      expect(screen.getByRole('link', { name: level })).toHaveAttribute('aria-current', 'page')
      expect(screen.getByRole('heading', { level: 2, name: unit })).toBeInTheDocument()
      expect(screen.queryByRole('heading', { level: 2, name: '英文の基本構造・語順・品詞・文型' })).not.toBeInTheDocument()
      expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(grammarTopics.filter((topic) => topic.level === level).length)
      expect(screen.getByRole('status')).toHaveTextContent(`${grammarEntries.filter(({ topic }) => topic.level === level).length}枚`)
    }

    await user.click(screen.getByRole('link', { name: 'A1' }))
    expect(screen.getByRole('heading', { level: 2, name: '英文の基本構造・語順・品詞・文型' })).toBeInTheDocument()
  })

  it('A2の文法一覧をURLから直接開き、単元の絞り込みと文法事項の検索ができる', async () => {
    const user = userEvent.setup()
    visit('/grammar/list?level=A2')
    expect(await screen.findByRole('heading', { level: 1, name: '文法一覧' }, { timeout: 5000 })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /数えられる名詞・数えられない名詞/ })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { level: 2, name: '英文の基本構造・語順・品詞・文型' })).not.toBeInTheDocument()

    const unit = screen.getByRole('combobox', { name: '単元で絞り込む' })
    const past = '過去形・過去進行形・時制の使い分け'
    await user.selectOptions(unit, screen.getByRole('option', { name: past }))
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 2, name: past })).toBeInTheDocument()

    await user.selectOptions(unit, screen.getByRole('option', { name: 'すべての単元' }))
    await user.click(screen.getByRole('searchbox'))
    await user.paste('some・any で量や数をぼかす')
    expect(screen.getByRole('button', { name: /some・any で量や数をぼかす/ })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /数えられる名詞・数えられない名詞/ })).not.toBeInTheDocument()
  })

  it.each([
    ['B1', '間接疑問文・間接話法・付加疑問文'],
    ['B2', '強調・倒置・省略・代用表現'],
  ])('%sの文法一覧をURLから直接開ける', async (level, unit) => {
    visit(`/grammar/list?level=${level}`)
    expect(await screen.findByRole('heading', { level: 1, name: '文法一覧' }, { timeout: 5000 })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: level })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('heading', { level: 2, name: unit })).toBeInTheDocument()
  })

  it('Grammar Ankiの学習前画面から文法一覧と文法の進捗をそれぞれ開ける', async () => {
    const user = userEvent.setup()
    visit('/grammar')
    await user.click(await screen.findByRole('link', { name: '文法一覧を見る' }, { timeout: 5000 }))
    expect(await screen.findByRole('heading', { level: 1, name: '文法一覧' }, { timeout: 5000 })).toBeInTheDocument()

    const navigation = screen.getByRole('navigation', { name: '学習ページ' })
    await user.click(within(navigation).getByRole('link', { name: 'Grammar Anki' }))
    await user.click(await screen.findByRole('link', { name: '文法の進捗を見る' }, { timeout: 5000 }))
    expect(await screen.findByRole('heading', { level: 1, name: '文法の進捗' }, { timeout: 5000 })).toBeInTheDocument()
  })

  it('従来の学習URLで最初の単語カードを表示する', async () => {
    const user = userEvent.setup()
    visit('/study')
    expect(await screen.findByText(/^今日の出題 \d+枚（新規 \d+・復習 \d+）$/, {}, { timeout: 5000 })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: '学習を始める' }))
    expect(await screen.findByRole('button', { name: /答えを表示/ })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: '単語の進捗を見る' }))
    expect(await screen.findByRole('heading', { level: 1, name: '単語の進捗' }, { timeout: 5000 })).toBeInTheDocument()
  })

  it('404 を表示する', async () => {
    visit('/nope')
    expect(await screen.findByRole('heading', { level: 1, name: 'ページが見つかりません' }, { timeout: 5000 })).toBeInTheDocument()
  })
  it('学習中に両ページを往復しても、それぞれのカードと答えを再開できる', async () => {
    const user = userEvent.setup()
    visit('/study')
    const nav = await screen.findByRole('navigation', { name: '学習ページ' })
    await user.click(await screen.findByRole('button', { name: '学習を始める' }))
    await user.click(await screen.findByRole('button', { name: /答えを表示/ }))
    const word = screen.getByRole('article').textContent
    await user.click(within(nav).getByRole('link', { name: 'Grammar Anki' }))
    const start = await screen.findByRole('button', { name: '学習を始める' })
    expect(document.title).toBe('Grammar Anki | Anki Card')
    expect(screen.queryByRole('heading', { level: 1, name: 'Grammar Anki' })).not.toBeInTheDocument()
    await user.click(start)
    expect(screen.queryByRole('button', { name: /音声を再生/ })).not.toBeInTheDocument()
    await user.click(await screen.findByRole('button', { name: /答えを表示/ }))
    expect(screen.queryByRole('heading', { level: 1, name: 'Grammar Anki' })).not.toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /音声を再生/ }).length).toBeGreaterThan(0)
    await user.click(screen.getByRole('button', { name: /簡単/ }))
    await user.click(await screen.findByRole('button', { name: /答えを表示/ }))
    const grammar = screen.getByRole('article').textContent
    await user.click(within(nav).getByRole('link', { name: 'Words Anki' }))
    await screen.findByRole('button', { name: /簡単/ })
    expect(screen.getByRole('article').textContent).toBe(word)
    await user.click(within(nav).getByRole('link', { name: 'Grammar Anki' }))
    await screen.findByRole('button', { name: /簡単/ })
    expect(screen.getByRole('article').textContent).toBe(grammar)
    expect(window.localStorage.getItem('tecanki.cards.v1')).toBeNull()
    expect(Object.keys(JSON.parse(window.localStorage.getItem('tecanki.grammar.cards.v1')!))).toHaveLength(1)
  })

  it('単語と文法の学習上限を個別に保存する', async () => {
    const user = userEvent.setup()
    visit('/settings')
    const word = await screen.findByRole('spinbutton', { name: 'Words Anki 新規カードの上限' })
    const grammar = screen.getByRole('spinbutton', { name: 'Grammar Anki 新規カードの上限' })
    expect(word).toHaveValue(15)
    expect(grammar).toHaveValue(4)
    expect(screen.getByText(/未出題の単語/)).toBeInTheDocument()
    await user.clear(grammar)
    await user.type(grammar, '3')
    await user.click(within(grammar.closest('form')!).getByRole('button', { name: '保存' }))
    expect(JSON.parse(window.localStorage.getItem('tecanki.grammar.settings.v1')!).newPerDay).toBe(3)
    expect(window.localStorage.getItem('tecanki.settings.v1')).toBeNull()
    expect(word).toHaveValue(15)
  })

  it('単語の通常出題を終えると新規設定の3分の1を追加でき、途中から再開できる', async () => {
    localStorage.setItem(KEYS.settings, JSON.stringify({ newPerDay: 4, reviewsPerDay: 0 }))
    const user = userEvent.setup()
    visit('/study')
    await user.click(await screen.findByRole('button', { name: '学習を始める' }))
    for (let i = 0; i < 4; i += 1) {
      await user.click(await screen.findByRole('button', { name: /答えを表示/ }))
      await user.click(screen.getByRole('button', { name: /簡単/ }))
    }

    expect(await screen.findByRole('heading', { name: '今日の学習が完了しました' })).toBeInTheDocument()
    expect(screen.getByText('追加で新規 1枚・復習 0枚を学習できます。')).toBeInTheDocument()
    expect(todayStat().newCards).toBe(4)
    await user.click(screen.getByRole('button', { name: '追加学習を始める' }))
    await user.click(await screen.findByRole('button', { name: /答えを表示/ }))
    const card = screen.getByRole('article').textContent
    await user.click(screen.getByRole('link', { name: '単語の進捗を見る' }))
    const navigation = screen.getByRole('navigation', { name: '学習ページ' })
    await user.click(within(navigation).getByRole('link', { name: 'Words Anki' }))

    const easy = await screen.findByRole('button', { name: /簡単/ })
    expect(screen.getByRole('article').textContent).toBe(card)
    await user.click(easy)
    expect(await screen.findByRole('heading', { name: '今日の追加学習が完了しました' })).toBeInTheDocument()
    expect(todayStat()).toMatchObject({ newCards: 5, reviews: 0 })
    await user.click(screen.getByRole('link', { name: '単語の進捗を見る' }))
    await user.click(within(navigation).getByRole('link', { name: 'Words Anki' }))
    expect(await screen.findByRole('heading', { name: '今日の追加学習が完了しました' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: '追加学習を始める' })).not.toBeInTheDocument()

    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    vi.useFakeTimers({ toFake: ['Date'] })
    try {
      vi.setSystemTime(tomorrow)
      await user.click(screen.getByRole('link', { name: '単語の進捗を見る' }))
      await user.click(within(navigation).getByRole('link', { name: 'Words Anki' }))
      expect(await screen.findByRole('button', { name: '学習を始める' })).toBeInTheDocument()
      expect(todayStat().newCards).toBe(0)
    } finally {
      vi.useRealTimers()
    }
  })

  it('文法の復習が積み残った日も新規と期日到来済みの復習を設定の3分の1ずつ追加する', async () => {
    const reviewedAt = new Date(Date.now() - 30 * 86_400_000)
    const cards = Object.fromEntries(await Promise.all(grammarEntries.slice(0, 5).map(async ({ id }) => (
      [id, await reviewCard(await newCard(id, reviewedAt), Rating.Easy, reviewedAt)] as const
    ))))
    localStorage.setItem(GRAMMAR_KEYS.cards, JSON.stringify(cards))
    localStorage.setItem(GRAMMAR_KEYS.settings, JSON.stringify({ newPerDay: 4, reviewsPerDay: 3 }))

    const user = userEvent.setup()
    visit('/grammar')
    await user.click(await screen.findByRole('button', { name: '学習を始める' }))
    for (let i = 0; i < 3; i += 1) {
      await user.click(await screen.findByRole('button', { name: /答えを表示/ }))
      await user.click(screen.getByRole('button', { name: /簡単/ }))
    }
    expect(await screen.findByText('追加で新規 1枚・復習 1枚を学習できます。')).toBeInTheDocument()
    expect(todayStat(new Date(), GRAMMAR_KEYS.daily)).toMatchObject({ newCards: 0, reviews: 3 })
    await user.click(screen.getByRole('button', { name: '追加学習を始める' }))
    for (let i = 0; i < 2; i += 1) {
      await user.click(await screen.findByRole('button', { name: /答えを表示/ }))
      await user.click(screen.getByRole('button', { name: /簡単/ }))
    }
    expect(await screen.findByRole('heading', { name: '今日の追加学習が完了しました' })).toBeInTheDocument()
    expect(todayStat(new Date(), GRAMMAR_KEYS.daily)).toMatchObject({ newCards: 1, reviews: 4 })
    expect(Object.values(JSON.parse(localStorage.getItem(GRAMMAR_KEYS.cards)!) as typeof cards).filter((card) => card.reps === 2)).toHaveLength(4)
  })

  it('文法の復習上限で学習ステップを止め、残りの復習予定を保持する', async () => {
    const user = userEvent.setup()
    const [first, second] = grammarEntries.map(({ id }) => id)
    const reviewedAt = new Date(Date.now() - 30 * 86_400_000)
    const firstCard = await reviewCard(await newCard(first, reviewedAt), Rating.Easy, reviewedAt)
    const secondCard = await reviewCard(await newCard(second, reviewedAt), Rating.Easy, reviewedAt)
    localStorage.setItem(GRAMMAR_KEYS.cards, JSON.stringify({ [first]: firstCard, [second]: secondCard }))
    localStorage.setItem(GRAMMAR_KEYS.settings, JSON.stringify({ newPerDay: 0, reviewsPerDay: 1 }))
    visit('/grammar')
    await user.click(await screen.findByRole('button', { name: '学習を始める' }))
    await user.click(await screen.findByRole('button', { name: /答えを表示/ }))
    await user.click(screen.getByRole('button', { name: /もう一度/ }))
    expect(await screen.findByRole('heading', { name: '出題するカードがありません' })).toBeInTheDocument()
    const cards = JSON.parse(localStorage.getItem(GRAMMAR_KEYS.cards)!)
    expect(cards[first].state).toBe(State.Relearning)
    expect(cards[second]).toEqual(secondCard)
  })

  it('一通り出題したら完了画面を挟まず、次の計画のカードへ進む', async () => {
    const user = userEvent.setup()
    const [first] = grammarEntries.map(({ id }) => id)
    const reviewedAt = new Date(Date.now() - 30 * 86_400_000)
    const firstCard = await reviewCard(await newCard(first, reviewedAt), Rating.Easy, reviewedAt)
    localStorage.setItem(GRAMMAR_KEYS.cards, JSON.stringify({ [first]: firstCard }))
    // 復習が多い日は新規を半分に抑えるので、復習1枚 + 新規1枚で始まり、終えると残りの新規枠が出る。
    localStorage.setItem(GRAMMAR_KEYS.settings, JSON.stringify({ newPerDay: 2, reviewsPerDay: 2 }))
    visit('/grammar')
    await user.click(await screen.findByRole('button', { name: '学習を始める' }))
    await user.click(await screen.findByRole('button', { name: /答えを表示/ }))
    await user.click(screen.getByRole('button', { name: /簡単/ }))

    await user.click(await screen.findByRole('button', { name: /答えを表示/ }))
    await user.click(screen.getByRole('button', { name: /簡単/ }))
    expect(await screen.findByRole('button', { name: /答えを表示/ })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'もう一度' })).not.toBeInTheDocument()
    expect(screen.getByText('残り 1枚 ・ 0回回答')).toBeInTheDocument()
    expect(Object.keys(JSON.parse(localStorage.getItem(GRAMMAR_KEYS.cards)!))).toHaveLength(2)
  })

  it('既習カードの別問題を同じIDで復習し、FSRSの回数を引き継ぐ', async () => {
    const user = userEvent.setup()
    const id = 'grammar:a1-articles:first-second-mention'
    const entry = grammarEntries.find((card) => card.id === id)!
    const oldDate = new Date(Date.now() - 60 * 86_400_000)
    const saved = await reviewCard(await newCard(id, oldDate), Rating.Easy, oldDate)
    localStorage.setItem(GRAMMAR_KEYS.cards, JSON.stringify({ [id]: saved }))
    localStorage.setItem(GRAMMAR_KEYS.settings, JSON.stringify({ newPerDay: 0, reviewsPerDay: 1 }))

    visit('/grammar')
    await user.click(await screen.findByRole('button', { name: '学習を始める' }))
    expect(await screen.findByRole('heading', { name: entry.content.variant!.prompt })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /音声を再生/ })).not.toBeInTheDocument()
    await user.click(await screen.findByRole('button', { name: /答えを表示/ }))
    expect(screen.getByText(entry.content.variant!.examples[0].japanese)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /普通/ }))
    await screen.findByRole('heading', { name: '出題するカードがありません' })

    const cards = JSON.parse(localStorage.getItem(GRAMMAR_KEYS.cards)!)
    expect(Object.keys(cards)).toEqual([id])
    expect(cards[id].reps).toBe(saved.reps + 1)
    expect(localStorage.getItem('tecanki.cards.v1')).toBeNull()
  })

  it('文の構造の図は、答えを表示した後に役割の名前つきで出す', async () => {
    const user = userEvent.setup()
    const id = 'grammar:b1-syntax-find-the-skeleton:svoc-long'
    const oldDate = new Date(Date.now() - 60 * 86_400_000)
    const saved = await reviewCard(await newCard(id, oldDate), Rating.Easy, oldDate)
    localStorage.setItem(GRAMMAR_KEYS.cards, JSON.stringify({ [id]: saved }))
    localStorage.setItem(GRAMMAR_KEYS.settings, JSON.stringify({ newPerDay: 0, reviewsPerDay: 1 }))

    visit('/grammar')
    await user.click(await screen.findByRole('button', { name: '学習を始める' }))
    const reveal = await screen.findByRole('button', { name: /答えを表示/ })
    expect(screen.queryByRole('group', { name: '文の構造' })).not.toBeInTheDocument()
    expect(screen.getByRole('article')).not.toHaveTextContent('S 主語')
    await user.click(reveal)
    const diagram = screen.getByRole('group', { name: '文の構造' })
    for (const label of ['S 主語', 'V 動詞', 'O 目的語', 'C 補語']) expect(diagram).toHaveTextContent(label)
    expect(diagram).toHaveTextContent('The long walk from the station to the hotel')
  })

})
