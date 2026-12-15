import type { Language } from '../i18n/i18n.service';

/** Text in beiden Sprachen der Anwendung. */
export type Localized = Readonly<Record<Language, string>>;

export type VolcanoType = 'stratovolcano' | 'shield' | 'caldera';

/**
 * Aktivitätsstatus nach dem Bild eines schlafenden Vulkans (Stand der Daten: 2026):
 * - `active` (Aktiv): Ausbruch dauert an oder endete in den letzten 10 Jahren (2016 oder später).
 * - `dozing` (Schlummernd): letzter Ausbruch vor weniger als 500 Jahren (1526 oder später), aber nicht in den letzten 10.
 * - `sleeping` (Schlafend): seit über 500 Jahren kein Ausbruch (vor 1526). Auch er kann wieder erwachen.
 */
export type VolcanoStatus = 'active' | 'dozing' | 'sleeping';

export type Continent = 'europe' | 'africa' | 'asia' | 'north-america' | 'south-america' | 'oceania' | 'antarctica';

/** Letzter bekannter Ausbruch. Negative Jahre bedeuten „v. Chr.“. */
export type LastEruption =
  | { readonly kind: 'ongoing' }
  | { readonly kind: 'year'; readonly year: number }
  | { readonly kind: 'yearsAgo'; readonly years: number }
  | { readonly kind: 'unknown' };

export interface Volcano {
  /** Dauerhafte, sprachunabhängige Kennung (kebab-case), auch Teil der Detailseiten-Adresse. */
  readonly id: string;
  readonly name: Localized;
  readonly country: Localized;
  /** Kontinent nach geografischer Lage (z. B. Hawaii → Ozeanien, Kanaren → Afrika). */
  readonly continent: Continent;
  /** [Längengrad, Breitengrad] in Grad. */
  readonly coordinates: readonly [number, number];
  /** Höhe über dem Meeresspiegel in Metern. */
  readonly elevation: number;
  readonly type: VolcanoType;
  readonly status: VolcanoStatus;
  readonly lastEruption: LastEruption;
  readonly summary: Localized;
}

export function localize(text: Localized, language: Language): string {
  return text[language];
}
