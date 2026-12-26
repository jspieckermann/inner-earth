// Zeichnet die Bilder der Querschnitte auf den Vulkan-Detailseiten aus deren Umrissen und Materialien und schreibt sie
// nach public/images/volcanoes/<id>/cross-section-{800,1600}.webp. Nummern, Beschriftungen und Klickflächen liegen als
// SVG in der Komponente darüber. Nach jeder Änderung an Umriss, Material oder Vorlage neu aufrufen; die Prüfwerte in
// scripts/detail-graphics.lock.json zeigen veraltete Bilder an (npm run test:scripts).
//
// Aufruf: node scripts/render-cross-sections.mjs [<id> …]   (ohne Kennung: alle fertigen Seiten)
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { drawCrossSection } from './lib/cross-section-masks.mjs';
import { crossSectionScene } from './lib/cross-section-scene.mjs';
import { loadDetailContents, materialOrder } from './lib/detail-content.mjs';
import { crossSectionHash, GRAPHICS, imageFile, updateLock } from './lib/detail-graphics.mjs';
import { drawScene } from './lib/scene-renderer.mjs';
import { fragment, VERTEX } from './lib/shader.mjs';

const WIDTHS = GRAPHICS['cross-section'].widths;
/** Gleichzeitig gezeichnete Bilder. */
const WORKERS = 3;
/** Junge Kegel und Dome liegen auf ebenem Boden; dessen Schichten wölben sich nicht mit ihnen auf. */
const FLAT_GROUND = ['volcanic-field', 'lava-dome'];

const contents = await loadDetailContents(process.argv.slice(2));
const order = await materialOrder();
const shader = fragment(crossSectionScene(order));

async function render(page, { id, structure }) {
  const size = structure.viewBox.split(' ').map(Number).slice(2);
  const parts = structure.parts
    .map(({ shape }) => shape)
    .sort((a, b) => order.indexOf(a.material) - order.indexOf(b.material));
  const url = await page.evaluate(drawCrossSection, {
    section: { size, ground: structure.ground, parts, bedding: FLAT_GROUND.includes(structure.template) ? 'M0 300L960 300' : undefined },
    width: Math.max(...WIDTHS),
    vertex: VERTEX,
    fragment: shader,
    uniforms: {
      bedded: [structure.template === 'caldera' ? 0 : 1],
      flows: [structure.template === 'shield' ? 1 : 0],
    },
  });
  const png = Buffer.from(url.split(',')[1], 'base64');
  const sizes = [];
  for (const width of WIDTHS) {
    const file = imageFile(id, 'cross-section', width);
    await mkdir(dirname(file), { recursive: true });
    sizes.push(Math.round((await sharp(png).resize(width).webp({ quality: 80 }).toFile(file)).size / 1024));
  }
  console.log(`${id}: ${sizes.join(' / ')} kB`);
}

const hashes = {};
const queue = [...contents];
// Auf der Grafikkarte, sofern vorhanden; sonst rechnet der Browser in Software (gleiche Bilder, deutlich langsamer)
const browser = await chromium.launch({ args: ['--use-angle=gl', '--enable-gpu', '--ignore-gpu-blocklist'] });
try {
  await Promise.all(
    Array.from({ length: Math.min(WORKERS, queue.length) }, async () => {
      for (let content = queue.shift(); content; content = queue.shift()) {
        const page = await browser.newPage();
        await page.addScriptTag({ content: `globalThis.drawScene = ${drawScene}` });
        await render(page, content);
        hashes[content.id] = crossSectionHash(content.structure);
        await page.close();
      }
    }),
  );
} finally {
  await browser.close();
  await updateLock('cross-section', hashes);
}
