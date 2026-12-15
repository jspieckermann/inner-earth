// Lädt die Kartengrundlage (Natural Earth 1:50m, gemeinfrei) und speichert eine verkleinerte Fassung
// unter public/data/. Aufruf: node scripts/prepare-map-data.mjs
// Quelle: https://www.naturalearthdata.com/ (GeoJSON-Fassung: github.com/nvkelso/natural-earth-vector)
import { mkdir, writeFile } from 'node:fs/promises';

const BASE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/';
const FILES = {
  'ne_50m_land.geojson': 'land.geojson',
  'ne_50m_admin_0_boundary_lines_land.geojson': 'country-borders.geojson',
};
const PRECISION = 2; // ~1 km – ausreichend bis Zoomstufe „Land / Gebiet“

const round = (n) => Math.round(n * 10 ** PRECISION) / 10 ** PRECISION;

function quantize(coords) {
  if (typeof coords[0] === 'number') return [round(coords[0]), round(coords[1])];
  const mapped = coords.map(quantize);
  // Doppelte aufeinanderfolgende Punkte nach dem Runden entfernen (nur auf Punktlisten)
  if (Array.isArray(mapped[0]) && typeof mapped[0][0] === 'number') {
    return mapped.filter((p, i) => i === 0 || p[0] !== mapped[i - 1][0] || p[1] !== mapped[i - 1][1]);
  }
  return mapped;
}

await mkdir('public/data', { recursive: true });
for (const [source, target] of Object.entries(FILES)) {
  const response = await fetch(BASE + source);
  if (!response.ok) throw new Error(`${source}: HTTP ${response.status}`);
  const data = await response.json();
  const slim = {
    type: 'FeatureCollection',
    features: data.features.map((f) => ({
      type: 'Feature',
      properties: {},
      geometry: { type: f.geometry.type, coordinates: quantize(f.geometry.coordinates) },
    })),
  };
  const json = JSON.stringify(slim);
  await writeFile(`public/data/${target}`, json);
  console.log(`${target}: ${(json.length / 1024).toFixed(0)} KiB`);
}
