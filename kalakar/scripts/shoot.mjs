#!/usr/bin/env node
// Evidence for the critic: pictures of the page, and the faults a machine can measure.
//
//   npm i playwright-core                       (once, in any folder; uses the Chrome already installed)
//   node shoot.mjs path/to/index.html           or a http:// address
//   node shoot.mjs index.html --out shots --moments 1.5,6,12
//
// Run it from the folder where playwright-core is installed. It writes pictures to --out (default ./shots)
// and prints what it measured. It cannot judge taste, so look at the pictures as well.
// Exit code 1 if a fault was found.

import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2), opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args.splice(i, 2)[1]; };
const out = path.resolve(opt('out', 'shots')), moments = opt('moments', '1.5,6,12').split(',').map(Number), target = args[0];
if (!target) { console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 12).join('\n')); process.exit(2); }
const need = createRequire(path.join(process.cwd(), 'x.js'));
let chromium;
for (const name of ['playwright-core', 'playwright']) { try { ({ chromium } = need(name)); break; } catch { /* try the next one */ } }
if (!chromium) { console.error('Install it first in this folder: npm i playwright-core'); process.exit(2); }

const url = /^https?:/.test(target) ? target : pathToFileURL(path.resolve(target)).href;
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', args: ['--ignore-gpu-blocklist'] })
  .catch(() => chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }));
const faults = [], notes = [];
const fault = (where, text) => { const s = `${where}: ${text}`; if (!faults.includes(s)) faults.push(s); };

async function open(where, { width, height, block3d, ...more }) {
  const ctx = await browser.newContext({ viewport: { width, height }, ...more });
  if (block3d) await ctx.route(/three(@|\.module|\.core)/, (r) => r.abort());
  await ctx.addInitScript(() => { // count animation frames, so a canvas that only draws when someone acts is not taken for motion
    let n = 0; const raf = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (f) => { n++; return raf(f); }; window.__frames = () => n;
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => block3d || fault(where, 'script error: ' + e.message.split('\n')[0]));
  page.on('console', (m) => m.type() === 'error' && !block3d && fault(where, 'console error: ' + m.text().slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 20000 }).catch((e) => { // a slow font server is worth knowing about, not worth stopping for
    if (!/Timeout/.test(e.message)) throw e;
    notes.push(`${where}: the page had not finished loading after 20 seconds. Check the network, then the fonts and scripts it asks for.`);
  });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' }); // smooth scrolling would blur the measurements
  await page.evaluate(() => Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 5000))]));
  // 3D motion parts show a still picture until three.js arrives, then swap in the canvas. Wait for the swap
  // (data-stage on the canvas's wrapper), so a slow download is not taken for motion.
  const parts3d = await page.evaluate(() => [...document.scripts].some((s) => s.textContent.includes('mountStage(')));
  if (parts3d) await page.waitForFunction(() => [...document.querySelectorAll('canvas')].every((c) => c.parentElement?.dataset.stage), null, { timeout: 20000 })
    .catch(() => notes.push(`${where}: the 3D stage had not loaded after 20 seconds. Check that three.js can be fetched.`));
  return page;
}

