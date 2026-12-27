// Plattkarte der Erde für Kapitel 2, am 30. Längengrad West aufgeschnitten: So liegen der Pazifik mit dem Feuerring und
// Island jeweils ungeteilt im Bild. Die Beschriftung liegt als SVG in der Komponente (viewBox 600 × 245).

/** Linker Bildrand (Längengrad) sowie nördlicher und südlicher Bildrand (Breitengrad). */
export const MAP = { west: -30, north: 75, south: -72 };

export const mapHeight = (width) => Math.round((width * (MAP.north - MAP.south)) / 360);

/** Längengrad gemessen ab dem linken Bildrand, 0 bis unter 360. */
const eastOfEdge = (lon) => (((lon - MAP.west) % 360) + 360) % 360;

/** Bildpunkt eines Orts in einem Bild der angegebenen Breite. */
export function project([lon, lat], width) {
  const scale = width / 360;
  return [eastOfEdge(lon) * scale, (MAP.north - lat) * scale];
}

/** Bildpunkte einer Linie, getrennt, wo sie den Bildrand überquert. Die Teile enden genau am Rand. */
export function projectLine(coordinates, width) {
  const parts = [];
  let part = [];
  let previous;
  for (const place of coordinates) {
    const point = project(place, width);
    if (previous && Math.abs(point[0] - previous[0]) > width / 2) {
      const toRight = previous[0] > point[0];
      const edge = toRight ? width : 0;
      const beyond = point[0] + (toRight ? width : -width);
      const t = beyond === previous[0] ? 0 : (edge - previous[0]) / (beyond - previous[0]);
      const y = previous[1] + t * (point[1] - previous[1]);
      part.push([edge, y]);
      parts.push(part);
      part = [[width - edge, y]];
    }
    part.push(point);
    previous = point;
  }
  parts.push(part);
  return parts;
}

/** Plattengrenzen als helle Linien und Vulkane als Punkte mit dunklem Rand, als SVG in Bildgröße. */
export function overlay(boundaries, volcanoes, width) {
  const unit = width / 1600;
  const d = boundaries
    .flatMap((line) => projectLine(line, width))
    .map((part) => `M${part.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`)
    .join('');
  const dots = volcanoes
    .map((place) => project(place, width))
    .map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${5.5 * unit}"/>`)
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${mapHeight(width)}">
<path d="${d}" fill="none" stroke="#12110f" stroke-opacity=".7" stroke-width="${8 * unit}" stroke-linejoin="round"/>
<path d="${d}" fill="none" stroke="#fff4dc" stroke-width="${3.6 * unit}" stroke-linejoin="round"/>
<g fill="#ff7a2f" stroke="#12110f" stroke-width="${1.6 * unit}">${dots}</g></svg>`;
}
