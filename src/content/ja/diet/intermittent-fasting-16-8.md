---
lang: ja
category: diet
title: 16:8 時間制限食(TRE)は本当に痩せるのか ― Patterson 2017と近年の RCT で読む
hook: 「16時間断食で痩せる」の流行と実データのギャップを、Patterson & Sears 2017(Annual Review of Nutrition)と2020年以降の RCT で整理。同じカロリー制限の下で TRE を足しても、体重差が出なかった12か月の RCT がある。
description: 16:8 時間制限食(time-restricted eating)の体重減少効果を、Patterson & Sears 2017(Annu Rev Nutr)のレビューと2020年以降の RCT・メタ解析で整理。概日リズム、代謝スイッチ、オートファジーの仮説を分けて読む。
updated_at: '2026-12-04'
published_at: '2026-11-30'
reviewed_by: PubMed Trivia 編集部
topics:
  - intermittent-fasting
  - metabolism
  - weight-loss
  - circadian
references:
  - pmid: '28715993'
    title: 'Metabolic Effects of Intermittent Fasting'
    year: 2017
  - pmid: '32986097'
    title: 'Effects of Time-Restricted Eating on Weight Loss and Other Metabolic Parameters in Women and Men With Overweight and Obesity: The TREAT Randomized Clinical Trial'
    year: 2020
  - pmid: '35443107'
    title: 'Calorie Restriction with or without Time-Restricted Eating in Weight Loss'
    year: 2022
  - pmid: '37364268'
    title: 'Time-Restricted Eating Without Calorie Counting for Weight Loss in a Racially Diverse Population : A Randomized Controlled Trial'
    year: 2023
  - pmid: '35939311'
    title: 'Effectiveness of Early Time-Restricted Eating for Weight Loss, Fat Loss, and Cardiometabolic Health in Adults With Obesity: A Randomized Clinical Trial'
    year: 2022
  - pmid: '40533200'
    title: 'Intermittent fasting strategies and their effects on body weight and other cardiometabolic risk factors: systematic review and network meta-analysis of randomised clinical trials'
    year: 2025
  - pmid: '39059384'
    title: 'International consensus on fasting terminology'
    year: 2024
  - pmid: '29086496'
    title: 'Flipping the Metabolic Switch: Understanding and Applying the Health Benefits of Fasting'
    year: 2018
  - pmid: '29754952'
    title: 'Early Time-Restricted Feeding Improves Insulin Sensitivity, Blood Pressure, and Oxidative Stress Even without Weight Loss in Men with Prediabetes'
    year: 2018
  - pmid: '27737674'
    title: 'Effects of eight weeks of time-restricted feeding (16/8) on basal metabolism, maximal strength, body composition, inflammation, and cardiovascular risk factors in resistance-trained males'
    year: 2016
comparison:
  title: 断食・代謝系の関連書籍と体組成計
  caption: 本記事はアフィリエイトリンクを含みます。書籍・器具の選択は目的と予算で。
  rows:
    - name: Kindle Unlimited (JP)
      highlight: 「科学的な食事」系の書籍を月額固定で読み放題。
      bullets:
        - 月額980円
        - 30日無料体験あり
        - 食事・代謝・腸内細菌の本も対象(対象タイトルは時期により変わる)
      priceLabel: 月額980円
      href: 'https://www.amazon.co.jp/kindle-dbs/hz/signup?tag=sciencepubm06-22'
      ctaLabel: 30日無料体験を試す
      badge: 情報コスト最小
    - name: Amazon プロテイン比較
      highlight: 時間窓の中でタンパク質を確保する手段。
      bullets:
        - ホエイ・ソイ・植物性の価格帯比較
        - 1食あたりのタンパク質量は製品の表示を確認
        - レビュー件数の多い定番から選ぶ
      href: 'https://www.amazon.co.jp/s?k=%E3%83%97%E3%83%AD%E3%83%86%E3%82%A4%E3%83%B3&tag=sciencepubm06-22'
      ctaLabel: ランキングを見る
    - name: タニタ体組成計
      highlight: 体重の推移を追うなら、毎日同じ条件で測れる定番。
      bullets:
        - 筋肉量・体脂肪率などの推定値を月単位の推移で
        - 毎日測って週・月の平均で見ると、日々のブレに振り回されにくい
      href: 'https://www.amazon.co.jp/s?k=%E3%82%BF%E3%83%8B%E3%82%BF+%E4%BD%93%E7%B5%84%E6%88%90%E8%A8%88&tag=sciencepubm06-22'
      ctaLabel: Amazon で見る
---

「16時間断食で痩せる」「オートファジーが活性化する」「細胞が若返る」― SNS で定番のキャッチ。でも、16:8 の時間制限食(time-restricted eating, TRE)だけを12週続けても、1日3食の対照群と体重差が出なかった RCT がある(TREAT 試験、Lowe 2020)。

