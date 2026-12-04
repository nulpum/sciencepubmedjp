---
lang: ja
category: astrophysics
title: "ルービン天文台が10年サーベイ LSST を開始 — 最初の画像で何が見え、10年で何を狙うのか"
hook: "2025年6月、チリのヴェラ・C・ルービン天文台が最初の画像を公開し、試験観測だけで未発見の小惑星を約1500個見つけた。2026年6月には、南天を10年間撮り続けるLSSTが正式に始まった。公式発表と一次論文から、その中身と狙いを整理。"
description: "NOIRLab・ルービン天文台の公式発表、LSST の設計論文(Ivezić et al. 2019, ApJ)、Data Preview 1 論文(AJ 2026)を元に、First Look で見えたもの、2026年6月に始まった LSST、10年間の科学目標とデータ公開の予定を読み解く。"
updated_at: "2026-12-04"
published_at: "2026-12-04"
topics: ["telescope", "survey", "dark-energy", "solar-system", "transient"]
references:
  - arxiv_id: "0805.2366"
    doi: "10.3847/1538-4357/ab042c"
    title: "LSST: From Science Drivers to Reference Design and Anticipated Data Products"
    journal: "The Astrophysical Journal"
    year: 2019
    url: "https://arxiv.org/abs/0805.2366"
  - arxiv_id: "2603.23786"
    doi: "10.3847/1538-3881/ae521f"
    title: "The Vera C. Rubin Observatory Data Preview 1"
    journal: "The Astronomical Journal"
    year: 2026
    url: "https://arxiv.org/abs/2603.23786"
  - arxiv_id: "2507.13409"
    doi: "10.3847/2041-8213/ae4b3a"
    title: "NSF-DOE Vera C. Rubin Observatory Observations of Interstellar Comet 3I/ATLAS (C/2025 N1)"
    journal: "The Astrophysical Journal Letters"
    year: 2026
    url: "https://arxiv.org/abs/2507.13409"
comparison:
  title: "ルービン天文台・LSST をもう一歩掘る入り口"
  caption: "本文で触れた内容を、自分で一次資料寄りに掘るための選択肢。無料の公式ツールと書籍を併記。"
  rows:
    - name: "Kindle+(旧 Kindle Unlimited)"
      highlight: "天文学・宇宙論の和書をまとめて読む"
      bullets:
        - "天文学・宇宙論の和書・翻訳本を探せる(収録作品は時期により変わる)"
        - "無料体験あり(条件は公式ページで確認)"
        - "Kindle 端末がなくても、無料の Kindle アプリで読める"
      priceLabel: "無料体験あり"
      href: "https://www.amazon.co.jp/kindle-dbs/hz/signup?tag=sciencepubm06-22"
      ctaLabel: "無料体験を見る"
      badge: "READ"
      prNote: "Amazon アソシエイト"
    - name: "天体望遠鏡入門(Amazon)"
      highlight: "LSST のような観測は無理でも、月や惑星なら自宅で"
      bullets:
        - "入門向けの小口径機から探せる"
        - "「同じ空をくり返し見る」感覚は、月の満ち欠けの観察からでも掴める"
        - "サーベイ観測の考え方は入門書で補う"
      priceLabel: "商品により異なる"
      href: "https://www.amazon.co.jp/s?k=%E5%A4%A9%E4%BD%93%E6%9C%9B%E9%81%A0%E9%8F%A1+%E5%85%A5%E9%96%80&tag=sciencepubm06-22"
      ctaLabel: "Amazon の入門望遠鏡一覧を見る"
      prNote: "Amazon アソシエイト"
    - name: "Rubin SkyViewer(公式・無料)"
      highlight: "First Look の画像を自分で拡大して見る"
      bullets:
        - "ルービン天文台の公式ビューアで、公開画像をガイド付きでも自由にでも見られる"
        - "First Look などで公開された画像を拡大できる"
        - "設計論文は arXiv:0805.2366 で無料公開"
      priceLabel: "無料"
      href: "https://skyviewer.app"
      ctaLabel: "SkyViewer を開く"
---

## 何が起きたのか(1段落で)

