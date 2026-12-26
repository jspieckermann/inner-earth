// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const DAMAVAND_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  graticule: 'M133.3 0V480M311.1 0V480M488.9 0V480M0 22H640M0 131.8H640M0 241.7H640M0 351.6H640M0 461.5H640',
  boundaries: '',
  volcanoes: {
    damavand: [320.8, 247.1]
  },
  km100: 98.8
};
