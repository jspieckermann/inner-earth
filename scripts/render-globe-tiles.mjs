// Zeichnet die Reliefkacheln der Weltkugel (Land und Meeresboden, schattiert und natürlich eingefärbt) und schreibt sie
// nach public/data/globe/<z>/<x>/<y>.webp (Web Mercator, 512 px, Zoom 0–5). Küsten, Grenzen und Marker zeichnet die Karte
// darüber. Nach jeder Änderung der Einstellungen in scripts/lib/globe-tiles.mjs neu aufrufen; der Prüfwert in
// scripts/globe-tiles.lock.json zeigt veraltete Kacheln an (npm run test:scripts).
//
// Aufruf: node scripts/render-globe-tiles.mjs --color <Datei> [--zoom <n>]
//   --color  Erdoberfläche als Plattkarte 2:1 (NASA Blue Marble 2002, 21600 × 10800, siehe render-map-relief.mjs)
//   --zoom   nur bis zu dieser Zoomstufe, für Probeläufe (setzt keinen Prüfwert)
//
// Höhen: Terrain Tiles auf AWS (https://registry.opendata.aws/terrain-tiles/), zwischengespeichert in tmp/elevation-tiles/.
import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { parseArgs } from 'node:util';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import sharp from 'sharp';
import { loadElevationTile } from './lib/elevation-tiles.mjs';
import { exaggerationAt, GLOBE, globeColor, globeHash, globeTiles, jumpLimit, latitudeAt, LOCK_FILE, MAX_TILE_BYTES, MAX_TOTAL_BYTES, SURFACE, surfaceAt, TILE_FOLDER, tileFile, withoutJump } from './lib/globe-tiles.mjs';
import { bilinear, mercator, TILE } from './lib/map-relief.mjs';
import { naturalEarth } from './lib/natural-earth.mjs';
import { bounds, overlap, polygons, withSmallIslands } from './lib/polygons.mjs';

/** Kacheln je Seite eines Blocks, der in einem Stück gerechnet wird. */
const BLOCK = 4;
/** Zeilen Rand, die um einen Block herum mitgelesen werden. */
const MARGIN = 2;
/** Einzelquellen der Höhen, die Karte und Einstellungsseite nennen. */
const CREDITED = ['etopo1', 'gmted'];
/** Gleichzeitig geladene Höhenkacheln je Arbeitsprozess. */
const DOWNLOADS = 8;
const colorFile = (zoom) => `tmp/globe-colors-${zoom}.tif`;

/** Zoomstufe der Höhenkacheln (256 px), deren Raster dem der Kartenkacheln (512 px) entspricht. */
const elevationZoom = (zoom) => zoom + Math.log2(GLOBE.size / TILE);

async function areas() {
  const [land, detailed, islands, shelves, lakes, glaciers] = await Promise.all([
    readFile('public/data/land.geojson', 'utf8').then(JSON.parse),
    ...['ne_10m_land', 'ne_10m_minor_islands', 'ne_10m_antarctic_ice_shelves_polys', 'ne_10m_lakes', 'ne_10m_glaciated_areas'].map(naturalEarth),
  ]);
  const boxed = (list) => list.map((polygon) => ({ polygon, box: bounds(polygon[0]) }));
  return {
    land: boxed(withSmallIslands(polygons(land), [...polygons(detailed), ...polygons(islands)])),
    shelves: boxed(polygons(shelves)),
    lakes: boxed(polygons(lakes)),
    glaciers: boxed(polygons(glaciers)),
  };
}

/** Einzelne sehr detailreiche Kacheln (Hochgebirge) werden stärker komprimiert, bis sie klein genug sind. */
async function encodeTile(tile, file) {
  // Feinere Farbabtastung, damit Kachelgrenzen in der Vergrößerung nicht auffallen
  for (const quality of [GLOBE.quality, ...GLOBE.fallbackQualities]) {
    const content = await tile.clone().webp({ quality, smartSubsample: true }).toBuffer();
    if (content.length <= MAX_TILE_BYTES) return content;
  }
  throw new Error(`${file} ist größer als ${MAX_TILE_BYTES / 1024} kB`);
}