for (const [where, size] of [['phone', { width: 390, height: 844, hasTouch: true, isMobile: true }], ['desktop', { width: 1440, height: 900 }]]) {
  const page = await open(where, size);
  let at = 0;
  for (const m of moments) { await page.waitForTimeout((m - at) * 1000); at = m; await page.screenshot({ path: path.join(out, `${where}-first-screen-${m}s.png`) }); }
  const found = await page.evaluate(async () => {
    const name = (e) => `<${e.tagName.toLowerCase()}> "${(e.getAttribute('aria-label') || e.innerText || e.name || e.id || '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`;
    const shown = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.opacity !== '0' && !e.closest('[inert], [aria-hidden="true"]'); };
    const wide = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    const list = [];
    if (wide > 0) {
      const who = [...document.body.querySelectorAll('*')].filter((e) => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1 && shown(e)).slice(0, 3).map(name);
      list.push(`scrolls sideways by ${wide}px because of ${who.join(', ') || 'something hidden'}`);
    }
    for (const e of document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, [role=button], [tabindex="0"]')) {
      if (!shown(e) || (e.tagName === 'A' && e.parentElement.matches('p, li, small, figcaption'))) continue; // links inside a sentence are exempt
      const box = (e.closest('label') ?? e).getBoundingClientRect(), own = e.getBoundingClientRect();
      const w = Math.max(box.width, own.width), h = Math.max(box.height, own.height);
      if (w < 43.5 || h < 43.5) list.push(`touch target ${Math.round(w)}x${Math.round(h)}, wants 44x44: ${name(e)}`);
      if (!(e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.innerText?.trim() || e.labels?.length || e.title)) list.push(`has no name for screen readers: ${e.outerHTML.slice(0, 80)}`);
    }
    for (const i of document.images) if (!i.hasAttribute('alt')) list.push(`image without alt: ${i.src.slice(-50)}`);
    for (const c of document.querySelectorAll('canvas')) if (!c.closest('[aria-hidden="true"]') && !c.getAttribute('aria-label')) list.push('canvas needs aria-hidden="true", or a label if it carries information');
    const h1 = document.querySelectorAll('h1').length; if (h1 !== 1) list.push(`${h1} h1 headings, wants 1`);
    if (!document.documentElement.lang) list.push('<html> has no lang');
    const small = [...document.querySelectorAll('p, li, td, label, button, a, small, span')].filter((e) => shown(e) && e.innerText?.trim() && parseFloat(getComputedStyle(e).fontSize) < 13).length;
    if (small) list.push(`${small} pieces of text under 13px`);
    const words = [...document.querySelectorAll('button')].find((b) => /motion|animation/i.test(b.innerText + (b.getAttribute('aria-label') ?? '')));
    const endless = document.getAnimations().some((a) => a.effect?.getComputedTiming().endTime === Infinity && shown(a.effect.target) && !a.effect.target.closest('[aria-busy="true"]'));
    const before = window.__frames?.() ?? 0; await new Promise((r) => setTimeout(r, 700));
    const drawing = !window.__frames || window.__frames() - before > 10; // still drawing frames with nobody touching the page
    if (((document.querySelector('canvas') && drawing) || endless) && !words) list.push('something moves without a pause button (say "motion" in its name)');
    const main = [...document.querySelectorAll('main :is(.k-btn, button, a[href])')].find((e) => shown(e) && e !== words)?.getBoundingClientRect(); // the pause button is not the point of the page
    return { list, main: main ? Math.round(main.bottom) : null, fold: innerHeight };
  });
  found.list.forEach((f) => fault(where, f));
  if (found.main > found.fold) fault(where, `first action ends at ${found.main}px, below the first screen (${found.fold}px)`);

  if (where === 'desktop') { // walk the page with Tab
    await page.evaluate(() => { scrollTo(0, 0); document.activeElement?.blur(); });
    const seen = [];
    for (let i = 0; i < 80; i++) {
      await page.keyboard.press('Tab');
      const f = await page.evaluate(() => {
        const e = document.activeElement; if (!e || e === document.body) return null;
        if (e.dataset.seen) return 'loop'; e.dataset.seen = 1;
        const look = (x) => { const s = getComputedStyle(x); return [s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) ? s.outline : '', s.boxShadow, s.borderColor, s.backgroundColor].join('|'); };
        const host = e.closest('label') ?? e, on = look(e) + look(host) + (e.nextElementSibling ? look(e.nextElementSibling) : '');
        e.blur(); const off = look(e) + look(host) + (e.nextElementSibling ? look(e.nextElementSibling) : ''); e.focus({ preventScroll: true });
        return { n: (e.getAttribute('aria-label') || e.innerText || e.labels?.[0]?.innerText || e.id || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 28), ring: on !== off };
      });
      if (!f || f === 'loop') break;
      seen.push(f.n); if (!f.ring) fault('keyboard', `no visible focus on "${f.n}"`);
    }
    notes.push(`Tab order (${seen.length}): ${seen.slice(0, 24).join(' > ')}${seen.length > 24 ? ' ...' : ''}`);
    const pause = page.getByRole('button', { name: /motion|animation/i }).first();
    if (await pause.count()) {
      await page.evaluate(() => scrollTo(0, 0)); await pause.scrollIntoViewIfNeeded();
      const art = await page.locator('canvas').count(); // no canvas: the moving parts are in the page, so compare the whole screen
      const shot = () => (art ? page.locator('canvas').first() : page).screenshot(), same = (a, b) => Buffer.compare(a, b) === 0;
      await pause.click(); await shot(); await page.waitForTimeout(600); // the first picture may scroll the page, so it does not count
      const a = await shot(); await page.waitForTimeout(900); const b = await shot();
      if (!same(a, b)) notes.push(`After pressing pause, the ${art ? 'canvas' : 'first screen'} still changed. Check that motion really stops.`);
      await pause.click();
    }
  }
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(out, `${where}-whole-page.png`), fullPage: true });
  await page.context().close();
}

for (const [name, more] of [['reduced-motion', { reducedMotion: 'reduce' }], ['without-3d', { block3d: true }]]) {
  const page = await open(name, { width: 1440, height: 900, ...more });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(out, `desktop-${name}.png`) });
  if (name === 'reduced-motion') {
    const a = await page.screenshot(); await page.waitForTimeout(1200);
    if (Buffer.compare(a, await page.screenshot())) fault(name, 'something still moves');
  }
  await page.context().close();
}
await browser.close();

console.log(faults.length ? `${faults.length} to fix\n` + faults.map((f) => '  x ' + f).join('\n') : 'Nothing measurable is wrong.');
notes.forEach((n) => console.log('  - ' + n));
console.log(`\nPictures: ${out}\nNow look at them. Is the text clear of the art in every first-screen picture?`);
process.exit(faults.length ? 1 : 0);
