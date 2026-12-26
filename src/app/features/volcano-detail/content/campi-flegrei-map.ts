// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const CAMPI_FLEGREI_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  graticule: 'M0 0V480M200 0V480M400 0V480M600 0V480M0 117.7H640M0 248.4H640M0 379.1H640',
  boundaries: 'M251 409.2L318 471.9L350 457.6L364 470.6L334 559.5L338 596.1M596 356.9L758 474.6L800 521.6M-163 419.7L-117 380.4L-64 368.7L-34 375.2L-22 388.3L43 398.7L71 431.4L181 427.5L251 409.2M338 596.1L424 600.1L517 575.2L542 549.1L585 449.7L603 441.9L609 406.6L596 356.9',
  volcanoes: {
    'colli-albani': [72.5, 18.7],
    ischia: [189.7, 153],
    vesuvius: [242.6, 141.1],
    stromboli: [321.3, 406.7],
    'campi-flegrei': [213.9, 140.3]
  },
  km100: 117.6
};
