---
lang: ja
category: astrophysics
title: "IceCube が高エネルギーニュートリノの起源を掴んだ2018年 — TXS 0506+056というブレーザー"
hook: "2017年9月22日、南極の IceCube 検出器が290 TeV の高エネルギーニュートリノ IceCube-170922A を検出。直後の全天アラートで Fermi や MAGIC が同じ方向のブレーザー TXS 0506+056の γ 線増光を捉え、「高エネルギー宇宙ニュートリノの起源を1つ特定した」と Science 2本で報告。2018年の一次論文を整理。"
description: "IceCube Collaboration 2018 (Science)を元に、単一ニュートリノイベントとブレーザー TXS 0506+056の同期、10年分のアーカイブ解析による過去のニュートリノバースト、高エネルギー宇宙線の起源問題の現在位置を読み解く。"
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

## 何が起きたのか(1段落で)

2017年9月22日 20:54:30 UTC、南極の **IceCube Neutrino Observatory** が290 TeV の高エネルギーニュートリノ **IceCube-170922A** を検出し、43秒以内に世界の天文台へ自動アラートを送出。直後、Fermi-LAT と MAGIC が同じ方向の**ブレーザー TXS 0506+056** (オリオン座の方向、赤方偏移0.34)が γ 線でフレア中であることを確認。偶然の確率は 10^-3。さらに IceCube が**過去10年分のデータ**を遡って解析し、2014-2015年に同じブレーザーの方向から**13 ± 5本の超過ニュートリノ**を既に検出していたことが判明。「**単一の高エネルギー宇宙ニュートリノの起源を初めて天体まで遡った**例」と2018年 Science 2本で発表( [arXiv:1807.08794](https://arxiv.org/abs/1807.08794) / [arXiv:1807.08816](https://arxiv.org/abs/1807.08816) )。

## IceCube とはどういう装置か

南極点下の氷の中、1500 m から2500 m の深さに**5160本の光電増倍管**を86本のケーブル(ストリング)に吊るし、**1立方キロメートル**の氷をニュートリノ検出媒質にしている。

- **検出原理**: 高エネルギーニュートリノが氷中の核子と稀に弱相互作用し、μ 粒子やカスケードを発生。これらの荷電粒子が氷中でチェレンコフ光を放ち、光電増倍管で検出
- **方向分解能**: μ 粒子事象で0.5度未満、カスケード事象では数度〜15度
- **感度帯域**: 100 GeV 〜10 PeV、特に100 TeV 以上で大気ニュートリノバックグラウンドに対して宇宙起源が優位になる

地球サイズの検出器で、年間10本前後の「天体物理起源の可能性が高い」高エネルギーニュートリノを捉える。

## 2017年9月のイベントと翌日以降

- **ニュートリノ**: 290 TeV、方向精度 ~ 0.5度、自動アラートを43秒で送出
- **Fermi-LAT の認知**: アラート1日以内、TXS 0506+056が平常時の6倍の γ 線フラックスでフレア中と報告
- **MAGIC (カナリア諸島)** が10月に**400 GeV 超の超高エネルギー γ 線**を検出(ブレーザーとしては重要)
- **VLA、Swift、その他**が X 線・電波で対応変化を捕捉
- **統計的有意度**: 偶然の整合の確率を棄却、 ~ 3σ 水準で「TXS 0506+056がニュートリノ源である」

### 10年アーカイブ解析(2本目論文)

一方で IceCube チームは、**2008-2017年の蓄積データ**を TXS 0506+056の方向に限定して解析。

- 2014年9月〜2015年3月に、**13 ± 5本の超過ニュートリノ**を検出(バックグラウンド期待値を大幅に上回る)
- 統計的有意度は3.5σ
- この時期、TXS 0506+056は γ 線側でも**別のフレア**を起こしていた

2017年の単一イベントだけでは偶然を完全に排除できないが、2014-2015年の過去バーストと合わせて「ブレーザー TXS 0506+056はニュートリノ源」という主張が補強。

## 「宇宙線の起源」問題との関係

**超高エネルギー宇宙線**(UHECR、10^18 - 10^20 eV の陽子や原子核)は20世紀初頭から観測されてきたが、**荷電粒子**のため銀河系や銀河間磁場で方向が曲げられ、発信源を直接特定できない。**ニュートリノは電気的に中性で磁場に曲げられない**ので、高エネルギーニュートリノ源を特定できれば、その天体は宇宙線加速装置の強い候補になる。

TXS 0506+056の特定は、「**活動銀河核の一部(ブレーザー)が高エネルギー宇宙線加速器であり得る**」ことの直接的な証拠とされた(単一天体での証拠、全銀河サンプルの平均としての結論ではない点に注意)。

## どこまでが確度の高い話か

| 主張 | 確度 | 根拠 |
|------|------|------|
| IceCube-170922A が本物の高エネルギーニュートリノである | **非常に強い** | 290 TeV、事象構造が大気 μ では説明しづらい |
| TXS 0506+056が γ 線でフレア中だった | **非常に強い** | Fermi-LAT の即時観測、MAGIC の独立検出 |
| 2017のニュートリノとブレーザーの整合は偶然でない | **中** | 10^-3 水準、単独で5σ には達さない |
| 2014-2015の過去ニュートリノバーストは本物 | **中〜強** | 3.5σ、独立解析で再現 |
| ブレーザーが高エネルギー宇宙線加速器の主流である | **弱〜中** | この1天体が加速器ということと、全体の主流は別問題 |
| TXS 0506+056の加速機構の詳細 | **弱** | ハドロンカスケードモデルで複数の候補、決まらない |

## どこまで広がったのか

2018年以降、IceCube は継続観測で:
- **NGC 1068 (セイファート2型)** の方向から4.2σ の定常ニュートリノ流束を2022年に報告(Science 378, 538)
- 銀河系円盤全体からの拡散ニュートリノを4.5σ で検出(Science 380, 1338)
- **TXS 0506+056**は依然として「単一で特定された最初の源」として重要ポジション

**次世代 IceCube-Gen2** (10倍感度)が2030年代に完成予定で、統計を10倍貯めて複数源を特定する計画。

## 自分で一歩掘る入り口

Science の2本(arXiv:1807.08794 と1807.08816)は一緒に読むと「単一イベント + アーカイブ統計」の両輪の証拠構造が分かる。IceCube の**リアルタイムアラート API** は誰でも購読可能。

## 参考文献

1. IceCube Collaboration, Fermi-LAT, MAGIC, et al. "Multimessenger observations of a flaring blazar coincident with high-energy neutrino IceCube-170922A." *Science* 361, eaat1378 (2018). [arXiv:1807.08794](https://arxiv.org/abs/1807.08794) / DOI: [10.1126/science.aat1378](https://doi.org/10.1126/science.aat1378)
2. IceCube Collaboration. "Neutrino emission from the direction of the blazar TXS 0506+056 prior to the IceCube-170922A alert." *Science* 361, 147-151 (2018). [arXiv:1807.08816](https://arxiv.org/abs/1807.08816) / DOI: [10.1126/science.aat2890](https://doi.org/10.1126/science.aat2890)
