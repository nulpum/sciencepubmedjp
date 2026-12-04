// 和文どうしの間の半角スペースを見つける。
// 和文=ひらがな・カタカナ・漢字・和文約物。ダッシュ(―—)・矢印・※は含めない
// (前後のスペースを意図して残しているため)。

// 和文約物: 、。〃〈〉《》「」『』【】〔〕〖〗〘〙〚〛〜〝〞〟・と、全角の約物(！（）：；？［］｛｜｝～など)
const JA_PUNCT =
  '\\u3001-\\u3003\\u3008-\\u3011\\u3014-\\u301F\\u30FB' +
  '\\uFF01-\\uFF0F\\uFF1A-\\uFF20\\uFF3B-\\uFF40\\uFF5B-\\uFF65';
const JA_LETTER =
  '\\u3041-\\u309F' + // ひらがな
  '\\u30A0-\\u30FF\\u31F0-\\u31FF\\uFF66-\\uFF9F' + // カタカナ(半角を含む)
  '\\u3005-\\u3007\\u303B' + // 々〆〇〻
  '\\u3400-\\u4DBF\\u4E00-\\u9FFF\\uF900-\\uFAFF'; // 漢字
export const JA_CLASS = `[${JA_LETTER}${JA_PUNCT}]`;

const JA_RE = new RegExp(JA_CLASS);
// 改行を含まない半角スペース・タブの並び
const SPACE_RE = new RegExp(`(${JA_CLASS})([ \\t]+)(?=(${JA_CLASS}))`, 'gu');

export function hasJa(s) {
  return JA_RE.test(s);
}

// 書名の巻数: 「サピエンス全史 上」「ファスト&スロー 上」「○○ 第2巻」
const VOLUME_RE = /^(?:[上中下]|[上中下]巻|第?[0-9０-９一二三四五六七八九十]+巻)(?=$|[\s(（:：」』、。)])/u;

// 「…」の中の区切りで、直後が検索の案内になっているもの
// 例「女性 体内微生物群 生活習慣」で Amazon 検索
const SEARCH_AFTER_RE = /^」\s*で[^「」\n]{0,30}?検索/u;

// 📚 で始まるアフィリエイトの書名部分(「📚 書名 (著者): 紹介文」の書名)。
// 書名は出版社の表記どおりなので、空白を含んでいても直さない
const BOOK_TITLE_RE = /📚\s*([^:：(（\n]+)/gu;

function insideBookTitle(text, idx) {
  BOOK_TITLE_RE.lastIndex = 0;
  for (const m of text.matchAll(BOOK_TITLE_RE)) {
    const start = m.index + m[0].length - m[1].length;
    if (idx >= start && idx < start + m[1].length) return true;
  }
  return false;
}

function insideSearchQuote(text, idx) {
  const open = text.lastIndexOf('「', idx);
  if (open < 0) return false;
  const closeBefore = text.lastIndexOf('」', idx);
  if (closeBefore > open) return false;
  const close = text.indexOf('」', idx);
  if (close < 0) return false;
  const nextOpen = text.indexOf('「', idx);
  if (nextOpen >= 0 && nextOpen < close) return false;
  return SEARCH_AFTER_RE.test(text.slice(close));
}

/**
 * text の中の和文スペースを返す。
 * 戻り値: [{ index, length, context }]
 * index は text の中の位置(スペースの先頭)。
 */
export function findJaSpaces(text, { allow } = {}) {
  if (!text || !JA_RE.test(text)) return [];
  const out = [];
  SPACE_RE.lastIndex = 0;
  let m;
  while ((m = SPACE_RE.exec(text))) {
    const spaceIdx = m.index + m[1].length;
    const after = text.slice(spaceIdx + m[2].length);
    if (VOLUME_RE.test(after)) continue;
    if (insideSearchQuote(text, spaceIdx)) continue;
    if (text.includes('📚') && insideBookTitle(text, spaceIdx)) continue;
    if (allow && allow(spaceIdx, m[2].length)) continue;
    out.push({ index: spaceIdx, length: m[2].length, context: snippet(text, spaceIdx) });
  }
  return out;
}

export function snippet(text, idx, before = 18, after = 18) {
  const s = Math.max(0, idx - before);
  const e = Math.min(text.length, idx + after);
  return (s > 0 ? '…' : '') + text.slice(s, e).replace(/\s*\n\s*/g, '⏎') + (e < text.length ? '…' : '');
}
