// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const FOURNAISE_PITON_DE_LA_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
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
