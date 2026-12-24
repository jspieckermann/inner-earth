import type { DetailSource } from './volcano-detail-content';

/** Kartengrundlage und Plattengrenzen der Mini-Karte sowie die eigene Illustration; auf jeder Seite gleich. */
export const COMMON_SOURCES: readonly DetailSource[] = [
  {
    title: { de: 'Kartengrundlage der Mini-Karte: Natural Earth', en: 'Base map of the mini map: Natural Earth' },
    publisher: { de: 'Natural Earth', en: 'Natural Earth' },
    url: 'https://www.naturalearthdata.com/',
    role: 'map',
    license: { de: 'gemeinfrei', en: 'public domain' },
  },
  {
    title: {
      de: 'Plattengrenzen der Mini-Karte: An updated digital model of plate boundaries',
      en: 'Plate boundaries of the mini map: An updated digital model of plate boundaries',
    },
    publisher: {
      de: 'Bird, P., Geochemistry Geophysics Geosystems 4 (3), 2003; Daten: Hugo Ahlenius, Nordpil',
      en: 'Bird, P., Geochemistry Geophysics Geosystems 4 (3), 2003; data: Hugo Ahlenius, Nordpil',
    },
    url: 'https://github.com/fraxen/tectonicplates',
    role: 'map',
    license: { de: 'ODC-BY 1.0', en: 'ODC-BY 1.0' },
    licenseUrl: 'https://opendatacommons.org/licenses/by/1-0/',
  },
  {
    title: { de: 'Querschnitt', en: 'Cross-section' },
    publisher: { de: 'Eigene Illustration, Inside Earth', en: 'Own illustration, Inside Earth' },
    role: 'illustration',
  },
];

/** Eintrag des Global Volcanism Program zum Vulkan. */
export function gvpSource(name: string, gvpNumber: number): DetailSource {
  const title = `${name} (${gvpNumber})`;
  const publisher = 'Global Volcanism Program, Smithsonian Institution';
  return {
    title: { de: title, en: title },
    publisher: { de: publisher, en: publisher },
    url: `https://volcano.si.edu/volcano.cfm?vn=${gvpNumber}`,
    role: 'volcano-data',
  };
}

/** Fachquelle, deren Titel und Herausgeber in beiden Sprachen gleich lauten. */
export function literature(title: string, publisher: string, url: string): DetailSource {
  return { title: { de: title, en: title }, publisher: { de: publisher, en: publisher }, url };
}
