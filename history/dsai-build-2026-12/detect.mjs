// Runs Impeccable's design detector over the tab's files and prints "DETECT OK 0 findings" when it finds nothing.
// Needs IMPECCABLE (the path of the impeccable launcher); without it the gate fails rather than passing silently.
import { execFileSync } from 'node:child_process';
const bin = process.env.IMPECCABLE || '/root/.claude/plugins/synced/dcbc5c36-f4ee-4c35-99d7-6a46ab2f6bf3_64fe58e5-e5a5-4447-bb79-61ebc9352f0e/impeccable/skills/impeccable/scripts/impeccable';
const files = ['data-science-ai.html', 'topic.html', 'css/site.css', 'js/topics.js'];
let out;
try { out = execFileSync(bin, ['detect', '--json', ...files], { encoding: 'utf8', timeout: 300000 }); } catch (e) { console.log(`the detector did not run: ${e.message}`); process.exit(1); }
const found = JSON.parse(out.trim() || 'null');
if (!Array.isArray(found)) { console.log('the detector gave no list'); process.exit(1); }
if (found.length) { console.log(JSON.stringify(found, null, 2)); console.log(`DETECT FAILED ${found.length} findings`); process.exit(1); }
console.log('DETECT OK 0 findings');
