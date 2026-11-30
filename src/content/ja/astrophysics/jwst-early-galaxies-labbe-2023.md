---
lang: ja
category: astrophysics
title: "JWST が 見つけ た 「 宇宙 誕生 6 億 年 後 の 重 すぎる 銀河 」 — Labbé 2023 と その 後 の 下方 修正"
hook: "2023 年 2 月 、 JWST が 赤方偏移 7-9 ( ビッグバン 後 ~ 6 億 年 ) に 、 ΛCDM 予測 より 10-100 倍 重い と 見える 銀河 候補 を 多数 検出 、 Nature に 掲載 。 その後 の 分光 で 「 実際 の 質量 は 下方 修正 」 と いう 論文 も 出た 、 標準 宇宙論 を 揺らし た 事件 を 整理。"
description: "Labbé et al. 2023 Nature を 元 に 、 JWST による 高 赤方偏移 の 大質量 銀河 候補 、 ΛCDM 予測 と の 対立 、 その 後 の 分光 追観測 に よる 質量 下方 修正 の 流れ を 読み 解く。"
updated_at: "2026-12-01"
published_at: "2026-12-01"
topics: ["jwst", "cosmology", "galaxy-formation", "early-universe"]
references:
  - arxiv_id: "2207.12446"
    doi: "10.1038/s41586-023-05786-2"
    title: "A population of red candidate massive galaxies ~600 Myr after the Big Bang"
    journal: "Nature"
    year: 2023
    url: "https://arxiv.org/abs/2207.12446"
comparison:
  title: "初期 宇宙 ・ 銀河 形成 を もう 一歩 掘る 入り口"
  caption: "本文 で 触れた 内容 を 、 自分 で 一次 資料 寄り に 掘る ため の 選択 肢。"
  rows:
    - name: "Kindle Unlimited (JP)"
      highlight: "初期 宇宙 ・ 銀河 形成 の 和書 を 一気 に 読む"
      bullets:
        - "『 銀河 は どう でき た か 』 系 の 和書 ・ 翻訳 本 を 収録"
        - "30 日 無料体験 (初回 の み)"
        - "退会 も web 1 分"
      priceLabel: "初回 30 日 無料 / 月 980 円"
      href: "https://www.amazon.co.jp/kindle-dbs/hz/signup?tag=sciencepubm06-22"
      ctaLabel: "無料体験 を 見る"
      badge: "READ"
      prNote: "Amazon アソシエイト"
    - name: "JWST ドキュメンタリー (Prime Video)"
      highlight: "JWST 打ち 上げ から 初 画像 公開 まで の 10 年"
      bullets:
        - "NASA / ESA 公式 、 NOVA 等 の JWST ドキュメンタリー を 複数 配信"
        - "30 日 無料 体験 中 は 追加 課金 なし"
        - "英語 作品 は 日本語 字幕 対応 が 多い"
      priceLabel: "初回 30 日 無料 / 月 600 円"
      href: "https://www.amazon.co.jp/amazonprime?tag=sciencepubm06-22"
      ctaLabel: "Prime Video を 見る"
      prNote: "Amazon アソシエイト"
    - name: "Labbé 2023 論文 ( arXiv )"
      highlight: "一次 論文 ( Nature ) を 直接 読む"
      bullets:
        - "arXiv:2207.12446 で 全文 プレプリント が 無料 公開"
        - "DOI 10.1038/s41586-023-05786-2 で Nature 掲載 版 に 到達"
        - "英語 だが 、 図 3-4 の 候補 銀河 の SED は 眺める だけ で 伝わる"
      priceLabel: "無料"
      href: "https://arxiv.org/abs/2207.12446"
      ctaLabel: "arXiv で 読む"
---

## 何 が 起きた の か ( 1 段落 で)

