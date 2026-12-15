# Grammar Anki 文型・文構造の拡充記録

A1〜B2 の Grammar Anki に、品詞・文の要素（S・V・O・C・M）・5文型・動詞の語法・句と節・長文の構造分析を体系的に学ぶカードを加えた記録。前回までの経緯は [実践・応用カード拡充の作業記録](./grammar-anki-practice-expansion.md) を参照。

## 既存教材の調査結果

調査日 2026-12-15。全2,532枚（574事項）と復習用別問題348件を全文書き出し、用語と文型の扱いを検索・通読した。

| 観点 | 既存の状況 | 不足 |
| --- | --- | --- |
| 文型・文構造のカード | 「文型」「SVO」「SVOC」「第n文型」を含むカードは0枚。主語は478枚、目的語は67枚に出るが、補語は4枚、修飾語は2枚だけ。 | S・V・O・C・M を一つの枠組みとして教えるカードがない。 |
| 品詞と文の要素 | a1-word-order が主語・動詞・目的語・名詞を、a1-be:link が補語を一言で紹介。品詞名は名詞・形容詞・副詞が個別に出る。 | 品詞の全体像、品詞と文の要素が別の概念であること（同じ名詞が S・O・C になる）。 |
| 5文型 | SVO の語順（A1）、give・send の二重目的語（A2）、make・let・help（B1）を個別に扱う。 | 5つの型の比較、見分け方、文型ごとの意味、否定文・疑問文での要素、文型から英文を組み立てる練習。SVOC は0枚。 |
| 自動詞・他動詞 | 目的語の有無（A1）、look at・listen to・wait for（A2）、discuss about・explain me・reach to の誤り（B1）、rise・take place（B2の誤文訂正の一部）。 | 自動詞・他動詞の考え方、両方に使う動詞（open・break・grow）、rise と raise などの対、同じ動詞が文型で意味を変えること（get・find・leave・keep・make）。 |
| 目的語・補語・修飾語 | 形容詞と副詞（A2）、tastes good（A2）。 | O と C の区別、SVOO と SVOC の区別、補語の形容詞と様態の副詞、省けない前置詞句、名詞のまとまりが M になる場合。 |
| 句・節 | 接続詞・関係詞・名詞節・不定詞・動名詞・分詞を、それぞれの文法事項として扱う。 | 句と節の違い、主節と従属節、名詞節・形容詞節・副詞節という働きによる分類、同じ語（if・when・who・to・-ing）が違う働きをする場合。 |
| 複雑な英文の構造分析 | B1・B2 の構文解析（長い主語、修飾先、挿入・同格、名詞節の主語、否定の範囲、並列、縮約）が約60枚と厚い。 | 骨格を S・V・O・C で示す分析、受動態・使役・知覚の文の O と C の関係、仮目的語（0枚）、倒置文の主語、存在構文の主語、強調構文と仮主語構文の区別、修飾以外の構造の曖昧性。 |
| 英作文への応用 | 英作文は「〜を使って」と文法を指定するものが多い。 | 日本語から文型を選んで組み立てる練習（「教える」を teach にしない、「〜を…にする」を SVOC にする）。 |
| CEFR別の構成・学習順序 | CEFR→難易度→前提のトポロジカル順。前提の欠落・循環・逆転は読み込み時に検出。 | なし（仕組みは再利用できる）。 |
| データ構造・UI | 表は設問と英文、裏は答え・解説・例文・別解・前提。時制だけ3点の図がある。 | 文の要素を色と記号で示す表示がない。アプリにダークモードはない。 |

## 設計方針

- 独立したコースや画面を作らない。新しい事項に `focus: 'syntax'`（文型・文構造）を付け、既存の単元に入れる。出題・FSRS・同期は既存の仕組みのまま。
- 新しい事項は既存の基礎事項を前提にし、文型の事項どうしも前提でつなぐ。既存の事項の一部に文型の事項を前提として追加し、後続の文法から文型の説明を確認できるようにする（既存事項どうしの順序は変えない）。
- 裏面に文構造の図を表示する。表には出さないので、答えの手がかりにならない。
- 既存カードは ID と学習目標を変えず、図の追加と、文構造の説明で理解が深まる解説だけを直す。

### 文構造の図の書式

カードの `diagram`（文字列の配列、1行に1文）に書く。書式の定義は `src/content/grammar/diagram.ts`。

| 書き方 | 表示 | 用途 |
| --- | --- | --- |
| `[S Birds] [V sing].` | S 主語（青）・V 動詞（赤） | 文全体の要素 |
| `[O music]` `[C happy]` `[M in the park]` | O 目的語（緑）・C 補語（紫）・M 修飾語（灰、点線） | 文全体の要素 |
| `[O:間接目的語 me]` | O 間接目的語 | 既定の名称を置き換える（ラベルに空白は入れない） |
| `[O:名詞節 that [s she] [v is] [c busy]]` | 入れ子 | 節や句の中の要素は小文字 s・v・o・c・m（B1から） |
| `[_:真主語 to learn English]` | 主節・真主語などの名称だけ（破線） | 役割を持たないまとまり |
| `解釈1（手段）：[S I] [V saw] …` | 図の上に日本語の見出し | 最初の角かっこより前の全角コロン「：」までを見出しとして分け、日本語（`lang="ja"`）として表示する |
| `My [_:名詞 sister] [_:動詞 has] …` | 品詞名だけ（破線） | 文の要素を学ぶ前の A1 の品詞のカード |

- 助動詞や not は V のまとまりに含める（`[V don't like]`）。疑問文などで V が分かれるときは `[V Do] [S you] [V like]` と2つに分ける。
- 自動テストで、すべての図が書式どおりで、記号を除いた文がそのカードの英文（表の英文・答え・例文・別解）の一部と一致することを確かめる。A1・A2 の図では小文字の要素を使わない。

## 追加計画

学習内容と CEFR の枚数（初期計画）。CEFR は文型の公式な分類ではなく、既存教材の順序に合わせた目安。

| 学習内容 | A1 | A2 | B1 | B2 | 合計 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 品詞・文の構成要素 | 15 | 5 | 0 | 0 | 20 |
| 5文型の理解・識別 | 25 | 10 | 5 | 0 | 40 |
| 自動詞・他動詞・動詞の語法 | 5 | 10 | 10 | 5 | 30 |
| 目的語・補語・修飾語 | 0 | 15 | 10 | 5 | 30 |
| 句・節・準動詞の構造 | 0 | 5 | 20 | 10 | 35 |
| 複雑な英文の構造分析 | 0 | 0 | 15 | 30 | 45 |
| 合計 | 45 | 45 | 60 | 50 | 200 |

問題形式と `kind` の対応。

