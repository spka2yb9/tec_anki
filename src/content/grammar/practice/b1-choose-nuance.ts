import type { GrammarTopic } from '../types'
import { practiceCard as card, practiceTopic as topic } from './builder'

const JUDGE = '正しい・文法の誤り・不自然（意図とずれる）のどれですか？'

export const b1ChooseNuance: GrammarTopic[] = [
  topic('B1', 'contrast', 'b1-choose-waiting-or-been-waiting', '今していることと、続けてきた時間を言い分ける', 2,
    ['b1-perfect-continuous', 'b1-state-or-action'], [
      card('reply-by-focus', 'comparison', {
        prompt: '「今何してるの？」と「どうしてそんなに疲れた顔をしているの？」への返事です。それぞれに合うのはどちらですか？',
        front: ['I’m waiting for Ken.', 'I’ve been waiting for Ken for three hours.'],
        answer: '「今何してるの？」には1番目、「どうしてそんなに疲れた顔をしているの？」には2番目が合います。',
        explanation: '1番目は今していることを伝えるので、何をしているかへの答えです。2番目は3時間前から今まで待ち続けてきた時間を伝えるので、疲れている理由になります。日本語ではどちらも「待っている」ですが、英語では話の焦点で形を選びます。',
        examples: [
          ['I’ve been waiting for Ken for three hours.', '3時間ずっとケンを待っているんです。'],
          ['I’m waiting for Ken.', 'ケンを待っています。'],
        ],
      }),
      card('bus-stop-call', 'cloze', {
        prompt: '友人との電話です。wait と stand を適切な形にして、空欄を埋めてください。',
        front: ['A: Where are you now?', 'B: At the bus stop. I ___ (wait) for the number 5.', 'B: The bus is really late. I ___ (stand) here since six!'],
        answer: 'am waiting / have been standing（I’m waiting / I’ve been standing）。1つ目は I’ve been waiting も文法上は可能ですが、居場所と今の様子を伝える返事では I’m waiting が普通です。',
        explanation: '1つ目は今の様子を説明しているので現在進行形にします。2つ目は since six があり、6時から今まで続けてきた時間を伝えるので現在完了進行形にします。I’m standing here since six. とは言いません。',
        examples: [
          ['I’ve been standing here since six!', '6時からずっとここに立っているんです！'],
          ['I’m waiting for the number 5.', '5番のバスを待っています。'],
        ],
      }),
      card('three-rain-reports', 'comparison', {
        prompt: '3つの文は雨についてそれぞれ何を伝えていますか？',
        front: ['Look, it’s raining.', 'It’s been raining all day.', 'The roads are wet. It’s been raining.'],
        answer: '1番目は今降っていること、2番目は朝から今まで降り続いていること、3番目はぬれた道を見て、少し前まで降っていたことを伝えています。',
        explanation: '現在完了進行形は今まで続いてきた時間に目を向けます。期間を言わずに、ぬれた道のような今見える結果と一緒に言うと、直前まで続いていたことを表します。3番目では、雨はもうやんでいるかもしれません。',
        examples: [
          ['It’s been raining all day.', '一日中雨が降っています。'],
          ['The roads are wet. It’s been raining.', '道がぬれています。雨が降っていたんですね。'],
        ],
      }),
      card('stay-length-or-so-far', 'judgment', {
        prompt: `「ここに泊まって2週間になる」と伝えたい文です。${JUDGE}理由も答えてください。`,
        front: ['I’m staying here for two weeks.'],
        answer: '意図とずれます。文法は正しいですが、「今回は2週間泊まる予定です」という意味です。I’ve been staying here for two weeks. と直します。',
        explanation: '現在進行形に for two weeks を付けると、一時的な滞在の全体の長さを表します。始まってから今までの長さを伝えるときは、現在完了進行形を使います。',
        examples: [
          ['I’ve been staying here for two weeks.', 'ここに泊まって2週間になります。'],
          ['I’m staying here for two weeks.', '今回はここに2週間泊まる予定です。'],
        ],
      }),
      card('calling-no-answer', 'composition', {
        prompt: '「1時間ずっと電話をかけているのに、誰も出ない」を英語で表現してください。',
        answer: 'I’ve been calling for an hour, but nobody’s answering.',
        alternatives: ['I’ve been calling for an hour, but no one has answered.', 'I’ve been trying to call for an hour, but nobody’s picking up.'],
        explanation: '1時間前から今まで続けてきた行動は have been calling で表します。誰も出ないのは今の状況なので、nobody’s answering（nobody is answering）と現在進行形にします。今までの結果として no one has answered とも言えます。I’m calling for an hour とは言いません。',
        examples: [['I’ve been calling for an hour, but nobody’s answering.', '1時間ずっと電話をかけているのに、誰も出ません。']],
      }, {
        prompt: '「今朝からずっと雪が降っていて、今もまだ降っている」を英語で表現してください。',
        answer: 'It’s been snowing since this morning, and it’s still snowing.',
        alternatives: ['It’s been snowing all morning, and it hasn’t stopped yet.'],
        explanation: '今朝から今まで続いてきた時間は has been snowing、今も降っていることは現在進行形の is still snowing で表します。日本語の「降っている」が二つの意味で使われています。',
        examples: [['It’s been snowing since this morning, and it’s still snowing.', '今朝からずっと雪が降っていて、今もまだ降っています。']],
      }),
    ]),

  topic('B1', 'contrast', 'b1-choose-say-tell-ask', 'say・tell・ask を、伝えたい相手と内容で選ぶ', 17,
    ['b1-reported-requests', 'b1-reported-statements', 'a2-verb-say-and-tell'], [
      card('statement-order-question', 'comparison', {
        prompt: '3つの文で、ミカがしたことは「自分の予定を話す」「指示する」「質問する」のどれですか？',
        front: ['Mika said she was leaving early.', 'Mika told me to leave early.', 'Mika asked me if I was leaving early.'],
        answer: '1番目は自分の予定を話し、2番目は私に指示し、3番目は私に質問しています。',
        explanation: 'said の後ろには話した内容を続けます。told me to は相手への指示、asked me if は質問を伝えます。早く帰る人は、1番目ではミカ、2・3番目では私です。',
        examples: [
          ['Mika said she was leaving early.', 'ミカは早く帰ると言っていました。'],
          ['Mika told me to leave early.', 'ミカは私に早く帰るように言いました。'],
          ['Mika asked me if I was leaving early.', 'ミカは私に早く帰るのかと尋ねました。'],
        ],
      }),
      card('doctor-visit-report', 'cloze', {
        prompt: '医師の発言を、あとで家族に伝えます。say・tell・ask のどれかを過去形にして、空欄を埋めてください。',
        front: ['Doctor: “Your test results are fine. You need more sleep. Do you drink much coffee?”', 'The doctor ___ that the test results were fine.', 'She ___ me that I needed more sleep.', 'Then she ___ me whether I drank much coffee.'],
        answer: 'said / told / asked',
        explanation: '1つ目は検査結果を伝えた発言で、聞き手を言わずに that 節を続けるので said です。2つ目は私に向けた助言で、me を直後に置くので told です。3つ目は質問なので asked にします。日本語ではどれも「言った」「聞いた」ですが、発言の働きと後ろの形で動詞が決まります。',
        examples: [
          ['She told me that I needed more sleep.', '医師は私に、もっと睡眠が必要だと言いました。'],
          ['The doctor said that the test results were fine.', '医師は、検査の結果は問題ないと言いました。'],
          ['Then she asked me whether I drank much coffee.', 'それから、コーヒーをたくさん飲むかと私に尋ねました。'],
        ],
      }),
      card('request-and-question', 'application', {
        prompt: 'リョウに言われたことを、あとで別の人に伝えます。動詞は自分で選び、2文で報告してください。',
        front: ['Ryo: “Can you lend me your charger? Where did you buy it?”'],
        answer: 'Ryo asked me to lend him my charger. He also asked me where I’d bought it.',
        alternatives: ['Ryo asked me if I could lend him my charger. He also asked me where I had bought it.', 'Ryo asked if he could borrow my charger. He also asked where I bought it.'],
        explanation: '依頼も質問も ask で伝えます。依頼は asked me to ＋動詞の原形、質問は asked me where ＋主語＋動詞の語順です。told me to にすると、命令されたように聞こえます。',
        examples: [
          ['Ryo asked me to lend him my charger.', 'リョウは私に充電器を貸してほしいと頼みました。'],
          ['He also asked me where I’d bought it.', 'それをどこで買ったのかも聞かれました。'],
        ],
      }),
      card('tell-needs-listener', 'judgment', {
        prompt: `同僚の発言を伝える文です。${JUDGE}理由も答えてください。`,
        front: ['He told that he’d be late for the meeting.'],
        answer: '文法の誤りです。話の内容を that 節で伝える tell には、聞き手が必要です。He told me that he’d be late for the meeting. か、He said that he’d be late for the meeting. に直します。',
        explanation: '内容を that 節で伝えるとき、tell は「誰に」を後ろに置き、say は内容を直接続けます。tell the truth のような決まった言い方は、聞き手なしでも使えます。say で聞き手を言うなら said to me ですが、会話では told me が普通です。',
        examples: [['He told me that he’d be late for the meeting.', '彼は会議に遅れると私に言いました。']],
      }, {
        prompt: `友人の近況を伝える文です。${JUDGE}理由も答えてください。`,
        front: ['She told that she had found a new job.'],
        answer: '文法の誤りです。that 節で内容を伝える tell には、聞き手が必要です。She told me that she had found a new job. か、She said that she had found a new job. に直します。',
        explanation: '日本語の「〜と言った」は相手を言わなくても自然ですが、英語の tell は「誰に」を後ろに置きます。相手を言わないなら said を使います。',
        examples: [['She told me that she had found a new job.', '彼女は新しい仕事が見つかったと私に言いました。']],
      }),
      card('teacher-instructions', 'composition', {
        prompt: '「先生は答えを紙に書くように言ったが、何枚必要かは言わなかった」を英語で表現してください。',
        answer: 'The teacher told us to write our answers on paper, but she didn’t say how many sheets we needed.',
        alternatives: ['Our teacher told us to write the answers on paper, but he didn’t tell us how many sheets we needed.'],
        explanation: '指示は told us to ＋動詞の原形で伝えます。「言わなかった」は聞き手を言わないので didn’t say とし、後ろは how many sheets we needed の語順です。日本語ではどちらも「言った」ですが、英語では指示か内容かで動詞を選びます。',
        examples: [['The teacher told us to write our answers on paper, but she didn’t say how many sheets we needed.', '先生は答えを紙に書くように言いましたが、何枚必要かは言いませんでした。']],
      }),
    ]),

  topic('B1', 'contrast', 'b1-choose-was-going-to', '実現しなかった予定を was going to で伝える', 5,
    ['b1-narrative-tenses', 'a2-going-to', 'b1-past-habits'], [
      card('done-or-planned', 'comparison', {
        prompt: 'レストランの席を予約したと分かるのはどちらですか？もう一方は何を伝えていますか？',
        front: ['I booked a table for Friday.', 'I was going to book a table for Friday.'],
        answer: '1番目です。2番目は予約するつもりだったことを伝え、実際にはしなかった含みがあります。',
        explanation: 'was going to は be going to の be を過去形にした形で、過去の時点での予定やつもりを表します。後ろに but と理由が続き、実現しなかった場面で使うことが多いですが、実際にしたかどうかは前後の文で確かめます。',
        examples: [
          ['I was going to book a table for Friday, but I forgot.', '金曜の席を予約するつもりでしたが、忘れていました。'],
          ['I booked a table for Friday.', '金曜の席を予約しました。'],
        ],
      }),
      card('about-to-or-in-the-middle', 'example', {
        prompt: '電話が鳴ったとき、この話し手はお風呂に入っている最中でしたか？そう判断できる理由も答えてください。',
        front: ['I was just going to have a bath when you called.'],
        answer: 'いいえ。これからお風呂に入ろうとしていたところでした。was (just) going to は、その時点ではまだ始めていなかったことを表します。',
        explanation: 'was going to はその時点でこれからしようとしていたことを表します。電話の時に入浴の最中だったなら、過去進行形で I was having a bath when you called. と言います。',
        examples: [
          ['I was just going to have a bath when you called.', '電話をもらったとき、ちょうどお風呂に入ろうとしていました。'],
          ['I was having a bath when you called.', '電話をもらったとき、お風呂に入っていました。'],
        ],
      }),
      card('habit-plan-fact', 'comparison', {
        prompt: '3つの文はキャンプについてそれぞれ何を伝えていますか？',
        front: ['As children, we would go camping every summer.', 'We were going to go camping that summer.', 'We went camping that summer.'],
        answer: '1番目は子どもの頃の毎年夏の習慣、2番目はその夏の予定（実現しなかった含み）、3番目はその夏に実際に行ったことです。',
        explanation: 'would ＋動詞の原形は昔よく繰り返したことを表します。were going to はその時点での予定です。どちらも過去の話ですが、would は習慣、was/were going to は予定と働きが異なります。',
        examples: [
          ['As children, we would go camping every summer.', '子どもの頃は毎年夏にキャンプに行ったものです。'],
          ['We were going to go camping that summer.', 'その夏はキャンプに行くつもりでした。'],
          ['We went camping that summer.', 'その夏はキャンプに行きました。'],
        ],
      }),
      card('plan-not-habit', 'judgment', {
        prompt: `子どもの頃の習慣を話す文です。${JUDGE}理由も答えてください。`,
        front: ['When I was little, we were going to visit my grandmother every Sunday.'],
        answer: '意図とずれます。文法は正しいですが、「毎週日曜に訪ねる予定だった」という意味です。習慣なら we would visit / we used to visit / we visited my grandmother every Sunday. とします。',
        explanation: 'was going to はある時点での予定やつもりを表し、繰り返した習慣には使いません。日本語でも「訪ねていた」と「訪ねるつもりだった」は意味が違います。',
        examples: [['When I was little, we would visit my grandmother every Sunday.', '小さい頃は毎週日曜日に祖母を訪ねたものです。']],
      }, {
        prompt: `昨夜の連絡について話す文です。${JUDGE}理由も答えてください。`,
        front: ['I would text you last night, but my phone died.'],
        answer: '文法の誤りです。一度きりの、実現しなかった予定に would は使いません。I was going to text you last night, but my phone died. とします。',
        explanation: 'would ＋動詞の原形は、昔繰り返した習慣を表します。「〜するつもりだったが、しなかった」は was going to で表します。',
        examples: [['I was going to text you last night, but my phone died.', '昨夜メッセージを送るつもりでしたが、携帯の電池が切れてしまいました。']],
      }),
      card('early-night-plan', 'composition', {
        prompt: '「昨夜は早く寝るつもりだったけど、友達から電話があって1時まで話していた」を英語で表現してください。',
        answer: 'I was going to go to bed early last night, but a friend called and we talked until one.',
        alternatives: ['I was going to have an early night, but a friend called me and we were on the phone until one o’clock.', 'I meant to go to bed early last night, but a friend rang and we talked until one.'],
        explanation: '「つもりだった」は会話では was going to で表すのが普通です。電話があったことと話したことは、順に起きた出来事なので過去形にします。「1時まで」は until one で表せます。',
        examples: [['I was going to go to bed early last night, but a friend called and we talked until one.', '昨夜は早く寝るつもりでしたが、友達から電話があって1時まで話していました。']],
      }, {
        prompt: '「買い物に行くつもりだったけど、準備をしているときに友達が来たので、家にいた」を英語で表現してください。',
        answer: 'I was going to go shopping, but a friend came over while I was getting ready, so I stayed at home.',
        alternatives: ['I was going to go shopping, but while I was getting ready, a friend dropped by, so I stayed in.'],
        explanation: '予定は was going to、準備の途中だったことは過去進行形の was getting ready で表します。友達が来たことと家にいたことは、過去形で表します。',
        examples: [['I was going to go shopping, but a friend came over while I was getting ready, so I stayed at home.', '買い物に行くつもりでしたが、準備をしているときに友達が来たので、家にいました。']],
      }),
    ]),

  topic('B1', 'contrast', 'b1-choose-articles-general-or-specific', '冠詞の有無で「〜一般」と「その〜」を言い分ける', 10,
    ['a2-articles-general', 'a2-noun-articles-context', 'b1-relative-object'], [
      card('music-general-or-here', 'comparison', {
        prompt: 'どちらの music にも後ろに説明が付いています。the が付くのが2番目だけなのはなぜですか？',
        front: ['Music with a fast beat helps me run.', 'The music in this café is too loud.'],
        answer: '2番目はこのカフェで今流れている特定の音楽を指しているからです。1番目の with a fast beat は音楽の種類をしぼっているだけで、特定の曲を指していません。',
        explanation: '後ろに説明が付いても、種類をしぼるだけなら全般の話なので、冠詞を付けないのが普通です。in this café のように場所が決まり、聞き手にもどの音楽か分かるときは the を付けます。日本語には冠詞がないので、どの音楽の話かを意識して選びます。',
        examples: [
          ['The music in this café is too loud.', 'このカフェの音楽はうるさすぎます。'],
          ['Music with a fast beat helps me run.', 'テンポの速い音楽を聞くと走りやすくなります。'],
        ],
      }),
      card('information-known-or-general', 'cloze', {
        prompt: 'それぞれの空欄に The を入れるか、何も入れないかを答えてください。',
        front: ['① Thanks for your email. ___ information was really useful.', '② ___ information can spread very quickly online.'],
        answer: '①は The、②は何も入れません。',
        explanation: '①は、メールで送ってもらった情報だと前の文から分かるので The を付けます。②は情報全般の話なので冠詞を付けません。information は数えない名詞なので、an information とは言いません。',
        examples: [
          ['Thanks for your email. The information was really useful.', 'メールをありがとうございます。情報はとても役に立ちました。'],
          ['Information can spread very quickly online.', '情報はネット上でとても速く広まることがあります。'],
        ],
      }),
      card('history-of-this-town', 'judgment', {
        prompt: `冠詞の使い方に注目してください。${JUDGE}理由も答えてください。`,
        front: ['I’m interested in the history of this town.'],
        answer: '正しいです。of this town で「この町の歴史」と範囲が決まるので、the を付けます。',
        explanation: '歴史一般なら I’m interested in history. と冠詞を付けません。抽象的な名詞でも、of ... などで特定の範囲に限ると the が付きます。「抽象的な名詞には冠詞を付けない」とだけ覚えると、この文を誤りと判断してしまいます。',
        examples: [
          ['I’m interested in the history of this town.', 'この町の歴史に興味があります。'],
          ['I’m interested in history.', '私は歴史に興味があります。'],
        ],
      }, {
        prompt: `大学で学びたいことを話す文です。${JUDGE}理由も答えてください。`,
        front: ['I want to study the economics at university.'],
        answer: '文法の誤りです。学問としての経済学全般なので、the を付けずに I want to study economics at university. とします。',
        explanation: '学問の名前を全般的な意味で使うときは冠詞を付けません。the economics of tourism（観光の経済的な面）のように範囲を限ると、the が付きます。',
        examples: [['I want to study economics at university.', '大学で経済学を学びたいです。']],
      }),
      card('general-to-the-one-we-saw', 'application', {
        prompt: '一般論を述べた次の文を、昨日一緒に見た特定の映画の話に書き換えてください。',
        front: ['Films about space make me sleepy.'],
        answer: 'The film about space that we saw yesterday made me sleepy.',
        alternatives: ['The space film we saw yesterday made me sleepy.'],
        explanation: 'Films は複数形で、宇宙の映画全般を表しています。that we saw yesterday で1本に絞ると聞き手にもどれか分かるので、the film にします。過去の出来事なので、動詞は made です。',
        examples: [
          ['The film about space that we saw yesterday made me sleepy.', '昨日一緒に見た宇宙の映画で、眠くなってしまいました。'],
          ['Films about space make me sleepy.', '宇宙の映画を見ると眠くなります。'],
        ],
      }),
      card('this-shops-bread', 'composition', {
        prompt: '「この店のパンはおいしいけど、私はふだんパンをあまり食べない」を英語で表現してください。',
        answer: 'The bread from this shop is really good, but I don’t usually eat much bread.',
        alternatives: ['This bakery’s bread is delicious, but I don’t normally eat a lot of bread.', 'The bread here is great, but I don’t usually eat much bread.'],
        explanation: '1つ目のパンは「この店の」と限定されているので the bread にします。2つ目はパン全般なので冠詞を付けません。bread は数えない名詞なので、量は much や a lot of で表します。日本語ではどちらも「パン」ですが、英語では指す範囲で形が変わります。',
        examples: [['The bread from this shop is really good, but I don’t usually eat much bread.', 'この店のパンはとてもおいしいですが、私はふだんパンをあまり食べません。']],
      }),
    ]),

  topic('B1', 'contrast', 'b1-choose-countable-meaning', '数えるかどうかで意味が変わる名詞を使い分ける', 10,
    ['a2-countability', 'b1-choose-articles-general-or-specific'], [
      card('experience-amount-or-event', 'comparison', {
        prompt: '2つの experience の意味の違いを答えてください。',
        front: ['I don’t have much experience with children.', 'Working at the summer camp was a great experience.'],
        answer: '1番目は、これまでに積み重ねた経験（知識や慣れ）、2番目は、一つの出来事としての体験です。',
        explanation: '数えない experience は身につけた経験の量を表すので、much と一緒に使えます。a great experience のように a を付けると、印象に残った一回の出来事を指します。',
        examples: [
          ['Working at the summer camp was a great experience.', 'サマーキャンプで働いたのは、すばらしい体験でした。'],
          ['I don’t have much experience with children.', '子どもと接した経験はあまりありません。'],
        ],
      }),
      card('three-uses-of-time', 'comparison', {
        prompt: '3つの文の time はそれぞれどんな意味ですか？',
        front: ['Sorry, I don’t have time to talk now.', 'Did you have a good time in Kyoto?', 'I’ve watched this film four times.'],
        answer: '1番目は使える時間、2番目はそこで過ごしたひととき（楽しかったか）、3番目は回数です。',
        explanation: '数えない time は時間の量を表します。a good time のように a を付けると、ある期間の過ごし方を表します。複数形の times は「〜回」という回数です。',
        examples: [
          ['Did you have a good time in Kyoto?', '京都は楽しかったですか？'],
          ['Sorry, I don’t have time to talk now.', 'すみません、今は話す時間がありません。'],
          ['I’ve watched this film four times.', 'この映画は4回見ました。'],
        ],
      }),
      card('room-space-or-room', 'cloze', {
        prompt: '空欄に a を入れるか何も入れないかを答え、それぞれの room の意味も答えてください。',
        front: ['① Is there ___ room for one more bag in your car?', '② I’ve booked ___ room for two nights.'],
        answer: '①は何も入れません（空き・余裕の意味）。②は a で、ホテルなどの一部屋です。',
        explanation: '数えない room は、物や人が入る空きを表します。数える a room は「部屋」です。①に a を入れると、車の中に部屋があるかという意味になってしまいます。',
        examples: [
          ['Is there room for one more bag in your car?', '車にもう一つかばんを載せる余裕はありますか？'],
          ['I’ve booked a room for two nights.', '2泊で部屋を予約しました。'],
        ],
      }),
      card('ordering-coffees', 'judgment', {
        prompt: `カフェでの注文です。${JUDGE}理由も答えてください。`,
        front: ['Two coffees and an orange juice, please.'],
        answer: '正しいです。店での注文では coffee や juice を「1杯」の意味で数えるのが普通です。',
        explanation: 'coffee や juice は飲み物の種類や量として話すときは数えません。ただ、注文のように1杯ずつ出てくる物を言うときは、two coffees、an orange juice と数えられます。日本語の「コーヒー2つ」に近い感覚です。two cups of coffee も正しい言い方です。',
        examples: [['Two coffees and an orange juice, please.', 'コーヒー2つとオレンジジュース1つをお願いします。']],
      }, {
        prompt: `帰りに新聞を1部買ってきてほしいと頼む文です。${JUDGE}理由も答えてください。`,
        front: ['Could you get some paper on your way home?'],
        answer: '意図とずれます。文法は正しいですが、some paper は「紙」の意味です。新聞なら Could you get a paper on your way home? とします。',
        explanation: '数えない paper は材料としての紙です。a paper と数えると、新聞1部の意味で使えます。newspaper と言えば誤解はありません。',
        examples: [['Could you get a paper on your way home?', '帰りに新聞を1部買ってきてもらえますか？']],
      }),
      card('fun-trip-little-time', 'composition', {
        prompt: '「旅行は楽しかったけど、買い物をする時間はあまりなかった」を英語で表現してください。',
        answer: 'I had a great time on the trip, but I didn’t have much time for shopping.',
        alternatives: ['The trip was really fun, but I didn’t have much time to go shopping.', 'We had a lovely time on our trip, but there wasn’t much time for shopping.'],
        explanation: '「楽しく過ごした」は a great time のように a を付けて表せます。買い物に使える時間の量は数えない time なので、much time とし、a は付けません。The trip was fun. のように旅行を主語にしても自然です。',
        examples: [['I had a great time on the trip, but I didn’t have much time for shopping.', '旅行は楽しかったですが、買い物をする時間はあまりありませんでした。']],
      }),
    ]),

  topic('B1', 'contrast', 'b1-choose-possibility-can-could-may-might', '一般的な可能性と今回の可能性を助動詞で言い分ける', 7,
    ['b1-present-deduction', 'a2-modal-may-might-possibility', 'b1-ability-across-time'], [
      card('general-or-this-time', 'concept', {
        prompt: '「明日は寒くなるかもしれない」を It can be cold tomorrow. と言わないのはなぜですか？',
        front: ['It can be very cold here in winter.', 'It might be cold tomorrow.'],
        answer: 'can は「〜することがある」という一般的な性質を表すからです。明日という特定の日の可能性には might、could、may を使います。',
        explanation: '1番目は「ここは冬にとても寒くなることがある」という土地の性質です。2番目は明日についての予想です。日本語の「〜こともある」に当たるのが can、「〜かもしれない」に当たるのが might です。',
        examples: [
          ['It can be very cold here in winter.', 'ここは冬にとても寒くなることがあります。'],
          ['It might be cold tomorrow.', '明日は寒くなるかもしれません。'],
        ],
      }),
      card('friday-traffic', 'cloze', {
        prompt: '2つの空欄に、can と might のどちらかを入れてください。',
        front: ['It’s Friday. This road ___ get really busy on Fridays, so the drive ___ take us an hour today.'],
        answer: '1つ目は can、2つ目は might です（2つ目は could や may も可）。',
        explanation: '金曜に混むことがあるのは、この道の一般的な性質なので can です。今日1時間かかるかもしれないのは今回の可能性なので might を使います。2つ目を can にすると、今日の予想ではなく一般論に聞こえます。',
        examples: [['This road can get really busy on Fridays, so the drive might take us an hour today.', 'この道は金曜日にとても混むことがあるので、今日は車で1時間かかるかもしれません。']],
      }),
      card('could-ability-or-guess', 'comparison', {
        prompt: '2つの文の could の意味の違いを答えてください。',
        front: ['Ken could swim when he was five.', 'Ken isn’t answering. He could be at the pool.'],
        answer: '1番目は5歳のときに泳げたという過去の能力、2番目は今プールにいるかもしれないという可能性です。',
        explanation: 'could は過去の能力にも、今やこれからの可能性にも使います。when he was five のような過去の時を示す語句があるか、could be ＋場所のように今の状況を推測しているかで判断します。',
        examples: [
          ['Ken isn’t answering. He could be at the pool.', 'ケンが電話に出ません。プールにいるのかもしれません。'],
          ['Ken could swim when he was five.', 'ケンは5歳のときに泳げました。'],
        ],
      }),
      card('afternoon-rain', 'judgment', {
        prompt: `今日の午後の天気について話しています。${JUDGE}理由も答えてください。`,
        front: ['Take an umbrella. It can rain this afternoon.'],
        answer: '不自然です。文の形は正しいですが、今日の午後という特定の可能性には can を使わないのが普通です。It might rain this afternoon. とします（「文法の誤り」と答えても、might に直せていれば正解です）。',
        explanation: 'can は「雨が降ることもある」という一般的な性質を表します。今回の予想を伝えるときは、might、could、may を使います。',
        examples: [['Take an umbrella. It might rain this afternoon.', '傘を持っていって。午後は雨が降るかもしれないから。']],
      }, {
        prompt: `駅の混雑について話しています。${JUDGE}理由も答えてください。`,
        front: ['The station can be crowded at this time of day, so let’s leave early.'],
        answer: '正しいです。「毎日この時間帯は混むことがある」という一般的な傾向なので、can が合います。',
        explanation: 'at this time of day はいつものこの時間帯という一般的な話です。今この瞬間に混んでいるかどうかを推測するなら、It might be crowded now. と言います。',
        examples: [['The station can be crowded at this time of day, so let’s leave early.', 'この時間帯は駅が混むことがあるので、早めに出ましょう。']],
      }),
      card('icy-hill', 'composition', {
        prompt: '「この坂は冬に凍ることがある。今朝も凍っているかもしれないから気をつけて」を英語で表現してください。',
        answer: 'This hill can get icy in winter. It might be icy this morning too, so be careful.',
        alternatives: ['This hill can be icy in winter, and it could be icy this morning too, so be careful.', 'This hill sometimes gets icy in winter. It may be icy this morning too, so take care.'],
        explanation: '「凍ることがある」は冬の一般的な性質なので can を使い、sometimes で表すこともできます。「今朝も凍っているかもしれない」は今回の可能性なので、might、could、may が合います。',
        examples: [['This hill can get icy in winter. It might be icy this morning too, so be careful.', 'この坂は冬に凍ることがあります。今朝も凍っているかもしれないので、気をつけてください。']],
      }),
    ]),

  topic('B1', 'contrast', 'b1-choose-some-any-no', 'some・any・no を肯定・否定・選択の意味で使い分ける', 1,
    ['a2-some-any', 'a2-indefinite'], [
      card('any-bus-or-some-buses', 'comparison', {
        prompt: '駅への行き方を聞かれた答えです。どのバスに乗っても駅に着くと伝えているのはどちらですか？',
        front: ['Any bus from here goes to the station.', 'Some buses from here go to the station.'],
        answer: '1番目です。2番目は、駅に行くのは一部のバスだけだと伝えています。',
        explanation: '肯定文の any ＋単数名詞は「どの〜でも」という意味になります。some ＋複数名詞は「いくつかの〜」で、全部ではありません。any は否定文と疑問文で使う語、とだけ覚えていると1番目の意味を取り違えます。',
        examples: [
          ['Any bus from here goes to the station.', 'ここから出るバスなら、どれでも駅に行きます。'],
          ['Some buses from here go to the station.', 'ここから出るバスの一部は駅に行きます。'],
        ],
      }),
      card('some-expects-yes', 'comparison', {
        prompt: '長いフライトを終えた友人に聞きます。眠れたことを期待して聞いているのはどちらですか？理由も答えてください。',
        front: ['Did you get any sleep on the plane?', 'Did you get some sleep on the plane?'],
        answer: '2番目です。疑問文の some は「少しは眠れたよね？」と、「はい」の答えを期待する気持ちを表します。1番目は、眠れたかどうか分からない、または眠れなかったのではと気づかう聞き方です。',
        explanation: '疑問文では any が普通ですが、「はい」を期待するときは some も使えます。どちらも自然な英語で、違うのは話し手の予想です。',
        examples: [
          ['Did you get some sleep on the plane?', '飛行機で少しは眠れた？'],
          ['Did you get any sleep on the plane?', '飛行機で少しでも眠れた？'],
        ],
      }),
      card('who-called', 'cloze', {
        prompt: '会話の空欄に anyone・nobody・someone のどれかを入れてください。',
        front: ['A: Did ___ call while I was out?', 'B: No, ___ called. But ___ left a parcel at the door.'],
        answer: 'anyone / nobody / someone（no one、somebody なども可）',
        explanation: '1つ目は、電話があったか分からずに尋ねる疑問文なので anyone です。2つ目は「誰も電話してこなかった」と伝えるので、主語を nobody にし、called は肯定の形のままにします。3つ目は誰かは分からないが荷物を置いた人がいたので someone です。',
        examples: [
          ['No, nobody called. But someone left a parcel at the door.', 'いいえ、誰も電話してきませんでした。でも、誰かが玄関に荷物を置いていきました。'],
          ['Did anyone call while I was out?', '私が出かけている間に、誰か電話してきましたか？'],
        ],
      }),
      card('nobody-not-anyone-didnt', 'judgment', {
        prompt: `「誰も時間どおりに来なかった」と伝えたい文です。${JUDGE}理由も答えてください。`,
        front: ['Anyone didn’t arrive on time.'],
        answer: '文法の誤りです。Nobody arrived on time. または No one arrived on time. とします。',
        explanation: 'any で始まる語を主語にして、後ろの動詞で否定することはできません。日本語の「誰も〜ない」は文末で否定しますが、英語では主語を nobody にして、否定を文の初めに出します。',
        examples: [['Nobody arrived on time.', '誰も時間どおりに来ませんでした。']],
      }, {
        prompt: `「今日は職場で何も起きなかった」と伝えたい文です。${JUDGE}理由も答えてください。`,
        front: ['Anything didn’t happen at work today.'],
        answer: '文法の誤りです。Nothing happened at work today. とします。',
        explanation: 'anything で始まる主語を、後ろの動詞で否定することはできません。「何も〜ない」は nothing を主語にし、動詞は肯定の形にします。',
        examples: [['Nothing happened at work today.', '今日は職場で何も起きませんでした。']],
      }),
      card('anyone-can-join', 'composition', {
        prompt: '「このクラブには誰でも入れます。経験は必要ありません」を英語で表現してください。',
        answer: 'Anyone can join this club. You don’t need any experience.',
        alternatives: ['Anybody can join this club, and you don’t need any experience.', 'Anyone can join this club. No experience is necessary.'],
        explanation: '肯定文の anyone ＋ can は「誰でも〜できる」という意味です。Nobody can join. にすると「誰も入れない」と逆の意味になります。「経験は必要ない」は don’t need any experience、または no experience で表せます。',
        examples: [['Anyone can join this club. You don’t need any experience.', 'このクラブには誰でも入れます。経験は必要ありません。']],
      }),
    ]),

  topic('B1', 'contrast', 'b1-choose-as-or-like', 'as と like を「役割」と「似ている」で使い分ける', 12,
    ['b1-relative-combining', 'a2-compare-same-level'], [
      card('role-or-similar', 'comparison', {
        prompt: 'どちらの文で、彼女の仕事が看護師だと分かりますか？もう一方の意味も答えてください。',
        front: ['She works as a nurse.', 'She talks like a nurse.'],
        answer: '1番目です。2番目は、話し方が看護師に似ているという意味で、看護師かどうかは分かりません。',
        explanation: 'as ＋名詞は「〜として」で、実際の役割や立場を表します。like ＋名詞は「〜のように」「〜みたいに」で、似ていることを表します。',
        examples: [
          ['She works as a nurse.', '彼女は看護師として働いています。'],
          ['She talks like a nurse.', '彼女は看護師のような話し方をします。'],
        ],
      }),
      card('box-toys-friend', 'cloze', {
        prompt: '空欄に as と like のどちらかを入れてください。',
        front: ['① We used an old box ___ a table.', '② From the plane, the cars looked ___ toys.', '③ I’m telling you this ___ a friend, not ___ your boss.'],
        answer: '① as　② like　③ as / as',
        explanation: '①は箱を机の役目に使ったので as です。②は車が小さく、おもちゃに似て見えたので like です。look like ＋名詞で「〜のように見える」を表します。③は友人という立場で話しているので as です。',
        examples: [
          ['We used an old box as a table.', '古い箱をテーブル代わりに使いました。'],
          ['From the plane, the cars looked like toys.', '飛行機から見ると、車はおもちゃのようでした。'],
          ['I’m telling you this as a friend, not as your boss.', '上司としてではなく、友人としてこれを言っています。'],
        ],
      }),
      card('as-i-said-like-i-said', 'nuance', {
        prompt: '2つの文の意味と、使う場面の違いを答えてください。',
        front: ['As I said, the meeting starts at ten.', 'Like I said, the meeting starts at ten.'],
        answer: '意味はほぼ同じで「前にも言ったとおり」です。Like I said はくだけた会話向きで、仕事のメールや改まった場では As I said が無難です。',
        explanation: 'like の後ろに主語と動詞を続ける形は、会話ではよく使われますが、書き言葉ではくだけた印象になります。どちらも言い方によっては、「さっき言ったでしょう」といういらだちが伝わることがあります。',
        examples: [
          ['As I said, the meeting starts at ten.', '申し上げたとおり、会議は10時に始まります。'],
          ['Like I said, the meeting starts at ten.', '言ったとおり、会議は10時からだよ。'],
        ],
      }),
      card('like-a-native-speaker', 'judgment', {
        prompt: `「彼は母語話者のように英語を話す」と伝えたい文です。${JUDGE}理由も答えてください。`,
        front: ['He speaks English as a native speaker.'],
        answer: '意図とずれます。as a native speaker は「母語話者として（の立場で）」という意味です。似ていることを言うなら He speaks English like a native speaker. とします（「文法の誤り」と答えても、like に直せていれば正解です）。',
        explanation: '日本語の「〜のように」を as で表すと、役割や立場の意味になってしまいます。実際は母語話者ではないが似ている、と言うときは like を使います。',
        examples: [['He speaks English like a native speaker.', '彼は母語話者のように英語を話します。']],
      }, {
        prompt: `「去年の夏はウェイターとして働いた」と伝えたい文です。${JUDGE}理由も答えてください。`,
        front: ['I worked like a waiter last summer.'],
        answer: '意図とずれます。like a waiter は「ウェイターのように」という意味です。仕事としてなら I worked as a waiter last summer. とします（「文法の誤り」と答えても、as に直せていれば正解です）。',
        explanation: '実際の職業や役割は as で表します。like を使うと、ウェイターではないが似た働き方をした、という意味に聞こえます。',
        examples: [['I worked as a waiter last summer.', '去年の夏はウェイターとして働きました。']],
      }),
      card('teacher-at-work-child-at-home', 'composition', {
        prompt: '「姉は小学校の先生として働いているが、家ではまるで子どものようだ」を英語で表現してください。',
        answer: 'My sister works as a primary school teacher, but at home she’s like a child.',
        alternatives: ['My older sister is a primary school teacher, but at home she acts like a child.', 'My sister works as an elementary school teacher, but she’s just like a kid at home.'],
        explanation: '仕事の役割は works as a teacher、似ていることは be like a child や act like a child で表します。日本語の「として」と「のように」の違いに当たります。primary school はイギリス英語、elementary school はアメリカ英語の言い方です。',
        examples: [['My sister works as a primary school teacher, but at home she’s like a child.', '姉は小学校の先生として働いていますが、家ではまるで子どものようです。']],
      }),
    ]),

  topic('B1', 'nuance', 'b1-nuance-polite-requests', '依頼の丁寧さを、形と過去形の距離感で調整する', 25,
    ['b1-softening-questions', 'a2-requests'], [
      card('three-listeners', 'nuance', {
        prompt: '同じ頼みごとを、家族・同僚・忙しそうな上司にします。目安として、それぞれに合うのはどれですか？',
        front: ['Can you help me with this?', 'Could you help me with this?', 'I was wondering if you could help me with this.'],
        answer: '家族には1番目、同僚には2番目、忙しそうな上司には3番目が目安です。上司に2番目を使っても失礼ではありませんが、忙しそうな相手には3番目のほうが遠慮が伝わります。',
        explanation: 'Could you は Can you より控えめです。I was wondering if you could ＋動詞の原形は「〜していただけないかと思いまして」に当たり、過去進行形で遠慮を示して、相手が断りやすくする形です。印象は声の調子や普段の関係でも変わります。',
        examples: [
          ['I was wondering if you could help me with this.', 'これを手伝っていただけないかと思いまして。'],
          ['Could you help me with this?', 'これを手伝ってもらえますか？'],
          ['Can you help me with this?', 'これ、手伝ってくれる？'],
        ],
      }),
      card('past-for-distance', 'comparison', {
        prompt: '同僚に話しかけた最初の一言です。2つの文の印象の違いと、今の用件なのに過去形を使える理由を答えてください。',
        front: ['I want to ask you something about the schedule.', 'I wanted to ask you something about the schedule.'],
        answer: '2番目のほうが控えめに聞こえます。過去形にすると、今の気持ちから少し距離を置いた言い方になり、直接さが和らぐからです。',
        explanation: '過去形には時間だけでなく、相手との間に距離を置いて控えめにする働きもあります。I was wondering if ... の was も同じ仕組みです。',
        examples: [
          ['I wanted to ask you something about the schedule.', '予定のことで少しお聞きしたいことがあるのですが。'],
          ['I want to ask you something about the schedule.', '予定のことで聞きたいことがあります。'],
        ],
      }),
      card('mind-reply', 'situation', {
        prompt: 'Would you mind closing the window? と頼まれ、閉めてあげます。短く答えてください。',
        answer: 'Not at all. または No, not at all.',
        alternatives: ['No problem.', 'Sure.'],
        explanation: 'mind は「嫌だと思う」という意味なので、「嫌ではありません」と No や Not at all で引き受けます。日本語の「はい、いいですよ」につられて Yes と答えると、「嫌です」と聞こえるおそれがあります。会話では Sure. もよく使われる返事です。',
        examples: [['A: Would you mind closing the window? B: Not at all.', 'A: 窓を閉めていただけますか？ B: いいですよ。']],
      }),
      card('too-polite-for-a-pen', 'judgment', {
        prompt: `隣の席の友人にペンを借ります。${JUDGE}理由も答えてください。`,
        front: ['I was wondering if you could possibly lend me a pen.'],
        answer: '不自然です。文法は正しいですが、小さな頼みにしては丁寧すぎて、よそよそしく聞こえます。Can I borrow a pen? などが自然です。',
        explanation: '丁寧な形ほどよいとは限りません。親しい相手への小さな頼みに遠回しな形を使うと、距離を置いているように、または冗談や皮肉のように聞こえることがあります。',
        examples: [['Can I borrow a pen?', 'ペン借りてもいい？']],
      }, {
        prompt: `取引先の担当者へのメールです。${JUDGE}理由も答えてください。`,
        front: ['Send me the price list by Friday.'],
        answer: '不自然です。文法は正しいですが、命令の形なので取引先には失礼に聞こえます。Could you send me the price list by Friday? などにします。',
        explanation: '命令文は、親しい相手や指示が当然の場面では使えますが、取引先への依頼には強すぎます。Could you ...? や I was wondering if you could ... で、相手に判断の余地を残します。',
        examples: [['Could you send me the price list by Friday?', '金曜日までに価格表を送っていただけますか？']],
      }),
      card('ask-a-busy-manager', 'composition', {
        prompt: '上司に「お忙しいところすみません。明日の会議の資料を見ていただけないかと思いまして」と英語で表現してください。',
        answer: 'Sorry to bother you. I was wondering if you could look at the documents for tomorrow’s meeting.',
        alternatives: ['Sorry to bother you, but could you have a look at the documents for tomorrow’s meeting?', 'Sorry to disturb you. Would you mind looking at the documents for tomorrow’s meeting?'],
        explanation: '「〜ないかと思いまして」は I was wondering if you could で表せます。I thought you could ... と直訳すると、「あなたがやってくれると思った」と決めつけたように聞こえることがあります。別解の Would you mind -ing? も丁寧な依頼の形です。',
        examples: [['Sorry to bother you. I was wondering if you could look at the documents for tomorrow’s meeting.', 'お忙しいところすみません。明日の会議の資料を見ていただけないかと思いまして。']],
      }),
    ]),

  topic('B1', 'nuance', 'b1-nuance-advice-strength', '助言の強さを相手と場面で選ぶ', 9,
    ['b1-advice-and-warning', 'b1-modals-in-context'], [
      card('might-want-to', 'nuance', {
        prompt: '送信前のメールを見た同僚に、こう言われました。どんな気持ちで言っていますか？',
        front: ['You might want to check the address again.'],
        answer: '「もう一度宛先を確認したほうがいいですよ」と控えめに勧めています。間違いに気づいている可能性もあります。',
        explanation: 'might want to は直訳すると「〜したいかもしれない」ですが、相手に行動を控えめに勧める言い方です。命令や強い言い方を避けたい仕事の場面で、よく使われます。',
        examples: [['You might want to check the address again.', 'もう一度宛先を確認したほうがいいかもしれませんよ。']],
      }),
      card('advice-to-a-boss', 'comparison', {
        prompt: '会議に向かう上司が、資料を持たずに出ようとしています。上司に言うならどちらが無難ですか？理由も答えてください。',
        front: ['You’d better take the documents with you.', 'You might want to take the documents with you.'],
        answer: '2番目です。had better は「そうしないと困るよ」という警告に近く、目上の人には指図しているように聞こえることがあります。',
        explanation: 'had better は友人や家族に、困った結果を避けるよう強く言うときに使えます。上司や客には、might want to のような控えめな形がよく選ばれます。',
        examples: [
          ['You might want to take the documents with you.', '資料をお持ちになったほうがいいかもしれません。'],
          ['You’d better take the documents with you.', '資料を持っていかないとまずいよ。'],
        ],
      }),
      card('must-as-recommendation', 'example', {
        prompt: 'カフェで友人がこう言いました。チーズケーキを食べる義務があると言っていますか？',
        front: ['You must try the cheesecake here. It’s amazing!'],
        answer: 'いいえ。とてもおいしいので、ぜひ食べてみてと熱心に勧めています。',
        explanation: 'must は規則や義務のほかに、親しい相手に「ぜひ〜して」と強く勧めるときにも使います。後ろの It’s amazing! や明るい口調から、命令ではなく勧めだと分かります。',
        examples: [['You must try the cheesecake here. It’s amazing!', 'ここのチーズケーキはぜひ食べてみて。すごくおいしいよ！']],
      }),
      card('shop-assistant-had-better', 'judgment', {
        prompt: `服屋の店員が客に言います。${JUDGE}理由も答えてください。`,
        front: ['You’d better buy the bigger size.'],
        answer: '不自然です。文法は正しいですが、客に had better を使うと、押しつけや警告のように聞こえます。You might want to try the bigger size. などが自然です。',
        explanation: 'had better には「そうしないと困ったことになる」という含みがあります。店員が客に勧めるときは、might want to や I’d recommend ... のような控えめな言い方が普通です。',
        examples: [['You might want to try the bigger size.', '大きいサイズを試してみてはいかがでしょう。']],
      }, {
        prompt: `最終バスに乗る友人に言います。${JUDGE}理由も答えてください。`,
        front: ['You’d better hurry. The last bus leaves in five minutes.'],
        answer: '正しいです。急がないとバスに乗れないという具体的な困りごとがあるので、友人への警告として自然です。',
        explanation: 'had better は、しないと困る結果がはっきりしている場面で、親しい相手に使うと自然です。ここでは、急がないと最終バスに乗れないことが理由です。',
        examples: [['You’d better hurry. The last bus leaves in five minutes.', '急いだほうがいいよ。最終バスは5分後に出るから。']],
      }),
      card('umbrella-advice', 'composition', {
        prompt: '後輩に「明日は雨らしいから、傘を持っていったほうがいいよ」と英語で表現してください。',
        answer: 'The forecast says it’ll rain tomorrow, so you should take an umbrella.',
        alternatives: ['I heard it’s going to rain tomorrow, so you might want to take an umbrella.', 'It’s going to rain tomorrow, apparently, so I’d take an umbrella if I were you.'],
        explanation: '日常の助言には should が普通です。「〜したほうがいい」を had better と直訳すると、警告や命令のように強く聞こえることがあります。might want to や if I were you を使うと、さらに控えめになります。',
        examples: [['The forecast says it’ll rain tomorrow, so you should take an umbrella.', '天気予報では明日は雨だから、傘を持っていったほうがいいよ。']],
      }),
    ]),

  topic('B1', 'nuance', 'b1-nuance-certainty-scale', '推測の確かさを根拠に合わせて伝える', 26,
    ['b1-modal-guess-evidence', 'b1-future-possibility', 'b1-present-deduction', 'b1-scheduled-vs-expected'], [
      card('three-kinds-of-evidence', 'situation', {
        prompt: 'ユキが家にいるかを推測します。①〜③の根拠に合う語を、must・should・might から1つずつ選んでください。',
        front: ['① Her car is outside and her lights are on.', '② She usually gets home by six, and it’s seven now.', '③ I have no idea what her plans are today.', 'She ___ be at home.'],
        answer: '①は must、②は should、③は might です（②は will、③は may や could も可）。',
        explanation: '①は今見える強い根拠から「いるに違いない」と判断しています。②はいつもの予定から「いるはずだ」と見込んでいます。③は根拠がないので「いるかもしれない」です。',
        examples: [
          ['Her car is outside and her lights are on. She must be at home.', '車が外にあって明かりもついています。家にいるに違いありません。'],
          ['She usually gets home by six. She should be at home now.', '彼女はいつも6時までに帰宅します。今は家にいるはずです。'],
          ['I have no idea what her plans are today. She might be at home.', '今日の予定は分かりません。家にいるかもしれません。'],
        ],
      }),
      card('rank-by-confidence', 'nuance', {
        prompt: '「ケンはジムにいる」と考える気持ちの強さを比べます。強い順に並べ、ほぼ同じ強さのものがあれば答えてください。',
        front: ['He might be at the gym.', 'He must be at the gym.', 'He could be at the gym.', 'He’s probably at the gym.'],
        answer: 'must → probably → might と could の順です。might と could はほぼ同じ強さです。',
        explanation: 'must は根拠から「間違いない」と判断し、probably は「たぶん」、might と could は「かもしれない」程度です。ただし、強さは根拠や声の調子でも変わり、いつも決まった順位になるわけではありません。',
        examples: [
          ['He must be at the gym.', '彼はジムにいるに違いありません。'],
          ['He’s probably at the gym.', '彼はたぶんジムにいます。'],
          ['He might be at the gym.', '彼はジムにいるかもしれません。'],
          ['He could be at the gym.', '彼はジムにいるのかもしれません。'],
        ],
      }),
      card('likely-or-might', 'comparison', {
        prompt: '花火大会がある日と普通の日の、夜の電車について話します。それぞれに合うのはどちらですか？',
        front: ['The trains are likely to be crowded tonight.', 'The trains might be crowded tonight.'],
        answer: '花火大会がある日は1番目、普通の日は2番目が合います。',
        explanation: 'be likely to ＋動詞の原形は「〜する見込みが高い」と、根拠のある予想を伝えます。might は「〜する可能性もある」という程度です。ただ、might も言い方によって幅があり、確率の数字とぴったり対応するわけではありません。',
        examples: [
          ['The trains are likely to be crowded tonight.', '今夜は電車が混む見込みです。'],
          ['The trains might be crowded tonight.', '今夜は電車が混むかもしれません。'],
        ],
      }),
      card('will-for-now', 'judgment', {
        prompt: `荷物を待っていると、玄関のチャイムが鳴りました。${JUDGE}理由も答えてください。`,
        front: ['That’ll be the delivery.'],
        answer: '正しいです。この will は未来ではなく、今の状況について「きっと〜だろう」と確信をもって推測しています。',
        explanation: '待っていた荷物があるという根拠から、チャイムの相手を推測しています。That must be the delivery. もほぼ同じ意味です。will を未来だけの語と考えていると、誤りと判断してしまいます。',
        examples: [['That’ll be the delivery.', 'きっと荷物の配達でしょう。']],
      }, {
        prompt: `ケンが住むロンドンは、今は午前3時です。${JUDGE}理由も答えてください。`,
        front: ['Don’t call Ken now. He’ll be asleep.'],
        answer: '正しいです。この will は未来ではなく、時差をもとに「今ごろ寝ているだろう」と確信をもって推測しています。',
        explanation: '今の状況についても知っている事情から確かに推測できるときは、will を使えます。He must be asleep. もほぼ同じ意味です。',
        examples: [['Don’t call Ken now. He’ll be asleep.', '今ケンに電話しちゃだめだよ。寝ているはずだから。']],
      }),
      card('should-but-might', 'composition', {
        prompt: '「彼女は毎朝この電車に乗るから、もうすぐ来るはずだ。でも、今日は休みかもしれない」を英語で表現してください。',
        answer: 'She takes this train every morning, so she should be here soon. But she might have the day off today.',
        alternatives: ['She catches this train every morning, so she should arrive soon, but she may not be working today.', 'She gets this train every morning, so she’ll probably be here soon. But she could be off today.'],
        explanation: '「はずだ」は、いつもの習慣から見込んでいるので should が合います。must を使うと「来るに違いない」と強すぎて、次の「休みかもしれない」と合いません。「かもしれない」は might、may、could で表します。',
        examples: [['She takes this train every morning, so she should be here soon. But she might have the day off today.', '彼女は毎朝この電車に乗るので、もうすぐ来るはずです。でも、今日は休みかもしれません。']],
      }),
    ]),

  topic('B1', 'nuance', 'b1-nuance-softening-opinions', '意見や評価をやわらげて伝える', 23,
    ['b1-adverb-fine-differences', 'b1-seem-and-appear', 'b1-reporting-in-context'], [
      card('dont-think', 'comparison', {
        prompt: '同僚の案に反対します。英語として自然で、やわらかく聞こえるのはどちらですか？',
        front: ['I think it isn’t a good idea.', 'I don’t think it’s a good idea.'],
        answer: '2番目です。英語では not を think の側に置いて、I don’t think ... と言うのが普通です。',
        explanation: '日本語の「よくないと思う」の語順のまま I think it isn’t ... と言うと、文法は正しくても不自然で、否定が目立って強く聞こえやすいです。否定を先に出す I don’t think ... のほうが、意見としてやわらかく伝わります。',
        examples: [['I don’t think it’s a good idea.', 'それはいい考えではないと思います。']],
      }),
      card('price-three-ways', 'nuance', {
        prompt: '店で友人に値段の感想を言います。3つの言い方の印象の違いを答えてください。',
        front: ['It’s expensive.', 'It’s a bit expensive.', 'It isn’t very cheap.'],
        answer: '1番目ははっきり「高い」と言い、2番目は a bit で「少し高い」と弱め、3番目は「あまり安くない」と否定の形で遠回しに伝えています。',
        explanation: 'not very ＋反対の意味の語は、直接言うより角が立ちにくい言い方です。ただし、言い方や表情によっては、かえって皮肉に聞こえることもあります。',
        examples: [
          ['It’s a bit expensive.', 'ちょっと高いね。'],
          ['It isn’t very cheap.', 'あまり安くはないね。'],
        ],
      }),
      card('a-bit-with-praise', 'judgment', {
        prompt: `新しいカフェをほめたい文です。${JUDGE}理由も答えてください。`,
        front: ['The new café is a bit nice.'],
        answer: '不自然です。a bit はふつう expensive や small のような好ましくない性質を弱めるときに使います。ほめるなら The new café is really nice. などとします。',
        explanation: '日本語の「ちょっといい」は自然ですが、英語の a bit ＋よい意味の形容詞は不自然に聞こえます。ほめるときは really nice や very nice が無難です。',
        examples: [['The new café is really nice.', '新しいカフェはとてもいいです。']],
      }, {
        prompt: `昨日のパーティーをほめたい文です。${JUDGE}理由も答えてください。`,
        front: ['The party last night was a bit fun.'],
        answer: '不自然です。a bit は好ましくない性質をやわらげる語なので、ほめるなら The party last night was really fun. などとします。',
        explanation: 'a bit は a bit late、a bit noisy のように、不満や欠点を弱めて伝えるときに使うのが普通です。ただし a bit better のように比較級に付ける場合は、よい意味でも使えます。',
        examples: [['The party last night was really fun.', '昨日の夜のパーティーはとても楽しかったです。']],
      }),
      card('pointing-out-figures', 'application', {
        prompt: '会議で、同僚の資料の数字が間違っていそうです。次の文を、相手を責める感じが少ない言い方に書き換えてください。',
        front: ['Your figures are wrong.'],
        answer: 'I think there might be a mistake in these figures.',
        alternatives: ['I don’t think these figures are quite right.', 'Could you check these figures again? There might be a mistake.'],
        explanation: 'Your figures を主語にして断定すると、相手を責める感じが強くなります。I think や might で「自分の考え」「可能性」として伝えると、角が立ちにくくなります。ただし、遠回しすぎると問題が伝わらないこともあります。',
        examples: [
          ['I think there might be a mistake in these figures.', 'この数字に間違いがあるかもしれないと思うのですが。'],
          ['I don’t think these figures are quite right.', 'この数字は少し違っているように思います。'],
        ],
      }),
      card('room-seems-small', 'composition', {
        prompt: 'ホテルのフロントで「部屋が4人には少し狭いようなのですが、もっと広い部屋はありますか」と英語で表現してください。',
        answer: 'The room seems a little small for four people. Do you have a bigger one?',
        alternatives: ['The room is a bit small for the four of us. Is there a larger room available?', 'I’m afraid the room seems a bit small for four people. Do you have anything bigger?'],
        explanation: 'seem と a little で、断定を避けながら不満を伝えています。The room is too small. と言い切るより、相手を責める感じが少なくなります。2文目の one は a room の言い換えです。',
        examples: [['The room seems a little small for four people. Do you have a bigger one?', '部屋が4人には少し狭いようなのですが、もっと広い部屋はありますか？']],
      }),
    ]),
]
