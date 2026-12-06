import type { GrammarFace, GrammarTopic } from './types'

function face(
  prompt: string, answer: string, explanation: string, english: string, japanese: string,
  front?: string[], alternatives?: string[],
): GrammarFace {
  return { prompt, answer, explanation, examples: [{ english, japanese }], front, alternatives }
}

const variants: Readonly<Partial<Record<string, GrammarFace>>> = {
  'a1-nouns:city-plural': face('「二人の赤ちゃん」と言えるように、two baby を直してください。', 'two babies',
    'baby は y の前が子音字 b です。複数形では y を i に変えて -es を付けます。', 'There are two babies.', '赤ちゃんが二人います。'),
  'a1-nouns:s-after-vowel-y': face('「鍵が三本」です。key と keys のどちらを使いますか？', 'keys',
    'key は y の前が母音字 e なので、y はそのままで -s を足します。', 'I have three keys.', '鍵を三本持っています。', ['I have three ___.']),
  'a1-articles:first-second-mention': face('初めて帽子の話をし、次の文で同じ帽子を指します。空欄に冠詞を入れてください。', 'a → The',
    'まず a hat で帽子を話題にします。同じ帽子を指す次の文では the hat です。', 'I have a hat. The hat is green.', '帽子を一つ持っています。その帽子は緑です。', ['I have ___ hat. ___ hat is green.']),
  'a1-articles:an-later-adjective': face('「大きな卵」と言うとき、a big egg と an big egg のどちらですか？', 'a big egg',
    '冠詞のすぐ後ろは big です。big が子音の音で始まるので a を使います。', 'I have a big egg.', '大きな卵を一つ持っています。', ['a big egg / an big egg']),
  'a1-articles:job-article': face('「彼女は看護師です」。職業を表す名詞の前に一語を足してください。', 'She is a nurse.',
    'nurse は一人、二人と数えられます。一人の職業を伝えるこの文では a nurse とします。', 'She is a nurse.', '彼女は看護師です。', ['She is nurse.']),
  'a1-possessives:your-or-yours': face('「これは私のかばんです」。bag の前の mine を正しい形に直してください。', 'This is my bag.',
    '名詞のすぐ前で持ち主を示すときは my を使います。mine は「私のもの」と一語で言う形です。', 'This is my bag.', 'これは私のかばんです。', ['This is mine bag.']),
  'a1-objects:subject-or-object-they': face('「彼らは私たちを手伝います」。動詞の後ろの we を直してください。', 'They help us.',
    '手伝う相手は動詞の後ろに置きます。we をその位置に置く形は us です。', 'They help us.', '彼らは私たちを手伝います。', ['They help we.']),
  'a1-be-questions:choose-question': face('「彼は学校にいますか？」になるように並べ替えてください。', 'Is he at school?',
    'is を he の前に置くと、彼が学校にいるかを尋ねる文になります。', 'Is he at school?', '彼は学校にいますか？', ['he / at school / Is']),
  'a1-be-questions:no-do-with-be': face('「彼は元気ですか？」になるように、be 動詞を用いた疑問文に直してください。', 'Is he well?',
    '彼の状態を尋ねる文です。is を he の前に出し、文頭の Do を取ります。', 'Is he well?', '彼は元気ですか？', ['Do he is well?']),
  'a1-do-questions:base-form': face('「彼女はそこに住んでいません」。動詞の形を直してください。', 'She doesn’t live there.',
    'doesn’t の後ろの動詞は原形です。lives は live にします。', 'She doesn’t live there.', '彼女はそこに住んでいません。', ['She doesn’t lives there.']),
  'a1-do-questions:question-with-name': face('「ミアはテニスをしますか？」。文頭の一語を直してください。', 'Does Mia play tennis?',
    '主語がミア一人なので Does を使います。play は原形のままです。', 'Does Mia play tennis?', 'ミアはテニスをしますか？', ['Do Mia play tennis?']),
  'a1-third-person:name-with-and': face('「母と父は毎日歩きます」。動詞 walks を直してください。', 'My mother and father walk every day.',
    'and でつないだ母と父の二人が主語なので、動詞は walk です。', 'My mother and father walk every day.', '母と父は毎日歩きます。', ['My mother and father walks every day.']),
  'a1-progressive:missing-be': face('「父は今、料理をしています」。足りない be 動詞を入れてください。', 'My father is cooking now.',
    '今している動作は be 動詞と -ing 形を使います。my father は一人なので is を入れます。', 'My father is cooking now.', '父は今、料理をしています。', ['My father cooking now.']),
  'a1-progressive:question-no-do': face('「彼女は今、走っていますか？」。今の動作を尋ねる文に直してください。', 'Is she running now?',
    'running を使った質問は is を she の前に置きます。Do は使いません。', 'Is she running now?', '彼女は今、走っていますか？', ['Do she running now?']),
  'a1-past-questions:negative-went': face('「私は昨夜、夕食を食べませんでした」。didn’t の後ろの動詞を直してください。', 'I didn’t eat dinner last night.',
    'didn’t が過去を示します。その後ろの ate は原形の eat に直します。', 'I didn’t eat dinner last night.', '昨夜は夕食を食べませんでした。', ['I didn’t ate dinner last night.']),
  'a1-past-questions:past-object-what': face('read（読む）を使って「昨夜、何を読みましたか？」と英語で尋ねてください。', 'What did you read last night?',
    '知りたい物を What で示し、did you と原形の read を続けます。', 'What did you read last night?', '昨夜は何を読みましたか？'),
  'a1-place:place-from-context': face('本は電話の中と電話の隣のどちらにありますか？', '電話の隣です。',
    'on the desk は机の上、next to the phone は電話の隣という位置を表します。', 'The book is on the desk, next to the phone.', '本は机の上の電話の隣にあります。', ['The book is on the desk, next to the phone.']),
  'a1-time:specified-date': face('「私の誕生日は6月3日です」。at・on・in から選んでください。', 'on',
    '6月3日という日付を指定するので on を使います。', 'My birthday is on June 3.', '私の誕生日は6月3日です。', ['My birthday is ___ June 3.']),
  'a1-time:next-monday-no-prep': face('仕事の予定を見て「次の金曜日は自宅で働きます」と言います。next Friday の前から余分な語を取ってください。', 'I work at home next Friday.',
    'next Friday の前に on はいりません。on Friday や next Friday の形なら使えます。', 'I work at home next Friday.', '次の金曜日は自宅で働きます。', ['I work at home on next Friday.']),
  'a1-there:verb-position': face('「机の上に本が三冊あります」。三冊に合う be 動詞に直してください。', 'There are three books on the desk.',
    '本が複数なので there の後ろに are を置きます。', 'There are three books on the desk.', '机の上に本が三冊あります。', ['There is three books on the desk.']),
  'a2-countability:two-pieces': face('「紙を二枚使いました」。paper の量の表し方を直してください。', 'I used two sheets of paper.',
    '紙という材料を数えるときは、枚を表す sheets を数えます。paper はそのままです。', 'I used two sheets of paper.', '紙を二枚使いました。', ['I used two papers.'], ['I used two pieces of paper.']),
  'a2-noun-articles-context:new-or-known': face('2文目の the bag は、新しく登場したかばんと、前に話したかばんのどちらですか？', '最初の文のかばんです。',
    '初めて聞く物は a bag で示し、次に同じ物を指すので the bag と言っています。', 'A bag was on the floor. The bag was empty.', '床にかばんがありました。そのかばんは空でした。', ['A bag was on the floor. The bag was empty.']),
  'a2-noun-articles-context:article-or-my': face('「私は自分の財布をなくしました」と伝えます。wallet の前を直してください。', 'I lost my wallet.',
    '誰の財布か示すには my を使います。a wallet では持ち主は分かりません。', 'I lost my wallet.', '自分の財布をなくしました。', ['I lost a wallet.']),
  'a2-noun-place-path:along-the-river': face('「その通りに沿って歩いてください」。along を使ってください。', 'Walk along the street.',
    '道が延びている方向に進むときは、along の後ろに道を置きます。', 'Walk along the street.', 'その通りに沿って歩いてください。'),
  'a2-future-prediction-clues:opinion-prediction': face('映画の前に今の見通しを話します。「彼女は気に入ると思います」と think と will を使って言ってください。', 'I think she’ll like it.',
    'I think で自分の考え、will でこのあとどうなるかという予測を伝えます。', 'I think she’ll like it.', '彼女は気に入ると思います。', undefined, ['I think she will like it.']),
  'a2-requests:polite-request': face('初対面の相手に「地図を見せていただけますか？」と、Could you を使って頼んでください。', 'Could you show me the map?',
    'Could you の後ろに、相手にしてほしいこと show me the map を続けます。', 'Could you show me the map?', '地図を見せていただけますか？'),
  'a2-obligation:negative-difference': face('二つの部屋の案内です。「入ってはいけない」と「入らなくてもよい」は、それぞれどちらの文ですか？', 'mustn’t enter は「入ってはいけない」、don’t have to enter は「入らなくてもよい」です。',
    'mustn’t は禁止です。don’t have to は入る必要がないと伝えるだけで、禁止していません。', 'You mustn’t enter this room. You don’t have to enter the other room.', 'この部屋には入ってはいけません。もう一つの部屋には入らなくてもかまいません。', ['You mustn’t enter this room.', 'You don’t have to enter the other room.']),
  'a2-verb-gerund-choices:keep-doing': face('「私たちは歩き続けました」。kept の後ろの動詞を直してください。', 'We kept walking.',
    '同じ動作を続けたと伝えるときは kept に -ing 形を続けます。', 'We kept walking.', '歩き続けました。', ['We kept to walk.']),
  'a2-perfect-result:not-done': face('「私はまだ手紙を送っていません」。現在完了形と yet を使って言ってください。', 'I haven’t sent the letter yet.',
    '今までに送っていないという意味なので haven’t に過去分詞 sent を続け、文末に yet を置けます。', 'I haven’t sent the letter yet.', 'まだ手紙を送っていません。', undefined, ['I haven’t yet sent the letter.']),
  'a2-perfect-move-between-times:already-but-when': face('今は午後です。「もう店に電話しました。今朝電話しました」。最初の文は現在完了形、二つ目は過去形にしてください。', 'I’ve already called the shop. I called this morning.',
    '今の状況は have called で報告します。すでに過ぎた今朝を指定する二文目は過去形にします。', 'I’ve already called the shop. I called this morning.', 'もう店に電話しました。今朝電話しました。', undefined, ['I’ve already called the shop. I called them this morning.']),
  'a2-passive:change-to-passive': face('「その橋は昨年修理されました」。橋を主語にして受動態で言ってください。', 'The bridge was repaired last year.',
    'された側を最初に置き、過去を表す was と repair の過去分詞 repaired を続けます。', 'The bridge was repaired last year.', 'その橋は昨年修理されました。'),
  'a2-relative:link-person': face('「私は車を修理する人を知っています」。人に使える関係代名詞を入れてください。', 'who',
    'a person の後ろに who fixes cars と続けて、どんな人かを説明できます。', 'I know a person who fixes cars.', '車を修理する人を知っています。', ['I know a person ___ fixes cars.'], ['that']),
}

export function withFoundationVariants(topics: readonly GrammarTopic[]): GrammarTopic[] {
  return topics.map((topic) => ({
    ...topic,
    cards: topic.cards.map((card) => {
      const variant = variants[`${topic.id}:${card.id}`]
      return variant ? { ...card, variant } : card
    }),
  }))
}
