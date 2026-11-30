// 恋愛 category 用 の SNS adapter (Threads + Bluesky)
//
// 使い方:
//   npm run post:relationship -- --dry-run         # 全 10 本 の preview
//   npm run post:relationship -- --slug=matchmaking-vs-apps --dry-run
//   npm run post:relationship -- --live            # 全 10 本 を 本番 投稿 (60 秒 間隔)
//   npm run post:relationship -- --slug=matchmaking-vs-apps --live --platform=threads

import '../lib/env.js';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { Logger } from '../lib/logger.js';
import { postToThreads, dryRunThreads } from '../threads/post.js';
import { postToBluesky, dryRunBluesky } from '../bluesky/post.js';
import { recordPost, isPosted } from '../lib/posted-tracker.js';

const RELATIONSHIP_DIR = join(process.cwd(), 'src', 'content', 'ja', 'relationship');
const SITE_URL = (process.env.SITE_URL || 'https://sciencepubmed.net').replace(/\/$/, '');

interface RelPost {
  slug: string;
  pmid: string;
  threads: string;
  bluesky: string;
}

function utm(platform: 'threads' | 'bluesky'): string {
  return `utm_source=${platform}&utm_medium=social&utm_campaign=relationship_launch`;
}

function articleUrl(slug: string, platform: 'threads' | 'bluesky'): string {
  return `${SITE_URL}/ja/relationship/${slug}/?${utm(platform)}`;
}

function buildPosts(): RelPost[] {
  const urlT = (s: string) => articleUrl(s, 'threads');
  const urlB = (s: string) => articleUrl(s, 'bluesky');
  return [
    {
      slug: 'matchmaking-vs-apps',
      pmid: '26173285',
      threads: [
        '結婚相談所 vs マッチングアプリの違いを、PubMedの2論文で整理した。',
        '',
        'Iyengar 2000 (PMID 10900556) choice overload: 選択肢が多いと決定は減る',
        'Finkel 2012 (PMID 26173285): アプリは「商品化」思考を誘発',
        '',
        '相談所の価値は「選択肢の絞り込み」に集約される。',
        '',
        '🔗 詳しくは',
        urlT('matchmaking-vs-apps'),
        '',
        '📄 PMID 26173285',
        '',
        '#恋愛の科学 #PubMed #心理学',
      ].join('\n'),
      bluesky: [
        '結婚相談所 vs アプリをPubMed2論文で整理。',
        '',
        'Iyengar 2000 (PMID 10900556) choice overload: 選択肢が多いと決定は減る。',
        'Finkel 2012 (PMID 26173285): アプリは人を商品化する。',
        '',
        '相談所の価値は「選択肢の絞り込み」。',
        '',
        urlB('matchmaking-vs-apps'),
        '',
        '#恋愛の科学 #PubMed',
      ].join('\n'),
    },
    {
      slug: 'dating-app-finkel',
      pmid: '26173285',
      threads: [
        'マッチングアプリ、使うほど疲れるのは設計通りです。',
        '',
        'Finkel 2012 Psychological Science in the Public Interest (PMID 26173285) によるアプリ批判3点:',
        '1) プロフィールだけで相性は読めない',
        '2) 無限の候補が決定を妨げる',
        '3) 人の「商品化」を誘発',
        '',
        'アルゴリズムは「縁」ではない。',
        '',
        '🔗 詳しくは',
        urlT('dating-app-finkel'),
        '',
        '📄 PMID 26173285',
        '',
        '#恋愛の科学 #PubMed #心理学',
      ].join('\n'),
      bluesky: [
        'マッチングアプリの「疲れる感」は構造の問題、という話。',
        '',
        'Finkel 2012 PSPI (PMID 26173285) の3指摘: プロフィールでは相性は読めない/候補が多すぎると決定が減る/人の商品化を誘発。',
        '',
        urlB('dating-app-finkel'),
        '',
        '#恋愛の科学 #PubMed',
      ].join('\n'),
    },
    {
      slug: 'marriage-longevity',
      pmid: '24294997',
      threads: [
        '「結婚してる人の方が長生きする」は本当か。',
        '',
        'Robles 2014 Psychological Bulletin (PMID 24294997) のメタ解析が答える:',
        '関係の「質」を調整すると、結婚そのものの寿命効果は小さい。不満足な結婚は独身より心血管リスクが高いケースも。',
        '',
        '結婚してないから死ぬ、は雑すぎる話。',
        '',
        '🔗 詳しくは',
        urlT('marriage-longevity'),
        '',
        '📄 PMID 24294997',
        '',
        '#恋愛の科学 #PubMed #心理学',
      ].join('\n'),
      bluesky: [
        '結婚すると長生き、の統計は有名。',
        '',
        'でも Robles 2014 Psychol Bull (PMID 24294997) のメタ解析は「関係の質を調整するとそこまで強くない」と言う。',
        '',
        '不満足な結婚は独身より心血管リスクが高いことも。結婚の有無より質、という読み方。',
        '',
        urlB('marriage-longevity'),
        '',
        '#恋愛の科学 #PubMed',
      ].join('\n'),
    },
    {
      slug: 'attachment-styles',
      pmid: '3572736',
      threads: [
        '「愛着スタイル」診断の原典は',
        '',
        'Hazan & Shaver 1987 J Pers Soc Psychol (PMID 3572736)。Bowlbyの乳幼児愛着理論を「成人のロマンチック関係」に拡張した研究。',
        '',
        'ただし「4タイプ分類」は後発モデル。元論文は3タイプ。時期や相手で変わる変数を無理に分類している側面。',
        '',
        '🔗 詳しくは',
        urlT('attachment-styles'),
        '',
        '📄 PMID 3572736',
        '',
        '#恋愛の科学 #PubMed #心理学',
      ].join('\n'),
      bluesky: [
        '「愛着スタイル」診断の原典は Hazan & Shaver 1987 J Pers Soc Psychol (PMID 3572736)。',
        '',
        'Bowlbyの乳幼児愛着を成人のロマンチック関係に拡張した研究。「4タイプ」は Bartholomew 1991 の後発で、元論文は3タイプ。',
        '',
        urlB('attachment-styles'),
        '',
        '#恋愛の科学 #PubMed',
      ].join('\n'),
    },
    {
      slug: 'aron-36-questions',
      pmid: '9272288',
      threads: [
        '「36の質問で見知らぬ人と恋に落ちる」で有名な実験、',
        '',
        '出典は Aron 1997 Pers Soc Psychol Bull (PMID 9272288)。ただし元論文は「恋に落ちさせる」ではなく「対人的な親密さを人工的に作れるか」の研究。',
        '',
        'NYTの恋愛記事で広まった時点で派生した話。',
        '',
        '🔗 詳しくは',
        urlT('aron-36-questions'),
        '',
        '📄 PMID 9272288',
        '',
        '#恋愛の科学 #PubMed #心理学',
      ].join('\n'),
      bluesky: [
        '「36の質問で恋に落ちる」の元論文は Aron 1997 PSPB (PMID 9272288)。',
        '',
        '原題は "The Experimental Generation of Interpersonal Closeness"で、「恋に落ちさせる」ではなく「自己開示で親密さを作れるか」の研究。',
        '',
        urlB('aron-36-questions'),
        '',
        '#恋愛の科学 #PubMed',
      ].join('\n'),
    },
  ];
}

