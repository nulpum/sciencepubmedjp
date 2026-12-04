// 投稿対象の記事を選定する (プラットフォーム横断で再利用可)
//
// 1. src/content/{lang}/{category}/ から全 .md を列挙
// 2. 指定プラットフォームで未投稿のものに絞る
// 3. 恋愛・ダイエット (長文記事) の未投稿分があれば、間隔を空けて優先する
// 4. 戦略 (random/newest/oldest) に基づき 1 件返す

import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Logger } from './logger.js';
import {
  isPosted, getAllPosted, getRecentlyPostedSlugs, type Platform, type PostedCategory,
} from './posted-tracker.js';

const CONTENT_DIR = join(process.cwd(), 'src', 'content');

// 投稿対象のカテゴリ。psychology / biology は PubMed 1 本ごとの豆知識記事、
// relationship / diet は references を複数持つ長文記事 (frontmatter の形が違う)。
export type SnsCategory = PostedCategory;
export const LONGFORM_CATEGORIES: readonly SnsCategory[] = ['relationship', 'diet'];

// 2026-12-04: 恋愛・ダイエットを自動投稿に追加。
// 投稿頻度は増やさず、各 PF で「未投稿の長文記事」を最大 1 日 1 本だけ優先する。
// (Threads は似た投稿が短い間隔で続くとスパム扱いされるため、同系統の連投を避ける)
// JA は 1 日 2 cron (07:23 / 21:17 JST) なので、20h 空ければ 1 日 1 本になる。
export const PRIORITY_CATEGORIES: readonly SnsCategory[] = LONGFORM_CATEGORIES;
export const PRIORITY_MIN_GAP_HOURS = 20;

export interface ArticleMeta {
  /** PubMed ID。長文記事で主文献が DOI しか持たない場合は空文字 */
  pmid: string;
  /** 主文献の DOI (pmid が無いときの出典表示に使う) */
  doi?: string;
  category: SnsCategory;
  lang: 'ja' | 'en';
  title: string;
  fact: string;
  bodyExcerpt: string;
  journal?: string;
  year?: number;
  slug: string;
  generatedAt: string;
  affiliateLinks?: { title: string; url: string }[];
  /** 記事内に広告リンク (比較表など) があるか。affiliateLinks が無い長文記事の #PR 判定用 */
  hasAds?: boolean;
}

function unquote(s: string): string {
  const t = s.trim();
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
    if (t.startsWith("'")) return t.slice(1, -1).replace(/''/g, "'");
    try {
      return JSON.parse(t);
    } catch {
      return t.slice(1, -1);
    }
  }
  return t;
}

