# Grammar Anki 実践・応用カード拡充の作業記録

A1〜B2 の文法知識を、読解・英作文・会話で使える力に変えるための拡充記録。前回までの経緯は [教材拡充と確認記録](./grammar-anki-expansion.md) を参照。既存カードの全件調査の詳細は [既存教材の調査記録](./grammar-anki-practice-audit.md)、追加カードのレビューの詳細は [レビュー記録](./grammar-anki-practice-review.md) にある。

## 進捗

| 段階 | 状態 | 記録 |
| --- | --- | --- |
| 1. 既存1,992枚の全件調査 | 完了 | 本書「既存教材の調査結果」、調査記録 |
| 2. 追加教材の設計（108事項・540枚） | 完了 | 本書「設計方針」「追加計画」 |
| 3. データ構造・出題・一覧への組み込み | 完了 | 本書「設計方針」 |
| 4. カード作成 | 完了 | 本書「作成状況」 |
| 5. 初回レビュー | 完了 | 本書「初回レビュー」 |
| 6. 修正（最大1回） | 完了 | 本書「修正」 |
| 7. 再評価・最終評価 | 完了 | 本書「再評価と最終評価」、[レビュー記録](./grammar-anki-practice-review.md) |
| 8. 自動テスト・ビルド・表示確認 | 完了 | 本書「テストと表示確認」 |
| 9. 学習負荷の試算 | 完了 | 本書「学習負荷」 |
| 10. 最終報告 | 完了 | 本書「残った課題」 |

すべての段階を終えた。カード本文は `src/content/grammar/practice/` の10ファイルに分かれている。

## 既存教材の調査結果

調査日 2026-12-11。全1,992枚と復習用別問題220件を、レベル別（B1・B2は前半と後半）に全文書き出し、6区分すべてを読んだ。

### CEFR別の収録

| CEFR | 文法事項 | カード | 別問題 | 難易度の範囲 |
| --- | ---: | ---: | ---: | --- |
| A1 | 53 | 400 | 38 | 1〜29 |
| A2 | 109 | 450 | 18 | 1〜30 |
| B1 | 120 | 500 | 71 | 1〜27 |
| B2 | 184 | 642 | 93 | 1〜34 |
| 合計 | 466 | 1,992 | 220 | |

前提の参照は1,008件。欠落・循環・難易度の逆転はない（既存テストで確認）。

### 問題形式の分布

| 形式 | A1 | A2 | B1 | B2 | 合計 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 比較 comparison | 54 | 76 | 91 | 133 | 354 |
| 例文理解 example | 52 | 74 | 87 | 95 | 308 |
| 瞬間英作文 translation | 29 | 55 | 77 | 97 | 258 |
| 誤文訂正 correction | 54 | 49 | 56 | 84 | 243 |
| 応用 application | 22 | 24 | 83 | 108 | 237 |
| 穴埋め cloze | 58 | 33 | 41 | 46 | 178 |
| 使用場面 situation | 29 | 43 | 23 | 28 | 123 |
| 概念理解 concept | 30 | 37 | 14 | 24 | 105 |
| 並べ替え ordering | 38 | 45 | 9 | 12 | 104 |
| 構造理解 structure | 33 | 9 | 12 | 11 | 65 |
| ニュアンス理解 nuance | 1 | 5 | 7 | 4 | 17 |

### 6領域の収録状況

| 領域 | 既存の状況 | 既存だけでは習得しにくい能力 |
| --- | --- | --- |
| 類似文法の使い分け | 比較が354枚と最も多い。過去形と現在完了、過去完了、must not と don’t have to、関係詞の制限と非制限、仮定法と直説法、能動と受動、不定詞と動名詞は厚い。2択が大半。 | few と a few、must と have to の出どころ、used to と過去形、when と if、was going to、say・tell・ask、冠詞の一般と特定（B1以降）、可算と不可算で意味が変わる名詞、can と could・may・might、any の「どれでも」、as と like、根拠で選ぶ助動詞の完了形、be と being。3つ以上の候補から会話の流れで選ぶ問題。 |
| 複数文法の英作文 | 和文英訳はほぼすべて「〜を使って」と文法や語を指定する（A1は29枚中24枚、B2前半は101枚中56枚が明示、残りもトピック名から形が決まる）。 | 使う文法を自分で選び、2つ以上を組み合わせて書く力。別解を許容する産出。 |
| 日本語話者の誤り | 誤文訂正243枚の大半が、設問で誤りの位置や直し方を示す。解説で日本語との違いに触れたカードは全体で数枚。正誤判断や「誤り」と「不自然」の区別はない。 | 自分で誤りを見つける力、正しい文を正しいと判断する力、直訳由来の誤り（go to home、listen music、homeworks、I was stolen、I’m difficult to、said me to、discuss about、I was said、He must be busy yesterday など）の理解。否定疑問への Yes・No。 |
| 口語・日常会話 | 短縮形、Yes, I do. などの短い答え、付加疑問、So do I、一部の省略応答。gonna・wanna、主語や助動詞の省略、相づち返し、言い直し、話し言葉と書き言葉の差はない。 | 省略された要素の復元、音声上の短縮と文法的省略の区別、成立する場面の判断。 |
| 長文の構文解析 | 1文の中で修飾先・主語のまとまり・指示対象を問うカードが数十枚。どれも20語未満で、3文以上の文章はない。 | 長い主語から主要な動詞を見つける、挿入・同格を外す、名詞節の主語、否定の範囲、並列、縮約節、段落の論理と指示語。 |
| 文法とニュアンス | ニュアンス形式は17枚。B2に丁寧な依頼・ヘッジ・強調・倒置・文体差が比較的厚い。 | 依頼・助言・提案の強さの段階、時制による丁寧さ、確信度の段階、受け身による責任のぼかし、批判と後悔の強さ、メールの文体調整。 |

### 解説の品質と粒度

- 解説の中央値は50字、95%点は78字、最長120字。1〜3文のです・ます体で、規則と例文の意味を簡潔に示す。答えの中央値は26字。
- ヒントが強い作り。設問の多くは使う語・文型・誤りの位置を示すため、形を思い出せば答えられる。基礎の定着には向くが、初見の場面での選択や産出の練習にはなりにくい。
- 調査中に、既存カードの軽微な問題を見つけた（正しい文を誤文として直させる3枚、答えが一つに決まらない設問、ID と内容の不一致など）。今回は既存カードの本文を変えず、[調査記録](./grammar-anki-practice-audit.md)に ID 付きで残した。

### 依存関係・学習順序・FSRS

- 新規は `grammarEntries` の並び（CEFR→難易度→前提のトポロジカル順）で出題される。学習済みの文法事項より前に新しいカードを置くと、既存利用者には次回以降の新規として先に出る。
- 既定は新規4枚・復習12回。期日の来た復習が6枚以上の日は新規が半減し、上限に達すると新規が止まる。FSRS-6・保持率90%。追加カードは新規として扱われ、既存カードの記録・期日には影響しない。

## 設計方針

