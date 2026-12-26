// Prüfwerte der gezeichneten Bilder auf den Detailseiten: Sie zeigen, ob ein Bild noch zu den Daten der Seite passt.
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';

export const LOCK_FILE = 'scripts/detail-graphics.lock.json';
export const IMAGE_ROOT = 'public/images/volcanoes';

/** Bilder je Detailseite: Name in Meldungen und Breiten der Dateien. */
export const GRAPHICS = {
  'cross-section': { name: 'Querschnitt', widths: [800, 1600] },
  map: { name: 'Mini-Karte', widths: [640, 1280] },
};

export const imageFile = (id, graphic, width) => `${IMAGE_ROOT}/${id}/${graphic}-${width}.webp`;

const hash = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex').slice(0, 16);

/** Prüfwert über alles, was das Bild des Querschnitts bestimmt; Texte und Nummern gehören nicht dazu. */
export function crossSectionHash({ viewBox, template, ground, parts }) {
  return hash([viewBox, template, ground, parts.map(({ shape: { material, d, layers } }) => [material, d, layers])]);
}

/** Prüfwert über den Kartenausschnitt; Vulkane und Plattengrenzen liegen als Linien darüber und zählen nicht mit. */
export function mapHash({ west, east, north, width, height, refLat, ice = false, seabed = true, haze = false, lakes = [] }) {
  return hash([west, east, north, width, height, refLat, ice, seabed, haze, lakes]);
}

export async function readLock(file = LOCK_FILE) {
  return existsSync(file) ? JSON.parse(await readFile(file, 'utf8')) : {};
}

/** Trägt die Prüfwerte eines Bildes (`{ <id>: <Prüfwert> }`) ein, nach Kennung geordnet. */
export async function updateLock(graphic, hashes, file = LOCK_FILE) {
  const lock = await readLock(file);
  for (const [id, value] of Object.entries(hashes)) lock[id] = { ...lock[id], [graphic]: value };
  const sorted = Object.fromEntries(Object.entries(lock).sort(([a], [b]) => (a < b ? -1 : 1)));
  await writeFile(file, JSON.stringify(sorted, null, 2) + '\n');
}

/**
 * Meldet je Seite fehlende und veraltete Bilder (leer = alles aktuell).
 * @param pages `{ id, hashes: { 'cross-section': …, map: … } }` mit den aus den Daten neu berechneten Prüfwerten
 * @param exists ob eine Bilddatei vorhanden ist
 */
export function graphicProblems(pages, lock, exists = existsSync) {
  return pages.flatMap(({ id, hashes }) =>
    Object.entries(GRAPHICS).flatMap(([graphic, { name, widths }]) => {
      const recorded = lock[id]?.[graphic];
      if (!recorded || widths.some((width) => !exists(imageFile(id, graphic, width)))) return [`${id}: ${name} fehlt`];
      return recorded === hashes[graphic] ? [] : [`${id}: ${name} ist veraltet`];
    }),
  );
}
