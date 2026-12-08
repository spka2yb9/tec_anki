// 検証済みのバッチをアプリへ反映する。
// - public/images/vocabulary/new/<id>.svg を描き直した図で上書きする
// - src/content/vocabulary/new/illustrations.ts の alt・caption を書き換える
// 使い方(リポジトリ直下で): node plans/illustration-redraw/tools/assemble.mjs <バッチ番号>
// 並列で作業していても、このスクリプトは1つずつ実行する(illustrations.ts を丸ごと書き直すため)。
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { metaPath, readBatch, ROOT, wrap } from './preview.mjs'

const num = process.argv[2] ?? ''
try {
  execFileSync(process.execPath, [path.join(path.dirname(fileURLToPath(import.meta.url)), 'check.mjs'), num], { stdio: 'inherit' })
} catch {
  console.log('check.mjs の問題を直してから反映してください。')
  process.exit(1)
}

const MAP = path.join(ROOT, 'src/content/vocabulary/new/illustrations.ts')
const source = fs.readFileSync(MAP, 'utf8')
const start = source.indexOf('> = {') + 4
const map = JSON.parse(source.slice(start, source.lastIndexOf('}') + 1))

const { name, words } = readBatch(num)
for (const { id } of words) {
  if (!map[id]) throw new Error(`${id} が illustrations.ts にない`)
  const { alt, caption } = JSON.parse(fs.readFileSync(metaPath(id), 'utf8'))
  fs.writeFileSync(path.join(ROOT, 'public', map[id].src), wrap(id, alt))
  map[id] = { ...map[id], alt, caption }
}
fs.writeFileSync(MAP, `${source.slice(0, start)}${JSON.stringify(map, null, 2)}\n`)
console.log(`${name}: ${words.length}語を反映しました。TASKS.md の ${name} に [x] を付けてください。`)
