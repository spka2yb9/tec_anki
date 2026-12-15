import type { GrammarTopic } from '../types'
import { practiceCard as card, practiceTopic as topic } from '../practice/builder'

export const syntaxA2: GrammarTopic[] = [
  topic('A2', 'syntax', 'a2-syntax-pattern-meanings', '文型が表す意味：状態・変化・授与・結果', 9,
    ['a1-syntax-five-patterns-practice', 'a2-double-objects'], [
      card('pattern-core-meanings', 'concept', {
        prompt: 'SVC・SVOO・SVOC の3つの文型はそれぞれどんな意味を表すことが多いですか？',
        answer: 'SVC は主語の状態やその変化、SVOO は相手が物を受け取ること、SVOC は目的語がある状態になることや、目的語がそうだと判断することを表します。',
        explanation: '文型は語順の型であると同時に、意味の型でもあります。型が分かると「主語がどうなったか」「だれが何を受け取ったか」の見当がつきます。ただし、文型が同じでも動詞ごとの意味や使い方は同じとは限りません。',
        examples: [
          ['The coffee got cold.', 'コーヒーが冷めてしまいました。'],
          ['Ken lent me his bike.', 'ケンが私に自転車を貸してくれました。'],
          ['The long walk made us hungry.', '長く歩いたので、私たちはお腹がすきました。'],
        ],
        diagram: ['[S The coffee] [V got] [C cold].', '[S Ken] [V lent] [O me] [O his bike].', '[S The long walk] [V made] [O us] [C hungry].'],
      }),
      card('change-verbs', 'example', {
        prompt: '2つの文の dark と red は、主語がどうなったことを表していますか？ 文の要素とあわせて答えてください。',
        front: ['It got dark.', 'The leaves turn red in autumn.'],
        answer: 'どちらも補語（C）で、変化した後の状態を表します。外が暗くなり、葉が赤くなるということです。',
        explanation: 'get・turn・become は「〜になる」という変化を表し、後ろの補語が変化の結果です。The leaves = red の関係は be 動詞の文と同じですが、動詞が状態ではなく変化を伝えます。It got dark. の It は明るさや天気を言うときの主語です。',
        examples: [
          ['It got dark.', '暗くなりました。'],
          ['The leaves turn red in autumn.', '秋には葉が赤くなります。'],
        ],
        diagram: ['[S It] [V got] [C dark].', '[S The leaves] [V turn] [C red] [M in autumn].'],
      }),
      card('painted-white', 'example', {
        prompt: 'She painted the wall white. の white は、どの語の状態を表していますか？ 塗る前と後で何が変わったかも答えてください。',
        front: ['She painted the wall white.'],
        answer: 'white は目的語 the wall の状態を表す補語（C）です。塗った結果、壁が白くなりました。',
        explanation: 'SVOC の C は、動作の結果として目的語がどうなったかを表すことがあります。塗った後に the wall = white（壁は白い）の関係が成り立ちます。white は彼女の様子ではありません。',
        examples: [
          ['She painted the wall white.', '彼女は壁を白く塗りました。'],
          ['He cut his hair short.', '彼は髪を短く切りました。'],
        ],
        diagram: ['[S She] [V painted] [O the wall] [C white].', '[S He] [V cut] [O his hair] [C short].'],
      }),
      card('found-easy', 'analysis', {
        prompt: 'I found the test easy. の文型を答えてください。また、found がここで「見つけた」ではなく「思った」の意味になる理由も説明してください。',
        front: ['I found the test easy.'],
        answer: 'SVOC です。found の後ろに目的語 the test と補語 easy が並び、「テストは簡単だ」と感じた、という判断を表します。',
        explanation: 'I found the test. だけなら「テストを見つけた」ですが、the test = easy の関係が続くと、find は「O が C だと分かる・感じる」という意味になります。実際に受けてみて簡単だと感じた、ということです。',
        examples: [
          ['I found the test easy.', 'そのテストは簡単だと思いました。'],
          ['She found the movie boring.', '彼女はその映画を退屈だと感じました。'],
        ],
        diagram: ['[S I] [V found] [O the test] [C easy].'],
      }, {
        prompt: 'We found the new teacher very kind. の文型を答え、found の意味を説明してください。',
        front: ['We found the new teacher very kind.'],
        answer: 'SVOC です。目的語 the new teacher と補語 very kind の間に「先生はとても親切だ」という関係があり、「新しい先生はとても親切だと分かった」という意味です。',
        explanation: 'find の後ろに O と C が並ぶと、実際に接してみて O が C だと分かった・感じた、という判断を表します。先生を「見つけた」という意味ではありません。',
        examples: [
          ['We found the new teacher very kind.', '新しい先生はとても親切だと分かりました。'],
        ],
        diagram: ['[S We] [V found] [O the new teacher] [C very kind].'],
      }),
      card('stays-or-keep', 'comparison', {
        prompt: '2つの文はどちらも「店が10時まで開いている」ことを伝えます。文型の違いと、伝わる内容の違いを答えてください。',
        front: ['The shop stays open until ten.', 'They keep the shop open until ten.'],
        answer: '1つ目は SVC で、店の状態だけを伝えます。2つ目は SVOC で、店の人たちが店を開けたままにしている、という人の働きかけを伝えます。',
        explanation: 'stay＋C は主語が C の状態のままでいること、keep＋O＋C は主語が O を C の状態にしておくことです。open はどちらも動詞ではなく、「開いている」という状態を表す補語（C）です。',
        examples: [
          ['The shop stays open until ten.', 'その店は10時まで開いています。'],
          ['They keep the shop open until ten.', '店の人たちは10時まで店を開けています。'],
        ],
        diagram: ['[S The shop] [V stays] [C open] [M until ten].', '[S They] [V keep] [O the shop] [C open] [M until ten].'],
      }),
    ]),
  topic('A2', 'syntax', 'a2-syntax-o-or-c', '目的語か補語かを見分ける', 9,
    ['a2-syntax-pattern-meanings'], [
      card('equal-test', 'concept', {
        prompt: '動詞の後ろの語が補語（C）か目的語（O）かは、どうやって確かめますか？ SVC と SVOC の場合に分けて答えてください。',
        answer: 'SVC では「S is C」、SVOC では「O is C」と be 動詞でつないで意味が通れば、その語は補語です。つないでも意味が通らない名詞は目的語です。',
        explanation: 'The road got wet. と The rain made the road wet. は、どちらも The road is wet. が成り立つので wet は C です。He gave the dog some water. は The dog is some water. と言えないので、2つの名詞はどちらも O です。',
        examples: [
          ['The road got wet.', '道がぬれました。'],
          ['The rain made the road wet.', '雨で道がぬれました。'],
          ['He gave the dog some water.', '彼は犬に水をあげました。'],
        ],
        diagram: ['[S The road] [V got] [C wet].', '[S The rain] [V made] [O the road] [C wet].', '[S He] [V gave] [O the dog] [O some water].'],
      }),
      card('became-or-met', 'comparison', {
        prompt: 'She became a nurse. と She met a nurse. の a nurse は、それぞれ文の要素の何ですか？ 見分けた手がかりも答えてください。',
        front: ['She became a nurse.', 'She met a nurse.'],
        answer: 'became の後ろは補語（C）、met の後ろは目的語（O）です。She is a nurse. の関係が成り立つかどうかで見分けます。',
        explanation: 'became は「〜になった」で、彼女自身が看護師になったので She = a nurse です。met は「会った」で、彼女と看護師は別の人です。どちらも一般動詞で、名詞の位置も同じなので、形ではなく動詞の意味と「=」の関係で判断します。',
        examples: [
          ['She became a nurse.', '彼女は看護師になりました。'],
          ['She met a nurse.', '彼女は看護師に会いました。'],
        ],
        diagram: ['[S She] [V became] [C a nurse].', '[S She] [V met] [O a nurse].'],
      }),
      card('dress-or-captain', 'analysis', {
        prompt: '2つの文はどちらも made her の後ろに名詞があります。それぞれの文型と意味を答えてください。',
        front: ['They made her a dress.', 'They made her captain.'],
        answer: '1つ目は SVOO で「彼女にドレスを作ってあげた」、2つ目は SVOC で「彼女をキャプテンにした」という意味です。',
        explanation: 'She is a dress. とは言えないので、a dress は2つ目の目的語（O）で、her は作った物を受け取る相手です。She is captain. は成り立つので、captain は her を説明する補語（C）です。役職を表す補語には a を付けないことがよくあります。',
        examples: [
          ['They made her a dress.', '彼らは彼女にドレスを作ってあげました。'],
          ['They made her captain.', '彼らは彼女をキャプテンにしました。'],
        ],
        diagram: ['[S They] [V made] [O her] [O a dress].', '[S They] [V made] [O her] [C captain].'],
      }, {
        prompt: '2つの文はどちらも found me の後ろに語が続きます。それぞれの文型と意味を答えてください。',
        front: ['Grandma found me a seat.', 'Grandma found me asleep on the sofa.'],
        answer: '1つ目は SVOO で「祖母が私に席を見つけてくれた」、2つ目は SVOC で「祖母は私がソファで眠っているのを見つけた」という意味です。',
        explanation: 'I am a seat. は成り立たないので、a seat は2つ目の目的語（O）です。I am asleep. は成り立つので、asleep は me の状態を表す補語（C）です。on the sofa は場所を表す修飾語（M）です。',
        examples: [
          ['Grandma found me a seat.', '祖母が私に席を見つけてくれました。'],
          ['Grandma found me asleep on the sofa.', '祖母は私がソファで眠っているのを見つけました。'],
        ],
        diagram: ['[S Grandma] [V found] [O me] [O a seat].', '[S Grandma] [V found] [O me] [C asleep] [M on the sofa].'],
      }),
      card('empty-box', 'analysis', {
        prompt: '2つの文の empty はどちらも箱の様子を表しています。文の要素としての違いと、意味の違いを答えてください。',
        front: ['I found the box empty.', 'I found an empty box.'],
        answer: '1つ目の empty は補語（C）で、「箱が空だと分かった」という意味です。2つ目の empty は目的語 an empty box の一部で、「空の箱を見つけた」という意味です。',
        explanation: '名詞の後ろに離れて置かれた empty は、the box = empty の関係を表す補語です。名詞の前の empty は名詞のまとまりの中でどんな箱かを示すだけです。1つ目は開けてみたら空だった場面、2つ目は空の箱が見つかった場面です。',
        examples: [
          ['I found the box empty.', 'その箱は空っぽだと分かりました。'],
          ['I found an empty box.', '空の箱を見つけました。'],
        ],
        diagram: ['[S I] [V found] [O the box] [C empty].', '[S I] [V found] [O an empty box].'],
      }),
      card('call-me-a-taxi', 'situation', {
        prompt: 'ホテルでの会話です。係の人は冗談で答えています。客の文の2通りの読み方を、文型を使って説明してください。',
        front: ['Guest: Call me a taxi, please.', 'Staff: OK. You’re a taxi.'],
        answer: '客は SVOO のつもりで「私にタクシーを呼んで」と頼みました。係の人はわざと SVOC と読み、「私をタクシーと呼んで」と受け取りました。',
        explanation: 'SVOO なら me と a taxi は別のもので、I am a taxi. は成り立ちません。SVOC なら me = a taxi です。同じ語順でも、O と C の関係しだいで意味が変わります。ふつうは場面から SVOO と分かりますが、Please call a taxi for me. と言えば誤解は起きません。',
        examples: [
          ['Call me a taxi, please.', 'タクシーを呼んでください。'],
          ['Please call a taxi for me.', '私にタクシーを呼んでください。'],
        ],
        diagram: ['解釈1（SVOO）：[V Call] [O me] [O a taxi], please.', '解釈2（SVOC）：[V Call] [O me] [C a taxi], please.'],
      }),
    ]),
  topic('A2', 'syntax', 'a2-syntax-adjective-or-adverb-complement', '補語の形容詞と、動作を説明する副詞', 9,
    ['a2-noun-adjective-and-adverb', 'a1-syntax-sv-svc'], [
      card('angry-or-angrily', 'comparison', {
        prompt: '2つの文の angry と angrily はそれぞれ何を説明していますか？ 文の要素とあわせて答えてください。',
        front: ['She looked angry.', 'She looked at me angrily.'],
        answer: 'angry は主語 She の様子を表す補語（C）で、「怒っているように見えた」という意味です。angrily は looked at という動作の仕方を表す修飾語（M）で、「怒った顔で私を見た」という意味です。',
        explanation: 'look の後ろに形容詞を置くと「〜に見える」という SVC になり、She = angry の関係です。look at は「〜を見る」で、副詞の angrily は見る動作がどんなふうだったかを付け足します。同じ look でも、後ろの形で文型と意味が変わります。',
        examples: [
          ['She looked angry.', '彼女は怒っているようでした。'],
          ['She looked at me angrily.', '彼女は怒った顔で私を見ました。'],
        ],
        diagram: ['[S She] [V looked] [C angry].', '[S She] [V looked at] [O me] [M angrily].'],
      }),
      card('look-beautiful', 'correction', {
        prompt: '友達に「今日はきれいだね」と言いたい英文です。誤りを見つけて直してください。',
        front: ['You look beautifully today.'],
        answer: 'You look beautiful today.',
        explanation: 'この look は「〜に見える」で、後ろには主語 You の様子を表す補語（C）が来ます。補語になるのは形容詞の beautiful で、副詞の beautifully ではありません。「きれいに見える」の「きれいに」につられて -ly を付けやすい誤りです。',
        examples: [
          ['You look beautiful today.', '今日はきれいですね。'],
          ['She sings beautifully.', '彼女は美しい声で歌います。'],
        ],
        diagram: ['[S You] [V look] [C beautiful] [M today].'],
      }, {
        prompt: '「この毛布はさわると柔らかい」と言いたい英文です。誤りを見つけて直してください。',
        front: ['This blanket feels softly.'],
        answer: 'This blanket feels soft.',
        explanation: 'この feel は「さわると〜な感じがする」で、主語 This blanket の様子を補語（C）で表します。補語には形容詞の soft を使います。softly は動作の仕方を説明する副詞なので、ここには置けません。',
        examples: [
          ['This blanket feels soft.', 'この毛布は柔らかい手ざわりです。'],
          ['She spoke softly.', '彼女は穏やかな声で話しました。'],
        ],
        diagram: ['[S This blanket] [V feels] [C soft].'],
      }),
      card('feel-two-ways', 'analysis', {
        prompt: '2つの文の felt の後ろを見て、それぞれの文型と felt の意味を答えてください。',
        front: ['He felt sad.', 'He felt his son’s forehead.'],
        answer: '1つ目は SVC で「悲しい気持ちになった」、sad は He の気持ちを表す補語（C）です。2つ目は SVO で「息子の額にさわってみた」、his son’s forehead は目的語（O）です。',
        explanation: 'feel の後ろに形容詞が来れば、主語の状態を表す SVC です。名詞が来て He と別のものなら、さわる対象を表す SVO です。同じ動詞でも、後ろの要素によって文型と意味が決まります。',
        examples: [
          ['He felt sad.', '彼は悲しい気持ちになりました。'],
          ['He felt his son’s forehead.', '彼は息子の額にさわってみました。'],
        ],
        diagram: ['[S He] [V felt] [C sad].', '[S He] [V felt] [O his son’s forehead].'],
      }, {
        prompt: '2つの文の smelled の後ろを見て、それぞれの文型と smelled の意味を答えてください。',
        front: ['The kitchen smelled nice.', 'The dog smelled my bag.'],
        answer: '1つ目は SVC で「台所はいいにおいがした」、nice は The kitchen の様子を表す補語（C）です。2つ目は SVO で「犬が私のかばんのにおいをかいだ」、my bag は目的語（O）です。',
        explanation: 'smell の後ろに形容詞が来れば「〜なにおいがする」という主語の様子です。名詞が来て主語と別のものなら、においをかぐ対象です。The kitchen = nice は成り立ちますが、The dog = my bag は成り立ちません。',
        examples: [
          ['The kitchen smelled nice.', '台所はいいにおいがしました。'],
          ['The dog smelled my bag.', '犬が私のかばんのにおいをかぎました。'],
        ],
        diagram: ['[S The kitchen] [V smelled] [C nice].', '[S The dog] [V smelled] [O my bag].'],
      }),
      card('easy-or-easily', 'analysis', {
        prompt: '2つの文の easy と easily はそれぞれ何を説明していますか？ 文の要素とあわせて答えてください。',
        front: ['The test was easy.', 'I passed the test easily.'],
        answer: 'easy は主語 The test の様子を表す補語（C）です。easily は passed という動作の仕方を表す修飾語（M）で、「楽に合格した」という意味です。',
        explanation: '補語の easy を取ると The test was. となり、文が成り立ちません。修飾語の easily は取っても I passed the test. が文として成り立ちます。省いたときに文が成り立つかどうかも、補語と修飾語を見分ける手がかりです。',
        examples: [
          ['The test was easy.', 'テストは簡単でした。'],
          ['I passed the test easily.', '私は楽にテストに合格しました。'],
        ],
        diagram: ['[S The test] [V was] [C easy].', '[S I] [V passed] [O the test] [M easily].'],
      }),
      card('stay-quiet', 'translation', {
        prompt: '「授業中は静かにしていてください」を英語にしてください。stay を使ってください。',
        answer: 'Please stay quiet in class.',
        explanation: 'stay は「〜のままでいる」で、後ろに主語の状態を表す補語（C）を置きます。補語には形容詞の quiet を使い、副詞の quietly にはしません。日本語の「静かに」につられないようにします。',
        examples: [
          ['Please stay quiet in class.', '授業中は静かにしていてください。'],
          ['Please keep quiet in the library.', '図書館では静かにしていてください。'],
        ],
        alternatives: ['Please stay quiet during class.', 'Please stay quiet during the lesson.'],
        diagram: ['Please [V stay] [C quiet] [M in class].'],
      }),
    ]),
  topic('A2', 'syntax', 'a2-syntax-svoo-rewrite', 'SVOO と SVO＋to・for の書き換え', 10,
    ['a2-verb-recipient-benefit', 'a2-syntax-o-or-c'], [
      card('indirect-direct', 'concept', {
        prompt: 'SVOO の2つの目的語には、それぞれ名前があります。何と呼びますか？ また、物を先に言うと相手はどう示しますか？',
        answer: '相手（〜に）を間接目的語、物（〜を）を直接目的語と呼びます。直接目的語を先に置くと、相手は to か for を付けて後ろに置きます。',
        explanation: 'She sent her aunt a letter. では her aunt が間接目的語、a letter が直接目的語です。She sent a letter to her aunt. にすると、学校英文法では to her aunt を修飾語（M）と考え、文型は SVO になります。',
        examples: [
          ['She sent her aunt a letter.', '彼女はおばに手紙を送りました。'],
          ['She sent a letter to her aunt.', '彼女は手紙をおばに送りました。'],
        ],
        diagram: ['[S She] [V sent] [O:間接目的語 her aunt] [O:直接目的語 a letter].', '[S She] [V sent] [O a letter] [M to her aunt].'],
      }),
      card('why-to-or-for', 'comparison', {
        prompt: '物を先に言うとき、相手の前に to を置く動詞と for を置く動詞があります。2つの文で to と for に分かれる理由を答えてください。',
        front: ['Ken lent his bike to Mia.', 'Ken bought a bike for Mia.'],
        answer: 'lend（貸す）は相手がいないと成り立たない動作なので、物が届く先を to で示します。buy（買う）は自分のためにもできる動作なので、だれのためにしたかを for で示します。',
        explanation: '貸す・渡す・送る・見せるは相手に物が届くことが前提なので、give・send・show も to をとります。買う・作る・料理する・探すは一人でもできる動作で、相手は「〜のために」に当たるので、make・cook・find も for をとります。',
        examples: [
          ['Ken lent his bike to Mia.', 'ケンは自転車をミアに貸しました。'],
          ['Ken bought a bike for Mia.', 'ケンはミアのために自転車を買いました。'],
        ],
      }),
      card('cooked-for-us', 'application', {
        prompt: 'Dad cooked us dinner. を、直接目的語 dinner を先に置く文に書き換えてください。',
        front: ['Dad cooked us dinner.'],
        answer: 'Dad cooked dinner for us.',
        explanation: '料理は相手がいなくてもできる動作で、us は「私たちのために」に当たるので for を使います。前置詞の後ろでも us の形は変わりません。',
        examples: [
          ['Dad cooked us dinner.', '父が私たちに夕食を作ってくれました。'],
          ['Dad cooked dinner for us.', '父が私たちのために夕食を作ってくれました。'],
        ],
        diagram: ['[S Dad] [V cooked] [O:間接目的語 us] [O:直接目的語 dinner].', '[S Dad] [V cooked] [O dinner] [M for us].'],
      }, {
        prompt: 'My aunt showed us her new house. を、直接目的語を先に置く文に書き換えてください。',
        front: ['My aunt showed us her new house.'],
        answer: 'My aunt showed her new house to us.',
        explanation: 'show（見せる）は見る相手がいないと成り立たない動作なので、相手を to で示します。直接目的語は her new house で、そのまとまりを動詞のすぐ後ろに移します。',
        examples: [
          ['My aunt showed us her new house.', 'おばが私たちに新しい家を見せてくれました。'],
          ['My aunt showed her new house to us.', 'おばが新しい家を私たちに見せてくれました。'],
        ],
        diagram: ['[S My aunt] [V showed] [O her new house] [M to us].'],
      }),
      card('cost-no-rewrite', 'judgment', {
        prompt: '「この自転車は2万円かかった」と伝えたい文です。正しいですか？ 誤りがあれば直してください。',
        front: ['This bike cost 20,000 yen to me.'],
        answer: '誤りです。This bike cost me 20,000 yen. とします。cost は to や for を使う形に書き換えられません。',
        explanation: 'cost は「（人に）お金がかかる」という意味で、cost me 20,000 yen の SVOO で使います。me は物を受け取る相手ではないので、to me や for me で後ろに回せません。すべての SVOO が to・for の文に書き換えられるわけではありません。',
        examples: [
          ['This bike cost me 20,000 yen.', 'この自転車は2万円かかりました。'],
          ['This bike cost 20,000 yen.', 'この自転車は2万円でした。'],
        ],
        diagram: ['[S This bike] [V cost] [O me] [O 20,000 yen].'],
      }),
      card('new-information-last', 'comparison', {
        prompt: '2つの質問に give を使って答えます。SVOO と SVO＋to のどちらの語順が自然ですか？ それぞれ答えの文で示してください。',
        front: ['Q1: What did you give Mia?', 'Q2: Who did you give the book to?'],
        answer: 'Q1 には I gave her a book. と、聞かれた物を最後に置きます。Q2 には I gave it to Mia. と、聞かれた相手を最後に置きます。英語では新しい情報を文の後ろに置くのが自然です。',
        explanation: 'Q1 では Mia はもう話に出ているので her で短く言い、新しい情報の a book を後ろに置きます。Q2 では本が話題なので it にし、新しい情報の Mia を to の後ろに置きます。どちらの語順も文法的には正しく、選ぶ基準は情報が新しいかどうかです。',
        examples: [
          ['I gave her a book.', '彼女には本をあげました。'],
          ['I gave it to Mia.', 'それはミアにあげました。'],
        ],
        diagram: ['[S I] [V gave] [O:間接目的語 her] [O:直接目的語 a book].', '[S I] [V gave] [O it] [M to Mia].'],
      }),
    ]),
  topic('A2', 'syntax', 'a2-syntax-transitive-verbs', '前置詞を付けない他動詞', 10,
    ['a1-syntax-verbs-and-objects', 'a2-verb-look-and-listen'], [
      card('arrive-or-reach', 'comparison', {
        prompt: '2つの文はどちらも「電車が京都駅に着いた」という意味です。Kyoto Station の前に at がある文とない文があるのはなぜですか？',
        front: ['The train arrived at Kyoto Station.', 'The train reached Kyoto Station.'],
        answer: 'arrive は目的語をとらない自動詞なので、着いた場所を at で示します。reach は目的語をとる他動詞なので、場所を目的語（O）として直接置きます。',
        explanation: 'arrive の文の骨格は The train arrived. で、学校英文法では at Kyoto Station を修飾語（M）と考えます。ただし着いた場所を伝えるには省けません。reach は SVO で、The train reached. だけでは文が成り立ちません。意味が近くても、目的語をとるかどうかは動詞ごとに違います。',
        examples: [
          ['The train arrived at Kyoto Station.', '電車は京都駅に到着しました。'],
          ['The train reached Kyoto Station.', '電車は京都駅に着きました。'],
        ],
        diagram: ['[S The train] [V arrived] [M at Kyoto Station].', '[S The train] [V reached] [O Kyoto Station].'],
      }),
      card('enter-room', 'correction', {
        prompt: '会議の受付で「静かに部屋に入ってください」と伝えたい英文です。誤りを見つけて直してください。',
        front: ['Please enter into the room quietly.'],
        answer: 'Please enter the room quietly.',
        explanation: '「部屋に入る」の enter は他動詞で、入る場所を目的語（O）として直接置きます。日本語の「〜に」や go into の形につられて into を入れやすい誤りです。come を使うなら Please come into the room quietly. と into が要ります。',
        examples: [
          ['Please enter the room quietly.', '静かに部屋に入ってください。'],
          ['Please come into the room quietly.', '静かに部屋に入ってきてください。'],
        ],
        diagram: ['Please [V enter] [O the room] [M quietly].'],
      }, {
        prompt: '「昨日その会議に出席しました」と言いたい英文です。誤りを見つけて直してください。',
        front: ['I attended to the meeting yesterday.'],
        answer: 'I attended the meeting yesterday.',
        explanation: '「〜に出席する」の attend は他動詞で、会議を目的語（O）として直接置きます。日本語の「〜に」につられて to を入れやすい誤りです。attend to は「〜に対応する・〜の世話をする」という別の意味になります。',
        examples: [
          ['I attended the meeting yesterday.', '昨日その会議に出席しました。'],
        ],
        diagram: ['[S I] [V attended] [O the meeting] [M yesterday].'],
      }),
      card('marry-pilot', 'correction', {
        prompt: '「彼女は昨年パイロットと結婚しました」と言いたい英文です。誤りを見つけて直してください。',
        front: ['She married with a pilot last year.'],
        answer: 'She married a pilot last year.',
        explanation: 'marry は「〜と結婚する」という他動詞で、相手を目的語（O）として直接置きます。日本語の「〜と」につられて with を入れやすい誤りです。get married を使うなら、She got married to a pilot last year. と相手を to で示します。',
        examples: [
          ['She married a pilot last year.', '彼女は昨年パイロットと結婚しました。'],
          ['She got married to a pilot last year.', '彼女は昨年パイロットと結婚しました。'],
        ],
        alternatives: ['She got married to a pilot last year.'],
        diagram: ['[S She] [V married] [O a pilot] [M last year].'],
      }),
      card('answer-or-reply', 'translation', {
        prompt: '「質問に答えてください」と「メールに返信してください」を英語にしてください。answer と reply を1回ずつ使ってください。',
        answer: 'Please answer the question. / Please reply to the email.',
        explanation: 'answer は他動詞なので、答える対象を目的語（O）として直接置きます。reply は自動詞なので、返事をする相手やメールを to で示します。どちらも日本語では「〜に」ですが、前置詞が要るかどうかは動詞ごとに違います。',
        examples: [
          ['Please answer the question.', '質問に答えてください。'],
          ['Please reply to the email.', 'メールに返信してください。'],
        ],
        diagram: ['Please [V answer] [O the question].', 'Please [V reply] [M to the email].'],
      }),
      card('join-club', 'composition', {
        prompt: '「私はテニス部に入りました」を英語にしてください。',
        answer: 'I joined the tennis club.',
        explanation: 'join は「〜に加わる」という他動詞で、入る団体を目的語（O）として直接置きます。日本語の「〜に入る」につられて join to や enter into にしないようにします。',
        examples: [
          ['I joined the tennis club.', '私はテニス部に入りました。'],
          ['Can I join you?', 'ご一緒してもいいですか？'],
        ],
        alternatives: ['I joined the tennis team.', 'I became a member of the tennis club.'],
        diagram: ['[S I] [V joined] [O the tennis club].'],
      }),
    ]),
  topic('A2', 'syntax', 'a2-syntax-word-class-by-role', '品詞は文の中の働きで決まる', 14,
    ['a1-syntax-adverb-prep-conj', 'a2-adverbs', 'a2-infinitive', 'a2-gerund'], [
      card('early-two-classes', 'structure', {
        prompt: '2つの文の early はそれぞれ形容詞と副詞のどちらですか？ 何を説明しているかとあわせて答えてください。',
        front: ['I took an early train.', 'I get up early.'],
        answer: '1つ目の early は名詞 train を説明する形容詞で、「朝早い電車」です。2つ目の early は get up という動作の時を説明する副詞で、「早く起きる」です。',
        explanation: 'early は同じ形のまま形容詞にも副詞にもなります。品詞は単語の形ではなく、文の中で何を説明しているかで決まります。名詞を説明していれば形容詞、動詞を説明していれば副詞です。',
        examples: [
          ['I took an early train.', '私は朝早い電車に乗りました。'],
          ['I get up early.', '私は早起きです。'],
        ],
        diagram: ['[S I] [V took] [O an early train].', '[S I] [V get up] [M early].'],
      }),
      card('friendly-adjective', 'correction', {
        prompt: '「彼は私に親しげに話しかけてくれました」と言いたい英文です。品詞の誤りを直してください。',
        front: ['He talked to me friendly.'],
        answer: 'He talked to me in a friendly way.',
        explanation: 'friendly は -ly で終わりますが形容詞で、a friendly dog のように名詞を説明します。話し方という動作を説明するには、in a friendly way という前置詞のまとまりにします。lovely・lonely も -ly で終わる形容詞です。',
        examples: [
          ['He talked to me in a friendly way.', '彼は私に親しげに話しかけてくれました。'],
          ['He is very friendly.', '彼はとても人なつこいです。'],
        ],
        diagram: ['[S He] [V talked] [M to me] [M in a friendly way].'],
      }),
      card('to-two-roles', 'structure', {
        prompt: '2つの文の to は働きが違います。それぞれの to の後ろに何が来ているかと、to の種類を答えてください。',
        front: ['We walked to the beach.', 'We wanted to swim.'],
        answer: '1つ目の to は前置詞で、後ろに名詞 the beach が来て行き先を表します。2つ目の to は不定詞の to で、後ろに動詞の原形 swim が来て「泳ぐこと」を表します。',
        explanation: '同じ to でも、後ろに名詞が来れば前置詞、動詞の原形が来れば不定詞です。文の要素で見ると、to the beach は行き先を表す修飾語（M）、to swim は wanted の目的語（O）です。',
        examples: [
          ['We walked to the beach.', '私たちは浜辺まで歩きました。'],
          ['We wanted to swim.', '私たちは泳ぎたいと思いました。'],
        ],
        diagram: ['[S We] [V walked] [M to the beach].', '[S We] [V wanted] [O to swim].'],
      }),
      card('ing-two-roles', 'comparison', {
        prompt: '2つの文はどちらも is cooking と並んでいます。cooking の働きの違いを、文の要素を使って答えてください。',
        front: ['My brother is cooking.', 'My hobby is cooking.'],
        answer: '1つ目の is cooking は「料理している」という進行形で、まとめて動詞（V）です。2つ目の cooking は「料理すること」という動名詞で、My hobby を説明する補語（C）です。',
        explanation: '見た目が同じでも、主語との関係で見分けます。My hobby = cooking（趣味は料理）は成り立ちますが、兄は料理そのものではなく、今料理をしている人です。動名詞は名詞の働きをするので、補語や目的語になれます。',
        examples: [
          ['My brother is cooking.', '兄は料理をしています。'],
          ['My hobby is cooking.', '私の趣味は料理です。'],
        ],
        diagram: ['[S My brother] [V is cooking].', '[S My hobby] [V is] [C cooking].'],
      }),
      card('hard-two-roles', 'analysis', {
        prompt: '2つの hard はそれぞれ形容詞と副詞のどちらですか？ 文の要素とあわせて答えてください。',
        front: ['The job was hard, but she worked hard.'],
        answer: '1つ目の hard は形容詞で、The job の様子を表す補語（C）です。2つ目の hard は副詞で、worked という動作の仕方を表す修飾語（M）です。',
        explanation: 'hard は -ly を付けずに副詞としても使います。be 動詞の後ろで主語を説明していれば形容詞の補語、一般動詞の後ろで「一生懸命に」と動作を説明していれば副詞です。hardly にすると「ほとんど〜ない」という別の語になります。',
        examples: [
          ['The job was hard, but she worked hard.', '仕事はきつかったけれど、彼女は一生懸命働きました。'],
        ],
        diagram: ['[S The job] [V was] [C hard], but [S she] [V worked] [M hard].'],
      }, {
        prompt: '2つの fast はそれぞれ形容詞と副詞のどちらですか？ 何を説明しているかとあわせて答えてください。',
        front: ['It was a fast train, so we got there fast.'],
        answer: '1つ目の fast は形容詞で、名詞 train を説明します。a fast train 全体が補語（C）です。2つ目の fast は副詞で、got there（着いた）という動作を「早く」と説明する修飾語（M）です。',
        explanation: 'fast は形容詞と副詞が同じ形です。名詞の前にあれば名詞を説明する形容詞、動詞の後ろで「速く」と動作を説明していれば副詞です。名詞の前の形容詞はその名詞のまとまりの一部として扱います。',
        examples: [
          ['It was a fast train, so we got there fast.', '速い電車だったので、早く着きました。'],
        ],
        diagram: ['[S It] [V was] [C a fast train], so [S we] [V got] [M there] [M fast].'],
      }),
    ]),
  topic('A2', 'syntax', 'a2-syntax-build-by-pattern', '文型を選んで英文を組み立てる', 19,
    ['a2-syntax-o-or-c', 'a2-syntax-adjective-or-adverb-complement', 'a2-verb-say-and-tell'], [
      card('choose-pattern', 'concept', {
        prompt: '日本語から英文を作るとき、「〜を…にする」と「〜に…を（あげる・見せる）」は、それぞれどの文型で組み立てるとよいですか？',
        answer: '「〜を…にする・…にしておく」は SVOC（make・keep＋O＋C）、「〜に…を」は SVOO（give・show・tell＋相手＋物）で組み立てます。',
        explanation: 'まず「だれが・何が」に当たる S を決め、次に動詞の後ろの関係を考えます。「O が C の状態になる」なら SVOC、「相手が物を受け取る」なら SVOO です。日本語の「を」「に」だけで決めず、O = C が成り立つかを確かめます。',
        examples: [
          ['The hot sun made us thirsty.', '強い日差しで、私たちはのどが渇きました。'],
          ['Could you show me the menu?', 'メニューを見せていただけますか？'],
        ],
        diagram: ['[S The hot sun] [V made] [O us] [C thirsty].', '[V Could] [S you] [V show] [O me] [O the menu]?'],
      }),
      card('news-made-sad', 'composition', {
        prompt: '「その知らせを聞いて、私は悲しくなりました」を英語にしてください。',
        answer: 'The news made me sad.',
        explanation: '「知らせが私を悲しい状態にした」と考えると、SVOC の make＋O＋C で短く言えます。自分を主語にするなら、I felt sad when I heard the news. のように SVC と when の節で組み立てます。どちらの sad も私の状態を表す補語（C）です。',
        examples: [
          ['The news made me sad.', 'その知らせを聞いて、私は悲しくなりました。'],
          ['I felt sad when I heard the news.', 'その知らせを聞いたとき、私は悲しくなりました。'],
        ],
        alternatives: ['I felt sad when I heard the news.', 'I was sad when I heard the news.', 'Hearing the news made me sad.'],
        diagram: ['[S The news] [V made] [O me] [C sad].', '[S I] [V felt] [C sad] [M:従属節 when I heard the news].'],
      }),
      card('tell-the-way', 'composition', {
        prompt: '「駅員さんが美術館への行き方を教えてくれました」を英語にしてください。',
        answer: 'A station worker told me the way to the museum.',
        explanation: '「相手に情報を伝える」なので、tell＋相手＋伝える内容の SVOO で組み立てます。道順はその場で伝える情報なので teach は使いません。the way to the museum 全体が2つ目の目的語（O）です。',
        examples: [
          ['A station worker told me the way to the museum.', '駅員さんが美術館への行き方を教えてくれました。'],
          ['Our teacher taught us a new song.', '先生が私たちに新しい歌を教えてくれました。'],
        ],
        alternatives: ['A man at the station told me the way to the museum.', 'A station worker showed me the way to the museum.'],
        diagram: ['[S A station worker] [V told] [O me] [O the way to the museum].'],
      }),
      card('keep-warm', 'composition', {
        prompt: '「赤ちゃんが寝ているので、部屋を暖かくしておいてください」を英語にしてください。',
        answer: 'Please keep the room warm because the baby is sleeping.',
        explanation: '「O を C の状態にしておく」は keep＋O＋C の SVOC で表します。warm は the room の状態を表す補語（C）なので、副詞の warmly にはしません。理由は because の節で後ろに付け足します。',
        examples: [
          ['Please keep the room warm because the baby is sleeping.', '赤ちゃんが寝ているので、部屋を暖かくしておいてください。'],
          ['Keep your hands clean.', '手を清潔にしておきましょう。'],
        ],
        alternatives: ['The baby is sleeping, so please keep the room warm.', 'Could you keep the room warm? The baby is sleeping.'],
        diagram: ['Please [V keep] [O the room] [C warm] [M:従属節 because the baby is sleeping].'],
      }),
      card('room-feels-cold', 'composition', {
        prompt: '「この部屋は少し寒く感じます」を英語にしてください。この部屋を主語にしてください。',
        answer: 'This room feels a little cold.',
        explanation: '部屋を主語にし、feel＋形容詞の SVC で「〜な感じがする」と組み立てます。a little cold は This room の状態を表す補語（C）です。I feel cold. と自分を主語にすると、寒さを感じているのは自分の体になります。',
        examples: [
          ['This room feels a little cold.', 'この部屋は少し寒く感じます。'],
          ['I feel a little cold.', '私は少し寒いです。'],
        ],
        alternatives: ['This room feels a bit cold.', 'This room feels kind of cold.'],
        diagram: ['[S This room] [V feels] [C a little cold].'],
      }),
      card('coffee-every-morning', 'composition', {
        prompt: '「母は毎朝、台所でコーヒーを入れます」を英語にしてください。',
        answer: 'My mother makes coffee in the kitchen every morning.',
        explanation: 'まず骨格の My mother makes coffee.（SVO）を作ります。make は O をとると「〜を作る・入れる」という意味です。「台所で」「毎朝」はどちらも M なので、骨格の後ろに場所、時の順で足します。',
        examples: [
          ['My mother makes coffee in the kitchen every morning.', '母は毎朝、台所でコーヒーを入れます。'],
          ['My mother makes coffee.', '母はコーヒーを入れます。'],
        ],
        alternatives: ['Every morning, my mother makes coffee in the kitchen.', 'My mom makes coffee in the kitchen every morning.'],
        diagram: ['[S My mother] [V makes] [O coffee] [M in the kitchen] [M every morning].'],
      }),
    ]),
  topic('A2', 'syntax', 'a2-syntax-phrase-and-clause', '句と節：主語と動詞があるかどうか', 21,
    ['a2-clauses', 'a2-first-conditional', 'a1-syntax-adverb-prep-conj'], [
      card('phrase-or-clause', 'concept', {
        prompt: '「句」と「節」はどちらも2語以上のまとまりです。何を手がかりに見分けますか？',
        answer: 'まとまりの中に主語（S）と動詞（V）があるかどうかで見分けます。S と V を含まないのが句、含むのが節です。',
        explanation: 'after lunch には S と V がないので句、after we had lunch には we と had があるので節です。どちらも「昼食の後で」と時を付け足す修飾語（M）です。句か節かは形の区別で、文の中での働きとは別に考えます。',
        examples: [
          ['We went for a walk after lunch.', '昼食の後、散歩に出かけました。'],
          ['We went for a walk after we had lunch.', '昼食を食べた後、散歩に出かけました。'],
        ],
        diagram: ['[S We] [V went] [M for a walk] [M:句 after lunch].', '[S We] [V went] [M for a walk] [M:従属節 after we had lunch].'],
      }),
      card('because-of-or-because', 'analysis', {
        prompt: '2つの文で理由を表すまとまりは句と節のどちらですか？ 見分けた理由も答えてください。',
        front: ['The game stopped because of the heavy rain.', 'The game stopped because the rain got heavy.'],
        answer: 'because of the heavy rain は S と V がないので句です。because the rain got heavy は the rain（S）と got（V）があるので節です。',
        explanation: 'because of の後ろには名詞のまとまりを、because の後ろには S と V のある節を置きます。どちらも試合が止まった理由を付け足す修飾語（M）で、文の骨格は The game stopped. です。',
        examples: [
          ['The game stopped because of the heavy rain.', '大雨のため、試合は中断しました。'],
          ['The game stopped because the rain got heavy.', '雨が強くなったので、試合は中断しました。'],
        ],
        diagram: ['[S The game] [V stopped] [M:句 because of the heavy rain].', '[S The game] [V stopped] [M:従属節 because the rain got heavy].'],
      }, {
        prompt: '2つの文で理由を表すまとまりは句と節のどちらですか？ 文の骨格とあわせて答えてください。',
        front: ['I couldn’t sleep because of the noise.', 'I couldn’t sleep because my neighbor was noisy.'],
        answer: 'because of the noise は句、because my neighbor was noisy は my neighbor（S）と was（V）を含む節です。どちらの文も骨格は I couldn’t sleep. です。',
        explanation: '名詞 the noise だけが続くときは because of で句にし、主語と動詞を続けるときは because で節にします。句も節も眠れなかった理由を付け足す修飾語（M）です。',
        examples: [
          ['I couldn’t sleep because of the noise.', '騒音のせいで眠れませんでした。'],
          ['I couldn’t sleep because my neighbor was noisy.', '隣の人がうるさくて眠れませんでした。'],
        ],
        diagram: ['[S I] [V couldn’t sleep] [M:句 because of the noise].', '[S I] [V couldn’t sleep] [M:従属節 because my neighbor was noisy].'],
      }),
      card('main-and-sub', 'structure', {
        prompt: '次の文を主節と従属節に分けてください。また、文の骨格になる S・V・O はどちらの節にありますか？',
        front: ['When the bell rang, the students left the classroom.'],
        answer: '従属節は When the bell rang、主節は the students left the classroom です。文の骨格 S・V・O は主節にあります。',
        explanation: '従属節は when などの接続詞で始まり、主節に時や理由を付け足す修飾語（M）として働きます。従属節だけでは文として言い切れませんが、主節は The students left the classroom. と一文で言えます。',
        examples: [
          ['When the bell rang, the students left the classroom.', 'ベルが鳴ると、生徒たちは教室を出ました。'],
          ['The students left the classroom when the bell rang.', 'ベルが鳴ると、生徒たちは教室を出ました。'],
        ],
        diagram: ['[M:従属節 When the bell rang], [_:主節 [S the students] [V left] [O the classroom]].'],
      }, {
        prompt: '次の文の主節と従属節を答えてください。主節は文の前と後ろのどちらにありますか？',
        front: ['I was reading a book while my sister was sleeping.'],
        answer: '主節は I was reading a book で、文の前にあります。従属節は while my sister was sleeping です。',
        explanation: '主節は文の初めにも後ろにも来ます。接続詞 while で始まるまとまりが従属節で、主節の動作がいつ行われていたかを付け足す修飾語（M）です。主節だけで I was reading a book. と一文になります。',
        examples: [
          ['I was reading a book while my sister was sleeping.', '妹が寝ている間、私は本を読んでいました。'],
        ],
        diagram: ['[_:主節 [S I] [V was reading] [O a book]] [M:従属節 while my sister was sleeping].'],
      }),
      card('if-main-clause', 'analysis', {
        prompt: '次の文の主節を答え、主節の文型を答えてください。',
        front: ['If the bus is late, we will take a taxi.'],
        answer: '主節は we will take a taxi で、文型は SVO です。If the bus is late は条件を表す従属節で、文全体の中では修飾語（M）です。',
        explanation: 'if の節の中にも the bus と is がありますが、それは従属節の中の主語と動詞です。文の骨格は主節の S・V・O で、will は動詞のまとまりに含めます。if の節では未来のことも現在形の is で表します。',
        examples: [
          ['If the bus is late, we will take a taxi.', 'バスが遅れたら、タクシーに乗ります。'],
        ],
        diagram: ['[M:従属節 If the bus is late], [S we] [V will take] [O a taxi].'],
      }),
      card('during-or-while', 'correction', {
        prompt: '「映画が流れている間に眠ってしまいました」と言いたい英文です。誤りを見つけて直してください。',
        front: ['I fell asleep during the movie was playing.'],
        answer: 'I fell asleep while the movie was playing.',
        explanation: 'during は前置詞なので、後ろに the movie のような名詞のまとまりを置いて句を作ります。the movie was playing は S と V のある節なので、接続詞の while でつなぎます。句にするなら I fell asleep during the movie. です。',
        examples: [
          ['I fell asleep while the movie was playing.', '映画が流れている間に眠ってしまいました。'],
          ['I fell asleep during the movie.', '映画の途中で眠ってしまいました。'],
        ],
        alternatives: ['I fell asleep during the movie.'],
        diagram: ['[S I] [V fell] [C asleep] [M:従属節 while the movie was playing].'],
      }, {
        prompt: '「昼食の間、たくさん話しました」と言いたい英文です。誤りを見つけて直してください。',
        front: ['We talked a lot while lunch.'],
        answer: 'We talked a lot during lunch.',
        explanation: 'while は接続詞なので、後ろに S と V のある節を置きます。lunch は名詞だけなので、前置詞の during を使って句にします。節にするなら We talked a lot while we were having lunch. です。',
        examples: [
          ['We talked a lot during lunch.', '昼食の間、たくさん話しました。'],
          ['We talked a lot while we were having lunch.', '昼食を食べている間、たくさん話しました。'],
        ],
        alternatives: ['We talked a lot while we were having lunch.'],
        diagram: ['[S We] [V talked] [M a lot] [M:句 during lunch].'],
      }),
    ]),
  topic('A2', 'syntax', 'a2-syntax-verbs-both-ways', '自動詞にも他動詞にもなる動詞', 25,
    ['a2-passive', 'a2-present-perfect', 'a1-syntax-verbs-and-objects'], [
      card('open-both', 'example', {
        prompt: '2つの文の opened は自動詞と他動詞のどちらですか？ the door が文の要素の何になっているかにも注目して答えてください。',
        front: ['The door opened slowly.', 'Ken opened the door slowly.'],
        answer: '1つ目は目的語のない自動詞で「ドアが開いた」、2つ目は the door を目的語にとる他動詞で「ドアを開けた」です。他動詞の文の目的語 the door が、自動詞の文では主語になっています。',
        explanation: 'open・close・break・start・change などは、「物が〜する」と「人が物を〜する」の両方に使えます。だれが開けたか分からないときや、言う必要がないときは自動詞の文で伝えます。',
        examples: [
          ['The door opened slowly.', 'ドアがゆっくり開きました。'],
          ['Ken opened the door slowly.', 'ケンはドアをゆっくり開けました。'],
        ],
        diagram: ['[S The door] [V opened] [M slowly].', '[S Ken] [V opened] [O the door] [M slowly].'],
      }),
      card('cup-broke', 'example', {
        prompt: 'The cup broke. と I broke the cup. で、the cup はそれぞれ文の要素の何ですか？ 2つの文の伝え方の違いも答えてください。',
        front: ['The cup broke.', 'I broke the cup.'],
        answer: '1つ目の the cup は主語（S）、2つ目は目的語（O）です。1つ目は割れたという出来事だけを伝え、2つ目は自分が割ったことをはっきり伝えます。',
        explanation: 'break は「割れる」と「割る」の両方に使えます。The cup broke. の主語は動作をする人ではなく、変化が起こった物です。だれが割ったかを言わない言い方なので、自分が割ったときに使うと責任をぼかしているように聞こえることがあります。',
        examples: [
          ['The cup broke.', 'カップが割れました。'],
          ['I broke the cup.', '私がカップを割りました。'],
        ],
        diagram: ['[S The cup] [V broke].', '[S I] [V broke] [O the cup].'],
      }),
      card('grow-both', 'analysis', {
        prompt: '2つの文の文型を答え、grow の意味の違いを説明してください。',
        front: ['Tomatoes grow fast in summer.', 'We grow tomatoes in our garden.'],
        answer: '1つ目は SV で「トマトが育つ」、fast と in summer は修飾語（M）です。2つ目は SVO で「トマトを育てる」、tomatoes が目的語（O）です。',
        explanation: '育つ物を主語にすると目的語のない SV、育てる人を主語にすると育つ物が目的語の SVO になります。動詞が同じでも、主語に何を選ぶかで文型と意味が変わります。',
        examples: [
          ['Tomatoes grow fast in summer.', 'トマトは夏に早く育ちます。'],
          ['We grow tomatoes in our garden.', '私たちは庭でトマトを育てています。'],
        ],
        diagram: ['[S Tomatoes] [V grow] [M fast] [M in summer].', '[S We] [V grow] [O tomatoes] [M in our garden].'],
      }, {
        prompt: '2つの文の文型を答え、dry の意味の違いを説明してください。',
        front: ['The towels dried quickly in the sun.', 'I dried the towels in the sun.'],
        answer: '1つ目は SV で「タオルが乾いた」、quickly と in the sun は修飾語（M）です。2つ目は SVO で「タオルを乾かした」、the towels が目的語（O）です。',
        explanation: 'dry は「乾く」と「乾かす」の両方に使えます。乾く物を主語にすると SV、乾かす人を主語にすると乾く物が目的語になり SVO です。他動詞の文の目的語が、自動詞の文の主語になっています。',
        examples: [
          ['The towels dried quickly in the sun.', 'タオルは日なたですぐに乾きました。'],
          ['I dried the towels in the sun.', '私はタオルを日なたで乾かしました。'],
        ],
        diagram: ['[S The towels] [V dried] [M quickly] [M in the sun].', '[S I] [V dried] [O the towels] [M in the sun].'],
      }),
      card('class-started', 'correction', {
        prompt: '「授業は9時に始まりました」と伝えたい英文です。不自然な部分を直してください。',
        front: ['The class was started at nine.'],
        answer: 'The class started at nine.',
        explanation: 'start は自動詞としても使え、「始まる」と言えるので、受動態にする必要はありません。was started にすると、だれかの手で始められたことを意識させる言い方になります。授業がいつ始まったかを伝えるだけなら、自動詞の started を使います。',
        examples: [
          ['The class started at nine.', '授業は9時に始まりました。'],
          ['The teacher started the class at nine.', '先生は9時に授業を始めました。'],
        ],
        diagram: ['[S The class] [V started] [M at nine].'],
      }, {
        prompt: '「今年、私の英語はかなり上達しました」と伝えたい英文です。不自然な部分を直してください。',
        front: ['My English was improved a lot this year.'],
        answer: 'My English improved a lot this year.',
        explanation: 'improve は「よくなる」という自動詞としても使えます。was improved にすると、だれかの手で改良されたように聞こえます。自分の英語が上達したと伝えるなら、自動詞の improved を使います。',
        examples: [
          ['My English improved a lot this year.', '今年、私の英語はかなり上達しました。'],
          ['My English has improved a lot.', '私の英語はかなり上達しました。'],
        ],
        alternatives: ['My English has improved a lot this year.'],
        diagram: ['[S My English] [V improved] [M a lot] [M this year].'],
      }),
      card('time-changed', 'translation', {
        prompt: '「会議の時間が変わりました」を英語にしてください。change を使ってください。',
        answer: 'The meeting time has changed.',
        explanation: 'change は「変わる」という自動詞にも使えるので、時間を主語にして has changed とします。変わった結果が今も続いているので現在完了が自然です。だれが変えたかを言うなら、They have changed the meeting time. のように他動詞にします。',
        examples: [
          ['The meeting time has changed.', '会議の時間が変わりました。'],
          ['They have changed the meeting time.', '会議の時間を変更しました。'],
        ],
        alternatives: ['The time of the meeting has changed.', 'The meeting time changed.', 'The meeting time has been changed.'],
        diagram: ['[S The meeting time] [V has changed].'],
      }),
    ]),
]
