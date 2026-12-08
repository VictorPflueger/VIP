// The checks behind history/dsai-2026-12/GATES.md: the Data science & AI tab. Run from the site's folder:
//   node history/dsai-2026-12/check-dsai.mjs <gate>
// Each gate prints "GATE <name> OK" only when every assertion passed, and exits 1 with its problems otherwise.
// It needs a ViciDesign clone in VICI_DIR (or ../ViciDesign) and Playwright from npm's global folder or
// PLAYWRIGHT_MODULE.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();
const HERE = join(ROOT, 'history/dsai-2026-12');
const VICI = resolve(process.env.VICI_DIR || '../ViciDesign');
const ALL_PAGES = ['index.html', 'prototypes.html', 'articles.html', 'data-science-ai.html', 'topic.html'];
const KINDS = ['bars', 'matrix', 'timeline', 'flow', 'tokens', 'scatter', 'table'];
const problems = [];
const fail = (msg) => problems.push(msg);
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

/* ---- the data, read as the browser reads it --------------------------------------------------- */

function loadTree() {
  const ctx = { window: {} };
  vm.runInNewContext(read('data/topics.js'), ctx);
  return ctx.window.VIP_TOPICS;
}
function loadBodies() {
  const out = {};
  for (const f of readdirSync(join(ROOT, 'data/topics')).filter((f) => f.endsWith('.js'))) {
    const ctx = { window: {} };
    ctx.window.VIP_TOPIC = (b) => { out[f.replace(/\.js$/, '')] = b; };
    vm.runInNewContext(read(`data/topics/${f}`), ctx);
  }
  return out;
}
function depthOf(byId, n) { let d = 1; for (let p = n.parent; p; p = byId[p]?.parent) { d++; if (d > 10) break; } return d; }

/* A name folded for matching: lower case, & as and, British and American spellings alike, no plural s. */
const fold = (s) => s.toLowerCase().replace(/&/g, ' and ').replace(/\bvs\b/g, ' ')
  .replace(/is(ation|ing|e|ed)\b/g, 'iz$1').replace(/[^a-z0-9@]+/g, ' ').trim()
  .split(' ').map((w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w)).join(' ');
/* Victor's typos in his list, each with the node he meant. */
const MEANT = { 'Time To First Tokem': 'time-to-first-token', 'Fine-tunin with LoRA': 'lora', 'Prompt Chaching': 'prompt-caching', 'CleanCode': 'clean-code', 'TypeHints': 'type-hints' };

function nameIndex(list) {
  const idx = new Map();
  for (const n of list) for (const name of [n.title, n.abbr, n.abbr && `${n.title} (${n.abbr})`, ...(n.aka || [])].filter(Boolean)) {
    const k = fold(name);
    if (!idx.has(k)) idx.set(k, n.id);
  }
  return idx;
}
function coverage(file) {
  const list = loadTree();
  const ids = new Set(list.map((n) => n.id));
  const idx = nameIndex(list);
  const items = read(file).split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  if (items.length < 10) fail(`${file} holds only ${items.length} items`);
  const unmatched = [];
  for (const it of items) {
    const id = MEANT[it] || idx.get(fold(it));
    if (!id || !ids.has(id)) unmatched.push(it);
  }
  unmatched.forEach((u) => fail(`${file}: "${u}" maps to no topic`));
  return { items, list };
}

/* ---- the browser ------------------------------------------------------------------------------- */