- 独立したコースを作らない。追加カードは108の文法事項に分け、各事項に `focus`（6領域）を付けた。既存の基礎事項を `prerequisites` に指定し、同じレベルの前提と同じ難易度に置く。これで、基礎を学んだ直後か、関連する基礎がすべてそろった時点で応用が出る。一覧では既存の単元に入れた。
- 実践・応用だからといって B2 に寄せない。必要な文法知識の最も高いものでレベルを決めた（A1 60、A2 110、B1 170、B2 200）。
- 問題形式に「英作文（composition）」「構文解析（analysis）」「正誤判断（judgment）」を追加した。英作文は使う文法を指定せず、別解を必須とする。学習画面では「模範解答と違っても、意味と文法が合っていれば正解です」と表示する。構文解析の答えは「主語全体／主語の中心／主要な動詞／修飾」の行で示す。
- 既存カードの ID・本文・順序は変えない。新しい事項とカードには新しい ID を付けた（`grammar:<事項ID>:<カードID>`）。保存形式・同期・FSRS の処理は変更しない。
- 各事項の1枚目は、練習する判断の要点が分かるカード（比較・場面・概念など）にする（既存テストの規則）。
- 同じ学習目標を別の例で問う問題は、新規カードではなく復習用別問題（variant）として登録し、540枚とは別に数える。
- 重複を避けるため、作成時に既存の全文ダンプを検索し、検査スクリプトで「既存と同じ提示文・設問」を機械的に検出する。

## 追加計画

| 追加領域 | A1 | A2 | B1 | B2 | 合計 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 類似文法の使い分け | 15 | 25 | 40 | 40 | 120 |
| 複数の文法を組み合わせた英作文 | 5 | 15 | 35 | 45 | 100 |
| 日本語話者が間違えやすい文法 | 25 | 30 | 25 | 20 | 100 |
| 口語・日常会話特有の文法 | 10 | 20 | 25 | 25 | 80 |
| 長文の構文解析 | 0 | 10 | 25 | 45 | 80 |
| 文法とニュアンス | 5 | 10 | 20 | 25 | 60 |
| 合計 | 60 | 110 | 170 | 200 | 540 |

調査の結果、要件の配分を変える理由は見つからなかった。各領域の空白は配分以上に大きく、既存と重ならない題材で配分どおりに作れる見込み。

<details>
<summary>文法事項ごとの計画（108事項）</summary>

