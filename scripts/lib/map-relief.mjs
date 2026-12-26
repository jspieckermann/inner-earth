// Rechenlogik der Kartenreliefs (reine Funktionen), genutzt von scripts/render-map-relief.mjs und getestet mit
// node --test (scripts/lib/map-relief.test.mjs). Felder laufen zeilenweise von links oben.
import { projection } from './detail-map.mjs';

/** Kantenlänge einer Höhenkachel in Bildpunkten. */
export const TILE = 256;
/** Ab Zoom 10 enthalten die Kacheln weitere Quellen mit eigenen Bedingungen; so fein wird es nicht gebraucht. */
const MAX_ZOOM = 9;
/**
 * Hellste erlaubte Stelle des Kartenbilds (relative Leuchtdichte nach WCAG). Linien in #e6ddd0 und heller erreichen
 * darauf mindestens 3:1.
 */
export const MAX_LUMINANCE = 0.21;

const mix = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smoothstep = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const linear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const encoded = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

/** Relative Leuchtdichte einer sRGB-Farbe (0–255 je Kanal). */
export function luminance([r, g, b]) {
  return 0.2126 * linear(r / 255) + 0.7152 * linear(g / 255) + 0.0722 * linear(b / 255);
}

/** Dämpft helle Farben weich, sodass sie `MAX_LUMINANCE` nicht erreichen; der Farbton bleibt. */
export function limitBrightness(color, knee = 0.12, top = MAX_LUMINANCE * 0.86) {
  // `top` lässt etwas Abstand zur Grenze, weil Verkleinern und Bildkompression einzelne Punkte aufhellen
  const before = luminance(color);
  if (before <= knee) return color;
  const factor = (knee + (top - knee) * (1 - Math.exp(-(before - knee) / (top - knee)))) / before;
  return color.map((v) => encoded(linear(Math.min(255, v) / 255) * factor) * 255);
}

/** Lage im Kachelraster (Web Mercator) in Bildpunkten der Zoomstufe. */
export function mercator([lon, lat], zoom) {
  const world = 2 ** zoom * TILE;
  const rad = (lat * Math.PI) / 180;
  return [((lon + 180) / 360) * world, ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * world];
}

/** Zoomstufe, deren Kacheln für `width` Bildpunkte Kartenbreite fein genug sind. */
export function tileZoom(map, width) {
  const world = (width * 360) / (map.east - map.west);
  return Math.min(MAX_ZOOM, Math.ceil(Math.log2(world / TILE) - 0.35));
}

/** Kacheln, die den Ausschnitt samt Rand für die Schattierung abdecken. */
export function tilesFor(map, zoom) {
  const { unproject } = projection(map);
  const [x0, y0] = mercator(unproject([-2, -2]), zoom).map((v) => Math.floor(v / TILE));
  const [x1, y1] = mercator(unproject([map.width + 2, map.height + 2]), zoom).map((v) => Math.floor(v / TILE));
  const tiles = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) tiles.push({ x, y });
  return tiles;
}

const isBlue = ([r, , b]) => b > r * 1.25;
/** Tiefster Punkt der Niederlande mit etwas Abstand (m); darunter liegt an der Küste nur Meeresboden. */
const LOWEST_POLDER = -10;

/**
 * Meer: unter null und mit offenem Wasser verbunden, also mit einem Punkt unter null außerhalb der Küste. Senken im
 * Landesinneren (etwa die Afar-Senke) bleiben Land, ebenso eingedeichtes Tiefland (etwa in den Niederlanden): flache
 * Gebiete unter null innerhalb der Küstenlinie, die im Satellitenbild nicht blau sind.
 * @param land je Punkt, ob er innerhalb der Küstenlinie liegt
 * @param colorAt Satellitenfarbe je Punkt
 * @param ice Eisbedecktes Gebiet: Die Höhen zeigen dort den Fels unter dem Eis, der oft unter null liegt. Innerhalb der
 *   Küstenlinie ist dann alles Land.
 */
export function seaMask(elevation, land, width, colorAt, ice = false) {
  const dry = (i) => land[i] && (ice || (elevation[i] > LOWEST_POLDER && !isBlue(colorAt(i))));
  const sea = new Uint8Array(elevation.length);
  const stack = [];
  const add = (i) => {
    if (sea[i] || elevation[i] > 0 || dry(i)) return;
    sea[i] = 1;
    stack.push(i);
  };
  elevation.forEach((_, i) => land[i] || add(i));
  while (stack.length > 0) {
    const i = stack.pop();
    if (i % width > 0) add(i - 1);
    if (i % width < width - 1) add(i + 1);
    if (i >= width) add(i - width);
    if (i + width < elevation.length) add(i + width);
  }
  return sea;
}

/** Markiert in `lakes` die ebene Fläche um den Punkt `start`: alles Zusammenhängende, das höchstens 3 m von ihm abweicht. */
export function fillLake(lakes, elevation, width, start) {
  const area = [start];
  lakes[start] = 1;
  for (let k = 0; k < area.length; k++) {
    const i = area[k];
    const x = i % width;
    for (const j of [x > 0 ? i - 1 : -1, x < width - 1 ? i + 1 : -1, i - width, i + width]) {
      if (j < 0 || j >= elevation.length || lakes[j] || Math.abs(elevation[j] - elevation[start]) > 3) continue;
      lakes[j] = 1;
      area.push(j);
    }
  }
}

