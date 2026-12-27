import type { Localized } from '../../core/volcanoes/volcano';
import type { ChapterId, KnowledgeChapterContent } from './knowledge-content';

/** Eintrag der Kapitelübersicht. */
export interface KnowledgeChapter {
  readonly id: ChapterId;
  readonly title: Localized;
  readonly summary: Localized;
  /** Nur bei fertigen Kapiteln: Lesezeit und Inhalt, der erst beim Öffnen geladen wird. */
  readonly article?: {
    readonly minutes: number;
    readonly load: () => Promise<KnowledgeChapterContent>;
  };
}

/** Alle Einträge in fester Reihenfolge. Fertig ist ein Kapitel genau dann, wenn es einen `article` hat. */
export const KNOWLEDGE_CHAPTERS: readonly KnowledgeChapter[] = [
  {
    id: 'inside-the-earth',
    title: { de: 'Die Erde von innen', en: 'Inside the Earth' },
    summary: { de: 'Schalen, Hitze und der Unterschied zwischen Magma und Lava.', en: 'Layers, heat and the difference between magma and lava.' },
    article: { minutes: 4, load: () => import('./content/inside-the-earth').then((m) => m.INSIDE_THE_EARTH) },
  },
  {
    id: 'how-volcanoes-form',
    title: { de: 'Wie entsteht ein Vulkan?', en: 'How does a volcano form?' },
    summary: { de: 'Warum Vulkane an Plattengrenzen und über Hotspots liegen.', en: 'Why volcanoes lie at plate boundaries and above hotspots.' },
    article: { minutes: 5, load: () => import('./content/how-volcanoes-form').then((m) => m.HOW_VOLCANOES_FORM) },
  },
  {
    id: 'volcano-types',
    title: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    summary: { de: 'Vom flachen Schildvulkan bis zur riesigen Caldera.', en: 'From the flat shield volcano to the giant caldera.' },
    article: { minutes: 5, load: () => import('./content/volcano-types').then((m) => m.VOLCANO_TYPES) },
  },
  {
    id: 'how-volcanoes-erupt',
    title: { de: 'Wie ein Vulkan ausbricht', en: 'How a volcano erupts' },
    summary: { de: 'Warum manche Vulkane explodieren und andere fließen.', en: 'Why some volcanoes explode and others flow.' },
    article: { minutes: 5, load: () => import('./content/how-volcanoes-erupt').then((m) => m.HOW_VOLCANOES_ERUPT) },
  },
  {
    id: 'what-volcanoes-eject',
    title: { de: 'Was ein Vulkan ausstößt', en: 'What a volcano ejects' },
    summary: { de: 'Lava, Asche, Gase und gefährliche Ströme.', en: 'Lava, ash, gases and dangerous flows.' },
  },
  {
    id: 'hazards',
    title: { de: 'Gefahren & Schutz', en: 'Hazards & protection' },
    summary: { de: 'Wie Vulkane überwacht werden und was im Ernstfall hilft.', en: 'How volcanoes are monitored and what helps in an emergency.' },
  },
  {
    id: 'volcanoes-and-us',
    title: { de: 'Vulkane und wir', en: 'Volcanoes and us' },
    summary: { de: 'Fruchtbare Böden, Energie, Klima und Mythen.', en: 'Fertile soils, energy, climate and myths.' },
  },
  {
    id: 'glossary',
    title: { de: 'Glossar', en: 'Glossary' },
    summary: { de: 'Alle Fachbegriffe von A bis Z in je einem Satz.', en: 'All technical terms from A to Z in one sentence each.' },
  },
];

/** Nachweis der kleinen Bilder unter `public/images/knowledge/thumbs/`; alle Fotos sind gemeinfrei. */
export const THUMB_CREDITS: Localized = {
  de: 'Bilder: 1 und 2 eigene Illustrationen, nicht maßstäblich (Erdoberfläche in Bild 1: NASA), 3 Tambora, NASA, 4 Puʻu ʻŌʻō am Kīlauea, G. E. Ulrich, USGS, 5 Pinatubo, Dave Harlow, USGS, 6 Kalapana auf Hawaii, USGS, 7 Mount Rainier, Lyn Topinka, USGS, 8 Lava am Kīlauea, USGS. Alle Fotos gemeinfrei.',
  en: 'Images: 1 and 2 own illustrations, not to scale (Earth’s surface in image 1: NASA), 3 Tambora, NASA, 4 Puʻu ʻŌʻō at Kīlauea, G. E. Ulrich, USGS, 5 Pinatubo, Dave Harlow, USGS, 6 Kalapana, Hawaii, USGS, 7 Mount Rainier, Lyn Topinka, USGS, 8 lava at Kīlauea, USGS. All photos public domain.',
};

/** Fertiges Kapitel zu einer Adresse, sonst `undefined`. */
export function findArticle(id: string): KnowledgeChapter | undefined {
  return KNOWLEDGE_CHAPTERS.find((chapter) => chapter.id === id && chapter.article);
}
