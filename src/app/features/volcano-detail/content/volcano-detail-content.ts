import type { TranslationKey } from '../../../core/i18n/de';
import type { Localized } from '../../../core/volcanoes/volcano';

/** Kennungen der Abschnitte einer Detailseite; zugleich die sprachunabhängigen IDs (`#profile` …). */
export type DetailSectionId =
  | 'profile'
  | 'essentials'
  | 'formation'
  | 'structure'
  | 'history'
  | 'famous'
  | 'people'
  | 'today'
  | 'visit'
  | 'facts'
  | 'sources';

export interface DetailSection {
  readonly id: DetailSectionId;
  readonly headingKey: TranslationKey;
}

/** Fester Aufbau jeder Detailseite (Abschnitte 2–12 des Konzepts; der Kopfbereich hat keine eigene Überschrift). */
export const DETAIL_SECTIONS: readonly DetailSection[] = [
  { id: 'profile', headingKey: 'detail.section.profile' },
  { id: 'essentials', headingKey: 'detail.section.essentials' },
  { id: 'formation', headingKey: 'detail.section.formation' },
  { id: 'structure', headingKey: 'detail.section.structure' },
  { id: 'history', headingKey: 'detail.section.history' },
  { id: 'famous', headingKey: 'detail.section.famous' },
  { id: 'people', headingKey: 'detail.section.people' },
  { id: 'today', headingKey: 'detail.section.today' },
  { id: 'visit', headingKey: 'detail.section.visit' },
  { id: 'facts', headingKey: 'detail.section.facts' },
  { id: 'sources', headingKey: 'detail.section.sources' },
];

/** Kopfbild in zwei Breiten unter `public/<basePath>-800.webp` und `-1600.webp`. */
export interface DetailImage {
  readonly basePath: string;
  /** Seitenverhältnis der Bilddateien. */
  readonly width: number;
  readonly height: number;
  readonly alt: Localized;
  /** Kurzer Bildnachweis unter dem Bild, z. B. „NASA Earth Observatory, gemeinfrei“. */
  readonly credit: Localized;
}

export interface DetailCard {
  readonly title: Localized;
  readonly text: Localized;
}

export interface ExternalLink {
  readonly label: Localized;
  readonly url: string;
}

/** Beschriftung in einer Illustration (Koordinaten im `viewBox` der Illustration). */
export interface SvgLabel {
  readonly x: number;
  readonly y: number;
  readonly text: Localized;
  readonly tone?: 'land' | 'plate' | 'volcano' | 'arc' | 'muted';
  readonly anchor?: 'start' | 'middle' | 'end';
  /** Kleine Schrift, z. B. für Hinweise. */
  readonly small?: boolean;
}

/**
 * Geodaten einer Mini-Karte, erzeugt von `scripts/prepare-detail-maps.mjs` aus den Daten der Weltkarte. Alle Pfade und
 * Punkte in Bildpunkten des `viewBox`.
 */
export interface PlateMapGeo {
  readonly viewBox: string;
  /** Küsten (Natural Earth), auf den Ausschnitt zugeschnitten. */
  readonly land: string;
  /** Gradnetz. */
  readonly graticule: string;
  /** Subduktionszone: Linie und Zacken auf der Seite der oberen Platte; fehlt, wenn es im Ausschnitt keine gibt. */
  readonly subduction?: { readonly line: string; readonly teeth: string };
  /** Rücken, an dem Platten auseinanderdriften: Linie und Pfeilpaare, die von ihr wegweisen; fehlt, wenn es keinen gibt. */
  readonly spreading?: { readonly line: string; readonly arrows: string };
  /**
   * Hotspot: Lage in Bildpunkten und auf Wunsch seine Spur von den älteren Vulkanen bis zu ihm; fehlt, wenn die Karte
   * keinen zeigt.
   */
  readonly hotspot?: { readonly at: readonly [number, number]; readonly track?: string };
  /** Übrige Plattengrenzen im Ausschnitt. */
  readonly boundaries: string;
  /** Vulkanbogen als Kurve durch die Vulkane; fehlt ohne Bogen. */
  readonly arc?: string;
  /** Lage der Vulkane nach GVP-Kennung. */
  readonly volcanoes: Readonly<Record<string, readonly [number, number]>>;
  /** Länge von 100 km in Bildpunkten. */
  readonly km100: number;
}

export interface PlateMapVolcano {
  /** GVP-Kennung, Schlüssel in `PlateMapGeo.volcanoes`. */
  readonly id: string;
  readonly name: Localized;
  /** Der Vulkan der Seite: größer und hervorgehoben. */
  readonly main?: boolean;
  /** Lage der Beschriftung relativ zum Vulkan. */
  readonly labelOffset: readonly [number, number];
  readonly labelAnchor?: 'start' | 'end';
}