/**
 * Seen, die Natural Earth nicht kennt: im Satellitenbild blaue Flächen, die nicht ans Meer grenzen. Blaue Flächen am Meer sind nur die unscharfe Küste
 * des gröberen Satellitenbilds.
 */
export function lakeMask(colorAt, sea, width) {
  const seen = new Uint8Array(sea.length);
  const lakes = new Uint8Array(sea.length);
  for (let start = 0; start < sea.length; start++) {
    if (seen[start] || sea[start] || !isBlue(colorAt(start))) continue;
    const area = [start];
    seen[start] = 1;
    let coastal = false;
    for (let k = 0; k < area.length; k++) {
      const i = area[k];
      const x = i % width;
      for (const j of [x > 0 ? i - 1 : -1, x < width - 1 ? i + 1 : -1, i - width, i + width]) {
        if (j < 0 || j >= sea.length) continue;
        if (sea[j]) coastal = true;
        else if (!seen[j] && isBlue(colorAt(j))) {
          seen[j] = 1;
          area.push(j);
        }
      }
    }
    if (!coastal) for (const i of area) lakes[i] = 1;
  }
  return lakes;
}

const LIGHT = [-0.52, -0.6, 0.61];
/** Farbe unscharfer Ufer im Satellitenbild. */
export const WATER_EDGE = [86, 98, 62];
const ICE = [205, 218, 230];
const SHELF = [150, 166, 180];
const LOWLAND = [74, 92, 46];

/** Wie stark `LOWLAND` in schneefreien Lagen das Satellitenbild ersetzt, wenn dort Wolkenreste liegen. */
const hazeShare = (elevation) => 0.85 * (1 - smoothstep(1200, 2400, elevation));

/** Viertel `(qx, qy)` einer Kachel, geglättet auf volle Kachelgröße gebracht. */
export function upsampleQuarter(tile, qx, qy) {
  const at = (x, y) => tile[Math.min(TILE - 1, Math.max(0, y)) * TILE + Math.min(TILE - 1, Math.max(0, x))];
  return Float32Array.from({ length: TILE * TILE }, (_, i) =>
    bilinear(at, qx * (TILE / 2) + ((i % TILE) + 0.5) / 2 - 0.5, qy * (TILE / 2) + (Math.floor(i / TILE) + 0.5) / 2 - 0.5),
  );
}

/** Bilinear gelesener Wert an der Stelle (u, v), Punktmitten bei ganzen Zahlen. */
export function bilinear(at, u, v) {
  const [a, b] = [Math.floor(u), Math.floor(v)];
  const [f, g] = [u - a, v - b];
  return (at(a, b) * (1 - f) + at(a + 1, b) * f) * (1 - g) + (at(a, b + 1) * (1 - f) + at(a + 1, b + 1) * f) * g;
}

/**
 * Farbe eines Punkts aus Höhe (m), Neigung und Satellitenfarbe.
 * @param slope Höhenänderung je Meter nach Osten und Süden
 * @param ice Eisbedecktes Gebiet: Land erscheint als Schnee und Eis
 * @param shelf Schelfeis: schwimmendes Eis ohne eigenes Relief
 * @param haze Dunst und Wolkenreste im Satellitenbild durch Grün ersetzen (`true` oder ein Anteil von 0 bis 1)
 * @param lowland Das Grün dafür
 */
export function shade({ elevation, slope, color, sea, lake, shelf = false, ice = false, haze = false, lowland = LOWLAND }) {
  const steep = sea ? 7 : lake || shelf ? 0 : 4.5;
  const [nx, ny] = [-slope[0] * steep, -slope[1] * steep];
  const light = Math.max(0, (nx * LIGHT[0] + ny * LIGHT[1] + LIGHT[2]) / Math.hypot(nx, ny, 1));
  let result;
  if (sea) {
    const depth = smoothstep(0, 1, Math.sqrt(Math.max(0, -elevation) / 6500));
    result = [mix(46, 8, depth), mix(118, 26, depth), mix(140, 56, depth)].map((v) => v * (0.45 + 0.9 * light));
  } else if (shelf) {
    result = SHELF;
  } else if (lake) {
    result = [30, 78, 104];
  } else {
    const clear = haze ? color.map((v, k) => mix(v, lowland[k], haze * hazeShare(elevation))) : color;
    const base = ice ? ICE : isBlue(clear) ? WATER_EDGE : clear;
    const grey = 0.3 * base[0] + 0.59 * base[1] + 0.11 * base[2];
    const rock = ice ? 0 : 0.22 + 0.25 * smoothstep(900, 2600, elevation);
    // Helle Böden erst dämpfen, dann schattieren: so bleibt auch in Wüsten und auf Schnee das Relief sichtbar
    const ground = limitBrightness(base.map((v, k) => mix(mix(grey, v, 0.82), [122, 104, 84][k], rock)), 0.05, 0.17);
    result = ground.map((v) => v * (0.18 + 1.12 * light));
  }
  return limitBrightness(result);
}
