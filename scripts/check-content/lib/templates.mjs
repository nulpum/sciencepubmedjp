// テンプレート(.astro)とソース(.ts/.mjs/.js)の表示テキストから和文スペースを探す。
// 見るもの: テンプレートの文字、属性値、式と frontmatter の中の文字列リテラル。
// 見ないもの: コメント、<script>・<style> の中身。
import { parse } from '@astrojs/compiler';
import ts from 'typescript';
import { findJaSpaces, hasJa, snippet } from './ja-space.mjs';

const INLINE = new Set(['strong', 'b', 'em', 'i', 'a', 'mark', 'small', 'u', 's', 'del', 'ins', 'cite', 'q', 'abbr', 'time', 'sup', 'sub']);
const SKIP = new Set(['script', 'style']);
const BOUNDARY = '￼';

/** JS/TS のコード片から文字列リテラルを集める。[{ text, line }](line はコード片の中の行、1始まり) */
function jsStrings(code, kind = ts.ScriptKind.TS) {
  if (!hasJa(code)) return [];
  const sf = ts.createSourceFile('x.ts', code, ts.ScriptTarget.Latest, true, kind);
  const out = [];
  const visit = (node) => {
    switch (node.kind) {
      case ts.SyntaxKind.StringLiteral:
      case ts.SyntaxKind.NoSubstitutionTemplateLiteral:
      case ts.SyntaxKind.TemplateHead:
      case ts.SyntaxKind.TemplateMiddle:
      case ts.SyntaxKind.TemplateTail:
      case ts.SyntaxKind.JsxText: {
        const text = node.text ?? '';
        if (hasJa(text)) {
          const line = sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
          out.push({ text, line });
        }
        break;
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return out;
}

function report(findings, file, line, text, where) {
  for (const f of findJaSpaces(text)) {
    const nl = (text.slice(0, f.index).match(/\n/g) || []).length;
    findings.push({ file, line: line + nl, rule: 'ja-space', level: 'error', message: `和文の間に半角スペース(${where}): ${f.context}` });
  }
}

export async function checkAstroFile(file, source) {
  const findings = [];
  if (!hasJa(source) && !source.includes('**')) return findings;
  const { ast } = await parse(source, { position: true });

  const visitChildren = (children) => {
    // インライン要素をまたいで文字をつなぐ
    let text = '';
    let marks = []; // { start, line }
    const flush = () => {
      if (text) {
        const lineAt = (i) => {
          let m = marks[0];
          for (const q of marks) if (q.start <= i) m = q;
          return m.line + (text.slice(m.start, i).match(/\n/g) || []).length;
        };
        for (const f of findJaSpaces(text)) {
          findings.push({ file, line: lineAt(f.index), rule: 'ja-space', level: 'error', message: `和文の間に半角スペース(テンプレート): ${f.context}` });
        }
        // テンプレートの文字は markdown として描画されないので、** はそのまま表示される
        for (let i = text.indexOf('**'); i !== -1; i = text.indexOf('**', i + 2)) {
          findings.push({ file, line: lineAt(i), rule: 'bold', level: 'error', message: `テンプレートの文字に生の **: ${snippet(text, i)}` });
        }
      }
      text = '';
      marks = [];
    };
    const addText = (s, line) => {
      marks.push({ start: text.length, line });
      text += s;
    };
    const inlineWalk = (node) => {
      if (node.type === 'text') addText(node.value, node.position?.start.line ?? 1);
      else if (node.type === 'element' && INLINE.has(node.name)) {
        checkAttributes(node);
        for (const c of node.children || []) inlineWalk(c);
      } else {
        addText(BOUNDARY, node.position?.start.line ?? 1);
        visitNode(node);
      }
    };
    for (const c of children || []) inlineWalk(c);
    flush();
  };

  const checkAttributes = (node) => {
    for (const a of node.attributes || []) {
      const line = a.position?.start.line ?? node.position?.start.line ?? 1;
      if (a.kind === 'quoted' || a.kind === 'template-literal') report(findings, file, line, a.value, `属性 ${a.name}`);
      else if (a.kind === 'expression') for (const s of jsStrings(a.value)) report(findings, file, line + s.line - 1, s.text, `属性 ${a.name}`);
    }
  };

  const visitNode = (node) => {
    switch (node.type) {
      case 'frontmatter': {
        const base = node.position?.start.line ?? 1;
        for (const s of jsStrings(node.value)) report(findings, file, base + s.line - 1, s.text, '文字列');
        break;
      }
      case 'comment':
      case 'doctype':
        break;
      case 'expression': {
        // 式の中: 文字列はコードとして、要素は再帰で
        for (const c of node.children || []) {
          if (c.type === 'text') {
            const base = c.position?.start.line ?? 1;
            for (const s of jsStrings(c.value)) report(findings, file, base + s.line - 1, s.text, '式の文字列');
          } else visitNode(c);
        }
        break;
      }
      case 'element':
      case 'component':
      case 'custom-element':
      case 'fragment':
        if (node.type === 'element' && SKIP.has(node.name)) break;
        checkAttributes(node);
        visitChildren(node.children);
        break;
      case 'root':
        visitChildren(node.children);
        break;
      case 'text':
        visitChildren([node]);
        break;
      default:
        if (node.children) visitChildren(node.children);
    }
  };
  visitNode(ast);
  return findings;
}

export function checkScriptFile(file, source) {
  const findings = [];
  const kind = /\.(m?js|cjs)$/.test(file) ? ts.ScriptKind.JS : /\.tsx$/.test(file) ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  for (const s of jsStrings(source, kind)) report(findings, file, s.line, s.text, '文字列');
  return findings;
}
