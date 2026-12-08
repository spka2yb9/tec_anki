// 例文の単語をタップしたときの意味引き。
//
// カードの見出し語と、カードにしない固有名詞・略語(content/glossary)から、小文字化した索引を作る。
// 例文中の活用形(複数形・過去形・-ing など)は簡易的に見出し語へ戻して引く。

import type { VocabularyEntry } from '../content/types'
import { allVocabulary } from '../content/vocabulary'
import { glossary } from '../content/glossary'

/** ツールチップに出す項目。カード(VocabularyEntry)か、glossary の項目。 */
export type LookupEntry = Pick<VocabularyEntry, 'id' | 'word' | 'partOfSpeech' | 'meaningsJa'>

/** カードを先に入れ、同じ見出し語ならカードを優先する。 */
const dictionary: readonly LookupEntry[] = [...allVocabulary, ...glossary]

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
  lit: 'light',
  rang: 'ring',
  shown: 'show',
  shone: 'shine',
  fed: 'feed',
  bled: 'bleed',
  clung: 'cling',
  forgave: 'forgive',
  forgiven: 'forgive',
  overcame: 'overcome',
  bred: 'breed',
  swung: 'swing',
  strode: 'stride',
  wrung: 'wring',
  lying: 'lie',
  shrank: 'shrink',
  shrunk: 'shrink',
  overthrew: 'overthrow',
  overthrown: 'overthrow',
  undid: 'undo',
  undone: 'undo',
  withheld: 'withhold',
  upheld: 'uphold',
  underwent: 'undergo',
  undergone: 'undergo',
  overran: 'overrun',
  rewrote: 'rewrite',
  rewritten: 'rewrite',
  retook: 'retake',
  retaken: 'retake',
  waken: 'wake',
  gentlemen: 'gentleman',
  toward: 'towards',
  jewelry: 'jewellery',
  criteria: 'criterion',
  okay: 'ok',
  percent: 'per cent',
}

/** 小文字化し、アクセント記号(café → cafe)と曲がった引用符をそろえる。 */
function fold(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
}

/** U.S. や p.m. のような、1文字ずつピリオドで区切った略語。 */
const DOTTED_ABBREVIATION = /^(?:[a-z]\.){2,}$/

