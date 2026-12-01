---
lang: ja
category: astrophysics
title: "IceCube が 高 エネルギー ニュートリノ の 起源 を 掴んだ 2018 年 — TXS 0506+056 と いう ブレーザー"
hook: "2017 年 9 月 22 日 、 南極 の IceCube 検出 器 が 290 TeV の 高 エネルギー ニュートリノ IceCube-170922A を 検出 。 直後 の 全 天 アラート で Fermi や MAGIC が 同じ 方向 の ブレーザー TXS 0506+056 の γ 線 増光 を 捉え 、 「 高 エネルギー 宇宙 ニュートリノ の 起源 を 1 つ 特定 し た 」 と Science 2 本 で 報告 。 2018 年 の 一次 論文 を 整理。"
description: "IceCube Collaboration 2018 (Science) を 元 に 、 単 一 ニュートリノ イベント と ブレーザー TXS 0506+056 の 同期 、 10 年 分 の アーカイブ 解析 に よる 過去 の ニュートリノ バースト 、 高 エネルギー 宇宙線 の 起源 問題 の 現在 位置 を 読み 解く。"
updated_at: "2026-12-01"
published_at: "2026-12-01"
topics: ["neutrino", "cosmic-ray", "blazar", "multi-messenger"]
references:
  - arxiv_id: "1807.08794"
    doi: "10.1126/science.aat1378"
    title: "Multimessenger observations of a flaring blazar coincident with high-energy neutrino IceCube-170922A"
    journal: "Science"
    year: 2018
    url: "https://arxiv.org/abs/1807.08794"
  - arxiv_id: "1807.08816"
    doi: "10.1126/science.aat2890"
    title: "Neutrino emission from the direction of the blazar TXS 0506+056 prior to the IceCube-170922A alert"
    journal: "Science"
    year: 2018
    url: "https://arxiv.org/abs/1807.08816"
comparison:
  title: "ニュートリノ 天文学 ・ 宇宙線 起源 を もう 一歩 掘る 入り口"
  caption: "本文 で 触れた 内容 を 、 自分 で 一次 資料 寄り に 掘る ため の 選択 肢。"
  rows:
    - name: "Kindle Unlimited (JP)"
      highlight: "ニュートリノ ・ 宇宙線 の 和書 を まとめて 読む"
      bullets:
        - "『 ニュートリノ で 探る 宇宙 』 系 の 和書 ・ 翻訳 本 を 収録"
        - "30 日 無料体験 (初回 の み)"
        - "退会 も web 1 分"
      priceLabel: "初回 30 日 無料 / 月 980 円"
      href: "https://www.amazon.co.jp/kindle-dbs/hz/signup?tag=sciencepubm06-22"
      ctaLabel: "無料体験 を 見る"
      badge: "READ"
      prNote: "Amazon アソシエイト"
    - name: "IceCube ・ ニュートリノ ドキュメンタリー (Prime Video)"
      highlight: "南極 の 氷 1 立方 キロ の 検出 器 を 映像 で"
      bullets:
        - "NHK や PBS の IceCube / スーパー カミオカンデ 関連 作品"
        - "30 日 無料 体験 中 は 追加 課金 なし"
        - "英語 作品 は 日本語 字幕 対応 が 多い"
      priceLabel: "初回 30 日 無料 / 月 600 円"
      href: "https://www.amazon.co.jp/amazonprime?tag=sciencepubm06-22"
      ctaLabel: "Prime Video を 見る"
      prNote: "Amazon アソシエイト"
    - name: "IceCube 2018 論文 ( arXiv )"
      highlight: "一次 論文 2 本 を 直接 読む"
      bullets:
        - "arXiv:1807.08794 ( 2017 イベント + マルチ メッセンジャー )"
        - "arXiv:1807.08816 ( 10 年 アーカイブ で 過去 の バースト )"
        - "どちら も Science 掲載 、 無料"
      priceLabel: "無料"
      href: "https://arxiv.org/abs/1807.08794"
      ctaLabel: "arXiv で 読む"
---

## 何 が 起きた の か ( 1 段落 で)