// 長文記事の本文 (Markdown) を投稿用のプレーンテキストにする。
// 見出し・リスト・表・引用を落とし、リンクは表示テキストだけ残し、最初の段落を返す。
export function markdownLeadParagraph(body: string): string {
  const paragraphs = body
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter((p) => p && !/^(#|[-*+] |\d+\. |\||>|<|```)/.test(p));
  const first = paragraphs[0] ?? '';
  return first
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/\s*\n\s*/g, '')
    .trim();
}

function parseArticle(filePath: string, content: string): ArticleMeta | null {
  const m = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return null;
  const fm = m[1];
  const body = m[2];

  const get = (key: string): string | null => {
    const re = new RegExp(`^${key}:\\s*(.*)$`, 'm');
    const mm = fm.match(re);
    return mm ? unquote(mm[1]) : null;
  };

  const fileName = filePath.split(/[\\/]/).pop() ?? '';
  const slug = fileName.replace(/\.md$/, '');
  const category = get('category') as SnsCategory | null;
  const lang = get('lang') as 'ja' | 'en' | null;
  const title = get('title');

  if (category && LONGFORM_CATEGORIES.includes(category)) {
    return parseLongform(fm, body, slug, category, lang, title, get);
  }

  const pmid = get('pmid');
  const fact = get('fact');
  const generatedAt = get('generated_at');
  const journal = get('journal') ?? undefined;
  const yearStr = get('year');
  if (!pmid || !category || !lang || !title || !fact || !generatedAt) return null;

  // affiliate_links 解析
  const affRegex = /^affiliate_links:\s*$\n((?:  - title:.*\n    url:.*\n)+)/m;
  const affMatch = fm.match(affRegex);
  const affiliateLinks: { title: string; url: string }[] = [];
  if (affMatch) {
    const entryRe = /  - title:\s*(.*)\n    url:\s*(.*)/g;
    let mm: RegExpExecArray | null;
    while ((mm = entryRe.exec(affMatch[1])) !== null) {
      affiliateLinks.push({ title: unquote(mm[1]), url: unquote(mm[2]) });
    }
  }

  return {
    pmid,
    category,
    lang,
    title,
    fact,
    bodyExcerpt: body,
    journal,
    year: yearStr ? Number(yearStr) : undefined,
    slug,
    generatedAt,
    affiliateLinks,
  };
}

// relationship / diet: pmid・fact・generated_at が無く、hook・published_at・references を持つ
function parseLongform(
  fm: string,
  body: string,
  slug: string,
  category: SnsCategory,
  lang: 'ja' | 'en' | null,
  title: string | null,
  get: (key: string) => string | null,
): ArticleMeta | null {
  if (/^noindex:\s*true\s*$/m.test(fm) || /^draft:\s*true\s*$/m.test(fm)) return null;
  const hook = get('hook');
  const publishedAt = get('published_at') ?? get('updated_at');
  if (!lang || !title || !hook || !publishedAt) return null;

  // references の先頭 (主文献) の pmid / doi
  const refBlock = fm.match(/^references:\s*\n((?:[ \t]+.*\n?)+)/m)?.[1] ?? '';
  const firstRef = refBlock.split(/\n\s*-\s+/)[0] ?? '';
  const refPmid = firstRef.match(/pmid:\s*(.+)/)?.[1];
  const refDoi = firstRef.match(/doi:\s*(.+)/)?.[1];
  const refYear = firstRef.match(/year:\s*(\d{4})/)?.[1];

  const hasAds = /^comparison:\s*$/m.test(fm) && /^\s+href:/m.test(fm);

  return {
    pmid: refPmid ? unquote(refPmid) : '',
    doi: refDoi ? unquote(refDoi) : undefined,
    category,
    lang,
    title,
    fact: hook.replace(/\*\*/g, ''),
    bodyExcerpt: markdownLeadParagraph(body),
    year: refYear ? Number(refYear) : undefined,
    slug,
    generatedAt: publishedAt,
    affiliateLinks: [],
    hasAds,
  };
}

async function listMarkdown(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await listMarkdown(p)));
    else if (entry.name.endsWith('.md')) files.push(p);
  }
  return files;
}

export interface SelectOptions {
  platform: Platform;
  lang?: 'ja' | 'en';
  category?: SnsCategory;
  strategy?: 'random' | 'newest' | 'oldest';
  /**
   * 他 PF で直近 N 時間以内に投稿された (slug, lang) を除外する。
   * SNS 跨ぎの「かぶり」を防ぐ。既定: 無効 (0)。
   */
  crossPlatformCooldownHours?: number;
  /** 追加の絞り込み (例: Instagram は正方形画像がある記事だけ) */
  filter?: (a: ArticleMeta) => boolean;
  /** テスト用: 現在時刻 (ms) */
  now?: number;
}

function pickByStrategy(
  list: ArticleMeta[],
  strategy: 'random' | 'newest' | 'oldest',
): ArticleMeta {
  if (strategy === 'random') {
    return list[Math.floor(Math.random() * list.length)];
  }
  const sorted = [...list].sort((a, b) => {
    const d = strategy === 'newest'
      ? Date.parse(b.generatedAt) - Date.parse(a.generatedAt)
      : Date.parse(a.generatedAt) - Date.parse(b.generatedAt);
    return d !== 0 ? d : a.slug.localeCompare(b.slug);
  });
  return sorted[0];
}

