// Bereitet die Geodaten der Mini-Karten auf den Vulkan-Detailseiten auf und schreibt je Karte eine TypeScript-Datei
// nach src/app/features/volcano-detail/content/<id>-map.ts.
// Aufruf: node scripts/prepare-detail-maps.mjs (nach prepare-map-data, prepare-plate-data und prepare-volcano-data)
//
// Quellen sind die Daten der Weltkarte in public/data/ (Herkunft und Lizenzen siehe public/data/README.md):
// Küsten aus Natural Earth (gemeinfrei), Plattengrenzen aus PB2002 (Bird 2003, ODC-BY 1.0), Vulkanpositionen aus dem
// GVP. Die Küsten werden auf den Kartenausschnitt zugeschnitten und vereinfacht; Koordinaten sind Bildpunkte im
// viewBox der Karte (abstandstreue Zylinderprojektion mit Breitenkorrektur).
import { readFile, writeFile } from 'node:fs/promises';

/** Kartenausschnitte. Grad östlicher Länge bzw. nördlicher Breite; `width`/`height` in Bildpunkten. */
const MAPS = [
  {
    id: 'santorini',
    west: 19.6,
    east: 29.8,
    north: 39.5,
    width: 640,
    height: 480,
    /** Bezugsbreite der Projektion (Mitte des Ausschnitts). */
    refLat: 36.5,
    /** Ein Punkt nahe der Subduktionszone; gewählt wird die Plattengrenze mit dem nächstgelegenen Stützpunkt. */
    subductionNear: [24.6, 34.3],
    /** Seite der oberen Platte, auf der die Zacken stehen. */
    teethSide: 'north',
    /** Vulkane des Bogens (GVP-Kennungen) von West nach Ost; der Bogen verbindet sie. */
    arc: ['methana', 'milos', 'santorini', 'nisyros'],
  },
];

/** Toleranz der Vereinfachung der Küsten (Bildpunkte) und kleinste Inselfläche (Quadrat-Bildpunkte). */
const TOLERANCE = 0.45;
const MIN_AREA = 6;
const TOOTH_SPACING = 26;
const TOOTH_SIZE = 9;

const round = (n) => Math.round(n * 10) / 10;
const point = ([x, y]) => `${round(x)} ${round(y)}`;
const line = (points) => 'M' + points.map(point).join('L');

function projection(map) {
  const cos = Math.cos((map.refLat * Math.PI) / 180);
  const scale = map.width / ((map.east - map.west) * cos);
  return {
    scale,
    project: ([lon, lat]) => [(lon - map.west) * cos * scale, (map.north - lat) * scale],
    /** Bildpunkte je 100 km (1° Breite ≈ 111,2 km). */
    km100: (100 / 111.2) * scale,
  };
}

/** Polygon-Zuschnitt auf ein Rechteck (Sutherland-Hodgman). */
function clip(polygon, x0, y0, x1, y1) {
  const edges = [
    [(p) => p[0] >= x0, (a, b) => [x0, a[1] + ((b[1] - a[1]) * (x0 - a[0])) / (b[0] - a[0])]],
    [(p) => p[0] <= x1, (a, b) => [x1, a[1] + ((b[1] - a[1]) * (x1 - a[0])) / (b[0] - a[0])]],
    [(p) => p[1] >= y0, (a, b) => [a[0] + ((b[0] - a[0]) * (y0 - a[1])) / (b[1] - a[1]), y0]],
    [(p) => p[1] <= y1, (a, b) => [a[0] + ((b[0] - a[0]) * (y1 - a[1])) / (b[1] - a[1]), y1]],
  ];
  let out = polygon;
  for (const [inside, cut] of edges) {
    const input = out;
    out = [];
    input.forEach((current, i) => {
      const previous = input[(i + input.length - 1) % input.length];
      if (inside(current)) {
        if (!inside(previous)) out.push(cut(previous, current));
        out.push(current);
      } else if (inside(previous)) out.push(cut(previous, current));
    });
    if (out.length === 0) break;
  }
  return out;
}

/** Douglas-Peucker; geschlossene Ringe (erster = letzter Punkt) sind erlaubt. */
function simplify(points, tolerance) {
  if (points.length < 3) return points;
  const [a, b] = [points[0], points.at(-1)];
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let max = 0;
  let index = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i];
    const distance =
      length < 1e-6
        ? Math.hypot(p[0] - a[0], p[1] - a[1])
        : Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / length;
    if (distance > max) [max, index] = [distance, i];
  }
  if (max <= tolerance) return [a, b];
  return simplify(points.slice(0, index + 1), tolerance).slice(0, -1).concat(simplify(points.slice(index), tolerance));
}

function area(points) {
  let sum = 0;
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    sum += a[0] * b[1] - b[0] * a[1];
  });
  return Math.abs(sum / 2);
}

function landPath(land, map, project) {
  let d = '';
  for (const feature of land.features) {
    const polygons = feature.geometry.type === 'Polygon' ? [feature.geometry.coordinates] : feature.geometry.coordinates;
    for (const ring of polygons.flat()) {
      const clipped = clip(ring.map(project), -10, -10, map.width + 10, map.height + 10);
      if (clipped.length < 3) continue;
      const simple = simplify([...clipped, clipped[0]], TOLERANCE).slice(0, -1);
      if (simple.length < 3 || area(simple) < MIN_AREA) continue;
      d += 'M' + simple.map(([x, y]) => `${Math.round(x)} ${Math.round(y)}`).join('L') + 'Z';
    }
  }
  return d;
}

