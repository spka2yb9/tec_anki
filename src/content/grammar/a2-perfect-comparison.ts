import { a2Card as c, a2Topic as t, a2Write as w } from './a2-builder'

export const a2PerfectTopics = [
  t('a2-perfect-auxiliary', '現在完了形の have・has と疑問・否定', 22, ['a2-present-perfect', 'a1-do-questions'], [
    c('have-or-has', 'structure', '次の文で、have と has のどちらが入りますか？　主語を手がかりにしてください。', 'has', '主語が一人の Leo なので、現在完了形は has ＋ 過去分詞です。I や they には have を使います。', 'Leo has lived here for years.', 'レオは何年もここに住んでいます。', ['Leo ___ lived here for years.']),
    w('question-has', 'ordering', '「彼女は長くここに住んでいますか？」になるように並べ替えてください。', 'Has she lived here for a long time?', '彼女は長くここに住んでいますか？', '現在完了形の質問では Has を主語 she の前に置きます。', ['she / for a long time / lived here / Has']),
    w('negative-for-years', 'correction', '「私は何年もそこへ行っていません」。現在完了形の否定を直してください。', 'I haven’t been there for years.', '私は何年もそこへ行っていません。', 'この文では I have not を縮めた I haven’t に過去分詞 been を続けます。', ['I hasn’t been there for years.']),
    c('short-answer-have', 'situation', 'ここに長く住んでいるか聞かれました。have を使って短く「はい」と答えてください。', 'Yes, I have.', 'Have you で聞かれたときは have を残して短く答えられます。', 'Have you lived here for a long time? Yes, I have.', '長くここに住んでいますか？　はい、住んでいます。', ['Have you lived here for a long time?']),
    c('short-answer-hasnt', 'situation', 'アンはまだ来ていません。Has Ann arrived? に短く答えてください。', 'No, she hasn’t.', '話題はアン一人なので、返事に she と hasn’t を使います。', 'Has Ann arrived? No, she hasn’t.', 'アンは着きましたか？　いいえ、まだです。', ['Has Ann arrived?']),
  ]),
  t('a2-perfect-participle-choices', '過去形と異なる過去分詞を使う', 23, ['a2-perfect-auxiliary'], [
    c('choose-seen', 'comparison', 'I saw it. と I have seen it. から、have に続ける see の形を選んでください。', 'seen', 'see の過去形は saw、過去分詞は seen です。現在完了形の have に続くのは過去分詞です。', 'I have seen that film.', '私はその映画を見たことがあります。', ['I saw it.', 'I have seen it.']),
    w('write-written', 'correction', '「彼は手紙を書き終えています」。write の過去分詞を直してください。', 'He has written the letter.', '彼は手紙を書き終えています。', 'write の過去形は wrote ですが、has の後ろには過去分詞 written を置きます。', ['He has wrote the letter.']),
    c('broken-state', 'example', '次の文で、break の過去分詞はどれですか？', 'broken です。', 'この文では has のあとに過去分詞の broken が続きます。break の過去形は broke です。', 'Tom has broken a glass.', 'トムがグラスを一つ割ってしまいました。', ['Tom has broken a glass.']),
    c('bought-both', 'cloze', '「私はもう切符を買いました」。buy の過去分詞を空欄に入れてください。', 'bought', 'buy は過去形も過去分詞も bought です。ここでは have と組み合わせる過去分詞として使います。', 'I’ve already bought the tickets.', '切符はもう買いました。', ['I’ve already ___ the tickets.']),
    w('taken-or-took', 'correction', '「リナは鍵を持っていきました」。現在完了形で使う take の形を直してください。', 'Lina has taken the key.', 'リナは鍵を持っていってしまいました。', 'take の過去形 took を、has に続く過去分詞 taken に変えます。', ['Lina has took the key.']),
  ]),
  t('a2-perfect-duration-practice', '続いている期間を尋ね、いつ始まったか答える', 23, ['a2-present-perfect', 'a2-perfect-auxiliary'], [
    c('how-long-duration', 'example', '次の質問では、住み始めた年と住んでいる長さのどちらを尋ねていますか？', '住んでいる長さです。', 'How long は「どれくらいの間」という期間を尋ねます。', 'How long have you lived here?', 'ここにどのくらい住んでいますか？', ['How long have you lived here?']),
    w('how-long-known', 'ordering', '「レオと知り合ってどのくらいですか？」になるように並べ替えてください。', 'How long have you known Leo?', 'レオと知り合ってどのくらいですか？', 'How long のあとに have、主語、過去分詞 known の順に置きます。', ['known / you / Leo / How long / have']),
    c('since-event-time', 'example', '次の文で、別々の場所にいるのはいつからですか？', '学校を出てからです。', 'since のあとには年や月のほか、いつ始まったかが分かる出来事を置けます。', 'We’ve lived in different towns since we left school.', '学校を出てから、私たちは別々の町に住んでいます。', ['We’ve lived in different towns since we left school.']),
    w('correct-since-period', 'correction', '「私は1週間病気です」。期間の前の語を直してください。', 'I’ve been ill for a week.', '私は1週間病気です。', 'a week は始まった時点ではなく続いている長さなので for を使います。', ['I’ve been ill since a week.']),
    c('choose-continuity', 'comparison', 'He lived here for five years. と He’s lived here for five years. では、ここに住んでいるのはどちらですか？', 'この場面では He’s lived here for five years. の人です。', '過去形では過去の5年間をひとまとまりに述べ、現在完了形では今までの5年間を表します。', 'He’s lived here for five years.', 'ここに住んで5年になります。', ['He lived here for five years.', 'He’s lived here for five years.']),
  ]),
  t('a2-perfect-experience-followup', '経験を答え、いつのことか説明する', 24, ['a2-perfect-experience', 'a2-perfect-participle-choices'], [
    c('never-or-not', 'comparison', 'I’ve never tried it. と I didn’t try it yesterday. のうち、今まで一度も試していないのはどちらですか？', 'I’ve never tried it. です。', 'never と現在完了形を組み合わせると今まで一度もないと言えます。昨日だけのことは過去形です。', 'I’ve never tried it.', '一度も試したことがありません。', ['I’ve never tried it.', 'I didn’t try it yesterday.']),
    c('followup-time', 'situation', '京都に行ったことがあり、行ったのは去年です。When did you go? に何と答えますか？', 'I went last year.', 'いつ起きたかを last year で指定する答えでは went を使います。', 'When did you go? I went last year.', 'いつ行きましたか？　去年行きました。', ['When did you go?']),
    w('have-ever-position', 'ordering', '「この歌を聞いたことがありますか？」になるように並べ替えてください。', 'Have you ever heard this song?', 'この歌を聞いたことがありますか？', '質問の Have のあとに主語を置き、ever を過去分詞 heard の前に置きます。', ['heard / this song / you / Have / ever']),
    c('twice', 'example', '次の文では、今までに何回ここへ来たと伝えていますか？', '2回です。', 'twice は「2回」です。現在完了形と一緒に使うと今までの経験の回数を表せます。', 'I’ve been here twice.', '今までに2回ここに来たことがあります。', ['I’ve been here twice.']),
    w('remove-did-with-experience', 'application', '「私は一度も馬に乗ったことがありません」。never と過去分詞 ridden を使って伝えてください。', 'I’ve never ridden a horse.', '私は一度も馬に乗ったことがありません。', '今までの経験がないことを have ＋ never ＋ ridden で表します。'),
  ]),
  t('a2-perfect-recent-events', 'just・already・yet で済んだかどうか伝える', 25, ['a2-perfect-result', 'a2-perfect-auxiliary'], [
    c('just-or-yet', 'comparison', 'She’s just left. と She hasn’t left yet. のうち、彼女がまだいると分かるのはどちらですか？', 'She hasn’t left yet. です。', 'just left はたった今出たこと、hasn’t left yet はまだ出ていないことを表します。', 'She hasn’t left yet.', '彼女はまだ出ていません。', ['She’s just left.', 'She hasn’t left yet.']),
    w('yet-in-a-question', 'ordering', '「バスはもう着きましたか？」になるように並べ替えてください。', 'Has the bus arrived yet?', 'バスはもう着きましたか？', 'そろそろ着くと見込んで尋ねる文では、文末に yet を付けられます。', ['yet / the bus / Has / arrived']),
    w('already-in-statement', 'translation', '「部屋はもう掃除しました」。現在完了形と already を使って言ってください。', 'I’ve already cleaned the room.', '部屋はもう掃除しました。', 'この文では済んでいることを表す already を have と cleaned の間に置きます。'),
    c('still-not', 'nuance', '次の文では、まだ電話がないことについて、話し手はどう感じていそうですか？', 'もう電話があってもよいと思っていそうです。', 'still を hasn’t の前に置くと、予想に反して今も連絡がないことを強調できます。', 'She still hasn’t called.', '彼女からはまだ電話が来ていません。', ['She still hasn’t called.']),
    w('not-yet', 'application', '予約が済んだか尋ねられました。「まだ予約をしていません」。book、現在完了形、yet を使って答えてください。', 'I haven’t booked it yet.', 'まだ予約をしていません。', '終わっていないことを haven’t booked で表し、yet を最後に置きます。'),
  ]),
  t('a2-perfect-finished-period', '終わった時期と今までの回数を区別する', 25, ['a2-perfect-result', 'a2-perfect-experience'], [
    c('this-week-so-far', 'example', '今は水曜日です。次の文の2回は、いつからいつまでの回数ですか？', '今週の初めから、話している今までです。', 'so far は「今までのところ」です。終わっていない週の途中までにしたことを伝えています。', 'I’ve called her twice so far this week.', '今週は今のところ、彼女に2回電話しています。', ['I’ve called her twice so far this week.']),
    w('last-week-finished', 'correction', '「先週2回電話しました」。終わった時期の出来事を表す形に直してください。', 'I called twice last week.', '先週2回電話しました。', 'last week はすでに終わった週なので、過去形の called が自然です。', ['I’ve called twice last week.']),
    c('present-result-lost', 'comparison', '鍵をなくして今も探しています。次のどちらが「今も困っている」ことを伝えやすいですか？', 'I’ve lost my key. です。', 'いつなくしたかを述べる文より、今鍵がないことを現在完了形で伝えやすくなります。', 'I’ve lost my key.', '鍵をなくしてしまいました。', ['I lost my key last year.', 'I’ve lost my key.']),
    w('have-with-so-far', 'translation', '「今日これまでにメールを2通送りました」。現在完了形と so far を使って言ってください。', 'I’ve sent two emails so far today.', '今日これまでにメールを2通送りました。', '今日がまだ続いているので、今までの回数を現在完了形で言えます。'),
  ]),
  t('a2-perfect-present-checklist', '今の状況を見て、済んだ作業や残った作業を伝える', 26, ['a2-perfect-recent-events', 'a2-perfect-participle-choices'], [
    c('current-result-for-us', 'example', '次の文を聞いたとき、話し手は今何を探していると考えられますか？', '眼鏡です。', 'lost に have を付けると、なくした出来事が今の探し物につながっていると伝えられます。', 'I’ve lost my glasses. Can you help me look for them?', '眼鏡をなくしました。一緒に探してくれますか？', ['I’ve lost my glasses. Can you help me look for them?']),
    c('only-tom-has', 'situation', 'リナはまだ用紙に署名していません。トムだけ済んでいます。今どこまで済んだか、has と only を使って伝えてください。', 'Only Tom has signed the form.', 'only を Tom の前に置くと、済んだ人がトム一人だと分かります。', 'Only Tom has signed the form.', '用紙に署名したのはトムだけです。'),
    w('changed-the-plan', 'translation', '「時間が変わりました」と、いま使う予定が変わったことを伝えます。change を現在完了形で使ってください。', 'The time has changed.', '時間が変わりました。', '変わった結果が今の予定に関係しているので、has changed と言えます。'),
    c('already-answered', 'cloze', '「私はその質問のうち二つにはすでに答えました」。answer の過去分詞を入れてください。', 'answered', '現在完了形では have already に過去分詞を続けます。answer は過去形と過去分詞が同じです。', 'I’ve already answered two of the questions.', 'その質問のうち二つにはすでに答えました。', ['I’ve already ___ two of the questions.']),
    w('one-shared-auxiliary', 'ordering', '「切符を買って、ホテルを予約しました」。have を1回だけ使って並べ替えてください。', 'I’ve bought the tickets and booked the hotel.', '切符を買って、ホテルを予約しました。', '同じ主語と have を使って、二つの済んだことを and で続けられます。', ['booked the hotel / I’ve / and / bought the tickets']),
  ]),
  t('a2-perfect-how-long-context', '今も続く状態と終わった期間を場面から選ぶ', 26, ['a2-perfect-duration-practice', 'a2-perfect-finished-period'], [
    c('started-then-and-continues', 'comparison', 'I worked here from 2018 to 2020. と I’ve worked here since 2020. のうち、今もここで働いているのはどちらですか？', 'I’ve worked here since 2020. です。', 'from と to は始まりと終わりを示します。この現在完了形と since では、始まって今まで続いていることを伝えます。', 'I’ve worked here since 2020.', '2020年からここで働いています。', ['I worked here from 2018 to 2020.', 'I’ve worked here since 2020.']),
    c('existing-object', 'cloze', '「私はこの自転車を3年間持っています」。買ってから今も持っています。had と have had から選んでください。', 'have had', '一つ目の have が現在完了形を作り、had は「持っている」を表す have の過去分詞です。', 'I have had this bike for three years.', 'この自転車を3年間持っています。', ['I ___ this bike for three years.']),
    w('during-to-for', 'correction', '「私たちはもう1か月ここに住んでいます」。期間を表せる前置詞に直してください。', 'We’ve lived here for a month.', '私たちはもう1か月ここに住んでいます。', 'a month は住んでいる長さなので、for を使います。', ['We’ve lived here during a month.']),
    w('since-a-starting-point', 'translation', '「月曜日から雨が降っていません」。現在完了形と since を使ってください。', 'It hasn’t rained since Monday.', '月曜日から雨が降っていません。', '月曜日を始まりとするので since Monday と言い、そこから今まで起こっていないことを hasn’t rained で表します。'),
  ]),
  t('a2-perfect-move-between-times', '経験・過去の出来事・今の結果を一つの会話にする', 26, ['a2-perfect-experience-followup', 'a2-perfect-present-checklist'], [
    c('never-been-or-not-today', 'comparison', '次の2文のうち、どの時期にもその店に行ったことがないのはどちらですか？', 'I’ve never been to that shop. です。', 'never と現在完了形で今まで全体を、didn’t と yesterday で過ぎた一日を述べています。', 'I’ve never been to that shop.', 'その店に行ったことは一度もありません。', ['I’ve never been to that shop.', 'I didn’t go there yesterday.']),
    c('still-away', 'situation', 'レオは家を出て買い物に行き、まだ戻っていません。「レオは店に行っています」。has と go を使って答えてください。', 'Leo has gone to the shop.', 'go の過去分詞 gone は、ここでは行ってまだ帰っていない現在の状態につながります。', 'Leo has gone to the shop.', 'レオは店に行っていて、まだ戻っていません。'),
    w('answer-specific-time', 'translation', '「先週の日曜日に買いました」。物は it で指し、buy を過去形で使ってください。', 'I bought it last Sunday.', '先週の日曜日に買いました。', 'いつ買ったかを終わった日時で述べるので bought を使います。'),
    w('already-but-when', 'application', '今は午後です。「もうケーキを作りました。今朝作りました」。最初の文は現在完了形、二つ目は過去形にしてください。', 'I’ve already made the cake. I made it this morning.', 'もうケーキを作りました。今朝作りました。', 'まず今の時点で済んだことを伝えます。二つ目はもう終わった朝の出来事なので過去形にします。'),
  ]),
]

