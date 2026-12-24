// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Küsten: Natural Earth (gemeinfrei); Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const DAMAVAND_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  land: 'M-10 490L-10 -10L650 -10L650 490ZM34 -10L36 7L41 34L52 58L60 66L77 75L86 77L109 79L145 87L149 90L164 115L180 131L216 153L233 160L290 175L328 174L433 146L468 140L482 140L474 145L460 148L468 152L481 153L486 152L491 148L491 137L481 94L476 58L473 30L476 -10Z',
  graticule: 'M133.3 0V480M311.1 0V480M488.9 0V480M0 22H640M0 131.8H640M0 241.7H640M0 351.6H640M0 461.5H640',
  boundaries: '',
  volcanoes: {
    damavand: [320.8, 247.1]
  },
  km100: 98.8
};
