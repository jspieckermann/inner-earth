// Reine Funktionen für scripts/prepare-detail-image.mjs: Lizenzprüfung, Aufbereitung der Commons-Metadaten,
// Bildausschnitt und Ausgabe. Getestet mit node --test (scripts/lib/commons-image.test.mjs).

/** Seitenverhältnis der Kopfbilder (Breite / Höhe). */
export const ASPECT = 3 / 2;
/** Breiten der erzeugten Bildgrößen; die größte ist zugleich die Mindestbreite des Originals. */
export const WIDTHS = [800, 1600];

/**
 * Prüft die Lizenz (Commons `LicenseShortName`) gegen die zugelassenen freien Lizenzen und liefert ihre Bezeichnung
 * auf Deutsch und Englisch. Wirft bei jeder anderen oder unbekannten Lizenz.
 */
export function checkLicense(shortName) {
  const name = (shortName ?? '').trim();
  if (/^(public domain|pd\b|pd-)/i.test(name)) return { de: 'gemeinfrei', en: 'public domain' };
  if (/^cc0\b/i.test(name)) return { de: 'CC0 1.0', en: 'CC0 1.0' };
  const cc = name.match(/^cc[ -]by(-sa)?[ -](\d\.\d)(?:\s+\w+)?$/i);
  if (cc) {
    const label = `CC BY${cc[1] ? '-SA' : ''} ${cc[2]}`;
    return { de: label, en: label };
  }
  throw new Error(`Lizenz nicht zugelassen: ${name || 'unbekannt'} (erlaubt: gemeinfrei, CC0, CC BY, CC BY-SA)`);
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

/** Entfernt HTML aus einem Commons-Textfeld (z. B. `Artist`) und fasst Leerraum zusammen. */
export function plainText(html) {
  return (html ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(#\d+|#x[\da-f]+|\w+);/gi, (entity, code) => {
      if (code[0] === '#') return String.fromCodePoint(code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : Number(code.slice(1)));
      return ENTITIES[code.toLowerCase()] ?? entity;
    })
    .replace(/\s+/g, ' ')
    .trim();
}

/** Liest `--focus x,y` (Anteile 0–1, Standard Bildmitte). */
export function parseFocus(value) {
  if (value === undefined) return [0.5, 0.5];
  const parts = value.split(',').map(Number);
  if (parts.length !== 2 || parts.some((n) => !(n >= 0 && n <= 1))) throw new Error(`--focus erwartet x,y zwischen 0 und 1: ${value}`);
  return parts;
}

/** Größter Ausschnitt im Seitenverhältnis 3:2 um den Fokuspunkt, innerhalb des Bildes. */
export function cropBox(width, height, [fx, fy]) {
  const cropWidth = Math.min(width, Math.round(height * ASPECT));
  const cropHeight = Math.min(height, Math.round(cropWidth / ASPECT));
  const clamp = (value, max) => Math.min(Math.max(0, Math.round(value)), max);
  return {
    left: clamp(fx * width - cropWidth / 2, width - cropWidth),
    top: clamp(fy * height - cropHeight / 2, height - cropHeight),
    width: cropWidth,
    height: cropHeight,
  };
}

/**
 * Bereitet die Commons-Antwort (`imageinfo` mit `extmetadata`) auf: Lizenz geprüft, Urheber als Text, Mindestbreite.
 * Wirft, wenn die Lizenz nicht zugelassen ist, der Urheber bei einer CC-Lizenz fehlt oder das Bild zu klein ist.
 */
export function imageMeta(info, fileTitle) {
  const meta = info.extmetadata ?? {};
  const license = checkLicense(meta.LicenseShortName?.value);
  const artist = plainText(meta.Artist?.value);
  if (!artist && license.en.startsWith('CC BY')) throw new Error(`Urheber fehlt bei ${license.en}`);
  if (info.width < WIDTHS.at(-1)) throw new Error(`Bild zu klein: ${info.width} px breit, mindestens ${WIDTHS.at(-1)} px`);
  return {
    title: plainText(meta.ObjectName?.value) || fileTitle.replace(/^File:/, '').replace(/\.\w+$/, ''),
    artist: artist || 'unbekannt',
    license,
    pageUrl: info.descriptionurl,
    fileUrl: info.url,
    width: info.width,
    height: info.height,
  };
}

const quote = (text) => `'${String(text).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const localized = ({ de, en }) => `{ de: ${quote(de)}, en: ${quote(en)} }`;

/** Inhalt der erzeugten TypeScript-Datei: Bilddaten ohne Alternativtext und fertiger Quelleneintrag. */
export function imageModule(id, meta, size) {
  const name = id.toUpperCase().replace(/-/g, '_');
  const credit = { de: `${meta.artist}, ${meta.license.de}`, en: `${meta.artist}, ${meta.license.en}` };
  return `// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...${name}_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const ${name}_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: ${quote(`images/volcanoes/${id}/header`)},
  width: ${size.width},
  height: ${size.height},
  credit: ${localized(credit)},
};

export const ${name}_IMAGE_SOURCE: DetailSource = {
  title: ${localized({ de: `Kopfbild: ${meta.title}`, en: `Header image: ${meta.title}` })},
  publisher: ${localized({ de: meta.artist, en: meta.artist })},
  url: ${quote(meta.pageUrl)},
  license: ${localized(meta.license)},
  role: 'image',
};
`;
}
