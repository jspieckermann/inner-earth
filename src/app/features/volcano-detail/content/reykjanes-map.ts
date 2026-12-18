// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Küsten: Natural Earth (gemeinfrei); Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const REYKJANES_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  land: 'M650 -10L650 310L642 317L629 317L610 301L610 291L576 286L546 265L517 239L512 229L528 218L523 213L491 213L459 249L446 255L235 265L181 265L171 270L162 249L153 203L151 171L153 156L160 140L171 140L183 156L192 177L203 187L277 161L306 145L320 130L334 104L350 88L359 73L373 36L384 16L395 0L409 -10L377 -10L331 21L309 21L309 10L318 0L330 -10Z',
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
