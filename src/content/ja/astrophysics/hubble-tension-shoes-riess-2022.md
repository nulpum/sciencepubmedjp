---
lang: ja
category: astrophysics
title: "ハッブルテンション — 宇宙膨張速度の2つの値が5σ で食い違う問題の現在地"
hook: "宇宙の膨張速度(ハッブル定数 H0)をローカル測定(SH0ES: 73.04 km/s/Mpc)と初期宇宙(Planck CMB: 67.4)で独立に測ると、5σで食い違う。2022年 Riess らが Hubble Space Telescope データで不確かさ1.04 km/s/Mpc まで絞った、「宇宙論最大の緊張」の一次論文を整理。"
description: "Riess et al. 2022 ApJL を元に、SH0ES チームのローカル距離梯子(ケフェイド + Ia 型超新星)による H0 測定と、Planck CMB 由来の H0 との食い違いの現状を読み解く。"
updated_at: "2026-12-01"
published_at: "2026-12-01"
topics: ["cosmology", "hubble-tension", "jwst"]
references:
  - arxiv_id: "2112.04510"
    doi: "10.3847/2041-8213/ac5c5b"
    title: "A Comprehensive Measurement of the Local Value of the Hubble Constant with 1 km s^-1 Mpc^-1 Uncertainty from the Hubble Space Telescope and the SH0ES Team"
    journal: "The Astrophysical Journal Letters"
    year: 2022
    url: "https://arxiv.org/abs/2112.04510"
comparison:
  title: "ハッブル テンション と 宇宙論 の 現在 を もう 一歩 掘る 入り口"
  caption: "本文 で 触れた 内容 を 、 自分 で 一次 資料 寄り に 掘る ため の 選択 肢。"
  rows:
    - name: "Kindle Unlimited (JP)"
      highlight: "ハッブル 定数 ・ 宇宙 膨張 の 和書 を 一気 に 読む"
      bullets:
        - "宇宙論・宇宙膨張の和書・翻訳本を探せる(収録作品は時期により変わる)"
        - "30 日 無料体験 (初回 の み)"
        - "退会 も web 1 分"
      priceLabel: "初回 30 日 無料 / 月 980 円"
      href: "https://www.amazon.co.jp/kindle-dbs/hz/signup?tag=sciencepubm06-22"
      ctaLabel: "無料体験 を 見る"
      badge: "READ"
      prNote: "Amazon アソシエイト"
    - name: "宇宙論 ドキュメンタリー (Prime Video)"
      highlight: "宇宙論・宇宙望遠鏡をテーマにした映像作品を探す"
      bullets:
        - "宇宙・天文のドキュメンタリーを探せる(配信作品は時期により変わる)"
        - "30 日 無料 体験 中 は 追加 課金 なし"
        - "英語 作品 は 日本語 字幕 対応 が 多い"
      priceLabel: "初回 30 日 無料 / 月 600 円"
      href: "https://www.amazon.co.jp/amazonprime?tag=sciencepubm06-22"
      ctaLabel: "Prime Video を 見る"
      prNote: "Amazon アソシエイト"
    - name: "SH0ES 2022 論文 ( arXiv )"
      highlight: "一次 論文 ( ApJL ) を 直接 読む"
      bullets:
        - "arXiv:2112.04510で全文プレプリントが無料公開(arXiv版で67ページ)"
        - "DOI 10.3847/2041-8213/ac5c5b で 出版 版 (ApJL)"
        - "付録 の 系統 誤差 評価 だけ でも 読む 価値 あり"
      priceLabel: "無料"
      href: "https://arxiv.org/abs/2112.04510"
      ctaLabel: "arXiv で 読む"
---

## 何が問題なのか(1段落で)

