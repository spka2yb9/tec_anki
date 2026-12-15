import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { todayString } from './dates'
import { getListeningMode, getSettings } from './settings'
import type { StoredCard } from './srs'
import { GRAMMAR_KEYS, KEYS, resetProgress } from './storage'
import { noteProgressWrite, pull, push, signedIn, signIn } from './sync'

const FILE = 'tecanki-progress.json'
const COMPANION = 'tecanki-grammar-progress.json'
const TOKEN = 'tecanki.sync.token'
const GIST = 'tecanki.sync.gist'
const SECRET = 'test-secret'
const NOW = Date.now()
const DAY = todayString()

type Files = Record<string, { content?: string; truncated?: boolean; raw_url?: string }>

function installGist(initial: Files = {}) {
  let files = initial
  let failGet = false
  let failPatch = false
  let beforePatch: (() => void) | undefined
  const fetchGist = vi.fn(async (_url: string | URL, request?: RequestInit) => {
    if (request?.method === 'PATCH') {
      if (failPatch) return new Response(null, { status: 500 })
      const before = beforePatch
      beforePatch = undefined
      before?.()
      // GitHub keeps every file omitted from the patch.
      files = { ...files, ...JSON.parse(String(request.body)).files }
      return Response.json({ files })
    }
    if (failGet) return new Response(null, { status: 503 })
    if (String(_url).endsWith('?per_page=100')) return Response.json([{ id: 'existing-gist', files }])
    return Response.json({ files })
  })
  vi.stubGlobal('fetch', fetchGist)
  return {
    fetchGist,
    files: () => files,
    legacyWrite(data: Record<string, string>, savedAt = Date.now()) {
      files = { ...files, [FILE]: wordFile(data, savedAt) }
    },
    failGet: (value: boolean) => { failGet = value },
    failPatch: (value: boolean) => { failPatch = value },
    beforePatch: (callback: () => void) => { beforePatch = callback },
  }
}

function wordFile(data: Record<string, string>, savedAt = NOW - 1000) {
  return { content: JSON.stringify({ savedAt, data }) }
}

function connect() {
  localStorage.setItem(TOKEN, SECRET)
  localStorage.setItem(GIST, 'existing-gist')
}

function read(key: string) {
  const value = localStorage.getItem(key)
  return value === null ? null : JSON.parse(value)
}

function write(key: string, value: unknown) {
  const before = localStorage.getItem(key)
  const next = JSON.stringify(value)
  localStorage.setItem(key, next)
  noteProgressWrite(key, before, next)
}

function accountStorage(): Record<string, string> {
  const entries: [string, string][] = []
  for (let index = 0; index < localStorage.length; index++) {
    const key = localStorage.key(index)!
    entries.push([key, localStorage.getItem(key)!])
  }
  return Object.fromEntries(entries)
}

function switchDevice(data: Record<string, string> = {}) {
  localStorage.clear()
  connect()
  for (const [key, value] of Object.entries(data)) localStorage.setItem(key, value)
}

function card(id: string, offset = 0, reps = 1): StoredCard {
  return {
    cardId: id,
    dueAt: new Date(NOW + 60_000 + offset).toISOString(),
    lastReviewAt: new Date(NOW + offset).toISOString(),
    state: 1,
    stability: reps + 0.3,
    difficulty: reps + 0.4,
    reps,
    lapses: 0,
    scheduledDays: 0,
    learningStep: reps - 1,
  }
}

function daily(count: number) {
  return { [DAY]: { newCards: count, reviews: 0, again: 0, hard: 0, good: count, easy: 0 } }
}

