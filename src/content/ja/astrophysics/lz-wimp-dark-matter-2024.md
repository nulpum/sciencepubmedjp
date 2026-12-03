---
lang: ja
category: astrophysics
title: "LZ 2024 — 暗黒物質 WIMP 直接探索の現最良感度、「見つからない」ことを探す科学"
hook: "2024年、米サンフォード地下研究所の LUX-ZEPLIN (LZ)実験が280日間のデータ解析を公表。WIMP ダーク物質の直接検出で世界最良感度を更新し、検出候補ゼロ。20年続く「見つからないことでモデルを絞る」科学の現在位置を整理。"
description: "LZ Collaboration 2024 (arXiv:2410.17036)を元に、液体キセノン TPC による WIMP 直接検出の原理、280日露光の結果、null 結果が意味するモデル制約と今後を読み解く。"
updated_at: "2026-12-01"
published_at: "2026-12-01"
topics: ["dark-matter", "wimp", "underground-experiment"]
references:
  - arxiv_id: "2410.17036"
    doi: "10.1103/4dyc-z8zf"
    title: "Dark Matter Search Results from 4.2 Tonne-Years of Exposure of the LUX-ZEPLIN (LZ) Experiment"
    journal: "Physical Review Letters"
    year: 2025
    url: "https://arxiv.org/abs/2410.17036"
comparison:
  title: "暗黒 物質 ・ 地下 実験 を もう 一歩 掘る 入り口"
  caption: "本文 で 触れた 内容 を 、 自分 で 一次 資料 寄り に 掘る ため の 選択 肢。"
  rows:
    - name: "Kindle Unlimited (JP)"
      highlight: "暗黒 物質 ・ WIMP の 和書 を まとめて 読む"
      bullets:
        - "『 宇宙 の 95% は 何 か 』 系 の 和書 ・ 翻訳 本 を 収録"
        - "30 日 無料体験 (初回 の み)"
        - "退会 も web 1 分"
      priceLabel: "初回 30 日 無料 / 月 980 円"
      href: "https://www.amazon.co.jp/kindle-dbs/hz/signup?tag=sciencepubm06-22"
      ctaLabel: "無料体験 を 見る"
      badge: "READ"
      prNote: "Amazon アソシエイト"
    - name: "暗黒 物質 ドキュメンタリー (Prime Video)"
      highlight: "地下 1500 m の 実験 の 舞台 裏 を 映像 で"
      bullets:
        - "LZ / XENONnT / スーパー カミオカンデ 関連 の 作品 を 複数 配信"
        - "30 日 無料 体験 中 は 追加 課金 なし"
        - "英語 作品 は 日本語 字幕 対応 が 多い"
      priceLabel: "初回 30 日 無料 / 月 600 円"
      href: "https://www.amazon.co.jp/amazonprime?tag=sciencepubm06-22"
      ctaLabel: "Prime Video を 見る"
      prNote: "Amazon アソシエイト"
    - name: "LZ 2024 論文 ( arXiv )"
      highlight: "一次 論文 ( PRL ) を 直接 読む"
      bullets:
        - "arXiv:2410.17036 で 全文 プレプリント が 無料 公開"
        - "DOI 10.1103/4dyc-z8zf で 出版 版 (PRL)"
        - "図 3 の 排除 曲線 を 歴代 実験 と 並べる と 感度 の 進歩 が 一目"
      priceLabel: "無料"
      href: "https://arxiv.org/abs/2410.17036"
      ctaLabel: "arXiv で 読む"
---

## 何が起きたのか(1段落で)