function boundaryLines(plates, map, project) {
  const inView = ([x, y]) => x > -40 && x < map.width + 40 && y > -40 && y < map.height + 40;
  return plates.boundaries.features
    .flatMap((f) => (f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates))
    .map((coords) => ({ coords, points: coords.map(project) }))
    .filter(({ points }) => points.some(inView));
}

/** Dreiecke entlang der Linie, Spitze zur oberen Platte. */
function teeth(points, side) {
  let d = '';
  let carry = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b] = [points[i], points[i + 1]];
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const [ux, uy] = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
    let [nx, ny] = [uy, -ux];
    if ((side === 'north' && ny > 0) || (side === 'south' && ny < 0)) [nx, ny] = [-nx, -ny];
    for (let t = TOOTH_SPACING - carry; t < length; t += TOOTH_SPACING) {
      const [cx, cy] = [a[0] + ux * t, a[1] + uy * t];
      const half = TOOTH_SIZE * 0.6;
      d += `M${point([cx - ux * half, cy - uy * half])}L${point([cx + ux * half, cy + uy * half])}L${point([cx + nx * TOOTH_SIZE, cy + ny * TOOTH_SIZE])}Z`;
    }
    carry = (carry + length) % TOOTH_SPACING;
  }
  return d;
}

/** Glatte Kurve durch die Vulkane des Bogens, etwas über die äußeren hinaus verlängert. */
function arcPath(points) {
  const extend = (from, to) => [to[0] + (to[0] - from[0]) * 0.3, to[1] + (to[1] - from[1]) * 0.3];
  const all = [extend(points[1], points[0]), ...points, extend(points.at(-2), points.at(-1))];
  let d = `M${point(all[0])}`;
  for (let i = 0; i < all.length - 1; i++) {
    const [p0, p1, p2, p3] = [all[i - 1] ?? all[i], all[i], all[i + 1], all[i + 2] ?? all[i + 1]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${point(c1)} ${point(c2)} ${point(p2)}`;
  }
  return d;
}

function graticule(map, project) {
  const lines = [];
  for (let lon = Math.ceil(map.west / 2) * 2; lon <= map.east; lon += 2) lines.push(`M${round(project([lon, 0])[0])} 0V${map.height}`);
  for (let lat = Math.floor(map.north); project([map.west, lat])[1] <= map.height; lat -= 1) {
    lines.push(`M0 ${round(project([map.west, lat])[1])}H${map.width}`);
  }
  return lines.join('');
}

/** Objekt als TypeScript-Literal im Stil des Projekts: Schlüssel ohne, Texte in einfachen Anführungszeichen. */
function toTypeScript(value) {
  return JSON.stringify(value, null, 2)
    .replace(/"(\w+)":/g, '$1:')
    .replace(/"([^"]*)"/g, "'$1'")
    .replace(/\[\s*([\d.-]+),\s*([\d.-]+)\s*\]/g, '[$1, $2]');
}

const [land, plates, volcanoData] = await Promise.all(
  ['public/data/land.geojson', 'public/data/plates.json', 'public/data/volcanoes.json'].map(async (file) =>
    JSON.parse(await readFile(file, 'utf8')),
  ),
);

for (const map of MAPS) {
  const { project, km100 } = projection(map);
  const boundaries = boundaryLines(plates, map, project);
  const [nx, ny] = project(map.subductionNear);
  const subduction = boundaries.reduce((best, b) => {
    const distance = Math.min(...b.points.map(([x, y]) => Math.hypot(x - nx, y - ny)));
    return distance < best.distance ? { line: b, distance } : best;
  }, { line: boundaries[0], distance: Infinity }).line;
  const volcanoes = Object.fromEntries(
    map.arc.map((id) => {
      const record = volcanoData.volcanoes.find((v) => v.id === id);
      if (!record) throw new Error(`Vulkan ${id} fehlt in volcanoes.json`);
      return [id, project(record.coordinates).map(round)];
    }),
  );
  const geo = {
    viewBox: `0 0 ${map.width} ${map.height}`,
    land: landPath(land, map, project),
    graticule: graticule(map, project),
    subduction: { line: line(subduction.points), teeth: teeth(subduction.points, map.teethSide) },
    boundaries: boundaries.filter((b) => b !== subduction).map((b) => line(b.points)).join(''),
    arc: arcPath(map.arc.map((id) => volcanoes[id])),
    volcanoes,
    km100: round(km100),
  };
  const name = map.id.toUpperCase().replace(/-/g, '_') + '_MAP_GEO';
  const output = `src/app/features/volcano-detail/content/${map.id}-map.ts`;
  await writeFile(
    output,
    `// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Küsten: Natural Earth (gemeinfrei); Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const ${name}: PlateMapGeo = ${toTypeScript(geo)};
`,
  );
  console.log(`${output}: ${geo.land.length} Zeichen Küste, Vulkane ${Object.keys(volcanoes).join(', ')}`);
}
