// Bluesky 投稿 (300 grapheme 制限) の 本記事 fommater
//
// 2026-11-29: scripts/lib/sns-common.ts に 共通 primitives を 集約 (3 本 統一)。

import type { ArticleMeta } from '../lib/select-article.js';
import {
  absUrl, excerptChars, hashtagsForArticle, readMoreLine, sourceLine,
} from '../lib/sns-common.js';

const MAX_BLUESKY = 300;

interface FormatOptions { includeAffiliate: boolean; }

export function formatBlueskyPost(
  meta: ArticleMeta,
  options: FormatOptions = { includeAffiliate: true },
): string {
  const url = absUrl(`/${meta.lang}/${meta.category}/${meta.slug}/`, 'bluesky', 'article');
  const hasAff = options.includeAffiliate && !!meta.affiliateLinks && meta.affiliateLinks.length > 0;
  const tags = hashtagsForArticle({ platform: 'bluesky', lang: meta.lang, category: meta.category, hasAffiliate: hasAff });

  const tryFull = (excerptMax: number): string => {
    const bodyLine = excerptChars(meta.bodyExcerpt, excerptMax, 'grapheme');
    const lines: string[] = [];
    lines.push(meta.fact);
    if (bodyLine) { lines.push(''); lines.push(bodyLine); }
    lines.push(''); lines.push(readMoreLine('bluesky', meta.lang)); lines.push(url);
    lines.push(''); lines.push(...sourceLine(meta.pmid, meta.lang, 'bluesky'));
    lines.push(''); lines.push(tags.join(' '));
    return lines.join('\n').trim();
  };

  for (const excerptMax of [150, 100, 60, 30, 0] as const) {
    const text = tryFull(excerptMax);
    if ([...text].length <= MAX_BLUESKY) return text;
  }
  return tryFull(0).slice(0, MAX_BLUESKY);
}
