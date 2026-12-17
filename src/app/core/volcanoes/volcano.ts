import type { Language } from '../i18n/i18n.service';
import type { LastEruption, VolcanoStatus } from './volcano-status';

export type { LastEruption, VolcanoStatus } from './volcano-status';

/** Text in beiden Sprachen der Anwendung. */
export type Localized = Readonly<Record<Language, string>>;

/**
 * Vulkantyp, zusammengefasst aus den Primärtypen des GVP. `submarine` gilt für Vulkane, deren Gipfel unter dem
 * Meeresspiegel liegt; `volcanic-field` umfasst auch Schlackenkegel, Maare und Spaltenvulkane.
 */
export type VolcanoType =
  | 'stratovolcano'
  | 'shield'
  | 'caldera'
  | 'lava-dome'
  | 'volcanic-field'
  | 'submarine'
  | 'other';

export const VOLCANO_TYPES: readonly VolcanoType[] = [
  'stratovolcano',
  'shield',
  'caldera',
  'lava-dome',
  'volcanic-field',
  'submarine',
  'other',
];

export type Continent = 'europe' | 'africa' | 'asia' | 'north-america' | 'south-america' | 'oceania' | 'antarctica';

export interface Volcano {
  /** Dauerhafte, sprachunabhängige Kennung (kebab-case), auch Teil der Detailseiten-Adresse. */
  readonly id: string;
  /** Volcano Number des Smithsonian Global Volcanism Program. */
  readonly gvpNumber: number;
  readonly name: Localized;
  readonly country: Localized;
  /** [Längengrad, Breitengrad] in Grad. */
  readonly coordinates: readonly [number, number];
  /** Höhe des Gipfels in Metern, negativ unter dem Meeresspiegel, `null` wenn unbekannt. */
  readonly elevation: number | null;
  readonly type: VolcanoType;
  readonly status: VolcanoStatus;
  readonly lastEruption: LastEruption;
  /** Vulkan der Startauswahl mit vollständiger Detailseite. */
  readonly hasDetailPage: boolean;
  /** Kurzer, allgemein verständlicher Satz (nur Startauswahl). */
  readonly summary?: Localized;
}

/** Weiterer bekannter Vulkan (ohne Detailseite und Kurztext); gehört zu den 50 bekanntesten Vulkanen. */
export interface FamousVolcano extends Volcano {
  /** Kontinent nach geografischer Lage (z. B. Réunion → Afrika, Montserrat → Nordamerika). */
  readonly continent: Continent;
  readonly elevation: number;
  readonly hasDetailPage: false;
}

/** Vulkan der Startauswahl: redaktionell gepflegt, mit Kurztext, Kontinent und Detailseite. */
export interface CuratedVolcano extends Volcano {
  /** Kontinent nach geografischer Lage (z. B. Hawaii → Ozeanien, Kanaren → Afrika). */
  readonly continent: Continent;
  readonly elevation: number;
  readonly hasDetailPage: true;
  readonly summary: Localized;
}

export function localize(text: Localized, language: Language): string {
  return text[language];
}
