// 例文の単語をタップしたときの意味引き。
//
// 見出し語(12,000件)のうち単語だけを対象に、小文字化した索引を作る。
// 例文中の活用形(複数形・過去形・-ing など)は簡易的に見出し語へ戻して引く。

import type { VocabularyEntry } from '../content/types'
import { allVocabulary } from '../content/vocabulary'

/** 不規則変化のうち、規則変化の候補では引けない頻出形。 */
const IRREGULAR_FORMS: Record<string, string> = {
  am: 'be',
  is: 'be',
  are: 'be',
  was: 'be',
  were: 'be',
  been: 'be',
  being: 'be',
  has: 'have',
  had: 'have',
  having: 'have',
  does: 'do',
  did: 'do',
  done: 'do',
  doing: 'do',
  goes: 'go',
  went: 'go',
  gone: 'go',
  made: 'make',
  took: 'take',
  taken: 'take',
  came: 'come',
  saw: 'see',
  seen: 'see',
  got: 'get',
  gotten: 'get',
  gave: 'give',
  given: 'give',
  knew: 'know',
  known: 'know',
  thought: 'think',
  said: 'say',
  told: 'tell',
  found: 'find',
  felt: 'feel',
  left: 'leave',
  brought: 'bring',
  bought: 'buy',
  caught: 'catch',
  chose: 'choose',
  chosen: 'choose',
  drank: 'drink',
  drunk: 'drink',
  drove: 'drive',
  driven: 'drive',
  ate: 'eat',
  eaten: 'eat',
  fell: 'fall',
  fallen: 'fall',
  flew: 'fly',
  flown: 'fly',
  forgot: 'forget',
  forgotten: 'forget',
  heard: 'hear',
  held: 'hold',
  kept: 'keep',
  led: 'lead',
  lost: 'lose',
  met: 'meet',
  paid: 'pay',
  rode: 'ride',
  ridden: 'ride',
  ran: 'run',
  sold: 'sell',
  sent: 'send',
  sang: 'sing',
  sung: 'sing',
  sat: 'sit',
  slept: 'sleep',
  spoke: 'speak',
  spoken: 'speak',
  spent: 'spend',
  stood: 'stand',
  swam: 'swim',
  swum: 'swim',
  taught: 'teach',
  threw: 'throw',
  thrown: 'throw',
  understood: 'understand',
  wore: 'wear',
  worn: 'wear',
  won: 'win',
  wrote: 'write',
  written: 'write',
  broke: 'break',
  broken: 'break',
  built: 'build',
  began: 'begin',
  begun: 'begin',
  became: 'become',
  could: 'can',
  would: 'will',
  should: 'shall',
  might: 'may',
  children: 'child',
  people: 'person',
  men: 'man',
  women: 'woman',
  feet: 'foot',
  teeth: 'tooth',
  mice: 'mouse',
  lives: 'life',
  // 句動詞・熟語の先頭による不規則形。
  grew: 'grow',
  grown: 'grow',
  blew: 'blow',
  blown: 'blow',
  drew: 'draw',
  drawn: 'draw',
  froze: 'freeze',
  frozen: 'freeze',
  rose: 'rise',
  risen: 'rise',
  shook: 'shake',
  shaken: 'shake',
  stole: 'steal',
  stolen: 'steal',
  swore: 'swear',
  sworn: 'swear',
  woke: 'wake',
  woken: 'wake',
  tore: 'tear',
  torn: 'tear',
  hid: 'hide',
  hidden: 'hide',
  bit: 'bite',
  bitten: 'bite',
  dug: 'dig',
  hung: 'hang',
  laid: 'lay',
  lent: 'lend',
  bent: 'bend',
  dealt: 'deal',
  meant: 'mean',
  sought: 'seek',
  fought: 'fight',
  fled: 'flee',
  stuck: 'stick',
  struck: 'strike',
  swept: 'sweep',
  wept: 'weep',
  slid: 'slide',
  wound: 'wind',
  bound: 'bind',
  ground: 'grind',
  bore: 'bear',
  borne: 'bear',
  beat: 'beat',
  beaten: 'beat',
  sped: 'speed',
}

