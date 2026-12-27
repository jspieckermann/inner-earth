import type { DetailSource } from '../../../shared/editorial-content';

/** Fachquelle, deren Titel und Herausgeber in beiden Sprachen gleich lauten. */
export function literature(title: string, publisher: string, url: string): DetailSource {
  return { title: { de: title, en: title }, publisher: { de: publisher, en: publisher }, url };
}

/** Nachweis der selbst gezeichneten Grafiken eines Kapitels. */
export const OWN_ILLUSTRATIONS: DetailSource = {
  title: { de: 'Grafiken des Kapitels', en: 'Graphics of this chapter' },
  publisher: { de: 'Eigene Illustrationen, Inside Earth', en: 'Own illustrations, Inside Earth' },
  role: 'illustration',
};
