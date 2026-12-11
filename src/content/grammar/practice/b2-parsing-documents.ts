import type { GrammarTopic } from '../types'
import { practiceCard as card, practiceTopic as topic } from './builder'

const judge3 = '「正しい／文法の誤り／文法は正しいが意図とずれる」'

export const b2ParsingDocuments: GrammarTopic[] = [
  topic('B2', 'parsing', 'b2-parse-technical-attachment', '技術文書で修飾語の掛かり先を判断する', 22,
    ['b2-attachment-proofreading', 'b2-noun-modifier-attachment', 'b2-relative-extended'], [
      card('participle-has-no-number', 'comparison', {
        prompt: 'テレビにつながっているのがケーブルだと、文の形から決まるのはどちらですか？ 理由も答えてください。',
        front: [
          'Check the cable for the speakers connected to the TV.',
          'Check the cable for the speakers that is connected to the TV.',
        ],
        answer: '2文目です。that 節の動詞 is が単数なので、cable を受けます。1文目の過去分詞 connected には数の手がかりがなく、cable にも speakers にも掛けて読めます。',
        explanation: '関係詞節の is・are のような動詞は、受ける名詞の数に合わせて形が変わります。過去分詞や前置詞句には、この手がかりがありません。技術文書で掛かり先を一つに決めたいときは、that is などを使うか、語順を変えます。',
        examples: [
          ['Check the cable for the speakers that is connected to the TV.', 'テレビにつながっている、スピーカー用のケーブルを確認してください。'],
          ['Check the cable for the speakers connected to the TV.', 'テレビにつながったスピーカーのケーブルを確認してください。（つながっているのはケーブルとも読めます）'],
        ],
      }),
      card('two-modifiers-same-noun', 'analysis', {
        prompt: 'uploaded by users と that exceed 10 MB は、それぞれどの名詞に掛かっていますか？ 削除されるのはどんなファイルですか？',
        front: ['Files uploaded by users that exceed 10 MB will be deleted after 30 days.'],
        answer: 'uploaded by users の掛かり先: Files\nthat exceed 10 MB の掛かり先: Files（users ではない）\n削除されるファイル: 利用者がアップロードし、しかも10 MB を超えるもの',
        explanation: '2つの説明が、どちらも Files に重なって掛かっています。that 節の直前は users ですが、10 MB を超えるのはファイルです。両方の条件を満たすファイルだけが対象で、10 MB 以下のファイルは削除されません。',
        examples: [['Files uploaded by users that exceed 10 MB will be deleted after 30 days.', '利用者がアップロードしたファイルのうち、10 MB を超えるものは30日後に削除されます。']],
      }, {
        prompt: 'posted by members と that contain personal details の掛かり先を答えてください。削除されるのはどんなコメントですか？',
        front: ['Comments posted by members that contain personal details will be removed without notice.'],
        answer: 'posted by members の掛かり先: Comments\nthat contain personal details の掛かり先: Comments（members ではない）\n削除されるコメント: 会員が投稿し、しかも個人情報を含むもの',
        explanation: '2つの説明が、どちらも Comments に重なって掛かっています。that 節の直前は members ですが、個人情報を含むのはコメントです。個人情報を含まないコメントは削除されません。',
        examples: [['Comments posted by members that contain personal details will be removed without notice.', '会員が投稿したコメントのうち、個人情報を含むものは予告なく削除されます。']],
      }),
      card('only-covers-both-conditions', 'example', {
        prompt: '管理者権限はあるが、2段階認証を有効にしていない人は、この設定を変更できますか？ 理由も答えてください。',
        front: ['Only users with admin rights and two-step verification turned on can change these settings.'],
        answer: 'いいえ、変更できません。Only は users から turned on までのまとまり全体に掛かり、管理者権限と有効な2段階認証の両方がある利用者だけに限っています。',
        explanation: 'with の後ろに admin rights と two-step verification turned on が and で並び、turned on は意味から two-step verification を説明しています。Only はこの2つの条件を合わせた範囲に掛かるので、片方だけでは対象になりません。',
        examples: [['Only users with admin rights and two-step verification turned on can change these settings.', '管理者権限があり、2段階認証を有効にしている利用者だけが、この設定を変更できます。']],
      }),
      card('make-the-attachment-visible', 'analysis', {
        prompt: 'クラウドに保存されているのは設定と機器のどちらですか？ 形で決まらない理由と、形で示す書き換えも答えてください。',
        front: ['The settings for each device stored in the cloud can be restored after a reset.'],
        answer: '保存されているもの: settings（設定）\n形で決まらない理由: stored は過去分詞で、can be restored も数で形が変わらない\n書き換え: The settings for each device that are stored in the cloud can be restored after a reset.',
        explanation: 'この文では、機器そのものはクラウドに保存しないという意味から判断します。that are stored にすると、単数の each device には合わない are によって、複数の settings を受けることが形で分かります。',
        examples: [['The settings for each device that are stored in the cloud can be restored after a reset.', 'クラウドに保存された各機器の設定は、リセット後に復元できます。']],
      }),
      card('judge-attachment-in-an-instruction', 'judgment', {
        prompt: `エラーを表示しているのはプリンターです。この指示を${judge3}で判定し、理由を答えてください。`,
        front: ['Disconnect the printer from the computer that is showing the error.'],
        answer: '文法は正しいが意図とずれる。that 節が computer を説明していると読めます。If the printer is showing the error, disconnect it from the computer. のように、条件として前に出すと誤解がありません。',
        explanation: 'printer も computer も単数で、どちらもエラーを表示できます。数でも意味でも決まらないとき、読み手は直前の名詞に掛けて読むのが普通です。節を printer の直後に移すと、今度は the error from the computer とも読めるので、If で前に出します。',
        examples: [['If the printer is showing the error, disconnect it from the computer.', 'プリンターがエラーを表示している場合は、パソコンから外してください。']],
      }, {
        prompt: `先月更新したのはマニュアルです。この依頼を${judge3}で判定し、理由を答えてください。`,
        front: ['Please send me the manual for the machine that we updated last month.'],
        answer: '文法は正しいが意図とずれる。that 節が machine を説明していると読めます。Please send me the machine’s manual, which we updated last month. のように直します。',
        explanation: 'manual も machine も単数で、どちらも更新できます。このようなとき、読み手は直前の machine に掛けて読むのが普通です。the machine’s manual とすると manual が最後に来るので、後ろの節が manual に掛かります。',
        examples: [['Please send me the machine’s manual, which we updated last month.', 'その機械のマニュアルを送ってください。マニュアルは先月更新しました。']],
      }),
    ]),

  topic('B2', 'parsing', 'b2-parse-parallel-structures', '並列された要素の範囲を見抜く', 27,
    ['b2-parallel-structure-in-briefings', 'b2-causative'], [
      card('must-covers-both-parts', 'structure', {
        prompt: '市外に住み、市内で働く20歳の人は応募できますか？ and と either ... or が並べているものを示して答えてください。',
        front: ['To join the scheme, applicants must be at least 18 and either live or work in the city.'],
        answer: '応募できます。\nand が並べるもの: be at least 18 / either live or work in the city（どちらも must に続く）\neither ... or が並べるもの: live / work（どちらも in the city に続く）',
        explanation: 'must は and の前後の両方に掛かるので、18歳以上であることは必須です。住むことと働くことは、どちらか一方で足ります。in the city は live と work の両方に共通します。',
        examples: [['To join the scheme, applicants must be at least 18 and either live or work in the city.', 'この制度に参加するには、18歳以上で、市内に住んでいるか市内で働いている必要があります。']],
      }),
      card('not-only-two-questions', 'analysis', {
        prompt: 'not only と but also の後ろのまとまりを答えてください。調査で職員に尋ねたことは何ですか？',
        front: ['The survey asked staff not only how often they used the system but also which features they found difficult to use.'],
        answer: 'not only の後ろ: how often they used the system\nbut also の後ろ: which features they found difficult to use\n尋ねたこと: システムを使う頻度と、使いにくいと感じた機能の2つ',
        explanation: 'not only と but also の後ろには、同じ種類のまとまりが来ます。ここではどちらも how や which で始まる疑問の形で、asked staff の後ろに並ぶ「尋ねた内容」です。',
        examples: [['The survey asked staff not only how often they used the system but also which features they found difficult to use.', 'その調査では職員に、システムを使う頻度だけでなく、どの機能が使いにくいと感じたかも尋ねました。']],
      }),
      card('two-levels-of-and', 'analysis', {
        prompt: '主語と主要な動詞を答えてください。2つの and はそれぞれ何と何を並べていますか？',
        front: ['Unlike the old version, which could only save files on the computer, the new version saves files both on the computer and online and lets users share them.'],
        answer: '主語: the new version\n主要な動詞: saves と lets\n1つ目の and（both と組）: on the computer / online\n2つ目の and: saves files ... / lets users share them',
        explanation: 'both があるので、1つ目の and は保存する場所を並べています。2つ目の and の後ろの lets は -s の付いた動詞で、saves と同じ主語 the new version を共有します。前半の which 節は旧バージョンの説明です。',
        examples: [['Unlike the old version, which could only save files on the computer, the new version saves files both on the computer and online and lets users share them.', '旧バージョンはファイルをパソコンにしか保存できませんでしたが、新バージョンはパソコンとオンラインの両方に保存でき、利用者がファイルを共有することもできます。']],
      }),
      card('shared-modifier-two-readings', 'analysis', {
        prompt: 'without a pass の掛かる範囲によって、2通りに読めます。それぞれ、受付で記帳が必要なのは誰ですか？',
        front: ['Visitors and staff without a pass must sign in at reception.'],
        answer: '読み方1（staff だけに掛かる）: 来館者全員と、通行証のない職員\n読み方2（visitors and staff 全体に掛かる）: 通行証のない来館者と職員',
        explanation: '後ろの説明は直前の名詞だけにも、and で結んだ全体にも掛かり得ます。読み方1の意図なら、All visitors, and any staff without a pass, must sign in at reception. のように書くと誤解を防げます。',
        examples: [
          ['Visitors and staff without a pass must sign in at reception.', '通行証を持たない来館者と職員は、受付で記帳してください。（読み方2の場合）'],
          ['All visitors, and any staff without a pass, must sign in at reception.', '来館者は全員、また通行証のない職員も、受付で記帳してください。'],
        ],
      }, {
        prompt: 'from other schools の掛かる範囲によって、2通りに読めます。それぞれ、土曜日に使えるのは誰ですか？',
        front: ['Students and teachers from other schools can use the library on Saturdays.'],
        answer: '読み方1（teachers だけに掛かる）: 生徒全員と、他校の先生\n読み方2（students and teachers 全体に掛かる）: 他校の生徒と先生',
        explanation: 'from other schools は teachers だけにも、students and teachers 全体にも掛かり得ます。読み方1の意図なら、All students, and teachers from other schools, can use ... のように書き分けます。',
        examples: [
          ['Students and teachers from other schools can use the library on Saturdays.', '他校の生徒と先生は、土曜日に図書館を利用できます。（読み方2の場合）'],
          ['All students, and teachers from other schools, can use the library on Saturdays.', '生徒は全員、また他校の先生も、土曜日に図書館を利用できます。'],
        ],
      }),
      card('judge-shared-participle', 'judgment', {
        prompt: `壊れた椅子は修理してもらい、机は交換してもらいました。この報告を${judge3}で判定し、理由を答えてください。`,
        front: ['We had the broken chairs and the desks replaced.'],
        answer: '文法は正しいが意図とずれる。replaced が chairs と desks の両方に掛かり、どちらも交換したと読めます。We had the broken chairs repaired and the desks replaced. と直します。',
        explanation: 'and で名詞だけを並べると、後ろの過去分詞は両方に共通します。作業が違うなら、「物 ＋ 過去分詞」の組を2つ並べ、それぞれの物に合う過去分詞を置きます。',
        examples: [['We had the broken chairs repaired and the desks replaced.', '壊れた椅子は修理してもらい、机は交換してもらいました。']],
      }, {
        prompt: `プリンターは修理してもらい、職員にはその使い方の研修を受けてもらいました。この報告を${judge3}で判定し、理由を答えてください。`,
        front: ['We had the printer repaired and the staff trained to use it.'],
        answer: '正しい。had の後ろに「物や人 ＋ 過去分詞」が2組並び、repaired は printer に、trained は staff に掛かっています。',
        explanation: 'and の後ろでは had が省かれています。the staff trained を「職員が訓練した」と読むと、trained の後ろに訓練する相手がなく、意味が通りません。職員は研修を受ける側です。',
        examples: [['We had the printer repaired and the staff trained to use it.', 'プリンターを修理してもらい、職員にはその使い方の研修を受けてもらいました。']],
      }),
    ]),

  topic('B2', 'parsing', 'b2-parse-paragraph-logic', '段落の論理関係と指示語を追う', 30,
    ['b2-reference-in-a-short-paragraph', 'b2-edit-the-link-between-ideas', 'b2-result-link-in-a-report'], [
      card('this-and-it-in-a-report', 'example', {
        prompt: 'This と it はそれぞれ何を指していますか？ The money saved は、何によって浮いたお金ですか？',
        front: ['The company now allows staff to work from home two days a week. This means that fewer people come in on most days. As a result, it has closed one floor of its office building. The money saved will be spent on improving the remaining space.'],
        answer: 'This: 職員が週2日在宅で働けるようにしたこと（1文目の内容全体）\nit: the company（会社）\nThe money saved: 1フロアを閉めたことで浮いたお金',
        explanation: 'This は直前の名詞1語ではなく、1文目の内容全体を受けています。在宅勤務を認めたことが、出勤する人が減る理由だからです。it は階を閉める主体として the company を受けます。saved の中身は書かれていないので、直前の文の閉鎖から判断します。',
        examples: [['The company now allows staff to work from home two days a week. This means that fewer people come in on most days. As a result, it has closed one floor of its office building. The money saved will be spent on improving the remaining space.', '会社は現在、職員が週2日在宅で働くことを認めています。そのため、ほとんどの日は出勤する人が少なくなります。その結果、会社はオフィスビルの1フロアを閉鎖しました。浮いたお金は残りのスペースの改善に使われます。']],
      }),
      card('such-sums-up-a-list', 'analysis', {
        prompt: 'Such changes は何を指していますか？ 2文目はこの町のことだけを述べていますか？',
        front: ['Over the past two years, the town has added cycle lanes on its main roads, cut bus fares for students and closed the old market street to cars. Such changes are often unpopular at first. Shop owners on the market street, for example, were worried that they would lose customers. In fact, their sales have risen slightly since the street was closed.'],
        answer: 'Such changes: 1文目の3つの取り組み（自転車レーンの設置、学生のバス運賃の値下げ、市場通りの車両通行止め）\n2文目: この町に限らず、この種の変化について一般に言えること',
        explanation: 'such ＋ 複数名詞は前に挙げた内容を「そのような種類の〜」とまとめる言い方です。ここでは often と合わせて、同じ種類の変化全般についての一般論を述べています。3文目の for example で、この町の例に戻っています。',
        examples: [['Over the past two years, the town has added cycle lanes on its main roads, cut bus fares for students and closed the old market street to cars. Such changes are often unpopular at first. Shop owners on the market street, for example, were worried that they would lose customers. In fact, their sales have risen slightly since the street was closed.', 'この2年で、町は幹線道路に自転車レーンを設け、学生のバス運賃を下げ、古い市場通りを車両通行止めにしました。こうした変化は、初めは歓迎されないことが多いものです。たとえば、市場通りの店主たちは客が減るのではないかと心配していました。実際には、通りが通行止めになってから売り上げはやや伸びています。']],
      }),
      card('contrast-and-however', 'analysis', {
        prompt: 'In contrast と However はそれぞれ何と何を結んでいますか？',
        front: ['Researchers followed two groups of office workers for six months. The first group took a short walk after lunch every day, while the second group stayed at their desks. By the end of the study, the first group said they were sleeping better. In contrast, the second group reported no change. However, the researchers note that both groups were small.'],
        answer: 'In contrast: 1つ目のグループの結果（よく眠れるようになった）と、2つ目のグループの結果（変化なし）\nHowever: ここまでの結果全体と、その結果に付ける注意点（どちらのグループも人数が少ない）',
        explanation: 'In contrast は2つのものの違いを並べて示します。However は前の内容から予想されることに反する点や、制限を加える点を示します。ここでは、結果をそのまま一般化できないという注意です。',
        examples: [['Researchers followed two groups of office workers for six months. The first group took a short walk after lunch every day, while the second group stayed at their desks. By the end of the study, the first group said they were sleeping better. In contrast, the second group reported no change. However, the researchers note that both groups were small.', '研究者たちは、会社員の2つのグループを6か月間追跡しました。1つ目のグループは毎日昼食後に短い散歩をし、2つ目のグループは机を離れませんでした。研究の終わりに、1つ目のグループはよく眠れるようになったと答えました。対照的に、2つ目のグループには変化がありませんでした。ただし研究者たちは、どちらのグループも人数が少なかったと指摘しています。']],
      }),
      card('choose-links-in-a-paragraph', 'cloze', {
        prompt: '(A)(B) に入る語句を、However / As a result / In contrast / For example から1つずつ選んでください。',
        front: ['The shop used to print a paper receipt for every order. Last year, it started sending receipts by email instead. (A), it now uses about 80% less paper. (B), some older customers have complained that they cannot find their receipts.'],
        answer: '(A) As a result\n(B) However',
        explanation: '(A) の後ろはメールに切り替えたことで起きた結果です。(B) は良い結果に対して、反対の面である不満を加えています。In contrast は2つの物事の違いを並べるとき、For example は前の一般的な内容に具体例を示すときに使います。',
        examples: [['The shop used to print a paper receipt for every order. Last year, it started sending receipts by email instead. As a result, it now uses about 80% less paper. However, some older customers have complained that they cannot find their receipts.', 'その店は以前、注文ごとに紙のレシートを印刷していました。昨年からは代わりにメールでレシートを送り始めました。その結果、今では紙の使用量が約80％減っています。しかし、年配の客の一部からは、レシートが見つからないという苦情が出ています。']],
      }),
      card('judge-a-link-in-a-paragraph', 'judgment', {
        prompt: 'この段落を「正しい／文法の誤り／文法は正しいが不自然」で判定し、理由を答えてください。',
        front: ['Our office tried two coffee machines for a month. The first machine made good coffee but often leaked. In contrast, the second machine also leaked several times. We are therefore going to try a third model.'],
        answer: '文法は正しいが不自然。In contrast は違いを示す語ですが、後ろでは also で同じ問題を述べています。In contrast を外し、The second machine also leaked several times. とします。',
        explanation: 'つなぎの語は前後の内容の関係と合っている必要があります。どちらの機械も水漏れしたので、関係は対比ではなく共通点です。Similarly, the second machine leaked several times. のように Similarly を使う書き方もあります。',
        examples: [['Our office tried two coffee machines for a month. The first machine made good coffee but often leaked. The second machine also leaked several times. We are therefore going to try a third model.', '私たちの事務所では、2台のコーヒーマシンを1か月試しました。1台目はおいしいコーヒーをいれられたものの、よく水漏れしました。2台目も何度か水漏れしたので、3台目の機種を試す予定です。']],
      }, {
        prompt: 'この段落を「正しい／文法の誤り／文法は正しいが不自然」で判定し、理由を答えてください。',
        front: ['Two of our cafés tried a new lunch menu in May. At the city-centre café, sales of lunch sets rose by 20%. In contrast, sales at the station café stayed almost the same. The manager thinks this is because most customers at the station only buy drinks.'],
        answer: '正しい。In contrast が、ランチセットの売上が伸びた店と、ほぼ変わらなかった店の違いを示しています。',
        explanation: 'In contrast の前後では、同じ点（ランチセットの売上）について異なる結果が述べられているので、対比として合っています。最後の文はその違いが出た理由を説明しています。',
        examples: [['Two of our cafés tried a new lunch menu in May. At the city-centre café, sales of lunch sets rose by 20%. In contrast, sales at the station café stayed almost the same. The manager thinks this is because most customers at the station only buy drinks.', '5月に、当社の2つのカフェで新しいランチメニューを試しました。市の中心部のカフェでは、ランチセットの売上が20％伸びました。対照的に、駅のカフェではほとんど変わりませんでした。店長は駅の客の多くが飲み物しか買わないためだと考えています。']],
      }),
    ]),

  topic('B2', 'parsing', 'b2-parse-reduced-clauses', '省略・縮約された節を補って読む', 31,
    ['b2-ellipsis-linked-sentences', 'b2-participle-short-clauses', 'b2-perfect-infinitive-inference'], [
      card('reduced-clause-and-time-order', 'structure', {
        prompt: 'recorded の前に補える語を答えてください。結果が誤っていたのと、そう考えられているのは、どちらが先ですか？',
        front: ['Results recorded before the system update are thought to have been incorrect.'],
        answer: '補える語: Results (that were) recorded before the system update\n主要な動詞: are thought\n時の順: 誤っていた（記録された当時）のが先で、そう考えられているのは今',
        explanation: 'that were を補うと、更新の前に記録された結果だと分かります。to have been は、are thought という今の判断より前の状態を表します。to be incorrect なら、結果が今も誤っていると考えられている意味になります。',
        examples: [['Results recorded before the system update are thought to have been incorrect.', 'システム更新の前に記録された結果は、誤っていたと考えられています。']],
      }),
      card('as-or-than-expected', 'comparison', {
        prompt: '8月の売上が予想どおりだったのはどちらですか？ 省かれた語を補って、違いを説明してください。',
        front: ['As expected, sales were lower in August.', 'Sales were lower than expected in August.'],
        answer: '1文目です。As (was) expected は「予想されていたとおり」、than (was) expected は「予想されていたより」という意味です。',
        explanation: 'どちらも expected の前の was などが省かれています。as は予想と一致すること、than は予想との差を示す語です。2文目では売上が予想の水準より低かったので、予想は外れたことになります。',
        examples: [
          ['As expected, sales were lower in August.', '予想どおり、8月は売上が落ちました。'],
          ['Sales were lower than expected in August.', '8月の売上は予想を下回りました。'],
        ],
      }),
      card('scope-of-if-necessary', 'analysis', {
        prompt: '家族に手伝ってもらうことと、用紙を返送することは、それぞれ必須ですか？ if necessary の省略を補って答えてください。',
        front: ['Complete the form, if necessary with help from a family member, and return it to the office within 14 days.'],
        answer: '補える語: if (it is) necessary\n家族の手伝い: 必須ではない（必要な場合だけ）\n記入と返送: どちらも必須（Complete と return を and で並べた指示）',
        explanation: 'if necessary はコンマで挟まれ、すぐ後ろの with help from a family member だけに条件を付けています。用紙の記入と返送そのものには、条件が付いていません。',
        examples: [['Complete the form, if necessary with help from a family member, and return it to the office within 14 days.', '用紙に記入し（必要なら家族に手伝ってもらってください）、14日以内に事務所へ返送してください。']],
      }),
      card('unless-stated-otherwise-exception', 'analysis', {
        prompt: '午後4時に注文した商品のページに「当日発送」とありました。いつ発送されますか？ 省かれた語を2か所補って答えてください。',
        front: ['Unless stated otherwise, orders placed after 3 p.m. will be sent the next working day.'],
        answer: '発送: 当日（商品ページの記載が優先される）\n補える語1: Unless (it is) stated otherwise\n補える語2: orders (that are) placed after 3 p.m.',
        explanation: 'Unless stated otherwise は「別に記載がない限り」で、後ろの規則に例外があることを示します。この商品には当日発送という別の記載があるので、翌営業日の規則は当てはまりません。注文は「される」側なので that are を補います。',
        examples: [['Unless stated otherwise, orders placed after 3 p.m. will be sent the next working day.', '別途記載がない限り、午後3時以降のご注文は翌営業日に発送されます。']],
      }),
      card('judge-a-reduced-clause', 'judgment', {
        prompt: 'この掲示を「正しい／文法の誤り／文法は正しいが不自然」で判定し、理由を答えてください。',
        front: ['Any items leaving in the lockers after 10 p.m. will be removed.'],
        answer: '文法の誤り。Any items left in the lockers after 10 p.m. will be removed. と直します。',
        explanation: '省略を補うと items (that are) left です。荷物は「置いていかれる」側なので、過去分詞の left を使います。日本語では「残っている荷物」と言うため、荷物が自分でする動作のように -ing 形を選びやすくなります。分詞の能動と受け身の取り違えは、文法の誤りとして扱います。',
        examples: [['Any items left in the lockers after 10 p.m. will be removed.', '午後10時以降にロッカーに残っている物は撤去されます。']],
      }, {
        prompt: 'この掲示を「正しい／文法の誤り／文法は正しいが不自然」で判定し、理由を答えてください。',
        front: ['Anyone leaving the building after 10 p.m. must sign out at reception.'],
        answer: '正しい。補うと Anyone (who is) leaving the building で、建物を出るのは本人なので -ing 形が合います。',
        explanation: 'ここでの leave は「〜を出る」という意味で、後ろに the building があります。名詞が自分でする動作なら -ing 形、名詞が受ける動作なら過去分詞です。',
        examples: [['Anyone leaving the building after 10 p.m. must sign out at reception.', '午後10時以降に建物を出る人は、受付で退出の記録をしてください。']],
      }),
    ]),

  topic('B2', 'parsing', 'b2-parse-business-sentences', 'ビジネス文書の長い一文から用件を取り出す', 33,
    ['b2-conditional-inversion', 'b2-relative-extended', 'b2-formal-register'], [
      card('request-condition-and-extra', 'structure', {
        prompt: 'この一文を用件・条件・補足の3つに分けてください。5月3日は何の日付ですか？',
        front: ['Should you have any questions about the attached invoice, which was issued on 3 May, please contact our accounts team at the address below.'],
        answer: '用件: please contact our accounts team at the address below\n条件: Should you have any questions about the attached invoice（= If you have ...）\n補足: which was issued on 3 May（5月3日は請求書の発行日）',
        explanation: 'Should で始まる部分は、if を使わない改まった条件です。which 節は invoice の発行日を補っているだけで、用件にも条件にも関わりません。質問がなければ、何もしなくてかまいません。',
        examples: [['Should you have any questions about the attached invoice, which was issued on 3 May, please contact our accounts team at the address below.', '添付の請求書（5月3日発行）についてご質問がございましたら、下記の連絡先から経理チームまでご連絡ください。']],
      }),
      card('had-tells-what-happened', 'example', {
        prompt: '申込書はいつ届き、手続きはどうなりましたか？ この文は遅れの理由をどう伝えていますか？',
        front: ['Had we received your form before 20 March, we could have processed your application before the holiday period.'],
        answer: '事実: 申込書は3月20日以降に届き、休暇期間の前には手続きできなかった\n伝え方: 「書類が遅かった」と直接言わず、事実と反対の条件（Had we received ...）で遅れの理由を示している',
        explanation: 'Had we received ... は If we had received ... と同じで、過去の事実と反対の条件です。could have processed と組んで、実際には起きなかったことを述べます。主語を we にして「受け取っていれば」と言うと、相手を責める響きを抑えて遅れの理由を伝えられます。',
        examples: [['Had we received your form before 20 March, we could have processed your application before the holiday period.', '3月20日より前に申込書を受け取っていれば、休暇期間の前に手続きできたのですが。']],
      }),
      card('changes-after-the-deadline', 'analysis', {
        prompt: '6月5日に予約を変更しました。その変更は印刷版に載りますか？ which が補足している名詞と、その内容も答えてください。',
        front: ['Any changes made to your booking after 1 June will not be reflected in the printed programme, which will be sent to all participants in mid-June.'],
        answer: '結論: 載りません（6月1日より後の変更のため）\nwhich の掛かり先: the printed programme\nwhich の内容: 印刷版は6月中旬に参加者全員に送られる',
        explanation: '主語の中心は changes で、made to your booking after 1 June が「6月1日より後に加えられた」と範囲を絞っています。6月5日の変更はこの範囲に入ります。印刷版が届くのは6月中旬ですが、その変更は載っていません。',
        examples: [['Any changes made to your booking after 1 June will not be reflected in the printed programme, which will be sent to all participants in mid-June.', '6月1日より後にご予約に加えられた変更は、印刷版のプログラムには反映されません。プログラムは6月中旬に参加者全員にお送りします。']],
      }),
      card('cancel-deadline-after-which', 'analysis', {
        prompt: '講座開始の24時間前に書面で取り消すと、返金されますか？ 用件・期限・after which の内容に分けて答えてください。',
        front: ['Customers who wish to cancel must notify us in writing no later than 48 hours before the course starts, after which no refunds can be given.'],
        answer: '用件: 取り消すなら書面で知らせること（must notify us in writing）\n期限: 講座開始の48時間前まで（no later than ...）\nafter which: その時点を過ぎた後は返金できない\n結論: 返金されません',
        explanation: 'no later than は「遅くとも〜までに」です。after which の which は直前の「開始の48時間前」という時点を受けています。24時間前はその期限を過ぎているので、返金の対象外です。',
        examples: [['Customers who wish to cancel must notify us in writing no later than 48 hours before the course starts, after which no refunds can be given.', '受講の取り消しをご希望のお客様は、講座開始の48時間前までに書面でお知らせください。それ以降は返金できません。']],
      }),
      card('judge-the-condition', 'judgment', {
        prompt: `研修に参加できない人がいる場合だけ知らせてほしい、という連絡です。${judge3}で判定し、理由を答えてください。`,
        front: ['Should any member of your team be able to attend the training on 12 May, please let us know by Friday so that we can offer them another date.'],
        answer: '文法は正しいが意図とずれる。条件が「参加できる人がいれば」になっています。be able を be unable に直します。',
        explanation: 'Should ... be able to attend は条件で、用件は please let us know の部分です。so that 以下は別の日程を用意するという目的です。目的に合うのは参加できない場合なので、条件を unable にします。',
        examples: [['Should any member of your team be unable to attend the training on 12 May, please let us know by Friday so that we can offer them another date.', '5月12日の研修に参加できない方がチームにいらっしゃいましたら、別の日程をご案内できるよう、金曜日までにお知らせください。']],
      }, {
        prompt: `6月30日までに注文品が届かなかった場合だけ連絡してほしい、という案内です。${judge3}で判定し、理由を答えてください。`,
        front: ['Should your order not have arrived by 30 June, please contact our customer service team, who will arrange a replacement.'],
        answer: '正しい。条件は「6月30日までに届いていなければ」で、意図と合っています。',
        explanation: 'Should の後ろの not have arrived が、届いていない場合という条件を示します。用件は please contact ... の部分で、who 節は担当チームが代わりの品を手配することを補足しています。',
        examples: [['Should your order not have arrived by 30 June, please contact our customer service team, who will arrange a replacement.', '6月30日までにご注文の品が届いていない場合は、カスタマーサービスまでご連絡ください。代わりの品を手配いたします。']],
      }),
    ]),
]