この記事では、PubMed の定番レビュー **Patterson & Sears 2017 Annual Review of Nutrition**(PMID [28715993](https://pubmed.ncbi.nlm.nih.gov/28715993/))を出発点に、16:8 を中心とした間欠的断食(IF)の効果と「誰に向く / 向かないか」を整理する。なお、このレビューが扱ったヒトの時間制限摂食の試験は4件だけで、16:8 そのものを検証した試験は含まれていない。過体重・肥満の人で減量効果を検証した16:8 の RCT は、主に2020年以降に報告されたもの(後述)。結論を先に書くと:

- **同じカロリー制限の下で比べると、TRE の上乗せ効果ははっきりしない**。12か月の RCT(Liu 2022, NEJM)では、カロリー制限に TRE(8〜16時)を加えた群とカロリー制限だけの群で、体重減少に有意差はなかった(−8.0kg 対 −6.3kg)。ただし、朝型の TRE(7〜15時)で上乗せ効果を報告した試験もある(Jamshed 2022)。
- **カロリーを気にしないで痩せる、という宣伝は盛りすぎ**。体重が減った TRE 試験では、カロリー計算をしなくても摂取量そのものが減っていた(例:Lin 2023で1日約425kcal 減)。
- **食行動を時間窓で管理するシンプルなルールとしては使える**。カロリー計算が続かない人には、守りやすい枠組みになりうる。

## そもそも間欠的断食(IF)とは

Patterson & Sears のレビューは、ヒトの介入研究を主に次の3タイプに分けて検討している(このほか、宗教的な断食を別枠で扱っている)。

1. **完全隔日断食**(alternate-day fasting)：エネルギーを含む飲食を一切しない断食日と、自由に食べる日を交互に繰り返す。
2. **修正断食**(modified fasting regimens)：断食日に必要エネルギーの20〜25%までの摂取を認める方式。週2日だけ強く制限し、残り5日は自由に食べる5:2ダイエットはここに入る。
3. **時間制限摂食**(time-restricted feeding)：決まった時間帯の中では自由に食べ、毎日の絶食時間を長くとる方式。

このレビューは時間窓の長さを決めていない。2024年に発表された用語の国際コンセンサス(Koppold 2024, Cell Metab)では、時間制限食(TRE)を、1日の絶食時間が14時間以上になるよう食事の時間帯を限定し、時間内の摂取量には明示的な上限を設けない方式と定義している。8時間の窓で16時間絶食する「16:8」はこの範囲に入る。

TRE が一番日常に入れやすい。Patterson & Sears も、完全隔日断食は断食日の強い空腹感のため実用的でない可能性を指摘している。

## 「16:8 で痩せる」のメカニズム候補

Patterson & Sears が挙げたメカニズムの柱は、(a)概日リズム、(b)腸内細菌叢、(c)摂取エネルギーや睡眠などの生活行動、の3つ。以下では、これに後続の研究でよく語られる代謝スイッチとオートファジーを加えて整理する(代謝スイッチとオートファジーは Patterson & Sears のレビューでは扱われていない)。

**1. 単純に摂取 kcal が減る(最有力)**
食事の時間窓が狭くなる → 1日の総 kcal が自然に減る。カロリー計算を指示しない TRE の試験でも、摂取エネルギーが1日あたり約425kcal 減っていた報告がある(Lin 2023)。体重への効果の多くはこれで説明できると考えられている。

**2. 代謝スイッチ(グルコース → ケトン)**
一般に、食事をやめて12時間を超えるあたりから肝グリコーゲンが減り、脂肪酸の動員とケトン体の利用が増える(代謝スイッチ、Anton 2018のレビュー)。健康上の利点が提唱されているが、ヒトでの独立した効果はまだ十分に検証されていない。

**3. サーカディアンリズムの整列**
深夜の食事を避けて食事を日中に寄せる → 肝臓などの末梢時計と食事のタイミングがそろう → インスリン感受性などが改善する、という仮説。Patterson & Sears も、食事のタイミングが体内時計を調整するという証拠の多くは動物研究だとしている。ヒトでは、前糖尿病の男性8人が完了したクロスオーバー試験で、体重が変わらなくても早い時間帯の時間制限食(6時間、夕食は15時前)でインスリン感受性が改善した(Sutton 2018)。ただし規模は小さい。

**4. オートファジーの活性化**
絶食がオートファジー(細胞内の分解・再利用)を強く誘導することは、主に動物研究で示されてきた。16時間の断食でヒトの細胞内の分解・再利用がどれだけ進むかを定量したデータは乏しい。なお、2016年の大隅良典氏のノーベル生理学・医学賞は、酵母を用いたオートファジーの仕組みの解明に対するもので、断食の健康効果に対する受賞ではない。

## RCT の実データ ― 2020年以降

2020年以降、参加者100人前後の RCT がいくつか報告され、2025年には99件の RCT をまとめたメタ解析も出た。代表的な結果は次のとおり。

- **16:8 単独の12週 RCT**：TREAT 試験(Lowe 2020, JAMA Intern Med)では、過体重・肥満の成人116人を、12〜20時に食べる TRE 群と1日3食の対照群に分けた。体重変化は TRE 群−0.94kg、対照群−0.68kg で、群間差(−0.26kg)は有意ではなかった。
- **99件の RCT の統合**：ネットワーク・メタ解析(Semnani-Azad 2025, BMJ)では、自由に食べる食事と比べた TRE の体重減少は平均−1.72kg(95%信頼区間−2.21〜−1.22kg)。「10kg 落ちる」レベルではない。
- **カロリー制限との比較**：12か月の RCT では、カロリー制限＋TRE(8〜16時)とカロリー制限のみ(Liu 2022, NEJM)、カロリー計算なしの TRE と1日25%のカロリー制限(Lin 2023, Ann Intern Med)のどちらでも、体重減少に有意差はなかった。一方で、朝型 TRE(7〜15時)＋カロリー制限は、12時間以上の窓＋カロリー制限より体重が2.3kg 多く減ったという14週の RCT もある(Jamshed 2022)。
- **除脂肪量(筋肉など)**：TREAT では、対照群に比べて TRE 群の四肢除脂肪量指数が低下した(−0.16kg/m²)。結果が一致しているわけではないが、筋肉量を落としたくない人は注意したい。

重要なのは、**TRE が「悪い」のではない**ということ。TRE の定義では時間窓の中の摂取量に上限を設けない(Koppold 2024)が、体重が減るのは結果として摂取量が減った場合だと考えた方がよい。

## 向く人 / 向かない人

### 向く
- 夜食・間食が多くて「ダラダラ食べ」が止まらないタイプ
- カロリー計算が続かないタイプ(時間窓の方が守りやすい)
- 朝の食欲が低いタイプ(ただし、窓を夜に寄せすぎない方がよいという考え方もある。後述)

### 向かない / 要注意
TRE の RCT の多くは、過体重・肥満で大きな持病のない成人を対象にしている(例:Lin 2023は糖尿病の人や妊娠中・妊娠を希望する人を除外)。以下の人では、利益と安全性が十分に検証されていない。
- 低体重(やせ)の人、摂食障害の既往がある人
- 高齢者(TREAT の対象は64歳以下で、高齢者のデータは乏しい。その TREAT でも TRE 群で四肢除脂肪量の低下がみられたので、筋肉量が落ちやすい年代では特に注意)
- 妊娠中・授乳中の人
- 糖尿病の人：インスリンやスルホニル尿素薬など低血糖を起こしやすい薬を使っている場合は特に注意。薬の調整を含めて主治医の管理下で行う
- 窓の中で食事の質を気にしないタイプ(体重が減っても体組成がよくなるとは限らない)

## 実務的な導入のしかた(もし試すなら)

ここからは編集部の提案を含む。

1. **いきなり 16:8 にせず、まず12時間の絶食から**。夜8時〜朝8時のように12時間あけることから始め、慣れたら窓を短くする。
2. **窓の中でタンパク質を確保する**。目安は[タンパク質摂取量の記事](/ja/diet/protein-intake-1-6g-morton/)を参照。重い腎臓病がある人は制限が必要な場合があるので、医師に相談する。
3. **水・無糖コーヒー・お茶は絶食中も OK**。砂糖やミルク入りの飲み物はカロリーがあるので、食事の時間窓の中で。
4. **できれば時間窓を日中寄りに**。Patterson & Sears は、インスリン感受性が日中から夜にかけて下がることなどから、夜の食事を減らすパターンの利点を論じている。ただし、ヒトでの検証はまだ限られる。
5. **筋トレの併用を検討する**。筋トレ経験のある男性34人を16:8群と通常食群に分け、筋トレを続けながら8週間比べた RCT では、16:8群で体脂肪が減り、除脂肪量と筋力は維持された(Moro 2016)。対象が限られるため、一般の人で同じ効果が出るかは分かっていない。

## まとめ

- TRE/16:8 は「時間窓で食行動を管理する」枠組として使えるが、同じカロリー制限の下で比べた RCT では上乗せ効果ははっきりしない。
- 自由に食べる食事と比べた TRE の体重減少は平均約1.7kg(99件の RCT のメタ解析)。「カロリー無制限で痩せる」「オートファジーで若返る」の大文字宣伝は盛りすぎ。
- **低体重の人、高齢者、妊娠中・授乳中の人、糖尿病の薬を使っている人は要注意**。医師相談が必要なケースあり。
- 試すなら12時間の絶食から、窓内のタンパク質を確保し、できれば窓を日中寄りに。
- 原典：Patterson & Sears "Metabolic Effects of Intermittent Fasting" Annu Rev Nutr 2017;37:371-393(PMID [28715993](https://pubmed.ncbi.nlm.nih.gov/28715993/))。

下の比較表は、「時間窓の中で何を食べるか」の装備(タンパク質・体組成計・書籍)を整理したもの。