2024年10月、米サウスダコタ州の**サンフォード地下研究施設(SURF)**、深さ1480 m の旧金鉱跡に設置された **LUX-ZEPLIN (LZ)実験**は、280日間の新データを加えた計4.2トン・年露光の解析結果を公表。**弱相互作用性大質量粒子(WIMP)候補の検出なし**。これまでで最も強い排除感度を更新し、WIMP-核子散乱断面積の上限を2.1 × 10^-48 cm² (質量 ~ 40 GeV/c²)まで下げた。null 結果ではあるが、「20年の間に感度を**約6桁向上**させてきた」系譜の現時点の最先端を示した論文([arXiv:2410.17036](https://arxiv.org/abs/2410.17036) / PRL 135, 011802)。

## 暗黒物質と WIMP の位置付け

宇宙の質量・エネルギーのうち:
- 通常物質(バリオン): 約5%
- **暗黒物質**: 約27%
- **暗黒エネルギー**: 約68%

暗黒物質の存在は、銀河回転曲線・銀河団ダイナミクス・CMB・構造形成・重力レンズの5系統の独立証拠からほぼ確定。ただし**正体の粒子**は未確定。候補の中で最も広く探されてきたのが **WIMP (Weakly Interacting Massive Particles)** で、質量 ~ 10-1000 GeV、弱相互作用サイズの核子との散乱断面積を持つ、という仮定の粒子。

WIMP が自然に現れる文脈:
- **超対称性理論**の LSP (最軽量超対称粒子)
- **WIMP 奇跡**: 弱相互作用強度と質量を仮定すると、ビッグバン後の残存密度が観測値とオーダー一致

## 液体キセノン TPC (LZ の検出原理)

LZ は**7トンの液体キセノン**を円筒の TPC (Time Projection Chamber)内に保持。

1. **WIMP がキセノン核に弾性散乱**し、核が反跳(典型数 keV)
2. 反跳核がキセノンを励起し、瞬時に**閃光(S1)** を放出(μs スケール)
3. 同時に電離電子が電場で気相に引き上げられ、**遅延発光(S2)** を放出(ms スケール)
4. S1 / S2 の比とタイミングで「核反跳(WIMP 候補)」と「電子反跳(γ 線や β 線バックグラウンド)」を弁別

### バックグラウンドの削減

- **地下1480 m**: 宇宙線 μ を 10^7 倍削減
- **液体キセノン**: 自分自身の放射性をほぼ持たない、さらにキセノンの外側(外殻部)で内側をシールド
- **超低放射能材料**: 全構成部品を微量ウラン・トリウムで選別
- **ラドンフィルター**: 空気由来の 222Rn を ppt 水準で除去

それでも完全にはゼロにできず、残存バックグラウンドは統計的に差し引く。

## 280日データの結果

- **候補事象**: 期待バックグラウンドと整合、WIMP 由来の統計的超過なし
- **90%信頼水準上限**: 40 GeV WIMP に対して2.1 × 10^-48 cm² (核子とのスピン独立散乱断面積)
- 従来の PandaX-4T (中国)、XENONnT (イタリア)の結果と整合、LZ が現最良

## null 結果の意味

「見つからない」は失敗ではなく、**モデル空間を絞る**情報。2000年代初頭に多くの WIMP モデルが予言した断面積範囲( ~ 10^-44 - 10^-46 cm²)は、LZ 2024で**ほぼ全て排除**。

これにより:
- **古典的な MSSM (最小超対称標準モデル)の WIMP 領域**の多くが封じ込められた
- **「WIMP 奇跡」の自然なパラメータ空間**はほぼ使い切り、残るのは低質量(1-10 GeV)または共鳴機構に依存する領域
- 一部の理論家は「WIMP パラダイムの終焉の始まり」と見て、代替候補(**アクシオン**、**sterile ニュートリノ**、**primordial black holes**)にシフト

一方で、LZ の最終露光(1000日)、次世代 XLZD (50 - 60トンキセノン)が2030年代に10倍感度を目指しているので、まだ WIMP 側の希望も残る。

## どこまでが確度の高い話か

| 主張 | 確度 | 根拠 |
|------|------|------|
| 暗黒物質が存在する | **非常に強い** | 銀河回転・CMB・構造形成の独立証拠 |
| LZ 2024の排除上限は本物 | **強い** | 独立実験(PandaX, XENONnT)と整合 |
| 古典 WIMP パラメータ空間の大部分は排除 | **強い** | 10^-48 cm² は2000年代の大半の予言下 |
| WIMP が完全に否定された | **弱** | 低質量側・スピン依存相互作用側は残る |
| 暗黒物質がアクシオン・sterile ν・PBH | **中** | 各候補に独立探索が進む、決定打なし |

## 自分で一歩掘る入り口

LZ 2024論文の**図3の感度曲線**を、1990年代の DAMA、2000年代の XENON10、2010年代の LUX / PandaX と並べると、**20年で感度が6桁向上**してきた系譜が一目で分かる。和書は Kindle Unlimited の暗黒物質棚、映像は Prime Video の地下実験ドキュメンタリー。

## 参考文献

1. LZ Collaboration. "Dark Matter Search Results from 4.2 Tonne-Years of Exposure of the LUX-ZEPLIN (LZ) Experiment." *Physical Review Letters* 135, 011802 (2025). [arXiv:2410.17036](https://arxiv.org/abs/2410.17036) / DOI: [10.1103/4dyc-z8zf](https://doi.org/10.1103/4dyc-z8zf)
