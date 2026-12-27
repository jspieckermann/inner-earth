import type { Localized, VolcanoType } from '../../core/volcanoes/volcano';
import type { DetailImage, DetailSource } from '../../shared/editorial-content';
import type { LabeledGraphicContent } from './graphics/labeled-graphic';

/** Kennungen der Kapitel, zugleich ihre Adresse `/knowledge/<id>`. */
export type ChapterId =
  | 'inside-the-earth'
  | 'how-volcanoes-form'
  | 'volcano-types'
  | 'how-volcanoes-erupt'
  | 'what-volcanoes-eject'
  | 'hazards'
  | 'volcanoes-and-us';

/** Grafik eines Abschnitts: Kennung einer eigenen Komponente unter `graphics/` oder ein beschriftetes Bild als Daten. */
export type ChapterGraphic = 'earth-layers' | 'earth-heat' | 'magma-lava' | LabeledGraphicContent;

export interface ChapterSection {
  /** Sprachunabhängige ID des Abschnitts auf der Seite und Teil seiner Adresse `/knowledge/<kapitel>#<id>`. */
  readonly id: string;
  readonly heading: Localized;
  /** Einfache Erklärung vor der Grafik. */
  readonly intro: readonly Localized[];
  readonly graphic: ChapterGraphic;
  /** Einfache Erklärung nach der Grafik. */
  readonly after?: readonly Localized[];
  /** Vulkantyp der Karte, auf den der Link „Zeig mir alle …“ die Weltkarte einschränkt. */
  readonly mapType?: VolcanoType;
  /** Vertiefung „Für Neugierige: genauer“. */
  readonly curious: readonly Localized[];
}

export interface ChapterExample {
  /** Vulkan mit fertiger Detailseite. */
  readonly volcanoId: string;
  readonly text: Localized;
}

/** Redaktioneller Inhalt eines Kapitels. Titel und Lesezeit stehen in der Kapitelliste. */
export interface KnowledgeChapterContent {
  readonly image: DetailImage;
  readonly lead: Localized;
  /** 3–5 Stichpunkte. */
  readonly keyPoints: readonly Localized[];
  readonly sections: readonly ChapterSection[];
  /** Mindestens zwei Beispielvulkane. */
  readonly examples: readonly ChapterExample[];
  readonly sources: readonly DetailSource[];
  /** Datum „zuletzt geprüft“ (ISO `JJJJ-MM-TT`). */
  readonly lastChecked: string;
}
