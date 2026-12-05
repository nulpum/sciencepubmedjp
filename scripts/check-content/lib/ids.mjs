// 論文番号(PMID・arXiv ID・DOI)の取り出しと、実在・題名の照合。
// 外部への問い合わせには個人や運営元を示す情報を付けない(tool=content-audit のみ)。

const UA = 'content-audit/1.0';
const EUTILS = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi';
const ARXIV = 'https://export.arxiv.org/api/query';
const CROSSREF = 'https://api.crossref.org/works/';

const ARXIV_NEW = String.raw`\d{4}\.\d{4,5}(?:v\d+)?`;
const ARXIV_OLD = String.raw`[a-z][a-z-]*(?:\.[A-Z]{2})?\/\d{7}(?:v\d+)?`;
const ARXIV_ID = `(?:${ARXIV_NEW}|${ARXIV_OLD})`;

// 「arXiv:2401.04773、2509.01667」のような並びも拾う
const ARXIV_LABEL_RE = new RegExp(String.raw`arXiv\s*[:：]?\s*(${ARXIV_ID}(?:\s*[、,，/]\s*${ARXIV_NEW})*)`, 'gi');
const ARXIV_URL_RE = new RegExp(String.raw`arxiv\.org\/(?:abs|pdf|html)\/(${ARXIV_ID})`, 'gi');
// 「PMID 123」「PMID: 123」「PMID [123](…)」「PMID 28700715, 41342306」「PMIDs 1, 2」
const PMID_RE = /PMIDs?\s*[:：]?\s*\[?\s*(\d{1,9})((?:\]\([^)]*\))?(?:\s*(?:[,、，;]|and)\s*(?:PMID\s*[:：]?\s*)?\[?\d{5,9}\]?(?:\([^)]*\))?)*)/g;
const PUBMED_URL_RE = /(?:pubmed\.ncbi\.nlm\.nih\.gov|ncbi\.nlm\.nih\.gov\/pubmed)\/(\d{1,9})/g;
// DOI。ASCII の範囲だけを取り、括弧は対になっているものだけ含める
// (10.1016/S0140-6736(20)30183-5 など)。直後の和文や「](」「)」で止まる
const DOI_RE = /\b10\.\d{4,9}\/(?:[A-Za-z0-9\-._;:/*+!$&=@~^|]|\([A-Za-z0-9\-._;:/*+!$&=@~^|]*\))+/g;

function lineOf(text, idx) {
  let n = 1;
  for (let i = text.indexOf('\n'); i !== -1 && i < idx; i = text.indexOf('\n', i + 1)) n++;
  return n;
}

export function normalizeDoi(d) {
  let s = d.trim();
  try {
    if (/%[0-9a-f]{2}/i.test(s)) s = decodeURIComponent(s);
  } catch {}
  s = s.replace(/[.,;:]+$/, '');
  return s;
}

export function normalizeArxiv(a) {
  return a.trim().replace(/v\d+$/, '');
}

/**
 * ファイルの全文から論文番号の言及を集める。
 * 戻り値: [{ kind, id, line }]
 */
export function extractMentions(raw) {
  const out = [];
  for (const m of raw.matchAll(PMID_RE)) {
    const line = lineOf(raw, m.index);
    out.push({ kind: 'pmid', id: m[1], line });
    for (const n of (m[2] || '').replace(/\([^)]*\)/g, '').matchAll(/\d{5,9}/g)) out.push({ kind: 'pmid', id: n[0], line });
  }
  for (const m of raw.matchAll(PUBMED_URL_RE)) out.push({ kind: 'pmid', id: m[1], line: lineOf(raw, m.index) });
  for (const m of raw.matchAll(ARXIV_LABEL_RE)) {
    const line = lineOf(raw, m.index);
    for (const id of m[1].split(/\s*[、,，/]\s*/)) {
      if (id) out.push({ kind: 'arxiv', id: normalizeArxiv(id), line });
    }
  }
  for (const m of raw.matchAll(ARXIV_URL_RE)) out.push({ kind: 'arxiv', id: normalizeArxiv(m[1]), line: lineOf(raw, m.index) });
  for (const m of raw.matchAll(DOI_RE)) {
    // arXiv の DOI(10.48550/arXiv.xxxx)はそのまま DOI として確かめる
    out.push({ kind: 'doi', id: normalizeDoi(m[0]), line: lineOf(raw, m.index) });
  }
  return out;
}

// ---------- 題名の比較 ----------

function tokens(s) {
  return new Set(
    String(s)
      .normalize('NFKC')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\$[^$]*\$/g, ' ')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .split(' ')
      .filter((t) => t.length >= 2),
  );
}

