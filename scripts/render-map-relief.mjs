// Zeichnet die Reliefs der Mini-Karten (Land und Meeresboden, schattiert und natürlich eingefärbt) und schreibt sie nach
// public/images/volcanoes/<id>/map-{640,1280}.webp. Plattengrenzen, Vulkane und Beschriftungen liegen als SVG in der
// Komponente darüber. Nach jeder Änderung eines Ausschnitts in scripts/detail-maps.config.mjs neu aufrufen; die Prüfwerte
// in scripts/detail-graphics.lock.json zeigen veraltete Bilder an (npm run test:scripts).
//
// Aufruf: node scripts/render-map-relief.mjs --color <Datei> [<id> …]   (ohne Kennung: alle Karten)
//   --color  Erdoberfläche als Plattkarte 2:1 (NASA Blue Marble 2002, 21600 × 10800, gemeinfrei:
//            https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg)
//
// Höhen: Terrain Tiles auf AWS (https://registry.opendata.aws/terrain-tiles/), zuerst abgerufen im Dezember 2026. Die
// Kacheln bleiben in tmp/elevation-tiles/ (nicht im Repo). Jede Kachel nennt ihre Einzelquellen; das Skript bricht ab,
// wenn eine darunter ist, die unter „Quellen“ (content/common-sources.ts) nicht genannt wird.
import { existsSync } from 'node:fs';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import sharp from 'sharp';
import { DETAIL_MAPS } from './detail-maps.config.mjs';
import { GRAPHICS, imageFile, mapHash, updateLock } from './lib/detail-graphics.mjs';
import { landPath, projection } from './lib/detail-map.mjs';
import { bilinear, fillLake, lakeMask, mercator, seaMask, shade, TILE, tilesFor, tileZoom, upsampleQuarter } from './lib/map-relief.mjs';

const CACHE = 'tmp/elevation-tiles';
/** Gekachelte Kopie des Satellitenbilds: Ausschnitte lassen sich lesen, ohne jedes Mal das ganze Bild zu entpacken. */
const COLOR_CACHE = 'tmp/satellite-colors.tif';
const TILES_URL = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium';
/** Einzelquellen, die der Eintrag der Höhendaten in `COMMON_SOURCES` nennt. */
const CREDITED = ['srtm', 'gmted', 'etopo1', 'eudem'];
const WIDTHS = GRAPHICS.map.widths;
const MAX_BYTES = 170 * 1024;

const { values, positionals } = parseArgs({ allowPositionals: true, options: { color: { type: 'string' } } });
if (!values.color) throw new Error('Für die Farben fehlt --color <Datei>.');
const unknown = positionals.filter((id) => !DETAIL_MAPS.some((map) => map.id === id));
if (unknown.length > 0) throw new Error(`Keine Karte in scripts/detail-maps.config.mjs: ${unknown.join(', ')}`);
const maps = positionals.length ? DETAIL_MAPS.filter((map) => positionals.includes(map.id)) : DETAIL_MAPS;


const { width: colorWidth, height: colorHeight } = await sharp(values.color, { limitInputPixels: false }).metadata();
if (colorWidth !== colorHeight * 2 || colorWidth < 21600) throw new Error('--color braucht eine Plattkarte 2:1 mit mindestens 21600 px Breite.');

/** Ab dieser Zoomstufe zeigen die Kacheln direkt an der Datumsgrenze verschobenes Gelände (Stand Dezember 2026). */
const BROKEN_EDGE_ZOOM = 8;

async function loadTile(zoom, { x, y }) {
  if (zoom >= BROKEN_EDGE_ZOOM && (x === 0 || x === 2 ** zoom - 1)) {
    return upsampleQuarter(await loadTile(zoom - 1, { x: x >> 1, y: y >> 1 }), x & 1, y & 1);
  }
  const file = `${CACHE}/${zoom}-${x}-${y}.png`;
  if (!existsSync(file)) {
    const response = await fetch(`${TILES_URL}/${zoom}/${x}/${y}.png`, { signal: AbortSignal.timeout(30_000) });
    if (!response.ok) throw new Error(`Höhenkachel ${zoom}/${x}/${y}: HTTP ${response.status}`);
    const sources = (response.headers.get('x-amz-meta-x-imagery-sources') ?? '').split(',').map((s) => s.trim().split('/')[0]);
    const uncredited = sources.filter((source) => !CREDITED.includes(source));
    if (uncredited.length > 0) throw new Error(`Höhenkachel ${zoom}/${x}/${y}: Quelle nicht genannt (${uncredited.join(', ') || 'keine Angabe'})`);
    await writeFile(file, Buffer.from(await response.arrayBuffer()));
  }
  const data = await sharp(file).removeAlpha().raw().toBuffer();
  return Float32Array.from({ length: TILE * TILE }, (_, i) => data[i * 3] * 256 + data[i * 3 + 1] + data[i * 3 + 2] / 256 - 32768);
}

