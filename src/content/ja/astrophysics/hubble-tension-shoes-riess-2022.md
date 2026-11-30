---
lang: ja
category: astrophysics
title: "ハッブル テンション — 宇宙 膨張 速度 の 2 つ の 値 が 5σ で 食い 違う 問題 の 現在 地"
hook: "宇宙 の 膨張 速度 (ハッブル 定数 H0) を ローカル 測定 (SH0ES: 73.04 km/s/Mpc) と 初期 宇宙 (Planck CMB: 67.4) で 独立 に 測る と 、 5σ 超 で 食い 違う 。 2022 年 Riess らが Hubble Space Telescope データ で 不確かさ 1.04 km/s/Mpc まで 絞っ た、 「宇宙論 最大 の 緊張」 の 一次 論文 を 整理。"
description: "Riess et al. 2022 ApJL を 元 に 、 SH0ES チーム の ローカル 距離 梯子 (ケフェイド + Ia 型 超新星) に よる H0 測定 と 、 Planck CMB 由来 の H0 と の 食い違い の 現状 を 読み 解く。"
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
        - "『 宇宙 は なぜ 加速 する の か 』 系 の 翻訳 本 を 収録"
        - "30 日 無料体験 (初回 の み)"
        - "退会 も web 1 分"
      priceLabel: "初回 30 日 無料 / 月 980 円"
      href: "https://www.amazon.co.jp/kindle-dbs/hz/signup?tag=sciencepubm06-22"
      ctaLabel: "無料体験 を 見る"
      badge: "READ"
      prNote: "Amazon アソシエイト"
    - name: "宇宙論 ドキュメンタリー (Prime Video)"
      highlight: "Hubble / Planck / JWST の 観測 を 映像 で"
      bullets:
        - "NASA / ESA の 公式 ドキュメンタリー を 複数 配信"
        - "30 日 無料 体験 中 は 追加 課金 なし"
        - "英語 作品 は 日本語 字幕 対応 が 多い"
      priceLabel: "初回 30 日 無料 / 月 600 円"
      href: "https://www.amazon.co.jp/amazonprime?tag=sciencepubm06-22"
      ctaLabel: "Prime Video を 見る"
      prNote: "Amazon アソシエイト"
    - name: "SH0ES 2022 論文 ( arXiv )"
      highlight: "一次 論文 ( ApJL ) を 直接 読む"
      bullets:
        - "arXiv:2112.04510 で 全文 プレプリント が 無料 公開 (本文 100 ページ 超)"
        - "DOI 10.3847/2041-8213/ac5c5b で 出版 版 (ApJL)"
        - "付録 の 系統 誤差 評価 だけ でも 読む 価値 あり"
      priceLabel: "無料"
      href: "https://arxiv.org/abs/2112.04510"
      ctaLabel: "arXiv で 読む"
---

## 何 が 問題 な の か ( 1 段落 で)

