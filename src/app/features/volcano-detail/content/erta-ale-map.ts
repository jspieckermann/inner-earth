// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Küsten: Natural Earth (gemeinfrei); Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const ERTA_ALE_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  land: 'M233 -10L240 -2L262 6L288 8L310 14L326 25L360 54L436 78L496 157L532 210L650 290L650 490L-10 490L-10 -10Z',
  graticule: 'M200 0V480M600 0V480M0 0H640M0 205.9H640M0 411.9H640',
  spreading: {
    line: 'M60 -830L118 -704.3L198 -607.5L266 -467.5L234 -267.7L134 -158.6L156 -28.8L322 259.5L218 368.6L302 494.3L442 657L530 578.7L606 704.3',
    arrows: 'M271.9 317.9L283.4 329M277.4 328L283.4 329L282.2 323M266.1 312.4L254.5 301.4M255.7 307.3L254.5 301.4L260.5 302.3M222.9 369.3L234.5 380.3M228.5 379.4L234.5 380.3L233.3 374.3M217.1 363.7L205.6 352.7M206.8 358.7L205.6 352.7L211.6 353.6M259.1 422.9L272.4 414M270.2 419.7L272.4 414L266.3 413.9M252.5 427.4L239.2 436.3M245.3 436.4L239.2 436.3L241.4 430.6'
  },
  boundaries: '',
  volcanoes: {
    'alu-dalafilla': [310.6, 248.6],
    'hayli-gubbi': [343.2, 306.7],
    dallol: [260, 156.1],
    afdera: [370.6, 393.8],
    nabro: [540, 335.7],
    'erta-ale': [333.2, 288.1]
  },
  km100: 185.2
};
