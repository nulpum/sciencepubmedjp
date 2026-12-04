// 記事(md)の frontmatter と本文を読み、表示される文字列を取り出す。
import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { gfm } from 'micromark-extension-gfm';
import { LineCounter, parseDocument, isMap, isSeq, isScalar } from 'yaml';

const FM_RE = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

export function splitFrontmatter(raw) {
  const m = raw.match(FM_RE);
  if (!m) return { fm: null, fmText: '', body: raw, bodyLine: 1 };
  const bodyLine = m[0].split('\n').length - (m[0].endsWith('\n') ? 1 : 0) + 1;
  return { fmText: m[1], body: raw.slice(m[0].length), bodyLine };
}

/**
 * frontmatter を読み、スカラー値を { path, value, line } の一覧で返す。
 * path は 'comparison.rows[].bullets[]' のような形。
 */
export function readFrontmatter(fmText) {
  const lc = new LineCounter();
  const doc = parseDocument(fmText, { lineCounter: lc, prettyErrors: false });
  const errors = doc.errors.map((e) => e.message);
  const scalars = [];
  const walk = (node, path) => {
    if (isMap(node)) {
      for (const pair of node.items) {
        const key = isScalar(pair.key) ? String(pair.key.value) : String(pair.key);
        walk(pair.value, path ? `${path}.${key}` : key);
      }
    } else if (isSeq(node)) {
      for (const item of node.items) walk(item, `${path}[]`);
    } else if (isScalar(node)) {
      const line = node.range ? lc.linePos(node.range[0]).line + 1 : 1; // 先頭の --- の分を足す
      scalars.push({ path, value: node.value, line });
    }
  };
  walk(doc.contents, '');
  return { data: doc.toJS(), scalars, errors };
}

// 本文の中で文章をつなげてよいインライン要素(HTML)
const INLINE_HTML_RE = /^<\/?(?:strong|b|em|i|a|mark|small|u|s|del|ins|cite|q|abbr|time|sup|sub)\b[^>]*>$/i;
const BOUNDARY = '￼';
const PUNCT_RE = /[\p{P}\p{S}]/u;

/**
 * 太字・斜体の記号の外側にあるスペースが、消すと強調が閉じなくなる(開かなくなる)ものか。
 * CommonMark では「。**高」のように約物の直後の閉じ記号は、後ろが空白か約物でないと閉じない。
 * 「は**「」も同様に開かない。この場合のスペースは太字を成り立たせるために必要なので許す。
 */
function flankingSpace(text, bounds, s, len) {
  const e = s + len;
  for (const b of bounds) {
    if (b.open === e && PUNCT_RE.test(text[b.open] || '') && !PUNCT_RE.test(text[s - 1] || '')) return true;
    if (b.close === s && PUNCT_RE.test(text[b.close - 1] || '') && !PUNCT_RE.test(text[e] || '')) return true;
  }
  return false;
}

/**
 * 本文を mdast にし、段落・見出し・表のセルごとに表示テキストを返す。
 * 戻り値: [{ text, lineAt(i) }]。lineAt は text 内の位置からファイルの行番号を返す。
 * コード(インライン・ブロック)は除く。
 */
export function bodyTextBlocks(body, bodyLine) {
  const tree = fromMarkdown(body, { extensions: [gfm()], mdastExtensions: [gfmFromMarkdown()] });
  const blocks = [];
  const offset = bodyLine - 1;

  const collect = (node) => {
    const parts = []; // { start, line, text }
    const bounds = []; // 太字・斜体・打ち消しの範囲 { open, close }
    let text = '';
    const push = (s, line) => {
      parts.push({ start: text.length, line, s });
      text += s;
    };
    const inline = (n) => {
      switch (n.type) {
        case 'text':
          push(n.value, (n.position?.start.line ?? 1) + offset);
          break;
        case 'strong':
        case 'emphasis':
        case 'delete': {
          const open = text.length;
          for (const c of n.children || []) inline(c);
          bounds.push({ open, close: text.length });
          break;
        }
        case 'link':
        case 'linkReference':
          for (const c of n.children || []) inline(c);
          break;
        case 'break':
          push('\n', (n.position?.start.line ?? 1) + offset);
          break;
        case 'html':
          push(INLINE_HTML_RE.test(n.value.trim()) ? '' : BOUNDARY, (n.position?.start.line ?? 1) + offset);
          break;
        default:
          // inlineCode, image, footnoteReference など
          push(BOUNDARY, (n.position?.start.line ?? 1) + offset);
      }
    };
    for (const c of node.children || []) inline(c);
    const lineAt = (i) => {
      let p = parts[0];
      for (const q of parts) {
        if (q.start <= i) p = q;
        else break;
      }
      if (!p) return (node.position?.start.line ?? 1) + offset;
      const nl = (p.s.slice(0, i - p.start).match(/\n/g) || []).length;
      return p.line + nl;
    };
    blocks.push({ text, lineAt, allow: (i, len) => flankingSpace(text, bounds, i, len) });
  };

  const block = (n) => {
    switch (n.type) {
      case 'paragraph':
      case 'heading':
      case 'tableCell':
        collect(n);
        break;
      case 'code':
        break;
      case 'html': {
        // 本文に直接書いた HTML。script・style・コメントを除いて文字だけ見る
        const stripped = n.value
          .replace(/<!--[\s\S]*?-->/g, '')
          .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '')
          .replace(/<\/?(?:strong|b|em|i|a|mark|small|u|s|span)\b[^>]*>/gi, '')
          .replace(/<[^>]+>/g, '\n');
        const line = (n.position?.start.line ?? 1) + offset;
        blocks.push({ text: stripped, lineAt: (i) => line + (stripped.slice(0, i).match(/\n/g) || []).length });
        break;
      }
      default:
        for (const c of n.children || []) block(c);
    }
  };
  block(tree);
  return blocks;
}
