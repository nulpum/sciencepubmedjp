#!/usr/bin/env node
// 記事の公開前チェック。
//
//   npm run check:content                      全記事・全テンプレートを確かめる
//   npm run check:content -- --changed <ref>   <ref> から HEAD までに変わったファイルだけ
//   npm run check:content -- --files-from a.txt   一覧(1行1パス)のファイルだけ
//   npm run check:content -- src/content/ja/biology/x.md   指定したファイルだけ
//   npm run check:content -- --dist-only       ビルド済みの dist の HTML だけ
//
// その他: --dist[=dir] で dist も合わせて調べる / --no-ids で論文番号の照会をしない /
//         --no-templates でテンプレートを見ない
//
// 調べる内容:
//   1. 太字崩れ: 描画後の本文と表示される frontmatter に生の ** が残っていないか
//   2. 和文スペース: 和文どうしの間の半角スペース(本文・表示される frontmatter・テンプレート)
//   3. 論文番号: PMID・arXiv ID・DOI が実在するか、リンクの文字と行き先が同じ論文か、
//      frontmatter の題名・年と取得した題名・年が大きく違わないか
// エラーが1件でもあれば終了コード1。警告だけなら0。
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  CONTENT_DIR,
  TEMPLATE_DIRS,
  TEMPLATE_EXT,
  DISPLAY_FIELDS,
  TITLE_SIMILARITY_MIN,
  YEAR_TOLERANCE,
  KNOWN_ISSUES,
  knownIssueFor,
} from './config.mjs';
import { findJaSpaces, snippet } from './lib/ja-space.mjs';
import { splitFrontmatter, readFrontmatter, bodyTextBlocks } from './lib/markdown.mjs';
import { checkAstroFile, checkScriptFile } from './lib/templates.mjs';
import { checkDist } from './lib/dist.mjs';
import { stripEditorNoteLabel } from '../../src/lib/editor-note.mjs';
import {
  extractMentions,
  normalizeArxiv,
  normalizeDoi,
  titleSimilarity,
  lookupPubmed,
  lookupArxiv,
  lookupDois,
} from './lib/ids.mjs';

// ---------- 引数 ----------

const argv = process.argv.slice(2);
const opts = { files: [], changed: null, filesFrom: null, dist: null, distOnly: false, ids: true, templates: true, all: false };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--all') opts.all = true;
  else if (a === '--changed') opts.changed = argv[++i];
  else if (a.startsWith('--changed=')) opts.changed = a.slice(10);
  else if (a === '--files-from') opts.filesFrom = argv[++i];
  else if (a.startsWith('--files-from=')) opts.filesFrom = a.slice(13);
  else if (a === '--dist') opts.dist = 'dist';
  else if (a.startsWith('--dist=')) opts.dist = a.slice(7);
  else if (a === '--dist-only') {
    opts.distOnly = true;
    opts.dist ??= 'dist';
  } else if (a === '--no-ids') opts.ids = false;
  else if (a === '--no-templates') opts.templates = false;
  else if (a === '-h' || a === '--help') {
    console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 20).join('\n'));
    process.exit(0);
  } else if (a.startsWith('--')) {
    console.error(`不明なオプション: ${a}`);
    process.exit(2);
  } else opts.files.push(a);
}

const toPosix = (p) => p.replace(/\\/g, '/').replace(/^\.\//, '');

function listFiles(dir, re) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = `${dir}/${name}`;
    if (statSync(p).isDirectory()) out.push(...listFiles(p, re));
    else if (re.test(name)) out.push(p);
  }
  return out;
}

const isContent = (f) => f.startsWith(`${CONTENT_DIR}/`) && /\.mdx?$/.test(f);
const isTemplate = (f) => TEMPLATE_DIRS.some((d) => f.startsWith(`${d}/`)) && TEMPLATE_EXT.test(f);

function changedFiles(ref) {
  const range = ref.includes('..') ? ref : `${ref}...HEAD`;
  try {
    const out = execFileSync('git', ['diff', '--name-only', '--diff-filter=ACMR', range], { encoding: 'utf8' });
    return out.split('\n').map((s) => s.trim()).filter(Boolean);
  } catch (e) {
    console.warn(`::warning::git diff ${range} に失敗したので全件を確かめる(${String(e.message).split('\n')[0]})`);
    return null;
  }
}

let selected = null; // null = 全件
if (opts.changed && !opts.all) {
  selected = changedFiles(opts.changed);
  // チェックの規則そのものが変わったときは全件を確かめ直す
  if (selected && selected.some((f) => f.startsWith('scripts/check-content/') || f === '.github/workflows/content-check.yml')) {
    console.log('チェックの規則が変わったので全件を確かめる');
    selected = null;
  }
}
if (opts.filesFrom && !opts.all) {
  const list = readFileSync(opts.filesFrom, 'utf8').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  selected = [...(selected || []), ...list];
}
if (opts.files.length && !opts.all) selected = [...(selected || []), ...opts.files];

