import { GRAMMAR_KEYS, KEYS, loadJson, saveJson, type DeckKeys } from './storage'
import { PROGRESS_SYNCED_EVENT } from './sync'

export type Settings = {
  newPerDay: number
  reviewsPerDay: number
}

export const DEFAULT_SETTINGS: Settings = { newPerDay: 15, reviewsPerDay: 200 }
export const GRAMMAR_SETTINGS: Settings = { newPerDay: 4, reviewsPerDay: 12 }

export type StudyDeckSetting = {
  key: string
  keys: DeckKeys
  deck: 'words' | 'grammar'
  title: string
  /** 学習対象の呼び名(例: 単語)。推定表示に使う。 */
  subject: string
  /** 枚数の単位(例: 語 / 枚)。 */
  unit: string
  /** 推定が実際とずれやすい場合の補足。 */
  note?: string
  /** 設定画面に注釈として出す、新規・復習の目安。 */
  guides: readonly (Settings & { label: string; note?: string })[]
  guideNote: string
}

export const STUDY_SETTINGS: readonly StudyDeckSetting[] = [
  {
    key: KEYS.settings,
    keys: KEYS,
    deck: 'words',
    title: 'Words Anki',
    subject: '単語',
    unit: '語',
    guides: [
      { label: '継続優先', newPerDay: 10, reviewsPerDay: 100, note: '短い時間で毎日続けたい場合' },
      { label: '標準（既定）', ...DEFAULT_SETTINGS },
      { label: '集中', newPerDay: 25, reviewsPerDay: 300, note: '早く一通り覚えたい場合' },
    ],
    guideNote: '1日の復習は新規のおよそ10倍まで増えます。復習の上限を新規の10倍以上にしておくと、復習が積み残りにくくなります。',
  },
  {
    key: GRAMMAR_KEYS.settings,
    keys: GRAMMAR_KEYS,
    deck: 'grammar',
    title: 'Grammar Anki',
    subject: '文法カード',
    unit: '枚',
    note: '復習の多い日は新規が減るため、実際にはこれより日数がかかることがあります。',
    guides: [
      { label: '継続優先（既定）', ...GRAMMAR_SETTINGS, note: '1日約12回・約6分' },
      { label: '標準', newPerDay: 6, reviewsPerDay: 18, note: '1日約18回・約9分' },
      { label: '集中', newPerDay: 8, reviewsPerDay: 24, note: '1日約24回・約12分' },
    ],
    guideNote: '回数と時間は、毎日学習し1回30秒で答えた場合の試算です。復習の上限は新規の3倍を目安にしてください。',
  },
]

function normalize(settings: unknown, key: string): Settings {
  const grammar = key === GRAMMAR_KEYS.settings
  const defaults = grammar ? GRAMMAR_SETTINGS : DEFAULT_SETTINGS
  const values = settings as Partial<Settings> | null
  // 上限は設けない。0以上の整数だけを受け付け、それ以外は既定値に戻す。
  const limit = (value: unknown, fallback: number) =>
    typeof value === 'number' && Number.isInteger(value) ? Math.max(0, value) : fallback
  return {
    newPerDay: limit(values?.newPerDay, defaults.newPerDay),
    reviewsPerDay: limit(values?.reviewsPerDay, defaults.reviewsPerDay),
  }
}

export function getSettings(key: string = KEYS.settings): Settings {
  return normalize(loadJson(key, null), key)
}

export function saveSettings(key: string, settings: Settings): void {
  const limits = normalize(settings, key)
  const listeningMode = key === KEYS.settings ? storedListeningMode() : undefined
  saveJson(key, listeningMode === undefined ? limits : { ...limits, listeningMode })
}

const LISTENING_MODE_CHANGED = 'anki-listening-mode-changed'

function storedListeningMode(): boolean | undefined {
  const settings = loadJson<{ listeningMode?: unknown } | null>(KEYS.settings, null)
  return typeof settings?.listeningMode === 'boolean' ? settings.listeningMode : undefined
}

export function getListeningMode(): boolean {
  return storedListeningMode() ?? false
}

export function saveListeningMode(listeningMode: boolean): void {
  saveJson(KEYS.settings, { ...getSettings(KEYS.settings), listeningMode })
  window.dispatchEvent(new Event(LISTENING_MODE_CHANGED))
}

export function subscribeListeningMode(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEYS.settings || event.key === null) onChange()
  }
  window.addEventListener(LISTENING_MODE_CHANGED, onChange)
  window.addEventListener(PROGRESS_SYNCED_EVENT, onChange)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(LISTENING_MODE_CHANGED, onChange)
    window.removeEventListener(PROGRESS_SYNCED_EVENT, onChange)
    window.removeEventListener('storage', onStorage)
  }
}
