// 例文の単語タップで「未収録」になっていた語を、単語カードとして追加したもの。
// 例文と和訳は、その語が出てくる既存カードの例文を流用している。
import type { VocabularyEntry } from '../types'

export const exampleWordVocabulary: VocabularyEntry[] = [
  {
    "id": "add",
    "word": "add",
    "level": "A1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "加える、足す",
      "(言葉を)付け加える"
    ],
    "pronunciation": "/ˈæd/",
    "exampleSentence": "Add each bean to the soup after soaking it overnight.",
    "exampleTranslationJa": "一晩水につけた豆をスープに加えてください。"
  },
  {
    "id": "worker",
    "word": "worker",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "働く人、労働者、従業員"
    ],
    "pronunciation": "/ˈwɝkɝ/",
    "exampleSentence": "The financial district is crowded with office workers during the week.",
    "exampleTranslationJa": "金融街は平日、会社員で混雑している。"
  },
  {
    "id": "design",
    "word": "design",
    "level": "A2",
    "partOfSpeech": "名詞・動詞",
    "meaningsJa": [
      "デザイン、設計",
      "設計する、デザインする"
    ],
    "pronunciation": "/dɪˈzaɪn/",
    "exampleSentence": "The design of the app appeals to younger users.",
    "exampleTranslationJa": "そのアプリのデザインは若いユーザーの心をつかんでいる。"
  },
  {
    "id": "flight",
    "word": "flight",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(飛行機の)便、フライト",
      "飛行"
    ],
    "pronunciation": "/ˈfɫaɪt/",
    "exampleSentence": "I set my alarm for six because I have an early flight tomorrow.",
    "exampleTranslationJa": "明日は朝早い便に乗るので、目覚ましを6時にセットした。"
  },
  {
    "id": "visitor",
    "word": "visitor",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "訪問者、来客、観光客"
    ],
    "pronunciation": "/ˈvɪzɪtɝ/",
    "exampleSentence": "The festival attracts thousands of visitors every year.",
    "exampleTranslationJa": "その祭りは毎年何千人もの観光客を引きつけている。"
  },
  {
    "id": "agree",
    "word": "agree",
    "level": "A1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "同意する、賛成する",
      "(〜することに)応じる"
    ],
    "pronunciation": "/əˈɡɹi/",
    "exampleSentence": "The professor agreed to extend the deadline by one week.",
    "exampleTranslationJa": "教授は締め切りを1週間延長することに同意した。"
  },
  {
    "id": "information",
    "word": "information",
    "level": "A1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "情報"
    ],
    "pronunciation": "/ˌɪnfɝˈmeɪʃən/",
    "exampleSentence": "This website is frequently updated with new information.",
    "exampleTranslationJa": "このウェブサイトは新しい情報で頻繁に更新されている。"
  },
  {
    "id": "common",
    "word": "common",
    "level": "A2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "よくある、普通の",
      "共通の"
    ],
    "pronunciation": "/ˈkɑmən/",
    "exampleSentence": "Extreme weather events are becoming more common around the world.",
    "exampleTranslationJa": "極端な気象現象が世界中でますます一般的になっている。"
  },
  {
    "id": "band",
    "word": "band",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "バンド、楽団",
      "帯、ひも"
    ],
    "pronunciation": "/ˈbænd/",
    "exampleSentence": "The band mixes traditional folk music with modern sounds.",
    "exampleTranslationJa": "そのバンドは伝統的なフォーク音楽と現代的なサウンドを融合させている。"
  },
  {
    "id": "event",
    "word": "event",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "出来事",
      "行事、イベント"
    ],
    "pronunciation": "/iˈvɛnt/",
    "exampleSentence": "The event was largely a success, despite the rain.",
    "exampleTranslationJa": "雨にもかかわらず、そのイベントはおおむね成功だった。"
  },
  {
    "id": "product",
    "word": "product",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "製品、商品",
      "成果"
    ],
    "pronunciation": "/ˈpɹɑdəkt/",
    "exampleSentence": "The company advertises its new products on social media.",
    "exampleTranslationJa": "その会社はSNSで新製品を宣伝している。"
  },
  {
    "id": "tv",
    "word": "TV",
    "level": "A1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "テレビ"
    ],
    "pronunciation": "/ˌtiːˈviː/",
    "exampleSentence": "I can't concentrate on my homework when the TV is on.",
    "exampleTranslationJa": "テレビがついていると宿題に集中できない。"
  },
  {
    "id": "cafe",
    "word": "café",
    "level": "A1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "カフェ、喫茶店"
    ],
    "pronunciation": "/kæˈfeɪ/",
    "exampleSentence": "A small café stands on the corner of the street.",
    "exampleTranslationJa": "通りの角に小さなカフェがある。"
  },
  {
    "id": "article",
    "word": "article",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "記事",
      "品物",
      "冠詞"
    ],
    "pronunciation": "/ˈɑɹtəkəɫ/",
    "exampleSentence": "The editor asked the writer to shorten the article.",
    "exampleTranslationJa": "編集者は書き手に記事を短くするよう求めた。"
  },
  {
    "id": "toast",
    "word": "toast",
    "level": "A1",
    "partOfSpeech": "名詞・動詞",
    "meaningsJa": [
      "トースト",
      "乾杯",
      "こんがり焼く"
    ],
    "pronunciation": "/ˈtoʊst/",
    "exampleSentence": "He spread marmalade thickly on his toast.",
    "exampleTranslationJa": "彼はトーストにマーマレードをたっぷり塗った。"
  },
  {
    "id": "oclock",
    "word": "o'clock",
    "level": "A1",
    "partOfSpeech": "副詞",
    "meaningsJa": [
      "〜時(ちょうど)"
    ],
    "pronunciation": "/əˈklɑk/",
    "exampleSentence": "Does ten o'clock suit you?",
    "exampleTranslationJa": "10時はご都合よろしいですか。"
  },
  {
    "id": "period",
    "word": "period",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "期間、時代",
      "(授業の)時限"
    ],
    "pronunciation": "/ˈpɪɹiəd/",
    "exampleSentence": "The letter does not date from the period we expected.",
    "exampleTranslationJa": "その手紙は私たちが予想した時代のものではない。"
  },
  {
    "id": "discuss",
    "word": "discuss",
    "level": "A2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "〜について話し合う、議論する"
    ],
    "pronunciation": "/dɪˈskəs/",
    "exampleSentence": "The lawyer met with her client to discuss the case.",
    "exampleTranslationJa": "その弁護士は事件について話し合うため依頼人と面会した。"
  },
  {
    "id": "activity",
    "word": "activity",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "活動",
      "動き、活気"
    ],
    "pronunciation": "/ækˈtɪvəti/",
    "exampleSentence": "The science activity was both useful and fun.",
    "exampleTranslationJa": "その科学活動は役立つうえに楽しかった。"
  },
  {
    "id": "skill",
    "word": "skill",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "技能、技術",
      "腕前"
    ],
    "pronunciation": "/ˈskɪɫ/",
    "exampleSentence": "It takes years to acquire the skills needed for this job.",
    "exampleTranslationJa": "この仕事に必要な技能を習得するには何年もかかる。"
  },
  {
    "id": "relax",
    "word": "relax",
    "level": "A2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "くつろぐ、リラックスする",
      "緩める"
    ],
    "pronunciation": "/ɹiˈɫæks/",
    "exampleSentence": "Take a deep breath and try to relax before the presentation.",
    "exampleTranslationJa": "プレゼンの前に深呼吸してリラックスするようにして。"
  },
  {
    "id": "culture",
    "word": "culture",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "文化",
      "教養"
    ],
    "pronunciation": "/ˈkəɫtʃɝ/",
    "exampleSentence": "The concept of free time is different in every culture.",
    "exampleTranslationJa": "自由時間という概念は文化によって異なる。"
  },
  {
    "id": "sunlight",
    "word": "sunlight",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "日光"
    ],
    "pronunciation": "/ˈsənˌɫaɪt/",
    "exampleSentence": "Her skin is very sensitive to strong sunlight.",
    "exampleTranslationJa": "彼女の肌は強い日差しにとても敏感だ。"
  },
  {
    "id": "create",
    "word": "create",
    "level": "A2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "創り出す、生み出す",
      "引き起こす"
    ],
    "pronunciation": "/kɹiˈeɪt/",
    "exampleSentence": "The designer created a simple but elegant logo.",
    "exampleTranslationJa": "デザイナーは簡潔で上品なロゴを作った。"
  },
  {
    "id": "rainy",
    "word": "rainy",
    "level": "A1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "雨の、雨の多い"
    ],
    "pronunciation": "/ˈɹeɪni/",
    "exampleSentence": "This year's rainy season is going to be a long one.",
    "exampleTranslationJa": "今年の梅雨は長引きそうですね。"
  },
  {
    "id": "olive",
    "word": "olive",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "オリーブ(の実)"
    ],
    "pronunciation": "/ˈɑɫəv/",
    "exampleSentence": "Stir in two tablespoons of olive oil.",
    "exampleTranslationJa": "オリーブ油を大さじ2杯混ぜ入れてください。"
  },
  {
    "id": "graduation",
    "word": "graduation",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "卒業",
      "卒業式"
    ],
    "pronunciation": "/ˌɡɹædʒəˈweɪʃən/",
    "exampleSentence": "She got emotional during her daughter's graduation ceremony.",
    "exampleTranslationJa": "彼女は娘の卒業式で感極まった。"
  },
  {
    "id": "artist",
    "word": "artist",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "芸術家、画家",
      "アーティスト"
    ],
    "pronunciation": "/ˈɑɹtəst/",
    "exampleSentence": "The museum will exhibit works by local artists next month.",
    "exampleTranslationJa": "その美術館は来月、地元アーティストの作品を展示する。"
  },
  {
    "id": "yen",
    "word": "yen",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "円(日本の通貨)"
    ],
    "pronunciation": "/ˈjɛn/",
    "exampleSentence": "Our sales target for this year is ten million yen.",
    "exampleTranslationJa": "今年の売上目標は1000万円だ。"
  },
  {
    "id": "tourist",
    "word": "tourist",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "観光客、旅行者"
    ],
    "pronunciation": "/ˈtʊɹəst/",
    "exampleSentence": "The historic castle is the town's main tourist attraction.",
    "exampleTranslationJa": "その歴史的な城は町の主要な観光名所だ。"
  },
  {
    "id": "hillside",
    "word": "hillside",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "丘の斜面、山腹"
    ],
    "pronunciation": "/ˈhɪɫˌsaɪd/",
    "exampleSentence": "The farmer keeps about sixty cattle on the hillside pasture.",
    "exampleTranslationJa": "その農家は丘の牧草地で約60頭の牛を飼っている。"
  },
  {
    "id": "action",
    "word": "action",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "行動、行為",
      "動作"
    ],
    "pronunciation": "/ˈækʃən/",
    "exampleSentence": "Her decisive action prevented a much larger accident.",
    "exampleTranslationJa": "彼女の決断力ある行動がはるかに大きな事故を防いだ。"
  },
  {
    "id": "style",
    "word": "style",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "様式、スタイル",
      "やり方"
    ],
    "pronunciation": "/ˈstaɪɫ/",
    "exampleSentence": "His theatrical style makes lectures memorable.",
    "exampleTranslationJa": "彼の芝居がかった話し方は講義を印象深くする。"
  },
  {
    "id": "roadworks",
    "word": "roadworks",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "道路工事"
    ],
    "pronunciation": "/ˈɹoʊdˌwɝks/",
    "exampleSentence": "Roadworks often hold up traffic for over an hour.",
    "exampleTranslationJa": "道路工事はしばしば1時間以上、交通を滞らせる。"
  },
  {
    "id": "woollen",
    "word": "woollen",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "毛織りの、ウールの"
    ],
    "pronunciation": "/ˈwʊɫən/",
    "exampleSentence": "She wrapped a woollen scarf around her neck.",
    "exampleTranslationJa": "彼女は毛糸のマフラーを首に巻いた。"
  },
  {
    "id": "learner",
    "word": "learner",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "学習者"
    ],
    "pronunciation": "/ˈɫɝnɝ/",
    "exampleSentence": "The company is developing a new app for language learners.",
    "exampleTranslationJa": "その会社は語学学習者向けの新しいアプリを開発している。"
  },
  {
    "id": "dancer",
    "word": "dancer",
    "level": "A1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ダンサー、踊る人"
    ],
    "pronunciation": "/ˈdænsɝ/",
    "exampleSentence": "The dancers moved perfectly to the rhythm of the drums.",
    "exampleTranslationJa": "ダンサーたちは太鼓のリズムに合わせて完璧に動いた。"
  },
  {
    "id": "trash",
    "word": "trash",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ごみ、くず"
    ],
    "pronunciation": "/ˈtɹæʃ/",
    "exampleSentence": "Please separate the plastic bottles from the other trash.",
    "exampleTranslationJa": "ペットボトルは他のごみと分別してください。"
  },
  {
    "id": "handmade",
    "word": "handmade",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "手作りの、手製の"
    ],
    "pronunciation": "/ˈhænˈmeɪd/",
    "exampleSentence": "They set up a small company to sell handmade furniture.",
    "exampleTranslationJa": "彼らは手作り家具を販売する小さな会社を設立した。"
  },
  {
    "id": "explorer",
    "word": "explorer",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "探検家"
    ],
    "pronunciation": "/ɪksˈpɫɔɹɝ/",
    "exampleSentence": "The explorers found ancient paintings inside the cave.",
    "exampleTranslationJa": "探検家たちは洞窟の中で古代の絵を発見した。"
  },
  {
    "id": "painting",
    "word": "painting",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "絵画、絵",
      "絵を描くこと"
    ],
    "pronunciation": "/ˈpeɪntɪŋ/",
    "exampleSentence": "The explorers found ancient paintings inside the cave.",
    "exampleTranslationJa": "探検家たちは洞窟の中で古代の絵を発見した。"
  },
  {
    "id": "unused",
    "word": "unused",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "使われていない、未使用の"
    ],
    "pronunciation": "/ənˈjuzd/",
    "exampleSentence": "A layer of dust covered the unused desk.",
    "exampleTranslationJa": "使われていない机はほこりに覆われていた。"
  },
  {
    "id": "reader",
    "word": "reader",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "読者",
      "読む人"
    ],
    "pronunciation": "/ˈɹidɝ/",
    "exampleSentence": "Mystery is the most popular genre among these readers.",
    "exampleTranslationJa": "この読者たちには推理ものが最も人気のあるジャンルだ。"
  },
  {
    "id": "roadside",
    "word": "roadside",
    "level": "B2",
    "partOfSpeech": "名詞・形容詞",
    "meaningsJa": [
      "道端",
      "道端の"
    ],
    "pronunciation": "/ˈɹoʊdˌsaɪd/",
    "exampleSentence": "You may not set up a roadside stall without prior notice.",
    "exampleTranslationJa": "届け出なしに路上に出店してはならない。"
  },
  {
    "id": "seafood",
    "word": "seafood",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "海産物、シーフード"
    ],
    "pronunciation": "/ˈsiˌfud/",
    "exampleSentence": "I haven't eaten any seafood since the recent oil spill.",
    "exampleTranslationJa": "最近の石油流出事故が起きてからというもの、魚介類は一切食べてないんです。"
  },
  {
    "id": "grandparent",
    "word": "grandparent",
    "level": "A1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "祖父、祖母(複数形で祖父母)"
    ],
    "pronunciation": "/ˈɡɹændˌpɛɹənt/",
    "exampleSentence": "Her grandparents are buried in a hillside cemetery near the sea.",
    "exampleTranslationJa": "彼女の祖父母は海に近い丘の墓地に埋葬されている。"
  },
  {
    "id": "faulty",
    "word": "faulty",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "欠陥のある、不完全な"
    ],
    "pronunciation": "/ˈfɔɫti/",
    "exampleSentence": "They sued the builder for faulty work.",
    "exampleTranslationJa": "彼らは欠陥工事について建設業者を訴えた。"
  },
  {
    "id": "shred",
    "word": "shred",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "細かく切る、刻む",
      "ずたずたにする"
    ],
    "pronunciation": "/ˈʃɹɛd/",
    "exampleSentence": "Shred the cabbage finely for the salad.",
    "exampleTranslationJa": "サラダ用にキャベツを細かくせん切りにしてください。"
  },
  {
    "id": "bloom",
    "word": "bloom",
    "level": "B2",
    "partOfSpeech": "動詞・名詞",
    "meaningsJa": [
      "(花が)咲く",
      "花、開花"
    ],
    "pronunciation": "/ˈbɫum/",
    "exampleSentence": "The cherry trees bloom in early April.",
    "exampleTranslationJa": "桜は4月初めに花を咲かせる。"
  },
  {
    "id": "x-ray",
    "word": "X-ray",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "X線、レントゲン写真"
    ],
    "pronunciation": "/ˈɛksˌɹeɪ/",
    "exampleSentence": "The X-ray showed a crack in the pelvis.",
    "exampleTranslationJa": "レントゲンで骨盤にひびが見つかった。"
  },
  {
    "id": "rack",
    "word": "rack",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "棚、ラック、〜掛け"
    ],
    "pronunciation": "/ˈɹæk/",
    "exampleSentence": "Everything on this rack is on clearance.",
    "exampleTranslationJa": "この棚のものはすべて処分価格だ。"
  },
  {
    "id": "trim",
    "word": "trim",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(切って)整える、刈り込む"
    ],
    "pronunciation": "/ˈtɹɪm/",
    "exampleSentence": "Trim the wick before lighting the candle.",
    "exampleTranslationJa": "ろうそくに火をつける前に芯を切りそろえて。"
  },
  {
    "id": "sunny",
    "word": "sunny",
    "level": "A1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "晴れた、日当たりのよい"
    ],
    "pronunciation": "/ˈsəni/",
    "exampleSentence": "The weather was warm and sunny all weekend.",
    "exampleTranslationJa": "週末はずっと暖かく晴れた天気だった。"
  },
  {
    "id": "unpack",
    "word": "unpack",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(荷物を)ほどく、取り出す"
    ],
    "pronunciation": "/ənˈpæk/",
    "exampleSentence": "She unpacked the shopping at home.",
    "exampleTranslationJa": "彼女は家で買い物を袋から出しました。"
  },
  {
    "id": "anytime",
    "word": "anytime",
    "level": "A2",
    "partOfSpeech": "副詞",
    "meaningsJa": [
      "いつでも"
    ],
    "pronunciation": "/ˈɛniˌtaɪm/",
    "exampleSentence": "Please stop by for a visit anytime.",
    "exampleTranslationJa": "いつでも訪ねて立ち寄ってください。"
  },
  {
    "id": "nap",
    "word": "nap",
    "level": "B1",
    "partOfSpeech": "名詞・動詞",
    "meaningsJa": [
      "昼寝、うたた寝",
      "昼寝する"
    ],
    "pronunciation": "/ˈnæp/",
    "exampleSentence": "She takes a nap after lunch.",
    "exampleTranslationJa": "彼女は昼食後に昼寝をする。"
  },
  {
    "id": "karaoke",
    "word": "karaoke",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "カラオケ"
    ],
    "pronunciation": "/ˌkɛɹiˈoʊki/",
    "exampleSentence": "Karaoke is not really my thing.",
    "exampleTranslationJa": "カラオケはあまり得意じゃないんだ。"
  },
  {
    "id": "airtight",
    "word": "airtight",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "密閉した、気密の"
    ],
    "pronunciation": "/ˈɛɹˌtaɪt/",
    "exampleSentence": "Store the rice in an airtight container to keep it fresh.",
    "exampleTranslationJa": "お米は鮮度を保つために密閉容器に入れて保存してください。"
  },
  {
    "id": "compare",
    "word": "compare",
    "level": "A2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "比べる、比較する",
      "たとえる"
    ],
    "pronunciation": "/kəmˈpɛɹ/",
    "exampleSentence": "The test was relatively easy compared to last year.",
    "exampleTranslationJa": "その試験は昨年に比べて比較的簡単だった。"
  },
  {
    "id": "icy",
    "word": "icy",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "凍った、氷のように冷たい"
    ],
    "pronunciation": "/ˈaɪsi/",
    "exampleSentence": "She slipped on the icy road and hurt her arm.",
    "exampleTranslationJa": "彼女は凍った道で滑って腕を痛めた。"
  },
  {
    "id": "dove",
    "word": "dove",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ハト(平和の象徴)"
    ],
    "pronunciation": "/dʌv/",
    "exampleSentence": "The dove is a symbol of peace.",
    "exampleTranslationJa": "ハトは平和の象徴だ。"
  },
  {
    "id": "actor",
    "word": "actor",
    "level": "A1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "俳優"
    ],
    "pronunciation": "/ˈæktɝ/",
    "exampleSentence": "The director chose a young actor to join the cast.",
    "exampleTranslationJa": "監督は出演者に加える若い俳優を選んだ。"
  },
  {
    "id": "hiker",
    "word": "hiker",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ハイキングをする人"
    ],
    "pronunciation": "/ˈhaɪkɝ/",
    "exampleSentence": "It was already dark when the hikers returned.",
    "exampleTranslationJa": "登山者が戻った時にはすでに暗かった。"
  },
  {
    "id": "archaeologist",
    "word": "archaeologist",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "考古学者"
    ],
    "pronunciation": "/ˌɑɹkiˈɑɫədʒɪst/",
    "exampleSentence": "Archaeologists found a fragment of ancient pottery.",
    "exampleTranslationJa": "考古学者は古代の陶器の破片を発見した。"
  },
  {
    "id": "coastline",
    "word": "coastline",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "海岸線"
    ],
    "pronunciation": "/ˈkoʊstˌɫaɪn/",
    "exampleSentence": "Researchers plan to map changes in the coastline.",
    "exampleTranslationJa": "研究者は海岸線の変化を地図化する予定だ。"
  },
  {
    "id": "mom",
    "word": "mom",
    "level": "A1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "お母さん(米)"
    ],
    "pronunciation": "/ˈmɑm/",
    "exampleSentence": "Don't worry, Mom. He isn't particular about food. He eats anything.",
    "exampleTranslationJa": "心配しないでお母さん。彼は食べ物にはうるさくないから。何でも食べてくれるよ。"
  },
  {
    "id": "someday",
    "word": "someday",
    "level": "A2",
    "partOfSpeech": "副詞",
    "meaningsJa": [
      "(未来の)いつか"
    ],
    "pronunciation": "/ˈsəmˌdeɪ/",
    "exampleSentence": "I'd like to perform at Carnegie Hall someday.",
    "exampleTranslationJa": "いつかカーネギーホールで演奏してみたいです。"
  },
  {
    "id": "cassette",
    "word": "cassette",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "カセットテープ"
    ],
    "pronunciation": "/kəˈsɛt/",
    "exampleSentence": "Cassette tapes seem to have given way to compact disks in popularity.",
    "exampleTranslationJa": "カセットテープは人気の点でＣＤにとって代わられたようだ。"
  },
  {
    "id": "writer",
    "word": "writer",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "作家、書き手"
    ],
    "pronunciation": "/ˈɹaɪtɝ/",
    "exampleSentence": "Now he is recognized as one of the most promising writers.",
    "exampleTranslationJa": "彼は今、最も有望な作家の一人として認められている。"
  },
  {
    "id": "hound",
    "word": "hound",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "猟犬"
    ],
    "pronunciation": "/ˈhaʊnd/",
    "exampleSentence": "The hounds are in pursuit of the fox.",
    "exampleTranslationJa": "猟犬たちはそのキツネを追いかけている。"
  },
  {
    "id": "fingerprint",
    "word": "fingerprint",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "指紋"
    ],
    "pronunciation": "/ˈfɪŋɡɝˌpɹɪnt/",
    "exampleSentence": "Tom put on some rubber gloves so he wouldn't leave fingerprints.",
    "exampleTranslationJa": "トムは指紋を残さないようにゴム手袋をつけた。"
  },
  {
    "id": "elevator",
    "word": "elevator",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "エレベーター(米)"
    ],
    "pronunciation": "/ˈɛɫəˌveɪtɝ/",
    "exampleSentence": "This elevator is out of order. Please use the stairs.",
    "exampleTranslationJa": "このエレベーターは故障中です。階段をお使いください。"
  },
  {
    "id": "magician",
    "word": "magician",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "手品師、魔術師"
    ],
    "pronunciation": "/məˈdʒɪʃən/",
    "exampleSentence": "The magician taught us a simple card trick.",
    "exampleTranslationJa": "その手品師は私たちに簡単なカード手品を教えた。"
  },
  {
    "id": "holder",
    "word": "holder",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "保有者、所有者",
      "入れ物"
    ],
    "pronunciation": "/ˈhoʊɫdɝ/",
    "exampleSentence": "The first carriage of the train is reserved for season-ticket holders.",
    "exampleTranslationJa": "その列車の先頭車両は定期券の所持者専用だ。"
  },
  {
    "id": "daytime",
    "word": "daytime",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "昼間、日中"
    ],
    "pronunciation": "/ˈdeɪˌtaɪm/",
    "exampleSentence": "Poor sleep is a major contributor to daytime accidents.",
    "exampleTranslationJa": "睡眠不足は日中の事故の大きな要因だ。"
  },
  {
    "id": "batch",
    "word": "batch",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "一回分、一束",
      "(製品の)ロット"
    ],
    "pronunciation": "/ˈbætʃ/",
    "exampleSentence": "A manufacturing defect forced the company to recall the batch.",
    "exampleTranslationJa": "製造上の欠陥がその会社にその一群の回収を余儀なくさせた。"
  },
  {
    "id": "farmland",
    "word": "farmland",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "農地"
    ],
    "pronunciation": "/ˈfɑɹmˌɫænd/",
    "exampleSentence": "The floods devastated farmland across the whole valley.",
    "exampleTranslationJa": "洪水は谷全体の農地を壊滅させた。"
  },
  {
    "id": "swimmer",
    "word": "swimmer",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "泳ぐ人"
    ],
    "pronunciation": "/ˈswɪmɝ/",
    "exampleSentence": "Two swimmers nearly drowned in the strong current.",
    "exampleTranslationJa": "2人の泳ぎ手が強い流れでおぼれかけた。"
  },
  {
    "id": "unclear",
    "word": "unclear",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "はっきりしない、不明な"
    ],
    "pronunciation": "/ənˈkɫɪɹ/",
    "exampleSentence": "Trust your gut when the data is unclear.",
    "exampleTranslationJa": "データがはっきりしないときは直感を信じなさい。"
  },
  {
    "id": "unease",
    "word": "unease",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "不安、心配"
    ],
    "pronunciation": "/əˈniz/",
    "exampleSentence": "The delay only heightened the sense of unease.",
    "exampleTranslationJa": "遅れは不安感を強めるばかりだった。"
  },
  {
    "id": "forecaster",
    "word": "forecaster",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(天気)予報士、予測する人"
    ],
    "pronunciation": "/ˈfɔɹˌkæstɝ/",
    "exampleSentence": "Forecasters warned that heavy flooding was imminent.",
    "exampleTranslationJa": "予報官は大規模な洪水が差し迫っていると警告した。"
  },
  {
    "id": "mow",
    "word": "mow",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(芝生などを)刈る"
    ],
    "pronunciation": "/ˈmoʊ/",
    "exampleSentence": "He mows the lawn every second Saturday in summer.",
    "exampleTranslationJa": "彼は夏の間、隔週土曜に芝生を刈る。"
  },
  {
    "id": "wartime",
    "word": "wartime",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "戦時(中)"
    ],
    "pronunciation": "/ˈwɔɹˌtaɪm/",
    "exampleSentence": "Wartime posters are studied today as propaganda.",
    "exampleTranslationJa": "戦時中のポスターは今日、宣伝資料として研究されている。"
  },
  {
    "id": "fumes",
    "word": "fumes",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(有害な)煙、ガス"
    ],
    "pronunciation": "/ˈfjumz/",
    "exampleSentence": "The paint releases toxic fumes when heated.",
    "exampleTranslationJa": "その塗料は熱すると有毒な煙を出す。"
  },
  {
    "id": "rainwater",
    "word": "rainwater",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "雨水"
    ],
    "pronunciation": "/ˈɹeɪnˌwɔtɝ/",
    "exampleSentence": "The building utilizes rainwater for its toilets.",
    "exampleTranslationJa": "その建物はトイレに雨水を利用している。"
  },
  {
    "id": "scent",
    "word": "scent",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "香り、におい"
    ],
    "pronunciation": "/ˈsɛnt/",
    "exampleSentence": "The flowers give off a strong scent at night.",
    "exampleTranslationJa": "その花は夜に強い香りを放つ。"
  },
  {
    "id": "undo",
    "word": "undo",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "元に戻す、取り消す",
      "ほどく"
    ],
    "pronunciation": "/ənˈdu/",
    "exampleSentence": "The hem of her dress had come undone.",
    "exampleTranslationJa": "彼女のワンピースのすそがほつれていた。"
  },
  {
    "id": "kilo",
    "word": "kilo",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "キロ(グラム)"
    ],
    "pronunciation": "/ˈkɪˌɫoʊ/",
    "exampleSentence": "My suitcase was three kilos overweight.",
    "exampleTranslationJa": "私のスーツケースは3キロの重量超過だった。"
  },
  {
    "id": "microphone",
    "word": "microphone",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "マイク"
    ],
    "pronunciation": "/ˈmaɪkɹəˌfoʊn/",
    "exampleSentence": "He muted the microphone before coughing.",
    "exampleTranslationJa": "彼はせきをする前にマイクをミュートにした。"
  },
  {
    "id": "perch",
    "word": "perch",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(鳥が)とまる"
    ],
    "pronunciation": "/ˈpɝtʃ/",
    "exampleSentence": "A crow perched on the telephone wire.",
    "exampleTranslationJa": "カラスが電話線にとまった。"
  },
  {
    "id": "hover",
    "word": "hover",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "空中に止まる、浮かぶ",
      "うろつく"
    ],
    "pronunciation": "/ˈhəvɝ/",
    "exampleSentence": "A hawk hovered above the field, watching for mice.",
    "exampleTranslationJa": "タカが野原の上に静止し、ネズミを狙っていた。"
  },
  {
    "id": "graze",
    "word": "graze",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(家畜が)草を食べる",
      "すりむく"
    ],
    "pronunciation": "/ˈɡɹeɪz/",
    "exampleSentence": "A herd of zebra grazed near the water hole.",
    "exampleTranslationJa": "シマウマの群れが水場の近くで草を食べていた。"
  },
  {
    "id": "seabird",
    "word": "seabird",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "海鳥"
    ],
    "pronunciation": "/ˈsiːˌbɝd/",
    "exampleSentence": "Only seabirds inhabit the island.",
    "exampleTranslationJa": "その島には海鳥しか生息していない。"
  },
  {
    "id": "rescuer",
    "word": "rescuer",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "救助者"
    ],
    "pronunciation": "/ˈɹɛsˌkjuɝ/",
    "exampleSentence": "Rescuers searched the rubble for survivors.",
    "exampleTranslationJa": "救助隊はがれきの中で生存者を探した。"
  },
  {
    "id": "underfoot",
    "word": "underfoot",
    "level": "B2",
    "partOfSpeech": "副詞",
    "meaningsJa": [
      "足もとで、足の下で"
    ],
    "pronunciation": "/ˌəndɝˈfʊt/",
    "exampleSentence": "Leaves rustle underfoot in autumn.",
    "exampleTranslationJa": "秋には足下で落ち葉がカサカサ鳴る。"
  },
  {
    "id": "paste",
    "word": "paste",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ペースト、練り物",
      "のり"
    ],
    "pronunciation": "/ˈpeɪst/",
    "exampleSentence": "The paste is said to whiten teeth.",
    "exampleTranslationJa": "そのペーストは歯を白くするとされる。"
  },
  {
    "id": "maker",
    "word": "maker",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "製造業者、メーカー",
      "作る人"
    ],
    "pronunciation": "/ˈmeɪkɝ/",
    "exampleSentence": "The shortage of semiconductors hit car makers.",
    "exampleTranslationJa": "半導体不足が自動車メーカーを直撃した。"
  },
  {
    "id": "housework",
    "word": "housework",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "家事"
    ],
    "pronunciation": "/ˈhaʊˌswɝk/",
    "exampleSentence": "We share the housework at home.",
    "exampleTranslationJa": "家では家事を分担しています。"
  },
  {
    "id": "hearty",
    "word": "hearty",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "(食事が)たっぷりの",
      "心からの"
    ],
    "pronunciation": "/ˈhɑɹti/",
    "exampleSentence": "We enjoyed a hearty breakfast at the inn.",
    "exampleTranslationJa": "私たちは旅館でボリュームのある朝食を楽しみました。"
  },
  {
    "id": "sleepy",
    "word": "sleepy",
    "level": "A2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "眠い"
    ],
    "pronunciation": "/ˈsɫipi/",
    "exampleSentence": "I still feel sleepy this morning.",
    "exampleTranslationJa": "今朝はまだ眠い。"
  },
  {
    "id": "checkout",
    "word": "checkout",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(店の)レジ",
      "(ホテルの)チェックアウト"
    ],
    "pronunciation": "/ˈtʃɛˌkaʊt/",
    "exampleSentence": "Please pay at the checkout.",
    "exampleTranslationJa": "レジでお支払いください。"
  },
  {
    "id": "shuttle",
    "word": "shuttle",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "シャトル便、往復便"
    ],
    "pronunciation": "/ˈʃətəɫ/",
    "exampleSentence": "Take the airport shuttle to the city.",
    "exampleTranslationJa": "市内へは空港シャトルに乗ってください。"
  },
  {
    "id": "crisp",
    "word": "crisp",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "カリカリの、パリッとした"
    ],
    "pronunciation": "/ˈkɹɪsp/",
    "exampleSentence": "Fry the bacon until it is crisp.",
    "exampleTranslationJa": "ベーコンがパリパリになるまで焼いてください。"
  },
  {
    "id": "awake",
    "word": "awake",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "目が覚めて、起きて"
    ],
    "pronunciation": "/əˈweɪk/",
    "exampleSentence": "The leaky faucet keeps me awake.",
    "exampleTranslationJa": "水漏れする蛇口のせいで眠れません。"
  },
  {
    "id": "temper",
    "word": "temper",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "気性、かんしゃく"
    ],
    "pronunciation": "/ˈtɛmpɝ/",
    "exampleSentence": "My uncle has a short temper.",
    "exampleTranslationJa": "叔父は短気です。"
  },
  {
    "id": "undercooked",
    "word": "undercooked",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "生焼けの、加熱不足の"
    ],
    "pronunciation": "/əndɝˈkʊkt/",
    "exampleSentence": "The undercooked chicken was dangerous.",
    "exampleTranslationJa": "火の通りが不十分な鶏肉は危険でした。"
  },
  {
    "id": "goodnight",
    "word": "goodnight",
    "level": "A1",
    "partOfSpeech": "間投詞・名詞",
    "meaningsJa": [
      "おやすみ",
      "おやすみのあいさつ"
    ],
    "pronunciation": "/ˈɡʊdˌnaɪt/",
    "exampleSentence": "She said goodnight to her parents.",
    "exampleTranslationJa": "彼女は両親におやすみを言った。"
  },
  {
    "id": "takeout",
    "word": "takeout",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "持ち帰り料理、テイクアウト(米)"
    ],
    "pronunciation": "/ˈteɪˌkaʊt/",
    "exampleSentence": "Let us order takeout tonight.",
    "exampleTranslationJa": "今夜は出前を注文しましょう。"
  },
  {
    "id": "cc",
    "word": "cc",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(メールの)CCに入れる、写しを送る"
    ],
    "pronunciation": "/ˌsiːˈsiː/",
    "exampleSentence": "Please cc me on that email.",
    "exampleTranslationJa": "そのメールで私をCCに入れてください。"
  },
  {
    "id": "thirtieth",
    "word": "thirtieth",
    "level": "A2",
    "partOfSpeech": "形容詞・名詞",
    "meaningsJa": [
      "30番目の",
      "30番目"
    ],
    "pronunciation": "/ˈθɝtiəθ/",
    "exampleSentence": "My parents celebrated their thirtieth wedding anniversary last month.",
    "exampleTranslationJa": "両親は先月、結婚30周年を祝った。"
  },
  {
    "id": "aboard",
    "word": "aboard",
    "level": "B1",
    "partOfSpeech": "副詞・前置詞",
    "meaningsJa": [
      "(乗り物に)乗って"
    ],
    "pronunciation": "/əˈbɔɹd/",
    "exampleSentence": "The crew welcomed the passengers aboard the ship.",
    "exampleTranslationJa": "乗組員たちは船に乗り込む乗客を出迎えた。"
  },
  {
    "id": "penicillin",
    "word": "penicillin",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ペニシリン"
    ],
    "pronunciation": "/ˌpɛnəˈsɪɫən/",
    "exampleSentence": "The discovery of penicillin saved millions of lives.",
    "exampleTranslationJa": "ペニシリンの発見は何百万人もの命を救った。"
  },
  {
    "id": "corn",
    "word": "corn",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "トウモロコシ",
      "穀物"
    ],
    "pronunciation": "/ˈkɔɹn/",
    "exampleSentence": "The long drought destroyed most of the corn crop.",
    "exampleTranslationJa": "長い干ばつでトウモロコシの収穫の大半がだめになった。"
  },
  {
    "id": "hometown",
    "word": "hometown",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "故郷、地元"
    ],
    "pronunciation": "/ˈhoʊmˌtaʊn/",
    "exampleSentence": "We have to write a five hundred word essay about our hometown.",
    "exampleTranslationJa": "私たちは故郷について500語の小論文を書かなければならない。"
  },
  {
    "id": "comeback",
    "word": "comeback",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "巻き返し、復活"
    ],
    "pronunciation": "/ˈkəmˌbæk/",
    "exampleSentence": "The team made an incredible comeback in the final minutes.",
    "exampleTranslationJa": "チームは残り数分で信じられないような逆転をした。"
  },
  {
    "id": "cleanup",
    "word": "cleanup",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "清掃、大掃除"
    ],
    "pronunciation": "/ˈkɫiˌnəp/",
    "exampleSentence": "More than fifty volunteers were involved in the cleanup project.",
    "exampleTranslationJa": "50人を超えるボランティアがその清掃プロジェクトに関わった。"
  },
  {
    "id": "samurai",
    "word": "samurai",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "侍"
    ],
    "pronunciation": "/ˈsæmɝˌaɪ/",
    "exampleSentence": "The word samurai literally means one who serves.",
    "exampleTranslationJa": "サムライという言葉は文字どおりには仕える者を意味する。"
  },
  {
    "id": "excite",
    "word": "excite",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "わくわくさせる、興奮させる"
    ],
    "pronunciation": "/ɪkˈsaɪt/",
    "exampleSentence": "The prospect of working abroad excites me.",
    "exampleTranslationJa": "海外で働けるかもしれないと思うとわくわくする。"
  },
  {
    "id": "actress",
    "word": "actress",
    "level": "A1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "女優"
    ],
    "pronunciation": "/ˈæktɹəs/",
    "exampleSentence": "She moved to Tokyo to pursue her dream of becoming an actress.",
    "exampleTranslationJa": "彼女は女優になる夢を追いかけて東京に引っ越した。"
  },
  {
    "id": "coworker",
    "word": "coworker",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "同僚"
    ],
    "pronunciation": "/ˈkoʊˈwɝkɝ/",
    "exampleSentence": "She has a very good relationship with her coworkers.",
    "exampleTranslationJa": "彼女は同僚たちととても良い関係を築いている。"
  },
  {
    "id": "meaning",
    "word": "meaning",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "意味",
      "意義"
    ],
    "pronunciation": "/ˈminɪŋ/",
    "exampleSentence": "The festival has both religious and cultural meanings.",
    "exampleTranslationJa": "その祭りには宗教的な意味と文化的な意味の両方がある。"
  },
  {
    "id": "qr-code",
    "word": "QR code",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "QRコード"
    ],
    "pronunciation": "/ˌkjuːˈɑːɹ koʊd/",
    "exampleSentence": "Scan the QR code to see the full menu.",
    "exampleTranslationJa": "QRコードをスキャンして全メニューをご覧ください。"
  },
  {
    "id": "amazing",
    "word": "amazing",
    "level": "A1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "驚くほどすばらしい、見事な"
    ],
    "pronunciation": "/əˈmeɪzɪŋ/",
    "exampleSentence": "The sight of the ocean from the hill was amazing.",
    "exampleTranslationJa": "丘から見える海の光景は見事だった。"
  },
  {
    "id": "non-alcoholic",
    "word": "non-alcoholic",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "アルコールを含まない、ノンアルコールの"
    ],
    "pronunciation": "/ˌnɑnælkəˈhɔlɪk/",
    "exampleSentence": "The restaurant offers several non-alcoholic drinks.",
    "exampleTranslationJa": "そのレストランはいくつかのノンアルコール飲料を提供している。"
  },
  {
    "id": "offline",
    "word": "offline",
    "level": "B1",
    "partOfSpeech": "形容詞・副詞",
    "meaningsJa": [
      "オフラインの",
      "オフラインで"
    ],
    "pronunciation": "/ˈɔˌfɫaɪn/",
    "exampleSentence": "The website went offline after a cyber attack.",
    "exampleTranslationJa": "そのウェブサイトはサイバー攻撃の後、停止した。"
  },
  {
    "id": "cyber",
    "word": "cyber",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "コンピューターネットワークの、サイバーの"
    ],
    "pronunciation": "/ˈsaɪbɚ/",
    "exampleSentence": "The website went offline after a cyber attack.",
    "exampleTranslationJa": "そのウェブサイトはサイバー攻撃の後、停止した。"
  },
  {
    "id": "takeoff",
    "word": "takeoff",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(飛行機の)離陸"
    ],
    "pronunciation": "/ˈteɪˌkɔf/",
    "exampleSentence": "Remember to fasten your seat belt before takeoff.",
    "exampleTranslationJa": "離陸前にシートベルトを締めるのを忘れないでください。"
  },
  {
    "id": "unexploded",
    "word": "unexploded",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "不発の"
    ],
    "pronunciation": "/ˌənɪksˈpɫoʊdɪd/",
    "exampleSentence": "Police safely removed the unexploded bomb.",
    "exampleTranslationJa": "警察は不発弾を安全に撤去した。"
  },
  {
    "id": "chairperson",
    "word": "chairperson",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "議長、委員長"
    ],
    "pronunciation": "/ˈtʃɛɹˌpɝsən/",
    "exampleSentence": "The chairperson briefly explained the purpose of the meeting.",
    "exampleTranslationJa": "議長は会議の目的を手短に説明した。"
  },
  {
    "id": "developer",
    "word": "developer",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "開発者",
      "(土地の)開発業者"
    ],
    "pronunciation": "/dɪˈvɛɫəpɝ/",
    "exampleSentence": "The developers fixed a bug that caused the app to crash.",
    "exampleTranslationJa": "開発者はアプリを停止させていた不具合を修正した。"
  },
  {
    "id": "walker",
    "word": "walker",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "歩く人、散歩する人"
    ],
    "pronunciation": "/ˈwɔkɝ/",
    "exampleSentence": "The warning sign alerts walkers to the danger of falling rocks.",
    "exampleTranslationJa": "警告標識は落石の危険を歩行者に知らせている。"
  },
  {
    "id": "pesticide",
    "word": "pesticide",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "殺虫剤、農薬"
    ],
    "pronunciation": "/ˈpɛstəˌsaɪd/",
    "exampleSentence": "They farm vegetables without using chemical pesticides.",
    "exampleTranslationJa": "彼らは化学農薬を使わずに野菜を栽培している。"
  },
  {
    "id": "overview",
    "word": "overview",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "概要、概観"
    ],
    "pronunciation": "/ˈoʊvɝvˌju/",
    "exampleSentence": "The guide gives a general overview of the subject.",
    "exampleTranslationJa": "その案内書はその主題の全体像を示している。"
  },
  {
    "id": "checklist",
    "word": "checklist",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "チェックリスト、点検表"
    ],
    "pronunciation": "/ˈtʃɛˌkɫɪst/",
    "exampleSentence": "This checklist will guide you through the application process.",
    "exampleTranslationJa": "この確認表が応募手続きを順に案内する。"
  },
  {
    "id": "wetland",
    "word": "wetland",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "湿地"
    ],
    "pronunciation": "/ˈwɛtˌɫænd/",
    "exampleSentence": "Wetlands provide an important habitat for birds.",
    "exampleTranslationJa": "湿地は鳥にとって重要な生息地となる。"
  },
  {
    "id": "voyage",
    "word": "voyage",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "航海、船旅"
    ],
    "pronunciation": "/ˈvɔɪədʒ/",
    "exampleSentence": "Several passengers became ill during the voyage.",
    "exampleTranslationJa": "航海中に数人の乗客が具合を悪くした。"
  },
  {
    "id": "teamwork",
    "word": "teamwork",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "チームワーク、協力"
    ],
    "pronunciation": "/ˈtimˌwɝk/",
    "exampleSentence": "Clear communication is key to successful teamwork.",
    "exampleTranslationJa": "明確な意思疎通はチーム成功の鍵だ。"
  },
  {
    "id": "deceased",
    "word": "deceased",
    "level": "B2",
    "partOfSpeech": "形容詞・名詞",
    "meaningsJa": [
      "亡くなった",
      "(the deceased で)故人"
    ],
    "pronunciation": "/dɪˈsist/",
    "exampleSentence": "A monument has been erected to the memory of the deceased.",
    "exampleTranslationJa": "故人をしのんで、記念碑が建てられた。"
  },
  {
    "id": "squeaky",
    "word": "squeaky",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "キーキー音がする"
    ],
    "pronunciation": "/ˈskwiki/",
    "exampleSentence": "Who wants to buy a motorcycle with squeaky brakes?",
    "exampleTranslationJa": "ブレーキがキーキーいうバイクなんて欲しがる人いるわけ？"
  },
  {
    "id": "alibi",
    "word": "alibi",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "アリバイ"
    ],
    "pronunciation": "/ˈæɫəˌbaɪ/",
    "exampleSentence": "You don't have an alibi for the day of the murder.",
    "exampleTranslationJa": "殺害当日のアリバイがありませんね。"
  },
  {
    "id": "strenuous",
    "word": "strenuous",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "骨の折れる、激しい"
    ],
    "pronunciation": "/ˈstɹɛnjuəs/",
    "exampleSentence": "He just naturally avoids everything that is intense, difficult or strenuous.",
    "exampleTranslationJa": "彼はただ、きついこと、難しいこと、骨の折れることを全て、自然に避けるのです。"
  },
  {
    "id": "grandma",
    "word": "grandma",
    "level": "A1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "おばあちゃん"
    ],
    "pronunciation": "/ˈɡɹændmɑ/",
    "exampleSentence": "My grandma bent over to pick up a needle and thread.",
    "exampleTranslationJa": "おばあちゃんは身をかがめて糸の付いた針を拾った。"
  },
  {
    "id": "pronoun",
    "word": "pronoun",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "代名詞"
    ],
    "pronunciation": "/ˈpɹoʊnaʊn/",
    "exampleSentence": "Wouldn't it be great if a gender-neutral pronoun for \"he\" or \"she\" existed in English?",
    "exampleTranslationJa": "英語に\"he\"や\"she\"に代わる性別中立的な代名詞があれば良いことではないですか？"
  },
  {
    "id": "accustom",
    "word": "accustom",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(accustom oneself to で)〜に慣れる、慣らす"
    ],
    "pronunciation": "/əˈkəstəm/",
    "exampleSentence": "It took a long time to accustom myself to the noise.",
    "exampleTranslationJa": "その騒音に慣れるのに長い時間がかかった。"
  },
  {
    "id": "inattention",
    "word": "inattention",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "不注意"
    ],
    "pronunciation": "/ˌɪnəˈtɛntʃən/",
    "exampleSentence": "Most car accidents occur due to the inattention of the driver.",
    "exampleTranslationJa": "自動車事故の多くが、ドライバーの注意散漫が原因で起きている。"
  },
  {
    "id": "amnesty",
    "word": "amnesty",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "恩赦、大赦"
    ],
    "pronunciation": "/ˈæmnəsti/",
    "exampleSentence": "Amnesty International often organizes public protests in support of political prisoners.",
    "exampleTranslationJa": "国際アムネスティは、政治囚への支援として一般市民による抗議活動を組織することがしばしばある。"
  },
  {
    "id": "holdings",
    "word": "holdings",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "保有資産、持ち株"
    ],
    "pronunciation": "/ˈhoʊɫdɪŋz/",
    "exampleSentence": "The Board of Trustees voted to divest the organization's overseas holdings.",
    "exampleTranslationJa": "理事会は海外の持ち株を放棄することを議決しました。"
  },
  {
    "id": "cracker",
    "word": "cracker",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "クラッカー(薄い焼き菓子)"
    ],
    "pronunciation": "/ˈkɹækɝ/",
    "exampleSentence": "She opened a packet of rice crackers.",
    "exampleTranslationJa": "彼女は米菓の小袋を開けた。"
  },
  {
    "id": "banker",
    "word": "banker",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "銀行家、銀行員"
    ],
    "pronunciation": "/ˈbæŋkɝ/",
    "exampleSentence": "The banker's pay cut was temporary, not permanent.",
    "exampleTranslationJa": "銀行員の給与カットは一時的なもので、恒久的なものではなかった。"
  },
  {
    "id": "corporal",
    "word": "corporal",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "肉体の、身体の"
    ],
    "pronunciation": "/ˈkɔɹpɝəɫ/",
    "exampleSentence": "Personally, I think that corporal punishment is a necessary evil.",
    "exampleTranslationJa": "個人的には体罰は必要悪だと思っています。"
  },
  {
    "id": "observant",
    "word": "observant",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "観察力の鋭い、よく気がつく"
    ],
    "pronunciation": "/əbˈzɝvənt/",
    "exampleSentence": "She's a good photographer because she's so observant.",
    "exampleTranslationJa": "彼女は観察力が鋭いので、写真家として優れている。"
  },
  {
    "id": "underwater",
    "word": "underwater",
    "level": "B1",
    "partOfSpeech": "形容詞・副詞",
    "meaningsJa": [
      "水中の",
      "水中で"
    ],
    "pronunciation": "/ˈəndɝˌwɔtɝ/",
    "exampleSentence": "Do you have underwater photography equipment?",
    "exampleTranslationJa": "水中撮影機材はお持ちですか？"
  },
  {
    "id": "triumphant",
    "word": "triumphant",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "勝ち誇った、勝利を収めた"
    ],
    "pronunciation": "/tɹaɪˈəmfənt/",
    "exampleSentence": "It must have been something really big for him to strike a triumphant pose like that.",
    "exampleTranslationJa": "あいつがガッツポーズするなんて、よっぽど嬉しかったんだろうな。"
  },
  {
    "id": "unsalted",
    "word": "unsalted",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "無塩の、塩を加えていない"
    ],
    "pronunciation": "/ənˈsɔɫtɪd/",
    "exampleSentence": "To make this cake, you'll need baking powder and unsalted butter.",
    "exampleTranslationJa": "このケーキを作るためには膨らし粉と無塩バターが必要だ。"
  },
  {
    "id": "verb",
    "word": "verb",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "動詞"
    ],
    "pronunciation": "/ˈvɝb/",
    "exampleSentence": "In English the verb precedes the object.",
    "exampleTranslationJa": "英語では動詞が目的語の前に来る。"
  },
  {
    "id": "haste",
    "word": "haste",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "急ぎ、慌てること"
    ],
    "pronunciation": "/ˈheɪst/",
    "exampleSentence": "This textbook, having been printed in haste, has a lot of printing mistakes.",
    "exampleTranslationJa": "この教科書は、急いで印刷したためにミスプリントがたくさんある。"
  },
  {
    "id": "ping-pong",
    "word": "ping-pong",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "卓球、ピンポン"
    ],
    "pronunciation": "/ˈpɪŋˌpɑŋ/",
    "exampleSentence": "He is proud of never having been beaten in ping-pong.",
    "exampleTranslationJa": "彼はピンポンで１度も負けたことのないのを自慢している。"
  },
  {
    "id": "stunt",
    "word": "stunt",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(人目を引く)離れ業、宣伝行為"
    ],
    "pronunciation": "/ˈstənt/",
    "exampleSentence": "That's just a cheap publicity stunt.",
    "exampleTranslationJa": "それは売名行為だ。"
  },
  {
    "id": "flustered",
    "word": "flustered",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "うろたえた、慌てた"
    ],
    "pronunciation": "/ˈfɫəstɝd/",
    "exampleSentence": "Shame on you for getting so flustered. You looked ridiculous.",
    "exampleTranslationJa": "あんなにおろおろしちゃって恥ずかしいったらありゃしない。馬鹿みたいだったわよ。"
  },
  {
    "id": "imagine",
    "word": "imagine",
    "level": "A2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "想像する",
      "思う"
    ],
    "pronunciation": "/ˌɪˈmædʒən/",
    "exampleSentence": "I imagined my first kiss would be more romantic.",
    "exampleTranslationJa": "ファーストキスは、もっとロマンチックなの想像してたのに。"
  },
  {
    "id": "salesman",
    "word": "salesman",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "販売員、セールスマン"
    ],
    "pronunciation": "/ˈseɪɫzmən/",
    "exampleSentence": "Making such a large sale is a feather in the salesman's cap.",
    "exampleTranslationJa": "そのように売り上げが大きいとは、セールスマンにとって名誉である。"
  },
  {
    "id": "mule",
    "word": "mule",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ラバ"
    ],
    "pronunciation": "/ˈmjuɫ/",
    "exampleSentence": "The old man loaded his mule with bags full of sand.",
    "exampleTranslationJa": "老人はラバに砂のいっぱい入った袋をのせた。"
  },
  {
    "id": "bald",
    "word": "bald",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "はげた"
    ],
    "pronunciation": "/ˈbɔɫd/",
    "exampleSentence": "There are women who find bald men sexy.",
    "exampleTranslationJa": "ハゲている男性をセクシーだと思う女性もいます。"
  },
  {
    "id": "airplane",
    "word": "airplane",
    "level": "A1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "飛行機(米)"
    ],
    "pronunciation": "/ˈɛɹˌpɫeɪn/",
    "exampleSentence": "Seen from an airplane, the island looks like a big spider.",
    "exampleTranslationJa": "飛行機から見ると、その島は巨大なクモのように見える。"
  },
  {
    "id": "snowstorm",
    "word": "snowstorm",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "吹雪"
    ],
    "pronunciation": "/ˈsnoʊˌstɔɹm/",
    "exampleSentence": "She arrived at school on time in spite of the snowstorm.",
    "exampleTranslationJa": "彼女は吹雪にもかかわらず時間どおりに学校についた。"
  },
  {
    "id": "locomotive",
    "word": "locomotive",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "機関車"
    ],
    "pronunciation": "/ˌɫoʊkəˈmoʊtɪv/",
    "exampleSentence": "We were wakened by the whistle of the steam locomotive at dawn.",
    "exampleTranslationJa": "明け方、私たちは蒸気機関車の汽笛で目を覚ました。"
  },
  {
    "id": "kanji",
    "word": "kanji",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "漢字"
    ],
    "pronunciation": "/ˈkɑːndʒi/",
    "exampleSentence": "How many strokes does the kanji for \"michi\" have?",
    "exampleTranslationJa": "「道」という漢字の総画数は何画ですか。"
  },
  {
    "id": "fairy",
    "word": "fairy",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "妖精"
    ],
    "pronunciation": "/ˈfɛɹi/",
    "exampleSentence": "That author translated those fairy tales into our language.",
    "exampleTranslationJa": "その作家がそのおとぎ話を私達の母語に翻訳した。"
  },
  {
    "id": "cola",
    "word": "cola",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "コーラ"
    ],
    "pronunciation": "/ˈkoʊɫə/",
    "exampleSentence": "This cola has lost its fizz and doesn't taste any good.",
    "exampleTranslationJa": "このコーラ、炭酸が抜けちゃっておいしくない。"
  },
  {
    "id": "fizz",
    "word": "fizz",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(炭酸の)泡、シュワシュワ感"
    ],
    "pronunciation": "/ˈfɪz/",
    "exampleSentence": "This cola has lost its fizz and doesn't taste any good.",
    "exampleTranslationJa": "このコーラ、炭酸が抜けちゃっておいしくない。"
  },
  {
    "id": "oneself",
    "word": "oneself",
    "level": "B1",
    "partOfSpeech": "代名詞",
    "meaningsJa": [
      "自分自身(を、に)"
    ],
    "pronunciation": "/ˌwənˈsɛɫf/",
    "exampleSentence": "It is difficult to adapt oneself to sudden changes of temperature.",
    "exampleTranslationJa": "温度の急激な変化に順応するのは困難である。"
  },
  {
    "id": "titanium",
    "word": "titanium",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "チタン"
    ],
    "pronunciation": "/taɪˈteɪniəm/",
    "exampleSentence": "This handmade Italian-made titanium bicycle is terribly light.",
    "exampleTranslationJa": "この手作りのイタリア製チタン自転車は、恐ろしく軽い。"
  },
  {
    "id": "impracticable",
    "word": "impracticable",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "実行不可能な"
    ],
    "pronunciation": "/ˌɪmˈpɹæktɪkəbəɫ/",
    "exampleSentence": "At one time it was thought impracticable for man to fly.",
    "exampleTranslationJa": "人が空を飛ぶのは不可能だと、かつては考えられていた。"
  },
  {
    "id": "childbirth",
    "word": "childbirth",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "出産"
    ],
    "pronunciation": "/ˈtʃaɪɫdˌbɝθ/",
    "exampleSentence": "Many women pursue higher education and careers, thus delaying marriage and childbirth.",
    "exampleTranslationJa": "多くの女性がより高い教養とキャリアを追求し、それ故に結婚と出産を先延ばしにしている。"
  },
  {
    "id": "cesspool",
    "word": "cesspool",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "汚水だめ"
    ],
    "pronunciation": "/ˈsɛsˌpuɫ/",
    "exampleSentence": "He fell into the cesspool and got covered from head to toe.",
    "exampleTranslationJa": "ころんでこえだめに落ち、頭からどっぷりと浸かってしまった。"
  },
  {
    "id": "automobile",
    "word": "automobile",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "自動車"
    ],
    "pronunciation": "/ˈɔtəmoʊˌbiɫ/",
    "exampleSentence": "Today, automobiles have replaced horses as the primary means of transportation.",
    "exampleTranslationJa": "今日、自動車は、馬に代わる主要な交通手段となっています。"
  },
  {
    "id": "ineffective",
    "word": "ineffective",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "効果のない"
    ],
    "pronunciation": "/ˌɪnɪˈfɛktɪv/",
    "exampleSentence": "Luckily, the treatment was only ineffective instead of harmful.",
    "exampleTranslationJa": "運の良いことに、その治療法に害はなく、効果が無いだけだった。"
  },
  {
    "id": "hectare",
    "word": "hectare",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ヘクタール"
    ],
    "pronunciation": "/ˈhɛkˌtɑɹ/",
    "exampleSentence": "Thousands of hectares of tropical rainforest are being lost every day.",
    "exampleTranslationJa": "何千ヘクタールもの熱帯雨林が毎日失われている。"
  },
  {
    "id": "rainforest",
    "word": "rainforest",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "熱帯雨林"
    ],
    "pronunciation": "/ˈɹaɪnˌfɔɹəst/",
    "exampleSentence": "Thousands of hectares of tropical rainforest are being lost every day.",
    "exampleTranslationJa": "何千ヘクタールもの熱帯雨林が毎日失われている。"
  },
  {
    "id": "choke",
    "word": "choke",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "息を詰まらせる、窒息させる",
      "(感情で)言葉が詰まる"
    ],
    "pronunciation": "/ˈtʃoʊk/",
    "exampleSentence": "She was choked with tears and was unable to speak.",
    "exampleTranslationJa": "涙にむせんで何も言えなかった。"
  },
  {
    "id": "irrigate",
    "word": "irrigate",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(土地に)水を引く、灌漑する"
    ],
    "pronunciation": "/ˈɪɹəˌɡeɪt/",
    "exampleSentence": "Some vineyards still choose to irrigate using underground water sources.",
    "exampleTranslationJa": "ワイン畑の中には、未だ地下水を使用した灌漑を選択するところもある。"
  },
  {
    "id": "rebirth",
    "word": "rebirth",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "再生、生まれ変わり"
    ],
    "pronunciation": "/ɹiˈbɝθ/",
    "exampleSentence": "The egg is a universal symbol of life and rebirth.",
    "exampleTranslationJa": "「卵」は生命と再生の世界的なシンボルです。"
  },
  {
    "id": "thinker",
    "word": "thinker",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "思想家、考える人"
    ],
    "pronunciation": "/ˈθɪŋkɝ/",
    "exampleSentence": "Many great thinkers who were unknown while alive became famous after death.",
    "exampleTranslationJa": "生前に無名であった多くの偉大な思想家は、死後に名声を得た。"
  },
  {
    "id": "burglar",
    "word": "burglar",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(住居侵入の)泥棒、強盗"
    ],
    "pronunciation": "/ˈbɝɡɫɝ/",
    "exampleSentence": "It seems that the burglar broke in through an upstairs window.",
    "exampleTranslationJa": "泥棒は２階から侵入したらしい。"
  },
  {
    "id": "quail",
    "word": "quail",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ウズラ"
    ],
    "pronunciation": "/ˈkweɪɫ/",
    "exampleSentence": "Chicken eggs are richer in vitamin A than quail eggs.",
    "exampleTranslationJa": "鶏卵は、うずら卵よりビタミンAが豊富です。"
  },
  {
    "id": "ferris-wheel",
    "word": "Ferris wheel",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "観覧車"
    ],
    "pronunciation": "/ˈfɛɹɪs wiːl/",
    "exampleSentence": "You could see the entire city from the top of the Ferris wheel.",
    "exampleTranslationJa": "観覧車の一番上から街全体が見渡せます。"
  },
  {
    "id": "digit",
    "word": "digit",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(数字の)桁、数字"
    ],
    "pronunciation": "/ˈdɪdʒət/",
    "exampleSentence": "Activation of the alarm system requires a four-digit code.",
    "exampleTranslationJa": "警報システムの起動には4桁の暗証番号が必要だ。"
  },
  {
    "id": "slowdown",
    "word": "slowdown",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(景気などの)減速、停滞"
    ],
    "pronunciation": "/ˈsɫoʊˌdaʊn/",
    "exampleSentence": "Shares fell sharply amid fears of a global slowdown.",
    "exampleTranslationJa": "世界的な景気減速への不安の中で株価は急落した。"
  },
  {
    "id": "pianist",
    "word": "pianist",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ピアニスト"
    ],
    "pronunciation": "/ˈpiənɪst/",
    "exampleSentence": "The audience applauded loudly when the pianist finished.",
    "exampleTranslationJa": "ピアニストが弾き終えると聴衆は大きく拍手した。"
  },
  {
    "id": "churchyard",
    "word": "churchyard",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "教会の墓地、教会の境内"
    ],
    "pronunciation": "/ˈtʃɝtʃˌjɑɹd/",
    "exampleSentence": "The burial took place in a small churchyard outside the village.",
    "exampleTranslationJa": "埋葬は村外れの小さな教会墓地で行われた。"
  },
  {
    "id": "reshuffle",
    "word": "reshuffle",
    "level": "B2",
    "partOfSpeech": "動詞・名詞",
    "meaningsJa": [
      "(内閣などを)改造する",
      "改造"
    ],
    "pronunciation": "/ɹiˈʃəfəɫ/",
    "exampleSentence": "The prime minister reshuffled the cabinet after the election.",
    "exampleTranslationJa": "首相は選挙の後に内閣を改造した。"
  },
  {
    "id": "waterfront",
    "word": "waterfront",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "水辺、海岸通り"
    ],
    "pronunciation": "/ˈwɔtɝˌfɹənt/",
    "exampleSentence": "The city approved plans for a casino near the waterfront.",
    "exampleTranslationJa": "市は湾岸近くのカジノ計画を承認した。"
  },
  {
    "id": "retrial",
    "word": "retrial",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "再審"
    ],
    "pronunciation": "/ɹiˈtɹaɪəɫ/",
    "exampleSentence": "The lawyer presented a compelling case for a retrial.",
    "exampleTranslationJa": "その弁護士は再審を求める説得力のある主張を示した。"
  },
  {
    "id": "convoy",
    "word": "convoy",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(護衛付きの)車列、輸送隊"
    ],
    "pronunciation": "/ˈkɑnˌvɔɪ/",
    "exampleSentence": "World leaders condemned the attack on the aid convoy.",
    "exampleTranslationJa": "世界の指導者たちは支援物資の車列への攻撃を非難した。"
  },
  {
    "id": "honorary",
    "word": "honorary",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "名誉の"
    ],
    "pronunciation": "/ˈɑnɝˌɛɹi/",
    "exampleSentence": "The university conferred an honorary degree on the writer.",
    "exampleTranslationJa": "その大学はその作家に名誉学位を授与した。"
  },
  {
    "id": "expectancy",
    "word": "expectancy",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "期待、見込み(life expectancy で平均寿命)"
    ],
    "pronunciation": "/ɪkˈspɛktənsi/",
    "exampleSentence": "Income and life expectancy correlate strongly in most countries.",
    "exampleTranslationJa": "ほとんどの国で所得と平均寿命は強く相関する。"
  },
  {
    "id": "bloodless",
    "word": "bloodless",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "流血のない、無血の"
    ],
    "pronunciation": "/ˈbɫədɫəs/",
    "exampleSentence": "The government was overthrown in a bloodless coup.",
    "exampleTranslationJa": "その政府は無血クーデターで転覆させられた。"
  },
  {
    "id": "unfailing",
    "word": "unfailing",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "尽きることのない、変わらない"
    ],
    "pronunciation": "/ənˈfeɪɫɪŋ/",
    "exampleSentence": "He answered every question with unfailing courtesy.",
    "exampleTranslationJa": "彼はどの質問にも変わらぬ丁重さで答えた。"
  },
  {
    "id": "flop",
    "word": "flop",
    "level": "B2",
    "partOfSpeech": "動詞・名詞",
    "meaningsJa": [
      "(興行などが)失敗する",
      "失敗作"
    ],
    "pronunciation": "/ˈfɫɑp/",
    "exampleSentence": "The film flopped at first but later gained cult status.",
    "exampleTranslationJa": "その映画は当初振るわなかったが、後に熱狂的な支持を得た。"
  },
  {
    "id": "metric",
    "word": "metric",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "メートル法の"
    ],
    "pronunciation": "/ˈmɛtɹɪk/",
    "exampleSentence": "The program uses metric units by default.",
    "exampleTranslationJa": "そのプログラムは初期設定でメートル法の単位を使う。"
  },
  {
    "id": "polarized",
    "word": "polarized",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "(意見などが)二極化した"
    ],
    "pronunciation": "/ˈpoʊɫɝˌaɪzd/",
    "exampleSentence": "Public discourse on the subject has become more polarized.",
    "exampleTranslationJa": "その主題に関する世間の議論はより二極化してきた。"
  },
  {
    "id": "protector",
    "word": "protector",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "保護者、守護者"
    ],
    "pronunciation": "/pɹəˈtɛktɝ/",
    "exampleSentence": "The temple was built to honour a divine protector of the sea.",
    "exampleTranslationJa": "その寺は海の守護神をたたえるために建てられた。"
  },
  {
    "id": "sensor",
    "word": "sensor",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "センサー、感知器"
    ],
    "pronunciation": "/ˈsɛnsɝ/",
    "exampleSentence": "Small sensors are embedded in the surface of the road.",
    "exampleTranslationJa": "小さなセンサーが道路の表面に埋め込まれている。"
  },
  {
    "id": "migrant",
    "word": "migrant",
    "level": "B2",
    "partOfSpeech": "名詞・形容詞",
    "meaningsJa": [
      "移住者、出稼ぎ労働者",
      "移住する"
    ],
    "pronunciation": "/ˈmaɪɡɹənt/",
    "exampleSentence": "The report exposed the exploitation of migrant workers.",
    "exampleTranslationJa": "その報告書は移民労働者の搾取を明るみに出した。"
  },
  {
    "id": "bookshop",
    "word": "bookshop",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "書店(英)"
    ],
    "pronunciation": "/ˈbʊkˌʃɑp/",
    "exampleSentence": "Small bookshops have flourished in the old quarter.",
    "exampleTranslationJa": "旧市街では小さな書店が栄えている。"
  },
  {
    "id": "cooperation",
    "word": "cooperation",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "協力"
    ],
    "pronunciation": "/ˌkwɑpɝˈeɪʃən/",
    "exampleSentence": "The programme fosters cooperation between schools and businesses.",
    "exampleTranslationJa": "その計画は学校と企業の協力を促進する。"
  },
  {
    "id": "climber",
    "word": "climber",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "登山者"
    ],
    "pronunciation": "/ˈkɫaɪmɝ/",
    "exampleSentence": "Climbers checked their gear before setting out at dawn.",
    "exampleTranslationJa": "登山者は夜明けに出発する前に装備を確認した。"
  },
  {
    "id": "fighter",
    "word": "fighter",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "戦士、戦闘員",
      "ファイター"
    ],
    "pronunciation": "/ˈfaɪtɝ/",
    "exampleSentence": "Guerrilla fighters controlled the mountain roads for years.",
    "exampleTranslationJa": "ゲリラ戦闘員が何年も山道を支配していた。"
  },
  {
    "id": "stairwell",
    "word": "stairwell",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "階段の吹き抜け"
    ],
    "pronunciation": "/ˈstɛɹˌwɛɫ/",
    "exampleSentence": "The lighting in the stairwell is clearly inadequate.",
    "exampleTranslationJa": "その階段室の照明は明らかに不十分だ。"
  },
  {
    "id": "drowsiness",
    "word": "drowsiness",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "眠気"
    ],
    "pronunciation": "/ˈdɹaʊzinəs/",
    "exampleSentence": "Certain drugs can induce drowsiness within minutes.",
    "exampleTranslationJa": "ある種の薬は数分で眠気を引き起こすことがある。"
  },
  {
    "id": "venom",
    "word": "venom",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(ヘビなどの)毒"
    ],
    "pronunciation": "/ˈvɛnəm/",
    "exampleSentence": "The snake produces a lethal dose of venom in seconds.",
    "exampleTranslationJa": "そのヘビは数秒で致死量の毒を出す。"
  },
  {
    "id": "rider",
    "word": "rider",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(馬・自転車などに)乗る人"
    ],
    "pronunciation": "/ˈɹaɪdɝ/",
    "exampleSentence": "Helmets are mandatory for all riders on this course.",
    "exampleTranslationJa": "このコースではすべての走者にヘルメットが義務づけられている。"
  },
  {
    "id": "courthouse",
    "word": "courthouse",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "裁判所"
    ],
    "pronunciation": "/ˈkɔɹtˌhaʊs/",
    "exampleSentence": "An angry mob gathered outside the courthouse.",
    "exampleTranslationJa": "怒った群衆が裁判所の外に集まった。"
  },
  {
    "id": "televise",
    "word": "televise",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "テレビで放送する"
    ],
    "pronunciation": "/ˈtɛɫəˌvaɪz/",
    "exampleSentence": "The campaign gained momentum after the televised debate.",
    "exampleTranslationJa": "その運動はテレビ討論の後に勢いを得た。"
  },
  {
    "id": "freight",
    "word": "freight",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "貨物、貨物輸送"
    ],
    "pronunciation": "/ˈfɹeɪt/",
    "exampleSentence": "The company held a virtual monopoly on rail freight.",
    "exampleTranslationJa": "その会社は鉄道貨物を事実上独占していた。"
  },
  {
    "id": "shaky",
    "word": "shaky",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "揺れる、ぐらつく",
      "不確かな"
    ],
    "pronunciation": "/ˈʃeɪki/",
    "exampleSentence": "The argument rests on a shaky premise.",
    "exampleTranslationJa": "その議論は不確かな前提の上に成り立っている。"
  },
  {
    "id": "woodland",
    "word": "woodland",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "森林地帯"
    ],
    "pronunciation": "/ˈwʊdˌɫænd/",
    "exampleSentence": "The trust works for the preservation of old woodland.",
    "exampleTranslationJa": "そのトラストは古い森林の保護に取り組んでいる。"
  },
  {
    "id": "reading",
    "word": "reading",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "読書、読むこと",
      "(計器の)表示値"
    ],
    "pronunciation": "/ˈɹɛdɪŋ/",
    "exampleSentence": "There is a rational explanation for the strange readings.",
    "exampleTranslationJa": "その奇妙な測定値には合理的な説明がある。"
  },
  {
    "id": "diver",
    "word": "diver",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ダイバー、潜水士"
    ],
    "pronunciation": "/ˈdaɪvɝ/",
    "exampleSentence": "Divers retrieved the missing equipment from the lake.",
    "exampleTranslationJa": "潜水士が湖から紛失した装備を回収した。"
  },
  {
    "id": "unrelated",
    "word": "unrelated",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "関係のない"
    ],
    "pronunciation": "/ˌənɹiˈɫeɪtɪd/",
    "exampleSentence": "The two problems are seemingly unrelated.",
    "exampleTranslationJa": "その2つの問題は一見無関係だ。"
  },
  {
    "id": "seafront",
    "word": "seafront",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "海岸通り、海辺"
    ],
    "pronunciation": "/ˈsifɹənt/",
    "exampleSentence": "The storm smashed windows along the seafront.",
    "exampleTranslationJa": "その嵐は海沿いの窓を次々に割った。"
  },
  {
    "id": "inbox",
    "word": "inbox",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(メールの)受信箱"
    ],
    "pronunciation": "/ˈɪnˌbɑks/",
    "exampleSentence": "Most spam is filtered out before it reaches your inbox.",
    "exampleTranslationJa": "迷惑メールの大半は受信箱に届く前に取り除かれる。"
  },
  {
    "id": "helpline",
    "word": "helpline",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "電話相談窓口"
    ],
    "pronunciation": "/ˈhɛɫpˌɫaɪn/",
    "exampleSentence": "The charity runs a helpline for suicide prevention.",
    "exampleTranslationJa": "その慈善団体は自殺予防のための相談電話を運営している。"
  },
  {
    "id": "garrison",
    "word": "garrison",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "守備隊、駐屯部隊"
    ],
    "pronunciation": "/ˈɡæɹɪsən/",
    "exampleSentence": "The garrison surrendered after a week without supplies.",
    "exampleTranslationJa": "守備隊は補給なしの1週間の後に降伏した。"
  },
  {
    "id": "bullying",
    "word": "bullying",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "いじめ"
    ],
    "pronunciation": "/ˈbʊɫiɪŋ/",
    "exampleSentence": "The school does not tolerate any form of bullying.",
    "exampleTranslationJa": "その学校はいかなる形のいじめも許さない。"
  },
  {
    "id": "airborne",
    "word": "airborne",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "空気で運ばれる、空気感染の",
      "飛行中の"
    ],
    "pronunciation": "/ˈɛɹˌbɔɹn/",
    "exampleSentence": "The virus spreads by airborne transmission.",
    "exampleTranslationJa": "そのウイルスは空気を介した感染で広がる。"
  },
  {
    "id": "elder",
    "word": "elder",
    "level": "B2",
    "partOfSpeech": "名詞・形容詞",
    "meaningsJa": [
      "年長者、長老",
      "年上の"
    ],
    "pronunciation": "/ˈɛɫdɝ/",
    "exampleSentence": "Tribal elders were invited to the discussions.",
    "exampleTranslationJa": "部族の長老たちが協議に招かれた。"
  },
  {
    "id": "takeover",
    "word": "takeover",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(企業の)買収、乗っ取り"
    ],
    "pronunciation": "/ˈteɪˌkoʊvɝ/",
    "exampleSentence": "The company had a troubled history before the takeover.",
    "exampleTranslationJa": "その会社は買収前に問題を抱えた歴史を持っていた。"
  },
  {
    "id": "rainfall",
    "word": "rainfall",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "降雨量、降雨"
    ],
    "pronunciation": "/ˈɹeɪnˌfɔɫ/",
    "exampleSentence": "Rainfall in the region is highly variable.",
    "exampleTranslationJa": "その地域の降水量は非常に変わりやすい。"
  },
  {
    "id": "footbridge",
    "word": "footbridge",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "歩道橋"
    ],
    "pronunciation": "/ˈfʊtˌbɹɪdʒ/",
    "exampleSentence": "Villagers built a footbridge across the stream themselves.",
    "exampleTranslationJa": "村人たちは自分たちで小川に歩道橋を架けた。"
  },
  {
    "id": "inland",
    "word": "inland",
    "level": "B2",
    "partOfSpeech": "副詞・形容詞",
    "meaningsJa": [
      "内陸へ",
      "内陸の"
    ],
    "pronunciation": "/ˈɪnˌɫænd/",
    "exampleSentence": "The storm weakened as it moved inland.",
    "exampleTranslationJa": "その嵐は内陸へ進むにつれて弱まった。"
  },
  {
    "id": "artisan",
    "word": "artisan",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "職人"
    ],
    "pronunciation": "/ˈɑɹtəzən/",
    "exampleSentence": "Local artisans weave baskets from river reeds.",
    "exampleTranslationJa": "地元の職人は川辺の葦でかごを編む。"
  },
  {
    "id": "hilltop",
    "word": "hilltop",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "丘の頂上"
    ],
    "pronunciation": "/ˈhɪɫˌtɑp/",
    "exampleSentence": "People still worship at the small hilltop shrine.",
    "exampleTranslationJa": "人々は今も丘の上の小さな社で礼拝している。"
  },
  {
    "id": "hype",
    "word": "hype",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "誇大宣伝、大騒ぎ"
    ],
    "pronunciation": "/ˈhaɪp/",
    "exampleSentence": "The film did not live up to the hype.",
    "exampleTranslationJa": "その映画は前評判に応えられなかった。"
  },
  {
    "id": "handwritten",
    "word": "handwritten",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "手書きの"
    ],
    "pronunciation": "/ˈhænˌdɹɪtən/",
    "exampleSentence": "She expressed her gratitude in a short handwritten note.",
    "exampleTranslationJa": "彼女は短い手書きの手紙で感謝を表した。"
  },
  {
    "id": "shuffle",
    "word": "shuffle",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "足を引きずって歩く",
      "(トランプを)切る、混ぜる"
    ],
    "pronunciation": "/ˈʃəfəɫ/",
    "exampleSentence": "He shuffled into the kitchen in his slippers.",
    "exampleTranslationJa": "彼はスリッパのまま台所へすり足で入ってきた。"
  },
  {
    "id": "rummage",
    "word": "rummage",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(ごそごそと)かき回して探す"
    ],
    "pronunciation": "/ˈɹəmɪdʒ/",
    "exampleSentence": "She rummaged in her purse for the keys.",
    "exampleTranslationJa": "彼女はかばんの中を探って鍵をさがした。"
  },
  {
    "id": "charcoal",
    "word": "charcoal",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "炭、木炭"
    ],
    "pronunciation": "/ˈtʃɑɹˌkoʊɫ/",
    "exampleSentence": "He grilled the fish over charcoal.",
    "exampleTranslationJa": "彼は炭火で魚を網焼きにした。"
  },
  {
    "id": "soy-sauce",
    "word": "soy sauce",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "しょうゆ"
    ],
    "pronunciation": "/ˈsɔɪ sɔs/",
    "exampleSentence": "Marinate the chicken in soy sauce overnight.",
    "exampleTranslationJa": "鶏肉を一晩しょうゆに漬け込んでください。"
  },
  {
    "id": "fishmonger",
    "word": "fishmonger",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "魚屋"
    ],
    "pronunciation": "/ˈfɪʃˌmɑŋɡɝ/",
    "exampleSentence": "He asked the fishmonger to fillet the salmon.",
    "exampleTranslationJa": "彼は魚屋にサケをおろしてもらうよう頼んだ。"
  },
  {
    "id": "scuttle",
    "word": "scuttle",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "ちょこちょこ走る、急いで逃げる"
    ],
    "pronunciation": "/ˈskətəɫ/",
    "exampleSentence": "A small crab scuttled across the sand.",
    "exampleTranslationJa": "小さなカニが砂の上を横切って走った。"
  },
  {
    "id": "upstream",
    "word": "upstream",
    "level": "B2",
    "partOfSpeech": "副詞",
    "meaningsJa": [
      "上流へ、流れに逆らって"
    ],
    "pronunciation": "/ˈəpˈstɹim/",
    "exampleSentence": "Wild salmon swim upstream to lay their eggs.",
    "exampleTranslationJa": "天然のサケは卵を産むために川を上る。"
  },
  {
    "id": "clove",
    "word": "clove",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(ニンニクの)ひとかけ",
      "クローブ(香辛料)"
    ],
    "pronunciation": "/ˈkɫoʊv/",
    "exampleSentence": "Add two cloves of garlic to the pan.",
    "exampleTranslationJa": "にんにく2かけをフライパンに加えてください。"
  },
  {
    "id": "poach",
    "word": "poach",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(卵などを)ゆでる、煮る",
      "密猟する"
    ],
    "pronunciation": "/ˈpoʊtʃ/",
    "exampleSentence": "He poached the pears in red wine.",
    "exampleTranslationJa": "彼は洋なしを赤ワインで煮た。"
  },
  {
    "id": "irritate",
    "word": "irritate",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "いらいらさせる",
      "(皮膚などを)刺激する"
    ],
    "pronunciation": "/ˈɪɹɪˌteɪt/",
    "exampleSentence": "Coffee can irritate the bladder.",
    "exampleTranslationJa": "コーヒーは膀胱を刺激することがある。"
  },
  {
    "id": "underactive",
    "word": "underactive",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "(臓器の)働きが弱い"
    ],
    "pronunciation": "/ˌəndɚˈæktɪv/",
    "exampleSentence": "An underactive thyroid can make you feel tired.",
    "exampleTranslationJa": "甲状腺の働きが弱いと疲れやすくなることがある。"
  },
  {
    "id": "insulin",
    "word": "insulin",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "インスリン"
    ],
    "pronunciation": "/ˈɪnsəɫən/",
    "exampleSentence": "The pancreas produces insulin.",
    "exampleTranslationJa": "すい臓はインスリンを作る。"
  },
  {
    "id": "chickenpox",
    "word": "chickenpox",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "水ぼうそう"
    ],
    "pronunciation": "/ˈtʃɪkənˌpɑks/",
    "exampleSentence": "Chickenpox is highly contagious.",
    "exampleTranslationJa": "水ぼうそうは非常に伝染しやすい。"
  },
  {
    "id": "inhaler",
    "word": "inhaler",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "吸入器"
    ],
    "pronunciation": "/ˌɪnˈheɪɫɝ/",
    "exampleSentence": "He carries an inhaler because of his asthma.",
    "exampleTranslationJa": "彼はぜんそくのため吸入器を持ち歩いている。"
  },
  {
    "id": "hairline",
    "word": "hairline",
    "level": "B2",
    "partOfSpeech": "名詞・形容詞",
    "meaningsJa": [
      "髪の生え際",
      "(ひびが)ごく細い"
    ],
    "pronunciation": "/ˈhɛɹˌɫaɪn/",
    "exampleSentence": "The X-ray showed a hairline fracture.",
    "exampleTranslationJa": "レントゲンで細いひびが見つかった。"
  },
  {
    "id": "flush",
    "word": "flush",
    "level": "B2",
    "partOfSpeech": "動詞・名詞",
    "meaningsJa": [
      "(トイレの水を)流す",
      "ほてり、紅潮"
    ],
    "pronunciation": "/ˈfɫəʃ/",
    "exampleSentence": "Many women experience hot flushes during the menopause.",
    "exampleTranslationJa": "多くの女性は更年期にほてりを経験する。"
  },
  {
    "id": "scurry",
    "word": "scurry",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "ちょこちょこ走る、急いで動く"
    ],
    "pronunciation": "/ˈskɝi/",
    "exampleSentence": "A black beetle scurried under the log.",
    "exampleTranslationJa": "黒い甲虫が丸太の下へ走り込んだ。"
  },
  {
    "id": "hoot",
    "word": "hoot",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(フクロウが)ホーホー鳴く",
      "(警笛を)鳴らす"
    ],
    "pronunciation": "/ˈhut/",
    "exampleSentence": "An owl hooted somewhere in the dark wood.",
    "exampleTranslationJa": "暗い森のどこかでフクロウが鳴いた。"
  },
  {
    "id": "glide",
    "word": "glide",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "滑るように進む"
    ],
    "pronunciation": "/ˈɡɫaɪd/",
    "exampleSentence": "Two swans glided across the still lake.",
    "exampleTranslationJa": "2羽のハクチョウが静かな湖を滑るように進んだ。"
  },
  {
    "id": "huddle",
    "word": "huddle",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "身を寄せ合う、集まる"
    ],
    "pronunciation": "/ˈhədəɫ/",
    "exampleSentence": "Penguins huddle together to keep warm.",
    "exampleTranslationJa": "ペンギンは体を寄せ合って暖をとる。"
  },
  {
    "id": "dart",
    "word": "dart",
    "level": "B2",
    "partOfSpeech": "動詞・名詞",
    "meaningsJa": [
      "さっと動く、突進する",
      "投げ矢"
    ],
    "pronunciation": "/ˈdɑɹt/",
    "exampleSentence": "A lizard darted across the hot stone.",
    "exampleTranslationJa": "トカゲが熱い石の上をさっと横切った。"
  },
  {
    "id": "curl",
    "word": "curl",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "丸まる、巻く"
    ],
    "pronunciation": "/ˈkɝɫ/",
    "exampleSentence": "A hedgehog curled into a ball when we approached.",
    "exampleTranslationJa": "近づくとハリネズミは丸くなった。"
  },
  {
    "id": "wade",
    "word": "wade",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(水の中を)歩いて渡る"
    ],
    "pronunciation": "/ˈweɪd/",
    "exampleSentence": "The children waded across the shallow creek.",
    "exampleTranslationJa": "子どもたちは浅い小川を歩いて渡った。"
  },
  {
    "id": "payslip",
    "word": "payslip",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "給与明細"
    ],
    "pronunciation": "/ˈpeɪˌsɫɪp/",
    "exampleSentence": "Tax deductions are shown on your payslip.",
    "exampleTranslationJa": "税の控除は給与明細に示されている。"
  },
  {
    "id": "takeaway",
    "word": "takeaway",
    "level": "B1",
    "partOfSpeech": "名詞・形容詞",
    "meaningsJa": [
      "持ち帰り料理(英)",
      "持ち帰り用の"
    ],
    "pronunciation": "/ˈteɪkəˌweɪ/",
    "exampleSentence": "They spend too much on takeaway food.",
    "exampleTranslationJa": "彼らは持ち帰りの食べ物に使いすぎている。"
  },
  {
    "id": "rot",
    "word": "rot",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "腐る"
    ],
    "pronunciation": "/ˈɹɑt/",
    "exampleSentence": "The rope is made of nylon and does not rot.",
    "exampleTranslationJa": "そのロープはナイロン製で腐らない。"
  },
  {
    "id": "strait",
    "word": "strait",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "海峡"
    ],
    "pronunciation": "/ˈstɹeɪt/",
    "exampleSentence": "The ferry crosses the strait four times a day.",
    "exampleTranslationJa": "そのフェリーは1日4回、海峡を渡る。"
  },
  {
    "id": "pony",
    "word": "pony",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ポニー(小型の馬)"
    ],
    "pronunciation": "/ˈpoʊˌni/",
    "exampleSentence": "The pony trotted around the field.",
    "exampleTranslationJa": "その子馬は野原を速足で回った。"
  },
  {
    "id": "unnoticed",
    "word": "unnoticed",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "気づかれない"
    ],
    "pronunciation": "/ənˈnoʊtɪst/",
    "exampleSentence": "Her selfless work in the shelter went unnoticed.",
    "exampleTranslationJa": "避難所での彼女の無私の働きは気づかれずにいた。"
  },
  {
    "id": "scammer",
    "word": "scammer",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "詐欺師"
    ],
    "pronunciation": "/ˈskæmɚ/",
    "exampleSentence": "Scammers target gullible people online.",
    "exampleTranslationJa": "詐欺師はネット上でだまされやすい人を狙う。"
  },
  {
    "id": "unseen",
    "word": "unseen",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "目に見えない、気づかれない"
    ],
    "pronunciation": "/ənˈsin/",
    "exampleSentence": "Early scientists postulated the existence of an unseen force.",
    "exampleTranslationJa": "初期の科学者は目に見えない力の存在を仮定した。"
  },
  {
    "id": "pandemic",
    "word": "pandemic",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(病気の)世界的大流行、パンデミック"
    ],
    "pronunciation": "/pænˈdɛmɪk/",
    "exampleSentence": "Delivery apps have proliferated since the pandemic.",
    "exampleTranslationJa": "配達アプリは感染症流行以来、急増した。"
  },
  {
    "id": "dvd",
    "word": "DVD",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "DVD"
    ],
    "pronunciation": "/ˌdiːviːˈdiː/",
    "exampleSentence": "Streaming has supplanted the DVD.",
    "exampleTranslationJa": "ストリーミングがDVDに取って代わった。"
  },
  {
    "id": "buyer",
    "word": "buyer",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "買い手、購入者"
    ],
    "pronunciation": "/ˈbaɪɝ/",
    "exampleSentence": "Many buyers opt for the cheaper model.",
    "exampleTranslationJa": "多くの買い手は安いほうの型を選ぶ。"
  },
  {
    "id": "frustrate",
    "word": "frustrate",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "いらだたせる",
      "(計画などを)妨げる"
    ],
    "pronunciation": "/ˈfɹəsˌtɹeɪt/",
    "exampleSentence": "The rigidity of the system frustrates staff.",
    "exampleTranslationJa": "制度の融通のきかなさが職員をいらだたせている。"
  },
  {
    "id": "shopper",
    "word": "shopper",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "買い物客"
    ],
    "pronunciation": "/ˈʃɑpɝ/",
    "exampleSentence": "The market was bustling with shoppers.",
    "exampleTranslationJa": "市場は買い物客でにぎわっていた。"
  },
  {
    "id": "adjective",
    "word": "adjective",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "形容詞"
    ],
    "pronunciation": "/ˈædʒɪktɪv/",
    "exampleSentence": "The suffix -ness turns an adjective into a noun.",
    "exampleTranslationJa": "接尾辞 -ness は形容詞を名詞に変える。"
  },
  {
    "id": "noun",
    "word": "noun",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "名詞"
    ],
    "pronunciation": "/ˈnaʊn/",
    "exampleSentence": "The suffix -ness turns an adjective into a noun.",
    "exampleTranslationJa": "接尾辞 -ness は形容詞を名詞に変える。"
  },
  {
    "id": "baton",
    "word": "baton",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(指揮者の)指揮棒",
      "バトン"
    ],
    "pronunciation": "/ˈbæˌtɑn/",
    "exampleSentence": "The conductor raised his baton.",
    "exampleTranslationJa": "指揮者は指揮棒を上げた。"
  },
  {
    "id": "ovation",
    "word": "ovation",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "大喝采(standing ovation でスタンディングオベーション)"
    ],
    "pronunciation": "/oʊˈveɪʃən/",
    "exampleSentence": "The soloist received a standing ovation.",
    "exampleTranslationJa": "その独奏者は総立ちの喝采を受けた。"
  },
  {
    "id": "toxin",
    "word": "toxin",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "毒素"
    ],
    "pronunciation": "/ˈtɑksən/",
    "exampleSentence": "Toxins build up as you move up the food chain.",
    "exampleTranslationJa": "食物連鎖の上にいくほど毒素がたまる。"
  },
  {
    "id": "pilgrim",
    "word": "pilgrim",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "巡礼者"
    ],
    "pronunciation": "/ˈpɪɫɡɹəm/",
    "exampleSentence": "Pilgrims still visit the shrine every spring.",
    "exampleTranslationJa": "巡礼者は今も毎春その聖地を訪れる。"
  },
  {
    "id": "goalless",
    "word": "goalless",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "無得点の"
    ],
    "pronunciation": "/ˈɡoʊɫɫəs/",
    "exampleSentence": "The match ended in a goalless draw.",
    "exampleTranslationJa": "その試合は0対0の引き分けに終わった。"
  },
  {
    "id": "canopy",
    "word": "canopy",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(森の)林冠",
      "天蓋、ひさし"
    ],
    "pronunciation": "/ˈkænəpi/",
    "exampleSentence": "Light cannot penetrate the thick canopy.",
    "exampleTranslationJa": "光はその厚い樹冠を貫けない。"
  },
  {
    "id": "upward",
    "word": "upward",
    "level": "B2",
    "partOfSpeech": "副詞・形容詞",
    "meaningsJa": [
      "上へ、上向きに",
      "上向きの"
    ],
    "pronunciation": "/ˈəpwɝd/",
    "exampleSentence": "Rising demand propels the price upward.",
    "exampleTranslationJa": "需要の高まりが価格を押し上げる。"
  },
  {
    "id": "thirst",
    "word": "thirst",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "のどの渇き",
      "渇望"
    ],
    "pronunciation": "/ˈθɝst/",
    "exampleSentence": "Water is the only thing that quenches thirst properly.",
    "exampleTranslationJa": "渇きをきちんといやすのは水だけだ。"
  },
  {
    "id": "throne",
    "word": "throne",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "王座、王位"
    ],
    "pronunciation": "/ˈθɹoʊn/",
    "exampleSentence": "He renounced his claim to the throne.",
    "exampleTranslationJa": "彼は王位への権利を放棄した。"
  },
  {
    "id": "rewire",
    "word": "rewire",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "配線をやり直す"
    ],
    "pronunciation": "/ɹiˈwaɪɝ/",
    "exampleSentence": "An electrician rewired the whole flat.",
    "exampleTranslationJa": "電気工が部屋全体を配線し直した。"
  },
  {
    "id": "greed",
    "word": "greed",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "強欲、貪欲"
    ],
    "pronunciation": "/ˈɡɹid/",
    "exampleSentence": "Greed was his downfall.",
    "exampleTranslationJa": "強欲が彼の身を滅ぼした。"
  },
  {
    "id": "innocence",
    "word": "innocence",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "無罪",
      "無邪気"
    ],
    "pronunciation": "/ˈɪnəsəns/",
    "exampleSentence": "There is a presumption of innocence.",
    "exampleTranslationJa": "無罪の推定がある。"
  },
  {
    "id": "lump",
    "word": "lump",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "塊",
      "こぶ、しこり"
    ],
    "pronunciation": "/ˈɫəmp/",
    "exampleSentence": "The lump turned out to be benign.",
    "exampleTranslationJa": "そのしこりは良性だった。"
  },
  {
    "id": "moorland",
    "word": "moorland",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "荒れ野、荒野"
    ],
    "pronunciation": "/ˈmʊɹˌɫænd/",
    "exampleSentence": "They crossed a desolate stretch of moorland.",
    "exampleTranslationJa": "彼らは荒涼とした荒れ野を横切った。"
  },
  {
    "id": "amuse",
    "word": "amuse",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "楽しませる、面白がらせる"
    ],
    "pronunciation": "/əmˈjuz/",
    "exampleSentence": "Her eccentric habits amused the neighbours.",
    "exampleTranslationJa": "彼女の風変わりな習慣は近所を面白がらせた。"
  },
  {
    "id": "untrue",
    "word": "untrue",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "真実でない、うその"
    ],
    "pronunciation": "/ənˈtɹu/",
    "exampleSentence": "The rumour was malicious and untrue.",
    "exampleTranslationJa": "そのうわさは悪意があり事実でもなかった。"
  },
  {
    "id": "nineteenth",
    "word": "nineteenth",
    "level": "A2",
    "partOfSpeech": "形容詞・名詞",
    "meaningsJa": [
      "19番目の",
      "19番目"
    ],
    "pronunciation": "/ˈnaɪnˈtinθ/",
    "exampleSentence": "He quoted an obscure nineteenth-century poet.",
    "exampleTranslationJa": "彼はあまり知られていない19世紀の詩人を引用した。"
  },
  {
    "id": "overheat",
    "word": "overheat",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "過熱する、熱くなりすぎる"
    ],
    "pronunciation": "/ˈoʊvɝˌhit/",
    "exampleSentence": "This model is prone to overheating.",
    "exampleTranslationJa": "この機種は過熱しやすい。"
  },
  {
    "id": "null",
    "word": "null",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "無効の(null and void で法的に無効な)"
    ],
    "pronunciation": "/ˈnəɫ/",
    "exampleSentence": "The contract is null and void.",
    "exampleTranslationJa": "その契約は無効だ。"
  },
  {
    "id": "backlog",
    "word": "backlog",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "未処理分、たまった仕事"
    ],
    "pronunciation": "/ˈbæˌkɫɑɡ/",
    "exampleSentence": "We need to get to grips with the backlog.",
    "exampleTranslationJa": "たまった仕事に本気で取り組む必要がある。"
  },
  {
    "id": "midwinter",
    "word": "midwinter",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "真冬"
    ],
    "pronunciation": "/ˈmɪdˈwɪntɝ/",
    "exampleSentence": "The boiler broke down in midwinter.",
    "exampleTranslationJa": "真冬に給湯器が壊れた。"
  },
  {
    "id": "ember",
    "word": "ember",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "燃えさし、残り火"
    ],
    "pronunciation": "/ˈɛmbɝ/",
    "exampleSentence": "Embers glow in the fireplace.",
    "exampleTranslationJa": "暖炉で残り火がぼうっと光っている。"
  },
  {
    "id": "oncoming",
    "word": "oncoming",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "近づいてくる、対向の"
    ],
    "pronunciation": "/ˈɔnˌkəmɪŋ/",
    "exampleSentence": "Oncoming headlights dazzled him.",
    "exampleTranslationJa": "対向車のヘッドライトが彼の目をくらませた。"
  },
  {
    "id": "untouched",
    "word": "untouched",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "手つかずの、元のままの"
    ],
    "pronunciation": "/ənˈtətʃt/",
    "exampleSentence": "They found an untouched tomb in the valley.",
    "exampleTranslationJa": "彼らは谷で手つかずの墓を発見した。"
  },
  {
    "id": "sixteenth",
    "word": "sixteenth",
    "level": "A2",
    "partOfSpeech": "形容詞・名詞",
    "meaningsJa": [
      "16番目の",
      "16番目"
    ],
    "pronunciation": "/ˈsɪkˈstinθ/",
    "exampleSentence": "The building dates from the sixteenth century.",
    "exampleTranslationJa": "その建物は16世紀のものだ。"
  },
  {
    "id": "generator",
    "word": "generator",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "発電機"
    ],
    "pronunciation": "/ˈdʒɛnɝˌeɪtɝ/",
    "exampleSentence": "He fires up the generator every morning.",
    "exampleTranslationJa": "彼は毎朝、発電機を始動させる。"
  },
  {
    "id": "evasion",
    "word": "evasion",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "回避",
      "脱税(tax evasion)"
    ],
    "pronunciation": "/iˈveɪʒən/",
    "exampleSentence": "Tax avoidance is legal; tax evasion is not.",
    "exampleTranslationJa": "節税は合法だが、脱税は違法だ。"
  },
  {
    "id": "waver",
    "word": "waver",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "揺らぐ、迷う"
    ],
    "pronunciation": "/ˈweɪvɝ/",
    "exampleSentence": "Her devotion to the cause never wavered.",
    "exampleTranslationJa": "その大義への彼女の献身は揺るがなかった。"
  },
  {
    "id": "unexplained",
    "word": "unexplained",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "説明のつかない、原因不明の"
    ],
    "pronunciation": "/ˌənɪksˈpɫeɪnd/",
    "exampleSentence": "The disappearance remains unexplained.",
    "exampleTranslationJa": "その失踪はいまだ説明がついていない。"
  },
  {
    "id": "flattery",
    "word": "flattery",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "お世辞、へつらい"
    ],
    "pronunciation": "/ˈfɫætɝi/",
    "exampleSentence": "Imitation is the sincerest form of flattery.",
    "exampleTranslationJa": "模倣は最も誠実なお世辞である。"
  },
  {
    "id": "measles",
    "word": "measles",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "はしか"
    ],
    "pronunciation": "/ˈmizəɫz/",
    "exampleSentence": "Inoculation against measles is routine.",
    "exampleTranslationJa": "はしかの予防接種は日常的に行われる。"
  },
  {
    "id": "resent",
    "word": "resent",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "腹立たしく思う、憤慨する"
    ],
    "pronunciation": "/ɹiˈzɛnt/",
    "exampleSentence": "She resented the intrusion into her private life.",
    "exampleTranslationJa": "彼女は私生活への立ち入りに憤慨した。"
  },
  {
    "id": "pending",
    "word": "pending",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "未決定の、保留中の"
    ],
    "pronunciation": "/ˈpɛndɪŋ/",
    "exampleSentence": "Ratification of the treaty is still pending.",
    "exampleTranslationJa": "その条約の批准はまだ保留中だ。"
  },
  {
    "id": "hormone",
    "word": "hormone",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ホルモン"
    ],
    "pronunciation": "/ˈhɔɹˌmoʊn/",
    "exampleSentence": "The gland controls the secretion of hormones.",
    "exampleTranslationJa": "その腺はホルモンの分泌を調節する。"
  },
  {
    "id": "outlaw",
    "word": "outlaw",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "法律で禁止する"
    ],
    "pronunciation": "/ˈaʊtˌɫɔ/",
    "exampleSentence": "Racial segregation was outlawed in 1964.",
    "exampleTranslationJa": "人種隔離は1964年に違法とされた。"
  },
  {
    "id": "analytical",
    "word": "analytical",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "分析的な"
    ],
    "pronunciation": "/ˌænəˈɫɪtɪkəɫ/",
    "exampleSentence": "The report is descriptive rather than analytical.",
    "exampleTranslationJa": "その報告書は分析的というより記述的だ。"
  },
  {
    "id": "advisory",
    "word": "advisory",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "助言の、勧告の"
    ],
    "pronunciation": "/ædˈvaɪzɝi/",
    "exampleSentence": "The guidance is advisory, not prescriptive.",
    "exampleTranslationJa": "その指針は助言であって指示ではない。"
  },
  {
    "id": "overpriced",
    "word": "overpriced",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "値段が高すぎる"
    ],
    "pronunciation": "/ˈoʊvɝˌpɹaɪst/",
    "exampleSentence": "The menu is pretentious and overpriced.",
    "exampleTranslationJa": "そのメニューは気取っていて高すぎる。"
  },
  {
    "id": "understandable",
    "word": "understandable",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "理解できる、もっともな"
    ],
    "pronunciation": "/ˌəndɝˈstændəbəɫ/",
    "exampleSentence": "The mistake was understandable and excusable.",
    "exampleTranslationJa": "その誤りは無理もないもので、許されるものだった。"
  },
  {
    "id": "islander",
    "word": "islander",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "島民"
    ],
    "pronunciation": "/ˈaɪɫəndɝ/",
    "exampleSentence": "The islanders were extremely hospitable.",
    "exampleTranslationJa": "島の人々はきわめてもてなしがよかった。"
  },
  {
    "id": "heron",
    "word": "heron",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "サギ(鳥)"
    ],
    "pronunciation": "/ˈhɛɹən/",
    "exampleSentence": "The heron stood motionless in the water.",
    "exampleTranslationJa": "サギは水の中で身動きせず立っていた。"
  },
  {
    "id": "colourless",
    "word": "colourless",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "無色の"
    ],
    "pronunciation": "/ˈkəɫɚɫəs/",
    "exampleSentence": "The gas is colourless and odourless.",
    "exampleTranslationJa": "そのガスは無色無臭だ。"
  },
  {
    "id": "inaction",
    "word": "inaction",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "何もしないこと、無策"
    ],
    "pronunciation": "/ˌɪˈnækʃən/",
    "exampleSentence": "The report criticises governmental inaction.",
    "exampleTranslationJa": "その報告は政府の不作為を批判している。"
  },
  {
    "id": "latecomer",
    "word": "latecomer",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "遅れて来た人、遅刻者"
    ],
    "pronunciation": "/ˈleɪtˌkʌmɚ/",
    "exampleSentence": "He is a habitual latecomer.",
    "exampleTranslationJa": "彼は常習的な遅刻者だ。"
  },
  {
    "id": "transcription",
    "word": "transcription",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "書き起こし、文字化",
      "(発音の)表記"
    ],
    "pronunciation": "/ˌtɹænsˈkɹɪpʃən/",
    "exampleSentence": "The dictionary gives a phonetic transcription.",
    "exampleTranslationJa": "その辞書は発音表記を載せている。"
  },
  {
    "id": "substantive",
    "word": "substantive",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "実質的な、本質的な"
    ],
    "pronunciation": "/ˈsəbstəntɪv/",
    "exampleSentence": "The changes are stylistic rather than substantive.",
    "exampleTranslationJa": "その変更は中身ではなく文体上のものだ。"
  },
  {
    "id": "tinge",
    "word": "tinge",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(かすかな)色合い、気味"
    ],
    "pronunciation": "/ˈtɪndʒ/",
    "exampleSentence": "The water had a greenish tinge.",
    "exampleTranslationJa": "その水は緑がかった色合いをしていた。"
  },
  {
    "id": "lava",
    "word": "lava",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "溶岩"
    ],
    "pronunciation": "/ˈɫɑvə/",
    "exampleSentence": "The lava solidified into black rock.",
    "exampleTranslationJa": "溶岩は固まって黒い岩になった。"
  },
  {
    "id": "gust",
    "word": "gust",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "突風"
    ],
    "pronunciation": "/ˈɡəst/",
    "exampleSentence": "A gust dislodged the tile.",
    "exampleTranslationJa": "突風が屋根瓦をはがした。"
  },
  {
    "id": "false",
    "word": "false",
    "level": "A2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "誤った、正しくない",
      "偽の"
    ],
    "pronunciation": "/ˈfɔɫs/",
    "exampleSentence": "He was disqualified for a false start.",
    "exampleTranslationJa": "彼はフライングで失格になった。"
  },
  {
    "id": "inhale",
    "word": "inhale",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(息を)吸い込む"
    ],
    "pronunciation": "/ˌɪnˈheɪɫ/",
    "exampleSentence": "Inhale slowly, then exhale.",
    "exampleTranslationJa": "ゆっくり吸って、それから吐いてください。"
  },
  {
    "id": "advert",
    "word": "advert",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "広告(英)"
    ],
    "pronunciation": "/ˈædvɝt/",
    "exampleSentence": "The advert may mislead consumers.",
    "exampleTranslationJa": "その広告は消費者を誤解させかねない。"
  },
  {
    "id": "intruder",
    "word": "intruder",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "侵入者"
    ],
    "pronunciation": "/ˌɪnˈtɹudɝ/",
    "exampleSentence": "Two staff overpowered the intruder.",
    "exampleTranslationJa": "職員2人が侵入者を取り押さえた。"
  },
  {
    "id": "habitation",
    "word": "habitation",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "居住"
    ],
    "pronunciation": "/ˌhæbəˈteɪʃən/",
    "exampleSentence": "The house was declared unfit for habitation.",
    "exampleTranslationJa": "その家は居住に適さないと判定された。"
  },
  {
    "id": "unprepared",
    "word": "unprepared",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "準備ができていない"
    ],
    "pronunciation": "/ˌənpɹiˈpɛɹd/",
    "exampleSentence": "They were unprepared for parenthood.",
    "exampleTranslationJa": "彼らは親になる準備ができていなかった。"
  },
  {
    "id": "youthful",
    "word": "youthful",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "若々しい、若者らしい"
    ],
    "pronunciation": "/ˈjuθfəɫ/",
    "exampleSentence": "Youthful idealism drove the movement.",
    "exampleTranslationJa": "若者の理想主義がその運動を動かした。"
  },
  {
    "id": "gritty",
    "word": "gritty",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "ありのままの、厳しい現実を描いた",
      "砂だらけの"
    ],
    "pronunciation": "/ˈɡɹɪti/",
    "exampleSentence": "The film is praised for its gritty realism.",
    "exampleTranslationJa": "その映画は生々しい写実性で評価されている。"
  },
  {
    "id": "stag",
    "word": "stag",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "雄ジカ"
    ],
    "pronunciation": "/ˈstæɡ/",
    "exampleSentence": "The stag had huge antlers.",
    "exampleTranslationJa": "その雄ジカは巨大な角を持っていた。"
  },
  {
    "id": "twitch",
    "word": "twitch",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "ぴくぴく動かす、ぴくっと動く"
    ],
    "pronunciation": "/ˈtwɪtʃ/",
    "exampleSentence": "The cat twitched its whiskers.",
    "exampleTranslationJa": "猫はひげをぴくりと動かした。"
  },
  {
    "id": "hen",
    "word": "hen",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "めんどり"
    ],
    "pronunciation": "/ˈhɛn/",
    "exampleSentence": "The hen was followed by six little chicks.",
    "exampleTranslationJa": "めんどりのあとを6羽の小さなひよこがついて歩いた。"
  },
  {
    "id": "heap",
    "word": "heap",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(積み重なった)山"
    ],
    "pronunciation": "/ˈhip/",
    "exampleSentence": "She adds vegetable peel to the compost heap.",
    "exampleTranslationJa": "彼女は野菜の皮を堆肥の山に加える。"
  },
  {
    "id": "doze",
    "word": "doze",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "うたた寝する、まどろむ"
    ],
    "pronunciation": "/ˈdoʊz/",
    "exampleSentence": "She dozed in a deckchair on the beach.",
    "exampleTranslationJa": "彼女は浜辺のデッキチェアでうとうとした。"
  },
  {
    "id": "mare",
    "word": "mare",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "雌馬"
    ],
    "pronunciation": "/ˈmɛɹ/",
    "exampleSentence": "The mare and her foal stood in the field.",
    "exampleTranslationJa": "母馬と子馬が野原に立っていた。"
  },
  {
    "id": "crunch",
    "word": "crunch",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "ザクザク音を立てる",
      "ばりばりかむ"
    ],
    "pronunciation": "/ˈkɹəntʃ/",
    "exampleSentence": "The car crunched over the gravel drive.",
    "exampleTranslationJa": "車が砂利敷きの私道をじゃりじゃりと進んだ。"
  },
  {
    "id": "silkworm",
    "word": "silkworm",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "カイコ"
    ],
    "pronunciation": "/ˈsɪɫkwɝm/",
    "exampleSentence": "Silkworms feed on mulberry leaves.",
    "exampleTranslationJa": "カイコはクワの葉を食べる。"
  },
  {
    "id": "riverbank",
    "word": "riverbank",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "川岸、土手"
    ],
    "pronunciation": "/ˈɹɪvɝˌbæŋk/",
    "exampleSentence": "Tall reeds grew along the riverbank.",
    "exampleTranslationJa": "川岸に背の高いアシが生えていた。"
  },
  {
    "id": "navy",
    "word": "navy",
    "level": "B1",
    "partOfSpeech": "形容詞・名詞",
    "meaningsJa": [
      "濃紺の",
      "海軍"
    ],
    "pronunciation": "/ˈneɪvi/",
    "exampleSentence": "He wears a navy blazer to work.",
    "exampleTranslationJa": "彼は紺のブレザーを着て仕事に行く。"
  },
  {
    "id": "pickled",
    "word": "pickled",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "酢漬けの、塩漬けの"
    ],
    "pronunciation": "/ˈpɪkəɫd/",
    "exampleSentence": "We ate pickled herring with boiled potatoes.",
    "exampleTranslationJa": "私たちはゆでたじゃがいもと一緒にニシンの酢漬けを食べた。"
  },
  {
    "id": "drugstore",
    "word": "drugstore",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ドラッグストア、薬局(米)"
    ],
    "pronunciation": "/ˈdɹəɡˌstɔɹ/",
    "exampleSentence": "He bought deodorant at the drugstore.",
    "exampleTranslationJa": "彼はドラッグストアで制汗剤を買った。"
  },
  {
    "id": "skeleton",
    "word": "skeleton",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "骨格、骸骨"
    ],
    "pronunciation": "/ˈskɛɫətən/",
    "exampleSentence": "The museum has a huge dinosaur skeleton.",
    "exampleTranslationJa": "その博物館には巨大な恐竜の骨格がある。"
  },
  {
    "id": "coral-reef",
    "word": "coral reef",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "サンゴ礁"
    ],
    "pronunciation": "/ˈkɔɹəɫ ˈɹiːf/",
    "exampleSentence": "They went diving near the coral reef.",
    "exampleTranslationJa": "彼らはサンゴ礁の近くでダイビングをした。"
  },
  {
    "id": "wag",
    "word": "wag",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(しっぽを)振る"
    ],
    "pronunciation": "/ˈwæɡ/",
    "exampleSentence": "The dog wagged its tail at the door.",
    "exampleTranslationJa": "その犬は戸口でしっぽを振った。"
  },
  {
    "id": "irregular",
    "word": "irregular",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "不規則な",
      "変則的な"
    ],
    "pronunciation": "/ˌɪˈɹɛɡjəɫɝ/",
    "exampleSentence": "We had a short quiz on irregular verbs today.",
    "exampleTranslationJa": "今日は不規則動詞の短い小テストがあった。"
  },
  {
    "id": "snooze",
    "word": "snooze",
    "level": "B2",
    "partOfSpeech": "動詞・名詞",
    "meaningsJa": [
      "うたた寝する",
      "(目覚まし時計の)スヌーズ"
    ],
    "pronunciation": "/ˈsnuz/",
    "exampleSentence": "He hits the snooze button every morning.",
    "exampleTranslationJa": "彼は毎朝スヌーズボタンを押す。"
  },
  {
    "id": "inn",
    "word": "inn",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "宿屋、小さなホテル"
    ],
    "pronunciation": "/ˈɪn/",
    "exampleSentence": "We enjoyed a hearty breakfast at the inn.",
    "exampleTranslationJa": "私たちは旅館でボリュームのある朝食を楽しみました。"
  },
  {
    "id": "scramble",
    "word": "scramble",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(卵を)かき混ぜて焼く",
      "よじ登る、急いで動く"
    ],
    "pronunciation": "/ˈskɹæmbəɫ/",
    "exampleSentence": "Scramble the eggs over low heat.",
    "exampleTranslationJa": "弱火で卵を炒り卵にしてください。"
  },
  {
    "id": "cloudy",
    "word": "cloudy",
    "level": "A1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "曇った"
    ],
    "pronunciation": "/ˈkɫaʊdi/",
    "exampleSentence": "The cloudy sky made the room dark.",
    "exampleTranslationJa": "曇り空で部屋が暗くなった。"
  },
  {
    "id": "attendant",
    "word": "attendant",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "係員、接客係(flight attendant で客室乗務員)"
    ],
    "pronunciation": "/əˈtɛndənt/",
    "exampleSentence": "The flight attendant brought some water.",
    "exampleTranslationJa": "客室乗務員が水を持ってきてくれました。"
  },
  {
    "id": "memorize",
    "word": "memorize",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "暗記する"
    ],
    "pronunciation": "/ˈmɛmɝˌaɪz/",
    "exampleSentence": "I memorize new words every morning.",
    "exampleTranslationJa": "私は毎朝新しい単語を覚える。"
  },
  {
    "id": "runny",
    "word": "runny",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "(鼻水が)出る",
      "(液状で)ゆるい"
    ],
    "pronunciation": "/ˈɹəni/",
    "exampleSentence": "The child has a runny nose.",
    "exampleTranslationJa": "その子は鼻水が出ています。"
  },
  {
    "id": "crusty",
    "word": "crusty",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "(パンの)皮がパリッとした"
    ],
    "pronunciation": "/ˈkɹəsti/",
    "exampleSentence": "We bought a crusty loaf at the bakery.",
    "exampleTranslationJa": "私たちはパン屋で皮がパリッとしたパンを買いました。"
  },
  {
    "id": "backache",
    "word": "backache",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "腰痛、背中の痛み"
    ],
    "pronunciation": "/ˈbæˌkeɪk/",
    "exampleSentence": "My father has a backache.",
    "exampleTranslationJa": "父は腰が痛いです。"
  },
  {
    "id": "grandpa",
    "word": "grandpa",
    "level": "A1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "おじいちゃん"
    ],
    "pronunciation": "/ˈɡɹændˌpɑ/",
    "exampleSentence": "Grandpa stays active every day.",
    "exampleTranslationJa": "祖父は毎日活動的に過ごしています。"
  },
  {
    "id": "lag",
    "word": "lag",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(時間の)遅れ、ずれ(jet lag で時差ぼけ)"
    ],
    "pronunciation": "/ˈɫæɡ/",
    "exampleSentence": "I still have jet lag.",
    "exampleTranslationJa": "私はまだ時差ぼけがあります。"
  },
  {
    "id": "declutter",
    "word": "declutter",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(不要な物を)片付ける、整理する"
    ],
    "pronunciation": "/diˈkɫʌtɚ/",
    "exampleSentence": "She decluttered the room in a day.",
    "exampleTranslationJa": "彼女は一日で部屋を整理整頓しました。"
  },
  {
    "id": "dental-floss",
    "word": "dental floss",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "デンタルフロス、歯間糸"
    ],
    "pronunciation": "/ˈdɛntəɫ ˈfɫɑs/",
    "exampleSentence": "I use dental floss every night.",
    "exampleTranslationJa": "私は毎晩デンタルフロスを使う。"
  },
  {
    "id": "nickname",
    "word": "nickname",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "あだ名、愛称"
    ],
    "pronunciation": "/ˈnɪkˌneɪm/",
    "exampleSentence": "I go by a nickname at work.",
    "exampleTranslationJa": "職場ではあだ名で通している。"
  },
  {
    "id": "crouton",
    "word": "crouton",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "クルトン"
    ],
    "pronunciation": "/ˈkɹutən/",
    "exampleSentence": "Add some croutons before serving.",
    "exampleTranslationJa": "出す前にクルトンを加えてください。"
  },
  {
    "id": "fluff",
    "word": "fluff",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "ふっくらさせる"
    ],
    "pronunciation": "/ˈfɫəf/",
    "exampleSentence": "She fluffed the pillows before bed.",
    "exampleTranslationJa": "彼女は寝る前に枕をふかふかにしました。"
  },
  {
    "id": "brew",
    "word": "brew",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(コーヒー・紅茶を)いれる",
      "醸造する"
    ],
    "pronunciation": "/ˈbɹu/",
    "exampleSentence": "He brewed a pot of coffee.",
    "exampleTranslationJa": "彼はコーヒーを1ポットいれた。"
  },
  {
    "id": "contactless",
    "word": "contactless",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "非接触型の"
    ],
    "pronunciation": "/ˈkɑnˌtæktɫəs/",
    "exampleSentence": "The shop accepts contactless payment.",
    "exampleTranslationJa": "その店は非接触決済に対応しています。"
  },
  {
    "id": "unload",
    "word": "unload",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(荷物を)降ろす、取り出す"
    ],
    "pronunciation": "/ənˈɫoʊd/",
    "exampleSentence": "I unload the dishwasher each morning.",
    "exampleTranslationJa": "私は毎朝食洗機から食器を出します。"
  },
  {
    "id": "agony",
    "word": "agony",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "激しい苦痛"
    ],
    "pronunciation": "/ˈæɡəni/",
    "exampleSentence": "He was in agony after the fall.",
    "exampleTranslationJa": "転んで彼はひどく苦しんでいました。"
  },
  {
    "id": "upfront",
    "word": "upfront",
    "level": "B2",
    "partOfSpeech": "副詞",
    "meaningsJa": [
      "前払いで、前もって"
    ],
    "pronunciation": "/ˈəpˌfɹənt/",
    "exampleSentence": "I paid in full upfront.",
    "exampleTranslationJa": "前払いで全額支払いました。"
  },
  {
    "id": "retake",
    "word": "retake",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "再受験する、取り直す"
    ],
    "pronunciation": "/ˈɹiˈteɪk/",
    "exampleSentence": "He retook an exam last month.",
    "exampleTranslationJa": "彼は先月再試験を受けた。"
  },
  {
    "id": "nosebleed",
    "word": "nosebleed",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "鼻血"
    ],
    "pronunciation": "/ˈnoʊzˌbɫid/",
    "exampleSentence": "My son had a nosebleed at school.",
    "exampleTranslationJa": "息子は学校で鼻血を出しました。"
  },
  {
    "id": "midsummer",
    "word": "midsummer",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "真夏"
    ],
    "pronunciation": "/ˈmɪdˈsəmɝ/",
    "exampleSentence": "The midsummer heat made everyone tired.",
    "exampleTranslationJa": "真夏の暑さで皆が疲れた。"
  },
  {
    "id": "pilates",
    "word": "Pilates",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ピラティス"
    ],
    "pronunciation": "/pɪˈɫɑtiz/",
    "exampleSentence": "My mother does Pilates twice a week.",
    "exampleTranslationJa": "母は週に2回ピラティスをします。"
  },
  {
    "id": "stain",
    "word": "stain",
    "level": "B1",
    "partOfSpeech": "名詞・動詞",
    "meaningsJa": [
      "しみ、汚れ",
      "しみをつける"
    ],
    "pronunciation": "/ˈsteɪn/",
    "exampleSentence": "This soap removes the stain easily.",
    "exampleTranslationJa": "この石鹸は染みを簡単に取ります。"
  },
  {
    "id": "sandy",
    "word": "sandy",
    "level": "A2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "砂の、砂地の"
    ],
    "pronunciation": "/ˈsændi/",
    "exampleSentence": "The children played on the sandy beach.",
    "exampleTranslationJa": "子どもたちは砂浜で遊んだ。"
  },
  {
    "id": "darts",
    "word": "darts",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ダーツ(ゲーム)"
    ],
    "pronunciation": "/ˈdɑɹts/",
    "exampleSentence": "Let me have a go at darts.",
    "exampleTranslationJa": "ダーツをやってみさせてください。"
  },
  {
    "id": "starry",
    "word": "starry",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "星の多い、星明かりの"
    ],
    "pronunciation": "/ˈstɑˌɹi/",
    "exampleSentence": "It was a clear, starry night.",
    "exampleTranslationJa": "澄んだ星空の夜だった。"
  },
  {
    "id": "grease",
    "word": "grease",
    "level": "B1",
    "partOfSpeech": "動詞・名詞",
    "meaningsJa": [
      "油を塗る",
      "油脂"
    ],
    "pronunciation": "/ˈɡɹis/",
    "exampleSentence": "Grease the pan before adding the batter.",
    "exampleTranslationJa": "生地を入れる前に型に油を塗ってください。"
  },
  {
    "id": "cram",
    "word": "cram",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "詰め込む",
      "一夜漬けで勉強する"
    ],
    "pronunciation": "/ˈkɹæm/",
    "exampleSentence": "She crammed for the exam overnight.",
    "exampleTranslationJa": "彼女は一夜漬けで試験に臨んだ。"
  },
  {
    "id": "teammate",
    "word": "teammate",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "チームメイト"
    ],
    "pronunciation": "/ˈtiˌmeɪt/",
    "exampleSentence": "He passed to a teammate near the goal.",
    "exampleTranslationJa": "彼はゴール近くの味方にパスしました。"
  },
  {
    "id": "dining",
    "word": "dining",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "食事(dining car で食堂車)"
    ],
    "pronunciation": "/ˈdaɪnɪŋ/",
    "exampleSentence": "Lunch is served in the dining car.",
    "exampleTranslationJa": "昼食は食堂車で出されます。"
  },
  {
    "id": "metro",
    "word": "metro",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "地下鉄"
    ],
    "pronunciation": "/ˈmɛˌtɹoʊ/",
    "exampleSentence": "Buy a metro card at the counter.",
    "exampleTranslationJa": "カウンターで地下鉄のカードを買ってください。"
  },
  {
    "id": "gasp",
    "word": "gasp",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "息をのむ、あえぐ"
    ],
    "pronunciation": "/ˈɡæsp/",
    "exampleSentence": "She looked at the clock and gasped.",
    "exampleTranslationJa": "彼女は時計を見て息をのんだ。"
  },
  {
    "id": "errand",
    "word": "errand",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "使い、用事(run an errand で用事を済ませる)"
    ],
    "pronunciation": "/ˈɛɹənd/",
    "exampleSentence": "She ran an errand before lunch.",
    "exampleTranslationJa": "彼女は昼前に用事を済ませた。"
  },
  {
    "id": "rearrange",
    "word": "rearrange",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "並べ替える、配置を変える"
    ],
    "pronunciation": "/ˌɹiɝˈeɪndʒ/",
    "exampleSentence": "We rearranged the furniture last week.",
    "exampleTranslationJa": "私たちは先週家具の配置を変えました。"
  },
  {
    "id": "beep",
    "word": "beep",
    "level": "B1",
    "partOfSpeech": "名詞・動詞",
    "meaningsJa": [
      "ピーという音",
      "ピーと鳴る"
    ],
    "pronunciation": "/ˈbip/",
    "exampleSentence": "Please leave a message after the beep.",
    "exampleTranslationJa": "発信音の後に伝言を残してください。"
  },
  {
    "id": "leaky",
    "word": "leaky",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "漏れる、水漏れのする"
    ],
    "pronunciation": "/ˈɫiki/",
    "exampleSentence": "The leaky faucet keeps me awake.",
    "exampleTranslationJa": "水漏れする蛇口のせいで眠れません。"
  },
  {
    "id": "expiry",
    "word": "expiry",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(期限の)満了(expiry date で有効期限)"
    ],
    "pronunciation": "/ˌɛkˈspaɪɹi/",
    "exampleSentence": "What's the expiry date on this card?",
    "exampleTranslationJa": "このカードの有効期限はいつですか。"
  },
  {
    "id": "u-turn",
    "word": "U-turn",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "Uターン"
    ],
    "pronunciation": "/ˈjuːˌtɝn/",
    "exampleSentence": "He made a u-turn at the corner.",
    "exampleTranslationJa": "彼は角でUターンしました。"
  },
  {
    "id": "specialty",
    "word": "specialty",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "名物料理、得意料理",
      "専門"
    ],
    "pronunciation": "/ˈspeɪʃəɫti/",
    "exampleSentence": "Their house specialty is roast duck.",
    "exampleTranslationJa": "お店自慢の料理はローストダックです。"
  },
  {
    "id": "vegetarian",
    "word": "vegetarian",
    "level": "A2",
    "partOfSpeech": "名詞・形容詞",
    "meaningsJa": [
      "菜食主義者",
      "菜食の"
    ],
    "pronunciation": "/ˌvɛdʒəˈtɛˌɹiən/",
    "exampleSentence": "Do you have a vegetarian dish?",
    "exampleTranslationJa": "ベジタリアン料理はありますか。"
  },
  {
    "id": "gluten-free",
    "word": "gluten-free",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "グルテンを含まない"
    ],
    "pronunciation": "/ˈɡɫuːtən ˈfɹiː/",
    "exampleSentence": "Is the gluten-free food safe?",
    "exampleTranslationJa": "そのグルテンフリーの食べ物は安全ですか。"
  },
  {
    "id": "catchy",
    "word": "catchy",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "(曲などが)覚えやすい、耳に残る"
    ],
    "pronunciation": "/ˈkæˌtʃi/",
    "exampleSentence": "That is a really catchy tune.",
    "exampleTranslationJa": "それは本当に耳に残る曲です。"
  },
  {
    "id": "spree",
    "word": "spree",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(浮かれ騒いで)〜しまくること"
    ],
    "pronunciation": "/ˈspɹi/",
    "exampleSentence": "She went on a shopping spree.",
    "exampleTranslationJa": "彼女は買い物ざんまいに出かけました。"
  },
  {
    "id": "sip",
    "word": "sip",
    "level": "B1",
    "partOfSpeech": "名詞・動詞",
    "meaningsJa": [
      "ひと口",
      "すする、ちびちび飲む"
    ],
    "pronunciation": "/ˈsɪp/",
    "exampleSentence": "He took a sip of hot tea.",
    "exampleTranslationJa": "彼は熱い紅茶を一口飲みました。"
  },
  {
    "id": "fax",
    "word": "fax",
    "level": "B1",
    "partOfSpeech": "名詞・動詞",
    "meaningsJa": [
      "ファクス",
      "ファクスで送る"
    ],
    "pronunciation": "/ˈfæks/",
    "exampleSentence": "We still send faxes to clients.",
    "exampleTranslationJa": "私たちは今も顧客にファックスを送る。"
  },
  {
    "id": "pastime",
    "word": "pastime",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "趣味、娯楽"
    ],
    "pronunciation": "/ˈpæsˌtaɪm/",
    "exampleSentence": "Reading is my favourite pastime.",
    "exampleTranslationJa": "読書は私の好きな娯楽です。"
  },
  {
    "id": "scroll",
    "word": "scroll",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(画面を)スクロールする"
    ],
    "pronunciation": "/ˈskɹoʊɫ/",
    "exampleSentence": "He scrolled through his phone in bed.",
    "exampleTranslationJa": "彼はベッドでスマホをだらだら見た。"
  },
  {
    "id": "tuck",
    "word": "tuck",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(tuck in で)(子どもを)寝かしつける",
      "押し込む"
    ],
    "pronunciation": "/ˈtək/",
    "exampleSentence": "She tucked the children in.",
    "exampleTranslationJa": "彼女は子供たちに布団をかけて寝かしつけた。"
  },
  {
    "id": "hopeless",
    "word": "hopeless",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "絶望的な、望みのない"
    ],
    "pronunciation": "/ˈhoʊpɫəs/",
    "exampleSentence": "I felt hopeless at that moment.",
    "exampleTranslationJa": "その瞬間、絶望しました。"
  },
  {
    "id": "despair",
    "word": "despair",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "絶望"
    ],
    "pronunciation": "/dɪˈspɛɹ/",
    "exampleSentence": "He was in despair after losing his job.",
    "exampleTranslationJa": "彼は職を失って絶望の淵にいました。"
  },
  {
    "id": "restart",
    "word": "restart",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "再起動する、再開する"
    ],
    "pronunciation": "/ɹiˈstɑɹt/",
    "exampleSentence": "Try restarting the computer again.",
    "exampleTranslationJa": "もう一度パソコンを再起動してみて。"
  },
  {
    "id": "wi-fi",
    "word": "Wi-Fi",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "Wi-Fi、無線LAN"
    ],
    "pronunciation": "/ˈwaɪˌfaɪ/",
    "exampleSentence": "I can't connect to the wifi.",
    "exampleTranslationJa": "Wi-Fiに接続できない。"
  },
  {
    "id": "refresh",
    "word": "refresh",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "元気を回復させる、さわやかにする",
      "(画面を)更新する"
    ],
    "pronunciation": "/ɹɪˈfɹɛʃ/",
    "exampleSentence": "I feel refreshed after a bath.",
    "exampleTranslationJa": "私はお風呂の後すっきりした気分になる。"
  },
  {
    "id": "itemize",
    "word": "itemize",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "項目別に記載する、明細を書く"
    ],
    "pronunciation": "/ˈaɪtəˌmaɪz/",
    "exampleSentence": "Could I get an itemised receipt?",
    "exampleTranslationJa": "明細付きレシートをもらえますか。"
  },
  {
    "id": "pickup",
    "word": "pickup",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "受け取り、引き取り",
      "(車での)迎え"
    ],
    "pronunciation": "/ˈpɪˌkəp/",
    "exampleSentence": "Your order is ready for pickup.",
    "exampleTranslationJa": "ご注文は受け取り可能です。"
  },
  {
    "id": "dial",
    "word": "dial",
    "level": "B1",
    "partOfSpeech": "動詞・名詞",
    "meaningsJa": [
      "(電話番号を)回す、ダイヤルする",
      "文字盤"
    ],
    "pronunciation": "/ˈdaɪəɫ/",
    "exampleSentence": "Please dial the number carefully.",
    "exampleTranslationJa": "番号を注意してダイヤルしてください。"
  },
  {
    "id": "binge-watch",
    "word": "binge-watch",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(番組を)一気に見る"
    ],
    "pronunciation": "/ˈbɪndʒ wɑtʃ/",
    "exampleSentence": "I binge-watched a series last weekend.",
    "exampleTranslationJa": "先週末にシリーズを一気見しました。"
  },
  {
    "id": "girlfriend",
    "word": "girlfriend",
    "level": "A1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ガールフレンド、恋人"
    ],
    "pronunciation": "/ˈɡɝɫˌfɹɛnd/",
    "exampleSentence": "He broke up with his girlfriend.",
    "exampleTranslationJa": "彼は彼女と別れました。"
  },
  {
    "id": "laundromat",
    "word": "laundromat",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "コインランドリー(米)"
    ],
    "pronunciation": "/ˈɫɔndɹəˌmæt/",
    "exampleSentence": "We go to the laundromat nearby.",
    "exampleTranslationJa": "私たちは近くのコインランドリーに行きます。"
  },
  {
    "id": "negotiable",
    "word": "negotiable",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "交渉の余地がある"
    ],
    "pronunciation": "/nəˈɡoʊʃəbəɫ/",
    "exampleSentence": "The price is negotiable for cash.",
    "exampleTranslationJa": "現金なら価格は交渉可能です。"
  },
  {
    "id": "haggle",
    "word": "haggle",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "値切る、値段交渉する"
    ],
    "pronunciation": "/ˈhæɡəɫ/",
    "exampleSentence": "Tourists haggle over the price here.",
    "exampleTranslationJa": "観光客はここで値段を交渉します。"
  },
  {
    "id": "mince",
    "word": "mince",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(肉などを)細かく刻む、ひく"
    ],
    "pronunciation": "/ˈmɪns/",
    "exampleSentence": "Mince the garlic and add it.",
    "exampleTranslationJa": "にんにくをみじん切りにして加えてください。"
  },
  {
    "id": "swipe",
    "word": "swipe",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "(カードを)読み取り機に通す",
      "(画面を)スワイプする"
    ],
    "pronunciation": "/ˈswaɪp/",
    "exampleSentence": "Please swipe your card here.",
    "exampleTranslationJa": "ここでカードを通してください。"
  },
  {
    "id": "keypad",
    "word": "keypad",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "キーパッド、テンキー"
    ],
    "pronunciation": "/ˈkiˌpæd/",
    "exampleSentence": "Enter your pin on the keypad.",
    "exampleTranslationJa": "キーパッドで暗証番号を入力してください。"
  },
  {
    "id": "repairman",
    "word": "repairman",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "修理工"
    ],
    "pronunciation": "/ɹiˈpɛɹˌmæn/",
    "exampleSentence": "We called a repairman this morning.",
    "exampleTranslationJa": "私たちは今朝修理業者を呼びました。"
  },
  {
    "id": "lumpy",
    "word": "lumpy",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "だまの多い、でこぼこした"
    ],
    "pronunciation": "/ˈɫəmpi/",
    "exampleSentence": "Stir until combined but still lumpy.",
    "exampleTranslationJa": "混ざるまでかき混ぜてください。ただし少し粒が残る程度に。"
  },
  {
    "id": "doorknob",
    "word": "doorknob",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "ドアノブ"
    ],
    "pronunciation": "/ˈduɹnɑb/",
    "exampleSentence": "He cleaned the doorknob with a cloth.",
    "exampleTranslationJa": "彼は布でドアノブを掃除しました。"
  },
  {
    "id": "unread",
    "word": "unread",
    "level": "B1",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "未読の"
    ],
    "pronunciation": "/ənˈɹɛd/",
    "exampleSentence": "I have ten unread messages.",
    "exampleTranslationJa": "未読メッセージが10件ある。"
  },
  {
    "id": "unclog",
    "word": "unclog",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "詰まりを取る"
    ],
    "pronunciation": "/ənˈkɫɑɡ/",
    "exampleSentence": "He unclogged the drain with a tool.",
    "exampleTranslationJa": "彼は道具で排水口の詰まりを取りました。"
  },
  {
    "id": "clog",
    "word": "clog",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "詰まらせる、ふさぐ"
    ],
    "pronunciation": "/ˈkɫɑɡ/",
    "exampleSentence": "The sink is clogged again.",
    "exampleTranslationJa": "流しがまた詰まっています。"
  },
  {
    "id": "selfie",
    "word": "selfie",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "自撮り写真"
    ],
    "pronunciation": "/ˈsɛɫfi/",
    "exampleSentence": "She took a selfie at the beach.",
    "exampleTranslationJa": "彼女はビーチで自撮りしました。"
  },
  {
    "id": "crossword",
    "word": "crossword",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "クロスワードパズル"
    ],
    "pronunciation": "/ˈkɹɔˌswɝd/",
    "exampleSentence": "My grandfather does a crossword daily.",
    "exampleTranslationJa": "祖父は毎日クロスワードをします。"
  },
  {
    "id": "reheat",
    "word": "reheat",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "温め直す"
    ],
    "pronunciation": "/ɹiˈhit/",
    "exampleSentence": "Reheat the leftovers for lunch.",
    "exampleTranslationJa": "昼食に残り物を温め直してください。"
  },
  {
    "id": "fire-extinguisher",
    "word": "fire extinguisher",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "消火器"
    ],
    "pronunciation": "/ˈfaɪɚ ɪkˈstɪŋɡwɪʃɚ/",
    "exampleSentence": "We keep a fire extinguisher here.",
    "exampleTranslationJa": "私たちはここに消火器を置いています。"
  },
  {
    "id": "madam",
    "word": "madam",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(呼びかけで)奥様、お客様(Dear Sir or Madam で拝啓)"
    ],
    "pronunciation": "/ˈmædəm/",
    "exampleSentence": "Dear Sir or Madam, thank you.",
    "exampleTranslationJa": "ご担当者様、ありがとうございます。"
  },
  {
    "id": "mitt",
    "word": "mitt",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(oven mitt で)鍋つかみ",
      "ミトン"
    ],
    "pronunciation": "/ˈmɪt/",
    "exampleSentence": "Use oven mitts when handling the tray.",
    "exampleTranslationJa": "天板を扱うときはオーブン用手袋を使ってください。"
  },
  {
    "id": "sandcastle",
    "word": "sandcastle",
    "level": "A2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "砂の城"
    ],
    "pronunciation": "/ˈsændˌkæsəɫ/",
    "exampleSentence": "The kids built a sandcastle.",
    "exampleTranslationJa": "子どもたちは砂の城を作りました。"
  },
  {
    "id": "cashback",
    "word": "cashback",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "キャッシュバック"
    ],
    "pronunciation": "/ˈkæʃˌbæk/",
    "exampleSentence": "There's a cashback offer this week.",
    "exampleTranslationJa": "今週はキャッシュバック特典があります。"
  },
  {
    "id": "bcc",
    "word": "bcc",
    "level": "B1",
    "partOfSpeech": "名詞・動詞",
    "meaningsJa": [
      "(メールの)BCC、ブラインドカーボンコピー",
      "BCCで送る"
    ],
    "pronunciation": "/ˌbiːsiːˈsiː/",
    "exampleSentence": "Learn how to use cc and bcc.",
    "exampleTranslationJa": "CCとBCCの使い方を覚えよう。"
  },
  {
    "id": "hangover",
    "word": "hangover",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "二日酔い"
    ],
    "pronunciation": "/ˈhæˌŋoʊvɝ/",
    "exampleSentence": "I have a hangover today.",
    "exampleTranslationJa": "今日は二日酔いです。"
  },
  {
    "id": "itchy",
    "word": "itchy",
    "level": "A2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "かゆい"
    ],
    "pronunciation": "/ˈɪtʃi/",
    "exampleSentence": "My skin feels itchy.",
    "exampleTranslationJa": "肌がかゆいです。"
  },
  {
    "id": "guesthouse",
    "word": "guesthouse",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "民宿、ゲストハウス"
    ],
    "pronunciation": "/ˈɡɛstˌhaʊs/",
    "exampleSentence": "We put up at a small guesthouse.",
    "exampleTranslationJa": "私たちは小さなゲストハウスに泊まりました。"
  },
  {
    "id": "postage",
    "word": "postage",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "郵便料金、送料"
    ],
    "pronunciation": "/ˈpoʊstədʒ/",
    "exampleSentence": "Postage and packing are included.",
    "exampleTranslationJa": "送料と梱包費は含まれています。"
  },
  {
    "id": "diarrhea",
    "word": "diarrhea",
    "level": "B1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "下痢"
    ],
    "pronunciation": "/ˌdaɪɝˈiə/",
    "exampleSentence": "He had diarrhea for two days.",
    "exampleTranslationJa": "彼は2日間下痢をしていました。"
  },
  {
    "id": "restock",
    "word": "restock",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "補充する、再入荷する"
    ],
    "pronunciation": "/ɹiˈstɑk/",
    "exampleSentence": "Staff restock the shelves at night.",
    "exampleTranslationJa": "店員は夜に棚に補充します。"
  },
  {
    "id": "offense",
    "word": "offense",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "(No offense で)悪気はない",
      "違反、犯罪"
    ],
    "pronunciation": "/əˈfɛns/",
    "exampleSentence": "No offense, but that's wrong.",
    "exampleTranslationJa": "悪気はないけど、それは違う。"
  },
  {
    "id": "hum",
    "word": "hum",
    "level": "B1",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "鼻歌を歌う、ハミングする"
    ],
    "pronunciation": "/ˈhəm/",
    "exampleSentence": "She hummed a tune while cooking.",
    "exampleTranslationJa": "彼女は料理をしながら鼻歌を歌った。"
  },
  {
    "id": "t-shirt",
    "word": "T-shirt",
    "level": "A1",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "Tシャツ"
    ],
    "pronunciation": "/ˈtiːˌʃɝt/",
    "exampleSentence": "She wore jeans and a T-shirt.",
    "exampleTranslationJa": "彼女はジーンズとTシャツを着ていた。"
  },
  {
    "id": "hare",
    "word": "hare",
    "level": "B2",
    "partOfSpeech": "名詞",
    "meaningsJa": [
      "野ウサギ"
    ],
    "pronunciation": "/ˈhɛɹ/",
    "exampleSentence": "The tortoise beat the hare in the old story.",
    "exampleTranslationJa": "あの古い話ではリクガメがウサギに勝った。"
  },
  {
    "id": "lone",
    "word": "lone",
    "level": "B2",
    "partOfSpeech": "形容詞",
    "meaningsJa": [
      "ただ一つの、単独の"
    ],
    "pronunciation": "/ˈɫoʊn/",
    "exampleSentence": "A lone wolf howled in the distance.",
    "exampleTranslationJa": "遠くで一匹のオオカミが遠ぼえした。"
  },
  {
    "id": "saute",
    "word": "sauté",
    "level": "B2",
    "partOfSpeech": "動詞",
    "meaningsJa": [
      "ソテーにする、さっと炒める"
    ],
    "pronunciation": "/sɔˈteɪ/",
    "exampleSentence": "Sauté the mushrooms in butter.",
    "exampleTranslationJa": "きのこをバターで炒めてください。"
  }
]
