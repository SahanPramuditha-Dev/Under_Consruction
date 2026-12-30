// Takes a picture of the top of every sample website, for the big screen, the laptop and the phone in the shop.
// The business name is left out, and written down in names.json, because the shop writes the visitor's own name there.
// Run it after a change in src/components/Samples.astro or src/samples/site.css. It needs Playwright: PLAYWRIGHT=<its folder> node scripts/sample-screens.mjs
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join } from 'node:path';
import sharp from 'sharp';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? 'playwright');
const bench = 'src/pages/sample-bench.astro';
const out = 'src/samples/screens';
writeFileSync(bench, `---
import '@fontsource-variable/hanken-grotesk/wght.css';
import Samples from '../components/Samples.astro';
---
<html lang="en"><meta charset="utf-8" /><body style="margin:0"><Samples /><div id="s" style="height:100vh"></div>
<script>import { sampleSite } from '../samples/site'; (window as any).site = sampleSite(document.getElementById('s')!, true);</script></body></html>`);
try {
  execFileSync(process.execPath, [join('node_modules', 'astro', 'bin', 'astro.mjs'), 'build', '--outDir', '/tmp/sample-bench'], { stdio: 'ignore' });
} finally {
  rmSync(bench);
}
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = createServer((q, r) => {
  const path = q.url.endsWith('/') ? `${q.url}index.html` : q.url;
  try {
    const file = readFileSync(join('/tmp/sample-bench', path));
    r.setHeader('content-type', types[extname(path)] ?? 'application/octet-stream').end(file);
  } catch {
    r.writeHead(404).end();
  }
}).listen(0);
await new Promise((ok) => server.on('listening', ok));
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const names = {};
const kinds = ['shop', 'cafe', 'salon', 'clothes', 'guests', 'repair'];
await Promise.all(kinds.flatMap((kind) => [['wide', 1280, 800], ['phone', 390, 806]].map(async ([screen, width, height]) => {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(`http://localhost:${server.address().port}/sample-bench/`);
  names[`${kind}-${screen}`] = await page.evaluate(async (kind) => {
    site.show(kind);
    const root = document.getElementById('s').shadowRoot;
    root.querySelector('.scroll').style.scrollbarWidth = 'none';
    await Promise.all([...root.querySelectorAll('img')].map((i) => { i.loading = 'eager'; return i.decode().catch(() => 0); }));
    await document.fonts.ready;
    const mark = root.querySelector('header .mark');
    const { color, ...look } = Object.fromEntries(['color', 'fontSize', 'fontWeight', 'fontFamily'].map((k) => [k, getComputedStyle(mark)[k]]));
    const base = document.createElement('span');
    base.style.cssText = 'display:inline-block;width:0;height:0';
    mark.prepend(base);
    const box = mark.getBoundingClientRect();
    const y = base.getBoundingClientRect().bottom;
    base.remove();
    mark.style.color = 'transparent';
    const middle = kind === 'guests' || (kind === 'clothes' && innerWidth > 760);
    return { x: Math.round(middle ? innerWidth / 2 : box.left), y: Math.round(y), size: parseFloat(look.fontSize), weight: look.fontWeight, type: look.fontFamily.split(',')[0].replaceAll('"', ''), colour: color, middle };
  }, kind);
  await page.waitForTimeout(200);
  await sharp(await page.screenshot()).webp({ quality: 78 }).toFile(join(out, `${kind}-${screen}.webp`));
  await page.close();
})));
await browser.close();
server.close();
writeFileSync(join(out, 'names.json'), `${JSON.stringify(Object.fromEntries(Object.entries(names).sort()), null, 1)}\n`);
