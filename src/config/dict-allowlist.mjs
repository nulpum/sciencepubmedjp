// 辞書 noindex の 個別 解除 allowlist
//
// 2026-11-29: AdSense 再 却下 (11/28) 原因 特定 → allowlist を 空 に 戻した。
// 11/23 から dict ページ が Google に 大量 index され impression 5000/日 ・
// CTR 0.03% 。 当初 allowlist 10 slug は 全て top impression の 発生源
// (habit-formation 4,879 / glymphatic-system 979 / morbidity 527 ...) で、
// どれ も 0 click 。 Google に 「 価値 の 低い コンテンツ 」 と 判定 される。
//
// 対策: 303 dict 全 noindex 化 + GSC URL 削除 ツール で 即時 除外 。
// 2 週間 後 に impression が 元 水準 (<500/日) に 戻った ところ で
// AdSense 3 回目 再 申請。

export const DICT_ALLOWLIST = [];
export const DICT_ALLOWLIST_SET = new Set(DICT_ALLOWLIST);
