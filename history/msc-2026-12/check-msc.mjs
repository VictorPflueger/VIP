// Gate check for adding the finished M.Sc. to the home page cover facts.
// Prints "GATE msc OK" only when every assertion holds.
import { readFileSync } from 'node:fs';
const html = readFileSync('index.html', 'utf8');
const facts = html.match(/<ul class="site-cover__facts">([\s\S]*?)<\/ul>/);
const fail = (m) => { console.log('FAIL ' + m); process.exit(1); };
if (!facts) fail('no cover facts list');
const items = facts[1].match(/<li>[\s\S]*?<\/li>/g) || [];
if (items.length !== 4) fail(`expected 4 cover facts, found ${items.length}`);
const text = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
const msc = items.findIndex((i) => text(i).startsWith('M.Sc. in Big Data & Business Analytics'));
const mba = items.findIndex((i) => text(i).startsWith('MBA in Artificial Intelligence'));
if (msc < 0) fail('no M.Sc. line on the cover');
if (mba < 0) fail('MBA line is gone');
if (msc > mba) fail('M.Sc. should come before the MBA');
if (!/top graduate in 2023/.test(text(items[msc]))) fail('M.Sc. line lacks "top graduate in 2023"');
if (!/class="vc-icon vc-icon--[a-z-]+" aria-hidden="true"/.test(items[msc])) fail('M.Sc. line lacks a decorative Vici icon');
if (!/data-vc-verbatim>M\.Sc\.</.test(items[msc])) fail('M.Sc. not marked verbatim');
// Facts must agree with the Education section further down the page
if (!/M\.Sc\. Big Data &amp; Business Analytics<\/span><span class="site-fact__sub"><span data-vc-verbatim>FOM University of Applied Sciences<\/span> · Top graduate, 2023/.test(html)) fail('Education section no longer says FOM, top graduate, 2023');
if (/[–—]/.test(text(items[msc]))) fail('dash in M.Sc. line');
console.log('GATE msc OK');
