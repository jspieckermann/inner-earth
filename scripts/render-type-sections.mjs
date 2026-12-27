// Zeichnet die Schnitte der Vulkantypen (Umrisse in scripts/lib/type-sections.mjs) mit dem Zeichner der Querschnitte und
// schreibt sie nach public/images/knowledge/volcano-types/<name>-{800,1600}.webp. Die Beschriftungen liegen als SVG in
// der Komponente darüber.
//
// Aufruf: node scripts/render-type-sections.mjs [<name> …]   (ohne Namen: alle)
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { drawCrossSection } from './lib/cross-section-masks.mjs';
import { crossSectionScene } from './lib/cross-section-scene.mjs';
import { materialOrder } from './lib/detail-content.mjs';
import { drawScene } from './lib/scene-renderer.mjs';
import { fragment, VERTEX } from './lib/shader.mjs';
import { SIZE, TYPE_SECTIONS } from './lib/type-sections.mjs';

const OUT = 'public/images/knowledge/volcano-types';
const WIDTHS = [800, 1600];
/** Gleichzeitig gezeichnete Bilder. */
const WORKERS = 3;

const names = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(TYPE_SECTIONS);
const unknown = names.filter((name) => !TYPE_SECTIONS[name]);
if (unknown.length) throw new Error(`Unbekannter Schnitt: ${unknown.join(', ')}. Vorhanden: ${Object.keys(TYPE_SECTIONS).join(', ')}`);

const order = await materialOrder();
const shader = fragment(crossSectionScene(order));

async function render(browser, name) {
  const { ground, parts, bedding, flows, bedded } = TYPE_SECTIONS[name];
  const page = await browser.newPage();
  await page.addScriptTag({ content: `globalThis.drawScene = ${drawScene}` });
  const url = await page.evaluate(drawCrossSection, {
    section: { size: SIZE, ground, bedding, parts: [...parts].sort((a, b) => order.indexOf(a.material) - order.indexOf(b.material)) },
    width: Math.max(...WIDTHS),
    vertex: VERTEX,
    fragment: shader,
    uniforms: { bedded: [bedded], flows: [flows] },
  });
  await page.close();
  const png = Buffer.from(url.split(',')[1], 'base64');
  for (const width of WIDTHS) {
    const { height, size } = await sharp(png).resize(width).webp({ quality: 82 }).toFile(join(OUT, `${name}-${width}.webp`));
    console.log(`${name}-${width}: ${width} × ${height}, ${Math.round(size / 1024)} kB`);
  }
}

await mkdir(OUT, { recursive: true });
// Auf der Grafikkarte, sofern vorhanden; sonst rechnet der Browser in Software (gleiche Bilder, deutlich langsamer)
const browser = await chromium.launch({ args: ['--use-angle=gl', '--enable-gpu', '--ignore-gpu-blocklist'] });
try {
  const queue = [...names];
  await Promise.all(
    Array.from({ length: Math.min(WORKERS, queue.length) }, async () => {
      for (let name = queue.shift(); name; name = queue.shift()) await render(browser, name);
    }),
  );
} finally {
  await browser.close();
}