let contentFiles = [];
let templateFiles = [];
if (!opts.distOnly) {
  if (selected === null) {
    contentFiles = listFiles(CONTENT_DIR, /\.mdx?$/);
    templateFiles = opts.templates ? TEMPLATE_DIRS.flatMap((d) => listFiles(d, TEMPLATE_EXT)) : [];
  } else {
    const uniq = [...new Set(selected.map(toPosix))].filter((f) => existsSync(f));
    contentFiles = uniq.filter(isContent);
    templateFiles = opts.templates ? uniq.filter(isTemplate) : [];
  }
}

// ---------- 記録 ----------

const findings = [];
const add = (f) => findings.push(f);

// ---------- 記事 ----------

const mentions = []; // { file, kind, id, line, expectTitle?, expectYear?, where }

function checkArticle(file) {
  const raw = readFileSync(file, 'utf8');
  const { fmText, body, bodyLine } = splitFrontmatter(raw);
  let data = {};
  if (fmText) {
    const fm = readFrontmatter(fmText);
    data = fm.data || {};
    for (const e of fm.errors) add({ file, line: 1, rule: 'frontmatter', level: 'error', message: `frontmatter を読めない: ${e}` });
    for (const s of fm.scalars) {
      if (!DISPLAY_FIELDS.has(s.path) || typeof s.value !== 'string') continue;
      // editor_note の先頭の見出し(**Editor's note:** など)は、テンプレートが外して表示する
      const v = s.path === 'editor_note' ? stripEditorNoteLabel(s.value) : s.value;
      for (let i = v.indexOf('**'); i !== -1; i = v.indexOf('**', i + 2)) {
        add({
          file,
          line: s.line,
          rule: 'bold',
          level: 'error',
          message: `${s.path} に生の **(frontmatter は装飾されずにそのまま表示される): ${snippet(v, i)}`,
        });
      }
      for (const f of findJaSpaces(v)) {
        add({ file, line: s.line, rule: 'ja-space', level: 'error', message: `和文の間に半角スペース(${s.path}): ${f.context}` });
      }
    }
  }

  for (const b of bodyTextBlocks(body, bodyLine)) {
    for (let i = b.text.indexOf('**'); i !== -1; i = b.text.indexOf('**', i + 2)) {
      add({ file, line: b.lineAt(i), rule: 'bold', level: 'error', message: `描画後に生の ** が残っている: ${snippet(b.text, i)}` });
    }
    for (const f of findJaSpaces(b.text, { allow: b.allow })) {
      add({ file, line: b.lineAt(f.index), rule: 'ja-space', level: 'error', message: `和文の間に半角スペース(本文): ${f.context}` });
    }
  }

  if (!opts.ids) return;

  // frontmatter の論文番号
  const fmLine = (value) => {
    const i = raw.indexOf(String(value));
    return i < 0 ? 1 : raw.slice(0, i).split('\n').length;
  };
  if (data.pmid !== undefined) {
    const p = String(data.pmid).trim();
    if (!/^\d{1,9}$/.test(p)) add({ file, line: fmLine(p), rule: 'id-format', level: 'error', message: `pmid の書式が不正: ${p}` });
    else {
      mentions.push({ file, kind: 'pmid', id: p, line: fmLine(p), expectYear: data.year, expectJournal: data.journal, where: 'frontmatter pmid' });
      const su = String(data.source_url || '').match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/);
      if (su && su[1] !== p) add({ file, line: fmLine(data.source_url), rule: 'id-mismatch', level: 'error', message: `source_url の PMID(${su[1]})が pmid(${p})と違う` });
    }
  }
  for (const r of Array.isArray(data.references) ? data.references : []) {
    if (!r || typeof r !== 'object') continue;
    const base = { file, expectTitle: r.title, expectYear: r.year, where: 'references' };
    if (r.pmid !== undefined && r.pmid !== null && r.pmid !== '') {
      const p = String(r.pmid).trim();
      if (!/^\d{1,9}$/.test(p)) add({ file, line: fmLine(p), rule: 'id-format', level: 'error', message: `references の pmid の書式が不正: ${p}` });
      else mentions.push({ ...base, kind: 'pmid', id: p, line: fmLine(p) });
    }
    if (r.doi) mentions.push({ ...base, kind: 'doi', id: normalizeDoi(String(r.doi)), line: fmLine(r.doi) });
    if (r.arxiv_id) {
      const a = normalizeArxiv(String(r.arxiv_id));
      mentions.push({ ...base, kind: 'arxiv', id: a, line: fmLine(r.arxiv_id) });
      const um = String(r.url || '').match(/arxiv\.org\/(?:abs|pdf|html)\/([^?#\s]+?)(?:\.pdf)?$/i);
      if (um && normalizeArxiv(um[1]) !== a) {
        add({ file, line: fmLine(r.url), rule: 'id-mismatch', level: 'error', message: `references の url(${um[1]})が arxiv_id(${a})と違う` });
      }
    }
  }

  // 本文と frontmatter 全体に書かれた論文番号
  for (const m of extractMentions(raw)) mentions.push({ file, ...m, where: '本文' });

  // リンクの文字と行き先が別の論文を指していないか: [PMID 1](…/2/)、[arXiv:1](…/abs/2)
  for (const m of raw.matchAll(/\[([^\]\n]{1,200})\]\(([^)\s]+)\)/g)) {
    const t = extractMentions(m[1]);
    const h = extractMentions(m[2]);
    for (const kind of ['pmid', 'arxiv', 'doi']) {
      const ti = new Set(t.filter((x) => x.kind === kind).map((x) => x.id.toLowerCase()));
      const hi = new Set(h.filter((x) => x.kind === kind).map((x) => x.id.toLowerCase()));
      if (!ti.size || !hi.size) continue;
      if (![...ti].some((x) => hi.has(x))) {
        const line = raw.slice(0, m.index).split('\n').length;
        add({ file, line, rule: 'id-mismatch', level: 'error', message: `リンクの文字(${[...ti].join(',')})と行き先(${[...hi].join(',')})が違う論文を指している` });
      }
    }
  }
}