| CEFR | 領域 | 文法事項ID | タイトル | 難易度 | 枚数 | 前提 |
| --- | --- | --- | --- | ---: | ---: | --- |
| A1 | contrast | `a1-choose-ability-habit-now` | できること・いつもすること・今していることを選ぶ | 22 | 5 | `a1-can`、`a1-present-contrast` |
| A1 | contrast | `a1-choose-have-there-be` | have・there is・be動詞で「ある」「いる」を言い分ける | 16 | 5 | `a1-there`、`a1-have-got`、`a1-place` |
| A1 | contrast | `a1-choose-like-forms` | like・would like・like -ing を気持ちに合わせて選ぶ | 22 | 5 | `a1-like-ing`、`a1-would-like` |
| A1 | composition | `a1-compose-self-and-daily-life` | 自己紹介と日常を短い英文にする | 26 | 5 | `a1-sentence-transfer`、`a1-agreement-transfer`、`a1-can`、`a1-there`、`a1-past-questions` |
| A1 | l1-errors | `a1-error-nouns-and-articles` | 名詞の数と冠詞の抜けに気づく | 13 | 5 | `a1-articles`、`a1-nouns`、`a1-adjectives`、`a1-present-habits-and-facts` |
| A1 | l1-errors | `a1-error-direct-translation` | 日本語の語順や助詞をそのまま英語にしない | 18 | 5 | `a1-place`、`a1-there`、`a1-prepositions-around-us`、`a1-wh-questions` |
| A1 | l1-errors | `a1-error-questions-and-answers` | 疑問文の語順と短い答え方の誤りを直す | 28 | 5 | `a1-do-questions`、`a1-wh-questions`、`a1-dialogue-answering` |
| A1 | l1-errors | `a1-error-verb-forms` | 主語と時に合わせた動詞の形を自分で点検する | 24 | 5 | `a1-third-person`、`a1-past`、`a1-explicit-subjects`、`a1-can` |
| A1 | l1-errors | `a1-error-or-unnatural` | 文法の誤りと、意味がずれる英文を見分ける | 26 | 5 | `a1-would-like`、`a1-be-sentences`、`a1-sentence-transfer` |
| A1 | spoken | `a1-spoken-missing-words` | 会話で省かれた語を補って理解する | 22 | 5 | `a1-explicit-subjects`、`a1-would-like`、`a1-progressive` |
| A1 | spoken | `a1-spoken-short-replies` | 短く答えて、相手にも聞き返す | 28 | 5 | `a1-dialogue-answering`、`a1-be-questions`、`a1-do-questions` |
| A1 | nuance | `a1-nuance-direct-or-polite` | 命令文・Can you・would like で印象を調整する | 20 | 5 | `a1-imperative`、`a1-can-requests`、`a1-would-like`、`a1-intensity` |
| A2 | contrast | `a2-choose-must-or-have-to` | must と have to を、決まりの出どころで選ぶ | 17 | 5 | `a2-obligation`、`a2-modal-obligation-practice` |
| A2 | contrast | `a2-choose-few-or-a-few` | few・a few・little・a little で話し手の評価を読み取る | 3 | 5 | `a2-quantities`、`a2-countability` |
| A2 | contrast | `a2-choose-future-form-in-talk` | 予定・その場の決定・時刻表を一つの会話で選ぶ | 15 | 5 | `a2-future-following-plan`、`a2-future-timetable`、`a2-future-will-commitment` |
| A2 | contrast | `a2-choose-used-to-or-past` | used to と過去形を、今との違いで選ぶ | 9 | 5 | `a2-habit-past`、`a2-past-time-anchors` |
| A2 | contrast | `a2-choose-when-or-if` | when と if を、起こることが確実かどうかで選ぶ | 21 | 5 | `a2-first-conditional`、`a2-clauses-before-after-time` |
| A2 | composition | `a2-compose-plans-and-conditions` | 予定と条件を組み合わせて伝える | 22 | 5 | `a2-future-following-plan`、`a2-conditional-everyday`、`a2-clauses-before-after-time`、`a2-modal-may-might-possibility` |
| A2 | composition | `a2-compose-experiences` | 経験と過去の出来事を組み合わせて話す | 29 | 5 | `a2-time-at-the-information-desk`、`a2-perfect-move-between-times`、`a2-habit-past`、`a2-superlative-range` |
| A2 | composition | `a2-compose-shopping-and-requests` | 買い物や頼みごとを自然な英文にする | 30 | 5 | `a2-requests-in-conversation`、`a2-managing-shared-supplies`、`a2-modal-permission`、`a2-relative-clauses-scope` |
| A2 | l1-errors | `a2-error-uncountable-nouns` | 数えられない名詞に -s や many を付けない | 3 | 5 | `a2-countability`、`a2-quantities` |
| A2 | l1-errors | `a2-error-verb-patterns` | 動詞の後ろの形を日本語につられて間違えない | 19 | 5 | `a2-gerund`、`a2-verb-say-and-tell`、`a2-verb-ing-after-preposition` |
| A2 | l1-errors | `a2-error-duration-and-tense` | 「〜している」を期間と時制に合わせて英語にする | 26 | 5 | `a2-perfect-how-long-context`、`a2-perfect-finished-period` |
| A2 | l1-errors | `a2-error-negative-questions` | 否定の質問に Yes・No で正しく答える | 22 | 5 | `a2-perfect-auxiliary`、`a1-dialogue-answering`、`a1-be-questions` |
| A2 | l1-errors | `a2-error-comparisons` | 比較と「同じ」の言い方の誤りを直す | 7 | 5 | `a2-compare-same-level`、`a2-superlative-range`、`a2-noun-possessive-context` |
| A2 | l1-errors | `a2-error-check-mixed` | 誤りか、意味がずれているかを判断する | 28 | 5 | `a2-noun-adjective-and-adverb`、`a2-determiners`、`a2-modal-suggestions`、`a1-can` |
| A2 | spoken | `a2-spoken-contracted-s` | 会話の 's が is・has・所有のどれかを見分ける | 25 | 5 | `a2-perfect-recent-events`、`a1-possessives`、`a1-progressive` |
| A2 | spoken | `a2-spoken-shortened-questions` | 会話で短くなった質問を元の形に戻す | 22 | 5 | `a2-modal-offers`、`a2-perfect-auxiliary`、`a2-some-any` |
| A2 | spoken | `a2-spoken-gonna-wanna` | gonna・wanna・gotta を元の形に戻す | 16 | 5 | `a2-going-to`、`a2-infinitive`、`a2-obligation` |
| A2 | spoken | `a2-spoken-so-and-not-replies` | I think so・I hope not・Not yet で短く返す | 25 | 5 | `a2-content-that`、`a2-perfect-recent-events`、`a2-modal-may-might-possibility` |
| A2 | parsing | `a2-parse-subject-and-verb` | 長めの主語から文の動詞を見つける | 27 | 5 | `a2-relative-clauses-scope`、`a1-noun-groups`、`a2-gerund` |
| A2 | parsing | `a2-parse-notices-and-messages` | 短い掲示やメールの文のつながりを読み取る | 26 | 5 | `a2-modal-notes-and-rules`、`a2-linking-ideas-practice`、`a2-relative` |
| A2 | nuance | `a2-nuance-how-sure` | will・probably・might で確かさを伝え分ける | 19 | 5 | `a2-future-prediction-clues`、`a2-modal-may-might-possibility` |
| A2 | nuance | `a2-nuance-requests-and-refusals` | 相手に合わせて頼み方と断り方を選ぶ | 30 | 5 | `a2-requests-in-conversation`、`a2-modal-ask-and-reply`、`a2-modal-suggestions` |
| B1 | contrast | `b1-choose-waiting-or-been-waiting` | 今していることと、続けてきた時間を言い分ける | 2 | 5 | `b1-perfect-continuous`、`b1-state-or-action` |
| B1 | contrast | `b1-choose-say-tell-ask` | say・tell・ask を、伝えたい相手と内容で選ぶ | 17 | 5 | `b1-reported-requests`、`b1-reported-statements`、`a2-verb-say-and-tell` |
| B1 | contrast | `b1-choose-was-going-to` | 実現しなかった予定を was going to で伝える | 5 | 5 | `b1-narrative-tenses`、`a2-going-to`、`b1-past-habits` |
| B1 | contrast | `b1-choose-articles-general-or-specific` | 冠詞の有無で「〜一般」と「その〜」を言い分ける | 10 | 5 | `a2-articles-general`、`a2-noun-articles-context`、`b1-relative-object` |
| B1 | contrast | `b1-choose-countable-meaning` | 数えるかどうかで意味が変わる名詞を使い分ける | 10 | 5 | `a2-countability`、`b1-choose-articles-general-or-specific` |
| B1 | contrast | `b1-choose-possibility-can-could-may-might` | 一般的な可能性と今回の可能性を助動詞で言い分ける | 7 | 5 | `b1-present-deduction`、`a2-modal-may-might-possibility`、`b1-ability-across-time` |
| B1 | contrast | `b1-choose-some-any-no` | some・any・no を肯定・否定・選択の意味で使い分ける | 1 | 5 | `a2-some-any`、`a2-indefinite` |
| B1 | contrast | `b1-choose-as-or-like` | as と like を「役割」と「似ている」で使い分ける | 12 | 5 | `b1-relative-combining`、`a2-compare-same-level` |
| B1 | composition | `b1-compose-past-and-now` | 過去の出来事と今の状況を一文でつなぐ | 13 | 5 | `b1-perfect-in-context`、`b1-past-anchors-in-context`、`b1-relative-in-context` |
| B1 | composition | `b1-compose-reasons-and-opinions` | 意見と理由・譲歩を組み立てる | 25 | 5 | `b1-connectors-in-context`、`b1-evaluation-with-it`、`b1-degree-and-result` |
| B1 | composition | `b1-compose-conditions-and-plans` | 条件・可能性・予定を組み合わせて書く | 27 | 5 | `b1-conditions-in-context`、`b1-plans-and-timing-in-context`、`b1-modals-in-context` |
| B1 | composition | `b1-compose-reporting-messages` | 人から聞いたことと頼まれたことを伝える | 26 | 5 | `b1-reporting-in-context`、`b1-questions-in-context`、`b1-choose-say-tell-ask` |
| B1 | composition | `b1-compose-travel-problems` | 旅行中のトラブルを説明する | 18 | 5 | `b1-passive-in-context`、`b1-causative-in-context`、`b1-modals-in-context` |
| B1 | composition | `b1-compose-work-and-study` | 仕事や勉強の進み具合と予定を伝える | 27 | 5 | `b1-perfect-in-context`、`b1-verb-patterns-in-context`、`b1-plans-and-timing-in-context` |
| B1 | composition | `b1-compose-descriptions` | 人や物を詳しく説明する | 24 | 5 | `b1-modifiers-in-context`、`b1-degree-and-result`、`b1-purposes` |
| B1 | l1-errors | `b1-error-passive-and-subjects` | 受け身と主語の選び方の誤りを直す | 18 | 5 | `b1-passive-in-context`、`b1-causative-in-context`、`b1-evaluation-with-it` |
| B1 | l1-errors | `b1-error-reporting-and-questions` | 伝える文と間接疑問の語順を直す | 18 | 5 | `b1-choose-say-tell-ask`、`b1-embedded-questions`、`b1-verb-object-to` |
| B1 | l1-errors | `b1-error-time-and-duration` | 期間と時の表し方の誤りを直す | 26 | 5 | `b1-choose-waiting-or-been-waiting`、`b1-since-clauses`、`b1-future-time-clauses` |
| B1 | l1-errors | `b1-error-verbs-and-prepositions` | 前置詞を付けすぎる・抜かす誤りを直す | 20 | 5 | `b1-verbs-and-prepositions`、`b1-contrasting-connectors`、`b1-phrasal-objects` |
| B1 | l1-errors | `b1-error-meaning-check` | 正しい英文が伝える意味を確かめる | 13 | 5 | `b1-participial-adjectives`、`b1-perfect-or-past`、`b1-obligation-contrast` |
| B1 | spoken | `b1-spoken-reply-questions` | 「そうなの？」を助動詞の短い質問で返す | 25 | 5 | `b1-question-tags`、`b1-answer-tags`、`b1-perfect-short-answers` |
| B1 | spoken | `b1-spoken-right-and-statement-questions` | 平叙文のまま確認する質問を理解する | 25 | 5 | `b1-question-tags`、`b1-softening-questions` |
| B1 | spoken | `b1-spoken-dropped-auxiliaries` | 完了形や助動詞が省かれた会話文を補う | 7 | 5 | `b1-perfect-short-answers`、`b1-present-deduction`、`b1-perfect-continuous` |
| B1 | spoken | `b1-spoken-rephrasing` | 会話の途中で言い直す・補足する | 23 | 5 | `b1-linking-contrast`、`b1-adverb-fine-differences` |
| B1 | spoken | `b1-spoken-fronting-and-fragments` | 会話で語順が変わる文や短い感想を理解する | 25 | 5 | `b1-noun-with-side-information`、`b1-question-tags` |
| B1 | parsing | `b1-parse-long-subjects` | 修飾の付いた長い主語と動詞を見分ける | 18 | 5 | `b1-modifiers-in-context`、`b1-relative-in-context`、`b1-evaluation-with-it` |
| B1 | parsing | `b1-parse-modifier-targets` | 修飾語がどの名詞に掛かるかを判断する | 15 | 5 | `b1-participial-choices`、`b1-relative-ending-preposition`、`b1-modifiers-in-context` |
| B1 | parsing | `b1-parse-instructions-and-conditions` | 案内文の条件と指示を整理する | 25 | 5 | `b1-conditions-in-context`、`b1-passive-instructions`、`b1-connectors-in-context` |
| B1 | parsing | `b1-parse-story-order` | 時制を手がかりに出来事の順番を組み立てる | 6 | 5 | `b1-past-anchors-in-context`、`b1-tenses-in-conversation`、`b1-past-story-sequence` |
| B1 | parsing | `b1-parse-who-said-what` | 報告文と代名詞から、誰が誰に何をしたかを読む | 18 | 5 | `b1-reporting-in-context`、`b1-reported-viewpoint` |
| B1 | nuance | `b1-nuance-polite-requests` | 依頼の丁寧さを、形と過去形の距離感で調整する | 25 | 5 | `b1-softening-questions`、`a2-requests` |
| B1 | nuance | `b1-nuance-advice-strength` | 助言の強さを相手と場面で選ぶ | 9 | 5 | `b1-advice-and-warning`、`b1-modals-in-context` |
| B1 | nuance | `b1-nuance-certainty-scale` | 推測の確かさを根拠に合わせて伝える | 26 | 5 | `b1-modal-guess-evidence`、`b1-future-possibility`、`b1-present-deduction`、`b1-scheduled-vs-expected`（初回レビュー後に追加） |
| B1 | nuance | `b1-nuance-softening-opinions` | 意見や評価をやわらげて伝える | 23 | 5 | `b1-adverb-fine-differences`、`b1-seem-and-appear`、`b1-reporting-in-context` |
| B2 | contrast | `b2-choose-modal-perfect-by-evidence` | 根拠の種類で must have・will have・should have を選ぶ | 9 | 5 | `b2-will-have-inference`、`b2-should-have-expectation`、`b2-modal-perfect-deduction` |
| B2 | contrast | `b2-choose-should-could-would-have` | should have・could have・would have を一つの場面で選ぶ | 11 | 5 | `b2-modal-perfect-advice`、`b2-could-have-ability`、`b2-third-modal-results` |
| B2 | contrast | `b2-choose-articles-in-reports` | 報告文で a・the・無冠詞を内容に合わせて選ぶ | 18 | 5 | `b2-noun-phrases`、`b1-choose-articles-general-or-specific` |
| B2 | contrast | `b2-choose-quantifiers-in-reports` | few・a few・little・quite a few で評価を読み分ける | 29 | 5 | `a2-choose-few-or-a-few`、`b2-negation-with-quantities` |
| B2 | contrast | `b2-choose-present-certainty` | 今のことについての推量を may well・must・can't で言い分ける | 11 | 5 | `b1-present-deduction`、`b2-scaled-past-possibilities` |
| B2 | contrast | `b2-choose-unless-or-if-not` | unless と if ... not が入れ替えられない場合を見分ける | 13 | 5 | `b2-conditional-connectors`、`b2-only-if-and-if` |
| B2 | contrast | `b2-choose-be-or-being` | is careful と is being careful の違いを理解する | 7 | 5 | `b1-state-or-action`、`b2-progressive-perspective` |
| B2 | contrast | `b2-choose-as-if-real-or-unreal` | as if の後ろの時制で、現実味を伝え分ける | 21 | 5 | `b2-as-if`、`b2-remoteness-and-conditions` |
| B2 | composition | `b2-compose-hindsight` | 過去の選択と今の結果を英文にする | 14 | 5 | `b2-mixed-past-to-present`、`b2-wish-or-hope-in-context`、`b2-modal-perfect-reproach` |
| B2 | composition | `b2-compose-expectations-and-evidence` | 見込みと根拠を区別して英文にする | 13 | 5 | `b2-will-have-inference`、`b2-modal-perfect-missing-evidence`、`b2-passive-reporting` |
| B2 | composition | `b2-compose-work-progress` | 仕事の経過と今後の見通しを伝える | 15 | 5 | `b2-future-deadline-and-duration`、`b2-time-in-short-reports`、`b2-arranging-and-doing` |
| B2 | composition | `b2-compose-opinions-and-concessions` | 主張と譲歩を組み立てる | 31 | 5 | `b2-fact-or-hypothetical-concession`、`b2-cleft`、`b2-whatever-the-condition` |
| B2 | composition | `b2-compose-polite-emails` | 依頼や苦情をていねいなメール文にする | 28 | 5 | `b2-softening-in-requests`、`b2-formal-register`、`b2-passive-perfect-other-times` |
| B2 | composition | `b2-compose-processes` | 手順や仕組みを受け身と分詞で説明する | 31 | 5 | `b2-passive-information-flow`、`b2-participle-short-clauses`、`b2-modal-passive` |
| B2 | composition | `b2-compose-describing-people` | 人や物の特徴を一文で詳しく伝える | 21 | 5 | `b2-relative-extended`、`b2-apposition-for-readers`、`b2-as-if` |
| B2 | composition | `b2-compose-reporting-others` | 人の発言や考えを自分の言葉で伝える | 20 | 5 | `b2-report-without-changing-force`、`b2-report-recommendation-patterns`、`b2-reported-belief-time` |
| B2 | composition | `b2-compose-plans-with-uncertainty` | 不確かな予定と条件を組み合わせて伝える | 13 | 5 | `b2-future-progress-appointments`、`b2-supposing-scenario-planning`、`b2-completion-in-time-clauses` |
| B2 | l1-errors | `b2-error-passive-and-reporting` | 「言われた」「起こった」を英語の受け身にしない | 15 | 5 | `b2-passive-reporting`、`b2-reporting-verbs`、`b2-particle-passive` |
| B2 | l1-errors | `b2-error-modals-and-hypotheticals` | 過去の推量と仮定の形の誤りを直す | 11 | 5 | `b2-modal-perfect-deduction`、`b2-wishes-past`、`b2-third-conditional` |
| B2 | l1-errors | `b2-error-causatives-and-patterns` | 「させる」「勧める」の型の誤りを直す | 19 | 5 | `b2-causative`、`b2-report-recommendation-patterns`、`b1-make-let-help` |
| B2 | l1-errors | `b2-error-or-unnatural` | 誤り・不自然・正しいを判定して理由を言う | 32 | 5 | `b2-participle-which-actor-matters`、`b2-formal-register`、`b2-ellipsis` |
| B2 | spoken | `b2-spoken-modal-replies` | 助動詞で終わる短い返事を補って理解する | 24 | 5 | `b2-ellipsis-in-dialogue`、`b2-modal-perfect-advice`、`b2-wishes-past` |
| B2 | spoken | `b2-spoken-tags-advanced` | 否定語や命令文に付く付加疑問を使い分ける | 24 | 5 | `b1-question-tags`、`b2-ellipsis-fit-the-auxiliary` |
| B2 | spoken | `b2-spoken-casual-to-written` | くだけた話し言葉を書き言葉に直す | 27 | 5 | `a2-spoken-gonna-wanna`、`b2-formal-register` |
| B2 | spoken | `b2-spoken-discourse-markers` | The thing is・I mean などで話を組み立てる | 31 | 5 | `b1-spoken-rephrasing`、`b2-cleft` |
| B2 | spoken | `b2-spoken-speech-vs-writing` | 話し言葉で聞く形と書き言葉の標準を区別する | 27 | 5 | `b2-formal-register`、`b2-number-and-agreement`、`b1-second-conditional` |
| B2 | parsing | `b2-parse-news-main-verb` | ニュースの長い一文から主語と主要な動詞を取り出す | 18 | 5 | `b2-noun-phrases`、`b2-relative-extended`、`b2-passive-reporting` |
| B2 | parsing | `b2-parse-insertions-and-apposition` | 挿入や同格を外して文の骨格をつかむ | 19 | 5 | `b2-apposition-for-readers`、`b2-noun-phrases`、`b2-attribution-with-uncertainty` |
| B2 | parsing | `b2-parse-noun-clause-subjects` | 名詞節が主語や補語になる文を読む | 20 | 5 | `b2-noun-clauses`、`b2-fused-what`、`b2-whether-options` |
| B2 | parsing | `b2-parse-negation-scope` | 否定がどこまで及ぶかを読み取る | 29 | 5 | `b2-negation-with-quantities`、`b2-not-necessarily`、`b2-content-holder-and-fact` |
| B2 | parsing | `b2-parse-technical-attachment` | 技術文書で修飾語の掛かり先を判断する | 22 | 5 | `b2-attachment-proofreading`、`b2-noun-modifier-attachment`、`b2-relative-extended` |
| B2 | parsing | `b2-parse-parallel-structures` | 並列された要素の範囲を見抜く | 27 | 5 | `b2-parallel-structure-in-briefings`、`b2-causative` |
| B2 | parsing | `b2-parse-paragraph-logic` | 段落の論理関係と指示語を追う | 30 | 5 | `b2-reference-in-a-short-paragraph`、`b2-edit-the-link-between-ideas`、`b2-result-link-in-a-report` |
| B2 | parsing | `b2-parse-reduced-clauses` | 省略・縮約された節を補って読む | 31 | 5 | `b2-ellipsis-linked-sentences`、`b2-participle-short-clauses`、`b2-perfect-infinitive-inference` |
| B2 | parsing | `b2-parse-business-sentences` | ビジネス文書の長い一文から用件を取り出す | 33 | 5 | `b2-conditional-inversion`、`b2-relative-extended`、`b2-formal-register` |
| B2 | nuance | `b2-nuance-criticism-and-regret` | 批判や後悔の強さを形で調整する | 11 | 5 | `b2-modal-perfect-reproach`、`b2-wishes-past`、`b2-third-modal-results` |
| B2 | nuance | `b2-nuance-passive-responsibility` | 受け身で責任の所在をぼかす効果を理解する | 18 | 5 | `b2-passive-information-flow`、`b2-passive-perfect-other-times` |
| B2 | nuance | `b2-nuance-suggestions-in-meetings` | 会議での提案を強さと丁寧さで選ぶ | 28 | 5 | `b2-softening-in-requests`、`b1-nuance-advice-strength` |
| B2 | nuance | `b2-nuance-email-register` | メールの文を相手に合わせて改まった調子に変える | 28 | 5 | `b2-formal-register`、`b2-softening-in-requests` |
| B2 | nuance | `b2-nuance-tentative-opinions` | 断定を避けて意見を述べる | 29 | 5 | `b2-hedging`、`b2-not-necessarily`、`b2-what-a-report-can-claim` |

