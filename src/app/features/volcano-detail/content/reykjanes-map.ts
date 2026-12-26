// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const REYKJANES_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  graticule: 'M320 0V480M0 181.8H640',
  boundaries: 'M1755.4 -2701.7L1579.4 -2317.2L1428.6 -2343.2L1273.1 -2104.2L1184 -1932.7L982.9 -1408L1206.9 -1340.4L1177.1 -1262.5L1355.4 -1215.8L1298.3 -1044.3L1574.9 -961.2L1458.3 -535.1L1430.9 -337.7L1378.3 -202.6L950.9 254.6L480 145.5L121.1 301.3L77.7 363.7L16 363.7L-564.6 1023.5L-1364.6 2218.5',
  volcanoes: {
    fagradalsfjall: [261, 236.4],
    'krysuvik-trolladyngja': [304.7, 225],
    brennisteinsfjoll: [369.6, 216.7],
    hengill: [453.5, 138.7],
    reykjanes: [156.1, 276.9]
  },
  km100: 467.2
};
