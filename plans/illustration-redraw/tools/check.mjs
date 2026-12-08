// バッチの図と説明文を検証し、全語を並べた確認用シート(6列)を書き出す。
// 使い方(リポジトリ直下で): node plans/illustration-redraw/tools/check.mjs <バッチ番号>
// 問題があれば一覧を出して終了コード1。シートは work/sheets/review-batch-NNN-*.png。
import fs from 'node:fs'
import path from 'node:path'
import { bodyPath, metaPath, readBatch, renderSheet, WORK } from './preview.mjs'

const { name, words } = readBatch(process.argv[2] ?? '')
const fold = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const problems = []

for (const { id, word } of words) {
  if (!fs.existsSync(bodyPath(id))) problems.push(`${id}: 本体がない`)
  else {
    const body = fs.readFileSync(bodyPath(id), 'utf8')
    if (/<svg|<style|<\/svg>|<text/.test(body)) problems.push(`${id}: 本体に <svg>・<style>・<text> を書かない`)
    if (body.length > 8000) problems.push(`${id}: 本体が ${body.length} バイトある(目安 1〜4KB)`)
  }
  if (!fs.existsSync(metaPath(id))) { problems.push(`${id}: 説明文がない`); continue }
  try {
    const { alt, caption } = JSON.parse(fs.readFileSync(metaPath(id), 'utf8'))
    if (!alt?.endsWith('イラスト。')) problems.push(`${id}: alt は「〜イラスト。」で終える`)
    if (!caption || !fold(caption).includes(fold(word).split(' ')[0].slice(0, 4))) problems.push(`${id}: caption に英単語「${word}」を入れる`)
  } catch {
    problems.push(`${id}: 説明文が JSON として読めない`)
  }
}

const ids = words.map(({ id }) => id)
const sheets = []
for (let i = 0; i * 30 < ids.length; i += 1) {
  const out = path.join(WORK, 'sheets', `review-${name}-${i + 1}.png`)
  problems.push(...renderSheet(out, ids.slice(i * 30, (i + 1) * 30), { cols: 6, width: 270 }).filter((e) => !e.endsWith('本体がない')))
  sheets.push(path.relative(process.cwd(), out))
}

console.log(`${name}: ${words.length}語`)
console.log(`確認用シート: ${sheets.join(' ')}`)
if (problems.length > 0) {
  console.log(`問題 ${problems.length}件:\n${problems.join('\n')}`)
  process.exit(1)
}
console.log('問題なし')
