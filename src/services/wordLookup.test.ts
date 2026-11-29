import { describe, expect, it } from 'vitest'
import { lookupPhrase, lookupWord } from './wordLookup'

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

  it('物を指す it は「人」の枠に当てない', () => {
    expect(lookupPhrase(['pick', 'it', 'up'])).toBeUndefined()
    expect(lookupPhrase(['take', 'it', 'out'])).toBeUndefined()
  })

  it('所有格の後ろに名詞が続くときは枠として切り出さない', () => {
    expect(lookupPhrase(['bumped', 'into', 'my'])?.entry.word).toBe('bump into')
  })

  it('it を含む決まった熟語は文字どおり引ける', () => {
    expect(lookupPhrase(['call', 'it', 'a', 'day'])?.entry.word).toBe('call it a day')
    expect(lookupPhrase(['to', 'put', 'it', 'simply'])?.entry.word).toBe('to put it simply')
  })
})