2017 年 9 月 22 日 20:54:30 UTC 、 南極 の **IceCube Neutrino Observatory** が 290 TeV の 高 エネルギー ニュートリノ **IceCube-170922A** を 検出 し 、 43 秒 以内 に 世界 の 天文 台 へ 自動 アラート を 送出 。 直後 、 Fermi-LAT と MAGIC が 同じ 方向 の **ブレーザー TXS 0506+056** ( オリオン 座 の 方向 、 赤方偏移 0.34 ) が γ 線 で フレア 中 で ある こと を 確認 。 偶然 の 確率 は 10^-3 。 さらに IceCube が **過去 10 年 分 の データ** を 遡 って 解析 し 、 2014-2015 年 に 同じ ブレーザー の 方向 から **13 ± 5 本 の 超過 ニュートリノ** を 既 に 検出 し て い た こと が 判明 。 「 **単一 の 高 エネルギー 宇宙 ニュートリノ の 起源 を 初 めて 天体 まで 遡っ た** 例 」 と 2018 年 Science 2 本 で 発表 ( [arXiv:1807.08794](https://arxiv.org/abs/1807.08794) / [arXiv:1807.08816](https://arxiv.org/abs/1807.08816) ) 。

## IceCube と は どう いう 装置 か

南極 点 下 の 氷 の 中 、 1500 m から 2500 m の 深 さ に **5160 本 の 光 電 増倍 管** を 86 本 の ケーブル ( ストリング ) に 吊るし 、 **1 立方 キロメートル** の 氷 を ニュートリノ 検出 媒質 に して いる 。

- **検出 原理**: 高 エネルギー ニュートリノ が 氷 中 の 核子 と 稀に 弱 相互 作用 し 、 μ 粒子 や カスケード を 発生 。 これ ら の 荷電 粒子 が 氷 中 で チェレンコフ 光 を 放 ち 、 光 電 増倍 管 で 検出
- **方向 分解 能**: μ 粒子 事象 で 0.5 度 未満 、 カスケード 事象 で は 数 度 〜 15 度
- **感度 帯 域**: 100 GeV 〜 10 PeV 、 特 に 100 TeV 以上 で 大気 ニュートリノ バックグラウンド に 対 し て 宇宙 起源 が 優位 に なる

地球 サイズ の 検出 器 で 、 年間 10 本 前後 の 「 天体 物理 起源 の 可能 性 が 高い 」 高 エネルギー ニュートリノ を 捉 える。

## 2017 年 9 月 の イベント と 翌 日 以降

- **ニュートリノ**: 290 TeV 、 方向 精度 ~ 0.5 度 、 自動 アラート を 43 秒 で 送出
- **Fermi-LAT の 認知**: アラート 1 日 以内 、 TXS 0506+056 が 平常 時 の 6 倍 の γ 線 フラックス で フレア 中 と 報告
- **MAGIC ( カナリア 諸島 )** が 10 月 に **400 GeV 超 の 超 高 エネルギー γ 線** を 検出 ( ブレーザー と して は 重要 )
- **VLA 、 Swift 、 その他** が X 線 ・ 電波 で 対応 変化 を 捕捉
- **統計 的 有意 度**: 偶然 の 整合 の 確率 を 棄却 、 ~ 3σ 水準 で 「 TXS 0506+056 が ニュートリノ 源 で ある 」

### 10 年 アーカイブ 解析 ( 2 本 目 論文 )

一方 で IceCube チーム は 、 **2008-2017 年 の 蓄積 データ** を TXS 0506+056 の 方向 に 限定 して 解析。

- 2014 年 9 月 〜 2015 年 3 月 に 、 **13 ± 5 本 の 超過 ニュートリノ** を 検出 ( バックグラウンド 期待 値 を 大幅 に 上回る )
- 統計 的 有意 度 は 3.5σ
- この 時期 、 TXS 0506+056 は γ 線 側 で も **別 の フレア** を 起こ し て い た

2017 年 の 単一 イベント だけ で は 偶然 を 完全 に 排除 でき ない が 、 2014-2015 年 の 過去 バースト と 合わせて 「 ブレーザー TXS 0506+056 は ニュートリノ 源 」 と いう 主張 が 補強。

## 「 宇宙線 の 起源 」 問題 と の 関係

**超 高 エネルギー 宇宙線** ( UHECR 、 10^18 - 10^20 eV の 陽子 や 原子 核 ) は 20 世紀 初頭 から 観測 さ れ て き た が 、 **荷電 粒子** の ため 銀河 系 や 銀河 間 磁場 で 方向 が 曲げ られ 、 発信 源 を 直接 特定 でき ない 。 **ニュートリノ は 電気 的 に 中性 で 磁場 に 曲げ ら れ ない** の で 、 高 エネルギー ニュートリノ 源 を 特定 でき れ ば 、 その 天体 は 宇宙線 加速 装置 の 強い 候補 に なる。

TXS 0506+056 の 特定 は 、 「 **活動 銀河 核 の 一部 ( ブレーザー ) が 高 エネルギー 宇宙線 加速 器 で あり 得る** 」 こと の 直接 的 な 証拠 と さ れ た ( 単 一 天体 で の 証拠 、 全 銀河 サンプル の 平均 として の 結論 で は ない 点 に 注意 )。

## どこ まで が 確度 の 高い 話 か

| 主張 | 確度 | 根拠 |
|------|------|------|
| IceCube-170922A が 本物 の 高 エネルギー ニュートリノ で ある | **非常 に 強い** | 290 TeV 、 事象 構造 が 大気 μ で は 説明 し づらい |
| TXS 0506+056 が γ 線 で フレア 中 だ っ た | **非常 に 強い** | Fermi-LAT の 即時 観測 、 MAGIC の 独立 検出 |
| 2017 の ニュートリノ と ブレーザー の 整合 は 偶然 で ない | **中** | 10^-3 水準 、 単 独 で 5σ に は 達 さ ない |
| 2014-2015 の 過去 ニュートリノ バースト は 本物 | **中〜強** | 3.5σ 、 独立 解析 で 再 現 |
| ブレーザー が 高 エネルギー 宇宙線 加速 器 の 主流 で ある | **弱〜中** | この 1 天体 が 加速 器 と いう こと と 、 全体 の 主流 は 別 問題 |
| TXS 0506+056 の 加速 機構 の 詳細 | **弱** | ハドロン カスケード モデル で 複数 の 候補 、 決 ま ら ない |

## どこ まで 広 がった の か

2018 年 以降 、 IceCube は 継続 観測 で:
- **NGC 1068 ( セイファート 2 型 )** の 方向 から 4.2σ の 定常 ニュートリノ 流束 を 2022 年 に 報告 ( Science 378, 538 )
- 銀河 系 円盤 全体 から の 拡散 ニュートリノ を 4.5σ で 検出 ( Science 380, 1338 )
- **TXS 0506+056** は 依然 と して 「 単 一 で 特定 さ れた 最初 の 源 」 と して 重要 ポジション

**次世代 IceCube-Gen2** ( 10 倍 感度 ) が 2030 年代 に 完成 予定 で 、 統計 を 10 倍 貯め て 複数 源 を 特定 する 計画。

## 自分 で 一歩 掘る 入り口

Science の 2 本 ( arXiv:1807.08794 と 1807.08816 ) は 一緒 に 読む と 「 単 一 イベント + アーカイブ 統計 」 の 両輪 の 証拠 構造 が 分 かる 。 IceCube の **リアルタイム アラート API** は 誰 でも 購読 可能 。

## 参考 文献

1. IceCube Collaboration, Fermi-LAT, MAGIC, et al. "Multimessenger observations of a flaring blazar coincident with high-energy neutrino IceCube-170922A." *Science* 361, eaat1378 (2018). [arXiv:1807.08794](https://arxiv.org/abs/1807.08794) / DOI: [10.1126/science.aat1378](https://doi.org/10.1126/science.aat1378)
2. IceCube Collaboration. "Neutrino emission from the direction of the blazar TXS 0506+056 prior to the IceCube-170922A alert." *Science* 361, 147-151 (2018). [arXiv:1807.08816](https://arxiv.org/abs/1807.08816) / DOI: [10.1126/science.aat2890](https://doi.org/10.1126/science.aat2890)