</details>

## 作業分割

| 担当ファイル | 範囲 | 枚数 |
| --- | --- | ---: |
| `practice/a1.ts` | A1 全領域 | 60 |
| `practice/a2-choose-compose-nuance.ts` | A2 使い分け・英作文・ニュアンス | 50 |
| `practice/a2-errors-spoken-parsing.ts` | A2 誤り・口語・構文解析 | 60 |
| `practice/b1-choose-nuance.ts` | B1 使い分け・ニュアンス | 60 |
| `practice/b1-compose-errors.ts` | B1 英作文・誤り | 60 |
| `practice/b1-spoken-parsing.ts` | B1 口語・構文解析 | 50 |
| `practice/b2-choose-nuance.ts` | B2 使い分け・ニュアンス | 65 |
| `practice/b2-compose-errors.ts` | B2 英作文・誤り | 65 |
| `practice/b2-spoken-parsing.ts` | B2 口語・構文解析（ニュース・挿入・名詞節・否定） | 45 |
| `practice/b2-parsing-documents.ts` | B2 構文解析（技術・並列・段落・縮約・ビジネス） | 25 |

## 作成状況

540枚（108事項）と復習用別問題129件を作成した（修正で1件外し、最終は128件）。10ファイルとも、計画との一致・形式・長さ・既存との重複の検査スクリプトでエラー0件、型検査と既存テスト（18ファイル139件）も通過した。

