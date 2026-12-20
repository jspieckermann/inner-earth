// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...PINATUBO_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const PINATUBO_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/pinatubo/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Dave Harlow, USGS, gemeinfrei', en: 'Dave Harlow, USGS, public domain' },
};

export const PINATUBO_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Pinatubo91eruption plume', en: 'Header image: Pinatubo91eruption plume' },
  publisher: { de: 'Dave Harlow, USGS', en: 'Dave Harlow, USGS' },
  url: 'https://commons.wikimedia.org/wiki/File:Pinatubo91eruption_plume.jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