describe('Gistでの進捗同期', () => {
  beforeEach(() => switchDevice())
  afterEach(() => vi.unstubAllGlobals())

  it('旧形式のGistでは通常モードを使い、切り替え後は進捗とともに別端末で復元する', async () => {
    const settings = { newPerDay: 7, reviewsPerDay: 90 }
    const cards = { apple: card('apple') }
    const legacy = { [KEYS.settings]: JSON.stringify(settings), [KEYS.cards]: JSON.stringify(cards) }
    const gist = installGist({ [FILE]: wordFile(legacy) })
    await pull()
    expect(getListeningMode()).toBe(false)
    write(KEYS.settings, { ...settings, listeningMode: true })
    await push()

    gist.legacyWrite(legacy)
    switchDevice()
    await pull()
    expect(getListeningMode()).toBe(true)
    expect(getSettings()).toEqual(settings)
    expect(read(KEYS.cards)).toEqual(cards)

    write(KEYS.settings, { ...settings, listeningMode: false })
    await push()
    switchDevice()
    await pull()
    expect(getListeningMode()).toBe(false)
    expect(read(KEYS.cards)).toEqual(cards)
  })

  it('既存の認証と単語だけの旧形式から移行し、別端末で両方の進捗とセッションを復元する', async () => {
    const words = { apple: card('apple') }
    const grammar = { 'grammar:a1-be:1': card('grammar:a1-be:1') }
    const session = {
      date: DAY, updatedAt: NOW,
      session: { current: 'grammar:a1-be:1', queue: [], learning: [], answered: 0, total: 1, finished: false, waitUntil: null },
      revealed: true,
    }
    const gist = installGist({ [FILE]: wordFile({ [KEYS.cards]: JSON.stringify(words), [KEYS.daily]: JSON.stringify(daily(1)) }) })
    expect(signedIn()).toBe(true)
    await pull()
    expect(read(KEYS.cards)).toEqual(words)
    expect(read(GRAMMAR_KEYS.cards)).toBeNull()
    write(GRAMMAR_KEYS.cards, grammar)
    write(GRAMMAR_KEYS.session, session)
    write(GRAMMAR_KEYS.settings, { newPerDay: 3, reviewsPerDay: 11 })
    write(GRAMMAR_KEYS.daily, daily(1))
    write(GRAMMAR_KEYS.studyDays, [DAY])
    write(KEYS.settings, { newPerDay: 15, reviewsPerDay: 200 })

    await push()
    expect(gist.fetchGist.mock.calls.map(([, request]) => request?.method ?? 'GET')).toEqual(['GET', 'GET', 'PATCH'])
    expect(Object.keys(gist.files())).toEqual([FILE, COMPANION])
    expect(JSON.stringify(gist.files())).not.toContain(SECRET)
    expect(JSON.stringify(gist.files())).not.toContain(TOKEN)
    expect(JSON.parse(gist.files()[FILE].content!).data[GRAMMAR_KEYS.cards]).toBeUndefined()

    switchDevice()
    await pull()
    expect(read(KEYS.cards)).toEqual(words)
    expect(read(KEYS.daily)).toEqual(daily(1))
    expect(read(GRAMMAR_KEYS.cards)).toEqual(grammar)
    expect(read(GRAMMAR_KEYS.daily)).toEqual(daily(1))
    expect(read(GRAMMAR_KEYS.session)).toEqual(session)
    expect(read(GRAMMAR_KEYS.studyDays)).toEqual([DAY])
    expect(read(GRAMMAR_KEYS.settings)).toEqual({ newPerDay: 3, reviewsPerDay: 11 })
    expect(read(KEYS.settings)).toEqual({ newPerDay: 15, reviewsPerDay: 200 })
  })

  it('旧版が単語ファイルを古いスナップショットで書き換えても両方の進捗を復元する', async () => {
    const gist = installGist()
    const words = { apple: card('apple'), book: card('book') }
    const grammar = { 'grammar:a1-be:1': card('grammar:a1-be:1') }
    write(KEYS.cards, words)
    write(KEYS.daily, daily(2))
    write(GRAMMAR_KEYS.cards, grammar)
    await push()
    const older = card('apple', -500, 1)
    gist.legacyWrite({ [KEYS.cards]: JSON.stringify({ apple: older, call: card('call') }), [KEYS.daily]: JSON.stringify(daily(3)) })

    switchDevice()
    await pull()
    expect(read(KEYS.cards)).toEqual({ ...words, call: card('call') })
    expect(read(KEYS.daily)).toEqual(daily(3))
    expect(read(GRAMMAR_KEYS.cards)).toEqual(grammar)
    await push()
    await pull()
    expect(read(KEYS.daily)).toEqual(daily(3))
    expect(read(GRAMMAR_KEYS.cards)).toEqual(grammar)
  })

  it('旧版の取り込みで消えた未同期の文法データを同じ端末で復元する', async () => {
    const gist = installGist()
    const grammar = { 'grammar:a1-be:1': card('grammar:a1-be:1') }
    write(GRAMMAR_KEYS.cards, grammar)
    localStorage.removeItem(GRAMMAR_KEYS.cards)
    gist.failGet(true)

    await expect(pull()).rejects.toThrow('進捗の取得に失敗しました')
    expect(read(GRAMMAR_KEYS.cards)).toEqual(grammar)
    gist.failGet(false)
    await push()
    switchDevice()
    await pull()
    expect(read(GRAMMAR_KEYS.cards)).toEqual(grammar)
  })

  it('複数端末のカードと日別の増分を統合し、同じカードは新しいFSRSレコードを丸ごと採用する', async () => {
    const remote = installGist()
    const shared = 'grammar:a1-be:1'
    const conflict = 'grammar:a1-be:2'
    const separate = 'grammar:a1-be:3'
    const fresh = card(shared, 100, 2)
    write(GRAMMAR_KEYS.cards, { [shared]: card(shared) })
    write(GRAMMAR_KEYS.daily, daily(1))
    await push()
    const first = accountStorage()

    switchDevice()
    await pull()
    write(GRAMMAR_KEYS.cards, { [shared]: fresh, [conflict]: card(conflict) })
    write(GRAMMAR_KEYS.daily, daily(2))
    await push()

    switchDevice(first)
    write(GRAMMAR_KEYS.cards, { [shared]: card(shared, 50, 3), [separate]: card(separate) })
    write(GRAMMAR_KEYS.daily, daily(2))
    await push()
    expect(read(GRAMMAR_KEYS.cards)).toEqual({ [shared]: fresh, [conflict]: card(conflict), [separate]: card(separate) })
    expect(read(GRAMMAR_KEYS.daily)).toEqual(daily(3))
    expect(remote.files()[COMPANION].content).toContain(separate)
    await push()
    expect(read(GRAMMAR_KEYS.daily)).toEqual(daily(3))
  })

  it('別デッキの設定を変更した端末とセッションを進めた端末の両方を反映する', async () => {
    installGist()
    const old = { date: DAY, updatedAt: NOW, session: { current: 'grammar:a1-be:1' }, revealed: false }
    const updated = { ...old, updatedAt: NOW + 1, revealed: true }
    write(GRAMMAR_KEYS.session, old)
    await push()
    const first = accountStorage()

    switchDevice()
    await pull()
    write(GRAMMAR_KEYS.session, updated)
    await push()

    switchDevice(first)
    write(KEYS.settings, { newPerDay: 10, reviewsPerDay: 20 })
    await push()
    expect(read(GRAMMAR_KEYS.session)).toEqual(updated)
    expect(read(KEYS.settings)).toEqual({ newPerDay: 10, reviewsPerDay: 20 })
  })

  it('ネットワークエラーで進捗を上書きせず、同じ操作で再試行する', async () => {
    const gist = installGist({ [FILE]: wordFile({ [KEYS.cards]: JSON.stringify({ cloud: card('cloud') }) }) })
    const local = { local: card('local') }
    write(KEYS.cards, local)
    gist.failGet(true)
    await expect(push()).rejects.toThrow('(503)')
    expect(read(KEYS.cards)).toEqual(local)
    expect(gist.fetchGist).toHaveBeenCalledTimes(1)

    gist.failGet(false)
    gist.failPatch(true)
    await expect(push()).rejects.toThrow('(500)')
    expect(read(KEYS.cards)).toEqual(local)
    gist.failPatch(false)
    await push()
    expect(read(KEYS.cards)).toEqual({ ...local, cloud: card('cloud') })
  })

  it('送信中に追加したカードをローカルに残し、次回同期で保存する', async () => {
    const gist = installGist()
    const first = card('first')
    const second = card('second')
    write(KEYS.cards, { first })
    gist.beforePatch(() => write(KEYS.cards, { first, second }))
    await push()
    expect(read(KEYS.cards)).toEqual({ first, second })
    expect(gist.files()[FILE].content).not.toContain('second')
    await push()
    expect(gist.files()[FILE].content).toContain('second')
  })

  it('リセット済みの進捗を旧端末からの同期で復活させない', async () => {
    installGist()
    const id = 'grammar:a1-be:1'
    write(GRAMMAR_KEYS.cards, { [id]: card(id, -1000) })
    write(GRAMMAR_KEYS.daily, daily(1))
    await push()
    const stale = accountStorage()

    localStorage.removeItem(TOKEN)
    resetProgress(['tecanki.grammar.'])
    connect()
    await push()

    switchDevice(stale)
    await push()
    expect(read(GRAMMAR_KEYS.cards)).toBeNull()
    expect(read(GRAMMAR_KEYS.daily)).toBeNull()
  })

  it('破損した進捗に対して保存しない', async () => {
    const gist = installGist({ [FILE]: { content: '{' } })
    write(KEYS.cards, { apple: card('apple') })
    await expect(push()).rejects.toThrow('進捗ファイルを読み込めませんでした')
    expect(gist.fetchGist).toHaveBeenCalledTimes(1)
    expect(read(KEYS.cards)).toEqual({ apple: card('apple') })
  })

  it('新しい版が保存した形式を現在のアプリで上書きしない', async () => {
    const content = JSON.stringify({ version: 2, savedAt: NOW, data: {}, meta: {} })
    const gist = installGist({ [COMPANION]: { content } })
    await expect(push()).rejects.toThrow('新しいバージョン')
    expect(gist.fetchGist).toHaveBeenCalledTimes(1)
    expect(gist.files()[COMPANION].content).toBe(content)
  })

  it('切り詰められた進捗をraw URLから認証ヘッダーを送らずに取得する', async () => {
    const data = { apple: card('apple') }
    const raw = 'https://gist.githubusercontent.com/person/id/raw/commit/tecanki-progress.json'
    const api = vi.fn(async (url: string | URL) => {
      if (String(url) === raw) return new Response(wordFile({ [KEYS.cards]: JSON.stringify(data) }).content)
      return Response.json({ files: { [FILE]: { truncated: true, raw_url: raw, content: '{' } } })
    })
    vi.stubGlobal('fetch', api)
    await pull()
    expect(read(KEYS.cards)).toEqual(data)
    expect(api).toHaveBeenLastCalledWith(new URL(raw), expect.not.objectContaining({ headers: expect.anything() }))
  })

  it('トークンの再入力で既存の保存先を再利用する', async () => {
    const gist = installGist({ [FILE]: wordFile({}) })
    localStorage.clear()
    await signIn(SECRET)
    expect(localStorage.getItem(GIST)).toBe('existing-gist')
    expect(gist.fetchGist).toHaveBeenCalledTimes(2)
    expect(gist.fetchGist.mock.calls.every(([, request]) => request?.method !== 'POST')).toBe(true)
  })
})
