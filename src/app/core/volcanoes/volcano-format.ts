import type { TranslationKey } from '../i18n/de';
import type { Language } from '../i18n/i18n.service';
import { LastEruption, VolcanoStatus, VolcanoType } from './volcano';

const LOCALES: Record<Language, string> = { de: 'de-DE', en: 'en-US' };

type Translate = (key: TranslationKey) => string;

export const TYPE_KEYS: Record<VolcanoType, TranslationKey> = {
  stratovolcano: 'volcano.type.stratovolcano',
  shield: 'volcano.type.shield',
  caldera: 'volcano.type.caldera',
  'lava-dome': 'volcano.type.lava-dome',
  'volcanic-field': 'volcano.type.volcanic-field',
  submarine: 'volcano.type.submarine',
  other: 'volcano.type.other',
};

/** Name eines Typs in der Mehrzahl, für den Typfilter der Karte und die Links dorthin. */
export const TYPE_PLURAL_KEYS: Record<VolcanoType, TranslationKey> = {
  stratovolcano: 'volcano.types.stratovolcano',
  shield: 'volcano.types.shield',
  caldera: 'volcano.types.caldera',
  'lava-dome': 'volcano.types.lava-dome',
  'volcanic-field': 'volcano.types.volcanic-field',
  submarine: 'volcano.types.submarine',
  other: 'volcano.types.other',
};

/** Kurze Erklärung der Regel hinter dem Status, für Legende und Vorschau-Karte. */
export const STATUS_HINT_KEYS: Record<VolcanoStatus, TranslationKey> = {
  active: 'volcano.statusHint.active',
  dozing: 'volcano.statusHint.dozing',
  sleeping: 'volcano.statusHint.sleeping',
};

export const STATUS_KEYS: Record<VolcanoStatus, TranslationKey> = {
  active: 'volcano.status.active',
  dozing: 'volcano.status.dozing',
  sleeping: 'volcano.status.sleeping',
};

export function formatNumber(value: number, language: Language): string {
  return new Intl.NumberFormat(LOCALES[language]).format(value);
}

/**
 * Höhe im Zahlenformat der Sprache, z. B. „1.281 m“ bzw. „1,281 m“; unter dem Meeresspiegel als Tiefe
 * („1.200 m unter dem Meeresspiegel“), ohne bekannte Höhe „unbekannt“.
 */
export function formatElevation(meters: number | null, language: Language, t: Translate): string {
  if (meters === null) return t('volcano.elevation.unknown');
  if (meters < 0) return t('volcano.elevation.belowSea').replace('{value}', formatNumber(-meters, language));
  return `${formatNumber(meters, language)} m`;
}

const COMPASS: Record<Language, { n: string; s: string; e: string; w: string }> = {
  de: { n: 'N', s: 'S', e: 'O', w: 'W' },
  en: { n: 'N', s: 'S', e: 'E', w: 'W' },
};

/** Koordinaten in Grad mit Himmelsrichtung, z. B. „36,40° N, 25,40° O“ bzw. „36.40° N, 25.40° E“. */
export function formatCoordinates(coordinates: readonly [number, number], language: Language): string {
  const [lng, lat] = coordinates;
  const compass = COMPASS[language];
  const degrees = (value: number) =>
    new Intl.NumberFormat(LOCALES[language], { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(
      Math.abs(value),
    );
  return `${degrees(lat)}° ${lat < 0 ? compass.s : compass.n}, ${degrees(lng)}° ${lng < 0 ? compass.w : compass.e}`;
}

/** Kalenderdatum (ISO `JJJJ-MM-TT`) ausgeschrieben, z. B. „17. Dezember 2026“ bzw. „December 17, 2026“. */
export function formatDate(isoDate: string, language: Language): string {
  return new Intl.DateTimeFormat(LOCALES[language], { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
}

const HISTORIC_YEAR: Record<Language, { approx: string; bce: string }> = {
  de: { approx: 'um {year}', bce: '{year} v. Chr.' },
  en: { approx: 'c. {year}', bce: '{year} BCE' },
};

/**
 * Jahreszahl für Zeitleisten: vor unserer Zeitrechnung (negativ) mit „v. Chr.“ bzw. „BCE“, ungefähre Angaben mit
 * „um“ bzw. „c.“, z. B. „um 1600 v. Chr.“ bzw. „c. 1600 BCE“. Jahre bis 9999 ohne Tausendertrennzeichen, längere
 * mit (z. B. „um 2.080.000 v. Chr.“), damit sie lesbar bleiben.
 */
export function formatHistoricYear(year: number, approximate: boolean, language: Language): string {
  const words = HISTORIC_YEAR[language];
  const digits = (n: number) => (n >= 10000 ? formatNumber(n, language) : String(n));
  const plain = year < 0 ? words.bce.replace('{year}', digits(-year)) : digits(year);
  return approximate ? words.approx.replace('{year}', plain) : plain;
}

/** Letzter Ausbruch als Text: andauernd, Jahr (n. Chr. ohne Zusatz, v. Chr. mit Zusatz), vor etwa N Jahren, unbekannt. */
export function formatLastEruption(eruption: LastEruption, language: Language, t: Translate): string {
  switch (eruption.kind) {
    case 'ongoing':
      return t('volcano.eruption.ongoing');
    case 'year':
      return eruption.year < 0
        ? t('volcano.eruption.bce').replace('{year}', String(-eruption.year))
        : String(eruption.year);
    case 'yearsAgo':
      return t('volcano.eruption.yearsAgo').replace('{years}', formatNumber(eruption.years, language));
    case 'unknown':
      return t('volcano.eruption.unknown');
  }
}