function validateSlugs(posts: RelPost[]): void {
  const files = readdirSync(RELATIONSHIP_DIR).filter((f) => f.endsWith('.md'));
  const slugs = new Set(files.map((f) => f.replace(/\.md$/, '')));
  const missing = posts.filter((p) => !slugs.has(p.slug));
  if (missing.length > 0) {
    throw new Error(`存在 し ない slug: ${missing.map((p) => p.slug).join(', ')}`);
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
    gapSec: gap && !Number.isNaN(Number(gap)) ? Number(gap) : 60,
  };
}

async function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

async function runOne(
  post: RelPost,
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
  if (already) return { ok: false, message: `${platform} ${post.slug}: 既に 投稿 済 み` };

  try {
    if (platform === 'threads') {
      const { threadId } = await postToThreads(text);
      await recordPost({
        platform: 'threads',
        slug: post.slug,
        lang: 'ja',
        category: 'relationship',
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
        category: 'relationship',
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
  Logger.info(`relationship post-sns: dry-run=${args.dryRun} slug=${args.slugFilter ?? 'all'} platform=${args.platform ?? 'both'} gap=${args.gapSec}s`);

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

  const jobs: { post: RelPost; platform: 'threads' | 'bluesky' }[] = [];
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

  const ok = results.filter((r) => r.ok).length;
  const ng = results.length - ok;
  Logger.info(`\n----- 集計 -----`);
  Logger.info(`成功: ${ok}  失敗: ${ng}  計: ${results.length}`);
  for (const r of results.filter((x) => !x.ok)) Logger.info(r.message);

  if (ng > 0 && args.live) process.exit(1);
}

main().catch((e) => {
  Logger.error(e);
  process.exit(1);
});
