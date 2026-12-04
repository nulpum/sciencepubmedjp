// SNS 投稿 共通 primitives
//
// 3 本 の 定期投稿 (本記事 / 辞書 / toolkit) を 共通 の 文法 で 揃える ため の helper。
// - UTM の 付け方
// - 「#PR / 📖 関連書籍」 の 書き方
// - 「🔗 詳しくは」 の 導線 (IG は bio-link)
// - 「📄 原典 PMID」 の 書き方
// - hashtag 個数 の PF ごと 既定
//
// ここ を 通せば 3 本 の 見た目 と 誘導 が 1 つ の ブランド 感 に なる。

import type { PostedCategory as Category } from './posted-tracker.js';
import { buildHashtags } from './hashtags.js';

export type SnsPlatform = 'threads' | 'facebook' | 'instagram' | 'bluesky';
export type SnsKind = 'article' | 'dict' | 'toolkit';
export type Lang = 'ja' | 'en';

const SITE_URL = process.env.SITE_URL || 'https://sciencepubmed.net';

// ---------------------------------------------------------------------------
// URL + UTM
// ---------------------------------------------------------------------------
const CAMPAIGN: Record<SnsKind, string> = {
  article: 'article_post',
  dict: 'dict_daily',
  toolkit: 'toolkit_promo',
};

export function utm(platform: SnsPlatform, kind: SnsKind): string {
  return `utm_source=${platform}&utm_medium=social&utm_campaign=${CAMPAIGN[kind]}`;
}

export function absUrl(pathStartingWithSlash: string, platform: SnsPlatform, kind: SnsKind): string {
  const base = SITE_URL.replace(/\/$/, '');
  const sep = pathStartingWithSlash.includes('?') ? '&' : '?';
  return `${base}${pathStartingWithSlash}${sep}${utm(platform, kind)}`;
}

export function pubmedUrl(pmid: string): string {
  return `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
}

// ---------------------------------------------------------------------------
// 共通 コピー 片
// ---------------------------------------------------------------------------
export function prBookLine(platform: SnsPlatform, lang: Lang): string {
  // Threads / Bluesky / Instagram は URL を 本文 に 入れない (文字数 圧迫 / クリック 不可)
  // Facebook は 本文 に URL 2 件 貼る
  const compact = platform !== 'facebook';
  if (lang === 'ja') {
    return compact ? '📖 関連書籍は記事内 (#PR)' : '📖 関連書籍 (#PR)';
  }
  return compact ? '📖 Related books in article (#PR)' : '📖 Related books (#PR)';
}

// 長文記事 (恋愛・ダイエット) は関連書籍ではなく比較表の広告リンクを持つので、文言を分ける
export function prAdLine(lang: Lang): string {
  return lang === 'ja' ? '🛒 記事内に広告リンクを含みます (#PR)' : '🛒 Article contains affiliate links (#PR)';
}

export interface PrSource {
  lang: Lang;
  affiliateLinks?: { title: string; url: string }[];
  hasAds?: boolean;
}

export function hasPr(meta: PrSource): boolean {
  return (meta.affiliateLinks?.length ?? 0) > 0 || !!meta.hasAds;
}

/** 記事に合った #PR 行 (関連書籍 or 広告リンク)。#PR 不要なら null */
export function prLineFor(meta: PrSource, platform: SnsPlatform): string | null {
  if ((meta.affiliateLinks?.length ?? 0) > 0) return prBookLine(platform, meta.lang);
  if (meta.hasAds) return prAdLine(meta.lang);
  return null;
}

export function readMoreLine(platform: SnsPlatform, lang: Lang): string {
  if (platform === 'instagram') {
    return lang === 'ja'
      ? '🔗 詳しくは @science_pubmed のプロフィールリンクから'
      : '🔗 Full article via @science_pubmed bio link';
  }
  return lang === 'ja' ? '🔗 詳しくは' : '🔗 Read more';
}

export function sourceLine(pmid: string, lang: Lang, platform: SnsPlatform): string[] {
  const isLong = platform === 'facebook' || platform === 'instagram';
  if (isLong) {
    return [`📄 ${lang === 'ja' ? '原典' : 'Source'}: PMID ${pmid}`, pubmedUrl(pmid)];
  }
  return [`📄 PMID ${pmid}`];
}

/** PMID があれば PMID、無ければ DOI、どちらも無ければ空配列 */
export function sourceLinesFor(
  meta: { pmid?: string; doi?: string; lang: Lang },
  platform: SnsPlatform,
): string[] {
  if (meta.pmid) return sourceLine(meta.pmid, meta.lang, platform);
  if (meta.doi) {
    const isLong = platform === 'facebook' || platform === 'instagram';
    if (isLong) {
      return [`📄 ${meta.lang === 'ja' ? '原典' : 'Source'}: DOI ${meta.doi}`, `https://doi.org/${meta.doi}`];
    }
    return [`📄 DOI ${meta.doi}`];
  }
  return [];
}