| 問題形式 | kind | 目安 |
| --- | --- | ---: |
| 基礎知識・概念理解 | concept | 30 |
| 文型・文の要素の識別 | structure・example | 30 |
| 英文の構造分析 | analysis | 50 |
| 英作文・英文の組み立て | composition・translation・ordering | 35 |
| 誤文訂正 | correction・judgment | 25 |
| 文の書き換え・意味の比較 | comparison・application | 20 |
| 文脈判断・構造の曖昧性 | situation・nuance | 10 |

### 事項ごとの計画

各行の `d` は難易度。カードは「ID・kind・学習目標と英文の案」。英文の案は方向を示すもので、作成時に自然さと重複を確かめて変えてよい。

作成時に変えた主な点。have の使役は B2（b2-causative）で学ぶため、B1 の `who-fixed`・`hair-cut`・`ed-roles` は made・let・keep・find の文に替えた。B1 の `made-to-wait` は誤りを made waiting に、`extra-it` は関係詞節に it を重ねる誤りに、`happened-not-passive` は is belonged・was died にした。B2 の `dummy-object` は The new app makes it easy ...、`alone-two-ways` は He had lunch alone today.、`what-was-that` は What worried the staff ...、`book-explains-why` は poor choices の文にした。改善ループで、下の計画にない4枚（a1 `find-in-sentence`、a2 `coffee-every-morning`、b1 `up-early-to-practice`、b2 `arriving-called`）を加えた。

#### A1（`src/content/grammar/syntax/a1.ts`）

1. `a1-syntax-word-classes`「品詞：名詞・代名詞・動詞・形容詞」d8 前提 a1-nouns・a1-subject-pronouns・a1-be・a1-adjectives／品詞
   - `four-word-classes` concept: 品詞は単語の種類。dog・she・run・big を名詞・代名詞・動詞・形容詞に分ける。
   - `verb-not-always-action` example: I know her. の know は動詞だが動作ではない（動詞は動作だけでなく状態も表す）。
   - `adjective-two-places` structure: a kind teacher と The teacher is kind. の kind はどちらも teacher を説明する（形容詞は名詞の前と be 動詞の後ろ）。
   - `noun-for-adjective` correction: This is a danger road. → dangerous（名詞の前で様子を言うのは形容詞）。
2. `a1-syntax-sentence-elements`「文の要素：主語 S・動詞 V・目的語 O・補語 C」d11 前提 a1-syntax-word-classes・a1-objects-or-no-object・a1-be-or-action／品詞
   - `four-elements` concept: S・V・O・C の名前と役割。図 `[S I] [V like] [O music].` と `[S She] [V is] [C happy].`
   - `object-of-feeling` example: She likes music. の music は O。目的語は気持ちや知識の対象にもなる（物理的な動作の対象に限らない）。
   - `noun-complement` example: My brother is a doctor. の a doctor は C。補語は形容詞とは限らない。
   - `subject-not-doer` example: This box is heavy. の主語 This box は動作をしていない（主語は動作をする人とは限らない）。
   - `same-noun-three-roles` analysis: Music is fun. / I love music. / My hobby is music. の music は S・O・C（品詞は同じ名詞でも要素は違う）。
3. `a1-syntax-modifiers`「修飾語 M と文の骨格」d17 前提 a1-syntax-sentence-elements・a1-place-time-order／品詞
   - `what-is-m` concept: M は時・場所・頻度などを付け足す。図 `[S I] [V play] [O tennis] [M in the park] [M on Sundays].`
   - `find-skeleton` analysis: My sister usually reads books in her room after dinner. の骨格 My sister reads books.
   - `adjective-inside-object` analysis: I have a red bag. の red は文の要素の M ではなく、O のまとまり a red bag の一部。
4. `a1-syntax-sv-svc`「第1文型 SV と第2文型 SVC」d17 前提 a1-syntax-modifiers・a1-be-sentences／5文型
   - `sv-pattern` concept: Birds sing. 主語と動詞で文が成り立つ。M が付くことが多い（Birds sing in the morning.）。
   - `svc-pattern` structure: She is happy. の S = C の関係。
   - `noun-or-adjective-c` example: Ken is tall. / Ken is a student. C は形容詞も名詞もなる。
   - `look-svc` example: You look tired. の tired は You の様子（look は「〜に見える」で SVC）。
   - `sv-or-svc` analysis: The baby sleeps. / The baby is small. の文型。
   - `build-look` translation: 「あなたは疲れているように見えます」。
5. `a1-syntax-svo`「第3文型 SVO」d17 前提 a1-syntax-sv-svc／5文型
   - `svo-pattern` concept: 動詞の後ろの O。O は S と別のもの。
   - `c-or-o` comparison: Ken is my teacher. / Ken likes my teacher. 動詞の後ろの名詞が C か O かは「S = その名詞」が成り立つかで決まる（位置だけでは決まらない）。
   - `o-not-physical` example: I know the answer. / I want a new phone. O は知る・欲しい対象。
   - `build-svo` ordering: 「私たちは毎晩テレビを見ます」（O の後ろに M）。
6. `a1-syntax-verbs-and-objects`「目的語を直接置く動詞と、前置詞が要る動詞」d18 前提 a1-syntax-svo・a1-place・a1-prepositions-around-us／動詞の語法
   - `transitive-intransitive` concept: 他動詞（visit Nara）と自動詞（go to Nara）。動詞はどちらかに固定されるのではなく、使い方で決まる。
   - `visit-or-go` comparison: We visit Nara every year. / We go to Nara every year.
   - `talk-to` correction: I talk my friend every day. → talk to / with。
   - `walk-two-ways` example: I walk my dog. / I walk to school. 同じ walk が O をとる・とらない。
   - `call-no-to` translation: 「私は毎晩母に電話します」→ I call my mother every night.（call to にしない）
7. `a1-syntax-svoo`「第4文型 SVOO：相手と物の2つの目的語」d24 前提 a1-syntax-svo・a1-past・a1-objects／5文型
   - `svoo-pattern` structure: He gave me a book. 相手と物の2つの O。
   - `find-two-objects` structure: My mother made us lunch. の us と lunch。us ≠ lunch。
   - `svoo-order` correction: She showed a photo me. → She showed me a photo.
   - `build-svoo` translation: 「父は私に自転車を買ってくれた」（別解 bought a bike for me）。
8. `a1-syntax-svoc`「第5文型 SVOC：目的語の様子や名前を説明する」d24 前提 a1-syntax-svo・a1-past／5文型
   - `svoc-pattern` structure: You make me happy. O と C の間に「me は happy」という関係。
   - `call-name` example: We call our dog Hachi. Hachi は our dog の名前（O = C）。
   - `keep-open` comparison: Please open the window. / Please keep the window open. open が V か C か。
   - `build-svoc` translation: 「この歌はいつも私を幸せにします」。
