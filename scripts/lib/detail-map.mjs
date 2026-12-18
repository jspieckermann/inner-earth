// Rechenlogik der Mini-Karten (reine Funktionen), genutzt von scripts/prepare-detail-maps.mjs und getestet mit
// node --test (scripts/lib/detail-map.test.mjs).

/** Toleranz der Vereinfachung der Küsten (Bildpunkte) und kleinste Inselfläche (Quadrat-Bildpunkte). */
export const TOLERANCE = 0.45;
export const MIN_AREA = 6;
export const TOOTH_SPACING = 26;
export const TOOTH_SIZE = 9;

export const round = (n) => Math.round(n * 10) / 10;
export const point = ([x, y]) => `${round(x)} ${round(y)}`;
export const line = (points) => 'M' + points.map(point).join('L');

export function projection(map) {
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
export function clip(polygon, x0, y0, x1, y1) {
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
export function simplify(points, tolerance) {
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

export function area(points) {
  let sum = 0;
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    sum += a[0] * b[1] - b[0] * a[1];
  });
  return Math.abs(sum / 2);
}

export function landPath(land, map, project) {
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

export function boundaryLines(plates, map, project) {
  const inView = ([x, y]) => x > -40 && x < map.width + 40 && y > -40 && y < map.height + 40;
  return plates.boundaries.features
    .flatMap((f) => (f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates))
    .map((coords) => ({ coords, points: coords.map(project) }))
    .filter(({ points }) => points.some(inView));
}

/**
 * Dreiecke entlang der Linie, Spitze zur oberen Platte. `side` ist 'north' oder 'south' oder ein Punkt [x, y] auf der
 * oberen Platte; mit einem Punkt zeigt jeder Abschnitt zu ihm hin, auch wo die Linie nach Norden oder Süden dreht.
 */
export function teeth(points, side) {
  let d = '';
  let carry = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b] = [points[i], points[i + 1]];
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const [ux, uy] = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
    let [nx, ny] = [uy, -ux];
    const away = Array.isArray(side)
      ? nx * (side[0] - (a[0] + b[0]) / 2) + ny * (side[1] - (a[1] + b[1]) / 2) < 0
      : (side === 'north' && ny > 0) || (side === 'south' && ny < 0);
    if (away) [nx, ny] = [-nx, -ny];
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
export function arcPath(points) {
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

export function graticule(map, project) {
  const lines = [];
  for (let lon = Math.ceil(map.west / 2) * 2; lon <= map.east; lon += 2) lines.push(`M${round(project([lon, 0])[0])} 0V${map.height}`);
  for (let lat = Math.floor(map.north); project([map.west, lat])[1] <= map.height; lat -= 1) {
    lines.push(`M0 ${round(project([map.west, lat])[1])}H${map.width}`);
  }
  return lines.join('');
}

/** Objekt als TypeScript-Literal im Stil des Projekts: Schlüssel ohne, Texte in einfachen Anführungszeichen. */
export function toTypeScript(value) {
  return JSON.stringify(value, null, 2)
    .replace(/"(\w+)":/g, '$1:')
    .replace(/"([^"]*)"/g, "'$1'")
    .replace(/\[\s*([\d.-]+),\s*([\d.-]+)\s*\]/g, '[$1, $2]');
}

/**
 * Prüft einen Karteneintrag und liefert die Kennungen aller Vulkane der Karte (Bogen zuerst, dann weitere Nachbarn,
 * ohne Doppelte). Wirft, wenn ein Pflichtwert fehlt oder eine Kennung in den Vulkandaten unbekannt ist.
 */
export function mapVolcanoIds(map, knownIds) {
  for (const key of ['id', 'west', 'east', 'north', 'width', 'height', 'refLat']) {
    if (map[key] === undefined) throw new Error(`Karte ${map.id ?? '?'}: ${key} fehlt`);
  }
  const s = map.subduction;
  if (s && !s.near) throw new Error(`Karte ${map.id}: subduction.near fehlt`);
  if (s && !s.upperPlate && !['north', 'south'].includes(s.teethSide)) {
    throw new Error(`Karte ${map.id}: subduction.teethSide ('north' | 'south') oder upperPlate fehlt`);
  }
  const ids = [...new Set([...(map.arc ?? []), ...(map.volcanoes ?? []), map.id])];
  const unknown = ids.filter((id) => !knownIds.has(id));
  if (unknown.length > 0) throw new Error(`Karte ${map.id}: unbekannte Vulkan-Kennung ${unknown.join(', ')}`);
  return ids;
}

/** Baut die Geodaten einer Karte (Struktur von `PlateMapGeo`) aus Küsten, Plattengrenzen und Vulkandaten. */
export function buildMapGeo(map, { land, plates, volcanoData }) {
  const records = new Map(volcanoData.volcanoes.map((v) => [v.id, v]));
  const ids = mapVolcanoIds(map, new Set(records.keys()));
  const { project, km100 } = projection(map);
  const boundaries = boundaryLines(plates, map, project);
  const subduction = map.subduction ? nearestBoundary(boundaries, project(map.subduction.near)) : undefined;
  const volcanoes = Object.fromEntries(ids.map((id) => [id, project(records.get(id).coordinates).map(round)]));
  return {
    viewBox: `0 0 ${map.width} ${map.height}`,
    land: landPath(land, map, project),
    graticule: graticule(map, project),
    ...(subduction && {
      subduction: { line: line(subduction.points), teeth: teeth(subduction.points, map.subduction.upperPlate ? project(map.subduction.upperPlate) : map.subduction.teethSide) },
    }),
    boundaries: boundaries.filter((b) => b !== subduction).map((b) => line(b.points)).join(''),
    ...(map.arc?.length > 1 && { arc: arcPath(map.arc.map((id) => volcanoes[id])) }),
    volcanoes,
    km100: round(km100),
  };
}

function nearestBoundary(boundaries, [nx, ny]) {
  return boundaries.reduce(
    (best, b) => {
      const distance = Math.min(...b.points.map(([x, y]) => Math.hypot(x - nx, y - ny)));
      return distance < best.distance ? { line: b, distance } : best;
    },
    { line: undefined, distance: Infinity },
  ).line;
}

/** Inhalt der erzeugten TypeScript-Datei einer Karte. */
export function mapModule(id, geo) {
  const name = id.toUpperCase().replace(/-/g, '_') + '_MAP_GEO';
  return `// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Küsten: Natural Earth (gemeinfrei); Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const ${name}: PlateMapGeo = ${toTypeScript(geo)};
`;
}
