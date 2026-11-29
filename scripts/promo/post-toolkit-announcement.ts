// PubMed Lab: AI プロンプト配布 (toolkit) 告知 (recurring + manual)
//
// 2026-11-29 改修:
//   - scripts/lib/sns-common.ts の primitives を 使用 (3 本 統一)
//   - 「Lab の 1日3回 制限 突破」 等 の self-disparage を 撤去
//   - 条件 (「自分 で 使っている AI が あれば」) を 1 行 で 明示
//   - 3 variant rotation (日付 hash で 選択 / 4日毎 cron なので 12日 周期)
//   - IG hashtag 10件 (旧 20件 から 削減、 bot spam 判定 回避)
//
// 使い方:
//   npm run promo:toolkit              # 本番配信
//   npm run promo:toolkit -- --dry-run
//   npm run promo:toolkit -- --skip=fb,ig
//   npm run promo:toolkit -- --variant=0|1|2  # 手動 で variant を 固定
//
// X は hybrid 投稿 (API → fallback メール)。

import '../lib/env.js';
import { Logger } from '../lib/logger.js';
import { postToThreads, dryRunThreads } from '../threads/post.js';
import { postToFacebook, dryRunFacebook } from '../facebook/post.js';
import { postToInstagram, dryRunInstagram } from '../instagram/post.js';
import { notifyXPost } from '../x/notify-post.js';
import { postToX, dryRunX } from '../x/post.js';
import { postToBluesky, dryRunBluesky } from '../bluesky/post.js';
import { absUrl, hashtagsForToolkit } from '../lib/sns-common.js';
import type { SnsPlatform } from '../lib/sns-common.js';

const PROMO_IMAGE_URL = 'https://sciencepubmed.net/promo/lab-promo.png';

function toolkitUrl(platform: SnsPlatform): string {
  return absUrl('/ja/lab/toolkit/', platform, 'toolkit');
}

// ---------------------------------------------------------------------------
// 3 variant (日付 hash で 選択)
// ---------------------------------------------------------------------------
type Variant = 0 | 1 | 2;
function pickVariant(): Variant {
  const day = Math.floor(Date.now() / 86400000); // epoch day
  return (day % 3) as Variant;
}

const HOOKS_JA: Record<Variant, string> = {
  0: '論文 の abstract を そのまま 貼って 「ここ の 意味 わからん」 と 聞ける プロンプト を 配布 しました。',
  1: '手持ち の ChatGPT / Claude / Gemini を 、 PubMed 論文 を 読む とき の 相棒 に する ため の プロンプト、 無料 で 置いて います。',
  2: '卒論 ・ 修論 の 文献 読み で 「要点 と 限界 を 一発 で 整理 したい」 とき 用 の プロンプト集 を 公開 しました。',
};

const ROLE_LINE_JA =
  '自サイト の PubMed Lab は 「速攻 で 検索 ・ 一言 要約」、 Toolkit は 「腰を据えて 読み込む」 役割 分担 です。';

const CONDITION_LINE_JA =
  '対象: ChatGPT (無料・Plus 可) / Claude / Gemini など 普段 使っている AI。 ブラウザ だけ で 使えます。';

const FEATURES_JA_SHORT = [
  '📖 要点 3 行 整理',
  '📊 N数 ・ 統計手法 の チェック',
  '⚠️ 限界 ・ バイアス の 洗い出し',
  '🎓 派生 研究テーマ 3 案 (卒論 ・ 修論)',
  '✍️ 引用 フレーズ 作成 (APA 風)',
];

const CTA_JA: Record<Variant, string> = {
  0: '👇 コピペ して 使える 本体',
  1: '▼ プロンプト 本体 と 使い方',
  2: '▼ 詳細 と プロンプト 取得',
};

// ---------------------------------------------------------------------------
// Platform-specific builders
// ---------------------------------------------------------------------------
function buildThreadsText(v: Variant): string {
  const url = toolkitUrl('threads');
  const tags = hashtagsForToolkit({ platform: 'threads', lang: 'ja' }).join(' ');
  return [
    HOOKS_JA[v],
    '',
    '使える 機能:',
    ...FEATURES_JA_SHORT,
    '',
    CONDITION_LINE_JA,
    '',
    CTA_JA[v],
    url,
    '',
    tags,
  ].join('\n');
}

