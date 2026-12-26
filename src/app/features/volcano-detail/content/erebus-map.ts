// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const EREBUS_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  graticule: 'M68.6 0V480M160 0V480M251.4 0V480M342.9 0V480M434.3 0V480M525.7 0V480M617.1 0V480M0 85.8H640M0 300.4H640',
  boundaries: '',
  volcanoes: {
    'royal-society-range': [129.4, 354.1],
    morning: [138.5, 407.7],
    erebus: [304.9, 199.6]
  },
  km100: 193
};