9. `a1-syntax-adverb-prep-conj`「品詞：副詞・前置詞・接続詞」d26 前提 a1-syntax-modifiers・a1-coordination・a1-frequency・a1-intensity／品詞
   - `three-word-classes` concept: often（副詞）・in（前置詞）・and（接続詞）の働き。
   - `very-describes` example: She is very kind. の very は kind を説明する（副詞は形容詞や副詞も説明する）。
   - `preposition-phrase` structure: We play in the park. の in は the park とまとまり（前置詞句）を作り、文では M。
10. `a1-syntax-five-patterns-practice`「5文型を見分けて使う」d26 前提 a1-syntax-svoo・a1-syntax-svoc・a1-be-questions・a1-do-questions・a1-wh-questions／5文型
   - `pattern-overview` concept: 動詞の後ろを見る手順（何もない→SV、S = C→SVC、O→SVO、O と O→SVOO、O と C→SVOC）。
   - `identify-three` analysis: The dog runs fast. / I gave her a pen. / They named the cat Tama. の文型。
   - `negative-pattern` analysis: She is not busy. / I don’t like coffee. 否定でも文型は変わらない（not・助動詞は V のまとまり）。
   - `question-pattern` analysis: Is she a teacher? / Do you like music? 語順が変わっても要素は同じ。
   - `wh-object` analysis: What do you want? の What は O。
   - `describe-friend` composition: 友達を SVC と SVOO の2文で紹介する（別解を複数）。
   - `gave-to-me` judgment: He gave to me a pen. → He gave me a pen. / He gave a pen to me.

#### A2（`src/content/grammar/syntax/a2.ts`）

1. `a2-syntax-pattern-meanings`「文型が表す意味：状態・変化・授与・結果」d9 前提 a1-syntax-five-patterns-practice・a2-double-objects／5文型
   - `pattern-core-meanings` concept: SVC は S の状態・変化、SVOO は相手が物を受け取る、SVOC は O が C の状態になる・C だと判断する。
   - `change-verbs` example: It got dark. / The leaves turn red in autumn. の C は変化した後の状態。
   - `painted-white` example: She painted the wall white. 壁が白くなった（O = C）。
   - `found-easy` analysis: I found the test easy. の found が「分かった・思った」になる理由（SVOC）。
   - `stays-or-keep` comparison: The shop stays open until ten. / They keep the shop open until ten.
2. `a2-syntax-o-or-c`「目的語か補語かを見分ける」d9 前提 a2-syntax-pattern-meanings／目的語・補語・修飾語
   - `equal-test` concept: S = C、O = C が成り立つかで補語を見分ける。
   - `became-or-met` comparison: She became a nurse. / She met a nurse.
   - `dress-or-captain` analysis: They made her a dress. / They made her captain.（SVOO と SVOC）
   - `empty-box` analysis: I found the box empty. / I found an empty box.（C か、名詞を説明する形容詞か）
   - `call-me-a-taxi` situation: Call me a taxi. の2通りの読み（SVOO と SVOC）。
3. `a2-syntax-adjective-or-adverb-complement`「補語の形容詞と、動作を説明する副詞」d9 前提 a2-noun-adjective-and-adverb・a1-syntax-sv-svc／目的語・補語・修飾語
   - `angry-or-angrily` comparison: She looked angry. / She looked at me angrily.
   - `look-beautiful` correction: You look beautifully today. → beautiful。
   - `feel-two-ways` analysis: He felt sad. / He felt the box carefully.
   - `easy-or-easily` analysis: The test was easy. / I passed the test easily.
   - `stay-quiet` translation: 「授業中は静かにしていてください」（stay・keep ＋形容詞）。
4. `a2-syntax-svoo-rewrite`「SVOO と SVO＋to・for の書き換え」d10 前提 a2-verb-recipient-benefit・a2-syntax-o-or-c／目的語・補語・修飾語
   - `indirect-direct` concept: 間接目的語（相手）と直接目的語（物）。直接目的語を先にすると相手は to・for で示す。
   - `why-to-or-for` comparison: 相手に届かないと成り立たない動詞（give・send）は to、相手のためにする動詞（buy・cook）は for。
   - `cooked-for-us` application: Dad cooked us dinner. → Dad cooked dinner for us.
   - `cost-no-rewrite` judgment: This bike cost 20,000 yen to me. → 書き換えられない（cost・take は SVOO のまま）。
   - `new-information-last` comparison: What did you give Ken? への答えと Who did you give the book to? への答えで、新しい情報を後ろに置く。
5. `a2-syntax-transitive-verbs`「前置詞を付けない他動詞」d10 前提 a1-syntax-verbs-and-objects・a2-verb-look-and-listen／動詞の語法
   - `arrive-or-reach` comparison: The train arrived at Kyoto Station. / The train reached Kyoto Station.
   - `enter-room` correction: Please enter into the room quietly. → enter the room。
   - `marry-pilot` correction: She married with a pilot last year. → married a pilot（別解 got married to）。
   - `answer-or-reply` translation: 「メールに返信してください」と「質問に答えてください」（answer は他動詞、reply は自動詞）。
   - `join-club` composition: 「私はテニス部に入りました」→ I joined the tennis club.
6. `a2-syntax-word-class-by-role`「品詞は文の中の働きで決まる」d14 前提 a1-syntax-adverb-prep-conj・a2-adverbs・a2-infinitive・a2-gerund／品詞
   - `early-two-classes` structure: an early train / I get up early.
   - `friendly-adjective` correction: He talked to me friendly. → in a friendly way（-ly でも形容詞）。
   - `to-two-roles` structure: I went to the park. / I want to go. 前置詞の to と不定詞の to。
   - `ing-two-roles` comparison: My brother is cooking. / My hobby is cooking.
   - `hard-two-roles` analysis: This is a hard question, but I will work hard.
7. `a2-syntax-build-by-pattern`「文型を選んで英文を組み立てる」d19 前提 a2-syntax-o-or-c・a2-syntax-adjective-or-adverb-complement・a2-verb-say-and-tell／5文型
   - `choose-pattern` concept: 日本語の「〜を…にする」「〜に…を」から文型を選ぶ手順。
   - `news-made-sad` composition: 「その知らせを聞いて悲しくなった」（別解 I felt sad when I heard the news. など）。
   - `tell-the-way` composition: 「駅員さんが駅への道を教えてくれた」（teach にしない）。
   - `keep-warm` composition: 「部屋を暖かくしておいてください」。
   - `room-feels-cold` composition: 「この部屋は少し寒く感じる」（This room feels a little cold.）。
8. `a2-syntax-phrase-and-clause`「句と節：主語と動詞があるかどうか」d21 前提 a2-clauses・a2-first-conditional・a1-syntax-adverb-prep-conj／句・節
   - `phrase-or-clause` concept: 句は S＋V を含まないまとまり、節は S＋V を含む。
   - `because-of-or-because` analysis: because of the rain / because it rained。
   - `main-and-sub` structure: When I got home, I made dinner. の主節と従属節。
   - `if-main-clause` analysis: If it rains tomorrow, we will stay home. の主節と骨格。
   - `during-or-while` correction: I fell asleep during the movie was playing. → while the movie was playing / during the movie。
