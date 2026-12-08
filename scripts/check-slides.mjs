// Check that every slide fits.
//
// Opens every presenter page of the built site in a headless browser, goes
// through each slide and reports:
//   - content that runs past the footer line or the right edge of the slide
//   - images that don't load
//   - links too faint to read on the box behind them (contrast under 4.5:1)
//   - script errors on the page
//
// Run it against a server that serves the built site (_site):
//   node scripts/check-slides.mjs http://localhost:4000/fair-playbooks
//
// Known problems that can't be fixed yet are listed, with a reason, in
// scripts/slide-exceptions.json. They are reported as warnings, not failures.
// An exception that no longer happens is reported too, so the list stays true.
//
// The result must not depend on timing or on the machine: the browser window
// is the slide's own size (1280 x 720, so nothing is scaled), transitions are
// turned off, and we wait for fonts and images to load rather than for a
// fixed time.

import { chromium } from 'playwright';
import { readdirSync, existsSync, readFileSync } from 'node:fs';

const BASE = (process.argv[2] || 'http://localhost:4000/fair-playbooks').replace(/\/$/, '');
const TOLERANCE = 2; // pixels; anything smaller is rounding, not overflow

// Every module with a presenter page in the built site
const modules = existsSync('_site/present')
  ? readdirSync('_site/present').filter((d) => existsSync(`_site/present/${d}/index.html`))
  : [];
if (!modules.length) fail('No presenter pages found in _site/present – did the build run?');

const exceptions = JSON.parse(readFileSync('scripts/slide-exceptions.json', 'utf8'));
const usedExceptions = new Set();

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const failures = [];
const warnings = [];
let scriptErrors = [];
page.on('pageerror', (e) => scriptErrors.push(e.message));

for (const id of modules) {
  scriptErrors = [];
  await page.goto(`${BASE}/present/${id}/`, { waitUntil: 'load' });
  await page.waitForFunction(() => window.Reveal && window.Reveal.isReady());

  // Same conditions every time: no animation, fonts and images loaded
  await page.evaluate(async () => {
    Reveal.configure({ transition: 'none', backgroundTransition: 'none' });
    await document.fonts.ready;
    await Promise.all([...document.images].map((img) => img.complete ? null
      : new Promise((done) => { img.onload = img.onerror = done; })));
  });

  const total = await page.evaluate(() => Reveal.getTotalSlides());
  for (let i = 0; i < total; i++) {
    const slide = await page.evaluate(measureSlide, i);
    const where = `${id} – slide ${i + 1} (${slide.headline})`;
    report(id, slide.headline, 'bottom', slide.pastBottom, `${where}: runs ${slide.pastBottom}px past the footer line`);
    report(id, slide.headline, 'right', slide.pastRight, `${where}: runs ${slide.pastRight}px past the right edge`);
    for (const src of slide.brokenImages) failures.push(`${where}: image does not load – ${src}`);
    for (const l of slide.faintLinks) failures.push(`${where}: link too faint to read – ${l}`);
  }
  for (const e of scriptErrors) failures.push(`${id}: script error – ${e}`);
  console.log(`  checked ${id} (${total} slides)`);
}
await browser.close();

// Exceptions that didn't happen any more: the problem was fixed, so the entry should go
exceptions.forEach((ex, n) => {
  if (!usedExceptions.has(n)) warnings.push(`Exception no longer needed, remove it from slide-exceptions.json: ${ex.module} – "${ex.headline}"`);
});

warnings.forEach((w) => console.log('  WARN ' + w));
if (failures.length) {
  console.log(`\n${failures.length} problem(s):`);
  failures.forEach((f) => console.log('  FAIL ' + f));
  process.exit(1);
}
console.log('\nAll slides fit.');


// ── Helpers ──────────────────────────────────────────────────────────────

// Runs inside the page: show slide i and measure how far its content reaches
async function measureSlide(i) {
  // Colour helpers (inside, because this function runs in the page)
  const colourOf = (el, prop) => getComputedStyle(el)[prop].match(/[\d.]+/g).map(Number);
  // The first solid background behind an element, walking outwards
  const backgroundOf = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const c = colourOf(e, 'backgroundColor');
      if (c.length < 4 || c[3] > 0.5) return c.slice(0, 3);
    }
    return [255, 255, 255];
  };
  const luminance = ([r, g, b]) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const contrast = (a, b) => {
    const [hi, lo] = [luminance(a.slice(0, 3)), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };

  Reveal.slide(i);
  // Let the browser lay the slide out before measuring (two frames)
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

  const slide = Reveal.getCurrentSlide();
  const box = slide.getBoundingClientRect();
  // The footer line (.dots) is the lowest point content may reach
  const line = slide.querySelector(':scope > .dots');
  // The FAIR label sits just above the line; content must stay above the label
  const label = slide.querySelector(':scope > .s-fair');
  const floor = label ? label.getBoundingClientRect().top : line ? line.getBoundingClientRect().top : box.bottom;

  let pastBottom = 0, pastRight = 0;
  for (const el of slide.querySelectorAll('*')) {
    // Speaker notes and slide furniture are not slide content
    if (el.closest('aside.notes, .dots, .s-hud, .s-fair')) continue;
    // Measure what you can see (text, images, boxes), not the full-height
    // layout wrappers around them
    const visible = !el.children.length || el.matches('img, svg, table, li, p, h1, h2, h3, figcaption, button, .s-card, .task, .poll');
    if (!visible) continue;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    pastBottom = Math.max(pastBottom, r.bottom - floor);
    pastRight = Math.max(pastRight, r.right - box.right);
  }

  // Links must stand out from the box they sit on: WCAG asks for 4.5:1 for text.
  // (axe often can't judge this on our rounded, layered boxes, so we measure it here.)
  const faintLinks = [];
  for (const a of slide.querySelectorAll('a')) {
    if (a.closest('aside.notes') || !a.getClientRects().length) continue;
    const ratio = contrast(colourOf(a, 'color'), backgroundOf(a));
    if (ratio < 4.5) faintLinks.push(`"${a.textContent.trim().slice(0, 40)}" (${ratio.toFixed(1)}:1)`);
  }

  return {
    faintLinks,
    headline: ((slide.querySelector('h1, h2') || {}).textContent || '').trim().slice(0, 70),
    pastBottom: Math.round(pastBottom),
    pastRight: Math.round(pastRight),
    brokenImages: [...slide.querySelectorAll('img')].filter((img) => !img.naturalWidth).map((img) => img.getAttribute('src')),
  };
}

// A measurement over the tolerance is a failure, unless it is a listed exception
function report(module, headline, problem, pixels, message) {
  if (pixels <= TOLERANCE) return;
  const n = exceptions.findIndex((ex) => ex.module === module && ex.headline === headline && ex.problem === problem);
  if (n === -1) return failures.push(message);
  usedExceptions.add(n);
  warnings.push(`${message} (known: ${exceptions[n].reason})`);
}

function fail(message) {
  console.error(message);
  process.exit(1);
}