const wordIndex = new Map<string, LookupEntry>()
for (const entry of dictionary) {
  const key = fold(entry.word)
  if (!/^[a-z]+(?:['-][a-z]+)*$/.test(key) && !DOTTED_ABBREVIATION.test(key)) continue
  if (!wordIndex.has(key)) wordIndex.set(key, entry)
}
// make-up を makeup、Wi-Fi を wifi でも引けるようにする。ハイフンなしの見出し語があればそちらを優先。
for (const [key, entry] of [...wordIndex]) {
  const joined = key.replace(/-/g, '')
  if (!wordIndex.has(joined)) wordIndex.set(joined, entry)
}

/** 前後の記号を落として照合用の形にする。 */
function normalizeToken(token: string): string {
  const word = fold(token)
  if (DOTTED_ABBREVIATION.test(word)) return word
  return word.replace(/^[^a-z]+|[^a-z']+$/g, '')
}

/** 熟語(句動詞・慣用句など)の照合キーを作る。 */
function normalizePhrase(phrase: string): string {
  return fold(phrase).replace(/\s+/g, ' ').trim()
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

/**
 * 空白を含む見出し語を、熟語として引けるように索引化する。
 * 汎用的なコロケーション(品詞「表現」: read a book など)は対象外。
 * 前置詞句(according to)・副詞句(at least)・複合名詞(police station)などは含める。
 */
const phraseIndex = new Map<string, LookupEntry>()
let maxPhraseWords = 1
for (const entry of dictionary) {
  if (!entry.word.includes(' ')) continue
  if (entry.partOfSpeech === '表現') continue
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
    // 1文字の語は I(I'm / I'll の頭)だけを候補にする。
    if ((candidate.length > 1 || candidate === 'i') && candidate !== word && !out.includes(candidate))
      out.push(candidate)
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
    const stem = word.slice(0, -3)
    push(stem)
    push(word.slice(0, -2))
    if (isDoubleConsonant(stem)) push(stem.slice(0, -1))
  }
  if (word.endsWith('er')) {
    const stem = word.slice(0, -2)
    push(stem)
    push(word.slice(0, -1))
    if (isDoubleConsonant(stem)) push(stem.slice(0, -1))
  }
  if (word.endsWith('ily')) push(word.slice(0, -3) + 'y')
  if (word.endsWith('ically')) push(word.slice(0, -4))
  if (word.endsWith('ly')) {
    const stem = word.slice(0, -2)
    push(stem)
    push(stem + 'e')
    push(word.slice(0, -1) + 'e') // gently → gentle、responsibly → responsible
  }

  return out
}

/** 英国式の綴りを米国式に寄せる(criticise → criticize、metre → meter)。 */
function toAmericanSpelling(word: string): string {
  return word.replace(/is(e|ed|es|ing|ation|ations)$/, 'iz$1').replace(/tre(s?)$/, 'ter$1')
}

/** 例文中の1語から見出し語を引く。見つからなければ undefined。 */
export function lookupWord(token: string): LookupEntry | undefined {
  const word = normalizeToken(token)
  if (!word) return undefined

  const direct = wordIndex.get(word)
  if (direct) return direct

  const irregular = IRREGULAR_FORMS[word]
  if (irregular) {
    // percent → per cent のように、空白入りの見出し語へ寄せる場合もある。
    const entry = wordIndex.get(irregular) ?? phraseIndex.get(irregular)
    if (entry) return entry
  }

  const candidates = baseCandidates(word)
  for (const candidate of candidates) {
    const entry = wordIndex.get(candidate) ?? wordIndex.get(IRREGULAR_FORMS[candidate])
    if (entry) return entry
  }

  // 見出し語が米国式綴りのときだけ効く最後の手段。
  for (const candidate of [word, ...candidates]) {
    const entry = wordIndex.get(toAmericanSpelling(candidate))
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
  entry: LookupEntry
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
    // 「Martin Luther King's」のように末尾が所有格でも引く。
    const literal = phraseIndex.get(literalKey) ?? phraseIndex.get(literalKey.replace(/'s$/, ''))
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

    const separated = lookupSeparated(window, normalized[length])
    if (separated) return { entry: separated, length }
  }

  return undefined
}

/** 句動詞で目的語を挟める副詞の小辞。to/with/into などの前置詞は挟めないので含めない。 */
const SEPARABLE_PARTICLES = new Set([
  'up', 'down', 'out', 'off', 'back', 'away', 'over', 'around', 'round', 'along',
  'in', 'on', 'together', 'apart', 'aside', 'across', 'through', 'forward',
])

/** 名詞句の先頭に立つ語。 */
const DETERMINERS = new Set([
  'the', 'a', 'an', 'my', 'your', 'his', 'her', 'its', 'our', 'their',
  'this', 'that', 'these', 'those', 'some', 'any', 'all', 'every', 'each', 'no', 'both',
])

/** 単独で目的語になる代名詞(と、sort things out などの things)。 */
const OBJECT_PRONOUNS = new Set([
  'me', 'you', 'him', 'her', 'it', 'us', 'them', 'this', 'that', 'these', 'those',
  'someone', 'somebody', 'something', 'everyone', 'everybody', 'everything',
  'anyone', 'anybody', 'anything', 'things',
])

/** 句動詞の小辞の直後に来てよい語(前置詞・接続詞・時の副詞)。 */
const AFTER_PARTICLE = new Set([
  'to', 'for', 'at', 'with', 'from', 'into', 'onto', 'of', 'by', 'in', 'on', 'about',
  'and', 'or', 'but', 'so', 'when', 'while', 'before', 'after', 'until', 'if', 'because', 'as',
  'again', 'now', 'then', 'today', 'tonight', 'tomorrow', 'yesterday', 'later', 'soon',
])

/** 目的語を取らない句動詞。「keep your phone on」を「keep on(し続ける)」にしない。 */
const INSEPARABLE_PHRASES = new Set(['keep on', 'get on', 'carry on'])

/**
 * 目的語が間に入った句動詞を引く。「let us down」→「let down」、「put the books back」→「put back」。
 * 挟めるのは代名詞1語か「限定詞+名詞」の2語だけ。
 * 小辞の後ろに名詞が続くと前置詞の可能性が高いので、小辞は語のまとまりの末尾か、
 * 前置詞・接続詞の直前にあるときだけ引く(「put it on the table」「took a course in law」を除く)。
 * ponytail: 品詞を持たない簡易判定。「pick it up quickly」のような小辞+副詞は取りこぼす。
 */
function lookupSeparated(window: readonly string[], next: string | undefined): LookupEntry | undefined {
  const gap = window.slice(1, -1)
  const particle = window[window.length - 1]
  if (!SEPARABLE_PARTICLES.has(particle)) return undefined
  if (next && !AFTER_PARTICLE.has(next)) return undefined
  const isObject =
    (gap.length === 1 && OBJECT_PRONOUNS.has(gap[0])) ||
    (gap.length === 2 && DETERMINERS.has(gap[0]) && !SEPARABLE_PARTICLES.has(gap[1]))
  if (!isObject) return undefined

  for (const head of lemmaForms(window[0])) {
    const key = `${head} ${particle}`
    if (INSEPARABLE_PHRASES.has(key)) continue
    const entry = phraseIndex.get(key)
    if (entry?.partOfSpeech === '句動詞') return entry
  }
  return undefined
}

const LETTERS = 'A-Za-zÀ-ÖØ-öø-ÿ'

/**
 * 例文を語と、それ以外(空白・記号・数字)に分ける。
 * - U.S. / p.m. は1語、1960s / 20th は数字として扱う(s や th を語にしない)。
 * - ハイフンでつないだ語(make-up)は、辞書にあれば1語、なければ部分ごとに分ける。
 */
const TOKEN_PATTERN = new RegExp(
  `(?:[A-Za-z]\\.){2,}|[${LETTERS}]+(?:['’-][${LETTERS}]+)*|\\d[\\d${LETTERS}]*|[^${LETTERS}\\d]+`,
  'g',
)
const WORD_START = new RegExp(`^[${LETTERS}]`)

type Token = { text: string; isWord: boolean }

function tokenize(sentence: string): Token[] {
  return (sentence.match(TOKEN_PATTERN) ?? [sentence]).flatMap((text) => {
    const isWord = WORD_START.test(text)
    if (!isWord || !text.includes('-') || lookupWord(text)) return [{ text, isWord }]
    return text.split(/(-)/).map((part) => ({ text: part, isWord: part !== '-' }))
  })
}

/** 表示の単位。熟語は複数の語をまとめて1つのボタンにする。 */
export type Segment =
  | { kind: 'text'; key: number; text: string }
  | { kind: 'word'; key: number; text: string; entry: LookupEntry | undefined }

/** 空白だけを挟んで連続する語を集める。句読点が入るとそこで区切る。 */
function collectWords(tokens: Token[], start: number): { words: string[]; indexes: number[] } {
  const words: string[] = []
  const indexes: number[] = []
  let index = start
  while (index < tokens.length && tokens[index].isWord) {
    words.push(tokens[index].text)
    indexes.push(index)
    index += 1

    const gap = tokens[index]
    if (gap && /^\s+$/.test(gap.text) && tokens[index + 1]?.isWord) {
      index += 1
      continue
    }
    break
  }
  return { words, indexes }
}

/** カードの見出し語のうち、例文で別の語に置き換わったり省かれたりしてよい語。 */
const OPTIONAL_CARD_WORDS = new Set([
  'a', 'an', 'the', ...POSSESSIVE_WORDS, ...PERSON_SLOTS,
  'something', 'somewhere', 'sb', 'sth', 'oneself', 'yourself', 'it',
])

/** 短縮形の後ろ半分。「I'm interested in」を「be interested in」として照合する。 */
const CONTRACTED: Record<string, string> = {
  "'m": 'am',
  "'re": 'are',
  "'s": 'is',
  "'ve": 'have',
  "'ll": 'will',
}

/**
 * 見出し語の語と例文の語が同じ語か(活用・不規則変化を原型に戻して比べる)。
 * 見出し語の someone / yourself は人を表す代名詞に、your は所有格に置き換わってよい。
 */
function sameLemma(surface: string, cardWord: string): boolean {
  if (surface === cardWord) return true
  if ((PERSON_SLOTS.has(cardWord) || cardWord === 'yourself' || cardWord === 'oneself') && PERSON_SURFACE.has(surface))
    return true
  if (POSSESSIVE_WORDS.has(cardWord) && POSSESSIVE_WORDS.has(surface)) return true
  const contracted = CONTRACTED[surface.match(/'[a-z]+$/)?.[0] ?? '']
  if (contracted && sameLemma(contracted, cardWord)) return true

  const forms = (word: string) => lemmaForms(word).flatMap((form) => [form, IRREGULAR_FORMS[form] ?? form])
  const cardForms = new Set(forms(cardWord))
  return forms(surface).some((form) => cardForms.has(form))
}

/** 見出し語の語同士の間に挟まってよい例文の語数(目的語・形容詞・冠詞など)。 */
const MAX_CARD_GAP = 2

/**
 * カードの例文から、そのカード自身の見出し語(熟語)が出てくる範囲を探す。
 * 例文はカードのために書かれているので、汎用の熟語照合より緩く照合する。
 * 各語の活用、目的語の割り込み(learn the poem by heart)、
 * 冠詞・所有格・someone の置き換えや省略(miss a call → missed three calls)を許す。
 * 見出し語全体が見つからなければ、先頭から2語以上の最長部分で探す
 * (take up a sport → took up tennis の「took up」)。
 * 戻り値は tokens の添字で、見出し語の最初と最後の語の位置。
 */
function findCardPhrase(tokens: Token[], cardWord: string): { start: number; end: number } | undefined {
  const allParts = tokenize(cardWord)
    .filter((token) => token.isWord)
    .map((token) => normalizeToken(token.text))
  const words = tokens.flatMap((token, index) => (token.isWord ? [{ index, text: normalizeToken(token.text) }] : []))

  for (let length = allParts.length; length >= 2; length -= 1) {
    const parts = allParts.slice(0, length)
    // parts[part] 以降を、例文の words[from..to] から照合し、最後に一致した語の位置を返す。
    const match = (part: number, from: number, to: number, last: number): number => {
      if (part === parts.length) return last
      for (let at = from; at <= Math.min(to, words.length - 1); at += 1) {
        if (!sameLemma(words[at].text, parts[part])) continue
        const end = match(part + 1, at + 1, at + 1 + MAX_CARD_GAP, at)
        if (end >= 0) return end
      }
      return OPTIONAL_CARD_WORDS.has(parts[part]) ? match(part + 1, from, to, last) : -1
    }

    // いちばん短い範囲を採る(「swim in the sea in summer」の in summer を後ろで拾う)。
    let best: { start: number; end: number } | undefined
    for (let start = 0; start < words.length; start += 1) {
      const end = match(0, start, start, -1)
      if (end > start && (!best || end - start < best.end - best.start)) best = { start, end }
    }
    if (best) return { start: words[best.start].index, end: words[best.end].index }
  }
  return undefined
}

/**
 * 例文を、テキストまたはタップ可能な語(熟語を含む)へ分割する。
 * card を渡すと、そのカードの見出し語が例文に出てくる範囲を最優先で1つのボタンにする。
 */
export function segmentSentence(sentence: string, card?: LookupEntry): Segment[] {
  const tokens = tokenize(sentence)
  const own = card && findCardPhrase(tokens, card.word)
  const segments: Segment[] = []
  let index = 0
  while (index < tokens.length) {
    const token = tokens[index]
    if (own && card && index === own.start) {
      const text = tokens
        .slice(own.start, own.end + 1)
        .map((part) => part.text)
        .join('')
      segments.push({ kind: 'word', key: index, text, entry: card })
      index = own.end + 1
      continue
    }
    if (!token.isWord) {
      segments.push({ kind: 'text', key: index, text: token.text })
      index += 1
      continue
    }

    const collected = collectWords(tokens, index)
    // カードの熟語の手前で切り、汎用の熟語照合がそこへ食い込まないようにする。
    const keep = own && index < own.start ? collected.indexes.filter((at) => at < own.start).length : Infinity
    const words = collected.words.slice(0, keep)
    const indexes = collected.indexes.slice(0, keep)
    const phrase = lookupPhrase(words)
    if (phrase && phrase.length > 1) {
      const endIndex = indexes[phrase.length - 1]
      const text = tokens
        .slice(index, endIndex + 1)
        .map((part) => part.text)
        .join('')
      segments.push({ kind: 'word', key: index, text, entry: phrase.entry })
      index = endIndex + 1
      continue
    }

    segments.push({ kind: 'word', key: index, text: token.text, entry: lookupWord(token.text) })
    index += 1
  }
  return segments
}
