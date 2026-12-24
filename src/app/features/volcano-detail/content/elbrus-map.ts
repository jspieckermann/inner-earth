// Erzeugt von scripts/prepare-detail-maps.mjs – nicht von Hand ändern.
// Küsten: Natural Earth (gemeinfrei); Plattengrenzen: PB2002, Bird (2003), Daten Hugo Ahlenius, Nordpil (ODC-BY 1.0);
// Vulkanpositionen: Global Volcanism Program. Koordinaten in Bildpunkten des viewBox.
import type { PlateMapGeo } from './volcano-detail-content';

export const ELBRUS_MAP_GEO: PlateMapGeo = {
  viewBox: '0 0 640 480',
  land: 'M650 -10L650 490L-10 490L-10 385L5 383L26 375L70 365L99 379L106 380L113 379L123 383L133 381L165 365L175 357L185 355L194 350L219 334L241 304L245 293L245 278L238 260L225 208L220 200L198 190L193 180L176 167L152 161L127 142L103 125L77 99L62 81L17 42L11 39L-10 34L-10 -10ZM650 -10L638 -10L637 -8L628 -2L622 4L619 14L618 20L619 25L621 29L634 32L642 37L650 46Z',
  graticule: 'M112.9 0V480M263.5 0V480M414.1 0V480M564.7 0V480M0 71.3H640M0 173.1H640M0 274.9H640M0 376.7H640M0 478.5H640',
  boundaries: 'M188.2 572.1L104.7 509L58 487.6L-175.4 391.9L-276.3 364.4L-317 360.4L-555.7 415.3L-582 417.4L-639.2 400.1L-791.3 415.3L-823 413.3L-846.3 398L-984.8 462.2',
  volcanoes: {
    kazbek: [453.1, 203.9],
    'samsari-volcanic-center': [391.5, 321.5],
    aragats: [429.2, 424.5],
    elbrus: [296.8, 137.3]
  },
  km100: 91.5
};
