import type { Localized } from '../../core/volcanoes/volcano';
import type { DetailImage, DetailSource } from '../../shared/editorial-content';

/** Kennungen der Einträge der Kapitelübersicht; bei fertigen Kapiteln zugleich ihre Adresse `/knowledge/<id>`. */
export type ChapterId =
  | 'inside-the-earth'
  | 'how-volcanoes-form'
  | 'volcano-types'
  | 'how-volcanoes-erupt'
  | 'what-volcanoes-eject'
  | 'hazards'
  | 'volcanoes-and-us'
  | 'glossary';

/** Grafiken der Kapitelabschnitte unter `graphics/`: eigene Komponenten oder Daten für `LabeledGraphic`. */
export type ChapterGraphic = 'earth-layers' | 'earth-heat' | 'magma-lava' | 'plate-map' | 'rift' | 'subduction' | 'hotspot';

export interface ChapterSection {
  /** Sprachunabhängige ID des Abschnitts auf der Seite und Teil seiner Adresse `/knowledge/<kapitel>#<id>`. */
  readonly id: string;
  readonly heading: Localized;
  /** Einfache Erklärung vor der Grafik. */
  readonly intro: readonly Localized[];
  readonly graphic: ChapterGraphic;
  /** Einfache Erklärung nach der Grafik. */
  readonly after?: readonly Localized[];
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