/** Höhen im Bildraster mit einem Punkt Rand auf jeder Seite. */
async function elevations(map, width, height) {
  const zoom = tileZoom(map, width);
  const list = tilesFor(map, zoom);
  const tiles = new Map();
  const queue = [...list];
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let tile = queue.shift(); tile; tile = queue.shift()) tiles.set(`${tile.x},${tile.y}`, await loadTile(zoom, tile));
    }),
  );
  const at = (x, y) => tiles.get(`${Math.floor(x / TILE)},${Math.floor(y / TILE)}`)[(y % TILE) * TILE + (x % TILE)];
  const { unproject } = projection(map);
  const scale = map.width / width;
  const out = new Float32Array((width + 2) * (height + 2));
  for (let y = -1; y <= height; y++) {
    for (let x = -1; x <= width; x++) {
      const [u, v] = mercator(unproject([(x + 0.5) * scale, (y + 0.5) * scale]), zoom);
      out[(y + 1) * (width + 2) + x + 1] = bilinear(at, u - 0.5, v - 0.5);
    }
  }
  return out;
}

async function prepareColors() {
  const source = `${values.color} ${(await stat(values.color)).size}`;
  const note = `${COLOR_CACHE}.txt`;
  if (existsSync(COLOR_CACHE) && existsSync(note) && (await readFile(note, 'utf8')) === source) return;
  await sharp(values.color, { limitInputPixels: false }).tiff({ tile: true, compression: 'none' }).toFile(COLOR_CACHE);
  await writeFile(note, source);
}

/** Satellitenfarben im Bildraster, leicht geglättet, weil die Vorlage gröber ist als das Bild. */
async function colors(map, width, height) {
  const { unproject } = projection(map);
  const perDegree = colorWidth / 360;
  const [, south] = unproject([0, map.height]);
  const left = Math.floor((map.west + 180) * perDegree) - 2;
  const top = Math.floor((90 - map.north) * perDegree) - 2;
  const w = Math.ceil((map.east - map.west) * perDegree) + 5;
  const h = Math.ceil((map.north - south) * perDegree) + 5;
  const data = await sharp(COLOR_CACHE, { limitInputPixels: false })
    .extract({ left, top, width: w, height: h })
    .blur(1.2)
    .removeAlpha()
    .raw()
    .toBuffer();
  const out = new Float32Array(width * height * 3);
  const scale = map.width / width;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const [lon, lat] = unproject([(x + 0.5) * scale, (y + 0.5) * scale]);
      const [u, v] = [(lon + 180) * perDegree - left - 0.5, (90 - lat) * perDegree - top - 0.5];
      for (let k = 0; k < 3; k++) out[(y * width + x) * 3 + k] = bilinear((a, b) => data[(b * w + a) * 3 + k], u, v);
    }
  }
  return out;
}

/** Datensatz von Natural Earth im Maßstab 1:10 Mio. (gemeinfrei), einmal geladen und dann aus dem Zwischenordner. */
async function naturalEarth(name) {
  const file = `tmp/natural-earth/${name}.geojson`;
  if (!existsSync(file)) {
    const response = await fetch(`https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/${name}.geojson`);
    if (!response.ok) throw new Error(`Natural Earth ${name}: HTTP ${response.status}`);
    await mkdir('tmp/natural-earth', { recursive: true });
    await writeFile(file, Buffer.from(await response.arrayBuffer()));
  }
  return JSON.parse(await readFile(file, 'utf8'));
}

/** Je Bildpunkt, ob er in einer der Flächen (GeoJSON) liegt. */
async function areaMask(areas, map, width, height) {
  const d = landPath(areas, map, projection(map).project);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${map.width} ${map.height}"><path d="${d}" fill="#fff" fill-rule="evenodd"/></svg>`;
  const { data, info } = await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return Uint8Array.from({ length: width * height }, (_, i) => (data[i * info.channels + 3] > 127 ? 1 : 0));
}

