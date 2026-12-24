// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...SOUFRIERE_HILLS_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const SOUFRIERE_HILLS_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/soufriere-hills/header',
  width: 1600,
  height: 1067,
  credit: { de: 'MikeSchinkel on Flickr.com, MikeSchinkel.com, CC BY 2.0, zugeschnitten', en: 'MikeSchinkel on Flickr.com, MikeSchinkel.com, CC BY 2.0, cropped' },
};

export const SOUFRIERE_HILLS_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Soufriere Hills and Plymouth', en: 'Header image: Soufriere Hills and Plymouth' },
  publisher: { de: 'MikeSchinkel on Flickr.com, MikeSchinkel.com', en: 'MikeSchinkel on Flickr.com, MikeSchinkel.com' },
  url: 'https://commons.wikimedia.org/wiki/File:Soufriere_Hills_and_Plymouth.jpg',
  license: { de: 'CC BY 2.0 – Ausschnitt und Größe von Inside Earth angepasst', en: 'CC BY 2.0 – cropped and resized by Inside Earth' },
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  role: 'image',
};
