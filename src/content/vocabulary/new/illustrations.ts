// 描き直したイラストの説明文は plans/illustration-redraw/tools/assemble.mjs で反映する。

export type NewVocabularyIllustration = {
  src: string
  alt: string
  caption: string
}

export const newVocabularyIllustrations: Readonly<Record<string, NewVocabularyIllustration>> = {
  "thumbtack": {
    "src": "images/vocabulary/new/thumbtack.svg",
    "alt": "「thumbtack」を表すシーン。工具を使って修理している人。",
    "caption": "「thumbtack」＝画びょう。彼女は画びょうでメモを留めた。"
  },
  "beanie": {
    "src": "images/vocabulary/new/beanie.svg",
    "alt": "雪の中で折り返しのある青い編み帽子をかぶった人のイラスト。",
    "caption": "寒い日に耳まで覆っている帽子が beanie「ニット帽」です。"
  },
  "sandals": {
    "src": "images/vocabulary/new/sandals.svg",
    "alt": "砂浜に並んだ、つま先が開いた二足のサンダルのイラスト。",
    "caption": "つま先が見えて甲を帯で留める夏の履き物が sandals「サンダル」です。"
  },
  "slippers": {
    "src": "images/vocabulary/new/slippers.svg",
    "alt": "家の床のマットに足先を覆うスリッパが一足そろっているイラスト。",
    "caption": "家の中で足をさっと差し込んで履くのが slippers「スリッパ」です。"
  },
  "boots": {
    "src": "images/vocabulary/new/boots.svg",
    "alt": "玄関に足首より上まである茶色の編み上げ靴が並んだイラスト。",
    "caption": "厚い靴底と足首を覆う長い履き口が特徴の靴が boots「ブーツ」です。"
  },
  "sweater": {
    "src": "images/vocabulary/new/sweater.svg",
    "alt": "縄編み模様の入った赤い長袖のセーターが掛かっているイラスト。",
    "caption": "毛糸を編んで作った温かい上着が sweater「セーター」です。"
  },
  "cufflink": {
    "src": "images/vocabulary/new/cufflink.svg",
    "alt": "白いシャツの袖口を留めた銀色のカフスボタンと、外したもう一つのイラスト。",
    "caption": "シャツの袖口に開いた穴に通して留める飾りが cufflink「カフスボタン」です。"
  },
  "pajamas": {
    "src": "images/vocabulary/new/pajamas.svg",
    "alt": "月の見える窓のそばに、水玉模様のパジャマの上着とズボンが並ぶイラスト。",
    "caption": "寝るときに着る上下そろいの服が pajamas「パジャマ」です。"
  },
  "jeans": {
    "src": "images/vocabulary/new/jeans.svg",
    "alt": "ポケットと黄色い縫い目が目立つ、裾の細い青いデニムの長ズボンのイラスト。",
    "caption": "青いデニム生地でできたズボンが jeans「ジーンズ」です。"
  },
  "shorts": {
    "src": "images/vocabulary/new/shorts.svg",
    "alt": "「shorts」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「shorts」＝ショートパンツ。暑いとき彼はショートパンツを履く。"
  },
  "tuxedo": {
    "src": "images/vocabulary/new/tuxedo.svg",
    "alt": "白いシャツと黒い蝶ネクタイを合わせた黒い礼服のイラスト。",
    "caption": "蝶ネクタイや光沢のある襟を合わせる夜の礼服が tuxedo「タキシード」です。"
  },
  "ladybug": {
    "src": "images/vocabulary/new/ladybug.svg",
    "alt": "「ladybug」を表すシーン。犬や猫、鳥や魚などの動物が集まる場面。",
    "caption": "「ladybug」＝てんとう虫。てんとう虫が葉に止まった。"
  },
  "waffle": {
    "src": "images/vocabulary/new/waffle.svg",
    "alt": "四角いくぼみが並んだワッフルに蜂蜜をかけているイラスト。",
    "caption": "格子状の型で焼き、くぼみに蜂蜜がたまるお菓子が waffle「ワッフル」です。"
  },
  "cookie": {
    "src": "images/vocabulary/new/cookie.svg",
    "alt": "オーブンの天板にチョコチップ入りの丸いクッキーが並んでいるイラスト。",
    "caption": "天板で焼き上がったチョコチップ入りのお菓子が cookie「クッキー」です。"
  },
  "donut": {
    "src": "images/vocabulary/new/donut.svg",
    "alt": "中央に穴があり、ピンクのアイシングと色とりどりの砂糖がのったドーナツのイラスト。",
    "caption": "輪の形に作った揚げ菓子が donut「ドーナツ」です。"
  },
  "pie": {
    "src": "images/vocabulary/new/pie.svg",
    "alt": "格子模様の焼き皮で包んだアップルパイと、切り分けた一切れのイラスト。",
    "caption": "果物などの具を生地で包んで焼く料理が pie「パイ」です。"
  },
  "yogurt": {
    "src": "images/vocabulary/new/yogurt.svg",
    "alt": "白いヨーグルトにベリーをのせ、スプーンですくったイラスト。",
    "caption": "果物をのせて食べる、とろりとした発酵乳が yogurt「ヨーグルト」です。"
  },
  "hamburger": {
    "src": "images/vocabulary/new/hamburger.svg",
    "alt": "丸いバンズで肉と野菜をはさんだハンバーガーとフライドポテトのイラスト。",
    "caption": "焼いたひき肉のパティを丸いパンではさんだものが hamburger「ハンバーガー」です。"
  },
  "spaghetti": {
    "src": "images/vocabulary/new/spaghetti.svg",
    "alt": "長い麺の上にトマトソースがのり、フォークに麺が巻かれたイラスト。",
    "caption": "フォークにくるくる巻ける、細くて長いパスタが spaghetti「スパゲッティ」です。"
  },
  "curry": {
    "src": "images/vocabulary/new/curry.svg",
    "alt": "白いご飯に、鶏肉と野菜が入った茶色いカレーを添えたイラスト。",
    "caption": "香辛料で煮込んだ鶏肉と野菜をご飯に添えた料理が curry「カレー」です。"
  },
  "popcorn": {
    "src": "images/vocabulary/new/popcorn.svg",
    "alt": "映画館の赤い縞の紙箱に、はじけて白く膨らんだ粒がいっぱいに入ったイラスト。",
    "caption": "とうもろこしの粒を加熱してはじけさせたお菓子が popcorn「ポップコーン」です。"
  },
  "cashew": {
    "src": "images/vocabulary/new/cashew.svg",
    "alt": "サラダのそばに、弓なりに曲がった淡い色のカシューナッツが並ぶイラスト。",
    "caption": "サラダにも使う、曲がった形の木の実が cashew「カシューナッツ」です。"
  },
  "raisin": {
    "src": "images/vocabulary/new/raisin.svg",
    "alt": "しわのある干しぶどうと、その粒が入ったパンの断面のイラスト。",
    "caption": "ぶどうを乾燥させて作り、パンにも加えるのが raisin「レーズン」です。"
  },
  "cocoa": {
    "src": "images/vocabulary/new/cocoa.svg",
    "alt": "「cocoa」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「cocoa」＝ココア。彼は温かいココアを飲んだ。"
  },
  "smoothie": {
    "src": "images/vocabulary/new/smoothie.svg",
    "alt": "「smoothie」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「smoothie」＝スムージー。彼女はバナナスムージーを作った。"
  },
  "milkshake": {
    "src": "images/vocabulary/new/milkshake.svg",
    "alt": "「milkshake」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「milkshake」＝ミルクセーキ。彼はチョコレートミルクセーキを注文した。"
  },
  "soda": {
    "src": "images/vocabulary/new/soda.svg",
    "alt": "泡が次々と浮かぶ炭酸飲料を缶から氷入りのグラスに注ぐイラスト。",
    "caption": "グラスの中で細かな泡がはじける飲み物が soda「炭酸飲料」です。"
  },
  "espresso": {
    "src": "images/vocabulary/new/espresso.svg",
    "alt": "「espresso」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「espresso」＝エスプレッソ。彼は濃いエスプレッソを注文した。"
  },
  "latte": {
    "src": "images/vocabulary/new/latte.svg",
    "alt": "「latte」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「latte」＝ラテ。彼女は朝にラテが好きだ。"
  },
  "bedsheet": {
    "src": "images/vocabulary/new/bedsheet.svg",
    "alt": "「bedsheet」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「bedsheet」＝シーツ。彼女は今日シーツを替えた。"
  },
  "binder": {
    "src": "images/vocabulary/new/binder.svg",
    "alt": "開いた青いバインダーの金属の輪に穴を開けた書類を綴じたイラスト。",
    "caption": "金属の輪に用紙を通して、抜き差ししながら綴じる文具が binder「バインダー」です。"
  },
  "protractor": {
    "src": "images/vocabulary/new/protractor.svg",
    "alt": "紙に引いた二本の線の角度を半円形の分度器で測るイラスト。",
    "caption": "二本の線がどれだけ開いているかを目盛りで測る道具が protractor「分度器」です。"
  },
  "janitor": {
    "src": "images/vocabulary/new/janitor.svg",
    "alt": "学校のロッカーが並ぶ廊下で、用務員がモップをかけるイラスト。",
    "caption": "学校などの建物で掃除や設備の手入れを担当する人が janitor「用務員」です。"
  },
  "waitress": {
    "src": "images/vocabulary/new/waitress.svg",
    "alt": "レストランでエプロン姿の女性が席の客の注文をメモするイラスト。",
    "caption": "客の注文を聞いたり料理を運んだりする女性スタッフが waitress「ウェイトレス」です。"
  },
  "astronaut": {
    "src": "images/vocabulary/new/astronaut.svg",
    "alt": "ヘルメットと宇宙服を身につけ、地球を背に浮かぶ宇宙飛行士のイラスト。",
    "caption": "宇宙服を着て宇宙で活動する人が astronaut「宇宙飛行士」です。"
  },
  "scientist": {
    "src": "images/vocabulary/new/scientist.svg",
    "alt": "白衣を着た科学者が実験台で植物の葉を調べ、そばに顕微鏡があるイラスト。",
    "caption": "白衣で植物を観察しているように、実験や観察を行う専門家が scientist「科学者」です。"
  },
  "subway": {
    "src": "images/vocabulary/new/subway.svg",
    "alt": "「subway」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「subway」＝地下鉄。私たちは地下鉄で仕事に行った。"
  },
  "sailboat": {
    "src": "images/vocabulary/new/sailboat.svg",
    "alt": "風を受けた白い三角帆で波の上を進む小さなヨットのイラスト。",
    "caption": "マストに張った帆で風を受けて進む船が sailboat「ヨット」です。"
  },
  "bookstore": {
    "src": "images/vocabulary/new/bookstore.svg",
    "alt": "「bookstore」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「bookstore」＝書店。彼女は書店で働いている。"
  },
  "museum": {
    "src": "images/vocabulary/new/museum.svg",
    "alt": "博物館の展示室で、台に載った恐竜の骨格標本を来館者が見上げるイラスト。",
    "caption": "骨格標本のような資料を集め、展示する施設が museum「博物館」です。"
  },
  "aquarium": {
    "src": "images/vocabulary/new/aquarium.svg",
    "alt": "水族館の大きなガラス水槽を泳ぐサメを、来館者が見上げるイラスト。",
    "caption": "サメなどの水の生き物を飼育して展示する施設が aquarium「水族館」です。"
  },
  "harbor": {
    "src": "images/vocabulary/new/harbor.svg",
    "alt": "防波堤に囲まれた水面で何隻もの船が岸壁につながれているイラスト。",
    "caption": "波を防いだ穏やかな場所で船が停泊するところが harbor「港」です。"
  },
  "airport": {
    "src": "images/vocabulary/new/airport.svg",
    "alt": "「airport」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「airport」＝空港。私たちは早く空港に着いた。"
  },
  "badminton": {
    "src": "images/vocabulary/new/badminton.svg",
    "alt": "ラケットで白い羽根付きのシャトルをネット越しに打つイラスト。",
    "caption": "羽根付きのシャトルをラケットで打ち合う競技が badminton「バドミントン」です。"
  },
  "volleyball": {
    "src": "images/vocabulary/new/volleyball.svg",
    "alt": "「volleyball」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「volleyball」＝バレーボール。彼女はバレーボール部に入った。"
  },
  "bowling": {
    "src": "images/vocabulary/new/bowling.svg",
    "alt": "木のレーンを転がったボールがピンに当たり、白いピンが倒れるイラスト。",
    "caption": "レーンにボールを転がし、ピンを倒す競技が bowling「ボウリング」です。"
  },
  "scanner": {
    "src": "images/vocabulary/new/scanner.svg",
    "alt": "開いたスキャナーのガラス面で写真を読み取るイラスト。",
    "caption": "ガラス面に置いた写真や書類を画像データにする機器が scanner「スキャナー」です。"
  },
  "router": {
    "src": "images/vocabulary/new/router.svg",
    "alt": "アンテナ付きの機器から、ノートパソコンとスマートフォンへ無線が届く様子のイラスト。",
    "caption": "回線をつなぎ、パソコンやスマートフォンに通信を届ける機器が router「ルーター」です。"
  },
  "kilogram": {
    "src": "images/vocabulary/new/kilogram.svg",
    "alt": "台ばかりの片側にかばん、反対側におもりがあり、両側がつり合うイラスト。",
    "caption": "かばんとつり合う基準のおもりで示した kilogram は、重さの単位「キログラム」です。"
  },
  "liter": {
    "src": "images/vocabulary/new/liter.svg",
    "alt": "水をボトルから目盛り付きの計量カップに注ぐイラスト。",
    "caption": "ボトルや計量カップに入る水の量を表す単位が liter「リットル」です。"
  },
  "meter": {
    "src": "images/vocabulary/new/meter.svg",
    "alt": "メジャーを部屋の端から端まで伸ばして長さを測るイラスト。",
    "caption": "部屋の長さなどを測るときに使う単位が meter「メートル」です。"
  },
  "centimeter": {
    "src": "images/vocabulary/new/centimeter.svg",
    "alt": "定規の大きな目盛り十区間ぶんに赤い線を引いたイラスト。",
    "caption": "定規の大きな目盛り一つ分が 1 centimeter「センチメートル」で、赤い線はその十区間分です。"
  },
  "meeting": {
    "src": "images/vocabulary/new/meeting.svg",
    "alt": "「meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「meeting」＝会議。私たちは10時に会議がある。"
  },
  "interview": {
    "src": "images/vocabulary/new/interview.svg",
    "alt": "「interview」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「interview」＝面接。彼女は明日就職面接がある。"
  },
  "hug": {
    "src": "images/vocabulary/new/hug.svg",
    "alt": "玄関の前で、娘と母親が互いの背に腕を回して抱きしめるイラスト。",
    "caption": "別れ際に相手を両腕で包み込む動作が hug「抱きしめる」です。"
  },
  "bump": {
    "src": "images/vocabulary/new/bump.svg",
    "alt": "立ち上がった人のおでこが低い棚の角に当たるイラスト。",
    "caption": "立ち上がって棚に頭をぶつけるように、硬いものに当たる動作が bump「ぶつかる」です。"
  },
  "pat": {
    "src": "images/vocabulary/new/pat.svg",
    "alt": "差し出した手のひらで犬の頭を軽くぽんとたたくイラスト。",
    "caption": "手のひらで犬の頭にそっと触れて、ぽんぽんとたたく動作が pat「軽くたたく」です。"
  },
  "flip": {
    "src": "images/vocabulary/new/flip.svg",
    "alt": "フライパンから離れたパンケーキが、空中でくるりと裏返るイラスト。",
    "caption": "フライパンで焼いたパンケーキの面を返す動作が flip「ひっくり返す」です。"
  },
  "shave": {
    "src": "images/vocabulary/new/shave.svg",
    "alt": "洗面台の鏡の中で、男性が泡をつけたあごにかみそりを当てるイラスト。",
    "caption": "あごにかみそりを当ててひげを取り除く動作が shave「ひげを剃る」です。"
  },
  "cozy": {
    "src": "images/vocabulary/new/cozy.svg",
    "alt": "「cozy」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「cozy」＝居心地のよい。その部屋は暖かく居心地がよかった。"
  },
  "burnt": {
    "src": "images/vocabulary/new/burnt.svg",
    "alt": "「burnt」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「burnt」＝焦げた。トーストは真っ黒に焦げていた。"
  },
  "freezing": {
    "src": "images/vocabulary/new/freezing.svg",
    "alt": "「freezing」を表すシーン。雪の中で腕をさすり、震えている人。",
    "caption": "「freezing」＝凍えるほど寒い。今日は外は凍えるほど寒い。"
  },
  "boiling": {
    "src": "images/vocabulary/new/boiling.svg",
    "alt": "「boiling」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「boiling」＝沸騰するほど熱い。お湯は沸騰するほど熱い。"
  },
  "muddy": {
    "src": "images/vocabulary/new/muddy.svg",
    "alt": "雨上がりのぬかるみのそばで、茶色い泥のついた靴と泥の足跡が残るイラスト。",
    "caption": "雨でぬかるんだ道を歩いて靴が泥にまみれた状態が muddy「泥だらけの」です。"
  },
  "cracked": {
    "src": "images/vocabulary/new/cracked.svg",
    "alt": "マグカップの縁から側面へ枝分かれしたひびが伸びるイラスト。",
    "caption": "カップの縁や表面に割れ目が入っている状態が cracked「ひびの入った」です。"
  },
  "crooked": {
    "src": "images/vocabulary/new/crooked.svg",
    "alt": "「crooked」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「crooked」＝曲がった。絵は壁に曲がって掛かっている。"
  },
  "make-a-decision": {
    "src": "images/vocabulary/new/make-a-decision.svg",
    "alt": "「make a decision」を表すシーン。二つの道の前で、どちらにするか考えている人。",
    "caption": "「make a decision」＝決断する、決定を下す。金曜日までに決断する必要がある。"
  },
  "get-out-of-bed": {
    "src": "images/vocabulary/new/get-out-of-bed.svg",
    "alt": "「get out of bed」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「get out of bed」＝ベッドから出る。彼女はゆっくりベッドから出た。"
  },
  "fix-breakfast": {
    "src": "images/vocabulary/new/fix-breakfast.svg",
    "alt": "「fix breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「fix breakfast」＝朝食を用意する。彼女は家族全員の朝食を用意しました。"
  },
  "go-shopping": {
    "src": "images/vocabulary/new/go-shopping.svg",
    "alt": "「go shopping」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「go shopping」＝買い物に行く。私は毎週土曜の朝に買い物に行きます。"
  },
  "check-in-desk": {
    "src": "images/vocabulary/new/check-in-desk.svg",
    "alt": "空港のカウンターで係員が旅客から書類を受け取り、脇にスーツケースの計量台があるイラスト。",
    "caption": "空港で搭乗手続きをして荷物を預ける窓口が check-in desk「チェックインカウンター」です。"
  },
  "do-the-housework": {
    "src": "images/vocabulary/new/do-the-housework.svg",
    "alt": "「do the housework」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「do the housework」＝家事をする。家では家事を分担しています。"
  },
  "go-to-school": {
    "src": "images/vocabulary/new/go-to-school.svg",
    "alt": "「go to school」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「go to school」＝学校に行く。私はバスで学校に行く。"
  },
  "be-in-good-health": {
    "src": "images/vocabulary/new/be-in-good-health.svg",
    "alt": "「be in good health」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「be in good health」＝健康である、体調が良い。彼女は年のわりに健康です。"
  },
  "how-are-you-doing": {
    "src": "images/vocabulary/new/how-are-you-doing.svg",
    "alt": "公園で出会った友人に片手を上げて声をかけ、相手が笑顔で応じるイラスト。",
    "caption": "会った相手に調子をたずねる気軽なあいさつが how are you doing「元気ですか」です。"
  },
  "play-a-sport": {
    "src": "images/vocabulary/new/play-a-sport.svg",
    "alt": "「play a sport」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play a sport」＝スポーツをする。毎週末スポーツをします。"
  },
  "nice-weather": {
    "src": "images/vocabulary/new/nice-weather.svg",
    "alt": "「nice weather」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「nice weather」＝いい天気。週末はずっといい天気だった。"
  },
  "take-a-break": {
    "src": "images/vocabulary/new/take-a-break.svg",
    "alt": "「take a break」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「take a break」＝休憩する。10分休憩しよう。"
  },
  "set-an-alarm": {
    "src": "images/vocabulary/new/set-an-alarm.svg",
    "alt": "「set an alarm」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「set an alarm」＝目覚ましをセットする。私は7時に目覚ましをセットした。"
  },
  "serve-breakfast": {
    "src": "images/vocabulary/new/serve-breakfast.svg",
    "alt": "「serve breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「serve breakfast」＝朝食を出す。そのホテルは十時まで朝食を出します。"
  },
  "go-to-the-shops": {
    "src": "images/vocabulary/new/go-to-the-shops.svg",
    "alt": "「go to the shops」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「go to the shops」＝買い物に出かける。昼食後に買い物に出かけましょう。"
  },
  "boarding-pass": {
    "src": "images/vocabulary/new/boarding-pass.svg",
    "alt": "「boarding pass」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「boarding pass」＝搭乗券。ゲートで搭乗券を見せてください。"
  },
  "do-the-cleaning": {
    "src": "images/vocabulary/new/do-the-cleaning.svg",
    "alt": "「do the cleaning」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「do the cleaning」＝掃除をする。彼女は毎週土曜に掃除をします。"
  },
  "do-homework": {
    "src": "images/vocabulary/new/do-homework.svg",
    "alt": "「do homework」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「do homework」＝宿題をする。彼女は毎晩宿題をする。"
  },
  "be-in-poor-health": {
    "src": "images/vocabulary/new/be-in-poor-health.svg",
    "alt": "「be in poor health」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「be in poor health」＝健康状態が良くない。彼は最近健康状態が良くありません。"
  },
  "nice-to-meet-you": {
    "src": "images/vocabulary/new/nice-to-meet-you.svg",
    "alt": "初対面の二人が紹介を受けて、向かい合って握手するイラスト。",
    "caption": "初対面の相手に握手しながら伝えるあいさつが nice to meet you「はじめまして」です。"
  },
  "do-sport": {
    "src": "images/vocabulary/new/do-sport.svg",
    "alt": "「do sport」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「do sport」＝スポーツをする、運動する。学校で週に2回スポーツをします。"
  },
  "bad-weather": {
    "src": "images/vocabulary/new/bad-weather.svg",
    "alt": "「bad weather」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「bad weather」＝悪天候、悪い天気。悪天候でピクニックが台無しになった。"
  },
  "set-the-alarm-clock": {
    "src": "images/vocabulary/new/set-the-alarm-clock.svg",
    "alt": "「set the alarm clock」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「set the alarm clock」＝目覚まし時計をセットする。寝る前に目覚まし時計をセットして。"
  },
  "a-quick-breakfast": {
    "src": "images/vocabulary/new/a-quick-breakfast.svg",
    "alt": "「a quick breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a quick breakfast」＝手早い朝食。私は仕事の前に手早い朝食をとりました。"
  },
  "shopping-bag": {
    "src": "images/vocabulary/new/shopping-bag.svg",
    "alt": "「shopping bag」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shopping bag」＝買い物袋。買い物袋を持参してください。"
  },
  "boarding-gate": {
    "src": "images/vocabulary/new/boarding-gate.svg",
    "alt": "「boarding gate」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「boarding gate」＝搭乗ゲート。搭乗ゲートは9時に閉まります。"
  },
  "share-the-housework": {
    "src": "images/vocabulary/new/share-the-housework.svg",
    "alt": "「share the housework」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「share the housework」＝家事を分担する。うちでは家族で家事を分担しています。"
  },
  "study-for-a-test": {
    "src": "images/vocabulary/new/study-for-a-test.svg",
    "alt": "「study for a test」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「study for a test」＝試験勉強をする。昨夜は試験勉強をした。"
  },
  "feel-sick": {
    "src": "images/vocabulary/new/feel-sick.svg",
    "alt": "「feel sick」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「feel sick」＝気分が悪い、吐き気がする。食べ過ぎて気分が悪いです。"
  },
  "long-time-no-see": {
    "src": "images/vocabulary/new/long-time-no-see.svg",
    "alt": "「long time no see」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「long time no see」＝久しぶりですね。久しぶりですね、元気ですか?"
  },
  "take-part-in-a-game": {
    "src": "images/vocabulary/new/take-part-in-a-game.svg",
    "alt": "「take part in a game」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「take part in a game」＝試合に参加する。彼は先週の日曜日に試合に参加しました。"
  },
  "weather-forecast": {
    "src": "images/vocabulary/new/weather-forecast.svg",
    "alt": "「weather forecast」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「weather forecast」＝天気予報。天気予報では明日は雨だそうだ。"
  },
  "hit-the-snooze-button": {
    "src": "images/vocabulary/new/hit-the-snooze-button.svg",
    "alt": "布団から伸ばした手で目覚まし時計のボタンを押し、時計の針が少し進んだ後、目覚ましが再び鳴るイラスト。",
    "caption": "hit the snooze button は「スヌーズボタンを押す」。朝の目覚ましを一度止め、少し後にまた鳴るようにします。"
  },
  "a-hearty-breakfast": {
    "src": "images/vocabulary/new/a-hearty-breakfast.svg",
    "alt": "「a hearty breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a hearty breakfast」＝ボリュームのある朝食。私たちは旅館でボリュームのある朝食を楽しみました。"
  },
  "shopping-cart": {
    "src": "images/vocabulary/new/shopping-cart.svg",
    "alt": "「shopping cart」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shopping cart」＝ショッピングカート。彼は通路をショッピングカートで進みました。"
  },
  "aisle-seat": {
    "src": "images/vocabulary/new/aisle-seat.svg",
    "alt": "飛行機の座席を上から見て、中央の通路に直接面する一席を緑色で示したイラスト。",
    "caption": "列の端から通路へすぐ出られる席が aisle seat「通路側の席」です。"
  },
  "household-chores": {
    "src": "images/vocabulary/new/household-chores.svg",
    "alt": "「household chores」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「household chores」＝家事。家事には多くの時間がかかります。"
  },
  "take-notes": {
    "src": "images/vocabulary/new/take-notes.svg",
    "alt": "講師が黒板の前で話す間、手元のノートに鉛筆で要点を書き留めているイラスト。",
    "caption": "講義を聞きながら要点を書き留めるのが take notes「ノートを取る」です。"
  },
  "feel-better": {
    "src": "images/vocabulary/new/feel-better.svg",
    "alt": "つらそうだった人が、体調がよくなって起き上がり、笑顔で温かいスープを前にしているイラスト。",
    "caption": "体調が回復してつらさが和らぐことを feel better「気分が良くなる」と言います。"
  },
  "how-have-you-been": {
    "src": "images/vocabulary/new/how-have-you-been.svg",
    "alt": "卒業式の写真を思い出しながら、久しぶりに会った友人に近況をたずねるイラスト。",
    "caption": "しばらく会っていなかった相手に how have you been「元気にしてましたか」と近況をたずねます。"
  },
  "win-a-match": {
    "src": "images/vocabulary/new/win-a-match.svg",
    "alt": "「win a match」を表すシーン。トロフィーを掲げ、紙吹雪の中で喜ぶ人。",
    "caption": "「win a match」＝試合に勝つ。私たちのチームは昨日試合に勝ちました。"
  },
  "heavy-rain": {
    "src": "images/vocabulary/new/heavy-rain.svg",
    "alt": "「heavy rain」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「heavy rain」＝大雨。大雨が市内で洪水を起こした。"
  },
  "sleep-in": {
    "src": "images/vocabulary/new/sleep-in.svg",
    "alt": "「sleep in」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「sleep in」＝朝寝坊する。私は日曜日は朝寝坊する。"
  },
  "breakfast-in-bed": {
    "src": "images/vocabulary/new/breakfast-in-bed.svg",
    "alt": "「breakfast in bed」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「breakfast in bed」＝ベッドまで運ばれた朝食。彼はベッドまで運んだ朝食で彼女を驚かせました。"
  },
  "shopping-basket": {
    "src": "images/vocabulary/new/shopping-basket.svg",
    "alt": "「shopping basket」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shopping basket」＝買い物かご。入口で買い物かごを取ってください。"
  },
  "window-seat": {
    "src": "images/vocabulary/new/window-seat.svg",
    "alt": "飛行機の座席のうち、外の空が見える窓のすぐ横の席を緑色で示したイラスト。",
    "caption": "外を眺められる窓のすぐ隣の席が window seat「窓側の席」です。"
  },
  "daily-chores": {
    "src": "images/vocabulary/new/daily-chores.svg",
    "alt": "「daily chores」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「daily chores」＝毎日の雑用。彼は毎日の雑用を早く終えます。"
  },
  "pass-an-exam": {
    "src": "images/vocabulary/new/pass-an-exam.svg",
    "alt": "「pass an exam」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「pass an exam」＝試験に合格する。彼は先週試験に合格した。"
  },
  "feel-worse": {
    "src": "images/vocabulary/new/feel-worse.svg",
    "alt": "朝日が差す部屋で、先ほどより具合が悪くなり、布団に入って額を押さえる人のイラスト。",
    "caption": "さっきよりつらさが増して気分が悪くなることを feel worse「気分が悪くなる」と言います。"
  },
  "whats-up": {
    "src": "images/vocabulary/new/whats-up.svg",
    "alt": "街角で友人を見かけた人が、軽く手を上げて気さくに声をかけるイラスト。",
    "caption": "友人に気軽に近況を聞くあいさつが what's up「最近どう」です。"
  },
  "lose-a-game": {
    "src": "images/vocabulary/new/lose-a-game.svg",
    "alt": "「lose a game」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「lose a game」＝試合に負ける。私たちは1点差で試合に負けました。"
  },
  "light-rain": {
    "src": "images/vocabulary/new/light-rain.svg",
    "alt": "「light rain」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「light rain」＝小雨。午前中ずっと小雨が降った。"
  },
  "stay-in-bed": {
    "src": "images/vocabulary/new/stay-in-bed.svg",
    "alt": "「stay in bed」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「stay in bed」＝ベッドに留まる。私は午前中ずっとベッドにいた。"
  },
  "continental-breakfast": {
    "src": "images/vocabulary/new/continental-breakfast.svg",
    "alt": "「continental breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「continental breakfast」＝コンチネンタル朝食。その部屋には簡単なコンチネンタル朝食が含まれます。"
  },
  "shopping-centre": {
    "src": "images/vocabulary/new/shopping-centre.svg",
    "alt": "「shopping centre」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shopping centre」＝ショッピングセンター。そのショッピングセンターは10時に開店します。"
  },
  "carry-on-bag": {
    "src": "images/vocabulary/new/carry-on-bag.svg",
    "alt": "「carry-on bag」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「carry-on bag」＝機内持ち込み手荷物。私の機内持ち込み手荷物はとても小さいです。"
  },
  "keep-the-house-clean": {
    "src": "images/vocabulary/new/keep-the-house-clean.svg",
    "alt": "「keep the house clean」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「keep the house clean」＝家を清潔に保つ。家を清潔に保つのは大変です。"
  },
  "fail-an-exam": {
    "src": "images/vocabulary/new/fail-an-exam.svg",
    "alt": "「fail an exam」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「fail an exam」＝試験に落ちる。数学の試験に落ちた。"
  },
  "feel-dizzy": {
    "src": "images/vocabulary/new/feel-dizzy.svg",
    "alt": "頭の周りがぐるぐる回るように感じて、こめかみを押さえながら椅子に腰掛ける人のイラスト。",
    "caption": "目の前が回るような感覚を feel dizzy「めまいがする」と言います。"
  },
  "good-morning-everyone": {
    "src": "images/vocabulary/new/good-morning-everyone.svg",
    "alt": "「good morning everyone」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「good morning everyone」＝みなさんおはよう。みなさんおはよう、来てくれてありがとう。"
  },
  "score-a-goal": {
    "src": "images/vocabulary/new/score-a-goal.svg",
    "alt": "「score a goal」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「score a goal」＝ゴールを決める。彼女は最後の1分にゴールを決めました。"
  },
  "pouring-rain": {
    "src": "images/vocabulary/new/pouring-rain.svg",
    "alt": "「pouring rain」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「pouring rain」＝土砂降り。土砂降りに遭ってしまった。"
  },
  "jump-out-of-bed": {
    "src": "images/vocabulary/new/jump-out-of-bed.svg",
    "alt": "「jump out of bed」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「jump out of bed」＝飛び起きる。彼は慌てて飛び起きた。"
  },
  "boil-an-egg": {
    "src": "images/vocabulary/new/boil-an-egg.svg",
    "alt": "「boil an egg」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「boil an egg」＝卵をゆでる。卵をちょうど五分ゆでてください。"
  },
  "shopping-mall": {
    "src": "images/vocabulary/new/shopping-mall.svg",
    "alt": "「shopping mall」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shopping mall」＝ショッピングモール。私たちはショッピングモールで会いました。"
  },
  "hand-luggage": {
    "src": "images/vocabulary/new/hand-luggage.svg",
    "alt": "「hand luggage」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「hand luggage」＝手荷物。手荷物を1つ持ち込めます。"
  },
  "keep-the-room-tidy": {
    "src": "images/vocabulary/new/keep-the-room-tidy.svg",
    "alt": "「keep the room tidy」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「keep the room tidy」＝部屋を整えておく。彼女は部屋を整えておきます。"
  },
  "hand-in-homework": {
    "src": "images/vocabulary/new/hand-in-homework.svg",
    "alt": "「hand in homework」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「hand in homework」＝宿題を提出する。月曜日までに宿題を提出してください。"
  },
  "feel-weak": {
    "src": "images/vocabulary/new/feel-weak.svg",
    "alt": "「feel weak」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「feel weak」＝体がだるい、力が入らない。朝食を抜くと体がだるいです。"
  },
  "have-a-good-day": {
    "src": "images/vocabulary/new/have-a-good-day.svg",
    "alt": "「have a good day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「have a good day」＝良い一日を。仕事、良い一日を。"
  },
  "score-a-point": {
    "src": "images/vocabulary/new/score-a-point.svg",
    "alt": "「score a point」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「score a point」＝得点する。彼はチームのために得点しました。"
  },
  "heavy-snow": {
    "src": "images/vocabulary/new/heavy-snow.svg",
    "alt": "「heavy snow」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「heavy snow」＝大雪。大雪で山道が閉鎖された。"
  },
  "rub-ones-eyes": {
    "src": "images/vocabulary/new/rub-ones-eyes.svg",
    "alt": "「rub one's eyes」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「rub one's eyes」＝目をこする。彼女は目をこすってあくびをした。"
  },
  "poach-an-egg": {
    "src": "images/vocabulary/new/poach-an-egg.svg",
    "alt": "「poach an egg」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「poach an egg」＝卵をポーチドエッグにする。彼女は卵を完璧にポーチドエッグにする方法を学びました。"
  },
  "department-store": {
    "src": "images/vocabulary/new/department-store.svg",
    "alt": "「department store」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「department store」＝百貨店。彼女は百貨店で働いています。"
  },
  "baggage-claim": {
    "src": "images/vocabulary/new/baggage-claim.svg",
    "alt": "「baggage claim」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「baggage claim」＝手荷物受取所。手荷物受取所で会いましょう。"
  },
  "put-things-away": {
    "src": "images/vocabulary/new/put-things-away.svg",
    "alt": "「put things away」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put things away」＝物をしまう。使った後は物をしまってください。"
  },
  "turn-in-an-assignment": {
    "src": "images/vocabulary/new/turn-in-an-assignment.svg",
    "alt": "生徒が書き終えた課題を、教卓越しに先生の手に渡すイラスト。",
    "caption": "仕上げた課題を先生に渡して提出することを turn in an assignment「課題を提出する」と言います。"
  },
  "feel-tired": {
    "src": "images/vocabulary/new/feel-tired.svg",
    "alt": "「feel tired」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「feel tired」＝疲れている。仕事の後は疲れています。"
  },
  "see-you-later": {
    "src": "images/vocabulary/new/see-you-later.svg",
    "alt": "別れ際に手を振りながら、あとで駅で会う時間を伝えるイラスト。",
    "caption": "いったん別れ、あとで会う相手に see you later「またあとで」と言います。"
  },
  "keep-score": {
    "src": "images/vocabulary/new/keep-score.svg",
    "alt": "「keep score」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「keep score」＝得点を記録する。この試合で誰が得点を記録していますか。"
  },
  "strong-wind": {
    "src": "images/vocabulary/new/strong-wind.svg",
    "alt": "「strong wind」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「strong wind」＝強風。強風で帽子が飛ばされた。"
  },
  "yawn-and-stretch": {
    "src": "images/vocabulary/new/yawn-and-stretch.svg",
    "alt": "布団の中で口を大きく開け、腕を左右の上へ伸ばす人のイラスト。",
    "caption": "ベッドで両腕を伸ばしながら口を大きく開ける動きが yawn and stretch「あくびをして伸びをする」です。"
  },
  "scramble-the-eggs": {
    "src": "images/vocabulary/new/scramble-the-eggs.svg",
    "alt": "「scramble the eggs」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「scramble the eggs」＝卵を炒り卵にする。弱火で卵を炒り卵にしてください。"
  },
  "corner-shop": {
    "src": "images/vocabulary/new/corner-shop.svg",
    "alt": "「corner shop」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「corner shop」＝街角の小型店。その街角の店は焼きたてパンを売っています。"
  },
  "claim-your-baggage": {
    "src": "images/vocabulary/new/claim-your-baggage.svg",
    "alt": "「claim your baggage」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「claim your baggage」＝荷物を受け取る。私たちは荷物を受け取るために待ちました。"
  },
  "sweep-the-kitchen": {
    "src": "images/vocabulary/new/sweep-the-kitchen.svg",
    "alt": "「sweep the kitchen」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「sweep the kitchen」＝台所を掃く。彼は毎晩台所を掃きます。"
  },
  "finish-school": {
    "src": "images/vocabulary/new/finish-school.svg",
    "alt": "「finish school」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「finish school」＝学校を卒業する。彼は18歳で学校を卒業した。"
  },
  "look-pale": {
    "src": "images/vocabulary/new/look-pale.svg",
    "alt": "「look pale」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look pale」＝顔色が悪い。今朝は顔色が悪いですね。"
  },
  "see-you-around": {
    "src": "images/vocabulary/new/see-you-around.svg",
    "alt": "オフィスの廊下で、別々の部屋へ向かう同僚に軽く手を振るイラスト。",
    "caption": "職場などでまた顔を合わせそうな相手に、see you around「またそのうち」と気軽に別れを告げます。"
  },
  "beat-the-other-team": {
    "src": "images/vocabulary/new/beat-the-other-team.svg",
    "alt": "「beat the other team」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「beat the other team」＝相手チームを負かす。私たちは相手チームを簡単に負かしました。"
  },
  "cold-wind": {
    "src": "images/vocabulary/new/cold-wind.svg",
    "alt": "「cold wind」を表すシーン。雪の中で腕をさすり、震えている人。",
    "caption": "「cold wind」＝冷たい風。北から冷たい風が吹いてきた。"
  },
  "turn-off-the-alarm": {
    "src": "images/vocabulary/new/turn-off-the-alarm.svg",
    "alt": "「turn off the alarm」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「turn off the alarm」＝目覚ましを止める。彼女はすぐに目覚ましを止めた。"
  },
  "beat-the-eggs": {
    "src": "images/vocabulary/new/beat-the-eggs.svg",
    "alt": "「beat the eggs」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「beat the eggs」＝卵を溶く。卵に塩ひとつまみを加えて溶いてください。"
  },
  "chain-store": {
    "src": "images/vocabulary/new/chain-store.svg",
    "alt": "「chain store」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「chain store」＝チェーン店。これは人気のチェーン店です。"
  },
  "lost-luggage": {
    "src": "images/vocabulary/new/lost-luggage.svg",
    "alt": "「lost luggage」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「lost luggage」＝紛失した荷物。紛失した荷物はカウンターで届け出てください。"
  },
  "sweep-up-the-crumbs": {
    "src": "images/vocabulary/new/sweep-up-the-crumbs.svg",
    "alt": "「sweep up the crumbs」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「sweep up the crumbs」＝パンくずを掃き集める。パンくずを今すぐ掃き集めてください。"
  },
  "drop-out-of-school": {
    "src": "images/vocabulary/new/drop-out-of-school.svg",
    "alt": "「drop out of school」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「drop out of school」＝学校を中退する。彼は去年学校を中退した。"
  },
  "look-sick": {
    "src": "images/vocabulary/new/look-sick.svg",
    "alt": "「look sick」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「look sick」＝病気に見える。病気に見えるから帰りなさい。"
  },
  "its-been-a-while": {
    "src": "images/vocabulary/new/its-been-a-while.svg",
    "alt": "重なったカレンダーが長い間隔を示すなか、久しぶりに顔を合わせた二人が笑顔で声をかけ合うイラスト。",
    "caption": "しばらく会ったり話したりしていなかった相手に、it's been a while「しばらくぶりですね」と声をかけます。"
  },
  "draw-a-match": {
    "src": "images/vocabulary/new/draw-a-match.svg",
    "alt": "「draw a match」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「draw a match」＝試合を引き分ける。2つのチームは試合を引き分けました。"
  },
  "warm-breeze": {
    "src": "images/vocabulary/new/warm-breeze.svg",
    "alt": "「warm breeze」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「warm breeze」＝暖かいそよ風。暖かいそよ風が窓から入ってきた。"
  },
  "have-a-lie-in": {
    "src": "images/vocabulary/new/have-a-lie-in.svg",
    "alt": "「have a lie-in」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「have a lie-in」＝朝寝坊する、ゆっくり寝る。私たちは土曜日に朝寝坊した。"
  },
  "separate-the-eggs": {
    "src": "images/vocabulary/new/separate-the-eggs.svg",
    "alt": "「separate the eggs」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「separate the eggs」＝卵を黄身と白身に分ける。卵を二つのボウルに注意して黄身と白身に分けてください。"
  },
  "convenience-store": {
    "src": "images/vocabulary/new/convenience-store.svg",
    "alt": "「convenience store」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「convenience store」＝コンビニ。コンビニで水を買いました。"
  },
  "security-check": {
    "src": "images/vocabulary/new/security-check.svg",
    "alt": "空港で乗客が検査ゲートを通り、かばんがベルトコンベヤーで検査機へ運ばれるイラスト。",
    "caption": "空港で乗客や手荷物を調べるのが security check「保安検査」です。"
  },
  "mop-the-kitchen-floor": {
    "src": "images/vocabulary/new/mop-the-kitchen-floor.svg",
    "alt": "「mop the kitchen floor」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「mop the kitchen floor」＝台所の床をモップがけする。彼は昨日台所の床をモップがけしました。"
  },
  "skip-class": {
    "src": "images/vocabulary/new/skip-class.svg",
    "alt": "「skip class」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「skip class」＝授業をサボる。今週はもう授業をサボらないで。"
  },
  "get-sick": {
    "src": "images/vocabulary/new/get-sick.svg",
    "alt": "「get sick」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「get sick」＝病気になる。毎年冬に病気になります。"
  },
  "hows-it-going": {
    "src": "images/vocabulary/new/hows-it-going.svg",
    "alt": "カフェに立ち寄った友人が、エプロンを着て働く相手に新しい仕事の調子をたずねるイラスト。",
    "caption": "新しい仕事などが順調かをたずねるときに how's it going「調子はどう」と言えます。"
  },
  "play-against": {
    "src": "images/vocabulary/new/play-against.svg",
    "alt": "「play against」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play against」＝〜と対戦する。私たちは今日強いチームと対戦します。"
  },
  "bright-sunshine": {
    "src": "images/vocabulary/new/bright-sunshine.svg",
    "alt": "「bright sunshine」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「bright sunshine」＝明るい日差し。庭は明るい日差しであふれていた。"
  },
  "wake-up-early": {
    "src": "images/vocabulary/new/wake-up-early.svg",
    "alt": "窓の外で朝日が昇り始め、時計が早朝を指すころにベッドで起き上がる人のイラスト。",
    "caption": "朝の早い時刻に目を覚ますことを wake up early「早起きする」と言います。"
  },
  "a-boiled-egg": {
    "src": "images/vocabulary/new/a-boiled-egg.svg",
    "alt": "「a boiled egg」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a boiled egg」＝ゆで卵。彼女は毎朝ゆで卵を食べます。"
  },
  "grocery-store": {
    "src": "images/vocabulary/new/grocery-store.svg",
    "alt": "「grocery store」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「grocery store」＝食料品店。その食料品店は9時に閉まります。"
  },
  "go-through-security": {
    "src": "images/vocabulary/new/go-through-security.svg",
    "alt": "「go through security」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go through security」＝保安検査を受ける。私たちはすぐに保安検査を通過しました。"
  },
  "wipe-the-floor": {
    "src": "images/vocabulary/new/wipe-the-floor.svg",
    "alt": "床にひざをついた人が、手で布を押して木の床を拭いているイラスト。",
    "caption": "布を床に当てて汚れを拭き取ることを wipe the floor「床を拭く」と言います。"
  },
  "attend-a-lecture": {
    "src": "images/vocabulary/new/attend-a-lecture.svg",
    "alt": "教室の客席に座った受講生たちが、歴史を解説する講師の方を向いているイラスト。",
    "caption": "会場に行き、講師の話を聞くことを attend a lecture「講義に出席する」と言います。"
  },
  "get-better": {
    "src": "images/vocabulary/new/get-better.svg",
    "alt": "寝込んでいた人が数日を経て回復し、公園で走れるようになったイラスト。",
    "caption": "病気などの状態が改善して元気を取り戻すことを get better「回復する」と言います。"
  },
  "whats-new-with-you": {
    "src": "images/vocabulary/new/whats-new-with-you.svg",
    "alt": "カフェで友人に最近の出来事をたずねると、相手が新しく迎えた子犬の話をするイラスト。",
    "caption": "相手に何か新しい出来事があったか聞くときに what's new with you「最近何かあった」と言います。"
  },
  "home-team": {
    "src": "images/vocabulary/new/home-team.svg",
    "alt": "「home team」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「home team」＝ホームチーム、地元チーム。ホームチームには多くのファンがいます。"
  },
  "clear-sky": {
    "src": "images/vocabulary/new/clear-sky.svg",
    "alt": "「clear sky」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「clear sky」＝澄んだ空、快晴。今朝は澄んだ空だった。"
  },
  "wake-up-late": {
    "src": "images/vocabulary/new/wake-up-late.svg",
    "alt": "日が高くなり時計が午前の遅い時刻を指すなか、驚いてベッドから起き上がる人のイラスト。",
    "caption": "予定より遅い時刻に目を覚ますことを wake up late「遅く起きる」と言います。"
  },
  "eggs-on-toast": {
    "src": "images/vocabulary/new/eggs-on-toast.svg",
    "alt": "「eggs on toast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eggs on toast」＝トーストにのせた卵。私たちは昼食にトーストにのせた卵を食べました。"
  },
  "local-market": {
    "src": "images/vocabulary/new/local-market.svg",
    "alt": "「local market」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「local market」＝地元の市場。私たちは地元の市場で野菜を買います。"
  },
  "passport-control": {
    "src": "images/vocabulary/new/passport-control.svg",
    "alt": "空港で旅行者がかばんを持って列を作り、窓口で審査官が先頭の人のパスポートを確認するイラスト。",
    "caption": "入国時に審査官が旅行者のパスポートなどを確認する窓口が passport control「入国審査」です。"
  },
  "dust-the-furniture": {
    "src": "images/vocabulary/new/dust-the-furniture.svg",
    "alt": "「dust the furniture」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「dust the furniture」＝家具のほこりを払う。彼女は家具のほこりを丁寧に払います。"
  },
  "pay-attention-in-class": {
    "src": "images/vocabulary/new/pay-attention-in-class.svg",
    "alt": "「pay attention in class」を表すシーン。大きな目とスポットライトで、注意を向けている場面。",
    "caption": "「pay attention in class」＝授業に集中する。授業に集中してください。"
  },
  "get-worse": {
    "src": "images/vocabulary/new/get-worse.svg",
    "alt": "昼は軽かった咳が、夜になって覆った口元に何本も勢いの線が出るほどひどくなったイラスト。",
    "caption": "夜になって咳などの症状がひどくなることを get worse「悪化する」と言います。"
  },
  "small-talk": {
    "src": "images/vocabulary/new/small-talk.svg",
    "alt": "会議の開始前に、二人がテーブルをはさんで天気や飲み物の話をするイラスト。",
    "caption": "天気などの身近な話題で交わす軽い会話が small talk「雑談」です。"
  },
  "away-game": {
    "src": "images/vocabulary/new/away-game.svg",
    "alt": "「away game」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「away game」＝遠征試合、アウェー戦。彼らはアウェー戦のたびに遠くへ移動します。"
  },
  "cloudy-sky": {
    "src": "images/vocabulary/new/cloudy-sky.svg",
    "alt": "厚い灰色の雲が窓の外に広がり、部屋の中まで光が弱くなっているイラスト。",
    "caption": "雲が広がって日差しが弱い空を cloudy sky「曇り空」と言います。"
  },
  "sleep-through-the-alarm": {
    "src": "images/vocabulary/new/sleep-through-the-alarm.svg",
    "alt": "「sleep through the alarm」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「sleep through the alarm」＝目覚ましが鳴っても起きない。私はまた目覚ましに気づかず寝過ごした。"
  },
  "toast-the-bread": {
    "src": "images/vocabulary/new/toast-the-bread.svg",
    "alt": "「toast the bread」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「toast the bread」＝パンを焼く。パンがきつね色になるまで焼いてください。"
  },
  "flea-market": {
    "src": "images/vocabulary/new/flea-market.svg",
    "alt": "「flea market」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「flea market」＝フリーマーケット。彼女はフリーマーケットでランプを見つけました。"
  },
  "show-your-passport": {
    "src": "images/vocabulary/new/show-your-passport.svg",
    "alt": "空港の窓口で、旅行者が顔写真のあるページを開いて係員にパスポートを提示するイラスト。",
    "caption": "確認してもらうために旅券を相手に提示することを show your passport「パスポートを見せる」と言います。"
  },
  "wipe-down-the-counter": {
    "src": "images/vocabulary/new/wipe-down-the-counter.svg",
    "alt": "「wipe down the counter」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wipe down the counter」＝カウンターを拭き掃除する。彼はカウンターを素早く拭き掃除しました。"
  },
  "raise-your-hand": {
    "src": "images/vocabulary/new/raise-your-hand.svg",
    "alt": "「raise your hand」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「raise your hand」＝手を挙げる。分かった人は手を挙げて。"
  },
  "catch-a-cold": {
    "src": "images/vocabulary/new/catch-a-cold.svg",
    "alt": "「catch a cold」を表すシーン。雪の中で腕をさすり、震えている人。",
    "caption": "「catch a cold」＝風邪をひく。先週風邪をひきました。"
  },
  "talk-about-the-weather": {
    "src": "images/vocabulary/new/talk-about-the-weather.svg",
    "alt": "「talk about the weather」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「talk about the weather」＝天気の話をする。バス停で天気の話をした。"
  },
  "sports-field": {
    "src": "images/vocabulary/new/sports-field.svg",
    "alt": "「sports field」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「sports field」＝運動場、グラウンド。子どもたちは運動場を走り回りました。"
  },
  "blue-sky": {
    "src": "images/vocabulary/new/blue-sky.svg",
    "alt": "小さな白い雲と明るい太陽が浮かぶ、見渡す限り青く晴れた空のイラスト。",
    "caption": "晴れた日に青く見える空を blue sky「青空」と言います。"
  },
  "feel-sleepy": {
    "src": "images/vocabulary/new/feel-sleepy.svg",
    "alt": "「feel sleepy」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「feel sleepy」＝眠気を感じる。今朝はまだ眠い。"
  },
  "butter-the-toast": {
    "src": "images/vocabulary/new/butter-the-toast.svg",
    "alt": "「butter the toast」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「butter the toast」＝トーストにバターを塗る。トーストがまだ温かいうちにバターを塗ってください。"
  },
  "check-the-price": {
    "src": "images/vocabulary/new/check-the-price.svg",
    "alt": "「check the price」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「check the price」＝値段を確認する。値段を確認していただけますか。"
  },
  "customs-declaration": {
    "src": "images/vocabulary/new/customs-declaration.svg",
    "alt": "開いた旅行かばんの横で、持ち込む品について申告書の欄に鉛筆で記入するイラスト。",
    "caption": "国外から持ち込む品を税関に届け出る手続きが customs declaration「税関申告」です。"
  },
  "vacuum-the-living-room": {
    "src": "images/vocabulary/new/vacuum-the-living-room.svg",
    "alt": "「vacuum the living room」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「vacuum the living room」＝居間に掃除機をかける。私は毎朝居間に掃除機をかけます。"
  },
  "ask-a-question": {
    "src": "images/vocabulary/new/ask-a-question.svg",
    "alt": "授業で生徒が片手をまっすぐに上げ、先生の方を向いて口を開くイラスト。",
    "caption": "わからないことを尋ねるために声をかけることを ask a question「質問する」と言います。"
  },
  "have-a-cold": {
    "src": "images/vocabulary/new/have-a-cold.svg",
    "alt": "「have a cold」を表すシーン。雪の中で腕をさすり、震えている人。",
    "caption": "「have a cold」＝風邪をひいている。彼女は今日風邪をひいています。"
  },
  "catch-up-with-someone": {
    "src": "images/vocabulary/new/catch-up-with-someone.svg",
    "alt": "「catch up with someone」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「catch up with someone」＝〜と近況を話す。近いうちに近況を話そう。"
  },
  "sports-centre": {
    "src": "images/vocabulary/new/sports-centre.svg",
    "alt": "「sports centre」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「sports centre」＝スポーツセンター。新しいスポーツセンターが来月オープンします。"
  },
  "dark-clouds": {
    "src": "images/vocabulary/new/dark-clouds.svg",
    "alt": "黒っぽい雲のかたまりが町全体を覆い、家々に日差しが届かなくなったイラスト。",
    "caption": "日差しをさえぎるほど黒っぽい雲が広がっているときは dark clouds「黒い雲」と言います。"
  },
  "be-half-asleep": {
    "src": "images/vocabulary/new/be-half-asleep.svg",
    "alt": "「be half asleep」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「be half asleep」＝半分眠っている、寝ぼけている。彼は朝食時には寝ぼけていた。"
  },
  "a-slice-of-bread": {
    "src": "images/vocabulary/new/a-slice-of-bread.svg",
    "alt": "「a slice of bread」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a slice of bread」＝パン一切れ。私はジャムを付けたパン一切れを食べました。"
  },
  "look-around": {
    "src": "images/vocabulary/new/look-around.svg",
    "alt": "「look around」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look around」＝見て回る。ただ見て回っているだけです、ありがとう。"
  },
  "go-through-customs": {
    "src": "images/vocabulary/new/go-through-customs.svg",
    "alt": "「go through customs」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go through customs」＝税関を通る。税関を通るのに1時間かかりました。"
  },
  "clean-the-windows": {
    "src": "images/vocabulary/new/clean-the-windows.svg",
    "alt": "「clean the windows」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the windows」＝窓を掃除する。私たちは春に窓を掃除します。"
  },
  "answer-a-question": {
    "src": "images/vocabulary/new/answer-a-question.svg",
    "alt": "先生が抜けた図形をたずね、生徒が正しい形を示しながら答えを言うイラスト。",
    "caption": "たずねられたことに返答する動きが answer a question「質問に答える」です。"
  },
  "have-a-fever": {
    "src": "images/vocabulary/new/have-a-fever.svg",
    "alt": "顔を赤くして寝ている子どもの体温を、そばにいる大人が体温計で確かめるイラスト。",
    "caption": "体温が上がって発熱している状態を have a fever「熱がある」と言います。"
  },
  "get-in-touch-with": {
    "src": "images/vocabulary/new/get-in-touch-with.svg",
    "alt": "「get in touch with」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「get in touch with」＝〜に連絡する。明日あなたに連絡します。"
  },
  "sports-club": {
    "src": "images/vocabulary/new/sports-club.svg",
    "alt": "「sports club」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「sports club」＝スポーツクラブ。彼女は学校のスポーツクラブに入りました。"
  },
  "storm-clouds": {
    "src": "images/vocabulary/new/storm-clouds.svg",
    "alt": "「storm clouds」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「storm clouds」＝嵐の雲。海の上に嵐の雲が集まった。"
  },
  "open-the-curtains": {
    "src": "images/vocabulary/new/open-the-curtains.svg",
    "alt": "窓の前で左右のカーテンを引き開け、明るい日差しを部屋へ入れるイラスト。",
    "caption": "窓を覆っていた布を横へ引く動きが open the curtains「カーテンを開ける」です。"
  },
  "a-loaf-of-bread": {
    "src": "images/vocabulary/new/a-loaf-of-bread.svg",
    "alt": "「a loaf of bread」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a loaf of bread」＝パン一斤。今日パンを一斤買ってきてください。"
  },
  "window-shopping": {
    "src": "images/vocabulary/new/window-shopping.svg",
    "alt": "「window shopping」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「window shopping」＝ウィンドウショッピング。私たちは中心街でウィンドウショッピングをしました。"
  },
  "flight-attendant": {
    "src": "images/vocabulary/new/flight-attendant.svg",
    "alt": "「flight attendant」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「flight attendant」＝客室乗務員。客室乗務員が水を持ってきてくれました。"
  },
  "wash-the-windows": {
    "src": "images/vocabulary/new/wash-the-windows.svg",
    "alt": "「wash the windows」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash the windows」＝窓を洗う。彼らは年に二回窓を洗います。"
  },
  "look-up-a-word": {
    "src": "images/vocabulary/new/look-up-a-word.svg",
    "alt": "「look up a word」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look up a word」＝単語を調べる。辞書で単語を調べなさい。"
  },
  "have-a-cough": {
    "src": "images/vocabulary/new/have-a-cough.svg",
    "alt": "口を手で覆った人が、体を少し前に曲げて咳き込むイラスト。",
    "caption": "喉や胸から息が強く出て咳が続くときに have a cough「咳が出る」と言います。"
  },
  "hear-from-you": {
    "src": "images/vocabulary/new/hear-from-you.svg",
    "alt": "「hear from you」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「hear from you」＝あなたから連絡をもらう。すぐに連絡をもらえるとうれしいです。"
  },
  "sports-day": {
    "src": "images/vocabulary/new/sports-day.svg",
    "alt": "「sports day」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「sports day」＝運動会。私たちの運動会は10月です。"
  },
  "thick-fog": {
    "src": "images/vocabulary/new/thick-fog.svg",
    "alt": "白い霧が空港を覆い、滑走路の先にある飛行機と管制塔がぼんやりとかすむイラスト。",
    "caption": "離れたものが見えにくくなるほど濃い霧を thick fog「濃霧」と言います。"
  },
  "let-in-the-light": {
    "src": "images/vocabulary/new/let-in-the-light.svg",
    "alt": "「let in the light」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「let in the light」＝光を取り入れる。窓を開けて光を取り入れて。"
  },
  "a-crust-of-bread": {
    "src": "images/vocabulary/new/a-crust-of-bread.svg",
    "alt": "「a crust of bread」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a crust of bread」＝パンの耳。その鳥はパンの耳を食べました。"
  },
  "shop-around": {
    "src": "images/vocabulary/new/shop-around.svg",
    "alt": "「shop around」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shop around」＝いくつかの店を比べる。いくつかの店を比べると得です。"
  },
  "direct-flight": {
    "src": "images/vocabulary/new/direct-flight.svg",
    "alt": "「direct flight」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「direct flight」＝直行便。大阪への直行便はありますか。"
  },
  "clean-the-bathroom": {
    "src": "images/vocabulary/new/clean-the-bathroom.svg",
    "alt": "「clean the bathroom」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the bathroom」＝浴室を掃除する。彼女は毎週日曜に浴室を掃除します。"
  },
  "memorize-new-words": {
    "src": "images/vocabulary/new/memorize-new-words.svg",
    "alt": "「memorize new words」を表すシーン。本を開き、電球が光って何かを理解した人。",
    "caption": "「memorize new words」＝新しい単語を覚える。私は毎朝新しい単語を覚える。"
  },
  "have-a-headache": {
    "src": "images/vocabulary/new/have-a-headache.svg",
    "alt": "「have a headache」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「have a headache」＝頭が痛い。少し頭が痛いです。"
  },
  "say-hello-to-someone": {
    "src": "images/vocabulary/new/say-hello-to-someone.svg",
    "alt": "「say hello to someone」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「say hello to someone」＝〜によろしく伝える。ご家族によろしく伝えてね。"
  },
  "sports-fan": {
    "src": "images/vocabulary/new/sports-fan.svg",
    "alt": "「sports fan」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「sports fan」＝スポーツファン。父は大のスポーツファンです。"
  },
  "freezing-cold": {
    "src": "images/vocabulary/new/freezing-cold.svg",
    "alt": "「freezing cold」を表すシーン。雪の中で腕をさすり、震えている人。",
    "caption": "「freezing cold」＝凍えるような寒さ。昨夜は外は凍えるように寒かった。"
  },
  "brush-ones-teeth": {
    "src": "images/vocabulary/new/brush-ones-teeth.svg",
    "alt": "洗面台の鏡を見ながら、泡のついた歯ブラシを口に当てて歯を磨くイラスト。",
    "caption": "歯ブラシで歯の表面を掃除することを brush one's teeth「歯を磨く」と言います。"
  },
  "spread-butter-on-bread": {
    "src": "images/vocabulary/new/spread-butter-on-bread.svg",
    "alt": "「spread butter on bread」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「spread butter on bread」＝パンにバターを塗る。パンにバターを均等に塗ってください。"
  },
  "be-sold-out": {
    "src": "images/vocabulary/new/be-sold-out.svg",
    "alt": "「be sold out」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「be sold out」＝売り切れている。チケットはすぐに売り切れました。"
  },
  "connecting-flight": {
    "src": "images/vocabulary/new/connecting-flight.svg",
    "alt": "「connecting flight」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「connecting flight」＝乗り継ぎ便。乗り継ぎ便に乗り遅れました。"
  },
  "scrub-the-bathtub": {
    "src": "images/vocabulary/new/scrub-the-bathtub.svg",
    "alt": "浴槽の内側に泡が立ち、腕を伸ばした人がブラシで底をこすっているイラスト。",
    "caption": "ブラシなどで浴槽を強くこすって汚れを落とすのが scrub the bathtub「浴槽をこすり洗いする」です。"
  },
  "review-your-notes": {
    "src": "images/vocabulary/new/review-your-notes.svg",
    "alt": "「review your notes」を表すシーン。工具を使って修理している人。",
    "caption": "「review your notes」＝ノートを見直す。試験前にノートを見直して。"
  },
  "have-a-stomachache": {
    "src": "images/vocabulary/new/have-a-stomachache.svg",
    "alt": "学校でお腹が痛くなり、椅子に腰掛けたまま前かがみで腹部を両手で押さえるイラスト。",
    "caption": "お腹が痛い状態を have a stomachache「腹痛がある」と言います。"
  },
  "give-my-regards-to": {
    "src": "images/vocabulary/new/give-my-regards-to.svg",
    "alt": "「give my regards to」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「give my regards to」＝〜によろしくお伝えください。お母さんによろしくお伝えください。"
  },
  "team-spirit": {
    "src": "images/vocabulary/new/team-spirit.svg",
    "alt": "「team spirit」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「team spirit」＝チームスピリット、団結心。良いチームスピリットが勝利を助けます。"
  },
  "boiling-hot": {
    "src": "images/vocabulary/new/boiling-hot.svg",
    "alt": "「boiling hot」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「boiling hot」＝うだるような暑さ。教室はうだるように暑かった。"
  },
  "brush-ones-hair": {
    "src": "images/vocabulary/new/brush-ones-hair.svg",
    "alt": "鏡に向かった人が、ブラシを髪の横に当てて下へとかしているイラスト。",
    "caption": "ヘアブラシを通して髪を整えることを brush one's hair「髪をとかす」と言います。"
  },
  "put-jam-on-toast": {
    "src": "images/vocabulary/new/put-jam-on-toast.svg",
    "alt": "こんがり焼けたトーストに、ナイフで赤いジャムを塗り広げるイラスト。",
    "caption": "焼いた食パンにジャムを塗ることを put jam on toast「トーストにジャムをのせる」と言います。"
  },
  "in-stock": {
    "src": "images/vocabulary/new/in-stock.svg",
    "alt": "店員が探していた色のジャケットを指し、売り場には同じジャケットが何枚も掛かっているイラスト。",
    "caption": "買いたい品が店にあってすぐ売れる状態を in stock「在庫がある」と言います。"
  },
  "catch-a-flight": {
    "src": "images/vocabulary/new/catch-a-flight.svg",
    "alt": "「catch a flight」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「catch a flight」＝飛行機に間に合う。私たちは6時の便に乗らなければなりません。"
  },
  "scrub-the-sink": {
    "src": "images/vocabulary/new/scrub-the-sink.svg",
    "alt": "蛇口の下の流しに泡を立て、ブラシで排水口まわりをこすり洗いしているイラスト。",
    "caption": "流しにこびりついた汚れをこすって落とすことを scrub the sink「流しをこすり洗いする」と言います。"
  },
  "prepare-for-a-test": {
    "src": "images/vocabulary/new/prepare-for-a-test.svg",
    "alt": "「prepare for a test」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「prepare for a test」＝試験の準備をする。私たちは一緒に試験の準備をした。"
  },
  "have-a-sore-throat": {
    "src": "images/vocabulary/new/have-a-sore-throat.svg",
    "alt": "「have a sore throat」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「have a sore throat」＝喉が痛い。今日は喉が痛いです。"
  },
  "run-into-someone": {
    "src": "images/vocabulary/new/run-into-someone.svg",
    "alt": "「run into someone」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「run into someone」＝偶然会う。街で旧友に偶然会った。"
  },
  "team-player": {
    "src": "images/vocabulary/new/team-player.svg",
    "alt": "味方がシュートしやすいように、同じユニフォームの選手へボールをパスするイラスト。",
    "caption": "味方がシュートしやすいようにパスを出す選手のように、チームのためを考えて行動する人が team player「チームに尽くす人」です。"
  },
  "icy-roads": {
    "src": "images/vocabulary/new/icy-roads.svg",
    "alt": "「icy roads」を表すシーン。車に乗って運転している人。",
    "caption": "「icy roads」＝凍結した道路。凍結した道路で運転がとても危険になった。"
  },
  "wash-ones-face": {
    "src": "images/vocabulary/new/wash-ones-face.svg",
    "alt": "「wash one's face」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash one's face」＝顔を洗う。彼は冷たい水で顔を洗った。"
  },
  "fresh-from-the-oven": {
    "src": "images/vocabulary/new/fresh-from-the-oven.svg",
    "alt": "ミトンを着けた手がオーブンから天板を引き出し、パンから湯気が立っているイラスト。",
    "caption": "オーブンから出したばかりの食べ物は fresh from the oven「焼きたての」です。"
  },
  "out-of-stock": {
    "src": "images/vocabulary/new/out-of-stock.svg",
    "alt": "売り場で探している色のジャケットの場所が空き、ほかの色だけが掛かっているイラスト。",
    "caption": "買いたい色やサイズの商品が売れて残っていない状態が out of stock「在庫切れで」です。"
  },
  "miss-a-flight": {
    "src": "images/vocabulary/new/miss-a-flight.svg",
    "alt": "「miss a flight」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「miss a flight」＝飛行機に乗り遅れる。彼は今朝の便に乗り遅れました。"
  },
  "clean-the-toilet": {
    "src": "images/vocabulary/new/clean-the-toilet.svg",
    "alt": "「clean the toilet」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the toilet」＝トイレを掃除する。今日はトイレを掃除してください。"
  },
  "study-hard": {
    "src": "images/vocabulary/new/study-hard.svg",
    "alt": "「study hard」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「study hard」＝一生懸命勉強する。今年は一生懸命勉強すべきだ。"
  },
  "have-a-runny-nose": {
    "src": "images/vocabulary/new/have-a-runny-nose.svg",
    "alt": "鼻水が垂れてきた子どもが、箱から取ったティッシュを鼻の下へ持っていくイラスト。",
    "caption": "鼻水が流れ出る状態を have a runny nose「鼻水が出る」と言います。"
  },
  "bump-into-someone": {
    "src": "images/vocabulary/new/bump-into-someone.svg",
    "alt": "「bump into someone」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「bump into someone」＝ばったり会う。モールで先生にばったり会った。"
  },
  "personal-best": {
    "src": "images/vocabulary/new/personal-best.svg",
    "alt": "「personal best」を表すシーン。トロフィーを掲げ、紙吹雪の中で喜ぶ人。",
    "caption": "「personal best」＝自己最高記録。彼は今日自己最高記録で走りました。"
  },
  "heavy-shower": {
    "src": "images/vocabulary/new/heavy-shower.svg",
    "alt": "「heavy shower」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「heavy shower」＝激しいにわか雨。激しいにわか雨でサッカーの試合が止まった。"
  },
  "wash-ones-hands": {
    "src": "images/vocabulary/new/wash-ones-hands.svg",
    "alt": "「wash one's hands」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash one's hands」＝手を洗う。朝食の前に手を洗いなさい。"
  },
  "a-crusty-loaf": {
    "src": "images/vocabulary/new/a-crusty-loaf.svg",
    "alt": "「a crusty loaf」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a crusty loaf」＝皮がパリッとしたパン。私たちはパン屋で皮がパリッとしたパンを買いました。"
  },
  "stock-up-on": {
    "src": "images/vocabulary/new/stock-up-on.svg",
    "alt": "「stock up on」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「stock up on」＝〜を買いだめする。私たちは米を買いだめしました。"
  },
  "book-a-flight": {
    "src": "images/vocabulary/new/book-a-flight.svg",
    "alt": "「book a flight」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「book a flight」＝航空券を予約する。私はオンラインで航空券を予約しました。"
  },
  "clean-the-mirror": {
    "src": "images/vocabulary/new/clean-the-mirror.svg",
    "alt": "「clean the mirror」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the mirror」＝鏡を掃除する。彼女は酢で鏡を掃除しました。"
  },
  "learn-by-heart": {
    "src": "images/vocabulary/new/learn-by-heart.svg",
    "alt": "「learn by heart」を表すシーン。本を開き、電球が光って何かを理解した人。",
    "caption": "「learn by heart」＝暗記する。今夜その詩を暗記しなさい。"
  },
  "have-a-backache": {
    "src": "images/vocabulary/new/have-a-backache.svg",
    "alt": "「have a backache」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「have a backache」＝腰が痛い。父は腰が痛いです。"
  },
  "come-across-someone": {
    "src": "images/vocabulary/new/come-across-someone.svg",
    "alt": "「come across someone」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「come across someone」＝偶然出会う。図書館で彼女に偶然出会った。"
  },
  "break-a-record": {
    "src": "images/vocabulary/new/break-a-record.svg",
    "alt": "「break a record」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「break a record」＝記録を破る。彼女は世界記録を破りました。"
  },
  "sudden-downpour": {
    "src": "images/vocabulary/new/sudden-downpour.svg",
    "alt": "「sudden downpour」を表すシーン。目を丸くして驚き、星が飛び出している人。",
    "caption": "「sudden downpour」＝突然の土砂降り。突然の土砂降りで服がずぶ濡れになった。"
  },
  "take-a-shower": {
    "src": "images/vocabulary/new/take-a-shower.svg",
    "alt": "浴室でシャワーヘッドから落ちる水を頭と肩に浴びているイラスト。",
    "caption": "シャワーの水で体を洗うことを take a shower「シャワーを浴びる」と言います。"
  },
  "cut-a-slice": {
    "src": "images/vocabulary/new/cut-a-slice.svg",
    "alt": "ナイフで丸いケーキを切り分け、三角形の一切れを小皿にのせるイラスト。",
    "caption": "ケーキやパンから一人分を切り分けることを cut a slice「一切れ切る」と言います。"
  },
  "shop-till-you-drop": {
    "src": "images/vocabulary/new/shop-till-you-drop.svg",
    "alt": "「shop till you drop」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shop till you drop」＝買い物を徹底的に楽しむ。私たちは一日中買い物を楽しみました。"
  },
  "one-way-ticket": {
    "src": "images/vocabulary/new/one-way-ticket.svg",
    "alt": "「one-way ticket」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「one-way ticket」＝片道切符。片道切符を1枚お願いします。"
  },
  "polish-the-furniture": {
    "src": "images/vocabulary/new/polish-the-furniture.svg",
    "alt": "「polish the furniture」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「polish the furniture」＝家具を磨く。彼は毎月家具を磨きます。"
  },
  "do-research": {
    "src": "images/vocabulary/new/do-research.svg",
    "alt": "聞き取った発話の音声波形を見ながら、研究者が記録とグラフを照らし合わせるイラスト。",
    "caption": "データを集め、比較して調べることを do research「研究する」と言います。"
  },
  "have-a-toothache": {
    "src": "images/vocabulary/new/have-a-toothache.svg",
    "alt": "「have a toothache」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「have a toothache」＝歯が痛い。ひどい歯痛があります。"
  },
  "get-together-with-friends": {
    "src": "images/vocabulary/new/get-together-with-friends.svg",
    "alt": "「get together with friends」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get together with friends」＝友達と集まる。私たちは毎月友達と集まる。"
  },
  "set-a-record": {
    "src": "images/vocabulary/new/set-a-record.svg",
    "alt": "走者がゴールのテープを切り、ストップウォッチと以前の記録を上回ったグラフが添えられたイラスト。",
    "caption": "競技でそれまでより優れた成績を出して新しい記録を作ることを set a record「記録を樹立する」と言います。"
  },
  "weather-conditions": {
    "src": "images/vocabulary/new/weather-conditions.svg",
    "alt": "「weather conditions」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「weather conditions」＝気象状況。気象状況はスキーに最適だった。"
  },
  "take-a-quick-shower": {
    "src": "images/vocabulary/new/take-a-quick-shower.svg",
    "alt": "水が流れるシャワーの下にいる人と、そのそばに短い時間を示すタイマーを描いたイラスト。",
    "caption": "take a quick shower は「さっとシャワーを浴びる」。急いで身支度をするときのように、短時間で浴びることです。"
  },
  "butter-both-sides": {
    "src": "images/vocabulary/new/butter-both-sides.svg",
    "alt": "「butter both sides」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「butter both sides」＝両面にバターを塗る。サンドイッチの両面にバターを塗ってください。"
  },
  "food-court": {
    "src": "images/vocabulary/new/food-court.svg",
    "alt": "「food court」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「food court」＝フードコート。フードコートはとても混んでいました。"
  },
  "round-trip-ticket": {
    "src": "images/vocabulary/new/round-trip-ticket.svg",
    "alt": "「round-trip ticket」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「round-trip ticket」＝往復切符。彼女はローマまでの往復切符を買いました。"
  },
  "take-out-the-rubbish": {
    "src": "images/vocabulary/new/take-out-the-rubbish.svg",
    "alt": "「take out the rubbish」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「take out the rubbish」＝ごみを出す。私は毎晩ごみを出します。"
  },
  "write-a-report": {
    "src": "images/vocabulary/new/write-a-report.svg",
    "alt": "机の上で、グラフを添えたレポートに鉛筆で書き込んでいる手のイラスト。",
    "caption": "write a report は「レポートを書く」。調べた内容や結果を文章にまとめるときに使えます。"
  },
  "have-a-temperature": {
    "src": "images/vocabulary/new/have-a-temperature.svg",
    "alt": "ベッドの赤ちゃんの額に手を当てる保護者と、そばに置かれた体温計のイラスト。",
    "caption": "have a temperature は「熱がある」。体温が普段より上がって発熱している状態です。"
  },
  "hang-out-with-friends": {
    "src": "images/vocabulary/new/hang-out-with-friends.svg",
    "alt": "「hang out with friends」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「hang out with friends」＝友達と遊ぶ。週末は友達と遊ぶ。"
  },
  "hold-a-record": {
    "src": "images/vocabulary/new/hold-a-record.svg",
    "alt": "大会で一番高い表彰台にいる走者と、後の大会でもその走者の記録を越えない成績を描いたイラスト。",
    "caption": "hold a record は「記録を保持する」。出した記録がまだ破られていないときに使います。"
  },
  "climate-change": {
    "src": "images/vocabulary/new/climate-change.svg",
    "alt": "緑の多い畑と、ひび割れた土や強い雨で水につかった畑を地球の周りに描いたイラスト。",
    "caption": "climate change は「気候変動」。干ばつや大雨など、長期的に気候の傾向が変わることです。"
  },
  "take-a-bath": {
    "src": "images/vocabulary/new/take-a-bath.svg",
    "alt": "「take a bath」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「take a bath」＝お風呂に入る。彼女は寝る前にお風呂に入る。"
  },
  "go-stale": {
    "src": "images/vocabulary/new/go-stale.svg",
    "alt": "「go stale」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go stale」＝古くなる、硬くなる。パンは二日で古くなります。"
  },
  "at-the-checkout": {
    "src": "images/vocabulary/new/at-the-checkout.svg",
    "alt": "「at the checkout」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「at the checkout」＝レジで。レジでお支払いください。"
  },
  "fly-first-class": {
    "src": "images/vocabulary/new/fly-first-class.svg",
    "alt": "「fly first class」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「fly first class」＝ファーストクラスで飛ぶ。彼らはパリへファーストクラスで飛びました。"
  },
  "empty-the-bin": {
    "src": "images/vocabulary/new/empty-the-bin.svg",
    "alt": "台所の小さなごみ箱を逆さに傾け、紙くずなどを大きなごみ袋へ落とすイラスト。",
    "caption": "empty the bin は「ごみ箱を空にする」。ごみ箱に入っているごみを取り出して、中を空にします。"
  },
  "give-a-presentation": {
    "src": "images/vocabulary/new/give-a-presentation.svg",
    "alt": "発表者が前に立ってグラフを指し示し、席に着いた聞き手が画面を見ているイラスト。",
    "caption": "give a presentation は「発表する」。資料を使って、聞き手に調べたことや考えを伝える場面です。"
  },
  "take-a-pill": {
    "src": "images/vocabulary/new/take-a-pill.svg",
    "alt": "「take a pill」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「take a pill」＝薬を1錠飲む。彼女は毎朝薬を1錠飲みます。"
  },
  "spend-time-with-family": {
    "src": "images/vocabulary/new/spend-time-with-family.svg",
    "alt": "「spend time with family」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「spend time with family」＝家族と時間を過ごす。日曜日は家族と時間を過ごす。"
  },
  "in-good-shape": {
    "src": "images/vocabulary/new/in-good-shape.svg",
    "alt": "「in good shape」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「in good shape」＝体調が良い、調子が良い。定期的な運動で体調が良いままでいられます。"
  },
  "global-warming": {
    "src": "images/vocabulary/new/global-warming.svg",
    "alt": "海と大陸が見える地球のそばに、赤い液柱が高く上がった温度計を描いたイラスト。",
    "caption": "global warming は「地球温暖化」。地球全体の平均気温が長期的に上がることです。"
  },
  "have-a-shave": {
    "src": "images/vocabulary/new/have-a-shave.svg",
    "alt": "洗面台の鏡を見ながら、泡を付けたあごにカミソリを当てている人のイラスト。",
    "caption": "have a shave は「ひげをそる」。洗顔や身支度のときに、顔のひげを剃ることです。"
  },
  "a-bowl-of-cereal": {
    "src": "images/vocabulary/new/a-bowl-of-cereal.svg",
    "alt": "朝食のテーブルに置かれた、牛乳とシリアルの入ったボウルとスプーンのイラスト。",
    "caption": "a bowl of cereal は「シリアルのボウル一杯」。ボウルに盛った一人分の朝食を表しています。"
  },
  "express-lane": {
    "src": "images/vocabulary/new/express-lane.svg",
    "alt": "スーパーのレジのうち、商品が少ない買い物客が稲妻の看板がある専用レーンを使うイラスト。",
    "caption": "express lane は「少量の買い物向けの優先レジ」。買い物かごの中身が少ない人が、短時間で会計を済ませるために使うレーンです。"
  },
  "economy-class": {
    "src": "images/vocabulary/new/economy-class.svg",
    "alt": "「economy class」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「economy class」＝エコノミークラス。私たちは去年エコノミークラスで飛びました。"
  },
  "change-the-trash-bag": {
    "src": "images/vocabulary/new/change-the-trash-bag.svg",
    "alt": "口を結んだ古いごみ袋を外に置き、新しい袋の縁を空のごみ箱にかぶせるイラスト。",
    "caption": "change the trash bag は「ごみ袋を替える」。いっぱいになった袋を外し、新しい袋を取り付けるときに使います。"
  },
  "join-a-study-group": {
    "src": "images/vocabulary/new/join-a-study-group.svg",
    "alt": "「join a study group」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「join a study group」＝勉強会に参加する。昨日勉強会に参加した。"
  },
  "go-to-bed-early": {
    "src": "images/vocabulary/new/go-to-bed-early.svg",
    "alt": "「go to bed early」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「go to bed early」＝早く寝る。早く寝たほうがいいですよ。"
  },
  "have-a-chat-with": {
    "src": "images/vocabulary/new/have-a-chat-with.svg",
    "alt": "庭の柵越しに二人の隣人が笑顔で話し、それぞれの言葉を吹き出しで示したイラスト。",
    "caption": "have a chat with は「〜とおしゃべりする」。隣人や友人などと、気軽に話をするときに使います。"
  },
  "out-of-shape": {
    "src": "images/vocabulary/new/out-of-shape.svg",
    "alt": "「out of shape」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「out of shape」＝体調が悪い、運動不足で。最近運動不足で体調が良くないです。"
  },
  "high-temperature": {
    "src": "images/vocabulary/new/high-temperature.svg",
    "alt": "強い日差しの下で角氷が溶けて水たまりができ、そばの温度計が高い位置を示すイラスト。",
    "caption": "high temperature は「高温・高熱」。暑さで氷がすぐ溶けるような、高い温度を指します。"
  },
  "put-on-makeup": {
    "src": "images/vocabulary/new/put-on-makeup.svg",
    "alt": "手鏡で口元を見ながら、唇に口紅を塗っている人のイラスト。",
    "caption": "put on makeup は「化粧をする」。口紅やファンデーションなどを顔に付ける動作を表します。"
  },
  "pour-the-milk": {
    "src": "images/vocabulary/new/pour-the-milk.svg",
    "alt": "傾けた牛乳パックから白い牛乳が流れ、シリアルのボウルへ入っていくイラスト。",
    "caption": "pour the milk は「牛乳を注ぐ」。傾けた容器から牛乳を別の入れ物へ流し入れることです。"
  },
  "queue-up": {
    "src": "images/vocabulary/new/queue-up.svg",
    "alt": "「queue up」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「queue up」＝列に並ぶ。人々は店の外に列を作りました。"
  },
  "take-off-time": {
    "src": "images/vocabulary/new/take-off-time.svg",
    "alt": "「take-off time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「take-off time」＝離陸時刻。チケットで離陸時刻を確認してください。"
  },
  "throw-away-the-garbage": {
    "src": "images/vocabulary/new/throw-away-the-garbage.svg",
    "alt": "「throw away the garbage」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「throw away the garbage」＝ごみを捨てる。今すぐごみを捨ててください。"
  },
  "work-on-a-project": {
    "src": "images/vocabulary/new/work-on-a-project.svg",
    "alt": "「work on a project」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work on a project」＝プロジェクトに取り組む。私たちは今プロジェクトに取り組んでいる。"
  },
  "get-some-rest": {
    "src": "images/vocabulary/new/get-some-rest.svg",
    "alt": "「get some rest」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「get some rest」＝休養をとる。今週末は休養をとってください。"
  },
  "have-a-nice-weekend": {
    "src": "images/vocabulary/new/have-a-nice-weekend.svg",
    "alt": "「have a nice weekend」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「have a nice weekend」＝良い週末を。ご家族と良い週末を。"
  },
  "get-fit": {
    "src": "images/vocabulary/new/get-fit.svg",
    "alt": "「get fit」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「get fit」＝体を鍛える、健康になる。彼は今年体を鍛えたいと思っています。"
  },
  "low-temperature": {
    "src": "images/vocabulary/new/low-temperature.svg",
    "alt": "霜の降りた畑の小さな苗の横で、青い液柱が低い位置を示す温度計のイラスト。",
    "caption": "low temperature は「低温」。気温などが低いことです。図では、低温の畑で苗が小さいままです。"
  },
  "do-ones-makeup": {
    "src": "images/vocabulary/new/do-ones-makeup.svg",
    "alt": "鏡の前で頬にブラシを当ててメイクをし、台の上にアイシャドウや口紅を広げたイラスト。",
    "caption": "do one's makeup は「化粧をする」。鏡の前で顔を整えるように、自分のメイクをすることです。"
  },
  "add-some-sugar": {
    "src": "images/vocabulary/new/add-some-sugar.svg",
    "alt": "スプーンに少量の砂糖をすくい、カップの飲み物へ振り入れるイラスト。",
    "caption": "add some sugar は「砂糖を少し加える」。砂糖をひとすくい足して、飲み物や料理の甘さを調整します。"
  },
  "wait-in-line": {
    "src": "images/vocabulary/new/wait-in-line.svg",
    "alt": "「wait in line」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「wait in line」＝列で待つ。列で待つのが嫌いです。"
  },
  "land-at-the-airport": {
    "src": "images/vocabulary/new/land-at-the-airport.svg",
    "alt": "「land at the airport」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「land at the airport」＝空港に着陸する。私たちは正午に空港へ着陸しました。"
  },
  "throw-out-the-trash": {
    "src": "images/vocabulary/new/throw-out-the-trash.svg",
    "alt": "「throw out the trash」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「throw out the trash」＝ごみを捨てる。彼は昨夜ごみを捨てました。"
  },
  "meet-a-deadline": {
    "src": "images/vocabulary/new/meet-a-deadline.svg",
    "alt": "「meet a deadline」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「meet a deadline」＝締め切りに間に合う。私たちは楽に締め切りに間に合った。"
  },
  "work-too-hard": {
    "src": "images/vocabulary/new/work-too-hard.svg",
    "alt": "「work too hard」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work too hard」＝働きすぎる。今日は働きすぎないでください。"
  },
  "it-was-nice-talking-to-you": {
    "src": "images/vocabulary/new/it-was-nice-talking-to-you.svg",
    "alt": "カフェで話を終えた二人が、空になったカップの横で笑顔で手を振り合っているイラスト。",
    "caption": "it was nice talking to you は「話せてよかったです」。会話を終えるとき、相手との会話が楽しかったと伝えるあいさつです。"
  },
  "join-a-gym": {
    "src": "images/vocabulary/new/join-a-gym.svg",
    "alt": "トレーニング器具が並ぶジムの受付で、申込書を記入して会員カードを受け取るイラスト。",
    "caption": "join a gym は「ジムに入会する」。受付で手続きをして、ジムを利用できる会員になります。"
  },
  "rainy-season": {
    "src": "images/vocabulary/new/rainy-season.svg",
    "alt": "「rainy season」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「rainy season」＝雨季、梅雨。ここでは雨季は6月に始まる。"
  },
  "comb-ones-hair": {
    "src": "images/vocabulary/new/comb-ones-hair.svg",
    "alt": "鏡の前で、くしを頭の上から髪に沿って横へ動かしている人のイラスト。",
    "caption": "comb one's hair は「髪をくしでとく」。くしを髪に通して、もつれをほどいたり形を整えたりします。"
  },
  "peel-a-banana": {
    "src": "images/vocabulary/new/peel-a-banana.svg",
    "alt": "片手で持ったバナナの黄色い皮をもう片方の手で下へめくり、白い実を出すイラスト。",
    "caption": "peel a banana は「バナナの皮をむく」。黄色い皮を取り除き、食べられる中身を出します。"
  },
  "pay-at-the-counter": {
    "src": "images/vocabulary/new/pay-at-the-counter.svg",
    "alt": "「pay at the counter」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay at the counter」＝カウンターで支払う。カウンターで支払えます。"
  },
  "delayed-flight": {
    "src": "images/vocabulary/new/delayed-flight.svg",
    "alt": "「delayed flight」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「delayed flight」＝遅れた便。私たちの遅れた便は真夜中に出発しました。"
  },
  "put-out-the-bins": {
    "src": "images/vocabulary/new/put-out-the-bins.svg",
    "alt": "「put out the bins」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put out the bins」＝ごみ箱を出す。月曜の夜にごみ箱を出してください。"
  },
  "miss-a-deadline": {
    "src": "images/vocabulary/new/miss-a-deadline.svg",
    "alt": "「miss a deadline」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「miss a deadline」＝締め切りに遅れる。二度と締め切りに遅れないで。"
  },
  "eat-too-much": {
    "src": "images/vocabulary/new/eat-too-much.svg",
    "alt": "「eat too much」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat too much」＝食べすぎる。昨夜は食べすぎました。"
  },
  "same-to-you": {
    "src": "images/vocabulary/new/same-to-you.svg",
    "alt": "仕事帰りの二人が、休みの日を示す同じカレンダーと日差しの絵を交わしているイラスト。",
    "caption": "same to you は「こちらこそ・あなたもね」。「よい週末を」と言われ、こちらからも同じように願うときの返事です。"
  },
  "go-to-the-gym": {
    "src": "images/vocabulary/new/go-to-the-gym.svg",
    "alt": "「go to the gym」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to the gym」＝ジムに行く。毎朝ジムに行きます。"
  },
  "dry-season": {
    "src": "images/vocabulary/new/dry-season.svg",
    "alt": "「dry season」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「dry season」＝乾季。乾季には水が不足する。"
  },
  "dry-ones-hair": {
    "src": "images/vocabulary/new/dry-ones-hair.svg",
    "alt": "「dry one's hair」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「dry one's hair」＝髪を乾かす。彼女はタオルで髪を乾かした。"
  },
  "slice-some-fruit": {
    "src": "images/vocabulary/new/slice-some-fruit.svg",
    "alt": "まな板の上でキウイを包丁で薄く切り、横に切ったイチゴとオレンジを並べたイラスト。",
    "caption": "slice some fruit は「果物をいくつか切る」。何種類かの果物を、サラダなどに使いやすいよう薄く切ります。"
  },
  "customer-service": {
    "src": "images/vocabulary/new/customer-service.svg",
    "alt": "「customer service」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「customer service」＝顧客サービス。顧客サービスは素晴らしかったです。"
  },
  "cancelled-flight": {
    "src": "images/vocabulary/new/cancelled-flight.svg",
    "alt": "「cancelled flight」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「cancelled flight」＝欠航した便。彼らは欠航した便の払い戻しを申し出ました。"
  },
  "collect-the-rubbish": {
    "src": "images/vocabulary/new/collect-the-rubbish.svg",
    "alt": "収集員が通りに並んだごみ袋を拾い、収集車の荷台へ運んでいるイラスト。",
    "caption": "collect the rubbish は「ごみを集める」。決まった収集日に、各家庭のごみを拾い集める場面です。"
  },
  "set-a-deadline": {
    "src": "images/vocabulary/new/set-a-deadline.svg",
    "alt": "「set a deadline」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「set a deadline」＝締め切りを設定する。金曜日を締め切りにしよう。"
  },
  "lose-weight": {
    "src": "images/vocabulary/new/lose-weight.svg",
    "alt": "「lose weight」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「lose weight」＝体重を減らす。彼女は体重を減らしたいと思っています。"
  },
  "you-too": {
    "src": "images/vocabulary/new/you-too.svg",
    "alt": "朝に分かれる二人が、相手の一日がよいものになるよう同じ太陽の吹き出しであいさつするイラスト。",
    "caption": "you too は「あなたもね」。「よい一日を」などの言葉に、相手にも同じことを願って返す表現です。"
  },
  "lift-weights": {
    "src": "images/vocabulary/new/lift-weights.svg",
    "alt": "ジムで両手にダンベルを持った人が、ひじを曲げておもりを肩の高さへ引き上げるイラスト。",
    "caption": "lift weights は「重量挙げをする・筋トレをする」。ダンベルなどの重りを持ち上げて筋力を鍛える場面です。"
  },
  "wet-weather": {
    "src": "images/vocabulary/new/wet-weather.svg",
    "alt": "「wet weather」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「wet weather」＝雨模様。雨模様で一日中家にいた。"
  },
  "blow-dry-ones-hair": {
    "src": "images/vocabulary/new/blow-dry-ones-hair.svg",
    "alt": "「blow-dry one's hair」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「blow-dry one's hair」＝ドライヤーで髪を乾かす。私は毎朝ドライヤーで髪を乾かす。"
  },
  "a-bowl-of-yogurt": {
    "src": "images/vocabulary/new/a-bowl-of-yogurt.svg",
    "alt": "白いヨーグルトを盛ったボウルに、はちみつが糸を引いてかかるイラスト。",
    "caption": "a bowl of yogurt は「ヨーグルト一杯」。ボウルに盛った一人分のヨーグルトを表しています。"
  },
  "customer-service-desk": {
    "src": "images/vocabulary/new/customer-service-desk.svg",
    "alt": "「customer service desk」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「customer service desk」＝顧客サービス窓口。顧客サービス窓口で尋ねてください。"
  },
  "departure-lounge": {
    "src": "images/vocabulary/new/departure-lounge.svg",
    "alt": "大きな窓から飛行機が見える空港の待合室で、乗客が荷物をそばに置いて待つイラスト。",
    "caption": "departure lounge は「出発ラウンジ」。保安検査の後など、搭乗の案内を待つ空港の待合スペースです。"
  },
  "pick-up-the-litter": {
    "src": "images/vocabulary/new/pick-up-the-litter.svg",
    "alt": "「pick up the litter」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「pick up the litter」＝ごみを拾う。私たちは公園でごみを拾いました。"
  },
  "keep-a-notebook": {
    "src": "images/vocabulary/new/keep-a-notebook.svg",
    "alt": "日付ごとの仕切りがあるノートを開き、絵を添えながら新しい単語を記録するイラスト。",
    "caption": "keep a notebook は「ノートを付ける」。新しく覚えた単語などを一冊のノートに継続して記録することです。"
  },
  "gain-weight": {
    "src": "images/vocabulary/new/gain-weight.svg",
    "alt": "「gain weight」を表すシーン。ものさしと天秤で測っている場面。",
    "caption": "「gain weight」＝体重が増える。この冬は体重が増えました。"
  },
  "good-to-see-you-again": {
    "src": "images/vocabulary/new/good-to-see-you-again.svg",
    "alt": "「good to see you again」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「good to see you again」＝また会えてうれしいです。また会えてうれしいです。"
  },
  "do-exercise": {
    "src": "images/vocabulary/new/do-exercise.svg",
    "alt": "「do exercise」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「do exercise」＝運動をする。医者は毎日運動すべきだと言います。"
  },
  "fine-weather": {
    "src": "images/vocabulary/new/fine-weather.svg",
    "alt": "「fine weather」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「fine weather」＝晴天。旅行中は晴天を楽しんだ。"
  },
  "tie-ones-shoes": {
    "src": "images/vocabulary/new/tie-ones-shoes.svg",
    "alt": "「tie one's shoes」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「tie one's shoes」＝靴のひもを結ぶ。彼はドアのところで靴のひもを結んだ。"
  },
  "top-with-berries": {
    "src": "images/vocabulary/new/top-with-berries.svg",
    "alt": "手でつまんだベリーを、ボウルに入ったヨーグルトの上に落としているイラスト。",
    "caption": "top with berries は「ベリーをのせる」。仕上げにベリーをヨーグルトやデザートの上へ置くことです。"
  },
  "ask-for-a-refund": {
    "src": "images/vocabulary/new/ask-for-a-refund.svg",
    "alt": "「ask for a refund」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「ask for a refund」＝返金を求める。彼女は丁寧に返金を求めました。"
  },
  "arrival-time": {
    "src": "images/vocabulary/new/arrival-time.svg",
    "alt": "「arrival time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「arrival time」＝到着時刻。ロンドンへの到着時刻は何時ですか。"
  },
  "tidy-the-desk": {
    "src": "images/vocabulary/new/tidy-the-desk.svg",
    "alt": "「tidy the desk」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「tidy the desk」＝机を片づける。彼は毎晩机を片づけます。"
  },
  "take-a-course": {
    "src": "images/vocabulary/new/take-a-course.svg",
    "alt": "デザイン講座で受講者が先生の見本を見ながら、机で自分の配色課題に取り組むイラスト。",
    "caption": "take a course は「講座を受ける」。授業を受けながら、ある分野を体系的に学ぶときに使います。"
  },
  "put-on-weight": {
    "src": "images/vocabulary/new/put-on-weight.svg",
    "alt": "「put on weight」を表すシーン。ものさしと天秤で測っている場面。",
    "caption": "「put on weight」＝太る、体重が増える。彼は禁煙後に体重が増えました。"
  },
  "welcome-back": {
    "src": "images/vocabulary/new/welcome-back.svg",
    "alt": "「welcome back」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「welcome back」＝おかえりなさい。長い旅行からおかえりなさい。"
  },
  "take-exercise": {
    "src": "images/vocabulary/new/take-exercise.svg",
    "alt": "「take exercise」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「take exercise」＝運動をする。高齢者は定期的に運動すべきです。"
  },
  "mild-weather": {
    "src": "images/vocabulary/new/mild-weather.svg",
    "alt": "「mild weather」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「mild weather」＝穏やかな天気。穏やかな天気は春によくある。"
  },
  "put-on-ones-shoes": {
    "src": "images/vocabulary/new/put-on-ones-shoes.svg",
    "alt": "「put on one's shoes」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「put on one's shoes」＝靴を履く。彼女は素早く靴を履いた。"
  },
  "a-piece-of-fruit": {
    "src": "images/vocabulary/new/a-piece-of-fruit.svg",
    "alt": "出かける前に、複数の果物が入ったかごからリンゴを一個だけ手に取るイラスト。",
    "caption": "a piece of fruit は「果物一個」。リンゴやオレンジなどを、一つだけ取ったり勧めたりするときの言い方です。"
  },
  "get-a-refund": {
    "src": "images/vocabulary/new/get-a-refund.svg",
    "alt": "「get a refund」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「get a refund」＝返金を受ける。全額返金を受けました。"
  },
  "departure-time": {
    "src": "images/vocabulary/new/departure-time.svg",
    "alt": "「departure time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「departure time」＝出発時刻。出発時刻が変更になりました。"
  },
  "clear-up-the-mess": {
    "src": "images/vocabulary/new/clear-up-the-mess.svg",
    "alt": "「clear up the mess」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「clear up the mess」＝散らかったものを片づける。一緒に散らかったものを片づけましょう。"
  },
  "sign-up-for-a-class": {
    "src": "images/vocabulary/new/sign-up-for-a-class.svg",
    "alt": "「sign up for a class」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「sign up for a class」＝クラスに申し込む。今日クラスに申し込んだ。"
  },
  "keep-fit": {
    "src": "images/vocabulary/new/keep-fit.svg",
    "alt": "プールで泳いでいる人の横に、定期的な運動を表すチェック付きの予定表を描いたイラスト。",
    "caption": "keep fit は「健康を保つ」。定期的に泳ぐなど、運動を続けて体の調子を保つことです。"
  },
  "say-goodbye-to-someone": {
    "src": "images/vocabulary/new/say-goodbye-to-someone.svg",
    "alt": "出発する人がスーツケースを持って、玄関に並ぶホストファミリーに振り返って手を振るイラスト。",
    "caption": "say goodbye to someone は「〜に別れを告げる」。別れる前に、見送る相手へさよならを伝えることです。"
  },
  "take-up-a-sport": {
    "src": "images/vocabulary/new/take-up-a-sport.svg",
    "alt": "「take up a sport」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「take up a sport」＝スポーツを始める。彼は去年の春テニスを始めました。"
  },
  "freezing-point": {
    "src": "images/vocabulary/new/freezing-point.svg",
    "alt": "「freezing point」を表すシーン。雪の中で腕をさすり、震えている人。",
    "caption": "「freezing point」＝氷点。気温は氷点下まで下がった。"
  },
  "take-off-ones-shoes": {
    "src": "images/vocabulary/new/take-off-ones-shoes.svg",
    "alt": "「take off one's shoes」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「take off one's shoes」＝靴を脱ぐ。ここで靴を脱いでください。"
  },
  "squeeze-some-lemon": {
    "src": "images/vocabulary/new/squeeze-some-lemon.svg",
    "alt": "焼いた魚の上で手に持ったレモンを搾り、しずくが魚に落ちていくイラスト。",
    "caption": "squeeze some lemon は「レモンを搾る」。果実を押して果汁を出し、図のように料理に風味を加えます。"
  },
  "return-an-item": {
    "src": "images/vocabulary/new/return-an-item.svg",
    "alt": "「return an item」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「return an item」＝商品を返品する。1週間以内なら商品を返品できます。"
  },
  "excess-baggage": {
    "src": "images/vocabulary/new/excess-baggage.svg",
    "alt": "「excess baggage」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「excess baggage」＝超過手荷物。私たちは超過手荷物の料金を払わなければなりませんでした。"
  },
  "clean-up-the-mess": {
    "src": "images/vocabulary/new/clean-up-the-mess.svg",
    "alt": "「clean up the mess」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean up the mess」＝散らかったものをきれいにする。彼女は散らかったものを素早く片づけました。"
  },
  "drop-a-class": {
    "src": "images/vocabulary/new/drop-a-class.svg",
    "alt": "「drop a class」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「drop a class」＝授業を取りやめる。彼は先週授業を取りやめた。"
  },
  "go-jogging": {
    "src": "images/vocabulary/new/go-jogging.svg",
    "alt": "「go jogging」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go jogging」＝ジョギングに行く。毎朝ジョギングに行きます。"
  },
  "part-ways": {
    "src": "images/vocabulary/new/part-ways.svg",
    "alt": "コンサート会場を出た二人が、分かれ道で互いに反対の方向へ歩き出すイラスト。",
    "caption": "part ways は「別れ別れになる」。一緒にいた人たちが別々の方向へ向かうときに使います。"
  },
  "give-up-a-sport": {
    "src": "images/vocabulary/new/give-up-a-sport.svg",
    "alt": "「give up a sport」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「give up a sport」＝スポーツをやめる。彼女はけがの後で水泳をやめました。"
  },
  "heat-wave": {
    "src": "images/vocabulary/new/heat-wave.svg",
    "alt": "「heat wave」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「heat wave」＝熱波。先週熱波が町を襲った。"
  },
  "get-dressed": {
    "src": "images/vocabulary/new/get-dressed.svg",
    "alt": "「get dressed」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「get dressed」＝服を着る、身支度する。私は朝食後に服を着る。"
  },
  "mix-in-the-honey": {
    "src": "images/vocabulary/new/mix-in-the-honey.svg",
    "alt": "はちみつを流し入れたボウルをスプーンでかき混ぜ、渦ができているイラスト。",
    "caption": "mix in the honey は「はちみつを混ぜ込む」。加えたはちみつが全体になじむよう、ほかの材料と一緒に混ぜます。"
  },
  "exchange-an-item": {
    "src": "images/vocabulary/new/exchange-an-item.svg",
    "alt": "店員と買い物客がカウンター越しに返品するシャツと交換品のシャツを互いに渡すイラスト。",
    "caption": "exchange an item は「商品を交換する」。買った商品を、別の色やサイズなどの品に取り替えてもらうことです。"
  },
  "fasten-your-seat-belt": {
    "src": "images/vocabulary/new/fasten-your-seat-belt.svg",
    "alt": "座席の乗客が腰の左右からベルトを引き寄せて、金具をバックルへ差し込むイラスト。",
    "caption": "fasten your seat belt は「シートベルトを締める」。飛行機や車で、帯の金具を留めて体を座席に固定します。"
  },
  "make-a-mess": {
    "src": "images/vocabulary/new/make-a-mess.svg",
    "alt": "子どもたちがおもちゃ箱をひっくり返し、積み木やおもちゃを床いっぱいに散らかすイラスト。",
    "caption": "make a mess は「散らかす」。物をあちこちに置いたり落としたりして、散らかった状態にすることです。"
  },
  "teach-yourself": {
    "src": "images/vocabulary/new/teach-yourself.svg",
    "alt": "「teach yourself」を表すシーン。黒板の前で説明し、指し示している人。",
    "caption": "「teach yourself」＝独学する。彼女は独学でギターを弾けるようになった。"
  },
  "stay-active": {
    "src": "images/vocabulary/new/stay-active.svg",
    "alt": "白髪の男性が公園を歩き、後ろに自転車と庭の手入れをする場面を描いたイラスト。",
    "caption": "stay active は「活動的に過ごす」。歩いたり、自転車に乗ったり、庭仕事をしたりして、普段から体を動かします。"
  },
  "keep-in-contact": {
    "src": "images/vocabulary/new/keep-in-contact.svg",
    "alt": "「keep in contact」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「keep in contact」＝連絡を保つ。私と連絡を保っていてください。"
  },
  "on-the-bench": {
    "src": "images/vocabulary/new/on-the-bench.svg",
    "alt": "試合で選手がコートを走る間、控え選手がユニフォーム姿でコート脇のベンチに座るイラスト。",
    "caption": "on the bench は「ベンチにいる・控えの」。スポーツでは、選手が出場せずベンチで待機している場面にも使います。"
  },
  "cold-snap": {
    "src": "images/vocabulary/new/cold-snap.svg",
    "alt": "「cold snap」を表すシーン。雪の中で腕をさすり、震えている人。",
    "caption": "「cold snap」＝寒波。寒波で多くの若い植物が枯れた。"
  },
  "get-undressed": {
    "src": "images/vocabulary/new/get-undressed.svg",
    "alt": "「get undressed」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「get undressed」＝服を脱ぐ。彼は服を脱いでベッドに入った。"
  },
  "a-ham-sandwich": {
    "src": "images/vocabulary/new/a-ham-sandwich.svg",
    "alt": "「a ham sandwich」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a ham sandwich」＝ハムサンド。彼はハムサンドとコーヒーを注文しました。"
  },
  "keep-the-receipt": {
    "src": "images/vocabulary/new/keep-the-receipt.svg",
    "alt": "買い物でもらったレシートを、ほかのレシートと一緒に仕切りのある引き出しへ入れるイラスト。",
    "caption": "keep the receipt は「レシートを取っておく」。返品や交換が必要になったときのために、買い物のレシートを捨てずに保管します。"
  },
  "overhead-bin": {
    "src": "images/vocabulary/new/overhead-bin.svg",
    "alt": "「overhead bin」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「overhead bin」＝頭上の収納棚。かばんを頭上の収納棚に入れてください。"
  },
  "organize-the-closet": {
    "src": "images/vocabulary/new/organize-the-closet.svg",
    "alt": "クローゼットの中で服を色別にハンガーへ掛け、畳んだ服と収納箱を棚ごとに並べるイラスト。",
    "caption": "organize the closet は「クローゼットを整理する」。服や持ち物を分けて収納し、必要なものを見つけやすくします。"
  },
  "learn-from-mistakes": {
    "src": "images/vocabulary/new/learn-from-mistakes.svg",
    "alt": "「learn from mistakes」を表すシーン。本を開き、電球が光って何かを理解した人。",
    "caption": "「learn from mistakes」＝失敗から学ぶ。私たちは毎日失敗から学ぶ。"
  },
  "quit-smoking": {
    "src": "images/vocabulary/new/quit-smoking.svg",
    "alt": "火を消したたばこを置いた灰皿のそばに、たばこに禁止印を重ねた日が続く予定表のイラスト。",
    "caption": "quit smoking は「禁煙する」。それまで吸っていたたばこをやめ、吸わない生活を続けることです。"
  },
  "stay-in-touch": {
    "src": "images/vocabulary/new/stay-in-touch.svg",
    "alt": "「stay in touch」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「stay in touch」＝連絡を取り続ける。SNSで連絡を取り続けよう。"
  },
  "starting-line-up": {
    "src": "images/vocabulary/new/starting-line-up.svg",
    "alt": "「starting line-up」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「starting line-up」＝先発メンバー。コーチは先発メンバーを変えました。"
  },
  "weather-warning": {
    "src": "images/vocabulary/new/weather-warning.svg",
    "alt": "「weather warning」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「weather warning」＝気象警報。気象警報で皆が家にいた。"
  },
  "get-changed": {
    "src": "images/vocabulary/new/get-changed.svg",
    "alt": "「get changed」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get changed」＝着替える。彼女は仕事の後に着替えた。"
  },
  "a-packed-lunch": {
    "src": "images/vocabulary/new/a-packed-lunch.svg",
    "alt": "「a packed lunch」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a packed lunch」＝弁当。私たちは公園に弁当を持って行きました。"
  },
  "proof-of-purchase": {
    "src": "images/vocabulary/new/proof-of-purchase.svg",
    "alt": "店で買った箱に付いた商品タグとレシートを店員が見比べるイラスト。",
    "caption": "proof of purchase は「購入の証明」。レシートなど、商品を買った事実を確認できるものです。"
  },
  "oxygen-mask": {
    "src": "images/vocabulary/new/oxygen-mask.svg",
    "alt": "飛行機の客席の上で収納のふたが開き、透明なチューブ付きの酸素マスクが座席の前に下がるイラスト。",
    "caption": "oxygen mask は「酸素マスク」。口と鼻を覆い、必要なときに酸素を吸えるようにする器具です。"
  },
  "organize-the-drawers": {
    "src": "images/vocabulary/new/organize-the-drawers.svg",
    "alt": "「organize the drawers」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「organize the drawers」＝引き出しを整理する。彼女は毎月引き出しを整理します。"
  },
  "make-progress": {
    "src": "images/vocabulary/new/make-progress.svg",
    "alt": "英語を学ぶ人がノートを付け、できることを示すチェックと上向きのグラフが増えていくイラスト。",
    "caption": "make progress は「上達する」。学習や練習を続け、以前よりできることが増えることです。"
  },
  "stop-smoking": {
    "src": "images/vocabulary/new/stop-smoking.svg",
    "alt": "たばこをくず入れに捨てる女性と、そばで見守る子どもたちのイラスト。",
    "caption": "手元のたばこを捨てて、吸う習慣をやめることが stop smoking「たばこをやめる」です。"
  },
  "introduce-myself": {
    "src": "images/vocabulary/new/introduce-myself.svg",
    "alt": "胸に手を当て、着席した人たちの前で自分のことを話す人のイラスト。",
    "caption": "みんなの前で名前や自分のことを伝えるとき、introduce myself は「自己紹介する」。"
  },
  "half-time": {
    "src": "images/vocabulary/new/half-time.svg",
    "alt": "「half time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「half time」＝ハーフタイム、前半終了。ハーフタイムに得点について話しました。"
  },
  "weather-report": {
    "src": "images/vocabulary/new/weather-report.svg",
    "alt": "「weather report」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「weather report」＝天気情報。毎朝天気情報を見ている。"
  },
  "put-on-clothes": {
    "src": "images/vocabulary/new/put-on-clothes.svg",
    "alt": "「put on clothes」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「put on clothes」＝服を着る。暖かい服を着なさい。"
  },
  "a-light-lunch": {
    "src": "images/vocabulary/new/a-light-lunch.svg",
    "alt": "「a light lunch」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a light lunch」＝軽い昼食。暑い日は軽い昼食がいいです。"
  },
  "return-policy": {
    "src": "images/vocabulary/new/return-policy.svg",
    "alt": "「return policy」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「return policy」＝返品規定。返品規定は30日です。"
  },
  "emergency-exit": {
    "src": "images/vocabulary/new/emergency-exit.svg",
    "alt": "廊下の奥にある開いた扉と、走る人のマークが描かれた緑色の非常口標識のイラスト。",
    "caption": "非常時に建物から出られる扉や通路が emergency exit「非常口」です。"
  },
  "sort-out-the-papers": {
    "src": "images/vocabulary/new/sort-out-the-papers.svg",
    "alt": "「sort out the papers」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「sort out the papers」＝書類を整理する。私は書類を整理する必要があります。"
  },
  "catch-up-on": {
    "src": "images/vocabulary/new/catch-up-on.svg",
    "alt": "「catch up on」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「catch up on」＝遅れを取り戻す。読書の遅れを取り戻さなければ。"
  },
  "eat-a-balanced-diet": {
    "src": "images/vocabulary/new/eat-a-balanced-diet.svg",
    "alt": "「eat a balanced diet」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat a balanced diet」＝バランスの良い食事をする。バランスの良い食事を心がけてください。"
  },
  "introduce-someone-to": {
    "src": "images/vocabulary/new/introduce-someone-to.svg",
    "alt": "真ん中の人が、向かい合う二人のうち一人を手で示しながら紹介するイラスト。",
    "caption": "共通の知り合いが一人を指し示して相手に引き合わせるとき、introduce someone to は「〜を（人に）紹介する」です。"
  },
  "extra-time": {
    "src": "images/vocabulary/new/extra-time.svg",
    "alt": "「extra time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「extra time」＝延長戦。試合は延長戦に入りました。"
  },
  "get-wet": {
    "src": "images/vocabulary/new/get-wet.svg",
    "alt": "雪解け水のくぼみに踏み込み、濃い色に濡れたスニーカーのイラスト。",
    "caption": "雪解け水で靴に水が染みるように、get wet は「濡れる」。"
  },
  "take-off-clothes": {
    "src": "images/vocabulary/new/take-off-clothes.svg",
    "alt": "「take off clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「take off clothes」＝服を脱ぐ。彼は濡れた服を脱いだ。"
  },
  "a-quick-bite": {
    "src": "images/vocabulary/new/a-quick-bite.svg",
    "alt": "「a quick bite」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a quick bite」＝軽く食べること。私たちは軽く食べるために立ち寄りました。"
  },
  "money-back-guarantee": {
    "src": "images/vocabulary/new/money-back-guarantee.svg",
    "alt": "「money back guarantee」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「money back guarantee」＝返金保証。返金保証が付いています。"
  },
  "life-jacket": {
    "src": "images/vocabulary/new/life-jacket.svg",
    "alt": "航空機の座席の足元にある、黄色とオレンジ色の救命胴衣のイラスト。",
    "caption": "水に落ちたとき体を浮かせるために身につける胴衣が life jacket「救命胴衣」です。"
  },
  "clear-out-the-closet": {
    "src": "images/vocabulary/new/clear-out-the-closet.svg",
    "alt": "「clear out the closet」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「clear out the closet」＝クローゼットを空にする。私たちは昨日クローゼットを空にしました。"
  },
  "get-good-grades": {
    "src": "images/vocabulary/new/get-good-grades.svg",
    "alt": "「get good grades」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「get good grades」＝良い成績を取る。彼女は理科で良い成績を取る。"
  },
  "give-up-sweets": {
    "src": "images/vocabulary/new/give-up-sweets.svg",
    "alt": "「give up sweets」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「give up sweets」＝甘いものをやめる。彼は1か月甘いものをやめました。"
  },
  "nice-to-finally-meet-you": {
    "src": "images/vocabulary/new/nice-to-finally-meet-you.svg",
    "alt": "ビデオ通話で知り合った二人が、時計のある待ち合わせ場所で直接会って握手するイラスト。",
    "caption": "画面越しに話してきた相手と直接会えたとき、nice to finally meet you は「やっとお会いできてうれしいです」。"
  },
  "free-kick": {
    "src": "images/vocabulary/new/free-kick.svg",
    "alt": "サッカーの選手が、守備の壁の上を越えるように止まったボールを蹴るイラスト。",
    "caption": "反則のあと、止めたボールを所定の位置から蹴って試合を再開するのが free kick「フリーキック」です。"
  },
  "take-shelter": {
    "src": "images/vocabulary/new/take-shelter.svg",
    "alt": "「take shelter」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「take shelter」＝雨宿りする、避難する。私たちは大きな木の下で雨宿りした。"
  },
  "try-on-clothes": {
    "src": "images/vocabulary/new/try-on-clothes.svg",
    "alt": "「try on clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「try on clothes」＝服を試着する。彼女は3着のドレスを試着した。"
  },
  "lunch-break": {
    "src": "images/vocabulary/new/lunch-break.svg",
    "alt": "「lunch break」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「lunch break」＝昼休み。私の昼休みは十二時に始まります。"
  },
  "fitting-room": {
    "src": "images/vocabulary/new/fitting-room.svg",
    "alt": "「fitting room」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「fitting room」＝試着室。試着室はあちらです。"
  },
  "jet-lag": {
    "src": "images/vocabulary/new/jet-lag.svg",
    "alt": "「jet lag」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「jet lag」＝時差ぼけ。私はまだ時差ぼけがあります。"
  },
  "get-rid-of-the-clutter": {
    "src": "images/vocabulary/new/get-rid-of-the-clutter.svg",
    "alt": "「get rid of the clutter」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get rid of the clutter」＝不要な物を処分する。不要な物を処分しましょう。"
  },
  "get-a-degree": {
    "src": "images/vocabulary/new/get-a-degree.svg",
    "alt": "角帽をかぶった人が、印の付いた学位記を手にしたイラスト。",
    "caption": "大学で課程を修了して学位記を受け取るとき、get a degree は「学位を取る」。"
  },
  "get-in-shape": {
    "src": "images/vocabulary/new/get-in-shape.svg",
    "alt": "「get in shape」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「get in shape」＝体を引き締める。体を引き締めたいです。"
  },
  "ive-heard-a-lot-about-you": {
    "src": "images/vocabulary/new/ive-heard-a-lot-about-you.svg",
    "alt": "以前に知人から似顔を交えて話を聞いた人が、その話題になった相手と直接会うイラスト。",
    "caption": "別の人から紹介相手のことを以前から聞いていたと伝えるとき、i've heard a lot about you は「お話は伺っています」。"
  },
  "take-a-penalty": {
    "src": "images/vocabulary/new/take-a-penalty.svg",
    "alt": "ゴールキーパーと一対一で、ペナルティーマークからボールを蹴る選手のイラスト。",
    "caption": "ペナルティーマークに置いたボールをゴールキーパーに向かって蹴るのが take a penalty「ペナルティキックを蹴る」です。"
  },
  "rain-or-shine": {
    "src": "images/vocabulary/new/rain-or-shine.svg",
    "alt": "「rain or shine」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「rain or shine」＝雨でも晴れでも。イベントは雨でも晴れでも行われる。"
  },
  "wear-a-jacket": {
    "src": "images/vocabulary/new/wear-a-jacket.svg",
    "alt": "「wear a jacket」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「wear a jacket」＝ジャケットを着ている。彼は仕事にジャケットを着ていく。"
  },
  "a-bowl-of-soup": {
    "src": "images/vocabulary/new/a-bowl-of-soup.svg",
    "alt": "湯気の立つスープが入った一つのボウルとスプーンのイラスト。",
    "caption": "汁物を深い器に一杯盛ったものが a bowl of soup「スープ一杯」です。"
  },
  "try-it-on": {
    "src": "images/vocabulary/new/try-it-on.svg",
    "alt": "「try it on」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「try it on」＝それを試着する。それを試着してみたらどうですか。"
  },
  "terminal-building": {
    "src": "images/vocabulary/new/terminal-building.svg",
    "alt": "飛行機と搭乗橋が並び、旅行者が行き交う空港のガラス張りターミナルのイラスト。",
    "caption": "空港で搭乗手続きや乗り降りをする建物が terminal building「ターミナルビル」です。"
  },
  "declutter-the-room": {
    "src": "images/vocabulary/new/declutter-the-room.svg",
    "alt": "「declutter the room」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「declutter the room」＝部屋を整理整頓する。彼女は一日で部屋を整理整頓しました。"
  },
  "graduate-from-college": {
    "src": "images/vocabulary/new/graduate-from-college.svg",
    "alt": "角帽と卒業式のガウンを身に着けた学生たちが、大学の入口で卒業を祝うイラスト。",
    "caption": "大学の課程を終えて学校を巣立つとき、graduate from college は「大学を卒業する」です。"
  },
  "stay-in-shape": {
    "src": "images/vocabulary/new/stay-in-shape.svg",
    "alt": "「stay in shape」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「stay in shape」＝体型を保つ。ダンスは体型を保つのに役立ちます。"
  },
  "what-do-you-do": {
    "src": "images/vocabulary/new/what-do-you-do.svg",
    "alt": "「what do you do」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「what do you do」＝お仕事は何ですか。お仕事は何をされていますか?"
  },
  "corner-kick": {
    "src": "images/vocabulary/new/corner-kick.svg",
    "alt": "サッカーのコーナーフラッグのすぐそばから、ゴール前に向けてボールを蹴るイラスト。",
    "caption": "フィールドの角からボールを蹴って試合を再開するときのキックが corner kick「コーナーキック」です。"
  },
  "a-break-in-the-clouds": {
    "src": "images/vocabulary/new/a-break-in-the-clouds.svg",
    "alt": "「a break in the clouds」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「a break in the clouds」＝雲の切れ間。雲の切れ間が見えた。"
  },
  "put-on-a-coat": {
    "src": "images/vocabulary/new/put-on-a-coat.svg",
    "alt": "「put on a coat」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「put on a coat」＝コートを着る。出かける前にコートを着なさい。"
  },
  "make-some-soup": {
    "src": "images/vocabulary/new/make-some-soup.svg",
    "alt": "「make some soup」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「make some soup」＝スープを作る。今夜スープを作ります。"
  },
  "fit-well": {
    "src": "images/vocabulary/new/fit-well.svg",
    "alt": "「fit well」を表すシーン。ものさしと天秤で測っている場面。",
    "caption": "「fit well」＝(サイズが)よく合う。このジーンズはよく合います。"
  },
  "on-the-runway": {
    "src": "images/vocabulary/new/on-the-runway.svg",
    "alt": "中央に白い破線がある滑走路の上で、離陸を待つ飛行機のイラスト。",
    "caption": "飛行機が離着陸するための舗装路上にいる様子が on the runway「滑走路で」です。"
  },
  "make-room-for": {
    "src": "images/vocabulary/new/make-room-for.svg",
    "alt": "「make room for」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「make room for」＝ための場所を空ける。この箱のための場所を空けてくれますか。"
  },
  "go-to-college": {
    "src": "images/vocabulary/new/go-to-college.svg",
    "alt": "「go to college」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to college」＝大学に行く。姉は近くの大学に通っている。"
  },
  "feel-stressed": {
    "src": "images/vocabulary/new/feel-stressed.svg",
    "alt": "試験前、時計と勉強中のノートを前にして、額に手を当てて表情を曇らせる人のイラスト。",
    "caption": "試験が近づいて気持ちが張りつめるように、feel stressed は「ストレスを感じる」。"
  },
  "where-are-you-from": {
    "src": "images/vocabulary/new/where-are-you-from.svg",
    "alt": "出身地を尋ねられた人が、地図の上に示した町を相手に伝えるイラスト。",
    "caption": "相手がどこの国や町の出身かを尋ねる表現が where are you from「どこ出身ですか」です。"
  },
  "hit-the-ball": {
    "src": "images/vocabulary/new/hit-the-ball.svg",
    "alt": "「hit the ball」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「hit the ball」＝ボールを打つ。彼はボールをネットの向こうへ打ちました。"
  },
  "a-bolt-from-the-blue": {
    "src": "images/vocabulary/new/a-bolt-from-the-blue.svg",
    "alt": "晴れた空に突然稲妻が走り、手にした知らせに驚く人のイラスト。",
    "caption": "晴天にいきなり稲妻が落ちるような、思いがけない知らせが a bolt from the blue「青天の霹靂」です。"
  },
  "look-in-the-mirror": {
    "src": "images/vocabulary/new/look-in-the-mirror.svg",
    "alt": "「look in the mirror」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look in the mirror」＝鏡を見る。彼女は鏡を見て微笑んだ。"
  },
  "stir-the-soup": {
    "src": "images/vocabulary/new/stir-the-soup.svg",
    "alt": "鍋のスープに木べらを入れ、輪を描くように回してかき混ぜるイラスト。",
    "caption": "鍋の中で木べらを回してスープを混ぜることが stir the soup「スープをかき混ぜる」です。"
  },
  "fit-like-a-glove": {
    "src": "images/vocabulary/new/fit-like-a-glove.svg",
    "alt": "「fit like a glove」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「fit like a glove」＝ぴったり合う。そのドレスはぴったり合います。"
  },
  "airport-shuttle": {
    "src": "images/vocabulary/new/airport-shuttle.svg",
    "alt": "「airport shuttle」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「airport shuttle」＝空港シャトル。市内へは空港シャトルに乗ってください。"
  },
  "find-a-place-for": {
    "src": "images/vocabulary/new/find-a-place-for.svg",
    "alt": "「find a place for」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「find a place for」＝の置き場所を見つける。私は古い本の置き場所を見つけました。"
  },
  "apply-to-a-school": {
    "src": "images/vocabulary/new/apply-to-a-school.svg",
    "alt": "「apply to a school」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「apply to a school」＝学校に出願する。彼女は東京の学校に出願した。"
  },
  "be-under-stress": {
    "src": "images/vocabulary/new/be-under-stress.svg",
    "alt": "繰り返し迫る締め切りを表す時計や書類が頭上に重なり、肩をすぼめて仕事を続ける人のイラスト。",
    "caption": "締め切りや仕事が重なり気が休まらない状態が be under stress「ストレスを抱えている」です。"
  },
  "how-old-are-you": {
    "src": "images/vocabulary/new/how-old-are-you.svg",
    "alt": "誕生日のケーキを囲む二人のうち、一人が手を上げて自分の年齢を伝えるイラスト。",
    "caption": "誕生日を迎えた相手などに年齢を尋ねる表現が how old are you「何歳ですか」です。"
  },
  "kick-the-ball": {
    "src": "images/vocabulary/new/kick-the-ball.svg",
    "alt": "「kick the ball」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「kick the ball」＝ボールを蹴る。その男の子はボールを強く蹴りました。"
  },
  "fair-weather-friend": {
    "src": "images/vocabulary/new/fair-weather-friend.svg",
    "alt": "「fair-weather friend」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「fair-weather friend」＝都合のいい友人。彼はただの都合のいい友人だ。"
  },
  "check-ones-reflection": {
    "src": "images/vocabulary/new/check-ones-reflection.svg",
    "alt": "窓に映る自分の顔をのぞき込み、襟を整えて見た目を確かめる人のイラスト。",
    "caption": "窓や鏡に映った自分の見た目を確かめるとき、check one's reflection は「自分の姿を確認する」。"
  },
  "serve-the-soup": {
    "src": "images/vocabulary/new/serve-the-soup.svg",
    "alt": "両手で持ったトレーに温かいスープを二杯載せ、食卓へ運ぶイラスト。",
    "caption": "器に盛ったスープを食べる人に出すとき、serve the soup は「スープを出す」。"
  },
  "too-tight": {
    "src": "images/vocabulary/new/too-tight.svg",
    "alt": "つま先を押しつぶす小さすぎる靴と、両側から締め付ける方向を示す矢印のイラスト。",
    "caption": "靴を履くと足が強く押されてしまうように、too tight は「きつすぎる」。"
  },
  "airport-bus": {
    "src": "images/vocabulary/new/airport-bus.svg",
    "alt": "「airport bus」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「airport bus」＝空港バス。空港バスは20分おきに出発します。"
  },
  "put-in-order": {
    "src": "images/vocabulary/new/put-in-order.svg",
    "alt": "ばらばらだった工具を、輪郭の目印に合わせて工具板に並べるイラスト。",
    "caption": "散らばっていた工具を種類ごとに決まった位置に置くとき、put in order は「整理する」。"
  },
  "be-absent-from-class": {
    "src": "images/vocabulary/new/be-absent-from-class.svg",
    "alt": "「be absent from class」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「be absent from class」＝授業を欠席する。彼は今日授業を欠席した。"
  },
  "bend-over": {
    "src": "images/vocabulary/new/bend-over.svg",
    "alt": "「bend over」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「bend over」＝かがむ。そんなふうに前かがみにならないでください。"
  },
  "tell-me-about-yourself": {
    "src": "images/vocabulary/new/tell-me-about-yourself.svg",
    "alt": "面接官が手を差し出して、向かいに座る人に自分のことを話すよう促すイラスト。",
    "caption": "面接などで相手に自分のことを話してもらうとき、tell me about yourself は「自己紹介してください」。"
  },
  "catch-the-ball": {
    "src": "images/vocabulary/new/catch-the-ball.svg",
    "alt": "「catch the ball」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「catch the ball」＝ボールを捕る。片手でボールを捕れますか。"
  },
  "raining-cats-and-dogs": {
    "src": "images/vocabulary/new/raining-cats-and-dogs.svg",
    "alt": "夜の街で激しい雨が降り、傘の周りや大きな水たまりにしぶきが上がるイラスト。",
    "caption": "傘の周りではね返るほど猛烈に雨が降る様子を、raining cats and dogs で「土砂降り」と表します。"
  },
  "fix-ones-hair": {
    "src": "images/vocabulary/new/fix-ones-hair.svg",
    "alt": "「fix one's hair」を表すシーン。工具を使って修理している人。",
    "caption": "「fix one's hair」＝髪を整える。彼女は会議の前に髪を整えた。"
  },
  "a-green-salad": {
    "src": "images/vocabulary/new/a-green-salad.svg",
    "alt": "レタスやキュウリなど、緑の野菜がたっぷり載ったサラダのイラスト。",
    "caption": "葉物などの緑の野菜を主役にした一皿が a green salad「グリーンサラダ」です。"
  },
  "too-loose": {
    "src": "images/vocabulary/new/too-loose.svg",
    "alt": "大きすぎるシャツを着た人が、余った裾をつまんで広げるイラスト。",
    "caption": "着たシャツに大きく隙間ができ、生地が余るように、too loose は「ゆるすぎる」。"
  },
  "check-your-bags": {
    "src": "images/vocabulary/new/check-your-bags.svg",
    "alt": "「check your bags」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「check your bags」＝荷物を預ける。ここで荷物を預けられます。"
  },
  "keep-in-order": {
    "src": "images/vocabulary/new/keep-in-order.svg",
    "alt": "色別に並べた書類の列に、使い終えたファイルを元の場所へ戻すイラスト。",
    "caption": "使った書類を元の場所に戻し、いつも整った状態にしておくことが keep in order「整頓しておく」です。"
  },
  "be-late-for-class": {
    "src": "images/vocabulary/new/be-late-for-class.svg",
    "alt": "「be late for class」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「be late for class」＝授業に遅れる。二度と授業に遅れないで。"
  },
  "stretch-your-legs": {
    "src": "images/vocabulary/new/stretch-your-legs.svg",
    "alt": "車で座っていた人が、車を降りて公園の小道を歩き始めるイラスト。",
    "caption": "長く座ったあとに立ち上がって少し歩くことを、stretch your legs で「脚を伸ばす」「少し歩いて体をほぐす」と表します。"
  },
  "call-me-by-my-first-name": {
    "src": "images/vocabulary/new/call-me-by-my-first-name.svg",
    "alt": "「call me by my first name」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「call me by my first name」＝下の名前で呼んでください。下の名前で呼んでください。"
  },
  "throw-the-ball": {
    "src": "images/vocabulary/new/throw-the-ball.svg",
    "alt": "「throw the ball」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「throw the ball」＝ボールを投げる。彼女は友達にボールを投げました。"
  },
  "get-caught-in-the-rain": {
    "src": "images/vocabulary/new/get-caught-in-the-rain.svg",
    "alt": "「get caught in the rain」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「get caught in the rain」＝雨に降られる。昨日雨に降られた。"
  },
  "use-dental-floss": {
    "src": "images/vocabulary/new/use-dental-floss.svg",
    "alt": "両手で張った細いフロスを、前歯の間に入れている口元のイラスト。",
    "caption": "細い糸を歯の間に通して手入れをすることが use dental floss「デンタルフロスを使う」です。"
  },
  "toss-the-salad": {
    "src": "images/vocabulary/new/toss-the-salad.svg",
    "alt": "木のサラダサーバーで野菜を持ち上げ、オリーブオイルを絡めるイラスト。",
    "caption": "葉野菜を下から持ち上げて調味料と軽く混ぜることが toss the salad「サラダを和える」です。"
  },
  "size-down": {
    "src": "images/vocabulary/new/size-down.svg",
    "alt": "「size down」を表すシーン。ものさしと天秤で測っている場面。",
    "caption": "「size down」＝サイズを小さくする。1サイズ小さくしてみてください。"
  },
  "baggage-allowance": {
    "src": "images/vocabulary/new/baggage-allowance.svg",
    "alt": "「baggage allowance」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「baggage allowance」＝手荷物の許容量。手荷物の許容量は20キロです。"
  },
  "a-place-for-everything": {
    "src": "images/vocabulary/new/a-place-for-everything.svg",
    "alt": "「a place for everything」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「a place for everything」＝何にでも定位置。何にでも定位置があると暮らしが楽です。"
  },
  "copy-from-a-friend": {
    "src": "images/vocabulary/new/copy-from-a-friend.svg",
    "alt": "隣の席の友達のノートを横目で見ながら、自分のノートに同じ図を写すイラスト。",
    "caption": "友達が書いた内容を自分のノートにそのまま書き写すことが copy from a friend「友達のを写す」です。"
  },
  "hurt-yourself": {
    "src": "images/vocabulary/new/hurt-yourself.svg",
    "alt": "踏み台から足を滑らせ、ぶつけたすねを手で押さえる人のイラスト。",
    "caption": "転んだりどこかに体をぶつけたりして自分がけがをすることが hurt yourself「けがをする」です。"
  },
  "go-by-a-nickname": {
    "src": "images/vocabulary/new/go-by-a-nickname.svg",
    "alt": "「go by a nickname」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go by a nickname」＝あだ名で通す。職場ではあだ名で通している。"
  },
  "pass-the-ball": {
    "src": "images/vocabulary/new/pass-the-ball.svg",
    "alt": "「pass the ball」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「pass the ball」＝ボールをパスする。私にボールをパスしてください。"
  },
  "pour-down": {
    "src": "images/vocabulary/new/pour-down.svg",
    "alt": "「pour down」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「pour down」＝激しく降る。午後中ずっと雨が激しく降った。"
  },
  "clean-ones-face": {
    "src": "images/vocabulary/new/clean-ones-face.svg",
    "alt": "「clean one's face」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean one's face」＝顔をきれいにする。彼女は寝る前に顔をきれいにした。"
  },
  "salad-dressing": {
    "src": "images/vocabulary/new/salad-dressing.svg",
    "alt": "ボトルからとろりとしたドレッシングをサラダの葉に注ぐイラスト。",
    "caption": "野菜にかけて風味をつける調味料が salad dressing「サラダドレッシング」です。"
  },
  "in-my-size": {
    "src": "images/vocabulary/new/in-my-size.svg",
    "alt": "「in my size」を表すシーン。ものさしと天秤で測っている場面。",
    "caption": "「in my size」＝私のサイズで。これを私のサイズで持っていますか。"
  },
  "lost-and-found": {
    "src": "images/vocabulary/new/lost-and-found.svg",
    "alt": "遺失物の札がついたかばんや財布が並ぶ窓口で、係員が落とし主に傘を返すイラスト。",
    "caption": "落とし物を預かり、持ち主に返す窓口が lost and found「遺失物取扱所」です。"
  },
  "store-the-boxes": {
    "src": "images/vocabulary/new/store-the-boxes.svg",
    "alt": "「store the boxes」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「store the boxes」＝箱を保管する。私たちは箱を屋根裏に保管します。"
  },
  "open-your-textbook": {
    "src": "images/vocabulary/new/open-your-textbook.svg",
    "alt": "授業の机で、両手で教科書を開いていくイラスト。",
    "caption": "授業で指定されたページを見られるように本を開くとき、open your textbook は「教科書を開く」。"
  },
  "break-a-leg": {
    "src": "images/vocabulary/new/break-a-leg.svg",
    "alt": "「break a leg」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「break a leg」＝幸運を祈る、骨折する。公演でがんばってください!"
  },
  "be-named-after": {
    "src": "images/vocabulary/new/be-named-after.svg",
    "alt": "「be named after」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「be named after」＝〜にちなんで名づけられる。私は祖父にちなんで名づけられた。"
  },
  "miss-a-goal": {
    "src": "images/vocabulary/new/miss-a-goal.svg",
    "alt": "「miss a goal」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「miss a goal」＝ゴールを外す。彼は簡単なゴールを外しました。"
  },
  "cloud-over": {
    "src": "images/vocabulary/new/cloud-over.svg",
    "alt": "「cloud over」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「cloud over」＝曇ってくる。午後になって空が曇ってきた。"
  },
  "make-breakfast": {
    "src": "images/vocabulary/new/make-breakfast.svg",
    "alt": "「make breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「make breakfast」＝朝食を作る。父は日曜日に朝食を作る。"
  },
  "a-side-salad": {
    "src": "images/vocabulary/new/a-side-salad.svg",
    "alt": "主菜の大皿の横に、緑の野菜を盛った小さなサラダ皿が添えられたイラスト。",
    "caption": "メイン料理に添えて出される小皿のサラダが a side salad「付け合わせのサラダ」です。"
  },
  "what-size": {
    "src": "images/vocabulary/new/what-size.svg",
    "alt": "「what size」を表すシーン。ものさしと天秤で測っている場面。",
    "caption": "「what size」＝どのサイズ。どのサイズを着ますか。"
  },
  "board-the-plane": {
    "src": "images/vocabulary/new/board-the-plane.svg",
    "alt": "「board the plane」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「board the plane」＝飛行機に搭乗する。私たちは7時に飛行機に搭乗しました。"
  },
  "stack-the-boxes": {
    "src": "images/vocabulary/new/stack-the-boxes.svg",
    "alt": "段ボール箱が積んである部屋の隅で、人がもう一箱をいちばん上に載せるイラスト。",
    "caption": "箱の上に別の箱を順番に載せていく動作が stack the boxes「箱を積み重ねる」です。"
  },
  "close-your-books": {
    "src": "images/vocabulary/new/close-your-books.svg",
    "alt": "読み終えた教科書の表紙を手で押さえ、閉じていくイラスト。",
    "caption": "授業で読むのをやめて教科書を閉じるときの指示が close your books「本を閉じる」です。"
  },
  "sprain-an-ankle": {
    "src": "images/vocabulary/new/sprain-an-ankle.svg",
    "alt": "「sprain an ankle」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「sprain an ankle」＝足首を捻挫する。サッカーで足首を捻挫しました。"
  },
  "grow-up-in": {
    "src": "images/vocabulary/new/grow-up-in.svg",
    "alt": "「grow up in」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「grow up in」＝〜で育つ。私は小さな町で育った。"
  },
  "make-a-save": {
    "src": "images/vocabulary/new/make-a-save.svg",
    "alt": "「make a save」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「make a save」＝セーブする、シュートを防ぐ。キーパーは素晴らしいセーブをしました。"
  },
  "freeze-over": {
    "src": "images/vocabulary/new/freeze-over.svg",
    "alt": "「freeze over」を表すシーン。雪の中で腕をさすり、震えている人。",
    "caption": "「freeze over」＝凍結する。昨冬その池は凍結した。"
  },
  "have-breakfast": {
    "src": "images/vocabulary/new/have-breakfast.svg",
    "alt": "「have breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「have breakfast」＝朝食をとる。私たちは7時に朝食をとる。"
  },
  "add-some-croutons": {
    "src": "images/vocabulary/new/add-some-croutons.svg",
    "alt": "手でつまんだ角切りのこんがりしたパンを、サラダの上に落とすイラスト。",
    "caption": "サラダやスープに角切りの焼いたパンを足すとき、add some croutons は「クルトンを加える」。"
  },
  "medium-size": {
    "src": "images/vocabulary/new/medium-size.svg",
    "alt": "「medium size」を表すシーン。ものさしと天秤で測っている場面。",
    "caption": "「medium size」＝Mサイズ。Mサイズをお願いします。"
  },
  "wait-at-the-gate": {
    "src": "images/vocabulary/new/wait-at-the-gate.svg",
    "alt": "「wait at the gate」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「wait at the gate」＝ゲートで待つ。乗客はゲートで待っています。"
  },
  "move-the-furniture": {
    "src": "images/vocabulary/new/move-the-furniture.svg",
    "alt": "「move the furniture」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「move the furniture」＝家具を動かす。私たちは先週末家具を動かしました。"
  },
  "work-in-pairs": {
    "src": "images/vocabulary/new/work-in-pairs.svg",
    "alt": "「work in pairs」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work in pairs」＝ペアで活動する。この練習はペアでやってください。"
  },
  "twist-your-ankle": {
    "src": "images/vocabulary/new/twist-your-ankle.svg",
    "alt": "「twist your ankle」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「twist your ankle」＝足首をひねる。彼女は階段で足首をひねりました。"
  },
  "be-born-and-raised": {
    "src": "images/vocabulary/new/be-born-and-raised.svg",
    "alt": "同じ町を背景に、赤ちゃんから子ども、成人へと成長していく一人のイラスト。",
    "caption": "一つの町で生まれて、そのまま育ったことを be born and raised「生まれも育ちも〜」で表します。"
  },
  "fair-play": {
    "src": "images/vocabulary/new/fair-play.svg",
    "alt": "「fair play」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「fair play」＝フェアプレー、公正な競技。フェアプレーはどのスポーツでも大切です。"
  },
  "be-rained-off": {
    "src": "images/vocabulary/new/be-rained-off.svg",
    "alt": "「be rained off」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「be rained off」＝雨で中止になる。日曜の試合は雨で中止になった。"
  },
  "eat-breakfast": {
    "src": "images/vocabulary/new/eat-breakfast.svg",
    "alt": "「eat breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat breakfast」＝朝食を食べる。私は毎朝朝食を食べる。"
  },
  "a-hearty-soup": {
    "src": "images/vocabulary/new/a-hearty-soup.svg",
    "alt": "肉やじゃがいも、にんじんなどの具がたくさん入った湯気の立つスープのイラスト。",
    "caption": "肉や野菜の具が充実していて食べごたえのあるスープが a hearty soup「具だくさんのスープ」です。"
  },
  "shoe-size": {
    "src": "images/vocabulary/new/shoe-size.svg",
    "alt": "「shoe size」を表すシーン。ものさしと天秤で測っている場面。",
    "caption": "「shoe size」＝靴のサイズ。私の靴のサイズは26です。"
  },
  "have-a-layover": {
    "src": "images/vocabulary/new/have-a-layover.svg",
    "alt": "「have a layover」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「have a layover」＝乗り継ぎで待つ。私たちは3時間の乗り継ぎ待ちがありました。"
  },
  "change-the-pillowcases": {
    "src": "images/vocabulary/new/change-the-pillowcases.svg",
    "alt": "ベッドの上で、枕に新しいカバーをかぶせ、外したカバーを脇に置いたイラスト。",
    "caption": "使ったカバーを外して別のカバーを枕にかぶせることが change the pillowcases「枕カバーを替える」です。"
  },
  "correct-mistakes": {
    "src": "images/vocabulary/new/correct-mistakes.svg",
    "alt": "「correct mistakes」を表すシーン。工具を使って修理している人。",
    "caption": "「correct mistakes」＝間違いを直す。先生は私の間違いを優しく直した。"
  },
  "cut-your-finger": {
    "src": "images/vocabulary/new/cut-your-finger.svg",
    "alt": "まな板の上で料理をしていた人が、切り傷のついた指を確認するイラスト。",
    "caption": "包丁などで誤って指に切り傷を作ることが cut your finger「指を切る」です。"
  },
  "work-as-a-teacher": {
    "src": "images/vocabulary/new/work-as-a-teacher.svg",
    "alt": "「work as a teacher」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work as a teacher」＝教師として働く。姉は教師として働いている。"
  },
  "cheer-for-a-team": {
    "src": "images/vocabulary/new/cheer-for-a-team.svg",
    "alt": "「cheer for a team」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「cheer for a team」＝チームを応援する。私たちは大きな声でチームを応援しました。"
  },
  "the-sun-comes-out": {
    "src": "images/vocabulary/new/the-sun-comes-out.svg",
    "alt": "「the sun comes out」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「the sun comes out」＝日が出る。雨のあと日が出た。"
  },
  "skip-breakfast": {
    "src": "images/vocabulary/new/skip-breakfast.svg",
    "alt": "「skip breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「skip breakfast」＝朝食を抜く。仕事の前に朝食を抜かないで。"
  },
  "cook-the-pasta": {
    "src": "images/vocabulary/new/cook-the-pasta.svg",
    "alt": "「cook the pasta」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「cook the pasta」＝パスタをゆでる。塩を入れた湯でパスタをゆでてください。"
  },
  "cash-or-card": {
    "src": "images/vocabulary/new/cash-or-card.svg",
    "alt": "「cash or card」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「cash or card」＝現金かカードか。現金とカードのどちらになさいますか。"
  },
  "transfer-to-another-flight": {
    "src": "images/vocabulary/new/transfer-to-another-flight.svg",
    "alt": "「transfer to another flight」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「transfer to another flight」＝別の便に乗り換える。ここで別の便に乗り換えなければなりません。"
  },
  "wash-the-sheets": {
    "src": "images/vocabulary/new/wash-the-sheets.svg",
    "alt": "「wash the sheets」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash the sheets」＝シーツを洗う。私は週に一度シーツを洗います。"
  },
  "check-answers": {
    "src": "images/vocabulary/new/check-answers.svg",
    "alt": "先生が黒板に示した答えに目を向け、手元の解答と照らし合わせるイラスト。",
    "caption": "自分の解答を正解と照らし合わせることが check answers「答えを確認する」です。"
  },
  "burn-your-hand": {
    "src": "images/vocabulary/new/burn-your-hand.svg",
    "alt": "「burn your hand」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「burn your hand」＝手をやけどする。彼は鍋で手をやけどしました。"
  },
  "study-at-university": {
    "src": "images/vocabulary/new/study-at-university.svg",
    "alt": "「study at university」を表すシーン。本を開き、電球が光って何かを理解した人。",
    "caption": "「study at university」＝大学で学ぶ。東京近くの大学で学んでいる。"
  },
  "support-a-team": {
    "src": "images/vocabulary/new/support-a-team.svg",
    "alt": "「support a team」を表すシーン。箱を運ぶ人に手を貸している場面。",
    "caption": "「support a team」＝チームを支援する、応援する。彼は何年もこのチームを応援しています。"
  },
  "in-the-rain": {
    "src": "images/vocabulary/new/in-the-rain.svg",
    "alt": "「in the rain」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「in the rain」＝雨の中で。私たちは雨の中を歩いて帰った。"
  },
  "grab-a-bite": {
    "src": "images/vocabulary/new/grab-a-bite.svg",
    "alt": "「grab a bite」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「grab a bite」＝軽く食事をする。授業の前に軽く食べよう。"
  },
  "boil-some-rice": {
    "src": "images/vocabulary/new/boil-some-rice.svg",
    "alt": "「boil some rice」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「boil some rice」＝ご飯を炊く。カレー用にご飯を炊いてください。"
  },
  "credit-card": {
    "src": "images/vocabulary/new/credit-card.svg",
    "alt": "「credit card」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「credit card」＝クレジットカード。クレジットカードを家に忘れました。"
  },
  "hail-a-taxi": {
    "src": "images/vocabulary/new/hail-a-taxi.svg",
    "alt": "「hail a taxi」を表すシーン。車に乗って運転している人。",
    "caption": "「hail a taxi」＝タクシーを止める。彼は駅の外でタクシーを止めました。"
  },
  "fold-the-blanket": {
    "src": "images/vocabulary/new/fold-the-blanket.svg",
    "alt": "広げた毛布の端を両手で持ち上げ、半分に折り重ねるイラスト。",
    "caption": "毛布の端を揃えて折り重ね、しまいやすくすることが fold the blanket「毛布をたたむ」です。"
  },
  "read-aloud": {
    "src": "images/vocabulary/new/read-aloud.svg",
    "alt": "開いた本を見ながら声を出して読み、近くの子どもが耳を傾けるイラスト。",
    "caption": "本の文章を目で追いながら声に出して読むことが read aloud「音読する」です。"
  },
  "hit-your-head": {
    "src": "images/vocabulary/new/hit-your-head.svg",
    "alt": "「hit your head」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「hit your head」＝頭をぶつける。ドアに頭をぶつけました。"
  },
  "major-in-economics": {
    "src": "images/vocabulary/new/major-in-economics.svg",
    "alt": "大学の教室で、硬貨の図と価格のグラフを見ながらノートを取る学生のイラスト。",
    "caption": "大学で物価や市場の仕組みを学ぶように、major in economics は「経済学を専攻する」。"
  },
  "no-pain-no-gain": {
    "src": "images/vocabulary/new/no-pain-no-gain.svg",
    "alt": "「no pain, no gain」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「no pain, no gain」＝苦労なしに成果なし。苦労なしに成果はないから練習を続けて。"
  },
  "in-the-sun": {
    "src": "images/vocabulary/new/in-the-sun.svg",
    "alt": "「in the sun」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「in the sun」＝日なたで。猫は日なたで眠っていた。"
  },
  "have-a-quick-bite": {
    "src": "images/vocabulary/new/have-a-quick-bite.svg",
    "alt": "「have a quick bite」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「have a quick bite」＝軽く食べる。彼は正午に軽く食べた。"
  },
  "drain-the-pasta": {
    "src": "images/vocabulary/new/drain-the-pasta.svg",
    "alt": "流しの上で、ざるに残ったスパゲッティの下から湯が流れ落ちるイラスト。",
    "caption": "ゆでた麺をざるに入れて余分な湯を落とす動作が drain the pasta「パスタの湯を切る」です。"
  },
  "debit-card": {
    "src": "images/vocabulary/new/debit-card.svg",
    "alt": "「debit card」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「debit card」＝デビットカード。彼女はデビットカードで払いました。"
  },
  "call-a-taxi": {
    "src": "images/vocabulary/new/call-a-taxi.svg",
    "alt": "「call a taxi」を表すシーン。車に乗って運転している人。",
    "caption": "「call a taxi」＝タクシーを呼ぶ。タクシーを呼んでください。"
  },
  "put-on-the-duvet-cover": {
    "src": "images/vocabulary/new/put-on-the-duvet-cover.svg",
    "alt": "「put on the duvet cover」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put on the duvet cover」＝布団カバーを掛ける。彼は一人で布団カバーを掛けました。"
  },
  "spell-a-word": {
    "src": "images/vocabulary/new/spell-a-word.svg",
    "alt": "リンゴを例に、話し手が一文字ずつ区切って言う様子を記号で示したイラスト。",
    "caption": "spell a word は「単語のつづりを言う」。単語を作る文字を、順番に一つずつ伝えます。"
  },
  "have-a-bruise": {
    "src": "images/vocabulary/new/have-a-bruise.svg",
    "alt": "半袖から出た上腕の紫色のあざを、本人が指さすイラスト。",
    "caption": "腕などに紫色のあざが見えるとき、have a bruise は「あざがある」。"
  },
  "be-interested-in": {
    "src": "images/vocabulary/new/be-interested-in.svg",
    "alt": "地球儀のそばで、外国の建物や音楽の写真が載った本に見入る人のイラスト。",
    "caption": "知らない土地の文化をもっと知りたいと思うように、be interested in は「〜に興味がある」。"
  },
  "on-the-ball": {
    "src": "images/vocabulary/new/on-the-ball.svg",
    "alt": "「on the ball」を表すシーン。大きな目とスポットライトで、注意を向けている場面。",
    "caption": "「on the ball」＝注意深い、抜け目がない。彼女は仕事でいつも抜け目がありません。"
  },
  "in-the-shade": {
    "src": "images/vocabulary/new/in-the-shade.svg",
    "alt": "「in the shade」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「in the shade」＝日陰で。私たちは木陰で休んだ。"
  },
  "make-coffee": {
    "src": "images/vocabulary/new/make-coffee.svg",
    "alt": "「make coffee」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「make coffee」＝コーヒーを入れる。彼女はみんなにコーヒーを入れた。"
  },
  "a-bowl-of-rice": {
    "src": "images/vocabulary/new/a-bowl-of-rice.svg",
    "alt": "茶碗に山盛りの白いご飯が入り、その脇に箸が置かれたイラスト。",
    "caption": "茶碗一杯に盛った白いご飯は a bowl of rice「ご飯一杯」。"
  },
  "gift-card": {
    "src": "images/vocabulary/new/gift-card.svg",
    "alt": "「gift card」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「gift card」＝ギフトカード。彼は私にギフトカードをくれました。"
  },
  "taxi-fare": {
    "src": "images/vocabulary/new/taxi-fare.svg",
    "alt": "「taxi fare」を表すシーン。車に乗って運転している人。",
    "caption": "「taxi fare」＝タクシー代。タクシー代が高すぎました。"
  },
  "fluff-the-pillows": {
    "src": "images/vocabulary/new/fluff-the-pillows.svg",
    "alt": "ベッドの上で、両側から押してふくらませた枕を整えるイラスト。",
    "caption": "寝る前に両側から軽くたたいて枕をふくらませる動作が fluff the pillows「枕をふかふかにする」です。"
  },
  "make-a-mistake": {
    "src": "images/vocabulary/new/make-a-mistake.svg",
    "alt": "見本の図とは異なる形を答えに書いたことに気づく生徒のイラスト。",
    "caption": "見本と違う答えを書いてしまうように、make a mistake は「間違える」。"
  },
  "get-a-cut": {
    "src": "images/vocabulary/new/get-a-cut.svg",
    "alt": "転んで擦れたひざの小さな切り傷を手で指し示すイラスト。",
    "caption": "転んだときなどに皮膚に切り傷ができることが get a cut「切り傷ができる」です。"
  },
  "in-my-free-time": {
    "src": "images/vocabulary/new/in-my-free-time.svg",
    "alt": "「in my free time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「in my free time」＝暇なときに。暇なときは小説を読む。"
  },
  "drop-the-ball": {
    "src": "images/vocabulary/new/drop-the-ball.svg",
    "alt": "「drop the ball」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「drop the ball」＝失敗する、へまをする。私はその仕事でへまをしました。"
  },
  "a-sunny-day": {
    "src": "images/vocabulary/new/a-sunny-day.svg",
    "alt": "「a sunny day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「a sunny day」＝晴れた日。風の弱い晴れた日だった。"
  },
  "brew-a-pot-of-coffee": {
    "src": "images/vocabulary/new/brew-a-pot-of-coffee.svg",
    "alt": "「brew a pot of coffee」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「brew a pot of coffee」＝コーヒーをポットでいれる。彼はコーヒーを1ポットいれた。"
  },
  "a-plate-of-pasta": {
    "src": "images/vocabulary/new/a-plate-of-pasta.svg",
    "alt": "丸い平皿に、トマトソースをかけたスパゲッティが一人分盛り付けられたイラスト。",
    "caption": "店で注文して平皿に一人分盛られたような a plate of pasta は「パスタ一皿」。"
  },
  "contactless-payment": {
    "src": "images/vocabulary/new/contactless-payment.svg",
    "alt": "会計端末の上にカードをかざし、カードと端末の間に通信の波が広がるイラスト。",
    "caption": "カードを端末に近づけて支払う contactless payment は「非接触決済」。"
  },
  "taxi-stand": {
    "src": "images/vocabulary/new/taxi-stand.svg",
    "alt": "「taxi stand」を表すシーン。車に乗って運転している人。",
    "caption": "「taxi stand」＝タクシー乗り場。タクシー乗り場は外にあります。"
  },
  "put-up-the-curtains": {
    "src": "images/vocabulary/new/put-up-the-curtains.svg",
    "alt": "「put up the curtains」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put up the curtains」＝カーテンを取り付ける。私たちは昨日カーテンを取り付けました。"
  },
  "try-again": {
    "src": "images/vocabulary/new/try-again.svg",
    "alt": "「try again」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「try again」＝もう一度やってみる。心配しないで、明日もう一度やってみて。"
  },
  "bleed-a-lot": {
    "src": "images/vocabulary/new/bleed-a-lot.svg",
    "alt": "腕の傷に当てた布と、その下にいくつも落ちた赤いしずくのイラスト。",
    "caption": "傷から多くの血が流れ出るように、bleed a lot は「たくさん出血する」。"
  },
  "one-of-my-hobbies": {
    "src": "images/vocabulary/new/one-of-my-hobbies.svg",
    "alt": "飾り棚の画材や楽器のそばで、カメラを手にして写真を撮る支度をする人のイラスト。",
    "caption": "写真を撮ることなど、自分が楽しんでしているものの一つが one of my hobbies「私の趣味の一つ」です。"
  },
  "the-ball-is-in-your-court": {
    "src": "images/vocabulary/new/the-ball-is-in-your-court.svg",
    "alt": "「the ball is in your court」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「the ball is in your court」＝次はあなたの番だ。送ったので、次はあなたの番です。"
  },
  "in-spring": {
    "src": "images/vocabulary/new/in-spring.svg",
    "alt": "春の日差しの下で、芽吹いた木のそばに色とりどりの花が咲くイラスト。",
    "caption": "花が咲き若葉が出る季節に何かをするなら、in spring は「春に」。"
  },
  "drink-coffee": {
    "src": "images/vocabulary/new/drink-coffee.svg",
    "alt": "「drink coffee」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「drink coffee」＝コーヒーを飲む。私は砂糖なしでコーヒーを飲む。"
  },
  "stir-the-sauce": {
    "src": "images/vocabulary/new/stir-the-sauce.svg",
    "alt": "弱火にかけた片手鍋の赤いソースを、木べらで円を描くように混ぜるイラスト。",
    "caption": "鍋のソースを弱火にかけ、木べらを回して混ぜる動作が stir the sauce「ソースをかき混ぜる」です。"
  },
  "mobile-payment": {
    "src": "images/vocabulary/new/mobile-payment.svg",
    "alt": "スマートフォンに表示した決済用コードを、店員が読み取り機にかざすイラスト。",
    "caption": "スマートフォンで支払いを済ませることが mobile payment「モバイル決済」です。"
  },
  "share-a-taxi": {
    "src": "images/vocabulary/new/share-a-taxi.svg",
    "alt": "「share a taxi」を表すシーン。車に乗って運転している人。",
    "caption": "「share a taxi」＝タクシーを相乗りする。ホテルまでタクシーで相乗りしましょう。"
  },
  "unload-the-dishwasher": {
    "src": "images/vocabulary/new/unload-the-dishwasher.svg",
    "alt": "開いた食洗機のラックから、手で洗い終えた皿を持ち上げるイラスト。",
    "caption": "洗い終わった皿やコップを食洗機から取り出すときは、unload the dishwasher「食洗機から食器を出す」。"
  },
  "give-an-example": {
    "src": "images/vocabulary/new/give-an-example.svg",
    "alt": "先生が動物の仲間を説明し、犬や鳥の中からウサギを例として示すイラスト。",
    "caption": "具体的なものを一つ示して説明するように、give an example は「例を挙げる」。"
  },
  "have-a-black-eye": {
    "src": "images/vocabulary/new/have-a-black-eye.svg",
    "alt": "「have a black eye」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「have a black eye」＝目の周りにあざがある。試合の後、彼は目の周りにあざがありました。"
  },
  "get-to-know-someone": {
    "src": "images/vocabulary/new/get-to-know-someone.svg",
    "alt": "「get to know someone」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get to know someone」＝〜と知り合う。パーティーで彼女と知り合った。"
  },
  "play-ball": {
    "src": "images/vocabulary/new/play-ball.svg",
    "alt": "「play ball」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play ball」＝協力する、話に乗る。協力してくれれば早く終われます。"
  },
  "in-summer": {
    "src": "images/vocabulary/new/in-summer.svg",
    "alt": "夏の日差しの下、海で泳ぐ人と砂浜のパラソルを描いたイラスト。",
    "caption": "日差しの強い季節に海で泳ぐ例のように、in summer は「夏に」。"
  },
  "make-tea": {
    "src": "images/vocabulary/new/make-tea.svg",
    "alt": "「make tea」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「make tea」＝お茶をいれる。彼女は2人分のお茶をいれた。"
  },
  "add-grated-cheese": {
    "src": "images/vocabulary/new/add-grated-cheese.svg",
    "alt": "すりおろし器から細かなチーズが、盛り付けたパスタの上に落ちるイラスト。",
    "caption": "仕上げに削ったチーズを料理に加えるように、add grated cheese は「すりおろしたチーズを加える」。"
  },
  "tap-to-pay": {
    "src": "images/vocabulary/new/tap-to-pay.svg",
    "alt": "「tap to pay」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「tap to pay」＝タッチして支払う。ここにタッチして支払うだけです。"
  },
  "get-a-receipt": {
    "src": "images/vocabulary/new/get-a-receipt.svg",
    "alt": "「get a receipt」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「get a receipt」＝領収書をもらう。私は運転手から領収書をもらいました。"
  },
  "clear-away-the-plates": {
    "src": "images/vocabulary/new/clear-away-the-plates.svg",
    "alt": "「clear away the plates」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「clear away the plates」＝皿を下げる。皿を下げてください。"
  },
  "explain-the-rule": {
    "src": "images/vocabulary/new/explain-the-rule.svg",
    "alt": "「explain the rule」を表すシーン。黒板の前で説明し、指し示している人。",
    "caption": "「explain the rule」＝規則を説明する。先生は規則を分かりやすく説明した。"
  },
  "be-in-pain": {
    "src": "images/vocabulary/new/be-in-pain.svg",
    "alt": "「be in pain」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「be in pain」＝痛みがある。彼女は絶えず痛みがあります。"
  },
  "make-friends-with": {
    "src": "images/vocabulary/new/make-friends-with.svg",
    "alt": "隣り合う家の前で、住人同士が一緒に花を植えながら笑顔で話すイラスト。",
    "caption": "隣人と顔を合わせるうちに親しい関係になるように、make friends with は「〜と友達になる」。"
  },
  "keep-your-eye-on-the-ball": {
    "src": "images/vocabulary/new/keep-your-eye-on-the-ball.svg",
    "alt": "「keep your eye on the ball」を表すシーン。大きな目とスポットライトで、注意を向けている場面。",
    "caption": "「keep your eye on the ball」＝集中する、気を緩めない。試合中は集中してください。"
  },
  "in-autumn": {
    "src": "images/vocabulary/new/in-autumn.svg",
    "alt": "赤や黄色に色づいた木から葉が舞い落ちる秋の公園のイラスト。",
    "caption": "木の葉が赤や黄色に変わり始める季節には、in autumn は「秋に」。"
  },
  "boil-water": {
    "src": "images/vocabulary/new/boil-water.svg",
    "alt": "「boil water」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「boil water」＝お湯を沸かす。お茶用にお湯を沸かして。"
  },
  "a-creamy-sauce": {
    "src": "images/vocabulary/new/a-creamy-sauce.svg",
    "alt": "小さなピッチャーからとろりとした白いソースが流れ、パスタを覆うイラスト。",
    "caption": "パスタを覆う、なめらかでコクのあるソースが a creamy sauce「クリーミーなソース」です。"
  },
  "pay-up": {
    "src": "images/vocabulary/new/pay-up.svg",
    "alt": "「pay up」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay up」＝(しぶしぶ)全額払う。彼はついに全額払いました。"
  },
  "catch-a-train": {
    "src": "images/vocabulary/new/catch-a-train.svg",
    "alt": "「catch a train」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「catch a train」＝電車に間に合う。私たちは正午の電車に乗る必要があります。"
  },
  "wash-the-pots": {
    "src": "images/vocabulary/new/wash-the-pots.svg",
    "alt": "「wash the pots」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash the pots」＝鍋を洗う。彼は鍋やフライパンを洗いました。"
  },
  "solve-a-problem": {
    "src": "images/vocabulary/new/solve-a-problem.svg",
    "alt": "授業で示された形の並びの空欄に、生徒が正しい形を当てはめるイラスト。",
    "caption": "順番の規則を見つけて正解を出すように、solve a problem は「問題を解く」。"
  },
  "be-in-agony": {
    "src": "images/vocabulary/new/be-in-agony.svg",
    "alt": "転んで地面に座り込んだ人が脚を抱え、強い痛みに顔をしかめるイラスト。",
    "caption": "転んだ直後の強い痛みでつらそうにしているように、be in agony は「ひどく苦しんでいる」。"
  },
  "hit-it-off": {
    "src": "images/vocabulary/new/hit-it-off.svg",
    "alt": "出会った二人が同じレコードを手に取り、すぐに笑顔で音楽の話を始めるイラスト。",
    "caption": "会ってすぐ共通の話題で盛り上がるように、hit it off は「すぐ意気投合する」。"
  },
  "hit-the-gym": {
    "src": "images/vocabulary/new/hit-the-gym.svg",
    "alt": "「hit the gym」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「hit the gym」＝ジムに行く、体を鍛える。朝食前にジムに行きます。"
  },
  "in-winter": {
    "src": "images/vocabulary/new/in-winter.svg",
    "alt": "防寒着を着た人と、雪の降り積もる道に建つ家のイラスト。",
    "caption": "雪が降り積もるような寒い季節に何かをするとき、in winter は「冬に」。"
  },
  "pour-a-cup": {
    "src": "images/vocabulary/new/pour-a-cup.svg",
    "alt": "急須を傾け、湯気の立つお茶を空のカップに注ぐイラスト。",
    "caption": "急須からカップ一杯分のお茶を注ぐように、pour a cup は「カップに注ぐ」。"
  },
  "leftover-rice": {
    "src": "images/vocabulary/new/leftover-rice.svg",
    "alt": "使いかけのご飯が残る保存容器から、フライパンへご飯を移すイラスト。",
    "caption": "前の食事で余ったご飯をチャーハンにする例のように、leftover rice は「残りご飯」。"
  },
  "pay-in-full": {
    "src": "images/vocabulary/new/pay-in-full.svg",
    "alt": "「pay in full」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay in full」＝全額支払う。前払いで全額支払いました。"
  },
  "miss-the-train": {
    "src": "images/vocabulary/new/miss-the-train.svg",
    "alt": "「miss the train」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「miss the train」＝電車に乗り遅れる。私は1分差で電車に乗り遅れました。"
  },
  "soak-the-pans": {
    "src": "images/vocabulary/new/soak-the-pans.svg",
    "alt": "汚れの残る鍋とフライパンが、流しに張った水につかっているイラスト。",
    "caption": "洗う前に水に入れて汚れをふやかしておくように、soak the pans は「鍋を浸しておく」。"
  },
  "check-your-work": {
    "src": "images/vocabulary/new/check-your-work.svg",
    "alt": "「check your work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「check your work」＝自分の解答を確認する。提出する前に自分の解答を確認して。"
  },
  "feel-pain": {
    "src": "images/vocabulary/new/feel-pain.svg",
    "alt": "「feel pain」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「feel pain」＝痛みを感じる。背中に鋭い痛みを感じました。"
  },
  "look-forward-to-meeting-you": {
    "src": "images/vocabulary/new/look-forward-to-meeting-you.svg",
    "alt": "「look forward to meeting you」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「look forward to meeting you」＝お会いできるのを楽しみにしています。来週お会いできるのを楽しみにしています。"
  },
  "work-up-a-sweat": {
    "src": "images/vocabulary/new/work-up-a-sweat.svg",
    "alt": "「work up a sweat」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work up a sweat」＝汗をかく。坂道を自転車で上ると本当に汗をかきます。"
  },
  "spring-break": {
    "src": "images/vocabulary/new/spring-break.svg",
    "alt": "「spring break」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「spring break」＝春休み。春休みに京都へ旅行した。"
  },
  "toast-some-bread": {
    "src": "images/vocabulary/new/toast-some-bread.svg",
    "alt": "「toast some bread」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「toast some bread」＝パンを焼く。私は朝食用にパンを焼いた。"
  },
  "serve-with-rice": {
    "src": "images/vocabulary/new/serve-with-rice.svg",
    "alt": "「serve with rice」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「serve with rice」＝ご飯を添えて出す。ご飯と蒸し野菜を添えて出してください。"
  },
  "pay-in-advance": {
    "src": "images/vocabulary/new/pay-in-advance.svg",
    "alt": "「pay in advance」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay in advance」＝前払いする。前払いする必要があります。"
  },
  "get-on-the-train": {
    "src": "images/vocabulary/new/get-on-the-train.svg",
    "alt": "「get on the train」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「get on the train」＝電車に乗る。3番線で電車に乗ってください。"
  },
  "clean-the-stove": {
    "src": "images/vocabulary/new/clean-the-stove.svg",
    "alt": "「clean the stove」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the stove」＝コンロを掃除する。私は毎晩コンロを掃除します。"
  },
  "do-an-experiment": {
    "src": "images/vocabulary/new/do-an-experiment.svg",
    "alt": "理科の机で、二つの透明なコップに落とした色の広がりを見比べ、記録するイラスト。",
    "caption": "条件を比べながら結果を観察するように、do an experiment は「実験をする」。"
  },
  "ease-the-pain": {
    "src": "images/vocabulary/new/ease-the-pain.svg",
    "alt": "「ease the pain」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「ease the pain」＝痛みを和らげる。この薬は痛みを和らげます。"
  },
  "its-a-pleasure-to-meet-you": {
    "src": "images/vocabulary/new/its-a-pleasure-to-meet-you.svg",
    "alt": "「it's a pleasure to meet you」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「it's a pleasure to meet you」＝お目にかかれて光栄です。お目にかかれて光栄です。"
  },
  "go-for-a-swim": {
    "src": "images/vocabulary/new/go-for-a-swim.svg",
    "alt": "「go for a swim」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go for a swim」＝泳ぎに行く。私たちは海へ泳ぎに行きました。"
  },
  "summer-vacation": {
    "src": "images/vocabulary/new/summer-vacation.svg",
    "alt": "「summer vacation」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「summer vacation」＝夏休み。夏休みは来週始まる。"
  },
  "fry-an-egg": {
    "src": "images/vocabulary/new/fry-an-egg.svg",
    "alt": "「fry an egg」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「fry an egg」＝卵を焼く。彼女は私に卵を焼いてくれた。"
  },
  "cook-the-chicken": {
    "src": "images/vocabulary/new/cook-the-chicken.svg",
    "alt": "「cook the chicken」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「cook the chicken」＝鶏肉を調理する。鶏肉がきつね色になるまで調理してください。"
  },
  "pay-extra": {
    "src": "images/vocabulary/new/pay-extra.svg",
    "alt": "「pay extra」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay extra」＝追加料金を払う。配送に追加料金を払いました。"
  },
  "change-trains": {
    "src": "images/vocabulary/new/change-trains.svg",
    "alt": "「change trains」を表すシーン。車に乗って運転している人。",
    "caption": "「change trains」＝電車を乗り換える。京都で電車を乗り換えなければなりません。"
  },
  "clean-the-oven": {
    "src": "images/vocabulary/new/clean-the-oven.svg",
    "alt": "「clean the oven」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the oven」＝オーブンを掃除する。私たちは月に一度オーブンを掃除します。"
  },
  "write-an-essay": {
    "src": "images/vocabulary/new/write-an-essay.svg",
    "alt": "夜の机で、自分の考えを文章にまとめながら原稿を書く人のイラスト。",
    "caption": "考えを順序立てて文章に書き表すことが write an essay「エッセイを書く」です。"
  },
  "relieve-pain": {
    "src": "images/vocabulary/new/relieve-pain.svg",
    "alt": "「relieve pain」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「relieve pain」＝痛みを取り除く。運動は背中の痛みを取り除くことがあります。"
  },
  "i-dont-think-weve-met": {
    "src": "images/vocabulary/new/i-dont-think-weve-met.svg",
    "alt": "初対面らしい二人の間に、思い出の写真の空欄を示す吹き出しが浮かぶイラスト。",
    "caption": "相手と以前に会った覚えがないとき、i don't think we've met は「お会いしたことありませんよね」。"
  },
  "go-running": {
    "src": "images/vocabulary/new/go-running.svg",
    "alt": "「go running」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go running」＝走りに行く。彼は仕事の前に走りに行きます。"
  },
  "winter-holidays": {
    "src": "images/vocabulary/new/winter-holidays.svg",
    "alt": "雪の日に子どもたちがそりで遊び、学校の休みが続く日をカレンダーで示すイラスト。",
    "caption": "学校を休んで雪遊びなどを楽しむ期間が winter holidays「冬休み」です。"
  },
  "scramble-eggs": {
    "src": "images/vocabulary/new/scramble-eggs.svg",
    "alt": "「scramble eggs」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「scramble eggs」＝スクランブルエッグを作る。彼は急いでスクランブルエッグを作った。"
  },
  "grill-some-fish": {
    "src": "images/vocabulary/new/grill-some-fish.svg",
    "alt": "「grill some fish」を表すシーン。犬や猫、鳥や魚などの動物が集まる場面。",
    "caption": "「grill some fish」＝魚を焼く。私たちは浜辺で魚を焼きました。"
  },
  "down-payment": {
    "src": "images/vocabulary/new/down-payment.svg",
    "alt": "「down payment」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「down payment」＝頭金。私たちは多額の頭金を入れました。"
  },
  "platform-number": {
    "src": "images/vocabulary/new/platform-number.svg",
    "alt": "複数の乗り場が描かれた駅の案内板で、切符と対応するホームの標識を指さすイラスト。",
    "caption": "駅で列車が発着する乗り場を番号で区別したものが platform number「ホーム番号」です。"
  },
  "clean-the-fridge": {
    "src": "images/vocabulary/new/clean-the-fridge.svg",
    "alt": "「clean the fridge」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the fridge」＝冷蔵庫を掃除する。彼女は今朝冷蔵庫を掃除しました。"
  },
  "read-a-chapter": {
    "src": "images/vocabulary/new/read-a-chapter.svg",
    "alt": "開いた本の見出しから、しおりを挟んだ章の終わりまで読み進めるイラスト。",
    "caption": "本の中のまとまった一章を読むことが read a chapter「章を読む」です。"
  },
  "a-sharp-pain": {
    "src": "images/vocabulary/new/a-sharp-pain.svg",
    "alt": "「a sharp pain」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「a sharp pain」＝鋭い痛み。胸に鋭い痛みを感じました。"
  },
  "may-i-ask-your-name": {
    "src": "images/vocabulary/new/may-i-ask-your-name.svg",
    "alt": "話しかけた人が、相手の胸元にある名札を見て名前を尋ねるイラスト。",
    "caption": "初対面の相手などに、丁寧に名前を聞く言い方が may i ask your name「お名前を伺ってもいいですか」です。"
  },
  "go-swimming": {
    "src": "images/vocabulary/new/go-swimming.svg",
    "alt": "「go swimming」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go swimming」＝泳ぎに行く。毎週日曜日に泳ぎに行きます。"
  },
  "autumn-leaves": {
    "src": "images/vocabulary/new/autumn-leaves.svg",
    "alt": "赤や黄色に色づいたモミジやイチョウの葉を大きく並べたイラスト。",
    "caption": "秋に赤や黄色に色づいた木の葉が autumn leaves「紅葉」です。"
  },
  "make-a-sandwich": {
    "src": "images/vocabulary/new/make-a-sandwich.svg",
    "alt": "「make a sandwich」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「make a sandwich」＝サンドイッチを作る。私は昼食用にサンドイッチを作った。"
  },
  "roast-a-chicken": {
    "src": "images/vocabulary/new/roast-a-chicken.svg",
    "alt": "オーブンから、丸ごとの鶏がきつね色に焼けた天板を取り出すイラスト。",
    "caption": "丸ごとの鶏をオーブンで焼き上げる動作が roast a chicken「鶏一羽をローストする」です。"
  },
  "pay-a-deposit": {
    "src": "images/vocabulary/new/pay-a-deposit.svg",
    "alt": "「pay a deposit」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay a deposit」＝保証金を払う。先に保証金を払う必要があります。"
  },
  "on-the-platform": {
    "src": "images/vocabulary/new/on-the-platform.svg",
    "alt": "駅のホームで、乗客が黄色い線の内側に立って電車を待つイラスト。",
    "caption": "駅で電車を待つ場所にいることを示す on the platform は「ホームで」。"
  },
  "defrost-the-freezer": {
    "src": "images/vocabulary/new/defrost-the-freezer.svg",
    "alt": "「defrost the freezer」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「defrost the freezer」＝冷凍庫の霜取りをする。私たちは年に二回冷凍庫の霜取りをします。"
  },
  "take-an-exam": {
    "src": "images/vocabulary/new/take-an-exam.svg",
    "alt": "「take an exam」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「take an exam」＝試験を受ける。来週の月曜に試験を受ける。"
  },
  "a-dull-pain": {
    "src": "images/vocabulary/new/a-dull-pain.svg",
    "alt": "「a dull pain」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「a dull pain」＝鈍い痛み。ひざに鈍い痛みがあります。"
  },
  "what-brings-you-here": {
    "src": "images/vocabulary/new/what-brings-you-here.svg",
    "alt": "街角で出会った人が、地図の目印と仕事かばんを思い浮かべて相手に話しかけるイラスト。",
    "caption": "街角でばったり会った相手に、ここを訪れた理由を聞く what brings you here は「どうしてここへ？」。"
  },
  "go-cycling": {
    "src": "images/vocabulary/new/go-cycling.svg",
    "alt": "「go cycling」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go cycling」＝サイクリングに行く。彼らは川沿いをサイクリングします。"
  },
  "cherry-blossom-season": {
    "src": "images/vocabulary/new/cherry-blossom-season.svg",
    "alt": "桜並木が一斉に淡い花をつけ、公園の小道に花びらが舞うイラスト。",
    "caption": "桜が開花し、見頃を迎える時期が cherry blossom season「桜の季節」です。"
  },
  "cut-some-fruit": {
    "src": "images/vocabulary/new/cut-some-fruit.svg",
    "alt": "まな板の上でリンゴを切り、切り分けた果物を子ども用の皿に盛るイラスト。",
    "caption": "リンゴなどを食べやすい大きさに切り分けることが cut some fruit「果物を切る」です。"
  },
  "brown-the-meat": {
    "src": "images/vocabulary/new/brown-the-meat.svg",
    "alt": "「brown the meat」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「brown the meat」＝肉に焼き色を付ける。水を加える前に肉に焼き色を付けてください。"
  },
  "monthly-payment": {
    "src": "images/vocabulary/new/monthly-payment.svg",
    "alt": "「monthly payment」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「monthly payment」＝月々の支払い。月々の支払いはかなり低いです。"
  },
  "single-ticket": {
    "src": "images/vocabulary/new/single-ticket.svg",
    "alt": "「single ticket」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「single ticket」＝片道切符。市内までの片道切符をください。"
  },
  "empty-the-fridge": {
    "src": "images/vocabulary/new/empty-the-fridge.svg",
    "alt": "開いた冷蔵庫から最後の牛乳を取り出し、食品を段ボール箱へ移すイラスト。",
    "caption": "引っ越し前に中の物を全部取り出すように、empty the fridge は「冷蔵庫を空にする」。"
  },
  "retake-an-exam": {
    "src": "images/vocabulary/new/retake-an-exam.svg",
    "alt": "「retake an exam」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「retake an exam」＝再試験を受ける。彼は先月再試験を受けた。"
  },
  "a-splitting-headache": {
    "src": "images/vocabulary/new/a-splitting-headache.svg",
    "alt": "「a splitting headache」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「a splitting headache」＝割れるような頭痛。割れるような頭痛で目が覚めました。"
  },
  "would-you-like-to": {
    "src": "images/vocabulary/new/would-you-like-to.svg",
    "alt": "「would you like to」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「would you like to」＝〜しませんか。今夜私たちに加わりませんか。"
  },
  "go-hiking": {
    "src": "images/vocabulary/new/go-hiking.svg",
    "alt": "「go hiking」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go hiking」＝ハイキングに行く。私たちは山へハイキングに行きます。"
  },
  "harvest-season": {
    "src": "images/vocabulary/new/harvest-season.svg",
    "alt": "実った穂を手に取り、収穫した作物をかごに集める農家のイラスト。",
    "caption": "畑の作物が育ち、農家が取り入れをする時期が harvest season「収穫の季節」です。"
  },
  "pour-cereal": {
    "src": "images/vocabulary/new/pour-cereal.svg",
    "alt": "傾けた箱の口から、ミルクを入れる前のボウルにシリアルがこぼれ落ちるイラスト。",
    "caption": "箱から朝食用のシリアルをボウルに入れる動作が pour cereal「シリアルを注ぐ」です。"
  },
  "cut-the-steak": {
    "src": "images/vocabulary/new/cut-the-steak.svg",
    "alt": "焼いたステーキをフォークで押さえ、ナイフで薄く切り分けるイラスト。",
    "caption": "焼いた肉をナイフで切り分ける動作が cut the steak「ステーキを切る」です。"
  },
  "bank-account": {
    "src": "images/vocabulary/new/bank-account.svg",
    "alt": "「bank account」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「bank account」＝銀行口座。新しい銀行口座を開きました。"
  },
  "return-ticket": {
    "src": "images/vocabulary/new/return-ticket.svg",
    "alt": "「return ticket」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「return ticket」＝往復切符。彼は家までの往復切符を買いました。"
  },
  "unpack-the-shopping": {
    "src": "images/vocabulary/new/unpack-the-shopping.svg",
    "alt": "「unpack the shopping」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「unpack the shopping」＝買い物を袋から出す。彼女は家で買い物を袋から出しました。"
  },
  "get-a-scholarship": {
    "src": "images/vocabulary/new/get-a-scholarship.svg",
    "alt": "大学から奨学金の通知を受け取った学生と、留学先に向かう飛行機のイラスト。",
    "caption": "勉強を続けたり留学したりするための支援金を受け取ることが get a scholarship「奨学金を得る」です。"
  },
  "have-a-nosebleed": {
    "src": "images/vocabulary/new/have-a-nosebleed.svg",
    "alt": "教室の机で、鼻から血が出た子どもが鼻の下にティッシュを当てるイラスト。",
    "caption": "鼻から血が出ることを表す have a nosebleed は「鼻血が出る」。"
  },
  "do-you-want-to": {
    "src": "images/vocabulary/new/do-you-want-to.svg",
    "alt": "通りで会った人が、コーヒーを一緒に飲もうと友人に声をかけるイラスト。",
    "caption": "コーヒーでもどうかと相手を誘うように、do you want to は「〜したい？」と尋ねるときに使います。"
  },
  "go-fishing": {
    "src": "images/vocabulary/new/go-fishing.svg",
    "alt": "「go fishing」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go fishing」＝釣りに行く。彼は日曜日に釣りに行きます。"
  },
  "midsummer-heat": {
    "src": "images/vocabulary/new/midsummer-heat.svg",
    "alt": "「midsummer heat」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「midsummer heat」＝真夏の暑さ。真夏の暑さで皆が疲れた。"
  },
  "add-some-milk": {
    "src": "images/vocabulary/new/add-some-milk.svg",
    "alt": "小さなミルクピッチャーを傾け、コーヒーの表面に白い渦が広がるイラスト。",
    "caption": "コーヒーにミルクを注ぐように、add some milk は「牛乳を加える」です。"
  },
  "a-juicy-steak": {
    "src": "images/vocabulary/new/a-juicy-steak.svg",
    "alt": "皿に載った焼き目のあるステーキにナイフとフォークを入れると、切り口から肉汁が出てくるイラスト。",
    "caption": "切ると肉汁がしたたる a juicy steak は「ジューシーなステーキ」です。"
  },
  "savings-account": {
    "src": "images/vocabulary/new/savings-account.svg",
    "alt": "「savings account」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「savings account」＝普通預金口座。彼女は普通預金口座も持っています。"
  },
  "train-fare": {
    "src": "images/vocabulary/new/train-fare.svg",
    "alt": "「train fare」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「train fare」＝電車賃。電車賃がまた上がりました。"
  },
  "wipe-the-kitchen-counter": {
    "src": "images/vocabulary/new/wipe-the-kitchen-counter.svg",
    "alt": "「wipe the kitchen counter」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「wipe the kitchen counter」＝台所のカウンターを拭く。私は台所のカウンターを二回拭きました。"
  },
  "study-abroad": {
    "src": "images/vocabulary/new/study-abroad.svg",
    "alt": "「study abroad」を表すシーン。本を開き、電球が光って何かを理解した人。",
    "caption": "「study abroad」＝留学する。来年留学したい。"
  },
  "a-pain-in-the-neck": {
    "src": "images/vocabulary/new/a-pain-in-the-neck.svg",
    "alt": "「a pain in the neck」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「a pain in the neck」＝厄介なもの、頭痛の種。この渋滞は頭痛の種です。"
  },
  "how-about-going": {
    "src": "images/vocabulary/new/how-about-going.svg",
    "alt": "ビーチの絵を見せて行き先を提案する人と、それに笑顔で応じる友人のイラスト。",
    "caption": "ビーチなどへ出かけることを提案する how about going は「〜に行くのはどう？」です。going のあとに行き先を続けます。"
  },
  "go-skiing": {
    "src": "images/vocabulary/new/go-skiing.svg",
    "alt": "「go skiing」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go skiing」＝スキーに行く。私たちは冬にスキーに行きます。"
  },
  "early-spring": {
    "src": "images/vocabulary/new/early-spring.svg",
    "alt": "雪が残る地面からクロッカスの花と若い芽が出て、帽子とマフラーを着けた人が眺めるイラスト。",
    "caption": "雪が残るころに花が咲き始める early spring は「早春」です。"
  },
  "have-a-cup-of-tea": {
    "src": "images/vocabulary/new/have-a-cup-of-tea.svg",
    "alt": "「have a cup of tea」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「have a cup of tea」＝紅茶を1杯飲む。紅茶を1杯飲もう。"
  },
  "bake-the-salmon": {
    "src": "images/vocabulary/new/bake-the-salmon.svg",
    "alt": "「bake the salmon」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「bake the salmon」＝サーモンを焼く。サーモンを二十分焼いてください。"
  },
  "current-account": {
    "src": "images/vocabulary/new/current-account.svg",
    "alt": "「current account」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「current account」＝当座預金口座。当座預金口座が必要です。"
  },
  "ticket-office": {
    "src": "images/vocabulary/new/ticket-office.svg",
    "alt": "「ticket office」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「ticket office」＝切符売り場。切符売り場は2階です。"
  },
  "do-the-washing": {
    "src": "images/vocabulary/new/do-the-washing.svg",
    "alt": "「do the washing」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「do the washing」＝洗濯をする。私は月曜に洗濯をします。"
  },
  "stay-after-school": {
    "src": "images/vocabulary/new/stay-after-school.svg",
    "alt": "「stay after school」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「stay after school」＝放課後残る。私たちは練習のため放課後残った。"
  },
  "a-slight-fever": {
    "src": "images/vocabulary/new/a-slight-fever.svg",
    "alt": "頬が少し赤い人が椅子に座り、体温計の赤い液柱が目盛りを少しだけ上回るイラスト。",
    "caption": "平熱より少しだけ体温が高いときは、a slight fever「微熱」と表します。"
  },
  "why-dont-we": {
    "src": "images/vocabulary/new/why-dont-we.svg",
    "alt": "作業中の二人のうち一人がマグカップと時計を示し、短い休憩を提案するイラスト。",
    "caption": "why don't we は「〜しませんか」です。「少し休憩しませんか」のように、一緒にすることを提案します。"
  },
  "go-skating": {
    "src": "images/vocabulary/new/go-skating.svg",
    "alt": "「go skating」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go skating」＝スケートに行く。子どもたちは放課後スケートに行きます。"
  },
  "late-autumn": {
    "src": "images/vocabulary/new/late-autumn.svg",
    "alt": "夜の黄昏にほとんど葉が落ちた木が立ち、厚手の上着とマフラーを着けた人が歩くイラスト。",
    "caption": "落ち葉が積もり夜は冷え込む late autumn は「晩秋」です。"
  },
  "eat-a-light-breakfast": {
    "src": "images/vocabulary/new/eat-a-light-breakfast.svg",
    "alt": "「eat a light breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat a light breakfast」＝軽い朝食をとる。私は平日は軽い朝食をとる。"
  },
  "fry-the-bacon": {
    "src": "images/vocabulary/new/fry-the-bacon.svg",
    "alt": "「fry the bacon」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「fry the bacon」＝ベーコンを焼く。ベーコンがパリパリになるまで焼いてください。"
  },
  "withdraw-cash": {
    "src": "images/vocabulary/new/withdraw-cash.svg",
    "alt": "「withdraw cash」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「withdraw cash」＝現金を引き出す。現金をいくらか引き出す必要があります。"
  },
  "ticket-machine": {
    "src": "images/vocabulary/new/ticket-machine.svg",
    "alt": "鉄道駅の券売機から切符が出て、隣の窓の向こうには電車が見えるイラスト。",
    "caption": "画面で行き先などを選び、乗車券を買う機械が ticket machine「券売機」です。"
  },
  "do-a-load-of-laundry": {
    "src": "images/vocabulary/new/do-a-load-of-laundry.svg",
    "alt": "「do a load of laundry」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「do a load of laundry」＝洗濯を一回する。今から洗濯を一回します。"
  },
  "take-the-bus-to-school": {
    "src": "images/vocabulary/new/take-the-bus-to-school.svg",
    "alt": "「take the bus to school」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「take the bus to school」＝バスで通学する。私は毎日バスで通学する。"
  },
  "a-high-fever": {
    "src": "images/vocabulary/new/a-high-fever.svg",
    "alt": "額に冷たいタオルを置いて寝込む男の子と、赤い液柱が上のほうまで達した体温計のイラスト。",
    "caption": "体温が大きく上がっている a high fever は「高熱」です。"
  },
  "lets-grab-lunch": {
    "src": "images/vocabulary/new/lets-grab-lunch.svg",
    "alt": "「let's grab lunch」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「let's grab lunch」＝ランチに行こう。授業の後ランチに行こう。"
  },
  "go-surfing": {
    "src": "images/vocabulary/new/go-surfing.svg",
    "alt": "「go surfing」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go surfing」＝サーフィンに行く。彼らは毎朝サーフィンに行きます。"
  },
  "long-summer-days": {
    "src": "images/vocabulary/new/long-summer-days.svg",
    "alt": "「long summer days」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「long summer days」＝長い夏の日々。ここでは長い夏の日々を楽しむ。"
  },
  "eat-a-big-breakfast": {
    "src": "images/vocabulary/new/eat-a-big-breakfast.svg",
    "alt": "「eat a big breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat a big breakfast」＝しっかり朝食をとる。彼は毎日しっかり朝食をとる。"
  },
  "a-meat-dish": {
    "src": "images/vocabulary/new/a-meat-dish.svg",
    "alt": "「a meat dish」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「a meat dish」＝肉料理。昼食に肉料理が必要です。"
  },
  "deposit-money": {
    "src": "images/vocabulary/new/deposit-money.svg",
    "alt": "「deposit money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「deposit money」＝お金を預ける。彼は銀行でお金を預けました。"
  },
  "buy-a-ticket": {
    "src": "images/vocabulary/new/buy-a-ticket.svg",
    "alt": "「buy a ticket」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「buy a ticket」＝切符を買う。乗る前に切符を買ってください。"
  },
  "hang-out-the-laundry": {
    "src": "images/vocabulary/new/hang-out-the-laundry.svg",
    "alt": "「hang out the laundry」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「hang out the laundry」＝洗濯物を外に干す。今から洗濯物を外に干しましょう。"
  },
  "have-a-lesson": {
    "src": "images/vocabulary/new/have-a-lesson.svg",
    "alt": "「have a lesson」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「have a lesson」＝授業を受ける。私たちは9時に授業を受ける。"
  },
  "a-bad-cough": {
    "src": "images/vocabulary/new/a-bad-cough.svg",
    "alt": "身を前にかがめて肘で口を覆う人から、激しい咳を表す複数の線が出るイラスト。",
    "caption": "何度も強い咳が出る a bad cough は「ひどい咳」です。"
  },
  "invite-someone-over": {
    "src": "images/vocabulary/new/invite-someone-over.svg",
    "alt": "「invite someone over」を表すシーン。招待状とカレンダーを手に、人を誘っている場面。",
    "caption": "「invite someone over」＝〜を家に招く。友人を夕食に家へ招いた。"
  },
  "go-sailing": {
    "src": "images/vocabulary/new/go-sailing.svg",
    "alt": "「go sailing」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go sailing」＝セーリングに行く。先週末セーリングに行きました。"
  },
  "short-winter-days": {
    "src": "images/vocabulary/new/short-winter-days.svg",
    "alt": "「short winter days」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「short winter days」＝短い冬の日々。短い冬の日々で眠くなる。"
  },
  "set-the-table": {
    "src": "images/vocabulary/new/set-the-table.svg",
    "alt": "朝日の差す食卓で、並べた皿とカップのそばにフォークを置く手のイラスト。",
    "caption": "食事の前に皿やカトラリーを並べることが set the table「食卓の準備をする」です。"
  },
  "a-seafood-platter": {
    "src": "images/vocabulary/new/a-seafood-platter.svg",
    "alt": "大皿に焼いた魚、殻付きのエビ、ムール貝とレモンが盛り付けられたイラスト。",
    "caption": "魚や貝、エビなどをひと皿に盛ったものが a seafood platter「シーフードの盛り合わせ」です。"
  },
  "transfer-money": {
    "src": "images/vocabulary/new/transfer-money.svg",
    "alt": "「transfer money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「transfer money」＝送金する。オンラインで送金できますか。"
  },
  "book-a-seat": {
    "src": "images/vocabulary/new/book-a-seat.svg",
    "alt": "スマートフォンの座席図で窓側の席を選び、予約の確認が表示されるイラスト。",
    "caption": "交通機関の窓側の席などを前もって確保することが book a seat「席を予約する」です。"
  },
  "hang-the-clothes-on-the-line": {
    "src": "images/vocabulary/new/hang-the-clothes-on-the-line.svg",
    "alt": "「hang the clothes on the line」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「hang the clothes on the line」＝物干しに服を干す。彼女は物干しに服を干しました。"
  },
  "miss-a-class": {
    "src": "images/vocabulary/new/miss-a-class.svg",
    "alt": "「miss a class」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「miss a class」＝授業を欠席する。先週の金曜に授業を欠席した。"
  },
  "break-a-bone": {
    "src": "images/vocabulary/new/break-a-bone.svg",
    "alt": "「break a bone」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「break a bone」＝骨折する。彼は脚の骨を折りました。"
  },
  "invite-someone-to": {
    "src": "images/vocabulary/new/invite-someone-to.svg",
    "alt": "「invite someone to」を表すシーン。招待状とカレンダーを手に、人を誘っている場面。",
    "caption": "「invite someone to」＝〜を(場所・会)に招く。彼を誕生日会に招いた。"
  },
  "do-yoga": {
    "src": "images/vocabulary/new/do-yoga.svg",
    "alt": "朝日に照らされた部屋で、ヨガマットの上で片足で立ち、頭上で両手を合わせる人のイラスト。",
    "caption": "朝にヨガのポーズをとるように、do yoga は「ヨガをする」です。"
  },
  "changing-seasons": {
    "src": "images/vocabulary/new/changing-seasons.svg",
    "alt": "同じ窓の向こうに、春の花、夏の緑、秋の紅葉、冬の雪へと変化していく同じ木のイラスト。",
    "caption": "同じ景色が開花から緑、紅葉、雪景色へ変わるような、changing seasons は「移り変わる季節」です。"
  },
  "clear-the-table": {
    "src": "images/vocabulary/new/clear-the-table.svg",
    "alt": "「clear the table」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clear the table」＝食卓を片付ける。彼女は朝食後に食卓を片付けた。"
  },
  "wash-the-vegetables": {
    "src": "images/vocabulary/new/wash-the-vegetables.svg",
    "alt": "「wash the vegetables」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash the vegetables」＝野菜を洗う。野菜を冷たい水で洗ってください。"
  },
  "check-my-balance": {
    "src": "images/vocabulary/new/check-my-balance.svg",
    "alt": "ATMの画面に預金残高を表すコインと明細が表示され、画面を指で確かめるイラスト。",
    "caption": "口座にいくら残っているか確かめることが check my balance「残高を確認する」です。"
  },
  "reserved-seat": {
    "src": "images/vocabulary/new/reserved-seat.svg",
    "alt": "「reserved seat」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「reserved seat」＝指定席。ここは指定席です。"
  },
  "fold-the-laundry": {
    "src": "images/vocabulary/new/fold-the-laundry.svg",
    "alt": "「fold the laundry」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「fold the laundry」＝洗濯物をたたむ。私はテレビを見ながら洗濯物をたたみます。"
  },
  "make-up-a-test": {
    "src": "images/vocabulary/new/make-up-a-test.svg",
    "alt": "「make up a test」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「make up a test」＝追試を受ける。彼女は昨日追試を受けた。"
  },
  "break-your-arm": {
    "src": "images/vocabulary/new/break-your-arm.svg",
    "alt": "「break your arm」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「break your arm」＝腕を骨折する。彼女はスキーで腕を折りました。"
  },
  "join-us-for-dinner": {
    "src": "images/vocabulary/new/join-us-for-dinner.svg",
    "alt": "「join us for dinner」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「join us for dinner」＝夕食に加わる。金曜の夕食に加わりませんか。"
  },
  "do-pilates": {
    "src": "images/vocabulary/new/do-pilates.svg",
    "alt": "「do Pilates」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「do Pilates」＝ピラティスをする。母は週に2回ピラティスをします。"
  },
  "four-seasons": {
    "src": "images/vocabulary/new/four-seasons.svg",
    "alt": "花の咲く春、日差しの強い夏、紅葉の秋、雪の冬が時計回りに並んだイラスト。",
    "caption": "春・夏・秋・冬の四つをまとめて four seasons「四季」と呼びます。"
  },
  "do-the-dishes": {
    "src": "images/vocabulary/new/do-the-dishes.svg",
    "alt": "「do the dishes」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「do the dishes」＝食器を洗う。私は夕食後に食器を洗う。"
  },
  "chop-some-onions": {
    "src": "images/vocabulary/new/chop-some-onions.svg",
    "alt": "まな板の玉ねぎを包丁で細かく刻み、そばに刻んだ玉ねぎがたまるイラスト。",
    "caption": "玉ねぎを細かいかけらに切ることが chop some onions「玉ねぎを刻む」です。"
  },
  "bank-charges": {
    "src": "images/vocabulary/new/bank-charges.svg",
    "alt": "「bank charges」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「bank charges」＝銀行手数料。銀行手数料が高すぎます。"
  },
  "rush-hour": {
    "src": "images/vocabulary/new/rush-hour.svg",
    "alt": "「rush hour」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「rush hour」＝ラッシュアワー。ラッシュアワーの電車は混んでいます。"
  },
  "put-away-the-laundry": {
    "src": "images/vocabulary/new/put-away-the-laundry.svg",
    "alt": "「put away the laundry」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「put away the laundry」＝洗濯物をしまう。洗濯物をしまってください。"
  },
  "hand-back-papers": {
    "src": "images/vocabulary/new/hand-back-papers.svg",
    "alt": "「hand back papers」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「hand back papers」＝答案を返す。先生は私たちの答案を返した。"
  },
  "take-an-x-ray": {
    "src": "images/vocabulary/new/take-an-x-ray.svg",
    "alt": "撮影装置の前に立つ人のそばで、医師が操作し、骨が写った胸部の画像が表示されるイラスト。",
    "caption": "装置で骨などが見える画像を撮ることが take an X-ray「レントゲンを撮る」です。"
  },
  "tag-along": {
    "src": "images/vocabulary/new/tag-along.svg",
    "alt": "「tag along」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「tag along」＝ついて行く。一緒について行ってもいい?"
  },
  "do-martial-arts": {
    "src": "images/vocabulary/new/do-martial-arts.svg",
    "alt": "道場で道着と帯を着けた二人が向かい合い、畳の上で礼をするイラスト。",
    "caption": "道場で空手や柔道などを稽古することが do martial arts「武道をする」です。"
  },
  "natural-beauty": {
    "src": "images/vocabulary/new/natural-beauty.svg",
    "alt": "「natural beauty」を表すシーン。山と川、木が広がる自然の風景。",
    "caption": "「natural beauty」＝自然の美しさ。その湖は自然の美しさで有名だ。"
  },
  "wash-the-dishes": {
    "src": "images/vocabulary/new/wash-the-dishes.svg",
    "alt": "「wash the dishes」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash the dishes」＝食器を洗う。彼は昨夜食器を洗った。"
  },
  "steam-the-broccoli": {
    "src": "images/vocabulary/new/steam-the-broccoli.svg",
    "alt": "湯気が立つ鍋の穴の開いた蒸し器にブロッコリーを並べ、ふたを開けたイラスト。",
    "caption": "沸いた湯から出る蒸気でブロッコリーに火を通すことが steam the broccoli「ブロッコリーを蒸す」です。"
  },
  "interest-rate": {
    "src": "images/vocabulary/new/interest-rate.svg",
    "alt": "同じ額の元金を表す紙幣の上に、以前より多くの利息を表すコインが積まれ、矢印が上昇するイラスト。",
    "caption": "元金に対してどれくらい利息が付くかを示す割合が interest rate「金利」です。"
  },
  "express-train": {
    "src": "images/vocabulary/new/express-train.svg",
    "alt": "「express train」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「express train」＝急行列車。空港へは急行列車に乗ってください。"
  },
  "sort-the-laundry": {
    "src": "images/vocabulary/new/sort-the-laundry.svg",
    "alt": "「sort the laundry」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「sort the laundry」＝洗濯物を分類する。彼は色で洗濯物を分類します。"
  },
  "mark-the-papers": {
    "src": "images/vocabulary/new/mark-the-papers.svg",
    "alt": "机に重ねた答案を赤ペンで採点し、解答の横に丸や訂正の印を付けるイラスト。",
    "caption": "提出された答案の正誤を確かめて点を付けることが mark the papers「答案を採点する」です。"
  },
  "get-a-shot": {
    "src": "images/vocabulary/new/get-a-shot.svg",
    "alt": "診察室で子どもが腕の小さな絆創膏を見ていて、看護師が注射器を置いたトレーのそばで微笑むイラスト。",
    "caption": "診察室で注射を打ってもらうことが get a shot「注射を打ってもらう」です。"
  },
  "hang-out-together": {
    "src": "images/vocabulary/new/hang-out-together.svg",
    "alt": "「hang out together」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「hang out together」＝一緒に遊ぶ。今週末一緒に遊ぼう。"
  },
  "play-tennis": {
    "src": "images/vocabulary/new/play-tennis.svg",
    "alt": "「play tennis」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play tennis」＝テニスをする。私たちは土曜日にテニスをします。"
  },
  "natural-disaster": {
    "src": "images/vocabulary/new/natural-disaster.svg",
    "alt": "「natural disaster」を表すシーン。山と川、木が広がる自然の風景。",
    "caption": "「natural disaster」＝自然災害。地震はここでよくある自然災害だ。"
  },
  "dry-the-dishes": {
    "src": "images/vocabulary/new/dry-the-dishes.svg",
    "alt": "「dry the dishes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「dry the dishes」＝食器を拭く。彼女は布で食器を拭いた。"
  },
  "peel-the-potatoes": {
    "src": "images/vocabulary/new/peel-the-potatoes.svg",
    "alt": "ピーラーでじゃがいもの茶色い皮をむき、黄色い表面が現れて皮が長く落ちるイラスト。",
    "caption": "じゃがいもの皮を取り除く作業が peel the potatoes「じゃがいもの皮をむく」です。"
  },
  "take-out-a-loan": {
    "src": "images/vocabulary/new/take-out-a-loan.svg",
    "alt": "銀行員と車の購入資金を借りる契約をし、書類に署名する人のイラスト。",
    "caption": "車を買う資金などを借りる契約をすることが take out a loan「ローンを組む」です。"
  },
  "local-train": {
    "src": "images/vocabulary/new/local-train.svg",
    "alt": "「local train」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「local train」＝各駅停車。各駅停車はすべての駅に止まります。"
  },
  "separate-the-whites": {
    "src": "images/vocabulary/new/separate-the-whites.svg",
    "alt": "洗濯前の白いシャツを白い服のかごに入れ、色物は隣の別のかごにまとめるイラスト。",
    "caption": "洗濯するときに白い衣類を色物と分けることが separate the whites「白物を分ける」です。"
  },
  "give-homework": {
    "src": "images/vocabulary/new/give-homework.svg",
    "alt": "「give homework」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「give homework」＝宿題を出す。先生は私たちに追加の宿題を出した。"
  },
  "have-an-injection": {
    "src": "images/vocabulary/new/have-an-injection.svg",
    "alt": "診察台のそばで腕を出した人が横を向き、医師が注射器を持っているイラスト。",
    "caption": "医療機関などで注射を受けることが have an injection「注射を受ける」です。"
  },
  "meet-up-after-work": {
    "src": "images/vocabulary/new/meet-up-after-work.svg",
    "alt": "「meet up after work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「meet up after work」＝仕事の後に会う。今夜仕事の後に会おう。"
  },
  "play-soccer": {
    "src": "images/vocabulary/new/play-soccer.svg",
    "alt": "「play soccer」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play soccer」＝サッカーをする。男の子たちは公園でサッカーをします。"
  },
  "natural-resources": {
    "src": "images/vocabulary/new/natural-resources.svg",
    "alt": "山と森、川が広がり、地面の断面にも鉱石が見える風景のイラスト。",
    "caption": "木材や水、鉱石のように、自然の中にあって人が利用できるものが natural resources「天然資源」です。"
  },
  "put-away-the-dishes": {
    "src": "images/vocabulary/new/put-away-the-dishes.svg",
    "alt": "「put away the dishes」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put away the dishes」＝食器をしまう。食器をしまってください。"
  },
  "mash-the-potatoes": {
    "src": "images/vocabulary/new/mash-the-potatoes.svg",
    "alt": "ボウルのじゃがいもをマッシャーで押し、バターとともにつぶしているイラスト。",
    "caption": "ゆでたじゃがいもを押しつぶしてなめらかにすることが mash the potatoes「じゃがいもをつぶす」です。"
  },
  "save-money": {
    "src": "images/vocabulary/new/save-money.svg",
    "alt": "「save money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「save money」＝お金をためる、節約する。旅行のためにお金をためています。"
  },
  "last-train": {
    "src": "images/vocabulary/new/last-train.svg",
    "alt": "「last train」を表すシーン。ゴールの旗の前で、達成して立っている人。",
    "caption": "「last train」＝最終電車。最終電車は真夜中に出発します。"
  },
  "run-the-washing-machine": {
    "src": "images/vocabulary/new/run-the-washing-machine.svg",
    "alt": "「run the washing machine」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「run the washing machine」＝洗濯機を回す。私は夜に洗濯機を回します。"
  },
  "turn-off-your-phone": {
    "src": "images/vocabulary/new/turn-off-your-phone.svg",
    "alt": "「turn off your phone」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「turn off your phone」＝電源を切る。授業中は携帯の電源を切ってください。"
  },
  "take-your-pulse": {
    "src": "images/vocabulary/new/take-your-pulse.svg",
    "alt": "「take your pulse」を表すシーン。ものさしと天秤で測っている場面。",
    "caption": "「take your pulse」＝脈を測る。看護師が私の脈を測りました。"
  },
  "get-together-sometime": {
    "src": "images/vocabulary/new/get-together-sometime.svg",
    "alt": "「get together sometime」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get together sometime」＝いつか集まる。近いうちに集まろうよ。"
  },
  "play-basketball": {
    "src": "images/vocabulary/new/play-basketball.svg",
    "alt": "「play basketball」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play basketball」＝バスケットボールをする。彼女は友達とバスケットボールをします。"
  },
  "wild-animals": {
    "src": "images/vocabulary/new/wild-animals.svg",
    "alt": "「wild animals」を表すシーン。犬や猫、鳥や魚などの動物が集まる場面。",
    "caption": "「wild animals」＝野生動物。この森には野生動物が住んでいる。"
  },
  "wipe-the-counter": {
    "src": "images/vocabulary/new/wipe-the-counter.svg",
    "alt": "調理台でふきんを滑らせ、パンくずや水滴を端へ拭き寄せるイラスト。",
    "caption": "調理台やカウンターの汚れをふきんで拭くことが wipe the counter「カウンターを拭く」です。"
  },
  "roast-the-vegetables": {
    "src": "images/vocabulary/new/roast-the-vegetables.svg",
    "alt": "「roast the vegetables」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「roast the vegetables」＝野菜をローストする。オーブンで野菜をローストしてください。"
  },
  "spend-money": {
    "src": "images/vocabulary/new/spend-money.svg",
    "alt": "「spend money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「spend money」＝お金を使う。それにお金を使わないで。"
  },
  "next-train": {
    "src": "images/vocabulary/new/next-train.svg",
    "alt": "「next train」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「next train」＝次の電車。次の電車はいつですか。"
  },
  "wash-by-hand": {
    "src": "images/vocabulary/new/wash-by-hand.svg",
    "alt": "「wash by hand」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「wash by hand」＝手洗いする。このセーターは手洗いしてください。"
  },
  "put-away-your-books": {
    "src": "images/vocabulary/new/put-away-your-books.svg",
    "alt": "「put away your books」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「put away your books」＝本を片付ける。昼食前に本を片付けなさい。"
  },
  "check-your-blood-pressure": {
    "src": "images/vocabulary/new/check-your-blood-pressure.svg",
    "alt": "「check your blood pressure」を表すシーン。ものさしと天秤で測っている場面。",
    "caption": "「check your blood pressure」＝血圧を測る。彼は毎日血圧を測ります。"
  },
  "make-plans-for-the-weekend": {
    "src": "images/vocabulary/new/make-plans-for-the-weekend.svg",
    "alt": "「make plans for the weekend」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「make plans for the weekend」＝週末の予定を立てる。週末の予定を立てよう。"
  },
  "play-baseball": {
    "src": "images/vocabulary/new/play-baseball.svg",
    "alt": "「play baseball」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play baseball」＝野球をする。私は子どものころ野球をしました。"
  },
  "wild-flowers": {
    "src": "images/vocabulary/new/wild-flowers.svg",
    "alt": "「wild flowers」を表すシーン。植木鉢の植物と花、じょうろが並ぶ場面。",
    "caption": "「wild flowers」＝野の花。川沿いに野の花が咲いている。"
  },
  "feed-the-cat": {
    "src": "images/vocabulary/new/feed-the-cat.svg",
    "alt": "「feed the cat」を表すシーン。犬や猫、鳥や魚などの動物が集まる場面。",
    "caption": "「feed the cat」＝猫に餌をやる。私は毎朝猫に餌をやる。"
  },
  "a-side-dish": {
    "src": "images/vocabulary/new/a-side-dish.svg",
    "alt": "「a side dish」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「a side dish」＝付け合わせ料理。グリルチキンには付け合わせ料理が付きます。"
  },
  "waste-money": {
    "src": "images/vocabulary/new/waste-money.svg",
    "alt": "「waste money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「waste money」＝お金を無駄にする。安い靴にお金を無駄にしないで。"
  },
  "train-station": {
    "src": "images/vocabulary/new/train-station.svg",
    "alt": "「train station」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「train station」＝駅。駅は私の家の近くにあります。"
  },
  "remove-the-stain": {
    "src": "images/vocabulary/new/remove-the-stain.svg",
    "alt": "石けんで洗う前の染みが付いた布と、洗ったあとに染みが消えた布が並ぶイラスト。",
    "caption": "衣服などに付いた染みを落とすことが remove the stain「染みを取る」です。"
  },
  "pick-up-a-language": {
    "src": "images/vocabulary/new/pick-up-a-language.svg",
    "alt": "「pick up a language」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「pick up a language」＝言語を身につける。子どもは言語をとても早く身につける。"
  },
  "measure-your-temperature": {
    "src": "images/vocabulary/new/measure-your-temperature.svg",
    "alt": "「measure your temperature」を表すシーン。ものさしと天秤で測っている場面。",
    "caption": "「measure your temperature」＝体温を測る。体温を測りますね。"
  },
  "be-up-for": {
    "src": "images/vocabulary/new/be-up-for.svg",
    "alt": "「be up for」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「be up for」＝〜に乗り気だ。今夜映画に行く気ある?"
  },
  "play-golf": {
    "src": "images/vocabulary/new/play-golf.svg",
    "alt": "「play golf」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play golf」＝ゴルフをする。父は週末にゴルフをします。"
  },
  "green-fields": {
    "src": "images/vocabulary/new/green-fields.svg",
    "alt": "なだらかな緑の野原が何重にも重なり、地平線まで見渡せるイラスト。",
    "caption": "一面の緑が遠くまで広がる green fields は「緑の野原」です。"
  },
  "walk-the-dog": {
    "src": "images/vocabulary/new/walk-the-dog.svg",
    "alt": "「walk the dog」を表すシーン。犬や猫、鳥や魚などの動物が集まる場面。",
    "caption": "「walk the dog」＝犬を散歩させる。彼女は仕事の前に犬を散歩させる。"
  },
  "green-beans": {
    "src": "images/vocabulary/new/green-beans.svg",
    "alt": "細長い緑色のいんげん豆を、数本まとめてフライパンに加えるイラスト。",
    "caption": "細長い緑のさやごと食べる野菜が green beans「いんげん豆」です。"
  },
  "borrow-money": {
    "src": "images/vocabulary/new/borrow-money.svg",
    "alt": "「borrow money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「borrow money」＝お金を借りる。彼は兄からお金を借りました。"
  },
  "railway-station": {
    "src": "images/vocabulary/new/railway-station.svg",
    "alt": "時計の付いた古い駅舎のホームで、線路に入ってきた電車を乗客が待つイラスト。",
    "caption": "列車が停まり、乗客が乗り降りする場所が railway station「鉄道駅」です。"
  },
  "get-the-stain-out": {
    "src": "images/vocabulary/new/get-the-stain-out.svg",
    "alt": "「get the stain out」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get the stain out」＝染みを落とす。私はその染みを落とせませんでした。"
  },
  "look-over-your-notes": {
    "src": "images/vocabulary/new/look-over-your-notes.svg",
    "alt": "「look over your notes」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look over your notes」＝ノートに目を通す。寝る前にノートに目を通しなさい。"
  },
  "see-a-doctor": {
    "src": "images/vocabulary/new/see-a-doctor.svg",
    "alt": "「see a doctor」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「see a doctor」＝医者に診てもらう。今日は医者に診てもらったほうがいいですよ。"
  },
  "feel-like-doing": {
    "src": "images/vocabulary/new/feel-like-doing.svg",
    "alt": "「feel like doing」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「feel like doing」＝〜したい気がする。甘いものが食べたい気分だ。"
  },
  "play-table-tennis": {
    "src": "images/vocabulary/new/play-table-tennis.svg",
    "alt": "「play table tennis」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play table tennis」＝卓球をする。彼らは昼食後に卓球をします。"
  },
  "deep-forest": {
    "src": "images/vocabulary/new/deep-forest.svg",
    "alt": "「deep forest」を表すシーン。山と川、木が広がる自然の風景。",
    "caption": "「deep forest」＝深い森。彼らは深い森で迷った。"
  },
  "take-out-the-trash": {
    "src": "images/vocabulary/new/take-out-the-trash.svg",
    "alt": "「take out the trash」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「take out the trash」＝ゴミを出す。今夜ゴミを出して。"
  },
  "a-fresh-salad": {
    "src": "images/vocabulary/new/a-fresh-salad.svg",
    "alt": "水滴の付いたみずみずしい葉野菜とトマトのサラダを、食卓で二人分の小皿に取り分けるイラスト。",
    "caption": "みずみずしい葉野菜やトマトを使った a fresh salad は「新鮮なサラダ」です。"
  },
  "lend-money": {
    "src": "images/vocabulary/new/lend-money.svg",
    "alt": "「lend money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「lend money」＝お金を貸す。彼女は誰にもお金を貸しません。"
  },
  "underground-station": {
    "src": "images/vocabulary/new/underground-station.svg",
    "alt": "「underground station」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「underground station」＝地下鉄の駅。地下鉄の駅は左側です。"
  },
  "soak-the-clothes": {
    "src": "images/vocabulary/new/soak-the-clothes.svg",
    "alt": "「soak the clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「soak the clothes」＝服を浸しておく。服を十分間浸しておいてください。"
  },
  "go-over-a-lesson": {
    "src": "images/vocabulary/new/go-over-a-lesson.svg",
    "alt": "「go over a lesson」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「go over a lesson」＝授業を復習する。もう一度授業を復習しよう。"
  },
  "go-to-the-doctor": {
    "src": "images/vocabulary/new/go-to-the-doctor.svg",
    "alt": "「go to the doctor」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「go to the doctor」＝医者に行く。昨日医者に行きました。"
  },
  "care-to-join-us": {
    "src": "images/vocabulary/new/care-to-join-us.svg",
    "alt": "お茶を飲んでいる二人のうち一人が空いている椅子を示し、通りかかった人を席に誘うイラスト。",
    "caption": "「お茶にご一緒にいかがですか」と声をかけるように、care to join us は「ご一緒にいかがですか」です。"
  },
  "play-a-match": {
    "src": "images/vocabulary/new/play-a-match.svg",
    "alt": "「play a match」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play a match」＝試合をする。私たちは毎月試合をします。"
  },
  "mountain-range": {
    "src": "images/vocabulary/new/mountain-range.svg",
    "alt": "「mountain range」を表すシーン。山と川、木が広がる自然の風景。",
    "caption": "「mountain range」＝山脈。今日美しい山脈を見た。"
  },
  "take-out-the-garbage": {
    "src": "images/vocabulary/new/take-out-the-garbage.svg",
    "alt": "「take out the garbage」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「take out the garbage」＝ゴミを出す。彼は今朝ゴミを出した。"
  },
  "steamed-vegetables": {
    "src": "images/vocabulary/new/steamed-vegetables.svg",
    "alt": "「steamed vegetables」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「steamed vegetables」＝蒸し野菜。蒸し野菜は健康的な選択です。"
  },
  "owe-money": {
    "src": "images/vocabulary/new/owe-money.svg",
    "alt": "「owe money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「owe money」＝借金がある。まだ銀行に借金があります。"
  },
  "take-the-subway": {
    "src": "images/vocabulary/new/take-the-subway.svg",
    "alt": "「take the subway」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「take the subway」＝地下鉄に乗る。市内中心部へ地下鉄に乗りましょう。"
  },
  "wring-out-the-clothes": {
    "src": "images/vocabulary/new/wring-out-the-clothes.svg",
    "alt": "「wring out the clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「wring out the clothes」＝服の水を絞る。彼女は手で服の水を絞りました。"
  },
  "brush-up-on-grammar": {
    "src": "images/vocabulary/new/brush-up-on-grammar.svg",
    "alt": "「brush up on grammar」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「brush up on grammar」＝文法を復習する。文法を復習する必要がある。"
  },
  "go-to-the-hospital": {
    "src": "images/vocabulary/new/go-to-the-hospital.svg",
    "alt": "「go to the hospital」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「go to the hospital」＝病院に行く。彼はタクシーで病院に行きました。"
  },
  "fancy-a-drink": {
    "src": "images/vocabulary/new/fancy-a-drink.svg",
    "alt": "「fancy a drink」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「fancy a drink」＝一杯どう?。仕事の後一杯どう?"
  },
  "have-a-game": {
    "src": "images/vocabulary/new/have-a-game.svg",
    "alt": "「have a game」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「have a game」＝試合をする、1局やる。チェスを1局すぐにやりましょう。"
  },
  "river-bank": {
    "src": "images/vocabulary/new/river-bank.svg",
    "alt": "「river bank」を表すシーン。山と川、木が広がる自然の風景。",
    "caption": "「river bank」＝川岸。川岸で昼食をとった。"
  },
  "water-the-plants": {
    "src": "images/vocabulary/new/water-the-plants.svg",
    "alt": "「water the plants」を表すシーン。植木鉢の植物と花、じょうろが並ぶ場面。",
    "caption": "「water the plants」＝植物に水をやる。私は毎晩植物に水をやる。"
  },
  "add-some-salt": {
    "src": "images/vocabulary/new/add-some-salt.svg",
    "alt": "小さなスプーンにのせた白い塩を、泡が立つ沸騰した鍋の湯に加えるイラスト。",
    "caption": "沸騰した湯などに塩を少し入れることが add some salt「塩を少し加える」です。"
  },
  "make-money": {
    "src": "images/vocabulary/new/make-money.svg",
    "alt": "「make money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「make money」＝お金を稼ぐ。彼らは古本を売ってお金を稼ぎます。"
  },
  "subway-line": {
    "src": "images/vocabulary/new/subway-line.svg",
    "alt": "「subway line」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「subway line」＝地下鉄の路線。そこへはどの地下鉄路線が行きますか。"
  },
  "air-dry-the-clothes": {
    "src": "images/vocabulary/new/air-dry-the-clothes.svg",
    "alt": "「air-dry the clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「air-dry the clothes」＝服を自然乾燥させる。私たちは晴れた日に服を自然乾燥させます。"
  },
  "figure-out-the-answer": {
    "src": "images/vocabulary/new/figure-out-the-answer.svg",
    "alt": "「figure out the answer」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「figure out the answer」＝答えを突き止める。彼女は自分で答えを突き止めた。"
  },
  "at-the-doctors-office": {
    "src": "images/vocabulary/new/at-the-doctors-office.svg",
    "alt": "「at the doctor's office」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「at the doctor's office」＝医院で。医院で彼女に会いました。"
  },
  "how-does-that-sound": {
    "src": "images/vocabulary/new/how-does-that-sound.svg",
    "alt": "時計と二人分の夕食を示して、提案した時間でよいか相手に尋ねるイラスト。",
    "caption": "「7時に夕食はいかがですか」のように、提案への感想を尋ねる言い方が how does that sound「いかがですか」です。"
  },
  "beat-a-record": {
    "src": "images/vocabulary/new/beat-a-record.svg",
    "alt": "走者がゴールのテープを切り、並んだストップウォッチでわずかに短くなった新記録を示すイラスト。",
    "caption": "今までの最高記録を上回ることが beat a record「記録を破る」です。"
  },
  "sandy-beach": {
    "src": "images/vocabulary/new/sandy-beach.svg",
    "alt": "波が寄せる広い砂浜で、子どもたちが砂の城を作るイラスト。",
    "caption": "砂が広がる浜辺が sandy beach「砂浜」です。"
  },
  "feed-the-fish": {
    "src": "images/vocabulary/new/feed-the-fish.svg",
    "alt": "「feed the fish」を表すシーン。犬や猫、鳥や魚などの動物が集まる場面。",
    "caption": "「feed the fish」＝魚に餌をやる。魚に餌をやるのを忘れないで。"
  },
  "a-pinch-of-salt": {
    "src": "images/vocabulary/new/a-pinch-of-salt.svg",
    "alt": "親指と人差し指でつまんだ少量の塩が、スープに落ちていくイラスト。",
    "caption": "指先で軽くつまめる分量の塩が a pinch of salt「塩ひとつまみ」です。"
  },
  "earn-a-living": {
    "src": "images/vocabulary/new/earn-a-living.svg",
    "alt": "パン職人が焼いたパンを店で客に渡し、受け取った代金で日々の食費や住まいをまかなう様子を描いたイラスト。",
    "caption": "パン職人として収入を得て暮らすように、earn a living は「生計を立てる」です。"
  },
  "get-off-the-bus": {
    "src": "images/vocabulary/new/get-off-the-bus.svg",
    "alt": "「get off the bus」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get off the bus」＝バスを降りる。私は2駅後にバスを降ります。"
  },
  "use-fabric-softener": {
    "src": "images/vocabulary/new/use-fabric-softener.svg",
    "alt": "花のマークのボトルからキャップに取った柔軟剤を洗濯機の投入口に注ぐイラスト。",
    "caption": "洗濯物をふんわり仕上げるため柔軟剤を入れることが use fabric softener「柔軟剤を使う」です。"
  },
  "work-out-a-problem": {
    "src": "images/vocabulary/new/work-out-a-problem.svg",
    "alt": "「work out a problem」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work out a problem」＝問題を解く。私たちは一緒にその問題を解いた。"
  },
  "in-the-waiting-room": {
    "src": "images/vocabulary/new/in-the-waiting-room.svg",
    "alt": "「in the waiting room」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「in the waiting room」＝待合室で。私たちは待合室に座りました。"
  },
  "are-you-free-on": {
    "src": "images/vocabulary/new/are-you-free-on.svg",
    "alt": "週の予定表の空いている午後を指し、友人にその日の都合を尋ねるイラスト。",
    "caption": "are you free on は「〜は空いていますか」です。「土曜日の午後は空いていますか」のように、曜日や日付を続けて都合を尋ねます。"
  },
  "run-a-marathon": {
    "src": "images/vocabulary/new/run-a-marathon.svg",
    "alt": "「run a marathon」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「run a marathon」＝マラソンを走る。彼は昨年マラソンを走りました。"
  },
  "calm-sea": {
    "src": "images/vocabulary/new/calm-sea.svg",
    "alt": "「calm sea」を表すシーン。波の中を泳いでいる人。",
    "caption": "「calm sea」＝穏やかな海。穏やかな海はガラスのようだった。"
  },
  "pack-ones-bag": {
    "src": "images/vocabulary/new/pack-ones-bag.svg",
    "alt": "「pack one's bag」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「pack one's bag」＝かばんに荷物を詰める。私は前の晩にかばんに荷物を詰めた。"
  },
  "a-dash-of-pepper": {
    "src": "images/vocabulary/new/a-dash-of-pepper.svg",
    "alt": "ふりかけ容器を傾け、目玉焼きの上に少量の黒コショウが散るイラスト。",
    "caption": "料理の上にさっと振りかける程度のコショウが a dash of pepper「コショウ少々」です。"
  },
  "tight-budget": {
    "src": "images/vocabulary/new/tight-budget.svg",
    "alt": "少ないコインを持つ人が、食料品を買い物かごに入れ、ほかの商品を棚に戻すイラスト。",
    "caption": "使えるお金が少なく優先する出費を選ぶような tight budget は「厳しい予算」です。"
  },
  "bus-stop": {
    "src": "images/vocabulary/new/bus-stop.svg",
    "alt": "道路沿いのバスの標識と待合所で乗客が待ち、車道をバスが近づいてくるイラスト。",
    "caption": "路線バスを待って乗り降りする場所が bus stop「バス停」です。"
  },
  "iron-the-shirt": {
    "src": "images/vocabulary/new/iron-the-shirt.svg",
    "alt": "「iron the shirt」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「iron the shirt」＝シャツにアイロンをかける。私はシャツにアイロンをかける必要があります。"
  },
  "come-up-with-an-idea": {
    "src": "images/vocabulary/new/come-up-with-an-idea.svg",
    "alt": "「come up with an idea」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「come up with an idea」＝アイデアを思いつく。彼は良いアイデアを思いついた。"
  },
  "stay-in-the-hospital": {
    "src": "images/vocabulary/new/stay-in-the-hospital.svg",
    "alt": "「stay in the hospital」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「stay in the hospital」＝入院する。彼女は1週間入院しました。"
  },
  "have-time-for-coffee": {
    "src": "images/vocabulary/new/have-time-for-coffee.svg",
    "alt": "「have time for coffee」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「have time for coffee」＝コーヒーを飲む時間がある。今コーヒーを飲む時間ある?"
  },
  "finish-a-race": {
    "src": "images/vocabulary/new/finish-a-race.svg",
    "alt": "「finish a race」を表すシーン。ゴールの旗の前で、達成して立っている人。",
    "caption": "「finish a race」＝レースを完走する。彼女は3位でレースを完走しました。"
  },
  "high-tide": {
    "src": "images/vocabulary/new/high-tide.svg",
    "alt": "海水が桟橋の柱と岩の高い位置まで達し、浜辺の砂が細く残る満潮のイラスト。",
    "caption": "潮が満ちて海面が高くなり、砂浜が狭くなるときが high tide「満潮」です。"
  },
  "pack-a-lunch": {
    "src": "images/vocabulary/new/pack-a-lunch.svg",
    "alt": "「pack a lunch」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「pack a lunch」＝弁当を詰める。彼女は息子にお弁当を詰める。"
  },
  "grind-some-pepper": {
    "src": "images/vocabulary/new/grind-some-pepper.svg",
    "alt": "パスタの上で両手でペッパーミルをひねり、ひいた黒コショウが落ちるイラスト。",
    "caption": "ミルで粒のコショウを砕くことが grind some pepper「コショウをひく」です。"
  },
  "on-a-budget": {
    "src": "images/vocabulary/new/on-a-budget.svg",
    "alt": "旅行かばんの横で、財布にあるコインを数えながら、高い乗り物と安いバスを見比べてバスを選ぶイラスト。",
    "caption": "旅行に使えるお金を決めて手頃な交通手段を選ぶように、on a budget は「限られた予算で」。"
  },
  "bus-station": {
    "src": "images/vocabulary/new/bus-station.svg",
    "alt": "大きな屋根とバスの案内標識がある建物の乗り場に、行き先の異なるバスが止まり、旅行者が待つイラスト。",
    "caption": "何台ものバスが発着する大きな乗り場が bus station「バスターミナル」です。"
  },
  "iron-the-clothes": {
    "src": "images/vocabulary/new/iron-the-clothes.svg",
    "alt": "「iron the clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「iron the clothes」＝服にアイロンをかける。彼は毎週日曜に服にアイロンをかけます。"
  },
  "hand-out-worksheets": {
    "src": "images/vocabulary/new/hand-out-worksheets.svg",
    "alt": "「hand out worksheets」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「hand out worksheets」＝プリントを配る。先生は素早くプリントを配った。"
  },
  "go-into-hospital": {
    "src": "images/vocabulary/new/go-into-hospital.svg",
    "alt": "「go into hospital」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「go into hospital」＝入院する。彼は昨夜入院しました。"
  },
  "treat-someone-to-lunch": {
    "src": "images/vocabulary/new/treat-someone-to-lunch.svg",
    "alt": "「treat someone to lunch」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「treat someone to lunch」＝〜にランチをごちそうする。今日はランチをごちそうするよ。"
  },
  "come-in-first": {
    "src": "images/vocabulary/new/come-in-first.svg",
    "alt": "「come in first」を表すシーン。旗を立て、前へ進む矢印が示されている場面。",
    "caption": "「come in first」＝1位になる。私たちのチームは1位になりました。"
  },
  "low-tide": {
    "src": "images/vocabulary/new/low-tide.svg",
    "alt": "海が引いて水位の跡が残る桟橋の柱や岩が露出し、浅い潮だまりのそばで貝殻を拾うイラスト。",
    "caption": "潮が引いて海面が低くなる low tide は「干潮」。水が引いた浜では貝殻を見つけやすくなります。"
  },
  "grab-ones-keys": {
    "src": "images/vocabulary/new/grab-ones-keys.svg",
    "alt": "開いた玄関ドアの横で、壁に掛かった鍵の輪に手を伸ばしてつかむイラスト。",
    "caption": "出かけるときに鍵をさっと手に取る動作が grab one's keys「鍵をつかむ」です。"
  },
  "pour-in-the-sauce": {
    "src": "images/vocabulary/new/pour-in-the-sauce.svg",
    "alt": "小鍋を傾け、とろみのある赤いソースを、具材の入ったフライパンに注ぎ入れるイラスト。",
    "caption": "具材を入れた鍋などにソースを流し入れるときの pour in the sauce は「ソースを注ぎ入れる」です。"
  },
  "cheap-and-cheerful": {
    "src": "images/vocabulary/new/cheap-and-cheerful.svg",
    "alt": "「cheap and cheerful」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「cheap and cheerful」＝安くて気軽な。そのカフェは安くて気軽です。"
  },
  "bus-fare": {
    "src": "images/vocabulary/new/bus-fare.svg",
    "alt": "バスの入口で、乗客が硬貨を運賃箱の投入口に落とすイラスト。",
    "caption": "バスに乗るために支払うお金が bus fare「バス代」です。"
  },
  "hang-up-the-clothes": {
    "src": "images/vocabulary/new/hang-up-the-clothes.svg",
    "alt": "「hang up the clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「hang up the clothes」＝服を掛ける。服を掛けてください。"
  },
  "fill-in-the-blanks": {
    "src": "images/vocabulary/new/fill-in-the-blanks.svg",
    "alt": "「fill in the blanks」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「fill in the blanks」＝空欄を埋める。空欄を正しい語で埋めなさい。"
  },
  "come-out-of-hospital": {
    "src": "images/vocabulary/new/come-out-of-hospital.svg",
    "alt": "「come out of hospital」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「come out of hospital」＝退院する。彼女は今日退院しました。"
  },
  "take-someone-out": {
    "src": "images/vocabulary/new/take-someone-out.svg",
    "alt": "「take someone out」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「take someone out」＝〜を連れ出す、ごちそうする。彼は両親をランチに連れ出した。"
  },
  "come-in-last": {
    "src": "images/vocabulary/new/come-in-last.svg",
    "alt": "「come in last」を表すシーン。ゴールの旗の前で、達成して立っている人。",
    "caption": "「come in last」＝ビリになる。彼はレースでビリになりました。"
  },
  "rising-sun": {
    "src": "images/vocabulary/new/rising-sun.svg",
    "alt": "「rising sun」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「rising sun」＝朝日。朝日が空をピンクに染めた。"
  },
  "lock-the-door": {
    "src": "images/vocabulary/new/lock-the-door.svg",
    "alt": "「lock the door」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「lock the door」＝ドアに鍵をかける。ドアに鍵をかけた?"
  },
  "a-spoonful-of-sugar": {
    "src": "images/vocabulary/new/a-spoonful-of-sugar.svg",
    "alt": "ふちいっぱいに白い砂糖をのせたスプーンを、紅茶のカップの上にかざすイラスト。",
    "caption": "スプーンにすくった砂糖一杯分が a spoonful of sugar「スプーン一杯の砂糖」です。"
  },
  "good-value-for-money": {
    "src": "images/vocabulary/new/good-value-for-money.svg",
    "alt": "「good value for money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「good value for money」＝お金に見合う価値。このノートPCはお金に見合う価値があります。"
  },
  "bus-pass": {
    "src": "images/vocabulary/new/bus-pass.svg",
    "alt": "バスの絵が付いた定期券を車内の読み取り機にかざし、そばに何日も使えることを示す月間カレンダーがあるイラスト。",
    "caption": "決められた期間などにバスへ繰り返し乗れる券が bus pass「バスの定期券」です。"
  },
  "take-in-the-laundry": {
    "src": "images/vocabulary/new/take-in-the-laundry.svg",
    "alt": "「take in the laundry」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「take in the laundry」＝洗濯物を取り込む。雨が降りそうなので洗濯物を取り込んで。"
  },
  "cross-out-a-word": {
    "src": "images/vocabulary/new/cross-out-a-word.svg",
    "alt": "「cross out a word」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「cross out a word」＝語を取り消し線で消す。間違った語を取り消し線で消してください。"
  },
  "take-care-of-yourself": {
    "src": "images/vocabulary/new/take-care-of-yourself.svg",
    "alt": "「take care of yourself」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「take care of yourself」＝体を大切にする。この冬は体を大切にしてください。"
  },
  "come-over-for-a-drink": {
    "src": "images/vocabulary/new/come-over-for-a-drink.svg",
    "alt": "「come over for a drink」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「come over for a drink」＝飲みに来る。今夜飲みに来てよ。"
  },
  "pull-ahead": {
    "src": "images/vocabulary/new/pull-ahead.svg",
    "alt": "「pull ahead」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「pull ahead」＝先行する。その走者は最後に先行しました。"
  },
  "setting-sun": {
    "src": "images/vocabulary/new/setting-sun.svg",
    "alt": "「setting sun」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「setting sun」＝夕日。夕日が谷全体を照らした。"
  },
  "leave-the-house": {
    "src": "images/vocabulary/new/leave-the-house.svg",
    "alt": "「leave the house」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「leave the house」＝家を出る。私は8時に家を出る。"
  },
  "drizzle-with-olive-oil": {
    "src": "images/vocabulary/new/drizzle-with-olive-oil.svg",
    "alt": "「drizzle with olive oil」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「drizzle with olive oil」＝オリーブオイルをかける。出す前にオリーブオイルをかけてください。"
  },
  "worth-the-money": {
    "src": "images/vocabulary/new/worth-the-money.svg",
    "alt": "「worth the money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「worth the money」＝値段に見合う。このカメラは値段に見合いますか。"
  },
  "shuttle-bus": {
    "src": "images/vocabulary/new/shuttle-bus.svg",
    "alt": "飛行機の見える空港とスーツケース置き場のあるホテルの間を、同じ小型バスが往復するイラスト。",
    "caption": "空港とホテルのような決まった区間を往復するバスが shuttle bus「シャトルバス」です。"
  },
  "take-down-the-laundry": {
    "src": "images/vocabulary/new/take-down-the-laundry.svg",
    "alt": "「take down the laundry」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「take down the laundry」＝洗濯物を下ろす。彼女は正午に洗濯物を下ろしました。"
  },
  "keep-up-the-good-work": {
    "src": "images/vocabulary/new/keep-up-the-good-work.svg",
    "alt": "「keep up the good work」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「keep up the good work」＝良い調子を保つ。今学期も良い調子を保って。"
  },
  "look-after-yourself": {
    "src": "images/vocabulary/new/look-after-yourself.svg",
    "alt": "「look after yourself」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look after yourself」＝自分の体を大事にする。旅行中は自分の体を大事にしてください。"
  },
  "drop-by-later": {
    "src": "images/vocabulary/new/drop-by-later.svg",
    "alt": "「drop by later」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「drop by later」＝後で立ち寄る。今晩遅くに立ち寄ります。"
  },
  "give-it-a-try": {
    "src": "images/vocabulary/new/give-it-a-try.svg",
    "alt": "「give it a try」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「give it a try」＝試してみる。失敗しても試してみてください。"
  },
  "full-moon": {
    "src": "images/vocabulary/new/full-moon.svg",
    "alt": "「full moon」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「full moon」＝満月。昨夜は満月が明るかった。"
  },
  "leave-for-work": {
    "src": "images/vocabulary/new/leave-for-work.svg",
    "alt": "「leave for work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「leave for work」＝仕事に出かける。彼は今日は早く仕事に出かけた。"
  },
  "a-squeeze-of-lemon": {
    "src": "images/vocabulary/new/a-squeeze-of-lemon.svg",
    "alt": "手で押し絞ったレモンのくし切りから、小鍋のソースに黄色い果汁が数滴落ちるイラスト。",
    "caption": "レモンを手で一度絞って出る少しの果汁が a squeeze of lemon「レモンひと絞り」です。"
  },
  "worth-every-penny": {
    "src": "images/vocabulary/new/worth-every-penny.svg",
    "alt": "コインを払って出かけた旅先で、二人が朝日に照らされた山と湖を見て歓声を上げるイラスト。",
    "caption": "お金をかけた旅がその分だけ素晴らしかったときの worth every penny は「一銭も惜しくない」です。"
  },
  "night-bus": {
    "src": "images/vocabulary/new/night-bus.svg",
    "alt": "「night bus」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「night bus」＝夜行バス。夜行バスは夜明けに到着します。"
  },
  "stack-the-towels": {
    "src": "images/vocabulary/new/stack-the-towels.svg",
    "alt": "「stack the towels」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「stack the towels」＝タオルを積み重ねる。彼はタオルを戸棚に積み重ねました。"
  },
  "learn-something-new": {
    "src": "images/vocabulary/new/learn-something-new.svg",
    "alt": "「learn something new」を表すシーン。本を開き、電球が光って何かを理解した人。",
    "caption": "「learn something new」＝新しいことを学ぶ。私たちは毎日新しいことを学ぶ。"
  },
  "feel-under-the-weather": {
    "src": "images/vocabulary/new/feel-under-the-weather.svg",
    "alt": "「feel under the weather」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「feel under the weather」＝体調がすぐれない。今日は体調がすぐれません。"
  },
  "stop-by-for-a-visit": {
    "src": "images/vocabulary/new/stop-by-for-a-visit.svg",
    "alt": "「stop by for a visit」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「stop by for a visit」＝訪問のため立ち寄る。いつでも訪ねて立ち寄ってください。"
  },
  "have-a-go": {
    "src": "images/vocabulary/new/have-a-go.svg",
    "alt": "「have a go」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「have a go」＝やってみる。ダーツをやってみさせてください。"
  },
  "starry-night": {
    "src": "images/vocabulary/new/starry-night.svg",
    "alt": "「starry night」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「starry night」＝星空の夜。澄んだ星空の夜だった。"
  },
  "head-out": {
    "src": "images/vocabulary/new/head-out.svg",
    "alt": "「head out」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「head out」＝出かける。今出かけるところです。"
  },
  "taste-for-seasoning": {
    "src": "images/vocabulary/new/taste-for-seasoning.svg",
    "alt": "「taste for seasoning」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「taste for seasoning」＝味を見る。出す前に味を見てください。"
  },
  "a-rip-off": {
    "src": "images/vocabulary/new/a-rip-off.svg",
    "alt": "「a rip-off」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「a rip-off」＝ぼったくり。コーヒーに20ドルはぼったくりです。"
  },
  "double-decker-bus": {
    "src": "images/vocabulary/new/double-decker-bus.svg",
    "alt": "時計塔のある街を、窓が上下二段に並んだ赤いバスが走るイラスト。",
    "caption": "乗客が座る階が上下二つあるバスが double-decker bus「2階建てバス」です。"
  },
  "wash-the-towels": {
    "src": "images/vocabulary/new/wash-the-towels.svg",
    "alt": "「wash the towels」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash the towels」＝タオルを洗う。私は毎週金曜にタオルを洗います。"
  },
  "practice-speaking": {
    "src": "images/vocabulary/new/practice-speaking.svg",
    "alt": "「practice speaking」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「practice speaking」＝話す練習をする。私は友達と話す練習をする。"
  },
  "be-off-school": {
    "src": "images/vocabulary/new/be-off-school.svg",
    "alt": "「be off school」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「be off school」＝学校を休んでいる。彼は今日学校を休んでいます。"
  },
  "pay-a-visit-to": {
    "src": "images/vocabulary/new/pay-a-visit-to.svg",
    "alt": "「pay a visit to」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay a visit to」＝〜を訪ねる。私たちは母校を訪ねた。"
  },
  "go-all-out": {
    "src": "images/vocabulary/new/go-all-out.svg",
    "alt": "「go all out」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go all out」＝全力を尽くす。私たちは決勝で全力を尽くしました。"
  },
  "bright-moonlight": {
    "src": "images/vocabulary/new/bright-moonlight.svg",
    "alt": "「bright moonlight」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「bright moonlight」＝明るい月明かり。明るい月明かりが道を照らした。"
  },
  "set-off-for-work": {
    "src": "images/vocabulary/new/set-off-for-work.svg",
    "alt": "「set off for work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「set off for work」＝仕事に向けて出発する。彼女は7時に仕事へ向けて出発した。"
  },
  "season-with-salt": {
    "src": "images/vocabulary/new/season-with-salt.svg",
    "alt": "「season with salt」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「season with salt」＝塩で味付けする。塩と黒コショウで味付けしてください。"
  },
  "rip-off": {
    "src": "images/vocabulary/new/rip-off.svg",
    "alt": "「rip off」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「rip off」＝ぼったくる。彼らは私を完全にぼったくりました。"
  },
  "bus-route": {
    "src": "images/vocabulary/new/bus-route.svg",
    "alt": "街の地図にバスが通る道筋を太い線で描き、その上に出発地から終点までの停留所を丸印で示したイラスト。",
    "caption": "バスがどの道を通り、どの停留所に寄るかを示す道筋が bus route「バス路線」です。"
  },
  "dry-the-clothes": {
    "src": "images/vocabulary/new/dry-the-clothes.svg",
    "alt": "「dry the clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「dry the clothes」＝服を乾かす。私たちはバルコニーで服を乾かします。"
  },
  "improve-your-pronunciation": {
    "src": "images/vocabulary/new/improve-your-pronunciation.svg",
    "alt": "イヤホンで見本の音を聴きながらマイクに向かって発音し、練習後の音の波形が見本に近づくイラスト。",
    "caption": "見本を聴いて声に出す練習などで発音を良くすることが improve your pronunciation「発音を改善する」です。"
  },
  "get-a-prescription": {
    "src": "images/vocabulary/new/get-a-prescription.svg",
    "alt": "「get a prescription」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「get a prescription」＝処方箋をもらう。咳の処方箋をもらいました。"
  },
  "go-for-a-walk-together": {
    "src": "images/vocabulary/new/go-for-a-walk-together.svg",
    "alt": "「go for a walk together」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go for a walk together」＝一緒に散歩に行く。一緒に散歩に行こう。"
  },
  "play-it-safe": {
    "src": "images/vocabulary/new/play-it-safe.svg",
    "alt": "「play it safe」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play it safe」＝安全策を取る。彼は安全策を取ってボールをパスしました。"
  },
  "clean-water": {
    "src": "images/vocabulary/new/clean-water.svg",
    "alt": "「clean water」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean water」＝きれいな水。その村にはきれいな水が必要だ。"
  },
  "get-going": {
    "src": "images/vocabulary/new/get-going.svg",
    "alt": "「get going」を表すシーン。旗を立て、前へ進む矢印が示されている場面。",
    "caption": "「get going」＝出発する、始める。私たちはすぐに出発すべきだ。"
  },
  "bake-a-cake": {
    "src": "images/vocabulary/new/bake-a-cake.svg",
    "alt": "「bake a cake」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「bake a cake」＝ケーキを焼く。彼女は私の誕生日にケーキを焼きました。"
  },
  "cost-a-fortune": {
    "src": "images/vocabulary/new/cost-a-fortune.svg",
    "alt": "「cost a fortune」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「cost a fortune」＝大金がかかる。その時計は大金がかかるに違いない。"
  },
  "coach-trip": {
    "src": "images/vocabulary/new/coach-trip.svg",
    "alt": "「coach trip」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「coach trip」＝長距離バスの旅。私たちは海岸へのバスの旅をしました。"
  },
  "put-the-clothes-in-the-dryer": {
    "src": "images/vocabulary/new/put-the-clothes-in-the-dryer.svg",
    "alt": "「put the clothes in the dryer」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「put the clothes in the dryer」＝服を乾燥機に入れる。服を乾燥機に入れてください。"
  },
  "build-vocabulary": {
    "src": "images/vocabulary/new/build-vocabulary.svg",
    "alt": "「build vocabulary」を表すシーン。工具を使って修理している人。",
    "caption": "「build vocabulary」＝語彙を増やす。読書は語彙を早く増やすのに役立つ。"
  },
  "fill-a-prescription": {
    "src": "images/vocabulary/new/fill-a-prescription.svg",
    "alt": "「fill a prescription」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「fill a prescription」＝処方箋で薬を調剤してもらう。薬局が処方箋の薬を調剤しました。"
  },
  "watch-a-movie-together": {
    "src": "images/vocabulary/new/watch-a-movie-together.svg",
    "alt": "二人がソファに並んで座り、ポップコーンを挟んで、スクリーンの映画を一緒に見るイラスト。",
    "caption": "友人などと同じ場所で映画を見るのが watch a movie together「一緒に映画を見る」です。"
  },
  "be-in-the-lead": {
    "src": "images/vocabulary/new/be-in-the-lead.svg",
    "alt": "試合が続くコートの上の得点板で、緑のチームの得点を示す丸が相手より多く並ぶイラスト。",
    "caption": "試合が進んでいる時点で得点などが相手より上なら、be in the lead「リードしている」と言えます。"
  },
  "green-leaves": {
    "src": "images/vocabulary/new/green-leaves.svg",
    "alt": "木の枝いっぱいに明るい緑と深い緑の葉が茂り、手前の葉には葉脈が見えるイラスト。",
    "caption": "枝に茂るみずみずしい葉のように、green leaves は「緑の葉」です。"
  },
  "rush-out": {
    "src": "images/vocabulary/new/rush-out.svg",
    "alt": "「rush out」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「rush out」＝慌てて飛び出す。彼は朝食をとらずに飛び出した。"
  },
  "make-some-cookies": {
    "src": "images/vocabulary/new/make-some-cookies.svg",
    "alt": "「make some cookies」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「make some cookies」＝クッキーを作る。一緒にクッキーを作りましょう。"
  },
  "cost-an-arm-and-a-leg": {
    "src": "images/vocabulary/new/cost-an-arm-and-a-leg.svg",
    "alt": "「cost an arm and a leg」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「cost an arm and a leg」＝ものすごく高い。このチケットはものすごく高いです。"
  },
  "change-buses": {
    "src": "images/vocabulary/new/change-buses.svg",
    "alt": "青いバスを降りた旅行者が、荷物を引きながら、次の赤いバスの開いたドアへ向かうイラスト。",
    "caption": "最初のバスを降りて別のバスに乗ることが change buses「バスを乗り換える」です。"
  },
  "check-the-pockets": {
    "src": "images/vocabulary/new/check-the-pockets.svg",
    "alt": "洗濯機の前でズボンのポケットを裏返し、中に残っていた硬貨を取り出すイラスト。",
    "caption": "洗濯の前などにポケットの中に物が残っていないか調べる check the pockets は「ポケットを確認する」です。"
  },
  "develop-a-habit": {
    "src": "images/vocabulary/new/develop-a-habit.svg",
    "alt": "毎晩ベッドで本を読む人のそばに、読書を続けた日が印されたカレンダーがあるイラスト。",
    "caption": "毎晩の読書のように、何度も続けて自然にするようになることが develop a habit「習慣を身につける」です。"
  },
  "take-medicine-for-a-cold": {
    "src": "images/vocabulary/new/take-medicine-for-a-cold.svg",
    "alt": "「take medicine for a cold」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「take medicine for a cold」＝風邪薬を飲む。彼は風邪薬を飲んでいます。"
  },
  "have-a-drink-together": {
    "src": "images/vocabulary/new/have-a-drink-together.svg",
    "alt": "「have a drink together」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「have a drink together」＝一緒に飲む。いつか一緒に飲もう。"
  },
  "lose-by-a-point": {
    "src": "images/vocabulary/new/lose-by-a-point.svg",
    "alt": "「lose by a point」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「lose by a point」＝1点差で負ける。彼らは1点差で負けました。"
  },
  "tall-trees": {
    "src": "images/vocabulary/new/tall-trees.svg",
    "alt": "「tall trees」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「tall trees」＝高い木々。高い木々が古い家を囲んでいる。"
  },
  "hurry-up": {
    "src": "images/vocabulary/new/hurry-up.svg",
    "alt": "「hurry up」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「hurry up」＝急ぐ。急がないと遅れるよ。"
  },
  "preheat-the-oven": {
    "src": "images/vocabulary/new/preheat-the-oven.svg",
    "alt": "材料を載せた天板をオーブンの外に置き、食材が入っていない庫内を先に温めるイラスト。",
    "caption": "食材を入れる前にオーブンを温めておくことが preheat the oven「オーブンを予熱する」です。"
  },
  "break-the-bank": {
    "src": "images/vocabulary/new/break-the-bank.svg",
    "alt": "「break the bank」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「break the bank」＝大金を使う。ちょっとした夕食なら大金はかかりません。"
  },
  "train-timetable": {
    "src": "images/vocabulary/new/train-timetable.svg",
    "alt": "「train timetable」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「train timetable」＝電車の時刻表。オンラインで電車の時刻表を確認してください。"
  },
  "turn-on-the-washing-machine": {
    "src": "images/vocabulary/new/turn-on-the-washing-machine.svg",
    "alt": "「turn on the washing machine」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「turn on the washing machine」＝洗濯機の電源を入れる。彼は洗濯機の電源を入れました。"
  },
  "stay-focused": {
    "src": "images/vocabulary/new/stay-focused.svg",
    "alt": "「stay focused」を表すシーン。大きな目とスポットライトで、注意を向けている場面。",
    "caption": "「stay focused」＝集中を保つ。長い講義の間は集中を保って。"
  },
  "have-an-operation": {
    "src": "images/vocabulary/new/have-an-operation.svg",
    "alt": "「have an operation」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「have an operation」＝手術を受ける。彼はひざの手術を受けました。"
  },
  "throw-a-party": {
    "src": "images/vocabulary/new/throw-a-party.svg",
    "alt": "風船と旗で飾り付けた部屋で、主催者がケーキや飲み物を用意し、訪ねてきた友人たちを迎えるイラスト。",
    "caption": "人を招いてお祝いの場を用意することが throw a party「パーティーを開く」です。"
  },
  "win-by-a-point": {
    "src": "images/vocabulary/new/win-by-a-point.svg",
    "alt": "「win by a point」を表すシーン。トロフィーを掲げ、紙吹雪の中で喜ぶ人。",
    "caption": "「win by a point」＝1点差で勝つ。私たちは2点差で勝ちました。"
  },
  "natural-habitat": {
    "src": "images/vocabulary/new/natural-habitat.svg",
    "alt": "「natural habitat」を表すシーン。山と川、木が広がる自然の風景。",
    "caption": "「natural habitat」＝自然の生息地。動物園は動物の自然の生息地を守る。"
  },
  "be-in-a-hurry": {
    "src": "images/vocabulary/new/be-in-a-hurry.svg",
    "alt": "「be in a hurry」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「be in a hurry」＝急いでいる。彼女は今朝急いでいた。"
  },
  "grease-the-pan": {
    "src": "images/vocabulary/new/grease-the-pan.svg",
    "alt": "「grease the pan」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「grease the pan」＝型に油を塗る。生地を入れる前に型に油を塗ってください。"
  },
  "for-a-song": {
    "src": "images/vocabulary/new/for-a-song.svg",
    "alt": "「for a song」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「for a song」＝二束三文で。この自転車を二束三文で買いました。"
  },
  "be-delayed": {
    "src": "images/vocabulary/new/be-delayed.svg",
    "alt": "電車がまだ来ないホームで乗客が時計を見上げ、発車予定の時刻と遅れた時刻が並ぶイラスト。",
    "caption": "予定していた時刻より遅れることが be delayed「遅れる」です。電車や飛行機の遅れを伝えるときにも使います。"
  },
  "turn-off-the-iron": {
    "src": "images/vocabulary/new/turn-off-the-iron.svg",
    "alt": "「turn off the iron」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「turn off the iron」＝アイロンの電源を切る。アイロンの電源を切りましたか。"
  },
  "get-distracted": {
    "src": "images/vocabulary/new/get-distracted.svg",
    "alt": "机で勉強していた人が、光って振動するスマートフォンに目を向け、開いた本から注意がそれるイラスト。",
    "caption": "勉強中に携帯の通知が気になるように、注意が別のものにそれることが get distracted「気が散る」です。"
  },
  "have-surgery": {
    "src": "images/vocabulary/new/have-surgery.svg",
    "alt": "「have surgery」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「have surgery」＝外科手術を受ける。彼女は先月手術を受けました。"
  },
  "hold-a-welcome-party": {
    "src": "images/vocabulary/new/hold-a-welcome-party.svg",
    "alt": "「hold a welcome party」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「hold a welcome party」＝歓迎会を開く。新入社員の歓迎会を開いた。"
  },
  "level-the-score": {
    "src": "images/vocabulary/new/level-the-score.svg",
    "alt": "シュートがゴールに入り、得点板の下段に丸が一つ増えて、両チームの丸の数が同じになるイラスト。",
    "caption": "得点を加えて相手と同じ点数にすることが level the score「同点にする」です。"
  },
  "protect-the-environment": {
    "src": "images/vocabulary/new/protect-the-environment.svg",
    "alt": "大人と子どもが川辺のごみを拾い、鳥や草木がある水辺をきれいに保つイラスト。",
    "caption": "川や森、生き物が暮らす場所を汚さないように行動することが protect the environment「環境を守る」です。"
  },
  "run-late": {
    "src": "images/vocabulary/new/run-late.svg",
    "alt": "「run late」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「run late」＝遅れている。今日は遅れている。"
  },
  "pour-the-batter": {
    "src": "images/vocabulary/new/pour-the-batter.svg",
    "alt": "泡立て器を置いた台で、ボウルのなめらかな生地を空のケーキ型に流し入れるイラスト。",
    "caption": "焼く前のどろっとした生地を型などに注ぐことが pour the batter「生地を流し入れる」です。"
  },
  "for-sale": {
    "src": "images/vocabulary/new/for-sale.svg",
    "alt": "「for sale」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「for sale」＝売り物で。このテーブルは売り物ですか。"
  },
  "miss-your-connection": {
    "src": "images/vocabulary/new/miss-your-connection.svg",
    "alt": "「miss your connection」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「miss your connection」＝乗り継ぎに遅れる。私たちはローマで乗り継ぎに遅れました。"
  },
  "brush-your-teeth": {
    "src": "images/vocabulary/new/brush-your-teeth.svg",
    "alt": "口を開いた人が泡の付いた歯ブラシを前歯に当て、歯を磨くイラスト。",
    "caption": "食事のあとなどに歯ブラシで歯をきれいにすることが brush your teeth「歯を磨く」です。"
  },
  "put-off-studying": {
    "src": "images/vocabulary/new/put-off-studying.svg",
    "alt": "「put off studying」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「put off studying」＝勉強を先延ばしにする。彼は日曜まで勉強を先延ばしにした。"
  },
  "recover-from-illness": {
    "src": "images/vocabulary/new/recover-from-illness.svg",
    "alt": "「recover from illness」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「recover from illness」＝病気から回復する。病気からの回復には時間がかかります。"
  },
  "save-a-seat-for": {
    "src": "images/vocabulary/new/save-a-seat-for.svg",
    "alt": "「save a seat for」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「save a seat for」＝〜のために席を取っておく。私の席を取っておいてくれる?"
  },
  "keep-possession": {
    "src": "images/vocabulary/new/keep-possession.svg",
    "alt": "「keep possession」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「keep possession」＝ボールを保持する。彼らは試合の大半でボールを保持しました。"
  },
  "save-the-planet": {
    "src": "images/vocabulary/new/save-the-planet.svg",
    "alt": "地球のまわりに、自転車に乗る人、資源を分別する箱、灯りのスイッチを切る手を並べたイラスト。",
    "caption": "自転車で移動したり資源を分別したりする小さな行動も、save the planet「地球を守る」ことにつながります。"
  },
  "be-late-for-work": {
    "src": "images/vocabulary/new/be-late-for-work.svg",
    "alt": "「be late for work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「be late for work」＝仕事に遅れる。彼はまた仕事に遅れた。"
  },
  "a-slice-of-cake": {
    "src": "images/vocabulary/new/a-slice-of-cake.svg",
    "alt": "二段のスポンジとクリームが見える三角形のケーキ一切れが皿に載り、奥には切り分けた残りのケーキがあるイラスト。",
    "caption": "丸いケーキから切り分けた一切れが a slice of cake「ケーキ一切れ」です。"
  },
  "half-price": {
    "src": "images/vocabulary/new/half-price.svg",
    "alt": "「half price」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「half price」＝半額。半額で買いました。"
  },
  "platform-announcement": {
    "src": "images/vocabulary/new/platform-announcement.svg",
    "alt": "電車のそばのホームで、天井に取り付けたスピーカーから音が流れ、旅行者が耳に手を当てるイラスト。",
    "caption": "駅のホームで乗客に向けて流れる放送が platform announcement「ホームのアナウンス」です。"
  },
  "wash-your-face": {
    "src": "images/vocabulary/new/wash-your-face.svg",
    "alt": "「wash your face」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash your face」＝顔を洗う。彼は冷たい水で顔を洗います。"
  },
  "cram-for-an-exam": {
    "src": "images/vocabulary/new/cram-for-an-exam.svg",
    "alt": "「cram for an exam」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「cram for an exam」＝一夜漬けする。彼女は一夜漬けで試験に臨んだ。"
  },
  "get-well-soon": {
    "src": "images/vocabulary/new/get-well-soon.svg",
    "alt": "ベッドで休む人の枕元で、見舞いに来た人が花とハートのカードを差し出すイラスト。",
    "caption": "病気やけがで休んでいる人に「早く良くなってね」と回復を願うときは get well soon と言います。"
  },
  "pick-someone-up": {
    "src": "images/vocabulary/new/pick-someone-up.svg",
    "alt": "「pick someone up」を表すシーン。車に乗って運転している人。",
    "caption": "「pick someone up」＝〜を車で迎える。7時に迎えに行きます。"
  },
  "pass-to-a-teammate": {
    "src": "images/vocabulary/new/pass-to-a-teammate.svg",
    "alt": "ゴール前のサッカー場で、緑のユニフォームの選手が、相手選手をよけて同じ色の味方へボールを送るイラスト。",
    "caption": "同じチームの別の選手へボールを送ることが pass to a teammate「味方にパスする」です。"
  },
  "cut-down-trees": {
    "src": "images/vocabulary/new/cut-down-trees.svg",
    "alt": "「cut down trees」を表すシーン。山と川、木が広がる自然の風景。",
    "caption": "「cut down trees」＝木を切り倒す。彼らは家を建てるために木を切り倒した。"
  },
  "be-on-time": {
    "src": "images/vocabulary/new/be-on-time.svg",
    "alt": "「be on time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「be on time」＝時間通りである。彼女はいつも時間通りだ。"
  },
  "a-scoop-of-ice-cream": {
    "src": "images/vocabulary/new/a-scoop-of-ice-cream.svg",
    "alt": "丸くすくったアイスクリーム一玉を、アイス用のスクープから器の上にのせるイラスト。",
    "caption": "スクープですくった一玉分のアイスクリームが a scoop of ice cream「アイスクリーム一杯」です。"
  },
  "full-price": {
    "src": "images/vocabulary/new/full-price.svg",
    "alt": "「full price」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「full price」＝定価。定価では絶対払いません。"
  },
  "sleeper-train": {
    "src": "images/vocabulary/new/sleeper-train.svg",
    "alt": "「sleeper train」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「sleeper train」＝寝台列車。私たちは寝台列車で夜通し移動しました。"
  },
  "dry-your-hair": {
    "src": "images/vocabulary/new/dry-your-hair.svg",
    "alt": "「dry your hair」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「dry your hair」＝髪を乾かす。彼女はタオルで髪を乾かしました。"
  },
  "go-to-work": {
    "src": "images/vocabulary/new/go-to-work.svg",
    "alt": "「go to work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「go to work」＝仕事に行く。私は8時に仕事に行く。"
  },
  "feel-like-a-new-person": {
    "src": "images/vocabulary/new/feel-like-a-new-person.svg",
    "alt": "「feel like a new person」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「feel like a new person」＝生まれ変わったように感じる。休暇の後、生まれ変わったように感じました。"
  },
  "meet-at-the-entrance": {
    "src": "images/vocabulary/new/meet-at-the-entrance.svg",
    "alt": "大きく開いた建物の入口の前で、左右からやってきた友人二人が手を上げて会うイラスト。",
    "caption": "建物や会場の入口を待ち合わせ場所にすることが meet at the entrance「入口で待ち合わせる」です。"
  },
  "shoot-at-the-goal": {
    "src": "images/vocabulary/new/shoot-at-the-goal.svg",
    "alt": "「shoot at the goal」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「shoot at the goal」＝ゴールを狙ってシュートする。彼女はゴールを狙ってシュートしましたが外しました。"
  },
  "pick-up-litter": {
    "src": "images/vocabulary/new/pick-up-litter.svg",
    "alt": "「pick up litter」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「pick up litter」＝ごみを拾う。生徒は毎朝ごみを拾う。"
  },
  "catch-the-bus": {
    "src": "images/vocabulary/new/catch-the-bus.svg",
    "alt": "バス停の時計のそばで、出発前のバスへかばんを抱えた乗客が駆けていくイラスト。",
    "caption": "乗りたいバスに間に合って乗ることが catch the bus「バスに乗る、バスに間に合う」です。"
  },
  "serve-dessert": {
    "src": "images/vocabulary/new/serve-dessert.svg",
    "alt": "食べ終えた夕食の皿がある食卓に、店員がプリンを載せた皿を運んでくるイラスト。",
    "caption": "食後などに甘い一品を食卓へ運び、食べる人に出すことが serve dessert「デザートを出す」です。"
  },
  "special-offer": {
    "src": "images/vocabulary/new/special-offer.svg",
    "alt": "「special offer」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「special offer」＝特別割引。今週は特別割引があります。"
  },
  "dining-car": {
    "src": "images/vocabulary/new/dining-car.svg",
    "alt": "「dining car」を表すシーン。車に乗って運転している人。",
    "caption": "「dining car」＝食堂車。昼食は食堂車で出されます。"
  },
  "flush-the-toilet": {
    "src": "images/vocabulary/new/flush-the-toilet.svg",
    "alt": "便器の横のレバーを押すと、便器の中で青い水が渦を巻きながら流れるイラスト。",
    "caption": "レバーやボタンを使って便器に水を流すことが flush the toilet「トイレを流す」です。"
  },
  "leave-work-early": {
    "src": "images/vocabulary/new/leave-work-early.svg",
    "alt": "「leave work early」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「leave work early」＝早退する。彼女は今日早退した。"
  },
  "be-back-on-your-feet": {
    "src": "images/vocabulary/new/be-back-on-your-feet.svg",
    "alt": "ベッドで休んでいた人が、回復して起き上がり、日差しの中を自分の足で歩くイラスト。",
    "caption": "病気やけがから回復して、また活動できるようになることが be back on your feet「回復する」です。"
  },
  "bring-a-friend-along": {
    "src": "images/vocabulary/new/bring-a-friend-along.svg",
    "alt": "「bring a friend along」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「bring a friend along」＝友達を連れてくる。友達を連れてきてもいい?"
  },
  "head-the-ball": {
    "src": "images/vocabulary/new/head-the-ball.svg",
    "alt": "「head the ball」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「head the ball」＝ヘディングする。彼はヘディングでボールをネットに入れました。"
  },
  "keep-the-park-clean": {
    "src": "images/vocabulary/new/keep-the-park-clean.svg",
    "alt": "「keep the park clean」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「keep the park clean」＝公園をきれいに保つ。ボランティアが毎週末公園をきれいに保つ。"
  },
  "miss-the-bus": {
    "src": "images/vocabulary/new/miss-the-bus.svg",
    "alt": "「miss the bus」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「miss the bus」＝バスに乗り遅れる。彼は今朝バスに乗り遅れた。"
  },
  "a-sweet-treat": {
    "src": "images/vocabulary/new/a-sweet-treat.svg",
    "alt": "パン屋のショーケースに並んだ甘い焼き菓子からカップケーキを選び、店員が差し出すイラスト。",
    "caption": "楽しみやご褒美に食べる甘いお菓子が a sweet treat「甘いお菓子」です。"
  },
  "buy-one-get-one-free": {
    "src": "images/vocabulary/new/buy-one-get-one-free.svg",
    "alt": "「buy one get one free」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「buy one get one free」＝1つ買うと1つ無料。1つ買うと1つ無料です。"
  },
  "carriage-number": {
    "src": "images/vocabulary/new/carriage-number.svg",
    "alt": "「carriage number」を表すシーン。車に乗って運転している人。",
    "caption": "「carriage number」＝車両番号。切符で車両番号を確認してください。"
  },
  "change-the-toilet-paper": {
    "src": "images/vocabulary/new/change-the-toilet-paper.svg",
    "alt": "洗面所のホルダーに新しい白いトイレットペーパーを取り付け、使い切った茶色い芯は脇に置くイラスト。",
    "caption": "使い切ったロールを外し、新しいロールを付けることが change the toilet paper「トイレットペーパーを替える」です。"
  },
  "work-overtime": {
    "src": "images/vocabulary/new/work-overtime.svg",
    "alt": "「work overtime」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work overtime」＝残業する。私たちは一週間ずっと残業した。"
  },
  "take-a-turn-for-the-worse": {
    "src": "images/vocabulary/new/take-a-turn-for-the-worse.svg",
    "alt": "「take a turn for the worse」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「take a turn for the worse」＝病状が悪化する。彼の健康状態が悪化しました。"
  },
  "count-me-in": {
    "src": "images/vocabulary/new/count-me-in.svg",
    "alt": "旅行の地図と荷物がある机を囲み、一人が自分を指して仲間に加わりたいと伝えるイラスト。",
    "caption": "誘いや計画に自分も参加したいと伝えるときの count me in は「私も入れて」です。"
  },
  "block-a-shot": {
    "src": "images/vocabulary/new/block-a-shot.svg",
    "alt": "「block a shot」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「block a shot」＝シュートを防ぐ。ディフェンダーがシュートを防ぎました。"
  },
  "enjoy-nature": {
    "src": "images/vocabulary/new/enjoy-nature.svg",
    "alt": "「enjoy nature」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「enjoy nature」＝自然を楽しむ。今週末は自然を楽しもう。"
  },
  "wait-for-the-bus": {
    "src": "images/vocabulary/new/wait-for-the-bus.svg",
    "alt": "「wait for the bus」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「wait for the bus」＝バスを待つ。私たちは雨の中バスを待った。"
  },
  "cool-on-a-rack": {
    "src": "images/vocabulary/new/cool-on-a-rack.svg",
    "alt": "焼き上がったクッキーを網状のラックに並べ、湯気を逃がしながら冷ますイラスト。",
    "caption": "焼いたものを網にのせ、底にも空気が通るようにして冷ますことが cool on a rack「ラックの上で冷ます」です。"
  },
  "big-discount": {
    "src": "images/vocabulary/new/big-discount.svg",
    "alt": "「big discount」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「big discount」＝大きな割引。彼らは大きな割引をしてくれました。"
  },
  "get-a-seat": {
    "src": "images/vocabulary/new/get-a-seat.svg",
    "alt": "電車のドアのすぐそばの空席に乗客が座り、隣の座席には別の乗客が並ぶイラスト。",
    "caption": "車内などで空いている場所を見つけ、座る場所を確保することが get a seat「席を確保する」です。"
  },
  "hang-the-towels": {
    "src": "images/vocabulary/new/hang-the-towels.svg",
    "alt": "「hang the towels」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「hang the towels」＝タオルを掛ける。タオルをラックに掛けてください。"
  },
  "work-shifts": {
    "src": "images/vocabulary/new/work-shifts.svg",
    "alt": "「work shifts」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work shifts」＝シフト制で働く。看護師は病院でシフト制で働く。"
  },
  "be-on-the-mend": {
    "src": "images/vocabulary/new/be-on-the-mend.svg",
    "alt": "ベッドでぐったりしていた人が、まだ毛布をかけながらも、座って温かい飲み物を口にできるようになるイラスト。",
    "caption": "少しずつ体調が良くなっている途中なら、be on the mend「回復しつつある」と言えます。"
  },
  "sounds-like-a-good-idea": {
    "src": "images/vocabulary/new/sounds-like-a-good-idea.svg",
    "alt": "「sounds like a good idea」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「sounds like a good idea」＝いい考えですね。それはいい考えですね。"
  },
  "tackle-an-opponent": {
    "src": "images/vocabulary/new/tackle-an-opponent.svg",
    "alt": "「tackle an opponent」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「tackle an opponent」＝相手にタックルする。彼は相手にクリーンにタックルしました。"
  },
  "blossom-in-spring": {
    "src": "images/vocabulary/new/blossom-in-spring.svg",
    "alt": "春の日差しの下で、木の枝に並ぶ濃い色のつぼみがほころび、淡い花が開くイラスト。",
    "caption": "つぼみが春に開いて花になることが blossom in spring「春に咲く」です。"
  },
  "take-the-train": {
    "src": "images/vocabulary/new/take-the-train.svg",
    "alt": "「take the train」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「take the train」＝電車に乗る。彼女は電車で仕事に行く。"
  },
  "a-cup-of-coffee": {
    "src": "images/vocabulary/new/a-cup-of-coffee.svg",
    "alt": "「a cup of coffee」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「a cup of coffee」＝コーヒー一杯。コーヒーを一杯いかがですか。"
  },
  "discount-card": {
    "src": "images/vocabulary/new/discount-card.svg",
    "alt": "「discount card」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「discount card」＝割引カード。割引カードはお持ちですか。"
  },
  "packed-train": {
    "src": "images/vocabulary/new/packed-train.svg",
    "alt": "「packed train」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「packed train」＝満員電車。私は毎朝の満員電車が嫌いです。"
  },
  "run-out-of-soap": {
    "src": "images/vocabulary/new/run-out-of-soap.svg",
    "alt": "「run out of soap」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「run out of soap」＝石鹸がなくなる。また石鹸がなくなりました。"
  },
  "do-a-part-time-job": {
    "src": "images/vocabulary/new/do-a-part-time-job.svg",
    "alt": "「do a part-time job」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「do a part-time job」＝アルバイトをする。彼女は週末にアルバイトをする。"
  },
  "a-check-up": {
    "src": "images/vocabulary/new/a-check-up.svg",
    "alt": "診察室で医師が聴診器を当てて体の状態を確認し、そばのカレンダーに健診の日が付いているイラスト。",
    "caption": "体の状態を定期的に調べてもらうことが a check-up「健康診断」です。"
  },
  "that-sounds-great": {
    "src": "images/vocabulary/new/that-sounds-great.svg",
    "alt": "会う時間を時計の吹き出しで提案された人が、笑顔で親指を立てて賛成するイラスト。",
    "caption": "相手の提案に喜んで賛成するときの that sounds great は「それはいいね」です。"
  },
  "get-injured": {
    "src": "images/vocabulary/new/get-injured.svg",
    "alt": "「get injured」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get injured」＝けがをする。彼は試合中にけがをしました。"
  },
  "in-the-open-air": {
    "src": "images/vocabulary/new/in-the-open-air.svg",
    "alt": "木々と青空の下、屋根のない舞台で演奏する人たちを、芝生に座った観客が楽しむイラスト。",
    "caption": "コンサートなどを建物の外で開くときの in the open air は「屋外で」です。"
  },
  "get-on-the-bus": {
    "src": "images/vocabulary/new/get-on-the-bus.svg",
    "alt": "「get on the bus」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get on the bus」＝バスに乗る。急いでバスに乗って。"
  },
  "black-coffee": {
    "src": "images/vocabulary/new/black-coffee.svg",
    "alt": "「black coffee」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「black coffee」＝ブラックコーヒー。彼は砂糖なしのブラックコーヒーを飲みます。"
  },
  "price-tag": {
    "src": "images/vocabulary/new/price-tag.svg",
    "alt": "「price tag」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「price tag」＝値札。値札がありませんでした。"
  },
  "hop-on-a-bus": {
    "src": "images/vocabulary/new/hop-on-a-bus.svg",
    "alt": "海辺に向かう人が、開いたバスのドアにつかまり、片足をステップにかけて乗り込むイラスト。",
    "caption": "近距離の移動などで気軽にバスへさっと乗ることが hop on a bus「バスにさっと乗る」です。"
  },
  "pay-the-rent": {
    "src": "images/vocabulary/new/pay-the-rent.svg",
    "alt": "「pay the rent」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay the rent」＝家賃を払う。私たちは一日に家賃を払います。"
  },
  "look-for-a-job": {
    "src": "images/vocabulary/new/look-for-a-job.svg",
    "alt": "「look for a job」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look for a job」＝仕事を探す。私は中心街で仕事を探している。"
  },
  "have-a-check-up": {
    "src": "images/vocabulary/new/have-a-check-up.svg",
    "alt": "診察室で患者が腕に測定用の帯を巻き、医師が血圧計を見ているイラスト。",
    "caption": "身体の状態を医師に診てもらうことが have a check-up「健康診断を受ける」です。"
  },
  "id-love-to": {
    "src": "images/vocabulary/new/id-love-to.svg",
    "alt": "「i'd love to」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「i'd love to」＝ぜひそうしたいです。ぜひあなたのパーティーに参加したいです。"
  },
  "recover-from-an-injury": {
    "src": "images/vocabulary/new/recover-from-an-injury.svg",
    "alt": "ひざに包帯を巻いて松葉づえを使っていた人が、手すりにつかまって脚を曲げ伸ばしするイラスト。",
    "caption": "けがが治って少しずつ動けるようになることが recover from an injury「けがから回復する」です。"
  },
  "under-the-stars": {
    "src": "images/vocabulary/new/under-the-stars.svg",
    "alt": "いくつもの星が輝く夜空の下で、二人が寝袋に入って眠っているイラスト。",
    "caption": "星がよく見える夜の屋外にいるとき、under the stars は「星空の下で」という意味で使います。"
  },
  "get-off-the-train": {
    "src": "images/vocabulary/new/get-off-the-train.svg",
    "alt": "「get off the train」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「get off the train」＝電車を降りる。私は渋谷で電車を降りた。"
  },
  "coffee-with-milk": {
    "src": "images/vocabulary/new/coffee-with-milk.svg",
    "alt": "「coffee with milk」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「coffee with milk」＝ミルク入りコーヒー。私は朝はミルク入りコーヒーが好きです。"
  },
  "price-range": {
    "src": "images/vocabulary/new/price-range.svg",
    "alt": "「price range」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「price range」＝価格帯。ご予算の価格帯はいくらですか。"
  },
  "ride-the-bus": {
    "src": "images/vocabulary/new/ride-the-bus.svg",
    "alt": "かばんを持った子どもたちが、バスの座席に座って学校へ向かうイラスト。",
    "caption": "乗客としてバスに乗って移動することを ride the bus「バスに乗る」といいます。"
  },
  "pay-the-bills": {
    "src": "images/vocabulary/new/pay-the-bills.svg",
    "alt": "「pay the bills」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay the bills」＝請求書を払う。私は請求書をオンラインで払います。"
  },
  "apply-for-a-job": {
    "src": "images/vocabulary/new/apply-for-a-job.svg",
    "alt": "「apply for a job」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「apply for a job」＝仕事に応募する。彼はネットで仕事に応募した。"
  },
  "medical-insurance": {
    "src": "images/vocabulary/new/medical-insurance.svg",
    "alt": "医療費の明細を、医療のしるしとチェックマークが付いた盾が覆っているイラスト。",
    "caption": "病気やけがの治療にかかる費用に備える保険が medical insurance「医療保険」です。"
  },
  "id-be-happy-to": {
    "src": "images/vocabulary/new/id-be-happy-to.svg",
    "alt": "「i'd be happy to」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「i'd be happy to」＝喜んで〜します。喜んでお手伝いします。"
  },
  "play-the-guitar": {
    "src": "images/vocabulary/new/play-the-guitar.svg",
    "alt": "「play the guitar」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play the guitar」＝ギターを弾く。彼はギターをとても上手に弾きます。"
  },
  "by-the-sea": {
    "src": "images/vocabulary/new/by-the-sea.svg",
    "alt": "「by the sea」を表すシーン。波の中を泳いでいる人。",
    "caption": "「by the sea」＝海のそばで。彼らは海のそばに住んでいる。"
  },
  "get-to-work": {
    "src": "images/vocabulary/new/get-to-work.svg",
    "alt": "「get to work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「get to work」＝職場に着く。私は9時に職場に着く。"
  },
  "brew-some-tea": {
    "src": "images/vocabulary/new/brew-some-tea.svg",
    "alt": "「brew some tea」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「brew some tea」＝お茶を入れる。お茶を入れてくつろぎましょう。"
  },
  "cut-the-price": {
    "src": "images/vocabulary/new/cut-the-price.svg",
    "alt": "「cut the price」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「cut the price」＝値段を下げる。彼らは値段を半額に下げました。"
  },
  "be-on-board": {
    "src": "images/vocabulary/new/be-on-board.svg",
    "alt": "「be on board」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「be on board」＝搭乗している、乗船している。乗客は全員搭乗しました。"
  },
  "pay-the-electricity-bill": {
    "src": "images/vocabulary/new/pay-the-electricity-bill.svg",
    "alt": "「pay the electricity bill」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay the electricity bill」＝電気代を払う。彼は昨日電気代を払いました。"
  },
  "get-a-job": {
    "src": "images/vocabulary/new/get-a-job.svg",
    "alt": "「get a job」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「get a job」＝仕事を得る。彼女はマーケティングの仕事を得た。"
  },
  "health-insurance": {
    "src": "images/vocabulary/new/health-insurance.svg",
    "alt": "「health insurance」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「health insurance」＝健康保険。健康保険が費用をカバーします。"
  },
  "im-in": {
    "src": "images/vocabulary/new/im-in.svg",
    "alt": "ピクニックの相談をしている二人に向かって、もう一人が手を挙げて参加を伝えるイラスト。",
    "caption": "ピクニックなどに自分も加わると答えるときの i'm in は「参加するよ」です。"
  },
  "play-the-piano": {
    "src": "images/vocabulary/new/play-the-piano.svg",
    "alt": "「play the piano」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play the piano」＝ピアノを弾く。彼女は家でピアノを弾きます。"
  },
  "in-the-mountains": {
    "src": "images/vocabulary/new/in-the-mountains.svg",
    "alt": "「in the mountains」を表すシーン。山と川、木が広がる自然の風景。",
    "caption": "「in the mountains」＝山で。私たちは一週間山で過ごした。"
  },
  "drive-to-work": {
    "src": "images/vocabulary/new/drive-to-work.svg",
    "alt": "「drive to work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「drive to work」＝車で仕事に行く。彼は毎日車で仕事に行く。"
  },
  "a-cup-of-tea": {
    "src": "images/vocabulary/new/a-cup-of-tea.svg",
    "alt": "「a cup of tea」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「a cup of tea」＝紅茶一杯。彼女は私に紅茶を一杯注いでくれました。"
  },
  "raise-the-price": {
    "src": "images/vocabulary/new/raise-the-price.svg",
    "alt": "「raise the price」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「raise the price」＝値段を上げる。その店はまた値段を上げました。"
  },
  "board-the-train": {
    "src": "images/vocabulary/new/board-the-train.svg",
    "alt": "「board the train」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「board the train」＝列車に乗り込む。乗客は素早く列車に乗り込みました。"
  },
  "rent-an-apartment": {
    "src": "images/vocabulary/new/rent-an-apartment.svg",
    "alt": "「rent an apartment」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「rent an apartment」＝アパートを借りる。彼らは中心街でアパートを借ります。"
  },
  "quit-a-job": {
    "src": "images/vocabulary/new/quit-a-job.svg",
    "alt": "「quit a job」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「quit a job」＝仕事を辞める。彼は先月仕事を辞めた。"
  },
  "the-emergency-room": {
    "src": "images/vocabulary/new/the-emergency-room.svg",
    "alt": "「the emergency room」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「the emergency room」＝救急外来。彼は救急外来に運ばれました。"
  },
  "sign-me-up": {
    "src": "images/vocabulary/new/sign-me-up.svg",
    "alt": "「sign me up」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「sign me up」＝参加登録して。料理教室に参加登録して。"
  },
  "play-the-drums": {
    "src": "images/vocabulary/new/play-the-drums.svg",
    "alt": "「play the drums」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play the drums」＝ドラムを叩く。弟はドラムを叩きます。"
  },
  "on-the-beach": {
    "src": "images/vocabulary/new/on-the-beach.svg",
    "alt": "打ち寄せる波の手前の砂浜で、二人がネットをはさんでバレーボールをするイラスト。",
    "caption": "海のそばの砂浜で過ごす場面で、on the beach は「浜辺で」という意味です。"
  },
  "walk-to-school": {
    "src": "images/vocabulary/new/walk-to-school.svg",
    "alt": "「walk to school」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「walk to school」＝歩いて学校に行く。子供たちは歩いて学校に行く。"
  },
  "stir-in-sugar": {
    "src": "images/vocabulary/new/stir-in-sugar.svg",
    "alt": "砂糖の粒を入れたカップの紅茶を、細いスプーンでかき混ぜているイラスト。",
    "caption": "飲み物などに砂糖を加え、溶けるように混ぜることが stir in sugar「砂糖を混ぜ入れる」です。"
  },
  "fair-price": {
    "src": "images/vocabulary/new/fair-price.svg",
    "alt": "「fair price」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「fair price」＝適正価格。それは適正価格です。"
  },
  "leave-the-station": {
    "src": "images/vocabulary/new/leave-the-station.svg",
    "alt": "時計のあるバスターミナルから、乗客を乗せたバスが道路に出ていくイラスト。",
    "caption": "バスや列車が乗り場を離れて出発することが leave the station「駅を出発する」です。"
  },
  "move-into-a-new-house": {
    "src": "images/vocabulary/new/move-into-a-new-house.svg",
    "alt": "「move into a new house」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「move into a new house」＝新しい家に引っ越す。私たちは新しい家に引っ越しました。"
  },
  "lose-a-job": {
    "src": "images/vocabulary/new/lose-a-job.svg",
    "alt": "「lose a job」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「lose a job」＝職を失う。多くの人が去年職を失った。"
  },
  "a-family-doctor": {
    "src": "images/vocabulary/new/a-family-doctor.svg",
    "alt": "「a family doctor」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「a family doctor」＝かかりつけ医。うちのかかりつけ医はとても親切です。"
  },
  "sure-why-not": {
    "src": "images/vocabulary/new/sure-why-not.svg",
    "alt": "散歩に誘われた人が笑顔でうなずき、二人で公園の遊歩道へ向かうイラスト。",
    "caption": "散歩などの提案に気軽に賛成するときの sure, why not は「いいね、そうしよう」です。"
  },
  "play-the-violin": {
    "src": "images/vocabulary/new/play-the-violin.svg",
    "alt": "「play the violin」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play the violin」＝バイオリンを弾く。彼女はオーケストラでバイオリンを弾きます。"
  },
  "outdoor-activity": {
    "src": "images/vocabulary/new/outdoor-activity.svg",
    "alt": "木々と山に囲まれた場所で、二人がテントを張り、手前にザックを置いているイラスト。",
    "caption": "キャンプのように自然の中など屋外で行う活動を outdoor activity「屋外活動」といいます。"
  },
  "ride-a-bike": {
    "src": "images/vocabulary/new/ride-a-bike.svg",
    "alt": "「ride a bike」を表すシーン。車に乗って運転している人。",
    "caption": "「ride a bike」＝自転車に乗る。彼女は自転車で駅に行く。"
  },
  "a-coffee-break": {
    "src": "images/vocabulary/new/a-coffee-break.svg",
    "alt": "「a coffee break」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「a coffee break」＝コーヒー休憩。私たちは短いコーヒー休憩を取りました。"
  },
  "best-price": {
    "src": "images/vocabulary/new/best-price.svg",
    "alt": "「best price」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「best price」＝最安値。当店は最安値を保証します。"
  },
  "arrive-at-the-station": {
    "src": "images/vocabulary/new/arrive-at-the-station.svg",
    "alt": "駅舎の前の線路に、正面のライトを点けた列車がホームへ入ってくるイラスト。",
    "caption": "乗り物や人が駅に到着することが arrive at the station「駅に着く」です。"
  },
  "move-house": {
    "src": "images/vocabulary/new/move-house.svg",
    "alt": "「move house」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「move house」＝引っ越す。彼らは先月引っ越しました。"
  },
  "change-jobs": {
    "src": "images/vocabulary/new/change-jobs.svg",
    "alt": "作業用のエプロンを着ていた人が、新しい職場の机でパソコンを使って働くイラスト。",
    "caption": "働く先や仕事を替えることが change jobs「転職する」です。"
  },
  "ask-for-a-second-opinion": {
    "src": "images/vocabulary/new/ask-for-a-second-opinion.svg",
    "alt": "「ask for a second opinion」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「ask for a second opinion」＝セカンドオピニオンを求める。彼女はセカンドオピニオンを求めました。"
  },
  "work-for-me": {
    "src": "images/vocabulary/new/work-for-me.svg",
    "alt": "「work for me」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work for me」＝(予定が)都合が合う。金曜の正午で都合が合います。"
  },
  "play-an-instrument": {
    "src": "images/vocabulary/new/play-an-instrument.svg",
    "alt": "「play an instrument」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「play an instrument」＝楽器を演奏する。楽器を演奏できますか。"
  },
  "environment-friendly-products": {
    "src": "images/vocabulary/new/environment-friendly-products.svg",
    "alt": "店の棚で、洗剤を補充できるボトルや、葉のしるしが付いた繰り返し使える容器を選ぶイラスト。",
    "caption": "ごみを減らしたり資源を節約したりする製品が environment-friendly products「環境に優しい製品」です。"
  },
  "sit-in-traffic": {
    "src": "images/vocabulary/new/sit-in-traffic.svg",
    "alt": "運転席から前を見た人が、停止した車の列と時間が過ぎたことを示す時計を見ているイラスト。",
    "caption": "渋滞で車が進まず、車内で待たされることが sit in traffic「渋滞にはまる」です。"
  },
  "a-glass-of-water": {
    "src": "images/vocabulary/new/a-glass-of-water.svg",
    "alt": "透明なコップに注いだ水の表面がゆれ、ガラスに光が反射しているイラスト。",
    "caption": "コップ一杯の水を頼むときなどに使う a glass of water は「水一杯」です。"
  },
  "total-cost": {
    "src": "images/vocabulary/new/total-cost.svg",
    "alt": "「total cost」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「total cost」＝総額。総額はいくらですか。"
  },
  "wait-for-a-train": {
    "src": "images/vocabulary/new/wait-for-a-train.svg",
    "alt": "「wait for a train」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「wait for a train」＝電車を待つ。多くの人が電車を待っていました。"
  },
  "look-for-a-flat": {
    "src": "images/vocabulary/new/look-for-a-flat.svg",
    "alt": "「look for a flat」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look for a flat」＝アパートを探す。彼女はアパートを探しています。"
  },
  "start-a-business": {
    "src": "images/vocabulary/new/start-a-business.svg",
    "alt": "「start a business」を表すシーン。旗を立て、前へ進む矢印が示されている場面。",
    "caption": "「start a business」＝事業を始める。彼らは一緒に事業を始めた。"
  },
  "take-medicine-on-an-empty-stomach": {
    "src": "images/vocabulary/new/take-medicine-on-an-empty-stomach.svg",
    "alt": "「take medicine on an empty stomach」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「take medicine on an empty stomach」＝空腹時に薬を飲む。空腹時に薬を飲まないでください。"
  },
  "perfect-for-me": {
    "src": "images/vocabulary/new/perfect-for-me.svg",
    "alt": "「perfect for me」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「perfect for me」＝私にぴったり。7時は私にぴったりです。"
  },
  "take-music-lessons": {
    "src": "images/vocabulary/new/take-music-lessons.svg",
    "alt": "「take music lessons」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「take music lessons」＝音楽のレッスンを受ける。彼は金曜日に音楽のレッスンを受けます。"
  },
  "in-the-afternoon": {
    "src": "images/vocabulary/new/in-the-afternoon.svg",
    "alt": "「in the afternoon」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「in the afternoon」＝午後に。午後に授業がある。"
  },
  "check-the-weather": {
    "src": "images/vocabulary/new/check-the-weather.svg",
    "alt": "「check the weather」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「check the weather」＝天気を確認する。私は毎朝天気を確認する。"
  },
  "a-bottle-of-water": {
    "src": "images/vocabulary/new/a-bottle-of-water.svg",
    "alt": "ふたを閉めた透明なボトルに水が入っていて、中央の帯に水滴の絵が付いたイラスト。",
    "caption": "持ち歩ける容器に入った水を一本頼むときなどに a bottle of water「水のボトル一本」といいます。"
  },
  "extra-charge": {
    "src": "images/vocabulary/new/extra-charge.svg",
    "alt": "買い物の明細の合計に、配送トラックの絵が付いた料金が追加されるイラスト。",
    "caption": "商品代などに別の費用が加わるとき、その費用は extra charge「追加料金」です。"
  },
  "metro-card": {
    "src": "images/vocabulary/new/metro-card.svg",
    "alt": "「metro card」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「metro card」＝地下鉄のカード。カウンターで地下鉄のカードを買ってください。"
  },
  "find-a-place-to-live": {
    "src": "images/vocabulary/new/find-a-place-to-live.svg",
    "alt": "「find a place to live」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「find a place to live」＝住む場所を見つける。住む場所を見つけるのは大変です。"
  },
  "run-a-company": {
    "src": "images/vocabulary/new/run-a-company.svg",
    "alt": "「run a company」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「run a company」＝会社を経営する。彼女の父は小さな会社を経営している。"
  },
  "take-medicine-after-meals": {
    "src": "images/vocabulary/new/take-medicine-after-meals.svg",
    "alt": "「take medicine after meals」を表すシーン。医者が患者のそばで診察している場面。",
    "caption": "「take medicine after meals」＝食後に薬を飲む。この薬は食後に飲んでください。"
  },
  "im-free-that-day": {
    "src": "images/vocabulary/new/im-free-that-day.svg",
    "alt": "「i'm free that day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「i'm free that day」＝その日は空いてる。その日は3時以降空いてる。"
  },
  "take-piano-lessons": {
    "src": "images/vocabulary/new/take-piano-lessons.svg",
    "alt": "鍵盤の前で先生が弾くところを指さし、生徒が楽譜を見ながら練習するイラスト。",
    "caption": "先生からピアノの弾き方を教わることが take piano lessons「ピアノのレッスンを受ける」です。"
  },
  "at-midnight": {
    "src": "images/vocabulary/new/at-midnight.svg",
    "alt": "「at midnight」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「at midnight」＝真夜中に。列車は真夜中に着く。"
  },
  "check-the-schedule": {
    "src": "images/vocabulary/new/check-the-schedule.svg",
    "alt": "スマートフォンに表示された色付きの予定表を指で確かめるイラスト。",
    "caption": "今後いつ何があるかを予定表などで確かめることが check the schedule「予定を確認する」です。"
  },
  "a-can-of-soda": {
    "src": "images/vocabulary/new/a-can-of-soda.svg",
    "alt": "プルタブを起こした缶の口から、炭酸の泡が小さくはじけているイラスト。",
    "caption": "缶に入った炭酸飲料を一本頼むときなどの a can of soda は「炭酸飲料の缶一本」です。"
  },
  "free-of-charge": {
    "src": "images/vocabulary/new/free-of-charge.svg",
    "alt": "配達員が玄関先に荷物を届け、配送を表す吹き出しの中に料金がかからないことを示すマークがあるイラスト。",
    "caption": "代金や手数料を払わずに利用できることが free of charge「無料で」です。"
  },
  "travel-by-train": {
    "src": "images/vocabulary/new/travel-by-train.svg",
    "alt": "「travel by train」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「travel by train」＝電車で旅行する。私は電車での旅行が大好きです。"
  },
  "sign-a-lease": {
    "src": "images/vocabulary/new/sign-a-lease.svg",
    "alt": "部屋の間取り図と鍵が置かれた机の上で、借り手が契約書にペンで署名するイラスト。",
    "caption": "部屋などを借りる契約書に署名することが sign a lease「賃貸契約を結ぶ」です。"
  },
  "work-as-a-team": {
    "src": "images/vocabulary/new/work-as-a-team.svg",
    "alt": "「work as a team」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work as a team」＝チームで働く。私たちは毎日チームで働く。"
  },
  "twice-a-day": {
    "src": "images/vocabulary/new/twice-a-day.svg",
    "alt": "「twice a day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「twice a day」＝1日2回。1日2回飲んでください。"
  },
  "i-have-nothing-planned": {
    "src": "images/vocabulary/new/i-have-nothing-planned.svg",
    "alt": "日曜日を示す列の予定欄が空白のカレンダーを、家でくつろぐ人が眺めているイラスト。",
    "caption": "予定が一つも入っていないと伝えるときの i have nothing planned は「予定は何もない」です。"
  },
  "form-a-band": {
    "src": "images/vocabulary/new/form-a-band.svg",
    "alt": "大学の部屋で、ギターとドラムとマイクを持ち寄った三人が初めて演奏を合わせるイラスト。",
    "caption": "仲間を集めて新しくバンドを作ることを form a band「バンドを組む」といいます。"
  },
  "at-sunrise": {
    "src": "images/vocabulary/new/at-sunrise.svg",
    "alt": "「at sunrise」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「at sunrise」＝日の出に。鳥は日の出にさえずる。"
  },
  "look-at-the-clock": {
    "src": "images/vocabulary/new/look-at-the-clock.svg",
    "alt": "「look at the clock」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look at the clock」＝時計を見る。彼女は時計を見て息をのんだ。"
  },
  "orange-juice": {
    "src": "images/vocabulary/new/orange-juice.svg",
    "alt": "「orange juice」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「orange juice」＝オレンジジュース。彼女は朝食にオレンジジュースを飲みます。"
  },
  "hidden-costs": {
    "src": "images/vocabulary/new/hidden-costs.svg",
    "alt": "表の料金札をめくった陰に、別の費用を表す小さな明細とコインが隠れているイラスト。",
    "caption": "最初に見えた金額からは分かりにくい追加の費用が hidden costs「隠れた費用」です。"
  },
  "fill-up-the-tank": {
    "src": "images/vocabulary/new/fill-up-the-tank.svg",
    "alt": "給油機のノズルを車に差し込み、燃料計の針が満タンの位置まで上がるイラスト。",
    "caption": "車の燃料タンクを燃料でいっぱいにすることが fill up the tank「ガソリンを満タンにする」です。"
  },
  "share-a-flat": {
    "src": "images/vocabulary/new/share-a-flat.svg",
    "alt": "「share a flat」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「share a flat」＝アパートを共同で借りる。私は兄とアパートを共同で借りています。"
  },
  "work-under-pressure": {
    "src": "images/vocabulary/new/work-under-pressure.svg",
    "alt": "「work under pressure」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work under pressure」＝プレッシャーの中で働く。彼女はプレッシャーの中でもよく働く。"
  },
  "feel-happy": {
    "src": "images/vocabulary/new/feel-happy.svg",
    "alt": "「feel happy」を表すシーン。笑顔で両手を上げ、ハートと太陽に包まれている人。",
    "caption": "「feel happy」＝幸せを感じる。歌うと幸せを感じます。"
  },
  "lets-do-it": {
    "src": "images/vocabulary/new/lets-do-it.svg",
    "alt": "日曜に飛ばすたこを机に広げ、二人がこぶしを合わせて一緒にやろうと決めるイラスト。",
    "caption": "提案を受けて一緒に始めようと強く賛成する言い方が let's do it「やろう」です。"
  },
  "join-a-band": {
    "src": "images/vocabulary/new/join-a-band.svg",
    "alt": "すでに演奏している三人のバンドに、ギターを抱えた新しいメンバーが迎え入れられるイラスト。",
    "caption": "活動しているバンドの一員になることが join a band「バンドに加入する」です。"
  },
  "at-sunset": {
    "src": "images/vocabulary/new/at-sunset.svg",
    "alt": "「at sunset」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「at sunset」＝日没に。私たちは日没に浜辺に着いた。"
  },
  "check-the-time": {
    "src": "images/vocabulary/new/check-the-time.svg",
    "alt": "「check the time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「check the time」＝時間を確認する。時間を確認させて。"
  },
  "squeeze-an-orange": {
    "src": "images/vocabulary/new/squeeze-an-orange.svg",
    "alt": "半分に切ったオレンジを手で搾り、果汁が下の容器に流れ落ちるイラスト。",
    "caption": "オレンジを押して果汁を取り出すことが squeeze an orange「オレンジを搾る」です。"
  },
  "small-change": {
    "src": "images/vocabulary/new/small-change.svg",
    "alt": "レジのトレーに、大きな紙幣と区別して何枚かの硬貨を置く手のイラスト。",
    "caption": "少額の硬貨を指して small change「小銭」といいます。"
  },
  "run-out-of-petrol": {
    "src": "images/vocabulary/new/run-out-of-petrol.svg",
    "alt": "「run out of petrol」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「run out of petrol」＝ガソリンがなくなる。車はガソリンがなくなりました。"
  },
  "live-on-the-second-floor": {
    "src": "images/vocabulary/new/live-on-the-second-floor.svg",
    "alt": "「live on the second floor」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「live on the second floor」＝二階に住む。彼らは二階に住んでいます。"
  },
  "deal-with-customers": {
    "src": "images/vocabulary/new/deal-with-customers.svg",
    "alt": "「deal with customers」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「deal with customers」＝顧客に対応する。彼は一日中顧客に対応する。"
  },
  "be-happy-about": {
    "src": "images/vocabulary/new/be-happy-about.svg",
    "alt": "「be happy about」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「be happy about」＝〜を喜んでいる。彼女はその知らせを喜んでいます。"
  },
  "i-cant-wait": {
    "src": "images/vocabulary/new/i-cant-wait.svg",
    "alt": "「i can't wait」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「i can't wait」＝待ちきれない。あなたに会うのが待ちきれない。"
  },
  "play-in-a-band": {
    "src": "images/vocabulary/new/play-in-a-band.svg",
    "alt": "「play in a band」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play in a band」＝バンドで演奏する。彼女は週末にバンドで演奏します。"
  },
  "at-dawn": {
    "src": "images/vocabulary/new/at-dawn.svg",
    "alt": "「at dawn」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「at dawn」＝夜明けに。農家は夜明けに家を出る。"
  },
  "grab-a-coffee": {
    "src": "images/vocabulary/new/grab-a-coffee.svg",
    "alt": "「grab a coffee」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「grab a coffee」＝コーヒーを買う。私は途中でコーヒーを買った。"
  },
  "pour-a-drink": {
    "src": "images/vocabulary/new/pour-a-drink.svg",
    "alt": "「pour a drink」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「pour a drink」＝飲み物を注ぐ。お客さんに飲み物を注いでください。"
  },
  "exact-change": {
    "src": "images/vocabulary/new/exact-change.svg",
    "alt": "「exact change」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「exact change」＝ちょうどのお金。ちょうどのお金を用意してください。"
  },
  "run-out-of-gas": {
    "src": "images/vocabulary/new/run-out-of-gas.svg",
    "alt": "「run out of gas」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「run out of gas」＝ガス欠になる。私たちはもう少しでガス欠になるところでした。"
  },
  "live-in-the-suburbs": {
    "src": "images/vocabulary/new/live-in-the-suburbs.svg",
    "alt": "「live in the suburbs」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「live in the suburbs」＝郊外に住む。私たちは東京の郊外に住んでいます。"
  },
  "serve-customers": {
    "src": "images/vocabulary/new/serve-customers.svg",
    "alt": "「serve customers」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「serve customers」＝客に応対する。店員は笑顔で客に応対する。"
  },
  "be-glad-to": {
    "src": "images/vocabulary/new/be-glad-to.svg",
    "alt": "「be glad to」を表すシーン。笑顔で両手を上げ、ハートと太陽に包まれている人。",
    "caption": "「be glad to」＝〜してうれしい。会えてうれしいです。"
  },
  "looking-forward-to-it": {
    "src": "images/vocabulary/new/looking-forward-to-it.svg",
    "alt": "「looking forward to it」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「looking forward to it」＝楽しみにしています。誘ってくれてありがとう、楽しみにしています。"
  },
  "go-to-a-concert": {
    "src": "images/vocabulary/new/go-to-a-concert.svg",
    "alt": "「go to a concert」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to a concert」＝コンサートに行く。昨夜コンサートに行きました。"
  },
  "at-dusk": {
    "src": "images/vocabulary/new/at-dusk.svg",
    "alt": "日が地平線にかかる公園で、街灯がともり、門を閉める人がいるイラスト。",
    "caption": "日没のころ、外が暗くなり始める時間に使う at dusk は「夕暮れに」です。"
  },
  "stop-by-the-store": {
    "src": "images/vocabulary/new/stop-by-the-store.svg",
    "alt": "「stop by the store」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「stop by the store」＝店に立ち寄る。私は今朝店に立ち寄った。"
  },
  "ice-cold-water": {
    "src": "images/vocabulary/new/ice-cold-water.svg",
    "alt": "「ice-cold water」を表すシーン。雪の中で腕をさすり、震えている人。",
    "caption": "「ice-cold water」＝氷のように冷たい水。彼らは氷のように冷たい水を出しました。"
  },
  "loose-change": {
    "src": "images/vocabulary/new/loose-change.svg",
    "alt": "ズボンのポケットから落ちた硬貨が、ソファの座面のすき間に散らばっているイラスト。",
    "caption": "財布や小銭入れにまとまっていない硬貨を loose change「小銭」と呼びます。"
  },
  "park-the-car": {
    "src": "images/vocabulary/new/park-the-car.svg",
    "alt": "「park the car」を表すシーン。車に乗って運転している人。",
    "caption": "「park the car」＝車を駐車する。ここに車を駐車できますか。"
  },
  "live-downtown": {
    "src": "images/vocabulary/new/live-downtown.svg",
    "alt": "「live downtown」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「live downtown」＝中心街に住む。彼女は中心街に住みたがっています。"
  },
  "meet-a-client": {
    "src": "images/vocabulary/new/meet-a-client.svg",
    "alt": "「meet a client」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「meet a client」＝顧客と会う。今朝顧客と会った。"
  },
  "feel-good": {
    "src": "images/vocabulary/new/feel-good.svg",
    "alt": "「feel good」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「feel good」＝気分が良い。今朝は気分が良いです。"
  },
  "see-you-there": {
    "src": "images/vocabulary/new/see-you-there.svg",
    "alt": "地図の待ち合わせ場所をスマートフォンで示しながら、二人が会う時刻を確かめるイラスト。",
    "caption": "場所を決めた相手に「そこで会おう」と伝える言い方が see you there です。"
  },
  "live-music": {
    "src": "images/vocabulary/new/live-music.svg",
    "alt": "「live music」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「live music」＝生演奏。そのバーは金曜日に生演奏があります。"
  },
  "in-the-daytime": {
    "src": "images/vocabulary/new/in-the-daytime.svg",
    "alt": "「in the daytime」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「in the daytime」＝昼間に。博物館は昼間は静かだ。"
  },
  "run-an-errand": {
    "src": "images/vocabulary/new/run-an-errand.svg",
    "alt": "「run an errand」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「run an errand」＝用事を済ませる。彼女は昼前に用事を済ませた。"
  },
  "add-some-ice": {
    "src": "images/vocabulary/new/add-some-ice.svg",
    "alt": "トングでつまんだ氷がレモネードの入ったグラスに落ちるイラスト。",
    "caption": "飲み物などに氷を足すことが add some ice「氷を少し加える」です。"
  },
  "in-cash": {
    "src": "images/vocabulary/new/in-cash.svg",
    "alt": "「in cash」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「in cash」＝現金で。彼らは現金払いしか受け付けません。"
  },
  "car-park": {
    "src": "images/vocabulary/new/car-park.svg",
    "alt": "「car park」を表すシーン。車に乗って運転している人。",
    "caption": "「car park」＝駐車場。今日は駐車場が満車です。"
  },
  "next-door-to": {
    "src": "images/vocabulary/new/next-door-to.svg",
    "alt": "二軒の家の玄関がすぐ隣に並び、それぞれの家から出た人が垣根越しに挨拶するイラスト。",
    "caption": "建物などのすぐ隣を指すとき、next door to は「〜の隣に」という意味です。"
  },
  "make-an-appointment": {
    "src": "images/vocabulary/new/make-an-appointment.svg",
    "alt": "「make an appointment」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「make an appointment」＝予約を取る。火曜日の予約を取った。"
  },
  "in-a-good-mood": {
    "src": "images/vocabulary/new/in-a-good-mood.svg",
    "alt": "「in a good mood」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「in a good mood」＝機嫌が良い。父は今日機嫌が良いです。"
  },
  "you-can-count-on-me": {
    "src": "images/vocabulary/new/you-can-count-on-me.svg",
    "alt": "片付けを相談している相手に胸を指して応じ、掃除道具を引き受ける人のイラスト。",
    "caption": "相手に自分を頼っていいと伝える表現が you can count on me「私に任せて」です。"
  },
  "music-festival": {
    "src": "images/vocabulary/new/music-festival.svg",
    "alt": "「music festival」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「music festival」＝音楽フェス。彼らは音楽フェスで出会いました。"
  },
  "during-the-day": {
    "src": "images/vocabulary/new/during-the-day.svg",
    "alt": "「during the day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「during the day」＝日中に。日中は暑くなる。"
  },
  "do-the-shopping": {
    "src": "images/vocabulary/new/do-the-shopping.svg",
    "alt": "「do the shopping」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「do the shopping」＝買い物をする。私は土曜日に買い物をする。"
  },
  "a-cold-drink": {
    "src": "images/vocabulary/new/a-cold-drink.svg",
    "alt": "「a cold drink」を表すシーン。雪の中で腕をさすり、震えている人。",
    "caption": "「a cold drink」＝冷たい飲み物。今冷たい飲み物が必要です。"
  },
  "by-instalments": {
    "src": "images/vocabulary/new/by-instalments.svg",
    "alt": "商品代を一度に払う代わりに、三つのカレンダーに同じ枚数ずつ硬貨を分けるイラスト。",
    "caption": "代金を複数回に分けて支払うときの by instalments は「分割払いで」です。"
  },
  "parking-lot": {
    "src": "images/vocabulary/new/parking-lot.svg",
    "alt": "「parking lot」を表すシーン。車に乗って運転している人。",
    "caption": "「parking lot」＝駐車場。ホテルの裏に駐車場があります。"
  },
  "on-the-ground-floor": {
    "src": "images/vocabulary/new/on-the-ground-floor.svg",
    "alt": "三階建ての建物の一番下の部屋が色で示され、歩道から階段なしで玄関に入れるイラスト。",
    "caption": "建物で地面と同じ高さの階を指す on the ground floor は「一階に」という意味です。"
  },
  "keep-an-appointment": {
    "src": "images/vocabulary/new/keep-an-appointment.svg",
    "alt": "「keep an appointment」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「keep an appointment」＝約束を守る。明日の約束は守ってください。"
  },
  "in-a-bad-mood": {
    "src": "images/vocabulary/new/in-a-bad-mood.svg",
    "alt": "居間で一人が腕を組んで顔をしかめ、隣の人が心配そうに様子を見るイラスト。",
    "caption": "いらいらしたり何をしても気が乗らなかったりする状態を in a bad mood「機嫌が悪い」といいます。"
  },
  "im-all-for-it": {
    "src": "images/vocabulary/new/im-all-for-it.svg",
    "alt": "「i'm all for it」を表すシーン。二人がうなずき、チェックで同意を示している場面。",
    "caption": "「i'm all for it」＝大賛成です。あなたがいいなら大賛成です。"
  },
  "sing-along": {
    "src": "images/vocabulary/new/sing-along.svg",
    "alt": "「sing along」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「sing along」＝一緒に歌う。みんなその歌を一緒に歌いました。"
  },
  "during-the-night": {
    "src": "images/vocabulary/new/during-the-night.svg",
    "alt": "「during the night」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「during the night」＝夜の間に。夜の間に雨が降った。"
  },
  "go-grocery-shopping": {
    "src": "images/vocabulary/new/go-grocery-shopping.svg",
    "alt": "「go grocery shopping」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「go grocery shopping」＝食料品の買い物に行く。私たちは毎週日曜に食料品の買い物に行く。"
  },
  "a-soft-drink": {
    "src": "images/vocabulary/new/a-soft-drink.svg",
    "alt": "「a soft drink」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「a soft drink」＝清涼飲料。そのメニューには清涼飲料が一つ含まれます。"
  },
  "on-credit": {
    "src": "images/vocabulary/new/on-credit.svg",
    "alt": "「on credit」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「on credit」＝掛けで、クレジットで。彼はソファをクレジットで買いました。"
  },
  "parking-space": {
    "src": "images/vocabulary/new/parking-space.svg",
    "alt": "「parking space」を表すシーン。車に乗って運転している人。",
    "caption": "「parking space」＝駐車スペース。近くに駐車スペースを見つけました。"
  },
  "a-two-bedroom-apartment": {
    "src": "images/vocabulary/new/a-two-bedroom-apartment.svg",
    "alt": "「a two-bedroom apartment」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「a two-bedroom apartment」＝二LDKのアパート。彼らは二LDKのアパートを買いました。"
  },
  "cancel-an-appointment": {
    "src": "images/vocabulary/new/cancel-an-appointment.svg",
    "alt": "「cancel an appointment」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「cancel an appointment」＝予約をキャンセルする。彼女は今朝予約をキャンセルした。"
  },
  "cheer-someone-up": {
    "src": "images/vocabulary/new/cheer-someone-up.svg",
    "alt": "「cheer someone up」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「cheer someone up」＝誰かを元気づける。彼女を元気づけようとしました。"
  },
  "thats-a-great-plan": {
    "src": "images/vocabulary/new/thats-a-great-plan.svg",
    "alt": "川辺のピクニックに行く計画を地図に描いた人に、相手が笑顔で親指を立てるイラスト。",
    "caption": "計画の内容を気に入ったときに使う that's a great plan は「いい計画ですね」です。"
  },
  "in-tune": {
    "src": "images/vocabulary/new/in-tune.svg",
    "alt": "三人の合唱団員が楽譜を持って声を出し、同じ高さに並ぶ音符の横にチェックマークがあるイラスト。",
    "caption": "歌や演奏の音の高さが合っている状態は in tune「音程が合って」と表せます。"
  },
  "all-night-long": {
    "src": "images/vocabulary/new/all-night-long.svg",
    "alt": "月が出た夜から空が明るくなる朝まで、抱かれた赤ちゃんが泣き続ける様子を並べたイラスト。",
    "caption": "夜の間、朝まで続くことを表す all night long は「一晩中」です。"
  },
  "clock-in": {
    "src": "images/vocabulary/new/clock-in.svg",
    "alt": "「clock in」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「clock in」＝出勤打刻をする。彼は9時ちょうどに出勤打刻をした。"
  },
  "book-a-table": {
    "src": "images/vocabulary/new/book-a-table.svg",
    "alt": "レストランの四人掛けのテーブルを、電話を受けた店員が予約済みとして記録するイラスト。",
    "caption": "レストランの席を前もって取っておくことが book a table「席を予約する」です。"
  },
  "no-interest": {
    "src": "images/vocabulary/new/no-interest.svg",
    "alt": "分割払いの予定表のそばで、元の代金に加わる利息の硬貨に斜線が引かれたイラスト。",
    "caption": "元の代金や借りた金額に利息が加わらないことを no interest「無利息」といいます。"
  },
  "traffic-jam": {
    "src": "images/vocabulary/new/traffic-jam.svg",
    "alt": "信号が青に変わっても、道路の三車線を埋めた車がブレーキランプを点けて止まり、詰まった列が奥まで続くイラスト。",
    "caption": "道路で車が詰まってほとんど進まない状態を traffic jam「渋滞」といいます。"
  },
  "the-living-room": {
    "src": "images/vocabulary/new/the-living-room.svg",
    "alt": "「the living room」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「the living room」＝居間。私たちは居間でテレビを見ます。"
  },
  "send-an-email": {
    "src": "images/vocabulary/new/send-an-email.svg",
    "alt": "「send an email」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「send an email」＝メールを送る。彼にメールを送った。"
  },
  "put-on-a-happy-face": {
    "src": "images/vocabulary/new/put-on-a-happy-face.svg",
    "alt": "「put on a happy face」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「put on a happy face」＝明るい表情をする。彼女は子どもたちに明るい顔を見せました。"
  },
  "i-was-hoping-youd-ask": {
    "src": "images/vocabulary/new/i-was-hoping-youd-ask.svg",
    "alt": "コンサートに行きたいとひそかに思っていた人が、相手から二枚のチケットを差し出されて喜ぶイラスト。",
    "caption": "誘われる前から声をかけてほしかったと伝える i was hoping you'd ask は「誘ってほしいと思ってた」です。"
  },
  "out-of-tune": {
    "src": "images/vocabulary/new/out-of-tune.svg",
    "alt": "ギターの弦をつま弾くそばで、チューナーの針が中央の目印から赤い方へ外れているイラスト。",
    "caption": "楽器や歌の音の高さが合っていない状態は out of tune「音程が外れて」と表せます。"
  },
  "all-week-long": {
    "src": "images/vocabulary/new/all-week-long.svg",
    "alt": "「all week long」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「all week long」＝一週間ずっと。彼女は一週間ずっと勉強した。"
  },
  "clock-out": {
    "src": "images/vocabulary/new/clock-out.svg",
    "alt": "「clock out」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「clock out」＝退勤打刻をする。彼女は6時に退勤打刻をした。"
  },
  "make-a-reservation": {
    "src": "images/vocabulary/new/make-a-reservation.svg",
    "alt": "カレンダーと七時を指す時計を見ながら、店員が電話で受けた予約を台帳に書き込むイラスト。",
    "caption": "時間を指定して前もって利用の約束をすることが make a reservation「予約をする」です。"
  },
  "money-order": {
    "src": "images/vocabulary/new/money-order.svg",
    "alt": "「money order」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「money order」＝郵便為替。郵便為替で払いました。"
  },
  "heavy-traffic": {
    "src": "images/vocabulary/new/heavy-traffic.svg",
    "alt": "朝日が出る街で、いくつもの車線を途切れずに車が流れていくイラスト。",
    "caption": "道路を行き交う車の量が多いことが heavy traffic「交通量の多さ」です。"
  },
  "move-the-sofa": {
    "src": "images/vocabulary/new/move-the-sofa.svg",
    "alt": "「move the sofa」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「move the sofa」＝ソファを動かす。ソファをあそこに動かしましょう。"
  },
  "check-your-email": {
    "src": "images/vocabulary/new/check-your-email.svg",
    "alt": "「check your email」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「check your email」＝メールを確認する。私は毎朝メールを確認する。"
  },
  "be-over-the-moon": {
    "src": "images/vocabulary/new/be-over-the-moon.svg",
    "alt": "「be over the moon」を表すシーン。笑顔で両手を上げ、ハートと太陽に包まれている人。",
    "caption": "「be over the moon」＝とても幸せである。彼は勝利に大喜びでした。"
  },
  "id-be-glad-to-join": {
    "src": "images/vocabulary/new/id-be-glad-to-join.svg",
    "alt": "「i'd be glad to join」を表すシーン。笑顔で両手を上げ、ハートと太陽に包まれている人。",
    "caption": "「i'd be glad to join」＝喜んで参加します。喜んであなたのグループに参加します。"
  },
  "hit-song": {
    "src": "images/vocabulary/new/hit-song.svg",
    "alt": "「hit song」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「hit song」＝大ヒット曲。その歌は大ヒット曲になりました。"
  },
  "day-after-day": {
    "src": "images/vocabulary/new/day-after-day.svg",
    "alt": "「day after day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「day after day」＝来る日も来る日も。雨が来る日も来る日も続いた。"
  },
  "start-work": {
    "src": "images/vocabulary/new/start-work.svg",
    "alt": "「start work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「start work」＝仕事を始める。私は9時に仕事を始める。"
  },
  "reserve-a-table": {
    "src": "images/vocabulary/new/reserve-a-table.svg",
    "alt": "電話で予約日時を選び、窓際のテーブルが確保されるイラスト。",
    "caption": "窓際の席を前もって押さえるように、reserve a table は「テーブルを予約する、席を確保する」です。"
  },
  "bank-transfer": {
    "src": "images/vocabulary/new/bank-transfer.svg",
    "alt": "「bank transfer」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「bank transfer」＝銀行振込。銀行振込をご利用ください。"
  },
  "get-stuck-in-traffic": {
    "src": "images/vocabulary/new/get-stuck-in-traffic.svg",
    "alt": "運転席の向こうに車の列が詰まり、時計の針だけが進んでいくイラスト。",
    "caption": "車列に囲まれて長く前へ進めないとき、get stuck in traffic は「渋滞で動けなくなる」です。"
  },
  "rearrange-the-furniture": {
    "src": "images/vocabulary/new/rearrange-the-furniture.svg",
    "alt": "「rearrange the furniture」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「rearrange the furniture」＝家具の配置を変える。私たちは先週家具の配置を変えました。"
  },
  "answer-the-phone": {
    "src": "images/vocabulary/new/answer-the-phone.svg",
    "alt": "「answer the phone」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「answer the phone」＝電話に出る。電話に出てもらえますか。"
  },
  "on-cloud-nine": {
    "src": "images/vocabulary/new/on-cloud-nine.svg",
    "alt": "うれしい知らせのそばで、雲の上へ飛び上がるほど喜ぶ人のイラスト。",
    "caption": "うれしくて天にも昇る気持ちになるほど、「有頂天で」を表すのが on cloud nine です。"
  },
  "that-suits-me-fine": {
    "src": "images/vocabulary/new/that-suits-me-fine.svg",
    "alt": "土曜の朝を示すカレンダーと時計を見て、片方が親指を立てて了承するイラスト。",
    "caption": "提案された時間で都合がよいとき、that suits me fine で「それで構いません」と伝えられます。"
  },
  "number-one-hit": {
    "src": "images/vocabulary/new/number-one-hit.svg",
    "alt": "「number one hit」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「number one hit」＝ナンバーワンヒット。そのバンドはナンバーワンヒットを出しました。"
  },
  "from-morning-till-night": {
    "src": "images/vocabulary/new/from-morning-till-night.svg",
    "alt": "「from morning till night」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「from morning till night」＝朝から晩まで。彼は朝から晩まで働く。"
  },
  "check-ones-email": {
    "src": "images/vocabulary/new/check-ones-email.svg",
    "alt": "「check one's email」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「check one's email」＝メールを確認する。彼はまず最初にメールを確認する。"
  },
  "a-table-for-two": {
    "src": "images/vocabulary/new/a-table-for-two.svg",
    "alt": "「a table for two」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「a table for two」＝二人用の席。二人用の席はありますか。"
  },
  "direct-debit": {
    "src": "images/vocabulary/new/direct-debit.svg",
    "alt": "「direct debit」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「direct debit」＝口座振替。家賃は口座振替で払っています。"
  },
  "traffic-lights": {
    "src": "images/vocabulary/new/traffic-lights.svg",
    "alt": "交差点の横断歩道の上に、赤・黄・緑のランプが並ぶ信号機のイラスト。",
    "caption": "交差点で車や歩行者の通行を指示する「信号機」を traffic lights といいます。"
  },
  "put-up-a-shelf": {
    "src": "images/vocabulary/new/put-up-a-shelf.svg",
    "alt": "「put up a shelf」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put up a shelf」＝棚を取り付ける。彼は台所に棚を取り付けました。"
  },
  "call-back-later": {
    "src": "images/vocabulary/new/call-back-later.svg",
    "alt": "「call back later」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「call back later」＝後で電話をかけ直す。今日の後で電話をかけ直します。"
  },
  "jump-for-joy": {
    "src": "images/vocabulary/new/jump-for-joy.svg",
    "alt": "「jump for joy」を表すシーン。笑顔で両手を上げ、ハートと太陽に包まれている人。",
    "caption": "「jump for joy」＝飛び上がって喜ぶ。子どもたちは飛び上がって喜びました。"
  },
  "let-me-check-my-schedule": {
    "src": "images/vocabulary/new/let-me-check-my-schedule.svg",
    "alt": "片手で少し待つよう合図しながら、スマホのカレンダーを確かめる二人のイラスト。",
    "caption": "返事の前に自分の空き時間を見たいとき、let me check my schedule は「予定を確認させて」です。"
  },
  "release-an-album": {
    "src": "images/vocabulary/new/release-an-album.svg",
    "alt": "レコードジャケットの図柄が、再生ボタンの付いた配信画面にも並ぶイラスト。",
    "caption": "新作をレコードや配信で聴けるようにすることが、release an album「アルバムをリリースする」です。"
  },
  "in-a-minute": {
    "src": "images/vocabulary/new/in-a-minute.svg",
    "alt": "ドアを少し開けて合図する人と、針がわずかに進んだストップウォッチのイラスト。",
    "caption": "わずかな時間で戻ると伝えるような in a minute は「すぐに」です。"
  },
  "read-the-news": {
    "src": "images/vocabulary/new/read-the-news.svg",
    "alt": "朝食のカップとパンをそばに置いて、新聞の紙面に目を通す人のイラスト。",
    "caption": "朝食をとりながら新聞などで報道に目を通すことが、read the news「ニュースを読む」です。"
  },
  "under-the-name-of": {
    "src": "images/vocabulary/new/under-the-name-of.svg",
    "alt": "受付で利用者が名乗り、係員が予約一覧から印の一致する一行を指すイラスト。",
    "caption": "予約が田中さんなど特定の人にひも付いているとき、under the name of は「〜の名前で」です。"
  },
  "bargain-hunter": {
    "src": "images/vocabulary/new/bargain-hunter.svg",
    "alt": "「bargain hunter」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「bargain hunter」＝掘り出し物上手。彼女は本当の掘り出し物上手です。"
  },
  "run-a-red-light": {
    "src": "images/vocabulary/new/run-a-red-light.svg",
    "alt": "「run a red light」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「run a red light」＝信号無視をする。彼は信号無視をして衝突しました。"
  },
  "hang-a-picture": {
    "src": "images/vocabulary/new/hang-a-picture.svg",
    "alt": "「hang a picture」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「hang a picture」＝絵を掛ける。彼女は壁に絵を掛けました。"
  },
  "leave-a-message": {
    "src": "images/vocabulary/new/leave-a-message.svg",
    "alt": "「leave a message」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「leave a message」＝伝言を残す。発信音の後に伝言を残してください。"
  },
  "smile-at-someone": {
    "src": "images/vocabulary/new/smile-at-someone.svg",
    "alt": "「smile at someone」を表すシーン。笑顔で両手を上げ、ハートと太陽に包まれている人。",
    "caption": "「smile at someone」＝誰かにほほえむ。彼女は赤ちゃんにほほえみました。"
  },
  "ill-be-there": {
    "src": "images/vocabulary/new/ill-be-there.svg",
    "alt": "到着時刻を知らせるように合図して、約束の店へ向かう人のイラスト。",
    "caption": "約束の場所へ向かうと伝えるとき、i'll be there は「行きます、そこに着きます」です。"
  },
  "go-on-tour": {
    "src": "images/vocabulary/new/go-on-tour.svg",
    "alt": "「go on tour」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「go on tour」＝ツアーに出る。そのバンドは毎年ツアーに出ます。"
  },
  "in-a-moment": {
    "src": "images/vocabulary/new/in-a-moment.svg",
    "alt": "まもなく食卓に出す温かい料理のふたに手をかけ、そばの時計に短い時間が示されるイラスト。",
    "caption": "夕食の支度があと少しで終わるようなとき、in a moment は「すぐに、間もなく」です。"
  },
  "make-a-to-do-list": {
    "src": "images/vocabulary/new/make-a-to-do-list.svg",
    "alt": "「make a to-do list」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「make a to-do list」＝やることリストを作る。彼女は毎朝やることリストを作る。"
  },
  "a-dinner-reservation": {
    "src": "images/vocabulary/new/a-dinner-reservation.svg",
    "alt": "「a dinner reservation」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a dinner reservation」＝ディナーの予約。私は八時にディナーの予約があります。"
  },
  "grab-a-bargain": {
    "src": "images/vocabulary/new/grab-a-bargain.svg",
    "alt": "「grab a bargain」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「grab a bargain」＝掘り出し物を手に入れる。市場で掘り出し物を手に入れました。"
  },
  "speed-limit": {
    "src": "images/vocabulary/new/speed-limit.svg",
    "alt": "道路脇の標識と、上限を赤い目盛りで示した拡大図のイラスト。",
    "caption": "道路で出してよい速度の上限が、speed limit「制限速度」です。"
  },
  "paint-the-walls": {
    "src": "images/vocabulary/new/paint-the-walls.svg",
    "alt": "「paint the walls」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「paint the walls」＝壁を塗る。私たちは壁を白く塗りました。"
  },
  "take-a-message": {
    "src": "images/vocabulary/new/take-a-message.svg",
    "alt": "「take a message」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「take a message」＝伝言を承る。彼女への伝言を承りましょうか。"
  },
  "laugh-out-loud": {
    "src": "images/vocabulary/new/laugh-out-loud.svg",
    "alt": "「laugh out loud」を表すシーン。笑顔で両手を上げ、ハートと太陽に包まれている人。",
    "caption": "「laugh out loud」＝声を出して笑う。彼の冗談に声を出して笑いました。"
  },
  "no-problem-at-all": {
    "src": "images/vocabulary/new/no-problem-at-all.svg",
    "alt": "予定を別の日へ移す案を示され、カレンダーを指して笑顔で了承する人のイラスト。",
    "caption": "予定の変更を気にしなくてよいと伝える no problem at all は「まったく問題ないです」です。"
  },
  "music-lover": {
    "src": "images/vocabulary/new/music-lover.svg",
    "alt": "「music lover」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「music lover」＝音楽好き。姉は音楽好きです。"
  },
  "in-a-while": {
    "src": "images/vocabulary/new/in-a-while.svg",
    "alt": "バス停で待つ人の前へバスが近づき、二つの時計が間の時間を示すイラスト。",
    "caption": "少し時間がたってからバスが来るようなとき、in a while は「しばらくして」です。"
  },
  "plan-the-day": {
    "src": "images/vocabulary/new/plan-the-day.svg",
    "alt": "「plan the day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「plan the day」＝1日の計画を立てる。コーヒーを飲みながら1日の計画を立てよう。"
  },
  "fully-booked": {
    "src": "images/vocabulary/new/fully-booked.svg",
    "alt": "レストランのテーブル一覧で全席に予約済みの印が付き、空席がないイラスト。",
    "caption": "すべての席がすでに予約で埋まっている状態が、fully booked「予約で満席の」です。"
  },
  "make-a-deal": {
    "src": "images/vocabulary/new/make-a-deal.svg",
    "alt": "中古の自転車と代金を確認し、売り手と買い手が握手するイラスト。",
    "caption": "売るものや値段について合意するように、make a deal は「取引する、取り決めをする」です。"
  },
  "driving-licence": {
    "src": "images/vocabulary/new/driving-licence.svg",
    "alt": "「driving licence」を表すシーン。車に乗って運転している人。",
    "caption": "「driving licence」＝運転免許証。運転免許証を見せてもらえますか。"
  },
  "change-the-light-bulb": {
    "src": "images/vocabulary/new/change-the-light-bulb.svg",
    "alt": "切れた電球のそばで、新しい電球を照明のソケットに回し入れる手のイラスト。",
    "caption": "古い電球を外して新しい電球を取り付けることが、change the light bulb「電球を替える」です。"
  },
  "hold-on-a-moment": {
    "src": "images/vocabulary/new/hold-on-a-moment.svg",
    "alt": "「hold on a moment」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「hold on a moment」＝少し待つ。少々お待ちください。"
  },
  "have-fun": {
    "src": "images/vocabulary/new/have-fun.svg",
    "alt": "「have fun」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「have fun」＝楽しむ。海辺で楽しみました。"
  },
  "that-would-be-lovely": {
    "src": "images/vocabulary/new/that-would-be-lovely.svg",
    "alt": "お茶に誘われた人が微笑み、胸に手を添えて喜ぶイラスト。",
    "caption": "うれしい申し出を丁寧に受けるとき、that would be lovely で「それは素敵ですね」と伝えます。"
  },
  "classical-music": {
    "src": "images/vocabulary/new/classical-music.svg",
    "alt": "「classical music」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「classical music」＝クラシック音楽。彼はクラシック音楽を楽しみます。"
  },
  "in-a-few-days": {
    "src": "images/vocabulary/new/in-a-few-days.svg",
    "alt": "「in a few days」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「in a few days」＝数日後に。結果は数日後に届く。"
  },
  "take-a-short-break": {
    "src": "images/vocabulary/new/take-a-short-break.svg",
    "alt": "「take a short break」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「take a short break」＝短い休憩をとる。彼は正午に短い休憩をとった。"
  },
  "walk-in": {
    "src": "images/vocabulary/new/walk-in.svg",
    "alt": "「walk in」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「walk in」＝予約なしで入店する。私たちは予約なしで入店することにしました。"
  },
  "close-a-deal": {
    "src": "images/vocabulary/new/close-a-deal.svg",
    "alt": "二人が条件をまとめ、署名がそろった契約書を中央に置くイラスト。",
    "caption": "交渉を終えて最終的に合意することが、close a deal「契約をまとめる」です。"
  },
  "change-a-tyre": {
    "src": "images/vocabulary/new/change-a-tyre.svg",
    "alt": "「change a tyre」を表すシーン。車に乗って運転している人。",
    "caption": "「change a tyre」＝タイヤを交換する。彼は道端でタイヤを交換しました。"
  },
  "fix-the-leak": {
    "src": "images/vocabulary/new/fix-the-leak.svg",
    "alt": "「fix the leak」を表すシーン。工具を使って修理している人。",
    "caption": "「fix the leak」＝漏れを直す。配管工は漏れを素早く直しました。"
  },
  "get-back-to-someone": {
    "src": "images/vocabulary/new/get-back-to-someone.svg",
    "alt": "「get back to someone」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「get back to someone」＝後で連絡する。明日あなたに連絡します。"
  },
  "enjoy-yourself": {
    "src": "images/vocabulary/new/enjoy-yourself.svg",
    "alt": "「enjoy yourself」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「enjoy yourself」＝楽しむ。パーティーを楽しんでくださいね。"
  },
  "im-afraid-i-cant": {
    "src": "images/vocabulary/new/im-afraid-i-cant.svg",
    "alt": "夜の誘いを受けた人が、困った表情と手の合図で行けないことを示すイラスト。",
    "caption": "今夜は参加できないなど、相手の期待に添えないことを丁寧に伝える i'm afraid i can't は「残念ながらできません」です。"
  },
  "pop-music": {
    "src": "images/vocabulary/new/pop-music.svg",
    "alt": "「pop music」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「pop music」＝ポップス。彼女はポップスが好きです。"
  },
  "in-the-near-future": {
    "src": "images/vocabulary/new/in-the-near-future.svg",
    "alt": "「in the near future」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「in the near future」＝近い将来に。近い将来引っ越す予定だ。"
  },
  "have-a-snack": {
    "src": "images/vocabulary/new/have-a-snack.svg",
    "alt": "午後の時計のそばで、果物やクッキーを少し口にする人のイラスト。",
    "caption": "食事の間にクッキーや果物などを少し食べることが、have a snack「軽食をとる」です。"
  },
  "a-waiting-list": {
    "src": "images/vocabulary/new/a-waiting-list.svg",
    "alt": "満席の店で、空きが出るのを待つ客が一覧の末尾に追加されるイラスト。",
    "caption": "席が空いたら順番に案内してもらうための名簿が、a waiting list「キャンセル待ちリスト」です。"
  },
  "best-before-date": {
    "src": "images/vocabulary/new/best-before-date.svg",
    "alt": "「best before date」を表すシーン。トロフィーを掲げ、紙吹雪の中で喜ぶ人。",
    "caption": "「best before date」＝賞味期限。賞味期限を確認してください。"
  },
  "give-way": {
    "src": "images/vocabulary/new/give-way.svg",
    "alt": "車が手前の停止線で止まり、自転車が先に横切るイラスト。",
    "caption": "他の車や自転車を先に通すときの give way は「道を譲る」です。"
  },
  "call-a-plumber": {
    "src": "images/vocabulary/new/call-a-plumber.svg",
    "alt": "「call a plumber」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「call a plumber」＝配管工を呼ぶ。私たちは配管工を呼ばなければなりませんでした。"
  },
  "follow-up-on-something": {
    "src": "images/vocabulary/new/follow-up-on-something.svg",
    "alt": "「follow up on something」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「follow up on something」＝進捗を確認する。私たちはその依頼の進捗を確認した。"
  },
  "have-a-good-time": {
    "src": "images/vocabulary/new/have-a-good-time.svg",
    "alt": "「have a good time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「have a good time」＝楽しい時間を過ごす。昨夜は楽しい時間を過ごしました。"
  },
  "id-love-to-but": {
    "src": "images/vocabulary/new/id-love-to-but.svg",
    "alt": "「i'd love to, but」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「i'd love to, but」＝ぜひ行きたいのですが。ぜひ行きたいのですが、忙しいんです。"
  },
  "background-music": {
    "src": "images/vocabulary/new/background-music.svg",
    "alt": "「background music」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「background music」＝BGM、背景音楽。そのカフェは静かなBGMを流します。"
  },
  "in-the-past": {
    "src": "images/vocabulary/new/in-the-past.svg",
    "alt": "「in the past」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「in the past」＝過去に、昔は。昔の人は質素に暮らしていた。"
  },
  "eat-lunch": {
    "src": "images/vocabulary/new/eat-lunch.svg",
    "alt": "「eat lunch」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat lunch」＝昼食を食べる。私たちは正午に昼食を食べる。"
  },
  "cancel-a-reservation": {
    "src": "images/vocabulary/new/cancel-a-reservation.svg",
    "alt": "スマホで取り消しを伝え、店の予約帳で該当する予定に取り消し線が引かれるイラスト。",
    "caption": "すでに取っていた席や日時を取り消すことが、cancel a reservation「予約をキャンセルする」です。"
  },
  "use-by-date": {
    "src": "images/vocabulary/new/use-by-date.svg",
    "alt": "生鮮食品のラベルをカレンダーと見比べ、食べられる期限を過ぎたことに気づくイラスト。",
    "caption": "安全に食べられる期限を示す use by date は「消費期限」です。"
  },
  "overtake-a-car": {
    "src": "images/vocabulary/new/overtake-a-car.svg",
    "alt": "「overtake a car」を表すシーン。車に乗って運転している人。",
    "caption": "「overtake a car」＝車を追い越す。ここで車を追い越すのは危険です。"
  },
  "call-an-electrician": {
    "src": "images/vocabulary/new/call-an-electrician.svg",
    "alt": "「call an electrician」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「call an electrician」＝電気工事士を呼ぶ。電気工事士を呼んだほうがいいですよ。"
  },
  "touch-base-with-someone": {
    "src": "images/vocabulary/new/touch-base-with-someone.svg",
    "alt": "「touch base with someone」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「touch base with someone」＝連絡を取る。金曜に彼らと連絡を取ろう。"
  },
  "feel-excited": {
    "src": "images/vocabulary/new/feel-excited.svg",
    "alt": "旅行かばんと地図を前にして、両手を上げてわくわくする人のイラスト。",
    "caption": "これからの旅行などを考えて気持ちが高ぶるとき、feel excited は「わくわくする」です。"
  },
  "maybe-next-time": {
    "src": "images/vocabulary/new/maybe-next-time.svg",
    "alt": "「maybe next time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「maybe next time」＝また今度ね。ごめん、私はまた今度ね。"
  },
  "music-to-my-ears": {
    "src": "images/vocabulary/new/music-to-my-ears.svg",
    "alt": "「music to my ears」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「music to my ears」＝聞いて嬉しい話。その知らせは聞いて嬉しい話でした。"
  },
  "in-the-future": {
    "src": "images/vocabulary/new/in-the-future.svg",
    "alt": "「in the future」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「in the future」＝将来に。将来車は空を飛ぶだろう。"
  },
  "have-lunch": {
    "src": "images/vocabulary/new/have-lunch.svg",
    "alt": "「have lunch」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「have lunch」＝昼食をとる。一緒に昼食をとろう。"
  },
  "a-table-by-the-window": {
    "src": "images/vocabulary/new/a-table-by-the-window.svg",
    "alt": "店内に複数の席があり、大きな窓のすぐそばのテーブルが示されたイラスト。",
    "caption": "窓をすぐ横にして食事ができる席が、a table by the window「窓際の席」です。"
  },
  "sell-by-date": {
    "src": "images/vocabulary/new/sell-by-date.svg",
    "alt": "店員が陳列棚から商品を外し、パッケージに記された販売期限を確認するイラスト。",
    "caption": "店が商品を売る期限として表示する日付が、sell by date「販売期限」です。"
  },
  "hit-the-brakes": {
    "src": "images/vocabulary/new/hit-the-brakes.svg",
    "alt": "運転席の足元で、幅の広いブレーキペダルを靴で強く踏み込むイラスト。",
    "caption": "急いで車を減速させるためにペダルを踏むように、hit the brakes は「ブレーキを踏む」です。"
  },
  "a-leaky-faucet": {
    "src": "images/vocabulary/new/a-leaky-faucet.svg",
    "alt": "閉めた蛇口の先からしずくが落ち、流しに波紋が広がるイラスト。",
    "caption": "閉めても水がぽたぽた漏れるものが、a leaky faucet「水漏れする蛇口」です。"
  },
  "take-responsibility": {
    "src": "images/vocabulary/new/take-responsibility.svg",
    "alt": "間違いのある資料を引き寄せ、自分に責任があると胸を指す人のイラスト。",
    "caption": "自分の間違いを認めて引き受けるようなとき、take responsibility は「責任を取る」です。"
  },
  "cant-wait": {
    "src": "images/vocabulary/new/cant-wait.svg",
    "alt": "「can't wait」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「can't wait」＝待ちきれない。休暇が待ちきれません。"
  },
  "another-time-perhaps": {
    "src": "images/vocabulary/new/another-time-perhaps.svg",
    "alt": "「another time perhaps」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「another time perhaps」＝また別の機会に。また別の機会に、休暇の後にでも。"
  },
  "blow-your-own-trumpet": {
    "src": "images/vocabulary/new/blow-your-own-trumpet.svg",
    "alt": "自分のメダルを話題にしながら、周りに向かってトランペットを吹く人物のイラスト。",
    "caption": "自分の手柄を自分で吹聴するようなことを、blow your own trumpet「自慢する」といいます。"
  },
  "at-the-moment": {
    "src": "images/vocabulary/new/at-the-moment.svg",
    "alt": "時計が示す今の時刻に、ノートやパソコンに追われている人のイラスト。",
    "caption": "今この時点の忙しさなどを言う at the moment は「今のところ、今は」です。"
  },
  "go-out-for-lunch": {
    "src": "images/vocabulary/new/go-out-for-lunch.svg",
    "alt": "「go out for lunch」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「go out for lunch」＝昼食を外に食べに行く。私たちは今日昼食を外に食べに行った。"
  },
  "sit-by-the-window": {
    "src": "images/vocabulary/new/sit-by-the-window.svg",
    "alt": "乗り物の席に着いた人が、すぐ横の窓から外の風景を眺めるイラスト。",
    "caption": "窓のすぐ隣に腰を下ろすことが、sit by the window「窓際に座る」です。"
  },
  "expiry-date": {
    "src": "images/vocabulary/new/expiry-date.svg",
    "alt": "決済カードに印字された箇所から、使用できる最後の日を示すカレンダーへ視線が向くイラスト。",
    "caption": "カードなどがいつまで使えるかを示す日付が、expiry date「有効期限」です。"
  },
  "start-the-engine": {
    "src": "images/vocabulary/new/start-the-engine.svg",
    "alt": "「start the engine」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「start the engine」＝エンジンをかける。彼はエンジンをかけて出発しました。"
  },
  "a-broken-window": {
    "src": "images/vocabulary/new/a-broken-window.svg",
    "alt": "ひび割れて穴が開いた窓から、室内へ冷たい風が入り込むイラスト。",
    "caption": "ガラスが割れて冷たい風が入るような窓が、a broken window「割れた窓」です。"
  },
  "take-charge-of": {
    "src": "images/vocabulary/new/take-charge-of.svg",
    "alt": "「take charge of」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「take charge of」＝担当する。彼はチームを担当した。"
  },
  "be-proud-of": {
    "src": "images/vocabulary/new/be-proud-of.svg",
    "alt": "賞状とメダルを受け取った娘を見て、うれしそうに祝う親のイラスト。",
    "caption": "頑張った娘などを誇らしく思う気持ちは、be proud of「〜を誇りに思う」で表せます。"
  },
  "take-a-rain-check": {
    "src": "images/vocabulary/new/take-a-rain-check.svg",
    "alt": "「take a rain check」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「take a rain check」＝また今度にしてもらう。今夜はまた今度にしてもいい?"
  },
  "ring-a-bell": {
    "src": "images/vocabulary/new/ring-a-bell.svg",
    "alt": "名前を聞いて、うっすら見覚えのある名札と小さなベルを思い浮かべる人のイラスト。",
    "caption": "名前にどこか聞き覚えがあるようなとき、ring a bell は「聞き覚えがある」です。"
  },
  "for-a-while": {
    "src": "images/vocabulary/new/for-a-while.svg",
    "alt": "「for a while」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「for a while」＝しばらくの間。しばらく休もう。"
  },
  "take-a-nap": {
    "src": "images/vocabulary/new/take-a-nap.svg",
    "alt": "「take a nap」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「take a nap」＝昼寝をする。彼女は昼食後に昼寝をする。"
  },
  "take-a-seat": {
    "src": "images/vocabulary/new/take-a-seat.svg",
    "alt": "案内する人が空いている椅子を指し、座るよう促すイラスト。",
    "caption": "相手に椅子を勧めるときの take a seat は「席に座る、どうぞお座りください」です。"
  },
  "reduce-the-price": {
    "src": "images/vocabulary/new/reduce-the-price.svg",
    "alt": "「reduce the price」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「reduce the price」＝値引きする。在庫処分で値引きしました。"
  },
  "reverse-the-car": {
    "src": "images/vocabulary/new/reverse-the-car.svg",
    "alt": "「reverse the car」を表すシーン。車に乗って運転している人。",
    "caption": "「reverse the car」＝車をバックさせる。ゆっくり車をバックさせてください。"
  },
  "fix-the-sink": {
    "src": "images/vocabulary/new/fix-the-sink.svg",
    "alt": "「fix the sink」を表すシーン。工具を使って修理している人。",
    "caption": "「fix the sink」＝流しを直す。彼は自分で流しを直しました。"
  },
  "be-in-charge-of": {
    "src": "images/vocabulary/new/be-in-charge-of.svg",
    "alt": "営業の成績を示すボードの前で、担当者がチームに指示を出すイラスト。",
    "caption": "ある仕事や部署を任されているとき、be in charge of は「〜を担当している」です。"
  },
  "feel-proud": {
    "src": "images/vocabulary/new/feel-proud.svg",
    "alt": "自分で作り上げた小さな家の模型を見ながら、胸を張る人のイラスト。",
    "caption": "自分の仕事の出来を見て誇らしい気持ちになることが、feel proud「誇りに感じる」です。"
  },
  "i-have-other-plans": {
    "src": "images/vocabulary/new/i-have-other-plans.svg",
    "alt": "ピクニックに誘われた人が、同じ日に家族の予定が入ったカレンダーを示すイラスト。",
    "caption": "誘われた日にすでに予定が入っていると伝える i have other plans は「別の予定がある」です。"
  },
  "sing-out-of-tune": {
    "src": "images/vocabulary/new/sing-out-of-tune.svg",
    "alt": "「sing out of tune」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「sing out of tune」＝音痴で歌う。彼はいつも音痴で歌います。"
  },
  "for-a-long-time": {
    "src": "images/vocabulary/new/for-a-long-time.svg",
    "alt": "「for a long time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「for a long time」＝長い間。長い間彼に会っていない。"
  },
  "take-a-short-nap": {
    "src": "images/vocabulary/new/take-a-short-nap.svg",
    "alt": "「take a short nap」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「take a short nap」＝少し昼寝をする。彼はソファで少し昼寝をした。"
  },
  "follow-the-waiter": {
    "src": "images/vocabulary/new/follow-the-waiter.svg",
    "alt": "客が、窓辺のテーブルを手で示しながら先を歩くウェイターについていくイラスト。",
    "caption": "ウェイターの案内に従って歩くことが、follow the waiter「ウェイターについていく」です。"
  },
  "place-an-order": {
    "src": "images/vocabulary/new/place-an-order.svg",
    "alt": "「place an order」を表すシーン。トロフィーを掲げ、紙吹雪の中で喜ぶ人。",
    "caption": "「place an order」＝注文する。昨日オンラインで注文しました。"
  },
  "hire-a-car": {
    "src": "images/vocabulary/new/hire-a-car.svg",
    "alt": "「hire a car」を表すシーン。車に乗って運転している人。",
    "caption": "「hire a car」＝車を借りる。私たちは週末に車を借りました。"
  },
  "repair-the-roof": {
    "src": "images/vocabulary/new/repair-the-roof.svg",
    "alt": "「repair the roof」を表すシーン。工具を使って修理している人。",
    "caption": "「repair the roof」＝屋根を修理する。彼らは嵐の後で屋根を修理しました。"
  },
  "report-to-a-manager": {
    "src": "images/vocabulary/new/report-to-a-manager.svg",
    "alt": "担当者が業務資料を示し、説明を聞く上司に報告するイラスト。",
    "caption": "仕事の結果や状況を上司に伝えることが、report to a manager「上司に報告する」です。"
  },
  "be-pleased-with": {
    "src": "images/vocabulary/new/be-pleased-with.svg",
    "alt": "「be pleased with」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「be pleased with」＝〜に満足している。彼女は結果に満足しています。"
  },
  "im-tied-up": {
    "src": "images/vocabulary/new/im-tied-up.svg",
    "alt": "「i'm tied up」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「i'm tied up」＝忙しくて身動きが取れない。今週はずっと仕事で身動きが取れない。"
  },
  "write-a-song": {
    "src": "images/vocabulary/new/write-a-song.svg",
    "alt": "「write a song」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「write a song」＝歌を作る。彼女は友達のために歌を作りました。"
  },
  "for-ages": {
    "src": "images/vocabulary/new/for-ages.svg",
    "alt": "「for ages」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「for ages」＝長い間。長い間そこに行っていない。"
  },
  "go-for-a-walk": {
    "src": "images/vocabulary/new/go-for-a-walk.svg",
    "alt": "「go for a walk」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go for a walk」＝散歩に行く。私は夕食後に散歩に行く。"
  },
  "a-corner-table": {
    "src": "images/vocabulary/new/a-corner-table.svg",
    "alt": "二つの壁が交わる店の奥にあるテーブルを、案内係が示すイラスト。",
    "caption": "店内の隅に置いてあるテーブル席が、a corner table「角の席」です。"
  },
  "cancel-an-order": {
    "src": "images/vocabulary/new/cancel-an-order.svg",
    "alt": "通販画面で取り消しを選び、注文した荷物に取消の印が付くイラスト。",
    "caption": "買い物などで入れた注文を取り消すことが、cancel an order「注文をキャンセルする」です。"
  },
  "rent-a-car": {
    "src": "images/vocabulary/new/rent-a-car.svg",
    "alt": "「rent a car」を表すシーン。車に乗って運転している人。",
    "caption": "「rent a car」＝レンタカーを借りる。私は空港でレンタカーを借りました。"
  },
  "mend-the-fence": {
    "src": "images/vocabulary/new/mend-the-fence.svg",
    "alt": "「mend the fence」を表すシーン。工具を使って修理している人。",
    "caption": "「mend the fence」＝塀を直す。父は塀を直しました。"
  },
  "offer-help": {
    "src": "images/vocabulary/new/offer-help.svg",
    "alt": "「offer help」を表すシーン。箱を運ぶ人に手を貸している場面。",
    "caption": "「offer help」＝助けを申し出る。彼は新入りに助けを申し出た。"
  },
  "feel-relieved": {
    "src": "images/vocabulary/new/feel-relieved.svg",
    "alt": "答案を机に置き、肩の力を抜いて息を吐く受験者のイラスト。",
    "caption": "試験が終わって緊張がほどけるように、feel relieved は「ほっとする」です。"
  },
  "i-cant-make-it": {
    "src": "images/vocabulary/new/i-cant-make-it.svg",
    "alt": "約束の日に取り消しの印をつけ、電話で行けないことを伝える人のイラスト。",
    "caption": "会合などに都合がつかず出席できないとき、i can't make it は「行けません」です。"
  },
  "learn-to-play": {
    "src": "images/vocabulary/new/learn-to-play.svg",
    "alt": "「learn to play」を表すシーン。本を開き、電球が光って何かを理解した人。",
    "caption": "「learn to play」＝弾けるようになる、習う。ピアノを弾けるようになりたいです。"
  },
  "ahead-of-time": {
    "src": "images/vocabulary/new/ahead-of-time.svg",
    "alt": "「ahead of time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「ahead of time」＝前もって。前もって予約してください。"
  },
  "get-some-fresh-air": {
    "src": "images/vocabulary/new/get-some-fresh-air.svg",
    "alt": "屋内から外へ出た人が、風の通る木々のそばで心地よく息を吸うイラスト。",
    "caption": "窓辺や屋外で気分を変えるように、get some fresh air は「新鮮な空気を吸う」です。"
  },
  "outdoor-seating": {
    "src": "images/vocabulary/new/outdoor-seating.svg",
    "alt": "夏の日差しの下、カフェの建物の外にパラソルとテーブル席が並ぶイラスト。",
    "caption": "建物の外に設けられた飲食店の席が outdoor seating「屋外席」です。"
  },
  "track-your-order": {
    "src": "images/vocabulary/new/track-your-order.svg",
    "alt": "スマートフォンの地図に、段ボール箱が配送経路の途中まで移動したことを示すイラスト。",
    "caption": "注文した品がどこまで届いたかを確かめることが track your order「注文を追跡する」です。"
  },
  "pick-up-a-passenger": {
    "src": "images/vocabulary/new/pick-up-a-passenger.svg",
    "alt": "「pick up a passenger」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「pick up a passenger」＝乗客を乗せる。タクシーは市内中心部で乗客を乗せました。"
  },
  "patch-the-wall": {
    "src": "images/vocabulary/new/patch-the-wall.svg",
    "alt": "壁の欠けた部分に、こてを押し当てて白い石膏を塗り広げるイラスト。",
    "caption": "壁の穴や欠けた部分を石膏などで補修することが patch the wall「壁の穴を埋める」です。"
  },
  "give-advice": {
    "src": "images/vocabulary/new/give-advice.svg",
    "alt": "「give advice」を表すシーン。箱を運ぶ人に手を貸している場面。",
    "caption": "「give advice」＝助言する。上司は私に役立つ助言をくれた。"
  },
  "a-sigh-of-relief": {
    "src": "images/vocabulary/new/a-sigh-of-relief.svg",
    "alt": "探していた鍵を手に取った人が、肩の力を抜いてため息をつくイラスト。",
    "caption": "心配事がなくなってほっとしたときにつくのが a sigh of relief「安堵のため息」です。"
  },
  "turn-someone-down": {
    "src": "images/vocabulary/new/turn-someone-down.svg",
    "alt": "「turn someone down」を表すシーン。手のひらを前に出して、断っている人。",
    "caption": "「turn someone down」＝〜の誘いを断る。彼は彼女の誘いを丁寧に断った。"
  },
  "practise-the-piano": {
    "src": "images/vocabulary/new/practise-the-piano.svg",
    "alt": "「practise the piano」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「practise the piano」＝ピアノを練習する。彼女は毎日ピアノを練習します。"
  },
  "at-first": {
    "src": "images/vocabulary/new/at-first.svg",
    "alt": "「at first」を表すシーン。旗を立て、前へ進む矢印が示されている場面。",
    "caption": "「at first」＝最初は。最初は誰もその規則を理解しなかった。"
  },
  "do-the-chores": {
    "src": "images/vocabulary/new/do-the-chores.svg",
    "alt": "「do the chores」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「do the chores」＝家事をする。私は日曜日に家事をする。"
  },
  "a-private-room": {
    "src": "images/vocabulary/new/a-private-room.svg",
    "alt": "「a private room」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「a private room」＝個室。彼らは二階の個室を予約しました。"
  },
  "free-delivery": {
    "src": "images/vocabulary/new/free-delivery.svg",
    "alt": "段ボール箱の購入明細の横で、配送トラックにかかる料金が取り消されているイラスト。",
    "caption": "商品の購入額などが条件を満たすと、free delivery「送料無料」で届けてもらえることがあります。"
  },
  "drop-off-passengers": {
    "src": "images/vocabulary/new/drop-off-passengers.svg",
    "alt": "「drop off passengers」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「drop off passengers」＝乗客を降ろす。バスはここで乗客を降ろします。"
  },
  "fill-the-hole": {
    "src": "images/vocabulary/new/fill-the-hole.svg",
    "alt": "壁の丸い穴へへらでパテを押し込み、塗装用のローラーを脇に置くイラスト。",
    "caption": "穴の中に材料を詰め、すき間をふさぐことが fill the hole「穴を埋める」です。"
  },
  "ask-for-advice": {
    "src": "images/vocabulary/new/ask-for-advice.svg",
    "alt": "「ask for advice」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「ask for advice」＝助言を求める。彼女に助言を求めた。"
  },
  "be-satisfied-with": {
    "src": "images/vocabulary/new/be-satisfied-with.svg",
    "alt": "「be satisfied with」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「be satisfied with」＝〜に満足している。食事に満足していますか。"
  },
  "decline-an-invitation": {
    "src": "images/vocabulary/new/decline-an-invitation.svg",
    "alt": "「decline an invitation」を表すシーン。招待状とカレンダーを手に、人を誘っている場面。",
    "caption": "「decline an invitation」＝招待を辞退する。私は招待を丁寧に辞退した。"
  },
  "go-to-a-festival": {
    "src": "images/vocabulary/new/go-to-a-festival.svg",
    "alt": "「go to a festival」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to a festival」＝フェスに行く。私たちは毎年夏にフェスに行きます。"
  },
  "up-to-now": {
    "src": "images/vocabulary/new/up-to-now.svg",
    "alt": "過去の日付から現在の時計まで、苦情がなかった日を示す印が並ぶイラスト。",
    "caption": "過去のある時点から現在までを指す表現が up to now「今まで」です。"
  },
  "do-the-laundry": {
    "src": "images/vocabulary/new/do-the-laundry.svg",
    "alt": "「do the laundry」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「do the laundry」＝洗濯をする。彼女は毎朝洗濯をする。"
  },
  "near-the-entrance": {
    "src": "images/vocabulary/new/near-the-entrance.svg",
    "alt": "レストランの開いた入口からすぐの場所に、皿を並べたテーブルがあるイラスト。",
    "caption": "入口を入ってすぐの場所にあるものは near the entrance「入口の近く」です。"
  },
  "next-day-delivery": {
    "src": "images/vocabulary/new/next-day-delivery.svg",
    "alt": "「next day delivery」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「next day delivery」＝翌日配送。翌日配送は追加料金がかかります。"
  },
  "buckle-up": {
    "src": "images/vocabulary/new/buckle-up.svg",
    "alt": "「buckle up」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「buckle up」＝シートベルトを締める。出発する前にシートベルトを締めてください。"
  },
  "tighten-the-screw": {
    "src": "images/vocabulary/new/tighten-the-screw.svg",
    "alt": "ドライバーを時計回りに回し、ねじを木の板にしっかり入れるイラスト。",
    "caption": "ゆるんだねじを回して固定することが tighten the screw「ねじを締める」です。"
  },
  "make-a-suggestion": {
    "src": "images/vocabulary/new/make-a-suggestion.svg",
    "alt": "打ち合わせで、雨の日の屋外イベントを屋内に変更しようと一人が提案するイラスト。",
    "caption": "こうしてはどうかという案を相手に伝えることが make a suggestion「提案する」です。"
  },
  "feel-grateful": {
    "src": "images/vocabulary/new/feel-grateful.svg",
    "alt": "「feel grateful」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「feel grateful」＝感謝している。助けに感謝しています。"
  },
  "pass-on-the-offer": {
    "src": "images/vocabulary/new/pass-on-the-offer.svg",
    "alt": "「pass on the offer」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「pass on the offer」＝申し出を見送る。今回はその申し出を見送ります。"
  },
  "listen-to-a-podcast": {
    "src": "images/vocabulary/new/listen-to-a-podcast.svg",
    "alt": "公園を走る人がイヤホンを着け、スマートフォンで声の番組を再生しているイラスト。",
    "caption": "録音されたトーク番組などを聴くことが listen to a podcast「ポッドキャストを聴く」です。"
  },
  "by-now": {
    "src": "images/vocabulary/new/by-now.svg",
    "alt": "出発後に時間がたち、今ごろ家に着いているだろうと時計を見て考えるイラスト。",
    "caption": "今の時点ではすでにそうなっているだろうと見込むときに使う by now は「今ごろは」です。"
  },
  "hang-up-the-laundry": {
    "src": "images/vocabulary/new/hang-up-the-laundry.svg",
    "alt": "「hang up the laundry」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「hang up the laundry」＝洗濯物を干す。彼は外に洗濯物を干した。"
  },
  "seat-four-people": {
    "src": "images/vocabulary/new/seat-four-people.svg",
    "alt": "丸い食卓を囲んだ四つのいすに、それぞれ人が座っているイラスト。",
    "caption": "一つのテーブルに四人が座れることを表す seat four people は「四人掛けである」です。"
  },
  "delivery-charge": {
    "src": "images/vocabulary/new/delivery-charge.svg",
    "alt": "配送料の項目を示すトラックの印と硬貨が、注文の明細に載っているイラスト。",
    "caption": "商品を届けてもらうために支払う料金が delivery charge「配送料」です。"
  },
  "dead-end": {
    "src": "images/vocabulary/new/dead-end.svg",
    "alt": "「dead end」を表すシーン。ゴールの旗の前で、達成して立っている人。",
    "caption": "「dead end」＝行き止まり。私たちは行き止まりに入ってしまいました。"
  },
  "loosen-the-screw": {
    "src": "images/vocabulary/new/loosen-the-screw.svg",
    "alt": "ドライバーを反時計回りに回し、ねじが板から少し浮いたイラスト。",
    "caption": "締まっているねじを少し外す方向に回すことが loosen the screw「ねじを緩める」です。"
  },
  "share-an-idea": {
    "src": "images/vocabulary/new/share-an-idea.svg",
    "alt": "描いたアイデアのスケッチをテーブルに広げ、二人の仲間に見せているイラスト。",
    "caption": "考えたことを相手にも分かるように伝えることが share an idea「アイデアを共有する」です。"
  },
  "be-thankful-for": {
    "src": "images/vocabulary/new/be-thankful-for.svg",
    "alt": "「be thankful for」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「be thankful for」＝〜に感謝している。支援に感謝しています。"
  },
  "not-really-my-thing": {
    "src": "images/vocabulary/new/not-really-my-thing.svg",
    "alt": "カラオケのマイクを差し出された人が、苦笑いして手を振るイラスト。",
    "caption": "カラオケなどがあまり得意でない、あるいは好みでないと控えめに伝える表現が not really my thing「あまり得意じゃない」です。"
  },
  "dance-to-music": {
    "src": "images/vocabulary/new/dance-to-music.svg",
    "alt": "「dance to music」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「dance to music」＝音楽に合わせて踊る。彼らは一晩中音楽に合わせて踊りました。"
  },
  "from-now-on": {
    "src": "images/vocabulary/new/from-now-on.svg",
    "alt": "今という区切りから先の予定に、毎日歩いて出勤する印を付けるイラスト。",
    "caption": "今を区切りとして先のことを表す from now on は「これからは」です。"
  },
  "fold-the-clothes": {
    "src": "images/vocabulary/new/fold-the-clothes.svg",
    "alt": "「fold the clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「fold the clothes」＝服をたたむ。私は夕食後に服をたたんだ。"
  },
  "move-to-another-table": {
    "src": "images/vocabulary/new/move-to-another-table.svg",
    "alt": "「move to another table」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「move to another table」＝別の席に移る。別の席に移ってもいいですか。"
  },
  "out-for-delivery": {
    "src": "images/vocabulary/new/out-for-delivery.svg",
    "alt": "「out for delivery」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「out for delivery」＝配達中で。荷物は配達中です。"
  },
  "make-a-u-turn": {
    "src": "images/vocabulary/new/make-a-u-turn.svg",
    "alt": "道路の角で車が弧を描いて回り、来た方向へ戻るイラスト。",
    "caption": "車の向きを反対へ変えて、来た方向に戻ることが make a u-turn「Uターンする」です。"
  },
  "use-a-screwdriver": {
    "src": "images/vocabulary/new/use-a-screwdriver.svg",
    "alt": "手でドライバーの柄を握り、棚を組み立てる金具のねじに先端を当てるイラスト。",
    "caption": "ねじの頭に先端を合わせてドライバーを使うことを use a screwdriver「ドライバーを使う」と表します。"
  },
  "solve-a-problem-at-work": {
    "src": "images/vocabulary/new/solve-a-problem-at-work.svg",
    "alt": "「solve a problem at work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「solve a problem at work」＝仕事の問題を解決する。今日仕事の問題を一つ解決した。"
  },
  "be-in-love": {
    "src": "images/vocabulary/new/be-in-love.svg",
    "alt": "「be in love」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「be in love」＝恋をしている。二人は恋をしています。"
  },
  "im-not-a-big-fan": {
    "src": "images/vocabulary/new/im-not-a-big-fan.svg",
    "alt": "「i'm not a big fan」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「i'm not a big fan」＝あまり好きじゃない。人混みはあまり好きじゃない。"
  },
  "clap-your-hands": {
    "src": "images/vocabulary/new/clap-your-hands.svg",
    "alt": "「clap your hands」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「clap your hands」＝手をたたく。観客は手をたたきました。"
  },
  "from-then-on": {
    "src": "images/vocabulary/new/from-then-on.svg",
    "alt": "二人が出会った日を起点に、後の日付にも並んで友達として過ごすイラスト。",
    "caption": "過去のある時点からその後ずっと、という意味が from then on「それ以来」です。"
  },
  "iron-a-shirt": {
    "src": "images/vocabulary/new/iron-a-shirt.svg",
    "alt": "「iron a shirt」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「iron a shirt」＝シャツにアイロンをかける。彼は明日用のシャツにアイロンをかけた。"
  },
  "look-at-the-menu": {
    "src": "images/vocabulary/new/look-at-the-menu.svg",
    "alt": "「look at the menu」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look at the menu」＝メニューを見る。まずメニューを見ましょう。"
  },
  "click-and-collect": {
    "src": "images/vocabulary/new/click-and-collect.svg",
    "alt": "「click and collect」を表すシーン。ノートパソコンとWi-Fiの中で、作業している人。",
    "caption": "「click and collect」＝ネット注文店舗受け取り。ネット注文店舗受け取りは時間の節約になります。"
  },
  "one-way-street": {
    "src": "images/vocabulary/new/one-way-street.svg",
    "alt": "左右に建物が並ぶ道路で、標識の矢印と同じ方向に車が進むイラスト。",
    "caption": "車が決められた一方向にだけ進める道路が one-way street「一方通行の道」です。"
  },
  "hammer-a-nail": {
    "src": "images/vocabulary/new/hammer-a-nail.svg",
    "alt": "手にした金づちの頭が、壁に立てたくぎを打つイラスト。",
    "caption": "金づちでくぎを打ち込むことが hammer a nail「くぎを打つ」です。"
  },
  "find-a-solution": {
    "src": "images/vocabulary/new/find-a-solution.svg",
    "alt": "「find a solution」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「find a solution」＝解決策を見つける。私たちはすぐに解決策を見つけた。"
  },
  "fall-in-love": {
    "src": "images/vocabulary/new/fall-in-love.svg",
    "alt": "「fall in love」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「fall in love」＝恋に落ちる。彼は一目ぼれしました。"
  },
  "im-not-interested": {
    "src": "images/vocabulary/new/im-not-interested.svg",
    "alt": "売り物の腕時計を勧められた人が、手のひらを見せて丁寧に断るイラスト。",
    "caption": "勧められた物や話題に関心がないと伝える表現が i'm not interested「興味ありません」です。"
  },
  "tap-your-foot": {
    "src": "images/vocabulary/new/tap-your-foot.svg",
    "alt": "「tap your foot」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「tap your foot」＝足でリズムを取る。彼女はビートに合わせて足でリズムを取りました。"
  },
  "now-and-again": {
    "src": "images/vocabulary/new/now-and-again.svg",
    "alt": "「now and again」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「now and again」＝時折。彼女は時折訪ねてくる。"
  },
  "make-the-bed": {
    "src": "images/vocabulary/new/make-the-bed.svg",
    "alt": "「make the bed」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「make the bed」＝ベッドを整える。私は毎朝ベッドを整える。"
  },
  "order-from-the-menu": {
    "src": "images/vocabulary/new/order-from-the-menu.svg",
    "alt": "レストランで客が開いたメニューの料理を指さし、店員が注文をメモするイラスト。",
    "caption": "メニューに載っている料理から選んで頼むことが order from the menu「メニューから注文する」です。"
  },
  "add-to-cart": {
    "src": "images/vocabulary/new/add-to-cart.svg",
    "alt": "通販の画面で商品をタップすると、買い物かごに品物が一つ加わるイラスト。",
    "caption": "通販で選んだ品を買い物かごに追加する操作が add to cart「カートに入れる」です。"
  },
  "side-street": {
    "src": "images/vocabulary/new/side-street.svg",
    "alt": "広い通りから横に伸びる細い道に、車を止めているイラスト。",
    "caption": "広い通りから分かれた比較的小さな道が side street「脇道」です。"
  },
  "put-together-the-furniture": {
    "src": "images/vocabulary/new/put-together-the-furniture.svg",
    "alt": "「put together the furniture」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「put together the furniture」＝家具を組み立てる。私たちは自分たちで家具を組み立てました。"
  },
  "fix-the-mistake": {
    "src": "images/vocabulary/new/fix-the-mistake.svg",
    "alt": "「fix the mistake」を表すシーン。工具を使って修理している人。",
    "caption": "「fix the mistake」＝間違いを直す。2ページの間違いを直してください。"
  },
  "miss-someone": {
    "src": "images/vocabulary/new/miss-someone.svg",
    "alt": "「miss someone」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「miss someone」＝誰かに会いたい。家族にとても会いたいです。"
  },
  "sorry-i-cant-today": {
    "src": "images/vocabulary/new/sorry-i-cant-today.svg",
    "alt": "「sorry, i can't today」を表すシーン。頭を下げて謝り、吹き出しで気持ちを伝えている人。",
    "caption": "「sorry, i can't today」＝ごめん、今日は無理。ごめん、今日は無理、金曜なら。"
  },
  "on-stage": {
    "src": "images/vocabulary/new/on-stage.svg",
    "alt": "幕と照明のある舞台へ歩み出た歌手が、客席の前でマイクを手にするイラスト。",
    "caption": "歌手や役者が観客の前に出る舞台の上を on stage「舞台の上で」と表します。"
  },
  "every-now-and-then": {
    "src": "images/vocabulary/new/every-now-and-then.svg",
    "alt": "「every now and then」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「every now and then」＝時々。時々ここでは雪が降る。"
  },
  "change-the-sheets": {
    "src": "images/vocabulary/new/change-the-sheets.svg",
    "alt": "「change the sheets」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「change the sheets」＝シーツを替える。私たちは毎週シーツを替える。"
  },
  "ask-for-the-menu": {
    "src": "images/vocabulary/new/ask-for-the-menu.svg",
    "alt": "「ask for the menu」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「ask for the menu」＝メニューを頼む。私たちは二回メニューを頼みました。"
  },
  "proceed-to-checkout": {
    "src": "images/vocabulary/new/proceed-to-checkout.svg",
    "alt": "「proceed to checkout」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「proceed to checkout」＝レジに進む。支払うにはレジに進んでください。"
  },
  "main-road": {
    "src": "images/vocabulary/new/main-road.svg",
    "alt": "「main road」を表すシーン。車に乗って運転している人。",
    "caption": "「main road」＝主要道路。主要道路を北へ進んでください。"
  },
  "take-apart-the-shelf": {
    "src": "images/vocabulary/new/take-apart-the-shelf.svg",
    "alt": "「take apart the shelf」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「take apart the shelf」＝棚を分解する。彼は棚を素早く分解しました。"
  },
  "sort-out-a-problem": {
    "src": "images/vocabulary/new/sort-out-a-problem.svg",
    "alt": "「sort out a problem」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「sort out a problem」＝問題を解決する。彼女はその問題を素早く解決した。"
  },
  "be-fond-of": {
    "src": "images/vocabulary/new/be-fond-of.svg",
    "alt": "「be fond of」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「be fond of」＝〜が好きだ。彼女は猫が好きです。"
  },
  "not-possible-for-me": {
    "src": "images/vocabulary/new/not-possible-for-me.svg",
    "alt": "「not possible for me」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「not possible for me」＝私には無理。平日は私には無理です。"
  },
  "perform-live": {
    "src": "images/vocabulary/new/perform-live.svg",
    "alt": "「perform live」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「perform live」＝ライブで演奏する。そのバンドは昨夜ライブで演奏しました。"
  },
  "at-the-same-time": {
    "src": "images/vocabulary/new/at-the-same-time.svg",
    "alt": "「at the same time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「at the same time」＝同時に。私たちは同時に着いた。"
  },
  "tidy-up-the-room": {
    "src": "images/vocabulary/new/tidy-up-the-room.svg",
    "alt": "「tidy up the room」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「tidy up the room」＝部屋を片付ける。部屋を片付けてください。"
  },
  "the-daily-special": {
    "src": "images/vocabulary/new/the-daily-special.svg",
    "alt": "「the daily special」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「the daily special」＝日替わり料理。日替わり料理はグリルした魚です。"
  },
  "shopping-online": {
    "src": "images/vocabulary/new/shopping-online.svg",
    "alt": "「shopping online」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shopping online」＝オンラインで買い物すること。最近はオンラインで買い物する方が好きです。"
  },
  "country-road": {
    "src": "images/vocabulary/new/country-road.svg",
    "alt": "畑や木立に囲まれた細い道を、一台の車が走るイラスト。",
    "caption": "田畑や集落の間を通るような道が country road「田舎道」です。"
  },
  "replace-the-battery": {
    "src": "images/vocabulary/new/replace-the-battery.svg",
    "alt": "裏ぶたを開けた時計から取り外した電池の横で、新しい電池を差し込むイラスト。",
    "caption": "古い電池を外し、新しいものを入れることが replace the battery「電池を交換する」です。"
  },
  "deal-with-a-problem": {
    "src": "images/vocabulary/new/deal-with-a-problem.svg",
    "alt": "「deal with a problem」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「deal with a problem」＝問題に対処する。私たちは冷静にその問題に対処した。"
  },
  "be-crazy-about": {
    "src": "images/vocabulary/new/be-crazy-about.svg",
    "alt": "野球帽をかぶったファンが、野球道具やチームの飾りでいっぱいの部屋で大喜びするイラスト。",
    "caption": "野球などに熱中していることが be crazy about「〜に夢中だ」です。"
  },
  "ill-have-to-say-no": {
    "src": "images/vocabulary/new/ill-have-to-say-no.svg",
    "alt": "招待状を受け取った人が、予定の重なったカレンダーを見て申し訳なさそうに断るイラスト。",
    "caption": "事情があり申し出を丁寧に断るときに使う表現が i'll have to say no「お断りしなければ」です。"
  },
  "turn-up-the-volume": {
    "src": "images/vocabulary/new/turn-up-the-volume.svg",
    "alt": "「turn up the volume」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「turn up the volume」＝音量を上げる。音量を少し上げてください。"
  },
  "in-the-end": {
    "src": "images/vocabulary/new/in-the-end.svg",
    "alt": "「in the end」を表すシーン。ゴールの旗の前で、達成して立っている人。",
    "caption": "「in the end」＝結局。結局私たちは家にいた。"
  },
  "clean-the-room": {
    "src": "images/vocabulary/new/clean-the-room.svg",
    "alt": "「clean the room」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the room」＝部屋を掃除する。彼女は客が来る前に部屋を掃除した。"
  },
  "order-a-drink": {
    "src": "images/vocabulary/new/order-a-drink.svg",
    "alt": "「order a drink」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「order a drink」＝飲み物を注文する。私たちは夕食前に飲み物を注文しました。"
  },
  "online-store": {
    "src": "images/vocabulary/new/online-store.svg",
    "alt": "「online store」を表すシーン。ノートパソコンとWi-Fiの中で、作業している人。",
    "caption": "「online store」＝オンラインストア。オンラインストアには色が多いです。"
  },
  "on-the-motorway": {
    "src": "images/vocabulary/new/on-the-motorway.svg",
    "alt": "「on the motorway」を表すシーン。車に乗って運転している人。",
    "caption": "「on the motorway」＝高速道路で。高速道路はのろのろ運転でした。"
  },
  "oil-the-hinges": {
    "src": "images/vocabulary/new/oil-the-hinges.svg",
    "alt": "油差しの細いノズルから、ドアのちょうつがいの軸へ油を一滴落とすイラスト。",
    "caption": "きしむドアなどのちょうつがいに油を差すことが oil the hinges「ちょうつがいに油を差す」です。"
  },
  "handle-a-complaint": {
    "src": "images/vocabulary/new/handle-a-complaint.svg",
    "alt": "返品したい客の話を店員が聞き、破れた箱を見ながら交換の手続きをするイラスト。",
    "caption": "客の困り事を聞き取り、解決に向けて対応することが handle a complaint「苦情を処理する」です。"
  },
  "have-a-crush-on": {
    "src": "images/vocabulary/new/have-a-crush-on.svg",
    "alt": "授業を聞く人が、教壇の先生をそっと見つめて心の中で小さなハートを浮かべるイラスト。",
    "caption": "心の中で相手を好きになっている状態を表す have a crush on は「〜に片思いしている」です。"
  },
  "thanks-but-no-thanks": {
    "src": "images/vocabulary/new/thanks-but-no-thanks.svg",
    "alt": "「thanks, but no thanks」を表すシーン。手のひらを前に出して、断っている人。",
    "caption": "「thanks, but no thanks」＝ありがとう、でも遠慮します。ありがとう、でも今は遠慮します。"
  },
  "put-on-a-song": {
    "src": "images/vocabulary/new/put-on-a-song.svg",
    "alt": "「put on a song」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「put on a song」＝曲をかける。みんなが知っている曲をかけて。"
  },
  "at-the-end-of-the-day": {
    "src": "images/vocabulary/new/at-the-end-of-the-day.svg",
    "alt": "「at the end of the day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「at the end of the day」＝結局は、一日の終わりに。結局は家族が一番大事だ。"
  },
  "sweep-the-floor": {
    "src": "images/vocabulary/new/sweep-the-floor.svg",
    "alt": "「sweep the floor」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「sweep the floor」＝床を掃く。彼は朝食後に床を掃いた。"
  },
  "order-the-steak": {
    "src": "images/vocabulary/new/order-the-steak.svg",
    "alt": "客がメニューのステーキを指し、サラダを添えた一皿を店員に注文するイラスト。",
    "caption": "レストランでステーキを選んで頼むことが order the steak「ステーキを注文する」です。"
  },
  "set-up-an-account": {
    "src": "images/vocabulary/new/set-up-an-account.svg",
    "alt": "「set up an account」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「set up an account」＝アカウントを作成する。先にアカウントを作成する必要があります。"
  },
  "toll-road": {
    "src": "images/vocabulary/new/toll-road.svg",
    "alt": "「toll road」を表すシーン。車に乗って運転している人。",
    "caption": "「toll road」＝有料道路。有料道路のほうが速いです。"
  },
  "glue-the-pieces-together": {
    "src": "images/vocabulary/new/glue-the-pieces-together.svg",
    "alt": "「glue the pieces together」を表すシーン。工具を使って修理している人。",
    "caption": "「glue the pieces together」＝部品を接着する。彼は部品を丁寧に接着しました。"
  },
  "keep-a-record": {
    "src": "images/vocabulary/new/keep-a-record.svg",
    "alt": "店員が売上の明細を帳簿の新しい行に書き、その日の硬貨とレシートを脇に置くイラスト。",
    "caption": "売上などの情報を書き留め、あとで見返せる形にすることが keep a record「記録を残す」です。"
  },
  "enjoy-every-minute": {
    "src": "images/vocabulary/new/enjoy-every-minute.svg",
    "alt": "「enjoy every minute」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「enjoy every minute」＝隅々まで楽しむ。そのすべてを楽しみました。"
  },
  "im-sorry-to-miss-it": {
    "src": "images/vocabulary/new/im-sorry-to-miss-it.svg",
    "alt": "「i'm sorry to miss it」を表すシーン。頭を下げて謝り、吹き出しで気持ちを伝えている人。",
    "caption": "「i'm sorry to miss it」＝行けなくて残念です。あなたのパーティーに行けなくて残念です。"
  },
  "sing-a-song": {
    "src": "images/vocabulary/new/sing-a-song.svg",
    "alt": "「sing a song」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「sing a song」＝歌を歌う。子どもたちは一緒に歌を歌いました。"
  },
  "in-the-beginning": {
    "src": "images/vocabulary/new/in-the-beginning.svg",
    "alt": "仕事を始めた頃は荷造りに苦戦していた人が、慣れて荷物を素早くまとめるイラスト。",
    "caption": "仕事などを始めた当初について話すときに使う in the beginning は「初めは」です。"
  },
  "vacuum-the-carpet": {
    "src": "images/vocabulary/new/vacuum-the-carpet.svg",
    "alt": "「vacuum the carpet」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「vacuum the carpet」＝カーペットに掃除機をかける。私は土曜日にカーペットに掃除機をかける。"
  },
  "take-my-order": {
    "src": "images/vocabulary/new/take-my-order.svg",
    "alt": "ウェイターが客のテーブルのそばで、聞き取った注文を手元のメモに書くイラスト。",
    "caption": "店員が客の注文を聞いて控えることが take my order「私の注文を取る」です。"
  },
  "sign-up-for": {
    "src": "images/vocabulary/new/sign-up-for.svg",
    "alt": "「sign up for」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「sign up for」＝〜に登録する。ニュースレターに登録してください。"
  },
  "petrol-station": {
    "src": "images/vocabulary/new/petrol-station.svg",
    "alt": "道路沿いにあるガソリンスタンドの屋根と給油機へ、車が近づくイラスト。",
    "caption": "車に燃料を入れるガソリンスタンドをイギリス英語で petrol station「ガソリンスタンド」と呼びます。"
  },
  "tape-it-up": {
    "src": "images/vocabulary/new/tape-it-up.svg",
    "alt": "「tape it up」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「tape it up」＝テープで留める。動かす前にテープで留めてください。"
  },
  "sign-a-contract": {
    "src": "images/vocabulary/new/sign-a-contract.svg",
    "alt": "二人が書類に署名し、ペンを置いたあと握手するイラスト。",
    "caption": "契約の内容に同意して契約書に署名することが sign a contract「契約書に署名する」です。"
  },
  "be-in-high-spirits": {
    "src": "images/vocabulary/new/be-in-high-spirits.svg",
    "alt": "試合を終えたチームの選手たちが、笑顔で腕を上げて喜ぶイラスト。",
    "caption": "気持ちが明るく、元気で陽気な様子が be in high spirits「上機嫌だ」です。"
  },
  "i-have-to-work-late": {
    "src": "images/vocabulary/new/i-have-to-work-late.svg",
    "alt": "「i have to work late」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「i have to work late」＝残業しなければ。今夜は残業しなければ、ごめん。"
  },
  "play-a-tune": {
    "src": "images/vocabulary/new/play-a-tune.svg",
    "alt": "「play a tune」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「play a tune」＝曲を演奏する。彼はフルートで曲を演奏しました。"
  },
  "at-the-beginning-of": {
    "src": "images/vocabulary/new/at-the-beginning-of.svg",
    "alt": "月間カレンダーの最初の日付に印が付き、花の咲く頃に二人が会うイラスト。",
    "caption": "月や行事が始まって間もない時期を示す at the beginning of は「〜の初めに」です。"
  },
  "mop-the-floor": {
    "src": "images/vocabulary/new/mop-the-floor.svg",
    "alt": "水を含ませたモップを床のタイルの上で動かし、バケツをそばに置くイラスト。",
    "caption": "モップで床を水拭きすることが mop the floor「床を水拭きする」です。"
  },
  "ready-to-order": {
    "src": "images/vocabulary/new/ready-to-order.svg",
    "alt": "メニューを閉じた客が手を上げ、店員に注文できることを知らせるイラスト。",
    "caption": "料理を選び終えて店員に注文できる状態が ready to order「注文の準備ができて」です。"
  },
  "fill-in-the-form": {
    "src": "images/vocabulary/new/fill-in-the-form.svg",
    "alt": "「fill in the form」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「fill in the form」＝用紙に記入する。オンラインで用紙に記入してください。"
  },
  "gas-station": {
    "src": "images/vocabulary/new/gas-station.svg",
    "alt": "道を尋ねられた人が、地図に給油機のマークのある場所を指さすイラスト。",
    "caption": "車にガソリンを入れる場所をアメリカ英語で gas station「ガソリンスタンド」と呼びます。"
  },
  "fix-it-up": {
    "src": "images/vocabulary/new/fix-it-up.svg",
    "alt": "「fix it up」を表すシーン。工具を使って修理している人。",
    "caption": "「fix it up」＝修理する。彼らは古い家を修理しました。"
  },
  "earn-a-salary": {
    "src": "images/vocabulary/new/earn-a-salary.svg",
    "alt": "「earn a salary」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「earn a salary」＝給料を稼ぐ。彼女は今良い給料を稼いでいる。"
  },
  "lift-someones-spirits": {
    "src": "images/vocabulary/new/lift-someones-spirits.svg",
    "alt": "落ち込んでいた人が音楽を聴いて、表情を明るくするイラスト。",
    "caption": "落ち込んでいる人の気分を明るくすることが lift someone's spirits「誰かを元気づける」です。"
  },
  "im-feeling-under-the-weather": {
    "src": "images/vocabulary/new/im-feeling-under-the-weather.svg",
    "alt": "「i'm feeling under the weather」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「i'm feeling under the weather」＝体調がすぐれない。今日は体調がすぐれない。"
  },
  "learn-by-ear": {
    "src": "images/vocabulary/new/learn-by-ear.svg",
    "alt": "「learn by ear」を表すシーン。本を開き、電球が光って何かを理解した人。",
    "caption": "「learn by ear」＝耳で覚える。彼女はその歌を耳で覚えました。"
  },
  "by-the-end-of": {
    "src": "images/vocabulary/new/by-the-end-of.svg",
    "alt": "「by the end of」を表すシーン。ゴールの旗の前で、達成して立っている人。",
    "caption": "「by the end of」＝〜の終わりまでに。今日の終わりまでに終わらせて。"
  },
  "dust-the-shelves": {
    "src": "images/vocabulary/new/dust-the-shelves.svg",
    "alt": "「dust the shelves」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「dust the shelves」＝棚のほこりを払う。彼は手早く棚のほこりを払った。"
  },
  "the-house-specialty": {
    "src": "images/vocabulary/new/the-house-specialty.svg",
    "alt": "「the house specialty」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「the house specialty」＝お店自慢の料理。お店自慢の料理はローストダックです。"
  },
  "enter-your-details": {
    "src": "images/vocabulary/new/enter-your-details.svg",
    "alt": "氏名や連絡先を示すアイコンが並ぶ入力画面に、キーボードで情報を入れるイラスト。",
    "caption": "フォームの項目に氏名や連絡先などを入力することが enter your details「詳細を入力する」です。"
  },
  "jump-in-the-car": {
    "src": "images/vocabulary/new/jump-in-the-car.svg",
    "alt": "「jump in the car」を表すシーン。車に乗って運転している人。",
    "caption": "「jump in the car」＝車に飛び乗る。車に乗って、遅れていますよ。"
  },
  "do-it-yourself": {
    "src": "images/vocabulary/new/do-it-yourself.svg",
    "alt": "家で木の棚を自分で組み立てる人が、板やねじを床に並べるイラスト。",
    "caption": "誰かに頼まず、作ったり直したりすることが do it yourself「自分でやる」です。"
  },
  "get-a-raise": {
    "src": "images/vocabulary/new/get-a-raise.svg",
    "alt": "受け取った給与明細の上で、同じ仕事の前回より今回の硬貨が多くなるイラスト。",
    "caption": "仕事の給料が上がることが get a raise「昇給する」です。"
  },
  "a-breath-of-fresh-air": {
    "src": "images/vocabulary/new/a-breath-of-fresh-air.svg",
    "alt": "緑の丘の小道で、散歩中の人が目を閉じて両腕を広げ、そよ風を受けているイラスト。",
    "caption": "散歩に出て気持ちが晴れるように、a breath of fresh air は「気分を一新させるもの」を表します。"
  },
  "im-not-feeling-well": {
    "src": "images/vocabulary/new/im-not-feeling-well.svg",
    "alt": "朝日が差す寝室で、気分が悪そうな人が布団を掛けたまま、片手を額に当てているイラスト。",
    "caption": "朝から体の調子が悪いと伝えるとき、i'm not feeling well は「気分がよくない」と言う表現です。"
  },
  "read-music": {
    "src": "images/vocabulary/new/read-music.svg",
    "alt": "「read music」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「read music」＝楽譜を読む。楽譜を読めますか。"
  },
  "at-weekends": {
    "src": "images/vocabulary/new/at-weekends.svg",
    "alt": "「at weekends」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「at weekends」＝週末に。その店は週末に混む。"
  },
  "throw-away-the-trash": {
    "src": "images/vocabulary/new/throw-away-the-trash.svg",
    "alt": "「throw away the trash」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「throw away the trash」＝ゴミを捨てる。ゴミを捨ててください。"
  },
  "a-set-menu": {
    "src": "images/vocabulary/new/a-set-menu.svg",
    "alt": "一枚のトレーにメイン料理、スープ、デザートが並び、そばのメニューにも同じ三品が載っているイラスト。",
    "caption": "メイン料理にスープやデザートが組み合わさった a set menu は「セットメニュー」です。"
  },
  "confirm-the-order": {
    "src": "images/vocabulary/new/confirm-the-order.svg",
    "alt": "ノートパソコンの注文内容にチェックを入れ、箱の印が付いた確認メールを送るイラスト。",
    "caption": "内容が正しいことを確認して注文を成立させるとき、confirm the order は「注文を確定する」です。"
  },
  "drive-carefully": {
    "src": "images/vocabulary/new/drive-carefully.svg",
    "alt": "「drive carefully」を表すシーン。車に乗って運転している人。",
    "caption": "「drive carefully」＝注意深く運転する。今夜は注意深く運転してください。"
  },
  "a-do-it-yourself-project": {
    "src": "images/vocabulary/new/a-do-it-yourself-project.svg",
    "alt": "「a do-it-yourself project」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「a do-it-yourself project」＝日曜大工の計画。これは日曜大工の計画です。"
  },
  "get-a-promotion": {
    "src": "images/vocabulary/new/get-a-promotion.svg",
    "alt": "仕事机の横の階段を上がった会社員が、新しい役職を表すバッジに手を伸ばすイラスト。",
    "caption": "職場で今より上の役職に就くことが get a promotion「昇進する」です。"
  },
  "feel-alive": {
    "src": "images/vocabulary/new/feel-alive.svg",
    "alt": "音楽に合わせて踊る人が、笑顔で両腕を伸ばし、片脚を跳ね上げているイラスト。",
    "caption": "踊るときのように、心も体も弾んで活力がわくことが feel alive「生き生きと感じる」です。"
  },
  "im-on-a-tight-schedule": {
    "src": "images/vocabulary/new/im-on-a-tight-schedule.svg",
    "alt": "予定の札が隙間なく並ぶ一日の予定表の前で、人が書類を抱えながら腕時計を見ているイラスト。",
    "caption": "時間にほとんど余裕がないほど予定が続くとき、i'm on a tight schedule は「予定が詰まっている」という意味です。"
  },
  "sheet-music": {
    "src": "images/vocabulary/new/sheet-music.svg",
    "alt": "「sheet music」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「sheet music」＝楽譜。彼は楽譜をネットで買いました。"
  },
  "during-the-holidays": {
    "src": "images/vocabulary/new/during-the-holidays.svg",
    "alt": "休暇の日に印が付いたカレンダーの横で、旅行かばんを持った人が、飾りと雪のある家の戸口で家族に迎えられるイラスト。",
    "caption": "休暇の期間に家族を訪ねるときのように、during the holidays は「休暇中に」です。"
  },
  "pick-up-the-toys": {
    "src": "images/vocabulary/new/pick-up-the-toys.svg",
    "alt": "「pick up the toys」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「pick up the toys」＝おもちゃを拾い集める。子供たちはおもちゃを拾い集めた。"
  },
  "without-onions": {
    "src": "images/vocabulary/new/without-onions.svg",
    "alt": "皿に盛ったバーガーの横で、別皿の玉ねぎの輪切りが赤い斜線で除かれているイラスト。",
    "caption": "料理に玉ねぎを入れないように頼むときに、without onions は「玉ねぎ抜きで」という意味で使います。"
  },
  "return-shipping": {
    "src": "images/vocabulary/new/return-shipping.svg",
    "alt": "「return shipping」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「return shipping」＝返品送料。返品送料は無料です。"
  },
  "take-a-wrong-turn": {
    "src": "images/vocabulary/new/take-a-wrong-turn.svg",
    "alt": "「take a wrong turn」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「take a wrong turn」＝曲がる道を間違える。私たちは橋の近くで道を間違えました。"
  },
  "come-loose": {
    "src": "images/vocabulary/new/come-loose.svg",
    "alt": "「come loose」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「come loose」＝緩む。取っ手がまた緩みました。"
  },
  "take-a-vacation": {
    "src": "images/vocabulary/new/take-a-vacation.svg",
    "alt": "「take a vacation」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「take a vacation」＝休暇を取る。私たちは夏に休暇を取った。"
  },
  "enjoy-life": {
    "src": "images/vocabulary/new/enjoy-life.svg",
    "alt": "「enjoy life」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「enjoy life」＝人生を楽しむ。彼女は本当に人生を楽しんでいます。"
  },
  "i-have-a-prior-engagement": {
    "src": "images/vocabulary/new/i-have-a-prior-engagement.svg",
    "alt": "夜のパーティーに誘われた人が、先に別の予定を入れたカレンダーの枠を示しているイラスト。",
    "caption": "誘いを受けた日や時間にすでに別の約束があるとき、i have a prior engagement は「先約がある」と伝える表現です。"
  },
  "music-school": {
    "src": "images/vocabulary/new/music-school.svg",
    "alt": "「music school」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「music school」＝音楽学校。彼女は音楽学校で学んでいます。"
  },
  "after-a-while": {
    "src": "images/vocabulary/new/after-a-while.svg",
    "alt": "時計の針が進む間に、頭を押さえていた人が痛みから解放され、笑顔になるイラスト。",
    "caption": "少し時間がたって痛みが引いたときのように、after a while は「しばらくして」です。"
  },
  "put-away-the-groceries": {
    "src": "images/vocabulary/new/put-away-the-groceries.svg",
    "alt": "「put away the groceries」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put away the groceries」＝食料品をしまう。彼は手早く食料品をしまった。"
  },
  "no-dairy-products": {
    "src": "images/vocabulary/new/no-dairy-products.svg",
    "alt": "牛乳パック、チーズ、バターが赤い斜線で除かれ、横に野菜料理が用意されているイラスト。",
    "caption": "牛乳やチーズ、バターを入れないように頼むとき、no dairy products は「乳製品なし」と伝える表現です。"
  },
  "damaged-goods": {
    "src": "images/vocabulary/new/damaged-goods.svg",
    "alt": "角がつぶれた配送箱の中に、ひびが入って欠けた皿が収まっているイラスト。",
    "caption": "輸送などで壊れたり傷が付いたりした商品が damaged goods「破損品」です。"
  },
  "follow-the-road": {
    "src": "images/vocabulary/new/follow-the-road.svg",
    "alt": "丘や木の間を曲がる一本道を、車がカーブに沿って進んでいくイラスト。",
    "caption": "分かれ道へそれず、見えている道の続きに沿って進む follow the road は「道なりに進む」です。"
  },
  "put-back-the-drawer": {
    "src": "images/vocabulary/new/put-back-the-drawer.svg",
    "alt": "「put back the drawer」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「put back the drawer」＝引き出しを戻す。引き出しを戻してください。"
  },
  "retire-from-work": {
    "src": "images/vocabulary/new/retire-from-work.svg",
    "alt": "「retire from work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「retire from work」＝仕事を引退する。父は早めに仕事を引退した。"
  },
  "feel-sad": {
    "src": "images/vocabulary/new/feel-sad.svg",
    "alt": "「feel sad」を表すシーン。雨雲の下で、涙を流している人。",
    "caption": "「feel sad」＝悲しい。その知らせに悲しいです。"
  },
  "ill-take-a-pass": {
    "src": "images/vocabulary/new/ill-take-a-pass.svg",
    "alt": "「i'll take a pass」を表すシーン。手のひらを前に出して、断っている人。",
    "caption": "「i'll take a pass」＝遠慮しておきます。今夜はデザートを遠慮しておきます。"
  },
  "music-teacher": {
    "src": "images/vocabulary/new/music-teacher.svg",
    "alt": "「music teacher」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「music teacher」＝音楽の先生。私たちの音楽の先生はとても優しいです。"
  },
  "day-by-day": {
    "src": "images/vocabulary/new/day-by-day.svg",
    "alt": "「day by day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「day by day」＝日ごとに。彼の健康は日ごとに良くなった。"
  },
  "hang-up-ones-coat": {
    "src": "images/vocabulary/new/hang-up-ones-coat.svg",
    "alt": "「hang up one's coat」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「hang up one's coat」＝コートを掛ける。彼女はドアのそばにコートを掛けた。"
  },
  "a-vegetarian-dish": {
    "src": "images/vocabulary/new/a-vegetarian-dish.svg",
    "alt": "「a vegetarian dish」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「a vegetarian dish」＝ベジタリアン料理。ベジタリアン料理はありますか。"
  },
  "faulty-item": {
    "src": "images/vocabulary/new/faulty-item.svg",
    "alt": "買ったばかりの卓上ランプをコンセントにつないでスイッチを押しても、電球が灯らず消えたままのイラスト。",
    "caption": "外見がきれいでも、故障や欠陥があって正常に使えない商品は faulty item「不良品」です。"
  },
  "at-the-roundabout": {
    "src": "images/vocabulary/new/at-the-roundabout.svg",
    "alt": "車が複数の出口のある円形の交差点に入り、中央の島を回っているイラスト。",
    "caption": "at the roundabout は「ロータリーで」。円形の交差点を回り、目的の出口へ進むときに使います。"
  },
  "put-up-the-picture": {
    "src": "images/vocabulary/new/put-up-the-picture.svg",
    "alt": "「put up the picture」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「put up the picture」＝絵を掛ける。彼は自分で絵を掛けました。"
  },
  "stay-late-at-work": {
    "src": "images/vocabulary/new/stay-late-at-work.svg",
    "alt": "「stay late at work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「stay late at work」＝遅くまで職場に残る。昨日は遅くまで職場に残った。"
  },
  "feel-down": {
    "src": "images/vocabulary/new/feel-down.svg",
    "alt": "人がバス停のベンチでうなだれ、手に持った書類を見つめて落ち込んでいるイラスト。",
    "caption": "物事がうまくいかず、気持ちが沈む日に使う feel down は「落ち込んでいる」です。"
  },
  "thats-not-for-me": {
    "src": "images/vocabulary/new/thats-not-for-me.svg",
    "alt": "「that's not for me」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「that's not for me」＝私には合わない。それは私には合わないんです。"
  },
  "a-piece-of-music": {
    "src": "images/vocabulary/new/a-piece-of-music.svg",
    "alt": "「a piece of music」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「a piece of music」＝1曲、楽曲。これは美しい楽曲です。"
  },
  "step-by-step": {
    "src": "images/vocabulary/new/step-by-step.svg",
    "alt": "組み立て図を見ながら、積み木を下から二段、三段と順番に積んでいくイラスト。",
    "caption": "新しいことを順序どおり一段階ずつ進める step by step は「一歩ずつ」です。"
  },
  "turn-on-the-light": {
    "src": "images/vocabulary/new/turn-on-the-light.svg",
    "alt": "「turn on the light」を表すシーン。大きな目とスポットライトで、注意を向けている場面。",
    "caption": "「turn on the light」＝電気をつける。電気をつけてください。"
  },
  "gluten-free-food": {
    "src": "images/vocabulary/new/gluten-free-food.svg",
    "alt": "「gluten-free food」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「gluten-free food」＝グルテンフリーの食べ物。そのグルテンフリーの食べ物は安全ですか。"
  },
  "under-warranty": {
    "src": "images/vocabulary/new/under-warranty.svg",
    "alt": "スマートフォンのそばに保証書があり、カレンダーの現在の位置が保証の期限より手前にあるイラスト。",
    "caption": "買った品物に対する保証がまだ有効なことが under warranty「保証期間中で」です。"
  },
  "at-the-crossroads": {
    "src": "images/vocabulary/new/at-the-crossroads.svg",
    "alt": "四方向に道路が伸びる交差点で、車が右に曲がる進路を矢印で示したイラスト。",
    "caption": "四方向に道が交わる場所で曲がるときなどに使う at the crossroads は「交差点で」です。"
  },
  "take-down-the-picture": {
    "src": "images/vocabulary/new/take-down-the-picture.svg",
    "alt": "「take down the picture」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「take down the picture」＝絵を下ろす。私たちは絵を下ろしました。"
  },
  "take-on-staff": {
    "src": "images/vocabulary/new/take-on-staff.svg",
    "alt": "「take on staff」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「take on staff」＝従業員を雇う。その店は新しい従業員を雇った。"
  },
  "feel-blue": {
    "src": "images/vocabulary/new/feel-blue.svg",
    "alt": "雪が降る窓辺で、マグカップを手にした人が目を伏せ、静かに外を眺めているイラスト。",
    "caption": "冬の日に気分が沈むときなどの feel blue は「憂うつだ」という意味です。"
  },
  "im-afraid-not": {
    "src": "images/vocabulary/new/im-afraid-not.svg",
    "alt": "映画の券を差し出した友人に、別の予定が入ったカレンダーを見せ、申し訳なさそうに断る人のイラスト。",
    "caption": "誘いを受けられないときに、i'm afraid not は「残念ながら無理です」とやわらかく断る表現です。"
  },
  "catchy-tune": {
    "src": "images/vocabulary/new/catchy-tune.svg",
    "alt": "「catchy tune」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「catchy tune」＝耳に残る曲。それは本当に耳に残る曲です。"
  },
  "one-at-a-time": {
    "src": "images/vocabulary/new/one-at-a-time.svg",
    "alt": "「one at a time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「one at a time」＝一度に一つずつ。一度に一人ずつ入ってください。"
  },
  "turn-off-the-light": {
    "src": "images/vocabulary/new/turn-off-the-light.svg",
    "alt": "「turn off the light」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「turn off the light」＝電気を消す。彼は電気を消して眠った。"
  },
  "on-the-side": {
    "src": "images/vocabulary/new/on-the-side.svg",
    "alt": "「on the side」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「on the side」＝別添えで。ソースは別添えにしてください。"
  },
  "complain-about": {
    "src": "images/vocabulary/new/complain-about.svg",
    "alt": "レストランの客が、長く待っても料理が来ないことを空の皿と腕時計を示しながら店員に訴えるイラスト。",
    "caption": "サービスなど不満を感じたことについて苦情を伝える complain about は「〜について苦情を言う」です。"
  },
  "stop-sign": {
    "src": "images/vocabulary/new/stop-sign.svg",
    "alt": "「stop sign」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「stop sign」＝一時停止の標識。彼は一時停止の標識を無視しました。"
  },
  "turn-down-the-heat": {
    "src": "images/vocabulary/new/turn-down-the-heat.svg",
    "alt": "「turn down the heat」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「turn down the heat」＝暖房を弱くする。暖房を弱くしてください。"
  },
  "lay-off-workers": {
    "src": "images/vocabulary/new/lay-off-workers.svg",
    "alt": "「lay off workers」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「lay off workers」＝従業員を解雇する。会社は10人の従業員を解雇した。"
  },
  "feel-lonely": {
    "src": "images/vocabulary/new/feel-lonely.svg",
    "alt": "「feel lonely」を表すシーン。雨雲の下で、涙を流している人。",
    "caption": "「feel lonely」＝さびしい。彼女は夜さびしくなります。"
  },
  "unfortunately-i-cant": {
    "src": "images/vocabulary/new/unfortunately-i-cant.svg",
    "alt": "会議の招待が表示された画面の前で、人が申し訳なさそうに手のひらを出し、すでに埋まった予定を示すイラスト。",
    "caption": "都合がつかず、会議などに出られないときに、unfortunately i can't は「あいにくできません」と伝える表現です。"
  },
  "top-the-charts": {
    "src": "images/vocabulary/new/top-the-charts.svg",
    "alt": "新曲を表すレコードがランキングの一番高い段に載り、金色の冠がその上に輝いているイラスト。",
    "caption": "曲などがランキングで一位になることが top the charts「チャートの首位に立つ」です。"
  },
  "one-by-one": {
    "src": "images/vocabulary/new/one-by-one.svg",
    "alt": "教室の扉から、生徒が間隔を空け、一人ずつ列になって廊下へ出ていくイラスト。",
    "caption": "人や物をまとめず順に一つずつ扱う one by one は「一つずつ」「一人ずつ」です。"
  },
  "switch-on-the-television": {
    "src": "images/vocabulary/new/switch-on-the-television.svg",
    "alt": "「switch on the television」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「switch on the television」＝テレビをつける。彼女はニュースのためにテレビをつけた。"
  },
  "well-done": {
    "src": "images/vocabulary/new/well-done.svg",
    "alt": "皿の上のステーキが切り分けられ、断面まで均一な茶色に焼けているイラスト。",
    "caption": "ステーキを中心までしっかり焼いてほしいとき、well done は「よく焼きで」です。"
  },
  "speak-to-the-manager": {
    "src": "images/vocabulary/new/speak-to-the-manager.svg",
    "alt": "「speak to the manager」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「speak to the manager」＝店長と話す。店長と話したいのですが。"
  },
  "road-works": {
    "src": "images/vocabulary/new/road-works.svg",
    "alt": "「road works」を表すシーン。車に乗って運転している人。",
    "caption": "「road works」＝道路工事。道路工事で私たちの旅が遅れました。"
  },
  "the-heating-doesnt-work": {
    "src": "images/vocabulary/new/the-heating-doesnt-work.svg",
    "alt": "「the heating doesn't work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「the heating doesn't work」＝暖房が動かない。私の部屋は暖房が動きません。"
  },
  "do-business": {
    "src": "images/vocabulary/new/do-business.svg",
    "alt": "「do business」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「do business」＝取引する。私たちはよく彼らと取引する。"
  },
  "be-in-low-spirits": {
    "src": "images/vocabulary/new/be-in-low-spirits.svg",
    "alt": "人が食卓で頬杖をつき、手付かずの朝食の前で肩を落としているイラスト。",
    "caption": "気持ちが沈み、いつもの元気が出ない状態を表す be in low spirits は「元気がない」です。"
  },
  "i-wish-i-could": {
    "src": "images/vocabulary/new/i-wish-i-could.svg",
    "alt": "山歩きに誘われた人が山の景色を思い浮かべながら、包帯を巻いた足を示しているイラスト。",
    "caption": "できれば応じたい気持ちはあるものの、事情があってできないときの i wish i could は「できればそうしたい」です。"
  },
  "music-career": {
    "src": "images/vocabulary/new/music-career.svg",
    "alt": "「music career」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「music career」＝音楽のキャリア。彼は若くして音楽のキャリアを始めました。"
  },
  "little-by-little": {
    "src": "images/vocabulary/new/little-by-little.svg",
    "alt": "同じ山並みの空が、深い青から薄紫、朝焼けへと順に明るくなっていくイラスト。",
    "caption": "夜明けの空の色が徐々に変わるように、little by little は「少しずつ」という意味です。"
  },
  "switch-off-the-television": {
    "src": "images/vocabulary/new/switch-off-the-television.svg",
    "alt": "「switch off the television」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「switch off the television」＝テレビを消す。テレビを消してください。"
  },
  "medium-rare-steak": {
    "src": "images/vocabulary/new/medium-rare-steak.svg",
    "alt": "外側に焼き色が付いた厚切りのステーキを切り、中心が赤みを帯びた断面を見せているイラスト。",
    "caption": "表面には焼き色が付き、中心に赤みが残る焼き加減のステーキが medium-rare steak「ミディアムレアのステーキ」です。"
  },
  "make-a-complaint": {
    "src": "images/vocabulary/new/make-a-complaint.svg",
    "alt": "壊れた品物を机の脇に置き、起きた問題についての苦情を用紙に書いているイラスト。",
    "caption": "商品やサービスの問題を正式に伝える make a complaint は「苦情を言う」です。書面で伝える場合にも使います。"
  },
  "driving-test": {
    "src": "images/vocabulary/new/driving-test.svg",
    "alt": "「driving test」を表すシーン。車に乗って運転している人。",
    "caption": "「driving test」＝運転免許試験。彼女は運転免許試験に合格しました。"
  },
  "the-power-goes-out": {
    "src": "images/vocabulary/new/the-power-goes-out.svg",
    "alt": "嵐の中で稲妻が光り、明かりが点いていた建物の窓が一斉に暗くなるイラスト。",
    "caption": "電気の供給が途切れて灯りなどが消えることを、the power goes out は「停電する」と表します。"
  },
  "reach-an-agreement": {
    "src": "images/vocabulary/new/reach-an-agreement.svg",
    "alt": "確認の印が入った取り決めの書類の上で、向かい合う二人が握手しているイラスト。",
    "caption": "話し合った結果、双方が同じ条件に同意することが reach an agreement「合意に達する」です。"
  },
  "cry-your-eyes-out": {
    "src": "images/vocabulary/new/cry-your-eyes-out.svg",
    "alt": "「cry your eyes out」を表すシーン。雨雲の下で、涙を流している人。",
    "caption": "「cry your eyes out」＝ひどく泣く。彼女はひどく泣きました。"
  },
  "lets-do-it-another-day": {
    "src": "images/vocabulary/new/lets-do-it-another-day.svg",
    "alt": "「let's do it another day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「let's do it another day」＝また別の日にしよう。代わりにまた別の日にしよう。"
  },
  "fan-base": {
    "src": "images/vocabulary/new/fan-base.svg",
    "alt": "ステージの歌手に向けて、大勢のファンが同じ星の印を掲げて応援しているイラスト。",
    "caption": "歌手を好きで応援し続ける人たちの集まりが fan base「ファン層」です。"
  },
  "bit-by-bit": {
    "src": "images/vocabulary/new/bit-by-bit.svg",
    "alt": "話し手のそばの三つの吹き出しで、家、木、そこへ向かう人が順に増え、聞き手が話に耳を傾けるイラスト。",
    "caption": "話の内容を小さく区切ってだんだん明かすように、bit by bit は「少しずつ」です。"
  },
  "turn-up-the-heat": {
    "src": "images/vocabulary/new/turn-up-the-heat.svg",
    "alt": "「turn up the heat」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「turn up the heat」＝暖房を強める。彼は今朝暖房を強めた。"
  },
  "no-added-sugar": {
    "src": "images/vocabulary/new/no-added-sugar.svg",
    "alt": "オレンジが付いた飲み物のボトルの横に、砂糖を注ぎ足さないことを示す赤い斜線があるイラスト。",
    "caption": "もとの材料に含まれる甘みとは別に砂糖を加えていないことを示す no added sugar は「砂糖不使用」です。"
  },
  "swap-for-another": {
    "src": "images/vocabulary/new/swap-for-another.svg",
    "alt": "「swap for another」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「swap for another」＝別のものと交換する。別の色と交換できますか。"
  },
  "back-seat": {
    "src": "images/vocabulary/new/back-seat.svg",
    "alt": "横から車内を見た図で、運転席の後ろにある後部座席に子ども二人が座っているイラスト。",
    "caption": "車の前の席より後ろにある back seat は「後部座席」です。"
  },
  "turn-on-the-tap": {
    "src": "images/vocabulary/new/turn-on-the-tap.svg",
    "alt": "「turn on the tap」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「turn on the tap」＝蛇口をひねる。蛇口をゆっくりひねってください。"
  },
  "break-a-contract": {
    "src": "images/vocabulary/new/break-a-contract.svg",
    "alt": "「break a contract」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「break a contract」＝契約を破る。彼は去年契約を破った。"
  },
  "feel-like-crying": {
    "src": "images/vocabulary/new/feel-like-crying.svg",
    "alt": "「feel like crying」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「feel like crying」＝泣きたい気分だ。今は泣きたい気分です。"
  },
  "im-booked-up": {
    "src": "images/vocabulary/new/im-booked-up.svg",
    "alt": "電話に出た人が、数日先まで予約の枠がすべて埋まった予定表を指しているイラスト。",
    "caption": "予約や予定で空きがなく、別の予定を入れられない状態を i'm booked up は「予定が埋まっている」と表します。"
  },
  "street-performer": {
    "src": "images/vocabulary/new/street-performer.svg",
    "alt": "屋外の広場でギターを弾きながら歌う人を通行人が取り囲み、足元のケースに硬貨が入っているイラスト。",
    "caption": "路上や広場で音楽や芸を披露する人が street performer「大道芸人」です。"
  },
  "time-after-time": {
    "src": "images/vocabulary/new/time-after-time.svg",
    "alt": "「time after time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「time after time」＝何度も。彼女は何度も同じ失敗をした。"
  },
  "turn-down-the-volume": {
    "src": "images/vocabulary/new/turn-down-the-volume.svg",
    "alt": "「turn down the volume」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「turn down the volume」＝音量を下げる。音量を下げてもらえますか。"
  },
  "an-allergy-to-nuts": {
    "src": "images/vocabulary/new/an-allergy-to-nuts.svg",
    "alt": "菓子の袋に描かれたナッツを見て手を止めた人のそばに、ナッツを避ける印が示されているイラスト。",
    "caption": "ナッツ類を食べるとアレルギー反応が起きることを an allergy to nuts「ナッツアレルギー」といいます。"
  },
  "refund-the-money": {
    "src": "images/vocabulary/new/refund-the-money.svg",
    "alt": "「refund the money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「refund the money」＝お金を返金する。店はお金を返金しました。"
  },
  "front-seat": {
    "src": "images/vocabulary/new/front-seat.svg",
    "alt": "「front seat」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「front seat」＝助手席。私は助手席に座りました。"
  },
  "turn-off-the-tap": {
    "src": "images/vocabulary/new/turn-off-the-tap.svg",
    "alt": "「turn off the tap」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「turn off the tap」＝蛇口を閉める。蛇口をしっかり閉めてください。"
  },
  "meet-a-target": {
    "src": "images/vocabulary/new/meet-a-target.svg",
    "alt": "「meet a target」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「meet a target」＝目標を達成する。私たちは売上目標を楽に達成した。"
  },
  "burst-into-tears": {
    "src": "images/vocabulary/new/burst-into-tears.svg",
    "alt": "「burst into tears」を表すシーン。雨雲の下で、涙を流している人。",
    "caption": "「burst into tears」＝突然泣き出す。彼女はすぐに突然泣き出しました。"
  },
  "i-cant-spare-the-time": {
    "src": "images/vocabulary/new/i-cant-spare-the-time.svg",
    "alt": "「i can't spare the time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「i can't spare the time」＝時間を割けない。今週は時間を割けない。"
  },
  "go-to-karaoke": {
    "src": "images/vocabulary/new/go-to-karaoke.svg",
    "alt": "「go to karaoke」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to karaoke」＝カラオケに行く。夕食後カラオケに行きました。"
  },
  "again-and-again": {
    "src": "images/vocabulary/new/again-and-again.svg",
    "alt": "同じ手紙を何度も開くように、手にした一通の手紙の周りを何本もの矢印が回っているイラスト。",
    "caption": "同じ手紙をくり返し読むように、again and again は「何度も」です。"
  },
  "open-the-window": {
    "src": "images/vocabulary/new/open-the-window.svg",
    "alt": "晴れた日に窓の取っ手を持って窓を開け、外から風が入り込むイラスト。",
    "caption": "部屋に風を通したいときなどの open the window は「窓を開ける」です。"
  },
  "hold-the-salt": {
    "src": "images/vocabulary/new/hold-the-salt.svg",
    "alt": "料理を出す人がソルトシェーカーを持ち上げると、客が手を差し出して塩を足さないように頼むイラスト。",
    "caption": "料理に塩を加えないようお願いするときの hold the salt は「塩を控えめにする」といった意味で使われます。"
  },
  "store-credit": {
    "src": "images/vocabulary/new/store-credit.svg",
    "alt": "「store credit」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「store credit」＝店の利用券。代わりに店の利用券を提示しました。"
  },
  "check-the-oil": {
    "src": "images/vocabulary/new/check-the-oil.svg",
    "alt": "ボンネットを開けた車のエンジンのそばで、人が引き抜いたオイルゲージを目で確認しているイラスト。",
    "caption": "車のエンジンオイルの量や状態を確認するとき、check the oil は「オイルを点検する」です。"
  },
  "turn-on-the-lights": {
    "src": "images/vocabulary/new/turn-on-the-lights.svg",
    "alt": "「turn on the lights」を表すシーン。大きな目とスポットライトで、注意を向けている場面。",
    "caption": "「turn on the lights」＝電気をつける。彼女は電気をつけました。"
  },
  "set-a-goal": {
    "src": "images/vocabulary/new/set-a-goal.svg",
    "alt": "「set a goal」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「set a goal」＝目標を設定する。彼女は今年の目標を設定した。"
  },
  "be-upset-about": {
    "src": "images/vocabulary/new/be-upset-about.svg",
    "alt": "「be upset about」を表すシーン。腕を組んで怒り、頭から湯気が立っている人。",
    "caption": "「be upset about」＝〜に動揺している。彼は試験のことで動揺しています。"
  },
  "excuse-me-for-declining": {
    "src": "images/vocabulary/new/excuse-me-for-declining.svg",
    "alt": "「excuse me for declining」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「excuse me for declining」＝お断りしてすみません。こんなに遅くお断りしてすみません。"
  },
  "sing-karaoke": {
    "src": "images/vocabulary/new/sing-karaoke.svg",
    "alt": "「sing karaoke」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「sing karaoke」＝カラオケで歌う。彼はカラオケで歌うのが大好きです。"
  },
  "over-and-over-again": {
    "src": "images/vocabulary/new/over-and-over-again.svg",
    "alt": "楽譜を広げた歌い手たちが、同じ短い節をくり返し歌う様子を循環する音符で表したイラスト。",
    "caption": "歌の練習などで同じことを繰り返し行う over and over again は「何度も繰り返し」です。"
  },
  "close-the-window": {
    "src": "images/vocabulary/new/close-the-window.svg",
    "alt": "月が見える夜に、開いていた窓の取っ手を引き寄せ、枠に窓を閉じ合わせるイラスト。",
    "caption": "夜になって部屋の窓を閉じるときなどの close the window は「窓を閉める」です。"
  },
  "enjoy-your-meal": {
    "src": "images/vocabulary/new/enjoy-your-meal.svg",
    "alt": "「enjoy your meal」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「enjoy your meal」＝どうぞごゆっくり。皆さん、どうぞごゆっくりお召し上がりください。"
  },
  "shopping-spree": {
    "src": "images/vocabulary/new/shopping-spree.svg",
    "alt": "「shopping spree」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shopping spree」＝買い物ざんまい。彼女は買い物ざんまいに出かけました。"
  },
  "flat-tyre": {
    "src": "images/vocabulary/new/flat-tyre.svg",
    "alt": "「flat tyre」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「flat tyre」＝パンクしたタイヤ。私たちは途中でパンクしました。"
  },
  "turn-off-the-lights": {
    "src": "images/vocabulary/new/turn-off-the-lights.svg",
    "alt": "「turn off the lights」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「turn off the lights」＝電気を消す。出る前に電気を消してください。"
  },
  "achieve-a-goal": {
    "src": "images/vocabulary/new/achieve-a-goal.svg",
    "alt": "「achieve a goal」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「achieve a goal」＝目標を達成する。彼はついに目標を達成した。"
  },
  "feel-hurt": {
    "src": "images/vocabulary/new/feel-hurt.svg",
    "alt": "きつい言葉を受けて胸に手を当て、目を伏せた人のそばに、ひびの入ったハートが浮かぶイラスト。",
    "caption": "人の言葉や振る舞いで心が傷つくとき、feel hurt は「傷ついた気持ちになる」です。"
  },
  "id-rather-not": {
    "src": "images/vocabulary/new/id-rather-not.svg",
    "alt": "「i'd rather not」を表すシーン。手のひらを前に出して、断っている人。",
    "caption": "「i'd rather not」＝遠慮したい。今夜は出かけたくないんです。"
  },
  "watch-a-film": {
    "src": "images/vocabulary/new/watch-a-film.svg",
    "alt": "映画館の客席から、丘と自転車が映る大きなスクリーンを二人が見つめているイラスト。",
    "caption": "映画館や家で映画を楽しむ watch a film は「映画を観る」です。"
  },
  "on-and-on": {
    "src": "images/vocabulary/new/on-and-on.svg",
    "alt": "時計の針が何度も進んでも会議の話が続き、出席者が疲れた顔で聞いているイラスト。",
    "caption": "話や会議などがいつまでも長く続くことを、on and on は「延々と」と表します。"
  },
  "lock-up-the-house": {
    "src": "images/vocabulary/new/lock-up-the-house.svg",
    "alt": "「lock up the house」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「lock up the house」＝家の鍵をかける。彼は出かける前に家の鍵をかけた。"
  },
  "dig-in": {
    "src": "images/vocabulary/new/dig-in.svg",
    "alt": "「dig in」を表すシーン。旗を立て、前へ進む矢印が示されている場面。",
    "caption": "「dig in」＝食べ始める。料理ができたので食べ始めてください。"
  },
  "spend-a-fortune": {
    "src": "images/vocabulary/new/spend-a-fortune.svg",
    "alt": "家具売り場のテーブルに札束と硬貨がいくつも積まれ、奥にソファと照明が並ぶイラスト。",
    "caption": "家具をそろえるのに多額のお金を払うように、spend a fortune は「大金を使う」です。"
  },
  "give-me-a-lift": {
    "src": "images/vocabulary/new/give-me-a-lift.svg",
    "alt": "「give me a lift」を表すシーン。車に乗って運転している人。",
    "caption": "「give me a lift」＝車に乗せてくれる。家まで車に乗せてくれますか。"
  },
  "switch-on-the-fan": {
    "src": "images/vocabulary/new/switch-on-the-fan.svg",
    "alt": "「switch on the fan」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「switch on the fan」＝扇風機をつける。彼は扇風機をつけました。"
  },
  "work-toward-a-goal": {
    "src": "images/vocabulary/new/work-toward-a-goal.svg",
    "alt": "「work toward a goal」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work toward a goal」＝目標に向けて努力する。私たちは共通の目標に向けて努力する。"
  },
  "feel-angry": {
    "src": "images/vocabulary/new/feel-angry.svg",
    "alt": "「feel angry」を表すシーン。腕を組んで怒り、頭から湯気が立っている人。",
    "caption": "「feel angry」＝怒っている。それを聞くと腹が立ちます。"
  },
  "thank-you-for-your-help": {
    "src": "images/vocabulary/new/thank-you-for-your-help.svg",
    "alt": "「thank you for your help」を表すシーン。箱を運ぶ人に手を貸している場面。",
    "caption": "「thank you for your help」＝助けてくれてありがとう。昨日は助けてくれてありがとう。"
  },
  "go-to-the-cinema": {
    "src": "images/vocabulary/new/go-to-the-cinema.svg",
    "alt": "「go to the cinema」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to the cinema」＝映画館に行く。今夜映画館に行きましょう。"
  },
  "in-no-time": {
    "src": "images/vocabulary/new/in-no-time.svg",
    "alt": "「in no time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「in no time」＝あっという間に。ケーキはあっという間になくなった。"
  },
  "adjust-the-thermostat": {
    "src": "images/vocabulary/new/adjust-the-thermostat.svg",
    "alt": "窓の外に月が見える部屋で、壁のサーモスタットのつまみを手で回すイラスト。",
    "caption": "寝る前に暖房の設定温度を変えるように、adjust the thermostat は「サーモスタットを調整する」です。"
  },
  "take-a-bite": {
    "src": "images/vocabulary/new/take-a-bite.svg",
    "alt": "「take a bite」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「take a bite」＝一口食べる。彼女はケーキを一口食べました。"
  },
  "splash-out-on": {
    "src": "images/vocabulary/new/splash-out-on.svg",
    "alt": "「splash out on」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「splash out on」＝〜に奮発する。私たちは新しいソファに奮発しました。"
  },
  "take-the-wheel": {
    "src": "images/vocabulary/new/take-the-wheel.svg",
    "alt": "車の運転席から、両手でハンドルを握り、フロントガラス越しに道を見ているイラスト。",
    "caption": "運転席でハンドルを握り、運転を引き受けることが take the wheel「ハンドルを握る、運転を代わる」です。"
  },
  "switch-off-the-tv": {
    "src": "images/vocabulary/new/switch-off-the-tv.svg",
    "alt": "「switch off the TV」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「switch off the TV」＝テレビを消す。テレビを消してください。"
  },
  "keep-track-of-time": {
    "src": "images/vocabulary/new/keep-track-of-time.svg",
    "alt": "「keep track of time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「keep track of time」＝時間を管理する。時間を管理してください。"
  },
  "get-angry": {
    "src": "images/vocabulary/new/get-angry.svg",
    "alt": "「get angry」を表すシーン。腕を組んで怒り、頭から湯気が立っている人。",
    "caption": "「get angry」＝怒る。そんなに簡単に怒らないでください。"
  },
  "thanks-a-lot": {
    "src": "images/vocabulary/new/thanks-a-lot.svg",
    "alt": "「thanks a lot」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「thanks a lot」＝どうもありがとう。送ってくれてどうもありがとう。"
  },
  "see-a-play": {
    "src": "images/vocabulary/new/see-a-play.svg",
    "alt": "「see a play」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「see a play」＝芝居を観る。彼らはロンドンで芝居を観ました。"
  },
  "at-times": {
    "src": "images/vocabulary/new/at-times.svg",
    "alt": "「at times」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「at times」＝時には。時にはその仕事は退屈だ。"
  },
  "charge-ones-phone": {
    "src": "images/vocabulary/new/charge-ones-phone.svg",
    "alt": "「charge one's phone」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「charge one's phone」＝スマホを充電する。私は毎晩スマホを充電する。"
  },
  "take-a-sip": {
    "src": "images/vocabulary/new/take-a-sip.svg",
    "alt": "「take a sip」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「take a sip」＝一口飲む。彼は熱い紅茶を一口飲みました。"
  },
  "fork-out-for": {
    "src": "images/vocabulary/new/fork-out-for.svg",
    "alt": "「fork out for」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「fork out for」＝(しぶしぶ)金を出す。私は修理代をしぶしぶ払いました。"
  },
  "road-trip": {
    "src": "images/vocabulary/new/road-trip.svg",
    "alt": "「road trip」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「road trip」＝車での旅行。私たちは去年の夏、車で旅行しました。"
  },
  "plug-in-the-vacuum-cleaner": {
    "src": "images/vocabulary/new/plug-in-the-vacuum-cleaner.svg",
    "alt": "「plug in the vacuum cleaner」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「plug in the vacuum cleaner」＝掃除機のプラグを差す。ここで掃除機のプラグを差してください。"
  },
  "go-to-the-office": {
    "src": "images/vocabulary/new/go-to-the-office.svg",
    "alt": "「go to the office」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to the office」＝オフィスに行く。私は電車でオフィスに行く。"
  },
  "be-angry-with": {
    "src": "images/vocabulary/new/be-angry-with.svg",
    "alt": "「be angry with」を表すシーン。腕を組んで怒り、頭から湯気が立っている人。",
    "caption": "「be angry with」＝〜に腹を立てている。彼女は弟に腹を立てています。"
  },
  "thanks-for-having-me": {
    "src": "images/vocabulary/new/thanks-for-having-me.svg",
    "alt": "「thanks for having me」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「thanks for having me」＝招いてくれてありがとう。今夜は招いてくれてありがとう。"
  },
  "watch-tv": {
    "src": "images/vocabulary/new/watch-tv.svg",
    "alt": "夕食後の居間で、ソファからリモコンをテレビに向けて画面を見ているイラスト。",
    "caption": "居間でテレビの画面を見て番組を楽しむことが watch TV「テレビを見る」です。"
  },
  "in-the-short-term": {
    "src": "images/vocabulary/new/in-the-short-term.svg",
    "alt": "カレンダーの初めの数日だけが枠で囲まれ、その期間に店の商品の値札が上がることを示すイラスト。",
    "caption": "近いうちの短い期間に値段が上がる、といった見通しを話すときに in the short term「短期的には」を使います。"
  },
  "plug-in-the-charger": {
    "src": "images/vocabulary/new/plug-in-the-charger.svg",
    "alt": "「plug in the charger」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「plug in the charger」＝充電器を差し込む。彼はベッドのそばで充電器を差し込んだ。"
  },
  "taste-delicious": {
    "src": "images/vocabulary/new/taste-delicious.svg",
    "alt": "湯気の立つスープをスプーンで味見した人が、目を細めて笑顔になるイラスト。",
    "caption": "スープをひと口味見しておいしいと感じるように、taste delicious は「おいしい味がする」です。"
  },
  "shell-out": {
    "src": "images/vocabulary/new/shell-out.svg",
    "alt": "「shell out」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「shell out」＝大金を払う。彼らはコンサートのチケットに大金を払いました。"
  },
  "traffic-accident": {
    "src": "images/vocabulary/new/traffic-accident.svg",
    "alt": "交差点で青い車とオレンジ色の車がぶつかり、前部がへこんでいるイラスト。",
    "caption": "道路で車などが衝突する事故が traffic accident「交通事故」です。"
  },
  "unplug-the-iron": {
    "src": "images/vocabulary/new/unplug-the-iron.svg",
    "alt": "「unplug the iron」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「unplug the iron」＝アイロンのプラグを抜く。使った後はアイロンのプラグを抜いてください。"
  },
  "sit-at-a-desk": {
    "src": "images/vocabulary/new/sit-at-a-desk.svg",
    "alt": "机の前のいすに腰掛けた人が、開いたノートにペンで書き込むイラスト。",
    "caption": "sit at a desk は「机に向かって座る」です。いすに腰掛けて、机で書いたり作業したりする場面で使います。"
  },
  "lose-your-temper": {
    "src": "images/vocabulary/new/lose-your-temper.svg",
    "alt": "「lose your temper」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「lose your temper」＝かっとなる。彼はまたかっとなりました。"
  },
  "i-appreciate-it": {
    "src": "images/vocabulary/new/i-appreciate-it.svg",
    "alt": "「i appreciate it」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「i appreciate it」＝感謝します。とても感謝しています。"
  },
  "tv-series": {
    "src": "images/vocabulary/new/tv-series.svg",
    "alt": "テレビに映った同じ登場人物の場面が三つの回として並び、続きを示しているイラスト。",
    "caption": "同じ登場人物の物語を複数回に分けて放送する番組が TV series「テレビドラマシリーズ」です。"
  },
  "all-of-a-sudden": {
    "src": "images/vocabulary/new/all-of-a-sudden.svg",
    "alt": "「all of a sudden」を表すシーン。目を丸くして驚き、星が飛び出している人。",
    "caption": "「all of a sudden」＝突然。突然明かりが消えた。"
  },
  "put-the-phone-on-charge": {
    "src": "images/vocabulary/new/put-the-phone-on-charge.svg",
    "alt": "「put the phone on charge」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「put the phone on charge」＝スマホを充電する。彼女はスマホを充電した。"
  },
  "eat-every-bite": {
    "src": "images/vocabulary/new/eat-every-bite.svg",
    "alt": "「eat every bite」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat every bite」＝残さず食べる。子どもたちは残さず食べました。"
  },
  "cough-up": {
    "src": "images/vocabulary/new/cough-up.svg",
    "alt": "「cough up」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「cough up」＝(しぶしぶ)払う。彼はついに渋々お金を払いました。"
  },
  "call-an-ambulance": {
    "src": "images/vocabulary/new/call-an-ambulance.svg",
    "alt": "「call an ambulance」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「call an ambulance」＝救急車を呼ぶ。誰かがすぐに救急車を呼びました。"
  },
  "leave-the-keys": {
    "src": "images/vocabulary/new/leave-the-keys.svg",
    "alt": "玄関の机の上に鍵を置き、かばんを持って室内から出ようとする人のイラスト。",
    "caption": "鍵を持たずにある場所に残して出ることが leave the keys「鍵を置いていく」です。"
  },
  "turn-on-the-computer": {
    "src": "images/vocabulary/new/turn-on-the-computer.svg",
    "alt": "「turn on the computer」を表すシーン。ノートパソコンとWi-Fiの中で、作業している人。",
    "caption": "「turn on the computer」＝パソコンの電源を入れる。9時前にパソコンの電源を入れて。"
  },
  "calm-someone-down": {
    "src": "images/vocabulary/new/calm-someone-down.svg",
    "alt": "「calm someone down」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「calm someone down」＝誰かを落ち着かせる。私は彼をゆっくり落ち着かせました。"
  },
  "im-grateful-for": {
    "src": "images/vocabulary/new/im-grateful-for.svg",
    "alt": "「i'm grateful for」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「i'm grateful for」＝〜に感謝している。あなたの親切に感謝しています。"
  },
  "tv-show": {
    "src": "images/vocabulary/new/tv-show.svg",
    "alt": "テレビの画面の中で、司会者が照明を浴びてマイクを持ち、観客に話しているイラスト。",
    "caption": "司会者が進行するバラエティー番組など、テレビで放送される番組が TV show「テレビ番組」です。"
  },
  "out-of-the-blue": {
    "src": "images/vocabulary/new/out-of-the-blue.svg",
    "alt": "「out of the blue」を表すシーン。目を丸くして驚き、星が飛び出している人。",
    "caption": "「out of the blue」＝突然に、何の前触れもなく。彼女は突然電話をくれた。"
  },
  "turn-off-the-phone": {
    "src": "images/vocabulary/new/turn-off-the-phone.svg",
    "alt": "「turn off the phone」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「turn off the phone」＝スマホの電源を切る。彼は夜にスマホの電源を切る。"
  },
  "have-seconds": {
    "src": "images/vocabulary/new/have-seconds.svg",
    "alt": "食べ終えた皿にカレーをもう一度よそう人のイラスト。",
    "caption": "食べ終わったあと、カレーなどの料理をもう一度取ることが have seconds「おかわりをする」です。"
  },
  "cut-back-on": {
    "src": "images/vocabulary/new/cut-back-on.svg",
    "alt": "「cut back on」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「cut back on」＝〜を減らす。外食を減らしています。"
  },
  "speed-up": {
    "src": "images/vocabulary/new/speed-up.svg",
    "alt": "「speed up」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「speed up」＝加速する。車が急に加速しました。"
  },
  "lose-the-keys": {
    "src": "images/vocabulary/new/lose-the-keys.svg",
    "alt": "「lose the keys」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「lose the keys」＝鍵をなくす。また鍵をなくしました。"
  },
  "print-a-document": {
    "src": "images/vocabulary/new/print-a-document.svg",
    "alt": "「print a document」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「print a document」＝書類を印刷する。この書類を2部印刷してください。"
  },
  "be-fed-up-with": {
    "src": "images/vocabulary/new/be-fed-up-with.svg",
    "alt": "窓の外の工事音が続き、部屋の人が両手で耳をふさいでうんざりした顔をするイラスト。",
    "caption": "騒音が何度も続いてもう耐えられない、と感じるように、be fed up with は「〜にうんざりしている」です。"
  },
  "you-shouldnt-have": {
    "src": "images/vocabulary/new/you-shouldnt-have.svg",
    "alt": "リボンの付いたプレゼントを差し出され、受け取る人が驚いて手を胸に当てるイラスト。",
    "caption": "思いがけない贈り物に感謝しながら「気を使わなくていいのに」と言う表現が you shouldn't have です。"
  },
  "reality-show": {
    "src": "images/vocabulary/new/reality-show.svg",
    "alt": "テレビの中で出場者たちが野外の障害物に挑み、その様子をカメラが撮影しているイラスト。",
    "caption": "実在の参加者が課題に挑戦する様子などを映すテレビ番組が reality show「リアリティ番組」です。"
  },
  "in-a-row": {
    "src": "images/vocabulary/new/in-a-row.svg",
    "alt": "同じチームの三試合が順に並び、三つすべてに勝利を示すトロフィーが添えられているイラスト。",
    "caption": "三試合を一つも落とさず勝つように、同じことが途切れず起きるときに in a row「続けて」を使います。"
  },
  "put-on-pajamas": {
    "src": "images/vocabulary/new/put-on-pajamas.svg",
    "alt": "「put on pajamas」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「put on pajamas」＝パジャマを着る。彼女はお風呂の後パジャマを着た。"
  },
  "a-second-helping": {
    "src": "images/vocabulary/new/a-second-helping.svg",
    "alt": "食卓の人が空の皿を差し出し、もう一人が鍋から新しい一皿分をよそっているイラスト。",
    "caption": "最初の一皿を食べたあとに追加でもらう料理一皿分が a second helping「おかわり」です。"
  },
  "save-up-for": {
    "src": "images/vocabulary/new/save-up-for.svg",
    "alt": "「save up for」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「save up for」＝〜のためにお金をためる。自転車のためにお金をためています。"
  },
  "drive-around-the-city": {
    "src": "images/vocabulary/new/drive-around-the-city.svg",
    "alt": "「drive around the city」を表すシーン。車に乗って運転している人。",
    "caption": "「drive around the city」＝市内を車で回る。私たちは一日中市内を車で回りました。"
  },
  "keep-a-spare-key": {
    "src": "images/vocabulary/new/keep-a-spare-key.svg",
    "alt": "玄関の棚に予備の鍵を保管し、外出する人が別の鍵を持って扉へ向かうイラスト。",
    "caption": "普段使う鍵とは別に、なくしたときに備えて鍵を取っておくことが keep a spare key「合鍵を取っておく」です。"
  },
  "make-copies": {
    "src": "images/vocabulary/new/make-copies.svg",
    "alt": "「make copies」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「make copies」＝コピーを取る。みんなの分のコピーを取れますか。"
  },
  "be-sick-of": {
    "src": "images/vocabulary/new/be-sick-of.svg",
    "alt": "「be sick of」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「be sick of」＝〜に飽き飽きしている。彼女は彼の言い訳に飽き飽きしています。"
  },
  "dont-mention-it": {
    "src": "images/vocabulary/new/dont-mention-it.svg",
    "alt": "落とした手袋を拾って渡す人が、礼を言う相手に笑顔で軽く手を振るイラスト。",
    "caption": "ちょっとした手助けにお礼を言われたとき、don't mention it は「どういたしまして、大したことないよ」という返事です。"
  },
  "video-game": {
    "src": "images/vocabulary/new/video-game.svg",
    "alt": "「video game」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「video game」＝テレビゲーム。彼は毎晩テレビゲームをします。"
  },
  "around-the-clock": {
    "src": "images/vocabulary/new/around-the-clock.svg",
    "alt": "「around the clock」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「around the clock」＝24時間体制で。病院は24時間体制で動いている。"
  },
  "get-into-bed": {
    "src": "images/vocabulary/new/get-into-bed.svg",
    "alt": "「get into bed」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「get into bed」＝ベッドに入る。彼はベッドに入って電気を消した。"
  },
  "eat-in-moderation": {
    "src": "images/vocabulary/new/eat-in-moderation.svg",
    "alt": "「eat in moderation」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat in moderation」＝ほどほどに食べる。ほどほどに食べるようにしてください。"
  },
  "live-within-your-means": {
    "src": "images/vocabulary/new/live-within-your-means.svg",
    "alt": "「live within your means」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「live within your means」＝収入の範囲で暮らす。収入の範囲で暮らすようにして。"
  },
  "turn-left": {
    "src": "images/vocabulary/new/turn-left.svg",
    "alt": "「turn left」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「turn left」＝左に曲がる。橋の後で左に曲がってください。"
  },
  "a-roof-over-your-head": {
    "src": "images/vocabulary/new/a-roof-over-your-head.svg",
    "alt": "「a roof over your head」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「a roof over your head」＝住む場所。誰もが住む場所を必要とします。"
  },
  "use-the-printer": {
    "src": "images/vocabulary/new/use-the-printer.svg",
    "alt": "プリンターのボタンを押した手のそばで、印刷された用紙が排紙口から出てくるイラスト。",
    "caption": "紙に資料を印刷するときのように、use the printer は「プリンターを使う」です。"
  },
  "drive-someone-crazy": {
    "src": "images/vocabulary/new/drive-someone-crazy.svg",
    "alt": "「drive someone crazy」を表すシーン。車に乗って運転している人。",
    "caption": "「drive someone crazy」＝誰かをイライラさせる。その音にはイライラさせられます。"
  },
  "no-worries": {
    "src": "images/vocabulary/new/no-worries.svg",
    "alt": "待ち合わせに遅れて息を切らす人に、ベンチで待っていた人が笑顔で手を上げるイラスト。",
    "caption": "少し待つことになっても相手を安心させたいとき、no worries は「大丈夫だよ、気にしないで」です。"
  },
  "play-a-game": {
    "src": "images/vocabulary/new/play-a-game.svg",
    "alt": "「play a game」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play a game」＝ゲームをする。一緒にゲームをしましょう。"
  },
  "day-and-night": {
    "src": "images/vocabulary/new/day-and-night.svg",
    "alt": "「day and night」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「day and night」＝昼も夜も。工場は昼も夜も動いている。"
  },
  "go-to-bed": {
    "src": "images/vocabulary/new/go-to-bed.svg",
    "alt": "「go to bed」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「go to bed」＝寝る、就寝する。私は11時に寝る。"
  },
  "finish-your-plate": {
    "src": "images/vocabulary/new/finish-your-plate.svg",
    "alt": "「finish your plate」を表すシーン。ゴールの旗の前で、達成して立っている人。",
    "caption": "「finish your plate」＝皿を空にする。皿を空にしてください。"
  },
  "make-ends-meet": {
    "src": "images/vocabulary/new/make-ends-meet.svg",
    "alt": "食卓で家計を見直す二人の間に、給料と生活費を同じ重さで受け止める天びんがあるイラスト。",
    "caption": "家賃や食費などを限られた収入の範囲でまかなうことが make ends meet「収支を合わせる」です。"
  },
  "turn-right": {
    "src": "images/vocabulary/new/turn-right.svg",
    "alt": "「turn right」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「turn right」＝右に曲がる。角で右に曲がってください。"
  },
  "make-yourself-at-home": {
    "src": "images/vocabulary/new/make-yourself-at-home.svg",
    "alt": "「make yourself at home」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「make yourself at home」＝くつろいでください。入ってくつろいでください。"
  },
  "send-a-fax": {
    "src": "images/vocabulary/new/send-a-fax.svg",
    "alt": "「send a fax」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「send a fax」＝ファックスを送る。私たちは今も顧客にファックスを送る。"
  },
  "get-on-someones-nerves": {
    "src": "images/vocabulary/new/get-on-someones-nerves.svg",
    "alt": "机を指で何度もこつこつ叩く人の隣で、別の人が眉をひそめるイラスト。",
    "caption": "繰り返す物音などで相手をイライラさせることを get on someone's nerves「誰かをイライラさせる」と言います。"
  },
  "not-at-all": {
    "src": "images/vocabulary/new/not-at-all.svg",
    "alt": "重い本の束を運び終えた人が、お礼を言う相手に笑顔で手のひらを見せるイラスト。",
    "caption": "手伝いのお礼を言われて「どういたしまして」と返すときに not at all が使えます。"
  },
  "board-game": {
    "src": "images/vocabulary/new/board-game.svg",
    "alt": "「board game」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「board game」＝ボードゲーム。夕食後にボードゲームをしました。"
  },
  "year-after-year": {
    "src": "images/vocabulary/new/year-after-year.svg",
    "alt": "「year after year」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「year after year」＝毎年毎年。その木は毎年毎年育つ。"
  },
  "go-to-sleep": {
    "src": "images/vocabulary/new/go-to-sleep.svg",
    "alt": "「go to sleep」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to sleep」＝眠りにつく。赤ちゃんはすぐに眠りについた。"
  },
  "send-it-back": {
    "src": "images/vocabulary/new/send-it-back.svg",
    "alt": "「send it back」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「send it back」＝料理を返品する。ステーキが冷めていたので返品しました。"
  },
  "in-the-red": {
    "src": "images/vocabulary/new/in-the-red.svg",
    "alt": "会社の帳簿で、収入より支出の硬貨が多く並び、残高を示す欄が赤く描かれたイラスト。",
    "caption": "事業の支出が収入を上回り、赤字になっていることが in the red「赤字で」です。"
  },
  "go-straight-ahead": {
    "src": "images/vocabulary/new/go-straight-ahead.svg",
    "alt": "「go straight ahead」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go straight ahead」＝まっすぐ進む。2ブロックまっすぐ進んでください。"
  },
  "feel-at-home": {
    "src": "images/vocabulary/new/feel-at-home.svg",
    "alt": "「feel at home」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「feel at home」＝くつろげる。私はこの家でくつろげます。"
  },
  "file-documents": {
    "src": "images/vocabulary/new/file-documents.svg",
    "alt": "「file documents」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「file documents」＝書類を整理する。彼女は書類を丁寧に整理した。"
  },
  "have-a-short-temper": {
    "src": "images/vocabulary/new/have-a-short-temper.svg",
    "alt": "鉛筆が一本転がり落ちただけで、机の前の人が顔をしかめてこぶしを握るイラスト。",
    "caption": "ささいなことでたちまち怒る性格を表す have a short temper は「短気だ」です。"
  },
  "it-was-my-pleasure": {
    "src": "images/vocabulary/new/it-was-my-pleasure.svg",
    "alt": "受付で荷物を預かった人が、礼を言う相手に手を胸に当てて軽く会釈するイラスト。",
    "caption": "相手の役に立てたことをうれしく思うと、it was my pleasure「こちらこそ光栄でした」と丁寧に返せます。"
  },
  "card-game": {
    "src": "images/vocabulary/new/card-game.svg",
    "alt": "「card game」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「card game」＝カードゲーム。祖母がカードゲームを教えてくれました。"
  },
  "within-a-week": {
    "src": "images/vocabulary/new/within-a-week.svg",
    "alt": "「within a week」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「within a week」＝一週間以内に。一週間以内に返事が来ます。"
  },
  "fall-asleep": {
    "src": "images/vocabulary/new/fall-asleep.svg",
    "alt": "「fall asleep」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「fall asleep」＝眠りに落ちる、寝入る。私はソファで寝入ってしまった。"
  },
  "a-wrong-order": {
    "src": "images/vocabulary/new/a-wrong-order.svg",
    "alt": "魚料理を注文した客に、ウェイターが間違って肉料理の皿を届けるイラスト。",
    "caption": "頼んだ料理とは別の料理が運ばれてくるように、a wrong order は「間違った注文、注文と違う品」です。"
  },
  "in-the-black": {
    "src": "images/vocabulary/new/in-the-black.svg",
    "alt": "会社の帳簿で、支出より収入の硬貨が多く並び、差し引きの残高がプラスになっているイラスト。",
    "caption": "事業の収入が支出を上回り、黒字になっていることが in the black「黒字で」です。"
  },
  "go-straight-on": {
    "src": "images/vocabulary/new/go-straight-on.svg",
    "alt": "「go straight on」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go straight on」＝そのまままっすぐ行く。公園までまっすぐ行ってください。"
  },
  "a-home-away-from-home": {
    "src": "images/vocabulary/new/a-home-away-from-home.svg",
    "alt": "「a home away from home」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「a home away from home」＝第二の家。このホテルは第二の家です。"
  },
  "organize-files": {
    "src": "images/vocabulary/new/organize-files.svg",
    "alt": "引き出しの中の書類フォルダーを、日付を示すカレンダーの順に並べ直すイラスト。",
    "caption": "書類を日付や種類ごとに分け、探しやすくすることが organize files「ファイルを整理する」です。"
  },
  "make-a-scene": {
    "src": "images/vocabulary/new/make-a-scene.svg",
    "alt": "店のカウンターで客が声を荒らげて身を乗り出し、周りの人たちが振り向くイラスト。",
    "caption": "人前で声を荒らげ、周囲を巻き込むような騒ぎを起こすことが make a scene「騒ぎを起こす」です。"
  },
  "happy-to-help": {
    "src": "images/vocabulary/new/happy-to-help.svg",
    "alt": "「happy to help」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「happy to help」＝喜んで手伝います。いつでも喜んで手伝います。"
  },
  "theme-park": {
    "src": "images/vocabulary/new/theme-park.svg",
    "alt": "観覧車やジェットコースターがあるゲートを通り、何人もの来園者が入っていくイラスト。",
    "caption": "観覧車などの乗り物やショーを楽しめる施設が theme park「テーマパーク」です。"
  },
  "after-dark": {
    "src": "images/vocabulary/new/after-dark.svg",
    "alt": "「after dark」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「after dark」＝日が暮れてから。日が暮れてから一人で出かけないで。"
  },
  "stay-up-late": {
    "src": "images/vocabulary/new/stay-up-late.svg",
    "alt": "「stay up late」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「stay up late」＝夜更かしする。今夜は夜更かししないで。"
  },
  "missing-an-item": {
    "src": "images/vocabulary/new/missing-an-item.svg",
    "alt": "「missing an item」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「missing an item」＝品が一つ足りない。私たちの注文は一品足りません。"
  },
  "break-even": {
    "src": "images/vocabulary/new/break-even.svg",
    "alt": "「break even」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「break even」＝損得なしになる。その店は昨年損得なしになりました。"
  },
  "take-the-first-left": {
    "src": "images/vocabulary/new/take-the-first-left.svg",
    "alt": "「take the first left」を表すシーン。旗を立て、前へ進む矢印が示されている場面。",
    "caption": "「take the first left」＝最初の角を左に曲がる。銀行の後の最初の角を左に曲がってください。"
  },
  "home-sweet-home": {
    "src": "images/vocabulary/new/home-sweet-home.svg",
    "alt": "「home sweet home」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「home sweet home」＝我が家が一番。長旅の後は我が家が一番です。"
  },
  "take-the-elevator": {
    "src": "images/vocabulary/new/take-the-elevator.svg",
    "alt": "開いたエレベーターに人が乗り込み、横の階数ボタンを押そうとしているイラスト。",
    "caption": "エレベーターに乗って別の階へ移動することが take the elevator「エレベーターに乗る」です。"
  },
  "feel-nervous": {
    "src": "images/vocabulary/new/feel-nervous.svg",
    "alt": "「feel nervous」を表すシーン。頭の上に暗い雲が浮かび、心配している人。",
    "caption": "「feel nervous」＝緊張している。話す前に緊張します。"
  },
  "say-sorry-to-someone": {
    "src": "images/vocabulary/new/say-sorry-to-someone.svg",
    "alt": "「say sorry to someone」を表すシーン。頭を下げて謝り、吹き出しで気持ちを伝えている人。",
    "caption": "「say sorry to someone」＝〜に謝る。彼女に謝るべきだよ。"
  },
  "amusement-park": {
    "src": "images/vocabulary/new/amusement-park.svg",
    "alt": "「amusement park」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「amusement park」＝遊園地。夏に遊園地へ行きました。"
  },
  "before-long": {
    "src": "images/vocabulary/new/before-long.svg",
    "alt": "雪が少し残る庭のつぼみから、すぐ先に咲く花へ短い矢印が伸びるイラスト。",
    "caption": "雪どけが始まり、春がすぐに来るように、before long は「まもなく、そのうち」です。"
  },
  "stay-awake": {
    "src": "images/vocabulary/new/stay-awake.svg",
    "alt": "「stay awake」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「stay awake」＝起きている、目を覚ましている。私は起きていることができなかった。"
  },
  "too-salty": {
    "src": "images/vocabulary/new/too-salty.svg",
    "alt": "スープを味見した人が顔をしかめ、皿の近くに塩の瓶とこぼれた塩があるイラスト。",
    "caption": "料理に塩が利きすぎておいしく食べられないとき、too salty は「塩辛すぎる」です。"
  },
  "go-halves": {
    "src": "images/vocabulary/new/go-halves.svg",
    "alt": "「go halves」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「go halves」＝半分ずつ払う。ピザを半分ずつ払いましょう。"
  },
  "take-the-second-right": {
    "src": "images/vocabulary/new/take-the-second-right.svg",
    "alt": "「take the second right」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「take the second right」＝2番目の角を右に曲がる。2番目の角を右に曲がって、止まってください。"
  },
  "theres-no-place-like-home": {
    "src": "images/vocabulary/new/theres-no-place-like-home.svg",
    "alt": "「there's no place like home」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「there's no place like home」＝我が家に勝る場所はない。我が家に勝る場所はありません。"
  },
  "use-the-stairs": {
    "src": "images/vocabulary/new/use-the-stairs.svg",
    "alt": "建物の階段を、人が手すりに沿って自分の足で上っていくイラスト。",
    "caption": "エレベーターに乗らず自分の足で階を移動することが use the stairs「階段を使う」です。"
  },
  "be-anxious-about": {
    "src": "images/vocabulary/new/be-anxious-about.svg",
    "alt": "「be anxious about」を表すシーン。頭の上に暗い雲が浮かび、心配している人。",
    "caption": "「be anxious about」＝〜を心配している。彼女は結果を心配しています。"
  },
  "apologize-for-being-late": {
    "src": "images/vocabulary/new/apologize-for-being-late.svg",
    "alt": "「apologize for being late」を表すシーン。頭を下げて謝り、吹き出しで気持ちを伝えている人。",
    "caption": "「apologize for being late」＝遅れてすみません。また遅れてすみません。"
  },
  "night-out": {
    "src": "images/vocabulary/new/night-out.svg",
    "alt": "「night out」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「night out」＝夜の外出。私たちは素晴らしい夜の外出をしました。"
  },
  "in-the-old-days": {
    "src": "images/vocabulary/new/in-the-old-days.svg",
    "alt": "セピア色の昔の街並みに長い道が伸び、人々が荷物を持って歩いているイラスト。",
    "caption": "人々がどこへ行くにも歩いた時代のように、ずっと以前のことを話すときに in the old days「昔は」を使います。"
  },
  "go-to-sleep-early": {
    "src": "images/vocabulary/new/go-to-sleep-early.svg",
    "alt": "「go to sleep early」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「go to sleep early」＝早く寝る。彼女は平日は早く寝る。"
  },
  "cold-food": {
    "src": "images/vocabulary/new/cold-food.svg",
    "alt": "「cold food」を表すシーン。雪の中で腕をさすり、震えている人。",
    "caption": "「cold food」＝冷めた料理。冷めた料理を食べたい人はいません。"
  },
  "pick-up-the-bill": {
    "src": "images/vocabulary/new/pick-up-the-bill.svg",
    "alt": "食事を終えた家族のテーブルで、父親が店員にカードを渡して会計を引き受けるイラスト。",
    "caption": "一緒に食事をした人たちの分までまとめて払うことが pick up the bill「勘定を持つ」です。"
  },
  "on-your-left": {
    "src": "images/vocabulary/new/on-your-left.svg",
    "alt": "「on your left」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「on your left」＝左手に。博物館は左手にあります。"
  },
  "set-up-home": {
    "src": "images/vocabulary/new/set-up-home.svg",
    "alt": "「set up home」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「set up home」＝所帯を持つ。彼らは大阪で所帯を持ちました。"
  },
  "clean-the-office": {
    "src": "images/vocabulary/new/clean-the-office.svg",
    "alt": "「clean the office」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the office」＝オフィスを掃除する。私たちは金曜にオフィスを掃除する。"
  },
  "be-worried-about": {
    "src": "images/vocabulary/new/be-worried-about.svg",
    "alt": "「be worried about」を表すシーン。頭の上に暗い雲が浮かび、心配している人。",
    "caption": "「be worried about」＝〜を心配している。息子のことを心配しています。"
  },
  "i-owe-you-an-apology": {
    "src": "images/vocabulary/new/i-owe-you-an-apology.svg",
    "alt": "割ってしまったカップを前に、片方の人がもう一人に向かって頭を下げるイラスト。",
    "caption": "自分がしてしまったことについて相手に謝る必要があるとき、i owe you an apology は「謝らなければならない」です。"
  },
  "stay-in": {
    "src": "images/vocabulary/new/stay-in.svg",
    "alt": "「stay in」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「stay in」＝家にいる、外出しない。今夜は家にいたいです。"
  },
  "for-hours": {
    "src": "images/vocabulary/new/for-hours.svg",
    "alt": "「for hours」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「for hours」＝何時間も。私たちは何時間も話した。"
  },
  "read-before-bed": {
    "src": "images/vocabulary/new/read-before-bed.svg",
    "alt": "「read before bed」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「read before bed」＝寝る前に読書する。私は毎晩寝る前に読書する。"
  },
  "undercooked-chicken": {
    "src": "images/vocabulary/new/undercooked-chicken.svg",
    "alt": "「undercooked chicken」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「undercooked chicken」＝火の通りが不十分な鶏肉。火の通りが不十分な鶏肉は危険でした。"
  },
  "foot-the-bill": {
    "src": "images/vocabulary/new/foot-the-bill.svg",
    "alt": "「foot the bill」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「foot the bill」＝勘定を払う。今夜は誰が勘定を払うの。"
  },
  "on-your-right": {
    "src": "images/vocabulary/new/on-your-right.svg",
    "alt": "「on your right」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「on your right」＝右手に。駅は右手にあります。"
  },
  "keep-house": {
    "src": "images/vocabulary/new/keep-house.svg",
    "alt": "「keep house」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「keep house」＝家事を切り盛りする。彼女は家族のために家事を切り盛りします。"
  },
  "buy-office-supplies": {
    "src": "images/vocabulary/new/buy-office-supplies.svg",
    "alt": "「buy office supplies」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「buy office supplies」＝事務用品を買う。昨日事務用品を買った。"
  },
  "feel-scared": {
    "src": "images/vocabulary/new/feel-scared.svg",
    "alt": "「feel scared」を表すシーン。頭の上に暗い雲が浮かび、心配している人。",
    "caption": "「feel scared」＝怖いと感じる。暗闇で怖いと感じます。"
  },
  "my-apologies": {
    "src": "images/vocabulary/new/my-apologies.svg",
    "alt": "「my apologies」を表すシーン。頭を下げて謝り、吹き出しで気持ちを伝えている人。",
    "caption": "「my apologies」＝申し訳ありません。混乱させて申し訳ありません。"
  },
  "free-time": {
    "src": "images/vocabulary/new/free-time.svg",
    "alt": "「free time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「free time」＝自由時間。自由時間に本を読みます。"
  },
  "every-morning": {
    "src": "images/vocabulary/new/every-morning.svg",
    "alt": "「every morning」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「every morning」＝毎朝。彼は毎朝ジョギングする。"
  },
  "read-a-book": {
    "src": "images/vocabulary/new/read-a-book.svg",
    "alt": "ベッドにもたれた人が、読書灯の下で開いた本のページを目で追っているイラスト。",
    "caption": "開いた本の文章を目で追うことが read a book「本を読む」です。"
  },
  "ask-for-a-replacement": {
    "src": "images/vocabulary/new/ask-for-a-replacement.svg",
    "alt": "「ask for a replacement」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「ask for a replacement」＝交換を頼む。私たちは料理の交換を頼みました。"
  },
  "go-dutch": {
    "src": "images/vocabulary/new/go-dutch.svg",
    "alt": "「go Dutch」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go Dutch」＝割り勘にする。今回は割り勘にしましょう。"
  },
  "at-the-end-of-the-street": {
    "src": "images/vocabulary/new/at-the-end-of-the-street.svg",
    "alt": "「at the end of the street」を表すシーン。ゴールの旗の前で、達成して立っている人。",
    "caption": "「at the end of the street」＝通りの突き当たりに。その店は通りの突き当たりにあります。"
  },
  "run-the-household": {
    "src": "images/vocabulary/new/run-the-household.svg",
    "alt": "「run the household」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「run the household」＝家計を切り盛りする。彼は一人で家計を切り盛りしています。"
  },
  "order-new-chairs": {
    "src": "images/vocabulary/new/order-new-chairs.svg",
    "alt": "「order new chairs」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「order new chairs」＝新しい椅子を注文する。彼らは先月新しい椅子を注文した。"
  },
  "be-afraid-of": {
    "src": "images/vocabulary/new/be-afraid-of.svg",
    "alt": "散歩中の犬が近づくと、反対側の人がおびえた表情で一歩後ずさりするイラスト。",
    "caption": "犬が近づくと怖くて身を引くように、be afraid of は「〜を恐れている、〜が怖い」です。"
  },
  "im-so-sorry-about": {
    "src": "images/vocabulary/new/im-so-sorry-about.svg",
    "alt": "「i'm so sorry about」を表すシーン。頭を下げて謝り、吹き出しで気持ちを伝えている人。",
    "caption": "「i'm so sorry about」＝〜について本当にごめんなさい。騒音のことで本当にごめんなさい。"
  },
  "spare-time": {
    "src": "images/vocabulary/new/spare-time.svg",
    "alt": "「spare time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「spare time」＝余暇、空き時間。空き時間に何をしますか。"
  },
  "every-week": {
    "src": "images/vocabulary/new/every-week.svg",
    "alt": "「every week」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「every week」＝毎週。毎週会議がある。"
  },
  "watch-television": {
    "src": "images/vocabulary/new/watch-television.svg",
    "alt": "居間のソファに二人が並んで座り、テレビの天気予報を見ているイラスト。",
    "caption": "夕食のあとなどにテレビをつけて番組を見ることを watch television「テレビを見る」と言います。"
  },
  "call-the-manager": {
    "src": "images/vocabulary/new/call-the-manager.svg",
    "alt": "「call the manager」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「call the manager」＝店長を呼ぶ。彼女は丁寧に店長を呼びました。"
  },
  "cost-of-living": {
    "src": "images/vocabulary/new/cost-of-living.svg",
    "alt": "「cost of living」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「cost of living」＝生活費。生活費が上がり続けています。"
  },
  "around-the-corner": {
    "src": "images/vocabulary/new/around-the-corner.svg",
    "alt": "「around the corner」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「around the corner」＝角を曲がったところに。カフェはすぐ角を曲がったところです。"
  },
  "do-your-bit": {
    "src": "images/vocabulary/new/do-your-bit.svg",
    "alt": "公園の清掃で、一人が落ち葉を掃き、別の人がごみ袋を持ち、子どもが落ち葉を集めるイラスト。",
    "caption": "みんなで取り組む仕事の中で、自分にできる分を受け持つことが do your bit「自分の役割を果たす」です。"
  },
  "set-up-a-desk": {
    "src": "images/vocabulary/new/set-up-a-desk.svg",
    "alt": "「set up a desk」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「set up a desk」＝机を設置する。私は新しい机を設置した。"
  },
  "be-terrified-of": {
    "src": "images/vocabulary/new/be-terrified-of.svg",
    "alt": "高い展望台から小さく見える建物を見下ろした人が、青ざめて手すりを強く握るイラスト。",
    "caption": "高い場所に立つだけですくむほど強く怖がるように、be terrified of は「〜をとても恐れている」です。"
  },
  "thats-my-fault": {
    "src": "images/vocabulary/new/thats-my-fault.svg",
    "alt": "テーブルに飲み物をこぼした人が、まわりにいる相手を見て自分の胸を指すイラスト。",
    "caption": "こぼしたのは自分だと認めるように、that's my fault は「私のせいです」と責任を引き受ける表現です。"
  },
  "leisure-time": {
    "src": "images/vocabulary/new/leisure-time.svg",
    "alt": "「leisure time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「leisure time」＝余暇時間。人々はもっと余暇時間を必要としています。"
  },
  "every-month": {
    "src": "images/vocabulary/new/every-month.svg",
    "alt": "「every month」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「every month」＝毎月。家賃は毎月払われる。"
  },
  "watch-a-movie": {
    "src": "images/vocabulary/new/watch-a-movie.svg",
    "alt": "暗い映画館で二人が並び、大きなスクリーンに映る冒険映画を観ているイラスト。",
    "caption": "映画館などで映画の映像と物語を楽しむことが watch a movie「映画を見る」です。"
  },
  "a-long-wait": {
    "src": "images/vocabulary/new/a-long-wait.svg",
    "alt": "「a long wait」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「a long wait」＝長い待ち時間。私たちはデザートを長く待ちました。"
  },
  "pocket-money": {
    "src": "images/vocabulary/new/pocket-money.svg",
    "alt": "「pocket money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pocket money」＝お小遣い。彼は芝刈りでお小遣いを稼ぎます。"
  },
  "next-to-the-station": {
    "src": "images/vocabulary/new/next-to-the-station.svg",
    "alt": "線路とホームのある駅舎にすぐ接して、旅行かばんの目印を付けたホテルが建つイラスト。",
    "caption": "ホテルが駅舎のすぐ横にあるように、next to the station は「駅の隣に」です。"
  },
  "many-hands-make-light-work": {
    "src": "images/vocabulary/new/many-hands-make-light-work.svg",
    "alt": "「many hands make light work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「many hands make light work」＝人手があれば仕事が楽。人手があれば仕事が楽になります。"
  },
  "move-to-a-new-office": {
    "src": "images/vocabulary/new/move-to-a-new-office.svg",
    "alt": "「move to a new office」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「move to a new office」＝新しいオフィスに移る。私たちは新しいオフィスに移った。"
  },
  "have-butterflies-in-your-stomach": {
    "src": "images/vocabulary/new/have-butterflies-in-your-stomach.svg",
    "alt": "「have butterflies in your stomach」を表すシーン。頭の上に暗い雲が浮かび、心配している人。",
    "caption": "「have butterflies in your stomach」＝緊張で胸がどきどきする。スピーチの前に緊張で胸がどきどきしました。"
  },
  "i-didnt-mean-to": {
    "src": "images/vocabulary/new/i-didnt-mean-to.svg",
    "alt": "棚の本を取ろうとした人のひじが隣の箱に当たり、落ちかけた箱に二人が驚くイラスト。",
    "caption": "意図せず相手を困らせたり傷つけたりしたとき、i didn't mean to は「そうするつもりじゃなかった」と伝える言い方です。"
  },
  "favourite-pastime": {
    "src": "images/vocabulary/new/favourite-pastime.svg",
    "alt": "「favourite pastime」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「favourite pastime」＝好きな娯楽。読書は私の好きな娯楽です。"
  },
  "every-year": {
    "src": "images/vocabulary/new/every-year.svg",
    "alt": "「every year」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「every year」＝毎年。その祭りは毎年開かれる。"
  },
  "scroll-through-ones-phone": {
    "src": "images/vocabulary/new/scroll-through-ones-phone.svg",
    "alt": "「scroll through one's phone」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「scroll through one's phone」＝スマホをだらだら見る。彼はベッドでスマホをだらだら見た。"
  },
  "complain-about-the-service": {
    "src": "images/vocabulary/new/complain-about-the-service.svg",
    "alt": "長く待たされたレストランの客が時計を指し、店員に不満を伝えるイラスト。",
    "caption": "待ち時間や店員の対応など、受けたサービスへの不満を伝えることが complain about the service「サービスについて苦情を言う」です。"
  },
  "spare-cash": {
    "src": "images/vocabulary/new/spare-cash.svg",
    "alt": "「spare cash」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「spare cash」＝余ったお金。今は余ったお金がありません。"
  },
  "opposite-the-post-office": {
    "src": "images/vocabulary/new/opposite-the-post-office.svg",
    "alt": "「opposite the post office」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「opposite the post office」＝郵便局の向かいに。銀行は郵便局の向かいにあります。"
  },
  "a-stitch-in-time-saves-nine": {
    "src": "images/vocabulary/new/a-stitch-in-time-saves-nine.svg",
    "alt": "「a stitch in time saves nine」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「a stitch in time saves nine」＝早めの対処が大事。早めの対処が大事です。"
  },
  "share-a-desk": {
    "src": "images/vocabulary/new/share-a-desk.svg",
    "alt": "二人の社員が同じ長机の左右に座り、中央の書類やペン立てを一緒に使うイラスト。",
    "caption": "一台の机を二人以上で使うことが share a desk「机を共有する」です。"
  },
  "shake-with-fear": {
    "src": "images/vocabulary/new/shake-with-fear.svg",
    "alt": "「shake with fear」を表すシーン。頭の上に暗い雲が浮かび、心配している人。",
    "caption": "「shake with fear」＝恐怖で震える。彼女は恐怖で震えました。"
  },
  "forgive-me-for": {
    "src": "images/vocabulary/new/forgive-me-for.svg",
    "alt": "「forgive me for」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「forgive me for」＝〜を許してください。忘れてしまって許してください。"
  },
  "pass-the-time": {
    "src": "images/vocabulary/new/pass-the-time.svg",
    "alt": "「pass the time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「pass the time」＝時間を過ごす。私たちは時間を過ごすためにカードをしました。"
  },
  "once-a-week": {
    "src": "images/vocabulary/new/once-a-week.svg",
    "alt": "「once a week」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「once a week」＝週に一度。週に一度テニスをする。"
  },
  "check-ones-messages": {
    "src": "images/vocabulary/new/check-ones-messages.svg",
    "alt": "「check one's messages」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「check one's messages」＝メッセージを確認する。彼女は寝る前にメッセージを確認した。"
  },
  "the-bill-please": {
    "src": "images/vocabulary/new/the-bill-please.svg",
    "alt": "「the bill, please」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「the bill, please」＝お会計をお願いします。お会計をお願いできますか。"
  },
  "hard-earned-money": {
    "src": "images/vocabulary/new/hard-earned-money.svg",
    "alt": "「hard-earned money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「hard-earned money」＝苦労して稼いだお金。苦労して稼いだお金を無駄にしないで。"
  },
  "across-from-the-park": {
    "src": "images/vocabulary/new/across-from-the-park.svg",
    "alt": "「across from the park」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「across from the park」＝公園の向かいに。私の家は公園の向かいにあります。"
  },
  "clean-up-your-act": {
    "src": "images/vocabulary/new/clean-up-your-act.svg",
    "alt": "「clean up your act」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean up your act」＝態度を改める。彼はついに態度を改めました。"
  },
  "sit-next-to-someone": {
    "src": "images/vocabulary/new/sit-next-to-someone.svg",
    "alt": "「sit next to someone」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「sit next to someone」＝誰かの隣に座る。私は上司の隣に座った。"
  },
  "get-goosebumps": {
    "src": "images/vocabulary/new/get-goosebumps.svg",
    "alt": "「get goosebumps」を表すシーン。犬や猫、鳥や魚などの動物が集まる場面。",
    "caption": "「get goosebumps」＝鳥肌が立つ。映画の間に鳥肌が立ちました。"
  },
  "no-hard-feelings": {
    "src": "images/vocabulary/new/no-hard-feelings.svg",
    "alt": "「no hard feelings」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「no hard feelings」＝恨みっこなしで。試合のことは恨みっこなしで。"
  },
  "have-a-ball": {
    "src": "images/vocabulary/new/have-a-ball.svg",
    "alt": "「have a ball」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「have a ball」＝とても楽しむ。私たちはパーティーでとても楽しみました。"
  },
  "twice-a-week": {
    "src": "images/vocabulary/new/twice-a-week.svg",
    "alt": "「twice a week」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「twice a week」＝週に二度。彼女は週に二度韓国語を習う。"
  },
  "say-goodnight": {
    "src": "images/vocabulary/new/say-goodnight.svg",
    "alt": "「say goodnight」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「say goodnight」＝おやすみを言う。彼女は両親におやすみを言った。"
  },
  "pay-the-bill": {
    "src": "images/vocabulary/new/pay-the-bill.svg",
    "alt": "「pay the bill」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay the bill」＝勘定を払う。今夜は私が勘定を払います。"
  },
  "easy-money": {
    "src": "images/vocabulary/new/easy-money.svg",
    "alt": "「easy money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「easy money」＝楽に稼げるお金。楽に稼げるお金なんてありません。"
  },
  "in-front-of-the-hotel": {
    "src": "images/vocabulary/new/in-front-of-the-hotel.svg",
    "alt": "「in front of the hotel」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in front of the hotel」＝ホテルの前に。ホテルの前にタクシーが待っています。"
  },
  "spick-and-span": {
    "src": "images/vocabulary/new/spick-and-span.svg",
    "alt": "「spick and span」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「spick and span」＝ピカピカに清潔な。台所はピカピカに清潔に見えます。"
  },
  "keep-your-desk-tidy": {
    "src": "images/vocabulary/new/keep-your-desk-tidy.svg",
    "alt": "「keep your desk tidy」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「keep your desk tidy」＝机を片付けておく。机を片付けておいてください。"
  },
  "feel-ashamed": {
    "src": "images/vocabulary/new/feel-ashamed.svg",
    "alt": "「feel ashamed」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel ashamed」＝恥ずかしく思う。彼は自分の失敗を恥ずかしく思いました。"
  },
  "let-bygones-be-bygones": {
    "src": "images/vocabulary/new/let-bygones-be-bygones.svg",
    "alt": "「let bygones be bygones」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「let bygones be bygones」＝過去のことは水に流す。過去のことは水に流そう。"
  },
  "day-off": {
    "src": "images/vocabulary/new/day-off.svg",
    "alt": "「day off」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「day off」＝休みの日。明日は休みの日です。"
  },
  "three-times-a-day": {
    "src": "images/vocabulary/new/three-times-a-day.svg",
    "alt": "「three times a day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「three times a day」＝一日に三度。この薬を一日三度飲んでください。"
  },
  "kiss-goodnight": {
    "src": "images/vocabulary/new/kiss-goodnight.svg",
    "alt": "「kiss goodnight」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「kiss goodnight」＝おやすみのキスをする。彼は息子におやすみのキスをした。"
  },
  "split-the-bill": {
    "src": "images/vocabulary/new/split-the-bill.svg",
    "alt": "「split the bill」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「split the bill」＝割り勘にする。勘定を均等に割り勘にしましょう。"
  },
  "charge-it-to-my-account": {
    "src": "images/vocabulary/new/charge-it-to-my-account.svg",
    "alt": "「charge it to my account」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「charge it to my account」＝私の口座につける。私の口座につけてください。"
  },
  "behind-the-building": {
    "src": "images/vocabulary/new/behind-the-building.svg",
    "alt": "「behind the building」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「behind the building」＝建物の後ろに。駐車場は建物の後ろにあります。"
  },
  "as-clean-as-a-whistle": {
    "src": "images/vocabulary/new/as-clean-as-a-whistle.svg",
    "alt": "「as clean as a whistle」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「as clean as a whistle」＝とても清潔な。部屋はとても清潔です。"
  },
  "put-it-in-a-folder": {
    "src": "images/vocabulary/new/put-it-in-a-folder.svg",
    "alt": "「put it in a folder」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「put it in a folder」＝フォルダーに入れる。それを青いフォルダーに入れて。"
  },
  "be-embarrassed-about": {
    "src": "images/vocabulary/new/be-embarrassed-about.svg",
    "alt": "「be embarrassed about」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be embarrassed about」＝〜を恥ずかしく思う。自分のなまりが恥ずかしいです。"
  },
  "make-up-with-someone": {
    "src": "images/vocabulary/new/make-up-with-someone.svg",
    "alt": "「make up with someone」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「make up with someone」＝〜と仲直りする。私は兄と仲直りした。"
  },
  "time-flies": {
    "src": "images/vocabulary/new/time-flies.svg",
    "alt": "「time flies」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「time flies」＝時が経つのは早い。楽しい時は時間が経つのが早い。"
  },
  "once-in-a-blue-moon": {
    "src": "images/vocabulary/new/once-in-a-blue-moon.svg",
    "alt": "「once in a blue moon」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「once in a blue moon」＝ごくたまに。彼はごくたまに酒を飲む。"
  },
  "tuck-someone-in": {
    "src": "images/vocabulary/new/tuck-someone-in.svg",
    "alt": "「tuck someone in」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「tuck someone in」＝布団をかけて寝かしつける。彼女は子供たちに布団をかけて寝かしつけた。"
  },
  "leave-a-tip": {
    "src": "images/vocabulary/new/leave-a-tip.svg",
    "alt": "「leave a tip」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「leave a tip」＝チップを置く。私たちはテーブルにチップを置きました。"
  },
  "put-it-on-the-bill": {
    "src": "images/vocabulary/new/put-it-on-the-bill.svg",
    "alt": "「put it on the bill」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「put it on the bill」＝勘定につける。勘定につけておいて。"
  },
  "between-the-bank-and-the-caf": {
    "src": "images/vocabulary/new/between-the-bank-and-the-caf.svg",
    "alt": "「between the bank and the café」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「between the bank and the café」＝銀行とカフェの間に。バス停は銀行とカフェの間にあります。"
  },
  "elbow-grease": {
    "src": "images/vocabulary/new/elbow-grease.svg",
    "alt": "「elbow grease」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「elbow grease」＝汗を流す労働。それは少し汗を流す労働が必要です。"
  },
  "write-it-down": {
    "src": "images/vocabulary/new/write-it-down.svg",
    "alt": "「write it down」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「write it down」＝書き留める。忘れる前に書き留めて。"
  },
  "feel-guilty": {
    "src": "images/vocabulary/new/feel-guilty.svg",
    "alt": "「feel guilty」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel guilty」＝罪悪感を感じる。嘘をついたことに罪悪感があります。"
  },
  "patch-things-up": {
    "src": "images/vocabulary/new/patch-things-up.svg",
    "alt": "「patch things up」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「patch things up」＝関係を修復する。彼らはけんかの後、関係を修復した。"
  },
  "have-a-laugh": {
    "src": "images/vocabulary/new/have-a-laugh.svg",
    "alt": "「have a laugh」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「have a laugh」＝笑い合う、楽しむ。私たちは後でそれについて笑い合いました。"
  },
  "more-often-than-not": {
    "src": "images/vocabulary/new/more-often-than-not.svg",
    "alt": "「more often than not」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「more often than not」＝たいてい。たいてい彼は鍵を忘れる。"
  },
  "turn-off-the-television": {
    "src": "images/vocabulary/new/turn-off-the-television.svg",
    "alt": "「turn off the television」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「turn off the television」＝テレビを消す。彼はテレビを消してあくびをした。"
  },
  "pay-in-cash": {
    "src": "images/vocabulary/new/pay-in-cash.svg",
    "alt": "「pay in cash」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay in cash」＝現金で払う。ここで現金で払えますか。"
  },
  "run-a-tab": {
    "src": "images/vocabulary/new/run-a-tab.svg",
    "alt": "「run a tab」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「run a tab」＝ツケで払う。ここでツケにできますか。"
  },
  "near-the-station": {
    "src": "images/vocabulary/new/near-the-station.svg",
    "alt": "「near the station」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「near the station」＝駅の近くに。駅の近くに安いホテルはありますか。"
  },
  "a-lick-of-paint": {
    "src": "images/vocabulary/new/a-lick-of-paint.svg",
    "alt": "「a lick of paint」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「a lick of paint」＝さっと塗ること。壁はさっと塗る必要があります。"
  },
  "note-it-down": {
    "src": "images/vocabulary/new/note-it-down.svg",
    "alt": "「note it down」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「note it down」＝メモする。手帳にメモしておいて。"
  },
  "feel-jealous": {
    "src": "images/vocabulary/new/feel-jealous.svg",
    "alt": "「feel jealous」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel jealous」＝嫉妬している。彼は弟に嫉妬しています。"
  },
  "clear-the-air": {
    "src": "images/vocabulary/new/clear-the-air.svg",
    "alt": "「clear the air」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「clear the air」＝わだかまりを解く。話してわだかまりを解いた。"
  },
  "tell-a-joke": {
    "src": "images/vocabulary/new/tell-a-joke.svg",
    "alt": "「tell a joke」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「tell a joke」＝冗談を言う。彼は面白い冗談を言いました。"
  },
  "as-usual": {
    "src": "images/vocabulary/new/as-usual.svg",
    "alt": "「as usual」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「as usual」＝いつものように。いつものように彼は遅れて来た。"
  },
  "turn-off-all-the-lights": {
    "src": "images/vocabulary/new/turn-off-all-the-lights.svg",
    "alt": "「turn off all the lights」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「turn off all the lights」＝すべての電気を消す。彼女はすべての電気を消した。"
  },
  "pay-by-card": {
    "src": "images/vocabulary/new/pay-by-card.svg",
    "alt": "「pay by card」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay by card」＝カードで払う。彼女はカウンターでカードで払いました。"
  },
  "settle-the-bill": {
    "src": "images/vocabulary/new/settle-the-bill.svg",
    "alt": "「settle the bill」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「settle the bill」＝勘定を済ませる。今すぐ勘定を済ませましょう。"
  },
  "far-from-here": {
    "src": "images/vocabulary/new/far-from-here.svg",
    "alt": "「far from here」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「far from here」＝ここから遠い。空港はここから遠いです。"
  },
  "put-your-house-in-order": {
    "src": "images/vocabulary/new/put-your-house-in-order.svg",
    "alt": "「put your house in order」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「put your house in order」＝身の回りを整える。身の回りを整えたほうがいいですよ。"
  },
  "look-for-a-file": {
    "src": "images/vocabulary/new/look-for-a-file.svg",
    "alt": "「look for a file」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look for a file」＝ファイルを探す。私はファイルを探している。"
  },
  "be-disappointed-with": {
    "src": "images/vocabulary/new/be-disappointed-with.svg",
    "alt": "「be disappointed with」を表すシーン。雨雲の下で、涙を流している人。",
    "caption": "「be disappointed with」＝〜に失望している。彼女は映画に失望しました。"
  },
  "accept-my-apologies": {
    "src": "images/vocabulary/new/accept-my-apologies.svg",
    "alt": "「accept my apologies」を表すシーン。二人がうなずき、チェックで同意を示している場面。",
    "caption": "「accept my apologies」＝お詫びを受け入れてください。心からのお詫びを受け入れてください。"
  },
  "make-a-joke": {
    "src": "images/vocabulary/new/make-a-joke.svg",
    "alt": "「make a joke」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「make a joke」＝冗談を言う、からかう。それについて冗談を言わないで。"
  },
  "most-of-the-time": {
    "src": "images/vocabulary/new/most-of-the-time.svg",
    "alt": "「most of the time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「most of the time」＝たいていは。たいていは家で食べる。"
  },
  "pull-the-curtains": {
    "src": "images/vocabulary/new/pull-the-curtains.svg",
    "alt": "「pull the curtains」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「pull the curtains」＝カーテンを閉める。彼は寝る前にカーテンを閉めた。"
  },
  "separate-checks": {
    "src": "images/vocabulary/new/separate-checks.svg",
    "alt": "「separate checks」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「separate checks」＝別々の会計。私たちは別々の会計を頼みました。"
  },
  "outstanding-balance": {
    "src": "images/vocabulary/new/outstanding-balance.svg",
    "alt": "「outstanding balance」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「outstanding balance」＝未払い残高。未払い残高を支払ってください。"
  },
  "a-few-minutes-walk": {
    "src": "images/vocabulary/new/a-few-minutes-walk.svg",
    "alt": "「a few minutes' walk」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「a few minutes' walk」＝徒歩数分。ビーチは徒歩数分です。"
  },
  "spring-cleaning": {
    "src": "images/vocabulary/new/spring-cleaning.svg",
    "alt": "「spring cleaning」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「spring cleaning」＝大掃除。私たちは四月に大掃除をします。"
  },
  "lose-a-file": {
    "src": "images/vocabulary/new/lose-a-file.svg",
    "alt": "「lose a file」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「lose a file」＝ファイルをなくす。彼は今朝ファイルをなくした。"
  },
  "feel-hopeless": {
    "src": "images/vocabulary/new/feel-hopeless.svg",
    "alt": "「feel hopeless」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel hopeless」＝絶望している。その瞬間、絶望しました。"
  },
  "it-wont-happen-again": {
    "src": "images/vocabulary/new/it-wont-happen-again.svg",
    "alt": "「it won't happen again」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「it won't happen again」＝二度としません。二度としないと約束します。"
  },
  "listen-to-a-story": {
    "src": "images/vocabulary/new/listen-to-a-story.svg",
    "alt": "「listen to a story」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「listen to a story」＝話を聞く。子どもたちは話を聞きました。"
  },
  "all-the-time": {
    "src": "images/vocabulary/new/all-the-time.svg",
    "alt": "「all the time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「all the time」＝いつも。彼女はいつも歌っている。"
  },
  "close-the-curtains": {
    "src": "images/vocabulary/new/close-the-curtains.svg",
    "alt": "「close the curtains」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「close the curtains」＝カーテンを閉める。夜はカーテンを閉めてください。"
  },
  "a-service-charge": {
    "src": "images/vocabulary/new/a-service-charge.svg",
    "alt": "「a service charge」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a service charge」＝サービス料。請求書にはサービス料が含まれています。"
  },
  "minimum-payment": {
    "src": "images/vocabulary/new/minimum-payment.svg",
    "alt": "「minimum payment」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「minimum payment」＝最低支払額。最低支払額以上を払ってください。"
  },
  "within-walking-distance": {
    "src": "images/vocabulary/new/within-walking-distance.svg",
    "alt": "「within walking distance」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「within walking distance」＝徒歩圏内で。すべて徒歩圏内です。"
  },
  "do-a-deep-clean": {
    "src": "images/vocabulary/new/do-a-deep-clean.svg",
    "alt": "「do a deep clean」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「do a deep clean」＝念入りに掃除する。私たちは昨日念入りに掃除しました。"
  },
  "back-up-your-data": {
    "src": "images/vocabulary/new/back-up-your-data.svg",
    "alt": "「back up your data」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「back up your data」＝データをバックアップする。毎週データをバックアップして。"
  },
  "give-up-hope": {
    "src": "images/vocabulary/new/give-up-hope.svg",
    "alt": "「give up hope」を表すシーン。雨雲の下で、涙を流している人。",
    "caption": "「give up hope」＝希望を捨てる。まだ希望を捨てないでください。"
  },
  "i-feel-terrible-about": {
    "src": "images/vocabulary/new/i-feel-terrible-about.svg",
    "alt": "「i feel terrible about」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「i feel terrible about」＝〜をとても悪く思う。行けなくてとても悪く思っています。"
  },
  "read-a-novel": {
    "src": "images/vocabulary/new/read-a-novel.svg",
    "alt": "「read a novel」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「read a novel」＝小説を読む。彼女は毎週小説を読みます。"
  },
  "hardly-ever": {
    "src": "images/vocabulary/new/hardly-ever.svg",
    "alt": "「hardly ever」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「hardly ever」＝めったにない。彼はめったにテレビを見ない。"
  },
  "draw-the-blinds": {
    "src": "images/vocabulary/new/draw-the-blinds.svg",
    "alt": "「draw the blinds」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「draw the blinds」＝ブラインドを下ろす。彼女は夕方にブラインドを下ろした。"
  },
  "keep-the-change": {
    "src": "images/vocabulary/new/keep-the-change.svg",
    "alt": "「keep the change」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「keep the change」＝お釣りは取っておいて。お釣りは取っておいてください、と客は言いました。"
  },
  "foreign-currency": {
    "src": "images/vocabulary/new/foreign-currency.svg",
    "alt": "「foreign currency」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「foreign currency」＝外貨。外貨がいくらか必要です。"
  },
  "cross-the-road": {
    "src": "images/vocabulary/new/cross-the-road.svg",
    "alt": "「cross the road」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「cross the road」＝道を渡る。信号で道を渡ってください。"
  },
  "give-the-room-a-clean": {
    "src": "images/vocabulary/new/give-the-room-a-clean.svg",
    "alt": "「give the room a clean」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「give the room a clean」＝部屋を掃除する。部屋を掃除しましょう。"
  },
  "save-a-document": {
    "src": "images/vocabulary/new/save-a-document.svg",
    "alt": "「save a document」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「save a document」＝書類を保存する。閉じる前に書類を保存して。"
  },
  "be-in-despair": {
    "src": "images/vocabulary/new/be-in-despair.svg",
    "alt": "「be in despair」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be in despair」＝絶望の淵にいる。彼は職を失って絶望の淵にいました。"
  },
  "thanks-for-understanding": {
    "src": "images/vocabulary/new/thanks-for-understanding.svg",
    "alt": "「thanks for understanding」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「thanks for understanding」＝理解してくれてありがとう。私の事情を理解してくれてありがとう。"
  },
  "borrow-a-book": {
    "src": "images/vocabulary/new/borrow-a-book.svg",
    "alt": "「borrow a book」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「borrow a book」＝本を借りる。図書館から本を借りました。"
  },
  "almost-never": {
    "src": "images/vocabulary/new/almost-never.svg",
    "alt": "「almost never」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「almost never」＝ほとんどない。私たちはほとんど外食しない。"
  },
  "sleep-well": {
    "src": "images/vocabulary/new/sleep-well.svg",
    "alt": "「sleep well」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「sleep well」＝よく眠る。昨夜はよく眠れましたか。"
  },
  "a-receipt-please": {
    "src": "images/vocabulary/new/a-receipt-please.svg",
    "alt": "「a receipt, please」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「a receipt, please」＝領収書をお願いします。食事代の領収書をお願いします。"
  },
  "exchange-money": {
    "src": "images/vocabulary/new/exchange-money.svg",
    "alt": "「exchange money」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「exchange money」＝両替する。どこで両替できますか。"
  },
  "at-the-traffic-lights": {
    "src": "images/vocabulary/new/at-the-traffic-lights.svg",
    "alt": "「at the traffic lights」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「at the traffic lights」＝信号のところで。信号のところで止まってください。"
  },
  "clean-as-you-go": {
    "src": "images/vocabulary/new/clean-as-you-go.svg",
    "alt": "「clean as you go」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean as you go」＝使いながら掃除する。台所では使いながら掃除してください。"
  },
  "open-a-new-file": {
    "src": "images/vocabulary/new/open-a-new-file.svg",
    "alt": "「open a new file」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「open a new file」＝新しいファイルを開く。アプリで新しいファイルを開いて。"
  },
  "hold-back-tears": {
    "src": "images/vocabulary/new/hold-back-tears.svg",
    "alt": "「hold back tears」を表すシーン。雨雲の下で、涙を流している人。",
    "caption": "「hold back tears」＝涙をこらえる。彼女は涙をこらえました。"
  },
  "i-cant-thank-you-enough": {
    "src": "images/vocabulary/new/i-cant-thank-you-enough.svg",
    "alt": "「i can't thank you enough」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「i can't thank you enough」＝いくら感謝してもしきれない。いくら感謝してもしきれません。"
  },
  "return-a-book": {
    "src": "images/vocabulary/new/return-a-book.svg",
    "alt": "「return a book」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「return a book」＝本を返す。金曜日までに本を返してください。"
  },
  "not-very-often": {
    "src": "images/vocabulary/new/not-very-often.svg",
    "alt": "「not very often」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「not very often」＝あまり頻繁ではない。会うけど、そんなに頻繁ではない。"
  },
  "have-a-good-sleep": {
    "src": "images/vocabulary/new/have-a-good-sleep.svg",
    "alt": "「have a good sleep」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「have a good sleep」＝よく眠る。私は昨夜よく眠れた。"
  },
  "order-takeout": {
    "src": "images/vocabulary/new/order-takeout.svg",
    "alt": "「order takeout」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「order takeout」＝出前を注文する。今夜は出前を注文しましょう。"
  },
  "currency-exchange": {
    "src": "images/vocabulary/new/currency-exchange.svg",
    "alt": "「currency exchange」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「currency exchange」＝両替所。両替所は閉まっています。"
  },
  "go-past-the-school": {
    "src": "images/vocabulary/new/go-past-the-school.svg",
    "alt": "「go past the school」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「go past the school」＝学校を通り過ぎる。学校を通り過ぎて左に曲がってください。"
  },
  "wipe-up-the-spill": {
    "src": "images/vocabulary/new/wipe-up-the-spill.svg",
    "alt": "「wipe up the spill」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「wipe up the spill」＝こぼれた物を拭く。こぼれた物を今すぐ拭いてください。"
  },
  "delete-a-file": {
    "src": "images/vocabulary/new/delete-a-file.svg",
    "alt": "「delete a file」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「delete a file」＝ファイルを削除する。まだそのファイルを削除しないで。"
  },
  "be-moved-by": {
    "src": "images/vocabulary/new/be-moved-by.svg",
    "alt": "「be moved by」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be moved by」＝〜に感動する。その話に感動しました。"
  },
  "youve-been-a-big-help": {
    "src": "images/vocabulary/new/youve-been-a-big-help.svg",
    "alt": "「you've been a big help」を表すシーン。箱を運ぶ人に手を貸している場面。",
    "caption": "「you've been a big help」＝とても助かりました。今日はとても助かりました。"
  },
  "go-to-the-library": {
    "src": "images/vocabulary/new/go-to-the-library.svg",
    "alt": "「go to the library」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to the library」＝図書館に行く。私たちは日曜日に図書館に行きます。"
  },
  "on-a-daily-basis": {
    "src": "images/vocabulary/new/on-a-daily-basis.svg",
    "alt": "「on a daily basis」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「on a daily basis」＝日々、毎日。彼は毎日読書をする。"
  },
  "have-a-bad-dream": {
    "src": "images/vocabulary/new/have-a-bad-dream.svg",
    "alt": "「have a bad dream」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「have a bad dream」＝悪い夢を見る。その子は悪い夢を見た。"
  },
  "eat-in": {
    "src": "images/vocabulary/new/eat-in.svg",
    "alt": "「eat in」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat in」＝店内で食べる。店内で食べるか持ち帰るか選べます。"
  },
  "service-charge": {
    "src": "images/vocabulary/new/service-charge.svg",
    "alt": "「service charge」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「service charge」＝サービス料。10パーセントのサービス料がかかります。"
  },
  "walk-along-the-river": {
    "src": "images/vocabulary/new/walk-along-the-river.svg",
    "alt": "「walk along the river」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「walk along the river」＝川沿いを歩く。私たちは夕暮れに川沿いを歩きました。"
  },
  "mop-up-the-water": {
    "src": "images/vocabulary/new/mop-up-the-water.svg",
    "alt": "「mop up the water」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「mop up the water」＝水をモップで拭き取る。彼は水を素早く拭き取りました。"
  },
  "copy-and-paste": {
    "src": "images/vocabulary/new/copy-and-paste.svg",
    "alt": "「copy and paste」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「copy and paste」＝コピーして貼り付ける。住所をここにコピーして貼り付けて。"
  },
  "feel-uneasy": {
    "src": "images/vocabulary/new/feel-uneasy.svg",
    "alt": "「feel uneasy」を表すシーン。頭の上に暗い雲が浮かび、心配している人。",
    "caption": "「feel uneasy」＝不安を感じる。その計画に不安を感じます。"
  },
  "owe-someone-a-favor": {
    "src": "images/vocabulary/new/owe-someone-a-favor.svg",
    "alt": "「owe someone a favor」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「owe someone a favor」＝〜に借りがある。これで君に借りができたね。"
  },
  "watch-a-match": {
    "src": "images/vocabulary/new/watch-a-match.svg",
    "alt": "「watch a match」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「watch a match」＝試合を観る。彼らはパブで試合を観ました。"
  },
  "every-other-week": {
    "src": "images/vocabulary/new/every-other-week.svg",
    "alt": "「every other week」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「every other week」＝隔週で。その雑誌は隔週で出る。"
  },
  "toss-and-turn": {
    "src": "images/vocabulary/new/toss-and-turn.svg",
    "alt": "「toss and turn」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「toss and turn」＝寝返りを打つ、眠れずに転々とする。彼は一晩中寝返りを打っていた。"
  },
  "take-away": {
    "src": "images/vocabulary/new/take-away.svg",
    "alt": "「take away」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「take away」＝持ち帰りにする。これを持ち帰りにしてください。"
  },
  "sales-tax": {
    "src": "images/vocabulary/new/sales-tax.svg",
    "alt": "「sales tax」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「sales tax」＝消費税。消費税は価格に含まれています。"
  },
  "follow-the-signs": {
    "src": "images/vocabulary/new/follow-the-signs.svg",
    "alt": "「follow the signs」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「follow the signs」＝標識に従う。出口への標識に従ってください。"
  },
  "dry-the-floor": {
    "src": "images/vocabulary/new/dry-the-floor.svg",
    "alt": "「dry the floor」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「dry the floor」＝床を乾かす。モップがけの後は床を乾かしてください。"
  },
  "log-in-to-the-system": {
    "src": "images/vocabulary/new/log-in-to-the-system.svg",
    "alt": "「log in to the system」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「log in to the system」＝システムにログインする。まずシステムにログインしてください。"
  },
  "be-confused-about": {
    "src": "images/vocabulary/new/be-confused-about.svg",
    "alt": "「be confused about」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be confused about」＝〜について混乱している。彼女は地図に混乱していました。"
  },
  "return-the-favor": {
    "src": "images/vocabulary/new/return-the-favor.svg",
    "alt": "「return the favor」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「return the favor」＝恩返しする。いつか恩返しします。"
  },
  "watch-a-show": {
    "src": "images/vocabulary/new/watch-a-show.svg",
    "alt": "「watch a show」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「watch a show」＝ショーを観る。テレビでショーを観ました。"
  },
  "on-occasion": {
    "src": "images/vocabulary/new/on-occasion.svg",
    "alt": "「on occasion」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「on occasion」＝時折。時折あの店で食べる。"
  },
  "be-sound-asleep": {
    "src": "images/vocabulary/new/be-sound-asleep.svg",
    "alt": "「be sound asleep」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「be sound asleep」＝ぐっすり眠っている。赤ちゃんはぐっすり眠っていた。"
  },
  "delivery-fee": {
    "src": "images/vocabulary/new/delivery-fee.svg",
    "alt": "「delivery fee」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「delivery fee」＝配達料。配達料は五ドルです。"
  },
  "value-added-tax": {
    "src": "images/vocabulary/new/value-added-tax.svg",
    "alt": "「value added tax」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「value added tax」＝付加価値税。これには付加価値税がかかります。"
  },
  "ask-for-directions": {
    "src": "images/vocabulary/new/ask-for-directions.svg",
    "alt": "「ask for directions」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「ask for directions」＝道を尋ねる。私は警官に道を尋ねました。"
  },
  "air-out-the-room": {
    "src": "images/vocabulary/new/air-out-the-room.svg",
    "alt": "「air out the room」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「air out the room」＝部屋の空気を入れ替える。窓を開けて部屋の空気を入れ替えてください。"
  },
  "update-the-software": {
    "src": "images/vocabulary/new/update-the-software.svg",
    "alt": "「update the software」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「update the software」＝ソフトを更新する。昨夜ソフトを更新した。"
  },
  "be-surprised-at": {
    "src": "images/vocabulary/new/be-surprised-at.svg",
    "alt": "「be surprised at」を表すシーン。目を丸くして驚き、星が飛び出している人。",
    "caption": "「be surprised at」＝〜に驚く。その値段に驚きました。"
  },
  "make-it-up-to-you": {
    "src": "images/vocabulary/new/make-it-up-to-you.svg",
    "alt": "「make it up to you」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「make it up to you」＝埋め合わせする。埋め合わせは必ずするよ。"
  },
  "see-a-movie": {
    "src": "images/vocabulary/new/see-a-movie.svg",
    "alt": "「see a movie」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「see a movie」＝映画を観る。今週末映画を観ましょう。"
  },
  "all-over-again": {
    "src": "images/vocabulary/new/all-over-again.svg",
    "alt": "「all over again」を表すシーン。旗を立て、前へ進む矢印が示されている場面。",
    "caption": "「all over again」＝また最初から。また最初からやり直さねばならなかった。"
  },
  "be-fast-asleep": {
    "src": "images/vocabulary/new/be-fast-asleep.svg",
    "alt": "「be fast asleep」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「be fast asleep」＝ぐっすり眠っている。彼女は10時までにぐっすり眠っていた。"
  },
  "deliver-to-my-address": {
    "src": "images/vocabulary/new/deliver-to-my-address.svg",
    "alt": "「deliver to my address」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「deliver to my address」＝私の住所へ届ける。私の住所へ届けてもらえますか。"
  },
  "receipt-number": {
    "src": "images/vocabulary/new/receipt-number.svg",
    "alt": "「receipt number」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「receipt number」＝レシート番号。返品用にレシート番号を控えてください。"
  },
  "give-directions": {
    "src": "images/vocabulary/new/give-directions.svg",
    "alt": "「give directions」を表すシーン。黒板の前で説明し、指し示している人。",
    "caption": "「give directions」＝道を教える。彼女はわかりやすく道を教えてくれました。"
  },
  "let-in-some-fresh-air": {
    "src": "images/vocabulary/new/let-in-some-fresh-air.svg",
    "alt": "「let in some fresh air」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「let in some fresh air」＝新鮮な空気を入れる。新鮮な空気を入れてください。"
  },
  "restart-the-computer": {
    "src": "images/vocabulary/new/restart-the-computer.svg",
    "alt": "「restart the computer」を表すシーン。ノートパソコンとWi-Fiの中で、作業している人。",
    "caption": "「restart the computer」＝パソコンを再起動する。もう一度パソコンを再起動してみて。"
  },
  "be-shocked-by": {
    "src": "images/vocabulary/new/be-shocked-by.svg",
    "alt": "「be shocked by」を表すシーン。目を丸くして驚き、星が飛び出している人。",
    "caption": "「be shocked by」＝〜に衝撃を受ける。私たちはその知らせに衝撃を受けました。"
  },
  "please-accept-this-gift": {
    "src": "images/vocabulary/new/please-accept-this-gift.svg",
    "alt": "「please accept this gift」を表すシーン。二人がうなずき、チェックで同意を示している場面。",
    "caption": "「please accept this gift」＝この品をお受け取りください。このささやかな品をお受け取りください。"
  },
  "go-to-a-party": {
    "src": "images/vocabulary/new/go-to-a-party.svg",
    "alt": "「go to a party」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to a party」＝パーティーに行く。昨夜パーティーに行きました。"
  },
  "day-in-day-out": {
    "src": "images/vocabulary/new/day-in-day-out.svg",
    "alt": "「day in day out」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「day in day out」＝毎日毎日。彼は毎日毎日働いている。"
  },
  "get-a-good-nights-sleep": {
    "src": "images/vocabulary/new/get-a-good-nights-sleep.svg",
    "alt": "「get a good night's sleep」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「get a good night's sleep」＝ぐっすり眠る。ぐっすり眠るようにして。"
  },
  "a-takeout-box": {
    "src": "images/vocabulary/new/a-takeout-box.svg",
    "alt": "「a takeout box」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a takeout box」＝持ち帰り用の箱。彼女は料理を持ち帰り用の箱に詰めました。"
  },
  "ask-for-a-receipt": {
    "src": "images/vocabulary/new/ask-for-a-receipt.svg",
    "alt": "「ask for a receipt」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「ask for a receipt」＝レシートを求める。いつもレシートをもらいましょう。"
  },
  "get-lost": {
    "src": "images/vocabulary/new/get-lost.svg",
    "alt": "「get lost」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「get lost」＝道に迷う。私たちは旧市街で道に迷いました。"
  },
  "water-the-garden": {
    "src": "images/vocabulary/new/water-the-garden.svg",
    "alt": "「water the garden」を表すシーン。植木鉢の植物と花、じょうろが並ぶ場面。",
    "caption": "「water the garden」＝庭に水をやる。彼は毎晩庭に水をやります。"
  },
  "connect-to-wifi": {
    "src": "images/vocabulary/new/connect-to-wifi.svg",
    "alt": "「connect to wifi」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「connect to wifi」＝Wi-Fiに接続する。Wi-Fiに接続できない。"
  },
  "cant-believe-your-eyes": {
    "src": "images/vocabulary/new/cant-believe-your-eyes.svg",
    "alt": "「can't believe your eyes」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「can't believe your eyes」＝自分の目を疑う。自分の目を疑いました。"
  },
  "sorry-for-the-trouble": {
    "src": "images/vocabulary/new/sorry-for-the-trouble.svg",
    "alt": "「sorry for the trouble」を表すシーン。頭を下げて謝り、吹き出しで気持ちを伝えている人。",
    "caption": "「sorry for the trouble」＝ご迷惑をおかけしてすみません。ご迷惑をおかけしてすみません。"
  },
  "have-a-picnic": {
    "src": "images/vocabulary/new/have-a-picnic.svg",
    "alt": "「have a picnic」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「have a picnic」＝ピクニックをする。公園でピクニックをしました。"
  },
  "time-and-again": {
    "src": "images/vocabulary/new/time-and-again.svg",
    "alt": "「time and again」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「time and again」＝何度も。彼女は何度も彼に警告した。"
  },
  "feel-refreshed": {
    "src": "images/vocabulary/new/feel-refreshed.svg",
    "alt": "「feel refreshed」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel refreshed」＝すっきりした気分になる。私はお風呂の後すっきりした気分になる。"
  },
  "order-online": {
    "src": "images/vocabulary/new/order-online.svg",
    "alt": "「order online」を表すシーン。ノートパソコンとWi-Fiの中で、作業している人。",
    "caption": "「order online」＝オンラインで注文する。私たちは初めてオンラインで注文しました。"
  },
  "itemised-receipt": {
    "src": "images/vocabulary/new/itemised-receipt.svg",
    "alt": "「itemised receipt」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「itemised receipt」＝明細付きレシート。明細付きレシートをもらえますか。"
  },
  "lose-your-way": {
    "src": "images/vocabulary/new/lose-your-way.svg",
    "alt": "「lose your way」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「lose your way」＝道を見失う。暗闇で道を見失わないでください。"
  },
  "mow-the-lawn": {
    "src": "images/vocabulary/new/mow-the-lawn.svg",
    "alt": "「mow the lawn」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「mow the lawn」＝芝を刈る。父は日曜に芝を刈ります。"
  },
  "charge-your-phone": {
    "src": "images/vocabulary/new/charge-your-phone.svg",
    "alt": "「charge your phone」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「charge your phone」＝携帯を充電する。携帯を充電する必要がある。"
  },
  "be-sick-with-worry": {
    "src": "images/vocabulary/new/be-sick-with-worry.svg",
    "alt": "「be sick with worry」を表すシーン。頭の上に暗い雲が浮かび、心配している人。",
    "caption": "「be sick with worry」＝心配でたまらない。心配でたまりませんでした。"
  },
  "give-someone-a-call": {
    "src": "images/vocabulary/new/give-someone-a-call.svg",
    "alt": "「give someone a call」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「give someone a call」＝〜に電話する。今夜電話してね。"
  },
  "take-photos": {
    "src": "images/vocabulary/new/take-photos.svg",
    "alt": "「take photos」を表すシーン。カメラを構えて写真を撮っている人。",
    "caption": "「take photos」＝写真を撮る。彼は夕日の写真を撮りました。"
  },
  "as-often-as-possible": {
    "src": "images/vocabulary/new/as-often-as-possible.svg",
    "alt": "「as often as possible」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「as often as possible」＝できるだけ頻繁に。できるだけ頻繁に練習してください。"
  },
  "take-a-warm-bath": {
    "src": "images/vocabulary/new/take-a-warm-bath.svg",
    "alt": "「take a warm bath」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「take a warm bath」＝温かいお風呂に入る。彼女は夜に温かいお風呂に入る。"
  },
  "ready-for-pickup": {
    "src": "images/vocabulary/new/ready-for-pickup.svg",
    "alt": "「ready for pickup」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「ready for pickup」＝受け取り可能。ご注文は受け取り可能です。"
  },
  "shop-assistant": {
    "src": "images/vocabulary/new/shop-assistant.svg",
    "alt": "「shop assistant」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shop assistant」＝店員。店員はとても親切でした。"
  },
  "show-me-the-way": {
    "src": "images/vocabulary/new/show-me-the-way.svg",
    "alt": "「show me the way」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「show me the way」＝道を教えてください。道を教えてもらえますか。"
  },
  "cut-the-grass": {
    "src": "images/vocabulary/new/cut-the-grass.svg",
    "alt": "「cut the grass」を表すシーン。植木鉢の植物と花、じょうろが並ぶ場面。",
    "caption": "「cut the grass」＝草を刈る。私たちはすぐに草を刈る必要があります。"
  },
  "share-a-document": {
    "src": "images/vocabulary/new/share-a-document.svg",
    "alt": "「share a document」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「share a document」＝書類を共有する。彼女は書類を全員と共有した。"
  },
  "lose-sleep-over": {
    "src": "images/vocabulary/new/lose-sleep-over.svg",
    "alt": "「lose sleep over」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「lose sleep over」＝〜のことで眠れないほど心配する。そのことで悩みすぎないでください。"
  },
  "be-on-the-phone": {
    "src": "images/vocabulary/new/be-on-the-phone.svg",
    "alt": "「be on the phone」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「be on the phone」＝電話中である。彼女は今電話中です。"
  },
  "meet-up": {
    "src": "images/vocabulary/new/meet-up.svg",
    "alt": "「meet up」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「meet up」＝会う、集まる。仕事の後に会いましょう。"
  },
  "from-day-to-day": {
    "src": "images/vocabulary/new/from-day-to-day.svg",
    "alt": "「from day to day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「from day to day」＝日ごとに。天気は日ごとに変わる。"
  },
  "soak-in-the-bath": {
    "src": "images/vocabulary/new/soak-in-the-bath.svg",
    "alt": "「soak in the bath」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「soak in the bath」＝お風呂にゆっくり浸かる。彼は1時間お風呂にゆっくり浸かった。"
  },
  "a-delivery-driver": {
    "src": "images/vocabulary/new/a-delivery-driver.svg",
    "alt": "「a delivery driver」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a delivery driver」＝配達員。配達員が私に二回電話しました。"
  },
  "store-manager": {
    "src": "images/vocabulary/new/store-manager.svg",
    "alt": "「store manager」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「store manager」＝店長。店長が苦情に対応しました。"
  },
  "where-is-the-station": {
    "src": "images/vocabulary/new/where-is-the-station.svg",
    "alt": "「where is the station」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「where is the station」＝駅はどこですか。駅はどこですか。"
  },
  "rake-the-leaves": {
    "src": "images/vocabulary/new/rake-the-leaves.svg",
    "alt": "「rake the leaves」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「rake the leaves」＝落ち葉を熊手で集める。彼は秋に落ち葉を熊手で集めます。"
  },
  "attach-a-file": {
    "src": "images/vocabulary/new/attach-a-file.svg",
    "alt": "「attach a file」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「attach a file」＝ファイルを添付する。メールにファイルを添付した。"
  },
  "keep-calm": {
    "src": "images/vocabulary/new/keep-calm.svg",
    "alt": "「keep calm」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「keep calm」＝落ち着いている。落ち着いてここにいてください。"
  },
  "hold-the-line": {
    "src": "images/vocabulary/new/hold-the-line.svg",
    "alt": "「hold the line」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「hold the line」＝電話を切らずに待つ。電話を切らずに少しお待ちください。"
  },
  "put-on-a-show": {
    "src": "images/vocabulary/new/put-on-a-show.svg",
    "alt": "「put on a show」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put on a show」＝ショーを行う。生徒たちはショーを行いました。"
  },
  "at-all-times": {
    "src": "images/vocabulary/new/at-all-times.svg",
    "alt": "「at all times」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「at all times」＝常に。常にバッグを持っていてください。"
  },
  "wash-ones-hair": {
    "src": "images/vocabulary/new/wash-ones-hair.svg",
    "alt": "「wash one's hair」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash one's hair」＝髪を洗う。彼女は寝る前に髪を洗った。"
  },
  "a-cutting-board": {
    "src": "images/vocabulary/new/a-cutting-board.svg",
    "alt": "「a cutting board」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a cutting board」＝まな板。野菜をまな板に置いてください。"
  },
  "security-guard": {
    "src": "images/vocabulary/new/security-guard.svg",
    "alt": "「security guard」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「security guard」＝警備員。警備員が私のかばんを確認しました。"
  },
  "which-way-is-it": {
    "src": "images/vocabulary/new/which-way-is-it.svg",
    "alt": "「which way is it」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「which way is it」＝どちらの方向ですか。ビーチはどちらの方向ですか。"
  },
  "pull-out-the-weeds": {
    "src": "images/vocabulary/new/pull-out-the-weeds.svg",
    "alt": "「pull out the weeds」を表すシーン。植木鉢の植物と花、じょうろが並ぶ場面。",
    "caption": "「pull out the weeds」＝雑草を抜く。彼女は手で雑草を抜きました。"
  },
  "download-the-app": {
    "src": "images/vocabulary/new/download-the-app.svg",
    "alt": "「download the app」を表すシーン。ノートパソコンとWi-Fiの中で、作業している人。",
    "caption": "「download the app」＝アプリをダウンロードする。サイトからアプリをダウンロードして。"
  },
  "stay-positive": {
    "src": "images/vocabulary/new/stay-positive.svg",
    "alt": "「stay positive」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「stay positive」＝前向きでいる。前向きでいるようにしてください。"
  },
  "put-someone-through": {
    "src": "images/vocabulary/new/put-someone-through.svg",
    "alt": "「put someone through」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put someone through」＝〜につなぐ。今つなぎます。"
  },
  "take-place": {
    "src": "images/vocabulary/new/take-place.svg",
    "alt": "「take place」を表すシーン。トロフィーを掲げ、紙吹雪の中で喜ぶ人。",
    "caption": "「take place」＝行われる、起こる。コンサートは日曜日に行われます。"
  },
  "every-so-often": {
    "src": "images/vocabulary/new/every-so-often.svg",
    "alt": "「every so often」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「every so often」＝時々。時々映画に行く。"
  },
  "blow-ones-nose": {
    "src": "images/vocabulary/new/blow-ones-nose.svg",
    "alt": "「blow one's nose」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「blow one's nose」＝鼻をかむ。彼は大きな音で鼻をかんだ。"
  },
  "a-sharp-knife": {
    "src": "images/vocabulary/new/a-sharp-knife.svg",
    "alt": "「a sharp knife」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a sharp knife」＝よく切れる包丁。肉にはよく切れる包丁を使ってください。"
  },
  "staff-discount": {
    "src": "images/vocabulary/new/staff-discount.svg",
    "alt": "「staff discount」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「staff discount」＝従業員割引。ここでは従業員割引があります。"
  },
  "is-it-far": {
    "src": "images/vocabulary/new/is-it-far.svg",
    "alt": "「is it far」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「is it far」＝遠いですか。ホテルから遠いですか。"
  },
  "plant-some-flowers": {
    "src": "images/vocabulary/new/plant-some-flowers.svg",
    "alt": "「plant some flowers」を表すシーン。植木鉢の植物と花、じょうろが並ぶ場面。",
    "caption": "「plant some flowers」＝花を植える。ここに花を植えましょう。"
  },
  "upload-a-photo": {
    "src": "images/vocabulary/new/upload-a-photo.svg",
    "alt": "「upload a photo」を表すシーン。カメラを構えて写真を撮っている人。",
    "caption": "「upload a photo」＝写真をアップロードする。共有フォルダーに写真をアップロードして。"
  },
  "think-positive": {
    "src": "images/vocabulary/new/think-positive.svg",
    "alt": "「think positive」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「think positive」＝前向きに考える。前向きに考えて続けてください。"
  },
  "be-cut-off": {
    "src": "images/vocabulary/new/be-cut-off.svg",
    "alt": "「be cut off」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「be cut off」＝電話が切れる。通話中に電話が切れた。"
  },
  "box-office": {
    "src": "images/vocabulary/new/box-office.svg",
    "alt": "「box office」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「box office」＝興行収入、切符売り場。その映画は興行収入記録を破りました。"
  },
  "for-the-most-part": {
    "src": "images/vocabulary/new/for-the-most-part.svg",
    "alt": "「for the most part」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「for the most part」＝大部分は。大部分の生徒は静かだった。"
  },
  "put-on-a-face-mask": {
    "src": "images/vocabulary/new/put-on-a-face-mask.svg",
    "alt": "「put on a face mask」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「put on a face mask」＝フェイスマスクをする。彼女はフェイスマスクをした。"
  },
  "a-wooden-spoon": {
    "src": "images/vocabulary/new/a-wooden-spoon.svg",
    "alt": "「a wooden spoon」を表すシーン。山と川、木が広がる自然の風景。",
    "caption": "「a wooden spoon」＝木製のスプーン。木製のスプーンでソースをかき混ぜてください。"
  },
  "opening-hours": {
    "src": "images/vocabulary/new/opening-hours.svg",
    "alt": "「opening hours」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「opening hours」＝営業時間。営業時間は何時ですか。"
  },
  "its-a-ten-minute-walk": {
    "src": "images/vocabulary/new/its-a-ten-minute-walk.svg",
    "alt": "「it's a ten-minute walk」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「it's a ten-minute walk」＝徒歩10分です。ここから徒歩10分です。"
  },
  "take-care-of-the-garden": {
    "src": "images/vocabulary/new/take-care-of-the-garden.svg",
    "alt": "「take care of the garden」を表すシーン。植木鉢の植物と花、じょうろが並ぶ場面。",
    "caption": "「take care of the garden」＝庭の手入れをする。彼は庭の手入れをよくします。"
  },
  "scan-a-document": {
    "src": "images/vocabulary/new/scan-a-document.svg",
    "alt": "「scan a document」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「scan a document」＝書類をスキャンする。その書類をスキャンしてもらえますか。"
  },
  "feel-confident": {
    "src": "images/vocabulary/new/feel-confident.svg",
    "alt": "「feel confident」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel confident」＝自信を感じる。試験に自信があります。"
  },
  "call-at-the-office": {
    "src": "images/vocabulary/new/call-at-the-office.svg",
    "alt": "「call at the office」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「call at the office」＝会社に電話する。明日会社に電話して。"
  },
  "hit-the-town": {
    "src": "images/vocabulary/new/hit-the-town.svg",
    "alt": "「hit the town」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「hit the town」＝街へ遊びに行く。私たちは土曜日に街へ遊びに行きました。"
  },
  "in-a-hurry": {
    "src": "images/vocabulary/new/in-a-hurry.svg",
    "alt": "「in a hurry」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「in a hurry」＝急いで。彼女は急いで出て行った。"
  },
  "put-on-hand-cream": {
    "src": "images/vocabulary/new/put-on-hand-cream.svg",
    "alt": "「put on hand cream」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「put on hand cream」＝ハンドクリームを塗る。彼は寝る前にハンドクリームを塗った。"
  },
  "a-mixing-bowl": {
    "src": "images/vocabulary/new/a-mixing-bowl.svg",
    "alt": "「a mixing bowl」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a mixing bowl」＝混ぜる用のボウル。卵を混ぜる用のボウルに割り入れてください。"
  },
  "closing-time": {
    "src": "images/vocabulary/new/closing-time.svg",
    "alt": "「closing time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「closing time」＝閉店時間。私たちは閉店時間に帰りました。"
  },
  "take-a-shortcut": {
    "src": "images/vocabulary/new/take-a-shortcut.svg",
    "alt": "「take a shortcut」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「take a shortcut」＝近道をする。公園を通る近道をしましょう。"
  },
  "sweep-the-path": {
    "src": "images/vocabulary/new/sweep-the-path.svg",
    "alt": "「sweep the path」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「sweep the path」＝小道を掃く。彼女は毎朝小道を掃きます。"
  },
  "shred-old-papers": {
    "src": "images/vocabulary/new/shred-old-papers.svg",
    "alt": "「shred old papers」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「shred old papers」＝古い書類を細断する。私たちは金曜に古い書類を細断する。"
  },
  "be-proud-of-yourself": {
    "src": "images/vocabulary/new/be-proud-of-yourself.svg",
    "alt": "「be proud of yourself」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be proud of yourself」＝自分を誇りに思う。自分を誇りに思うべきです。"
  },
  "wrong-number": {
    "src": "images/vocabulary/new/wrong-number.svg",
    "alt": "「wrong number」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「wrong number」＝間違い電話。すみません、間違い電話でした。"
  },
  "paint-the-town-red": {
    "src": "images/vocabulary/new/paint-the-town-red.svg",
    "alt": "「paint the town red」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「paint the town red」＝大いに遊び騒ぐ。彼らは昨夜大いに遊び騒ぎました。"
  },
  "in-a-rush": {
    "src": "images/vocabulary/new/in-a-rush.svg",
    "alt": "「in a rush」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「in a rush」＝慌てて。彼は慌てて昼食を食べた。"
  },
  "take-off-ones-makeup": {
    "src": "images/vocabulary/new/take-off-ones-makeup.svg",
    "alt": "「take off one's makeup」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「take off one's makeup」＝化粧を落とす。彼女は丁寧に化粧を落とした。"
  },
  "a-measuring-cup": {
    "src": "images/vocabulary/new/a-measuring-cup.svg",
    "alt": "「a measuring cup」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a measuring cup」＝計量カップ。牛乳には計量カップを使ってください。"
  },
  "out-of-business": {
    "src": "images/vocabulary/new/out-of-business.svg",
    "alt": "「out of business」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「out of business」＝廃業して。そのパン屋は廃業しました。"
  },
  "the-long-way-round": {
    "src": "images/vocabulary/new/the-long-way-round.svg",
    "alt": "「the long way round」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「the long way round」＝遠回り。私たちは遠回りをしました。"
  },
  "wash-the-car": {
    "src": "images/vocabulary/new/wash-the-car.svg",
    "alt": "「wash the car」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash the car」＝車を洗う。父は日曜に車を洗います。"
  },
  "throw-away-trash": {
    "src": "images/vocabulary/new/throw-away-trash.svg",
    "alt": "「throw away trash」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「throw away trash」＝ごみを捨てる。ごみを捨ててください。"
  },
  "trust-your-feelings": {
    "src": "images/vocabulary/new/trust-your-feelings.svg",
    "alt": "「trust your feelings」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「trust your feelings」＝自分の気持ちを信じる。自分の気持ちを信じてください。"
  },
  "dial-the-number": {
    "src": "images/vocabulary/new/dial-the-number.svg",
    "alt": "「dial the number」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「dial the number」＝番号をダイヤルする。番号を注意してダイヤルしてください。"
  },
  "let-your-hair-down": {
    "src": "images/vocabulary/new/let-your-hair-down.svg",
    "alt": "「let your hair down」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「let your hair down」＝くつろぐ、羽目を外す。パーティーで彼女は羽目を外しました。"
  },
  "at-a-fast-pace": {
    "src": "images/vocabulary/new/at-a-fast-pace.svg",
    "alt": "「at a fast pace」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「at a fast pace」＝速いペースで。チームは速いペースで働いた。"
  },
  "wash-off-ones-makeup": {
    "src": "images/vocabulary/new/wash-off-ones-makeup.svg",
    "alt": "「wash off one's makeup」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash off one's makeup」＝化粧を洗い落とす。彼は手早く化粧を洗い落とした。"
  },
  "a-frying-pan": {
    "src": "images/vocabulary/new/a-frying-pan.svg",
    "alt": "「a frying pan」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a frying pan」＝フライパン。フライパンで油を熱してください。"
  },
  "go-bankrupt": {
    "src": "images/vocabulary/new/go-bankrupt.svg",
    "alt": "「go bankrupt」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go bankrupt」＝倒産する。そのチェーンは昨年倒産しました。"
  },
  "keep-going": {
    "src": "images/vocabulary/new/keep-going.svg",
    "alt": "「keep going」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「keep going」＝そのまま進み続ける。もう1マイルそのまま進んでください。"
  },
  "clean-the-balcony": {
    "src": "images/vocabulary/new/clean-the-balcony.svg",
    "alt": "「clean the balcony」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the balcony」＝バルコニーを掃除する。私は今朝バルコニーを掃除しました。"
  },
  "recycle-paper": {
    "src": "images/vocabulary/new/recycle-paper.svg",
    "alt": "「recycle paper」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「recycle paper」＝紙をリサイクルする。このオフィスでは紙をリサイクルする。"
  },
  "follow-your-heart": {
    "src": "images/vocabulary/new/follow-your-heart.svg",
    "alt": "「follow your heart」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「follow your heart」＝心のままに行動する。心のままに選んでください。"
  },
  "busy-line": {
    "src": "images/vocabulary/new/busy-line.svg",
    "alt": "「busy line」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「busy line」＝話し中。午前中ずっと話し中だった。"
  },
  "have-a-night-in": {
    "src": "images/vocabulary/new/have-a-night-in.svg",
    "alt": "「have a night in」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「have a night in」＝家で夜を過ごす。今夜は家で過ごしましょう。"
  },
  "at-a-slow-pace": {
    "src": "images/vocabulary/new/at-a-slow-pace.svg",
    "alt": "「at a slow pace」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「at a slow pace」＝ゆっくりしたペースで。私たちはゆっくりしたペースで歩いた。"
  },
  "trim-ones-nails": {
    "src": "images/vocabulary/new/trim-ones-nails.svg",
    "alt": "「trim one's nails」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「trim one's nails」＝爪を切る。私は毎週爪を切る。"
  },
  "a-saucepan": {
    "src": "images/vocabulary/new/a-saucepan.svg",
    "alt": "「a saucepan」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「a saucepan」＝片手鍋。片手鍋でお湯を沸かしてください。"
  },
  "in-business": {
    "src": "images/vocabulary/new/in-business.svg",
    "alt": "「in business」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「in business」＝営業して。彼らは何十年も営業しています。"
  },
  "walk-up-the-hill": {
    "src": "images/vocabulary/new/walk-up-the-hill.svg",
    "alt": "「walk up the hill」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「walk up the hill」＝坂を上る。私たちはゆっくり坂を上りました。"
  },
  "water-the-flowers": {
    "src": "images/vocabulary/new/water-the-flowers.svg",
    "alt": "「water the flowers」を表すシーン。植木鉢の植物と花、じょうろが並ぶ場面。",
    "caption": "「water the flowers」＝花に水をやる。彼女は毎日花に水をやります。"
  },
  "stack-the-chairs": {
    "src": "images/vocabulary/new/stack-the-chairs.svg",
    "alt": "「stack the chairs」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「stack the chairs」＝椅子を重ねる。使用後に椅子を重ねてください。"
  },
  "hide-your-feelings": {
    "src": "images/vocabulary/new/hide-your-feelings.svg",
    "alt": "「hide your feelings」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「hide your feelings」＝感情を隠す。彼は感情をうまく隠します。"
  },
  "hang-on-a-second": {
    "src": "images/vocabulary/new/hang-on-a-second.svg",
    "alt": "「hang on a second」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「hang on a second」＝ちょっと待って。ちょっと待って、彼が来るから。"
  },
  "binge-watch-a-series": {
    "src": "images/vocabulary/new/binge-watch-a-series.svg",
    "alt": "「binge-watch a series」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「binge-watch a series」＝シリーズを一気見する。先週末にシリーズを一気見しました。"
  },
  "in-a-loud-voice": {
    "src": "images/vocabulary/new/in-a-loud-voice.svg",
    "alt": "「in a loud voice」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in a loud voice」＝大声で。彼は大声で話した。"
  },
  "clip-ones-nails": {
    "src": "images/vocabulary/new/clip-ones-nails.svg",
    "alt": "「clip one's nails」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「clip one's nails」＝爪を切る。彼はお風呂で爪を切った。"
  },
  "a-baking-sheet": {
    "src": "images/vocabulary/new/a-baking-sheet.svg",
    "alt": "「a baking sheet」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a baking sheet」＝天板。クッキーを天板に並べてください。"
  },
  "corner-the-market": {
    "src": "images/vocabulary/new/corner-the-market.svg",
    "alt": "「corner the market」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「corner the market」＝市場を独占する。彼らは地元市場を独占しました。"
  },
  "walk-down-the-street": {
    "src": "images/vocabulary/new/walk-down-the-street.svg",
    "alt": "「walk down the street」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「walk down the street」＝通りを歩く。彼女は一人で通りを歩きました。"
  },
  "clean-the-cage": {
    "src": "images/vocabulary/new/clean-the-cage.svg",
    "alt": "「clean the cage」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the cage」＝かごを掃除する。彼は毎週かごを掃除します。"
  },
  "put-up-a-poster": {
    "src": "images/vocabulary/new/put-up-a-poster.svg",
    "alt": "「put up a poster」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put up a poster」＝ポスターを貼る。私たちは今日ポスターを貼った。"
  },
  "show-your-feelings": {
    "src": "images/vocabulary/new/show-your-feelings.svg",
    "alt": "「show your feelings」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「show your feelings」＝感情を表す。彼女は感情をあらわにします。"
  },
  "put-on-speaker": {
    "src": "images/vocabulary/new/put-on-speaker.svg",
    "alt": "「put on speaker」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「put on speaker」＝スピーカーにする。スピーカーにしてもらえる?"
  },
  "a-good-laugh": {
    "src": "images/vocabulary/new/a-good-laugh.svg",
    "alt": "「a good laugh」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「a good laugh」＝大笑い。その番組で私たちは大笑いしました。"
  },
  "in-a-low-voice": {
    "src": "images/vocabulary/new/in-a-low-voice.svg",
    "alt": "「in a low voice」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in a low voice」＝小さな声で。彼女は小さな声で答えた。"
  },
  "put-on-socks": {
    "src": "images/vocabulary/new/put-on-socks.svg",
    "alt": "「put on socks」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「put on socks」＝靴下をはく。彼は靴下をはいて靴を履いた。"
  },
  "a-kitchen-towel": {
    "src": "images/vocabulary/new/a-kitchen-towel.svg",
    "alt": "「a kitchen towel」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「a kitchen towel」＝台所用タオル。台所用タオルでカウンターを拭いてください。"
  },
  "brand-new": {
    "src": "images/vocabulary/new/brand-new.svg",
    "alt": "「brand new」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「brand new」＝新品の。新品の携帯を買いました。"
  },
  "at-the-corner-of-the-street": {
    "src": "images/vocabulary/new/at-the-corner-of-the-street.svg",
    "alt": "「at the corner of the street」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「at the corner of the street」＝通りの角に。通りの角に店があります。"
  },
  "take-out-the-pet-waste": {
    "src": "images/vocabulary/new/take-out-the-pet-waste.svg",
    "alt": "「take out the pet waste」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「take out the pet waste」＝ペットの汚物を出す。ペットの汚物を出してください。"
  },
  "hang-a-calendar": {
    "src": "images/vocabulary/new/hang-a-calendar.svg",
    "alt": "「hang a calendar」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「hang a calendar」＝カレンダーを掛ける。彼女は壁にカレンダーを掛けた。"
  },
  "control-your-temper": {
    "src": "images/vocabulary/new/control-your-temper.svg",
    "alt": "「control your temper」を表すシーン。腕を組んで怒り、頭から湯気が立っている人。",
    "caption": "「control your temper」＝怒りを抑える。怒りを抑えるようにしてください。"
  },
  "phone-in": {
    "src": "images/vocabulary/new/phone-in.svg",
    "alt": "「phone in」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「phone in」＝電話で知らせる。彼女は電話で注文した。"
  },
  "on-holiday": {
    "src": "images/vocabulary/new/on-holiday.svg",
    "alt": "「on holiday」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「on holiday」＝休暇中で。彼女は今週休暇中です。"
  },
  "by-hand": {
    "src": "images/vocabulary/new/by-hand.svg",
    "alt": "「by hand」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「by hand」＝手で、手作業で。このセーターは手作りだ。"
  },
  "take-off-ones-socks": {
    "src": "images/vocabulary/new/take-off-ones-socks.svg",
    "alt": "「take off one's socks」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「take off one's socks」＝靴下を脱ぐ。彼女はまず靴下を脱いだ。"
  },
  "a-pair-of-tongs": {
    "src": "images/vocabulary/new/a-pair-of-tongs.svg",
    "alt": "「a pair of tongs」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a pair of tongs」＝トング一組。トング一組でソーセージを返してください。"
  },
  "used-goods": {
    "src": "images/vocabulary/new/used-goods.svg",
    "alt": "「used goods」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「used goods」＝中古品。その店は中古品を売っています。"
  },
  "on-the-other-side": {
    "src": "images/vocabulary/new/on-the-other-side.svg",
    "alt": "「on the other side」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on the other side」＝反対側に。銀行は反対側にあります。"
  },
  "fix-the-gate": {
    "src": "images/vocabulary/new/fix-the-gate.svg",
    "alt": "「fix the gate」を表すシーン。工具を使って修理している人。",
    "caption": "「fix the gate」＝門を直す。彼は先週末門を直しました。"
  },
  "keep-the-office-quiet": {
    "src": "images/vocabulary/new/keep-the-office-quiet.svg",
    "alt": "「keep the office quiet」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「keep the office quiet」＝オフィスを静かに保つ。今日はオフィスを静かに保ってください。"
  },
  "get-along-with": {
    "src": "images/vocabulary/new/get-along-with.svg",
    "alt": "「get along with」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get along with」＝〜と仲良くする。姉と仲良くしています。"
  },
  "ring-someone-up": {
    "src": "images/vocabulary/new/ring-someone-up.svg",
    "alt": "「ring someone up」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「ring someone up」＝〜に電話する。後で電話するね。"
  },
  "take-a-holiday": {
    "src": "images/vocabulary/new/take-a-holiday.svg",
    "alt": "「take a holiday」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「take a holiday」＝休暇を取る。彼はスペインで休暇を取りました。"
  },
  "by-heart": {
    "src": "images/vocabulary/new/by-heart.svg",
    "alt": "「by heart」を表すシーン。本を開き、電球が光って何かを理解した人。",
    "caption": "「by heart」＝暗記して。その歌を暗記している。"
  },
  "hang-up-ones-clothes": {
    "src": "images/vocabulary/new/hang-up-ones-clothes.svg",
    "alt": "「hang up one's clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「hang up one's clothes」＝服を掛ける、服をしまう。彼は服をきちんと掛けた。"
  },
  "put-on-the-lid": {
    "src": "images/vocabulary/new/put-on-the-lid.svg",
    "alt": "「put on the lid」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「put on the lid」＝ふたをする。ふたをして火を弱めてください。"
  },
  "second-hand-shop": {
    "src": "images/vocabulary/new/second-hand-shop.svg",
    "alt": "「second hand shop」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「second hand shop」＝中古品店。中古品店で見つけました。"
  },
  "right-next-door": {
    "src": "images/vocabulary/new/right-next-door.svg",
    "alt": "「right next door」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「right next door」＝すぐ隣に。パン屋はすぐ隣です。"
  },
  "paint-the-fence": {
    "src": "images/vocabulary/new/paint-the-fence.svg",
    "alt": "「paint the fence」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「paint the fence」＝塀を塗る。私たちは塀を茶色に塗りました。"
  },
  "wear-a-name-tag": {
    "src": "images/vocabulary/new/wear-a-name-tag.svg",
    "alt": "「wear a name tag」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「wear a name tag」＝名札を付ける。ここでは全員が名札を付けている。"
  },
  "fall-out-with": {
    "src": "images/vocabulary/new/fall-out-with.svg",
    "alt": "「fall out with」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「fall out with」＝〜と仲たがいする。彼は友達と仲たがいしました。"
  },
  "get-through-to": {
    "src": "images/vocabulary/new/get-through-to.svg",
    "alt": "「get through to」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get through to」＝〜につながる。彼女につながらなかった。"
  },
  "summer-holiday": {
    "src": "images/vocabulary/new/summer-holiday.svg",
    "alt": "「summer holiday」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「summer holiday」＝夏休み。夏休みは来週始まります。"
  },
  "by-accident": {
    "src": "images/vocabulary/new/by-accident.svg",
    "alt": "「by accident」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「by accident」＝偶然に。偶然その店を見つけた。"
  },
  "lay-out-clothes": {
    "src": "images/vocabulary/new/lay-out-clothes.svg",
    "alt": "「lay out clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「lay out clothes」＝服を用意しておく。彼女は明日の服を用意しておいた。"
  },
  "take-off-the-lid": {
    "src": "images/vocabulary/new/take-off-the-lid.svg",
    "alt": "「take off the lid」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「take off the lid」＝ふたを取る。注意してふたを取ってください。"
  },
  "antique-shop": {
    "src": "images/vocabulary/new/antique-shop.svg",
    "alt": "「antique shop」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「antique shop」＝骨董品店。その骨董品店は小さいです。"
  },
  "in-the-city-centre": {
    "src": "images/vocabulary/new/in-the-city-centre.svg",
    "alt": "「in the city centre」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「in the city centre」＝市内中心部に。私たちは市内中心部に泊まりました。"
  },
  "clean-the-gutter": {
    "src": "images/vocabulary/new/clean-the-gutter.svg",
    "alt": "「clean the gutter」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the gutter」＝雨どいを掃除する。彼らは毎年秋に雨どいを掃除します。"
  },
  "dress-smartly": {
    "src": "images/vocabulary/new/dress-smartly.svg",
    "alt": "「dress smartly」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「dress smartly」＝きちんとした服装をする。明日は来訪者はきちんとした服装をすべきだ。"
  },
  "make-up-with": {
    "src": "images/vocabulary/new/make-up-with.svg",
    "alt": "「make up with」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「make up with」＝〜と仲直りする。彼女は友達と仲直りしました。"
  },
  "take-a-call": {
    "src": "images/vocabulary/new/take-a-call.svg",
    "alt": "「take a call」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「take a call」＝電話に出る。ごめん、この電話に出ないと。"
  },
  "winter-holiday": {
    "src": "images/vocabulary/new/winter-holiday.svg",
    "alt": "「winter holiday」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「winter holiday」＝冬休み。冬休みに家族を訪ねました。"
  },
  "in-person": {
    "src": "images/vocabulary/new/in-person.svg",
    "alt": "「in person」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in person」＝直接会って。直接来て申し込んでください。"
  },
  "set-out-ones-clothes": {
    "src": "images/vocabulary/new/set-out-ones-clothes.svg",
    "alt": "「set out one's clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「set out one's clothes」＝服を用意する。彼は昨夜服を用意した。"
  },
  "heat-the-pan": {
    "src": "images/vocabulary/new/heat-the-pan.svg",
    "alt": "「heat the pan」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「heat the pan」＝フライパンを温める。油を加える前にフライパンを温めてください。"
  },
  "charity-shop": {
    "src": "images/vocabulary/new/charity-shop.svg",
    "alt": "「charity shop」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「charity shop」＝チャリティーショップ。古着をチャリティーショップに寄付して。"
  },
  "out-of-town": {
    "src": "images/vocabulary/new/out-of-town.svg",
    "alt": "「out of town」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「out of town」＝町の外れに、不在で。その工場は町の外れにあります。"
  },
  "shovel-the-snow": {
    "src": "images/vocabulary/new/shovel-the-snow.svg",
    "alt": "「shovel the snow」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「shovel the snow」＝雪かきをする。私たちは毎冬雪かきをします。"
  },
  "take-a-lunch-break": {
    "src": "images/vocabulary/new/take-a-lunch-break.svg",
    "alt": "「take a lunch break」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「take a lunch break」＝昼休みを取る。私は正午に昼休みを取る。"
  },
  "have-a-good-relationship": {
    "src": "images/vocabulary/new/have-a-good-relationship.svg",
    "alt": "「have a good relationship」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「have a good relationship」＝良い関係を築いている。二人は良い関係を築いています。"
  },
  "return-a-call": {
    "src": "images/vocabulary/new/return-a-call.svg",
    "alt": "「return a call」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「return a call」＝折り返し電話する。今朝彼に折り返し電話した。"
  },
  "public-holiday": {
    "src": "images/vocabulary/new/public-holiday.svg",
    "alt": "「public holiday」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「public holiday」＝祝日。月曜日は祝日です。"
  },
  "in-private": {
    "src": "images/vocabulary/new/in-private.svg",
    "alt": "「in private」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in private」＝内緒で、個人的に。彼らは内緒で話した。"
  },
  "go-to-the-bathroom": {
    "src": "images/vocabulary/new/go-to-the-bathroom.svg",
    "alt": "「go to the bathroom」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to the bathroom」＝トイレに行く。私は夜中にトイレに行った。"
  },
  "bring-to-a-boil": {
    "src": "images/vocabulary/new/bring-to-a-boil.svg",
    "alt": "「bring to a boil」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「bring to a boil」＝沸騰させる。お湯を沸騰させてください。"
  },
  "chain-of-shops": {
    "src": "images/vocabulary/new/chain-of-shops.svg",
    "alt": "「chain of shops」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「chain of shops」＝店舗チェーン。それは大きな店舗チェーンです。"
  },
  "in-the-middle-of-nowhere": {
    "src": "images/vocabulary/new/in-the-middle-of-nowhere.svg",
    "alt": "「in the middle of nowhere」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in the middle of nowhere」＝何もない場所に。私たちのホテルは何もない場所にありました。"
  },
  "run-errands": {
    "src": "images/vocabulary/new/run-errands.svg",
    "alt": "「run errands」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「run errands」＝用事を済ませる。今日は用事を済ませなければなりません。"
  },
  "eat-at-your-desk": {
    "src": "images/vocabulary/new/eat-at-your-desk.svg",
    "alt": "「eat at your desk」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat at your desk」＝机で食べる。机で食べないでください。"
  },
  "break-up-with": {
    "src": "images/vocabulary/new/break-up-with.svg",
    "alt": "「break up with」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「break up with」＝〜と別れる。彼は彼女と別れました。"
  },
  "miss-a-call": {
    "src": "images/vocabulary/new/miss-a-call.svg",
    "alt": "「miss a call」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「miss a call」＝電話に出損なう。あなたからの電話を3回逃した。"
  },
  "national-holiday": {
    "src": "images/vocabulary/new/national-holiday.svg",
    "alt": "「national holiday」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「national holiday」＝国民の祝日。店は祝日に閉まります。"
  },
  "in-secret": {
    "src": "images/vocabulary/new/in-secret.svg",
    "alt": "「in secret」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in secret」＝秘密で。彼らは何ヶ月も秘密で会った。"
  },
  "use-the-bathroom": {
    "src": "images/vocabulary/new/use-the-bathroom.svg",
    "alt": "「use the bathroom」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「use the bathroom」＝トイレを使う。トイレを使ってもいいですか。"
  },
  "reduce-the-heat": {
    "src": "images/vocabulary/new/reduce-the-heat.svg",
    "alt": "「reduce the heat」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「reduce the heat」＝火を弱める。火を弱めてやさしく煮込んでください。"
  },
  "high-street": {
    "src": "images/vocabulary/new/high-street.svg",
    "alt": "「high street」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「high street」＝目抜き通り。目抜き通りは店でいっぱいです。"
  },
  "off-the-beaten-track": {
    "src": "images/vocabulary/new/off-the-beaten-track.svg",
    "alt": "「off the beaten track」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「off the beaten track」＝人里離れた。私たちは人里離れた村を見つけました。"
  },
  "go-to-the-laundromat": {
    "src": "images/vocabulary/new/go-to-the-laundromat.svg",
    "alt": "「go to the laundromat」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to the laundromat」＝コインランドリーに行く。私たちは近くのコインランドリーに行きます。"
  },
  "leave-a-note": {
    "src": "images/vocabulary/new/leave-a-note.svg",
    "alt": "「leave a note」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「leave a note」＝メモを残す。あなたにメモを残した。"
  },
  "get-married-to": {
    "src": "images/vocabulary/new/get-married-to.svg",
    "alt": "「get married to」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「get married to」＝〜と結婚する。彼女は医者と結婚しました。"
  },
  "leave-a-voice-mail": {
    "src": "images/vocabulary/new/leave-a-voice-mail.svg",
    "alt": "「leave a voice mail」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「leave a voice mail」＝ボイスメールを残す。彼にボイスメールを残した。"
  },
  "holiday-resort": {
    "src": "images/vocabulary/new/holiday-resort.svg",
    "alt": "「holiday resort」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「holiday resort」＝リゾート地。彼らはリゾート地に泊まりました。"
  },
  "in-silence": {
    "src": "images/vocabulary/new/in-silence.svg",
    "alt": "「in silence」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in silence」＝静かに。私たちは静かに夕食を食べた。"
  },
  "take-a-deep-breath": {
    "src": "images/vocabulary/new/take-a-deep-breath.svg",
    "alt": "「take a deep breath」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「take a deep breath」＝深呼吸する。彼女は深呼吸して微笑んだ。"
  },
  "simmer-for-ten-minutes": {
    "src": "images/vocabulary/new/simmer-for-ten-minutes.svg",
    "alt": "「simmer for ten minutes」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「simmer for ten minutes」＝十分間煮込む。かき混ぜずに十分間煮込んでください。"
  },
  "retail-park": {
    "src": "images/vocabulary/new/retail-park.svg",
    "alt": "「retail park」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「retail park」＝郊外型商業施設。私たちは郊外型商業施設へ車で行きました。"
  },
  "take-the-scenic-route": {
    "src": "images/vocabulary/new/take-the-scenic-route.svg",
    "alt": "「take the scenic route」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「take the scenic route」＝景色の良い道を通る。今日は景色の良い道を通りましょう。"
  },
  "pick-up-the-dry-cleaning": {
    "src": "images/vocabulary/new/pick-up-the-dry-cleaning.svg",
    "alt": "「pick up the dry cleaning」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「pick up the dry cleaning」＝クリーニングを受け取る。後でクリーニングを受け取ります。"
  },
  "answer-the-door": {
    "src": "images/vocabulary/new/answer-the-door.svg",
    "alt": "「answer the door」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「answer the door」＝玄関に出る。今玄関に出てもらえますか。"
  },
  "be-close-to": {
    "src": "images/vocabulary/new/be-close-to.svg",
    "alt": "「be close to」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be close to」＝〜と親しい。いとこと親しくしています。"
  },
  "call-for-help": {
    "src": "images/vocabulary/new/call-for-help.svg",
    "alt": "「call for help」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「call for help」＝助けを求めて電話する。彼女はすぐに助けを求めて電話した。"
  },
  "holiday-destination": {
    "src": "images/vocabulary/new/holiday-destination.svg",
    "alt": "「holiday destination」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「holiday destination」＝休暇先。沖縄は人気の休暇先です。"
  },
  "in-a-way": {
    "src": "images/vocabulary/new/in-a-way.svg",
    "alt": "「in a way」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in a way」＝ある意味で。ある意味で彼は正しい。"
  },
  "stretch-ones-legs": {
    "src": "images/vocabulary/new/stretch-ones-legs.svg",
    "alt": "「stretch one's legs」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「stretch one's legs」＝体を伸ばす、歩いて体をほぐす。少し体をほぐそう。"
  },
  "a-pot-of-water": {
    "src": "images/vocabulary/new/a-pot-of-water.svg",
    "alt": "「a pot of water」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a pot of water」＝鍋一杯の水。まず鍋一杯の水を沸かしてください。"
  },
  "shopping-district": {
    "src": "images/vocabulary/new/shopping-district.svg",
    "alt": "「shopping district」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shopping district」＝商店街。ここは主な商店街です。"
  },
  "follow-the-river": {
    "src": "images/vocabulary/new/follow-the-river.svg",
    "alt": "「follow the river」を表すシーン。山と川、木が広がる自然の風景。",
    "caption": "「follow the river」＝川沿いに進む。橋まで川沿いに進んでください。"
  },
  "drop-off-the-clothes": {
    "src": "images/vocabulary/new/drop-off-the-clothes.svg",
    "alt": "「drop off the clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「drop off the clothes」＝服を預ける。彼は今朝服を預けました。"
  },
  "sign-in-at-the-front-desk": {
    "src": "images/vocabulary/new/sign-in-at-the-front-desk.svg",
    "alt": "「sign in at the front desk」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「sign in at the front desk」＝受付で記名する。受付で記名してください。"
  },
  "care-about": {
    "src": "images/vocabulary/new/care-about.svg",
    "alt": "「care about」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「care about」＝〜を気にかける。友達を大切に思っています。"
  },
  "make-a-collect-call": {
    "src": "images/vocabulary/new/make-a-collect-call.svg",
    "alt": "「make a collect call」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「make a collect call」＝コレクトコールをかける。彼は家にコレクトコールをかけた。"
  },
  "holiday-season": {
    "src": "images/vocabulary/new/holiday-season.svg",
    "alt": "「holiday season」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「holiday season」＝休暇シーズン。休暇シーズンはビーチが混みます。"
  },
  "in-some-ways": {
    "src": "images/vocabulary/new/in-some-ways.svg",
    "alt": "「in some ways」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in some ways」＝いくつかの点で。いくつかの点で今の生活は楽だ。"
  },
  "take-a-day-off": {
    "src": "images/vocabulary/new/take-a-day-off.svg",
    "alt": "「take a day off」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「take a day off」＝1日休みを取る。彼は金曜日に1日休みを取った。"
  },
  "a-deep-saucepan": {
    "src": "images/vocabulary/new/a-deep-saucepan.svg",
    "alt": "「a deep saucepan」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「a deep saucepan」＝深い片手鍋。スープには深い片手鍋を使ってください。"
  },
  "duty-free-shop": {
    "src": "images/vocabulary/new/duty-free-shop.svg",
    "alt": "「duty free shop」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「duty free shop」＝免税店。免税店で香水を買いました。"
  },
  "go-up-the-stairs": {
    "src": "images/vocabulary/new/go-up-the-stairs.svg",
    "alt": "「go up the stairs」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go up the stairs」＝階段を上る。階段を上って2階へ行ってください。"
  },
  "recycle-the-bottles": {
    "src": "images/vocabulary/new/recycle-the-bottles.svg",
    "alt": "「recycle the bottles」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「recycle the bottles」＝瓶をリサイクルする。彼らは毎週瓶をリサイクルします。"
  },
  "wait-in-the-lobby": {
    "src": "images/vocabulary/new/wait-in-the-lobby.svg",
    "alt": "「wait in the lobby」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「wait in the lobby」＝ロビーで待つ。今日はロビーで待ってください。"
  },
  "share-your-feelings": {
    "src": "images/vocabulary/new/share-your-feelings.svg",
    "alt": "「share your feelings」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「share your feelings」＝気持ちを分かち合う。気持ちを分かち合うと楽になります。"
  },
  "check-your-messages": {
    "src": "images/vocabulary/new/check-your-messages.svg",
    "alt": "「check your messages」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「check your messages」＝メッセージを確認する。会議の後メッセージを確認して。"
  },
  "book-a-hotel": {
    "src": "images/vocabulary/new/book-a-hotel.svg",
    "alt": "「book a hotel」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「book a hotel」＝ホテルを予約する。駅の近くのホテルを予約しました。"
  },
  "in-a-friendly-way": {
    "src": "images/vocabulary/new/in-a-friendly-way.svg",
    "alt": "「in a friendly way」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in a friendly way」＝友好的に。彼は友好的に私たちにあいさつした。"
  },
  "take-the-day-off": {
    "src": "images/vocabulary/new/take-the-day-off.svg",
    "alt": "「take the day off」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「take the day off」＝その日を休む。彼女は休むためにその日を休んだ。"
  },
  "drain-the-water": {
    "src": "images/vocabulary/new/drain-the-water.svg",
    "alt": "「drain the water」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「drain the water」＝水を切る。鍋から水を切ってください。"
  },
  "price-war": {
    "src": "images/vocabulary/new/price-war.svg",
    "alt": "「price war」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「price war」＝価格競争。スーパーは価格競争中です。"
  },
  "take-the-lift": {
    "src": "images/vocabulary/new/take-the-lift.svg",
    "alt": "「take the lift」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「take the lift」＝エレベーターに乗る。エレベーターで5階へ行ってください。"
  },
  "save-electricity": {
    "src": "images/vocabulary/new/save-electricity.svg",
    "alt": "「save electricity」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「save electricity」＝電気を節約する。私たちは家で電気を節約しようとします。"
  },
  "pick-up-a-package": {
    "src": "images/vocabulary/new/pick-up-a-package.svg",
    "alt": "「pick up a package」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「pick up a package」＝荷物を受け取る。荷物を受け取ってもらえますか。"
  },
  "have-a-heart-to-heart": {
    "src": "images/vocabulary/new/have-a-heart-to-heart.svg",
    "alt": "「have a heart-to-heart」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「have a heart-to-heart」＝腹を割って話す。私たちは腹を割って話しました。"
  },
  "text-me-later": {
    "src": "images/vocabulary/new/text-me-later.svg",
    "alt": "「text me later」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「text me later」＝後でメッセージして。今夜後でメッセージしてね。"
  },
  "travel-abroad": {
    "src": "images/vocabulary/new/travel-abroad.svg",
    "alt": "「travel abroad」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「travel abroad」＝海外旅行する。彼は来年海外旅行したいと思っています。"
  },
  "in-a-strange-way": {
    "src": "images/vocabulary/new/in-a-strange-way.svg",
    "alt": "「in a strange way」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in a strange way」＝奇妙なことに。奇妙なことにそれは筋が通っていた。"
  },
  "call-in-sick": {
    "src": "images/vocabulary/new/call-in-sick.svg",
    "alt": "「call in sick」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「call in sick」＝病気で欠勤の連絡をする。彼は今朝病気で欠勤の連絡をした。"
  },
  "wash-your-hands": {
    "src": "images/vocabulary/new/wash-your-hands.svg",
    "alt": "「wash your hands」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash your hands」＝手を洗う。料理の前に手を洗ってください。"
  },
  "supply-and-demand": {
    "src": "images/vocabulary/new/supply-and-demand.svg",
    "alt": "「supply and demand」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「supply and demand」＝需要と供給。価格は需要と供給で決まります。"
  },
  "go-through-the-tunnel": {
    "src": "images/vocabulary/new/go-through-the-tunnel.svg",
    "alt": "「go through the tunnel」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go through the tunnel」＝トンネルを通る。その道はトンネルを通っています。"
  },
  "save-water": {
    "src": "images/vocabulary/new/save-water.svg",
    "alt": "「save water」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「save water」＝水を節約する。毎日水を節約すべきです。"
  },
  "request-a-refund": {
    "src": "images/vocabulary/new/request-a-refund.svg",
    "alt": "「request a refund」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「request a refund」＝返金を求める。彼女は丁寧に返金を求めた。"
  },
  "open-up-to-someone": {
    "src": "images/vocabulary/new/open-up-to-someone.svg",
    "alt": "「open up to someone」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「open up to someone」＝誰かに心を開く。彼女は友達に心を開きました。"
  },
  "keep-your-phone-on": {
    "src": "images/vocabulary/new/keep-your-phone-on.svg",
    "alt": "「keep your phone on」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「keep your phone on」＝電話の電源を入れておく。今日は電話の電源を入れておいて。"
  },
  "go-on-a-trip": {
    "src": "images/vocabulary/new/go-on-a-trip.svg",
    "alt": "「go on a trip」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「go on a trip」＝旅行に行く。彼らは北海道へ旅行に行きました。"
  },
  "with-care": {
    "src": "images/vocabulary/new/with-care.svg",
    "alt": "「with care」を表すシーン。大きな目とスポットライトで、注意を向けている場面。",
    "caption": "「with care」＝注意深く。箱は注意深く扱ってください。"
  },
  "get-ready-for-work": {
    "src": "images/vocabulary/new/get-ready-for-work.svg",
    "alt": "「get ready for work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「get ready for work」＝仕事の準備をする。私は7時に仕事の準備をする。"
  },
  "tie-an-apron": {
    "src": "images/vocabulary/new/tie-an-apron.svg",
    "alt": "「tie an apron」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「tie an apron」＝エプロンを結ぶ。彼女は腰にエプロンを結びました。"
  },
  "market-price": {
    "src": "images/vocabulary/new/market-price.svg",
    "alt": "「market price」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「market price」＝市場価格。魚は市場価格で売られます。"
  },
  "at-the-top-of-the-hill": {
    "src": "images/vocabulary/new/at-the-top-of-the-hill.svg",
    "alt": "「at the top of the hill」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「at the top of the hill」＝丘の上に。教会は丘の上に建っています。"
  },
  "keep-the-noise-down": {
    "src": "images/vocabulary/new/keep-the-noise-down.svg",
    "alt": "「keep the noise down」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「keep the noise down」＝音を小さくする。夜は音を小さくしてください。"
  },
  "check-the-inventory": {
    "src": "images/vocabulary/new/check-the-inventory.svg",
    "alt": "「check the inventory」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「check the inventory」＝在庫を確認する。私たちは毎週在庫を確認する。"
  },
  "keep-a-secret": {
    "src": "images/vocabulary/new/keep-a-secret.svg",
    "alt": "「keep a secret」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「keep a secret」＝秘密を守る。秘密を守れますか。"
  },
  "you-sound-tired": {
    "src": "images/vocabulary/new/you-sound-tired.svg",
    "alt": "「you sound tired」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「you sound tired」＝疲れているように聞こえる。電話であなたは疲れているように聞こえる。"
  },
  "guided-tour": {
    "src": "images/vocabulary/new/guided-tour.svg",
    "alt": "「guided tour」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「guided tour」＝ガイド付きツアー。私たちは城のガイド付きツアーに参加しました。"
  },
  "with-pleasure": {
    "src": "images/vocabulary/new/with-pleasure.svg",
    "alt": "「with pleasure」を表すシーン。笑顔で両手を上げ、ハートと太陽に包まれている人。",
    "caption": "「with pleasure」＝喜んで。喜んで手伝います。"
  },
  "get-ready-for-bed": {
    "src": "images/vocabulary/new/get-ready-for-bed.svg",
    "alt": "「get ready for bed」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「get ready for bed」＝寝る準備をする。彼女は早めに寝る準備をした。"
  },
  "turn-on-the-stove": {
    "src": "images/vocabulary/new/turn-on-the-stove.svg",
    "alt": "「turn on the stove」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「turn on the stove」＝コンロの火をつける。注意してコンロの火をつけてください。"
  },
  "fixed-price": {
    "src": "images/vocabulary/new/fixed-price.svg",
    "alt": "「fixed price」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「fixed price」＝定価。ここはすべて定価です。"
  },
  "drive-past-the-museum": {
    "src": "images/vocabulary/new/drive-past-the-museum.svg",
    "alt": "「drive past the museum」を表すシーン。車に乗って運転している人。",
    "caption": "「drive past the museum」＝博物館の前を通り過ぎる。私たちは博物館の前を2度通り過ぎました。"
  },
  "turn-down-the-music": {
    "src": "images/vocabulary/new/turn-down-the-music.svg",
    "alt": "「turn down the music」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「turn down the music」＝音楽を小さくする。音楽を小さくしてくれますか。"
  },
  "have-a-meeting": {
    "src": "images/vocabulary/new/have-a-meeting.svg",
    "alt": "「have a meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「have a meeting」＝会議をする。私たちは10時に会議をする。"
  },
  "tell-a-lie": {
    "src": "images/vocabulary/new/tell-a-lie.svg",
    "alt": "「tell a lie」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「tell a lie」＝嘘をつく。彼は母に嘘をつきました。"
  },
  "a-bad-connection": {
    "src": "images/vocabulary/new/a-bad-connection.svg",
    "alt": "「a bad connection」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a bad connection」＝電波が悪い。ここは電波が悪い。"
  },
  "package-tour": {
    "src": "images/vocabulary/new/package-tour.svg",
    "alt": "「package tour」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「package tour」＝パック旅行。パック旅行には食事が含まれます。"
  },
  "with-difficulty": {
    "src": "images/vocabulary/new/with-difficulty.svg",
    "alt": "「with difficulty」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「with difficulty」＝苦労して。彼は苦労して丘を登った。"
  },
  "get-ready-for-school": {
    "src": "images/vocabulary/new/get-ready-for-school.svg",
    "alt": "「get ready for school」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「get ready for school」＝学校の準備をする。子供たちは学校の準備をする。"
  },
  "turn-off-the-heat": {
    "src": "images/vocabulary/new/turn-off-the-heat.svg",
    "alt": "「turn off the heat」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「turn off the heat」＝火を消す。沸騰したら火を消してください。"
  },
  "price-is-negotiable": {
    "src": "images/vocabulary/new/price-is-negotiable.svg",
    "alt": "「price is negotiable」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「price is negotiable」＝価格は交渉可能。現金なら価格は交渉可能です。"
  },
  "the-way-to-the-airport": {
    "src": "images/vocabulary/new/the-way-to-the-airport.svg",
    "alt": "「the way to the airport」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「the way to the airport」＝空港への道。空港への道はどれですか。"
  },
  "tidy-up-after-yourself": {
    "src": "images/vocabulary/new/tidy-up-after-yourself.svg",
    "alt": "「tidy up after yourself」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「tidy up after yourself」＝自分の後を片づける。自分の後を片づけてください。"
  },
  "hold-a-meeting": {
    "src": "images/vocabulary/new/hold-a-meeting.svg",
    "alt": "「hold a meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「hold a meeting」＝会議を開く。彼らは毎週月曜に会議を開く。"
  },
  "tell-the-truth": {
    "src": "images/vocabulary/new/tell-the-truth.svg",
    "alt": "「tell the truth」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「tell the truth」＝真実を話す。本当のことを話してください。"
  },
  "call-the-wrong-person": {
    "src": "images/vocabulary/new/call-the-wrong-person.svg",
    "alt": "「call the wrong person」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「call the wrong person」＝間違った人に電話する。また間違った人に電話した。"
  },
  "tourist-spot": {
    "src": "images/vocabulary/new/tourist-spot.svg",
    "alt": "「tourist spot」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「tourist spot」＝観光地。その町は賑やかな観光地です。"
  },
  "with-ease": {
    "src": "images/vocabulary/new/with-ease.svg",
    "alt": "「with ease」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「with ease」＝楽々と。彼女は楽々と試験に受かった。"
  },
  "get-ready-to-go": {
    "src": "images/vocabulary/new/get-ready-to-go.svg",
    "alt": "「get ready to go」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「get ready to go」＝出かける準備をする。彼は出かける準備をした。"
  },
  "clean-the-kitchen": {
    "src": "images/vocabulary/new/clean-the-kitchen.svg",
    "alt": "「clean the kitchen」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「clean the kitchen」＝台所を掃除する。私たちは毎晩台所を掃除します。"
  },
  "haggle-over-the-price": {
    "src": "images/vocabulary/new/haggle-over-the-price.svg",
    "alt": "「haggle over the price」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「haggle over the price」＝値段を交渉する。観光客はここで値段を交渉します。"
  },
  "a-map-of-the-city": {
    "src": "images/vocabulary/new/a-map-of-the-city.svg",
    "alt": "「a map of the city」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a map of the city」＝市内地図。私は市内地図を買いました。"
  },
  "clean-up-after-the-party": {
    "src": "images/vocabulary/new/clean-up-after-the-party.svg",
    "alt": "「clean up after the party」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean up after the party」＝パーティーの後片づけをする。私たちはパーティーの後片づけをしました。"
  },
  "attend-a-meeting": {
    "src": "images/vocabulary/new/attend-a-meeting.svg",
    "alt": "「attend a meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「attend a meeting」＝会議に出席する。全員がオンラインで会議に出席した。"
  },
  "be-honest-with": {
    "src": "images/vocabulary/new/be-honest-with.svg",
    "alt": "「be honest with」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be honest with」＝〜に正直である。自分に正直になってください。"
  },
  "reach-someone-by-phone": {
    "src": "images/vocabulary/new/reach-someone-by-phone.svg",
    "alt": "「reach someone by phone」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「reach someone by phone」＝〜に電話で連絡がつく。彼に電話で連絡がつかなかった。"
  },
  "round-trip": {
    "src": "images/vocabulary/new/round-trip.svg",
    "alt": "「round trip」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「round trip」＝往復。往復で2時間かかります。"
  },
  "without-delay": {
    "src": "images/vocabulary/new/without-delay.svg",
    "alt": "「without delay」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「without delay」＝直ちに。直ちに手紙に返事をしなさい。"
  },
  "be-ready-to-go": {
    "src": "images/vocabulary/new/be-ready-to-go.svg",
    "alt": "「be ready to go」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「be ready to go」＝出かける準備ができている。出かける準備はできた?"
  },
  "wipe-the-table": {
    "src": "images/vocabulary/new/wipe-the-table.svg",
    "alt": "「wipe the table」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「wipe the table」＝テーブルを拭く。夕食前にテーブルを拭いてください。"
  },
  "knock-down-the-price": {
    "src": "images/vocabulary/new/knock-down-the-price.svg",
    "alt": "「knock down the price」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「knock down the price」＝値段を下げさせる。私は値段を少し下げてもらいました。"
  },
  "look-at-the-map": {
    "src": "images/vocabulary/new/look-at-the-map.svg",
    "alt": "「look at the map」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look at the map」＝地図を見る。一緒に地図を見ましょう。"
  },
  "prepare-for-guests": {
    "src": "images/vocabulary/new/prepare-for-guests.svg",
    "alt": "「prepare for guests」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「prepare for guests」＝客の準備をする。私たちは午前中ずっと客の準備をしました。"
  },
  "join-a-meeting": {
    "src": "images/vocabulary/new/join-a-meeting.svg",
    "alt": "「join a meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「join a meeting」＝会議に参加する。時間通りに会議に参加してください。"
  },
  "feel-sorry-for": {
    "src": "images/vocabulary/new/feel-sorry-for.svg",
    "alt": "「feel sorry for」を表すシーン。頭を下げて謝り、吹き出しで気持ちを伝えている人。",
    "caption": "「feel sorry for」＝〜を気の毒に思う。その犬が気の毒です。"
  },
  "answer-with-a-greeting": {
    "src": "images/vocabulary/new/answer-with-a-greeting.svg",
    "alt": "「answer with a greeting」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「answer with a greeting」＝あいさつで応答する。電話はあいさつで応答してください。"
  },
  "see-the-sights": {
    "src": "images/vocabulary/new/see-the-sights.svg",
    "alt": "「see the sights」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「see the sights」＝名所を見物する。私たちは街の名所を見物しました。"
  },
  "at-full-speed": {
    "src": "images/vocabulary/new/at-full-speed.svg",
    "alt": "「at full speed」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「at full speed」＝全速力で。車は全速力で走った。"
  },
  "be-about-to-leave": {
    "src": "images/vocabulary/new/be-about-to-leave.svg",
    "alt": "「be about to leave」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be about to leave」＝出かけようとしている。私は家を出ようとしていた。"
  },
  "chop-an-onion": {
    "src": "images/vocabulary/new/chop-an-onion.svg",
    "alt": "「chop an onion」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「chop an onion」＝玉ねぎを刻む。玉ねぎを小さく刻んでください。"
  },
  "throw-in": {
    "src": "images/vocabulary/new/throw-in.svg",
    "alt": "「throw in」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「throw in」＝おまけに付ける。彼らは無料のケースをおまけに付けました。"
  },
  "mark-it-on-the-map": {
    "src": "images/vocabulary/new/mark-it-on-the-map.svg",
    "alt": "「mark it on the map」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「mark it on the map」＝地図に印を付ける。地図に印を付けてもらえますか。"
  },
  "host-a-dinner-party": {
    "src": "images/vocabulary/new/host-a-dinner-party.svg",
    "alt": "「host a dinner party」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「host a dinner party」＝ディナーパーティーを開く。彼らは昨夜ディナーパーティーを開きました。"
  },
  "schedule-a-meeting": {
    "src": "images/vocabulary/new/schedule-a-meeting.svg",
    "alt": "「schedule a meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「schedule a meeting」＝会議を予定する。彼女は金曜に会議を予定した。"
  },
  "apologize-for": {
    "src": "images/vocabulary/new/apologize-for.svg",
    "alt": "「apologize for」を表すシーン。頭を下げて謝り、吹き出しで気持ちを伝えている人。",
    "caption": "「apologize for」＝〜について謝る。彼女は遅れたことを謝りました。"
  },
  "give-a-ring": {
    "src": "images/vocabulary/new/give-a-ring.svg",
    "alt": "「give a ring」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「give a ring」＝電話する。着いたら電話して。"
  },
  "take-a-tour": {
    "src": "images/vocabulary/new/take-a-tour.svg",
    "alt": "「take a tour」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「take a tour」＝ツアーに参加する。私たちは博物館のツアーに参加しました。"
  },
  "at-a-loss": {
    "src": "images/vocabulary/new/at-a-loss.svg",
    "alt": "「at a loss」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「at a loss」＝途方に暮れて。私たちは言葉を失った。"
  },
  "run-out-of-time": {
    "src": "images/vocabulary/new/run-out-of-time.svg",
    "alt": "「run out of time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「run out of time」＝時間がなくなる。私たちは今朝時間がなくなった。"
  },
  "cut-into-pieces": {
    "src": "images/vocabulary/new/cut-into-pieces.svg",
    "alt": "「cut into pieces」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「cut into pieces」＝小さく切る。出す前に小さく切ってください。"
  },
  "at-a-discount": {
    "src": "images/vocabulary/new/at-a-discount.svg",
    "alt": "「at a discount」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「at a discount」＝割引で。割引で買いました。"
  },
  "ask-a-local": {
    "src": "images/vocabulary/new/ask-a-local.svg",
    "alt": "「ask a local」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「ask a local」＝地元の人に聞く。私たちは地元の人に助けを求めました。"
  },
  "invite-the-neighbors": {
    "src": "images/vocabulary/new/invite-the-neighbors.svg",
    "alt": "「invite the neighbors」を表すシーン。招待状とカレンダーを手に、人を誘っている場面。",
    "caption": "「invite the neighbors」＝近所の人を招く。私たちは近所の人をお茶に招きました。"
  },
  "cancel-a-meeting": {
    "src": "images/vocabulary/new/cancel-a-meeting.svg",
    "alt": "「cancel a meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「cancel a meeting」＝会議を中止する。彼らは今朝会議を中止した。"
  },
  "forgive-someone": {
    "src": "images/vocabulary/new/forgive-someone.svg",
    "alt": "「forgive someone」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「forgive someone」＝誰かを許す。このことを許してください。"
  },
  "hang-up-on-someone": {
    "src": "images/vocabulary/new/hang-up-on-someone.svg",
    "alt": "「hang up on someone」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「hang up on someone」＝〜の電話を一方的に切る。彼は突然私の電話を切った。"
  },
  "stay-with-friends": {
    "src": "images/vocabulary/new/stay-with-friends.svg",
    "alt": "「stay with friends」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「stay with friends」＝友達の家に泊まる。私たちは東京で友達の家に泊まりました。"
  },
  "at-ease": {
    "src": "images/vocabulary/new/at-ease.svg",
    "alt": "「at ease」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「at ease」＝くつろいで。客たちはくつろいでいた。"
  },
  "be-short-of-time": {
    "src": "images/vocabulary/new/be-short-of-time.svg",
    "alt": "「be short of time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「be short of time」＝時間が足りない。今日は時間が足りない。"
  },
  "slice-the-bread": {
    "src": "images/vocabulary/new/slice-the-bread.svg",
    "alt": "「slice the bread」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「slice the bread」＝パンを薄く切る。朝食のためにパンを薄く切ってください。"
  },
  "sell-at-a-loss": {
    "src": "images/vocabulary/new/sell-at-a-loss.svg",
    "alt": "「sell at a loss」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「sell at a loss」＝損して売る。彼らは損して売りました。"
  },
  "book-a-room": {
    "src": "images/vocabulary/new/book-a-room.svg",
    "alt": "「book a room」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「book a room」＝部屋を予約する。私は2泊で部屋を予約しました。"
  },
  "have-guests-over": {
    "src": "images/vocabulary/new/have-guests-over.svg",
    "alt": "「have guests over」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「have guests over」＝客を招く。私たちはよく客を招きます。"
  },
  "postpone-a-meeting": {
    "src": "images/vocabulary/new/postpone-a-meeting.svg",
    "alt": "「postpone a meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「postpone a meeting」＝会議を延期する。私たちは会議を木曜まで延期した。"
  },
  "be-kind-to": {
    "src": "images/vocabulary/new/be-kind-to.svg",
    "alt": "「be kind to」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be kind to」＝〜に親切である。動物に優しくしてください。"
  },
  "put-someone-on-hold": {
    "src": "images/vocabulary/new/put-someone-on-hold.svg",
    "alt": "「put someone on hold」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put someone on hold」＝〜を保留にする。彼らは私を延々と保留にした。"
  },
  "board-a-plane": {
    "src": "images/vocabulary/new/board-a-plane.svg",
    "alt": "「board a plane」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「board a plane」＝飛行機に搭乗する。乗客は静かに飛行機に搭乗しました。"
  },
  "at-first-sight": {
    "src": "images/vocabulary/new/at-first-sight.svg",
    "alt": "「at first sight」を表すシーン。旗を立て、前へ進む矢印が示されている場面。",
    "caption": "「at first sight」＝一目で。一目でその家が気に入った。"
  },
  "on-the-way-to-work": {
    "src": "images/vocabulary/new/on-the-way-to-work.svg",
    "alt": "「on the way to work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「on the way to work」＝仕事に行く途中で。私は仕事に行く途中でコーヒーを買った。"
  },
  "dice-the-carrots": {
    "src": "images/vocabulary/new/dice-the-carrots.svg",
    "alt": "「dice the carrots」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「dice the carrots」＝にんじんをさいの目に切る。にんじんを小さなさいの目に切ってください。"
  },
  "make-a-profit": {
    "src": "images/vocabulary/new/make-a-profit.svg",
    "alt": "「make a profit」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「make a profit」＝利益を出す。その屋台は少し利益を出しました。"
  },
  "check-into-a-hotel": {
    "src": "images/vocabulary/new/check-into-a-hotel.svg",
    "alt": "「check into a hotel」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「check into a hotel」＝ホテルにチェックインする。私たちはビーチ近くのホテルにチェックインしました。"
  },
  "stay-the-night": {
    "src": "images/vocabulary/new/stay-the-night.svg",
    "alt": "「stay the night」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「stay the night」＝泊まる。ここに泊まってもいいですよ。"
  },
  "reschedule-a-meeting": {
    "src": "images/vocabulary/new/reschedule-a-meeting.svg",
    "alt": "「reschedule a meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「reschedule a meeting」＝会議の日程を変更する。明日に会議の日程を変更できますか。"
  },
  "be-mean-to": {
    "src": "images/vocabulary/new/be-mean-to.svg",
    "alt": "「be mean to」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be mean to」＝〜に意地悪である。妹に意地悪しないでください。"
  },
  "call-ahead": {
    "src": "images/vocabulary/new/call-ahead.svg",
    "alt": "「call ahead」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「call ahead」＝前もって電話する。訪ねる前に前もって電話して。"
  },
  "delay-a-flight": {
    "src": "images/vocabulary/new/delay-a-flight.svg",
    "alt": "「delay a flight」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「delay a flight」＝飛行機を遅らせる。雪で私たちの飛行機が遅れました。"
  },
  "by-air": {
    "src": "images/vocabulary/new/by-air.svg",
    "alt": "「by air」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「by air」＝空路で。彼らは小包を空路で送った。"
  },
  "on-the-way-home": {
    "src": "images/vocabulary/new/on-the-way-home.svg",
    "alt": "「on the way home」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「on the way home」＝家に帰る途中で。彼女は家に帰る途中で電話をくれた。"
  },
  "mince-the-garlic": {
    "src": "images/vocabulary/new/mince-the-garlic.svg",
    "alt": "「mince the garlic」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「mince the garlic」＝にんにくをみじん切りにする。にんにくをみじん切りにして加えてください。"
  },
  "make-a-loss": {
    "src": "images/vocabulary/new/make-a-loss.svg",
    "alt": "「make a loss」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「make a loss」＝損をする。その店は今年損をしました。"
  },
  "check-out-of-the-hotel": {
    "src": "images/vocabulary/new/check-out-of-the-hotel.svg",
    "alt": "「check out of the hotel」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「check out of the hotel」＝ホテルをチェックアウトする。私たちは早めにホテルをチェックアウトしました。"
  },
  "sleep-over": {
    "src": "images/vocabulary/new/sleep-over.svg",
    "alt": "「sleep over」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「sleep over」＝泊まりに来る。友人が昨夜泊まりに来ました。"
  },
  "run-a-meeting": {
    "src": "images/vocabulary/new/run-a-meeting.svg",
    "alt": "「run a meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「run a meeting」＝会議を進行する。彼女は会議をとても滑らかに進行した。"
  },
  "be-polite-to": {
    "src": "images/vocabulary/new/be-polite-to.svg",
    "alt": "「be polite to」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be polite to」＝〜に礼儀正しい。彼は誰にでも礼儀正しいです。"
  },
  "ring-off-the-hook": {
    "src": "images/vocabulary/new/ring-off-the-hook.svg",
    "alt": "「ring off the hook」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「ring off the hook」＝電話が鳴りやまない。今日は電話が鳴りやまなかった。"
  },
  "take-a-day-trip": {
    "src": "images/vocabulary/new/take-a-day-trip.svg",
    "alt": "「take a day trip」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「take a day trip」＝日帰り旅行をする。私たちは湖へ日帰り旅行をしました。"
  },
  "by-sea": {
    "src": "images/vocabulary/new/by-sea.svg",
    "alt": "「by sea」を表すシーン。波の中を泳いでいる人。",
    "caption": "「by sea」＝海路で。品物は海路ではゆっくり運ばれる。"
  },
  "head-for-the-station": {
    "src": "images/vocabulary/new/head-for-the-station.svg",
    "alt": "「head for the station」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「head for the station」＝駅に向かう。彼は急いで駅に向かった。"
  },
  "grate-some-cheese": {
    "src": "images/vocabulary/new/grate-some-cheese.svg",
    "alt": "「grate some cheese」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「grate some cheese」＝チーズをすりおろす。パスタの上にチーズをすりおろしてください。"
  },
  "turn-a-profit": {
    "src": "images/vocabulary/new/turn-a-profit.svg",
    "alt": "「turn a profit」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「turn a profit」＝利益を上げる。利益を上げるのに何年もかかりました。"
  },
  "stay-at-a-hotel": {
    "src": "images/vocabulary/new/stay-at-a-hotel.svg",
    "alt": "「stay at a hotel」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「stay at a hotel」＝ホテルに泊まる。私たちは市内のホテルに泊まりました。"
  },
  "make-up-the-guest-room": {
    "src": "images/vocabulary/new/make-up-the-guest-room.svg",
    "alt": "「make up the guest room」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「make up the guest room」＝客間を整える。彼女は客間を整えました。"
  },
  "start-the-meeting": {
    "src": "images/vocabulary/new/start-the-meeting.svg",
    "alt": "「start the meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「start the meeting」＝会議を始める。今から会議を始めよう。"
  },
  "be-rude-to": {
    "src": "images/vocabulary/new/be-rude-to.svg",
    "alt": "「be rude to」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be rude to」＝〜に失礼である。彼女は店員に失礼でした。"
  },
  "get-a-busy-signal": {
    "src": "images/vocabulary/new/get-a-busy-signal.svg",
    "alt": "「get a busy signal」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「get a busy signal」＝話し中の音がする。話し中の音ばかりだった。"
  },
  "sea-view": {
    "src": "images/vocabulary/new/sea-view.svg",
    "alt": "「sea view」を表すシーン。波の中を泳いでいる人。",
    "caption": "「sea view」＝海の眺め。その部屋は素敵な海の眺めがあります。"
  },
  "by-train": {
    "src": "images/vocabulary/new/by-train.svg",
    "alt": "「by train」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「by train」＝電車で。彼は電車で通勤する。"
  },
  "head-back-home": {
    "src": "images/vocabulary/new/head-back-home.svg",
    "alt": "「head back home」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「head back home」＝家に戻る。私たちは昼食後に家に戻った。"
  },
  "peel-the-skin": {
    "src": "images/vocabulary/new/peel-the-skin.svg",
    "alt": "「peel the skin」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「peel the skin」＝皮をむく。じゃがいもの皮をむいてください。"
  },
  "profit-margin": {
    "src": "images/vocabulary/new/profit-margin.svg",
    "alt": "「profit margin」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「profit margin」＝利益率。利益率はとても薄いです。"
  },
  "double-room": {
    "src": "images/vocabulary/new/double-room.svg",
    "alt": "「double room」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「double room」＝ダブルルーム。ダブルルームをお願いします。"
  },
  "change-the-towels": {
    "src": "images/vocabulary/new/change-the-towels.svg",
    "alt": "「change the towels」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「change the towels」＝タオルを替える。私たちは毎日タオルを替えます。"
  },
  "end-the-meeting": {
    "src": "images/vocabulary/new/end-the-meeting.svg",
    "alt": "「end the meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「end the meeting」＝会議を終える。私たちは会議を早めに終えた。"
  },
  "get-on-well-with": {
    "src": "images/vocabulary/new/get-on-well-with.svg",
    "alt": "「get on well with」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get on well with」＝〜と仲良くやる。上司と仲良くやっています。"
  },
  "forward-an-email": {
    "src": "images/vocabulary/new/forward-an-email.svg",
    "alt": "「forward an email」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「forward an email」＝メールを転送する。そのメールを私に転送してくれる?"
  },
  "all-inclusive-hotel": {
    "src": "images/vocabulary/new/all-inclusive-hotel.svg",
    "alt": "「all-inclusive hotel」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「all-inclusive hotel」＝オールインクルーシブのホテル。彼らはオールインクルーシブのホテルに泊まりました。"
  },
  "by-credit-card": {
    "src": "images/vocabulary/new/by-credit-card.svg",
    "alt": "「by credit card」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「by credit card」＝クレジットカードで。クレジットカードで払った。"
  },
  "get-back-home": {
    "src": "images/vocabulary/new/get-back-home.svg",
    "alt": "「get back home」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「get back home」＝家に帰り着く。私は7時に家に帰り着いた。"
  },
  "cut-off-the-ends": {
    "src": "images/vocabulary/new/cut-off-the-ends.svg",
    "alt": "「cut off the ends」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「cut off the ends」＝端を切り落とす。にんじんの端を切り落としてください。"
  },
  "cover-the-costs": {
    "src": "images/vocabulary/new/cover-the-costs.svg",
    "alt": "「cover the costs」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「cover the costs」＝費用をまかなう。売上はかろうじて費用をまかないます。"
  },
  "single-room": {
    "src": "images/vocabulary/new/single-room.svg",
    "alt": "「single room」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「single room」＝シングルルーム。シングルルームのほうが安いです。"
  },
  "stock-up-on-supplies": {
    "src": "images/vocabulary/new/stock-up-on-supplies.svg",
    "alt": "「stock up on supplies」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「stock up on supplies」＝用品を買いだめする。私たちは昨日用品を買いだめしました。"
  },
  "begin-the-discussion": {
    "src": "images/vocabulary/new/begin-the-discussion.svg",
    "alt": "「begin the discussion」を表すシーン。旗を立て、前へ進む矢印が示されている場面。",
    "caption": "「begin the discussion」＝議論を始める。自己紹介から議論を始めよう。"
  },
  "have-a-lot-in-common": {
    "src": "images/vocabulary/new/have-a-lot-in-common.svg",
    "alt": "「have a lot in common」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「have a lot in common」＝共通点が多い。私たちは共通点が多くあります。"
  },
  "open-an-attachment": {
    "src": "images/vocabulary/new/open-an-attachment.svg",
    "alt": "「open an attachment」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「open an attachment」＝添付ファイルを開く。見知らぬ人からの添付は開かないで。"
  },
  "half-board": {
    "src": "images/vocabulary/new/half-board.svg",
    "alt": "「half board」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「half board」＝2食付き。料金には2食付きが含まれます。"
  },
  "in-writing": {
    "src": "images/vocabulary/new/in-writing.svg",
    "alt": "「in writing」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in writing」＝書面で。申し込みは書面で送ってください。"
  },
  "come-home-from-work": {
    "src": "images/vocabulary/new/come-home-from-work.svg",
    "alt": "「come home from work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「come home from work」＝仕事から帰ってくる。彼は仕事から遅く帰ってきた。"
  },
  "trim-the-fat": {
    "src": "images/vocabulary/new/trim-the-fat.svg",
    "alt": "「trim the fat」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「trim the fat」＝脂身を切り取る。肉から脂身を切り取ってください。"
  },
  "cut-costs": {
    "src": "images/vocabulary/new/cut-costs.svg",
    "alt": "「cut costs」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「cut costs」＝経費を削る。今年は経費を削らねばなりません。"
  },
  "room-service": {
    "src": "images/vocabulary/new/room-service.svg",
    "alt": "「room service」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「room service」＝ルームサービス。私たちはルームサービスで夕食を頼みました。"
  },
  "use-up-the-milk": {
    "src": "images/vocabulary/new/use-up-the-milk.svg",
    "alt": "「use up the milk」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「use up the milk」＝牛乳を使い切る。私たちは今朝牛乳を使い切りました。"
  },
  "open-the-floor": {
    "src": "images/vocabulary/new/open-the-floor.svg",
    "alt": "「open the floor」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「open the floor」＝意見を募る。議長は今、意見を募った。"
  },
  "get-on-someones-back": {
    "src": "images/vocabulary/new/get-on-someones-back.svg",
    "alt": "「get on someone's back」を表すシーン。腕を組んで怒り、頭から湯気が立っている人。",
    "caption": "「get on someone's back」＝誰にうるさく言う。うるさく言うのはやめてください。"
  },
  "email-address": {
    "src": "images/vocabulary/new/email-address.svg",
    "alt": "「email address」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「email address」＝メールアドレス。あなたのメールアドレスは?"
  },
  "take-a-boat": {
    "src": "images/vocabulary/new/take-a-boat.svg",
    "alt": "「take a boat」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「take a boat」＝船に乗る。私たちは島へ船に乗って行きました。"
  },
  "on-the-phone": {
    "src": "images/vocabulary/new/on-the-phone.svg",
    "alt": "「on the phone」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「on the phone」＝電話で。彼女は今電話中だ。"
  },
  "get-home-late": {
    "src": "images/vocabulary/new/get-home-late.svg",
    "alt": "「get home late」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「get home late」＝遅く帰宅する。彼女は昨夜遅く帰宅した。"
  },
  "a-sharp-blade": {
    "src": "images/vocabulary/new/a-sharp-blade.svg",
    "alt": "「a sharp blade」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a sharp blade」＝鋭い刃。鋭い刃を使うと刻むのが楽になります。"
  },
  "cash-register": {
    "src": "images/vocabulary/new/cash-register.svg",
    "alt": "「cash register」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「cash register」＝レジ。レジが壊れていました。"
  },
  "youth-hostel": {
    "src": "images/vocabulary/new/youth-hostel.svg",
    "alt": "「youth hostel」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「youth hostel」＝ユースホステル。彼女はユースホステルに泊まりました。"
  },
  "run-out-of-paper": {
    "src": "images/vocabulary/new/run-out-of-paper.svg",
    "alt": "「run out of paper」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「run out of paper」＝紙がなくなる。ペーパータオルがなくなりました。"
  },
  "ask-for-opinions": {
    "src": "images/vocabulary/new/ask-for-opinions.svg",
    "alt": "「ask for opinions」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「ask for opinions」＝意見を求める。彼女は全員に意見を求めた。"
  },
  "help-someone-out": {
    "src": "images/vocabulary/new/help-someone-out.svg",
    "alt": "「help someone out」を表すシーン。箱を運ぶ人に手を貸している場面。",
    "caption": "「help someone out」＝誰を助ける。彼女はとても助けてくれました。"
  },
  "send-a-text-message": {
    "src": "images/vocabulary/new/send-a-text-message.svg",
    "alt": "「send a text message」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「send a text message」＝メッセージを送る。彼女は全員にメッセージを送った。"
  },
  "catch-the-train": {
    "src": "images/vocabulary/new/catch-the-train.svg",
    "alt": "「catch the train」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「catch the train」＝電車に間に合う。急いで電車に間に合うようにして。"
  },
  "on-the-internet": {
    "src": "images/vocabulary/new/on-the-internet.svg",
    "alt": "「on the internet」を表すシーン。ノートパソコンとWi-Fiの中で、作業している人。",
    "caption": "「on the internet」＝インターネットで。そのレシピをネットで見つけた。"
  },
  "arrive-at-the-office": {
    "src": "images/vocabulary/new/arrive-at-the-office.svg",
    "alt": "「arrive at the office」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「arrive at the office」＝会社に着く。私は早く会社に着いた。"
  },
  "mix-well": {
    "src": "images/vocabulary/new/mix-well.svg",
    "alt": "「mix well」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「mix well」＝よく混ぜる。砂糖が溶けるまでよく混ぜてください。"
  },
  "card-machine": {
    "src": "images/vocabulary/new/card-machine.svg",
    "alt": "「card machine」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「card machine」＝カード端末。カード端末が動きません。"
  },
  "bed-and-breakfast": {
    "src": "images/vocabulary/new/bed-and-breakfast.svg",
    "alt": "「bed and breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「bed and breakfast」＝朝食付きの宿。私たちは素敵な朝食付きの宿を見つけました。"
  },
  "throw-out-old-clothes": {
    "src": "images/vocabulary/new/throw-out-old-clothes.svg",
    "alt": "「throw out old clothes」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「throw out old clothes」＝古い服を捨てる。彼女は古い服を捨てました。"
  },
  "share-your-screen": {
    "src": "images/vocabulary/new/share-your-screen.svg",
    "alt": "「share your screen」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「share your screen」＝画面を共有する。少し画面を共有してもらえますか。"
  },
  "cheer-someone-on": {
    "src": "images/vocabulary/new/cheer-someone-on.svg",
    "alt": "「cheer someone on」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「cheer someone on」＝誰を応援する。私たちはチームを応援しました。"
  },
  "write-back-to-someone": {
    "src": "images/vocabulary/new/write-back-to-someone.svg",
    "alt": "「write back to someone」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「write back to someone」＝〜に返事を書く。彼女はすぐに私に返事をくれた。"
  },
  "take-up-a-hobby": {
    "src": "images/vocabulary/new/take-up-a-hobby.svg",
    "alt": "「take up a hobby」を表すシーン。旗を立て、前へ進む矢印が示されている場面。",
    "caption": "「take up a hobby」＝趣味を始める。彼女は新しい趣味を始めました。"
  },
  "in-tears": {
    "src": "images/vocabulary/new/in-tears.svg",
    "alt": "「in tears」を表すシーン。雨雲の下で、涙を流している人。",
    "caption": "「in tears」＝泣いて。その子は泣いて家に帰った。"
  },
  "leave-the-office": {
    "src": "images/vocabulary/new/leave-the-office.svg",
    "alt": "「leave the office」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「leave the office」＝会社を出る。彼は6時に会社を出た。"
  },
  "stir-gently": {
    "src": "images/vocabulary/new/stir-gently.svg",
    "alt": "「stir gently」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「stir gently」＝やさしくかき混ぜる。一分間やさしくかき混ぜてください。"
  },
  "swipe-your-card": {
    "src": "images/vocabulary/new/swipe-your-card.svg",
    "alt": "「swipe your card」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「swipe your card」＝カードを通す。ここでカードを通してください。"
  },
  "go-on-holiday": {
    "src": "images/vocabulary/new/go-on-holiday.svg",
    "alt": "「go on holiday」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「go on holiday」＝休暇に出かける。私たちは来週休暇に出かけます。"
  },
  "donate-old-furniture": {
    "src": "images/vocabulary/new/donate-old-furniture.svg",
    "alt": "「donate old furniture」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「donate old furniture」＝古い家具を寄付する。彼らは古い家具を慈善団体に寄付しました。"
  },
  "mute-your-microphone": {
    "src": "images/vocabulary/new/mute-your-microphone.svg",
    "alt": "「mute your microphone」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「mute your microphone」＝マイクをミュートする。通話中はマイクをミュートしてください。"
  },
  "hang-out-with": {
    "src": "images/vocabulary/new/hang-out-with.svg",
    "alt": "「hang out with」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「hang out with」＝〜とつるむ。友達とよく一緒に過ごします。"
  },
  "hear-back-from": {
    "src": "images/vocabulary/new/hear-back-from.svg",
    "alt": "「hear back from」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「hear back from」＝〜から返事をもらう。彼らからまだ返事をもらっていない。"
  },
  "have-a-hobby": {
    "src": "images/vocabulary/new/have-a-hobby.svg",
    "alt": "「have a hobby」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「have a hobby」＝趣味がある。趣味はありますか。"
  },
  "in-love": {
    "src": "images/vocabulary/new/in-love.svg",
    "alt": "「in love」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「in love」＝恋して。彼らは昨夏恋に落ちた。"
  },
  "finish-work": {
    "src": "images/vocabulary/new/finish-work.svg",
    "alt": "「finish work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「finish work」＝仕事を終える。私は5時に仕事を終える。"
  },
  "whisk-the-eggs": {
    "src": "images/vocabulary/new/whisk-the-eggs.svg",
    "alt": "「whisk the eggs」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「whisk the eggs」＝卵を泡立てる。ボウルで卵を泡立ててください。"
  },
  "insert-your-card": {
    "src": "images/vocabulary/new/insert-your-card.svg",
    "alt": "「insert your card」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「insert your card」＝カードを差し込む。カードを差し込んで暗証番号を入力してください。"
  },
  "go-abroad": {
    "src": "images/vocabulary/new/go-abroad.svg",
    "alt": "「go abroad」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go abroad」＝海外へ行く。彼女は初めて海外へ行きました。"
  },
  "sell-the-old-sofa": {
    "src": "images/vocabulary/new/sell-the-old-sofa.svg",
    "alt": "「sell the old sofa」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「sell the old sofa」＝古いソファを売る。私たちは古いソファをネットで売りました。"
  },
  "talk-over-someone": {
    "src": "images/vocabulary/new/talk-over-someone.svg",
    "alt": "「talk over someone」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「talk over someone」＝人の話を遮る。他の人の話を遮らないで。"
  },
  "meet-up-with": {
    "src": "images/vocabulary/new/meet-up-with.svg",
    "alt": "「meet up with」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「meet up with」＝〜に会う。後で彼らに会いましょう。"
  },
  "get-back-to-you": {
    "src": "images/vocabulary/new/get-back-to-you.svg",
    "alt": "「get back to you」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「get back to you」＝折り返しご連絡する。詳細を追ってご連絡します。"
  },
  "collect-stamps": {
    "src": "images/vocabulary/new/collect-stamps.svg",
    "alt": "「collect stamps」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「collect stamps」＝切手を集める。おじは切手を集めています。"
  },
  "in-trouble": {
    "src": "images/vocabulary/new/in-trouble.svg",
    "alt": "「in trouble」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in trouble」＝困って。困ったら電話して。"
  },
  "be-off-work": {
    "src": "images/vocabulary/new/be-off-work.svg",
    "alt": "「be off work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「be off work」＝仕事が休みである。彼女は今日仕事が休みだ。"
  },
  "fold-in-the-flour": {
    "src": "images/vocabulary/new/fold-in-the-flour.svg",
    "alt": "「fold in the flour」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「fold in the flour」＝粉を混ぜ込む。粉をゆっくり混ぜ込んでください。"
  },
  "enter-your-pin": {
    "src": "images/vocabulary/new/enter-your-pin.svg",
    "alt": "「enter your pin」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「enter your pin」＝暗証番号を入力する。キーパッドで暗証番号を入力してください。"
  },
  "travel-light": {
    "src": "images/vocabulary/new/travel-light.svg",
    "alt": "「travel light」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「travel light」＝荷物を軽くする。荷物を軽くするほうが楽です。"
  },
  "buy-a-new-mattress": {
    "src": "images/vocabulary/new/buy-a-new-mattress.svg",
    "alt": "「buy a new mattress」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「buy a new mattress」＝新しいマットレスを買う。私たちは新しいマットレスを買いました。"
  },
  "get-to-the-point": {
    "src": "images/vocabulary/new/get-to-the-point.svg",
    "alt": "「get to the point」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「get to the point」＝要点を言う。手短に要点を言ってください。"
  },
  "lose-touch-with": {
    "src": "images/vocabulary/new/lose-touch-with.svg",
    "alt": "「lose touch with」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「lose touch with」＝〜と連絡が途絶える。彼とは連絡が途絶えました。"
  },
  "follow-up-on": {
    "src": "images/vocabulary/new/follow-up-on.svg",
    "alt": "「follow up on」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「follow up on」＝〜を追って確認する。ご依頼について追って確認します。"
  },
  "collect-coins": {
    "src": "images/vocabulary/new/collect-coins.svg",
    "alt": "「collect coins」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「collect coins」＝コインを集める。彼は少年のころコインを集めていました。"
  },
  "in-danger": {
    "src": "images/vocabulary/new/in-danger.svg",
    "alt": "「in danger」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in danger」＝危険な状態で。その橋は崩落の危険がある。"
  },
  "work-from-home": {
    "src": "images/vocabulary/new/work-from-home.svg",
    "alt": "「work from home」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work from home」＝在宅勤務をする。私は金曜日は在宅勤務をする。"
  },
  "blend-until-smooth": {
    "src": "images/vocabulary/new/blend-until-smooth.svg",
    "alt": "「blend until smooth」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「blend until smooth」＝なめらかになるまで混ぜる。なめらかでクリーミーになるまで混ぜてください。"
  },
  "sign-here": {
    "src": "images/vocabulary/new/sign-here.svg",
    "alt": "「sign here」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「sign here」＝ここに署名する。この行のここに署名してください。"
  },
  "package-holiday": {
    "src": "images/vocabulary/new/package-holiday.svg",
    "alt": "「package holiday」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「package holiday」＝パック旅行。彼らはパック旅行を予約しました。"
  },
  "fix-the-chair": {
    "src": "images/vocabulary/new/fix-the-chair.svg",
    "alt": "「fix the chair」を表すシーン。工具を使って修理している人。",
    "caption": "「fix the chair」＝椅子を直す。彼は接着剤で椅子を直しました。"
  },
  "stick-to-the-agenda": {
    "src": "images/vocabulary/new/stick-to-the-agenda.svg",
    "alt": "「stick to the agenda」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「stick to the agenda」＝議題に沿って進める。今日は議題に沿って進めよう。"
  },
  "be-jealous-of": {
    "src": "images/vocabulary/new/be-jealous-of.svg",
    "alt": "「be jealous of」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be jealous of」＝〜をうらやむ。彼女は彼の成功をうらやんでいます。"
  },
  "keep-someone-posted": {
    "src": "images/vocabulary/new/keep-someone-posted.svg",
    "alt": "「keep someone posted」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「keep someone posted」＝〜に逐次知らせる。計画について逐次知らせてください。"
  },
  "do-gardening": {
    "src": "images/vocabulary/new/do-gardening.svg",
    "alt": "「do gardening」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「do gardening」＝ガーデニングをする。彼女は週末にガーデニングをします。"
  },
  "in-a-mess": {
    "src": "images/vocabulary/new/in-a-mess.svg",
    "alt": "「in a mess」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in a mess」＝散らかって、混乱して。部屋は散らかっていた。"
  },
  "take-the-day-off-work": {
    "src": "images/vocabulary/new/take-the-day-off-work.svg",
    "alt": "「take the day off work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「take the day off work」＝仕事を休む。彼は仕事を1日休んだ。"
  },
  "knead-the-dough": {
    "src": "images/vocabulary/new/knead-the-dough.svg",
    "alt": "「knead the dough」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「knead the dough」＝生地をこねる。生地を十分間こねてください。"
  },
  "show-your-id": {
    "src": "images/vocabulary/new/show-your-id.svg",
    "alt": "「show your id」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「show your id」＝身分証を見せる。入口で身分証を見せる必要があります。"
  },
  "sightseeing-tour": {
    "src": "images/vocabulary/new/sightseeing-tour.svg",
    "alt": "「sightseeing tour」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「sightseeing tour」＝観光ツアー。私たちはバスでの観光ツアーに参加しました。"
  },
  "repair-the-washing-machine": {
    "src": "images/vocabulary/new/repair-the-washing-machine.svg",
    "alt": "「repair the washing machine」を表すシーン。工具を使って修理している人。",
    "caption": "「repair the washing machine」＝洗濯機を修理する。男性が洗濯機を修理しました。"
  },
  "make-a-point": {
    "src": "images/vocabulary/new/make-a-point.svg",
    "alt": "「make a point」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「make a point」＝要点を述べる。彼は費用について要点を述べた。"
  },
  "feel-left-out": {
    "src": "images/vocabulary/new/feel-left-out.svg",
    "alt": "「feel left out」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「feel left out」＝仲間はずれに感じる。パーティーで仲間はずれに感じました。"
  },
  "cc-someone-on-an-email": {
    "src": "images/vocabulary/new/cc-someone-on-an-email.svg",
    "alt": "「cc someone on an email」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「cc someone on an email」＝メールで〜をCCに入れる。そのメールで私をCCに入れてください。"
  },
  "grow-vegetables": {
    "src": "images/vocabulary/new/grow-vegetables.svg",
    "alt": "「grow vegetables」を表すシーン。植木鉢の植物と花、じょうろが並ぶ場面。",
    "caption": "「grow vegetables」＝野菜を育てる。庭で野菜を育てています。"
  },
  "in-order": {
    "src": "images/vocabulary/new/in-order.svg",
    "alt": "「in order」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in order」＝整頓されて、順番に。机を整頓しておいてください。"
  },
  "put-in-extra-hours": {
    "src": "images/vocabulary/new/put-in-extra-hours.svg",
    "alt": "「put in extra hours」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「put in extra hours」＝残業する。彼女はよく残業する。"
  },
  "roll-out-the-dough": {
    "src": "images/vocabulary/new/roll-out-the-dough.svg",
    "alt": "「roll out the dough」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「roll out the dough」＝生地をのばす。まな板の上で生地をのばしてください。"
  },
  "age-verification": {
    "src": "images/vocabulary/new/age-verification.svg",
    "alt": "「age verification」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「age verification」＝年齢確認。アルコールには年齢確認が必要です。"
  },
  "go-sightseeing": {
    "src": "images/vocabulary/new/go-sightseeing.svg",
    "alt": "「go sightseeing」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「go sightseeing」＝観光する。私たちは午前中ずっと観光しました。"
  },
  "call-a-repairman": {
    "src": "images/vocabulary/new/call-a-repairman.svg",
    "alt": "「call a repairman」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「call a repairman」＝修理業者を呼ぶ。私たちは今朝修理業者を呼びました。"
  },
  "take-notes-in-a-meeting": {
    "src": "images/vocabulary/new/take-notes-in-a-meeting.svg",
    "alt": "「take notes in a meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「take notes in a meeting」＝会議でメモを取る。私は毎回の会議でメモを取る。"
  },
  "make-someone-laugh": {
    "src": "images/vocabulary/new/make-someone-laugh.svg",
    "alt": "「make someone laugh」を表すシーン。笑顔で両手を上げ、ハートと太陽に包まれている人。",
    "caption": "「make someone laugh」＝誰を笑わせる。彼はいつも私を笑わせます。"
  },
  "reply-all": {
    "src": "images/vocabulary/new/reply-all.svg",
    "alt": "「reply all」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「reply all」＝全員に返信する。このメッセージに全員返信しないで。"
  },
  "plant-flowers": {
    "src": "images/vocabulary/new/plant-flowers.svg",
    "alt": "「plant flowers」を表すシーン。植木鉢の植物と花、じょうろが並ぶ場面。",
    "caption": "「plant flowers」＝花を植える。彼らは道沿いに花を植えました。"
  },
  "piece-of-cake": {
    "src": "images/vocabulary/new/piece-of-cake.svg",
    "alt": "「piece of cake」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「piece of cake」＝朝飯前、とても簡単。その試験は朝飯前だった。"
  },
  "work-late": {
    "src": "images/vocabulary/new/work-late.svg",
    "alt": "「work late」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work late」＝遅くまで働く。彼は昨夜遅くまで働いた。"
  },
  "combine-the-ingredients": {
    "src": "images/vocabulary/new/combine-the-ingredients.svg",
    "alt": "「combine the ingredients」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「combine the ingredients」＝材料を合わせる。材料を一つのボウルで合わせてください。"
  },
  "bag-check": {
    "src": "images/vocabulary/new/bag-check.svg",
    "alt": "「bag check」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「bag check」＝荷物検査。入口に荷物検査があります。"
  },
  "tourist-attraction": {
    "src": "images/vocabulary/new/tourist-attraction.svg",
    "alt": "「tourist attraction」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「tourist attraction」＝観光名所。その城は有名な観光名所です。"
  },
  "a-repair-job": {
    "src": "images/vocabulary/new/a-repair-job.svg",
    "alt": "「a repair job」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「a repair job」＝修理の仕事。これは簡単な修理の仕事です。"
  },
  "agree-with-someone": {
    "src": "images/vocabulary/new/agree-with-someone.svg",
    "alt": "「agree with someone」を表すシーン。二人がうなずき、チェックで同意を示している場面。",
    "caption": "「agree with someone」＝誰かに賛成する。最初の点に賛成です。"
  },
  "make-someone-smile": {
    "src": "images/vocabulary/new/make-someone-smile.svg",
    "alt": "「make someone smile」を表すシーン。笑顔で両手を上げ、ハートと太陽に包まれている人。",
    "caption": "「make someone smile」＝誰をほほえませる。あなたの手紙で笑顔になりました。"
  },
  "sign-off": {
    "src": "images/vocabulary/new/sign-off.svg",
    "alt": "「sign off」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「sign off」＝(メールを)締めくくる。フルネームでメールを締めくくってください。"
  },
  "do-crafts": {
    "src": "images/vocabulary/new/do-crafts.svg",
    "alt": "「do crafts」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「do crafts」＝工作をする。子どもたちは雨の日に工作をします。"
  },
  "hit-the-books": {
    "src": "images/vocabulary/new/hit-the-books.svg",
    "alt": "「hit the books」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「hit the books」＝勉強する。今夜は勉強しないといけない。"
  },
  "get-down-to-work": {
    "src": "images/vocabulary/new/get-down-to-work.svg",
    "alt": "「get down to work」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「get down to work」＝仕事に取りかかる。さあ仕事に取りかかろう。"
  },
  "stir-until-combined": {
    "src": "images/vocabulary/new/stir-until-combined.svg",
    "alt": "「stir until combined」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「stir until combined」＝混ざるまでかき混ぜる。混ざるまでかき混ぜてください。ただし少し粒が残る程度に。"
  },
  "wrap-it-up": {
    "src": "images/vocabulary/new/wrap-it-up.svg",
    "alt": "「wrap it up」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「wrap it up」＝包んでください。包んでいただけますか。"
  },
  "travel-agency": {
    "src": "images/vocabulary/new/travel-agency.svg",
    "alt": "「travel agency」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「travel agency」＝旅行代理店。旅行代理店は今日休みです。"
  },
  "fix-the-door": {
    "src": "images/vocabulary/new/fix-the-door.svg",
    "alt": "「fix the door」を表すシーン。工具を使って修理している人。",
    "caption": "「fix the door」＝ドアを直す。ドアの取っ手を直してくれますか。"
  },
  "disagree-politely": {
    "src": "images/vocabulary/new/disagree-politely.svg",
    "alt": "「disagree politely」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「disagree politely」＝丁寧に反対する。彼女はその計画に丁寧に反対した。"
  },
  "be-good-at": {
    "src": "images/vocabulary/new/be-good-at.svg",
    "alt": "「be good at」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「be good at」＝〜が得意だ。彼女は歌が得意です。"
  },
  "write-a-subject-line": {
    "src": "images/vocabulary/new/write-a-subject-line.svg",
    "alt": "「write a subject line」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「write a subject line」＝件名を書く。わかりやすい件名を書いてください。"
  },
  "make-pottery": {
    "src": "images/vocabulary/new/make-pottery.svg",
    "alt": "「make pottery」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「make pottery」＝陶芸をする。彼は空き時間に陶芸をします。"
  },
  "take-your-time": {
    "src": "images/vocabulary/new/take-your-time.svg",
    "alt": "「take your time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「take your time」＝ゆっくりでいい。ゆっくり食事を楽しんで。"
  },
  "focus-on-ones-work": {
    "src": "images/vocabulary/new/focus-on-ones-work.svg",
    "alt": "「focus on one's work」を表すシーン。大きな目とスポットライトで、注意を向けている場面。",
    "caption": "「focus on one's work」＝仕事に集中する。彼は静かに仕事に集中した。"
  },
  "give-it-a-stir": {
    "src": "images/vocabulary/new/give-it-a-stir.svg",
    "alt": "「give it a stir」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「give it a stir」＝ひと混ぜする。出す前にひと混ぜしてください。"
  },
  "gift-wrap": {
    "src": "images/vocabulary/new/gift-wrap.svg",
    "alt": "「gift wrap」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「gift wrap」＝ギフトラッピング。ギフトラッピングはできますか。"
  },
  "travel-insurance": {
    "src": "images/vocabulary/new/travel-insurance.svg",
    "alt": "「travel insurance」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「travel insurance」＝旅行保険。旅行保険を忘れないでください。"
  },
  "paint-the-door": {
    "src": "images/vocabulary/new/paint-the-door.svg",
    "alt": "「paint the door」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「paint the door」＝ドアを塗る。彼女はドアを青く塗りました。"
  },
  "reach-a-decision": {
    "src": "images/vocabulary/new/reach-a-decision.svg",
    "alt": "「reach a decision」を表すシーン。二つの道の前で、どちらにするか考えている人。",
    "caption": "「reach a decision」＝結論に達する。私たちは昼食後に結論に達した。"
  },
  "be-bad-at": {
    "src": "images/vocabulary/new/be-bad-at.svg",
    "alt": "「be bad at」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「be bad at」＝〜が苦手だ。数学が苦手です。"
  },
  "spam-folder": {
    "src": "images/vocabulary/new/spam-folder.svg",
    "alt": "「spam folder」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「spam folder」＝迷惑メールフォルダ。時々迷惑メールフォルダを確認して。"
  },
  "knit-a-scarf": {
    "src": "images/vocabulary/new/knit-a-scarf.svg",
    "alt": "「knit a scarf」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「knit a scarf」＝マフラーを編む。彼女は冬のためにマフラーを編みました。"
  },
  "wait-for": {
    "src": "images/vocabulary/new/wait-for.svg",
    "alt": "「wait for」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「wait for」＝待つ。雨の中バスを待った。"
  },
  "keep-a-routine": {
    "src": "images/vocabulary/new/keep-a-routine.svg",
    "alt": "「keep a routine」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「keep a routine」＝習慣を保つ。私は習慣を保つようにしている。"
  },
  "boil-the-water": {
    "src": "images/vocabulary/new/boil-the-water.svg",
    "alt": "「boil the water」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「boil the water」＝お湯を沸かす。大きな鍋でお湯を沸かしてください。"
  },
  "paper-or-plastic": {
    "src": "images/vocabulary/new/paper-or-plastic.svg",
    "alt": "「paper or plastic」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「paper or plastic」＝紙袋かビニール袋か。袋は紙とビニールのどちらにしますか。"
  },
  "day-trip": {
    "src": "images/vocabulary/new/day-trip.svg",
    "alt": "「day trip」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「day trip」＝日帰り旅行。私たちは山への日帰り旅行をしました。"
  },
  "clean-the-doorknob": {
    "src": "images/vocabulary/new/clean-the-doorknob.svg",
    "alt": "「clean the doorknob」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the doorknob」＝ドアノブを掃除する。彼は布でドアノブを掃除しました。"
  },
  "take-a-vote": {
    "src": "images/vocabulary/new/take-a-vote.svg",
    "alt": "「take a vote」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「take a vote」＝採決する。それについて採決しよう。"
  },
  "be-afraid-to": {
    "src": "images/vocabulary/new/be-afraid-to.svg",
    "alt": "「be afraid to」を表すシーン。頭の上に暗い雲が浮かび、心配している人。",
    "caption": "「be afraid to」＝〜するのを怖がる。質問するのを怖がらないでください。"
  },
  "an-unread-message": {
    "src": "images/vocabulary/new/an-unread-message.svg",
    "alt": "「an unread message」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「an unread message」＝未読メッセージ。未読メッセージが10件ある。"
  },
  "sew-a-button": {
    "src": "images/vocabulary/new/sew-a-button.svg",
    "alt": "「sew a button」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「sew a button」＝ボタンを縫う。このシャツにボタンを縫ってもらえますか。"
  },
  "arrive-at": {
    "src": "images/vocabulary/new/arrive-at.svg",
    "alt": "「arrive at」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「arrive at」＝到着する。私たちは早く駅に着いた。"
  },
  "stick-to-a-routine": {
    "src": "images/vocabulary/new/stick-to-a-routine.svg",
    "alt": "「stick to a routine」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「stick to a routine」＝習慣を守る。彼女は厳しい習慣を守っている。"
  },
  "fry-the-rice": {
    "src": "images/vocabulary/new/fry-the-rice.svg",
    "alt": "「fry the rice」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「fry the rice」＝ご飯を炒める。ご飯を野菜と一緒に炒めてください。"
  },
  "shopping-trip": {
    "src": "images/vocabulary/new/shopping-trip.svg",
    "alt": "「shopping trip」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shopping trip」＝買い物の外出。私たちは短い買い物に出かけました。"
  },
  "business-trip": {
    "src": "images/vocabulary/new/business-trip.svg",
    "alt": "「business trip」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「business trip」＝出張。彼は今週出張中です。"
  },
  "fix-the-toilet": {
    "src": "images/vocabulary/new/fix-the-toilet.svg",
    "alt": "「fix the toilet」を表すシーン。工具を使って修理している人。",
    "caption": "「fix the toilet」＝トイレを直す。配管工がトイレを直しました。"
  },
  "raise-an-issue": {
    "src": "images/vocabulary/new/raise-an-issue.svg",
    "alt": "「raise an issue」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「raise an issue」＝問題を提起する。彼は安全について問題を提起した。"
  },
  "feel-comfortable-with": {
    "src": "images/vocabulary/new/feel-comfortable-with.svg",
    "alt": "「feel comfortable with」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「feel comfortable with」＝〜に心地よさを感じる。彼らといると心地よく感じます。"
  },
  "send-a-quick-note": {
    "src": "images/vocabulary/new/send-a-quick-note.svg",
    "alt": "「send a quick note」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「send a quick note」＝簡単なメモを送る。後で簡単なメモを送ります。"
  },
  "paint-a-picture": {
    "src": "images/vocabulary/new/paint-a-picture.svg",
    "alt": "「paint a picture」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「paint a picture」＝絵を描く。彼女は海の絵を描きました。"
  },
  "good-morning": {
    "src": "images/vocabulary/new/good-morning.svg",
    "alt": "「good morning」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「good morning」＝おはようございます。皆さんおはようございます、ようこそ。"
  },
  "break-the-routine": {
    "src": "images/vocabulary/new/break-the-routine.svg",
    "alt": "「break the routine」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「break the routine」＝習慣を打ち破る。私たちは今朝いつもの習慣を破った。"
  },
  "bake-some-bread": {
    "src": "images/vocabulary/new/bake-some-bread.svg",
    "alt": "「bake some bread」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「bake some bread」＝パンを焼く。私たちは毎週日曜日にパンを焼きます。"
  },
  "shopping-trolley": {
    "src": "images/vocabulary/new/shopping-trolley.svg",
    "alt": "「shopping trolley」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shopping trolley」＝ショッピングカート。ショッピングカートはいっぱいでした。"
  },
  "set-off-early": {
    "src": "images/vocabulary/new/set-off-early.svg",
    "alt": "「set off early」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「set off early」＝早く出発する。私たちは渋滞を避けるため早く出発しました。"
  },
  "unclog-the-drain": {
    "src": "images/vocabulary/new/unclog-the-drain.svg",
    "alt": "「unclog the drain」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「unclog the drain」＝排水口の詰まりを取る。彼は道具で排水口の詰まりを取りました。"
  },
  "discuss-the-details": {
    "src": "images/vocabulary/new/discuss-the-details.svg",
    "alt": "「discuss the details」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「discuss the details」＝詳細を話し合う。私たちは何時間も詳細を話し合った。"
  },
  "feel-awkward": {
    "src": "images/vocabulary/new/feel-awkward.svg",
    "alt": "「feel awkward」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel awkward」＝気まずく感じる。最初は気まずく感じました。"
  },
  "get-in-touch-by-email": {
    "src": "images/vocabulary/new/get-in-touch-by-email.svg",
    "alt": "「get in touch by email」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「get in touch by email」＝メールで連絡する。メールで連絡してください。"
  },
  "draw-a-picture": {
    "src": "images/vocabulary/new/draw-a-picture.svg",
    "alt": "「draw a picture」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「draw a picture」＝絵を描く。その子は猫の絵を描きました。"
  },
  "good-afternoon": {
    "src": "images/vocabulary/new/good-afternoon.svg",
    "alt": "「good afternoon」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「good afternoon」＝こんにちは(午後)。皆さんこんにちは、お帰りなさい。"
  },
  "on-a-regular-basis": {
    "src": "images/vocabulary/new/on-a-regular-basis.svg",
    "alt": "「on a regular basis」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on a regular basis」＝定期的に。私は定期的に運動する。"
  },
  "grill-the-meat": {
    "src": "images/vocabulary/new/grill-the-meat.svg",
    "alt": "「grill the meat」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「grill the meat」＝肉をグリルする。肉を五分間グリルしてください。"
  },
  "shopping-experience": {
    "src": "images/vocabulary/new/shopping-experience.svg",
    "alt": "「shopping experience」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shopping experience」＝買い物体験。気持ちのよい買い物体験でした。"
  },
  "set-out-on-a-journey": {
    "src": "images/vocabulary/new/set-out-on-a-journey.svg",
    "alt": "「set out on a journey」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「set out on a journey」＝旅に出る。彼らは長い旅に出ました。"
  },
  "clear-the-drain": {
    "src": "images/vocabulary/new/clear-the-drain.svg",
    "alt": "「clear the drain」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clear the drain」＝排水口をきれいにする。私たちは今朝排水口をきれいにしました。"
  },
  "go-over-the-plan": {
    "src": "images/vocabulary/new/go-over-the-plan.svg",
    "alt": "「go over the plan」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go over the plan」＝計画を確認する。もう一度計画を確認しよう。"
  },
  "get-to-know": {
    "src": "images/vocabulary/new/get-to-know.svg",
    "alt": "「get to know」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「get to know」＝〜を知るようになる。あなたのことをもっと知りたいです。"
  },
  "put-in-writing": {
    "src": "images/vocabulary/new/put-in-writing.svg",
    "alt": "「put in writing」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「put in writing」＝文書にする。ご依頼は文書にしてください。"
  },
  "take-a-selfie": {
    "src": "images/vocabulary/new/take-a-selfie.svg",
    "alt": "「take a selfie」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「take a selfie」＝自撮りする。彼女はビーチで自撮りしました。"
  },
  "good-evening": {
    "src": "images/vocabulary/new/good-evening.svg",
    "alt": "「good evening」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「good evening」＝こんばんは。皆様こんばんは。"
  },
  "every-other-day": {
    "src": "images/vocabulary/new/every-other-day.svg",
    "alt": "「every other day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「every other day」＝1日おきに。私は1日おきに走る。"
  },
  "roast-the-chicken": {
    "src": "images/vocabulary/new/roast-the-chicken.svg",
    "alt": "「roast the chicken」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「roast the chicken」＝鶏肉をローストする。高温で鶏肉をローストしてください。"
  },
  "shopping-habit": {
    "src": "images/vocabulary/new/shopping-habit.svg",
    "alt": "「shopping habit」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shopping habit」＝買い物の習慣。私の買い物の習慣は変わりました。"
  },
  "hit-the-road": {
    "src": "images/vocabulary/new/hit-the-road.svg",
    "alt": "「hit the road」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「hit the road」＝出発する。夜明け前に出発すべきです。"
  },
  "a-running-toilet": {
    "src": "images/vocabulary/new/a-running-toilet.svg",
    "alt": "「a running toilet」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a running toilet」＝水が流れっぱなしのトイレ。水が流れっぱなしのトイレは水を無駄にします。"
  },
  "sum-up-the-discussion": {
    "src": "images/vocabulary/new/sum-up-the-discussion.svg",
    "alt": "「sum up the discussion」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「sum up the discussion」＝議論をまとめる。彼女は議論を明確にまとめた。"
  },
  "fall-for-someone": {
    "src": "images/vocabulary/new/fall-for-someone.svg",
    "alt": "「fall for someone」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「fall for someone」＝誰かにほれる。彼は彼女の笑顔にほれました。"
  },
  "keep-me-informed": {
    "src": "images/vocabulary/new/keep-me-informed.svg",
    "alt": "「keep me informed」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「keep me informed」＝私に知らせ続けて。その件について私に知らせ続けてください。"
  },
  "bird-watching": {
    "src": "images/vocabulary/new/bird-watching.svg",
    "alt": "「bird watching」を表すシーン。犬や猫、鳥や魚などの動物が集まる場面。",
    "caption": "「bird watching」＝バードウォッチング。私たちは森でバードウォッチングをしました。"
  },
  "good-night": {
    "src": "images/vocabulary/new/good-night.svg",
    "alt": "「good night」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「good night」＝おやすみなさい。おやすみ、よく眠ってね。"
  },
  "once-in-a-while": {
    "src": "images/vocabulary/new/once-in-a-while.svg",
    "alt": "「once in a while」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「once in a while」＝時々。私は時々朝寝坊する。"
  },
  "steam-the-rice": {
    "src": "images/vocabulary/new/steam-the-rice.svg",
    "alt": "「steam the rice」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「steam the rice」＝ご飯を蒸す。ご飯を二十分蒸してください。"
  },
  "impulse-buy": {
    "src": "images/vocabulary/new/impulse-buy.svg",
    "alt": "「impulse buy」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「impulse buy」＝衝動買い。それは完全な衝動買いでした。"
  },
  "on-the-way": {
    "src": "images/vocabulary/new/on-the-way.svg",
    "alt": "「on the way」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on the way」＝途中で。途中で電話しますね。"
  },
  "a-dripping-tap": {
    "src": "images/vocabulary/new/a-dripping-tap.svg",
    "alt": "「a dripping tap」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a dripping tap」＝水がたれる蛇口。水がたれる蛇口はうるさいです。"
  },
  "wrap-up-the-meeting": {
    "src": "images/vocabulary/new/wrap-up-the-meeting.svg",
    "alt": "「wrap up the meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「wrap up the meeting」＝会議を締めくくる。今から会議を締めくくろう。"
  },
  "ask-someone-out": {
    "src": "images/vocabulary/new/ask-someone-out.svg",
    "alt": "「ask someone out」を表すシーン。招待状とカレンダーを手に、人を誘っている場面。",
    "caption": "「ask someone out」＝誰をデートに誘う。彼は昨日彼女をデートに誘いました。"
  },
  "drop-someone-a-line": {
    "src": "images/vocabulary/new/drop-someone-a-line.svg",
    "alt": "「drop someone a line」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「drop someone a line」＝〜に一筆送る。都合のいいときに一筆ください。"
  },
  "fly-a-kite": {
    "src": "images/vocabulary/new/fly-a-kite.svg",
    "alt": "「fly a kite」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「fly a kite」＝たこを揚げる。子どもたちは丘でたこを揚げました。"
  },
  "have-a-nice-day": {
    "src": "images/vocabulary/new/have-a-nice-day.svg",
    "alt": "「have a nice day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「have a nice day」＝よい一日を。仕事でよい一日を。"
  },
  "from-time-to-time": {
    "src": "images/vocabulary/new/from-time-to-time.svg",
    "alt": "「from time to time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「from time to time」＝時々。私たちは時々外食する。"
  },
  "simmer-the-sauce": {
    "src": "images/vocabulary/new/simmer-the-sauce.svg",
    "alt": "「simmer the sauce」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「simmer the sauce」＝ソースを煮込む。ソースをしばらく煮込んでください。"
  },
  "buy-in-bulk": {
    "src": "images/vocabulary/new/buy-in-bulk.svg",
    "alt": "「buy in bulk」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「buy in bulk」＝まとめ買いする。私たちは米をまとめ買いします。"
  },
  "on-the-way-back": {
    "src": "images/vocabulary/new/on-the-way-back.svg",
    "alt": "「on the way back」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on the way back」＝帰り道で。私たちは帰り道でコーヒーのために立ち寄りました。"
  },
  "fix-the-tap": {
    "src": "images/vocabulary/new/fix-the-tap.svg",
    "alt": "「fix the tap」を表すシーン。工具を使って修理している人。",
    "caption": "「fix the tap」＝蛇口を直す。彼は十分で蛇口を直しました。"
  },
  "follow-up-after-a-meeting": {
    "src": "images/vocabulary/new/follow-up-after-a-meeting.svg",
    "alt": "「follow up after a meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「follow up after a meeting」＝会議後にフォローする。私たちは会議後にフォローした。"
  },
  "go-out-with": {
    "src": "images/vocabulary/new/go-out-with.svg",
    "alt": "「go out with」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go out with」＝〜と付き合う。彼女はミュージシャンと付き合っています。"
  },
  "message-me-on-the-app": {
    "src": "images/vocabulary/new/message-me-on-the-app.svg",
    "alt": "「message me on the app」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「message me on the app」＝アプリでメッセージして。今夜アプリでメッセージして。"
  },
  "ride-a-horse": {
    "src": "images/vocabulary/new/ride-a-horse.svg",
    "alt": "「ride a horse」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「ride a horse」＝馬に乗る。彼女は馬に乗ることを覚えました。"
  },
  "see-you-soon": {
    "src": "images/vocabulary/new/see-you-soon.svg",
    "alt": "「see you soon」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「see you soon」＝また近いうちに。また近いうちに、気をつけて。"
  },
  "now-and-then": {
    "src": "images/vocabulary/new/now-and-then.svg",
    "alt": "「now and then」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「now and then」＝時々。彼は時々昼寝をする。"
  },
  "deep-fry-the-potatoes": {
    "src": "images/vocabulary/new/deep-fry-the-potatoes.svg",
    "alt": "「deep-fry the potatoes」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「deep-fry the potatoes」＝じゃがいもを揚げる。じゃがいもがきつね色になるまで揚げてください。"
  },
  "bulk-discount": {
    "src": "images/vocabulary/new/bulk-discount.svg",
    "alt": "「bulk discount」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「bulk discount」＝大量購入割引。ここでは大量購入割引があります。"
  },
  "get-away-for-the-weekend": {
    "src": "images/vocabulary/new/get-away-for-the-weekend.svg",
    "alt": "「get away for the weekend」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「get away for the weekend」＝週末に遠出する。週末に遠出しましょう。"
  },
  "replace-the-filter": {
    "src": "images/vocabulary/new/replace-the-filter.svg",
    "alt": "「replace the filter」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「replace the filter」＝フィルターを交換する。毎月フィルターを交換してください。"
  },
  "send-the-minutes": {
    "src": "images/vocabulary/new/send-the-minutes.svg",
    "alt": "「send the minutes」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「send the minutes」＝議事録を送る。彼女は全員に議事録を送った。"
  },
  "be-in-a-relationship": {
    "src": "images/vocabulary/new/be-in-a-relationship.svg",
    "alt": "「be in a relationship」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be in a relationship」＝交際している。二人は交際しています。"
  },
  "delete-a-message": {
    "src": "images/vocabulary/new/delete-a-message.svg",
    "alt": "「delete a message」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「delete a message」＝メッセージを削除する。誤ってメッセージを削除した。"
  },
  "build-a-model": {
    "src": "images/vocabulary/new/build-a-model.svg",
    "alt": "「build a model」を表すシーン。工具を使って修理している人。",
    "caption": "「build a model」＝模型を作る。彼は船の模型を作りました。"
  },
  "see-you-again": {
    "src": "images/vocabulary/new/see-you-again.svg",
    "alt": "「see you again」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「see you again」＝また会いましょう。また会えるといいですね。"
  },
  "on-weekdays": {
    "src": "images/vocabulary/new/on-weekdays.svg",
    "alt": "「on weekdays」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「on weekdays」＝平日に。私は平日は早起きする。"
  },
  "saut-the-mushrooms": {
    "src": "images/vocabulary/new/saut-the-mushrooms.svg",
    "alt": "「sauté the mushrooms」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「sauté the mushrooms」＝きのこを炒める。きのこをバターで炒めてください。"
  },
  "three-for-two": {
    "src": "images/vocabulary/new/three-for-two.svg",
    "alt": "「three for two」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「three for two」＝3個で2個分の値段。これらは今日3個で2個分の値段です。"
  },
  "take-a-trip": {
    "src": "images/vocabulary/new/take-a-trip.svg",
    "alt": "「take a trip」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「take a trip」＝旅行をする。私たちは海岸へ旅行をしました。"
  },
  "clean-the-filter": {
    "src": "images/vocabulary/new/clean-the-filter.svg",
    "alt": "「clean the filter」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the filter」＝フィルターを掃除する。彼女は毎週フィルターを掃除します。"
  },
  "write-the-minutes": {
    "src": "images/vocabulary/new/write-the-minutes.svg",
    "alt": "「write the minutes」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「write the minutes」＝議事録を書く。前回は私が議事録を書いた。"
  },
  "get-back-together": {
    "src": "images/vocabulary/new/get-back-together.svg",
    "alt": "「get back together」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get back together」＝よりを戻す。二人は先週よりを戻しました。"
  },
  "a-group-chat": {
    "src": "images/vocabulary/new/a-group-chat.svg",
    "alt": "「a group chat」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a group chat」＝グループチャット。旅行用のグループチャットを作った。"
  },
  "play-cards": {
    "src": "images/vocabulary/new/play-cards.svg",
    "alt": "「play cards」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「play cards」＝カードをする。私たちは一晩中カードをしました。"
  },
  "how-are-you": {
    "src": "images/vocabulary/new/how-are-you.svg",
    "alt": "「how are you」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「how are you」＝お元気ですか。最近どうですか。"
  },
  "on-weekends": {
    "src": "images/vocabulary/new/on-weekends.svg",
    "alt": "「on weekends」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「on weekends」＝週末に。私たちは週末にリラックスする。"
  },
  "cook-over-low-heat": {
    "src": "images/vocabulary/new/cook-over-low-heat.svg",
    "alt": "「cook over low heat」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「cook over low heat」＝弱火で調理する。一時間弱火で調理してください。"
  },
  "mix-and-match": {
    "src": "images/vocabulary/new/mix-and-match.svg",
    "alt": "「mix and match」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「mix and match」＝組み合わせ自由。どの商品でも組み合わせ自由です。"
  },
  "go-backpacking": {
    "src": "images/vocabulary/new/go-backpacking.svg",
    "alt": "「go backpacking」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「go backpacking」＝バックパック旅行をする。彼らはアジアへバックパック旅行をしました。"
  },
  "check-the-wiring": {
    "src": "images/vocabulary/new/check-the-wiring.svg",
    "alt": "「check the wiring」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「check the wiring」＝配線を確認する。電気工事士が配線を確認しました。"
  },
  "set-the-agenda": {
    "src": "images/vocabulary/new/set-the-agenda.svg",
    "alt": "「set the agenda」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「set the agenda」＝議題を決める。今日は誰が議題を決めますか。"
  },
  "feel-at-ease": {
    "src": "images/vocabulary/new/feel-at-ease.svg",
    "alt": "「feel at ease」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel at ease」＝くつろぐ。彼女といるとくつろげます。"
  },
  "mute-the-notifications": {
    "src": "images/vocabulary/new/mute-the-notifications.svg",
    "alt": "「mute the notifications」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「mute the notifications」＝通知をオフにする。夜は通知をオフにした。"
  },
  "play-chess": {
    "src": "images/vocabulary/new/play-chess.svg",
    "alt": "「play chess」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play chess」＝チェスをする。彼は父とチェスをします。"
  },
  "thank-you-very-much": {
    "src": "images/vocabulary/new/thank-you-very-much.svg",
    "alt": "「thank you very much」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「thank you very much」＝どうもありがとう。助けてくれてどうもありがとう。"
  },
  "during-the-week": {
    "src": "images/vocabulary/new/during-the-week.svg",
    "alt": "「during the week」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「during the week」＝平日の間に。彼女は平日の間はよく働く。"
  },
  "cook-on-high-heat": {
    "src": "images/vocabulary/new/cook-on-high-heat.svg",
    "alt": "「cook on high heat」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「cook on high heat」＝強火で調理する。二分間強火で調理してください。"
  },
  "while-stocks-last": {
    "src": "images/vocabulary/new/while-stocks-last.svg",
    "alt": "「while stocks last」を表すシーン。ゴールの旗の前で、達成して立っている人。",
    "caption": "「while stocks last」＝在庫がある限り。その特典は在庫がある限り続きます。"
  },
  "cancel-a-booking": {
    "src": "images/vocabulary/new/cancel-a-booking.svg",
    "alt": "「cancel a booking」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「cancel a booking」＝予約をキャンセルする。私たちは予約をキャンセルしなければなりませんでした。"
  },
  "fix-the-heater": {
    "src": "images/vocabulary/new/fix-the-heater.svg",
    "alt": "「fix the heater」を表すシーン。工具を使って修理している人。",
    "caption": "「fix the heater」＝暖房器具を直す。今日誰かが暖房器具を直しました。"
  },
  "add-an-item": {
    "src": "images/vocabulary/new/add-an-item.svg",
    "alt": "「add an item」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「add an item」＝議題を追加する。リストに議題を一つ追加してください。"
  },
  "be-yourself": {
    "src": "images/vocabulary/new/be-yourself.svg",
    "alt": "「be yourself」を表すシーン。山と川、木が広がる自然の風景。",
    "caption": "「be yourself」＝自然体でいる。パーティーでは自然体でいてください。"
  },
  "share-a-link": {
    "src": "images/vocabulary/new/share-a-link.svg",
    "alt": "「share a link」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「share a link」＝リンクを共有する。彼はチャットでリンクを共有した。"
  },
  "solve-a-puzzle": {
    "src": "images/vocabulary/new/solve-a-puzzle.svg",
    "alt": "「solve a puzzle」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「solve a puzzle」＝パズルを解く。彼女はパズルをすぐに解きました。"
  },
  "youre-welcome": {
    "src": "images/vocabulary/new/youre-welcome.svg",
    "alt": "「you're welcome」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「you're welcome」＝どういたしまして。彼女は微笑んでどういたしましてと言った。"
  },
  "at-the-weekend": {
    "src": "images/vocabulary/new/at-the-weekend.svg",
    "alt": "「at the weekend」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「at the weekend」＝週末に。私たちは週末に出かける。"
  },
  "stir-fry-the-vegetables": {
    "src": "images/vocabulary/new/stir-fry-the-vegetables.svg",
    "alt": "「stir-fry the vegetables」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「stir-fry the vegetables」＝野菜を炒める。野菜を手早く炒めてください。"
  },
  "sell-like-hot-cakes": {
    "src": "images/vocabulary/new/sell-like-hot-cakes.svg",
    "alt": "「sell like hot cakes」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「sell like hot cakes」＝飛ぶように売れる。新しいおもちゃは飛ぶように売れています。"
  },
  "confirm-your-booking": {
    "src": "images/vocabulary/new/confirm-your-booking.svg",
    "alt": "「confirm your booking」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「confirm your booking」＝予約を確認する。オンラインで予約を確認してください。"
  },
  "the-sink-is-clogged": {
    "src": "images/vocabulary/new/the-sink-is-clogged.svg",
    "alt": "「the sink is clogged」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「the sink is clogged」＝流しが詰まっている。流しがまた詰まっています。"
  },
  "move-on-to-the-next-topic": {
    "src": "images/vocabulary/new/move-on-to-the-next-topic.svg",
    "alt": "「move on to the next topic」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「move on to the next topic」＝次の話題に移る。次の話題に移ろう。"
  },
  "get-up-early": {
    "src": "images/vocabulary/new/get-up-early.svg",
    "alt": "「get up early」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「get up early」＝早起きする。彼女は毎日早起きします。"
  },
  "send-a-reminder": {
    "src": "images/vocabulary/new/send-a-reminder.svg",
    "alt": "「send a reminder」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「send a reminder」＝リマインダーを送る。明日リマインダーを送ります。"
  },
  "put-together-a-puzzle": {
    "src": "images/vocabulary/new/put-together-a-puzzle.svg",
    "alt": "「put together a puzzle」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put together a puzzle」＝パズルを組み立てる。子どもたちはパズルを組み立てました。"
  },
  "no-problem": {
    "src": "images/vocabulary/new/no-problem.svg",
    "alt": "「no problem」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「no problem」＝問題ない、どういたしまして。問題ないよ、手伝えるよ。"
  },
  "in-the-morning": {
    "src": "images/vocabulary/new/in-the-morning.svg",
    "alt": "「in the morning」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「in the morning」＝午前中に。私は午前中に勉強する。"
  },
  "heat-through": {
    "src": "images/vocabulary/new/heat-through.svg",
    "alt": "「heat through」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「heat through」＝中まで温める。出す前に中まで温めてください。"
  },
  "fly-off-the-shelves": {
    "src": "images/vocabulary/new/fly-off-the-shelves.svg",
    "alt": "「fly off the shelves」を表すシーン。飛行機と雲のそばで、空へ飛び立つ場面。",
    "caption": "「fly off the shelves」＝飛ぶように売れる。これらのバッグは飛ぶように売れます。"
  },
  "extend-your-stay": {
    "src": "images/vocabulary/new/extend-your-stay.svg",
    "alt": "「extend your stay」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「extend your stay」＝滞在を延ばす。私たちは滞在を延ばすことにしました。"
  },
  "the-pipe-is-leaking": {
    "src": "images/vocabulary/new/the-pipe-is-leaking.svg",
    "alt": "「the pipe is leaking」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「the pipe is leaking」＝パイプが漏れている。流しの下でパイプが漏れています。"
  },
  "come-back-to-that-later": {
    "src": "images/vocabulary/new/come-back-to-that-later.svg",
    "alt": "「come back to that later」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「come back to that later」＝後で戻る。それは後で戻って話せます。"
  },
  "have-a-nap": {
    "src": "images/vocabulary/new/have-a-nap.svg",
    "alt": "「have a nap」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「have a nap」＝昼寝をする。少し昼寝をしました。"
  },
  "confirm-by-email": {
    "src": "images/vocabulary/new/confirm-by-email.svg",
    "alt": "「confirm by email」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「confirm by email」＝メールで確認する。金曜までにメールで確認してください。"
  },
  "do-a-crossword": {
    "src": "images/vocabulary/new/do-a-crossword.svg",
    "alt": "「do a crossword」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「do a crossword」＝クロスワードをする。祖父は毎日クロスワードをします。"
  },
  "my-pleasure": {
    "src": "images/vocabulary/new/my-pleasure.svg",
    "alt": "「my pleasure」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「my pleasure」＝こちらこそ、光栄です。こちらこそ、楽しかったよ。"
  },
  "in-the-evening": {
    "src": "images/vocabulary/new/in-the-evening.svg",
    "alt": "「in the evening」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「in the evening」＝夕方に、夜に。私たちは夜にテレビを見る。"
  },
  "bring-to-a-simmer": {
    "src": "images/vocabulary/new/bring-to-a-simmer.svg",
    "alt": "「bring to a simmer」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「bring to a simmer」＝沸騰直前まで温める。沸騰直前まで温めてふたをしてください。"
  },
  "hot-item": {
    "src": "images/vocabulary/new/hot-item.svg",
    "alt": "「hot item」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「hot item」＝人気商品。これは今人気の商品です。"
  },
  "stay-with-a-family": {
    "src": "images/vocabulary/new/stay-with-a-family.svg",
    "alt": "「stay with a family」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「stay with a family」＝家庭に滞在する。私たちは田舎の家庭に滞在しました。"
  },
  "turn-off-the-water": {
    "src": "images/vocabulary/new/turn-off-the-water.svg",
    "alt": "「turn off the water」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「turn off the water」＝水を止める。すぐに水を止めてください。"
  },
  "keep-it-short": {
    "src": "images/vocabulary/new/keep-it-short.svg",
    "alt": "「keep it short」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「keep it short」＝手短にする。手短に分かりやすくしてください。"
  },
  "have-a-nightmare": {
    "src": "images/vocabulary/new/have-a-nightmare.svg",
    "alt": "「have a nightmare」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「have a nightmare」＝悪夢を見る。ひどい悪夢を見ました。"
  },
  "apologize-for-the-late-reply": {
    "src": "images/vocabulary/new/apologize-for-the-late-reply.svg",
    "alt": "「apologize for the late reply」を表すシーン。頭を下げて謝り、吹き出しで気持ちを伝えている人。",
    "caption": "「apologize for the late reply」＝返信が遅いことを詫びる。返信が遅れてすみません。"
  },
  "keep-a-diary": {
    "src": "images/vocabulary/new/keep-a-diary.svg",
    "alt": "「keep a diary」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「keep a diary」＝日記をつける。彼女は英語で日記をつけています。"
  },
  "never-mind": {
    "src": "images/vocabulary/new/never-mind.svg",
    "alt": "「never mind」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「never mind」＝気にしないで。気にしないで、私のせいだから。"
  },
  "at-night": {
    "src": "images/vocabulary/new/at-night.svg",
    "alt": "「at night」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「at night」＝夜に。彼は夜に読書する。"
  },
  "boil-until-tender": {
    "src": "images/vocabulary/new/boil-until-tender.svg",
    "alt": "「boil until tender」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「boil until tender」＝柔らかくなるまでゆでる。柔らかくなるまでゆでて湯を切ってください。"
  },
  "latest-model": {
    "src": "images/vocabulary/new/latest-model.svg",
    "alt": "「latest model」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「latest model」＝最新モデル。最新モデルが欲しいです。"
  },
  "local-food": {
    "src": "images/vocabulary/new/local-food.svg",
    "alt": "「local food」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「local food」＝地元の料理。ここでは地元の料理を食べてみてください。"
  },
  "shut-off-the-gas": {
    "src": "images/vocabulary/new/shut-off-the-gas.svg",
    "alt": "「shut off the gas」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「shut off the gas」＝ガスを止める。出る前にガスを止めてください。"
  },
  "be-on-the-same-page": {
    "src": "images/vocabulary/new/be-on-the-same-page.svg",
    "alt": "「be on the same page」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be on the same page」＝認識を共有している。ここは認識を共有しておこう。"
  },
  "have-a-dream": {
    "src": "images/vocabulary/new/have-a-dream.svg",
    "alt": "「have a dream」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「have a dream」＝夢を見る。変な夢を見ました。"
  },
  "thank-you-for-your-email": {
    "src": "images/vocabulary/new/thank-you-for-your-email.svg",
    "alt": "「thank you for your email」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「thank you for your email」＝メールありがとうございます。昨日はメールありがとうございます。"
  },
  "write-a-blog": {
    "src": "images/vocabulary/new/write-a-blog.svg",
    "alt": "「write a blog」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「write a blog」＝ブログを書く。彼は食べ物についてのブログを書いています。"
  },
  "excuse-me": {
    "src": "images/vocabulary/new/excuse-me.svg",
    "alt": "「excuse me」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「excuse me」＝すみません、失礼します。すみません、駅はどこですか。"
  },
  "early-in-the-morning": {
    "src": "images/vocabulary/new/early-in-the-morning.svg",
    "alt": "「early in the morning」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「early in the morning」＝朝早く。彼女は朝早く走る。"
  },
  "cook-until-golden": {
    "src": "images/vocabulary/new/cook-until-golden.svg",
    "alt": "「cook until golden」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「cook until golden」＝きつね色になるまで調理する。両面がきつね色になるまで調理してください。"
  },
  "limited-edition": {
    "src": "images/vocabulary/new/limited-edition.svg",
    "alt": "「limited edition」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「limited edition」＝限定版。これは限定版です。"
  },
  "go-camping": {
    "src": "images/vocabulary/new/go-camping.svg",
    "alt": "「go camping」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go camping」＝キャンプに行く。私たちは湖のそばでキャンプをしました。"
  },
  "check-the-smoke-alarm": {
    "src": "images/vocabulary/new/check-the-smoke-alarm.svg",
    "alt": "「check the smoke alarm」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「check the smoke alarm」＝火災報知器を確認する。毎月火災報知器を確認してください。"
  },
  "have-a-quick-word": {
    "src": "images/vocabulary/new/have-a-quick-word.svg",
    "alt": "「have a quick word」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「have a quick word」＝少し話す。少し話してもいいですか。"
  },
  "sleep-badly": {
    "src": "images/vocabulary/new/sleep-badly.svg",
    "alt": "「sleep badly」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「sleep badly」＝眠りが浅い。昨夜はよく眠れませんでした。"
  },
  "looking-forward-to-your-reply": {
    "src": "images/vocabulary/new/looking-forward-to-your-reply.svg",
    "alt": "「looking forward to your reply」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「looking forward to your reply」＝お返事お待ちしています。お返事お待ちしています。"
  },
  "learn-a-skill": {
    "src": "images/vocabulary/new/learn-a-skill.svg",
    "alt": "「learn a skill」を表すシーン。本を開き、電球が光って何かを理解した人。",
    "caption": "「learn a skill」＝技能を身につける。オンラインで技能を身につけられます。"
  },
  "sorry-about-that": {
    "src": "images/vocabulary/new/sorry-about-that.svg",
    "alt": "「sorry about that」を表すシーン。頭を下げて謝り、吹き出しで気持ちを伝えている人。",
    "caption": "「sorry about that」＝それはごめん。それはごめん、私のミスだ。"
  },
  "late-at-night": {
    "src": "images/vocabulary/new/late-at-night.svg",
    "alt": "「late at night」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「late at night」＝夜遅く。彼は夜遅くまで働く。"
  },
  "let-it-cool": {
    "src": "images/vocabulary/new/let-it-cool.svg",
    "alt": "「let it cool」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「let it cool」＝冷ましておく。切る前に冷ましてください。"
  },
  "on-the-shelf": {
    "src": "images/vocabulary/new/on-the-shelf.svg",
    "alt": "「on the shelf」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on the shelf」＝棚に。牛乳は一番上の棚にあります。"
  },
  "rent-a-room": {
    "src": "images/vocabulary/new/rent-a-room.svg",
    "alt": "「rent a room」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「rent a room」＝部屋を借りる。彼らは1週間部屋を借りました。"
  },
  "change-the-smoke-alarm-battery": {
    "src": "images/vocabulary/new/change-the-smoke-alarm-battery.svg",
    "alt": "「change the smoke alarm battery」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「change the smoke alarm battery」＝火災報知器の電池を替える。年に一度火災報知器の電池を替えてください。"
  },
  "talk-things-over": {
    "src": "images/vocabulary/new/talk-things-over.svg",
    "alt": "「talk things over」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「talk things over」＝じっくり話し合う。明日の朝じっくり話し合おう。"
  },
  "cant-sleep": {
    "src": "images/vocabulary/new/cant-sleep.svg",
    "alt": "「can't sleep」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「can't sleep」＝眠れない。夜眠れません。"
  },
  "best-regards": {
    "src": "images/vocabulary/new/best-regards.svg",
    "alt": "「best regards」を表すシーン。トロフィーを掲げ、紙吹雪の中で喜ぶ人。",
    "caption": "「best regards」＝よろしくお願いします(結び)。よろしくお願いします、田中由紀。"
  },
  "join-a-club": {
    "src": "images/vocabulary/new/join-a-club.svg",
    "alt": "「join a club」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「join a club」＝クラブに入る。彼女は写真クラブに入りました。"
  },
  "take-care": {
    "src": "images/vocabulary/new/take-care.svg",
    "alt": "「take care」を表すシーン。大きな目とスポットライトで、注意を向けている場面。",
    "caption": "「take care」＝気をつけて、お大事に。帰り道気をつけて。"
  },
  "first-thing-in-the-morning": {
    "src": "images/vocabulary/new/first-thing-in-the-morning.svg",
    "alt": "「first thing in the morning」を表すシーン。旗を立て、前へ進む矢印が示されている場面。",
    "caption": "「first thing in the morning」＝朝一番に。私は朝一番にメールを確認する。"
  },
  "reheat-the-leftovers": {
    "src": "images/vocabulary/new/reheat-the-leftovers.svg",
    "alt": "「reheat the leftovers」を表すシーン。工具を使って修理している人。",
    "caption": "「reheat the leftovers」＝残り物を温め直す。昼食に残り物を温め直してください。"
  },
  "top-shelf": {
    "src": "images/vocabulary/new/top-shelf.svg",
    "alt": "「top shelf」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「top shelf」＝一番上の棚。一番上の棚の瓶に手を伸ばして。"
  },
  "tourist-information": {
    "src": "images/vocabulary/new/tourist-information.svg",
    "alt": "「tourist information」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「tourist information」＝観光案内所。観光案内所で聞いてください。"
  },
  "keep-a-fire-extinguisher": {
    "src": "images/vocabulary/new/keep-a-fire-extinguisher.svg",
    "alt": "「keep a fire extinguisher」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「keep a fire extinguisher」＝消火器を置いておく。私たちはここに消火器を置いています。"
  },
  "clear-up-a-misunderstanding": {
    "src": "images/vocabulary/new/clear-up-a-misunderstanding.svg",
    "alt": "「clear up a misunderstanding」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「clear up a misunderstanding」＝誤解を解く。私たちはすぐに誤解を解いた。"
  },
  "be-wide-awake": {
    "src": "images/vocabulary/new/be-wide-awake.svg",
    "alt": "「be wide awake」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「be wide awake」＝すっかり目が覚めている。真夜中にすっかり目が覚めていました。"
  },
  "dear-sir-or-madam": {
    "src": "images/vocabulary/new/dear-sir-or-madam.svg",
    "alt": "「dear sir or madam」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「dear sir or madam」＝ご担当者様(書き出し)。ご担当者様、ありがとうございます。"
  },
  "spend-time-outdoors": {
    "src": "images/vocabulary/new/spend-time-outdoors.svg",
    "alt": "「spend time outdoors」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「spend time outdoors」＝外で時間を過ごす。子どもは外で時間を過ごすべきです。"
  },
  "happy-birthday": {
    "src": "images/vocabulary/new/happy-birthday.svg",
    "alt": "「happy birthday」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「happy birthday」＝お誕生日おめでとう。お二人ともお誕生日おめでとう。"
  },
  "right-after-breakfast": {
    "src": "images/vocabulary/new/right-after-breakfast.svg",
    "alt": "「right after breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「right after breakfast」＝朝食直後に。彼は朝食直後に出かける。"
  },
  "cook-from-scratch": {
    "src": "images/vocabulary/new/cook-from-scratch.svg",
    "alt": "「cook from scratch」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「cook from scratch」＝一から手作りする。私たちは週末に一から手作りします。"
  },
  "read-the-small-print": {
    "src": "images/vocabulary/new/read-the-small-print.svg",
    "alt": "「read the small print」を表すシーン。大きな目とスポットライトで、注意を向けている場面。",
    "caption": "「read the small print」＝細かい注意書きを読む。いつも細かい注意書きを読んでください。"
  },
  "travel-guide": {
    "src": "images/vocabulary/new/travel-guide.svg",
    "alt": "「travel guide」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「travel guide」＝旅行ガイド、ガイドさん。私たちのガイドは英語を話しました。"
  },
  "a-safety-check": {
    "src": "images/vocabulary/new/a-safety-check.svg",
    "alt": "「a safety check」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a safety check」＝安全点検。大家が安全点検をします。"
  },
  "bring-up-a-topic": {
    "src": "images/vocabulary/new/bring-up-a-topic.svg",
    "alt": "「bring up a topic」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「bring up a topic」＝話題を持ち出す。彼は新しい話題を持ち出した。"
  },
  "have-trouble-sleeping": {
    "src": "images/vocabulary/new/have-trouble-sleeping.svg",
    "alt": "「have trouble sleeping」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「have trouble sleeping」＝眠るのに苦労する。彼女は寝つきが悪いです。"
  },
  "to-whom-it-may-concern": {
    "src": "images/vocabulary/new/to-whom-it-may-concern.svg",
    "alt": "「to whom it may concern」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「to whom it may concern」＝ご担当者様。ご担当者様、こんにちは。"
  },
  "enjoy-the-outdoors": {
    "src": "images/vocabulary/new/enjoy-the-outdoors.svg",
    "alt": "「enjoy the outdoors」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「enjoy the outdoors」＝アウトドアを楽しむ。私たちは週末ずっとアウトドアを楽しみました。"
  },
  "congratulations-on": {
    "src": "images/vocabulary/new/congratulations-on.svg",
    "alt": "「congratulations on」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「congratulations on」＝おめでとう。新しい仕事おめでとう。"
  },
  "before-bed": {
    "src": "images/vocabulary/new/before-bed.svg",
    "alt": "「before bed」を表すシーン。ベッドで眠り、月と星が輝いている場面。",
    "caption": "「before bed」＝寝る前に。私は寝る前に読書する。"
  },
  "turn-on-the-oven": {
    "src": "images/vocabulary/new/turn-on-the-oven.svg",
    "alt": "「turn on the oven」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「turn on the oven」＝オーブンをつける。オーブンをつけて待ってください。"
  },
  "terms-and-conditions": {
    "src": "images/vocabulary/new/terms-and-conditions.svg",
    "alt": "「terms and conditions」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「terms and conditions」＝利用規約。利用規約をよく読んでください。"
  },
  "souvenir-shop": {
    "src": "images/vocabulary/new/souvenir-shop.svg",
    "alt": "「souvenir shop」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「souvenir shop」＝土産物店。私たちは土産物店で贈り物を買いました。"
  },
  "a-house-inspection": {
    "src": "images/vocabulary/new/a-house-inspection.svg",
    "alt": "「a house inspection」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「a house inspection」＝家の点検。彼らは今日家の点検を受けました。"
  },
  "put-forward-a-proposal": {
    "src": "images/vocabulary/new/put-forward-a-proposal.svg",
    "alt": "「put forward a proposal」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put forward a proposal」＝提案を出す。彼女は役立つ提案を出した。"
  },
  "have-a-good-nights-sleep": {
    "src": "images/vocabulary/new/have-a-good-nights-sleep.svg",
    "alt": "「have a good night's sleep」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「have a good night's sleep」＝ぐっすり眠る。ぐっすり眠る必要があります。"
  },
  "write-an-email-in-english": {
    "src": "images/vocabulary/new/write-an-email-in-english.svg",
    "alt": "「write an email in English」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「write an email in English」＝英語でメールを書く。英語でメールを書いた。"
  },
  "have-a-barbecue": {
    "src": "images/vocabulary/new/have-a-barbecue.svg",
    "alt": "「have a barbecue」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「have a barbecue」＝バーベキューをする。庭でバーベキューをしました。"
  },
  "good-luck": {
    "src": "images/vocabulary/new/good-luck.svg",
    "alt": "「good luck」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「good luck」＝幸運を祈る、頑張って。試験頑張って。"
  },
  "after-dinner": {
    "src": "images/vocabulary/new/after-dinner.svg",
    "alt": "「after dinner」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「after dinner」＝夕食後に。私たちは夕食後に散歩する。"
  },
  "set-the-oven-temperature": {
    "src": "images/vocabulary/new/set-the-oven-temperature.svg",
    "alt": "「set the oven temperature」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「set the oven temperature」＝オーブンの温度を設定する。オーブンの温度を二百度に設定してください。"
  },
  "loyalty-card": {
    "src": "images/vocabulary/new/loyalty-card.svg",
    "alt": "「loyalty card」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「loyalty card」＝ポイントカード。ポイントカードはお持ちですか。"
  },
  "local-time": {
    "src": "images/vocabulary/new/local-time.svg",
    "alt": "「local time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「local time」＝現地時間。私たちは現地時間10時に到着しました。"
  },
  "sign-the-contract": {
    "src": "images/vocabulary/new/sign-the-contract.svg",
    "alt": "「sign the contract」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「sign the contract」＝契約書に署名する。私たちは昨日契約書に署名しました。"
  },
  "call-off-the-deal": {
    "src": "images/vocabulary/new/call-off-the-deal.svg",
    "alt": "「call off the deal」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「call off the deal」＝取引を中止する。彼らは突然取引を中止した。"
  },
  "feel-worn-out": {
    "src": "images/vocabulary/new/feel-worn-out.svg",
    "alt": "「feel worn out」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「feel worn out」＝疲れ果てている。今日は疲れ果てています。"
  },
  "send-it-by-email": {
    "src": "images/vocabulary/new/send-it-by-email.svg",
    "alt": "「send it by email」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「send it by email」＝メールで送る。メールで送ってください。"
  },
  "sit-around-a-fire": {
    "src": "images/vocabulary/new/sit-around-a-fire.svg",
    "alt": "「sit around a fire」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「sit around a fire」＝火を囲んで座る。私たちは火を囲んで座って歌いました。"
  },
  "all-the-best": {
    "src": "images/vocabulary/new/all-the-best.svg",
    "alt": "「all the best」を表すシーン。トロフィーを掲げ、紙吹雪の中で喜ぶ人。",
    "caption": "「all the best」＝幸運を祈ります。新しい生活での幸運を祈ります。"
  },
  "before-dinner": {
    "src": "images/vocabulary/new/before-dinner.svg",
    "alt": "「before dinner」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「before dinner」＝夕食前に。彼女は夕食前にシャワーを浴びる。"
  },
  "place-in-the-oven": {
    "src": "images/vocabulary/new/place-in-the-oven.svg",
    "alt": "「place in the oven」を表すシーン。トロフィーを掲げ、紙吹雪の中で喜ぶ人。",
    "caption": "「place in the oven」＝オーブンに入れる。オーブンに入れて三十分焼いてください。"
  },
  "loyalty-points": {
    "src": "images/vocabulary/new/loyalty-points.svg",
    "alt": "「loyalty points」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「loyalty points」＝ポイント。ここでポイントをためられます。"
  },
  "adjust-to-the-time-difference": {
    "src": "images/vocabulary/new/adjust-to-the-time-difference.svg",
    "alt": "「adjust to the time difference」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「adjust to the time difference」＝時差に慣れる。時差に慣れるのに数日かかります。"
  },
  "pack-the-boxes": {
    "src": "images/vocabulary/new/pack-the-boxes.svg",
    "alt": "「pack the boxes」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「pack the boxes」＝箱に荷物を詰める。私たちは一日中箱に荷物を詰めました。"
  },
  "put-off-a-decision": {
    "src": "images/vocabulary/new/put-off-a-decision.svg",
    "alt": "「put off a decision」を表すシーン。二つの道の前で、どちらにするか考えている人。",
    "caption": "「put off a decision」＝決定を先延ばしにする。彼らはまた決定を先延ばしにした。"
  },
  "be-exhausted": {
    "src": "images/vocabulary/new/be-exhausted.svg",
    "alt": "「be exhausted」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be exhausted」＝へとへとだ。彼女は仕事の後へとへとでした。"
  },
  "email-someone-back": {
    "src": "images/vocabulary/new/email-someone-back.svg",
    "alt": "「email someone back」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「email someone back」＝〜にメールで返信する。私はすぐ彼女にメールで返信した。"
  },
  "watch-the-sunset": {
    "src": "images/vocabulary/new/watch-the-sunset.svg",
    "alt": "「watch the sunset」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「watch the sunset」＝夕日を眺める。私たちは丘から夕日を眺めました。"
  },
  "say-hello-to": {
    "src": "images/vocabulary/new/say-hello-to.svg",
    "alt": "「say hello to」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「say hello to」＝よろしく伝える。ご家族によろしく。"
  },
  "at-noon": {
    "src": "images/vocabulary/new/at-noon.svg",
    "alt": "「at noon」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「at noon」＝正午に。私たちは正午に食事をする。"
  },
  "take-out-of-the-oven": {
    "src": "images/vocabulary/new/take-out-of-the-oven.svg",
    "alt": "「take out of the oven」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「take out of the oven」＝オーブンから出す。注意してオーブンから出してください。"
  },
  "collect-points": {
    "src": "images/vocabulary/new/collect-points.svg",
    "alt": "「collect points」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「collect points」＝ポイントをためる。毎回ポイントをためています。"
  },
  "culture-shock": {
    "src": "images/vocabulary/new/culture-shock.svg",
    "alt": "「culture shock」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「culture shock」＝カルチャーショック。彼女は最初カルチャーショックを受けました。"
  },
  "unpack-the-boxes": {
    "src": "images/vocabulary/new/unpack-the-boxes.svg",
    "alt": "「unpack the boxes」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「unpack the boxes」＝箱を開けて荷ほどきする。彼女は素早く箱を開けて荷ほどきしました。"
  },
  "set-up-a-meeting": {
    "src": "images/vocabulary/new/set-up-a-meeting.svg",
    "alt": "「set up a meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「set up a meeting」＝会議を設定する。火曜の会議を設定した。"
  },
  "run-out-of-energy": {
    "src": "images/vocabulary/new/run-out-of-energy.svg",
    "alt": "「run out of energy」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「run out of energy」＝エネルギーがなくなる。エネルギーが尽きました。"
  },
  "reach-out-to-someone": {
    "src": "images/vocabulary/new/reach-out-to-someone.svg",
    "alt": "「reach out to someone」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「reach out to someone」＝〜に連絡を取る。遠慮なく私に連絡してください。"
  },
  "watch-the-sunrise": {
    "src": "images/vocabulary/new/watch-the-sunrise.svg",
    "alt": "「watch the sunrise」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「watch the sunrise」＝日の出を眺める。彼らはビーチで日の出を眺めました。"
  },
  "give-my-regards": {
    "src": "images/vocabulary/new/give-my-regards.svg",
    "alt": "「give my regards」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「give my regards」＝よろしくお伝えください。彼女によろしくお伝えください。"
  },
  "around-midnight": {
    "src": "images/vocabulary/new/around-midnight.svg",
    "alt": "「around midnight」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「around midnight」＝真夜中ごろ。彼は真夜中ごろに寝た。"
  },
  "bake-until-golden": {
    "src": "images/vocabulary/new/bake-until-golden.svg",
    "alt": "「bake until golden」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「bake until golden」＝きつね色になるまで焼く。きつね色でパリッとするまで焼いてください。"
  },
  "redeem-points": {
    "src": "images/vocabulary/new/redeem-points.svg",
    "alt": "「redeem points」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「redeem points」＝ポイントを使う。ポイントを景品に使えます。"
  },
  "get-around-the-city": {
    "src": "images/vocabulary/new/get-around-the-city.svg",
    "alt": "「get around the city」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get around the city」＝市内を移動する。市内はバスで簡単に移動できます。"
  },
  "label-the-boxes": {
    "src": "images/vocabulary/new/label-the-boxes.svg",
    "alt": "「label the boxes」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「label the boxes」＝箱にラベルを貼る。引っ越す前に箱にラベルを貼ってください。"
  },
  "fill-in-for-someone": {
    "src": "images/vocabulary/new/fill-in-for-someone.svg",
    "alt": "「fill in for someone」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「fill in for someone」＝誰かの代わりを務める。彼女は同僚の代わりを務めた。"
  },
  "lose-your-appetite": {
    "src": "images/vocabulary/new/lose-your-appetite.svg",
    "alt": "「lose your appetite」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「lose your appetite」＝食欲をなくす。彼は食欲をなくしました。"
  },
  "touch-base-with": {
    "src": "images/vocabulary/new/touch-base-with.svg",
    "alt": "「touch base with」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「touch base with」＝〜と連絡を取る。来週連絡を取り合いましょう。"
  },
  "go-for-a-drive": {
    "src": "images/vocabulary/new/go-for-a-drive.svg",
    "alt": "「go for a drive」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go for a drive」＝ドライブに行く。田舎へドライブに行きましょう。"
  },
  "nice-talking-to-you": {
    "src": "images/vocabulary/new/nice-talking-to-you.svg",
    "alt": "「nice talking to you」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「nice talking to you」＝話せてよかった。お話しできてよかったです。"
  },
  "at-the-last-minute": {
    "src": "images/vocabulary/new/at-the-last-minute.svg",
    "alt": "「at the last minute」を表すシーン。ゴールの旗の前で、達成して立っている人。",
    "caption": "「at the last minute」＝土壇場で。彼女は土壇場で準備した。"
  },
  "check-the-oven": {
    "src": "images/vocabulary/new/check-the-oven.svg",
    "alt": "「check the oven」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「check the oven」＝オーブンを確認する。十分ごとにオーブンを確認してください。"
  },
  "membership-card": {
    "src": "images/vocabulary/new/membership-card.svg",
    "alt": "「membership card」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「membership card」＝会員カード。レジで会員カードを見せてください。"
  },
  "take-a-photo-of": {
    "src": "images/vocabulary/new/take-a-photo-of.svg",
    "alt": "「take a photo of」を表すシーン。カメラを構えて写真を撮っている人。",
    "caption": "「take a photo of」＝写真を撮る。私たちの写真を撮ってもらえますか。"
  },
  "carry-the-boxes": {
    "src": "images/vocabulary/new/carry-the-boxes.svg",
    "alt": "「carry the boxes」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「carry the boxes」＝箱を運ぶ。彼は箱を二階に運びました。"
  },
  "take-over-a-task": {
    "src": "images/vocabulary/new/take-over-a-task.svg",
    "alt": "「take over a task」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「take over a task」＝業務を引き継ぐ。彼はその業務を素早く引き継いだ。"
  },
  "have-a-good-appetite": {
    "src": "images/vocabulary/new/have-a-good-appetite.svg",
    "alt": "「have a good appetite」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「have a good appetite」＝食欲がある。その男の子は食欲があります。"
  },
  "in-the-loop": {
    "src": "images/vocabulary/new/in-the-loop.svg",
    "alt": "「in the loop」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in the loop」＝情報を共有されて。情報を共有しておいてください。"
  },
  "play-fetch": {
    "src": "images/vocabulary/new/play-fetch.svg",
    "alt": "「play fetch」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play fetch」＝ボール投げ遊びをする。その犬はボール投げ遊びが大好きです。"
  },
  "have-a-seat": {
    "src": "images/vocabulary/new/have-a-seat.svg",
    "alt": "「have a seat」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「have a seat」＝お掛けください。あちらにお掛けください。"
  },
  "just-in-time": {
    "src": "images/vocabulary/new/just-in-time.svg",
    "alt": "「just in time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「just in time」＝ちょうど間に合って。彼はちょうど間に合ってバスに乗った。"
  },
  "use-oven-mitts": {
    "src": "images/vocabulary/new/use-oven-mitts.svg",
    "alt": "「use oven mitts」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「use oven mitts」＝オーブン用手袋を使う。天板を扱うときはオーブン用手袋を使ってください。"
  },
  "member-discount": {
    "src": "images/vocabulary/new/member-discount.svg",
    "alt": "「member discount」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「member discount」＝会員割引。会員は少し割引があります。"
  },
  "buy-souvenirs": {
    "src": "images/vocabulary/new/buy-souvenirs.svg",
    "alt": "「buy souvenirs」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「buy souvenirs」＝お土産を買う。私たちは友人たちにお土産を買いました。"
  },
  "load-the-truck": {
    "src": "images/vocabulary/new/load-the-truck.svg",
    "alt": "「load the truck」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「load the truck」＝トラックに積む。彼らはトラックに丁寧に積みました。"
  },
  "hand-over-a-task": {
    "src": "images/vocabulary/new/hand-over-a-task.svg",
    "alt": "「hand over a task」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「hand over a task」＝業務を引き渡す。彼女は今日その業務を引き渡した。"
  },
  "eat-well": {
    "src": "images/vocabulary/new/eat-well.svg",
    "alt": "「eat well」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat well」＝よく食べる。よく食べてよく眠ってください。"
  },
  "out-of-office": {
    "src": "images/vocabulary/new/out-of-office.svg",
    "alt": "「out of office」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「out of office」＝不在中。月曜まで不在です。"
  },
  "go-to-the-beach": {
    "src": "images/vocabulary/new/go-to-the-beach.svg",
    "alt": "「go to the beach」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to the beach」＝ビーチに行く。私たちは毎年夏にビーチに行きます。"
  },
  "help-yourself": {
    "src": "images/vocabulary/new/help-yourself.svg",
    "alt": "「help yourself」を表すシーン。箱を運ぶ人に手を貸している場面。",
    "caption": "「help yourself」＝ご自由にどうぞ。ケーキをご自由にどうぞ。"
  },
  "in-time-for-breakfast": {
    "src": "images/vocabulary/new/in-time-for-breakfast.svg",
    "alt": "「in time for breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「in time for breakfast」＝朝食に間に合って。彼女は朝食に間に合うように起きた。"
  },
  "on-the-stove": {
    "src": "images/vocabulary/new/on-the-stove.svg",
    "alt": "「on the stove」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on the stove」＝コンロの上で。スープはコンロの上にあります。"
  },
  "apply-for-a-card": {
    "src": "images/vocabulary/new/apply-for-a-card.svg",
    "alt": "「apply for a card」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「apply for a card」＝カードを申し込む。オンラインでカードを申し込めます。"
  },
  "check-the-timetable": {
    "src": "images/vocabulary/new/check-the-timetable.svg",
    "alt": "「check the timetable」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「check the timetable」＝時刻表を確認する。出かける前に時刻表を確認してください。"
  },
  "unload-the-truck": {
    "src": "images/vocabulary/new/unload-the-truck.svg",
    "alt": "「unload the truck」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「unload the truck」＝トラックから降ろす。私たちは一緒にトラックから荷物を降ろしました。"
  },
  "carry-out-a-plan": {
    "src": "images/vocabulary/new/carry-out-a-plan.svg",
    "alt": "「carry out a plan」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「carry out a plan」＝計画を実行する。私たちは計画をうまく実行した。"
  },
  "drink-water": {
    "src": "images/vocabulary/new/drink-water.svg",
    "alt": "「drink water」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「drink water」＝水を飲む。走る前に水を飲んでください。"
  },
  "auto-reply-message": {
    "src": "images/vocabulary/new/auto-reply-message.svg",
    "alt": "「auto-reply message」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「auto-reply message」＝自動返信メッセージ。自動返信メッセージを設定した。"
  },
  "build-a-sandcastle": {
    "src": "images/vocabulary/new/build-a-sandcastle.svg",
    "alt": "「build a sandcastle」を表すシーン。工具を使って修理している人。",
    "caption": "「build a sandcastle」＝砂の城を作る。子どもたちは砂の城を作りました。"
  },
  "after-you": {
    "src": "images/vocabulary/new/after-you.svg",
    "alt": "「after you」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「after you」＝お先にどうぞ。お先にどうぞ、進んでください。"
  },
  "ahead-of-schedule": {
    "src": "images/vocabulary/new/ahead-of-schedule.svg",
    "alt": "「ahead of schedule」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「ahead of schedule」＝予定より早く。彼は予定より早く仕事を終えた。"
  },
  "over-an-open-flame": {
    "src": "images/vocabulary/new/over-an-open-flame.svg",
    "alt": "「over an open flame」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「over an open flame」＝直火で。直火でピーマンを焼いてください。"
  },
  "cashback-offer": {
    "src": "images/vocabulary/new/cashback-offer.svg",
    "alt": "「cashback offer」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「cashback offer」＝キャッシュバック特典。今週はキャッシュバック特典があります。"
  },
  "lost-in-translation": {
    "src": "images/vocabulary/new/lost-in-translation.svg",
    "alt": "「lost in translation」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「lost in translation」＝言葉が通じない。私たちの依頼は言葉が通じませんでした。"
  },
  "hire-a-moving-company": {
    "src": "images/vocabulary/new/hire-a-moving-company.svg",
    "alt": "「hire a moving company」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「hire a moving company」＝引っ越し業者を頼む。私たちは引っ越し業者を頼みました。"
  },
  "draw-up-a-plan": {
    "src": "images/vocabulary/new/draw-up-a-plan.svg",
    "alt": "「draw up a plan」を表すシーン。イーゼルと筆を使って絵を描いている人。",
    "caption": "「draw up a plan」＝計画を立てる。彼らは新しい計画を立てた。"
  },
  "feel-thirsty": {
    "src": "images/vocabulary/new/feel-thirsty.svg",
    "alt": "「feel thirsty」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel thirsty」＝のどが渇く。買い物の後はのどが渇きます。"
  },
  "forward-it-to-me": {
    "src": "images/vocabulary/new/forward-it-to-me.svg",
    "alt": "「forward it to me」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「forward it to me」＝私に転送して。私に転送してくれる?"
  },
  "swim-in-the-sea": {
    "src": "images/vocabulary/new/swim-in-the-sea.svg",
    "alt": "「swim in the sea」を表すシーン。波の中を泳いでいる人。",
    "caption": "「swim in the sea」＝海で泳ぐ。私たちは一日中海で泳ぎました。"
  },
  "come-on": {
    "src": "images/vocabulary/new/come-on.svg",
    "alt": "「come on」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「come on」＝さあ、がんばれ。さあ、もう少しだ。"
  },
  "behind-schedule": {
    "src": "images/vocabulary/new/behind-schedule.svg",
    "alt": "「behind schedule」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「behind schedule」＝予定より遅れて。その電車は予定より遅れていた。"
  },
  "a-hot-oven": {
    "src": "images/vocabulary/new/a-hot-oven.svg",
    "alt": "「a hot oven」を表すシーン。太陽の下で汗をかき、水を欲しがっている人。",
    "caption": "「a hot oven」＝高温のオーブン。パンを高温のオーブンに入れてください。"
  },
  "gift-voucher": {
    "src": "images/vocabulary/new/gift-voucher.svg",
    "alt": "「gift voucher」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「gift voucher」＝商品券。彼女は私に商品券をくれました。"
  },
  "off-season": {
    "src": "images/vocabulary/new/off-season.svg",
    "alt": "「off season」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「off season」＝オフシーズン。ホテルはオフシーズンのほうが安いです。"
  },
  "lend-a-hand": {
    "src": "images/vocabulary/new/lend-a-hand.svg",
    "alt": "「lend a hand」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「lend a hand」＝手を貸す。手を貸してくれますか。"
  },
  "carry-on-working": {
    "src": "images/vocabulary/new/carry-on-working.svg",
    "alt": "「carry on working」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「carry on working」＝働き続ける。静かに働き続けてください。"
  },
  "feel-hungry": {
    "src": "images/vocabulary/new/feel-hungry.svg",
    "alt": "「feel hungry」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「feel hungry」＝お腹がすく。もうお腹がすきました。"
  },
  "cc-and-bcc": {
    "src": "images/vocabulary/new/cc-and-bcc.svg",
    "alt": "「cc and bcc」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「cc and bcc」＝CCとBCC。CCとBCCの使い方を覚えよう。"
  },
  "have-a-swim": {
    "src": "images/vocabulary/new/have-a-swim.svg",
    "alt": "「have a swim」を表すシーン。波の中を泳いでいる人。",
    "caption": "「have a swim」＝ひと泳ぎする。昼食前にひと泳ぎしましょう。"
  },
  "lets-go": {
    "src": "images/vocabulary/new/lets-go.svg",
    "alt": "「let's go」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「let's go」＝行こう。今公園に行こう。"
  },
  "make-time-for-breakfast": {
    "src": "images/vocabulary/new/make-time-for-breakfast.svg",
    "alt": "「make time for breakfast」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「make time for breakfast」＝朝食の時間を作る。私は毎日朝食の時間を作る。"
  },
  "put-in-the-fridge": {
    "src": "images/vocabulary/new/put-in-the-fridge.svg",
    "alt": "「put in the fridge」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「put in the fridge」＝冷蔵庫に入れる。牛乳を冷蔵庫に入れてください。"
  },
  "shopping-budget": {
    "src": "images/vocabulary/new/shopping-budget.svg",
    "alt": "「shopping budget」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「shopping budget」＝買い物予算。買い物予算を守ってください。"
  },
  "peak-season": {
    "src": "images/vocabulary/new/peak-season.svg",
    "alt": "「peak season」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「peak season」＝繁忙期。繁忙期は料金が上がります。"
  },
  "give-someone-a-hand": {
    "src": "images/vocabulary/new/give-someone-a-hand.svg",
    "alt": "「give someone a hand」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「give someone a hand」＝誰かに手を貸す。手を貸しましょう。"
  },
  "look-into-a-problem": {
    "src": "images/vocabulary/new/look-into-a-problem.svg",
    "alt": "「look into a problem」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look into a problem」＝問題を調査する。私たちは一緒にその問題を調査した。"
  },
  "be-full": {
    "src": "images/vocabulary/new/be-full.svg",
    "alt": "「be full」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be full」＝満腹だ。もうお腹いっぱいです、ありがとう。"
  },
  "a-long-email": {
    "src": "images/vocabulary/new/a-long-email.svg",
    "alt": "「a long email」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「a long email」＝長いメール。彼は私に長いメールを送った。"
  },
  "catch-a-fish": {
    "src": "images/vocabulary/new/catch-a-fish.svg",
    "alt": "「catch a fish」を表すシーン。犬や猫、鳥や魚などの動物が集まる場面。",
    "caption": "「catch a fish」＝魚を釣る。彼は昨日大きな魚を釣りました。"
  },
  "bless-you": {
    "src": "images/vocabulary/new/bless-you.svg",
    "alt": "「bless you」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「bless you」＝くしゃみに言うお大事に。お大事に、大きなくしゃみだったね。"
  },
  "have-time-to-spare": {
    "src": "images/vocabulary/new/have-time-to-spare.svg",
    "alt": "「have time to spare」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「have time to spare」＝余裕がある。私たちは今朝余裕があった。"
  },
  "keep-in-the-fridge": {
    "src": "images/vocabulary/new/keep-in-the-fridge.svg",
    "alt": "「keep in the fridge」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「keep in the fridge」＝冷蔵庫で保存する。サラダを冷蔵庫で保存してください。"
  },
  "price-check": {
    "src": "images/vocabulary/new/price-check.svg",
    "alt": "「price check」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「price check」＝価格確認。価格確認をしていただけますか。"
  },
  "full-board": {
    "src": "images/vocabulary/new/full-board.svg",
    "alt": "「full board」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「full board」＝3食付き。料金には3食が含まれています。"
  },
  "help-out-at-home": {
    "src": "images/vocabulary/new/help-out-at-home.svg",
    "alt": "「help out at home」を表すシーン。箱を運ぶ人に手を貸している場面。",
    "caption": "「help out at home」＝家で手伝う。彼は家でよく手伝います。"
  },
  "point-out-a-mistake": {
    "src": "images/vocabulary/new/point-out-a-mistake.svg",
    "alt": "「point out a mistake」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「point out a mistake」＝間違いを指摘する。彼は小さな間違いを指摘した。"
  },
  "keep-a-diet": {
    "src": "images/vocabulary/new/keep-a-diet.svg",
    "alt": "「keep a diet」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「keep a diet」＝食事制限を続ける。彼女は厳しい食事制限を続けています。"
  },
  "reply-within-a-day": {
    "src": "images/vocabulary/new/reply-within-a-day.svg",
    "alt": "「reply within a day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「reply within a day」＝1日以内に返信する。1日以内に返信してください。"
  },
  "put-up-a-tent": {
    "src": "images/vocabulary/new/put-up-a-tent.svg",
    "alt": "「put up a tent」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put up a tent」＝テントを張る。私たちは川の近くにテントを張りました。"
  },
  "save-time": {
    "src": "images/vocabulary/new/save-time.svg",
    "alt": "「save time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「save time」＝時間を節約する。電車に乗ると時間が節約できる。"
  },
  "store-in-a-cool-place": {
    "src": "images/vocabulary/new/store-in-a-cool-place.svg",
    "alt": "「store in a cool place」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「store in a cool place」＝涼しい場所で保存する。じゃがいもを涼しい場所で保存してください。"
  },
  "wrong-price": {
    "src": "images/vocabulary/new/wrong-price.svg",
    "alt": "「wrong price」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「wrong price」＝間違った値段。ラベルに間違った値段が出ていました。"
  },
  "check-the-weather-forecast": {
    "src": "images/vocabulary/new/check-the-weather-forecast.svg",
    "alt": "「check the weather forecast」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「check the weather forecast」＝天気予報を確認する。まず天気予報を確認しましょう。"
  },
  "do-your-share": {
    "src": "images/vocabulary/new/do-your-share.svg",
    "alt": "「do your share」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「do your share」＝自分の分をやる。誰もが自分の分をやるべきです。"
  },
  "sort-things-out": {
    "src": "images/vocabulary/new/sort-things-out.svg",
    "alt": "「sort things out」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「sort things out」＝物事を解決する。私たちは今朝物事を解決した。"
  },
  "go-on-a-diet": {
    "src": "images/vocabulary/new/go-on-a-diet.svg",
    "alt": "「go on a diet」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go on a diet」＝ダイエットをする。ダイエットをしています。"
  },
  "schedule-a-call": {
    "src": "images/vocabulary/new/schedule-a-call.svg",
    "alt": "「schedule a call」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「schedule a call」＝通話を予定する。明日通話を予定できますか。"
  },
  "light-a-fire": {
    "src": "images/vocabulary/new/light-a-fire.svg",
    "alt": "「light a fire」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「light a fire」＝火をおこす。彼は暖を取るために火をおこしました。"
  },
  "waste-time": {
    "src": "images/vocabulary/new/waste-time.svg",
    "alt": "「waste time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「waste time」＝時間を無駄にする。朝に時間を無駄にしないで。"
  },
  "put-in-the-freezer": {
    "src": "images/vocabulary/new/put-in-the-freezer.svg",
    "alt": "「put in the freezer」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「put in the freezer」＝冷凍庫に入れる。肉を冷凍庫に入れてください。"
  },
  "charge-too-much": {
    "src": "images/vocabulary/new/charge-too-much.svg",
    "alt": "「charge too much」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「charge too much」＝取りすぎる。彼らは私に取りすぎました。"
  },
  "pack-your-bags": {
    "src": "images/vocabulary/new/pack-your-bags.svg",
    "alt": "「pack your bags」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「pack your bags」＝荷造りする。今夜は荷造りをしなければなりません。"
  },
  "take-turns": {
    "src": "images/vocabulary/new/take-turns.svg",
    "alt": "「take turns」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「take turns」＝交代でする。私たちは交代で皿を洗います。"
  },
  "figure-things-out": {
    "src": "images/vocabulary/new/figure-things-out.svg",
    "alt": "「figure things out」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「figure things out」＝理解する。私たちは最終的に物事を理解した。"
  },
  "drink-too-much": {
    "src": "images/vocabulary/new/drink-too-much.svg",
    "alt": "「drink too much」を表すシーン。カップとボトルを手に、飲み物を楽しんでいる人。",
    "caption": "「drink too much」＝飲みすぎる。彼は昨夜飲みすぎました。"
  },
  "move-the-meeting": {
    "src": "images/vocabulary/new/move-the-meeting.svg",
    "alt": "「move the meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「move the meeting」＝会議をずらす。会議を金曜にずらせますか。"
  },
  "go-on-a-hike": {
    "src": "images/vocabulary/new/go-on-a-hike.svg",
    "alt": "「go on a hike」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go on a hike」＝ハイキングに行く。私たちは丘へハイキングに行きました。"
  },
  "spend-time": {
    "src": "images/vocabulary/new/spend-time.svg",
    "alt": "「spend time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「spend time」＝時間を過ごす。私は毎晩読書をして時間を過ごす。"
  },
  "wrap-in-foil": {
    "src": "images/vocabulary/new/wrap-in-foil.svg",
    "alt": "「wrap in foil」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「wrap in foil」＝ホイルで包む。魚をホイルで包んでください。"
  },
  "charged-twice": {
    "src": "images/vocabulary/new/charged-twice.svg",
    "alt": "「charged twice」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「charged twice」＝二重請求された。二重に請求されたと思います。"
  },
  "unpack-your-suitcase": {
    "src": "images/vocabulary/new/unpack-your-suitcase.svg",
    "alt": "「unpack your suitcase」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「unpack your suitcase」＝スーツケースをほどく。彼女はすぐにスーツケースをほどきました。"
  },
  "take-responsibility-for": {
    "src": "images/vocabulary/new/take-responsibility-for.svg",
    "alt": "「take responsibility for」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「take responsibility for」＝に責任を持つ。彼女は台所に責任を持ちます。"
  },
  "work-things-out": {
    "src": "images/vocabulary/new/work-things-out.svg",
    "alt": "「work things out」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work things out」＝解決する。彼らは静かに物事を解決した。"
  },
  "have-a-hangover": {
    "src": "images/vocabulary/new/have-a-hangover.svg",
    "alt": "「have a hangover」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「have a hangover」＝二日酔いだ。今日は二日酔いです。"
  },
  "change-the-time": {
    "src": "images/vocabulary/new/change-the-time.svg",
    "alt": "「change the time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「change the time」＝時間を変更する。時間を7時に変更した。"
  },
  "climb-a-mountain": {
    "src": "images/vocabulary/new/climb-a-mountain.svg",
    "alt": "「climb a mountain」を表すシーン。山と川、木が広がる自然の風景。",
    "caption": "「climb a mountain」＝山に登る。彼らは去年の夏に山に登りました。"
  },
  "kill-time": {
    "src": "images/vocabulary/new/kill-time.svg",
    "alt": "「kill time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「kill time」＝時間をつぶす。彼は駅で時間をつぶした。"
  },
  "keep-it-sealed": {
    "src": "images/vocabulary/new/keep-it-sealed.svg",
    "alt": "「keep it sealed」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「keep it sealed」＝密封しておく。開封後は密封しておいてください。"
  },
  "correct-the-mistake": {
    "src": "images/vocabulary/new/correct-the-mistake.svg",
    "alt": "「correct the mistake」を表すシーン。工具を使って修理している人。",
    "caption": "「correct the mistake」＝間違いを直す。間違いを直していただけますか。"
  },
  "miss-home": {
    "src": "images/vocabulary/new/miss-home.svg",
    "alt": "「miss home」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「miss home」＝家が恋しい。2週間後に家が恋しくなりました。"
  },
  "make-a-schedule": {
    "src": "images/vocabulary/new/make-a-schedule.svg",
    "alt": "「make a schedule」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「make a schedule」＝予定表を作る。掃除の予定表を作りましょう。"
  },
  "get-the-hang-of-it": {
    "src": "images/vocabulary/new/get-the-hang-of-it.svg",
    "alt": "「get the hang of it」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「get the hang of it」＝こつをつかむ。すぐにこつをつかめるよ。"
  },
  "cut-out-sugar": {
    "src": "images/vocabulary/new/cut-out-sugar.svg",
    "alt": "「cut out sugar」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「cut out sugar」＝砂糖を断つ。彼女は砂糖を完全に断ちました。"
  },
  "cancel-the-plan": {
    "src": "images/vocabulary/new/cancel-the-plan.svg",
    "alt": "「cancel the plan」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「cancel the plan」＝予定を中止する。雨のため予定を中止した。"
  },
  "reach-the-top": {
    "src": "images/vocabulary/new/reach-the-top.svg",
    "alt": "「reach the top」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「reach the top」＝頂上に着く。私たちは正午前に頂上に着きました。"
  },
  "hurry-through-breakfast": {
    "src": "images/vocabulary/new/hurry-through-breakfast.svg",
    "alt": "「hurry through breakfast」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「hurry through breakfast」＝朝食を急いで済ませる。彼女は今日は朝食を急いで済ませた。"
  },
  "use-by-tomorrow": {
    "src": "images/vocabulary/new/use-by-tomorrow.svg",
    "alt": "「use by tomorrow」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「use by tomorrow」＝明日までに使う。一番おいしいうちに明日までに使ってください。"
  },
  "pay-the-difference": {
    "src": "images/vocabulary/new/pay-the-difference.svg",
    "alt": "「pay the difference」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay the difference」＝差額を払う。差額を払います。"
  },
  "take-a-rest": {
    "src": "images/vocabulary/new/take-a-rest.svg",
    "alt": "「take a rest」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「take a rest」＝休憩する。噴水のそばで休憩しましょう。"
  },
  "stick-to-the-plan": {
    "src": "images/vocabulary/new/stick-to-the-plan.svg",
    "alt": "「stick to the plan」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「stick to the plan」＝計画を守る。私たちは計画を守るべきです。"
  },
  "be-worth-the-effort": {
    "src": "images/vocabulary/new/be-worth-the-effort.svg",
    "alt": "「be worth the effort」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be worth the effort」＝努力する価値がある。その研修は努力する価値がある。"
  },
  "lose-your-voice": {
    "src": "images/vocabulary/new/lose-your-voice.svg",
    "alt": "「lose your voice」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「lose your voice」＝声が出なくなる。昨日声が出なくなりました。"
  },
  "postpone-the-meeting": {
    "src": "images/vocabulary/new/postpone-the-meeting.svg",
    "alt": "「postpone the meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「postpone the meeting」＝会議を延期する。彼らは会議を6月まで延期した。"
  },
  "scenic-route": {
    "src": "images/vocabulary/new/scenic-route.svg",
    "alt": "「scenic route」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「scenic route」＝景色の良い道。私たちは景色の良い道で帰りました。"
  },
  "eat-on-the-go": {
    "src": "images/vocabulary/new/eat-on-the-go.svg",
    "alt": "「eat on the go」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat on the go」＝移動しながら食べる。彼はよく移動しながら食べる。"
  },
  "past-its-expiry-date": {
    "src": "images/vocabulary/new/past-its-expiry-date.svg",
    "alt": "「past its expiry date」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「past its expiry date」＝賞味期限切れ。このヨーグルトは賞味期限切れです。"
  },
  "get-my-money-back": {
    "src": "images/vocabulary/new/get-my-money-back.svg",
    "alt": "「get my money back」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「get my money back」＝お金を取り戻す。お金を取り戻したいです。"
  },
  "ask-for-help": {
    "src": "images/vocabulary/new/ask-for-help.svg",
    "alt": "「ask for help」を表すシーン。箱を運ぶ人に手を貸している場面。",
    "caption": "「ask for help」＝助けを求める。遠慮なく助けを求めてください。"
  },
  "a-to-do-list": {
    "src": "images/vocabulary/new/a-to-do-list.svg",
    "alt": "「a to-do list」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a to-do list」＝やることリスト。私は今日やることリストを作りました。"
  },
  "take-the-lead": {
    "src": "images/vocabulary/new/take-the-lead.svg",
    "alt": "「take the lead」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「take the lead」＝先頭に立つ。彼女はこれで先頭に立った。"
  },
  "have-a-cold-sore": {
    "src": "images/vocabulary/new/have-a-cold-sore.svg",
    "alt": "「have a cold sore」を表すシーン。雪の中で腕をさすり、震えている人。",
    "caption": "「have a cold sore」＝口唇ヘルペスができる。彼女は唇にヘルペスができています。"
  },
  "fix-a-date": {
    "src": "images/vocabulary/new/fix-a-date.svg",
    "alt": "「fix a date」を表すシーン。工具を使って修理している人。",
    "caption": "「fix a date」＝日付を決める。パーティーの日付を決めよう。"
  },
  "fresh-air": {
    "src": "images/vocabulary/new/fresh-air.svg",
    "alt": "「fresh air」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「fresh air」＝新鮮な空気。山の新鮮な空気が大好きです。"
  },
  "grab-a-bite-to-eat": {
    "src": "images/vocabulary/new/grab-a-bite-to-eat.svg",
    "alt": "「grab a bite to eat」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「grab a bite to eat」＝軽く食べる。軽く何か食べよう。"
  },
  "throw-away-the-leftovers": {
    "src": "images/vocabulary/new/throw-away-the-leftovers.svg",
    "alt": "「throw away the leftovers」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「throw away the leftovers」＝残り物を捨てる。残り物を捨てないでください。"
  },
  "full-refund": {
    "src": "images/vocabulary/new/full-refund.svg",
    "alt": "「full refund」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「full refund」＝全額返金。彼らは全額返金してくれました。"
  },
  "get-in": {
    "src": "images/vocabulary/new/get-in.svg",
    "alt": "「get in」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get in」＝到着する。電車は1時間遅れて到着しました。"
  },
  "finish-the-task": {
    "src": "images/vocabulary/new/finish-the-task.svg",
    "alt": "「finish the task」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「finish the task」＝仕事を終える。彼は素早く仕事を終えました。"
  },
  "on-the-same-team": {
    "src": "images/vocabulary/new/on-the-same-team.svg",
    "alt": "「on the same team」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on the same team」＝同じチームである。私たちは同じチームだ。"
  },
  "feel-itchy": {
    "src": "images/vocabulary/new/feel-itchy.svg",
    "alt": "「feel itchy」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel itchy」＝かゆい。肌がかゆいです。"
  },
  "agree-on-a-time": {
    "src": "images/vocabulary/new/agree-on-a-time.svg",
    "alt": "「agree on a time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「agree on a time」＝時間について合意する。ランチの時間で合意した。"
  },
  "read-a-magazine": {
    "src": "images/vocabulary/new/read-a-magazine.svg",
    "alt": "「read a magazine」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「read a magazine」＝雑誌を読む。彼女は電車で雑誌を読みました。"
  },
  "have-a-bite": {
    "src": "images/vocabulary/new/have-a-bite.svg",
    "alt": "「have a bite」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「have a bite」＝軽く食べる。私は仕事の前に軽く食べた。"
  },
  "store-in-an-airtight-container": {
    "src": "images/vocabulary/new/store-in-an-airtight-container.svg",
    "alt": "「store in an airtight container」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「store in an airtight container」＝密閉容器で保存する。クッキーを密閉容器で保存してください。"
  },
  "partial-refund": {
    "src": "images/vocabulary/new/partial-refund.svg",
    "alt": "「partial refund」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「partial refund」＝一部返金。一部返金しか受けられませんでした。"
  },
  "get-out-of-the-car": {
    "src": "images/vocabulary/new/get-out-of-the-car.svg",
    "alt": "「get out of the car」を表すシーン。車に乗って運転している人。",
    "caption": "「get out of the car」＝車から降りる。彼女は素早く車から降りました。"
  },
  "get-the-job-done": {
    "src": "images/vocabulary/new/get-the-job-done.svg",
    "alt": "「get the job done」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「get the job done」＝仕事をやり遂げる。今日その仕事をやり遂げましょう。"
  },
  "in-the-middle-of-a-project": {
    "src": "images/vocabulary/new/in-the-middle-of-a-project.svg",
    "alt": "「in the middle of a project」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in the middle of a project」＝プロジェクトの途中で。私たちはプロジェクトの途中だ。"
  },
  "have-a-rash": {
    "src": "images/vocabulary/new/have-a-rash.svg",
    "alt": "「have a rash」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「have a rash」＝発疹がある。赤ちゃんに発疹があります。"
  },
  "be-running-late": {
    "src": "images/vocabulary/new/be-running-late.svg",
    "alt": "「be running late」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be running late」＝遅れている。ごめん、今日は遅れている。"
  },
  "watch-a-documentary": {
    "src": "images/vocabulary/new/watch-a-documentary.svg",
    "alt": "「watch a documentary」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「watch a documentary」＝ドキュメンタリーを観る。私たちはクジラのドキュメンタリーを観ました。"
  },
  "order-in": {
    "src": "images/vocabulary/new/order-in.svg",
    "alt": "「order in」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「order in」＝出前を取る。今夜は出前を取ろう。"
  },
  "a-shopping-list": {
    "src": "images/vocabulary/new/a-shopping-list.svg",
    "alt": "「a shopping list」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「a shopping list」＝買い物リスト。私は買い物リストを作りました。"
  },
  "no-refunds": {
    "src": "images/vocabulary/new/no-refunds.svg",
    "alt": "「no refunds」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「no refunds」＝返金不可。看板に返金不可と書いてあります。"
  },
  "get-away-from-the-city": {
    "src": "images/vocabulary/new/get-away-from-the-city.svg",
    "alt": "「get away from the city」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get away from the city」＝都会から離れる。私たちは都会から離れたいです。"
  },
  "work-around-the-house": {
    "src": "images/vocabulary/new/work-around-the-house.svg",
    "alt": "「work around the house」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work around the house」＝家の仕事をする。彼は日曜に家の仕事をします。"
  },
  "on-schedule": {
    "src": "images/vocabulary/new/on-schedule.svg",
    "alt": "「on schedule」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on schedule」＝予定通りに。作業は予定通りに進んでいる。"
  },
  "be-allergic-to": {
    "src": "images/vocabulary/new/be-allergic-to.svg",
    "alt": "「be allergic to」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be allergic to」＝〜にアレルギーがある。ピーナッツにアレルギーがあります。"
  },
  "in-time-for": {
    "src": "images/vocabulary/new/in-time-for.svg",
    "alt": "「in time for」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「in time for」＝〜に間に合って。夕食に間に合って着いた。"
  },
  "play-outside": {
    "src": "images/vocabulary/new/play-outside.svg",
    "alt": "「play outside」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「play outside」＝外で遊ぶ。子どもたちは放課後に外で遊びます。"
  },
  "eat-leftovers": {
    "src": "images/vocabulary/new/eat-leftovers.svg",
    "alt": "「eat leftovers」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat leftovers」＝残り物を食べる。彼は昼食に残り物を食べた。"
  },
  "buy-some-groceries": {
    "src": "images/vocabulary/new/buy-some-groceries.svg",
    "alt": "「buy some groceries」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「buy some groceries」＝食料品を買う。私は食料品を買う必要があります。"
  },
  "final-sale": {
    "src": "images/vocabulary/new/final-sale.svg",
    "alt": "「final sale」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「final sale」＝返品不可の最終販売。これらの商品は返品不可です。"
  },
  "get-around-by-bike": {
    "src": "images/vocabulary/new/get-around-by-bike.svg",
    "alt": "「get around by bike」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get around by bike」＝自転車で移動する。私たちは一週間ずっと自転車で移動しました。"
  },
  "fix-things-around-the-house": {
    "src": "images/vocabulary/new/fix-things-around-the-house.svg",
    "alt": "「fix things around the house」を表すシーン。工具を使って修理している人。",
    "caption": "「fix things around the house」＝家のあちこちを直す。父は家のあちこちを直します。"
  },
  "in-time": {
    "src": "images/vocabulary/new/in-time.svg",
    "alt": "「in time」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「in time」＝間に合って。私たちはちょうど間に合って着いた。"
  },
  "have-an-allergy": {
    "src": "images/vocabulary/new/have-an-allergy.svg",
    "alt": "「have an allergy」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「have an allergy」＝アレルギーがある。彼は花粉のアレルギーがあります。"
  },
  "a-bit-late": {
    "src": "images/vocabulary/new/a-bit-late.svg",
    "alt": "「a bit late」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a bit late」＝少し遅れて。今夜は少し遅れます。"
  },
  "join-an-art-class": {
    "src": "images/vocabulary/new/join-an-art-class.svg",
    "alt": "「join an art class」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「join an art class」＝美術教室に参加する。彼女はこの春美術教室に参加しました。"
  },
  "heat-up-dinner": {
    "src": "images/vocabulary/new/heat-up-dinner.svg",
    "alt": "「heat up dinner」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「heat up dinner」＝夕食を温める。彼女は手早く夕食を温めた。"
  },
  "at-the-supermarket": {
    "src": "images/vocabulary/new/at-the-supermarket.svg",
    "alt": "「at the supermarket」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「at the supermarket」＝スーパーで。私たちは昨日スーパーで会いました。"
  },
  "exchange-only": {
    "src": "images/vocabulary/new/exchange-only.svg",
    "alt": "「exchange only」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「exchange only」＝交換のみ。セール品は交換のみです。"
  },
  "head-back-to-the-hotel": {
    "src": "images/vocabulary/new/head-back-to-the-hotel.svg",
    "alt": "「head back to the hotel」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「head back to the hotel」＝ホテルへ戻る。今からホテルへ戻りましょう。"
  },
  "a-handy-person": {
    "src": "images/vocabulary/new/a-handy-person.svg",
    "alt": "「a handy person」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a handy person」＝器用な人。私のおじは器用な人です。"
  },
  "right-away": {
    "src": "images/vocabulary/new/right-away.svg",
    "alt": "「right away」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「right away」＝すぐに。すぐにやります。"
  },
  "sneeze-a-lot": {
    "src": "images/vocabulary/new/sneeze-a-lot.svg",
    "alt": "「sneeze a lot」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「sneeze a lot」＝くしゃみがよく出る。春はくしゃみがよく出ます。"
  },
  "wait-for-someone": {
    "src": "images/vocabulary/new/wait-for-someone.svg",
    "alt": "「wait for someone」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「wait for someone」＝〜を待つ。1時間あなたを待った。"
  },
  "take-an-art-class": {
    "src": "images/vocabulary/new/take-an-art-class.svg",
    "alt": "「take an art class」を表すシーン。机と本を前に、学校で勉強している人。",
    "caption": "「take an art class」＝美術の授業を取る。彼は土曜日に美術の授業を取っています。"
  },
  "warm-up-the-soup": {
    "src": "images/vocabulary/new/warm-up-the-soup.svg",
    "alt": "「warm up the soup」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「warm up the soup」＝スープを温める。彼は昼食用にスープを温めた。"
  },
  "a-grocery-store": {
    "src": "images/vocabulary/new/a-grocery-store.svg",
    "alt": "「a grocery store」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「a grocery store」＝食料品店。近くに食料品店があります。"
  },
  "within-seven-days": {
    "src": "images/vocabulary/new/within-seven-days.svg",
    "alt": "「within seven days」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「within seven days」＝7日以内に。返品は7日以内に受け付けます。"
  },
  "head-for-home": {
    "src": "images/vocabulary/new/head-for-home.svg",
    "alt": "「head for home」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「head for home」＝家に向かう。みんな夕暮れに家に向かいました。"
  },
  "good-with-tools": {
    "src": "images/vocabulary/new/good-with-tools.svg",
    "alt": "「good with tools」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「good with tools」＝道具の扱いが上手な。彼女は道具の扱いが上手です。"
  },
  "as-soon-as-possible": {
    "src": "images/vocabulary/new/as-soon-as-possible.svg",
    "alt": "「as soon as possible」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「as soon as possible」＝できるだけ早く。できるだけ早く返信してください。"
  },
  "comb-your-hair": {
    "src": "images/vocabulary/new/comb-your-hair.svg",
    "alt": "「comb your hair」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「comb your hair」＝髪をとかす。彼は素早く髪をとかしました。"
  },
  "show-up-on-time": {
    "src": "images/vocabulary/new/show-up-on-time.svg",
    "alt": "「show up on time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「show up on time」＝時間通りに現れる。彼女はいつも時間通りに現れる。"
  },
  "practise-a-skill": {
    "src": "images/vocabulary/new/practise-a-skill.svg",
    "alt": "「practise a skill」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「practise a skill」＝技能を練習する。上達するには技能を練習しなければなりません。"
  },
  "make-dinner": {
    "src": "images/vocabulary/new/make-dinner.svg",
    "alt": "「make dinner」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「make dinner」＝夕食を作る。彼女は毎晩夕食を作る。"
  },
  "on-sale": {
    "src": "images/vocabulary/new/on-sale.svg",
    "alt": "「on sale」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on sale」＝特売で。今日はトマトが特売です。"
  },
  "in-original-packaging": {
    "src": "images/vocabulary/new/in-original-packaging.svg",
    "alt": "「in original packaging」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in original packaging」＝元の梱包で。元の梱包で返品してください。"
  },
  "pull-up-outside": {
    "src": "images/vocabulary/new/pull-up-outside.svg",
    "alt": "「pull up outside」を表すシーン。車に乗って運転している人。",
    "caption": "「pull up outside」＝外に停車する。タクシーはホテルの外に停車しました。"
  },
  "put-the-tools-away": {
    "src": "images/vocabulary/new/put-the-tools-away.svg",
    "alt": "「put the tools away」を表すシーン。工具を使って修理している人。",
    "caption": "「put the tools away」＝道具をしまう。仕事の後は道具をしまってください。"
  },
  "by-the-end-of-the-day": {
    "src": "images/vocabulary/new/by-the-end-of-the-day.svg",
    "alt": "「by the end of the day」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「by the end of the day」＝今日中に。今日中に送ってください。"
  },
  "put-on-your-shoes": {
    "src": "images/vocabulary/new/put-on-your-shoes.svg",
    "alt": "「put on your shoes」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「put on your shoes」＝靴を履く。外で靴を履いてください。"
  },
  "put-off-the-trip": {
    "src": "images/vocabulary/new/put-off-the-trip.svg",
    "alt": "「put off the trip」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「put off the trip」＝旅行を延期する。旅行を春まで延期した。"
  },
  "try-something-new": {
    "src": "images/vocabulary/new/try-something-new.svg",
    "alt": "「try something new」を表すシーン。的に向かって矢を放ち、練習している人。",
    "caption": "「try something new」＝新しいことを試す。新しいことを試したいです。"
  },
  "cook-dinner": {
    "src": "images/vocabulary/new/cook-dinner.svg",
    "alt": "「cook dinner」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「cook dinner」＝夕食を作る。彼は私たちに夕食を作った。"
  },
  "a-good-deal": {
    "src": "images/vocabulary/new/a-good-deal.svg",
    "alt": "「a good deal」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「a good deal」＝お買い得。このチーズはお買い得です。"
  },
  "unused-condition": {
    "src": "images/vocabulary/new/unused-condition.svg",
    "alt": "「unused condition」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「unused condition」＝未使用の状態。未使用の状態でなければなりません。"
  },
  "turn-back": {
    "src": "images/vocabulary/new/turn-back.svg",
    "alt": "「turn back」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「turn back」＝引き返す。天気が悪かったので私たちは引き返しました。"
  },
  "a-set-of-tools": {
    "src": "images/vocabulary/new/a-set-of-tools.svg",
    "alt": "「a set of tools」を表すシーン。工具を使って修理している人。",
    "caption": "「a set of tools」＝道具一式。彼は道具一式を買いました。"
  },
  "all-day-long": {
    "src": "images/vocabulary/new/all-day-long.svg",
    "alt": "「all day long」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「all day long」＝一日中。彼女は一日中勉強した。"
  },
  "take-off-your-shoes": {
    "src": "images/vocabulary/new/take-off-your-shoes.svg",
    "alt": "「take off your shoes」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「take off your shoes」＝靴を脱ぐ。ここで靴を脱いでください。"
  },
  "keep-the-appointment": {
    "src": "images/vocabulary/new/keep-the-appointment.svg",
    "alt": "「keep the appointment」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「keep the appointment」＝約束を守る。明日は約束を守ってください。"
  },
  "learn-from-experience": {
    "src": "images/vocabulary/new/learn-from-experience.svg",
    "alt": "「learn from experience」を表すシーン。本を開き、電球が光って何かを理解した人。",
    "caption": "「learn from experience」＝経験から学ぶ。私たちは経験から学びます。"
  },
  "prepare-a-meal": {
    "src": "images/vocabulary/new/prepare-a-meal.svg",
    "alt": "「prepare a meal」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「prepare a meal」＝食事を用意する。彼女は4人分の食事を用意した。"
  },
  "compare-prices": {
    "src": "images/vocabulary/new/compare-prices.svg",
    "alt": "「compare prices」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「compare prices」＝値段を比べる。私たちは買う前に値段を比べます。"
  },
  "faulty-on-arrival": {
    "src": "images/vocabulary/new/faulty-on-arrival.svg",
    "alt": "「faulty on arrival」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「faulty on arrival」＝到着時に不良。商品は到着時に不良でした。"
  },
  "stop-off-at-the-shop": {
    "src": "images/vocabulary/new/stop-off-at-the-shop.svg",
    "alt": "「stop off at the shop」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「stop off at the shop」＝途中で立ち寄る。私たちは途中で店に立ち寄りました。"
  },
  "a-set-of-keys": {
    "src": "images/vocabulary/new/a-set-of-keys.svg",
    "alt": "「a set of keys」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a set of keys」＝鍵束。彼女は鍵束をなくしました。"
  },
  "by-mistake": {
    "src": "images/vocabulary/new/by-mistake.svg",
    "alt": "「by mistake」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「by mistake」＝誤って。誤って送ってしまった。"
  },
  "blow-your-nose": {
    "src": "images/vocabulary/new/blow-your-nose.svg",
    "alt": "「blow your nose」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「blow your nose」＝鼻をかむ。彼は大きな音で鼻をかみました。"
  },
  "free-up-some-time": {
    "src": "images/vocabulary/new/free-up-some-time.svg",
    "alt": "「free up some time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「free up some time」＝時間を空ける。金曜に少し時間を空けます。"
  },
  "take-up-photography": {
    "src": "images/vocabulary/new/take-up-photography.svg",
    "alt": "「take up photography」を表すシーン。カメラを構えて写真を撮っている人。",
    "caption": "「take up photography」＝写真を始める。彼は昨年写真を始めました。"
  },
  "have-dinner": {
    "src": "images/vocabulary/new/have-dinner.svg",
    "alt": "「have dinner」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「have dinner」＝夕食をとる。私たちは7時に夕食をとる。"
  },
  "check-the-label": {
    "src": "images/vocabulary/new/check-the-label.svg",
    "alt": "「check the label」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「check the label」＝ラベルを確認する。材料は必ずラベルで確認してください。"
  },
  "replace-the-item": {
    "src": "images/vocabulary/new/replace-the-item.svg",
    "alt": "「replace the item」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「replace the item」＝商品を交換する。商品を無料で交換します。"
  },
  "stop-over-in-singapore": {
    "src": "images/vocabulary/new/stop-over-in-singapore.svg",
    "alt": "「stop over in Singapore」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「stop over in Singapore」＝途中降機する。私たちの飛行機はシンガポールで途中降機しました。"
  },
  "the-front-door": {
    "src": "images/vocabulary/new/the-front-door.svg",
    "alt": "「the front door」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「the front door」＝玄関のドア。玄関のドアを閉めてください。"
  },
  "in-front-of-everyone": {
    "src": "images/vocabulary/new/in-front-of-everyone.svg",
    "alt": "「in front of everyone」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in front of everyone」＝みんなの前で。彼女はみんなの前で話した。"
  },
  "go-to-the-toilet": {
    "src": "images/vocabulary/new/go-to-the-toilet.svg",
    "alt": "「go to the toilet」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go to the toilet」＝トイレに行く。彼女はトイレに行きました。"
  },
  "squeeze-in-a-meeting": {
    "src": "images/vocabulary/new/squeeze-in-a-meeting.svg",
    "alt": "「squeeze in a meeting」を表すシーン。テーブルをはさんで二人が会議をしている場面。",
    "caption": "「squeeze in a meeting」＝会議をねじ込む。会議をねじ込めますか。"
  },
  "take-up-painting": {
    "src": "images/vocabulary/new/take-up-painting.svg",
    "alt": "「take up painting」を表すシーン。旗を立て、前へ進む矢印が示されている場面。",
    "caption": "「take up painting」＝絵画を始める。彼女は退職後に絵画を始めました。"
  },
  "finish-dinner": {
    "src": "images/vocabulary/new/finish-dinner.svg",
    "alt": "「finish dinner」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「finish dinner」＝夕食を終える。彼らは夕食をすぐに終えた。"
  },
  "stand-in-line": {
    "src": "images/vocabulary/new/stand-in-line.svg",
    "alt": "「stand in line」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「stand in line」＝列に並ぶ。私たちは十分間列に並びました。"
  },
  "repair-or-replace": {
    "src": "images/vocabulary/new/repair-or-replace.svg",
    "alt": "「repair or replace」を表すシーン。工具を使って修理している人。",
    "caption": "「repair or replace」＝修理か交換。彼らは修理か交換を提案しました。"
  },
  "run-low-on-fuel": {
    "src": "images/vocabulary/new/run-low-on-fuel.svg",
    "alt": "「run low on fuel」を表すシーン。腕を振って勢いよく走っている人。",
    "caption": "「run low on fuel」＝燃料が少なくなる。車の燃料が少なくなっていました。"
  },
  "the-back-door": {
    "src": "images/vocabulary/new/the-back-door.svg",
    "alt": "「the back door」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「the back door」＝裏口のドア。彼は裏口のドアから出ました。"
  },
  "on-behalf-of-the-team": {
    "src": "images/vocabulary/new/on-behalf-of-the-team.svg",
    "alt": "「on behalf of the team」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on behalf of the team」＝チームを代表して。チームを代表して話します。"
  },
  "feel-better-soon": {
    "src": "images/vocabulary/new/feel-better-soon.svg",
    "alt": "「feel better soon」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel better soon」＝すぐに良くなる。すぐに良くなりますよ。"
  },
  "work-around-your-schedule": {
    "src": "images/vocabulary/new/work-around-your-schedule.svg",
    "alt": "「work around your schedule」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「work around your schedule」＝あなたの予定に合わせる。あなたの予定に合わせます。"
  },
  "give-up-a-hobby": {
    "src": "images/vocabulary/new/give-up-a-hobby.svg",
    "alt": "「give up a hobby」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「give up a hobby」＝趣味をやめる。彼は仕事のため趣味をやめました。"
  },
  "do-the-washing-up": {
    "src": "images/vocabulary/new/do-the-washing-up.svg",
    "alt": "「do the washing-up」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「do the washing-up」＝食器洗いをする。彼は昨夜食器洗いをした。"
  },
  "a-dozen-eggs": {
    "src": "images/vocabulary/new/a-dozen-eggs.svg",
    "alt": "「a dozen eggs」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a dozen eggs」＝卵十二個。私は卵を十二個買いました。"
  },
  "take-it-back": {
    "src": "images/vocabulary/new/take-it-back.svg",
    "alt": "「take it back」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「take it back」＝返品する。明日返品します。"
  },
  "put-up-at-a-guesthouse": {
    "src": "images/vocabulary/new/put-up-at-a-guesthouse.svg",
    "alt": "「put up at a guesthouse」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put up at a guesthouse」＝ゲストハウスに泊まる。私たちは小さなゲストハウスに泊まりました。"
  },
  "the-front-yard": {
    "src": "images/vocabulary/new/the-front-yard.svg",
    "alt": "「the front yard」を表すシーン。植木鉢の植物と花、じょうろが並ぶ場面。",
    "caption": "「the front yard」＝前庭。子どもたちは前庭で遊びます。"
  },
  "with-the-help-of": {
    "src": "images/vocabulary/new/with-the-help-of.svg",
    "alt": "「with the help of」を表すシーン。箱を運ぶ人に手を貸している場面。",
    "caption": "「with the help of」＝の助けを借りて。友達の助けを借りて合格した。"
  },
  "take-your-temperature": {
    "src": "images/vocabulary/new/take-your-temperature.svg",
    "alt": "「take your temperature」を表すシーン。ものさしと天秤で測っている場面。",
    "caption": "「take your temperature」＝体温を測る。看護師が私の体温を測りました。"
  },
  "a-change-of-plans": {
    "src": "images/vocabulary/new/a-change-of-plans.svg",
    "alt": "「a change of plans」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a change of plans」＝予定変更。予定変更がありました。"
  },
  "stick-with-it": {
    "src": "images/vocabulary/new/stick-with-it.svg",
    "alt": "「stick with it」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「stick with it」＝続ける、やり抜く。続ければ上達しますよ。"
  },
  "load-the-dishwasher": {
    "src": "images/vocabulary/new/load-the-dishwasher.svg",
    "alt": "「load the dishwasher」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「load the dishwasher」＝食洗機に入れる。彼女は夕食後に食洗機に入れた。"
  },
  "a-carton-of-milk": {
    "src": "images/vocabulary/new/a-carton-of-milk.svg",
    "alt": "「a carton of milk」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a carton of milk」＝牛乳パック一本。牛乳を一本必要です。"
  },
  "bring-it-back": {
    "src": "images/vocabulary/new/bring-it-back.svg",
    "alt": "「bring it back」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「bring it back」＝返しに持ってくる。レシートと一緒に返しに持ってきてください。"
  },
  "put-up-friends": {
    "src": "images/vocabulary/new/put-up-friends.svg",
    "alt": "「put up friends」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「put up friends」＝友人を泊める。私たちは海外からの友人を泊めました。"
  },
  "the-backyard": {
    "src": "images/vocabulary/new/the-backyard.svg",
    "alt": "「the backyard」を表すシーン。植木鉢の植物と花、じょうろが並ぶ場面。",
    "caption": "「the backyard」＝裏庭。私たちは裏庭でバーベキューをします。"
  },
  "according-to-the-plan": {
    "src": "images/vocabulary/new/according-to-the-plan.svg",
    "alt": "「according to the plan」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「according to the plan」＝計画によれば。計画によれば、月曜に始める。"
  },
  "look-after-your-health": {
    "src": "images/vocabulary/new/look-after-your-health.svg",
    "alt": "「look after your health」を表すシーン。大きな目とスポットライトで、注意を向けている場面。",
    "caption": "「look after your health」＝健康に気をつける。まず健康に気をつけてください。"
  },
  "confirm-the-booking": {
    "src": "images/vocabulary/new/confirm-the-booking.svg",
    "alt": "「confirm the booking」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「confirm the booking」＝予約を確定する。今日予約を確定してください。"
  },
  "keep-at-it": {
    "src": "images/vocabulary/new/keep-at-it.svg",
    "alt": "「keep at it」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「keep at it」＝続ける、頑張り続ける。続ければ成功しますよ。"
  },
  "empty-the-dishwasher": {
    "src": "images/vocabulary/new/empty-the-dishwasher.svg",
    "alt": "「empty the dishwasher」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「empty the dishwasher」＝食洗機を空にする。彼は今朝食洗機を空にした。"
  },
  "a-bag-of-rice": {
    "src": "images/vocabulary/new/a-bag-of-rice.svg",
    "alt": "「a bag of rice」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a bag of rice」＝米一袋。彼女は米を一袋運びました。"
  },
  "fill-out-a-form": {
    "src": "images/vocabulary/new/fill-out-a-form.svg",
    "alt": "「fill out a form」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「fill out a form」＝用紙に記入する。先に用紙に記入してください。"
  },
  "pick-up-the-keys": {
    "src": "images/vocabulary/new/pick-up-the-keys.svg",
    "alt": "「pick up the keys」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「pick up the keys」＝鍵を受け取る。私たちはフロントで鍵を受け取りました。"
  },
  "on-the-balcony": {
    "src": "images/vocabulary/new/on-the-balcony.svg",
    "alt": "「on the balcony」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on the balcony」＝バルコニーで。彼女はバルコニーでコーヒーを飲みます。"
  },
  "because-of-the-rain": {
    "src": "images/vocabulary/new/because-of-the-rain.svg",
    "alt": "「because of the rain」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「because of the rain」＝雨のため。雨のため私たちは中にいた。"
  },
  "protect-your-health": {
    "src": "images/vocabulary/new/protect-your-health.svg",
    "alt": "「protect your health」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「protect your health」＝健康を守る。睡眠は健康を守るのに役立ちます。"
  },
  "check-availability": {
    "src": "images/vocabulary/new/check-availability.svg",
    "alt": "「check availability」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「check availability」＝空きを確認する。金曜の空きを確認します。"
  },
  "get-into-shape": {
    "src": "images/vocabulary/new/get-into-shape.svg",
    "alt": "「get into shape」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「get into shape」＝体を絞る、調子を整える。彼は夏前に体を絞りました。"
  },
  "take-out-the-recycling": {
    "src": "images/vocabulary/new/take-out-the-recycling.svg",
    "alt": "「take out the recycling」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「take out the recycling」＝リサイクルごみを出す。私たちは月曜にリサイクルごみを出す。"
  },
  "a-bunch-of-grapes": {
    "src": "images/vocabulary/new/a-bunch-of-grapes.svg",
    "alt": "「a bunch of grapes」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a bunch of grapes」＝ぶどう一房。彼はぶどうを一房洗いました。"
  },
  "show-the-receipt": {
    "src": "images/vocabulary/new/show-the-receipt.svg",
    "alt": "「show the receipt」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「show the receipt」＝レシートを見せる。入口でレシートを見せてください。"
  },
  "drop-off-the-bags": {
    "src": "images/vocabulary/new/drop-off-the-bags.svg",
    "alt": "「drop off the bags」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「drop off the bags」＝荷物を降ろす。私たちはホテルに荷物を降ろしました。"
  },
  "in-the-basement": {
    "src": "images/vocabulary/new/in-the-basement.svg",
    "alt": "「in the basement」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in the basement」＝地下室に。私たちは古い物を地下室に保管します。"
  },
  "thanks-to-your-help": {
    "src": "images/vocabulary/new/thanks-to-your-help.svg",
    "alt": "「thanks to your help」を表すシーン。箱を運ぶ人に手を貸している場面。",
    "caption": "「thanks to your help」＝あなたの助けのおかげで。あなたの助けのおかげで終えられた。"
  },
  "improve-your-health": {
    "src": "images/vocabulary/new/improve-your-health.svg",
    "alt": "「improve your health」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「improve your health」＝健康を改善する。歩くことは健康を改善します。"
  },
  "at-short-notice": {
    "src": "images/vocabulary/new/at-short-notice.svg",
    "alt": "「at short notice」を表すシーン。大きな目とスポットライトで、注意を向けている場面。",
    "caption": "「at short notice」＝急な連絡で。急な連絡にもかかわらず来てくれてありがとう。"
  },
  "shed-some-pounds": {
    "src": "images/vocabulary/new/shed-some-pounds.svg",
    "alt": "「shed some pounds」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「shed some pounds」＝体重を少し落とす。彼女は自転車で体重を少し落としました。"
  },
  "sort-the-trash": {
    "src": "images/vocabulary/new/sort-the-trash.svg",
    "alt": "「sort the trash」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「sort the trash」＝ゴミを分別する。彼は丁寧にゴミを分別した。"
  },
  "a-head-of-lettuce": {
    "src": "images/vocabulary/new/a-head-of-lettuce.svg",
    "alt": "「a head of lettuce」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「a head of lettuce」＝レタス一個。サラダにレタスを一個加えてください。"
  },
  "sign-for-it": {
    "src": "images/vocabulary/new/sign-for-it.svg",
    "alt": "「sign for it」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「sign for it」＝受け取りの署名をする。配達時に受け取りの署名が必要です。"
  },
  "see-off-a-friend": {
    "src": "images/vocabulary/new/see-off-a-friend.svg",
    "alt": "「see off a friend」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「see off a friend」＝友人を見送る。私たちは駅で友人を見送りました。"
  },
  "in-the-attic": {
    "src": "images/vocabulary/new/in-the-attic.svg",
    "alt": "「in the attic」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in the attic」＝屋根裏に。箱は屋根裏にあります。"
  },
  "play-a-key-role": {
    "src": "images/vocabulary/new/play-a-key-role.svg",
    "alt": "「play a key role」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play a key role」＝重要な役割を果たす。彼女はここで重要な役割を果たした。"
  },
  "a-healthy-diet": {
    "src": "images/vocabulary/new/a-healthy-diet.svg",
    "alt": "「a healthy diet」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「a healthy diet」＝健康的な食事。彼女は健康的な食事をとっています。"
  },
  "by-all-means": {
    "src": "images/vocabulary/new/by-all-means.svg",
    "alt": "「by all means」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「by all means」＝ぜひとも。ぜひとも今夜参加してください。"
  },
  "eat-healthily": {
    "src": "images/vocabulary/new/eat-healthily.svg",
    "alt": "「eat healthily」を表すシーン。テーブルの前で食事をしている人。",
    "caption": "「eat healthily」＝健康的に食べる。選手は健康的に食べなければなりません。"
  },
  "say-hello": {
    "src": "images/vocabulary/new/say-hello.svg",
    "alt": "「say hello」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「say hello」＝あいさつする。彼は隣人にあいさつした。"
  },
  "a-clove-of-garlic": {
    "src": "images/vocabulary/new/a-clove-of-garlic.svg",
    "alt": "「a clove of garlic」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a clove of garlic」＝にんにく一片。まずにんにくを一片つぶしてください。"
  },
  "collect-a-parcel": {
    "src": "images/vocabulary/new/collect-a-parcel.svg",
    "alt": "「collect a parcel」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「collect a parcel」＝荷物を受け取る。荷物を受け取りに来ました。"
  },
  "show-someone-around": {
    "src": "images/vocabulary/new/show-someone-around.svg",
    "alt": "「show someone around」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「show someone around」＝案内して回る。ホストが町を案内してくれました。"
  },
  "in-the-cupboard": {
    "src": "images/vocabulary/new/in-the-cupboard.svg",
    "alt": "「in the cupboard」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in the cupboard」＝戸棚の中に。皿は戸棚の中にあります。"
  },
  "in-need-of-help": {
    "src": "images/vocabulary/new/in-need-of-help.svg",
    "alt": "「in need of help」を表すシーン。箱を運ぶ人に手を貸している場面。",
    "caption": "「in need of help」＝助けを必要として。そのチームは助けを必要としている。"
  },
  "a-healthy-lifestyle": {
    "src": "images/vocabulary/new/a-healthy-lifestyle.svg",
    "alt": "「a healthy lifestyle」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a healthy lifestyle」＝健康的な生活習慣。彼は健康的な生活をしています。"
  },
  "keep-it-brief": {
    "src": "images/vocabulary/new/keep-it-brief.svg",
    "alt": "「keep it brief」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「keep it brief」＝手短にする。今日は手短にしよう。"
  },
  "be-full-of-energy": {
    "src": "images/vocabulary/new/be-full-of-energy.svg",
    "alt": "「be full of energy」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be full of energy」＝エネルギーに満ちている。子どもたちはエネルギーに満ちています。"
  },
  "say-goodbye": {
    "src": "images/vocabulary/new/say-goodbye.svg",
    "alt": "「say goodbye」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「say goodbye」＝別れのあいさつをする。彼女はドアで別れのあいさつをした。"
  },
  "a-slice-of-cheese": {
    "src": "images/vocabulary/new/a-slice-of-cheese.svg",
    "alt": "「a slice of cheese」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a slice of cheese」＝チーズ一切れ。彼はその上にチーズを一切れのせました。"
  },
  "parcel-locker": {
    "src": "images/vocabulary/new/parcel-locker.svg",
    "alt": "「parcel locker」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「parcel locker」＝宅配ロッカー。宅配ロッカーに入れてください。"
  },
  "look-around-the-market": {
    "src": "images/vocabulary/new/look-around-the-market.svg",
    "alt": "「look around the market」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「look around the market」＝市場を見て回る。私たちは市場をゆっくり見て回りました。"
  },
  "under-the-sink": {
    "src": "images/vocabulary/new/under-the-sink.svg",
    "alt": "「under the sink」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「under the sink」＝流しの下に。洗剤は流しの下にあります。"
  },
  "make-sure": {
    "src": "images/vocabulary/new/make-sure.svg",
    "alt": "「make sure」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「make sure」＝確かめる。ドアに鍵がかかっているか確かめて。"
  },
  "in-good-condition": {
    "src": "images/vocabulary/new/in-good-condition.svg",
    "alt": "「in good condition」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「in good condition」＝良い状態で。患者は良い状態です。"
  },
  "i-see-what-you-mean": {
    "src": "images/vocabulary/new/i-see-what-you-mean.svg",
    "alt": "「i see what you mean」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「i see what you mean」＝言いたいことはわかります。言いたいことはわかりました。"
  },
  "play-fair": {
    "src": "images/vocabulary/new/play-fair.svg",
    "alt": "「play fair」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「play fair」＝公正に戦う。私たちはいつもゲームで公正に戦います。"
  },
  "say-good-morning": {
    "src": "images/vocabulary/new/say-good-morning.svg",
    "alt": "「say good morning」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「say good morning」＝おはようと言う。私はみんなにおはようと言った。"
  },
  "a-teaspoon-of-sugar": {
    "src": "images/vocabulary/new/a-teaspoon-of-sugar.svg",
    "alt": "「a teaspoon of sugar」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a teaspoon of sugar」＝小さじ一杯の砂糖。紅茶に小さじ一杯の砂糖を加えてください。"
  },
  "pick-up-in-store": {
    "src": "images/vocabulary/new/pick-up-in-store.svg",
    "alt": "「pick up in store」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「pick up in store」＝店舗で受け取る。今日店舗で受け取れます。"
  },
  "come-along-with-us": {
    "src": "images/vocabulary/new/come-along-with-us.svg",
    "alt": "「come along with us」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「come along with us」＝一緒に来る。一緒に来ませんか。"
  },
  "in-the-drawer": {
    "src": "images/vocabulary/new/in-the-drawer.svg",
    "alt": "「in the drawer」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「in the drawer」＝引き出しの中に。スプーンは引き出しの中にあります。"
  },
  "write-up": {
    "src": "images/vocabulary/new/write-up.svg",
    "alt": "「write up」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「write up」＝まとめて書く。彼女は会議のメモをまとめた。"
  },
  "in-bad-condition": {
    "src": "images/vocabulary/new/in-bad-condition.svg",
    "alt": "「in bad condition」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in bad condition」＝悪い状態で。その老人は悪い状態です。"
  },
  "that-makes-sense": {
    "src": "images/vocabulary/new/that-makes-sense.svg",
    "alt": "「that makes sense」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「that makes sense」＝なるほど、筋が通っている。なるほど、私にはよくわかる。"
  },
  "cheat-at-a-game": {
    "src": "images/vocabulary/new/cheat-at-a-game.svg",
    "alt": "「cheat at a game」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「cheat at a game」＝ゲームでずるをする。彼はゲームでずるをして後悔しました。"
  },
  "greet-the-neighbors": {
    "src": "images/vocabulary/new/greet-the-neighbors.svg",
    "alt": "「greet the neighbors」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「greet the neighbors」＝隣人にあいさつする。彼は毎朝隣人にあいさつする。"
  },
  "a-tablespoon-of-oil": {
    "src": "images/vocabulary/new/a-tablespoon-of-oil.svg",
    "alt": "「a tablespoon of oil」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a tablespoon of oil」＝大さじ一杯の油。フライパンで大さじ一杯の油を熱してください。"
  },
  "home-delivery": {
    "src": "images/vocabulary/new/home-delivery.svg",
    "alt": "「home delivery」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「home delivery」＝自宅配送。自宅配送は3日かかります。"
  },
  "bring-along-a-map": {
    "src": "images/vocabulary/new/bring-along-a-map.svg",
    "alt": "「bring along a map」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「bring along a map」＝地図を持ってくる。その地域の地図を持ってきてください。"
  },
  "on-the-wall": {
    "src": "images/vocabulary/new/on-the-wall.svg",
    "alt": "「on the wall」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on the wall」＝壁に。壁に時計があります。"
  },
  "type-up": {
    "src": "images/vocabulary/new/type-up.svg",
    "alt": "「type up」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「type up」＝タイプしてまとめる。昨日レポートをタイプしてまとめた。"
  },
  "be-alive-and-well": {
    "src": "images/vocabulary/new/be-alive-and-well.svg",
    "alt": "「be alive and well」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be alive and well」＝元気にしている。祖母は元気にしています。"
  },
  "i-agree-with-you": {
    "src": "images/vocabulary/new/i-agree-with-you.svg",
    "alt": "「i agree with you」を表すシーン。二人がうなずき、チェックで同意を示している場面。",
    "caption": "「i agree with you」＝あなたに賛成です。あなたに全面的に賛成です。"
  },
  "win-a-prize": {
    "src": "images/vocabulary/new/win-a-prize.svg",
    "alt": "「win a prize」を表すシーン。トロフィーを掲げ、紙吹雪の中で喜ぶ人。",
    "caption": "「win a prize」＝賞を取る。彼女はコンテストで賞を取りました。"
  },
  "wave-goodbye": {
    "src": "images/vocabulary/new/wave-goodbye.svg",
    "alt": "「wave goodbye」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「wave goodbye」＝手を振って別れを告げる。彼女は息子に手を振って別れを告げた。"
  },
  "a-generous-portion": {
    "src": "images/vocabulary/new/a-generous-portion.svg",
    "alt": "「a generous portion」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a generous portion」＝たっぷりの量。彼らはご飯をたっぷり出しました。"
  },
  "delivery-address": {
    "src": "images/vocabulary/new/delivery-address.svg",
    "alt": "「delivery address」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「delivery address」＝配送先住所。配送先住所をもう一度確認して。"
  },
  "pack-up-your-things": {
    "src": "images/vocabulary/new/pack-up-your-things.svg",
    "alt": "「pack up your things」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「pack up your things」＝荷物をまとめる。正午前に荷物をまとめてください。"
  },
  "on-the-floor": {
    "src": "images/vocabulary/new/on-the-floor.svg",
    "alt": "「on the floor」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on the floor」＝床に。あなたの鞄は床にあります。"
  },
  "print-out": {
    "src": "images/vocabulary/new/print-out.svg",
    "alt": "「print out」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「print out」＝印刷する。2部印刷してください。"
  },
  "feel-better-than-ever": {
    "src": "images/vocabulary/new/feel-better-than-ever.svg",
    "alt": "「feel better than ever」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel better than ever」＝かつてなく調子が良い。今までで一番調子が良いです。"
  },
  "you-have-a-point": {
    "src": "images/vocabulary/new/you-have-a-point.svg",
    "alt": "「you have a point」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「you have a point」＝一理あります。そこは一理ありますね。"
  },
  "win-a-medal": {
    "src": "images/vocabulary/new/win-a-medal.svg",
    "alt": "「win a medal」を表すシーン。トロフィーを掲げ、紙吹雪の中で喜ぶ人。",
    "caption": "「win a medal」＝メダルを取る。彼は金メダルを取りました。"
  },
  "give-someone-a-hug": {
    "src": "images/vocabulary/new/give-someone-a-hug.svg",
    "alt": "「give someone a hug」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「give someone a hug」＝抱きしめる。彼は娘を抱きしめた。"
  },
  "taste-sweet": {
    "src": "images/vocabulary/new/taste-sweet.svg",
    "alt": "「taste sweet」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「taste sweet」＝甘い味がする。このケーキは甘くて軽い味がします。"
  },
  "billing-address": {
    "src": "images/vocabulary/new/billing-address.svg",
    "alt": "「billing address」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「billing address」＝請求先住所。ここに請求先住所を入力してください。"
  },
  "hang-on-a-minute": {
    "src": "images/vocabulary/new/hang-on-a-minute.svg",
    "alt": "「hang on a minute」を表すシーン。時計を見ながら、列に並んで待っている人。",
    "caption": "「hang on a minute」＝ちょっと待つ。ちょっと待って、今行きます。"
  },
  "in-the-corner": {
    "src": "images/vocabulary/new/in-the-corner.svg",
    "alt": "「in the corner」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in the corner」＝隅に。椅子を隅に置いてください。"
  },
  "turn-in": {
    "src": "images/vocabulary/new/turn-in.svg",
    "alt": "「turn in」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「turn in」＝提出する。私はレポートを早めに提出した。"
  },
  "be-in-danger": {
    "src": "images/vocabulary/new/be-in-danger.svg",
    "alt": "「be in danger」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be in danger」＝危険な状態である。その患者は危険な状態です。"
  },
  "im-not-sure-about-that": {
    "src": "images/vocabulary/new/im-not-sure-about-that.svg",
    "alt": "「i'm not sure about that」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「i'm not sure about that」＝それはよくわかりません。その考えはよくわかりません。"
  },
  "take-first-place": {
    "src": "images/vocabulary/new/take-first-place.svg",
    "alt": "「take first place」を表すシーン。トロフィーを掲げ、紙吹雪の中で喜ぶ人。",
    "caption": "「take first place」＝1位を取る。私たちのチームは1位を取りました。"
  },
  "give-someone-a-kiss": {
    "src": "images/vocabulary/new/give-someone-a-kiss.svg",
    "alt": "「give someone a kiss」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「give someone a kiss」＝キスをする。彼女は息子にキスをした。"
  },
  "taste-sour": {
    "src": "images/vocabulary/new/taste-sour.svg",
    "alt": "「taste sour」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「taste sour」＝酸っぱい味がする。そのレモンはとても酸っぱい味がします。"
  },
  "postage-and-packing": {
    "src": "images/vocabulary/new/postage-and-packing.svg",
    "alt": "「postage and packing」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「postage and packing」＝送料と梱包費。送料と梱包費は含まれています。"
  },
  "hold-on-to-your-ticket": {
    "src": "images/vocabulary/new/hold-on-to-your-ticket.svg",
    "alt": "「hold on to your ticket」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「hold on to your ticket」＝切符を手放さない。最後まで切符を手放さないでください。"
  },
  "by-the-window": {
    "src": "images/vocabulary/new/by-the-window.svg",
    "alt": "「by the window」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「by the window」＝窓のそばに。植物は窓のそばにあります。"
  },
  "log-on": {
    "src": "images/vocabulary/new/log-on.svg",
    "alt": "「log on」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「log on」＝ログオンする。新しいパスワードでログオンして。"
  },
  "out-of-danger": {
    "src": "images/vocabulary/new/out-of-danger.svg",
    "alt": "「out of danger」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「out of danger」＝危険を脱して。その男の子は危険を脱しました。"
  },
  "i-beg-to-differ": {
    "src": "images/vocabulary/new/i-beg-to-differ.svg",
    "alt": "「i beg to differ」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「i beg to differ」＝あえて異議を唱えます。この点はあえて異議を唱えます。"
  },
  "enter-a-competition": {
    "src": "images/vocabulary/new/enter-a-competition.svg",
    "alt": "「enter a competition」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「enter a competition」＝大会に参加する。彼女は歌の大会に参加しました。"
  },
  "pat-someone-on-the-back": {
    "src": "images/vocabulary/new/pat-someone-on-the-back.svg",
    "alt": "「pat someone on the back」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「pat someone on the back」＝背中をたたく、励ます。彼は私の背中をたたいて励ました。"
  },
  "taste-bitter": {
    "src": "images/vocabulary/new/taste-bitter.svg",
    "alt": "「taste bitter」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「taste bitter」＝苦い味がする。そのコーヒーは少し苦い味がします。"
  },
  "shipping-fee": {
    "src": "images/vocabulary/new/shipping-fee.svg",
    "alt": "「shipping fee」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「shipping fee」＝送料。送料は5ドルです。"
  },
  "move-on-to-the-next-town": {
    "src": "images/vocabulary/new/move-on-to-the-next-town.svg",
    "alt": "「move on to the next town」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「move on to the next town」＝次の町へ移る。私たちは次の町へ移りました。"
  },
  "scrub-the-floor": {
    "src": "images/vocabulary/new/scrub-the-floor.svg",
    "alt": "「scrub the floor」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「scrub the floor」＝床をこすり洗いする。彼女はひざまずいて床をこすり洗いしました。"
  },
  "sign-in": {
    "src": "images/vocabulary/new/sign-in.svg",
    "alt": "「sign in」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「sign in」＝サインインする。入口でサインインしてください。"
  },
  "lose-consciousness": {
    "src": "images/vocabulary/new/lose-consciousness.svg",
    "alt": "「lose consciousness」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「lose consciousness」＝意識を失う。彼は一時意識を失いました。"
  },
  "in-my-opinion": {
    "src": "images/vocabulary/new/in-my-opinion.svg",
    "alt": "「in my opinion」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in my opinion」＝私の意見では。私の意見では、待つべきです。"
  },
  "hold-a-competition": {
    "src": "images/vocabulary/new/hold-a-competition.svg",
    "alt": "「hold a competition」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「hold a competition」＝大会を開催する。学校は毎年大会を開催します。"
  },
  "have-a-chat": {
    "src": "images/vocabulary/new/have-a-chat.svg",
    "alt": "「have a chat」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「have a chat」＝おしゃべりする。私たちはコーヒーを飲みながらおしゃべりした。"
  },
  "taste-salty": {
    "src": "images/vocabulary/new/taste-salty.svg",
    "alt": "「taste salty」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「taste salty」＝塩辛い味がする。そのスープは塩辛すぎる味がします。"
  },
  "tracking-number": {
    "src": "images/vocabulary/new/tracking-number.svg",
    "alt": "「tracking number」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「tracking number」＝追跡番号。これが追跡番号です。"
  },
  "carry-on-walking": {
    "src": "images/vocabulary/new/carry-on-walking.svg",
    "alt": "「carry on walking」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「carry on walking」＝歩き続ける。10分間歩き続けてください。"
  },
  "scrub-the-stove": {
    "src": "images/vocabulary/new/scrub-the-stove.svg",
    "alt": "「scrub the stove」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「scrub the stove」＝コンロをこすり洗いする。彼はコンロを力強くこすり洗いしました。"
  },
  "drop-by-the-office": {
    "src": "images/vocabulary/new/drop-by-the-office.svg",
    "alt": "「drop by the office」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「drop by the office」＝オフィスに立ち寄る。後でオフィスに立ち寄ります。"
  },
  "come-around": {
    "src": "images/vocabulary/new/come-around.svg",
    "alt": "「come around」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「come around」＝意識を取り戻す。彼女は1分後に意識を取り戻しました。"
  },
  "what-do-you-think": {
    "src": "images/vocabulary/new/what-do-you-think.svg",
    "alt": "「what do you think」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「what do you think」＝どう思いますか。この計画についてどう思いますか。"
  },
  "referee-a-match": {
    "src": "images/vocabulary/new/referee-a-match.svg",
    "alt": "「referee a match」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「referee a match」＝試合の審判をする。彼は試合の審判を公正にしました。"
  },
  "talk-on-the-phone": {
    "src": "images/vocabulary/new/talk-on-the-phone.svg",
    "alt": "「talk on the phone」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「talk on the phone」＝電話で話す。彼女は何時間も電話で話した。"
  },
  "taste-spicy": {
    "src": "images/vocabulary/new/taste-spicy.svg",
    "alt": "「taste spicy」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「taste spicy」＝辛い味がする。このカレーはとても辛い味がします。"
  },
  "estimated-delivery": {
    "src": "images/vocabulary/new/estimated-delivery.svg",
    "alt": "「estimated delivery」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「estimated delivery」＝配達予定。配達予定は月曜日です。"
  },
  "end-up-in-the-wrong-place": {
    "src": "images/vocabulary/new/end-up-in-the-wrong-place.svg",
    "alt": "「end up in the wrong place」を表すシーン。ゴールの旗の前で、達成して立っている人。",
    "caption": "「end up in the wrong place」＝間違った場所に行き着く。私たちは間違った場所に行き着きました。"
  },
  "polish-the-silver": {
    "src": "images/vocabulary/new/polish-the-silver.svg",
    "alt": "「polish the silver」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「polish the silver」＝銀器を磨く。彼女は夕食のために銀器を磨きました。"
  },
  "drop-off-documents": {
    "src": "images/vocabulary/new/drop-off-documents.svg",
    "alt": "「drop off documents」を表すシーン。ノートパソコンに向かって仕事をしている人。",
    "caption": "「drop off documents」＝書類を届ける。この書類を届けてもらえますか。"
  },
  "feel-faint": {
    "src": "images/vocabulary/new/feel-faint.svg",
    "alt": "「feel faint」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel faint」＝気が遠くなる。電車で気が遠くなりました。"
  },
  "how-do-you-feel-about": {
    "src": "images/vocabulary/new/how-do-you-feel-about.svg",
    "alt": "「how do you feel about」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「how do you feel about」＝〜についてどう思いますか。海外移住についてどう思いますか。"
  },
  "blow-the-whistle": {
    "src": "images/vocabulary/new/blow-the-whistle.svg",
    "alt": "「blow the whistle」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「blow the whistle」＝ホイッスルを吹く、不正を告発する。審判がホイッスルを吹きました。"
  },
  "make-a-phone-call": {
    "src": "images/vocabulary/new/make-a-phone-call.svg",
    "alt": "「make a phone call」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「make a phone call」＝電話をかける。私は今朝電話をかけた。"
  },
  "full-of-flavor": {
    "src": "images/vocabulary/new/full-of-flavor.svg",
    "alt": "「full of flavor」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「full of flavor」＝風味豊かな。そのソースは風味豊かです。"
  },
  "express-delivery": {
    "src": "images/vocabulary/new/express-delivery.svg",
    "alt": "「express delivery」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「express delivery」＝速達配送。速達配送はもっとかかります。"
  },
  "come-across-a-small-village": {
    "src": "images/vocabulary/new/come-across-a-small-village.svg",
    "alt": "「come across a small village」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「come across a small village」＝小さな村に出くわす。私たちは小さな村に出くわしました。"
  },
  "shine-the-shoes": {
    "src": "images/vocabulary/new/shine-the-shoes.svg",
    "alt": "「shine the shoes」を表すシーン。服と帽子、靴が並ぶ場面。",
    "caption": "「shine the shoes」＝靴を磨く。彼は毎朝靴を磨きます。"
  },
  "pick-up-the-phone": {
    "src": "images/vocabulary/new/pick-up-the-phone.svg",
    "alt": "「pick up the phone」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「pick up the phone」＝電話に出る。すぐに電話に出てください。"
  },
  "be-short-of-breath": {
    "src": "images/vocabulary/new/be-short-of-breath.svg",
    "alt": "「be short of breath」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be short of breath」＝息切れがする。彼は息切れしていました。"
  },
  "let-me-think-about-it": {
    "src": "images/vocabulary/new/let-me-think-about-it.svg",
    "alt": "「let me think about it」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「let me think about it」＝考えさせてください。一晩考えさせてください。"
  },
  "send-off": {
    "src": "images/vocabulary/new/send-off.svg",
    "alt": "「send off」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「send off」＝退場させる。審判は2人の選手を退場させました。"
  },
  "call-someone-back": {
    "src": "images/vocabulary/new/call-someone-back.svg",
    "alt": "「call someone back」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「call someone back」＝電話をかけ直す。後で電話をかけ直すね。"
  },
  "a-mild-flavor": {
    "src": "images/vocabulary/new/a-mild-flavor.svg",
    "alt": "「a mild flavor」を表すシーン。太陽と雲、雨や雪が空に広がる場面。",
    "caption": "「a mild flavor」＝まろやかな風味。このチーズはまろやかな風味があります。"
  },
  "standard-delivery": {
    "src": "images/vocabulary/new/standard-delivery.svg",
    "alt": "「standard delivery」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「standard delivery」＝通常配送。通常配送は無料です。"
  },
  "run-into-an-old-friend": {
    "src": "images/vocabulary/new/run-into-an-old-friend.svg",
    "alt": "「run into an old friend」を表すシーン。二人が出会って手を振り、あいさつしている場面。",
    "caption": "「run into an old friend」＝旧友に偶然会う。私は海外で旧友に偶然会いました。"
  },
  "brush-the-floor": {
    "src": "images/vocabulary/new/brush-the-floor.svg",
    "alt": "「brush the floor」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「brush the floor」＝床をブラシがけする。モップがけの前に床をブラシがけしてください。"
  },
  "put-through": {
    "src": "images/vocabulary/new/put-through.svg",
    "alt": "「put through」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「put through」＝電話をつなぐ。今おつなぎします。"
  },
  "breathe-heavily": {
    "src": "images/vocabulary/new/breathe-heavily.svg",
    "alt": "「breathe heavily」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「breathe heavily」＝息を荒くする。彼女は走った後、息を荒くしました。"
  },
  "thats-a-good-question": {
    "src": "images/vocabulary/new/thats-a-good-question.svg",
    "alt": "「that's a good question」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「that's a good question」＝いい質問ですね。それはいい質問ですね、実は。"
  },
  "warm-down": {
    "src": "images/vocabulary/new/warm-down.svg",
    "alt": "「warm down」を表すシーン。ボールとゴールを前に、スポーツをしている人。",
    "caption": "「warm down」＝整理運動をする。後で整理運動をするのを忘れないで。"
  },
  "hang-up-the-phone": {
    "src": "images/vocabulary/new/hang-up-the-phone.svg",
    "alt": "「hang up the phone」を表すシーン。電話を耳に当てて話している人。",
    "caption": "「hang up the phone」＝電話を切る。彼はすぐに電話を切った。"
  },
  "a-strong-taste": {
    "src": "images/vocabulary/new/a-strong-taste.svg",
    "alt": "「a strong taste」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a strong taste」＝強い味。にんにくは強い味がします。"
  },
  "courier-service": {
    "src": "images/vocabulary/new/courier-service.svg",
    "alt": "「courier service」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「courier service」＝宅配サービス。その宅配サービスは信頼できます。"
  },
  "go-through-the-checkpoint": {
    "src": "images/vocabulary/new/go-through-the-checkpoint.svg",
    "alt": "「go through the checkpoint」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「go through the checkpoint」＝検問所を通る。私たちは検問所をゆっくり通りました。"
  },
  "wipe-the-mirror": {
    "src": "images/vocabulary/new/wipe-the-mirror.svg",
    "alt": "「wipe the mirror」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「wipe the mirror」＝鏡を拭く。乾いた布で鏡を拭いてください。"
  },
  "speak-to-someone": {
    "src": "images/vocabulary/new/speak-to-someone.svg",
    "alt": "「speak to someone」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「speak to someone」＝誰かと話す。部長と話してもいいですか。"
  },
  "be-sick-to-your-stomach": {
    "src": "images/vocabulary/new/be-sick-to-your-stomach.svg",
    "alt": "「be sick to your stomach」を表すシーン。ベッドで休み、体温計と薬をそばに置いている人。",
    "caption": "「be sick to your stomach」＝吐き気がする。吐き気がしました。"
  },
  "im-not-following-you": {
    "src": "images/vocabulary/new/im-not-following-you.svg",
    "alt": "「i'm not following you」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「i'm not following you」＝話についていけません。ごめん、話についていけない。"
  },
  "sit-out": {
    "src": "images/vocabulary/new/sit-out.svg",
    "alt": "「sit out」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「sit out」＝参加を見送る、休む。彼は後半を休みました。"
  },
  "text-someone-back": {
    "src": "images/vocabulary/new/text-someone-back.svg",
    "alt": "「text someone back」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「text someone back」＝メッセージを返す。彼女はすぐにメッセージを返してくれた。"
  },
  "leave-a-bad-taste": {
    "src": "images/vocabulary/new/leave-a-bad-taste.svg",
    "alt": "「leave a bad taste」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「leave a bad taste」＝後味が悪い。その薬は後味が悪いです。"
  },
  "delivery-man": {
    "src": "images/vocabulary/new/delivery-man.svg",
    "alt": "「delivery man」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「delivery man」＝配達員。配達員は2回ベルを鳴らしました。"
  },
  "get-through-the-crowd": {
    "src": "images/vocabulary/new/get-through-the-crowd.svg",
    "alt": "「get through the crowd」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get through the crowd」＝人混みを抜ける。人混みを抜けるのは大変でした。"
  },
  "clean-the-shower": {
    "src": "images/vocabulary/new/clean-the-shower.svg",
    "alt": "「clean the shower」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the shower」＝シャワーを掃除する。私は使った後にシャワーを掃除します。"
  },
  "talk-to-someone": {
    "src": "images/vocabulary/new/talk-to-someone.svg",
    "alt": "「talk to someone」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「talk to someone」＝誰かと話す。今日先生と話した。"
  },
  "throw-up": {
    "src": "images/vocabulary/new/throw-up.svg",
    "alt": "「throw up」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「throw up」＝吐く。彼は夕食後に吐きました。"
  },
  "could-you-say-that-again": {
    "src": "images/vocabulary/new/could-you-say-that-again.svg",
    "alt": "「could you say that again」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「could you say that again」＝もう一度言ってもらえますか。ゆっくりもう一度言ってもらえますか。"
  },
  "bring-on-a-substitute": {
    "src": "images/vocabulary/new/bring-on-a-substitute.svg",
    "alt": "「bring on a substitute」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「bring on a substitute」＝交代選手を入れる。コーチは交代選手を入れました。"
  },
  "send-a-message": {
    "src": "images/vocabulary/new/send-a-message.svg",
    "alt": "「send a message」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「send a message」＝メッセージを送る。彼は上司にメッセージを送った。"
  },
  "taste-like-chicken": {
    "src": "images/vocabulary/new/taste-like-chicken.svg",
    "alt": "「taste like chicken」を表すシーン。二人の間に大きなハートが浮かんでいる場面。",
    "caption": "「taste like chicken」＝鶏肉のような味がする。この料理は鶏肉のような味がします。"
  },
  "doorstep-delivery": {
    "src": "images/vocabulary/new/doorstep-delivery.svg",
    "alt": "「doorstep delivery」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「doorstep delivery」＝玄関先への配達。彼らは玄関先への配達をしています。"
  },
  "drive-off-quickly": {
    "src": "images/vocabulary/new/drive-off-quickly.svg",
    "alt": "「drive off quickly」を表すシーン。車に乗って運転している人。",
    "caption": "「drive off quickly」＝急発進する。バスは私たちを置いて急発進しました。"
  },
  "clean-the-bathtub": {
    "src": "images/vocabulary/new/clean-the-bathtub.svg",
    "alt": "「clean the bathtub」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the bathtub」＝浴槽を掃除する。彼は今朝浴槽を掃除しました。"
  },
  "listen-to-someone": {
    "src": "images/vocabulary/new/listen-to-someone.svg",
    "alt": "「listen to someone」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「listen to someone」＝誰かの話を聞く。クラスメートの話を聞いてください。"
  },
  "have-an-upset-stomach": {
    "src": "images/vocabulary/new/have-an-upset-stomach.svg",
    "alt": "「have an upset stomach」を表すシーン。腕を組んで怒り、頭から湯気が立っている人。",
    "caption": "「have an upset stomach」＝お腹の調子が悪い。お腹の調子が悪いです。"
  },
  "what-do-you-mean-by": {
    "src": "images/vocabulary/new/what-do-you-mean-by.svg",
    "alt": "「what do you mean by」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「what do you mean by」＝〜とはどういう意味ですか。それはどういう意味ですか。"
  },
  "join-in": {
    "src": "images/vocabulary/new/join-in.svg",
    "alt": "「join in」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「join in」＝参加する。全員がゲームに参加しました。"
  },
  "reply-to-an-email": {
    "src": "images/vocabulary/new/reply-to-an-email.svg",
    "alt": "「reply to an email」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「reply to an email」＝メールに返信する。彼女は朝食時にメールに返信した。"
  },
  "crispy-on-the-outside": {
    "src": "images/vocabulary/new/crispy-on-the-outside.svg",
    "alt": "「crispy on the outside」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「crispy on the outside」＝外はカリッと。その鶏肉は外はカリッとしています。"
  },
  "in-the-post": {
    "src": "images/vocabulary/new/in-the-post.svg",
    "alt": "「in the post」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in the post」＝郵送で。カードは郵送中です。"
  },
  "walk-back-to-the-hotel": {
    "src": "images/vocabulary/new/walk-back-to-the-hotel.svg",
    "alt": "「walk back to the hotel」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「walk back to the hotel」＝ホテルまで歩いて戻る。私たちはホテルまで歩いて戻りました。"
  },
  "wash-the-bath-mat": {
    "src": "images/vocabulary/new/wash-the-bath-mat.svg",
    "alt": "「wash the bath mat」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash the bath mat」＝バスマットを洗う。彼女は毎週バスマットを洗います。"
  },
  "look-at-the-board": {
    "src": "images/vocabulary/new/look-at-the-board.svg",
    "alt": "「look at the board」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look at the board」＝黒板を見る。みんな、黒板を見て。"
  },
  "have-diarrhea": {
    "src": "images/vocabulary/new/have-diarrhea.svg",
    "alt": "「have diarrhea」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「have diarrhea」＝下痢をしている。彼は2日間下痢をしていました。"
  },
  "speak-more-slowly": {
    "src": "images/vocabulary/new/speak-more-slowly.svg",
    "alt": "「speak more slowly」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「speak more slowly」＝もっとゆっくり話す。もっとゆっくり話してもらえますか。"
  },
  "drop-out-of": {
    "src": "images/vocabulary/new/drop-out-of.svg",
    "alt": "「drop out of」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「drop out of」＝脱落する、やめる。彼は大会から脱落しました。"
  },
  "check-social-media": {
    "src": "images/vocabulary/new/check-social-media.svg",
    "alt": "「check social media」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「check social media」＝SNSをチェックする。彼は毎朝SNSをチェックする。"
  },
  "soft-in-the-middle": {
    "src": "images/vocabulary/new/soft-in-the-middle.svg",
    "alt": "「soft in the middle」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「soft in the middle」＝中は柔らかい。そのパンは中が柔らかいです。"
  },
  "by-post": {
    "src": "images/vocabulary/new/by-post.svg",
    "alt": "「by post」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「by post」＝郵便で。用紙を郵便で送ってください。"
  },
  "look-forward-to-the-trip": {
    "src": "images/vocabulary/new/look-forward-to-the-trip.svg",
    "alt": "「look forward to the trip」を表すシーン。スーツケースと地図を持ち、飛行機で旅立つ人。",
    "caption": "「look forward to the trip」＝旅行を楽しみにする。私は旅行を楽しみにしています。"
  },
  "clean-the-tiles": {
    "src": "images/vocabulary/new/clean-the-tiles.svg",
    "alt": "「clean the tiles」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the tiles」＝タイルを掃除する。私たちは酢でタイルを掃除しました。"
  },
  "write-on-the-board": {
    "src": "images/vocabulary/new/write-on-the-board.svg",
    "alt": "「write on the board」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「write on the board」＝黒板に書く。彼女は黒板に答えを書いた。"
  },
  "be-on-a-diet": {
    "src": "images/vocabulary/new/be-on-a-diet.svg",
    "alt": "「be on a diet」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be on a diet」＝ダイエット中だ。彼女は今ダイエット中です。"
  },
  "thats-exactly-right": {
    "src": "images/vocabulary/new/thats-exactly-right.svg",
    "alt": "「that's exactly right」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「that's exactly right」＝まさにその通り。まさにその通りです、ありがとう。"
  },
  "check-out-a-museum": {
    "src": "images/vocabulary/new/check-out-a-museum.svg",
    "alt": "「check out a museum」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「check out a museum」＝博物館を見て回る。私たちは繁華街の博物館を見て回りました。"
  },
  "post-a-photo": {
    "src": "images/vocabulary/new/post-a-photo.svg",
    "alt": "「post a photo」を表すシーン。カメラを構えて写真を撮っている人。",
    "caption": "「post a photo」＝写真を投稿する。彼女は朝食の写真を投稿した。"
  },
  "melt-in-your-mouth": {
    "src": "images/vocabulary/new/melt-in-your-mouth.svg",
    "alt": "「melt in your mouth」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「melt in your mouth」＝口の中でとろける。これらのクッキーは口の中でとろけます。"
  },
  "send-by-courier": {
    "src": "images/vocabulary/new/send-by-courier.svg",
    "alt": "「send by courier」を表すシーン。封筒とスマートフォンを使って連絡している人。",
    "caption": "「send by courier」＝宅配で送る。宅配で送ります。"
  },
  "set-foot-in-the-country": {
    "src": "images/vocabulary/new/set-foot-in-the-country.svg",
    "alt": "「set foot in the country」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「set foot in the country」＝その国に足を踏み入れる。私は5月に初めてその国に足を踏み入れました。"
  },
  "sweep-the-balcony": {
    "src": "images/vocabulary/new/sweep-the-balcony.svg",
    "alt": "「sweep the balcony」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「sweep the balcony」＝バルコニーを掃く。彼は毎週バルコニーを掃きます。"
  },
  "read-the-instructions": {
    "src": "images/vocabulary/new/read-the-instructions.svg",
    "alt": "「read the instructions」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「read the instructions」＝指示を読む。始める前に指示を読んで。"
  },
  "keep-your-spirits-up": {
    "src": "images/vocabulary/new/keep-your-spirits-up.svg",
    "alt": "「keep your spirits up」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「keep your spirits up」＝元気を保つ。元気を保って笑顔でいてください。"
  },
  "i-couldnt-agree-more": {
    "src": "images/vocabulary/new/i-couldnt-agree-more.svg",
    "alt": "「i couldn't agree more」を表すシーン。二人がうなずき、チェックで同意を示している場面。",
    "caption": "「i couldn't agree more」＝まったく同感です。あなたにまったく同感です。"
  },
  "take-in-a-show": {
    "src": "images/vocabulary/new/take-in-a-show.svg",
    "alt": "「take in a show」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「take in a show」＝ショーを観る。私たちはブロードウェイでショーを観ました。"
  },
  "take-a-photo": {
    "src": "images/vocabulary/new/take-a-photo.svg",
    "alt": "「take a photo」を表すシーン。カメラを構えて写真を撮っている人。",
    "caption": "「take a photo」＝写真を撮る。彼は日の出の写真を撮った。"
  },
  "tough-and-dry": {
    "src": "images/vocabulary/new/tough-and-dry.svg",
    "alt": "「tough and dry」を表すシーン。洗濯機と服を前に、洗濯をしている人。",
    "caption": "「tough and dry」＝硬くてパサパサの。その肉は硬くてパサパサでした。"
  },
  "return-to-sender": {
    "src": "images/vocabulary/new/return-to-sender.svg",
    "alt": "「return to sender」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「return to sender」＝差出人に返送する。手紙には差出人に返送とありました。"
  },
  "take-someone-to-the-airport": {
    "src": "images/vocabulary/new/take-someone-to-the-airport.svg",
    "alt": "「take someone to the airport」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「take someone to the airport」＝人を空港へ連れて行く。兄が私を空港へ連れて行きました。"
  },
  "dust-the-ceiling": {
    "src": "images/vocabulary/new/dust-the-ceiling.svg",
    "alt": "「dust the ceiling」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「dust the ceiling」＝天井のほこりを払う。彼女は天井のほこりを丁寧に払いました。"
  },
  "follow-the-instructions": {
    "src": "images/vocabulary/new/follow-the-instructions.svg",
    "alt": "「follow the instructions」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「follow the instructions」＝指示に従う。指示に注意深く従ってください。"
  },
  "scream-with-laughter": {
    "src": "images/vocabulary/new/scream-with-laughter.svg",
    "alt": "「scream with laughter」を表すシーン。笑顔で両手を上げ、ハートと太陽に包まれている人。",
    "caption": "「scream with laughter」＝笑い転げる。私たちは笑い転げました。"
  },
  "let-me-finish": {
    "src": "images/vocabulary/new/let-me-finish.svg",
    "alt": "「let me finish」を表すシーン。ゴールの旗の前で、達成して立っている人。",
    "caption": "「let me finish」＝最後まで言わせて。最後まで言わせてください。"
  },
  "on-the-go": {
    "src": "images/vocabulary/new/on-the-go.svg",
    "alt": "「on the go」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「on the go」＝忙しく動き回って。彼女はいつも忙しく動き回っています。"
  },
  "look-out-the-window": {
    "src": "images/vocabulary/new/look-out-the-window.svg",
    "alt": "「look out the window」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「look out the window」＝窓の外を見る。彼女は静かに窓の外を見た。"
  },
  "nice-and-juicy": {
    "src": "images/vocabulary/new/nice-and-juicy.svg",
    "alt": "「nice and juicy」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「nice and juicy」＝ジューシーでおいしい。その桃はジューシーでおいしいです。"
  },
  "cash-on-delivery": {
    "src": "images/vocabulary/new/cash-on-delivery.svg",
    "alt": "「cash on delivery」を表すシーン。銀行の建物の前で、お金とカードを確認している人。",
    "caption": "「cash on delivery」＝代金引換。代金引換で払えます。"
  },
  "say-goodbye-at-the-station": {
    "src": "images/vocabulary/new/say-goodbye-at-the-station.svg",
    "alt": "「say goodbye at the station」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「say goodbye at the station」＝駅で別れを告げる。私たちは駅で別れを告げました。"
  },
  "clean-the-ceiling-fan": {
    "src": "images/vocabulary/new/clean-the-ceiling-fan.svg",
    "alt": "「clean the ceiling fan」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the ceiling fan」＝天井扇を掃除する。彼は昨日天井扇を掃除しました。"
  },
  "ask-for-permission": {
    "src": "images/vocabulary/new/ask-for-permission.svg",
    "alt": "「ask for permission」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「ask for permission」＝許可を求める。彼は退出の許可を求めた。"
  },
  "be-tickled-pink": {
    "src": "images/vocabulary/new/be-tickled-pink.svg",
    "alt": "「be tickled pink」を表すシーン。両手を上げて喜び、紙吹雪が舞っている人。",
    "caption": "「be tickled pink」＝とても嬉しい。彼女はとても嬉しそうでした。"
  },
  "change-the-subject": {
    "src": "images/vocabulary/new/change-the-subject.svg",
    "alt": "「change the subject」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「change the subject」＝話題を変える。話題を変えましょう。"
  },
  "in-the-mood-for": {
    "src": "images/vocabulary/new/in-the-mood-for.svg",
    "alt": "「in the mood for」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「in the mood for」＝〜したい気分で。映画を観たい気分です。"
  },
  "listen-to-music": {
    "src": "images/vocabulary/new/listen-to-music.svg",
    "alt": "「listen to music」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「listen to music」＝音楽を聴く。私は料理をしながら音楽を聴く。"
  },
  "well-cooked": {
    "src": "images/vocabulary/new/well-cooked.svg",
    "alt": "「well cooked」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「well cooked」＝よく火が通った。ご飯によく火が通っているか確認してください。"
  },
  "pay-on-delivery": {
    "src": "images/vocabulary/new/pay-on-delivery.svg",
    "alt": "「pay on delivery」を表すシーン。お金とカードを手に、支払いをしている人。",
    "caption": "「pay on delivery」＝配達時に払う。配達時に払えます。"
  },
  "get-a-move-on": {
    "src": "images/vocabulary/new/get-a-move-on.svg",
    "alt": "「get a move on」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get a move on」＝急ぐ。急いで、バスが来ますよ。"
  },
  "wipe-the-light-switch": {
    "src": "images/vocabulary/new/wipe-the-light-switch.svg",
    "alt": "「wipe the light switch」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「wipe the light switch」＝照明のスイッチを拭く。時々照明のスイッチを拭いてください。"
  },
  "give-permission": {
    "src": "images/vocabulary/new/give-permission.svg",
    "alt": "「give permission」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「give permission」＝許可を与える。先生は今日許可を与えた。"
  },
  "feel-moved": {
    "src": "images/vocabulary/new/feel-moved.svg",
    "alt": "「feel moved」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「feel moved」＝感動する。彼女のスピーチに感動しました。"
  },
  "get-off-topic": {
    "src": "images/vocabulary/new/get-off-topic.svg",
    "alt": "「get off topic」を表すシーン。道を歩き、前へ進む矢印が示されている人。",
    "caption": "「get off topic」＝話がそれる。また話がそれてしまった。"
  },
  "hit-the-slopes": {
    "src": "images/vocabulary/new/hit-the-slopes.svg",
    "alt": "「hit the slopes」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「hit the slopes」＝スキーをする。私たちは今朝早くスキーをしました。"
  },
  "listen-to-the-radio": {
    "src": "images/vocabulary/new/listen-to-the-radio.svg",
    "alt": "「listen to the radio」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「listen to the radio」＝ラジオを聴く。彼は朝食時にラジオを聴く。"
  },
  "slightly-undercooked": {
    "src": "images/vocabulary/new/slightly-undercooked.svg",
    "alt": "「slightly undercooked」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「slightly undercooked」＝少し生焼けの。その野菜は少し生焼けです。"
  },
  "order-in-advance": {
    "src": "images/vocabulary/new/order-in-advance.svg",
    "alt": "「order in advance」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「order in advance」＝前もって注文する。私たちはケーキを前もって注文しました。"
  },
  "keep-an-eye-on-the-luggage": {
    "src": "images/vocabulary/new/keep-an-eye-on-the-luggage.svg",
    "alt": "「keep an eye on the luggage」を表すシーン。人の体の一部に注目している場面。",
    "caption": "「keep an eye on the luggage」＝荷物から目を離さない。私の荷物から目を離さないでください。"
  },
  "clean-the-remote-control": {
    "src": "images/vocabulary/new/clean-the-remote-control.svg",
    "alt": "「clean the remote control」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the remote control」＝リモコンを掃除する。彼女はリモコンを掃除しました。"
  },
  "make-a-rule": {
    "src": "images/vocabulary/new/make-a-rule.svg",
    "alt": "「make a rule」を表すシーン。フライパンと鍋を使って料理している人。",
    "caption": "「make a rule」＝規則を作る。学校は新しい規則を作った。"
  },
  "be-taken-aback": {
    "src": "images/vocabulary/new/be-taken-aback.svg",
    "alt": "「be taken aback」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be taken aback」＝面食らう。彼の返事に面食らいました。"
  },
  "back-to-the-point": {
    "src": "images/vocabulary/new/back-to-the-point.svg",
    "alt": "「back to the point」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「back to the point」＝話を戻すと。話を戻すと、いつ始めますか。"
  },
  "a-change-of-scenery": {
    "src": "images/vocabulary/new/a-change-of-scenery.svg",
    "alt": "「a change of scenery」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「a change of scenery」＝気分転換、景色を変えること。私たちは気分転換が必要です。"
  },
  "put-on-some-music": {
    "src": "images/vocabulary/new/put-on-some-music.svg",
    "alt": "「put on some music」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「put on some music」＝音楽をかける。彼女は掃除をしながら音楽をかけた。"
  },
  "cooked-to-perfection": {
    "src": "images/vocabulary/new/cooked-to-perfection.svg",
    "alt": "「cooked to perfection」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「cooked to perfection」＝完璧な焼き加減。その魚は完璧な焼き加減でした。"
  },
  "back-in-stock": {
    "src": "images/vocabulary/new/back-in-stock.svg",
    "alt": "「back in stock」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「back in stock」＝再入荷して。今は再入荷しています。"
  },
  "lose-track-of-time": {
    "src": "images/vocabulary/new/lose-track-of-time.svg",
    "alt": "「lose track of time」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「lose track of time」＝時間を忘れる。私たちは市場で時間を忘れました。"
  },
  "dust-the-computer": {
    "src": "images/vocabulary/new/dust-the-computer.svg",
    "alt": "「dust the computer」を表すシーン。ノートパソコンとWi-Fiの中で、作業している人。",
    "caption": "「dust the computer」＝パソコンのほこりを払う。毎月パソコンのほこりを払ってください。"
  },
  "follow-the-rules": {
    "src": "images/vocabulary/new/follow-the-rules.svg",
    "alt": "「follow the rules」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「follow the rules」＝規則に従う。全員が規則に従わなければならない。"
  },
  "be-lost-for-words": {
    "src": "images/vocabulary/new/be-lost-for-words.svg",
    "alt": "「be lost for words」を表すシーン。虫めがねを持って、何かを探している人。",
    "caption": "「be lost for words」＝言葉を失う。言葉を失いました。"
  },
  "going-back-to": {
    "src": "images/vocabulary/new/going-back-to.svg",
    "alt": "「going back to」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「going back to」＝〜に戻ると。あなたの質問に戻ると、はい。"
  },
  "get-away-from-it-all": {
    "src": "images/vocabulary/new/get-away-from-it-all.svg",
    "alt": "「get away from it all」を表すシーン。時計とカレンダーが並び、時間の流れを示す場面。",
    "caption": "「get away from it all」＝日常から離れる。私たちは日常から離れるためにキャンプをしました。"
  },
  "turn-up-the-music": {
    "src": "images/vocabulary/new/turn-up-the-music.svg",
    "alt": "「turn up the music」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「turn up the music」＝音楽の音量を上げる。彼は音楽の音量を大きく上げた。"
  },
  "thick-and-creamy": {
    "src": "images/vocabulary/new/thick-and-creamy.svg",
    "alt": "「thick and creamy」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「thick and creamy」＝濃厚でクリーミーな。そのスープは濃厚でクリーミーです。"
  },
  "restock-the-shelves": {
    "src": "images/vocabulary/new/restock-the-shelves.svg",
    "alt": "「restock the shelves」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「restock the shelves」＝棚に補充する。店員は夜に棚に補充します。"
  },
  "in-the-same-boat": {
    "src": "images/vocabulary/new/in-the-same-boat.svg",
    "alt": "「in the same boat」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「in the same boat」＝同じ境遇で。乗客はみな同じ境遇でした。"
  },
  "clean-the-keyboard": {
    "src": "images/vocabulary/new/clean-the-keyboard.svg",
    "alt": "「clean the keyboard」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「clean the keyboard」＝キーボードを掃除する。彼はブラシでキーボードを掃除しました。"
  },
  "break-the-rules": {
    "src": "images/vocabulary/new/break-the-rules.svg",
    "alt": "「break the rules」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「break the rules」＝規則を破る。二度と規則を破らないで。"
  },
  "lose-your-mind": {
    "src": "images/vocabulary/new/lose-your-mind.svg",
    "alt": "「lose your mind」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「lose your mind」＝頭がおかしくなる。仕事で頭がおかしくなりそうです。"
  },
  "i-was-just-saying": {
    "src": "images/vocabulary/new/i-was-just-saying.svg",
    "alt": "「i was just saying」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「i was just saying」＝ただ言っただけです。あいさつしただけだよ。"
  },
  "have-a-break": {
    "src": "images/vocabulary/new/have-a-break.svg",
    "alt": "「have a break」を表すシーン。いすに座ってカップを手に、時計を見ながら一休みしている人。",
    "caption": "「have a break」＝休憩する。今休憩しましょう。"
  },
  "sing-in-the-shower": {
    "src": "images/vocabulary/new/sing-in-the-shower.svg",
    "alt": "「sing in the shower」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「sing in the shower」＝シャワーで歌う。彼は毎朝シャワーで歌う。"
  },
  "light-and-fluffy": {
    "src": "images/vocabulary/new/light-and-fluffy.svg",
    "alt": "「light and fluffy」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「light and fluffy」＝軽くてふわふわの。そのパンケーキは軽くてふわふわです。"
  },
  "low-on-stock": {
    "src": "images/vocabulary/new/low-on-stock.svg",
    "alt": "「low on stock」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「low on stock」＝在庫が少なくて。今は在庫が少ないです。"
  },
  "miss-the-boat": {
    "src": "images/vocabulary/new/miss-the-boat.svg",
    "alt": "「miss the boat」を表すシーン。うつむいて、崩れた箱のそばに立つ人。",
    "caption": "「miss the boat」＝機会を逃す。今予約しないと機会を逃しますよ。"
  },
  "wash-the-curtains": {
    "src": "images/vocabulary/new/wash-the-curtains.svg",
    "alt": "「wash the curtains」を表すシーン。ほうきとバケツで掃除している人。",
    "caption": "「wash the curtains」＝カーテンを洗う。私たちは年に二回カーテンを洗います。"
  },
  "keep-a-promise": {
    "src": "images/vocabulary/new/keep-a-promise.svg",
    "alt": "「keep a promise」を表すシーン。二人が握手して約束し、星が光っている場面。",
    "caption": "「keep a promise」＝約束を守る。彼はいつも約束を守る。"
  },
  "be-out-of-your-mind": {
    "src": "images/vocabulary/new/be-out-of-your-mind.svg",
    "alt": "「be out of your mind」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「be out of your mind」＝正気を失って。正気じゃないに違いありません。"
  },
  "no-offense-but": {
    "src": "images/vocabulary/new/no-offense-but.svg",
    "alt": "「no offense, but」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「no offense, but」＝悪気はないけど。悪気はないけど、それは違う。"
  },
  "on-your-marks": {
    "src": "images/vocabulary/new/on-your-marks.svg",
    "alt": "「on your marks」を表すシーン。カードと矢印で、ことばの意味を表した場面。",
    "caption": "「on your marks」＝位置について。位置について、用意、ドン！"
  },
  "hum-a-tune": {
    "src": "images/vocabulary/new/hum-a-tune.svg",
    "alt": "「hum a tune」を表すシーン。音符が流れる中で、歌や演奏をしている人。",
    "caption": "「hum a tune」＝鼻歌を歌う。彼女は料理をしながら鼻歌を歌った。"
  },
  "fresh-from-the-market": {
    "src": "images/vocabulary/new/fresh-from-the-market.svg",
    "alt": "「fresh from the market」を表すシーン。買い物袋を下げて店の前を歩く人。",
    "caption": "「fresh from the market」＝市場から来た新鮮な。これらのトマトは市場から来た新鮮なものです。"
  },
  "on-the-house": {
    "src": "images/vocabulary/new/on-the-house.svg",
    "alt": "「on the house」を表すシーン。家の前に立ち、鍵を手にしている人。",
    "caption": "「on the house」＝店のおごりで。デザートは店のおごりでした。"
  }
}
