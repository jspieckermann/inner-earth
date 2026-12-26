// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const LAACHER_SEE_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  graticule: 'M99.6 0V480M241.8 0V480M384 0V480M526.2 0V480M0 80.3H640M0 195.1H640M0 309.8H640M0 424.5H640',
  boundaries: '',
  volcanoes: {
    'west-eifel-volcanic-field': [302.2, 405],
    'laacher-see': [332.1, 377.5]
  },
  km100: 103.2
};
