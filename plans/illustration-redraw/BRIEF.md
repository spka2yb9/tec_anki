# イラスト制作ブリーフ(1バッチ50語)

英単語学習アプリの単語カードに、その語の意味がひと目でわかるフラットイラスト(SVG)を描く。
既存の8,800語には語ごとに描き分けた図があり、同じ品質・同じ画風で描く。

コマンドはすべてリポジトリ直下(`/home/i_wada/learning/anki`)で実行する。

## 入力と出力

- 担当語リスト: `plans/illustration-redraw/batches/batch-NNN.tsv`(列: id, word, pos, meanings, example, exampleJa)
- 図の本体: `plans/illustration-redraw/work/bodies/<id>.svg` — 1語1ファイル
- 説明文: `plans/illustration-redraw/work/meta/<id>.json` — `{"alt": "...", "caption": "..."}`
- 確認用シート: `plans/illustration-redraw/work/sheets/` に PNG を出してよい

書き込んでよいのは、担当 id の bodies・meta と sheets だけ。リポジトリの他のファイル、担当外の id、`TASKS.md` は変更しない
(シングルフローで自分が反映まで担当するときを除く)。

## 参考にする図

- 既存8,800語の完成図: `public/images/vocabulary/<word>.svg`
  例: borrow, dog, coffee, kitchen, cook, angry, bridge, hospital, teacher, rain, bird, shop, tired, write, eat
- 前回描いた440語: `public/images/vocabulary/example/*.svg`(同じブリーフで描いたもの)
- 人物・動物・物の描き方はこれらから流用してよい。

## 本体ファイルの書き方

`plans/illustration-redraw/tools/header.svg` が共通ヘッダー(`<svg>` 開始タグ、`<style>` のクラス、矢印マーカー `#ar`、背景 `<rect ... fill="#fffaf1"/>`)。
本体ファイルにはヘッダーの後ろに入る要素だけを書く。`<svg>` タグ・`<style>`・`</svg>` は書かない。

- キャンバス 600×400。主題は中央付近に大きく描き、端で切れないようにする。
- 使えるクラス: `a`(線3px)、`o`(輪郭2.5px。塗りクラスと組み合わせる: `class="coral o"`)、`ground`、`paper`、`muted`(点線)、`ink`、
  色 `teal / coral / gold / blue / violet / green` とその淡色 `*p`、濃色 `*d`、線 `*s`(例 `tealp`, `blued`, `golds`)。
- 線色は #2f4055、線幅 2.5〜3。直接の fill / stroke 指定も可(肌色 #f3c7a5、木 #b08a62 など)。
- 文字は表示されない(`text { display:none }`)。文字・数字・ロゴに頼らず、絵だけで意味が伝わるようにする。
- `<defs>` で id を使う場合は `<id>-` を接頭辞にする。
- 矢印: プレビューに使う resvg は `#ar` の `orient="auto-start-reverse"` に対応せず、斜め・縦の矢印が右向きに描かれる。
  横向き以外の矢印は、三角形の矢じりを自分で描く。
- 1ファイルおおむね1〜4KB。

## 何を描くか(最重要)

その語の意味そのものを具体的に描く。汎用の「人物+カード+矢印」のような、どの語にも当てはまる図は禁止。

- 物の名詞: その物をそれとわかる形で大きく描く(例: beanie → ニット帽をかぶった人の頭)。
- 人の名詞: その人らしい服装・道具・場面で描く。
- 動詞: 人や動物がその動作をしている瞬間を描く。
- 形容詞: その性質がはっきり見える場面。必要なら対比を使う。
- 抽象名詞: 意味を象徴する具体的な場面。
- 熟語・表現(空白を含む語): 表現全体の意味が伝わる場面を描く(例: make a decision → 分かれ道で一方を選ぶ人、nice to meet you → 握手して初対面のあいさつをする2人)。
- 例文(example)の場面を使うと覚えやすい場合はそれを優先する。

## 説明文(meta/<id>.json)

既存の図と同じ日本語の文体で書く。

- alt: 何が描かれているかを1文で。「〜のイラスト。」で終える。
  例: 「植物の根が、土の中の青い水滴を内側へ吸い込んでいるイラスト。」
- caption: 図と意味を結びつける1〜2文。英単語(表現)をそのまま含め、意味を「」で示す。
  例: 「根が水を内側へ吸い込むように、absorb は「吸収する」。水だけでなく、知識や情報を取り込むときにも使います。」
- JSON として正しいこと。

## 確認(必須)

- 描いている途中: `node plans/illustration-redraw/tools/preview.mjs plans/illustration-redraw/work/sheets/<名前>.png <id> <id> ...`
  で3列のシートを出し、Read ツールで画像を見る。9〜12語ずつ確認する。
- 描き終えたら: `node plans/illustration-redraw/tools/check.mjs NNN`
  で全語の検証(本体・説明文の有無、禁止タグ、XML、alt の語尾、caption の英単語)と、6列の確認用シートの出力をする。
  「問題なし」になるまで直し、シートも目で見る。

次のどれかに当たる図は描き直す。

- 何の語の図か、語を知らない人が見て見当がつかない
- 部品がずれている・重なって崩れている・はみ出している・人物の手足がおかしい
- 赤やピンク一色の枠(ファイル欠落・XMLエラー)

## 完了報告

担当の全語で bodies と meta がそろい、`check.mjs` が「問題なし」で、全シートを目で確認し終えたら完了。
作った語数と、描き直した語・自信のない語があればその id を短く報告する。
