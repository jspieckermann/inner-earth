// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Küsten: Natural Earth (gemeinfrei); Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const KILIMANJARO_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  land: 'M650 -10L650 490L-10 490L-10 -10Z',
  graticule: 'M120 0V480M520 0V480M0 40.1H640M0 240.3H640M0 440.6H640',
  boundaries: '',
  volcanoes: {
    meru: [270, 289.2],
    'chyulu-hills': [496, 176.2],
    'lengai-ol-doinyo': [102.8, 193.1],
    kilimanjaro: [390, 254.3]
  },
  km100: 180.1
};
