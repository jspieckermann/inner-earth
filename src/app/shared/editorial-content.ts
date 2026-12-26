import type { Localized } from '../core/volcanoes/volcano';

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