9. `a2-syntax-verbs-both-ways`「自動詞にも他動詞にもなる動詞」d25 前提 a2-passive・a2-present-perfect・a1-syntax-verbs-and-objects／動詞の語法
   - `open-both` example: The shop opens at nine. / They open the shop at nine.
   - `cup-broke` example: The cup broke. / I broke the cup.（主語が動作をする人とは限らない）
   - `grow-both` analysis: Tomatoes grow fast. / We grow tomatoes.
   - `class-started` correction: The class was started at nine. → The class started at nine.
   - `time-changed` translation: 「会議の時間が変わりました」。

#### B1（`src/content/grammar/syntax/b1.ts`）

1. `b1-syntax-passive-patterns`「受け身になると文型はどう変わるか」d10 前提 b1-passive-agent・b1-passive-two-objects・a2-syntax-o-or-c／構造分析
   - `passive-from-svo` structure: SVO の O が受け身の S になり、by ~ は M。
   - `svoc-passive` example: They call the cat Momo. → The cat is called Momo.（C は残る）
   - `left-open` analysis: The door was left open all night.
   - `chosen-captain` translation: 「ケンはチームのキャプテンに選ばれた」。
   - `happened-not-passive` judgment: 自動詞は受け身にできない（例 The package was arrived ... など、既存と重ならない動詞で）。
2. `b1-syntax-beyond-five-patterns`「5文型に収まりにくい文と、省けない要素」d10 前提 a2-syntax-pattern-meanings・a1-there／5文型
   - `framework-not-rule` concept: 5文型は骨格をつかむ枠組みで、すべての文を分類する規則ではない。
   - `put-needs-place` example: She put the keys on the table. の on the table は省けない。
   - `put-bag` correction: Put your bag. → Put your bag on the shelf.
   - `there-subject` analysis: There are two cafés near the station. の主語。
   - `be-in-kitchen` analysis: Mom is in the kitchen. / Mom is busy.（学校英文法の扱いと、省けない場所の語句）
3. `b1-syntax-adjective-clauses`「形容詞節：名詞を後ろから説明する節」d13 前提 b1-relative-in-context・b1-relative-where・a2-syntax-phrase-and-clause／句・節
   - `relative-clause-role` structure: The cake that my mother made was delicious. 関係詞節は名詞を説明し、主語のまとまりに入る。
   - `who-two-clauses` comparison: I know the man who lives here. / I know who lives here.
   - `missing-element` analysis: This is the book that I bought yesterday. / This is the shop where I bought it.（関係代名詞は節の中の要素、関係副詞は M）
   - `extra-it` correction: This is the bag which I bought it yesterday.
   - `woman-i-met` composition: 「私が昨日会った女性は医者です」。
4. `b1-syntax-noun-clauses`「名詞節：文の中で S・O・C になる節」d15 前提 b1-embedded-questions・b1-embedded-choice・a2-content-that／句・節
   - `that-clause-object` concept: I know that she is busy. 節の中の要素は小文字で示す。
   - `wh-clause-object` structure: I don’t know where he lives.
   - `clause-complement` analysis: The problem is that we don’t have enough time.
   - `if-clause-second-object` analysis: Can you tell me if the shop is open today?（SVOO の2つ目の O が節）
   - `problem-is-that` composition: 「問題は、だれも道を知らないことです」。
5. `b1-syntax-prepositional-phrases`「前置詞句が名詞と動詞のどちらを説明するか」d15 前提 b1-modifiers-in-context・a2-syntax-phrase-and-clause／目的語・補語・修飾語
   - `adjective-or-adverb-phrase` concept: The man in the photo is my uncle. / I met him in the park.
   - `meaning-types` structure: Because of the snow, we waited at the station for three hours. の理由・場所・期間。
   - `with-two-roles` comparison: the girl with a red umbrella / cut the paper with scissors。
   - `trip-modifiers` composition: 「先週末、家族と車で海に行きました」。
   - `misplaced-with` correction: I bought a cake for my mother with chocolate. → a chocolate cake。
6. `b1-syntax-one-verb-many-patterns`「同じ動詞が文型で意味を変える」d18 前提 b1-verb-pattern-meaning・a2-syntax-pattern-meanings／動詞の語法
   - `get-five-ways` concept: get to the station / get angry / get a ticket / get me a ticket / get the room ready。
   - `easy-or-easily` comparison: I found the book easy. / I found the book easily.
   - `leave-three-ways` analysis: She left the window open. / She left the room. / She left me a note.
   - `keep-three-ways` analysis: Keep calm. / Keep the change. / Sorry to keep you waiting.
   - `medicine-sleepy` composition: 「この薬を飲むと眠くなります」（This medicine makes you sleepy. など）。
7. `b1-syntax-verb-pairs`「自動詞と他動詞の組：rise と raise、lie と lay」d18 前提 a2-syntax-verbs-both-ways・b1-syntax-one-verb-many-patterns／動詞の語法
   - `rise-raise` comparison: Prices rose. / The shop raised its prices.
   - `lie-lay` comparison: I lay down on the sofa. / She laid the baby on the bed.
   - `raise-hand` correction: Please rise your hand. → raise。
   - `grow-run-turn` analysis: My son has grown tall. / We grow rice. / She runs a bakery.
   - `temperature-rose` translation: 「気温が5度上がった」。
8. `b1-syntax-required-or-optional`「省けない要素と、付け足しの修飾語」d18 前提 b1-syntax-beyond-five-patterns・a2-syntax-adjective-or-adverb-complement／目的語・補語・修飾語
   - `noun-as-modifier` concept: every day・two weeks のような名詞のまとまりも M になる。
   - `stayed-or-spent` comparison: We stayed two weeks in Bali. / We spent two weeks in Bali.
   - `lasted-two-hours` translation: 「会議は2時間続いた」。two hours は O ではなく M。
   - `which-can-go` analysis: The key is under the mat. / She put the key under the mat. / She found the key under the mat. で省けるのはどれか。
   - `put-back` composition: 「その本を元の棚に戻してください」。
9. `b1-syntax-infinitive-roles`「to 不定詞が文の中で果たす役割」d18 前提 b1-infinitive-after-nouns・a2-infinitive-purpose／句・節
   - `three-roles` concept: 名詞の働き（O・C・S）、名詞を説明する働き、動詞や文を説明する働き（目的・原因）。
   - `have-to-or-work-to-do` comparison: I have to do a lot of work. / I have a lot of work to do.
   - `identify-roles` analysis: My plan is to visit Kyoto. / I went to Kyoto to see my aunt. / I need something to read.
