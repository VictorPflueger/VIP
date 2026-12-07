// Gates for the Dec 2026 whole-site concepts. Usage: node check-concepts.cjs render|first-view [folder]
// render: every page at 1920, 1280, 768, 375 and 320 px in light and dark, no sideways scroll, no errors, nothing external.
// first-view: on a.html, b.html and c.html no prototype name is visible in the first 1440 x 900 px view.
const { chromium } = require('playwright');
const dir = process.argv[3] || '/mnt/project-files/design-concepts';
const NAMES = ['Repack Pilot','Rebate Hunter','Navigator','Sovereignty','Dispatch'];
(async () => {
  const b = await chromium.launch(); const errs = [];
  if (process.argv[2] === 'render') {
    for (const f of ['index','a','b','c']) for (const t of ['light','dark']) for (const w of [1920,1280,768,375,320]) {
      const p = await (await b.newContext({ viewport: { width: w, height: 900 } })).newPage();
      p.on('pageerror', e => errs.push(f + ': ' + e.message));
      p.on('requestfailed', r => errs.push(f + ': failed ' + r.url()));
      await p.goto('file://' + dir + '/' + f + '.html');
      await p.evaluate(t => document.documentElement.setAttribute('data-theme', t), t);
      const r = await p.evaluate(() => ({ sx: document.documentElement.scrollWidth - innerWidth,
        ext: [...document.querySelectorAll('[src],link[href]')].filter(e => /^https?:/.test(e.getAttribute('src') || e.getAttribute('href'))).length }));
      if (r.sx > 0) errs.push(`${f} ${t} ${w}: sideways`); if (r.ext) errs.push(f + ': external file');
    }
    console.log(errs.length ? errs.join('\n') : 'RENDER OK');
  } else {
    for (const f of ['a','b','c']) {
      const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
      await p.goto('file://' + dir + '/' + f + '.html');
      const txt = await p.evaluate(() => [...document.querySelectorAll('main *')].filter(e => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && e.children.length === 0; }).map(e => e.textContent).join(' '));
      const hit = NAMES.filter(n => txt.includes(n)); if (hit.length) errs.push(f + ': ' + hit);
      if (!txt.includes('Victor') && !txt.includes('everyday')) errs.push(f + ': first view not about Victor');
    }
    console.log(errs.length ? errs.join('\n') : 'FIRST VIEW OK');
  }
  await b.close();
})();
