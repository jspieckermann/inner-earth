// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const GRIMSVOTN_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  graticule: 'M42.7 0V480M256 0V480M469.3 0V480M0 86.4H640M0 333.3H640',
  spreading: {
    line: 'M499.2 -1036.8L417.1 -854.2L346.7 -866.5L274.1 -752.9L232.5 -671.5L138.7 -422.1L243.2 -390L229.3 -353L312.5 -330.8L285.9 -249.3L414.9 -209.8L360.5 -7.4L347.7 86.4L323.2 150.6L123.7 367.8L-96 316L-263.5 390L-283.7 419.7L-312.5 419.7L-583.5 733.2L-956.8 1301',
    arrows: 'M276.3 207.6L288.1 218.4M282 217.6L288.1 218.4L286.7 212.5M270.4 202.2L258.6 191.4M259.9 197.3L258.6 191.4L264.7 192.2M226.4 261.9L238.2 272.7M232.1 271.9L238.2 272.7L236.9 266.8M220.5 256.5L208.7 245.7M210.1 251.6L208.7 245.7L214.8 246.5M176.5 316.2L188.3 327M182.3 326.2L188.3 327L187 321.1M170.7 310.8L158.9 300M160.2 306L158.9 300L164.9 300.8'
  },
  boundaries: '',
  volcanoes: {
    hekla: [78.3, 337.5],
    katla: [140.5, 423.9],
    bardarbunga: [307.6, 177],
    askja: [385.8, 78.3],
    oraefajokull: [400, 333.3],
    grimsvotn: [329, 230.6]
  },
  km100: 222
};
