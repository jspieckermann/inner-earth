// Lädt die Holozän-Vulkane des Smithsonian Global Volcanism Program (GVP, „Volcanoes of the World“) und speichert
// eine kompakte, übersetzte Fassung unter public/data/volcanoes.json sowie Version und Datenstand unter
// src/app/core/volcanoes/volcano-data-meta.ts. Aufruf: node scripts/prepare-volcano-data.mjs
//
// Übernommen werden nur die Felder in FIELDS. Texte (Geological_Summary) und Fotos des GVP haben eigene Rechte
// und werden bewusst NICHT übernommen.
import { readFile, writeFile } from 'node:fs/promises';
import { deriveStatus } from '../src/app/core/volcanoes/volcano-status.ts';

// Version der Datenbank: Der Dienst liefert sie nicht mit. Bei jedem Abruf von Hand nach
// https://volcano.si.edu/gvp_votw.cfm setzen (Zitierjahr und DOI gehören zur Minor-Version, nicht zum Datenstand).
const GVP = {
  version: '5.4.1',
  citationDate: '15 Nov 2026',
  citationYear: 2026,
  doi: '10.5479/si.GVP.VOTW5-2026.5.4',
};

const LAYER = 'GVP-VOTW:Smithsonian_VOTW_Holocene_Volcanoes';
const FIELDS = [
  'Volcano_Number',
  'Volcano_Name',
  'Primary_Volcano_Type',
  'Last_Eruption_Year',
  'Country',
  'Elevation',
  'Latitude',
  'Longitude',
];
const URL =
  'https://webservices.volcano.si.edu/geoserver/GVP-VOTW/ows?service=WFS&version=1.0.0&request=GetFeature' +
  `&typeName=${LAYER}&outputFormat=application/json&propertyName=${FIELDS.join(',')}`;

const OUTPUT = 'public/data/volcanoes.json';
const META_OUTPUT = 'src/app/core/volcanoes/volcano-data-meta.ts';

/** GVP-Primärtyp → Kategorie der App. Unterseevulkane ergeben sich aus der Höhe (Gipfel unter dem Meeresspiegel). */
const TYPES = {
  'Stratovolcano': 'stratovolcano',
  'Stratovolcano(es)': 'stratovolcano',
  'Stratovolcano?': 'stratovolcano',
  'Shield': 'shield',
  'Shield(s)': 'shield',
  'Shield(pyroclastic)': 'shield',
  'Pyroclastic shield': 'shield',
  'Caldera': 'caldera',
  'Caldera(s)': 'caldera',
  'Lava dome': 'lava-dome',
  'Lava dome(s)': 'lava-dome',
  'Volcanic field': 'volcanic-field',
  'Pyroclastic cone': 'volcanic-field',
  'Pyroclastic cone(s)': 'volcanic-field',
  'Cone': 'volcanic-field',
  'Maar': 'volcanic-field',
  'Maar(s)': 'volcanic-field',
  'Fissure vent': 'volcanic-field',
  'Fissure vent(s)': 'volcanic-field',
  'Tuff cone': 'volcanic-field',
  'Tuff cone(s)': 'volcanic-field',
  'Tuff ring': 'volcanic-field',
  'Tuff ring(s)': 'volcanic-field',
  'Lava cone': 'volcanic-field',
  'Lava cone(s)': 'volcanic-field',
  'Lava cone(es)': 'volcanic-field',
  'Crater rows': 'volcanic-field',
  'Explosion crater': 'volcanic-field',
  'Explosion crater(s)': 'volcanic-field',
  'Complex': 'other',
  'Compound': 'other',
  'Subglacial': 'other',
};

/** Vulkane auf Land in einer Senke unter dem Meeresspiegel: kein Unterseevulkan, es gilt der GVP-Typ. */
const ON_LAND_BELOW_SEA_LEVEL = new Set([
  221041, // Dallol (Danakil-Senke, Äthiopien)
  323200, // Salton Buttes (Salton-Senke, Kalifornien)
]);

