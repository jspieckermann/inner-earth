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
