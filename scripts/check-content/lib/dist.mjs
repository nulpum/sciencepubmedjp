// ビルド後の HTML(dist)の表示テキストで、生の ** と和文スペースを探す。
// テンプレートが frontmatter をそのまま出している所など、md だけでは見えない崩れを拾う。
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { findJaSpaces, snippet } from './ja-space.mjs';

const INLINE = 'strong|b|em|i|a|mark|small|u|s|del|ins|cite|q|abbr|time|sup|sub';
const INLINE_TAG_RE = new RegExp(`<\\/?(?:${INLINE})(?:\\s[^>]*)?>`, 'gi');
const BOUNDARY = '￼';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };
function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+\d*);/gi, (m, e) => {
    if (e[0] === '#') {
      const cp = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(cp) ? String.fromCodePoint(cp) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

const EMPH_TAG_RE = /<(\/?)(?:strong|b|em|i|del|s)(?:\s[^>]*)?>/gi;
const OPEN_MARK = '\uE001';
const CLOSE_MARK = '\uE002';
const PUNCT_RE = /[\p{P}\p{S}]/u;

/**
 * HTML から表示テキストを取り出す。ブロック境界は改行、インライン要素はつなぐ。
 * 戻り値: { text, bounds }。bounds は太字・斜体の範囲(text 内の位置)。
 */
export function visibleText(html) {
  const s = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|template|code|pre|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, BOUNDARY)
    .replace(EMPH_TAG_RE, (m, close) => (close ? CLOSE_MARK : OPEN_MARK))
    .replace(INLINE_TAG_RE, '')
    .replace(/<[^>]*>/g, '\n');
  const decoded = decode(s);
  // 目印を取り除きながら、太字・斜体の開始と終了の位置を記録する
  let text = '';
  const bounds = [];
  const stack = [];
  for (const ch of decoded) {
    if (ch === OPEN_MARK) stack.push(text.length);
    else if (ch === CLOSE_MARK) {
      const open = stack.pop();
      if (open !== undefined) bounds.push({ open, close: text.length });
    } else text += ch;
  }
  return { text, bounds };
}

/** 消すと太字が閉じなく(開かなく)なるスペースか。markdown.mjs の flankingSpace と同じ規則 */
function flankingSpace(text, bounds, s, len) {
  const e = s + len;
  for (const b of bounds) {
    if (b.open === e && PUNCT_RE.test(text[b.open] || '') && !PUNCT_RE.test(text[s - 1] || '')) return true;
    if (b.close === s && PUNCT_RE.test(text[b.close - 1] || '') && !PUNCT_RE.test(text[e] || '')) return true;
  }
  return false;
}

/** 表示される属性値(meta の説明文、画像の alt など) */
function visibleAttributes(html) {
  const out = [];
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = m[0];
    const name = (tag.match(/\b(?:name|property)\s*=\s*"([^"]*)"/i) || [])[1] || '';
    if (!/^(description|og:title|og:description|twitter:title|twitter:description)$/i.test(name)) continue;
    const content = (tag.match(/\bcontent\s*=\s*"([^"]*)"/i) || [])[1];
    if (content) out.push({ where: `meta ${name}`, text: decode(content) });
  }
  for (const m of html.matchAll(/<img\b[^>]*\balt\s*=\s*"([^"]*)"/gi)) out.push({ where: 'img alt', text: decode(m[1]) });
  return out;
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      if (name === '_astro' || name === '_worker.js') continue;
      yield* walk(p);
    } else if (name.endsWith('.html')) yield p;
  }
}

/**
 * dist 以下の全 HTML を調べる。
 * knownBold(text, idx) は ** が既知の問題に当たるとき、その id を返す。
 */
export function checkDist(distDir, { knownBold } = {}) {
  const findings = [];
  let pages = 0;
  for (const file of walk(distDir)) {
    pages++;
    const html = readFileSync(file, 'utf8');
    const rel = relative(distDir, file).replace(/\\/g, '/');
    const { text, bounds } = visibleText(html);
    for (let i = text.indexOf('**'); i !== -1; i = text.indexOf('**', i + 2)) {
      findings.push({
        file: `dist/${rel}`,
        line: 0,
        rule: 'bold',
        level: 'error',
        known: knownBold?.(text, i) || undefined,
        message: `描画後に生の ** が残っている: ${snippet(text, i)}`,
      });
    }
    for (const f of findJaSpaces(text, { allow: (i, len) => flankingSpace(text, bounds, i, len) })) {
      findings.push({ file: `dist/${rel}`, line: 0, rule: 'ja-space', level: 'error', message: `和文の間に半角スペース(表示テキスト): ${f.context}` });
    }
    for (const a of visibleAttributes(html)) {
      for (let i = a.text.indexOf('**'); i !== -1; i = a.text.indexOf('**', i + 2)) {
        findings.push({
          file: `dist/${rel}`,
          line: 0,
          rule: 'bold',
          level: 'error',
          known: knownBold?.(a.text, i) || undefined,
          message: `生の ** (${a.where}): ${snippet(a.text, i)}`,
        });
      }
      for (const f of findJaSpaces(a.text)) {
        findings.push({ file: `dist/${rel}`, line: 0, rule: 'ja-space', level: 'error', message: `和文の間に半角スペース(${a.where}): ${f.context}` });
      }
    }
  }
  return { findings, pages };
}
