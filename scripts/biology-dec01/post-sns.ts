// biology-dec01 用 の SNS adapter (Threads + Bluesky)
// 2026-12-01 投入 の 腸脳軸 3 本 (JA) の 投稿
//
// 使い方:
//   npm run post:biology-dec01 -- --dry-run         # 全 6 投稿 の preview
//   npm run post:biology-dec01 -- --slug=20261201-glymphatic-system-evidence --dry-run
//   npm run post:biology-dec01 -- --live --gap-sec=600   # 10 分 間隔 で 本番 投稿
//   npm run post:biology-dec01 -- --live --platform=bluesky --gap-sec=90

import '../lib/env.js';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { Logger } from '../lib/logger.js';
import { postToThreads, dryRunThreads } from '../threads/post.js';
import { postToBluesky, dryRunBluesky } from '../bluesky/post.js';
import { recordPost, isPosted } from '../lib/posted-tracker.js';

const BIO_DIR = join(process.cwd(), 'src', 'content', 'ja', 'biology');
const SITE_URL = (process.env.SITE_URL || 'https://sciencepubmed.net').replace(/\/$/, '');

interface BioPost {
  slug: string;
  pmid: string;
  threads: string;
  bluesky: string;
}

function utm(platform: 'threads' | 'bluesky'): string {
  return `utm_source=${platform}&utm_medium=social&utm_campaign=biology_dec01`;
}

function articleUrl(slug: string, platform: 'threads' | 'bluesky'): string {
  return `${SITE_URL}/ja/biology/${slug}/?${utm(platform)}`;
}

function buildPosts(): BioPost[] {
  const urlT = (s: string) => articleUrl(s, 'threads');
  const urlB = (s: string) => articleUrl(s, 'bluesky');
  return [
    {
      slug: '20261201-probiotics-anxiety-evidence',
      pmid: '39731509',
      threads: [
        '「プロバイオティクスで不安が減る」はどこまで本当か。',
        '',
        '2025年の系統的レビュー (23 RCT, n=1,401) で、不安症状は中等度の改善 (SMD -0.59)。うつ病側 (SMD -0.96) より小さいけれど、構造化運動プログラムに匹敵するレベル [PMID 39731509]。',
        '',
        '鍵は「株」。単一株のほうが複合ブレンドより効いた。',
        '',
        '🔗 まとめ',
        urlT('20261201-probiotics-anxiety-evidence'),
        '',
        '#腸脳軸 #PubMed #不安症',
      ].join('\n'),
      bluesky: [
        'プロバイオティクスで不安は減らせるか。',
        '',
        '2025年メタ分析 (23 RCT, n=1,401) で不安症状がSMD -0.59の中等度改善 [PMID 39731509]。',
        'ポイントは株。単一株が複合を上回る。',
        '',
        urlB('20261201-probiotics-anxiety-evidence'),
        '',
        '#腸脳軸 #PubMed',
      ].join('\n'),
    },
    {
      slug: '20261201-scfa-brain-mechanism-evidence',
      pmid: '31123355',
      threads: [
        '腸で作られた物質は脳に届くのか。答えは「3経路で届く」。',
        '',
        '1) 酢酸は血液脳関門をMCT1経由で直接越える',
        '2) プロピオン酸は腸壁のFFAR2/3から迷走神経経由',
        '3) 酪酸はミクログリアの炎症応答を長期で落ち着かせる',
        '',
        'Dalile 2019 Nat Rev Gastroenterol Hepatol の総説が最もまとまっている [PMID 31123355]。',
        '',
        '🔗 深掘り',
        urlT('20261201-scfa-brain-mechanism-evidence'),
        '',
        '#腸脳軸 #神経科学 #PubMed',
      ].join('\n'),
      bluesky: [
        '短鎖脂肪酸は脳に届く。経路は3本。',
        '',
        '酢酸→血液脳関門 / プロピオン酸→迷走神経 / 酪酸→ミクログリア',
        '',
        'Dalile 2019 の総説が1本ベスト [PMID 31123355]。',
        '',
        urlB('20261201-scfa-brain-mechanism-evidence'),
        '',
        '#腸脳軸 #PubMed',
      ].join('\n'),
    },
    {
      slug: '20261201-glymphatic-system-evidence',
      pmid: '22896675',
      threads: [
        '脳には長らく「リンパがない」とされてきたが、2012年に覆った。',
        '',
        'Iliff et al. Science Translational Medicine が血管周囲腔+AQP4を介した「グリンパ系」を発見 [PMID 22896675]。睡眠中のノンレム深睡眠で活性ピーク、アミロイドβ排出速度は覚醒時の約2倍。',
        '',
        '「睡眠不足→アルツハイマー」の生物学的裏付けがここにある。',
        '',
        '🔗 まとめ',
        urlT('20261201-glymphatic-system-evidence'),
        '',
        '#神経科学 #睡眠 #PubMed',
      ].join('\n'),
      bluesky: [
        '脳のゴミ掃除経路「グリンパ系」の話。',
        '',
        '2012年Iliffが発見、睡眠中のノンレム深睡眠で活性ピーク。アミロイドβ排出は覚醒時の約2倍 [PMID 22896675]。',
        '',
        '睡眠不足とアルツハイマーの橋渡し。',
        '',
        urlB('20261201-glymphatic-system-evidence'),
        '',
        '#神経科学 #PubMed',
      ].join('\n'),
    },
  ];
}

