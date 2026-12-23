// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Küsten: Natural Earth (gemeinfrei); Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const FOURNAISE_PITON_DE_LA_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  land: 'M514 194L492 200L468 198L460 189L458 185L467 182L465 169L470 149L475 140L487 133L492 119L502 108L515 106L529 126L537 146L536 167L527 175L524 185ZM202 349L179 355L162 353L128 337L120 328L106 299L109 288L120 270L143 265L168 266L179 272L192 292L209 313L205 338Z',
  graticule: 'M235.8 0V480M572.6 0V480M0 108H640M0 288.1H640M0 468.1H640',
  boundaries: '',
  hotspot: {
    at: [156.6, 309.7],
    track: 'M496.8 153L156.6 309.7'
  },
  volcanoes: {
    'fournaise-piton-de-la': [186.6, 332]
  },
  km100: 161.9
};