## 初回レビュー

5つの観点（英文法、第二言語習得、日本語母語話者の初学者、教材編集、Anki教材設計）を想定した採点表で、作成者とは別のレビュー担当が全カードを読んで採点した。実在の専門家による審査ではない。採点は自己評価の一種で、学習効果を示すものではない。

| 項目 | 配点 | 平均 |
| --- | ---: | ---: |
| 英文法の正確性 | 20 | 19.87 |
| 英文の自然さ | 15 | 14.93 |
| 日本語解説の理解しやすさ | 15 | 14.90 |
| 実践的な応用力への貢献 | 20 | 19.53 |
| 学習順序・難易度 | 10 | 9.89 |
| Anki教材としての適切さ | 10 | 9.74 |
| 独自性・重複の少なさ | 10 | 9.47 |
| 合計 | 100 | 98.32 |

- 点数の分布: 100点240枚、95〜99点257枚、90〜94点35枚、90点未満8枚。95点未満は43枚（8.0%）。指摘は390件。
- 重大な問題（点数にかかわらず不合格）は8枚。重複5枚、前提不足2枚、正解が一つに決まらない1枚。英文法の誤り・和訳の誤り・CEFRの逸脱による不合格はなかった。
  - a1-choose-have-there-be:known-thing-location（正解が一つに決まらない）
  - a1-error-direct-translation:today-is-hot（前提不足）
  - a2-compose-plans-and-conditions:rainy-day-film（既存 a2-first-conditional と重複）
  - b1-choose-some-any-no:nobody-not-anyone-didnt の別問題（前提不足。none of が未習）
  - b1-spoken-dropped-auxiliaries:been-waiting-long（既存 b2-ellipsis-in-dialogue と重複）
  - b2-choose-quantifiers-in-reports:money-left-in-the-budget（新規A2カードと重複）
  - b2-choose-be-or-being:silly-right-now（既存 b1-tenses-in-conversation:be-behaving と重複）
  - b2-error-causatives-and-patterns:make-let-have-home-early（既存 b1-make-let-help と重複）
