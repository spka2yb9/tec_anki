// 単語データの形式と認証情報は旧版と共通。文法データとマージ用の情報は同じ Gist の別ファイルに保存する。

import type { DailyMap, DailyStat } from './daily'
import { dateString, shiftDate } from './dates'
import type { CardMap, StoredCard } from './srs'

const API = 'https://api.github.com/gists'
const WORDS_FILE = 'tecanki-progress.json'
const GRAMMAR_FILE = 'tecanki-grammar-progress.json'
const DATA_PREFIX = 'tecanki.'
const GRAMMAR_PREFIX = 'tecanki.grammar.'
const TOKEN_KEY = 'tecanki.sync.token'
const GIST_KEY = 'tecanki.sync.gist'
const STAMP_KEY = 'tecanki.sync.savedAt'
const META_KEY = 'tecanki.sync.merge.v1'
const DEVICE_KEY = 'tecanki.sync.device.v1'
const MIRROR_PREFIX = 'tecanki.sync.backup.'
const PUSH_DELAY_MS = 3000
export const PROGRESS_SYNCED_EVENT = 'anki-progress-synced'

const KEYS = { cards: 'cards.v1', daily: 'daily.v1', days: 'studyDays.v1', settings: 'settings.v1', session: 'session.v1' }
const SUFFIXES = Object.values(KEYS)
const PROGRESS_KEYS = [DATA_PREFIX, GRAMMAR_PREFIX].flatMap((prefix) => SUFFIXES.map((suffix) => prefix + suffix))
const COUNTERS = ['newCards', 'reviews', 'again', 'hard', 'good', 'easy'] as const

type Data = Record<string, string>
type Snapshot = { savedAt: number; data: Data }
type DailyLedger = { legacy: DailyMap; devices: Record<string, DailyMap> }
type Metadata = {
  updated: Record<string, number>
  resets: Record<string, number>
  daily: Record<string, DailyLedger>
}
type Replica = Snapshot & { meta: Metadata }
type GistFile = { content?: string; truncated?: boolean; raw_url?: string }
type Gist = { files?: Record<string, GistFile>; truncated?: boolean }
type Connection = { pat: string; id: string }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readJson<T>(value: string | null | undefined, fallback: T): T {
  try {
    return value == null ? fallback : JSON.parse(value) as T
  } catch {
    return fallback
  }
}

function time(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0
}

function emptyMeta(): Metadata {
  return { updated: {}, resets: {}, daily: {} }
}

function dailyMap(value: unknown): DailyMap {
  if (!isRecord(value)) return {}
  const oldest = shiftDate(dateString(new Date()), -400)
  const result: DailyMap = {}
  for (const [date, stat] of Object.entries(value)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < oldest || !isRecord(stat)) continue
    result[date] = counterRow((field) => Math.floor(time(stat[field])))
  }
  return result
}

function parseMeta(raw: unknown): Metadata {
  const result = emptyMeta()
  if (!isRecord(raw)) return result
  for (const key of PROGRESS_KEYS) {
    const updated = isRecord(raw.updated) ? time(raw.updated[key]) : 0
    const reset = isRecord(raw.resets) ? time(raw.resets[key]) : 0
    if (updated > 0) result.updated[key] = updated
    if (reset > 0) result.resets[key] = reset
    const ledger = isRecord(raw.daily) ? raw.daily[key] : undefined
    if (!key.endsWith(KEYS.daily) || !isRecord(ledger)) continue
    const devices = isRecord(ledger.devices) ? Object.entries(ledger.devices)
      .filter(([id]) => /^[a-f0-9-]{36}$/.test(id))
      .map(([id, map]) => [id, dailyMap(map)] as const) : []
    result.daily[key] = { legacy: dailyMap(ledger.legacy), devices: Object.fromEntries(devices) }
  }
  return result
}

function connection(): Connection | undefined {
  try {
    const pat = localStorage.getItem(TOKEN_KEY)
    const id = localStorage.getItem(GIST_KEY)
    if (pat && id) return { pat, id }
  } catch {
    // ストレージを使えない環境ではローカルで学習を続ける。
  }
}

export function signedIn(): boolean {
  return connection() !== undefined
}

