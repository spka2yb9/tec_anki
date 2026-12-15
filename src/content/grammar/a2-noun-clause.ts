import { a2Card as c, a2Topic as t, a2Write as w } from './a2-builder'

export const a2NounTopics = [
  t('a2-noun-articles-context', '会話でどの物を指すか冠詞で伝える', 2, ['a2-articles-general'], [
    c('new-or-known', 'example', '2文目の the key は、新しく登場した鍵と前に話した鍵のどちらですか？', '最初の文で話した鍵です。', '初めて出す物は a、すでにどれか分かる物は the を使えます。', 'I found a key. The key was under the chair.', '鍵を一つ見つけました。その鍵はいすの下にありました。', ['I found a key. The key was under the chair.']),
    c('known-from-place', 'situation', '明かりをつけてほしい部屋に二人でいます。a light と the light のどちらが自然ですか？', 'どの照明か二人に分かる場面では the light です。', 'この場面では前に話していなくても、どの照明を指すか共有されています。', 'Can you turn on the light?', '電気をつけてくれますか？'),
    w('article-or-my', 'correction', '「私は携帯電話を見つけました」。私の携帯電話と伝えるため、phone の前を直してください。', 'I found my phone.', '私は自分の携帯電話を見つけました。', 'my が誰の物かを示しているので、同じ名詞に the を重ねません。', ['I found the my phone.']),
    c('no-article-meal', 'example', '次の文では、昼食という日常の食事と、どれか特定の昼食のどちらですか？', '日常の食事としての昼食です。', 'have lunch はふつう冠詞なしで「昼食を食べる」という意味です。', 'We have lunch at twelve.', '私たちは12時に昼食を食べます。', ['We have lunch at twelve.']),
    w('general-sports', 'translation', '「私たちは日曜日にサッカーをします」。サッカーは football と言ってください。', 'We play football on Sundays.', '私たちは日曜日にサッカーをします。', 'play football では、スポーツ名 football に冠詞を付けません。'),
  ]),
  t('a2-noun-units-and-pairs', '袋・一足・一杯で必要な量を伝える', 2, ['a2-countability'], [
    c('unit-or-substance', 'comparison', 'a bag of rice の bag と rice は、どちらを一つと数えていますか？', 'bag を一つと数えます。', 'rice は量として扱い、袋を単位にして売買するときには bag を数えます。', 'I bought a bag of rice.', '米を1袋買いました。'),
    w('two-pairs', 'translation', '「靴下を2足買いました」。pair と socks を使ってください。', 'I bought two pairs of socks.', '靴下を2足買いました。', '二つ組が2組なので、two pairs としてから of socks を続けます。'),
    c('cups-of-tea', 'cloze', '「紅茶を3杯」。tea の量を cup を使って表してください。', 'three cups of tea', '紅茶はカップを単位にして数えます。3杯なので three cups に of tea を続けます。', 'Could we have three cups of tea?', '紅茶を3杯いただけますか？', ['___, please.']),
    w('advice-is-uncountable', 'correction', '「よい助言を一つもらいました」。advice を piece を使って数える形にしてください。', 'I got a good piece of advice.', 'よい助言を一つもらいました。', 'advice は通常そのまま数えず、一件を言うなら a piece of advice を使えます。', ['I got a good advice.']),
  ]),
  t('a2-noun-other-choices', 'another と the other で追加や残りを表す', 5, ['a2-one-ones'], [
    c('another-one', 'example', '次の文では、席の交換と追加の席のどちらを頼んでいますか？', 'この場面では追加のいすを頼んでいます。', 'ここでは We need another chair. と言う前からいすがあり、another が「もう一つ」を表します。', 'We have two chairs. We need another chair.', 'いすは2脚あります。もう1脚必要です。', ['We have two chairs. We need another chair.']),
    c('the-other-pair', 'comparison', '次の文の the other bag は、いくつもある中の別の一つですか。それとも二つのうち残りの一つですか？', '二つのうち残りの一つです。', '二つあると分かっている物のうち、一つを示したあとで the other を使うと残りが決まります。', 'One bag is blue. The other bag is red.', '片方のかばんは青、もう片方は赤です。', ['I have two bags. One bag is blue. The other bag is red.']),
    w('other-colours', 'correction', '「ほかの色はありますか？」。colours の前の others を直してください。', 'Do you have any other colours?', 'ほかの色はありますか？', '名詞 colours の前に置くときは other のままです。', ['Do you have any others colours?']),
    w('another-slice', 'translation', '「ケーキをもう一切れもらえますか？」。another と slice を使ってください。', 'Can I have another slice of cake?', 'ケーキをもう一切れもらえますか？', 'すでにあるものに一つ分加えるので another slice と言います。'),
  ]),
  t('a2-noun-adjective-and-adverb', '形容詞と副詞が説明するものを見分ける', 7, ['a2-adverbs', 'a1-adjectives', 'a1-syntax-sv-svc'], [
    c('good-or-well', 'comparison', 'She’s a good cook. と She cooks well. のうち、cook という人を説明するのはどちらですか？', 'She’s a good cook. です。', 'good は名詞の cook を説明します。well は cooks という動作の仕方を説明します。', 'She cooks well.', '彼女は料理が上手です。', ['She’s a good cook.', 'She cooks well.']),
    c('tastes-good', 'cloze', '「このスープはおいしいです」。good と well のどちらが自然ですか？', 'good', 'この tastes は「〜の味がする」という意味です。後ろの good はスープがどんな味かを説明する補語なので、副詞の well ではなく形容詞を使います。', 'This soup tastes good.', 'このスープはおいしいです。', ['This soup tastes ___.']),
    w('hard-without-ly', 'correction', '「彼女はよく働きます」。努力して働くという意味になるように直してください。', 'She works hard.', '彼女はよく働きます。', 'hard には「一生懸命に」という副詞の使い方があります。hardly は「ほとんど〜ない」という別の意味です。', ['She works hardly.']),
    w('manner-position', 'ordering', '「レオはドアを静かに閉めました」。静かに、を目的語の後ろに置くように並べ替えてください。', 'Leo closed the door quietly.', 'レオはドアを静かに閉めました。', 'この文では、動作の仕方を示す quietly を目的語 the door の後ろに置けます。', ['the door / quietly / Leo / closed']),
    c('frequency-with-be', 'example', '次の文で、usually が be 動詞の前と後ろのどちらにありますか？', 'be 動詞 is の後ろです。', 'usually は一般動詞の前に来ることが多く、be 動詞の文では be 動詞の後ろに置くのがふつうです。', 'Lina is usually early.', 'リナはたいてい早めに来ます。', ['Lina is usually early.']),
  ]),
  t('a2-noun-place-path', '道順で通る経路を前置詞で示す', 8, ['a1-place', 'a1-imperative'], [
    c('across-the-road', 'example', '次の案内では、道を横切りますか。それとも道に沿って進みますか？', '道を横切ります。', 'across は、道などの一方の側から反対側に移る向きを示します。', 'Walk across the road.', '道を渡ってください。', ['Walk across the road.']),
    c('through-or-past', 'comparison', 'Walk through the park. と Walk past the park. のうち、公園の中を通るのはどちらですか？', 'Walk through the park. です。', 'through は内部を通り、past はそばを通り過ぎることを表します。', 'Walk past the park.', '公園の前を通り過ぎてください。', ['Walk through the park.', 'Walk past the park.']),
    w('along-the-river', 'translation', '「川に沿って歩いてください」。along を使ってください。', 'Walk along the river.', '川に沿って歩いてください。', 'along は川や道の長さに沿って進む動きを示します。'),
    w('from-to-route', 'ordering', '「駅からホテルまで歩きました」になるように並べ替えてください。', 'I walked from the station to the hotel.', '駅からホテルまで歩きました。', '出発した場所に from、向かった場所に to を付けます。', ['the hotel / I walked / to / from / the station']),
    c('by-transport-or-location', 'comparison', '電話で「今バスに乗っています」と伝えます。I’m by bus now. と I’m on the bus now. のどちらが合いますか？', 'I’m on the bus now. です。', 'on the bus は今バスの中にいることを表します。by bus は I go to work by bus. のように「バスで」という移動手段を示し、by の後ろに a や the を付けません。', 'I’m on the bus now.', '今バスに乗っています。', ['I’m by bus now.', 'I’m on the bus now.']),
  ]),
  t('a2-noun-duration-and-deadline', 'いつまで続くかと提出の期限を示す', 9, ['a2-past-time-anchors', 'a1-time'], [
    c('until-closing', 'example', '次のお知らせで、お店は6時まで開き続けますか。それとも6時に開きますか？', '6時まで開き続けます。', 'until six は、それまで同じ状態が続くことを表します。', 'The shop is open until six.', 'お店は6時まで開いています。', ['The shop is open until six.']),
    c('by-or-until-deadline', 'comparison', 'Finish by Friday. と Stay until Friday. のうち、金曜日が締め切りなのはどちらですか？', 'Finish by Friday. です。', 'by は終える期限を示し、until はその時まで状態や動作が続くことを示します。', 'Finish by Friday.', '金曜日までに終えてください。', ['Finish by Friday.', 'Stay until Friday.']),
    c('during-or-for', 'cloze', '「授業中にお腹がすきました」。during と for のどちらを使いますか？', 'during', 'during the lesson は授業の間に何が起こったかを表し、その出来事が続いた長さを述べる形ではありません。', 'I got hungry during the lesson.', '授業中にお腹がすきました。', ['I got hungry ___ the lesson.']),
    w('until-the-morning', 'translation', '「私たちは朝まで待ちました」。until を使ってください。', 'We waited until morning.', '私たちは朝まで待ちました。', '待つ状態が続いた終わりを until morning で示します。'),
    w('from-nine-to-five', 'ordering', '「私は9時から5時まで働きます」になるように並べ替えてください。', 'I work from nine to five.', '私は9時から5時まで働きます。', '始まりを from nine、終わりを to five で表します。', ['from nine / five / I work / to']),
  ]),
  t('a2-noun-possessive-context', '一人の持ち物と複数人の持ち物を見分ける', 5, ['a1-possessives', 'a1-nouns'], [
    c('s-then-apostrophe', 'comparison', '次の二つの表現のうち、何人かの学生が使う部屋を指すのはどちらですか？', 'the students’ room です。the student’s room は一人の学生の部屋です。', 'students のように複数形が -s で終わるときは、s のあとにアポストロフィを付けて所有を表します。', 'This is the students’ room.', 'これは学生たちの部屋です。', ['the student’s room', 'the students’ room']),
    c('children-possessive', 'cloze', '「子どもたちの本」。複数形 children の後ろに所有を表すどの記号と文字を付けますか？', '’s', 'children は複数形ですが -s では終わらないので、’s を付けます。', 'These are the children’s books.', 'これは子どもたちの本です。', ['These are the children___ books.']),
    w('joint-owner', 'correction', 'ミアとレオが共同で使う自転車が一台あります。最後の名前だけに ’s を付けて直してください。', 'It’s Mia and Leo’s bike.', 'ミアとレオの自転車です。', '二人で一台を持つことは、二人をまとめて、最後にだけ ’s を付けて示せます。', ['It’s Mia’s and Leo’s bike.']),
    w('avoid-repeat-possessive', 'translation', '「私の傘は黒いです。あなたの傘は青いです」。2文目では umbrella を繰り返さずに言ってください。', 'My umbrella is black. Yours is blue.', '私の傘は黒いです。あなたの傘は青いです。', 'yours は your umbrella に当たり、後ろに umbrella を置く必要はありません。'),
  ]),
  t('a2-noun-noun-compounds', '名詞を重ねて物の種類を説明する', 6, ['a1-nouns', 'a1-adjectives', 'a2-countability'], [
    c('main-noun', 'concept', 'a coffee cup は「コーヒーの種類」と「カップの種類」のどちらですか？', 'カップの種類です。', '最後の cup が何であるかを示し、前の coffee が何のためのカップかを説明します。', 'This is a coffee cup.', 'これはコーヒーカップです。'),
    c('plural-main-noun', 'cloze', '「バスの停留所が二つあります」。two bus stop と two bus stops のどちらですか？', 'two bus stops', '二つあるのは停留所なので、最後の stop を複数形にします。', 'There are two bus stops near here.', 'この近くにバス停が二つあります。', ['There are ___ near here.']),
    c('container-versus-amount', 'comparison', 'a coffee cup と a cup of coffee のうち、コーヒーが一杯あると伝えるのはどちらですか？', 'a cup of coffee です。', 'coffee cup は容器の種類です。a cup of coffee は、容器を単位にしてコーヒーの量を表します。', 'I’d like a cup of coffee.', 'コーヒーを一杯お願いします。'),
    w('identify-route-map', 'translation', '「駅で路線図を見ました」。train map を使って言ってください。', 'I saw a train map at the station.', '駅で鉄道の路線図を見ました。', '何を見たかを表す map の前に train を置くと、鉄道の路線図だと分かります。'),
  ]),
]

