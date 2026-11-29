// Instagram キャプション の 本記事 fommater
//
// 2026-11-29: scripts/lib/sns-common.ts に 共通 primitives を 集約 (3 本 統一)。
// IG 固有: URL クリック 不可 → bio-link 誘導。 hashtag は 14→10 に 統一。

import type { ArticleMeta } from '../lib/select-article.js';
import {
  excerptSentences, hashtagsForArticle, prBookLine, readMoreLine, sourceLine,
} from '../lib/sns-common.js';

export function formatInstagramCaption(meta: ArticleMeta): string {
  const hasAff = !!meta.affiliateLinks && meta.affiliateLinks.length > 0;
  const tags = hashtagsForArticle({ platform: 'instagram', lang: meta.lang, category: meta.category, hasAffiliate: hasAff });

  const lines: string[] = [];
  lines.push(meta.fact);
  lines.push('');
  lines.push(excerptSentences(meta.bodyExcerpt, 4));

  lines.push('');
  lines.push(readMoreLine('instagram', meta.lang));

  if (hasAff) {
    lines.push('');
    lines.push(prBookLine('instagram', meta.lang));
  }

  lines.push('');
  lines.push(...sourceLine(meta.pmid, meta.lang, 'instagram'));

  lines.push('');
  lines.push('.');
  lines.push('.');
  lines.push('.');
  lines.push(tags.join(' '));

  return lines.join('\n').trim();
}