function headers(pat: string): Record<string, string> {
  return {
    Authorization: `Bearer ${pat}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
  }
}

export function progressKeys(): string[] {
  return PROGRESS_KEYS.filter((key) => localStorage.getItem(key) !== null)
}

function readLocal(): Replica {
  const data: Data = {}
  for (const key of progressKeys()) {
    const value = localStorage.getItem(key)
    if (value !== null) data[key] = value
  }
  return {
    savedAt: time(Number(localStorage.getItem(STAMP_KEY))),
    data,
    meta: parseMeta(readJson(localStorage.getItem(META_KEY), null)),
  }
}

function mirrorGrammar(key: string, value: string | null): void {
  if (!key.startsWith(GRAMMAR_PREFIX)) return
  if (value === null) localStorage.removeItem(MIRROR_PREFIX + key)
  else localStorage.setItem(MIRROR_PREFIX + key, value)
}

function restoreGrammarMirror(): void {
  // 旧版の pull が未知の進捗キーを消した場合も、未同期の文法データを復元する。
  for (const key of PROGRESS_KEYS) {
    if (!key.startsWith(GRAMMAR_PREFIX) || localStorage.getItem(key) !== null) continue
    const backup = localStorage.getItem(MIRROR_PREFIX + key)
    if (backup !== null) localStorage.setItem(key, backup)
  }
}

function counterRow(count: (field: keyof DailyStat) => number): DailyStat {
  return Object.fromEntries(COUNTERS.map((field) => [field, count(field)])) as DailyStat
}

function combineDaily(
  a: DailyMap,
  b: DailyMap,
  count: (a: number, b: number) => number,
): DailyMap {
  const result: DailyMap = {}
  for (const date of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const stat = counterRow((field) => count(a[date]?.[field] ?? 0, b[date]?.[field] ?? 0))
    if (COUNTERS.some((field) => stat[field] > 0)) result[date] = stat
  }
  return result
}

function sum(a: number, b: number): number { return a + b }
function positiveDifference(a: number, b: number): number { return Math.max(0, a - b) }

function projectDaily(ledger: DailyLedger): DailyMap {
  return Object.values(ledger.devices).reduce((total, map) => combineDaily(total, map, sum), ledger.legacy)
}

function observedDaily(ledger: DailyLedger, observed: DailyMap): DailyLedger {
  // 旧版の合計は既に同期した回数を含む。確認できる増分だけを取り込む。
  const additional = combineDaily(observed, projectDaily(ledger), positiveDifference)
  return { ...ledger, legacy: combineDaily(ledger.legacy, additional, sum) }
}

function mergeLedgers(a: DailyLedger, b: DailyLedger): DailyLedger {
  const devices: DailyLedger['devices'] = {}
  for (const id of new Set([...Object.keys(a.devices), ...Object.keys(b.devices)])) {
    devices[id] = combineDaily(a.devices[id] ?? {}, b.devices[id] ?? {}, Math.max)
  }
  return { legacy: combineDaily(a.legacy, b.legacy, Math.max), devices }
}

function emptyLedger(): DailyLedger { return { legacy: {}, devices: {} } }

function deviceId(): string {
  let id = localStorage.getItem(DEVICE_KEY)
  if (!id) {
    const bytes = crypto.getRandomValues(new Uint8Array(18))
    id = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
    localStorage.setItem(DEVICE_KEY, id)
  }
  return id
}

/** 保存した変更に時刻を付け、日別ログを端末別の増分として保持する。 */
export function noteProgressWrite(key: string, previous: string | null, next: string | null): void {
  if (!PROGRESS_KEYS.includes(key) || (previous === next && next !== null)) return
  mirrorGrammar(key, next)
  const meta = parseMeta(readJson(localStorage.getItem(META_KEY), null))
  const updated = Math.max(Date.now(), (meta.updated[key] ?? 0) + 1)
  meta.updated[key] = updated

  if (next === null) {
    meta.resets[key] = updated
    delete meta.daily[key]
  } else if (key.endsWith(KEYS.daily)) {
    const before = dailyMap(readJson(previous, null))
    const after = dailyMap(readJson(next, null))
    const ledger = observedDaily(meta.daily[key] ?? emptyLedger(), before)
    const id = deviceId()
    const delta = combineDaily(after, before, positiveDifference)
    ledger.devices[id] = combineDaily(ledger.devices[id] ?? {}, delta, sum)
    meta.daily[key] = ledger
  }

  localStorage.setItem(META_KEY, JSON.stringify(meta))
}

function cardTime(card: StoredCard): number {
  return Date.parse(card.lastReviewAt ?? '') || 0
}

function mergeCards(left: string | undefined, right: string | undefined, reset: number): CardMap {
  const cards = new Map<string, StoredCard>()
  for (const value of [left, right]) {
    const map = readJson<CardMap>(value, {})
    if (!isRecord(map)) continue
    for (const [id, card] of Object.entries(map)) {
      if (!isRecord(card) || card.cardId !== id || !Number.isFinite(Date.parse(card.dueAt))) continue
      if (cardTime(card) < reset) continue
      const current = cards.get(id)
      if (current) {
        const order = cardTime(card) - cardTime(current) || card.reps - current.reps
        if (order < 0 || (order === 0 && JSON.stringify(card) <= JSON.stringify(current))) continue
      }
      // FSRS の状態は最後の回答時点のレコードを丸ごと採用する。
      cards.set(id, card)
    }
  }
  return Object.fromEntries(cards)
}

function days(value: string | undefined): string[] {
  const parsed = readJson<unknown>(value, [])
  return Array.isArray(parsed)
    ? parsed.filter((entry): entry is string => typeof entry === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(entry))
    : []
}

function mergeProgress(local: Replica, remote: Replica): Replica {
  const merged: Replica = { data: {}, meta: emptyMeta(), savedAt: Math.max(local.savedAt, remote.savedAt) }
  for (const key of PROGRESS_KEYS) {
    const localReset = local.meta.resets[key] ?? 0
    const remoteReset = remote.meta.resets[key] ?? 0
    const reset = Math.max(localReset, remoteReset)
    const a = localReset === reset ? local.data[key] : undefined
    const b = remoteReset === reset ? remote.data[key] : undefined
    const aUpdated = local.meta.updated[key] ?? local.savedAt
    const bUpdated = remote.meta.updated[key] ?? remote.savedAt
    if (reset > 0) merged.meta.resets[key] = reset
    if (a === undefined && b === undefined) continue

    if (key.endsWith(KEYS.cards)) {
      merged.data[key] = JSON.stringify(mergeCards(a, b, reset))
    } else if (key.endsWith(KEYS.daily)) {
      const aLedger = (a === undefined ? undefined : local.meta.daily[key]) ?? emptyLedger()
      const bLedger = (b === undefined ? undefined : remote.meta.daily[key]) ?? emptyLedger()
      const ledger = mergeLedgers(aLedger, bLedger)
      const observed = combineDaily(dailyMap(readJson(a, null)), dailyMap(readJson(b, null)), Math.max)
      const reconciled = observedDaily(ledger, observed)
      merged.meta.daily[key] = reconciled
      merged.data[key] = JSON.stringify(projectDaily(reconciled))
    } else if (key.endsWith(KEYS.days)) {
      merged.data[key] = JSON.stringify([...new Set([...days(a), ...days(b)])].sort())
    } else if (b === undefined || (a !== undefined && (aUpdated > bUpdated || (aUpdated === bUpdated && a >= b)))) {
      merged.data[key] = a!
      merged.meta.updated[key] = aUpdated
    } else {
      merged.data[key] = b
      merged.meta.updated[key] = bUpdated
    }
  }
  return merged
}

function selectData(data: unknown, grammar: boolean, validate = false): Data {
  if (!isRecord(data)) return {}
  const valid: Data = {}
  for (const key of PROGRESS_KEYS) {
    if (key.startsWith(GRAMMAR_PREFIX) !== grammar) continue
    const value = data[key]
    if (value === undefined) continue
    const decoded = typeof value === 'string' ? readJson<unknown>(value, null) : null
    const validShape = key.endsWith(KEYS.days) ? Array.isArray(decoded) : isRecord(decoded)
    if (typeof value === 'string' && validShape) valid[key] = value
    else if (validate) throw new Error('進捗ファイルの形式を確認できませんでした')
  }
  return valid
}

function apply(replica: Replica): void {
  let changed = false
  for (const key of PROGRESS_KEYS) {
    const current = localStorage.getItem(key)
    const value = replica.data[key] ?? null
    if (value === current) continue
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
    mirrorGrammar(key, value)
    changed = true
  }
  localStorage.setItem(META_KEY, JSON.stringify(replica.meta))
  localStorage.setItem(STAMP_KEY, String(replica.savedAt))
  if (changed) window.dispatchEvent(new Event(PROGRESS_SYNCED_EVENT))
}

async function fileContent(file: GistFile | undefined): Promise<Record<string, unknown>> {
  if (!file) return {}
  let content = file.content
  if (file.truncated || content === undefined) {
    const url = file.raw_url && new URL(file.raw_url)
    if (!url || url.origin !== 'https://gist.githubusercontent.com') throw new Error('進捗ファイルを取得できません')
    const res = await fetch(url, { credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(10_000) })
    if (!res.ok) throw new Error(`進捗ファイルの取得に失敗しました (${res.status})`)
    content = await res.text()
  }
  const decoded = readJson<unknown>(content, null)
  if (!isRecord(decoded) || ('data' in decoded && !isRecord(decoded.data))) {
    throw new Error('進捗ファイルを読み込めませんでした')
  }
  return decoded
}

async function readRemote({ id, pat }: Connection): Promise<Replica> {
  const res = await fetch(`${API}/${id}`, { headers: headers(pat), cache: 'no-store', signal: AbortSignal.timeout(10_000) })
  if (!res.ok) throw new Error(`進捗の取得に失敗しました (${res.status})`)
  const body = (await res.json()) as Gist
  if (body.truncated && (!body.files?.[WORDS_FILE] || !body.files?.[GRAMMAR_FILE])) {
    throw new Error('Gist の進捗ファイル一覧を取得できませんでした')
  }
  const [words, grammar] = await Promise.all([
    fileContent(body.files?.[WORDS_FILE]),
    fileContent(body.files?.[GRAMMAR_FILE]),
  ])
  if (body.files?.[GRAMMAR_FILE] && (grammar.version !== 1 || !isRecord(grammar.data) || !isRecord(grammar.meta))) {
    throw new Error('この進捗ファイルには新しいバージョンのアプリが必要です')
  }
  if (Object.keys(words).length > 0 && (!time(words.savedAt) || !isRecord(words.data))) {
    throw new Error('単語の進捗ファイルの形式を確認できませんでした')
  }
  const wordsData = selectData(words.data, false, true)
  const grammarData = selectData(grammar.data, true, true)
  const meta = parseMeta(grammar.meta)
  const wordsSavedAt = time(words.savedAt)
  const grammarSavedAt = time(grammar.savedAt)
  const savedAt = Math.max(wordsSavedAt, grammarSavedAt)
  if (!isRecord(grammar.wordsBackup)) return { savedAt, data: { ...wordsData, ...grammarData }, meta }

  const backup = selectData(grammar.wordsBackup, false, true)
  const current: Replica = { savedAt, data: { ...backup, ...grammarData }, meta }
  if (JSON.stringify(wordsData) === JSON.stringify(backup)) return current

  // 旧版は単語ファイルだけを書き換える。前回までの進捗を復元し、旧版で増えた分を取り込む。
  for (const key of Object.keys(wordsData)) {
    if (key.endsWith(KEYS.settings) || key.endsWith(KEYS.session)) delete wordsData[key]
    if (key.endsWith(KEYS.daily) && meta.daily[key]) {
      meta.daily[key] = observedDaily(meta.daily[key], dailyMap(readJson(wordsData[key], null)))
    }
  }
  return mergeProgress(current, {
    savedAt: wordsSavedAt,
    data: wordsData,
    meta: { ...emptyMeta(), resets: meta.resets },
  })
}

async function writeRemote({ id, pat }: Connection, replica: Replica): Promise<Replica> {
  const savedAt = Math.max(Date.now(), replica.savedAt + 1)
  const words: Snapshot = { savedAt, data: selectData(replica.data, false) }
  const grammar = { version: 1, savedAt, data: selectData(replica.data, true), meta: replica.meta, wordsBackup: words.data }
  const res = await fetch(`${API}/${id}`, {
    method: 'PATCH',
    headers: headers(pat),
    body: JSON.stringify({
      files: {
        [WORDS_FILE]: { content: JSON.stringify(words) },
        [GRAMMAR_FILE]: { content: JSON.stringify(grammar) },
      },
    }),
    signal: AbortSignal.timeout(10_000),
  })
  if (!res.ok) throw new Error(`進捗の保存に失敗しました (${res.status})`)
  return { ...replica, savedAt }
}

function stillConnected(account: Connection): boolean {
  const current = connection()
  return current?.id === account.id && current.pat === account.pat
}

async function synchronize(write: boolean): Promise<void> {
  restoreGrammarMirror()
  const account = connection()
  if (!account) return
  const run = async () => {
    const remote = await readRemote(account)
    if (!stillConnected(account)) return
    const merged = mergeProgress(readLocal(), remote)
    if (!write) {
      apply(merged)
      return
    }
    const sent = await writeRemote(account, merged)
    // 送信中に学習した内容も、ローカルに書き戻す前に取り込む。
    if (stillConnected(account)) apply(mergeProgress(readLocal(), sent))
  }
  // Web Locks が使える環境では同一オリジンの別タブによる同時送信も直列化する。
  if (navigator.locks) await navigator.locks.request('anki-card-gist-sync', run)
  else await run()
}

let pending: Promise<void> = Promise.resolve()

function enqueue(write: boolean): Promise<void> {
  const next = pending.then(() => synchronize(write))
  pending = next.catch(() => {})
  return next
}

/** 起動時に両方の進捗を取り込む。 */
export function pull(): Promise<void> {
  return enqueue(false)
}

/** 1回の操作で取得・マージ・保存を行う。起動時の取得に失敗した場合も再試行できる。 */
export function push(): Promise<void> {
  return enqueue(true)
}

let timer: ReturnType<typeof setTimeout> | undefined

/** 連続保存はまとめて1回だけ送る。 */
export function schedulePush(): void {
  if (!signedIn()) return
  clearTimeout(timer)
  timer = setTimeout(() => {
    timer = undefined
    void push().catch(() => {})
  }, PUSH_DELAY_MS)
}

/** まとめ送りを待たず、セッション完了などの区切りで送る。 */
export function flushPush(): void {
  if (timer === undefined) return
  clearTimeout(timer)
  timer = undefined
  void push().catch(() => {})
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushPush()
  })
  window.addEventListener('pagehide', flushPush)
}

/** 既存の保存先 Gist があれば再利用し、無ければ private Gist を作る。 */
export async function signIn(pat: string): Promise<void> {
  const trimmed = pat.trim()
  if (trimmed === '') throw new Error('トークンを入力してください')
  const list = await fetch(`${API}?per_page=100`, { headers: headers(trimmed), signal: AbortSignal.timeout(10_000) })
  if (!list.ok) {
    throw new Error(list.status === 401 ? 'トークンが無効です' : `GitHubに接続できません (${list.status})`)
  }
  const gists = (await list.json()) as { id: string; files?: Record<string, unknown> }[]
  let id = gists.find((gist) => gist.files?.[WORDS_FILE] !== undefined || gist.files?.[GRAMMAR_FILE] !== undefined)?.id
  if (id === undefined) {
    const created = await fetch(API, {
      method: 'POST',
      headers: headers(trimmed),
      body: JSON.stringify({
        description: 'Anki Card の学習進捗',
        public: false,
        files: { [WORDS_FILE]: { content: '{}' } },
      }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!created.ok) throw new Error(`保存先の作成に失敗しました (${created.status})`)
    id = ((await created.json()) as { id: string }).id
  }
  localStorage.setItem(TOKEN_KEY, trimmed)
  localStorage.setItem(GIST_KEY, id)
  await pull()
}

export function signOut(): void {
  clearTimeout(timer)
  timer = undefined
  for (const key of [TOKEN_KEY, GIST_KEY, STAMP_KEY]) localStorage.removeItem(key)
  sessionStorage.removeItem('tecanki.sync.pulled')
}