// 未投稿の恋愛・ダイエット記事を、間隔を空けて 1 本選ぶ。対象が無ければ null。
async function pickPriority(
  candidates: ArticleMeta[],
  platform: Platform,
  strategy: 'random' | 'newest' | 'oldest',
  now: number,
): Promise<ArticleMeta | null> {
  const pool = candidates.filter((a) => PRIORITY_CATEGORIES.includes(a.category));
  if (pool.length === 0) return null;

  const allPosts = await getAllPosted();
  const mine = allPosts.filter((r) => r.platform === platform);
  const lastAt = (pred: (c: SnsCategory) => boolean): number =>
    mine
      .filter((r) => pred(r.category))
      .reduce((max, r) => Math.max(max, Date.parse(r.postedAt) || 0), 0);

  const lastPriority = lastAt((c) => PRIORITY_CATEGORIES.includes(c));
  const gapH = (now - lastPriority) / 3600_000;
  if (lastPriority > 0 && gapH < PRIORITY_MIN_GAP_HOURS) {
    Logger.info(
      `priority (${platform}): 直近 ${gapH.toFixed(1)}h 前に恋愛・ダイエットを投稿済み → 今回は通常枠`,
    );
    return null;
  }

  // 同じ系統が続かないよう、この PF で最後に投稿したのが古いカテゴリを先に
  const cats = [...new Set(pool.map((a) => a.category))].sort((x, y) => {
    const d = lastAt((c) => c === x) - lastAt((c) => c === y);
    if (d !== 0) return d;
    return pool.filter((a) => a.category === y).length - pool.filter((a) => a.category === x).length;
  });
  const inCat = pool.filter((a) => a.category === cats[0]);

  // どの PF にもまだ出ていない記事を先に
  const timesPosted = (a: ArticleMeta): number =>
    allPosts.filter((r) => r.slug === a.slug && r.lang === a.lang).length;
  const minTimes = Math.min(...inCat.map(timesPosted));
  const fresh = inCat.filter((a) => timesPosted(a) === minTimes);

  const picked = pickByStrategy(fresh, strategy);
  Logger.info(
    `priority (${platform}): 未投稿の恋愛・ダイエット ${pool.length} 件 → ${picked.category}/${picked.slug}`,
  );
  return picked;
}

export async function selectArticleForPost(
  options: SelectOptions,
): Promise<ArticleMeta | null> {
  const { platform, lang, category, strategy = 'random' } = options;
  const now = options.now ?? Date.now();

  const all = await listMarkdown(CONTENT_DIR);
  const parsed: ArticleMeta[] = [];
  for (const f of all) {
    const content = await readFile(f, 'utf8');
    const a = parseArticle(f, content);
    if (a) parsed.push(a);
  }

  let candidates = parsed;
  if (lang) candidates = candidates.filter((a) => a.lang === lang);
  if (category) candidates = candidates.filter((a) => a.category === category);
  if (options.filter) candidates = candidates.filter(options.filter);

  const unposted: ArticleMeta[] = [];
  for (const a of candidates) {
    if (!(await isPosted(a.slug, a.lang, platform))) unposted.push(a);
  }

  Logger.info(
    `select-article (${platform}): 候補 ${candidates.length} 件 → 未投稿 ${unposted.length} 件`,
  );

  // 豆知識記事 (通常枠) と恋愛・ダイエット (優先枠) に分ける
  const isPriority = (a: ArticleMeta): boolean => PRIORITY_CATEGORIES.includes(a.category);
  let normal = unposted.filter((a) => !isPriority(a));
  let priorityPool = unposted.filter(isPriority);

  // Cross-platform cooldown: 他 PF で直近に投稿した記事を除外 (SNS 跨ぎのかぶり対策)
  if (options.crossPlatformCooldownHours && options.crossPlatformCooldownHours > 0) {
    const recentCross = await getRecentlyPostedSlugs(
      options.crossPlatformCooldownHours,
      platform,
      now,
    );
    const notRecent = (a: ArticleMeta): boolean => !recentCross.has(`${a.slug}|${a.lang}`);
    const normalFiltered = normal.filter(notRecent);
    priorityPool = priorityPool.filter(notRecent);
    Logger.info(
      `cross-platform cooldown (${options.crossPlatformCooldownHours}h): 通常 ${normal.length} → ${normalFiltered.length} 件 / 恋愛・ダイエット → ${priorityPool.length} 件`,
    );
    // Fallback: 通常枠が全部ブロックされたら cooldown 無視して通常枠全体から選ぶ。
    // 恋愛・ダイエットはフォールバックせず cooldown を守る (同じ長文記事を PF 跨ぎで続けて出さない)
    if (normalFiltered.length === 0 && normal.length > 0) {
      Logger.warn('cross-platform cooldown で通常枠の候補 0 → cooldown 無視でフォールバック');
    } else {
      normal = normalFiltered;
    }
  }

  const priority = await pickPriority(priorityPool, platform, strategy, now);
  if (priority) return priority;

  // 恋愛・ダイエットは優先枠でだけ出す (間隔ルールを素通りしないように)。
  // 通常枠の候補が無ければ今回は投稿しない (同系統の連投よりは 1 回休むほうが安全)
  if (normal.length === 0) return null;
  return pickByStrategy(normal, strategy);
}
