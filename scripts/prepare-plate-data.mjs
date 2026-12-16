// Bereitet die Daten der Kartenebenen auf und speichert sie unter public/data/plates.json.
// Aufruf: node scripts/prepare-plate-data.mjs
//
// Plattengrenzen: Modell PB2002 (Bird 2003) in der GeoJSON-Fassung von Hugo Ahlenius (Nordpil),
// https://github.com/fraxen/tectonicplates, Lizenz ODC-BY 1.0. Grundlage ist die Schrittdatei des Modells (Abschnitte
// von rund 100 km je Plattengrenze), die das Skript zu Linien verbindet.
//
// Alle fachlichen Inhalte (Feuerring, Plattennamen) stehen hier an einer Stelle und sind fachlich geprüft
// (Aufgabe 1.2 der Änderung add-map-layers).
import { writeFile } from 'node:fs/promises';

const STEPS_URL = 'https://raw.githubusercontent.com/fraxen/tectonicplates/master/GeoJSON/PB2002_steps.json';
const OUTPUT = 'public/data/plates.json';

/** Toleranz der Vereinfachung (Douglas-Peucker) in Grad und Nachkommastellen der Koordinaten. */
const TOLERANCE = 0.05;
const PRECISION = 2;
/** Größte Lücke zwischen zwei Abschnitten derselben Grenze, die noch als zusammenhängend gilt (Grad). */
const JOIN_GAP = 0.01;

/** Lizenzhinweise nach ODC-BY 1.0 § 4.2 (Wortlaut nach der Rechtsprüfung, Aufgabe 1.1). */
const META = {
  source:
    'World tectonic plates and boundaries, Hugo Ahlenius, Nordpil (GeoJSON: csterling), https://github.com/fraxen/tectonicplates',
  basedOn:
    'Bird, P. (2003), An updated digital model of plate boundaries, Geochem. Geophys. Geosyst., 4(3), 1027, doi:10.1029/2001GC000252',
  license: 'Open Data Commons Attribution License v1.0 (ODC-BY 1.0)',
  licenseUrl: 'https://opendatacommons.org/licenses/by/1-0/',
  modifications:
    'Simplified (Douglas-Peucker ~0.05°), coordinates rounded to 2 decimals, split at antimeridian, all attributes removed. Ring of Fire and plate labels added by Inside Earth; the whole file is distributed under ODC-BY 1.0.',
};

/**
 * Pazifischer Feuerring als gepflegte Linienzüge [Länge, Breite] entlang der Tiefseegräben und Vulkanbögen. Hauptlinie:
 * Neuseeland – Kermadec – Tonga – Vanuatu – Salomonen – Neubritannien – Neuguinea – Molukken – Philippinen – Taiwan –
 * Ryukyu – Japan – Kurilen – Kamtschatka – Aleuten – Alaska – Kaskaden – Mexiko – Mittelamerika – Anden bis Monte Burney.
 * Zwei Äste schließen an die Hauptlinie an: Izu–Bonin–Marianen (ab Japan) und Banda–Java–Sumatra (ab den Molukken).
 * Längen über 180° laufen über die Datumsgrenze weiter; das Skript teilt die Linien dort.
 */
const RING_OF_FIRE_MAIN = [
  [167.5, -46.5],
  [170.5, -44.5],
  [173.5, -41.5],
  [175.7, -39.5],
  [177.5, -37.5],
  [179.5, -34.5],
  [181.5, -30.5],
  [183.0, -26.0],
  [185.0, -21.5],
  [186.0, -17.5],
  [184.0, -15.0],
  [176.0, -16.0],
  [172.0, -21.0],
  [169.5, -19.5],
  [168.3, -16.5],
  [167.0, -14.0],
  [163.0, -11.0],
  [158.5, -8.5],
  [155.0, -6.5],
  [151.5, -5.5],
  [147.5, -5.5],
  [143.5, -4.0],
  [138.5, -2.5],
  [133.0, -1.5],
  [128.5, 1.0],
  [126.0, 3.5],
  [125.5, 7.0],
  [124.5, 10.5],
  [123.0, 13.5],
  [121.5, 17.0],
  [121.5, 20.5],
  [121.5, 23.5],
  [124.0, 25.0],
  [127.5, 27.0],
  [130.5, 30.0],
  [132.0, 32.5],
  [135.5, 34.0],
  [139.0, 35.5],
  [141.0, 38.0],
  [142.5, 41.0],
  [144.5, 43.0],
  [148.0, 45.0],
  [152.0, 47.5],
  [155.5, 50.5],
  [158.5, 53.5],
  [161.0, 56.0],
  [164.5, 56.0],
  [170.0, 54.5],
  [176.0, 52.0],
  [182.0, 51.5],
  [188.0, 52.0],
  [193.0, 53.5],
  [198.0, 55.0],
  [203.0, 57.0],
  [207.0, 59.5],
  [211.0, 60.5],
  [216.0, 60.0],
  [222.0, 58.0],
  [227.0, 54.5],
  [231.0, 51.0],
  [234.0, 48.0],
  [238.0, 45.5],
  [238.5, 42.0],
  [239.0, 39.5],
  [240.5, 36.0],
  [243.0, 32.0],
  [246.0, 28.0],
  [250.0, 23.5],
  [254.5, 19.5],
  [259.5, 18.5],
  [264.5, 16.5],
  [269.0, 14.5],
  [272.5, 12.5],
  [275.5, 10.5],
  [278.0, 8.0],
  [281.5, 5.5],
  [282.5, 2.0],
  [281.5, -1.5],
  [280.5, -6.0],
  [283.0, -12.0],
  [287.0, -16.5],
  [289.5, -21.0],
  [290.5, -27.0],
  [289.5, -33.0],
  [288.0, -38.0],
  [287.0, -42.0],
  [286.5, -46.0],
  [286.5, -49.5],
  [286.6, -52.3],
];

