import type { GrammarCard, GrammarExample, GrammarFace, GrammarLevel, GrammarTopic } from './types'

function face(
  prompt: string, answer: string, explanation: string, english: string, japanese: string,
  front?: string[], alternatives?: string[], additionalExamples: GrammarExample[] = [],
): GrammarFace {
  return { prompt, answer, explanation, examples: [{ english, japanese }, ...additionalExamples], front, alternatives }
}

function card(id: string, kind: GrammarCard['kind'], main: GrammarFace, variant?: GrammarFace): GrammarCard {
  return { id, kind, ...main, variant }
}

function topic(
  level: GrammarLevel, id: string, title: string, difficulty: number, prerequisites: string[], cards: GrammarCard[],
): GrammarTopic {
  return { id, level, title, difficulty, prerequisites, cards }
}

export const a1Expansion = [
  topic('A1', 'a1-introductions-and-references', '短い自己紹介で誰の話かを伝える', 27,
    ['a1-sentence-transfer', 'a1-explicit-subjects', 'a1-be-information-exchange'], [
      card('refer-to-a-colleague', 'example',
        face('ミアが自己紹介します。She は誰を指しますか？', '同僚のエマです。', '直前に紹介した一人の女性を、次の文で She と呼べます。', 'I’m Mia. This is Emma. She works with me.', '私はミアです。こちらはエマです。彼女は私と一緒に働いています。', ['I’m Mia. This is Emma. She works with me.'])),
      card('object-after-meet', 'correction',
        face('「毎週金曜日に彼女に会います」と伝えます。he を適切な語に直してください。', 'I meet her every Friday.', '会う相手は動詞の後ろに置きます。女性一人を「彼女に」と言う語は her です。', 'I meet her every Friday.', '毎週金曜日に彼女に会います。', ['I meet he every Friday.']),
        face('「毎朝、彼に会います」と伝えます。she を適切な語に直してください。', 'I meet him every morning.', '会う相手が男性一人なので him を動詞の後ろに置きます。', 'I meet him every morning.', '毎朝、彼に会います。', ['I meet she every morning.'])),
      card('name-and-work', 'translation',
        face('「私は花です。ここで働いています」と自己紹介してください。', 'I’m Hana. I work here.', '名前と仕事の話を二文に分けます。自分の仕事を伝える文は I work で始めます。', 'I’m Hana. I work here.', '私は花です。ここで働いています。', undefined, ['My name is Hana. I work here.']),
        face('「私は蓮です。この店で働いています」と自己紹介してください。', 'I’m Ren. I work at this shop.', '名前と仕事の話を二文に分けます。自分の仕事を伝える文は I work で始めます。', 'I’m Ren. I work at this shop.', '私は蓮です。この店で働いています。', undefined, ['My name is Ren. I work at this shop.', 'I’m Ren. I work in this shop.'])),
      card('subject-from-last-line', 'correction',
        face('「彼らは毎日走ります」と言いたい文です。前の文と同じ二人を表す語を補ってください。', 'They run every day.', 'run の前に、走る二人を指す They を置きます。', 'I know Dan and Ken. They run every day.', 'ダンとケンを知っています。二人は毎日走ります。', ['I know Dan and Ken. Run every day.']),
        face('「彼女は毎日泳ぎます」と言いたい文です。前の文と同じ女性を表す語を補ってください。', 'She swims every day.', 'swims の前に、泳ぐ人を指す She を置きます。', 'I know Anna. She swims every day.', 'アンナを知っています。彼女は毎日泳ぎます。', ['I know Anna. Swims every day.'])),
      card('reverse-the-roles', 'application',
        face('「わたしが友達を手伝う」から「その友達がわたしを手伝う」に変えてください。', 'My friend helps me.', '手伝う人の My friend を先に置き、手伝ってもらう自分を me で表します。友達は一人なので helps です。', 'My friend helps me.', 'その友達がわたしを手伝います。', ['I help my friend.'])),
    ]),
  topic('A1', 'a1-dialogue-answering', '質問の動詞に合わせて会話で答える', 28,
    ['a1-be-information-exchange', 'a1-do-questions', 'a1-quantity-questions', 'a1-agreement-transfer'], [
      card('match-question', 'comparison',
        face('泳ぐかを尋ねたのはどちらの文ですか？', 'Do you swim? です。', 'Do から始まるこの文はすることを、Are から始まる文は今の状態を尋ねています。', 'Do you swim?', '泳ぎますか？', ['Do you swim?', 'Are you tired?'], undefined, [{ english: 'Are you tired?', japanese: '疲れていますか？' }])),
      card('ask-about-habit', 'translation',
        face('案内係です。旅行者に「英語を話しますか」と聞いてください。', 'Do you speak English?', 'ふだん話す言語を尋ねるので、Do you の後ろに speak English と続けます。', 'Do you speak English?', '英語を話しますか？'),
        face('新しいクラスメートに「日本語を話しますか」と聞いてください。', 'Do you speak Japanese?', 'ふだん話す言語を尋ねるので、Do you の後ろに speak Japanese と続けます。', 'Do you speak Japanese?', '日本語を話しますか？')),
      card('answer-about-a-place', 'situation',
        face('相手に「ミアは家にいますか」と聞かれました。いないと短く答えてください。', 'No, she isn’t.', '質問に使われた is に合わせて she isn’t と答えます。', '“Is Mia at home?” “No, she isn’t.”', '「ミアは家にいますか」「いいえ、いません」', ['Is Mia at home?'], ['No, she is not.']),
        face('「その店は開いていますか」と聞かれました。開いていないと短く答えてください。', 'No, it isn’t.', '店は it で指せます。質問の is に合わせて it isn’t と答えます。', '“Is the shop open?” “No, it isn’t.”', '「その店は開いていますか」「いいえ、開いていません」', ['Is the shop open?'], ['No, it is not.'])),
      card('echo-the-do-question', 'situation',
        face('「ケンはここで働いていますか」と聞かれました。働いていると短く答えてください。', 'Yes, he does.', '働くかを尋ねる Does に合わせ、答えでは he does と続けます。', '“Does Ken work here?” “Yes, he does.”', '「ケンはここで働いていますか」「はい、働いています」', ['Does Ken work here?']),
        face('「アンナはここに住んでいますか」と聞かれました。住んでいると短く答えてください。', 'Yes, she does.', '住んでいるかを尋ねる Does に合わせ、答えでは she does と続けます。', '“Does Anna live here?” “Yes, she does.”', '「アンナはここに住んでいますか」「はい、住んでいます」', ['Does Anna live here?'])),
      card('respond-with-a-number', 'translation',
        face('図書館で、何冊本を持っているか聞かれました。「3冊持っています」と一文で答えてください。', 'I have three books.', '何冊かを three で答えます。3冊なので book に -s を付けます。', 'I have three books.', '本を3冊持っています。', ['How many books do you have?']),
        face('何本ペンを持っているか聞かれました。「4本持っています」と一文で答えてください。', 'I have four pens.', '何本かを four で答えます。4本なので pen に -s を付けます。', 'I have four pens.', 'ペンを4本持っています。', ['How many pens do you have?'])),
    ]),
  topic('A1', 'a1-signs-and-where', '案内を読み、物や場所の位置を伝える', 27,
    ['a1-place-time-order', 'a1-prepositions-around-us', 'a1-there'], [
      card('room-or-destination', 'example',
        face('受付でこの案内を聞きました。どの部屋が左にありますか？', '待合室です。', 'on your left は、案内を聞く人から見て左側だという意味です。', 'The waiting room is on your left.', '待合室は左手にあります。', ['The waiting room is on your left.'])),
      card('where-to-find', 'translation',
        face('受付で「鍵は箱の中にあります」と場所を伝えてください。', 'The key is in the box.', '箱の内側を in the box で表します。さがしている鍵を the key と言います。', 'The key is in the box.', '鍵は箱の中にあります。'),
        face('「切符は袋の中にあります」と場所を伝えてください。', 'The ticket is in the bag.', '袋の内側を in the bag で表します。さがしている切符を the ticket と言います。', 'The ticket is in the bag.', '切符は袋の中にあります。')),
      card('location-or-movement', 'correction',
        face('「毎日、図書館へ歩いて行きます」と伝えます。場所への移動を表す一語に直してください。', 'I walk to the library every day.', '移動する先には to を使います。in the library は図書館の中を表します。', 'I walk to the library every day.', '毎日、図書館へ歩いて行きます。', ['I walk in the library every day.']),
        face('「毎朝、公園へ歩いて行きます」と伝えます。場所への移動を表す一語に直してください。', 'I walk to the park every morning.', '歩いて行く先には to を使います。in the park は公園の中を表します。', 'I walk to the park every morning.', '毎朝、公園へ歩いて行きます。', ['I walk in the park every morning.'])),
      card('tell-where-a-building-is', 'application',
        face('「薬局は駅の隣です」と案内してください。薬局は the pharmacy とします。', 'The pharmacy is next to the station.', '薬局を先に示し、目印の駅の隣にあると next to で伝えます。', 'The pharmacy is next to the station.', '薬局は駅の隣です。', undefined, ['The pharmacy is beside the station.'])),
    ]),
  topic('A1', 'a1-day-in-dialogue', '今の状況とふだんの日課を会話で言い分ける', 28,
    ['a1-time-reference-review', 'a1-present-habits-and-facts', 'a1-past-questions'], [
      card('today-but-not-usually', 'example',
        face('電話でこの返事を聞きました。いま昼食を食べていますか？', 'はい。今、昼食を食べています。', '今の動作は am eating、普段の時刻は usually eat を使って分けています。', 'I’m eating lunch now. I usually eat at twelve.', '今、昼食を食べています。普段は12時に食べます。', ['I’m eating lunch now. I usually eat at twelve.'])),
      card('reply-with-what-you-are-doing', 'translation',
        face('今何をしているか聞かれました。「バスを待っています」と答えてください。wait for the bus を使います。', 'I’m waiting for the bus.', '今していることなので I’m に waiting を続けます。', '“What are you doing?” “I’m waiting for the bus.”', '「今、何をしていますか」「バスを待っています」', ['What are you doing?'], ['I am waiting for the bus.']),
        face('今何をしているか聞かれました。「電車を待っています」と答えてください。wait for the train を使います。', 'I’m waiting for the train.', '今していることなので I’m に waiting を続けます。', '“What are you doing?” “I’m waiting for the train.”', '「今、何をしていますか」「電車を待っています」', ['What are you doing?'], ['I am waiting for the train.'])),
      card('yesterday-then-now', 'correction',
        face('「昨日は雨でした。今は晴れています」と伝えるため、一文目の動詞を直してください。', 'It was rainy yesterday. It’s sunny now.', '昨日の天気なので一文目は is の過去形 was です。二文目は今の天気を表します。', 'It was rainy yesterday. It’s sunny now.', '昨日は雨でした。今は晴れています。', ['It is rainy yesterday. It’s sunny now.']),
        face('「昨夜は寒かったです。今は暖かいです」と伝えるため、一文目の動詞を直してください。', 'It was cold last night. It’s warm now.', '昨夜の気温なので一文目は is の過去形 was です。二文目は今の気温を表します。', 'It was cold last night. It’s warm now.', '昨夜は寒かったです。今は暖かいです。', ['It is cold last night. It’s warm now.'])),
      card('not-working-today', 'application',
        face('仕事仲間です。第一文の後に「でも今日は働いていません」と、今日の状況を続けてください。', 'But I’m not working today.', 'on Mondays はいつもの話です。今日だけの状況を対比するときは I’m not working today と言えます。', 'I work on Mondays, but I’m not working today.', '月曜は働きますが、今日は働いていません。', ['I work on Mondays.'], ['But I am not working today.'])),
    ]),
  topic('A1', 'a1-ordering-food', '注文で一つの品、複数の品、量を言い分ける', 29,
    ['a1-determiner-choices', 'a1-would-like', 'a1-quantity-questions'], [
      card('order-drink-by-measure', 'example',
        face('店員はコップをいくつ用意しますか？', '二つです。', 'two glasses は「コップ二杯」です。of water で中身を伝えています。', 'Two glasses of water, please.', 'お水をコップ二杯お願いします。', ['Two glasses of water, please.'])),
      card('order-one-with-sound', 'translation',
        face('店で「オレンジを一つください」と、orange を使い短く注文してください。', 'An orange, please.', 'orange は母音の音で始まるので、一つを表すときは an orange と言います。', 'An orange, please.', 'オレンジを一つください。', undefined, ['I’d like an orange, please.']),
        face('店で「りんごを一つください」と、apple を使い短く注文してください。', 'An apple, please.', 'apple は母音の音で始まるので、一つを表すときは an apple と言います。', 'An apple, please.', 'りんごを一つください。', undefined, ['I’d like an apple, please.'])),
      card('keep-quantity-in-order', 'correction',
        face('「お茶をカップ二杯ください」という注文です。cup の形を直してください。', 'Two cups of tea, please.', 'カップを二つ数えるので cups にします。中身を表す tea はこのままです。', 'Two cups of tea, please.', 'お茶をカップ二杯ください。', ['Two cup of tea, please.']),
        face('「お水をボトル三本ください」という注文です。bottle の形を直してください。', 'Three bottles of water, please.', 'ボトルを三つ数えるので bottles にします。water はこのままです。', 'Three bottles of water, please.', 'お水をボトル三本ください。', ['Three bottle of water, please.'])),
      card('point-to-particular-bread', 'application',
        face('店員と小さいパンを一つ選びました。a small loaf と the small loaf から選び、I’d like …, please. で注文してください。', 'I’d like the small loaf, please.', '店員と同じパンを見てどれか分かっているので the small loaf と言えます。loaf はひとかたまりのパンです。', 'I’d like the small loaf, please.', 'その小さいパンをください。', ['a small loaf / the small loaf'])),
    ]),
  topic('A1', 'a1-short-help', '短い指示を聞き、提案や助けに返事をする', 29,
    ['a1-can-requests', 'a1-imperative', 'a1-let-us', 'a1-dialogue-answering'], [
      card('sign-prohibition', 'example',
        face('案内には、ここで何をしないように書いてありますか？', 'ここでは話さないようにと書いてあります。', 'Don’t talk は話さないように伝える指示です。here は場所を示します。', 'Don’t talk here.', 'ここでは話さないでください。', ['Don’t talk here.']),
        face('案内には、ここで何をしないように書いてありますか？', 'ここでは泳がないようにと書いてあります。', 'Don’t swim は泳がないように伝える指示です。here は場所を示します。', 'Don’t swim here.', 'ここでは泳がないでください。', ['Don’t swim here.'])),
      card('ask-for-help-with-a-thing', 'translation',
        face('相手に「この箱を開けてもらえますか」と短く頼んでください。open を使います。', 'Can you open this box?', '開けるのは相手なので Can you ...? と聞きます。this box は開けてほしい物です。', 'Can you open this box?', 'この箱を開けてもらえますか？', undefined, ['Can you open this box, please?']),
        face('相手に「そのドアを閉めてもらえますか」と短く頼んでください。close を使います。', 'Can you close that door?', '閉めるのは相手なので Can you ...? と聞きます。that door は閉めてほしい物です。', 'Can you close that door?', 'そのドアを閉めてもらえますか？', undefined, ['Can you close that door, please?'])),
      card('say-yes-to-an-offer', 'situation',
        face('お茶を勧められました。飲みたいので、短く返事をしてください。', 'Yes, please.', '勧められたものを受けるときは Yes, please. と短く答えられます。', '“Would you like some tea?” “Yes, please.”', '「お茶はいかがですか」「はい、お願いします」', ['Would you like some tea?']),
        face('お水を勧められました。ほしいので、短く返事をしてください。', 'Yes, please.', '勧められたものを受ける返事は Yes, please. です。', '“Would you like some water?” “Yes, please.”', '「お水はいかがですか」「はい、お願いします」', ['Would you like some water?'])),
      card('suggest-with-speaker', 'correction',
        face('相手も自分も一緒に座る提案です。一語を足してください。', 'Let’s sit here.', 'Let’s を文の最初に置くと「一緒に〜しよう」と提案できます。', 'Let’s sit here.', 'ここに座りましょう。', ['Sit here.'])),
    ]),
]

