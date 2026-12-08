// 図の本体(work/bodies/<id>.svg)を共通ヘッダーで包んで、コンタクトシートPNGにする。
// 使い方(リポジトリ直下で): node plans/illustration-redraw/tools/preview.mjs <出力PNG> <id> [<id> ...]
// check.mjs・assemble.mjs もここの関数を使う。
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Resvg } from '@resvg/resvg-js'

export const PLAN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const ROOT = path.resolve(PLAN, '../..')
export const WORK = path.join(PLAN, 'work')
const HEADER = fs.readFileSync(path.join(PLAN, 'tools/header.svg'), 'utf8')

const escapeAttr = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export const bodyPath = (id) => path.join(WORK, 'bodies', `${id}.svg`)
export const metaPath = (id) => path.join(WORK, 'meta', `${id}.json`)

/** 本体をヘッダーで包んだ完全な SVG。 */
export function wrap(id, alt = id) {
  return `${HEADER.replace('{{ALT}}', escapeAttr(alt))}${fs.readFileSync(bodyPath(id), 'utf8').trim()}\n</svg>\n`
}

/** バッチの TSV を読む。num は 7 / 007 / batch-007 のどれでもよい。 */
export function readBatch(num) {
  const name = `batch-${String(num).replace(/^batch-/, '').padStart(3, '0')}`
  const [head, ...rows] = fs.readFileSync(path.join(PLAN, 'batches', `${name}.tsv`), 'utf8').trim().split('\n')
  const keys = head.split('\t')
  return { name, words: rows.map((row) => Object.fromEntries(row.split('\t').map((value, i) => [keys[i], value]))) }
}

/** ids をコンタクトシートにする。欠落はピンク、XMLエラーは赤の枠で示し、エラー一覧を返す。 */
export function renderSheet(out, ids, { cols = 3, width = 420 } = {}) {
  const cw = width, ch = Math.round(width * 2 / 3), pad = 10, label = 24
  const errors = []
  let cells = ''
  ids.forEach((id, i) => {
    const x = pad + (i % cols) * (cw + pad), y = pad + Math.floor(i / cols) * (ch + label + pad)
    // ヘッダーの text { display:none } がシート全体に効くので、ラベルは inline style で表示する。
    cells += `<text x="${x + 4}" y="${y + 17}" font-family="sans-serif" font-size="16" style="display:inline">${id}</text>`
    const box = (fill) => `<rect x="${x}" y="${y + label}" width="${cw}" height="${ch}" fill="${fill}"/>`
    if (!fs.existsSync(bodyPath(id))) { errors.push(`${id}: 本体がない`); cells += box('#fcc'); return }
    const full = wrap(id)
    try { new Resvg(full).render() } catch (e) { errors.push(`${id}: XMLエラー ${e.message}`); cells += box('#f88'); return }
    cells += `<svg x="${x}" y="${y + label}" width="${cw}" height="${ch}" viewBox="0 0 600 400">${full.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}</svg>`
  })
  const W = pad + cols * (cw + pad), H = pad + Math.ceil(ids.length / cols) * (ch + label + pad)
  const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/>${cells}</svg>`
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, new Resvg(sheet, { font: { loadSystemFonts: true } }).render().asPng())
  return errors
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [out, ...ids] = process.argv.slice(2)
  if (!out || ids.length === 0) {
    console.log('使い方: node plans/illustration-redraw/tools/preview.mjs <出力PNG> <id> [<id> ...]')
    process.exit(1)
  }
  for (const error of renderSheet(path.resolve(out), ids)) console.log(error)
  console.log('wrote', out)
}
