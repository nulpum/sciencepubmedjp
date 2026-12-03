---
lang: ja
category: astrophysics
title: "M87 中心の超大質量ブラックホールを直接撮影 — Event Horizon Telescope 2019初画像の内実"
hook: "2019年4月10日、Event Horizon Telescope が5500万光年先の M87 銀河中心にある超大質量ブラックホールの「影」を初撮影。地球サイズの仮想望遠鏡で撮った画像が、一般相対性理論の強重力場予測をそのまま示した、その一次論文群を整理。"
description: "EHT Collaboration 2019 (ApJL 第 I-VI 巻)を元に、M87* の影像、超大質量ブラックホール質量推定、VLBI 技術、一般相対性理論検証の現在位置を読み解く。"
updated_at: "2026-12-01"
published_at: "2026-12-01"
topics: ["black-hole", "general-relativity", "vlbi", "m87"]
references:
  - arxiv_id: "1906.11238"
    doi: "10.3847/2041-8213/ab0ec7"
    title: "First M87 Event Horizon Telescope Results. I. The Shadow of the Supermassive Black Hole"
    journal: "The Astrophysical Journal Letters"
    year: 2019
    url: "https://arxiv.org/abs/1906.11238"
  - arxiv_id: "1906.11243"
    doi: "10.3847/2041-8213/ab1141"
    title: "First M87 EHT Results. VI. The Shadow and Mass of the Central Black Hole"
    journal: "The Astrophysical Journal Letters"
    year: 2019
    url: "https://arxiv.org/abs/1906.11243"
comparison:
  title: "一般 相対性 理論 と ブラック ホール を もう 一歩 掘る 入り口"
  caption: "本文 で 触れた 内容 を 、 自分 で 一次 資料 寄り に 掘る ため の 選択 肢。"
  rows:
    - name: "Kindle Unlimited (JP)"
      highlight: "一般 相対性 理論 ・ ブラック ホール の 和書 が まとめて 読める"
      bullets:
        - "一般相対性理論・ブラックホールの和書・翻訳本を探せる(収録作品は時期により変わる)"
        - "30 日 無料体験 (初回 の み)"
        - "退会 も web 1 分"
      priceLabel: "初回 30 日 無料 / 月 980 円"
      href: "https://www.amazon.co.jp/kindle-dbs/hz/signup?tag=sciencepubm06-22"
      ctaLabel: "無料体験 を 見る"
      badge: "READ"
      prNote: "Amazon アソシエイト"
    - name: "ブラック ホール ドキュメンタリー (Prime Video)"
      highlight: "宇宙・天文をテーマにした映像作品を探す"
      bullets:
        - "宇宙・天文のドキュメンタリーを探せる(配信作品は時期により変わる)"
        - "ブラックホール・相対性理論の関連作品も探せる"
        - "30 日 無料 体験 中 は 追加 課金 なし"
      priceLabel: "初回 30 日 無料 / 月 600 円"
      href: "https://www.amazon.co.jp/amazonprime?tag=sciencepubm06-22"
      ctaLabel: "Prime Video を 見る"
      prNote: "Amazon アソシエイト"
    - name: "EHT 2019 論文 群 ( arXiv )"
      highlight: "一次 論文 ( 全 6 本 ) を 直接 読む"
      bullets:
        - "arXiv:1906.11238-11243 で 全 6 本 の プレプリント を 公開"
        - "DOI 10.3847/2041-8213/ab0ec7 ほか で 出版 版 (ApJL) に 到達"
        - "英語 だが 、 図 を 追う だけ で 相当 わかる"
      priceLabel: "無料"
      href: "https://arxiv.org/abs/1906.11238"
      ctaLabel: "arXiv で 第 I 巻 を 読む"
---

## 何が起きたのか(1段落で)