/** Rechnet einen Block aus Kacheln und schreibt sie; liefert die größte und die gesamte Dateigröße. */
async function renderBlock({ zoom, left, top, count }, { land, shelves, lakes, glaciers }) {
  const size = count * GLOBE.size;
  const world = 2 ** zoom * GLOBE.size;
  const [ox, oy] = [left * GLOBE.size, top * GLOBE.size];
  const lonAt = (x) => (x / world) * 360 - 180;
  const box = [lonAt(ox), latitudeAt(oy + size, world), lonAt(ox + size), latitudeAt(oy, world)];

  const elevations = new Map();
  const [demZoom, demCount] = [elevationZoom(zoom), 2 ** elevationZoom(zoom)];
  const keys = new Set();
  for (let y = Math.floor((oy - 1) / TILE); y <= Math.floor((oy + size) / TILE); y++) {
    for (let x = Math.floor((ox - 1) / TILE); x <= Math.floor((ox + size) / TILE); x++) {
      keys.add(`${(x + demCount) % demCount},${Math.min(demCount - 1, Math.max(0, y))}`);
    }
  }
  const queue = [...keys];
  await Promise.all(Array.from({ length: DOWNLOADS }, async () => {
    for (let key = queue.shift(); key; key = queue.shift()) {
      const [x, y] = key.split(',').map(Number);
      elevations.set(key, await loadElevationTile(demZoom, { x, y }, CREDITED));
    }
  }));
  // Höhen im Bildraster mit einem Punkt Rand auf jeder Seite
  const row = size + 2;
  const heights = new Float32Array(row * row);
  for (let y = 0; y < row; y++) {
    const v = Math.min(world - 1, Math.max(0, oy + y - 1));
    for (let x = 0; x < row; x++) {
      const u = (ox + x - 1 + world) % world;
      // Je Kachel nur einmal nachschlagen
      const run = Math.min(row - x, TILE - (u % TILE));
      const tile = elevations.get(`${Math.floor(u / TILE)},${Math.floor(v / TILE)}`);
      const from = (v % TILE) * TILE + (u % TILE);
      heights.set(tile.subarray(from, from + run), y * row + x);
      x += run - 1;
    }
  }

  const mask = async (list) => {
    const path = list
      .filter((area) => overlap(area.box, box))
      .flatMap(({ polygon }) => polygon)
      .map((ring) => 'M' + ring.map(([lon, lat]) => mercator([lon, Math.max(-85.05, Math.min(85.05, lat))], demZoom)).map(([x, y]) => `${(x - ox).toFixed(1)} ${(y - oy).toFixed(1)}`).join('L') + 'Z')
      .join('');
    if (!path) return () => false;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><path d="${path}" fill="#fff" fill-rule="evenodd"/></svg>`;
    const { data, info } = await sharp(Buffer.from(svg), { unlimited: true }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    return (i) => data[i * info.channels + 3] > 127;
  };
  const [isLand, isShelf, isLake, isGlacier] = await Promise.all([mask(land), mask(shelves), mask(lakes), mask(glaciers)]);
  // Art der Fläche je Punkt: Höhenunterschiede zwischen verschiedenen Arten (Küste, Rand des Schelfeises) sind kein Gelände
  const kinds = new Uint8Array(size * size);
  for (let y = 0, i = 0; y < size; y++) {
    const lat = latitudeAt(oy + y + 0.5, world);
    for (let x = 0; x < size; x++, i++) kinds[i] = surfaceAt({ lake: isLake(i), land: isLand(i), shelf: isShelf(i), lat });
  }

  // Satellitenbild als Plattkarte derselben Breite wie die Welt in dieser Zoomstufe
  const rowAt = (lat) => ((90 - lat) / 180) * (world / 2) - 0.5;
  const first = Math.max(0, Math.floor(rowAt(box[3])) - MARGIN);
  const rows = Math.min(world / 2, Math.ceil(rowAt(box[1])) + MARGIN + 1) - first;
  const satellite = await sharp(colorFile(zoom), { limitInputPixels: false }).extract({ left: ox, top: first, width: size, height: rows }).raw().toBuffer();

  const out = Buffer.alloc(size * size * 3);
  for (let y = 0; y < size; y++) {
    const lat = latitudeAt(oy + y + 0.5, world);
    const metres = (40_075_016 / world) * Math.cos((lat * Math.PI) / 180);
    const line = Math.min(rows - 1.001, Math.max(0, rowAt(lat) - first));
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const j = (y + 1) * row + x + 1;
      const kind = kinds[i];
      const color = [0, 1, 2].map((k) => bilinear((u, v) => satellite[(v * size + Math.min(size - 1, u)) * 3 + k], x, line));
      const own = heights[j];
      // Nachbarn außerhalb des Blocks gelten als gleiche Art
      const across = (offset, seam, neighbour, inside) => {
        const next = heights[j + offset];
        // Über null liegt im Meer nur die Oberfläche von Eis, kein Meeresboden
        const mixed = (inside && kinds[neighbour] !== kind) || (kind === SURFACE.sea && own > 0 !== next > 0);
        return mixed ? own : withoutJump(own, next, jumpLimit({ lat, metres, seam }));
      };
      const [px, py] = [(ox + x) % TILE, (oy + y) % TILE];
      const slope = [
        (across(1, px === TILE - 1, i + 1, x < size - 1) - across(-1, px === 0, i - 1, x > 0)) / (2 * metres),
        (across(row, py === TILE - 1, i + size, y < size - 1) - across(-row, py === 0, i - size, y > 0)) / (2 * metres),
      ];
      const rgb = globeColor({ elevation: own, slope, color, sea: kind === SURFACE.sea, lake: kind === SURFACE.lake, shelf: kind === SURFACE.shelf, ice: kind === SURFACE.land && isGlacier(i) }, { lon: lonAt(ox + x + 0.5), lat, zoom });
      for (let k = 0; k < 3; k++) out[i * 3 + k] = Math.round(Math.min(255, Math.max(0, rgb[k])));
    }
  }

  const sizes = [];
  for (let ty = 0; ty < count; ty++) {
    for (let tx = 0; tx < count; tx++) {
      const file = tileFile(zoom, left + tx, top + ty);
      const tile = sharp(out, { raw: { width: size, height: size, channels: 3 } })
        .extract({ left: tx * GLOBE.size, top: ty * GLOBE.size, width: GLOBE.size, height: GLOBE.size });
      const content = await encodeTile(tile, file);
      await writeFile(file, content);
      sizes.push(content.length);
    }
  }
  return { zoom, bytes: sizes.reduce((a, b) => a + b, 0), largest: Math.max(...sizes) };
}

async function main() {
  const { values } = parseArgs({ options: { color: { type: 'string' }, zoom: { type: 'string' } } });
  if (!values.color) throw new Error('Für die Farben fehlt --color <Datei>.');
  const maxZoom = values.zoom === undefined ? GLOBE.maxZoom : Number(values.zoom);
  if (!Number.isInteger(maxZoom) || maxZoom < 0 || maxZoom > GLOBE.maxZoom) throw new Error(`--zoom braucht eine Zahl von 0 bis ${GLOBE.maxZoom}.`);
  const { width, height } = await sharp(values.color, { limitInputPixels: false }).metadata();
  if (width !== height * 2 || width < 21600) throw new Error('--color braucht eine Plattkarte 2:1 mit mindestens 21600 px Breite.');

  await mkdir('tmp', { recursive: true });
  await rm(TILE_FOLDER, { recursive: true, force: true });
  await Promise.all(globeTiles(maxZoom).filter(([, , y]) => y === 0).map(([z, x]) => mkdir(`${TILE_FOLDER}/${z}/${x}`, { recursive: true })));
  for (let zoom = 0; zoom <= maxZoom; zoom++) {
    if (existsSync(colorFile(zoom))) continue;
    const world = 2 ** zoom * GLOBE.size;
    await sharp(values.color, { limitInputPixels: false }).removeAlpha().resize(world, world / 2, { fit: 'fill' }).tiff({ tile: true, compression: 'none' }).toFile(colorFile(zoom));
  }

  const jobs = [];
  for (let zoom = maxZoom; zoom >= 0; zoom--) {
    const count = Math.min(BLOCK, 2 ** zoom);
    for (let top = 0; top < 2 ** zoom; top += count) for (let left = 0; left < 2 ** zoom; left += count) jobs.push({ zoom, left, top, count });
  }
  const shapes = await areas();
  const totals = {};
  const workers = Math.min(jobs.length, Math.max(1, Math.floor(availableParallelism() / 2)));
  await Promise.all(
    Array.from({ length: workers }, () => new Promise((resolve, reject) => {
      const worker = new Worker(new URL(import.meta.url), { workerData: shapes });
      const next = () => (jobs.length > 0 ? worker.postMessage(jobs.shift()) : worker.terminate().then(resolve));
      worker.on('message', ({ zoom, bytes, largest }) => {
        totals[zoom] = { bytes: (totals[zoom]?.bytes ?? 0) + bytes, largest: Math.max(totals[zoom]?.largest ?? 0, largest) };
        next();
      });
      worker.on('error', reject);
      next();
    })),
  );
  for (const [zoom, { bytes, largest }] of Object.entries(totals)) {
    console.log(`Zoom ${zoom}: ${(bytes / 1048576).toFixed(2)} MB, größte Kachel ${Math.round(largest / 1024)} kB, Überhöhung ${exaggerationAt(zoom).toFixed(1)}`);
  }
  const total = Object.values(totals).reduce((sum, { bytes }) => sum + bytes, 0);
  if (total > MAX_TOTAL_BYTES) throw new Error(`Zusammen ${(total / 1048576).toFixed(1)} MB sind mehr als ${MAX_TOTAL_BYTES / 1048576} MB`);
  if (maxZoom === GLOBE.maxZoom) await writeFile(LOCK_FILE, JSON.stringify({ hash: globeHash() }, null, 2) + '\n');
  console.log(`Zusammen ${(total / 1048576).toFixed(1)} MB`);
}

if (isMainThread) {
  await main();
} else {
  // Rechnet Blöcke nacheinander, so wie der Hauptprozess sie schickt; ein Fehler beendet den ganzen Lauf
  parentPort.on('message', async (job) => parentPort.postMessage(await renderBlock(job, workerData)));
}
