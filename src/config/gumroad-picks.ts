// Gumroad アフィリエイト (Gumroad Affiliate Program)
//
// 2026-12-02 追加。EN 記事の末尾に、学生・研究者向けの道具 (Notion テンプレート等) を
// 2 つ紹介する。Gumroad の商品はほぼ英語なので EN 記事だけに出す。
//
// - 報酬: 紹介経由の購入 1 件につき代金の 10%
// - 計上: リンクを踏んでから 7 日以内の購入 (別の商品でも可)
// - 対象: Gumroad Discover に載っている商品 (作り手が対象外にしたものは除く)
// - 仕組み: 商品 URL の末尾に `?a=<アフィリエイト ID>` を付ける
//
// ID は HMC の Gumroad アカウントのもの (ユーザー判断、2026-12-02)。
// PubMed Trivia 用のアカウントに分けるときは、この 1 行を差し替えるだけでよい。
// 商品を足すときは、Gumroad の Affiliates 画面 (Products → Affiliated →
// 「Gumroad affiliate」) の「How to know if a product is eligible」で対象か確かめる。
// 値段はセール等で変わるので表示しない。

export const GUMROAD_AFFILIATE_ID = '1019199843';

export interface GumroadPick {
  id: string;
  name: string;
  creator: string;
  blurb: string;
  url: string;
}

// 2026-12-02 に商品ページを読んで確かめた内容だけを書く。
export const GUMROAD_PICKS: GumroadPick[] = [
  {
    id: 'research-hub',
    name: 'Research Hub',
    creator: 'Tona',
    blurb:
      'A Notion workspace for research projects, references, reading notes and ideas, with a guide to sync Zotero into Notion through Notero.',
    url: 'https://tonastore.gumroad.com/l/research-hub',
  },
  {
    id: 'literature-review-template',
    name: '1st Class Literature Review Step-by-Step Template',
    creator: 'The Page Doctor',
    blurb:
      'A 16-page printable PDF for planning a literature review: a task checklist, a brainstorming mind map, critical-reading summaries and an argument map.',
    url: 'https://thepagedoctor.gumroad.com/l/literaturereviewtemplate',
  },
  {
    id: 'acadashboard',
    name: 'Acadashboard 2026: Notion Student OS',
    creator: 'Sealine',
    blurb:
      'A Notion "second brain" for coursework and study, with more than 4,000 ratings on Gumroad.',
    url: 'https://sealinemedia.gumroad.com/l/studentacadashboardos',
  },
];

export function gumroadAffiliateUrl(url: string): string {
  const u = new URL(url);
  u.searchParams.set('a', GUMROAD_AFFILIATE_ID);
  return u.toString();
}

// 記事ごとに同じ組み合わせが出るよう、slug から決める (ビルドごとに変わらない)。
export function gumroadPicksFor(slug: string, count = 2): GumroadPick[] {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  const start = h % GUMROAD_PICKS.length;
  const n = Math.min(count, GUMROAD_PICKS.length);
  return Array.from({ length: n }, (_, i) => GUMROAD_PICKS[(start + i) % GUMROAD_PICKS.length]);
}