function validateSlugs(posts: BioPost[]): void {
  const files = readdirSync(BIO_DIR).filter((f) => f.endsWith('.md'));
  const slugs = new Set(files.map((f) => f.replace(/\.md$/, '')));
  const missing = posts.filter((p) => !slugs.has(p.slug));
  if (missing.length > 0) {
    throw new Error(`存在しないslug: ${missing.map((p) => p.slug).join(', ')}`);
  }
}

interface Args {
  slugFilter?: string;
  platform?: 'threads' | 'bluesky';
  live: boolean;
  dryRun: boolean;
  gapSec: number;
}

function parseArgs(): Args {
  const a = process.argv.slice(2);
  const get = (p: string) => a.find((x) => x.startsWith(p))?.split('=')[1];
  const platformStr = get('--platform=');
  const platform = platformStr === 'threads' || platformStr === 'bluesky' ? platformStr : undefined;
  const gap = get('--gap-sec=');
  return {
    slugFilter: get('--slug='),
    platform,
    live: a.includes('--live'),
    dryRun: a.includes('--dry-run') || !a.includes('--live'),
    gapSec: gap && !Number.isNaN(Number(gap)) ? Number(gap) : 600,
  };
}

async function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

async function runOne(
  post: BioPost,
  platform: 'threads' | 'bluesky',
  live: boolean,
): Promise<{ ok: boolean; message: string }> {
  const text = platform === 'threads' ? post.threads : post.bluesky;
  const max = platform === 'threads' ? 500 : 300;
  const len = platform === 'threads' ? text.length : [...text].length;

  if (!live) {
    const r = platform === 'threads' ? dryRunThreads(text) : dryRunBluesky(text);
    if (r.overflow) return { ok: false, message: `[dry] ${platform} ${post.slug}: OVERFLOW ${len}/${max}` };
    return { ok: true, message: `[dry] ${platform} ${post.slug}: ${len}/${max} chars` };
  }

  if (len > max) return { ok: false, message: `${platform} ${post.slug}: 本番 中止 (${len}>${max})` };

  const already = await isPosted(post.slug, 'ja', platform);
  if (already) return { ok: false, message: `${platform} ${post.slug}: 既に投稿済み` };

  try {
    if (platform === 'threads') {
      const { threadId } = await postToThreads(text);
      await recordPost({
        platform: 'threads',
        slug: post.slug,
        lang: 'ja',
        category: 'biology',
        postedAt: new Date().toISOString(),
        postId: threadId,
      });
      return { ok: true, message: `✅ threads ${post.slug}: thread_id=${threadId}` };
    } else {
      const res = await postToBluesky(text);
      await recordPost({
        platform: 'bluesky',
        slug: post.slug,
        lang: 'ja',
        category: 'biology',
        postedAt: new Date().toISOString(),
        postId: res.uri,
      });
      return { ok: true, message: `✅ bluesky ${post.slug}: ${res.url}` };
    }
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return { ok: false, message: `❌ ${platform} ${post.slug}: ${msg.slice(0, 200)}` };
  }
}

async function main(): Promise<void> {
  const args = parseArgs();
  Logger.info(`biology-dec01 post-sns: dry-run=${args.dryRun} slug=${args.slugFilter ?? 'all'} platform=${args.platform ?? 'both'} gap=${args.gapSec}s`);

  let posts = buildPosts();
  validateSlugs(posts);
  if (args.slugFilter) {
    posts = posts.filter((p) => p.slug === args.slugFilter);
    if (posts.length === 0) {
      Logger.error(`slug="${args.slugFilter}" に 該当 する post なし`);
      process.exit(1);
    }
  }

  const platforms: ('threads' | 'bluesky')[] = args.platform ? [args.platform] : ['threads', 'bluesky'];

  const jobs: { post: BioPost; platform: 'threads' | 'bluesky' }[] = [];
  for (const post of posts) {
    for (const platform of platforms) {
      jobs.push({ post, platform });
    }
  }

  const results: { ok: boolean; message: string }[] = [];
  for (let i = 0; i < jobs.length; i++) {
    const { post, platform } = jobs[i];
    if (args.dryRun) {
      const text = platform === 'threads' ? post.threads : post.bluesky;
      Logger.info(`\n===== [${i + 1}/${jobs.length}] ${platform} / ${post.slug} =====`);
      Logger.info(text);
    }
    const r = await runOne(post, platform, args.live);
    results.push(r);
    if (!args.dryRun) Logger.info(`[${i + 1}/${jobs.length}] ${r.message}`);
    if (args.live && i < jobs.length - 1) {
      await sleep(args.gapSec * 1000);
    }
  }

  const failed = results.filter((r) => !r.ok);
  Logger.info(`\n完了: ${results.length - failed.length}/${results.length} 成功`);
  if (args.dryRun) {
    for (const r of results) Logger.info(r.message);
  }
  if (failed.length > 0) {
    for (const r of failed) Logger.error(r.message);
    process.exit(1);
  }
}

void main();
