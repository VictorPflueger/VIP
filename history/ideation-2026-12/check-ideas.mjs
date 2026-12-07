// Checks for the design-ideas page (history/ideation-2026-12/GATES.md).
// Usage: node history/ideation-2026-12/check-ideas.mjs <static|proposals|words|render|site-untouched> [page]
// The page defaults to /mnt/project-files/design-ideas/index.html; ViciDesign is expected at ../ViciDesign.
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { dirname, resolve, join } from 'node:path';
import { createRequire } from 'node:module';

const mode = process.argv[2];
const page = resolve(process.argv[3] || '/mnt/project-files/design-ideas/index.html');
const dir = dirname(page);
const repo = resolve(dirname(new URL(import.meta.url).pathname), '..', '..');
const vici = resolve(repo, '..', 'ViciDesign');
const fail = (m) => { console.log('FAIL: ' + m); process.exit(1); };
const html = () => readFileSync(page, 'utf8');
const text = (h) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');

if (mode === 'static') {
  const h = html();
  const refs = [...h.matchAll(/<(?:link|script|img|source)\b[^>]*?\b(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  const urls = [...h.matchAll(/url\(\s*['"]?([^'")]+)/g)].map((m) => m[1]);
  const remote = [...refs, ...urls].filter((u) => /^(https?:)?\/\//.test(u));
  if (remote.length) fail('loads from another host: ' + remote.join(', '));
  const missing = refs.filter((u) => !u.startsWith('data:') && !existsSync(join(dir, u.split(/[?#]/)[0])));
  if (missing.length) fail('missing local files: ' + missing.join(', '));
  const ours = join(dir, 'vici/dist/vici.min.css');
  if (!existsSync(ours)) fail('no vici/dist/vici.min.css beside the page');
  if (sha(ours) !== sha(join(vici, 'dist/vici.min.css'))) fail('vici.min.css differs from ViciDesign');
  const head = execSync('git rev-parse --short HEAD', { cwd: vici }).toString().trim();
  if (head !== 'bc5a0e6') fail('ViciDesign clone is at ' + head + ', not bc5a0e6');
  console.log(`STATIC OK (${refs.length} local references, vici ${head})`);
} else if (mode === 'proposals') {
  const h = html();
  const props = [...h.matchAll(/<article class="idea"[\s\S]*?<\/article>/g)].map((m) => m[0]);
  if (props.length < 10) fail('only ' + props.length + ' proposals');
  const forVici = [];
  for (const p of props) {
    const id = (p.match(/id="([^"]+)"/) || [])[1] || '?';
    if (!/class="[^"]*\bmock\b/.test(p)) fail(id + ' has no mockup');
    const fit = (p.match(/data-fit="([^"]+)"/) || [])[1];
    if (!['vici', 'for-vici'].includes(fit)) fail(id + ' has no fit tag');
    if (!/class="idea__why"/.test(p)) fail(id + ' does not say what it answers');
    if (!/data-pick="/.test(p)) fail(id + ' has no pick control');
    if (fit === 'for-vici') forVici.push(id);
  }
  const summary = (h.match(/<section[^>]*id="for-vici"[\s\S]*?<\/section>/) || [''])[0];
  const absent = forVici.filter((id) => !summary.includes('#' + id));
  if (absent.length) fail('For Vici proposals missing from the summary: ' + absent.join(', '));
  console.log(`PROPOSALS OK (${props.length} proposals, ${forVici.length} For Vici)`);
} else if (mode === 'words') {
  const t = text(html());
  const bad = t.match(/.{0,30}(\s[–—-]\s|—).{0,30}/g);
  if (bad) fail('dash as punctuation: ' + bad.slice(0, 5).join(' | '));
  console.log('WORDS OK');
} else if (mode === 'render') {
  const require = createRequire(import.meta.url);
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const problems = [];
  for (const scheme of ['light', 'dark']) {
    for (const w of [1920, 1280, 768, 375, 320]) {
      const pg = await b.newPage({ viewport: { width: w, height: 900 }, colorScheme: scheme });
      const errs = [];
      pg.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
      pg.on('pageerror', (e) => errs.push(e.message));
      await pg.goto('file://' + page);
      await pg.evaluate(() => document.fonts.ready);
      const r = await pg.evaluate(() => {
        const over = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        const fonts = ['Source Serif 4', 'Source Sans 3'].filter((f) => !document.fonts.check(`16px "${f}"`));
        const small = [];
        for (const el of document.querySelectorAll('body *')) {
          if (!el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
          const cs = getComputedStyle(el); const rc = el.getBoundingClientRect();
          if (cs.visibility === 'hidden' || cs.display === 'none' || rc.width === 0 || el.closest('.vc-visually-hidden,[aria-hidden="true"] svg')) continue;
          if (parseFloat(cs.fontSize) < 12.99) small.push(el.tagName + '.' + el.className + ' ' + cs.fontSize);
        }
        return { over, fonts, small: small.slice(0, 5) };
      });
      const tag = `${scheme} ${w}px`;
      if (r.over > 0) problems.push(`${tag}: scrolls sideways by ${r.over} px`);
      if (r.fonts.length) problems.push(`${tag}: fonts not loaded ${r.fonts}`);
      if (r.small.length) problems.push(`${tag}: text under 13 px ${r.small.join('; ')}`);
      if (errs.length) problems.push(`${tag}: errors ${errs.join('; ')}`);
      await pg.close();
    }
  }
  await b.close();
  if (problems.length) fail(problems.join('\n'));
  console.log('RENDER OK (10 renders)');
} else if (mode === 'site-untouched') {
  execSync('git fetch -q origin main', { cwd: repo });
  const diff = execSync('git diff --name-only origin/main -- index.html prototypes.html articles.html css js data vici documents README.md', { cwd: repo }).toString().trim();
  if (diff) fail('site files changed: ' + diff);
  console.log('SITE UNTOUCHED');
} else {
  fail('unknown mode ' + mode);
}
