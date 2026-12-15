import type { GrammarTopic } from '../types'
import { practiceCard as card, practiceTopic as topic } from './builder'

const judge3 = '正しい・文法の誤り・意図とずれる、のどれですか？'
const judgeUnnatural = '正しい・文法の誤り・不自然、のどれですか？'

export const a2ErrorsSpokenParsing: GrammarTopic[] = [
  topic('A2', 'l1-errors', 'a2-error-uncountable-nouns', '数えられない名詞に -s や many を付けない', 3,
    ['a2-countability', 'a2-quantities'], [
      card('count-the-pieces', 'comparison', {
        prompt: '引っ越しで家具を3点買いました。3つの文のうち、文法の誤りがあるのはどれですか？ どう直しますか？',
        front: ['We bought three furnitures.', 'We bought three pieces of furniture.', 'We bought two chairs and a table.'],
        answer: '1つ目です。furniture は家具全体をまとめて言う数えない名詞なので、furnitures とはしません。数を伝えるなら three pieces of furniture か、two chairs and a table のように一つずつの物の名前を使います。',
        explanation: '日本語では「家具3点」と数えられますが、英語の furniture は数えない名詞です。数を言うときは、pieces や chairs のような数えられる語のほうに数を付けます。',
        examples: [
          ['We bought three pieces of furniture.', '家具を3点買いました。'],
          ['We bought two chairs and a table.', 'いす2脚とテーブル1台を買いました。'],
        ],
      }),
      card('homework-amount', 'correction', {
        prompt: '「今日は宿題がたくさんあります」と言いたい英文です。誤りを見つけて直してください。',
        front: ['I have many homeworks today.'],
        answer: 'I have a lot of homework today.',
        alternatives: ['I have lots of homework today.'],
        explanation: 'homework は量として扱う名詞なので -s を付けません。many は数える名詞の複数形に使うため、a lot of にします。肯定文では much homework より a lot of homework が普通です。日本語では「宿題が3つ」と数えられるので、英語でも数えたくなる誤りです。',
        examples: [
          ['I have a lot of homework today.', '今日は宿題がたくさんあります。'],
          ['I don’t have much homework today.', '今日は宿題があまりありません。'],
        ],
      }),
      card('information-no-s', 'correction', {
        prompt: '観光案内所で「バスツアーの情報をもらえますか」と尋ねる英文です。誤りを見つけて直してください。',
        front: ['Can I have some informations about the bus tour?'],
        answer: 'Can I have some information about the bus tour?',
        explanation: 'information は数えない名詞なので -s を付けません。「いくつかの情報」と考えて複数形にしやすいですが、some の後ろでもそのままの形です。一件だけなら a piece of information と言えます。',
        examples: [['Can I have some information about the bus tour?', 'バスツアーの情報をもらえますか？']],
      }, {
        prompt: '「町についていい知らせがあります」と言いたい英文です。誤りを見つけて直してください。',
        front: ['There are some good news about our town.'],
        answer: 'There is some good news about our town.',
        explanation: 'news は -s で終わっていますが、数えない名詞で単数として扱います。「いい知らせがいくつか」と考えて are にしやすいですが、is が正しい形です。会話では There’s some good news. のように縮めることがよくあります。',
        examples: [['There is some good news about our town.', '町についていい知らせがあります。']],
      }),
      card('luggage-count', 'correction', {
        prompt: '空港で、相手の荷物がいくつあるか尋ねる英文です。誤りを見つけて直してください。',
        front: ['How many luggages do you have?'],
        answer: 'How many bags do you have?',
        alternatives: ['How many pieces of luggage do you have?', 'How much luggage do you have?'],
        explanation: 'luggage は荷物全体を表す数えない名詞で、-s も many も付けません。日本語では「荷物3個」と数えられますが、個数を聞くなら bags や pieces of luggage のように数えられる語を使います。量として聞くなら How much luggage です。',
        examples: [
          ['How many bags do you have?', 'かばんはいくつお持ちですか？'],
          ['How much luggage do you have?', 'お荷物はどのくらいありますか？'],
        ],
      }),
      card('money-much', 'judgment', {
        prompt: `「今、お金をあまり持っていません」と伝えたい文です。${judgeUnnatural}`,
        front: ['I don’t have much money with me.'],
        answer: '正しい文です。',
        explanation: 'money は数えない名詞なので、much を使うのが正しい形です。日本語では「千円、二千円」と数えるので many を使いたくなりますが、数えるのは yen や coins で、money は量として扱います。',
        examples: [
          ['I don’t have much money with me.', '今、お金をあまり持っていません。'],
          ['I only have two coins.', '硬貨が2枚しかありません。'],
        ],
      }, {
        prompt: `「冷蔵庫に牛乳があまりありません」と伝えたい文です。${judgeUnnatural}`,
        front: ['There aren’t many milks in the fridge.'],
        answer: '文法の誤りです。There isn’t much milk in the fridge. が正しい形です。',
        explanation: 'milk は量として扱う名詞なので -s を付けず、many ではなく much を使います。単数として扱うので、aren’t も isn’t に変わります。日本語では「牛乳2本」と数えられるため、数える名詞と考えやすい誤りです。',
        examples: [['There isn’t much milk in the fridge.', '冷蔵庫に牛乳があまりありません。']],
      }),
    ]),

  topic('A2', 'l1-errors', 'a2-error-verb-patterns', '動詞の後ろの形を日本語につられて間違えない', 19,
    ['a2-gerund', 'a2-verb-say-and-tell', 'a2-verb-ing-after-preposition'], [
      card('go-activity', 'comparison', {
        prompt: '3つの文のうち、誤りがあるのはどれですか？ どう直しますか？',
        front: ['We went to the market.', 'We went shopping.', 'We went to shopping.'],
        answer: '3つ目です。We went shopping. のように、shopping や swimming などの決まった活動は、go の後ろに -ing 形を直接続けます。',
        explanation: 'to の後ろには the market のような行き先を置きます。shopping は行き先ではなく、しに行く活動です。日本語の「買い物に行く」の「に」につられて to を入れやすい誤りです。go swimming や go fishing も同じ形になります。',
        examples: [
          ['We went shopping.', '私たちは買い物に行きました。'],
          ['I want to go swimming this weekend.', '今週末は泳ぎに行きたいです。'],
        ],
      }),
      card('hobby-ing', 'correction', {
        prompt: '自己紹介で「趣味は映画を見ることです」と言いたい英文です。誤りを見つけて直してください。',
        front: ['My hobby is watch films.'],
        answer: 'My hobby is watching films.',
        alternatives: ['I like watching films in my free time.'],
        explanation: 'is の後ろには、主語 My hobby が何かを説明する補語を置きます。「見ること」という補語にするには、watch を -ing 形にします。日本語では「見る」に「こと」を足すだけなので、watch をそのまま置きやすい誤りです。to watch も文法的には成り立ちますが、-ing 形が普通です。会話では I like watching films. のほうが自然に聞こえることも多いです。',
        examples: [
          ['My hobby is watching films.', '趣味は映画を見ることです。'],
          ['I like watching films in my free time.', '暇なときは映画を見るのが好きです。'],
        ],
      }),
      card('agree-is-a-verb', 'correction', {
        prompt: '会議で「あなたに賛成です」と言いたい英文です。誤りを見つけて直してください。',
        front: ['I’m agree with you.'],
        answer: 'I agree with you.',
        explanation: 'agree は「賛成する」という動詞なので、be 動詞は要りません。日本語の「賛成です」の「です」につられて am を入れやすい誤りです。否定は I don’t agree with you. です。',
        examples: [
          ['I agree with you.', 'あなたに賛成です。'],
          ['I don’t agree with you.', 'あなたの意見には賛成しません。'],
        ],
      }),
      card('enjoy-needs-object', 'judgment', {
        prompt: `パーティーの感想を聞かれて答えた文です。${judgeUnnatural}`,
        front: ['A: How was the party?', 'B: I enjoyed.'],
        answer: '文法の誤りです。I enjoyed it. のように、楽しんだものを後ろに置きます。',
        alternatives: ['It was great.', 'I had a great time.'],
        explanation: 'enjoy は「何を楽しんだか」を表す目的語を必ず後ろに置く動詞です。日本語では「楽しみました」だけで言えますが、英語では it などを続けます。It was great. や I had a great time. も自然な答え方です。',
        examples: [
          ['I enjoyed it.', '楽しかったです。'],
          ['I had a great time.', 'とても楽しく過ごしました。'],
        ],
      }),
      card('teach-or-tell', 'judgment', {
        prompt: `知り合ったばかりの人に電話番号を聞く文です。${judgeUnnatural}`,
        front: ['Please teach me your phone number.'],
        answer: '文法は正しいですが、不自然です。Could you tell me your phone number? などと言います。',
        alternatives: ['Can I have your phone number?'],
        explanation: 'teach は勉強や技術など、相手が身につけることを教えるときに使います。番号のような情報を伝えるのは tell です。日本語ではどちらも「教える」なので、teach を選びやすい誤りです。',
        examples: [
          ['Could you tell me your phone number?', '電話番号を教えていただけますか？'],
          ['She teaches me English.', '彼女は私に英語を教えてくれます。'],
        ],
      }, {
        prompt: `道を知らない人が駅への行き方を尋ねる文です。${judgeUnnatural}`,
        front: ['Can you teach me the way to the station?'],
        answer: '文法は正しいですが、不自然です。Can you tell me the way to the station? と言います。',
        explanation: '道順はその場で伝える情報なので tell を使います。teach を使うと、行き方を授業のように教えてもらう感じになります。日本語の「道を教える」につられやすい表現です。',
        examples: [['Can you tell me the way to the station?', '駅への行き方を教えてもらえますか？']],
      }),
    ]),

  topic('A2', 'l1-errors', 'a2-error-duration-and-tense', '「〜している」を期間と時制に合わせて英語にする', 26,
    ['a2-perfect-how-long-context', 'a2-perfect-finished-period'], [
      card('live-or-have-lived', 'comparison', {
        prompt: '日本語ではどれも「大阪に住んでいる」です。3つの文のうち、文法の誤りがあるのはどれですか？ どう直しますか？',
        front: ['I live in Osaka.', 'I’ve lived in Osaka for six years.', 'I live in Osaka for six years.'],
        answer: '3つ目です。for six years で今までの長さを言うので、I’ve lived in Osaka for six years. にします。1つ目は今住んでいることだけを伝える正しい文です。',
        explanation: '日本語の「〜している」は期間を言っても言わなくても同じ形です。英語では for や since で今までの期間を言うと、現在形ではなく have ＋ 過去分詞を使うのが普通です。',
        examples: [
          ['I’ve lived in Osaka for six years.', '大阪に住んで6年になります。'],
          ['I live in Osaka.', '大阪に住んでいます。'],
        ],
      }),
      card('known-since-childhood', 'correction', {
        prompt: '「ミアとは子どものころからの知り合いです」と言いたい英文です。誤りを見つけて直してください。',
        front: ['I know Mia since we were children.'],
        answer: 'I’ve known Mia since we were children.',
        explanation: 'since で始まりを示し、そこから今まで続いている状態なので、know を have known にします。「知っている」は現在形でも言えるため、日本語の感覚のまま I know を使いやすい誤りです。',
        examples: [['I’ve known Mia since we were children.', 'ミアとは子どものころからの知り合いです。']],
      }, {
        prompt: '「父はこの会社で30年働いています」と言いたい英文です。誤りを見つけて直してください。',
        front: ['My father works for this company for thirty years.'],
        answer: 'My father has worked for this company for thirty years.',
        explanation: 'for thirty years で今までの長さを言っているので、現在完了形にします。主語は一人なので has worked です。日本語の「働いています」は今の様子にも続いた期間にも使えるので、works としやすい誤りです。',
        examples: [['My father has worked for this company for thirty years.', '父はこの会社で30年働いています。']],
      }),
      card('not-seen-since', 'correction', {
        prompt: '「パーティー以来、ケンに会っていません」と言いたい英文です。誤りを見つけて直してください。',
        front: ['I didn’t see Ken since the party.'],
        answer: 'I haven’t seen Ken since the party.',
        explanation: 'パーティーから今まで会っていない状態が続いているので、haven’t seen にします。日本語は「〜から会っていない」で今までの状態を表せますが、英語で didn’t see にすると過去の一回の出来事になります。since で今までのことを言うときは、現在完了形を使います。',
        examples: [['I haven’t seen Ken since the party.', 'パーティー以来、ケンに会っていません。']],
      }),
      card('married-for-years', 'judgment', {
        prompt: `「結婚して10年になります」と伝えたい文です。${judge3}`,
        front: ['We’ve been married for ten years.'],
        answer: '正しい文です。',
        explanation: 'married は「結婚している」状態を表します。その状態が10年前から今まで続いているので、have been married とします。日本語につられて We are married for ten years. とするのは誤りです。',
        examples: [
          ['We’ve been married for ten years.', '結婚して10年になります。'],
          ['We got married ten years ago.', '私たちは10年前に結婚しました。'],
        ],
      }),
      card('how-long-in-japan', 'judgment', {
        prompt: `日本に住む留学生に「日本に来てどのくらいですか」と聞く文です。${judge3}`,
        front: ['How long are you in Japan?'],
        answer: '文法は正しいですが、意図とずれます。How long have you been in Japan? と聞きます。',
        explanation: 'are you の文は形としては正しいですが、日本にどのくらい滞在する予定かを尋ねる意味に受け取られやすいです。来てから今までの長さを聞くなら、現在完了形の have you been を使います。日本語の「日本にいる」につられて現在形にしやすい点です。',
        examples: [
          ['How long have you been in Japan?', '日本に来てどのくらいですか？'],
          ['How long are you in Japan for?', '日本にはどのくらい滞在する予定ですか？'],
        ],
      }),
    ]),

  topic('A2', 'l1-errors', 'a2-error-negative-questions', '否定の質問に Yes・No で正しく答える', 22,
    ['a2-perfect-auxiliary', 'a1-dialogue-answering', 'a1-be-questions'], [
      card('answer-the-fact', 'concept', {
        prompt: '「コーヒー好きじゃないの？」と聞かれました。好きではないとき、どう答えますか？',
        front: ['Don’t you like coffee?'],
        answer: 'No, I don’t. です。',
        explanation: '英語の Yes・No は質問の形ではなく、事実で決まります。好きなら Yes, I do.、好きでないなら No, I don’t. です。日本語の「はい、好きじゃないです」のように相手の言い方に合わせると、逆の意味になります。',
        examples: [
          ['No, I don’t. I like tea.', 'うん、好きじゃないんだ。紅茶が好きなの。'],
          ['Yes, I do. I just don’t want any now.', 'ううん、好きだよ。今は要らないだけ。'],
        ],
      }),
      card('did-he-come', 'example', {
        prompt: '次の会話で、ケンはパーティーに来ましたか？',
        front: ['A: Didn’t Ken come to the party?', 'B: Yes, he did. He left early.'],
        answer: '来ました。早めに帰っただけです。',
        explanation: 'Yes, he did. は「ケンは来た」という事実を表します。質問が Didn’t で始まっていても、Yes なら「来た」、No なら「来なかった」です。日本語の「はい」の感覚で読むと、逆に取りやすいです。',
        examples: [['Yes, he did. He left early.', 'いや、来たよ。早めに帰ったんだ。']],
      }),
      card('cold-yes', 'correction', {
        prompt: '「寒くないの？」と聞かれ、本当は寒いので答えました。誤りを見つけて直してください。',
        front: ['A: Aren’t you cold?', 'B: No, I’m cold.'],
        answer: 'Yes, I am.',
        alternatives: ['Yes, I’m cold.'],
        explanation: '寒いという事実は肯定なので Yes を使います。日本語の「いいえ、寒いです」は相手の「寒くない」を打ち消しますが、英語の No は「寒くない」という意味になり、後ろの I’m cold と食い違います。',
        examples: [['Yes, I am. Can I close the window?', 'ううん、寒いよ。窓を閉めてもいい？']],
      }, {
        prompt: '「これ、あなたのかばんじゃない？」と聞かれ、自分のだったので答えました。誤りを見つけて直してください。',
        front: ['A: Isn’t this your bag?', 'B: No, it’s mine.'],
        answer: 'Yes, it is.',
        alternatives: ['Yes, it’s mine.'],
        explanation: '自分のかばんだという事実は肯定なので Yes を使います。No のあとに it’s mine と続けると、答えの中で意味が食い違います。',
        examples: [['Yes, it is. Thank you!', 'そう、私のです。ありがとう！']],
      }),
      card('no-call-yet', 'judgment', {
        prompt: `ミアからまだ電話が来ていない人の答えです。${judge3}`,
        front: ['A: Hasn’t Mia called you?', 'B: No, she hasn’t.'],
        answer: '正しい答えです。「電話は来ていない」と伝わります。',
        explanation: '電話が来ていないという事実は否定なので、No, she hasn’t. です。日本語の「はい、来ていません」につられて Yes, she hasn’t. と言うと、Yes と hasn’t が食い違ってしまいます。',
        examples: [['No, she hasn’t. I’ll call her.', 'うん、来てないよ。こっちからかけてみる。']],
      }),
      card('mind-means-dislike', 'situation', {
        prompt: 'Do you mind if I sit here? と聞かれました。mind は「嫌だと思う」です。座ってもかまわないとき、どう答えますか？',
        front: ['Do you mind if I sit here?'],
        answer: 'No, go ahead. などと答えます。',
        alternatives: ['No, not at all.'],
        explanation: 'この質問は「ここに座ったら嫌ですか」と聞いています。否定の質問と同じく、Yes・No は答えの中身（嫌かどうか）で決まるので、かまわないなら No です。日本語の「はい、どうぞ」につられて Yes だけで答えると、「嫌です」と受け取られることがあります。会話では Sure. と答える人もいます。',
        examples: [
          ['No, go ahead.', 'ええ、どうぞ。'],
          ['No, not at all.', 'ええ、全然かまいませんよ。'],
        ],
      }),
    ]),

  topic('A2', 'l1-errors', 'a2-error-comparisons', '比較と「同じ」の言い方の誤りを直す', 7,
    ['a2-compare-same-level', 'a2-superlative-range', 'a2-noun-possessive-context'], [
      card('as-or-the-same', 'comparison', {
        prompt: '「ケンは父親と同じ身長です」と言いたい文です。3つのうち、文法の誤りがあるのはどれですか？ どう直しますか？',
        front: ['Ken is as tall as his father.', 'Ken is the same height as his father.', 'Ken is the same height with his father.'],
        answer: '3つ目です。the same height の後ろでは、比べる相手の前に with ではなく as を置きます。1つ目と2つ目は正しく、どちらも二人の背が同じくらいだと伝えています。',
        explanation: 'as tall as は形容詞 tall を as で挟みます。the same height as は名詞 height の前に the same、比べる相手の前に as を置く決まった形です。日本語の「父と同じ」の「と」につられて with を使いやすいので注意しましょう。',
        examples: [
          ['Ken is the same height as his father.', 'ケンは父親と同じ身長です。'],
          ['Ken is as tall as his father.', 'ケンは父親と同じくらい背が高いです。'],
        ],
      }),
      card('same-age-as', 'correction', {
        prompt: '「私はいとこと同い年です」と言いたい英文です。誤りを見つけて直してください。',
        front: ['I’m same age with my cousin.'],
        answer: 'I’m the same age as my cousin.',
        alternatives: ['I’m as old as my cousin.'],
        explanation: 'same の前には the を付け、比べる相手の前には as を置きます。日本語の「いとこと同じ」の「と」を with にしやすいですが、英語では the same ... as をひと組で使います。',
        examples: [['I’m the same age as my cousin.', '私はいとこと同い年です。']],
      }, {
        prompt: '「私の電話はあなたのと同じです」と言いたい英文です。誤りを見つけて直してください。',
        front: ['My phone is as same as yours.'],
        answer: 'My phone is the same as yours.',
        explanation: 'as ... as と the same as が混ざった形です。同じ物や同じ種類だと言うときは the same as を使います。as と as の間には tall や big のような形容詞を置きます。',
        examples: [['My phone is the same as yours.', '私の電話はあなたのと同じです。']],
      }),
      card('than-yours', 'correction', {
        prompt: '「私のかばんはあなたのより大きいです」と言いたい英文です。誤りを見つけて直してください。',
        front: ['My bag is bigger than you.'],
        answer: 'My bag is bigger than yours.',
        alternatives: ['My bag is bigger than your bag.'],
        explanation: '比べているのはかばん同士です。than you でも文の形は成り立ちますが、かばんと人を比べる意味になります。日本語では「あなたより」と持ち主だけで言えますが、英語では yours（あなたのもの）のように比べる物をそろえます。',
        examples: [['My bag is bigger than yours.', '私のかばんはあなたのより大きいです。']],
      }, {
        prompt: '「私の部屋は兄の部屋よりきれいです」と言いたい英文です。誤りを見つけて直してください。',
        front: ['My room is cleaner than my brother.'],
        answer: 'My room is cleaner than my brother’s.',
        alternatives: ['My room is cleaner than my brother’s room.'],
        explanation: '比べているのは部屋同士なので、兄の部屋を my brother’s で表します。room は前に出ているので、’s の後ろでは省けます。',
        examples: [['My room is cleaner than my brother’s.', '私の部屋は兄の部屋よりきれいです。']],
      }),
      card('one-of-plural', 'correction', {
        prompt: '「そこは町でいちばんいいレストランの一つです」と言いたい英文です。「いくつかあるうちの一つ」という意味に注意して、誤りを見つけて直してください。',
        front: ['It’s one of the best restaurant in town.'],
        answer: 'It’s one of the best restaurants in town.',
        explanation: 'one of the 〜 は「いくつかある中の一つ」という意味です。いくつかあるレストランから一つを選ぶので、後ろの名詞は restaurants と複数形にします。日本語の名詞はふつう複数の形にしないので、「一つ」に引かれて単数にしやすい誤りです。',
        examples: [['It’s one of the best restaurants in town.', 'そこは町でいちばんいいレストランの一つです。']],
      }),
      card('than-my-brother-does', 'correction', {
        prompt: '「兄よりも私のほうが犬好きです」と伝えたい文ですが、別の意味にも取れます。どんな意味に取れるか答え、意図がはっきり伝わる文に直してください。',
        front: ['I like dogs more than my brother.'],
        answer: '「兄よりも犬のほうが好き」と、兄と犬を比べる意味にも取れます。I like dogs more than my brother does. とすると、はっきりします。',
        explanation: 'than の後ろが my brother だけだと、好きな相手として兄と犬を比べているとも読めます。兄と自分の「好き」の程度を比べるなら、兄の動作を表す does を足します。日本語では文脈で分かるため、気づきにくい点です。',
        examples: [['I like dogs more than my brother does.', '兄よりも私のほうが犬好きです。']],
      }),
    ]),

  topic('A2', 'l1-errors', 'a2-error-check-mixed', '誤りか、意味がずれているかを判断する', 28,
    ['a2-noun-adjective-and-adverb', 'a2-determiners', 'a2-modal-suggestions', 'a1-can'], [
      card('three-kinds', 'comparison', {
        prompt: '「一緒に駅まで歩きませんか」と誘いたい場面です。3つの文を、正しい・文法の誤り・意図とずれる、に分けてください。',
        front: ['Why don’t we walk to the station?', 'Why don’t we walking to the station?', 'Why don’t you walk to the station?'],
        answer: '1つ目は正しい文です。2つ目は文法の誤りで、walking を walk にします。3つ目は文法は正しいですが、相手だけに歩くよう勧める意味になり、意図とずれます。',
        explanation: '文法の誤りは形を直せば済みますが、意図とずれる文は形が正しいため見落としやすく、誰がするのかなど意味を確かめる必要があります。日本語の「〜しませんか」では自分を含むかが表れませんが、英語では we と you で区別します。',
        examples: [
          ['Why don’t we walk to the station?', '一緒に駅まで歩きませんか？'],
          ['Why don’t you walk to the station?', '駅まで歩いたらどうですか？'],
        ],
      }),
      card('everyone-or-all', 'correction', {
        prompt: '「家族はみんな犬が好きです」「友達はみんな音楽が好きです」と言いたい英文です。誤りを見つけて直してください。',
        front: ['Everyone in my family like dogs.', 'All my friends likes music.'],
        answer: 'Everyone in my family likes dogs.\nAll my friends like music.',
        explanation: 'everyone は every と同じく単数として扱うので、like に -s を付けます。一方 all my friends は複数の名詞なので like のままです。日本語の「みんな」はどちらにも使えるため、英語では主語の形を見て動詞を決めます。',
        examples: [
          ['Everyone in my family likes dogs.', '家族はみんな犬が好きです。'],
          ['All my friends like music.', '友達はみんな音楽が好きです。'],
        ],
      }),
      card('cant-last-night', 'judgment', {
        prompt: `「昨夜はよく眠れませんでした」と伝えたい文です。${judge3}`,
        front: ['I can’t sleep well last night.'],
        answer: '文法の誤りです。I couldn’t sleep well last night. にします。',
        explanation: 'last night は過去なので、can’t を過去の形 couldn’t にします。日本語では「眠れなかった」と文の最後で過去を表しますが、英語では can 自体を could に変えます。「眠れない」を can’t sleep と覚えていると、過去の話でもそのまま使いやすい誤りです。',
        examples: [['I couldn’t sleep well last night.', '昨夜はよく眠れませんでした。']],
      }),
      card('look-happy', 'judgment', {
        prompt: `友達の顔を見て「今日はうれしそうだね」と伝える文です。${judge3}`,
        front: ['You look happy today.'],
        answer: '正しい文です。',
        explanation: 'この look は「〜に見える」という意味で、後ろには様子を表す形容詞 happy を置きます。日本語の「うれしそうに見える」の「に」につられて happily にしやすいですが、ここでは happy が正しい形です。',
        examples: [['You look happy today.', '今日はうれしそうだね。']],
      }),
      card('both-means-two', 'judgment', {
        prompt: `兄が3人いて、3人とも東京に住んでいます。この文は${judge3}`,
        front: ['Both my brothers live in Tokyo.'],
        answer: '文法は正しいですが、意図とずれます。All my brothers live in Tokyo. にします。',
        alternatives: ['All three of my brothers live in Tokyo.'],
        explanation: 'both は「二人とも・二つとも」なので、この文では兄が二人だと伝わります。日本語の「〜とも」「みんな」は人数に関係なく使えますが、英語では三人以上なら all を使います。',
        examples: [['All my brothers live in Tokyo.', '兄はみんな東京に住んでいます。']],
      }, {
        prompt: `友達2人と私の3人で山に登りました。この文は${judge3}`,
        front: ['Both of us were very tired.'],
        answer: '文法は正しいですが、意図とずれます。All of us were very tired. にします。',
        alternatives: ['All three of us were very tired.'],
        explanation: 'both は二人のときに使うので、この文では二人で登ったように伝わります。日本語の「みんな」「〜とも」は人数を問いませんが、英語では三人以上なら all を使います。',
        examples: [['All of us were very tired.', '3人ともとても疲れていました。']],
      }),
    ]),

  topic('A2', 'spoken', 'a2-spoken-contracted-s', '会話の ’s が is・has・所有のどれかを見分ける', 25,
    ['a2-perfect-recent-events', 'a1-possessives', 'a1-progressive'], [
      card('going-or-gone', 'comparison', {
        prompt: '2つの文の He’s は、それぞれ何を縮めた形ですか？',
        front: ['He’s going to the station.', 'He’s gone to the station.'],
        answer: '1つ目は He is、2つ目は He has です。',
        explanation: '’s の後ろが going のような -ing 形なら is、gone のような過去分詞なら has のことが多いです（It’s made in Japan. のような受け身では is です）。1つ目は駅に向かっている途中、2つ目は駅に行ってしまって、今ここにいないことを表します。',
        examples: [
          ['He’s going to the station.', '彼は駅に向かっているところです。'],
          ['He’s gone to the station.', '彼は駅に行っていて、今ここにいません。'],
        ],
      }),
      card('owner-or-is', 'comparison', {
        prompt: '2つの文の My brother’s のうち、is を縮めた形はどちらですか？',
        front: ['My brother’s room is small.', 'My brother’s in his room.'],
        answer: '2つ目です。My brother is in his room. の is を縮めています。',
        explanation: 'My brother’s room is small. では room の後ろに別の動詞 is があるので、’s は「兄の」と持ち主を表します。My brother’s in his room. のようにほかに動詞がなければ、’s が is の短縮です。名詞の後ろの is を ’s にするのは主に会話で、改まった文書では縮めないのが普通です。',
        examples: [
          ['My brother’s in his room.', '兄は自分の部屋にいます。'],
          ['My brother’s room is small.', '兄の部屋は狭いです。'],
        ],
      }),
      card('happening-or-happened', 'example', {
        prompt: '2つの質問の What’s は、それぞれ何を縮めた形ですか？ 意味の違いも答えてください。',
        front: ['What’s happening?', 'What’s happened?'],
        answer: '1つ目は What is で「今、何が起きているの？」、2つ目は What has で「何があったの？」と、すでに起きたことを聞いています。',
        explanation: 'happening は -ing 形なので is、happened は過去分詞なので has です。What’s happened? はイギリス英語でよく使われます。アメリカ英語では What happened? と過去形で聞くことが多いです。',
        examples: [
          ['What’s happened? Why are you crying?', '何があったの？ どうして泣いているの？'],
          ['What’s happening outside?', '外で何が起きているの？'],
        ],
      }),
      card('look-past-adverbs', 'analysis', {
        prompt: '次の文の2つの ’s を、縮めない形に戻してください。',
        front: ['Tom’s cooking dinner, and Lisa’s already eaten.'],
        answer: 'Tom’s: Tom is（後ろが cooking）\nLisa’s: Lisa has（already の後ろが eaten）',
        explanation: '’s の直後に already や just、not があるときは、その次の動詞の形を見ます。eaten は過去分詞で、リサがもう食べたという意味なので has です。been の前の ’s も has で、She’s been to Kyoto. の She’s は She has です。',
        examples: [['Tom is cooking dinner, and Lisa has already eaten.', 'トムは夕食を作っているところで、リサはもう食べました。']],
      }, {
        prompt: '次の英文の2つの ’s を、縮めない形に戻してください。',
        front: ['Ken’s not working today. He’s just finished a big project.'],
        answer: 'Ken’s: Ken is（not の後ろが working）\nHe’s: He has（just の後ろが finished）',
        explanation: 'not や just を飛ばして、その次の語を見ます。working は -ing 形なので is です。finished は過去分詞で、後ろに終えた物の a big project が続くので has です。',
        examples: [['Ken is not working today. He has just finished a big project.', 'ケンは今日は仕事が休みです。大きな仕事を終えたばかりです。']],
      }),
      card('no-s-at-the-end', 'correction', {
        prompt: '「ケンは家にいる？」と聞かれ、「うん、いるよ」と答えました。誤りを見つけて直してください。',
        front: ['A: Is Ken at home?', 'B: Yes, he’s.'],
        answer: 'Yes, he is.',
        explanation: 'is や has が文の最後に来るときは、’s に縮めません。短い答えでは Yes, he is. や Yes, he has. と言います。No, he isn’t. のように not と一緒に縮める形は使えます。',
        examples: [
          ['Yes, he is.', 'うん、いるよ。'],
          ['No, he isn’t.', 'ううん、いないよ。'],
        ],
      }),
    ]),

  topic('A2', 'spoken', 'a2-spoken-shortened-questions', '会話で短くなった質問を元の形に戻す', 22,
    ['a2-modal-offers', 'a2-perfect-auxiliary', 'a2-some-any'], [
      card('want-some', 'structure', {
        prompt: '友達がお菓子を差し出して Want some? と聞きました。省かれた語を補って、元の質問にしてください。',
        front: ['Want some?'],
        answer: 'Do you want some?',
        explanation: '親しい人との会話では、文の最初の Do you が省かれることがあります。誰に聞いているかが場面から明らかだからです。お菓子を勧めているので、any ではなく some が使われています。',
        examples: [
          ['Do you want some?', '少し食べる？'],
          ['Want some? They’re really good.', '少し食べる？ すごくおいしいよ。'],
        ],
      }),
      card('form-shows-what-is-missing', 'analysis', {
        prompt: '3つの短い質問を元の形に戻してください。省かれた語は残った語の形から考えます。',
        front: ['Hungry?', 'Like it?', 'Finished?'],
        answer: 'Hungry? → Are you hungry?\nLike it? → Do you like it?（終わったことなら Did you like it?）\nFinished? → Have you finished?（Are you finished? も可）',
        explanation: 'hungry のような形容詞の前では Are you、like のような動詞の原形の前では Do you（過去のことなら Did you）、finished のような過去分詞の前では Have you が省かれていることが多いです。',
        examples: [['Have you finished? Can I take your plate?', '食べ終わりましたか？ お皿を下げてもいいですか？']],
      }),
      card('any-questions', 'example', {
        prompt: '授業の最後に、先生が Any questions? と聞きました。元の質問はどんな形ですか？',
        front: ['Any questions?'],
        answer: 'Do you have any questions? や Are there any questions? です。質問があるかを尋ねています。',
        explanation: '大事な any questions だけを残し、前の Do you have などが省かれています。あるかどうか分からないことを尋ねる質問なので、some ではなく any を使っています。',
        examples: [
          ['Do you have any questions?', '何か質問はありますか？'],
          ['Are there any questions?', '質問はありますか？'],
        ],
      }),
      card('offer-help-short', 'translation', {
        prompt: '重い荷物を運んでいる友達に「手伝おうか？」と、Do you を省いた短い質問で言ってください。',
        answer: 'Need any help?',
        alternatives: ['Need help?', 'Need some help?'],
        explanation: '元の形は Do you need any help? です。Do you を省いて need から始めます。手伝う気持ちを込めて勧めるときは、Need some help? のように some も使えます。',
        examples: [
          ['Need any help?', '手伝おうか？'],
          ['Do you need any help?', '何か手伝いましょうか？'],
        ],
      }, {
        prompt: '家に来た友達に「何か飲む？」と、Do you を省いた短い質問で聞いてください。',
        answer: 'Want a drink?',
        explanation: '元の形は Do you want a drink? です。Do you を省いて want から始めます。目上の人には Would you like a drink? のように省かない形が合います。',
        examples: [
          ['Want a drink?', '何か飲む？'],
          ['Would you like a drink?', '何かお飲みになりますか？'],
        ],
      }),
      card('full-form-in-email', 'situation', {
        prompt: '取引先へのメールで「ご注文について何かお手伝いが必要ですか」と書きます。Need any help with your order? でよいですか？',
        answer: '改まったメールには向きません。Do you need any help with your order? のように、省かない形で書きます。',
        alternatives: ['Would you like some help with your order?'],
        explanation: 'Do you などを省いた質問は、親しい人との会話やチャットで使う形です。仕事のメールや面接、初めて話す目上の人には、主語と助動詞のある完全な文を使うのが普通です。',
        examples: [['Do you need any help with your order?', 'ご注文について何かお手伝いが必要ですか？']],
      }),
    ]),

  topic('A2', 'spoken', 'a2-spoken-gonna-wanna', 'gonna・wanna・gotta を元の形に戻す', 16,
    ['a2-going-to', 'a2-infinitive', 'a2-obligation'], [
      card('gonna-is-going-to', 'structure', {
        prompt: '会話の I’m gonna call her later. を、書くときの形に戻してください。',
        front: ['I’m gonna call her later.'],
        answer: 'I’m going to call her later.',
        explanation: 'gonna は going to を速く言ったときの音を、そのまま文字にしたものです。語が省かれたのではなく、音が縮んでいます。I’m は残り、文法は be going to と同じです。書くときは going to とします。',
        examples: [['I’m going to call her later.', 'あとで彼女に電話するつもりです。']],
      }),
      card('only-before-a-verb', 'comparison', {
        prompt: '会話で gonna に言い換えられるのは、どちらの going to ですか？',
        front: ['I’m going to the station.', 'I’m going to take a taxi.'],
        answer: '2つ目だけです。',
        explanation: 'gonna になるのは、going to の後ろに take のような動詞の原形が来て、「〜するつもり」や「〜しそう」を表すときです。1つ目の to は行き先を示すので、gonna にはなりません。',
        examples: [
          ['I’m going to take a taxi.', 'タクシーに乗るつもりです。'],
          ['I’m going to the station.', '駅に向かっています。'],
        ],
      }, {
        prompt: '会話で wanna に言い換えられるのは、どちらの文ですか？',
        front: ['I want to go home.', 'She wants to go home.'],
        answer: '1つ目だけです。',
        explanation: 'wanna は want to の音を縮めた形です。wants to は -s があるので wanna になりません。She wanna go home. は標準的な英語では誤りとされます。',
        examples: [
          ['I want to go home.', '家に帰りたいです。'],
          ['She wants to go home.', '彼女は家に帰りたがっています。'],
        ],
      }),
      card('wanna-come', 'analysis', {
        prompt: 'Wanna come with us? を元の形に戻し、音が縮んだ部分と、省かれた語を分けて答えてください。',
        front: ['Wanna come with us?'],
        answer: '元の形: Do you want to come with us?\n音の短縮: want to → wanna\n省かれた語: Do you',
        explanation: 'wanna は want to の発音を縮めたもので、語は消えていません。一方 Do you は、会話で文の最初から省かれています。どちらも親しい人との会話で使う形です。',
        examples: [['Do you want to come with us?', '私たちと一緒に来ない？']],
      }),
      card('gotta-go', 'example', {
        prompt: '友達が Sorry, I’ve gotta go. と言いました。gotta は got to の音が縮んだ形です。縮めない形に戻し、意味も答えてください。',
        front: ['Sorry, I’ve gotta go. My bus is here.'],
        answer: 'I’ve got to go. です。I have to go. と同じく、もう行かなければならないという意味です。',
        explanation: 'have got to は会話でよく使う形で、have to と同じように「〜しなければならない」という必要を表します。会話では I gotta go. と ’ve がほとんど聞こえないこともあります。',
        examples: [
          ['Sorry, I’ve got to go. My bus is here.', 'ごめん、もう行かなくちゃ。バスが来た。'],
          ['I have to go now.', 'もう行かなければなりません。'],
        ],
      }),
      card('not-in-an-email', 'situation', {
        prompt: '先生へのメールに I’m gonna be late tomorrow. と書いてもよいですか？',
        answer: '避けたほうがよいです。I’m going to be late tomorrow. と書きます。',
        alternatives: ['I’ll be late tomorrow.'],
        explanation: 'gonna・wanna・gotta は話し言葉の音を表した形で、友達とのチャットや歌詞では見かけます。先生や仕事の相手へのメール、作文では going to、want to、have to と書くのが普通です。',
        examples: [['I’m going to be late tomorrow.', '明日は遅れます。']],
      }),
    ]),

  topic('A2', 'spoken', 'a2-spoken-so-and-not-replies', 'I think so・I hope not・Not yet で短く返す', 25,
    ['a2-content-that', 'a2-perfect-recent-events', 'a2-modal-may-might-possibility'], [
      card('think-so', 'structure', {
        prompt: 'B の I think so. の so は何の代わりですか？ so の部分を補って、1文に戻してください。',
        front: ['A: Is this the right bus for the airport?', 'B: I think so.'],
        answer: 'I think this is the right bus for the airport.',
        alternatives: ['I think that this is the right bus for the airport.'],
        explanation: 'so は質問の内容「これが空港行きのバスだ」の代わりです。think や hope の後ろに so を置くと、相手の言ったことを繰り返さずに答えられます。',
        examples: [
          ['I think this is the right bus for the airport.', 'これが空港行きのバスだと思います。'],
          ['I think so, but let’s ask the driver.', 'そうだと思うけど、運転手さんに聞いてみよう。'],
        ],
      }),
      card('no-or-not-yet', 'comparison', {
        prompt: 'Have you finished the book? への答えです。このあと読み終えるつもりだと伝わりやすいのはどちらですか？',
        front: ['No, I haven’t.', 'Not yet.'],
        answer: 'Not yet. です。I haven’t finished it yet. を短くした形です。',
        explanation: 'yet は「今のところはまだ」です。No, I haven’t. は読み終えていない事実を答えます。Not yet. は、そのうち読み終えるという見込みも伝えやすい答え方です。',
        examples: [['Not yet. I’ll finish it this weekend.', 'まだだよ。今週末に読み終えるつもり。']],
      }),
      card('hope-not', 'correction', {
        prompt: '「土曜日も働かないといけないの？」に「そうじゃないといいな」と答えました。誤りを見つけて直してください。',
        front: ['A: Do we have to work on Saturday?', 'B: I don’t hope so.'],
        answer: 'I hope not.',
        explanation: 'hope では not を後ろに置いて、I hope not. と言います。「〜ではないと思う」は I don’t think so. が普通なので、同じ作り方をしやすい誤りです。',
        examples: [
          ['I hope not. I have plans with my family.', 'そうじゃないといいな。家族と予定があるんだ。'],
          ['I hope we don’t have to work on Saturday.', '土曜日に働かなくてすむといいな。'],
        ],
      }, {
        prompt: '「試合中に雨が降るかな？」に「降らないといいな」と答えました。誤りを見つけて直してください。',
        front: ['A: Is it going to rain during the game?', 'B: I don’t hope so.'],
        answer: 'I hope not.',
        explanation: '降らないことを願うので、hope の後ろに not を置きます。I don’t hope so. は、think と同じ作り方をしてしまった誤りです。',
        examples: [['I hope not. I don’t have an umbrella.', '降らないといいな。傘を持っていないんだ。']],
      }),
      card('maybe-not', 'example', {
        prompt: 'B の Maybe not. は、どういう意味ですか？ 省かれた部分を補って答えてください。',
        front: ['A: Is Mia coming to the party?', 'B: Maybe not. She’s very busy this week.'],
        answer: 'ミアはパーティーに来ないかもしれない、という意味です。Maybe she isn’t coming. を短くした形です。',
        alternatives: ['She might not come.'],
        explanation: 'not は「ミアは来ない」という内容の代わりです。maybe や probably の後ろに not を置くと、否定の予想を短く伝えられます。来る可能性を伝えるなら Maybe.、たぶん来ると思うなら Probably. と答えます。',
        examples: [
          ['Maybe not. She’s very busy this week.', '来ないかも。今週はとても忙しいから。'],
          ['She might not come to the party.', '彼女はパーティーに来ないかもしれません。'],
        ],
      }),
      card('guess-so', 'nuance', {
        prompt: '「もう出られる？」と聞かれた B の答えです。B はどんな気持ちだと考えられますか？',
        front: ['A: Are you ready to go?', 'B: I guess so.'],
        answer: '準備はできたと思うけれど、あまり自信がない、または乗り気でない気持ちです。',
        explanation: 'I guess so. は I guess I’m ready. の意味で、I think so. より控えめに聞こえることが多いです。言い方によっては「まあね」と乗り気でない返事にもなります。アメリカ英語でよく使い、イギリス英語では I suppose so. もよく使います。',
        examples: [
          ['I guess so.', 'たぶんね。'],
          ['I suppose so.', 'まあ、そうだと思う。'],
        ],
      }),
    ]),

  topic('A2', 'parsing', 'a2-parse-subject-and-verb', '長めの主語から文の動詞を見つける', 27,
    ['a2-relative-clauses-scope', 'a1-noun-groups', 'a2-gerund'], [
      card('head-noun', 'structure', {
        prompt: '次の文の主語全体、主語の中心の名詞、文の動詞を答えてください。',
        front: ['The keys on the kitchen table are mine.'],
        answer: '主語全体: The keys on the kitchen table\n主語の中心: keys\n主要な動詞: are',
        explanation: 'on the kitchen table は keys を後ろから説明しています。動詞の直前の table を主語と考えると is になるはずですが、are なので、中心は複数の keys だと分かります。',
        examples: [['The keys on the kitchen table are mine.', '台所のテーブルの上にある鍵は私のです。']],
      }),
      card('ing-subject', 'analysis', {
        prompt: '次の掲示の文の主語全体と文の動詞を答えてください。are ではなく is なのはなぜですか？',
        front: ['Taking photos in the museum is not allowed.'],
        answer: '主語全体: Taking photos in the museum\n主要な動詞: is not allowed\nis の理由: 主語が「写真を撮ること」という一つの行動だから',
        explanation: 'Taking photos は「写真を撮ること」というまとまりです。photos は複数形ですが、主語の中心ではありません。動名詞（〜すること）が主語のときは、一つの行動として単数で扱うのが普通です。',
        examples: [['Taking photos in the museum is not allowed.', '館内での写真撮影は禁止されています。']],
      }),
      card('two-ands', 'analysis', {
        prompt: '次の文で、主語と、その主語につながる動詞をすべて答えてください。',
        front: ['Ken and his sister live in Kobe and work at the same hotel.'],
        answer: '主語: Ken and his sister（二人）\n動詞1: live（in Kobe）\n動詞2: work（at the same hotel）',
        explanation: '最初の and は二人の主語を、二つ目の and は二つの動作をつないでいます。二人とも神戸に住み、同じホテルで働いています。主語が二人なので、live と work に -s は付きません。',
        examples: [['Ken and his sister live in Kobe and work at the same hotel.', 'ケンと妹は神戸に住んでいて、同じホテルで働いています。']],
      }),
      card('relative-verb-or-main-verb', 'analysis', {
        prompt: '次の文の主語全体と文の動詞を答えてください。called は文の動詞ですか？',
        front: ['The man who called you yesterday is my teacher.'],
        answer: '主語全体: The man who called you yesterday\n主語の中心: man\n主要な動詞: is\nman を修飾: who called you yesterday',
        explanation: 'called は who の後ろにあり、どの男性かを説明する部分の動詞です。文全体の動詞は yesterday の後ろの is です。The man called you yesterday. と読むと、後ろの is my teacher がつながらなくなります。',
        examples: [['The man who called you yesterday is my teacher.', '昨日あなたに電話した男性は、私の先生です。']],
      }, {
        prompt: '次の文の主語全体と文の動詞を答えてください。sells は文の動詞ですか？',
        front: ['The woman who sells bread at the market lives next to me.'],
        answer: '主語全体: The woman who sells bread at the market\n主語の中心: woman\n主要な動詞: lives\nwoman を修飾: who sells bread at the market',
        explanation: 'sells は who の後ろにあり、どの女性かを説明する部分の動詞です。文全体の動詞は market の後ろの lives です。',
        examples: [['The woman who sells bread at the market lives next to me.', '市場でパンを売っている女性は、私の隣に住んでいます。']],
      }),
      card('agree-with-the-head', 'judgment', {
        prompt: `次の文は${judge3} 主語の中心を手がかりにしてください。`,
        front: ['The children who live next door plays football every day.'],
        answer: '文法の誤りです。The children who live next door play football every day. が正しい形です。',
        explanation: '主語の中心は複数の children で、who live next door はどの子どもかを説明しています。動詞の直前の door につられず、中心の名詞に合わせて play にします。',
        examples: [['The children who live next door play football every day.', '隣に住んでいる子どもたちは毎日サッカーをします。']],
      }),
    ]),

  topic('A2', 'parsing', 'a2-parse-notices-and-messages', '短い掲示やメールの文のつながりを読み取る', 26,
    ['a2-modal-notes-and-rules', 'a2-linking-ideas-practice', 'a2-relative'], [
      card('museum-rules', 'example', {
        prompt: '次の掲示で、してはいけないことと、してよいことを整理してください。',
        front: [
          'City Museum: open 10 a.m. to 5 p.m., closed on Mondays.',
          'You must not eat or drink inside the museum, but you can use the café by the entrance.',
          'You can take photos, but please don’t use a flash.',
        ],
        answer: 'してはいけない: 館内での飲食、フラッシュを使うこと\nしてよい: 入口のそばのカフェを使うこと、写真を撮ること',
        explanation: 'must not は禁止、can は許可を表します。must not eat or drink の not は eat と drink の両方にかかるので、食べることも飲むことも禁止です。please don’t も禁止のお願いです。but の前後で、してよいこととしてはいけないことが入れ替わる点に注意しましょう。',
        examples: [['You can take photos, but please don’t use a flash.', '写真は撮れますが、フラッシュは使わないでください。']],
      }),
      card('it-and-they', 'analysis', {
        prompt: '次のレストランからのメールの It と They は、それぞれ何を指していますか？',
        front: [
          'Thank you for your booking. Your table is for four people on Friday at 7 p.m.',
          'It is next to the window.',
          'Our chefs have a special menu for families this month. They use fish from the local market.',
        ],
        answer: 'It: 予約したテーブル（Your table）\nThey: 店のシェフたち（Our chefs）',
        explanation: 'It や They はふつう、少し前に出た名詞を指します。窓のそばにあるのは予約（booking）ではなくテーブルなので、It は Your table です。They は Our chefs と families のどちらも指せますが、魚を使って料理するのはシェフなので Our chefs です。',
        examples: [['Your table is for four people. It is next to the window.', 'ご予約のテーブルは4名様用で、窓のそばです。']],
      }),
      card('so-and-because', 'analysis', {
        prompt: '次の連絡の so と because について、理由はどの部分で、その結果どうするのかを答えてください。',
        front: [
          'Hi everyone,',
          'The projector in Room 105 is broken, so tomorrow’s class will be in Room 204.',
          'Please come ten minutes early because we are going to watch a short film.',
        ],
        answer: 'so の前（理由）: 105号室のプロジェクターが壊れている\nso の後ろ（結果）: 明日の授業は204号室で行う\nbecause の後ろ（理由）: 短い映画を見る\nbecause の前（お願い）: 10分早く来る',
        explanation: 'so は前に理由、後ろに結果を置き、because は逆に後ろに理由が来ます。どちらの語でつないでいるかを見て、文のどちら側が理由かを判断しましょう。',
        examples: [['The projector in Room 105 is broken, so tomorrow’s class will be in Room 204.', '105号室のプロジェクターが壊れているので、明日の授業は204号室です。']],
      }),
      card('who-the-rule-is-for', 'analysis', {
        prompt: '次のお知らせで、金曜日までに名前を書かなければならないのは誰ですか？ 全員ですか？',
        front: [
          'School Trip to the Lake',
          'Students who want to join the trip must write their names on the list by Friday.',
          'The bus leaves at 8 a.m. Students who are not coming will have classes as usual.',
        ],
        answer: 'must の主語: Students who want to join the trip（旅行に参加したい生徒）\n全員か: いいえ。参加しない生徒は名前を書く必要がなく、いつも通り授業があります。',
        explanation: 'who want to join the trip が Students を後ろから説明し、規則が当てはまる人を絞っています。関係詞の部分まで読んでから must を読むと、誰の義務かを取り違えません。',
        examples: [['Students who want to join the trip must write their names on the list by Friday.', '旅行に参加したい生徒は、金曜日までにリストに名前を書かなければなりません。']],
      }),
      card('still-and-but', 'application', {
        prompt: '次の掲示を読んだ人が「今週はジムも使えない」と言いました。正しいですか？ 理由も答えてください。',
        front: [
          'The pool is closed this week because we are cleaning it.',
          'You can still use the gym, but it closes at 8 p.m., not 10 p.m.',
          'We are sorry for any problems this may cause.',
        ],
        answer: '正しくありません。ジムは使えます。ただし今週は、閉まる時間が午後10時ではなく8時です。',
        explanation: 'still は「プールが閉まっていても、それでも」を表し、ジムは使えると伝えています。but の後ろの it は the gym を指します。最後の this は、プールが閉まることや時間の変更のことです。',
        examples: [['You can still use the gym, but it closes at 8 p.m., not 10 p.m.', 'ジムは引き続き使えますが、閉まるのは午後10時ではなく8時です。']],
      }),
    ]),
]
