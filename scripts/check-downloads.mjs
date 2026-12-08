// Check the downloads.
//
// For every module page in the built site, clicks the three download buttons
// (PowerPoint, facilitator guide, participant handout) in a headless browser,
// saves the files and checks what is inside them:
//   - each file is produced, without a script error
//   - the PowerPoint has a slide with the text of every slide headline that
//     the live presenter page shows, and every slide image, with its alt text
//   - the guide has a section for every step of the session, and uses Word's
//     real heading styles
//   - the guide and the handout have the licence in their footer
//
// The expected content comes from the site itself (the presenter page and the
// module's own data), never from a list written here, so the check keeps
// working as modules change.
//
//   node scripts/check-downloads.mjs http://localhost:4000/fair-playbooks
//
// Needs `unzip` (to read the files, which are zip archives of XML).

import { chromium } from 'playwright';
import { readdirSync, existsSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = (process.argv[2] || 'http://localhost:4000/fair-playbooks').replace(/\/$/, '');
const OUT = mkdtempSync(join(tmpdir(), 'downloads-'));

const modules = existsSync('_site/modules')
  ? readdirSync('_site/modules').filter((d) => existsSync(`_site/modules/${d}/index.html`))
  : [];
if (!modules.length) { console.error('No module pages found in _site/modules – did the build run?'); process.exit(1); }

const browser = await chromium.launch();
const page = await browser.newPage({ acceptDownloads: true });
const failures = [];
let scriptErrors = [];
page.on('pageerror', (e) => scriptErrors.push(e.message));

for (const id of modules) {
  // Only modules with a session have downloads
  if (!existsSync(`_site/present/${id}/index.html`)) continue;

  // What the files should contain, read from the site: the headlines as the
  // presenter page shows them, and the step titles from the module's data
  await page.goto(`${BASE}/present/${id}/`, { waitUntil: 'load' });
  const headlines = await page.$$eval('.slides > section h2', (hs) => hs.map((h) => h.textContent.trim()).filter(Boolean));
  await page.goto(`${BASE}/modules/${id}/`, { waitUntil: 'load' });
  const module = await page.$eval('#fair-module', (el) => JSON.parse(el.textContent));
  const steps = (module.session || []).map((s) => s.title).filter(Boolean);
  // The alt text of every image on the slides (images that a slide icon replaces don't count)
  const imageAlts = (module.session || [])
    .flatMap((st) => st.slides || (st.slide ? [st.slide] : []))
    .filter((sl) => sl.image && sl.image.alt && !sl.icon)
    .map((sl) => sl.image.alt);

  for (const kind of ['pptx', 'docx', 'handout']) {
    scriptErrors = [];
    const file = join(OUT, `${id}-${kind}.${kind === 'pptx' ? 'pptx' : 'docx'}`);
    try {
      const [download] = await Promise.all([
        page.waitForEvent('download', { timeout: 60000 }),
        page.click(`[data-download="${kind}"]`),
      ]);
      await download.saveAs(file);
    } catch (e) {
      failures.push(`${id} – ${kind}: no file was produced (${scriptErrors[0] || e.message.split('\n')[0]})`);
      continue;
    }
    scriptErrors.forEach((e) => failures.push(`${id} – ${kind}: script error – ${e}`));

    if (kind === 'pptx') {
      // All the text of all the slides, as one string
      const text = xmlText(file, 'ppt/slides/*.xml');
      for (const h of headlines) {
        if (!text.includes(normalise(h))) failures.push(`${id} – PowerPoint: no slide has the headline "${h}"`);
      }
      // Pictures carry their alt text as descr="…"; a missing one means the image
      // didn't make it into the file, or went in without a description
      const descr = [...unzip(file, 'ppt/slides/*.xml').matchAll(/<p:cNvPr[^>]*\sdescr="([^"]*)"/g)].map((m) => normalise(decode(m[1])));
      for (const alt of imageAlts) {
        if (!descr.includes(normalise(alt))) failures.push(`${id} – PowerPoint: the image "${alt.slice(0, 60)}" is missing or has no alt text`);
      }
    } else {
      const body = xmlText(file, 'word/document.xml');
      const footer = xmlText(file, 'word/footer*.xml');
      if (!footer.includes(normalise('CC BY 4.0'))) failures.push(`${id} – ${kind}: the footer has no licence`);
      if (kind === 'docx') {
        for (const t of steps) {
          if (!body.includes(normalise(t))) failures.push(`${id} – guide: no section for the step "${t}"`);
        }
        if (!unzip(file, 'word/document.xml').includes('w:val="Heading1"')) {
          failures.push(`${id} – guide: headings are not Word heading styles`);
        }
      }
    }
  }
  console.log(`  checked ${id}`);
}
await browser.close();

if (failures.length) {
  console.log(`\n${failures.length} problem(s):`);
  failures.forEach((f) => console.log('  FAIL ' + f));
  process.exit(1);
}
console.log('\nAll downloads are complete.');


// ── Helpers ──────────────────────────────────────────────────────────────

// The raw XML of the files in the archive that match the pattern
function unzip(file, pattern) {
  try { return execFileSync('unzip', ['-p', file, pattern], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }); }
  catch { return ''; }
}

// The text inside the XML (the words, without the tags), in one comparable string
function xmlText(file, pattern) {
  const xml = unzip(file, pattern);
  // Word and PowerPoint keep text in <a:t> and <w:t> elements, sometimes split in pieces
  const pieces = [...xml.matchAll(/<(?:a|w):t(?:\s[^>]*)?>([^<]*)<\/(?:a|w):t>/g)].map((m) => m[1]);
  return normalise(decode(pieces.join('')));
}

function decode(s) {
  return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
}

// Compare text without caring about spacing, which the files are free to change
function normalise(s) {
  return String(s).replace(/\[([^\]]+)\]\((?:[^()\s]|\([^()\s]*\))+\)/g, '$1').replace(/\s+/g, '');
}
