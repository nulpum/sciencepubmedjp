// 辞書 1 語 を Bluesky + Threads に 投稿。
// 2026-11-29 改修:
//   - 本記事 導線 を 強化: 用語 が 出現 する JA 本記事 を runtime resolve し、
//     可能 なら 本記事 へ 直接 送る (辞書 は noindex なので port of entry の 役目 に 全振り)
//   - scripts/lib/sns-common.ts の primitives を 使用 (3 本 統一)
//
// 使い方:
//   npm run post:dict             # 未投稿 から 1 件 自動 選択
//   npm run post:dict -- --slug=xxx
//   npm run post:dict -- --dry

import '../lib/env.js';
import { readdir, readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import type { DictEntry } from '../types.js';
import { postToBluesky, dryRunBluesky } from '../bluesky/post.js';
import { postToThreads, dryRunThreads } from '../threads/post.js';
import { absUrl, hashtagsForDict, clipByUnit, unitLength } from '../lib/sns-common.js';
import type { SnsPlatform } from '../lib/sns-common.js';

const ENTRIES_DIR = join(process.cwd(), 'data', 'dict', 'entries');
const POSTED_PATH = join(process.cwd(), 'data', 'dict', 'posted.json');
const JA_CONTENT_DIRS = [
  join(process.cwd(), 'src', 'content', 'ja', 'biology'),
  join(process.cwd(), 'src', 'content', 'ja', 'psychology'),
];

interface PostedLog {
  posts: { slug: string; postedAt: string; blueskyUrl?: string; threadId?: string }[];
}

async function loadPosted(): Promise<PostedLog> {
  try { return JSON.parse(await readFile(POSTED_PATH, 'utf-8')); }
  catch { return { posts: [] }; }
}

async function savePosted(log: PostedLog): Promise<void> {
  await mkdir(join(POSTED_PATH, '..'), { recursive: true });
  await writeFile(POSTED_PATH, JSON.stringify(log, null, 2), 'utf-8');
}

async function loadAllEntries(): Promise<DictEntry[]> {
  const files = await readdir(ENTRIES_DIR);
  const out: DictEntry[] = [];
  for (const f of files) {
    if (!f.endsWith('.json')) continue;
    try { out.push(JSON.parse(await readFile(join(ENTRIES_DIR, f), 'utf-8'))); } catch {}
  }
  return out;
}

async function pickNext(): Promise<DictEntry | null> {
  const [entries, log] = await Promise.all([loadAllEntries(), loadPosted()]);
  const postedSlugs = new Set(log.posts.map((p) => p.slug));
  const candidates = entries.filter((e) => !postedSlugs.has(e.slug));
  if (candidates.length === 0) return null;
  candidates.sort((a, b) => b.pubmedCount - a.pubmedCount);
  return candidates[0];
}

// --- 本記事 resolver ---------------------------------------------------------
// JA 本記事 ディレクトリ を 走査 し、 title / 本文 に entry.ja or entry.en を
// 含む 最初 の 1 本 を 返す (無ければ null)。
// 大量 slug で 毎回 走査 する と 遅い ので キャッシュ。
interface ArticleIndex { slug: string; category: 'biology' | 'psychology'; text: string; }
let INDEX_CACHE: ArticleIndex[] | null = null;
async function loadArticleIndex(): Promise<ArticleIndex[]> {
  if (INDEX_CACHE) return INDEX_CACHE;
  const out: ArticleIndex[] = [];
  for (const dir of JA_CONTENT_DIRS) {
    try { await stat(dir); } catch { continue; }
    const category = dir.endsWith('biology') ? 'biology' : 'psychology';
    const files = await readdir(dir);
    for (const f of files) {
      if (!f.endsWith('.md')) continue;
      const slug = f.replace(/\.md$/, '');
      try {
        const text = await readFile(join(dir, f), 'utf-8');
        out.push({ slug, category, text });
      } catch {}
    }
  }
  INDEX_CACHE = out;
  return out;
}

async function findRelatedArticle(entry: DictEntry): Promise<ArticleIndex | null> {
  const idx = await loadArticleIndex();
  const needleJa = entry.ja;
  const needleEn = entry.en;
  // 同 カテゴリ 優先 (DictCategory と Content Category が 必ずしも 一致 しない ので best-effort)
  const sameCat = entry.category === 'biology' || entry.category === 'psychology' ? entry.category : null;
  const scored = idx
    .map((a) => {
      const hitJa = needleJa && a.text.includes(needleJa) ? 2 : 0;
      const hitEn = needleEn && a.text.toLowerCase().includes(needleEn.toLowerCase()) ? 1 : 0;
      const catBonus = sameCat && a.category === sameCat ? 1 : 0;
      return { a, score: hitJa + hitEn + catBonus };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored[0]?.a ?? null;
}

// 本記事 導線 の CTA 行 (本記事 ヒット した 場合 と そう で ない 場合 で 文言 を 変える)
function buildCta(platform: SnsPlatform, related: ArticleIndex | null, entry: DictEntry): { url: string; label: string } {
  if (related) {
    return {
      url: absUrl(`/ja/${related.category}/${related.slug}/`, platform, 'dict'),
      label: 'この用語 を 使う 本記事 →',
    };
  }
  return {
    url: absUrl(`/ja/dict/${entry.slug}/`, platform, 'dict'),
    label: '検索 クエリ 付き の 詳しい 解説 →',
  };
}

function buildPostText(entry: DictEntry, platform: SnsPlatform, related: ArticleIndex | null): string {
  const spec = platform === 'bluesky'
    ? { maxLen: 300, unit: 'grapheme' as const }
    : { maxLen: 500, unit: 'char' as const };
  const cta = buildCta(platform, related, entry);
  const tags = hashtagsForDict({ platform, dictCategory: entry.category });

  const header = [
    `【PubMed 英語用語】${entry.ja}${entry.abbr ? ` (${entry.abbr})` : ''}`,
    `英語表記: ${entry.en}`,
  ].join('\n');
  const footer = [
    `🔗 ${cta.label}`,
    cta.url,
    '',
    tags.join(' '),
  ].join('\n');

  // skeleton と 本番 を 同じ join で 作って ズレ を 無くす
  const assemble = (body: string) => [header, '', body, '', footer].join('\n');
  const base = unitLength(assemble('…'), spec.unit);
  const remaining = Math.max(0, spec.maxLen - base + 1);
  const body = clipByUnit(entry.description.ja, remaining, spec.unit);

  return assemble(body);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const dry = args.includes('--dry');
  const slugArg = args.find((a) => a.startsWith('--slug='));
  const slug = slugArg ? slugArg.split('=')[1] : null;

  let entry: DictEntry | null;
  if (slug) {
    try { entry = JSON.parse(await readFile(join(ENTRIES_DIR, `${slug}.json`), 'utf-8')); }
    catch { console.error(`not found: ${slug}`); process.exit(1); }
  } else {
    entry = await pickNext();
  }
  if (!entry) { console.log('no unposted entries left'); return; }

  const related = await findRelatedArticle(entry);
  console.log(`=== ${entry.slug} ===`);
  console.log(`related article: ${related ? related.category + '/' + related.slug : '(none → dict page fallback)'}`);

  const blueskyText = buildPostText(entry, 'bluesky', related);
  const threadsText = buildPostText(entry, 'threads', related);

  console.log('--- bluesky (max 300) ---');
  console.log(blueskyText);
  console.log(`len=${[...blueskyText].length}`);
  console.log('--- threads (max 500) ---');
  console.log(threadsText);
  console.log(`len=${threadsText.length}`);

  if (dry) { console.log('[dry-run] not posting'); return; }

  const blueskyOk = dryRunBluesky(blueskyText);
  const threadsOk = dryRunThreads(threadsText);
  if (blueskyOk.overflow) { console.error('bluesky overflow'); process.exit(1); }
  if (threadsOk.overflow) { console.error('threads overflow'); process.exit(1); }

  const log = await loadPosted();
  let bsResult: { url: string } | undefined;
  let thResult: { threadId: string } | undefined;
  try { bsResult = await postToBluesky(blueskyText); console.log('bluesky posted:', bsResult.url); }
  catch (e) { console.error('bluesky failed:', (e as Error).message); }
  try { thResult = await postToThreads(threadsText); console.log('threads posted:', thResult.threadId); }
  catch (e) { console.error('threads failed:', (e as Error).message); }

  if (bsResult || thResult) {
    log.posts.push({
      slug: entry.slug,
      postedAt: new Date().toISOString(),
      blueskyUrl: bsResult?.url,
      threadId: thResult?.threadId,
    });
    await savePosted(log);
    console.log(`recorded: ${log.posts.length} total posted`);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