- 低かった項目は独自性（9.47）。同時に作った別ファイルとの重なり（B1とB2の確信度の段階、A2とB2の little/a little、B1とB2の waited の受け身、B2口語とB2文書の後置修飾の過去分詞）と、既存カードと同じ知識を似た英文で問うカードが主な原因。
- よく見られた問題: 規則の言い切り（「’s の後ろが過去分詞なら has」は受け身に当てはまらない、など）、別解の不足、l1-errors の解説で日本語との違いが抜けているカード、見た目の手がかりで解ける設問、トピックのタイトルと中身のずれ。
- 学習順序の注意: was going to、I was wondering if、I think so / I hope not、when ＋現在形（未来）を、既存で初出のレベルより前（A2・B1）で扱う。計画どおりとし、解説だけで理解できるように補ったうえで、既存の後続カードを復習・発展として位置づける。

領域×レベル別の平均点:

| 領域 | A1 | A2 | B1 | B2 |
| --- | ---: | ---: | ---: | ---: |
| 類似文法の使い分け | 97.20 | 97.80 | 98.53 | 96.17 |
| 複数の文法を組み合わせた英作文 | 99.60 | 98.33 | 99.29 | 99.22 |
| 日本語話者が間違えやすい文法 | 98.68 | 97.17 | 97.88 | 97.65 |
| 口語・日常会話特有の文法 | 99.70 | 99.05 | 98.96 | 98.28 |
| 長文の構文解析 | - | 99.20 | 99.12 | 98.51 |
| 文法とニュアンス | 98.40 | 97.70 | 98.90 | 97.96 |

ファイルごとの要約は[レビュー記録](./grammar-anki-practice-review.md)にある。

## 修正

改善ループは1回だけ行った。各ファイルの作成担当が、初回レビューの指摘・トピック単位の指摘・yomiyasu の読みやすさの候補を反映した。

- 重大な問題8枚は、すべてカードの中身を差し替えて直した。差し替えたカードは内容に合わせて ID を変えた（追加したばかりのカードで、学習記録はまだない）。
  - known-thing-location: 指さしでは成り立たない、メッセージへの返信の場面にした。
  - today-is-hot → near-without-from: 前提の範囲（d18まで）で答えられる near from の誤りにした。
  - rainy-day-film → concert-ticket: 既存と重ならない「チケットが取れたら、来月のコンサートに行くつもりです」にした。
  - nobody-not-anyone-didnt の別問題: 未習の none of を使わず、Nothing happened ... で答える問題にした。
  - been-waiting-long → restore-and-reply: 省略を補ったうえで返事まで答える形にした。
  - money-left-in-the-budget → little-evidence-in-a-report、silly-right-now → silly-person-or-behaviour、make-let-have-home-early → let-not-made-after-asking: それぞれ既存・同時追加のカードにない判断を問う形にした。
- 指摘390件は、ほぼすべて反映した。反映しなかったものと、修正案と違う直し方をしたものは、理由をレビュー記録に残した。
- 計画の変更は次の3点。
  - b1-nuance-certainty-scale の前提に b1-scheduled-vs-expected を加えた（be likely to の初出）。
  - タイトルと中身のずれを直すため、トピックのタイトルを5件変えた（ID は同じ。ほかにアポストロフィだけ直したものが2件）。
    - a2-nuance-requests-and-refusals: 相手に合わせて頼み方・断り方・指摘の仕方を選ぶ
    - b1-error-verbs-and-prepositions: 前置詞の過不足と文のつなぎ方の誤りを直す
    - b2-choose-modal-perfect-by-evidence: 根拠と確信の度合いで must have・will have・should have を選ぶ
    - b2-error-passive-and-reporting: 「言われた」「行われた」などを英語の正しい形で表す
    - b2-spoken-discourse-markers: The thing is・Mind you などで話を組み立てる
  - 復習用別問題を1件外した（used to の同じ判断の繰り返しを減らしたため）。
- 修正で生じた重複への対応: b2-compose-describing-people の1枚目は、修正で showed-around-as-if-lived に差し替えたところ、同時に追加した b2-choose-nuance の as if のカードと重複した（再評価で不合格）。2回目の修正はせず、差し替えを取り消して初回レビュー済みの版（just-joined-acts-like-president、98点、重大な問題なし）に戻した。

## 再評価と最終評価

初回と同じレビュー担当が、修正後の全文で540枚すべてを採点し直した。初回と同じく自己評価で、実在の専門家による審査ではない。修正案を出した担当が自分の案の反映を確かめるため、点数が甘くなる傾向がありうる。点数は学習効果を示さない。

| 項目 | 配点 | 初回 | 最終 |
| --- | ---: | ---: | ---: |
| 英文法の正確性 | 20 | 19.87 | 19.99 |
| 英文の自然さ | 15 | 14.93 | 14.98 |
| 日本語解説の理解しやすさ | 15 | 14.90 | 14.98 |
| 実践的な応用力への貢献 | 20 | 19.53 | 19.98 |
| 学習順序・難易度 | 10 | 9.89 | 9.99 |
| Anki教材としての適切さ | 10 | 9.74 | 9.96 |
| 独自性・重複の少なさ | 10 | 9.47 | 9.93 |
| 合計 | 100 | 98.32 | 99.81 |

| 点数 | 初回 | 最終 |
| --- | ---: | ---: |
| 100点 | 240 | 486 |
| 95〜99点 | 257 | 51 |
| 90〜94点 | 35 | 3 |
| 90点未満 | 8 | 0 |
| 重大な問題 | 8 | 0 |

- 95点未満の3枚: a2-choose-few-or-a-few:money-and-lunch（91点。既存 a2-quantities:little-a-little と同じ知識が残る）、b2-error-causatives-and-patterns:let-not-made-after-asking（94点。let me go が「解雇する」とも取れる）、同:suggested-not-passive-person（94点。B1 の suggest のカードと規則の根が同じ）。
- 初回の指摘が残ったカードは11枚、再評価で新たに見つかった軽い指摘を含めて残った指摘は67件。どれも重大な問題ではない。一覧と修正案は[レビュー記録](./grammar-anki-practice-review.md)にある。
- 公開から外したカードは0枚。重大な問題が残ったカードがなかったため（上の1枚は初回レビュー済みの版に戻した）。