export const a2ClauseTopics = [
  t('a2-passive-present-how', '現在の受動態で作り方や利用を伝える', 25, ['a2-passive', 'a1-third-person'], [
    c('be-agreement', 'comparison', '次の文では、なぜ is made と are made を使い分けていますか？', 'this cheese は単数として扱い、these bags は複数だからです。', '受動態でも be 動詞は主語に合わせます。過去分詞 made の形はどちらも同じです。', 'These bags are made in Japan.', 'これらのかばんは日本で作られています。', ['This cheese is made in Japan.', 'These bags are made in Japan.']),
    w('present-passive-question', 'ordering', '「これらの机はどこで作られていますか？」になるように並べ替えてください。', 'Where are these desks made?', 'これらの机はどこで作られていますか？', 'Where のあとに、複数に合う are、主語、過去分詞の順で置きます。', ['these desks / made / Where / are']),
    w('present-passive-negative', 'correction', '「この部屋は月曜には使われません」。現在の受動態になるように直してください。', 'This room isn’t used on Mondays.', 'この部屋は月曜には使われません。', '部屋について、使われないことを伝えます。isn’t に過去分詞 used を続けます。', ['This room doesn’t used on Mondays.']),
    c('who-did-not-important', 'situation', '買い手が、この茶はどこで作られているか尋ねました。話題の茶を主語にして「日本で作られています」と答えてください。', 'It’s made in Japan.', '作った人を特定しなくても、受動態で産地を伝えられます。', 'It’s made in Japan.', '日本で作られています。'),
    c('from-material', 'example', '次の文で、家具が何から作られていると伝えていますか？', '木から作られています。', 'made of wood は材質を示しています。作った人を言う by とは役割が違います。', 'This table is made of wood.', 'このテーブルは木で作られています。', ['This table is made of wood.']),
  ]),
  t('a2-passive-past-focus', '何を話題にするかで受動態を選ぶ', 26, ['a2-passive-present-how'], [
    c('known-thing-unknown-person', 'comparison', '次の2文のうち、割られた窓を主語にしているのはどちらですか？', 'The window was broken last night. です。', '窓に何が起きたかを話題にするときは、窓を主語にした受動態が使えます。', 'The window was broken last night.', '昨晩、窓が割られました。', ['Someone broke the window last night.', 'The window was broken last night.']),
    c('by-vs-in', 'comparison', '次の文の by Leo と in April は、作った人と時期のどちらを示していますか？', 'by Leo は作った人、in April は時期です。', '受動態で動作をした人を添えるときは by を使います。', 'The chair was made by Leo in April.', 'そのいすは4月にレオが作りました。', ['The chair was made by Leo in April.']),
    w('past-be-agreement', 'correction', '「この二つの窓は昨日掃除されました」。複数の主語に合う be 動詞に直してください。', 'These two windows were cleaned yesterday.', 'この二つの窓は昨日掃除されました。', '窓が二つなので、過去の受動態では were と過去分詞 cleaned を使います。', ['These two windows was cleaned yesterday.']),
    w('past-passive-question', 'translation', '「この写真はいつ撮られましたか？」。When と take を使い、写真を主語にしてください。', 'When was this photo taken?', 'この写真はいつ撮られましたか？', 'When の次に was を置き、主語 this photo と過去分詞 taken を続けます。'),
  ]),
  t('a2-relative-clauses-scope', '関係詞で必要な情報を後ろから足す', 27, ['a2-relative'], [
    c('point-to-the-right-one', 'example', '次の文で、ほかの自転車と区別するための説明はどの部分ですか？', 'that has a red seat です。', 'どの自転車かを特定する説明を、bike のすぐ後ろに置きます。', 'I want the bike that has a red seat.', '赤いサドルの付いた自転車が欲しいです。', ['I want the bike that has a red seat.']),
    w('remove-repeated-subject', 'correction', '「駅の近くに住んでいる友達がいます」。住んでいる人を二度言っている部分を直してください。', 'I have a friend who lives near the station.', '駅の近くに住んでいる友達がいます。', 'who が lives の主語なので、後ろに she をもう一度置きません。', ['I have a friend who she lives near the station.']),
    c('not-omit-subject', 'example', 'どのバスかを示す次の文から that を外せますか？', 'この文では外せません。', 'that は goes の主語です。外すと、どのバスかを説明する部分の主語がなくなります。', 'I take the bus that goes to the station.', '駅に行くバスに乗ります。', ['I take the bus that goes to the station.']),
    w('combine-about-baker', 'application', '仕事の話をしています。「私には夜に働く友達がいます」。friend の直後から who で説明してください。', 'I have a friend who works at night.', '私には夜に働く友達がいます。', '友達がどんな人かを説明する who works at night を、a friend の直後に置きます。'),
    c('agreement-in-relative', 'cloze', '「私はここで働く人たちを知っています」。work と works から選んでください。', 'work', 'who は複数を表す people を指すので、それに合わせた work を使います。', 'I know people who work here.', 'ここで働く人たちを知っています。', ['I know people who ___ here.']),
  ]),
  t('a2-conditional-everyday', 'if で起きそうなことへの対応を決める', 22, ['a2-first-conditional', 'a1-imperative'], [
    c('result-condition-identify', 'example', '次の文で「早く帰ったら」と「電話します」のうち、起きるか分からない条件はどちらですか？', '早く帰ったら、です。', 'if のあとに条件を示す部分を置き、その条件が満たされたときにどうするかを別に言います。', 'If I get home early, I’ll call you.', '早く帰ったら電話します。', ['If I get home early, I’ll call you.']),
    w('negative-if', 'translation', '「雨が降らなかったら、歩きます」。If と will を使ってください。', 'If it doesn’t rain, we’ll walk.', '雨が降らなかったら、私たちは歩きます。', '条件の否定は現在形の doesn’t rain で表し、結果に we’ll walk を置きます。'),
    w('move-if-to-last', 'ordering', '「晴れたら海に行きます」。結果の部分から始めるように並べ替えてください。', 'We’ll go to the beach if it’s sunny.', '晴れたら、私たちは海に行きます。', '結果を前に置く文では、後ろの if の前に通常コンマを置きません。', ['if / it’s sunny / We’ll go to the beach']),
    c('if-instruction', 'situation', '迷った人に「道が分からなければ私に電話してください」と伝えます。条件を言ったあと、相手に何と頼みますか？', 'call me', '条件に続く部分を命令文にすると、その場合にしてほしいことを指示できます。', 'If you get lost, call me.', '道に迷ったら、私に電話してください。', ['If you get lost, ___.']),
    w('if-not-assumption', 'correction', '「ミアが来なければ私たちは始めます」。条件を現在形に直してください。', 'If Mia doesn’t come, we’ll start.', 'ミアが来なければ、私たちは始めます。', 'ここでは条件を表す if のあとに Mia doesn’t come を置き、結果に we’ll start を置きます。', ['If Mia won’t come, we’ll start.']),
  ]),
  t('a2-conditional-pattern-or-prediction', 'いつもの結果と今回の見通しを区別する', 22, ['a2-zero-conditional', 'a2-first-conditional'], [
    c('general-cause', 'example', '次の文では、今回だけの出来事と何度でも当てはまることのどちらを話していますか？', '何度でも当てはまることです。', '条件も結果も現在形で、いつでも同じように起きる現象を伝えています。', 'If water gets very cold, it freezes.', '水はとても冷えると凍ります。', ['If water gets very cold, it freezes.']),
    c('annual-or-one-occasion', 'comparison', '次の2文で、タクシーに乗ることをいつもの対応として話しているのはどちらですか？', 'If the bus is late, I take a taxi. です。', '条件は同じです。ここでは、結果を現在形の take にするといつもの対応を、will take にするとこれからの対応を伝えます。', 'If the bus is late, I take a taxi.', 'バスが遅れると、いつもタクシーに乗ります。', ['If the bus is late, I take a taxi.', 'If the bus is late, I’ll take a taxi.']),
    w('switch-to-customary', 'application', '「疲れるといつも早く寝ます」と習慣を伝える文に直してください。', 'If I’m tired, I go to bed early.', '疲れるといつも早く寝ます。', '結果を表す部分を現在形に変えると、決まった習慣を伝えられます。', ['If I’m tired tonight, I’ll go to bed early.']),
    c('can-in-result', 'example', '次の文で、条件を満たしたときに何ができますか？', '外で昼食を取れます。', '結果を伝える部分には will だけでなく can も使えます。ここでは晴れればできることを示しています。', 'If it’s sunny, we can eat lunch outside.', '晴れたら外で昼食を取れます。', ['If it’s sunny, we can eat lunch outside.']),
  ]),
  t('a2-linking-ideas-practice', '理由・結果・意外な事情を文でつなぐ', 9, ['a2-clauses'], [
    c('because-reasons', 'example', '次の文で、バスに乗った理由はどの部分ですか？', 'because I was tired の部分です。', 'because に続く主語と動詞で、前の行動の理由を説明します。', 'I took the bus because I was tired.', '疲れていたのでバスに乗りました。', ['I took the bus because I was tired.']),
    w('so-then-result', 'ordering', '「遅くなったのでタクシーに乗りました」。理由から話し始めるように並べ替えてください。', 'It was late, so we took a taxi.', '遅くなったのでタクシーに乗りました。', '先に理由を述べ、so のあとに取った行動を続けます。', ['so / we took a taxi / It was late']),
    c('despite-expectation', 'example', '次の文では、店が混んでいたのに話し手は何をしましたか？', '店に入りました。', 'although は「〜だけれど」で、普通なら入らなそうな事情を示しています。', 'Although the shop was busy, I went in.', '店は混んでいましたが、私は中に入りました。', ['Although the shop was busy, I went in.']),
    w('although-not-but', 'correction', '「寒かったけれど、出かけました」。Although は残し、接続詞を一つ減らしてください。', 'Although it was cold, we went out.', '寒かったけれど、私たちは出かけました。', 'Although がすでに「けれど」とつないでいるので、この文で but は重ねません。', ['Although it was cold, but we went out.']),
    w('because-and-so', 'application', '「電車が遅れたので、私たちは歩きました」。理由のほうを先に言う形で so を使ってください。', 'The train was late, so we walked.', '電車が遅れたので、私たちは歩きました。', '電車の遅れが理由です。結果の we walked を so の後ろに続けます。'),
  ]),
  t('a2-clauses-before-after-time', 'before・after・until で出来事の時を示す', 10, ['a2-clauses', 'a2-noun-duration-and-deadline'], [
    c('after-one-event', 'example', '次の文で、食事と散歩はどちらを先にしましたか？', '食事を先にしました。', 'after に主語と動詞を続けると、どの出来事のあとかを示せます。', 'After we ate, we went for a walk.', '食事のあと、私たちは散歩に出ました。', ['After we ate, we went for a walk.']),
    w('before-time-clause', 'ordering', '「電車が出る前に、切符を買いました」。Before で時の部分を先にして並べ替えてください。', 'Before the train left, I bought a ticket.', '電車が出る前に、切符を買いました。', 'before the train left が「いつ」を指定します。先に置くならコンマで主な文と区切れます。', ['I bought a ticket / Before / the train left']),
    c('point-until-event', 'cloze', '「レオが着くまで待ちました」。before と until から選んでください。', 'until', '待った時間がレオの到着まで続いたからです。', 'I waited until Leo arrived.', 'レオが着くまで待ちました。', ['I waited ___ Leo arrived.']),
    w('after-time-or-clause', 'application', '「会議が終わったあとで電話しました」。after に名詞だけでなく the meeting ended を続けて言ってください。', 'I called after the meeting ended.', '会議が終わったあとで電話しました。', 'after のあとに主語 the meeting と動詞 ended を置くと、どの出来事のあとかを明示できます。'),
  ]),
  t('a2-clause-that-basic-reports', 'that で言った内容や分かっている内容を示す', 20, ['a2-content-that', 'a2-verb-say-and-tell'], [
    c('what-was-said', 'example', '次の文で、リナが言った内容はどの部分ですか？', 'the bus is late です。', 'say のあとに that を置いて、発言の内容を主語と動詞のまとまりで続けられます。', 'Lina says that the bus is late.', 'リナはバスが遅れていると言っています。', ['Lina says that the bus is late.']),
    c('that-subject-retained', 'comparison', '次の2文で、伝える内容に違いはありますか？', '違いはありません。どちらも「窓が開いているのは知っています」です。', 'know の後ろの that は省けます。省いても、the window is open が know の内容であることは変わりません。', 'I know the window is open.', '窓が開いているのは知っています。', ['I know that the window is open.', 'I know the window is open.']),
    w('say-clause-order', 'ordering', '「ミアは忙しいと言っています」。that のあとにミアが言った内容を置いてください。', 'Mia says that she is busy.', 'ミアは忙しいと言っています。', 'says と伝えた内容の間に that を置き、その後ろに主語 she と動詞 is を続けます。', ['says / that / Mia / busy / she is']),
    w('relative-or-that-clause', 'application', '「このバスは駅に行くと私は思います」。I think と that を使ってください。', 'I think that this bus goes to the station.', 'このバスは駅に行くと思います。', 'that がつないでいるのは think の内容です。this bus が goes の主語になります。'),
  ]),
]
