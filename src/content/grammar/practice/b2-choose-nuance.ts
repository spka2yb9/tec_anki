import type { GrammarTopic } from '../types'
import { practiceCard as card, practiceTopic as topic } from './builder'

export const b2ChooseNuance: GrammarTopic[] = [
  topic('B2', 'contrast', 'b2-choose-modal-perfect-by-evidence', '根拠と確信の度合いで must have・will have・should have を選ぶ', 9,
    ['b2-will-have-inference', 'b2-should-have-expectation', 'b2-modal-perfect-deduction'], [
      card('same-reason-different-certainty', 'comparison', {
        prompt: '2つの文は同じ理由から判断しています。「まだ着いていないかもしれない」という余地を残しているのはどちらですか？',
        front: [
          'She always gets in by nine, so she’ll have arrived by now.',
          'She always gets in by nine, so she should have arrived by now.',
        ],
        answer: '2つ目（should have）です。1つ目の will have は「当然もう着いているだろう」と、ほぼ確信して話を進めています。',
        explanation: 'will have と should have は同じ根拠でも使えることが多く、違いは主に確信の度合いに出ます。should have は「予定どおりなら着いているはず」という期待なので、but she isn’t answering her phone のように、外れた場合の話を続けやすい形です。',
        examples: [
          ['She always gets in by nine, so she should have arrived by now.', '彼女はいつも9時までには来るので、もう着いているはずです。'],
          ['She always gets in by nine, so she’ll have arrived by now.', '彼女はいつも9時までには来るので、今ごろはもう着いているでしょう。'],
        ],
      }),
      card('seen-or-assumed', 'comparison', {
        prompt: '2つ目の You’ll have heard the news. で、話し手は相手が知らせを聞いたことを何から判断していますか？ 1つ目と比べて答えてください。',
        front: [
          'You look upset. You must have heard the news.',
          'I won’t go through the details. You’ll have heard the news.',
        ],
        answer: '目の前の証拠ではなく、知らせがもう広まっているはずだという事情から、「当然もう聞いているだろう」と見込んでいます。1つ目の must have は、浮かない顔という目の前の手がかりからの結論です。',
        explanation: 'must have は、落ち込んだ顔のような目の前の手がかりから結論を出す形です。will have は、知らせが広まっているなどの事情から、当然そうだろうと見込むときによく使います。',
        examples: [
          ['You look upset. You must have heard the news.', '浮かない顔ですね。あの知らせを聞いたんでしょう。'],
          ['I won’t go through the details. You’ll have heard the news.', '詳しい説明はしません。その知らせはもう聞いているでしょうから。'],
        ],
      }),
      card('expected-but-not-yet', 'cloze', {
        prompt: 'must have・will have・should have から、文の後半と合うものを選んで入れてください。',
        front: ['The film ___ started by now, but the screen is still dark.'],
        answer: 'should have',
        explanation: 'should have は予定からの期待なので、「でも実際はまだだ」と続けられます。must have と will have は「もう始まった」とほぼ確信する言い方なので、画面がまだ暗いという後半と矛盾します。',
        examples: [['The film should have started by now, but the screen is still dark.', '映画はもう始まっているはずですが、スクリーンはまだ暗いままです。']],
      }, {
        prompt: 'must have・will have・should have から、文の後半と合うものを選んで入れてください。',
        front: ['The soup ___ cooled down by now, but it’s still too hot to eat.'],
        answer: 'should have',
        explanation: '時間がたったので冷めているはずだと期待していますが、実際はまだ熱いと続けています。must have や will have では「冷めた」と確信していることになり、後半と合いません。',
        examples: [['The soup should have cooled down by now, but it’s still too hot to eat.', 'スープはもう冷めているはずですが、まだ熱くて飲めません。']],
      }),
      card('expected-or-overdue', 'comparison', {
        prompt: '2つの文の should have finished は、それぞれ推量と不満のどちらですか？ 判断の手がかりになる語句も答えてください。',
        front: [
          'The painters should have finished by now. Let’s go and have a look.',
          'The painters should have finished on Friday. Why are they still here?',
        ],
        answer: '1つ目は推量です（手がかり: by now と Let’s go and have a look）。2つ目は不満です（手がかり: 過ぎた期限の on Friday と Why are they still here?）。',
        explanation: 'by now と一緒の should have finished は「今ごろはもう終わっているはずだ」という見込みです。2つ目は過ぎた期限 on Friday を示し、まだいることを問題にしているので、予定が守られなかったことへの不満になります。',
        examples: [
          ['The painters should have finished by now. Let’s go and have a look.', '塗装の人たちはもう終わっているはずです。見に行きましょう。'],
          ['The painters should have finished on Friday. Why are they still here?', '塗装は金曜に終わっているはずでした。どうしてまだいるのでしょう。'],
        ],
      }),
      card('revise-with-new-evidence', 'cloze', {
        prompt: '2人の会話です。それぞれの空欄に must have か can’t have を入れてください。',
        front: [
          'A: Is Ben still at the gym?',
          'B: He ___ left. His bike’s gone.',
          'A: But his class runs until eight, and it’s only seven.',
          'B: Oh, then he ___ left. Maybe someone borrowed his bike.',
        ],
        answer: '1つ目は must have、2つ目は can’t have です。',
        explanation: '最初は自転車がないという証拠から「帰ったに違いない」と結論づけています。授業が8時まで続くと分かると、その事実が帰った可能性を打ち消すので can’t have です。予定からの弱い見込みなら shouldn’t have left yet も言えますが、事実で打ち消すなら can’t have が合います。',
        examples: [
          ['Oh, then he can’t have left. Maybe someone borrowed his bike.', 'それなら、帰ったはずがありません。誰かが自転車を借りたのかもしれません。'],
          ['He must have left. His bike’s gone.', '帰ったに違いありません。自転車がありません。'],
        ],
      }),
    ]),

  topic('B2', 'contrast', 'b2-choose-should-could-would-have', 'should have・could have・would have を一つの場面で選ぶ', 11,
    ['b2-modal-perfect-advice', 'b2-could-have-ability', 'b2-third-modal-results'], [
      card('one-deadline-three-comments', 'comparison', {
        prompt: '締め切りに遅れた同僚への3つの発言です。それぞれ何を伝えていますか？',
        front: [
          'You should have asked for more time.',
          'You could have asked for more time.',
          'I would have given you more time.',
        ],
        answer: '1つ目は「延長を頼むべきだった」という判断、2つ目は「頼むこともできた」という選択肢の指摘、3つ目は「頼まれていたら延ばしていた」という話し手の仮定です。',
        explanation: 'should have は正しかったはずの行動、could have は実際には使わなかった選択肢を示します。could have は言い方によって、頼まなかったことへの軽い不満にも聞こえます。would have は条件がそろっていたら起きていた結果で、ここでは if you’d asked が省かれています。',
        examples: [
          ['You should have asked for more time.', '期限の延長を頼むべきでした。'],
          ['You could have asked for more time.', '延長を頼むこともできたのに。'],
          ['I would have given you more time.', '（頼まれていたら）期限を延ばしてあげたのに。'],
        ],
      }),
      card('trip-review', 'cloze', {
        prompt: '旅行の振り返りです。should・could・would を1回ずつ使い、have と合わせて空欄に入れてください。',
        front: [
          '1. We ___ taken a taxi, but the walk along the river was lovely.',
          '2. The concert was amazing. You ___ loved it.',
          '3. We ___ booked a table. The restaurant was full when we got there.',
        ],
        answer: '1. could have　2. would have　3. should have（3は could have も文法上は可能ですが、満席だったことへの反省なので should have が最もよく合います）',
        explanation: '1は選ばなかった選択肢で、歩いてよかったので後悔はありません。2は「来ていたら気に入っただろう」という仮定の結果です。3は予約しなかったことへの反省で、満席だったことが理由になっています。',
        examples: [
          ['We could have taken a taxi, but the walk along the river was lovely.', 'タクシーに乗ることもできましたが、川沿いを歩くのがとても楽しかったです。'],
          ['The concert was amazing. You would have loved it.', 'コンサートは最高でした。あなたもきっと気に入ったと思います。'],
          ['We should have booked a table. The restaurant was full when we got there.', 'テーブルを予約しておくべきでした。着いたら店は満席でした。'],
        ],
      }),
      card('offer-afterwards', 'composition', {
        prompt: '同僚が週末に一人で資料を作っていたと後で知りました。「頼んでくれたら手伝ったのに。一人で全部やらなくてもよかったんだよ」と英語で表現してください。',
        answer: 'I would have helped if you’d asked. You didn’t have to do it all by yourself.',
        alternatives: [
          'If you’d asked me, I’d have helped. You needn’t have done it all on your own.',
          'I’d have been happy to help if you’d asked. There was no need to do it all yourself.',
        ],
        explanation: '実際には頼まれなかった過去の仮定なので、if you’d (had) asked と would have helped を組み合わせます。「頼んでくれたら」を if you asked と直訳すると、今の仮定やこれからの話に聞こえます。後半は、必要がなかったのにしたことを didn’t have to や needn’t have done で表します。',
        examples: [['I would have helped if you’d asked. You didn’t have to do it all by yourself.', '頼んでくれたら手伝ったのに。一人で全部やらなくてもよかったんだよ。']],
      }),
      card('would-instead-of-should', 'judgment', {
        prompt: '「出かける前に営業時間を確認するべきだった」と注意したい場面です。正しい／文法の誤り／文法は正しいが意図とずれる、のどれですか？',
        front: ['You would have checked the opening hours before we left.'],
        answer: '文法は正しいが意図とずれる。You should have checked the opening hours before we left.',
        explanation: 'would have checked は「（あなたなら）確認しただろう」という推量や仮定に聞こえ、注意になりません。するべきだったのにしなかった行動を指摘するときは should have を使います。',
        examples: [['You should have checked the opening hours before we left.', '出かける前に営業時間を確認するべきでした。']],
      }, {
        prompt: '同僚の対応について「私なら先に顧客に電話したと思う」と、自分の考えを伝えたい場面です。正しい／文法の誤り／文法は正しいが意図とずれる、のどれですか？',
        front: ['I would have called the client first.'],
        answer: '正しい。',
        explanation: 'would have called は「（自分がその立場なら）〜しただろう」という仮定の行動で、意図に合っています。You should have called the client first. にすると、相手の判断を直接批判する言い方になります。',
        examples: [['I would have called the client first.', '私なら先に顧客に電話したと思います。']],
      }),
      card('three-denials', 'comparison', {
        prompt: '「昨日の会議でそう言ったよね」と言われた3人の返事です。言ったことを認めているのは誰ですか？',
        front: [
          'Ryo: I shouldn’t have said that. Sorry.',
          'Dan: I couldn’t have said that. I wasn’t at the meeting.',
          'Sara: I wouldn’t have said that. It doesn’t sound like me.',
        ],
        answer: 'Ryo だけです。Dan は会議にいなかったので言ったはずがないと否定し、Sara は自分ならそんなことは言わないと否定しています。',
        explanation: 'shouldn’t have said は、言ったことを認めて後悔しています。couldn’t have said は事実から「ありえない」と推理する形です。wouldn’t have said は「自分ならそうしない」という考え方を根拠にした否定です。',
        examples: [
          ['I shouldn’t have said that. Sorry.', 'あんなことを言うべきではありませんでした。ごめんなさい。'],
          ['I couldn’t have said that. I wasn’t at the meeting.', '私がそう言ったはずはありません。会議にいませんでしたから。'],
          ['I wouldn’t have said that. It doesn’t sound like me.', '私ならそんなことは言わなかったはずです。私らしくないです。'],
        ],
      }),
    ]),

  topic('B2', 'contrast', 'b2-choose-articles-in-reports', '報告文で a・the・無冠詞を内容に合わせて選ぶ', 18,
    ['b2-noun-phrases', 'b1-choose-articles-general-or-specific'], [
      card('research-general-or-specific', 'comparison', {
        prompt: '報告書で、1行目に続ける文として合うのは A と B のどちらですか？ 理由も答えてください。',
        front: [
          'Last year we carried out research involving 200 office workers.',
          'A: Research suggests that short breaks improve concentration.',
          'B: The research suggests that short breaks improve concentration.',
        ],
        answer: 'B です。1行目の調査を指すので the research にします。A は研究全般の話になり、1行目の調査の結果だとは読めません。',
        explanation: '無冠詞の research は研究全般を指し、「これまでの研究によると」という一般論になります。前の文で出した調査の結果を伝えるなら、the research（または our research）でどの調査かを示します。日本語では区別しないので、報告書では特に意識が必要です。',
        examples: [
          ['The research suggests that short breaks improve concentration.', 'その調査からは、短い休憩が集中力を高めることがうかがえます。'],
          ['Research suggests that short breaks improve concentration.', '研究によると、短い休憩は集中力を高めるようです。'],
        ],
      }),
      card('first-and-second-mention', 'cloze', {
        prompt: '売上の報告です。3つの空欄に a か the を入れてください。',
        front: ['Sales fell in May, but in June there was ___ rise of 8%. ___ rise was mainly due to online orders, and it was ___ largest monthly increase this year.'],
        answer: 'a / The / the',
        explanation: '1つ目は初めて出す変化なので a rise of 8% です。数字が付いていても、新しく出す一つの変化には a が必要です。2つ目は直前の上昇を指すので The rise です。最上級の largest は一つに決まるので the を付けます。',
        examples: [['Sales fell in May, but in June there was a rise of 8%. The rise was mainly due to online orders, and it was the largest monthly increase this year.', '5月は売上が減りましたが、6月には8%増えました。この増加は主にオンライン注文によるもので、今年最大の月間の伸びでした。']],
      }, {
        prompt: '来館者数の報告です。3つの空欄に a か the を入れてください。',
        front: ['There was ___ drop of 12% in visitor numbers in March, ___ first fall since the museum reopened. Staff believe ___ drop was caused by the roadworks.'],
        answer: 'a / the / the',
        explanation: '初めて出す減少なので a drop of 12% です。first は「再開以来初めての減少」として一つに決まるので the first fall です。3つ目は3月のその減少を指すので the drop にします。',
        examples: [['There was a drop of 12% in visitor numbers in March, the first fall since the museum reopened. Staff believe the drop was caused by the roadworks.', '3月は来館者数が12%減り、博物館の再開以来初めての減少となりました。職員はこの減少が道路工事のせいだと考えています。']],
      }),
      card('only-one-in-the-ranking', 'correction', {
        prompt: '経済ニュースの本文の一文です。冠詞の誤りを見つけて直してください。',
        front: ['Exports fell for first time since 2019, while imports reached highest level on record.'],
        answer: 'Exports fell for the first time since 2019, while imports reached the highest level on record.',
        explanation: '「2019年以来初めて」「過去最高の水準」は一つに決まるので、first や highest の前には the を付けるのが普通です。日本語には冠詞がないため、冠詞を落としやすくなります。見出しでは Exports fall for first time since 2019 のように冠詞を省くことがありますが、本文では省きません。',
        examples: [['Exports fell for the first time since 2019, while imports reached the highest level on record.', '輸出は2019年以来初めて減少し、一方で輸入は過去最高の水準に達しました。']],
      }),
      card('modified-but-general', 'judgment', {
        prompt: '報告書の一文です。正しい／文法の誤り／文法は正しいが不自然、のどれですか？',
        front: ['Studies carried out in several countries show a similar pattern.'],
        answer: '正しい。',
        explanation: '後ろに説明が付いても、the が必要とは限りません。ここは特定の研究ではなく、いくつかの国で行われた研究一般を指すので、無冠詞の複数形で自然です。「私たちが昨年行った調査」のように一つに決まるなら the を付けます。',
        examples: [
          ['Studies carried out in several countries show a similar pattern.', 'いくつかの国で行われた研究が、同じような傾向を示しています。'],
          ['The study we carried out last year showed a different pattern.', '私たちが昨年行った調査では、別の傾向が見られました。'],
        ],
      }),
      card('report-an-increase', 'composition', {
        prompt: '「先月、苦情の件数が15%増えました。この増加の主な原因は配送の遅れでした。」を報告書の英語で表現してください。',
        answer: 'The number of complaints rose by 15% last month. The main cause of the increase was delivery delays.',
        alternatives: [
          'Last month there was a 15% increase in complaints. The main cause of the increase was delivery delays.',
          'Complaints rose by 15% last month. The main reason for the rise was late deliveries.',
        ],
        explanation: 'the number of complaints は「苦情の件数」という特定の数なので the です。2文目の the increase は1文目の増加を指し、the main cause も一つに決まります。delivery delays は特定の物ではないので無冠詞です。名詞で出すなら a 15% increase のように a を付けます。',
        examples: [['The number of complaints rose by 15% last month. The main cause of the increase was delivery delays.', '先月、苦情の件数が15%増えました。この増加の主な原因は配送の遅れでした。']],
      }),
    ]),

  topic('B2', 'contrast', 'b2-choose-quantifiers-in-reports', 'few・a few・little・quite a few で評価を読み分ける', 29,
    ['a2-choose-few-or-a-few', 'b2-negation-with-quantities'], [
      card('three-evaluations', 'comparison', {
        prompt: '新しいシステムの導入1週目の報告です。利用者が多かったと評価しているのはどれですか？ 少なすぎたと評価しているのは？',
        front: [
          'Few employees used the new system in the first week.',
          'A few employees used the new system in the first week.',
          'Quite a few employees used the new system in the first week.',
        ],
        answer: '多かったと評価しているのは3つ目（quite a few）、少なすぎたと評価しているのは1つ目（few）です。',
        explanation: 'few は「ほとんどいない」と否定的に評価します。a few は「何人かはいた」と事実を述べる言い方です。quite a few は a が付いていても「かなり多い」という意味です。報告書では、同じ人数でも few を選ぶと「期待より少ない」という評価が読み手に伝わります。',
        examples: [
          ['Quite a few employees used the new system in the first week.', '1週目に新しいシステムを使った社員はかなりいました。'],
          ['Few employees used the new system in the first week.', '1週目に新しいシステムを使った社員はほとんどいませんでした。'],
          ['A few employees used the new system in the first week.', '1週目に新しいシステムを使った社員が何人かいました。'],
        ],
      }),
      card('little-evidence-in-a-report', 'example', {
        prompt: '報告書の一文です。書き手は、新しいレイアウトで売上が伸びたと考えていますか？ little の働きから答えてください。',
        front: ['There is little evidence that the new layout has increased sales.'],
        answer: 'いいえ。売上が伸びたことを示す根拠は「ほとんどない」と、否定的に評価しています。',
        explanation: 'little ＋数えない名詞は「ほとんど〜ない」という意味です。報告書では little evidence・little interest・little difference のように使い、主張を支える材料が乏しいことを伝えることが多いです。「少しはある」と前向きに言うなら some evidence が普通です。',
        examples: [
          ['There is little evidence that the new layout has increased sales.', '新しいレイアウトで売上が伸びたことを示す根拠はほとんどありません。'],
          ['There is some evidence that the new layout has increased sales.', '新しいレイアウトで売上が伸びたことを示す根拠が、ある程度あります。'],
        ],
      }),
      card('a-few-or-only-a-few', 'nuance', {
        prompt: 'a few と only a few は、それぞれ人数をどう評価していますか？',
        front: [
          'A few of the volunteers came back the following year.',
          'Only a few of the volunteers came back the following year.',
        ],
        answer: 'a few は「何人かは戻ってきた」と、戻った人がいたことに目を向けています。only a few は「わずかしか戻らなかった」と少なさを強調しています。',
        explanation: '同じ a few でも、only を付けると評価が否定的になり、few に近くなります。few だけだと改まった響きがあるので、会話や一般的な文章では only a few や not many がよく使われます。',
        examples: [
          ['Only a few of the volunteers came back the following year.', '翌年戻ってきたボランティアはほんのわずかでした。'],
          ['A few of the volunteers came back the following year.', '翌年もボランティアが何人か戻ってきました。'],
        ],
      }),
      card('words-and-numbers-match', 'judgment', {
        prompt: 'アンケートの結果報告です。正しい／文法の誤り／文法は正しいが内容と合わない、のどれですか？',
        front: ['Quite a few customers replied to the survey: only 3 out of 500.'],
        answer: '文法は正しいが内容と合わない。Very few customers replied to the survey: only 3 out of 500.',
        explanation: 'quite a few は「かなり多い」という評価なので、500人中3人という数字と合いません。数字と一緒に書くときは、数量を表す語の評価が数字と矛盾しないか確かめます。',
        examples: [['Very few customers replied to the survey: only 3 out of 500.', 'アンケートに答えた客はごくわずかで、500人中3人だけでした。']],
      }, {
        prompt: '座席の残りについての報告です。正しい／文法の誤り／文法は正しいが内容と合わない、のどれですか？',
        front: ['Only a few seats were left: just four in the whole theatre.'],
        answer: '正しい。',
        explanation: 'only a few は「わずかしかない」という評価で、劇場全体で4席という数字と合っています。数えられる seats なので、little ではなく few を使っている点も正しいです。',
        examples: [['Only a few seats were left: just four in the whole theatre.', '残っていた席はわずかで、劇場全体でたった4席でした。']],
      }),
      card('few-but-useful', 'composition', {
        prompt: '「自由記述欄に記入した人はほとんどいませんでしたが、記入した数人は役に立つ意見をくれました。」を英語で表現してください。',
        answer: 'Few people filled in the comments box, but the few who did gave us useful feedback.',
        alternatives: [
          'Very few people wrote comments, but those who did gave us some useful feedback.',
          'Hardly anyone filled in the comments section, but the people who did gave helpful feedback.',
        ],
        explanation: '前半は「ほとんどいない」という否定的な評価なので few（または very few）を使います。the few who did は「記入した少数の人たち」で、did は filled in の繰り返しを避けています。feedback は数えない名詞なので feedbacks にはしません。',
        examples: [['Few people filled in the comments box, but the few who did gave us useful feedback.', '自由記述欄に記入した人はほとんどいませんでしたが、記入した数人は役に立つ意見をくれました。']],
      }),
    ]),

  topic('B2', 'contrast', 'b2-choose-present-certainty', '今のことについての推量を may well・must・can’t で言い分ける', 11,
    ['b1-present-deduction', 'b2-scaled-past-possibilities'], [
      card('three-strengths', 'comparison', {
        prompt: 'ノートパソコンの電源が入りません。3つの発言を確信の強い順に並べ、may well が might とどう違うかも答えてください。',
        front: ['It might be the battery.', 'It may well be the battery.', 'It must be the battery.'],
        answer: 'must → may well → might の順です。may well は「十分ありうる」と、might より可能性が高いと見ています。',
        explanation: 'must は根拠から「そうに違いない」と判断しています。might は可能性の一つを挙げるだけですが、well を添えた may well は、もっともな説明だと見ている言い方です。ただし、言い方や前後の説明によって受け取られる強さは変わります。',
        examples: [
          ['It may well be the battery.', 'バッテリーが原因ということも十分ありえます。'],
          ['It must be the battery.', 'バッテリーが原因に違いありません。'],
          ['It might be the battery.', 'バッテリーが原因かもしれません。'],
        ],
      }),
      card('concede-with-may-well', 'nuance', {
        prompt: '会議で同僚の意見に答えています。may well を使ったことで、話し手は相手の意見をどう扱っていますか？',
        front: ['You may well be right, but I’d like to see the figures first.'],
        answer: '正しい可能性は十分あると認めて、相手の意見をまず受け止めています。そのうえで、数字を見るまでは判断を保留しています。',
        explanation: 'You may well be right, but ... は、相手の意見を受け止めてから、自分の条件や疑問を続ける言い方です。might ではなく may well で「十分ありうる」と認めるので、反対だけを述べるより角が立ちにくくなります。',
        examples: [['You may well be right, but I’d like to see the figures first.', 'おっしゃるとおりの可能性は十分ありますが、まず数字を見たいです。']],
      }),
      card('cant-or-must-not', 'comparison', {
        prompt: '車がないので「家にいないはずだ」と推量しています。英米どちらでも推量として通じやすいのはどちらですか？',
        front: [
          'His car’s gone, so he can’t be at home.',
          'His car’s gone, so he must not be at home.',
        ],
        answer: 'can’t の文です。must not を否定の推量に使うのは、主にアメリカ英語です。',
        explanation: 'イギリス英語では否定の推量に can’t を使うのが普通です。短縮形の mustn’t は「〜してはいけない」という禁止に使うことが多く、推量のつもりで使うと誤解されることがあります。逆に、アメリカ英語の話者の must not は推量のこともあるので、禁止か推量かは文脈で判断します。',
        examples: [
          ['His car’s gone, so he can’t be at home.', '車がないので、彼が家にいるはずがありません。'],
          ['His car’s gone, so he must not be at home.', '車がないので、彼は家にいないに違いありません。（主にアメリカ英語）'],
        ],
      }),
      card('may-well-may-not-or-cant', 'cloze', {
        prompt: '根拠の強さに合わせて、may well・may not・can’t を1つずつ空欄に入れてください。',
        front: [
          '1. It’s 9:30. The café usually opens at ten, but sometimes earlier, so it ___ be open yet.',
          '2. It’s 9:30. The café never opens before ten, so it ___ be open yet.',
          '3. It’s 9:55, and I can see staff inside. It ___ be open already.',
        ],
        answer: '1. may not　2. can’t　3. may well',
        explanation: '1は早く開くこともあるので、「まだ開いていないかもしれない」と可能性を残します。2は10時前に開くことはないという確かな根拠があるので、「開いているはずがない」と強く否定します。3は開店間近で店員も見えるので、「もう開いていることも十分ありうる」と見ています。',
        examples: [
          ['It’s 9:55, and I can see staff inside. It may well be open already.', '9時55分で、中に店員が見えます。もう開いている可能性は十分あります。'],
          ['The café never opens before ten, so it can’t be open yet.', 'そのカフェは10時前には開かないので、まだ開いているはずがありません。'],
          ['The café usually opens at ten, but sometimes earlier, so it may not be open yet.', 'そのカフェはふだん10時開店ですが、早く開くこともあるので、まだ開いていないかもしれません。'],
        ],
      }, {
        prompt: '根拠の強さに合わせて、may well・may not・can’t を1つずつ空欄に入れてください。',
        front: [
          '1. This ___ be Lucy’s bag. Hers is black, and this one’s blue.',
          '2. This ___ be Lucy’s bag. Lots of people have the same one.',
          '3. This ___ be Lucy’s bag. She said she’d left it somewhere in this room.',
        ],
        answer: '1. can’t　2. may not　3. may well',
        explanation: '1は色が違うという確かな根拠があるので、「ルーシーのはずがない」と強く否定します。2は同じかばんを持つ人が多いので、「ルーシーのものではないかもしれない」と可能性を残します。3は本人の話と合うので、「ルーシーのものである可能性は十分ある」と見ています。',
        examples: [
          ['This may well be Lucy’s bag. She said she’d left it somewhere in this room.', 'これはルーシーのかばんである可能性が十分あります。この部屋のどこかに置いてきたと言っていましたから。'],
          ['This can’t be Lucy’s bag. Hers is black, and this one’s blue.', 'これはルーシーのかばんのはずがありません。彼女のは黒で、これは青です。'],
          ['This may not be Lucy’s bag. Lots of people have the same one.', 'これはルーシーのかばんではないかもしれません。同じものを持っている人は多いです。'],
        ],
      }),
      card('list-possible-causes', 'composition', {
        prompt: 'プリンターの不調について「インクかもしれないし、紙詰まりかもしれない。でも電源のはずはない。ランプがついているから」と英語で表現してください。',
        answer: 'It could be the ink, or it might be a paper jam. But it can’t be the power. The light’s on.',
        alternatives: [
          'It might be the ink, or maybe the paper’s jammed. It can’t be the power, though, because the light is on.',
          'Maybe it’s the ink or a paper jam, but it can’t be the power. The light’s on.',
        ],
        explanation: '可能性を並べる部分は could・might・maybe などで表します。ランプがついているという確かな根拠があるので、電源が原因という可能性は can’t で打ち消します。「はずはない」を shouldn’t にすると「〜ではないと思う」程度の弱い見込みになります。',
        examples: [['It could be the ink, or it might be a paper jam. But it can’t be the power. The light’s on.', 'インクかもしれないし、紙詰まりかもしれません。でも電源のはずはありません。ランプがついていますから。']],
      }),
    ]),

  topic('B2', 'contrast', 'b2-choose-unless-or-if-not', 'unless と if ... not が入れ替えられない場合を見分ける', 13,
    ['b2-conditional-connectors', 'b2-only-if-and-if'], [
      card('the-only-exception', 'example', {
        prompt: 'この案内では、9時に始まらないのはどんな場合ですか？ unless の部分を if ... not で言い換えてください。',
        front: ['We’ll start at nine unless you hear otherwise.'],
        answer: '時刻の変更や中止など、別の連絡があった場合だけです。if you don’t hear otherwise と言い換えられ、意味はほぼ同じです。',
        explanation: 'unless は「〜の場合を除いて」という意味で、予定どおりにならない唯一の例外を示します。この文のように例外を示すときは if ... not とほぼ同じ意味ですが、いつも入れ替えられるわけではありません。unless you hear otherwise は案内やメールでよく使う決まった言い方です。',
        examples: [['We’ll start at nine unless you hear otherwise.', '別途連絡がない限り、9時に始めます。']],
      }),
      card('reaction-to-a-negative', 'comparison', {
        prompt: '「トムが来なかったら驚く」と言いたいとき、自然なのはどちらですか？',
        front: ['I’ll be surprised if Tom doesn’t come.', 'I’ll be surprised unless Tom comes.'],
        answer: '1つ目です。',
        explanation: '驚く原因は「来ないこと」そのものです。unless は「〜の場合を除いて、ふだんはそうなる」という例外を示すので、2つ目は「来る場合を除けば驚く」という不自然な意味になります。気持ちの原因を述べるときは、if ... not を使うのが普通です。',
        examples: [['I’ll be surprised if Tom doesn’t come.', 'トムが来なかったら驚きます。']],
      }),
      card('question-or-exception', 'cloze', {
        prompt: 'オンライン注文の案内です。それぞれの空欄に if か unless を入れてください。',
        front: [
          '1. What happens ___ the payment fails?',
          '2. Your order will be sent tomorrow ___ the payment fails.',
        ],
        answer: '1. if　2. unless',
        explanation: '1は支払いの失敗が起きた場合の結果を尋ねているので if です。unless にすると「失敗する場合を除いて何が起きるか」という意味の通らない質問になります。2は失敗した場合だけを例外として示すので unless です。',
        examples: [
          ['What happens if the payment fails?', '支払いが失敗したら、どうなりますか？'],
          ['Your order will be sent tomorrow unless the payment fails.', '支払いに問題がない限り、ご注文の品は明日発送されます。'],
        ],
      }),
      card('real-past-not-unless', 'judgment', {
        prompt: '同僚が声をかけてくれたので、実際には会議に間に合いました。正しい／文法の誤り／文法は正しいが不自然、のどれですか？',
        front: ['Unless you had reminded me, I would have missed the meeting.'],
        answer: '文法は正しいが不自然（文法の誤りとする説明もあります）。If you hadn’t reminded me, I would have missed the meeting.',
        explanation: '会議を逃していたはずの原因は「声をかけてもらえなかったこと」で、例外ではありません。実際に起きたことと反対の過去を仮定する文では、unless ではなく if ... not を使うのが普通です。',
        examples: [['If you hadn’t reminded me, I would have missed the meeting.', 'あなたが声をかけてくれなかったら、会議に出そびれていました。']],
      }, {
        prompt: '大事な用件のときしか頼まない、と伝える場面です。正しい／文法の誤り／文法は正しいが不自然、のどれですか？',
        front: ['I wouldn’t ask for your help unless it was important.'],
        answer: '正しい。',
        explanation: '「大事な場合を除いて頼まない」と、頼む唯一の例外を示しているので unless が使えます。仮定の文でも、例外を表す場合は unless が自然です。',
        examples: [['I wouldn’t ask for your help unless it was important.', '大事なことでなければ、あなたに頼んだりしません。']],
      }),
      card('which-can-take-unless', 'application', {
        prompt: '3つの文のうち、意味を変えずに unless で書き換えられるのはどれですか？ 書き換えた文も答えてください。',
        front: [
          '1. You can’t join the tour if you don’t have a ticket.',
          '2. We’ll cancel the trip if the weather doesn’t improve.',
          '3. If the guide hadn’t helped us, we would have got lost.',
        ],
        answer: '1と2です。You can’t join the tour unless you have a ticket. / We’ll cancel the trip unless the weather improves.',
        explanation: '1はチケットがある場合だけが例外、2は天気がよくなる場合だけが例外なので、unless にできます。3は助けがなかったことが道に迷う原因で、実際とは反対の過去の仮定でもあるので、例外を示す unless には向きません。',
        examples: [
          ['We’ll cancel the trip unless the weather improves.', '天気がよくならなければ、旅行は中止にします。'],
          ['You can’t join the tour unless you have a ticket.', 'チケットがなければツアーに参加できません。'],
        ],
      }),
    ]),

  topic('B2', 'contrast', 'b2-choose-be-or-being', 'is careful と is being careful の違いを理解する', 7,
    ['b1-state-or-action', 'b2-progressive-perspective'], [
      card('silly-person-or-behaviour', 'nuance', {
        prompt: 'スピーチを心配する友人を励ます場面です。B が You’re silly. と言うと、You’re being silly. と比べてどう聞こえるおそれがありますか？',
        front: ['A: Everyone’s going to laugh at my speech.', 'B: You’re being silly.'],
        answer: 'You’re silly. は相手の性格そのものを「ばかだ」と評価しているように聞こえ、失礼になりかねません。You’re being silly. なら「その心配は考えすぎだよ」と、今の考え方だけを指します。',
        explanation: 'be being ＋ 形容詞は、人柄ではなく、その場の言動や考え方を指す言い方です。励ましたり注意したりするときに being を入れると、批判の対象を「今していること」に絞れます。',
        examples: [
          ['You’re being silly. Your speech is great.', '考えすぎだよ。スピーチはとてもいいよ。'],
          ['Everyone’s going to laugh at my speech.', 'みんな私のスピーチを笑うに決まってる。'],
        ],
      }),
      card('suddenly-nice', 'nuance', {
        prompt: 'is nice ではなく is being nice を使ったことで、どんな含みが出ていますか？',
        front: ['Why is Ken being so nice to me today?'],
        answer: 'ふだんの性格ではなく、今日だけいつもと違って親切にふるまっている、という含みです。何か理由があるのではと思っている可能性もあります。',
        explanation: 'is being nice は、今その場で意識して親切にふるまっていることを表します。ふだんの性格を表す is nice と違い、「いつもとは違う」という含みが出ることがあります。ただし、being がいつも疑いを表すわけではありません。',
        examples: [['Why is Ken being so nice to me today?', 'ケンは今日、どうして私にこんなに親切にしてくれるんだろう。']],
      }),
      card('loving-it-right-now', 'comparison', {
        prompt: '旅行中の友人からのメッセージです。2つ目の進行形は、1つ目と比べて何を強調していますか？',
        front: ['I love Lisbon.', 'I’m loving Lisbon!'],
        answer: '今まさに滞在を楽しんでいる最中だという、その時の気持ちを強調しています。',
        explanation: 'love は状態を表すので、普通は進行形にしません。くだけた会話では I’m loving ... で「今とても楽しんでいる」という一時的な気持ちを表すことがあります。広告のキャッチコピーにも見られる言い方で、改まった文章では避けるのが無難です。',
        examples: [
          ['I’m loving Lisbon! The food is amazing.', 'リスボン、最高に楽しんでるよ！ 料理がすごくおいしい。'],
          ['I love Lisbon.', 'リスボンが大好きです。'],
        ],
      }),
      card('state-not-behaviour', 'judgment', {
        prompt: '同僚に「今日は疲れているんです」と伝えます。正しい／文法の誤り／文法は正しいが不自然、のどれですか？',
        front: ['Sorry, I’m being tired today.'],
        answer: '文法の誤り。Sorry, I’m tired today.（I’m feeling tired today. も可）',
        explanation: 'be being ＋ 形容詞は、rude や careful のように本人が選べるふるまいに使うのが普通です。tired は選べるふるまいではなく体の状態なので、I’m tired とします。日本語の「〜ている」につられて進行形にしやすいので、注意が必要です。',
        examples: [['Sorry, I’m tired today.', 'すみません、今日は疲れているんです。']],
      }, {
        prompt: '新しい上司について話しています。正しい／文法の誤り／文法は正しいが不自然、のどれですか？',
        front: ['The new manager is being very patient with us this week.'],
        answer: '正しい。',
        explanation: 'patient は、本人がその場で選べるふるまいも表せる形容詞です。is being patient で「今週は（意識して）とても辛抱強く接してくれている」という一時的な様子を伝えています。',
        examples: [['The new manager is being very patient with us this week.', '新しい上司は、今週は私たちにとても辛抱強く接してくれています。']],
      }),
      card('usually-helpful-today-stubborn', 'composition', {
        prompt: '「ふだんはとても協力的な同僚が、今日の会議ではやけに頑固だった」を英語で表現してください。',
        answer: 'My colleague is usually very helpful, but she was being really stubborn in today’s meeting.',
        alternatives: [
          'My colleague is normally very cooperative, but he was being very stubborn in the meeting today.',
          'My colleague is usually really helpful, but in today’s meeting she was being so stubborn.',
        ],
        explanation: 'ふだんの性格は is usually helpful と単純な形で述べます。会議の間だけの態度は was being stubborn で、一時的なふるまいだと示します。was stubborn でも誤りではありません。was being stubborn にすると、いつもと違うその場の態度だということが、よりはっきりします。',
        examples: [['My colleague is usually very helpful, but she was being really stubborn in today’s meeting.', 'ふだんはとても協力的な同僚が、今日の会議ではやけに頑固でした。']],
      }),
    ]),

  topic('B2', 'contrast', 'b2-choose-as-if-real-or-unreal', 'as if の後ろの時制で、現実味を伝え分ける', 21,
    ['b2-as-if', 'b2-remoteness-and-conditions'], [
      card('knows-or-knew', 'comparison', {
        prompt: '話し手が「実際には知り合いではない」と考えていることが、よりはっきり伝わるのはどちらですか？',
        front: ['Lena talks as if she knows the director.', 'Lena talks as if she knew the director.'],
        answer: '2つ目（knew）です。',
        explanation: 'as if の後ろを過去形にすると、現実から距離を置き、事実ではないという話し手の見方がはっきりします。現在形の knows は、本当に知り合いかもしれない場合にも使えます。ただし会話では事実でない場合にも現在形がよく使われるので、時制だけで決めつけず、前後の文脈も見ます。',
        examples: [
          ['Lena talks as if she knew the director.', 'レナはまるで部長と知り合いであるかのような話し方をします。'],
          ['Lena talks as if she knows the director.', 'レナは部長と知り合いのような話し方をします。'],
        ],
      }),
      card('real-or-unreal-tense', 'cloze', {
        prompt: '1は実際にありそうなこと、2は事実と違うことです。かっこ内の動詞を適切な形にしてください（1は複数の形が可能です）。',
        front: [
          '1. The kitchen smells as if someone ___ (bake) bread.',
          '2. He spends money as if he ___ (be) rich, but he’s actually in debt.',
        ],
        answer: '1. has been baking（is baking・has baked も可）　2. were（was も可）',
        explanation: '1はにおいという証拠からの判断で、本当にパンを焼いていたと考えられるので、現在の時制のまま述べます。2は実際には借金があるので、過去形で現実との距離を示します。were は改まった形で、会話では was もよく使います。',
        examples: [
          ['The kitchen smells as if someone has been baking bread.', '台所は誰かがパンを焼いていたようなにおいがします。'],
          ['He spends money as if he were rich, but he’s actually in debt.', '彼はまるでお金持ちのようにお金を使いますが、実は借金があります。'],
        ],
      }, {
        prompt: '1は実際にありそうなこと、2は事実と違うことです。かっこ内の動詞を適切な形にしてください（1は複数の形が可能です）。',
        front: [
          '1. You sound as if you ___ (have) a cold. Are you OK?',
          '2. She treats the office as if it ___ (be) her own home, but it’s a shared space.',
        ],
        answer: '1. have（have got も可）　2. were（was も可）',
        explanation: '1は声の様子から、本当に風邪をひいていると考えているので現在形です。2は実際には共用の場所なので、過去形の were で事実と違うことを示しています。',
        examples: [
          ['You sound as if you have a cold. Are you OK?', '風邪をひいているような声ですね。大丈夫ですか？'],
          ['She treats the office as if it were her own home, but it’s a shared space.', '彼女はオフィスをまるで自分の家のように使っていますが、そこは共用の場所です。'],
        ],
      }),
      card('past-story-tense', 'example', {
        prompt: '物語の一文です。had been crying は「実際には泣いていなかった」ことを表していますか？ 理由も答えてください。',
        front: ['When she came out of the room, she looked as if she had been crying.'],
        answer: 'いいえ。本当に泣いていた可能性が高いと読めます。主節の looked が過去なので、時制をそろえて had been crying にしているだけです。',
        explanation: '過去の話では、as if の後ろの過去形や過去完了が「事実と違う」ことではなく、時のずれを示すだけの場合があります。今の話にすると She looks as if she has been crying. で、泣いていたと考えている文です。現実かどうかは文脈で判断します。',
        examples: [['When she came out of the room, she looked as if she had been crying.', '部屋から出てきたとき、彼女は泣いていたような様子でした。']],
      }),
      card('like-or-as-if-in-reports', 'situation', {
        prompt: '事故の報告書に書く文です。空欄に like と as if のどちらを入れるのが無難ですか？ 友人との会話ならどうかも答えてください。',
        front: ['The machine looked ___ it had not been checked for months.'],
        answer: 'as if です。友人との会話なら like も普通に使われます。',
        explanation: 'like を as if と同じように使い、後ろに主語と動詞を続ける形は、会話ではとてもよく使われます。ただし、くだけた響きがあるので、報告書のような改まった文章では as if や as though が無難です。',
        examples: [
          ['The machine looked as if it had not been checked for months.', 'その機械は何か月も点検されていないように見えました。'],
          ['It looks like we’re going to be late.', 'どうやら遅れそうだね。'],
        ],
      }),
      card('as-if-he-had-lived-there', 'composition', {
        prompt: '「彼は何年もそこに住んでいたかのように町を案内してくれたが、実は前の月に引っ越してきたばかりだった」を英語で表現してください。',
        answer: 'He showed me around the town as if he had lived there for years, but in fact he had only moved there the month before.',
        alternatives: [
          'He showed me around as though he’d lived there for years, but he’d actually only moved in the previous month.',
          'He showed me round the town as if he’d been living there for years, but he’d only arrived a month earlier.',
        ],
        explanation: '事実と違う「何年も住んでいた」は、as if の後ろで過去完了 had lived を使います。話全体が過去なので、引っ越してきたのも過去完了 had moved で、案内より前だと示します。「前の月」は last month ではなく the month before などにします。',
        examples: [['He showed me around the town as if he had lived there for years, but in fact he had only moved there the month before.', '彼は何年もそこに住んでいたかのように町を案内してくれましたが、実は前の月に引っ越してきたばかりでした。']],
      }),
    ]),

  topic('B2', 'nuance', 'b2-nuance-criticism-and-regret', '批判や後悔の強さを形で調整する', 11,
    ['b2-modal-perfect-reproach', 'b2-wishes-past', 'b2-third-modal-results'], [
      card('behaviour-or-feeling', 'nuance', {
        prompt: '部下が問題をすぐに報告しませんでした。4つの言い方を、相手の行動を問題にしているものと、話し手の気持ちや結果に目を向けているものに分けてください。',
        front: [
          'You should have told me.',
          'You could have told me.',
          'I wish you’d told me.',
          'It would have helped if you’d told me.',
        ],
        answer: '相手の行動を問題にしているのは You should have told me. と You could have told me. です。話し手の気持ちや結果に目を向けているのは I wish you’d told me. と It would have helped if you’d told me. です。',
        explanation: 'should have は相手の判断の誤りを指摘し、could have は「言えたはずなのに」という不満を表します。I wish は自分の残念な気持ち、It would have helped は「助かったのに」という結果が中心なので、相手を直接責める響きは弱くなります。ただし、どれも口調によって印象が変わります。',
        examples: [
          ['It would have helped if you’d told me.', '言ってくれていたら助かったんですが。'],
          ['You should have told me.', '私に言うべきでした。'],
          ['You could have told me.', '言ってくれてもよかったのに。'],
          ['I wish you’d told me.', '言ってくれたらよかったのに。'],
        ],
      }),
      card('to-your-manager', 'situation', {
        prompt: '上司が予定の変更を伝え忘れていました。上司への言い方として、最も角が立ちにくいのはどれですか？',
        front: [
          'You should have told me about the change.',
          'Why didn’t you tell me about the change?',
          'It would have been helpful to know about the change earlier.',
        ],
        answer: '3つ目です。',
        explanation: '3つ目は相手を主語にせず、「もっと早く知れたら助かった」という結果に焦点を当てています。should have や Why didn’t you ...? は相手の行動を直接問題にするので、目上の人には責めているように聞こえやすくなります。',
        examples: [['It would have been helpful to know about the change earlier.', 'その変更をもう少し早く知れたら助かりました。']],
      }),
      card('same-words-different-tone', 'nuance', {
        prompt: '同じ could have told me が2つの会話でどう違って聞こえますか？',
        front: [
          '1) A: I moved to Osaka last month. B: What? You could have told me!',
          '2) A: I didn’t mention my operation. I didn’t want to worry you. B: Oh, you could have told me.',
        ],
        answer: '1は「なぜ言ってくれなかったの」という強い不満です。2は「遠慮せずに話してくれてよかったのに」という、相手を思いやる残念さです。',
        explanation: '同じ could have told me でも、驚きや怒りを込めて強く言えば非難になり、やわらかく言えば「気をつかわなくてよかったのに」という気持ちになります。前後の言葉と口調で受け取り方が変わります。',
        examples: [
          ['What? You could have told me!', 'えっ、言ってくれればよかったのに！'],
          ['Oh, you could have told me.', 'そんな、話してくれてよかったのに。'],
        ],
      }),
      card('share-the-responsibility', 'application', {
        prompt: 'チームの報告書に誤りがありました。同僚だけを責める印象を避けて、言い換えてください。',
        front: ['You should have checked the figures.'],
        answer: 'We should have checked the figures.',
        alternatives: ['Perhaps we should have checked the figures.', 'It might have been better to check the figures first.'],
        explanation: '主語を we にすると、自分も含めたチーム全体の反省として伝えられ、perhaps を添えるとさらに控えめになります。It might have been better to check the figures first. のように、人を主語にしない言い方もあります。',
        examples: [['We should have checked the figures.', '数字を確認しておくべきでしたね。']],
      }, {
        prompt: '会議室の予約が取れていませんでした。同僚だけを責める印象を避けて、言い換えてください。',
        front: ['You should have booked the room earlier.'],
        answer: 'We should have booked the room earlier.',
        alternatives: ['Maybe we should have booked the room earlier.', 'It would have been better to book the room earlier.'],
        explanation: 'you を we に替えると、予約が遅れたことを自分も含めた反省として伝えられます。maybe を添えると、相手を責める響きがさらに弱まります。',
        examples: [['We should have booked the room earlier.', 'もっと早く部屋を予約しておくべきでしたね。']],
      }),
      card('apologise-with-regret', 'composition', {
        prompt: '友人に「昨日の約束を忘れてごめん。カレンダーに入れておけばよかった。そうすれば忘れなかったのに」と英語で表現してください。',
        answer: 'Sorry I forgot about yesterday. I should have put it in my calendar. Then I wouldn’t have forgotten.',
        alternatives: [
          'I’m sorry I forgot our plans yesterday. I wish I’d put it in my calendar. I wouldn’t have forgotten then.',
          'Sorry about yesterday. If I’d put it in my calendar, I wouldn’t have forgotten.',
        ],
        explanation: '「〜しておけばよかった」は should have や I wish I’d で、自分の後悔として表します。I を主語にした should have は、言い訳をせずに自分の落ち度を認める謝り方です。「そうすれば忘れなかった」は実際には忘れた過去の仮定なので、I didn’t forget ではなく wouldn’t have forgotten にします。',
        examples: [['Sorry I forgot about yesterday. I should have put it in my calendar. Then I wouldn’t have forgotten.', '昨日の約束を忘れてごめん。カレンダーに入れておけばよかった。そうすれば忘れなかったのに。']],
      }),
    ]),

  topic('B2', 'nuance', 'b2-nuance-passive-responsibility', '受け身で責任の所在をぼかす効果を理解する', 18,
    ['b2-passive-information-flow', 'b2-passive-perfect-other-times'], [
      card('mistakes-were-made', 'comparison', {
        prompt: '会社の謝罪文です。1つ目の受け身の文は、2つ目と比べて読み手にどう受け取られやすいですか？',
        front: ['Mistakes were made, and we apologise.', 'We made mistakes, and we apologise.'],
        answer: '誰の誤りかを言わないので、責任を避けているように受け取られやすいです。2つ目は We を主語にして、自社の誤りをはっきり認めています。',
        explanation: 'Mistakes were made. は行為者を言わない受け身で、誰の誤りかがあいまいになります。報告では中立的に聞こえることもありますが、謝罪では責任を避けているように受け取られ、批判されることがあります。',
        examples: [
          ['We made mistakes, and we apologise.', '私たちは誤りを犯しました。お詫び申し上げます。'],
          ['Mistakes were made, and we apologise.', '誤りがありました。お詫び申し上げます。'],
        ],
      }),
      card('the-vase-got-broken', 'nuance', {
        prompt: '子どもが親に花瓶のことを話しています。1つ目の言い方はどんな印象を与えますか？',
        front: ['The vase got broken.', 'I broke the vase.'],
        answer: '自分が割ったことを言わず、まるで自然に割れたかのように聞こえます。責任をぼかしている印象です。',
        explanation: 'get の受け身は会話でよく使われ、身の回りで起きた出来事を述べます。行為者を言わないので、自分のしたことを認めたくないときにも使われます。2つ目は自分が割ったと認めています。',
        examples: [
          ['The vase got broken.', '花瓶が割れちゃった。'],
          ['I broke the vase.', '私が花瓶を割りました。'],
        ],
      }),
      card('the-decision-has-been-taken', 'situation', {
        prompt: '社内通知です。1つ目の受け身の文は、2つ目と比べて読み手にどんな印象を与えますか？',
        front: [
          'The decision has been taken to close the Leeds office.',
          'We have decided to close the Leeds office.',
        ],
        answer: '誰が決めたかを示さず、組織として決まったことのように伝えます。もう変えられない決定だという印象で、冷たく聞こえることもあります。',
        explanation: 'The decision has been taken to ... は改まった通知で使われる受け身です。2つ目は We を主語にして、決めた側をはっきり示しています。take a decision は主にイギリス英語で、アメリカ英語では make a decision が普通です。',
        examples: [
          ['The decision has been taken to close the Leeds office.', 'リーズ事務所を閉鎖することが決定されました。'],
          ['We have decided to close the Leeds office.', '私たちはリーズ事務所を閉鎖することに決めました。'],
        ],
      }),
      card('own-the-error', 'judgment', {
        prompt: '自社のミスだとはっきり認めて、客に謝りたい場面です。正しい／文法の誤り／文法は正しいが意図とずれる、のどれですか？',
        front: ['Your order was sent to the wrong address.'],
        answer: '文法は正しいが意図とずれる。We sent your order to the wrong address, and we are very sorry.',
        explanation: '受け身では誰が送ったかが示されないので、自社のミスだと認める意図が弱くなります。責任を認めて謝るなら、We を主語にした能動態が合います。',
        examples: [['We sent your order to the wrong address, and we are very sorry.', 'ご注文の品を誤った住所にお送りしてしまいました。大変申し訳ございません。']],
      }, {
        prompt: '原因を調査中で、起きた事実だけをまず社内に伝えたい場面です。正しい／文法の誤り／文法は正しいが意図とずれる、のどれですか？',
        front: ['Some customer files were deleted on Monday evening.'],
        answer: '正しい。',
        explanation: '誰が削除したかはまだ分からないので、受け身で事実だけを伝えるのは意図に合っています。行為者を言わない受け身はこのように調査前の報告で役立ちます。',
        examples: [['Some customer files were deleted on Monday evening.', '月曜の夜に、顧客ファイルの一部が削除されました。']],
      }),
      card('report-without-blame', 'application', {
        prompt: 'チームの報告書です。個人を名指しせずに、起きたことと結果を1文で伝えてください。',
        front: ['Ken forgot to update the price list, so customers saw the old prices.'],
        answer: 'The price list hadn’t been updated, so customers saw the old prices.',
        alternatives: [
          'The price list was not updated, so customers saw the old prices.',
          'Because the price list hadn’t been updated, customers saw the old prices.',
        ],
        explanation: '受け身にして行為者を省くと、個人を責めずに何が起きたかを伝えられます。hadn’t been updated は、客が古い価格を見た時点より前に更新されていなかったことを示します。ただし再発防止には担当を別に確認することも必要です。',
        examples: [['The price list hadn’t been updated, so customers saw the old prices.', '価格表が更新されていなかったため、客には古い価格が表示されていました。']],
      }),
    ]),

  topic('B2', 'nuance', 'b2-nuance-suggestions-in-meetings', '会議での提案を強さと丁寧さで選ぶ', 28,
    ['b2-softening-in-requests', 'b1-nuance-advice-strength'], [
      card('strength-of-suggestions', 'nuance', {
        prompt: '会議で日程変更を提案する3つの言い方です。一般に、決定に最も近いのと、最も控えめなのはどれですか？',
        front: [
          'Let’s move the meeting to Friday.',
          'Why don’t we move the meeting to Friday?',
          'It might be worth moving the meeting to Friday.',
        ],
        answer: '決定に最も近いのは Let’s ...、最も控えめなのは It might be worth -ing です。',
        explanation: 'Let’s は全員がそうする前提で話を進めます。Why don’t we ...? は質問の形で同意を求めます。It might be worth -ing は「検討する価値があるかもしれない」と、判断を相手に残します。親しい同僚同士なら Let’s も失礼ではありません。',
        examples: [
          ['It might be worth moving the meeting to Friday.', '会議を金曜に移すのも一案かもしれません。'],
          ['Let’s move the meeting to Friday.', '会議を金曜に移しましょう。'],
          ['Why don’t we move the meeting to Friday?', '会議を金曜に移しませんか？'],
        ],
      }),
      card('expert-recommendation', 'comparison', {
        prompt: '外部の専門家として意見を求められました。自分の判断として、はっきり勧めているのはどちらですか？',
        front: [
          'I’d suggest starting with a small trial.',
          'It might be worth starting with a small trial.',
        ],
        answer: '1つ目です。',
        explanation: 'I’d suggest -ing は、話し手の判断として行動を勧めます。would があるので命令よりは柔らかいですが、It might be worth -ing よりはっきりした提案です。専門家として意見を求められた場面に合います。',
        examples: [
          ['I’d suggest starting with a small trial.', 'まずは小規模な試験から始めることをお勧めします。'],
          ['It might be worth starting with a small trial.', 'まずは小規模な試験から始めてみるのもいいかもしれません。'],
        ],
      }),
      card('past-form-for-distance', 'nuance', {
        prompt: '上司の「月曜に会議をしよう」という案への返事です。moved が過去形なのはなぜですか？',
        front: ['It might be better if we moved it to Wednesday.'],
        answer: '過去のことではありません。過去形にして提案を仮の話にし、控えめにしています。',
        explanation: 'if の後ろの過去形は、仮定の話であることを示します。相手の案に反対するときにこの形を使うと、「仮にこうしたらどうでしょう」という距離のある言い方になり、角が立ちにくくなります。if we move it も使えますが、より直接的に響きます。',
        examples: [['It might be better if we moved it to Wednesday.', '水曜日に移したほうがいいかもしれません。']],
      }),
      card('too-direct-for-a-client', 'judgment', {
        prompt: '顧客に新しい手順を控えめに提案したい場面です。正しい／文法の誤り／文法は正しいが意図とずれる、のどれですか？',
        front: ['You should test the new process with one team first.'],
        answer: '文法は正しいが意図とずれる。It might be worth testing the new process with one team first.',
        explanation: 'You should は話し手の判断で相手の行動を指示する響きがあり、顧客への控えめな提案には強すぎることがあります。It might be worth -ing なら、試す価値を示しつつ判断を相手に残せます。',
        examples: [['It might be worth testing the new process with one team first.', 'まず1つのチームで新しい手順を試してみる価値があるかもしれません。']],
      }, {
        prompt: '同僚に、押しつけずに確認を提案したい場面です。正しい／文法の誤り／文法は正しいが意図とずれる、のどれですか？',
        front: ['It might be worth checking the figures again.'],
        answer: '正しい。',
        explanation: 'It might be worth -ing は「〜してみる価値があるかもしれない」と、判断を相手に残す控えめな提案です。worth の後ろを -ing 形の checking にしている点も正しいです。',
        examples: [['It might be worth checking the figures again.', '数字をもう一度確認してみる価値はあるかもしれません。']],
      }),
      card('suggest-to-a-client', 'composition', {
        prompt: '顧客との打ち合わせで、「費用が上がっているので、予算を見直してはどうでしょうか」と控えめに提案してください。',
        answer: 'Since costs have gone up, it might be worth reviewing the budget.',
        alternatives: [
          'Costs have gone up, so could we perhaps look at the budget again?',
          'As costs have gone up, I’d suggest reviewing the budget.',
          'Given the rise in costs, it might be a good idea to review the budget.',
        ],
        explanation: '理由は Since や As で示し、提案は It might be worth -ing や Could we perhaps ...? で控えめにします。「〜してはどうでしょうか」を Why don’t you ...? と訳すと、顧客に指示しているように聞こえることがあります。',
        examples: [['Since costs have gone up, it might be worth reviewing the budget.', '費用が上がっているので、予算を見直してみてはどうでしょうか。']],
      }),
    ]),

  topic('B2', 'nuance', 'b2-nuance-email-register', 'メールの文を相手に合わせて改まった調子に変える', 28,
    ['b2-formal-register', 'b2-softening-in-requests'], [
      card('thanks-or-thank-you', 'comparison', {
        prompt: 'メールの書き出しです。親しい同僚向けと、初めて取引する相手向けは、それぞれどちらですか？',
        front: ['Thanks for getting back to me.', 'Thank you for your reply.'],
        answer: '1つ目が同僚向け、2つ目が取引先向けです。',
        explanation: 'Thanks は Thank you よりくだけた言い方です。get back to のような句動詞も、くだけた印象を与えることが多いです。初めての相手には Thank you や、reply のような一語の動詞・名詞が無難です。やり取りが続いて親しくなれば、取引先にも Thanks はよく使われます。',
        examples: [
          ['Thanks for getting back to me.', 'お返事ありがとう。'],
          ['Thank you for your reply.', 'ご返信いただき、ありがとうございます。'],
        ],
      }),
      card('too-formal-for-a-colleague', 'situation', {
        prompt: '社内チャットで、親しい同僚への返事が少し遅れました。2つ目を使うと、どう聞こえやすいですか？',
        front: ['Sorry for the slow reply!', 'Please accept our apologies for the delay.'],
        answer: '大げさで、よそよそしく聞こえやすいです。冗談や皮肉と受け取られることもあります。',
        explanation: 'Please accept our apologies は、会社として正式に謝る文面で使う言い方です。our も組織の立場を示します。親しい同僚への小さな遅れには、Sorry for the slow reply! のような短い言い方が自然です。',
        examples: [
          ['Sorry for the slow reply!', '返事が遅くなってごめん！'],
          ['Please accept our apologies for the delay.', '遅くなりましたことを、心よりお詫び申し上げます。'],
        ],
      }),
      card('appreciate-it-if', 'judgment', {
        prompt: '取引先へのメールです。正しい／文法の誤り／文法は正しいが不自然、のどれですか？',
        front: ['I would appreciate if you could send the invoice by Friday.'],
        answer: '文法の誤り。I would appreciate it if you could send the invoice by Friday.',
        explanation: 'appreciate は目的語が必要な動詞なので、if 節の前に it を置きます。日本語の「〜していただけるとありがたい」には目的語がないため、it を落としやすくなります。この形は依頼を「〜してもらえたらありがたい」という仮定にして、相手に断る余地を残す丁寧な言い方です。',
        examples: [['I would appreciate it if you could send the invoice by Friday.', '金曜日までに請求書をお送りいただけると助かります。']],
      }, {
        prompt: '取引先へのメールです。正しい／文法の誤り／文法は正しいが不自然、のどれですか？',
        front: ['We would be grateful if you could confirm the date.'],
        answer: '正しい。',
        explanation: 'be grateful は形容詞を使った形なので、if 節の前に it は不要です。appreciate を使うなら I would appreciate it if ... と it が必要なので、混同しないようにします。',
        examples: [['We would be grateful if you could confirm the date.', '日程をご確認いただけますと幸いです。']],
      }),
      card('not-yet-received', 'application', {
        prompt: '取引先から請求書が届いていません。相手を責めずに事実を伝える文に書き換えてください。',
        front: ['You didn’t send the invoice.'],
        answer: 'We have not yet received the invoice.',
        alternatives: ['We don’t seem to have received the invoice yet.', 'We haven’t received the invoice yet.'],
        explanation: '相手を主語にすると「送らなかった」と責める響きになります。自分たちを主語にして「まだ受け取っていない」と伝えると、手違いの可能性も残せます。yet は「これから届くと思っている」という含みを加えます。',
        examples: [['We have not yet received the invoice.', '請求書をまだ受け取っておりません。']],
      }),
      card('formal-to-casual', 'application', {
        prompt: '取引先向けの改まった文です。親しい同僚へのチャット向けに、くだけた言い方に書き換えてください。',
        front: ['I am writing to let you know that the meeting has been moved to 3 p.m. Could you please confirm whether you are able to attend?'],
        answer: 'The meeting’s been moved to 3. Can you still make it?',
        alternatives: [
          'We’ve moved the meeting to 3 p.m. Does that still work for you?',
          'Just to let you know, the meeting’s now at 3. Can you make it?',
        ],
        explanation: '同僚には meeting’s のような短縮形や、Can you ...? のような短い質問が自然です。I am writing to let you know that や Could you please confirm ... は改まったメールの言い方で、同僚に使うと堅苦しく、よそよそしく聞こえます。',
        examples: [['The meeting’s been moved to 3. Can you still make it?', '会議、3時に変わったよ。まだ来られそう？']],
      }),
    ]),

  topic('B2', 'nuance', 'b2-nuance-tentative-opinions', '断定を避けて意見を述べる', 29,
    ['b2-hedging', 'b2-not-necessarily', 'b2-what-a-report-can-claim'], [
      card('direction-of-the-opinion', 'comparison', {
        prompt: '会議での4つの発言です。どれも控えめな言い方ですが、計画に疑問を持っているのはどれですか？',
        front: [
          'I’d say the plan is realistic.',
          'It seems to me that the plan is realistic.',
          'I’m not sure the plan is realistic.',
          'I wouldn’t say the plan is unrealistic.',
        ],
        answer: '3つ目だけです。1つ目と2つ目は控えめに「現実的だ」と考えています。4つ目も「非現実的とまでは言わない」と、控えめに計画を支持しています。',
        explanation: 'I’d say と It seems to me that は、自分の見方として判断を述べ、言い切りを和らげます。I’m not sure (that) ... は、はっきり反対せずに疑問を示す言い方です。I wouldn’t say も否定の形ですが、打ち消しているのは unrealistic です。意見の向きは後ろの内容まで見て判断します。',
        examples: [
          ['I’m not sure the plan is realistic.', 'その計画が現実的かどうか、確信が持てません。'],
          ['I’d say the plan is realistic.', 'その計画は現実的だと思います。'],
          ['It seems to me that the plan is realistic.', '私には、その計画は現実的に思えます。'],
          ['I wouldn’t say the plan is unrealistic.', 'その計画が非現実的だとまでは言いません。'],
        ],
      }),
      card('i-would-have-thought', 'nuance', {
        prompt: '見積もりを見た人の発言です。話し手は何を伝えていますか？',
        front: ['I’d have thought it would be cheaper than that.'],
        answer: 'もっと安いと思っていたので意外だ、という気持ちです。金額に対して、やんわりと疑問を示しています。',
        explanation: 'I’d have thought ... は「普通に考えれば〜だと思うのだが」という意外さや控えめな反対を表します。形は過去ですが、昔の考えを報告しているのではなく、今の感想です。I’d は I would の短縮形です。',
        examples: [['I’d have thought it would be cheaper than that.', 'もっと安いと思っていたのですが。']],
      }),
      card('a-case-for', 'nuance', {
        prompt: 'a case for -ing は「〜を支持する理由」という意味です。2つの発言は、延期についての主張の強さがどう違いますか？',
        front: ['We should delay the launch.', 'There may be a case for delaying the launch.'],
        answer: '1つ目ははっきり延期を主張しています。2つ目は延期にも一理あるかもしれないと、検討の余地として控えめに出しています。',
        explanation: 'We should ... は、延期を自分の結論として求める言い方です。There may be a case for ... は「〜するという考えにも一理あるかもしれない」と、強く主張せずに選択肢として出せます。反対が多そうな場で、話し合いのきっかけを作るときに使えます。',
        examples: [
          ['There may be a case for delaying the launch.', '発売を延期するという考えにも一理あるかもしれません。'],
          ['We should delay the launch.', '発売を延期すべきです。'],
        ],
      }),
      card('too-many-softeners', 'application', {
        prompt: '和らげる表現（I think・might・possibly・perhaps・maybe）が多すぎて、言いたいことが分かりにくくなっています。1〜2個だけ残して書き直してください。',
        front: ['I think it might possibly be a good idea to perhaps consider changing the supplier, maybe.'],
        answer: 'I think it might be a good idea to change the supplier.',
        alternatives: ['Perhaps we should change the supplier.', 'It might be a good idea to change suppliers.'],
        explanation: 'I think・might・possibly・perhaps・maybe を全部重ねると、何を提案しているのか、どのくらい自信があるのかが伝わりにくくなります。和らげる表現は1〜2個にし、提案の中身（業者を変えること）をはっきり言います。',
        examples: [['I think it might be a good idea to change the supplier.', '仕入れ先を変えるのがいいかもしれないと思います。']],
      }, {
        prompt: '和らげる表現（It seems to me・could・perhaps・possibly・may・I think）が多すぎます。1〜2個だけ残して書き直してください。',
        front: ['It seems to me that the results could perhaps possibly suggest that the price may be a bit too high, I think.'],
        answer: 'The results suggest that the price may be a little too high.',
        alternatives: ['It seems to me that the price may be a bit too high.', 'I think the price may be a bit too high.'],
        explanation: '同じ働きの表現を重ねると、結論がぼやけます。根拠があるなら The results suggest ... のように根拠を主語にし、may を1つ添えるだけで十分控えめになります。',
        examples: [['The results suggest that the price may be a little too high.', '結果からすると、価格が少し高すぎるのかもしれません。']],
      }),
      card('tentative-view-in-a-meeting', 'composition', {
        prompt: '会議で「私の見たところ、問題は価格というより配送の遅さのようです。ただ、確信はありません」と英語で表現してください。',
        answer: 'It seems to me that the problem is the slow delivery rather than the price, but I’m not completely sure.',
        alternatives: [
          'I’d say the real problem is slow delivery, not the price, but I could be wrong.',
          'To me, the issue seems to be the slow delivery rather than the price. I’m not certain, though.',
        ],
        explanation: '「私の見たところ」は It seems to me that や I’d say で、自分の見方だと示します。A rather than B で「BというよりA」を表し、最後に I’m not completely sure などで確信の度合いを添えます。',
        examples: [['It seems to me that the problem is the slow delivery rather than the price, but I’m not completely sure.', '私の見たところ、問題は価格というより配送の遅さのようです。ただ、確信はありません。']],
      }),
    ]),
]
