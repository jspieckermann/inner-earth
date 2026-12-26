// Flächen aus Natural Earth für die Weltkugel (reine Funktionen), getestet in scripts/lib/polygons.test.mjs.

/** Alle Polygone eines GeoJSON-Datensatzes, jedes als Liste von Ringen. */
export const polygons = ({ features }) =>
  features.filter(({ geometry }) => geometry).flatMap(({ geometry: { type, coordinates } }) => (type === 'Polygon' ? [coordinates] : coordinates));
/** Begrenzung eines Rings [West, Süd, Ost, Nord]. */
export const bounds = (ring) => {
  const box = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [x, y] of ring) {
    box[0] = Math.min(box[0], x);
    box[1] = Math.min(box[1], y);
    box[2] = Math.max(box[2], x);
    box[3] = Math.max(box[3], y);
  }
  return box;
};
export const overlap = (a, b) => a[0] <= b[2] && a[2] >= b[0] && a[1] <= b[3] && a[3] >= b[1];
/** Kanten eines Rings nach Breitengrad sortiert, damit die Punktsuche nur wenige Kanten prüft. */
const edgesByLatitude = (ring) => {
  const rows = new Map();
  ring.forEach((a, i) => {
    const edge = [a, ring[(i + ring.length - 1) % ring.length]];
    const [from, to] = edge.map(([, y]) => Math.floor(y)).sort((p, q) => p - q);
    for (let row = from; row <= to; row++) {
      if (!rows.has(row)) rows.set(row, []);
      rows.get(row).push(edge);
    }
  });
  return rows;
};
const contains = (rows, [x, y]) => {
  let inside = false;
  for (const [[xi, yi], [xj, yj]] of rows.get(Math.floor(y)) ?? []) {
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};

/** Land der Karte (1:50 Mio.) und dazu kleine Inseln, die nur der genauere Maßstab kennt, etwa Stromboli. */
export function withSmallIslands(land, detailed) {
  const known = land.map((polygon) => ({ edges: edgesByLatitude(polygon[0]), box: bounds(polygon[0]) }));
  const missing = detailed.filter((polygon) => {
    const box = bounds(polygon[0]);
    if (box[2] - box[0] > 0.6 || box[3] - box[1] > 0.6) return false;
    // Wenige Punkte genügen: Eine so kleine Insel liegt ganz auf oder ganz neben dem Festland
    const samples = polygon[0].filter((_, i) => i % Math.ceil(polygon[0].length / 6) === 0);
    return !known.some((other) => overlap(box, other.box) && (other.box[2] - other.box[0] < 1.5 || samples.some((p) => contains(other.edges, p))));
  });
  return [...land, ...missing];
}
