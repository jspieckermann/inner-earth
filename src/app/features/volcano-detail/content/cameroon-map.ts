// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const CAMEROON_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  graticule: 'M45.7 0V480M502.9 0V480M0 11.5H640M0 240.6H640M0 469.7H640',
  boundaries: '',
  volcanoes: {
    'basile-pico': [219.9, 335],
    'tombel-graben': [438.2, 66.9],
    cameroon: [313.1, 194.1]
  },
  km100: 206.1
};
