import { a2Card as c, a2Topic as t, a2Write as w } from './a2-builder'

export const a2PastTopics = [
  t('a2-past-time-anchors', '以前・先週・過ぎた年を示す', 8, ['a1-past', 'a1-time'], [
    c('ago', 'example', '次の文で、電話はいつありましたか？', '今から2日前です。', 'two days ago は今から2日さかのぼった時を表します。', 'She called two days ago.', '彼女は2日前に電話しました。', ['She called two days ago.']),
    c('last-or-ago', 'comparison', 'last Monday と two days ago は、何を基準に過去の時を示しますか？', 'last Monday は前の月曜日、two days ago は今から数えて2日前です。', 'last は直前に過ぎた曜日を、ago は今からさかのぼる長さを示します。', 'I saw Mia last Monday.', 'この前の月曜日にミアに会いました。'),
    w('put-ago-after', 'correction', '「私は3週間前に引っ越しました」。ago の位置を直してください。', 'I moved three weeks ago.', '私は3週間前に引っ越しました。', 'ago は期間を表す three weeks の後ろに置きます。', ['I moved ago three weeks.']),
    c('last-without-in', 'cloze', '「私たちは昨年働き始めました」。空欄に in、on、または何も入れない場合のどれを選びますか？', '何も入れません。', 'last year はそのまとまりだけで「昨年」を表します。', 'We started work last year.', '私たちは昨年働き始めました。', ['We started work ___ last year.']),
    w('year-with-in', 'translation', '「私は2020年にここに引っ越しました」。move を使って言ってください。', 'I moved here in 2020.', '私は2020年にここに引っ越しました。', '年を指定するときは in 2020 を使い、終わった出来事なので moved とします。'),
  ]),
  t('a2-past-verb-forms', '過去を表す語尾とよく使う不規則変化', 8, ['a1-past'], [
    c('past-negative-regular', 'structure', 'I stopped. の stop は、過去形でどのようにつづりが変わっていますか？', '最後の p が重なり、その後ろに -ed が付きます。', 'stop は p を重ねて stopped にします。plan は同じように n を重ねて planned になります。', 'I stopped at the red light.', '赤信号で止まりました。', ['I stopped at the red light.']),
    w('consonant-y', 'correction', '「リナは昨晩勉強しました」。study の過去形を直してください。', 'Lina studied last night.', 'リナは昨晩勉強しました。', 'study は子音を表す d と y で終わるので、y を i に変えて -ed を付けます。', ['Lina studyed last night.']),
    c('vowel-y', 'cloze', '「昨日テニスをしました」。play を過去形にして空欄に入れてください。', 'played', 'play の y の前には母音を表す a があるので、y を残して -ed を付けます。', 'I played tennis yesterday.', '昨日テニスをしました。', ['I ___ tennis yesterday.']),
    c('same-form', 'example', '次の文の put は過去形と現在形のどちらですか？　何を手がかりにしましたか？', '過去形です。last night が手がかりです。', 'put は過去形も put です。形が同じでも、last night で話している時が分かります。', 'I put my key on the desk last night.', '昨晩、鍵を机の上に置きました。', ['I put my key on the desk last night.']),
    w('did-carries-past', 'correction', '「昨日コーヒーを買いませんでした」。否定文の動詞を直してください。', 'I didn’t buy coffee yesterday.', '昨日コーヒーを買いませんでした。', 'didn’t が過去を示すので、bought を辞書に載る形の buy に戻します。', ['I didn’t bought coffee yesterday.']),
  ]),
  t('a2-past-be-or-did', '過去の状態と動作で質問の形を選ぶ', 9, ['a1-past-questions', 'a2-subject-questions'], [
    c('state-or-action', 'comparison', 'Was Leo at home? と Did Leo go home? のうち、家にいたかを尋ねるのはどちらですか？', 'Was Leo at home? です。', '前の文は be 動詞で居場所を尋ねます。後ろの文は go を使い、家に帰ったかを尋ねています。', 'Was Leo at home?', 'レオは家にいましたか？', ['Was Leo at home?', 'Did Leo go home?']),
    w('where-were', 'ordering', '「昨日どこにいましたか？」になるように並べ替えてください。', 'Where were you yesterday?', '昨日どこにいましたか？', '居場所を尋ねる Where のあとに、were、主語の you と続けます。', ['you / yesterday / Where / were']),
    c('no-we-didnt', 'situation', '友達と先週泳いだか聞かれました。泳がなかったことを Did を受ける短い答えで伝えてください。', 'No, we didn’t.', 'Did で尋ねられたとき、動詞を繰り返さず didn’t で否定できます。', 'Did you swim last week? No, we didn’t.', '先週泳ぎましたか？　いいえ、泳ぎませんでした。', ['Did you swim last week?']),
    w('did-or-was', 'correction', '「昨日の会議は長かったですか？」になるように直してください。', 'Was the meeting long yesterday?', '昨日の会議は長かったですか？', '会議がどんな様子だったかを聞くので、be 動詞の過去形 Was を先頭に置きます。', ['Did the meeting long yesterday?']),
    c('negative-state', 'cloze', '「店は開いていませんでした」。wasn’t と didn’t から選んでください。', 'wasn’t', 'この open は店が開いている状態を表す形容詞なので、be 動詞の否定形を使います。', 'The shop wasn’t open.', '店は開いていませんでした。', ['The shop ___ open.']),
  ]),
  t('a2-past-events-in-order', '終わった出来事を順に話す', 9, ['a1-past', 'a2-clauses'], [
    c('which-first', 'example', '次の文で、先にしたことは食事と買い物のどちらですか？', '先に食事をしました。', '過去形で話した出来事に then で次の出来事を続けると、起きた順が分かります。', 'We had lunch and then went shopping.', '昼食を食べて、それから買い物に行きました。', ['We had lunch and then went shopping.']),
    w('after-that', 'ordering', '先に手を洗い、次に夕食を食べたと伝えてください。2文目の始まりは After that です。', 'I washed my hands. After that, I ate dinner.', '手を洗いました。そのあと、夕食を食べました。', 'After that は直前に話した出来事のあとを指します。', ['I ate dinner. / I washed my hands. / After that']),
    c('before-position', 'comparison', 'Before I left, I turned off the lights. では、部屋を出たのと電気を消したのはどちらが先ですか？', '電気を消したのが先です。', 'before I left が「出る前」を指定します。文の最初に出る動作が時間の上で先とは限りません。', 'Before I left, I turned off the lights.', '出る前に電気を消しました。'),
    w('tell-in-sequence', 'application', '「家に帰って、それから夕食を作りました」と then を使って伝えてください。', 'I went home and then made dinner.', '家に帰って、それから夕食を作りました。', 'どちらも過去の出来事です。主語 I が共通なので、made の前で繰り返す必要はありません。'),
  ]),
  t('a2-past-progressive-overlap', '過去に同時に続いていたことを話す', 9, ['a2-past-progressive'], [
    c('while-two-actions', 'example', '次の文で、私が料理をしている間にミアは何をしていましたか？', '皿を洗っていました。', 'while は一方の動作が続いている間を示します。この例では料理と皿洗いが同時に進んでいます。', 'While I was cooking, Mia was washing the dishes.', '私が料理をしている間、ミアは皿を洗っていました。', ['While I was cooking, Mia was washing the dishes.']),
    c('whole-morning', 'example', '次の文では、いつ部屋を掃除していましたか？', '午前中ずっとです。', 'all morning が、掃除が続いた時間を示します。', 'We were cleaning the room all morning.', '午前中ずっと部屋を掃除していました。', ['We were cleaning the room all morning.']),
    w('not-listening', 'correction', '「そのとき彼らは聞いていませんでした」。過去進行形の be 動詞を直してください。', 'They weren’t listening then.', 'そのとき彼らは聞いていませんでした。', '複数の They に合わせて were を使い、否定では weren’t にします。', ['They wasn’t listening then.']),
    c('question-in-progress', 'situation', '昨晩8時に何をしていたか聞かれました。「お風呂に入っていました」と答えてください。', 'I was having a bath.', 'その時に続いていたことを、was と having の組み合わせで表します。', 'What were you doing at eight? I was having a bath.', '8時は何をしていましたか？　お風呂に入っていました。', ['What were you doing at eight?']),
  ]),
  t('a2-past-progressive-interruption', '続いていた動作と途中の出来事を区別する', 9, ['a2-past-progressive', 'a2-clauses'], [
    c('background-or-event', 'comparison', '次の文で、鍵を落とす前から続いていたのはどちらの動作ですか？', '家に向かって歩くことです。', 'was walking が続いていた動作、dropped がその途中で起きた出来事です。', 'I dropped my key while I was walking home.', '家まで歩いている途中で鍵を落としました。', ['I dropped my key while I was walking home.']),
    c('started-before', 'comparison', '次の2文のうち、客が来る時点ですでに夕食を作り始めていたのはどちらですか？', 'Mia was making dinner. とある1文目です。', 'was making は客が来た時の状況を示し、made はこの文脈では客が来たあとに取った行動を示します。', 'Mia was making dinner when the guests arrived.', '客が着いたとき、ミアは夕食を作っていました。', ['When the guests arrived, Mia was making dinner.', 'When the guests arrived, Mia made dinner.']),
    w('put-tenses-together', 'application', '「本を読んでいると、電話が鳴りました」。続いていた動作を過去進行形にして、when でつないでください。', 'I was reading a book when the phone rang.', '本を読んでいると、電話が鳴りました。', '読書は途中だったので was reading、電話が鳴ったのは一度の出来事なので rang にします。'),
    w('one-event-not-background', 'correction', '「勉強している途中で電気が一度消えました」。電気が消えた部分を過去形に直してください。', 'The lights went out while I was studying.', '勉強している途中で電気が消えました。', '一度起きた出来事として伝えるので、went out を使います。', ['The lights were going out while I was studying.']),
  ]),
  t('a2-past-habit-questions', '昔の習慣の有無を尋ねる', 10, ['a2-habit-past', 'a1-past-questions'], [
    c('ordinary-past-habit', 'example', '次の文では、泳いだのは一度だけですか。それとも繰り返していましたか？', '繰り返していました。', '過去形でも every Sunday を続けると、昔の習慣だと分かります。used to は今との違いを示したいときに使えます。', 'I swam every Sunday when I was a child.', '子どものころは毎週日曜日に泳ぎました。', ['I swam every Sunday when I was a child.']),
    w('ask-used-to', 'ordering', '「以前はここで働いていましたか？」になるように並べ替えてください。', 'Did you use to work here?', '以前はここで働いていましたか？', '質問では Did のあとに主語、use to と続けます。', ['work here / you / use to / Did']),
    w('negative-used-to', 'correction', '「以前はコーヒーを飲みませんでした」。didn’t の後ろの形を直してください。', 'I didn’t use to drink coffee.', '以前はコーヒーを飲みませんでした。', 'didn’t が過去なので、標準的な書き方では use to にします。', ['I didn’t used to drink coffee.']),
    c('then-and-today', 'situation', '以前は毎朝バスを使っていましたが、今は歩きます。以前の習慣を used to で述べてください。', 'I used to take the bus every morning.', '前に繰り返していた行動と今の違いは used to で示せます。', 'I used to take the bus every morning, but now I walk.', '以前は毎朝バスに乗っていましたが、今は歩きます。'),
  ]),
  t('a2-past-there-was', '過去にあった物や催しについて尋ねる', 8, ['a1-there', 'a1-past-be', 'a2-some-any'], [
    c('singular-or-plural', 'comparison', '次の文の was と were は、何に合わせて選んでいますか？', 'a shop は一つなので was、two shops は二つなので were です。', 'There is と There are を過去にするときも、後ろに出る物が単数か複数かに合わせます。', 'There were two shops here.', '以前ここには店が二つありました。', ['There was a shop here.', 'There were two shops here.']),
    w('past-existence-question', 'ordering', '「昨日は集まりがありましたか？」になるように並べ替えてください。', 'Was there a meeting yesterday?', '昨日は集まりがありましたか？', 'There was の質問では was を there の前に出します。', ['there / yesterday / Was / a meeting']),
    c('short-negative-there', 'situation', '空いていた席が一つでもあったか尋ねられました。短く「いいえ」と答えてください。', 'No, there weren’t.', 'Were there で尋ねられたときは、返答でも there と were の否定形を使えます。', 'Were there any free seats? No, there weren’t.', '空席はありましたか？　いいえ、ありませんでした。', ['Were there any free seats?']),
    w('uncountable-was', 'correction', '「水が少し残っていました」。量を表す water に合わせて動詞を直してください。', 'There was some water left.', '水が少し残っていました。', 'water はこの文で量を表す名詞なので、単数に合う was を使います。', ['There were some water left.']),
  ]),
  t('a2-past-followup-conversation', '過去について質問し、次の情報を聞く', 10, ['a2-past-be-or-did', 'a2-past-time-anchors'], [
    c('what-was-it-like', 'situation', '相手が昨日パーティーに行きました。日時よりも、どんなパーティーだったか知りたいときはどう尋ねますか？', 'What was it like?', 'What was it like? は、過去にあったものの様子や印象を尋ねます。', 'What was the party like?', 'パーティーはどんな感じでしたか？'),
    w('how-long-stayed', 'ordering', '「ホテルにどのくらい滞在しましたか？」になるように並べ替えてください。', 'How long did you stay at the hotel?', 'ホテルにどのくらい滞在しましたか？', '滞在の長さを尋ねる How long に、did、主語、動詞の元の形を続けます。', ['did / at the hotel / you / How long / stay']),
    c('for-a-measured-period', 'situation', 'どのくらい泊まったか聞かれました。「2泊しました」を for を使って答えてください。', 'I stayed for two nights.', 'two nights が、泊まり始めから終わりまでの長さを示します。', 'I stayed for two nights.', '2泊しました。', ['How long did you stay?']),
    w('from-to-in-past', 'translation', '「私は月曜日から金曜日まで家で働きました」。work、from、to を使ってください。', 'I worked at home from Monday to Friday.', '私は月曜日から金曜日まで家で働きました。', 'worked で過去の行動を示し、始まりと終わりを from と to で伝えます。'),
    c('happened-vs-was', 'comparison', 'What happened? と How was it? のうち、何が起きたかを尋ねているのはどちらですか？', 'What happened? です。', 'What が起きた出来事を指し、文の主語になっています。How was it? はその様子や感想を尋ねます。', 'What happened last night?', '昨晩、何が起きましたか？', ['What happened?', 'How was it?']),
  ]),
  t('a2-past-spoken-endings', '過去形の -ed の聞こえ方を確かめる', 10, ['a2-past-verb-forms'], [
    c('extra-syllable-after-t', 'example', 'waited の -ed を読むとき、wait の最後に音のまとまりが一つ増えますか？', 'はい。waited は2つのまとまりで聞こえます。', 'wait のように最後が /t/、need のように /d/ のとき、-ed は /ɪd/ と発音します。', 'I waited at the station.', '駅で待ちました。'),
    c('t-ending-after-p', 'example', 'helped の末尾の -ed は /t/ と /ɪd/ のどちらに聞こえますか？', '/t/ です。', 'help の末尾は /p/ です。この後ろの -ed は /t/ と発音するので、音のまとまりは増えません。', 'Mia helped me.', 'ミアが手伝ってくれました。'),
    c('voice-ending-after-vowel', 'example', 'played の末尾の -ed は /d/ と /ɪd/ のどちらですか？', '/d/ です。', 'play は母音で終わるので、-ed を /d/ と発音します。音のまとまりは増えません。', 'They played tennis.', '彼らはテニスをしました。'),
  ]),
]