2023 年 2 月 、 Labbé ら は JWST の CEERS サーベイ データ を 解析 し 、 **赤方偏移 z = 7.4 〜 9.1 ( ビッグバン 後 約 500-700 百万 年 )** に 、 **恒星 質量 が 太陽 の 10^10 〜 10^11 倍** と 推定 される 大質量 銀河 候補 を 13 個 報告 し た ( Nature 616, 266-269 、 [arXiv:2207.12446](https://arxiv.org/abs/2207.12446) / DOI: 10.1038/s41586-023-05786-2 )。 これ は **ΛCDM 宇宙論 の 標準 的 な 銀河 形成 モデル が 予測 する 数 を 10-100 倍 超える** 水準 で 、 「 宇宙 開始 6 億 年 で これほど の 星 を 既に 組み立てる の は 無理 」 と いう 見立て が 広まり 、 「 ΛCDM の 危機 」 と いう 見出し が 世界 中 で 躍 っ た 。 一方 で 、 その 後 の 分光 追 観測 で 一部 候補 は AGN ( 活動 銀河 核 ) 由来 の 明るさ で 恒星 質量 は 大幅 に 下方 修正 される こと が 示 さ れ 、 **「 JWST が 突き つけ た 問題 の 深刻 度 は 中程度 」** と いう のが 2026 年 の 整理。

## JWST が 高 赤方偏移 で 強い 理由

JWST は 口径 6.5 m の 赤外線 宇宙 望遠 鏡 。 高 赤方偏移 ( z > 6 ) の 銀河 の 光 は 宇宙 膨張 で 可視 光 → 近 赤外 線 に シフト する ため 、 地上 望遠 鏡 で も Hubble でも 届か ない 領域 を JWST の NIRCam / NIRSpec で 直接 見る こと が でき る。

- **CEERS** ( Cosmic Evolution Early Release Science ) は JWST 初 期 大規模 サーベイ の 1 つ
- **NIRCam 7 バンド 測光** で 、 候補 銀河 の 分光 エネルギー 分布 ( SED ) を 近 赤外 で 捕捉
- 赤 → 遠 赤外 の スペクトル の 「 折れ ( Lyman Break )」 位置 から 赤方偏移 を 推定

## 2023 年 の 衝撃 と 、 その 後 の 冷却

### 2023 年 2 月 ( Labbé 発表 時 )

- 候補 13 個 の **一部** は 「 ΛCDM の 予測 と 整合 させ る に は 宇宙 の バリオン の ほぼ 全て を 星 に 変え る 必要 」 と Boylan-Kolchin が [arXiv:2208.01611](https://arxiv.org/abs/2208.01611) で 指摘 。 星 形成 効率 が 従来 の 5-10 倍 必要
- メディア は 「 ビッグバン モデル 崩壊 」 系 の 見出し を 連発 、 著者 ら 自身 は もっと 慎重 な 言い回し

### 2024 以降 の 分光 追観測

- Kocevski 2024 、 Greene 2024 、 Matthee 2024 ほか の NIRSpec 分光 で 、 Labbé の 候補 の 一部 は **「 Little Red Dots 」** と 呼 ばれる 、 ごく コンパクト な AGN ( 中 質量 ブラック ホール の 降着 ) で ある こと が 判明
- **恒星 質量 は 10 倍 以上 下方 修正** さ れる ケース が 多数
- ただし 「 全て が 解決 」 わけ で は なく 、 大 質量 候補 の 一部 は 依然 と して ΛCDM 予測 と の 張力 を 残す

## なぜ 「 重 すぎ る 」 こと が 問題 なの か

ΛCDM 宇宙論 で は 、 ダーク マター ハロー が 先 に 形成 さ れ 、 そこ へ バリオン ( 水素 ・ ヘリウム ) が 落ち込み 、 星 が 生 まれ る 。 時間 ( = 星 を 作る 原 料 を 集める 時間 ) が 短 ければ 、 当然 、 質量 の 大きな 銀河 は 少 ない 。

もし z = 8 で 10^11 太陽 質量 の 銀河 が 大量 に 存在 する な ら:
- ハロー 内 の バリオン の **ほぼ 100%** が 短時間 で 星 に 変換 さ れた 必要 が ある ( 通常 は 10-20% )
- あるい は **初期 宇宙 の 星 形成 効率** が 現在 の モデル より 遙かに 高い
- あるい は **ΛCDM の 構造 形成 タイムスケール** 自体 が 間違 っ て いる

Labbé 2023 は これ ら の 「 どれ かが 必要 」 と 示唆 した 。 一方 、 2024 以降 の 分光 で 「 候補 の 多く は AGN 由来 の 明るさ で 恒星 質量 は 通常 範囲 」 と 分 かって 、 緊張 は 相当 和らい だ 。

## どこ まで が 確度 の 高い 話 か

| 主張 | 確度 | 根拠 |
|------|------|------|
| Labbé 2023 の 13 候補 が 高 赤方偏移 (z > 7) に ある | **強い** | NIRCam 測光 の SED 、 その後 の 分光 で 多く 確認 |
| 一部 は Little Red Dots ( コンパクト AGN ) で ある | **強い** | 2024 の NIRSpec 分光 で 広い 輝線 を 検出 |
| 候補 の 恒星 質量 は 当初 推定 より 大幅 に 小さい | **中〜強** | SED フィット の 縮退 、 分光 で 下方 修正 |
| ΛCDM 標準 モデル が 根本 的 に 間違 っ て いる | **弱** | 残る 張力 は 星 形成 効率 の 範囲 で 吸収 可能 と いう 論調 が 優勢 |
| 「 JWST が 宇宙論 を 書き 換え た 」 的 な 強い 主張 | **弱** | メディア 側 の 誇張 、 2024 で ほぼ 撤回 の 流れ |

2026 年 時点 の コンセンサス は 、 **「 JWST は 初期 宇宙 の 銀河 像 を 大 幅 に 更新 し た 、 しかし ΛCDM 自体 を 壊す に は 至 らない 」** 。 本当 に 「 重 すぎ る 銀河 」 の 残 党 が あるか 、 Little Red Dots の 正体 は 何 か が 、 2027-2030 の 焦点。

## 自分 で 一歩 掘る 入り口

Labbé 2023 論文 本体 は Nature と は いえ 本文 自体 は 5 ページ 程度 ( Methods と Extended Data が 本体 )。 図 1 と 図 3 を 眺める と 「 どれ が 候補 か 」 が 一目 で 分かる 。 その後 の Kocevski 2024 ( arXiv:2404.03576 ) の 分光 追観測 と 並べ て 読 む の が 王道。

## 参考 文献

1. Labbé I, van Dokkum P, Nelson E, et al. "A population of red candidate massive galaxies ~600 Myr after the Big Bang." *Nature* 616, 266-269 (2023). [arXiv:2207.12446](https://arxiv.org/abs/2207.12446) / DOI: [10.1038/s41586-023-05786-2](https://doi.org/10.1038/s41586-023-05786-2)
2. Boylan-Kolchin M. "Stress testing ΛCDM with high-redshift galaxy candidates." *Nature Astronomy* 7, 731-735 (2023). [arXiv:2208.01611](https://arxiv.org/abs/2208.01611)
