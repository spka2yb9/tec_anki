import type { GrammarTopic } from '../types'
import { practiceCard as card, practiceTopic as topic } from './builder'

const judge = 'この文は「正しい」「文法の誤り」「文法は正しいが不自然（意図とずれる）」のどれですか。理由も答えてください。'
const fix = '誤りを見つけて直してください。'

export const b2ComposeErrors: GrammarTopic[] = [
  topic('B2', 'composition', 'b2-compose-hindsight', '過去の選択と今の結果を英文にする', 14,
    ['b2-mixed-past-to-present', 'b2-wish-or-hope-in-context', 'b2-modal-perfect-reproach'], [
      card('start-earlier-speak-now', 'situation', {
        prompt: '「もっと早く英語を始めていたら、今ごろはもっと上手に話せているだろう」を英語で表現し、条件と結果がそれぞれいつの話かも答えてください。',
        answer: '条件は過去、結果は今の話です。If I’d started learning English earlier, I’d be able to speak it much better now.',
        alternatives: [
          'If I’d started learning English sooner, I’d speak it a lot better now.',
          'I wish I’d started learning English earlier. I’d be much better at speaking it now.',
        ],
        explanation: '始めなかったのは過去なので、if の後ろは had started です。話す力は今のことなので、結果は would ＋ 動詞の原形にします。日本語の「〜ていたら…だろう」は時を区別しないので、条件と結果の時を別々に決めます。',
        examples: [['If I’d started learning English earlier, I’d be able to speak it much better now.', 'もっと早く英語を始めていたら、今ごろはもっと上手に話せているでしょう。']],
      }),
      card('advice-regret-past-result', 'composition', {
        prompt: '「彼の助言を聞いておけばよかった。そうしていたら、あんなにお金を無駄にしなかったのに」を英語で表現してください。',
        answer: 'I should have taken his advice. Then I wouldn’t have wasted so much money.',
        alternatives: [
          'I wish I’d listened to his advice. I wouldn’t have wasted all that money.',
          'If I’d followed his advice, I wouldn’t have wasted so much money.',
        ],
        explanation: 'しなかったことへの後悔は should have ＋ 過去分詞か、wish ＋ 過去完了で表します。お金を無駄にしたのも過去の事実なので、今の結果を表す would ＋ 原形とは違い、wouldn’t have wasted です。「助言を聞く」は従う意味なので、take・follow・listen to を使います。',
        examples: [['I should have taken his advice. Then I wouldn’t have wasted so much money.', '彼の助言を聞いておけばよかったです。そうしていたら、あんなにお金を無駄にしなかったでしょう。']],
      }),
      card('hope-result-wish-effort', 'composition', {
        prompt: '試験は終わり、結果はまだ分かりません。「受かっているといいけど、もっと勉強しておけばよかった」を英語で表現してください。',
        answer: 'I hope I’ve passed, but I wish I’d studied harder.',
        alternatives: [
          'I hope I passed, but I should have studied more.',
          'Hopefully I’ve passed, but I really should have revised more.',
        ],
        explanation: '合否はまだ分からないので hope を使い、後ろは現在完了か過去形が普通です（結果を待つ気持ちなら I hope I pass. も使います）。勉強不足は自分で分かっている事実なので、同じ文の後半は wish ＋ 過去完了か should have にします。前半を I wish I’d passed にすると、落ちたと分かっている意味になります。',
        examples: [['I hope I’ve passed, but I wish I’d studied harder.', '受かっているといいけれど、もっと勉強しておけばよかったです。']],
      }),
      card('reproach-could-have-called', 'composition', {
        prompt: '友人が連絡なしに1時間遅れて来ました。「せめて電話くらいくれてもよかったのに。ずっと待ってたんだよ」を英語で表現してください。',
        answer: 'You could at least have called me. I’ve been waiting for an hour.',
        alternatives: [
          'You might at least have called. I’ve been waiting here for an hour.',
          'You could have at least called me. I’ve been waiting for ages.',
        ],
        explanation: 'してくれなかったことへの不満は could have ＋ 過去分詞で表せます。at least は could at least have とも could have at least とも置けます。should have にすると、より強く責める響きになります。今まで待っていたので I’ve been waiting です。',
        examples: [['You could at least have called me. I’ve been waiting for an hour.', 'せめて電話くらいくれてもよかったのに。1時間も待っていたんだよ。']],
      }),
      card('backup-redo-now', 'composition', {
        prompt: '「あのときバックアップを取っていれば、今こんなにやり直さずに済んだのに」を英語で表現してください。',
        answer: 'If I’d backed up my files, I wouldn’t have to redo all this work now.',
        alternatives: [
          'If I’d made a backup back then, I wouldn’t be doing all this again now.',
          'I wish I’d backed everything up. Then I wouldn’t have to start all over again.',
        ],
        explanation: 'バックアップを取らなかったのは過去なので had backed up です。やり直しが必要なのは今なので、結果は wouldn’t have to ＋ 原形にします。「済んだのに」の「た」につられて wouldn’t have had to にすると、過去の一時点の話になります。',
        examples: [['If I’d backed up my files, I wouldn’t have to redo all this work now.', 'あのときファイルのバックアップを取っていれば、今こんなにやり直さずに済んだのに。']],
      }, {
        prompt: '「あのとき車を売っていなければ、今こんなに毎日バスで通わなくて済んだのに」を英語で表現してください。',
        answer: 'If I hadn’t sold my car, I wouldn’t have to take the bus every day now.',
        alternatives: [
          'I wish I hadn’t sold my car. Then I wouldn’t have to go everywhere by bus now.',
          'If I’d kept my car, I wouldn’t have to commute by bus every day now.',
        ],
        explanation: '車を売ったのは過去なので hadn’t sold です。バスで通う必要があるのは今なので、結果は wouldn’t have to ＋ 原形にします。「済んだのに」の「た」につられて wouldn’t have had to にすると、過去の話になります。',
        examples: [['If I hadn’t sold my car, I wouldn’t have to take the bus every day now.', 'あのとき車を売っていなければ、今こんなに毎日バスで通わなくて済んだのに。']],
      }),
    ]),

  topic('B2', 'composition', 'b2-compose-expectations-and-evidence', '見込みと根拠を区別して英文にする', 13,
    ['b2-will-have-inference', 'b2-modal-perfect-missing-evidence', 'b2-passive-reporting'], [
      card('repair-expected-not-confirmed', 'situation', {
        prompt: '「担当者によると、明日の昼までに修理が終わっているはずです。ただ、まだ確定ではありません」。見込みと確定の違いが分かるよう英語で表現してください。',
        answer: 'According to the technician, the repairs should be finished by noon tomorrow, but that hasn’t been confirmed yet.',
        alternatives: [
          'The technician says the repairs will have been completed by noon tomorrow, but it isn’t confirmed yet.',
          'The technician expects the repairs to be done by noon tomorrow, but nothing is certain yet.',
        ],
        explanation: 'According to で聞いた話だと示し、should be finished で「終わっているはず」を表します。まだ決まっていないことは hasn’t been confirmed で分けて書きます。確信の強い will have been completed は、The technician says ... と担当者の言葉として伝えるなら使えます。',
        examples: [['According to the technician, the repairs should be finished by noon tomorrow, but that hasn’t been confirmed yet.', '担当者によると、明日の昼までに修理が終わっているはずですが、まだ確定ではありません。']],
      }),
      card('restaurant-closed-book-elsewhere', 'composition', {
        prompt: '友人との会話です。「あのレストラン、もう閉店したらしいから、別の店を予約したほうがいいよ」を英語で表現してください。',
        answer: 'Apparently that restaurant has closed down, so we should book somewhere else.',
        alternatives: [
          'I heard that restaurant has closed, so we’d better book a different place.',
          'It seems that restaurant has shut down, so let’s book somewhere else.',
        ],
        explanation: '「らしい」は人から聞いた話なので、Apparently や I heard で示します。閉店して今もないので、現在完了 has closed が合います（米国では過去形 closed down もよく使います）。The restaurant is said to have closed は報道のような改まった言い方なので、友人との会話には硬すぎます。',
        examples: [['Apparently that restaurant has closed down, so we should book somewhere else.', 'あのレストランはもう閉店したらしいから、別の店を予約したほうがいいよ。']],
      }),
      card('lost-should-have-sent-address', 'composition', {
        prompt: '約束の時間を過ぎても彼が来ません。「道を間違えたのかもしれない。住所を送っておけばよかった」を英語で表現してください。',
        answer: 'He might have gone the wrong way. I should have sent him the address.',
        alternatives: [
          'Maybe he’s got lost. I wish I’d sent him the address.',
          'He may have taken a wrong turn. I should’ve sent him the address.',
        ],
        explanation: '確かめていない過去の出来事は might have ＋ 過去分詞で推量します。送らなかったことへの後悔は should have ＋ 過去分詞です。形は同じ have ＋ 過去分詞ですが、might は可能性、should は後悔を表します。',
        examples: [['He might have gone the wrong way. I should have sent him the address.', '彼は道を間違えたのかもしれません。住所を送っておけばよかったです。']],
      }),
      card('meeting-over-no-word', 'composition', {
        prompt: '「会議はもう終わっているころだけど、まだ誰からも連絡がない。何かあったのかもしれない」を英語で表現してください。',
        answer: 'The meeting will have finished by now, but I still haven’t heard from anyone. Something might have happened.',
        alternatives: [
          'The meeting should be over by now, but nobody has got in touch yet. Maybe something has happened.',
          'The meeting should have finished by now, but no one has been in touch. Something may have come up.',
        ],
        explanation: '「終わっているころ」は予定から考えた推量なので、will have finished by now や should be over by now で表します。連絡がないのは今確かな事実なので、現在完了で書きます。最後の文は確かでない推量なので might have happened です。',
        examples: [['The meeting will have finished by now, but I still haven’t heard from anyone. Something might have happened.', '会議はもう終わっているころですが、まだ誰からも連絡がありません。何かあったのかもしれません。']],
      }),
      card('report-accident-cause', 'composition', {
        prompt: 'ニュースの文です。「報告書によると、事故は機械の故障が原因だと考えられている」を英語で表現してください。',
        answer: 'According to the report, the accident is thought to have been caused by a mechanical fault.',
        alternatives: [
          'The report says that the accident is believed to have been caused by a mechanical fault.',
          'According to the report, it is thought that the accident was caused by a fault in the machine.',
        ],
        explanation: '考えられているのは今で、事故が起きたのは過去です。そのため is thought の後ろは to have been caused にします。事故は故障によって引き起こされた側なので受け身です。It is thought that ... was caused でも同じ内容を表せます。',
        examples: [['According to the report, the accident is thought to have been caused by a mechanical fault.', '報告書によると、事故は機械の故障が原因だと考えられています。']],
      }, {
        prompt: 'ニュースの文です。「警察によると、火事は古い電気ストーブが原因だとみられているが、まだ調査が続いている」を英語で表現してください。',
        answer: 'According to the police, the fire is believed to have been caused by an old electric heater, but the investigation is still going on.',
        alternatives: [
          'Police say the fire is thought to have been caused by an old electric heater, but they are still investigating.',
          'According to the police, it is believed that the fire was caused by an old electric heater, but the investigation is continuing.',
        ],
        explanation: '「みられている」のは今で、火事は過去なので is believed to have been caused です。まだ確定していないことは、調査が続いているという事実として is still going on で分けて書きます。',
        examples: [['According to the police, the fire is believed to have been caused by an old electric heater, but the investigation is still going on.', '警察によると、火事は古い電気ストーブが原因だとみられていますが、まだ調査が続いています。']],
      }),
    ]),

  topic('B2', 'composition', 'b2-compose-work-progress', '仕事の経過と今後の見通しを伝える', 15,
    ['b2-future-deadline-and-duration', 'b2-time-in-short-reports', 'b2-arranging-and-doing'], [
      card('six-months-not-half', 'situation', {
        prompt: '「今度の金曜でこの案件に関わって半年になるが、まだ半分も終わっていない」。それぞれいつの時点の話かを考えて、英語で表現してください。',
        answer: '半年は金曜の時点、半分も終わっていないのは今の話です。On Friday, I’ll have been working on this project for six months, but it’s still not even half finished.',
        alternatives: [
          'It’ll be six months on Friday since I started on this project, but it’s not even half done yet.',
          'By this Friday, I’ll have been on this project for six months, but we haven’t even finished half of it.',
        ],
        explanation: '金曜の時点までに続く期間は will have been working ... for six months で表します。半分も終わっていないのは今の状態なので、現在形か現在完了にします。両方を未来の形にすると、今の進み具合が伝わりません。',
        examples: [['On Friday, I’ll have been working on this project for six months, but it’s still not even half finished.', '金曜でこの案件に関わって半年になりますが、まだ半分も終わっていません。']],
      }),
      card('testing-so-far', 'composition', {
        prompt: '進捗報告です。「先月から新しいシステムを試していますが、今のところ大きな問題はありません。来月末には全部署に導入されているはずです」を英語で表現してください。',
        answer: 'We’ve been testing the new system since last month, and so far there haven’t been any major problems. It should have been introduced in every department by the end of next month.',
        alternatives: [
          'We’ve been trying out the new system since last month, and we haven’t had any serious problems so far. It’ll have been rolled out to all departments by the end of next month.',
          'We started testing the new system last month, and no major issues have come up so far. By the end of next month, every department should be using it.',
        ],
        explanation: '先月から今も続く試験は現在完了進行形 have been testing、今までの結果は現在完了と so far で表します。来月末という期限までに済んでいる見込みは should have been ＋ 過去分詞です。「試しています」を We are testing にすると、since last month とつながりません。',
        examples: [['We’ve been testing the new system since last month, and so far there haven’t been any major problems. It should have been introduced in every department by the end of next month.', '先月から新しいシステムを試していますが、今のところ大きな問題はありません。来月末には全部署に導入されているはずです。']],
      }),
      card('away-have-someone-deliver', 'composition', {
        prompt: '「来週はずっと出張なので、書類は誰かに届けてもらいます」を英語で表現してください。',
        answer: 'I’ll be away on business all next week, so I’ll have someone deliver the documents.',
        alternatives: [
          'I’m away on a business trip all next week, so I’ll get someone to drop off the documents.',
          'I’ll be travelling for work all next week, so I’ll have the documents delivered.',
        ],
        explanation: '決まっている来週の不在は I’ll be away や I’m away で表せます。「誰かに届けてもらう」は自分が手配することなので、have ＋ 人 ＋ 原形や get ＋ 人 ＋ to ＋ 原形を使います。Someone will deliver them だけでは、手配したことが伝わりません。',
        examples: [['I’ll be away on business all next week, so I’ll have someone deliver the documents.', '来週はずっと出張なので、書類は誰かに届けてもらいます。']],
      }, {
        prompt: '「明日は一日中研修なので、電話は同僚に取ってもらいます」を英語で表現してください。',
        answer: 'I’ll be on a training course all day tomorrow, so I’ll get a colleague to take my calls.',
        alternatives: [
          'I’m on a training course all day tomorrow, so I’ll ask a colleague to answer my phone.',
          'I’ll be in training all day tomorrow, so I’ve asked a colleague to take my calls.',
        ],
        explanation: '決まっている明日の予定は I’ll be on ... や I’m on ... で表せます。同僚に頼んで代わりにしてもらうので get ＋ 人 ＋ to ＋ 原形を使います。対等な相手には、指示の響きがある have より get ... to や ask ... to が無難です。',
        examples: [['I’ll be on a training course all day tomorrow, so I’ll get a colleague to take my calls.', '明日は一日中研修なので、電話は同僚に取ってもらいます。']],
      }),
      card('ten-done-at-this-rate', 'composition', {
        prompt: '「面談はまだ10人しか終わっていない。この調子だと、月末までに全員とは終わらないだろう」を英語で表現してください。',
        answer: 'We’ve only interviewed ten people so far. At this rate, we won’t have interviewed everyone by the end of the month.',
        alternatives: [
          'Only ten interviews have been done so far. At this rate, we won’t get through them all by the end of the month.',
          'We’ve only seen ten people so far, so at this rate we won’t have finished all the interviews by the end of the month.',
        ],
        explanation: '今までに終えた人数は現在完了 have interviewed で伝えます。月末という期限の時点で終わっていない見込みは won’t have ＋ 過去分詞です。「この調子だと」は at this rate で表せます。',
        examples: [['We’ve only interviewed ten people so far. At this rate, we won’t have interviewed everyone by the end of the month.', '面談はまだ10人しか終わっていません。この調子だと、月末までに全員とは終わらないでしょう。']],
      }),
      card('brochure-translated-ready', 'composition', {
        prompt: '「パンフレットの英訳は外部の業者に頼んであるので、水曜までには仕上がっているはずです」を英語で表現してください。',
        answer: 'We’re having the brochure translated by an outside company, so it should be ready by Wednesday.',
        alternatives: [
          'We’ve arranged for an outside company to translate the brochure, so it should be done by Wednesday.',
          'An outside company is translating the brochure for us, so it should be finished by Wednesday.',
        ],
        explanation: '業者に頼んで進めていることは have ＋ 物 ＋ 過去分詞で表し、頼んだ作業が今進んでいるので We’re having とします。「仕上がっているはず」は期限までの見込みなので should be ready by Wednesday です。We’re translating ... にすると、自分たちで訳していることになります。',
        examples: [['We’re having the brochure translated by an outside company, so it should be ready by Wednesday.', 'パンフレットの英訳は外部の業者に頼んであるので、水曜までには仕上がっているはずです。']],
      }),
    ]),

  topic('B2', 'composition', 'b2-compose-opinions-and-concessions', '主張と譲歩を組み立てる', 31,
    ['b2-fact-or-hypothetical-concession', 'b2-cleft', 'b2-whatever-the-condition'], [
      card('problem-not-budget', 'situation', {
        prompt: '会議で「問題は予算ではなく、時間の使い方だ」と言います。何に焦点を当てるかを考えて、英語で表現してください。',
        answer: '焦点は「時間の使い方」です。The problem isn’t the budget; it’s how we use our time.',
        alternatives: [
          'It’s not the budget that’s the problem; it’s how we use our time.',
          'The real problem is how we use our time, not the budget.',
        ],
        explanation: '否定する「予算」を先に出し、本当に言いたい「時間の使い方」を後ろに置くと、焦点がはっきりします。It’s not ... that ... の強調構文も使えます。「時間の使い方」は how we use our time のように節にすると自然です。',
        examples: [['The problem isn’t the budget; it’s how we use our time.', '問題は予算ではなく、時間の使い方です。']],
      }),
      card('however-tired-reply', 'composition', {
        prompt: '「どんなに疲れていても、メールの返信だけはその日のうちにしています」を英語で表現してください。',
        answer: 'However tired I am, I always make sure I reply to emails on the same day.',
        alternatives: [
          'No matter how tired I am, I always answer my emails the same day.',
          'Even when I’m really tired, I make sure to reply to emails that day.',
        ],
        explanation: '「どんなに〜でも」は However ＋ 形容詞 ＋ 主語 ＋ 動詞か、No matter how で表します。「返信だけは」を only で訳すと、「返信しかしない」という意味になりがちです。ほかはともかく必ずすることは、always や make sure で表せます。',
        examples: [['However tired I am, I always make sure I reply to emails on the same day.', 'どんなに疲れていても、メールの返信だけはその日のうちにしています。']],
      }, {
        prompt: '「どんなに急いでも、もう最終バスには間に合わないと思います」を英語で表現してください。',
        answer: 'However fast we go, I don’t think we’ll make the last bus.',
        alternatives: [
          'No matter how fast we go, I don’t think we’ll catch the last bus.',
          'No matter how much we hurry, I don’t think we’ll get to the last bus in time.',
        ],
        explanation: '「どんなに〜ても」は However ＋ 副詞 ＋ 主語 ＋ 動詞か、No matter how で表します。後ろは未来のことでも現在形 we go です。「間に合わないと思う」は I think we won’t より、I don’t think we’ll ... と否定を前に出すほうが普通です。',
        examples: [['However fast we go, I don’t think we’ll make the last bus.', 'どんなに急いでも、もう最終バスには間に合わないと思います。']],
      }),
      card('convenient-not-everyone', 'composition', {
        prompt: '「便利なのは確かだが、だからといって全員に必要なわけではない」を英語で表現してください。',
        answer: 'It’s certainly convenient, but that doesn’t mean everyone needs it.',
        alternatives: [
          'Admittedly, it’s convenient, but not everyone needs it.',
          'It’s true that it’s convenient, but that doesn’t mean everybody needs one.',
        ],
        explanation: '「確かに〜だが」は certainly や It’s true that で一度認めてから、but で主張に移ります。「だからといって〜わけではない」は that doesn’t mean が合います。Everyone doesn’t need it は「誰も必要としない」とも読めるので、not everyone が確実です。',
        examples: [['It’s certainly convenient, but that doesn’t mean everyone needs it.', '便利なのは確かですが、だからといって全員に必要なわけではありません。']],
      }),
      card('even-if-manager-objects', 'composition', {
        prompt: '部長の反応はまだ分かりません。「たとえ部長に反対されても、この案は出すつもりです」を英語で表現してください。',
        answer: 'Even if my manager is against it, I’m still going to put this proposal forward.',
        alternatives: [
          'Even if my boss objects, I still intend to submit this proposal.',
          'I’m going to put this idea forward even if the manager doesn’t like it.',
        ],
        explanation: '反対されるかはまだ分からないので、仮の場合を表す even if を使います。even though にすると、すでに反対されていることになります。「反対される」は受け身にせず、my manager is against it のように部長を主語にすると自然です。',
        examples: [['Even if my manager is against it, I’m still going to put this proposal forward.', 'たとえ部長に反対されても、この案は出すつもりです。']],
      }),
      card('true-but-what-matters', 'composition', {
        prompt: '「新しいやり方に慣れるのに時間がかかるのは事実だが、大事なのは最終的にミスが減るかどうかだ」を英語で表現してください。',
        answer: 'It’s true that the new method takes time to get used to, but what really matters is whether it reduces mistakes in the end.',
        alternatives: [
          'Admittedly, it takes time to get used to the new method, but the important thing is whether it cuts down on mistakes in the long run.',
          'The new approach does take a while to get used to, but what matters is whether we make fewer mistakes in the end.',
        ],
        explanation: 'It’s true that ... で相手の指摘を認め、but の後ろで主張を述べます。「大事なのは」を what really matters is とすると、言いたい内容を文の後ろに置いて目立たせられます。「〜かどうか」に当たるのが whether の節です。',
        examples: [['It’s true that the new method takes time to get used to, but what really matters is whether it reduces mistakes in the end.', '新しいやり方に慣れるのに時間がかかるのは事実ですが、本当に大事なのは最終的にミスが減るかどうかです。']],
      }),
    ]),

  topic('B2', 'composition', 'b2-compose-polite-emails', '依頼や苦情をていねいなメール文にする', 28,
    ['b2-softening-in-requests', 'b2-formal-register', 'b2-passive-perfect-other-times'], [
      card('order-fact-and-impression', 'situation', {
        prompt: '店への問い合わせメールです。「先週注文した商品がまだ届いておらず、追跡番号も使えないようです」。事実と推測を書き分けて英語で表現してください。',
        answer: '届いていないのは事実、追跡番号は推測です。My order from last week hasn’t arrived yet, and the tracking number doesn’t seem to work.',
        alternatives: [
          'The item I ordered last week still hasn’t arrived, and the tracking number doesn’t appear to be working.',
          'I placed an order last week, but it hasn’t arrived yet, and the tracking number seems to be invalid.',
        ],
        explanation: '届いていないことは確かなので、hasn’t arrived とはっきり書きます。事実まで seem でぼかすと、何を確認してほしいのかが伝わりにくくなるからです。追跡番号が使えないのは自分で試した印象なので、doesn’t seem to work で控えめに書けます。',
        examples: [['My order from last week hasn’t arrived yet, and the tracking number doesn’t seem to work.', '先週注文した商品がまだ届いておらず、追跡番号も使えないようです。']],
      }),
      card('reschedule-if-convenient', 'composition', {
        prompt: '取引先へのメールです。「ご都合がよろしければ、会議を木曜日に変更していただけますか」を英語で表現してください。',
        answer: 'If it’s convenient for you, could we move the meeting to Thursday?',
        alternatives: [
          'If Thursday suits you, could we possibly reschedule the meeting?',
          'Would you mind if we moved the meeting to Thursday?',
        ],
        explanation: '「ご都合がよければ」は If it’s convenient for you で、人を主語にした If you are convenient は誤りです。日程は双方に関わるので、could we ... と自分たちを主語にすると押しつけになりません。Would you mind if we moved ... の過去形も控えめな響きです。',
        examples: [['If it’s convenient for you, could we move the meeting to Thursday?', 'ご都合がよろしければ、会議を木曜日に変更できないでしょうか。']],
      }, {
        prompt: '取引先へのメールです。「ご都合のよい日時をいくつか教えていただけますか」を英語で表現してください。',
        answer: 'Could you let me know a few dates and times that would be convenient for you?',
        alternatives: [
          'Could you tell me some dates and times that suit you?',
          'I’d be grateful if you could suggest a few times that work for you.',
        ],
        explanation: '「ご都合のよい日時」は dates and times that are convenient for you のように、convenient で日時を説明します。your convenient time や when you are convenient のように、人を「都合がよい」とする形にはしません。would be にすると、より控えめです。',
        examples: [['Could you let me know a few dates and times that would be convenient for you?', 'ご都合のよい日時をいくつか教えていただけますか。']],
      }),
      card('invoice-differs-check', 'composition', {
        prompt: '「請求書の金額が見積もりと異なっているようなので、ご確認いただけますか」を英語のメール文で表現してください。',
        answer: 'The amount on the invoice seems to be different from the quote. Could you please check it?',
        alternatives: [
          'It appears that the invoice amount does not match the quotation. Could you look into this?',
          'The invoice total seems to differ from your quote. I’d be grateful if you could check it.',
        ],
        explanation: '相手の誤りと決めつけないよう、「ようなので」を seems to be や It appears that で表します。依頼は Could you please ...? や I’d be grateful if you could ... のように、相手が答えやすい形にします。',
        examples: [['The amount on the invoice seems to be different from the quote. Could you please check it?', '請求書の金額が見積もりと異なっているようです。ご確認いただけますか。']],
      }),
      card('attached-look-before-meeting', 'composition', {
        prompt: '「会議の前に添付の資料に目を通していただけると助かります。特に3ページの数字が正しいかご確認ください」を英語のメール文で表現してください。',
        answer: 'I’d be grateful if you could look through the attached document before the meeting. In particular, could you check whether the figures on page 3 are correct?',
        alternatives: [
          'It would be very helpful if you could have a look at the attached file before the meeting. In particular, could you check if the figures on page 3 are correct?',
          'I’d appreciate it if you could read through the attached document before the meeting, especially to check whether the figures on page 3 are right.',
        ],
        explanation: '「〜していただけると助かります」は I’d be grateful if you could ... で、仮定の could が相手に選ぶ余地を残します。「正しいかご確認ください」は check whether ... で、確認してほしい点を節にします。I’d appreciate it if ... では it を省かないのが標準的です。',
        examples: [['I’d be grateful if you could look through the attached document before the meeting. In particular, could you check whether the figures on page 3 are correct?', '会議の前に添付の資料に目を通していただけると助かります。特に3ページの数字が正しいかご確認ください。']],
      }),
      card('told-repaired-by-monday', 'composition', {
        prompt: '「月曜までに修理が終わると伺っていましたが、まだ終わっていないようです。状況を教えていただけますか」を英語で表現してください。',
        answer: 'I was told that the repairs would be completed by Monday, but they don’t seem to have been finished yet. Could you give me an update?',
        alternatives: [
          'I understood that the repairs would have been finished by Monday, but this does not appear to be the case. Could you let me know how things stand?',
          'We were informed that the repair work would be done by Monday, but it still seems to be unfinished. Could you update me on the situation?',
        ],
        explanation: '「伺っていました」は過去に聞いた話なので I was told that ... とし、聞いた内容の will は would にします。まだ終わっていないことは、相手を責めすぎないよう don’t seem to have been finished で表します。',
        examples: [['I was told that the repairs would be completed by Monday, but they don’t seem to have been finished yet. Could you give me an update?', '月曜までに修理が終わると伺っていましたが、まだ終わっていないようです。状況を教えていただけますか。']],
      }),
    ]),

  topic('B2', 'composition', 'b2-compose-processes', '手順や仕組みを受け身と分詞で説明する', 31,
    ['b2-passive-information-flow', 'b2-participle-short-clauses', 'b2-modal-passive'], [
      card('until-application-approved', 'situation', {
        prompt: '作業の決まりを説明します。「申請が承認されるまで、作業を始めることはできません」。主語を何にするかを考えて英語で表現してください。',
        answer: '承認する人は重要でないので、申請を主語にした受け身で表します。Work can’t start until the application has been approved.',
        alternatives: [
          'No work can begin until the application is approved.',
          'You can’t start work until your application has been approved.',
        ],
        explanation: '誰が承認するかは重要でないので、承認は受け身 has been approved で表します。until の後ろは未来のことでも、普通は現在形か現在完了です。現在完了にすると、承認が済んでいることがはっきりします。',
        examples: [['Work can’t start until the application has been approved.', '申請が承認されるまで、作業を始めることはできません。']],
      }, {
        prompt: '手続きを案内します。「注文が確定すると、確認のメールが送られます」。主語を何にするかを考えて英語で表現してください。',
        answer: '確定する人や送る人は重要でないので、注文とメールを主語にした受け身で表します。Once your order has been confirmed, a confirmation email will be sent to you.',
        alternatives: [
          'When your order is confirmed, you’ll receive a confirmation email.',
          'A confirmation email will be sent once the order has been confirmed.',
        ],
        explanation: '日本語の「確定する」は自動詞のようですが、英語の confirm は「確定させる」という他動詞です。注文を主語にするなら is confirmed や has been confirmed と受け身にします。once の後ろは未来でも現在形か現在完了です。',
        examples: [['Once your order has been confirmed, a confirmation email will be sent to you.', '注文が確定すると、確認のメールが送られます。']],
      }),
      card('data-backed-up-kept', 'composition', {
        prompt: 'システムの説明です。「データは毎晩自動的にバックアップされ、30日間保存されたあとで削除されます」を英語で表現してください。',
        answer: 'The data is automatically backed up every night and kept for 30 days before being deleted.',
        alternatives: [
          'Data is backed up automatically each night and stored for 30 days, after which it is deleted.',
          'All data is automatically backed up every night. It is kept for thirty days and then deleted.',
        ],
        explanation: 'データは処理を受ける側なので、主語にして受け身を並べ、2つ目の is は省けます。before の後ろは -ing 形で、削除される側なので being deleted とします。data は単数扱いが一般的ですが、専門的な文では複数扱いもあります。',
        examples: [['The data is automatically backed up every night and kept for 30 days before being deleted.', 'データは毎晩自動的にバックアップされ、30日間保存されたあとで削除されます。']],
      }),
      card('feedback-discussed-next', 'composition', {
        prompt: '「社員から集めた意見は、次の会議で話し合われる予定です」を英語で表現してください。',
        answer: 'The feedback collected from staff will be discussed at the next meeting.',
        alternatives: [
          'The comments we’ve collected from staff are going to be discussed at the next meeting.',
          'The opinions gathered from employees will be discussed at our next meeting.',
        ],
        explanation: '「社員から集めた」は名詞の後ろに collected from staff と置いて説明します。過去分詞が語句を伴うときは、名詞の前ではなく後ろに置きます。話し合うのは参加者ですが、意見を主語にして will be discussed とすると話題がそろいます。',
        examples: [['The feedback collected from staff will be discussed at the next meeting.', '社員から集めた意見は、次の会議で話し合われる予定です。']],
      }),
      card('form-black-ink', 'composition', {
        prompt: '申込書の注意書きです。「この用紙は黒のペンで記入し、受付に提出してください。コピーは受け付けられません」を英語で表現してください。',
        answer: 'This form must be completed in black ink and handed in at reception. Photocopies cannot be accepted.',
        alternatives: [
          'This form should be filled in with a black pen and submitted at reception. Copies will not be accepted.',
          'Please complete this form in black ink and hand it in at reception. We cannot accept photocopies.',
        ],
        explanation: '書面の決まりでは、用紙を主語にして must be completed のように、助動詞の後ろに be ＋ 過去分詞を置く形がよく使われます。「受け付けられません」も cannot be accepted とします。Please で始める能動の文も、案内として自然です。',
        examples: [['This form must be completed in black ink and handed in at reception. Photocopies cannot be accepted.', 'この用紙は黒のペンで記入し、受付に提出してください。コピーは受け付けられません。']],
      }),
      card('bottles-process-passive', 'composition', {
        prompt: '工場見学の説明です。「回収したペットボトルは洗って細かく砕き、新しい製品の原料にします」を英語で表現してください。',
        answer: 'The plastic bottles we collect are washed and shredded, and then used to make new products.',
        alternatives: [
          'Collected plastic bottles are washed and broken into small pieces before being used as material for new products.',
          'Once they have been washed and shredded, the plastic bottles we collect are turned into new products.',
        ],
        explanation: '日本語は「〜します」と、する人を言わずに書けます。英語では主語が必要なので、手順の説明ではボトルを主語にして受け身を並べるのが普通です。見学者に話す場面なら、we を主語にした能動の文も使えます。',
        examples: [['The plastic bottles we collect are washed and shredded, and then used to make new products.', '回収したペットボトルは洗って細かく砕き、新しい製品の原料にします。']],
      }),
    ]),

  topic('B2', 'composition', 'b2-compose-describing-people', '人や物の特徴を一文で詳しく伝える', 21,
    ['b2-relative-extended', 'b2-apposition-for-readers', 'b2-as-if'], [
      card('just-joined-acts-like-president', 'situation', {
        prompt: '「彼女は入会したばかりなのに、もう会長みたいに振る舞っている」。実際は会長ではないことが伝わるように英語で表現してください。',
        answer: 'She’s only just joined the club, but she’s already acting as if she were the president.',
        alternatives: [
          'She’s only just joined, but she’s already behaving as if she was the president.',
          'She joined the club only recently, but she already behaves as though she were the president.',
        ],
        explanation: 'as if の後ろを were（会話では was も使います）にすると、実際とは違うと話し手が考えていることを示せます。入会して間もない今の状態は has only just joined、今の態度は is acting で表します。',
        examples: [['She’s only just joined the club, but she’s already acting as if she were the president.', '彼女は入会したばかりなのに、もう会長のように振る舞っています。']],
      }),
      card('hotel-five-minutes', 'composition', {
        prompt: '「私たちが泊まったホテルは駅から歩いて5分のところにありましたが、部屋は写真で見たより狭かったです」を英語で表現してください。',
        answer: 'The hotel we stayed at was a five-minute walk from the station, but the room was smaller than it had looked in the photos.',
        alternatives: [
          'The hotel where we stayed was five minutes’ walk from the station, but the room was smaller than it looked in the pictures.',
          'The hotel we stayed in was only five minutes from the station on foot, but our room was smaller than in the photos.',
        ],
        explanation: '「私たちが泊まった」は The hotel の後ろに we stayed at と続け、stay at の at は文末に残します。「歩いて5分」は a five-minute walk で、ハイフンでつないだ minute は単数形です。写真を見たのは泊まる前なので、比べる部分は had looked にできます。',
        examples: [['The hotel we stayed at was a five-minute walk from the station, but the room was smaller than it had looked in the photos.', '私たちが泊まったホテルは駅から歩いて5分のところにありましたが、部屋は写真で見たより狭かったです。']],
      }),
      card('tanaka-retired-adviser', 'composition', {
        prompt: '社内のお知らせです。「去年退職した田中さんが、今月から顧問として戻ってきます」を英語で表現してください。',
        answer: 'Mr Tanaka, who retired last year, is coming back as an adviser this month.',
        alternatives: [
          'Mr Tanaka, who retired last year, will be returning as an adviser from this month.',
          'Mr Tanaka retired last year, and he’s rejoining us as an adviser this month.',
        ],
        explanation: '田中さんが誰かは分かっているので、退職したことはコンマで区切った who の節で補足します。コンマがないと、何人かいる田中さんの中から去年退職した人を選ぶように読めます。決まった予定なので is coming back が自然です。',
        examples: [['Mr Tanaka, who retired last year, is coming back as an adviser this month.', '去年退職した田中さんが、今月から顧問として戻ってきます。']],
      }, {
        prompt: '製品の紹介です。「先月発売された新モデルは、前のモデルより軽く、電池も長持ちします」を英語で表現してください。',
        answer: 'The new model, which was released last month, is lighter than the previous one and has a longer battery life.',
        alternatives: [
          'The new model, released last month, is lighter than the old one, and its battery lasts longer.',
          'Released last month, the new model is lighter than the previous one and has a longer-lasting battery.',
        ],
        explanation: '新モデルは一つに決まっているので、発売時期はコンマで挟んだ which の節か、released last month のような分詞で補足します。主語と動詞 is lighter の間に補足が入っても、主語は The new model のままです。',
        examples: [['The new model, which was released last month, is lighter than the previous one and has a longer battery life.', '先月発売された新モデルは、前のモデルより軽く、電池も長持ちします。']],
      }),
      card('forty-half-beginners', 'composition', {
        prompt: '「参加者は40人で、そのうち半分以上が初心者でしたが、全員が最後まで残りました」を1文の英語で表現してください。',
        answer: 'There were 40 participants, more than half of whom were beginners, but they all stayed until the end.',
        alternatives: [
          'There were 40 participants, and more than half of them were beginners, but everyone stayed until the end.',
          'Forty people took part, over half of whom were beginners, but all of them stayed to the end.',
        ],
        explanation: '「そのうち半分以上」は more than half of whom で、前の participants を受けます。人なので whom、物なら which です。of them を使うなら and が必要で、コンマだけでは2つの文をつなげません。最後の「全員が残った」は but で続けます。',
        examples: [['There were 40 participants, more than half of whom were beginners, but they all stayed until the end.', '参加者は40人で、そのうち半分以上が初心者でしたが、全員が最後まで残りました。']],
      }),
      card('woman-red-hat-grandmother', 'composition', {
        prompt: '写真を見せながら話します。「この赤い帽子の女性が私の祖母で、昔は小学校の先生でした」を1文の英語で表現してください。',
        answer: 'The woman in the red hat is my grandmother, who used to be a primary school teacher.',
        alternatives: [
          'The woman wearing the red hat is my grandmother, a former primary school teacher.',
          'The woman in the red hat is my grandmother, who was once a primary school teacher.',
        ],
        explanation: '「赤い帽子の」はどの女性かを特定する情報なので、in the red hat を名詞のすぐ後ろに置きます。元教師だったことは追加の情報なので、コンマの後ろに who の節か、a former teacher のような名詞句で補います。',
        examples: [['The woman in the red hat is my grandmother, who used to be a primary school teacher.', 'この赤い帽子の女性が私の祖母で、昔は小学校の先生でした。']],
      }),
    ]),

  topic('B2', 'composition', 'b2-compose-reporting-others', '人の発言や考えを自分の言葉で伝える', 20,
    ['b2-report-without-changing-force', 'b2-report-recommendation-patterns', 'b2-reported-belief-time'], [
      card('manager-said-should-review', 'situation', {
        prompt: '先週の会議の話です。「部長は、予算が足りなければ計画を見直すべきだと言っていた」。助言の強さを変えずに英語で表現してください。',
        answer: 'The manager said that if there wasn’t enough money in the budget, we should review the plan.',
        alternatives: [
          'My manager said we should rethink the plan if the budget wasn’t big enough.',
          'The manager told us that if the budget turned out to be too small, we should look at the plan again.',
        ],
        explanation: '助言の should は過去の発言を伝えるときもそのまま使います。told us to review にすると、助言ではなく指示として伝わります。if の節は発言の時点に合わせて過去形にするのが普通ですが、今も当てはまるなら現在形でもかまいません。',
        examples: [['The manager said that if there wasn’t enough money in the budget, we should review the plan.', '部長は、予算が足りなければ計画を見直すべきだと言っていました。']],
      }),
      card('promised-reply-by-monday', 'composition', {
        prompt: '「彼女は月曜までに返事をくれると約束したのに、まだ何の連絡もない」を英語で表現してください。',
        answer: 'She promised she’d get back to me by Monday, but I still haven’t heard anything.',
        alternatives: [
          'She promised to reply by Monday, but I haven’t heard from her yet.',
          'She promised that she would answer by Monday, but there’s been no word from her so far.',
        ],
        explanation: '「約束した」は said ではなく promised で伝えると、発言の強さが保てます。約束の内容は promised to reply か、promised (that) she would ... で表します。連絡がないのは今までのことなので、現在完了 haven’t heard です。',
        examples: [['She promised she’d get back to me by Monday, but I still haven’t heard anything.', '彼女は月曜までに返事をくれると約束したのに、まだ何の連絡もありません。']],
      }),
      card('wondered-why-not-told', 'composition', {
        prompt: '「彼女はどうしてもっと早く言ってくれなかったのだろうと思いました」を英語で表現してください。',
        answer: 'I wondered why she hadn’t told me sooner.',
        alternatives: [
          'I wondered why she hadn’t said anything earlier.',
          'I couldn’t understand why she hadn’t told me before.',
        ],
        explanation: '「〜だろうと思った」と疑問を抱いたことは、thought ではなく wondered で表します。why の後ろは she hadn’t told の語順にし、疑問文の語順にしません。言わなかったのは思った時点より前なので、過去完了にします。',
        examples: [['I wondered why she hadn’t told me sooner.', '彼女はどうしてもっと早く言ってくれなかったのだろうと思いました。']],
      }, {
        prompt: '「彼は、どうして誰も手伝ってくれなかったのかと私に聞いた」を英語で表現してください。',
        answer: 'He asked me why nobody had helped him.',
        alternatives: [
          'He asked me why no one had helped him.',
          'He wanted to know why nobody had given him a hand.',
        ],
        explanation: '質問を伝えるときは asked me why の後ろを nobody had helped の語順にし、疑問文の語順にしません。手伝わなかったのは聞いた時点より前なので、過去完了にします。',
        examples: [['He asked me why nobody had helped him.', '彼は、どうして誰も手伝ってくれなかったのかと私に聞きました。']],
      }),
      card('insisted-not-told', 'composition', {
        prompt: '「彼女は、自分は何も聞かされていないと言い張った」を英語で表現してください。',
        answer: 'She insisted that she hadn’t been told anything.',
        alternatives: [
          'She insisted that nobody had told her anything.',
          'She kept saying that she hadn’t heard anything about it.',
        ],
        explanation: '「言い張る」は insist that で、主張を譲らないことを伝えます。said では強さが弱まります。この insist は事実の主張なので、that の後ろは原形ではなく、時制を合わせた形です。聞かされていないのは言い張った時より前なので hadn’t been told です。',
        examples: [['She insisted that she hadn’t been told anything.', '彼女は、自分は何も聞かされていないと言い張りました。']],
      }),
      card('customers-say-descriptions', 'composition', {
        prompt: '社内報告です。「お客様から、商品の説明が分かりにくいという声が寄せられています」を英語で表現してください。',
        answer: 'We’ve had complaints from customers that the product descriptions are hard to understand.',
        alternatives: [
          'Customers have been telling us that the product descriptions are confusing.',
          'Several customers have said that our product descriptions are difficult to follow.',
        ],
        explanation: '声は今までに何度も届いているので、We’ve had や have been telling のように現在完了を使います。説明が分かりにくいのは今も当てはまるので、that の後ろは are のままです。「寄せられている」を受け身で直訳するより、客や自分たちを主語にすると自然です。',
        examples: [['We’ve had complaints from customers that the product descriptions are hard to understand.', 'お客様から、商品の説明が分かりにくいという声が寄せられています。']],
      }),
    ]),

  topic('B2', 'composition', 'b2-compose-plans-with-uncertainty', '不確かな予定と条件を組み合わせて伝える', 13,
    ['b2-future-progress-appointments', 'b2-supposing-scenario-planning', 'b2-completion-in-time-clauses'], [
      card('everyone-swimming-by-then', 'situation', {
        prompt: '「天気次第だけど、私たちが着くころには、みんなもう泳いでいるだろう」。「着くころ」と「泳いでいる」の形を考えて英語で表現してください。',
        answer: 'It depends on the weather, but by the time we get there, everyone will probably be swimming already.',
        alternatives: [
          'If the weather’s nice, everyone will probably already be swimming by the time we arrive.',
          'Weather permitting, they’ll probably all be in the water by the time we get there.',
        ],
        explanation: 'by the time の後ろは未来のことでも現在形 we get there にします。着いた時点で泳いでいる最中なので will be swimming です。will have swum にすると、着く前に泳ぎ終わっていることになります。',
        examples: [['It depends on the weather, but by the time we get there, everyone will probably be swimming already.', '天気次第ですが、私たちが着くころには、みんなもう泳いでいるでしょう。']],
      }),
      card('not-back-leave-at-reception', 'composition', {
        prompt: '同僚へのお願いです。「4時までに私が戻っていなかったら、契約書は受付に預けておいてもらえますか」を英語で表現してください。',
        answer: 'If I’m not back by four, could you leave the contract at reception?',
        alternatives: [
          'If I haven’t got back by four, could you leave the contract with reception?',
          'Could you leave the contract at reception if I haven’t returned by four?',
        ],
        explanation: 'if の後ろは未来のことでも、普通は現在形か現在完了にします。「戻っていなかったら」は I’m not back や I haven’t got back で表せます。「預けておいて」は leave ... at reception で、受付に置いていく意味になります。',
        examples: [['If I’m not back by four, could you leave the contract at reception?', '4時までに私が戻っていなかったら、契約書は受付に預けておいてもらえますか。']],
      }, {
        prompt: '友人へのメッセージです。「もし予定より早く終わったら、先に帰っていてね」を英語で表現してください。',
        answer: 'If you finish earlier than planned, don’t wait for me. Just go home.',
        alternatives: [
          'If you’re done sooner than expected, go ahead and leave without me.',
          'If you finish early, feel free to head home without waiting for me.',
        ],
        explanation: 'if の後ろは未来のことでも現在形 finish にします。「先に帰る」は go home first でも通じますが、何より先なのかがあいまいです。don’t wait for me や without me を使うと、待たなくてよいことがはっきりします。',
        examples: [['If you finish earlier than planned, don’t wait for me. Just go home.', 'もし予定より早く終わったら、私を待たずに帰っていてね。']],
      }),
      card('moved-by-next-meeting', 'composition', {
        prompt: '「次に会うときまでには、新しい家に引っ越しているはずです」を英語で表現してください。',
        answer: 'By the time we next meet, I’ll have moved into my new house.',
        alternatives: [
          'I should have moved to my new place by the next time we see each other.',
          'By the time I see you again, I’ll have moved house.',
        ],
        explanation: '「次に会うとき」は by the time の後ろで、現在形 we next meet にします。その時点までに引っ越しが済んでいるので will have moved です。予定から考えた見込みなら should have moved も使えます。',
        examples: [['By the time we next meet, I’ll have moved into my new house.', '次に会うときまでには、新しい家に引っ越しているはずです。']],
      }),
      card('visa-working-in-london', 'composition', {
        prompt: '「ビザが間に合えば、来月の今ごろはもうロンドンで働いているはずです」を英語で表現してください。',
        answer: 'If my visa comes through in time, I’ll be working in London this time next month.',
        alternatives: [
          'As long as my visa arrives in time, I should be working in London by this time next month.',
          'If I get my visa in time, this time next month I’ll be working in London.',
        ],
        explanation: 'ビザが出るかはまだ分からないので if を使い、後ろは現在形にします。来月の今ごろは働いている最中なので will be working です。「はず」は will のほか、予定から考えた見込みとして should でも表せます。',
        examples: [['If my visa comes through in time, I’ll be working in London this time next month.', 'ビザが間に合えば、来月の今ごろはもうロンドンで働いているはずです。']],
      }),
      card('what-if-speaker-cant-come', 'composition', {
        prompt: 'イベントの準備中です。「もし当日、講師が来られなくなったらどうしますか。代わりを頼める人はいますか」を英語で表現してください。',
        answer: 'What if the speaker can’t come on the day? Is there anyone we could ask to step in?',
        alternatives: [
          'Suppose the speaker couldn’t make it on the day. Who could we ask to replace them?',
          'What would we do if the speaker couldn’t come on the day? Is there anyone who could take their place?',
        ],
        explanation: '起こるかもしれない問題を出して対応を相談するときは、What if ...? や Suppose ... が使えます。ありそうなことなら can’t、可能性が低いと見るなら couldn’t のように過去形にします。「頼める人」を anyone we could ask とすると、控えめな聞き方です。',
        examples: [['What if the speaker can’t come on the day? Is there anyone we could ask to step in?', 'もし当日、講師が来られなくなったらどうしますか。代わりを頼める人はいますか。']],
      }),
    ]),

  topic('B2', 'l1-errors', 'b2-error-passive-and-reporting', '「言われた」「行われた」などを英語の正しい形で表す', 15,
    ['b2-passive-reporting', 'b2-reporting-verbs', 'b2-particle-passive'], [
      card('said-to-or-told-to', 'comparison', {
        prompt: '「部長は厳しいと言われている」「明日は早めに来るように言われた」のつもりの2文です。正しいのはどちらですか。誤りは直してください。',
        front: ['The new manager is said to be very strict.', 'I was said to come in early tomorrow.'],
        answer: '1つ目が正しい文です。2つ目は I was told to come in early tomorrow. に直します。',
        explanation: 'be said to は「〜だと言われている」といううわさや評判に使います。人に指示したことを受け身で言うなら、人を目的語にとる tell を使って I was told to とします。日本語ではどちらも「言われた」ですが、英語では動詞が分かれます。',
        examples: [
          ['I was told to come in early tomorrow.', '明日は早めに来るように言われました。'],
          ['The new manager is said to be very strict.', '新しい部長はとても厳しいと言われています。'],
        ],
      }),
      card('ceremony-taken-place', 'correction', {
        prompt: fix,
        front: ['The ceremony was taken place in the main hall.'],
        answer: 'The ceremony took place in the main hall.（The ceremony was held in the main hall. も可）',
        explanation: '日本語の「行われた」は受け身の形なので、was を付けたくなります。しかし take place は「行われる」という意味の自動詞で、目的語をとらないため受け身にできません。受け身で言いたいなら、他動詞 hold（開く）を使って was held とします。',
        examples: [
          ['The ceremony took place in the main hall.', '式は大ホールで行われました。'],
          ['The ceremony was held in the main hall.', '式は大ホールで開かれました。'],
        ],
      }, {
        prompt: fix,
        front: ['Bus fares were risen by 10% last month.'],
        answer: 'Bus fares rose by 10% last month.（Bus fares were raised by 10% last month. も可）',
        explanation: 'rise（上がる）は自動詞なので受け身にできず、過去形 rose を使います。日本語の「値上げされた」につられて were risen と書きがちです。受け身で言いたいなら、他動詞 raise（上げる）を使って were raised とします。',
        examples: [['Bus fares rose by 10% last month.', '先月、バスの運賃が10％上がりました。']],
      }),
      card('said-that-blend', 'correction', {
        prompt: fix,
        front: ['He is said that he is the best player in the team.'],
        answer: 'He is said to be the best player in the team.（It is said that he is the best player in the team. も可）',
        explanation: '「彼は〜だと言われている」は、He is said to be ... か It is said that he is ... のどちらかの形にします。日本語では「彼は」で始めて「〜と言われている」と続けられるため、2つの形が混ざりやすくなります。',
        examples: [
          ['He is said to be the best player in the team.', '彼はチームでいちばんうまい選手だと言われています。'],
          ['It is said that he is the best player in the team.', '彼はチームでいちばんうまい選手だと言われています。'],
        ],
      }),
      card('selling-well', 'correction', {
        prompt: fix,
        front: ['Our new game is sold very well in Europe.'],
        answer: 'Our new game is selling very well in Europe.（Our new game sells very well in Europe. も可）',
        explanation: 'sell は「売れる」という意味の自動詞としても使えるので、売れ行きは is selling well や sells well で表します。日本語の「売れる」は物が主語なので、「売られる」と同じだと考えて is sold と書きがちです。be sold は「売られている」という事実を述べる形で、well とは普通一緒に使いません。',
        examples: [['Our new game is selling very well in Europe.', '私たちの新しいゲームはヨーロッパでとてもよく売れています。']],
      }),
      card('written-in-email', 'judgment', {
        prompt: judge,
        front: ['It is written in the email that the meeting starts at ten.'],
        answer: '文法は正しいが不自然です。The email says (that) the meeting starts at ten. が自然です。',
        explanation: '「メールに〜と書いてある」は、メールや掲示を主語にして says で表すのが普通です。It is written that ... は誤りではありませんが、日常の連絡では回りくどく聞こえます。日本語の「書いてある」をそのまま受け身にした形です。',
        examples: [['The email says the meeting starts at ten.', 'メールには、会議は10時に始まると書いてあります。']],
      }, {
        prompt: judge,
        front: ['It is said by my teacher that I should practise more.'],
        answer: '文法は正しいが不自然です。My teacher says (that) I should practise more. が自然です。',
        explanation: 'It is said that ... は、誰が言ったかを特定しない話を伝える形です。言った人が分かっているなら、その人を主語にして says とします。日本語の「先生に〜と言われている」を受け身のまま訳すと、この形になります。',
        examples: [['My teacher says I should practise more.', '先生には、もっと練習したほうがいいと言われています。']],
      }),
    ]),

  topic('B2', 'l1-errors', 'b2-error-modals-and-hypotheticals', '過去の推量と仮定の形の誤りを直す', 11,
    ['b2-modal-perfect-deduction', 'b2-wishes-past', 'b2-third-conditional'], [
      card('past-deduction-form', 'concept', {
        prompt: '「彼は昨日忙しかったに違いない」のつもりで次のように書きました。どこをどう直せばよいですか？',
        front: ['He must be busy yesterday.'],
        answer: 'must の後ろを have been にして、He must have been busy yesterday. とします。',
        explanation: '推量しているのは今で、忙しかったのは昨日です。must には過去形がないので、過去のことは後ろの have ＋ 過去分詞で示します。日本語は「忙しかった」の「た」だけで過去を表せるため、must be のまま yesterday を足す誤りが起きやすくなります。',
        examples: [
          ['He must have been busy yesterday.', '彼は昨日忙しかったに違いありません。'],
          ['She might have missed the message.', '彼女はメッセージを見落としたのかもしれません。'],
        ],
      }),
      card('regret-needs-should-have', 'correction', {
        prompt: `「先週チケットを取っておくべきだった」のつもりです。${fix}`,
        front: ['I should book the tickets last week. Now they’re all sold out.'],
        answer: 'I should have booked the tickets last week. Now they’re all sold out.',
        explanation: '日本語は「取るべきだった」と「べき」に「た」を付けるだけで過去の後悔になります。英語の should には過去形がないので、should book に last week を足しても過去の話になりません。過去にしなかったことへの後悔は should have ＋ 過去分詞で表します。',
        examples: [['I should have booked the tickets last week. Now they’re all sold out.', '先週チケットを取っておくべきでした。もう全部売り切れです。']],
      }),
      card('wish-would-have-known', 'correction', {
        prompt: fix,
        front: ['I wish I would have known about the change earlier.'],
        answer: 'I wish I had known about the change earlier.',
        explanation: '過ぎたことへの後悔は wish ＋ 過去完了で表します。「知っていればよかった」は仮定の結果のように感じられるため、結果に使う would have を入れがちです。米国の会話では I wish I would have ... も聞きますが、標準的な書き方では避けます。',
        examples: [['I wish I had known about the change earlier.', 'その変更をもっと早く知っていればよかったです。']],
      }),
      card('could-have-passed-if-studied', 'correction', {
        prompt: fix,
        front: ['I could have passed last week’s exam if I studied harder for it.'],
        answer: 'I could have passed last week’s exam if I had studied harder for it.',
        explanation: '先週の試験に向けた勉強は過去のことなので、事実と違う過去の条件は if ＋ 過去完了 had studied で表します。日本語の「もっと勉強したら」は「た」の形なので、過去形 studied で済ませがちです。if I studied では今の自分についての仮定になり、先週の試験とかみ合いません。',
        examples: [['I could have passed last week’s exam if I had studied harder for it.', 'もっと勉強していたら、先週の試験に合格できたのに。']],
      }),
      card('cant-have-left-ok', 'judgment', {
        prompt: judge,
        front: ['She can’t have left yet. Her coat is still here.'],
        answer: '正しい文です。「彼女がもう帰ったはずはない。コートがまだここにある」という意味です。',
        explanation: '今ある証拠から過去のことを「〜したはずがない」と推量するときは、can’t have ＋ 過去分詞を使います。can’t の後ろが原形 have、その後ろが過去分詞 left なので、形は正しいです。日本語の「帰った」につられて can’t left としないよう注意します。',
        examples: [['She can’t have left yet. Her coat is still here.', '彼女がもう帰ったはずはありません。コートがまだここにあります。']],
      }, {
        prompt: judge,
        front: ['You can’t have seen her yesterday. She was in Osaka all week.'],
        answer: '正しい文です。「昨日彼女を見かけたはずはない。1週間ずっと大阪にいたのだから」という意味です。',
        explanation: '大阪にいたという事実から、見かけたことを今「ありえない」と打ち消しています。can’t ＋ have ＋ 過去分詞 seen の形なので正しい文です。日本語の「見かけた」につられて can’t saw としたり、couldn’t see と過去の能力の文にしたりしないよう注意します。',
        examples: [['You can’t have seen her yesterday. She was in Osaka all week.', '昨日彼女を見かけたはずはありません。1週間ずっと大阪にいたのですから。']],
      }),
    ]),

  topic('B2', 'l1-errors', 'b2-error-causatives-and-patterns', '「させる」「勧める」の型の誤りを直す', 19,
    ['b2-causative', 'b2-report-recommendation-patterns', 'b1-make-let-help'], [
      card('let-not-made-after-asking', 'nuance', {
        prompt: '上司に感謝している話です。この英文は話し手の気持ちに合っていますか。合わなければ直してください。',
        front: ['I asked my boss if I could leave early for my son’s school concert, and he made me go. He’s so understanding.'],
        answer: '合っていません。made だと、行きたくないのに行かされた響きになります。自分から頼んで許してもらったので、he let me go とします。',
        explanation: '日本語の「行かせてくれた」の「させる」は許可にも使えるので、make を当てがちです。英語の make は本人の意思に反して強いる言い方で、He’s so understanding. という感謝とかみ合いません。望みを許すなら let を使います。',
        examples: [['I asked my boss if I could leave early for my son’s school concert, and he let me go. He’s so understanding.', '息子の学校の演奏会のために早退してもいいか上司に聞いたら、行かせてくれました。本当に理解のある人です。']],
      }),
      card('suggested-not-passive-person', 'correction', {
        prompt: `「先輩にこの資格を取るよう勧められた」のつもりです。${fix}`,
        front: ['I was suggested to get this qualification by a senior colleague.'],
        answer: 'A senior colleague suggested that I (should) get this qualification.（A senior colleague advised me to get this qualification. も可）',
        explanation: '日本語の「勧められた」をそのまま受け身にした誤りです。suggest は人を目的語にとらず suggest me to とは言えないので、人を主語にした受け身も作れません。勧めた人を主語にして suggested that I ... とするか、人を目的語にとる advise を使います。',
        examples: [['A senior colleague suggested that I get this qualification.', '先輩にこの資格を取るよう勧められました。']],
      }, {
        prompt: `「ガイドに30分前に来るよう勧められた」のつもりです。${fix}`,
        front: ['We were suggested to arrive 30 minutes early by the guide.'],
        answer: 'The guide suggested that we (should) arrive 30 minutes early.（We were advised to arrive 30 minutes early. も可）',
        explanation: 'suggest は人を目的語にとらないので、We were suggested to ... という受け身は作れません。勧めた人を主語にして that 節で行動を表すか、advise の受け身 were advised to にします。',
        examples: [['The guide suggested that we arrive 30 minutes early.', 'ガイドに30分前に来るよう勧められました。']],
      }),
      card('allow-me-to', 'correction', {
        prompt: fix,
        front: ['My parents didn’t allow me go out alone at night.'],
        answer: 'My parents didn’t allow me to go out alone at night.（My parents didn’t let me go out alone at night. も可）',
        explanation: 'allow は allow ＋ 人 ＋ to ＋ 原形の形をとります。同じ「許す」の意味で to のない原形を続けられるのは let です。日本語ではどちらも「行かせてくれなかった」なので、let の形を allow に当てはめてしまいがちです。',
        examples: [['My parents didn’t allow me to go out alone at night.', '両親は夜に一人で出かけることを許してくれませんでした。']],
      }, {
        prompt: fix,
        front: ['I finally got my son clean his room.'],
        answer: 'I finally got my son to clean his room.',
        explanation: 'get ＋ 人の後ろは to ＋ 原形にします。説得してやっとさせたという意味が出ます。have ＋ 人 ＋ 原形と形が似ているため、to を落としがちです。日本語の「させた」は、どちらの形にも当たります。',
        examples: [['I finally got my son to clean his room.', 'やっと息子に部屋を掃除させました。']],
      }),
      card('insisted-that-i-take', 'correction', {
        prompt: fix,
        front: ['My manager insisted me to take a day off.'],
        answer: 'My manager insisted that I take a day off.（insisted that I should take a day off も可）',
        explanation: 'insist は人を目的語にとらないので、insist me to ... とは言えません。求める内容は that ＋ 主語 ＋ 原形か、should ＋ 原形で表します。「私に休むよう強く言った」の「私に」を、そのまま insist の後ろに置いて起きる誤りです。',
        examples: [['My manager insisted that I take a day off.', '上司は、私が休みを取るべきだと言って譲りませんでした。']],
      }),
      card('cut-my-hair-salon', 'judgment', {
        prompt: `昨日、駅の近くの美容院に行った話です。${judge}`,
        front: ['I cut my hair yesterday.'],
        answer: '文法は正しいが、意図とずれることがあります。自分で切ったとも受け取られるので、I had my hair cut yesterday. か I got my hair cut yesterday. とするとはっきりします。',
        explanation: '日本語の「髪を切った」は美容院で切ってもらった場合にも使います。英語の I cut my hair は自分で切ったと受け取られやすいため、人にしてもらったことは have（get）＋ 物 ＋ 過去分詞で表します。会話では I cut my hair で済ませる人もいます。',
        examples: [['I had my hair cut yesterday.', '昨日、美容院で髪を切ってもらいました。']],
      }, {
        prompt: `上司に頼まれた仕事の話です。${judge}`,
        front: ['My boss had me translate the whole document into English.'],
        answer: '正しい文です。上司の指示で、私が文書全体を英語に訳したという意味です。',
        explanation: 'have ＋ 人 ＋ 原形は仕事や役割として人に何かをさせるときに使えます。had me to translate のように to は付けません。日本語の「訳させた」「訳してもらった」はどちらもこの形に当たります。無理にさせた響きを出したいときだけ made me translate にします。',
        examples: [['My boss had me translate the whole document into English.', '上司の指示で、文書全体を英語に訳しました。']],
      }),
    ]),

  topic('B2', 'l1-errors', 'b2-error-or-unnatural', '誤り・不自然・正しいを判定して理由を言う', 32,
    ['b2-participle-which-actor-matters', 'b2-formal-register', 'b2-ellipsis'], [
      card('three-ways-changing-jobs', 'comparison', {
        prompt: '3つの文を「正しい」「文法の誤り」「文法は正しいが不自然」に分けてください。',
        front: ['I’m thinking about changing jobs.', 'I’m considering to change jobs.', 'Changing jobs is being considered by me.'],
        answer: '1つ目は正しい、2つ目は文法の誤り（considering changing にする）、3つ目は文法は正しいが不自然です。',
        explanation: 'consider は enjoy・avoid・finish と同じく、後ろに -ing 形をとる動詞です。「〜しようと考える」の「しよう」を to で表しがちですが、to change は誤りです。3つ目は受け身の形は正しいものの、自分のことを by me で言う必要がなく、回りくどく聞こえます。',
        examples: [
          ['I’m considering changing jobs.', '転職を検討しています。'],
          ['I’m thinking about changing jobs.', '転職しようかと考えています。'],
        ],
      }),
      card('generally-speaking-ok', 'judgment', {
        prompt: `分詞で始まる文です。${judge}`,
        front: ['Generally speaking, hotels in this area are quite expensive.'],
        answer: '正しい文です。',
        explanation: '分詞で始まる文では、ふつう主文の主語がその動作をします。ただし generally speaking のような決まった言い方は、主文の主語と合わなくても使えます。日本語の「一般的に言って」も、誰が言うかを気にせず使う決まり文句です。主語のずれをすべて誤りと考えないようにします。',
        examples: [['Generally speaking, hotels in this area are quite expensive.', '一般的に言って、この地域のホテルはかなり高いです。']],
      }, {
        prompt: `分詞で始まる文です。${judge}`,
        front: ['Judging from the noise, the party next door is still going on.'],
        answer: '正しい文です。',
        explanation: 'Judging from ... は「〜から判断すると」という決まった言い方で、判断するのは話し手です。主文の主語 the party とは合いませんが、慣用的に使えます。日本語の「〜からすると」も、誰が判断するかを言わない決まった言い方です。',
        examples: [['Judging from the noise, the party next door is still going on.', '物音から判断すると、隣のパーティーはまだ続いています。']],
      }),
      card('ellipsis-wrong-auxiliary', 'judgment', {
        prompt: judge,
        front: ['I’d never been abroad before that trip, but my sister did.'],
        answer: '文法の誤りです。I’d never been abroad before that trip, but my sister had. にします。',
        explanation: '省かれているのは been abroad で、過去完了 had been の一部なので had を残します。日本語では「妹はあった」と過去の形で受けるだけなので、英語でも過去の did を置いてしまいがちです。前半の I’d が I had の短縮だと気づくと選べます。',
        examples: [['I’d never been abroad before that trip, but my sister had.', 'その旅行まで私は海外に行ったことがありませんでしたが、妹はありました。']],
      }, {
        prompt: judge,
        front: ['I wasn’t invited to the wedding, but my brother did.'],
        answer: '文法の誤りです。I wasn’t invited to the wedding, but my brother was. にします。',
        explanation: '省かれているのは invited to the wedding で、受け身 was invited の一部です。前半の wasn’t に合わせて was を残します。',
        examples: [['I wasn’t invited to the wedding, but my brother was.', '私は結婚式に招待されませんでしたが、兄は招待されました。']],
      }),
      card('want-you-to-client', 'judgment', {
        prompt: `取引先に初めて送るメールの一文です。${judge}`,
        front: ['I want you to send me the price list by Friday.'],
        answer: '文法は正しいが不自然です。Could you send me the price list by Friday? などにします。',
        explanation: 'I want you to ... は自分の希望をそのまま伝える形で、初めての取引先には命令のように聞こえます。日本語の「〜してほしい」を直訳した形です。Could you ...? や I’d be grateful if you could ... なら、依頼として控えめに伝えられます。',
        examples: [['Could you send me the price list by Friday?', '金曜日までに価格表を送っていただけますか。']],
      }),
      card('reason-is-because', 'judgment', {
        prompt: `報告書の一文です。${judge}`,
        front: ['The reason the project was delayed is because two members left.'],
        answer: '文法は正しいが不自然です。The reason the project was delayed is that two members left. か、The project was delayed because two members left. にします。',
        explanation: 'The reason と because はどちらも理由を表すので、重ねると意味が重なります。会話ではよく聞く言い方ですが、報告書のような改まった文では避けるのが一般的です。日本語の「理由は〜だからです」をそのまま訳すと、この形になります。',
        examples: [['The project was delayed because two members left.', 'メンバーが2人抜けたため、プロジェクトが遅れました。']],
      }),
    ]),
]
