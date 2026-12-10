// Gate check for the Feinplaner and Fplo Lotse cards (Dec 2026). Run from the repository's folder.
// Needs both prototypes' repositories in PROTOS_DIR (or ../protos)/FPE-Prototyp and /FPLO-Prototyp, and
// Playwright (PLAYWRIGHT_MODULE or npm's global folder). Prints "GATE fpe-fplo OK" only when every assertion passed.
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();
const PROTOS = resolve(process.env.PROTOS_DIR || '../protos');
const problems = [];
const fail = (m) => problems.push(m);
const load = (src) => { const sb = { window: {} }; vm.runInNewContext(src, sb); return sb.window.PROTOTYPES; };

// Each card's claims: [what the card says in English, what the prototype says of itself in German].
const CARDS = [
  { repo: 'FPE-Prototyp', claims: [['five steps', 'fünf Schritten'], ['construction timetables', 'Baufahrpl'], ['by deadline', 'nach Frist'], ['six rules', 'sechs Regeln'], ['approves', 'gibt frei']],
    subtitle: [/construction timetables/i, /Baufahrpläne/], note: 'synthetic data' },
  { repo: 'FPLO-Prototyp', claims: [['six steps', 'sechs Schritten'], ['read, check and act on', 'lesen, zu prüfen und umzusetzen'], ['late timetable order', 'verspätete Fahrplananordnung'], ['railway company', 'Bahnunternehmen'], ['planner decides', 'Planerin entscheidet']],
    subtitle: [/timetable orders/i, /Fahrplananordnungen/], note: 'invented data' },
];

const data = load(readFileSync(join(ROOT, 'data/prototypes.js'), 'utf8'));
const fn = data.filter((d) => (d.group || 'functional') === 'functional');
const main = load(execSync('git show origin/main:data/prototypes.js', { cwd: ROOT, encoding: 'utf8' }));
for (const [i, c] of CARDS.entries()) {
  const dir = join(PROTOS, c.repo);
  const page = readFileSync(join(dir, 'index.html'), 'utf8');
  const readme = readFileSync(join(dir, 'README.md'), 'utf8');
  const fav = readFileSync(join(dir, 'favicon.svg'), 'utf8');
  const title = (page.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const brand = page.match(/class="vc-header__brand"><span class="vc-icon vc-icon--([a-z0-9-]+)"[^>]*><\/span>([^<]+)</) || [];
  const favIcon = (fav.match(/Vici 2\.0's ([a-z0-9-]+) icon/) || [])[1];
  const own = page + readme;
  if (!brand[1] || brand[1] !== favIcon) fail(`${c.repo}: band icon ${brand[1]} vs favicon ${favIcon}`);
  const name = (brand[2] || '').trim();
  if (!name || !title.startsWith(name)) fail(`${c.repo}: name unclear: ${name} / ${title}`);
  c.name = name; c.icon = brand[1];
  if (!/<html lang="de"/.test(page)) fail(`${c.repo}: page is not German, so lang "de" would be wrong`);
  const card = data.find((d) => d.name === name);
  if (!card) { fail(`data/prototypes.js has no card named ${name}`); continue; }
  if (card.icon !== brand[1]) fail(`${name}: card icon ${card.icon}, page icon ${brand[1]}`);
  if (card.lang !== 'de') fail(`${name}: lang ${card.lang}, not de`);
  if (card.url !== `https://victorpflueger.github.io/${c.repo}/`) fail(`${name}: url ${card.url}`);
  if (card.code !== `https://github.com/VictorPflueger/${c.repo}`) fail(`${name}: code ${card.code}`);
  if ((card.group || 'functional') !== 'functional' || card.kind !== 'prototype') fail(`${name}: not a functional prototype`);
  for (const [en, de] of c.claims) {
    if (!card.description.includes(en)) fail(`${name}: description lacks "${en}"`);
    if (!own.includes(de)) fail(`${name}: the prototype does not say "${de}", so "${en}" is not its own claim`);
  }
  if (!c.subtitle[0].test(card.subtitle) || !c.subtitle[1].test(title)) fail(`${name}: subtitle ${card.subtitle} vs title ${title}`);
  if (!card.note.includes(c.note) || !card.note.includes('In German')) fail(`${name}: note ${card.note}`);
  if (fn[fn.length - 2 + i] !== card) fail(`${name}: not at position ${i + 1} of the last two functional cards`);
  // Negative control: main has no such card, so this check would fail there.
  if (main.some((d) => d.name === name)) fail(`negative control broken: main already has ${name}`);
}

// The rendered cards, opened from disk.
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || `${execSync('npm root -g').toString().trim()}/playwright`);
const browser = await chromium.launch();
try {
  for (const colorScheme of ['light', 'dark']) {
    const p = await (await browser.newContext({ viewport: { width: 375, height: 800 }, colorScheme })).newPage();
    const errs = []; p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
    await p.goto(`file://${join(ROOT, 'prototypes.html')}`, { waitUntil: 'load' });
    for (const c of CARDS) {
      const r = await p.evaluate(({ n, icon }) => {
        const c = [...document.querySelectorAll('section.site-group .vc-card')].find((x) => x.querySelector('.vc-card__title')?.textContent.trim() === n);
        if (!c) return null;
        const links = [...c.querySelectorAll('a')];
        return { text: c.innerText, hrefs: links.map((a) => a.href), lang: c.querySelector('.vc-card__link').lang,
          icon: !!c.querySelector(`.site-card-head > .vc-icon--${icon}`),
          // the title's link stretches over the whole card (Vici's vc-card__link), so its target is the card
          minTarget: Math.min(...links.map((a) => { const b = (a.classList.contains('vc-card__link') && getComputedStyle(a, '::after').position === 'absolute' ? c : a).getBoundingClientRect(); return Math.min(b.width, b.height); })),
          overflow: document.documentElement.scrollWidth > innerWidth };
      }, { n: c.name, icon: c.icon });
      if (!r) { fail(`${colorScheme}: ${c.name} not rendered`); continue; }
      if (!r.icon) fail(`${colorScheme}: ${c.name} lacks the ${c.icon} icon`);
      if (r.lang !== 'de') fail(`${colorScheme}: ${c.name} title has lang "${r.lang}"`);
      if (!r.hrefs.includes(`https://victorpflueger.github.io/${c.repo}/`) || !r.hrefs.includes(`https://github.com/VictorPflueger/${c.repo}`)) fail(`${colorScheme}: ${c.name} links ${r.hrefs}`);
      if (!r.text.includes('Rail') || !r.text.includes('In German')) fail(`${colorScheme}: ${c.name} text lacks topic or language note`);
      if (r.minTarget < 40) fail(`${colorScheme}: a link on ${c.name} is ${r.minTarget} px`);
      if (r.overflow) fail(`${colorScheme}: page scrolls sideways at 375 px`);
    }
    if (errs.length) fail(`${colorScheme}: console ${errs}`);
  }
} finally { await browser.close(); }

if (problems.length) { console.log(problems.join('\n')); console.log(`GATE fpe-fplo FAILED (${problems.length})`); process.exit(1); }
console.log('GATE fpe-fplo OK');