10. `b1-syntax-ing-ed-roles`「-ing 形と過去分詞が文の中で果たす役割」d18 前提 b1-participial-modifiers・b1-ing-after-prepositions・b1-syntax-passive-patterns／句・節
   - `ing-roles` concept: 動名詞（S・O・C・前置詞の後ろ）と現在分詞（名詞の説明・進行形）。
   - `sleeping-baby-bag` comparison: a sleeping baby / a sleeping bag。
   - `ed-roles` analysis: a broken window / The window was broken by the wind. / I had my bike repaired.
11. `b1-syntax-causative-perception`「使役・知覚の文で O と C の関係を読む」d18 前提 b1-verb-forms-of-perception・b1-make-let-help・b1-causative-request・b1-syntax-passive-patterns／構造分析
   - `o-and-c-relation` concept: SVOC の C に原形・-ing・過去分詞が来る。O が C する・している・される。
   - `who-fixed` analysis: Mom had the repairman fix the washing machine.
   - `hair-cut` comparison: I had my hair cut. / I had the stylist cut my hair.
   - `saw-take-photo` analysis: I saw a man take a photo of my car.
   - `made-to-wait` correction: We were made wait for an hour. → made to wait。
12. `b1-syntax-find-the-skeleton`「長い文から S・V・O・C の骨格を取り出す」d18 前提 b1-syntax-noun-clauses・b1-syntax-adjective-clauses・b1-parse-long-subjects／構造分析
   - `skeleton-steps` concept: 文の動詞→主語のまとまり→動詞の後ろ（O・C）→残りは M、の手順。
   - `svoc-long` analysis: Many students in my class find the new science teacher very interesting.
   - `svoo-with-clause` analysis: The guide showed us the room where the famous writer lived.
   - `passive-skeleton` analysis: The bag that I left on the train was found by a station worker.
   - `combine-cafe` composition: The café is near my school. It sells great sandwiches. を1文に。
13. `b1-syntax-adverb-clauses`「副詞節：時・理由・条件・譲歩を表す節」d26 前提 b1-future-time-clauses・b1-embedded-choice・b1-contrasting-connectors／句・節
   - `adverb-clause-role` concept: 副詞節は M。外しても主節が文として成り立つ。
   - `if-two-clauses` comparison: I don’t know if it will rain tomorrow. / If it rains tomorrow, we’ll stay home.
   - `tell-me-when` situation: Please tell me when the meeting starts. の2通りの読み。
   - `two-adverb-clauses` composition: The road was closed. / We had to take a different route. / It was longer. を because と although で1文にし、主節を示す。
   - `even-though` correction: Even I was tired, I finished my homework. → Even though。

#### B2（`src/content/grammar/syntax/b2.ts`）

1. `b2-syntax-secondary-complements`「主語や目的語の状態を後ろから添える語」d18 前提 b2-adjective-degree・b1-syntax-required-or-optional／目的語・補語・修飾語
   - `came-home-tired` concept: She came home tired. の tired は主語の状態（学校英文法の準補語）。
   - `exhausted-or-slowly` comparison: He came home exhausted. / He walked home slowly.
   - `painted-green` analysis: He painted the door green. / He painted the green door.
   - `alone-two-ways` analysis: Leave me alone. / He lives alone.
   - `pushed-open` composition: 「彼女はドアを押して開けた」（She pushed the door open.）。
2. `b2-syntax-dummy-it`「仮主語・仮目的語の it」d19 前提 b1-evaluation-with-it・b2-noun-clauses／構造分析
   - `dummy-subject-that` concept: It is surprising that nobody complained. 長い主語を後ろに回す。
   - `dummy-object` example: I found it hard to sleep.（仮目的語）
   - `make-it-clear` analysis: The manager made it clear that the deadline would not change.
   - `found-difficult` correction: I found difficult to understand his accent. → found it difficult。
   - `strange-that` composition: 「彼が会議に来なかったのは不思議だ」。
3. `b2-syntax-existential-there`「存在構文 there の文の主語」d19 前提 b2-number-and-agreement・b1-seem-and-appear・b1-syntax-beyond-five-patterns／構造分析
   - `there-seems` structure: There seems to be a problem with the printer. の主語。
   - `there-waiting` analysis: There were dozens of people waiting outside the shop.
   - `there-reasons` correction: There is a lot of reasons why I chose this job.
4. `b2-syntax-verb-complement-patterns`「動詞が後ろに求める形を構造で覚える」d19 前提 b2-report-recommendation-patterns・b1-syntax-one-verb-many-patterns・b2-syntax-dummy-it／動詞の語法
   - `consider-three` concept: consider the offer / consider moving / consider him a good leader。
   - `regard-as` structure: We regard her as the best candidate.（as の付く補語。5文型に収まらない形）
   - `took-me-hours` translation: 「報告書を書き終えるのに3時間かかった」→ It took me three hours to finish the report.（構造を図で示す）
   - `remind-of` correction: Please remind me the meeting. → remind me of / about。
   - `consider-dangerous` composition: 「その計画は危険すぎると思う」。
5. `b2-syntax-nested-clauses`「節の中にさらに節がある文」d21 前提 b2-noun-clauses・b2-relative-extended・b2-fused-what・b2-whether-options・b1-syntax-find-the-skeleton／句・節
   - `nesting` concept: I think that the man who called you is my teacher.
   - `what-was-that` analysis: What surprised me was that nobody noticed the mistake.
   - `whether-depends` analysis: Whether the plan will work depends on how much money we can raise.
   - `where-the-woman-went` analysis: Do you know where the woman who lost her wallet went?
   - `whether-what-he-said` composition: 「彼が言ったことが本当かどうか分からない」。
   - `who-i-thought` correction: The man who I thought he was honest lied to me. → who I thought was honest。
6. `b2-syntax-structural-ambiguity`「構造の違いで意味が変わる文」d23 前提 b2-attachment-proofreading・b2-noun-modifier-attachment・b2-ing-subjects・b2-ellipsis／構造分析
   - `telescope` situation: I saw the man with a telescope. の2つの解釈と図。
   - `call-on-monday` situation: She said she would call me on Monday.
   - `more-qualified` nuance: We need more qualified teachers.
   - `ready-to-eat` nuance: The chicken is ready to eat.
   - `coffee-more-than` situation: I like coffee more than my wife.
   - `visiting-relatives` nuance: Visiting relatives can be boring.
7. `b2-syntax-ellipsis-insertion`「省略と挿入を補って構造をつかむ」d24 前提 b2-ellipsis・b2-ellipsis-linked-sentences・b2-parse-insertions-and-apposition／構造分析
   - `while-in` structure: While in Paris, she studied art.（副詞節の主語と be の省略）
   - `if-necessary` composition: 「必要なら日付を変えられます」→ If necessary, we can change the date.（省略された it is を説明）
   - `i-believe` analysis: The new plan, I believe, will save us a lot of money.
   - `than-was` analysis: The new model is lighter than the old one was.