function buildFacebookText(v: Variant): string {
  const url = toolkitUrl('facebook');
  const tags = hashtagsForToolkit({ platform: 'facebook', lang: 'ja' }).join(' ');
  return [
    `【${HOOKS_JA[v]}】`,
    '',
    ROLE_LINE_JA,
    '',
    '■ 使える 機能',
    ...FEATURES_JA_SHORT,
    '',
    '■ 使い方 (3 ステップ)',
    '1. プロンプト を [コピー] ボタン で 丸ごと コピー',
    '2. お使い の AI に 貼り付け',
    '3. 読みたい 論文 の abstract を 貼って 質問',
    '',
    CONDITION_LINE_JA,
    'ChatGPT Plus なら 「マイ GPT」 化、 Claude Pro なら 「Projects」 化 で、 毎回 貼り直し も 不要 に できます。',
    '',
    CTA_JA[v],
    url,
    '',
    tags,
  ].join('\n');
}

function buildInstagramCaption(v: Variant): string {
  // IG は URL クリック 不可 → bio-link 誘導
  const tags = hashtagsForToolkit({ platform: 'instagram', lang: 'ja' }).join(' ');
  return [
    HOOKS_JA[v],
    '',
    '使える 機能:',
    ...FEATURES_JA_SHORT,
    '',
    CONDITION_LINE_JA,
    '',
    '👉 プロフィール欄 の リンク から 取得 できます',
    '',
    '.',
    '.',
    '.',
    tags,
  ].join('\n');
}

function buildBlueskyText(v: Variant): string {
  const url = toolkitUrl('bluesky');
  const tags = hashtagsForToolkit({ platform: 'bluesky', lang: 'ja' }).join(' ');
  return [
    HOOKS_JA[v],
    '',
    '📖 要点整理 / 📊 統計 チェック / ⚠️ 限界 / 🎓 卒論 テーマ / ✍️ 引用',
    '',
    CONDITION_LINE_JA,
    '',
    url,
    '',
    tags,
  ].join('\n');
}

