// Einstellungen und Rechenlogik der Reliefkacheln für die Weltkugel (reine Funktionen), genutzt von
// scripts/render-globe-tiles.mjs und getestet mit node --test (scripts/lib/globe-tiles.test.mjs).
import { createHash } from 'node:crypto';
import { limitBrightness, shade, WATER_EDGE as SHORE } from './map-relief.mjs';

/** Alles, was das Aussehen der Kacheln bestimmt; geht in den Prüfwert ein. Bei Änderungen am Skript `version` erhöhen. */
export const GLOBE = {
  version: 1,
  /** Kantenlänge einer Kachel in Bildpunkten. */
  size: 512,
  /** Feinste Zoomstufe; darüber vergrößert die Karte die Kacheln. Gleicher Wert in `map-style.ts`. */
  maxZoom: 5,
  quality: 80,
  /** Für Kacheln, die sonst größer als `MAX_TILE_BYTES` wären. */
  fallbackQualities: [74, 68],
  /** Faktor zusätzlich zur Überhöhung in `shade` (Land 4,5, Meer 7), hier für Stufe 5; je Stufe weiter weg um √2 mehr, sonst wirken Gebirge flach. */
  exaggeration: 1.1,
  /** Ab dieser Breite blendet das Relief in eine einheitliche Farbe über, weil die Karte ihre letzte Zeile bis zum Pol zieht. */
  poleFade: [83, 84.6],
  /** Südlich davon gibt es kein offenes Meer: Lücken zwischen Küste und Schelfeis gehören zum Eis. */
  shelfSouthOf: -78.8,
  /** Gebiete mit Wolkenresten im Satellitenbild [West, Süd, Ost, Nord]. */
  haze: [[-81.5, -4, -77, 2], [-80, 0, -74, 8.5]],
  /** Waldgrün für diese Gebiete. */
  forest: [48, 62, 30],
  /** Ostbecken des Aralsees: im Satellitenbild von 2002 noch grünliches Flachwasser, heute Salz- und Sandwüste. */
  driedLakes: [[56.5, 42, 63.5, 48.4]],
  desert: [150, 132, 108],
  /** Schnee und unscharfe Küsten in der Arktis, die `shade` sonst für Ufer hielte und grün färbte. */
  arctic: { from: [66, 72], color: [150, 155, 155] },
  /** Nördlich davon stammen Streifen am Meeresboden aus dem Datenraster: Die Schattierung nimmt auf ein Drittel ab. */
  smoothSeaFrom: [76, 80],
  /** Kaspisches Meer, fehlerhafte Tiefendaten: erscheint als glatte Fläche wie ein See. */
  flatSeas: [[46, 36, 55.5, 47.8]],
};

/** Arten von Flächen. */
export const SURFACE = { sea: 0, land: 1, shelf: 2, lake: 3 };

/** Art der Fläche an einem Ort: Seen liegen auf dem Land, Schelfeis davor. */
export function surfaceAt({ lake, land, shelf, lat }) {
  if (lake) return SURFACE.lake;
  if (land) return SURFACE.land;
  return shelf || lat < GLOBE.shelfSouthOf ? SURFACE.shelf : SURFACE.sea;
}

export const TILE_FOLDER = 'public/data/globe';
export const LOCK_FILE = 'scripts/globe-tiles.lock.json';
export const MAX_TILE_BYTES = 60 * 1024;
export const MAX_TOTAL_BYTES = 20 * 1024 * 1024;

/**
 * Hellste erlaubte Stelle der Kacheln (relative Leuchtdichte nach WCAG): Texte in #f2ede6 erreichen darauf 4,5:1,
 * Plattengrenzen und Feuerring 3:1. Gleicher Wert in `map-style.ts`.
 */
export const GLOBE_MAX_LUMINANCE = 0.145;

const NORTH_POLE = { elevation: -4000, sea: true };
const SOUTH_POLE = { elevation: 2800, ice: true };

const mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);
const isBlue = ([r, , b]) => b > r * 1.25;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smoothstep = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const tileFile = (z, x, y) => `${TILE_FOLDER}/${z}/${x}/${y}.webp`;

/** Alle Kacheln der Weltkugel. */
export function globeTiles(maxZoom = GLOBE.maxZoom) {
  const tiles = [];
  for (let z = 0; z <= maxZoom; z++) for (let x = 0; x < 2 ** z; x++) for (let y = 0; y < 2 ** z; y++) tiles.push([z, x, y]);
  return tiles;
}