// ---------------------------------------------------------------------------
// Hashtag (PF ごと の 既定 個数)
// ---------------------------------------------------------------------------
const DEFAULT_TAG_COUNT: Record<SnsPlatform, number> = {
  bluesky: 2,
  threads: 3,
  facebook: 4,
  // IG は 元 14 → spam 判定 回避 と ブランド 一貫性 の ため 10 に 統一
  instagram: 10,
};

export function hashtagsForArticle(opts: {
  platform: SnsPlatform;
  lang: Lang;
  category: Category;
  hasAffiliate: boolean;
}): string[] {
  return buildHashtags({
    lang: opts.lang,
    category: opts.category,
    count: DEFAULT_TAG_COUNT[opts.platform],
    includePR: opts.hasAffiliate,
  });
}

const DICT_TAGS_JA: Record<string, string[]> = {
  research: ['#研究', '#統計', '#EBM'],
  biology: ['#生物学', '#ライフサイエンス'],
  psychology: ['#心理学', '#メンタルヘルス'],
  'nursing-pharma': ['#看護', '#薬学'],
};

export function hashtagsForDict(opts: {
  platform: SnsPlatform;
  dictCategory: string;
}): string[] {
  const base = ['#PubMed', '#英語論文'];
  const extra = DICT_TAGS_JA[opts.dictCategory] ?? [];
  const count = DEFAULT_TAG_COUNT[opts.platform];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const t of [...base, ...extra]) {
    if (seen.has(t)) continue;
    seen.add(t);
    out.push(t);
    if (out.length >= count) break;
  }
  return out;
}

const TOOLKIT_TAGS_JA: Record<SnsPlatform, string[]> = {
  bluesky: ['#卒論', '#大学生'],
  threads: ['#卒論', '#大学生', '#PubMed'],
  facebook: ['#PubMed', '#卒論', '#大学生', '#ChatGPT'],
  instagram: [
    '#PubMed', '#卒論', '#修論', '#大学生', '#大学院生',
    '#ChatGPT', '#Claude', '#AIツール', '#文献検索', '#プロンプト',
  ],
};
const TOOLKIT_TAGS_EN: Record<SnsPlatform, string[]> = {
  bluesky: ['#PubMed', '#grad'],
  threads: ['#PubMed', '#thesis', '#research'],
  facebook: ['#PubMed', '#thesis', '#research', '#ChatGPT'],
  instagram: [
    '#PubMed', '#thesis', '#research', '#gradschool', '#phdlife',
    '#ChatGPT', '#Claude', '#AItools', '#literaturereview', '#prompts',
  ],
};
export function hashtagsForToolkit(opts: { platform: SnsPlatform; lang: Lang }): string[] {
  return (opts.lang === 'ja' ? TOOLKIT_TAGS_JA : TOOLKIT_TAGS_EN)[opts.platform];
}

// ---------------------------------------------------------------------------
// 文字 操作
// ---------------------------------------------------------------------------
export function unitLength(s: string, mode: 'char' | 'grapheme'): number {
  return mode === 'grapheme' ? [...s].length : s.length;
}

export function clipByUnit(s: string, max: number, mode: 'char' | 'grapheme'): string {
  if (unitLength(s, mode) <= max) return s;
  if (mode === 'grapheme') {
    return [...s].slice(0, Math.max(0, max - 1)).join('') + '…';
  }
  return s.slice(0, Math.max(0, max - 1)) + '…';
}

export function excerptSentences(body: string, maxSentences: number): string {
  const trimmed = body.trim().replace(/\*\*/g, '');
  const sentences = trimmed.split(/(?<=[。\.\!\?])/).filter((s) => s.trim());
  return sentences.slice(0, maxSentences).join('').trim();
}

export function excerptChars(body: string, maxChars: number, mode: 'char' | 'grapheme' = 'char'): string {
  if (maxChars <= 0) return '';
  const trimmed = body.trim().replace(/\*\*/g, '');
  const firstSentence = trimmed.split(/(?<=[。\.\!\?])/)[0] ?? trimmed;
  if (unitLength(firstSentence, mode) <= maxChars) return firstSentence;
  return clipByUnit(trimmed, maxChars, mode);
}

export interface PlatformSpec { maxLen: number; unit: 'char' | 'grapheme'; }
export const PLATFORM_SPEC: Record<SnsPlatform, PlatformSpec> = {
  bluesky: { maxLen: 300, unit: 'grapheme' },
  threads: { maxLen: 500, unit: 'char' },
  facebook: { maxLen: 63000, unit: 'char' },
  instagram: { maxLen: 2200, unit: 'char' },
};