const wordIndex = new Map<string, VocabularyEntry>()
for (const entry of allVocabulary) {
  const key = entry.word.toLowerCase()
  if (!/^[a-z]+(?:['’-][a-z]+)*$/.test(key)) continue
  if (!wordIndex.has(key)) wordIndex.set(key, entry)
}

/** 前後の記号を落として照合用の形にする。 */
function normalizeToken(token: string): string {
  return token.toLowerCase().replace(/[’‘]/g, "'").replace(/^[^a-z]+|[^a-z']+$/g, '')
}

/** 熟語(句動詞・慣用句など)の照合キーを作る。 */
function normalizePhrase(phrase: string): string {
  return phrase.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim()
}

/**
 * 所有格として扱う語。見出し語側の「枠」と、例文側で枠に入れる語の両方に使う。
 * 「pull your weight」を「pull his weight」でも引けるようにするため。
 */
const POSSESSIVE_WORDS = new Set([
  'my',
  'your',
  'his',
  'her',
  'its',
  'our',
  'their',
  "someone's",
  "somebody's",
  "one's",
])

/** 見出し語側で「人を表す語なら何でも入る」枠として扱う語。 */
const PERSON_SLOTS = new Set([
  'someone',
  'somebody',
  'anyone',
  'anybody',
  'everyone',
  'everybody',
])

/**
 * 例文側で「人」の枠に入れてよい語。
 * 物を指す it は含めない(「pick it up」を「pick someone up」にしない)。
 * 所有格(my など)も含めない。後ろに名詞が続く場合、枠全体ではなく
 * 名詞句の一部なので、「bumped into my teacher」を「bump into someone」にしない。
 */
const PERSON_SURFACE = new Set([
  ...PERSON_SLOTS,
  'me',
  'you',
  'him',
  'her',
  'us',
  'them',
  'myself',
  'yourself',
  'himself',
  'herself',
  'ourselves',
  'yourselves',
  'themselves',
  'oneself',
])

const POSSESSIVE_SLOT = '$poss'
const PERSON_SLOT = '$pers'

/**
 * 見出し語の並びを照合キーにする。先頭以外の代名詞・所有格は記号にまとめる。
 * 2語の熟語は代名詞の取り違えが起きやすいので、そのまま照合する。
 */
function phraseKey(parts: readonly string[]): string {
  if (parts.length < 3) return parts.join(' ')
  return parts
    .map((part, index) => {
      if (index === 0) return part
      if (POSSESSIVE_WORDS.has(part)) return POSSESSIVE_SLOT
      if (PERSON_SLOTS.has(part)) return PERSON_SLOT
      return part
    })
    .join(' ')
}

/**
 * 例文側の並びから、代名詞を枠に置き換えた照合キーの候補を作る。
 * her は所有格にも目的格にもなるので、両方の候補を返す。
 */
function surfacePhraseKeys(parts: readonly string[]): string[] {
  if (parts.length < 3) return []
  let variants: string[][] = [[]]
  for (let index = 0; index < parts.length; index += 1) {
    const part = parts[index]
    let choices: string[]
    if (index === 0) choices = [part]
    else if (POSSESSIVE_WORDS.has(part) && PERSON_SURFACE.has(part))
      choices = [POSSESSIVE_SLOT, PERSON_SLOT]
    else if (POSSESSIVE_WORDS.has(part)) choices = [POSSESSIVE_SLOT]
    else if (PERSON_SURFACE.has(part)) choices = [PERSON_SLOT]
    else choices = [part]

    const next: string[][] = []
    for (const prefix of variants) {
      for (const choice of choices) next.push([...prefix, choice])
    }
    variants = next
  }
  return variants.map((variant) => variant.join(' '))
}

/** 熟語として1つにまとめる品詞。汎用的なコロケーション(表現)は対象外。 */
const PHRASE_PARTS_OF_SPEECH = new Set(['句動詞', '慣用句', '慣用表現', '接続表現', '連語'])

/** 空白を含む見出し語を、熟語として引けるように索引化する。 */
const phraseIndex = new Map<string, VocabularyEntry>()
let maxPhraseWords = 1
for (const entry of allVocabulary) {
  if (!entry.word.includes(' ')) continue
  if (!PHRASE_PARTS_OF_SPEECH.has(entry.partOfSpeech)) continue
  const parts = normalizePhrase(entry.word).split(' ')
  if (parts.length < 2) continue
  if (parts.some((part) => !/^[a-z]+(?:['-][a-z]+)*$/.test(part))) continue
  const key = phraseKey(parts)
  if (!phraseIndex.has(key)) phraseIndex.set(key, entry)
  if (parts.length > maxPhraseWords) maxPhraseWords = parts.length
}

/** 例文中で1つの熟語としてまとめられる最大語数。 */
const MAX_PHRASE_WORDS = maxPhraseWords

function isDoubleConsonant(stem: string): boolean {
  return /([b-df-hj-np-tv-z])\1$/.test(stem)
}

/** 活用形から見出し語の候補を作る(優先順)。 */
function baseCandidates(word: string): string[] {
  const out: string[] = []
  const push = (candidate: string) => {
    if (candidate.length > 1 && candidate !== word && !out.includes(candidate)) out.push(candidate)
  }

  if (word.includes("'")) {
    if (word.endsWith("n't")) {
      push(word.slice(0, -3))
      if (word === "can't") push('can')
      if (word === "won't") push('will')
      if (word === "shan't") push('shall')
    } else if (word.endsWith("'s")) {
      push(word.slice(0, -2))
    } else if (word.endsWith("'")) {
      push(word.slice(0, -1))
    } else {
      push(word.slice(0, word.indexOf("'")))
    }
    if (word === "can't") push('cannot')
  }

  if (word.endsWith('ies')) push(word.slice(0, -3) + 'y')
  if (word.endsWith('ves')) {
    push(word.slice(0, -3) + 'f')
    push(word.slice(0, -3) + 'fe')
  }
  if (word.endsWith('es')) push(word.slice(0, -2))
  if (word.endsWith('s')) push(word.slice(0, -1))
  if (word.endsWith('ied')) push(word.slice(0, -3) + 'y')
  if (word.endsWith('ed')) {
    const stem = word.slice(0, -2)
    push(stem)
    push(word.slice(0, -1))
    if (isDoubleConsonant(stem)) push(stem.slice(0, -1))
  }
  if (word.endsWith('ing')) {
    const stem = word.slice(0, -3)
    push(stem)
    push(stem + 'e')
    if (isDoubleConsonant(stem)) push(stem.slice(0, -1))
  }
  if (word.endsWith('ier')) push(word.slice(0, -3) + 'y')
  if (word.endsWith('iest')) push(word.slice(0, -4) + 'y')
  if (word.endsWith('est')) {
    push(word.slice(0, -3))
    push(word.slice(0, -2))
  }
  if (word.endsWith('er')) {
    push(word.slice(0, -2))
    push(word.slice(0, -1))
  }
  if (word.endsWith('ily')) push(word.slice(0, -3) + 'y')
  if (word.endsWith('ly')) {
    const stem = word.slice(0, -2)
    push(stem)
    push(stem + 'e')
  }

  return out
}

/** 例文中の1語から見出し語を引く。見つからなければ undefined。 */
export function lookupWord(token: string): VocabularyEntry | undefined {
  const word = normalizeToken(token)
  if (!word) return undefined

  const direct = wordIndex.get(word)
  if (direct) return direct

  const irregular = IRREGULAR_FORMS[word]
  if (irregular) {
    const entry = wordIndex.get(irregular)
    if (entry) return entry
  }

  for (const candidate of baseCandidates(word)) {
    const entry = wordIndex.get(candidate) ?? wordIndex.get(IRREGULAR_FORMS[candidate])
    if (entry) return entry
  }

  return undefined
}

/** 1語から、辞書照合用の原型候補(元の形も含む)を作る。 */
function lemmaForms(word: string): string[] {
  const out = [word]
  const irregular = IRREGULAR_FORMS[word]
  if (irregular) out.push(irregular)
  for (const candidate of baseCandidates(word)) {
    if (!out.includes(candidate)) out.push(candidate)
  }
  return out
}

export type PhraseMatch = {
  entry: VocabularyEntry
  /** 例文中で一致した語数 */
  length: number
}

/**
 * 例文中の連続する語を熟語に照合し、先頭から最長一致を優先して返す。
 * words は句読点を挾まない、空白区切りの連続した語の配列。
 * 熟語で活用するのは先頭の語(多くは動詞)だけなので、そこだけを原型に戻して照合する。
 * 末尾の名詞を活用させると「has a seating」を「have a seat」に誤照合するため行わない。
 *
 * 照合は「文字どおりの形」を最優先し、次に代名詞を枠にまとめた形を試す。
 * たとえば「see you later」は文字どおりの熟語として引き、
 * 「pick you up」は「pick someone up」の枠として引く。
 */
export function lookupPhrase(words: readonly string[]): PhraseMatch | undefined {
  if (words.length < 2) return undefined

  const normalized = words.map(normalizeToken)
  if (normalized.some((word) => !word)) return undefined

  const max = Math.min(normalized.length, MAX_PHRASE_WORDS)
  for (let length = max; length >= 2; length -= 1) {
    const window = normalized.slice(0, length)
    const literalKey = window.join(' ')

    // まず文字どおりの形。熟語そのものはこちらで引きたい
    // (「see you later」「help yourself」などを代名詞枠に吸わせない)。
    const literal = phraseIndex.get(literalKey)
    if (literal) return { entry: literal, length }

    // 次に代名詞を枠にまとめた形。「pull his weight」→「pull $poss weight」。
    const shapedRests: { rest: string }[] = []
    for (const key of surfacePhraseKeys(window)) {
      if (key === literalKey) continue
      shapedRests.push({ rest: key.split(' ').slice(1).join(' ') })
      const slotted = phraseIndex.get(key)
      if (slotted) return { entry: slotted, length }
    }

    // 最後に先頭語だけを原型に戻して再照合する。
    const literalRest = window.slice(1).join(' ')
    for (const head of lemmaForms(window[0])) {
      const exact = phraseIndex.get(`${head} ${literalRest}`)
      if (exact) return { entry: exact, length }
      for (const { rest } of shapedRests) {
        if (rest === literalRest) continue
        const shaped = phraseIndex.get(`${head} ${rest}`)
        if (shaped) return { entry: shaped, length }
      }
    }
  }

  return undefined
}
