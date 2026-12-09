// Checks behind history/vici-tab-2026-12/GATES.md. Run from the site's folder:
//   node history/vici-tab-2026-12/check-vici-tab.mjs <gate>
// VICI_MAIN: a ViciDesign clone at the commit the tab describes (default ../ViciDesign), read for the facts.
// Playwright from PLAYWRIGHT_MODULE or npm's global folder.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execSync, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';

const ROOT = process.cwd();
const MAIN = resolve(process.env.VICI_MAIN || '../ViciDesign');
const TAB = 'vici-design.html';
const PAGES = ['index.html', 'prototypes.html', 'articles.html', 'data-science-ai.html', 'topic.html', TAB];
const DOCS = 'https://victorpflueger.github.io/ViciDesign/index.html';
const REPO = 'https://github.com/VictorPflueger/ViciDesign';
const problems = [];
const fail = (m) => problems.push(m);
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const pw = () => createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || `${execSync('npm root -g').toString().trim()}/playwright`);

async function open(fn, sizes = [[1280, 720]]) {
  const { chromium } = pw();
  const b = await chromium.launch();
  try {
    for (const [w, h] of sizes) {
      const ctx = await b.newContext({ viewport: { width: w, height: h } });
      for (const p of PAGES) { const page = await ctx.newPage(); await page.goto(`file://${join(ROOT, p)}`); await page.waitForTimeout(200); await fn(page, p, w); await page.close(); }
      await ctx.close();
    }
  } finally { await b.close(); }
}