8. `b2-syntax-participle-clause-structure`「分詞構文を節に戻して構造をつかむ」d29 前提 b2-participle-clauses／句・節
   - `participle-is-m` concept: Seeing the police, the man ran away. 分詞構文は M。
   - `born-in-kyoto` application: Born in Kyoto, she knows the city well. を節に戻す。
   - `weather-permitting` analysis: Weather permitting, the event will be held outdoors.
   - `with-eyes-closed` analysis: She was listening to music with her eyes closed.
9. `b2-syntax-long-sentences`「複数の節を含む長い文を分析する」d30 前提 b2-syntax-nested-clauses・b2-syntax-ellipsis-insertion・b2-syntax-dummy-it／構造分析
   - `book-explains-why` structure: The book that my teacher recommended last week explains why people make irrational decisions. の主節の動詞。
   - `although-agreed` analysis: Although the plan that the committee proposed was expensive, most members agreed that it was necessary.
   - `survey-shows` analysis: What the survey shows is that people who sleep less tend to eat more.
   - `combine-town` composition: 3文（町を訪れた・祖父が生まれた・古い橋で有名）を1文に。
   - `subject-repeated` correction: The woman who lives next door, she works at a hospital.
10. `b2-syntax-cleft-or-dummy`「強調構文と仮主語構文を見分ける」d31 前提 b2-cleft・b2-syntax-dummy-it／構造分析
   - `remove-test` concept: It was Ken that broke the window. / It was clear that Ken broke the window.
   - `which-type` analysis: It is in this room that the treaty was signed. / It is likely that the meeting will be cancelled.
   - `who-was-it` analysis: Who was it that called you last night?
   - `surprised-most` composition: 「私が一番驚いたのは、その値段でした」。
11. `b2-syntax-inversion-structure`「倒置された文の主語と動詞を見つける」d33 前提 b2-negative-inversion・b2-inversion-only-and-until／構造分析
   - `place-inversion` example: On the hill stood an old castle.
   - `here-comes` comparison: Here comes the bus. / Here it comes.
   - `so-strong-was` analysis: So strong was the wind that we couldn’t open the door.
   - `not-only-did` analysis: Not only did she finish the report, but she also checked all the data.
   - `among-were` correction: Among the guests was several famous actors.

### 既存事項への前提の追加

文型の知識を後続の教材で確認できるように、次の既存事項に前提を加える。どれも前提側が先に出るため、既存事項どうしの順序は変わらない（自動テストで確認）。

| 既存の事項 | 追加する前提 |
| --- | --- |
| a2-double-objects | a1-syntax-svoo |
| a2-noun-adjective-and-adverb | a1-syntax-sv-svc |
| b1-passive-two-objects | a2-syntax-svoo-rewrite |
| b1-make-let-help | a1-syntax-svoc |
| b1-verb-pattern-meaning | a2-syntax-pattern-meanings |
| b1-relative-object | a2-syntax-phrase-and-clause |
| b1-embedded-questions | a2-syntax-phrase-and-clause |
| b2-noun-clauses | b1-syntax-noun-clauses |
| b2-cleft | b2-syntax-dummy-it |

## 実装結果

### 枚数