/** 0〜1。短いほうの語がどれだけ長いほうに含まれるか。和文の題名は比べない(null)。 */
export function titleSimilarity(a, b) {
  if (/[぀-ヿ一-鿿]/.test(a) || /[぀-ヿ一-鿿]/.test(b)) return null;
  const A = tokens(a);
  const B = tokens(b);
  if (!A.size || !B.size) return null;
  let hit = 0;
  for (const t of A) if (B.has(t)) hit++;
  return hit / Math.min(A.size, B.size);
}

// ---------- 通信 ----------

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function makeThrottle(minIntervalMs) {
  let last = 0;
  return async () => {
    const wait = last + minIntervalMs - Date.now();
    if (wait > 0) await sleep(wait);
    last = Date.now();
  };
}
// NCBI は API キーなしで毎秒3回まで。余裕を見て 0.4 秒おき
const ncbiThrottle = makeThrottle(400);
// arXiv は3秒に1回を求めている
const arxivThrottle = makeThrottle(3100);
const crossrefThrottle = makeThrottle(250);
// API が混んでいるときに使う arxiv.org/abs/<id> への HEAD
const arxivAbsThrottle = makeThrottle(1000);

async function fetchRetry(url, init, throttle, { tries = 4, okStatuses = [], backoffMs = 1500 } = {}) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    await throttle();
    try {
      const res = await fetch(url, {
        ...init,
        headers: { 'User-Agent': UA, ...(init?.headers || {}) },
        signal: AbortSignal.timeout(30000),
      });
      if (res.ok || okStatuses.includes(res.status)) return res;
      if (res.status === 429 || res.status >= 500) {
        lastErr = new Error(`HTTP ${res.status}`);
        // Retry-After(秒)があれば従う。長すぎる待ちは60秒で打ち切る
        const ra = Number(res.headers.get('retry-after'));
        const wait = Math.min(60000, Math.max(Number.isFinite(ra) ? ra * 1000 : 0, backoffMs * 2 ** i));
        if (i < tries - 1) await sleep(wait);
        continue;
      }
      return res;
    } catch (e) {
      lastErr = e;
      if (i < tries - 1) await sleep(backoffMs * 2 ** i);
    }
  }
  throw lastErr || new Error('fetch failed');
}

/** PMID の一覧を esummary でまとめて引く。Map<pmid, {title, year, journal} | null(存在しない)> */
export async function lookupPubmed(pmids) {
  const result = new Map();
  const list = [...new Set(pmids)];
  for (let i = 0; i < list.length; i += 200) {
    const batch = list.slice(i, i + 200);
    const body = new URLSearchParams({ db: 'pubmed', retmode: 'json', tool: 'content-audit', id: batch.join(',') });
    const res = await fetchRetry(EUTILS, { method: 'POST', body }, ncbiThrottle);
    if (!res.ok) throw new Error(`esummary HTTP ${res.status}`);
    const json = await res.json();
    if (!json.result) throw new Error(`esummary の応答が不正: ${JSON.stringify(json).slice(0, 200)}`);
    for (const id of batch) {
      const r = json.result[id];
      if (!r || r.error) result.set(id, null);
      else {
        const year = parseInt(String(r.pubdate || r.epubdate || '').slice(0, 4), 10) || null;
        result.set(id, { title: r.title || '', year, journal: r.fulljournalname || r.source || '' });
      }
    }
  }
  return result;
}

