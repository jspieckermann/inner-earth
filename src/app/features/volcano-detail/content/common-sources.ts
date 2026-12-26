import type { DetailSource } from './volcano-detail-content';

/** Herkunft von Relief und Farben der Mini-Karte; die Qualitätsprüfung verlangt beide auf jeder Seite. */
export const ELEVATION_SOURCE_URL = 'https://registry.opendata.aws/terrain-tiles/';
export const SATELLITE_SOURCE_URL = 'https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg';

/** Relief, Satellitenfarben, Küsten und Plattengrenzen der Mini-Karte sowie die eigene Illustration; auf jeder Seite gleich. */
export const COMMON_SOURCES: readonly DetailSource[] = [
  // Der Satz zu EU-DEM ist als Quellennennung vorgeschrieben und bleibt deshalb in beiden Sprachen englisch.
  {
    title: { de: 'Relief der Mini-Karte, bearbeitet aus: Terrain Tiles', en: 'Relief of the mini map, adapted from: Terrain Tiles' },
    publisher: {
      de: 'SRTM, GMTED2010: U.S. Geological Survey; ETOPO1: NOAA; Produced using Copernicus data and information funded by the European Union - EU-DEM layers',
      en: 'SRTM, GMTED2010: U.S. Geological Survey; ETOPO1: NOAA; Produced using Copernicus data and information funded by the European Union - EU-DEM layers',
    },
    url: ELEVATION_SOURCE_URL,
    role: 'map',
    license: { de: 'gemeinfrei; EU-DEM: frei mit Quellenangabe', en: 'public domain; EU-DEM: free with attribution' },
    licenseUrl: 'https://github.com/tilezen/joerd/blob/master/docs/attribution.md',
  },
  {
    title: { de: 'Satellitenfarben der Mini-Karte: Blue Marble', en: 'Satellite colours of the mini map: Blue Marble' },
    publisher: { de: 'NASA Goddard Space Flight Center, Reto Stöckli', en: 'NASA Goddard Space Flight Center, Reto Stöckli' },
    url: SATELLITE_SOURCE_URL,
    role: 'map',
    license: { de: 'gemeinfrei', en: 'public domain' },
  },
  {
    title: { de: 'Küsten und Seen der Mini-Karte: Natural Earth', en: 'Coastlines and lakes of the mini map: Natural Earth' },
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