領域×レベル別の最終平均:

| 領域 | A1 | A2 | B1 | B2 |
| --- | ---: | ---: | ---: | ---: |
| 類似文法の使い分け | 99.40 | 99.36 | 99.95 | 99.80 |
| 複数の文法を組み合わせた英作文 | 100.00 | 99.93 | 99.97 | 99.91 |
| 日本語話者が間違えやすい文法 | 99.88 | 99.90 | 99.60 | 99.05 |
| 口語・日常会話特有の文法 | 100.00 | 99.95 | 99.92 | 99.96 |
| 長文の構文解析 | - | 100.00 | 99.92 | 99.71 |
| 文法とニュアンス | 100.00 | 99.90 | 99.95 | 99.88 |

### 日本語の読みやすさ（yomiyasu）

元の日本語（設問・答え・解説・和訳）と最終稿を、ファイルごとに yomiyasu の検査にかけ、最終稿のハッシュを照合した（10ファイルとも executed）。lint の候補は419件から251件に減った。候補の件数は点数ではなく、減ったことは読みやすさの合格を示さない。

| ファイル | 原文の候補 | 最終稿の候補 | 意味が変わる恐れの候補 | 実行ID |
| --- | ---: | ---: | ---: | --- |
| a1 | 38 | 26 | 22 | 20261211T114356Z-8e412421 |
| a2-choose-compose-nuance | 30 | 14 | 38 | 20261211T114409Z-f1143bc3 |
| a2-errors-spoken-parsing | 43 | 28 | 30 | 20261211T114410Z-8545309c |
| b1-choose-nuance | 53 | 15 | 27 | 20261211T114412Z-8fb7bd91 |
| b1-compose-errors | 28 | 24 | 36 | 20261211T114414Z-2921289b |
| b1-spoken-parsing | 52 | 25 | 16 | 20261211T114417Z-8662ff73 |
| b2-choose-nuance | 54 | 53 | 58 | 20261211T114420Z-be04c9e4 |
| b2-compose-errors | 42 | 22 | 45 | 20261211T114424Z-faed0791 |
| b2-spoken-parsing | 38 | 28 | 14 | 20261211T114428Z-f7f5fbe4 |
| b2-parsing-documents | 41 | 16 | 10 | 20261211T114432Z-e23e2f36 |

- 残した候補の多くは、短い主題の後の読点と「〜ます」の連続で、です・ます体の解説として読みにくさは小さいと判断した。b2-choose-nuance は読点9か所だけを直したため、候補がほぼ減っていない。
- 「意味が変わる恐れ」の候補296件は、レビューに基づくカードの差し替え（かぎかっこの中の語の変化108件、数値の変化39件など）と、規則の言い切りを弱めた修正（確度が弱まった9件など）から出ている。意味の正しさは、再評価で修正後の全文を読んで確かめた。候補を1件ずつ原文と照合した記録は残していない。

## 収録数

| CEFR | 文法事項（前→後） | カード（前→後） | 別問題（前→後） |
| --- | --- | --- | --- |
| A1 | 53 → 65 | 400 → 460 | 38 → 51 |
| A2 | 109 → 131 | 450 → 560 | 18 → 41 |
| B1 | 120 → 154 | 500 → 670 | 71 → 110 |
| B2 | 184 → 224 | 642 → 842 | 93 → 146 |
| 合計 | 466 → 574 | 1,992 → 2,532 | 220 → 348 |

領域×レベルの枚数は「追加計画」の表と一致し、差分はない（自動テストで確認）。文法事項の数は次のとおり。

| 領域 | A1 | A2 | B1 | B2 | 合計 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 類似文法の使い分け | 3 | 5 | 8 | 8 | 24 |
| 複数の文法を組み合わせた英作文 | 1 | 3 | 7 | 9 | 20 |
| 日本語話者が間違えやすい文法 | 5 | 6 | 5 | 4 | 20 |
| 口語・日常会話特有の文法 | 2 | 4 | 5 | 5 | 16 |
| 長文の構文解析 | 0 | 2 | 5 | 9 | 16 |
| 文法とニュアンス | 1 | 2 | 4 | 5 | 12 |

追加したカードの問題形式:

| 形式 | A1 | A2 | B1 | B2 | 合計 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 英作文 composition | 4 | 13 | 42 | 46 | 105 |
| 正誤判断 judgment | 10 | 16 | 29 | 25 | 80 |
| 比較 comparison | 9 | 17 | 25 | 24 | 75 |
| 構文解析 analysis | 0 | 9 | 14 | 26 | 49 |
| 誤文訂正 correction | 12 | 16 | 8 | 11 | 47 |
| 使用場面 situation | 4 | 9 | 9 | 13 | 35 |
| ニュアンス理解 nuance | 6 | 4 | 8 | 17 | 35 |
| 例文理解 example | 4 | 10 | 12 | 7 | 33 |
| 応用 application | 5 | 5 | 10 | 11 | 31 |
| 穴埋め cloze | 2 | 5 | 9 | 9 | 25 |
| 構造理解 structure | 1 | 4 | 2 | 9 | 16 |
| 概念理解 concept | 3 | 1 | 1 | 2 | 7 |
| 瞬間英作文 translation | 0 | 1 | 0 | 0 | 1 |
| 並べ替え ordering | 0 | 0 | 1 | 0 | 1 |

復習用別問題128件の内訳:

| 領域 | A1 | A2 | B1 | B2 | 合計 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 類似文法の使い分け | 4 | 5 | 9 | 8 | 26 |
| 複数の文法を組み合わせた英作文 | 1 | 3 | 8 | 9 | 21 |
| 日本語話者が間違えやすい文法 | 5 | 8 | 6 | 8 | 27 |
| 口語・日常会話特有の文法 | 2 | 4 | 6 | 9 | 21 |
| 長文の構文解析 | 0 | 1 | 6 | 14 | 21 |
| 文法とニュアンス | 1 | 2 | 4 | 5 | 12 |

## 学習順序の変化

- 追加した108事項は、レベル→難易度→前提の順で既存の事項の間に入る。既存カード同士の相対的な順序は変わらない（試算スクリプトで確認）。
- すべての追加事項は既存の基礎事項を前提に持ち、前提より後に出る（自動テストで確認）。一覧では既存の単元に入る。
- 既存の学習記録・期日・FSRS の状態は変わらない。拡充前の1,992枚のカード ID が変わっていないことを自動テストで確認した。
- 学習途中の利用者には、すでに通過した位置にある追加カードが、続きの既存カードより先に新規として出る。

| 既存カードの学習済み枚数 | 次の既存カード | その前に出る追加カード | 新規4枚/日での日数 |
| --- | --- | ---: | ---: |
| 0〜100枚 | A1 の途中 | 0枚 | 0日 |
| 400枚（A1 を終えた） | a2-countability:units | 60枚（A1） | 15日 |
| 850枚（A2 を終えた） | b1-perfect-or-past:meaning | 170枚（A1・A2） | 43日 |
| 1,350枚（B1 を終えた） | b2-future-continuous:meaning | 340枚（A1〜B1） | 85日 |
| 1,900枚 | b2-formal-register:meaning | 460枚（A1〜B2前半） | 115日 |