async function render(map, { land, detailedLand, shelves, lakes }) {
  const width = Math.max(...WIDTHS);
  const height = Math.round((map.height * width) / map.width);
  const [framed, satellite, inland, known, shelf] = await Promise.all([
    elevations(map, width, height),
    colors(map, width, height),
    areaMask(map.ice ? detailedLand : land, map, width, height),
    areaMask(lakes, map, width, height),
    map.ice ? areaMask(shelves, map, width, height) : new Uint8Array(width * height),
  ]);
  const row = width + 2;
  const inner = (i) => (Math.floor(i / width) + 1) * row + (i % width) + 1;
  // Ohne brauchbare Meerestiefen bleibt das Meer eine glatte Fläche
  const flat = map.seabed === false;
  const elevation = Float32Array.from({ length: width * height }, (_, i) => framed[inner(i)]);
  const colorAt = (i) => [satellite[i * 3], satellite[i * 3 + 1], satellite[i * 3 + 2]];
  const sea = seaMask(elevation, inland, width, colorAt, map.ice);
  const blue = map.ice || map.haze ? known : lakeMask(colorAt, sea, width);
  for (const at of map.lakes ?? []) {
    const [x, y] = projection(map).project(at).map((v) => Math.floor((v * width) / map.width));
    fillLake(known, elevation, width, y * width + x);
  }
  if (map.ice) for (let i = 0; i < framed.length; i++) framed[i] = Math.max(framed[i], -400);
  // Meter je Bildpunkt; die Projektion ist in beiden Richtungen gleich
  const metres = (111_200 * map.width) / (projection(map).scale * width);
  const out = Buffer.alloc(width * height * 3);
  for (let i = 0; i < width * height; i++) {
    const j = inner(i);
    const slope = [(framed[j + 1] - framed[j - 1]) / (2 * metres), (framed[j + row] - framed[j - row]) / (2 * metres)];
    const plain = flat && sea[i] === 1;
    const rgb = shade({
      elevation: plain ? -200 : elevation[i],
      slope: plain ? [0, 0] : slope,
      color: colorAt(i),
      sea: sea[i] === 1 && !shelf[i] && !known[i],
      lake: known[i] === 1 || blue[i] === 1,
      shelf: shelf[i] === 1 && !inland[i],
      ice: map.ice,
      haze: map.haze,
    });
    rgb.forEach((v, k) => (out[i * 3 + k] = Math.round(Math.min(255, v))));
  }
  const sizes = [];
  for (const target of WIDTHS) {
    // Hauch von Weichzeichnung gegen das Rauschen der Höhendaten; hält auch die Dateien klein
    const resized = sharp(out, { raw: { width, height, channels: 3 } }).blur(target === width ? 0.6 : 0.3).resize(target);
    // Sehr zerklüftete Gebirge brauchen etwas stärkere Kompression, um in der Größengrenze zu bleiben
    let image;
    for (const quality of [80, 72, 64]) {
      image = await resized.clone().webp({ quality }).toBuffer();
      if (image.length <= MAX_BYTES) break;
    }
    if (image.length > MAX_BYTES) throw new Error(`${map.id}: ${Math.round(image.length / 1024)} kB sind mehr als ${MAX_BYTES / 1024} kB`);
    await mkdir(`public/images/volcanoes/${map.id}`, { recursive: true });
    await writeFile(imageFile(map.id, 'map', target), image);
    sizes.push(Math.round(image.length / 1024));
  }
  console.log(`${map.id}: ${sizes.join(' / ')} kB`);
}

await mkdir(CACHE, { recursive: true });
await prepareColors();
const [land, detailedLand, shelves, ...lakeSets] = await Promise.all([
  readFile('public/data/land.geojson', 'utf8').then(JSON.parse),
  ...['ne_10m_land', 'ne_10m_antarctic_ice_shelves_polys', 'ne_10m_lakes', 'ne_10m_lakes_europe'].map(naturalEarth),
]);
const areas = { land, detailedLand, shelves, lakes: { features: lakeSets.flatMap(({ features }) => features) } };
const hashes = {};
try {
  for (const map of maps) {
    await render(map, areas);
    hashes[map.id] = mapHash(map);
  }
} finally {
  await updateLock('map', hashes);
}
