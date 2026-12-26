// Höhenkacheln (Terrain Tiles auf AWS) für die Skripte der Kartenbilder. Sie bleiben in tmp/elevation-tiles/ (nicht im
// Repo), jede mit einer Textdatei ihrer Einzelquellen. Das Laden bricht ab, wenn eine Quelle darunter ist, die an der
// Stelle, für die das Bild gedacht ist, nicht genannt wird.
import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { setTimeout as wait } from 'node:timers/promises';
import sharp from 'sharp';
import { TILE, upsampleQuarter } from './map-relief.mjs';

const CACHE = 'tmp/elevation-tiles';
const TILES_URL = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium';
const ATTEMPTS = 4;
/** Ab dieser Zoomstufe zeigen die Kacheln direkt an der Datumsgrenze verschobenes Gelände (Stand Dezember 2026). */
const BROKEN_EDGE_ZOOM = 8;

/** Schreibt erst vollständig und benennt dann um: Gleichzeitige Läufe lesen so nie eine halbe Datei. */
async function writeWhole(file, content) {
  const partial = `${file}.${randomUUID()}`;
  await writeFile(partial, content);
  await rename(partial, file);
}

const pixels = (content) => sharp(content).removeAlpha().raw().toBuffer();

async function download(name, file) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(`${TILES_URL}/${name}.png`, { signal: AbortSignal.timeout(30_000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const content = Buffer.from(await response.arrayBuffer());
      // Unvollständig geladene Bilder fallen hier auf und werden erneut geladen
      await pixels(content);
      await mkdir(CACHE, { recursive: true });
      await writeWhole(file, content);
      await writeWhole(`${file}.txt`, response.headers.get('x-amz-meta-x-imagery-sources') ?? '');
      return;
    } catch (cause) {
      if (attempt === ATTEMPTS) throw new Error(`Höhenkachel ${name} lässt sich nicht laden`, { cause });
      await wait(attempt * 1000);
    }
  }
}

/** Einzelquellen aus dem Antwortkopf einer Kachel („etopo1/…, gmted/…“), die nicht in `credited` stehen. */
export function uncreditedSources(header, credited) {
  return [...new Set(header.split(',').map((source) => source.trim().split('/')[0]))].filter((source) => !credited.includes(source));
}

/**
 * Höhen einer Kachel in Metern, zeilenweise von links oben.
 * @param credited Einzelquellen, die dort genannt werden, wo das Bild erscheint
 */
export async function loadElevationTile(zoom, { x, y }, credited) {
  if (zoom >= BROKEN_EDGE_ZOOM && (x === 0 || x === 2 ** zoom - 1)) {
    return upsampleQuarter(await loadElevationTile(zoom - 1, { x: x >> 1, y: y >> 1 }, credited), x & 1, y & 1);
  }
  const file = `${CACHE}/${zoom}-${x}-${y}.png`;
  if (!existsSync(file) || !existsSync(`${file}.txt`)) await download(`${zoom}/${x}/${y}`, file);
  const uncredited = uncreditedSources(await readFile(`${file}.txt`, 'utf8'), credited);
  if (uncredited.length > 0) throw new Error(`Höhenkachel ${zoom}/${x}/${y}: Quelle nicht genannt (${uncredited.map((s) => s || 'keine Angabe').join(', ')})`);
  // Erst ganz einlesen: Ein anderer Arbeitsprozess kann die Datei gerade ersetzen
  const data = await pixels(await readFile(file));
  return Float32Array.from({ length: TILE * TILE }, (_, i) => data[i * 3] * 256 + data[i * 3 + 1] + data[i * 3 + 2] / 256 - 32768);
}