2019年4月10日、Event Horizon Telescope (EHT) Collaboration は、5500万光年先の銀河 M87 の中心にある超大質量ブラックホール **M87\*** の「影(シャドウ)」を直接撮影したと、全6本の論文群として発表した([arXiv:1906.11238 ほか](https://arxiv.org/abs/1906.11238) / ApJL)。これは人類がブラックホール本体と周辺の降着流を**画像として直接捉えた初の例**であり、一般相対性理論の強重力場予測(事象の地平面の周りにできる光のリング)が予測通りの大きさと形で現れたことを示した。

## M87\* (エム87スター)はどういう天体か

- **位置**: おとめ座の巨大楕円銀河 M87 (NGC 4486)の中心
- **距離**: 地球から約5500万光年
- **質量**: 太陽の約**65億倍**(EHTの画像とシミュレーションの比較から求めた値。恒星の運動から求めた従来の推定値(約62億倍)とは整合するが、ガス円盤の運動から求めた推定値(約35億倍)とは合わない)
- **光のリングの直径**: 約42マイクロ秒角(影はその内側の暗い部分。月面に置いたゴルフボールを地球から見分けるほどの分解能が必要)

M87 は以前から、中心から吹き出す相対論的ジェットで有名で、その根元に超大質量ブラックホールがあることは20世紀後半にはほぼ確定していた。EHT はその「本体」を直接画像として捉えた。

## どう撮ったのか(VLBI 入門)

地球サイズの分解能を実1枚鏡で得るのは不可能。EHT は**超長基線干渉計**(VLBI)という技法を使う。世界中(ハワイ、チリ・ALMA、メキシコ、スペイン、アメリカ、南極ほか)の電波望遠鏡8局(2017年観測時)を同期し、原子時計でタイムスタンプを揃え、各局の受信信号を相関処理することで、**地球サイズの仮想望遠鏡**を作る。

- **観測波長**: 1.3 mm (周波数230 GHz)。短波長ほど角分解能が高いが、大気吸収と装置要求が厳しくなる
- **データ量**: 2017年4月の観測で計**約4〜5PB**。ハードディスクに記録し、米MITヘイスタック観測所と独マックス・プランク電波天文学研究所(ボン)の2か所の相関処理施設へ輸送した
- **画像合成**: 4つのチームが互いの結果を見ないまま、CLEANと正則化最尤法(RML)という2系統の手法で独立に画像を作り、**互いに突き合わせて検証**した

## 何が「一般相対性理論の検証」になったのか

強重力場では、ブラックホールの周囲で光が曲げられ、事象の地平面の約2.6倍の直径を持つ「**光子球**(photon sphere)」の**影**が、周囲の降着円盤・降着流を背景に**円形の暗部**として見えると、一般相対性理論( + 妥当な降着モデル)から予言されていた。

EHT 2019の画像は、以下の点でこの予言と整合した:

1. **光のリングの直径**(約42μas)は、M87\* の質量(独立推定)と一般相対性理論の予測から計算される値と誤差内で一致
2. **影の形**は円形(歪み ≤ 10%)、一般相対性理論の予測内
3. **明るいリング**の強度が一方向に偏っていることは、相対論的なドップラー増光(降着流の一方が観測者に向かって動く)と整合

これらは、太陽質量の65億倍という**地球周辺では実験不可能な強重力場**で、一般相対性理論が破綻せずに働いていることを示した。

## どこまでが確度の高い話か

| 主張 | 確度 | 根拠 |
|------|------|------|
| M87\* 中心にコンパクトな天体がある | **非常に強い** | 画像で直接影が見える |
| その天体が超大質量ブラックホールである | **強い** | 影のサイズと質量推定が GR 予測と整合 |
| 一般相対性理論が M87\* 周辺で有効である | **強い** | 影の大きさ・形・偏向が GR と整合 |
| 「画像の明るいリング」の詳細構造 | **中** | 画像再構成手法による依存性が残る |
| M87\* のスピン、磁場構造の詳細 | **弱〜中** | 2021年の偏光画像で一歩前進、なお継続中 |

2022年には同じEHTが、2017年の観測データから天の川銀河中心の**いて座A\*** の画像も発表し(arXiv:2311.08680 ほか)、2例目の直接撮影として独立検証が進んでいる。

## 自分で一歩掘る入り口

EHT 2019の全6本の論文は arXiv で無料で全文公開。英語だが、第 I 巻(Overview)と第 VI 巻(ブラックホール質量)の2本を眺めるだけでも、どうやって画像から質量を推定するのかの筋が掴める。一般相対性理論の和書なら Kindle Unlimited の物理棚、映像で流れを追いたいなら Prime Video の関連ドキュメンタリーが近い。

## 参考文献

1. Event Horizon Telescope Collaboration. "First M87 Event Horizon Telescope Results. I. The Shadow of the Supermassive Black Hole." *ApJL* 875, L1 (2019). [arXiv:1906.11238](https://arxiv.org/abs/1906.11238) / DOI: [10.3847/2041-8213/ab0ec7](https://doi.org/10.3847/2041-8213/ab0ec7)
2. Event Horizon Telescope Collaboration. "First M87 EHT Results. VI. The Shadow and Mass of the Central Black Hole." *ApJL* 875, L6 (2019). [arXiv:1906.11243](https://arxiv.org/abs/1906.11243) / DOI: [10.3847/2041-8213/ab1141](https://doi.org/10.3847/2041-8213/ab1141)