// ---------- 論文番号の照会 ----------

async function verifyMentions() {
  const by = { pmid: new Set(), arxiv: new Set(), doi: new Set() };
  for (const m of mentions) by[m.kind].add(m.kind === 'doi' ? m.id.toLowerCase() : m.id);
  const res = { pmid: new Map(), arxiv: new Map(), doi: new Map() };
  const failed = {};
  const run = async (kind, fn) => {
    if (!by[kind].size) return;
    try {
      res[kind] = await fn([...by[kind]]);
    } catch (e) {
      failed[kind] = e.message;
    }
  };
  await Promise.all([run('pmid', lookupPubmed), run('arxiv', lookupArxiv), run('doi', lookupDois)]);
  console.log(`論文番号: PMID ${by.pmid.size}件、arXiv ${by.arxiv.size}件、DOI ${by.doi.size}件を照会`);

  const seen = new Set();
  const label = { pmid: 'PMID', arxiv: 'arXiv', doi: 'DOI' };
  for (const m of mentions) {
    const key = m.kind === 'doi' ? m.id.toLowerCase() : m.id;
    if (failed[m.kind]) {
      const k = `fail:${m.file}:${m.kind}`;
      if (!seen.has(k)) {
        seen.add(k);
        add({ file: m.file, line: m.line, rule: 'id-unverified', level: 'error', message: `${label[m.kind]} を照会できなかった(通信の失敗): ${failed[m.kind]}` });
      }
      continue;
    }
    const info = res[m.kind].get(key);
    const dedupe = `${m.file}:${m.kind}:${key}:${m.expectTitle ? 'ref' : m.where}`;
    if (info === null) {
      const k = `${m.file}:${m.kind}:${key}`;
      if (seen.has(k)) continue;
      seen.add(k);
      add({ file: m.file, line: m.line, rule: 'id-missing', level: 'error', message: `${label[m.kind]} ${m.id} は存在しない(${m.where})` });
      continue;
    }
    if (!info || seen.has(dedupe)) continue;
    seen.add(dedupe);
    if (m.expectTitle && info.title) {
      const sim = titleSimilarity(m.expectTitle, info.title);
      if (sim !== null && sim < TITLE_SIMILARITY_MIN) {
        add({
          file: m.file,
          line: m.line,
          rule: 'title-mismatch',
          level: 'warning',
          message: `${label[m.kind]} ${m.id} の題名が frontmatter と大きく違う(一致度 ${sim.toFixed(2)})。frontmatter「${m.expectTitle}」/ 取得「${info.title}」`,
        });
      }
    }
    if (m.expectYear && info.year && Math.abs(Number(m.expectYear) - info.year) > YEAR_TOLERANCE) {
      add({ file: m.file, line: m.line, rule: 'year-mismatch', level: 'warning', message: `${label[m.kind]} ${m.id} の年が frontmatter(${m.expectYear})と取得(${info.year})で違う` });
    }
    if (m.expectJournal && info.journal) {
      const sim = titleSimilarity(m.expectJournal, info.journal);
      if (sim !== null && sim < TITLE_SIMILARITY_MIN) {
        add({ file: m.file, line: m.line, rule: 'journal-mismatch', level: 'warning', message: `PMID ${m.id} の雑誌名が frontmatter「${m.expectJournal}」と取得「${info.journal}」で違う` });
      }
    }
  }
}

