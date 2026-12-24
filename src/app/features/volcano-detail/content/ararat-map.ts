// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Küsten: Natural Earth (gemeinfrei); Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const ARARAT_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  land: 'M650 -10L650 490L-10 490L-10 72L-6 74L6 72L42 55L54 46L66 44L76 38L105 20L128 -10Z',
  graticule: 'M155.7 0V480M328.6 0V480M501.6 0V480M0 67.2H640M0 179.1H640M0 291H640M0 402.9H640',
  boundaries: 'M-327.8 624.5L-322.6 545.1L-294.9 470.1L-186.8 404L-3.5 316.7L36.3 306.7L69.2 282M69.2 282L71.8 307.8L89.9 333.5L224.9 404L330.4 503.7L359.8 563L415.1 784.6M69.2 282L-26.8 212.7L-80.4 189.1L-348.5 83.9L-464.4 53.7L-511.1 49.2L-785.3 109.7L-815.6 111.9L-881.3 92.9L-1056 109.7L-1092.3 107.4L-1119.1 90.7L-1278.3 161.2',
  volcanoes: {
    'nemrut-dagi': [175.5, 329.7],
    'tenduruk-dagi': [317.8, 251.2],
    aragats: [345.9, 119.8],
    ararat: [354.6, 212.7]
  },
  km100: 100.6
};