function playwright() {
  const mod = process.env.PLAYWRIGHT_MODULE || `${execSync('npm root -g').toString().trim()}/playwright`;
  return createRequire(import.meta.url)(mod);
}
function topicUrls() {
  return ['data-science-ai.html', ...Object.keys(loadBodies()).map((id) => `topic.html?t=${id}`)];
}
async function withUrls(urls, fn, { sizes = [[1280, 720]], themes = ['light'], reducedMotion = 'no-preference' } = {}) {
  const { chromium } = playwright();
  const browser = await chromium.launch();
  try {
    for (const theme of themes) for (const [w, h] of sizes) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: theme, reducedMotion });
      await ctx.addInitScript((t) => { try { localStorage.setItem('vc-theme', t); } catch (e) {} }, theme);
      for (const u of urls) {
        const page = await ctx.newPage();
        const log = { console: [], requests: [], errors: [] };
        page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) log.console.push(`${m.type()}: ${m.text()}`); });
        page.on('pageerror', (e) => log.errors.push(String(e)));
        page.on('request', (r) => log.requests.push(r.url()));
        await page.goto(`file://${join(ROOT, u)}`, { waitUntil: 'load' });
        await page.waitForTimeout(300);
        await fn({ page, u, w, h, theme, log, at: `${u} ${w}×${h} ${theme}` });
        await page.close();
      }
      await ctx.close();
    }
  } finally { await browser.close(); }
}
const stripHtml = (html) => html.replace(/<!--[\s\S]*?-->/g, '').replace(/<script\b(?![^>]*application\/ld\+json)[\s\S]*?<\/script>/gi, '');

/* ---- the gates --------------------------------------------------------------------------------- */