// ---------- 実行 ----------

const started = Date.now();
for (const f of contentFiles) {
  try {
    checkArticle(f);
  } catch (e) {
    add({ file: f, line: 1, rule: 'internal', level: 'error', message: `調べる途中で失敗: ${e.message}` });
  }
}
for (const f of templateFiles) {
  try {
    const src = readFileSync(f, 'utf8');
    const r = f.endsWith('.astro') ? await checkAstroFile(f, src) : checkScriptFile(f, src);
    findings.push(...r);
  } catch (e) {
    add({ file: f, line: 1, rule: 'internal', level: 'error', message: `調べる途中で失敗: ${e.message}` });
  }
}
if (opts.ids && mentions.length) await verifyMentions();

let distPages = 0;
if (opts.dist) {
  if (!existsSync(opts.dist)) {
    add({ file: opts.dist, line: 0, rule: 'internal', level: 'error', message: `${opts.dist} が無い。先に npm run build を実行する` });
  } else {
    const r = checkDist(opts.dist);
    distPages = r.pages;
    findings.push(...r.findings);
  }
}

// ---------- 出力 ----------

// 既知の問題は警告にする
const knownCount = new Map(KNOWN_ISSUES.map((k) => [k.id, { n: 0, files: new Set() }]));
for (const f of findings) {
  const k = knownIssueFor(f);
  if (!k) continue;
  f.known = k;
  f.level = 'warning';
  knownCount.get(k).n++;
  knownCount.get(k).files.add(f.file);
}

const errors = findings.filter((f) => f.level === 'error');
const warnings = findings.filter((f) => f.level === 'warning');
const known = warnings.filter((f) => f.known);
const otherWarnings = warnings.filter((f) => !f.known);
const inGha = process.env.GITHUB_ACTIONS === 'true';
const esc = (s) => String(s).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');

findings.sort((a, b) => (a.level === b.level ? 0 : a.level === 'error' ? -1 : 1) || a.file.localeCompare(b.file) || a.line - b.line);
let annotated = 0;
for (const f of findings) {
  if (f.known) continue;
  const loc = f.line ? `${f.file}:${f.line}` : f.file;
  console.log(`${f.level === 'error' ? 'エラー' : '警告'}  ${loc}  [${f.rule}] ${f.message}`);
  if (inGha && annotated < 50) {
    annotated++;
    const lineArg = f.line ? `,line=${f.line}` : '';
    console.log(`::${f.level} file=${f.file}${lineArg},title=${f.rule}::${esc(f.message)}`);
  }
}
// 既知の問題は件数だけ。全件を調べた範囲で見つからなかったものは、消してよいと知らせる
const covered = new Set();
if (!opts.distOnly && selected === null) covered.add('source');
if (opts.dist && distPages) covered.add('dist');
const knownLines = [];
for (const k of KNOWN_ISSUES) {
  const c = knownCount.get(k.id);
  if (c.n) {
    knownLines.push(`既知の問題 ${k.id}「${k.label}」: ${c.n}件(${c.files.size}ファイル)。例: ${[...c.files].slice(0, 2).join(', ')}`);
  } else if (k.where.some((w) => covered.has(w))) {
    knownLines.push(`既知の問題 ${k.id}「${k.label}」は見つからなくなった。scripts/check-content/config.mjs から消してよい`);
  }
}
for (const l of knownLines) console.log(`警告  ${l}`);

const scope = opts.distOnly
  ? `dist ${distPages}ページ`
  : `記事 ${contentFiles.length}本、テンプレート ${templateFiles.length}本${opts.dist ? `、dist ${distPages}ページ` : ''}${selected === null ? '(全件)' : '(変更分)'}`;
const summary = `確認: ${scope}。エラー ${errors.length}件、警告 ${warnings.length}件(うち既知の問題 ${known.length}件)。${((Date.now() - started) / 1000).toFixed(1)}秒`;
console.log(summary);

if (inGha && process.env.GITHUB_STEP_SUMMARY) {
  const lines = [`### 記事の公開前チェック`, '', summary, '', ...knownLines.map((l) => `- ${l}`), ''];
  const rows = [...errors, ...otherWarnings].slice(0, 200);
  if (rows.length) {
    lines.push('| 種別 | 場所 | 規則 | 内容 |', '|---|---|---|---|');
    for (const f of rows) {
      lines.push(`| ${f.level === 'error' ? 'エラー' : '警告'} | ${f.line ? `${f.file}:${f.line}` : f.file} | ${f.rule} | ${f.message.replace(/\|/g, '\\|')} |`);
    }
  }
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
}

process.exitCode = errors.length ? 1 : 0;