宇宙がどのくらいの速さで膨張しているかを表すのが**ハッブル定数 H0**。現在、これを2系統の**完全に独立した方法**で測ると、**統計的に無視できない差**が出る。(1)近くの銀河で距離梯子を使う **SH0ES チーム**は H0 = **73.04 ± 1.04** km/s/Mpc (Riess et al. 2022、 [arXiv:2112.04510](https://arxiv.org/abs/2112.04510) / ApJL, DOI: 10.3847/2041-8213/ac5c5b)。(2)宇宙マイクロ波背景放射(CMB)を用いた **Planck Collaboration 2018**は H0 = **67.4 ± 0.5** km/s/Mpc。両者は約**5σ** の食い違いを示し、これを**ハッブルテンション**と呼ぶ。単なる誤差で片付かない「宇宙論標準モデルに何か足りないのでは」という2020年代最大の未解決問題の1つ。

## 2つの H0 はどう測っているのか

### SH0ES (ローカル、73.04)

**距離梯子**(Cosmic Distance Ladder)を使う。近くの天体から遠くの天体へ、段階的に距離を繋いでいく手法:

1. **幾何学的な方法**(Gaia衛星による年周視差、NGC 4258の水メーザー、大マゼラン雲の食連星)で、**ケフェイド変光星**までの距離を直接測定
2. ケフェイドの周期ー光度関係を較正し、近くの銀河( ~40 Mpc)のケフェイドまでの距離を推定
3. その銀河で起きた **Ia 型超新星**を観測し、Ia 型を「標準光源」として較正
4. 遠く( ~500 Mpc)の多数の Ia 型超新星の赤方偏移と見かけの明るさから H0 を計算

Riessら2022年の論文は、HSTの1000軌道を超える観測で**42個のIa型超新星**(ホスト銀河37個)のケフェイドを同じ装置・同じフィルターで測り、系統誤差を含めた不確かさを1.04 km/s/Mpcまで絞った。

### Planck (初期宇宙、67.4)

**宇宙マイクロ波背景放射**(CMB)の揺らぎを全天で測り、**ΛCDM**(標準宇宙論モデル)の6パラメータをフィット。H0 はそのモデルから導出される。「宇宙が38万年の頃のスナップショット + ΛCDM を信じて外挿」という発想。

重要なのは、これら**2系統はほぼ独立**で、一方が他方に較正を依存していない点。Ia 型超新星の絶対光度を Planck に合わせているわけではないし、CMB フィットが SH0ES の H0 を入力に使うわけでもない。

## 5σ という数字の意味

天文・物理の慣習では「5σ 検出」は発見の閾値とされる。2つの独立測定の食い違いが5σ というのは、**本当は差がないと仮定したとき、これ以上の差が偶然生じる確率が約350万分の1**(片側検定の慣習)であることを意味する。「片方が間違っている(系統誤差を見落としている)」か、「ΛCDM 自体に何か足りない」の二択に近い状況。

## 考えられる説明の3系統

1. **系統誤差(SH0ES 側)** — ケフェイド周囲の塵の補正、ケフェイド変光星と周辺の星のブレンド、Ia 型超新星の光度の系統ズレ等。 → HST → **JWST** に移行し、FreedmanらCCHP(arXiv:2408.06153)は、JWSTを使ってTRGB・JAGBで独立に較正し、最も精度の高いTRGBの値としてH0=70.39±1.22(統計)±1.33(系統)±0.70(超新星)を報告した。Planckとの差は小さい。これに対しRiessら(arXiv:2408.11770)は、この差はJWSTで観測した超新星サンプルの選び方で説明できると反論している
2. **系統誤差(Planck 側)** — CMB 解析の系統。複数独立実験(ACT、SPT)と概ね整合しているので、こちらに片寄せはしづらい
3. **新物理** — ΛCDM にない成分を入れると、両測定を同時に説明しやすくなる。候補:
   - **初期ダークエネルギー(Early Dark Energy, EDE)** — 再結合直前に短時間だけ働く追加エネルギー成分。サウンドホライズンを縮めることで CMB 側の H0 を上げる
   - **相互作用するダークエネルギー・ダーク物質** — 低 z 側の膨張を速める
   - **ニュートリノセクターの改変** — 有効ニュートリノ種数の変更等

いずれの新物理も、CMB の他観測(サウンドホライズンの絶対サイズ、構造形成、ステージ IV サーベイの BAO)との整合性が強い制約になる。

## どこまでが確度の高い話か

| 主張 | 確度 | 根拠 |
|------|------|------|
| SH0ES 測定値73.04 ± 1.04の統計的有意度 | **非常に強い** | HST ケフェイドの内部整合性 |
| Planck 測定値67.4 ± 0.5の統計的有意度 | **非常に強い** | 独立実験(ACT、SPT)と整合 |
| 2系統の食い違いが統計的偶然ではない | **強い** | 5σ 超、複数独立解析で再現 |
| 原因が ΛCDM の外にある(新物理) | **中** | 候補は複数、決定打なし |
| 原因がSH0ESの系統誤差である | **弱〜中** | SH0ESはJWSTでHSTのケフェイド測光に偏りがないと確認(arXiv:2401.04773、2509.01667)。一方CCHPはJWSTのTRGB・JAGBでH0≒70を得ており(arXiv:2408.06153)、両グループの結論は一致していない |

2026年時点では、**多くの研究者がハッブルテンションは実在すると考えている**(距離梯子の複数手法を統合した2026年のH0DN報告はH0=73.50±0.81で、Planck+SPT+ACTのΛCDMと7.1σの差)。ただしFreedmanらCCHPは、JWSTによる独立な較正でH0≒70を得て『新物理は不要』と主張しており、完全な合意ではない。原因も未確定。JWST による距離梯子の再較正(Freedman 2024, Riess 2024)、**DESI** による BAO、Simons ObservatoryやSPT-3GによるCMBの次世代観測が、2026〜2030年の決着候補。

## 自分で一歩掘る入り口

Riess 2022論文はarXiv版で67ページあり、系統誤差の評価が詳しい。Abstract と本文の表を眺めるだけでも「距離梯子」の実際が掴める。Planck 2018 (arXiv:1807.06209)と並べて読むと2系統の独立性がよくわかる。

## 参考文献

1. Riess AG, Yuan W, Macri LM, et al. "A Comprehensive Measurement of the Local Value of the Hubble Constant with 1 km s^-1 Mpc^-1 Uncertainty from the Hubble Space Telescope and the SH0ES Team." *ApJL* 934, L7 (2022). [arXiv:2112.04510](https://arxiv.org/abs/2112.04510) / DOI: [10.3847/2041-8213/ac5c5b](https://doi.org/10.3847/2041-8213/ac5c5b)
2. Planck Collaboration. "Planck 2018 results. VI. Cosmological parameters." *A&A* 641, A6 (2020). [arXiv:1807.06209](https://arxiv.org/abs/1807.06209) / DOI: 10.1051/0004-6361/201833910
