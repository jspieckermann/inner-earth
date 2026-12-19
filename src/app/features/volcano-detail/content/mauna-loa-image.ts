// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...MAUNA_LOA_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const MAUNA_LOA_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/mauna-loa/header',
  width: 1600,
  height: 1066,
  credit: { de: 'Joe Parks, CC BY 2.0, zugeschnitten', en: 'Joe Parks, CC BY 2.0, cropped' },
};

export const MAUNA_LOA_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Mauna Loa from Mauna Kea - Flickr - Joe Parks', en: 'Header image: Mauna Loa from Mauna Kea - Flickr - Joe Parks' },
  publisher: { de: 'Joe Parks', en: 'Joe Parks' },
  url: 'https://commons.wikimedia.org/wiki/File:Mauna_Loa_from_Mauna_Kea_-_Flickr_-_Joe_Parks.jpg',
  license: { de: 'CC BY 2.0 – Ausschnitt und Größe von Inside Earth angepasst', en: 'CC BY 2.0 – cropped and resized by Inside Earth' },
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  role: 'image',
};
