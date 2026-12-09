// Gate check for the Reefer Watch card (Dec 2026). Run from the repository's folder.
// Needs the prototype's repository in PROTOS_DIR (or ../protos)/ContainerMaintenance and Playwright
// (PLAYWRIGHT_MODULE or npm's global folder). Prints "GATE reefer OK" only when every assertion passed.
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();
const PROTO = join(resolve(process.env.PROTOS_DIR || '../protos'), 'ContainerMaintenance');
const problems = [];
const fail = (m) => problems.push(m);
const load = (src) => { const sb = { window: {} }; vm.runInNewContext(src, sb); return sb.window.PROTOTYPES; };

// What the prototype says about itself, read from its own repository.
const page = readFileSync(join(PROTO, 'index.html'), 'utf8');
const fav = readFileSync(join(PROTO, 'favicon.svg'), 'utf8');
const title = (page.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
const brand = page.match(/class="vc-header__brand"><span class="vc-icon vc-icon--([a-z0-9-]+)"[^>]*><\/span>([^<]+)</) || [];
const favIcon = (fav.match(/Vici 2\.0's ([a-z0-9-]+) icon/) || [])[1];
const meta = (page.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
if (!brand[1] || brand[1] !== favIcon) fail(`prototype band icon ${brand[1]} vs favicon ${favIcon}`);
const name = (brand[2] || '').trim();
if (!name || !title.startsWith(name)) fail(`prototype name unclear: ${name} / ${title}`);

// The data entry.
const data = load(readFileSync(join(ROOT, 'data/prototypes.js'), 'utf8'));
const card = data.find((d) => d.name === name);
if (!card) fail(`data/prototypes.js has no card named ${name}`);
else {
  if (card.icon !== brand[1]) fail(`card icon ${card.icon}, page icon ${brand[1]}`);
  if (card.url !== 'https://victorpflueger.github.io/ContainerMaintenance/') fail(`url ${card.url}`);
  if (card.code !== 'https://github.com/VictorPflueger/ContainerMaintenance') fail(`code ${card.code}`);
  if ((card.group || 'functional') !== 'functional' || card.kind !== 'prototype') fail('not a functional prototype');
  // the description's claims come from the prototype's own description
  for (const w of ['three AI agents', 'refrigerated containers', 'bay plan', 'alarm', 'cheapest port for spare parts']) {
    if (!card.description.includes(w) || !meta.includes(w)) fail(`description and the page's own disagree on "${w}"`);
  }
  if (!/container maintenance/i.test(title) || !/container maintenance/i.test(card.subtitle)) fail(`subtitle ${card.subtitle} vs title ${title}`);
  const fn = data.filter((d) => (d.group || 'functional') === 'functional');
  if (fn[fn.length - 1] !== card) fail('not the last functional card');
}
// Negative control: main has no such card, so this check would fail there.
const main = load(execSync('git show origin/main:data/prototypes.js', { cwd: ROOT, encoding: 'utf8' }));
if (main.some((d) => d.name === name)) fail('negative control broken: main already has the card');

// The rendered card, opened from disk.
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || `${execSync('npm root -g').toString().trim()}/playwright`);
const browser = await chromium.launch();
try {
  for (const colorScheme of ['light', 'dark']) {
    const p = await (await browser.newContext({ viewport: { width: 375, height: 800 }, colorScheme })).newPage();
    const errs = []; p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
    await p.goto(`file://${join(ROOT, 'prototypes.html')}`, { waitUntil: 'load' });
    const r = await p.evaluate((n) => {
      const c = [...document.querySelectorAll('#functional ~ * .vc-card, section.site-group .vc-card')].find((x) => x.querySelector('.vc-card__title')?.textContent.trim() === n);
      if (!c) return null;
      const links = [...c.querySelectorAll('a')];
      return { text: c.innerText, hrefs: links.map((a) => a.href), icon: !!c.querySelector('.site-card-head > .vc-icon--cube'),
        // the title's link stretches over the whole card (Vici's vc-card__link), so its target is the card
        minTarget: Math.min(...links.map((a) => { const b = (a.classList.contains('vc-card__link') && getComputedStyle(a, '::after').position === 'absolute' ? c : a).getBoundingClientRect(); return Math.min(b.width, b.height); })),
        overflow: document.documentElement.scrollWidth > innerWidth };
    }, name);
    if (!r) { fail(`${colorScheme}: card not rendered`); continue; }
    if (!r.icon) fail(`${colorScheme}: rendered card lacks the cube icon`);
    if (!r.hrefs.includes('https://victorpflueger.github.io/ContainerMaintenance/') || !r.hrefs.includes('https://github.com/VictorPflueger/ContainerMaintenance')) fail(`${colorScheme}: links ${r.hrefs}`);
    if (!r.text.includes('Container maintenance at sea') || !r.text.includes('Maritime')) fail(`${colorScheme}: text lacks subtitle or topic`);
    if (r.minTarget < 40) fail(`${colorScheme}: a link is ${r.minTarget} px`);
    if (r.overflow) fail(`${colorScheme}: page scrolls sideways at 375 px`);
    if (errs.length) fail(`${colorScheme}: console ${errs}`);
  }
} finally { await browser.close(); }

if (problems.length) { console.log(problems.join('\n')); console.log(`GATE reefer FAILED (${problems.length})`); process.exit(1); }
console.log('GATE reefer OK');