宇宙 が どの くらい の 速さ で 膨張 し て いる か を 表 す の が **ハッブル 定数 H0** 。 現在 、 これ を 2 系統 の **完全 に 独立 し た 方法** で 測る と 、 **統計 的 に 無視 でき ない 差** が 出 る 。 (1) 近く の 銀河 で 距離 梯子 を 使う **SH0ES チーム** は H0 = **73.04 ± 1.04** km/s/Mpc ( Riess et al. 2022 、 [arXiv:2112.04510](https://arxiv.org/abs/2112.04510) / ApJL, DOI: 10.3847/2041-8213/ac5c5b )。 (2) 宇宙 マイクロ 波 背景 放射 (CMB) を 用い た **Planck Collaboration 2018** は H0 = **67.4 ± 0.5** km/s/Mpc 。 両者 は 約 **5σ** の 食い 違い を 示 し 、 これ を **ハッブル テンション** と 呼 ぶ 。 単なる 誤差 で 片付 かない 「 宇宙 論 標準 モデル に 何 か 足り ない の で は 」 と いう 2020 年代 最大 の 未解決 問題 の 1 つ。

## 2 つ の H0 は ど う 測って い る の か

### SH0ES ( ローカル 、 73.04 )

**距離 梯子 ( Cosmic Distance Ladder )** を 使う 。 近く の 天体 から 遠く の 天体 へ 、 段階 的 に 距離 を 繋い で いく 手法:

1. **地上 の 幾何 学** ( 年 周 視差 ) で 銀河 系 内 の **ケフェイド 変光 星** まで の 距離 を 直接 測定
2. ケフェイド の 周期 ー 光度 関係 を 較正 し 、 近く の 銀河 ( ~40 Mpc ) の ケフェイド まで の 距離 を 推定
3. その 銀河 で 起きた **Ia 型 超 新星** を 観測 し 、 Ia 型 を 「標準 光源」 と して 較正
4. 遠く ( ~500 Mpc ) の 多数 の Ia 型 超新星 の 赤方偏移 と 見かけ の 明るさ から H0 を 計算

Riess ら 2022 論文 は HST で **42 本 の Ia 型 ホスト 銀河 、 計 ~1000 本 の ケフェイド** を 均 一 に 較正 し 、 系統 誤差 を 1.04 km/s/Mpc まで 絞 っ た。

### Planck ( 初期 宇宙 、 67.4 )

**宇宙 マイクロ 波 背景 放射 ( CMB )** の 揺らぎ を 全 天 で 測り 、 **ΛCDM ( 標準 宇宙 論 モデル )** の 6 パラメータ を フィット 。 H0 は その モデル から 導出 される 。 「 宇宙 が 38 万 年 の 頃 の スナップショット + ΛCDM を 信じて 外挿 」 と いう 発想。

重要 な のは 、 これ ら **2 系統 は ほぼ 独立** で 、 一方 が 他方 に 較正 を 依存 し て いない 点 。 Ia 型 超新星 の 絶対 光度 を Planck に 合わせ て いる わけ では ない し 、 CMB フィット が SH0ES の H0 を 入力 に 使 う わけ でも ない。

## 5σ と いう 数字 の 意味

天 文 ・ 物理 の 慣習 で は 「 5σ 検出 」 は 発見 の 閾値 と さ れ る 。 2 つ の 独立 測定 の 食い 違 い が 5σ と いう の は 、 **統計 的 な 偶然 で 起きる 確率 が 350 万 分 の 1 以下** に なる こと を 意味 する 。 「 片方 が 間違 っ て いる ( 系統 誤差 を 見落と して いる )」 か 、 「 ΛCDM 自体 に 何か 足り ない 」 の 二 択 に 近い 状況 。

## 考えられる 説明 の 3 系統

1. **系統 誤差 ( SH0ES 側 )** — ケフェイド 周囲 の 塵 の 補正 、 ケフェイド 変光 星 と 周辺 の 星 の ブレンド 、 Ia 型 超新星 の 光 度 の 系統 ズレ 等 。 → HST → **JWST** に 移行 し 、 Freedman ら ( 2024 / arXiv:2408.11770 ) は TRGB ・ JAGB を 追加 し て 独立 評価 を 進行 中
2. **系統 誤差 ( Planck 側 )** — CMB 解析 の 系統 。 複数 独立 実験 ( ACT 、 SPT ) と 概ね 整合 し て いる の で 、 こちら に 片 寄せ は し づらい
3. **新 物理** — ΛCDM に ない 成分 を 入れる と 、 両 測定 を 同時 に 説明 し やすく なる 。 候補:
   - **初期 ダーク エネルギー ( Early Dark Energy, EDE )** — 再結合 直前 に 短時間 だけ 働く 追加 エネルギー 成分 。 サウンド ホライズン を 縮める こと で CMB 側 の H0 を 上げる
   - **相互 作用 する ダーク エネルギー ・ ダーク 物質** — 低 z 側 の 膨張 を 速める
   - **ニュートリノ セクター の 改変** — 有効 ニュートリノ 種 数 の 変更 等

いずれ の 新 物理 も 、 CMB の 他 観測 ( サウンド ホライズン の 絶対 サイズ 、 構造 形成 、 ステージ IV サーベイ の BAO ) と の 整合 性 が 強い 制約 に なる。

## ど こ まで が 確度 の 高い 話 か

| 主張 | 確度 | 根拠 |
|------|------|------|
| SH0ES 測定 値 73.04 ± 1.04 の 統計 的 有意 度 | **非常 に 強い** | HST ケフェイド の 内部 整合 性 |
| Planck 測定 値 67.4 ± 0.5 の 統計 的 有意 度 | **非常 に 強い** | 独立 実験 (ACT 、 SPT) と 整合 |
| 2 系統 の 食い 違い が 統計 的 偶然 で は ない | **強い** | 5σ 超 、 複数 独立 解析 で 再現 |
| 原因 が ΛCDM の 外 に ある ( 新 物理 ) | **中** | 候補 は 複数 、 決定 打 なし |
| 原因 が SH0ES の 系統 誤差 で ある | **弱〜中** | 2024 以降 の JWST 較正 で 幅 が 残 る が 核 は 変 わら ず |

2026 年 時点 で は 、 **「 ハッブル テンション は 確か に 存在 する と 広く 認め られ 、 しかし 原因 は 未 確定 」** と いう のが コンセンサス 。 JWST に よる 距離 梯子 の 再 較正 ( Freedman 2024, Riess 2024 ) 、 **DESI** に よる BAO 、 **CMB-S4** に よる CMB の 次世代 観測 が 2026-2030 の 決着 候補。

## 自分 で 一歩 掘る 入り口

Riess 2022 論文 本体 は 100 ページ 超 で 系統 誤差 の 評価 が 詳しい 。 Abstract と 本文 の 表 を 眺める だけ で も 「 距離 梯子 」 の 実際 が 掴める 。 Planck 2018 ( arXiv:1807.06209 ) と 並べて 読む と 2 系統 の 独立 性 が よく わかる。

## 参考 文献

1. Riess AG, Yuan W, Macri LM, et al. "A Comprehensive Measurement of the Local Value of the Hubble Constant with 1 km s^-1 Mpc^-1 Uncertainty from the Hubble Space Telescope and the SH0ES Team." *ApJL* 934, L7 (2022). [arXiv:2112.04510](https://arxiv.org/abs/2112.04510) / DOI: [10.3847/2041-8213/ac5c5b](https://doi.org/10.3847/2041-8213/ac5c5b)
2. Planck Collaboration. "Planck 2018 results. VI. Cosmological parameters." *A&A* 641, A6 (2020). [arXiv:1807.06209](https://arxiv.org/abs/1807.06209) / DOI: 10.1051/0004-6361/201833910