2025年6月23日、米国立科学財団(NSF)と米エネルギー省(DOE)科学局が共同で資金を出す**ヴェラ・C・ルービン天文台**(チリ、セロ・パチョン山頂)が、最初の画像を公開した(First Look)。公式発表によると、10時間あまりの試験観測で数百万の銀河と天の川銀河の星、数千個の小惑星をとらえた。未発見の小惑星は当初2104個と発表されたが、その後約600個が過去の観測と結びつけられ、**新発見は約1500個**に修正されている(2026年4月の公式発表)。それから約1年後の2026年6月30日、天文台は、南天を10年間くり返し撮り続ける**時空間レガシーサーベイ**(Legacy Survey of Space and Time、LSST)を正式に始めたと発表した。LSST の設計と科学目標は、Ivezić らの論文([arXiv:0805.2366](https://arxiv.org/abs/0805.2366) / ApJ 873, 111)にまとめられている。

## ルービン天文台はどんな望遠鏡か

- **場所と運用**: チリのセロ・パチョン山頂。NSF NOIRLab と、DOE の SLAC 国立加速器研究所が共同で運用する
- **望遠鏡**: 口径8.4 mの「シモニー・サーベイ望遠鏡」。設計論文によると、視野は9.6平方度、フィルターは ugrizy の6種類(波長320〜1050 nm)
- **カメラ**: 3200メガピクセルの LSST カメラ。公式発表では世界最大のデジタルカメラで、SLAC が設計・製作した。重さは約2800 kg、1回の撮影で満月約45個分の空を写す
- **撮影のペース**: 約40秒ごとに1枚、1晩に約1000枚(2026年6月の公式発表)
- **名前の由来**: 天文学者ヴェラ・ルービン。公式発表では、暗黒物質の存在を初めて説得力のある形で示した人物と紹介されている

ルービン天文台の強みは、大きな集光力、空を素早く移動できること、広い視野の3つを同時に持つ点にある。空の広い範囲を短い間隔で何度も撮り直して「変化」と「動き」をとらえ、同時に、撮り重ねた画像から深い画像も作れる。

## First Look で何が見えたのか

2025年6月の First Look では、試験観測の画像がいくつか公開された(数字は公式発表と公式ギャラリーの説明による)。

- **三裂星雲(M20)と干潟星雲(M8)**: 7.2時間で撮った678枚を重ねた、50億画素近い画像。距離はそれぞれ約5000光年と約4000光年。多くの画像を重ねるほど、ガスとちりの雲の細かい構造が見えてくる
- **おとめ座銀河団の南部**: 約5500万光年先。7夜で撮った1185枚を重ねた画像に、**約1000万個の銀河**が写っていた。公式発表では、これは LSST の10年間で撮る約200億個の銀河の約0.05%にあたる
- **小惑星**: 公式ギャラリーによると7夜の観測(公式発表では約10時間)で、当初は未発見の小惑星2104個を検出したと発表された。当初の発表では、うち7個が地球近傍小惑星(衝突の危険はない)。その後、国際天文学連合の小惑星センター(MPC)が約600個を過去の観測と結びつけたため、新発見は約1500個に修正された。公式発表によると、ほかの地上・宇宙の観測施設をすべて合わせても、新しく見つかる小惑星は年に約2万個だという

## 試運転のデータと、最初の成果

First Look の前後から、試運転のデータを使った研究がすでに出ている。

- **Data Preview 1**(DP1): 2025年6月30日に公開。試運転用カメラ LSSTComCam で、2024年末の48夜に撮った1792枚の画像をまとめたもの。7つの領域、計約15平方度に、約230万個の天体が含まれる。太陽系の天体は431個で、うち93個が新発見。容量は約3.5 TB([arXiv:2603.23786](https://arxiv.org/abs/2603.23786) / AJ 171, 360)
- **恒星間天体 3I/ATLAS**: 2025年7月1日に発見された、観測史上3例目の恒星間天体。ルービン天文台は試運転中に偶然その方向を撮っていて、発見の10日前の6月21日(太陽から4.5 au)までさかのぼって検出した。口径8 m級以上の望遠鏡による、この天体の最も早い観測になった([arXiv:2507.13409](https://arxiv.org/abs/2507.13409) / ApJL 1001, L35)
- **LSST 前の調整期間**: 観測計画のページによると、2025年10月〜2026年6月は、調整と試験観測の期間だった。2026年2月24日からは、空の変化を知らせる「アラート」を世界の研究者向けに実時間で配信している
- **1万1000個の新しい小惑星**: 2026年4月の公式発表によると、初期の最適化観測のうち1か月半分のデータ(約100万件の観測)から、1万1000個以上の新しい小惑星が見つかり、MPC が確認した。2026年6月の発表では、うち地球近傍天体が33個、太陽系外縁天体が380個とされている

LSST 責任者のジェリコ・イヴェジッチは、正式開始を、システムの最適化期間と、技術的な準備状況・データシステムの性能・科学的な検証についての運用審査を経て決めたと説明している。公式発表によると、判断の要素には画質、サーベイの実効速度、稼働率と信頼性、較正の精度が含まれた。

## LSST は10年で何を狙うのか

設計論文は、LSST の科学目標を4つに整理している。

1. **ダークエネルギーと暗黒物質の探査**
2. **太陽系の天体の目録づくり**
3. **変化する夜空(突発天体)の探査**
4. **天の川銀河の地図づくり**

設計論文の計画では、観測時間の約90%を、約1万8000平方度の範囲を10年間で約800回(6つのフィルターの合計)撮る「広く・深く・速い」サーベイに充てる。すべての画像を重ねると、r バンドで約27.5等の暗い天体まで写る。最終的には、約400億個の天体について約32兆回の観測を収めたデータベースになる見込みだ。2026年6月の公式発表も、空の各地点を10年間で約800回撮ると説明している。

**ダークエネルギー**(宇宙の加速膨張の原因と考えられている未知の成分)については、設計論文は1つの方法に頼らず、複数の方法を組み合わせることが最も確かな制約につながるとしている。挙げられているのは、遠くの銀河の形のわずかなゆがみ(弱い重力レンズ)、銀河の分布(バリオン音響振動を含む)、銀河団の数と分布、重力レンズで複数に分かれた像の時間差、Ia型超新星の明るさだ。弱い重力レンズについては、約20億個の銀河の形を測れる見込みとしている。

**太陽系**については、公式発表は、LSST の最初の2年間で数百万個の新しい小惑星を見つけると見込んでいる。地球や月にぶつかる可能性のある天体を見つける「惑星防衛」にも役立つとされる。

**変化する夜空**については、公式発表によると、1晩に約10 TBのデータを集め、最大700万件のアラートを出す。アラートは「ブローカー」と呼ばれる自動の仕分けシステムに流れ、研究者はそこから追観測すべき現象を選ぶ。

## データは誰が、いつ使えるのか

ルービン天文台のデータ方針によると、アラート、MPC に報告されるデータ、毎日更新される変化検出のデータベース(PPDB、2026年11月30日公開)の中身は「公開」扱いで、誰とでも共有できる。ただし、天文台が直接データを提供するのは、データ権を持つ研究者だけが使える Rubin Science Platform を通じてだけだ。データ権のない人は、アラートをブローカー経由で、移動天体のデータを MPC 経由で入手できる。一方、DP1 や2026年7月27日に公開された Early Data Preview 2(EDP2)のような画像とカタログのデータは、公開から2年間、データ権を持つ研究者に限られる。データ方針では、LSST の年次データ公開も全体に2年間の専有期間がある。

今後の予定は次のとおり(2026年11月30日時点の公式ページ)。

| 時期 | 内容 |
|------|------|
| 2026年12月15日(目標) | DP2 の完全版。2025年4月〜2026年1月に LSST カメラで撮った試運転データ |
| 2028年7〜11月(見込み) | 最初の年次データ公開 DR1。LSST の最初の1年分を、約1年かけて処理する |

つまり2026年12月の時点で、LSST 本番のデータを使った宇宙論の結果はまだ出ていない。

## どこまでが確度の高い話か(冷静な整理)

| 主張 | 確度 | 根拠 |
|------|------|------|
| LSST は2026年6月に正式に始まった | **確定** | 公式発表(2026年6月30日)。観測計画のページは開始日を6月29日としている |
| First Look の試験観測で、未発見の小惑星を約1500個見つけた | **強い**(修正あり) | 当初は2104個と発表。MPC が約600個を過去の観測と結びつけ、約1500個に修正(2026年4月の公式発表) |
| 試運転のデータから最初の論文が出ている | **確定** | DP1 の論文(AJ 2026)、3I/ATLAS の観測論文(ApJL 2026)。どちらも査読誌に掲載済み |
| 主サーベイ領域(約1万8000平方度)の各地点を10年間で約800回撮る | **計画** | 設計論文と公式発表。天候や運用によって変わりうる |
| 約200億個の銀河、数百万個の小惑星を見つける | **見込み** | 公式発表の見積もり。実績ではない |
| LSST でダークエネルギーの正体が分かる | **未確定** | 宇宙論の解析に使う最初の年次データ(DR1)は2028年の見込みで、結果はまだない |

## 自分で一歩掘る入り口

いちばん手軽なのは、公式の画像ビューア SkyViewer で、公開された画像を拡大してみること。公式ギャラリーによると、おとめ座銀河団の画像に写る無数の光の点は、手前の星を除けばほとんどが銀河だ。科学目標を詳しく知りたいなら、設計論文(arXiv:0805.2366)の第2章が、4つの科学目標と、そこから導かれた設計をまとめている。和書で天文学全体の流れを追いたいなら、Kindle+(旧 Kindle Unlimited)の読み放題の対象から探すのが早い。

## 参考文献

1. Ivezić Ž, Kahn SM, Tyson JA, et al. "LSST: From Science Drivers to Reference Design and Anticipated Data Products." *The Astrophysical Journal* 873, 111 (2019). [arXiv:0805.2366](https://arxiv.org/abs/0805.2366) / DOI: [10.3847/1538-4357/ab042c](https://doi.org/10.3847/1538-4357/ab042c)
2. Vera C. Rubin Observatory Team. "The Vera C. Rubin Observatory Data Preview 1." *The Astronomical Journal* 171, 360 (2026). [arXiv:2603.23786](https://arxiv.org/abs/2603.23786) / DOI: [10.3847/1538-3881/ae521f](https://doi.org/10.3847/1538-3881/ae521f)
3. Chandler CO, Bernardinelli PH, Jurić M, et al. "NSF-DOE Vera C. Rubin Observatory Observations of Interstellar Comet 3I/ATLAS (C/2025 N1)." *The Astrophysical Journal Letters* 1001, L35 (2026). [arXiv:2507.13409](https://arxiv.org/abs/2507.13409) / DOI: [10.3847/2041-8213/ae4b3a](https://doi.org/10.3847/2041-8213/ae4b3a)

公式発表・公式ページ

- NSF NOIRLab「Ever-changing Universe Revealed in First Imagery From NSF–DOE Vera C. Rubin Observatory」(noirlab2521, 2025年6月23日) [noirlab.edu](https://noirlab.edu/public/news/noirlab2521/)
- Rubin Observatory First Look ギャラリー「Cosmic Treasure Chest」「Trifid and Lagoon Nebulae」「A Swarm of New Asteroids」 [rubinobservatory.org](https://rubinobservatory.org/gallery/image-releases/rubin-first-look/cosmic-treasure-chest)
- NSF NOIRLab「Early Data from NSF–DOE Vera C. Rubin Observatory Reveals Over 11,000 New Asteroids」(noirlab2608, 2026年4月2日) [noirlab.edu](https://noirlab.edu/public/news/noirlab2608/)
- Rubin Observatory「Action! NSF–DOE Vera C. Rubin Observatory Begins Capturing the Greatest Cosmic Movie Ever Made」(2026年6月30日) [rubinobservatory.org](https://rubinobservatory.org/news/action-rubin-lsst-begins)
- Rubin Observatory「Recent data releases」(2026年11月30日更新) [rubinobservatory.org](https://rubinobservatory.org/for-scientists/data-products/recent-data-releases)
- Rubin Observatory「Early science」(2026年11月30日更新) [rubinobservatory.org](https://rubinobservatory.org/for-scientists/resources/early-science)
- Rubin Observatory「Data Policy」 [rubinobservatory.org](https://rubinobservatory.org/for-scientists/data-policy)
- Rubin Observatory「Survey Progress」 [survey-strategy.lsst.io](https://survey-strategy.lsst.io/progress/index.html)