追加は43事項・207枚（復習用の別問題53件）。図を付けた新規カードは196枚。既存カードは ID と学習目標を変えずに113枚を改善した（図の追加113枚、うち解説の書き直し30枚）。改善の前後は [既存カードの改善一覧](#既存カードの改善) にまとめた。

| | 事項 | カード | 別問題 |
| --- | ---: | ---: | ---: |
| 拡充前 | 574 | 2,532 | 348 |
| 文型・文構造の追加 | 43 | 207 | 53 |
| 拡充後 | 617 | 2,739 | 401 |

学習内容と CEFR の枚数（実績）。かっこ内は初期計画との差。

| 学習内容 | A1 | A2 | B1 | B2 | 合計 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 品詞・文の構成要素 | 16（+1） | 5 | 0 | 0 | 21 |
| 5文型の理解・識別 | 25 | 11（+1） | 5 | 0 | 41 |
| 自動詞・他動詞・動詞の語法 | 5 | 10 | 10 | 5 | 30 |
| 目的語・補語・修飾語 | 0 | 15 | 10 | 5 | 30 |
| 句・節・準動詞の構造 | 0 | 5 | 22（+2） | 11（+1） | 38 |
| 複雑な英文の構造分析 | 0 | 0 | 15 | 32（+2） | 47 |
| 合計 | 46 | 46 | 62 | 53 | 207 |

問題形式の枚数（実績）。

| 問題形式 | A1 | A2 | B1 | B2 | 合計 | 目安 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 基礎知識・概念理解 | 8 | 5 | 10 | 6 | 29 | 30 |
| 文型・文の要素の識別 | 16 | 7 | 6 | 6 | 35 | 30 |
| 英文の構造分析 | 9 | 9 | 17 | 17 | 52 | 50 |
| 英作文・英文の組み立て | 6 | 9 | 11 | 9 | 35 | 35 |
| 誤文訂正 | 4 | 7 | 7 | 6 | 24 | 25 |
| 文の書き換え・意味の比較 | 3 | 8 | 10 | 3 | 24 | 20 |
| 文脈判断・構造の曖昧性 | 0 | 1 | 1 | 6 | 8 | 10 |

200枚から7枚増えた理由。事項ごとの設計で3枚（B1 の句・節は形容詞節・名詞節・副詞節をそろえて各5枚にしたため+1、B2 の構造分析は構造の曖昧性の6つの型を1枚ずつ扱ったため+2）、改善ループで4枚（A1 の品詞を文中で見分ける応用問題、A2・B1・B2 の英作文）を加えた。識別は A1 で基礎を見せるカードを厚くしたため5枚多い。文脈判断・構造の曖昧性は2枚少ない。B1 で意味の差がはっきりした新しい曖昧文を作ると、既存の b1-parse-modifier-targets や B2 の曖昧文と重なるか、意味の差が小さい文になるため、水増しを避けて加えなかった。

### 主な学習内容

- A1: 品詞（名詞・代名詞・動詞・形容詞、副詞・前置詞・接続詞）と文の要素の区別、修飾語と骨格、5文型それぞれの形と見分け方、O をとる動詞ととらない動詞、否定文・疑問文の要素、文型を選んだ英作文。
- A2: 文型ごとの意味（SVC＝状態・変化、SVOO＝やりとり、SVOC＝O の状態・変化）、O と C の見分け方、補語の形容詞と様態の副詞、SVOO と SVO＋to・for の書き換えと制約（cost は書き換えられない、新しい情報を後ろに置く）、arrive・reach・enter・marry・discuss などの自動詞・他動詞、句と節、自動詞にも他動詞にもなる動詞。
- B1: 受け身での文型の変化、5文型に収まりにくい文と省けない M、形容詞節・名詞節・副詞節、前置詞句の掛かり先、get・find・leave・keep の文型と意味、rise と raise・lie と lay、to 不定詞・-ing 形・過去分詞の働き、使役・知覚の O と C、長い文の骨格。
- B2: 準補語、仮主語・仮目的語、存在構文の主語、consider・regard・remind などの語法、入れ子の節、構造の曖昧性、省略と挿入、分詞構文の構造、複数の節を含む長文、強調構文と仮主語構文の区別、倒置文の主語。

### 代表的な新規カード

| CEFR | カード | 内容 |
| --- | --- | --- |
| A1 | a1-syntax-sentence-elements:same-noun-three-roles | Music is fun. / I love music. / My hobby is music. の music が S・O・C になることから、品詞と文の要素の違いを学ぶ。 |
| A2 | a2-syntax-o-or-c:call-me-a-taxi | Call me a taxi. が SVOO（タクシーを呼んで）と SVOC（私をタクシーと呼んで）に読めることから、O と C の見分け方を使う。 |
| B1 | b1-syntax-adverb-clauses:tell-me-when | Please tell me when the meeting starts. の when 節が名詞節（O）か副詞節（M）かで意味が変わることを、図の2行で比べる。 |
| B2 | b2-syntax-nested-clauses:who-i-thought | The man who I thought he was honest ... の誤りを、挿入の I thought を外して who が節の主語だと確かめて直す。 |

### 既存カードの改善

改善113枚（A1 19・A2 24・B1 32・B2 38）。すべてに図を加え、そのうち30枚（A1 3・A2 10・B1 10・B2 7）は文構造の説明で解説を書き直した。代表例。

| カード | 改善前 | 改善後 |
| --- | --- | --- |
| b1-verb-pattern-meaning:stop | to call は立ち止まったり手を止めたりした目的を表します。calling はやめた行動そのものです。 | calling Mia は stopped の目的語で、やめた行動そのものです。to call Mia は目的語ではなく、立ち止まったり手を止めたりした目的を表す修飾語です。（図: O と M を並べて表示） |
| b2-noun-clauses:whether | 1文目は「出発できるかどうか」が天候に左右されるという意味です。2文目は if で「出発できるなら」と、電話する条件を示しています。 | 1文目の Whether 以下は文の主語になる名詞節で、…。2文目の If 以下は修飾語の副詞節で、… |
| b2-cleft:it | It was のあとに強調したい on Tuesday を置き、that we met を続けます。… | It was と that を外して並べ直すと We met on Tuesday. になります。…（見分け方を追加） |

### 文構造の図

- 裏面の答えの直後に表示する（`src/components/GrammarCardAnswer.tsx`）。表面には出さない。
- 要素ごとに下線の色と、下に「S 主語」「O 間接目的語」のような記号と名称を出す。色だけに頼らない。M は点線、名称だけのまとまりは破線。
- 色は既存の配色（青・緑・灰）に、V の赤と C の紫を加えた。390px 幅の背景に対して、ラベルの文字色のコントラスト比は 5.55〜10.11（ブラウザで計測）。
- 入れ子の節は、まとまりの中に小文字の要素を並べる。長い文は折り返し、横にはみ出さない。
- アプリにダークモードはない。端末をダークモードにしても明るい配色のまま表示され、図も読めることをブラウザで確かめた。

### 学習順序

- 新しい事項は CEFR・難易度・前提の順に、既存の事項の間に入る。前提の欠落・循環・CEFR の逆転は読み込み時に検出する（既存の仕組み）。
- 既存の9事項に文型の事項を前提として加えた（上の表）。既存の事項どうしの順序と既存カードの ID は変わらない（ハッシュで自動テスト）。
- 既存の利用者には、学習記録をそのままにして、追加したカードが新規カードとして出る。新規は教材の順なので、A1・A2 を終えた利用者にも A1 の文型のカード（46枚）から出る。新規4枚／日の既定値では、A1・A2 の追加分（92枚）を終えるまでに約23日かかり、その間は既存の B1 以降の新規カードが出ない。

## 到達目標の網羅性

各目標に対応する事項のカードを、kind で知識確認（concept・structure・example）と応用（それ以外）に分けて数えた。既存の事項も含む。カードがあることを確かめたもので、学習者が身につけたことを示すものではない。

| CEFR | 到達目標 | 事項 | カード | 知識確認 | 応用 | うち作文 | うち訂正 | うち新規 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| A1 | 基本的な品詞 | 2 | 8 | 6 | 2 | 0 | 1 | 8 |
| A1 | S・V・O・C・M | 5 | 27 | 13 | 14 | 4 | 2 | 8 |
| A1 | 5文型の基本構造と意味 | 6 | 30 | 13 | 17 | 6 | 3 | 30 |
| A1 | 短い英文の主要部分の識別 | 5 | 30 | 13 | 17 | 3 | 3 | 15 |
| A1 | 基本的な英文の組み立て | 6 | 31 | 12 | 19 | 8 | 3 | 19 |
| A2 | 自動詞と他動詞 | 3 | 15 | 4 | 11 | 4 | 4 | 15 |
| A2 | 目的語と補語の区別 | 2 | 10 | 1 | 9 | 1 | 1 | 10 |
| A2 | 修飾語と骨格の区別 | 4 | 20 | 6 | 14 | 0 | 3 | 10 |
| A2 | 基本的な動詞の語法 | 6 | 30 | 7 | 23 | 5 | 9 | 15 |
| A2 | 英作文・誤文訂正への活用 | 3 | 16 | 1 | 15 | 5 | 8 | 6 |
| A2 | 書き換えとその制約 | 2 | 8 | 2 | 6 | 1 | 1 | 5 |
| B1 | 句や節の役割 | 5 | 25 | 8 | 17 | 4 | 4 | 25 |
| B1 | 主節と従属節の区別 | 4 | 16 | 5 | 11 | 3 | 2 | 10 |
| B1 | 不定詞・動名詞・分詞を含む構造 | 5 | 18 | 5 | 13 | 2 | 2 | 12 |
| B1 | 関係詞・受動態を含む文の骨格 | 6 | 44 | 6 | 38 | 7 | 9 | 15 |
| B1 | 文構造から動詞の意味・語法を判断 | 5 | 28 | 4 | 24 | 7 | 2 | 15 |
| B1 | 実践的な英作文 | 6 | 28 | 8 | 20 | 6 | 3 | 25 |
| B2 | 複数の節を含む文の分析 | 4 | 19 | 4 | 15 | 2 | 2 | 11 |
| B2 | 複雑な修飾関係 | 5 | 24 | 4 | 20 | 1 | 3 | 11 |
| B2 | 長い文から主節の骨格を抽出 | 4 | 20 | 5 | 15 | 2 | 2 | 10 |
| B2 | 倒置・省略・強調 | 9 | 33 | 12 | 21 | 5 | 4 | 21 |
| B2 | 構造の曖昧性と意味の違い | 3 | 14 | 2 | 12 | 0 | 2 | 6 |
| B2 | 複雑な英文の組み立て | 8 | 37 | 8 | 29 | 7 | 5 | 29 |
| B2 | 文構造の誤りの訂正 | 8 | 39 | 8 | 31 | 5 | 14 | 29 |

対応づけた事項。A1 品詞: a1-syntax-word-classes・a1-syntax-adverb-prep-conj。A2 修飾語と骨格: a2-syntax-word-class-by-role・a2-syntax-phrase-and-clause・a2-parse-subject-and-verb・a2-parse-notices-and-messages。B2 曖昧性: b2-syntax-structural-ambiguity・b2-parse-technical-attachment・b2-noun-modifier-attachment。ほかの目標も同じく、文型の事項と既存の構文解析・誤文訂正の事項を対応づけた。

- すべての目標に応用問題がある。A1 の品詞は応用が2枚と少ないが、A2 の a2-syntax-word-class-by-role（同じ語が役割で品詞を変える）5枚で続けて練習する。
- A2 の修飾語と骨格、B2 の曖昧性には作文の形式がない。骨格に修飾語を足す作文は a2-syntax-build-by-pattern:coffee-every-morning にあり、曖昧性のカードは答えに区別するための書き換えを含む。

## 正確性の確認

- 新規207枚と別問題をすべて通読し、英文・文の要素・解説の主張を確かめた。直した主な点: 「She is happy.＝彼女はうれしそうです」の訳、made-to-wait の別解（問題が make の受け身を指定しているのに keep の文を入れていた）、alone を M とする理由（副詞の働き）、start を「自動詞で」と言い切っていた説明（自動詞としても使える）、easily の訳、置き忘れの文の訳。
- 学校英文法と現代の文法の違いは、カードの中で明示した（put・be の後ろの場所は学校英文法では M だが省けない、5文型は全ての文を分ける規則ではない、There は主語に数えない、regard O as ～ の as 句は C に近い、準補語）。
- 図はすべて、記号を除いた文がカードの英文と一致することを自動テストで確かめた。

## 日本語の読みやすさ（yomiyasu）

新規カードの問題・答え・解説・例文の訳と、書き直した既存の解説30件を、yomiyasu スキルで推敲した。lint の候補170件（読点124、語尾の連続24、否定対比22）を1件ずつ見て、間を作るだけの読点96か所を外した。否定対比は誤解を正す説明なので残し、語尾の連続は1枚が3〜4文で完結する教材の文として残した。検査は lint・diff・最終稿の照合を実行した（見直し候補 170件 → 79件。件数は点数ではない）。改善ループで加えた4枚も lint にかけ、読点1か所を直した。

## テスト

- `npx vitest run`: 21ファイル・175件が成功。追加・変更したテスト: 学習内容と CEFR の枚数、問題形式の配分、図の書式と英文の一致、図の解析と書式の誤り、表面に図の記号を出さない、構文解析のカードに図がある、既存カードの ID と順序のハッシュ、既存の学習記録を変えずに追加カードを新規として出す、答えを表示した後にだけ図を役割の名前つきで出す（画面）。
- `npx tsc -p tsconfig.app.json --noEmit`、`npm run lint`、`npm run build`、`git diff --check` が成功。ビルドの「1600 kB を超えるチャンク」の警告は既存の語彙データ（4.6 MB）と予定計算の worker（6.6 MB）でも出ている。文法データのチャンクは1.96 MB。
- ブラウザ（390×844、端末のライト・ダーク）で、表面に図とラベルがないこと、答えの表示後に入れ子の図が横にはみ出さないこと（`scrollWidth` 390）、見出し付きの図、ラベルのコントラストを確かめた。

## 自己評価

| 評価項目 | 配点 | 改善前 | 改善後 | 根拠 |
| --- | ---: | ---: | ---: | --- |
| 英文法としての正確性 | 20 | 17 | 17 | 全カードを通読し誤りを直した。外部の専門家による確認はしていない。 |
| 初学者への理解しやすさ | 20 | 16 | 16 | 1枚1目標、図に名称つき、yomiyasu で推敲。B2 の解説は3〜4文と長めで、A1 の SVOO の図は「だれに・何を」、A2 以降は「間接目的語・直接目的語」と表記が変わる。 |
| 文型・文構造の網羅性 | 15 | 13 | 14 | 全目標にカードと応用問題がある。改善前は A1 の品詞の応用が1枚だけだった。 |
| 読解・英作文への応用可能性 | 15 | 12 | 13 | 構造分析52枚、英作文35枚、訂正24枚。改善前は英作文が32枚で目安に届かなかった。 |
| 学習順序・依存関係の妥当性 | 10 | 8 | 8 | 循環・欠落・逆転なしを自動で確認。既存の利用者は A1・A2 の追加分を終えるまで B1 以降の新規が止まる。 |
| 練習問題の量と多様性 | 5 | 4 | 4 | 13種類の kind、別問題53件。文脈判断は8枚で目安より少ない。 |
| 文構造の視覚的な理解しやすさ | 5 | 4 | 4 | 色・記号・名称、入れ子、390px で確認。アプリにダークモードがないため、ダークモード用の配色は検証できない。 |
| 既存教材との整合性 | 5 | 4 | 4 | ID と順序は不変。関係節（既存）と形容詞節（新規）の呼び方、There の表記が事項で揺れる。 |
| 間隔反復学習への適性 | 5 | 4 | 4 | 別問題で答えの丸暗記を防ぐ。3文を比べるカードは答えが長く、自己採点が難しいものがある。 |
| 合計 | 100 | 82 | 84 | |

改善ループ（1回）で、評価で見つけた2点を直した。A1 の品詞に文中で品詞を見分ける応用問題（別問題つき）を加え、英作文を3枚（A2 骨格に修飾語を足す、B1 目的の to 不定詞、B2 分詞構文）加えた。

## 残る課題

- 既存の利用者には A1・A2 の追加カードが先に出るため、B1 以降の新規が約23日（新規4枚／日）止まる。レベルの高い利用者向けに出題の順を変える仕組みはない。
- 関係節と形容詞節、There の表記（図で名称を付けるかどうか）、SVOO の目的語の名称が CEFR で揺れる。
- 文脈判断・構造の曖昧性は8枚で、目安の10枚に届いていない。
- アプリにダークモードがなく、ダークモードでの見た目は設計の対象外。
- 正確性は作成者の通読と自動テストによる確認で、英語教育の専門家や学習者による検証はしていない。