const RING_OF_FIRE = [
  RING_OF_FIRE_MAIN,
  // Izu–Bonin–Marianen
  [[139.0, 35.5], [139.4, 34.0], [139.8, 32.5], [140.3, 30.5], [140.6, 28.5], [140.9, 27.2], [141.3, 24.8], [143.5, 22.0], [145.2, 20.0], [145.8, 18.0], [145.7, 16.3], [145.0, 13.5]],
  // Banda – Java – Sumatra
  [[128.5, 1.0], [129.0, -2.0], [130.0, -4.5], [129.5, -6.8], [127.0, -7.6], [124.5, -8.3], [121.5, -8.6], [118.5, -8.3], [115.5, -8.3], [112.5, -8.0], [110.0, -7.5], [107.5, -7.1], [105.4, -6.1], [103.5, -4.0], [101.3, -1.8], [99.5, 1.0], [97.5, 3.8], [95.5, 5.5]],
];

/** Große Platten mit Namen und Beschriftungspunkt [Länge, Breite]; Punkt von Hand gesetzt, nicht der Schwerpunkt. */
const PLATES = [
  { id: 'pacific', name: { de: 'Pazifische Platte', en: 'Pacific Plate' }, point: [-160, 2] },
  { id: 'north-american', name: { de: 'Nordamerikanische Platte', en: 'North American Plate' }, point: [-100, 52] },
  { id: 'eurasian', name: { de: 'Eurasische Platte', en: 'Eurasian Plate' }, point: [85, 55] },
  { id: 'african', name: { de: 'Afrikanische Platte', en: 'African Plate' }, point: [15, 5] },
  { id: 'south-american', name: { de: 'Südamerikanische Platte', en: 'South American Plate' }, point: [-55, -12] },
  { id: 'antarctic', name: { de: 'Antarktische Platte', en: 'Antarctic Plate' }, point: [30, -72] },
  { id: 'indian', name: { de: 'Indische Platte', en: 'Indian Plate' }, point: [76, 5] },
  { id: 'australian', name: { de: 'Australische Platte', en: 'Australian Plate' }, point: [133, -27] },
  { id: 'nazca', name: { de: 'Nazca-Platte', en: 'Nazca Plate' }, point: [-88, -20] },
  { id: 'cocos', name: { de: 'Cocos-Platte', en: 'Cocos Plate' }, point: [-97, 9] },
  { id: 'caribbean', name: { de: 'Karibische Platte', en: 'Caribbean Plate' }, point: [-74, 15] },
  { id: 'philippine-sea', name: { de: 'Philippinische Platte', en: 'Philippine Sea Plate' }, point: [133, 18] },
  { id: 'arabian', name: { de: 'Arabische Platte', en: 'Arabian Plate' }, point: [46, 23] },
  { id: 'juan-de-fuca', name: { de: 'Juan-de-Fuca-Platte', en: 'Juan de Fuca Plate' }, point: [-127.5, 45.5] },
  { id: 'somali', name: { de: 'Somalische Platte', en: 'Somali Plate' }, point: [50, -8] },
];

const round = (n) => Math.round(n * 10 ** PRECISION) / 10 ** PRECISION;
const roundPoint = ([lng, lat]) => [round(lng), round(lat)];
const samePoint = (a, b) => Math.abs(a[0] - b[0]) <= JOIN_GAP && Math.abs(a[1] - b[1]) <= JOIN_GAP;
/** Länge in den Bereich [-180, 180]. */
const wrap = (lng) => ((((lng + 180) % 360) + 360) % 360) - 180;

/** Douglas-Peucker in Grad (für die Kartendarstellung ausreichend). */
function simplify(points, tolerance) {
  if (points.length <= 2) return points;
  const [a, b] = [points[0], points[points.length - 1]];
  let maxDistance = 0;
  let index = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const d = distanceToSegment(points[i], a, b);
    if (d > maxDistance) {
      maxDistance = d;
      index = i;
    }
  }
  if (maxDistance <= tolerance) return [a, b];
  return [...simplify(points.slice(0, index + 1), tolerance).slice(0, -1), ...simplify(points.slice(index), tolerance)];
}