/** GVP-Ländername → [deutsch, englisch]. Grenzvulkane („Chile-Argentina“) werden aus den Teilen zusammengesetzt. */
const COUNTRIES = {
  'Algeria': ['Algerien', 'Algeria'],
  'Antarctica': ['Antarktis', 'Antarctica'],
  'Argentina': ['Argentinien', 'Argentina'],
  'Armenia': ['Armenien', 'Armenia'],
  'Australia': ['Australien', 'Australia'],
  'Azerbaijan': ['Aserbaidschan', 'Azerbaijan'],
  'Bolivia': ['Bolivien', 'Bolivia'],
  'Burma (Myanmar)': ['Myanmar', 'Myanmar'],
  'Cabo Verde': ['Kap Verde', 'Cabo Verde'],
  'Cameroon': ['Kamerun', 'Cameroon'],
  'Canada': ['Kanada', 'Canada'],
  'Chad': ['Tschad', 'Chad'],
  'Chile': ['Chile', 'Chile'],
  'China': ['China', 'China'],
  'Colombia': ['Kolumbien', 'Colombia'],
  'Costa Rica': ['Costa Rica', 'Costa Rica'],
  'DR Congo': ['DR Kongo', 'DR Congo'],
  'Djibouti': ['Dschibuti', 'Djibouti'],
  'Dominica': ['Dominica', 'Dominica'],
  'Ecuador': ['Ecuador', 'Ecuador'],
  'El Salvador': ['El Salvador', 'El Salvador'],
  'Equatorial Guinea': ['Äquatorialguinea', 'Equatorial Guinea'],
  'Eritrea': ['Eritrea', 'Eritrea'],
  'Ethiopia': ['Äthiopien', 'Ethiopia'],
  'Fiji': ['Fidschi', 'Fiji'],
  'France': ['Frankreich', 'France'],
  'France - claimed by Vanuatu': ['Frankreich (von Vanuatu beansprucht)', 'France (claimed by Vanuatu)'],
  'Georgia': ['Georgien', 'Georgia'],
  'Germany': ['Deutschland', 'Germany'],
  'Greece': ['Griechenland', 'Greece'],
  'Grenada': ['Grenada', 'Grenada'],
  'Guatemala': ['Guatemala', 'Guatemala'],
  'Honduras': ['Honduras', 'Honduras'],
  'Iceland': ['Island', 'Iceland'],
  'India': ['Indien', 'India'],
  'Indonesia': ['Indonesien', 'Indonesia'],
  'Iran': ['Iran', 'Iran'],
  'Italy': ['Italien', 'Italy'],
  'Japan': ['Japan', 'Japan'],
  'Japan - administered by Russia': ['Russland (von Japan beansprucht)', 'Russia (claimed by Japan)'],
  'Jordan': ['Jordanien', 'Jordan'],
  'Kenya': ['Kenia', 'Kenya'],
  'Mexico': ['Mexiko', 'Mexico'],
  'Mongolia': ['Mongolei', 'Mongolia'],
  'Netherlands': ['Niederlande', 'Netherlands'],
  'New Zealand': ['Neuseeland', 'New Zealand'],
  'Nicaragua': ['Nicaragua', 'Nicaragua'],
  'Niger': ['Niger', 'Niger'],
  'North Korea': ['Nordkorea', 'North Korea'],
  'Norway': ['Norwegen', 'Norway'],
  'Panama': ['Panama', 'Panama'],
  'Papua New Guinea': ['Papua-Neuguinea', 'Papua New Guinea'],
  'Peru': ['Peru', 'Peru'],
  'Philippines': ['Philippinen', 'Philippines'],
  'Portugal': ['Portugal', 'Portugal'],
  'Russia': ['Russland', 'Russia'],
  'Rwanda': ['Ruanda', 'Rwanda'],
  'Saint Kitts and Nevis': ['St. Kitts und Nevis', 'Saint Kitts and Nevis'],
  'Saint Lucia': ['St. Lucia', 'Saint Lucia'],
  'Saint Vincent and the Grenadines': ['St. Vincent und die Grenadinen', 'Saint Vincent and the Grenadines'],
  'Samoa': ['Samoa', 'Samoa'],
  'Saudi Arabia': ['Saudi-Arabien', 'Saudi Arabia'],
  'Solomon Islands': ['Salomonen', 'Solomon Islands'],
  'South Africa': ['Südafrika', 'South Africa'],
  'South Korea': ['Südkorea', 'South Korea'],
  'Spain': ['Spanien', 'Spain'],
  'Sudan': ['Sudan', 'Sudan'],
  'Syria': ['Syrien', 'Syria'],
  'Taiwan': ['Taiwan', 'Taiwan'],
  'Tanzania': ['Tansania', 'Tanzania'],
  'Tonga': ['Tonga', 'Tonga'],
  'Turkiye': ['Türkei', 'Türkiye'],
  'Uganda': ['Uganda', 'Uganda'],
  'Undersea Features': ['Offener Ozean (kein Staat)', 'Open ocean (no country)'],
  'Union of the Comoros': ['Komoren', 'Comoros'],
  'United Kingdom': ['Vereinigtes Königreich', 'United Kingdom'],
  'United States': ['USA', 'United States'],
  'Vanuatu': ['Vanuatu', 'Vanuatu'],
  'Vietnam': ['Vietnam', 'Vietnam'],
  'Yemen': ['Jemen', 'Yemen'],
};

