import type { GrammarCard, GrammarTopic } from './types'

type CardRow = [
  id: string,
  kind: GrammarCard['kind'],
  prompt: string,
  answer: string,
  explanation: string,
  english: string,
  japanese: string,
  front?: string,
  alternatives?: string[],
  additionalExamples?: GrammarCard['examples'],
]

export function a1Cards(...rows: CardRow[]): GrammarCard[] {
  return rows.map(([id, kind, prompt, answer, explanation, english, japanese, front, alternatives, additionalExamples = []]) => ({
    id, kind, prompt, answer, explanation,
    examples: [{ english, japanese }, ...additionalExamples],
    ...(front ? { front: front.split('\n') } : {}),
    ...(alternatives ? { alternatives } : {}),
  }))
}

const cards = a1Cards

function topic(id: string, title: string, difficulty: number, prerequisites: string[], content: GrammarCard[]): GrammarTopic {
  return { id, title, level: 'A1', difficulty, prerequisites, cards: content }
}

export const a1ExtraTopics: GrammarTopic[] = [
  topic('a1-noun-groups', 'ひとまとまりの主語や目的語を見つける', 8, ['a1-adjectives', 'a1-possessives'], cards(
    ['whole-subject', 'concept', 'My dog sleeps. の主語はどこからどこまでですか？', 'My dog です。', 'my は誰の犬かを示します。my と dog を合わせた部分が「私の犬は」に当たります。', 'My dog sleeps.', '私の犬は眠ります。'],
    ['whole-object', 'example', 'I like the small bag. の目的語は、文のどこからどこまでですか？', 'the small bag です。', '何が好きかを表すのは「その小さなかばん」というまとまりです。', 'I like the small bag.', '私はその小さなかばんが好きです。'],
    ['center-noun', 'example', 'The red bag is new. の主語の中で、どんな物かを表す中心の名詞はどれですか？', 'bag です。', 'the と red が bag の情報を補っています。new は be 動詞の後ろにあり、そのかばんの状態を説明します。', 'The red bag is new.', 'その赤いかばんは新しいです。'],
    ['one-group', 'ordering', '「私の青いかばんは小さいです」になるように並べ替えてください。', 'My blue bag is small.', '「私の青いかばん」を My blue bag とまとめ、is の後ろに small を置きます。', 'My blue bag is small.', '私の青いかばんは小さいです。', 'small / is / My blue bag'],
    ['name-or-description', 'comparison', 'Emi is tired. と My sister is tired. で、誰のことかを伝える部分はそれぞれどこですか？', 'Emi と My sister です。', '人の名前も、人を表す語のまとまりも主語にできます。', 'My sister is tired.', '私の姉（妹）は疲れています。', 'Emi is tired.\nMy sister is tired.', undefined, [{ english: "Emi is tired.", japanese: "エミは疲れています。" }]],
    ['replace-whole', 'correction', 'My green pen is new. の主語を it に替えます。It green pen is new. を直してください。', 'It is new.', 'it に替えるのは my だけではなく、My green pen 全体です。', 'It is new.', 'それは新しいです。', 'It green pen is new.'],
    ['two-noun-groups', 'application', 'My dogs like the red ball. では、好きなのは誰で、何が好きですか？', '私の犬たちは、その赤いボールが好きです。', 'My dogs は好きだと思う側で、the red ball は好きな物です。', 'My dogs like the red ball.', '私の犬たちはその赤いボールが好きです。'],
  )),
  topic('a1-objects-or-no-object', '目的語が要る文と、なくても伝わる文', 11, ['a1-objects', 'a1-third-person', 'a1-noun-groups'], cards(
    ['sleep-or-like', 'comparison', 'Dogs sleep. と Dogs like food. で、目的語があるのはどちらですか？', 'Dogs like food. です。', 'food が好きな物を表します。Dogs sleep. は「犬は眠る」という意味で、何が対象かを示す語がなくても伝わります。', 'Dogs like food.', '犬は食べ物が好きです。', 'Dogs sleep.\nDogs like food.', undefined, [{ english: "Dogs sleep.", japanese: "犬は眠ります。" }]],
    ['svo-reading', 'example', 'I read a book. の a book は、誰が読むかと何を読むかのどちらを表しますか？', '何を読むかを表します。', '読む人は I です。読む物の a book が動詞 read の後ろにある目的語です。', 'I read a book.', '私は本を読みます。'],
    ['eat-without-object', 'comparison', 'I eat. と I eat rice. のうち、食べる物まで伝える文はどちらですか？', 'I eat rice. です。', 'eat は目的語を付けなくても使えます。食べる物を伝えるなら、eat の後ろに rice などを置きます。', 'I eat rice.', '私はご飯を食べます。', 'I eat.\nI eat rice.', undefined, [{ english: "I eat.", japanese: "私は食べます。" }]],
    ['object-before-verb', 'correction', '「私たちは音楽が好きです」という意味になるように語順を直してください。', 'We like music.', '基本の語順では、好きな物を表す music を like の後ろに置きます。', 'We like music.', '私たちは音楽が好きです。', 'We music like.'],
    ['change-roles', 'ordering', '「その犬が私についてきます」になるように並べ替えてください。', 'The dog follows me.', 'ついてくる側を主語の The dog にし、ついていく相手の me を follows の後ろに置きます。', 'The dog follows me.', 'その犬が私についてきます。', 'follows / me / The dog'],
    ['noun-or-verb', 'comparison', 'I drink water. と I want a drink. で、動作を表す動詞として drink を使うのはどちらですか？', 'I drink water. です。', 'I drink water. の drink は「飲む」です。a drink とすると、飲み物を指す名詞になります。', 'I want a drink.', '飲み物が欲しいです。', 'I drink water.\nI want a drink.', undefined, [{ english: "I drink water.", japanese: "私は水を飲みます。" }]],
  )),
  topic('a1-place-time-order', '動作に場所や時間を付け足す', 17, ['a1-objects-or-no-object', 'a1-place', 'a1-time'], cards(
    ['after-what', 'structure', 'I read books at home. では、at home は何を表し、どこに置かれていますか？', '読む場所を表し、目的語の books の後ろにあります。', '基本は「読む人 → 読む → 読む物」です。その後ろに「家で」を加えられます。', 'I read books at home.', '私は家で本を読みます。'],
    ['place-or-object', 'comparison', 'I like the park. と I walk in the park. のうち、公園が歩く場所として出るのはどちらですか？', 'I walk in the park. です。', 'in the park は歩く場所を伝えます。I like the park. の the park は like の目的語で、好きな場所を指します。', 'I walk in the park.', '私は公園の中を歩きます。', 'I like the park.\nI walk in the park.', undefined, [{ english: "I like the park.", japanese: "私はその公園が好きです。" }]],
    ['place-then-time', 'ordering', '「私は日曜日に公園で走ります」になるように、場所のあとに曜日を置いて並べ替えてください。', 'I run in the park on Sundays.', 'I run に、走る場所の in the park、曜日の on Sundays を順に加えます。', 'I run in the park on Sundays.', '私は日曜日に公園で走ります。', 'on Sundays / in the park / I run'],
    ['time-first', 'comparison', 'I work at home on Fridays. の on Fridays を文頭に移すと、どう言えますか？', 'On Fridays, I work at home.', '曜日を話題の最初に出せます。I work の語順はそのままです。', 'On Fridays, I work at home.', '金曜日は家で仕事をします。'],
    ['fix-object-position', 'correction', '「私は家でお茶を飲みます」。drink のすぐ後ろに飲む物を置いて、語順を直してください。', 'I drink tea at home.', 'tea は飲む物です。飲む場所の at home は、ここではその後ろに置きます。', 'I drink tea at home.', '私は家でお茶を飲みます。', 'I drink at home tea.'],
    ['two-extra-pieces', 'application', 'Mia reads books in bed at night. では、どこで、いつ本を読みますか？', '夜、ベッドで読みます。', 'in bed は場所、at night は時間です。何を読むかは reads の後ろの books が示します。', 'Mia reads books in bed at night.', 'ミアは夜、ベッドで本を読みます。'],
  )),
  topic('a1-be-sentences', 'be 動詞で人・物・場所について伝える', 8, ['a1-be', 'a1-noun-groups'], cards(
    ['name', 'example', 'My name is Ren. では、is の後ろに何を伝える語を置いていますか？', '名前の Ren です。', 'My name is ... の後ろに名前を続けます。名前の前に a は付きません。', 'My name is Ren.', '私の名前はレンです。'],
    ['job', 'structure', 'shop assistant（店員）を使って「私は店員です」と言うとき、am の後ろに何を置きますか？', 'a shop assistant です。', '一人の職業を伝えるときは I am a ... の形が使えます。', 'I am a shop assistant.', '私は店員です。'],
    ['age', 'structure', '英語で「私は20歳です」と伝えます。I am の後ろに年齢をどう続けますか？', 'twenty または twenty years old を続けます。', 'be 動詞の am の後ろに年齢の twenty を置きます。最後に years old を加える言い方もあります。', 'I’m twenty.', '私は20歳です。', undefined, ['I’m twenty years old.']],
    ['origin', 'example', '自己紹介で I’m from Kyoto. と言いました。今いる場所と出身のどちらを伝えていますか？', '出身を伝えています。', '人の出身を話すとき、be 動詞の後ろに from と地名を置けます。', 'I’m from Kyoto.', '私は京都出身です。'],
    ['role-not-name', 'comparison', 'She is Aki. と She is a teacher. では、名前と職業のどちらをそれぞれ伝えていますか？', '前の文は名前、後ろの文は職業を伝えています。', 'どちらも is が主語 she と説明をつなぎます。職業の teacher の前には a を置きます。', 'She is a teacher.', '彼女は先生です。', 'She is Aki.\nShe is a teacher.', undefined, [{ english: "She is Aki.", japanese: "彼女はアキです。" }]],
    ['they-re-group', 'cloze', '「私たちは学生です」になるように、am・is・are から選んでください。', 'are', '主語は We なので are を使います。自分たちの身分を表す students は複数形です。', 'We are students.', '私たちは学生です。', 'We ___ students.'],
    ['tired-state', 'correction', '「彼は疲れています」。足りない be 動詞を加えてください。', 'He is tired.', 'tired は状態を表す形容詞です。主語 He の後ろに is を置いて tired とつなぎます。', 'He is tired.', '彼は疲れています。', 'He tired.'],
    ['at-home-state', 'ordering', '「私の母は家にいます」になるように並べ替えてください。', 'My mother is at home.', 'My mother が主語なので is を使い、いる場所の at home を後ろに置きます。', 'My mother is at home.', '私の母は家にいます。', 'at home / My mother / is'],
  )),
  topic('a1-be-or-action', '状態を表す be 動詞と動作を表す動詞を見分ける', 11, ['a1-be-sentences', 'a1-present'], cards(
    ['contrast-work', 'comparison', 'I am at home. と I work at home. で、家で何をするかまで伝えるのはどちらですか？', 'I work at home. です。', 'work は働くという動作を示します。I am at home. は今いる場所を伝えています。', 'I work at home.', '私は家で働きます。', 'I am at home.\nI work at home.', undefined, [{ english: "I am at home.", japanese: "私は家にいます。" }]],
    ['contrast-lunch', 'example', 'We eat lunch. の文には am・is・are のどれかが必要ですか？', 'am・is・are は必要ありません。', 'eat が文の動詞です。We の後ろに「食べる」ことを表す eat を置けば伝わります。', 'We eat lunch.', '私たちは昼食を食べます。'],
    ['remove-am', 'correction', '「私は毎日働きます」。余分な語を一つ取ってください。', 'I work every day.', 'work が働くという動作を表します。この文では work の前に am を置きません。', 'I work every day.', '私は毎日働きます。', 'I am work every day.'],
    ['two-simple-sentences', 'situation', '友人にまず「私は学生です」、続けて「私は毎日勉強します」と、英語で一文ずつ伝えてください。', 'I am a student. I study every day.', '身分の説明には am を使います。勉強する動作は study で表します。', 'I am a student. I study every day.', '私は学生です。毎日勉強します。'],
    ['not-a-noun-action', 'example', 'The door is open. の open は、今の状態とドアを開ける動作のどちらを表しますか？', '今、開いているという状態です。', 'is の後ろの open は形容詞です。I open the door. の open は動作を表す動詞です。', 'The door is open.', 'ドアは開いています。'],
    ['same-word-change', 'comparison', 'The shop is closed. と I close the shop. のうち、閉まっていると知らせる文はどちらですか？', 'The shop is closed. です。', 'is closed は店の状態です。I close the shop. では、私が店を閉めるという動作を話しています。', 'The shop is closed.', '店は閉まっています。', 'The shop is closed.\nI close the shop.', undefined, [{ english: "I close the shop.", japanese: "私は店を閉めます。" }]],
  )),
]

