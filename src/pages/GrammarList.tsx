import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { GrammarCardAnswer } from '../components/GrammarCardAnswer'
import { grammarCardId } from '../content/grammar'
import { CARD_KINDS, GRAMMAR_LEVELS, type GrammarCard, type GrammarLevel } from '../content/grammar/types'
import { grammarUnitsFor } from '../content/grammar/units'

function searchText(text: string): string {
  return text.normalize('NFKC').toLowerCase().replaceAll('’', "'")
}

function cardMatches(card: GrammarCard, term: string): boolean {
  return [
    card.prompt, ...(card.front ?? []), card.answer, card.explanation,
    ...card.examples.flatMap(({ english, japanese }) => [english, japanese]),
    ...(card.alternatives ?? []),
  ].some((text) => searchText(text).includes(term))
}

export function GrammarList() {
  const [params] = useSearchParams()
  const requestedLevel = params.get('level')?.normalize('NFKC').toUpperCase()
  const level = GRAMMAR_LEVELS.find((value) => value === requestedLevel) ?? 'A1'

  return (
    <div className="page words-page grammar-list-page">
      <h1>文法一覧</h1>
      <p className="page-lead">A1〜B2の文法カードを単元ごとに確認できます。</p>
      <GrammarCatalog key={level} level={level} />
    </div>
  )
}

function GrammarCatalog({ level }: { level: GrammarLevel }) {
  const [query, setQuery] = useState('')
  const [unitId, setUnitId] = useState('')
  const [expanded, setExpanded] = useState<string | null>(null)
  const units = useMemo(() => grammarUnitsFor(level), [level])
  const shown = useMemo(() => {
    const selected = unitId ? units.filter(({ id }) => id === unitId) : units
    const term = searchText(query.trim())
    if (!term) return selected

    return selected.map((unit) => {
      if (searchText(unit.title).includes(term)) return unit
      const topics = unit.topics.map((topic) => searchText(topic.title).includes(term) ? topic : {
        ...topic, cards: topic.cards.filter((card) => cardMatches(card, term)),
      }).filter((topic) => topic.cards.length > 0)
      return { ...unit, topics }
    }).filter((unit) => unit.topics.length > 0)
  }, [units, unitId, query])

  const cards = shown.reduce((total, unit) =>
    total + unit.topics.reduce((count, topic) => count + topic.cards.length, 0), 0)

  return (
    <>
      <div className="words-controls">
        <label className="words-search">
          <span className="visually-hidden">検索</span>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setExpanded(null)
            }}
            placeholder="単元・問題・例文で検索"
            autoComplete="off"
          />
        </label>
        <div className="grammar-list-filters">
          <nav className="chip-row" aria-label="レベルで絞り込む">
            {GRAMMAR_LEVELS.map((value) => (
              <Link
                key={value}
                className={`chip${level === value ? ' active' : ''}`}
                to={value === 'A1' ? '/grammar/list' : `/grammar/list?level=${value}`}
                aria-current={level === value ? 'page' : undefined}
              >
                {value}
              </Link>
            ))}
          </nav>
          <label className="words-search grammar-list-unit-filter">
            <span className="visually-hidden">単元で絞り込む</span>
            <select value={unitId} onChange={(event) => {
              setUnitId(event.target.value)
              setExpanded(null)
            }}>
              <option value="">すべての単元</option>
              {units.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
            </select>
          </label>
        </div>
      </div>

      <p className="words-count" role="status">{shown.length}単元・{cards.toLocaleString()}枚</p>
      {shown.length === 0 && <p className="empty-state">条件に合う文法カードがありません。</p>}

      {shown.map((unit) => (
        <section className="grammar-list-unit" key={unit.id} aria-labelledby={`grammar-unit-${unit.id}`}>
          <h2 id={`grammar-unit-${unit.id}`}>{unit.title}</h2>
          <ul className="word-list">
            {unit.topics.map((topic) => {
              const open = expanded === topic.id
              const countId = `${topic.id}-card-count`
              return (
                <li key={topic.id} className="word-row">
                  <h3 className="grammar-list-topic">
                    <button
                      type="button"
                      className="word-row-main grammar-list-row"
                      aria-expanded={open}
                      aria-describedby={countId}
                      onClick={() => setExpanded(open ? null : topic.id)}
                    >
                      <span className="grammar-list-label">{topic.title}</span>
                      <span id={countId} className="grammar-list-meta" aria-hidden="true">{topic.cards.length}枚</span>
                    </button>
                  </h3>
                  {open && <GrammarListCards topicId={topic.id} cards={topic.cards} />}
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </>
  )
}

function GrammarListCards({ topicId, cards }: { topicId: string; cards: readonly GrammarCard[] }) {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <ul className="grammar-list-cards">
      {cards.map((card) => {
        const open = expanded === card.id
        const cardId = grammarCardId(topicId, card.id)
        const kindId = `${cardId}-kind`
        return (
          <li key={card.id} className="word-row">
            <button
              type="button"
              className="word-row-main grammar-list-row"
              aria-expanded={open}
              aria-describedby={kindId}
              onClick={() => setExpanded(open ? null : card.id)}
            >
              <span className="grammar-list-label">{card.prompt}</span>
              <span id={kindId} className="grammar-list-meta" aria-hidden="true">{CARD_KINDS[card.kind]}</span>
            </button>
            {open && (
              <div className="word-detail">
                {card.front?.map((line, index) => <p key={index} className="grammar-front-en" lang="en">{line}</p>)}
                <GrammarCardAnswer cardId={cardId} face={card} alternativeHeading="h4" />
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
