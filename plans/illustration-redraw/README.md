# 3,213語のイラスト描き直し

`src/content/vocabulary/new/data.ts` の3,213語(newVocabularyData)のイラストを、
既存8,800語と同じ画風で、語ごとに意味がわかる図に描き直す計画。
例文由来の追加語440件(`public/images/vocabulary/example/`)を作ったときと同じ手順を、50語ずつのバッチに分けて少しずつ進める。

## 現状

- 今の図は `scripts/build-new-illustrations.mjs` が、意味の中のキーワードから定型シーンを選んで自動生成したもの。
- 1,107語は「人物+カード+矢印」の同じ図(alt に「カードと矢印」を含む)。残りも65種類の定型シーンのどれかで、意味とのつながりは弱い。
- バッチ 001〜022 と 023 の一部が、この1,107語。先に片付ける。

## フォルダ構成

```text
plans/illustration-redraw/
├── README.md        この計画と手順
├── TASKS.md         チェックリスト(準備・65バッチ・仕上げ)
├── BRIEF.md         描く人(エージェント)向けの制作ブリーフ
├── batches/         batch-001.tsv 〜 batch-065.tsv(50語ずつ。列: id, word, pos, meanings, example, exampleJa)
├── tools/
│   ├── header.svg   共通ヘッダー(既存の absorb.svg と同じスタイル定義)
│   ├── preview.mjs  図をシート PNG にする
│   ├── check.mjs    バッチの検証と確認用シートの出力
│   └── assemble.mjs 検証済みバッチをアプリへ反映する
└── work/            作業中の本体・説明文・シート(git 管理外)
```

## 1バッチの流れ(シングルフロー)

1. `TASKS.md` で未着手のバッチを選び、行末に「(作業中)」を付ける。
2. `BRIEF.md` に従って50語を描く(`work/bodies/<id>.svg`、`work/meta/<id>.json`)。
3. `node plans/illustration-redraw/tools/check.mjs NNN` が「問題なし」になるまで直す。
4. 確認用シート `work/sheets/review-batch-NNN-*.png` を目で見て、崩れ・意味が伝わらない図を描き直す。
5. `node plans/illustration-redraw/tools/assemble.mjs NNN` でアプリへ反映する。
   - `public/images/vocabulary/new/<id>.svg` を上書きし、`src/content/vocabulary/new/illustrations.ts` の alt・caption を書き換える。
6. `npx vitest run src/content` を通し、`TASKS.md` の該当行を `[x]` にして「(作業中)」を消す。

渡すプロンプト:

```text
plans/illustration-redraw/README.md を読んで、batch-NNN を「1バッチの流れ」で反映と TASKS.md の更新まで進めて。
```

(番号を決めずに「TASKS.md の未着手のバッチを1つ選んで」でもよい)

## 並列で回す

やり方は2つ。どちらも assemble.mjs は1つずつ実行する(illustrations.ts を丸ごと書き直すため)。

### A. 1つのセッションから、サブエージェントで並列に描く

メインのセッションがバッチを選び、1バッチ1エージェントで描かせる。
検証・目視確認・反映・TASKS.md の更新はメインが行い、エージェントには触らせない。

渡すプロンプト:

```text
plans/illustration-redraw/README.md を読んで、TASKS.md の未着手のバッチを4つ選び、「並列で回す」の A の手順で進めて。
```

メインの手順:

1. 選んだバッチの行末に「(作業中)」を付ける。
2. バッチごとにサブエージェントを1つ起動し、下の「サブエージェントへの指示」を渡す。
3. 終わったバッチから `check.mjs` を実行し、確認用シートを目で見る。直しが要る図はそのエージェントに描き直しを頼む。
4. `assemble.mjs` で1バッチずつ反映し、`npx vitest run src/content` を通して `TASKS.md` を `[x]` にする。

サブエージェントへの指示:

```text
英単語学習アプリの単語カード用イラスト(SVG)を、担当の50語ぶん描いてください。
まず /home/i_wada/learning/anki/plans/illustration-redraw/BRIEF.md を読み、その指示に従ってください。
担当語リストは /home/i_wada/learning/anki/plans/illustration-redraw/batches/batch-NNN.tsv です。
書き込んでよいのは plans/illustration-redraw/work/ の bodies/<担当id>.svg、meta/<担当id>.json、sheets/ 以下だけです。
リポジトリの他のファイルと TASKS.md は変更しないでください。他のバッチも同時に作業しているので、担当外の id のファイルには触れないでください。
サブエージェントは使わず、自分で描いてください。
```

### B. 複数のセッションで、それぞれシングルフローを回す

各セッションに「1バッチの流れ」のプロンプトを渡す。
「(作業中)」が付いたバッチは選ばないこと、assemble.mjs を同時に実行しないことだけ守る。

## 目安

- 前回の実績で、1バッチ(50〜55語)あたり約20〜25万トークン、20〜25分。
- 全65バッチで約1,300万トークン。汎用図の1,107語(batch-001〜023)だけなら約450万トークン。

## 注意

- `npm run build:illustrations`(旧スクリプト)を実行すると、描き直した図が自動生成の図で上書きされる。
  `TASKS.md` の「準備」で旧スクリプトを削除してから反映を始める。
- `work/` は git 管理外。反映済みの図は `public/` と `illustrations.ts` に入るので、`work/` が消えても成果は残る。
- コミットはしない(必要なときに別途行う)。