/** Breitengrad der Bildzeile `y` in einer Mercator-Welt mit `world` Bildpunkten Kantenlänge. */
export function latitudeAt(y, world) {
  return (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / world))) * 180) / Math.PI;
}

/** Wie weit ein Ort in einem der Gebiete liegt: 1 innen, zum Rand hin über 1,5° auslaufend, 0 außerhalb. */
export function areaWeight(areas, lon, lat) {
  const inside = ([west, south, east, north]) => clamp01(Math.min(lon - west, east - lon, lat - south, north - lat) / 1.5);
  return Math.max(0, ...areas.map(inside));
}

/**
 * Höhe des Nachbarpunkts `next` neben `own`, aber ohne Sprünge über `limit` Meter. In den Polargebieten wechseln die
 * Quellen zwischen Eisoberfläche und Fels darunter: Ein solcher Sprung ist kein Gelände und erschiene als schwarzer Strich.
 */
export const withoutJump = (own, next, limit) => (Math.abs(next - own) > limit ? own : next);

/** Größter Höhenunterschied (m) zwischen Nachbarpunkten, der noch als Gelände gilt. */
export function jumpLimit({ lat, metres, seam }) {
  if (seam && Math.abs(lat) > 60) return 300;
  return lat < -60 ? Math.max(250, 0.3 * metres) : Infinity;
}

export const exaggerationAt = (zoom) => GLOBE.exaggeration * 2 ** ((GLOBE.maxZoom - zoom) / 2);

/** Satellitenfarbe, an bekannten Fehlstellen berichtigt. */
function groundColor(color, lon, lat) {
  const blue = isBlue(color);
  if (blue && lat > GLOBE.arctic.from[0]) return mix(SHORE, GLOBE.arctic.color, smoothstep(...GLOBE.arctic.from, lat));
  const dried = areaWeight(GLOBE.driedLakes, lon, lat) * (blue ? 1 : smoothstep(0, 15, color[1] - color[0]));
  return dried > 0 ? mix(color, GLOBE.desert, dried) : color;
}

/** Tiefseegräben dunkeln unterhalb der Ebenen weiter ab. */
const trenchLight = (elevation) => 1 - 0.45 * smoothstep(5500, 10000, -elevation);

/** Farbe eines Orts; `point` wie bei `shade`, dazu Länge, Breite und Zoomstufe. */
export function globeColor(point, { lon, lat, zoom }) {
  const flat = point.sea && areaWeight(GLOBE.flatSeas, lon, lat) > 0;
  const sea = point.sea && !flat;
  const factor = exaggerationAt(zoom) * (sea ? 1 - (2 / 3) * smoothstep(...GLOBE.smoothSeaFrom, lat) : 1);
  // Außerhalb der Küstenlinie ist immer Meer, innerhalb immer Land: So passt das Relief zur Linie auf der Karte
  const elevation = sea ? Math.min(point.elevation, -5) : point.elevation;
  const shaded = shade({
    ...point,
    sea,
    lake: point.lake || flat,
    elevation,
    slope: point.slope.map((v) => v * factor),
    color: sea ? point.color : groundColor(point.color, lon, lat),
    ice: point.ice || lat < -60,
    haze: areaWeight(GLOBE.haze, lon, lat),
    lowland: GLOBE.forest,
  });
  const color = sea ? shaded.map((v) => v * trenchLight(elevation)) : shaded;
  const pole = smoothstep(...GLOBE.poleFade, Math.abs(lat));
  const end = pole > 0 && shade({ slope: [0, 0], color: [0, 0, 0], ...(lat > 0 ? NORTH_POLE : SOUTH_POLE) });
  const blended = end ? mix(color, end, pole) : color;
  return limitBrightness(blended, 0.07, GLOBE_MAX_LUMINANCE * 0.88);
}

export function globeHash() {
  return createHash('sha256').update(JSON.stringify([GLOBE, GLOBE_MAX_LUMINANCE])).digest('hex').slice(0, 16);
}

/** Meldet fehlende und veraltete Kacheln (leer = alles aktuell). */
export function globeProblems(lock, exists) {
  const problems = lock?.hash === globeHash() ? [] : ['Weltkugel: Kacheln sind veraltet'];
  const missing = globeTiles().filter((tile) => !exists(tileFile(...tile)));
  if (missing.length > 0) problems.push(`Weltkugel: ${missing.length} Kacheln fehlen, z. B. ${missing[0].join('/')}`);
  return problems;
}
