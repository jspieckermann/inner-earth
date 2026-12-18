// Bereitet die Geodaten der Mini-Karten auf den Vulkan-Detailseiten auf und schreibt je Karte eine TypeScript-Datei
// nach src/app/features/volcano-detail/content/<id>-map.ts.
// Aufruf: node scripts/prepare-detail-maps.mjs [--only <id>] (nach prepare-map-data, prepare-plate-data und
// prepare-volcano-data). Die Ausschnitte stehen in scripts/detail-maps.config.mjs, die Rechenlogik in scripts/lib/.
//
// Quellen sind die Daten der Weltkarte in public/data/ (Herkunft und Lizenzen siehe public/data/README.md):
// Küsten aus Natural Earth (gemeinfrei), Plattengrenzen aus PB2002 (Bird 2003, ODC-BY 1.0), Vulkanpositionen aus dem
// GVP (Hauptvulkane außerhalb dieser Daten aus der Startauswahl, src/app/core/volcanoes/volcanoes.ts). Die Küsten werden auf den Kartenausschnitt zugeschnitten und vereinfacht; Koordinaten sind Bildpunkte im
// viewBox der Karte (abstandstreue Zylinderprojektion mit Breitenkorrektur).
import { readFile, writeFile } from 'node:fs/promises';
import { DETAIL_MAPS } from './detail-maps.config.mjs';
import { VOLCANOES } from '../src/app/core/volcanoes/volcanoes.ts';
import { buildMapGeo, mapModule } from './lib/detail-map.mjs';

const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : undefined;
const maps = only ? DETAIL_MAPS.filter((m) => m.id === only) : DETAIL_MAPS;
if (maps.length === 0) {
  console.error(`Keine Karte ${only} in scripts/detail-maps.config.mjs`);
  process.exit(1);
}

const [land, plates, volcanoData] = await Promise.all(
  ['public/data/land.geojson', 'public/data/plates.json', 'public/data/volcanoes.json'].map(async (file) =>
    JSON.parse(await readFile(file, 'utf8')),
  ),
);

try {
  for (const map of maps) {
    const geo = buildMapGeo(map, { land, plates, volcanoData, curated: VOLCANOES });
    const output = `src/app/features/volcano-detail/content/${map.id}-map.ts`;
    await writeFile(output, mapModule(map.id, geo));
    console.log(`${output}: ${geo.land.length} Zeichen Küste, Vulkane ${Object.keys(geo.volcanoes).join(', ')}`);
  }
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