export const a2FutureTopics = [
  t('a2-future-going-to-form', '計画を質問し、予定していないことを伝える', 11, ['a2-going-to'], [
    c('plan-question', 'structure', '次の質問は、すでに決めた何について尋ねていますか？', '明日することについて尋ねています。', 'What を最初に置き、are、主語、going to、する動作の順に続けます。', 'What are you going to do tomorrow?', '明日は何をする予定ですか？', ['What are you going to do tomorrow?']),
    w('arrange-yes-no', 'ordering', '「彼女は今日ピザを作るつもりですか？」になるように並べ替えてください。', 'Is she going to make pizza today?', '彼女は今日ピザを作るつもりですか？', '質問では、主語に合う Is を she の前に出します。', ['going to / today / she / make pizza / Is']),
    w('not-planned', 'translation', '「私たちは土曜は出かける予定はありません」。going to を使って言ってください。', 'We’re not going to go out on Saturday.', '私たちは土曜は出かける予定はありません。', '予定がないと伝える not は、are の後ろに置きます。'),
    w('remove-ing-after-to', 'correction', '「私は週末に母を訪ねるつもりです」。動詞 visit の形を直してください。', 'I’m going to visit my mother this weekend.', '週末に母を訪ねるつもりです。', '未来の計画を表す going to のあとには visit をそのまま置きます。', ['I’m going to visiting my mother this weekend.']),
    c('destination-versus-verb', 'comparison', 'I’m going to the shop. と I’m going to buy bread. のうち、行き先を言っているのはどちらですか？', 'I’m going to the shop. です。', 'the shop は行き先です。buy は動詞で、何をするつもりかを示しています。', 'I’m going to buy bread.', 'パンを買うつもりです。', ['I’m going to the shop.', 'I’m going to buy bread.']),
  ]),
  t('a2-future-will-commitment', 'will で約束やその場の対応を伝える', 12, ['a2-will'], [
    c('promise-marker', 'example', '次の文で、話し手はこれから何をすると相手に約束していますか？', '今晩メッセージを送ると約束しています。', 'will はその場で決めるときのほか、引き受けたことを約束するときにも使えます。', 'Don’t worry. I’ll text you tonight.', '心配しないで。今晩メッセージを送ります。', ['Don’t worry. I’ll text you tonight.']),
    w('negative-promise', 'translation', '「誰にも言いません」と約束してください。will の否定形を使います。', 'I won’t tell anyone.', '誰にも言いません。', 'これからしないと約束する場面では won’t を使えます。'),
    c('respond-to-no-milk', 'situation', '家に牛乳がないと今気づきました。「買ってきます」とその場で決めたことを will で伝えてください。', 'I’ll buy some milk.', 'その場で決めた行動を I’ll と動詞 buy で伝えます。', 'There’s no milk. I’ll buy some.', '牛乳がありません。買ってきます。'),
    c('short-answer-will', 'situation', '後で来るか聞かれました。will を使って短く「はい」と答えてください。', 'Yes, I will.', '短い答えでは will を残し、相手が言った come を繰り返さなくても伝わります。', 'Will you come later? Yes, I will.', 'あとで来ますか？　はい、行きます。', ['Will you come later?']),
    w('will-in-questions', 'ordering', '「サムは遅れますか？」になるように並べ替えてください。', 'Will Sam be late?', 'サムは遅れますか？', 'will を使う質問では Will を主語の前に置き、そのあとに be を続けます。', ['Sam / late / Will / be']),
  ]),
  t('a2-future-timetable', '運行や開始の時刻を伝える', 13, ['a2-arrangements', 'a1-time'], [
    c('read-schedule', 'example', '上映予定を伝える次の文では、映画は何時に始まりますか？', '今晩7時に始まります。', '上映予定のように決まっている時刻は、これからのことでも現在形で伝えられます。', 'The film starts at seven tonight.', '映画は今晩7時に始まります。', ['The film starts at seven tonight.']),
    w('time-question-timetable', 'ordering', '「次のバスは何時に出ますか？」になるように並べ替えてください。', 'What time does the next bus leave?', '次のバスは何時に出ますか？', '時刻表の時間を尋ねるので、現在形の疑問文で does と元の形の leave を使います。', ['leave / What time / the next bus / does']),
    c('not-open-until', 'example', '次の文で、9時より前に店は開いていますか？', 'いいえ。店が開くのは9時です。', 'doesn’t open until nine は9時までは開かない、つまり開く時刻が9時だと伝えています。', 'The shop doesn’t open until nine.', '店が開くのは9時です。', ['The shop doesn’t open until nine.']),
    w('arrives-with-s', 'correction', '「私たちの列車は5時に着きます」。現在形の動詞を直してください。', 'Our train arrives at five.', '私たちの列車は5時に着きます。', '主語は一つの列車なので、予定を表す現在形でも arrive に -s を付けます。', ['Our train arrive at five.']),
    w('arrival-and-departure', 'application', '「電車は10時に出て、11時に着きます」と時刻表を説明してください。', 'The train leaves at ten and arrives at eleven.', '電車は10時に出て、11時に着きます。', '主語の列車に合わせて leaves と arrives にします。arrives の前では主語を繰り返さなくても伝わります。'),
  ]),
  t('a2-future-meeting-questions', '決まった予定を尋ねて調整する', 13, ['a2-arrangements'], [
    c('are-you-working', 'example', '次の文は今している仕事と、未来の予定のどちらを尋ねていますか？', '明日仕事をする予定かを尋ねています。', 'tomorrow があるので、現在進行形はこれからの予定を表しています。', 'Are you working tomorrow?', '明日は仕事ですか？', ['Are you working tomorrow?']),
    w('when-are-we-leaving', 'ordering', '「私たちは明日何時に出発しますか？」と、決まった予定を尋ねる文に並べ替えてください。', 'What time are we leaving tomorrow?', '私たちは明日何時に出発しますか？', '時間を尋ねる What time のあとに are、we、leaving を続けます。', ['leaving / are / What time / tomorrow / we']),
    c('no-not-arranged', 'situation', '金曜日にアナに会う予定か聞かれました。短く「いいえ」と答えてください。', 'No, I’m not.', 'Are you で尋ねられ、自分の予定について否定するときは No, I’m not. で答えられます。', 'Are you meeting Ana on Friday? No, I’m not.', '金曜日にアナと会う予定ですか？　いいえ、会う予定はありません。', ['Are you meeting Ana on Friday?']),
    w('not-coming', 'translation', '「リナは今晩来ない予定です」。現在進行形の否定で言ってください。', 'Lina isn’t coming tonight.', 'リナは今晩来ません。', '今晩の予定なので、isn’t と coming を組み合わせます。'),
    w('future-and-present-now', 'correction', '「6時にレオと会う予定です」。前もって決まった予定として現在進行形に直してください。', 'I’m meeting Leo at six.', '6時にレオと会う予定です。', '会う時間が決まった予定は am meeting で表せます。', ['I meet Leo at six.']),
  ]),
  t('a2-future-prediction-clues', '予測の根拠と確かさを言い分ける', 13, ['a2-will', 'a2-adverbs'], [
    c('from-evidence', 'situation', '積んだ箱が今にも落ちそうです。目の前の様子に合うのはどちらですか？', 'The boxes are going to fall. が自然です。', '目の前の箱の様子から、これから起こりそうなことを予測しています。', 'The boxes are going to fall.', '箱が落ちそうです。', ['The boxes will fall.', 'The boxes are going to fall.']),
    c('probably', 'example', 'He’ll probably be late. は、遅れることを確実だと言っていますか？', 'おそらく遅れると言っています。', 'probably を添えると、確かではないもののそうなると思うことを伝えられます。', 'He’ll probably be late.', '彼はたぶん遅れます。', ['He’ll probably be late.']),
    w('place-probably', 'ordering', '「明日はたぶん晴れます」になるように並べ替えてください。', 'It’ll probably be sunny tomorrow.', '明日はたぶん晴れます。', 'この文では probably を will の短い形 ’ll と be の間に置きます。', ['sunny / probably / be / It’ll / tomorrow']),
    c('opinion-prediction', 'situation', '試合前に今の見通しを話します。「勝つと思います」と think と will を使って言ってください。', 'I think we’ll win.', 'think で自分の見通しを述べ、we’ll win で未来を予測します。', 'I think we’ll win.', '私たちは勝つと思います。'),
    w('will-not-prediction', 'translation', '「バスはたぶん時間どおりには来ません」。probably と won’t を使って予測してください。', 'The bus probably won’t come on time.', 'バスはたぶん時間どおりには来ません。', 'この否定文では probably を won’t の前に置くと自然です。'),
  ]),
  t('a2-future-time-distance', '何分後に起きるかと締め切りを伝える', 14, ['a2-will', 'a2-past-time-anchors', 'a1-time'], [
    c('in-or-ago', 'comparison', 'in ten minutes と ten minutes ago のどちらが今から10分後ですか？', 'in ten minutes です。', 'この in は今から先、ago は今より前を示します。どちらも ten minutes の長さを基準にします。', 'I’ll call you in ten minutes.', '10分後に電話します。'),
    c('by-or-at', 'comparison', 'I’ll be back by six. と I’ll be back at six. のうち、6時より前に戻ることもあるのはどちらですか？', 'I’ll be back by six. です。', 'by six は6時を期限とし、at six は戻る時刻として6時を指定します。', 'I’ll be back by six.', '6時までには戻ります。', ['I’ll be back by six.', 'I’ll be back at six.']),
    w('future-how-soon', 'ordering', '「あとどれくらいで出発しますか？」になるように並べ替えてください。', 'How soon will we leave?', 'あとどれくらいで出発しますか？', 'How soon は、これから起こることまでの時間を尋ねます。', ['will / we / How soon / leave']),
    w('five-minute-reply', 'translation', '「5分後に戻ります」。今から5分という意味で言ってください。', 'I’ll be back in five minutes.', '5分後に戻ります。', '先の時点までの長さを in five minutes で示します。'),
  ]),
  t('a2-future-calendar-time', '来週の曜日や予定の時刻を添える', 14, ['a2-arrangements', 'a1-time'], [
    c('this-saturday', 'example', '今日は水曜日です。次の文では、今週と来週のどちらの土曜日に会う予定ですか？', '今週の土曜日です。', '水曜日にこれからの予定を話すとき、this Saturday はふつう直後の土曜日を指します。', 'We’re meeting this Saturday.', '私たちは今度の土曜日に会います。', ['We’re meeting this Saturday.']),
    c('next-month-without-preposition', 'cloze', '「来月ここに引っ越すつもりです」。next month の前に in、on、何も入れない、のどれを選びますか？', '何も入れません。', 'next month はそれだけで次の月を表します。', 'I’m going to move here next month.', '来月ここに引っ越すつもりです。', ['I’m going to move here ___ next month.']),
    w('tuesday-morning', 'translation', '「火曜の朝に会う予定です」。現在進行形と、曜日を表す on を使ってください。', 'We’re meeting on Tuesday morning.', '私たちは火曜の朝に会う予定です。', '朝を言うときでも、曜日を特定して Tuesday morning と言うなら on を使えます。'),
    w('schedule-position', 'ordering', '「私たちの授業は火曜の3時に始まります」。曜日を文の最後に置いてください。', 'Our class starts at three on Tuesday.', '私たちの授業は火曜の3時に始まります。', 'at three で時刻を言い、そのあとに on Tuesday で曜日を示します。', ['on Tuesday / Our class / at three / starts']),
  ]),
  t('a2-future-following-plan', '予定を決める場面と予定が変わる場面', 15, ['a2-future-meeting-questions', 'a2-future-will-commitment', 'a2-future-going-to-form'], [
    c('planned-or-just-decided', 'comparison', '朝から電車で行こうと考えていました。その計画を今伝えるのに合うのはどちらですか？', 'I’m going to take the train. が自然です。', 'going to を使うと、すでに決めていた意図を伝えやすくなります。I’ll take the train. はその場で決める言い方にも使えます。', 'I’m going to take the train.', '電車で行くつもりです。', ['I’ll take the train.', 'I’m going to take the train.']),
    c('appointment-agreed', 'situation', '明日3時に会う約束をしました。決まった約束を伝える現在進行形を選んでください。', 'We’re meeting at three tomorrow. です。', 'この現在進行形は、時刻が決まった約束を伝えるのに適しています。going to も決めた予定に使えます。', 'We’re meeting at three tomorrow.', '私たちは明日3時に会う予定です。', ['We’re going to meet at three tomorrow.', 'We’re meeting at three tomorrow.']),
    w('future-decided-now', 'translation', '会議の部屋が空いていません。「別の部屋を探します」と、その場での引き受けを will で伝えてください。', 'I’ll look for another room.', '別の部屋を探します。', '今の状況を見てすることを決めたので、I’ll で引き受けることを伝えます。'),
    c('not-intending-to-promise', 'comparison', 'I’m not going to drive. と I won’t drive, I promise. で、誰かにしないと約束しているのはどちらですか？', 'I won’t drive, I promise. です。', 'この文の won’t は約束の内容です。前の文の not going to は今の意向として伝えています。', 'I won’t drive, I promise.', '運転しないと約束します。', ['I’m not going to drive.', 'I won’t drive, I promise.']),
    w('reconfirm-place-and-time', 'application', '「明日は駅で9時に会いますよね？」。確認する疑問文を現在進行形で言ってください。', 'Are we meeting at the station at nine tomorrow?', '明日は駅で9時に会いますよね？', '決まっている予定を確認する文なので、Are we meeting から始め、場所と時刻を続けます。'),
  ]),
]
