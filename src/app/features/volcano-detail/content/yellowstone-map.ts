// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Küsten: Natural Earth (gemeinfrei); Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const YELLOWSTONE_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  land: 'M650 -10L650 490L-10 490L-10 -10Z',
  graticule: 'M91.4 0V480M205.7 0V480M320 0V480M434.3 0V480M548.6 0V480M0 71H640M0 149.9H640M0 228.8H640M0 307.7H640M0 386.6H640M0 465.6H640',
  boundaries: '',
  hotspot: {
    at: [514.3, 189.4],
    track: 'M91.4 386.6L160 386.6L234.3 355.1L302.9 323.5L365.7 299.8L411.4 244.6L514.3 189.4'
  },
  volcanoes: {
    'craters-of-the-moon': [349, 278.5],
    'hell-s-half-acre': [408.6, 268.9],
    yellowstone: [510.3, 194.9]
  },
  km100: 71
};
