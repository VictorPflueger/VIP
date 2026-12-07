// Every page asks for site.css, site.js and the data files with the new version, so browsers drop the old
// home page's styles; Vici's files keep theirs. Negative control: main before this change fails.
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
const NEW = '20261207c';
const check = (read) => {
  const bad = [];
  for (const p of ['index.html', 'prototypes.html', 'articles.html']) {
    const html = read(p);
    const own = [...html.matchAll(/(?:href|src)="((?:css|js|data)\/[^"]+)"/g)].map((m) => m[1]);
    if (!own.length) bad.push(`${p}: no own files`);
    own.filter((u) => !u.endsWith(`?v=${NEW}`)).forEach((u) => bad.push(`${p}: ${u}`));
    [...html.matchAll(/(?:href|src)="(vici\/dist\/[^"]+)"/g)].map((m) => m[1]).filter((u) => !u.endsWith('?v=2.0.0-bc5a0e6')).forEach((u) => bad.push(`${p}: ${u}`));
  }
  return bad;
};
const now = check((p) => readFileSync(p, 'utf8'));
const base = check((p) => execSync(`git show c7e7040:${p}`, { encoding: 'utf8' }));
if (!base.length) now.push('negative control: main before the change (c7e7040) passes');
console.log(now.length ? now.join('\n') : 'VERSIONS OK');