export const a2Expansion = [
  topic('A2', 'a2-time-at-the-information-desk', '窓口で経験・過去の時期・確定した予定を伝える', 29,
    ['a2-perfect-experience-followup', 'a2-perfect-finished-period', 'a2-future-meeting-questions'], [
      card('experience-then-time', 'example',
        face('どちらの発言が「何年に行ったか」を伝えていますか？', '後の I went in 2024. です。', 'have been で経験があると伝え、時期を示す発言では過去形の went を使っています。', 'I’ve been to Osaka. I went in 2024.', '大阪に行ったことがあります。2024年に行きました。', ['I’ve been to Osaka. I went in 2024.'])),
      card('now-available', 'translation',
        face('自分と同行者の分の切符は、すでに買ってあります。窓口で「もう切符は買いました」と、have と already を使って答えてください。', 'I’ve already bought the tickets.', 'have bought は購入済みだという今の状況を伝えます。already は「もう」です。', 'I’ve already bought the tickets.', 'もう切符は買いました。', undefined, ['I have already bought the tickets.', 'I’ve bought the tickets already.']),
        face('図書館の受付です。「もうその本は返しました」と、have と already を使って伝えてください。', 'I’ve already returned the book.', 'have returned は本を返したという今の状況を伝えます。already は「もう」です。', 'I’ve already returned the book.', 'もうその本は返しました。', undefined, ['I have already returned the book.', 'I’ve returned the book already.'])),
      card('booked-plan', 'application',
        face('明日の電車は予約済みです。「明日は7時の電車に乗ります」と、現在進行形を使って同行者に伝えてください。', 'We’re taking the seven o’clock train tomorrow.', '予定が決まっているので、未来のことでも be 動詞と -ing を使えます。tomorrow でいつかを示します。', 'We’re taking the seven o’clock train tomorrow.', '明日は7時の電車に乗ります。', undefined, ['Tomorrow, we’re taking the seven o’clock train.']),
        face('今晩の便は予約済みです。「今晩は8時の便に乗ります」と、現在進行形を使って同行者に伝えてください。', 'We’re taking the eight o’clock flight tonight.', '予定が決まっているので be 動詞と -ing を使えます。tonight でいつかを示します。', 'We’re taking the eight o’clock flight tonight.', '今晩は8時の便に乗ります。', undefined, ['We’re catching the eight o’clock flight tonight.'])),
    ]),
  topic('A2', 'a2-managing-shared-supplies', '共同で使う品の数量と決まりを伝える', 29,
    ['a2-compare-quantity-sufficiency', 'a2-modal-prohibition-or-choice', 'a2-noun-articles-context'], [
      card('countable-in-context', 'example',
        face('会議の準備です。いすと水のうち、あまりないのはどちらですか？', '水です。', 'enough chairs はいすが十分にあるという意味です。water は量で考えるので、あまりなければ don’t have much water と言えます。', 'We have enough chairs, but we don’t have much water.', 'いすは足りていますが、水はあまりありません。', ['We have enough chairs, but we don’t have much water.'])),
      card('optional-equipment', 'application',
        face('学校に予備の鉛筆があり、持参は自由です。禁止と誤解されないように、案内の最後の一文を直してください。', 'You don’t have to bring your own.', 'mustn’t は禁止です。don’t have to に替えると、持参する必要がないと伝わります。', 'We have spare pencils. You don’t have to bring your own.', '予備の鉛筆があります。自分の鉛筆を持ってくる必要はありません。', ['We have spare pencils. You mustn’t bring your own.'], ['You don’t need to bring your own.']),
        face('会場でタオルが借りられるので、持参は自由です。持参を禁止する意味にならないように、案内の最後の一文を直してください。', 'You don’t have to bring a towel.', 'mustn’t だと持ち込み禁止です。don’t have to なら必要がないという意味になります。', 'There are towels here. You don’t have to bring a towel.', 'ここにはタオルがあります。タオルを持ってくる必要はありません。', ['There are towels here. You mustn’t bring a towel.'], ['You don’t need to bring a towel.'])),
      card('known-place-with-day', 'translation',
        face('Let’s meet at the station. に「月曜の朝に」の意味を足して、一文にしてください。', 'Let’s meet at the station on Monday morning.', '何曜日の朝かを示すときは、曜日の前に on を置きます。', 'Let’s meet at the station on Monday morning.', '月曜の朝に駅で会いましょう。', ['Let’s meet at the station.'], ['On Monday morning, let’s meet at the station.'])),
    ]),
  topic('A2', 'a2-requests-in-conversation', '短い会話で依頼や誘いをする', 30,
    ['a2-requests', 'a2-modal-suggestions', 'a2-verb-gerund-choices', 'a2-verb-infinitive-choices'], [
      card('whose-action-in-an-offer', 'comparison',
        face('相手に窓を開けてもらう依頼はどちらですか？', 'Could you open the window? です。', 'Could you では相手に頼み、Shall I では自分がすることを申し出ています。', 'Could you open the window?', '窓を開けてもらえますか？', ['Could you open the window?', 'Shall I open the window?'], undefined, [{ english: 'Shall I open the window?', japanese: '窓を開けましょうか？' }])),
      card('suggest-a-plan-together', 'translation',
        face('友達に「自転車で行くのはどう？」と、How about を使って提案してください。', 'How about going by bike?', 'How about で行動を提案するときは、後ろに going のような -ing 形を置けます。', 'How about going by bike?', '自転車で行くのはどう？'),
        face('友達に「家で食べるのはどう？」と、How about を使って提案してください。', 'How about eating at home?', 'How about に eating を続けて、一緒にどうするかを提案します。', 'How about eating at home?', '家で食べるのはどう？')),
      card('respond-with-a-plan', 'application',
        face('友達にコーヒーに誘われました。「ありがとう。でも今日は早く帰るつもりです」と、plan を使って返事をしてください。', 'Thanks, but I plan to go home early today.', '誘いへのお礼の後に予定を伝えます。plan の後ろには to go の形を使えます。', 'Thanks, but I plan to go home early today.', 'ありがとう。でも今日は早く帰るつもりです。', undefined, ['Thank you, but I’m planning to go home early today.'])),
    ]),
]
