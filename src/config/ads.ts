// Google AdSense 設定
//
// [旧] レオナさん が AdSense ダッシュボード で 「広告 ユニット」 を 作成 後、
// 発行 される slot ID (10 桁 の 数字 文字列) を 下記 に 貼り付ける。
// 作成 手順:
// 1. https://www.google.com/adsense/ → 広告 → 概要 → 広告 ユニット タブ
// 2. 「新しい 広告 ユニット の 作成」 → ディスプレイ 広告 → 「レスポンシブ」
// 3. 名前 を 分かり やすく (例: pubmed-article-footer, pubmed-lab-results, pubmed-lab-top)
// 4. 作成 すると `data-ad-slot="1234567890"` の コード が 発行 される
// 5. その 10 桁 数字 を 下記 に 貼る (client ID は 既 に BaseLayout に 埋め込み 済)
// slot が 空 文字 の うち は AdUnit コンポーネント は 何 も 表示 しない (安全 策)。

export const AD_CONFIG = {
  /** Google AdSense パブリッシャー ID (BaseLayout の script タグ と 同じ) */
  client: 'ca-pub-1702094040387118',

  /**
   * 3 箇所 の 広告 slot ID。 未設定 なら 該当 箇所 は 表示 しない。
   */
  slots: {
    // 現状: 3 箇所 とも 同じ slot ID (6593095948) を 共用 中。
    /** 記事 ページ (ja/en, psychology/biology) の 記事 フッター */
    articleFooter: '6593095948',
    /** Lab 検索 結果 ページ の 末尾 (waitlist CTA の 上) */
    labResults: '6593095948',
    /** Lab トップ (未 検索 状態) の feature セクション 下 */
    labTop: '6593095948',
  },
} as const;

export type AdSlot = keyof typeof AD_CONFIG.slots;

export function isAdSlotEnabled(slot: AdSlot): boolean {
  return AD_CONFIG.slots[slot].length > 0;
}

// ---------------------------------------------------------------------------
// Phase 3 (2026-11-29): モバイル 攻め pack の feature flag。
// AdSense 3 回目 再申請 準備 中 のため 、 審査 通過 まで は 全て OFF。
// 通過 後 に enableAdsensePack を true にする。
// Floating CTA / Reading-complete sticky は AdSense と 独立 なので 既に 有効。
// ---------------------------------------------------------------------------

export const ADS_CONFIG = {
  /** マスター: AdSense 審査 通過 後 に true */
  enableAdsensePack: false,

  /** 個別 unit (master が true の 上 で 選択) */
  enableAnchor: true,            // モバイル 下部 sticky (自動 広告 で ON)
  enableMultiplex: true,         // 関連 記事 風 unit (記事 末尾)
  enableInArticle: true,         // 本文 中 の AdSense In-article unit
  enableVignette: false,         // 全画面 間 広告 (UX 評価 保留)

  /** AdSense slot IDs (通過 後 に 投入) */
  slots: {
    multiplex: '',               // multiplex slot ID
    inArticle: '',               // in-article slot ID
  },

  /** 本文 内 inline-ad を Multiplex と 交互 配置 する か (A/B 用) */
  interleaveMultiplexInInline: false,
} as const;

export function isAdsensePackEnabled(): boolean {
  return ADS_CONFIG.enableAdsensePack;
}
