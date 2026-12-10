// The checks behind history/GATES.md. Run from the site's folder: node history/checks/site-checks.mjs <gate>
// Each gate prints "GATE <name> OK" only when every assertion passed, and exits 1 with its problems otherwise.
// It needs a ViciDesign clone in VICI_DIR (or ../ViciDesign), and for the prototypes gate every prototype's
// repository in PROTOS_DIR (or ../protos); see history/checks/README.md. Playwright comes from npm's global
// folder, or from PLAYWRIGHT_MODULE.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { execSync, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { join, resolve, relative } from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();
const VICI = resolve(process.env.VICI_DIR || '../ViciDesign');
const PROTOS = resolve(process.env.PROTOS_DIR || '../protos');
const BASE = 'f4e4363c9ae1007f559b364c533ce8f86cafbc1f'; // main before the rebuild
const PAGES = ['index.html', 'prototypes.html', 'articles.html', 'data-science-ai.html', 'topic.html', 'vici-design.html'];
const CSP = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'";
const profile = JSON.parse(readFileSync(join(VICI, 'src/brand/profile.json'), 'utf8'));

const problems = [];
const fail = (msg) => problems.push(msg);
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const git = (args) => execSync(`git ${args}`, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 });

function playwright() {
  const mod = process.env.PLAYWRIGHT_MODULE || `${execSync('npm root -g').toString().trim()}/playwright`;
  return createRequire(import.meta.url)(mod);
}
async function withPages(fn, { widths = [[1280, 720]], themes = ['light'], reducedMotion = 'no-preference', init } = {}) {
  const { chromium } = playwright();
  const browser = await chromium.launch();
  try {
    for (const theme of themes) for (const [w, h] of widths) {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: theme, reducedMotion });
      await ctx.addInitScript((t) => { try { localStorage.setItem('vc-theme', t); } catch (e) {} }, theme);
      if (init) await ctx.addInitScript(init);
      for (const p of PAGES) {
        const page = await ctx.newPage();
        const log = { console: [], requests: [], errors: [] };
        page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) log.console.push(`${m.type()}: ${m.text()}`); });
        page.on('pageerror', (e) => log.errors.push(String(e)));
        page.on('request', (r) => log.requests.push(r.url()));
        await page.goto(`file://${join(ROOT, p)}`, { waitUntil: 'load' });
        await page.waitForTimeout(250);
        await fn({ page, p, w, h, theme, log });
        await page.close();
      }
      await ctx.close();
    }
  } finally { await browser.close(); }
}
const visibleText = (page) => page.evaluate(() => document.body.innerText);
const stripHtml = (html) => html.replace(/<!--[\s\S]*?-->/g, '').replace(/<script\b(?![^>]*application\/ld\+json)[\s\S]*?<\/script>/gi, '');
const norm = (s) => s.replace(/&nbsp;| /g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '’').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p)); else out.push(p);
  }
  return out;
}
const loadData = (src, name) => { const sb = { window: {} }; vm.runInNewContext(src, sb); return sb.window[name]; };