export const a1AdditionalCards: Readonly<Partial<Record<string, GrammarCard[]>>> = {
  'a1-word-order': cards(
    ['verb-recognition', 'example', 'Cats sleep. のどの語が、猫がすることを伝えていますか？', 'sleep（眠る）です。', 'Cats が主語で、猫が何をするかを sleep が伝えます。', 'Cats sleep.', '猫は眠ります。'],
    ['verb-before-object', 'ordering', '「鳥は種を食べます」になるように並べ替えてください。', 'Birds eat seeds.', '食べる側の Birds、動作の eat、食べる物の seeds の順に置きます。', 'Birds eat seeds.', '鳥は種を食べます。', 'eat / seeds / Birds'],
    ['who-likes-whom', 'example', 'I like cats. で猫が好きなのは誰ですか？', '私です。', 'I が主語で、猫が好きな人を表します。動詞 like の後ろの cats は目的語で、何が好きかを表します。', 'I like cats.', '私は猫が好きです。'],
  ),
  'a1-subject-pronouns': cards(
    ['two-listeners', 'situation', 'エミとレンの二人に「歌が上手ですね」と言います。二人を指す主語にはどの語を使いますか？', 'you です。', '話し相手が一人でも複数でも、you で指せます。', 'You sing well.', '二人とも歌が上手ですね。'],
    ['group-without-me', 'comparison', '話し手の自分も含むグループは we と they のどちらで指しますか？', 'we です。', 'we は「私たち」です。そのグループに自分がいなければ、they で指せる場面があります。', 'We sing.', '私たちは歌います。'],
    ['things-in-plural', 'cloze', '二匹の犬を指します。空欄には It と They のどちらを入れますか？', 'They', '日本語の「それら」に当たり、複数の物や動物も指せます。', 'They run.', 'その二匹は走ります。', '___ run.'],
    ['sentence-capital-i', 'correction', '次の英文では、「私」を表す文字が小文字です。大文字に直してください。', 'I read.', '自分を指す I は、文のどこにあっても大文字で書きます。', 'I read.', '私は本を読みます。', 'i read.'],
  ),
  'a1-be': cards(
    ['you-singular-are', 'cloze', '話し相手は一人です。「あなたは親切です」になるように、am・is・are から選んでください。', 'are', '話し相手が一人でも、you に続く be 動詞は are です。', 'You are kind.', 'あなたは親切です。', 'You ___ kind.'],
    ['singular-name-is', 'cloze', '「ミアは元気です」。名前の Mia には am・is・are のどれを続けますか？', 'is', 'Mia は一人の名前です。she と同じように is が続きます。', 'Mia is fine.', 'ミアは元気です。', 'Mia ___ fine.'],
    ['plural-things-are', 'correction', '「その本は複数あり、どれも古いです」。be 動詞を直してください。', 'The books are old.', '主語の books は複数なので are にします。', 'The books are old.', 'その本は古いです。', 'The books is old.'],
    ['contraction', 'structure', '会話で They are tired. の They are を縮めると、どう言いますか？', 'They’re tired.', 'they と are を一語にまとめると they’re です。', 'They’re tired.', '彼らは疲れています。'],
    ['first-person-production', 'translation', '「私は忙しいです」を busy（忙しい）を使って英語で言ってください。', 'I am busy.', '主語 I と状態の busy を am でつなぎます。', 'I am busy.', '私は忙しいです。', undefined, ['I’m busy.']],
  ),
  'a1-nouns': cards(
    ['one-book', 'cloze', '「本が一冊」の英語は、one book と one books のどちらですか？', 'one book', 'one と言って一つを数えるときは、単数形の book を使います。', 'I have one book.', '私は本を一冊持っています。', 'one book / one books'],
    ['s-after-vowel-y', 'cloze', '「おもちゃが二つ」と言うとき、toy と toys のどちらを使いますか？', 'toys', 'toy は y の前が母音字 o なので、複数形は y を残したまま -s を付けます。', 'I have two toys.', '私はおもちゃを二つ持っています。', 'I have two ___.'],
    ['es-after-sh', 'structure', '「皿が二枚」と言うとき、dish を複数形にすると、どう書きますか？', 'dishes', 'dish は sh で終わるので、-es を足します。', 'I wash two dishes.', '私は皿を二枚洗います。'],
    ['men-are', 'example', 'Two men are here. の men は、一人を表しますか、複数を表しますか？', '複数です。', 'man は一人の男性です。複数形は men です。', 'Two men are here.', '男性が二人ここにいます。'],
  ),
  'a1-articles': cards(
    ['an-later-adjective', 'application', '「古いかばん」と言うとき、a old bag と an old bag のどちらですか？', 'an old bag', '冠詞のすぐ後ろは bag ではなく old です。old が母音の音で始まるので an にします。', 'It is an old bag.', 'それは古いかばんです。', 'a old bag / an old bag'],
    ['job-article', 'correction', '「彼は医者です」。職業を表す名詞の前に、足りない一語を入れてください。', 'He is a doctor.', 'doctor は一人の職業を表す数えられる名詞です。最初が子音の音なので a を使います。', 'He is a doctor.', '彼は医者です。', 'He is doctor.'],
    ['the-from-scene', 'situation', '二人がいる部屋にはドアが一つあります。「そのドアは青いです」の先頭は A door と The door のどちらですか？', 'The door です。', '先にドアの話をしていなくても、その場でどのドアか分かるときは the を使えます。', 'The door is blue.', 'そのドアは青いです。'],
    ['different-ball', 'comparison', 'I see a ball. のあとに I see a ball. と I see the ball. のどちらを言うと、同じボールを指していると伝わりますか？', 'I see the ball. です。', 'the は最初の文で話したボールをもう一度指せます。', 'I see a ball. The ball is red.', 'ボールが見えます。そのボールは赤いです。'],
    ['an-before-vowel-sound', 'cloze', '「私は卵を一つ持っています」。a と an のどちらを入れますか？', 'an', 'egg は「エ」に近い音で始まるので、直前は an になります。', 'I have an egg.', '私は卵を一つ持っています。', 'I have ___ egg.'],
  ),
  'a1-possessives': cards(
    ['his-bag-and-hers', 'comparison', 'It is her bag. の her bag を一語に替えて「それは彼女の物です」と言えますか？', 'It is hers. と言えます。', 'her は bag の前に置く形です。何の物か分かるなら、hers だけで「彼女の物」を表せます。', 'It is hers.', 'それは彼女の物です。'],
    ['two-bags', 'example', 'They are my bags. で、my に -s が付かないのはなぜですか？', 'my は持ち主を示す語で、持ち物が何個あっても同じ形だからです。', 'かばんが複数なら bag が bags に変わります。my は「私の」という情報を足します。', 'They are my bags.', 'それらは私のかばんです。'],
    ['s-in-possession', 'example', 'Mia’s bike の ’s から、自転車の持ち主は誰だと分かりますか？', 'ミアです。', '持ち主の名前 Mia に ’s を付け、持ち物の bike をその後ろに置きます。', 'Mia’s bike is red.', 'ミアの自転車は赤いです。'],
    ['plural-possessor', 'comparison', 'my sister’s room と my sisters’ room では、姉妹の人数はどう違いますか？', '前は一人、後ろは複数です。', 'sister は一人を表すので ’s を足します。複数形 sisters はすでに s で終わるので、最後に ’ だけを付けます。', 'It is my sisters’ room.', 'それは私の姉妹たちの部屋です。', 'my sister’s room\nmy sisters’ room', undefined, [{ english: "It is my sister’s room.", japanese: "それは私の姉か妹の部屋です。" }]],
    ['its-possessive', 'cloze', '犬について「その犬の名前はポチです」と言います。its と it’s のどちらを入れますか？', 'Its', '名詞 name の前で「その犬の」を表すのは its です。it’s は It is などを縮めた別の形です。', 'Its name is Pochi.', 'その犬の名前はポチです。', '___ name is Pochi.'],
    ['your-or-yours', 'correction', '「それはあなたのペンです」。pen の前の yours を正しい形に直してください。', 'It is your pen.', '持ち物の名前 pen が続くときは your を使います。yours は単独で「あなたの物」を表します。', 'It is your pen.', 'それはあなたのペンです。', 'It is yours pen.'],
  ),
  'a1-demonstratives': cards(
    ['singular-near', 'situation', '手元の一冊を指して「これは私の本です」と言ってください。this と these のどちらで始めますか？', 'This で始めます。', '手元にある一冊を指すので this を選び、is を続けます。', 'This is my book.', 'これは私の本です。'],
    ['distanced-plural', 'cloze', '少し離れたところの二つのかばんを指します。those と that のどちらを入れますか？', 'Those', '話し手から離れていて複数なので those を使います。', 'Those bags are heavy.', 'あそこにあるかばんは重いです。', '___ bags are heavy.'],
    ['this-plus-noun', 'structure', '「このペン」を言うとき、this は pen の前と後ろのどちらに置きますか？', 'pen の前に置きます。', 'this は単独で「これ」を表せます。名詞の前に置くと「この〜」になります。', 'This pen is blue.', 'このペンは青いです。'],
    ['zero-article-near', 'correction', '「このボール」。this the ball から余分な一語を取ってください。', 'this ball', 'this がどのボールかを示すので、the を重ねません。', 'This ball is red.', 'このボールは赤いです。', 'this the ball'],
  ),
  'a1-objects': cards(
    ['third-person-object-it', 'cloze', '目の前の箱について「私はそれを開けます」と伝えます。it と they のどちらを入れますか？', 'it', '一つの物を指し、open する対象なので it を使います。', 'I open it.', '私はそれを開けます。', 'I open ___.'],
    ['subject-or-object-they', 'correction', '「私たちは彼らを知っています」。目的語 they を直してください。', 'We know them.', 'they は主語の形です。know の後ろで対象を示すときは them にします。', 'We know them.', '私たちは彼らを知っています。', 'We know they.'],
    ['after-to', 'example', 'They talk to us. では、話しかける相手を表す代名詞はどれですか？', 'us です。', 'to の後ろでは「私たち」に当たる us を使います。They は話す側を表します。', 'They talk to us.', '彼らは私たちに話しかけます。'],
    ['her-target-or-owner', 'comparison', 'I know her. と I know her name. のうち、her 自体が know の目的語なのはどちらですか？', 'I know her. です。', 'I know her name. では her が name を説明し、her name 全体が目的語です。', 'I know her name.', '私は彼女の名前を知っています。', 'I know her.\nI know her name.', undefined, [{ english: "I know her.", japanese: "私は彼女を知っています。" }]],
  ),
  'a1-present': cards(
    ['fact-or-current-action', 'example', 'We live in Osaka. は住んでいる場所と、話している今の動作のどちらを伝えますか？', '住んでいる場所です。', '現在形 live は今当てはまる住まいの情報を伝えています。', 'We live in Osaka.', '私たちは大阪に住んでいます。'],
    ['weekend-routine', 'translation', '「私たちは毎週末テニスをします」。play tennis と every weekend を使ってください。', 'We play tennis every weekend.', '繰り返す習慣を表すので、We の後ろに play を置きます。', 'We play tennis every weekend.', '私たちは毎週末テニスをします。', undefined, ['Every weekend, we play tennis.']],
    ['weekday-difference', 'comparison', 'I work on Mondays. の on Mondays は、一度の月曜日と、毎週の月曜日のどちらを指しますか？', '毎週の月曜日です。', 'Mondays を複数形にすると「月曜日ごとに」を表せます。', 'I work on Mondays.', '私は毎週月曜日に働きます。'],
  ),
  'a1-third-person': cards(
    ['one-cat-s', 'cloze', '「私の猫はよく眠ります」。sleep と sleeps のどちらを入れますか？', 'sleeps', 'My cat は一匹の猫なので、現在形の肯定文では sleep に -s を付けます。', 'My cat sleeps a lot.', '私の猫はよく眠ります。', 'My cat ___ a lot.'],
    ['two-cats-no-s', 'comparison', 'My cat sleeps. と My cats sleep. で、sleep に -s が付くのはどんなときですか？', '主語が一匹の My cat のときです。', 'cats は猫が複数いることを示します。主語が複数なら動詞は sleep のままです。', 'My cats sleep.', '私の猫たちは眠ります。', 'My cat sleeps.\nMy cats sleep.', undefined, [{ english: "My cat sleeps.", japanese: "私の猫は眠ります。" }]],
    ['vowel-y-plays', 'cloze', '「彼女はテニスをします」。plays と plaies のどちらを入れますか？', 'plays', 'play の y の前は母音字 a なので、y を残して -s を足します。', 'She plays tennis.', '彼女はテニスをします。', 'She ___ tennis.'],
    ['finish-es', 'structure', '主語が He の現在形の肯定文では、finish をどう書きますか？', 'finishes です。', 'finish のように sh で終わる動詞には -es を足します。', 'He finishes work at six.', '彼は6時に仕事を終えます。'],
    ['does-as-main-verb', 'example', 'Mia does her homework. の does は、何をするという意味ですか？', '宿題をするという意味です。', 'この does は動作を表す do の形です。主語 Mia が一人なので does になります。', 'Mia does her homework.', 'ミアは宿題をします。'],
    ['name-with-and', 'correction', '「レンとミアはお茶が好きです」。動詞 likes を直してください。', 'Ren and Mia like tea.', 'Ren and Mia は二人を表すので、動詞は like のままです。', 'Ren and Mia like tea.', 'レンとミアはお茶が好きです。', 'Ren and Mia likes tea.'],
  ),
  'a1-have-got': cards(
    ['has-got-agreement', 'cloze', '「レンには弟がいます」。have と has のどちらを入れますか？', 'has', 'Ren は一人を指すので has got にします。', 'Ren has got a little brother.', 'レンには弟がいます。', 'Ren ___ got a little brother.'],
    ['got-short-positive', 'example', 'She’s got a bike. の She’s は、She is と She has のどちらを縮めていますか？', 'She has です。', '持ち物を話す has got の形です。短くすると she’s got になります。', 'She’s got a bike.', '彼女は自転車を持っています。'],
    ['dont-have-alternative', 'comparison', 'We don’t have a car. と We haven’t got a car. のうち、車を持っていないと伝える文はどちらですか？', 'どちらも車を持っていないと伝えます。', 'have を使う否定は don’t have、have got を使う否定は haven’t got です。', 'We haven’t got a car.', '私たちは車を持っていません。', 'We don’t have a car.\nWe haven’t got a car.', undefined, [{ english: "We don’t have a car.", japanese: "私たちは車を持っていません。" }]],
    ['daily-habit-vs-possession', 'example', 'I have lunch at noon. の have は、昼食を持っていることと食べることのどちらを表しますか？', '食べることです。', 'have lunch は「昼食をとる」という動作です。持ち物を表す have got と同じ意味ではありません。', 'I have lunch at noon.', '私は正午に昼食をとります。'],
  ),
  'a1-like-ing': cards(
    ['prefer-reading-activity', 'translation', 'reading を使って「私は本を読むのが好きです」と言ってください。', 'I like reading books.', 'reading books が好きなことの内容です。like の後ろにまとめて置きます。', 'I like reading books.', '私は本を読むのが好きです。'],
    ['dont-like-running', 'correction', '「私は走るのが好きではありません」。running を使う形に直してください。', 'I don’t like running.', '好きという気持ちを打ち消すので don’t は like の前に置きます。running は、好きではない活動を表します。', 'I don’t like running.', '私は走るのが好きではありません。', 'I like don’t running.'],
    ['likes-both-practice', 'cloze', '「ミアは読書が好きです」。like と likes のどちらを入れますか？', 'likes', '好きな活動は reading です。主語の Mia が一人なので、現在形の like が likes になります。', 'Mia likes reading.', 'ミアは読書が好きです。', 'Mia ___ reading.'],
  ),
  'a1-coordination': cards(
    ['both-foods', 'ordering', '「私はりんごもバナナも好きです」。バナナを後にして並べ替えてください。', 'I like apples and bananas.', 'どちらも好きな物なので、二つの名詞を and でつなぎます。', 'I like apples and bananas.', '私はりんごもバナナも好きです。', 'and / bananas / apples / I like'],
    ['red-or-blue', 'situation', '赤と青から一色を選んでもらいます。「赤ですか、青ですか？」の二色を and と or のどちらでつなぎますか？', 'or でつなぎます。', 'どちらにするか尋ねるので or を使います。', 'Red or blue?', '赤と青のどちらですか？'],
    ['contrast-in-adjectives', 'cloze', '「その本は古いですが、きれいです」。and と but のどちらを使うと、二つを対比できますか？', 'but', '古い本でもきれいだと伝えるため、old と clean を but でつなぎます。', 'The book is old but clean.', 'その本は古いですが、きれいです。', 'The book is old ___ clean.'],
    ['same-subject-two-actions', 'example', 'I sit and read. では、座る人と本を読む人は同じですか？', '同じです。どちらも I です。', '二つの動作の主語が同じ場合、主語を繰り返さず sit と read を and でつなげます。', 'I sit and read.', '私は座って本を読みます。'],
    ['two-subjects', 'application', 'I read and Mia writes. では、本を読む人と書く人は誰ですか？', '読むのは私、書くのはミアです。', '二つの動作に別々の主語があり、and がその二つを結んでいます。', 'I read and Mia writes.', '私は本を読み、ミアは何かを書きます。'],
  ),
}
