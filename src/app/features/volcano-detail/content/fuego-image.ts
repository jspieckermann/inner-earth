// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...FUEGO_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const FUEGO_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/fuego/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Librex, CC BY 2.0, zugeschnitten', en: 'Librex, CC BY 2.0, cropped' },
};

export const FUEGO_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Volcán de Fuego 2009-11-28', en: 'Header image: Volcán de Fuego 2009-11-28' },
  publisher: { de: 'Librex', en: 'Librex' },
  url: 'https://commons.wikimedia.org/wiki/File:Volc%C3%A1n_de_Fuego_2009-11-28.jpg',
  license: { de: 'CC BY 2.0 – Ausschnitt und Größe von Inside Earth angepasst', en: 'CC BY 2.0 – cropped and resized by Inside Earth' },
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  role: 'image',
};
