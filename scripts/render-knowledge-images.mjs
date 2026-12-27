// Rendert die Hintergrundbilder der Kapitelgrafiken (Szenen in scripts/lib/knowledge-scenes.mjs) mit WebGL im
// Playwright-Browser und schreibt sie als WebP. Beschriftungen und Klickflächen liegen als SVG in den Komponenten.
//
// Aufruf: node scripts/render-knowledge-images.mjs --earth <Datei> [--out <Ordner>] [Szene …]
//   --earth  Erdoberfläche als Plattkarte 2:1, höchstens 4096 px breit (NASA Blue Marble, gemeinfrei:
//            https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg)
//   --out    alle Szenen in diesen Ordner schreiben (Standard: der Ordner der Szene unter public/images/knowledge)
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { SCENES } from './lib/knowledge-scenes.mjs';
import { drawScene } from './lib/scene-renderer.mjs';
import { fragment, VERTEX } from './lib/shader.mjs';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    earth: { type: 'string' },
    out: { type: 'string' },
  },
});
const needsEarth = (name) => name.startsWith('earth-');
const names = positionals.length ? positionals : Object.keys(SCENES);
const unknown = names.filter((name) => !SCENES[name]);
if (unknown.length)
  throw new Error(
    `Unbekannte Szene: ${unknown.join(', ')}. Vorhanden: ${Object.keys(SCENES).join(', ')}`,
  );
if (names.some(needsEarth) && !values.earth)
  throw new Error('Für die Erde fehlt --earth <Datei>.');

/** Gleichzeitig gezeichnete Bilder. */
const WORKERS = 3;

const browser = await chromium.launch();

async function render(name) {
  const { scene, folder, responsive, ...options } = SCENES[name];
  const out = values.out ?? join('public/images/knowledge', folder);
  await mkdir(out, { recursive: true });
  const earth = needsEarth(name)
    ? `data:image/jpeg;base64,${(await readFile(values.earth)).toString('base64')}`
    : undefined;
  const page = await browser.newPage();
  const url = await page.evaluate(drawScene, {
    ...options,
    vertex: VERTEX,
    fragment: fragment(scene),
    textures: earth ? [{ name: 'earth', image: earth }] : [],
  });
  await page.close();
  const png = Buffer.from(url.split(',')[1], 'base64');
  for (const target of responsive ? [800, 1600] : [options.width]) {
    const file = join(out, `${name}${responsive ? `-${target}` : ''}.webp`);
    const { width, height, size } = await sharp(png)
      .resize(target)
      .webp({ quality: 82 })
      .toFile(file);
    console.log(`${file}: ${width} × ${height}, ${Math.round(size / 1024)} kB`);
  }
}

try {
  const queue = [...names];
  await Promise.all(
    Array.from({ length: Math.min(WORKERS, queue.length) }, async () => {
      for (let name = queue.shift(); name; name = queue.shift()) await render(name);
    }),
  );
} finally {
  await browser.close();
}
