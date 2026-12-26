// Rechenlogik der Mini-Karten (reine Funktionen), genutzt von scripts/prepare-detail-maps.mjs und getestet mit
// node --test (scripts/lib/detail-map.test.mjs).

/** Toleranz der Vereinfachung der Küsten (Bildpunkte) und kleinste Inselfläche (Quadrat-Bildpunkte). */
export const TOLERANCE = 0.45;
export const MIN_AREA = 6;
export const TOOTH_SPACING = 26;
export const TOOTH_SIZE = 9;
/** Pfeile an einem Rücken: Abstand von der Grenze, Länge und Größe der Spitze (Bildpunkte). */
export const ARROW_GAP = 4;
export const ARROW_LENGTH = 16;
export const ARROW_HEAD = 5;

export const round = (n) => Math.round(n * 10) / 10;
export const point = ([x, y]) => `${round(x)} ${round(y)}`;
export const line = (points) => 'M' + points.map(point).join('L');

export function projection(map) {
  const cos = Math.cos((map.refLat * Math.PI) / 180);
  const scale = map.width / ((map.east - map.west) * cos);
  return {
    scale,
    project: ([lon, lat]) => [(lon - map.west) * cos * scale, (map.north - lat) * scale],
    /** Umkehrung von `project`: Bildpunkt → [Länge, Breite]. */
    unproject: ([x, y]) => [map.west + x / (cos * scale), map.north - y / scale],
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

/** Küsten als Pfad im Bildraster; ordnet im Relief Meer und Land zu (scripts/render-map-relief.mjs). */
export function landPath(land, map, project) {
  let d = '';
  for (const feature of land.features.filter(({ geometry }) => geometry)) {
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

/**
 * Pfeilpaare an einem Rücken, an dem Platten auseinanderdriften: an zwei (kurze Linie) oder drei Stellen des sichtbaren
 * Teils der Grenze je ein Pfeil zu beiden Seiten, senkrecht zur Grenze und von ihr weg. Offene Spitzen (Strich, keine
 * Fläche).
 */
export function spreadingArrows(points, { width, height }) {
  const inside = ([x, y]) => x >= 0 && x <= width && y >= 0 && y <= height;
  const segments = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b] = [points[i], points[i + 1]];
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (length > 0 && inside([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])) segments.push({ a, b, length });
  }
  const total = segments.reduce((sum, seg) => sum + seg.length, 0);
  if (total === 0) return '';
  const count = total >= 240 ? 3 : 2;
  let d = '';
  for (let k = 1; k <= count; k++) {
    let rest = (total * k) / (count + 1);
    const seg = segments.find((s) => (rest <= s.length ? true : ((rest -= s.length), false)));
    const [ux, uy] = [(seg.b[0] - seg.a[0]) / seg.length, (seg.b[1] - seg.a[1]) / seg.length];
    const c = [seg.a[0] + ux * rest, seg.a[1] + uy * rest];
    for (const side of [1, -1]) {
      const [nx, ny] = [uy * side, -ux * side];
      const at = (distance, along = 0) => [c[0] + nx * distance + ux * along, c[1] + ny * distance + uy * along];
      const tip = at(ARROW_GAP + ARROW_LENGTH);
      const back = ARROW_GAP + ARROW_LENGTH - ARROW_HEAD;
      d += `M${point(at(ARROW_GAP))}L${point(tip)}M${point(at(back, ARROW_HEAD * 0.7))}L${point(tip)}L${point(at(back, -ARROW_HEAD * 0.7))}`;
    }
  }
  return d;
}

/** Lage des Punkts auf der Linie, der `p` am nächsten liegt: Abschnitt `index` und Anteil `t` (0–1) darin. */
function nearestOnLine(points, [px, py]) {
  let best = { index: 0, t: 0, distance: Infinity };
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b] = [points[i], points[i + 1]];
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const length2 = dx * dx + dy * dy;
    const t = length2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / length2));
    const distance = Math.hypot(a[0] + dx * t - px, a[1] + dy * t - py);
    if (distance < best.distance) best = { index: i, t, distance };
  }
  return best;
}

/**
 * Teil der Linie zwischen den Punkten, die `from` und `to` am nächsten liegen, in Richtung der Linie. Für einen
 * Rücken, dessen Grenze in PB2002 mit einem anderen Abschnitt (z. B. einer Transformstörung) eine Linie bildet.
 */