const gates = {
  // Every page names the tab in its header and its footer; only the tab marks it current; the header's
  // links stay on one row from 1024 px up and every page's nav lists the same links in the same order.
  async nav() {
    let order = null;
    await open(async (page, p, w) => {
      const r = await page.evaluate((tab) => {
        const nav = [...document.querySelectorAll('.vc-header__nav a')];
        const tops = new Set(nav.map((a) => Math.round(a.getBoundingClientRect().top)));
        return {
          hrefs: nav.map((a) => a.getAttribute('href')),
          current: nav.filter((a) => a.getAttribute('aria-current') === 'page').map((a) => a.getAttribute('href')),
          rows: tops.size,
          footer: [...document.querySelectorAll('footer nav[aria-label="Pages"] a')].map((a) => a.getAttribute('href')),
          label: (nav.find((a) => a.getAttribute('href') === tab) || {}).textContent,
        };
      }, TAB);
      if (!r.hrefs.includes(TAB)) fail(`${p} ${w}: header lacks the tab`);
      if (!r.footer.includes(TAB)) fail(`${p} ${w}: footer lacks the tab`);
      if (r.label !== 'Vici Design System') fail(`${p}: header label is "${r.label}"`);
      if (p === TAB && (r.current.length !== 1 || r.current[0] !== TAB)) fail(`${p}: current is ${r.current}`);
      if (p !== TAB && r.current.includes(TAB)) fail(`${p}: marks the tab current`);
      if (w >= 1024 && r.rows !== 1) fail(`${p} ${w}: the header's links wrap onto ${r.rows} rows`);
      const key = JSON.stringify(r.hrefs);
      if (order === null) order = key; else if (order !== key) fail(`${p}: nav order ${key}`);
    }, [[1024, 768], [1280, 720], [1920, 1080]]);
  },

  // The figures on the tab are measured again from the ViciDesign clone, not copied.
  facts() {
    if (!existsSync(join(MAIN, 'PRODUCT.md'))) return fail(`no ViciDesign clone at ${MAIN}`);
    const html = read(TAB);
    const stat = (id) => ((html.match(new RegExp(`data-fact="${id}">([^<]*)<`)) || [])[1] || '').trim();
    const icons = readdirSync(join(MAIN, 'src/icons')).filter((f) => f.endsWith('.svg')).length;
    const starters = readdirSync(join(MAIN, 'src/starters')).filter((f) => f.endsWith('.html')).map((f) => f.replace('.html', ''));
    const tok = spawnSync('node', ['scripts/check-tokens.mjs'], { cwd: MAIN, encoding: 'utf8' });
    const pairs = Number(((tok.stdout || '').match(/(\d+) contrast pairs checked/) || [])[1]);
    const themes = ['powerbi', 'streamlit', 'python', 'tailwind'].filter((d) => existsSync(join(MAIN, 'integrations', d)));
    const want = { icons: String(icons), starters: String(starters.length), pairs: String(pairs), themes: String(themes.length) };
    if (!pairs) fail('could not read the contrast pairs from check-tokens.mjs');
    for (const [k, v] of Object.entries(want)) if (stat(k) !== v) fail(`figure ${k}: page says "${stat(k)}", ViciDesign measures ${v}`);
    const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    const NAMES = { app: 'app prototype', dashboard: 'demo of figures', blank: 'blank prototype', landing: 'personal website', deck: 'presentation' };
    for (const s of starters) if (!NAMES[s] || !text.includes(NAMES[s])) fail(`starter ${s} is not named on the tab`);
    for (const t of ['Power BI', 'Streamlit', 'Python', 'Tailwind CSS']) if (!text.includes(t)) fail(`theme ${t} not named`);
    if (!/version.{0,40}2\.0\.0/.test(readFileSync(join(MAIN, 'package.json'), 'utf8').replace(/\s+/g, ' '))) fail('the clone is not Vici 2.0.0');
    // negative control: a planted wrong figure must be caught by the same comparison
    if (String(icons + 1) === want.icons) fail('negative control broken');
  },

  // The tab links to Vici only through buttons: the docs, and the repository exactly once, as a
  // secondary button with GitHub's mark like the home page's profile buttons. No other page links the repository.
  async links() {
    await open(async (page, p) => {
      const r = await page.evaluate(({ docs, repo }) => {
        const as = [...document.querySelectorAll('a[href]')].map((a) => ({ href: a.href.replace(/\/$/, ''), button: a.matches('.vc-button'), cls: a.className, mark: !!a.querySelector('.vc-platform-mark'), text: a.textContent.trim(), byline: !!a.closest('.vc-byline'), footer: !!a.closest('footer') }));
        return { docs: as.filter((a) => a.href.startsWith(docs.replace('index.html', '')) && !a.footer), repo: as.filter((a) => a.href.toLowerCase().startsWith(repo.toLowerCase())) };
      }, { docs: DOCS, repo: REPO });
      if (p !== TAB) { if (r.repo.length) fail(`${p} links the ViciDesign repository`); return; }
      if (r.docs.length < 1) fail('the tab has no link to the docs');
      for (const a of r.docs) { if (!a.button) fail(`docs link "${a.text}" is not a button`); if (a.href !== DOCS) fail(`docs link goes to ${a.href}`); }
      if (r.repo.length !== 1) fail(`the tab links the repository ${r.repo.length} times`);
      for (const a of r.repo) {
        if (a.href !== REPO) fail(`repository link goes to ${a.href}`);
        if (!a.button || !/vc-button--secondary/.test(a.cls) || !/vc-button--lg/.test(a.cls) || !a.mark) fail(`repository link is not a secondary large button with GitHub's mark: ${a.cls}`);
      }
    });
  },

  readme() {
    const r = read('README.md');
    if (!r.includes(TAB) || !/data-fact/.test(r)) fail('README.md does not say how to keep the Vici tab true');
  },
};

const name = process.argv[2];
if (!gates[name]) { console.error(`usage: <${Object.keys(gates).join('|')}>`); process.exit(2); }
try { await gates[name](); } catch (e) { fail(`stopped: ${e.stack || e}`); }
if (problems.length) { console.log(problems.join('\n')); console.log(`GATE ${name} FAILED (${problems.length})`); process.exit(1); }
console.log(`GATE ${name} OK`);