/** Mini-Karte der Plattensituation aus echten Geodaten. */
export interface PlateMap {
  readonly geo: PlateMapGeo;
  readonly volcanoes: readonly PlateMapVolcano[];
  /** Pfeil der Plattenbewegung von `[x, y]` nach `[x, y]`. */
  readonly motion: { readonly from: readonly [number, number]; readonly to: readonly [number, number]; readonly label: SvgLabel };
  readonly labels: readonly SvgLabel[];
  /** Bildunterschrift, zugleich Textalternative der Karte. */
  readonly caption: Localized;
}

/** Material eines Teils im Querschnitt; die Komponente zeichnet jedes Material einheitlich. */
export type CrossSectionMaterial = 'magma' | 'water' | 'strata' | 'lava' | 'ice' | 'conduit';

export interface CrossSectionShape {
  readonly d: string;
  readonly material: CrossSectionMaterial;
}

export interface CrossSectionPart {
  readonly id: string;
  readonly label: Localized;
  readonly text: Localized;
  readonly shape: CrossSectionShape;
  /** Position der Nummer im Bild. */
  readonly marker: readonly [number, number];
}

/** Beschrifteter Querschnitt: Gelände ohne Auswahl, darüber die wählbaren Teile. */
export interface CrossSection {
  readonly viewBox: string;
  readonly title: Localized;
  /** Höhe des Wasserspiegels (Meer oder See) im Bild, falls der Querschnitt Wasser zeigt. */
  readonly seaLevelY?: number;
  /** Gelände: Umriss des Untergrunds bis zum unteren Bildrand. */
  readonly ground: string;
  readonly parts: readonly CrossSectionPart[];
  readonly labels: readonly SvgLabel[];
}

/** Eintrag der Zeitleiste; negative Jahre = v. Chr. */
export interface TimelineEntry {
  readonly from: number;
  readonly to?: number;
  readonly approximate?: boolean;
  readonly text: Localized;
}

/** Wissens-Brücke: allgemeiner Begriff am konkreten Vulkan, mit Grundlagenthema. */
export interface KnowledgeBridgeContent {
  /** Abschnitt, an dessen Ende die Brücke steht. */
  readonly section: DetailSectionId;
  readonly title: Localized;
  readonly text: Localized;
  readonly topic: Localized;
  /** Adresse des Grundlagenartikels; fehlt, solange es ihn nicht gibt (dann ohne Link). */
  readonly articlePath?: string;
}

/**
 * Rolle einer Quelle: übernommene Inhalte (Kopfbild, Kartendaten) brauchen eine Lizenz; Vulkandaten, Kopfbild und
 * Kartengrundlage sind Pflicht; eine eigene Illustration braucht keinen Link. Fachliteratur hat keine Rolle.
 */
export type DetailSourceRole = 'volcano-data' | 'image' | 'map' | 'illustration';

export interface DetailSource {
  readonly title: Localized;
  readonly publisher: Localized;
  readonly url?: string;
  readonly license?: Localized;
  /** Link zum Lizenztext, z. B. bei CC-Lizenzen (Pflicht der Namensnennung). */
  readonly licenseUrl?: string;
  readonly role?: DetailSourceRole;
}

/** Redaktioneller Inhalt einer Detailseite. Stammdaten (Name, Land, Höhe …) kommen aus dem Vulkankatalog. */
export interface VolcanoDetailContent {
  readonly id: string;
  readonly image: DetailImage;
  readonly plateSetting: Localized;
  /** 3–5 Stichpunkte. */
  readonly essentials: readonly Localized[];
  readonly formation: { readonly paragraphs: readonly Localized[]; readonly map: PlateMap };
  readonly structure: CrossSection;
  /** Chronologisch von alt nach jung. */
  readonly timeline: readonly TimelineEntry[];
  readonly famousEruption: {
    readonly title: Localized;
    readonly paragraphs: readonly Localized[];
    readonly note?: Localized;
  };
  readonly people: readonly DetailCard[];
  readonly today: {
    /** Stand-Datum (ISO `JJJJ-MM-TT`). */
    readonly asOf: string;
    readonly paragraphs: readonly Localized[];
    readonly monitoring: ExternalLink;
  };
  readonly visit: readonly DetailCard[];
  /** 2–3 Fakten. */
  readonly facts: readonly DetailCard[];
  readonly bridges: readonly KnowledgeBridgeContent[];
  readonly sources: readonly DetailSource[];
  /** Datum „zuletzt geprüft“ (ISO `JJJJ-MM-TT`). */
  readonly lastChecked: string;
}