export function subLine(points, from, to) {
  let [start, end] = [nearestOnLine(points, from), nearestOnLine(points, to)];
  if (start.index + start.t > end.index + end.t) [start, end] = [end, start];
  const at = ({ index, t }) => {
    const [a, b] = [points[index], points[Math.min(index + 1, points.length - 1)]];
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  return [at(start), ...points.slice(start.index + 1, end.index + 1), at(end)];
}

/**
 * Zuschnitt einer Linie auf das Rechteck (Liang-Barsky je Abschnitt). Liefert die sichtbaren Teilstücke als Pfad; ein
 * Teil, der den Ausschnitt verlässt und wieder betritt, beginnt mit neuem `M`.
 */
export function clipLine(points, x0, y0, x1, y1) {
  const pieces = [];
  let current = null;
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b] = [points[i], points[i + 1]];
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    let [t0, t1] = [0, 1];
    const checks = [
      [-dx, a[0] - x0],
      [dx, x1 - a[0]],
      [-dy, a[1] - y0],
      [dy, y1 - a[1]],
    ];
    const visible = checks.every(([p, q]) => {
      if (p === 0) return q >= 0;
      const r = q / p;
      if (p < 0) t0 = Math.max(t0, r);
      else t1 = Math.min(t1, r);
      return t0 <= t1;
    });
    if (!visible) {
      current = null;
      continue;
    }
    const start = [a[0] + dx * t0, a[1] + dy * t0];
    const end = [a[0] + dx * t1, a[1] + dy * t1];
    if (!current || t0 > 0) {
      current = [start];
      pieces.push(current);
    }
    current.push(end);
    if (t1 < 1) current = null;
  }
  return pieces.map(line).join('');
}

/**
 * Hotspot: Lage in Bildpunkten und auf Wunsch seine Spur von den älteren Vulkanen (`track`, von alt nach jung) bis zum
 * Hotspot, auf den Ausschnitt zugeschnitten. Wirft, wenn der Hotspot außerhalb des Ausschnitts liegt.
 */
export function hotspotGeo(map, project) {
  const at = project(map.hotspot.at);
  if (at[0] < 0 || at[0] > map.width || at[1] < 0 || at[1] > map.height) {
    throw new Error(`Karte ${map.id}: Hotspot ${map.hotspot.at.join(', ')} liegt außerhalb des Ausschnitts`);
  }
  const track = map.hotspot.track ? clipLine([...map.hotspot.track.map(project), at], 0, 0, map.width, map.height) : '';
  return { at: at.map(round), ...(track && { track }) };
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
 * ohne Doppelte, zuletzt der Hauptvulkan). Wirft, wenn ein Pflichtwert fehlt oder ein Nachbarvulkan in den Vulkandaten
 * unbekannt ist. Den Hauptvulkan prüft `mainVolcanoCoordinates`.
 */
export function mapVolcanoIds(map, knownIds) {
  for (const key of ['id', 'west', 'east', 'north', 'width', 'height', 'refLat']) {
    if (map[key] === undefined) throw new Error(`Karte ${map.id ?? '?'}: ${key} fehlt`);
  }
  for (const [i, s] of subductionEntries(map).entries()) {
    const name = Array.isArray(map.subduction) ? `subduction[${i}]` : 'subduction';
    if (!s.near) throw new Error(`Karte ${map.id}: ${name}.near fehlt`);
    if (!s.upperPlate && !['north', 'south'].includes(s.teethSide)) {
      throw new Error(`Karte ${map.id}: ${name}.teethSide ('north' | 'south') oder upperPlate fehlt`);
    }
  }
  if (map.spreading && !map.spreading.near) throw new Error(`Karte ${map.id}: spreading.near fehlt`);
  const segment = map.spreading?.segment;
  if (segment && !(Array.isArray(segment.from) && Array.isArray(segment.to))) {
    throw new Error(`Karte ${map.id}: spreading.segment braucht from und to`);
  }
  const hotspot = map.hotspot;
  if (hotspot && !Array.isArray(hotspot.at)) throw new Error(`Karte ${map.id}: hotspot.at fehlt`);
  if (hotspot?.track && !(Array.isArray(hotspot.track) && hotspot.track.length >= 1 && hotspot.track.every(Array.isArray))) {
    throw new Error(`Karte ${map.id}: hotspot.track braucht mindestens einen älteren Punkt`);
  }
  const ids = [...new Set([...(map.arc ?? []), ...(map.volcanoes ?? []), map.id])];
  const unknown = ids.filter((id) => id !== map.id && !knownIds.has(id));
  if (unknown.length > 0) throw new Error(`Karte ${map.id}: unbekannte Vulkan-Kennung ${unknown.join(', ')}`);
  return ids;
}

