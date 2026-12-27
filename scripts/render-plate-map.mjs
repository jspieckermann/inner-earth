// Zeichnet die Weltkarte der Platten und Vulkane für das Kapitel „Wie entsteht ein Vulkan?“: abgedunkelte Erdoberfläche
// der NASA, Plattengrenzen aus public/data/plates.json, Vulkane aus public/data/volcanoes.json. Nummern, Namen und
// Legende stehen in der Komponente.
//
// Mit --plain entsteht dieselbe Karte ohne Platten und Vulkane als Hintergrund für „Götter und Geschichten“ (Kapitel 7).
//
// Aufruf: node scripts/render-plate-map.mjs --earth <Datei> [--plain] [--out <Ordner>]
//   --earth  Erdoberfläche als Plattkarte 2:1, mindestens 1600 px breit (NASA Blue Marble, gemeinfrei:
//            https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg)
//   --out    Zielordner (Standard: Ordner des Kapitels unter public/images/knowledge)
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import sharp from 'sharp';
import { MAP, mapHeight, overlay } from './lib/plate-map.mjs';

const { values } = parseArgs({
  options: {
    earth: { type: 'string' },
    plain: { type: 'boolean', default: false },
    out: { type: 'string' },
  },
});
if (!values.earth) throw new Error('Es fehlt --earth <Datei>.');

const target = values.plain
  ? { folder: 'volcanoes-and-us', name: 'myths-map' }
  : { folder: 'how-volcanoes-form', name: 'plate-map' };
const out = values.out ?? join('public/images/knowledge', target.folder);

const readJson = async (file) => JSON.parse(await readFile(new URL(`../public/data/${file}`, import.meta.url), 'utf8'));
const { boundaries } = await readJson('plates.json');
const { volcanoes } = await readJson('volcanoes.json');
const lines = boundaries.features.map((feature) => feature.geometry.coordinates);
const places = volcanoes.map((volcano) => volcano.coordinates);

await mkdir(out, { recursive: true });
for (const width of [800, 1600]) {
  const height = mapHeight(width);
  const world = await sharp(values.earth, { limitInputPixels: false }).resize(width, width / 2, { fit: 'fill' }).removeAlpha().toBuffer();
  const cut = Math.round(((MAP.west + 180) / 360) * width);
  const top = Math.round(((90 - MAP.north) / 360) * width);
  const piece = (left, pieceWidth) => sharp(world).extract({ left, top, width: pieceWidth, height }).toBuffer();
  const earth = await sharp({ create: { width, height, channels: 3, background: '#000' } })
    .composite([
      { input: await piece(cut, width - cut), left: 0, top: 0 },
      { input: await piece(0, cut), left: width - cut, top: 0 },
    ])
    .png()
    .toBuffer();
  const file = join(out, `${target.name}-${width}.webp`);
  const { size } = await sharp(await sharp(earth).modulate({ saturation: 0.75 }).linear(0.55, 10).toBuffer())
    .composite(values.plain ? [] : [{ input: Buffer.from(overlay(lines, places, width)) }])
    .webp({ quality: 84 })
    .toFile(file);
  console.log(`${file}: ${width} × ${height}, ${Math.round(size / 1024)} kB`);
}
