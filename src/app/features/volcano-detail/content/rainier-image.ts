// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...RAINIER_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const RAINIER_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/rainier/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Lyn Topinka, USGS/CVO, gemeinfrei', en: 'Lyn Topinka, USGS/CVO, public domain' },
};

export const RAINIER_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Mount Rainier over Tacoma', en: 'Header image: Mount Rainier over Tacoma' },
  publisher: { de: 'Lyn Topinka, USGS/CVO', en: 'Lyn Topinka, USGS/CVO' },
  url: 'https://commons.wikimedia.org/wiki/File:Mount_Rainier_over_Tacoma.jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