function fail(message) {
  console.error(`prepare-volcano-data: ${message}`);
  process.exit(1);
}

function translateCountry(gvpName) {
  const direct = COUNTRIES[gvpName];
  if (direct) return { de: direct[0], en: direct[1] };
  const parts = gvpName.split('-').map((p) => COUNTRIES[p.trim()]);
  if (parts.some((p) => !p)) fail(`Keine Übersetzung für das Land „${gvpName}“. Bitte in COUNTRIES ergänzen.`);
  return { de: parts.map((p) => p[0]).join('/'), en: parts.map((p) => p[1]).join('/') };
}

function slug(name) {
  return name
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

async function previousIds() {
  try {
    const previous = JSON.parse(await readFile(OUTPUT, 'utf8'));
    return new Map(previous.volcanoes.map((v) => [v.gvp, v.id]));
  } catch {
    return new Map();
  }
}

const round = (n) => Math.round(n * 1000) / 1000;

const response = await fetch(URL);
if (!response.ok) fail(`GVP-Dienst antwortet mit HTTP ${response.status}`);
const collection = await response.json();
const records = collection.features?.map((f) => f.properties) ?? [];
if (records.length < 1000) fail(`Nur ${records.length} Vulkane erhalten, erwartet über 1.000.`);

const retrieved = new Date().toISOString().slice(0, 10);
const referenceYear = Number(retrieved.slice(0, 4));
const knownIds = await previousIds();
const usedIds = new Set(knownIds.values());
const countries = {};
const unknownTypes = new Set();

const volcanoes = records
  .map((r) => {
    for (const field of ['Volcano_Number', 'Volcano_Name', 'Country', 'Latitude', 'Longitude']) {
      if (r[field] === null || r[field] === undefined || r[field] === '') {
        fail(`Pflichtfeld ${field} fehlt bei ${JSON.stringify(r)}`);
      }
    }
    const elevation = typeof r.Elevation === 'number' ? Math.round(r.Elevation) : null;
    let type = TYPES[r.Primary_Volcano_Type];
    if (!type) {
      // Ohne Typangabe still als „other“; ein unbekannter Typ deutet auf geänderte GVP-Daten hin und wird gemeldet.
      if (r.Primary_Volcano_Type) unknownTypes.add(r.Primary_Volcano_Type);
      type = 'other';
    }
    if (elevation !== null && elevation < 0 && !ON_LAND_BELOW_SEA_LEVEL.has(r.Volcano_Number)) type = 'submarine';
    const year = typeof r.Last_Eruption_Year === 'number' ? r.Last_Eruption_Year : null;
    const status = deriveStatus(year === null ? { kind: 'unknown' } : { kind: 'year', year }, referenceYear);
    if (!countries[r.Country]) countries[r.Country] = translateCountry(r.Country);
    return {
      id: '',
      gvp: r.Volcano_Number,
      name: r.Volcano_Name,
      country: r.Country,
      coordinates: [round(r.Longitude), round(r.Latitude)],
      elevation,
      type,
      status,
      lastEruption: year,
    };
  })
  .sort((a, b) => a.coordinates[0] - b.coordinates[0] || a.gvp - b.gvp);

// Kennungen: bestehende übernehmen, neue aus dem Namen; doppelte Namen bekommen die Volcano Number angehängt.
const nameCount = new Map();
for (const v of volcanoes) nameCount.set(slug(v.name), (nameCount.get(slug(v.name)) ?? 0) + 1);
for (const v of volcanoes) {
  const known = knownIds.get(v.gvp);
  if (known) {
    v.id = known;
    continue;
  }
  let id = slug(v.name) || `gvp-${v.gvp}`;
  if (nameCount.get(id) > 1 || usedIds.has(id)) id = `${id}-${v.gvp}`;
  v.id = id;
  usedIds.add(id);
}

const citation =
  `Global Volcanism Program, ${GVP.citationYear}. [Database] Volcanoes of the World (v. ${GVP.version}; ` +
  `${GVP.citationDate}). Distributed by Smithsonian Institution, compiled by Venzke, E. https://doi.org/${GVP.doi}`;

const data = {
  meta: {
    source: 'Global Volcanism Program, Smithsonian Institution',
    database: 'Volcanoes of the World',
    layer: LAYER,
    version: GVP.version,
    citationDate: GVP.citationDate,
    citationYear: GVP.citationYear,
    doi: GVP.doi,
    retrieved,
    citation,
    terms: 'https://volcano.si.edu/gvp_termsofuse.cfm',
    license: 'Smithsonian Terms of Use – non-commercial use with attribution; no open licence',
    modifications:
      'Selected fields only; country names translated; types grouped into 7 categories (summit below sea level in the sea = submarine); ' +
      `activity status derived by Inside Earth from last eruption year (reference year ${referenceYear}); coordinates rounded to 3 decimals.`,
    count: volcanoes.length,
  },
  countries,
  volcanoes,
};

await writeFile(OUTPUT, JSON.stringify(data));
await writeFile(
  META_OUTPUT,
  `// Erzeugt von scripts/prepare-volcano-data.mjs – nicht von Hand ändern.\n\n` +
    `/** Version und Datenstand der Vulkandaten (Smithsonian GVP, „Volcanoes of the World“). */\n` +
    `export const VOLCANO_DATA_META = {\n` +
    `  version: '${GVP.version}',\n` +
    `  citationDate: '${GVP.citationDate}',\n` +
    `  citationYear: ${GVP.citationYear},\n` +
    `  doi: '${GVP.doi}',\n` +
    `  /** Abrufdatum (ISO), zugleich Bezugsjahr für den Aktivitätsstatus. */\n` +
    `  retrieved: '${retrieved}',\n` +
    `  count: ${volcanoes.length},\n` +
    `} as const;\n`,
);

if (unknownTypes.size) console.warn(`Unbekannte GVP-Typen als „other“ übernommen: ${[...unknownTypes].join(', ')}`);
console.log(`${volcanoes.length} Vulkane, ${Object.keys(countries).length} Länder → ${OUTPUT}`);
