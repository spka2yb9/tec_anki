import { describe, expect, it } from 'vitest'
import { allVocabulary } from '../content/vocabulary'
import { lookupPhrase, lookupWord, segmentSentence } from './wordLookup'

describe('lookupWord', () => {
  it('見出し語をそのまま引ける', () => {
    expect(lookupWord('abandon')?.id).toBe('abandon')
  })

  it('大文字・前後の記号を無視する', () => {
    expect(lookupWord('Abandon.')?.id).toBe('abandon')
    expect(lookupWord('"abandon,')?.id).toBe('abandon')
  })

  it('複数形・所有格を原型に戻す', () => {
    expect(lookupWord("companies")?.id).toBe('company')
    expect(lookupWord("company's")?.id).toBe('company')
  })

  it('-ing / -ed を原型に戻す', () => {
    expect(lookupWord('absorbing')?.id).toBe('absorb')
    expect(lookupWord('stopped')?.id).toBe('stop')
  })

  it('不規則変化を原型に戻す', () => {
    expect(lookupWord('took')?.id).toBe('take')
    expect(lookupWord('children')?.id).toBe('child')
  })

  it('短縮形・英国式綴り・比較級・-ly を見出し語に戻す', () => {
    expect(lookupWord("I'm")?.meaningsJa).toContain('私は')
    expect(lookupWord('criticised')?.word).toBe('criticize')
    expect(lookupWord('metres')?.word).toBe('meter')
    expect(lookupWord('biggest')?.word).toBe('big')
    expect(lookupWord('gently')?.word).toBe('gentle')
    expect(lookupWord('percent')?.word).toBe('per cent')
  })

  it('アクセント記号・ハイフンの有無を無視する', () => {
    expect(lookupWord('café')?.word).toBe('café')
    expect(lookupWord('cafes')?.word).toBe('café')
    expect(lookupWord('makeup')?.word).toBe('make-up')
  })

  it('カードにない固有名詞・略語は glossary から引く', () => {
    expect(lookupWord('Tokyo')?.meaningsJa).toEqual(['東京'])
    expect(lookupWord("Japan's")?.word).toBe('Japan')
    expect(lookupWord('U.S.')?.word).toBe('U.S.')
  })

  it('辞書にない語は undefined', () => {
    expect(lookupWord('zzzznotaword')).toBeUndefined()
    expect(lookupWord('123')).toBeUndefined()
  })
})

