// 公開前チェックの設定。規則を足すときはここを直す。

// 記事として調べるファイル
export const CONTENT_DIR = 'src/content';
// テンプレートとして調べるディレクトリ(表示テキストの和文スペース)
export const TEMPLATE_DIRS = ['src/pages', 'src/components', 'src/layouts', 'src/lib', 'src/config'];
export const TEMPLATE_EXT = /\.(astro|ts|tsx|mjs|js)$/;

// 表示される frontmatter の欄。生の ** と和文スペースを調べる。
// noindex_reason・tags・topics・URL・日付は表示されないので含めない。
export const DISPLAY_FIELDS = new Set([
  'title',
  'fact',
  'description',
  'hook',
  'editor_note',
  'reviewed_by',
  'journal',
  'affiliate_links[].title',
  'comparison.title',
  'comparison.caption',
  'comparison.rows[].name',
  'comparison.rows[].highlight',
  'comparison.rows[].bullets[]',
  'comparison.rows[].priceLabel',
  'comparison.rows[].ctaLabel',
  'comparison.rows[].badge',
  'comparison.rows[].prNote',
  'references[].title',
  'references[].journal',
]);

// 題名の一致度(0〜1)がこれ未満なら警告
export const TITLE_SIMILARITY_MIN = 0.5;
// 出版年の差がこれを超えたら警告(電子版と印刷版で1年ずれることがある)
export const YEAR_TOLERANCE = 1;

// 既知の問題。2026-12-04 にこのチェックを入れた時点で残っていた本物の崩れ。
// 記事・テンプレートを直す担当が別にいるため、ここでは警告として数えるだけにする。
// 直したら項目を消すこと(全件の実行で見つからなくなると、その旨を表示する)。
//   rules: 対象の規則 / match: 指摘の文面(前後の文字を含む)に当たる正規表現
//   where: 出る場所。source=記事・テンプレートの原稿、dist=ビルド後の HTML
export const KNOWN_ISSUES = [
  {
    id: 'K1',
    // 英語版の editor_note の先頭に「**Editor's note:**」が付き、テンプレートが
    // そのまま <p> に出すため生の ** が見える(332本)。日次生成
    // (scripts/claude/generate-editor-note.ts)も同じ書き方を出し続けている。
    label: "英語版 editor_note 先頭の **Editor's note**",
    rules: ['bold'],
    boldPrefix: /\*\*Editor['’]s [Nn]ote:?\*\*:?/g,
    where: ['source', 'dist'],
  },
  {
    id: 'K2',
    label: 'ja/psychology/20260620-39913483.md の fact に生の **',
    rules: ['bold'],
    match: /全体の2–3%のみ/,
    where: ['source', 'dist'],
  },
  {
    id: 'K3',
    label: '本文の「。」の後の半角スペース(ja/biology/20261201-glymphatic-system-evidence.md 68行・ja/relationship/matchmaking-vs-apps.md 116行)',
    rules: ['ja-space'],
    match: /過度に単純化しない。 「|11138768\)。 選択肢/,
    where: ['source', 'dist'],
  },
  {
    id: 'K4',
    label: 'src/pages/ja/about.astro の生の **',
    rules: ['bold'],
    match: /深掘りレビュー \(10前後|10前後の系統的レビューを統合\)\*\*/,
    where: ['source', 'dist'],
  },
  {
    id: 'K5',
    // SSR のページなので dist には出ない。原稿の検査だけで見つかる
    label: 'src/pages/ja/lab/toolkit.astro 152行「**永続化**」',
    rules: ['bold'],
    match: /\*\*永続化\*\*/,
    where: ['source'],
  },
  {
    id: 'K6',
    label: 'src/components/ArticleHubLink.astro「${h.jaLabel} で関連記事を読む」',
    rules: ['ja-space'],
    match: /ハブ で関連記事を読む/,
    where: ['dist'],
  },
  {
    id: 'K7',
    label: 'src/pages/*/tag/[slug].astro の説明文「${displayLabel} タグが付いた記事一覧」',
    rules: ['ja-space'],
    match: / タグが付いた記事一覧/,
    where: ['dist'],
  },
  {
    id: 'K8',
    label: 'data/dict/entries/epigenetics.json「バイサルファイト シーケンス」',
    rules: ['ja-space'],
    match: /バイサルファイト シーケンス/,
    where: ['dist'],
  },
];

/** text の idx にある ** が K1(editor_note の接頭辞)に当たるか */
export function isKnownBoldPrefix(text, idx) {
  for (const k of KNOWN_ISSUES) {
    if (!k.boldPrefix) continue;
    const from = Math.max(0, idx - 24);
    const win = text.slice(from, idx + 26);
    k.boldPrefix.lastIndex = 0;
    for (const m of win.matchAll(k.boldPrefix)) {
      const start = from + m.index;
      const close = start + m[0].lastIndexOf('**');
      if (idx === start || idx === close) return k.id;
    }
  }
  return null;
}

/** 指摘が既知の問題に当たれば、その id を返す */
export function knownIssueFor(finding) {
  if (finding.known) return finding.known;
  for (const k of KNOWN_ISSUES) {
    if (k.match && k.rules.includes(finding.rule) && k.match.test(finding.message)) return k.id;
  }
  return null;
}
