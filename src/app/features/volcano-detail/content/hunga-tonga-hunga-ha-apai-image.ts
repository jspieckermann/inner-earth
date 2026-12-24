// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...HUNGA_TONGA_HUNGA_HA_APAI_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const HUNGA_TONGA_HUNGA_HA_APAI_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/hunga-tonga-hunga-ha-apai/header',
  width: 1600,
  height: 1066,
  credit: { de: 'NASA/USGS, gemeinfrei', en: 'NASA/USGS, public domain' },
};

export const HUNGA_TONGA_HUNGA_HA_APAI_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Hunga-Tonga-Hunga-Ha apai-volcano-24Dec2021 HLS lg', en: 'Header image: Hunga-Tonga-Hunga-Ha apai-volcano-24Dec2021 HLS lg' },
  publisher: { de: 'NASA/USGS', en: 'NASA/USGS' },
  url: 'https://commons.wikimedia.org/wiki/File:Hunga-Tonga-Hunga-Ha_apai-volcano-24Dec2021_HLS_lg.jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
