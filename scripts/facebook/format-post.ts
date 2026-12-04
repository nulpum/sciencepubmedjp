// Facebook Page 投稿 の 本記事 fommater
//
// 2026-11-29: scripts/lib/sns-common.ts に 共通 primitives を 集約 (3 本 統一)。
// Facebook 固有: 文字数 制限 ほぼ 無し + link 引数 で カード プレビュー。

import type { ArticleMeta } from '../lib/select-article.js';
import {
  absUrl, excerptSentences, hasPr, hashtagsForArticle, prLineFor, sourceLinesFor,
} from '../lib/sns-common.js';

export interface FacebookPost { message: string; link: string; }

export function formatFacebookPost(meta: ArticleMeta): FacebookPost {
  const link = absUrl(`/${meta.lang}/${meta.category}/${meta.slug}/`, 'facebook', 'article');
  const hasAff = hasPr(meta);
  const prLine = prLineFor(meta, 'facebook');
  const source = sourceLinesFor(meta, 'facebook');
  const tags = hashtagsForArticle({ platform: 'facebook', lang: meta.lang, category: meta.category, hasAffiliate: hasAff });

  const lines: string[] = [];
  lines.push(meta.fact);
  lines.push('');
  lines.push(excerptSentences(meta.bodyExcerpt, 3));

  if (prLine) {
    lines.push('');
    lines.push(prLine);
    for (const a of (meta.affiliateLinks ?? []).slice(0, 2)) {
      lines.push(`▶ ${a.title}`);
      lines.push(`   ${a.url}`);
    }
  }

  if (source.length > 0) {
    lines.push('');
    lines.push(...source);
  }
  lines.push('');
  lines.push(tags.join(' '));

  return { message: lines.join('\n').trim(), link };
}
