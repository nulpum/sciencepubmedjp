// Bluesky 投稿 (300 grapheme 制限) の 本記事 fommater
//
// 2026-11-29: scripts/lib/sns-common.ts に 共通 primitives を 集約 (3 本 統一)。

import type { ArticleMeta } from '../lib/select-article.js';
import {
  absUrl, clipByUnit, excerptChars, hasPr, hashtagsForArticle, readMoreLine, sourceLinesFor,
} from '../lib/sns-common.js';

const MAX_BLUESKY = 300;

interface FormatOptions { includeAffiliate: boolean; }

export function formatBlueskyPost(
  meta: ArticleMeta,
  options: FormatOptions = { includeAffiliate: true },
): string {
  const url = absUrl(`/${meta.lang}/${meta.category}/${meta.slug}/`, 'bluesky', 'article');
  const hasAff = options.includeAffiliate && hasPr(meta);
  const source = sourceLinesFor(meta, 'bluesky');
  const tags = hashtagsForArticle({ platform: 'bluesky', lang: meta.lang, category: meta.category, hasAffiliate: hasAff });

  const tryFull = (excerptMax: number, fact: string = meta.fact): string => {
    const bodyLine = excerptChars(meta.bodyExcerpt, excerptMax, 'grapheme');
    const lines: string[] = [];
    lines.push(fact);
    if (bodyLine) { lines.push(''); lines.push(bodyLine); }
    lines.push(''); lines.push(readMoreLine('bluesky', meta.lang)); lines.push(url);
    if (source.length > 0) { lines.push(''); lines.push(...source); }
    lines.push(''); lines.push(tags.join(' '));
    return lines.join('\n').trim();
  };

  for (const excerptMax of [150, 100, 60, 30, 0] as const) {
    const text = tryFull(excerptMax);
    if ([...text].length <= MAX_BLUESKY) return text;
  }
  // 長い hook (長文記事) は本文抜粋を外しても収まらないので、URL・タグを残して fact 側を詰める
  const overflow = [...tryFull(0)].length - MAX_BLUESKY;
  const factMax = [...meta.fact].length - overflow;
  if (factMax >= 40) return tryFull(0, clipByUnit(meta.fact, factMax, 'grapheme'));
  return [...tryFull(0)].slice(0, MAX_BLUESKY).join('');
}
