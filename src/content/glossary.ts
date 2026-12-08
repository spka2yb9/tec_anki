// 例文に出てくるが、単語カードにはしない固有名詞・略語など。
// 例文の単語タップ(services/wordLookup)で意味を出すためだけに使う。

export type GlossaryEntry = {
  id: string
  word: string
  partOfSpeech: string
  meaningsJa: string[]
}

/** 1行1件、`見出し語|品詞|意味(;区切り)`。 */
const SOURCE = `
Japan|地名|日本
Japanese|形容詞・名詞|日本の、日本人の;日本語、日本人
English|形容詞・名詞|英語の、イングランドの;英語
Englishman|名詞|イングランド人(男性)、英国人
British|形容詞|イギリスの、英国の
Britain|地名|イギリス、英国(Great Britain)
American|形容詞・名詞|アメリカの;アメリカ人
America|地名|アメリカ、アメリカ大陸
European|形容詞|ヨーロッパの
Europe|地名|ヨーロッパ
Asia|地名|アジア
Asian|形容詞|アジアの
Africa|地名|アフリカ
Australia|地名|オーストラリア
Antarctica|地名|南極大陸
Pacific|地名・形容詞|太平洋(の)
Italian|形容詞・名詞|イタリアの;イタリア語、イタリア人
Italy|地名|イタリア
French|形容詞・名詞|フランスの;フランス語
France|地名|フランス
Spanish|形容詞・名詞|スペインの;スペイン語
Spain|地名|スペイン
German|形容詞・名詞|ドイツの;ドイツ語、ドイツ人
Dutch|形容詞・名詞|オランダの;オランダ語;(go Dutch で)割り勘にする
Korean|形容詞・名詞|韓国・朝鮮の;韓国語、朝鮮語
Thai|形容詞・名詞|タイの;タイ語
Latin|名詞・形容詞|ラテン語;ラテン語の
Greek|名詞・形容詞|ギリシャ語、ギリシャ人;ギリシャの
Roman|形容詞|古代ローマの、ローマの
Victorian|形容詞|ビクトリア朝(19世紀英国)の
Alaskan|形容詞|アラスカの
Olympic|形容詞|オリンピックの
Christmas|名詞|クリスマス
Halloween|名詞|ハロウィーン
China|地名|中国
India|地名|インド
Singapore|地名|シンガポール
Dubai|地名|ドバイ
Chile|地名|チリ
Brazil|地名|ブラジル
Portugal|地名|ポルトガル
Cuba|地名|キューバ
Scotland|地名|スコットランド
Wales|地名|ウェールズ
Ireland|地名|アイルランド
Hebrides|地名|ヘブリディーズ諸島(スコットランド西方の島々)
Paris|地名|パリ
London|地名|ロンドン
Rome|地名|ローマ
Vienna|地名|ウィーン
Oxford|地名|オックスフォード(大学)
New York|地名|ニューヨーク
Chicago|地名|シカゴ
Boston|地名|ボストン
Seattle|地名|シアトル
San Francisco|地名|サンフランシスコ
Florida|地名|フロリダ
Broadway|地名|ブロードウェイ(ニューヨークの劇場街)
Carnegie Hall|地名|カーネギーホール(ニューヨークの音楽ホール)
Tokyo|地名|東京
Osaka|地名|大阪
Kyoto|地名|京都
Akita|地名|秋田
Shibuya|地名|渋谷
Okinawa|地名|沖縄
Hokkaido|地名|北海道
Saturn|名詞|土星
Hikari|固有名詞|ひかり(新幹線の列車名)
michi|日本語|(日本語の)「道」
Tom|人名|トム(男性の名)
Mary|人名|メアリー(女性の名)
Ken|人名|ケン(男性の名)
Yuki|人名|ユキ(日本人の名)
Tanaka|人名|田中(日本人の姓)
Ito|人名|伊藤(日本人の姓)
Nakamura|人名|中村(日本人の姓)
Lee|人名|リー(姓)
Rosa Parks|人名|ローザ・パークス(米国の公民権運動家)
Martin Luther King|人名|マーティン・ルーサー・キング(米国の公民権運動の指導者)
Shakespeare|人名|シェイクスピア(英国の劇作家)
Darwin|人名|ダーウィン(進化論を唱えた英国の博物学者)
Galileo|人名|ガリレオ(イタリアの天文学者・物理学者)
Freud|人名|フロイト(オーストリアの精神医学者)
Beethoven|人名|ベートーベン(ドイツの作曲家)
ABC|略語|ABC(団体名などの略称)
ALS|略語|筋萎縮性側索硬化症
USA|略語|アメリカ合衆国
U.S.|略語|アメリカ合衆国
p.m.|略語|午後
UN|略語・接頭辞|国際連合(the UN);(un- で)「〜でない」の意味を加える接頭辞
ness|接尾辞|(-ness で)形容詞を名詞にする接尾辞
s|文字|(アルファベットの)s
lib|名詞|(liberation の略)解放運動
a la mode|形容詞|(パイなどに)アイスクリームを添えた
beef stroganoff|名詞|ビーフストロガノフ
vitamin C|名詞|ビタミンC
vitamin D|名詞|ビタミンD
`

export const glossary: GlossaryEntry[] = SOURCE.trim()
  .split('\n')
  .filter(Boolean)
  .map((line) => {
    const [word, partOfSpeech, meanings] = line.split('|')
    return { id: `glossary:${word}`, word, partOfSpeech, meaningsJa: meanings.split(';') }
  })