const gates = {
  taxonomy() {
    const list = loadTree();
    if (!Array.isArray(list) || list.length < 50) { fail('data/topics.js holds no list of topics'); return; }
    const byId = {};
    const titles = new Map();
    for (const n of list) {
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(n.id || '')) fail(`id "${n.id}" is not lower case with hyphens`);
      if (byId[n.id]) fail(`id "${n.id}" is used twice`);
      byId[n.id] = n;
      if (typeof n.title !== 'string' || !n.title.trim()) fail(`${n.id} has no title`);
      const t = fold(n.title);
      if (titles.has(t)) fail(`${n.id} and ${titles.get(t)} have the same title`);
      titles.set(t, n.id);
      if (!n.name && /^[a-z]/.test(n.title)) fail(`${n.id}: "${n.title}" starts in lower case but is not marked as a name`);
    }
    let deepest = 0;
    for (const n of list) {
      if (n.parent && !byId[n.parent]) fail(`${n.id} names the parent "${n.parent}", which is not in the list`);
      const d = depthOf(byId, n);
      deepest = Math.max(deepest, d);
      if (d > 4) fail(`${n.id} sits on level ${d}`);
      if (n.parent && list.indexOf(byId[n.parent]) > list.indexOf(n)) fail(`${n.id} comes before its parent ${n.parent}`);
    }
    const areas = list.filter((n) => !n.parent);
    if (areas.length !== 7) fail(`${areas.length} areas instead of 7`);
    if (deepest !== 4) fail(`the deepest topic is on level ${deepest}, not 4`);
    for (const a of areas) if (!a.summary) fail(`area ${a.id} has no summary`);
    for (const f of list.filter((n) => n.parent && !byId[n.parent].parent)) if (!f.summary) fail(`field ${f.id} has no summary`);
    console.log(`${list.length} nodes, ${areas.length} areas, deepest level ${deepest}`);
  },

  'coverage-list'() {
    const { items } = coverage('history/dsai-2026-12/victor-list.txt');
    if (items.length !== 72) fail(`victor-list.txt holds ${items.length} lines, not the 72 Victor typed`);
    if (items.filter((i) => i === 'Data Visualization').length !== 2) fail('the doubled "Data Visualization" is not in the list twice');
  },

  'coverage-screens'() { coverage('history/dsai-2026-12/screens-list.txt'); },

  explanation() {
    const list = loadTree();
    const byId = Object.fromEntries(list.map((n) => [n.id, n]));
    const bodies = loadBodies();
    const kinds = new Set();
    for (const [file, b] of Object.entries(bodies)) {
      const at = `data/topics/${file}.js`;
      if (!b) { fail(`${at} does not call VIP_TOPIC`); continue; }
      if (b.id !== file) fail(`${at} has the id ${b.id}`);
      if (!byId[b.id]) fail(`${at} is not in data/topics.js`);
      else if (byId[b.id].explained !== true) fail(`${at} exists but data/topics.js does not mark ${b.id} explained`);
      for (const k of ['oneLine', 'picture', 'matters']) if (typeof b[k] !== 'string' || b[k].length < 40) fail(`${at}: ${k} is missing or too short`);
      if (!/\[\[.+?\]\]/.test(b.oneLine || '')) fail(`${at}: the one sentence has no [[point]]`);
      if (!Array.isArray(b.steps) || b.steps.length < 3 || b.steps.length > 5) fail(`${at}: needs 3 to 5 steps`);
      if (!Array.isArray(b.watchOut) || !b.watchOut.length) fail(`${at}: needs watchOut`);
      const x = b.exhibit || {};
      if (!KINDS.includes(x.kind)) fail(`${at}: exhibit kind ${x.kind} is not one of ${KINDS}`);
      kinds.add(x.kind);
      if (!x.caption || !/^Source: /.test(x.source || '')) fail(`${at}: exhibit needs a caption and a source line`);
      for (const r of [...(b.related || []), ...(b.before || [])]) if (!byId[r]) fail(`${at}: names ${r}, which is not a topic`);
      if (!Array.isArray(b.sources) || !b.sources.length || !b.sources.every((s) => /^https:\/\//.test(s[1]))) fail(`${at}: needs sources with https addresses`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(b.checked || '')) fail(`${at}: needs a checked date`);
      if (!['basics', 'intermediate', 'advanced'].includes(b.level)) fail(`${at}: level ${b.level}`);
    }
    for (const n of list.filter((n) => n.explained)) if (!bodies[n.id]) fail(`${n.id} is marked explained but has no file`);
    if (Object.keys(bodies).length < 3) fail(`only ${Object.keys(bodies).length} topics are written`);
    if (kinds.size < 3) fail(`the written topics use ${kinds.size} exhibit kinds`);
  },

  async numbers() {
    const b = loadBodies();
    const t = b.temperature?.exhibit;
    if (!t) { fail('no temperature topic'); } else {
      for (const v of t.views) {
        const T = Number(v.label);
        const e = Object.fromEntries(Object.entries(t.scores).map(([k, z]) => [k, Math.exp(z / T)]));
        const sum = Object.values(e).reduce((a, c) => a + c, 0);
        for (const [word, shown] of v.rows) {
          const want = Math.round((1000 * e[word]) / sum) / 10;
          if (Math.abs(want - shown) > 0.05) fail(`temperature ${T}: ${word} shows ${shown} %, softmax gives ${want} %`);
        }
      }
      for (const [k, z] of Object.entries(t.scores)) if (!t.source.includes(String(z).replace('-', '−')) && !t.source.includes(z.toFixed(1).replace('-', '−'))) fail(`the source does not state the score of ${k}`);
    }
    const s = b['self-attention']?.exhibit;
    if (!s) fail('no self-attention topic'); else {
      s.values.forEach((row, i) => {
        if (row.length !== i + 1) fail(`self-attention row ${i + 1} has ${row.length} values; a word looks only at itself and the words before it`);
        const sum = row.reduce((a, c) => a + c, 0);
        if (sum !== 100) fail(`self-attention row ${s.labels[i]} adds up to ${sum} %`);
      });
      const [r, c] = s.point;
      const max = Math.max(...s.values[r]);
      if (s.values[r][c] !== max) fail('the point of the self-attention matrix is not the largest weight of its row');
      if (!s.note.includes(`${s.values[r][c]} %`)) fail('the note does not give the point\'s weight');
    }
    const x = b['time-to-first-token']?.exhibit;
    if (!x) fail('no time-to-first-token topic'); else {
      const total = Math.round((x.first + (x.tokens - 1) * x.gap) * 1000) / 1000;
      if (!x.note.includes(`${total} s`)) fail(`the note does not give the total of ${total} s`);
      if (!b['time-to-first-token'].deeper.join(' ').includes(`${total} s`)) fail('Go deeper does not give the total');
      const gaps = Math.round((x.tokens - 1) * x.gap * 1000) / 1000;
      if (!x.spans.some((sp) => sp.label.includes(`${x.tokens - 1} gaps of ${x.gap * 1000} ms: ${gaps} s`))) fail('the gaps span does not add up');
      if (total > x.end) fail('the answer runs past the end of the axis');
    }
    // top-p: keep the likeliest words until their chances reach p, then scale the kept ones to 100 %
    const tp = b['top-p']?.exhibit;
    if (!tp) fail('no top-p topic'); else {
      const e = Object.entries(tp.scores).map(([k, z]) => [k, Math.exp(z)]);
      const sum = e.reduce((a, c) => a + c[1], 0);
      const pr = e.map(([k, v]) => [k, v / sum]).sort((a, c) => c[1] - a[1]);
      for (const v of tp.views) {
        const p = Number(v.label); let cum = 0; const kept = [];
        for (const [k, q] of pr) { kept.push([k, q]); cum += q; if (cum >= p - 1e-12) break; }
        const ks = kept.reduce((a, c) => a + c[1], 0);
        for (const [word, shown] of v.rows) {
          const k = kept.find((x) => x[0] === word);
          const want = k ? Math.round((1000 * k[1]) / ks) / 10 : 0;
          if (Math.abs(want - shown) > 0.05) fail(`top-p ${p}: ${word} shows ${shown} %, the cut gives ${want} %`);
        }
        if (p === 0.9) { const held = Math.round(1000 * kept.reduce((a, c) => a + c[1], 0)) / 10; if (!tp.note.includes(`${held} %`) || !b['top-p'].deeper.join(' ').includes(`${held} %`)) fail(`top-p: the note or Go deeper does not give the ${held} % the kept words hold`); }
      }
      const t1 = b.temperature?.exhibit.views.find((v) => v.label === '1.0');
      if (JSON.stringify(t1?.rows) !== JSON.stringify(tp.views.find((v) => v.label === '1.0').rows)) fail('top-p at 1.0 does not show the temperature topic\'s shares at 1.0');
    }
    // LoRA: full fine-tuning trains n × n numbers, LoRA at rank r trains 2 × n × r
    const lo = b.lora?.exhibit;
    if (!lo) fail('no lora topic'); else {
      const n = lo.matrix;
      for (const [name, shown] of lo.rows) {
        const r = (name.match(/rank (\d+)/) || [])[1];
        const want = r ? 2 * n * Number(r) : n * n;
        if (want !== shown) fail(`lora: ${name} shows ${shown}, want ${want}`);
        if (want > lo.max) fail(`lora: ${name} runs past the axis`);
      }
      const share = (2 * n * 8) / (n * n);
      if (!lo.note.includes(`${(share * 100).toFixed(2)} %`) || !lo.note.includes(`1 in ${1 / share}`) || !lo.note.includes((2 * n * 8).toLocaleString('en-GB')) || !lo.note.includes((n * n).toLocaleString('en-GB'))) fail('lora: the note does not match rank 8');
    }
    // quantisation: weights × bits ÷ 8, in GB of a billion bytes
    const qu = b.quantisation?.exhibit;
    if (!qu) fail('no quantisation topic'); else {
      for (const [name, shown] of qu.rows) {
        const bits = Number(name.match(/(\d+) bits/)[1]);
        const want = (qu.weights * bits) / 8 / 1e9;
        if (want !== shown) fail(`quantisation: ${name} shows ${shown} GB, want ${want}`);
        if (want > qu.max) fail(`quantisation: ${name} runs past the axis`);
      }
    }
    // tokens: the tokeniser cuts the texts again; the counts in the labels are counted again
    let tok;
    try { tok = await import(join(resolve(process.env.TOKENIZER_MODULE || '../work/tok/node_modules/gpt-tokenizer'), 'esm/encoding/o200k_base.js')); } catch (e) { fail(`the o200k_base tokeniser cannot be loaded (TOKENIZER_MODULE): ${e.message}`); }
    if (tok) {
      const tz = b.tokenisation?.exhibit;
      if (!tz) fail('no tokenisation topic'); else tz.rows.forEach((row, i) => {
        const ids = tok.encode(tz.texts[i]);
        const got = ids.map((id) => [tok.decode([id]), id]);
        if (JSON.stringify(got) !== JSON.stringify(row.pieces)) fail(`tokenisation row ${i + 1} differs from the tokeniser: ${JSON.stringify(got)}`);
        const words = tz.texts[i].split(/\s+/).length;
        if (!row.label.includes(`${words} words, ${ids.length} tokens`)) fail(`tokenisation row ${i + 1}: the label should say ${words} words, ${ids.length} tokens`);
      });
      const ch = b.chunking?.exhibit;
      if (!ch) fail('no chunking topic'); else ch.rows.forEach((row, i) => {
        let sum = 0;
        for (const [text, n] of row.pieces) { const want = tok.encode(text).length; sum += want; if (want !== n) fail(`chunking: "${text}" has ${want} tokens, shows ${n}`); }
        if (!row.label.includes(`${sum} tokens`)) fail(`chunking chunk ${i + 1}: the label should say ${sum} tokens`);
        if (i && row.pieces[0][0] !== ch.rows[i - 1].pieces.at(-1)[0]) fail(`chunking: chunk ${i + 1} does not start with the last sentence of chunk ${i}`);
      });
    }
  },

  build() {
    const list = loadTree();
    const bodies = loadBodies();
    const kinds = new Set(Object.values(bodies).map((b) => b.exhibit.kind));
    const n = Object.keys(bodies).length;
    if (n < 13) fail(`only ${n} topics are written; the plan is 13`);
    for (const k of KINDS) if (!kinds.has(k)) fail(`no written topic uses the exhibit kind ${k}`);
    const want = ['tokenisation', 'embeddings', 'top-p', 'hallucination', 'rag', 'chunking', 'prompt-engineering', 'lora', 'quantisation', 'agentic-ai'];
    for (const id of want) if (!bodies[id]) fail(`${id} is not written`);
    const explained = list.filter((x) => x.explained).length;
    if (explained !== n) fail(`${explained} nodes are marked explained, ${n} files exist`);
    console.log(`${n} topics written, exhibit kinds: ${[...kinds].sort().join(', ')}`);
  },

  async render() {
    const tree = loadTree();
    const nonAreas = tree.filter((n) => n.parent).length;
    const sizes = [[320, 640], [375, 812], [768, 1024], [1280, 720], [1920, 1080]];
    await withUrls([...topicUrls(), 'topic.html?t=no-such-topic', 'topic.html?t=kv-cache'], async ({ page, u, at, log }) => {
      const sx = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (sx > 0) fail(`${at}: scrolls sideways by ${sx} px`);
      log.console.forEach((c) => fail(`${at}: console ${c}`));
      log.errors.forEach((c) => fail(`${at}: ${c}`));
      log.requests.filter((r) => !r.startsWith('file://') && !r.startsWith('data:')).forEach((r) => fail(`${at}: request off the site ${r}`));
      if (u === 'data-science-ai.html') {
        const n = await page.$$eval('#topic-tree [data-topic]', (e) => e.length);
        const areas = await page.$$eval('#topic-tree section.site-area', (e) => e.length);
        if (areas + n - areas !== tree.length) fail(`${at}: the overview shows ${n} nodes of ${tree.length}`);
        const said = await page.textContent('.site-dsai__legend');
        if (!said.includes(`${nonAreas} topics`)) fail(`${at}: the legend does not count ${nonAreas} topics: ${said}`);
        const starts = await page.$$eval('#start a.site-topic-link', (e) => e.map((x) => x.getAttribute('href')));
        const want = tree.filter((x) => x.explained).map((x) => `topic.html?t=${x.id}`);
        if (JSON.stringify(starts) !== JSON.stringify(want)) fail(`${at}: Start here lists ${starts.length} links, not the ${want.length} explained topics in the tree's order`);
        if (!(await page.$('#area-nav a[href="#start"]'))) fail(`${at}: the side navigation does not lead to Start here`);
      } else if (u.endsWith('no-such-topic')) {
        if (!/Topic not found/.test(await page.textContent('h1'))) fail(`${at}: an unknown topic shows no not-found state`);
      } else if (u.endsWith('=kv-cache')) {
        if (!/not explained yet/.test(await page.textContent('#topic'))) fail(`${at}: a planned topic does not say so`);
      } else {
        const ex = await page.$$eval('#topic figure.vc-exhibit', (e) => e.length);
        if (ex !== 1) fail(`${at}: ${ex} exhibits`);
        const parts = await page.$$eval('#topic h2', (e) => e.map((h) => h.textContent));
        for (const want of ['Picture it', 'How it works', 'See it', 'Why it matters', 'Watch out', 'Sources']) if (!parts.includes(want)) fail(`${at}: no part ${want}`);
        if (!(await page.$('#topic-lead mark'))) fail(`${at}: the one sentence has no highlighter`);
      }
    }, { sizes, themes: ['light', 'dark'] });
  },

  async 'rendered-vici'() {
    const profile = JSON.parse(readFileSync(join(VICI, 'src/brand/profile.json'), 'utf8'));
    const { bylineProblems } = await import(join(VICI, 'scripts/lib/byline.mjs'));
    const { writingProblems } = await import(join(VICI, 'scripts/lib/writing.mjs'));
    const { shortFormProblems } = await import(join(VICI, 'scripts/lib/shortforms.mjs'));
    const { exhibitProblems } = await import(join(VICI, 'scripts/lib/exhibit.mjs'));
    const css = read('vici/dist/vici.css');
    const ALLOW = new Set(['vc-logo', 'vc-wordmark', 'vc-byline__label', 'vc-js']);
    await withUrls(topicUrls(), async ({ page, at }) => {
      const html = stripHtml(await page.content());
      [...bylineProblems(html, profile), ...writingProblems(html), ...shortFormProblems(html), ...exhibitProblems(html)].forEach((x) => fail(`${at}: ${x}`));
      const classes = await page.evaluate(() => [...new Set([...document.querySelectorAll('[class]')].flatMap((e) => [...e.classList]))]);
      for (const c of classes) if (c.startsWith('vc-') && !ALLOW.has(c) && !new RegExp(`\\.${c}(?![\\w-])`).test(css)) fail(`${at}: class ${c} is not in Vici 2.0.0`);
      for (const c of classes) if (!c.startsWith('vc-') && !c.startsWith('site-') && c !== 'is-point') fail(`${at}: class ${c} is neither Vici's nor site-`);
      // every value in a shaded cell keeps 4.5:1 against its shade
      const low = await page.evaluate(() => {
        const lum = (c) => { const m = c.match(/[\d.]+/g).map(Number); const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(m[0]) + 0.7152 * f(m[1]) + 0.0722 * f(m[2]); };
        return [...document.querySelectorAll('.site-heat:not(.site-heat--off)')].map((td) => { const s = getComputedStyle(td); const a = lum(s.color), b = lum(s.backgroundColor); return { t: td.textContent, r: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) }; }).filter((x) => x.r < 4.5);
      });
      low.forEach((x) => fail(`${at}: the cell ${x.t} has a contrast of ${x.r.toFixed(2)}:1`));
    }, { themes: ['light', 'dark'] });
  },

  nav() {
    for (const p of ALL_PAGES) {
      const h = read(p);
      const header = (h.match(/<nav class="vc-header__nav"[\s\S]*?<\/nav>/) || [''])[0];
      const footer = (h.match(/<nav aria-label="Pages">[\s\S]*?<\/nav>/) || [''])[0];
      if (!/<a href="data-science-ai\.html"[^>]*>Data science &amp; AI<\/a>/.test(header)) fail(`${p}: the header does not link the tab as "Data science & AI"`);
      if (!/<a href="data-science-ai\.html">Data science &amp; AI<\/a>/.test(footer)) fail(`${p}: the footer does not link the tab`);
      const current = /<a href="data-science-ai\.html" aria-current="(page|true)">/.test(header);
      if (['data-science-ai.html', 'topic.html'].includes(p) !== current) fail(`${p}: the tab is ${current ? '' : 'not '}marked current`);
    }
    if (!/<h1 id="page-title">Data science &amp; AI<\/h1>/.test(read('data-science-ai.html'))) fail('the overview\'s title is not "Data science & AI"');
    if (!/<title>Data science &amp; AI · Victor Pflüger<\/title>/.test(read('data-science-ai.html'))) fail('the overview\'s page title differs');
  },

  async keyboard() {
    await withUrls(topicUrls(), async ({ page, u, at }) => {
      const seen = [];
      for (let i = 0; i < 400; i++) {
        await page.keyboard.press('Tab');
        const f = await page.evaluate(() => {
          const e = document.activeElement;
          if (!e || e === document.body) return null;
          // a radio of a segmented control draws its focus on its label, as Vici does
          const shown = e.matches('.vc-segmented input') ? e.nextElementSibling : e;
          const cs = getComputedStyle(shown); const r = (e.matches('.vc-segmented input') ? e.parentElement : e).getBoundingClientRect();
          const inline = e.tagName === 'A' && !e.closest('.vc-byline') && e.parentElement.textContent.trim().length > e.textContent.trim().length && !e.closest('.site-topic-list, .vc-sidenav, .vc-breadcrumb');
          if (!e.dataset.kb) e.dataset.kb = String(Math.random());
          return { id: e.dataset.kb, name: (e.getAttribute('aria-label') || e.textContent || e.value || e.tagName).trim().slice(0, 40), outline: Math.max(cs.outlineStyle !== 'none' ? parseFloat(cs.outlineWidth) : 0, /0px 0px 0px [2-9]px/.test(cs.boxShadow) ? 2 : 0), h: r.height, w: r.width, inline };
        });
        if (!f) continue;
        if (seen.some((s) => s.id === f.id)) break;
        seen.push(f);
      }
      if (seen.length < 10) fail(`${at}: Tab reaches only ${seen.length} controls`);
      for (const f of seen) {
        if (f.outline < 2) fail(`${at}: "${f.name}" takes the focus without a 2 px outline`);
        if (!f.inline && (f.h < 40 || f.w < 24)) fail(`${at}: "${f.name}" is ${Math.round(f.w)} × ${Math.round(f.h)} px`);
      }
      if (u.endsWith('=temperature')) {
        const before = await page.getAttribute('.vc-bars', 'aria-label');
        await page.focus('.vc-segmented input:checked');
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(100);
        const after = await page.getAttribute('.vc-bars', 'aria-label');
        if (before === after || !/Temperature 1\.5: coffee 47\.9/.test(after)) fail(`${at}: the arrow key did not move the bars to 1.5 (${after})`);
      }
      if (u === 'data-science-ai.html') {
        await page.fill('#topic-search', 'rag');
        await page.waitForTimeout(100);
        const shown = await page.$$eval('#topic-tree [data-topic]:not([hidden])', (e) => e.map((x) => x.getAttribute('data-topic')));
        if (!shown.includes('rag') || !shown.includes('chunking') || shown.includes('temperature')) fail(`${at}: searching "rag" shows the wrong topics`);
        if (!/match/.test(await page.textContent('#topic-count'))) fail(`${at}: the search does not say how many match`);
        if (await page.isVisible('#start')) fail(`${at}: Start here stays on show during a search`);
        await page.fill('#topic-search', '');
        await page.waitForTimeout(100);
        if (!(await page.isVisible('#start'))) fail(`${at}: Start here does not come back when the search is cleared`);
      }
    }, { sizes: [[1280, 720], [375, 812]], themes: ['light', 'dark'] });
  },

  readme() {
    const r = read('README.md');
    for (const h of ['## Add a Data science & AI topic', '### The explanation system']) if (!r.includes(h)) fail(`README.md lacks "${h}"`);
    const js = read('js/topics.js');
    const fields = new Set([...js.matchAll(/\b(?:entry|b|x)\.([a-zA-Z]+)\b/g)].map((m) => m[1]).filter((f) => !['kind', 'length'].includes(f) || f === 'kind'));
    for (const f of fields) if (!new RegExp(`\\b${f}:`).test(r)) fail(`README.md does not document the field ${f}`);
    for (const k of KINDS) if (!new RegExp(`\`${k}\``).test(r)) fail(`README.md does not describe the exhibit kind ${k}`);
    if (!/data-science-ai\.html/.test(r) || !/topic\.html\?t=/.test(r)) fail('README.md does not name the two new pages');
  },
};

const name = process.argv[2];
if (!gates[name]) { console.error(`Unknown gate. One of: ${Object.keys(gates).join(', ')}`); process.exit(2); }
await gates[name]();
if (problems.length) { console.log(problems.join('\n')); console.log(`GATE ${name} FAILED: ${problems.length} problem(s)`); process.exit(1); }
console.log(`GATE ${name} OK`);
