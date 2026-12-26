// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const LA_PALMA_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  graticule: 'M73.1 0V480M256 0V480M438.9 0V480M621.7 0V480M0 62.3H640M0 166.1H640M0 270H640M0 373.8H640M0 477.7H640',
  boundaries: '',
  volcanoes: {
    hierro: [70.4, 298],
    tenerife: [197.4, 241.8],
    'gran-canaria': [294.4, 270],
    fuerteventura: [437, 232.8],
    lanzarote: [472.7, 163],
    'la-palma': [88.7, 210.8]
  },
  km100: 93.4
};
