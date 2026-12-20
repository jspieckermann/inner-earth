// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...AGUNG_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const AGUNG_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/agung/header',
  width: 1600,
  height: 1067,
  credit: { de: 'madras91, CC BY 2.0, zugeschnitten', en: 'madras91, CC BY 2.0, cropped' },
};

export const AGUNG_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Indonesian postcard (gunung Agung) (23559356208)', en: 'Header image: Indonesian postcard (gunung Agung) (23559356208)' },
  publisher: { de: 'madras91', en: 'madras91' },
  url: 'https://commons.wikimedia.org/wiki/File:Indonesian_postcard_(gunung_Agung)_(23559356208).jpg',
  license: { de: 'CC BY 2.0 – Ausschnitt und Größe von Inside Earth angepasst', en: 'CC BY 2.0 – cropped and resized by Inside Earth' },
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  role: 'image',
};
