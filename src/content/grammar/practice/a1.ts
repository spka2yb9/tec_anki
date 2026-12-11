import type { GrammarTopic } from '../types'
import { practiceCard as card, practiceTopic as topic } from './builder'

export const a1Practice: GrammarTopic[] = [
  topic('A1', 'contrast', 'a1-choose-ability-habit-now', 'できること・いつもすること・今していることを選ぶ', 22,
    ['a1-can', 'a1-present-contrast'], [
      card('three-meanings', 'comparison', {
        prompt: '3つの文はレンについてそれぞれ何を伝えていますか？',
        front: ['Ren can drive.', 'Ren drives to work.', 'Ren is driving now.'],
        answer: '1つ目は運転できること、2つ目はふだん車で通勤していること、3つ目は今まさに運転していることです。',
        explanation: 'can＋動詞の原形は、運転する力があることだけを伝えます。ふだん実際に運転するかは分かりません。現在形 drives はふだん繰り返すこと、is driving は話している今の動作を表します。',
        examples: [
          ['Ren can drive, but he walks to work.', 'レンは運転できますが、歩いて通勤しています。'],
          ['Ren is driving now.', 'レンは今、運転中です。'],
        ],
      }),
      card('ask-ability-first', 'situation', {
        prompt: '友人をサイクリングに誘いたいですが、友人は自転車に乗る練習をしたことがないと聞きました。最初に確かめる質問はどれですか？',
        front: ['Do you ride a bike?', 'Can you ride a bike?', 'Are you riding a bike now?'],
        answer: 'Can you ride a bike? です。',
        explanation: '練習したことがない人には、まず乗る力があるかを確かめるので can を使います。Do you ride a bike? はふだん自転車に乗る習慣があるか、Are you riding a bike now? は今乗っている最中かを尋ねる質問です。',
        examples: [
          ['Can you ride a bike?', '自転車に乗れますか？'],
          ['Do you ride a bike?', 'ふだん自転車に乗りますか？'],
        ],
      }),
      card('can-or-do-question', 'comparison', {
        prompt: '料理はできるけれど、ふだんはしない人です。2つの質問に、それぞれ短く答えてください。',
        front: ['Can you cook?', 'Do you cook?'],
        answer: 'Can you cook? には Yes, I can.、Do you cook? には No, I don’t. と答えます。',
        explanation: 'Can you cook? は料理をする力を、Do you cook? はふだん料理をするかという習慣を尋ねています。同じ人でも、質問が違えば答えは変わります。短い答えには、質問の can や do をそのまま使うのがふつうです。',
        examples: [['I can cook, but I don’t cook very often.', '料理はできますが、あまりしません。']],
      }, {
        prompt: '運転免許はあるけれど、ふだんは運転しない人です。2つの質問に、それぞれ短く答えてください。',
        front: ['Can you drive?', 'Do you drive?'],
        answer: 'Can you drive? には Yes, I can.、Do you drive? には No, I don’t. と答えます。',
        explanation: 'Can you drive? は運転できるかを、Do you drive? はふだん運転するかを尋ねています。免許があっても運転しない人は、2つの質問に違う答えをします。',
        examples: [['I can drive, but I don’t drive in Tokyo.', '運転はできますが、東京では運転しません。']],
      }),
      card('teimasu-two-meanings', 'application', {
        prompt: '「父は今、プールで泳いでいます」と「父は毎朝、プールで泳いでいます」を、それぞれ英語にしてください。',
        answer: 'My father is swimming in the pool now. / My father swims in the pool every morning.',
        alternatives: ['My dad is swimming in the pool now. / My dad swims in the pool every morning.'],
        explanation: '日本語の「〜ています」は、今の動作にも毎朝のような習慣にも使います。英語では、今泳いでいる最中なら is swimming、毎朝くり返す習慣なら現在形 swims と形を分けます。is swimming は、ふつう今の動作を表します。',
        examples: [
          ['My father is swimming in the pool now.', '父は今、プールで泳いでいます。'],
          ['My father swims in the pool every morning.', '父は毎朝、プールで泳いでいます。'],
        ],
      }, {
        prompt: '「兄は今、ギターを弾いています」と「兄は毎晩、ギターを弾いています」を、それぞれ英語にしてください。',
        answer: 'My brother is playing the guitar now. / My brother plays the guitar every night.',
        alternatives: ['My brother is playing the guitar now. / Every night, my brother plays the guitar.'],
        explanation: '今弾いている最中なら is playing、毎晩くり返す習慣なら現在形 plays です。is playing は、ふつう今の動作を表します。日本語の「〜ています」は、英語の進行形と同じとは限りません。',
        examples: [
          ['My brother is playing the guitar now.', '兄は今、ギターを弾いています。'],
          ['My brother plays the guitar every night.', '兄は毎晩、ギターを弾いています。'],
        ],
      }),
      card('do-you-speak-japanese', 'nuance', {
        prompt: '初めて会った留学生に、日本語を話すかを聞きます。相手に失礼に聞こえにくいのはどちらですか？',
        front: ['Do you speak Japanese?', 'Can you speak Japanese?'],
        answer: 'Do you speak Japanese? です。',
        explanation: 'どの言語を使うかは、ふだんの習慣として do で尋ねるのが一般的です。Can you ...? は能力を直接尋ねるので、相手によっては「話せないと思われている」と感じることがあります。どちらも文法は正しく、Can you ...? を使う人もいます。',
        examples: [
          ['Hi, I’m Ken. Do you speak Japanese?', 'こんにちは、ケンです。日本語は話しますか？'],
          ['Can you speak Japanese?', '日本語を話せますか？'],
        ],
      }),
    ]),

  topic('A1', 'contrast', 'a1-choose-have-there-be', 'have・there is・be動詞で「ある」「いる」を言い分ける', 16,
    ['a1-there', 'a1-have-got', 'a1-place'], [
      card('three-ways-to-say-iru', 'comparison', {
        prompt: '日本語ではどれも「犬がいる」と言えますが、3つの文はそれぞれ何を伝えていますか？',
        front: ['I have a dog.', 'There is a dog in the garden.', 'The dog is in the garden.'],
        answer: '1つ目は犬を飼っていること、2つ目は庭に犬が一匹いると初めて知らせること、3つ目は話題の犬が今どこにいるかです。',
        explanation: 'have は持ち主を主語にして、持っている・飼っていることを表します。There is はどこに何があるか・いるかを新しく知らせます。The dog is ... は、どの犬か相手も分かっているときに居場所を伝えます。',
        examples: [
          ['I have a dog. It’s in the garden now.', '犬を飼っています。今は庭にいます。'],
          ['There is a dog in the garden.', '庭に犬がいます。'],
        ],
      }),
      card('borrow-a-pen', 'situation', {
        prompt: 'ペンを忘れました。隣の席の人に借りたいとき、最初に聞く質問はどちらですか？',
        front: ['Do you have a pen?', 'Is there a pen?', 'Is your pen on the desk?'],
        answer: 'Do you have a pen? です。',
        explanation: '相手が持っているかを知りたいので、you を主語にして have を使います。Is there a pen? はペンがあるかを尋ねるだけで、誰の物かは問題にしていません。Is your pen on the desk? は、相手のペンの場所を尋ねる文です。Have you got a pen? も使えます。',
        examples: [
          ['Do you have a pen?', 'ペンを持っていますか？'],
          ['Have you got a pen?', 'ペンを持っていますか？'],
        ],
      }),
      card('town-has-or-there-is', 'comparison', {
        prompt: '2つの文はどちらも「町に大きな公園がある」と言えますか？ 言える場合、何が違いますか？',
        front: ['My town has a big park.', 'There is a big park in my town.'],
        answer: 'はい、どちらも言えます。My town has ... は町の特徴として、There is ... は公園があることを知らせる言い方です。',
        explanation: 'have は人だけでなく、町や部屋を主語にして「〜がある」と言うときにも使えます。どちらの文も、公園を初めて話題にするので a big park です。話題の公園の場所なら The park is near the station. のように言います。',
        examples: [
          ['My town has a big park.', '私の町には大きな公園があります。'],
          ['The park is near the station.', 'その公園は駅の近くにあります。'],
        ],
      }),
      card('known-thing-location', 'judgment', {
        prompt: '友人から Where’s my bag? とメッセージが来ました。返信のこの文は「正しい」「文法の誤り」「文法は正しいが不自然」のどれですか？',
        front: ['There is your bag on the chair.'],
        answer: '文法は正しいが不自然です。Your bag is on the chair. か It’s on the chair. と答えます。',
        explanation: 'There is は相手の知らない物があることを知らせる形で、ふつう a ... などを続けます。どこにあるかを聞かれた your bag は、それを主語にして be 動詞＋場所で答えます。目の前で見つけて指さす There’s your bag! は自然です。',
        examples: [
          ['It’s on the chair.', '椅子の上にあるよ。'],
          ['Your bag is on the chair.', 'あなたのかばんは椅子の上にあります。'],
        ],
      }, {
        prompt: 'テーブルの上に鍵を見つけ、家族に聞きます。この文は「正しい」「文法の誤り」「文法は正しいが不自然」のどれですか？',
        front: ['There is a key on the table. Is it yours?'],
        answer: '正しいです。',
        explanation: '誰の物か分からない鍵を初めて知らせるので、There is a key が合っています。2文目の it は、その鍵を指しています。どの物か相手も分かっているなら、The key is ... のように言います。',
        examples: [['There is a key on the table. Is it yours?', 'テーブルの上に鍵があります。あなたのですか？']],
      }),
      card('info-desk-dialogue', 'cloze', {
        prompt: '観光案内所での会話です。流れに合うように、空欄に1語ずつ入れてください。',
        front: [
          'A: ___ ___ a post office near here?',
          'B: Yes. ___ ___ next to the bank.',
          'A: Thanks. ___ you ___ a map of the town?',
        ],
        answer: 'Is there a post office near here? / Yes. It is next to the bank.（There’s one next to the bank. も可） / Do you have a map of the town?（3つ目は Have you got も可）',
        explanation: '郵便局があるかを初めて尋ねるので Is there です。次の文では、その郵便局を It で受けて場所を言います。There’s one のように one で受けることもできますが、There is next to ... とはしません。地図は案内所の人が持っているかを尋ねるので Do you have です。',
        examples: [
          ['Is there a post office near here?', 'この近くに郵便局はありますか？'],
          ['Yes. It’s next to the bank.', 'はい、銀行の隣にあります。'],
        ],
      }),
    ]),

  topic('A1', 'contrast', 'a1-choose-like-forms', 'like・would like・like -ing を気持ちに合わせて選ぶ', 22,
    ['a1-like-ing', 'a1-would-like'], [
      card('answer-like-or-offer', 'comparison', {
        prompt: '2つの質問に「はい」と答えるとき、それぞれどう言いますか？',
        front: ['Do you like cooking?', 'Would you like some soup?'],
        answer: 'Do you like cooking? には Yes, I do.、Would you like some soup? には Yes, please. と答えます。',
        explanation: 'Do you like ...? はふだんの好みを尋ねる質問なので、do で答えます。Would you like ...? は今その物を勧める言い方なので、受け取るときは Yes, please. と言います。Yes, I would. も文法的には言えますが、物を勧められたときは Yes, please. がふつうです。',
        examples: [
          ['“Would you like some soup?” “Yes, please.”', '「スープはいかがですか」「はい、お願いします」'],
          ['“Do you like cooking?” “Yes, I do.”', '「料理をするのは好きですか」「はい、好きです」'],
        ],
      }),
      card('order-not-preference', 'judgment', {
        prompt: 'カフェで注文を聞かれ、B のように答えました。「正しい」「文法の誤り」「文法は正しいが意図とずれる」のどれですか？',
        front: ['A: What would you like?', 'B: I like coffee.'],
        answer: '文法は正しいが意図とずれます。I’d like a coffee, please. のように答えます。',
        explanation: 'I like coffee. は「コーヒーが好きです」という好みの話で、注文になりません。今欲しい物を頼むときは I’d like ... を使います。A coffee, please. と短く言うこともできます。',
        examples: [
          ['I’d like a coffee, please.', 'コーヒーを一つお願いします。'],
          ['A coffee, please.', 'コーヒーを一つください。'],
        ],
      }, {
        prompt: '友人の家で飲み物を聞かれ、B のように答えました。「正しい」「文法の誤り」「文法は正しいが意図とずれる」のどれですか？',
        front: ['A: Tea or juice?', 'B: I like juice.'],
        answer: '文法は正しいが意図とずれます。Juice, please. のように答えます。',
        explanation: '今どちらを飲むかを聞かれているので、好みを話す I like juice. は返事としてずれています。Juice, please. や I’d like juice, please. で、今欲しい方を伝えます。',
        examples: [['“Tea or juice?” “Juice, please.”', '「紅茶とジュース、どっちにする？」「ジュースをお願い」']],
      }),
      card('decline-without-dislike', 'situation', {
        prompt: 'お腹がいっぱいで、勧めを断りたい B の返事です。この断り方を避けた方がよいのはなぜですか？',
        front: ['A: Would you like some cake?', 'B: No, I don’t like it.'],
        answer: 'ケーキが好きではないという意味になり、勧めてくれた相手に失礼に聞こえるからです。No, thank you. I’m full. などと断ります。',
        explanation: 'like は好みを表すので、I don’t like it. は「それが好きではない」という評価になります。勧めを断るときは No, thank you. とお礼を言い、必要なら I’m full. のように理由を添えます。',
        examples: [['No, thank you. I’m full.', 'いいえ、結構です。お腹がいっぱいなんです。']],
      }),
      card('like-ing-then-offer', 'cloze', {
        prompt: '会話の流れに合うように空欄を埋めてください。（ ）の動詞は形を変えてかまいません。',
        front: [
          'A: Do you like ___ (bake)?',
          'B: Yes, I love it. I bake bread every Sunday.',
          'A: I have some cake here. ___ you ___ some?',
          'B: Yes, please!',
        ],
        answer: '1つ目は baking（Do you like baking?）、2つ目は Would you like some? です。',
        explanation: '1つ目はふだん好きな活動なので、like の後ろに -ing 形を置きます。bake は e で終わるので、e を取って baking です。2つ目は、手元のケーキを今勧めているので Would you like を使います。',
        examples: [
          ['Do you like baking?', 'お菓子やパンを焼くのは好きですか？'],
          ['I have some cake here. Would you like some?', 'ここにケーキがあるんです。少しいかがですか？'],
        ],
      }),
      card('love-and-order', 'application', {
        prompt: 'パン屋で店員と話しています。「クロワッサンが大好きなんです。2つください」と英語で言ってください。',
        answer: 'I love croissants. I’d like two, please.',
        alternatives: ['I really like croissants. Two, please.', 'I love croissants. Can I have two, please?'],
        explanation: '「大好き」はふだんの好みなので love や like を使い、クロワッサン全般の話なので複数形 croissants にします。「2つください」は今の注文なので I’d like ... を使います。',
        examples: [['I love croissants. I’d like two, please.', 'クロワッサンが大好きなんです。2つください。']],
      }),
    ]),

  topic('A1', 'composition', 'a1-compose-self-and-daily-life', '自己紹介と日常を短い英文にする', 26,
    ['a1-sentence-transfer', 'a1-agreement-transfer', 'a1-can', 'a1-there', 'a1-past-questions'], [
      card('subject-and-verbs-first', 'structure', {
        prompt: '「姉は神戸に住んでいて、毎日電車で仕事に行きます」を英語にします。まず主語と動詞を英語で決めてください。',
        answer: '主語は My sister、動詞は lives と goes です。My sister lives in Kobe and goes to work by train every day.',
        explanation: '先に「誰が」「どうする」を決めると、語順と動詞の形を間違えにくくなります。主語が姉一人なので、2つの動詞の両方に -s を付けます。日本語の「〜ていて」は and でつなぎ、同じ主語は繰り返しません。',
        examples: [['My sister lives in Kobe and goes to work by train every day.', '姉は神戸に住んでいて、毎日電車で仕事に行きます。']],
      }),
      card('brother-can-i-cant', 'composition', {
        prompt: '「兄はギターを弾けますが、私は弾けません」を英語で表現してください。',
        answer: 'My brother can play the guitar, but I can’t.',
        alternatives: ['My older brother can play the guitar, but I can’t.', 'My brother can play the guitar, but I can’t play it.'],
        explanation: '弾く力があるかの話なので can を使います。can の後ろは play のままです。後半は play the guitar を繰り返さず、I can’t で終えるのが自然です。日本語の「〜が」に当たる but で2つの文をつなぎます。',
        examples: [['My brother can play the guitar, but I can’t.', '兄はギターを弾けますが、私は弾けません。']],
      }, {
        prompt: '「母は車を運転できますが、父はできません」を英語で表現してください。',
        answer: 'My mother can drive, but my father can’t.',
        alternatives: ['My mum can drive, but my dad can’t.'],
        explanation: '運転できるかという能力の話なので can を使います。後半は drive を繰り返さず、my father can’t で終えられます。主語が変わるので、but の後ろに my father を置きます。',
        examples: [['My mother can drive, but my father can’t.', '母は車を運転できますが、父はできません。']],
      }),
      card('room-two-windows', 'composition', {
        prompt: '「私の部屋には窓が2つありますが、テレビはありません」を英語で表現してください。',
        answer: 'There are two windows in my room, but there isn’t a TV.',
        alternatives: ['My room has two windows, but it doesn’t have a TV.', 'There are two windows in my room, but there’s no TV.'],
        explanation: '「〜には…がある」は、There are ... in my room か、部屋を主語にした My room has ... で言えます。In my room has ... とすると、has の主語がなくなります。窓は2つなので are と windows、テレビは1台もないので isn’t a TV です。',
        examples: [
          ['There are two windows in my room, but there isn’t a TV.', '私の部屋には窓が2つありますが、テレビはありません。'],
          ['My room has two windows, but it doesn’t have a TV.', '私の部屋には窓が2つありますが、テレビはありません。'],
        ],
      }),
      card('home-all-day', 'composition', {
        prompt: '「昨日は出かけずに、一日中家にいました」を英語で表現してください。',
        answer: 'I didn’t go out yesterday. I was at home all day.',
        alternatives: ['I stayed at home all day yesterday. I didn’t go out.', 'I was at home all day yesterday. I didn’t go out.'],
        explanation: '「家にいた」は状態なので、be 動詞の過去形を使って was at home とします。「出かけなかった」は動作の否定なので didn’t go out です。日本語の「〜ずに」を一文に詰め込まず、2文に分けると作りやすくなります。',
        examples: [['I didn’t go out yesterday. I was at home all day.', '昨日は出かけずに、一日中家にいました。']],
      }),
      card('father-makes-coffee', 'composition', {
        prompt: '「父は料理ができませんが、毎朝私たちにコーヒーをいれてくれます」を英語で表現してください。',
        answer: 'My father can’t cook, but he makes coffee for us every morning.',
        alternatives: ['My father can’t cook, but he makes us coffee every morning.', 'My dad can’t cook, but every morning he makes coffee for us.'],
        explanation: '前半は能力なので can’t cook、後半は毎朝の習慣なので現在形 makes です。「〜てくれます」にそのまま当たる語はないので、for us で誰のためかを示します。but の後ろも he を置いて文にすると分かりやすくなります。',
        examples: [['My father can’t cook, but he makes coffee for us every morning.', '父は料理ができませんが、毎朝私たちにコーヒーをいれてくれます。']],
      }),
    ]),

  topic('A1', 'l1-errors', 'a1-error-nouns-and-articles', '名詞の数と冠詞の抜けに気づく', 13,
    ['a1-articles', 'a1-nouns', 'a1-adjectives', 'a1-present-habits-and-facts'], [
      card('what-english-nouns-show', 'comparison', {
        prompt: '日本語ではどれも「りんごを持っています」です。3つの文はりんごについてそれぞれ何を伝えていますか？',
        front: ['I have an apple.', 'I have apples.', 'I have the apple.'],
        answer: '1つ目はりんごを一つ、2つ目はりんごを複数持っていること、3つ目はどれか分かっている一つのりんご（たとえば話題にしていたもの）を持っていることです。',
        explanation: '日本語の「りんご」は、数も「どの」も言わずに使えます。英語の数えられる名詞は、an・-s・the などで毎回それを示します。I have apple. のように何も付けない形は、ふつう使いません。',
        examples: [
          ['I have an apple.', 'りんごを一つ持っています。'],
          ['I have the apple. It’s in my bag.', 'そのりんごは私が持っています。かばんの中です。'],
        ],
      }),
      card('like-dogs-plural', 'correction', {
        prompt: '「私は犬（という動物）が好きです」と言いたい文です。誤りを見つけて直してください。',
        front: ['I like dog.'],
        answer: 'I like dogs.',
        explanation: 'dog は数えられる名詞なので、何も付けない単数形のままでは使いません。犬という動物全体が好きなときは、複数形 dogs を使うのがふつうです。日本語の「犬が好き」には数の区別がないため、dog のまま書きやすい誤りです。',
        examples: [['I like dogs. My sister likes cats.', '私は犬が好きです。姉は猫が好きです。']],
      }, {
        prompt: '「娘はりんごが好きです」と言いたい文です。誤りを見つけて直してください。',
        front: ['My daughter likes apple.'],
        answer: 'My daughter likes apples.',
        explanation: 'apple は数えられる名詞です。りんご全般が好きだと言うときは、複数形 apples を使うのがふつうです。likes の -s は主語の My daughter に合わせた形で、正しく使えています。',
        examples: [['My daughter likes apples.', '娘はりんごが好きです。']],
      }),
      card('car-and-bikes', 'correction', {
        prompt: '「姉は古い車を1台と自転車を2台持っています」と言いたい文です。誤りをすべて見つけて直してください。',
        front: ['My sister has old car and two bike.'],
        answer: 'My sister has an old car and two bikes.',
        explanation: '誤りは2か所です。一台の car には冠詞が必要で、直後の old が母音の音で始まるので an にします。two の後ろは複数形 bikes です。日本語の「古い車」「自転車2台」には a や -s に当たる語がないので、抜けやすくなります。',
        examples: [['My sister has an old car and two bikes.', '姉は古い車を1台と自転車を2台持っています。']],
      }),
      card('nationality-without-a', 'judgment', {
        prompt: '自己紹介の文です。「正しい」「文法の誤り」「文法は正しいが不自然」のどれですか？ 理由も答えてください。',
        front: ['I’m a Japanese.'],
        answer: '文法は正しいが不自然です。I’m Japanese. と言います。',
        explanation: '国籍はふつう形容詞の Japanese で表し、I’m Japanese. と言います。名詞の Japanese（日本人）もあるので文法の誤りとまでは言えませんが、a Japanese は人を分類するように聞こえ、失礼に感じる人もいます。「日本人です」の「人」につられて a を付けやすい形です。',
        examples: [['I’m Japanese. I’m from Nagoya.', '私は日本人です。名古屋の出身です。']],
      }),
      card('children-and-a-dog', 'judgment', {
        prompt: '家族を紹介する文です。「正しい」「文法の誤り」「文法は正しいが不自然」のどれですか？ 理由も答えてください。',
        front: ['We have two children and a dog.'],
        answer: '正しいです。',
        explanation: 'children は child の複数形で、-s を付けずに形が変わる名詞です。犬は一匹なので a dog です。日本語の「子ども」「犬」は数で形が変わらないので、英語では名詞ごとに数と a の有無を確かめます。',
        examples: [['We have two children and a dog.', '私たちには子どもが2人いて、犬を1匹飼っています。']],
      }),
    ]),

  topic('A1', 'l1-errors', 'a1-error-direct-translation', '日本語の語順や助詞をそのまま英語にしない', 18,
    ['a1-place', 'a1-there', 'a1-prepositions-around-us', 'a1-wh-questions'], [
      card('go-home-without-to', 'comparison', {
        prompt: 'どちらも「〜に行く・帰る」の文です。home の前に to がないのはなぜですか？',
        front: ['I go to school at eight.', 'I go home at six.'],
        answer: 'home が「家へ」という向きの意味まで含むので、to を付けないからです。',
        explanation: 'school は場所を表す名詞なので、向かう先を to で示します。home は go や come の後ろで「家へ」を表すので、to は要りません。日本語の「家に」の「に」を to にすると、I go to home. という誤りになります。家にいるなら at home です。',
        examples: [
          ['I go home at six.', '私は6時に家に帰ります。'],
          ['I’m at home now.', '今、家にいます。'],
        ],
      }),
      card('listen-to-music', 'correction', {
        prompt: '「私は車の中でよく音楽を聞きます」と言いたい文です。誤りを見つけて直してください。',
        front: ['I often listen music in the car.'],
        answer: 'I often listen to music in the car.',
        explanation: 'listen は「耳を傾ける」という意味で、聞く対象は to の後ろに置きます。日本語の「音楽を聞く」の「を」につられて、to を落としやすくなります。often を動詞の前に置く位置は正しいです。',
        examples: [['I often listen to music in the car.', '私は車の中でよく音楽を聞きます。']],
      }),
      card('where-without-in', 'correction', {
        prompt: '相手の住んでいる所を尋ねる文です。誤りを見つけて直してください。',
        front: ['Where do you live in?'],
        answer: 'Where do you live?',
        explanation: 'Where は「どこに」という意味を含むので、in は要りません。「どこに住んでいますか」の「に」を in にしやすい誤りです。答えでは I live in Osaka. と in を使います。Which city ... in? のように名詞で尋ねるときや、「どこから」を表す Where are you from? の from は残します。',
        examples: [
          ['“Where do you live?” “I live in Osaka.”', '「どこに住んでいますか」「大阪に住んでいます」'],
          ['Which city do you live in?', 'どの都市に住んでいますか？'],
        ],
      }),
      card('in-this-hotel-has', 'correction', {
        prompt: '「このホテルにはプールがあります」と言いたい文です。誤りを見つけて直してください。',
        front: ['In this hotel has a pool.'],
        answer: 'This hotel has a pool.',
        alternatives: ['There is a pool in this hotel.'],
        explanation: '日本語の「このホテルには」をそのまま In this hotel にすると、has の主語がなくなります。in のような前置詞で始まるまとまりは、ふつう主語になりません。ホテルを主語にして has を使うか、There is ... で言います。',
        examples: [
          ['This hotel has a pool.', 'このホテルにはプールがあります。'],
          ['There is a pool in this hotel.', 'このホテルにはプールがあります。'],
        ],
      }),
      card('near-without-from', 'judgment', {
        prompt: '「私の家は駅から近いです」と言いたい文です。「正しい」「文法の誤り」「文法は正しいが不自然」のどれですか？',
        front: ['My house is near from the station.'],
        answer: '文法の誤りです。My house is near the station. と言います。',
        explanation: 'near は「〜の近くに」という意味で、後ろに場所を直接置きます。日本語の「駅から近い」の「から」につられて、from を入れやすい誤りです。「遠い」と言うときは、far from the station のように from を使います。',
        examples: [['My house is near the station.', '私の家は駅から近いです。']],
      }, {
        prompt: '「私の家は駅から遠いです」と言いたい文です。「正しい」「文法の誤り」「文法は正しいが不自然」のどれですか？',
        front: ['My house is far from the station.'],
        answer: '正しいです。',
        explanation: 'far は「遠い」という意味で、どこから遠いかを from で示します。near the station（駅の近く）とは違い、far の後ろには from が必要です。日本語の「から」が英語に出るかどうかは、語によって変わります。',
        examples: [['My house is far from the station.', '私の家は駅から遠いです。']],
      }),
    ]),

  topic('A1', 'l1-errors', 'a1-error-questions-and-answers', '疑問文の語順と短い答え方の誤りを直す', 28,
    ['a1-do-questions', 'a1-wh-questions', 'a1-dialogue-answering'], [
      card('answer-do-question', 'comparison', {
        prompt: 'Do you like sushi? への「はい」の答えとして、文法的に正しいものをすべて選んでください。',
        front: ['Yes, I do.', 'Yes, I like.', 'Yes, I like it.'],
        answer: 'Yes, I do. と Yes, I like it. です。',
        explanation: 'like は「何が」好きかを後ろに置く動詞なので、Yes, I like. では文が終わりません。短く答えるなら、質問の do を使って Yes, I do. と言います。日本語は「はい、好きです」と「それが」を言わずに済むため、like で止めやすくなります。',
        examples: [
          ['“Do you like sushi?” “Yes, I do.”', '「お寿司は好きですか」「はい、好きです」'],
          ['Yes, I like it very much.', 'はい、とても好きです。'],
        ],
      }),
      card('wh-question-word-order', 'correction', {
        prompt: '「あなたのお姉さんはどこで働いていますか？」と尋ねる文です。誤りを見つけて直してください。',
        front: ['Where your sister works?'],
        answer: 'Where does your sister work?',
        explanation: '疑問詞の後ろは does＋主語＋動詞の原形の順にします。does があるので、works は work に戻します。日本語は文の最後に「か」を付けるだけで質問になるため、ふつうの文の語順のまま書きやすい誤りです。',
        examples: [['Where does your sister work?', 'あなたのお姉さんはどこで働いていますか？']],
      }, {
        prompt: '「お父さんは何時に起きますか？」と尋ねる文です。誤りを見つけて直してください。',
        front: ['What time your father gets up?'],
        answer: 'What time does your father get up?',
        explanation: 'What time の後ろに does を置き、主語 your father、動詞の原形 get up と続けます。does があるので、gets の -s は取ります。',
        examples: [['What time does your father get up?', 'お父さんは何時に起きますか？']],
      }),
      card('what-do-you-think', 'correction', {
        prompt: '新しいかばんを見せて、相手の意見を聞きたい場面です。誤りを見つけて直してください。',
        front: ['How do you think?'],
        answer: 'What do you think?',
        explanation: '相手の考えの中身を尋ねるときは What を使います。日本語の「どう思う？」の「どう」を How にしやすいですが、How do you think? は「どうやって考えるのか」と方法を尋ねるように聞こえます。',
        examples: [['This is my new bag. What do you think?', 'これ、新しいかばんなんだ。どう思う？']],
      }),
      card('like-is-a-verb', 'correction', {
        prompt: '「あなたは猫が好きですか？」と尋ねたい文です。誤りを見つけて直してください。',
        front: ['Are you like cats?'],
        answer: 'Do you like cats?',
        explanation: '日本語は「好きです」と「です」で終わるため、be 動詞を使いたくなります。しかし like は「好む」という動詞なので、質問は Do で作ります。Are you like ...? は「〜に似ていますか」という別の意味に取られます。',
        examples: [['“Do you like cats?” “Yes, I love them.”', '「猫は好きですか」「はい、大好きです」']],
      }),
      card('short-answer-and-verb', 'correction', {
        prompt: '会話の中の誤りをすべて見つけて直してください。',
        front: ['A: Does your brother work in Tokyo?', 'B: No, he isn’t. He work in Osaka.'],
        answer: 'A の質問は正しいです。B を No, he doesn’t. He works in Osaka. に直します。',
        explanation: 'Does で聞かれたので、短い答えも does を使って No, he doesn’t. とします。日本語の「いいえ、違います」につられて isn’t にしやすいですが、isn’t は be 動詞の質問への答えです。2文目は主語が he で今の事実なので works にします。',
        examples: [['“Does your brother work in Tokyo?” “No, he doesn’t. He works in Osaka.”', '「お兄さんは東京で働いていますか」「いいえ。大阪で働いています」']],
      }),
    ]),

  topic('A1', 'l1-errors', 'a1-error-verb-forms', '主語と時に合わせた動詞の形を自分で点検する', 24,
    ['a1-third-person', 'a1-past', 'a1-explicit-subjects', 'a1-can'], [
      card('three-checks', 'example', {
        prompt: '3つの動詞 works・speak・studied の形は、それぞれ何に合わせて決まっていますか？',
        front: ['My brother works in Tokyo. He can speak Chinese. He studied it in Beijing.'],
        answer: 'works は主語 My brother（一人）と今の事実、speak は直前の can、studied は過去の出来事に合わせています。',
        explanation: '動詞を点検するときは、主語は誰か（一人なら -s）、can などの後ろか（原形）、いつの話か（過去なら過去形）を確かめます。日本語の動詞は主語によって形が変わらないので、主語の確認は特に忘れやすい点です。',
        examples: [
          ['My brother works in Tokyo. He can speak Chinese.', '兄は東京で働いています。中国語を話せます。'],
          ['He studied it in Beijing.', '兄は北京で中国語を勉強しました。'],
        ],
      }),
      card('two-verbs-two-s', 'correction', {
        prompt: '「父は6時に起きて、朝食を作ります」と言いたい文です。誤りをすべて見つけて直してください。',
        front: ['My father get up at six and make breakfast.'],
        answer: 'My father gets up at six and makes breakfast.',
        explanation: '主語は My father の一人なので、get と make の両方に -s が必要です。and の後ろの動詞も同じ主語に合わせます。日本語の動詞は主語で形が変わらないため、2つ目の動詞の -s は特に抜けやすいです。',
        examples: [['My father gets up at six and makes breakfast.', '父は6時に起きて、朝食を作ります。']],
      }, {
        prompt: '「エマは駅の近くに住んでいて、歩いて仕事に行きます」と言いたい文です。誤りをすべて見つけて直してください。',
        front: ['Emma live near the station and walk to work.'],
        answer: 'Emma lives near the station and walks to work.',
        explanation: '主語は Emma の一人なので、live と walk の両方に -s を付けます。and でつないだ2つ目の動詞も同じ主語 Emma に合わせます。',
        examples: [['Emma lives near the station and walks to work.', 'エマは駅の近くに住んでいて、歩いて仕事に行きます。']],
      }),
      card('can-and-habit', 'correction', {
        prompt: '「ケンは料理ができて、毎日夕食を作ります」と言いたい文です。誤りをすべて見つけて直してください。',
        front: ['Ken can cooks, and he cook dinner every day.'],
        answer: 'Ken can cook, and he cooks dinner every day.',
        explanation: 'can の後ろは主語が誰でも原形なので、cooks を cook にします。一方、2つ目の文には can がなく、主語 he の習慣なので cook に -s を付けます。日本語の「できる」「作ります」は主語で形が変わらないので、英語では動詞ごとに -s の有無を確かめます。',
        examples: [['Ken can cook, and he cooks dinner every day.', 'ケンは料理ができて、毎日夕食を作ります。']],
      }),
      card('missing-subject-in-writing', 'correction', {
        prompt: '英語の授業で書いた日記の一部です。誤りを見つけて直してください。',
        front: ['I went to a new café yesterday. I had lunch there. Was very good.'],
        answer: 'I went to a new café yesterday. I had lunch there. It was very good.',
        explanation: '3文目に主語がありません。日本語では「すごくよかった」と主語を言わずに済みますが、英語のふつうの文では主語が必要です。前の文の内容を It で受けて、It was very good. とします。',
        examples: [['I went to a new café yesterday. I had lunch there. It was very good.', '昨日、新しいカフェに行きました。そこで昼食を食べました。すごくよかったです。']],
      }),
      card('correct-mixed-forms', 'judgment', {
        prompt: 'この文は「正しい」「文法の誤り」「文法は正しいが不自然」のどれですか？ 理由も答えてください。',
        front: ['Ken doesn’t drink coffee, but he likes tea.'],
        answer: '正しいです。',
        explanation: 'doesn’t の後ろは原形なので drink で正しく、but の後ろは does のない肯定文なので、主語 he に合わせて likes になります。同じ主語でも、doesn’t があるかどうかで -s の有無が変わります。日本語の動詞は主語や否定で形が変わらないので、英語では文ごとに確かめます。',
        examples: [['Ken doesn’t drink coffee, but he likes tea.', 'ケンはコーヒーは飲みませんが、紅茶は好きです。']],
      }),
    ]),

  topic('A1', 'l1-errors', 'a1-error-or-unnatural', '文法の誤りと、意味がずれる英文を見分ける', 26,
    ['a1-would-like', 'a1-be-sentences', 'a1-sentence-transfer'], [
      card('i-am-curry', 'concept', {
        prompt: 'レストランで「私はカレーです」と注文するつもりで、こう言いました。これは文法の誤りですか？',
        front: ['I am curry.'],
        answer: '文の形（主語＋be 動詞＋名詞）は正しいですが、「私＝カレー」という意味になり、意図とずれます。I’d like the curry, please. と言います。',
        explanation: '日本語の「私はカレー」の「は」は、「私について言えば」という意味でも使えます。英語の I am ... は主語が何者か・どんな状態かを表すので、注文には使いません。料理が運ばれて Who’s the curry? と聞かれたときに、I’m the curry. と答えることはあります。',
        examples: [
          ['I’d like the curry, please.', 'カレーをお願いします。'],
          ['The curry, please.', 'カレーをください。'],
        ],
      }),
      card('age-years-old', 'judgment', {
        prompt: 'この文は「正しい」「文法の誤り」「文法は正しいが不自然」のどれですか？ 理由も答えてください。',
        front: ['My father is 45 years and my mother is 43 years old.'],
        answer: '文法の誤りです。My father is 45 years old and my mother is 43 years old. と直します（My father is 45 and my mother is 43. も可）。',
        explanation: '年齢は数だけを言うか、years old まで付けて言います。years で止めると年齢の言い方になりません。「45歳」の「歳」を years だけで表そうとすると起きやすい誤りです。一つの文の中でも、years で止めた所を見分けます。',
        examples: [['My father is 45 years old and my mother is 43 years old.', '父は45歳で、母は43歳です。']],
      }),
      card('my-sister-and-i', 'judgment', {
        prompt: 'この文は「正しい」「文法の誤り」「文法は正しいが不自然」のどれですか？ 理由も答えてください。',
        front: ['I and my sister live in Kobe.'],
        answer: '文法は正しいが不自然です。My sister and I live in Kobe. と言います。',
        explanation: '自分とほかの人を並べて主語にするときは、ほかの人を先に、I を最後に置くのがふつうです。日本語の「私と妹は」の順のまま書くと、この形になります。live に -s がないのは、主語が二人だからで、正しい形です。',
        examples: [['My sister and I live in Kobe.', '妹と私は神戸に住んでいます。']],
      }, {
        prompt: 'この文は「正しい」「文法の誤り」「文法は正しいが不自然」のどれですか？ 理由も答えてください。',
        front: ['I and Ken are good friends.'],
        answer: '文法は正しいが不自然です。Ken and I are good friends. と言います。',
        explanation: '自分を含めて二人を主語にするときは、相手の名前を先に、I を最後に置くのがふつうです。are は主語が二人なので正しい形です。',
        examples: [['Ken and I are good friends.', 'ケンと私は仲のよい友達です。']],
      }),
      card('people-in-my-family', 'judgment', {
        prompt: '家族の人数を伝える文です。「正しい」「文法の誤り」「文法は正しいが不自然」のどれですか？',
        front: ['There are five people in my family.'],
        answer: '正しいです。',
        explanation: 'people は person の複数形なので、-s を付けずに are で受けます。家族の人数はこのように There are ... in my family. と言えます。直訳して My family is five people. とすると、不自然な文になります。',
        examples: [['There are five people in my family.', '私の家族は5人です。']],
      }),
      card('hungry-three-ways', 'application', {
        prompt: '「お腹がすいた」と伝えたい3つの文を、「正しい」「文法の誤り」「文法は正しいが不自然」に分けてください。',
        front: ['I’m hungry.', 'I hungry.', 'My stomach is empty.'],
        answer: 'I’m hungry. は正しい、I hungry. は文法の誤り、My stomach is empty. は文法は正しいが不自然です。',
        explanation: 'hungry は状態を表す形容詞なので、be 動詞の am が必要です。My stomach is empty. は「胃が空だ」という説明で、空腹を伝えるふだんの言い方は I’m hungry. です。日本語の「お腹が」を主語にすると、この形になりやすいです。',
        examples: [['I’m hungry.', 'お腹がすきました。']],
      }),
    ]),

  topic('A1', 'spoken', 'a1-spoken-missing-words', '会話で省かれた語を補って理解する', 22,
    ['a1-explicit-subjects', 'a1-would-like', 'a1-progressive'], [
      card('ready-without-are-you', 'concept', {
        prompt: '出かける前に、友人が Ready? と聞きました。省かれている語を補って、完全な文にしてください。',
        front: ['A: Ready?', 'B: Yes. Let’s go.'],
        answer: 'Are you ready?',
        explanation: '親しい相手との会話では、場面から分かる文の初めの語（ここでは Are you）を省くことがあります。「ふつうの英文では主語を示す」という決まりは変わりません。作文や改まった場面では、省かずに Are you ready? と言います。',
        examples: [['“Are you ready?” “Yes. Let’s go.”', '「準備できた？」「うん、行こう」']],
      }),
      card('sounds-good-that', 'example', {
        prompt: 'B の Sounds good. で、sounds に -s が付いているのはなぜですか？ 省かれた主語から考えてください。',
        front: ['A: Let’s have lunch at twelve.', 'B: Sounds good.'],
        answer: '省かれた主語が That（A の提案）で、一つの事柄だからです。元の文は That sounds good. です（It sounds good. とも言います）。',
        explanation: 'sound good は「よさそうに聞こえる」という意味です。主語の That は省かれても動詞の -s は残るので、残った動詞の形が、何が省かれたかの手がかりになります。提案に「いいね」と応じるときの言い方です。',
        examples: [['That sounds good.', 'それはいいですね。']],
      }),
      card('noun-only-offer', 'situation', {
        prompt: '友人の家で、ポットを持った友人に Coffee? と聞かれました。省略のない文にすると、どんな質問ですか？',
        answer: 'Would you like some coffee? のような、コーヒーを勧める質問です。',
        explanation: '名詞だけを上がり調子で言うと、「〜はどう？」と勧める質問になります。ポットを持っている場面から意味が分かるので、Would you like some が省かれています。受けるなら Yes, please.、断るなら No, thanks. と答えます。',
        examples: [
          ['“Coffee?” “Yes, please.”', '「コーヒー飲む？」「うん、お願い」'],
          ['Would you like some coffee?', 'コーヒーはいかがですか？'],
        ],
      }),
      card('going-home-progressive', 'example', {
        prompt: '夕方、コートを着た同僚に Going home? と聞かれました。going の形から、省かれた語を補ってください。',
        answer: 'Are you going home?',
        explanation: '-ing 形が残っているので、元は be 動詞＋-ing の進行形の文だと分かります。目の前の相手に話しかけているので、省かれたのは Are you です。答えるときは Yes, I am. のように短く返せます。',
        examples: [['“Are you going home?” “Yes, I am.”', '「帰るところ？」「うん、そうだよ」']],
      }, {
        prompt: '夜、まだ机に向かっている同僚に Working late? と聞かれました。working の形から、省かれた語を補ってください。',
        answer: 'Are you working late?',
        explanation: 'working が -ing 形なので、元は進行形の文です。相手に話しかけているので、省かれたのは Are you です。late は「遅くまで」という意味です。',
        examples: [['“Are you working late?” “Yes, I am.”', '「遅くまで仕事？」「うん、そうなんだ」']],
      }),
      card('write-full-sentences', 'application', {
        prompt: '先生へのメールに、会話のような省略を使ってしまいました。省かれた語を補って、メールに合う文に直してください。',
        front: ['Sorry. Not well today. Can’t come to class.'],
        answer: 'I’m sorry. I’m not well today. I can’t come to class.',
        explanation: '会話やメモでは主語や be 動詞を省くことがありますが、先生や仕事の相手へのメールでは省かずに書きます。Sorry. は単独でも使えますが、メールでは I’m sorry. の方がていねいです。Not well today. には I’m、Can’t come には I が抜けています。',
        examples: [['I’m sorry. I’m not well today. I can’t come to class.', 'すみません。今日は体調が悪いので、授業に出られません。']],
      }),
    ]),

  topic('A1', 'spoken', 'a1-spoken-short-replies', '短く答えて、相手にも聞き返す', 28,
    ['a1-dialogue-answering', 'a1-be-questions', 'a1-do-questions'], [
      card('information-only-answer', 'concept', {
        prompt: 'Where are you from? に Japan. とだけ答えました。失礼な答え方ですか？ 省かれた語も答えてください。',
        front: ['A: Where are you from?', 'B: Japan.'],
        answer: '失礼ではありません。I’m from Japan. の I’m from を省いた、自然な答え方です。',
        explanation: 'Where や What などの疑問詞で聞かれたら、知りたい情報だけを答えることがよくあります。I’m from Japan. と文で答えてもかまいません。Are you from Japan? のような Yes/No の質問には、Yes, I am. のように答えます。',
        examples: [
          ['“Where are you from?” “Japan.”', '「どちらの出身ですか」「日本です」'],
          ['I’m from Japan.', '日本の出身です。'],
        ],
      }),
      card('me-too-me-neither', 'comparison', {
        prompt: '2つの発言に「私も」と同意するとき、それぞれ何と言いますか？',
        front: ['I’m tired.', 'I’m not tired.'],
        answer: 'I’m tired. には Me too.、I’m not tired. には Me neither. と言います。',
        explanation: 'Me too. は I’m tired, too. を短くした会話の言い方です。否定の文に「私も〜ない」と同意するときは Me neither. を使います。日本語ではどちらも「私も」ですが、英語は肯定か否定かで言い方を変えます。どちらも会話で使うくだけた言い方です。',
        examples: [
          ['“I’m hungry.” “Me too.”', '「お腹すいた」「私も」'],
          ['“I don’t like coffee.” “Me neither.”', '「コーヒーは好きじゃない」「私も」'],
        ],
      }),
      card('and-you-asks-back', 'example', {
        prompt: 'B の And you? は、A に何を尋ねていますか？ 省かれた語を補った文で答えてください。',
        front: ['A: How are you?', 'B: Fine, thanks. And you?'],
        answer: 'And how are you? と、A の調子を尋ねています。',
        explanation: '相手と同じ質問を返すときは、くり返す部分を省いて And you? と言えます。B の Fine, thanks. も、I’m fine, thanks. の I’m を省いた形です。答えたあとに聞き返すと、相手も話しやすくなります。',
        examples: [['“How are you?” “Fine, thanks. And you?”', '「元気？」「元気だよ、ありがとう。あなたは？」']],
      }),
      card('no-contraction-at-end', 'judgment', {
        prompt: 'B の返事は「正しい」「文法の誤り」「文法は正しいが不自然」のどれですか？ 理由も答えてください。',
        front: ['A: Is this your umbrella?', 'B: Yes, it’s.'],
        answer: '文法の誤りです。Yes, it is. と言います。',
        explanation: '短い答えの最後に be 動詞が来るときは、it’s のように縮めません。最後の is は強めに言うので、縮めた形にできないのです。Yes, it’s mine. のように後ろに語が続けば縮められます。No, it isn’t. のような否定の短縮は使えます。',
        examples: [
          ['“Is this your umbrella?” “Yes, it is.”', '「これはあなたの傘ですか」「はい、そうです」'],
          ['Yes, it’s mine.', 'はい、私のです。'],
        ],
      }),
      card('ask-back-with-can', 'application', {
        prompt: 'Can you ski? と聞かれました。「うん、できるよ。君は？」を、質問と同じ can を使って英語で言ってください。',
        answer: 'Yes, I can. Can you?',
        alternatives: ['Yes, I can. And you?'],
        explanation: '短い答えは質問の can を使って Yes, I can. です。聞き返すときも ski をくり返さず、Can you? と言えます。Do you ...? の質問なら Do you?、Are you ...? なら Are you? と、質問の最初の語を使います。',
        examples: [['“Can you ski?” “Yes, I can. Can you?”', '「スキーできる？」「うん、できるよ。君は？」']],
      }, {
        prompt: 'Do you play golf? と聞かれました。「ううん、しないよ。あなたは？」を、質問と同じ do を使って英語で言ってください。',
        answer: 'No, I don’t. Do you?',
        alternatives: ['No, I don’t. And you?'],
        explanation: '短い答えは質問の do を使って No, I don’t. です。聞き返すときも play golf をくり返さず、Do you? とだけ言えます。',
        examples: [['“Do you play golf?” “No, I don’t. Do you?”', '「ゴルフはする？」「ううん、しないよ。あなたは？」']],
      }),
    ]),

  topic('A1', 'nuance', 'a1-nuance-direct-or-polite', '命令文・Can you・would like で印象を調整する', 20,
    ['a1-imperative', 'a1-can-requests', 'a1-would-like', 'a1-intensity'], [
      card('three-requests', 'nuance', {
        prompt: '同僚に、この箱を運んでほしいです。3つの頼み方のうち、ふつう一番やわらかく聞こえるのはどれですか？',
        front: ['Carry this box.', 'Please carry this box.', 'Can you carry this box, please?'],
        answer: 'Can you carry this box, please? です。',
        explanation: '命令文は please を付けても「〜してください」という指示の形です。Can you ...? は相手ができるかを尋ねる形なので、断る余地を残した頼み方になります。ただし、印象は声の調子や相手との関係でも変わります。',
        examples: [
          ['Can you carry this box, please?', 'この箱を運んでもらえますか？'],
          ['Please carry this box.', 'この箱を運んでください。'],
        ],
      }, {
        prompt: '観光地で、知らない人に写真を撮ってほしいです。3つの頼み方のうち、ふつう一番やわらかく聞こえるのはどれですか？',
        front: ['Take our photo.', 'Please take our photo.', 'Can you take our photo, please?'],
        answer: 'Can you take our photo, please? です。',
        explanation: '知らない人に頼みごとをするときは、命令文より Can you ...? の形が合います。please を付けた命令文も丁寧ですが、指示として聞こえることがあります。',
        examples: [['Excuse me. Can you take our photo, please?', 'すみません、写真を撮ってもらえますか？']],
      }),
      card('want-or-would-like-order', 'nuance', {
        prompt: 'カフェで店員に I want a sandwich. と注文しました。文法は正しいですが、どんな印象を与えることがありますか？',
        answer: '直接的で、少しぶっきらぼうな印象を与えることがあります。I’d like a sandwich, please. などが無難です。',
        explanation: 'want は自分の欲しい気持ちをそのまま述べる語です。店で注文するときは、I’d like ... や Can I have ...? に please を添えると、ていねいに聞こえます。家族や友人との会話で I want ... と言うのは、ふつうのことです。',
        examples: [
          ['I’d like a sandwich, please.', 'サンドイッチをお願いします。'],
          ['Can I have a sandwich, please?', 'サンドイッチをもらえますか？'],
        ],
      }),
      card('offer-want-or-would-like', 'nuance', {
        prompt: '会社に来たお客さんに飲み物を勧めます。どちらが合いますか？',
        front: ['Do you want a drink?', 'Would you like a drink?'],
        answer: 'Would you like a drink? です。',
        explanation: 'どちらも飲み物を勧める文ですが、Would you like ...? の方がていねいです。Do you want ...? は家族や友人との会話ではよく使いますが、お客さんや目上の人には少しくだけて聞こえます。',
        examples: [
          ['Would you like a drink?', '何かお飲みになりますか？'],
          ['Do you want a drink?', '何か飲む？'],
        ],
      }),
      card('a-little-small', 'nuance', {
        prompt: '試着した靴が小さくて合いません。店員に How are they? と聞かれ、気をつかって伝えるならどちらですか？',
        front: ['They’re small.', 'They’re a little small.'],
        answer: 'They’re a little small. です。',
        explanation: 'a little を形容詞の前に置くと「少し」と程度を下げ、控えめな言い方になります。日本語の「ちょっと小さいですね」に近い言い方です。かなり小さいと感じていても、相手への配慮から a little を使うことがあります。',
        examples: [
          ['They’re a little small.', 'ちょっと小さいです。'],
          ['This bag is a little heavy.', 'このかばんは少し重いです。'],
        ],
      }),
      card('not-very-good-review', 'nuance', {
        prompt: '新しいカフェの感想を聞かれ、B はこう答えました。It’s bad. と比べてどんな印象ですか？ B の評価もあわせて答えてください。',
        front: ['A: How’s the new café?', 'B: It’s not very good.'],
        answer: 'It’s bad. よりやわらかい印象です。はっきり「悪い」とは言わずに、「あまりよくない」と否定的な評価を伝えています。',
        explanation: 'not very good は bad を避けた言い方なので、やわらかく聞こえます。ただし中身は否定的で、場面によっては「かなりよくない」と受け取られることもあります。not very は温度などの程度だけでなく、評価をやわらげるときにも使えます。',
        examples: [
          ['It’s not very good.', 'あまりよくないです。'],
          ['The coffee isn’t very good, but the cake is nice.', 'コーヒーはいまいちだけど、ケーキはおいしいよ。'],
        ],
      }),
    ]),
]