function xmlText(s) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

/** arXiv ID をまとめて引く。Map<id, {title, year} | null>。API が使えなければ abs ページで実在だけ確かめる */
export async function lookupArxiv(ids) {
  try {
    return await lookupArxivApi(ids);
  } catch (e) {
    console.warn(`arXiv API が使えない(${e.message})ので、arxiv.org/abs で実在だけ確かめる`);
    const result = new Map();
    for (const id of new Set(ids)) {
      const res = await fetchRetry(`https://arxiv.org/abs/${id}`, { method: 'HEAD' }, arxivAbsThrottle, { okStatuses: [404], backoffMs: 3000 });
      if (res.ok) result.set(id, { title: null, year: null });
      else if (res.status === 404) result.set(id, null);
      else throw new Error(`arxiv.org/abs HTTP ${res.status} (${id})`);
    }
    return result;
  }
}

async function lookupArxivApi(ids) {
  const result = new Map();
  const list = [...new Set(ids)];
  for (let i = 0; i < list.length; i += 50) {
    const batch = list.slice(i, i + 50);
    const url = `${ARXIV}?id_list=${batch.map(encodeURIComponent).join(',')}&max_results=${batch.length + 5}`;
    const res = await fetchRetry(url, {}, arxivThrottle, { tries: 3, backoffMs: 5000 });
    const xml = await res.text();
    if (!res.ok) {
      // 書式の誤った ID が混ざると 400 になる。1件ずつ引き直す
      if (res.status === 400 && batch.length > 1) {
        for (const id of batch) {
          const one = await lookupArxivApi([id]);
          result.set(id, one.get(id) ?? null);
        }
        continue;
      }
      if (res.status === 400) {
        result.set(batch[0], null);
        continue;
      }
      throw new Error(`arXiv HTTP ${res.status}`);
    }
    const found = new Map();
    for (const e of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
      const idm = e[1].match(/<id>\s*https?:\/\/arxiv\.org\/abs\/([^<\s]+?)\s*<\/id>/);
      if (!idm) continue; // エラー用の entry
      const tm = e[1].match(/<title>([\s\S]*?)<\/title>/);
      const pm = e[1].match(/<published>(\d{4})/);
      found.set(normalizeArxiv(idm[1]), { title: tm ? xmlText(tm[1]) : '', year: pm ? Number(pm[1]) : null });
    }
    for (const id of batch) result.set(id, found.get(id) ?? null);
  }
  return result;
}

/** DOI を Crossref で引き、無ければ doi.org への HEAD で実在だけ確かめる。Map<doi, {title, year} | null> */
export async function lookupDois(dois) {
  const result = new Map();
  for (const doi of new Set(dois)) {
    const res = await fetchRetry(CROSSREF + encodeURIComponent(doi), {}, crossrefThrottle, { okStatuses: [404] });
    if (res.ok) {
      const json = await res.json();
      const msg = json.message || {};
      const dp = (msg.issued || msg['published-print'] || msg['published-online'] || {})['date-parts'];
      result.set(doi, { title: (msg.title || [])[0] || '', year: dp?.[0]?.[0] || null });
      continue;
    }
    if (res.status !== 404) throw new Error(`Crossref HTTP ${res.status} (${doi})`);
    // Crossref に無い DOI(APS の新形式など)は doi.org で登録の有無を見る
    const head = await fetchRetry(
      'https://doi.org/' + doi.split('/').map(encodeURIComponent).join('/'),
      { method: 'HEAD', redirect: 'manual' },
      crossrefThrottle,
      { okStatuses: [301, 302, 303, 307, 308, 404] },
    );
    if (head.status >= 300 && head.status < 400) result.set(doi, { title: null, year: null });
    else result.set(doi, null);
  }
  return result;
}