export const a2ComparisonTopics = [
  t('a2-compare-amount-practice', '品物の数、量、値段を尋ねる', 3, ['a2-quantities', 'a2-noun-units-and-pairs'], [
    c('price-or-amount', 'comparison', '次の2つの質問は、水の値段と水の量のどちらを尋ねていますか？', 'How much is this water? は値段、How much water do we need? は量です。', '値段の質問では How much のあとに be 動詞。量の質問では How much water をひとまとまりにします。', 'How much is this water?', 'この水はいくらですか？', ['How much is this water?', 'How much water do we need?']),
    w('count-plural-in-question', 'correction', '「何枚の切符が必要ですか？」。ticket の形を直してください。', 'How many tickets do you need?', '何枚の切符が必要ですか？', 'How many の後ろには数えられる名詞を複数形で置きます。', ['How many ticket do you need?']),
    c('amount-or-container', 'cloze', '「水を何本持っていますか？」。How much と How many から選んでください。', 'How many', '水の量ではなく bottles の本数を尋ねるので、How many を使います。', 'How many bottles of water do you have?', '水を何本持っていますか？', ['___ bottles of water do you have?']),
    w('a-lot-or-not-much', 'translation', '「時間はあまりありません」。否定文と much を使って言ってください。', 'We don’t have much time.', '時間はあまりありません。', '量として扱う time に much を付け、don’t で量が多くないことを表します。'),
    c('count-or-portion', 'situation', 'カフェでケーキを一切れ頼みます。a piece of と a few のどちらを使いますか？', 'a piece of', 'cake を食べ物の量として扱い、切り分けた分を a piece of で表します。', 'Can I have a piece of cake?', 'ケーキを一切れもらえますか？'),
  ]),
  t('a2-compare-quantity-sufficiency', 'more・less・fewer と足りる量を示す', 5, ['a2-too-enough', 'a2-countability'], [
    c('fewer-things', 'comparison', 'fewer chairs と less water のうち、数が少ないことを伝えるのはどちらですか？', 'fewer chairs です。', 'fewer は数を数える複数名詞、less は水のような量を表す名詞によく使います。', 'We need fewer chairs this time.', '今回はいすが少なくて済みます。'),
    c('too-much-too-many', 'cloze', '「このスープは塩が多すぎます」。much と many から選んでください。', 'much', 'salt は量として扱うので、塩が多すぎると言うときは too much salt です。', 'There’s too much salt in this soup.', 'このスープは塩が多すぎます。', ['There’s too ___ salt in this soup.']),
    c('not-enough-meaning', 'example', '次の文では、椅子が余っていますか、それとも足りませんか？', '足りません。', 'enough chairs は必要な数のいすです。don’t have を付けると、その数に足りないと言えます。', 'We don’t have enough chairs.', 'いすが足りません。', ['We don’t have enough chairs.']),
    w('much-and-few', 'application', '「水はもっと必要ですが、コップは今より少なくてよいです」。more と fewer を使ってください。', 'We need more water but fewer cups.', '水はもっと必要ですが、コップは今より少なくてよいです。', '量が多くなる水に more、数が少なくなるコップに fewer を付けます。'),
    w('too-many', 'correction', '「この部屋は人が多すぎます」。too のあとを直してください。', 'There are too many people in this room.', 'この部屋は人が多すぎます。', 'people は人を数える複数形です。too many で人数の多さが限度を超えていると伝えます。', ['There are too much people in this room.']),
  ]),
  t('a2-compare-form-practice', '形容詞に合う比較級を選ぶ', 6, ['a2-comparative'], [
    c('short-spelling', 'example', '次の英文で、nice の比較級のつづりはどう変わっていますか？', 'nice に -r が付いて nicer になっています。', 'nice のように最後が e の短い語では、比較級は -r を付けます。', 'This is a nicer room.', 'こちらのほうがいい部屋です。', ['This is a nicer room.']),
    w('too-many-markers', 'correction', '「この道のほうが短いです」。short の比較級を一つに直してください。', 'This road is shorter.', 'この道のほうが短いです。', 'short の比較級は shorter です。-er を使う形には more を重ねません。', ['This road is more shorter.']),
    c('bad-worse', 'cloze', '「今日の天気は昨日より悪いです」。bad の比較級を空欄に入れてください。', 'worse', 'bad は -er を付けず、worse になります。', 'The weather is worse today than yesterday.', '今日の天気は昨日より悪いです。', ['The weather is ___ today than yesterday.']),
    w('compare-actions', 'translation', '「リナはレオより早く着きました」。earlier と than を使ってください。', 'Lina arrived earlier than Leo.', 'リナはレオより早く着きました。', 'earlier は、着いた時刻がもう一人より早いことを示します。'),
    w('more-interesting', 'application', '「この本は前の本より面白いです」。interesting を使って比べてください。', 'This book is more interesting than the last one.', 'この本は前の本より面白いです。', '長い形容詞 interesting は前に more を置きます。than で比べる本を示します。'),
  ]),
  t('a2-compare-same-level', 'as ... as で同じ程度を表す', 6, ['a2-comparative'], [
    c('equal-or-different', 'comparison', '次の文で、赤い部屋と青い部屋はどちらが広いですか？', 'どちらも同じくらい広いです。', 'as big as は比べる二つが同じ程度の大きさだという意味です。', 'The red room is as big as the blue one.', '赤い部屋は青い部屋と同じくらい広いです。', ['The red room is as big as the blue one.']),
    w('base-in-as-as', 'correction', '「このかばんはそのかばんと同じくらい軽いです」。as と as の間の語を直してください。', 'This bag is as light as that one.', 'このかばんはそのかばんと同じくらい軽いです。', 'as と as の間には、比較級 lighter ではなく元の形 light を置きます。', ['This bag is as lighter as that one.']),
    c('which-is-quieter', 'example', '次の文で、より静かなのはこの部屋と前の部屋のどちらですか？', '前の部屋です。', 'not as quiet as は「〜ほど静かでない」という意味なので、this room のほうがうるさいと分かります。', 'This room isn’t as quiet as the last one.', 'この部屋は前の部屋ほど静かではありません。', ['This room isn’t as quiet as the last one.']),
    w('as-many-as-count', 'application', '「私は兄と同じくらい本を持っています」。as many books as を使って言ってください。', 'I have as many books as my brother.', '私は兄と同じくらい本を持っています。', '本の冊数を比べるので、as many books as と複数形を入れます。'),
  ]),
  t('a2-superlative-range', '最上級で比べる範囲を指定する', 7, ['a2-superlative'], [
    c('in-group-or-of-these', 'comparison', 'in this shop と of these three は何を比べる範囲ですか？', 'in this shop はこの店の中、of these three はこの三つの中です。', '場所やグループの中は in、数が示された候補の中は of these three と言えます。', 'This is the cheapest of these three.', 'これはこの三つで一番安いです。'),
    w('fix-in', 'correction', '「町で一番新しい図書館です」。町を範囲として示す前置詞を直してください。', 'It’s the newest library in town.', '町で一番新しい図書館です。', '町という場所の中で比べるときは in town が自然です。', ['It’s the newest library of town.']),
    c('worst-form', 'cloze', '「今日が今週で一番ひどい日です」。bad の最上級を空欄に入れてください。', 'worst', 'bad は比較級 worse、最上級 worst に変わります。', 'Today is the worst day of the week.', '今日が今週で一番ひどい日です。', ['Today is the ___ day of the week.']),
    w('least-cost', 'translation', '「ここではこの部屋が一番安いです」。the least expensive を使って伝えてください。', 'This is the least expensive room here.', 'ここではこの部屋が一番安いです。', 'least expensive は、比べている中で値段が一番低いという意味です。'),
    c('question-with-superlative', 'situation', '三つの料理のうち、どれが一番辛いか聞きます。Which と the spiciest（最も辛い）を使ってください。', 'Which one is the spiciest?', 'どれかを尋ねる Which one に is the spiciest を続けます。', 'Which one is the spiciest?', 'どれが一番辛いですか？'),
  ]),
  t('a2-compare-group-scope', '全体、一つずつ、二つのどちらかを扱う', 28, ['a2-determiners', 'a2-one-ones'], [
    c('both-or-all', 'comparison', '二つの扉を指す both doors と、五つの扉を指す all the doors はどう違いますか？', 'both は二つとも、all は五つを含めた全部を指します。', '二つそろっていることを示す both と、数を問わず全体を示す all を使い分けます。', 'Both doors are open.', '二つの扉はどちらも開いています。'),
    c('either-of-two', 'example', '次の文では二つある席のどちらに座れますか？', 'どちらの席に座ってもかまいません。', 'either seat は二つの席のどちらでもよい、という意味です。', 'You can sit in either seat.', 'どちらの席に座ってもいいです。', ['You can sit in either seat.']),
    c('neither-of-two', 'example', '次の文で、サイズが合うシャツは何枚ですか？', '0枚です。', 'neither shirt は二枚のどちらも当てはまらないという意味です。', 'Neither shirt fits me.', 'どちらのシャツも私にはサイズが合いません。', ['Neither shirt fits me.']),
    w('every-agreement', 'correction', '「どの部屋にも窓があります」。every room に合う動詞に直してください。', 'Every room has a window.', 'どの部屋にも窓があります。', 'every のあとに単数形 room を置き、主語が単数なので has を使います。', ['Every room have a window.']),
  ]),
  t('a2-superlative-form-and-choice', '最上級を作り、候補の中から選ぶ', 8, ['a2-superlative-range', 'a2-compare-form-practice'], [
    c('happiest-y', 'structure', 'the happiest day の happiest は、happy の最後をどう変えた形ですか？', '最後の y を i に変えて -est を付けた形です。', 'happy の最上級は happiest です。最上級にすると、ここで比べている範囲で「一番幸せ」と伝えられます。', 'It was the happiest day of my life.', '人生で一番幸せな日でした。'),
    w('most-or-est', 'correction', '「これが一番簡単な方法です」。easy の最上級の作り方を直してください。', 'This is the easiest way.', 'これが一番簡単な方法です。', 'easy は easiest に変えます。-est を付けたら most は重ねません。', ['This is the most easiest way.']),
    c('biggest-spelling', 'example', 'big から biggest を作るとき、どの文字を重ねていますか？', '最後の g を重ねています。', '比較級 bigger と同じく、最上級 biggest でも g を二つ続けます。', 'This is the biggest box in the room.', 'これは部屋で一番大きな箱です。'),
    w('choose-most-comfortable', 'application', '「三つの椅子の中でどれが一番座りやすいですか？」。comfortable の最上級を使って尋ねてください。', 'Which is the most comfortable of the three chairs?', '三つのいすの中でどれが一番座りやすいですか？', 'comfortable の前に the most を置き、場所でなく三脚を比べることを of the three chairs で示します。'),
  ]),
]
