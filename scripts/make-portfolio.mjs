// Builds public/molly-butler-portfolio.pdf: a landscape PDF with a cover, the picks below
// (one per page, uncropped, with titles) and a contact page.
// Run with:  node --experimental-strip-types scripts/make-portfolio.mjs
// (needs Playwright with Chromium installed; set PLAYWRIGHT_PATH if it isn't installed in this project)
import sharp from 'sharp';
import { readFileSync, statSync } from 'node:fs';
import { site, artwork } from '../src/data/content.ts';

// The pieces in the PDF, in order (file names from /artwork).
const picks = [
  'good-bear-story-time.jpg',
  'once-teacup-fairies.jpg',
  'once-mushroom-cottage.jpg',
  'town-canal-house.jpg',
  'sea-cheeky-dolphin.jpg',
  'sea-afternoon-sail.jpg',
  'town-snowy-village.jpg',
  'pig-full-speed.jpg',
  'castle-princes-pet.jpg',
  'cosy-bunny-tv-bed.jpg',
  'food-dutch-flying-pig.jpg',
  'sea-seal-card-game.jpg',
];

const root = new URL('../', import.meta.url).pathname;
const img = async (file, max = 1700) => {
  const buf = await sharp(`${root}artwork/${file}`).rotate().resize({ width: max, height: max, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
};
const font = (pkg, file) => `data:font/woff2;base64,${readFileSync(`${root}node_modules/@fontsource/${pkg}/files/${file}`).toString('base64')}`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const pieces = [];
for (const file of picks) {
  const a = artwork.find((x) => x.file === file);
  if (!a) throw new Error(`${file} is not in the artwork list in content.ts`);
  pieces.push({ ...a, src: await img(file) });
}
const bunny = `data:image/png;base64,${(await sharp(`${root}artwork/friends/bunny.png`).resize({ height: 400 }).png().toBuffer()).toString('base64')}`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Hand;font-weight:800;src:url(${font('shantell-sans', 'shantell-sans-latin-800-normal.woff2')})}
@font-face{font-family:Hand;font-weight:400;src:url(${font('shantell-sans', 'shantell-sans-latin-400-normal.woff2')})}
@font-face{font-family:Body;src:url(${font('karla', 'karla-latin-400-normal.woff2')})}
@page{size:297mm 210mm;margin:0}
*{box-sizing:border-box;margin:0}
body{font-family:Body,sans-serif;color:#2a2522}
.page{width:297mm;height:210mm;background:#f7f0e2;page-break-after:always;position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14mm 18mm}
.page:last-child{page-break-after:auto}
.art{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;width:100%}
.art img{max-width:100%;max-height:100%;object-fit:contain;background:#fffdf8;padding:4mm;box-shadow:0 1mm 4mm rgba(60,40,20,.18)}
.title{font-family:Hand;font-size:17pt;margin-top:6mm}
.num{position:absolute;right:12mm;bottom:9mm;font-family:Hand;font-size:10pt;color:#6f645b}
.name{position:absolute;left:12mm;bottom:9mm;font-family:Hand;font-size:10pt;color:#6f645b}
.cover{flex-direction:row;gap:16mm;justify-content:space-between;padding:20mm 24mm}
.cover .left{flex:1}
.hi{font-family:Hand;color:#c63d29;font-size:18pt}
h1{font-family:Hand;font-weight:800;font-size:58pt;line-height:1;margin-top:3mm}
.mark{background:linear-gradient(transparent 60%,#f2b632 60%,#f2b632 90%,transparent 90%);padding:0 2mm}
.role{font-size:17pt;color:#5f554d;margin-top:6mm}
.cover .art{flex:0 0 46%;height:100%}
.contact{text-align:center}
.contact h2{font-family:Hand;font-weight:800;font-size:40pt}
.contact p{font-size:16pt;margin-top:5mm;color:#5f554d}
.contact .big{font-family:Hand;font-size:24pt;color:#2a2522;margin-top:9mm}
.bun{height:42mm;margin-bottom:6mm}
</style></head><body>
<section class="page cover">
  <div class="left"><p class="hi">portfolio</p><h1>Molly<br><span class="mark">Butler</span></h1><p class="role">${esc(site.intro)}</p><p class="role">${esc(site.url.replace('https://', ''))}</p></div>
  <div class="art"><img src="${pieces[0].src}"></div>
</section>
${pieces.map((p, i) => `<section class="page"><div class="art"><img src="${p.src}"></div><p class="title">${esc(p.title)}</p><span class="name">${esc(site.name)}</span><span class="num">${i + 1} / ${pieces.length}</span></section>`).join('\n')}
<section class="page contact">
  ${bunny ? `<img class="bun" src="${bunny}">` : ''}
  <h2>Say hello!</h2>
  <p>${esc(site.intro)}</p>
  <p class="big">${esc(site.email)}</p>
  <p>${esc(site.url.replace('https://', ''))} · Instagram ${esc(site.instagram.handle)}</p>
</section>
</body></html>`;

const { chromium } = (await import(process.env.PLAYWRIGHT_PATH ?? 'playwright')).default ?? (await import(process.env.PLAYWRIGHT_PATH ?? 'playwright'));
const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const out = `${root}public/molly-butler-portfolio.pdf`;
await page.pdf({ path: out, width: '297mm', height: '210mm', printBackground: true });
await browser.close();
console.log(`Saved ${out} (${(statSync(out).size / 1e6).toFixed(1)} MB, ${pieces.length + 2} pages)`);
