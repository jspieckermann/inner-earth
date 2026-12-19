// Reine Funktionen für scripts/prepare-detail-image.mjs: Lizenzprüfung, Aufbereitung der Commons-Metadaten,
// Bildausschnitt und Ausgabe. Getestet mit node --test (scripts/lib/commons-image.test.mjs).

/** Seitenverhältnis der Kopfbilder (Breite / Höhe). */
export const ASPECT = 3 / 2;
/** Breiten der erzeugten Bildgrößen; die größte ist zugleich die Mindestbreite des Originals. */
export const WIDTHS = [800, 1600];

/**
 * Prüft die Lizenz (Commons `LicenseShortName`) gegen die zugelassenen freien Lizenzen und liefert ihre Bezeichnung
 * auf Deutsch und Englisch, bei CC-Lizenzen dazu den Link zum Lizenztext (`url`) und ob Namensnennung (`attribution`)
 * und Weitergabe unter gleichen Bedingungen (`shareAlike`) verlangt sind. Wirft bei jeder anderen oder unbekannten
 * Lizenz.
 */
export function checkLicense(shortName) {
  const name = (shortName ?? '').trim();
  if (/^(public domain|pd\b|pd-)/i.test(name)) return { de: 'gemeinfrei', en: 'public domain' };
  if (/^cc0\b/i.test(name)) return { de: 'CC0 1.0', en: 'CC0 1.0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' };
  const cc = name.match(/^cc[ -]by(-sa)?[ -](\d\.\d)(?:\s+\w+)?$/i);
  if (cc) {
    const shareAlike = Boolean(cc[1]);
    const label = `CC BY${shareAlike ? '-SA' : ''} ${cc[2]}`;
    const url = `https://creativecommons.org/licenses/by${shareAlike ? '-sa' : ''}/${cc[2]}/`;
    return { de: label, en: label, url, attribution: true, shareAlike };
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
 * `author` ersetzt den Urheber aus Commons, wenn dessen Angabe unklar ist (etwa ein Flickr-Konto statt des Fotografen).
 * Wirft, wenn die Lizenz nicht zugelassen ist, der Urheber bei einer CC-Lizenz fehlt oder das Bild zu klein ist.
 */
export function imageMeta(info, fileTitle, author) {
  const meta = info.extmetadata ?? {};
  const license = checkLicense(meta.LicenseShortName?.value);
  const artist = author?.trim() || plainText(meta.Artist?.value);
  if (!artist && license.attribution) throw new Error(`Urheber fehlt bei ${license.en}`);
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

/**
 * Lizenzangaben für Bildnachweis und Quelleneintrag. Verlangt die Lizenz Namensnennung (CC BY, CC BY-SA), nennen
 * beide den Zuschnitt (CC 4.0 Abschnitt 3(a)(1)(B)); bei CC BY-SA steht dazu, dass die Bearbeitung unter derselben
 * Lizenz steht (Abschnitt 3(b)).
 */
export function licenseTexts(license) {
  if (!license.attribution) return { credit: { de: license.de, en: license.en }, source: { de: license.de, en: license.en } };
  const shareAlike = license.shareAlike
    ? { de: `; Bearbeitung ebenfalls unter ${license.de}`, en: `; adaptation also under ${license.en}` }
    : { de: '', en: '' };
  return {
    credit: { de: `${license.de}, zugeschnitten`, en: `${license.en}, cropped` },
    source: {
      de: `${license.de} – Ausschnitt und Größe von Inside Earth angepasst${shareAlike.de}`,
      en: `${license.en} – cropped and resized by Inside Earth${shareAlike.en}`,
    },
  };
}

/** Inhalt der erzeugten TypeScript-Datei: Bilddaten ohne Alternativtext und fertiger Quelleneintrag. */
export function imageModule(id, meta, size) {
  const name = id.toUpperCase().replace(/-/g, '_');
  const texts = licenseTexts(meta.license);
  const credit = { de: `${meta.artist}, ${texts.credit.de}`, en: `${meta.artist}, ${texts.credit.en}` };
  const licenseUrl = meta.license.url ? `\n  licenseUrl: ${quote(meta.license.url)},` : '';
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
  license: ${localized(texts.source)},${licenseUrl}
  role: 'image',
};
`;
}
