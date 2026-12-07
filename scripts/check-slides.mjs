// Opens every presenter page in a headless browser and goes through each slide.
// Fails if a slide's content runs past the slide (bottom or right edge), if an
// image doesn't load, or if the page throws a script error.
//
//   node scripts/check-slides.mjs http://localhost:4000/fair-playbooks
//
// The base URL must serve the built site (_site). In CI, check.yml does this.
import { chromium } from 'playwright';
import { readdirSync, existsSync } from 'node:fs';

const base = (process.argv[2] || 'http://localhost:4000/fair-playbooks').replace(/\/$/, '');
const ids = existsSync('_site/present') ? readdirSync('_site/present').filter((d) => existsSync(`_site/present/${d}/index.html`)) : [];
if (!ids.length) { console.error('No presenter pages found in _site/present'); process.exit(1); }

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const problems = [];
let errors = [];
page.on('pageerror', (e) => errors.push(e.message));

for (const id of ids) {
  errors = [];
  await page.goto(`${base}/present/${id}/`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.Reveal && window.Reveal.isReady());
  const total = await page.evaluate(() => Reveal.getTotalSlides());
  for (let i = 0; i < total; i++) {
    const res = await page.evaluate(async (i) => {
      Reveal.slide(i);
      await new Promise((r) => setTimeout(r, 150));
      const sec = Reveal.getCurrentSlide();
      const box = sec.getBoundingClientRect();
      const dots = sec.querySelector(':scope > .dots');
      const bottom = dots ? dots.getBoundingClientRect().top : box.bottom;
      const head = (sec.querySelector('h1, h2') || {}).textContent || '';
      let over = 0, wide = 0;
      sec.querySelectorAll('*').forEach((el) => {
        if (el.closest('aside.notes, .dots, .s-hud')) return;
        // Measure what you can see (text, images, boxes), not the full-height layout wrappers
        const visible = !el.children.length || el.matches('img, svg, table, li, p, h1, h2, h3, figcaption, button, .s-card, .task, .poll');
        if (!visible) return;
        const st = getComputedStyle(el);
        if (st.display === 'none' || st.visibility === 'hidden' || st.position === 'fixed') return;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        over = Math.max(over, r.bottom - bottom);
        wide = Math.max(wide, r.right - box.right);
      });
      const broken = [...sec.querySelectorAll('img')].filter((im) => im.complete && !im.naturalWidth).map((im) => im.getAttribute('src'));
      const scale = Reveal.getScale() || 1;
      return { head: head.trim().slice(0, 70), over: Math.round(over / scale), wide: Math.round(wide / scale), broken };
    }, i);
    const where = `${id} – slide ${i + 1} (${res.head})`;
    if (res.over > 2) problems.push(`${where}: runs ${res.over}px past the bottom`);
    if (res.wide > 2) problems.push(`${where}: runs ${res.wide}px past the right edge`);
    res.broken.forEach((src) => problems.push(`${where}: image does not load – ${src}`));
  }
  errors.forEach((e) => problems.push(`${id}: script error – ${e}`));
  console.log(`  checked ${id} (${total} slides)`);
}
await browser.close();

if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  problems.forEach((p) => console.log('  FAIL ' + p));
  process.exit(1);
}
console.log('\nAll slides fit.');
