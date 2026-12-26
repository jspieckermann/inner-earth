// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const EYJAFJALLAJOKULL_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  graticule: 'M64 0V480M277.3 0V480M490.7 0V480M0 218.2H640M0 460.7H640',
  spreading: {
    line: 'M733.9 -1127.4L651.7 -948L581.3 -960.1L508.8 -848.6L467.2 -768.6L373.3 -523.7L477.9 -492.2L464 -455.8L547.2 -434L520.5 -354L649.6 -315.2L595.2 -116.4L582.4 -24.2L557.9 38.8L358.4 252.2L138.7 201.2L-28.8 274L-49.1 303.1L-77.9 303.1L-348.8 611L-722.1 1168.6',
    arrows: 'M510.9 94.9L522.6 105.8M516.6 104.9L522.6 105.8L521.3 99.8M505.1 89.4L493.4 78.5M494.7 84.4L493.4 78.5L499.4 79.3M461.1 148.2L472.7 159.1M466.7 158.3L472.7 159.1L471.5 153.2M455.2 142.7L443.5 131.8M444.8 137.8L443.5 131.8L449.6 132.7M411.2 201.5L422.9 212.5M416.8 211.6L422.9 212.5L421.6 206.5M405.3 196.1L393.7 185.2M394.9 191.1L393.7 185.2L399.7 186'
  },
  boundaries: '',
  volcanoes: {
    vestmannaeyjar: [249, 359.8],
    tindfjallajokull: [307.6, 270.8],
    hekla: [313, 222.3],
    katla: [375.1, 307.2],
    torfajokull: [371, 244.4],
    grimsvotn: [563.6, 117.3],
    eyjafjallajokull: [316.5, 307.2]
  },
  km100: 218
};
