/**
 * 文構造の図の書式。
 *
 * `[S The book [m that I read]] [V is] [C good].` のように、要素を角かっこで囲み、先頭に役割を書く。
 * - S・V・O・C・M: 文全体の要素。小文字の s・v・o・c・m は節や句の中の要素。
 * - `_` は役割を持たないまとまり（主節、真主語など）。ラベルが必須。
 * - `[O:間接目的語 me]` のようにコロンの後ろに空白なしでラベルを書くと、既定の名称の代わりに表示する。
 * - 角かっこの外の文字はそのまま表示する（「解釈1：」などの見出しにも使う）。
 */
const ROLE_NAMES: Readonly<Record<string, string>> = { S: '主語', V: '動詞', O: '目的語', C: '補語', M: '修飾語' }

export type DiagramNode = string | { role: string; label: string; children: DiagramNode[] }

export function parseDiagram(line: string): DiagramNode[] {
  let index = 0
  const read = (): DiagramNode[] => {
    const nodes: DiagramNode[] = []
    let text = ''
    while (index < line.length && line[index] !== ']') {
      if (line[index] !== '[') {
        text += line[index++]
        continue
      }
      const head = /^\[([SVOCMsvocm_])(?::([^\s[\]]+))? /.exec(line.slice(index))
      if (!head) throw new Error(`図の書式が不正です: ${line}`)
      const [, role, custom] = head
      if (role === '_' && !custom) throw new Error(`まとまりにはラベルが必要です: ${line}`)
      if (text) nodes.push(text)
      text = ''
      index += head[0].length
      const children = read()
      if (line[index++] !== ']') throw new Error(`角かっこが閉じていません: ${line}`)
      const name = custom ?? ROLE_NAMES[role.toUpperCase()]
      nodes.push({ role, label: role === '_' ? name : `${role} ${name}`, children })
    }
    if (text) nodes.push(text)
    return nodes
  }
  const nodes = read()
  if (index !== line.length) throw new Error(`角かっこの数が合いません: ${line}`)
  return nodes
}

/** 行頭の「解釈1（手段）：」のような日本語の見出しと、図の本体に分ける。 */
export function splitCaption(line: string): [caption: string, body: string] {
  const colon = line.indexOf('：')
  return colon >= 0 && colon < line.indexOf('[') ? [line.slice(0, colon + 1), line.slice(colon + 1)] : ['', line]
}

/** 図から記号を除いた本文。 */
export function diagramText(nodes: DiagramNode[]): string {
  return nodes.map((node) => typeof node === 'string' ? node : diagramText(node.children)).join('')
}
