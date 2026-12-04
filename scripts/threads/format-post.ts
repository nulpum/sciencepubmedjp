// Threads 投稿 (500 字 制限) の 本記事 fommater
//
// 2026-11-29: scripts/lib/sns-common.ts に 共通 primitives を 集約 (3 本 統一)。
// Threads 固有 の 「段階的 本文 短縮 で 500 字 に 収める」 ロジック だけ ここ に 残す。

import type { ArticleMeta } from '../lib/select-article.js';
import {
  absUrl, excerptChars, hasPr, hashtagsForArticle, prLineFor, readMoreLine, sourceLinesFor,
} from '../lib/sns-common.js';

const MAX_THREADS = 500;

interface FormatOptions {
  includeAffiliate: boolean;
}

export function formatThreadsPost(
  meta: ArticleMeta,
  options: FormatOptions = { includeAffiliate: true },
): string {
  const url = absUrl(`/${meta.lang}/${meta.category}/${meta.slug}/`, 'threads', 'article');
  const hasAff = options.includeAffiliate && hasPr(meta);
  const prLine = hasAff ? prLineFor(meta, 'threads') : null;
  const source = sourceLinesFor(meta, 'threads');
  const tags = hashtagsForArticle({ platform: 'threads', lang: meta.lang, category: meta.category, hasAffiliate: hasAff });

  const tryFull = (excerptMax: number): string => {
    const bodyLine = excerptChars(meta.bodyExcerpt, excerptMax, 'char');
    const lines: string[] = [];
    lines.push(meta.fact);
    if (bodyLine) { lines.push(''); lines.push(bodyLine); }
    if (prLine) { lines.push(''); lines.push(prLine); }
    lines.push(''); lines.push(readMoreLine('threads', meta.lang)); lines.push(url);
    if (source.length > 0) { lines.push(''); lines.push(...source); }
    lines.push(''); lines.push(tags.join(' '));
    return lines.join('\n').trim();
  };

  for (const excerptMax of [200, 150, 120, 80, 40, 0] as const) {
    const text = tryFull(excerptMax);
    if (text.length <= MAX_THREADS) return text;
  }
  return tryFull(0).slice(0, MAX_THREADS);
}
