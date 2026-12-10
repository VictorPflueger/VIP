// README.md and data/prototypes.js both explain the card's lang field. Prints "LANG DOCUMENTED" only then.
import { readFileSync } from 'node:fs';
const r = readFileSync('README.md', 'utf8'), d = readFileSync('data/prototypes.js', 'utf8');
const ok = /lang: "de",\s+\/\/ optional: the name's language/.test(r) && /Give `lang` when the name is not English/.test(r) && /\* +lang +The language of the name/.test(d);
console.log(ok ? 'LANG DOCUMENTED' : 'lang field not documented');
process.exit(ok ? 0 : 1);
