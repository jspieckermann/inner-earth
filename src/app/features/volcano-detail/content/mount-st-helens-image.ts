// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...MOUNT_ST_HELENS_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const MOUNT_ST_HELENS_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/mount-st-helens/header',
  width: 1600,
  height: 1067,
  credit: { de: 'John Pallister, USGS, gemeinfrei', en: 'John Pallister, USGS, public domain' },
};

export const MOUNT_ST_HELENS_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: MSH06 aerial crater dome glaciers from north 10-22-06', en: 'Header image: MSH06 aerial crater dome glaciers from north 10-22-06' },
  publisher: { de: 'John Pallister, USGS', en: 'John Pallister, USGS' },
  url: 'https://commons.wikimedia.org/wiki/File:MSH06_aerial_crater_dome_glaciers_from_north_10-22-06.jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
