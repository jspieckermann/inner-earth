import type { DetailSource } from '../../../shared/editorial-content';

/** Fachquelle, deren Titel und Herausgeber in beiden Sprachen gleich lauten. */
export function literature(title: string, publisher: string, url: string): DetailSource {
  return { title: { de: title, en: title }, publisher: { de: publisher, en: publisher }, url };
}