function buildXText(v: Variant): string {
  const url = absUrl('/ja/lab/toolkit/', 'threads', 'toolkit'); // X は utm だけ 共通化 の 都合 で threads 流用
  const tags = '#卒論 #大学生';
  return [
    HOOKS_JA[v],
    '',
    '📖 要点 / 📊 統計 / ⚠️ 限界 / 🎓 卒論 テーマ / ✍️ 引用',
    '',
    CONDITION_LINE_JA,
    '',
    CTA_JA[v],
    url,
    '',
    tags,
  ].join('\n');
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------
interface CliArgs {
  dryRun: boolean;
  skip: Set<'threads' | 'facebook' | 'instagram' | 'bluesky' | 'x'>;
  variant: Variant;
}

function parseArgs(): CliArgs {
  const args = process.argv.slice(2);
  const skipArg = args.find((a) => a.startsWith('--skip='));
  const skip = new Set<'threads' | 'facebook' | 'instagram' | 'bluesky' | 'x'>();
  if (skipArg) {
    for (const p of skipArg.split('=')[1].split(',')) {
      const s = p.trim();
      if (s === 'threads' || s === 'facebook' || s === 'instagram' || s === 'bluesky' || s === 'x') skip.add(s);
      if (s === 'fb') skip.add('facebook');
      if (s === 'ig') skip.add('instagram');
      if (s === 'bsky') skip.add('bluesky');
    }
  }
  const varArg = args.find((a) => a.startsWith('--variant='));
  let variant: Variant = pickVariant();
  if (varArg) {
    const v = Number.parseInt(varArg.split('=')[1], 10);
    if (v === 0 || v === 1 || v === 2) variant = v as Variant;
  }
  return { dryRun: args.includes('--dry-run'), skip, variant };
}

async function runOne(
  name: string,
  fn: () => Promise<void>,
  results: { platform: string; ok: boolean; error?: string }[],
): Promise<void> {
  try { await fn(); results.push({ platform: name, ok: true }); }
  catch (e) {
    const msg = (e as Error).message || String(e);
    Logger.error(`${name} 失敗: ${msg}`);
    results.push({ platform: name, ok: false, error: msg });
  }
}

async function main(): Promise<void> {
  const args = parseArgs();
  Logger.info(`=== Toolkit 告知 (variant=${args.variant}, dry-run=${args.dryRun}) ===`);

  const results: { platform: string; ok: boolean; error?: string }[] = [];

  if (!args.skip.has('threads')) {
    const text = buildThreadsText(args.variant);
    await runOne('threads', async () => {
      if (args.dryRun) {
        const info = dryRunThreads(text);
        Logger.info(`[dry-run] Threads: ${info.length} chars, overflow=${info.overflow}`);
        Logger.info('--- Threads 本文 ---\n' + text);
      } else {
        const { threadId } = await postToThreads(text);
        Logger.info(`✅ Threads 投稿: thread_id=${threadId}`);
      }
    }, results);
  }

  if (!args.skip.has('facebook')) {
    const text = buildFacebookText(args.variant);
    const link = toolkitUrl('facebook');
    await runOne('facebook', async () => {
      if (args.dryRun) {
        dryRunFacebook({ message: text, link });
        Logger.info('--- Facebook 本文 ---\n' + text);
      } else {
        const { postId } = await postToFacebook({ message: text, link });
        Logger.info(`✅ Facebook 投稿: post_id=${postId}`);
      }
    }, results);
  }

  if (!args.skip.has('instagram')) {
    const caption = buildInstagramCaption(args.variant);
    await runOne('instagram', async () => {
      if (args.dryRun) {
        dryRunInstagram({ imageUrl: PROMO_IMAGE_URL, caption });
        Logger.info('--- Instagram caption ---\n' + caption);
      } else {
        const { mediaId } = await postToInstagram({ imageUrl: PROMO_IMAGE_URL, caption });
        Logger.info(`✅ Instagram 投稿: media_id=${mediaId}`);
      }
    }, results);
  }

  if (!args.skip.has('bluesky')) {
    const text = buildBlueskyText(args.variant);
    await runOne('bluesky', async () => {
      if (args.dryRun) {
        dryRunBluesky(text);
        Logger.info('--- Bluesky 本文 ---\n' + text);
      } else {
        const { url } = await postToBluesky(text);
        Logger.info(`✅ Bluesky 投稿: ${url}`);
      }
    }, results);
  }

  if (!args.skip.has('x')) {
    const xText = buildXText(args.variant);
    if (args.dryRun) {
      dryRunX(xText);
      Logger.info('--- X 本文 ---\n' + xText);
    } else {
      try {
        const result = await postToX(xText);
        Logger.info(`✅ X 自動投稿成功: ${result.url}`);
      } catch (e) {
        const msg = (e as Error).message || String(e);
        Logger.warn(`⚠️ X 自動投稿失敗 → メール fallback: ${msg}`);
        await notifyXPost({
          subject: '[X 投稿 fallback] PubMed Lab toolkit 告知',
          xText,
          contextNote: `TOOLKIT announcement cron 発火時 の X 自動投稿 失敗。 手動 投稿 してください。\nvariant=${args.variant} / エラー: ${msg}`,
        }).catch((e2) => Logger.warn(`X notify fallback も 失敗: ${(e2 as Error).message}`));
      }
    }
  }

  const ok = results.filter((r) => r.ok).length;
  const ng = results.filter((r) => !r.ok).length;
  Logger.info(`=== 完了: 成功 ${ok}/${results.length}, 失敗 ${ng} ===`);
  if (ng > 0) {
    Logger.warn(`失敗一覧: ${JSON.stringify(results.filter((r) => !r.ok))}`);
    if (ok === 0) process.exitCode = 1;
  }
}

main().catch((e) => { Logger.error(e); process.exit(1); });
