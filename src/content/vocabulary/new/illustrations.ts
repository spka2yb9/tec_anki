// 描き直したイラストの説明文は plans/illustration-redraw/tools/assemble.mjs で反映する。

export type NewVocabularyIllustration = {
  src: string
  alt: string
  caption: string
}

export const newVocabularyIllustrations: Readonly<Record<string, NewVocabularyIllustration>> = {
  "thumbtack": {
    "src": "images/vocabulary/new/thumbtack.svg",
    "alt": "コルク板のメモを赤い画びょうで固定し、横に画びょうの針を見せたイラスト。",
    "caption": "紙を板に刺して留める小さなピンが thumbtack「画びょう」です。"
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
    "alt": "短い裾と二本の脚がはっきり見えるショートパンツを、日差しの横に示したイラスト。",
    "caption": "暑い日に履くような丈の短いズボンが shorts「ショートパンツ」です。"
  },
  "tuxedo": {
    "src": "images/vocabulary/new/tuxedo.svg",
    "alt": "白いシャツと黒い蝶ネクタイを合わせた黒い礼服のイラスト。",
    "caption": "蝶ネクタイや光沢のある襟を合わせる夜の礼服が tuxedo「タキシード」です。"
  },
  "ladybug": {
    "src": "images/vocabulary/new/ladybug.svg",
    "alt": "緑の葉の上に、黒い斑点のある赤いてんとう虫が止まっているイラスト。",
    "caption": "葉の上を歩く赤い小さな虫が ladybug「てんとう虫」です。"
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
    "alt": "湯気が立つ茶色いココアのマグと、小さなカカオの実が並ぶイラスト。",
    "caption": "カカオで作る温かい飲み物が cocoa「ココア」です。"
  },
  "smoothie": {
    "src": "images/vocabulary/new/smoothie.svg",
    "alt": "バナナの果肉を入れたミキサーと、新しく作った黄色いスムージーが並ぶイラスト。",
    "caption": "バナナなどの果物をミキサーでなめらかにした飲み物が smoothie「スムージー」です。"
  },
  "milkshake": {
    "src": "images/vocabulary/new/milkshake.svg",
    "alt": "背の高いグラスにチョコレート色のミルクセーキが入り、ホイップとストローが載っているイラスト。",
    "caption": "牛乳やアイスクリームを混ぜた冷たい飲み物が milkshake「ミルクセーキ」です。"
  },
  "soda": {
    "src": "images/vocabulary/new/soda.svg",
    "alt": "泡が次々と浮かぶ炭酸飲料を缶から氷入りのグラスに注ぐイラスト。",
    "caption": "グラスの中で細かな泡がはじける飲み物が soda「炭酸飲料」です。"
  },
  "espresso": {
    "src": "images/vocabulary/new/espresso.svg",
    "alt": "厚い小さなカップに注がれた濃いエスプレッソと、皿のコーヒー豆が並ぶイラスト。",
    "caption": "小さなカップで出される濃いコーヒーが espresso「エスプレッソ」です。"
  },
  "latte": {
    "src": "images/vocabulary/new/latte.svg",
    "alt": "大きなカップのラテの表面に、白いミルクの泡で葉の模様が描かれているイラスト。",
    "caption": "エスプレッソに温めたミルクを加えた飲み物が latte「ラテ」です。"
  },
  "bedsheet": {
    "src": "images/vocabulary/new/bedsheet.svg",
    "alt": "ベッドの角を覆う薄い白いシーツを、人が手で引いて取り替えているイラスト。",
    "caption": "マットレスを覆って使う薄い布が bedsheet「シーツ」です。"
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
    "alt": "地下のトンネルから、前照灯をつけた地下鉄がホームへ入ってくるイラスト。",
    "caption": "地下のトンネルを走る列車が subway「地下鉄」です。"
  },
  "sailboat": {
    "src": "images/vocabulary/new/sailboat.svg",
    "alt": "風を受けた白い三角帆で波の上を進む小さなヨットのイラスト。",
    "caption": "マストに張った帆で風を受けて進む船が sailboat「ヨット」です。"
  },
  "bookstore": {
    "src": "images/vocabulary/new/bookstore.svg",
    "alt": "本を並べた棚と会計台がある書店で、客が本を手に取っているイラスト。",
    "caption": "いろいろな本を売る店が bookstore「書店」です。"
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
    "alt": "飛行機が停まるターミナルの窓の前を、スーツケースを持った旅行者が歩くイラスト。",
    "caption": "飛行機の発着や旅客の手続きをする場所が airport「空港」です。"
  },
  "badminton": {
    "src": "images/vocabulary/new/badminton.svg",
    "alt": "ラケットで白い羽根付きのシャトルをネット越しに打つイラスト。",
    "caption": "羽根付きのシャトルをラケットで打ち合う競技が badminton「バドミントン」です。"
  },
  "volleyball": {
    "src": "images/vocabulary/new/volleyball.svg",
    "alt": "体育館で選手がネット越しにバレーボールを打ち返しているイラスト。",
    "caption": "ネット越しにボールを打ち合う競技が volleyball「バレーボール」です。"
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
    "alt": "三人が同じ机を囲み、資料を開いて意見を出し合っているイラスト。",
    "caption": "人が集まって議題を話し合う場が meeting「会議」です。"
  },
  "interview": {
    "src": "images/vocabulary/new/interview.svg",
    "alt": "履歴書を前にした就職面接で、応募者が机越しに面接官の質問に答えるイラスト。",
    "caption": "応募者が質問に答える採用面接が interview「面接」です。"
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
    "alt": "暖炉のそばの椅子に毛布と温かい飲み物があるイラスト。",
    "caption": "暖炉や毛布のある部屋でほっとくつろげるとき、cozy は「居心地のよい」を表します。"
  },
  "burnt": {
    "src": "images/vocabulary/new/burnt.svg",
    "alt": "皿の上のトーストの表面が真っ黒に焦げて、細い煙が立つイラスト。",
    "caption": "焼きすぎて表面が黒くなったトーストのように、burnt は「焦げた」を表します。"
  },
  "freezing": {
    "src": "images/vocabulary/new/freezing.svg",
    "alt": "雪が舞う屋外で、厚い上着とマフラーを着た人が肩をすくめるイラスト。",
    "caption": "厚着をしても外で体が縮こまるほど寒いとき、freezing は「凍えるほど寒い」を表します。"
  },
  "boiling": {
    "src": "images/vocabulary/new/boiling.svg",
    "alt": "鍋の水面が大きな泡で沸き立ち、上に湯気が立っているイラスト。",
    "caption": "鍋の水が気泡を上げて煮立っているとき、boiling は「沸騰するほど熱い」を表します。"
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
    "alt": "水平な壁の線に対して、額縁が片側に傾いて掛かっているイラスト。",
    "caption": "壁の額縁が片側に傾いているとき、crooked は「曲がった」を表します。"
  },
  "make-a-decision": {
    "src": "images/vocabulary/new/make-a-decision.svg",
    "alt": "分かれ道で二つの行き先を見比べ、一方へ踏み出す人イラスト。",
    "caption": "二つの道から一つを選ぶように、make a decision は「決断する、決定を下す」を表します。"
  },
  "get-out-of-bed": {
    "src": "images/vocabulary/new/get-out-of-bed.svg",
    "alt": "朝日の差す部屋で、ベッドに腰掛けた人が足を床に下ろしているイラスト。",
    "caption": "布団を出て足を床に下ろすとき、get out of bed は「ベッドから出る」を表します。"
  },
  "fix-breakfast": {
    "src": "images/vocabulary/new/fix-breakfast.svg",
    "alt": "台所で朝食を用意する人の前に、トーストや卵の皿が並ぶイラスト。",
    "caption": "家族が食べる朝食を作ったり用意したりするとき、fix breakfast は「朝食を用意する」を表します。"
  },
  "go-shopping": {
    "src": "images/vocabulary/new/go-shopping.svg",
    "alt": "買い物袋を持った人が、店先の商品を見ながら商店街を歩くイラスト。",
    "caption": "店へ出かけて商品を選び買うとき、go shopping は「買い物に行く」を表します。"
  },
  "check-in-desk": {
    "src": "images/vocabulary/new/check-in-desk.svg",
    "alt": "空港のカウンターで係員が旅客から書類を受け取り、脇にスーツケースの計量台があるイラスト。",
    "caption": "空港で搭乗手続きをして荷物を預ける窓口が check-in desk「チェックインカウンター」です。"
  },
  "do-the-housework": {
    "src": "images/vocabulary/new/do-the-housework.svg",
    "alt": "床を掃く人と洗濯物をたたむ人が、家事を分担しているイラスト。",
    "caption": "掃除や洗濯など家の仕事をするとき、do the housework は「家事をする」を表します。"
  },
  "go-to-school": {
    "src": "images/vocabulary/new/go-to-school.svg",
    "alt": "通学かばんを背負った子が、校舎の前でバスから降りるイラスト。",
    "caption": "バスや徒歩で学校へ向かうとき、go to school は「学校に行く」を表します。"
  },
  "be-in-good-health": {
    "src": "images/vocabulary/new/be-in-good-health.svg",
    "alt": "年配の人が公園を軽快に歩き、健康を表す心臓の印が添えられているイラスト。",
    "caption": "体調がよく日々の活動を元気にできるとき、be in good health は「健康である；体調が良い」を表します。"
  },
  "how-are-you-doing": {
    "src": "images/vocabulary/new/how-are-you-doing.svg",
    "alt": "公園で出会った友人に片手を上げて声をかけ、相手が笑顔で応じるイラスト。",
    "caption": "会った相手に調子をたずねる気軽なあいさつが how are you doing「元気ですか」です。"
  },
  "play-a-sport": {
    "src": "images/vocabulary/new/play-a-sport.svg",
    "alt": "運動場でチームメイトとサッカーボールを追う選手イラスト。",
    "caption": "サッカーなどの競技をするとき、play a sport は「スポーツをする」を表します。"
  },
  "nice-weather": {
    "src": "images/vocabulary/new/nice-weather.svg",
    "alt": "澄んだ青空と日差しの下で、緑の丘が明るく見えているイラスト。",
    "caption": "青空が広がって気持ちよく外で過ごせるとき、nice weather は「いい天気」を表します。"
  },
  "take-a-break": {
    "src": "images/vocabulary/new/take-a-break.svg",
    "alt": "手を止めた作業者が長椅子で飲み物を取り、横に時計があるイラスト。",
    "caption": "作業の途中で手を止め、ひと息つくとき、take a break は「休憩する」を表します。"
  },
  "set-an-alarm": {
    "src": "images/vocabulary/new/set-an-alarm.svg",
    "alt": "朝七時を指す時刻に合わせ、スマートフォンのアラームをオンにする手イラスト。",
    "caption": "スマートフォンなどで鳴らす時刻を指定するとき、set an alarm は「目覚ましをセットする」を表します。"
  },
  "serve-breakfast": {
    "src": "images/vocabulary/new/serve-breakfast.svg",
    "alt": "ホテルの食堂で、係の人が客に朝食の皿を運んでいるイラスト。",
    "caption": "ホテルの係員などが朝食を客へ出すとき、serve breakfast は「朝食を出す」を表します。"
  },
  "go-to-the-shops": {
    "src": "images/vocabulary/new/go-to-the-shops.svg",
    "alt": "昼食後、二人が歩いて複数の商店へ向かうイラスト。",
    "caption": "近くの商店へ買い物に出かけるとき、go to the shops は「買い物に出かける」を表します。"
  },
  "boarding-pass": {
    "src": "images/vocabulary/new/boarding-pass.svg",
    "alt": "搭乗口で旅行者が飛行機の印とバーコードの入った搭乗券を差し出すイラスト。",
    "caption": "飛行機に乗るときゲートで提示する券が boarding pass「搭乗券」です。"
  },
  "do-the-cleaning": {
    "src": "images/vocabulary/new/do-the-cleaning.svg",
    "alt": "人が床をモップで拭き、そばに水の入ったバケツがあるイラスト。",
    "caption": "床を拭くなど、汚れを取り除いて片づけるとき、do the cleaning は「掃除をする」を表します。"
  },
  "do-homework": {
    "src": "images/vocabulary/new/do-homework.svg",
    "alt": "夜の机で、子どもがノートに鉛筆で宿題を書いているイラスト。",
    "caption": "学校から出された課題に取り組むとき、do homework は「宿題をする」を表します。"
  },
  "be-in-poor-health": {
    "src": "images/vocabulary/new/be-in-poor-health.svg",
    "alt": "体調を崩した人が毛布を掛けて横になり、体温計と薬が置かれているイラスト。",
    "caption": "体調がすぐれない状態が続いているとき、be in poor health は「健康状態が良くない」を表します。"
  },
  "nice-to-meet-you": {
    "src": "images/vocabulary/new/nice-to-meet-you.svg",
    "alt": "初対面の二人が紹介を受けて、向かい合って握手するイラスト。",
    "caption": "初対面の相手に握手しながら伝えるあいさつが nice to meet you「はじめまして」です。"
  },
  "do-sport": {
    "src": "images/vocabulary/new/do-sport.svg",
    "alt": "学校の体育館で、生徒たちがバスケットボールの練習をしているイラスト。",
    "caption": "体育の時間などに運動や競技をするとき、do sport は「スポーツをする；運動する」を表します。"
  },
  "bad-weather": {
    "src": "images/vocabulary/new/bad-weather.svg",
    "alt": "雨と風でピクニックの敷物がぬれ、傘が強くあおられているイラスト。",
    "caption": "雨や風で屋外の予定が台無しになるようなとき、bad weather は「悪天候；悪い天気」を表します。"
  },
  "set-the-alarm-clock": {
    "src": "images/vocabulary/new/set-the-alarm-clock.svg",
    "alt": "寝る前に枕元のベル付き目覚まし時計を手で調整しているイラスト。",
    "caption": "寝る前に目覚まし時計が鳴る時刻を合わせるとき、set the alarm clock は「目覚まし時計をセットする」を表します。"
  },
  "a-quick-breakfast": {
    "src": "images/vocabulary/new/a-quick-breakfast.svg",
    "alt": "出勤前にかばんを支度した人が、トーストと飲み物の手早い朝食を取るイラスト。",
    "caption": "出勤前に短い時間で済ませられる朝食が a quick breakfast「手早い朝食」です。"
  },
  "shopping-bag": {
    "src": "images/vocabulary/new/shopping-bag.svg",
    "alt": "持ち手のある繰り返し使える買い物袋から、野菜とパンがのぞくイラスト。",
    "caption": "店で買ったものを持ち運ぶ袋が shopping bag「買い物袋」です。"
  },
  "boarding-gate": {
    "src": "images/vocabulary/new/boarding-gate.svg",
    "alt": "空港の搭乗ゲートで、旅行者が係員の前に並び、窓の外に飛行機が見えるイラスト。",
    "caption": "飛行機に乗り込む前に係員の確認を受ける入口が boarding gate「搭乗ゲート」です。"
  },
  "share-the-housework": {
    "src": "images/vocabulary/new/share-the-housework.svg",
    "alt": "食卓を拭く人と食器を洗う人が別々に家事をするのイラスト。",
    "caption": "家族が掃除や皿洗いを手分けして行うように、share the housework は「家事を分担する」。"
  },
  "study-for-a-test": {
    "src": "images/vocabulary/new/study-for-a-test.svg",
    "alt": "夜の机で解答用紙と本を広げて勉強する人のイラスト。",
    "caption": "試験に備えて問題を解いたり本を読んだりすることが、study for a test「試験勉強をする」です。"
  },
  "feel-sick": {
    "src": "images/vocabulary/new/feel-sick.svg",
    "alt": "食べ過ぎておなかを押さえ、吐き気に顔をしかめる人のイラスト。",
    "caption": "食べ過ぎたあとで吐き気がするようなとき、feel sick は「気分が悪い」です。"
  },
  "long-time-no-see": {
    "src": "images/vocabulary/new/long-time-no-see.svg",
    "alt": "久しぶりに再会し、笑顔で手を上げる二人と過ぎた月を示す暦のイラスト。",
    "caption": "長い間会っていなかった人への挨拶に、long time no see「久しぶりですね」を使います。"
  },
  "take-part-in-a-game": {
    "src": "images/vocabulary/new/take-part-in-a-game.svg",
    "alt": "ユニフォーム姿でサッカー場に駆け入り、試合に加わる選手のイラスト。",
    "caption": "観戦からプレーする側に回るとき、take part in a game は「試合に参加する」という意味です。"
  },
  "weather-forecast": {
    "src": "images/vocabulary/new/weather-forecast.svg",
    "alt": "雨雲と翌日の予報を画面で示す気象キャスターのイラスト。",
    "caption": "翌日に雨が降るといった見通しを知らせるのが、weather forecast「天気予報」です。"
  },
  "hit-the-snooze-button": {
    "src": "images/vocabulary/new/hit-the-snooze-button.svg",
    "alt": "布団から伸ばした手で目覚まし時計のボタンを押し、時計の針が少し進んだ後、目覚ましが再び鳴るイラスト。",
    "caption": "hit the snooze button は「スヌーズボタンを押す」。朝の目覚ましを一度止め、少し後にまた鳴るようにします。"
  },
  "a-hearty-breakfast": {
    "src": "images/vocabulary/new/a-hearty-breakfast.svg",
    "alt": "卵やソーセージ、パンをたっぷり盛った朝食のイラスト。",
    "caption": "卵やパンなどをしっかり食べられる朝食が、a hearty breakfast「ボリュームのある朝食」です。"
  },
  "shopping-cart": {
    "src": "images/vocabulary/new/shopping-cart.svg",
    "alt": "車輪と取っ手の付いたスーパーの買い物カートのイラスト。",
    "caption": "商品を入れて店内で押して歩くカゴ付きの台車が、shopping cart「ショッピングカート」です。"
  },
  "aisle-seat": {
    "src": "images/vocabulary/new/aisle-seat.svg",
    "alt": "飛行機の座席を上から見て、中央の通路に直接面する一席を緑色で示したイラスト。",
    "caption": "列の端から通路へすぐ出られる席が aisle seat「通路側の席」です。"
  },
  "household-chores": {
    "src": "images/vocabulary/new/household-chores.svg",
    "alt": "洗濯物、ほうき、流しの食器を並べた家事の場面のイラスト。",
    "caption": "洗濯や掃除、皿洗いなど、家庭で行う仕事を household chores「家事」といいます。"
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
    "alt": "試合後のグラウンドで優勝カップを掲げて喜ぶ選手たちのイラスト。",
    "caption": "勝利したチームが喜ぶ場面のように、win a match は「試合に勝つ」という意味です。"
  },
  "heavy-rain": {
    "src": "images/vocabulary/new/heavy-rain.svg",
    "alt": "大粒の雨が降り、道路が水につかる街のイラスト。",
    "caption": "道路が冠水するほど激しく降るような雨を、heavy rain「大雨」といいます。"
  },
  "sleep-in": {
    "src": "images/vocabulary/new/sleep-in.svg",
    "alt": "朝日が差し時計の針が進んでも眠り続ける人のイラスト。",
    "caption": "いつもより遅い時刻まで眠ることを、sleep in「朝寝坊する」といいます。"
  },
  "breakfast-in-bed": {
    "src": "images/vocabulary/new/breakfast-in-bed.svg",
    "alt": "ベッドに座る人のひざにトレーで届けられた朝食のイラスト。",
    "caption": "起き上がった人がベッドの上でとる朝食が、breakfast in bed「ベッドまで運ばれた朝食」です。"
  },
  "shopping-basket": {
    "src": "images/vocabulary/new/shopping-basket.svg",
    "alt": "スーパー入口に置かれた持ち手付きの買い物かごのイラスト。",
    "caption": "取っ手を持って店内を回るかごが、shopping basket「買い物かご」です。"
  },
  "window-seat": {
    "src": "images/vocabulary/new/window-seat.svg",
    "alt": "飛行機の座席のうち、外の空が見える窓のすぐ横の席を緑色で示したイラスト。",
    "caption": "外を眺められる窓のすぐ隣の席が window seat「窓側の席」です。"
  },
  "daily-chores": {
    "src": "images/vocabulary/new/daily-chores.svg",
    "alt": "毎朝の植物の水やり、ゴミ出し、洗濯を予定表の横に並べた場面のイラスト。",
    "caption": "暮らしの中で毎日やる小さな仕事が、daily chores「毎日の雑用」です。"
  },
  "pass-an-exam": {
    "src": "images/vocabulary/new/pass-an-exam.svg",
    "alt": "合格のチェックが付いた答案を手に喜ぶ受験者のイラスト。",
    "caption": "試験で必要な成績を取って通ることが、pass an exam「試験に合格する」です。"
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
    "alt": "相手に一点差をつけられ、肩を落とす青いチームのイラスト。",
    "caption": "相手より得点が少なく試合で負けることが、lose a game「試合に負ける」です。"
  },
  "light-rain": {
    "src": "images/vocabulary/new/light-rain.svg",
    "alt": "明るい朝の公園で、細い雨がまばらに落ちる場面のイラスト。",
    "caption": "雨粒が少なく弱く降る雨を、light rain「小雨」といいます。"
  },
  "stay-in-bed": {
    "src": "images/vocabulary/new/stay-in-bed.svg",
    "alt": "朝になってもベッドの毛布にくるまり、本を読む人のイラスト。",
    "caption": "起きる時間を過ぎてもベッドから出ずに過ごすことが、stay in bed「ベッドに留まる」です。"
  },
  "continental-breakfast": {
    "src": "images/vocabulary/new/continental-breakfast.svg",
    "alt": "パンとジャム、コーヒーとジュースが並ぶ簡素な朝食のイラスト。",
    "caption": "パンと飲み物を中心とした軽い朝食が、continental breakfast「コンチネンタル朝食」です。"
  },
  "shopping-centre": {
    "src": "images/vocabulary/new/shopping-centre.svg",
    "alt": "時計のある大きな商業施設の前に複数の店舗が並ぶ場面のイラスト。",
    "caption": "多くの店舗が一か所に集まった買い物施設を、shopping centre「ショッピングセンター」といいます。"
  },
  "carry-on-bag": {
    "src": "images/vocabulary/new/carry-on-bag.svg",
    "alt": "飛行機の座席上の収納棚に小型スーツケースを載せる人のイラスト。",
    "caption": "飛行機の客室に持ち込んで棚などに収納するかばんが、carry-on bag「機内持ち込み手荷物」です。"
  },
  "keep-the-house-clean": {
    "src": "images/vocabulary/new/keep-the-house-clean.svg",
    "alt": "掃除道具の横に、窓や床まできれいにした家が見える場面のイラスト。",
    "caption": "掃除を続けて住まい全体を清潔な状態にすることが、keep the house clean「家を清潔に保つ」です。"
  },
  "fail-an-exam": {
    "src": "images/vocabulary/new/fail-an-exam.svg",
    "alt": "不合格のバツが付いた数学の答案を見て肩を落とす人のイラスト。",
    "caption": "試験で合格点に届かないことが、fail an exam「試験に落ちる」です。"
  },
  "feel-dizzy": {
    "src": "images/vocabulary/new/feel-dizzy.svg",
    "alt": "頭の周りがぐるぐる回るように感じて、こめかみを押さえながら椅子に腰掛ける人のイラスト。",
    "caption": "目の前が回るような感覚を feel dizzy「めまいがする」と言います。"
  },
  "good-morning-everyone": {
    "src": "images/vocabulary/new/good-morning-everyone.svg",
    "alt": "朝日の差し込む会場で、参加者みんなに挨拶する司会者のイラスト。",
    "caption": "朝、集まった人たち全員に向けて good morning everyone「みなさんおはよう」と挨拶します。"
  },
  "score-a-goal": {
    "src": "images/vocabulary/new/score-a-goal.svg",
    "alt": "蹴ったサッカーボールがゴールの網に入る瞬間のイラスト。",
    "caption": "ボールをゴールに入れて得点することを、score a goal「ゴールを決める」といいます。"
  },
  "pouring-rain": {
    "src": "images/vocabulary/new/pouring-rain.svg",
    "alt": "土砂降りの中で傘を差し、水しぶきを上げて歩く人のイラスト。",
    "caption": "傘や地面に激しく降りつける雨を、pouring rain「土砂降り」といいます。"
  },
  "jump-out-of-bed": {
    "src": "images/vocabulary/new/jump-out-of-bed.svg",
    "alt": "目覚ましに驚き、毛布を跳ねのけてベッドから飛び出す人のイラスト。",
    "caption": "驚いたり慌てたりして勢いよくベッドを出ることが、jump out of bed「飛び起きる」です。"
  },
  "boil-an-egg": {
    "src": "images/vocabulary/new/boil-an-egg.svg",
    "alt": "泡立つ鍋の湯の中で殻付きの卵をゆでている場面のイラスト。",
    "caption": "殻付きの卵を熱い湯で加熱することが、boil an egg「卵をゆでる」です。"
  },
  "shopping-mall": {
    "src": "images/vocabulary/new/shopping-mall.svg",
    "alt": "吹き抜けと通路を囲む店の前を買い物客が歩く屋内モールのイラスト。",
    "caption": "屋内の通路を挟んで多くの店が並ぶ大型施設が、shopping mall「ショッピングモール」です。"
  },
  "hand-luggage": {
    "src": "images/vocabulary/new/hand-luggage.svg",
    "alt": "飛行機の座席の下に収める小さな手荷物のイラスト。",
    "caption": "機内に自分で持ち込む荷物を、hand luggage「手荷物」といいます。"
  },
  "keep-the-room-tidy": {
    "src": "images/vocabulary/new/keep-the-room-tidy.svg",
    "alt": "本やおもちゃを棚と箱に整えて置いた部屋のイラスト。",
    "caption": "本やおもちゃの置き場所を決めて、部屋の整った状態を保つことが keep the room tidy「部屋を整えておく」です。"
  },
  "hand-in-homework": {
    "src": "images/vocabulary/new/hand-in-homework.svg",
    "alt": "机の前で生徒が教師に宿題の用紙を手渡す場面のイラスト。",
    "caption": "済ませた宿題を先生に渡すことを、hand in homework「宿題を提出する」といいます。"
  },
  "feel-weak": {
    "src": "images/vocabulary/new/feel-weak.svg",
    "alt": "空の朝食の皿のそばで、ぐったり机によりかかる人のイラスト。",
    "caption": "朝食を抜いたときなどに、体に力が入らないことを feel weak「体がだるい」といいます。"
  },
  "have-a-good-day": {
    "src": "images/vocabulary/new/have-a-good-day.svg",
    "alt": "朝に玄関で見送る人と、仕事かばんを持って出かける人のイラスト。",
    "caption": "仕事へ出る人などに一日を気持ちよく過ごすよう願って、have a good day「良い一日を」と声をかけます。"
  },
  "score-a-point": {
    "src": "images/vocabulary/new/score-a-point.svg",
    "alt": "バスケットボールがリングを通り、得点表示に印が一つ増える場面のイラスト。",
    "caption": "シュートなどでチームに点を加えることが score a point「得点する」です。"
  },
  "heavy-snow": {
    "src": "images/vocabulary/new/heavy-snow.svg",
    "alt": "山道を覆う深い雪と、雪で閉じられた道路のイラスト。",
    "caption": "道がふさがるほど雪がたくさん降ることを、heavy snow「大雪」といいます。"
  },
  "rub-ones-eyes": {
    "src": "images/vocabulary/new/rub-ones-eyes.svg",
    "alt": "起き抜けに、手の甲で目をこする人のイラスト。",
    "caption": "眠気などで自分の目を手でこする動作が、rub one's eyes「目をこする」です。"
  },
  "poach-an-egg": {
    "src": "images/vocabulary/new/poach-an-egg.svg",
    "alt": "殻を割って湯に落とした卵が小鍋でまとまる場面のイラスト。",
    "caption": "殻を割り、熱い湯の中で白身をまとめて火を通すのが、poach an egg「卵をポーチドエッグにする」です。"
  },
  "department-store": {
    "src": "images/vocabulary/new/department-store.svg",
    "alt": "衣料品や食品などの売り場が各階にある百貨店のイラスト。",
    "caption": "衣料品や食品などを階ごとの売り場で扱う大きな店が、department store「百貨店」です。"
  },
  "baggage-claim": {
    "src": "images/vocabulary/new/baggage-claim.svg",
    "alt": "到着客のスーツケースが回る空港の受取ベルトのイラスト。",
    "caption": "到着後、預けていた荷物が出てくる場所を baggage claim「手荷物受取所」と呼びます。"
  },
  "put-things-away": {
    "src": "images/vocabulary/new/put-things-away.svg",
    "alt": "床のおもちゃを持ち上げ、ふたの開いた箱にしまう人のイラスト。",
    "caption": "使い終えた物を元の収納場所に戻すことを、put things away「物をしまう」といいます。"
  },
  "turn-in-an-assignment": {
    "src": "images/vocabulary/new/turn-in-an-assignment.svg",
    "alt": "生徒が書き終えた課題を、教卓越しに先生の手に渡すイラスト。",
    "caption": "仕上げた課題を先生に渡して提出することを turn in an assignment「課題を提出する」と言います。"
  },
  "feel-tired": {
    "src": "images/vocabulary/new/feel-tired.svg",
    "alt": "仕事かばんを下ろし、ソファに腰を落として疲れた表情を見せる人のイラスト。",
    "caption": "仕事を終えたあとなどに疲れを感じるとき、feel tired「疲れている」といいます。"
  },
  "see-you-later": {
    "src": "images/vocabulary/new/see-you-later.svg",
    "alt": "別れ際に手を振りながら、あとで駅で会う時間を伝えるイラスト。",
    "caption": "いったん別れ、あとで会う相手に see you later「またあとで」と言います。"
  },
  "keep-score": {
    "src": "images/vocabulary/new/keep-score.svg",
    "alt": "コートのそばで、試合の得点を表に記録する係のイラスト。",
    "caption": "試合中に点が入るたびに数字を記録しておくのが、keep score「得点を記録する」です。"
  },
  "strong-wind": {
    "src": "images/vocabulary/new/strong-wind.svg",
    "alt": "突風に木がしなり、帽子が頭から飛んでいく場面のイラスト。",
    "caption": "木をしならせたり物を飛ばしたりする力の強い風を、strong wind「強風」といいます。"
  },
  "yawn-and-stretch": {
    "src": "images/vocabulary/new/yawn-and-stretch.svg",
    "alt": "布団の中で口を大きく開け、腕を左右の上へ伸ばす人のイラスト。",
    "caption": "ベッドで両腕を伸ばしながら口を大きく開ける動きが yawn and stretch「あくびをして伸びをする」です。"
  },
  "scramble-the-eggs": {
    "src": "images/vocabulary/new/scramble-the-eggs.svg",
    "alt": "フライパンで卵を混ぜて、やわらかい炒り卵にしている場面のイラスト。",
    "caption": "溶き卵を加熱しながら混ぜて、炒り卵にすることが scramble the eggs「卵を炒り卵にする」です。"
  },
  "corner-shop": {
    "src": "images/vocabulary/new/corner-shop.svg",
    "alt": "通りの角に立つ小さな店と、窓辺に並ぶ焼きたてのパンのイラスト。",
    "caption": "通りの角や住宅街にある小さな店が、corner shop「街角の小型店」です。"
  },
  "claim-your-baggage": {
    "src": "images/vocabulary/new/claim-your-baggage.svg",
    "alt": "空港のベルトコンベヤーから自分のスーツケースを受け取る人のイラスト。",
    "caption": "飛行機に預けた荷物を到着後に引き取ることを、claim your baggage「荷物を受け取る」といいます。"
  },
  "sweep-the-kitchen": {
    "src": "images/vocabulary/new/sweep-the-kitchen.svg",
    "alt": "台所の床の食べこぼしを、ほうきでちり取りに集める人のイラスト。",
    "caption": "ほうきで台所のごみを掃き集めることが、sweep the kitchen「台所を掃く」です。"
  },
  "finish-school": {
    "src": "images/vocabulary/new/finish-school.svg",
    "alt": "卒業帽をかぶり、学校の前で卒業証書を手にする人のイラスト。",
    "caption": "課程を終えて卒業することを、finish school「学校を卒業する」といいます。"
  },
  "look-pale": {
    "src": "images/vocabulary/new/look-pale.svg",
    "alt": "朝の窓辺で青白い顔をした人に、隣の人が声をかけるイラスト。",
    "caption": "look pale は「顔色が悪い」。いつもより血の気がなく見えるときに使います。"
  },
  "see-you-around": {
    "src": "images/vocabulary/new/see-you-around.svg",
    "alt": "オフィスの廊下で、別々の部屋へ向かう同僚に軽く手を振るイラスト。",
    "caption": "職場などでまた顔を合わせそうな相手に、see you around「またそのうち」と気軽に別れを告げます。"
  },
  "beat-the-other-team": {
    "src": "images/vocabulary/new/beat-the-other-team.svg",
    "alt": "サッカー場の得点板で緑のチームが赤いチームを上回っているイラスト。",
    "caption": "beat the other team は「相手チームを負かす」。相手より多く得点して試合に勝つことです。"
  },
  "cold-wind": {
    "src": "images/vocabulary/new/cold-wind.svg",
    "alt": "冷たい風に吹かれた人が帽子とマフラーで身を包むイラスト。",
    "caption": "cold wind は「冷たい風」。体が冷えるような風を指します。"
  },
  "turn-off-the-alarm": {
    "src": "images/vocabulary/new/turn-off-the-alarm.svg",
    "alt": "ベッドから伸ばした手で鳴っている目覚ましの上部のボタンを押すイラスト。",
    "caption": "turn off the alarm は「目覚ましを止める」。鳴り続ける目覚ましを止める動作です。"
  },
  "beat-the-eggs": {
    "src": "images/vocabulary/new/beat-the-eggs.svg",
    "alt": "ボウルの中の卵を泡立て器で混ぜているイラスト。",
    "caption": "beat the eggs は「卵を溶く」。黄身と白身を混ぜて一様にします。"
  },
  "chain-store": {
    "src": "images/vocabulary/new/chain-store.svg",
    "alt": "同じ丸い看板を掲げた同じ外観の店舗が三つ並ぶイラスト。",
    "caption": "chain store は「チェーン店」。同じ名前や運営方式で複数の店舗を展開する店です。"
  },
  "lost-luggage": {
    "src": "images/vocabulary/new/lost-luggage.svg",
    "alt": "空港の窓口で、見つからないスーツケースを係員に伝えるイラスト。",
    "caption": "lost luggage は「紛失した荷物」。空港などで受け取れなかった手荷物のことです。"
  },
  "sweep-up-the-crumbs": {
    "src": "images/vocabulary/new/sweep-up-the-crumbs.svg",
    "alt": "床に散ったパンくずをほうきでちり取りへ掃き寄せるイラスト。",
    "caption": "sweep up the crumbs は「パンくずを掃き集める」。小さく散ったパンくずを一か所に集めて片づけます。"
  },
  "drop-out-of-school": {
    "src": "images/vocabulary/new/drop-out-of-school.svg",
    "alt": "学校から離れる生徒と、取り消し印のある在籍書類イラスト。",
    "caption": "drop out of school は「学校を中退する」。卒業前に学校をやめることです。"
  },
  "look-sick": {
    "src": "images/vocabulary/new/look-sick.svg",
    "alt": "つらそうな表情の人の額に、隣の人が手を伸ばすイラスト。",
    "caption": "look sick は「病気に見える」。表情や様子から具合が悪そうに見えるという意味です。"
  },
  "its-been-a-while": {
    "src": "images/vocabulary/new/its-been-a-while.svg",
    "alt": "重なったカレンダーが長い間隔を示すなか、久しぶりに顔を合わせた二人が笑顔で声をかけ合うイラスト。",
    "caption": "しばらく会ったり話したりしていなかった相手に、it's been a while「しばらくぶりですね」と声をかけます。"
  },
  "draw-a-match": {
    "src": "images/vocabulary/new/draw-a-match.svg",
    "alt": "両チームが同じ点数のまま試合を終えた得点板と選手たちイラスト。",
    "caption": "draw a match は「試合を引き分ける」。両チームが同点で勝敗がつかなかったときの表現です。"
  },
  "warm-breeze": {
    "src": "images/vocabulary/new/warm-breeze.svg",
    "alt": "日差しのある開いた窓から入る風にカーテンと葉が軽く揺れるイラスト。",
    "caption": "warm breeze は「暖かいそよ風」。心地よい暖かさの、弱くやさしい風です。"
  },
  "have-a-lie-in": {
    "src": "images/vocabulary/new/have-a-lie-in.svg",
    "alt": "朝の日が差し、時計が九時を指しても布団でゆっくり過ごすイラスト。",
    "caption": "have a lie-in は「朝寝坊する、ゆっくり寝る」。休日などに普段より遅くまで寝ることです。"
  },
  "separate-the-eggs": {
    "src": "images/vocabulary/new/separate-the-eggs.svg",
    "alt": "割った卵から黄身と白身をそれぞれ別のボウルに分けるイラスト。",
    "caption": "separate the eggs は「卵を黄身と白身に分ける」。卵の黄身と白身を別々に取り分ける動作です。"
  },
  "convenience-store": {
    "src": "images/vocabulary/new/convenience-store.svg",
    "alt": "店先に並ぶ商品と、コンビニで買った水のボトルイラスト。",
    "caption": "convenience store は「コンビニ」。飲み物や軽食などを手軽に買える小型の店です。"
  },
  "security-check": {
    "src": "images/vocabulary/new/security-check.svg",
    "alt": "空港で乗客が検査ゲートを通り、かばんがベルトコンベヤーで検査機へ運ばれるイラスト。",
    "caption": "空港で乗客や手荷物を調べるのが security check「保安検査」です。"
  },
  "mop-the-kitchen-floor": {
    "src": "images/vocabulary/new/mop-the-kitchen-floor.svg",
    "alt": "台所の戸棚の前でモップを動かし、タイルの床を拭くイラスト。",
    "caption": "mop the kitchen floor は「台所の床をモップがけする」。台所の床の汚れをモップで取り除きます。"
  },
  "skip-class": {
    "src": "images/vocabulary/new/skip-class.svg",
    "alt": "授業が始まった教室で席が空き、生徒がかばんを持って離れるイラスト。",
    "caption": "skip class は「授業をサボる」。出るはずの授業に行かないことです。"
  },
  "get-sick": {
    "src": "images/vocabulary/new/get-sick.svg",
    "alt": "冬の元気な人が、その後に熱を出して体温計を使うイラスト。",
    "caption": "get sick は「病気になる」。健康だった状態から病気になるときの表現です。"
  },
  "hows-it-going": {
    "src": "images/vocabulary/new/hows-it-going.svg",
    "alt": "カフェに立ち寄った友人が、エプロンを着て働く相手に新しい仕事の調子をたずねるイラスト。",
    "caption": "新しい仕事などが順調かをたずねるときに how's it going「調子はどう」と言えます。"
  },
  "play-against": {
    "src": "images/vocabulary/new/play-against.svg",
    "alt": "違う色のユニフォームの選手が、同じコートで向かい合うイラスト。",
    "caption": "play against は「〜と対戦する」。相手チームや選手と試合をすることです。"
  },
  "bright-sunshine": {
    "src": "images/vocabulary/new/bright-sunshine.svg",
    "alt": "明るい太陽から伸びる光が庭の花を照らしているイラスト。",
    "caption": "bright sunshine は「明るい日差し」。まぶしいほど明るい太陽の光を指します。"
  },
  "wake-up-early": {
    "src": "images/vocabulary/new/wake-up-early.svg",
    "alt": "窓の外で朝日が昇り始め、時計が早朝を指すころにベッドで起き上がる人のイラスト。",
    "caption": "朝の早い時刻に目を覚ますことを wake up early「早起きする」と言います。"
  },
  "a-boiled-egg": {
    "src": "images/vocabulary/new/a-boiled-egg.svg",
    "alt": "皿の上に殻をむいた卵と、黄身が見える半分の卵が載っているイラスト。",
    "caption": "a boiled egg は「ゆで卵」。湯で加熱して固めた卵を指します。"
  },
  "grocery-store": {
    "src": "images/vocabulary/new/grocery-store.svg",
    "alt": "果物を陳列した食料品店の窓と閉店時刻を示す時計イラスト。",
    "caption": "grocery store は「食料品店」。野菜や果物などの日常の食料を売る店です。"
  },
  "go-through-security": {
    "src": "images/vocabulary/new/go-through-security.svg",
    "alt": "旅客が検査ゲートを通り、隣で手荷物が検査装置を通るイラスト。",
    "caption": "go through security は「保安検査を受ける」。空港などで人や手荷物の保安検査を通過します。"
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
    "alt": "地元の競技場で、そろいの色を身につけた観客が選手を応援するイラスト。",
    "caption": "home team は「ホームチーム、地元チーム」。地元や自分たちの会場を本拠地とするチームです。"
  },
  "clear-sky": {
    "src": "images/vocabulary/new/clear-sky.svg",
    "alt": "雲が一つもない青空の下に山並みが見えるイラスト。",
    "caption": "clear sky は「澄んだ空、快晴」。雲やかすみが少なく、澄んで見える空です。"
  },
  "wake-up-late": {
    "src": "images/vocabulary/new/wake-up-late.svg",
    "alt": "日が高くなり時計が午前の遅い時刻を指すなか、驚いてベッドから起き上がる人のイラスト。",
    "caption": "予定より遅い時刻に目を覚ますことを wake up late「遅く起きる」と言います。"
  },
  "eggs-on-toast": {
    "src": "images/vocabulary/new/eggs-on-toast.svg",
    "alt": "皿に置いたこんがりしたトーストの上に目玉焼きが載っているイラスト。",
    "caption": "eggs on toast は「トーストにのせた卵」。トーストの上に卵をのせた料理です。"
  },
  "local-market": {
    "src": "images/vocabulary/new/local-market.svg",
    "alt": "地元の屋台の店先に野菜が並び、売り手が待っているイラスト。",
    "caption": "local market は「地元の市場」。地域の人が食材などを買う市場を指します。"
  },
  "passport-control": {
    "src": "images/vocabulary/new/passport-control.svg",
    "alt": "空港で旅行者がかばんを持って列を作り、窓口で審査官が先頭の人のパスポートを確認するイラスト。",
    "caption": "入国時に審査官が旅行者のパスポートなどを確認する窓口が passport control「入国審査」です。"
  },
  "dust-the-furniture": {
    "src": "images/vocabulary/new/dust-the-furniture.svg",
    "alt": "たんすの上を羽根ばたきでなで、ほこりを払うイラスト。",
    "caption": "dust the furniture は「家具のほこりを払う」。家具の表面についたほこりを取ることです。"
  },
  "pay-attention-in-class": {
    "src": "images/vocabulary/new/pay-attention-in-class.svg",
    "alt": "前を向いた生徒が黒板と先生に視線を向けているイラスト。",
    "caption": "pay attention in class は「授業に集中する」。授業中の説明に注意を向け、集中することです。"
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
    "alt": "チームのバスが地元の競技場から相手側の競技場に向かうイラスト。",
    "caption": "away game は「遠征試合、アウェー戦」。相手の本拠地へ出かけて行う試合です。"
  },
  "cloudy-sky": {
    "src": "images/vocabulary/new/cloudy-sky.svg",
    "alt": "厚い灰色の雲が窓の外に広がり、部屋の中まで光が弱くなっているイラスト。",
    "caption": "雲が広がって日差しが弱い空を cloudy sky「曇り空」と言います。"
  },
  "sleep-through-the-alarm": {
    "src": "images/vocabulary/new/sleep-through-the-alarm.svg",
    "alt": "枕元の目覚ましが鳴っているのに、布団の中の人が眠り続けるイラスト。",
    "caption": "sleep through the alarm は「目覚ましが鳴っても起きない」。目覚ましの音に気づかず寝過ごすことです。"
  },
  "toast-the-bread": {
    "src": "images/vocabulary/new/toast-the-bread.svg",
    "alt": "トースターからきつね色に焼けたパンが出ているイラスト。",
    "caption": "toast the bread は「パンを焼く」。食パンの表面を香ばしく焼きます。"
  },
  "flea-market": {
    "src": "images/vocabulary/new/flea-market.svg",
    "alt": "屋外のテーブルに中古のランプや小物が並ぶイラスト。",
    "caption": "flea market は「フリーマーケット」。個人などが中古品を持ち寄って売る市を指します。"
  },
  "show-your-passport": {
    "src": "images/vocabulary/new/show-your-passport.svg",
    "alt": "空港の窓口で、旅行者が顔写真のあるページを開いて係員にパスポートを提示するイラスト。",
    "caption": "確認してもらうために旅券を相手に提示することを show your passport「パスポートを見せる」と言います。"
  },
  "wipe-down-the-counter": {
    "src": "images/vocabulary/new/wipe-down-the-counter.svg",
    "alt": "布を手で押さえ、台所のカウンターの表面を拭くイラスト。",
    "caption": "wipe down the counter は「カウンターを拭き掃除する」。調理台の表面を布などで拭き取ります。"
  },
  "raise-your-hand": {
    "src": "images/vocabulary/new/raise-your-hand.svg",
    "alt": "教室で机に座る生徒が腕を伸ばして手を挙げるイラスト。",
    "caption": "raise your hand は「手を挙げる」。答えたいときなどに、手を上に上げることです。"
  },
  "catch-a-cold": {
    "src": "images/vocabulary/new/catch-a-cold.svg",
    "alt": "外が寒い日にマフラーを巻いた人がティッシュにくしゃみをするイラスト。",
    "caption": "catch a cold は「風邪をひく」。風邪にかかって症状が出始めるときの表現です。"
  },
  "talk-about-the-weather": {
    "src": "images/vocabulary/new/talk-about-the-weather.svg",
    "alt": "バス停で二人が、晴れや雨の話をしているイラスト。",
    "caption": "talk about the weather は「天気の話をする」。気温や晴れ、雨など、その日の天気を話題にします。"
  },
  "sports-field": {
    "src": "images/vocabulary/new/sports-field.svg",
    "alt": "白いコート線の引かれた広い運動場を子どもたちが走るイラスト。",
    "caption": "sports field は「運動場、グラウンド」。スポーツをするための屋外の広い場所です。"
  },
  "blue-sky": {
    "src": "images/vocabulary/new/blue-sky.svg",
    "alt": "小さな白い雲と明るい太陽が浮かぶ、見渡す限り青く晴れた空のイラスト。",
    "caption": "晴れた日に青く見える空を blue sky「青空」と言います。"
  },
  "feel-sleepy": {
    "src": "images/vocabulary/new/feel-sleepy.svg",
    "alt": "朝の窓辺で口元に手を添えてあくびをするイラスト。",
    "caption": "feel sleepy は「眠気を感じる」。まだ眠く、寝たいと感じている状態です。"
  },
  "butter-the-toast": {
    "src": "images/vocabulary/new/butter-the-toast.svg",
    "alt": "温かいトーストの上でナイフを動かし、バターを広げるイラスト。",
    "caption": "butter the toast は「トーストにバターを塗る」。焼いたパンにバターを塗ることです。"
  },
  "check-the-price": {
    "src": "images/vocabulary/new/check-the-price.svg",
    "alt": "商品の値札を拡大して、値段を確認するイラスト。",
    "caption": "check the price は「値段を確認する」。欲しい商品がいくらか確かめることです。"
  },
  "customs-declaration": {
    "src": "images/vocabulary/new/customs-declaration.svg",
    "alt": "開いた旅行かばんの横で、持ち込む品について申告書の欄に鉛筆で記入するイラスト。",
    "caption": "国外から持ち込む品を税関に届け出る手続きが customs declaration「税関申告」です。"
  },
  "vacuum-the-living-room": {
    "src": "images/vocabulary/new/vacuum-the-living-room.svg",
    "alt": "ソファの置かれた居間で、掃除機のノズルを床に当てるイラスト。",
    "caption": "vacuum the living room は「居間に掃除機をかける」。居間の床や敷物のほこりを掃除機で吸い取ります。"
  },
  "ask-a-question": {
    "src": "images/vocabulary/new/ask-a-question.svg",
    "alt": "授業で生徒が片手をまっすぐに上げ、先生の方を向いて口を開くイラスト。",
    "caption": "わからないことを尋ねるために声をかけることを ask a question「質問する」と言います。"
  },
  "have-a-cold": {
    "src": "images/vocabulary/new/have-a-cold.svg",
    "alt": "マフラーを巻いて座った人が、ティッシュで鼻をかんでいるイラスト。",
    "caption": "have a cold は「風邪をひいている」。風邪をひいている状態を表します。"
  },
  "catch-up-with-someone": {
    "src": "images/vocabulary/new/catch-up-with-someone.svg",
    "alt": "久しぶりに会った二人が、お茶を飲みながら最近の出来事を話すイラスト。",
    "caption": "catch up with someone は「〜と近況を話す」。しばらく会っていなかった相手と近況を話します。"
  },
  "sports-centre": {
    "src": "images/vocabulary/new/sports-centre.svg",
    "alt": "球技や水泳の設備を示す窓が並ぶスポーツ施設イラスト。",
    "caption": "sports centre は「スポーツセンター」。運動やスポーツを行うための設備が集まった施設です。"
  },
  "dark-clouds": {
    "src": "images/vocabulary/new/dark-clouds.svg",
    "alt": "黒っぽい雲のかたまりが町全体を覆い、家々に日差しが届かなくなったイラスト。",
    "caption": "日差しをさえぎるほど黒っぽい雲が広がっているときは dark clouds「黒い雲」と言います。"
  },
  "be-half-asleep": {
    "src": "images/vocabulary/new/be-half-asleep.svg",
    "alt": "朝ごはんの前でまぶたを閉じかけている人イラスト。",
    "caption": "be half asleep は「半分眠っている、寝ぼけている」。完全には目が覚めておらず、ぼんやりした状態です。"
  },
  "a-slice-of-bread": {
    "src": "images/vocabulary/new/a-slice-of-bread.svg",
    "alt": "皿の上にジャムを塗った四角い食パンが一切れ置いてあるイラスト。",
    "caption": "a slice of bread は「パン一切れ」。食パンのような大きなパンを薄く切り分けた一枚です。"
  },
  "look-around": {
    "src": "images/vocabulary/new/look-around.svg",
    "alt": "店の棚の間で、商品を手に取らず周りを見ている客イラスト。",
    "caption": "look around は「見て回る」。店などの中を歩いて、どんなものがあるか眺めます。"
  },
  "go-through-customs": {
    "src": "images/vocabulary/new/go-through-customs.svg",
    "alt": "旅行者の開いた荷物と書類を、税関の係員が確認するイラスト。",
    "caption": "go through customs は「税関を通る」。国境や空港で持ち込む品物の申告や税関検査を済ませます。"
  },
  "clean-the-windows": {
    "src": "images/vocabulary/new/clean-the-windows.svg",
    "alt": "手に持った布で窓ガラスの汚れを拭き取るイラスト。",
    "caption": "clean the windows は「窓を掃除する」。窓のガラスを掃除してきれいにすることです。"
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
    "alt": "カレンダーの翌日の枠から、相手のスマートフォンに連絡が届く流れのイラスト。",
    "caption": "明日、相手にメッセージを送るときに使う表現が get in touch with「〜に連絡する」です。"
  },
  "sports-club": {
    "src": "images/vocabulary/new/sports-club.svg",
    "alt": "校舎の前の運動場で、同じ色のシャツを着た生徒たちがボールを囲むイラスト。",
    "caption": "学校で一緒にスポーツをするグループが sports club「スポーツクラブ」です。"
  },
  "storm-clouds": {
    "src": "images/vocabulary/new/storm-clouds.svg",
    "alt": "荒れた海の上に、稲妻を伴う濃い雲が重なっているイラスト。",
    "caption": "海の上に集まり、嵐が近いことを知らせる雲が storm clouds「嵐の雲」です。"
  },
  "open-the-curtains": {
    "src": "images/vocabulary/new/open-the-curtains.svg",
    "alt": "窓の前で左右のカーテンを引き開け、明るい日差しを部屋へ入れるイラスト。",
    "caption": "窓を覆っていた布を横へ引く動きが open the curtains「カーテンを開ける」です。"
  },
  "a-loaf-of-bread": {
    "src": "images/vocabulary/new/a-loaf-of-bread.svg",
    "alt": "焼き色のついた食パンが、切り分けられずにまな板に載っているイラスト。",
    "caption": "ひとかたまりのパンが a loaf of bread「パン一斤」です。"
  },
  "window-shopping": {
    "src": "images/vocabulary/new/window-shopping.svg",
    "alt": "二人が通りに立ち、店のショーウィンドウ越しに服を眺めているイラスト。",
    "caption": "買う物を決めず、店先の展示を見て楽しむことが window shopping「ウィンドウショッピング」です。"
  },
  "flight-attendant": {
    "src": "images/vocabulary/new/flight-attendant.svg",
    "alt": "飛行機の客室で、制服姿の乗務員が座席の客に水を運ぶイラスト。",
    "caption": "飛行機の客室で乗客を案内し、水などを届ける人が flight attendant「客室乗務員」です。"
  },
  "wash-the-windows": {
    "src": "images/vocabulary/new/wash-the-windows.svg",
    "alt": "洗剤の泡が付いた窓ガラスを、ワイパーで上から下へ洗うイラスト。",
    "caption": "水や洗剤を使って窓ガラスをきれいにすることが wash the windows「窓を洗う」です。"
  },
  "look-up-a-word": {
    "src": "images/vocabulary/new/look-up-a-word.svg",
    "alt": "開いた辞書の見出しを、虫眼鏡で探しているイラスト。",
    "caption": "分からない単語を辞書で探し、意味を確かめることが look up a word「単語を調べる」です。"
  },
  "have-a-cough": {
    "src": "images/vocabulary/new/have-a-cough.svg",
    "alt": "口を手で覆った人が、体を少し前に曲げて咳き込むイラスト。",
    "caption": "喉や胸から息が強く出て咳が続くときに have a cough「咳が出る」と言います。"
  },
  "hear-from-you": {
    "src": "images/vocabulary/new/hear-from-you.svg",
    "alt": "向こうの人から届いたメッセージを、手元のスマートフォンで読むイラスト。",
    "caption": "あなたから連絡が届くことが hear from you「あなたから連絡をもらう」です。"
  },
  "sports-day": {
    "src": "images/vocabulary/new/sports-day.svg",
    "alt": "校庭のトラックで子どもたちが走り、万国旗を掲げているイラスト。",
    "caption": "学校でかけっこなどの競技をする行事が sports day「運動会」です。"
  },
  "thick-fog": {
    "src": "images/vocabulary/new/thick-fog.svg",
    "alt": "白い霧が空港を覆い、滑走路の先にある飛行機と管制塔がぼんやりとかすむイラスト。",
    "caption": "離れたものが見えにくくなるほど濃い霧を thick fog「濃霧」と言います。"
  },
  "let-in-the-light": {
    "src": "images/vocabulary/new/let-in-the-light.svg",
    "alt": "開けた窓から日差しが入り、部屋の床を照らしているイラスト。",
    "caption": "窓を開けて日差しを室内に入れることが let in the light「光を取り入れる」です。"
  },
  "a-crust-of-bread": {
    "src": "images/vocabulary/new/a-crust-of-bread.svg",
    "alt": "鳥が薄切りパンの茶色い縁だけをついばんでいるイラスト。",
    "caption": "パンのふちにある茶色い皮の部分が a crust of bread「パンの耳」です。"
  },
  "shop-around": {
    "src": "images/vocabulary/new/shop-around.svg",
    "alt": "三軒の店の同じ靴と値札を見比べ、一番手頃な店を選ぶイラスト。",
    "caption": "いくつかの店を回り、値段や条件を比べることが shop around「いくつかの店を比べる」です。"
  },
  "direct-flight": {
    "src": "images/vocabulary/new/direct-flight.svg",
    "alt": "二つの都市を結ぶ一本の航路を飛行機が進むイラスト。",
    "caption": "目的地まで飛行機を乗り継がずに行ける便が direct flight「直行便」です。"
  },
  "clean-the-bathroom": {
    "src": "images/vocabulary/new/clean-the-bathroom.svg",
    "alt": "浴槽と洗面台がある部屋で、掃除用具を持って浴槽を磨くイラスト。",
    "caption": "浴槽や洗面台がある部屋をきれいにすることが clean the bathroom「浴室を掃除する」です。"
  },
  "memorize-new-words": {
    "src": "images/vocabulary/new/memorize-new-words.svg",
    "alt": "絵付きの単語カードを繰り返し見て覚えているイラスト。",
    "caption": "新しい単語を何度も練習して覚えることが memorize new words「新しい単語を覚える」です。"
  },
  "have-a-headache": {
    "src": "images/vocabulary/new/have-a-headache.svg",
    "alt": "眉を寄せた人がこめかみに手を当てているイラスト。",
    "caption": "頭が痛くて思わずこめかみを押さえることが have a headache「頭が痛い」です。"
  },
  "say-hello-to-someone": {
    "src": "images/vocabulary/new/say-hello-to-someone.svg",
    "alt": "話した相手が、別の家にいる家族へあいさつを伝えるイラスト。",
    "caption": "別の人に会ったとき、自分のあいさつを伝えてもらうことが say hello to someone「〜によろしく伝える」です。"
  },
  "sports-fan": {
    "src": "images/vocabulary/new/sports-fan.svg",
    "alt": "観客席でサッカーのマフラーを掲げ、チームを応援しているイラスト。",
    "caption": "試合を観戦し、選手やチームを熱心に応援する人が sports fan「スポーツファン」です。"
  },
  "freezing-cold": {
    "src": "images/vocabulary/new/freezing-cold.svg",
    "alt": "雪の降る夜、帽子とマフラーを着けた人が震えているイラスト。",
    "caption": "体が凍えそうなほど寒いことが freezing cold「凍えるような寒さ」です。"
  },
  "brush-ones-teeth": {
    "src": "images/vocabulary/new/brush-ones-teeth.svg",
    "alt": "洗面台の鏡を見ながら、泡のついた歯ブラシを口に当てて歯を磨くイラスト。",
    "caption": "歯ブラシで歯の表面を掃除することを brush one's teeth「歯を磨く」と言います。"
  },
  "spread-butter-on-bread": {
    "src": "images/vocabulary/new/spread-butter-on-bread.svg",
    "alt": "食パンの上でバターナイフを滑らせ、バターを塗り広げるイラスト。",
    "caption": "パンにバターを薄く塗り広げることが spread butter on bread「パンにバターを塗る」です。"
  },
  "be-sold-out": {
    "src": "images/vocabulary/new/be-sold-out.svg",
    "alt": "窓口に並んだ切符がなくなり、空のトレーを係員が示すイラスト。",
    "caption": "買える切符や商品がもう残っていない状態が be sold out「売り切れている」です。"
  },
  "connecting-flight": {
    "src": "images/vocabulary/new/connecting-flight.svg",
    "alt": "出発地から中継空港を経由し、別の飛行機で目的地へ向かうイラスト。",
    "caption": "途中の空港で別の便に乗り換えるとき、その先へ向かう便が connecting flight「乗り継ぎ便」です。"
  },
  "scrub-the-bathtub": {
    "src": "images/vocabulary/new/scrub-the-bathtub.svg",
    "alt": "浴槽の内側に泡が立ち、腕を伸ばした人がブラシで底をこすっているイラスト。",
    "caption": "ブラシなどで浴槽を強くこすって汚れを落とすのが scrub the bathtub「浴槽をこすり洗いする」です。"
  },
  "review-your-notes": {
    "src": "images/vocabulary/new/review-your-notes.svg",
    "alt": "机の上でノートを開き、書いた要点を指で追っているイラスト。",
    "caption": "試験前などに自分のノートをもう一度読むことが review your notes「ノートを見直す」です。"
  },
  "have-a-stomachache": {
    "src": "images/vocabulary/new/have-a-stomachache.svg",
    "alt": "学校でお腹が痛くなり、椅子に腰掛けたまま前かがみで腹部を両手で押さえるイラスト。",
    "caption": "お腹が痛い状態を have a stomachache「腹痛がある」と言います。"
  },
  "give-my-regards-to": {
    "src": "images/vocabulary/new/give-my-regards-to.svg",
    "alt": "封筒に込めたあいさつを、訪問先の家の前で母親へ渡すイラスト。",
    "caption": "直接会えない相手にも、ほかの人を通じてよろしく伝えてもらう表現が give my regards to「〜によろしくお伝えください」です。"
  },
  "team-spirit": {
    "src": "images/vocabulary/new/team-spirit.svg",
    "alt": "試合前に同じユニフォームの仲間が円陣で手を重ねるイラスト。",
    "caption": "仲間と力を合わせようとする団結心が team spirit「チームスピリット；団結心」です。"
  },
  "boiling-hot": {
    "src": "images/vocabulary/new/boiling-hot.svg",
    "alt": "強い日差しが教室に差し込み、席にいる生徒が汗をぬぐうイラスト。",
    "caption": "教室でも汗が止まらないほど暑い様子が boiling hot「うだるような暑さ」です。"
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
    "alt": "荷物を持った旅行者が、時計のある搭乗口に急いでいるイラスト。",
    "caption": "出発前に空港へ着き、目的の飛行機に乗ることが catch a flight「飛行機に間に合う」です。"
  },
  "scrub-the-sink": {
    "src": "images/vocabulary/new/scrub-the-sink.svg",
    "alt": "蛇口の下の流しに泡を立て、ブラシで排水口まわりをこすり洗いしているイラスト。",
    "caption": "流しにこびりついた汚れをこすって落とすことを scrub the sink「流しをこすり洗いする」と言います。"
  },
  "prepare-for-a-test": {
    "src": "images/vocabulary/new/prepare-for-a-test.svg",
    "alt": "二人が机を囲み、試験に備えてノートと練習問題を確認するイラスト。",
    "caption": "試験に向けて勉強や練習をしておくことが prepare for a test「試験の準備をする」です。"
  },
  "have-a-sore-throat": {
    "src": "images/vocabulary/new/have-a-sore-throat.svg",
    "alt": "つらそうな表情で首に手を添え、喉の辺りが赤く示されるイラスト。",
    "caption": "飲み込むときなどに喉が痛むことが have a sore throat「喉が痛い」です。"
  },
  "run-into-someone": {
    "src": "images/vocabulary/new/run-into-someone.svg",
    "alt": "通りで別の方向から歩いてきた旧友二人が立ち止まって手を上げるイラスト。",
    "caption": "街で旧友に思いがけず会うことが run into someone「偶然会う」です。"
  },
  "team-player": {
    "src": "images/vocabulary/new/team-player.svg",
    "alt": "味方がシュートしやすいように、同じユニフォームの選手へボールをパスするイラスト。",
    "caption": "味方がシュートしやすいようにパスを出す選手のように、チームのためを考えて行動する人が team player「チームに尽くす人」です。"
  },
  "icy-roads": {
    "src": "images/vocabulary/new/icy-roads.svg",
    "alt": "氷が張って光る路面で車のタイヤが滑っているイラスト。",
    "caption": "表面が凍って車のタイヤが滑りやすくなった道が icy roads「凍結した道路」です。"
  },
  "wash-ones-face": {
    "src": "images/vocabulary/new/wash-ones-face.svg",
    "alt": "洗面台の前で、両手ですくった水を顔に当てるイラスト。",
    "caption": "水をすくって自分の顔を洗うことが wash one's face「顔を洗う」です。"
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
    "alt": "搭乗口が閉まり、飛び去った飛行機を旅行者が見送るイラスト。",
    "caption": "搭乗に間に合わず予定していた飛行機に乗れないことが miss a flight「飛行機に乗り遅れる」です。"
  },
  "clean-the-toilet": {
    "src": "images/vocabulary/new/clean-the-toilet.svg",
    "alt": "便器の内側をブラシでこすり、周りの汚れを掃除するイラスト。",
    "caption": "便器をブラシなどで洗ってきれいにすることが clean the toilet「トイレを掃除する」です。"
  },
  "study-hard": {
    "src": "images/vocabulary/new/study-hard.svg",
    "alt": "夜遅くまで机で本とノートを開き、集中して勉強するイラスト。",
    "caption": "時間をかけ集中して一生懸命に勉強することが study hard「一生懸命勉強する」です。"
  },
  "have-a-runny-nose": {
    "src": "images/vocabulary/new/have-a-runny-nose.svg",
    "alt": "鼻水が垂れてきた子どもが、箱から取ったティッシュを鼻の下へ持っていくイラスト。",
    "caption": "鼻水が流れ出る状態を have a runny nose「鼻水が出る」と言います。"
  },
  "bump-into-someone": {
    "src": "images/vocabulary/new/bump-into-someone.svg",
    "alt": "ショッピングモールの店の前で、先生と生徒がばったり出会うイラスト。",
    "caption": "約束していなかった相手とばったり会うことが bump into someone「ばったり会う」です。"
  },
  "personal-best": {
    "src": "images/vocabulary/new/personal-best.svg",
    "alt": "走者がゴールし、自分の以前のタイムと比べて喜んでいるイラスト。",
    "caption": "自分がこれまでに出した中で最も良い記録が personal best「自己最高記録」です。"
  },
  "heavy-shower": {
    "src": "images/vocabulary/new/heavy-shower.svg",
    "alt": "激しいにわか雨で、選手がサッカー場から引き上げるイラスト。",
    "caption": "急に強く降ってきて試合が止まるようなにわか雨が heavy shower「激しいにわか雨」です。"
  },
  "wash-ones-hands": {
    "src": "images/vocabulary/new/wash-ones-hands.svg",
    "alt": "蛇口から流れる水の下で、泡立てた両手をこすり合わせるイラスト。",
    "caption": "石けんや水で自分の手を洗うことが wash one's hands「手を洗う」です。"
  },
  "a-crusty-loaf": {
    "src": "images/vocabulary/new/a-crusty-loaf.svg",
    "alt": "パン屋の台に、深い切れ目と硬そうな皮のある丸いパンが載っているイラスト。",
    "caption": "表面の皮がパリッと焼けたひとかたまりのパンが a crusty loaf「皮がパリッとしたパン」です。"
  },
  "stock-up-on": {
    "src": "images/vocabulary/new/stock-up-on.svg",
    "alt": "米の袋をたくさん買い、家の棚に積んで備えるイラスト。",
    "caption": "先々に備えて、米などをまとめて買っておくことが stock up on「〜を買いだめする」です。"
  },
  "book-a-flight": {
    "src": "images/vocabulary/new/book-a-flight.svg",
    "alt": "パソコンの画面で飛行機と日付を選び、予約を確定するイラスト。",
    "caption": "オンラインなどで航空券を予約するときに使う表現が book a flight「航空券を予約する」です。"
  },
  "clean-the-mirror": {
    "src": "images/vocabulary/new/clean-the-mirror.svg",
    "alt": "鏡に霧吹きで洗剤を吹き、布で拭いた所が光っているイラスト。",
    "caption": "鏡の汚れやくもりを拭き取ることが clean the mirror「鏡を掃除する」です。"
  },
  "learn-by-heart": {
    "src": "images/vocabulary/new/learn-by-heart.svg",
    "alt": "夜に詩を読んだ人が、本を閉じて言葉を思い出すイラスト。",
    "caption": "詩などを、本を見なくても言えるように覚えることが learn by heart「暗記する」です。"
  },
  "have-a-backache": {
    "src": "images/vocabulary/new/have-a-backache.svg",
    "alt": "前かがみの人が腰に手を当て、腰の位置に痛みの印があるイラスト。",
    "caption": "背中の下の方や腰が痛むことが have a backache「腰が痛い」です。"
  },
  "come-across-someone": {
    "src": "images/vocabulary/new/come-across-someone.svg",
    "alt": "図書館の棚の間で本を持つ二人が思いがけず顔を合わせるイラスト。",
    "caption": "図書館などで思いがけず知り合いに出会うことが come across someone「偶然出会う」です。"
  },
  "break-a-record": {
    "src": "images/vocabulary/new/break-a-record.svg",
    "alt": "走者がゴールのテープを切り、これまでの最高記録を更新するイラスト。",
    "caption": "それまでの最高記録を上回ることが break a record「記録を破る」です。"
  },
  "sudden-downpour": {
    "src": "images/vocabulary/new/sudden-downpour.svg",
    "alt": "暗い雲から急に激しい雨が降り、屋外の人の服がぬれているイラスト。",
    "caption": "突然降り出す、服がぬれるほどの土砂降りが sudden downpour「突然の土砂降り」です。"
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
    "alt": "夕方の商店街で、買い物袋をいくつも持った人が座って休んでいるイラスト。",
    "caption": "疲れるほど長い時間、買い物を楽しむことが shop till you drop「買い物を徹底的に楽しむ」です。"
  },
  "one-way-ticket": {
    "src": "images/vocabulary/new/one-way-ticket.svg",
    "alt": "出発地から目的地への矢印が一本だけ入った切符のイラスト。",
    "caption": "one-way ticket は「片道切符」という意味です。片道切符を1枚お願いします。"
  },
  "polish-the-furniture": {
    "src": "images/vocabulary/new/polish-the-furniture.svg",
    "alt": "布で木製の家具を磨く手元のイラスト。",
    "caption": "polish the furniture は「家具を磨く」という意味です。彼は毎月家具を磨きます。"
  },
  "do-research": {
    "src": "images/vocabulary/new/do-research.svg",
    "alt": "聞き取った発話の音声波形を見ながら、研究者が記録とグラフを照らし合わせるイラスト。",
    "caption": "データを集め、比較して調べることを do research「研究する」と言います。"
  },
  "have-a-toothache": {
    "src": "images/vocabulary/new/have-a-toothache.svg",
    "alt": "頬を押さえる人と痛みを示す歯のイラスト。",
    "caption": "have a toothache は「歯が痛い」という意味です。ひどい歯痛があります。"
  },
  "get-together-with-friends": {
    "src": "images/vocabulary/new/get-together-with-friends.svg",
    "alt": "友達三人が食卓を囲んで集まるイラスト。",
    "caption": "get together with friends は「友達と集まる」という意味です。私たちは毎月友達と集まる。"
  },
  "set-a-record": {
    "src": "images/vocabulary/new/set-a-record.svg",
    "alt": "走者がゴールのテープを切り、ストップウォッチと以前の記録を上回ったグラフが添えられたイラスト。",
    "caption": "競技でそれまでより優れた成績を出して新しい記録を作ることを set a record「記録を樹立する」と言います。"
  },
  "weather-conditions": {
    "src": "images/vocabulary/new/weather-conditions.svg",
    "alt": "晴れ間、雲、風、雨を並べたイラスト。",
    "caption": "weather conditions は「気象状況」という意味です。気象状況はスキーに最適だった。"
  },
  "take-a-quick-shower": {
    "src": "images/vocabulary/new/take-a-quick-shower.svg",
    "alt": "水が流れるシャワーの下にいる人と、そのそばに短い時間を示すタイマーを描いたイラスト。",
    "caption": "take a quick shower は「さっとシャワーを浴びる」。急いで身支度をするときのように、短時間で浴びることです。"
  },
  "butter-both-sides": {
    "src": "images/vocabulary/new/butter-both-sides.svg",
    "alt": "裏返したパンの両面にバターを塗るイラスト。",
    "caption": "butter both sides は「両面にバターを塗る」という意味です。サンドイッチの両面にバターを塗ってください。"
  },
  "food-court": {
    "src": "images/vocabulary/new/food-court.svg",
    "alt": "飲食店が並び共用の食卓が置かれたフードコートのイラスト。",
    "caption": "food court は「フードコート」という意味です。フードコートはとても混んでいました。"
  },
  "round-trip-ticket": {
    "src": "images/vocabulary/new/round-trip-ticket.svg",
    "alt": "行きと帰りを示す逆向きの二本の矢印が入った切符のイラスト。",
    "caption": "round-trip ticket は「往復切符」という意味です。彼女はローマまでの往復切符を買いました。"
  },
  "take-out-the-rubbish": {
    "src": "images/vocabulary/new/take-out-the-rubbish.svg",
    "alt": "玄関からごみ袋を外のごみ箱へ運び出すイラスト。",
    "caption": "take out the rubbish は「ごみを出す」という意味です。私は毎晩ごみを出します。"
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
    "alt": "公園で友達とボール遊びをするイラスト。",
    "caption": "hang out with friends は「友達と遊ぶ」という意味です。週末は友達と遊ぶ。"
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
    "alt": "湯と泡のある浴槽につかる人のイラスト。",
    "caption": "take a bath は「お風呂に入る」という意味です。彼女は寝る前にお風呂に入る。"
  },
  "go-stale": {
    "src": "images/vocabulary/new/go-stale.svg",
    "alt": "時間がたってパンが乾き、ひびとくずが出るイラスト。",
    "caption": "go stale は「古くなる、硬くなる」という意味です。パンは二日で古くなります。"
  },
  "at-the-checkout": {
    "src": "images/vocabulary/new/at-the-checkout.svg",
    "alt": "商品を置いたレジで会計をするイラスト。",
    "caption": "at the checkout は「レジで」という意味です。レジでお支払いください。"
  },
  "fly-first-class": {
    "src": "images/vocabulary/new/fly-first-class.svg",
    "alt": "機内の広い座席でくつろぐ乗客と料理のイラスト。",
    "caption": "fly first class は「ファーストクラスで飛ぶ」という意味です。彼らはパリへファーストクラスで飛びました。"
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
    "alt": "水をそばに置いて錠剤を口へ運ぶ人のイラスト。",
    "caption": "take a pill は「薬を1錠飲む」という意味です。彼女は毎朝薬を1錠飲みます。"
  },
  "spend-time-with-family": {
    "src": "images/vocabulary/new/spend-time-with-family.svg",
    "alt": "大人と子どもが家族の食卓で一緒に過ごすイラスト。",
    "caption": "spend time with family は「家族と時間を過ごす」という意味です。日曜日は家族と時間を過ごす。"
  },
  "in-good-shape": {
    "src": "images/vocabulary/new/in-good-shape.svg",
    "alt": "元気にダンベルを持ち上げる人のイラスト。",
    "caption": "in good shape は「体調が良い、調子が良い」という意味です。定期的な運動で体調が良いままでいられます。"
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
    "alt": "機内の間隔の狭い座席に並んで座る乗客のイラスト。",
    "caption": "economy class は「エコノミークラス」という意味です。私たちは去年エコノミークラスで飛びました。"
  },
  "change-the-trash-bag": {
    "src": "images/vocabulary/new/change-the-trash-bag.svg",
    "alt": "口を結んだ古いごみ袋を外に置き、新しい袋の縁を空のごみ箱にかぶせるイラスト。",
    "caption": "change the trash bag は「ごみ袋を替える」。いっぱいになった袋を外し、新しい袋を取り付けるときに使います。"
  },
  "join-a-study-group": {
    "src": "images/vocabulary/new/join-a-study-group.svg",
    "alt": "教材を広げた勉強会に別の人が加わるイラスト。",
    "caption": "join a study group は「勉強会に参加する」という意味です。昨日勉強会に参加した。"
  },
  "go-to-bed-early": {
    "src": "images/vocabulary/new/go-to-bed-early.svg",
    "alt": "夜の早い時刻にベッドへ入る人のイラスト。",
    "caption": "go to bed early は「早く寝る」という意味です。早く寝たほうがいいですよ。"
  },
  "have-a-chat-with": {
    "src": "images/vocabulary/new/have-a-chat-with.svg",
    "alt": "庭の柵越しに二人の隣人が笑顔で話し、それぞれの言葉を吹き出しで示したイラスト。",
    "caption": "have a chat with は「〜とおしゃべりする」。隣人や友人などと、気軽に話をするときに使います。"
  },
  "out-of-shape": {
    "src": "images/vocabulary/new/out-of-shape.svg",
    "alt": "階段の手前で息が上がる運動不足の人のイラスト。",
    "caption": "out of shape は「体調が悪い、運動不足で」という意味です。最近運動不足で体調が良くないです。"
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
    "alt": "窓口に向かって順に一列に並ぶ人たちのイラスト。",
    "caption": "queue up は「列に並ぶ」という意味です。人々は店の外に列を作りました。"
  },
  "take-off-time": {
    "src": "images/vocabulary/new/take-off-time.svg",
    "alt": "滑走路から上がる飛行機と離陸時刻を示す時計のイラスト。",
    "caption": "take-off time は「離陸時刻」という意味です。チケットで離陸時刻を確認してください。"
  },
  "throw-away-the-garbage": {
    "src": "images/vocabulary/new/throw-away-the-garbage.svg",
    "alt": "手を離れたごみ袋がふたの開いたごみ箱に向かうイラスト。",
    "caption": "throw away the garbage は「ごみを捨てる」という意味です。今すぐごみを捨ててください。"
  },
  "work-on-a-project": {
    "src": "images/vocabulary/new/work-on-a-project.svg",
    "alt": "二人で図面と模型を広げて取り組むイラスト。",
    "caption": "work on a project は「プロジェクトに取り組む」という意味です。私たちは今プロジェクトに取り組んでいる。"
  },
  "get-some-rest": {
    "src": "images/vocabulary/new/get-some-rest.svg",
    "alt": "昼間にベッドで体を休める人のイラスト。",
    "caption": "get some rest は「休養をとる」という意味です。今週末は休養をとってください。"
  },
  "have-a-nice-weekend": {
    "src": "images/vocabulary/new/have-a-nice-weekend.svg",
    "alt": "週末の欄を示すカレンダーの前で手を振る二人のイラスト。",
    "caption": "have a nice weekend は「良い週末を」という意味です。ご家族と良い週末を。"
  },
  "get-fit": {
    "src": "images/vocabulary/new/get-fit.svg",
    "alt": "運動を続けて元気にダンベルを持ち上げられるようになるイラスト。",
    "caption": "get fit は「体を鍛える、健康になる」という意味です。彼は今年体を鍛えたいと思っています。"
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
    "alt": "時計の下で列を作り、順番を待つ人たちのイラスト。",
    "caption": "wait in line は「列で待つ」という意味です。列で待つのが嫌いです。"
  },
  "land-at-the-airport": {
    "src": "images/vocabulary/new/land-at-the-airport.svg",
    "alt": "管制塔のそばで滑走路に降りる飛行機のイラスト。",
    "caption": "land at the airport は「空港に着陸する」という意味です。私たちは正午に空港へ着陸しました。"
  },
  "throw-out-the-trash": {
    "src": "images/vocabulary/new/throw-out-the-trash.svg",
    "alt": "結んだごみ袋をごみ箱に捨てるイラスト。",
    "caption": "throw out the trash は「ごみを捨てる」という意味です。彼は昨夜ごみを捨てました。"
  },
  "meet-a-deadline": {
    "src": "images/vocabulary/new/meet-a-deadline.svg",
    "alt": "締切の日付までに書類の提出を終えるイラスト。",
    "caption": "meet a deadline は「締め切りに間に合う」という意味です。私たちは楽に締め切りに間に合った。"
  },
  "work-too-hard": {
    "src": "images/vocabulary/new/work-too-hard.svg",
    "alt": "夜遅くまで書類に囲まれて働く疲れた人のイラスト。",
    "caption": "work too hard は「働きすぎる」という意味です。今日は働きすぎないでください。"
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
    "alt": "雨雲と雨の続く期間を示すカレンダーのイラスト。",
    "caption": "rainy season は「雨季、梅雨」という意味です。ここでは雨季は6月に始まる。"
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
    "alt": "カウンター越しにカードで支払う客のイラスト。",
    "caption": "pay at the counter は「カウンターで支払う」という意味です。カウンターで支払えます。"
  },
  "delayed-flight": {
    "src": "images/vocabulary/new/delayed-flight.svg",
    "alt": "飛行機の出発時刻があとにずれるイラスト。",
    "caption": "delayed flight は「遅れた便」という意味です。私たちの遅れた便は真夜中に出発しました。"
  },
  "put-out-the-bins": {
    "src": "images/vocabulary/new/put-out-the-bins.svg",
    "alt": "家の外にふた付きのごみ箱を並べて出すイラスト。",
    "caption": "put out the bins は「ごみ箱を出す」という意味です。月曜の夜にごみ箱を出してください。"
  },
  "miss-a-deadline": {
    "src": "images/vocabulary/new/miss-a-deadline.svg",
    "alt": "期限の日付を過ぎてから書類を提出するイラスト。",
    "caption": "miss a deadline は「締め切りに遅れる」という意味です。二度と締め切りに遅れないで。"
  },
  "eat-too-much": {
    "src": "images/vocabulary/new/eat-too-much.svg",
    "alt": "たくさんの料理を食べてお腹がいっぱいになった人のイラスト。",
    "caption": "eat too much は「食べすぎる」という意味です。昨夜は食べすぎました。"
  },
  "same-to-you": {
    "src": "images/vocabulary/new/same-to-you.svg",
    "alt": "仕事帰りの二人が、休みの日を示す同じカレンダーと日差しの絵を交わしているイラスト。",
    "caption": "same to you は「こちらこそ・あなたもね」。「よい週末を」と言われ、こちらからも同じように願うときの返事です。"
  },
  "go-to-the-gym": {
    "src": "images/vocabulary/new/go-to-the-gym.svg",
    "alt": "運動用の荷物を持ってジムへ向かう人のイラスト。",
    "caption": "go to the gym は「ジムに行く」という意味です。毎朝ジムに行きます。"
  },
  "dry-season": {
    "src": "images/vocabulary/new/dry-season.svg",
    "alt": "日差しの下で乾いた地面にひびが入り、乾燥する期間を示すイラスト。",
    "caption": "dry season は「乾季」という意味です。乾季には水が不足する。"
  },
  "dry-ones-hair": {
    "src": "images/vocabulary/new/dry-ones-hair.svg",
    "alt": "タオルを両手で持って頭の水気を拭くイラスト。",
    "caption": "dry one's hair は「髪を乾かす」という意味です。彼女はタオルで髪を乾かした。"
  },
  "slice-some-fruit": {
    "src": "images/vocabulary/new/slice-some-fruit.svg",
    "alt": "まな板の上でキウイを包丁で薄く切り、横に切ったイチゴとオレンジを並べたイラスト。",
    "caption": "slice some fruit は「果物をいくつか切る」。何種類かの果物を、サラダなどに使いやすいよう薄く切ります。"
  },
  "customer-service": {
    "src": "images/vocabulary/new/customer-service.svg",
    "alt": "店員が客の荷物について相談に応じるイラスト。",
    "caption": "customer service は「顧客サービス」という意味です。顧客サービスは素晴らしかったです。"
  },
  "cancelled-flight": {
    "src": "images/vocabulary/new/cancelled-flight.svg",
    "alt": "飛行機の横に大きなバツ印の欠航表示が出るイラスト。",
    "caption": "cancelled flight は「欠航した便」という意味です。彼らは欠航した便の払い戻しを申し出ました。"
  },
  "collect-the-rubbish": {
    "src": "images/vocabulary/new/collect-the-rubbish.svg",
    "alt": "収集員が通りに並んだごみ袋を拾い、収集車の荷台へ運んでいるイラスト。",
    "caption": "collect the rubbish は「ごみを集める」。決まった収集日に、各家庭のごみを拾い集める場面です。"
  },
  "set-a-deadline": {
    "src": "images/vocabulary/new/set-a-deadline.svg",
    "alt": "カレンダーの日付に印をつけて期限を決めるイラスト。",
    "caption": "set a deadline は「締め切りを設定する」という意味です。金曜日を締め切りにしよう。"
  },
  "lose-weight": {
    "src": "images/vocabulary/new/lose-weight.svg",
    "alt": "体重計の針が以前より軽い方へ動くイラスト。",
    "caption": "lose weight は「体重を減らす」という意味です。彼女は体重を減らしたいと思っています。"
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
    "alt": "雨が降り、傘の下の地面に水たまりがあるイラスト。",
    "caption": "wet weather は「雨模様」という意味です。雨模様で一日中家にいた。"
  },
  "blow-dry-ones-hair": {
    "src": "images/vocabulary/new/blow-dry-ones-hair.svg",
    "alt": "ドライヤーの風で髪を乾かす人のイラスト。",
    "caption": "blow-dry one's hair は「ドライヤーで髪を乾かす」という意味です。私は毎朝ドライヤーで髪を乾かす。"
  },
  "a-bowl-of-yogurt": {
    "src": "images/vocabulary/new/a-bowl-of-yogurt.svg",
    "alt": "白いヨーグルトを盛ったボウルに、はちみつが糸を引いてかかるイラスト。",
    "caption": "a bowl of yogurt は「ヨーグルト一杯」。ボウルに盛った一人分のヨーグルトを表しています。"
  },
  "customer-service-desk": {
    "src": "images/vocabulary/new/customer-service-desk.svg",
    "alt": "案内係が座る顧客サービス窓口のイラスト。",
    "caption": "customer service desk は「顧客サービス窓口」という意味です。顧客サービス窓口で尋ねてください。"
  },
  "departure-lounge": {
    "src": "images/vocabulary/new/departure-lounge.svg",
    "alt": "大きな窓から飛行機が見える空港の待合室で、乗客が荷物をそばに置いて待つイラスト。",
    "caption": "departure lounge は「出発ラウンジ」。保安検査の後など、搭乗の案内を待つ空港の待合スペースです。"
  },
  "pick-up-the-litter": {
    "src": "images/vocabulary/new/pick-up-the-litter.svg",
    "alt": "トングで落ちているごみを拾い、ごみ箱に入れるイラスト。",
    "caption": "pick up the litter は「ごみを拾う」という意味です。私たちは公園でごみを拾いました。"
  },
  "keep-a-notebook": {
    "src": "images/vocabulary/new/keep-a-notebook.svg",
    "alt": "日付ごとの仕切りがあるノートを開き、絵を添えながら新しい単語を記録するイラスト。",
    "caption": "keep a notebook は「ノートを付ける」。新しく覚えた単語などを一冊のノートに継続して記録することです。"
  },
  "gain-weight": {
    "src": "images/vocabulary/new/gain-weight.svg",
    "alt": "雪の窓辺で体重計に乗り、以前より針が右に振れた目盛りを見る人のイラスト。",
    "caption": "冬を過ごすうちに、体重計が前より重い数値を示しています。 gain weight は「体重が増える」という意味です。"
  },
  "good-to-see-you-again": {
    "src": "images/vocabulary/new/good-to-see-you-again.svg",
    "alt": "再会した二人が笑顔で手を取り合う様子を描いたイラスト。",
    "caption": "しばらく会っていなかった人と顔を合わせ、再会を喜ぶひと言です。 good to see you again は「また会えてうれしいです」という意味です。"
  },
  "do-exercise": {
    "src": "images/vocabulary/new/do-exercise.svg",
    "alt": "運動マットの上で両手のダンベルを持ち上げる人のイラスト。",
    "caption": "ダンベルを上げるなど、体を動かして運動する場面で使います。 do exercise は「運動をする」という意味です。"
  },
  "fine-weather": {
    "src": "images/vocabulary/new/fine-weather.svg",
    "alt": "雲のない空と明るい日差しの下、湖畔を歩く旅行者のイラスト。",
    "caption": "旅先の景色を明るく照らす、よく晴れた天気を表します。 fine weather は「晴天」という意味です。"
  },
  "tie-ones-shoes": {
    "src": "images/vocabulary/new/tie-ones-shoes.svg",
    "alt": "玄関で靴ひもの輪を両手で引き、結び目を作る人の手元のイラスト。",
    "caption": "玄関で輪にしたひもを引っ張り、靴が脱げないように結びます。 tie one's shoes は「靴のひもを結ぶ」という意味です。"
  },
  "top-with-berries": {
    "src": "images/vocabulary/new/top-with-berries.svg",
    "alt": "手でつまんだベリーを、ボウルに入ったヨーグルトの上に落としているイラスト。",
    "caption": "top with berries は「ベリーをのせる」。仕上げにベリーをヨーグルトやデザートの上へ置くことです。"
  },
  "ask-for-a-refund": {
    "src": "images/vocabulary/new/ask-for-a-refund.svg",
    "alt": "商品とレシートを示し、お金を戻してほしいと店員に頼む買い物客のイラスト。",
    "caption": "買った商品とレシートを店員に見せ、代金を戻してほしいと頼んでいます。 ask for a refund は「返金を求める」という意味です。"
  },
  "arrival-time": {
    "src": "images/vocabulary/new/arrival-time.svg",
    "alt": "飛行機が目的地の滑走路に着く時刻を示す時計のイラスト。",
    "caption": "飛行機が目的地に着く予定の、時計で示された時刻です。 arrival time は「到着時刻」という意味です。"
  },
  "tidy-the-desk": {
    "src": "images/vocabulary/new/tidy-the-desk.svg",
    "alt": "机の上のペンを立て、ノートを重ねて空いた場所を作る人のイラスト。",
    "caption": "ペンやノートの置き場所を整えて、机の上をすっきりさせています。 tidy the desk は「机を片づける」という意味です。"
  },
  "take-a-course": {
    "src": "images/vocabulary/new/take-a-course.svg",
    "alt": "デザイン講座で受講者が先生の見本を見ながら、机で自分の配色課題に取り組むイラスト。",
    "caption": "take a course は「講座を受ける」。授業を受けながら、ある分野を体系的に学ぶときに使います。"
  },
  "put-on-weight": {
    "src": "images/vocabulary/new/put-on-weight.svg",
    "alt": "体重が増える前と後の二つの体重計を見比べる人のイラスト。",
    "caption": "同じ人の体重を前と後で比べると、後の体重計の針が重い方を指しています。 put on weight は「太る」「体重が増える」という意味です。"
  },
  "welcome-back": {
    "src": "images/vocabulary/new/welcome-back.svg",
    "alt": "旅行かばんを持って玄関に戻った人を家族が出迎える様子のイラスト。",
    "caption": "旅行などから戻った相手に、玄関先でおかえりと声をかけています。 welcome back は「おかえりなさい」という意味です。"
  },
  "take-exercise": {
    "src": "images/vocabulary/new/take-exercise.svg",
    "alt": "年配の二人が公園のベンチのそばで腕を伸ばして体操する様子を描いたイラスト。",
    "caption": "公園で軽い体操をするなど、健康のために体を動かすことを表します。 take exercise は「運動をする」という意味です。"
  },
  "mild-weather": {
    "src": "images/vocabulary/new/mild-weather.svg",
    "alt": "春の花のそばで、強く振れない温度計と穏やかな風を示す様子を描いたイラスト。",
    "caption": "春先のように、暑さや寒さが厳しくなく過ごしやすい天気です。 mild weather は「穏やかな天気」という意味です。"
  },
  "put-on-ones-shoes": {
    "src": "images/vocabulary/new/put-on-ones-shoes.svg",
    "alt": "つま先を入れた靴のかかとを指で引き上げる人の手元のイラスト。",
    "caption": "足を靴に入れ、かかとを引き上げて靴を履いています。 put on one's shoes は「靴を履く」という意味です。"
  },
  "a-piece-of-fruit": {
    "src": "images/vocabulary/new/a-piece-of-fruit.svg",
    "alt": "出かける前に、複数の果物が入ったかごからリンゴを一個だけ手に取るイラスト。",
    "caption": "a piece of fruit は「果物一個」。リンゴやオレンジなどを、一つだけ取ったり勧めたりするときの言い方です。"
  },
  "get-a-refund": {
    "src": "images/vocabulary/new/get-a-refund.svg",
    "alt": "会計台で店員から代金を返してもらい、受け取る買い物客のイラスト。",
    "caption": "店員が代金を返し、買い物客がお金を受け取っています。 get a refund は「返金を受ける」という意味です。"
  },
  "departure-time": {
    "src": "images/vocabulary/new/departure-time.svg",
    "alt": "飛行機の離陸を示す案内と、変更前後の時計を並べた様子を描いたイラスト。",
    "caption": "出発する予定の時刻が変わり、案内の時計も新しい時刻を示しています。 departure time は「出発時刻」という意味です。"
  },
  "clear-up-the-mess": {
    "src": "images/vocabulary/new/clear-up-the-mess.svg",
    "alt": "床に散らばったおもちゃを二人で拾って箱にしまう様子を描いたイラスト。",
    "caption": "散らかっていたおもちゃを拾い、二人で箱に片づけています。 clear up the mess は「散らかったものを片づける」という意味です。"
  },
  "sign-up-for-a-class": {
    "src": "images/vocabulary/new/sign-up-for-a-class.svg",
    "alt": "授業の申込用紙にペンで記入し、受講の枠を取る人の手元のイラスト。",
    "caption": "受けたい授業を選び、申込用紙に記入して参加の枠を取っています。 sign up for a class は「クラスに申し込む」という意味です。"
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
    "alt": "初めてテニスコートに来て、コーチからラケットを受け取る人のイラスト。",
    "caption": "コーチからラケットを受け取り、新しいスポーツとしてテニスを始めます。 take up a sport は「スポーツを始める」という意味です。"
  },
  "freezing-point": {
    "src": "images/vocabulary/new/freezing-point.svg",
    "alt": "水と氷の境目に目盛りを合わせた温度計のイラスト。",
    "caption": "水が凍って氷に変わり始める温度が目盛りで示されています。 freezing point は「氷点」という意味です。"
  },
  "take-off-ones-shoes": {
    "src": "images/vocabulary/new/take-off-ones-shoes.svg",
    "alt": "玄関で片足のかかとを靴から抜いている人の足元のイラスト。",
    "caption": "玄関でかかとを引き抜き、履いていた靴を脱いでいます。 take off one's shoes は「靴を脱ぐ」という意味です。"
  },
  "squeeze-some-lemon": {
    "src": "images/vocabulary/new/squeeze-some-lemon.svg",
    "alt": "焼いた魚の上で手に持ったレモンを搾り、しずくが魚に落ちていくイラスト。",
    "caption": "squeeze some lemon は「レモンを搾る」。果実を押して果汁を出し、図のように料理に風味を加えます。"
  },
  "return-an-item": {
    "src": "images/vocabulary/new/return-an-item.svg",
    "alt": "買った箱入りの商品を店のカウンターに戻す人のイラスト。",
    "caption": "買った商品を持って店に戻り、カウンターで引き渡しています。 return an item は「商品を返品する」という意味です。"
  },
  "excess-baggage": {
    "src": "images/vocabulary/new/excess-baggage.svg",
    "alt": "空港の荷物用のはかりに置いた大きなかばんと、上限を越えた針のイラスト。",
    "caption": "手荷物の重さが許された上限を越え、追加料金の対象になっています。 excess baggage は「超過手荷物」という意味です。"
  },
  "clean-up-the-mess": {
    "src": "images/vocabulary/new/clean-up-the-mess.svg",
    "alt": "床にこぼれた飲み物と食べかすを布で拭き取る手元のイラスト。",
    "caption": "こぼした飲み物を拭き、ごみを取り除いて散らかった場所をきれいにしています。 clean up the mess は「散らかったものをきれいにする」という意味です。"
  },
  "drop-a-class": {
    "src": "images/vocabulary/new/drop-a-class.svg",
    "alt": "授業予定のうち一枠を外し、取り消したことを確認する生徒のイラスト。",
    "caption": "受講していた授業の枠を予定表から外し、今後は参加しないことにしました。 drop a class は「授業を取りやめる」という意味です。"
  },
  "go-jogging": {
    "src": "images/vocabulary/new/go-jogging.svg",
    "alt": "朝日が昇る公園の道を、運動靴で軽く走る人のイラスト。",
    "caption": "朝の公園へ出かけて、軽いペースで走る習慣を表します。 go jogging は「ジョギングに行く」という意味です。"
  },
  "part-ways": {
    "src": "images/vocabulary/new/part-ways.svg",
    "alt": "コンサート会場を出た二人が、分かれ道で互いに反対の方向へ歩き出すイラスト。",
    "caption": "part ways は「別れ別れになる」。一緒にいた人たちが別々の方向へ向かうときに使います。"
  },
  "give-up-a-sport": {
    "src": "images/vocabulary/new/give-up-a-sport.svg",
    "alt": "けがをした水泳選手がゴーグルを置き、プールを離れる様子のイラスト。",
    "caption": "けがを機に道具を置き、続けていた水泳をやめる場面です。 give up a sport は「スポーツをやめる」という意味です。"
  },
  "heat-wave": {
    "src": "images/vocabulary/new/heat-wave.svg",
    "alt": "強い日差しと高い目盛りの下で、建物から暑さの波が上る町のイラスト。",
    "caption": "厳しい暑さが続いて町を覆うとき、その現象を表します。 heat wave は「熱波」という意味です。"
  },
  "get-dressed": {
    "src": "images/vocabulary/new/get-dressed.svg",
    "alt": "朝食を終え、出かけるためにシャツを着る人のイラスト。",
    "caption": "朝食のあと、シャツを着て出かけられるよう身支度をしています。 get dressed は「服を着る」「身支度する」という意味です。"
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
    "alt": "教本を開き、自分で指の位置を確かめながらギターを練習する人のイラスト。",
    "caption": "先生につかず、教本を見ながら自分でギターを練習しています。 teach yourself は「独学する」という意味です。"
  },
  "stay-active": {
    "src": "images/vocabulary/new/stay-active.svg",
    "alt": "白髪の男性が公園を歩き、後ろに自転車と庭の手入れをする場面を描いたイラスト。",
    "caption": "stay active は「活動的に過ごす」。歩いたり、自転車に乗ったり、庭仕事をしたりして、普段から体を動かします。"
  },
  "keep-in-contact": {
    "src": "images/vocabulary/new/keep-in-contact.svg",
    "alt": "離れて暮らす二人が電話をかけ合い、連絡を保つ様子を描いたイラスト。",
    "caption": "離れたあとも、ときどき電話をかけ合って連絡を保ちます。 keep in contact は「連絡を保つ」という意味です。"
  },
  "on-the-bench": {
    "src": "images/vocabulary/new/on-the-bench.svg",
    "alt": "試合で選手がコートを走る間、控え選手がユニフォーム姿でコート脇のベンチに座るイラスト。",
    "caption": "on the bench は「ベンチにいる・控えの」。スポーツでは、選手が出場せずベンチで待機している場面にも使います。"
  },
  "cold-snap": {
    "src": "images/vocabulary/new/cold-snap.svg",
    "alt": "急な冷え込みで氷が張り、若い苗がしおれる様子を描いたイラスト。",
    "caption": "突然の冷え込みに見舞われ、若い苗がしおれています。 cold snap は「寒波」という意味です。"
  },
  "get-undressed": {
    "src": "images/vocabulary/new/get-undressed.svg",
    "alt": "寝る前にシャツを脱ぎ、ベッドのそばの椅子に置く人のイラスト。",
    "caption": "寝る支度として服を脱ぎ、ベッドのそばに置く場面です。 get undressed は「服を脱ぐ」という意味です。"
  },
  "a-ham-sandwich": {
    "src": "images/vocabulary/new/a-ham-sandwich.svg",
    "alt": "三角に切ったパンに薄いハムが挟まれ、コーヒーが並ぶ皿のイラスト。",
    "caption": "薄切りのハムをパンに挟んだサンドイッチが、コーヒーと並んでいます。 a ham sandwich は「ハムサンド」という意味です。"
  },
  "keep-the-receipt": {
    "src": "images/vocabulary/new/keep-the-receipt.svg",
    "alt": "買い物でもらったレシートを、ほかのレシートと一緒に仕切りのある引き出しへ入れるイラスト。",
    "caption": "keep the receipt は「レシートを取っておく」。返品や交換が必要になったときのために、買い物のレシートを捨てずに保管します。"
  },
  "overhead-bin": {
    "src": "images/vocabulary/new/overhead-bin.svg",
    "alt": "飛行機の座席の上に開いた収納棚へかばんを持ち上げる人のイラスト。",
    "caption": "飛行機で、座席の頭上にある棚へかばんをしまっています。 overhead bin は「頭上の収納棚」という意味です。"
  },
  "organize-the-closet": {
    "src": "images/vocabulary/new/organize-the-closet.svg",
    "alt": "クローゼットの中で服を色別にハンガーへ掛け、畳んだ服と収納箱を棚ごとに並べるイラスト。",
    "caption": "organize the closet は「クローゼットを整理する」。服や持ち物を分けて収納し、必要なものを見つけやすくします。"
  },
  "learn-from-mistakes": {
    "src": "images/vocabulary/new/learn-from-mistakes.svg",
    "alt": "失敗した組み立て方を見直してから、椅子をきちんと組み直す人のイラスト。",
    "caption": "失敗したところを見直して組み立て方を変え、次はうまくできました。 learn from mistakes は「失敗から学ぶ」という意味です。"
  },
  "quit-smoking": {
    "src": "images/vocabulary/new/quit-smoking.svg",
    "alt": "火を消したたばこを置いた灰皿のそばに、たばこに禁止印を重ねた日が続く予定表のイラスト。",
    "caption": "quit smoking は「禁煙する」。それまで吸っていたたばこをやめ、吸わない生活を続けることです。"
  },
  "stay-in-touch": {
    "src": "images/vocabulary/new/stay-in-touch.svg",
    "alt": "離れた場所にいる二人がメッセージを送り合う様子を描いたイラスト。",
    "caption": "離れたあとも、メッセージを交わして交流を続けています。 stay in touch は「連絡を取り続ける」という意味です。"
  },
  "starting-line-up": {
    "src": "images/vocabulary/new/starting-line-up.svg",
    "alt": "コーチが先発選手の札を入れ替えるサッカーの作戦板のイラスト。",
    "caption": "試合開始時から出場する選手の組み合わせをコーチが選んでいます。 starting line-up は「先発メンバー」という意味です。"
  },
  "weather-warning": {
    "src": "images/vocabulary/new/weather-warning.svg",
    "alt": "雷雲の警報を携帯で見て、外に出ず家にとどまる人のイラスト。",
    "caption": "危険な天気を知らせる警報を受け取り、外出を控えています。 weather warning は「気象警報」という意味です。"
  },
  "get-changed": {
    "src": "images/vocabulary/new/get-changed.svg",
    "alt": "仕事のジャケットを脱いで普段着に着替える人のイラスト。",
    "caption": "仕事着から普段着へ、場面に合う別の服に着替えています。 get changed は「着替える」という意味です。"
  },
  "a-packed-lunch": {
    "src": "images/vocabulary/new/a-packed-lunch.svg",
    "alt": "公園の敷物に広げた、果物とおかずの入った弁当箱のイラスト。",
    "caption": "家で用意した昼食を箱に詰め、公園へ持ってきた場面です。 a packed lunch は「弁当」という意味です。"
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
    "alt": "引き出しを開き、仕切りごとに文具を並べて整理する手元のイラスト。",
    "caption": "引き出しの仕切りを使い、文具を種類ごとに整理しています。 organize the drawers は「引き出しを整理する」という意味です。"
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
    "alt": "サッカーの前半が終わり、選手たちがベンチで得点を確認する様子を描いたイラスト。",
    "caption": "前半と後半の間の休憩中、選手たちが得点を見て話しています。 half time は「ハーフタイム」「前半終了」という意味です。"
  },
  "weather-report": {
    "src": "images/vocabulary/new/weather-report.svg",
    "alt": "テレビの画面で、解説する人の横に晴れと雨の地域が示された様子を描いたイラスト。",
    "caption": "テレビで各地の天気の情報を伝えるコーナーです。 weather report は「天気情報」という意味です。"
  },
  "put-on-clothes": {
    "src": "images/vocabulary/new/put-on-clothes.svg",
    "alt": "窓の外に雪が降る日に、コートを羽織る人のイラスト。",
    "caption": "寒い日に出かける前、暖かい服を身につけています。 put on clothes は「服を着る」という意味です。"
  },
  "a-light-lunch": {
    "src": "images/vocabulary/new/a-light-lunch.svg",
    "alt": "夏の日差しがある窓辺で、少量のサンドイッチとサラダが並ぶ皿のイラスト。",
    "caption": "暑い日に、量を控えた食べやすい昼食を選んでいます。 a light lunch は「軽い昼食」という意味です。"
  },
  "return-policy": {
    "src": "images/vocabulary/new/return-policy.svg",
    "alt": "店頭に掲げた返品の案内に、商品を戻す図と期限のカレンダーが並ぶ様子を描いたイラスト。",
    "caption": "返品できる期限や条件など、店が決めた決まりのことです。 return policy は「返品規定」という意味です。"
  },
  "emergency-exit": {
    "src": "images/vocabulary/new/emergency-exit.svg",
    "alt": "廊下の奥にある開いた扉と、走る人のマークが描かれた緑色の非常口標識のイラスト。",
    "caption": "非常時に建物から出られる扉や通路が emergency exit「非常口」です。"
  },
  "sort-out-the-papers": {
    "src": "images/vocabulary/new/sort-out-the-papers.svg",
    "alt": "散らばった書類を種類ごとに選び、別々のファイルに入れる手元のイラスト。",
    "caption": "溜まった書類を仕分けし、種類に合うファイルへ整理しています。 sort out the papers は「書類を整理する」という意味です。"
  },
  "catch-up-on": {
    "src": "images/vocabulary/new/catch-up-on.svg",
    "alt": "読めなかった本を読み進め、溜まっていた読書の予定を消化する人のイラスト。",
    "caption": "遅れていた読書を進めて、予定していたところに追いつこうとしています。 catch up on は「遅れを取り戻す」という意味です。"
  },
  "eat-a-balanced-diet": {
    "src": "images/vocabulary/new/eat-a-balanced-diet.svg",
    "alt": "主食・野菜・魚や豆が一皿にそろった食事のイラスト。",
    "caption": "主食や野菜、たんぱく源を偏らずに組み合わせた食事を取ります。 eat a balanced diet は「バランスの良い食事をする」という意味です。"
  },
  "introduce-someone-to": {
    "src": "images/vocabulary/new/introduce-someone-to.svg",
    "alt": "真ん中の人が、向かい合う二人のうち一人を手で示しながら紹介するイラスト。",
    "caption": "共通の知り合いが一人を指し示して相手に引き合わせるとき、introduce someone to は「〜を（人に）紹介する」です。"
  },
  "extra-time": {
    "src": "images/vocabulary/new/extra-time.svg",
    "alt": "得点が同じまま試合時間を使い切り、時計がさらに進むサッカーの試合のイラスト。",
    "caption": "通常の試合時間が同点で終わり、勝敗を決めるための時間が追加されています。 extra time は「延長戦」という意味です。"
  },
  "get-wet": {
    "src": "images/vocabulary/new/get-wet.svg",
    "alt": "雪解け水のくぼみに踏み込み、濃い色に濡れたスニーカーのイラスト。",
    "caption": "雪解け水で靴に水が染みるように、get wet は「濡れる」。"
  },
  "take-off-clothes": {
    "src": "images/vocabulary/new/take-off-clothes.svg",
    "alt": "脱いだシャツを両手で広げ、裾から水滴が落ちているイラスト。",
    "caption": "濡れたシャツを体から外す場面は、take off clothes「服を脱ぐ」を表しています。"
  },
  "a-quick-bite": {
    "src": "images/vocabulary/new/a-quick-bite.svg",
    "alt": "時計のそばでサンドイッチを手にしてひと口食べようとする人のイラスト。",
    "caption": "短い休憩にサンドイッチで軽く食事をする場面は、a quick bite「軽く食べること」を表しています。"
  },
  "money-back-guarantee": {
    "src": "images/vocabulary/new/money-back-guarantee.svg",
    "alt": "商品と保証書の間で、硬貨が買い手へ戻ることを示すイラスト。",
    "caption": "購入した商品を返したときにお金が戻ることを保証する場面は、money back guarantee「返金保証」を表しています。"
  },
  "life-jacket": {
    "src": "images/vocabulary/new/life-jacket.svg",
    "alt": "航空機の座席の足元にある、黄色とオレンジ色の救命胴衣のイラスト。",
    "caption": "水に落ちたとき体を浮かせるために身につける胴衣が life jacket「救命胴衣」です。"
  },
  "clear-out-the-closet": {
    "src": "images/vocabulary/new/clear-out-the-closet.svg",
    "alt": "中が空になったクローゼットと外に出した箱や服のイラスト。",
    "caption": "収納していた服や箱を外に運び出してクローゼットを空にする場面は、clear out the closet「クローゼットを空にする」を表しています。"
  },
  "get-good-grades": {
    "src": "images/vocabulary/new/get-good-grades.svg",
    "alt": "理科のフラスコが描かれた答案に丸が並ぶイラスト。",
    "caption": "理科のテストでよくできて高い評価をもらう場面は、get good grades「良い成績を取る」を表しています。"
  },
  "give-up-sweets": {
    "src": "images/vocabulary/new/give-up-sweets.svg",
    "alt": "カレンダーの一か月の枠と、斜線を引いたクッキーのイラスト。",
    "caption": "一か月のあいだ甘いお菓子を食べずに過ごす場面は、give up sweets「甘いものをやめる」を表しています。"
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
    "alt": "雨が降るなか、枝葉の広い木の下に身を寄せた二人のイラスト。",
    "caption": "雨を避けて大きな木の下に入る場面は、take shelter「雨宿りする、避難する」を表しています。"
  },
  "try-on-clothes": {
    "src": "images/vocabulary/new/try-on-clothes.svg",
    "alt": "三着の候補が並ぶ店で、ドレスを着て鏡の前に立つ人のイラスト。",
    "caption": "お店のドレスを着て見た目や着心地を確かめる場面は、try on clothes「服を試着する」を表しています。"
  },
  "lunch-break": {
    "src": "images/vocabulary/new/lunch-break.svg",
    "alt": "正午の時計の下に仕事用のパソコンと昼ごはんのお弁当が並ぶイラスト。",
    "caption": "正午になって仕事をいったん止めて昼ごはんを食べる場面は、lunch break「昼休み」を表しています。"
  },
  "fitting-room": {
    "src": "images/vocabulary/new/fitting-room.svg",
    "alt": "カーテンで仕切られ、鏡といすのある店内の小部屋のイラスト。",
    "caption": "買う前の服を着て確かめるための場面は、fitting room「試着室」を表しています。"
  },
  "jet-lag": {
    "src": "images/vocabulary/new/jet-lag.svg",
    "alt": "昼と夜を示す二つの時計と飛行機の下で疲れた顔をする旅行者のイラスト。",
    "caption": "飛行機で時計の時刻が大きく違う場所へ移り、体のリズムが追いつかない場面は、jet lag「時差ぼけ」を表しています。"
  },
  "get-rid-of-the-clutter": {
    "src": "images/vocabulary/new/get-rid-of-the-clutter.svg",
    "alt": "不要な物が入った箱と、箱の先に示されたごみ入れのイラスト。",
    "caption": "部屋にたまった不要な物を捨てる場面は、get rid of the clutter「不要な物を処分する」を表しています。"
  },
  "get-a-degree": {
    "src": "images/vocabulary/new/get-a-degree.svg",
    "alt": "角帽をかぶった人が、印の付いた学位記を手にしたイラスト。",
    "caption": "大学で課程を修了して学位記を受け取るとき、get a degree は「学位を取る」。"
  },
  "get-in-shape": {
    "src": "images/vocabulary/new/get-in-shape.svg",
    "alt": "運動を始める前と、バーベルを持ち上げてトレーニングするようになった後のイラスト。",
    "caption": "運動を始めて体を鍛える場面は、get in shape「体を引き締める」を表しています。"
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
    "alt": "雨の日も晴れの日も同じ会場に印が付いたイラスト。",
    "caption": "雨でも晴れでもイベントを予定どおり行う場面は、rain or shine「雨でも晴れでも」を表しています。"
  },
  "wear-a-jacket": {
    "src": "images/vocabulary/new/wear-a-jacket.svg",
    "alt": "仕事用のかばんを持ち、襟のある青いジャケットを着た人のイラスト。",
    "caption": "仕事へ行くときにジャケットを身につけている場面は、wear a jacket「ジャケットを着ている」を表しています。"
  },
  "a-bowl-of-soup": {
    "src": "images/vocabulary/new/a-bowl-of-soup.svg",
    "alt": "湯気の立つスープが入った一つのボウルとスプーンのイラスト。",
    "caption": "汁物を深い器に一杯盛ったものが a bowl of soup「スープ一杯」です。"
  },
  "try-it-on": {
    "src": "images/vocabulary/new/try-it-on.svg",
    "alt": "店員に差し出されたシャツと試着用の鏡のイラスト。",
    "caption": "差し出されたその服を実際に着て確かめる場面は、try it on「それを試着する」を表しています。"
  },
  "terminal-building": {
    "src": "images/vocabulary/new/terminal-building.svg",
    "alt": "飛行機と搭乗橋が並び、旅行者が行き交う空港のガラス張りターミナルのイラスト。",
    "caption": "空港で搭乗手続きや乗り降りをする建物が terminal building「ターミナルビル」です。"
  },
  "declutter-the-room": {
    "src": "images/vocabulary/new/declutter-the-room.svg",
    "alt": "物が床や家具に散らばった部屋と、棚へ整然と片づけた部屋のイラスト。",
    "caption": "部屋に散らばった物を整理して空間をすっきりさせる場面は、declutter the room「部屋を整理整頓する」を表しています。"
  },
  "graduate-from-college": {
    "src": "images/vocabulary/new/graduate-from-college.svg",
    "alt": "角帽と卒業式のガウンを身に着けた学生たちが、大学の入口で卒業を祝うイラスト。",
    "caption": "大学の課程を終えて学校を巣立つとき、graduate from college は「大学を卒業する」です。"
  },
  "stay-in-shape": {
    "src": "images/vocabulary/new/stay-in-shape.svg",
    "alt": "音楽に合わせて踊る人と、運動の習慣を示す時計のイラスト。",
    "caption": "ダンスを続けて体型や体力を保つ場面は、stay in shape「体型を保つ」を表しています。"
  },
  "what-do-you-do": {
    "src": "images/vocabulary/new/what-do-you-do.svg",
    "alt": "二人の会話の吹き出しに仕事かばんと作業用の道具が描かれたイラスト。",
    "caption": "初対面の相手にどんな仕事をしているか尋ねる場面は、what do you do「お仕事は何ですか」を表しています。"
  },
  "corner-kick": {
    "src": "images/vocabulary/new/corner-kick.svg",
    "alt": "サッカーのコーナーフラッグのすぐそばから、ゴール前に向けてボールを蹴るイラスト。",
    "caption": "フィールドの角からボールを蹴って試合を再開するときのキックが corner kick「コーナーキック」です。"
  },
  "a-break-in-the-clouds": {
    "src": "images/vocabulary/new/a-break-in-the-clouds.svg",
    "alt": "厚い雲が左右に分かれ、隙間から太陽と光がのぞくイラスト。",
    "caption": "厚い雲のあいだに空がのぞく場面は、a break in the clouds「雲の切れ間」を表しています。"
  },
  "put-on-a-coat": {
    "src": "images/vocabulary/new/put-on-a-coat.svg",
    "alt": "玄関でコートの前を開け、袖を通そうとしている人のイラスト。",
    "caption": "外へ出る前にコートを身につける場面は、put on a coat「コートを着る」を表しています。"
  },
  "make-some-soup": {
    "src": "images/vocabulary/new/make-some-soup.svg",
    "alt": "野菜を鍋に入れ、湯気の立つスープを煮ているイラスト。",
    "caption": "野菜を鍋で煮込んでスープを作る場面は、make some soup「スープを作る」を表しています。"
  },
  "fit-well": {
    "src": "images/vocabulary/new/fit-well.svg",
    "alt": "腰や脚の長さが合ったジーンズをはき、サイズが合う印が付いた人のイラスト。",
    "caption": "ジーンズの腰回りや丈がちょうどよく合う場面は、fit well「(サイズが)よく合う」を表しています。"
  },
  "on-the-runway": {
    "src": "images/vocabulary/new/on-the-runway.svg",
    "alt": "中央に白い破線がある滑走路の上で、離陸を待つ飛行機のイラスト。",
    "caption": "飛行機が離着陸するための舗装路上にいる様子が on the runway「滑走路で」です。"
  },
  "make-room-for": {
    "src": "images/vocabulary/new/make-room-for.svg",
    "alt": "棚の物を寄せ、新しい箱が入る隙間ができたことを示すイラスト。",
    "caption": "箱を置けるよう棚の物を動かして場所を空ける場面は、make room for「ための場所を空ける」を表しています。"
  },
  "go-to-college": {
    "src": "images/vocabulary/new/go-to-college.svg",
    "alt": "かばんを持った学生が、柱と階段のある大学の建物へ向かうイラスト。",
    "caption": "学生が大学へ通う場面は、go to college「大学に行く」を表しています。"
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
    "alt": "ラケットで黄色いボールを打ち、ネットの向こうへ飛ばした人のイラスト。",
    "caption": "ラケットでボールを打つ場面は、hit the ball「ボールを打つ」を表しています。"
  },
  "a-bolt-from-the-blue": {
    "src": "images/vocabulary/new/a-bolt-from-the-blue.svg",
    "alt": "晴れた空に突然稲妻が走り、手にした知らせに驚く人のイラスト。",
    "caption": "晴天にいきなり稲妻が落ちるような、思いがけない知らせが a bolt from the blue「青天の霹靂」です。"
  },
  "look-in-the-mirror": {
    "src": "images/vocabulary/new/look-in-the-mirror.svg",
    "alt": "鏡に映った自分の顔を見てほほえむ人のイラスト。",
    "caption": "鏡をのぞいて自分の姿を見る場面は、look in the mirror「鏡を見る」を表しています。"
  },
  "stir-the-soup": {
    "src": "images/vocabulary/new/stir-the-soup.svg",
    "alt": "鍋のスープに木べらを入れ、輪を描くように回してかき混ぜるイラスト。",
    "caption": "鍋の中で木べらを回してスープを混ぜることが stir the soup「スープをかき混ぜる」です。"
  },
  "fit-like-a-glove": {
    "src": "images/vocabulary/new/fit-like-a-glove.svg",
    "alt": "肩と腰に無理なく沿ったドレスに、ぴったり合う印が付いたイラスト。",
    "caption": "ドレスが体にぴったり合う場面は、fit like a glove「ぴったり合う」を表しています。"
  },
  "airport-shuttle": {
    "src": "images/vocabulary/new/airport-shuttle.svg",
    "alt": "飛行機の案内板がある空港から、市街地へ向かう小型バスのイラスト。",
    "caption": "空港と市街地を結ぶ送迎便に乗る場面は、airport shuttle「空港シャトル」を表しています。"
  },
  "find-a-place-for": {
    "src": "images/vocabulary/new/find-a-place-for.svg",
    "alt": "古い本を積んだ山から、棚に見つけた空き場所へ矢印が伸びるイラスト。",
    "caption": "古い本を収められる場所を見つける場面は、find a place for「の置き場所を見つける」を表しています。"
  },
  "apply-to-a-school": {
    "src": "images/vocabulary/new/apply-to-a-school.svg",
    "alt": "署名した願書が学校へ送られることを示すイラスト。",
    "caption": "入学を希望する学校へ願書を出す場面は、apply to a school「学校に出願する」を表しています。"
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
    "alt": "足を振り出した人の前でサッカーボールが勢いよく飛ぶイラスト。",
    "caption": "足でボールを蹴る場面は、kick the ball「ボールを蹴る」を表しています。"
  },
  "fair-weather-friend": {
    "src": "images/vocabulary/new/fair-weather-friend.svg",
    "alt": "晴れの日は並んでいた友人が、雨の日に一人を置いて去るイラスト。",
    "caption": "都合のよい間だけ付き合い、困ったときには離れていく場面は、fair-weather friend「都合のいい友人」を表しています。"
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
    "alt": "空港行きの大型バスと運行時刻を示す時計のイラスト。",
    "caption": "定期的に走る空港バスに乗る場面は、airport bus「空港バス」を表しています。"
  },
  "put-in-order": {
    "src": "images/vocabulary/new/put-in-order.svg",
    "alt": "ばらばらだった工具を、輪郭の目印に合わせて工具板に並べるイラスト。",
    "caption": "散らばっていた工具を種類ごとに決まった位置に置くとき、put in order は「整理する」。"
  },
  "be-absent-from-class": {
    "src": "images/vocabulary/new/be-absent-from-class.svg",
    "alt": "授業中の教室で中央の席だけが空いているイラスト。",
    "caption": "教室の自分の席に来ず、授業を欠席する場面は、be absent from class「授業を欠席する」を表しています。"
  },
  "bend-over": {
    "src": "images/vocabulary/new/bend-over.svg",
    "alt": "腰から上体を前に倒して、床近くの箱へ手を伸ばす人のイラスト。",
    "caption": "腰を曲げて前かがみになる場面は、bend over「かがむ」を表しています。"
  },
  "tell-me-about-yourself": {
    "src": "images/vocabulary/new/tell-me-about-yourself.svg",
    "alt": "面接官が手を差し出して、向かいに座る人に自分のことを話すよう促すイラスト。",
    "caption": "面接などで相手に自分のことを話してもらうとき、tell me about yourself は「自己紹介してください」。"
  },
  "catch-the-ball": {
    "src": "images/vocabulary/new/catch-the-ball.svg",
    "alt": "飛んできたボールを片手で受け止める人のイラスト。",
    "caption": "飛んできたボールを片手で捕る場面は、catch the ball「ボールを捕る」を表しています。"
  },
  "raining-cats-and-dogs": {
    "src": "images/vocabulary/new/raining-cats-and-dogs.svg",
    "alt": "夜の街で激しい雨が降り、傘の周りや大きな水たまりにしぶきが上がるイラスト。",
    "caption": "傘の周りではね返るほど猛烈に雨が降る様子を、raining cats and dogs で「土砂降り」と表します。"
  },
  "fix-ones-hair": {
    "src": "images/vocabulary/new/fix-ones-hair.svg",
    "alt": "鏡の前でくしを髪に当てている人のイラスト。",
    "caption": "出かける前にくしで髪を整える場面は、fix one's hair「髪を整える」を表しています。"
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
    "alt": "空港のカウンターで、荷札付きのスーツケースがベルトへ運ばれるイラスト。",
    "caption": "航空会社のカウンターで手荷物を預ける場面は、check your bags「荷物を預ける」を表しています。"
  },
  "keep-in-order": {
    "src": "images/vocabulary/new/keep-in-order.svg",
    "alt": "色別に並べた書類の列に、使い終えたファイルを元の場所へ戻すイラスト。",
    "caption": "使った書類を元の場所に戻し、いつも整った状態にしておくことが keep in order「整頓しておく」です。"
  },
  "be-late-for-class": {
    "src": "images/vocabulary/new/be-late-for-class.svg",
    "alt": "授業中の黒板のそばへ、時刻を過ぎてから入ってくる生徒のイラスト。",
    "caption": "授業の開始時刻に間に合わず、あとから教室に入る場面は、be late for class「授業に遅れる」を表しています。"
  },
  "stretch-your-legs": {
    "src": "images/vocabulary/new/stretch-your-legs.svg",
    "alt": "車で座っていた人が、車を降りて公園の小道を歩き始めるイラスト。",
    "caption": "長く座ったあとに立ち上がって少し歩くことを、stretch your legs で「脚を伸ばす」「少し歩いて体をほぐす」と表します。"
  },
  "call-me-by-my-first-name": {
    "src": "images/vocabulary/new/call-me-by-my-first-name.svg",
    "alt": "自己紹介の名札から先頭の名前だけを選び、相手に伝えるイラスト。",
    "caption": "自己紹介で、名字を使わず下の名前で呼んでほしいと頼む場面は、call me by my first name「下の名前で呼んでください」を表しています。"
  },
  "throw-the-ball": {
    "src": "images/vocabulary/new/throw-the-ball.svg",
    "alt": "腕を振ってボールを投げ、離れた相手に届く様子のイラスト。",
    "caption": "友達へ向かって手でボールを投げる場面は、throw the ball「ボールを投げる」を表しています。"
  },
  "get-caught-in-the-rain": {
    "src": "images/vocabulary/new/get-caught-in-the-rain.svg",
    "alt": "傘を持たず歩いていた人が急な雨で濡れるイラスト。",
    "caption": "外にいるあいだに急な雨に降られる場面は、get caught in the rain「雨に降られる」を表しています。"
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
    "alt": "同じデザインの服を大きいサイズから一回り小さいサイズへ替えるイラスト。",
    "caption": "今の服より一つ小さいサイズを選ぶ場面は、size down「サイズを小さくする」を表しています。"
  },
  "baggage-allowance": {
    "src": "images/vocabulary/new/baggage-allowance.svg",
    "alt": "重量計に載せたスーツケースの横に許容量内の印が付いたイラスト。",
    "caption": "飛行機で運べる手荷物の重さの上限を確かめる場面は、baggage allowance「手荷物の許容量」を表しています。"
  },
  "a-place-for-everything": {
    "src": "images/vocabulary/new/a-place-for-everything.svg",
    "alt": "棚の区画ごとに別の小物が決まった場所に収まっているイラスト。",
    "caption": "物ごとに決まった置き場所を作る場面は、a place for everything「何にでも定位置」を表しています。"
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
    "alt": "職場で名札の名前とは別の呼び名で呼ばれ、振り向く人のイラスト。",
    "caption": "職場で本名とは違うあだ名を使う場面は、go by a nickname「あだ名で通す」を表しています。"
  },
  "pass-the-ball": {
    "src": "images/vocabulary/new/pass-the-ball.svg",
    "alt": "同じ色のユニフォームを着た選手同士がボールを渡すイラスト。",
    "caption": "味方に向けてボールをパスする場面は、pass the ball「ボールをパスする」を表しています。"
  },
  "pour-down": {
    "src": "images/vocabulary/new/pour-down.svg",
    "alt": "厚い雲から雨が激しく落ち、傘や水たまりを打つイラスト。",
    "caption": "強い雨が勢いよく降り続く場面は、pour down「激しく降る」を表しています。"
  },
  "clean-ones-face": {
    "src": "images/vocabulary/new/clean-ones-face.svg",
    "alt": "洗面台の前で、布を頬に当てて顔を拭く人のイラスト。",
    "caption": "寝る前に顔を拭いて清潔にする場面は、clean one's face「顔をきれいにする」を表しています。"
  },
  "salad-dressing": {
    "src": "images/vocabulary/new/salad-dressing.svg",
    "alt": "ボトルからとろりとしたドレッシングをサラダの葉に注ぐイラスト。",
    "caption": "野菜にかけて風味をつける調味料が salad dressing「サラダドレッシング」です。"
  },
  "in-my-size": {
    "src": "images/vocabulary/new/in-my-size.svg",
    "alt": "店で自分の体幅に合うシャツを選ぶ人のイラスト。",
    "caption": "in my size は「私に合うサイズで」。"
  },
  "lost-and-found": {
    "src": "images/vocabulary/new/lost-and-found.svg",
    "alt": "遺失物の札がついたかばんや財布が並ぶ窓口で、係員が落とし主に傘を返すイラスト。",
    "caption": "落とし物を預かり、持ち主に返す窓口が lost and found「遺失物取扱所」です。"
  },
  "store-the-boxes": {
    "src": "images/vocabulary/new/store-the-boxes.svg",
    "alt": "屋根裏の床に段ボール箱を並べた様子のイラスト。",
    "caption": "store the boxes は「箱を保管する」。"
  },
  "open-your-textbook": {
    "src": "images/vocabulary/new/open-your-textbook.svg",
    "alt": "授業の机で、両手で教科書を開いていくイラスト。",
    "caption": "授業で指定されたページを見られるように本を開くとき、open your textbook は「教科書を開く」。"
  },
  "break-a-leg": {
    "src": "images/vocabulary/new/break-a-leg.svg",
    "alt": "舞台に立つ出演者に星の吹き出しで声援を送る人のイラスト。",
    "caption": "break a leg は「舞台などで相手の成功を祈る」。"
  },
  "be-named-after": {
    "src": "images/vocabulary/new/be-named-after.svg",
    "alt": "祖父と孫の肖像に同じ印を添えた様子のイラスト。",
    "caption": "be named after は「人などにちなんで名づけられる」。"
  },
  "miss-a-goal": {
    "src": "images/vocabulary/new/miss-a-goal.svg",
    "alt": "サッカーボールがゴール枠の上を外れるところのイラスト。",
    "caption": "miss a goal は「シュートを外す」。"
  },
  "cloud-over": {
    "src": "images/vocabulary/new/cloud-over.svg",
    "alt": "晴れ間のある空が厚い雲に覆われていく様子のイラスト。",
    "caption": "cloud over は「曇ってくる」。"
  },
  "make-breakfast": {
    "src": "images/vocabulary/new/make-breakfast.svg",
    "alt": "朝日が差す台所で卵を焼く人のイラスト。",
    "caption": "make breakfast は「朝食を作る」。"
  },
  "a-side-salad": {
    "src": "images/vocabulary/new/a-side-salad.svg",
    "alt": "主菜の大皿の横に、緑の野菜を盛った小さなサラダ皿が添えられたイラスト。",
    "caption": "メイン料理に添えて出される小皿のサラダが a side salad「付け合わせのサラダ」です。"
  },
  "what-size": {
    "src": "images/vocabulary/new/what-size.svg",
    "alt": "大きさが異なるシャツを前にサイズを尋ねる場面のイラスト。",
    "caption": "what size は「どのサイズ」。"
  },
  "board-the-plane": {
    "src": "images/vocabulary/new/board-the-plane.svg",
    "alt": "スーツケースを持って搭乗階段を上がる人のイラスト。",
    "caption": "board the plane は「飛行機に搭乗する」。"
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
    "alt": "サッカーで痛めた足首に包帯を巻いた様子のイラスト。",
    "caption": "sprain an ankle は「足首を捻挫する」。"
  },
  "grow-up-in": {
    "src": "images/vocabulary/new/grow-up-in.svg",
    "alt": "同じ小さな町で子どもから成長する様子のイラスト。",
    "caption": "grow up in は「その場所で育つ」。"
  },
  "make-a-save": {
    "src": "images/vocabulary/new/make-a-save.svg",
    "alt": "ゴール前のキーパーが飛んできたボールを止めるところのイラスト。",
    "caption": "make a save は「シュートを防ぐ」。"
  },
  "freeze-over": {
    "src": "images/vocabulary/new/freeze-over.svg",
    "alt": "池の水面全体がひび模様のある氷で覆われた様子のイラスト。",
    "caption": "freeze over は「水面が凍結する」。"
  },
  "have-breakfast": {
    "src": "images/vocabulary/new/have-breakfast.svg",
    "alt": "時計のある食卓で二人が朝食をとる様子のイラスト。",
    "caption": "have breakfast は「朝食をとる」。"
  },
  "add-some-croutons": {
    "src": "images/vocabulary/new/add-some-croutons.svg",
    "alt": "手でつまんだ角切りのこんがりしたパンを、サラダの上に落とすイラスト。",
    "caption": "サラダやスープに角切りの焼いたパンを足すとき、add some croutons は「クルトンを加える」。"
  },
  "medium-size": {
    "src": "images/vocabulary/new/medium-size.svg",
    "alt": "小中大のシャツのうち中央の一枚を選んだ様子のイラスト。",
    "caption": "medium size は「中くらいのサイズ」。"
  },
  "wait-at-the-gate": {
    "src": "images/vocabulary/new/wait-at-the-gate.svg",
    "alt": "飛行機が見える搭乗口の前で乗客が待っている様子のイラスト。",
    "caption": "wait at the gate は「搭乗口で待つ」。"
  },
  "move-the-furniture": {
    "src": "images/vocabulary/new/move-the-furniture.svg",
    "alt": "二人でソファを押して移動するところのイラスト。",
    "caption": "move the furniture は「家具を動かす」。"
  },
  "work-in-pairs": {
    "src": "images/vocabulary/new/work-in-pairs.svg",
    "alt": "机を挟んで二人一組で課題に取り組む生徒たちのイラスト。",
    "caption": "work in pairs は「ペアで活動する」。"
  },
  "twist-your-ankle": {
    "src": "images/vocabulary/new/twist-your-ankle.svg",
    "alt": "階段の段差で靴を履いた足が横にひねられるところのイラスト。",
    "caption": "twist your ankle は「足首をひねる」。"
  },
  "be-born-and-raised": {
    "src": "images/vocabulary/new/be-born-and-raised.svg",
    "alt": "同じ町を背景に、赤ちゃんから子ども、成人へと成長していく一人のイラスト。",
    "caption": "一つの町で生まれて、そのまま育ったことを be born and raised「生まれも育ちも〜」で表します。"
  },
  "fair-play": {
    "src": "images/vocabulary/new/fair-play.svg",
    "alt": "サッカーの対戦相手同士が握手を交わす様子のイラスト。",
    "caption": "fair play は「公正に競技すること」。"
  },
  "be-rained-off": {
    "src": "images/vocabulary/new/be-rained-off.svg",
    "alt": "雨が降るサッカー場に中止の印が出る様子のイラスト。",
    "caption": "be rained off は「雨で中止になる」。"
  },
  "eat-breakfast": {
    "src": "images/vocabulary/new/eat-breakfast.svg",
    "alt": "朝日が差す食卓で一人が卵とトーストを食べるところのイラスト。",
    "caption": "eat breakfast は「朝食を食べる」。"
  },
  "a-hearty-soup": {
    "src": "images/vocabulary/new/a-hearty-soup.svg",
    "alt": "肉やじゃがいも、にんじんなどの具がたくさん入った湯気の立つスープのイラスト。",
    "caption": "肉や野菜の具が充実していて食べごたえのあるスープが a hearty soup「具だくさんのスープ」です。"
  },
  "shoe-size": {
    "src": "images/vocabulary/new/shoe-size.svg",
    "alt": "靴の長さを目盛り付きの定規で測る様子のイラスト。",
    "caption": "shoe size は「靴のサイズ」。"
  },
  "have-a-layover": {
    "src": "images/vocabulary/new/have-a-layover.svg",
    "alt": "二つの便の間に空港の座席で待つ乗客のイラスト。",
    "caption": "have a layover は「乗り継ぎで待つ」。"
  },
  "change-the-pillowcases": {
    "src": "images/vocabulary/new/change-the-pillowcases.svg",
    "alt": "ベッドの上で、枕に新しいカバーをかぶせ、外したカバーを脇に置いたイラスト。",
    "caption": "使ったカバーを外して別のカバーを枕にかぶせることが change the pillowcases「枕カバーを替える」です。"
  },
  "correct-mistakes": {
    "src": "images/vocabulary/new/correct-mistakes.svg",
    "alt": "答案の間違った行に訂正を書き込むところのイラスト。",
    "caption": "correct mistakes は「間違いを直す」。"
  },
  "cut-your-finger": {
    "src": "images/vocabulary/new/cut-your-finger.svg",
    "alt": "まな板の上で料理をしていた人が、切り傷のついた指を確認するイラスト。",
    "caption": "包丁などで誤って指に切り傷を作ることが cut your finger「指を切る」です。"
  },
  "work-as-a-teacher": {
    "src": "images/vocabulary/new/work-as-a-teacher.svg",
    "alt": "黒板を指して生徒に授業をする教師のイラスト。",
    "caption": "work as a teacher は「教師として働く」。"
  },
  "cheer-for-a-team": {
    "src": "images/vocabulary/new/cheer-for-a-team.svg",
    "alt": "観客席から旗と声援を送ってチームを応援する人たちのイラスト。",
    "caption": "cheer for a team は「声援を送ってチームを応援する」。"
  },
  "the-sun-comes-out": {
    "src": "images/vocabulary/new/the-sun-comes-out.svg",
    "alt": "雨雲が去って日が差すようになった空のイラスト。",
    "caption": "the sun comes out は「雲の間から日が出る」。"
  },
  "skip-breakfast": {
    "src": "images/vocabulary/new/skip-breakfast.svg",
    "alt": "朝の食卓の皿に手を付けずかばんを持って出る人のイラスト。",
    "caption": "skip breakfast は「朝食を抜く」。"
  },
  "cook-the-pasta": {
    "src": "images/vocabulary/new/cook-the-pasta.svg",
    "alt": "湯を沸かした鍋でパスタをゆでている様子のイラスト。",
    "caption": "cook the pasta は「パスタをゆでる」。"
  },
  "cash-or-card": {
    "src": "images/vocabulary/new/cash-or-card.svg",
    "alt": "レジで現金とカードの二つの支払い方法を示す様子のイラスト。",
    "caption": "cash or card は「現金かカードか」。"
  },
  "transfer-to-another-flight": {
    "src": "images/vocabulary/new/transfer-to-another-flight.svg",
    "alt": "空港で次の搭乗口へ移動する乗り継ぎ客のイラスト。",
    "caption": "transfer to another flight は「別の便に乗り換える」。"
  },
  "wash-the-sheets": {
    "src": "images/vocabulary/new/wash-the-sheets.svg",
    "alt": "大きなシーツを洗濯機に入れて洗うところのイラスト。",
    "caption": "wash the sheets は「シーツを洗う」。"
  },
  "check-answers": {
    "src": "images/vocabulary/new/check-answers.svg",
    "alt": "先生が黒板に示した答えに目を向け、手元の解答と照らし合わせるイラスト。",
    "caption": "自分の解答を正解と照らし合わせることが check answers「答えを確認する」です。"
  },
  "burn-your-hand": {
    "src": "images/vocabulary/new/burn-your-hand.svg",
    "alt": "熱いフライパンに触れた手を引っ込めるところのイラスト。",
    "caption": "burn your hand は「手をやけどする」。"
  },
  "study-at-university": {
    "src": "images/vocabulary/new/study-at-university.svg",
    "alt": "柱の並ぶ大学の建物を背に本を読む学生のイラスト。",
    "caption": "study at university は「大学で学ぶ」。"
  },
  "support-a-team": {
    "src": "images/vocabulary/new/support-a-team.svg",
    "alt": "予定表と応援マフラーを手に同じチームを継続して応援する人のイラスト。",
    "caption": "support a team は「チームを継続して応援する」。"
  },
  "in-the-rain": {
    "src": "images/vocabulary/new/in-the-rain.svg",
    "alt": "傘をさして雨の中を歩く人のイラスト。",
    "caption": "in the rain は「雨の中で」。"
  },
  "grab-a-bite": {
    "src": "images/vocabulary/new/grab-a-bite.svg",
    "alt": "教室へ行く前にサンドイッチを手に取る人のイラスト。",
    "caption": "grab a bite は「軽く食事をする」。"
  },
  "boil-some-rice": {
    "src": "images/vocabulary/new/boil-some-rice.svg",
    "alt": "ふたをした鍋で蒸気を立てながらご飯を炊く様子のイラスト。",
    "caption": "boil some rice は「ご飯を炊く」。"
  },
  "credit-card": {
    "src": "images/vocabulary/new/credit-card.svg",
    "alt": "カードで買い物をして支払いが後日になる仕組みを示す様子のイラスト。",
    "caption": "credit card は「後払いで買い物ができるクレジットカード」。"
  },
  "hail-a-taxi": {
    "src": "images/vocabulary/new/hail-a-taxi.svg",
    "alt": "通りで腕を上げ黄色いタクシーを止める人のイラスト。",
    "caption": "hail a taxi は「通りで手を上げてタクシーを止める」。"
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
    "alt": "ドアの縁に頭をぶつけて手を上げる人のイラスト。",
    "caption": "hit your head は「頭をぶつける」。"
  },
  "major-in-economics": {
    "src": "images/vocabulary/new/major-in-economics.svg",
    "alt": "大学の教室で、硬貨の図と価格のグラフを見ながらノートを取る学生のイラスト。",
    "caption": "大学で物価や市場の仕組みを学ぶように、major in economics は「経済学を専攻する」。"
  },
  "no-pain-no-gain": {
    "src": "images/vocabulary/new/no-pain-no-gain.svg",
    "alt": "練習で汗をかいた先にトロフィーがある様子のイラスト。",
    "caption": "no pain, no gain は「苦労なしに成果はない」。"
  },
  "in-the-sun": {
    "src": "images/vocabulary/new/in-the-sun.svg",
    "alt": "日の光が当たる場所で眠る猫のイラスト。",
    "caption": "in the sun は「日なたで」。"
  },
  "have-a-quick-bite": {
    "src": "images/vocabulary/new/have-a-quick-bite.svg",
    "alt": "時計を気にしながらサンドイッチを手早く食べる人のイラスト。",
    "caption": "have a quick bite は「手早く軽いものを食べる」。"
  },
  "drain-the-pasta": {
    "src": "images/vocabulary/new/drain-the-pasta.svg",
    "alt": "流しの上で、ざるに残ったスパゲッティの下から湯が流れ落ちるイラスト。",
    "caption": "ゆでた麺をざるに入れて余分な湯を落とす動作が drain the pasta「パスタの湯を切る」です。"
  },
  "debit-card": {
    "src": "images/vocabulary/new/debit-card.svg",
    "alt": "カードの支払いが銀行口座から引かれる仕組みを示す様子のイラスト。",
    "caption": "debit card は「支払い時に口座から引き落とすデビットカード」。"
  },
  "call-a-taxi": {
    "src": "images/vocabulary/new/call-a-taxi.svg",
    "alt": "電話をかけてタクシーを呼ぶ場面のイラスト。",
    "caption": "call a taxi は「タクシーを電話などで呼ぶ」。"
  },
  "put-on-the-duvet-cover": {
    "src": "images/vocabulary/new/put-on-the-duvet-cover.svg",
    "alt": "ベッドの布団に大きなカバーを掛ける人のイラスト。",
    "caption": "put on the duvet cover は「布団カバーを掛ける」。"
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
    "alt": "仕事の書類の誤りに気づいてすぐに印を付ける人のイラスト。",
    "caption": "on the ball は「注意深く仕事の要点にすぐ気づく」。"
  },
  "in-the-shade": {
    "src": "images/vocabulary/new/in-the-shade.svg",
    "alt": "日差しのある外で木陰に入って休む二人のイラスト。",
    "caption": "in the shade は「日陰で」。"
  },
  "make-coffee": {
    "src": "images/vocabulary/new/make-coffee.svg",
    "alt": "ドリッパーでコーヒーを落とし、横にカップを並べたイラスト。",
    "caption": "make coffee は「コーヒーを入れる」。豆に湯を注いで皆の分を用意する場面です。"
  },
  "a-bowl-of-rice": {
    "src": "images/vocabulary/new/a-bowl-of-rice.svg",
    "alt": "茶碗に山盛りの白いご飯が入り、その脇に箸が置かれたイラスト。",
    "caption": "茶碗一杯に盛った白いご飯は a bowl of rice「ご飯一杯」。"
  },
  "gift-card": {
    "src": "images/vocabulary/new/gift-card.svg",
    "alt": "リボンのついたカードを差し出す手と受け取る手のイラスト。",
    "caption": "gift card は「ギフトカード」。贈り物として渡し、受け取った人が買い物に使います。"
  },
  "taxi-fare": {
    "src": "images/vocabulary/new/taxi-fare.svg",
    "alt": "タクシーの横にメーターと積み重ねた硬貨があるイラスト。",
    "caption": "taxi fare は「タクシー代」。タクシーに乗ったときに払う料金です。"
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
    "alt": "ソファに座った人が小説を広げ、横に時計があるイラスト。",
    "caption": "in my free time は「暇なときに」。予定のない時間を使って小説を読みます。"
  },
  "drop-the-ball": {
    "src": "images/vocabulary/new/drop-the-ball.svg",
    "alt": "机の書類を床に落とし、困った顔をした人のイラスト。",
    "caption": "drop the ball は「失敗する、へまをする」。任されていた仕事で失敗した場面を表します。"
  },
  "a-sunny-day": {
    "src": "images/vocabulary/new/a-sunny-day.svg",
    "alt": "青空の太陽が公園を照らし、木の葉が風に舞うイラスト。",
    "caption": "a sunny day は「晴れた日」。日差しのある気持ちのよい日に使う表現です。"
  },
  "brew-a-pot-of-coffee": {
    "src": "images/vocabulary/new/brew-a-pot-of-coffee.svg",
    "alt": "コーヒーメーカーで大きなポットにコーヒーを落とすイラスト。",
    "caption": "brew a pot of coffee は「コーヒーをポットでいれる」。コーヒーを一杯ずつではなく、ポットにまとめていれます。"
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
    "alt": "歩道のタクシー乗り場の標識の横に車が並ぶイラスト。",
    "caption": "taxi stand は「タクシー乗り場」。タクシーが待機し、乗客が乗り込む場所です。"
  },
  "put-up-the-curtains": {
    "src": "images/vocabulary/new/put-up-the-curtains.svg",
    "alt": "窓の上のカーテンレールに布を掛けているイラスト。",
    "caption": "put up the curtains は「カーテンを取り付ける」。カーテンをレールに取り付ける動作です。"
  },
  "try-again": {
    "src": "images/vocabulary/new/try-again.svg",
    "alt": "組み立てに失敗した人が別の部品でやり直すイラスト。",
    "caption": "try again は「もう一度やってみる」。一度うまくいかなかったことに再挑戦するときの言い方です。"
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
    "alt": "ネットを越えてボールが相手側のコートに入ったイラスト。",
    "caption": "the ball is in your court は「次はあなたの番だ」。ボールを渡した側が、相手の返事や行動を待つときに使います。"
  },
  "in-spring": {
    "src": "images/vocabulary/new/in-spring.svg",
    "alt": "春の日差しの下で、芽吹いた木のそばに色とりどりの花が咲くイラスト。",
    "caption": "花が咲き若葉が出る季節に何かをするなら、in spring は「春に」。"
  },
  "drink-coffee": {
    "src": "images/vocabulary/new/drink-coffee.svg",
    "alt": "コーヒーカップを口元に運んで一口飲む人のイラスト。",
    "caption": "drink coffee は「コーヒーを飲む」。いれたコーヒーを飲む動作を表します。"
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
    "alt": "二人の乗客が同じタクシーの後部座席に座るイラスト。",
    "caption": "share a taxi は「タクシーを相乗りする」。同じ目的地へ向かうときなどに一台のタクシーに同乗します。"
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
    "alt": "片目の周りに紫のあざができた人のイラスト。",
    "caption": "have a black eye は「目の周りにあざがある」。試合中にぶつかったあとなど、目の周囲にできたあざを指します。"
  },
  "get-to-know-someone": {
    "src": "images/vocabulary/new/get-to-know-someone.svg",
    "alt": "パーティーで初めて話す二人のイラスト。",
    "caption": "get to know someone は「〜と知り合う」。話をする中で相手のことを少しずつ知る場面です。"
  },
  "play-ball": {
    "src": "images/vocabulary/new/play-ball.svg",
    "alt": "二人が協力して棚の両側を支え、組み立てるイラスト。",
    "caption": "play ball は「協力する、話に乗る」。ここでは球技ではなく、相手の提案に応じて協力する意味です。"
  },
  "in-summer": {
    "src": "images/vocabulary/new/in-summer.svg",
    "alt": "夏の日差しの下、海で泳ぐ人と砂浜のパラソルを描いたイラスト。",
    "caption": "日差しの強い季節に海で泳ぐ例のように、in summer は「夏に」。"
  },
  "make-tea": {
    "src": "images/vocabulary/new/make-tea.svg",
    "alt": "急須からお茶を注ぎ、湯飲みを二つ用意したイラスト。",
    "caption": "make tea は「お茶をいれる」。急須でいれたお茶を二人分の湯飲みに分けます。"
  },
  "add-grated-cheese": {
    "src": "images/vocabulary/new/add-grated-cheese.svg",
    "alt": "すりおろし器から細かなチーズが、盛り付けたパスタの上に落ちるイラスト。",
    "caption": "仕上げに削ったチーズを料理に加えるように、add grated cheese は「すりおろしたチーズを加える」。"
  },
  "tap-to-pay": {
    "src": "images/vocabulary/new/tap-to-pay.svg",
    "alt": "カードを端末にかざして会計する手のイラスト。",
    "caption": "tap to pay は「タッチして支払う」。カードやスマホを読み取り機にかざして支払います。"
  },
  "get-a-receipt": {
    "src": "images/vocabulary/new/get-a-receipt.svg",
    "alt": "運転手から紙の領収書を受け取るイラスト。",
    "caption": "get a receipt は「領収書をもらう」。運転手などから、支払ったことを示す控えをもらいます。"
  },
  "clear-away-the-plates": {
    "src": "images/vocabulary/new/clear-away-the-plates.svg",
    "alt": "食事が終わった皿を重ねてテーブルから下げるイラスト。",
    "caption": "clear away the plates は「皿を下げる」。客が食べ終えたあとに、食器をテーブルから片付けます。"
  },
  "explain-the-rule": {
    "src": "images/vocabulary/new/explain-the-rule.svg",
    "alt": "黒板の手順を指し示して生徒に規則を説明する先生のイラスト。",
    "caption": "explain the rule は「規則を説明する」。何を守ればよいか、相手に分かるように伝えます。"
  },
  "be-in-pain": {
    "src": "images/vocabulary/new/be-in-pain.svg",
    "alt": "いすに座って膝を押さえ、痛そうな表情をした人のイラスト。",
    "caption": "be in pain は「痛みがある」。痛みが続いている状態を表します。"
  },
  "make-friends-with": {
    "src": "images/vocabulary/new/make-friends-with.svg",
    "alt": "隣り合う家の前で、住人同士が一緒に花を植えながら笑顔で話すイラスト。",
    "caption": "隣人と顔を合わせるうちに親しい関係になるように、make friends with は「〜と友達になる」。"
  },
  "keep-your-eye-on-the-ball": {
    "src": "images/vocabulary/new/keep-your-eye-on-the-ball.svg",
    "alt": "選手の目線が試合中のボールに向いているイラスト。",
    "caption": "keep your eye on the ball は「集中する、気を緩めない」。試合でボールから目を離さないように、目の前の大事なことに集中します。"
  },
  "in-autumn": {
    "src": "images/vocabulary/new/in-autumn.svg",
    "alt": "赤や黄色に色づいた木から葉が舞い落ちる秋の公園のイラスト。",
    "caption": "木の葉が赤や黄色に変わり始める季節には、in autumn は「秋に」。"
  },
  "boil-water": {
    "src": "images/vocabulary/new/boil-water.svg",
    "alt": "コンロの上で鍋の水が泡立ち、湯気が立つイラスト。",
    "caption": "boil water は「お湯を沸かす」。水を熱して沸騰させ、湯を用意します。"
  },
  "a-creamy-sauce": {
    "src": "images/vocabulary/new/a-creamy-sauce.svg",
    "alt": "小さなピッチャーからとろりとした白いソースが流れ、パスタを覆うイラスト。",
    "caption": "パスタを覆う、なめらかでコクのあるソースが a creamy sauce「クリーミーなソース」です。"
  },
  "pay-up": {
    "src": "images/vocabulary/new/pay-up.svg",
    "alt": "請求書を差し出された人が渋い表情で硬貨を渡すイラスト。",
    "caption": "pay up は「(しぶしぶ)全額払う」。請求された金額を、しぶしぶ最後まで支払う場面に使います。"
  },
  "catch-a-train": {
    "src": "images/vocabulary/new/catch-a-train.svg",
    "alt": "発車前の列車に駆け寄り、間に合った乗客のイラスト。",
    "caption": "catch a train は「電車に間に合う」。発車までに駅へ着いて、乗りたい電車に乗ります。"
  },
  "wash-the-pots": {
    "src": "images/vocabulary/new/wash-the-pots.svg",
    "alt": "流しで泡のついた鍋をスポンジで洗うイラスト。",
    "caption": "wash the pots は「鍋を洗う」。使い終わった鍋などを水とスポンジで洗います。"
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
    "alt": "朝にジムでダンベルを持ち上げる人のイラスト。",
    "caption": "hit the gym は「ジムに行く、体を鍛える」。運動するためにジムへ行くことをくだけて言う表現です。"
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
    "alt": "請求の各項目に対応する硬貨をそろえ、支払い済みの印があるイラスト。",
    "caption": "pay in full は「全額支払う」。代金や請求額を残りなく全額払います。"
  },
  "miss-the-train": {
    "src": "images/vocabulary/new/miss-the-train.svg",
    "alt": "駅のホームに着いた人の前で列車が去っていくイラスト。",
    "caption": "miss the train は「電車に乗り遅れる」。ほんの少しの差などで、乗りたい電車の発車に間に合わない場面です。"
  },
  "soak-the-pans": {
    "src": "images/vocabulary/new/soak-the-pans.svg",
    "alt": "汚れの残る鍋とフライパンが、流しに張った水につかっているイラスト。",
    "caption": "洗う前に水に入れて汚れをふやかしておくように、soak the pans は「鍋を浸しておく」。"
  },
  "check-your-work": {
    "src": "images/vocabulary/new/check-your-work.svg",
    "alt": "書いた解答と見本を見比べ、鉛筆で確認するイラスト。",
    "caption": "check your work は「自分の解答を確認する」。提出前に、自分が書いた答えや計算を見直します。"
  },
  "feel-pain": {
    "src": "images/vocabulary/new/feel-pain.svg",
    "alt": "起き上がろうとして背中を押さえ、顔をしかめる人のイラスト。",
    "caption": "feel pain は「痛みを感じる」。背中などに突然の痛みを感じた場面に使います。"
  },
  "look-forward-to-meeting-you": {
    "src": "images/vocabulary/new/look-forward-to-meeting-you.svg",
    "alt": "予定に印をつけ、会う相手を思い浮かべる人のイラスト。",
    "caption": "look forward to meeting you は「お会いできるのを楽しみにしています」。まだ会っていない相手との面会を心待ちにしていると、丁寧に伝えます。"
  },
  "work-up-a-sweat": {
    "src": "images/vocabulary/new/work-up-a-sweat.svg",
    "alt": "自転車で坂道を上り、汗を流す人のイラスト。",
    "caption": "work up a sweat は「汗をかく」。坂道をこぐような運動をして汗ばむことを表します。"
  },
  "spring-break": {
    "src": "images/vocabulary/new/spring-break.svg",
    "alt": "桜の咲く季節の旅行を示すカレンダーとスーツケースのイラスト。",
    "caption": "spring break は「春休み」。春の学校の休みに旅行する場面です。"
  },
  "toast-some-bread": {
    "src": "images/vocabulary/new/toast-some-bread.svg",
    "alt": "トースターの上に焼き色のついたパンが飛び出したイラスト。",
    "caption": "toast some bread は「パンを焼く」。朝食用のパンの表面をこんがり焼きます。"
  },
  "serve-with-rice": {
    "src": "images/vocabulary/new/serve-with-rice.svg",
    "alt": "主菜と蒸し野菜の横にご飯を盛ったイラスト。",
    "caption": "serve with rice は「ご飯を添えて出す」。料理を出すときに、副菜などとともにご飯を添えます。"
  },
  "pay-in-advance": {
    "src": "images/vocabulary/new/pay-in-advance.svg",
    "alt": "先に代金を渡し、後の日付に荷物が届くことを示したイラスト。",
    "caption": "pay in advance は「前払いする」。商品やサービスを受け取るより先に代金を払います。"
  },
  "get-on-the-train": {
    "src": "images/vocabulary/new/get-on-the-train.svg",
    "alt": "ホームから開いた列車のドアへ一歩踏み出す乗客のイラスト。",
    "caption": "get on the train は「電車に乗る」。ホームで待っていた列車に乗り込みます。"
  },
  "clean-the-stove": {
    "src": "images/vocabulary/new/clean-the-stove.svg",
    "alt": "コンロの汚れを布で拭き取る手のイラスト。",
    "caption": "clean the stove は「コンロを掃除する」。食べ物のはねや油汚れを拭いてコンロを掃除します。"
  },
  "do-an-experiment": {
    "src": "images/vocabulary/new/do-an-experiment.svg",
    "alt": "理科の机で、二つの透明なコップに落とした色の広がりを見比べ、記録するイラスト。",
    "caption": "条件を比べながら結果を観察するように、do an experiment は「実験をする」。"
  },
  "ease-the-pain": {
    "src": "images/vocabulary/new/ease-the-pain.svg",
    "alt": "痛そうに膝を押さえた人が薬の容器の横で表情を和らげるイラスト。",
    "caption": "ease the pain は「痛みを和らげる」。薬などで痛みを弱め、少し楽になることを表します。"
  },
  "its-a-pleasure-to-meet-you": {
    "src": "images/vocabulary/new/its-a-pleasure-to-meet-you.svg",
    "alt": "初対面の二人が笑顔で握手を交わすイラスト。",
    "caption": "it's a pleasure to meet you は「お目にかかれて光栄です」。改まった場で初めて会う相手に、会えた喜びを伝えます。"
  },
  "go-for-a-swim": {
    "src": "images/vocabulary/new/go-for-a-swim.svg",
    "alt": "海に向かう足跡と、水面で泳ぐ人のイラスト。",
    "caption": "go for a swim は「泳ぎに行く」。気分転換などに海やプールへ泳ぎに出かけます。"
  },
  "summer-vacation": {
    "src": "images/vocabulary/new/summer-vacation.svg",
    "alt": "海辺のパラソルと、休みの期間を示したカレンダーのイラスト。",
    "caption": "summer vacation は「夏休み」。学校などの夏のまとまった休みを指します。"
  },
  "fry-an-egg": {
    "src": "images/vocabulary/new/fry-an-egg.svg",
    "alt": "フライパンの中で白身と黄身が焼けているイラスト。",
    "caption": "fry an egg は「卵を焼く」。フライパンで卵を焼き、目玉焼きなどにします。"
  },
  "cook-the-chicken": {
    "src": "images/vocabulary/new/cook-the-chicken.svg",
    "alt": "フライパンで鶏肉をきつね色に焼くイラスト。",
    "caption": "cook the chicken は「鶏肉を調理する」。鶏肉に火を通して料理します。図では焼き色がつき始めています。"
  },
  "pay-extra": {
    "src": "images/vocabulary/new/pay-extra.svg",
    "alt": "商品代に配送料を足した請求書と硬貨のイラスト。",
    "caption": "pay extra は「追加料金を払う」。配送などの分を、もとの料金に加えて払います。"
  },
  "change-trains": {
    "src": "images/vocabulary/new/change-trains.svg",
    "alt": "ホームを移動して別の色の列車に乗り換える乗客のイラスト。",
    "caption": "change trains は「電車を乗り換える」。目的地へ向かう途中の駅で、別の電車に乗り継ぎます。"
  },
  "clean-the-oven": {
    "src": "images/vocabulary/new/clean-the-oven.svg",
    "alt": "扉を開けたオーブンの内側を布で拭く手のイラスト。",
    "caption": "clean the oven は「オーブンを掃除する」。オーブンの扉を開け、庫内についた汚れを拭き取ります。"
  },
  "write-an-essay": {
    "src": "images/vocabulary/new/write-an-essay.svg",
    "alt": "夜の机で、自分の考えを文章にまとめながら原稿を書く人のイラスト。",
    "caption": "考えを順序立てて文章に書き表すことが write an essay「エッセイを書く」です。"
  },
  "relieve-pain": {
    "src": "images/vocabulary/new/relieve-pain.svg",
    "alt": "背中の痛みを示す人と、体を伸ばして楽になった人のイラスト。",
    "caption": "relieve pain は「痛みを取り除く」。体を伸ばす運動などで、背中の痛みを軽くする場面です。"
  },
  "i-dont-think-weve-met": {
    "src": "images/vocabulary/new/i-dont-think-weve-met.svg",
    "alt": "初対面らしい二人の間に、思い出の写真の空欄を示す吹き出しが浮かぶイラスト。",
    "caption": "相手と以前に会った覚えがないとき、i don't think we've met は「お会いしたことありませんよね」。"
  },
  "go-running": {
    "src": "images/vocabulary/new/go-running.svg",
    "alt": "朝の小道を腕を振って走る人のイラスト。",
    "caption": "go running は「走りに行く」という意味です。"
  },
  "winter-holidays": {
    "src": "images/vocabulary/new/winter-holidays.svg",
    "alt": "雪の日に子どもたちがそりで遊び、学校の休みが続く日をカレンダーで示すイラスト。",
    "caption": "学校を休んで雪遊びなどを楽しむ期間が winter holidays「冬休み」です。"
  },
  "scramble-eggs": {
    "src": "images/vocabulary/new/scramble-eggs.svg",
    "alt": "フライパンで卵をへらで混ぜるイラスト。",
    "caption": "scramble eggs は「スクランブルエッグを作る」という意味です。"
  },
  "grill-some-fish": {
    "src": "images/vocabulary/new/grill-some-fish.svg",
    "alt": "浜辺の網の上で魚を直火にかけるイラスト。",
    "caption": "grill some fish は「魚を焼く」という意味です。"
  },
  "down-payment": {
    "src": "images/vocabulary/new/down-payment.svg",
    "alt": "家の購入額の最初の一部を手渡すイラスト。",
    "caption": "down payment は「頭金」という意味です。"
  },
  "platform-number": {
    "src": "images/vocabulary/new/platform-number.svg",
    "alt": "複数の乗り場が描かれた駅の案内板で、切符と対応するホームの標識を指さすイラスト。",
    "caption": "駅で列車が発着する乗り場を番号で区別したものが platform number「ホーム番号」です。"
  },
  "clean-the-fridge": {
    "src": "images/vocabulary/new/clean-the-fridge.svg",
    "alt": "冷蔵庫の空いた棚を布で拭くイラスト。",
    "caption": "clean the fridge は「冷蔵庫を掃除する」という意味です。"
  },
  "read-a-chapter": {
    "src": "images/vocabulary/new/read-a-chapter.svg",
    "alt": "開いた本の見出しから、しおりを挟んだ章の終わりまで読み進めるイラスト。",
    "caption": "本の中のまとまった一章を読むことが read a chapter「章を読む」です。"
  },
  "a-sharp-pain": {
    "src": "images/vocabulary/new/a-sharp-pain.svg",
    "alt": "胸を押さえ鋭い痛みに顔をしかめる人のイラスト。",
    "caption": "a sharp pain は「鋭い痛み」という意味です。"
  },
  "may-i-ask-your-name": {
    "src": "images/vocabulary/new/may-i-ask-your-name.svg",
    "alt": "話しかけた人が、相手の胸元にある名札を見て名前を尋ねるイラスト。",
    "caption": "初対面の相手などに、丁寧に名前を聞く言い方が may i ask your name「お名前を伺ってもいいですか」です。"
  },
  "go-swimming": {
    "src": "images/vocabulary/new/go-swimming.svg",
    "alt": "プールで腕を伸ばして泳ぐ人のイラスト。",
    "caption": "go swimming は「泳ぎに行く」という意味です。"
  },
  "autumn-leaves": {
    "src": "images/vocabulary/new/autumn-leaves.svg",
    "alt": "赤や黄色に色づいたモミジやイチョウの葉を大きく並べたイラスト。",
    "caption": "秋に赤や黄色に色づいた木の葉が autumn leaves「紅葉」です。"
  },
  "make-a-sandwich": {
    "src": "images/vocabulary/new/make-a-sandwich.svg",
    "alt": "パンに野菜やチーズを重ねて昼食を作るイラスト。",
    "caption": "make a sandwich は「サンドイッチを作る」という意味です。"
  },
  "roast-a-chicken": {
    "src": "images/vocabulary/new/roast-a-chicken.svg",
    "alt": "オーブンから、丸ごとの鶏がきつね色に焼けた天板を取り出すイラスト。",
    "caption": "丸ごとの鶏をオーブンで焼き上げる動作が roast a chicken「鶏一羽をローストする」です。"
  },
  "pay-a-deposit": {
    "src": "images/vocabulary/new/pay-a-deposit.svg",
    "alt": "鍵を受け取る前に保証金を窓口へ支払うイラスト。",
    "caption": "pay a deposit は「保証金を払う」という意味です。"
  },
  "on-the-platform": {
    "src": "images/vocabulary/new/on-the-platform.svg",
    "alt": "駅のホームで、乗客が黄色い線の内側に立って電車を待つイラスト。",
    "caption": "駅で電車を待つ場所にいることを示す on the platform は「ホームで」。"
  },
  "defrost-the-freezer": {
    "src": "images/vocabulary/new/defrost-the-freezer.svg",
    "alt": "冷凍庫の霜が溶けて受け皿に落ちるイラスト。",
    "caption": "defrost the freezer は「冷凍庫の霜取りをする」という意味です。"
  },
  "take-an-exam": {
    "src": "images/vocabulary/new/take-an-exam.svg",
    "alt": "教室で受験者が答案用紙に記入するイラスト。",
    "caption": "take an exam は「試験を受ける」という意味です。"
  },
  "a-dull-pain": {
    "src": "images/vocabulary/new/a-dull-pain.svg",
    "alt": "ひざに手を当て鈍い痛みが続く人のイラスト。",
    "caption": "a dull pain は「鈍い痛み」という意味です。"
  },
  "what-brings-you-here": {
    "src": "images/vocabulary/new/what-brings-you-here.svg",
    "alt": "街角で出会った人が、地図の目印と仕事かばんを思い浮かべて相手に話しかけるイラスト。",
    "caption": "街角でばったり会った相手に、ここを訪れた理由を聞く what brings you here は「どうしてここへ？」。"
  },
  "go-cycling": {
    "src": "images/vocabulary/new/go-cycling.svg",
    "alt": "川沿いの道を自転車で走る人のイラスト。",
    "caption": "go cycling は「サイクリングに行く」という意味です。"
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
    "alt": "フライパンで肉の表面に焼き色を付けるイラスト。",
    "caption": "brown the meat は「肉に焼き色を付ける」という意味です。"
  },
  "monthly-payment": {
    "src": "images/vocabulary/new/monthly-payment.svg",
    "alt": "カレンダーの各月に支払いが並ぶイラスト。",
    "caption": "monthly payment は「月々の支払い」という意味です。"
  },
  "single-ticket": {
    "src": "images/vocabulary/new/single-ticket.svg",
    "alt": "片方向の矢印と二つの駅が描かれた切符のイラスト。",
    "caption": "single ticket は「片道切符」という意味です。"
  },
  "empty-the-fridge": {
    "src": "images/vocabulary/new/empty-the-fridge.svg",
    "alt": "開いた冷蔵庫から最後の牛乳を取り出し、食品を段ボール箱へ移すイラスト。",
    "caption": "引っ越し前に中の物を全部取り出すように、empty the fridge は「冷蔵庫を空にする」。"
  },
  "retake-an-exam": {
    "src": "images/vocabulary/new/retake-an-exam.svg",
    "alt": "一度目の答案のあと、次の答案に向かう受験者のイラスト。",
    "caption": "retake an exam は「再試験を受ける」という意味です。"
  },
  "a-splitting-headache": {
    "src": "images/vocabulary/new/a-splitting-headache.svg",
    "alt": "こめかみを両手で押さえる人と強い痛みの稲妻のイラスト。",
    "caption": "a splitting headache は「割れるような頭痛」という意味です。"
  },
  "would-you-like-to": {
    "src": "images/vocabulary/new/would-you-like-to.svg",
    "alt": "夜の食卓の空席を示して相手を誘う人たちのイラスト。",
    "caption": "一緒に食事へ誘うときの would you like to は「〜しませんか」と丁寧に誘う言い方です。"
  },
  "go-hiking": {
    "src": "images/vocabulary/new/go-hiking.svg",
    "alt": "山道を杖とリュックで歩く人のイラスト。",
    "caption": "go hiking は「ハイキングに行く」という意味です。"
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
    "alt": "銀行で口座の書類を受け取るイラスト。",
    "caption": "bank account は「銀行口座」という意味です。"
  },
  "return-ticket": {
    "src": "images/vocabulary/new/return-ticket.svg",
    "alt": "往路と復路の矢印が描かれた切符のイラスト。",
    "caption": "return ticket は「往復切符」という意味です。"
  },
  "unpack-the-shopping": {
    "src": "images/vocabulary/new/unpack-the-shopping.svg",
    "alt": "買い物袋から野菜を取り出して台に並べるイラスト。",
    "caption": "unpack the shopping は「買い物を袋から出す」という意味です。"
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
    "alt": "岸辺から釣り糸を垂らして魚を待つ人のイラスト。",
    "caption": "go fishing は「釣りに行く」という意味です。"
  },
  "midsummer-heat": {
    "src": "images/vocabulary/new/midsummer-heat.svg",
    "alt": "強い日差しの下で汗をかきながら涼む人のイラスト。",
    "caption": "midsummer heat は「真夏の暑さ」という意味です。"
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
    "alt": "預金の硬貨が少しずつ積み上がるイラスト。",
    "caption": "savings account は「貯蓄用の預金口座」という意味です。"
  },
  "train-fare": {
    "src": "images/vocabulary/new/train-fare.svg",
    "alt": "電車の切符の横で運賃の硬貨が増えるイラスト。",
    "caption": "train fare は「電車賃」という意味です。"
  },
  "wipe-the-kitchen-counter": {
    "src": "images/vocabulary/new/wipe-the-kitchen-counter.svg",
    "alt": "布を持つ手が台所の作業台を拭くイラスト。",
    "caption": "wipe the kitchen counter は「台所のカウンターを拭く」という意味です。"
  },
  "study-abroad": {
    "src": "images/vocabulary/new/study-abroad.svg",
    "alt": "スーツケースを持ち飛行機で外国の学校へ向かう学生のイラスト。",
    "caption": "study abroad は「留学する」という意味です。"
  },
  "a-pain-in-the-neck": {
    "src": "images/vocabulary/new/a-pain-in-the-neck.svg",
    "alt": "進まない車の列にうんざりする運転者のイラスト。",
    "caption": "渋滞などにうんざりしたとき、a pain in the neck は「厄介なもの」「頭痛の種」を表します。"
  },
  "how-about-going": {
    "src": "images/vocabulary/new/how-about-going.svg",
    "alt": "ビーチの絵を見せて行き先を提案する人と、それに笑顔で応じる友人のイラスト。",
    "caption": "ビーチなどへ出かけることを提案する how about going は「〜に行くのはどう？」です。going のあとに行き先を続けます。"
  },
  "go-skiing": {
    "src": "images/vocabulary/new/go-skiing.svg",
    "alt": "雪の斜面をストックと板で滑る人のイラスト。",
    "caption": "go skiing は「スキーに行く」という意味です。"
  },
  "early-spring": {
    "src": "images/vocabulary/new/early-spring.svg",
    "alt": "雪が残る地面からクロッカスの花と若い芽が出て、帽子とマフラーを着けた人が眺めるイラスト。",
    "caption": "雪が残るころに花が咲き始める early spring は「早春」です。"
  },
  "have-a-cup-of-tea": {
    "src": "images/vocabulary/new/have-a-cup-of-tea.svg",
    "alt": "湯気の立つ紅茶を口元へ運ぶ人のイラスト。",
    "caption": "have a cup of tea は「紅茶を1杯飲む」という意味です。"
  },
  "bake-the-salmon": {
    "src": "images/vocabulary/new/bake-the-salmon.svg",
    "alt": "オーブンの天板でサーモンを加熱するイラスト。",
    "caption": "bake the salmon は「サーモンを焼く」という意味です。"
  },
  "current-account": {
    "src": "images/vocabulary/new/current-account.svg",
    "alt": "公共料金や買い物の支払いに使う銀行口座のイラスト。",
    "caption": "current account は「日常の支払いに使う銀行口座」という意味です。"
  },
  "ticket-office": {
    "src": "images/vocabulary/new/ticket-office.svg",
    "alt": "駅の窓口で係員が切符を差し出すイラスト。",
    "caption": "ticket office は「切符売り場」という意味です。"
  },
  "do-the-washing": {
    "src": "images/vocabulary/new/do-the-washing.svg",
    "alt": "洗濯機のそばで洗い上がった服を干すイラスト。",
    "caption": "do the washing は「洗濯をする」という意味です。"
  },
  "stay-after-school": {
    "src": "images/vocabulary/new/stay-after-school.svg",
    "alt": "授業後も夕方の教室に残って練習する生徒たちのイラスト。",
    "caption": "stay after school は「放課後残る」という意味です。"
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
    "alt": "リンクでスケート靴を履いて滑る子どものイラスト。",
    "caption": "go skating は「スケートに行く」という意味です。"
  },
  "late-autumn": {
    "src": "images/vocabulary/new/late-autumn.svg",
    "alt": "夜の黄昏にほとんど葉が落ちた木が立ち、厚手の上着とマフラーを着けた人が歩くイラスト。",
    "caption": "落ち葉が積もり夜は冷え込む late autumn は「晩秋」です。"
  },
  "eat-a-light-breakfast": {
    "src": "images/vocabulary/new/eat-a-light-breakfast.svg",
    "alt": "朝の日差しの中で少量のトーストと紅茶をとるイラスト。",
    "caption": "eat a light breakfast は「軽い朝食をとる」という意味です。"
  },
  "fry-the-bacon": {
    "src": "images/vocabulary/new/fry-the-bacon.svg",
    "alt": "フライパンの中でベーコンを焼くイラスト。",
    "caption": "fry the bacon は「ベーコンを焼く」という意味です。"
  },
  "withdraw-cash": {
    "src": "images/vocabulary/new/withdraw-cash.svg",
    "alt": "ATMの取り出し口から紙幣を手に取るイラスト。",
    "caption": "withdraw cash は「現金を引き出す」という意味です。"
  },
  "ticket-machine": {
    "src": "images/vocabulary/new/ticket-machine.svg",
    "alt": "鉄道駅の券売機から切符が出て、隣の窓の向こうには電車が見えるイラスト。",
    "caption": "画面で行き先などを選び、乗車券を買う機械が ticket machine「券売機」です。"
  },
  "do-a-load-of-laundry": {
    "src": "images/vocabulary/new/do-a-load-of-laundry.svg",
    "alt": "一かご分の衣類を洗濯機に入れるイラスト。",
    "caption": "do a load of laundry は「洗濯を一回する」という意味です。"
  },
  "take-the-bus-to-school": {
    "src": "images/vocabulary/new/take-the-bus-to-school.svg",
    "alt": "ランドセルを背負った子どもが学校行きのバスに乗るイラスト。",
    "caption": "take the bus to school は「バスで通学する」という意味です。"
  },
  "a-high-fever": {
    "src": "images/vocabulary/new/a-high-fever.svg",
    "alt": "額に冷たいタオルを置いて寝込む男の子と、赤い液柱が上のほうまで達した体温計のイラスト。",
    "caption": "体温が大きく上がっている a high fever は「高熱」です。"
  },
  "lets-grab-lunch": {
    "src": "images/vocabulary/new/lets-grab-lunch.svg",
    "alt": "昼食の店を指して友達を誘う学生のイラスト。",
    "caption": "let's grab lunch は「ランチに行こう」という意味です。"
  },
  "go-surfing": {
    "src": "images/vocabulary/new/go-surfing.svg",
    "alt": "サーフボードに乗って朝の波を滑る人のイラスト。",
    "caption": "go surfing は「サーフィンに行く」という意味です。"
  },
  "long-summer-days": {
    "src": "images/vocabulary/new/long-summer-days.svg",
    "alt": "夏の浜辺で朝から夕方まで太陽が空にあるイラスト。",
    "caption": "long summer days は「長い夏の日々」という意味です。"
  },
  "eat-a-big-breakfast": {
    "src": "images/vocabulary/new/eat-a-big-breakfast.svg",
    "alt": "卵やパンなど量の多い朝食が並ぶイラスト。",
    "caption": "eat a big breakfast は「しっかり朝食をとる」という意味です。"
  },
  "a-meat-dish": {
    "src": "images/vocabulary/new/a-meat-dish.svg",
    "alt": "皿の中心に肉を盛り野菜を添えたイラスト。",
    "caption": "a meat dish は「肉料理」という意味です。"
  },
  "deposit-money": {
    "src": "images/vocabulary/new/deposit-money.svg",
    "alt": "銀行窓口に紙幣と硬貨を持参して預けるイラスト。",
    "caption": "deposit money は「お金を預ける」という意味です。"
  },
  "buy-a-ticket": {
    "src": "images/vocabulary/new/buy-a-ticket.svg",
    "alt": "券売機に代金を入れ切符を受け取るイラスト。",
    "caption": "buy a ticket は「切符を買う」という意味です。"
  },
  "hang-out-the-laundry": {
    "src": "images/vocabulary/new/hang-out-the-laundry.svg",
    "alt": "庭で日差しを受けた物干しに服を掛ける人のイラスト。",
    "caption": "hang out the laundry は「洗濯物を外に干す」。日差しのある庭に洗濯物を干す場面です。"
  },
  "have-a-lesson": {
    "src": "images/vocabulary/new/have-a-lesson.svg",
    "alt": "授業の時刻に黒板の前の先生へ顔を向ける生徒のイラスト。",
    "caption": "have a lesson は「授業を受ける」。時計は授業が始まる時刻を示しています。"
  },
  "a-bad-cough": {
    "src": "images/vocabulary/new/a-bad-cough.svg",
    "alt": "身を前にかがめて肘で口を覆う人から、激しい咳を表す複数の線が出るイラスト。",
    "caption": "何度も強い咳が出る a bad cough は「ひどい咳」です。"
  },
  "invite-someone-over": {
    "src": "images/vocabulary/new/invite-someone-over.svg",
    "alt": "玄関の前で友人を夕食に迎える人のイラスト。",
    "caption": "invite someone over は「〜を家に招く」。家に来てもらうよう声をかける場面です。"
  },
  "go-sailing": {
    "src": "images/vocabulary/new/go-sailing.svg",
    "alt": "風を受けた帆で湖を進むヨットのイラスト。",
    "caption": "go sailing は「セーリングに行く」。帆を張った船に乗って出かけることです。"
  },
  "short-winter-days": {
    "src": "images/vocabulary/new/short-winter-days.svg",
    "alt": "雪景色の上で低い弧を描く太陽とすぐ近くに広がる夜空のイラスト。",
    "caption": "short winter days は「短い冬の日々」。冬は太陽が出ている時間が短くなります。"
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
    "alt": "片方のスマートフォンからもう片方へ硬貨が移る図のイラスト。",
    "caption": "transfer money は「送金する」。オンラインで相手にお金を送る場面です。"
  },
  "book-a-seat": {
    "src": "images/vocabulary/new/book-a-seat.svg",
    "alt": "スマートフォンの座席図で窓側の席を選び、予約の確認が表示されるイラスト。",
    "caption": "交通機関の窓側の席などを前もって確保することが book a seat「席を予約する」です。"
  },
  "hang-the-clothes-on-the-line": {
    "src": "images/vocabulary/new/hang-the-clothes-on-the-line.svg",
    "alt": "物干しロープに掛けた服を洗濯ばさみで留める手のイラスト。",
    "caption": "hang the clothes on the line は「物干しに服を干す」。服を物干しロープに掛けて干すことです。"
  },
  "miss-a-class": {
    "src": "images/vocabulary/new/miss-a-class.svg",
    "alt": "授業中の教室に一つだけ空いた机がある場面のイラスト。",
    "caption": "miss a class は「授業を欠席する」。授業に出られず欠席することを表します。"
  },
  "break-a-bone": {
    "src": "images/vocabulary/new/break-a-bone.svg",
    "alt": "脚のレントゲンに骨の折れた箇所が見える図のイラスト。",
    "caption": "break a bone は「骨折する」。脚などの骨が折れることを表します。"
  },
  "invite-someone-to": {
    "src": "images/vocabulary/new/invite-someone-to.svg",
    "alt": "ろうそくを立てたケーキの絵を示して友人を誕生日会に誘う人のイラスト。",
    "caption": "invite someone to は「〜を(場所・会)に招く」。誕生日会など、特定の場所や会に相手を招きます。"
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
    "alt": "朝食後の皿を重ねて食卓から下げる人のイラスト。",
    "caption": "clear the table は「食卓を片付ける」。食後の食器を食卓から下げる場面です。"
  },
  "wash-the-vegetables": {
    "src": "images/vocabulary/new/wash-the-vegetables.svg",
    "alt": "蛇口の水を当てながら野菜を手に持つ場面のイラスト。",
    "caption": "wash the vegetables は「野菜を洗う」。野菜を流水で洗う動作です。"
  },
  "check-my-balance": {
    "src": "images/vocabulary/new/check-my-balance.svg",
    "alt": "ATMの画面に預金残高を表すコインと明細が表示され、画面を指で確かめるイラスト。",
    "caption": "口座にいくら残っているか確かめることが check my balance「残高を確認する」です。"
  },
  "reserved-seat": {
    "src": "images/vocabulary/new/reserved-seat.svg",
    "alt": "隣り合う座席の一方に予約済みの札がある図のイラスト。",
    "caption": "reserved seat は「指定席」。あらかじめ座る人が決まっている席です。"
  },
  "fold-the-laundry": {
    "src": "images/vocabulary/new/fold-the-laundry.svg",
    "alt": "テレビのそばで服の端を合わせてたたむ人のイラスト。",
    "caption": "fold the laundry は「洗濯物をたたむ」。洗濯物をたたんで小さくまとめる場面です。"
  },
  "make-up-a-test": {
    "src": "images/vocabulary/new/make-up-a-test.svg",
    "alt": "最初の試験日を示すカレンダーの横で別の日に答案を書く生徒のイラスト。",
    "caption": "make up a test は「追試を受ける」。通常の日に受けられなかった試験を後で受けることです。"
  },
  "break-your-arm": {
    "src": "images/vocabulary/new/break-your-arm.svg",
    "alt": "雪山のそばで腕を三角巾でつっている人のイラスト。",
    "caption": "break your arm は「腕を骨折する」。スキーなどで腕の骨を折ることです。"
  },
  "join-us-for-dinner": {
    "src": "images/vocabulary/new/join-us-for-dinner.svg",
    "alt": "夕食の食卓に空いた席を指して友人を誘う人たちのイラスト。",
    "caption": "join us for dinner は「夕食に加わる」。すでに食事をする予定の人たちの輪に誘う言い方です。"
  },
  "do-pilates": {
    "src": "images/vocabulary/new/do-pilates.svg",
    "alt": "マットに寝て胴体を支えながら脚を伸ばす人のイラスト。",
    "caption": "do Pilates は「ピラティスをする」。呼吸を意識しながら体を動かすピラティスの場面です。"
  },
  "four-seasons": {
    "src": "images/vocabulary/new/four-seasons.svg",
    "alt": "花の咲く春、日差しの強い夏、紅葉の秋、雪の冬が時計回りに並んだイラスト。",
    "caption": "春・夏・秋・冬の四つをまとめて four seasons「四季」と呼びます。"
  },
  "do-the-dishes": {
    "src": "images/vocabulary/new/do-the-dishes.svg",
    "alt": "流し台で泡のついた皿をスポンジでこする手のイラスト。",
    "caption": "do the dishes は「食器を洗う」。食事の後で食器を洗う家事を表します。"
  },
  "chop-some-onions": {
    "src": "images/vocabulary/new/chop-some-onions.svg",
    "alt": "まな板の玉ねぎを包丁で細かく刻み、そばに刻んだ玉ねぎがたまるイラスト。",
    "caption": "玉ねぎを細かいかけらに切ることが chop some onions「玉ねぎを刻む」です。"
  },
  "bank-charges": {
    "src": "images/vocabulary/new/bank-charges.svg",
    "alt": "銀行の建物の横で明細の一行から硬貨が差し引かれる図のイラスト。",
    "caption": "bank charges は「銀行手数料」。銀行のサービスを使う際にかかる料金です。"
  },
  "rush-hour": {
    "src": "images/vocabulary/new/rush-hour.svg",
    "alt": "朝の時計のそばで大勢の乗客が乗り込む電車のイラスト。",
    "caption": "rush hour は「ラッシュアワー」。通勤や通学で電車が混む時間帯を表します。"
  },
  "put-away-the-laundry": {
    "src": "images/vocabulary/new/put-away-the-laundry.svg",
    "alt": "たたんだ服を棚に入れる人のイラスト。",
    "caption": "put away the laundry は「洗濯物をしまう」。乾いた洗濯物を収納場所へ戻す作業です。"
  },
  "hand-back-papers": {
    "src": "images/vocabulary/new/hand-back-papers.svg",
    "alt": "採点済みの答案を生徒へ返す先生のイラスト。",
    "caption": "hand back papers は「答案を返す」。提出された答案を先生が生徒に戻す場面です。"
  },
  "take-an-x-ray": {
    "src": "images/vocabulary/new/take-an-x-ray.svg",
    "alt": "撮影装置の前に立つ人のそばで、医師が操作し、骨が写った胸部の画像が表示されるイラスト。",
    "caption": "装置で骨などが見える画像を撮ることが take an X-ray「レントゲンを撮る」です。"
  },
  "tag-along": {
    "src": "images/vocabulary/new/tag-along.svg",
    "alt": "先を歩く二人の後から一人が追いつこうとする場面のイラスト。",
    "caption": "tag along は「ついて行く」。誰かの行き先に自分もついて行くことです。"
  },
  "do-martial-arts": {
    "src": "images/vocabulary/new/do-martial-arts.svg",
    "alt": "道場で道着と帯を着けた二人が向かい合い、畳の上で礼をするイラスト。",
    "caption": "道場で空手や柔道などを稽古することが do martial arts「武道をする」です。"
  },
  "natural-beauty": {
    "src": "images/vocabulary/new/natural-beauty.svg",
    "alt": "雪の山並みと木々が静かな湖を囲む風景のイラスト。",
    "caption": "natural beauty は「自然の美しさ」。湖や山など自然の景色そのものの美しさを表します。"
  },
  "wash-the-dishes": {
    "src": "images/vocabulary/new/wash-the-dishes.svg",
    "alt": "流しの前で皿を手に取り流水で洗う人のイラスト。",
    "caption": "wash the dishes は「食器を洗う」。食器の汚れを水で洗い落とすことです。"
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
    "alt": "空港の飛行機マークへ向かって途中駅を通過する列車のイラスト。",
    "caption": "express train は「急行列車」。停車駅を絞って速く移動できる列車です。"
  },
  "sort-the-laundry": {
    "src": "images/vocabulary/new/sort-the-laundry.svg",
    "alt": "色の違う服を三つのかごへ分ける場面のイラスト。",
    "caption": "sort the laundry は「洗濯物を分類する」。洗う前の服を色などで分類することです。"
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
    "alt": "公園で友人同士がボールを投げ合って遊ぶ場面のイラスト。",
    "caption": "hang out together は「一緒に遊ぶ」。気軽に一緒の時間を過ごすことです。"
  },
  "play-tennis": {
    "src": "images/vocabulary/new/play-tennis.svg",
    "alt": "コートのネット越しにラケットでボールを打ち合う二人のイラスト。",
    "caption": "play tennis は「テニスをする」。ラケットとボールを使ってテニスをする場面です。"
  },
  "natural-disaster": {
    "src": "images/vocabulary/new/natural-disaster.svg",
    "alt": "地震で建物が傾き地面が割れた町のイラスト。",
    "caption": "natural disaster は「自然災害」。地震や洪水など自然現象による災害です。"
  },
  "dry-the-dishes": {
    "src": "images/vocabulary/new/dry-the-dishes.svg",
    "alt": "両手で皿を支えて布で水気を拭き取る人のイラスト。",
    "caption": "dry the dishes は「食器を拭く」。洗った皿の水気を布で取ることです。"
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
    "alt": "路線のすべての駅に停車することを示した列車のイラスト。",
    "caption": "local train は「各駅停車」。各駅に停車する列車です。"
  },
  "separate-the-whites": {
    "src": "images/vocabulary/new/separate-the-whites.svg",
    "alt": "洗濯前の白いシャツを白い服のかごに入れ、色物は隣の別のかごにまとめるイラスト。",
    "caption": "洗濯するときに白い衣類を色物と分けることが separate the whites「白物を分ける」です。"
  },
  "give-homework": {
    "src": "images/vocabulary/new/give-homework.svg",
    "alt": "先生が生徒に課題の用紙を渡している場面のイラスト。",
    "caption": "give homework は「宿題を出す」。授業の外で取り組む課題を出すことです。"
  },
  "have-an-injection": {
    "src": "images/vocabulary/new/have-an-injection.svg",
    "alt": "診察台のそばで腕を出した人が横を向き、医師が注射器を持っているイラスト。",
    "caption": "医療機関などで注射を受けることが have an injection「注射を受ける」です。"
  },
  "meet-up-after-work": {
    "src": "images/vocabulary/new/meet-up-after-work.svg",
    "alt": "職場を出た人と友人が夕方に喫茶店で会う場面のイラスト。",
    "caption": "meet up after work は「仕事の後に会う」。仕事が終わってから待ち合わせることです。"
  },
  "play-soccer": {
    "src": "images/vocabulary/new/play-soccer.svg",
    "alt": "芝生のコートでボールを足で蹴り合う二人のイラスト。",
    "caption": "play soccer は「サッカーをする」。足でボールを運んでサッカーをする場面です。"
  },
  "natural-resources": {
    "src": "images/vocabulary/new/natural-resources.svg",
    "alt": "山と森、川が広がり、地面の断面にも鉱石が見える風景のイラスト。",
    "caption": "木材や水、鉱石のように、自然の中にあって人が利用できるものが natural resources「天然資源」です。"
  },
  "put-away-the-dishes": {
    "src": "images/vocabulary/new/put-away-the-dishes.svg",
    "alt": "乾いた皿を食器棚へ戻す人のイラスト。",
    "caption": "put away the dishes は「食器をしまう」。洗った食器を収納場所に戻します。"
  },
  "mash-the-potatoes": {
    "src": "images/vocabulary/new/mash-the-potatoes.svg",
    "alt": "ボウルのじゃがいもをマッシャーで押し、バターとともにつぶしているイラスト。",
    "caption": "ゆでたじゃがいもを押しつぶしてなめらかにすることが mash the potatoes「じゃがいもをつぶす」です。"
  },
  "save-money": {
    "src": "images/vocabulary/new/save-money.svg",
    "alt": "旅行かばんの横で貯金箱に硬貨を入れる場面のイラスト。",
    "caption": "save money は「お金をためる；節約する」。旅行に使うお金を貯めておく場面です。"
  },
  "last-train": {
    "src": "images/vocabulary/new/last-train.svg",
    "alt": "深夜の時計の下で駅を出発する電車のイラスト。",
    "caption": "last train は「最終電車」。その日の運行で最後に出る電車です。"
  },
  "run-the-washing-machine": {
    "src": "images/vocabulary/new/run-the-washing-machine.svg",
    "alt": "洗濯機のボタンを押す指と回転する洗濯槽のイラスト。",
    "caption": "run the washing machine は「洗濯機を回す」。洗濯機を動かして衣類を洗うことです。"
  },
  "turn-off-your-phone": {
    "src": "images/vocabulary/new/turn-off-your-phone.svg",
    "alt": "電源マークのある携帯と画面が消えた携帯を並べた図のイラスト。",
    "caption": "turn off your phone は「電源を切る」。携帯電話の電源を切るよう頼む表現です。"
  },
  "take-your-pulse": {
    "src": "images/vocabulary/new/take-your-pulse.svg",
    "alt": "看護師が相手の手首に指を当てている場面のイラスト。",
    "caption": "take your pulse は「脈を測る」。手首などに指を当てて脈拍を確かめます。"
  },
  "get-together-sometime": {
    "src": "images/vocabulary/new/get-together-sometime.svg",
    "alt": "日付をまだ決めずカレンダーを見ながら会う話をする二人のイラスト。",
    "caption": "get together sometime は「いつか集まる」。具体的な日取りを決めず、いずれ集まろうと伝えます。"
  },
  "play-basketball": {
    "src": "images/vocabulary/new/play-basketball.svg",
    "alt": "バスケットのゴールへボールを投げる人のイラスト。",
    "caption": "play basketball は「バスケットボールをする」。ボールをゴールへ入れるバスケットボールをする場面です。"
  },
  "wild-animals": {
    "src": "images/vocabulary/new/wild-animals.svg",
    "alt": "森に暮らすシカやキツネの姿を描いたイラスト。",
    "caption": "wild animals は「野生動物」。人に飼われず自然の中で暮らす動物です。"
  },
  "wipe-the-counter": {
    "src": "images/vocabulary/new/wipe-the-counter.svg",
    "alt": "調理台でふきんを滑らせ、パンくずや水滴を端へ拭き寄せるイラスト。",
    "caption": "調理台やカウンターの汚れをふきんで拭くことが wipe the counter「カウンターを拭く」です。"
  },
  "roast-the-vegetables": {
    "src": "images/vocabulary/new/roast-the-vegetables.svg",
    "alt": "オーブンの天板に載せた野菜を焼いている場面のイラスト。",
    "caption": "roast the vegetables は「野菜をローストする」。野菜をオーブンの熱でローストします。"
  },
  "spend-money": {
    "src": "images/vocabulary/new/spend-money.svg",
    "alt": "売り場で品物と引き換えにお金を渡す人のイラスト。",
    "caption": "spend money は「お金を使う」。何かを買うためにお金を使うことです。"
  },
  "next-train": {
    "src": "images/vocabulary/new/next-train.svg",
    "alt": "ホームで案内板を見て次の電車を待つ人のイラスト。",
    "caption": "next train は「次の電車」。これから次に来る列車を指します。"
  },
  "wash-by-hand": {
    "src": "images/vocabulary/new/wash-by-hand.svg",
    "alt": "洗いおけにセーターを入れて両手で押し洗いをしている場面のイラスト。",
    "caption": "wash by hand は「手洗いする」。機械を使わず手で洗うことです。"
  },
  "put-away-your-books": {
    "src": "images/vocabulary/new/put-away-your-books.svg",
    "alt": "重ねた本を机から本棚に戻す人のイラスト。",
    "caption": "put away your books は「本を片付ける」。使い終えた本を元の場所へ片付けることです。"
  },
  "check-your-blood-pressure": {
    "src": "images/vocabulary/new/check-your-blood-pressure.svg",
    "alt": "腕のカフにつないだ血圧計を確認するイラスト。",
    "caption": "check your blood pressure は「血圧を測る」。腕のカフにつないだ血圧計を確認するイラスト。"
  },
  "make-plans-for-the-weekend": {
    "src": "images/vocabulary/new/make-plans-for-the-weekend.svg",
    "alt": "週末の二日を囲んで行き先を相談するイラスト。",
    "caption": "make plans for the weekend は「週末の予定を立てる」。週末の二日を囲んで行き先を相談するイラスト。"
  },
  "play-baseball": {
    "src": "images/vocabulary/new/play-baseball.svg",
    "alt": "バットを振り野球の球を打つイラスト。",
    "caption": "play baseball は「野球をする」。バットを振り野球の球を打つイラスト。"
  },
  "wild-flowers": {
    "src": "images/vocabulary/new/wild-flowers.svg",
    "alt": "川沿いに色とりどりの野の花が咲くイラスト。",
    "caption": "wild flowers は「野の花」。川沿いに色とりどりの野の花が咲くイラスト。"
  },
  "feed-the-cat": {
    "src": "images/vocabulary/new/feed-the-cat.svg",
    "alt": "皿に餌を入れる手とそばで待つ猫のイラスト。",
    "caption": "feed the cat は「猫に餌をやる」。皿に餌を入れる手とそばで待つ猫のイラスト。"
  },
  "a-side-dish": {
    "src": "images/vocabulary/new/a-side-dish.svg",
    "alt": "主菜のチキンの横に野菜の小皿があるイラスト。",
    "caption": "a side dish は「付け合わせ料理」。主菜のチキンの横に野菜の小皿があるイラスト。"
  },
  "waste-money": {
    "src": "images/vocabulary/new/waste-money.svg",
    "alt": "すぐ壊れた靴の横で硬貨がごみ箱に落ちるイラスト。",
    "caption": "waste money は「お金を無駄にする」。すぐ壊れた靴の横で硬貨がごみ箱に落ちるイラスト。"
  },
  "train-station": {
    "src": "images/vocabulary/new/train-station.svg",
    "alt": "ホームに列車が停まる駅のイラスト。",
    "caption": "train station は「駅」。ホームに列車が停まる駅のイラスト。"
  },
  "remove-the-stain": {
    "src": "images/vocabulary/new/remove-the-stain.svg",
    "alt": "石けんで洗う前の染みが付いた布と、洗ったあとに染みが消えた布が並ぶイラスト。",
    "caption": "衣服などに付いた染みを落とすことが remove the stain「染みを取る」です。"
  },
  "pick-up-a-language": {
    "src": "images/vocabulary/new/pick-up-a-language.svg",
    "alt": "仲間の会話を聞いた子どもが同じ表現を使うイラスト。",
    "caption": "pick up a language は「言語を身につける」。仲間の会話を聞いた子どもが同じ表現を使うイラスト。"
  },
  "measure-your-temperature": {
    "src": "images/vocabulary/new/measure-your-temperature.svg",
    "alt": "体温計を額に向けて体温を測るイラスト。",
    "caption": "measure your temperature は「体温を測る」。体温計を額に向けて体温を測るイラスト。"
  },
  "be-up-for": {
    "src": "images/vocabulary/new/be-up-for.svg",
    "alt": "映画の誘いに親指を立てて応じるイラスト。",
    "caption": "be up for は「〜に乗り気だ」。映画の誘いに親指を立てて応じるイラスト。"
  },
  "play-golf": {
    "src": "images/vocabulary/new/play-golf.svg",
    "alt": "グリーンでクラブを振って旗を狙うイラスト。",
    "caption": "play golf は「ゴルフをする」。グリーンでクラブを振って旗を狙うイラスト。"
  },
  "green-fields": {
    "src": "images/vocabulary/new/green-fields.svg",
    "alt": "なだらかな緑の野原が何重にも重なり、地平線まで見渡せるイラスト。",
    "caption": "一面の緑が遠くまで広がる green fields は「緑の野原」です。"
  },
  "walk-the-dog": {
    "src": "images/vocabulary/new/walk-the-dog.svg",
    "alt": "リードを持って犬と道を歩くイラスト。",
    "caption": "walk the dog は「犬を散歩させる」。リードを持って犬と道を歩くイラスト。"
  },
  "green-beans": {
    "src": "images/vocabulary/new/green-beans.svg",
    "alt": "細長い緑色のいんげん豆を、数本まとめてフライパンに加えるイラスト。",
    "caption": "細長い緑のさやごと食べる野菜が green beans「いんげん豆」です。"
  },
  "borrow-money": {
    "src": "images/vocabulary/new/borrow-money.svg",
    "alt": "兄から紙幣を受け取る人のイラスト。",
    "caption": "borrow money は「お金を借りる」。兄から紙幣を受け取る人のイラスト。"
  },
  "railway-station": {
    "src": "images/vocabulary/new/railway-station.svg",
    "alt": "時計の付いた古い駅舎のホームで、線路に入ってきた電車を乗客が待つイラスト。",
    "caption": "列車が停まり、乗客が乗り降りする場所が railway station「鉄道駅」です。"
  },
  "get-the-stain-out": {
    "src": "images/vocabulary/new/get-the-stain-out.svg",
    "alt": "染みのついた布を洗い白く戻すイラスト。",
    "caption": "get the stain out は「染みを落とす」。染みのついた布を洗い白く戻すイラスト。"
  },
  "look-over-your-notes": {
    "src": "images/vocabulary/new/look-over-your-notes.svg",
    "alt": "寝る前に開いたノートを見直すイラスト。",
    "caption": "look over your notes は「ノートに目を通す」。寝る前に開いたノートを見直すイラスト。"
  },
  "see-a-doctor": {
    "src": "images/vocabulary/new/see-a-doctor.svg",
    "alt": "医師が患者の胸に聴診器を当てるイラスト。",
    "caption": "see a doctor は「医者に診てもらう」。医師が患者の胸に聴診器を当てるイラスト。"
  },
  "feel-like-doing": {
    "src": "images/vocabulary/new/feel-like-doing.svg",
    "alt": "甘いケーキを思い浮かべる人のイラスト。",
    "caption": "feel like doing は「〜したい気がする」。甘いケーキを思い浮かべる人のイラスト。"
  },
  "play-table-tennis": {
    "src": "images/vocabulary/new/play-table-tennis.svg",
    "alt": "ネット越しに卓球の球を打ち合うイラスト。",
    "caption": "play table tennis は「卓球をする」。ネット越しに卓球の球を打ち合うイラスト。"
  },
  "deep-forest": {
    "src": "images/vocabulary/new/deep-forest.svg",
    "alt": "何重にも木が重なる森の奥のイラスト。",
    "caption": "deep forest は「深い森」。何重にも木が重なる森の奥のイラスト。"
  },
  "take-out-the-trash": {
    "src": "images/vocabulary/new/take-out-the-trash.svg",
    "alt": "夜に家からごみ袋を持って出るイラスト。",
    "caption": "take out the trash は「ゴミを出す」。夜に家からごみ袋を持って出るイラスト。"
  },
  "a-fresh-salad": {
    "src": "images/vocabulary/new/a-fresh-salad.svg",
    "alt": "水滴の付いたみずみずしい葉野菜とトマトのサラダを、食卓で二人分の小皿に取り分けるイラスト。",
    "caption": "みずみずしい葉野菜やトマトを使った a fresh salad は「新鮮なサラダ」です。"
  },
  "lend-money": {
    "src": "images/vocabulary/new/lend-money.svg",
    "alt": "相手にお金を貸し渡すイラスト。",
    "caption": "lend money は「お金を貸す」。相手にお金を貸し渡すイラスト。"
  },
  "underground-station": {
    "src": "images/vocabulary/new/underground-station.svg",
    "alt": "地上から地下鉄のホームへ続く階段のイラスト。",
    "caption": "underground station は「地下鉄の駅」。地上から地下鉄のホームへ続く階段のイラスト。"
  },
  "soak-the-clothes": {
    "src": "images/vocabulary/new/soak-the-clothes.svg",
    "alt": "水を張ったたらいに服を浸すイラスト。",
    "caption": "soak the clothes は「服を浸しておく」。水を張ったたらいに服を浸すイラスト。"
  },
  "go-over-a-lesson": {
    "src": "images/vocabulary/new/go-over-a-lesson.svg",
    "alt": "先生と前の授業の図を確かめ直すイラスト。",
    "caption": "go over a lesson は「授業を復習する」。先生と前の授業の図を確かめ直すイラスト。"
  },
  "go-to-the-doctor": {
    "src": "images/vocabulary/new/go-to-the-doctor.svg",
    "alt": "診療所の入口に向かう人のイラスト。",
    "caption": "go to the doctor は「医者に行く」。診療所の入口に向かう人のイラスト。"
  },
  "care-to-join-us": {
    "src": "images/vocabulary/new/care-to-join-us.svg",
    "alt": "お茶を飲んでいる二人のうち一人が空いている椅子を示し、通りかかった人を席に誘うイラスト。",
    "caption": "「お茶にご一緒にいかがですか」と声をかけるように、care to join us は「ご一緒にいかがですか」です。"
  },
  "play-a-match": {
    "src": "images/vocabulary/new/play-a-match.svg",
    "alt": "ユニフォームの違う二組が向かい合って試合をするイラスト。",
    "caption": "play a match は「試合をする」。ユニフォームの違う二組が向かい合って試合をするイラスト。"
  },
  "mountain-range": {
    "src": "images/vocabulary/new/mountain-range.svg",
    "alt": "峰が幾重にも続く山脈のイラスト。",
    "caption": "mountain range は「山脈」。峰が幾重にも続く山脈のイラスト。"
  },
  "take-out-the-garbage": {
    "src": "images/vocabulary/new/take-out-the-garbage.svg",
    "alt": "朝日に照らされた回収用のごみ箱へ袋を運ぶイラスト。",
    "caption": "take out the garbage は「ゴミを出す」。朝日に照らされた回収用のごみ箱へ袋を運ぶイラスト。"
  },
  "steamed-vegetables": {
    "src": "images/vocabulary/new/steamed-vegetables.svg",
    "alt": "せいろから湯気が立つ蒸し野菜のイラスト。",
    "caption": "steamed vegetables は「蒸し野菜」。せいろから湯気が立つ蒸し野菜のイラスト。"
  },
  "owe-money": {
    "src": "images/vocabulary/new/owe-money.svg",
    "alt": "銀行の返済明細に未払いが残るイラスト。",
    "caption": "owe money は「借金がある」。銀行の返済明細に未払いが残るイラスト。"
  },
  "take-the-subway": {
    "src": "images/vocabulary/new/take-the-subway.svg",
    "alt": "地下のホームから列車に乗り込むイラスト。",
    "caption": "take the subway は「地下鉄に乗る」。地下のホームから列車に乗り込むイラスト。"
  },
  "wring-out-the-clothes": {
    "src": "images/vocabulary/new/wring-out-the-clothes.svg",
    "alt": "ぬれた布を両手でねじって水を絞るイラスト。",
    "caption": "wring out the clothes は「服の水を絞る」。ぬれた布を両手でねじって水を絞るイラスト。"
  },
  "brush-up-on-grammar": {
    "src": "images/vocabulary/new/brush-up-on-grammar.svg",
    "alt": "語順の並びを見直して文法を復習するイラスト。",
    "caption": "brush up on grammar は「文法を復習する」。語順の並びを見直して文法を復習するイラスト。"
  },
  "go-to-the-hospital": {
    "src": "images/vocabulary/new/go-to-the-hospital.svg",
    "alt": "タクシーで病院の玄関に着くイラスト。",
    "caption": "go to the hospital は「病院に行く」。タクシーで病院の玄関に着くイラスト。"
  },
  "fancy-a-drink": {
    "src": "images/vocabulary/new/fancy-a-drink.svg",
    "alt": "仕事を終えた相手を飲み物に誘うイラスト。",
    "caption": "fancy a drink は「一杯どう?」。仕事を終えた相手を飲み物に誘うイラスト。"
  },
  "have-a-game": {
    "src": "images/vocabulary/new/have-a-game.svg",
    "alt": "向かい合ってチェスを一局するイラスト。",
    "caption": "have a game は「試合をする；1局やる」。向かい合ってチェスを一局するイラスト。"
  },
  "river-bank": {
    "src": "images/vocabulary/new/river-bank.svg",
    "alt": "川岸に敷物を広げて昼食をとるイラスト。",
    "caption": "river bank は「川岸」。川岸に敷物を広げて昼食をとるイラスト。"
  },
  "water-the-plants": {
    "src": "images/vocabulary/new/water-the-plants.svg",
    "alt": "じょうろから鉢植えに水を注ぐイラスト。",
    "caption": "water the plants は「植物に水をやる」。じょうろから鉢植えに水を注ぐイラスト。"
  },
  "add-some-salt": {
    "src": "images/vocabulary/new/add-some-salt.svg",
    "alt": "小さなスプーンにのせた白い塩を、泡が立つ沸騰した鍋の湯に加えるイラスト。",
    "caption": "沸騰した湯などに塩を少し入れることが add some salt「塩を少し加える」です。"
  },
  "make-money": {
    "src": "images/vocabulary/new/make-money.svg",
    "alt": "古本を渡して代金を受け取るイラスト。",
    "caption": "make money は「お金を稼ぐ」。古本を渡して代金を受け取るイラスト。"
  },
  "subway-line": {
    "src": "images/vocabulary/new/subway-line.svg",
    "alt": "色分けした地下鉄の路線と乗換駅のイラスト。",
    "caption": "subway line は「地下鉄の路線」。色分けした地下鉄の路線と乗換駅のイラスト。"
  },
  "air-dry-the-clothes": {
    "src": "images/vocabulary/new/air-dry-the-clothes.svg",
    "alt": "晴れた日に物干しに服を掛けて乾かすイラスト。",
    "caption": "air-dry the clothes は「服を自然乾燥させる」。晴れた日に物干しに服を掛けて乾かすイラスト。"
  },
  "figure-out-the-answer": {
    "src": "images/vocabulary/new/figure-out-the-answer.svg",
    "alt": "ばらばらの手がかりから答えを見つけた人のイラスト。",
    "caption": "figure out the answer は「答えを突き止める」。ばらばらの手がかりから答えを見つけた人のイラスト。"
  },
  "at-the-doctors-office": {
    "src": "images/vocabulary/new/at-the-doctors-office.svg",
    "alt": "診療所の受付で知り合いと会うイラスト。",
    "caption": "at the doctor's office は「医院で」。診療所の受付で知り合いと会うイラスト。"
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
    "alt": "水槽の魚に餌を落とすイラスト。",
    "caption": "feed the fish は「魚に餌をやる」。水槽の魚に餌を落とすイラスト。"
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
    "alt": "バスの開いたドアから段を降りるイラスト。",
    "caption": "get off the bus は「バスを降りる」。バスの開いたドアから段を降りるイラスト。"
  },
  "use-fabric-softener": {
    "src": "images/vocabulary/new/use-fabric-softener.svg",
    "alt": "花のマークのボトルからキャップに取った柔軟剤を洗濯機の投入口に注ぐイラスト。",
    "caption": "洗濯物をふんわり仕上げるため柔軟剤を入れることが use fabric softener「柔軟剤を使う」です。"
  },
  "work-out-a-problem": {
    "src": "images/vocabulary/new/work-out-a-problem.svg",
    "alt": "二人で紙に図を書いて問題を解くイラスト。",
    "caption": "work out a problem は「問題を解く」。二人で紙に図を書いて問題を解くイラスト。"
  },
  "in-the-waiting-room": {
    "src": "images/vocabulary/new/in-the-waiting-room.svg",
    "alt": "診察を待って椅子に座る人たちのイラスト。",
    "caption": "in the waiting room は「待合室で」。診察を待って椅子に座る人たちのイラスト。"
  },
  "are-you-free-on": {
    "src": "images/vocabulary/new/are-you-free-on.svg",
    "alt": "週の予定表の空いている午後を指し、友人にその日の都合を尋ねるイラスト。",
    "caption": "are you free on は「〜は空いていますか」です。「土曜日の午後は空いていますか」のように、曜日や日付を続けて都合を尋ねます。"
  },
  "run-a-marathon": {
    "src": "images/vocabulary/new/run-a-marathon.svg",
    "alt": "長いコースを走りゴールテープを切るイラスト。",
    "caption": "run a marathon は「マラソンを走る」。長いコースを走りゴールテープを切るイラスト。"
  },
  "calm-sea": {
    "src": "images/vocabulary/new/calm-sea.svg",
    "alt": "水平線まで波がほとんど立たない穏やかな海のイラスト。",
    "caption": "calm sea は「穏やかな海」。水平線まで波がほとんど立たない穏やかな海のイラスト。"
  },
  "pack-ones-bag": {
    "src": "images/vocabulary/new/pack-ones-bag.svg",
    "alt": "月の見える部屋で服をかばんに詰める人のイラスト。",
    "caption": "pack one's bag は「かばんに荷物を詰める」という意味です。"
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
    "alt": "台の上のシャツにアイロンを当てる人のイラスト。",
    "caption": "iron the shirt は「シャツにアイロンをかける」という意味です。"
  },
  "come-up-with-an-idea": {
    "src": "images/vocabulary/new/come-up-with-an-idea.svg",
    "alt": "頭にひらめいた電球を思い浮かべる人のイラスト。",
    "caption": "come up with an idea は「アイデアを思いつく」という意味です。"
  },
  "stay-in-the-hospital": {
    "src": "images/vocabulary/new/stay-in-the-hospital.svg",
    "alt": "病院のベッドで数日を過ごす人のイラスト。",
    "caption": "stay in the hospital は「入院する」という意味です。"
  },
  "have-time-for-coffee": {
    "src": "images/vocabulary/new/have-time-for-coffee.svg",
    "alt": "時計を見ながらコーヒーを飲む時間を確かめる二人のイラスト。",
    "caption": "have time for coffee は「コーヒーを飲む時間がある」という意味です。"
  },
  "finish-a-race": {
    "src": "images/vocabulary/new/finish-a-race.svg",
    "alt": "走者が競走のゴールテープを切る瞬間のイラスト。",
    "caption": "finish a race は「レースを完走する」という意味です。"
  },
  "high-tide": {
    "src": "images/vocabulary/new/high-tide.svg",
    "alt": "海水が桟橋の柱と岩の高い位置まで達し、浜辺の砂が細く残る満潮のイラスト。",
    "caption": "潮が満ちて海面が高くなり、砂浜が狭くなるときが high tide「満潮」です。"
  },
  "pack-a-lunch": {
    "src": "images/vocabulary/new/pack-a-lunch.svg",
    "alt": "サンドイッチや野菜を弁当箱に詰める場面のイラスト。",
    "caption": "pack a lunch は「弁当を詰める」という意味です。"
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
    "alt": "アイロンの横に整えた服が積まれている場面のイラスト。",
    "caption": "iron the clothes は「服にアイロンをかける」という意味です。"
  },
  "hand-out-worksheets": {
    "src": "images/vocabulary/new/hand-out-worksheets.svg",
    "alt": "教師が生徒の机へプリントを配る場面のイラスト。",
    "caption": "hand out worksheets は「プリントを配る」という意味です。"
  },
  "go-into-hospital": {
    "src": "images/vocabulary/new/go-into-hospital.svg",
    "alt": "夜に荷物を持って病院の入口へ向かう人のイラスト。",
    "caption": "go into hospital は「入院する」という意味です。"
  },
  "treat-someone-to-lunch": {
    "src": "images/vocabulary/new/treat-someone-to-lunch.svg",
    "alt": "相手のランチ代を払おうと硬貨を差し出す人のイラスト。",
    "caption": "treat someone to lunch は「〜にランチをごちそうする」という意味です。"
  },
  "come-in-first": {
    "src": "images/vocabulary/new/come-in-first.svg",
    "alt": "勝者が中央の一番高い表彰台に立つ場面のイラスト。",
    "caption": "come in first は「1位になる」という意味です。"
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
    "alt": "明るいカフェで小さな硬貨を払い気軽に飲み物を楽しむ二人のイラスト。",
    "caption": "cheap and cheerful は「安くて気軽な」という意味です。"
  },
  "bus-fare": {
    "src": "images/vocabulary/new/bus-fare.svg",
    "alt": "バスの入口で、乗客が硬貨を運賃箱の投入口に落とすイラスト。",
    "caption": "バスに乗るために支払うお金が bus fare「バス代」です。"
  },
  "hang-up-the-clothes": {
    "src": "images/vocabulary/new/hang-up-the-clothes.svg",
    "alt": "服を掛けたハンガーを横棒に掛ける手のイラスト。",
    "caption": "hang up the clothes は「服を掛ける」という意味です。"
  },
  "fill-in-the-blanks": {
    "src": "images/vocabulary/new/fill-in-the-blanks.svg",
    "alt": "問題用紙の空いている枠に鉛筆で答えを書き入れる場面のイラスト。",
    "caption": "fill in the blanks は「空欄を埋める」という意味です。"
  },
  "come-out-of-hospital": {
    "src": "images/vocabulary/new/come-out-of-hospital.svg",
    "alt": "荷物を持って病院の出口から外へ出る人のイラスト。",
    "caption": "come out of hospital は「退院する」という意味です。"
  },
  "take-someone-out": {
    "src": "images/vocabulary/new/take-someone-out.svg",
    "alt": "両親を家から連れ出しランチの席に案内する人のイラスト。",
    "caption": "take someone out は「〜を連れ出す；ごちそうする」という意味です。"
  },
  "come-in-last": {
    "src": "images/vocabulary/new/come-in-last.svg",
    "alt": "先頭の走者たちから離れ最後にゴールへ向かう走者のイラスト。",
    "caption": "come in last は「ビリになる」という意味です。"
  },
  "rising-sun": {
    "src": "images/vocabulary/new/rising-sun.svg",
    "alt": "ピンク色の空の下で地平線から昇る朝日のイラスト。",
    "caption": "rising sun は「朝日」という意味です。"
  },
  "lock-the-door": {
    "src": "images/vocabulary/new/lock-the-door.svg",
    "alt": "ドアの鍵穴に差した鍵を手で回して施錠する場面のイラスト。",
    "caption": "lock the door は「ドアに鍵をかける」という意味です。"
  },
  "a-spoonful-of-sugar": {
    "src": "images/vocabulary/new/a-spoonful-of-sugar.svg",
    "alt": "ふちいっぱいに白い砂糖をのせたスプーンを、紅茶のカップの上にかざすイラスト。",
    "caption": "スプーンにすくった砂糖一杯分が a spoonful of sugar「スプーン一杯の砂糖」です。"
  },
  "good-value-for-money": {
    "src": "images/vocabulary/new/good-value-for-money.svg",
    "alt": "ノートパソコンの品質と支払う硬貨を見比べる場面のイラスト。",
    "caption": "good value for money は「お金に見合う価値」という意味です。"
  },
  "bus-pass": {
    "src": "images/vocabulary/new/bus-pass.svg",
    "alt": "バスの絵が付いた定期券を車内の読み取り機にかざし、そばに何日も使えることを示す月間カレンダーがあるイラスト。",
    "caption": "決められた期間などにバスへ繰り返し乗れる券が bus pass「バスの定期券」です。"
  },
  "take-in-the-laundry": {
    "src": "images/vocabulary/new/take-in-the-laundry.svg",
    "alt": "雨が降りそうな空の下で洗濯物を家に取り込む人のイラスト。",
    "caption": "take in the laundry は「洗濯物を取り込む」という意味です。"
  },
  "cross-out-a-word": {
    "src": "images/vocabulary/new/cross-out-a-word.svg",
    "alt": "文の中の一語に横線を引いて消す場面のイラスト。",
    "caption": "cross out a word は「語を取り消し線で消す」という意味です。"
  },
  "take-care-of-yourself": {
    "src": "images/vocabulary/new/take-care-of-yourself.svg",
    "alt": "冬にマフラーを巻き温かい飲み物を用意して体をいたわる人のイラスト。",
    "caption": "take care of yourself は「体を大切にする」という意味です。"
  },
  "come-over-for-a-drink": {
    "src": "images/vocabulary/new/come-over-for-a-drink.svg",
    "alt": "夜に友人を家へ招き飲み物を用意する場面のイラスト。",
    "caption": "come over for a drink は「飲みに来る」という意味です。"
  },
  "pull-ahead": {
    "src": "images/vocabulary/new/pull-ahead.svg",
    "alt": "走者がもう一人を追い抜いて前に出る場面のイラスト。",
    "caption": "pull ahead は「先行する」という意味です。"
  },
  "setting-sun": {
    "src": "images/vocabulary/new/setting-sun.svg",
    "alt": "谷の向こうの地平線へ沈みかけた夕日のイラスト。",
    "caption": "setting sun は「夕日」という意味です。"
  },
  "leave-the-house": {
    "src": "images/vocabulary/new/leave-the-house.svg",
    "alt": "朝の時計を背にかばんを持って家を出る人のイラスト。",
    "caption": "leave the house は「家を出る」という意味です。"
  },
  "drizzle-with-olive-oil": {
    "src": "images/vocabulary/new/drizzle-with-olive-oil.svg",
    "alt": "料理の上にオリーブオイルを細く垂らす場面のイラスト。",
    "caption": "drizzle with olive oil は「オリーブオイルをかける」という意味です。"
  },
  "worth-the-money": {
    "src": "images/vocabulary/new/worth-the-money.svg",
    "alt": "カメラの性能と価格を見比べて納得する場面のイラスト。",
    "caption": "worth the money は「値段に見合う」という意味です。"
  },
  "shuttle-bus": {
    "src": "images/vocabulary/new/shuttle-bus.svg",
    "alt": "飛行機の見える空港とスーツケース置き場のあるホテルの間を、同じ小型バスが往復するイラスト。",
    "caption": "空港とホテルのような決まった区間を往復するバスが shuttle bus「シャトルバス」です。"
  },
  "take-down-the-laundry": {
    "src": "images/vocabulary/new/take-down-the-laundry.svg",
    "alt": "正午に物干しから乾いた洗濯物を下ろす人のイラスト。",
    "caption": "take down the laundry は「洗濯物を下ろす」という意味です。"
  },
  "keep-up-the-good-work": {
    "src": "images/vocabulary/new/keep-up-the-good-work.svg",
    "alt": "よくできた課題が続き次もその調子だと励まされる人のイラスト。",
    "caption": "keep up the good work は「良い調子を保つ」という意味です。"
  },
  "look-after-yourself": {
    "src": "images/vocabulary/new/look-after-yourself.svg",
    "alt": "旅行かばんのそばで水分をとり体をいたわる人のイラスト。",
    "caption": "look after yourself は「自分の体を大事にする」という意味です。"
  },
  "drop-by-later": {
    "src": "images/vocabulary/new/drop-by-later.svg",
    "alt": "夜の予定を示す時計と後で訪ねる家の入口のイラスト。",
    "caption": "drop by later は「後で立ち寄る」という意味です。"
  },
  "give-it-a-try": {
    "src": "images/vocabulary/new/give-it-a-try.svg",
    "alt": "初めての工作に手を伸ばし試してみる人のイラスト。",
    "caption": "give it a try は「試してみる」という意味です。"
  },
  "full-moon": {
    "src": "images/vocabulary/new/full-moon.svg",
    "alt": "夜空にまん丸く明るい月が浮かぶ場面のイラスト。",
    "caption": "full moon は「満月」という意味です。"
  },
  "leave-for-work": {
    "src": "images/vocabulary/new/leave-for-work.svg",
    "alt": "朝に仕事かばんを持って職場へ向かう人のイラスト。",
    "caption": "leave for work は「仕事に出かける」という意味です。"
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
    "alt": "月の出ている時間に道路を走る夜行バスのイラスト。",
    "caption": "night bus は「夜行バス」という意味です。"
  },
  "stack-the-towels": {
    "src": "images/vocabulary/new/stack-the-towels.svg",
    "alt": "たたんだタオルを戸棚の中に重ねる場面のイラスト。",
    "caption": "stack the towels は「タオルを積み重ねる」という意味です。"
  },
  "learn-something-new": {
    "src": "images/vocabulary/new/learn-something-new.svg",
    "alt": "本を読み初めて知ったことにひらめく人のイラスト。",
    "caption": "learn something new は「新しいことを学ぶ」という意味です。"
  },
  "feel-under-the-weather": {
    "src": "images/vocabulary/new/feel-under-the-weather.svg",
    "alt": "温かい飲み物と体温計をそばに置きベッドで休む人のイラスト。",
    "caption": "feel under the weather は「体調がすぐれない」という意味です。"
  },
  "stop-by-for-a-visit": {
    "src": "images/vocabulary/new/stop-by-for-a-visit.svg",
    "alt": "訪ねてきた人を玄関で迎える場面のイラスト。",
    "caption": "stop by for a visit は「訪問のため立ち寄る」という意味です。"
  },
  "have-a-go": {
    "src": "images/vocabulary/new/have-a-go.svg",
    "alt": "ダーツの的へ向けて矢を投げようとする人のイラスト。",
    "caption": "have a go は「やってみる」という意味です。"
  },
  "starry-night": {
    "src": "images/vocabulary/new/starry-night.svg",
    "alt": "晴れた夜空に数多くの星が輝く風景のイラスト。",
    "caption": "starry night は「星空の夜」という意味です。"
  },
  "head-out": {
    "src": "images/vocabulary/new/head-out.svg",
    "alt": "開いた玄関から今まさに外へ出ようとする人のイラスト。",
    "caption": "head out は「出かける」という意味です。"
  },
  "taste-for-seasoning": {
    "src": "images/vocabulary/new/taste-for-seasoning.svg",
    "alt": "料理を出す前にスプーンで味付けを確かめる人のイラスト。",
    "caption": "taste for seasoning は「味を見る」という意味です。"
  },
  "a-rip-off": {
    "src": "images/vocabulary/new/a-rip-off.svg",
    "alt": "一杯のコーヒーに多すぎる代金を請求され驚く人のイラスト。",
    "caption": "a rip-off は「ぼったくり」という意味です。"
  },
  "double-decker-bus": {
    "src": "images/vocabulary/new/double-decker-bus.svg",
    "alt": "時計塔のある街を、窓が上下二段に並んだ赤いバスが走るイラスト。",
    "caption": "乗客が座る階が上下二つあるバスが double-decker bus「2階建てバス」です。"
  },
  "wash-the-towels": {
    "src": "images/vocabulary/new/wash-the-towels.svg",
    "alt": "タオルを洗濯機に入れて洗う場面のイラスト。",
    "caption": "wash the towels は「タオルを洗う」という意味です。"
  },
  "practice-speaking": {
    "src": "images/vocabulary/new/practice-speaking.svg",
    "alt": "友達どうしで会話を交わし話す練習をする場面のイラスト。",
    "caption": "practice speaking は「話す練習をする」という意味です。"
  },
  "be-off-school": {
    "src": "images/vocabulary/new/be-off-school.svg",
    "alt": "学校を休み家のベッドで過ごしている子どものイラスト。",
    "caption": "be off school は「学校を休んでいる」という意味です。"
  },
  "pay-a-visit-to": {
    "src": "images/vocabulary/new/pay-a-visit-to.svg",
    "alt": "二人が玄関のある母校に向かって歩くイラスト。",
    "caption": "pay a visit to は「〜を訪ねる」。二人が玄関のある母校に向かって歩く場面を描いています。"
  },
  "go-all-out": {
    "src": "images/vocabulary/new/go-all-out.svg",
    "alt": "決勝のトラックで選手が勢いよく走るイラスト。",
    "caption": "go all out は「全力を尽くす」。決勝のトラックで選手が勢いよく走る場面を描いています。"
  },
  "bright-moonlight": {
    "src": "images/vocabulary/new/bright-moonlight.svg",
    "alt": "夜道を丸い月の明かりが照らすイラスト。",
    "caption": "bright moonlight は「明るい月明かり」。夜道を丸い月の明かりが照らす場面を描いています。"
  },
  "set-off-for-work": {
    "src": "images/vocabulary/new/set-off-for-work.svg",
    "alt": "朝の時計を背に、かばんを持った人が玄関から出るイラスト。",
    "caption": "set off for work は「仕事に向けて出発する」。朝の時計を背に、かばんを持った人が玄関から出る場面を描いています。"
  },
  "season-with-salt": {
    "src": "images/vocabulary/new/season-with-salt.svg",
    "alt": "塩入れから料理の上に塩を振るイラスト。",
    "caption": "season with salt は「塩で味付けする」。塩入れから料理の上に塩を振る場面を描いています。"
  },
  "rip-off": {
    "src": "images/vocabulary/new/rip-off.svg",
    "alt": "小さな商品に高い値札が付き、買い手が驚くイラスト。",
    "caption": "rip off は「ぼったくる」。小さな商品に高い値札が付き、買い手が驚く場面を描いています。"
  },
  "bus-route": {
    "src": "images/vocabulary/new/bus-route.svg",
    "alt": "街の地図にバスが通る道筋を太い線で描き、その上に出発地から終点までの停留所を丸印で示したイラスト。",
    "caption": "バスがどの道を通り、どの停留所に寄るかを示す道筋が bus route「バス路線」です。"
  },
  "dry-the-clothes": {
    "src": "images/vocabulary/new/dry-the-clothes.svg",
    "alt": "日差しと風のあるバルコニーに服を干すイラスト。",
    "caption": "dry the clothes は「服を乾かす」。日差しと風のあるバルコニーに服を干す場面を描いています。"
  },
  "improve-your-pronunciation": {
    "src": "images/vocabulary/new/improve-your-pronunciation.svg",
    "alt": "イヤホンで見本の音を聴きながらマイクに向かって発音し、練習後の音の波形が見本に近づくイラスト。",
    "caption": "見本を聴いて声に出す練習などで発音を良くすることが improve your pronunciation「発音を改善する」です。"
  },
  "get-a-prescription": {
    "src": "images/vocabulary/new/get-a-prescription.svg",
    "alt": "診察後に患者が白衣の医師から処方箋を受け取るイラスト。",
    "caption": "get a prescription は「処方箋をもらう」。診察後に患者が白衣の医師から処方箋を受け取る場面を描いています。"
  },
  "go-for-a-walk-together": {
    "src": "images/vocabulary/new/go-for-a-walk-together.svg",
    "alt": "木々のある道を二人が並んで散歩するイラスト。",
    "caption": "go for a walk together は「一緒に散歩に行く」。木々のある道を二人が並んで散歩する場面を描いています。"
  },
  "play-it-safe": {
    "src": "images/vocabulary/new/play-it-safe.svg",
    "alt": "相手がいる遠い方向を避けて、近くの味方へボールをパスするイラスト。",
    "caption": "play it safe は「安全策を取る」。相手がいる遠い方向を避けて、近くの味方へボールをパスする場面を描いています。"
  },
  "clean-water": {
    "src": "images/vocabulary/new/clean-water.svg",
    "alt": "村の家々のそばに透明な水を表す大きなしずくと確認の印があるイラスト。",
    "caption": "clean water は「きれいな水」。村の家々のそばに透明な水を表す大きなしずくと確認の印がある場面を描いています。"
  },
  "get-going": {
    "src": "images/vocabulary/new/get-going.svg",
    "alt": "開けた玄関を背にして二人が荷物を持って出発するイラスト。",
    "caption": "get going は「出発する；始める」。開けた玄関を背にして二人が荷物を持って出発する場面を描いています。"
  },
  "bake-a-cake": {
    "src": "images/vocabulary/new/bake-a-cake.svg",
    "alt": "オーブンの中で丸いケーキの生地が膨らむイラスト。",
    "caption": "bake a cake は「ケーキを焼く」。オーブンの中で丸いケーキの生地が膨らむ場面を描いています。"
  },
  "cost-a-fortune": {
    "src": "images/vocabulary/new/cost-a-fortune.svg",
    "alt": "高級そうな腕時計の値札のそばに硬貨が何段も並ぶイラスト。",
    "caption": "cost a fortune は「大金がかかる」。高級そうな腕時計の値札のそばに硬貨が何段も並ぶ場面を描いています。"
  },
  "coach-trip": {
    "src": "images/vocabulary/new/coach-trip.svg",
    "alt": "海沿いの道を大型バスが走るイラスト。",
    "caption": "coach trip は「長距離バスの旅」。海沿いの道を大型バスが走る場面を描いています。"
  },
  "put-the-clothes-in-the-dryer": {
    "src": "images/vocabulary/new/put-the-clothes-in-the-dryer.svg",
    "alt": "人が前面扉を開いた乾燥機へ服を入れるイラスト。",
    "caption": "put the clothes in the dryer は「服を乾燥機に入れる」。人が前面扉を開いた乾燥機へ服を入れる場面を描いています。"
  },
  "build-vocabulary": {
    "src": "images/vocabulary/new/build-vocabulary.svg",
    "alt": "本の右側に覚えた語を表すカードが積み上がるイラスト。",
    "caption": "build vocabulary は「語彙を増やす」。本の右側に覚えた語を表すカードが積み上がる場面を描いています。"
  },
  "fill-a-prescription": {
    "src": "images/vocabulary/new/fill-a-prescription.svg",
    "alt": "薬局のカウンターで処方箋を渡し、薬を受け取るイラスト。",
    "caption": "fill a prescription は「処方箋で薬を調剤してもらう」。薬局のカウンターで処方箋を渡し、薬を受け取る場面を描いています。"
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
    "alt": "朝食を残したまま、人が玄関から勢いよく飛び出すイラスト。",
    "caption": "rush out は「慌てて飛び出す」。朝食を残したまま、人が玄関から勢いよく飛び出す場面を描いています。"
  },
  "make-some-cookies": {
    "src": "images/vocabulary/new/make-some-cookies.svg",
    "alt": "二人で生地を広げ、丸く抜いたクッキーを天板に並べるイラスト。",
    "caption": "make some cookies は「クッキーを作る」。二人で生地を広げ、丸く抜いたクッキーを天板に並べる場面を描いています。"
  },
  "cost-an-arm-and-a-leg": {
    "src": "images/vocabulary/new/cost-an-arm-and-a-leg.svg",
    "alt": "二枚のチケットに対してたくさんの硬貨が並ぶイラスト。",
    "caption": "cost an arm and a leg は「ものすごく高い」。二枚のチケットに対してたくさんの硬貨が並ぶ場面を描いています。"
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
    "alt": "鼻風邪の人が水のコップと薬を前に錠剤を口元へ運ぶイラスト。",
    "caption": "take medicine for a cold は「風邪薬を飲む」。鼻風邪の人が水のコップと薬を前に錠剤を口元へ運ぶ場面を描いています。"
  },
  "have-a-drink-together": {
    "src": "images/vocabulary/new/have-a-drink-together.svg",
    "alt": "二人がテーブルを挟んでグラスを掲げるイラスト。",
    "caption": "have a drink together は「一緒に飲む」。二人がテーブルを挟んでグラスを掲げる場面を描いています。"
  },
  "lose-by-a-point": {
    "src": "images/vocabulary/new/lose-by-a-point.svg",
    "alt": "得点板で青緑のチームが赤いチームにあと一つ及ばず、選手が肩を落とすイラスト。",
    "caption": "lose by a point は「1点差で負ける」。得点板で青緑のチームが赤いチームにあと一つ及ばず、選手が肩を落とす場面を描いています。"
  },
  "tall-trees": {
    "src": "images/vocabulary/new/tall-trees.svg",
    "alt": "小さな古い家を背の高い木々が囲むイラスト。",
    "caption": "tall trees は「高い木々」。小さな古い家を背の高い木々が囲む場面を描いています。"
  },
  "hurry-up": {
    "src": "images/vocabulary/new/hurry-up.svg",
    "alt": "出発時刻が迫り、スピード線を残しながら人が急いで走るイラスト。",
    "caption": "hurry up は「急ぐ」。出発時刻が迫り、スピード線を残しながら人が急いで走る場面を描いています。"
  },
  "preheat-the-oven": {
    "src": "images/vocabulary/new/preheat-the-oven.svg",
    "alt": "材料を載せた天板をオーブンの外に置き、食材が入っていない庫内を先に温めるイラスト。",
    "caption": "食材を入れる前にオーブンを温めておくことが preheat the oven「オーブンを予熱する」です。"
  },
  "break-the-bank": {
    "src": "images/vocabulary/new/break-the-bank.svg",
    "alt": "夕食を前に、財布の横に少額の硬貨が並ぶイラスト。",
    "caption": "break the bank は「大金を使う」。夕食を前に、財布の横に少額の硬貨が並ぶ場面を描いています。"
  },
  "train-timetable": {
    "src": "images/vocabulary/new/train-timetable.svg",
    "alt": "ノートパソコンの画面に電車の便と時刻が行ごとに並ぶイラスト。",
    "caption": "train timetable は「電車の時刻表」。ノートパソコンの画面に電車の便と時刻が行ごとに並ぶ場面を描いています。"
  },
  "turn-on-the-washing-machine": {
    "src": "images/vocabulary/new/turn-on-the-washing-machine.svg",
    "alt": "指で洗濯機の電源ボタンを押し、ドラムが回り始めるイラスト。",
    "caption": "turn on the washing machine は「洗濯機の電源を入れる」。指で洗濯機の電源ボタンを押し、ドラムが回り始める場面を描いています。"
  },
  "stay-focused": {
    "src": "images/vocabulary/new/stay-focused.svg",
    "alt": "時計のある講義室で講義を聞きながらノートを取るイラスト。",
    "caption": "stay focused は「集中を保つ」。時計のある講義室で講義を聞きながらノートを取る場面を描いています。"
  },
  "have-an-operation": {
    "src": "images/vocabulary/new/have-an-operation.svg",
    "alt": "手術台の患者の膝を医療スタッフが照明の下で確認するイラスト。",
    "caption": "have an operation は「手術を受ける」。手術台の患者の膝を医療スタッフが照明の下で確認する場面を描いています。"
  },
  "throw-a-party": {
    "src": "images/vocabulary/new/throw-a-party.svg",
    "alt": "風船と旗で飾り付けた部屋で、主催者がケーキや飲み物を用意し、訪ねてきた友人たちを迎えるイラスト。",
    "caption": "人を招いてお祝いの場を用意することが throw a party「パーティーを開く」です。"
  },
  "win-by-a-point": {
    "src": "images/vocabulary/new/win-by-a-point.svg",
    "alt": "得点板で一つ上回ったチームの選手が腕を上げるイラスト。",
    "caption": "win by a point は「1点差で勝つ」。得点板で一つ上回ったチームの選手が腕を上げる場面を描いています。"
  },
  "natural-habitat": {
    "src": "images/vocabulary/new/natural-habitat.svg",
    "alt": "森と川が広がる地形の中に野生の動物がいるイラスト。",
    "caption": "natural habitat は「自然の生息地」。森と川が広がる地形の中に野生の動物がいる場面を描いています。"
  },
  "be-in-a-hurry": {
    "src": "images/vocabulary/new/be-in-a-hurry.svg",
    "alt": "時計を気にしながら、かばんを手に慌ただしく走るイラスト。",
    "caption": "be in a hurry は「急いでいる」。時計を気にしながら、かばんを手に慌ただしく走る場面を描いています。"
  },
  "grease-the-pan": {
    "src": "images/vocabulary/new/grease-the-pan.svg",
    "alt": "生地を流す前の焼き型に刷毛で油を塗るイラスト。",
    "caption": "grease the pan は「型に油を塗る」。生地を流す前の焼き型に刷毛で油を塗る場面を描いています。"
  },
  "for-a-song": {
    "src": "images/vocabulary/new/for-a-song.svg",
    "alt": "自転車に付いた値札のそばに硬貨が一枚だけ置かれているイラスト。",
    "caption": "for a song は「二束三文で」。自転車に付いた値札のそばに硬貨が一枚だけ置かれている場面を描いています。"
  },
  "be-delayed": {
    "src": "images/vocabulary/new/be-delayed.svg",
    "alt": "電車がまだ来ないホームで乗客が時計を見上げ、発車予定の時刻と遅れた時刻が並ぶイラスト。",
    "caption": "予定していた時刻より遅れることが be delayed「遅れる」です。電車や飛行機の遅れを伝えるときにも使います。"
  },
  "turn-off-the-iron": {
    "src": "images/vocabulary/new/turn-off-the-iron.svg",
    "alt": "アイロンを台に置き、電源プラグをコンセントから抜くイラスト。",
    "caption": "turn off the iron は「アイロンの電源を切る」。アイロンを台に置き、電源プラグをコンセントから抜く場面を描いています。"
  },
  "get-distracted": {
    "src": "images/vocabulary/new/get-distracted.svg",
    "alt": "机で勉強していた人が、光って振動するスマートフォンに目を向け、開いた本から注意がそれるイラスト。",
    "caption": "勉強中に携帯の通知が気になるように、注意が別のものにそれることが get distracted「気が散る」です。"
  },
  "have-surgery": {
    "src": "images/vocabulary/new/have-surgery.svg",
    "alt": "手術室で医療スタッフが照明の下の患者を取り囲むイラスト。",
    "caption": "have surgery は「外科手術を受ける」。手術室で医療スタッフが照明の下の患者を取り囲む場面を描いています。"
  },
  "hold-a-welcome-party": {
    "src": "images/vocabulary/new/hold-a-welcome-party.svg",
    "alt": "飾り付けをした部屋で二人が真ん中の新しい仲間を迎えるイラスト。",
    "caption": "hold a welcome party は「歓迎会を開く」。飾り付けをした部屋で二人が真ん中の新しい仲間を迎える場面を描いています。"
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
    "alt": "予定時刻を過ぎた時計の下で、かばんを持った人が出口へ急ぐイラスト。",
    "caption": "run late は「遅れている」。予定時刻を過ぎた時計の下で、かばんを持った人が出口へ急ぐ場面を描いています。"
  },
  "pour-the-batter": {
    "src": "images/vocabulary/new/pour-the-batter.svg",
    "alt": "泡立て器を置いた台で、ボウルのなめらかな生地を空のケーキ型に流し入れるイラスト。",
    "caption": "焼く前のどろっとした生地を型などに注ぐことが pour the batter「生地を流し入れる」です。"
  },
  "for-sale": {
    "src": "images/vocabulary/new/for-sale.svg",
    "alt": "売り場のテーブルに値札が下がっているイラスト。",
    "caption": "for sale は「売り物で」。売り場のテーブルに値札が下がっている場面を描いています。"
  },
  "miss-your-connection": {
    "src": "images/vocabulary/new/miss-your-connection.svg",
    "alt": "旅行者が空港に着いたとき、乗り継ぐ飛行機が既に出発したことを示すイラスト。",
    "caption": "miss your connection は「乗り継ぎに遅れる」。旅行者が空港に着いたとき、乗り継ぐ飛行機が既に出発したことを示す場面を描いています。"
  },
  "brush-your-teeth": {
    "src": "images/vocabulary/new/brush-your-teeth.svg",
    "alt": "口を開いた人が泡の付いた歯ブラシを前歯に当て、歯を磨くイラスト。",
    "caption": "食事のあとなどに歯ブラシで歯をきれいにすることが brush your teeth「歯を磨く」です。"
  },
  "put-off-studying": {
    "src": "images/vocabulary/new/put-off-studying.svg",
    "alt": "机に置いた勉強道具から先の日付へ矢印が伸びるイラスト。",
    "caption": "put off studying は「勉強を先延ばしにする」。机に置いた勉強道具から先の日付へ矢印が伸びる場面を描いています。"
  },
  "recover-from-illness": {
    "src": "images/vocabulary/new/recover-from-illness.svg",
    "alt": "寝込んでいた人が回復して外を歩けるようになるイラスト。",
    "caption": "recover from illness は「病気から回復する」。寝込んでいた人が回復して外を歩けるようになる場面を描いています。"
  },
  "save-a-seat-for": {
    "src": "images/vocabulary/new/save-a-seat-for.svg",
    "alt": "二人が座るテーブルの真ん中の席に荷物を置いて空けておくイラスト。",
    "caption": "save a seat for は「〜のために席を取っておく」。二人が座るテーブルの真ん中の席に荷物を置いて空けておく場面を描いています。"
  },
  "keep-possession": {
    "src": "images/vocabulary/new/keep-possession.svg",
    "alt": "同じ色のチームの三選手が互いにパスを回すイラスト。",
    "caption": "keep possession は「ボールを保持する」。同じ色のチームの三選手が互いにパスを回す場面を描いています。"
  },
  "save-the-planet": {
    "src": "images/vocabulary/new/save-the-planet.svg",
    "alt": "地球のまわりに、自転車に乗る人、資源を分別する箱、灯りのスイッチを切る手を並べたイラスト。",
    "caption": "自転車で移動したり資源を分別したりする小さな行動も、save the planet「地球を守る」ことにつながります。"
  },
  "be-late-for-work": {
    "src": "images/vocabulary/new/be-late-for-work.svg",
    "alt": "始業後の時刻を示す時計の下でかばんを持った人が職場に駆け込むイラスト。",
    "caption": "be late for work は「仕事に遅れる」。始業後の時刻を示す時計の下でかばんを持った人が職場に駆け込む場面を描いています。"
  },
  "a-slice-of-cake": {
    "src": "images/vocabulary/new/a-slice-of-cake.svg",
    "alt": "二段のスポンジとクリームが見える三角形のケーキ一切れが皿に載り、奥には切り分けた残りのケーキがあるイラスト。",
    "caption": "丸いケーキから切り分けた一切れが a slice of cake「ケーキ一切れ」です。"
  },
  "half-price": {
    "src": "images/vocabulary/new/half-price.svg",
    "alt": "元の値札の下に硬貨が四枚、値下げ後の値札の下に二枚並ぶイラスト。",
    "caption": "half price は「半額」。元の値札の下に硬貨が四枚、値下げ後の値札の下に二枚並ぶ場面を描いています。"
  },
  "platform-announcement": {
    "src": "images/vocabulary/new/platform-announcement.svg",
    "alt": "電車のそばのホームで、天井に取り付けたスピーカーから音が流れ、旅行者が耳に手を当てるイラスト。",
    "caption": "駅のホームで乗客に向けて流れる放送が platform announcement「ホームのアナウンス」です。"
  },
  "wash-your-face": {
    "src": "images/vocabulary/new/wash-your-face.svg",
    "alt": "洗面台に身をかがめて水を両手ですくい、顔に当てるイラスト。",
    "caption": "wash your face は「顔を洗う」。洗面台に身をかがめて水を両手ですくい、顔に当てる場面を描いています。"
  },
  "cram-for-an-exam": {
    "src": "images/vocabulary/new/cram-for-an-exam.svg",
    "alt": "深夜の時計と月を背に、試験に向けて本と問題用紙を広げるイラスト。",
    "caption": "cram for an exam は「一夜漬けする」。深夜の時計と月を背に、試験に向けて本と問題用紙を広げる場面を描いています。"
  },
  "get-well-soon": {
    "src": "images/vocabulary/new/get-well-soon.svg",
    "alt": "ベッドで休む人の枕元で、見舞いに来た人が花とハートのカードを差し出すイラスト。",
    "caption": "病気やけがで休んでいる人に「早く良くなってね」と回復を願うときは get well soon と言います。"
  },
  "pick-someone-up": {
    "src": "images/vocabulary/new/pick-someone-up.svg",
    "alt": "路肩の車に荷物を持った人が近づき、運転手が迎えに来た場面のイラスト。",
    "caption": "7時に迎えに行きます。 この場面の pick someone up は「〜を車で迎える」という意味です。"
  },
  "pass-to-a-teammate": {
    "src": "images/vocabulary/new/pass-to-a-teammate.svg",
    "alt": "ゴール前のサッカー場で、緑のユニフォームの選手が、相手選手をよけて同じ色の味方へボールを送るイラスト。",
    "caption": "同じチームの別の選手へボールを送ることが pass to a teammate「味方にパスする」です。"
  },
  "cut-down-trees": {
    "src": "images/vocabulary/new/cut-down-trees.svg",
    "alt": "切り株から斜めに離れた幹と、横に建ち始めた家が見えるイラスト。",
    "caption": "彼らは家を建てるために木を切り倒した。 この場面の cut down trees は「木を切り倒す」という意味です。"
  },
  "be-on-time": {
    "src": "images/vocabulary/new/be-on-time.svg",
    "alt": "約束の時計と入口の時計が同じ時刻を指す中、かばんを持った人が到着したイラスト。",
    "caption": "彼女はいつも時間通りだ。 この場面の be on time は「時間通りである」という意味です。"
  },
  "a-scoop-of-ice-cream": {
    "src": "images/vocabulary/new/a-scoop-of-ice-cream.svg",
    "alt": "丸くすくったアイスクリーム一玉を、アイス用のスクープから器の上にのせるイラスト。",
    "caption": "スクープですくった一玉分のアイスクリームが a scoop of ice cream「アイスクリーム一杯」です。"
  },
  "full-price": {
    "src": "images/vocabulary/new/full-price.svg",
    "alt": "服に付いた元の値札の横に、値引き前の全額を示す硬貨が並ぶイラスト。",
    "caption": "定価では絶対払いません。 この場面の full price は「定価」という意味です。"
  },
  "sleeper-train": {
    "src": "images/vocabulary/new/sleeper-train.svg",
    "alt": "月の出た夜に走る列車の窓から、寝台で横になった乗客が見えるイラスト。",
    "caption": "私たちは寝台列車で夜通し移動しました。 この場面の sleeper train は「寝台列車」という意味です。"
  },
  "dry-your-hair": {
    "src": "images/vocabulary/new/dry-your-hair.svg",
    "alt": "人物が濡れた髪をタオルで包み、両手で押さえて乾かすイラスト。",
    "caption": "彼女はタオルで髪を乾かしました。 この場面の dry your hair は「髪を乾かす」という意味です。"
  },
  "go-to-work": {
    "src": "images/vocabulary/new/go-to-work.svg",
    "alt": "朝の時計の下、かばんを持った人が家から職場の建物に向かうイラスト。",
    "caption": "私は8時に仕事に行く。 この場面の go to work は「仕事に行く」という意味です。"
  },
  "feel-like-a-new-person": {
    "src": "images/vocabulary/new/feel-like-a-new-person.svg",
    "alt": "旅行前に肩を落としていた人が、休暇の後には腕を上げていきいきしているイラスト。",
    "caption": "休暇の後、生まれ変わったように感じました。 この場面の feel like a new person は「生まれ変わったように感じる」という意味です。"
  },
  "meet-at-the-entrance": {
    "src": "images/vocabulary/new/meet-at-the-entrance.svg",
    "alt": "大きく開いた建物の入口の前で、左右からやってきた友人二人が手を上げて会うイラスト。",
    "caption": "建物や会場の入口を待ち合わせ場所にすることが meet at the entrance「入口で待ち合わせる」です。"
  },
  "shoot-at-the-goal": {
    "src": "images/vocabulary/new/shoot-at-the-goal.svg",
    "alt": "選手がゴールを狙って蹴ったボールが、ゴール枠の右上へ外れていくイラスト。",
    "caption": "彼女はゴールを狙ってシュートしましたが外しました。 この場面の shoot at the goal は「ゴールを狙ってシュートする」という意味です。"
  },
  "pick-up-litter": {
    "src": "images/vocabulary/new/pick-up-litter.svg",
    "alt": "公園の地面に身をかがめた人が紙ごみを拾い、ごみ袋に入れようとするイラスト。",
    "caption": "生徒は毎朝ごみを拾う。 この場面の pick up litter は「ごみを拾う」という意味です。"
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
    "alt": "店頭の商品に、元の値札に重なる特別価格の値札が付いているイラスト。",
    "caption": "今週は特別割引があります。 この場面の special offer は「特別割引」という意味です。"
  },
  "dining-car": {
    "src": "images/vocabulary/new/dining-car.svg",
    "alt": "列車の大きな窓越しに、テーブルを挟んで食事をする乗客が見える食堂車のイラスト。",
    "caption": "昼食は食堂車で出されます。 この場面の dining car は「食堂車」という意味です。"
  },
  "flush-the-toilet": {
    "src": "images/vocabulary/new/flush-the-toilet.svg",
    "alt": "便器の横のレバーを押すと、便器の中で青い水が渦を巻きながら流れるイラスト。",
    "caption": "レバーやボタンを使って便器に水を流すことが flush the toilet「トイレを流す」です。"
  },
  "leave-work-early": {
    "src": "images/vocabulary/new/leave-work-early.svg",
    "alt": "日が出ている時間に、職場の建物からかばんを持って帰る人のイラスト。",
    "caption": "彼女は今日早退した。 この場面の leave work early は「早退する」という意味です。"
  },
  "be-back-on-your-feet": {
    "src": "images/vocabulary/new/be-back-on-your-feet.svg",
    "alt": "ベッドで休んでいた人が、回復して起き上がり、日差しの中を自分の足で歩くイラスト。",
    "caption": "病気やけがから回復して、また活動できるようになることが be back on your feet「回復する」です。"
  },
  "bring-a-friend-along": {
    "src": "images/vocabulary/new/bring-a-friend-along.svg",
    "alt": "並んだ二人が、風船のある集まりの入口へ一緒に向かうイラスト。",
    "caption": "友達を連れてきてもいい? この場面の bring a friend along は「友達を連れてくる」という意味です。"
  },
  "head-the-ball": {
    "src": "images/vocabulary/new/head-the-ball.svg",
    "alt": "跳び上がった選手が額でボールに触れ、ゴールへ向きを変えるイラスト。",
    "caption": "彼はヘディングでボールをネットに入れました。 この場面の head the ball は「ヘディングする」という意味です。"
  },
  "keep-the-park-clean": {
    "src": "images/vocabulary/new/keep-the-park-clean.svg",
    "alt": "落ち葉を掃く人のそばにごみ箱があり、ベンチと小道がきれいになった公園のイラスト。",
    "caption": "ボランティアが毎週末公園をきれいに保つ。 この場面の keep the park clean は「公園をきれいに保つ」という意味です。"
  },
  "miss-the-bus": {
    "src": "images/vocabulary/new/miss-the-bus.svg",
    "alt": "バス停へ駆けてきた人の前で、閉じたドアのバスが走り去るイラスト。",
    "caption": "彼は今朝バスに乗り遅れた。 この場面の miss the bus は「バスに乗り遅れる」という意味です。"
  },
  "a-sweet-treat": {
    "src": "images/vocabulary/new/a-sweet-treat.svg",
    "alt": "パン屋のショーケースに並んだ甘い焼き菓子からカップケーキを選び、店員が差し出すイラスト。",
    "caption": "楽しみやご褒美に食べる甘いお菓子が a sweet treat「甘いお菓子」です。"
  },
  "buy-one-get-one-free": {
    "src": "images/vocabulary/new/buy-one-get-one-free.svg",
    "alt": "同じ商品が二つ並び、一方には代金の硬貨、もう一方には代金不要の印が付くイラスト。",
    "caption": "1つ買うと1つ無料です。 この場面の buy one get one free は「1つ買うと1つ無料」という意味です。"
  },
  "carriage-number": {
    "src": "images/vocabulary/new/carriage-number.svg",
    "alt": "切符の目立つ欄と列車のドア横に同じ印があり、乗る車両を照合できるイラスト。",
    "caption": "切符で車両番号を確認してください。 この場面の carriage number は「車両番号」という意味です。"
  },
  "change-the-toilet-paper": {
    "src": "images/vocabulary/new/change-the-toilet-paper.svg",
    "alt": "洗面所のホルダーに新しい白いトイレットペーパーを取り付け、使い切った茶色い芯は脇に置くイラスト。",
    "caption": "使い切ったロールを外し、新しいロールを付けることが change the toilet paper「トイレットペーパーを替える」です。"
  },
  "work-overtime": {
    "src": "images/vocabulary/new/work-overtime.svg",
    "alt": "窓の外に月が出た後も、机で書類とパソコンを使って働く人のイラスト。",
    "caption": "私たちは一週間ずっと残業した。 この場面の work overtime は「残業する」という意味です。"
  },
  "take-a-turn-for-the-worse": {
    "src": "images/vocabulary/new/take-a-turn-for-the-worse.svg",
    "alt": "ベッドの患者のそばで、健康状態を示すグラフが下向きに転じるイラスト。",
    "caption": "彼の健康状態が悪化しました。 この場面の take a turn for the worse は「病状が悪化する」という意味です。"
  },
  "count-me-in": {
    "src": "images/vocabulary/new/count-me-in.svg",
    "alt": "旅行の地図と荷物がある机を囲み、一人が自分を指して仲間に加わりたいと伝えるイラスト。",
    "caption": "誘いや計画に自分も参加したいと伝えるときの count me in は「私も入れて」です。"
  },
  "block-a-shot": {
    "src": "images/vocabulary/new/block-a-shot.svg",
    "alt": "ゴール前で選手が腕を広げてボールを止め、ボールが外へはね返るイラスト。",
    "caption": "ディフェンダーがシュートを防ぎました。 この場面の block a shot は「シュートを防ぐ」という意味です。"
  },
  "enjoy-nature": {
    "src": "images/vocabulary/new/enjoy-nature.svg",
    "alt": "川や木のある山の景色を眺めながら、二人が散策を楽しむイラスト。",
    "caption": "今週末は自然を楽しもう。 この場面の enjoy nature は「自然を楽しむ」という意味です。"
  },
  "wait-for-the-bus": {
    "src": "images/vocabulary/new/wait-for-the-bus.svg",
    "alt": "雨の中、バス停の屋根の下で二人が座ってバスを待つイラスト。",
    "caption": "私たちは雨の中バスを待った。 この場面の wait for the bus は「バスを待つ」という意味です。"
  },
  "cool-on-a-rack": {
    "src": "images/vocabulary/new/cool-on-a-rack.svg",
    "alt": "焼き上がったクッキーを網状のラックに並べ、湯気を逃がしながら冷ますイラスト。",
    "caption": "焼いたものを網にのせ、底にも空気が通るようにして冷ますことが cool on a rack「ラックの上で冷ます」です。"
  },
  "big-discount": {
    "src": "images/vocabulary/new/big-discount.svg",
    "alt": "旧価格の横に六枚並んだ硬貨が、新しい価格では一枚に減っているイラスト。",
    "caption": "彼らは大きな割引をしてくれました。 この場面の big discount は「大きな割引」という意味です。"
  },
  "get-a-seat": {
    "src": "images/vocabulary/new/get-a-seat.svg",
    "alt": "電車のドアのすぐそばの空席に乗客が座り、隣の座席には別の乗客が並ぶイラスト。",
    "caption": "車内などで空いている場所を見つけ、座る場所を確保することが get a seat「席を確保する」です。"
  },
  "hang-the-towels": {
    "src": "images/vocabulary/new/hang-the-towels.svg",
    "alt": "タオル掛けの棒に二枚のタオルを掛け、最後の一枚を手で整えるイラスト。",
    "caption": "タオルをラックに掛けてください。 この場面の hang the towels は「タオルを掛ける」という意味です。"
  },
  "work-shifts": {
    "src": "images/vocabulary/new/work-shifts.svg",
    "alt": "勤務表の時間帯が色分けされ、日中と夜の担当者が交代するイラスト。",
    "caption": "看護師は病院でシフト制で働く。 この場面の work shifts は「シフト制で働く」という意味です。"
  },
  "be-on-the-mend": {
    "src": "images/vocabulary/new/be-on-the-mend.svg",
    "alt": "ベッドでぐったりしていた人が、まだ毛布をかけながらも、座って温かい飲み物を口にできるようになるイラスト。",
    "caption": "少しずつ体調が良くなっている途中なら、be on the mend「回復しつつある」と言えます。"
  },
  "sounds-like-a-good-idea": {
    "src": "images/vocabulary/new/sounds-like-a-good-idea.svg",
    "alt": "一人がキャンプを提案し、向かいの人がうなずいて賛成するイラスト。",
    "caption": "それはいい考えですね。 この場面の sounds like a good idea は「いい考えですね」という意味です。"
  },
  "tackle-an-opponent": {
    "src": "images/vocabulary/new/tackle-an-opponent.svg",
    "alt": "サッカーでボールを持つ相手に、別の選手が踏み込んでボールを奪おうとするイラスト。",
    "caption": "彼は相手にクリーンにタックルしました。 この場面の tackle an opponent は「相手にタックルする」という意味です。"
  },
  "blossom-in-spring": {
    "src": "images/vocabulary/new/blossom-in-spring.svg",
    "alt": "春の日差しの下で、木の枝に並ぶ濃い色のつぼみがほころび、淡い花が開くイラスト。",
    "caption": "つぼみが春に開いて花になることが blossom in spring「春に咲く」です。"
  },
  "take-the-train": {
    "src": "images/vocabulary/new/take-the-train.svg",
    "alt": "ホームの乗客が、ドアの開いた列車に向かって歩くイラスト。",
    "caption": "彼女は電車で仕事に行く。 この場面の take the train は「電車に乗る」という意味です。"
  },
  "a-cup-of-coffee": {
    "src": "images/vocabulary/new/a-cup-of-coffee.svg",
    "alt": "受け皿に載ったカップ一杯のコーヒーから湯気が立つイラスト。",
    "caption": "コーヒーを一杯いかがですか。 この場面の a cup of coffee は「コーヒー一杯」という意味です。"
  },
  "discount-card": {
    "src": "images/vocabulary/new/discount-card.svg",
    "alt": "会計で提示するカードの横に、値札と価格が下がる印が描かれたイラスト。",
    "caption": "割引カードはお持ちですか。 この場面の discount card は「割引カード」という意味です。"
  },
  "packed-train": {
    "src": "images/vocabulary/new/packed-train.svg",
    "alt": "列車の窓いっぱいに、肩が触れそうなほど乗客が詰まった満員電車のイラスト。",
    "caption": "私は毎朝の満員電車が嫌いです。 この場面の packed train は「満員電車」という意味です。"
  },
  "run-out-of-soap": {
    "src": "images/vocabulary/new/run-out-of-soap.svg",
    "alt": "空になった石鹸ボトルのポンプを押しても、差し出した手に何も出ないイラスト。",
    "caption": "また石鹸がなくなりました。 この場面の run out of soap は「石鹸がなくなる」という意味です。"
  },
  "do-a-part-time-job": {
    "src": "images/vocabulary/new/do-a-part-time-job.svg",
    "alt": "店のレジで、勤務表の一部の時間に入って接客するアルバイトの人のイラスト。",
    "caption": "彼女は週末にアルバイトをする。 この場面の do a part-time job は「アルバイトをする」という意味です。"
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
    "alt": "試合中に膝を痛めた選手が、地面に座り込んで痛む箇所を押さえるイラスト。",
    "caption": "彼は試合中にけがをしました。 この場面の get injured は「けがをする」という意味です。"
  },
  "in-the-open-air": {
    "src": "images/vocabulary/new/in-the-open-air.svg",
    "alt": "木々と青空の下、屋根のない舞台で演奏する人たちを、芝生に座った観客が楽しむイラスト。",
    "caption": "コンサートなどを建物の外で開くときの in the open air は「屋外で」です。"
  },
  "get-on-the-bus": {
    "src": "images/vocabulary/new/get-on-the-bus.svg",
    "alt": "開いたドアとステップが見えるバスに、かばんを持った乗客が乗り込むイラスト。",
    "caption": "急いでバスに乗って。 この場面の get on the bus は「バスに乗る」という意味です。"
  },
  "black-coffee": {
    "src": "images/vocabulary/new/black-coffee.svg",
    "alt": "色の濃いコーヒーがカップに入り、砂糖を加えない印が添えられたイラスト。",
    "caption": "彼は砂糖なしのブラックコーヒーを飲みます。 この場面の black coffee は「ブラックコーヒー」という意味です。"
  },
  "price-tag": {
    "src": "images/vocabulary/new/price-tag.svg",
    "alt": "服の袖にひもで取り付けられた、大きな値札のイラスト。",
    "caption": "値札がありませんでした。 この場面の price tag は「値札」という意味です。"
  },
  "hop-on-a-bus": {
    "src": "images/vocabulary/new/hop-on-a-bus.svg",
    "alt": "海辺に向かう人が、開いたバスのドアにつかまり、片足をステップにかけて乗り込むイラスト。",
    "caption": "近距離の移動などで気軽にバスへさっと乗ることが hop on a bus「バスにさっと乗る」です。"
  },
  "pay-the-rent": {
    "src": "images/vocabulary/new/pay-the-rent.svg",
    "alt": "住まいの絵に向けて、家賃の書類と代金を渡す様子を示すイラスト。",
    "caption": "私たちは一日に家賃を払います。 この場面の pay the rent は「家賃を払う」という意味です。"
  },
  "look-for-a-job": {
    "src": "images/vocabulary/new/look-for-a-job.svg",
    "alt": "街の求人掲示板で、仕事を示す募集に虫眼鏡を当てて探す人のイラスト。",
    "caption": "私は中心街で仕事を探している。 この場面の look for a job は「仕事を探す」という意味です。"
  },
  "have-a-check-up": {
    "src": "images/vocabulary/new/have-a-check-up.svg",
    "alt": "診察室で患者が腕に測定用の帯を巻き、医師が血圧計を見ているイラスト。",
    "caption": "身体の状態を医師に診てもらうことが have a check-up「健康診断を受ける」です。"
  },
  "id-love-to": {
    "src": "images/vocabulary/new/id-love-to.svg",
    "alt": "パーティーの誘いを受けた人が笑顔で手を上げ、ぜひ参加したい気持ちを示すイラスト。",
    "caption": "ぜひあなたのパーティーに参加したいです。 この場面の i'd love to は「ぜひそうしたいです」という意味です。"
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
    "alt": "列車の開いたドアから、かばんを持つ乗客がホームに降りるイラスト。",
    "caption": "私は渋谷で電車を降りた。 この場面の get off the train は「電車を降りる」という意味です。"
  },
  "coffee-with-milk": {
    "src": "images/vocabulary/new/coffee-with-milk.svg",
    "alt": "白いミルクを注ぐと、カップのコーヒーに淡い色の渦ができるイラスト。",
    "caption": "私は朝はミルク入りコーヒーが好きです。 この場面の coffee with milk は「ミルク入りコーヒー」という意味です。"
  },
  "price-range": {
    "src": "images/vocabulary/new/price-range.svg",
    "alt": "安い値札と高い値札の間を線で結び、選べる価格の範囲を示したイラスト。",
    "caption": "ご予算の価格帯はいくらですか。 この場面の price range は「価格帯」という意味です。"
  },
  "ride-the-bus": {
    "src": "images/vocabulary/new/ride-the-bus.svg",
    "alt": "かばんを持った子どもたちが、バスの座席に座って学校へ向かうイラスト。",
    "caption": "乗客としてバスに乗って移動することを ride the bus「バスに乗る」といいます。"
  },
  "pay-the-bills": {
    "src": "images/vocabulary/new/pay-the-bills.svg",
    "alt": "複数の請求書を前に、パソコン上で支払いを済ませたイラスト。",
    "caption": "私は請求書をオンラインで払います。 この場面の pay the bills は「請求書を払う」という意味です。"
  },
  "apply-for-a-job": {
    "src": "images/vocabulary/new/apply-for-a-job.svg",
    "alt": "求人の画面で応募欄を入力し、送信する人のイラスト。",
    "caption": "彼はネットで仕事に応募した。 この場面の apply for a job は「仕事に応募する」という意味です。"
  },
  "medical-insurance": {
    "src": "images/vocabulary/new/medical-insurance.svg",
    "alt": "医療費の明細を、医療のしるしとチェックマークが付いた盾が覆っているイラスト。",
    "caption": "病気やけがの治療にかかる費用に備える保険が medical insurance「医療保険」です。"
  },
  "id-be-happy-to": {
    "src": "images/vocabulary/new/id-be-happy-to.svg",
    "alt": "重い箱を持つ人に、もう一人が笑顔で手を差し出して手伝いを申し出るイラスト。",
    "caption": "喜んでお手伝いします。 この場面の i'd be happy to は「喜んで〜します」という意味です。"
  },
  "play-the-guitar": {
    "src": "images/vocabulary/new/play-the-guitar.svg",
    "alt": "ギターを抱えた人が片手で弦を押さえ、もう片方の手で弾くイラスト。",
    "caption": "彼はギターをとても上手に弾きます。 この場面の play the guitar は「ギターを弾く」という意味です。"
  },
  "by-the-sea": {
    "src": "images/vocabulary/new/by-the-sea.svg",
    "alt": "砂浜に建つ家のすぐそばまで海が広がるイラスト。",
    "caption": "彼らは海のそばに住んでいる。 この場面の by the sea は「海のそばで」という意味です。"
  },
  "get-to-work": {
    "src": "images/vocabulary/new/get-to-work.svg",
    "alt": "時計が9時を指し、職場の入口に着いた人のイラスト。",
    "caption": "get to work は「職場に着く」。一日の仕事を始める場所に到着する場面です。"
  },
  "brew-some-tea": {
    "src": "images/vocabulary/new/brew-some-tea.svg",
    "alt": "急須からカップにお茶を注いでいるイラスト。",
    "caption": "brew some tea は「お茶を入れる」。茶葉をお湯でいれて、お茶を用意するときに使います。"
  },
  "cut-the-price": {
    "src": "images/vocabulary/new/cut-the-price.svg",
    "alt": "硬貨二枚の値札が一枚分に下がるイラスト。",
    "caption": "cut the price は「値段を下げる」。店が商品につけた値段を引き下げることです。"
  },
  "be-on-board": {
    "src": "images/vocabulary/new/be-on-board.svg",
    "alt": "乗り物の窓から座っている乗客が見えるイラスト。",
    "caption": "be on board は「搭乗している；乗船している」。飛行機や船などにすでに乗っている状態を表します。"
  },
  "pay-the-electricity-bill": {
    "src": "images/vocabulary/new/pay-the-electricity-bill.svg",
    "alt": "稲妻マークのある請求書と、硬貨と支払い完了の印のイラスト。",
    "caption": "pay the electricity bill は「電気代を払う」。家庭で使った電気の料金を支払うときに使います。"
  },
  "get-a-job": {
    "src": "images/vocabulary/new/get-a-job.svg",
    "alt": "面接の机で書類を受け取る人と採用を示すチェック印のイラスト。",
    "caption": "get a job は「仕事を得る」。応募した職に採用されることです。"
  },
  "health-insurance": {
    "src": "images/vocabulary/new/health-insurance.svg",
    "alt": "医療の十字がついた盾が診療費の書類を覆うイラスト。",
    "caption": "health insurance は「健康保険」。病気やけがの治療費の負担を軽くする保険です。"
  },
  "im-in": {
    "src": "images/vocabulary/new/im-in.svg",
    "alt": "ピクニックの相談をしている二人に向かって、もう一人が手を挙げて参加を伝えるイラスト。",
    "caption": "ピクニックなどに自分も加わると答えるときの i'm in は「参加するよ」です。"
  },
  "play-the-piano": {
    "src": "images/vocabulary/new/play-the-piano.svg",
    "alt": "鍵盤に手を伸ばしてピアノを演奏する人のイラスト。",
    "caption": "play the piano は「ピアノを弾く」。ピアノの鍵盤を押して曲を演奏することです。"
  },
  "in-the-mountains": {
    "src": "images/vocabulary/new/in-the-mountains.svg",
    "alt": "山々に囲まれた谷に小さな家が建っているイラスト。",
    "caption": "in the mountains は「山で」。山が連なる地域で過ごしたり暮らしたりする場所を表します。"
  },
  "drive-to-work": {
    "src": "images/vocabulary/new/drive-to-work.svg",
    "alt": "道路を走る車とその先にある職場の建物のイラスト。",
    "caption": "drive to work は「車で仕事に行く」。ふだん車を運転して職場へ通うことです。"
  },
  "a-cup-of-tea": {
    "src": "images/vocabulary/new/a-cup-of-tea.svg",
    "alt": "紅茶の入ったカップが湯気を立てているイラスト。",
    "caption": "a cup of tea は「紅茶一杯」。カップ一杯分の紅茶を指します。"
  },
  "raise-the-price": {
    "src": "images/vocabulary/new/raise-the-price.svg",
    "alt": "右側の値札が上がり硬貨が増えるイラスト。",
    "caption": "raise the price は「値段を上げる」。店などが商品の価格を引き上げることです。"
  },
  "board-the-train": {
    "src": "images/vocabulary/new/board-the-train.svg",
    "alt": "ホームから列車の開いた扉へ進む人のイラスト。",
    "caption": "board the train は「列車に乗り込む」。駅のホームから列車に乗り込む動作を表します。"
  },
  "rent-an-apartment": {
    "src": "images/vocabulary/new/rent-an-apartment.svg",
    "alt": "集合住宅と契約書、鍵と硬貨が並ぶイラスト。",
    "caption": "rent an apartment は「アパートを借りる」。家賃を払ってアパートに住む契約を結ぶことです。"
  },
  "quit-a-job": {
    "src": "images/vocabulary/new/quit-a-job.svg",
    "alt": "職場の机に書類を残し、荷物を持って出る人のイラスト。",
    "caption": "quit a job は「仕事を辞める」。自分の意思で勤めている仕事を辞める場面です。"
  },
  "the-emergency-room": {
    "src": "images/vocabulary/new/the-emergency-room.svg",
    "alt": "ストレッチャーが十字印のある病院の入口へ向かうイラスト。",
    "caption": "the emergency room は「救急外来」。急な病気やけがに対応する病院の救急外来です。"
  },
  "sign-me-up": {
    "src": "images/vocabulary/new/sign-me-up.svg",
    "alt": "料理教室の申し込み用紙を指す人のイラスト。",
    "caption": "sign me up は「参加登録して」。教室などへの参加登録を相手に頼む表現です。"
  },
  "play-the-drums": {
    "src": "images/vocabulary/new/play-the-drums.svg",
    "alt": "ドラムセットの前で両手のばちを振る人のイラスト。",
    "caption": "play the drums は「ドラムを叩く」。ドラムを叩いてリズムを演奏することです。"
  },
  "on-the-beach": {
    "src": "images/vocabulary/new/on-the-beach.svg",
    "alt": "打ち寄せる波の手前の砂浜で、二人がネットをはさんでバレーボールをするイラスト。",
    "caption": "海のそばの砂浜で過ごす場面で、on the beach は「浜辺で」という意味です。"
  },
  "walk-to-school": {
    "src": "images/vocabulary/new/walk-to-school.svg",
    "alt": "子ども二人が校舎へ歩いて向かうイラスト。",
    "caption": "walk to school は「歩いて学校に行く」。学校まで徒歩で通うときに使います。"
  },
  "stir-in-sugar": {
    "src": "images/vocabulary/new/stir-in-sugar.svg",
    "alt": "砂糖の粒を入れたカップの紅茶を、細いスプーンでかき混ぜているイラスト。",
    "caption": "飲み物などに砂糖を加え、溶けるように混ぜることが stir in sugar「砂糖を混ぜ入れる」です。"
  },
  "fair-price": {
    "src": "images/vocabulary/new/fair-price.svg",
    "alt": "商品とその代金が天秤で釣り合うイラスト。",
    "caption": "fair price は「適正価格」。品物の価値に見合った値段を指します。"
  },
  "leave-the-station": {
    "src": "images/vocabulary/new/leave-the-station.svg",
    "alt": "時計のあるバスターミナルから、乗客を乗せたバスが道路に出ていくイラスト。",
    "caption": "バスや列車が乗り場を離れて出発することが leave the station「駅を出発する」です。"
  },
  "move-into-a-new-house": {
    "src": "images/vocabulary/new/move-into-a-new-house.svg",
    "alt": "段ボールを持った人が新居の玄関へ向かうイラスト。",
    "caption": "move into a new house は「新しい家に引っ越す」。新しい家で暮らし始めるために荷物を運び入れることです。"
  },
  "lose-a-job": {
    "src": "images/vocabulary/new/lose-a-job.svg",
    "alt": "通知を受け、荷物をまとめて職場を離れる人のイラスト。",
    "caption": "lose a job は「職を失う」。勤め先の都合などで、それまでの職を失うことです。"
  },
  "a-family-doctor": {
    "src": "images/vocabulary/new/a-family-doctor.svg",
    "alt": "家族が診察室で医師の診察を受けるイラスト。",
    "caption": "a family doctor は「かかりつけ医」。家族の健康を日頃から診てもらう医師を指します。"
  },
  "sure-why-not": {
    "src": "images/vocabulary/new/sure-why-not.svg",
    "alt": "散歩に誘われた人が笑顔でうなずき、二人で公園の遊歩道へ向かうイラスト。",
    "caption": "散歩などの提案に気軽に賛成するときの sure, why not は「いいね、そうしよう」です。"
  },
  "play-the-violin": {
    "src": "images/vocabulary/new/play-the-violin.svg",
    "alt": "肩に載せたバイオリンに弓を当てて弾く人のイラスト。",
    "caption": "play the violin は「バイオリンを弾く」。弓を弦に当ててバイオリンを演奏することです。"
  },
  "outdoor-activity": {
    "src": "images/vocabulary/new/outdoor-activity.svg",
    "alt": "木々と山に囲まれた場所で、二人がテントを張り、手前にザックを置いているイラスト。",
    "caption": "キャンプのように自然の中など屋外で行う活動を outdoor activity「屋外活動」といいます。"
  },
  "ride-a-bike": {
    "src": "images/vocabulary/new/ride-a-bike.svg",
    "alt": "自転車をこいで駅へ向かう人のイラスト。",
    "caption": "ride a bike は「自転車に乗る」。移動などのために自転車に乗ることです。"
  },
  "a-coffee-break": {
    "src": "images/vocabulary/new/a-coffee-break.svg",
    "alt": "仕事の合間に時計のそばでコーヒーを飲む人たちのイラスト。",
    "caption": "a coffee break は「コーヒー休憩」。作業をいったん止め、コーヒーを飲んで休む短い時間です。"
  },
  "best-price": {
    "src": "images/vocabulary/new/best-price.svg",
    "alt": "三つの値札を比べ、一番少ない硬貨の値札に印が付くイラスト。",
    "caption": "best price は「最安値」。価格を比べたときの最も安い値段を表します。"
  },
  "arrive-at-the-station": {
    "src": "images/vocabulary/new/arrive-at-the-station.svg",
    "alt": "駅舎の前の線路に、正面のライトを点けた列車がホームへ入ってくるイラスト。",
    "caption": "乗り物や人が駅に到着することが arrive at the station「駅に着く」です。"
  },
  "move-house": {
    "src": "images/vocabulary/new/move-house.svg",
    "alt": "荷物を積んだトラックが旧居から新居へ向かうイラスト。",
    "caption": "move house は「引っ越す」。住んでいる家を替えて引っ越すことです。"
  },
  "change-jobs": {
    "src": "images/vocabulary/new/change-jobs.svg",
    "alt": "作業用のエプロンを着ていた人が、新しい職場の机でパソコンを使って働くイラスト。",
    "caption": "働く先や仕事を替えることが change jobs「転職する」です。"
  },
  "ask-for-a-second-opinion": {
    "src": "images/vocabulary/new/ask-for-a-second-opinion.svg",
    "alt": "患者が診療の書類を携え、別の医師を訪ねるイラスト。",
    "caption": "ask for a second opinion は「セカンドオピニオンを求める」。最初の医師とは別の医師に見解を求めることです。"
  },
  "work-for-me": {
    "src": "images/vocabulary/new/work-for-me.svg",
    "alt": "予定表の候補から正午の時刻を選び、承諾の印を付けるイラスト。",
    "caption": "work for me は「(予定が)都合が合う」。提案された予定や時間が自分にとって都合がよいと伝えます。"
  },
  "play-an-instrument": {
    "src": "images/vocabulary/new/play-an-instrument.svg",
    "alt": "人がギターを抱えて弦を鳴らしているイラスト。",
    "caption": "play an instrument は「楽器を演奏する」。ギターやピアノなどの楽器を演奏することです。"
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
    "alt": "明細の各項目の金額をまとめ、合計を示すイラスト。",
    "caption": "total cost は「総額」。品代や費用をすべて足した金額です。"
  },
  "wait-for-a-train": {
    "src": "images/vocabulary/new/wait-for-a-train.svg",
    "alt": "駅のホームで何人かが列車を待って立っているイラスト。",
    "caption": "wait for a train は「電車を待つ」。駅で乗る列車が来るのを待つことです。"
  },
  "look-for-a-flat": {
    "src": "images/vocabulary/new/look-for-a-flat.svg",
    "alt": "並んだ住宅を虫眼鏡で確かめる人のイラスト。",
    "caption": "look for a flat は「アパートを探す」。借りられるアパートなどを探すときに使います。"
  },
  "start-a-business": {
    "src": "images/vocabulary/new/start-a-business.svg",
    "alt": "二人で新しい店の入口を開ける人たちのイラスト。",
    "caption": "start a business は「事業を始める」。新しく商売を立ち上げることです。"
  },
  "take-medicine-on-an-empty-stomach": {
    "src": "images/vocabulary/new/take-medicine-on-an-empty-stomach.svg",
    "alt": "空のお皿、錠剤、食べ物の入っていない胃のイラスト。",
    "caption": "take medicine on an empty stomach は「空腹時に薬を飲む」。食事を取っていない状態で薬を飲むことを表す表現です。"
  },
  "perfect-for-me": {
    "src": "images/vocabulary/new/perfect-for-me.svg",
    "alt": "7時を示す時計を見て明るく同意する人のイラスト。",
    "caption": "perfect for me は「私にぴったり」。提案された時間や物が自分にちょうどよいと伝えます。"
  },
  "take-music-lessons": {
    "src": "images/vocabulary/new/take-music-lessons.svg",
    "alt": "先生が楽譜を指し、生徒に音楽を教えるイラスト。",
    "caption": "take music lessons は「音楽のレッスンを受ける」。先生について楽器や歌などを習うことです。"
  },
  "in-the-afternoon": {
    "src": "images/vocabulary/new/in-the-afternoon.svg",
    "alt": "日が高い窓と午後3時の時計、授業の机のイラスト。",
    "caption": "in the afternoon は「午後に」。正午を過ぎてから夕方までの時間帯に起こることを表します。"
  },
  "check-the-weather": {
    "src": "images/vocabulary/new/check-the-weather.svg",
    "alt": "朝にスマートフォンで晴れや雨の予報を見るイラスト。",
    "caption": "check the weather は「天気を確認する」。外出前などに天気や天気予報を確かめることです。"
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
    "alt": "地下鉄の窓口に硬貨と乗車カードが置かれているイラスト。",
    "caption": "metro card は「地下鉄のカード」。地下鉄に乗るために運賃を支払うカードです。"
  },
  "find-a-place-to-live": {
    "src": "images/vocabulary/new/find-a-place-to-live.svg",
    "alt": "いくつかの住宅のうち、鍵を受け取る家に印が付いているイラスト。",
    "caption": "find a place to live は「住む場所を見つける」。暮らすための住宅を見つけることです。"
  },
  "run-a-company": {
    "src": "images/vocabulary/new/run-a-company.svg",
    "alt": "会社の建物の前で経営者が社員や業績を見守るイラスト。",
    "caption": "run a company は「会社を経営する」。会社を運営し、仕事や人員を管理することです。"
  },
  "take-medicine-after-meals": {
    "src": "images/vocabulary/new/take-medicine-after-meals.svg",
    "alt": "食事の皿の右に錠剤と水のコップがあるイラスト。",
    "caption": "take medicine after meals は「食後に薬を飲む」。食事を終えてから薬を飲む、という順番を表します。"
  },
  "im-free-that-day": {
    "src": "images/vocabulary/new/im-free-that-day.svg",
    "alt": "予定表で空いている日と3時の時計が示されているイラスト。",
    "caption": "i'm free that day は「その日は空いてる」。その日なら用事がなく、予定を入れられると伝える表現です。"
  },
  "take-piano-lessons": {
    "src": "images/vocabulary/new/take-piano-lessons.svg",
    "alt": "鍵盤の前で先生が弾くところを指さし、生徒が楽譜を見ながら練習するイラスト。",
    "caption": "先生からピアノの弾き方を教わることが take piano lessons「ピアノのレッスンを受ける」です。"
  },
  "at-midnight": {
    "src": "images/vocabulary/new/at-midnight.svg",
    "alt": "月の出た夜に、12時を指す駅の時計と列車が見えるイラスト。",
    "caption": "at midnight は「真夜中に」。夜と翌日の境目にあたる深夜0時を表します。"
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
    "alt": "山を背に走る列車と旅行かばんのイラスト。",
    "caption": "travel by train は「電車で旅行する」。旅の移動手段として列車を使うことです。"
  },
  "sign-a-lease": {
    "src": "images/vocabulary/new/sign-a-lease.svg",
    "alt": "部屋の間取り図と鍵が置かれた机の上で、借り手が契約書にペンで署名するイラスト。",
    "caption": "部屋などを借りる契約書に署名することが sign a lease「賃貸契約を結ぶ」です。"
  },
  "work-as-a-team": {
    "src": "images/vocabulary/new/work-as-a-team.svg",
    "alt": "三人が同じ机でパズルの部品を組み合わせるイラスト。",
    "caption": "work as a team は「チームで働く」。共通の目標に向けて協力して作業することです。"
  },
  "twice-a-day": {
    "src": "images/vocabulary/new/twice-a-day.svg",
    "alt": "朝と夜に、それぞれ一つずつの錠剤が並ぶイラスト。",
    "caption": "twice a day は「1日2回」。一日のうちに二回行う頻度を表します。"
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
    "alt": "地平線から太陽が昇り、鳥が飛ぶ空のイラスト。",
    "caption": "at sunrise は「日の出に」。朝、太陽が地平線から姿を現すころを表します。"
  },
  "look-at-the-clock": {
    "src": "images/vocabulary/new/look-at-the-clock.svg",
    "alt": "壁時計を見上げて驚く女性のイラスト。",
    "caption": "壁時計を見上げて驚く女性場面を描いています。look at the clock は「時計を見る」を表します。"
  },
  "orange-juice": {
    "src": "images/vocabulary/new/orange-juice.svg",
    "alt": "朝食の皿の横にオレンジとジュースがあるイラスト。",
    "caption": "朝食の皿の横にオレンジとジュースがある場面にあるように、orange juice は「オレンジジュース」を表します。"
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
    "alt": "一つの住まいを二人で使うイラスト。",
    "caption": "一つの住まいを二人で使う場面にあるように、share a flat は「アパートを共同で借りる」を表します。"
  },
  "work-under-pressure": {
    "src": "images/vocabulary/new/work-under-pressure.svg",
    "alt": "締切の時計と書類に囲まれて机に向かう人のイラスト。",
    "caption": "締切の時計と書類に囲まれて机に向かう人場面を描いています。work under pressure は「プレッシャーの中で働く」を表します。"
  },
  "feel-happy": {
    "src": "images/vocabulary/new/feel-happy.svg",
    "alt": "晴れやかな表情で歌う人のイラスト。",
    "caption": "晴れやかな表情で歌う人場面を描いています。feel happy は「幸せを感じる」を表します。"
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
    "alt": "浜辺の水平線に太陽が沈むイラスト。",
    "caption": "浜辺の水平線に太陽が沈む場面にあるように、at sunset は「日没に」を表します。"
  },
  "check-the-time": {
    "src": "images/vocabulary/new/check-the-time.svg",
    "alt": "腕時計の文字盤を手元で確認するイラスト。",
    "caption": "腕時計の文字盤を手元で確認する場面にあるように、check the time は「時間を確認する」を表します。"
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
    "alt": "燃料計が空を指して車が道路脇で止まるイラスト。",
    "caption": "燃料計が空を指して車が道路脇で止まる場面にあるように、run out of petrol は「ガソリンがなくなる」を表します。"
  },
  "live-on-the-second-floor": {
    "src": "images/vocabulary/new/live-on-the-second-floor.svg",
    "alt": "建物の地上階のすぐ上の住戸にいる人のイラスト。",
    "caption": "建物の地上階のすぐ上の住戸にいる人場面を描いています。live on the second floor は「二階に住む」を表します。"
  },
  "deal-with-customers": {
    "src": "images/vocabulary/new/deal-with-customers.svg",
    "alt": "カウンターで順番に客の相談に応じる店員のイラスト。",
    "caption": "カウンターで順番に客の相談に応じる店員場面を描いています。deal with customers は「顧客に対応する」を表します。"
  },
  "be-happy-about": {
    "src": "images/vocabulary/new/be-happy-about.svg",
    "alt": "届いた知らせを見て喜ぶ人のイラスト。",
    "caption": "届いた知らせを見て喜ぶ人場面を描いています。be happy about は「〜を喜んでいる」を表します。"
  },
  "i-cant-wait": {
    "src": "images/vocabulary/new/i-cant-wait.svg",
    "alt": "待ち合わせの写真と時計を見てそわそわする人のイラスト。",
    "caption": "待ち合わせの写真と時計を見てそわそわする人場面を描いています。i can't wait は「待ちきれない」を表します。"
  },
  "play-in-a-band": {
    "src": "images/vocabulary/new/play-in-a-band.svg",
    "alt": "ギターとドラムで一緒に演奏するバンドのイラスト。",
    "caption": "ギターとドラムで一緒に演奏するバンド場面を描いています。play in a band は「バンドで演奏する」を表します。"
  },
  "at-dawn": {
    "src": "images/vocabulary/new/at-dawn.svg",
    "alt": "明け方に家から畑へ向かう農家の人のイラスト。",
    "caption": "明け方に家から畑へ向かう農家の人場面を描いています。at dawn は「夜明けに」を表します。"
  },
  "grab-a-coffee": {
    "src": "images/vocabulary/new/grab-a-coffee.svg",
    "alt": "店先で持ち帰り用のコーヒーを受け取る人のイラスト。",
    "caption": "店先で持ち帰り用のコーヒーを受け取る人場面を描いています。grab a coffee は「コーヒーを買う」を表します。"
  },
  "pour-a-drink": {
    "src": "images/vocabulary/new/pour-a-drink.svg",
    "alt": "ボトルから客のグラスに飲み物を注ぐイラスト。",
    "caption": "ボトルから客のグラスに飲み物を注ぐ場面にあるように、pour a drink は「飲み物を注ぐ」を表します。"
  },
  "exact-change": {
    "src": "images/vocabulary/new/exact-change.svg",
    "alt": "値札の金額と同じ組み合わせの硬貨を出すイラスト。",
    "caption": "値札の金額と同じ組み合わせの硬貨を出す場面にあるように、exact change は「ちょうどのお金」を表します。"
  },
  "run-out-of-gas": {
    "src": "images/vocabulary/new/run-out-of-gas.svg",
    "alt": "燃料が空に近づいた車が給油所を目指すイラスト。",
    "caption": "燃料が空に近づいた車が給油所を目指す場面にあるように、run out of gas は「ガス欠になる」を表します。"
  },
  "live-in-the-suburbs": {
    "src": "images/vocabulary/new/live-in-the-suburbs.svg",
    "alt": "中心街から離れた庭付きの家々のイラスト。",
    "caption": "中心街から離れた庭付きの家々場面を描いています。live in the suburbs は「郊外に住む」を表します。"
  },
  "serve-customers": {
    "src": "images/vocabulary/new/serve-customers.svg",
    "alt": "笑顔で客に料理を運ぶ店員のイラスト。",
    "caption": "笑顔で客に料理を運ぶ店員場面を描いています。serve customers は「客に応対する」を表します。"
  },
  "be-glad-to": {
    "src": "images/vocabulary/new/be-glad-to.svg",
    "alt": "出会った二人が笑顔で手を振るイラスト。",
    "caption": "出会った二人が笑顔で手を振る場面にあるように、be glad to は「〜してうれしい」を表します。"
  },
  "looking-forward-to-it": {
    "src": "images/vocabulary/new/looking-forward-to-it.svg",
    "alt": "招待状と予定表を眺めて当日を楽しみにする人のイラスト。",
    "caption": "招待状と予定表を眺めて当日を楽しみにする人場面を描いています。looking forward to it は「楽しみにしています」を表します。"
  },
  "go-to-a-concert": {
    "src": "images/vocabulary/new/go-to-a-concert.svg",
    "alt": "チケットを手にコンサート会場に向かう人たちのイラスト。",
    "caption": "チケットを手にコンサート会場に向かう人たち場面を描いています。go to a concert は「コンサートに行く」を表します。"
  },
  "at-dusk": {
    "src": "images/vocabulary/new/at-dusk.svg",
    "alt": "日が地平線にかかる公園で、街灯がともり、門を閉める人がいるイラスト。",
    "caption": "日没のころ、外が暗くなり始める時間に使う at dusk は「夕暮れに」です。"
  },
  "stop-by-the-store": {
    "src": "images/vocabulary/new/stop-by-the-store.svg",
    "alt": "外出の途中で店の入り口に立ち寄る人のイラスト。",
    "caption": "外出の途中で店の入り口に立ち寄る人場面を描いています。stop by the store は「店に立ち寄る」を表します。"
  },
  "ice-cold-water": {
    "src": "images/vocabulary/new/ice-cold-water.svg",
    "alt": "氷を浮かべた水のグラスのイラスト。",
    "caption": "氷を浮かべた水のグラス場面を描いています。ice-cold water は「氷のように冷たい水」を表します。"
  },
  "loose-change": {
    "src": "images/vocabulary/new/loose-change.svg",
    "alt": "ズボンのポケットから落ちた硬貨が、ソファの座面のすき間に散らばっているイラスト。",
    "caption": "財布や小銭入れにまとまっていない硬貨を loose change「小銭」と呼びます。"
  },
  "park-the-car": {
    "src": "images/vocabulary/new/park-the-car.svg",
    "alt": "白線で囲まれた駐車区画に車を入れるイラスト。",
    "caption": "白線で囲まれた駐車区画に車を入れる場面にあるように、park the car は「車を駐車する」を表します。"
  },
  "live-downtown": {
    "src": "images/vocabulary/new/live-downtown.svg",
    "alt": "高いビルに囲まれた中心街の住戸の窓にいる人のイラスト。",
    "caption": "高いビルに囲まれた中心街の住戸の窓にいる人場面を描いています。live downtown は「中心街に住む」を表します。"
  },
  "meet-a-client": {
    "src": "images/vocabulary/new/meet-a-client.svg",
    "alt": "資料を広げたテーブルで顧客と面会する二人のイラスト。",
    "caption": "資料を広げたテーブルで顧客と面会する二人場面を描いています。meet a client は「顧客と会う」を表します。"
  },
  "feel-good": {
    "src": "images/vocabulary/new/feel-good.svg",
    "alt": "朝の窓辺で晴れやかな表情を浮かべる人のイラスト。",
    "caption": "朝の窓辺で晴れやかな表情を浮かべる人場面を描いています。feel good は「気分が良い」を表します。"
  },
  "see-you-there": {
    "src": "images/vocabulary/new/see-you-there.svg",
    "alt": "地図の待ち合わせ場所をスマートフォンで示しながら、二人が会う時刻を確かめるイラスト。",
    "caption": "場所を決めた相手に「そこで会おう」と伝える言い方が see you there です。"
  },
  "live-music": {
    "src": "images/vocabulary/new/live-music.svg",
    "alt": "バーで奏者が客の前で演奏するイラスト。",
    "caption": "バーで奏者が客の前で演奏する場面にあるように、live music は「生演奏」を表します。"
  },
  "in-the-daytime": {
    "src": "images/vocabulary/new/in-the-daytime.svg",
    "alt": "日が高い時間に博物館を訪れる人のイラスト。",
    "caption": "日が高い時間に博物館を訪れる人場面を描いています。in the daytime は「昼間に」を表します。"
  },
  "run-an-errand": {
    "src": "images/vocabulary/new/run-an-errand.svg",
    "alt": "昼食前に郵便局への用事を済ませる人のイラスト。",
    "caption": "昼食前に郵便局への用事を済ませる人場面を描いています。run an errand は「用事を済ませる」を表します。"
  },
  "add-some-ice": {
    "src": "images/vocabulary/new/add-some-ice.svg",
    "alt": "トングでつまんだ氷がレモネードの入ったグラスに落ちるイラスト。",
    "caption": "飲み物などに氷を足すことが add some ice「氷を少し加える」です。"
  },
  "in-cash": {
    "src": "images/vocabulary/new/in-cash.svg",
    "alt": "会計で紙幣と硬貨を手渡すイラスト。",
    "caption": "会計で紙幣と硬貨を手渡す場面にあるように、in cash は「現金で」を表します。"
  },
  "car-park": {
    "src": "images/vocabulary/new/car-park.svg",
    "alt": "車で埋まった駐車場のイラスト。",
    "caption": "車で埋まった駐車場場面を描いています。car park は「駐車場」を表します。"
  },
  "next-door-to": {
    "src": "images/vocabulary/new/next-door-to.svg",
    "alt": "二軒の家の玄関がすぐ隣に並び、それぞれの家から出た人が垣根越しに挨拶するイラスト。",
    "caption": "建物などのすぐ隣を指すとき、next door to は「〜の隣に」という意味です。"
  },
  "make-an-appointment": {
    "src": "images/vocabulary/new/make-an-appointment.svg",
    "alt": "診療の日時を予定表に入れて予約する人のイラスト。",
    "caption": "診療の日時を予定表に入れて予約する人場面を描いています。make an appointment は「予約を取る」を表します。"
  },
  "in-a-good-mood": {
    "src": "images/vocabulary/new/in-a-good-mood.svg",
    "alt": "父親がにこにこと機嫌よく朝食の席に着くイラスト。",
    "caption": "父親がにこにこと機嫌よく朝食の席に着く場面にあるように、in a good mood は「機嫌が良い」を表します。"
  },
  "you-can-count-on-me": {
    "src": "images/vocabulary/new/you-can-count-on-me.svg",
    "alt": "片付けを相談している相手に胸を指して応じ、掃除道具を引き受ける人のイラスト。",
    "caption": "相手に自分を頼っていいと伝える表現が you can count on me「私に任せて」です。"
  },
  "music-festival": {
    "src": "images/vocabulary/new/music-festival.svg",
    "alt": "屋外ステージと観客でにぎわう音楽フェスのイラスト。",
    "caption": "屋外ステージと観客でにぎわう音楽フェス場面を描いています。music festival は「音楽フェス」を表します。"
  },
  "during-the-day": {
    "src": "images/vocabulary/new/during-the-day.svg",
    "alt": "太陽が照る日中に暑さが増す街のイラスト。",
    "caption": "太陽が照る日中に暑さが増す街場面を描いています。during the day は「日中に」を表します。"
  },
  "do-the-shopping": {
    "src": "images/vocabulary/new/do-the-shopping.svg",
    "alt": "品物の棚から商品を選んでかごに入れる人のイラスト。",
    "caption": "品物の棚から商品を選んでかごに入れる人場面を描いています。do the shopping は「買い物をする」を表します。"
  },
  "a-cold-drink": {
    "src": "images/vocabulary/new/a-cold-drink.svg",
    "alt": "よく冷えた飲み物のグラスと水滴のイラスト。",
    "caption": "よく冷えた飲み物のグラスと水滴場面を描いています。a cold drink は「冷たい飲み物」を表します。"
  },
  "by-instalments": {
    "src": "images/vocabulary/new/by-instalments.svg",
    "alt": "商品代を一度に払う代わりに、三つのカレンダーに同じ枚数ずつ硬貨を分けるイラスト。",
    "caption": "代金を複数回に分けて支払うときの by instalments は「分割払いで」です。"
  },
  "parking-lot": {
    "src": "images/vocabulary/new/parking-lot.svg",
    "alt": "ホテルの裏手に車が並ぶイラスト。",
    "caption": "ホテルの裏手に車が並ぶ場面にあるように、parking lot は「駐車場」を表します。"
  },
  "on-the-ground-floor": {
    "src": "images/vocabulary/new/on-the-ground-floor.svg",
    "alt": "三階建ての建物の一番下の部屋が色で示され、歩道から階段なしで玄関に入れるイラスト。",
    "caption": "建物で地面と同じ高さの階を指す on the ground floor は「一階に」という意味です。"
  },
  "keep-an-appointment": {
    "src": "images/vocabulary/new/keep-an-appointment.svg",
    "alt": "約束の時刻に相手が到着するイラスト。",
    "caption": "約束の時刻に相手が到着する場面にあるように、keep an appointment は「約束を守る」を表します。"
  },
  "in-a-bad-mood": {
    "src": "images/vocabulary/new/in-a-bad-mood.svg",
    "alt": "居間で一人が腕を組んで顔をしかめ、隣の人が心配そうに様子を見るイラスト。",
    "caption": "いらいらしたり何をしても気が乗らなかったりする状態を in a bad mood「機嫌が悪い」といいます。"
  },
  "im-all-for-it": {
    "src": "images/vocabulary/new/im-all-for-it.svg",
    "alt": "提案を聞いて、親指を立てて賛成するイラスト。",
    "caption": "提案を聞いて、親指を立てて賛成する場面にあるように、i'm all for it は「大賛成です」を表します。"
  },
  "sing-along": {
    "src": "images/vocabulary/new/sing-along.svg",
    "alt": "歌詞を見ながら３人で声をそろえて歌うイラスト。",
    "caption": "歌詞を見ながら３人で声をそろえて歌う場面にあるように、sing along は「一緒に歌う」を表します。"
  },
  "during-the-night": {
    "src": "images/vocabulary/new/during-the-night.svg",
    "alt": "月が出ている夜に雨が降るイラスト。",
    "caption": "月が出ている夜に雨が降る場面にあるように、during the night は「夜の間に」を表します。"
  },
  "go-grocery-shopping": {
    "src": "images/vocabulary/new/go-grocery-shopping.svg",
    "alt": "野菜や果物をカートに入れて食料品を買うイラスト。",
    "caption": "野菜や果物をカートに入れて食料品を買う場面にあるように、go grocery shopping は「食料品の買い物に行く」を表します。"
  },
  "a-soft-drink": {
    "src": "images/vocabulary/new/a-soft-drink.svg",
    "alt": "炭酸の泡が浮かぶソフトドリンクイラスト。",
    "caption": "炭酸の泡が浮かぶソフトドリンク場面にあるように、a soft drink は「清涼飲料」を表します。"
  },
  "on-credit": {
    "src": "images/vocabulary/new/on-credit.svg",
    "alt": "ソファを購入して支払いを後日にするイラスト。",
    "caption": "ソファを購入して支払いを後日にする場面にあるように、on credit は「掛けで；クレジットで」を表します。"
  },
  "parking-space": {
    "src": "images/vocabulary/new/parking-space.svg",
    "alt": "駐車場で車１台分の区画が空いているイラスト。",
    "caption": "駐車場で車１台分の区画が空いている場面にあるように、parking space は「駐車スペース」を表します。"
  },
  "a-two-bedroom-apartment": {
    "src": "images/vocabulary/new/a-two-bedroom-apartment.svg",
    "alt": "間取り図で２つの寝室とリビングが分かるイラスト。",
    "caption": "間取り図で２つの寝室とリビングが分かる場面にあるように、a two-bedroom apartment は「二LDKのアパート」を表します。"
  },
  "cancel-an-appointment": {
    "src": "images/vocabulary/new/cancel-an-appointment.svg",
    "alt": "朝のカレンダーで予約日に赤い取り消し線が引かれたイラスト。",
    "caption": "cancel an appointment は「予約をキャンセルする」です。カレンダーに入れていた予定を取り消す場面です。"
  },
  "cheer-someone-up": {
    "src": "images/vocabulary/new/cheer-someone-up.svg",
    "alt": "落ち込んだ人に友人が花を渡して微笑みかけるイラスト。",
    "caption": "cheer someone up は「誰かを元気づける」です。落ち込んでいる相手が元気になるように声をかける場面です。"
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
    "alt": "午前九時を示す時計の下で出勤した人がカードを打刻機にかざすイラスト。",
    "caption": "clock in は「出勤打刻をする」です。出勤した時刻を打刻機に記録します。"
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
    "alt": "ソファとテレビ、ローテーブルやフロアランプのある居間のイラスト。",
    "caption": "the living room は「居間」です。ソファやテレビを置いて、家族がくつろぐ部屋です。"
  },
  "send-an-email": {
    "src": "images/vocabulary/new/send-an-email.svg",
    "alt": "開いたパソコンから封筒が飛び出し右へ飛んでいくイラスト。",
    "caption": "send an email は「メールを送る」です。パソコンから宛先へメールを送信する場面です。"
  },
  "put-on-a-happy-face": {
    "src": "images/vocabulary/new/put-on-a-happy-face.svg",
    "alt": "うつむいていた人が子どもたちに向き直り笑顔を見せるイラスト。",
    "caption": "put on a happy face は「明るい表情をする」です。落ち込んでいても、人前では笑顔を見せます。"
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
    "alt": "七つの曜日の枠がすべて続けて印づけられ机で勉強する人がいるイラスト。",
    "caption": "all week long は「一週間ずっと」です。週のどの日にも同じことが続く様子を表します。"
  },
  "clock-out": {
    "src": "images/vocabulary/new/clock-out.svg",
    "alt": "六時の時計の下で退勤打刻を済ませた人がかばんを持って出口へ向かうイラスト。",
    "caption": "clock out は「退勤打刻をする」です。帰る前に退勤時刻を打刻します。"
  },
  "make-a-reservation": {
    "src": "images/vocabulary/new/make-a-reservation.svg",
    "alt": "カレンダーと七時を指す時計を見ながら、店員が電話で受けた予約を台帳に書き込むイラスト。",
    "caption": "時間を指定して前もって利用の約束をすることが make a reservation「予約をする」です。"
  },
  "money-order": {
    "src": "images/vocabulary/new/money-order.svg",
    "alt": "郵便の封筒の横に金額欄と受取人欄を青線で示した為替の証書があるイラスト。",
    "caption": "money order は「郵便為替」です。現金の代わりに郵送できる、金額が決まった証書です。"
  },
  "heavy-traffic": {
    "src": "images/vocabulary/new/heavy-traffic.svg",
    "alt": "朝日が出る街で、いくつもの車線を途切れずに車が流れていくイラスト。",
    "caption": "道路を行き交う車の量が多いことが heavy traffic「交通量の多さ」です。"
  },
  "move-the-sofa": {
    "src": "images/vocabulary/new/move-the-sofa.svg",
    "alt": "二人が両端を支えながら居間のソファを横へ運んでいるイラスト。",
    "caption": "move the sofa は「ソファを動かす」です。二人でソファを持ち上げて別の場所へ運びます。"
  },
  "check-your-email": {
    "src": "images/vocabulary/new/check-your-email.svg",
    "alt": "朝日が差す窓辺でパソコンの受信箱を確認する人のイラスト。",
    "caption": "check your email は「メールを確認する」です。朝、パソコンを開いて受信したメールを確認する場面です。"
  },
  "be-over-the-moon": {
    "src": "images/vocabulary/new/be-over-the-moon.svg",
    "alt": "優勝トロフィーを手にした人が大きな月の上まで飛び上がるほど喜ぶイラスト。",
    "caption": "be over the moon は「とても幸せである」です。トロフィーを手にして、飛び跳ねるほど喜んでいます。"
  },
  "id-be-glad-to-join": {
    "src": "images/vocabulary/new/id-be-glad-to-join.svg",
    "alt": "仲間の輪に誘われた人が笑顔で手を挙げ輪の中の空席へ向かうイラスト。",
    "caption": "i'd be glad to join は「喜んで参加します」です。集まりに誘われて喜んで参加する気持ちを伝えます。"
  },
  "hit-song": {
    "src": "images/vocabulary/new/hit-song.svg",
    "alt": "音符の浮かぶレコードと音楽の人気が上がる折れ線のイラスト。",
    "caption": "hit song は「大ヒット曲」です。レコードの人気が伸び、多くの人に聴かれる曲を表します。"
  },
  "day-after-day": {
    "src": "images/vocabulary/new/day-after-day.svg",
    "alt": "雨雲のある日が連なり毎日の雨が続いているイラスト。",
    "caption": "day after day は「来る日も来る日も」です。同じような雨の日が何日も続く様子を表します。"
  },
  "start-work": {
    "src": "images/vocabulary/new/start-work.svg",
    "alt": "九時の時計を背に机に着いた人がパソコンを開き仕事を始めるイラスト。",
    "caption": "start work は「仕事を始める」です。朝、机について仕事に取りかかる場面です。"
  },
  "reserve-a-table": {
    "src": "images/vocabulary/new/reserve-a-table.svg",
    "alt": "電話で予約日時を選び、窓際のテーブルが確保されるイラスト。",
    "caption": "窓際の席を前もって押さえるように、reserve a table は「テーブルを予約する、席を確保する」です。"
  },
  "bank-transfer": {
    "src": "images/vocabulary/new/bank-transfer.svg",
    "alt": "矢印を挟んだ二つの銀行と硬貨で振込の行き先を示すイラスト。",
    "caption": "bank transfer は「銀行振込」です。銀行口座から別の口座へお金を移すことです。"
  },
  "get-stuck-in-traffic": {
    "src": "images/vocabulary/new/get-stuck-in-traffic.svg",
    "alt": "運転席の向こうに車の列が詰まり、時計の針だけが進んでいくイラスト。",
    "caption": "車列に囲まれて長く前へ進めないとき、get stuck in traffic は「渋滞で動けなくなる」です。"
  },
  "rearrange-the-furniture": {
    "src": "images/vocabulary/new/rearrange-the-furniture.svg",
    "alt": "二つの間取りを並べソファとテーブルの位置が入れ替わった様子を示すイラスト。",
    "caption": "rearrange the furniture は「家具の配置を変える」です。部屋のソファとテーブルを別の位置に置き直します。"
  },
  "answer-the-phone": {
    "src": "images/vocabulary/new/answer-the-phone.svg",
    "alt": "着信の受話器を耳に当てて応答する人のイラスト。",
    "caption": "answer the phone は「電話に出る」です。着信音が鳴った電話を取る場面です。"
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
    "alt": "三段の順位台で一番高い中央に音符付きのレコードが置かれたイラスト。",
    "caption": "number one hit は「ナンバーワンヒット」です。売上や人気のランキングで一位を獲得したヒット曲です。"
  },
  "from-morning-till-night": {
    "src": "images/vocabulary/new/from-morning-till-night.svg",
    "alt": "朝日から月が出るまで机に向かう人のイラスト。",
    "caption": "from morning till night は「朝から晩まで」です。朝日が昇るころから月が出るころまで働く場面です。"
  },
  "check-ones-email": {
    "src": "images/vocabulary/new/check-ones-email.svg",
    "alt": "モニターに届いたメールを確認する人のイラスト。",
    "caption": "check one's email は「メールを確認する」です。受信したメールを画面で確認する場面です。"
  },
  "a-table-for-two": {
    "src": "images/vocabulary/new/a-table-for-two.svg",
    "alt": "レストランで二人分の皿と椅子が用意されたテーブルのイラスト。",
    "caption": "a table for two は「二人用の席」です。レストランで二人が向かい合って座れる席です。"
  },
  "direct-debit": {
    "src": "images/vocabulary/new/direct-debit.svg",
    "alt": "銀行口座から家賃の支払いが自動で行われるイラスト。",
    "caption": "direct debit は「口座振替」です。家賃などを銀行口座から自動で支払う方法です。"
  },
  "traffic-lights": {
    "src": "images/vocabulary/new/traffic-lights.svg",
    "alt": "交差点の横断歩道の上に、赤・黄・緑のランプが並ぶ信号機のイラスト。",
    "caption": "交差点で車や歩行者の通行を指示する「信号機」を traffic lights といいます。"
  },
  "put-up-a-shelf": {
    "src": "images/vocabulary/new/put-up-a-shelf.svg",
    "alt": "壁に板棚を固定する人のイラスト。",
    "caption": "put up a shelf は「棚を取り付ける」です。金具で板を壁に固定して棚を作ります。"
  },
  "call-back-later": {
    "src": "images/vocabulary/new/call-back-later.svg",
    "alt": "時刻を置いて電話をかけ直すことを示したイラスト。",
    "caption": "call back later は「後で電話をかけ直す」です。いったん電話を切り、時間を置いてもう一度かけます。"
  },
  "jump-for-joy": {
    "src": "images/vocabulary/new/jump-for-joy.svg",
    "alt": "両手を上げて飛び上がり喜ぶ子どもたちのイラスト。",
    "caption": "jump for joy は「飛び上がって喜ぶ」です。うれしさのあまり思わず飛び跳ねる様子です。"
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
    "alt": "虫眼鏡と値札で店の商品を比べる買い物客のイラスト。",
    "caption": "bargain hunter は「掘り出し物上手」です。品物の値札を見比べて、お買い得品を見つける人です。"
  },
  "run-a-red-light": {
    "src": "images/vocabulary/new/run-a-red-light.svg",
    "alt": "赤信号が点灯した交差点の停止線を越える車のイラスト。",
    "caption": "run a red light は「信号無視をする」です。赤信号のまま、車が停止線を通過しています。"
  },
  "hang-a-picture": {
    "src": "images/vocabulary/new/hang-a-picture.svg",
    "alt": "壁のフックに額入りの絵を掛ける人のイラスト。",
    "caption": "hang a picture は「絵を掛ける」です。壁のフックに額のひもを掛けて飾ります。"
  },
  "leave-a-message": {
    "src": "images/vocabulary/new/leave-a-message.svg",
    "alt": "発信音の後に携帯電話へ声の伝言を録音する人のイラスト。",
    "caption": "leave a message は「伝言を残す」です。相手が電話に出られないときに、発信音の後で用件を録音します。"
  },
  "smile-at-someone": {
    "src": "images/vocabulary/new/smile-at-someone.svg",
    "alt": "抱かれている赤ちゃんにほほえむ女性のイラスト。",
    "caption": "smile at someone は「誰かにほほえむ」です。相手の顔を見て、やさしく笑顔を向ける場面です。"
  },
  "ill-be-there": {
    "src": "images/vocabulary/new/ill-be-there.svg",
    "alt": "到着時刻を知らせるように合図して、約束の店へ向かう人のイラスト。",
    "caption": "約束の場所へ向かうと伝えるとき、i'll be there は「行きます、そこに着きます」です。"
  },
  "go-on-tour": {
    "src": "images/vocabulary/new/go-on-tour.svg",
    "alt": "楽器を積んだバンで町から町へ演奏に向かうバンドのイラスト。",
    "caption": "go on tour は「ツアーに出る」です。バンドが各地を回って演奏する旅に出ます。"
  },
  "in-a-moment": {
    "src": "images/vocabulary/new/in-a-moment.svg",
    "alt": "まもなく食卓に出す温かい料理のふたに手をかけ、そばの時計に短い時間が示されるイラスト。",
    "caption": "夕食の支度があと少しで終わるようなとき、in a moment は「すぐに、間もなく」です。"
  },
  "make-a-to-do-list": {
    "src": "images/vocabulary/new/make-a-to-do-list.svg",
    "alt": "紙にチェック欄のあるやることリストを書く人の手のイラスト。",
    "caption": "make a to-do list は「やることリストを作る」です。やるべきことを書き出し、済んだ項目に印を付けます。"
  },
  "a-dinner-reservation": {
    "src": "images/vocabulary/new/a-dinner-reservation.svg",
    "alt": "夜八時のディナーの予約を確認するイラスト。",
    "caption": "a dinner reservation は「ディナーの予約」です。レストランの夕食の席を、夜八時に取ってあります。"
  },
  "grab-a-bargain": {
    "src": "images/vocabulary/new/grab-a-bargain.svg",
    "alt": "市場で値下げ品を手に取る買い物客のイラスト。",
    "caption": "grab a bargain は「掘り出し物を手に入れる」です。市場でお買い得な品を見つけ、手に入れる場面です。"
  },
  "speed-limit": {
    "src": "images/vocabulary/new/speed-limit.svg",
    "alt": "道路脇の標識と、上限を赤い目盛りで示した拡大図のイラスト。",
    "caption": "道路で出してよい速度の上限が、speed limit「制限速度」です。"
  },
  "paint-the-walls": {
    "src": "images/vocabulary/new/paint-the-walls.svg",
    "alt": "ローラーで壁に白いペンキを塗る人のイラスト。",
    "caption": "paint the walls は「壁を塗る」です。ローラーで壁の表面にペンキを塗ります。"
  },
  "take-a-message": {
    "src": "images/vocabulary/new/take-a-message.svg",
    "alt": "電話を聞きながら相手の伝言をノートに書き取る人のイラスト。",
    "caption": "take a message は「伝言を承る」です。相手が電話に出られないとき、代わりに用件を聞いて書き留めます。"
  },
  "laugh-out-loud": {
    "src": "images/vocabulary/new/laugh-out-loud.svg",
    "alt": "口を大きく開けて声を出して笑う人のイラスト。",
    "caption": "laugh out loud は「声を出して笑う」です。おかしさをこらえられず、口を開けて笑い声を上げています。"
  },
  "no-problem-at-all": {
    "src": "images/vocabulary/new/no-problem-at-all.svg",
    "alt": "予定を別の日へ移す案を示され、カレンダーを指して笑顔で了承する人のイラスト。",
    "caption": "予定の変更を気にしなくてよいと伝える no problem at all は「まったく問題ないです」です。"
  },
  "music-lover": {
    "src": "images/vocabulary/new/music-lover.svg",
    "alt": "ヘッドホンで音楽を聴く人のイラスト。",
    "caption": "music lover は「音楽好き」です。ヘッドホンで好きな曲を聴いて楽しむ人です。"
  },
  "in-a-while": {
    "src": "images/vocabulary/new/in-a-while.svg",
    "alt": "バス停で待つ人の前へバスが近づき、二つの時計が間の時間を示すイラスト。",
    "caption": "少し時間がたってからバスが来るようなとき、in a while は「しばらくして」です。"
  },
  "plan-the-day": {
    "src": "images/vocabulary/new/plan-the-day.svg",
    "alt": "コーヒーを飲みながら朝から夕方までの予定を表に書く人のイラスト。",
    "caption": "plan the day は「1日の計画を立てる」です。朝のコーヒーを飲みながら、その日の予定を順に書き出します。"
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
    "alt": "顔写真と車のマークが入った運転免許証のイラスト。",
    "caption": "driving licence は「運転免許証」です。自動車を運転できる資格を示す身分証です。"
  },
  "change-the-light-bulb": {
    "src": "images/vocabulary/new/change-the-light-bulb.svg",
    "alt": "切れた電球のそばで、新しい電球を照明のソケットに回し入れる手のイラスト。",
    "caption": "古い電球を外して新しい電球を取り付けることが、change the light bulb「電球を替える」です。"
  },
  "hold-on-a-moment": {
    "src": "images/vocabulary/new/hold-on-a-moment.svg",
    "alt": "電話を保留にして相手に少し待ってもらうイラスト。",
    "caption": "hold on a moment は「少し待つ」です。電話を切らずに少し待ってほしいと伝えるときに使います。"
  },
  "have-fun": {
    "src": "images/vocabulary/new/have-fun.svg",
    "alt": "砂浜でビーチボールを投げ合って遊ぶ二人のイラスト。",
    "caption": "have fun は「楽しむ」です。砂浜でビーチボールを投げ合って遊ぶ場面です。"
  },
  "that-would-be-lovely": {
    "src": "images/vocabulary/new/that-would-be-lovely.svg",
    "alt": "お茶に誘われた人が微笑み、胸に手を添えて喜ぶイラスト。",
    "caption": "うれしい申し出を丁寧に受けるとき、that would be lovely で「それは素敵ですね」と伝えます。"
  },
  "classical-music": {
    "src": "images/vocabulary/new/classical-music.svg",
    "alt": "ヴァイオリンとチェロを譜面を見ながら演奏する二人のイラスト。",
    "caption": "classical music は「クラシック音楽」です。譜面を見ながらヴァイオリンやチェロで演奏する場面です。"
  },
  "in-a-few-days": {
    "src": "images/vocabulary/new/in-a-few-days.svg",
    "alt": "カレンダーで今日から数日後の封筒の到着日を示すイラスト。",
    "caption": "in a few days は「数日後に」です。今日を起点にして、何日か先の時点を表します。"
  },
  "take-a-short-break": {
    "src": "images/vocabulary/new/take-a-short-break.svg",
    "alt": "正午に机を離れ、カップを手に休憩する人のイラスト。",
    "caption": "take a short break は「短い休憩をとる」です。昼に仕事の手を止めて、飲み物を一杯飲む時間を取ります。"
  },
  "walk-in": {
    "src": "images/vocabulary/new/walk-in.svg",
    "alt": "予約表に記入せずにレストランへ入る客のイラスト。",
    "caption": "walk in は「予約なしで入店する」です。予約をせずに店へ直接行き、空いている席に通してもらう場面です。"
  },
  "close-a-deal": {
    "src": "images/vocabulary/new/close-a-deal.svg",
    "alt": "二人が条件をまとめ、署名がそろった契約書を中央に置くイラスト。",
    "caption": "交渉を終えて最終的に合意することが、close a deal「契約をまとめる」です。"
  },
  "change-a-tyre": {
    "src": "images/vocabulary/new/change-a-tyre.svg",
    "alt": "ジャッキで持ち上げた車のタイヤを交換する人のイラスト。",
    "caption": "change a tyre は「タイヤを交換する」です。ジャッキで車を支え、外したタイヤを別のタイヤに取り替えます。"
  },
  "fix-the-leak": {
    "src": "images/vocabulary/new/fix-the-leak.svg",
    "alt": "水滴が漏れている配管をレンチで締める人のイラスト。",
    "caption": "fix the leak は「漏れを直す」です。配管の継ぎ目をレンチで締め、水が漏れるのを止めます。"
  },
  "get-back-to-someone": {
    "src": "images/vocabulary/new/get-back-to-someone.svg",
    "alt": "電話を受けた人が、翌日のカレンダーを指して折り返しの約束をしているイラスト。",
    "caption": "明日あなたに連絡します。 この場面の get back to someone は「後で連絡する」。"
  },
  "enjoy-yourself": {
    "src": "images/vocabulary/new/enjoy-yourself.svg",
    "alt": "風船や紙吹雪に囲まれたパーティーで、二人が腕を広げて踊っているイラスト。",
    "caption": "パーティーを楽しんでくださいね。 この場面の enjoy yourself は「楽しむ」。"
  },
  "im-afraid-i-cant": {
    "src": "images/vocabulary/new/im-afraid-i-cant.svg",
    "alt": "夜の誘いを受けた人が、困った表情と手の合図で行けないことを示すイラスト。",
    "caption": "今夜は参加できないなど、相手の期待に添えないことを丁寧に伝える i'm afraid i can't は「残念ながらできません」です。"
  },
  "pop-music": {
    "src": "images/vocabulary/new/pop-music.svg",
    "alt": "色とりどりの照明の下で、ポップ歌手が観客に向かって歌っているイラスト。",
    "caption": "彼女はポップスが好きです。 この場面の pop music は「ポップス」。"
  },
  "in-the-near-future": {
    "src": "images/vocabulary/new/in-the-near-future.svg",
    "alt": "カレンダーのすぐ先の日に印を付け、引っ越しの箱を用意しているイラスト。",
    "caption": "近い将来引っ越す予定だ。 この場面の in the near future は「近い将来に」。"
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
    "alt": "食品の箱に付いた日付の印を、虫眼鏡で確かめているイラスト。",
    "caption": "賞味期限を確認してください。 この場面の best before date は「賞味期限」。"
  },
  "give-way": {
    "src": "images/vocabulary/new/give-way.svg",
    "alt": "車が手前の停止線で止まり、自転車が先に横切るイラスト。",
    "caption": "他の車や自転車を先に通すときの give way は「道を譲る」です。"
  },
  "call-a-plumber": {
    "src": "images/vocabulary/new/call-a-plumber.svg",
    "alt": "流しの下から水が漏れ、家の人が配管工に電話しているイラスト。",
    "caption": "私たちは配管工を呼ばなければなりませんでした。 この場面の call a plumber は「配管工を呼ぶ」。"
  },
  "follow-up-on-something": {
    "src": "images/vocabulary/new/follow-up-on-something.svg",
    "alt": "仕事の依頼を受けた相手に、電話でチェック表の進み具合を聞いているイラスト。",
    "caption": "私たちはその依頼の進捗を確認した。 この場面の follow up on something は「進捗を確認する」。"
  },
  "have-a-good-time": {
    "src": "images/vocabulary/new/have-a-good-time.svg",
    "alt": "夜のテーブルを囲んで、三人が笑顔で飲み物を合わせているイラスト。",
    "caption": "昨夜は楽しい時間を過ごしました。 この場面の have a good time は「楽しい時間を過ごす」。"
  },
  "id-love-to-but": {
    "src": "images/vocabulary/new/id-love-to-but.svg",
    "alt": "誘いに笑顔を見せた人が、書類の山と時計を指して忙しさを伝えているイラスト。",
    "caption": "ぜひ行きたいのですが、忙しいんです。 この場面の i'd love to, but は「ぜひ行きたいのですが」。"
  },
  "background-music": {
    "src": "images/vocabulary/new/background-music.svg",
    "alt": "カフェでコーヒーを飲む人の後ろで、小さなスピーカーから音楽が流れているイラスト。",
    "caption": "そのカフェは静かなBGMを流します。 この場面の background music は「BGM；背景音楽」。"
  },
  "in-the-past": {
    "src": "images/vocabulary/new/in-the-past.svg",
    "alt": "古い写真の中に、かまどで鍋を温める昔の暮らしが描かれているイラスト。",
    "caption": "昔の人は質素に暮らしていた。 この場面の in the past は「過去に；昔は」。"
  },
  "eat-lunch": {
    "src": "images/vocabulary/new/eat-lunch.svg",
    "alt": "正午の時計の下で、皿の料理をフォークで口元に運んでいるイラスト。",
    "caption": "私たちは正午に昼食を食べる。 この場面の eat lunch は「昼食を食べる」。"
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
    "alt": "二車線の道路で、青い車が隣の車線に出て黄色い車の前へ進んでいるイラスト。",
    "caption": "ここで車を追い越すのは危険です。 この場面の overtake a car は「車を追い越す」。"
  },
  "call-an-electrician": {
    "src": "images/vocabulary/new/call-an-electrician.svg",
    "alt": "電球が消えた部屋から、稲妻の印と工具を持つ電気工事士へ電話しているイラスト。",
    "caption": "電気工事士を呼んだほうがいいですよ。 この場面の call an electrician は「電気工事士を呼ぶ」。"
  },
  "touch-base-with-someone": {
    "src": "images/vocabulary/new/touch-base-with-someone.svg",
    "alt": "カレンダーで決めた日に、二人が電話で短く話しているイラスト。",
    "caption": "金曜に彼らと連絡を取ろう。 この場面の touch base with someone は「連絡を取る」。"
  },
  "feel-excited": {
    "src": "images/vocabulary/new/feel-excited.svg",
    "alt": "旅行かばんと地図を前にして、両手を上げてわくわくする人のイラスト。",
    "caption": "これからの旅行などを考えて気持ちが高ぶるとき、feel excited は「わくわくする」です。"
  },
  "maybe-next-time": {
    "src": "images/vocabulary/new/maybe-next-time.svg",
    "alt": "パーティーの誘いを受けた人が、今日ではなく次の予定をカレンダーで示しているイラスト。",
    "caption": "ごめん、私はまた今度ね。 この場面の maybe next time は「また今度ね」。"
  },
  "music-to-my-ears": {
    "src": "images/vocabulary/new/music-to-my-ears.svg",
    "alt": "知らせを聞いた人が、耳元の音符とともにぱっと笑顔になっているイラスト。",
    "caption": "その知らせは聞いて嬉しい話でした。 この場面の music to my ears は「聞いて嬉しい話」。"
  },
  "in-the-future": {
    "src": "images/vocabulary/new/in-the-future.svg",
    "alt": "先の時代を示すカレンダーの向こうで、車が街の上を飛んでいるイラスト。",
    "caption": "将来車は空を飛ぶだろう。 この場面の in the future は「将来に」。"
  },
  "have-lunch": {
    "src": "images/vocabulary/new/have-lunch.svg",
    "alt": "昼のテーブルを囲み、二人がそれぞれの皿で食事をしているイラスト。",
    "caption": "一緒に昼食をとろう。 この場面の have lunch は「昼食をとる」。"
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
    "alt": "旅行かばんを抱えた人が、休暇の日が来るのを待ちきれずに時計を見ているイラスト。",
    "caption": "休暇が待ちきれません。 この場面の can't wait は「待ちきれない」。"
  },
  "another-time-perhaps": {
    "src": "images/vocabulary/new/another-time-perhaps.svg",
    "alt": "休暇の旅行かばんを置いた人が、休み明けのカレンダーを指しているイラスト。",
    "caption": "また別の機会に、休暇の後にでも。 この場面の another time perhaps は「また別の機会に」。"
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
    "alt": "昼の太陽の下で、二人が建物から出て飲食店へ向かっているイラスト。",
    "caption": "私たちは今日昼食を外に食べに行った。 この場面の go out for lunch は「昼食を外に食べに行く」。"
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
    "alt": "運転席でハンドルの脇のキーを回し、エンジンが始動しているイラスト。",
    "caption": "彼はエンジンをかけて出発しました。 この場面の start the engine は「エンジンをかける」。"
  },
  "a-broken-window": {
    "src": "images/vocabulary/new/a-broken-window.svg",
    "alt": "ひび割れて穴が開いた窓から、室内へ冷たい風が入り込むイラスト。",
    "caption": "ガラスが割れて冷たい風が入るような窓が、a broken window「割れた窓」です。"
  },
  "take-charge-of": {
    "src": "images/vocabulary/new/take-charge-of.svg",
    "alt": "チームを任された人が、一人ずつ役割を示しながら仕事を説明しているイラスト。",
    "caption": "彼はチームを担当した。 この場面の take charge of は「担当する」。"
  },
  "be-proud-of": {
    "src": "images/vocabulary/new/be-proud-of.svg",
    "alt": "賞状とメダルを受け取った娘を見て、うれしそうに祝う親のイラスト。",
    "caption": "頑張った娘などを誇らしく思う気持ちは、be proud of「〜を誇りに思う」で表せます。"
  },
  "take-a-rain-check": {
    "src": "images/vocabulary/new/take-a-rain-check.svg",
    "alt": "今夜の食事の誘いを受けた人が、別の日を指して延期を頼んでいるイラスト。",
    "caption": "今夜はまた今度にしてもいい? この場面の take a rain check は「また今度にしてもらう」。"
  },
  "ring-a-bell": {
    "src": "images/vocabulary/new/ring-a-bell.svg",
    "alt": "名前を聞いて、うっすら見覚えのある名札と小さなベルを思い浮かべる人のイラスト。",
    "caption": "名前にどこか聞き覚えがあるようなとき、ring a bell は「聞き覚えがある」です。"
  },
  "for-a-while": {
    "src": "images/vocabulary/new/for-a-while.svg",
    "alt": "砂時計の砂が落ちる間、窓辺の椅子で休んでいるイラスト。",
    "caption": "しばらく休もう。 この場面の for a while は「しばらくの間」。"
  },
  "take-a-nap": {
    "src": "images/vocabulary/new/take-a-nap.svg",
    "alt": "昼の光が入る窓の近くで、布団を掛けて昼寝しているイラスト。",
    "caption": "彼女は昼食後に昼寝をする。 この場面の take a nap は「昼寝をする」。"
  },
  "take-a-seat": {
    "src": "images/vocabulary/new/take-a-seat.svg",
    "alt": "案内する人が空いている椅子を指し、座るよう促すイラスト。",
    "caption": "相手に椅子を勧めるときの take a seat は「席に座る、どうぞお座りください」です。"
  },
  "reduce-the-price": {
    "src": "images/vocabulary/new/reduce-the-price.svg",
    "alt": "店頭の値札が、大きな金額から小さな金額の値札に替わっているイラスト。",
    "caption": "在庫処分で値引きしました。 この場面の reduce the price は「値引きする」。"
  },
  "reverse-the-car": {
    "src": "images/vocabulary/new/reverse-the-car.svg",
    "alt": "後ろ向きの矢印に沿って、車が駐車枠へゆっくり下がっているイラスト。",
    "caption": "ゆっくり車をバックさせてください。 この場面の reverse the car は「車をバックさせる」。"
  },
  "fix-the-sink": {
    "src": "images/vocabulary/new/fix-the-sink.svg",
    "alt": "流し台の下で、工具を使って排水管の継ぎ目を直しているイラスト。",
    "caption": "彼は自分で流しを直しました。 この場面の fix the sink は「流しを直す」。"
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
    "alt": "マイクで歌う人の音程が、五線の見本から大きく外れているイラスト。",
    "caption": "彼はいつも音痴で歌います。 この場面の sing out of tune は「音痴で歌う」。"
  },
  "for-a-long-time": {
    "src": "images/vocabulary/new/for-a-long-time.svg",
    "alt": "長く続く季節の移り変わりを、同じ木が並んだ四つの場面で示しているイラスト。",
    "caption": "長い間彼に会っていない。 この場面の for a long time は「長い間」。"
  },
  "take-a-short-nap": {
    "src": "images/vocabulary/new/take-a-short-nap.svg",
    "alt": "ソファで目を閉じて休む人の横に、短くセットされたタイマーがあるイラスト。",
    "caption": "彼はソファで少し昼寝をした。 この場面の take a short nap は「少し昼寝をする」。"
  },
  "follow-the-waiter": {
    "src": "images/vocabulary/new/follow-the-waiter.svg",
    "alt": "客が、窓辺のテーブルを手で示しながら先を歩くウェイターについていくイラスト。",
    "caption": "ウェイターの案内に従って歩くことが、follow the waiter「ウェイターについていく」です。"
  },
  "place-an-order": {
    "src": "images/vocabulary/new/place-an-order.svg",
    "alt": "商品を選んで、ノートパソコンから注文を送っているイラスト。",
    "caption": "昨日オンラインで注文しました。 この場面の place an order は「注文する」。"
  },
  "hire-a-car": {
    "src": "images/vocabulary/new/hire-a-car.svg",
    "alt": "窓口で車のキーと書類を受け取り、週末に使う車を借りているイラスト。",
    "caption": "私たちは週末に車を借りました。 この場面の hire a car は「車を借りる」。"
  },
  "repair-the-roof": {
    "src": "images/vocabulary/new/repair-the-roof.svg",
    "alt": "嵐の後、はしごに上った人が屋根の壊れた部分に瓦を張り直しているイラスト。",
    "caption": "彼らは嵐の後で屋根を修理しました。 この場面の repair the roof は「屋根を修理する」。"
  },
  "report-to-a-manager": {
    "src": "images/vocabulary/new/report-to-a-manager.svg",
    "alt": "担当者が業務資料を示し、説明を聞く上司に報告するイラスト。",
    "caption": "仕事の結果や状況を上司に伝えることが、report to a manager「上司に報告する」です。"
  },
  "be-pleased-with": {
    "src": "images/vocabulary/new/be-pleased-with.svg",
    "alt": "仕上がった成果のチェック表を見て、笑顔でうなずいているイラスト。",
    "caption": "彼女は結果に満足しています。 この場面の be pleased with は「〜に満足している」。"
  },
  "im-tied-up": {
    "src": "images/vocabulary/new/im-tied-up.svg",
    "alt": "予定が埋まったカレンダーと、机いっぱいの書類に囲まれて忙しく働いているイラスト。",
    "caption": "今週はずっと仕事で身動きが取れない。 この場面の i'm tied up は「忙しくて身動きが取れない」。"
  },
  "write-a-song": {
    "src": "images/vocabulary/new/write-a-song.svg",
    "alt": "楽譜に音符を書き込み、友達に贈る歌を作っているイラスト。",
    "caption": "彼女は友達のために歌を作りました。 この場面の write a song は「歌を作る」。"
  },
  "for-ages": {
    "src": "images/vocabulary/new/for-ages.svg",
    "alt": "久しぶりに訪れた古い家で、人が色あせた昔の写真を見比べているイラスト。",
    "caption": "長い間そこに行っていない。 この場面の for ages は「長い間」。"
  },
  "go-for-a-walk": {
    "src": "images/vocabulary/new/go-for-a-walk.svg",
    "alt": "夕暮れの公園で、人が木々の間の小道を散歩しているイラスト。",
    "caption": "私は夕食後に散歩に行く。 この場面の go for a walk は「散歩に行く」。"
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
    "alt": "空港に着いた旅行者が、レンタカーのキーを受け取っているイラスト。",
    "caption": "私は空港でレンタカーを借りました。 この場面の rent a car は「レンタカーを借りる」。"
  },
  "mend-the-fence": {
    "src": "images/vocabulary/new/mend-the-fence.svg",
    "alt": "傾いた木の板を戻し、金づちで塀に打ち付けているイラスト。",
    "caption": "父は塀を直しました。 この場面の mend the fence は「塀を直す」。"
  },
  "offer-help": {
    "src": "images/vocabulary/new/offer-help.svg",
    "alt": "箱を抱えて困っている新入りに、同僚が手を差し伸べているイラスト。",
    "caption": "彼は新入りに助けを申し出た。 この場面の offer help は「助けを申し出る」。"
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
    "alt": "先生が鍵盤を指し、生徒が教わった指でピアノを弾いているイラスト。",
    "caption": "ピアノを弾けるようになりたいです。 この場面の learn to play は「弾けるようになる；習う」。"
  },
  "ahead-of-time": {
    "src": "images/vocabulary/new/ahead-of-time.svg",
    "alt": "出発の日より前に、パソコンで旅行の予約を済ませているイラスト。",
    "caption": "前もって予約してください。 この場面の ahead of time は「前もって」。"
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
    "alt": "街角に止まったタクシーに、かばんを持った乗客が乗り込もうとしているイラスト。",
    "caption": "タクシーは市内中心部で乗客を乗せました。 この場面の pick up a passenger は「乗客を乗せる」。"
  },
  "patch-the-wall": {
    "src": "images/vocabulary/new/patch-the-wall.svg",
    "alt": "壁の欠けた部分に、こてを押し当てて白い石膏を塗り広げるイラスト。",
    "caption": "壁の穴や欠けた部分を石膏などで補修することが patch the wall「壁の穴を埋める」です。"
  },
  "give-advice": {
    "src": "images/vocabulary/new/give-advice.svg",
    "alt": "先輩が仕事の手順を指し示し、相手がノートに助言を書き留めているイラスト。",
    "caption": "上司は私に役立つ助言をくれた。 この場面の give advice は「助言する」。"
  },
  "a-sigh-of-relief": {
    "src": "images/vocabulary/new/a-sigh-of-relief.svg",
    "alt": "探していた鍵を手に取った人が、肩の力を抜いてため息をつくイラスト。",
    "caption": "心配事がなくなってほっとしたときにつくのが a sigh of relief「安堵のため息」です。"
  },
  "turn-someone-down": {
    "src": "images/vocabulary/new/turn-someone-down.svg",
    "alt": "差し出された招待状に対し、相手が笑顔で手のひらを向けて断っているイラスト。",
    "caption": "彼は彼女の誘いを丁寧に断った。 この場面の turn someone down は「〜の誘いを断る」。"
  },
  "practise-the-piano": {
    "src": "images/vocabulary/new/practise-the-piano.svg",
    "alt": "毎日の練習日をカレンダーで確認しながら、楽譜を見てピアノを弾いているイラスト。",
    "caption": "彼女は毎日ピアノを練習します。 この場面の practise the piano は「ピアノを練習する」。"
  },
  "at-first": {
    "src": "images/vocabulary/new/at-first.svg",
    "alt": "時間の流れを表す三つの地点のうち、出発点だけが金色で強調されている場面のイラスト。",
    "caption": "at first は「最初は」。時間の流れの出発点を指す様子を表しています。"
  },
  "do-the-chores": {
    "src": "images/vocabulary/new/do-the-chores.svg",
    "alt": "ほうきで床を掃く人のそばに洗濯機と掃除用のバケツがある場面のイラスト。",
    "caption": "do the chores は「家事をする」。掃除や洗濯などを片付ける様子を表しています。"
  },
  "a-private-room": {
    "src": "images/vocabulary/new/a-private-room.svg",
    "alt": "鍵のかかるドアの奥にベッドが一台だけ置かれている場面のイラスト。",
    "caption": "a private room は「個室」。一人で使える部屋を表す様子を表しています。"
  },
  "free-delivery": {
    "src": "images/vocabulary/new/free-delivery.svg",
    "alt": "段ボール箱の購入明細の横で、配送トラックにかかる料金が取り消されているイラスト。",
    "caption": "商品の購入額などが条件を満たすと、free delivery「送料無料」で届けてもらえることがあります。"
  },
  "drop-off-passengers": {
    "src": "images/vocabulary/new/drop-off-passengers.svg",
    "alt": "停車した小型バスがドアを開け、乗客がステップを下りて歩道へ向かっている場面のイラスト。",
    "caption": "drop off passengers は「乗客を降ろす」。停車して乗っている人を降ろす様子を表しています。"
  },
  "fill-the-hole": {
    "src": "images/vocabulary/new/fill-the-hole.svg",
    "alt": "壁の丸い穴へへらでパテを押し込み、塗装用のローラーを脇に置くイラスト。",
    "caption": "穴の中に材料を詰め、すき間をふさぐことが fill the hole「穴を埋める」です。"
  },
  "ask-for-advice": {
    "src": "images/vocabulary/new/ask-for-advice.svg",
    "alt": "迷っている道を吹き出しで示した人に、相手が電球の吹き出しで答えている場面のイラスト。",
    "caption": "ask for advice は「助言を求める」。迷ったときに相手の意見を聞く様子を表しています。"
  },
  "be-satisfied-with": {
    "src": "images/vocabulary/new/be-satisfied-with.svg",
    "alt": "料理を食べた人が笑顔で親指を立て、料理の上にチェック印が浮かんでいる場面のイラスト。",
    "caption": "be satisfied with は「〜に満足している」。出来上がりに満足している気持ちを表す様子を表しています。"
  },
  "decline-an-invitation": {
    "src": "images/vocabulary/new/decline-an-invitation.svg",
    "alt": "招待状を差し出す人に、相手が手のひらを見せて辞退している場面のイラスト。",
    "caption": "decline an invitation は「招待を辞退する」。誘いを丁寧に断る様子を表しています。"
  },
  "go-to-a-festival": {
    "src": "images/vocabulary/new/go-to-a-festival.svg",
    "alt": "音楽が流れる屋外ステージの前に観客が集まっている場面のイラスト。",
    "caption": "go to a festival は「フェスに行く」。音楽などのイベントに出かける様子を表しています。"
  },
  "up-to-now": {
    "src": "images/vocabulary/new/up-to-now.svg",
    "alt": "過去の日付から現在の時計まで、苦情がなかった日を示す印が並ぶイラスト。",
    "caption": "過去のある時点から現在までを指す表現が up to now「今まで」です。"
  },
  "do-the-laundry": {
    "src": "images/vocabulary/new/do-the-laundry.svg",
    "alt": "人がシャツを持って丸い扉の洗濯機に入れようとしている場面のイラスト。",
    "caption": "do the laundry は「洗濯をする」。衣類を洗う様子を表しています。"
  },
  "near-the-entrance": {
    "src": "images/vocabulary/new/near-the-entrance.svg",
    "alt": "レストランの開いた入口からすぐの場所に、皿を並べたテーブルがあるイラスト。",
    "caption": "入口を入ってすぐの場所にあるものは near the entrance「入口の近く」です。"
  },
  "next-day-delivery": {
    "src": "images/vocabulary/new/next-day-delivery.svg",
    "alt": "カレンダーの隣り合う二日が示され、荷物の箱に配達完了の印が付いている場面のイラスト。",
    "caption": "next day delivery は「翌日配送」。注文日の次の日に荷物が届く様子を表しています。"
  },
  "buckle-up": {
    "src": "images/vocabulary/new/buckle-up.svg",
    "alt": "車の座席に座った人が胸を横切るベルトの金具を差し込んでいる場面のイラスト。",
    "caption": "buckle up は「シートベルトを締める」。車に乗って安全ベルトを留める様子を表しています。"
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
    "alt": "贈り物を受け取った人が胸に手を当てて微笑み、頭上にハートが浮かんでいる場面のイラスト。",
    "caption": "feel grateful は「感謝している」。相手から受けた親切をありがたく感じる様子を表しています。"
  },
  "pass-on-the-offer": {
    "src": "images/vocabulary/new/pass-on-the-offer.svg",
    "alt": "手渡された提案書に対して、相手が片手を上げて受け取りを遠慮している場面のイラスト。",
    "caption": "pass on the offer は「申し出を見送る」。受けられる提案を今回は見送る様子を表しています。"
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
    "alt": "物干しロープに洗ったシャツやタオルを洗濯ばさみで留めている場面のイラスト。",
    "caption": "hang up the laundry は「洗濯物を干す」。洗った衣類をつるして乾かす様子を表しています。"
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
    "alt": "道路の先が柵でふさがれ、その先に木が立っている場面のイラスト。",
    "caption": "dead end は「行き止まり」。これ以上道が続いていない様子を表しています。"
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
    "alt": "花を受け取った人が花を抱えながら相手の手を取ってお礼を伝えている場面のイラスト。",
    "caption": "be thankful for は「〜に感謝している」。具体的な親切や贈り物に感謝する様子を表しています。"
  },
  "not-really-my-thing": {
    "src": "images/vocabulary/new/not-really-my-thing.svg",
    "alt": "カラオケのマイクを差し出された人が、苦笑いして手を振るイラスト。",
    "caption": "カラオケなどがあまり得意でない、あるいは好みでないと控えめに伝える表現が not really my thing「あまり得意じゃない」です。"
  },
  "dance-to-music": {
    "src": "images/vocabulary/new/dance-to-music.svg",
    "alt": "音符が浮かぶ中で人が腕を広げてステップを踏んでいる場面のイラスト。",
    "caption": "dance to music は「音楽に合わせて踊る」。曲に合わせて体を動かす様子を表しています。"
  },
  "from-now-on": {
    "src": "images/vocabulary/new/from-now-on.svg",
    "alt": "今という区切りから先の予定に、毎日歩いて出勤する印を付けるイラスト。",
    "caption": "今を区切りとして先のことを表す from now on は「これからは」です。"
  },
  "fold-the-clothes": {
    "src": "images/vocabulary/new/fold-the-clothes.svg",
    "alt": "人が机の上でシャツの片袖を内側に折り、横にたたんだ服を重ねている場面のイラスト。",
    "caption": "fold the clothes は「服をたたむ」。衣類を折り重ねて整える様子を表しています。"
  },
  "move-to-another-table": {
    "src": "images/vocabulary/new/move-to-another-table.svg",
    "alt": "客が料理のあるテーブルから、離れたところにある別のテーブルへ歩いている場面のイラスト。",
    "caption": "move to another table は「別の席に移る」。飲食店などで別のテーブルに移る様子を表しています。"
  },
  "out-for-delivery": {
    "src": "images/vocabulary/new/out-for-delivery.svg",
    "alt": "荷物の箱を積んだ配達車が、走行線を残して目的地へ向かっている場面のイラスト。",
    "caption": "out for delivery は「配達中で」。荷物を届ける途中にある様子を表しています。"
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
    "alt": "職場の机で人がエラーに対応し、ノートPCの隣に解決を示すチェック印が付いている場面のイラスト。",
    "caption": "solve a problem at work は「仕事の問題を解決する」。仕事中に起きた不具合に対処する様子を表しています。"
  },
  "be-in-love": {
    "src": "images/vocabulary/new/be-in-love.svg",
    "alt": "向かい合って手をつなぐ二人の上に大きなハートが浮かんでいる場面のイラスト。",
    "caption": "be in love は「恋をしている」。相手に恋心を抱いている様子を表しています。"
  },
  "im-not-a-big-fan": {
    "src": "images/vocabulary/new/im-not-a-big-fan.svg",
    "alt": "人が料理の皿をそっと遠ざけ、その上のハートには斜線が付いている場面のイラスト。",
    "caption": "i'm not a big fan は「あまり好きじゃない」。好みではないものをやわらかく伝える様子を表しています。"
  },
  "clap-your-hands": {
    "src": "images/vocabulary/new/clap-your-hands.svg",
    "alt": "左右の手のひらが中央で打ち合わされ、上下に動きを示す線が伸びている場面のイラスト。",
    "caption": "clap your hands は「手をたたく」。両手を打ち合わせる様子を表しています。"
  },
  "from-then-on": {
    "src": "images/vocabulary/new/from-then-on.svg",
    "alt": "二人が出会った日を起点に、後の日付にも並んで友達として過ごすイラスト。",
    "caption": "過去のある時点からその後ずっと、という意味が from then on「それ以来」です。"
  },
  "iron-a-shirt": {
    "src": "images/vocabulary/new/iron-a-shirt.svg",
    "alt": "アイロン台に広げたシャツの上を人がスチームアイロンで伸ばしている場面のイラスト。",
    "caption": "iron a shirt は「シャツにアイロンをかける」。アイロンでシャツのしわを取る様子を表しています。"
  },
  "look-at-the-menu": {
    "src": "images/vocabulary/new/look-at-the-menu.svg",
    "alt": "席に着いた人が料理の絵入りメニューを手に取って見ている場面のイラスト。",
    "caption": "look at the menu は「メニューを見る」。注文する料理を決めるためにメニューを見る様子を表しています。"
  },
  "click-and-collect": {
    "src": "images/vocabulary/new/click-and-collect.svg",
    "alt": "ノートPCで注文した商品が、ひさしのある店舗の受け取り窓口に用意されている場面のイラスト。",
    "caption": "click and collect は「ネット注文店舗受け取り」。ネットで注文した品を店舗で受け取る様子を表しています。"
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
    "alt": "人が形の合うパズルのピースを見つけ、空いている場所へ運んでいる場面のイラスト。",
    "caption": "find a solution は「解決策を見つける」。問題を解く方法を見つける様子を表しています。"
  },
  "fall-in-love": {
    "src": "images/vocabulary/new/fall-in-love.svg",
    "alt": "出会って目を合わせた二人の間にハートがぱっと現れている場面のイラスト。",
    "caption": "fall in love は「恋に落ちる」。相手への恋心が芽生える様子を表しています。"
  },
  "im-not-interested": {
    "src": "images/vocabulary/new/im-not-interested.svg",
    "alt": "売り物の腕時計を勧められた人が、手のひらを見せて丁寧に断るイラスト。",
    "caption": "勧められた物や話題に関心がないと伝える表現が i'm not interested「興味ありません」です。"
  },
  "tap-your-foot": {
    "src": "images/vocabulary/new/tap-your-foot.svg",
    "alt": "音符に合わせて靴のつま先が床を軽く打っている場面のイラスト。",
    "caption": "tap your foot は「足でリズムを取る」。足先を動かして曲の拍子を取る様子を表しています。"
  },
  "now-and-again": {
    "src": "images/vocabulary/new/now-and-again.svg",
    "alt": "カレンダーで離れた二日だけが色付き、そばに湯気の立つカップが置かれている場面のイラスト。",
    "caption": "now and again は「時折」。たまに同じことをする頻度を表す様子を表しています。"
  },
  "make-the-bed": {
    "src": "images/vocabulary/new/make-the-bed.svg",
    "alt": "人が朝のベッドに掛け布団をまっすぐ広げている場面のイラスト。",
    "caption": "make the bed は「ベッドを整える」。起きた後などに寝具を整える様子を表しています。"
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
    "alt": "人が木の板を持ち上げ、枠の途中に差し込んで棚を組み立てている場面のイラスト。",
    "caption": "put together the furniture は「家具を組み立てる」。部品をつなげて家具の形にする様子を表しています。"
  },
  "fix-the-mistake": {
    "src": "images/vocabulary/new/fix-the-mistake.svg",
    "alt": "ばつ印のある箇所を鉛筆で直すと、書き直した紙にチェック印が付いている場面のイラスト。",
    "caption": "fix the mistake は「間違いを直す」。書き間違いや誤りを修正する様子を表しています。"
  },
  "miss-someone": {
    "src": "images/vocabulary/new/miss-someone.svg",
    "alt": "寂しそうな人が写真を手に取り、離れている相手のことを思い浮かべている場面のイラスト。",
    "caption": "miss someone は「誰かに会いたい」。そばにいない人に会いたいと感じる様子を表しています。"
  },
  "sorry-i-cant-today": {
    "src": "images/vocabulary/new/sorry-i-cant-today.svg",
    "alt": "申し訳なさそうな人が、カレンダーの今日にばつ印を付けて相手に伝えている場面のイラスト。",
    "caption": "sorry, i can't today は「ごめん、今日は無理」。当日の誘いに応じられないと伝える様子を表しています。"
  },
  "on-stage": {
    "src": "images/vocabulary/new/on-stage.svg",
    "alt": "幕と照明のある舞台へ歩み出た歌手が、客席の前でマイクを手にするイラスト。",
    "caption": "歌手や役者が観客の前に出る舞台の上を on stage「舞台の上で」と表します。"
  },
  "every-now-and-then": {
    "src": "images/vocabulary/new/every-now-and-then.svg",
    "alt": "カレンダーの数日だけが飛び飛びに色付き、横に散歩先の公園が描かれている場面のイラスト。",
    "caption": "every now and then は「時々」。毎日ではなく、間を置いて時々行う様子を表しています。"
  },
  "change-the-sheets": {
    "src": "images/vocabulary/new/change-the-sheets.svg",
    "alt": "人がきれいなシーツをベッドに広げ、足元に取り外したシーツを置いている場面のイラスト。",
    "caption": "change the sheets は「シーツを替える」。使ったシーツを新しいものと交換する様子を表しています。"
  },
  "ask-for-the-menu": {
    "src": "images/vocabulary/new/ask-for-the-menu.svg",
    "alt": "着席した客がメニューの絵が入った吹き出しを出して店員に声をかけている場面のイラスト。",
    "caption": "ask for the menu は「メニューを頼む」。注文前にメニューを持ってきてもらう様子を表しています。"
  },
  "proceed-to-checkout": {
    "src": "images/vocabulary/new/proceed-to-checkout.svg",
    "alt": "買い物かごを押した客がレジ台へ向かっている場面のイラスト。",
    "caption": "proceed to checkout は「レジに進む」。会計をする場所に進む様子を表しています。"
  },
  "main-road": {
    "src": "images/vocabulary/new/main-road.svg",
    "alt": "車が走る幅の広い道路に、両側から細い道路が合流している場面のイラスト。",
    "caption": "main road は「主要道路」。周辺の交通が集まる主要な道様子を表しています。"
  },
  "take-apart-the-shelf": {
    "src": "images/vocabulary/new/take-apart-the-shelf.svg",
    "alt": "組み上がった棚の横に、取り外した板やねじが並んでいる場面のイラスト。",
    "caption": "take apart the shelf は「棚を分解する」。棚を部品ごとに取り外す様子を表しています。"
  },
  "sort-out-a-problem": {
    "src": "images/vocabulary/new/sort-out-a-problem.svg",
    "alt": "複雑にもつれたひもがほどけて、ゆるい輪を描く一本の線になっている場面のイラスト。",
    "caption": "sort out a problem は「問題を解決する」。もつれた事情を整理して問題を解決する様子を表しています。"
  },
  "be-fond-of": {
    "src": "images/vocabulary/new/be-fond-of.svg",
    "alt": "笑顔の人が猫を抱き、ハートが頭上に浮かんでいる場面のイラスト。",
    "caption": "be fond of は「〜が好きだ」。親しみや愛着を持って好きでいる様子を表しています。"
  },
  "not-possible-for-me": {
    "src": "images/vocabulary/new/not-possible-for-me.svg",
    "alt": "人が自分の体ほどもある荷物を前にして、手を上げて無理だと示している場面のイラスト。",
    "caption": "not possible for me は「私には無理」。自分の力ではできないと伝える様子を表しています。"
  },
  "perform-live": {
    "src": "images/vocabulary/new/perform-live.svg",
    "alt": "ステージ上の演奏者が楽器を手に、客席の人々の前で演奏している場面のイラスト。",
    "caption": "perform live は「ライブで演奏する」。観客の前でその場で演奏する様子を表しています。"
  },
  "at-the-same-time": {
    "src": "images/vocabulary/new/at-the-same-time.svg",
    "alt": "一つの時計の下で、二人がそろって別々のボタンを押している場面のイラスト。",
    "caption": "at the same time は「同時に」。複数の動作が同じ時刻に起きる様子を表しています。"
  },
  "tidy-up-the-room": {
    "src": "images/vocabulary/new/tidy-up-the-room.svg",
    "alt": "床に散らばったおもちゃや服を人が拾って収納箱へ入れている場面のイラスト。",
    "caption": "tidy up the room は「部屋を片付ける」。散らかった部屋を整理する様子を表しています。"
  },
  "the-daily-special": {
    "src": "images/vocabulary/new/the-daily-special.svg",
    "alt": "メニューで印が付いた料理が、皿に盛り付けられて横に並んでいる場面のイラスト。",
    "caption": "the daily special は「日替わり料理」。店がその日だけ用意する特別料理様子を表しています。"
  },
  "shopping-online": {
    "src": "images/vocabulary/new/shopping-online.svg",
    "alt": "ノートPCに商品のシャツが表示され、横に決済カードと荷物の箱がある場面のイラスト。",
    "caption": "shopping online は「オンラインで買い物すること」。インターネットで商品を選んで購入する様子を表しています。"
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
    "alt": "流し台の下から漏れる水を受け止め、配管にレンチを当てる人のイラスト。",
    "caption": "水漏れを見つけた人は、容器で水を受けながら配管を締めています。deal with a problem は「問題に対処する」という意味です。"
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
    "alt": "スピーカーの音量つまみを大きい目盛りへ回している手のイラスト。",
    "caption": "つまみを回すと、スピーカーから出る音が大きくなります。turn up the volume は「音量を上げる」という意味です。"
  },
  "in-the-end": {
    "src": "images/vocabulary/new/in-the-end.svg",
    "alt": "雨で外出を取りやめ、最後は家のソファでくつろぐ人たちのイラスト。",
    "caption": "出かけるか迷った末、二人は家で休むことにしました。in the end は「結局」という意味です。"
  },
  "clean-the-room": {
    "src": "images/vocabulary/new/clean-the-room.svg",
    "alt": "ベッドと窓のある部屋をモップで掃除している人のイラスト。",
    "caption": "部屋の中を片づけてから、床の汚れをモップで拭き取っています。clean the room は「部屋を掃除する」という意味です。"
  },
  "order-a-drink": {
    "src": "images/vocabulary/new/order-a-drink.svg",
    "alt": "カフェの客がメニューのグラスを指し、店員が注文を書き留める様子のイラスト。",
    "caption": "メニューで飲みたいものを示し、店員に注文しています。order a drink は「飲み物を注文する」という意味です。"
  },
  "online-store": {
    "src": "images/vocabulary/new/online-store.svg",
    "alt": "画面上の店で色違いの商品を見比べ、カートに入れる様子のイラスト。",
    "caption": "色違いの商品を画面で見比べて買える店です。online store は「オンラインストア」という意味です。"
  },
  "on-the-motorway": {
    "src": "images/vocabulary/new/on-the-motorway.svg",
    "alt": "分離帯のある高速道路で車が列をなしている風景のイラスト。",
    "caption": "車は中央分離帯のある高速道路を進んでいます。on the motorway は「高速道路で」という意味です。"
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
    "alt": "贈り物を差し出した相手に、微笑みながら手のひらを向けて辞退する人のイラスト。",
    "caption": "好意に感謝しながら、受け取ることは丁寧に辞退しています。thanks, but no thanks は「ありがとう、でも遠慮します」という意味です。"
  },
  "put-on-a-song": {
    "src": "images/vocabulary/new/put-on-a-song.svg",
    "alt": "音楽プレーヤーの再生ボタンを押すとスピーカーから音符が出る様子のイラスト。",
    "caption": "再生ボタンを押して、みんなが知っている曲をかけます。put on a song は「曲をかける」という意味です。"
  },
  "at-the-end-of-the-day": {
    "src": "images/vocabulary/new/at-the-end-of-the-day.svg",
    "alt": "夕暮れの窓辺で家族が食卓を囲み、互いに笑顔を向ける様子のイラスト。",
    "caption": "一日の終わりに食卓を囲むと、結局いちばん大切なのは家族だと気づきます。at the end of the day は「結局は」「一日の終わりに」という意味です。"
  },
  "sweep-the-floor": {
    "src": "images/vocabulary/new/sweep-the-floor.svg",
    "alt": "ほうきで床のパンくずをちりとりに集める人のイラスト。",
    "caption": "食後に落ちたパンくずを、ほうきで掃き集めています。sweep the floor は「床を掃く」という意味です。"
  },
  "order-the-steak": {
    "src": "images/vocabulary/new/order-the-steak.svg",
    "alt": "客がメニューのステーキを指し、サラダを添えた一皿を店員に注文するイラスト。",
    "caption": "レストランでステーキを選んで頼むことが order the steak「ステーキを注文する」です。"
  },
  "set-up-an-account": {
    "src": "images/vocabulary/new/set-up-an-account.svg",
    "alt": "パソコンにプロフィールと鍵の情報を入力し、新しい利用者を登録する様子のイラスト。",
    "caption": "初めて使うサービスで、利用者情報を入力して自分のアカウントを作ります。set up an account は「アカウントを作成する」という意味です。"
  },
  "toll-road": {
    "src": "images/vocabulary/new/toll-road.svg",
    "alt": "車が料金所の窓口に硬貨を渡し、遮断機が開く様子のイラスト。",
    "caption": "車が料金所で通行料を払ってから先へ進む道路です。toll road は「有料道路」という意味です。"
  },
  "glue-the-pieces-together": {
    "src": "images/vocabulary/new/glue-the-pieces-together.svg",
    "alt": "割れた皿の二片の縁に接着剤を塗り、合わせる様子のイラスト。",
    "caption": "割れた皿の縁に接着剤を塗り、二つの破片を貼り合わせます。glue the pieces together は「部品を接着する」という意味です。"
  },
  "keep-a-record": {
    "src": "images/vocabulary/new/keep-a-record.svg",
    "alt": "店員が売上の明細を帳簿の新しい行に書き、その日の硬貨とレシートを脇に置くイラスト。",
    "caption": "売上などの情報を書き留め、あとで見返せる形にすることが keep a record「記録を残す」です。"
  },
  "enjoy-every-minute": {
    "src": "images/vocabulary/new/enjoy-every-minute.svg",
    "alt": "朝から夕方まで遊園地で遊び、すべての場面で笑顔を見せる二人のイラスト。",
    "caption": "朝の入園から最後の乗り物まで、二人は一瞬一瞬を楽しんでいます。enjoy every minute は「隅々まで楽しむ」という意味です。"
  },
  "im-sorry-to-miss-it": {
    "src": "images/vocabulary/new/im-sorry-to-miss-it.svg",
    "alt": "パーティーの招待状を見ながら、行けずに残念そうな表情をする人のイラスト。",
    "caption": "招待してもらった集まりに行けず、残念だと伝えています。i'm sorry to miss it は「行けなくて残念です」という意味です。"
  },
  "sing-a-song": {
    "src": "images/vocabulary/new/sing-a-song.svg",
    "alt": "三人の子どもが口を開け、音符を浮かべながら一緒に歌う様子のイラスト。",
    "caption": "子どもたちが同じ歌を声を合わせて歌っています。sing a song は「歌を歌う」という意味です。"
  },
  "in-the-beginning": {
    "src": "images/vocabulary/new/in-the-beginning.svg",
    "alt": "仕事を始めた頃は荷造りに苦戦していた人が、慣れて荷物を素早くまとめるイラスト。",
    "caption": "仕事などを始めた当初について話すときに使う in the beginning は「初めは」です。"
  },
  "vacuum-the-carpet": {
    "src": "images/vocabulary/new/vacuum-the-carpet.svg",
    "alt": "掃除機のヘッドをカーペットに滑らせ、細かいごみを吸い取る人のイラスト。",
    "caption": "カーペットのごみを掃除機で吸い取っています。vacuum the carpet は「カーペットに掃除機をかける」という意味です。"
  },
  "take-my-order": {
    "src": "images/vocabulary/new/take-my-order.svg",
    "alt": "ウェイターが客のテーブルのそばで、聞き取った注文を手元のメモに書くイラスト。",
    "caption": "店員が客の注文を聞いて控えることが take my order「私の注文を取る」です。"
  },
  "sign-up-for": {
    "src": "images/vocabulary/new/sign-up-for.svg",
    "alt": "ニュースレターの案内の横でメールアドレスを入力し、登録を確定する様子のイラスト。",
    "caption": "お知らせを受け取るため、ニュースレターにメールアドレスを登録します。sign up for は「〜に登録する」という意味です。"
  },
  "petrol-station": {
    "src": "images/vocabulary/new/petrol-station.svg",
    "alt": "道路沿いにあるガソリンスタンドの屋根と給油機へ、車が近づくイラスト。",
    "caption": "車に燃料を入れるガソリンスタンドをイギリス英語で petrol station「ガソリンスタンド」と呼びます。"
  },
  "tape-it-up": {
    "src": "images/vocabulary/new/tape-it-up.svg",
    "alt": "段ボール箱のふたの継ぎ目を幅広いテープで閉じる様子のイラスト。",
    "caption": "箱を運ぶ前に、ふたが開かないようテープで留めています。tape it up は「テープで留める」という意味です。"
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
    "alt": "窓の外に月が出ても、オフィスに残ってパソコンに向かう人のイラスト。",
    "caption": "夜になっても仕事を終えられず、オフィスに残る必要があります。i have to work late は「残業しなければ」という意味です。"
  },
  "play-a-tune": {
    "src": "images/vocabulary/new/play-a-tune.svg",
    "alt": "横笛を構えて指穴を押さえ、旋律を演奏する人のイラスト。",
    "caption": "横笛の穴を指で押さえながら、一つの曲を演奏しています。play a tune は「曲を演奏する」という意味です。"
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
    "alt": "空欄のある用紙に、鉛筆で一項目ずつ記入する様子のイラスト。",
    "caption": "用紙の空欄に求められた情報を書き入れます。fill in the form は「用紙に記入する」という意味です。"
  },
  "gas-station": {
    "src": "images/vocabulary/new/gas-station.svg",
    "alt": "道を尋ねられた人が、地図に給油機のマークのある場所を指さすイラスト。",
    "caption": "車にガソリンを入れる場所をアメリカ英語で gas station「ガソリンスタンド」と呼びます。"
  },
  "fix-it-up": {
    "src": "images/vocabulary/new/fix-it-up.svg",
    "alt": "古い家のひび割れた壁をふさぎ、外壁を塗り直す人たちのイラスト。",
    "caption": "傷んだ古い家の壁を直して、住める状態に整えています。fix it up は「修理する」という意味です。"
  },
  "earn-a-salary": {
    "src": "images/vocabulary/new/earn-a-salary.svg",
    "alt": "職場で作業した人が、給料の入った封筒を受け取る様子のイラスト。",
    "caption": "働いた対価として、雇い主から定期的に給料を受け取ります。earn a salary は「給料を稼ぐ」という意味です。"
  },
  "lift-someones-spirits": {
    "src": "images/vocabulary/new/lift-someones-spirits.svg",
    "alt": "落ち込んでいた人が音楽を聴いて、表情を明るくするイラスト。",
    "caption": "落ち込んでいる人の気分を明るくすることが lift someone's spirits「誰かを元気づける」です。"
  },
  "im-feeling-under-the-weather": {
    "src": "images/vocabulary/new/im-feeling-under-the-weather.svg",
    "alt": "体温計とティッシュをそばに置き、毛布にくるまって元気のない人のイラスト。",
    "caption": "風邪気味で、今日は体調がすぐれません。i'm feeling under the weather は「体調がすぐれない」という意味です。"
  },
  "learn-by-ear": {
    "src": "images/vocabulary/new/learn-by-ear.svg",
    "alt": "流れてくる旋律に耳を傾け、鍵盤で同じ音を探す人のイラスト。",
    "caption": "楽譜を使わず、聞こえた旋律を鍵盤で弾いて覚えています。learn by ear は「耳で覚える」という意味です。"
  },
  "by-the-end-of": {
    "src": "images/vocabulary/new/by-the-end-of.svg",
    "alt": "夕方を示す時計の横で、今日の予定欄に完了の印を付ける様子のイラスト。",
    "caption": "今日の予定は、一日の終わりを迎えるまでに済ませます。by the end of は「〜の終わりまでに」という意味です。"
  },
  "dust-the-shelves": {
    "src": "images/vocabulary/new/dust-the-shelves.svg",
    "alt": "棚に並ぶ瓶の間をはたきで払い、ほこりが舞い上がる様子のイラスト。",
    "caption": "棚の上に積もったほこりを、はたきで払っています。dust the shelves は「棚のほこりを払う」という意味です。"
  },
  "the-house-specialty": {
    "src": "images/vocabulary/new/the-house-specialty.svg",
    "alt": "料理人が店自慢のローストダックを大皿に盛り付けた場面のイラスト。",
    "caption": "料理人が店の看板料理であるローストダックを出しています。the house specialty は「お店自慢の料理」という意味です。"
  },
  "enter-your-details": {
    "src": "images/vocabulary/new/enter-your-details.svg",
    "alt": "氏名や連絡先を示すアイコンが並ぶ入力画面に、キーボードで情報を入れるイラスト。",
    "caption": "フォームの項目に氏名や連絡先などを入力することが enter your details「詳細を入力する」です。"
  },
  "jump-in-the-car": {
    "src": "images/vocabulary/new/jump-in-the-car.svg",
    "alt": "開いた車のドアから片足を踏み入れ、急いで乗り込む人のイラスト。",
    "caption": "遅れそうなので、人は車にすばやく乗り込みます。jump in the car は「車に飛び乗る」という意味です。"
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
    "alt": "ピアノ奏者が譜面の音符を目で追いながら、鍵盤を弾く様子のイラスト。",
    "caption": "奏者は楽譜の音符を読み取りながら、対応する鍵盤に指を置きます。read music は「楽譜を読む」という意味です。"
  },
  "at-weekends": {
    "src": "images/vocabulary/new/at-weekends.svg",
    "alt": "週末に印の付いたカレンダーの隣で、店に客が集まる風景のイラスト。",
    "caption": "週の最後の二日になると、店が買い物客でにぎわいます。at weekends は「週末に」という意味です。"
  },
  "throw-away-the-trash": {
    "src": "images/vocabulary/new/throw-away-the-trash.svg",
    "alt": "口を結んだごみ袋を、ふたの開いたごみ箱に入れる人のイラスト。",
    "caption": "束ねたごみ袋を、ごみ箱に捨てています。throw away the trash は「ゴミを捨てる」という意味です。"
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
    "alt": "夜道で、横断歩道を渡る人の手前で車を止める運転者のイラスト。",
    "caption": "運転者は夜道の横断歩道で、歩行者に注意して車を止めています。drive carefully は「注意深く運転する」という意味です。"
  },
  "a-do-it-yourself-project": {
    "src": "images/vocabulary/new/a-do-it-yourself-project.svg",
    "alt": "家で木の板を測って切り、小さな棚を組み立てようとする人のイラスト。",
    "caption": "板の寸法を測り、自分の手で棚を作る計画です。a do-it-yourself project は「日曜大工の計画」という意味です。"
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
    "alt": "譜面台に開いた、複数の五線と音符が並ぶ楽譜のイラスト。",
    "caption": "演奏する曲の音符やリズムを五線に記した用紙です。sheet music は「楽譜」という意味です。"
  },
  "during-the-holidays": {
    "src": "images/vocabulary/new/during-the-holidays.svg",
    "alt": "休暇の日に印が付いたカレンダーの横で、旅行かばんを持った人が、飾りと雪のある家の戸口で家族に迎えられるイラスト。",
    "caption": "休暇の期間に家族を訪ねるときのように、during the holidays は「休暇中に」です。"
  },
  "pick-up-the-toys": {
    "src": "images/vocabulary/new/pick-up-the-toys.svg",
    "alt": "床に散らばった積み木やボールを拾っておもちゃ箱に入れる子どもたちのイラスト。",
    "caption": "遊び終わった子どもたちが、床のおもちゃを拾い集めています。pick up the toys は「おもちゃを拾い集める」という意味です。"
  },
  "without-onions": {
    "src": "images/vocabulary/new/without-onions.svg",
    "alt": "皿に盛ったバーガーの横で、別皿の玉ねぎの輪切りが赤い斜線で除かれているイラスト。",
    "caption": "料理に玉ねぎを入れないように頼むときに、without onions は「玉ねぎ抜きで」という意味で使います。"
  },
  "return-shipping": {
    "src": "images/vocabulary/new/return-shipping.svg",
    "alt": "返品の箱が購入者から店へ戻り、その発送に硬貨が必要になる様子のイラスト。",
    "caption": "買った商品を店に送り返すときにかかる送料です。return shipping は「返品送料」という意味です。"
  },
  "take-a-wrong-turn": {
    "src": "images/vocabulary/new/take-a-wrong-turn.svg",
    "alt": "橋へ向かう道を通り過ぎ、別の道へ曲がった車のイラスト。",
    "caption": "橋の方へ進むはずの車が、交差点で違う道に曲がりました。take a wrong turn は「曲がる道を間違える」という意味です。"
  },
  "come-loose": {
    "src": "images/vocabulary/new/come-loose.svg",
    "alt": "固定ねじが抜けかけて、戸棚の取っ手が傾いた様子のイラスト。",
    "caption": "固定が緩んで、戸棚の取っ手が片側だけ浮いています。come loose は「緩む」という意味です。"
  },
  "take-a-vacation": {
    "src": "images/vocabulary/new/take-a-vacation.svg",
    "alt": "休暇の日に印を付けたカレンダーと、海辺に着いた旅行者のイラスト。",
    "caption": "仕事を休む日を決めて、荷物をまとめて海辺へ出かけます。take a vacation は「休暇を取る」という意味です。"
  },
  "enjoy-life": {
    "src": "images/vocabulary/new/enjoy-life.svg",
    "alt": "散歩や読書、友人との外ごはんを笑顔で楽しむ人のイラスト。",
    "caption": "友人と過ごす時間も一人の時間も、日々の楽しみを味わっています。enjoy life は「人生を楽しむ」という意味です。"
  },
  "i-have-a-prior-engagement": {
    "src": "images/vocabulary/new/i-have-a-prior-engagement.svg",
    "alt": "夜のパーティーに誘われた人が、先に別の予定を入れたカレンダーの枠を示しているイラスト。",
    "caption": "誘いを受けた日や時間にすでに別の約束があるとき、i have a prior engagement は「先約がある」と伝える表現です。"
  },
  "music-school": {
    "src": "images/vocabulary/new/music-school.svg",
    "alt": "校舎の窓からピアノとバイオリンの練習が見える音楽学校のイラスト。",
    "caption": "校舎の各教室で、鍵盤楽器や弦楽器を学んでいます。music school は「音楽学校」という意味です。"
  },
  "after-a-while": {
    "src": "images/vocabulary/new/after-a-while.svg",
    "alt": "時計の針が進む間に、頭を押さえていた人が痛みから解放され、笑顔になるイラスト。",
    "caption": "少し時間がたって痛みが引いたときのように、after a while は「しばらくして」です。"
  },
  "put-away-the-groceries": {
    "src": "images/vocabulary/new/put-away-the-groceries.svg",
    "alt": "買い物袋から牛乳と野菜を取り出し、冷蔵庫にしまう人のイラスト。",
    "caption": "買ってきた食料品を袋から取り出して、冷蔵庫にしまいます。put away the groceries は「食料品をしまう」という意味です。"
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
    "alt": "抜いていた引き出しを両手で支え、たんすの空いた段に戻す人のイラスト。",
    "caption": "外していた引き出しをレールに合わせ、元の段へ押し戻しています。put back the drawer は「引き出しを戻す」という意味です。"
  },
  "retire-from-work": {
    "src": "images/vocabulary/new/retire-from-work.svg",
    "alt": "長年働いた人が職場で花束を受け取り、同僚に手を振って去る様子のイラスト。",
    "caption": "勤めていた仕事を終え、同僚に見送られて退職します。retire from work は「仕事を引退する」という意味です。"
  },
  "feel-sad": {
    "src": "images/vocabulary/new/feel-sad.svg",
    "alt": "知らせの手紙を読んだ人が、肩を落として涙を流す様子のイラスト。",
    "caption": "悲しい知らせを読んで、しょんぼりした気持ちになっています。feel sad は「悲しい」という意味です。"
  },
  "ill-take-a-pass": {
    "src": "images/vocabulary/new/ill-take-a-pass.svg",
    "alt": "食事を終えた客が、差し出されたケーキに手のひらを向けて辞退する様子のイラスト。",
    "caption": "デザートを勧められましたが、今回は遠慮しておきます。i'll take a pass は「遠慮しておきます」という意味です。"
  },
  "music-teacher": {
    "src": "images/vocabulary/new/music-teacher.svg",
    "alt": "先生が楽譜を指し示し、子どもにピアノの弾き方を教える様子のイラスト。",
    "caption": "先生が子どもに音符の読み方とピアノの弾き方を教えています。music teacher は「音楽の先生」という意味です。"
  },
  "day-by-day": {
    "src": "images/vocabulary/new/day-by-day.svg",
    "alt": "三日分のカレンダーの下で回復を示す棒が少しずつ高くなる場面のイラスト。",
    "caption": "day by day は「日ごとに」という意味です。三日分のカレンダーの下で回復を示す棒が少しずつ高くなる場面を描きました。"
  },
  "hang-up-ones-coat": {
    "src": "images/vocabulary/new/hang-up-ones-coat.svg",
    "alt": "玄関で人が壁のフックに青いコートを掛ける場面のイラスト。",
    "caption": "hang up one's coat は「コートを掛ける」という意味です。玄関で人が壁のフックに青いコートを掛ける場面を描きました。"
  },
  "a-vegetarian-dish": {
    "src": "images/vocabulary/new/a-vegetarian-dish.svg",
    "alt": "皿に葉野菜やトマトなどが盛られた場面のイラスト。",
    "caption": "a vegetarian dish は「ベジタリアン料理」という意味です。皿に葉野菜やトマトなどが盛られた場面を描きました。"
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
    "alt": "人が山の絵を持ち上げて壁の釘に掛ける場面のイラスト。",
    "caption": "put up the picture は「絵を掛ける」という意味です。人が山の絵を持ち上げて壁の釘に掛ける場面を描きました。"
  },
  "stay-late-at-work": {
    "src": "images/vocabulary/new/stay-late-at-work.svg",
    "alt": "窓に月が見える時間まで職場の机でパソコンに向かう人のイラスト。",
    "caption": "stay late at work は「遅くまで職場に残る」という意味です。窓に月が見える時間まで職場の机でパソコンに向かう人を描きました。"
  },
  "feel-down": {
    "src": "images/vocabulary/new/feel-down.svg",
    "alt": "人がバス停のベンチでうなだれ、手に持った書類を見つめて落ち込んでいるイラスト。",
    "caption": "物事がうまくいかず、気持ちが沈む日に使う feel down は「落ち込んでいる」です。"
  },
  "thats-not-for-me": {
    "src": "images/vocabulary/new/thats-not-for-me.svg",
    "alt": "差し出された帽子を片手を上げて遠慮する人場面のイラスト。",
    "caption": "that's not for me は「私には合わない」という意味です。差し出された帽子を片手を上げて遠慮する人場面を描きました。"
  },
  "a-piece-of-music": {
    "src": "images/vocabulary/new/a-piece-of-music.svg",
    "alt": "譜面台の一枚の楽譜と、そばに浮かぶ音符のイラスト。",
    "caption": "a piece of music は「1曲、楽曲」という意味です。譜面台の一枚の楽譜と、そばに浮かぶ音符を描きました。"
  },
  "step-by-step": {
    "src": "images/vocabulary/new/step-by-step.svg",
    "alt": "組み立て図を見ながら、積み木を下から二段、三段と順番に積んでいくイラスト。",
    "caption": "新しいことを順序どおり一段階ずつ進める step by step は「一歩ずつ」です。"
  },
  "turn-on-the-light": {
    "src": "images/vocabulary/new/turn-on-the-light.svg",
    "alt": "壁のスイッチを押すと電球が光る場面のイラスト。",
    "caption": "turn on the light は「電気をつける」という意味です。壁のスイッチを押すと電球が光る場面を描きました。"
  },
  "gluten-free-food": {
    "src": "images/vocabulary/new/gluten-free-food.svg",
    "alt": "パンの横に小麦の穂を斜線で消した印がある場面のイラスト。",
    "caption": "gluten-free food は「グルテンフリーの食べ物」という意味です。パンの横に小麦の穂を斜線で消した印がある場面を描きました。"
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
    "alt": "壁の釘から山の絵を手で下ろしている人場面のイラスト。",
    "caption": "take down the picture は「絵を下ろす」という意味です。壁の釘から山の絵を手で下ろしている人場面を描きました。"
  },
  "take-on-staff": {
    "src": "images/vocabulary/new/take-on-staff.svg",
    "alt": "店の前で新しい従業員二人を迎える店員場面のイラスト。",
    "caption": "take on staff は「従業員を雇う」という意味です。店の前で新しい従業員二人を迎える店員場面を描きました。"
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
    "alt": "笑顔で口ずさむ人の頭の上を音符が回る場面のイラスト。",
    "caption": "catchy tune は「耳に残る曲」という意味です。笑顔で口ずさむ人の頭の上を音符が回る場面を描きました。"
  },
  "one-at-a-time": {
    "src": "images/vocabulary/new/one-at-a-time.svg",
    "alt": "入口で列に並んだ人が一人ずつ中へ進む場面のイラスト。",
    "caption": "one at a time は「一度に一つずつ」という意味です。入口で列に並んだ人が一人ずつ中へ進む場面を描きました。"
  },
  "turn-off-the-light": {
    "src": "images/vocabulary/new/turn-off-the-light.svg",
    "alt": "スイッチを押して電球が消え、ベッドで眠る場面のイラスト。",
    "caption": "turn off the light は「電気を消す」という意味です。スイッチを押して電球が消え、ベッドで眠る場面を描きました。"
  },
  "on-the-side": {
    "src": "images/vocabulary/new/on-the-side.svg",
    "alt": "野菜の料理の皿とは別にソース入りの小鉢が置かれた場面のイラスト。",
    "caption": "on the side は「別添えで」という意味です。野菜の料理の皿とは別にソース入りの小鉢が置かれた場面を描きました。"
  },
  "complain-about": {
    "src": "images/vocabulary/new/complain-about.svg",
    "alt": "レストランの客が、長く待っても料理が来ないことを空の皿と腕時計を示しながら店員に訴えるイラスト。",
    "caption": "サービスなど不満を感じたことについて苦情を伝える complain about は「〜について苦情を言う」です。"
  },
  "stop-sign": {
    "src": "images/vocabulary/new/stop-sign.svg",
    "alt": "停止線の手前で車が止まり、道の脇に赤い八角形の標識が立つ場面のイラスト。",
    "caption": "stop sign は「一時停止の標識」という意味です。停止線の手前で車が止まり、道の脇に赤い八角形の標識が立つ場面を描きました。"
  },
  "turn-down-the-heat": {
    "src": "images/vocabulary/new/turn-down-the-heat.svg",
    "alt": "暖房の調節つまみを回して温風を弱める場面のイラスト。",
    "caption": "turn down the heat は「暖房を弱くする」という意味です。暖房の調節つまみを回して温風を弱める場面を描きました。"
  },
  "lay-off-workers": {
    "src": "images/vocabulary/new/lay-off-workers.svg",
    "alt": "会社から箱に荷物を詰めて出ていく従業員たち場面のイラスト。",
    "caption": "lay off workers は「従業員を解雇する」という意味です。会社から箱に荷物を詰めて出ていく従業員たち場面を描きました。"
  },
  "feel-lonely": {
    "src": "images/vocabulary/new/feel-lonely.svg",
    "alt": "月が出た夜に、空の椅子の隣で一人座る人のイラスト。",
    "caption": "feel lonely は「さびしい」という意味です。月が出た夜に、空の椅子の隣で一人座る人を描きました。"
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
    "alt": "リモコンの電源ボタンを押してテレビにニュースが映る場面のイラスト。",
    "caption": "switch on the television は「テレビをつける」という意味です。リモコンの電源ボタンを押してテレビにニュースが映る場面を描きました。"
  },
  "well-done": {
    "src": "images/vocabulary/new/well-done.svg",
    "alt": "皿の上のステーキが切り分けられ、断面まで均一な茶色に焼けているイラスト。",
    "caption": "ステーキを中心までしっかり焼いてほしいとき、well done は「よく焼きで」です。"
  },
  "speak-to-the-manager": {
    "src": "images/vocabulary/new/speak-to-the-manager.svg",
    "alt": "店のカウンターで客が名札を着けた責任者と話す場面のイラスト。",
    "caption": "speak to the manager は「店長と話す」という意味です。店のカウンターで客が名札を着けた責任者と話す場面を描きました。"
  },
  "road-works": {
    "src": "images/vocabulary/new/road-works.svg",
    "alt": "道路の掘削箇所をコーンと柵で囲い、作業員が補修する場面のイラスト。",
    "caption": "road works は「道路工事」という意味です。道路の掘削箇所をコーンと柵で囲い、作業員が補修する場面を描きました。"
  },
  "the-heating-doesnt-work": {
    "src": "images/vocabulary/new/the-heating-doesnt-work.svg",
    "alt": "暖房器具が止まり、部屋で人が寒さに震える場面のイラスト。",
    "caption": "the heating doesn't work は「暖房が動かない」という意味です。暖房器具が止まり、部屋で人が寒さに震える場面を描きました。"
  },
  "do-business": {
    "src": "images/vocabulary/new/do-business.svg",
    "alt": "二人が商品と代金を交換して取引する場面のイラスト。",
    "caption": "do business は「取引する」という意味です。二人が商品と代金を交換して取引する場面を描きました。"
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
    "alt": "練習から演奏会を経て音楽の受賞へ進む演奏家場面のイラスト。",
    "caption": "music career は「音楽のキャリア」という意味です。練習から演奏会を経て音楽の受賞へ進む演奏家場面を描きました。"
  },
  "little-by-little": {
    "src": "images/vocabulary/new/little-by-little.svg",
    "alt": "同じ山並みの空が、深い青から薄紫、朝焼けへと順に明るくなっていくイラスト。",
    "caption": "夜明けの空の色が徐々に変わるように、little by little は「少しずつ」という意味です。"
  },
  "switch-off-the-television": {
    "src": "images/vocabulary/new/switch-off-the-television.svg",
    "alt": "リモコンの電源ボタンを押してテレビの画面が消える場面のイラスト。",
    "caption": "switch off the television は「テレビを消す」という意味です。リモコンの電源ボタンを押してテレビの画面が消える場面を描きました。"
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
    "alt": "試験官が車の運転を見てチェック表に記録する場面のイラスト。",
    "caption": "driving test は「運転免許試験」という意味です。試験官が車の運転を見てチェック表に記録する場面を描きました。"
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
    "alt": "顔をくしゃくしゃにして両目から大粒の涙を流す人のイラスト。",
    "caption": "cry your eyes out は「ひどく泣く」という意味です。顔をくしゃくしゃにして両目から大粒の涙を流す人を描きました。"
  },
  "lets-do-it-another-day": {
    "src": "images/vocabulary/new/lets-do-it-another-day.svg",
    "alt": "今日の予定を取り消し、別の日の欄に移す人場面のイラスト。",
    "caption": "let's do it another day は「また別の日にしよう」という意味です。今日の予定を取り消し、別の日の欄に移す人場面を描きました。"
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
    "alt": "暖房の調節つまみを回して温風を強める場面のイラスト。",
    "caption": "turn up the heat は「暖房を強める」という意味です。暖房の調節つまみを回して温風を強める場面を描きました。"
  },
  "no-added-sugar": {
    "src": "images/vocabulary/new/no-added-sugar.svg",
    "alt": "オレンジが付いた飲み物のボトルの横に、砂糖を注ぎ足さないことを示す赤い斜線があるイラスト。",
    "caption": "もとの材料に含まれる甘みとは別に砂糖を加えていないことを示す no added sugar は「砂糖不使用」です。"
  },
  "swap-for-another": {
    "src": "images/vocabulary/new/swap-for-another.svg",
    "alt": "青いシャツを店で別の色のシャツに交換する場面のイラスト。",
    "caption": "swap for another は「別のものと交換する」という意味です。青いシャツを店で別の色のシャツに交換する場面を描きました。"
  },
  "back-seat": {
    "src": "images/vocabulary/new/back-seat.svg",
    "alt": "横から車内を見た図で、運転席の後ろにある後部座席に子ども二人が座っているイラスト。",
    "caption": "車の前の席より後ろにある back seat は「後部座席」です。"
  },
  "turn-on-the-tap": {
    "src": "images/vocabulary/new/turn-on-the-tap.svg",
    "alt": "蛇口の取っ手を回すと水が流れ出る場面のイラスト。",
    "caption": "turn on the tap は「蛇口をひねる」という意味です。蛇口の取っ手を回すと水が流れ出る場面を描きました。"
  },
  "break-a-contract": {
    "src": "images/vocabulary/new/break-a-contract.svg",
    "alt": "署名のある契約書が二つに破れている場面のイラスト。",
    "caption": "break a contract は「契約を破る」という意味です。署名のある契約書が二つに破れている場面を描きました。"
  },
  "feel-like-crying": {
    "src": "images/vocabulary/new/feel-like-crying.svg",
    "alt": "涙をこらえながらハンカチを握る人のイラスト。",
    "caption": "feel like crying は「泣きたい気分だ」という意味です。涙をこらえながらハンカチを握る人を描きました。"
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
    "alt": "同じ迷路で同じ行き止まりに何度も着く場面のイラスト。",
    "caption": "time after time は「何度も」という意味です。同じ迷路で同じ行き止まりに何度も着く場面を描きました。"
  },
  "turn-down-the-volume": {
    "src": "images/vocabulary/new/turn-down-the-volume.svg",
    "alt": "スピーカーの音量つまみを低い方に回す場面のイラスト。",
    "caption": "turn down the volume は「音量を下げる」という意味です。スピーカーの音量つまみを低い方に回す場面を描きました。"
  },
  "an-allergy-to-nuts": {
    "src": "images/vocabulary/new/an-allergy-to-nuts.svg",
    "alt": "菓子の袋に描かれたナッツを見て手を止めた人のそばに、ナッツを避ける印が示されているイラスト。",
    "caption": "ナッツ類を食べるとアレルギー反応が起きることを an allergy to nuts「ナッツアレルギー」といいます。"
  },
  "refund-the-money": {
    "src": "images/vocabulary/new/refund-the-money.svg",
    "alt": "返品した品を受け取った店員が代金を客に返す場面のイラスト。",
    "caption": "refund the money は「お金を返金する」という意味です。返品した品を受け取った店員が代金を客に返す場面を描きました。"
  },
  "front-seat": {
    "src": "images/vocabulary/new/front-seat.svg",
    "alt": "車の前方の二席のうち、ハンドルの隣の席に人が座る場面のイラスト。",
    "caption": "front seat は「助手席」という意味です。車の前方の二席のうち、ハンドルの隣の席に人が座る場面を描きました。"
  },
  "turn-off-the-tap": {
    "src": "images/vocabulary/new/turn-off-the-tap.svg",
    "alt": "蛇口の取っ手を回して閉め、水が止まる場面のイラスト。",
    "caption": "turn off the tap は「蛇口を閉める」という意味です。蛇口の取っ手を回して閉め、水が止まる場面を描きました。"
  },
  "meet-a-target": {
    "src": "images/vocabulary/new/meet-a-target.svg",
    "alt": "売上グラフの棒が目標線を越え、横に達成の印がある場面のイラスト。",
    "caption": "meet a target は「目標を達成する」という意味です。売上グラフの棒が目標線を越え、横に達成の印がある場面を描きました。"
  },
  "burst-into-tears": {
    "src": "images/vocabulary/new/burst-into-tears.svg",
    "alt": "驚いた表情から一瞬で大粒の涙があふれ出す人場面のイラスト。",
    "caption": "burst into tears は「突然泣き出す」という意味です。驚いた表情から一瞬で大粒の涙があふれ出す人場面を描きました。"
  },
  "i-cant-spare-the-time": {
    "src": "images/vocabulary/new/i-cant-spare-the-time.svg",
    "alt": "予定で埋まったカレンダーを見て時間が取れず断る人場面のイラスト。",
    "caption": "i can't spare the time は「時間を割けない」という意味です。予定で埋まったカレンダーを見て時間が取れず断る人場面を描きました。"
  },
  "go-to-karaoke": {
    "src": "images/vocabulary/new/go-to-karaoke.svg",
    "alt": "二人がマイクと音符が看板にあるカラオケ店へ向かう場面のイラスト。",
    "caption": "go to karaoke は「カラオケに行く」という意味です。二人がマイクと音符が看板にあるカラオケ店へ向かう場面を描きました。"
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
    "alt": "店員がその店で次の買い物に使える券を客に渡す場面のイラスト。",
    "caption": "store credit は「店の利用券」という意味です。店員がその店で次の買い物に使える券を客に渡す場面を描きました。"
  },
  "check-the-oil": {
    "src": "images/vocabulary/new/check-the-oil.svg",
    "alt": "ボンネットを開けた車のエンジンのそばで、人が引き抜いたオイルゲージを目で確認しているイラスト。",
    "caption": "車のエンジンオイルの量や状態を確認するとき、check the oil は「オイルを点検する」です。"
  },
  "turn-on-the-lights": {
    "src": "images/vocabulary/new/turn-on-the-lights.svg",
    "alt": "壁のスイッチを入れると並んだ照明が光る場面のイラスト。",
    "caption": "turn on the lights は「電気をつける」という意味です。壁のスイッチを入れると並んだ照明が光る場面を描きました。"
  },
  "set-a-goal": {
    "src": "images/vocabulary/new/set-a-goal.svg",
    "alt": "一年の予定表の横で人が目標を示す的に印を付ける場面のイラスト。",
    "caption": "set a goal は「目標を設定する」という意味です。一年の予定表の横で人が目標を示す的に印を付ける場面を描きました。"
  },
  "be-upset-about": {
    "src": "images/vocabulary/new/be-upset-about.svg",
    "alt": "採点済みの答案を見て眉を下げる人のイラスト。",
    "caption": "be upset about は「〜に動揺している」という意味です。採点済みの答案を見て眉を下げる人を描きました。"
  },
  "excuse-me-for-declining": {
    "src": "images/vocabulary/new/excuse-me-for-declining.svg",
    "alt": "招待状を差し出された人が、申し訳なさそうに頭を下げて断る場面のイラスト。",
    "caption": "excuse me for declining は「お断りしてすみません」という意味です。招待状を差し出された人が、申し訳なさそうに頭を下げて断る場面を描きました。"
  },
  "sing-karaoke": {
    "src": "images/vocabulary/new/sing-karaoke.svg",
    "alt": "カラオケの画面の前で人がマイクを持って歌う場面のイラスト。",
    "caption": "sing karaoke は「カラオケで歌う」という意味です。カラオケの画面の前で人がマイクを持って歌う場面を描きました。"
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
    "alt": "料理を運んだ店員が食卓の二人に食事を勧める場面のイラスト。",
    "caption": "enjoy your meal は「どうぞごゆっくり」という意味です。料理を運んだ店員が食卓の二人に食事を勧める場面を描きました。"
  },
  "shopping-spree": {
    "src": "images/vocabulary/new/shopping-spree.svg",
    "alt": "いくつもの買い物袋を抱えた人が店の前にいるイラスト。",
    "caption": "袋がいくつも増えるほど一気に買い物をするとき、shopping spree は「買い物ざんまい」という意味です。"
  },
  "flat-tyre": {
    "src": "images/vocabulary/new/flat-tyre.svg",
    "alt": "車の横に、接地面がつぶれたタイヤが拡大されているイラスト。",
    "caption": "空気が抜けて接地面がつぶれたタイヤを指すとき、flat tyre は「パンクしたタイヤ」という意味です。"
  },
  "turn-off-the-lights": {
    "src": "images/vocabulary/new/turn-off-the-lights.svg",
    "alt": "壁のスイッチを押すと明るい電球の光が消えるイラスト。",
    "caption": "部屋を出る前に照明を消すようなとき、turn off the lights は「電気を消す」という意味です。"
  },
  "achieve-a-goal": {
    "src": "images/vocabulary/new/achieve-a-goal.svg",
    "alt": "ゴールのテープを切った走者が両腕を上げているイラスト。",
    "caption": "目指していたゴールにたどり着いたとき、achieve a goal は「目標を達成する」という意味です。"
  },
  "feel-hurt": {
    "src": "images/vocabulary/new/feel-hurt.svg",
    "alt": "きつい言葉を受けて胸に手を当て、目を伏せた人のそばに、ひびの入ったハートが浮かぶイラスト。",
    "caption": "人の言葉や振る舞いで心が傷つくとき、feel hurt は「傷ついた気持ちになる」です。"
  },
  "id-rather-not": {
    "src": "images/vocabulary/new/id-rather-not.svg",
    "alt": "誘いを受けた人が片手を上げ、外出を遠慮しているイラスト。",
    "caption": "誘いを穏やかに断りたいとき、i'd rather not は「遠慮したい」という意味です。"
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
    "alt": "玄関ドアの鍵穴に鍵を差し込んでいるイラスト。",
    "caption": "外出する前に家の戸締まりをするとき、lock up the house は「家の鍵をかける」という意味です。"
  },
  "dig-in": {
    "src": "images/vocabulary/new/dig-in.svg",
    "alt": "食卓の料理に二人がフォークを伸ばしているイラスト。",
    "caption": "料理ができて、さっそく食べ始めるとき、dig in は「食べ始める」という意味です。"
  },
  "spend-a-fortune": {
    "src": "images/vocabulary/new/spend-a-fortune.svg",
    "alt": "家具売り場のテーブルに札束と硬貨がいくつも積まれ、奥にソファと照明が並ぶイラスト。",
    "caption": "家具をそろえるのに多額のお金を払うように、spend a fortune は「大金を使う」です。"
  },
  "give-me-a-lift": {
    "src": "images/vocabulary/new/give-me-a-lift.svg",
    "alt": "車を運転する人が、そばの人を車に招いているイラスト。",
    "caption": "家まで車に乗せてもらえるか尋ねるとき、give me a lift は「車に乗せてくれる」という意味です。"
  },
  "switch-on-the-fan": {
    "src": "images/vocabulary/new/switch-on-the-fan.svg",
    "alt": "扇風機のスイッチを押し、羽根が回って風が出ているイラスト。",
    "caption": "扇風機をつけて風を送るとき、switch on the fan は「扇風機をつける」という意味です。"
  },
  "work-toward-a-goal": {
    "src": "images/vocabulary/new/work-toward-a-goal.svg",
    "alt": "坂を登る人たちが山頂の旗を目指しているイラスト。",
    "caption": "目標に近づくために途中の努力を重ねるとき、work toward a goal は「目標に向けて努力する」という意味です。"
  },
  "feel-angry": {
    "src": "images/vocabulary/new/feel-angry.svg",
    "alt": "眉を寄せ、こぶしを握った人の頭の上に怒りの印があるイラスト。",
    "caption": "腹が立っている気持ちを述べるとき、feel angry は「怒っている」という意味です。"
  },
  "thank-you-for-your-help": {
    "src": "images/vocabulary/new/thank-you-for-your-help.svg",
    "alt": "荷物を運ぶのを手伝った人に相手が笑顔で礼を伝えているイラスト。",
    "caption": "手を貸してくれた人に感謝を伝えるとき、thank you for your help は「助けてくれてありがとう」という意味です。"
  },
  "go-to-the-cinema": {
    "src": "images/vocabulary/new/go-to-the-cinema.svg",
    "alt": "二人がフィルムの印のある映画館の入り口へ向かうイラスト。",
    "caption": "映画館で映画を観に出かけるとき、go to the cinema は「映画館に行く」という意味です。"
  },
  "in-no-time": {
    "src": "images/vocabulary/new/in-no-time.svg",
    "alt": "ケーキを載せた皿が一瞬で空になり、時計の横に動きの線が走るイラスト。",
    "caption": "時間がほとんどかからずに何かが起こるとき、in no time は「あっという間に」という意味です。"
  },
  "adjust-the-thermostat": {
    "src": "images/vocabulary/new/adjust-the-thermostat.svg",
    "alt": "窓の外に月が見える部屋で、壁のサーモスタットのつまみを手で回すイラスト。",
    "caption": "寝る前に暖房の設定温度を変えるように、adjust the thermostat は「サーモスタットを調整する」です。"
  },
  "take-a-bite": {
    "src": "images/vocabulary/new/take-a-bite.svg",
    "alt": "人がケーキを口元へ運び、手元のケーキには一口分の跡があるイラスト。",
    "caption": "食べ物を一口だけ口に入れるとき、take a bite は「一口食べる」という意味です。"
  },
  "splash-out-on": {
    "src": "images/vocabulary/new/splash-out-on.svg",
    "alt": "新しいソファを前にした二人が店員に札束を渡しているイラスト。",
    "caption": "欲しかった物に思い切ってお金を使うとき、splash out on は「〜に奮発する」という意味です。"
  },
  "take-the-wheel": {
    "src": "images/vocabulary/new/take-the-wheel.svg",
    "alt": "車の運転席から、両手でハンドルを握り、フロントガラス越しに道を見ているイラスト。",
    "caption": "運転席でハンドルを握り、運転を引き受けることが take the wheel「ハンドルを握る、運転を代わる」です。"
  },
  "switch-off-the-tv": {
    "src": "images/vocabulary/new/switch-off-the-tv.svg",
    "alt": "リモコンをテレビへ向けると画面が暗くなるイラスト。",
    "caption": "リモコンなどでテレビの電源を切るとき、switch off the TV は「テレビを消す」という意味です。"
  },
  "keep-track-of-time": {
    "src": "images/vocabulary/new/keep-track-of-time.svg",
    "alt": "時計を横に置き、予定表の項目を順に確認しているイラスト。",
    "caption": "経過や残りの時間を見ながら予定を管理するとき、keep track of time は「時間を管理する」という意味です。"
  },
  "get-angry": {
    "src": "images/vocabulary/new/get-angry.svg",
    "alt": "左の落ち着いた表情が、右では眉をつり上げた表情に変わっているイラスト。",
    "caption": "落ち着いていた人が怒り始めるとき、get angry は「怒る」という意味です。"
  },
  "thanks-a-lot": {
    "src": "images/vocabulary/new/thanks-a-lot.svg",
    "alt": "降りた人が車の運転手に手を振ってお礼を伝えるイラスト。",
    "caption": "車で送ってもらったときに丁寧にお礼を言う場面のように、thanks a lot は「どうもありがとう」という意味です。"
  },
  "see-a-play": {
    "src": "images/vocabulary/new/see-a-play.svg",
    "alt": "幕が開いた舞台を客席の人たちが観ているイラスト。",
    "caption": "劇場で芝居を観るとき、see a play は「芝居を観る」という意味です。"
  },
  "at-times": {
    "src": "images/vocabulary/new/at-times.svg",
    "alt": "カレンダーの何日かにだけ退屈そうな顔が付いているイラスト。",
    "caption": "たまにそういう日があるとき、at times は「時には」という意味です。"
  },
  "charge-ones-phone": {
    "src": "images/vocabulary/new/charge-ones-phone.svg",
    "alt": "スマホがケーブルにつながり、画面に電池と稲妻が見えるイラスト。",
    "caption": "スマホの電池を充電するとき、charge one's phone は「スマホを充電する」という意味です。"
  },
  "take-a-sip": {
    "src": "images/vocabulary/new/take-a-sip.svg",
    "alt": "人が湯気の出るカップを口元に寄せているイラスト。",
    "caption": "飲み物を一口だけ口に含むとき、take a sip は「一口飲む」という意味です。"
  },
  "fork-out-for": {
    "src": "images/vocabulary/new/fork-out-for.svg",
    "alt": "修理した車を前に、客が渋い顔で整備士にお金を渡しているイラスト。",
    "caption": "避けにくい出費をしぶしぶ負担するとき、fork out for は「(しぶしぶ)金を出す」という意味です。"
  },
  "road-trip": {
    "src": "images/vocabulary/new/road-trip.svg",
    "alt": "荷物を載せた車が曲がりくねった道を山の方へ走っているイラスト。",
    "caption": "車で各地を巡る旅行をするとき、road trip は「車での旅行」という意味です。"
  },
  "plug-in-the-vacuum-cleaner": {
    "src": "images/vocabulary/new/plug-in-the-vacuum-cleaner.svg",
    "alt": "掃除機から伸びたコードのプラグがコンセントに向いているイラスト。",
    "caption": "掃除機のプラグをコンセントに差すとき、plug in the vacuum cleaner は「掃除機のプラグを差す」という意味です。"
  },
  "go-to-the-office": {
    "src": "images/vocabulary/new/go-to-the-office.svg",
    "alt": "電車から降りた人が鞄を持ってオフィスビルへ向かうイラスト。",
    "caption": "仕事のためオフィスに向かうとき、go to the office は「オフィスに行く」という意味です。"
  },
  "be-angry-with": {
    "src": "images/vocabulary/new/be-angry-with.svg",
    "alt": "左の人が眉をつり上げ、右の相手に向けて強い口調で話しているイラスト。",
    "caption": "特定の相手に腹を立てているとき、be angry with は「〜に腹を立てている」という意味です。"
  },
  "thanks-for-having-me": {
    "src": "images/vocabulary/new/thanks-for-having-me.svg",
    "alt": "家の玄関で出迎えた人に、訪問客が笑顔で会釈しているイラスト。",
    "caption": "家などに招いてもらったお礼を言うとき、thanks for having me は「招いてくれてありがとう」という意味です。"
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
    "alt": "ベッド脇のコンセントに充電器が差し込まれようとしているイラスト。",
    "caption": "充電器を電源につなぐとき、plug in the charger は「充電器を差し込む」という意味です。"
  },
  "taste-delicious": {
    "src": "images/vocabulary/new/taste-delicious.svg",
    "alt": "湯気の立つスープをスプーンで味見した人が、目を細めて笑顔になるイラスト。",
    "caption": "スープをひと口味見しておいしいと感じるように、taste delicious は「おいしい味がする」です。"
  },
  "shell-out": {
    "src": "images/vocabulary/new/shell-out.svg",
    "alt": "音符の付いた入場券を受け取る人が札束をいくつも支払うイラスト。",
    "caption": "コンサートの券などにまとまった金額を支払うとき、shell out は「大金を払う」という意味です。"
  },
  "traffic-accident": {
    "src": "images/vocabulary/new/traffic-accident.svg",
    "alt": "交差点で青い車とオレンジ色の車がぶつかり、前部がへこんでいるイラスト。",
    "caption": "道路で車などが衝突する事故が traffic accident「交通事故」です。"
  },
  "unplug-the-iron": {
    "src": "images/vocabulary/new/unplug-the-iron.svg",
    "alt": "アイロンのコードの先が壁のコンセントから抜かれているイラスト。",
    "caption": "使い終えたアイロンのプラグを抜くとき、unplug the iron は「アイロンのプラグを抜く」という意味です。"
  },
  "sit-at-a-desk": {
    "src": "images/vocabulary/new/sit-at-a-desk.svg",
    "alt": "机の前のいすに腰掛けた人が、開いたノートにペンで書き込むイラスト。",
    "caption": "sit at a desk は「机に向かって座る」です。いすに腰掛けて、机で書いたり作業したりする場面で使います。"
  },
  "lose-your-temper": {
    "src": "images/vocabulary/new/lose-your-temper.svg",
    "alt": "人が机をたたき、頭の周りに怒りの線が走っているイラスト。",
    "caption": "怒りを抑えられず、かっとなるとき、lose your temper は「かっとなる」という意味です。"
  },
  "i-appreciate-it": {
    "src": "images/vocabulary/new/i-appreciate-it.svg",
    "alt": "渡された花に笑顔を見せた人が胸に手を当てているイラスト。",
    "caption": "相手のしてくれたことに感謝を示すとき、i appreciate it は「感謝します」という意味です。"
  },
  "tv-series": {
    "src": "images/vocabulary/new/tv-series.svg",
    "alt": "テレビに映った同じ登場人物の場面が三つの回として並び、続きを示しているイラスト。",
    "caption": "同じ登場人物の物語を複数回に分けて放送する番組が TV series「テレビドラマシリーズ」です。"
  },
  "all-of-a-sudden": {
    "src": "images/vocabulary/new/all-of-a-sudden.svg",
    "alt": "光っていた電球が急に消え、そばの人が驚いているイラスト。",
    "caption": "照明が急に消えるような、突然の出来事を表すとき、all of a sudden は「突然」という意味です。"
  },
  "put-the-phone-on-charge": {
    "src": "images/vocabulary/new/put-the-phone-on-charge.svg",
    "alt": "枕元のスマホがケーブルにつながれ、電池の印が表示されているイラスト。",
    "caption": "スマホを電源につないで充電するとき、put the phone on charge は「スマホを充電する」という意味です。"
  },
  "eat-every-bite": {
    "src": "images/vocabulary/new/eat-every-bite.svg",
    "alt": "子ども二人の皿が空になり、食卓にはナイフとフォークだけがあるイラスト。",
    "caption": "出された料理を一口も残さず食べるとき、eat every bite は「残さず食べる」という意味です。"
  },
  "cough-up": {
    "src": "images/vocabulary/new/cough-up.svg",
    "alt": "財布を開いた人が渋い顔でお金を差し出しているイラスト。",
    "caption": "気が進まなくても結局お金を払うとき、cough up は「(しぶしぶ)払う」という意味です。"
  },
  "call-an-ambulance": {
    "src": "images/vocabulary/new/call-an-ambulance.svg",
    "alt": "けが人のそばで通報する人と、赤い十字の付いた救急車が描かれているイラスト。",
    "caption": "けがや急病の人のために救急車を呼ぶとき、call an ambulance は「救急車を呼ぶ」という意味です。"
  },
  "leave-the-keys": {
    "src": "images/vocabulary/new/leave-the-keys.svg",
    "alt": "玄関の机の上に鍵を置き、かばんを持って室内から出ようとする人のイラスト。",
    "caption": "鍵を持たずにある場所に残して出ることが leave the keys「鍵を置いていく」です。"
  },
  "turn-on-the-computer": {
    "src": "images/vocabulary/new/turn-on-the-computer.svg",
    "alt": "人がパソコンの電源ボタンを押し、画面が明るくなっているイラスト。",
    "caption": "パソコンを起動するとき、turn on the computer は「パソコンの電源を入れる」という意味です。"
  },
  "calm-someone-down": {
    "src": "images/vocabulary/new/calm-someone-down.svg",
    "alt": "不安そうだった人が、隣の人になだめられて落ち着いた表情になるイラスト。",
    "caption": "取り乱した相手をなだめるとき、calm someone down は「誰かを落ち着かせる」という意味です。"
  },
  "im-grateful-for": {
    "src": "images/vocabulary/new/im-grateful-for.svg",
    "alt": "傘を差しかけてくれた人に、相手が胸に手を当てているイラスト。",
    "caption": "相手の親切をありがたく感じているとき、i'm grateful for は「〜に感謝している」という意味です。"
  },
  "tv-show": {
    "src": "images/vocabulary/new/tv-show.svg",
    "alt": "テレビの画面の中で、司会者が照明を浴びてマイクを持ち、観客に話しているイラスト。",
    "caption": "司会者が進行するバラエティー番組など、テレビで放送される番組が TV show「テレビ番組」です。"
  },
  "out-of-the-blue": {
    "src": "images/vocabulary/new/out-of-the-blue.svg",
    "alt": "静かな部屋で、机の上の電話が突然鳴って人が驚いているイラスト。",
    "caption": "連絡が何の前触れもなく来たとき、out of the blue は「突然に；何の前触れもなく」という意味です。"
  },
  "turn-off-the-phone": {
    "src": "images/vocabulary/new/turn-off-the-phone.svg",
    "alt": "月が出た夜、スマホの画面が明るい状態から真っ暗に変わるイラスト。",
    "caption": "夜にスマホの電源を切るとき、turn off the phone は「スマホの電源を切る」という意味です。"
  },
  "have-seconds": {
    "src": "images/vocabulary/new/have-seconds.svg",
    "alt": "食べ終えた皿にカレーをもう一度よそう人のイラスト。",
    "caption": "食べ終わったあと、カレーなどの料理をもう一度取ることが have seconds「おかわりをする」です。"
  },
  "cut-back-on": {
    "src": "images/vocabulary/new/cut-back-on.svg",
    "alt": "外食の予定が何日分もあるカレンダーから、外食の日を減らしているイラスト。",
    "caption": "外食などの回数や量を減らすとき、cut back on は「〜を減らす」という意味です。"
  },
  "speed-up": {
    "src": "images/vocabulary/new/speed-up.svg",
    "alt": "車の進む勢いが増し、速度計の針が右へ動いているイラスト。",
    "caption": "車がスピードを上げるとき、speed up は「加速する」という意味です。"
  },
  "lose-the-keys": {
    "src": "images/vocabulary/new/lose-the-keys.svg",
    "alt": "人が上着のポケットを探り、鍵の入っていない皿を見て困っているイラスト。",
    "caption": "鍵が見当たらなくなったとき、lose the keys は「鍵をなくす」という意味です。"
  },
  "print-a-document": {
    "src": "images/vocabulary/new/print-a-document.svg",
    "alt": "プリンターから印刷された書類が二枚出てきているイラスト。",
    "caption": "パソコン上の書類を紙に印刷するとき、print a document は「書類を印刷する」という意味です。"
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
    "alt": "風呂上がりの人が襟とボタンのあるパジャマに着替えているイラスト。",
    "caption": "寝る前などにパジャマを着るとき、put on pajamas は「パジャマを着る」という意味です。"
  },
  "a-second-helping": {
    "src": "images/vocabulary/new/a-second-helping.svg",
    "alt": "食卓の人が空の皿を差し出し、もう一人が鍋から新しい一皿分をよそっているイラスト。",
    "caption": "最初の一皿を食べたあとに追加でもらう料理一皿分が a second helping「おかわり」です。"
  },
  "save-up-for": {
    "src": "images/vocabulary/new/save-up-for.svg",
    "alt": "欲しい車を思い浮かべながら、人が貯金箱に硬貨を入れている場面のイラスト。",
    "caption": "save up for は「〜のためにお金をためる」。目標の品物のために少しずつお金をためる様子を描いています。"
  },
  "drive-around-the-city": {
    "src": "images/vocabulary/new/drive-around-the-city.svg",
    "alt": "ビル街を囲む道路に沿って車が走っている場面のイラスト。",
    "caption": "drive around the city は「市内を車で回る」。市内のいくつかの場所を車で回る様子を描いています。"
  },
  "keep-a-spare-key": {
    "src": "images/vocabulary/new/keep-a-spare-key.svg",
    "alt": "玄関の棚に予備の鍵を保管し、外出する人が別の鍵を持って扉へ向かうイラスト。",
    "caption": "普段使う鍵とは別に、なくしたときに備えて鍵を取っておくことが keep a spare key「合鍵を取っておく」です。"
  },
  "make-copies": {
    "src": "images/vocabulary/new/make-copies.svg",
    "alt": "一枚の原稿を複写機に入れると、同じ内容の紙が複数枚出てくる場面のイラスト。",
    "caption": "make copies は「コピーを取る」。書類などを複製する様子を描いています。"
  },
  "be-sick-of": {
    "src": "images/vocabulary/new/be-sick-of.svg",
    "alt": "同じ料理が三皿並び、人がうんざりした顔で手を振っている場面のイラスト。",
    "caption": "be sick of は「〜に飽き飽きしている」。同じことが続いて飽き飽きする様子を描いています。"
  },
  "dont-mention-it": {
    "src": "images/vocabulary/new/dont-mention-it.svg",
    "alt": "落とした手袋を拾って渡す人が、礼を言う相手に笑顔で軽く手を振るイラスト。",
    "caption": "ちょっとした手助けにお礼を言われたとき、don't mention it は「どういたしまして、大したことないよ」という返事です。"
  },
  "video-game": {
    "src": "images/vocabulary/new/video-game.svg",
    "alt": "テレビにゲーム画面が映り、手前に操作用のコントローラーがある場面のイラスト。",
    "caption": "video game は「テレビゲーム」。画面を見ながら操作して遊ぶデジタルゲーム様子を描いています。"
  },
  "around-the-clock": {
    "src": "images/vocabulary/new/around-the-clock.svg",
    "alt": "時計の周囲を矢印が一周し、左右に昼の太陽と夜の月がある場面のイラスト。",
    "caption": "around the clock は「24時間体制で」。昼も夜も途切れず続ける様子を描いています。"
  },
  "get-into-bed": {
    "src": "images/vocabulary/new/get-into-bed.svg",
    "alt": "人が掛け布団をめくり、片足をベッドに入れている場面のイラスト。",
    "caption": "get into bed は「ベッドに入る」。ベッドの中に入る動作様子を描いています。"
  },
  "eat-in-moderation": {
    "src": "images/vocabulary/new/eat-in-moderation.svg",
    "alt": "少量を盛った皿にチェックが付き、山盛りの皿にはばつ印が付いている場面のイラスト。",
    "caption": "eat in moderation は「ほどほどに食べる」。食べすぎず適量を食べる様子を描いています。"
  },
  "live-within-your-means": {
    "src": "images/vocabulary/new/live-within-your-means.svg",
    "alt": "収入を表す硬貨の下に、住居費・買い物・請求書が予算内に並んでいる場面のイラスト。",
    "caption": "live within your means は「収入の範囲で暮らす」。入ってくるお金で生活費をまかなう様子を描いています。"
  },
  "turn-left": {
    "src": "images/vocabulary/new/turn-left.svg",
    "alt": "交差点の手前から左へ曲がる経路が矢印で示されている場面のイラスト。",
    "caption": "turn left は「左に曲がる」。進行方向に対して左側へ曲がる様子を描いています。"
  },
  "a-roof-over-your-head": {
    "src": "images/vocabulary/new/a-roof-over-your-head.svg",
    "alt": "外で雨が降る中、しっかりした屋根の下に人が立っている場面のイラスト。",
    "caption": "a roof over your head は「住む場所」。雨風をしのげる住まいがある様子を描いています。"
  },
  "use-the-printer": {
    "src": "images/vocabulary/new/use-the-printer.svg",
    "alt": "プリンターのボタンを押した手のそばで、印刷された用紙が排紙口から出てくるイラスト。",
    "caption": "紙に資料を印刷するときのように、use the printer は「プリンターを使う」です。"
  },
  "drive-someone-crazy": {
    "src": "images/vocabulary/new/drive-someone-crazy.svg",
    "alt": "何度も音を立てる人のそばで、相手がいら立って耳をふさいでいる場面のイラスト。",
    "caption": "drive someone crazy は「誰かをイライラさせる」。人をひどくいら立たせる様子を描いています。"
  },
  "no-worries": {
    "src": "images/vocabulary/new/no-worries.svg",
    "alt": "待ち合わせに遅れて息を切らす人に、ベンチで待っていた人が笑顔で手を上げるイラスト。",
    "caption": "少し待つことになっても相手を安心させたいとき、no worries は「大丈夫だよ、気にしないで」です。"
  },
  "play-a-game": {
    "src": "images/vocabulary/new/play-a-game.svg",
    "alt": "二人がテーブルを囲み、一人がさいころを振ってゲームで遊んでいる場面のイラスト。",
    "caption": "play a game は「ゲームをする」。ルールに沿って遊ぶ様子を描いています。"
  },
  "day-and-night": {
    "src": "images/vocabulary/new/day-and-night.svg",
    "alt": "同じ街並みの上に、昼の太陽と夜の月が並んでいる場面のイラスト。",
    "caption": "day and night は「昼も夜も」。昼にも夜にも続くことを表す様子を描いています。"
  },
  "go-to-bed": {
    "src": "images/vocabulary/new/go-to-bed.svg",
    "alt": "月が出た頃、人がベッドへ向かって歩いている場面のイラスト。",
    "caption": "go to bed は「寝る；就寝する」。寝る時間になってベッドへ向かう様子を描いています。"
  },
  "finish-your-plate": {
    "src": "images/vocabulary/new/finish-your-plate.svg",
    "alt": "料理が載った皿が、食事の後には空になっている場面のイラスト。",
    "caption": "finish your plate は「皿を空にする」。皿に盛った料理を残さず食べる様子を描いています。"
  },
  "make-ends-meet": {
    "src": "images/vocabulary/new/make-ends-meet.svg",
    "alt": "食卓で家計を見直す二人の間に、給料と生活費を同じ重さで受け止める天びんがあるイラスト。",
    "caption": "家賃や食費などを限られた収入の範囲でまかなうことが make ends meet「収支を合わせる」です。"
  },
  "turn-right": {
    "src": "images/vocabulary/new/turn-right.svg",
    "alt": "交差点の手前から右へ曲がる経路が矢印で示されている場面のイラスト。",
    "caption": "turn right は「右に曲がる」。進行方向に対して右側へ曲がる様子を描いています。"
  },
  "make-yourself-at-home": {
    "src": "images/vocabulary/new/make-yourself-at-home.svg",
    "alt": "家の人が手を伸ばしてソファを示し、客を迎えている場面のイラスト。",
    "caption": "make yourself at home は「くつろいでください」。客に自分の家のようにくつろいでほしいと伝える様子を描いています。"
  },
  "send-a-fax": {
    "src": "images/vocabulary/new/send-a-fax.svg",
    "alt": "左側のファックス機に入れた原稿が、離れた右側の機械から印刷されている場面のイラスト。",
    "caption": "send a fax は「ファックスを送る」。電話回線などを通じて書類を送る様子を描いています。"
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
    "alt": "マス目のある盤に駒が置かれ、横にさいころが二つある場面のイラスト。",
    "caption": "board game は「ボードゲーム」。盤の上で駒などを使って遊ぶゲーム様子を描いています。"
  },
  "year-after-year": {
    "src": "images/vocabulary/new/year-after-year.svg",
    "alt": "三冊の年間カレンダーで、同じ時期に毎回印が付いている場面のイラスト。",
    "caption": "year after year は「毎年毎年」。同じことが年を重ねて繰り返される様子を描いています。"
  },
  "go-to-sleep": {
    "src": "images/vocabulary/new/go-to-sleep.svg",
    "alt": "枕に頭を乗せた人が目を閉じ、布団の中で眠り始めている場面のイラスト。",
    "caption": "go to sleep は「眠りにつく」。眠りに移る瞬間を表す様子を描いています。"
  },
  "send-it-back": {
    "src": "images/vocabulary/new/send-it-back.svg",
    "alt": "客が注文した料理を店員の方へ戻している場面のイラスト。",
    "caption": "send it back は「料理を返品する」。出された料理を引き取ってもらう様子を描いています。"
  },
  "in-the-red": {
    "src": "images/vocabulary/new/in-the-red.svg",
    "alt": "会社の帳簿で、収入より支出の硬貨が多く並び、残高を示す欄が赤く描かれたイラスト。",
    "caption": "事業の支出が収入を上回り、赤字になっていることが in the red「赤字で」です。"
  },
  "go-straight-ahead": {
    "src": "images/vocabulary/new/go-straight-ahead.svg",
    "alt": "車道の奥へまっすぐ伸びる進行方向が矢印で示されている場面のイラスト。",
    "caption": "go straight ahead は「まっすぐ進む」。正面の方向へ直進する様子を描いています。"
  },
  "feel-at-home": {
    "src": "images/vocabulary/new/feel-at-home.svg",
    "alt": "人がソファにゆったり座り、温かい飲み物を手にしている場面のイラスト。",
    "caption": "feel at home は「くつろげる」。その場所で我が家にいるように落ち着く様子を描いています。"
  },
  "file-documents": {
    "src": "images/vocabulary/new/file-documents.svg",
    "alt": "人が書類を分類し、引き出し式の書類棚にしまっている場面のイラスト。",
    "caption": "file documents は「書類を整理する」。必要なときに取り出せるように書類を整理する様子を描いています。"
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
    "alt": "テーブルを囲む二人がカードを手にしてゲームをしている場面のイラスト。",
    "caption": "card game は「カードゲーム」。絵札などのカードを使って遊ぶゲーム様子を描いています。"
  },
  "within-a-week": {
    "src": "images/vocabulary/new/within-a-week.svg",
    "alt": "カレンダー上で七日間の期限が示され、箱に期限内の到着を示すチェックが付いている場面のイラスト。",
    "caption": "within a week は「一週間以内に」。七日が過ぎる前に終える様子を描いています。"
  },
  "fall-asleep": {
    "src": "images/vocabulary/new/fall-asleep.svg",
    "alt": "読んでいた本を横に置き、人がソファで目を閉じて寝入っている場面のイラスト。",
    "caption": "fall asleep は「眠りに落ちる；寝入る」。読書中などに眠りに落ちる様子を描いています。"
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
    "alt": "途中の交差点を曲がらず、同じ道路を通り抜ける経路が示されている場面のイラスト。",
    "caption": "go straight on は「そのまままっすぐ行く」。交差点などを通過して直進を続ける様子を描いています。"
  },
  "a-home-away-from-home": {
    "src": "images/vocabulary/new/a-home-away-from-home.svg",
    "alt": "離れた二軒の家にハートが付き、その間に旅行かばんがある場面のイラスト。",
    "caption": "a home away from home は「第二の家」。旅先などで自宅のように安心できる場所を表す様子を描いています。"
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
    "alt": "荷物を持った人に、笑顔の相手が手を伸ばして一緒に箱を支えている場面のイラスト。",
    "caption": "happy to help は「喜んで手伝います」。快く手伝う気持ちを伝える様子を描いています。"
  },
  "theme-park": {
    "src": "images/vocabulary/new/theme-park.svg",
    "alt": "観覧車やジェットコースターがあるゲートを通り、何人もの来園者が入っていくイラスト。",
    "caption": "観覧車などの乗り物やショーを楽しめる施設が theme park「テーマパーク」です。"
  },
  "after-dark": {
    "src": "images/vocabulary/new/after-dark.svg",
    "alt": "暗くなった通りで街灯がともり、その下を人が歩いている場面のイラスト。",
    "caption": "after dark は「日が暮れてから」。日没の後の時間を表す様子を描いています。"
  },
  "stay-up-late": {
    "src": "images/vocabulary/new/stay-up-late.svg",
    "alt": "月が出て時計が深夜を指しても、人が机でパソコンを使っている場面のイラスト。",
    "caption": "stay up late は「夜更かしする」。遅い時刻まで寝ずに過ごす様子を描いています。"
  },
  "missing-an-item": {
    "src": "images/vocabulary/new/missing-an-item.svg",
    "alt": "箱の仕切りに品物が並んでいるが、一か所だけ空になっている場面のイラスト。",
    "caption": "missing an item は「品が一つ足りない」。届くはずの品が一つ足りない様子を描いています。"
  },
  "break-even": {
    "src": "images/vocabulary/new/break-even.svg",
    "alt": "入ってきたお金と出ていったお金が天秤の左右で同じ重さになっている場面のイラスト。",
    "caption": "break even は「損得なしになる」。収支が等しくなり、損も利益も出ない様子を描いています。"
  },
  "take-the-first-left": {
    "src": "images/vocabulary/new/take-the-first-left.svg",
    "alt": "二つある角のうち、手前の角を左へ曲がる矢印が描かれている場面のイラスト。",
    "caption": "take the first left は「最初の角を左に曲がる」。最初に来る交差点で左折する様子を描いています。"
  },
  "home-sweet-home": {
    "src": "images/vocabulary/new/home-sweet-home.svg",
    "alt": "かばんを持った人が帰宅し、玄関の上にハートが浮かんでいる場面のイラスト。",
    "caption": "home sweet home は「我が家が一番」。自宅に戻った安心や喜びを表す様子を描いています。"
  },
  "take-the-elevator": {
    "src": "images/vocabulary/new/take-the-elevator.svg",
    "alt": "開いたエレベーターに人が乗り込み、横の階数ボタンを押そうとしているイラスト。",
    "caption": "エレベーターに乗って別の階へ移動することが take the elevator「エレベーターに乗る」です。"
  },
  "feel-nervous": {
    "src": "images/vocabulary/new/feel-nervous.svg",
    "alt": "人前で話す人が手を握り、額に汗を浮かべている場面のイラスト。",
    "caption": "feel nervous は「緊張している」。何かを前にして落ち着かず緊張する様子を描いています。"
  },
  "say-sorry-to-someone": {
    "src": "images/vocabulary/new/say-sorry-to-someone.svg",
    "alt": "壊した品を示しながら、人が相手に頭を下げている場面のイラスト。",
    "caption": "say sorry to someone は「〜に謝る」。相手に申し訳ない気持ちを伝える様子を描いています。"
  },
  "amusement-park": {
    "src": "images/vocabulary/new/amusement-park.svg",
    "alt": "観覧車のそばをジェットコースターが走っている場面のイラスト。",
    "caption": "amusement park は「遊園地」。乗り物などの遊びを楽しむ施設様子を描いています。"
  },
  "before-long": {
    "src": "images/vocabulary/new/before-long.svg",
    "alt": "雪が少し残る庭のつぼみから、すぐ先に咲く花へ短い矢印が伸びるイラスト。",
    "caption": "雪どけが始まり、春がすぐに来るように、before long は「まもなく、そのうち」です。"
  },
  "stay-awake": {
    "src": "images/vocabulary/new/stay-awake.svg",
    "alt": "深夜のベッドにいる人が、目を開けて起きている場面のイラスト。",
    "caption": "stay awake は「起きている；目を覚ましている」。眠らずに起きた状態を保つ様子を描いています。"
  },
  "too-salty": {
    "src": "images/vocabulary/new/too-salty.svg",
    "alt": "スープを味見した人が顔をしかめ、皿の近くに塩の瓶とこぼれた塩があるイラスト。",
    "caption": "料理に塩が利きすぎておいしく食べられないとき、too salty は「塩辛すぎる」です。"
  },
  "go-halves": {
    "src": "images/vocabulary/new/go-halves.svg",
    "alt": "二人が一枚の請求書を挟み、同じ枚数の硬貨を出している場面のイラスト。",
    "caption": "go halves は「半分ずつ払う」。費用を半分ずつ負担する様子を描いています。"
  },
  "take-the-second-right": {
    "src": "images/vocabulary/new/take-the-second-right.svg",
    "alt": "手前の角は通過して、二つ目の角を右に曲がる矢印が描かれている場面のイラスト。",
    "caption": "take the second right は「2番目の角を右に曲がる」。二番目に来る交差点で右折する様子を描いています。"
  },
  "theres-no-place-like-home": {
    "src": "images/vocabulary/new/theres-no-place-like-home.svg",
    "alt": "人がにぎやかな街を離れて、ハートが付いた自宅へ戻っている場面のイラスト。",
    "caption": "there's no place like home は「我が家に勝る場所はない」。どこよりも自宅が落ち着くという気持ちを伝える様子を描いています。"
  },
  "use-the-stairs": {
    "src": "images/vocabulary/new/use-the-stairs.svg",
    "alt": "建物の階段を、人が手すりに沿って自分の足で上っていくイラスト。",
    "caption": "エレベーターに乗らず自分の足で階を移動することが use the stairs「階段を使う」です。"
  },
  "be-anxious-about": {
    "src": "images/vocabulary/new/be-anxious-about.svg",
    "alt": "人が不安そうな顔で、雨の中で帰りを待つ相手を思い浮かべている場面のイラスト。",
    "caption": "be anxious about は「〜を心配している」。何かがうまくいくか不安に思う様子を描いています。"
  },
  "apologize-for-being-late": {
    "src": "images/vocabulary/new/apologize-for-being-late.svg",
    "alt": "駆けつけた人が、時計を示す待ち合わせ相手に申し訳なさそうに頭を下げている場面のイラスト。",
    "caption": "apologize for being late は「遅れてすみません」。約束の時刻に遅れたことを謝る様子を描いています。"
  },
  "night-out": {
    "src": "images/vocabulary/new/night-out.svg",
    "alt": "月が出た夜、友人同士で明かりのついた店に向かっている場面のイラスト。",
    "caption": "night out は「夜の外出」。夜に外に出かけて楽しむ様子を描いています。"
  },
  "in-the-old-days": {
    "src": "images/vocabulary/new/in-the-old-days.svg",
    "alt": "セピア色の昔の街並みに長い道が伸び、人々が荷物を持って歩いているイラスト。",
    "caption": "人々がどこへ行くにも歩いた時代のように、ずっと以前のことを話すときに in the old days「昔は」を使います。"
  },
  "go-to-sleep-early": {
    "src": "images/vocabulary/new/go-to-sleep-early.svg",
    "alt": "窓の外に夕方の日が残るうちに、人がベッドに入って目を閉じている場面のイラスト。",
    "caption": "go to sleep early は「早く寝る」。普段より早い時刻に眠る様子を描いています。"
  },
  "cold-food": {
    "src": "images/vocabulary/new/cold-food.svg",
    "alt": "料理の載った皿の横に、冷たさを表す雪の結晶が描かれている場面のイラスト。",
    "caption": "cold food は「冷めた料理」。冷たくなった料理を表す様子を描いています。"
  },
  "pick-up-the-bill": {
    "src": "images/vocabulary/new/pick-up-the-bill.svg",
    "alt": "食事を終えた家族のテーブルで、父親が店員にカードを渡して会計を引き受けるイラスト。",
    "caption": "一緒に食事をした人たちの分までまとめて払うことが pick up the bill「勘定を持つ」です。"
  },
  "on-your-left": {
    "src": "images/vocabulary/new/on-your-left.svg",
    "alt": "道を歩く人から左手に見える博物館のイラスト。",
    "caption": "on your left は「左手に」という意味です。道を歩く人から左手に見える博物館を描きました。"
  },
  "set-up-home": {
    "src": "images/vocabulary/new/set-up-home.svg",
    "alt": "新居の前で二人が引っ越しの箱を運び込む場面のイラスト。",
    "caption": "set up home は「所帯を持つ」という意味です。新居の前で二人が引っ越しの箱を運び込む場面を描きました。"
  },
  "clean-the-office": {
    "src": "images/vocabulary/new/clean-the-office.svg",
    "alt": "事務机の脇をほうきで掃く人のイラスト。",
    "caption": "clean the office は「オフィスを掃除する」という意味です。事務机の脇をほうきで掃く人を描きました。"
  },
  "be-worried-about": {
    "src": "images/vocabulary/new/be-worried-about.svg",
    "alt": "心配そうな親の吹き出しに子どもが浮かぶ場面のイラスト。",
    "caption": "be worried about は「〜を心配している」という意味です。心配そうな親の吹き出しに子どもが浮かぶ場面を描きました。"
  },
  "i-owe-you-an-apology": {
    "src": "images/vocabulary/new/i-owe-you-an-apology.svg",
    "alt": "割ってしまったカップを前に、片方の人がもう一人に向かって頭を下げるイラスト。",
    "caption": "自分がしてしまったことについて相手に謝る必要があるとき、i owe you an apology は「謝らなければならない」です。"
  },
  "stay-in": {
    "src": "images/vocabulary/new/stay-in.svg",
    "alt": "夜に外出せず窓辺のソファで本を読む人のイラスト。",
    "caption": "stay in は「家にいる、外出しない」という意味です。夜に外出せず窓辺のソファで本を読む人を描きました。"
  },
  "for-hours": {
    "src": "images/vocabulary/new/for-hours.svg",
    "alt": "二人が話し続ける間に時計の針が何時間も進む場面のイラスト。",
    "caption": "for hours は「何時間も」という意味です。二人が話し続ける間に時計の針が何時間も進む場面を描きました。"
  },
  "read-before-bed": {
    "src": "images/vocabulary/new/read-before-bed.svg",
    "alt": "夜にベッドのそばで本を開いて読む人のイラスト。",
    "caption": "read before bed は「寝る前に読書する」という意味です。夜にベッドのそばで本を開いて読む人を描きました。"
  },
  "undercooked-chicken": {
    "src": "images/vocabulary/new/undercooked-chicken.svg",
    "alt": "切り口の中心が生焼けで赤い鶏肉のイラスト。",
    "caption": "undercooked chicken は「火の通りが不十分な鶏肉」という意味です。切り口の中心が生焼けで赤い鶏肉を描きました。"
  },
  "foot-the-bill": {
    "src": "images/vocabulary/new/foot-the-bill.svg",
    "alt": "食後に一人がテーブル全員分の伝票に代金を添える場面のイラスト。",
    "caption": "foot the bill は「勘定を払う」という意味です。食後に一人がテーブル全員分の伝票に代金を添える場面を描きました。"
  },
  "on-your-right": {
    "src": "images/vocabulary/new/on-your-right.svg",
    "alt": "道を歩く人から右手に見える駅のイラスト。",
    "caption": "on your right は「右手に」という意味です。道を歩く人から右手に見える駅を描きました。"
  },
  "keep-house": {
    "src": "images/vocabulary/new/keep-house.svg",
    "alt": "洗濯と掃除と食事の支度を切り盛りする人のイラスト。",
    "caption": "keep house は「家事を切り盛りする」という意味です。洗濯と掃除と食事の支度を切り盛りする人を描きました。"
  },
  "buy-office-supplies": {
    "src": "images/vocabulary/new/buy-office-supplies.svg",
    "alt": "レジでノートや鉛筆といった事務用品を買う人のイラスト。",
    "caption": "buy office supplies は「事務用品を買う」という意味です。レジでノートや鉛筆といった事務用品を買う人を描きました。"
  },
  "feel-scared": {
    "src": "images/vocabulary/new/feel-scared.svg",
    "alt": "暗い部屋で影を見て怖がる人のイラスト。",
    "caption": "feel scared は「怖いと感じる」という意味です。暗い部屋で影を見て怖がる人を描きました。"
  },
  "my-apologies": {
    "src": "images/vocabulary/new/my-apologies.svg",
    "alt": "迷惑をかけた相手に向かって丁寧にお辞儀する人のイラスト。",
    "caption": "my apologies は「申し訳ありません」という意味です。迷惑をかけた相手に向かって丁寧にお辞儀する人を描きました。"
  },
  "free-time": {
    "src": "images/vocabulary/new/free-time.svg",
    "alt": "予定を終えた人が空いた時間に好きな本を読む場面のイラスト。",
    "caption": "free time は「自由時間」という意味です。予定を終えた人が空いた時間に好きな本を読む場面を描きました。"
  },
  "every-morning": {
    "src": "images/vocabulary/new/every-morning.svg",
    "alt": "日が昇った三つの朝に一人が繰り返しジョギングする場面のイラスト。",
    "caption": "every morning は「毎朝」という意味です。日が昇った三つの朝に一人が繰り返しジョギングする場面を描きました。"
  },
  "read-a-book": {
    "src": "images/vocabulary/new/read-a-book.svg",
    "alt": "ベッドにもたれた人が、読書灯の下で開いた本のページを目で追っているイラスト。",
    "caption": "開いた本の文章を目で追うことが read a book「本を読む」です。"
  },
  "ask-for-a-replacement": {
    "src": "images/vocabulary/new/ask-for-a-replacement.svg",
    "alt": "出された料理について客が別の一皿への交換を頼む場面のイラスト。",
    "caption": "ask for a replacement は「交換を頼む」という意味です。出された料理について客が別の一皿への交換を頼む場面を描きました。"
  },
  "go-dutch": {
    "src": "images/vocabulary/new/go-dutch.svg",
    "alt": "二人が同じ額を出して一枚の伝票を割り勘にする場面のイラスト。",
    "caption": "go Dutch は「割り勘にする」という意味です。二人が同じ額を出して一枚の伝票を割り勘にする場面を描きました。"
  },
  "at-the-end-of-the-street": {
    "src": "images/vocabulary/new/at-the-end-of-the-street.svg",
    "alt": "まっすぐな通りの突き当たりにある店のイラスト。",
    "caption": "at the end of the street は「通りの突き当たりに」という意味です。まっすぐな通りの突き当たりにある店を描きました。"
  },
  "run-the-household": {
    "src": "images/vocabulary/new/run-the-household.svg",
    "alt": "家の支出を家計簿で管理する人のイラスト。",
    "caption": "run the household は「家計を切り盛りする」という意味です。家の支出を家計簿で管理する人を描きました。"
  },
  "order-new-chairs": {
    "src": "images/vocabulary/new/order-new-chairs.svg",
    "alt": "注文を示す用紙の横に新しい椅子が並ぶ場面のイラスト。",
    "caption": "order new chairs は「新しい椅子を注文する」という意味です。注文を示す用紙の横に新しい椅子が並ぶ場面を描きました。"
  },
  "be-afraid-of": {
    "src": "images/vocabulary/new/be-afraid-of.svg",
    "alt": "散歩中の犬が近づくと、反対側の人がおびえた表情で一歩後ずさりするイラスト。",
    "caption": "犬が近づくと怖くて身を引くように、be afraid of は「〜を恐れている、〜が怖い」です。"
  },
  "im-so-sorry-about": {
    "src": "images/vocabulary/new/im-so-sorry-about.svg",
    "alt": "出してしまった騒音を隣の人に深く頭を下げて謝る場面のイラスト。",
    "caption": "i'm so sorry about は「〜について本当にごめんなさい」という意味です。出してしまった騒音を隣の人に深く頭を下げて謝る場面を描きました。"
  },
  "spare-time": {
    "src": "images/vocabulary/new/spare-time.svg",
    "alt": "二つの予定の間にできた空き時間に絵を描く人のイラスト。",
    "caption": "spare time は「余暇、空き時間」という意味です。二つの予定の間にできた空き時間に絵を描く人を描きました。"
  },
  "every-week": {
    "src": "images/vocabulary/new/every-week.svg",
    "alt": "週ごとのカレンダーの同じ曜日に会議の印が付く場面のイラスト。",
    "caption": "every week は「毎週」という意味です。週ごとのカレンダーの同じ曜日に会議の印が付く場面を描きました。"
  },
  "watch-television": {
    "src": "images/vocabulary/new/watch-television.svg",
    "alt": "居間のソファに二人が並んで座り、テレビの天気予報を見ているイラスト。",
    "caption": "夕食のあとなどにテレビをつけて番組を見ることを watch television「テレビを見る」と言います。"
  },
  "call-the-manager": {
    "src": "images/vocabulary/new/call-the-manager.svg",
    "alt": "客が売り場の店員に店長を呼んでもらう場面のイラスト。",
    "caption": "call the manager は「店長を呼ぶ」という意味です。客が売り場の店員に店長を呼んでもらう場面を描きました。"
  },
  "cost-of-living": {
    "src": "images/vocabulary/new/cost-of-living.svg",
    "alt": "住居や食費や光熱費を支払うための硬貨が積まれた場面のイラスト。",
    "caption": "cost of living は「生活費」という意味です。住居や食費や光熱費を支払うための硬貨が積まれた場面を描きました。"
  },
  "around-the-corner": {
    "src": "images/vocabulary/new/around-the-corner.svg",
    "alt": "道の角を曲がった先にカフェが見える場面のイラスト。",
    "caption": "around the corner は「角を曲がったところに」という意味です。道の角を曲がった先にカフェが見える場面を描きました。"
  },
  "do-your-bit": {
    "src": "images/vocabulary/new/do-your-bit.svg",
    "alt": "公園の清掃で、一人が落ち葉を掃き、別の人がごみ袋を持ち、子どもが落ち葉を集めるイラスト。",
    "caption": "みんなで取り組む仕事の中で、自分にできる分を受け持つことが do your bit「自分の役割を果たす」です。"
  },
  "set-up-a-desk": {
    "src": "images/vocabulary/new/set-up-a-desk.svg",
    "alt": "机の天板と脚を組み合わせて設置する人のイラスト。",
    "caption": "set up a desk は「机を設置する」という意味です。机の天板と脚を組み合わせて設置する人を描きました。"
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
    "alt": "仕事を終えた人が公園で釣りを楽しむ場面のイラスト。",
    "caption": "leisure time は「余暇時間」という意味です。仕事を終えた人が公園で釣りを楽しむ場面を描きました。"
  },
  "every-month": {
    "src": "images/vocabulary/new/every-month.svg",
    "alt": "月が替わるたびに家賃を支払う場面のイラスト。",
    "caption": "every month は「毎月」という意味です。月が替わるたびに家賃を支払う場面を描きました。"
  },
  "watch-a-movie": {
    "src": "images/vocabulary/new/watch-a-movie.svg",
    "alt": "暗い映画館で二人が並び、大きなスクリーンに映る冒険映画を観ているイラスト。",
    "caption": "映画館などで映画の映像と物語を楽しむことが watch a movie「映画を見る」です。"
  },
  "a-long-wait": {
    "src": "images/vocabulary/new/a-long-wait.svg",
    "alt": "デザートが届かず、何度も時計を見る客のイラスト。",
    "caption": "a long wait は「長い待ち時間」という意味です。デザートが届かず、何度も時計を見る客を描きました。"
  },
  "pocket-money": {
    "src": "images/vocabulary/new/pocket-money.svg",
    "alt": "草刈りを終えた子どもがお小遣いを受け取る場面のイラスト。",
    "caption": "pocket money は「お小遣い」という意味です。草刈りを終えた子どもがお小遣いを受け取る場面を描きました。"
  },
  "next-to-the-station": {
    "src": "images/vocabulary/new/next-to-the-station.svg",
    "alt": "線路とホームのある駅舎にすぐ接して、旅行かばんの目印を付けたホテルが建つイラスト。",
    "caption": "ホテルが駅舎のすぐ横にあるように、next to the station は「駅の隣に」です。"
  },
  "many-hands-make-light-work": {
    "src": "images/vocabulary/new/many-hands-make-light-work.svg",
    "alt": "三人が力を合わせて重そうな家具を持ち上げる場面のイラスト。",
    "caption": "many hands make light work は「人手があれば仕事が楽」という意味です。三人が力を合わせて重そうな家具を持ち上げる場面を描きました。"
  },
  "move-to-a-new-office": {
    "src": "images/vocabulary/new/move-to-a-new-office.svg",
    "alt": "荷箱を抱え、古いビルから新しいオフィスへ移る人のイラスト。",
    "caption": "move to a new office は「新しいオフィスに移る」という意味です。荷箱を抱え、古いビルから新しいオフィスへ移る人を描きました。"
  },
  "have-butterflies-in-your-stomach": {
    "src": "images/vocabulary/new/have-butterflies-in-your-stomach.svg",
    "alt": "発表を前に緊張した人のお腹に蝶が舞う場面のイラスト。",
    "caption": "have butterflies in your stomach は「緊張で胸がどきどきする」という意味です。発表を前に緊張した人のお腹に蝶が舞う場面を描きました。"
  },
  "i-didnt-mean-to": {
    "src": "images/vocabulary/new/i-didnt-mean-to.svg",
    "alt": "棚の本を取ろうとした人のひじが隣の箱に当たり、落ちかけた箱に二人が驚くイラスト。",
    "caption": "意図せず相手を困らせたり傷つけたりしたとき、i didn't mean to は「そうするつもりじゃなかった」と伝える言い方です。"
  },
  "favourite-pastime": {
    "src": "images/vocabulary/new/favourite-pastime.svg",
    "alt": "本棚のそばで楽しそうに読書する人とハートのイラスト。",
    "caption": "favourite pastime は「好きな娯楽」という意味です。本棚のそばで楽しそうに読書する人とハートを描きました。"
  },
  "every-year": {
    "src": "images/vocabulary/new/every-year.svg",
    "alt": "年ごとに同じ祭りが開かれる場面のイラスト。",
    "caption": "every year は「毎年」という意味です。年ごとに同じ祭りが開かれる場面を描きました。"
  },
  "scroll-through-ones-phone": {
    "src": "images/vocabulary/new/scroll-through-ones-phone.svg",
    "alt": "ベッドでスマホ画面を何度も上にスクロールする人のイラスト。",
    "caption": "scroll through one's phone は「スマホをだらだら見る」という意味です。ベッドでスマホ画面を何度も上にスクロールする人を描きました。"
  },
  "complain-about-the-service": {
    "src": "images/vocabulary/new/complain-about-the-service.svg",
    "alt": "長く待たされたレストランの客が時計を指し、店員に不満を伝えるイラスト。",
    "caption": "待ち時間や店員の対応など、受けたサービスへの不満を伝えることが complain about the service「サービスについて苦情を言う」です。"
  },
  "spare-cash": {
    "src": "images/vocabulary/new/spare-cash.svg",
    "alt": "必要な支出の取り分とは別に、小さく残った硬貨がある場面のイラスト。",
    "caption": "spare cash は「余ったお金」という意味です。必要な支出の取り分とは別に、小さく残った硬貨がある場面を描きました。"
  },
  "opposite-the-post-office": {
    "src": "images/vocabulary/new/opposite-the-post-office.svg",
    "alt": "道路を挟んで郵便局の正面に銀行がある場面のイラスト。",
    "caption": "opposite the post office は「郵便局の向かいに」という意味です。道路を挟んで郵便局の正面に銀行がある場面を描きました。"
  },
  "a-stitch-in-time-saves-nine": {
    "src": "images/vocabulary/new/a-stitch-in-time-saves-nine.svg",
    "alt": "服の小さなほつれを早めに縫い、大きく裂けるのを防ぐ場面のイラスト。",
    "caption": "a stitch in time saves nine は「早めの対処が大事」という意味です。服の小さなほつれを早めに縫い、大きく裂けるのを防ぐ場面を描きました。"
  },
  "share-a-desk": {
    "src": "images/vocabulary/new/share-a-desk.svg",
    "alt": "二人の社員が同じ長机の左右に座り、中央の書類やペン立てを一緒に使うイラスト。",
    "caption": "一台の机を二人以上で使うことが share a desk「机を共有する」です。"
  },
  "shake-with-fear": {
    "src": "images/vocabulary/new/shake-with-fear.svg",
    "alt": "不気味な影を前にして肩や手を震わせる人のイラスト。",
    "caption": "shake with fear は「恐怖で震える」という意味です。不気味な影を前にして肩や手を震わせる人を描きました。"
  },
  "forgive-me-for": {
    "src": "images/vocabulary/new/forgive-me-for.svg",
    "alt": "忘れた約束を示しながら、相手に許しを求める人のイラスト。",
    "caption": "forgive me for は「〜を許してください」という意味です。忘れた約束を示しながら、相手に許しを求める人を描きました。"
  },
  "pass-the-time": {
    "src": "images/vocabulary/new/pass-the-time.svg",
    "alt": "待ち時間に二人でトランプをして過ごす場面のイラスト。",
    "caption": "pass the time は「時間を過ごす」という意味です。待ち時間に二人でトランプをして過ごす場面を描きました。"
  },
  "once-a-week": {
    "src": "images/vocabulary/new/once-a-week.svg",
    "alt": "一週間の一日だけにテニスの予定が付いている場面のイラスト。",
    "caption": "once a week は「週に一度」という意味です。一週間の一日だけにテニスの予定が付いている場面を描きました。"
  },
  "check-ones-messages": {
    "src": "images/vocabulary/new/check-ones-messages.svg",
    "alt": "寝る前にスマホで届いたメッセージを確認する人のイラスト。",
    "caption": "check one's messages は「メッセージを確認する」という意味です。寝る前にスマホで届いたメッセージを確認する人を描きました。"
  },
  "the-bill-please": {
    "src": "images/vocabulary/new/the-bill-please.svg",
    "alt": "レストランの客が店員に伝票を頼む場面のイラスト。",
    "caption": "the bill, please は「お会計をお願いします」という意味です。レストランの客が店員に伝票を頼む場面を描きました。"
  },
  "hard-earned-money": {
    "src": "images/vocabulary/new/hard-earned-money.svg",
    "alt": "重い荷物を運ぶ仕事を終えた人が報酬を受け取る場面のイラスト。",
    "caption": "hard-earned money は「苦労して稼いだお金」という意味です。重い荷物を運ぶ仕事を終えた人が報酬を受け取る場面を描きました。"
  },
  "across-from-the-park": {
    "src": "images/vocabulary/new/across-from-the-park.svg",
    "alt": "道路を挟み、遊歩道のある公園と一軒家が向かい合っているイラスト。",
    "caption": "公園側から道路を渡った正面に家がある場面で、across from the park は「公園の向かいに」を表します。"
  },
  "clean-up-your-act": {
    "src": "images/vocabulary/new/clean-up-your-act.svg",
    "alt": "ごみを散らかしていた人が態度を改め、自分で片付ける場面のイラスト。",
    "caption": "clean up your act は「態度を改める」という意味です。ごみを散らかしていた人が態度を改め、自分で片付ける場面を描きました。"
  },
  "sit-next-to-someone": {
    "src": "images/vocabulary/new/sit-next-to-someone.svg",
    "alt": "並んだ会議室の椅子に、二人が席を一つも空けず横に座っているイラスト。",
    "caption": "会議で上司のすぐ横の席を選ぶように、sit next to someone は「誰かの隣に座る」です。"
  },
  "get-goosebumps": {
    "src": "images/vocabulary/new/get-goosebumps.svg",
    "alt": "怖い映画を見た人の腕に鳥肌が立つ場面のイラスト。",
    "caption": "get goosebumps は「鳥肌が立つ」という意味です。怖い映画を見た人の腕に鳥肌が立つ場面を描きました。"
  },
  "no-hard-feelings": {
    "src": "images/vocabulary/new/no-hard-feelings.svg",
    "alt": "試合後、違う色のユニフォームを着た二人が笑顔で拳を合わせているイラスト。",
    "caption": "試合の結果を引きずらず仲直りするときの no hard feelings は「恨みっこなしで」です。"
  },
  "have-a-ball": {
    "src": "images/vocabulary/new/have-a-ball.svg",
    "alt": "音楽が鳴るパーティーで、三人が腕を上げてはしゃいでいる様子のイラスト。",
    "caption": "have a ball は「とても楽しむ」。図では、集まりや遊びで思い切り楽しむ場面を描いています。"
  },
  "twice-a-week": {
    "src": "images/vocabulary/new/twice-a-week.svg",
    "alt": "カレンダーの同じ週にある二日にだけ印が付いている様子のイラスト。",
    "caption": "twice a week は「週に二度」。図では、一週間に二回行う場面を描いています。"
  },
  "say-goodnight": {
    "src": "images/vocabulary/new/say-goodnight.svg",
    "alt": "月が見える夜、部屋の入口にいる子どもが両親に手を振って声をかけているイラスト。",
    "caption": "寝る前に両親へ声をかけるように、say goodnight は「おやすみを言う」です。"
  },
  "pay-the-bill": {
    "src": "images/vocabulary/new/pay-the-bill.svg",
    "alt": "食事を終えた客が、伝票を持つ店員に現金を差し出している様子のイラスト。",
    "caption": "pay the bill は「勘定を払う」。図では、飲食店などで勘定を支払う場面を描いています。"
  },
  "easy-money": {
    "src": "images/vocabulary/new/easy-money.svg",
    "alt": "人が袋を広げると、上から硬貨が次々と落ちてくる様子のイラスト。",
    "caption": "easy money は「楽に稼げるお金」。図では、大きな苦労をせずに得られるお金場面を描いています。"
  },
  "in-front-of-the-hotel": {
    "src": "images/vocabulary/new/in-front-of-the-hotel.svg",
    "alt": "正面玄関とひさしのあるホテルのすぐ前に、黄色いタクシーが止まっているイラスト。",
    "caption": "ホテルの玄関の目の前で車が待っている場面で、in front of the hotel は「ホテルの前に」を表します。"
  },
  "spick-and-span": {
    "src": "images/vocabulary/new/spick-and-span.svg",
    "alt": "隅々まで片づいた台所で、流し台や調理台、食器が光っているイラスト。",
    "caption": "台所が磨き上げられたようにピカピカのとき、spick and span は「ピカピカに清潔な」を表します。"
  },
  "keep-your-desk-tidy": {
    "src": "images/vocabulary/new/keep-your-desk-tidy.svg",
    "alt": "書類や文具が定位置にまとまり、作業できる空間が机に空いている様子のイラスト。",
    "caption": "keep your desk tidy は「机を片付けておく」。図では、机の上を整ったまま保つ場面を描いています。"
  },
  "feel-ashamed": {
    "src": "images/vocabulary/new/feel-ashamed.svg",
    "alt": "飲み物をこぼした人が、もう一人の目の前で手で顔を隠し、うつむいているイラスト。",
    "caption": "自分の失敗で顔を隠したくなるように、feel ashamed は「恥ずかしく思う」です。"
  },
  "let-bygones-be-bygones": {
    "src": "images/vocabulary/new/let-bygones-be-bygones.svg",
    "alt": "言い争いを表す札が川へ流れ、岸では二人が笑顔で手を取り合っている様子のイラスト。",
    "caption": "let bygones be bygones は「過去のことは水に流す」。図では、昔のいざこざを持ち出さず忘れる場面を描いています。"
  },
  "day-off": {
    "src": "images/vocabulary/new/day-off.svg",
    "alt": "カレンダーの休日に印が付き、人がゆっくり飲み物を楽しんでいる様子のイラスト。",
    "caption": "day off は「休みの日」。図では、仕事や学校を休む日場面を描いています。"
  },
  "three-times-a-day": {
    "src": "images/vocabulary/new/three-times-a-day.svg",
    "alt": "一日分のカレンダーの横に、朝・昼・夜を示す三つの時計が並んでいる様子のイラスト。",
    "caption": "three times a day は「一日に三度」。図では、同じ一日の間に三回行う場面を描いています。"
  },
  "kiss-goodnight": {
    "src": "images/vocabulary/new/kiss-goodnight.svg",
    "alt": "夜、ベッドに入った子どものおでこに父親が顔を近づけ、そっとキスしているイラスト。",
    "caption": "寝る前に子どものおでこにキスをするように、kiss goodnight は「おやすみのキスをする」です。"
  },
  "split-the-bill": {
    "src": "images/vocabulary/new/split-the-bill.svg",
    "alt": "食卓の一枚の伝票から左右へ線が伸び、両側に同じ枚数の硬貨が並んでいるイラスト。",
    "caption": "一枚の伝票の金額を同席者で等しく分けることを split the bill「割り勘にする」といいます。"
  },
  "charge-it-to-my-account": {
    "src": "images/vocabulary/new/charge-it-to-my-account.svg",
    "alt": "客の名札が付いた台帳に、店員が伝票の金額を書き込んでいる様子のイラスト。",
    "caption": "charge it to my account は「私の口座につける」。図では、代金や料金を自分の勘定につけてもらう場面を描いています。"
  },
  "behind-the-building": {
    "src": "images/vocabulary/new/behind-the-building.svg",
    "alt": "斜め上から見た建物の奥側に、車の止まった駐車場があるイラスト。",
    "caption": "建物を正面から見たとき奥側にある駐車場のように、behind the building は「建物の後ろに」を表します。"
  },
  "as-clean-as-a-whistle": {
    "src": "images/vocabulary/new/as-clean-as-a-whistle.svg",
    "alt": "汚れのない皿が磨かれたように光っている様子のイラスト。",
    "caption": "as clean as a whistle は「とても清潔な」。図では、汚れがなく、とてもきれいな状態場面を描いています。"
  },
  "put-it-in-a-folder": {
    "src": "images/vocabulary/new/put-it-in-a-folder.svg",
    "alt": "ばらの書類が矢印に沿ってフォルダーへ入っている様子のイラスト。",
    "caption": "put it in a folder は「フォルダーに入れる」。図では、書類をフォルダーの中にしまう場面を描いています。"
  },
  "be-embarrassed-about": {
    "src": "images/vocabulary/new/be-embarrassed-about.svg",
    "alt": "二人が話す場面で、異なる音の波形が吹き出しに描かれ、片方が顔を赤らめているイラスト。",
    "caption": "自分のなまりが気になって話すときに照れるように、be embarrassed about は「〜を恥ずかしく思う」です。"
  },
  "make-up-with-someone": {
    "src": "images/vocabulary/new/make-up-with-someone.svg",
    "alt": "言い争った二人が笑顔で握手し、上に傷のふさがったハートが浮かんでいる様子のイラスト。",
    "caption": "make up with someone は「〜と仲直りする」。図では、けんかした相手と仲直りする場面を描いています。"
  },
  "time-flies": {
    "src": "images/vocabulary/new/time-flies.svg",
    "alt": "翼の付いた時計が速い動きを表す線を残して飛んでいる様子のイラスト。",
    "caption": "time flies は「時が経つのは早い」。図では、時間があっという間に過ぎる場面を描いています。"
  },
  "once-in-a-blue-moon": {
    "src": "images/vocabulary/new/once-in-a-blue-moon.svg",
    "alt": "同じ月が何度も並ぶ中に青い月だけが一度現れ、その下に一杯の酒が置かれているイラスト。",
    "caption": "青い月がたった一度現れる絵のように、once in a blue moon は「ごくたまに」を表す慣用句です。"
  },
  "tuck-someone-in": {
    "src": "images/vocabulary/new/tuck-someone-in.svg",
    "alt": "大人がベッドで目を閉じた子どもの肩まで布団を掛けている様子のイラスト。",
    "caption": "tuck someone in は「布団をかけて寝かしつける」。図では、布団を掛けて人を寝かしつける場面を描いています。"
  },
  "leave-a-tip": {
    "src": "images/vocabulary/new/leave-a-tip.svg",
    "alt": "会計済みの伝票と食器が残るテーブルに、客が感謝の印としてお金を置いているイラスト。",
    "caption": "食事のあと給仕への感謝としてお金を置くことを leave a tip「チップを置く」といいます。"
  },
  "put-it-on-the-bill": {
    "src": "images/vocabulary/new/put-it-on-the-bill.svg",
    "alt": "カウンターで客が飲み物を指し、その代金を係の人が既存の伝票に書き足しているイラスト。",
    "caption": "その場で別会計にせず、すでにある伝票に追加するときの put it on the bill は「勘定につける」です。"
  },
  "between-the-bank-and-the-caf": {
    "src": "images/vocabulary/new/between-the-bank-and-the-caf.svg",
    "alt": "左の銀行と右のカフェに挟まれた位置に、人と目印がある様子のイラスト。",
    "caption": "between the bank and the café は「銀行とカフェの間に」。図では、銀行とカフェの中間の場所を示す場面を描いています。"
  },
  "elbow-grease": {
    "src": "images/vocabulary/new/elbow-grease.svg",
    "alt": "額に汗をかいた人が、落ちにくい汚れをスポンジで力を入れてこすっているイラスト。",
    "caption": "がんこな汚れを力を込めて落とすような手仕事に、elbow grease「汗を流す労働」を使います。"
  },
  "write-it-down": {
    "src": "images/vocabulary/new/write-it-down.svg",
    "alt": "人が机の上で聞いたことをノートに書き留めている様子のイラスト。",
    "caption": "write it down は「書き留める」。図では、忘れないように文字にして残す場面を描いています。"
  },
  "feel-guilty": {
    "src": "images/vocabulary/new/feel-guilty.svg",
    "alt": "菓子が残っているのに空皿の絵を示した人が、胸元に手を当ててうつむいているイラスト。",
    "caption": "本当のことを隠したあと、良心が痛むときの feel guilty は「罪悪感を感じる」です。"
  },
  "patch-things-up": {
    "src": "images/vocabulary/new/patch-things-up.svg",
    "alt": "二人が協力して、ひび割れたハートにばんそうこうを貼っている様子のイラスト。",
    "caption": "patch things up は「関係を修復する」。図では、傷ついた関係を修復する場面を描いています。"
  },
  "have-a-laugh": {
    "src": "images/vocabulary/new/have-a-laugh.svg",
    "alt": "向かい合った二人が口を開けて声を上げ、笑い合っている様子のイラスト。",
    "caption": "have a laugh は「笑い合う；楽しむ」。図では、親しい人と笑って楽しい時間を過ごす場面を描いています。"
  },
  "more-often-than-not": {
    "src": "images/vocabulary/new/more-often-than-not.svg",
    "alt": "八日分の記録のうち多くの日で鍵を忘れ、今日も鍵を台に残したまま玄関にいるイラスト。",
    "caption": "鍵を持つ日より忘れる日のほうが多いように、more often than not は「たいてい」を表します。"
  },
  "turn-off-the-television": {
    "src": "images/vocabulary/new/turn-off-the-television.svg",
    "alt": "リモコンの電源ボタンを押すと、映っていたテレビの画面が暗くなっている様子のイラスト。",
    "caption": "turn off the television は「テレビを消す」。図では、テレビの電源を切る場面を描いています。"
  },
  "pay-in-cash": {
    "src": "images/vocabulary/new/pay-in-cash.svg",
    "alt": "客が紙幣を渡し、レジ台におつりの硬貨が置かれている様子のイラスト。",
    "caption": "pay in cash は「現金で払う」。図では、紙幣や硬貨で代金を支払う場面を描いています。"
  },
  "run-a-tab": {
    "src": "images/vocabulary/new/run-a-tab.svg",
    "alt": "店員が客の注文を帳面に記録し、支払いを後に回している様子のイラスト。",
    "caption": "run a tab は「ツケで払う」。図では、料金をその場で払わず店のツケにする場面を描いています。"
  },
  "near-the-station": {
    "src": "images/vocabulary/new/near-the-station.svg",
    "alt": "駅と数軒分しか離れていない場所にホテルがあり、短い道筋が示されているイラスト。",
    "caption": "駅からすぐに行けるホテルの場所を言うように、near the station は「駅の近くに」です。"
  },
  "a-lick-of-paint": {
    "src": "images/vocabulary/new/a-lick-of-paint.svg",
    "alt": "ローラーが壁の上をすっと動き、薄く一度だけ塗料が付いている様子のイラスト。",
    "caption": "a lick of paint は「さっと塗ること」。図では、表面を手早くひと塗りする場面を描いています。"
  },
  "note-it-down": {
    "src": "images/vocabulary/new/note-it-down.svg",
    "alt": "話の中で聞いた時刻を、人が小さな紙にメモしている様子のイラスト。",
    "caption": "note it down は「メモする」。図では、必要な情報を短く書き残す場面を描いています。"
  },
  "feel-jealous": {
    "src": "images/vocabulary/new/feel-jealous.svg",
    "alt": "弟が賞を受け取って喜ぶそばで、兄が腕を組み、賞をうらやましそうに見ているイラスト。",
    "caption": "相手だけが褒められてうらやましく感じるとき、feel jealous は「嫉妬している」です。"
  },
  "clear-the-air": {
    "src": "images/vocabulary/new/clear-the-air.svg",
    "alt": "向かい合った二人が話し合って手を取り、上に描かれたもやが晴れているイラスト。",
    "caption": "誤解や気まずさを話し合って解消することを clear the air「わだかまりを解く」といいます。"
  },
  "tell-a-joke": {
    "src": "images/vocabulary/new/tell-a-joke.svg",
    "alt": "長靴を履いたアヒルの話をする人と、それを聞いて口を開けて笑う人を描いたイラスト。",
    "caption": "聞き手を笑わせる面白い話をすることが tell a joke「冗談を言う」です。"
  },
  "as-usual": {
    "src": "images/vocabulary/new/as-usual.svg",
    "alt": "遅れて玄関に姿を見せた人の横に、約束より遅い到着が何度も並ぶ記録があるイラスト。",
    "caption": "今回も前と同じように遅れて来たときなど、as usual は「いつものように」です。"
  },
  "turn-off-all-the-lights": {
    "src": "images/vocabulary/new/turn-off-all-the-lights.svg",
    "alt": "三つの照明がすべて消え、人の指が壁のスイッチを押している様子のイラスト。",
    "caption": "turn off all the lights は「すべての電気を消す」。図では、部屋などにある明かりを全部消す場面を描いています。"
  },
  "pay-by-card": {
    "src": "images/vocabulary/new/pay-by-card.svg",
    "alt": "買い物客がカードを決済端末に近づけている様子のイラスト。",
    "caption": "pay by card は「カードで払う」。図では、現金の代わりにカードで会計する場面を描いています。"
  },
  "settle-the-bill": {
    "src": "images/vocabulary/new/settle-the-bill.svg",
    "alt": "食事の伝票を横に、客がカードを端末へかざし、支払いの完了が示されているイラスト。",
    "caption": "食事のあと残っている代金を支払い終えることを settle the bill「勘定を済ませる」といいます。"
  },
  "far-from-here": {
    "src": "images/vocabulary/new/far-from-here.svg",
    "alt": "手前の家から空港まで、川を越えて地図を大きく回り込む長い道筋が描かれているイラスト。",
    "caption": "現在地から空港まで長く移動する必要があるように、far from here は「ここから遠い」です。"
  },
  "put-your-house-in-order": {
    "src": "images/vocabulary/new/put-your-house-in-order.svg",
    "alt": "家の中で物を箱や棚に整理し、チェック印が付いている様子のイラスト。",
    "caption": "put your house in order は「身の回りを整える」。図では、生活や身の回りの乱れを整える場面を描いています。"
  },
  "look-for-a-file": {
    "src": "images/vocabulary/new/look-for-a-file.svg",
    "alt": "並んだフォルダーの上を虫眼鏡が移動し、中のファイルを探している様子のイラスト。",
    "caption": "look for a file は「ファイルを探す」。図では、必要なファイルの所在を確かめようと探す場面を描いています。"
  },
  "be-disappointed-with": {
    "src": "images/vocabulary/new/be-disappointed-with.svg",
    "alt": "きれいな品を期待した人が、箱から出てきた壊れた品を見てがっかりしている様子のイラスト。",
    "caption": "be disappointed with は「〜に失望している」。図では、期待していたものに失望する場面を描いています。"
  },
  "accept-my-apologies": {
    "src": "images/vocabulary/new/accept-my-apologies.svg",
    "alt": "申し訳なさそうな人がお詫びを伝え、相手のそばに受け入れを示す印が付いている様子のイラスト。",
    "caption": "accept my apologies は「お詫びを受け入れてください」。図では、伝えたお詫びを受け入れてほしいと頼む場面を描いています。"
  },
  "make-a-joke": {
    "src": "images/vocabulary/new/make-a-joke.svg",
    "alt": "ふざけた帽子を思い浮かべて話す人に、聞き手が手のひらを向けて冗談を止めているイラスト。",
    "caption": "何かをからかったり、冗談にしたりするときの make a joke は「冗談を言う」です。"
  },
  "most-of-the-time": {
    "src": "images/vocabulary/new/most-of-the-time.svg",
    "alt": "時計の周囲の大部分が色付き、一部だけ色が分かれている様子のイラスト。",
    "caption": "most of the time は「たいていは」。図では、多くの場合や大部分の時間を表す場面を描いています。"
  },
  "pull-the-curtains": {
    "src": "images/vocabulary/new/pull-the-curtains.svg",
    "alt": "夜の窓辺で、人がカーテンの端をつかみ、中央に向けて引いているイラスト。",
    "caption": "カーテンを手で引いて窓を覆うように、ここでの pull the curtains は「カーテンを閉める」です。"
  },
  "separate-checks": {
    "src": "images/vocabulary/new/separate-checks.svg",
    "alt": "一緒に食事をした二人の前に、それぞれ別の会計伝票が置かれている様子のイラスト。",
    "caption": "separate checks は「別々の会計」。図では、一人ずつ別に会計する場面を描いています。"
  },
  "outstanding-balance": {
    "src": "images/vocabulary/new/outstanding-balance.svg",
    "alt": "一部は支払い済みの請求書で、まだ支払っていない分だけが赤い行で強調されているイラスト。",
    "caption": "請求額から支払い済み分を差し引いた残りが outstanding balance「未払い残高」です。"
  },
  "a-few-minutes-walk": {
    "src": "images/vocabulary/new/a-few-minutes-walk.svg",
    "alt": "歩く人と近くの建物を短い道が結び、その上に時計がある様子のイラスト。",
    "caption": "a few minutes' walk は「徒歩数分」。図では、歩いてわずか数分で着く距離場面を描いています。"
  },
  "spring-cleaning": {
    "src": "images/vocabulary/new/spring-cleaning.svg",
    "alt": "花が咲く季節に、窓を開けて掃除道具を使い家の中を大掃除している様子のイラスト。",
    "caption": "spring cleaning は「大掃除」。図では、家の中をまとめて念入りに掃除する場面を描いています。"
  },
  "lose-a-file": {
    "src": "images/vocabulary/new/lose-a-file.svg",
    "alt": "パソコンのフォルダーから書類が見つからず、あるはずのファイルにばつ印が付いている様子のイラスト。",
    "caption": "lose a file は「ファイルをなくす」。図では、持っていたファイルをなくして見つけられなくなる場面を描いています。"
  },
  "feel-hopeless": {
    "src": "images/vocabulary/new/feel-hopeless.svg",
    "alt": "計画を示す線が途中で行き止まりになり、人が床に座り込んで頭を抱えているイラスト。",
    "caption": "先に進む方法がもうないと感じてしまうように、feel hopeless は「絶望している」です。"
  },
  "it-wont-happen-again": {
    "src": "images/vocabulary/new/it-wont-happen-again.svg",
    "alt": "泥の付いた靴で上がった人が胸に手を当て、次は玄関で靴を脱ぐと約束しているイラスト。",
    "caption": "起きてしまったことを繰り返さないと約束するときの it won't happen again は「二度としません」です。"
  },
  "listen-to-a-story": {
    "src": "images/vocabulary/new/listen-to-a-story.svg",
    "alt": "本を開いて物語を語る人のほうを向き、二人の子どもがじっと耳を傾けているイラスト。",
    "caption": "読み聞かせで語り手に耳を傾けることを listen to a story「話を聞く」といいます。"
  },
  "all-the-time": {
    "src": "images/vocabulary/new/all-the-time.svg",
    "alt": "昼と夜の間で、時計を囲む矢印が途切れず一周している様子のイラスト。",
    "caption": "all the time は「いつも」。図では、いつの時点でも、または絶えず続く場面を描いています。"
  },
  "close-the-curtains": {
    "src": "images/vocabulary/new/close-the-curtains.svg",
    "alt": "夜の窓の左右のカーテンを、両手で中央まで寄せて窓を覆っているイラスト。",
    "caption": "開いていたカーテンを中央で合わせ、窓を覆うことが close the curtains「カーテンを閉める」です。"
  },
  "a-service-charge": {
    "src": "images/vocabulary/new/a-service-charge.svg",
    "alt": "配膳を表す銀色のふた付き皿のそばで、請求書に追加された手数料の行が囲まれているイラスト。",
    "caption": "食事などの料金に給仕の対価として加わる a service charge は「サービス料」です。"
  },
  "minimum-payment": {
    "src": "images/vocabulary/new/minimum-payment.svg",
    "alt": "請求書の最低額の行に印が付き、必要な分だけの硬貨が取り分けられている様子のイラスト。",
    "caption": "minimum payment は「最低支払額」。図では、少なくとも支払わなければならない金額場面を描いています。"
  },
  "within-walking-distance": {
    "src": "images/vocabulary/new/within-walking-distance.svg",
    "alt": "家を出た人の周りの近い範囲に店と駅があり、短い歩行ルートでつながっているイラスト。",
    "caption": "家から店や駅まで歩いて行けるように、within walking distance は「徒歩圏内で」を表します。"
  },
  "do-a-deep-clean": {
    "src": "images/vocabulary/new/do-a-deep-clean.svg",
    "alt": "人が家具のすき間まで掃除し、手を入れた奥の方もきれいになっている様子のイラスト。",
    "caption": "do a deep clean は「念入りに掃除する」。図では、表面だけでなく隅々まで掃除する場面を描いています。"
  },
  "back-up-your-data": {
    "src": "images/vocabulary/new/back-up-your-data.svg",
    "alt": "パソコンのフォルダーから外付けの記憶装置へ、データをコピーしている様子のイラスト。",
    "caption": "back up your data は「データをバックアップする」。図では、元のデータが失われても戻せるように複製を作る場面を描いています。"
  },
  "give-up-hope": {
    "src": "images/vocabulary/new/give-up-hope.svg",
    "alt": "落ち込んだ人が、希望を表していた消えかけの明かりを見て手を下ろしている様子のイラスト。",
    "caption": "give up hope は「希望を捨てる」。図では、もううまくいかないと思い、望みを手放す場面を描いています。"
  },
  "i-feel-terrible-about": {
    "src": "images/vocabulary/new/i-feel-terrible-about.svg",
    "alt": "行けなかった祝いの席を思い浮かべ、携帯電話を見てひどく申し訳なさそうにしているイラスト。",
    "caption": "約束の場に行けなかったことを悔やむときの i feel terrible about は「〜をとても悪く思う」です。"
  },
  "read-a-novel": {
    "src": "images/vocabulary/new/read-a-novel.svg",
    "alt": "いすに座ってしおりの付いた本を読み、物語の情景を思い浮かべているイラスト。",
    "caption": "登場人物や出来事の続きが気になる本を読むように、read a novel は「小説を読む」です。"
  },
  "hardly-ever": {
    "src": "images/vocabulary/new/hardly-ever.svg",
    "alt": "ひと月の多くの日のうち、テレビを見た日が一日しかない様子が示されているイラスト。",
    "caption": "ほとんどの晩にテレビをつけないような低い頻度を表す hardly ever は「めったに〜しない」です。"
  },
  "draw-the-blinds": {
    "src": "images/vocabulary/new/draw-the-blinds.svg",
    "alt": "人がひもを引き、窓のブラインドを下ろしている様子のイラスト。",
    "caption": "draw the blinds は「ブラインドを下ろす」。図では、光を遮るようにブラインドを下ろす場面を描いています。"
  },
  "keep-the-change": {
    "src": "images/vocabulary/new/keep-the-change.svg",
    "alt": "店員がお釣りの硬貨を差し出すと、客が手を振って受け取らなくてよいと伝えているイラスト。",
    "caption": "代金を払った客が、お釣りを受け取らずに相手へ渡すときの keep the change は「お釣りは取っておいて」です。"
  },
  "foreign-currency": {
    "src": "images/vocabulary/new/foreign-currency.svg",
    "alt": "地球を背景に、色や模様の異なる紙幣と硬貨が二種類並んでいるイラスト。",
    "caption": "旅行などで使う、別の国や地域のお金が foreign currency「外貨」です。"
  },
  "cross-the-road": {
    "src": "images/vocabulary/new/cross-the-road.svg",
    "alt": "青になった歩行者用信号のそばで、人が横断歩道を通って反対側へ向かっているイラスト。",
    "caption": "信号のある横断歩道で反対側へ行くように、cross the road は「道を渡る」です。"
  },
  "give-the-room-a-clean": {
    "src": "images/vocabulary/new/give-the-room-a-clean.svg",
    "alt": "室内で人がモップを動かし、ソファの手前の床を掃除している様子のイラスト。",
    "caption": "give the room a clean は「部屋を掃除する」。図では、部屋の汚れを取ってきれいにする場面を描いています。"
  },
  "save-a-document": {
    "src": "images/vocabulary/new/save-a-document.svg",
    "alt": "画面上の書類が、保存先のフォルダーに入っている様子のイラスト。",
    "caption": "save a document は「書類を保存する」。図では、作った書類を後から開けるよう記録する場面を描いています。"
  },
  "be-in-despair": {
    "src": "images/vocabulary/new/be-in-despair.svg",
    "alt": "職場の扉の前で、私物をまとめた箱を脇に置き、深くうなだれて座り込んでいるイラスト。",
    "caption": "職を失って深く打ちひしがれているように、be in despair は「絶望の淵にいる」です。"
  },
  "thanks-for-understanding": {
    "src": "images/vocabulary/new/thanks-for-understanding.svg",
    "alt": "事情を説明した人が、うなずく相手に感謝を伝えている様子のイラスト。",
    "caption": "thanks for understanding は「理解してくれてありがとう」。図では、事情を理解してもらえたことに感謝する場面を描いています。"
  },
  "borrow-a-book": {
    "src": "images/vocabulary/new/borrow-a-book.svg",
    "alt": "図書館のカウンターで、係の人が貸出カードを置き、利用者へ本を渡しているイラスト。",
    "caption": "図書館などから本を借りて持ち帰ることを borrow a book「本を借りる」といいます。"
  },
  "almost-never": {
    "src": "images/vocabulary/new/almost-never.svg",
    "alt": "家で食事する印が多く並び、外で食事する印は一つだけの予定表を描いたイラスト。",
    "caption": "ほとんど家で食べて外食はごくまれなように、almost never は「ほとんど〜しない」です。"
  },
  "sleep-well": {
    "src": "images/vocabulary/new/sleep-well.svg",
    "alt": "夜、眠っている人が布団の中で穏やかな顔をしている様子のイラスト。",
    "caption": "sleep well は「よく眠る」。図では、ぐっすりと眠る場面を描いています。"
  },
  "a-receipt-please": {
    "src": "images/vocabulary/new/a-receipt-please.svg",
    "alt": "会計を終えた客が、レジにいる店員に領収書を求めている様子のイラスト。",
    "caption": "a receipt, please は「領収書をお願いします」。図では、支払いの証明になる紙を頼む場面を描いています。"
  },
  "exchange-money": {
    "src": "images/vocabulary/new/exchange-money.svg",
    "alt": "絵柄と色の異なる紙幣どうしを、両向きの矢印が結んでいる様子のイラスト。",
    "caption": "exchange money は「両替する」。図では、別の通貨や金種に取り替える場面を描いています。"
  },
  "at-the-traffic-lights": {
    "src": "images/vocabulary/new/at-the-traffic-lights.svg",
    "alt": "赤信号が点いた交差点で、車が停止線の手前に止まっているイラスト。",
    "caption": "赤信号の場所まで来て止まる場面のように、at the traffic lights は「信号のところで」を表します。"
  },
  "clean-as-you-go": {
    "src": "images/vocabulary/new/clean-as-you-go.svg",
    "alt": "人が調理に使った皿を横に置き、同時に作業台を布で拭いている様子のイラスト。",
    "caption": "clean as you go は「使いながら掃除する」。図では、使ったそばから片付けたり拭いたりする場面を描いています。"
  },
  "open-a-new-file": {
    "src": "images/vocabulary/new/open-a-new-file.svg",
    "alt": "アプリの新規作成の印を指すと、画面の中央に何も書かれていない新しい書類が開いているイラスト。",
    "caption": "アプリで作業を始めるため、空の書類を開く操作が open a new file「新しいファイルを開く」です。"
  },
  "hold-back-tears": {
    "src": "images/vocabulary/new/hold-back-tears.svg",
    "alt": "人が口をぎゅっと結び、目に浮かんだ涙をこらえている様子のイラスト。",
    "caption": "hold back tears は「涙をこらえる」。図では、泣き出さないように涙を抑える場面を描いています。"
  },
  "i-cant-thank-you-enough": {
    "src": "images/vocabulary/new/i-cant-thank-you-enough.svg",
    "alt": "助けてもらった人が贈り物を差し出し、二人の間にいくつもハートが浮かんでいる様子のイラスト。",
    "caption": "i can't thank you enough は「いくら感謝してもしきれない」。図では、言葉だけでは伝えきれないほどの感謝を表す場面を描いています。"
  },
  "return-a-book": {
    "src": "images/vocabulary/new/return-a-book.svg",
    "alt": "利用者が、期限を示すカレンダーのそばにある図書館の返却口に本を差し入れているイラスト。",
    "caption": "借りた本を図書館などに戻すことを return a book「本を返す」といいます。"
  },
  "not-very-often": {
    "src": "images/vocabulary/new/not-very-often.svg",
    "alt": "ときどき公園で顔を合わせる二人の上に、間隔をあけた三回の記録が並んでいるイラスト。",
    "caption": "会うことはあっても回数が多くないように、not very often は「あまり頻繁には〜しない」です。"
  },
  "have-a-good-sleep": {
    "src": "images/vocabulary/new/have-a-good-sleep.svg",
    "alt": "朝日が窓から差すころまで、人が布団の中で気持ちよさそうに眠っている様子のイラスト。",
    "caption": "have a good sleep は「よく眠る」。図では、十分に気持ちよく眠る場面を描いています。"
  },
  "order-takeout": {
    "src": "images/vocabulary/new/order-takeout.svg",
    "alt": "スマートフォンで料理を選んで注文し、持ち帰り用の紙袋に入った料理へ矢印が向いているイラスト。",
    "caption": "店内で食べず、持ち帰りや配達で食べる料理を頼むことが order takeout「出前を注文する」です。"
  },
  "currency-exchange": {
    "src": "images/vocabulary/new/currency-exchange.svg",
    "alt": "異なる紙幣を交換する看板の下で、カウンターのシャッターが下りているイラスト。",
    "caption": "旅行前後などに通貨を替えられる currency exchange は「両替所」です。"
  },
  "go-past-the-school": {
    "src": "images/vocabulary/new/go-past-the-school.svg",
    "alt": "学校の前を歩き、その先まで進むイラスト。",
    "caption": "学校の前を歩き、その先まで進む場面です。go past the school は「学校を通り過ぎる」という意味です。"
  },
  "wipe-up-the-spill": {
    "src": "images/vocabulary/new/wipe-up-the-spill.svg",
    "alt": "こぼれた飲み物を布で拭くイラスト。",
    "caption": "こぼれた飲み物を布で拭く場面です。wipe up the spill は「こぼれた物を拭く」という意味です。"
  },
  "delete-a-file": {
    "src": "images/vocabulary/new/delete-a-file.svg",
    "alt": "コンピューターの画面で一枚だけ選んだ書類が、ごみ箱へ移されようとしているイラスト。",
    "caption": "アプリで選んだ書類を消す操作が delete a file「ファイルを削除する」です。"
  },
  "be-moved-by": {
    "src": "images/vocabulary/new/be-moved-by.svg",
    "alt": "物語の本を読み終えかけた人が、ほほえみながら涙を流しているイラスト。",
    "caption": "物語などに心を動かされ、思わず涙が出るようなときの be moved by は「〜に感動する」です。"
  },
  "youve-been-a-big-help": {
    "src": "images/vocabulary/new/youve-been-a-big-help.svg",
    "alt": "箱の荷運びを手伝ってくれた相手に感謝を伝えるイラスト。",
    "caption": "箱の荷運びを手伝ってくれた相手に感謝を伝える場面です。you've been a big help は「とても助かりました」という意味です。"
  },
  "go-to-the-library": {
    "src": "images/vocabulary/new/go-to-the-library.svg",
    "alt": "本が並ぶ図書館へ歩いていくイラスト。",
    "caption": "本が並ぶ図書館へ歩いていく場面です。go to the library は「図書館に行く」という意味です。"
  },
  "on-a-daily-basis": {
    "src": "images/vocabulary/new/on-a-daily-basis.svg",
    "alt": "続く日付のすべてに読書の印がついたカレンダイラスト。",
    "caption": "続く日付のすべてに読書の印がついたカレンダ場面です。on a daily basis は「毎日」という意味です。"
  },
  "have-a-bad-dream": {
    "src": "images/vocabulary/new/have-a-bad-dream.svg",
    "alt": "子どもがベッドで目を見開き、夢の中の怪物を思い浮かべているイラスト。",
    "caption": "怖い怪物が出てくる夢を見るようなときに、have a bad dream は「悪い夢を見る」です。"
  },
  "eat-in": {
    "src": "images/vocabulary/new/eat-in.svg",
    "alt": "店内のテーブルで料理を食べるイラスト。",
    "caption": "店内のテーブルで料理を食べる場面です。eat in は「店内で食べる」という意味です。"
  },
  "service-charge": {
    "src": "images/vocabulary/new/service-charge.svg",
    "alt": "料理を運ぶ店員の横で、会計の明細の一行が強調され、そのそばに硬貨が描かれているイラスト。",
    "caption": "料理代などに加えて接客サービスの対価として請求される service charge は「サービス料」です。"
  },
  "walk-along-the-river": {
    "src": "images/vocabulary/new/walk-along-the-river.svg",
    "alt": "夕日が沈む川に沿って散歩する人たイラスト。",
    "caption": "夕日が沈む川に沿って散歩する人た場面です。walk along the river は「川沿いを歩く」という意味です。"
  },
  "mop-up-the-water": {
    "src": "images/vocabulary/new/mop-up-the-water.svg",
    "alt": "床にこぼれた水へモップをかけるイラスト。",
    "caption": "床にこぼれた水へモップをかける場面です。mop up the water は「水をモップで拭き取る」という意味です。"
  },
  "copy-and-paste": {
    "src": "images/vocabulary/new/copy-and-paste.svg",
    "alt": "文章を複製して別の文書に貼り付ける画イラスト。",
    "caption": "文章を複製して別の文書に貼り付ける画場面です。copy and paste は「コピーして貼り付ける」という意味です。"
  },
  "feel-uneasy": {
    "src": "images/vocabulary/new/feel-uneasy.svg",
    "alt": "計画書を目の前にして不安げにしているイラスト。",
    "caption": "計画書を目の前にして不安げにしている場面です。feel uneasy は「不安を感じる」という意味です。"
  },
  "owe-someone-a-favor": {
    "src": "images/vocabulary/new/owe-someone-a-favor.svg",
    "alt": "重い箱を支えてくれた友人に、手を胸元に当てて礼を言う人のイラスト。",
    "caption": "誰かに手伝ってもらい、その人に恩ができたときの owe someone a favor は「〜に借りがある」です。"
  },
  "watch-a-match": {
    "src": "images/vocabulary/new/watch-a-match.svg",
    "alt": "パブのテレビに映るサッカーの試合を観る二イラスト。",
    "caption": "パブのテレビに映るサッカーの試合を観る二場面です。watch a match は「試合を観る」という意味です。"
  },
  "every-other-week": {
    "src": "images/vocabulary/new/every-other-week.svg",
    "alt": "一週おきに雑誌が届く日を示したカレンダイラスト。",
    "caption": "一週おきに雑誌が届く日を示したカレンダ場面です。every other week は「隔週で」という意味です。"
  },
  "toss-and-turn": {
    "src": "images/vocabulary/new/toss-and-turn.svg",
    "alt": "夜中に眠れず寝返りを繰り返すイラスト。",
    "caption": "夜中に眠れず寝返りを繰り返す場面です。toss and turn は「眠れずに何度も寝返りを打つ」という意味です。"
  },
  "take-away": {
    "src": "images/vocabulary/new/take-away.svg",
    "alt": "料理を持ち帰り用の袋に入れて店を出るイラスト。",
    "caption": "料理を持ち帰り用の袋に入れて店を出る場面です。take away は「持ち帰りにする」という意味です。"
  },
  "sales-tax": {
    "src": "images/vocabulary/new/sales-tax.svg",
    "alt": "商品に付いた値札と、会計時の消費税の行を強調したレシートが並ぶイラスト。",
    "caption": "商品を買うときに価格に含まれたり加わったりする sales tax は、買い物にかかる「消費税」です。"
  },
  "follow-the-signs": {
    "src": "images/vocabulary/new/follow-the-signs.svg",
    "alt": "矢印の標識をたどり出口に向かうイラスト。",
    "caption": "矢印の標識をたどり出口に向かう場面です。follow the signs は「標識に従う」という意味です。"
  },
  "dry-the-floor": {
    "src": "images/vocabulary/new/dry-the-floor.svg",
    "alt": "送風機を床に向け、水気の残る床を乾かしているイラスト。",
    "caption": "送風機を床に向け、水気の残る床を乾かしている場面です。dry the floor は「床を乾かす」という意味です。"
  },
  "log-in-to-the-system": {
    "src": "images/vocabulary/new/log-in-to-the-system.svg",
    "alt": "入力した認証情報が承認され、鍵が開いたログイン画イラスト。",
    "caption": "入力した認証情報が承認され、鍵が開いたログイン画場面です。log in to the system は「システムにログインする」という意味です。"
  },
  "be-confused-about": {
    "src": "images/vocabulary/new/be-confused-about.svg",
    "alt": "地図に描いた道が枝分かれしていて、眉を寄せながら地図を見る人のイラスト。",
    "caption": "地図を見てもどちらに進めばよいのか分からないときの be confused about は「〜について混乱している」です。"
  },
  "return-the-favor": {
    "src": "images/vocabulary/new/return-the-favor.svg",
    "alt": "以前に箱を持つのを助けてもらった人が、友人の庭仕事を手伝うイラスト。",
    "caption": "以前かけてもらった親切に別の手助けで応える return the favor は「恩返しをする」です。"
  },
  "watch-a-show": {
    "src": "images/vocabulary/new/watch-a-show.svg",
    "alt": "ソファから、舞台の出演者が映るテレビを見ている二人のイラスト。",
    "caption": "舞台やテレビなどでショーを観ることが watch a show「ショーを観る」です。"
  },
  "on-occasion": {
    "src": "images/vocabulary/new/on-occasion.svg",
    "alt": "間隔をあけて印をつけたカレンダーとレストライラスト。",
    "caption": "間隔をあけて印をつけたカレンダーとレストラ場面です。on occasion は「時折」という意味です。"
  },
  "be-sound-asleep": {
    "src": "images/vocabulary/new/be-sound-asleep.svg",
    "alt": "月明かりの下で毛布にくるまってぐっすり眠る赤ちゃイラスト。",
    "caption": "月明かりの下で毛布にくるまってぐっすり眠る赤ちゃ場面です。be sound asleep は「ぐっすり眠っている」という意味です。"
  },
  "delivery-fee": {
    "src": "images/vocabulary/new/delivery-fee.svg",
    "alt": "荷物を積んだ配達トラックと、料金の明細の一行を示すレシートや硬貨のイラスト。",
    "caption": "注文したものを届けてもらうために支払う delivery fee は「配達料」です。"
  },
  "value-added-tax": {
    "src": "images/vocabulary/new/value-added-tax.svg",
    "alt": "工場、流通のトラック、店が順につながり、商品に加わる価値を硬貨の増加で示したイラスト。",
    "caption": "作るところから売るところまで、取引の各段階で加わる価値にかかる value added tax は「付加価値税」です。"
  },
  "ask-for-directions": {
    "src": "images/vocabulary/new/ask-for-directions.svg",
    "alt": "地図を広げて警察官に道を尋ねる旅行イラスト。",
    "caption": "地図を広げて警察官に道を尋ねる旅行場面です。ask for directions は「道を尋ねる」という意味です。"
  },
  "air-out-the-room": {
    "src": "images/vocabulary/new/air-out-the-room.svg",
    "alt": "開け放った窓を風が通り抜けているイラスト。",
    "caption": "開け放った窓を風が通り抜けている場面です。air out the room は「部屋の空気を入れ替える」という意味です。"
  },
  "update-the-software": {
    "src": "images/vocabulary/new/update-the-software.svg",
    "alt": "ノートパソコンに上向きの矢印と、途中まで埋まった更新の進み具合が表示されたイラスト。",
    "caption": "パソコンのプログラムを新しい版に入れ替える update the software は「ソフトを更新する」です。"
  },
  "be-surprised-at": {
    "src": "images/vocabulary/new/be-surprised-at.svg",
    "alt": "値札を見て口を開けて驚くイラスト。",
    "caption": "値札を見て口を開けて驚く場面です。be surprised at は「〜に驚く」という意味です。"
  },
  "make-it-up-to-you": {
    "src": "images/vocabulary/new/make-it-up-to-you.svg",
    "alt": "壊れたマグカップの代わりを相手に渡すイラスト。",
    "caption": "壊れたマグカップの代わりを相手に渡す場面です。make it up to you は「埋め合わせをする」という意味です。"
  },
  "see-a-movie": {
    "src": "images/vocabulary/new/see-a-movie.svg",
    "alt": "二人がチケットを手に、映画館の入口へ向かうイラスト。",
    "caption": "映画館へ出かけるときなどに使う see a movie は「映画を観る」です。"
  },
  "all-over-again": {
    "src": "images/vocabulary/new/all-over-again.svg",
    "alt": "仕上げた品の失敗から、一から材料を並べ直す工イラスト。",
    "caption": "仕上げた品の失敗から、一から材料を並べ直す工場面です。all over again は「また最初から」という意味です。"
  },
  "be-fast-asleep": {
    "src": "images/vocabulary/new/be-fast-asleep.svg",
    "alt": "時計が夜十時を指すころベッドで深く眠るイラスト。",
    "caption": "時計が夜十時を指すころベッドで深く眠る場面です。be fast asleep は「ぐっすり眠っている」という意味です。"
  },
  "deliver-to-my-address": {
    "src": "images/vocabulary/new/deliver-to-my-address.svg",
    "alt": "スマートフォンの地図で指定した一軒の家へ、配達トラックが向かっているイラスト。",
    "caption": "地図で指定した自宅などに届けてもらうときの deliver to my address は「私の住所へ届ける」です。"
  },
  "receipt-number": {
    "src": "images/vocabulary/new/receipt-number.svg",
    "alt": "レシートのバーコードの部分を虫眼鏡で拡大したイラスト。",
    "caption": "返品などでそのレシートを特定するために控える receipt number は「レシート番号」です。"
  },
  "give-directions": {
    "src": "images/vocabulary/new/give-directions.svg",
    "alt": "地図上の曲がり角を指さして相手に道を教えるイラスト。",
    "caption": "地図上の曲がり角を指さして相手に道を教える場面です。give directions は「道を教える」という意味です。"
  },
  "let-in-some-fresh-air": {
    "src": "images/vocabulary/new/let-in-some-fresh-air.svg",
    "alt": "人が部屋の窓を開け、外からの風で葉が室内へ流れ込んでいるイラスト。",
    "caption": "窓を開けて外の空気を部屋に通すことが let in some fresh air「新鮮な空気を入れる」です。"
  },
  "restart-the-computer": {
    "src": "images/vocabulary/new/restart-the-computer.svg",
    "alt": "電源が落ちたあと再び起動するパソコイラスト。",
    "caption": "電源が落ちたあと再び起動するパソコ場面です。restart the computer は「パソコンを再起動する」という意味です。"
  },
  "be-shocked-by": {
    "src": "images/vocabulary/new/be-shocked-by.svg",
    "alt": "新聞で衝撃的な知らせを読み、目を見開く二イラスト。",
    "caption": "新聞で衝撃的な知らせを読み、目を見開く二場面です。be shocked by は「〜に衝撃を受ける」という意味です。"
  },
  "please-accept-this-gift": {
    "src": "images/vocabulary/new/please-accept-this-gift.svg",
    "alt": "リボンをかけた包みを差し出す人と受け取るイラスト。",
    "caption": "リボンをかけた包みを差し出す人と受け取る場面です。please accept this gift は「この品をお受け取りください」という意味です。"
  },
  "go-to-a-party": {
    "src": "images/vocabulary/new/go-to-a-party.svg",
    "alt": "風船で飾った会場へ夜に出かける二イラスト。",
    "caption": "風船で飾った会場へ夜に出かける二場面です。go to a party は「パーティーに行く」という意味です。"
  },
  "day-in-day-out": {
    "src": "images/vocabulary/new/day-in-day-out.svg",
    "alt": "三日続けて同じ机で仕事をするイラスト。",
    "caption": "三日続けて同じ机で仕事をする場面です。day in day out は「毎日毎日」という意味です。"
  },
  "get-a-good-nights-sleep": {
    "src": "images/vocabulary/new/get-a-good-nights-sleep.svg",
    "alt": "夜に眠ったあと朝日が昇るまでぐっすり休むイラスト。",
    "caption": "夜に眠ったあと朝日が昇るまでぐっすり休む場面です。get a good night's sleep は「ぐっすり眠る」という意味です。"
  },
  "a-takeout-box": {
    "src": "images/vocabulary/new/a-takeout-box.svg",
    "alt": "ふたが開いた紙製の持ち帰り容器に、バーガーとポテトが入ったイラスト。",
    "caption": "料理を家などへ持って帰るために使う a takeout box は「持ち帰り用の箱」です。"
  },
  "ask-for-a-receipt": {
    "src": "images/vocabulary/new/ask-for-a-receipt.svg",
    "alt": "会計のあと店員にレシートを求めるイラスト。",
    "caption": "会計のあと店員にレシートを求める場面です。ask for a receipt は「レシートを求める」という意味です。"
  },
  "get-lost": {
    "src": "images/vocabulary/new/get-lost.svg",
    "alt": "入り組んだ町の道の分かれ目で、二人が地図を広げて困っているイラスト。",
    "caption": "知らない町で行き先や今いる場所が分からなくなることが get lost「道に迷う」です。"
  },
  "water-the-garden": {
    "src": "images/vocabulary/new/water-the-garden.svg",
    "alt": "庭の花にじょうろで水をやるイラスト。",
    "caption": "庭の花にじょうろで水をやる場面です。water the garden は「庭に水をやる」という意味です。"
  },
  "connect-to-wifi": {
    "src": "images/vocabulary/new/connect-to-wifi.svg",
    "alt": "無線ルーターの電波を受け、スマートフォンに接続済みの印が出ているイラスト。",
    "caption": "ルーターの無線通信につながることが connect to wifi「Wi-Fiに接続する」です。"
  },
  "cant-believe-your-eyes": {
    "src": "images/vocabulary/new/cant-believe-your-eyes.svg",
    "alt": "目の前に現れた虹を目を見開いて見つめるイラスト。",
    "caption": "目の前に現れた虹を目を見開いて見つめる場面です。can't believe your eyes は「自分の目を疑う」という意味です。"
  },
  "sorry-for-the-trouble": {
    "src": "images/vocabulary/new/sorry-for-the-trouble.svg",
    "alt": "割れた鉢を前に頭を下げて謝るイラスト。",
    "caption": "割れた鉢を前に頭を下げて謝る場面です。sorry for the trouble は「ご迷惑をおかけしてすみません」という意味です。"
  },
  "have-a-picnic": {
    "src": "images/vocabulary/new/have-a-picnic.svg",
    "alt": "公園の芝生で敷物を広げ、かごに入れた食事を分け合う二人のイラスト。",
    "caption": "公園などの屋外で持ってきた食事を楽しむことが have a picnic「ピクニックをする」です。"
  },
  "time-and-again": {
    "src": "images/vocabulary/new/time-and-again.svg",
    "alt": "同じ相手に繰り返し注意を促すイラスト。",
    "caption": "同じ相手に繰り返し注意を促す場面です。time and again は「何度も」という意味です。"
  },
  "feel-refreshed": {
    "src": "images/vocabulary/new/feel-refreshed.svg",
    "alt": "お風呂から上がり、髪をタオルでまとめた人が、目を閉じて気持ちよさそうに笑うイラスト。",
    "caption": "入浴のあとなどに気持ちがさっぱりしたときの feel refreshed は「すっきりした気分になる」です。"
  },
  "order-online": {
    "src": "images/vocabulary/new/order-online.svg",
    "alt": "ノートパソコンで商品を選び、配送を手配するイラスト。",
    "caption": "ノートパソコンで商品を選び、配送を手配する場面です。order online は「オンラインで注文する」という意味です。"
  },
  "itemised-receipt": {
    "src": "images/vocabulary/new/itemised-receipt.svg",
    "alt": "レシートに飲み物や料理が一品ずつ分かれて並び、それぞれの行に金額欄が付いたイラスト。",
    "caption": "何をいくらで買ったかを一品ずつ記した itemised receipt は「明細付きレシート」です。"
  },
  "lose-your-way": {
    "src": "images/vocabulary/new/lose-your-way.svg",
    "alt": "暗い分かれ道でどちらへ進むか分からず困っているイラスト。",
    "caption": "暗い分かれ道でどちらへ進むか分からず困っている場面です。lose your way は「道を見失う」という意味です。"
  },
  "mow-the-lawn": {
    "src": "images/vocabulary/new/mow-the-lawn.svg",
    "alt": "芝刈り機を押して、背の高い芝を短くそろえていく人のイラスト。",
    "caption": "庭の芝を芝刈り機で短くする mow the lawn は「芝を刈る」です。"
  },
  "charge-your-phone": {
    "src": "images/vocabulary/new/charge-your-phone.svg",
    "alt": "コンセントにつないだ携帯の画面に充電中の電池が表示されているイラスト。",
    "caption": "コンセントにつないだ携帯の画面に充電中の電池が表示されている場面です。charge your phone は「携帯を充電する」という意味です。"
  },
  "be-sick-with-worry": {
    "src": "images/vocabulary/new/be-sick-with-worry.svg",
    "alt": "顔を曇らせて腹を押さえながら家族の帰りを心配するイラスト。",
    "caption": "顔を曇らせて腹を押さえながら家族の帰りを心配する場面です。be sick with worry は「心配でたまらない」という意味です。"
  },
  "give-someone-a-call": {
    "src": "images/vocabulary/new/give-someone-a-call.svg",
    "alt": "夜に離れた場所にいる相手へ電話をかけるイラスト。",
    "caption": "夜に離れた場所にいる相手へ電話をかける場面です。give someone a call は「〜に電話する」という意味です。"
  },
  "take-photos": {
    "src": "images/vocabulary/new/take-photos.svg",
    "alt": "カメラを構えて山に沈む夕日を撮影するイラスト。",
    "caption": "カメラを構えて山に沈む夕日を撮影する場面です。take photos は「写真を撮る」という意味です。"
  },
  "as-often-as-possible": {
    "src": "images/vocabulary/new/as-often-as-possible.svg",
    "alt": "楽譜に向かって練習する人の横に、練習日で多くのマスが埋まったカレンダーがあるイラスト。",
    "caption": "時間を作れる日に何度も練習するように、as often as possible は「できるだけ頻繁に」です。"
  },
  "take-a-warm-bath": {
    "src": "images/vocabulary/new/take-a-warm-bath.svg",
    "alt": "湯気の立つ浴槽につかって体を温めるイラスト。",
    "caption": "湯気の立つ浴槽につかって体を温める場面です。take a warm bath は「温かいお風呂に入る」という意味です。"
  },
  "ready-for-pickup": {
    "src": "images/vocabulary/new/ready-for-pickup.svg",
    "alt": "注文した箱が店頭の受け取りカウンターに置かれているイラスト。",
    "caption": "注文した箱が店頭の受け取りカウンターに置かれている場面です。ready for pickup は「受け取り可能」という意味です。"
  },
  "shop-assistant": {
    "src": "images/vocabulary/new/shop-assistant.svg",
    "alt": "名札を付け、売り場で客に商品を案内する店イラスト。",
    "caption": "名札を付け、売り場で客に商品を案内する店場面です。shop assistant は「店員」という意味です。"
  },
  "show-me-the-way": {
    "src": "images/vocabulary/new/show-me-the-way.svg",
    "alt": "道をたずねた人に、相手が地図の上で目的地までの道順を指で示すイラスト。",
    "caption": "相手の案内がほしいときに使う show me the way は「道を教えてください」です。"
  },
  "cut-the-grass": {
    "src": "images/vocabulary/new/cut-the-grass.svg",
    "alt": "芝刈り機を押し、長い芝を短く刈りそろえるイラスト。",
    "caption": "芝刈り機を押し、長い芝を短く刈りそろえる場面です。cut the grass は「草を刈る」という意味です。"
  },
  "share-a-document": {
    "src": "images/vocabulary/new/share-a-document.svg",
    "alt": "パソコンの文書を複数の相手へ送るイラスト。",
    "caption": "パソコンの文書を複数の相手へ送る場面です。share a document は「書類を共有する」という意味です。"
  },
  "lose-sleep-over": {
    "src": "images/vocabulary/new/lose-sleep-over.svg",
    "alt": "仕事のことが頭から離れず、夜中に目を開けたままのイラスト。",
    "caption": "仕事のことが頭から離れず、夜中に目を開けたままの場面です。lose sleep over は「〜のことで眠れないほど心配する」という意味です。"
  },
  "be-on-the-phone": {
    "src": "images/vocabulary/new/be-on-the-phone.svg",
    "alt": "受話器を耳に当てて話しているイラスト。",
    "caption": "受話器を耳に当てて話している場面です。be on the phone は「電話中である」という意味です。"
  },
  "meet-up": {
    "src": "images/vocabulary/new/meet-up.svg",
    "alt": "仕事帰りの二人がカフェの前で合流している様子のイラスト。",
    "caption": "仕事帰りの二人がカフェの前で合流している場面で、meet up は「会う；集まる」という意味です。"
  },
  "from-day-to-day": {
    "src": "images/vocabulary/new/from-day-to-day.svg",
    "alt": "日めくりの三枚に、晴れ、曇り、雨が順番に描かれている様子のイラスト。",
    "caption": "日めくりの三枚に、晴れ、曇り、雨が順番に描かれている場面で、from day to day は「日ごとに」という意味です。"
  },
  "soak-in-the-bath": {
    "src": "images/vocabulary/new/soak-in-the-bath.svg",
    "alt": "湯気の立つ浴槽で、人が肩まで湯につかっている様子のイラスト。",
    "caption": "湯気の立つ浴槽で、人が肩まで湯につかっている場面で、soak in the bath は「お風呂にゆっくり浸かる」という意味です。"
  },
  "a-delivery-driver": {
    "src": "images/vocabulary/new/a-delivery-driver.svg",
    "alt": "配達トラックの前で、帽子をかぶった人が荷物を抱えながら電話をかけるイラスト。",
    "caption": "荷物を車で運び、受取先に届ける a delivery driver は「配達員」です。"
  },
  "store-manager": {
    "src": "images/vocabulary/new/store-manager.svg",
    "alt": "名札をつけた店長が店の前で客の話を聞き、店員にも声をかけている様子のイラスト。",
    "caption": "名札をつけた店長が店の前で客の話を聞き、店員にも声をかけている場面で、store manager は「店長」という意味です。"
  },
  "where-is-the-station": {
    "src": "images/vocabulary/new/where-is-the-station.svg",
    "alt": "通りで一人が相手に声をかけ、吹き出しの中に駅舎が描かれているイラスト。",
    "caption": "駅の場所が分からないときにたずねる where is the station は「駅はどこですか」です。"
  },
  "rake-the-leaves": {
    "src": "images/vocabulary/new/rake-the-leaves.svg",
    "alt": "人が熊手を引いて、散らばった落ち葉を一か所に集めている様子のイラスト。",
    "caption": "人が熊手を引いて、散らばった落ち葉を一か所に集めている場面で、rake the leaves は「落ち葉を熊手で集める」という意味です。"
  },
  "attach-a-file": {
    "src": "images/vocabulary/new/attach-a-file.svg",
    "alt": "メールの作成画面に文書を添付し、紙クリップの印と添付済みの印が出ているイラスト。",
    "caption": "メールなどに文書や画像をつけて送れるようにする attach a file は「ファイルを添付する」です。"
  },
  "keep-calm": {
    "src": "images/vocabulary/new/keep-calm.svg",
    "alt": "人物が目を閉じて胸に手を当て、ゆっくり呼吸しているイラスト。",
    "caption": "緊張した場面でも静かに呼吸して気を静めるように、keep calm は「落ち着いている」です。"
  },
  "hold-the-line": {
    "src": "images/vocabulary/new/hold-the-line.svg",
    "alt": "二台の電話が線でつながったまま、間に時計と一時停止の印が出ている様子のイラスト。",
    "caption": "二台の電話が線でつながったまま、間に時計と一時停止の印が出ている場面で、hold the line は「電話を切らずに待つ」という意味です。"
  },
  "put-on-a-show": {
    "src": "images/vocabulary/new/put-on-a-show.svg",
    "alt": "幕が開いた舞台の上で、二人が客席に向かって歌っている様子のイラスト。",
    "caption": "幕が開いた舞台の上で、二人が客席に向かって歌っている場面で、put on a show は「ショーを行う」という意味です。"
  },
  "at-all-times": {
    "src": "images/vocabulary/new/at-all-times.svg",
    "alt": "昼と夜を結ぶ時計の下で、人がかばんを手元に持っている様子のイラスト。",
    "caption": "昼と夜を結ぶ時計の下で、人がかばんを手元に持っている場面で、at all times は「常に」という意味です。"
  },
  "wash-ones-hair": {
    "src": "images/vocabulary/new/wash-ones-hair.svg",
    "alt": "人が泡のついた髪を両手で洗っている様子のイラスト。",
    "caption": "人が泡のついた髪を両手で洗っている場面で、wash one's hair は「髪を洗う」という意味です。"
  },
  "a-cutting-board": {
    "src": "images/vocabulary/new/a-cutting-board.svg",
    "alt": "木のまな板の上にニンジンや切ったキュウリが置かれているイラスト。",
    "caption": "食材を置いて包丁で切るときの台が a cutting board「まな板」です。"
  },
  "security-guard": {
    "src": "images/vocabulary/new/security-guard.svg",
    "alt": "制服と帽子を着けた係員が、建物の入口で来訪者のかばんを確認するイラスト。",
    "caption": "施設の入口や建物の中で安全を見守る人が security guard「警備員」です。"
  },
  "which-way-is-it": {
    "src": "images/vocabulary/new/which-way-is-it.svg",
    "alt": "道が分かれる場所で、浜辺の印が付いた案内板を見上げる人のイラスト。",
    "caption": "行きたい場所がどちらの方向かをたずねる which way is it は「どちらの方向ですか」です。"
  },
  "pull-out-the-weeds": {
    "src": "images/vocabulary/new/pull-out-the-weeds.svg",
    "alt": "手で雑草をつかみ、土から根ごと引き抜いている様子のイラスト。",
    "caption": "手で雑草をつかみ、土から根ごと引き抜いている場面で、pull out the weeds は「雑草を抜く」という意味です。"
  },
  "download-the-app": {
    "src": "images/vocabulary/new/download-the-app.svg",
    "alt": "サイトにあるアプリのアイコンが、矢印に沿ってスマートフォンへ移っている様子のイラスト。",
    "caption": "サイトにあるアプリのアイコンが、矢印に沿ってスマートフォンへ移っている場面で、download the app は「アプリをダウンロードする」という意味です。"
  },
  "stay-positive": {
    "src": "images/vocabulary/new/stay-positive.svg",
    "alt": "雨が残る道を、傘を持った人が晴れ間の方を見て、笑顔のまま歩き続けるイラスト。",
    "caption": "うまくいかないときにも明るい気持ちを保つ stay positive は「前向きでいる」です。"
  },
  "put-someone-through": {
    "src": "images/vocabulary/new/put-someone-through.svg",
    "alt": "電話を取った係員が、別の相手へ回線をつないでいる様子のイラスト。",
    "caption": "電話を取った係員が、別の相手へ回線をつないでいる場面で、put someone through は「〜につなぐ」という意味です。"
  },
  "take-place": {
    "src": "images/vocabulary/new/take-place.svg",
    "alt": "日曜に印をつけたカレンダーの横に、演奏中の舞台がある様子のイラスト。",
    "caption": "日曜に印をつけたカレンダーの横に、演奏中の舞台がある場面で、take place は「行われる；起こる」という意味です。"
  },
  "every-so-often": {
    "src": "images/vocabulary/new/every-so-often.svg",
    "alt": "不規則に印のついたカレンダーと、映画館のフィルムのマークが並んでいる様子のイラスト。",
    "caption": "不規則に印のついたカレンダーと、映画館のフィルムのマークが並んでいる場面で、every so often は「時々」という意味です。"
  },
  "blow-ones-nose": {
    "src": "images/vocabulary/new/blow-ones-nose.svg",
    "alt": "鼻にティッシュを当てて息を吹き出している人のイラスト。",
    "caption": "ティッシュなどに鼻から息を吹き出して鼻水を出す blow one's nose は「鼻をかむ」です。"
  },
  "a-sharp-knife": {
    "src": "images/vocabulary/new/a-sharp-knife.svg",
    "alt": "肉を切ったまな板の上に、刃先の光る包丁と切り分けた肉があるイラスト。",
    "caption": "肉などがすっと切れる a sharp knife は「よく切れる包丁」です。"
  },
  "staff-discount": {
    "src": "images/vocabulary/new/staff-discount.svg",
    "alt": "名札をつけた店員が自分の店で買い物をし、少ない硬貨で支払っている様子のイラスト。",
    "caption": "名札をつけた店員が自分の店で買い物をし、少ない硬貨で支払っている場面で、staff discount は「従業員割引」という意味です。"
  },
  "is-it-far": {
    "src": "images/vocabulary/new/is-it-far.svg",
    "alt": "ホテルから離れた目的地までの道を見ながら、かかる時間をたずねる人のイラスト。",
    "caption": "目的地までの道のりが長いかどうか聞く is it far は「遠いですか」です。"
  },
  "plant-some-flowers": {
    "src": "images/vocabulary/new/plant-some-flowers.svg",
    "alt": "人が花の苗を持ち、土に開けた穴へ植えようとしている様子のイラスト。",
    "caption": "人が花の苗を持ち、土に開けた穴へ植えようとしている場面で、plant some flowers は「花を植える」という意味です。"
  },
  "upload-a-photo": {
    "src": "images/vocabulary/new/upload-a-photo.svg",
    "alt": "スマートフォンの写真が上向きの矢印を通って共有フォルダーへ入っている様子のイラスト。",
    "caption": "スマートフォンの写真が上向きの矢印を通って共有フォルダーへ入っている場面で、upload a photo は「写真をアップロードする」という意味です。"
  },
  "think-positive": {
    "src": "images/vocabulary/new/think-positive.svg",
    "alt": "机で考える人が、上り道を進んで明るい方へ向かう場面を思い浮かべるイラスト。",
    "caption": "物事のよい面やこれからできることに目を向ける think positive は「前向きに考える」です。"
  },
  "be-cut-off": {
    "src": "images/vocabulary/new/be-cut-off.svg",
    "alt": "通話中の二台の電話を結ぶ線が、中央で途切れている様子のイラスト。",
    "caption": "通話中の二台の電話を結ぶ線が、中央で途切れている場面で、be cut off は「電話が切れる」という意味です。"
  },
  "box-office": {
    "src": "images/vocabulary/new/box-office.svg",
    "alt": "映画館の窓口で売ったチケットの代金が、硬貨となって積み上がっている様子のイラスト。",
    "caption": "映画館の窓口で売ったチケットの代金が、硬貨となって積み上がっている場面で、box office は「興行収入；切符売り場」という意味です。"
  },
  "for-the-most-part": {
    "src": "images/vocabulary/new/for-the-most-part.svg",
    "alt": "十人の生徒のうち、声を出しているのは左端の一人だけで、ほかは静かにしている様子のイラスト。",
    "caption": "十人の生徒のうち、声を出しているのは左端の一人だけで、ほかは静かにしている場面で、for the most part は「大部分は」という意味です。"
  },
  "put-on-a-face-mask": {
    "src": "images/vocabulary/new/put-on-a-face-mask.svg",
    "alt": "人物がひもを耳の方へ伸ばし、マスクを口と鼻に当てているイラスト。",
    "caption": "口と鼻を覆うマスクを着けることが put on a face mask「フェイスマスクをする」です。"
  },
  "a-wooden-spoon": {
    "src": "images/vocabulary/new/a-wooden-spoon.svg",
    "alt": "木目のある茶色いスプーンで、器のソースをかき混ぜている様子のイラスト。",
    "caption": "木目のある茶色いスプーンで、器のソースをかき混ぜている場面で、a wooden spoon は「木製のスプーン」という意味です。"
  },
  "opening-hours": {
    "src": "images/vocabulary/new/opening-hours.svg",
    "alt": "店の横に、開店から閉店までの時間帯を表す二つの時計が並んでいる様子のイラスト。",
    "caption": "店の横に、開店から閉店までの時間帯を表す二つの時計が並んでいる場面で、opening hours は「営業時間」という意味です。"
  },
  "its-a-ten-minute-walk": {
    "src": "images/vocabulary/new/its-a-ten-minute-walk.svg",
    "alt": "歩く人と目的地を結ぶ道の上に、十分進んだ時計がある様子のイラスト。",
    "caption": "歩く人と目的地を結ぶ道の上に、十分進んだ時計がある場面で、it's a ten-minute walk は「徒歩10分です」という意味です。"
  },
  "take-care-of-the-garden": {
    "src": "images/vocabulary/new/take-care-of-the-garden.svg",
    "alt": "人が庭の草花にじょうろで水をやっている様子のイラスト。",
    "caption": "人が庭の草花にじょうろで水をやっている場面で、take care of the garden は「庭の手入れをする」という意味です。"
  },
  "scan-a-document": {
    "src": "images/vocabulary/new/scan-a-document.svg",
    "alt": "スキャナーに置いた書類が読み取られ、同じ内容がパソコン画面に出ている様子のイラスト。",
    "caption": "スキャナーに置いた書類が読み取られ、同じ内容がパソコン画面に出ている場面で、scan a document は「書類をスキャンする」という意味です。"
  },
  "feel-confident": {
    "src": "images/vocabulary/new/feel-confident.svg",
    "alt": "試験に向けた問題用紙を机に置き、笑顔で胸を張る人のイラスト。",
    "caption": "取り組むことに自信が持てる気分の feel confident は「自信を感じる」です。"
  },
  "call-at-the-office": {
    "src": "images/vocabulary/new/call-at-the-office.svg",
    "alt": "人が離れた場所から会社の建物にいる相手へ電話をかけている様子のイラスト。",
    "caption": "人が離れた場所から会社の建物にいる相手へ電話をかけている場面で、call at the office は「会社に電話する」という意味です。"
  },
  "hit-the-town": {
    "src": "images/vocabulary/new/hit-the-town.svg",
    "alt": "二人が連れ立って、灯りのついた街の店へ出かけている様子のイラスト。",
    "caption": "二人が連れ立って、灯りのついた街の店へ出かけている場面で、hit the town は「街へ遊びに行く」という意味です。"
  },
  "in-a-hurry": {
    "src": "images/vocabulary/new/in-a-hurry.svg",
    "alt": "時計を気にした人が、かばんを手に勢いよく玄関へ向かっている様子のイラスト。",
    "caption": "時計を気にした人が、かばんを手に勢いよく玄関へ向かっている場面で、in a hurry は「急いで」という意味です。"
  },
  "put-on-hand-cream": {
    "src": "images/vocabulary/new/put-on-hand-cream.svg",
    "alt": "手の甲にチューブからクリームを出し、指で伸ばしている様子のイラスト。",
    "caption": "手の甲にチューブからクリームを出し、指で伸ばしている場面で、put on hand cream は「ハンドクリームを塗る」という意味です。"
  },
  "a-mixing-bowl": {
    "src": "images/vocabulary/new/a-mixing-bowl.svg",
    "alt": "両手で卵を割り、深く口の広いボウルに中身を落とすイラスト。",
    "caption": "卵や粉などを入れて混ぜるための a mixing bowl は「混ぜる用のボウル」です。"
  },
  "closing-time": {
    "src": "images/vocabulary/new/closing-time.svg",
    "alt": "閉店の時刻を指す時計の横で、店のシャッターが下りている様子のイラスト。",
    "caption": "閉店の時刻を指す時計の横で、店のシャッターが下りている場面で、closing time は「閉店時間」という意味です。"
  },
  "take-a-shortcut": {
    "src": "images/vocabulary/new/take-a-shortcut.svg",
    "alt": "二人が公園の外周を回らず、園内を斜めに横切る短い道を選ぶイラスト。",
    "caption": "公園の中を通って移動を短くするように、take a shortcut は「近道をする」です。"
  },
  "sweep-the-path": {
    "src": "images/vocabulary/new/sweep-the-path.svg",
    "alt": "人が庭の小道をほうきで掃き、落ち葉を道の端へ寄せている様子のイラスト。",
    "caption": "人が庭の小道をほうきで掃き、落ち葉を道の端へ寄せている場面で、sweep the path は「小道を掃く」という意味です。"
  },
  "shred-old-papers": {
    "src": "images/vocabulary/new/shred-old-papers.svg",
    "alt": "古い書類を細断機に通すと、細い紙片が下に落ちている様子のイラスト。",
    "caption": "古い書類を細断機に通すと、細い紙片が下に落ちている場面で、shred old papers は「古い書類を細断する」という意味です。"
  },
  "be-proud-of-yourself": {
    "src": "images/vocabulary/new/be-proud-of-yourself.svg",
    "alt": "賞状とメダルのそばで、胸に手を当てて満足そうに笑う人のイラスト。",
    "caption": "自分が取り組んで成し遂げたことを認める be proud of yourself は「自分を誇りに思う」です。"
  },
  "wrong-number": {
    "src": "images/vocabulary/new/wrong-number.svg",
    "alt": "電話をかけた人が、出た相手が別人だと気づいて首をかしげている様子のイラスト。",
    "caption": "電話をかけた人が、出た相手が別人だと気づいて首をかしげている場面で、wrong number は「間違い電話」という意味です。"
  },
  "paint-the-town-red": {
    "src": "images/vocabulary/new/paint-the-town-red.svg",
    "alt": "夜の街で仲間が腕を上げ、音楽に合わせてはしゃいでいる様子のイラスト。",
    "caption": "夜の街で仲間が腕を上げ、音楽に合わせてはしゃいでいる場面で、paint the town red は「大いに遊び騒ぐ」という意味です。"
  },
  "in-a-rush": {
    "src": "images/vocabulary/new/in-a-rush.svg",
    "alt": "人が時計を気にしながら、急いで昼食を口に運んでいる様子のイラスト。",
    "caption": "人が時計を気にしながら、急いで昼食を口に運んでいる場面で、in a rush は「慌てて」という意味です。"
  },
  "take-off-ones-makeup": {
    "src": "images/vocabulary/new/take-off-ones-makeup.svg",
    "alt": "鏡の前で、人物がコットンを頬に当てて化粧を拭き取るイラスト。",
    "caption": "顔につけたメイクを拭き取ったり洗い流したりする take off one's makeup は「化粧を落とす」です。"
  },
  "a-measuring-cup": {
    "src": "images/vocabulary/new/a-measuring-cup.svg",
    "alt": "牛乳が注がれる、目盛りと注ぎ口が付いた取っ手付きカップのイラスト。",
    "caption": "牛乳などの量を目盛りで測る a measuring cup は「計量カップ」です。"
  },
  "out-of-business": {
    "src": "images/vocabulary/new/out-of-business.svg",
    "alt": "パン屋の窓と入口がふさがれ、閉まったままになっている様子のイラスト。",
    "caption": "パン屋の窓と入口がふさがれ、閉まったままになっている場面で、out of business は「廃業して」という意味です。"
  },
  "the-long-way-round": {
    "src": "images/vocabulary/new/the-long-way-round.svg",
    "alt": "湖を横切る近道の橋を通らず、長い周回路を車で進むイラスト。",
    "caption": "目的地へ直接向かうよりも長い道を回ることが the long way round「遠回り」です。"
  },
  "wash-the-car": {
    "src": "images/vocabulary/new/wash-the-car.svg",
    "alt": "車体に水がかかり、人がスポンジでこすっている様子のイラスト。",
    "caption": "車体に水がかかり、人がスポンジでこすっている場面で、wash the car は「車を洗う」という意味です。"
  },
  "throw-away-trash": {
    "src": "images/vocabulary/new/throw-away-trash.svg",
    "alt": "人が口を結んだごみ袋をごみ箱へ放り込んでいる様子のイラスト。",
    "caption": "人が口を結んだごみ袋をごみ箱へ放り込んでいる場面で、throw away trash は「ごみを捨てる」という意味です。"
  },
  "trust-your-feelings": {
    "src": "images/vocabulary/new/trust-your-feelings.svg",
    "alt": "道が分かれるところで、胸に手を当て、自分の気持ちを思い浮かべる人のイラスト。",
    "caption": "どうするか迷ったとき、心からそうしたいと感じる方を信じる trust your feelings は「自分の気持ちを信じる」です。"
  },
  "dial-the-number": {
    "src": "images/vocabulary/new/dial-the-number.svg",
    "alt": "電話画面に並んだ丸いキーを、指で順番に押しているイラスト。",
    "caption": "相手に電話をかけるために番号を順に入力する dial the number は「番号をダイヤルする」です。"
  },
  "let-your-hair-down": {
    "src": "images/vocabulary/new/let-your-hair-down.svg",
    "alt": "集まりで人が両腕を広げ、友人と気兼ねなく踊っている様子のイラスト。",
    "caption": "集まりで人が両腕を広げ、友人と気兼ねなく踊っている場面で、let your hair down は「くつろぐ；羽目を外す」という意味です。"
  },
  "at-a-fast-pace": {
    "src": "images/vocabulary/new/at-a-fast-pace.svg",
    "alt": "二人が次々に箱を受け渡し、短い時間で荷物を仕上げているイラスト。",
    "caption": "次々に手を動かして仕事を進めるように、at a fast pace は「速いペースで」です。"
  },
  "wash-off-ones-makeup": {
    "src": "images/vocabulary/new/wash-off-ones-makeup.svg",
    "alt": "洗面台で人が水を顔につけ、頬の化粧を落としている様子のイラスト。",
    "caption": "洗面台で人が水を顔につけ、頬の化粧を落としている場面で、wash off one's makeup は「化粧を洗い落とす」という意味です。"
  },
  "a-frying-pan": {
    "src": "images/vocabulary/new/a-frying-pan.svg",
    "alt": "長い柄と浅い底のあるフライパンで、油が温められている様子のイラスト。",
    "caption": "長い柄と浅い底のあるフライパンで、油が温められている場面で、a frying pan は「フライパン」という意味です。"
  },
  "go-bankrupt": {
    "src": "images/vocabulary/new/go-bankrupt.svg",
    "alt": "会社の建物の横で業績を表す線が下がり、金庫が空になっている様子のイラスト。",
    "caption": "会社の建物の横で業績を表す線が下がり、金庫が空になっている場面で、go bankrupt は「倒産する」という意味です。"
  },
  "keep-going": {
    "src": "images/vocabulary/new/keep-going.svg",
    "alt": "人が小道の途中を歩き、進行方向に沿って先へ続く矢印がある様子のイラスト。",
    "caption": "人が小道の途中を歩き、進行方向に沿って先へ続く矢印がある場面で、keep going は「そのまま進み続ける」という意味です。"
  },
  "clean-the-balcony": {
    "src": "images/vocabulary/new/clean-the-balcony.svg",
    "alt": "人が手すりのあるバルコニーに出て、床をほうきで掃いている様子のイラスト。",
    "caption": "人が手すりのあるバルコニーに出て、床をほうきで掃いている場面で、clean the balcony は「バルコニーを掃除する」という意味です。"
  },
  "recycle-paper": {
    "src": "images/vocabulary/new/recycle-paper.svg",
    "alt": "使い終えた紙を、リサイクルの印が付いた専用の回収箱に入れるイラスト。",
    "caption": "使い終えた紙を回収して新しい紙の原料にする recycle paper は「紙をリサイクルする」です。"
  },
  "follow-your-heart": {
    "src": "images/vocabulary/new/follow-your-heart.svg",
    "alt": "人が二つの道のうち、ハートが示す音楽の道を選んでいる様子のイラスト。",
    "caption": "人が二つの道のうち、ハートが示す音楽の道を選んでいる場面で、follow your heart は「心のままに行動する」という意味です。"
  },
  "busy-line": {
    "src": "images/vocabulary/new/busy-line.svg",
    "alt": "電話をかけようとした先がすでに別の通話でつながっている様子のイラスト。",
    "caption": "電話をかけようとした先がすでに別の通話でつながっている場面で、busy line は「話し中」という意味です。"
  },
  "have-a-night-in": {
    "src": "images/vocabulary/new/have-a-night-in.svg",
    "alt": "夜、家のソファで人が飲み物を手にテレビを見ている様子のイラスト。",
    "caption": "夜、家のソファで人が飲み物を手にテレビを見ている場面で、have a night in は「家で夜を過ごす」という意味です。"
  },
  "at-a-slow-pace": {
    "src": "images/vocabulary/new/at-a-slow-pace.svg",
    "alt": "公園の小道を二人がゆったり歩き、足元をカタツムリが進むイラスト。",
    "caption": "急がずゆっくり進む場面で使う at a slow pace は「ゆっくりしたペースで」です。"
  },
  "trim-ones-nails": {
    "src": "images/vocabulary/new/trim-ones-nails.svg",
    "alt": "指先に爪切りを当て、伸びた爪を切りそろえるイラスト。",
    "caption": "伸びた爪を爪切りで短く整える trim one's nails は「爪を切る」です。"
  },
  "a-saucepan": {
    "src": "images/vocabulary/new/a-saucepan.svg",
    "alt": "長い柄のついた深めの片手鍋から、沸いた湯の湯気が上がっている様子のイラスト。",
    "caption": "長い柄のついた深めの片手鍋から、沸いた湯の湯気が上がっている場面で、a saucepan は「片手鍋」という意味です。"
  },
  "in-business": {
    "src": "images/vocabulary/new/in-business.svg",
    "alt": "開いた店先で、店員が客に商品を渡している様子のイラスト。",
    "caption": "開いた店先で、店員が客に商品を渡している場面で、in business は「営業して」という意味です。"
  },
  "walk-up-the-hill": {
    "src": "images/vocabulary/new/walk-up-the-hill.svg",
    "alt": "人が斜面に沿って、高い方へ歩いている様子のイラスト。",
    "caption": "人が斜面に沿って、高い方へ歩いている場面で、walk up the hill は「坂を上る」という意味です。"
  },
  "water-the-flowers": {
    "src": "images/vocabulary/new/water-the-flowers.svg",
    "alt": "じょうろから花壇の花へ水滴が降り注ぐ場面のイラスト。",
    "caption": "じょうろから花壇の花へ水滴が降り注ぐ場面です。water the flowers は「花に水をやる」という意味です。"
  },
  "stack-the-chairs": {
    "src": "images/vocabulary/new/stack-the-chairs.svg",
    "alt": "椅子の山にもう一脚を重ねようとしている場面のイラスト。",
    "caption": "椅子の山にもう一脚を重ねようとしている場面です。stack the chairs は「椅子を重ねる」という意味です。"
  },
  "hide-your-feelings": {
    "src": "images/vocabulary/new/hide-your-feelings.svg",
    "alt": "相手には笑顔を見せながら、心の中では悲しい顔をしている人のイラスト。",
    "caption": "本当の気持ちを表情や態度に出さない hide your feelings は「感情を隠す」です。"
  },
  "hang-on-a-second": {
    "src": "images/vocabulary/new/hang-on-a-second.svg",
    "alt": "手のひらを前へ向け、そばに小さな時計が浮かぶ場面のイラスト。",
    "caption": "手のひらを前へ向け、そばに小さな時計が浮かぶ場面です。hang on a second は「ちょっと待って」という意味です。"
  },
  "binge-watch-a-series": {
    "src": "images/vocabulary/new/binge-watch-a-series.svg",
    "alt": "夜の居間で、ソファに座った人が同じテレビシリーズの次の話を続けて見るイラスト。",
    "caption": "同じシリーズの話を次々にまとめて見ることが binge-watch a series「シリーズを一気見する」です。"
  },
  "in-a-loud-voice": {
    "src": "images/vocabulary/new/in-a-loud-voice.svg",
    "alt": "話し手が口を大きく開けて声を出し、離れた人まで振り返るイラスト。",
    "caption": "離れた人にも届くような大きい声で話すとき、in a loud voice は「大声で」です。"
  },
  "clip-ones-nails": {
    "src": "images/vocabulary/new/clip-ones-nails.svg",
    "alt": "指先の爪に爪切りを当て、切った小さな爪が落ちるイラスト。",
    "caption": "爪切りで指先の爪をそろえることが clip one's nails「爪を切る」です。"
  },
  "a-baking-sheet": {
    "src": "images/vocabulary/new/a-baking-sheet.svg",
    "alt": "平らな金属の天板にクッキーの生地を並べるイラスト。",
    "caption": "クッキーを焼く前に並べる平たい金属の板が a baking sheet「天板」です。"
  },
  "corner-the-market": {
    "src": "images/vocabulary/new/corner-the-market.svg",
    "alt": "一つの色の店が街区を囲み、別の店が一軒だけ離れている場面のイラスト。",
    "caption": "一つの色の店が街区を囲み、別の店が一軒だけ離れている場面です。corner the market は「市場を独占する」という意味です。"
  },
  "walk-down-the-street": {
    "src": "images/vocabulary/new/walk-down-the-street.svg",
    "alt": "一人が家並みの前の歩道を歩いている場面のイラスト。",
    "caption": "一人が家並みの前の歩道を歩いている場面です。walk down the street は「通りを歩く」という意味です。"
  },
  "clean-the-cage": {
    "src": "images/vocabulary/new/clean-the-cage.svg",
    "alt": "小鳥を出したかごの底をブラシで掃除する場面のイラスト。",
    "caption": "小鳥を出したかごの底をブラシで掃除する場面です。clean the cage は「かごを掃除する」という意味です。"
  },
  "put-up-a-poster": {
    "src": "images/vocabulary/new/put-up-a-poster.svg",
    "alt": "星と山のポスターの上端をテープで壁に貼る場面のイラスト。",
    "caption": "星と山のポスターの上端をテープで壁に貼る場面です。put up a poster は「ポスターを貼る」という意味です。"
  },
  "show-your-feelings": {
    "src": "images/vocabulary/new/show-your-feelings.svg",
    "alt": "仲間に迎えられた人が笑顔で胸に手を当て、目にうれし涙を浮かべるイラスト。",
    "caption": "うれしさを笑顔や涙で表すように、show your feelings は「感情を表す」です。"
  },
  "put-on-speaker": {
    "src": "images/vocabulary/new/put-on-speaker.svg",
    "alt": "スマートフォンを机に置いてスピーカーのボタンを押すと、そばにいる二人に通話の声が届くイラスト。",
    "caption": "通話の音を周りにも聞こえるようにすることが put on speaker「スピーカーにする」です。"
  },
  "a-good-laugh": {
    "src": "images/vocabulary/new/a-good-laugh.svg",
    "alt": "舞台を見て二人が口を開けて笑い、目に涙を浮かべる場面のイラスト。",
    "caption": "舞台を見て二人が口を開けて笑い、目に涙を浮かべる場面です。a good laugh は「大笑い」という意味です。"
  },
  "in-a-low-voice": {
    "src": "images/vocabulary/new/in-a-low-voice.svg",
    "alt": "静かな図書室で、片方が相手に顔を近づけて小さな声で答えるイラスト。",
    "caption": "近くの相手にそっと答えるように、in a low voice は「小さな声で」です。"
  },
  "put-on-socks": {
    "src": "images/vocabulary/new/put-on-socks.svg",
    "alt": "腰掛けた人が足先に青い靴下を引き上げる場面のイラスト。",
    "caption": "腰掛けた人が足先に青い靴下を引き上げる場面です。put on socks は「靴下をはく」という意味です。"
  },
  "a-kitchen-towel": {
    "src": "images/vocabulary/new/a-kitchen-towel.svg",
    "alt": "木のカウンターに縞模様の台所用タオルが掛かっている場面のイラスト。",
    "caption": "木のカウンターに縞模様の台所用タオルが掛かっている場面です。a kitchen towel は「台所用タオル」という意味です。"
  },
  "brand-new": {
    "src": "images/vocabulary/new/brand-new.svg",
    "alt": "新品のスマートフォンを箱から取り出し、画面の保護フィルムをはがすイラスト。",
    "caption": "箱から取り出したばかりのスマートフォンのように、brand new は「新品の」です。"
  },
  "at-the-corner-of-the-street": {
    "src": "images/vocabulary/new/at-the-corner-of-the-street.svg",
    "alt": "二本の道が交わる角に、ひさしのある店が建っているイラスト。",
    "caption": "道が曲がる場所や交差する場所に店があるとき、at the corner of the street は「通りの角に」です。"
  },
  "take-out-the-pet-waste": {
    "src": "images/vocabulary/new/take-out-the-pet-waste.svg",
    "alt": "口を縛ったペット用の袋を屋外のごみ箱へ運ぶ場面のイラスト。",
    "caption": "口を縛ったペット用の袋を屋外のごみ箱へ運ぶ場面です。take out the pet waste は「ペットの汚物を出す」という意味です。"
  },
  "hang-a-calendar": {
    "src": "images/vocabulary/new/hang-a-calendar.svg",
    "alt": "壁のフックへカレンダーの上部を掛けるイラスト。",
    "caption": "カレンダーを壁のフックに取り付けることが hang a calendar「カレンダーを掛ける」です。"
  },
  "control-your-temper": {
    "src": "images/vocabulary/new/control-your-temper.svg",
    "alt": "怒った顔の人が深呼吸し、落ち着いた表情に戻る場面のイラスト。",
    "caption": "怒った顔の人が深呼吸し、落ち着いた表情に戻る場面です。control your temper は「怒りを抑える」という意味です。"
  },
  "phone-in": {
    "src": "images/vocabulary/new/phone-in.svg",
    "alt": "料理の注文を伝える電話と、厨房で伝票に書き留める店員が並ぶ場面のイラスト。",
    "caption": "料理の注文を伝える電話と、厨房で伝票に書き留める店員が並ぶ場面です。phone in は「電話で知らせる」という意味です。"
  },
  "on-holiday": {
    "src": "images/vocabulary/new/on-holiday.svg",
    "alt": "旅行先の浜辺で、仕事かばんを置いて日傘の下に座る場面のイラスト。",
    "caption": "旅行先の浜辺で、仕事かばんを置いて日傘の下に座る場面です。on holiday は「休暇中で」という意味です。"
  },
  "by-hand": {
    "src": "images/vocabulary/new/by-hand.svg",
    "alt": "二本の編み針を手で動かしてセーターを編む場面のイラスト。",
    "caption": "二本の編み針を手で動かしてセーターを編む場面です。by hand は「手で；手作業で」という意味です。"
  },
  "take-off-ones-socks": {
    "src": "images/vocabulary/new/take-off-ones-socks.svg",
    "alt": "椅子に座った人がつま先から靴下を引き抜く場面のイラスト。",
    "caption": "椅子に座った人がつま先から靴下を引き抜く場面です。take off one's socks は「靴下を脱ぐ」という意味です。"
  },
  "a-pair-of-tongs": {
    "src": "images/vocabulary/new/a-pair-of-tongs.svg",
    "alt": "二本の先端が開く金属のトングでフライパンのソーセージをつかむイラスト。",
    "caption": "二本の腕で食材をはさむ調理道具が a pair of tongs「トング一組」です。"
  },
  "used-goods": {
    "src": "images/vocabulary/new/used-goods.svg",
    "alt": "中古品店の棚に、擦れ跡のあるバッグや使い込まれた本などが値札付きで並ぶイラスト。",
    "caption": "以前に誰かが使ったバッグや本など、使われたことのある商品が used goods「中古品」です。"
  },
  "on-the-other-side": {
    "src": "images/vocabulary/new/on-the-other-side.svg",
    "alt": "道のこちら側に立つ人が、反対側にある銀行を指さすイラスト。",
    "caption": "道を隔てた向こう側に銀行があるようなとき、on the other side は「反対側に」です。"
  },
  "fix-the-gate": {
    "src": "images/vocabulary/new/fix-the-gate.svg",
    "alt": "外れかけた門の蝶番を工具で締め直す場面のイラスト。",
    "caption": "外れかけた門の蝶番を工具で締め直す場面です。fix the gate は「門を直す」という意味です。"
  },
  "keep-the-office-quiet": {
    "src": "images/vocabulary/new/keep-the-office-quiet.svg",
    "alt": "オフィスで働く人が唇に指を当て、静かにするよう合図する場面のイラスト。",
    "caption": "オフィスで働く人が唇に指を当て、静かにするよう合図する場面です。keep the office quiet は「オフィスを静かに保つ」という意味です。"
  },
  "get-along-with": {
    "src": "images/vocabulary/new/get-along-with.svg",
    "alt": "二人が肩を並べて笑顔で同じ本を読んでいる場面のイラスト。",
    "caption": "二人が肩を並べて笑顔で同じ本を読んでいる場面です。get along with は「〜と仲良くする」という意味です。"
  },
  "ring-someone-up": {
    "src": "images/vocabulary/new/ring-someone-up.svg",
    "alt": "二人の間を着信の波が走り、一方が携帯を耳に当てている場面のイラスト。",
    "caption": "二人の間を着信の波が走り、一方が携帯を耳に当てている場面です。ring someone up は「〜に電話する」という意味です。"
  },
  "take-a-holiday": {
    "src": "images/vocabulary/new/take-a-holiday.svg",
    "alt": "休暇の日をカレンダーで選び、旅行かばんを持って出発する場面のイラスト。",
    "caption": "休暇の日をカレンダーで選び、旅行かばんを持って出発する場面です。take a holiday は「休暇を取る」という意味です。"
  },
  "by-heart": {
    "src": "images/vocabulary/new/by-heart.svg",
    "alt": "閉じた楽譜をわきに置き、心に覚えた歌を口ずさむ場面のイラスト。",
    "caption": "閉じた楽譜をわきに置き、心に覚えた歌を口ずさむ場面です。by heart は「暗記して」という意味です。"
  },
  "hang-up-ones-clothes": {
    "src": "images/vocabulary/new/hang-up-ones-clothes.svg",
    "alt": "クローゼットの棒にハンガーでシャツを掛ける場面のイラスト。",
    "caption": "クローゼットの棒にハンガーでシャツを掛ける場面です。hang up one's clothes は「服を掛ける；服をしまう」という意味です。"
  },
  "put-on-the-lid": {
    "src": "images/vocabulary/new/put-on-the-lid.svg",
    "alt": "加熱中の鍋に上からふたをかぶせるイラスト。",
    "caption": "鍋にふたをかぶせる動作が put on the lid「ふたをする」です。"
  },
  "second-hand-shop": {
    "src": "images/vocabulary/new/second-hand-shop.svg",
    "alt": "中古品店の窓に古着と履き込んだ靴が並んでいる場面のイラスト。",
    "caption": "中古品店の窓に古着と履き込んだ靴が並んでいる場面です。second hand shop は「中古品店」という意味です。"
  },
  "right-next-door": {
    "src": "images/vocabulary/new/right-next-door.svg",
    "alt": "住まいのすぐ隣に、パンの看板を出した店の入口があるイラスト。",
    "caption": "家の脇にパン屋がぴったり並ぶようなとき、right next door は「すぐ隣に」です。"
  },
  "paint-the-fence": {
    "src": "images/vocabulary/new/paint-the-fence.svg",
    "alt": "刷毛で木の塀を茶色く塗っている場面のイラスト。",
    "caption": "刷毛で木の塀を茶色く塗っている場面です。paint the fence は「塀を塗る」という意味です。"
  },
  "wear-a-name-tag": {
    "src": "images/vocabulary/new/wear-a-name-tag.svg",
    "alt": "服の胸元に留めた名札が拡大されて見える場面のイラスト。",
    "caption": "服の胸元に留めた名札が拡大されて見える場面です。wear a name tag は「名札を付ける」という意味です。"
  },
  "fall-out-with": {
    "src": "images/vocabulary/new/fall-out-with.svg",
    "alt": "仲のよかった二人が口論し、背を向けて離れる場面のイラスト。",
    "caption": "仲のよかった二人が口論し、背を向けて離れる場面です。fall out with は「〜と仲たがいする」という意味です。"
  },
  "get-through-to": {
    "src": "images/vocabulary/new/get-through-to.svg",
    "alt": "携帯電話の相手への通信が途中で切れている場面のイラスト。",
    "caption": "携帯電話の相手への通信が途中で切れている場面です。get through to は「〜につながる」という意味です。"
  },
  "summer-holiday": {
    "src": "images/vocabulary/new/summer-holiday.svg",
    "alt": "夏の休みを示すカレンダーと海辺の浮き輪が並ぶ場面のイラスト。",
    "caption": "夏の休みを示すカレンダーと海辺の浮き輪が並ぶ場面です。summer holiday は「夏休み」という意味です。"
  },
  "by-accident": {
    "src": "images/vocabulary/new/by-accident.svg",
    "alt": "地図の行き先を探していた人が、曲がり角で思いがけず小さな店を見つけて驚くイラスト。",
    "caption": "探していたわけではないお店にたまたまたどり着くようなとき、by accident は「偶然に」です。"
  },
  "lay-out-clothes": {
    "src": "images/vocabulary/new/lay-out-clothes.svg",
    "alt": "翌日着るシャツとズボンをベッドの上に広げておく場面のイラスト。",
    "caption": "翌日着るシャツとズボンをベッドの上に広げておく場面です。lay out clothes は「服を用意しておく」という意味です。"
  },
  "take-off-the-lid": {
    "src": "images/vocabulary/new/take-off-the-lid.svg",
    "alt": "鍋つかみを使って熱い鍋のふたを持ち上げると、湯気が立つイラスト。",
    "caption": "鍋の上からふたを持ち上げて外す動作が take off the lid「ふたを取る」です。"
  },
  "antique-shop": {
    "src": "images/vocabulary/new/antique-shop.svg",
    "alt": "小さな骨董品店の窓に古い振り子時計と花瓶が並ぶ場面のイラスト。",
    "caption": "小さな骨董品店の窓に古い振り子時計と花瓶が並ぶ場面です。antique shop は「骨董品店」という意味です。"
  },
  "in-the-city-centre": {
    "src": "images/vocabulary/new/in-the-city-centre.svg",
    "alt": "街の通りが集まる中央の建物を地図で指し示す場面のイラスト。",
    "caption": "街の通りが集まる中央の建物を地図で指し示す場面です。in the city centre は「市内中心部に」という意味です。"
  },
  "clean-the-gutter": {
    "src": "images/vocabulary/new/clean-the-gutter.svg",
    "alt": "はしごに上った人が雨どいにたまった落ち葉を取り除く場面のイラスト。",
    "caption": "はしごに上った人が雨どいにたまった落ち葉を取り除く場面です。clean the gutter は「雨どいを掃除する」という意味です。"
  },
  "dress-smartly": {
    "src": "images/vocabulary/new/dress-smartly.svg",
    "alt": "ジャケットとネクタイを整え、きちんと身支度した人が立っている場面のイラスト。",
    "caption": "ジャケットとネクタイを整え、きちんと身支度した人が立っている場面です。dress smartly は「きちんとした服装をする」という意味です。"
  },
  "make-up-with": {
    "src": "images/vocabulary/new/make-up-with.svg",
    "alt": "けんかの後、笑顔に戻った二人が握手する場面のイラスト。",
    "caption": "けんかの後、笑顔に戻った二人が握手する場面です。make up with は「〜と仲直りする」という意味です。"
  },
  "take-a-call": {
    "src": "images/vocabulary/new/take-a-call.svg",
    "alt": "着信があった携帯を手に取り、耳に当てる場面のイラスト。",
    "caption": "着信があった携帯を手に取り、耳に当てる場面です。take a call は「電話に出る」という意味です。"
  },
  "winter-holiday": {
    "src": "images/vocabulary/new/winter-holiday.svg",
    "alt": "雪の積もった家に旅行かばんを持って帰省する場面のイラスト。",
    "caption": "雪の積もった家に旅行かばんを持って帰省する場面です。winter holiday は「冬休み」という意味です。"
  },
  "in-person": {
    "src": "images/vocabulary/new/in-person.svg",
    "alt": "申込者が窓口に出向き、係員に向き合って申込書を手渡すイラスト。",
    "caption": "自分で窓口に行って申請するように、その場で直接会うことが in person「直接会って」です。"
  },
  "set-out-ones-clothes": {
    "src": "images/vocabulary/new/set-out-ones-clothes.svg",
    "alt": "夜のうちに翌朝の上着と靴を椅子の横にそろえて置く場面のイラスト。",
    "caption": "夜のうちに翌朝の上着と靴を椅子の横にそろえて置く場面です。set out one's clothes は「服を用意する」という意味です。"
  },
  "heat-the-pan": {
    "src": "images/vocabulary/new/heat-the-pan.svg",
    "alt": "火にかけた空のフライパンが温まっている場面のイラスト。",
    "caption": "火にかけた空のフライパンが温まっている場面です。heat the pan は「フライパンを温める」という意味です。"
  },
  "charity-shop": {
    "src": "images/vocabulary/new/charity-shop.svg",
    "alt": "古着の入った箱を、ハートの目印がある店へ持ち込む場面のイラスト。",
    "caption": "古着の入った箱を、ハートの目印がある店へ持ち込む場面です。charity shop は「チャリティーショップ」という意味です。"
  },
  "out-of-town": {
    "src": "images/vocabulary/new/out-of-town.svg",
    "alt": "町の家々が途切れた先の広い土地に、工場が建っているイラスト。",
    "caption": "住宅街から離れて工場がある例のように、out of town は「町の外れに」です。人が町を離れて不在のときにも使います。"
  },
  "shovel-the-snow": {
    "src": "images/vocabulary/new/shovel-the-snow.svg",
    "alt": "雪が積もった道をシャベルですくい、脇に雪を寄せる場面のイラスト。",
    "caption": "雪が積もった道をシャベルですくい、脇に雪を寄せる場面です。shovel the snow は「雪かきをする」という意味です。"
  },
  "take-a-lunch-break": {
    "src": "images/vocabulary/new/take-a-lunch-break.svg",
    "alt": "正午に仕事机を離れ、別のテーブルで昼食を取る場面のイラスト。",
    "caption": "正午に仕事机を離れ、別のテーブルで昼食を取る場面です。take a lunch break は「昼休みを取る」という意味です。"
  },
  "have-a-good-relationship": {
    "src": "images/vocabulary/new/have-a-good-relationship.svg",
    "alt": "二人が力を合わせて鉢植えを育て、ハートが浮かぶ場面のイラスト。",
    "caption": "二人が力を合わせて鉢植えを育て、ハートが浮かぶ場面です。have a good relationship は「良い関係を築いている」という意味です。"
  },
  "return-a-call": {
    "src": "images/vocabulary/new/return-a-call.svg",
    "alt": "一度届いた電話を、元の相手に向けてかけ直す場面のイラスト。",
    "caption": "一度届いた電話を、元の相手に向けてかけ直す場面です。return a call は「折り返し電話する」という意味です。"
  },
  "public-holiday": {
    "src": "images/vocabulary/new/public-holiday.svg",
    "alt": "祝日に印を付けたカレンダーの横で、公共の建物が閉まっている場面のイラスト。",
    "caption": "祝日に印を付けたカレンダーの横で、公共の建物が閉まっている場面です。public holiday は「祝日」という意味です。"
  },
  "in-private": {
    "src": "images/vocabulary/new/in-private.svg",
    "alt": "戸を閉めた部屋の中で、二人が向かい合って静かに話すイラスト。",
    "caption": "人に聞かれない部屋などで二人だけで話すとき、in private は「内緒で、個人的に」です。"
  },
  "go-to-the-bathroom": {
    "src": "images/vocabulary/new/go-to-the-bathroom.svg",
    "alt": "廊下からトイレのある部屋へ歩いて向かう場面のイラスト。",
    "caption": "廊下からトイレのある部屋へ歩いて向かう場面です。go to the bathroom は「トイレに行く」という意味です。"
  },
  "bring-to-a-boil": {
    "src": "images/vocabulary/new/bring-to-a-boil.svg",
    "alt": "鍋の水が泡立ち、湯気が立ち上っている場面のイラスト。",
    "caption": "鍋の水が泡立ち、湯気が立ち上っている場面です。bring to a boil は「沸騰させる」という意味です。"
  },
  "chain-of-shops": {
    "src": "images/vocabulary/new/chain-of-shops.svg",
    "alt": "同じひさしと看板の店が三つの場所に並ぶ場面のイラスト。",
    "caption": "同じひさしと看板の店が三つの場所に並ぶ場面です。chain of shops は「店舗チェーン」という意味です。"
  },
  "in-the-middle-of-nowhere": {
    "src": "images/vocabulary/new/in-the-middle-of-nowhere.svg",
    "alt": "山と野原に囲まれた広い場所に、ホテルらしい建物が一軒だけ建つイラスト。",
    "caption": "ほかに建物がほとんどない土地にホテルがぽつんと建つ様子を、in the middle of nowhere「何もない場所に」と表せます。"
  },
  "run-errands": {
    "src": "images/vocabulary/new/run-errands.svg",
    "alt": "買い物袋を持った人が郵便と買い物の用事を順々に済ませる場面のイラスト。",
    "caption": "買い物袋を持った人が郵便と買い物の用事を順々に済ませる場面です。run errands は「用事を済ませる」という意味です。"
  },
  "eat-at-your-desk": {
    "src": "images/vocabulary/new/eat-at-your-desk.svg",
    "alt": "仕事用のパソコンと書類を脇に置き、机で食事をする場面のイラスト。",
    "caption": "仕事用のパソコンと書類を脇に置き、机で食事をする場面です。eat at your desk は「机で食べる」という意味です。"
  },
  "break-up-with": {
    "src": "images/vocabulary/new/break-up-with.svg",
    "alt": "二人の間に割れたハートが落ち、互いに離れる方向を向く場面のイラスト。",
    "caption": "二人の間に割れたハートが落ち、互いに離れる方向を向く場面です。break up with は「〜と別れる」という意味です。"
  },
  "miss-a-call": {
    "src": "images/vocabulary/new/miss-a-call.svg",
    "alt": "持ち主が席を外した間に携帯へ着信が入り、不在の印が出る場面のイラスト。",
    "caption": "持ち主が席を外した間に携帯へ着信が入り、不在の印が出る場面です。miss a call は「電話に出損なう」という意味です。"
  },
  "national-holiday": {
    "src": "images/vocabulary/new/national-holiday.svg",
    "alt": "旗が掲げられた祝日をカレンダーの中に示す場面のイラスト。",
    "caption": "旗が掲げられた祝日をカレンダーの中に示す場面です。national holiday は「国民の祝日」という意味です。"
  },
  "in-secret": {
    "src": "images/vocabulary/new/in-secret.svg",
    "alt": "夜の裏道で、塀の陰に隠れるように二人が落ち合うイラスト。",
    "caption": "周りの人に知られないように会うことが in secret「秘密で」です。"
  },
  "use-the-bathroom": {
    "src": "images/vocabulary/new/use-the-bathroom.svg",
    "alt": "トイレの図が付いたドアを指さし、そばの人に使ってもよいか聞くイラスト。",
    "caption": "室内のトイレを借りたいときなど、use the bathroom は「トイレを使う」です。"
  },
  "reduce-the-heat": {
    "src": "images/vocabulary/new/reduce-the-heat.svg",
    "alt": "コンロのつまみを回して大きな火を小さな火にする場面のイラスト。",
    "caption": "コンロのつまみを回して大きな火を小さな火にする場面です。reduce the heat は「火を弱める」という意味です。"
  },
  "high-street": {
    "src": "images/vocabulary/new/high-street.svg",
    "alt": "店が連なり、買い物客と車が行き交う中心街の大通り場面のイラスト。",
    "caption": "店が連なり、買い物客と車が行き交う中心街の大通り場面です。high street は「目抜き通り」という意味です。"
  },
  "off-the-beaten-track": {
    "src": "images/vocabulary/new/off-the-beaten-track.svg",
    "alt": "車が通る大きな道から小道に入り、山あいの小さな村へ向かうイラスト。",
    "caption": "よく通る道から離れた人里離れた村のように、off the beaten track は「人里離れた」です。"
  },
  "go-to-the-laundromat": {
    "src": "images/vocabulary/new/go-to-the-laundromat.svg",
    "alt": "洗濯物を抱えた人が洗濯機の並ぶコインランドリーへ向かう場面のイラスト。",
    "caption": "洗濯物を抱えた人が洗濯機の並ぶコインランドリーへ向かう場面です。go to the laundromat は「コインランドリーに行く」という意味です。"
  },
  "leave-a-note": {
    "src": "images/vocabulary/new/leave-a-note.svg",
    "alt": "出かける前に書いたメモを玄関の机に残す場面のイラスト。",
    "caption": "出かける前に書いたメモを玄関の机に残す場面です。leave a note は「メモを残す」という意味です。"
  },
  "get-married-to": {
    "src": "images/vocabulary/new/get-married-to.svg",
    "alt": "結婚式の花のアーチの下で、二人が指輪を交換するイラスト。",
    "caption": "結婚式で指輪を交換する二人のように、get married to は「〜と結婚する」です。"
  },
  "leave-a-voice-mail": {
    "src": "images/vocabulary/new/leave-a-voice-mail.svg",
    "alt": "応答のない電話に向かって話し、録音された声が残る場面のイラスト。",
    "caption": "応答のない電話に向かって話し、録音された声が残る場面です。leave a voice mail は「ボイスメールを残す」という意味です。"
  },
  "holiday-resort": {
    "src": "images/vocabulary/new/holiday-resort.svg",
    "alt": "椰子とプールがある海沿いの宿泊施設場面のイラスト。",
    "caption": "椰子とプールがある海沿いの宿泊施設場面です。holiday resort は「リゾート地」という意味です。"
  },
  "in-silence": {
    "src": "images/vocabulary/new/in-silence.svg",
    "alt": "食卓で二人が言葉を交わさず、黙って夕食を食べるイラスト。",
    "caption": "会話をせず黙々と夕食をとるように、in silence は「静かに、黙って」です。"
  },
  "take-a-deep-breath": {
    "src": "images/vocabulary/new/take-a-deep-breath.svg",
    "alt": "目を閉じた人が肩の力を抜いて、鼻から大きく息を吸うイラスト。",
    "caption": "鼻からゆっくりたっぷり空気を吸うように、take a deep breath は「深呼吸する」です。"
  },
  "simmer-for-ten-minutes": {
    "src": "images/vocabulary/new/simmer-for-ten-minutes.svg",
    "alt": "小さな泡が出る鍋を弱火にかけ、短い時間を時計で測る場面のイラスト。",
    "caption": "小さな泡が出る鍋を弱火にかけ、短い時間を時計で測る場面です。simmer for ten minutes は「十分間煮込む」という意味です。"
  },
  "retail-park": {
    "src": "images/vocabulary/new/retail-park.svg",
    "alt": "郊外の広い駐車場を囲むように、大きな小売店がいくつも並ぶイラスト。",
    "caption": "車で出かける大きな店が駐車場の周りに集まる施設が retail park「郊外型商業施設」です。"
  },
  "take-the-scenic-route": {
    "src": "images/vocabulary/new/take-the-scenic-route.svg",
    "alt": "近道とは別に、湖と山の景色が見える曲がり道を車で走るイラスト。",
    "caption": "湖や山を眺めながら走れる道を選ぶことが take the scenic route「景色の良い道を通る」です。"
  },
  "pick-up-the-dry-cleaning": {
    "src": "images/vocabulary/new/pick-up-the-dry-cleaning.svg",
    "alt": "店員からカバーに包まれたクリーニング済みの服を受け取る場面のイラスト。",
    "caption": "店員からカバーに包まれたクリーニング済みの服を受け取る場面です。pick up the dry cleaning は「クリーニングを受け取る」という意味です。"
  },
  "answer-the-door": {
    "src": "images/vocabulary/new/answer-the-door.svg",
    "alt": "玄関のチャイムに気づいた人がドアを開け、外の訪問者を迎えるイラスト。",
    "caption": "呼び鈴が鳴って玄関へ出て、訪問者に応対することが answer the door「玄関に出る」です。"
  },
  "be-close-to": {
    "src": "images/vocabulary/new/be-close-to.svg",
    "alt": "親しいいとこ同士が肩を寄せ合い、ソファで昔の写真を見て笑うイラスト。",
    "caption": "いとこ同士でよく話したり、思い出を一緒に振り返ったりするような間柄が be close to「〜と親しい」です。"
  },
  "call-for-help": {
    "src": "images/vocabulary/new/call-for-help.svg",
    "alt": "倒れた人のそばで携帯電話を使って助けを呼ぶ場面のイラスト。",
    "caption": "倒れた人のそばで携帯電話を使って助けを呼ぶ場面です。call for help は「助けを求めて電話する」という意味です。"
  },
  "holiday-destination": {
    "src": "images/vocabulary/new/holiday-destination.svg",
    "alt": "旅行かばんを持ち、地図で山あいの休暇先を指し示す場面のイラスト。",
    "caption": "旅行かばんを持ち、地図で山あいの休暇先を指し示す場面です。holiday destination は「休暇先」という意味です。"
  },
  "in-a-way": {
    "src": "images/vocabulary/new/in-a-way.svg",
    "alt": "近道の地図を示された人が、徒歩のときなら正しいと認めるイラスト。",
    "caption": "相手の意見が一つの見方では正しいとき、in a way は「ある意味で」です。"
  },
  "stretch-ones-legs": {
    "src": "images/vocabulary/new/stretch-ones-legs.svg",
    "alt": "長く座っていた人がバスを降り、脚を大きく伸ばす場面のイラスト。",
    "caption": "長く座っていた人がバスを降り、脚を大きく伸ばす場面です。stretch one's legs は「体を伸ばす；歩いて体をほぐす」という意味です。"
  },
  "a-pot-of-water": {
    "src": "images/vocabulary/new/a-pot-of-water.svg",
    "alt": "コンロに置いた鍋の中で、たっぷり入った水が沸くイラスト。",
    "caption": "鍋に入った水を沸かすときなど、a pot of water は「鍋一杯の水」です。"
  },
  "shopping-district": {
    "src": "images/vocabulary/new/shopping-district.svg",
    "alt": "複数の通りに店が集まる一角を地図で囲む場面のイラスト。",
    "caption": "複数の通りに店が集まる一角を地図で囲む場面です。shopping district は「商店街」という意味です。"
  },
  "follow-the-river": {
    "src": "images/vocabulary/new/follow-the-river.svg",
    "alt": "川の曲がりに沿う小道を歩く場面のイラスト。",
    "caption": "川の曲がりに沿う小道を歩く場面です。follow the river は「川沿いに進む」という意味です。"
  },
  "drop-off-the-clothes": {
    "src": "images/vocabulary/new/drop-off-the-clothes.svg",
    "alt": "たたんだ服を持って行き、カウンターの店員に預ける場面のイラスト。",
    "caption": "たたんだ服を持って行き、カウンターの店員に預ける場面です。drop off the clothes は「服を預ける」という意味です。"
  },
  "sign-in-at-the-front-desk": {
    "src": "images/vocabulary/new/sign-in-at-the-front-desk.svg",
    "alt": "受付のカウンターに置いた名簿にペンで記入する場面のイラスト。",
    "caption": "受付のカウンターに置いた名簿にペンで記入する場面です。sign in at the front desk は「受付で記名する」という意味です。"
  },
  "care-about": {
    "src": "images/vocabulary/new/care-about.svg",
    "alt": "心配している人が、困った友人にそっと傘を差し出す場面のイラスト。",
    "caption": "心配している人が、困った友人にそっと傘を差し出す場面です。care about は「〜を気にかける」という意味です。"
  },
  "make-a-collect-call": {
    "src": "images/vocabulary/new/make-a-collect-call.svg",
    "alt": "電話を受ける側が料金を払う様子を硬貨と矢印で示す場面のイラスト。",
    "caption": "電話を受ける側が料金を払う様子を硬貨と矢印で示す場面です。make a collect call は「コレクトコールをかける」という意味です。"
  },
  "holiday-season": {
    "src": "images/vocabulary/new/holiday-season.svg",
    "alt": "休暇の時期がまとまって示されたカレンダーと旅行かばん場面のイラスト。",
    "caption": "休暇の時期がまとまって示されたカレンダーと旅行かばん場面です。holiday season は「休暇シーズン」という意味です。"
  },
  "in-some-ways": {
    "src": "images/vocabulary/new/in-some-ways.svg",
    "alt": "手洗いと紙の地図を使っていた頃に比べ、洗濯機やスマートフォンで便利になったことを示すイラスト。",
    "caption": "洗濯や道案内など、いくつかの面で暮らしが楽になったと述べるとき、in some ways は「いくつかの点で」です。"
  },
  "take-a-day-off": {
    "src": "images/vocabulary/new/take-a-day-off.svg",
    "alt": "勤務日の予定から一日だけ外し、その日は家で休む場面のイラスト。",
    "caption": "勤務日の予定から一日だけ外し、その日は家で休む場面です。take a day off は「1日休みを取る」という意味です。"
  },
  "a-deep-saucepan": {
    "src": "images/vocabulary/new/a-deep-saucepan.svg",
    "alt": "深さのある片手鍋を大きく描き、長い持ち手が横へ伸びる場面のイラスト。",
    "caption": "深さのある片手鍋を大きく描き、長い持ち手が横へ伸びる場面です。a deep saucepan は「深い片手鍋」という意味です。"
  },
  "duty-free-shop": {
    "src": "images/vocabulary/new/duty-free-shop.svg",
    "alt": "空港内の売店で、搭乗前の旅行者が商品を買う場面のイラスト。",
    "caption": "空港内の売店で、搭乗前の旅行者が商品を買う場面です。duty free shop は「免税店」という意味です。"
  },
  "go-up-the-stairs": {
    "src": "images/vocabulary/new/go-up-the-stairs.svg",
    "alt": "人が手すりのある階段を下から上へ上がる場面のイラスト。",
    "caption": "人が手すりのある階段を下から上へ上がる場面です。go up the stairs は「階段を上る」という意味です。"
  },
  "recycle-the-bottles": {
    "src": "images/vocabulary/new/recycle-the-bottles.svg",
    "alt": "空になったガラス瓶を、瓶のマークが付いた回収箱へ入れるイラスト。",
    "caption": "使い終えた瓶を分別して資源回収に出すことが recycle the bottles「瓶をリサイクルする」です。"
  },
  "wait-in-the-lobby": {
    "src": "images/vocabulary/new/wait-in-the-lobby.svg",
    "alt": "ロビーのソファに座り、受付の前で順番を待つ場面のイラスト。",
    "caption": "ロビーのソファに座り、受付の前で順番を待つ場面です。wait in the lobby は「ロビーで待つ」という意味です。"
  },
  "share-your-feelings": {
    "src": "images/vocabulary/new/share-your-feelings.svg",
    "alt": "落ち込んだ人が気持ちを話し、そばの人が向き合って耳を傾けるイラスト。",
    "caption": "自分の気持ちを言葉にして相手に伝え、理解し合うことが share your feelings「気持ちを分かち合う」です。"
  },
  "check-your-messages": {
    "src": "images/vocabulary/new/check-your-messages.svg",
    "alt": "スマートフォンを開き、受信した複数のメッセージを読む場面のイラスト。",
    "caption": "スマートフォンを開き、受信した複数のメッセージを読む場面です。check your messages は「メッセージを確認する」という意味です。"
  },
  "book-a-hotel": {
    "src": "images/vocabulary/new/book-a-hotel.svg",
    "alt": "スマートフォンで駅のそばのホテルを選び、宿泊日を予約するイラスト。",
    "caption": "泊まるホテルと日程を決めて予約することが book a hotel「ホテルを予約する」です。"
  },
  "in-a-friendly-way": {
    "src": "images/vocabulary/new/in-a-friendly-way.svg",
    "alt": "出迎えた人が笑顔で手を振り、訪ねてきた二人にあいさつするイラスト。",
    "caption": "相手が歓迎されていると感じるような笑顔や身振りであいさつするとき、in a friendly way は「友好的に」です。"
  },
  "take-the-day-off": {
    "src": "images/vocabulary/new/take-the-day-off.svg",
    "alt": "今日の日付に印を付け、仕事を休んで椅子でくつろぐ場面のイラスト。",
    "caption": "今日の日付に印を付け、仕事を休んで椅子でくつろぐ場面です。take the day off は「その日を休む」という意味です。"
  },
  "drain-the-water": {
    "src": "images/vocabulary/new/drain-the-water.svg",
    "alt": "傾けた鍋の口から流しへ水だけが流れ、野菜が鍋に残るイラスト。",
    "caption": "鍋などから余分な水を流して取り除くことが drain the water「水を切る」です。"
  },
  "price-war": {
    "src": "images/vocabulary/new/price-war.svg",
    "alt": "二軒の店が値札を相次いで下げ、客を取り合う場面のイラスト。",
    "caption": "二軒の店が値札を相次いで下げ、客を取り合う場面です。price war は「価格競争」という意味です。"
  },
  "take-the-lift": {
    "src": "images/vocabulary/new/take-the-lift.svg",
    "alt": "開いているエレベーターへ乗り込み、行き先階のボタンを押すイラスト。",
    "caption": "建物の行き先階へエレベーターを利用することが take the lift「エレベーターに乗る」です。"
  },
  "save-electricity": {
    "src": "images/vocabulary/new/save-electricity.svg",
    "alt": "日が差し込む部屋で、人が照明のスイッチを切るイラスト。",
    "caption": "必要のない照明を消すように、使う電気を減らすことが save electricity「電気を節約する」です。"
  },
  "pick-up-a-package": {
    "src": "images/vocabulary/new/pick-up-a-package.svg",
    "alt": "受け取り窓口で、店員から箱を手渡してもらう場面のイラスト。",
    "caption": "受け取り窓口で、店員から箱を手渡してもらう場面です。pick up a package は「荷物を受け取る」という意味です。"
  },
  "have-a-heart-to-heart": {
    "src": "images/vocabulary/new/have-a-heart-to-heart.svg",
    "alt": "二人が向かい合い、胸の内を打ち明けながら話す場面のイラスト。",
    "caption": "二人が向かい合い、胸の内を打ち明けながら話す場面です。have a heart-to-heart は「腹を割って話す」という意味です。"
  },
  "text-me-later": {
    "src": "images/vocabulary/new/text-me-later.svg",
    "alt": "相手に後でメッセージしてほしいと、スマートフォンと時計で示す場面のイラスト。",
    "caption": "相手に後でメッセージしてほしいと、スマートフォンと時計で示す場面です。text me later は「後でメッセージして」という意味です。"
  },
  "travel-abroad": {
    "src": "images/vocabulary/new/travel-abroad.svg",
    "alt": "飛行機が海を越え、旅行かばんとパスポートを持った人が出発する場面のイラスト。",
    "caption": "飛行機が海を越え、旅行かばんとパスポートを持った人が出発する場面です。travel abroad は「海外旅行する」という意味です。"
  },
  "in-a-strange-way": {
    "src": "images/vocabulary/new/in-a-strange-way.svg",
    "alt": "がたつく机の短い脚に本を挟む工夫を見て、意外に机が水平になったと気づくイラスト。",
    "caption": "やり方は意外なのに結果には納得できるようなとき、in a strange way は「奇妙なことに」です。"
  },
  "call-in-sick": {
    "src": "images/vocabulary/new/call-in-sick.svg",
    "alt": "熱がある人がベッドから職場に電話で欠勤を知らせる場面のイラスト。",
    "caption": "熱がある人がベッドから職場に電話で欠勤を知らせる場面です。call in sick は「病気で欠勤の連絡をする」という意味です。"
  },
  "wash-your-hands": {
    "src": "images/vocabulary/new/wash-your-hands.svg",
    "alt": "蛇口から流れる水で泡の付いた両手を洗う場面のイラスト。",
    "caption": "蛇口から流れる水で泡の付いた両手を洗う場面です。wash your hands は「手を洗う」という意味です。"
  },
  "supply-and-demand": {
    "src": "images/vocabulary/new/supply-and-demand.svg",
    "alt": "売り場に品物が多いときと、品物が少なく買い手が多いときに、値札の硬貨の数が変わるイラスト。",
    "caption": "売り物の量と買いたい人の多さで価格が動くとき、その関係を supply and demand「需要と供給」といいます。"
  },
  "go-through-the-tunnel": {
    "src": "images/vocabulary/new/go-through-the-tunnel.svg",
    "alt": "車が山のトンネルの入口から出口へ抜けていく場面のイラスト。",
    "caption": "車が山のトンネルの入口から出口へ抜けていく場面です。go through the tunnel は「トンネルを通る」という意味です。"
  },
  "save-water": {
    "src": "images/vocabulary/new/save-water.svg",
    "alt": "歯ブラシを口元に当てながら、もう片方の手で蛇口を閉めるイラスト。",
    "caption": "歯を磨く間に蛇口を閉めるように、水の無駄遣いを減らすことが save water「水を節約する」です。"
  },
  "request-a-refund": {
    "src": "images/vocabulary/new/request-a-refund.svg",
    "alt": "買った品とレシートを出して、代金を返してほしいと店員に頼む場面のイラスト。",
    "caption": "買った品とレシートを出して、代金を返してほしいと店員に頼む場面です。request a refund は「返金を求める」という意味です。"
  },
  "open-up-to-someone": {
    "src": "images/vocabulary/new/open-up-to-someone.svg",
    "alt": "一人が胸の気持ちを打ち明け、相手が耳を傾ける場面のイラスト。",
    "caption": "一人が胸の気持ちを打ち明け、相手が耳を傾ける場面です。open up to someone は「誰かに心を開く」という意味です。"
  },
  "keep-your-phone-on": {
    "src": "images/vocabulary/new/keep-your-phone-on.svg",
    "alt": "電源を入れたスマートフォンが着信を待ち受ける場面のイラスト。",
    "caption": "電源を入れたスマートフォンが着信を待ち受ける場面です。keep your phone on は「電話の電源を入れておく」という意味です。"
  },
  "go-on-a-trip": {
    "src": "images/vocabulary/new/go-on-a-trip.svg",
    "alt": "荷物を積んだ車で山へ旅行に出かける場面のイラスト。",
    "caption": "荷物を積んだ車で山へ旅行に出かける場面です。go on a trip は「旅行に行く」という意味です。"
  },
  "with-care": {
    "src": "images/vocabulary/new/with-care.svg",
    "alt": "両手で割れやすい花瓶を包み、注意深く持つ場面のイラスト。",
    "caption": "両手で割れやすい花瓶を包み、注意深く持つ場面です。with care は「注意深く」という意味です。"
  },
  "get-ready-for-work": {
    "src": "images/vocabulary/new/get-ready-for-work.svg",
    "alt": "朝の時計を見ながらネクタイを締め、仕事かばんを用意する場面のイラスト。",
    "caption": "朝の時計を見ながらネクタイを締め、仕事かばんを用意する場面です。get ready for work は「仕事の準備をする」という意味です。"
  },
  "tie-an-apron": {
    "src": "images/vocabulary/new/tie-an-apron.svg",
    "alt": "エプロンのひもを腰の後ろで蝶結びにするイラスト。",
    "caption": "エプロンがずれないように腰でひもを結ぶことが tie an apron「エプロンを結ぶ」です。"
  },
  "market-price": {
    "src": "images/vocabulary/new/market-price.svg",
    "alt": "市場の複数の売り場に並ぶ商品と、その値札を見る場面のイラスト。",
    "caption": "市場の複数の売り場に並ぶ商品と、その値札を見る場面です。market price は「市場価格」という意味です。"
  },
  "at-the-top-of-the-hill": {
    "src": "images/vocabulary/new/at-the-top-of-the-hill.svg",
    "alt": "丘の斜面を上った一番高い場所に教会が建つイラスト。",
    "caption": "教会が斜面の一番高い場所にあるとき、at the top of the hill は「丘の上に」です。"
  },
  "keep-the-noise-down": {
    "src": "images/vocabulary/new/keep-the-noise-down.svg",
    "alt": "夜、そばの人が眠っているので音楽の音量を下げるイラスト。",
    "caption": "寝ている人などの迷惑にならないよう音を抑えるとき、keep the noise down は「音を小さくする」です。"
  },
  "check-the-inventory": {
    "src": "images/vocabulary/new/check-the-inventory.svg",
    "alt": "棚に並んだ箱の数を見ながら、担当者が在庫表にチェックを入れるイラスト。",
    "caption": "棚に残っている品物の数を在庫表と照らし合わせることが check the inventory「在庫を確認する」です。"
  },
  "keep-a-secret": {
    "src": "images/vocabulary/new/keep-a-secret.svg",
    "alt": "相手から内緒の話を聞いた人が、ほかの人には話さないと約束するイラスト。",
    "caption": "聞いた内緒の話をほかの人に漏らさないことが keep a secret「秘密を守る」です。"
  },
  "you-sound-tired": {
    "src": "images/vocabulary/new/you-sound-tired.svg",
    "alt": "電話越しに疲れている声を聞き、相手を気遣う場面のイラスト。",
    "caption": "電話越しに疲れている声を聞き、相手を気遣う場面です。you sound tired は「疲れているように聞こえる」という意味です。"
  },
  "guided-tour": {
    "src": "images/vocabulary/new/guided-tour.svg",
    "alt": "旗を持ったガイドが観光客を案内し、建物を指し示す場面のイラスト。",
    "caption": "旗を持ったガイドが観光客を案内し、建物を指し示す場面です。guided tour は「ガイド付きツアー」という意味です。"
  },
  "with-pleasure": {
    "src": "images/vocabulary/new/with-pleasure.svg",
    "alt": "頼まれた荷物を、笑顔で喜んで引き受ける場面のイラスト。",
    "caption": "頼まれた荷物を、笑顔で喜んで引き受ける場面です。with pleasure は「喜んで」という意味です。"
  },
  "get-ready-for-bed": {
    "src": "images/vocabulary/new/get-ready-for-bed.svg",
    "alt": "夜、パジャマに着替えてベッドへ行く準備をする場面のイラスト。",
    "caption": "夜、パジャマに着替えてベッドへ行く準備をする場面です。get ready for bed は「寝る準備をする」という意味です。"
  },
  "turn-on-the-stove": {
    "src": "images/vocabulary/new/turn-on-the-stove.svg",
    "alt": "コンロのつまみを回して、手前のバーナーに青い火をつけるイラスト。",
    "caption": "つまみを操作してコンロに火をつけることが turn on the stove「コンロの火をつける」です。"
  },
  "fixed-price": {
    "src": "images/vocabulary/new/fixed-price.svg",
    "alt": "商品に付けた値札が鍵で固定され、値段が決まっている場面のイラスト。",
    "caption": "商品に付けた値札が鍵で固定され、値段が決まっている場面です。fixed price は「定価」という意味です。"
  },
  "drive-past-the-museum": {
    "src": "images/vocabulary/new/drive-past-the-museum.svg",
    "alt": "車が柱のある博物館の前を通り過ぎる場面のイラスト。",
    "caption": "車が柱のある博物館の前を通り過ぎる場面です。drive past the museum は「博物館の前を通り過ぎる」という意味です。"
  },
  "turn-down-the-music": {
    "src": "images/vocabulary/new/turn-down-the-music.svg",
    "alt": "音楽を流すスピーカーの音量つまみを下げる場面のイラスト。",
    "caption": "音楽を流すスピーカーの音量つまみを下げる場面です。turn down the music は「音楽を小さくする」という意味です。"
  },
  "have-a-meeting": {
    "src": "images/vocabulary/new/have-a-meeting.svg",
    "alt": "時計が十時を指す部屋で同僚が資料を囲んで話し合うイラスト。",
    "caption": "時計が十時を指す部屋で同僚が資料を囲んで話し合う場面です。have a meeting は「会議をする」という意味です。"
  },
  "tell-a-lie": {
    "src": "images/vocabulary/new/tell-a-lie.svg",
    "alt": "割れた鉢のそばで、ボールを背に隠した子どもが、母親に猫のせいだと話す場面のイラスト。",
    "caption": "自分が割ったのに猫のせいにするように、tell a lie は「嘘をつく」です。"
  },
  "a-bad-connection": {
    "src": "images/vocabulary/new/a-bad-connection.svg",
    "alt": "通話中の人が耳を傾け、スマートフォンの弱い電波表示と途中で途切れた音の波が示されているイラスト。",
    "caption": "相手の声が途切れるほど電波が弱いとき、a bad connection は「電波が悪い」という状況を表します。"
  },
  "package-tour": {
    "src": "images/vocabulary/new/package-tour.svg",
    "alt": "航空券、ホテル、食事が一つの旅行プランにまとまっているイラスト。",
    "caption": "航空券、ホテル、食事が一つの旅行プランにまとまっている場面です。package tour は「パック旅行」という意味です。"
  },
  "with-difficulty": {
    "src": "images/vocabulary/new/with-difficulty.svg",
    "alt": "険しい丘の斜面を、汗をかいた人が上半身を前に傾け、杖と片足で踏ん張って登っているイラスト。",
    "caption": "斜面を踏ん張って登る人のように、with difficulty は「苦労して」という意味です。"
  },
  "get-ready-for-school": {
    "src": "images/vocabulary/new/get-ready-for-school.svg",
    "alt": "ランドセルに教科書を入れて登校の準備をする子どもがいるイラスト。",
    "caption": "ランドセルに教科書を入れて登校の準備をする子どもがいる場面です。get ready for school は「学校の準備をする」という意味です。"
  },
  "turn-off-the-heat": {
    "src": "images/vocabulary/new/turn-off-the-heat.svg",
    "alt": "沸騰した鍋を載せたコンロのつまみを回して火を止めるイラスト。",
    "caption": "沸騰した鍋を載せたコンロのつまみを回して火を止める場面です。turn off the heat は「火を消す」という意味です。"
  },
  "price-is-negotiable": {
    "src": "images/vocabulary/new/price-is-negotiable.svg",
    "alt": "値札を挟んで売り手と買い手が現金での金額を話し合うイラスト。",
    "caption": "値札を挟んで売り手と買い手が現金での金額を話し合う場面です。price is negotiable は「価格は交渉可能」という意味です。"
  },
  "the-way-to-the-airport": {
    "src": "images/vocabulary/new/the-way-to-the-airport.svg",
    "alt": "地図の曲がり角をたどると飛行機のいる空港に着くイラスト。",
    "caption": "地図の曲がり角をたどると飛行機のいる空港に着く場面です。the way to the airport は「空港への道」という意味です。"
  },
  "tidy-up-after-yourself": {
    "src": "images/vocabulary/new/tidy-up-after-yourself.svg",
    "alt": "使った食器をテーブルから流しへ運び、自分の後を片づけるイラスト。",
    "caption": "使った食器をテーブルから流しへ運び、自分の後を片づける場面です。tidy up after yourself は「自分の後を片づける」という意味です。"
  },
  "hold-a-meeting": {
    "src": "images/vocabulary/new/hold-a-meeting.svg",
    "alt": "カレンダーで示した曜日に主催者が同僚を集めて会議を開くイラスト。",
    "caption": "カレンダーで示した曜日に主催者が同僚を集めて会議を開く場面です。hold a meeting は「会議を開く」という意味です。"
  },
  "tell-the-truth": {
    "src": "images/vocabulary/new/tell-the-truth.svg",
    "alt": "割れた植木鉢の横で、子どもが持っているボールを見せ、鉢に当てたことを母親に話す場面のイラスト。",
    "caption": "失敗を隠さずに起きたことを話すように、tell the truth は「真実を話す」です。"
  },
  "call-the-wrong-person": {
    "src": "images/vocabulary/new/call-the-wrong-person.svg",
    "alt": "電話をかけた先に、かけるつもりだった人とは別の人が出るイラスト。",
    "caption": "電話をかけた先に、かけるつもりだった人とは別の人が出る場面です。call the wrong person は「間違った人に電話する」という意味です。"
  },
  "tourist-spot": {
    "src": "images/vocabulary/new/tourist-spot.svg",
    "alt": "カメラを手にした観光客が名所の塔を見物するイラスト。",
    "caption": "カメラを手にした観光客が名所の塔を見物する場面です。tourist spot は「観光地」という意味です。"
  },
  "with-ease": {
    "src": "images/vocabulary/new/with-ease.svg",
    "alt": "難しい試験にも余裕の笑顔で合格するイラスト。",
    "caption": "難しい試験にも余裕の笑顔で合格する場面です。with ease は「楽々と」という意味です。"
  },
  "get-ready-to-go": {
    "src": "images/vocabulary/new/get-ready-to-go.svg",
    "alt": "玄関で上着を羽織り、外出用のかばんを手に取るイラスト。",
    "caption": "玄関で上着を羽織り、外出用のかばんを手に取る場面です。get ready to go は「出かける準備をする」という意味です。"
  },
  "clean-the-kitchen": {
    "src": "images/vocabulary/new/clean-the-kitchen.svg",
    "alt": "流しのそばの調理台を布できれいに拭くイラスト。",
    "caption": "流しのそばの調理台を布できれいに拭く場面です。clean the kitchen は「台所を掃除する」という意味です。"
  },
  "haggle-over-the-price": {
    "src": "images/vocabulary/new/haggle-over-the-price.svg",
    "alt": "市場の店先で客と店員が別々の金額を提示するイラスト。",
    "caption": "市場の店先で客と店員が別々の金額を提示する場面です。haggle over the price は「値段を交渉する」という意味です。"
  },
  "a-map-of-the-city": {
    "src": "images/vocabulary/new/a-map-of-the-city.svg",
    "alt": "川と橋、街路、公園が描かれた折り畳みの地図を手で広げているイラスト。",
    "caption": "川や街路を見ながら市内の場所を探せる図が a map of the city「市内地図」です。"
  },
  "clean-up-after-the-party": {
    "src": "images/vocabulary/new/clean-up-after-the-party.svg",
    "alt": "風船が残る部屋からパーティーの皿や紙くずを片づけるイラスト。",
    "caption": "風船が残る部屋からパーティーの皿や紙くずを片づける場面です。clean up after the party は「パーティーの後片づけをする」という意味です。"
  },
  "attend-a-meeting": {
    "src": "images/vocabulary/new/attend-a-meeting.svg",
    "alt": "オンライン会議の画面に全員が顔をそろえるイラスト。",
    "caption": "オンライン会議の画面に全員が顔をそろえる場面です。attend a meeting は「会議に出席する」という意味です。"
  },
  "be-honest-with": {
    "src": "images/vocabulary/new/be-honest-with.svg",
    "alt": "鏡に映る自分と向き合う人が、胸に手を当て、思い浮かべた気持ちをハートで示すイラスト。",
    "caption": "自分の本当の気持ちを認めるように、be honest with は「〜に正直である」という意味です。"
  },
  "reach-someone-by-phone": {
    "src": "images/vocabulary/new/reach-someone-by-phone.svg",
    "alt": "電話をかけた相手が応答し、二人で話せるようになるイラスト。",
    "caption": "電話をかけた相手が応答し、二人で話せるようになる場面です。reach someone by phone は「〜に電話で連絡がつく」という意味です。"
  },
  "round-trip": {
    "src": "images/vocabulary/new/round-trip.svg",
    "alt": "同じ二つの空港の間を行って戻る経路を示すイラスト。",
    "caption": "同じ二つの空港の間を行って戻る経路を示す場面です。round trip は「往復」という意味です。"
  },
  "without-delay": {
    "src": "images/vocabulary/new/without-delay.svg",
    "alt": "届いた封筒の横で、時計の針が少ししか進まないうちに、ペンを取って返事を書き始めた手のイラスト。",
    "caption": "手紙を受け取ってすぐ返事を書くように、without delay は「直ちに」「遅らせずに」という意味です。"
  },
  "be-ready-to-go": {
    "src": "images/vocabulary/new/be-ready-to-go.svg",
    "alt": "靴もかばんもそろえ、開いた玄関ですぐ出発できるイラスト。",
    "caption": "靴もかばんもそろえ、開いた玄関ですぐ出発できる場面です。be ready to go は「出かける準備ができている」という意味です。"
  },
  "wipe-the-table": {
    "src": "images/vocabulary/new/wipe-the-table.svg",
    "alt": "皿を置く前に、布を手で押さえて、食卓に散らばったパンくずを拭き取っているイラスト。",
    "caption": "食事の前に布で食卓をきれいにするのが wipe the table「テーブルを拭く」です。"
  },
  "knock-down-the-price": {
    "src": "images/vocabulary/new/knock-down-the-price.svg",
    "alt": "交渉後に硬貨が減った値札に取り替えるイラスト。",
    "caption": "交渉後に硬貨が減った値札に取り替える場面です。knock down the price は「値段を下げさせる」という意味です。"
  },
  "look-at-the-map": {
    "src": "images/vocabulary/new/look-at-the-map.svg",
    "alt": "二人が紙の地図を広げて一緒に道順を確かめるイラスト。",
    "caption": "二人が紙の地図を広げて一緒に道順を確かめる場面です。look at the map は「地図を見る」という意味です。"
  },
  "prepare-for-guests": {
    "src": "images/vocabulary/new/prepare-for-guests.svg",
    "alt": "客が来る前にテーブルの皿やカップをそろえるイラスト。",
    "caption": "客が来る前にテーブルの皿やカップをそろえる場面です。prepare for guests は「客の準備をする」という意味です。"
  },
  "join-a-meeting": {
    "src": "images/vocabulary/new/join-a-meeting.svg",
    "alt": "参加者がオンライン会議の参加ボタンを押すイラスト。",
    "caption": "参加者がオンライン会議の参加ボタンを押す場面です。join a meeting は「会議に参加する」という意味です。"
  },
  "feel-sorry-for": {
    "src": "images/vocabulary/new/feel-sorry-for.svg",
    "alt": "雨の中で震える犬を気の毒に思い、傘を差しかけるイラスト。",
    "caption": "雨の中で震える犬を気の毒に思い、傘を差しかける場面です。feel sorry for は「〜を気の毒に思う」という意味です。"
  },
  "answer-with-a-greeting": {
    "src": "images/vocabulary/new/answer-with-a-greeting.svg",
    "alt": "机の電話を取った人が笑顔で受話器に話しかけ、あいさつの吹き出しに手を振る姿が描かれたイラスト。",
    "caption": "電話に出て、まず相手にあいさつするように、answer with a greeting は「あいさつで応答する」です。"
  },
  "see-the-sights": {
    "src": "images/vocabulary/new/see-the-sights.svg",
    "alt": "街を訪れた二人が展望台から川に架かる橋や時計塔を見渡し、カメラを向けるイラスト。",
    "caption": "旅行先で橋や時計塔などの名所を見て回るのが see the sights「名所を見物する」です。"
  },
  "at-full-speed": {
    "src": "images/vocabulary/new/at-full-speed.svg",
    "alt": "道路を駆け抜ける車の後ろに長いスピード線が伸び、速度計の針が目盛りの上限近くを指すイラスト。",
    "caption": "車が出せる限りの速さで走るときの at full speed は「全速力で」です。"
  },
  "be-about-to-leave": {
    "src": "images/vocabulary/new/be-about-to-leave.svg",
    "alt": "外へ開いた玄関で、かばんを手にした人が片足を敷居の向こうへ踏み出そうとしているイラスト。",
    "caption": "玄関であと一歩で外に出るところを表す be about to leave は「出かけようとしている」です。"
  },
  "chop-an-onion": {
    "src": "images/vocabulary/new/chop-an-onion.svg",
    "alt": "まな板の上で、紫玉ねぎの半分を包丁で刻み、小さくなった玉ねぎが隣にたまっているイラスト。",
    "caption": "玉ねぎを包丁で小さく刻む動きが chop an onion「玉ねぎを刻む」です。"
  },
  "throw-in": {
    "src": "images/vocabulary/new/throw-in.svg",
    "alt": "購入した携帯に無料のケースがおまけで付くイラスト。",
    "caption": "購入した携帯に無料のケースがおまけで付く場面です。throw in は「おまけに付ける」という意味です。"
  },
  "mark-it-on-the-map": {
    "src": "images/vocabulary/new/mark-it-on-the-map.svg",
    "alt": "折り畳み地図を広げ、ペン先で目的地に赤い丸を描いているイラスト。",
    "caption": "行き先が分かるよう地図の上に印を描くのが mark it on the map「地図に印を付ける」です。"
  },
  "host-a-dinner-party": {
    "src": "images/vocabulary/new/host-a-dinner-party.svg",
    "alt": "夜に自宅で客を迎え、食事を振る舞うイラスト。",
    "caption": "夜に自宅で客を迎え、食事を振る舞う場面です。host a dinner party は「ディナーパーティーを開く」という意味です。"
  },
  "schedule-a-meeting": {
    "src": "images/vocabulary/new/schedule-a-meeting.svg",
    "alt": "カレンダーの金曜日に会議の予定を入れるイラスト。",
    "caption": "カレンダーの金曜日に会議の予定を入れる場面です。schedule a meeting は「会議を予定する」という意味です。"
  },
  "apologize-for": {
    "src": "images/vocabulary/new/apologize-for.svg",
    "alt": "待たせてしまった相手に時計を示しながら頭を下げて謝るイラスト。",
    "caption": "待たせてしまった相手に時計を示しながら頭を下げて謝る場面です。apologize for は「〜について謝る」という意味です。"
  },
  "give-a-ring": {
    "src": "images/vocabulary/new/give-a-ring.svg",
    "alt": "目的地に着いた人が携帯で電話をかけるイラスト。",
    "caption": "目的地に着いた人が携帯で電話をかける場面です。give a ring は「電話する」という意味です。"
  },
  "take-a-tour": {
    "src": "images/vocabulary/new/take-a-tour.svg",
    "alt": "ガイドが博物館で展示を指し、来館者が一団で見学するイラスト。",
    "caption": "ガイドが博物館で展示を指し、来館者が一団で見学する場面です。take a tour は「ツアーに参加する」という意味です。"
  },
  "at-a-loss": {
    "src": "images/vocabulary/new/at-a-loss.svg",
    "alt": "マイクの前で言葉に詰まった人が両手を広げ、点だけが並ぶ吹き出しを前に二人の聞き手が待っているイラスト。",
    "caption": "突然尋ねられて何と言えばいいか分からないように、at a loss は「途方に暮れて」という意味です。"
  },
  "run-out-of-time": {
    "src": "images/vocabulary/new/run-out-of-time.svg",
    "alt": "砂がすべて落ちた砂時計のそばに未完了の書類が残るイラスト。",
    "caption": "砂がすべて落ちた砂時計のそばに未完了の書類が残る場面です。run out of time は「時間がなくなる」という意味です。"
  },
  "cut-into-pieces": {
    "src": "images/vocabulary/new/cut-into-pieces.svg",
    "alt": "長いパンを包丁で切り分け、いくつかの小さな切れがまな板に並んでいるイラスト。",
    "caption": "一つのものをいくつかの部分に切り分けるのが cut into pieces「小さく切る」です。"
  },
  "at-a-discount": {
    "src": "images/vocabulary/new/at-a-discount.svg",
    "alt": "値札の金額が下がり、少ない硬貨で買えるようになるイラスト。",
    "caption": "値札の金額が下がり、少ない硬貨で買えるようになる場面です。at a discount は「割引で」という意味です。"
  },
  "ask-a-local": {
    "src": "images/vocabulary/new/ask-a-local.svg",
    "alt": "旅行かばんを持った人が道端の青果店で地元の店員に地図を見せ、店員が行き先を指すイラスト。",
    "caption": "その土地に住む人に道や情報を尋ねることを ask a local「地元の人に聞く」といいます。"
  },
  "invite-the-neighbors": {
    "src": "images/vocabulary/new/invite-the-neighbors.svg",
    "alt": "隣家の住人に声をかけ、自宅でお茶を飲もうと招くイラスト。",
    "caption": "隣家の住人に声をかけ、自宅でお茶を飲もうと招く場面です。invite the neighbors は「近所の人を招く」という意味です。"
  },
  "cancel-a-meeting": {
    "src": "images/vocabulary/new/cancel-a-meeting.svg",
    "alt": "会議を示す予定日に取り消しの印がつくイラスト。",
    "caption": "会議を示す予定日に取り消しの印がつく場面です。cancel a meeting は「会議を中止する」という意味です。"
  },
  "forgive-someone": {
    "src": "images/vocabulary/new/forgive-someone.svg",
    "alt": "落として割れたカップを挟み、謝る人に相手がうなずき、安心させるよう肩に手を置くイラスト。",
    "caption": "謝った相手を責め続けないと決めることが forgive someone「誰かを許す」です。"
  },
  "hang-up-on-someone": {
    "src": "images/vocabulary/new/hang-up-on-someone.svg",
    "alt": "片方が通話を切り、もう片方が驚いて携帯を見るイラスト。",
    "caption": "片方が通話を切り、もう片方が驚いて携帯を見る場面です。hang up on someone は「〜の電話を一方的に切る」という意味です。"
  },
  "stay-with-friends": {
    "src": "images/vocabulary/new/stay-with-friends.svg",
    "alt": "夜に友達の家に到着し、かばんを持って迎えてもらうイラスト。",
    "caption": "夜に友達の家に到着し、かばんを持って迎えてもらう場面です。stay with friends は「友達の家に泊まる」という意味です。"
  },
  "at-ease": {
    "src": "images/vocabulary/new/at-ease.svg",
    "alt": "ソファにもたれてゆったり座った人が、笑顔で温かい飲み物を手にしているイラスト。",
    "caption": "安心して肩の力を抜いている状態を at ease「くつろいで」といいます。"
  },
  "be-short-of-time": {
    "src": "images/vocabulary/new/be-short-of-time.svg",
    "alt": "残り時間がわずかな時計の前で、こなす仕事がまだいくつもあるイラスト。",
    "caption": "残り時間がわずかな時計の前で、こなす仕事がまだいくつもある場面です。be short of time は「時間が足りない」という意味です。"
  },
  "slice-the-bread": {
    "src": "images/vocabulary/new/slice-the-bread.svg",
    "alt": "まな板の上で食パンを包丁で薄く切り分けるイラスト。",
    "caption": "まな板の上で食パンを包丁で薄く切り分ける場面です。slice the bread は「パンを薄く切る」という意味です。"
  },
  "sell-at-a-loss": {
    "src": "images/vocabulary/new/sell-at-a-loss.svg",
    "alt": "買ったときの硬貨が多い自転車を、売るときには少ない硬貨と引き換えに渡す場面のイラスト。",
    "caption": "仕入れや購入にかかった額より安く手放すのが sell at a loss「損して売る」です。"
  },
  "book-a-room": {
    "src": "images/vocabulary/new/book-a-room.svg",
    "alt": "ホテルのベッドと二晩の予定を選んで予約するイラスト。",
    "caption": "ホテルのベッドと二晩の予定を選んで予約する場面です。book a room は「部屋を予約する」という意味です。"
  },
  "have-guests-over": {
    "src": "images/vocabulary/new/have-guests-over.svg",
    "alt": "自宅の玄関を開け、訪ねてきた客を中へ迎えるイラスト。",
    "caption": "自宅の玄関を開け、訪ねてきた客を中へ迎える場面です。have guests over は「客を招く」という意味です。"
  },
  "postpone-a-meeting": {
    "src": "images/vocabulary/new/postpone-a-meeting.svg",
    "alt": "会議の予定がカレンダーの先の日へ移るイラスト。",
    "caption": "会議の予定がカレンダーの先の日へ移る場面です。postpone a meeting は「会議を延期する」という意味です。"
  },
  "be-kind-to": {
    "src": "images/vocabulary/new/be-kind-to.svg",
    "alt": "子どもがしゃがんで犬に水を出し、犬がその皿に顔を近づけているイラスト。",
    "caption": "動物にも思いやりをもって接するように、be kind to は「〜に親切である」という意味です。"
  },
  "put-someone-on-hold": {
    "src": "images/vocabulary/new/put-someone-on-hold.svg",
    "alt": "電話の相手を待たせたまま通話を保留にするイラスト。",
    "caption": "電話の相手を待たせたまま通話を保留にする場面です。put someone on hold は「〜を保留にする」という意味です。"
  },
  "board-a-plane": {
    "src": "images/vocabulary/new/board-a-plane.svg",
    "alt": "手荷物を持った乗客がタラップを上って飛行機に入るイラスト。",
    "caption": "手荷物を持った乗客がタラップを上って飛行機に入る場面です。board a plane は「飛行機に搭乗する」という意味です。"
  },
  "at-first-sight": {
    "src": "images/vocabulary/new/at-first-sight.svg",
    "alt": "家が目に入った瞬間に気に入るイラスト。",
    "caption": "家が目に入った瞬間に気に入る場面です。at first sight は「一目で」という意味です。"
  },
  "on-the-way-to-work": {
    "src": "images/vocabulary/new/on-the-way-to-work.svg",
    "alt": "職場へ向かう途中で店に立ち寄りコーヒーを買うイラスト。",
    "caption": "職場へ向かう途中で店に立ち寄りコーヒーを買う場面です。on the way to work は「仕事に行く途中で」という意味です。"
  },
  "dice-the-carrots": {
    "src": "images/vocabulary/new/dice-the-carrots.svg",
    "alt": "まな板のにんじんを包丁で小さな立方体に切るイラスト。",
    "caption": "まな板のにんじんを包丁で小さな立方体に切る場面です。dice the carrots は「にんじんをさいの目に切る」という意味です。"
  },
  "make-a-profit": {
    "src": "images/vocabulary/new/make-a-profit.svg",
    "alt": "屋台の売上から費用を引いても硬貨が手元に残るイラスト。",
    "caption": "屋台の売上から費用を引いても硬貨が手元に残る場面です。make a profit は「利益を出す」という意味です。"
  },
  "check-into-a-hotel": {
    "src": "images/vocabulary/new/check-into-a-hotel.svg",
    "alt": "スーツケースを持った宿泊客が、ホテルの受付で鍵を受け取っているイラスト。",
    "caption": "到着した宿で受付の手続きをすることを check into a hotel「ホテルにチェックインする」といいます。"
  },
  "stay-the-night": {
    "src": "images/vocabulary/new/stay-the-night.svg",
    "alt": "月が見える部屋で、家の人が来客を案内し、枕と毛布を用意したベッドを示すイラスト。",
    "caption": "帰らずその場所で一晩を過ごすことを stay the night「泊まる」といいます。"
  },
  "reschedule-a-meeting": {
    "src": "images/vocabulary/new/reschedule-a-meeting.svg",
    "alt": "会議を別の日に設定し直して新しい予定を確定するイラスト。",
    "caption": "会議を別の日に設定し直して新しい予定を確定する場面です。reschedule a meeting は「会議の日程を変更する」という意味です。"
  },
  "be-mean-to": {
    "src": "images/vocabulary/new/be-mean-to.svg",
    "alt": "一人の子どもが妹のぬいぐるみを手の届かない所に掲げ、妹が悲しそうに手を伸ばしているイラスト。",
    "caption": "相手をわざと困らせるような態度を取ることを be mean to「〜に意地悪である」といいます。"
  },
  "call-ahead": {
    "src": "images/vocabulary/new/call-ahead.svg",
    "alt": "店に出かけるより先に電話で来店を知らせるイラスト。",
    "caption": "店に出かけるより先に電話で来店を知らせる場面です。call ahead は「前もって電話する」という意味です。"
  },
  "delay-a-flight": {
    "src": "images/vocabulary/new/delay-a-flight.svg",
    "alt": "雪で出発できない飛行機の時刻が後ろにずれるイラスト。",
    "caption": "雪で出発できない飛行機の時刻が後ろにずれる場面です。delay a flight は「飛行機を遅らせる」という意味です。"
  },
  "by-air": {
    "src": "images/vocabulary/new/by-air.svg",
    "alt": "小包のそばから点線が伸び、空港を飛び立った貨物機へつながっているイラスト。",
    "caption": "飛行機を使って荷物を届ける方法を by air「空路で」といいます。"
  },
  "on-the-way-home": {
    "src": "images/vocabulary/new/on-the-way-home.svg",
    "alt": "家へ続く道を歩きながら、人が電話をかけている様子のイラスト。",
    "caption": "on the way home は「家に帰る途中で」。この図は、帰宅する途中を表す場面を表しています。"
  },
  "mince-the-garlic": {
    "src": "images/vocabulary/new/mince-the-garlic.svg",
    "alt": "まな板に置いたにんにくを包丁でみじん切りにし、手前に細かな粒が積み上がっているイラスト。",
    "caption": "にんにくを細かい粒になるまで刻む動作が mince the garlic「にんにくをみじん切りにする」です。"
  },
  "make-a-loss": {
    "src": "images/vocabulary/new/make-a-loss.svg",
    "alt": "客のいない店と帳簿を並べ、支出の硬貨が売上の硬貨より多く、赤い折れ線が下がっているイラスト。",
    "caption": "売上で費用をまかなえず差し引きがマイナスになることが make a loss「損をする」です。"
  },
  "check-out-of-the-hotel": {
    "src": "images/vocabulary/new/check-out-of-the-hotel.svg",
    "alt": "早朝のホテルの受付で、かばんを持った宿泊客が鍵を返し、係員が精算済みの明細を渡すイラスト。",
    "caption": "宿を出る前に精算して鍵を返す手続きが check out of the hotel「ホテルをチェックアウトする」です。"
  },
  "sleep-over": {
    "src": "images/vocabulary/new/sleep-over.svg",
    "alt": "友人が泊まり用のかばんを持って来て、二人分のベッドが並んでいる様子のイラスト。",
    "caption": "sleep over は「泊まりに来る」。この図は、友人の家などに泊まる場面を表しています。"
  },
  "run-a-meeting": {
    "src": "images/vocabulary/new/run-a-meeting.svg",
    "alt": "会議の進行役が議題の紙を指しながら参加者に話している様子のイラスト。",
    "caption": "run a meeting は「会議を進行する」。この図は、進行役として会議を取り仕切る場面を表しています。"
  },
  "be-polite-to": {
    "src": "images/vocabulary/new/be-polite-to.svg",
    "alt": "開いた玄関のドアを押さえた人が、荷物を持つ来客を先に通し、軽くお辞儀するイラスト。",
    "caption": "相手を気遣い、丁寧な態度で接することが be polite to「〜に礼儀正しい」です。"
  },
  "ring-off-the-hook": {
    "src": "images/vocabulary/new/ring-off-the-hook.svg",
    "alt": "固定電話の受話器が浮くほど、何度も大きな音で電話が鳴っている様子のイラスト。",
    "caption": "ring off the hook は「電話が鳴りやまない」。この図は、ひっきりなしに電話がかかってくる場面を表しています。"
  },
  "take-a-day-trip": {
    "src": "images/vocabulary/new/take-a-day-trip.svg",
    "alt": "日中に家から湖へ向かい、同じ日のうちに戻る矢印が描かれている様子のイラスト。",
    "caption": "take a day trip は「日帰り旅行をする」。この図は、宿泊せず同じ日に帰る旅行をする場面を表しています。"
  },
  "by-sea": {
    "src": "images/vocabulary/new/by-sea.svg",
    "alt": "荷物を積んだ貨物船が海を渡っている様子のイラスト。",
    "caption": "by sea は「海路で」。この図は、海を通る経路で移動や輸送をする場面を表しています。"
  },
  "head-for-the-station": {
    "src": "images/vocabulary/new/head-for-the-station.svg",
    "alt": "人が電車の停まる駅へ向かって急いで歩いている様子のイラスト。",
    "caption": "head for the station は「駅に向かう」。この図は、駅を目的地にして進む場面を表しています。"
  },
  "grate-some-cheese": {
    "src": "images/vocabulary/new/grate-some-cheese.svg",
    "alt": "すりおろし器にチーズをこすりつけ、細くなったチーズがパスタに降りかかるイラスト。",
    "caption": "チーズを細かくすりおろしてかける動作が grate some cheese「チーズをすりおろす」です。"
  },
  "turn-a-profit": {
    "src": "images/vocabulary/new/turn-a-profit.svg",
    "alt": "店の横で売上の棒が伸び、収益の硬貨が描かれている様子のイラスト。",
    "caption": "turn a profit は「利益を上げる」。この図は、商売で費用を上回る利益を出す場面を表しています。"
  },
  "stay-at-a-hotel": {
    "src": "images/vocabulary/new/stay-at-a-hotel.svg",
    "alt": "街中のホテルに泊まり、客室でスーツケースを開いて荷物を出す人のイラスト。",
    "caption": "旅行などでホテルを宿にすることが stay at a hotel「ホテルに泊まる」です。"
  },
  "make-up-the-guest-room": {
    "src": "images/vocabulary/new/make-up-the-guest-room.svg",
    "alt": "来客用の部屋で人がベッドの掛け物を整えている様子のイラスト。",
    "caption": "make up the guest room は「客間を整える」。この図は、泊まる客のために部屋を用意する場面を表しています。"
  },
  "start-the-meeting": {
    "src": "images/vocabulary/new/start-the-meeting.svg",
    "alt": "時計のそばで司会者が話し始め、参加者が机に向かっている様子のイラスト。",
    "caption": "start the meeting は「会議を始める」。この図は、予定していた会議を始める場面を表しています。"
  },
  "be-rude-to": {
    "src": "images/vocabulary/new/be-rude-to.svg",
    "alt": "食事の席で客が給仕の人に顔をしかめ、手を突き出して話を遮るイラスト。",
    "caption": "店員への失礼な物言いのように、相手への配慮を欠く態度が be rude to「〜に失礼である」です。"
  },
  "get-a-busy-signal": {
    "src": "images/vocabulary/new/get-a-busy-signal.svg",
    "alt": "電話をかけた人の受話器から同じ形の短い音の波が繰り返され、別枠では相手が通話中だと分かるイラスト。",
    "caption": "相手が別の通話をしていて、電話に話し中の音が返ることが get a busy signal「話し中の音がする」です。"
  },
  "sea-view": {
    "src": "images/vocabulary/new/sea-view.svg",
    "alt": "部屋の窓の向こうに、水平線と海の波が広がっている様子のイラスト。",
    "caption": "sea view は「海の眺め」。この図は、部屋などから海が見える眺め場面を表しています。"
  },
  "by-train": {
    "src": "images/vocabulary/new/by-train.svg",
    "alt": "乗客を乗せた電車が、建物の並ぶ街に向かって走っている様子のイラスト。",
    "caption": "by train は「電車で」。この図は、移動の手段として電車を使う場面を表しています。"
  },
  "head-back-home": {
    "src": "images/vocabulary/new/head-back-home.svg",
    "alt": "食事をした場所から、来た道を戻って家へ向かっている様子のイラスト。",
    "caption": "head back home は「家に戻る」。この図は、出かけた先から家に引き返す場面を表しています。"
  },
  "peel-the-skin": {
    "src": "images/vocabulary/new/peel-the-skin.svg",
    "alt": "片手に持ったじゃがいもにピーラーを当て、茶色の皮が帯のようにむけていくイラスト。",
    "caption": "野菜などの表面の皮を取り除く動作が peel the skin「皮をむく」です。"
  },
  "profit-margin": {
    "src": "images/vocabulary/new/profit-margin.svg",
    "alt": "売上を表す帯のうち、ごく細い端の部分だけが利益として色分けされている様子のイラスト。",
    "caption": "profit margin は「利益率」。この図は、売上に占める利益の割合場面を表しています。"
  },
  "double-room": {
    "src": "images/vocabulary/new/double-room.svg",
    "alt": "客室の大きなベッドに二人分の枕が並んでいる様子のイラスト。",
    "caption": "double room は「ダブルルーム」。この図は、二人用の大きなベッドを置いた客室場面を表しています。"
  },
  "change-the-towels": {
    "src": "images/vocabulary/new/change-the-towels.svg",
    "alt": "使用済みのタオルが新しいタオルに掛け替えられている様子のイラスト。",
    "caption": "change the towels は「タオルを替える」。この図は、使ったタオルをきれいなものに交換する場面を表しています。"
  },
  "end-the-meeting": {
    "src": "images/vocabulary/new/end-the-meeting.svg",
    "alt": "進行役の合図で参加者が資料を片付けている様子のイラスト。",
    "caption": "end the meeting は「会議を終える」。この図は、会議を締めくくる場面を表しています。"
  },
  "get-on-well-with": {
    "src": "images/vocabulary/new/get-on-well-with.svg",
    "alt": "同僚と上司が笑顔で向き合い、手を取り合っている様子のイラスト。",
    "caption": "get on well with は「〜と仲良くやる」。この図は、相手と良い関係を保つ場面を表しています。"
  },
  "forward-an-email": {
    "src": "images/vocabulary/new/forward-an-email.svg",
    "alt": "受信したメールが、別の相手のパソコンへ送られている様子のイラスト。",
    "caption": "forward an email は「メールを転送する」。この図は、届いたメールを別の宛先へ送り直す場面を表しています。"
  },
  "all-inclusive-hotel": {
    "src": "images/vocabulary/new/all-inclusive-hotel.svg",
    "alt": "リゾートホテルの周りに客室、食事、飲み物、プールが描かれ、それぞれ一つの宿泊料金に含まれることを示すイラスト。",
    "caption": "宿泊に食事や飲み物、施設の利用などが含まれる宿が all-inclusive hotel「オールインクルーシブのホテル」です。"
  },
  "by-credit-card": {
    "src": "images/vocabulary/new/by-credit-card.svg",
    "alt": "買い物客がクレジットカードを端末に近づけて支払っている様子のイラスト。",
    "caption": "by credit card は「クレジットカードで」。この図は、クレジットカードを使って支払う場面を表しています。"
  },
  "get-back-home": {
    "src": "images/vocabulary/new/get-back-home.svg",
    "alt": "時計が時刻を指し、家の玄関に人が到着している様子のイラスト。",
    "caption": "get back home は「家に帰り着く」。この図は、外出先から家に帰り着く場面を表しています。"
  },
  "cut-off-the-ends": {
    "src": "images/vocabulary/new/cut-off-the-ends.svg",
    "alt": "にんじんをまな板に置いて、包丁で先端と葉の付け根を切り落としているイラスト。",
    "caption": "野菜の両端などを切って取り除くことが cut off the ends「端を切り落とす」です。"
  },
  "cover-the-costs": {
    "src": "images/vocabulary/new/cover-the-costs.svg",
    "alt": "店の売上の硬貨が矢印で請求書に移り、用意した額で支払いに必要な費用がそろうイラスト。",
    "caption": "入ってきたお金で必要な支出を支払えるとき、cover the costs は「費用をまかなう」です。"
  },
  "single-room": {
    "src": "images/vocabulary/new/single-room.svg",
    "alt": "部屋の中に、一人分の枕が載ったベッドと小さな照明がある様子のイラスト。",
    "caption": "single room は「シングルルーム」。この図は、一人用の客室を指す場面を表しています。"
  },
  "stock-up-on-supplies": {
    "src": "images/vocabulary/new/stock-up-on-supplies.svg",
    "alt": "棚に備品の箱を多めにそろえて保管している様子のイラスト。",
    "caption": "stock up on supplies は「用品を買いだめする」。この図は、必要な用品を先に多めに買っておく場面を表しています。"
  },
  "begin-the-discussion": {
    "src": "images/vocabulary/new/begin-the-discussion.svg",
    "alt": "参加者の一人が自分を紹介し、ほかの人が聞きながら議論に入るところ様子のイラスト。",
    "caption": "begin the discussion は「議論を始める」。この図は、意見を交わす話し合いを始める場面を表しています。"
  },
  "have-a-lot-in-common": {
    "src": "images/vocabulary/new/have-a-lot-in-common.svg",
    "alt": "向かい合って話す二人の間で、本、自転車、音楽の同じ趣味が浮かび上がるイラスト。",
    "caption": "趣味や好きなものがいくつも同じであるとき、have a lot in common は「共通点が多い」です。"
  },
  "open-an-attachment": {
    "src": "images/vocabulary/new/open-an-attachment.svg",
    "alt": "メールに付いたクリップの横の書類を選ぶと、画面にその書類の中身が表示されるイラスト。",
    "caption": "メールなどに付いているファイルを選んで中身を表示するのが open an attachment「添付ファイルを開く」です。"
  },
  "half-board": {
    "src": "images/vocabulary/new/half-board.svg",
    "alt": "宿のベッドと一緒に、朝日と朝食のトレー、夕暮れと夕食のトレーが並ぶイラスト。",
    "caption": "宿泊にふつう朝食と夕食が付くプランを half board「2食付き」といいます。"
  },
  "in-writing": {
    "src": "images/vocabulary/new/in-writing.svg",
    "alt": "用件を書いた紙に封筒を添え、署名した紙の横でペンを持つ手のイラスト。",
    "caption": "申し込みや連絡を文書にして伝えるときの in writing は「書面で」です。"
  },
  "come-home-from-work": {
    "src": "images/vocabulary/new/come-home-from-work.svg",
    "alt": "夜、仕事用のかばんを提げた人が職場から家に帰ってきている様子のイラスト。",
    "caption": "come home from work は「仕事から帰ってくる」。この図は、仕事を終えて帰宅する場面を表しています。"
  },
  "trim-the-fat": {
    "src": "images/vocabulary/new/trim-the-fat.svg",
    "alt": "生肉の白い脂身に沿って包丁を入れ、切り離した脂が横に置かれているイラスト。",
    "caption": "肉を調理する前に不要な脂身を取り除く動作が trim the fat「脂身を切り取る」です。"
  },
  "cut-costs": {
    "src": "images/vocabulary/new/cut-costs.svg",
    "alt": "支出の明細のいくつかを赤い線で消し、支払う硬貨が以前より減ったことを示すイラスト。",
    "caption": "事業などにかかる支出を減らすことが cut costs「経費を削る」です。"
  },
  "room-service": {
    "src": "images/vocabulary/new/room-service.svg",
    "alt": "ホテルのスタッフが食事を載せたトレーを客室のドアまで運んでいる様子のイラスト。",
    "caption": "room service は「ルームサービス」。この図は、客室まで食事や飲み物を届けるサービス場面を表しています。"
  },
  "use-up-the-milk": {
    "src": "images/vocabulary/new/use-up-the-milk.svg",
    "alt": "紙パックから最後の牛乳をカップに注ぎ、パックが空になっている様子のイラスト。",
    "caption": "use up the milk は「牛乳を使い切る」。この図は、残っていた牛乳を全部使う場面を表しています。"
  },
  "open-the-floor": {
    "src": "images/vocabulary/new/open-the-floor.svg",
    "alt": "会議を進める人が開いた手を議席に向け、参加者が手を挙げて発言しようとしているイラスト。",
    "caption": "会議の進行役が参加者に発言を促す場面で、open the floor は「意見を募る」という意味になります。"
  },
  "get-on-someones-back": {
    "src": "images/vocabulary/new/get-on-someones-back.svg",
    "alt": "背後から何度も口を出され、机に向かう人がうんざりしている様子のイラスト。",
    "caption": "get on someone's back は「誰にうるさく言う」。この図は、相手にしつこく文句を言ったり催促したりする場面を表しています。"
  },
  "email-address": {
    "src": "images/vocabulary/new/email-address.svg",
    "alt": "メールが宛先欄を通って、指定された相手に届くようになっている様子のイラスト。",
    "caption": "email address は「メールアドレス」。この図は、電子メールの宛先を指す場面を表しています。"
  },
  "take-a-boat": {
    "src": "images/vocabulary/new/take-a-boat.svg",
    "alt": "船に乗った旅行者が窓の向こうに見える島を指し、船が水面を渡っているイラスト。",
    "caption": "目的地までの交通手段に船を使うことが take a boat「船に乗る」です。"
  },
  "on-the-phone": {
    "src": "images/vocabulary/new/on-the-phone.svg",
    "alt": "スマートフォンを耳に当て、相手と通話している人がいる様子のイラスト。",
    "caption": "on the phone は「電話で」。この図は、電話で話している状態場面を表しています。"
  },
  "get-home-late": {
    "src": "images/vocabulary/new/get-home-late.svg",
    "alt": "遅い時刻を指す時計の横で、夜になってから人が自宅に帰っている様子のイラスト。",
    "caption": "get home late は「遅く帰宅する」。この図は、遅い時間に帰宅する場面を表しています。"
  },
  "a-sharp-blade": {
    "src": "images/vocabulary/new/a-sharp-blade.svg",
    "alt": "よく研がれた包丁の刃先が光り、トマトがつぶれず薄く切れているイラスト。",
    "caption": "食材をきれいに切れる、よく研がれた刃が a sharp blade「鋭い刃」です。"
  },
  "cash-register": {
    "src": "images/vocabulary/new/cash-register.svg",
    "alt": "金額表示、ボタン、現金用の引き出しがついたレジが置かれている様子のイラスト。",
    "caption": "cash register は「レジ」。この図は、店で代金を受け取って記録し、現金をしまう機械場面を表しています。"
  },
  "youth-hostel": {
    "src": "images/vocabulary/new/youth-hostel.svg",
    "alt": "バックパックを持つ旅行者たちが、二段ベッドが並ぶ宿の相部屋に集まっているイラスト。",
    "caption": "手頃な料金で泊まれ、相部屋を備えることが多い宿が youth hostel「ユースホステル」です。"
  },
  "run-out-of-paper": {
    "src": "images/vocabulary/new/run-out-of-paper.svg",
    "alt": "紙の供給口が空になり、横に使い終わったロールの芯が残っている様子のイラスト。",
    "caption": "run out of paper は「紙がなくなる」。この図は、使える紙を切らす場面を表しています。"
  },
  "ask-for-opinions": {
    "src": "images/vocabulary/new/ask-for-opinions.svg",
    "alt": "会議の中心にいる人が、机を囲む参加者全員に順番に意見を聞いている様子のイラスト。",
    "caption": "ask for opinions は「意見を求める」。この図は、ほかの人に考えを聞く場面を表しています。"
  },
  "help-someone-out": {
    "src": "images/vocabulary/new/help-someone-out.svg",
    "alt": "一人では重い箱を、別の人が手を貸して二人で持ち上げている様子のイラスト。",
    "caption": "help someone out は「誰を助ける」。この図は、困っている人に手を貸す場面を表しています。"
  },
  "send-a-text-message": {
    "src": "images/vocabulary/new/send-a-text-message.svg",
    "alt": "文章の吹き出しが、一台の携帯電話から別の携帯電話へ届いている様子のイラスト。",
    "caption": "send a text message は「メッセージを送る」。この図は、携帯電話などで文章のメッセージを送る場面を表しています。"
  },
  "catch-the-train": {
    "src": "images/vocabulary/new/catch-the-train.svg",
    "alt": "人が時刻を確認し、ホームに停まっている電車に走って向かっている様子のイラスト。",
    "caption": "catch the train は「電車に間に合う」。この図は、時間に遅れず電車に乗る場面を表しています。"
  },
  "on-the-internet": {
    "src": "images/vocabulary/new/on-the-internet.svg",
    "alt": "レシピを表示するパソコンが、インターネットを表す地球の印につながっている様子のイラスト。",
    "caption": "on the internet は「インターネットで」。この図は、インターネットを使って情報を見たり探したりする場面を表しています。"
  },
  "arrive-at-the-office": {
    "src": "images/vocabulary/new/arrive-at-the-office.svg",
    "alt": "朝、仕事用のかばんを提げた人がオフィスビルの入口に着いている様子のイラスト。",
    "caption": "arrive at the office は「会社に着く」。この図は、職場の建物に到着する場面を表しています。"
  },
  "mix-well": {
    "src": "images/vocabulary/new/mix-well.svg",
    "alt": "砂糖を加えたボウルをスプーンでよく混ぜ、粒が溶けて飲み物の色が均一になっているイラスト。",
    "caption": "砂糖の粒が残らなくなるまで混ぜるように、mix well は「よく混ぜる」です。"
  },
  "card-machine": {
    "src": "images/vocabulary/new/card-machine.svg",
    "alt": "画面と暗証番号のボタンがあるカード端末の横に、カードが置いてある様子のイラスト。",
    "caption": "card machine は「カード端末」。この図は、カードの読み取りや決済に使う機器場面を表しています。"
  },
  "bed-and-breakfast": {
    "src": "images/vocabulary/new/bed-and-breakfast.svg",
    "alt": "宿の建物に加え、客室のベッドと朝食の食卓が描かれている様子のイラスト。",
    "caption": "bed and breakfast は「朝食付きの宿」。この図は、宿泊に朝食が付く小規模な宿場面を表しています。"
  },
  "throw-out-old-clothes": {
    "src": "images/vocabulary/new/throw-out-old-clothes.svg",
    "alt": "人が古くなったシャツをごみ箱へ入れようとしている様子のイラスト。",
    "caption": "throw out old clothes は「古い服を捨てる」。この図は、古くなって使わない衣服を捨てる場面を表しています。"
  },
  "share-your-screen": {
    "src": "images/vocabulary/new/share-your-screen.svg",
    "alt": "オンライン通話中の二つのパソコンに、同じ図表が共有されて表示されているイラスト。",
    "caption": "通話などで自分の画面を相手にも見えるようにするのが share your screen「画面を共有する」です。"
  },
  "cheer-someone-on": {
    "src": "images/vocabulary/new/cheer-someone-on.svg",
    "alt": "観客が腕を上げて、ボールを追う選手たちに声援を送っている様子のイラスト。",
    "caption": "cheer someone on は「誰を応援する」。この図は、がんばる人に声援を送る場面を表しています。"
  },
  "write-back-to-someone": {
    "src": "images/vocabulary/new/write-back-to-someone.svg",
    "alt": "届いた手紙を見ながら返事を書き、差出人へ送り返している様子のイラスト。",
    "caption": "write back to someone は「〜に返事を書く」。この図は、相手からの連絡に文章で返事を書く場面を表しています。"
  },
  "take-up-a-hobby": {
    "src": "images/vocabulary/new/take-up-a-hobby.svg",
    "alt": "絵の具を用意した人が、絵を描くという新しい趣味を始めている様子のイラスト。",
    "caption": "take up a hobby は「趣味を始める」。この図は、新しい趣味に取り組み始める場面を表しています。"
  },
  "in-tears": {
    "src": "images/vocabulary/new/in-tears.svg",
    "alt": "帰宅した子どもの目から、大粒の涙がこぼれている様子のイラスト。",
    "caption": "in tears は「泣いて」。この図は、涙を流している状態場面を表しています。"
  },
  "leave-the-office": {
    "src": "images/vocabulary/new/leave-the-office.svg",
    "alt": "人が仕事用のかばんを提げて、オフィスの外へ出ていく様子のイラスト。",
    "caption": "leave the office は「会社を出る」。この図は、仕事を終えるなどして職場を出る場面を表しています。"
  },
  "stir-gently": {
    "src": "images/vocabulary/new/stir-gently.svg",
    "alt": "鍋の中で木べらをゆっくり動かし、液面に小さな輪ができているイラスト。",
    "caption": "中身を激しく揺らさないよう、ゆっくり混ぜるときの stir gently は「やさしくかき混ぜる」です。"
  },
  "swipe-your-card": {
    "src": "images/vocabulary/new/swipe-your-card.svg",
    "alt": "人が端末の細い溝にカードの端を入れ、矢印に沿って動かしている様子のイラスト。",
    "caption": "swipe your card は「カードを通す」。この図は、端末の読み取り溝に沿ってカードを通す場面を表しています。"
  },
  "go-on-holiday": {
    "src": "images/vocabulary/new/go-on-holiday.svg",
    "alt": "旅行かばんを用意し、飛行機で日差しのある海辺へ出かけている様子のイラスト。",
    "caption": "go on holiday は「休暇に出かける」。この図は、休暇を過ごすため旅行に出る場面を表しています。"
  },
  "donate-old-furniture": {
    "src": "images/vocabulary/new/donate-old-furniture.svg",
    "alt": "使わなくなったソファを、寄付先の荷物を集める車へ渡している様子のイラスト。",
    "caption": "donate old furniture は「古い家具を寄付する」。この図は、使わなくなった家具を必要とする団体などに譲る場面を表しています。"
  },
  "mute-your-microphone": {
    "src": "images/vocabulary/new/mute-your-microphone.svg",
    "alt": "ビデオ通話の画面で指がマイクに斜線の付いたボタンを押しているのイラスト。",
    "caption": "通話中に自分のマイクから音を送らないようにするのが mute your microphone「マイクをミュートする」です。"
  },
  "hang-out-with": {
    "src": "images/vocabulary/new/hang-out-with.svg",
    "alt": "友人三人が飲み物を囲んで談笑するイラスト。",
    "caption": "友人と気軽に時間を過ごす場面で、hang out with は「〜とつるむ」。"
  },
  "hear-back-from": {
    "src": "images/vocabulary/new/hear-back-from.svg",
    "alt": "送ったメールに対して相手から返信が戻ってくるイラスト。",
    "caption": "相手から返信が戻るように、hear back from は「〜から返事をもらう」。"
  },
  "have-a-hobby": {
    "src": "images/vocabulary/new/have-a-hobby.svg",
    "alt": "余暇に窓辺の机でスケッチを描き、そばに使い慣れた画材や作品を並べている人のイラスト。",
    "caption": "余暇に楽しんで続けていることがあるなら、have a hobby「趣味がある」と言えます。"
  },
  "in-love": {
    "src": "images/vocabulary/new/in-love.svg",
    "alt": "恋をしている二人が互いに向き合い、頭上にハートが浮かぶイラスト。",
    "caption": "相手に恋心を抱いているとき、in love は「恋して」。"
  },
  "finish-work": {
    "src": "images/vocabulary/new/finish-work.svg",
    "alt": "時計が5時を指し、仕事の書類に完了の印がつくイラスト。",
    "caption": "5時にその日の仕事を終えるように、finish work は「仕事を終える」。"
  },
  "whisk-the-eggs": {
    "src": "images/vocabulary/new/whisk-the-eggs.svg",
    "alt": "ボウルに割った卵を泡立て器でかき混ぜるイラスト。",
    "caption": "泡立て器で卵を混ぜる動作が、whisk the eggs は「卵を泡立てる」。"
  },
  "insert-your-card": {
    "src": "images/vocabulary/new/insert-your-card.svg",
    "alt": "カードを端末の差し込み口へ入れる手のイラスト。",
    "caption": "決済端末の差し込み口にカードを入れるとき、insert your card は「カードを差し込む」。"
  },
  "go-abroad": {
    "src": "images/vocabulary/new/go-abroad.svg",
    "alt": "地球儀の上を飛行機が飛び、手前に旅行かばんと旅券があるイラスト。",
    "caption": "飛行機で外国へ向かうように、go abroad は「海外へ行く」。"
  },
  "sell-the-old-sofa": {
    "src": "images/vocabulary/new/sell-the-old-sofa.svg",
    "alt": "擦り切れたソファを掲載した画面と、購入が決まって対価を受け取る様子のイラスト。",
    "caption": "使っていたソファをネットで買い手に譲り、代金を受け取ることが sell the old sofa「古いソファを売る」です。"
  },
  "talk-over-someone": {
    "src": "images/vocabulary/new/talk-over-someone.svg",
    "alt": "話し始めた人の小さな吹き出しに、相手の大きな吹き出しが重なるイラスト。",
    "caption": "相手が話している途中で自分の話を重ねるとき、talk over someone は「人の話を遮る」。"
  },
  "meet-up-with": {
    "src": "images/vocabulary/new/meet-up-with.svg",
    "alt": "同じカフェへ左右から二人が向かうイラスト。",
    "caption": "時間と場所を決めて相手と会うように、meet up with は「〜に会う」。"
  },
  "get-back-to-you": {
    "src": "images/vocabulary/new/get-back-to-you.svg",
    "alt": "時刻を示す時計の下で、後から詳しい返事が相手に届くイラスト。",
    "caption": "後ほど詳しい返事を相手に送るとき、get back to you は「折り返しご連絡する」。"
  },
  "collect-stamps": {
    "src": "images/vocabulary/new/collect-stamps.svg",
    "alt": "見開きのアルバムの台紙に絵柄の異なる切手が並ぶイラスト。",
    "caption": "アルバムに切手を集めるように、collect stamps は「切手を集める」。"
  },
  "in-trouble": {
    "src": "images/vocabulary/new/in-trouble.svg",
    "alt": "自転車のチェーンが外れて立ち往生し、困った人が電話をかけているのイラスト。",
    "caption": "助けが必要な困った状況にいることを in trouble「困っている」と言います。"
  },
  "be-off-work": {
    "src": "images/vocabulary/new/be-off-work.svg",
    "alt": "休みの日に仕事かばんを置いて飲み物を楽しむ人のイラスト。",
    "caption": "勤務がない日の状態を表すとき、be off work は「仕事が休みである」。"
  },
  "fold-in-the-flour": {
    "src": "images/vocabulary/new/fold-in-the-flour.svg",
    "alt": "ふるった粉がボウルの生地に落ち、へらで下から上へ返して混ぜ込むのイラスト。",
    "caption": "へらで生地の下からすくい上げ、粉を包むように混ぜるのが fold in the flour「粉を混ぜ込む」です。"
  },
  "enter-your-pin": {
    "src": "images/vocabulary/new/enter-your-pin.svg",
    "alt": "キーパッドのボタンを指で押すたびに、機械の画面に伏せ字の丸が並ぶのイラスト。",
    "caption": "機械のキーパッドで自分の暗証番号を入力することを enter your pin「暗証番号を入力する」と言います。"
  },
  "travel-light": {
    "src": "images/vocabulary/new/travel-light.svg",
    "alt": "小さなかばん一つで飛行機へ向かう旅行者のイラスト。",
    "caption": "小さなかばん一つで旅に出るように、travel light は「荷物を軽くする」。"
  },
  "buy-a-new-mattress": {
    "src": "images/vocabulary/new/buy-a-new-mattress.svg",
    "alt": "客が店で代金を払い、新品のマットレスを買うイラスト。",
    "caption": "新品のマットレスを店で買うとき、buy a new mattress は「新しいマットレスを買う」。"
  },
  "get-to-the-point": {
    "src": "images/vocabulary/new/get-to-the-point.svg",
    "alt": "長い説明をする人に聞き手が短く話すよう促すと、大きな吹き出しが一つの要点に絞られるのイラスト。",
    "caption": "前置きや細かな話から本題に移ることが get to the point「要点を言う」です。"
  },
  "lose-touch-with": {
    "src": "images/vocabulary/new/lose-touch-with.svg",
    "alt": "両側にいる二人の携帯電話をつなぐ線が途切れているイラスト。",
    "caption": "しばらく連絡が途絶えた相手について、lose touch with は「〜と連絡が途絶える」。"
  },
  "follow-up-on": {
    "src": "images/vocabulary/new/follow-up-on.svg",
    "alt": "依頼の書類を後から確かめ、確認の印をつける人のイラスト。",
    "caption": "受けた依頼の状況を後から確かめるとき、follow up on は「〜を追って確認する」。"
  },
  "collect-coins": {
    "src": "images/vocabulary/new/collect-coins.svg",
    "alt": "年代や模様の異なる硬貨を、少年が一枚ずつコレクション用のアルバムに収めているのイラスト。",
    "caption": "模様や産地の違う硬貨を集めることが collect coins「コインを集める」です。"
  },
  "in-danger": {
    "src": "images/vocabulary/new/in-danger.svg",
    "alt": "桁がたわんでひびの入った橋のそばに警告標識が立ち、川へ小さな破片が落ちるイラスト。",
    "caption": "橋が崩れそうなように、何かが危険な状態にあることを in danger「危険な状態で」と言います。"
  },
  "work-from-home": {
    "src": "images/vocabulary/new/work-from-home.svg",
    "alt": "家の中の机でノートパソコンに向かう人のイラスト。",
    "caption": "自宅でパソコンを開いて勤務するように、work from home は「在宅勤務をする」。"
  },
  "blend-until-smooth": {
    "src": "images/vocabulary/new/blend-until-smooth.svg",
    "alt": "粒の残った材料がミキサーで混ざり、右側のコップに均一なスムージーがとろりと注がれるのイラスト。",
    "caption": "ミキサーなどでかたまりがなくなり口当たりがなめらかになるまで混ぜることが blend until smooth「なめらかになるまで混ぜる」です。"
  },
  "sign-here": {
    "src": "images/vocabulary/new/sign-here.svg",
    "alt": "書類の一番下の署名欄を指さす手と、その線の上に署名するペンのイラスト。",
    "caption": "指定された欄に署名してほしいときに、sign here「ここに署名する、ここに署名してください」と言います。"
  },
  "package-holiday": {
    "src": "images/vocabulary/new/package-holiday.svg",
    "alt": "飛行機、宿、食事が一枚の旅行券にそろうイラスト。",
    "caption": "移動や宿泊などをまとめた旅行商品を、package holiday は「パック旅行」。"
  },
  "fix-the-chair": {
    "src": "images/vocabulary/new/fix-the-chair.svg",
    "alt": "外れかけた椅子の部品に接着剤を付ける人のイラスト。",
    "caption": "接着剤で椅子の部品をつなぎ直すように、fix the chair は「椅子を直す」。"
  },
  "stick-to-the-agenda": {
    "src": "images/vocabulary/new/stick-to-the-agenda.svg",
    "alt": "会議で司会者がホワイトボードの順番どおりに議題を進め、脱線しそうな話を元に戻しているのイラスト。",
    "caption": "会議であらかじめ決めた議題から外れず進めることが stick to the agenda「議題に沿って進める」です。"
  },
  "be-jealous-of": {
    "src": "images/vocabulary/new/be-jealous-of.svg",
    "alt": "賞をもらった人がトロフィーを手に喜ぶそばで、別の人がうらやましそうにその賞を見ているのイラスト。",
    "caption": "人の成功や持ち物をうらやましく感じることが be jealous of「〜をうらやむ」です。"
  },
  "keep-someone-posted": {
    "src": "images/vocabulary/new/keep-someone-posted.svg",
    "alt": "計画が進むたびに、色の違う三つの進捗を順に同じ相手のスマートフォンへ知らせるのイラスト。",
    "caption": "計画に変化があるたび相手に知らせ続けることが keep someone posted「〜に逐次知らせる」です。"
  },
  "do-gardening": {
    "src": "images/vocabulary/new/do-gardening.svg",
    "alt": "庭で苗を花壇に植え、土をならしている人の手元のイラスト。",
    "caption": "庭で草花を植えたり世話をしたりすることが do gardening「ガーデニングをする」です。"
  },
  "in-a-mess": {
    "src": "images/vocabulary/new/in-a-mess.svg",
    "alt": "ソファに服が積まれ、床におもちゃや紙が散らばった部屋のイラスト。",
    "caption": "部屋や物が片付かず散らかっている様子を in a mess「散らかって」と言います。"
  },
  "take-the-day-off-work": {
    "src": "images/vocabulary/new/take-the-day-off-work.svg",
    "alt": "予定表の一日を休みにし、仕事かばんを置いてくつろぐ人のイラスト。",
    "caption": "仕事を丸一日休むとき、take the day off work は「仕事を休む」。"
  },
  "knead-the-dough": {
    "src": "images/vocabulary/new/knead-the-dough.svg",
    "alt": "作業台で両手の付け根を使って生地を押し、折り返しながらこねているのイラスト。",
    "caption": "生地を押しては折り返し、なめらかにする動作が knead the dough「生地をこねる」です。"
  },
  "show-your-id": {
    "src": "images/vocabulary/new/show-your-id.svg",
    "alt": "入口で来場者が顔写真の付いた身分証を係員に見せているのイラスト。",
    "caption": "入口などで本人だと確認してもらうために身分証を提示することが show your id「身分証を見せる」です。"
  },
  "sightseeing-tour": {
    "src": "images/vocabulary/new/sightseeing-tour.svg",
    "alt": "観光客を乗せたバスが城の観光名所へ向かうイラスト。",
    "caption": "バスなどで名所を案内してもらう旅を、sightseeing tour は「観光ツアー」。"
  },
  "repair-the-washing-machine": {
    "src": "images/vocabulary/new/repair-the-washing-machine.svg",
    "alt": "作業員がレンチを持ち、洗濯機を修理するイラスト。",
    "caption": "洗濯機の故障を直すとき、repair the washing machine は「洗濯機を修理する」。"
  },
  "make-a-point": {
    "src": "images/vocabulary/new/make-a-point.svg",
    "alt": "会議で発言者が予算表の中で硬貨の印が付いた費用の行を指さし、参加者に重要な点を伝えるイラスト。",
    "caption": "話し合いで大事な点をはっきり述べることを make a point「要点を述べる」と言います。"
  },
  "feel-left-out": {
    "src": "images/vocabulary/new/feel-left-out.svg",
    "alt": "パーティーで談笑するグループから一人だけ離れて寂しそうにしているイラスト。",
    "caption": "輪に入れず寂しく感じるとき、feel left out は「仲間はずれに感じる」。"
  },
  "cc-someone-on-an-email": {
    "src": "images/vocabulary/new/cc-someone-on-an-email.svg",
    "alt": "一通のメールが主な宛先と、写しを受け取るもう一人に届くイラスト。",
    "caption": "メールの写しを別の人にも送るとき、cc someone on an email は「メールで〜をCCに入れる」。"
  },
  "grow-vegetables": {
    "src": "images/vocabulary/new/grow-vegetables.svg",
    "alt": "庭の畝に植えた野菜へじょうろで水をやる人のイラスト。",
    "caption": "庭や畑で野菜を育てるとき、grow vegetables は「野菜を育てる」。"
  },
  "in-order": {
    "src": "images/vocabulary/new/in-order.svg",
    "alt": "机の上で書類が同じ向きにそろい、鉛筆や本も決まった場所に整然と収まっているのイラスト。",
    "caption": "机などが片付いて物が決まった場所にあることが in order「整頓されて」です。順番どおりという意味でも使います。"
  },
  "put-in-extra-hours": {
    "src": "images/vocabulary/new/put-in-extra-hours.svg",
    "alt": "定時を示す時計の後も、夜まで机で仕事を続ける人のイラスト。",
    "caption": "決められた勤務時間を超えて働くことが、put in extra hours は「残業する」。"
  },
  "roll-out-the-dough": {
    "src": "images/vocabulary/new/roll-out-the-dough.svg",
    "alt": "まな板の生地に両手でめん棒を当て、前後に転がして薄く広げているのイラスト。",
    "caption": "めん棒を使って生地を薄く平らにすることが roll out the dough「生地をのばす」です。"
  },
  "age-verification": {
    "src": "images/vocabulary/new/age-verification.svg",
    "alt": "酒売り場で店員が身分証を確認するイラスト。",
    "caption": "酒などを買う際に身分証で年齢を確かめることが、age verification は「年齢確認」。"
  },
  "go-sightseeing": {
    "src": "images/vocabulary/new/go-sightseeing.svg",
    "alt": "旅行先で城を見て写真を撮る観光客のイラスト。",
    "caption": "旅行先で名所を訪ねて見て回るとき、go sightseeing は「観光する」。"
  },
  "call-a-repairman": {
    "src": "images/vocabulary/new/call-a-repairman.svg",
    "alt": "洗濯機を直してもらうため、電話で作業員を呼ぶ人のイラスト。",
    "caption": "故障を直す人に来てもらうよう電話するとき、call a repairman は「修理業者を呼ぶ」。"
  },
  "take-notes-in-a-meeting": {
    "src": "images/vocabulary/new/take-notes-in-a-meeting.svg",
    "alt": "会議の参加者が説明を聞きながらノートに書き留めるイラスト。",
    "caption": "会議で聞いた内容を書き留めるとき、take notes in a meeting は「会議でメモを取る」。"
  },
  "make-someone-laugh": {
    "src": "images/vocabulary/new/make-someone-laugh.svg",
    "alt": "一人が面白い話をして、聞き手が口を大きく開けて笑うイラスト。",
    "caption": "相手を声を立てて笑わせるとき、make someone laugh は「誰かを笑わせる」。"
  },
  "reply-all": {
    "src": "images/vocabulary/new/reply-all.svg",
    "alt": "返信メールが元のやりとりにいた三人全員に届くイラスト。",
    "caption": "メールに含まれる全員へ同じ返信を送るとき、reply all は「全員に返信する」。"
  },
  "plant-flowers": {
    "src": "images/vocabulary/new/plant-flowers.svg",
    "alt": "道沿いの土に花を一本ずつ植える人のイラスト。",
    "caption": "道沿いの土に花を植えるとき、plant flowers は「花を植える」。"
  },
  "piece-of-cake": {
    "src": "images/vocabulary/new/piece-of-cake.svg",
    "alt": "試験をすんなり終えた人の吹き出しに、ケーキの一切れが浮かぶイラスト。",
    "caption": "ケーキを食べるほどたやすいことにたとえて、piece of cake は「朝飯前；とても簡単」。"
  },
  "work-late": {
    "src": "images/vocabulary/new/work-late.svg",
    "alt": "夜11時を過ぎても窓辺の机で働く人のイラスト。",
    "caption": "夜遅い時刻まで働くとき、work late は「遅くまで働く」。"
  },
  "combine-the-ingredients": {
    "src": "images/vocabulary/new/combine-the-ingredients.svg",
    "alt": "別々に入っていた卵、粉、液体が、同じ一つのボウルに集まるのイラスト。",
    "caption": "別々の材料を一つに合わせることが combine the ingredients「材料を合わせる」です。"
  },
  "bag-check": {
    "src": "images/vocabulary/new/bag-check.svg",
    "alt": "入口で係員が旅行者のかばんの中を調べるイラスト。",
    "caption": "持ち物を係員が確認することが、bag check は「荷物検査」。"
  },
  "tourist-attraction": {
    "src": "images/vocabulary/new/tourist-attraction.svg",
    "alt": "旅行者が訪れて写真を撮る城のイラスト。",
    "caption": "多くの旅行者が訪れる有名な城のような場所を、tourist attraction は「観光名所」。"
  },
  "a-repair-job": {
    "src": "images/vocabulary/new/a-repair-job.svg",
    "alt": "作業員が机の上で部品を工具で修理するイラスト。",
    "caption": "故障した物を直す仕事を指して、a repair job は「修理の仕事」。"
  },
  "agree-with-someone": {
    "src": "images/vocabulary/new/agree-with-someone.svg",
    "alt": "一人の意見を聞いた相手が、賛成の印を出してうなずくイラスト。",
    "caption": "相手と同じ意見だと伝えるとき、agree with someone は「誰かに賛成する」。"
  },
  "make-someone-smile": {
    "src": "images/vocabulary/new/make-someone-smile.svg",
    "alt": "手紙を読んだ人が温かい気持ちになってほほえむイラスト。",
    "caption": "手紙などで相手の表情をほころばせるとき、make someone smile は「誰かをほほえませる」。"
  },
  "sign-off": {
    "src": "images/vocabulary/new/sign-off.svg",
    "alt": "メール本文の最後に署名を書き入れるイラスト。",
    "caption": "署名などでメールを締めくくるとき、sign off は「(メールを)締めくくる」。"
  },
  "do-crafts": {
    "src": "images/vocabulary/new/do-crafts.svg",
    "alt": "雨の日に子どもたちが色紙を切り、のりで貼り合わせて工作を楽しむのイラスト。",
    "caption": "紙などを切ったり貼ったりして物を作ることが do crafts「工作をする」です。"
  },
  "hit-the-books": {
    "src": "images/vocabulary/new/hit-the-books.svg",
    "alt": "夜に机へ参考書を広げて勉強する人のイラスト。",
    "caption": "本を開いてしっかり勉強するとき、hit the books は「勉強する」。"
  },
  "get-down-to-work": {
    "src": "images/vocabulary/new/get-down-to-work.svg",
    "alt": "始める合図の後、机に向かって作業に取りかかる人のイラスト。",
    "caption": "いよいよ仕事に取りかかるとき、get down to work は「仕事に取りかかる」。"
  },
  "stir-until-combined": {
    "src": "images/vocabulary/new/stir-until-combined.svg",
    "alt": "泡立て器で粉と液体を混ぜ、全体がなじんで少しだけ粒が残った生地のイラスト。",
    "caption": "材料が全体になじむまでかき混ぜることが stir until combined「混ざるまでかき混ぜる」です。なめらかになるまでとは限りません。"
  },
  "wrap-it-up": {
    "src": "images/vocabulary/new/wrap-it-up.svg",
    "alt": "箱の左右から包装紙を折り上げて包む両手のイラスト。",
    "caption": "品物を包装するよう頼むとき、wrap it up は「包んでください」。"
  },
  "travel-agency": {
    "src": "images/vocabulary/new/travel-agency.svg",
    "alt": "飛行機の看板があり、窓口で旅行の相談を受ける店のイラスト。",
    "caption": "旅行や宿泊の手配をする店を、travel agency は「旅行代理店」。"
  },
  "fix-the-door": {
    "src": "images/vocabulary/new/fix-the-door.svg",
    "alt": "工具を使ってドアの緩んだ取っ手を直す人のイラスト。",
    "caption": "壊れたドアや取っ手を修理するとき、fix the door は「ドアを直す」。"
  },
  "disagree-politely": {
    "src": "images/vocabulary/new/disagree-politely.svg",
    "alt": "話し合いで一人が元の計画とは別の案を、穏やかな表情と開いた手で示しているのイラスト。",
    "caption": "相手を尊重した話し方で反対意見を伝えることを disagree politely「丁寧に反対する」と言います。"
  },
  "be-good-at": {
    "src": "images/vocabulary/new/be-good-at.svg",
    "alt": "歌声に音符や星が浮かぶ、歌の上手な人のイラスト。",
    "caption": "歌などが上手だと表すとき、be good at は「〜が得意だ」。"
  },
  "write-a-subject-line": {
    "src": "images/vocabulary/new/write-a-subject-line.svg",
    "alt": "メール編集画面の本文の上にある欄へ鉛筆で書き込むイラスト。",
    "caption": "メール本文の上に要点を書くように、write a subject line は「件名を書く」。"
  },
  "make-pottery": {
    "src": "images/vocabulary/new/make-pottery.svg",
    "alt": "ろくろに載せて回転させた粘土を、両手で包むようにして器の形に整えているのイラスト。",
    "caption": "粘土を成形して器などを作ることが make pottery「陶芸をする」です。"
  },
  "take-your-time": {
    "src": "images/vocabulary/new/take-your-time.svg",
    "alt": "時計を気にせず席でゆっくり食事を楽しむ人のイラスト。",
    "caption": "急ぐ必要がないと伝えるとき、take your time は「ゆっくりでいい」。"
  },
  "focus-on-ones-work": {
    "src": "images/vocabulary/new/focus-on-ones-work.svg",
    "alt": "携帯電話を脇に置き、パソコンに集中して仕事をする人のイラスト。",
    "caption": "目の前の作業に注意を向けるとき、focus on one's work は「仕事に集中する」。"
  },
  "give-it-a-stir": {
    "src": "images/vocabulary/new/give-it-a-stir.svg",
    "alt": "食卓に出す直前の鍋で、木べらを一度ぐるりと回す手のイラスト。",
    "caption": "出す前の料理などを手早くひと混ぜすることを give it a stir「ひと混ぜする」と言います。"
  },
  "gift-wrap": {
    "src": "images/vocabulary/new/gift-wrap.svg",
    "alt": "店のカウンターで箱に包装紙を折り込み、リボンを結ぶところのイラスト。",
    "caption": "贈り物をきれいな紙やリボンで包むサービスを gift wrap「ギフトラッピング」と言います。"
  },
  "travel-insurance": {
    "src": "images/vocabulary/new/travel-insurance.svg",
    "alt": "旅行前のスーツケースと航空券を保険の盾が守るイラスト。",
    "caption": "旅行前のスーツケースと航空券を保険の盾が守る場面です。travel insurance は「旅行保険」という意味です。"
  },
  "paint-the-door": {
    "src": "images/vocabulary/new/paint-the-door.svg",
    "alt": "ペンキのローラーでドアを青く塗るイラスト。",
    "caption": "ペンキのローラーでドアを青く塗る場面です。paint the door は「ドアを塗る」という意味です。"
  },
  "reach-a-decision": {
    "src": "images/vocabulary/new/reach-a-decision.svg",
    "alt": "昼食後に話し合いを終え、二人で一つの案に同意するイラスト。",
    "caption": "昼食後に話し合いを終え、二人で一つの案に同意する場面です。reach a decision は「結論に達する」という意味です。"
  },
  "be-bad-at": {
    "src": "images/vocabulary/new/be-bad-at.svg",
    "alt": "算数の問題に取り組み、いくつも間違えて困るイラスト。",
    "caption": "算数の問題に取り組み、いくつも間違えて困る場面です。be bad at は「〜が苦手だ」という意味です。"
  },
  "spam-folder": {
    "src": "images/vocabulary/new/spam-folder.svg",
    "alt": "注意マークの付いたメールが迷惑メール用のフォルダに入るイラスト。",
    "caption": "注意マークの付いたメールが迷惑メール用のフォルダに入る場面です。spam folder は「迷惑メールフォルダ」という意味です。"
  },
  "knit-a-scarf": {
    "src": "images/vocabulary/new/knit-a-scarf.svg",
    "alt": "左右の編み針に通した毛糸を手で編みながら、長いマフラーを作っているのイラスト。",
    "caption": "毛糸を編み針で編んで、首に巻くマフラーを作ることが knit a scarf「マフラーを編む」です。"
  },
  "wait-for": {
    "src": "images/vocabulary/new/wait-for.svg",
    "alt": "雨の中、停留所でバスが来るのを待つイラスト。",
    "caption": "雨の中、停留所でバスが来るのを待つ場面です。wait for は「待つ」という意味です。"
  },
  "keep-a-routine": {
    "src": "images/vocabulary/new/keep-a-routine.svg",
    "alt": "同じ時間に起きて支度する朝の流れを、カレンダーの複数の日に繰り返しているのイラスト。",
    "caption": "決まった生活の流れを続けることが keep a routine「習慣を保つ」です。"
  },
  "boil-the-water": {
    "src": "images/vocabulary/new/boil-the-water.svg",
    "alt": "鍋の水が火にかけられ、泡を立てて沸騰するイラスト。",
    "caption": "鍋の水が火にかけられ、泡を立てて沸騰する場面です。boil the water は「お湯を沸かす」という意味です。"
  },
  "paper-or-plastic": {
    "src": "images/vocabulary/new/paper-or-plastic.svg",
    "alt": "店のレジで店員が茶色の紙袋と薄いビニール袋を見せ、客にどちらにするか尋ねるのイラスト。",
    "caption": "会計で袋の材質を選んでもらうとき、paper or plastic「紙袋かビニール袋か」と聞きます。"
  },
  "day-trip": {
    "src": "images/vocabulary/new/day-trip.svg",
    "alt": "朝に山へ出かけ、その日の夕方に家へ戻るイラスト。",
    "caption": "朝に山へ出かけ、その日の夕方に家へ戻る場面です。day trip は「日帰り旅行」という意味です。"
  },
  "clean-the-doorknob": {
    "src": "images/vocabulary/new/clean-the-doorknob.svg",
    "alt": "布を使ってドアノブを磨くイラスト。",
    "caption": "布を使ってドアノブを磨く場面です。clean the doorknob は「ドアノブを掃除する」という意味です。"
  },
  "take-a-vote": {
    "src": "images/vocabulary/new/take-a-vote.svg",
    "alt": "会議で司会者が賛否を尋ね、参加者が手を挙げて数を比べるのイラスト。",
    "caption": "集まった人に賛否や選択を示してもらい、その票で決めることを take a vote「採決する」と言います。"
  },
  "be-afraid-to": {
    "src": "images/vocabulary/new/be-afraid-to.svg",
    "alt": "手を挙げて質問しようとするが、怖くてためらうイラスト。",
    "caption": "手を挙げて質問しようとするが、怖くてためらう場面です。be afraid to は「〜するのを怖がる」という意味です。"
  },
  "an-unread-message": {
    "src": "images/vocabulary/new/an-unread-message.svg",
    "alt": "携帯の画面で開いていないメッセージに新着の印がつくイラスト。",
    "caption": "携帯の画面で開いていないメッセージに新着の印がつく場面です。an unread message は「未読メッセージ」という意味です。"
  },
  "sew-a-button": {
    "src": "images/vocabulary/new/sew-a-button.svg",
    "alt": "片手でシャツの前立てを押さえ、針と糸をボタンの穴に通しているのイラスト。",
    "caption": "針と糸で衣服にボタンを縫い付けることが sew a button「ボタンを縫う」です。"
  },
  "arrive-at": {
    "src": "images/vocabulary/new/arrive-at.svg",
    "alt": "旅人が鉄道駅の入口までたどり着くイラスト。",
    "caption": "旅人が鉄道駅の入口までたどり着く場面です。arrive at は「到着する」という意味です。"
  },
  "stick-to-a-routine": {
    "src": "images/vocabulary/new/stick-to-a-routine.svg",
    "alt": "誘いの通知が来ても、予定した時間の運動を優先して習慣どおり続ける人のイラスト。",
    "caption": "ほかの誘いがあっても、決めた習慣を崩さず守ることを stick to a routine「習慣を守る」と言います。"
  },
  "fry-the-rice": {
    "src": "images/vocabulary/new/fry-the-rice.svg",
    "alt": "フライパンでご飯を野菜と一緒に炒めるイラスト。",
    "caption": "フライパンでご飯を野菜と一緒に炒める場面です。fry the rice は「ご飯を炒める」という意味です。"
  },
  "shopping-trip": {
    "src": "images/vocabulary/new/shopping-trip.svg",
    "alt": "買い物袋を持って店へ立ち寄るイラスト。",
    "caption": "買い物袋を持って店へ立ち寄る場面です。shopping trip は「買い物の外出」という意味です。"
  },
  "business-trip": {
    "src": "images/vocabulary/new/business-trip.svg",
    "alt": "仕事の書類を入れたかばんを持ち、飛行機で出張に向かうイラスト。",
    "caption": "仕事の書類を入れたかばんを持ち、飛行機で出張に向かう場面です。business trip は「出張」という意味です。"
  },
  "fix-the-toilet": {
    "src": "images/vocabulary/new/fix-the-toilet.svg",
    "alt": "配管工が工具を使ってトイレを修理するイラスト。",
    "caption": "配管工が工具を使ってトイレを修理する場面です。fix the toilet は「トイレを直す」という意味です。"
  },
  "raise-an-issue": {
    "src": "images/vocabulary/new/raise-an-issue.svg",
    "alt": "会議で一人が手を挙げ、作業場の安全上の問題を示して話し合いを求めるのイラスト。",
    "caption": "会議などで取り上げて話し合うべき問題を示すことを raise an issue「問題を提起する」と言います。"
  },
  "feel-comfortable-with": {
    "src": "images/vocabulary/new/feel-comfortable-with.svg",
    "alt": "仲のよい人たちとソファでくつろぎ、安心して話すイラスト。",
    "caption": "仲のよい人たちとソファでくつろぎ、安心して話す場面です。feel comfortable with は「〜に心地よさを感じる」という意味です。"
  },
  "send-a-quick-note": {
    "src": "images/vocabulary/new/send-a-quick-note.svg",
    "alt": "短いメモを書き、相手に向けて送信するイラスト。",
    "caption": "短いメモを書き、相手に向けて送信する場面です。send a quick note は「簡単なメモを送る」という意味です。"
  },
  "paint-a-picture": {
    "src": "images/vocabulary/new/paint-a-picture.svg",
    "alt": "波と夕日を筆でキャンバスに描くイラスト。",
    "caption": "波と夕日を筆でキャンバスに描く場面です。paint a picture は「絵を描く」という意味です。"
  },
  "good-morning": {
    "src": "images/vocabulary/new/good-morning.svg",
    "alt": "朝日が見える窓のそばで手を挙げて朝の挨拶をするイラスト。",
    "caption": "朝日が見える窓のそばで手を挙げて朝の挨拶をする場面です。good morning は「おはようございます」という意味です。"
  },
  "break-the-routine": {
    "src": "images/vocabulary/new/break-the-routine.svg",
    "alt": "4日続いた通勤と異なる行動として、朝の公園へ分岐している様子のイラスト。",
    "caption": "4日続いた通勤と異なる行動として、朝の公園へ分岐している場面で、break the routine は「習慣を打ち破る」という意味です。"
  },
  "bake-some-bread": {
    "src": "images/vocabulary/new/bake-some-bread.svg",
    "alt": "オーブンで焼き目の付いたパンを焼いている様子のイラスト。",
    "caption": "オーブンで焼き目の付いたパンを焼いている場面で、bake some bread は「パンを焼く」という意味です。"
  },
  "shopping-trolley": {
    "src": "images/vocabulary/new/shopping-trolley.svg",
    "alt": "野菜や牛乳をいっぱい載せたショッピングカートが置かれている様子のイラスト。",
    "caption": "野菜や牛乳をいっぱい載せたショッピングカートが置かれている場面で、shopping trolley は「ショッピングカート」という意味です。"
  },
  "set-off-early": {
    "src": "images/vocabulary/new/set-off-early.svg",
    "alt": "朝日が出たばかりの空の下、荷物を積んだ車が空いている道へ出発するのイラスト。",
    "caption": "朝の早い時間から目的地へ向けて出発することが set off early「早く出発する」です。"
  },
  "unclog-the-drain": {
    "src": "images/vocabulary/new/unclog-the-drain.svg",
    "alt": "細長い道具を排水口に入れて詰まったゴミを引き上げている様子のイラスト。",
    "caption": "細長い道具を排水口に入れて詰まったゴミを引き上げている場面で、unclog the drain は「排水口の詰まりを取る」という意味です。"
  },
  "discuss-the-details": {
    "src": "images/vocabulary/new/discuss-the-details.svg",
    "alt": "2人が図面の細部を指しながら話し合っている様子のイラスト。",
    "caption": "2人が図面の細部を指しながら話し合っている場面で、discuss the details は「詳細を話し合う」という意味です。"
  },
  "feel-awkward": {
    "src": "images/vocabulary/new/feel-awkward.svg",
    "alt": "初対面の二人が飲み物を前に会話が途切れ、一人が視線をそらして居心地悪そうにしているのイラスト。",
    "caption": "会話が途切れたり慣れない相手と過ごしたりして気まずさを覚えることが feel awkward「気まずく感じる」です。"
  },
  "get-in-touch-by-email": {
    "src": "images/vocabulary/new/get-in-touch-by-email.svg",
    "alt": "ノートパソコンから離れた相手へメールを送っている様子のイラスト。",
    "caption": "ノートパソコンから離れた相手へメールを送っている場面で、get in touch by email は「メールで連絡する」という意味です。"
  },
  "draw-a-picture": {
    "src": "images/vocabulary/new/draw-a-picture.svg",
    "alt": "子どもが机の紙に色鉛筆で猫の絵を描いている様子のイラスト。",
    "caption": "子どもが机の紙に色鉛筆で猫の絵を描いている場面で、draw a picture は「絵を描く」という意味です。"
  },
  "good-afternoon": {
    "src": "images/vocabulary/new/good-afternoon.svg",
    "alt": "午後の日差しの下で2人が手を振ってあいさつしている様子のイラスト。",
    "caption": "午後の日差しの下で2人が手を振ってあいさつしている場面で、good afternoon は「こんにちは(午後)」という意味です。"
  },
  "on-a-regular-basis": {
    "src": "images/vocabulary/new/on-a-regular-basis.svg",
    "alt": "カレンダーに一定の間隔で運動した日が並び、靴とダンベルが置かれているのイラスト。",
    "caption": "毎週など、一定の間隔で繰り返すことを on a regular basis「定期的に」と言います。"
  },
  "grill-the-meat": {
    "src": "images/vocabulary/new/grill-the-meat.svg",
    "alt": "焼き網の上で肉を焼き、焼き目が付いている様子のイラスト。",
    "caption": "焼き網の上で肉を焼き、焼き目が付いている場面で、grill the meat は「肉をグリルする」という意味です。"
  },
  "shopping-experience": {
    "src": "images/vocabulary/new/shopping-experience.svg",
    "alt": "店員と客が店先で買い物袋を受け渡し、笑顔を見せている様子のイラスト。",
    "caption": "店員と客が店先で買い物袋を受け渡し、笑顔を見せている場面で、shopping experience は「買い物体験」という意味です。"
  },
  "set-out-on-a-journey": {
    "src": "images/vocabulary/new/set-out-on-a-journey.svg",
    "alt": "トランクを手にした人が家を出て、山へ続く道を歩き始めている様子のイラスト。",
    "caption": "トランクを手にした人が家を出て、山へ続く道を歩き始めている場面で、set out on a journey は「旅に出る」という意味です。"
  },
  "clear-the-drain": {
    "src": "images/vocabulary/new/clear-the-drain.svg",
    "alt": "流しの排水口をブラシで掃除し、水が流れている様子のイラスト。",
    "caption": "流しの排水口をブラシで掃除し、水が流れている場面で、clear the drain は「排水口をきれいにする」という意味です。"
  },
  "go-over-the-plan": {
    "src": "images/vocabulary/new/go-over-the-plan.svg",
    "alt": "2人が工程表を広げ、順を追って確認している様子のイラスト。",
    "caption": "2人が工程表を広げ、順を追って確認している場面で、go over the plan は「計画を確認する」という意味です。"
  },
  "get-to-know": {
    "src": "images/vocabulary/new/get-to-know.svg",
    "alt": "初めは挨拶だけだった二人が、会う回数を重ねて互いの好きなものを話すようになっているのイラスト。",
    "caption": "話したり会ったりするうちに相手のことを少しずつ知るようになるのが get to know「〜を知るようになる」です。"
  },
  "put-in-writing": {
    "src": "images/vocabulary/new/put-in-writing.svg",
    "alt": "口頭で伝えたお願いを、相手に渡せる書面に書き起こしているのイラスト。",
    "caption": "話した内容や依頼を文字にして残すことを put in writing「文書にする」と言います。"
  },
  "take-a-selfie": {
    "src": "images/vocabulary/new/take-a-selfie.svg",
    "alt": "浜辺でスマートフォンを自分に向けてかざし、画面に映る自分と海を撮る人のイラスト。",
    "caption": "スマートフォンなどのカメラを自分に向けて写真を撮ることが take a selfie「自撮りする」です。"
  },
  "good-evening": {
    "src": "images/vocabulary/new/good-evening.svg",
    "alt": "夕暮れの玄関で2人があいさつを交わしている様子のイラスト。",
    "caption": "夕暮れの玄関で2人があいさつを交わしている場面で、good evening は「こんばんは」という意味です。"
  },
  "every-other-day": {
    "src": "images/vocabulary/new/every-other-day.svg",
    "alt": "横並びの日付のうち、一日おきに走っている人が示されている様子のイラスト。",
    "caption": "横並びの日付のうち、一日おきに走っている人が示されている場面で、every other day は「1日おきに」という意味です。"
  },
  "roast-the-chicken": {
    "src": "images/vocabulary/new/roast-the-chicken.svg",
    "alt": "オーブンの中で丸鶏がこんがり焼けている様子のイラスト。",
    "caption": "オーブンの中で丸鶏がこんがり焼けている場面で、roast the chicken は「鶏肉をローストする」という意味です。"
  },
  "shopping-habit": {
    "src": "images/vocabulary/new/shopping-habit.svg",
    "alt": "週ごとの同じ日に、同じ店で買い物を繰り返している様子のイラスト。",
    "caption": "週ごとの同じ日に、同じ店で買い物を繰り返している場面で、shopping habit は「買い物の習慣」という意味です。"
  },
  "hit-the-road": {
    "src": "images/vocabulary/new/hit-the-road.svg",
    "alt": "夜明け前に車へ荷物を積み終え、走り出して旅に向かう場面のイラスト。",
    "caption": "旅や移動に出発することを、くだけた言い方で hit the road「出発する」と言います。"
  },
  "a-running-toilet": {
    "src": "images/vocabulary/new/a-running-toilet.svg",
    "alt": "トイレのタンクから便器へ水が止まらず流れ、水の波紋が続くのイラスト。",
    "caption": "流したあとに水が止まらず流れ続けるトイレが a running toilet「水が流れっぱなしのトイレ」です。"
  },
  "sum-up-the-discussion": {
    "src": "images/vocabulary/new/sum-up-the-discussion.svg",
    "alt": "複数の発言の要点が一枚のメモにまとまっている様子のイラスト。",
    "caption": "複数の発言の要点が一枚のメモにまとまっている場面で、sum up the discussion は「議論をまとめる」という意味です。"
  },
  "fall-for-someone": {
    "src": "images/vocabulary/new/fall-for-someone.svg",
    "alt": "相手の笑顔を見た人の胸にハートが浮かんでいる様子のイラスト。",
    "caption": "相手の笑顔を見た人の胸にハートが浮かんでいる場面で、fall for someone は「誰かにほれる」という意味です。"
  },
  "keep-me-informed": {
    "src": "images/vocabulary/new/keep-me-informed.svg",
    "alt": "状況を確認した担当者から、変化を知りたい人のもとへ新しい報告が何度も届くのイラスト。",
    "caption": "状況が変わるたびに続報を知らせてほしいとき、keep me informed「私に知らせ続けて」と言います。"
  },
  "bird-watching": {
    "src": "images/vocabulary/new/bird-watching.svg",
    "alt": "森で人が双眼鏡をかまえ、枝の鳥を観察している様子のイラスト。",
    "caption": "森で人が双眼鏡をかまえ、枝の鳥を観察している場面で、bird watching は「バードウォッチング」という意味です。"
  },
  "good-night": {
    "src": "images/vocabulary/new/good-night.svg",
    "alt": "月明かりの差す寝室で、大人がベッドの子どもに声をかけている様子のイラスト。",
    "caption": "月明かりの差す寝室で、大人がベッドの子どもに声をかけている場面で、good night は「おやすみなさい」という意味です。"
  },
  "once-in-a-while": {
    "src": "images/vocabulary/new/once-in-a-while.svg",
    "alt": "数日のうちたまに、朝の太陽が高くなっても寝ている様子のイラスト。",
    "caption": "数日のうちたまに、朝の太陽が高くなっても寝ている場面で、once in a while は「時々」という意味です。"
  },
  "steam-the-rice": {
    "src": "images/vocabulary/new/steam-the-rice.svg",
    "alt": "せいろのふたを少し開けると、ふっくらした白いご飯から蒸気が上がっているのイラスト。",
    "caption": "蒸気でご飯に火を通すことが steam the rice「ご飯を蒸す」です。"
  },
  "impulse-buy": {
    "src": "images/vocabulary/new/impulse-buy.svg",
    "alt": "店頭で商品が目に入り、驚いている客がその場でレジへ持っていっている様子のイラスト。",
    "caption": "店頭で商品が目に入り、驚いている客がその場でレジへ持っていっている場面で、impulse buy は「衝動買い」という意味です。"
  },
  "on-the-way": {
    "src": "images/vocabulary/new/on-the-way.svg",
    "alt": "出発地と目的地を結ぶ道の途中で、スマートフォンを耳に当てて電話する人のイラスト。",
    "caption": "目的地に着く前の移動中を on the way「途中で」と言います。"
  },
  "a-dripping-tap": {
    "src": "images/vocabulary/new/a-dripping-tap.svg",
    "alt": "閉めた蛇口の先から水滴が間を置いて落ち、流しに丸い波紋ができるのイラスト。",
    "caption": "栓を閉めても先から水滴が落ちる蛇口を a dripping tap「水がたれる蛇口」と言います。"
  },
  "wrap-up-the-meeting": {
    "src": "images/vocabulary/new/wrap-up-the-meeting.svg",
    "alt": "出席者が会議を終え、資料を片付けて立ち上がっている様子のイラスト。",
    "caption": "出席者が会議を終え、資料を片付けて立ち上がっている場面で、wrap up the meeting は「会議を締めくくる」という意味です。"
  },
  "ask-someone-out": {
    "src": "images/vocabulary/new/ask-someone-out.svg",
    "alt": "一人が食事のデートに誘い、相手がほほえんでいる様子のイラスト。",
    "caption": "一人が食事のデートに誘い、相手がほほえんでいる場面で、ask someone out は「誰をデートに誘う」という意味です。"
  },
  "drop-someone-a-line": {
    "src": "images/vocabulary/new/drop-someone-a-line.svg",
    "alt": "短い手紙を書いて封筒に入れ、相手に送っている様子のイラスト。",
    "caption": "短い手紙を書いて封筒に入れ、相手に送っている場面で、drop someone a line は「〜に一筆送る」という意味です。"
  },
  "fly-a-kite": {
    "src": "images/vocabulary/new/fly-a-kite.svg",
    "alt": "丘の上で子どもが糸を引き、空高くたこを揚げている様子のイラスト。",
    "caption": "丘の上で子どもが糸を引き、空高くたこを揚げている場面で、fly a kite は「たこを揚げる」という意味です。"
  },
  "have-a-nice-day": {
    "src": "images/vocabulary/new/have-a-nice-day.svg",
    "alt": "朝、玄関から仕事へ向かう人を家族が手を振って見送っている様子のイラスト。",
    "caption": "朝、玄関から仕事へ向かう人を家族が手を振って見送っている場面で、have a nice day は「よい一日を」という意味です。"
  },
  "from-time-to-time": {
    "src": "images/vocabulary/new/from-time-to-time.svg",
    "alt": "何日か間隔を空けてレストランで外食する日が示されている様子のイラスト。",
    "caption": "何日か間隔を空けてレストランで外食する日が示されている場面で、from time to time は「時々」という意味です。"
  },
  "simmer-the-sauce": {
    "src": "images/vocabulary/new/simmer-the-sauce.svg",
    "alt": "鍋のソースに小さな泡が少しだけ立ち、コンロの弱火で静かに煮込んでいるのイラスト。",
    "caption": "ソースが激しく煮立たないよう、弱火で時間をかけて煮ることが simmer the sauce「ソースを煮込む」です。"
  },
  "buy-in-bulk": {
    "src": "images/vocabulary/new/buy-in-bulk.svg",
    "alt": "小さな米袋の代わりに、大きい米袋をまとめて買っている様子のイラスト。",
    "caption": "小さな米袋の代わりに、大きい米袋をまとめて買っている場面で、buy in bulk は「まとめ買いする」という意味です。"
  },
  "on-the-way-back": {
    "src": "images/vocabulary/new/on-the-way-back.svg",
    "alt": "外出先から家へ引き返す矢印の途中に、立ち寄った喫茶店が描かれた道順のイラスト。",
    "caption": "出かけた先から元の場所へ帰る途中を on the way back「帰り道で」と言います。"
  },
  "fix-the-tap": {
    "src": "images/vocabulary/new/fix-the-tap.svg",
    "alt": "蛇口のつなぎ目にレンチをかけ、水漏れを直しているイラスト。",
    "caption": "レンチで蛇口のゆるみを締め直しています。fix the tap は「蛇口を直す」という意味です。"
  },
  "follow-up-after-a-meeting": {
    "src": "images/vocabulary/new/follow-up-after-a-meeting.svg",
    "alt": "会議のあと、時計と封筒が並んでいるイラスト。",
    "caption": "会議が終わったあと、メールで確認事項を伝えます。follow up after a meeting は「会議後にフォローする」という意味です。"
  },
  "go-out-with": {
    "src": "images/vocabulary/new/go-out-with.svg",
    "alt": "音符のそばにいる人と向かい合い、ハートが浮かぶイラスト。",
    "caption": "ミュージシャンと食事をしながらデートをしています。go out with は「〜と付き合う」という意味です。"
  },
  "message-me-on-the-app": {
    "src": "images/vocabulary/new/message-me-on-the-app.svg",
    "alt": "人物がスマートフォンのアプリで相手に吹き出しを送るイラスト。",
    "caption": "スマートフォンのアプリを開き、相手にメッセージを送ります。message me on the app は「アプリでメッセージして」という意味です。"
  },
  "ride-a-horse": {
    "src": "images/vocabulary/new/ride-a-horse.svg",
    "alt": "馬の鞍にまたがった人が手綱を持ち、緑の野原を進むのイラスト。",
    "caption": "鞍にまたがって馬を走らせたり歩かせたりすることが ride a horse「馬に乗る」です。"
  },
  "see-you-soon": {
    "src": "images/vocabulary/new/see-you-soon.svg",
    "alt": "別れ際に手を振る二人と、直近の日に印を付けたカレンダーのイラスト。",
    "caption": "近いうちに再会するつもりで別れるとき、see you soon は「また近いうちに」です。"
  },
  "now-and-then": {
    "src": "images/vocabulary/new/now-and-then.svg",
    "alt": "カレンダーで間を空けて印のついた日と、昼寝する人のイラスト。",
    "caption": "決まった間隔ではない何日かに昼寝をしています。now and then は「時々」という意味です。"
  },
  "deep-fry-the-potatoes": {
    "src": "images/vocabulary/new/deep-fry-the-potatoes.svg",
    "alt": "揚げ網に入れた細切りのじゃがいもを油で揚げるイラスト。",
    "caption": "油に沈めたじゃがいもがきつね色になっています。deep-fry the potatoes は「じゃがいもを揚げる」という意味です。"
  },
  "bulk-discount": {
    "src": "images/vocabulary/new/bulk-discount.svg",
    "alt": "箱を一つ買う場合と、まとめ買いで値札が下がる場合を並べたイラスト。",
    "caption": "一度に多く買うと、商品一つあたりの値段が安くなります。bulk discount は「大量購入割引」という意味です。"
  },
  "get-away-for-the-weekend": {
    "src": "images/vocabulary/new/get-away-for-the-weekend.svg",
    "alt": "週末に色をつけたカレンダーと、荷物を持って山へ向かう様子のイラスト。",
    "caption": "土日の休みを使って、普段の場所を離れます。get away for the weekend は「週末に遠出する」という意味です。"
  },
  "replace-the-filter": {
    "src": "images/vocabulary/new/replace-the-filter.svg",
    "alt": "機器から取り出した汚れたフィルターと、交換用の新しいフィルターのイラスト。",
    "caption": "汚れたフィルターを新しいものに替えるのが replace the filter「フィルターを交換する」です。"
  },
  "send-the-minutes": {
    "src": "images/vocabulary/new/send-the-minutes.svg",
    "alt": "会議の記録を封筒に入れて参加者三人に送るイラスト。",
    "caption": "会議で話し合った内容をまとめて全員に送ります。send the minutes は「議事録を送る」という意味です。"
  },
  "be-in-a-relationship": {
    "src": "images/vocabulary/new/be-in-a-relationship.svg",
    "alt": "ソファで寄り添う二人と、その上に浮かぶハートのイラスト。",
    "caption": "恋人同士として交際している状態を be in a relationship「交際している」と言います。"
  },
  "delete-a-message": {
    "src": "images/vocabulary/new/delete-a-message.svg",
    "alt": "スマートフォンの吹き出しがごみ箱に移るイラスト。",
    "caption": "不要なメッセージを選び、ごみ箱へ移しています。delete a message は「メッセージを削除する」という意味です。"
  },
  "build-a-model": {
    "src": "images/vocabulary/new/build-a-model.svg",
    "alt": "作業台の上で船の帆を取り付けて模型を作るイラスト。",
    "caption": "作業台で小さな船の部品を組み立てています。build a model は「模型を作る」という意味です。"
  },
  "see-you-again": {
    "src": "images/vocabulary/new/see-you-again.svg",
    "alt": "旅先の風景を思い浮かべながら、別れ際に手を振り合う二人のイラスト。",
    "caption": "次に会う日を決めずに再会を願う別れのあいさつにも、see you again「また会いましょう」が使えます。"
  },
  "on-weekdays": {
    "src": "images/vocabulary/new/on-weekdays.svg",
    "alt": "月曜から金曜に並んだ印と早起きする人のイラスト。",
    "caption": "土日を除いた月曜から金曜に毎朝早起きしています。on weekdays は「平日に」という意味です。"
  },
  "saut-the-mushrooms": {
    "src": "images/vocabulary/new/saut-the-mushrooms.svg",
    "alt": "フライパンでバターときのこを炒めるイラスト。",
    "caption": "フライパンでバターを溶かして、きのこに火を通しています。sauté the mushrooms は「きのこを炒める」という意味です。"
  },
  "three-for-two": {
    "src": "images/vocabulary/new/three-for-two.svg",
    "alt": "三つの商品をまとめた値札に硬貨が二枚あるイラスト。",
    "caption": "三つ持ち帰っても、払うのは二つ分です。three for two は「3個で2個分の値段」という意味です。"
  },
  "take-a-trip": {
    "src": "images/vocabulary/new/take-a-trip.svg",
    "alt": "旅行かばんを持って家から海岸へ向かう人のイラスト。",
    "caption": "かばんを持って、海岸まで旅行に出ます。take a trip は「旅行をする」という意味です。"
  },
  "clean-the-filter": {
    "src": "images/vocabulary/new/clean-the-filter.svg",
    "alt": "網目のあるフィルターをブラシで掃除しているイラスト。",
    "caption": "フィルターの網に詰まったほこりをブラシで落とします。clean the filter は「フィルターを掃除する」という意味です。"
  },
  "write-the-minutes": {
    "src": "images/vocabulary/new/write-the-minutes.svg",
    "alt": "会議の参加者の前で、決まった内容を用紙に書き込む手元のイラスト。",
    "caption": "会議の話し合いや決定事項を書き残すのが write the minutes「議事録を書く」です。"
  },
  "get-back-together": {
    "src": "images/vocabulary/new/get-back-together.svg",
    "alt": "離れていた二人が近づき、ハートが一つにつながるイラスト。",
    "caption": "別れていた二人が仲直りし、また付き合い始めます。get back together は「よりを戻す」という意味です。"
  },
  "a-group-chat": {
    "src": "images/vocabulary/new/a-group-chat.svg",
    "alt": "三人の発言が一台のスマートフォンの会話欄に並ぶイラスト。",
    "caption": "複数人が同じメッセージ欄に参加する会話が a group chat「グループチャット」です。"
  },
  "play-cards": {
    "src": "images/vocabulary/new/play-cards.svg",
    "alt": "夜にテーブルを囲んでトランプを出す二人のイラスト。",
    "caption": "二人が夜のテーブルで、手札を順に出して遊んでいます。play cards は「カードをする」という意味です。"
  },
  "how-are-you": {
    "src": "images/vocabulary/new/how-are-you.svg",
    "alt": "会った相手に手を上げて話しかけ、笑顔で応じる二人のイラスト。",
    "caption": "会った相手に調子を尋ねるとき、how are you は「お元気ですか」というあいさつです。"
  },
  "on-weekends": {
    "src": "images/vocabulary/new/on-weekends.svg",
    "alt": "各週の最後の二日が色づいた暦と、ソファでくつろぐ人のイラスト。",
    "caption": "毎週の土日には、ソファでくつろいでいます。on weekends は「週末に」という意味です。"
  },
  "cook-over-low-heat": {
    "src": "images/vocabulary/new/cook-over-low-heat.svg",
    "alt": "小さな火で鍋をじっくり温めるイラスト。",
    "caption": "炎を小さく保ち、時間をかけて火を通しています。cook over low heat は「弱火で調理する」という意味です。"
  },
  "mix-and-match": {
    "src": "images/vocabulary/new/mix-and-match.svg",
    "alt": "三色の上着と二色のズボンを自由に組み合わせられるよう並べたイラスト。",
    "caption": "服の色や種類を好みで組み合わせるように、mix and match は「組み合わせ自由」です。"
  },
  "go-backpacking": {
    "src": "images/vocabulary/new/go-backpacking.svg",
    "alt": "大きなバックパックを背負って山道を歩く人のイラスト。",
    "caption": "荷物を背中にまとめて、山道を旅しています。go backpacking は「バックパック旅行をする」という意味です。"
  },
  "check-the-wiring": {
    "src": "images/vocabulary/new/check-the-wiring.svg",
    "alt": "作業員が開いた配線箱の色分けされた線を調べるイラスト。",
    "caption": "機器のつながりや異常がないか見るとき、check the wiring は「配線を確認する」です。"
  },
  "set-the-agenda": {
    "src": "images/vocabulary/new/set-the-agenda.svg",
    "alt": "会議の前に担当者がボードで話し合う項目と順番を示すイラスト。",
    "caption": "会議で何を話し合うかを決めるときは set the agenda「議題を決める」と言います。"
  },
  "feel-at-ease": {
    "src": "images/vocabulary/new/feel-at-ease.svg",
    "alt": "ソファで向き合い、温かい飲み物を前に穏やかに過ごす二人のイラスト。",
    "caption": "安心できる人と肩の力を抜いて過ごすように、feel at ease は「くつろぐ」です。"
  },
  "mute-the-notifications": {
    "src": "images/vocabulary/new/mute-the-notifications.svg",
    "alt": "夜の画面でベルに斜線が入り、通知のスイッチが切れたスマートフォンのイラスト。",
    "caption": "夜に通知音や表示を止めることが mute the notifications「通知をオフにする」です。"
  },
  "play-chess": {
    "src": "images/vocabulary/new/play-chess.svg",
    "alt": "盤を挟んだ二人がチェスの駒を動かすイラスト。",
    "caption": "盤の上で交互に駒を進めています。play chess は「チェスをする」という意味です。"
  },
  "thank-you-very-much": {
    "src": "images/vocabulary/new/thank-you-very-much.svg",
    "alt": "受け取った荷物の上にハートを浮かべて感謝を伝えるイラスト。",
    "caption": "手伝ってくれた相手に感謝の気持ちを伝えています。thank you very much は「どうもありがとう」という意味です。"
  },
  "during-the-week": {
    "src": "images/vocabulary/new/during-the-week.svg",
    "alt": "平日が色づいた暦と、机で仕事をする人のイラスト。",
    "caption": "土日を除く週の間、仕事に取り組んでいます。during the week は「平日の間に」という意味です。"
  },
  "cook-on-high-heat": {
    "src": "images/vocabulary/new/cook-on-high-heat.svg",
    "alt": "フライパンの下で大きな炎が燃えているイラスト。",
    "caption": "火力を上げ、大きな炎で短時間に調理します。cook on high heat は「強火で調理する」という意味です。"
  },
  "while-stocks-last": {
    "src": "images/vocabulary/new/while-stocks-last.svg",
    "alt": "商品が残る棚には値札があり、空の棚には終了の印があるイラスト。",
    "caption": "商品が残っている間だけ特典が使えます。while stocks last は「在庫がある限り」という意味です。"
  },
  "cancel-a-booking": {
    "src": "images/vocabulary/new/cancel-a-booking.svg",
    "alt": "ホテルの予約日と確認票にキャンセルの印が付いたイラスト。",
    "caption": "予約していた宿泊などを取り消すときは cancel a booking「予約をキャンセルする」と言います。"
  },
  "fix-the-heater": {
    "src": "images/vocabulary/new/fix-the-heater.svg",
    "alt": "暖房器具にレンチを当て、上から暖気が上がるイラスト。",
    "caption": "修理した暖房器具が再び暖かくなっています。fix the heater は「暖房器具を直す」という意味です。"
  },
  "add-an-item": {
    "src": "images/vocabulary/new/add-an-item.svg",
    "alt": "リストの末尾に新しい項目を書き足している手元のイラスト。",
    "caption": "リストに項目を一つ増やすとき、add an item は「議題を追加する」です。"
  },
  "be-yourself": {
    "src": "images/vocabulary/new/be-yourself.svg",
    "alt": "鏡の中とパーティーで同じ服装の人が自然に笑うイラスト。",
    "caption": "パーティーでも普段の自分らしく話しています。be yourself は「自然体でいる」という意味です。"
  },
  "share-a-link": {
    "src": "images/vocabulary/new/share-a-link.svg",
    "alt": "一台のスマートフォンから別の端末の会話欄へリンクが送られるイラスト。",
    "caption": "ウェブページを開けるリンクを会話で送ることを share a link「リンクを共有する」と言います。"
  },
  "solve-a-puzzle": {
    "src": "images/vocabulary/new/solve-a-puzzle.svg",
    "alt": "ジグソーパズルで残った空きに最後のピースを合わせるイラスト。",
    "caption": "ピースの位置を見つけて完成させるように、solve a puzzle は「パズルを解く」です。"
  },
  "youre-welcome": {
    "src": "images/vocabulary/new/youre-welcome.svg",
    "alt": "贈り物への感謝を受けて、相手が笑顔で返事をするイラスト。",
    "caption": "お礼を言われた人が笑顔で返しています。you're welcome は「どういたしまして」という意味です。"
  },
  "at-the-weekend": {
    "src": "images/vocabulary/new/at-the-weekend.svg",
    "alt": "暦に印のある土日に二人が店へ出かけるイラスト。",
    "caption": "週の終わりの土日に外出します。at the weekend は「週末に」という意味です。"
  },
  "stir-fry-the-vegetables": {
    "src": "images/vocabulary/new/stir-fry-the-vegetables.svg",
    "alt": "フライパンで色とりどりの野菜を手早く返して炒めるイラスト。",
    "caption": "へらで野菜を混ぜながら、手早く火を通します。stir-fry the vegetables は「野菜を炒める」という意味です。"
  },
  "sell-like-hot-cakes": {
    "src": "images/vocabulary/new/sell-like-hot-cakes.svg",
    "alt": "売り場のおもちゃを次々と買っていく客のイラスト。",
    "caption": "新しいおもちゃが店頭に並ぶと、次々に買われています。sell like hot cakes は「飛ぶように売れる」という意味です。"
  },
  "confirm-your-booking": {
    "src": "images/vocabulary/new/confirm-your-booking.svg",
    "alt": "ノートパソコンの宿泊予約画面で日付に確認の印が付いたイラスト。",
    "caption": "予約内容や成立したことを確かめるとき、confirm your booking は「予約を確認する」です。"
  },
  "the-sink-is-clogged": {
    "src": "images/vocabulary/new/the-sink-is-clogged.svg",
    "alt": "排水口がふさがって、水が流れずにたまった流しのイラスト。",
    "caption": "水が排水口から抜けない状態を the sink is clogged「流しが詰まっている」と言います。"
  },
  "move-on-to-the-next-topic": {
    "src": "images/vocabulary/new/move-on-to-the-next-topic.svg",
    "alt": "会話が時刻の話からメールの話に移るイラスト。",
    "caption": "一つの話題を終え、次に別の話題を取り上げます。move on to the next topic は「次の話題に移る」という意味です。"
  },
  "get-up-early": {
    "src": "images/vocabulary/new/get-up-early.svg",
    "alt": "朝日が差す窓辺で、ベッドから起きて伸びをする人のイラスト。",
    "caption": "朝の早い時間に起きることが get up early「早起きする」です。"
  },
  "send-a-reminder": {
    "src": "images/vocabulary/new/send-a-reminder.svg",
    "alt": "予定を知らせるメッセージを相手のスマートフォンに送るイラスト。",
    "caption": "予定を忘れないよう、相手に通知を送ります。send a reminder は「リマインダーを送る」という意味です。"
  },
  "put-together-a-puzzle": {
    "src": "images/vocabulary/new/put-together-a-puzzle.svg",
    "alt": "子どもたちがパズルのピースを机で組み合わせるイラスト。",
    "caption": "形が合うところを探して、ピースをつなげています。put together a puzzle は「パズルを組み立てる」という意味です。"
  },
  "no-problem": {
    "src": "images/vocabulary/new/no-problem.svg",
    "alt": "重い箱を抱えた相手に、もう一人が手を貸そうとするイラスト。",
    "caption": "頼みを快く引き受けるとき、no problem は「問題ないよ」と相手を安心させる表現です。"
  },
  "in-the-morning": {
    "src": "images/vocabulary/new/in-the-morning.svg",
    "alt": "昇ったばかりの太陽が窓に見え、机で勉強する人のイラスト。",
    "caption": "朝から昼までの時間帯に机に向かっています。in the morning は「午前中に」という意味です。"
  },
  "heat-through": {
    "src": "images/vocabulary/new/heat-through.svg",
    "alt": "オーブンで温めた料理の断面で中心まで熱が届いているイラスト。",
    "caption": "外側だけでなく中心まで熱が通るよう温めます。heat through は「中まで温める」という意味です。"
  },
  "fly-off-the-shelves": {
    "src": "images/vocabulary/new/fly-off-the-shelves.svg",
    "alt": "売り場の棚からバッグが次々になくなっていくイラスト。",
    "caption": "バッグが短時間で次々と買われ、棚が空いていきます。fly off the shelves は「飛ぶように売れる」という意味です。"
  },
  "extend-your-stay": {
    "src": "images/vocabulary/new/extend-your-stay.svg",
    "alt": "ホテルの宿泊日程に新しい宿泊日を付け足したカレンダーのイラスト。",
    "caption": "宿にいる日数を予定より増やすことが extend your stay「滞在を延ばす」です。"
  },
  "the-pipe-is-leaking": {
    "src": "images/vocabulary/new/the-pipe-is-leaking.svg",
    "alt": "流しの下で、排水管の継ぎ目から水滴が落ちるイラスト。",
    "caption": "流しの下などで管から水が漏れていると伝える文が the pipe is leaking「パイプが漏れている」です。"
  },
  "come-back-to-that-later": {
    "src": "images/vocabulary/new/come-back-to-that-later.svg",
    "alt": "別の話題を挟み、時間を置いて最初の吹き出しに戻るイラスト。",
    "caption": "いったん話題を変え、時間を置いてから元の話を再開します。come back to that later は「後で戻る」という意味です。"
  },
  "have-a-nap": {
    "src": "images/vocabulary/new/have-a-nap.svg",
    "alt": "日が差す部屋で布団をかぶって短く眠る人のイラスト。",
    "caption": "昼間に横になり、少しの間だけ眠っています。have a nap は「昼寝をする」という意味です。"
  },
  "confirm-by-email": {
    "src": "images/vocabulary/new/confirm-by-email.svg",
    "alt": "金曜日の印と、確認のチェックが付いたメールのイラスト。",
    "caption": "期日までにメールを送り、内容を確認しています。confirm by email は「メールで確認する」という意味です。"
  },
  "do-a-crossword": {
    "src": "images/vocabulary/new/do-a-crossword.svg",
    "alt": "黒いマスと空欄を組み合わせたパズルに鉛筆で取り組む人のイラスト。",
    "caption": "縦と横の手がかりから言葉を入れる遊びをすることが do a crossword「クロスワードをする」です。"
  },
  "my-pleasure": {
    "src": "images/vocabulary/new/my-pleasure.svg",
    "alt": "荷物を持つのを手伝い、ハートを添えて笑顔で応じる人のイラスト。",
    "caption": "お礼を言われ、喜んで手伝ったと伝える返しが my pleasure「こちらこそ」「光栄です」です。"
  },
  "in-the-evening": {
    "src": "images/vocabulary/new/in-the-evening.svg",
    "alt": "窓に日暮れの空が見え、二人でテレビを見るイラスト。",
    "caption": "夕方から夜にかけて、家でテレビを見ています。in the evening は「夕方に、夜に」という意味です。"
  },
  "bring-to-a-simmer": {
    "src": "images/vocabulary/new/bring-to-a-simmer.svg",
    "alt": "小さな泡が出はじめた鍋にふたをしようとするイラスト。",
    "caption": "ぐらぐら沸く手前まで温め、小さな泡が出たところで火加減を保ちます。bring to a simmer は「沸騰直前まで温める」という意味です。"
  },
  "hot-item": {
    "src": "images/vocabulary/new/hot-item.svg",
    "alt": "値札のついた商品にハートが浮かび、客が集まるイラスト。",
    "caption": "今、多くの客が欲しがる商品に注目が集まっています。hot item は「人気商品」という意味です。"
  },
  "stay-with-a-family": {
    "src": "images/vocabulary/new/stay-with-a-family.svg",
    "alt": "旅行かばんを持った人が、郊外の家で家族に迎えられるイラスト。",
    "caption": "旅先の家で、その家族と一緒に過ごします。stay with a family は「家庭に滞在する」という意味です。"
  },
  "turn-off-the-water": {
    "src": "images/vocabulary/new/turn-off-the-water.svg",
    "alt": "蛇口をひねると水滴が止まる様子を並べたイラスト。",
    "caption": "蛇口の取っ手を閉め、水の流れを止めています。turn off the water は「水を止める」という意味です。"
  },
  "keep-it-short": {
    "src": "images/vocabulary/new/keep-it-short.svg",
    "alt": "長い吹き出しが一行の短い吹き出しに変わるイラスト。",
    "caption": "伝えたいことを絞って、ひと言で伝えています。keep it short は「手短にする」という意味です。"
  },
  "have-a-nightmare": {
    "src": "images/vocabulary/new/have-a-nightmare.svg",
    "alt": "眠る人が怖い怪物を夢に見て、眉をひそめているイラスト。",
    "caption": "怖い夢にうなされるように、have a nightmare は「悪夢を見る」です。"
  },
  "apologize-for-the-late-reply": {
    "src": "images/vocabulary/new/apologize-for-the-late-reply.svg",
    "alt": "時計を挟んで返事の封筒が届き、送り手が頭を下げるイラスト。",
    "caption": "返信まで時間がかかったことを謝っています。apologize for the late reply は「返信が遅いことを詫びる」という意味です。"
  },
  "keep-a-diary": {
    "src": "images/vocabulary/new/keep-a-diary.svg",
    "alt": "開いたノートに書き込み、暦にも記録が増えているイラスト。",
    "caption": "日々の出来事をノートに書き残しています。keep a diary は「日記をつける」という意味です。"
  },
  "never-mind": {
    "src": "images/vocabulary/new/never-mind.svg",
    "alt": "割れたカップを前に、落ち込む人を相手が穏やかになだめるイラスト。",
    "caption": "失敗を責めずに大丈夫だと伝えるとき、never mind は「気にしないで」です。"
  },
  "at-night": {
    "src": "images/vocabulary/new/at-night.svg",
    "alt": "窓の外に月が見え、ランプのそばで読書する人のイラスト。",
    "caption": "日が落ちた夜に、ランプをつけて本を読んでいます。at night は「夜に」という意味です。"
  },
  "boil-until-tender": {
    "src": "images/vocabulary/new/boil-until-tender.svg",
    "alt": "湯が沸いた鍋から取り出したジャガイモにフォークがすっと刺さっている場面のイラスト。",
    "caption": "湯が沸いた鍋から取り出したジャガイモにフォークがすっと刺さっている場面です。boil until tender は「柔らかくなるまでゆでる」という意味です。"
  },
  "latest-model": {
    "src": "images/vocabulary/new/latest-model.svg",
    "alt": "以前の機種の隣に、カレンダーの最新の日付と新しい機種が示されたイラスト。",
    "caption": "製品のいちばん新しい型を latest model「最新モデル」と呼びます。"
  },
  "local-food": {
    "src": "images/vocabulary/new/local-food.svg",
    "alt": "町の店先で、地元ならではの魚料理が出されている場面のイラスト。",
    "caption": "町の店先で、地元ならではの魚料理が出されている場面です。local food は「地元の料理」という意味です。"
  },
  "shut-off-the-gas": {
    "src": "images/vocabulary/new/shut-off-the-gas.svg",
    "alt": "ガスコンロのつまみを回して炎を消す場面のイラスト。",
    "caption": "ガスコンロのつまみを回して炎を消す場面です。shut off the gas は「ガスを止める」という意味です。"
  },
  "be-on-the-same-page": {
    "src": "images/vocabulary/new/be-on-the-same-page.svg",
    "alt": "二人が同じ資料を指さし、共有した理解にチェックが付いたイラスト。",
    "caption": "物事の見方や進め方について理解が一致しているとき、be on the same page は「認識を共有している」です。"
  },
  "have-a-dream": {
    "src": "images/vocabulary/new/have-a-dream.svg",
    "alt": "眠っている人が空を泳ぐ魚を夢に見ているイラスト。",
    "caption": "眠っているときに何かの夢を見ることを have a dream「夢を見る」と言います。"
  },
  "thank-you-for-your-email": {
    "src": "images/vocabulary/new/thank-you-for-your-email.svg",
    "alt": "受け取ったメールに、ハートを添えた返信を送る場面のイラスト。",
    "caption": "受け取ったメールに、ハートを添えた返信を送る場面です。thank you for your email は「メールありがとうございます」という意味です。"
  },
  "write-a-blog": {
    "src": "images/vocabulary/new/write-a-blog.svg",
    "alt": "料理の写真を添えたウェブページに、記事を書き込む様子を描いたイラスト。",
    "caption": "料理などについてウェブ上に記事を書くことが write a blog「ブログを書く」です。"
  },
  "excuse-me": {
    "src": "images/vocabulary/new/excuse-me.svg",
    "alt": "通りで駅の場所を尋ねるために相手に声をかける人のイラスト。",
    "caption": "道を聞くなど、相手に丁寧に声をかけるときは excuse me「すみません」と言います。"
  },
  "early-in-the-morning": {
    "src": "images/vocabulary/new/early-in-the-morning.svg",
    "alt": "朝日が地平線に顔を出す頃にランニングする場面のイラスト。",
    "caption": "朝日が地平線に顔を出す頃にランニングする場面です。early in the morning は「朝早く」という意味です。"
  },
  "cook-until-golden": {
    "src": "images/vocabulary/new/cook-until-golden.svg",
    "alt": "フライパンの中で食材の両面がきつね色に焼ける場面のイラスト。",
    "caption": "フライパンの中で食材の両面がきつね色に焼ける場面です。cook until golden は「きつね色になるまで調理する」という意味です。"
  },
  "limited-edition": {
    "src": "images/vocabulary/new/limited-edition.svg",
    "alt": "特別な装丁の品物が同じシリーズで少数だけ並ぶイラスト。",
    "caption": "作る数や販売の機会が限られた版を limited edition「限定版」と呼びます。"
  },
  "go-camping": {
    "src": "images/vocabulary/new/go-camping.svg",
    "alt": "湖のほとりにテントを張ってキャンプをする場面のイラスト。",
    "caption": "湖のほとりにテントを張ってキャンプをする場面です。go camping は「キャンプに行く」という意味です。"
  },
  "check-the-smoke-alarm": {
    "src": "images/vocabulary/new/check-the-smoke-alarm.svg",
    "alt": "天井の火災報知器を押して、試験音が鳴るかを確かめるイラスト。",
    "caption": "火災報知器が正常に作動するか確認することを check the smoke alarm「火災報知器を確認する」と言います。"
  },
  "have-a-quick-word": {
    "src": "images/vocabulary/new/have-a-quick-word.svg",
    "alt": "立ち止まった相手に、時計のマークを添えて話しかけるイラスト。",
    "caption": "短い時間だけ話したいと頼むとき、have a quick word は「少し話す」という表現です。"
  },
  "sleep-badly": {
    "src": "images/vocabulary/new/sleep-badly.svg",
    "alt": "夜中に何度も寝返りを打ち、困った顔をする場面のイラスト。",
    "caption": "夜中に何度も寝返りを打ち、困った顔をする場面です。sleep badly は「眠りが浅い」という意味です。"
  },
  "looking-forward-to-your-reply": {
    "src": "images/vocabulary/new/looking-forward-to-your-reply.svg",
    "alt": "送ったメールの返信を待つことを、メール画面と時計で表したイラスト。",
    "caption": "メールの末尾で相手からの返事を待っていると伝える表現が looking forward to your reply「お返事お待ちしています」です。"
  },
  "learn-a-skill": {
    "src": "images/vocabulary/new/learn-a-skill.svg",
    "alt": "動画で手本を見ながら、木材をのこぎりで切る練習をする場面のイラスト。",
    "caption": "動画で手本を見ながら、木材をのこぎりで切る練習をする場面です。learn a skill は「技能を身につける」という意味です。"
  },
  "sorry-about-that": {
    "src": "images/vocabulary/new/sorry-about-that.svg",
    "alt": "割ってしまった鉢の前で相手に頭を下げる場面のイラスト。",
    "caption": "割ってしまった鉢の前で相手に頭を下げる場面です。sorry about that は「それはごめん」という意味です。"
  },
  "late-at-night": {
    "src": "images/vocabulary/new/late-at-night.svg",
    "alt": "月が出た窓のそばで夜遅くまでパソコンに向かう場面のイラスト。",
    "caption": "月が出た窓のそばで夜遅くまでパソコンに向かう場面です。late at night は「夜遅く」という意味です。"
  },
  "let-it-cool": {
    "src": "images/vocabulary/new/let-it-cool.svg",
    "alt": "焼き上がったケーキを網に置き、蒸気が引くまで待つイラスト。",
    "caption": "熱い料理を切る前などにそのまま冷ますことが let it cool「冷ましておく」です。"
  },
  "on-the-shelf": {
    "src": "images/vocabulary/new/on-the-shelf.svg",
    "alt": "牛乳のパックが棚の板の上に置かれているイラスト。",
    "caption": "物が棚の板の上にあることを on the shelf「棚に」と言います。"
  },
  "rent-a-room": {
    "src": "images/vocabulary/new/rent-a-room.svg",
    "alt": "部屋を借りる人が料金を支払い、鍵を受け取る場面のイラスト。",
    "caption": "部屋を借りる人が料金を支払い、鍵を受け取る場面です。rent a room は「部屋を借りる」という意味です。"
  },
  "change-the-smoke-alarm-battery": {
    "src": "images/vocabulary/new/change-the-smoke-alarm-battery.svg",
    "alt": "火災報知器のカバーを外し、古い電池と交換用の電池を並べたイラスト。",
    "caption": "火災報知器の古い電池を新しいものに交換することを change the smoke alarm battery「火災報知器の電池を替える」と言います。"
  },
  "talk-things-over": {
    "src": "images/vocabulary/new/talk-things-over.svg",
    "alt": "テーブルを挟んで二人が順番に考えを話す場面のイラスト。",
    "caption": "テーブルを挟んで二人が順番に考えを話す場面です。talk things over は「じっくり話し合う」という意味です。"
  },
  "cant-sleep": {
    "src": "images/vocabulary/new/cant-sleep.svg",
    "alt": "布団に入っても目が閉じられず夜更けの時計を見ている場面のイラスト。",
    "caption": "布団に入っても目が閉じられず夜更けの時計を見ている場面です。can't sleep は「眠れない」という意味です。"
  },
  "best-regards": {
    "src": "images/vocabulary/new/best-regards.svg",
    "alt": "手紙の一番下に結びの挨拶を書き添える場面のイラスト。",
    "caption": "手紙の一番下に結びの挨拶を書き添える場面です。best regards は「よろしくお願いします(結び)」という意味です。"
  },
  "join-a-club": {
    "src": "images/vocabulary/new/join-a-club.svg",
    "alt": "カメラを持った新人が写真クラブの仲間に加わる場面のイラスト。",
    "caption": "カメラを持った新人が写真クラブの仲間に加わる場面です。join a club は「クラブに入る」という意味です。"
  },
  "take-care": {
    "src": "images/vocabulary/new/take-care.svg",
    "alt": "帰宅する相手に手を振り、足元に気をつけるよう声をかける場面のイラスト。",
    "caption": "帰宅する相手に手を振り、足元に気をつけるよう声をかける場面です。take care は「気をつけて」「お大事に」という意味です。"
  },
  "first-thing-in-the-morning": {
    "src": "images/vocabulary/new/first-thing-in-the-morning.svg",
    "alt": "朝日を背に、起きて最初にメールを確認する場面のイラスト。",
    "caption": "朝日を背に、起きて最初にメールを確認する場面です。first thing in the morning は「朝一番に」という意味です。"
  },
  "reheat-the-leftovers": {
    "src": "images/vocabulary/new/reheat-the-leftovers.svg",
    "alt": "冷蔵庫から出した残り物を電子レンジで温め直す場面のイラスト。",
    "caption": "冷蔵庫から出した残り物を電子レンジで温め直す場面です。reheat the leftovers は「残り物を温め直す」という意味です。"
  },
  "top-shelf": {
    "src": "images/vocabulary/new/top-shelf.svg",
    "alt": "いちばん高い棚の瓶に手を伸ばしているイラスト。",
    "caption": "何段かある棚のいちばん上の段が top shelf「一番上の棚」です。"
  },
  "tourist-information": {
    "src": "images/vocabulary/new/tourist-information.svg",
    "alt": "旅行者が案内所のカウンターで地図を受け取る場面のイラスト。",
    "caption": "旅行者が案内所のカウンターで地図を受け取る場面です。tourist information は「観光案内所」という意味です。"
  },
  "keep-a-fire-extinguisher": {
    "src": "images/vocabulary/new/keep-a-fire-extinguisher.svg",
    "alt": "部屋の出入口のそばに消火器が備え付けられているイラスト。",
    "caption": "必要なときに使えるよう消火器を備えることが keep a fire extinguisher「消火器を置いておく」です。"
  },
  "clear-up-a-misunderstanding": {
    "src": "images/vocabulary/new/clear-up-a-misunderstanding.svg",
    "alt": "食い違った話を確かめ直し、二人の理解が一致する場面のイラスト。",
    "caption": "食い違った話を確かめ直し、二人の理解が一致する場面です。clear up a misunderstanding は「誤解を解く」という意味です。"
  },
  "be-wide-awake": {
    "src": "images/vocabulary/new/be-wide-awake.svg",
    "alt": "真夜中なのに、ベッドの上で大きく目を見開く場面のイラスト。",
    "caption": "真夜中なのに、ベッドの上で大きく目を見開く場面です。be wide awake は「すっかり目が覚めている」という意味です。"
  },
  "dear-sir-or-madam": {
    "src": "images/vocabulary/new/dear-sir-or-madam.svg",
    "alt": "手紙の最初の一行が強調され、二人の宛先候補が示されているイラスト。",
    "caption": "宛名が分からない相手への手紙を書き始めるとき、dear sir or madam は「ご担当者様」です。"
  },
  "spend-time-outdoors": {
    "src": "images/vocabulary/new/spend-time-outdoors.svg",
    "alt": "子どもたちが公園でボール遊びをして過ごす場面のイラスト。",
    "caption": "子どもたちが公園でボール遊びをして過ごす場面です。spend time outdoors は「外で時間を過ごす」という意味です。"
  },
  "happy-birthday": {
    "src": "images/vocabulary/new/happy-birthday.svg",
    "alt": "ろうそくの立った誕生日ケーキを囲んで二人を祝う場面のイラスト。",
    "caption": "ろうそくの立った誕生日ケーキを囲んで二人を祝う場面です。happy birthday は「お誕生日おめでとう」という意味です。"
  },
  "right-after-breakfast": {
    "src": "images/vocabulary/new/right-after-breakfast.svg",
    "alt": "朝食の皿を空にするとすぐに玄関を出る場面のイラスト。",
    "caption": "朝食の皿を空にするとすぐに玄関を出る場面です。right after breakfast は「朝食直後に」という意味です。"
  },
  "cook-from-scratch": {
    "src": "images/vocabulary/new/cook-from-scratch.svg",
    "alt": "野菜を切るところから始めて鍋で料理を手作りする場面のイラスト。",
    "caption": "野菜を切るところから始めて鍋で料理を手作りする場面です。cook from scratch は「一から手作りする」という意味です。"
  },
  "read-the-small-print": {
    "src": "images/vocabulary/new/read-the-small-print.svg",
    "alt": "虫眼鏡で拡大して契約書の隅の小さな注意書きを読む場面のイラスト。",
    "caption": "虫眼鏡で拡大して契約書の隅の小さな注意書きを読む場面です。read the small print は「細かい注意書きを読む」という意味です。"
  },
  "travel-guide": {
    "src": "images/vocabulary/new/travel-guide.svg",
    "alt": "旗を持った旅行ガイドが観光客に建物を案内する場面のイラスト。",
    "caption": "旗を持った旅行ガイドが観光客に建物を案内する場面です。travel guide は「旅行ガイド」「ガイドさん」という意味です。"
  },
  "a-safety-check": {
    "src": "images/vocabulary/new/a-safety-check.svg",
    "alt": "室内の火災報知器や消火器を、点検票を持った人が確認するイラスト。",
    "caption": "設備の異常がないか確かめる作業は a safety check「安全点検」です。"
  },
  "bring-up-a-topic": {
    "src": "images/vocabulary/new/bring-up-a-topic.svg",
    "alt": "会話の途中で一人が新しい話題を持ち出す場面のイラスト。",
    "caption": "会話の途中で一人が新しい話題を持ち出す場面です。bring up a topic は「話題を持ち出す」という意味です。"
  },
  "have-trouble-sleeping": {
    "src": "images/vocabulary/new/have-trouble-sleeping.svg",
    "alt": "寝つけずに、時間がたっても布団の中で困った顔をする場面のイラスト。",
    "caption": "寝つけずに、時間がたっても布団の中で困った顔をする場面です。have trouble sleeping は「眠るのに苦労する」という意味です。"
  },
  "to-whom-it-may-concern": {
    "src": "images/vocabulary/new/to-whom-it-may-concern.svg",
    "alt": "受取人の名前を指定せず、窓口に届ける手紙の書き出しを示したイラスト。",
    "caption": "担当する人に広く宛てた文書の書き出しに、to whom it may concern「ご担当者様」が使われます。"
  },
  "enjoy-the-outdoors": {
    "src": "images/vocabulary/new/enjoy-the-outdoors.svg",
    "alt": "ハイカーたちが山に登り、景色を楽しむ場面のイラスト。",
    "caption": "ハイカーたちが山に登り、景色を楽しむ場面です。enjoy the outdoors は「アウトドアを楽しむ」という意味です。"
  },
  "congratulations-on": {
    "src": "images/vocabulary/new/congratulations-on.svg",
    "alt": "新しい仕事を示すかばんを前に、相手を笑顔で祝うイラスト。",
    "caption": "仕事が決まった相手を祝うときの congratulations on は「〜おめでとう」です。"
  },
  "before-bed": {
    "src": "images/vocabulary/new/before-bed.svg",
    "alt": "寝る直前に、月が出た窓のそばで本を読む場面のイラスト。",
    "caption": "寝る直前に、月が出た窓のそばで本を読む場面です。before bed は「寝る前に」という意味です。"
  },
  "turn-on-the-oven": {
    "src": "images/vocabulary/new/turn-on-the-oven.svg",
    "alt": "オーブンの起動ボタンを押し、庫内が加熱され始めるイラスト。",
    "caption": "料理の前にオーブンの電源を入れることが turn on the oven「オーブンをつける」です。"
  },
  "terms-and-conditions": {
    "src": "images/vocabulary/new/terms-and-conditions.svg",
    "alt": "取り決めが並んだ書類を虫眼鏡で拡大し、一項目ずつ読むイラスト。",
    "caption": "サービスの使い方や約束を定めた文書が terms and conditions「利用規約」です。"
  },
  "souvenir-shop": {
    "src": "images/vocabulary/new/souvenir-shop.svg",
    "alt": "旅行先の名所をかたどった小物や贈り物が土産物店に並ぶ場面のイラスト。",
    "caption": "旅行先の名所をかたどった小物や贈り物が土産物店に並ぶ場面です。souvenir shop は「土産物店」という意味です。"
  },
  "a-house-inspection": {
    "src": "images/vocabulary/new/a-house-inspection.svg",
    "alt": "点検員が家の外壁を調べ、チェック表に結果を記す場面のイラスト。",
    "caption": "点検員が家の外壁を調べ、チェック表に結果を記す場面です。a house inspection は「家の点検」という意味です。"
  },
  "put-forward-a-proposal": {
    "src": "images/vocabulary/new/put-forward-a-proposal.svg",
    "alt": "会議中に一人が提案書を仲間の前に差し出す場面のイラスト。",
    "caption": "会議中に一人が提案書を仲間の前に差し出す場面です。put forward a proposal は「提案を出す」という意味です。"
  },
  "have-a-good-nights-sleep": {
    "src": "images/vocabulary/new/have-a-good-nights-sleep.svg",
    "alt": "月が出てから朝日が昇るまで、布団の中でぐっすり眠る場面のイラスト。",
    "caption": "月が出てから朝日が昇るまで、布団の中でぐっすり眠る場面です。have a good night's sleep は「ぐっすり眠る」という意味です。"
  },
  "write-an-email-in-english": {
    "src": "images/vocabulary/new/write-an-email-in-english.svg",
    "alt": "英語を思い浮かべながらパソコンでメールを書く場面のイラスト。",
    "caption": "英語を思い浮かべながらパソコンでメールを書く場面です。write an email in English は「英語でメールを書く」という意味です。"
  },
  "have-a-barbecue": {
    "src": "images/vocabulary/new/have-a-barbecue.svg",
    "alt": "庭で二人がグリルを囲んで食材を焼くイラスト。",
    "caption": "屋外のグリルで食べ物を焼いて楽しむことを have a barbecue「バーベキューをする」と言います。"
  },
  "good-luck": {
    "src": "images/vocabulary/new/good-luck.svg",
    "alt": "試験に向かう人に声をかけ、うまくいくよう願う場面のイラスト。",
    "caption": "試験に向かう人に声をかけ、うまくいくよう願う場面です。good luck は「幸運を祈る」「頑張って」という意味です。"
  },
  "after-dinner": {
    "src": "images/vocabulary/new/after-dinner.svg",
    "alt": "夕食を終えてから、月明かりの下を散歩する場面のイラスト。",
    "caption": "夕食を終えてから、月明かりの下を散歩する場面です。after dinner は「夕食後に」という意味です。"
  },
  "set-the-oven-temperature": {
    "src": "images/vocabulary/new/set-the-oven-temperature.svg",
    "alt": "オーブンの温度つまみを回して、設定を変えるイラスト。",
    "caption": "焼く温度を決めてつまみを合わせることが set the oven temperature「オーブンの温度を設定する」です。"
  },
  "loyalty-card": {
    "src": "images/vocabulary/new/loyalty-card.svg",
    "alt": "買い物のたびにスタンプを集めるポイントカード場面のイラスト。",
    "caption": "買い物のたびにスタンプを集めるポイントカード場面です。loyalty card は「ポイントカード」という意味です。"
  },
  "local-time": {
    "src": "images/vocabulary/new/local-time.svg",
    "alt": "飛行機で着いた旅先の時計を見て現地時刻を確かめる場面のイラスト。",
    "caption": "飛行機で着いた旅先の時計を見て現地時刻を確かめる場面です。local time は「現地時間」という意味です。"
  },
  "sign-the-contract": {
    "src": "images/vocabulary/new/sign-the-contract.svg",
    "alt": "契約書の署名欄にペンで署名する手元のイラスト。",
    "caption": "契約の内容に同意して書類に名前を書くことが sign the contract「契約書に署名する」です。"
  },
  "call-off-the-deal": {
    "src": "images/vocabulary/new/call-off-the-deal.svg",
    "alt": "取引の書類に取り消しの印が付き、受け渡しが中止になる場面のイラスト。",
    "caption": "取引の書類に取り消しの印が付き、受け渡しが中止になる場面です。call off the deal は「取引を中止する」という意味です。"
  },
  "feel-worn-out": {
    "src": "images/vocabulary/new/feel-worn-out.svg",
    "alt": "仕事を終えて疲れ果て、肩を落として椅子にもたれる場面のイラスト。",
    "caption": "仕事を終えて疲れ果て、肩を落として椅子にもたれる場面です。feel worn out は「疲れ果てている」という意味です。"
  },
  "send-it-by-email": {
    "src": "images/vocabulary/new/send-it-by-email.svg",
    "alt": "書類を添付したメールを相手のパソコンへ送る場面のイラスト。",
    "caption": "書類を添付したメールを相手のパソコンへ送る場面です。send it by email は「メールで送る」という意味です。"
  },
  "sit-around-a-fire": {
    "src": "images/vocabulary/new/sit-around-a-fire.svg",
    "alt": "夜に三人がたき火を囲んで腰を下ろすイラスト。",
    "caption": "たき火の周りに集まって座ることが sit around a fire「火を囲んで座る」です。"
  },
  "all-the-best": {
    "src": "images/vocabulary/new/all-the-best.svg",
    "alt": "新しい家へ向かう人に、これからの幸運を願って手を振る場面のイラスト。",
    "caption": "新しい家へ向かう人に、これからの幸運を願って手を振る場面です。all the best は「幸運を祈ります」という意味です。"
  },
  "before-dinner": {
    "src": "images/vocabulary/new/before-dinner.svg",
    "alt": "夕食が並ぶ前にシャワーを浴びる場面のイラスト。",
    "caption": "夕食が並ぶ前にシャワーを浴びる場面です。before dinner は「夕食前に」という意味です。"
  },
  "place-in-the-oven": {
    "src": "images/vocabulary/new/place-in-the-oven.svg",
    "alt": "天板に載せた食材を開いたオーブンの中に入れる場面のイラスト。",
    "caption": "天板に載せた食材を開いたオーブンの中に入れる場面です。place in the oven は「オーブンに入れる」という意味です。"
  },
  "loyalty-points": {
    "src": "images/vocabulary/new/loyalty-points.svg",
    "alt": "店のレジのそばに星の印が並ぶポイントカードがあるイラスト。",
    "caption": "買い物に応じてお店からもらえる「ポイント」が loyalty points です。"
  },
  "adjust-to-the-time-difference": {
    "src": "images/vocabulary/new/adjust-to-the-time-difference.svg",
    "alt": "旅先の時計に合わせ、数日かけて昼夜のリズムを取り戻す場面のイラスト。",
    "caption": "旅先の時計に合わせ、数日かけて昼夜のリズムを取り戻す場面です。adjust to the time difference は「時差に慣れる」という意味です。"
  },
  "pack-the-boxes": {
    "src": "images/vocabulary/new/pack-the-boxes.svg",
    "alt": "衣類や本を段ボール箱に詰めて荷造りする場面のイラスト。",
    "caption": "衣類や本を段ボール箱に詰めて荷造りする場面です。pack the boxes は「箱に荷物を詰める」という意味です。"
  },
  "put-off-a-decision": {
    "src": "images/vocabulary/new/put-off-a-decision.svg",
    "alt": "結論を出す日をカレンダーの先の日付へ移す場面のイラスト。",
    "caption": "結論を出す日をカレンダーの先の日付へ移す場面です。put off a decision は「決定を先延ばしにする」という意味です。"
  },
  "be-exhausted": {
    "src": "images/vocabulary/new/be-exhausted.svg",
    "alt": "仕事用のかばんを置き、ソファで力なくうなだれる人のイラスト。",
    "caption": "仕事のあと動く元気もないほど疲れることが be exhausted「へとへとだ」です。"
  },
  "email-someone-back": {
    "src": "images/vocabulary/new/email-someone-back.svg",
    "alt": "受け取った青い封筒に対し、黄色い封筒を相手に送り返す人たちのイラスト。",
    "caption": "受け取った青い封筒に対し、黄色い封筒を相手に送り返す人たち場面です。email someone back は「〜にメールで返信する」。"
  },
  "watch-the-sunset": {
    "src": "images/vocabulary/new/watch-the-sunset.svg",
    "alt": "海に沈むオレンジ色の夕日を眺めている人のイラスト。",
    "caption": "海に沈むオレンジ色の夕日を眺めている人場面です。watch the sunset は「夕日を眺める」。"
  },
  "say-hello-to": {
    "src": "images/vocabulary/new/say-hello-to.svg",
    "alt": "ハートで示した挨拶を真ん中の人が別の人へ取り次ぐイラスト。",
    "caption": "ハートで示した挨拶を真ん中の人が別の人へ取り次ぐ場面です。say hello to は「よろしく伝える」。"
  },
  "at-noon": {
    "src": "images/vocabulary/new/at-noon.svg",
    "alt": "太陽が高く上がり、時計の針が真上で重なる時刻に食卓を囲むイラスト。",
    "caption": "昼の十二時に食事をするように、at noon は「正午に」です。"
  },
  "take-out-of-the-oven": {
    "src": "images/vocabulary/new/take-out-of-the-oven.svg",
    "alt": "ミトンをつけた手がオーブンから焼きたての天板を引き出すイラスト。",
    "caption": "焼き上がった料理などを take out of the oven するのは「オーブンから出す」ことです。"
  },
  "collect-points": {
    "src": "images/vocabulary/new/collect-points.svg",
    "alt": "店を訪れるたびカードに星が一つずつ増えるイラスト。",
    "caption": "来店や買い物のたびに印が増えるように、collect points は「ポイントをためる」です。"
  },
  "culture-shock": {
    "src": "images/vocabulary/new/culture-shock.svg",
    "alt": "慣れない食事の作法を前に、旅行者が戸惑うイラスト。",
    "caption": "旅先で慣れない食事の作法に驚くような経験が culture shock「カルチャーショック」です。"
  },
  "unpack-the-boxes": {
    "src": "images/vocabulary/new/unpack-the-boxes.svg",
    "alt": "引っ越しの箱を開け、しまっていた食器を取り出す人のイラスト。",
    "caption": "箱を開けて中身を取り出すことが unpack the boxes「箱を開けて荷ほどきする」です。"
  },
  "set-up-a-meeting": {
    "src": "images/vocabulary/new/set-up-a-meeting.svg",
    "alt": "カレンダーに日を選び、複数人の会議を予定に入れるイラスト。",
    "caption": "カレンダーに日を選び、複数人の会議を予定に入れる場面です。set up a meeting は「会議を設定する」。"
  },
  "run-out-of-energy": {
    "src": "images/vocabulary/new/run-out-of-energy.svg",
    "alt": "残量がほぼ空の電池の横で疲れた顔をする人のイラスト。",
    "caption": "run out of energy は「エネルギーがなくなる」。"
  },
  "reach-out-to-someone": {
    "src": "images/vocabulary/new/reach-out-to-someone.svg",
    "alt": "一方の人が電話で相手に連絡を取るイラスト。",
    "caption": "一方の人が電話で相手に連絡を取る場面です。reach out to someone は「〜に連絡を取る」。"
  },
  "watch-the-sunrise": {
    "src": "images/vocabulary/new/watch-the-sunrise.svg",
    "alt": "山の向こうから昇る朝日を眺める人のイラスト。",
    "caption": "山の向こうから昇る朝日を眺める人場面です。watch the sunrise は「日の出を眺める」。"
  },
  "give-my-regards": {
    "src": "images/vocabulary/new/give-my-regards.svg",
    "alt": "預かった挨拶を右側の相手へ届けるイラスト。",
    "caption": "預かった挨拶を右側の相手へ届ける場面です。give my regards は「よろしくお伝えください」。"
  },
  "around-midnight": {
    "src": "images/vocabulary/new/around-midnight.svg",
    "alt": "夜の窓と、針が深夜の12時付近を指す時計のイラスト。",
    "caption": "around midnight は「真夜中ごろ」。"
  },
  "bake-until-golden": {
    "src": "images/vocabulary/new/bake-until-golden.svg",
    "alt": "白っぽい生地をオーブンできつね色のパンに焼き上げるイラスト。",
    "caption": "白っぽい生地をオーブンできつね色のパンに焼き上げる場面です。bake until golden は「きつね色になるまで焼く」。"
  },
  "redeem-points": {
    "src": "images/vocabulary/new/redeem-points.svg",
    "alt": "星の印がたまったカードを景品の箱に交換するイラスト。",
    "caption": "たまったポイントを景品などに交換することが redeem points「ポイントを使う」です。"
  },
  "get-around-the-city": {
    "src": "images/vocabulary/new/get-around-the-city.svg",
    "alt": "ビルの並ぶ市内を車で移動するイラスト。",
    "caption": "ビルの並ぶ市内を車で移動する場面です。get around the city は「市内を移動する」。"
  },
  "label-the-boxes": {
    "src": "images/vocabulary/new/label-the-boxes.svg",
    "alt": "引っ越しの箱の側面に手で目印のラベルを貼るイラスト。",
    "caption": "中身をあとで見分けられるよう、label the boxes で「箱にラベルを貼る」と言えます。"
  },
  "fill-in-for-someone": {
    "src": "images/vocabulary/new/fill-in-for-someone.svg",
    "alt": "休んだ人に代わり、別の人が同じ端末で仕事をするイラスト。",
    "caption": "休んだ人に代わり、別の人が同じ端末で仕事をする場面です。fill in for someone は「誰かの代わりを務める」。"
  },
  "lose-your-appetite": {
    "src": "images/vocabulary/new/lose-your-appetite.svg",
    "alt": "手つかずの皿を前に顔をしかめて身を引く人のイラスト。",
    "caption": "手つかずの皿を前に顔をしかめて身を引く人場面です。lose your appetite は「食欲をなくす」。"
  },
  "touch-base-with": {
    "src": "images/vocabulary/new/touch-base-with.svg",
    "alt": "仕事のメモを見ながら電話で相手と状況を確認するイラスト。",
    "caption": "仕事のメモを見ながら電話で相手と状況を確認する場面です。touch base with は「〜と連絡を取る」。"
  },
  "go-for-a-drive": {
    "src": "images/vocabulary/new/go-for-a-drive.svg",
    "alt": "晴れた日に曲がり道を車で走るイラスト。",
    "caption": "晴れた日に曲がり道を車で走る場面です。go for a drive は「ドライブに行く」。"
  },
  "nice-talking-to-you": {
    "src": "images/vocabulary/new/nice-talking-to-you.svg",
    "alt": "会話を終えた二人が笑顔で別れの手を上げるイラスト。",
    "caption": "会話を終えるときの nice talking to you は「話せてよかった」というあいさつです。"
  },
  "at-the-last-minute": {
    "src": "images/vocabulary/new/at-the-last-minute.svg",
    "alt": "締切直前の時計を背に急いで書類を提出する人のイラスト。",
    "caption": "締切直前の時計を背に急いで書類を提出する人場面です。at the last minute は「土壇場で」。"
  },
  "check-the-oven": {
    "src": "images/vocabulary/new/check-the-oven.svg",
    "alt": "オーブンの窓をのぞき込み、天板の焼け具合を確認するイラスト。",
    "caption": "焼け具合を見るために check the oven するのは「オーブンを確認する」ことです。"
  },
  "membership-card": {
    "src": "images/vocabulary/new/membership-card.svg",
    "alt": "顔写真と会員情報の欄があるカードのイラスト。",
    "caption": "membership card は「会員カード」。"
  },
  "take-a-photo-of": {
    "src": "images/vocabulary/new/take-a-photo-of.svg",
    "alt": "カメラを建物に向けて写真を撮る人のイラスト。",
    "caption": "カメラを建物に向けて写真を撮る人場面です。take a photo of は「写真を撮る」。"
  },
  "carry-the-boxes": {
    "src": "images/vocabulary/new/carry-the-boxes.svg",
    "alt": "人が段差を上りながら箱を両手で運ぶイラスト。",
    "caption": "階段を上って荷物を運ぶ場面などで、carry the boxes は「箱を運ぶ」です。"
  },
  "take-over-a-task": {
    "src": "images/vocabulary/new/take-over-a-task.svg",
    "alt": "相手から仕事の書類を受け取り、担当を引き継ぐイラスト。",
    "caption": "相手から仕事の書類を受け取り、担当を引き継ぐ場面です。take over a task は「業務を引き継ぐ」。"
  },
  "have-a-good-appetite": {
    "src": "images/vocabulary/new/have-a-good-appetite.svg",
    "alt": "大きな皿の料理に笑顔でフォークを伸ばす人のイラスト。",
    "caption": "大きな皿の料理に笑顔でフォークを伸ばす人場面です。have a good appetite は「食欲がある」。"
  },
  "in-the-loop": {
    "src": "images/vocabulary/new/in-the-loop.svg",
    "alt": "同じ連絡が三人のあいだを巡り全員に届くイラスト。",
    "caption": "進み具合などの情報を共有してもらっている状態が in the loop「情報を共有されて」です。"
  },
  "play-fetch": {
    "src": "images/vocabulary/new/play-fetch.svg",
    "alt": "投げたボールを犬が追いかけるイラスト。",
    "caption": "投げたボールを犬が追いかける場面です。play fetch は「ボール投げ遊びをする」。"
  },
  "have-a-seat": {
    "src": "images/vocabulary/new/have-a-seat.svg",
    "alt": "立っている人が空いたいすへ手のひらを向けるイラスト。",
    "caption": "相手にいすを勧めるときの have a seat は「お掛けください」です。"
  },
  "just-in-time": {
    "src": "images/vocabulary/new/just-in-time.svg",
    "alt": "出発時刻ちょうどにバスに到着した人のイラスト。",
    "caption": "出発時刻ちょうどにバスに到着した人場面です。just in time は「ちょうど間に合って」。"
  },
  "use-oven-mitts": {
    "src": "images/vocabulary/new/use-oven-mitts.svg",
    "alt": "厚いオーブン用手袋で熱い天板を取り出すイラスト。",
    "caption": "厚いオーブン用手袋で熱い天板を取り出す場面です。use oven mitts は「オーブン用手袋を使う」。"
  },
  "member-discount": {
    "src": "images/vocabulary/new/member-discount.svg",
    "alt": "会員カードを出すと支払う金額が安くなるイラスト。",
    "caption": "会員カードを出すと支払う金額が安くなる場面です。member discount は「会員割引」。"
  },
  "buy-souvenirs": {
    "src": "images/vocabulary/new/buy-souvenirs.svg",
    "alt": "旅先の売店で、袋と小さな置物を買う人のイラスト。",
    "caption": "旅先の売店で、袋と小さな置物を買う人場面です。buy souvenirs は「お土産を買う」。"
  },
  "load-the-truck": {
    "src": "images/vocabulary/new/load-the-truck.svg",
    "alt": "人が箱を運び、荷台の中へ積み入れるイラスト。",
    "caption": "運ぶ荷物を荷台に載せることが load the truck「トラックに積む」です。"
  },
  "hand-over-a-task": {
    "src": "images/vocabulary/new/hand-over-a-task.svg",
    "alt": "今まで担当していた業務の書類を相手へ渡すイラスト。",
    "caption": "今まで担当していた業務の書類を相手へ渡す場面です。hand over a task は「業務を引き渡す」。"
  },
  "eat-well": {
    "src": "images/vocabulary/new/eat-well.svg",
    "alt": "主菜、野菜、飲み物をそろえた食卓で食事をするイラスト。",
    "caption": "主菜、野菜、飲み物をそろえた食卓で食事をする場面です。eat well は「よく食べる」。"
  },
  "out-of-office": {
    "src": "images/vocabulary/new/out-of-office.svg",
    "alt": "職場の席が空いていて、かばんは外へ向かっているイラスト。",
    "caption": "職場の席が空いていて、かばんは外へ向かっている場面です。out of office は「不在中」。"
  },
  "go-to-the-beach": {
    "src": "images/vocabulary/new/go-to-the-beach.svg",
    "alt": "海とパラソルのある砂浜へ向かう人のイラスト。",
    "caption": "海とパラソルのある砂浜へ向かう人場面です。go to the beach は「ビーチに行く」。"
  },
  "help-yourself": {
    "src": "images/vocabulary/new/help-yourself.svg",
    "alt": "大皿を手で示し、相手に好きな分だけ取るよう勧める人のイラスト。",
    "caption": "大皿を手で示し、相手に好きな分だけ取るよう勧める人場面です。help yourself は「ご自由にどうぞ」。"
  },
  "in-time-for-breakfast": {
    "src": "images/vocabulary/new/in-time-for-breakfast.svg",
    "alt": "朝食の時間に間に合い、料理の並ぶ食卓へ向かう人のイラスト。",
    "caption": "朝食の時間に間に合い、料理の並ぶ食卓へ向かう人場面です。in time for breakfast は「朝食に間に合って」。"
  },
  "on-the-stove": {
    "src": "images/vocabulary/new/on-the-stove.svg",
    "alt": "コンロの上に湯気の出るスープ鍋が置かれたイラスト。",
    "caption": "スープの鍋が置かれているように、on the stove は「コンロの上で」です。"
  },
  "apply-for-a-card": {
    "src": "images/vocabulary/new/apply-for-a-card.svg",
    "alt": "申込書に記入し、カードの発行を申し込む人のイラスト。",
    "caption": "申込書に記入し、カードの発行を申し込む人場面です。apply for a card は「カードを申し込む」。"
  },
  "check-the-timetable": {
    "src": "images/vocabulary/new/check-the-timetable.svg",
    "alt": "出発時刻の一覧を指さして確かめる人のイラスト。",
    "caption": "出発時刻の一覧を指さして確かめる人場面です。check the timetable は「時刻表を確認する」。"
  },
  "unload-the-truck": {
    "src": "images/vocabulary/new/unload-the-truck.svg",
    "alt": "荷台から運び出した箱を地面に並べるイラスト。",
    "caption": "荷台から荷物を運び出すことが unload the truck「トラックから降ろす」です。"
  },
  "carry-out-a-plan": {
    "src": "images/vocabulary/new/carry-out-a-plan.svg",
    "alt": "手順書に沿って作業し、予定していた組み立てを終えるイラスト。",
    "caption": "手順書に沿って作業し、予定していた組み立てを終える場面です。carry out a plan は「計画を実行する」。"
  },
  "drink-water": {
    "src": "images/vocabulary/new/drink-water.svg",
    "alt": "水の入ったコップを口に運ぶ人のイラスト。",
    "caption": "水の入ったコップを口に運ぶ人場面です。drink water は「水を飲む」。"
  },
  "auto-reply-message": {
    "src": "images/vocabulary/new/auto-reply-message.svg",
    "alt": "受信したメールに対して端末が返事のメールを自動で送り返すイラスト。",
    "caption": "受信したメールに対して端末が返事のメールを自動で送り返す場面です。auto-reply message は「自動返信メッセージ」。"
  },
  "build-a-sandcastle": {
    "src": "images/vocabulary/new/build-a-sandcastle.svg",
    "alt": "砂浜でバケツを使い、塔のある砂の城を作る人のイラスト。",
    "caption": "砂浜でバケツを使い、塔のある砂の城を作る人場面です。build a sandcastle は「砂の城を作る」。"
  },
  "after-you": {
    "src": "images/vocabulary/new/after-you.svg",
    "alt": "開いたドアのそばで、一人が相手に先を譲るイラスト。",
    "caption": "相手に通路や入口を先に通ってもらうとき、after you は「お先にどうぞ」です。"
  },
  "ahead-of-schedule": {
    "src": "images/vocabulary/new/ahead-of-schedule.svg",
    "alt": "締め切りを示す印より前の位置に完了の印があるイラスト。",
    "caption": "締め切りを待たず、前もって作業を終えると ahead of schedule「予定より早く」と言えます。"
  },
  "over-an-open-flame": {
    "src": "images/vocabulary/new/over-an-open-flame.svg",
    "alt": "むき出しの炎にかざした串でピーマンを焼くイラスト。",
    "caption": "串に刺した野菜を炎にかざすように、over an open flame は「直火で」です。"
  },
  "cashback-offer": {
    "src": "images/vocabulary/new/cashback-offer.svg",
    "alt": "買い物に使ったカードから財布へ硬貨が戻るイラスト。",
    "caption": "買い物した金額の一部が戻る「キャッシュバック特典」が cashback offer です。"
  },
  "lost-in-translation": {
    "src": "images/vocabulary/new/lost-in-translation.svg",
    "alt": "話し手の伝えたい家の絵が、聞き手側では意味の通らない線に変わるイラスト。",
    "caption": "翻訳を通す間に伝えたかったことが伝わらなくなるのが lost in translation です。"
  },
  "hire-a-moving-company": {
    "src": "images/vocabulary/new/hire-a-moving-company.svg",
    "alt": "引っ越しトラックの業者と書類を交わして依頼する人のイラスト。",
    "caption": "引っ越しトラックの業者と書類を交わして依頼する人場面です。hire a moving company は「引っ越し業者を頼む」。"
  },
  "draw-up-a-plan": {
    "src": "images/vocabulary/new/draw-up-a-plan.svg",
    "alt": "図に手順を書き込み、これから行う作業の計画を立てるイラスト。",
    "caption": "図に手順を書き込み、これから行う作業の計画を立てる場面です。draw up a plan は「計画を立てる」。"
  },
  "feel-thirsty": {
    "src": "images/vocabulary/new/feel-thirsty.svg",
    "alt": "買い物袋を持った人が乾いた口で水のコップに手を伸ばすイラスト。",
    "caption": "水が飲みたくなるほど口やのどが乾くことが feel thirsty「のどが渇く」です。"
  },
  "forward-it-to-me": {
    "src": "images/vocabulary/new/forward-it-to-me.svg",
    "alt": "受信したメールが別の人へ送られ、その人の手元に届くイラスト。",
    "caption": "受信したメッセージを自分にも送ってほしいときは forward it to me「私に転送して」と言えます。"
  },
  "swim-in-the-sea": {
    "src": "images/vocabulary/new/swim-in-the-sea.svg",
    "alt": "波のある海で腕を伸ばして泳ぐ人のイラスト。",
    "caption": "波のある海で腕を伸ばして泳ぐ人場面です。swim in the sea は「海で泳ぐ」。"
  },
  "come-on": {
    "src": "images/vocabulary/new/come-on.svg",
    "alt": "メガホンで走る人に声援を送る人のイラスト。",
    "caption": "メガホンで走る人に声援を送る人場面です。come on は「さあ」「がんばれ」。"
  },
  "behind-schedule": {
    "src": "images/vocabulary/new/behind-schedule.svg",
    "alt": "予定を示す時計よりも後の時刻になってから列車が到着するイラスト。",
    "caption": "予定していた時刻を過ぎて列車が着くなら、behind schedule は「予定より遅れて」です。"
  },
  "a-hot-oven": {
    "src": "images/vocabulary/new/a-hot-oven.svg",
    "alt": "加熱されて内部が赤く明るくなったオーブンのイラスト。",
    "caption": "a hot oven は「高温のオーブン」。"
  },
  "gift-voucher": {
    "src": "images/vocabulary/new/gift-voucher.svg",
    "alt": "贈り物の印が入った券を人が手にしているイラスト。",
    "caption": "お金の代わりに買い物に使える「商品券」が gift voucher です。"
  },
  "off-season": {
    "src": "images/vocabulary/new/off-season.svg",
    "alt": "雪の季節に客が見当たらないホテルの料金が下がるイラスト。",
    "caption": "旅行客が少なく宿が安くなる時期、off season は「オフシーズン」です。"
  },
  "lend-a-hand": {
    "src": "images/vocabulary/new/lend-a-hand.svg",
    "alt": "一人では持ちにくい大きな箱を二人で持ち上げるイラスト。",
    "caption": "一人では持ちにくい大きな箱を二人で持ち上げる場面です。lend a hand は「手を貸す」。"
  },
  "carry-on-working": {
    "src": "images/vocabulary/new/carry-on-working.svg",
    "alt": "日が暮れても机の端末で作業を続ける人のイラスト。",
    "caption": "日が暮れても机の端末で作業を続ける人場面です。carry on working は「働き続ける」。"
  },
  "feel-hungry": {
    "src": "images/vocabulary/new/feel-hungry.svg",
    "alt": "お腹が鳴り、食べ物を思い浮かべる人のイラスト。",
    "caption": "お腹が鳴り、食べ物を思い浮かべる人場面です。feel hungry は「お腹がすく」。"
  },
  "cc-and-bcc": {
    "src": "images/vocabulary/new/cc-and-bcc.svg",
    "alt": "メールの受信者のうち、他の人に見える宛先と見えない宛先が分かれているイラスト。",
    "caption": "メールの cc and bcc は「CCとBCC」です。CCは宛先が見え、BCCは他の受信者に表示されません。"
  },
  "have-a-swim": {
    "src": "images/vocabulary/new/have-a-swim.svg",
    "alt": "プールで腕を伸ばしてひと泳ぎする人のイラスト。",
    "caption": "プールで腕を伸ばしてひと泳ぎする人場面です。have a swim は「ひと泳ぎする」。"
  },
  "lets-go": {
    "src": "images/vocabulary/new/lets-go.svg",
    "alt": "一緒に出かけようと連れに声をかけて出口へ向かう人のイラスト。",
    "caption": "一緒に出かけようと連れに声をかけて出口へ向かう人場面です。let's go は「行こう」。"
  },
  "make-time-for-breakfast": {
    "src": "images/vocabulary/new/make-time-for-breakfast.svg",
    "alt": "予定表で朝の時間を確保し、朝食を用意するイラスト。",
    "caption": "予定表で朝の時間を確保し、朝食を用意する場面です。make time for breakfast は「朝食の時間を作る」。"
  },
  "put-in-the-fridge": {
    "src": "images/vocabulary/new/put-in-the-fridge.svg",
    "alt": "手に持った牛乳を開いた冷蔵庫の棚へ入れるイラスト。",
    "caption": "牛乳などを棚に移すように、put in the fridge は「冷蔵庫に入れる」です。"
  },
  "shopping-budget": {
    "src": "images/vocabulary/new/shopping-budget.svg",
    "alt": "買い物袋の横に、使ってよい金額を硬貨で並べたイラスト。",
    "caption": "shopping budget は「買い物予算」。"
  },
  "peak-season": {
    "src": "images/vocabulary/new/peak-season.svg",
    "alt": "旅行客がホテルに集まり、料金札の値段も上がるイラスト。",
    "caption": "人が集まって宿の料金も上がる時期が peak season「繁忙期」です。"
  },
  "give-someone-a-hand": {
    "src": "images/vocabulary/new/give-someone-a-hand.svg",
    "alt": "段差の上にいる人が手を伸ばし、下にいる人が上がるのを助けるイラスト。",
    "caption": "段差の上にいる人が手を伸ばし、下にいる人が上がるのを助ける場面です。give someone a hand は「誰かに手を貸す」。"
  },
  "look-into-a-problem": {
    "src": "images/vocabulary/new/look-into-a-problem.svg",
    "alt": "記録に現れた異常を虫眼鏡で調べる人のイラスト。",
    "caption": "look into a problem は「問題を調査する」。"
  },
  "be-full": {
    "src": "images/vocabulary/new/be-full.svg",
    "alt": "食べ終えた皿を前に、人が満足そうにお腹をさするイラスト。",
    "caption": "これ以上食べられないほどお腹がいっぱいなら、be full「満腹だ」です。"
  },
  "a-long-email": {
    "src": "images/vocabulary/new/a-long-email.svg",
    "alt": "本文の行が何行も続く長いメールのイラスト。",
    "caption": "a long email は「長いメール」。"
  },
  "catch-a-fish": {
    "src": "images/vocabulary/new/catch-a-fish.svg",
    "alt": "釣りざおを持ち上げ、魚を水面から引き上げる人のイラスト。",
    "caption": "catch a fish は「魚を釣る」。"
  },
  "bless-you": {
    "src": "images/vocabulary/new/bless-you.svg",
    "alt": "ティッシュでくしゃみをした人に、隣の人が声をかけるイラスト。",
    "caption": "誰かがくしゃみをしたときにかける bless you は「お大事に」にあたります。"
  },
  "have-time-to-spare": {
    "src": "images/vocabulary/new/have-time-to-spare.svg",
    "alt": "用事が終わり、時計を見てもまだくつろぐ時間が残っている人のイラスト。",
    "caption": "have time to spare は「余裕がある」。"
  },
  "keep-in-the-fridge": {
    "src": "images/vocabulary/new/keep-in-the-fridge.svg",
    "alt": "ふたを閉めたサラダが冷蔵庫の棚に置かれ、冷たいまま保たれるイラスト。",
    "caption": "サラダを冷たい状態で取っておくように、keep in the fridge は「冷蔵庫で保存する」です。"
  },
  "price-check": {
    "src": "images/vocabulary/new/price-check.svg",
    "alt": "値札の金額を虫眼鏡と電卓で確かめるイラスト。",
    "caption": "price check は「価格確認」。"
  },
  "full-board": {
    "src": "images/vocabulary/new/full-board.svg",
    "alt": "宿泊に朝・昼・夕の三つの食事が付くことを示すイラスト。",
    "caption": "宿泊料金に朝食・昼食・夕食が含まれる full board は「3食付き」です。"
  },
  "help-out-at-home": {
    "src": "images/vocabulary/new/help-out-at-home.svg",
    "alt": "家の前で二人が協力して洗濯物を運ぶイラスト。",
    "caption": "help out at home は「家で手伝う」。"
  },
  "point-out-a-mistake": {
    "src": "images/vocabulary/new/point-out-a-mistake.svg",
    "alt": "書類の誤りの箇所を指で示す人のイラスト。",
    "caption": "point out a mistake は「間違いを指摘する」。"
  },
  "keep-a-diet": {
    "src": "images/vocabulary/new/keep-a-diet.svg",
    "alt": "日を重ねても決めた量の食事を続けているイラスト。",
    "caption": "keep a diet は「食事制限を続ける」。"
  },
  "reply-within-a-day": {
    "src": "images/vocabulary/new/reply-within-a-day.svg",
    "alt": "1日が経つ前に受信したメールへ返事を送るイラスト。",
    "caption": "reply within a day は「1日以内に返信する」。"
  },
  "put-up-a-tent": {
    "src": "images/vocabulary/new/put-up-a-tent.svg",
    "alt": "支柱で布を張り、ひもを地面に固定してテントを立てるイラスト。",
    "caption": "put up a tent は「テントを張る」。"
  },
  "save-time": {
    "src": "images/vocabulary/new/save-time.svg",
    "alt": "同じ作業にかかる時間が短くなったことを時計で示すイラスト。",
    "caption": "save time は「時間を節約する」。"
  },
  "store-in-a-cool-place": {
    "src": "images/vocabulary/new/store-in-a-cool-place.svg",
    "alt": "食品容器を涼しい棚に入れて保管するイラスト。",
    "caption": "store in a cool place は「涼しい場所で保存する」。"
  },
  "wrong-price": {
    "src": "images/vocabulary/new/wrong-price.svg",
    "alt": "値札とレシートの金額が合わない場合のイラスト。",
    "caption": "wrong price は「間違った値段」。"
  },
  "check-the-weather-forecast": {
    "src": "images/vocabulary/new/check-the-weather-forecast.svg",
    "alt": "画面に並ぶ晴れと雨のマークを見て天気予報を確かめる人のイラスト。",
    "caption": "check the weather forecast は「天気予報を確認する」。"
  },
  "do-your-share": {
    "src": "images/vocabulary/new/do-your-share.svg",
    "alt": "三人がそれぞれの担当の箱に取り組むイラスト。",
    "caption": "全員で行う作業のうち、do your share は「自分の分をやる」です。"
  },
  "sort-things-out": {
    "src": "images/vocabulary/new/sort-things-out.svg",
    "alt": "もつれた線をほどいて、混乱していた物事を解決するイラスト。",
    "caption": "sort things out は「物事を解決する」。"
  },
  "go-on-a-diet": {
    "src": "images/vocabulary/new/go-on-a-diet.svg",
    "alt": "食事を見直し、野菜を取り入れた献立に切り替える人のイラスト。",
    "caption": "go on a diet は「ダイエットをする」。"
  },
  "schedule-a-call": {
    "src": "images/vocabulary/new/schedule-a-call.svg",
    "alt": "カレンダーで日を選び、電話する時刻を決めるイラスト。",
    "caption": "schedule a call は「通話を予定する」。"
  },
  "light-a-fire": {
    "src": "images/vocabulary/new/light-a-fire.svg",
    "alt": "木を組んだところへ火を移し、炎が上がるイラスト。",
    "caption": "暖を取るために薪などに火をつけることが light a fire「火をおこす」です。"
  },
  "waste-time": {
    "src": "images/vocabulary/new/waste-time.svg",
    "alt": "スマートフォンを見て時間が過ぎ、仕事の書類が手つかずになっている人のイラスト。",
    "caption": "waste time は「時間を無駄にする」。"
  },
  "put-in-the-freezer": {
    "src": "images/vocabulary/new/put-in-the-freezer.svg",
    "alt": "食品の箱を冷凍庫の上段に入れる人のイラスト。",
    "caption": "put in the freezer は「冷凍庫に入れる」。"
  },
  "charge-too-much": {
    "src": "images/vocabulary/new/charge-too-much.svg",
    "alt": "伝票の請求額に、本来より多くの硬貨が示されているイラスト。",
    "caption": "本来の額より多く請求することが charge too much「料金を取りすぎる」です。"
  },
  "pack-your-bags": {
    "src": "images/vocabulary/new/pack-your-bags.svg",
    "alt": "たたんだ服を開いたスーツケースの中に入れるイラスト。",
    "caption": "旅行などに向けてかばんに荷物を詰めることが pack your bags「荷造りする」です。"
  },
  "take-turns": {
    "src": "images/vocabulary/new/take-turns.svg",
    "alt": "皿洗いをする人が一人ずつ入れ替わるイラスト。",
    "caption": "同じ作業を順番に受け持つことを take turns「交代でする」と言います。"
  },
  "figure-things-out": {
    "src": "images/vocabulary/new/figure-things-out.svg",
    "alt": "パズルの部品がどうはまるか見つけ、仕組みを理解する人のイラスト。",
    "caption": "figure things out は「理解する」。"
  },
  "drink-too-much": {
    "src": "images/vocabulary/new/drink-too-much.svg",
    "alt": "グラスを何杯も空けて具合が悪くなった人のイラスト。",
    "caption": "drink too much は「飲みすぎる」。"
  },
  "move-the-meeting": {
    "src": "images/vocabulary/new/move-the-meeting.svg",
    "alt": "カレンダーの別の日に会議の予定を移すイラスト。",
    "caption": "move the meeting は「会議をずらす」。"
  },
  "go-on-a-hike": {
    "src": "images/vocabulary/new/go-on-a-hike.svg",
    "alt": "荷物を背負い、丘の道を歩く人のイラスト。",
    "caption": "go on a hike は「ハイキングに行く」。"
  },
  "spend-time": {
    "src": "images/vocabulary/new/spend-time.svg",
    "alt": "二人でお茶を飲みながら時間を過ごすイラスト。",
    "caption": "spend time は「時間を過ごす」。"
  },
  "wrap-in-foil": {
    "src": "images/vocabulary/new/wrap-in-foil.svg",
    "alt": "アルミホイルの両側を魚の上へ折りたたむイラスト。",
    "caption": "魚などをアルミホイルで覆うとき、wrap in foil は「ホイルで包む」です。"
  },
  "charged-twice": {
    "src": "images/vocabulary/new/charged-twice.svg",
    "alt": "一度のカード払いに対し、同じ請求が二件発生したイラスト。",
    "caption": "charged twice は「二重請求された」。"
  },
  "unpack-your-suitcase": {
    "src": "images/vocabulary/new/unpack-your-suitcase.svg",
    "alt": "スーツケースからたたんだ服を取り出し、棚にしまうイラスト。",
    "caption": "到着してスーツケースから荷物を出すことが unpack your suitcase「スーツケースをほどく」です。"
  },
  "take-responsibility-for": {
    "src": "images/vocabulary/new/take-responsibility-for.svg",
    "alt": "担当者が書類を受け持ち、任された仕事の完了を確認するイラスト。",
    "caption": "take responsibility for は「に責任を持つ」。"
  },
  "work-things-out": {
    "src": "images/vocabulary/new/work-things-out.svg",
    "alt": "二人で作業の部品をそろえ、問題を解決するイラスト。",
    "caption": "work things out は「解決する」。"
  },
  "have-a-hangover": {
    "src": "images/vocabulary/new/have-a-hangover.svg",
    "alt": "飲みすぎた翌朝、水を前に頭が痛そうにしている人のイラスト。",
    "caption": "have a hangover は「二日酔いだ」。"
  },
  "change-the-time": {
    "src": "images/vocabulary/new/change-the-time.svg",
    "alt": "予定の時計を2時から4時半へ変更するイラスト。",
    "caption": "change the time は「時間を変更する」。"
  },
  "climb-a-mountain": {
    "src": "images/vocabulary/new/climb-a-mountain.svg",
    "alt": "山頂を目指して急な坂を登る人のイラスト。",
    "caption": "climb a mountain は「山に登る」。"
  },
  "kill-time": {
    "src": "images/vocabulary/new/kill-time.svg",
    "alt": "待ち時間に本を読んで時間をつぶす人のイラスト。",
    "caption": "kill time は「時間をつぶす」。"
  },
  "keep-it-sealed": {
    "src": "images/vocabulary/new/keep-it-sealed.svg",
    "alt": "食品容器のふたが留め具でしっかり閉じられているイラスト。",
    "caption": "開封後も空気が入らないよう閉じた状態にしておくことが keep it sealed「密封しておく」です。"
  },
  "correct-the-mistake": {
    "src": "images/vocabulary/new/correct-the-mistake.svg",
    "alt": "誤りに印が付いた書類を、正しい内容に書き直すイラスト。",
    "caption": "correct the mistake は「間違いを直す」。"
  },
  "miss-home": {
    "src": "images/vocabulary/new/miss-home.svg",
    "alt": "旅先で自宅を思い浮かべ、恋しそうにしている人のイラスト。",
    "caption": "miss home は「家が恋しい」。"
  },
  "make-a-schedule": {
    "src": "images/vocabulary/new/make-a-schedule.svg",
    "alt": "カレンダーに予定を書き込んで予定表を作る人のイラスト。",
    "caption": "make a schedule は「予定表を作る」。"
  },
  "get-the-hang-of-it": {
    "src": "images/vocabulary/new/get-the-hang-of-it.svg",
    "alt": "練習でふらついた自転車を、次には安定してこげるようになるイラスト。",
    "caption": "練習して動作の要領が分かってくることが get the hang of it「こつをつかむ」です。"
  },
  "cut-out-sugar": {
    "src": "images/vocabulary/new/cut-out-sugar.svg",
    "alt": "角砂糖を避け、砂糖を入れない飲み物に切り替えるイラスト。",
    "caption": "cut out sugar は「砂糖を断つ」。"
  },
  "cancel-the-plan": {
    "src": "images/vocabulary/new/cancel-the-plan.svg",
    "alt": "雨雲が出たため、カレンダーに入れていた外出の予定に取り消しの印を付けるイラスト。",
    "caption": "雨で外出を取りやめるように、cancel the plan は「予定を中止する」です。"
  },
  "reach-the-top": {
    "src": "images/vocabulary/new/reach-the-top.svg",
    "alt": "登山者が山道を登り切り、頂上の旗のそばに立つイラスト。",
    "caption": "山などのいちばん上までたどり着くことが reach the top「頂上に着く」です。"
  },
  "hurry-through-breakfast": {
    "src": "images/vocabulary/new/hurry-through-breakfast.svg",
    "alt": "出発時刻が迫り、朝食を急いで食べる人のイラスト。",
    "caption": "hurry through breakfast は「朝食を急いで済ませる」。"
  },
  "use-by-tomorrow": {
    "src": "images/vocabulary/new/use-by-tomorrow.svg",
    "alt": "食品の容器を翌日に当たる枠までに使うよう示すイラスト。",
    "caption": "use by tomorrow は「明日までに使う」。"
  },
  "pay-the-difference": {
    "src": "images/vocabulary/new/pay-the-difference.svg",
    "alt": "三枚分を払った後、四枚分との差額の硬貨一枚を支払うイラスト。",
    "caption": "pay the difference は「差額を払う」。"
  },
  "take-a-rest": {
    "src": "images/vocabulary/new/take-a-rest.svg",
    "alt": "作業の合間にベンチに腰を下ろす人のイラスト。",
    "caption": "take a rest は「休憩する」。"
  },
  "stick-to-the-plan": {
    "src": "images/vocabulary/new/stick-to-the-plan.svg",
    "alt": "チェックを付けた計画書と、途中でそれずに予定の道を進む様子が並ぶイラスト。",
    "caption": "途中でやり方を変えず、決めておいたとおりに進むことが stick to the plan「計画を守る」です。"
  },
  "be-worth-the-effort": {
    "src": "images/vocabulary/new/be-worth-the-effort.svg",
    "alt": "疲れながら練習した人が、その成果を喜ぶイラスト。",
    "caption": "苦労して練習しても成果が得られ、be worth the effort なら「努力する価値がある」と言えます。"
  },
  "lose-your-voice": {
    "src": "images/vocabulary/new/lose-your-voice.svg",
    "alt": "喉を押さえ、話そうとしても声が出ない人のイラスト。",
    "caption": "lose your voice は「声が出なくなる」。"
  },
  "postpone-the-meeting": {
    "src": "images/vocabulary/new/postpone-the-meeting.svg",
    "alt": "会議を当初の日より後の日へ延期するイラスト。",
    "caption": "postpone the meeting は「会議を延期する」。"
  },
  "scenic-route": {
    "src": "images/vocabulary/new/scenic-route.svg",
    "alt": "湖と山を眺められる曲がり道を車で通るイラスト。",
    "caption": "移動しながら山や湖の景色を楽しめる道が scenic route「景色の良い道」です。"
  },
  "eat-on-the-go": {
    "src": "images/vocabulary/new/eat-on-the-go.svg",
    "alt": "歩きながら片手で食べ物を口へ運ぶ人のイラスト。",
    "caption": "eat on the go は「移動しながら食べる」。"
  },
  "past-its-expiry-date": {
    "src": "images/vocabulary/new/past-its-expiry-date.svg",
    "alt": "ヨーグルトの容器と、カレンダーの期限を過ぎた印が並ぶイラスト。",
    "caption": "食品の期限の日を過ぎている状態を past its expiry date「賞味期限切れ」と言います。"
  },
  "get-my-money-back": {
    "src": "images/vocabulary/new/get-my-money-back.svg",
    "alt": "商品を返した客に、売り手からお金が戻るイラスト。",
    "caption": "get my money back は「お金を取り戻す」。"
  },
  "ask-for-help": {
    "src": "images/vocabulary/new/ask-for-help.svg",
    "alt": "一人では運べない荷物を前に、相手に助けを求める人のイラスト。",
    "caption": "ask for help は「助けを求める」。"
  },
  "a-to-do-list": {
    "src": "images/vocabulary/new/a-to-do-list.svg",
    "alt": "やることを順に書き、終えた項目に印を付けたリストのイラスト。",
    "caption": "することを書き出して順に確認する a to-do list は「やることリスト」です。"
  },
  "take-the-lead": {
    "src": "images/vocabulary/new/take-the-lead.svg",
    "alt": "旗を持ち、仲間を前へ導いて先頭に立つ人のイラスト。",
    "caption": "take the lead は「先頭に立つ」。"
  },
  "have-a-cold-sore": {
    "src": "images/vocabulary/new/have-a-cold-sore.svg",
    "alt": "唇の端に小さな赤いできものができた人のイラスト。",
    "caption": "have a cold sore は「口唇ヘルペスができる」。"
  },
  "fix-a-date": {
    "src": "images/vocabulary/new/fix-a-date.svg",
    "alt": "二人がカレンダーの一日を選んで日付を決めるイラスト。",
    "caption": "fix a date は「日付を決める」。"
  },
  "fresh-air": {
    "src": "images/vocabulary/new/fresh-air.svg",
    "alt": "山を背景に、両腕を広げた人にそよ風が届くイラスト。",
    "caption": "fresh air は「新鮮な空気」。山や森で吸い込むような、澄んだ空気を指します。"
  },
  "grab-a-bite-to-eat": {
    "src": "images/vocabulary/new/grab-a-bite-to-eat.svg",
    "alt": "短い休みに小さなサンドイッチを軽く食べる人のイラスト。",
    "caption": "grab a bite to eat は「軽く食べる」。"
  },
  "throw-away-the-leftovers": {
    "src": "images/vocabulary/new/throw-away-the-leftovers.svg",
    "alt": "食べ残しのある皿から、残り物をごみ箱に移すイラスト。",
    "caption": "throw away the leftovers は「残り物を捨てる」。食事のあとに残った料理を捨てる場面で使います。"
  },
  "full-refund": {
    "src": "images/vocabulary/new/full-refund.svg",
    "alt": "支払った額と同じ数の硬貨が、すべて返ってくるイラスト。",
    "caption": "full refund は「全額返金」。"
  },
  "get-in": {
    "src": "images/vocabulary/new/get-in.svg",
    "alt": "車で荷物を運び、時刻の表示された目的地に到着するイラスト。",
    "caption": "get in は「到着する」。"
  },
  "finish-the-task": {
    "src": "images/vocabulary/new/finish-the-task.svg",
    "alt": "机で仕事の確認表を埋め、最後の項目にも印を付けた人のイラスト。",
    "caption": "最後の項目に印を付けて、担当の仕事を終えました。finish the task は「仕事を終える」という意味です。"
  },
  "on-the-same-team": {
    "src": "images/vocabulary/new/on-the-same-team.svg",
    "alt": "同じ印の青緑のユニフォームが並ぶサッカーコートのイラスト。",
    "caption": "on the same team は「同じチームである」。同じ色と印のユニフォームを着る二人は、同じチームに所属しています。"
  },
  "feel-itchy": {
    "src": "images/vocabulary/new/feel-itchy.svg",
    "alt": "腕のかゆいところを指先でかく人の手元のイラスト。",
    "caption": "feel itchy は「かゆい」。皮膚がむずむずして、かきたくなるときの表現です。"
  },
  "agree-on-a-time": {
    "src": "images/vocabulary/new/agree-on-a-time.svg",
    "alt": "昼食の皿が並ぶ机で二人が時計の時刻に合意するイラスト。",
    "caption": "何時に昼食を取るかを二人で決めています。agree on a time は「時間について合意する」という意味です。"
  },
  "read-a-magazine": {
    "src": "images/vocabulary/new/read-a-magazine.svg",
    "alt": "電車の窓際で、写真と記事が並んだ雑誌を開く人のイラスト。",
    "caption": "read a magazine は「雑誌を読む」。電車の座席で雑誌を開いて読む場面です。"
  },
  "have-a-bite": {
    "src": "images/vocabulary/new/have-a-bite.svg",
    "alt": "出勤かばんを置いて小さなサンドイッチを食べる人のイラスト。",
    "caption": "仕事に出る前に、小さなサンドイッチを軽く食べています。have a bite は「軽く食べる」という意味です。"
  },
  "store-in-an-airtight-container": {
    "src": "images/vocabulary/new/store-in-an-airtight-container.svg",
    "alt": "ふたの留め具を閉じた透明な密閉容器にクッキーが入ったイラスト。",
    "caption": "クッキーを入れた容器のふたを固く閉め、空気が入らないようにしています。store in an airtight container は「密閉容器で保存する」という意味です。"
  },
  "partial-refund": {
    "src": "images/vocabulary/new/partial-refund.svg",
    "alt": "購入時に払った硬貨の一部だけが売り手から買い手へ戻るイラスト。",
    "caption": "支払った金額のうち、一部が返ってきました。partial refund は「一部返金」という意味です。"
  },
  "get-out-of-the-car": {
    "src": "images/vocabulary/new/get-out-of-the-car.svg",
    "alt": "開いた車のドアから人が外へ歩き出すイラスト。",
    "caption": "ドアを開けて車の外に降りています。get out of the car は「車から降りる」という意味です。"
  },
  "get-the-job-done": {
    "src": "images/vocabulary/new/get-the-job-done.svg",
    "alt": "工具を使って柵の取り付けを最後まで済ませた人のイラスト。",
    "caption": "途中で止めず、柵の取り付けを終わらせました。get the job done は「仕事をやり遂げる」という意味です。"
  },
  "in-the-middle-of-a-project": {
    "src": "images/vocabulary/new/in-the-middle-of-a-project.svg",
    "alt": "半分ほど進んだ作業の記録を見ながら、模型を組み立てている人のイラスト。",
    "caption": "in the middle of a project は「プロジェクトの途中で」。計画が始まり、まだ完成していない途中の状態を表します。"
  },
  "have-a-rash": {
    "src": "images/vocabulary/new/have-a-rash.svg",
    "alt": "腕の皮膚に赤い発疹が見える赤ちゃんのイラスト。",
    "caption": "have a rash は「発疹がある」。皮膚に赤い斑点やぶつぶつが出ている状態です。"
  },
  "be-running-late": {
    "src": "images/vocabulary/new/be-running-late.svg",
    "alt": "時計が出発時刻を過ぎ、バスに向かって急ぐ人のイラスト。",
    "caption": "be running late は「遅れている」。約束や予定の時刻に遅れそうで急いでいるときに使います。"
  },
  "watch-a-documentary": {
    "src": "images/vocabulary/new/watch-a-documentary.svg",
    "alt": "画面に映る海のクジラを観る二人のイラスト。",
    "caption": "watch a documentary は「ドキュメンタリーを観る」。実際の生き物や出来事を取材した映像作品を観る場面です。"
  },
  "order-in": {
    "src": "images/vocabulary/new/order-in.svg",
    "alt": "スマートフォンで夕食を注文し、配達員が家に届けるイラスト。",
    "caption": "家から食事を注文し、玄関で受け取ります。order in は「出前を取る」という意味です。"
  },
  "a-shopping-list": {
    "src": "images/vocabulary/new/a-shopping-list.svg",
    "alt": "食材を並べたリストと、食料品の買い物袋のイラスト。",
    "caption": "店で買う食材を忘れないように書き出しています。a shopping list は「買い物リスト」という意味です。"
  },
  "no-refunds": {
    "src": "images/vocabulary/new/no-refunds.svg",
    "alt": "売り手から買い手への返金を示す硬貨に斜線が引かれたイラスト。",
    "caption": "この売り場では、買ったあとにお金は返ってきません。no refunds は「返金不可」という意味です。"
  },
  "get-away-from-the-city": {
    "src": "images/vocabulary/new/get-away-from-the-city.svg",
    "alt": "ビルの並ぶ街を離れ、車で山や木のある方へ向かうイラスト。",
    "caption": "人や建物が多い街から離れ、自然のある場所へ出かけます。get away from the city は「都会から離れる」という意味です。"
  },
  "work-around-the-house": {
    "src": "images/vocabulary/new/work-around-the-house.svg",
    "alt": "日曜の印のそばで、家の前を掃除し買い物袋を運ぶ人たちのイラスト。",
    "caption": "休みの日に家の掃除や片づけをしています。work around the house は「家の仕事をする」という意味です。"
  },
  "on-schedule": {
    "src": "images/vocabulary/new/on-schedule.svg",
    "alt": "カレンダーの日程に合わせて作業の確認欄に印が入るイラスト。",
    "caption": "on schedule は「予定通りに」。仕事などが決められた日程通りに進んでいることを表します。"
  },
  "be-allergic-to": {
    "src": "images/vocabulary/new/be-allergic-to.svg",
    "alt": "ピーナッツの絵を前に、食べられないと手で示す人のイラスト。",
    "caption": "be allergic to は「〜にアレルギーがある」。ピーナッツなど、特定の食べ物や物質にアレルギーがあるときに使います。"
  },
  "in-time-for": {
    "src": "images/vocabulary/new/in-time-for.svg",
    "alt": "夕食の皿が並ぶ時刻までに家に着いた人のイラスト。",
    "caption": "夕食が始まる前に家に着き、食卓につけました。in time for は「〜に間に合って」という意味です。"
  },
  "play-outside": {
    "src": "images/vocabulary/new/play-outside.svg",
    "alt": "子どもが木のある広場でボールを追いかけるイラスト。",
    "caption": "学校のあと、建物の外でボール遊びをしています。play outside は「外で遊ぶ」という意味です。"
  },
  "eat-leftovers": {
    "src": "images/vocabulary/new/eat-leftovers.svg",
    "alt": "前の晩の料理を容器から皿に移し、翌日の昼に食べるイラスト。",
    "caption": "前の食事で残った料理を取っておき、昼食に食べています。eat leftovers は「残り物を食べる」という意味です。"
  },
  "buy-some-groceries": {
    "src": "images/vocabulary/new/buy-some-groceries.svg",
    "alt": "食料品店で野菜の入った買い物袋を受け取る人のイラスト。",
    "caption": "店で料理に使う食材を買っています。buy some groceries は「食料品を買う」という意味です。"
  },
  "final-sale": {
    "src": "images/vocabulary/new/final-sale.svg",
    "alt": "商品を返す方向の矢印がバツで消され、値札に錠がかかったイラスト。",
    "caption": "購入後に返品できない条件で売られています。final sale は「返品不可の最終販売」という意味です。"
  },
  "get-around-by-bike": {
    "src": "images/vocabulary/new/get-around-by-bike.svg",
    "alt": "家と店の間の道を自転車で移動する人のイラスト。",
    "caption": "町の中を自転車に乗って移動しています。get around by bike は「自転車で移動する」という意味です。"
  },
  "fix-things-around-the-house": {
    "src": "images/vocabulary/new/fix-things-around-the-house.svg",
    "alt": "家のあちこちにある蛇口やいすを工具で直すイラスト。",
    "caption": "家にある壊れたものを一つずつ直しています。fix things around the house は「家のあちこちを直す」という意味です。"
  },
  "in-time": {
    "src": "images/vocabulary/new/in-time.svg",
    "alt": "時計を確認し、発車前の列車に間に合うよう駅に着いた車のイラスト。",
    "caption": "列車が発車してしまう前に到着しました。in time は「間に合って」という意味です。"
  },
  "have-an-allergy": {
    "src": "images/vocabulary/new/have-an-allergy.svg",
    "alt": "花から飛ぶ花粉に、ティッシュを手に鼻を押さえる人のイラスト。",
    "caption": "have an allergy は「アレルギーがある」。花粉などにアレルギーがあることを表します。"
  },
  "a-bit-late": {
    "src": "images/vocabulary/new/a-bit-late.svg",
    "alt": "約束の時刻と、数分後になった到着時刻をスマートフォンで知らせる場面のイラスト。",
    "caption": "a bit late は「少し遅れて」。予定より少しだけ遅れると伝えるときに使います。"
  },
  "join-an-art-class": {
    "src": "images/vocabulary/new/join-an-art-class.svg",
    "alt": "絵を描く美術教室に画材を持った参加者が加わるイラスト。",
    "caption": "画材を持って、みんなで絵を描く教室に参加しています。join an art class は「美術教室に参加する」という意味です。"
  },
  "heat-up-dinner": {
    "src": "images/vocabulary/new/heat-up-dinner.svg",
    "alt": "月が出た時間にオーブンで夕食の皿をすぐに温めるイラスト。",
    "caption": "用意してあった夕食にさっと熱を通しています。heat up dinner は「夕食を温める」という意味です。"
  },
  "at-the-supermarket": {
    "src": "images/vocabulary/new/at-the-supermarket.svg",
    "alt": "商品が並ぶ棚の前で、買い物カートを挟んで会った二人のイラスト。",
    "caption": "at the supermarket は「スーパーで」。食料品などを売るスーパーマーケットにいることを表します。"
  },
  "exchange-only": {
    "src": "images/vocabulary/new/exchange-only.svg",
    "alt": "衣類を別の商品と交換でき、代金の払い戻しはできないことを示したイラスト。",
    "caption": "exchange only は「交換のみ」。返品の際に、返金ではなく商品交換だけを受け付ける条件です。"
  },
  "head-back-to-the-hotel": {
    "src": "images/vocabulary/new/head-back-to-the-hotel.svg",
    "alt": "外出していた二人が歩いて宿泊先のホテルに引き返すイラスト。",
    "caption": "出先から宿泊先のホテルに戻るところです。head back to the hotel は「ホテルへ戻る」という意味です。"
  },
  "a-handy-person": {
    "src": "images/vocabulary/new/a-handy-person.svg",
    "alt": "工具を使い、作業台で家具の脚を取り付けている人のイラスト。",
    "caption": "a handy person は「器用な人」。家具の修理や組み立てなどを手際よくこなす器用な人を指します。"
  },
  "right-away": {
    "src": "images/vocabulary/new/right-away.svg",
    "alt": "頼まれるとすぐに手を伸ばし、機械のボタンを押す人のイラスト。",
    "caption": "right away は「すぐに」。時間を置かず、すぐに行動することを表します。"
  },
  "sneeze-a-lot": {
    "src": "images/vocabulary/new/sneeze-a-lot.svg",
    "alt": "花が咲く季節に、口元を押さえながらくしゃみを繰り返す人のイラスト。",
    "caption": "sneeze a lot は「くしゃみがよく出る」。春の花粉などで、何度もくしゃみが出る場面です。"
  },
  "wait-for-someone": {
    "src": "images/vocabulary/new/wait-for-someone.svg",
    "alt": "時計を見ながらベンチで相手が来るのを待っている人のイラスト。",
    "caption": "待ち合わせの相手が来るまで、ベンチで待っています。wait for someone は「〜を待つ」という意味です。"
  },
  "take-an-art-class": {
    "src": "images/vocabulary/new/take-an-art-class.svg",
    "alt": "土曜の印がついた暦と、美術の授業で絵を描く人のイラスト。",
    "caption": "毎週土曜に美術の授業を受け、筆の使い方を学んでいます。take an art class は「美術の授業を取る」という意味です。"
  },
  "warm-up-the-soup": {
    "src": "images/vocabulary/new/warm-up-the-soup.svg",
    "alt": "昼の太陽の下、器から湯気が上がるスープのイラスト。",
    "caption": "昼食に出すスープを、食べごろまで温めています。warm up the soup は「スープを温める」という意味です。"
  },
  "a-grocery-store": {
    "src": "images/vocabulary/new/a-grocery-store.svg",
    "alt": "窓や店先に食材を並べて売っている食料品店のイラスト。",
    "caption": "野菜や果物など、普段の食事に使うものを売る店です。a grocery store は「食料品店」という意味です。"
  },
  "within-seven-days": {
    "src": "images/vocabulary/new/within-seven-days.svg",
    "alt": "暦の連続した七日間が強調され、その間に箱を返すイラスト。",
    "caption": "一週間を過ぎる前に、購入した品を返せます。within seven days は「7日以内に」という意味です。"
  },
  "head-for-home": {
    "src": "images/vocabulary/new/head-for-home.svg",
    "alt": "日が沈むころ、二人が家の方へ歩いているイラスト。",
    "caption": "夕暮れになり、外出先から家の方へ向かいます。head for home は「家に向かう」という意味です。"
  },
  "good-with-tools": {
    "src": "images/vocabulary/new/good-with-tools.svg",
    "alt": "工具を使って部品を手際よく組み付ける人のイラスト。",
    "caption": "部品に合う工具を選び、器用に調整しています。good with tools は「道具の扱いが上手な」という意味です。"
  },
  "as-soon-as-possible": {
    "src": "images/vocabulary/new/as-soon-as-possible.svg",
    "alt": "時計を見ながら、返信メッセージを急いで送る場面のイラスト。",
    "caption": "as soon as possible は「できるだけ早く」。返信などを、できるだけ早い時点で済ませてほしいときに使います。"
  },
  "comb-your-hair": {
    "src": "images/vocabulary/new/comb-your-hair.svg",
    "alt": "鏡の前で、髪にくしを当ててとかしている人のイラスト。",
    "caption": "comb your hair は「髪をとかす」。くしを使って、髪の乱れを整えることです。"
  },
  "show-up-on-time": {
    "src": "images/vocabulary/new/show-up-on-time.svg",
    "alt": "待ち合わせの人が時計の時刻ちょうどに現れたイラスト。",
    "caption": "相手との約束の時刻ぴったりに到着しています。show up on time は「時間通りに現れる」という意味です。"
  },
  "practise-a-skill": {
    "src": "images/vocabulary/new/practise-a-skill.svg",
    "alt": "紙に同じ曲線を繰り返し描き、後の線が滑らかになったイラスト。",
    "caption": "同じ動きを練習して、少しずつコツをつかんでいます。practise a skill は「技能を練習する」という意味です。"
  },
  "make-dinner": {
    "src": "images/vocabulary/new/make-dinner.svg",
    "alt": "夜の台所で食材を用意し、器の料理を仕上げる人のイラスト。",
    "caption": "夕食に出す料理を台所で作っています。make dinner は「夕食を作る」という意味です。"
  },
  "on-sale": {
    "src": "images/vocabulary/new/on-sale.svg",
    "alt": "箱に並んだトマトに値札が付き、支払う硬貨が少なくなる場面のイラスト。",
    "caption": "on sale は「特売で」。商品が普段より安い特売価格で売られていることを表します。"
  },
  "in-original-packaging": {
    "src": "images/vocabulary/new/in-original-packaging.svg",
    "alt": "同じ商品の印が付いたもとの箱に、品物を戻している場面のイラスト。",
    "caption": "in original packaging は「元の梱包で」。買ったときに入っていた箱や袋を使う、という条件です。"
  },
  "pull-up-outside": {
    "src": "images/vocabulary/new/pull-up-outside.svg",
    "alt": "ホテルの外まで来たタクシーが歩道のそばで止まるイラスト。",
    "caption": "タクシーがホテルの外に着き、車を止めました。pull up outside は「外に停車する」という意味です。"
  },
  "put-the-tools-away": {
    "src": "images/vocabulary/new/put-the-tools-away.svg",
    "alt": "作業に使ったレンチやドライバーを工具箱に戻すイラスト。",
    "caption": "仕事のあと、使った工具を箱に片づけます。put the tools away は「道具をしまう」という意味です。"
  },
  "by-the-end-of-the-day": {
    "src": "images/vocabulary/new/by-the-end-of-the-day.svg",
    "alt": "日の出から日没へ向かう時間の線と、送信済みの封筒のイラスト。",
    "caption": "今日が終わるまでに、メールを送っておきます。by the end of the day は「今日中に」という意味です。"
  },
  "put-on-your-shoes": {
    "src": "images/vocabulary/new/put-on-your-shoes.svg",
    "alt": "腰掛けた人が足を靴に入れて履こうとするイラスト。",
    "caption": "出かける前に、足を靴の中に入れています。put on your shoes は「靴を履く」という意味です。"
  },
  "put-off-the-trip": {
    "src": "images/vocabulary/new/put-off-the-trip.svg",
    "alt": "最初の旅行予定を取り消し、春の暦に移しているイラスト。",
    "caption": "旅行をすぐには行かず、春まで延期しました。put off the trip は「旅行を延期する」という意味です。"
  },
  "try-something-new": {
    "src": "images/vocabulary/new/try-something-new.svg",
    "alt": "人が初めての画材を手にして、絵を描こうとしているイラスト。",
    "caption": "今までしたことのない絵画に挑戦しています。try something new は「新しいことを試す」という意味です。"
  },
  "cook-dinner": {
    "src": "images/vocabulary/new/cook-dinner.svg",
    "alt": "夜に鍋のそばに立ち、夕食の料理を煮る人のイラスト。",
    "caption": "夕食のために、具材を鍋に入れて火を通しています。cook dinner は「夕食を作る」という意味です。"
  },
  "a-good-deal": {
    "src": "images/vocabulary/new/a-good-deal.svg",
    "alt": "チーズの値段が低いことを示す値札のイラスト。",
    "caption": "品物の価値に比べて値段が安く、お得に買えます。a good deal は「お買い得」という意味です。"
  },
  "unused-condition": {
    "src": "images/vocabulary/new/unused-condition.svg",
    "alt": "保護袋に入ったまま、値札も付いている新品の靴のイラスト。",
    "caption": "unused condition は「未使用の状態」。使った跡がなく、新品のままの状態を指します。"
  },
  "turn-back": {
    "src": "images/vocabulary/new/turn-back.svg",
    "alt": "雨雲の手前で車が向きを変え、来た道へ引き返すイラスト。",
    "caption": "天候が悪いため、そのまま進まず来た道を戻っています。turn back は「引き返す」という意味です。"
  },
  "a-set-of-tools": {
    "src": "images/vocabulary/new/a-set-of-tools.svg",
    "alt": "レンチやドライバー、金づちを一つのケースに収めたイラスト。",
    "caption": "作業に必要な複数の道具が、まとめて一式になっています。a set of tools は「道具一式」という意味です。"
  },
  "all-day-long": {
    "src": "images/vocabulary/new/all-day-long.svg",
    "alt": "朝から昼と夕方までの太陽の下で勉強を続ける人のイラスト。",
    "caption": "朝から夕方まで、長い時間ずっと勉強しています。all day long は「一日中」という意味です。"
  },
  "take-off-your-shoes": {
    "src": "images/vocabulary/new/take-off-your-shoes.svg",
    "alt": "腰掛けた人が靴を足から外し、床に並べようとするイラスト。",
    "caption": "靴を足から外して、玄関に置いています。take off your shoes は「靴を脱ぐ」という意味です。"
  },
  "keep-the-appointment": {
    "src": "images/vocabulary/new/keep-the-appointment.svg",
    "alt": "カレンダーに記した時刻に、約束した相手と会っているイラスト。",
    "caption": "約束した日時に予定どおり相手と会っています。keep the appointment は「約束を守る」という意味です。"
  },
  "learn-from-experience": {
    "src": "images/vocabulary/new/learn-from-experience.svg",
    "alt": "失敗を振り返って記録し、次の作業に活かす人のイラスト。",
    "caption": "実際にうまくいかなかったことを振り返り、次のやり方を学んでいます。learn from experience は「経験から学ぶ」という意味です。"
  },
  "prepare-a-meal": {
    "src": "images/vocabulary/new/prepare-a-meal.svg",
    "alt": "食卓に四人分の皿を並べて食事を用意する人のイラスト。",
    "caption": "人数に合わせて料理を盛り付け、食事の用意をしています。prepare a meal は「食事を用意する」という意味です。"
  },
  "compare-prices": {
    "src": "images/vocabulary/new/compare-prices.svg",
    "alt": "同じ商品の二つの値札を拡大し、硬貨の数を比べるイラスト。",
    "caption": "買う前に、同じ商品が店ごとにいくらかを見比べています。compare prices は「値段を比べる」という意味です。"
  },
  "faulty-on-arrival": {
    "src": "images/vocabulary/new/faulty-on-arrival.svg",
    "alt": "届いたばかりの箱から出した機器の画面にひびが入っているイラスト。",
    "caption": "品物を受け取って箱を開けた時点で、機器に不良が見つかりました。faulty on arrival は「到着時に不良」という意味です。"
  },
  "stop-off-at-the-shop": {
    "src": "images/vocabulary/new/stop-off-at-the-shop.svg",
    "alt": "目的地へ向かう途中で道を外れ、店に立ち寄る場面のイラスト。",
    "caption": "目的地へ向かう途中で道を外れ、店に立ち寄る場面です。stop off at the shop は「途中で立ち寄る」という意味です。"
  },
  "a-set-of-keys": {
    "src": "images/vocabulary/new/a-set-of-keys.svg",
    "alt": "一つの金属の輪に色や形の異なる鍵がまとまっているイラスト。",
    "caption": "a set of keys は「鍵束」。複数の鍵がひとまとめになった鍵束を指します。"
  },
  "by-mistake": {
    "src": "images/vocabulary/new/by-mistake.svg",
    "alt": "スマートフォンから、送り先を間違えてメッセージを送った場面のイラスト。",
    "caption": "by mistake は「誤って」。送信などの操作を、意図せず誤って行ったときに使います。"
  },
  "blow-your-nose": {
    "src": "images/vocabulary/new/blow-your-nose.svg",
    "alt": "鼻にティッシュを当てて息を吹き出している人のイラスト。",
    "caption": "blow your nose は「鼻をかむ」。息を鼻から吹き出して、鼻水をティッシュに出す動作です。"
  },
  "free-up-some-time": {
    "src": "images/vocabulary/new/free-up-some-time.svg",
    "alt": "埋まっていた予定を動かして、時計のそばに空き時間を作る場面のイラスト。",
    "caption": "埋まっていた予定を動かして、時計のそばに空き時間を作る場面です。free up some time は「時間を空ける」という意味です。"
  },
  "take-up-photography": {
    "src": "images/vocabulary/new/take-up-photography.svg",
    "alt": "新しく手にしたカメラで、山の風景を初めて撮る場面のイラスト。",
    "caption": "新しく手にしたカメラで、山の風景を初めて撮る場面です。take up photography は「写真を始める」という意味です。"
  },
  "have-dinner": {
    "src": "images/vocabulary/new/have-dinner.svg",
    "alt": "夕方の七時に食卓を囲んで夕食をとる場面のイラスト。",
    "caption": "夕方の七時に食卓を囲んで夕食をとる場面です。have dinner は「夕食をとる」という意味です。"
  },
  "check-the-label": {
    "src": "images/vocabulary/new/check-the-label.svg",
    "alt": "商品の表示を拡大し、原材料が書かれた欄を読む場面のイラスト。",
    "caption": "check the label は「ラベルを確認する」。原材料などの情報を見るため、ラベルの表示を確かめることです。"
  },
  "replace-the-item": {
    "src": "images/vocabulary/new/replace-the-item.svg",
    "alt": "傷のある商品を返し、代わりに正常な商品を渡してもらう場面のイラスト。",
    "caption": "replace the item は「商品を交換する」。元の商品が壊れていたときなどに、代わりの商品へ交換することです。"
  },
  "stop-over-in-singapore": {
    "src": "images/vocabulary/new/stop-over-in-singapore.svg",
    "alt": "長い空の旅の途中で飛行機を降り、シンガポールを経由する場面のイラスト。",
    "caption": "長い空の旅の途中で飛行機を降り、シンガポールを経由する場面です。stop over in Singapore は「途中降機する」という意味です。"
  },
  "the-front-door": {
    "src": "images/vocabulary/new/the-front-door.svg",
    "alt": "家の正面で、門から続く通路の先にあるドアのイラスト。",
    "caption": "the front door は「玄関のドア」。来客を迎える、家の正面側の玄関ドアを指します。"
  },
  "in-front-of-everyone": {
    "src": "images/vocabulary/new/in-front-of-everyone.svg",
    "alt": "壇上の人が、こちらを向いた大勢の人の前で話しているイラスト。",
    "caption": "in front of everyone は「みんなの前で」。みんなから見えるところで発言する、という表現です。"
  },
  "go-to-the-toilet": {
    "src": "images/vocabulary/new/go-to-the-toilet.svg",
    "alt": "廊下を歩いて便器のある部屋へ向かう場面のイラスト。",
    "caption": "廊下を歩いて便器のある部屋へ向かう場面です。go to the toilet は「トイレに行く」という意味です。"
  },
  "squeeze-in-a-meeting": {
    "src": "images/vocabulary/new/squeeze-in-a-meeting.svg",
    "alt": "すでに埋まった予定の隙間に短い会議を入れる場面のイラスト。",
    "caption": "すでに埋まった予定の隙間に短い会議を入れる場面です。squeeze in a meeting は「会議をねじ込む」という意味です。"
  },
  "take-up-painting": {
    "src": "images/vocabulary/new/take-up-painting.svg",
    "alt": "初めて絵筆を手にし、イーゼルに置いた画布を塗る場面のイラスト。",
    "caption": "初めて絵筆を手にし、イーゼルに置いた画布を塗る場面です。take up painting は「絵画を始める」という意味です。"
  },
  "finish-dinner": {
    "src": "images/vocabulary/new/finish-dinner.svg",
    "alt": "夕食の皿を空にして食後に席を立つ場面のイラスト。",
    "caption": "夕食の皿を空にして食後に席を立つ場面です。finish dinner は「夕食を終える」という意味です。"
  },
  "stand-in-line": {
    "src": "images/vocabulary/new/stand-in-line.svg",
    "alt": "受付へ進む順番を待って一列に並ぶ場面のイラスト。",
    "caption": "受付へ進む順番を待って一列に並ぶ場面です。stand in line は「列に並ぶ」という意味です。"
  },
  "repair-or-replace": {
    "src": "images/vocabulary/new/repair-or-replace.svg",
    "alt": "壊れた器具を修理する方法と、新品に交換する方法が示される場面のイラスト。",
    "caption": "壊れた器具を修理する方法と、新品に交換する方法が示される場面です。repair or replace は「修理か交換」という意味です。"
  },
  "run-low-on-fuel": {
    "src": "images/vocabulary/new/run-low-on-fuel.svg",
    "alt": "車の燃料計の針が空に近い位置を指す場面のイラスト。",
    "caption": "車の燃料計の針が空に近い位置を指す場面です。run low on fuel は「燃料が少なくなる」という意味です。"
  },
  "the-back-door": {
    "src": "images/vocabulary/new/the-back-door.svg",
    "alt": "植木鉢のある裏庭へ、家の背面のドアから出る人のイラスト。",
    "caption": "the back door は「裏口のドア」。裏庭などにつながる、家の裏側のドアです。"
  },
  "on-behalf-of-the-team": {
    "src": "images/vocabulary/new/on-behalf-of-the-team.svg",
    "alt": "同じ色の服を着た仲間を背に、一人がマイクで話す場面のイラスト。",
    "caption": "on behalf of the team は「チームを代表して」。チームを代表して話したり、行動したりするときに使います。"
  },
  "feel-better-soon": {
    "src": "images/vocabulary/new/feel-better-soon.svg",
    "alt": "ベッドで休んでいた人が、少し経つと起き上がって笑顔を見せるイラスト。",
    "caption": "feel better soon は「すぐに良くなる」。体調や気分が近いうちに良くなるという表現です。"
  },
  "work-around-your-schedule": {
    "src": "images/vocabulary/new/work-around-your-schedule.svg",
    "alt": "相手の予定表で空いている時間に自分の予定を合わせる場面のイラスト。",
    "caption": "相手の予定表で空いている時間に自分の予定を合わせる場面です。work around your schedule は「あなたの予定に合わせる」という意味です。"
  },
  "give-up-a-hobby": {
    "src": "images/vocabulary/new/give-up-a-hobby.svg",
    "alt": "仕事が忙しくなり、趣味のギターをしまう場面のイラスト。",
    "caption": "仕事が忙しくなり、趣味のギターをしまう場面です。give up a hobby は「趣味をやめる」という意味です。"
  },
  "do-the-washing-up": {
    "src": "images/vocabulary/new/do-the-washing-up.svg",
    "alt": "水を張ったシンクで、皿をスポンジと泡で洗う手元のイラスト。",
    "caption": "do the washing-up は「食器洗いをする」。使った皿やコップなどを洗うことです。"
  },
  "a-dozen-eggs": {
    "src": "images/vocabulary/new/a-dozen-eggs.svg",
    "alt": "ふたを開けた容器に卵が二列で六個ずつ入っている場面のイラスト。",
    "caption": "ふたを開けた容器に卵が二列で六個ずつ入っている場面です。a dozen eggs は「卵十二個」という意味です。"
  },
  "take-it-back": {
    "src": "images/vocabulary/new/take-it-back.svg",
    "alt": "買った品を店に戻して店員に渡す場面のイラスト。",
    "caption": "買った品を店に戻して店員に渡す場面です。take it back は「返品する」という意味です。"
  },
  "put-up-at-a-guesthouse": {
    "src": "images/vocabulary/new/put-up-at-a-guesthouse.svg",
    "alt": "旅行者が小さなゲストハウスの部屋に泊まる場面のイラスト。",
    "caption": "旅行者が小さなゲストハウスの部屋に泊まる場面です。put up at a guesthouse は「ゲストハウスに泊まる」という意味です。"
  },
  "the-front-yard": {
    "src": "images/vocabulary/new/the-front-yard.svg",
    "alt": "家の玄関前の庭で、子どもたちがボール遊びをする場面のイラスト。",
    "caption": "家の玄関前の庭で、子どもたちがボール遊びをする場面です。the front yard は「前庭」という意味です。"
  },
  "with-the-help-of": {
    "src": "images/vocabulary/new/with-the-help-of.svg",
    "alt": "友人に勉強を教えてもらい、試験に合格する場面のイラスト。",
    "caption": "友人に勉強を教えてもらい、試験に合格する場面です。with the help of は「の助けを借りて」という意味です。"
  },
  "take-your-temperature": {
    "src": "images/vocabulary/new/take-your-temperature.svg",
    "alt": "看護師が体温計で患者の体温を測る場面のイラスト。",
    "caption": "看護師が体温計で患者の体温を測る場面です。take your temperature は「体温を測る」という意味です。"
  },
  "a-change-of-plans": {
    "src": "images/vocabulary/new/a-change-of-plans.svg",
    "alt": "予定を入れていた日を取り消し、別の日に変更したカレンダーのイラスト。",
    "caption": "a change of plans は「予定変更」。決まっていた日程や内容を変えることです。"
  },
  "stick-with-it": {
    "src": "images/vocabulary/new/stick-with-it.svg",
    "alt": "転びながら練習を続け、最後には自転車に乗れるようになる場面のイラスト。",
    "caption": "転びながら練習を続け、最後には自転車に乗れるようになる場面です。stick with it は「続ける」「やり抜く」という意味です。"
  },
  "load-the-dishwasher": {
    "src": "images/vocabulary/new/load-the-dishwasher.svg",
    "alt": "食器を手に取り、開いた食洗機のラックに入れる手元のイラスト。",
    "caption": "load the dishwasher は「食洗機に入れる」。洗う食器を食洗機の中に並べて入れる動作です。"
  },
  "a-carton-of-milk": {
    "src": "images/vocabulary/new/a-carton-of-milk.svg",
    "alt": "側面に牛乳のしずくを描いた屋根型の紙パック一本のイラスト。",
    "caption": "a carton of milk は「牛乳パック一本」。牛乳が入った紙パック一本分を表します。"
  },
  "bring-it-back": {
    "src": "images/vocabulary/new/bring-it-back.svg",
    "alt": "受け取った品をレシートと一緒に持ち主へ返しに来る場面のイラスト。",
    "caption": "受け取った品をレシートと一緒に持ち主へ返しに来る場面です。bring it back は「返しに持ってくる」という意味です。"
  },
  "put-up-friends": {
    "src": "images/vocabulary/new/put-up-friends.svg",
    "alt": "家の主人が旅行かばんを持った友人たちを迎え、泊まる部屋へ招く場面のイラスト。",
    "caption": "家の主人が旅行かばんを持った友人たちを迎え、泊まる部屋へ招く場面です。put up friends は「友人を泊める」という意味です。"
  },
  "the-backyard": {
    "src": "images/vocabulary/new/the-backyard.svg",
    "alt": "家の裏手の囲いの中で、バーベキューをする場面のイラスト。",
    "caption": "家の裏手の囲いの中で、バーベキューをする場面です。the backyard は「裏庭」という意味です。"
  },
  "according-to-the-plan": {
    "src": "images/vocabulary/new/according-to-the-plan.svg",
    "alt": "作業の計画書を確認し、週初めの開始日に印を付けたカレンダーのイラスト。",
    "caption": "according to the plan は「計画によれば」。決めておいた計画に基づいて、日程や行動を説明するときに使います。"
  },
  "look-after-your-health": {
    "src": "images/vocabulary/new/look-after-your-health.svg",
    "alt": "散歩や食事、睡眠を大切にして健康に気をつける場面のイラスト。",
    "caption": "散歩や食事、睡眠を大切にして健康に気をつける場面です。look after your health は「健康に気をつける」という意味です。"
  },
  "confirm-the-booking": {
    "src": "images/vocabulary/new/confirm-the-booking.svg",
    "alt": "選んだ日付と予約先の施設に確認済みの印が付いたイラスト。",
    "caption": "confirm the booking は「予約を確定する」。予約内容を確認して、予約が成立したことを確かめることです。"
  },
  "keep-at-it": {
    "src": "images/vocabulary/new/keep-at-it.svg",
    "alt": "同じ課題に何度も取り組み、練習を続ける場面のイラスト。",
    "caption": "同じ課題に何度も取り組み、練習を続ける場面です。keep at it は「続ける」「頑張り続ける」という意味です。"
  },
  "empty-the-dishwasher": {
    "src": "images/vocabulary/new/empty-the-dishwasher.svg",
    "alt": "開いた食洗機から、洗い終わった皿を取り出して重ねる場面のイラスト。",
    "caption": "empty the dishwasher は「食洗機を空にする」。洗い終えた食器を食洗機から出して、中を空にすることです。"
  },
  "a-bag-of-rice": {
    "src": "images/vocabulary/new/a-bag-of-rice.svg",
    "alt": "袋に詰まった白い米粒がこぼれ、米一袋の量がわかる場面のイラスト。",
    "caption": "袋に詰まった白い米粒がこぼれ、米一袋の量がわかる場面です。a bag of rice は「米一袋」という意味です。"
  },
  "fill-out-a-form": {
    "src": "images/vocabulary/new/fill-out-a-form.svg",
    "alt": "指定された欄に鉛筆で書き込み、用紙を記入する場面のイラスト。",
    "caption": "指定された欄に鉛筆で書き込み、用紙を記入する場面です。fill out a form は「用紙に記入する」という意味です。"
  },
  "pick-up-the-keys": {
    "src": "images/vocabulary/new/pick-up-the-keys.svg",
    "alt": "フロントの担当者から宿泊客が部屋の鍵を受け取る場面のイラスト。",
    "caption": "フロントの担当者から宿泊客が部屋の鍵を受け取る場面です。pick up the keys は「鍵を受け取る」という意味です。"
  },
  "on-the-balcony": {
    "src": "images/vocabulary/new/on-the-balcony.svg",
    "alt": "バルコニーの手すり越しに外を眺め、コーヒーを飲む人のイラスト。",
    "caption": "on the balcony は「バルコニーで」。建物の外に張り出したバルコニーにいることを表します。"
  },
  "because-of-the-rain": {
    "src": "images/vocabulary/new/because-of-the-rain.svg",
    "alt": "外に雨が降っているため、家の中で過ごす場面のイラスト。",
    "caption": "外に雨が降っているため、家の中で過ごす場面です。because of the rain は「雨のため」という意味です。"
  },
  "protect-your-health": {
    "src": "images/vocabulary/new/protect-your-health.svg",
    "alt": "ぐっすり眠る習慣が健康を守ることを、月と盾で示す場面のイラスト。",
    "caption": "ぐっすり眠る習慣が健康を守ることを、月と盾で示す場面です。protect your health は「健康を守る」という意味です。"
  },
  "check-availability": {
    "src": "images/vocabulary/new/check-availability.svg",
    "alt": "カレンダーを見て、空いている日があるかを調べる場面のイラスト。",
    "caption": "check availability は「空きを確認する」。宿泊先や予定などに空きがあるかどうかを確かめます。"
  },
  "get-into-shape": {
    "src": "images/vocabulary/new/get-into-shape.svg",
    "alt": "体を動かす習慣をつけて、少しずつ体を引き締める場面のイラスト。",
    "caption": "体を動かす習慣をつけて、少しずつ体を引き締める場面です。get into shape は「体を絞る」「調子を整える」という意味です。"
  },
  "take-out-the-recycling": {
    "src": "images/vocabulary/new/take-out-the-recycling.svg",
    "alt": "空き瓶や空き缶をまとめてリサイクル用の回収箱に出す場面のイラスト。",
    "caption": "空き瓶や空き缶をまとめてリサイクル用の回収箱に出す場面です。take out the recycling は「リサイクルごみを出す」という意味です。"
  },
  "a-bunch-of-grapes": {
    "src": "images/vocabulary/new/a-bunch-of-grapes.svg",
    "alt": "ひとつの茎に紫色の実がまとまって付いたぶどう一房のイラスト。",
    "caption": "a bunch of grapes は「ぶどう一房」。軸でつながったぶどうのまとまり一つ分を表します。"
  },
  "show-the-receipt": {
    "src": "images/vocabulary/new/show-the-receipt.svg",
    "alt": "入口の係員に、買い物のレシートを差し出して見せる人のイラスト。",
    "caption": "show the receipt は「レシートを見せる」。購入した証拠として、レシートを相手に提示することです。"
  },
  "drop-off-the-bags": {
    "src": "images/vocabulary/new/drop-off-the-bags.svg",
    "alt": "ホテル前で車を止め、旅行かばんを降ろす場面のイラスト。",
    "caption": "ホテル前で車を止め、旅行かばんを降ろす場面です。drop off the bags は「荷物を降ろす」という意味です。"
  },
  "in-the-basement": {
    "src": "images/vocabulary/new/in-the-basement.svg",
    "alt": "家の断面で、地面の下の部屋に段ボール箱が置いてあるイラスト。",
    "caption": "in the basement は「地下室に」。地面より下にある地下室の中にあることを表します。"
  },
  "thanks-to-your-help": {
    "src": "images/vocabulary/new/thanks-to-your-help.svg",
    "alt": "相手が部品を渡してくれたおかげで作業を終える場面のイラスト。",
    "caption": "相手が部品を渡してくれたおかげで作業を終える場面です。thanks to your help は「あなたの助けのおかげで」という意味です。"
  },
  "improve-your-health": {
    "src": "images/vocabulary/new/improve-your-health.svg",
    "alt": "歩く習慣をつけ、心臓の状態がよくなっていく場面のイラスト。",
    "caption": "歩く習慣をつけ、心臓の状態がよくなっていく場面です。improve your health は「健康を改善する」という意味です。"
  },
  "at-short-notice": {
    "src": "images/vocabulary/new/at-short-notice.svg",
    "alt": "直前に電話を受け、すぐに支度して出発する場面のイラスト。",
    "caption": "直前に電話を受け、すぐに支度して出発する場面です。at short notice は「急な連絡で」という意味です。"
  },
  "shed-some-pounds": {
    "src": "images/vocabulary/new/shed-some-pounds.svg",
    "alt": "自転車で運動して、体重計の針を少し下げる場面のイラスト。",
    "caption": "自転車で運動して、体重計の針を少し下げる場面です。shed some pounds は「体重を少し落とす」という意味です。"
  },
  "sort-the-trash": {
    "src": "images/vocabulary/new/sort-the-trash.svg",
    "alt": "紙、びん、生ごみをそれぞれ別の容器に分ける場面のイラスト。",
    "caption": "sort the trash は「ゴミを分別する」。捨てるものを種類ごとに分ける動作です。"
  },
  "a-head-of-lettuce": {
    "src": "images/vocabulary/new/a-head-of-lettuce.svg",
    "alt": "丸ごとのレタスが一玉、葉を幾重にも重ねている場面のイラスト。",
    "caption": "丸ごとのレタスが一玉、葉を幾重にも重ねている場面です。a head of lettuce は「レタス一個」という意味です。"
  },
  "sign-for-it": {
    "src": "images/vocabulary/new/sign-for-it.svg",
    "alt": "配達された荷物を受け取るため、受領書に署名する場面のイラスト。",
    "caption": "配達された荷物を受け取るため、受領書に署名する場面です。sign for it は「受け取りの署名をする」という意味です。"
  },
  "see-off-a-friend": {
    "src": "images/vocabulary/new/see-off-a-friend.svg",
    "alt": "ホームに残った人が、列車に乗る友人に手を振って別れる場面のイラスト。",
    "caption": "ホームに残った人が、列車に乗る友人に手を振って別れる場面です。see off a friend は「友人を見送る」という意味です。"
  },
  "in-the-attic": {
    "src": "images/vocabulary/new/in-the-attic.svg",
    "alt": "家の断面で、屋根のすぐ下にある三角形の空間に箱を置いたイラスト。",
    "caption": "in the attic は「屋根裏に」。屋根と天井の間にある屋根裏に物があることを表します。"
  },
  "play-a-key-role": {
    "src": "images/vocabulary/new/play-a-key-role.svg",
    "alt": "チームの中心に立つ一人が、計画を支える要の役割を担う場面のイラスト。",
    "caption": "チームの中心に立つ一人が、計画を支える要の役割を担う場面です。play a key role は「重要な役割を果たす」という意味です。"
  },
  "a-healthy-diet": {
    "src": "images/vocabulary/new/a-healthy-diet.svg",
    "alt": "野菜や魚、穀物をそろえたバランスのよい食事が並ぶ場面のイラスト。",
    "caption": "野菜や魚、穀物をそろえたバランスのよい食事が並ぶ場面です。a healthy diet は「健康的な食事」という意味です。"
  },
  "by-all-means": {
    "src": "images/vocabulary/new/by-all-means.svg",
    "alt": "食卓の空いた席を手で示し、笑顔で相手を招き入れる人のイラスト。",
    "caption": "by all means は「ぜひとも」。相手の申し出を快く受けたり、ぜひ来てほしいと強く勧めたりするときに使います。"
  },
  "eat-healthily": {
    "src": "images/vocabulary/new/eat-healthily.svg",
    "alt": "運動する人が、野菜と魚を盛った皿を選んで食べる場面のイラスト。",
    "caption": "運動する人が、野菜と魚を盛った皿を選んで食べる場面です。eat healthily は「健康的に食べる」という意味です。"
  },
  "say-hello": {
    "src": "images/vocabulary/new/say-hello.svg",
    "alt": "道で会った隣人に手を振ってあいさつを交わす場面のイラスト。",
    "caption": "道で会った隣人に手を振ってあいさつを交わす場面です。say hello は「あいさつする」という意味です。"
  },
  "a-clove-of-garlic": {
    "src": "images/vocabulary/new/a-clove-of-garlic.svg",
    "alt": "丸ごとのにんにくから、三日月形の一片を外してまな板に置いたイラスト。",
    "caption": "a clove of garlic は「にんにく一片」。にんにく一玉を分けたうちの、一片を表します。"
  },
  "collect-a-parcel": {
    "src": "images/vocabulary/new/collect-a-parcel.svg",
    "alt": "窓口で係員から届いた小包を受け取る場面のイラスト。",
    "caption": "窓口で係員から届いた小包を受け取る場面です。collect a parcel は「荷物を受け取る」という意味です。"
  },
  "show-someone-around": {
    "src": "images/vocabulary/new/show-someone-around.svg",
    "alt": "案内役が町の見どころを指しながら、客を連れて歩く場面のイラスト。",
    "caption": "案内役が町の見どころを指しながら、客を連れて歩く場面です。show someone around は「案内して回る」という意味です。"
  },
  "in-the-cupboard": {
    "src": "images/vocabulary/new/in-the-cupboard.svg",
    "alt": "扉を開けた戸棚の棚に、皿が重ねてしまってあるイラスト。",
    "caption": "in the cupboard は「戸棚の中に」。食器などが戸棚の中に入っている位置を表します。"
  },
  "in-need-of-help": {
    "src": "images/vocabulary/new/in-need-of-help.svg",
    "alt": "困っているチームが作業の助っ人を求める場面のイラスト。",
    "caption": "困っているチームが作業の助っ人を求める場面です。in need of help は「助けを必要として」という意味です。"
  },
  "a-healthy-lifestyle": {
    "src": "images/vocabulary/new/a-healthy-lifestyle.svg",
    "alt": "自転車、野菜のある食事、夜のベッドを並べたイラスト。",
    "caption": "a healthy lifestyle は「健康的な生活習慣」。運動や食事、睡眠を大切にして暮らすことです。"
  },
  "keep-it-brief": {
    "src": "images/vocabulary/new/keep-it-brief.svg",
    "alt": "話す内容を一つに絞り、短い時間で話を終える場面のイラスト。",
    "caption": "話す内容を一つに絞り、短い時間で話を終える場面です。keep it brief は「手短にする」という意味です。"
  },
  "be-full-of-energy": {
    "src": "images/vocabulary/new/be-full-of-energy.svg",
    "alt": "子どもたちが両腕を上げ、勢いよく跳ねるイラスト。",
    "caption": "be full of energy は「エネルギーに満ちている」。元気いっぱいにはしゃぐ子どもたちの様子です。"
  },
  "say-goodbye": {
    "src": "images/vocabulary/new/say-goodbye.svg",
    "alt": "玄関を出る人が、見送る相手に手を振るイラスト。",
    "caption": "say goodbye は「別れのあいさつをする」。出かけるときに手を振って別れを告げる場面です。"
  },
  "a-slice-of-cheese": {
    "src": "images/vocabulary/new/a-slice-of-cheese.svg",
    "alt": "穴の開いたチーズの薄い一切れが皿に載ったイラスト。",
    "caption": "a slice of cheese は「チーズ一切れ」。薄く切り分けたチーズの一枚を指します。"
  },
  "parcel-locker": {
    "src": "images/vocabulary/new/parcel-locker.svg",
    "alt": "区画ごとの扉が並ぶロッカーの開いた一室に荷物が入っているイラスト。",
    "caption": "parcel locker は「宅配ロッカー」。荷物を入れて受け渡せる扉つきの設備です。"
  },
  "look-around-the-market": {
    "src": "images/vocabulary/new/look-around-the-market.svg",
    "alt": "屋台が並ぶ市場を歩きながら、売られている品を見て回る場面のイラスト。",
    "caption": "屋台が並ぶ市場を歩きながら、売られている品を見て回る場面です。look around the market は「市場を見て回る」という意味です。"
  },
  "under-the-sink": {
    "src": "images/vocabulary/new/under-the-sink.svg",
    "alt": "流し台の下の戸を開けると洗剤が置かれているイラスト。",
    "caption": "under the sink は「流しの下に」。流し台より低い収納の中に洗剤があります。"
  },
  "make-sure": {
    "src": "images/vocabulary/new/make-sure.svg",
    "alt": "書類の記載を拡大して確かめ、確認の印を付けるイラスト。",
    "caption": "make sure は「確かめる」。書類の記載を拡大して確かめ、確認の印を付ける場面です。"
  },
  "in-good-condition": {
    "src": "images/vocabulary/new/in-good-condition.svg",
    "alt": "傷や破れがなく、良い状態を保っているかばんのイラスト。",
    "caption": "in good condition は「良い状態で」。"
  },
  "i-see-what-you-mean": {
    "src": "images/vocabulary/new/i-see-what-you-mean.svg",
    "alt": "話し手が身ぶりで説明し、聞き手がうなずくイラスト。",
    "caption": "i see what you mean は「言いたいことはわかります」。相手の説明の意図を理解したと伝える返事です。"
  },
  "play-fair": {
    "src": "images/vocabulary/new/play-fair.svg",
    "alt": "同じ条件のコートでルールを守って対戦する二人のイラスト。",
    "caption": "play fair は「公正に戦う」。図は同じ条件のコートでルールを守って対戦する二人を描いています。"
  },
  "say-good-morning": {
    "src": "images/vocabulary/new/say-good-morning.svg",
    "alt": "朝日が出た時間に相手へ朝のあいさつをするイラスト。",
    "caption": "say good morning は「おはようと言う」。朝日が出た時間に相手へ朝のあいさつをする場面です。"
  },
  "a-teaspoon-of-sugar": {
    "src": "images/vocabulary/new/a-teaspoon-of-sugar.svg",
    "alt": "小さな計量スプーンの白い砂糖を紅茶へ入れるところのイラスト。",
    "caption": "a teaspoon of sugar は「小さじ一杯の砂糖」。紅茶に加える砂糖を小さじで一杯量っています。"
  },
  "pick-up-in-store": {
    "src": "images/vocabulary/new/pick-up-in-store.svg",
    "alt": "店員から注文した箱を店頭で受け取る人のイラスト。",
    "caption": "pick up in store は「店舗で受け取る」。図は店員から注文した箱を店頭で受け取る人を描いています。"
  },
  "come-along-with-us": {
    "src": "images/vocabulary/new/come-along-with-us.svg",
    "alt": "先に歩く二人が手招きして、もう一人を一緒に誘うイラスト。",
    "caption": "come along with us は「一緒に来る」。先に歩く二人が手招きして、もう一人を一緒に誘う場面です。"
  },
  "in-the-drawer": {
    "src": "images/vocabulary/new/in-the-drawer.svg",
    "alt": "開いた引き出しの中に鍵が入っているイラスト。",
    "caption": "in the drawer は「引き出しの中に」。開いた引き出しの中に鍵が入っている場面です。"
  },
  "write-up": {
    "src": "images/vocabulary/new/write-up.svg",
    "alt": "複数のメモを整理し、一枚の文書にまとめて書くイラスト。",
    "caption": "write up は「まとめて書く」。複数のメモを整理し、一枚の文書にまとめて書く場面です。"
  },
  "in-bad-condition": {
    "src": "images/vocabulary/new/in-bad-condition.svg",
    "alt": "ベッドに横たわる高齢の患者を、医療スタッフが慎重に見守るイラスト。",
    "caption": "in bad condition は「悪い状態で」。体や物の状態が良くないことを指し、ここでは患者の様子です。"
  },
  "that-makes-sense": {
    "src": "images/vocabulary/new/that-makes-sense.svg",
    "alt": "地図上の道順を示す説明を聞いて、相手が納得するイラスト。",
    "caption": "that makes sense は「なるほど、筋が通っている」。説明を聞いて納得したときの返事です。"
  },
  "cheat-at-a-game": {
    "src": "images/vocabulary/new/cheat-at-a-game.svg",
    "alt": "ゲーム中にカードをテーブルの下に隠してずるをする人のイラスト。",
    "caption": "cheat at a game は「ゲームでずるをする」。図はゲーム中にカードをテーブルの下に隠してずるをする人を描いています。"
  },
  "greet-the-neighbors": {
    "src": "images/vocabulary/new/greet-the-neighbors.svg",
    "alt": "隣り合う家の前で近所の人同士が手を上げてあいさつするイラスト。",
    "caption": "greet the neighbors は「隣人にあいさつする」。隣り合う家の前で近所の人同士が手を上げてあいさつする場面です。"
  },
  "a-tablespoon-of-oil": {
    "src": "images/vocabulary/new/a-tablespoon-of-oil.svg",
    "alt": "大きな計量スプーンからフライパンへ油を流すイラスト。",
    "caption": "a tablespoon of oil は「大さじ一杯の油」。油を大さじで量ってフライパンに入れています。"
  },
  "home-delivery": {
    "src": "images/vocabulary/new/home-delivery.svg",
    "alt": "配送車が荷物を家の玄関まで届けるイラスト。",
    "caption": "home delivery は「自宅配送」。配送車が荷物を家の玄関まで届ける場面です。"
  },
  "bring-along-a-map": {
    "src": "images/vocabulary/new/bring-along-a-map.svg",
    "alt": "かばんと折り畳み地図を持って出かける人のイラスト。",
    "caption": "bring along a map は「地図を持ってくる」。図はかばんと折り畳み地図を持って出かける人を描いています。"
  },
  "on-the-wall": {
    "src": "images/vocabulary/new/on-the-wall.svg",
    "alt": "部屋の壁面に丸い時計が掛かっているイラスト。",
    "caption": "on the wall は「壁に」。時計は壁の面に掛かっています。"
  },
  "type-up": {
    "src": "images/vocabulary/new/type-up.svg",
    "alt": "手書きの文をキーボードで打ち、画面にまとめる人のイラスト。",
    "caption": "type up は「タイプしてまとめる」。図は手書きの文をキーボードで打ち、画面にまとめる人を描いています。"
  },
  "be-alive-and-well": {
    "src": "images/vocabulary/new/be-alive-and-well.svg",
    "alt": "年配の女性が笑顔で手を振り、窓辺の食卓でくつろいでいるイラスト。",
    "caption": "be alive and well は「元気にしている」。離れて暮らす祖母の無事と元気な様子を伝える言い方です。"
  },
  "i-agree-with-you": {
    "src": "images/vocabulary/new/i-agree-with-you.svg",
    "alt": "相手の意見を聞き、同意を示して返事をする人のイラスト。",
    "caption": "i agree with you は「あなたに賛成です」。図は相手の意見を聞き、同意を示して返事をする人を描いています。"
  },
  "win-a-prize": {
    "src": "images/vocabulary/new/win-a-prize.svg",
    "alt": "優勝のトロフィーを受け取る人のイラスト。",
    "caption": "win a prize は「賞を取る」。図は優勝のトロフィーを受け取る人を描いています。"
  },
  "wave-goodbye": {
    "src": "images/vocabulary/new/wave-goodbye.svg",
    "alt": "立ち去る人と見送る人が互いに手を振るイラスト。",
    "caption": "wave goodbye は「手を振って別れを告げる」。立ち去る人と見送る人が互いに手を振る場面です。"
  },
  "a-generous-portion": {
    "src": "images/vocabulary/new/a-generous-portion.svg",
    "alt": "いつもの小盛りと比べ、器から盛り上がるほどご飯がよそわれたイラスト。",
    "caption": "a generous portion は「たっぷりの量」。一人分として十分すぎるほど料理が盛られた様子です。"
  },
  "delivery-address": {
    "src": "images/vocabulary/new/delivery-address.svg",
    "alt": "段ボール箱の横で、伝票の届け先と地図の家の位置を照らし合わせるイラスト。",
    "caption": "delivery address は「配送先住所」。荷物を届ける場所として伝票に記載する住所です。"
  },
  "pack-up-your-things": {
    "src": "images/vocabulary/new/pack-up-your-things.svg",
    "alt": "衣類などを開いた旅行かばんに入れて荷物をまとめるイラスト。",
    "caption": "pack up your things は「荷物をまとめる」。衣類などを開いた旅行かばんに入れて荷物をまとめる場面です。"
  },
  "on-the-floor": {
    "src": "images/vocabulary/new/on-the-floor.svg",
    "alt": "窓のある部屋の床板にかばんが置かれているイラスト。",
    "caption": "on the floor は「床に」。かばんは床の上に置かれています。"
  },
  "print-out": {
    "src": "images/vocabulary/new/print-out.svg",
    "alt": "パソコンから指示し、プリンターに文書を印刷するイラスト。",
    "caption": "print out は「印刷する」。パソコンから指示し、プリンターに文書を印刷する場面です。"
  },
  "feel-better-than-ever": {
    "src": "images/vocabulary/new/feel-better-than-ever.svg",
    "alt": "上り階段の最も高い段で笑顔の人が胸を張るイラスト。",
    "caption": "feel better than ever は「かつてなく調子が良い」。以前よりも今がいちばん元気だと感じるときに使います。"
  },
  "you-have-a-point": {
    "src": "images/vocabulary/new/you-have-a-point.svg",
    "alt": "相手の説明から重要な一点を拾い、聞き手が認めるイラスト。",
    "caption": "you have a point は「一理あります」。相手の言い分の一部にもっともなところがあると伝えています。"
  },
  "win-a-medal": {
    "src": "images/vocabulary/new/win-a-medal.svg",
    "alt": "競技の結果をたたえる金色のメダルを受け取る人のイラスト。",
    "caption": "win a medal は「メダルを取る」。図は競技の結果をたたえる金色のメダルを受け取る人を描いています。"
  },
  "give-someone-a-hug": {
    "src": "images/vocabulary/new/give-someone-a-hug.svg",
    "alt": "父親と娘が互いに腕を回して抱きしめ合うイラスト。",
    "caption": "give someone a hug は「抱きしめる」。相手にそっと腕を回して抱擁することです。"
  },
  "taste-sweet": {
    "src": "images/vocabulary/new/taste-sweet.svg",
    "alt": "一切れのケーキを味わう人のそばにハートが浮かぶイラスト。",
    "caption": "taste sweet は「甘い味がする」。砂糖の入ったケーキの甘さを味わう場面です。"
  },
  "billing-address": {
    "src": "images/vocabulary/new/billing-address.svg",
    "alt": "請求書を送る先として記された自宅の住所のイラスト。",
    "caption": "billing address は「請求先住所」。"
  },
  "hang-on-a-minute": {
    "src": "images/vocabulary/new/hang-on-a-minute.svg",
    "alt": "手のひらを上げ、相手にちょっと待つよう求める人のイラスト。",
    "caption": "hang on a minute は「ちょっと待つ」。図は手のひらを上げ、相手にちょっと待つよう求める人を描いています。"
  },
  "in-the-corner": {
    "src": "images/vocabulary/new/in-the-corner.svg",
    "alt": "二つの壁が交わる部屋の隅に椅子を置いたイラスト。",
    "caption": "in the corner は「隅に」。椅子を部屋の角に置いた位置を表します。"
  },
  "turn-in": {
    "src": "images/vocabulary/new/turn-in.svg",
    "alt": "課題の書類を相手に提出する人のイラスト。",
    "caption": "turn in は「提出する」。図は課題の書類を相手に提出する人を描いています。"
  },
  "be-in-danger": {
    "src": "images/vocabulary/new/be-in-danger.svg",
    "alt": "ベッドで横になる患者の傍らで、赤い波形がモニターに表示されるイラスト。",
    "caption": "be in danger は「危険な状態である」。患者が深刻な危険に直面している状態を表します。"
  },
  "im-not-sure-about-that": {
    "src": "images/vocabulary/new/im-not-sure-about-that.svg",
    "alt": "家を示す提案を聞いた人が、すぐに賛成せず考え込むイラスト。",
    "caption": "i'm not sure about that は「それはよくわかりません」。提案に対して確信を持てないときに使います。"
  },
  "take-first-place": {
    "src": "images/vocabulary/new/take-first-place.svg",
    "alt": "一番高い表彰台の中央に立つ優勝者のイラスト。",
    "caption": "take first place は「1位を取る」。"
  },
  "give-someone-a-kiss": {
    "src": "images/vocabulary/new/give-someone-a-kiss.svg",
    "alt": "母親が息子を引き寄せ、額にキスするイラスト。",
    "caption": "give someone a kiss は「キスをする」。親が子どもの額に口づけするように、相手にキスをすることです。"
  },
  "taste-sour": {
    "src": "images/vocabulary/new/taste-sour.svg",
    "alt": "切ったレモンを味見した人が、酸っぱさに顔をしかめるイラスト。",
    "caption": "taste sour は「酸っぱい味がする」。レモンを口にしたときの酸味を表します。"
  },
  "postage-and-packing": {
    "src": "images/vocabulary/new/postage-and-packing.svg",
    "alt": "梱包した箱と配送トラックの費用が、同じ明細にまとめられたイラスト。",
    "caption": "postage and packing は「送料と梱包費」。荷物を送る費用と、箱や緩衝材などで包む費用を合わせた表現です。"
  },
  "hold-on-to-your-ticket": {
    "src": "images/vocabulary/new/hold-on-to-your-ticket.svg",
    "alt": "切符を落とさないよう指でつかんでいる手のイラスト。",
    "caption": "hold on to your ticket は「切符を手放さない」。"
  },
  "by-the-window": {
    "src": "images/vocabulary/new/by-the-window.svg",
    "alt": "日が差す窓のすぐそばに鉢植えがあるイラスト。",
    "caption": "by the window は「窓のそばに」。鉢植えは窓に近い場所に置かれています。"
  },
  "log-on": {
    "src": "images/vocabulary/new/log-on.svg",
    "alt": "利用者名とパスワードを入力してシステムにログオンするイラスト。",
    "caption": "log on は「ログオンする」。利用者名とパスワードを入力してシステムにログオンする場面です。"
  },
  "out-of-danger": {
    "src": "images/vocabulary/new/out-of-danger.svg",
    "alt": "ベッドで上体を起こした子どもを、医療スタッフが笑顔で見守るイラスト。",
    "caption": "out of danger は「危険を脱して」。危険な状態を乗り越えてひとまず安心できることを表します。"
  },
  "i-beg-to-differ": {
    "src": "images/vocabulary/new/i-beg-to-differ.svg",
    "alt": "同じ道順について二人が別の経路を示し、一人がそっと異議を伝えるイラスト。",
    "caption": "i beg to differ は「あえて異議を唱えます」。相手に礼儀を保ちながら意見が違うと伝える表現です。"
  },
  "enter-a-competition": {
    "src": "images/vocabulary/new/enter-a-competition.svg",
    "alt": "歌う人が申込用紙を出し、舞台のある歌の大会へ申し込むイラスト。",
    "caption": "enter a competition は「大会に参加する」。参加の申し込みをして大会に出ることを表します。"
  },
  "pat-someone-on-the-back": {
    "src": "images/vocabulary/new/pat-someone-on-the-back.svg",
    "alt": "一人が隣の人の肩の下に手を添え、背中を軽くたたくイラスト。",
    "caption": "pat someone on the back は「背中をたたいて励ます」。ねぎらいや励ましとして相手の背中を軽くたたきます。"
  },
  "taste-bitter": {
    "src": "images/vocabulary/new/taste-bitter.svg",
    "alt": "ブラックコーヒーを前に、味見した人が苦さに顔をしかめるイラスト。",
    "caption": "taste bitter は「苦い味がする」。砂糖を入れていないコーヒーの苦みなどを表します。"
  },
  "shipping-fee": {
    "src": "images/vocabulary/new/shipping-fee.svg",
    "alt": "荷物を積む配送車の横に、硬貨を描いた料金札があるイラスト。",
    "caption": "shipping fee は「送料」。荷物を送るために支払う料金です。"
  },
  "move-on-to-the-next-town": {
    "src": "images/vocabulary/new/move-on-to-the-next-town.svg",
    "alt": "一つの町を離れて、道路を車で次の町へ向かうイラスト。",
    "caption": "move on to the next town は「次の町へ移る」。一つの町を離れて、道路を車で次の町へ向かう場面です。"
  },
  "scrub-the-floor": {
    "src": "images/vocabulary/new/scrub-the-floor.svg",
    "alt": "ひざをついた人がブラシを押し、床をこすり洗いするイラスト。",
    "caption": "scrub the floor は「床をこすり洗いする」。ブラシなどを使って床の汚れをこすって落とします。"
  },
  "sign-in": {
    "src": "images/vocabulary/new/sign-in.svg",
    "alt": "アカウントを選び入力欄を埋めてサインインする人のイラスト。",
    "caption": "sign in は「サインインする」。図はアカウントを選び入力欄を埋めてサインインする人を描いています。"
  },
  "lose-consciousness": {
    "src": "images/vocabulary/new/lose-consciousness.svg",
    "alt": "人が倒れて意識を失い、床に横たわっているイラスト。",
    "caption": "lose consciousness は「意識を失う」。人が倒れて意識を失い、床に横たわっている場面です。"
  },
  "in-my-opinion": {
    "src": "images/vocabulary/new/in-my-opinion.svg",
    "alt": "左の人が胸に手を当てながら、少し待つべきだと時計を示すイラスト。",
    "caption": "in my opinion は「私の意見では」。自分の考えを述べる前に添える表現です。"
  },
  "hold-a-competition": {
    "src": "images/vocabulary/new/hold-a-competition.svg",
    "alt": "学校の舞台に優勝杯と参加者が並び、カレンダーに開催日が示されたイラスト。",
    "caption": "hold a competition は「大会を開催する」。学校などが主催して、参加者が競い合う場を設けることです。"
  },
  "have-a-chat": {
    "src": "images/vocabulary/new/have-a-chat.svg",
    "alt": "二人がコーヒーを飲みながら向かい合って話すイラスト。",
    "caption": "have a chat は「おしゃべりする」。コーヒーを片手に気軽に話すような場面で使います。"
  },
  "taste-salty": {
    "src": "images/vocabulary/new/taste-salty.svg",
    "alt": "塩入れのそばでスープを味見した人が、塩辛さに顔をしかめるイラスト。",
    "caption": "taste salty は「塩辛い味がする」。塩がきいたスープなどを味わったときに使います。"
  },
  "tracking-number": {
    "src": "images/vocabulary/new/tracking-number.svg",
    "alt": "段ボールのラベルとスマートフォンに同じバーコードがあり、画面に配送経路が出ているイラスト。",
    "caption": "tracking number は「追跡番号」。配送中の荷物を特定して、その場所や状態を調べるための番号です。"
  },
  "carry-on-walking": {
    "src": "images/vocabulary/new/carry-on-walking.svg",
    "alt": "道に沿って足を止めずに歩き続ける人のイラスト。",
    "caption": "carry on walking は「歩き続ける」。図は道に沿って足を止めずに歩き続ける人を描いています。"
  },
  "scrub-the-stove": {
    "src": "images/vocabulary/new/scrub-the-stove.svg",
    "alt": "コンロの五徳の間をブラシで強くこするイラスト。",
    "caption": "scrub the stove は「コンロをこすり洗いする」。油汚れなどをブラシでこすって落とすことです。"
  },
  "drop-by-the-office": {
    "src": "images/vocabulary/new/drop-by-the-office.svg",
    "alt": "短い時間だけオフィスの建物に立ち寄る人のイラスト。",
    "caption": "drop by the office は「オフィスに立ち寄る」。図は短い時間だけオフィスの建物に立ち寄る人を描いています。"
  },
  "come-around": {
    "src": "images/vocabulary/new/come-around.svg",
    "alt": "倒れていた人が目を開け、起き上がって意識を取り戻すイラスト。",
    "caption": "come around は「意識を取り戻す」。倒れていた人が目を開け、起き上がって意識を取り戻す場面です。"
  },
  "what-do-you-think": {
    "src": "images/vocabulary/new/what-do-you-think.svg",
    "alt": "計画書を広げた話し手が、向かいの相手に意見を求めるイラスト。",
    "caption": "what do you think は「どう思いますか」。計画などに対する相手の考えを尋ねる表現です。"
  },
  "referee-a-match": {
    "src": "images/vocabulary/new/referee-a-match.svg",
    "alt": "コートの中央でホイッスルを吹き、試合を進行する審判のイラスト。",
    "caption": "referee a match は「試合の審判をする」。"
  },
  "talk-on-the-phone": {
    "src": "images/vocabulary/new/talk-on-the-phone.svg",
    "alt": "離れた二人が受話器を耳のそばに持って話すイラスト。",
    "caption": "talk on the phone は「電話で話す」。離れた二人が受話器を耳のそばに持って話す場面です。"
  },
  "taste-spicy": {
    "src": "images/vocabulary/new/taste-spicy.svg",
    "alt": "唐辛子の入ったカレーを味見した人が、口の辛さに驚くイラスト。",
    "caption": "taste spicy は「辛い味がする」。唐辛子のきいたカレーなどを口にしたときの辛さを表します。"
  },
  "estimated-delivery": {
    "src": "images/vocabulary/new/estimated-delivery.svg",
    "alt": "配達車と荷物のそばで、カレンダーの一日が配達予定日として示されるイラスト。",
    "caption": "estimated delivery は「配達予定」。荷物が届く見込みの日や時刻を指します。"
  },
  "end-up-in-the-wrong-place": {
    "src": "images/vocabulary/new/end-up-in-the-wrong-place.svg",
    "alt": "目指した建物と違う場所に到着してしまった人のイラスト。",
    "caption": "end up in the wrong place は「間違った場所に行き着く」。図は目指した建物と違う場所に到着してしまった人を描いています。"
  },
  "polish-the-silver": {
    "src": "images/vocabulary/new/polish-the-silver.svg",
    "alt": "布で銀のスプーンをこすり、器に光沢が戻るイラスト。",
    "caption": "polish the silver は「銀器を磨く」。銀の食器などを布で磨いてつやを出します。"
  },
  "drop-off-documents": {
    "src": "images/vocabulary/new/drop-off-documents.svg",
    "alt": "書類を持参し、受付の人に届けるイラスト。",
    "caption": "drop off documents は「書類を届ける」。書類を持参し、受付の人に届ける場面です。"
  },
  "feel-faint": {
    "src": "images/vocabulary/new/feel-faint.svg",
    "alt": "電車の座席で、人が頭を押さえて気が遠くなっているイラスト。",
    "caption": "feel faint は「気が遠くなる」。意識がぼんやりして、倒れそうだと感じる状態です。"
  },
  "how-do-you-feel-about": {
    "src": "images/vocabulary/new/how-do-you-feel-about.svg",
    "alt": "海外の住まいを示しながら、引っ越しについて相手の気持ちを尋ねるイラスト。",
    "caption": "how do you feel about は「〜についてどう思いますか」。海外へ引っ越すことなどについて、相手がどう感じるかを尋ねます。"
  },
  "blow-the-whistle": {
    "src": "images/vocabulary/new/blow-the-whistle.svg",
    "alt": "サッカーの審判がホイッスルを口に当てて吹くイラスト。",
    "caption": "blow the whistle は「ホイッスルを吹く」。試合で審判が笛を鳴らし、合図を送っています。"
  },
  "make-a-phone-call": {
    "src": "images/vocabulary/new/make-a-phone-call.svg",
    "alt": "携帯電話で番号を選び、相手へ発信する人のイラスト。",
    "caption": "make a phone call は「電話をかける」。図は携帯電話で番号を選び、相手へ発信する人を描いています。"
  },
  "full-of-flavor": {
    "src": "images/vocabulary/new/full-of-flavor.svg",
    "alt": "色々な香りが湯気となって立つ、風味豊かな料理のイラスト。",
    "caption": "full of flavor は「風味豊かな」。"
  },
  "express-delivery": {
    "src": "images/vocabulary/new/express-delivery.svg",
    "alt": "荷物を載せた配送車が、時計のそばを勢いよく走るイラスト。",
    "caption": "express delivery は「速達配送」。通常よりも早く荷物を届ける配送方法です。"
  },
  "come-across-a-small-village": {
    "src": "images/vocabulary/new/come-across-a-small-village.svg",
    "alt": "道を歩いている途中に家が数軒集まる小さな村を見つけた人のイラスト。",
    "caption": "come across a small village は「小さな村に出くわす」。図は道を歩いている途中に家が数軒集まる小さな村を見つけた人を描いています。"
  },
  "shine-the-shoes": {
    "src": "images/vocabulary/new/shine-the-shoes.svg",
    "alt": "ブラシで靴を磨いて光沢を出すイラスト。",
    "caption": "shine the shoes は「靴を磨く」。ブラシで靴を磨いて光沢を出す場面です。"
  },
  "pick-up-the-phone": {
    "src": "images/vocabulary/new/pick-up-the-phone.svg",
    "alt": "着信に気づいて受話器を取り、電話に出る人のイラスト。",
    "caption": "pick up the phone は「電話に出る」。図は着信に気づいて受話器を取り、電話に出る人を描いています。"
  },
  "be-short-of-breath": {
    "src": "images/vocabulary/new/be-short-of-breath.svg",
    "alt": "階段を上った人が胸に手を当て、肩で息をするイラスト。",
    "caption": "be short of breath は「息切れがする」。運動のあとなどに息が切れて苦しくなることを表します。"
  },
  "let-me-think-about-it": {
    "src": "images/vocabulary/new/let-me-think-about-it.svg",
    "alt": "提案書を前にした人が、夜まで考える時間がほしいと伝えるイラスト。",
    "caption": "let me think about it は「考えさせてください」。その場で答えず、決める前に考える時間を求める言い方です。"
  },
  "send-off": {
    "src": "images/vocabulary/new/send-off.svg",
    "alt": "審判が赤いカードを示し、選手にコートから退場するよう求めるイラスト。",
    "caption": "send off は「退場させる」。審判が赤いカードを示し、選手にコートから退場するよう求める場面です。"
  },
  "call-someone-back": {
    "src": "images/vocabulary/new/call-someone-back.svg",
    "alt": "受けた着信に、時間を置いて電話をかけ直すイラスト。",
    "caption": "call someone back は「電話をかけ直す」。受けた着信に、時間を置いて電話をかけ直す場面です。"
  },
  "a-mild-flavor": {
    "src": "images/vocabulary/new/a-mild-flavor.svg",
    "alt": "やさしい湯気が立つまろやかな料理と飲み物のイラスト。",
    "caption": "a mild flavor は「まろやかな風味」。"
  },
  "standard-delivery": {
    "src": "images/vocabulary/new/standard-delivery.svg",
    "alt": "荷物を積んだ配送車と通常の所要時間を示す時計のイラスト。",
    "caption": "standard delivery は「通常配送」という表現です。"
  },
  "run-into-an-old-friend": {
    "src": "images/vocabulary/new/run-into-an-old-friend.svg",
    "alt": "別々の方向から来た旧友同士が、偶然出会って喜ぶイラスト。",
    "caption": "run into an old friend は「旧友に偶然会う」。別々の方向から来た旧友同士が、偶然出会って喜ぶ場面です。"
  },
  "brush-the-floor": {
    "src": "images/vocabulary/new/brush-the-floor.svg",
    "alt": "柄の長いブラシで床のほこりを掃き集めるイラスト。",
    "caption": "brush the floor は「床をブラシがけする」という表現です。"
  },
  "put-through": {
    "src": "images/vocabulary/new/put-through.svg",
    "alt": "電話を受けた担当者が呼び出しを相手につなぐイラスト。",
    "caption": "put through は「電話をつなぐ」。電話を受けた担当者が呼び出しを相手につなぐ場面です。"
  },
  "breathe-heavily": {
    "src": "images/vocabulary/new/breathe-heavily.svg",
    "alt": "走ったあとに汗をかき、大きく息を吐く人のイラスト。",
    "caption": "breathe heavily は「息を荒くする」という表現です。"
  },
  "thats-a-good-question": {
    "src": "images/vocabulary/new/thats-a-good-question.svg",
    "alt": "質問の吹き出しにチェックを示し、よい問いだと答える人のイラスト。",
    "caption": "that's a good question は「いい質問ですね」。図は質問の吹き出しにチェックを示し、よい問いだと答える人を描いています。"
  },
  "warm-down": {
    "src": "images/vocabulary/new/warm-down.svg",
    "alt": "走ったあと、運動を終えるためにゆっくり体を伸ばすイラスト。",
    "caption": "warm down は「整理運動をする」。走ったあと、運動を終えるためにゆっくり体を伸ばす場面です。"
  },
  "hang-up-the-phone": {
    "src": "images/vocabulary/new/hang-up-the-phone.svg",
    "alt": "通話を終える赤い受話器ボタンを押して電話を切るイラスト。",
    "caption": "hang up the phone は「電話を切る」。通話を終える赤い受話器ボタンを押して電話を切る場面です。"
  },
  "a-strong-taste": {
    "src": "images/vocabulary/new/a-strong-taste.svg",
    "alt": "にんにくを口にして強い味に顔をしかめる人のイラスト。",
    "caption": "a strong taste は「強い味」という表現です。"
  },
  "courier-service": {
    "src": "images/vocabulary/new/courier-service.svg",
    "alt": "配送車と荷物を持って届け先の家へ向かう配達員のイラスト。",
    "caption": "courier service は「宅配サービス」という表現です。"
  },
  "go-through-the-checkpoint": {
    "src": "images/vocabulary/new/go-through-the-checkpoint.svg",
    "alt": "係員の小屋と上がった遮断機の横を車で通過するイラスト。",
    "caption": "go through the checkpoint は「検問所を通る」。係員の小屋と上がった遮断機の横を車で通過する場面です。"
  },
  "wipe-the-mirror": {
    "src": "images/vocabulary/new/wipe-the-mirror.svg",
    "alt": "手に持った布で鏡の表面を拭くイラスト。",
    "caption": "wipe the mirror は「鏡を拭く」という表現です。"
  },
  "speak-to-someone": {
    "src": "images/vocabulary/new/speak-to-someone.svg",
    "alt": "向かい合った相手に話しかける人のイラスト。",
    "caption": "speak to someone は「誰かと話す」という表現です。"
  },
  "be-sick-to-your-stomach": {
    "src": "images/vocabulary/new/be-sick-to-your-stomach.svg",
    "alt": "吐き気を感じてお腹を押さえ、洗面器へ体を向ける人のイラスト。",
    "caption": "be sick to your stomach は「吐き気がする」。図は吐き気を感じてお腹を押さえ、洗面器へ体を向ける人を描いています。"
  },
  "im-not-following-you": {
    "src": "images/vocabulary/new/im-not-following-you.svg",
    "alt": "複雑な話を理解できず戸惑う聞き手のイラスト。",
    "caption": "i'm not following you は「話についていけません」という表現です。"
  },
  "sit-out": {
    "src": "images/vocabulary/new/sit-out.svg",
    "alt": "ベンチに座った選手が試合を見守るイラスト。",
    "caption": "ベンチに座った選手が試合を見守る場面で、sit out は「参加を見送る」という意味です。"
  },
  "text-someone-back": {
    "src": "images/vocabulary/new/text-someone-back.svg",
    "alt": "二台のスマートフォンの間でメッセージを送り返すイラスト。",
    "caption": "二台のスマートフォンの間でメッセージを送り返す場面で、text someone back は「メッセージを返す」という意味です。"
  },
  "leave-a-bad-taste": {
    "src": "images/vocabulary/new/leave-a-bad-taste.svg",
    "alt": "薬を飲み終えたあとに口に残る味で顔をしかめる人のイラスト。",
    "caption": "leave a bad taste は「後味が悪い」という表現です。"
  },
  "delivery-man": {
    "src": "images/vocabulary/new/delivery-man.svg",
    "alt": "荷物を持って玄関の呼び鈴を鳴らす配達員のイラスト。",
    "caption": "delivery man は「配達員」という表現です。"
  },
  "get-through-the-crowd": {
    "src": "images/vocabulary/new/get-through-the-crowd.svg",
    "alt": "人混みのすき間を縫って進む人のイラスト。",
    "caption": "人混みのすき間を縫って進む人場面で、get through the crowd は「人混みを抜ける」という意味です。"
  },
  "clean-the-shower": {
    "src": "images/vocabulary/new/clean-the-shower.svg",
    "alt": "スポンジでシャワー室の壁を拭くイラスト。",
    "caption": "スポンジでシャワー室の壁を拭く場面で、clean the shower は「シャワーを掃除する」という意味です。"
  },
  "talk-to-someone": {
    "src": "images/vocabulary/new/talk-to-someone.svg",
    "alt": "先生と生徒が向かい合って話を交わすイラスト。",
    "caption": "talk to someone は「誰かと話す」という表現です。"
  },
  "throw-up": {
    "src": "images/vocabulary/new/throw-up.svg",
    "alt": "洗面器の方へ身をかがめて吐く人のイラスト。",
    "caption": "洗面器の方へ身をかがめて吐く人場面で、throw up は「吐く」という意味です。"
  },
  "could-you-say-that-again": {
    "src": "images/vocabulary/new/could-you-say-that-again.svg",
    "alt": "聞き手が耳に手を当てて話をもう一度頼むイラスト。",
    "caption": "could you say that again は「もう一度言ってもらえますか」という表現です。"
  },
  "bring-on-a-substitute": {
    "src": "images/vocabulary/new/bring-on-a-substitute.svg",
    "alt": "タッチラインで交代選手を送り出すイラスト。",
    "caption": "タッチラインで交代選手を送り出す場面で、bring on a substitute は「交代選手を入れる」という意味です。"
  },
  "send-a-message": {
    "src": "images/vocabulary/new/send-a-message.svg",
    "alt": "スマートフォンから相手へメッセージを送信するイラスト。",
    "caption": "スマートフォンから相手へメッセージを送信する場面で、send a message は「メッセージを送る」という意味です。"
  },
  "taste-like-chicken": {
    "src": "images/vocabulary/new/taste-like-chicken.svg",
    "alt": "料理を味見して鶏肉の味を思い浮かべるイラスト。",
    "caption": "料理を味見して鶏肉の味を思い浮かべる場面で、taste like chicken は「鶏肉のような味がする」という意味です。"
  },
  "doorstep-delivery": {
    "src": "images/vocabulary/new/doorstep-delivery.svg",
    "alt": "玄関先のマットに荷物が置かれ、配達員が立ち去るイラスト。",
    "caption": "doorstep delivery は「玄関先への配達」という表現です。"
  },
  "drive-off-quickly": {
    "src": "images/vocabulary/new/drive-off-quickly.svg",
    "alt": "乗客を残してバスが勢いよく走り去るイラスト。",
    "caption": "乗客を残してバスが勢いよく走り去る場面で、drive off quickly は「急発進する」という意味です。"
  },
  "clean-the-bathtub": {
    "src": "images/vocabulary/new/clean-the-bathtub.svg",
    "alt": "浴槽の内側をスポンジでこするイラスト。",
    "caption": "浴槽の内側をスポンジでこする場面で、clean the bathtub は「浴槽を掃除する」という意味です。"
  },
  "listen-to-someone": {
    "src": "images/vocabulary/new/listen-to-someone.svg",
    "alt": "話している相手のほうへ顔を向け、注意を傾ける人のイラスト。",
    "caption": "listen to someone は「誰かの話を聞く」という表現です。"
  },
  "have-an-upset-stomach": {
    "src": "images/vocabulary/new/have-an-upset-stomach.svg",
    "alt": "顔をしかめて腹を押さえる人のイラスト。",
    "caption": "顔をしかめて腹を押さえる人場面で、have an upset stomach は「お腹の調子が悪い」という意味です。"
  },
  "what-do-you-mean-by": {
    "src": "images/vocabulary/new/what-do-you-mean-by.svg",
    "alt": "相手の示した内容が何を意味するのか問い返す人のイラスト。",
    "caption": "what do you mean by は「〜とはどういう意味ですか」という表現です。"
  },
  "join-in": {
    "src": "images/vocabulary/new/join-in.svg",
    "alt": "遊んでいる仲間の輪に入る人のイラスト。",
    "caption": "遊んでいる仲間の輪に入る人場面で、join in は「参加する」という意味です。"
  },
  "reply-to-an-email": {
    "src": "images/vocabulary/new/reply-to-an-email.svg",
    "alt": "朝食の席で受け取ったメールに返信するイラスト。",
    "caption": "朝食の席で受け取ったメールに返信する場面で、reply to an email は「メールに返信する」という意味です。"
  },
  "crispy-on-the-outside": {
    "src": "images/vocabulary/new/crispy-on-the-outside.svg",
    "alt": "衣に細かなひびが入ったカリッとした鶏肉のイラスト。",
    "caption": "crispy on the outside は「外はカリッと」という表現です。"
  },
  "in-the-post": {
    "src": "images/vocabulary/new/in-the-post.svg",
    "alt": "投函されたカードが配送車で運ばれているイラスト。",
    "caption": "in the post は「郵送中で」という表現です。"
  },
  "walk-back-to-the-hotel": {
    "src": "images/vocabulary/new/walk-back-to-the-hotel.svg",
    "alt": "荷物を持ってホテルへ歩いて戻るイラスト。",
    "caption": "荷物を持ってホテルへ歩いて戻る場面で、walk back to the hotel は「ホテルまで歩いて戻る」という意味です。"
  },
  "wash-the-bath-mat": {
    "src": "images/vocabulary/new/wash-the-bath-mat.svg",
    "alt": "洗濯機にバスマットを入れて洗うイラスト。",
    "caption": "洗濯機にバスマットを入れて洗う場面で、wash the bath mat は「バスマットを洗う」という意味です。"
  },
  "look-at-the-board": {
    "src": "images/vocabulary/new/look-at-the-board.svg",
    "alt": "生徒たちが黒板に視線を向けるイラスト。",
    "caption": "生徒たちが黒板に視線を向ける場面で、look at the board は「黒板を見る」という意味です。"
  },
  "have-diarrhea": {
    "src": "images/vocabulary/new/have-diarrhea.svg",
    "alt": "お腹を押さえ、急いでトイレへ向かう人のイラスト。",
    "caption": "have diarrhea は「下痢をしている」という表現です。"
  },
  "speak-more-slowly": {
    "src": "images/vocabulary/new/speak-more-slowly.svg",
    "alt": "言葉と言葉の間に間をあけて話す人のイラスト。",
    "caption": "speak more slowly は「もっとゆっくり話す」という表現です。"
  },
  "drop-out-of": {
    "src": "images/vocabulary/new/drop-out-of.svg",
    "alt": "勝ち抜き戦の途中で選手が離れるイラスト。",
    "caption": "勝ち抜き戦の途中で選手が離れる場面で、drop out of は「脱落する」という意味です。"
  },
  "check-social-media": {
    "src": "images/vocabulary/new/check-social-media.svg",
    "alt": "スマートフォンを手にSNSの写真や反応を確認するイラスト。",
    "caption": "check social media は「SNSをチェックする」という表現です。"
  },
  "soft-in-the-middle": {
    "src": "images/vocabulary/new/soft-in-the-middle.svg",
    "alt": "切ったパンの柔らかい中身を指でそっと押すイラスト。",
    "caption": "soft in the middle は「中は柔らかい」という表現です。"
  },
  "by-post": {
    "src": "images/vocabulary/new/by-post.svg",
    "alt": "封筒をポストに差し入れて用紙を送るイラスト。",
    "caption": "by post は「郵便で」という表現です。"
  },
  "look-forward-to-the-trip": {
    "src": "images/vocabulary/new/look-forward-to-the-trip.svg",
    "alt": "旅行かばんをそばに置いて山への旅を思い描くイラスト。",
    "caption": "旅行かばんをそばに置いて山への旅を思い描く場面で、look forward to the trip は「旅行を楽しみにする」という意味です。"
  },
  "clean-the-tiles": {
    "src": "images/vocabulary/new/clean-the-tiles.svg",
    "alt": "スプレーとスポンジでタイルを拭くイラスト。",
    "caption": "スプレーとスポンジでタイルを拭く場面で、clean the tiles は「タイルを掃除する」という意味です。"
  },
  "write-on-the-board": {
    "src": "images/vocabulary/new/write-on-the-board.svg",
    "alt": "チョークを手に黒板へ答えを書き込む人のイラスト。",
    "caption": "write on the board は「黒板に書く」という表現です。"
  },
  "be-on-a-diet": {
    "src": "images/vocabulary/new/be-on-a-diet.svg",
    "alt": "野菜を中心にした食事と体重計のイラスト。",
    "caption": "be on a diet は「ダイエット中だ」という表現です。"
  },
  "thats-exactly-right": {
    "src": "images/vocabulary/new/thats-exactly-right.svg",
    "alt": "二つの答えがぴったり一致し、うなずく二人のイラスト。",
    "caption": "that's exactly right は「まさにその通り」という表現です。"
  },
  "check-out-a-museum": {
    "src": "images/vocabulary/new/check-out-a-museum.svg",
    "alt": "博物館へ足を運んで見学するイラスト。",
    "caption": "博物館へ足を運んで見学する場面で、check out a museum は「博物館を見て回る」という意味です。"
  },
  "post-a-photo": {
    "src": "images/vocabulary/new/post-a-photo.svg",
    "alt": "朝食の写真をスマートフォンから投稿するイラスト。",
    "caption": "朝食の写真をスマートフォンから投稿する場面で、post a photo は「写真を投稿する」という意味です。"
  },
  "melt-in-your-mouth": {
    "src": "images/vocabulary/new/melt-in-your-mouth.svg",
    "alt": "クッキーを口に入れるとすっととろける様子を示すイラスト。",
    "caption": "melt in your mouth は「口の中でとろける」という表現です。"
  },
  "send-by-courier": {
    "src": "images/vocabulary/new/send-by-courier.svg",
    "alt": "荷物を宅配便の車に託して発送するイラスト。",
    "caption": "荷物を宅配便の車に託して発送する場面で、send by courier は「宅配で送る」という意味です。"
  },
  "set-foot-in-the-country": {
    "src": "images/vocabulary/new/set-foot-in-the-country.svg",
    "alt": "国境線を越えて向こう側の地面に足を踏み入れるイラスト。",
    "caption": "国境線を越えて向こう側の地面に足を踏み入れる場面で、set foot in the country は「その国に足を踏み入れる」という意味です。"
  },
  "sweep-the-balcony": {
    "src": "images/vocabulary/new/sweep-the-balcony.svg",
    "alt": "手すりのあるバルコニーでごみを掃き集めるイラスト。",
    "caption": "手すりのあるバルコニーでごみを掃き集める場面で、sweep the balcony は「バルコニーを掃く」という意味です。"
  },
  "read-the-instructions": {
    "src": "images/vocabulary/new/read-the-instructions.svg",
    "alt": "作業に取りかかる前に開いた説明書を読む人のイラスト。",
    "caption": "read the instructions は「指示を読む」という表現です。"
  },
  "keep-your-spirits-up": {
    "src": "images/vocabulary/new/keep-your-spirits-up.svg",
    "alt": "落ち込んだ人を笑顔で励まし、元気を取り戻すよう促すイラスト。",
    "caption": "keep your spirits up は「元気を保つ」という表現です。"
  },
  "i-couldnt-agree-more": {
    "src": "images/vocabulary/new/i-couldnt-agree-more.svg",
    "alt": "相手の発言に笑顔で大きくうなずくイラスト。",
    "caption": "相手の発言に笑顔で大きくうなずく場面で、i couldn't agree more は「まったく同感です」という意味です。"
  },
  "take-in-a-show": {
    "src": "images/vocabulary/new/take-in-a-show.svg",
    "alt": "客席から舞台のショーを観るイラスト。",
    "caption": "客席から舞台のショーを観る場面で、take in a show は「ショーを観る」という意味です。"
  },
  "take-a-photo": {
    "src": "images/vocabulary/new/take-a-photo.svg",
    "alt": "カメラを構えて日の出を撮るイラスト。",
    "caption": "カメラを構えて日の出を撮る場面で、take a photo は「写真を撮る」という意味です。"
  },
  "tough-and-dry": {
    "src": "images/vocabulary/new/tough-and-dry.svg",
    "alt": "硬くて乾いた肉を切りにくそうにするイラスト。",
    "caption": "硬くて乾いた肉を切りにくそうにする場面で、tough and dry は「硬くてパサパサの」という意味です。"
  },
  "return-to-sender": {
    "src": "images/vocabulary/new/return-to-sender.svg",
    "alt": "届かなかった手紙が差出人の家に戻る経路を示すイラスト。",
    "caption": "return to sender は「差出人に返送する」という表現です。"
  },
  "take-someone-to-the-airport": {
    "src": "images/vocabulary/new/take-someone-to-the-airport.svg",
    "alt": "車で空港まで送ってもらい荷物を降ろすイラスト。",
    "caption": "車で空港まで送ってもらい荷物を降ろす場面で、take someone to the airport は「人を空港へ連れて行く」という意味です。"
  },
  "dust-the-ceiling": {
    "src": "images/vocabulary/new/dust-the-ceiling.svg",
    "alt": "長い柄のはたきで天井のほこりを払うイラスト。",
    "caption": "長い柄のはたきで天井のほこりを払う場面で、dust the ceiling は「天井のほこりを払う」という意味です。"
  },
  "follow-the-instructions": {
    "src": "images/vocabulary/new/follow-the-instructions.svg",
    "alt": "説明書の手順を一つずつ確かめて箱を組み立てるイラスト。",
    "caption": "follow the instructions は「指示に従う」という表現です。"
  },
  "scream-with-laughter": {
    "src": "images/vocabulary/new/scream-with-laughter.svg",
    "alt": "身をよじって大笑いする二人のイラスト。",
    "caption": "身をよじって大笑いする二人場面で、scream with laughter は「笑い転げる」という意味です。"
  },
  "let-me-finish": {
    "src": "images/vocabulary/new/let-me-finish.svg",
    "alt": "会話を遮られた人が手を上げて話を続けようとするイラスト。",
    "caption": "会話を遮られた人が手を上げて話を続けようとする場面で、let me finish は「最後まで言わせて」という意味です。"
  },
  "on-the-go": {
    "src": "images/vocabulary/new/on-the-go.svg",
    "alt": "時計を気にしながらかばんを持って忙しく動き回るイラスト。",
    "caption": "時計を気にしながらかばんを持って忙しく動き回る場面で、on the go は「忙しく動き回って」という意味です。"
  },
  "look-out-the-window": {
    "src": "images/vocabulary/new/look-out-the-window.svg",
    "alt": "窓の向こうの景色に目を向けるイラスト。",
    "caption": "窓の向こうの景色に目を向ける場面で、look out the window は「窓の外を見る」という意味です。"
  },
  "nice-and-juicy": {
    "src": "images/vocabulary/new/nice-and-juicy.svg",
    "alt": "桃と切り分けた果肉から果汁がしたたるイラスト。",
    "caption": "nice and juicy は「ジューシーでおいしい」という表現です。"
  },
  "cash-on-delivery": {
    "src": "images/vocabulary/new/cash-on-delivery.svg",
    "alt": "宅配の荷物を受け取るその場で現金を渡すイラスト。",
    "caption": "宅配の荷物を受け取るその場で現金を渡す場面で、cash on delivery は「代金引換」という意味です。"
  },
  "say-goodbye-at-the-station": {
    "src": "images/vocabulary/new/say-goodbye-at-the-station.svg",
    "alt": "駅のホームから車両の窓にいる相手へ手を振る人のイラスト。",
    "caption": "say goodbye at the station は「駅で別れを告げる」という表現です。"
  },
  "clean-the-ceiling-fan": {
    "src": "images/vocabulary/new/clean-the-ceiling-fan.svg",
    "alt": "天井扇の羽根を布で拭くイラスト。",
    "caption": "天井扇の羽根を布で拭く場面で、clean the ceiling fan は「天井扇を掃除する」という意味です。"
  },
  "ask-for-permission": {
    "src": "images/vocabulary/new/ask-for-permission.svg",
    "alt": "退出してよいか手を挙げて許可を求めるイラスト。",
    "caption": "退出してよいか手を挙げて許可を求める場面で、ask for permission は「許可を求める」という意味です。"
  },
  "be-tickled-pink": {
    "src": "images/vocabulary/new/be-tickled-pink.svg",
    "alt": "両手を広げて満面の笑みで喜ぶイラスト。",
    "caption": "両手を広げて満面の笑みで喜ぶ場面で、be tickled pink は「とても嬉しい」という意味です。"
  },
  "change-the-subject": {
    "src": "images/vocabulary/new/change-the-subject.svg",
    "alt": "山の話からスポーツの話へ切り替える二人のイラスト。",
    "caption": "change the subject は「話題を変える」という表現です。"
  },
  "in-the-mood-for": {
    "src": "images/vocabulary/new/in-the-mood-for.svg",
    "alt": "映画の再生画面を思い浮かべて楽しみにするイラスト。",
    "caption": "映画の再生画面を思い浮かべて楽しみにする場面で、in the mood for は「〜したい気分で」という意味です。"
  },
  "listen-to-music": {
    "src": "images/vocabulary/new/listen-to-music.svg",
    "alt": "ヘッドホンで音楽を聴きながら料理するイラスト。",
    "caption": "ヘッドホンで音楽を聴きながら料理する場面で、listen to music は「音楽を聴く」という意味です。"
  },
  "well-cooked": {
    "src": "images/vocabulary/new/well-cooked.svg",
    "alt": "炊き上がって湯気を立てるご飯のイラスト。",
    "caption": "well cooked は「よく火が通った」という表現です。"
  },
  "pay-on-delivery": {
    "src": "images/vocabulary/new/pay-on-delivery.svg",
    "alt": "配達員から荷物を受け取りその場でカード払いをするイラスト。",
    "caption": "配達員から荷物を受け取りその場でカード払いをする場面で、pay on delivery は「配達時に払う」という意味です。"
  },
  "get-a-move-on": {
    "src": "images/vocabulary/new/get-a-move-on.svg",
    "alt": "バスが近づいてきて急ぎ足で向かう人のイラスト。",
    "caption": "バスが近づいてきて急ぎ足で向かう人場面で、get a move on は「急ぐ」という意味です。"
  },
  "wipe-the-light-switch": {
    "src": "images/vocabulary/new/wipe-the-light-switch.svg",
    "alt": "布を当てて壁の照明スイッチを拭く手のイラスト。",
    "caption": "wipe the light switch は「照明のスイッチを拭く」という表現です。"
  },
  "give-permission": {
    "src": "images/vocabulary/new/give-permission.svg",
    "alt": "手を挙げた生徒に先生がうなずいて許可を出すイラスト。",
    "caption": "give permission は「許可を与える」という表現です。"
  },
  "feel-moved": {
    "src": "images/vocabulary/new/feel-moved.svg",
    "alt": "壇上のスピーチを聴き、胸に手を当てて涙ぐむ人のイラスト。",
    "caption": "feel moved は「感動する」という表現です。"
  },
  "get-off-topic": {
    "src": "images/vocabulary/new/get-off-topic.svg",
    "alt": "会話がメールの話題から音楽へそれるイラスト。",
    "caption": "会話がメールの話題から音楽へそれる場面で、get off topic は「話がそれる」という意味です。"
  },
  "hit-the-slopes": {
    "src": "images/vocabulary/new/hit-the-slopes.svg",
    "alt": "雪の斜面を板とストックで滑るスキーヤーのイラスト。",
    "caption": "hit the slopes は「スキーをする」という表現です。"
  },
  "listen-to-the-radio": {
    "src": "images/vocabulary/new/listen-to-the-radio.svg",
    "alt": "朝食の席でラジオから流れる音声を聴く人のイラスト。",
    "caption": "listen to the radio は「ラジオを聴く」という表現です。"
  },
  "slightly-undercooked": {
    "src": "images/vocabulary/new/slightly-undercooked.svg",
    "alt": "野菜にフォークを差すと、まだ芯に硬さが残っているイラスト。",
    "caption": "slightly undercooked は「少し生焼けの」という表現です。"
  },
  "order-in-advance": {
    "src": "images/vocabulary/new/order-in-advance.svg",
    "alt": "受け取りの日より先にスマートフォンでケーキを注文するイラスト。",
    "caption": "order in advance は「前もって注文する」という表現です。"
  },
  "keep-an-eye-on-the-luggage": {
    "src": "images/vocabulary/new/keep-an-eye-on-the-luggage.svg",
    "alt": "目の前の旅行かばんを注意して見守るイラスト。",
    "caption": "目の前の旅行かばんを注意して見守る場面で、keep an eye on the luggage は「荷物から目を離さない」という意味です。"
  },
  "clean-the-remote-control": {
    "src": "images/vocabulary/new/clean-the-remote-control.svg",
    "alt": "布でリモコンのボタンの周りを拭くイラスト。",
    "caption": "布でリモコンのボタンの周りを拭く場面で、clean the remote control は「リモコンを掃除する」という意味です。"
  },
  "make-a-rule": {
    "src": "images/vocabulary/new/make-a-rule.svg",
    "alt": "学校で守るルールを決めて紙に書き出すイラスト。",
    "caption": "学校で守るルールを決めて紙に書き出す場面で、make a rule は「規則を作る」という意味です。"
  },
  "be-taken-aback": {
    "src": "images/vocabulary/new/be-taken-aback.svg",
    "alt": "相手の予想外の返事に驚き、身を引く人のイラスト。",
    "caption": "be taken aback は「面食らう」という表現です。"
  },
  "back-to-the-point": {
    "src": "images/vocabulary/new/back-to-the-point.svg",
    "alt": "それた会話を最初の話題へ戻す二人のイラスト。",
    "caption": "back to the point は「話を戻すと」という表現です。"
  },
  "a-change-of-scenery": {
    "src": "images/vocabulary/new/a-change-of-scenery.svg",
    "alt": "ビルの多い街から山と水辺のある場所へ移るイラスト。",
    "caption": "a change of scenery は「気分転換」という表現です。"
  },
  "put-on-some-music": {
    "src": "images/vocabulary/new/put-on-some-music.svg",
    "alt": "再生ボタンを押してスピーカーから音楽を流すイラスト。",
    "caption": "再生ボタンを押してスピーカーから音楽を流す場面で、put on some music は「音楽をかける」という意味です。"
  },
  "cooked-to-perfection": {
    "src": "images/vocabulary/new/cooked-to-perfection.svg",
    "alt": "皮が香ばしく焼けた魚が皿に盛られたイラスト。",
    "caption": "cooked to perfection は「完璧な焼き加減」という表現です。"
  },
  "back-in-stock": {
    "src": "images/vocabulary/new/back-in-stock.svg",
    "alt": "商品がなかった棚に再び品物が並ぶイラスト。",
    "caption": "back in stock は「再入荷して」という表現です。"
  },
  "lose-track-of-time": {
    "src": "images/vocabulary/new/lose-track-of-time.svg",
    "alt": "市場で買い物に夢中になり時間を忘れるイラスト。",
    "caption": "市場で買い物に夢中になり時間を忘れる場面で、lose track of time は「時間を忘れる」という意味です。"
  },
  "dust-the-computer": {
    "src": "images/vocabulary/new/dust-the-computer.svg",
    "alt": "パソコンの画面と周りのほこりを払うイラスト。",
    "caption": "パソコンの画面と周りのほこりを払う場面で、dust the computer は「パソコンのほこりを払う」という意味です。"
  },
  "follow-the-rules": {
    "src": "images/vocabulary/new/follow-the-rules.svg",
    "alt": "掲示された案内に従って順番に列へ並ぶ人たちのイラスト。",
    "caption": "follow the rules は「規則に従う」という表現です。"
  },
  "be-lost-for-words": {
    "src": "images/vocabulary/new/be-lost-for-words.svg",
    "alt": "驚いて返す言葉が見つからず黙り込む人のイラスト。",
    "caption": "驚いて返す言葉が見つからず黙り込む人場面で、be lost for words は「言葉を失う」という意味です。"
  },
  "going-back-to": {
    "src": "images/vocabulary/new/going-back-to.svg",
    "alt": "相手が先ほどした質問に戻って、答えを伝える人のイラスト。",
    "caption": "going back to は「〜に戻ると」という表現です。"
  },
  "get-away-from-it-all": {
    "src": "images/vocabulary/new/get-away-from-it-all.svg",
    "alt": "街を離れ、緑の丘にテントを張ったイラスト。",
    "caption": "街の暮らしを離れ、自然の中でキャンプをしています。get away from it all は「日常から離れる」という意味です。"
  },
  "turn-up-the-music": {
    "src": "images/vocabulary/new/turn-up-the-music.svg",
    "alt": "音符が出るスピーカーと、大きい音量側へ回すつまみのイラスト。",
    "caption": "つまみを回してスピーカーから流れる曲を大きくします。turn up the music は「音楽の音量を上げる」という意味です。"
  },
  "thick-and-creamy": {
    "src": "images/vocabulary/new/thick-and-creamy.svg",
    "alt": "スプーンからゆっくり落ちるとろみのあるスープのイラスト。",
    "caption": "thick and creamy は「濃厚でクリーミーな」という表現です。"
  },
  "restock-the-shelves": {
    "src": "images/vocabulary/new/restock-the-shelves.svg",
    "alt": "夜の売り場で空いた棚に商品を補充する店員のイラスト。",
    "caption": "restock the shelves は「棚に補充する」という表現です。"
  },
  "in-the-same-boat": {
    "src": "images/vocabulary/new/in-the-same-boat.svg",
    "alt": "雨の中で二人が同じ小舟に乗り、水をくみ出しているイラスト。",
    "caption": "同じ舟の乗客が一緒に困っているように、in the same boat は「同じ境遇で」を表します。"
  },
  "clean-the-keyboard": {
    "src": "images/vocabulary/new/clean-the-keyboard.svg",
    "alt": "ブラシでキーボードのキーの間からほこりを掃き出すイラスト。",
    "caption": "キーのすき間にたまったほこりをブラシで取り除きます。clean the keyboard は「キーボードを掃除する」という意味です。"
  },
  "break-the-rules": {
    "src": "images/vocabulary/new/break-the-rules.svg",
    "alt": "決まりを書いた紙が破れ、赤いばつ印が付いたイラスト。",
    "caption": "決まりを書いた紙を破ることで、決まりに従わないことを示しています。break the rules は「規則を破る」という意味です。"
  },
  "lose-your-mind": {
    "src": "images/vocabulary/new/lose-your-mind.svg",
    "alt": "書類に囲まれて頭を抱え、混乱している人のイラスト。",
    "caption": "仕事が山積みになり、冷静さを失いそうになっています。lose your mind は「頭がおかしくなる」という意味です。"
  },
  "i-was-just-saying": {
    "src": "images/vocabulary/new/i-was-just-saying.svg",
    "alt": "戸口で片手を上げて挨拶する人と、驚いて振り向く人のイラスト。",
    "caption": "ただ挨拶しただけだと弁明するとき、i was just saying は「ただ言っただけです」を表します。"
  },
  "have-a-break": {
    "src": "images/vocabulary/new/have-a-break.svg",
    "alt": "パソコン作業を中断し、温かい飲み物を手に休憩するイラスト。",
    "caption": "作業をいったん止めて飲み物を飲んでいます。have a break は「休憩する」という意味です。"
  },
  "sing-in-the-shower": {
    "src": "images/vocabulary/new/sing-in-the-shower.svg",
    "alt": "シャワーの水を浴びながら口を開けて歌う人のイラスト。",
    "caption": "水を浴びながら声を出して歌っています。sing in the shower は「シャワーで歌う」という意味です。"
  },
  "light-and-fluffy": {
    "src": "images/vocabulary/new/light-and-fluffy.svg",
    "alt": "断面に気泡が見える厚いパンケーキを重ね、フォークで一切れを浮かせたイラスト。",
    "caption": "空気を含んでふんわり焼き上がったパンケーキのように、light and fluffy は「軽くてふわふわの」を表します。"
  },
  "low-on-stock": {
    "src": "images/vocabulary/new/low-on-stock.svg",
    "alt": "空いた区画が目立つ棚に、商品箱が二つだけ残っているイラスト。",
    "caption": "棚の商品がわずかしか残っていないとき、low on stock は「在庫が少なくて」を表します。"
  },
  "miss-the-boat": {
    "src": "images/vocabulary/new/miss-the-boat.svg",
    "alt": "桟橋に着いた人を残して船が出航するイラスト。",
    "caption": "船に間に合わない場面を、好機を逃すことにたとえています。miss the boat は「機会を逃す」という意味です。"
  },
  "wash-the-curtains": {
    "src": "images/vocabulary/new/wash-the-curtains.svg",
    "alt": "レールから外したカーテンを洗濯機で洗うイラスト。",
    "caption": "窓から外したカーテンを洗濯機に入れます。wash the curtains は「カーテンを洗う」という意味です。"
  },
  "keep-a-promise": {
    "src": "images/vocabulary/new/keep-a-promise.svg",
    "alt": "握手で交わした約束の日がカレンダーで確認済みになっているイラスト。",
    "caption": "握手で交わした約束を、決めた日に果たします。keep a promise は「約束を守る」という意味です。"
  },
  "be-out-of-your-mind": {
    "src": "images/vocabulary/new/be-out-of-your-mind.svg",
    "alt": "荒れた水辺で舟から飛び込もうとする人を、同乗者が驚いて止めるイラスト。",
    "caption": "危険な状況で無茶なことをしようとする相手に、be out of your mind は「正気を失って」を表します。"
  },
  "no-offense-but": {
    "src": "images/vocabulary/new/no-offense-but.svg",
    "alt": "相手に手のひらを向けて穏やかに指摘し、誤りを示す二人のイラスト。",
    "caption": "相手を傷つけるつもりはないと伝えてから反対するとき、no offense, but は「悪気はないけど」を表します。"
  },
  "on-your-marks": {
    "src": "images/vocabulary/new/on-your-marks.svg",
    "alt": "陸上トラックで、走者がスタートラインに手をついて構えているイラスト。",
    "caption": "競走の前に選手をスタートラインに並ばせるとき、on your marks は「位置について」を表します。"
  },
  "hum-a-tune": {
    "src": "images/vocabulary/new/hum-a-tune.svg",
    "alt": "料理をしながら、口を閉じて鼻歌を歌う人のイラスト。",
    "caption": "料理をしながら口を閉じたままメロディーを奏でています。hum a tune は「鼻歌を歌う」という意味です。"
  },
  "fresh-from-the-market": {
    "src": "images/vocabulary/new/fresh-from-the-market.svg",
    "alt": "市場の屋台から買ってきた、つやのあるトマトのイラスト。",
    "caption": "鮮やかなトマトを市場で買ってきたところです。fresh from the market は「市場から来た新鮮な」という意味です。"
  },
  "on-the-house": {
    "src": "images/vocabulary/new/on-the-house.svg",
    "alt": "店員がデザートを出し、客に代金の硬貨を返すイラスト。",
    "caption": "客は店から出されたデザートの代金を払わずに済みます。on the house は「店のおごりで」という意味です。"
  }
}