/**
 * Lage des Hauptvulkans: aus den Vulkandaten unter seiner Kennung, sonst unter der GVP-Nummer seines Eintrags in der
 * Startauswahl (z. B. Teide als „tenerife“), sonst aus der Startauswahl selbst (z. B. Laacher See, den das GVP nicht
 * zum Holozän zählt). Wirft, wenn er in keiner der Quellen steht.
 */
export function mainVolcanoCoordinates(id, records, curated = []) {
  const own = records.get(id);
  if (own) return own.coordinates;
  const entry = curated.find((v) => v.id === id);
  if (!entry) throw new Error(`Karte ${id}: Hauptvulkan weder in den Vulkandaten noch in der Startauswahl`);
  const byGvp = [...records.values()].find((r) => r.gvp === entry.gvpNumber);
  return byGvp ? byGvp.coordinates : entry.coordinates;
}

/**
 * Baut die Geodaten einer Karte (Struktur von `PlateMapGeo`) aus Plattengrenzen und Vulkandaten. `curated` ist
 * die Startauswahl (Kennung, GVP-Nummer, Lage), für Hauptvulkane außerhalb der Vulkandaten.
 */
export function buildMapGeo(map, { plates, volcanoData, curated = [] }) {
  const records = new Map(volcanoData.volcanoes.map((v) => [v.id, v]));
  const ids = mapVolcanoIds(map, new Set(records.keys()));
  const { project, km100 } = projection(map);
  const boundaries = boundaryLines(plates, map, project);
  const subductions = subductionEntries(map)
    .map((s, index) => ({ s, index, boundary: nearestBoundary(boundaries, project(s.near)) }));
  const missing = subductions.find(({ boundary }) => !boundary);
  if (missing) throw new Error(`Karte ${map.id}: subduction[${missing.index}] trifft keine Plattengrenze`);
  for (const { boundary, index } of subductions) {
    const first = subductions.find((other) => other.boundary === boundary);
    if (first.index < index) {
      throw new Error(`Karte ${map.id}: subduction[${first.index}] und subduction[${index}] treffen dieselbe Plattengrenze`);
    }
  }
  const subductionLines = new Set(subductions.map(({ boundary }) => boundary));
  const spreading = map.spreading ? nearestBoundary(boundaries, project(map.spreading.near)) : undefined;
  const coordinates = (id) => (id === map.id ? mainVolcanoCoordinates(id, records, curated) : records.get(id).coordinates);
  const volcanoes = Object.fromEntries(ids.map((id) => [id, project(coordinates(id)).map(round)]));
  return {
    viewBox: `0 0 ${map.width} ${map.height}`,
    graticule: graticule(map, project),
    ...(subductions.length > 0 && {
      subduction: {
        line: subductions.map(({ boundary }) => line(boundary.points)).join(''),
        teeth: subductions
          .map(({ s, boundary }) => teeth(boundary.points, s.upperPlate ? project(s.upperPlate) : s.teethSide))
          .join(''),
      },
    }),
    ...(spreading && {
      spreading: {
        line: line(spreading.points),
        arrows: spreadingArrows(
          map.spreading.segment
            ? subLine(spreading.points, project(map.spreading.segment.from), project(map.spreading.segment.to))
            : spreading.points,
          map,
        ),
      },
    }),
    boundaries: boundaries.filter((b) => !subductionLines.has(b) && b !== spreading).map((b) => line(b.points)).join(''),
    ...(map.hotspot && { hotspot: hotspotGeo(map, project) }),
    ...(map.arc?.length > 1 && { arc: arcPath(map.arc.map((id) => volcanoes[id])) }),
    volcanoes,
    km100: round(km100),
  };
}

/** Subduktionszonen eines Eintrags als Liste: keine, ein einzelner Eintrag oder eine Liste davon. */
function subductionEntries(map) {
  if (!map.subduction) return [];
  return Array.isArray(map.subduction) ? map.subduction : [map.subduction];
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
// Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const ${name}: PlateMapGeo = ${toTypeScript(geo)};
`;
}
