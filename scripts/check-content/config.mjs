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

// 既知の問題。直す担当が別にいる本物の崩れを、エラーではなく警告として数えるときに使う。
// 直したら項目を消すこと(全件の実行で見つからなくなると、その旨を表示する)。
//   id: 'K1' などの識別子 / label: 説明 / rules: 対象の規則(['bold']、['ja-space'] など)
//   match: 指摘の文面(前後の文字を含む)に当たる正規表現
//   where: 出る場所。source=記事・テンプレートの原稿、dist=ビルド後の HTML
// 2026-12-04 の導入時に見つかった8件(英語版 editor_note の **Editor's note** など)はすべて直した。
export const KNOWN_ISSUES = [];

/** 指摘が既知の問題に当たれば、その id を返す */
export function knownIssueFor(finding) {
  if (finding.known) return finding.known;
  for (const k of KNOWN_ISSUES) {
    if (k.match && k.rules.includes(finding.rule) && k.match.test(finding.message)) return k.id;
  }
  return null;
}