describe('lookupPhrase', () => {
  it('句動詞をそのままの形で引ける', () => {
    expect(lookupPhrase(['give', 'up'])?.entry.word).toBe('give up')
  })

  it('先頭の語の活用形を原型に戻して引ける', () => {
    expect(lookupPhrase(['gave', 'up'])?.entry.word).toBe('give up')
    expect(lookupPhrase(['looking', 'after', 'the'])?.entry.word).toBe('look after')
  })

  it('最長一致を優先し、一致した語数を返す', () => {
    const match = lookupPhrase(['get', 'rid', 'of', 'these'])
    expect(match?.entry.word).toBe('get rid of')
    expect(match?.length).toBe(3)
  })

  it('汎用コロケーション(表現)は熟語として扱わない', () => {
    expect(lookupPhrase(['reads', 'a', 'book'])).toBeUndefined()
    expect(lookupPhrase(['reads'])).toBeUndefined()
  })

  it('不規則変化した先頭語を原型に戻して引ける', () => {
    expect(lookupPhrase(['froze', 'over'])?.entry.word).toBe('freeze over')
    expect(lookupPhrase(['dealt', 'with'])?.entry.word).toBe('deal with')
    expect(lookupPhrase(['grew', 'up'])?.entry.word).toBe('grow up')
  })

  it('末尾の語は原型に戻さない(「has a seating」→「have a seat」を防ぐ)', () => {
    expect(lookupPhrase(['has', 'a', 'seating'])).toBeUndefined()
    expect(lookupPhrase(['grows', 'only'])).toBeUndefined()
  })

  it('代名詞の枠を埋めて熟語を引ける', () => {
    expect(lookupPhrase(['pick', 'you', 'up'])?.entry.word).toBe('pick someone up')
    expect(lookupPhrase(['cheered', 'her', 'up'])?.entry.word).toBe('cheer someone up')
    expect(lookupPhrase(['pull', 'his', 'weight'])?.entry.word).toBe('pull your weight')
    expect(lookupPhrase(['lift', 'my', 'spirits'])?.entry.word).toBe("lift someone's spirits")
    expect(lookupPhrase(['stand', 'my', 'ground'])?.entry.word).toBe('stand your ground')
  })

  it('文字どおりの熟語を代名詞の枠に吸わせない', () => {
    expect(lookupPhrase(['see', 'him', 'later'])).toBeUndefined()
    expect(lookupPhrase(['how', 'are', 'your'])).toBeUndefined()
    expect(lookupPhrase(['if', 'your'])).toBeUndefined()
    expect(lookupPhrase(['help', 'you'])).toBeUndefined()
    expect(lookupPhrase(['after', 'his'])).toBeUndefined()
  })

  it('物を指す it は「人」の枠に当てず、目的語を挟んだ句動詞として引く', () => {
    expect(lookupPhrase(['pick', 'it', 'up'])?.entry.word).toBe('pick up')
    expect(lookupPhrase(['take', 'it', 'out'])?.entry.word).toBe('take out')
  })

  it('目的語を挟んだ句動詞を引ける', () => {
    expect(lookupPhrase(['let', 'us', 'down'])).toMatchObject({ length: 3, entry: { word: 'let down' } })
    const match = lookupPhrase(['put', 'the', 'books', 'back', 'on', 'the', 'shelf'])
    expect(match).toMatchObject({ length: 4, entry: { word: 'put back' } })
    expect(lookupPhrase(['turned', 'the', 'company', 'around', 'in'])?.entry.word).toBe('turn around')
  })

  it('小辞の後ろに名詞が続くときは前置詞とみなして句動詞にしない', () => {
    expect(lookupPhrase(['put', 'it', 'on', 'the', 'table'])).toBeUndefined()
    expect(lookupPhrase(['took', 'a', 'course', 'in', 'design'])).toBeUndefined()
    expect(lookupPhrase(['keep', 'your', 'phone', 'on'])).toBeUndefined()
  })

  it('前置詞句・副詞句・複合名詞も熟語として引ける', () => {
    expect(lookupPhrase(['according', 'to', 'the'])?.entry.word).toBe('according to')
    expect(lookupPhrase(['at', 'least', 'thirty'])?.entry.word).toBe('at least')
    expect(lookupPhrase(['police', 'station'])?.entry.word).toBe('police station')
  })

  it('所有格の後ろに名詞が続くときは枠として切り出さない', () => {
    expect(lookupPhrase(['bumped', 'into', 'my'])?.entry.word).toBe('bump into')
  })

  it('it を含む決まった熟語は文字どおり引ける', () => {
    expect(lookupPhrase(['call', 'it', 'a', 'day'])?.entry.word).toBe('call it a day')
    expect(lookupPhrase(['to', 'put', 'it', 'simply'])?.entry.word).toBe('to put it simply')
  })
})

describe('segmentSentence', () => {
  const words = (sentence: string) =>
    segmentSentence(sentence).flatMap((s) => (s.kind === 'word' ? [s.text] : []))

  it('ハイフン語は辞書にあれば1語、なければ部分に分ける', () => {
    expect(words('The X-ray showed a well-known crack.')).toEqual([
      'The', 'X-ray', 'showed', 'a', 'well', 'known', 'crack',
    ])
  })

  it('数字に続く文字や略語のピリオドで語を切らない', () => {
    expect(words('In the 1960s, at 4 p.m.')).toEqual(['In', 'the', 'at', 'p.m.'])
  })

  it('カードを渡すと、例文中のそのカードの熟語を1つのボタンにまとめる', () => {
    const own = (word: string, sentence: string) => {
      const card = { id: word, word, partOfSpeech: '慣用句', meaningsJa: ['テスト'] }
      return segmentSentence(sentence, card).find((s) => s.kind === 'word' && s.entry === card)?.text
    }
    expect(own('learn by heart', 'Learn the poem by heart tonight.')).toBe('Learn the poem by heart')
    expect(own('miss a call', 'I missed three calls from you.')).toBe('missed three calls')
    expect(own('be interested in', "I'm interested in foreign cultures.")).toBe("I'm interested in")
    expect(own('teach yourself', 'She taught herself to play guitar.')).toBe('taught herself')
    expect(own('take up a sport', 'He took up tennis last spring.')).toBe('took up')
    expect(own('in summer', 'We swim in the sea in summer.')).toBe('in summer')
    expect(own('busy line', 'The line was busy all morning.')).toBeUndefined()
  })

  it('すべての例文の語が辞書で引ける', () => {
    const missing = new Set<string>()
    for (const entry of allVocabulary) {
      for (const segment of segmentSentence(entry.exampleSentence)) {
        if (segment.kind === 'word' && !segment.entry) missing.add(segment.text)
      }
    }
    expect([...missing]).toEqual([])
  })
})