function distanceToSegment([px, py], [ax, ay], [bx, by]) {
  const dx = bx - ax;
  const dy = by - ay;
  const length = dx * dx + dy * dy;
  const t = length === 0 ? 0 : Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / length));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

/**
 * Teilt einen Linienzug an der Datumsgrenze. Die Längen dürfen fortlaufend über ±180° hinaus gehen; an jedem Übergang
 * endet ein Teil genau auf ±180° und der nächste beginnt auf der Gegenseite. Ergebnis mit Längen in [-180, 180].
 */
function splitAtDateline(points) {
  // Fortlaufende Längen: Sprünge über 180° (z. B. 179 → -179) werden ausgeglichen.
  const unwrapped = [points[0]];
  for (const [lng, lat] of points.slice(1)) {
    let next = lng;
    const prev = unwrapped[unwrapped.length - 1][0];
    while (next - prev > 180) next -= 360;
    while (next - prev < -180) next += 360;
    unwrapped.push([next, lat]);
  }
  const parts = [];
  let current = [unwrapped[0]];
  for (let i = 1; i < unwrapped.length; i++) {
    const [x0, y0] = unwrapped[i - 1];
    const [x1, y1] = unwrapped[i];
    const k0 = Math.floor((x0 + 180) / 360);
    const k1 = Math.floor((x1 + 180) / 360);
    if (k0 !== k1) {
      const edge = Math.max(k0, k1) * 360 - 180;
      const lat = y0 + ((edge - x0) / (x1 - x0)) * (y1 - y0);
      current.push([edge, lat]);
      parts.push(current);
      current = [[edge, lat]];
    }
    current.push([x1, y1]);
  }
  parts.push(current);
  return parts.map((part) => {
    // Alle Punkte eines Teils liegen in derselben Weltkopie; Randpunkte auf ±180° behalten ihre Seite.
    const mid = part.find(([x]) => (x + 180) % 360 !== 0) ?? part[0];
    const shift = Math.floor((mid[0] + 180) / 360) * 360;
    return part.map(([x, y]) => [x - shift, y]);
  });
}

/** Vereinfacht, rundet und entfernt doppelte Punkte; Linien mit weniger als zwei Punkten fallen weg. */
function finishLine(points) {
  const rounded = simplify(points, TOLERANCE)
    .map(roundPoint)
    .filter((p, i, all) => i === 0 || p[0] !== all[i - 1][0] || p[1] !== all[i - 1][1]);
  return rounded.length >= 2 ? rounded : null;
}

/** Verbindet die Abschnitte (in Reihenfolge der Schrittdatei) zu Linien je Grenze. */
function buildBoundaries(steps) {
  const byBoundary = new Map();
  for (const step of steps) {
    const list = byBoundary.get(step.boundary) ?? [];
    list.push(step);
    byBoundary.set(step.boundary, list);
  }
  const features = [];
  for (const list of byBoundary.values()) {
    let line = null;
    const flush = () => {
      if (!line) return;
      for (const part of splitAtDateline(line.points)) {
        const coordinates = finishLine(part);
        if (coordinates) {
          features.push({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates } });
        }
      }
      line = null;
    };
    for (const step of list) {
      if (!line || !samePoint(line.points[line.points.length - 1], step.start)) {
        flush();
        line = { points: [step.start] };
      }
      line.points.push(step.end);
    }
    flush();
  }
  return { type: 'FeatureCollection', features };
}

function lineFeature(lines) {
  const parts = lines
    .flatMap(splitAtDateline)
    .map((part) => part.map(roundPoint))
    .filter((part) => part.length >= 2);
  return { type: 'Feature', properties: {}, geometry: { type: 'MultiLineString', coordinates: parts } };
}

function pointFeatures(list) {
  return {
    type: 'FeatureCollection',
    features: list.map(({ id, name, point }) => ({
      type: 'Feature',
      properties: { id, de: name.de, en: name.en },
      geometry: { type: 'Point', coordinates: [wrap(point[0]), point[1]] },
    })),
  };
}

async function main() {
  const response = await fetch(STEPS_URL);
  if (!response.ok) throw new Error(`PB2002_steps.json: HTTP ${response.status}`);
  const data = await response.json();
  const steps = data.features
    .map((f) => f.properties)
    .sort((a, b) => a.SEQNUM - b.SEQNUM)
    .map((p) => ({
      boundary: p.PLATEBOUND,
      start: [p.STARTLONG, p.STARTLAT],
      end: [p.FINALLONG, p.FINALLAT],
    }));

  const result = {
    meta: META,
    boundaries: buildBoundaries(steps),
    ringOfFire: lineFeature(RING_OF_FIRE),
    plates: pointFeatures(PLATES),
  };
  const json = JSON.stringify(result);
  await writeFile(OUTPUT, json);
  console.log(`${OUTPUT}: ${(json.length / 1024).toFixed(0)} KiB, ${result.boundaries.features.length} Linien, ${PLATES.length} Platten`);
}

await main();
