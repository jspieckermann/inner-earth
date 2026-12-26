// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const MAUNA_LOA_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  graticule: 'M61.9 0V480M268.4 0V480M474.8 0V480M0 66.1H640M0 176.2H640M0 286.3H640M0 396.5H640',
  boundaries: '',
  hotspot: {
    at: [552.3, 374.5],
    track: 'M110.5 59.5L270.5 124.5L369.5 161.9L440.8 198.2L552.3 374.5'
  },
  volcanoes: {
    haleakala: [448.6, 208.2],
    'mauna-kea': [529.5, 306.2],
    hualalai: [488.3, 320.3],
    kilauea: [548.4, 350.1],
    kamaehuakanaloa: [550.2, 405.3],
    'mauna-loa': [515.3, 344.2]
  },
  km100: 99
};