const gates = {
  vici() {
    const readme = read('vici/README.md');
    const full = (readme.match(/\b([0-9a-f]{40})\b/) || [])[1];
    if (!full) return fail('vici/README.md names no full commit hash');
    const head = execSync('git rev-parse HEAD', { cwd: VICI, encoding: 'utf8' }).trim();
    if (head !== full) fail(`ViciDesign clone is at ${head}, vici/README.md names ${full}`);
    if (!readme.includes(`\`${full.slice(0, 7)}\``)) fail('vici/README.md does not give the short commit');
    for (const dir of ['dist', 'assets']) {
      const a = walk(join(VICI, dir)).map((f) => relative(VICI, f)).sort();
      const b = walk(join(ROOT, 'vici', dir)).map((f) => relative(join(ROOT, 'vici'), f)).sort();
      if (a.join('\n') !== b.join('\n')) fail(`vici/${dir} lists other files than ViciDesign/${dir}`);
      for (const f of a) if (existsSync(join(ROOT, 'vici', f)) && !readFileSync(join(VICI, f)).equals(readFileSync(join(ROOT, 'vici', f)))) fail(`vici/${f} differs`);
    }
    if (!readFileSync(join(VICI, 'LICENSE')).equals(readFileSync(join(ROOT, 'vici/LICENSE')))) fail('vici/LICENSE differs');
    if (JSON.parse(read('vici/dist/tokens.json')).version !== '2.0.0') fail('vici/dist/tokens.json is not 2.0.0');
  },

  'check-page'() {
    for (const p of PAGES) {
      const r = spawnSync('node', [join(VICI, 'integrations/claude/skills/vici/scripts/check-page.mjs'), p, '--website'], { cwd: ROOT, encoding: 'utf8', env: { ...process.env, VICI_DIR: VICI } });
      const out = (r.stdout || '') + (r.stderr || '');
      if (r.status !== 0 || !/PAGE OK\s*$/.test(out.trim())) fail(`${p}: check-page.mjs --website did not end on PAGE OK:\n${out}`);
    }
  },

  'no-1x'() {
    const PATTERNS = [
      /\bvc-(tile|cell|hex|hex-img|hex-ring|honeycomb|capsule|tint|progress-hex|bg-honeycomb)\b/, /globe-hex/, /\bhoneycomb\b/i, /\bhexagon/i,
      /\bBricolage\b/, /\bInter\b(?![- ][Tt]oken)/, /\bJetBrains\b/, /Vici Mask/, /\b(lilac|teal|fjord|apricot|honey|sage|coral)\b/, /\bpastel/i,
    ];
    const scan = (files, readFile) => {
      const hits = [];
      for (const f of files) {
        const lines = readFile(f).split('\n');
        lines.forEach((line, i) => PATTERNS.forEach((re) => { if (re.test(line)) hits.push(`${f}:${i + 1}: ${line.trim().slice(0, 120)}`); }));
      }
      return hits;
    };
    const own = (list) => list.filter((f) => /\.(html|css|js|mjs|json)$/.test(f) && !/^(vici|documents|history)\//.test(f));
    const now = scan(own(git('ls-files').split('\n').filter(Boolean)), read);
    now.forEach((h) => fail(`1.x name: ${h}`));
    // Negative control: the same scan must find the 1.x look in the site as it was before the rebuild.
    const before = scan(own(git(`ls-tree -r --name-only ${BASE}`).split('\n').filter(Boolean)), (f) => git(`show ${BASE}:${f}`));
    if (before.length < 5) fail(`negative control: the scan found only ${before.length} 1.x names in the base commit`);
  },

  async render() {
    await withPages(async ({ page, p, w, h, theme, log }) => {
      const at = `${p} ${w}×${h} ${theme}`;
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (over > 0) fail(`${at}: scrolls sideways by ${over} px`);
      log.console.forEach((m) => fail(`${at}: console ${m}`));
      log.errors.forEach((m) => fail(`${at}: page error ${m}`));
      log.requests.filter((u) => !/^(file|data):/.test(u)).forEach((u) => fail(`${at}: request to ${u}`));
      const cards = await page.evaluate(() => document.querySelectorAll('.vc-card').length);
      if (p === 'prototypes.html' && cards < 16) fail(`${at}: the list did not render (${cards})`);
      if (p === 'index.html') {
        const r = await page.evaluate(() => ({ count: document.querySelector('[data-count="prototypes"]').textContent, latest: document.querySelectorAll('#latest-articles > li').length }));
        if (r.count !== '16' || r.latest !== 3) fail(`${at}: the key figures or the latest articles did not render (${r.count}, ${r.latest})`);
      }
    }, { widths: [[320, 720], [375, 812], [768, 1024], [1280, 720], [1920, 1080]], themes: ['light', 'dark'] });
  },

  async 'rendered-vici'() {
    const { bylineProblems } = await import(join(VICI, 'scripts/lib/byline.mjs'));
    const { writingProblems } = await import(join(VICI, 'scripts/lib/writing.mjs'));
    const { shortFormProblems } = await import(join(VICI, 'scripts/lib/shortforms.mjs'));
    const css = readFileSync(join(ROOT, 'vici/dist/vici.css'), 'utf8');
    const ALLOW = new Set(['vc-logo', 'vc-wordmark', 'vc-byline__label', 'vc-js']);
    await withPages(async ({ page, p }) => {
      const html = stripHtml(await page.content());
      [...bylineProblems(html, profile), ...writingProblems(html), ...shortFormProblems(html)].forEach((x) => fail(`${p} as rendered: ${x}`));
      const classes = await page.evaluate(() => [...new Set([...document.querySelectorAll('[class]')].flatMap((e) => [...e.classList]))]);
      for (const c of classes) if (c.startsWith('vc-') && !ALLOW.has(c) && !new RegExp(`\\.${c}(?![\\w-])`).test(css)) fail(`${p}: class ${c} is not in Vici 2.0.0`);
      for (const c of classes) if (!c.startsWith('vc-') && !c.startsWith('site-') && c !== 'is-point') fail(`${p}: class ${c} is neither Vici's nor site-`);
    });
  },

  async links() {
    const repo = /github\.com\/VictorPflueger\/VIP\b/i;
    for (const p of PAGES) if (repo.test(read(p))) fail(`${p} links to this site's repository`);
    await withPages(async ({ page, p }) => {
      const r = await page.evaluate(() => {
        const bylines = [...document.querySelectorAll('.vc-byline')];
        const all = [...document.querySelectorAll('a[href]')].map((a) => ({ href: a.getAttribute('href'), rel: a.rel, inByline: !!a.closest('.vc-byline'), inCard: !!a.closest('.vc-card'), where: a.closest('footer') ? 'footer' : a.closest('#contact') ? 'contact' : 'main' }));
        const last = [...document.body.querySelectorAll('*')].filter((e) => e.getBoundingClientRect().height > 0 && !e.closest('.vc-byline') && !e.contains(bylines[0])).pop();
        const b = bylines[0];
        return {
          count: bylines.length,
          inLastFooter: !!b && b.closest('footer') === [...document.querySelectorAll('body > footer')].pop(),
          afterAll: !!b && !!last && (b.compareDocumentPosition(last) & Node.DOCUMENT_POSITION_PRECEDING) !== 0,
          person: b && b.querySelector('.vc-byline__person') && { href: b.querySelector('.vc-byline__person').getAttribute('href'), rel: b.querySelector('.vc-byline__person').rel },
          globe: b && b.querySelector('.vc-byline__icon') && { href: b.querySelector('.vc-byline__icon').getAttribute('href'), rel: b.querySelector('.vc-byline__icon').rel, icon: !!b.querySelector('.vc-byline__icon .vc-icon--globe') },
          label: b && b.textContent.includes('Built by'),
          all,
        };
      });
      if (r.count !== 1) fail(`${p}: ${r.count} bylines`);
      if (!r.inLastFooter || !r.afterAll) fail(`${p}: the byline does not end the page`);
      if (!r.label) fail(`${p}: byline without "Built by"`);
      if (!r.person || r.person.href !== profile.linkedin || !/\bauthor\b/.test(r.person.rel)) fail(`${p}: byline's LinkedIn link wrong: ${JSON.stringify(r.person)}`);
      if (!r.globe || r.globe.href !== profile.website || !/\bauthor\b/.test(r.globe.rel) || !r.globe.icon) fail(`${p}: byline's website link wrong: ${JSON.stringify(r.globe)}`);
      for (const a of r.all) {
        if (repo.test(a.href)) fail(`${p}: links to this site's repository`);
        const isProfile = /linkedin\.com|^https:\/\/github\.com\/VictorPflueger\/?$/i.test(a.href);
        const isCode = (/^https:\/\/github\.com\/VictorPflueger\/[^/]+/.test(a.href) && a.inCard) || (p === 'vici-design.html' && a.href === 'https://github.com/VictorPflueger/ViciDesign');
        if (/linkedin\.com/.test(a.href) && a.href !== profile.linkedin) fail(`${p}: LinkedIn address ${a.href} is not profile.json's`);
        if (/github\.com/i.test(a.href) && !isCode && a.href !== profile.github) fail(`${p}: GitHub address ${a.href} is not profile.json's`);
        if (isProfile && !a.inByline && !/\bme\b/.test(a.rel)) fail(`${p}: profile link ${a.href} in ${a.where} without rel="me"`);
      }
      if (p === 'index.html') {
        const contact = r.all.filter((a) => a.where === 'contact').map((a) => a.href);
        if (!(contact.includes(profile.linkedin) && contact.includes(profile.github))) fail('index.html: contact section lacks LinkedIn or GitHub');
      }
      const footer = r.all.filter((a) => a.where === 'footer' && !a.inByline).map((a) => a.href);
      if (footer.indexOf(profile.linkedin) < 0 || footer.indexOf(profile.github) < footer.indexOf(profile.linkedin)) fail(`${p}: footer profiles not LinkedIn then GitHub`);
    });
  },

  async prototypes() {
    const data = loadData(read('data/prototypes.js'), 'PROTOTYPES');
    const RENAMED = { 'globe-hex': 'globe', honeycomb: 'grid', hexagon: 'square' };
    const expected = data.map((d) => {
      const repo = new URL(d.url).pathname.split('/')[1];
      const dir = existsSync(join(PROTOS, `${repo}-gh-pages`)) ? join(PROTOS, `${repo}-gh-pages`) : join(PROTOS, repo);
      const fav = readFileSync(join(dir, 'favicon.svg'), 'utf8');
      // "Vici's search icon", or since Prototype Ideator's favicon of 7 Dec 2026, "Vici 2.0's sparkle, the icon of its card"
      const icon = (fav.match(/Vici(?: 2\.0)?'s ([a-z0-9-]+)(?: icon|, the icon)/) || [])[1];
      if (!icon) fail(`${d.name}: no page icon named in ${dir}/favicon.svg`);
      return { name: d.name, group: d.group || 'functional', icon: RENAMED[icon] || icon, code: d.code };
    });
    if (data.length !== 16) fail(`data/prototypes.js holds ${data.length} cards, not 16`);
    await withPages(async ({ page, p }) => {
      if (p !== 'prototypes.html') return;
      const got = await page.evaluate(() => [...document.querySelectorAll('section.site-group')].map((s) => ({
        id: s.querySelector('h2').id,
        cards: [...s.querySelectorAll('.vc-card')].map((c) => ({
          name: c.querySelector('.vc-card__title').textContent.trim(),
          icons: [...c.querySelectorAll('.site-card-head > .vc-icon')].map((i) => [...i.classList].find((x) => x.startsWith('vc-icon--') && !/--(xs|sm|md|lg|xl)$/.test(x))),
          code: [...c.querySelectorAll('a')].filter((a) => a.textContent.startsWith('Source code')).map((a) => a.getAttribute('href')),
        })),
      })));
      if (got.map((g) => g.id).join() !== 'functional,methodological') fail(`parts are ${got.map((g) => g.id)}`);
      for (const g of got) {
        const want = expected.filter((e) => e.group === g.id);
        if (g.cards.map((c) => c.name).join('|') !== want.map((e) => e.name).join('|')) fail(`${g.id}: cards ${g.cards.map((c) => c.name)} not ${want.map((e) => e.name)}`);
        g.cards.forEach((c, i) => {
          const e = want[i]; if (!e) return;
          if (c.icons.length !== 1 || c.icons[0] !== `vc-icon--${e.icon}`) fail(`${c.name}: icon ${c.icons} but its page icon is ${e.icon}`);
          if (c.code.length !== 1 || c.code[0] !== e.code) fail(`${c.name}: Source code link ${c.code}`);
        });
      }
      if (got.reduce((n, g) => n + g.cards.length, 0) !== 16) fail('prototypes page does not show 16 cards');
      const fn = got.find((g) => g.id === 'functional'); const me = got.find((g) => g.id === 'methodological');
      if (!fn || fn.cards.length !== 12 || !me || me.cards.length !== 4) fail('not 12 functional and 4 methodological cards');
    });
    await withPages(async ({ page, p }) => {
      if (p !== 'index.html') return;
      // The home page is about Victor: it names no prototype, and its key figure counts them all.
      const text = await page.evaluate(() => document.querySelector('main').innerText);
      data.forEach((d) => { if (text.includes(d.name)) fail(`the home page names the prototype ${d.name}`); });
      const count = await page.evaluate(() => document.querySelector('[data-count="prototypes"]').textContent);
      if (count !== String(data.length)) fail(`the home page counts ${count} prototypes, not ${data.length}`);
    });
  },

  // The home page's first view, at every width: the portrait and the claim are in it, the band fills it
  // and no prototype is named or linked in it (negative control: main before Concept B, whose Exhibit 1 sat
  // beside the claim, fails).
  async 'first-view'() {
    const data = loadData(read('data/prototypes.js'), 'PROTOTYPES');
    const probe = async (page) => page.evaluate((names) => {
      const inView = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.top < innerHeight && r.bottom > 0; };
      const texts = [...document.querySelectorAll('main *')].filter((e) => !e.children.length && inView(e)).map((e) => e.textContent).join(' ');
      const img = document.querySelector('main img[alt="Portrait of Victor Pflüger"]');
      const claim = document.getElementById('claim');
      return { protos: names.filter((n) => texts.includes(n)), links: [...document.querySelectorAll('main a[href]')].filter((a) => inView(a) && /prototypes\.html/.test(a.getAttribute('href'))).length,
        portrait: !!img && inView(img), claim: !!claim && inView(claim) };
    }, data.map((d) => d.name));
    await withPages(async ({ page, p, w, h, theme }) => {
      if (p !== 'index.html') return;
      const r = await probe(page); const at = `${w}×${h} ${theme}`;
      if (r.protos.length) fail(`${at}: first view names ${r.protos}`);
      if (r.links) fail(`${at}: first view links to the prototypes page`);
      if (!r.claim) fail(`${at}: the claim is not in the first view`);
      if (w >= 1000 && !r.portrait) fail(`${at}: the portrait is not in the first view`);
    }, { widths: [[375, 812], [768, 1024], [1280, 720], [1920, 1080]], themes: ['light', 'dark'] });
    // negative control: the home page on main before this change shows prototypes beside the claim
    const dir = '/tmp/vip-base-first-view';
    execSync(`rm -rf ${dir} && mkdir -p ${dir} && git archive 3251d4b | tar -x -C ${dir}`, { cwd: ROOT });
    const { chromium } = playwright();
    const browser = await chromium.launch();
    const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
    await page.goto(`file://${join(dir, 'index.html')}`, { waitUntil: 'load' });
    await page.waitForTimeout(250);
    const r = await probe(page);
    await browser.close();
    if (!r.protos.length) fail('negative control: the base home page shows no prototype in its first view');
  },

  async articles() {
    const data = loadData(read('data/articles.js'), 'ARTICLES');
    const future = new Date(Date.now() + 40 * 864e5).toISOString().slice(0, 10);
    await withPages(async ({ page, p }) => {
      if (p !== 'articles.html') return;
      const r = await page.evaluate(() => ({
        years: [...document.querySelectorAll('section.site-year > h2')].map((h) => h.textContent.trim()),
        titles: [...document.querySelectorAll('.site-entry .vc-card__title')].map((t) => t.textContent.replace(/\s*\(on .*\)$/, '').trim()),
        upcoming: [...document.querySelectorAll('.site-entry')].filter((e) => /Upcoming/.test(e.textContent)).length,
      }));
      const sorted = [...data].sort((a, b) => b.date.localeCompare(a.date));
      const years = [...new Set(sorted.map((a) => a.date.slice(0, 4)))];
      if (r.years.join() !== years.join()) fail(`years ${r.years} not ${years}`);
      if (r.titles.join('|') !== sorted.map((a) => a.title).join('|')) fail(`entries ${r.titles.length} not newest first: ${r.titles}`);
      if (data.length !== 4) fail(`data/articles.js holds ${data.length} entries, not 4`);
      if (r.upcoming !== sorted.filter((a) => ['event', 'talk'].includes(a.kind) && a.date >= new Date().toISOString().slice(0, 10)).length) fail(`${r.upcoming} upcoming marks without a future event`);
    });
    // A future talk and a past one, added before site.js reads the list: only the future one is Upcoming.
    await withPages(async ({ page, p }) => {
      if (p !== 'articles.html') return;
      const r = await page.evaluate(() => [...document.querySelectorAll('.site-entry')].map((e) => ({ t: e.querySelector('.vc-card__title').textContent, up: !!e.querySelector('.vc-tag--info') && /Upcoming/.test(e.textContent) })));
      const f = r.find((x) => x.t.startsWith('Planted future talk'));
      const o = r.find((x) => x.t.startsWith('Planted past talk'));
      if (!f || !f.up) fail('a future talk is not marked Upcoming');
      if (!o || o.up) fail('a past talk is marked Upcoming');
    }, { init: `(() => { let v; Object.defineProperty(window, 'ARTICLES', { configurable: true, get() { return v; }, set(x) { v = x.concat([
        { kind: 'talk', title: 'Planted future talk', publisher: 'Test', date: '${future}', url: 'https://example.org/' },
        { kind: 'talk', title: 'Planted past talk', publisher: 'Test', date: '2020-01-10', url: 'https://example.org/' }]); } }); })();` });
  },

  async content() {
    const base = git(`show ${BASE}:index.html`);
    const facts = [];
    const grab = (re) => [...base.matchAll(re)].map((m) => norm(m[1]));
    facts.push(...grab(/<span class="vc-timeline__date">([\s\S]*?)<\/span>/g), ...grab(/<p class="vc-timeline__title">([\s\S]*?)<\/p>/g), ...grab(/<p class="vc-timeline__text">([\s\S]*?)<\/p>/g));
    facts.push(...grab(/<li class="site-field">\s*<h3>([\s\S]*?)<\/h3>/g), ...grab(/<li class="site-field">[\s\S]*?<p>([\s\S]*?)<\/p>/g));
    facts.push(...grab(/<span class="site-fact__title">([\s\S]*?)<\/span>/g), ...grab(/<span class="site-fact__sub">([\s\S]*?)<\/span><\/li>/g));
    facts.push(...grab(/<p class="vc-stat__value">([\s\S]*?)<\/p>/g), ...grab(/<p class="vc-stat__label">([\s\S]*?)<\/p>/g), ...grab(/<p class="vc-stat__note">([\s\S]*?)<\/p>/g));
    facts.push(...grab(/<span class="vc-list-item__text">([\s\S]*?)<\/span><span class="vc-icon/g).map((s) => s.replace('Download ', '')));
    facts.push(...grab(/<li class="vc-tile[^"]*"><span[^>]*><\/span>([\s\S]*?)<\/li>/g));
    facts.push(...grab(/<h2 id="contact-title">([\s\S]*?)<\/h2>/g), ...grab(/<p class="vc-lead site-contact__lead">([\s\S]*?)<\/p>/g));
    // The wording changes listed in the pull request, each old text with its new one.
    const CHANGED = {
      'Data visualisation & BI': 'Data visualisation & business intelligence (BI)',
      'GenAI applications and AI agents with a clear business case and guardrails.': 'Generative AI applications and AI agents with a clear business case and guardrails.',
      // the honeycomb's six short labels name the six fields of work, which keep their full titles
      'AI strategy': 'AI strategy & use cases', 'Data quality': 'Data enablement & data quality', 'Agentic AI': 'Generative & agentic AI',
      'Machine learning': 'Data science & machine learning', 'Dashboards & BI': 'Data visualisation & business intelligence (BI)', 'EU AI Act': 'Data governance & EU AI Act',
    };
    const portrait = /<img src="vici\/assets\/brand\/portrait\.jpg" alt="Portrait of Victor Pflüger"/;
    if (facts.length < 40) fail(`only ${facts.length} facts read from the base page`);
    await withPages(async ({ page, p }) => {
      if (p !== 'index.html') return;
      const text = norm(await page.evaluate(() => document.body.innerText));
      for (let f of facts) {
        f = f.replace(/(\d) KB\b/g, '$1 kB');
        const want = CHANGED[f] || f;
        if (!text.includes(want)) fail(`home page lacks: ${want}`);
      }
      if (!portrait.test(await page.content())) fail('home page lacks the portrait with its alt text');
    });
    // The data files: the same entries, but for the two icons Vici 2.0 renamed.
    const pNow = loadData(read('data/prototypes.js'), 'PROTOTYPES');
    const pBase = loadData(git(`show ${BASE}:data/prototypes.js`), 'PROTOTYPES');
    const ICONS = { Navigator: ['globe-hex', 'globe'], 'Sovereignty Assessment': ['honeycomb', 'grid'] };
    // Cards added since the rebuild, each by its own pull request; every other card stays as it was.
    const ADDED = ['Reefer Watch', 'Feinplaner', 'Fplo Lotse'];
    const added = pNow.filter((c) => !pBase.some((b) => b.name === c.name)).map((c) => c.name);
    if (JSON.stringify(added) !== JSON.stringify(ADDED)) fail(`cards added: ${added}, expected: ${ADDED}`);
    if (pNow.length !== pBase.length + ADDED.length) fail('the number of prototype cards changed');
    pBase.forEach((b) => {
      const n = { ...pNow.find((c) => c.name === b.name) }; const o = { ...b };
      if (ICONS[o.name]) { if (o.icon !== ICONS[o.name][0] || n.icon !== ICONS[o.name][1]) fail(`${o.name}: icon ${o.icon} → ${n.icon}`); delete n.icon; delete o.icon; }
      if (JSON.stringify(n) !== JSON.stringify(o)) fail(`card ${o.name} changed`);
    });
    if (JSON.stringify(loadData(read('data/articles.js'), 'ARTICLES')) !== JSON.stringify(loadData(git(`show ${BASE}:data/articles.js`), 'ARTICLES'))) fail('data/articles.js entries changed');
    for (const f of git(`ls-tree -r --name-only ${BASE} documents`).split('\n').filter(Boolean)) {
      if (!readFileSync(join(ROOT, f)).equals(execSync(`git show ${BASE}:${f}`, { cwd: ROOT, maxBuffer: 64 << 20 }))) fail(`${f} changed`);
    }
    if (!readFileSync(join(ROOT, 'vici/assets/brand/portrait.jpg')).equals(execSync(`git show ${BASE}:vici/assets/brand/portrait.jpg`, { cwd: ROOT, maxBuffer: 64 << 20 }))) fail('the portrait changed');
  },

  async writing() {
    const AMERICAN = /\b(organiz\w*|color\w*|behavior\w*|visualiz\w*|optimiz\w*|analyz\w*|catalog\b|favorite\w*|anonymiz\w*|recogniz\w*|prioritiz\w*|modeling|centered|license[ds]?\b(?= to))/i;
    for (const p of PAGES) {
      const html = read(p);
      if (!/<html lang="en-GB">/.test(html)) fail(`${p}: no lang="en-GB"`);
      const title = norm((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
      const og = norm((html.match(/property="og:title" content="([^"]*)"/) || [])[1] || '');
      for (const [k, t] of [['title', title], ['og:title', og]]) if (!t.includes(' · ') || /[–—]| - /.test(t)) fail(`${p}: ${k} "${t}"`);
    }
    const texts = [];
    await withPages(async ({ page, p }) => texts.push([p, await visibleText(page)]));
    for (const [, d] of [['data/prototypes.js', 'PROTOTYPES'], ['data/articles.js', 'ARTICLES']].map(([f, n]) => [f, loadData(read(f), n)])) {
      texts.push(['data', JSON.stringify(d).replace(/"[a-z]+":/g, ' ').replace(/https?:[^"]+/g, ' ').replace(/[{}[\],"]/g, ' ')]);
    }
    for (const [where, t] of texts) {
      if (/—/.test(t)) fail(`${where}: an em dash`);
      for (const m of t.matchAll(/.{0,20}–.{0,20}/g)) if (!/\d–\d/.test(m[0])) fail(`${where}: an en dash outside a range: "${m[0]}"`);
      for (const m of t.matchAll(/.{0,20}\s-\s.{0,20}/g)) fail(`${where}: a hyphen as a dash: "${m[0]}"`);
      for (const m of t.matchAll(/.{0,20}['"].{0,20}/g)) fail(`${where}: a straight quote: "${m[0]}"`);
      const am = t.match(AMERICAN); if (am) fail(`${where}: American spelling "${am[0]}"`);
    }
  },

  async policy() {
    for (const p of PAGES) {
      const html = read(p).replace(/<!--[\s\S]*?-->/g, '');
      const csps = [...html.matchAll(/http-equiv="Content-Security-Policy" content="([^"]*)"/g)].map((m) => m[1]);
      if (csps.length !== 1 || csps[0] !== CSP) fail(`${p}: security policy ${JSON.stringify(csps)}`);
      for (const m of html.matchAll(/<(?:script|img|link|source|iframe)\b[^>]*\b(?:src|href)="([^"]*)"/g)) if (/^(?:[a-z]+:|\/\/)/i.test(m[1])) fail(`${p}: loads ${m[1]}`);
      for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) if (m[2].trim() && !/type="application\/ld\+json"/.test(m[1])) fail(`${p}: an inline script`);
      if (/\sstyle="/.test(html) || /<style\b/.test(html)) fail(`${p}: a style attribute or element`);
      if (/\son[a-z]+="/.test(html)) fail(`${p}: an event handler in the markup`);
    }
    const css = read('css/site.css').replace(/\/\*[\s\S]*?\*\//g, '');
    if (/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix)\(/i.test(css)) fail('site.css writes a colour');
    for (const m of css.matchAll(/(?:^|;|\{)\s*(color|background(?:-color)?|border(?:-[a-z]+)*|fill|stroke|outline(?:-color)?|text-decoration-color)\s*:\s*([^;}]*)/g)) {
      if (/\b(white|black|red|blue|green|grey|gray|transparent|currentcolor)\b/i.test(m[2].replace(/var\([^)]*\)/g, '')) && !/currentColor/.test(m[2])) fail(`site.css: a named colour in ${m[1]}: ${m[2]}`);
    }
    for (const m of css.matchAll(/font-family\s*:\s*([^;}]*)/g)) if (!/^var\(--vc-font-[a-z]+\)$/.test(m[1].trim())) fail(`site.css: font-family ${m[1]}`);
    if (/@font-face|@import/.test(css)) fail('site.css loads a font or a stylesheet');
    const KNOBS = new Set(['--vc-grid-min']);
    for (const m of css.matchAll(/(--vc-[a-z0-9-]+)\s*:/g)) if (!KNOBS.has(m[1])) fail(`site.css declares ${m[1]}`);
    await withPages(async ({ page, p }) => {
      const cookie = await page.evaluate(() => document.cookie);
      if (cookie) fail(`${p}: cookie ${cookie}`);
      const keys = await page.evaluate(() => Object.keys(localStorage));
      if (keys.some((k) => k !== 'vc-theme')) fail(`${p}: stores ${keys}`);
    });
  },

  async keyboard() {
    await withPages(async ({ page, p, w, theme }) => {
      const at = `${p} ${w} ${theme}`;
      const seen = [];
      for (let i = 0; i < 250; i++) {
        await page.keyboard.press('Tab');
        const f = await page.evaluate(() => {
          const e = document.activeElement;
          if (!e || e === document.body) return null;
          const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
          // a link inside a sentence is as tall as its line, as WCAG's inline exception allows
          const inline = e.tagName === 'A' && !e.closest('.vc-byline') && !e.matches('.vc-button, .vc-card__link, .vc-list-item') && e.parentElement.textContent.trim().length > e.textContent.trim().length;
          // a card's link draws its focus on the whole card (Vici's .vc-card--interactive:has(:focus-visible))
          const ring = e.matches('.vc-card__link') ? getComputedStyle(e.closest('.vc-card')) : cs;
          if (!e.dataset.kb) e.dataset.kb = String(Math.random());
          return { id: e.dataset.kb, name: (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 40), outline: ring.outlineStyle !== 'none' ? parseFloat(ring.outlineWidth) : 0, h: r.height, w: r.width, skip: e.classList.contains('vc-skip-link'), inline, card: e.classList.contains('vc-card__link') };
        });
        if (!f) continue;
        if (seen.length && f.id === seen[0].id) break;
        seen.push(f);
      }
      if (!seen.length || !seen[0].skip) fail(`${at}: the skip link does not come first`);
      for (const f of seen) {
        if (f.outline < 2) fail(`${at}: "${f.name}" takes the focus without a 2 px outline`);
        if (!f.inline && !f.card && (f.h < 40 || f.w < 24)) fail(`${at}: "${f.name}" is ${Math.round(f.w)} × ${Math.round(f.h)} px`);
      }
      const reach = await page.evaluate(() => [...document.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])')]
        .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; })
        .filter((e) => !e.dataset.kb).map((e) => (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 40)));
      reach.forEach((n) => fail(`${at}: "${n}" is never reached by Tab`));
    }, { widths: [[1280, 720], [375, 812]], themes: ['light', 'dark'] });
  },

  async motion() {
    await withPages(async ({ page, p, w }) => {
      const moving = () => page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && (a.effect?.getComputedTiming().duration || 0) > 20).map((a) => a.animationName || a.transitionProperty || 'animation'));
      let m = await moving(); if (m.length) fail(`${p} ${w}: on load ${m}`);
      await page.click('[data-vc-theme-toggle]'); m = await moving(); if (m.length) fail(`${p} ${w}: on theme switch ${m}`);
      if (w < 768) { await page.click('.vc-header__toggle'); m = await moving(); if (m.length) fail(`${p} ${w}: on opening the menu ${m}`); }
    }, { widths: [[1280, 720], [375, 812]], reducedMotion: 'reduce' });
  },

  readme() {
    const r = read('README.md');
    const full = (read('vici/README.md').match(/\b([0-9a-f]{40})\b/) || [])[1];
    if (!full || !(r.includes(full) || r.includes(full.slice(0, 7)))) fail('README.md does not name the pinned commit');
    const js = read('js/site.js');
    const fields = new Set([...js.matchAll(/entry\.([a-z]+)/g)].map((m) => m[1]));
    for (const f of fields) if (!new RegExp(`\\b${f}:`).test(r)) fail(`README.md does not document the field ${f}`);
    if (!/page icon/i.test(r) || !/`globe`/.test(r) || !/`grid`/.test(r)) fail('README.md lacks the icon rule with the 2.0 names');
    const without = r.replace(/<!-- 1x-names -->[\s\S]*?<!-- \/1x-names -->/g, '');
    for (const w of [/hexagon/i, /honeycomb/i, /Bricolage/, /\bInter\b/, /pastel/i, /lilac/, /\bteal\b/, /fjord/, /globe-hex/, /(?<!vici-)theme\.js/, /ddb0b95/]) if (w.test(without)) fail(`README.md still says ${w}`);
    for (const h of ['Add a prototype', 'Add an article', 'Update the CV', 'Replace the portrait', 'Publish']) if (!r.includes(h)) fail(`README.md lacks the section "${h}"`);
  },

  'no-images'() {
    const imgs = git('ls-files').split('\n').filter((f) => /\.(png|jpe?g|gif|webp|avif|bmp)$/i.test(f) && !/^(vici|documents)\//.test(f));
    imgs.forEach((f) => fail(`image committed: ${f}`));
  },

  live() {
    git('fetch -q origin main');
    for (const p of PAGES) {
      const live = execSync(`curl -sfL --max-time 60 https://victorpflueger.github.io/VIP/${p}`, { maxBuffer: 16 << 20 });
      const main = execSync(`git show origin/main:${p}`, { cwd: ROOT, maxBuffer: 16 << 20 });
      if (!live.equals(main)) fail(`live ${p} differs from main's`);
    }
    if (!git('show origin/main:index.html').includes('vici/dist/vici-theme.js')) fail('main is not the rebuild');
  },
};

const name = process.argv[2];
if (!gates[name]) { console.error(`usage: node history/checks/site-checks.mjs <${Object.keys(gates).join('|')}>`); process.exit(2); }
try { await gates[name](); } catch (e) { fail(`stopped: ${e.stack || e}`); }
if (problems.length) { console.log(problems.join('\n')); console.log(`GATE ${name} FAILED (${problems.length})`); process.exit(1); }
console.log(`GATE ${name} OK`);