日数は新規が毎日4枚出た場合の最短。実際は復習が多い日に新規が減る。

## 学習負荷

前回の試算（[教材拡充と確認記録](./grammar-anki-expansion.md)）と同じ出題計画・セッション・FSRSで、拡充前の1,992枚と拡充後の2,532枚を比べた。仮定も同じ（未学習から開始、回答1回30秒、「毎日」は全回 Good、「平日」は平日だけ学習し Again 3%、Hard 7%、Good 90%、評価はカードの状態と無関係に決まる）。1,992枚・毎日の値は前回の記録と一致した。平日の値は乱数列が前回と違うため、前回の表と少しずれる。

| 新規/復習上限 | 条件 | 枚数 | 初回学習を終えた学習日 | 経過日 | 新規0枚の日 | 新規が減った日 | 復習上限に達した日 | 1日の回答数 最初の3か月 | 1日の回答数 半年〜1年 | 1年後の学習済み | 1年後に期日の来ているカード |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 4/12 | 毎日 | 1,992 | 948 | 948 | 108 | 684 | 262 | 11.7 | 12.0 | 860 | 9 |
| 4/12 | 毎日 | 2,532 | 1,257 | 1,257 | 194 | 860 | 434 | 11.7 | 12.1 | 870 | 6 |
| 4/12 | 平日 | 1,992 | 1,298 | 1,816 | 590 | 420 | 764 | 11.8 | 12.4 | 554 | 13 |
| 4/12 | 平日 | 2,532 | 1,743 | 2,439 | 845 | 530 | 1,070 | 11.8 | 12.4 | 556 | 22 |
| 6/18 | 毎日 | 1,992 | 596 | 596 | 40 | 448 | 112 | 17.5 | 18.1 | 1,287 | 14 |
| 6/18 | 毎日 | 2,532 | 769 | 769 | 39 | 616 | 160 | 17.5 | 18.2 | 1,290 | 10 |
| 8/24 | 毎日 | 1,992 | 424 | 424 | 7 | 336 | 55 | 23.8 | 24.6 | 1,744 | 13 |
| 8/24 | 毎日 | 2,532 | 556 | 556 | 23 | 433 | 106 | 23.7 | 24.6 | 1,752 | 8 |
| 10/30 | 毎日 | 1,992 | 323 | 323 | 4 | 239 | 33 | 30.2 | 27.1 | 1,992 | 7 |
| 10/30 | 毎日 | 2,532 | 436 | 436 | 9 | 347 | 65 | 30.0 | 30.4 | 2,165 | 13 |

- 既定の4/12では、1日の回答数は12回前後（約6分）のまま変わらない。代わりに、全カードを一度見終えるまでの期間が948学習日から1,257学習日に延びる（約33%）。カードの増加（27%）より延びが大きいのは、復習が増えて新規が止まる日が増えるため。
- 期間を前回と同程度にするには、上限を一段上げる必要がある（6/18で769学習日、8/24で556学習日）。その分、1日の回答数は17〜25回に増える。
- 1年後に期日の来ているカードはどの条件でも5〜22枚で、復習の積み残しは増えない。出題計画が新規を減らして調整する。
- 作業ツリーの学習画面は、一通り出題し終えると次のセッションへ自動で進む。この動きを入れて同じ条件で試算すると、4/12・毎日で1,992枚は792学習日、2,532枚は1,073学習日、1日の回答数は14.5回だった。
- 初回学習を終えた日は、全カードを一度見終えた日にすぎない。定着した時期や学習効果を示す値ではない。1回30秒も仮定で、英作文や構文解析のカードは既存カードより時間がかかる見込み。

## テストと表示確認

- 自動テスト: `npm test` 18ファイル140件が通過（追加前は17ファイル134件）。追加した `src/content/grammar/practice/practice.test.ts` で、領域×レベルの枚数、拡充前1,992枚のカード ID の不変、前提が先に出ること、既存単元への所属、英作文の別解、長さの上限、既存の英文をそのまま問題にしていないことを確かめる。CEFR・難易度・前提の順序、カード ID の一意性と形式、1枚目の形式、1事項3枚以上、全形式の使用、和訳付きの例文、単元への所属、設問の重複がないことは既存の `curriculum.test.ts` で確認した（前提の欠落・循環・逆転は `orderTopics` が読み込み時に検出する）。
- `npm run lint`（警告0件）、`npx tsc -p tsconfig.app.json --noEmit`、`npm run build`、`git diff --check` が通過。
- 検査スクリプト: 10ファイルとも、計画との一致・形式・長さ・既存との重複の検査でエラー・警告0件。
- 表示確認（開発サーバー、幅390pxと1280px）:
  - 文法一覧の枚数は A1 460、A2 560、B1 670、B2 842。検索（near from、主語の中心）で追加カードが見つかる。
  - 幅390pxで横はみ出しがない。構文解析の答えは改行どおりに表示される。
  - 英作文カードで「自分で英文を作ってから表示してください。模範解答と違っても、意味と文法が合っていれば正解です。」と表示され、答えの後に別解が音声ボタン付きで並ぶ。
- 実機、実際の Gist 同期、既存利用者の保存データを使った確認はしていない。同期と FSRS の処理は変更していない。

## 残った課題

- 再評価で残った軽い指摘67件（重大な問題ではない）。改善ループを1回までとしたため直していない。主なものは、既存・同時追加カードと知識が近いカード（money-and-lunch、shoes-dont-have-to など）、解説と別解の食い違い、和訳が教える差と逆の印象を与えるもの（same-reason-different-certainty）、答えが一つに決まりにくい設問（like-ing-then-offer に to bake も入る、など）。一覧と修正案は[レビュー記録](./grammar-anki-practice-review.md)にある。
- was going to、I was wondering if、I think so / I hope not、when ＋現在形（未来）を、既存で初出のレベルより前（A2・B1）で扱う。解説だけで分かるように補ったが、既存の B1・B2 側のカードは復習に近くなる。
- 学習途中の利用者には、通過済みの位置にある追加カードがまとめて先に出る（B1 を終えた人で340枚）。
- 構文解析の答えは、答え欄の大きな太字で4〜5行になり、スマートフォンでは画面の半分ほどを占める。
- レビューは自己評価で、学習者を対象にした試用や効果の測定はしていない。
- 調査で見つけた既存カードの問題（[調査記録](./grammar-anki-practice-audit.md)）と、作成担当が挙げた既存カードの別問題の候補は、既存カードを変えない方針のため反映していない。

## 今後の提案

- 残った指摘67件を、次の見直しでまとめて直す（修正案はレビュー記録にある）。
- 学習途中の利用者向けに、通過済みの追加カードを後回しにする、または領域ごとに出す量を選べる設定を検討する。
- 英作文・構文解析の回答時間を記録し、学習時間の見積もりを実測で確かめる。
- 構文解析のように複数行の答えは、答え欄の文字を小さくする。
- 既存カードの問題（調査記録）を直し、既存カードに別問題を追加する。
