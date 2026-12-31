#!/usr/bin/env node
/**
 * Share pictures (WhatsApp, Facebook, LinkedIn, X): one 1200 x 630 JPG per page, public/social/card-<name>.jpg,
 * with the page's own title, the church's logo and a quiet photo.
 * Run after changing a title:  CHROME=/usr/bin/google-chrome node scripts/share-cards.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const b64 = (p, type) => `data:${type};base64,${readFileSync(p).toString('base64')}`;
const font = (pkg, f) => b64(`node_modules/@fontsource/${pkg}/files/${f}.woff2`, 'font/woff2');
const CARDS = [
  ['home', 'Experience the fire of revival', 'photos/stock-39009428', '50% 45%'],
  ['about', 'A home for all nations', 'community/community-celebration', '50% 30%'],
  ['team', 'The people who serve you', 'church/praise-03', '50% 40%'],
  ['ministries', 'Faith that serves every generation', 'community/women-in-african-attire', '50% 30%'],
  ['services', 'Sunday 10 AM. Wednesday 7 PM.', 'photos/stock-7520351', '60% 40%'],
  ['gallery', 'Life in our church', 'church/worship-01', '55% 35%'],
  ['media', 'Watch, read and pray', 'photos/open-bible-dim', '50% 55%'],
  ['giving', 'Give with love', 'community/packing-food-bags', '50% 60%'],
  ['equipment', 'Give equipment', 'photos/church-equipment-technology-items-cameras-684a', '50% 50%'],
  ['volunteer', 'Give your time', 'community/food-bank-volunteers', '50% 50%'],
  ['contact', 'How can we pray for you?', 'photos/stock-18491815', '50% 40%'],
  ['founder', '“Here am I. Send me.”', 'photos/stock-14166158', '50% 45%'],
];
mkdirSync('public/social', { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const logo = b64('public/brand/icon-512.png', 'image/png');
// The team page shows the team itself: everyone in src/content/team.ts, in the same order.
const PEOPLE = [...readFileSync('src/content/team.ts', 'utf8').matchAll(/photo: '([^']+)'/g)].map((m) => b64(`public${m[1]}`, 'image/webp'));
const team = (title) => `<div style="position:absolute;inset:0;background:linear-gradient(120deg,#fbf3dc,#f6f5fa 45%,#dddcf0);color:#2f2e4e;padding:30px 28px">
<div style="display:flex;align-items:center;gap:20px;height:120px"><img src="${logo}" width="104"><div><h1 style="font-size:62px;max-width:none">${title}</h1><div style="font-size:29px;margin-top:4px">Jesus Revival for All Nations, Brampton</div></div></div>
<div style="display:grid;grid-template-columns:348px repeat(4,1fr);grid-template-rows:213px 213px;gap:12px;margin-top:14px">${PEOPLE.map((p, i) => `<div style="border-radius:20px;background:url(${p}) 50% ${i ? '18%' : '50%'}/cover${i ? '' : ';grid-row:span 2'}"></div>`).join('')}</div></div>`;
for (const [name, title, photo, focus] of CARDS) {
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:A;font-weight:800;src:url(${font('alegreya', 'alegreya-latin-800-normal')})}
@font-face{font-family:S;font-weight:500;src:url(${font('alegreya-sans', 'alegreya-sans-latin-500-normal')})}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;position:relative;overflow:hidden;color:#fff;font-family:S;background:#25243f}
.p{position:absolute;inset:0;background:url(${b64(`public/media/${photo}.webp`, 'image/webp')}) ${focus}/cover;filter:brightness(.7)}
.s{position:absolute;inset:0;background:linear-gradient(to right,rgba(24,22,41,.86),rgba(24,22,41,.3)),linear-gradient(to top,rgba(24,22,41,.7),transparent 60%)}
.c{position:absolute;inset:60px 70px;display:flex;flex-direction:column;justify-content:space-between}
.b{display:flex;align-items:center;gap:24px;font-size:38px}.b img{width:112px}
h1{font:800 104px/.98 A;letter-spacing:-.015em;max-width:960px;text-wrap:balance}
.f{display:flex;justify-content:space-between;font-size:31px;color:#f9edcd}</style>
<div class="p"></div><div class="s"></div><div class="c"><div class="b"><img src="${logo}"><span>Jesus Revival for All Nations</span></div><h1>${title}</h1><div class="f"><span>101 West Drive, Unit 7, Brampton</span><span>jesusrevivalforallnations.com</span></div></div>`);
  await page.evaluate(() => document.fonts.ready);
  if (name === 'team') await page.evaluate((html) => document.body.insertAdjacentHTML('beforeend', html), team(title));
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
  writeFileSync(`public/social/card-${name}.jpg`, await page.screenshot({ type: 'jpeg', quality: 84 }));
}
await browser.close();
console.log(`${CARDS.length} share pictures written`);
