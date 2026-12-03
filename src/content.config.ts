import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 記事の共通スキーマ。lang/category はディレクトリで分かれているが、
// メタデータにも明示しておくと将来のフィルタや RSS で扱いやすい。
const articleSchema = z.object({
  pmid: z.string(),
  category: z.enum(['psychology', 'biology']),
  lang: z.enum(['ja', 'en']),
  title: z.string(),
  fact: z.string(),               // フック句込みの1文目（OGP / リスト表示用）
  source_url: z.string().url(),   // PubMed の原典 URL
  journal: z.string().optional(),
  year: z.number().int().optional(),
  generated_at: z.string(),       // ISO8601
  // Phase 2 で埋める
  affiliate_links: z
    .array(z.object({ title: z.string(), url: z.string().url() }))
    .optional(),
  // 2026-09: 自動タグ付け (src/config/tags.ts の TAGS ID を string で保持)
  tags: z.array(z.string()).optional(),
    augmented: z.boolean().optional(),
    editor_note: z.string().optional(),
    noindex: z.boolean().optional(),
    augmented_at: z.string().optional(),
});

// Phase 3 (2026-11-29): Evidence 系 購買 直前 型 深掘り 用 schema。
// 単一 PMID の 「 豆知識 」 型 とは 構造 が 違う ので 別 collection。
// 複数 PMID 参照 、 比較表 metadata 、 利益 相反 開示 、 更新 履歴 を 持つ。
// 2026-11-29 Part 2: 本文 末尾 に 挿入 する ASP 比較表 を frontmatter で 定義。
// 複数 表 が 必要 な とき は 配列 化 で 拡張 予定。
const comparisonRowSchema = z.object({
  name: z.string(),
  highlight: z.string(),
  bullets: z.array(z.string()).optional(),
  priceLabel: z.string().optional(),
  href: z.string().url(),
  ctaLabel: z.string().optional(),
  badge: z.string().optional(),
  prNote: z.string().optional(),
});
const comparisonSchema = z.object({
  title: z.string().optional(),
  caption: z.string().optional(),
  rows: z.array(comparisonRowSchema),
});

const evidenceSchema = z.object({
  lang: z.literal('ja'),
  category: z.literal('evidence'),
  title: z.string(),
  hook: z.string(),                       // 検索結果 や SNS で 使う 1 行
  description: z.string(),                // meta description
  updated_at: z.string(),                 // ISO date (YYYY-MM-DD)
  published_at: z.string(),               // ISO date
  reviewed_by: z.string().optional(),     // 医学 的 監修 名義 (匿名可)
  topics: z.array(z.string()),            // ['mental-health', 'graduate-school'] 等
  references: z
    .array(z.object({ pmid: z.string(), title: z.string(), year: z.number().int().optional() }))
    .optional(),
  comparison: comparisonSchema.optional(),  // 本文 末尾 に 自動 描画 する 比較表
  noindex: z.boolean().optional(),        // 審査 中 は true で 守る
});

// 2026-11-30: ダイエット 科学 category — evidence schema を 流用。
// 科学 寄り 全振り (gym membership は 当面 入れない 、 栄養 ・ 代謝 ・ 薬理 の RCT/メタ)。
// アフィ 想定 = プロテイン / 体組成計 / Kindle 栄養 科学 本 / GLP-1 クリニック 。
const dietSchema = z.object({
  lang: z.literal('ja'),
  category: z.literal('diet'),
  title: z.string(),
  hook: z.string(),
  description: z.string(),
  updated_at: z.string(),
  published_at: z.string(),
  reviewed_by: z.string().optional(),
  topics: z.array(z.string()),
  references: z
    .array(z.object({ pmid: z.string(), title: z.string(), year: z.number().int().optional() }))
    .optional(),
  comparison: comparisonSchema.optional(),
  noindex: z.boolean().optional(),
});

// 2026-11-30: 恋愛 科学 category — evidence schema を 流用 (比較 表 と 文献 参照 を 持つ)。
// 読者 層 = 大学生 ・ 若手 社会 人 、 婚活 アプリ / カウンセリング / 書籍 の アフィ を 想定。
const relationshipSchema = z.object({
  lang: z.literal('ja'),
  category: z.literal('relationship'),
  title: z.string(),
  hook: z.string(),
  description: z.string(),
  updated_at: z.string(),
  published_at: z.string(),
  reviewed_by: z.string().optional(),
  topics: z.array(z.string()),            // ['marriage', 'attachment', 'dating-app'] 等
  // 2026-12-03: PubMed 未収録 の 文献 (例: Aron 1997 PSPB) は pmid の 代わり に doi で 引く。
  references: z
    .array(
      z
        .object({
          pmid: z.string().optional(),
          doi: z.string().optional(),
          title: z.string(),
          year: z.number().int().optional(),
        })
        .refine((r) => r.pmid || r.doi, { message: 'reference needs pmid or doi' }),
    )
    .optional(),
  comparison: comparisonSchema.optional(),
  noindex: z.boolean().optional(),
});

// 2026-12-01: 宇宙 物理 category — PubMed 枠 外 (arXiv / NASA ADS 準拠)。
// references は pmid ではなく arxiv_id / doi / title / year 。
// 読者 層 = 大学生 ・ 研究者 ・ 科学 好き 一般 、 Kindle 宇宙 本 / 望遠 鏡 / プラネタリウム サブスク を 想定。
const astrophysicsReferenceSchema = z.object({
  arxiv_id: z.string().optional(),       // 例: '1602.03837' (重力 波)
  doi: z.string().optional(),            // 例: '10.1103/PhysRevLett.116.061102'
  title: z.string(),
  journal: z.string().optional(),
  year: z.number().int().optional(),
  url: z.string().url().optional(),      // arxiv.org または 出版社 ページ
});
const astrophysicsSchema = z.object({
  lang: z.literal('ja'),
  category: z.literal('astrophysics'),
  title: z.string(),
  hook: z.string(),
  description: z.string(),
  updated_at: z.string(),
  published_at: z.string(),
  reviewed_by: z.string().optional(),
  topics: z.array(z.string()),            // ['exoplanet', 'black-hole', 'gravitational-wave', 'cosmology'] 等
  references: z.array(astrophysicsReferenceSchema).optional(),
  comparison: comparisonSchema.optional(),
  noindex: z.boolean().optional(),
});

const ja_psychology = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ja/psychology' }),
  schema: articleSchema,
});
const ja_biology = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ja/biology' }),
  schema: articleSchema,
});
const en_psychology = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/en/psychology' }),
  schema: articleSchema,
});
const en_biology = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/en/biology' }),
  schema: articleSchema,
});
const ja_evidence = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ja/evidence' }),
  schema: evidenceSchema,
});
const ja_relationship = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ja/relationship' }),
  schema: relationshipSchema,
});
const ja_diet = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ja/diet' }),
  schema: dietSchema,
});
const ja_astrophysics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ja/astrophysics' }),
  schema: astrophysicsSchema,
});

export const collections = {
  ja_psychology,
  ja_biology,
  en_psychology,
  en_biology,
  ja_evidence,
  ja_relationship,
  ja_diet,
  ja_astrophysics,
};
