// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...ERTA_ALE_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const ERTA_ALE_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/erta-ale/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Petr Meissner, CC BY 2.0, zugeschnitten', en: 'Petr Meissner, CC BY 2.0, cropped' },
};

export const ERTA_ALE_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Erta Ale (6900576021)', en: 'Header image: Erta Ale (6900576021)' },
  publisher: { de: 'Petr Meissner', en: 'Petr Meissner' },
  url: 'https://commons.wikimedia.org/wiki/File:Erta_Ale_(6900576021).jpg',
  license: { de: 'CC BY 2.0 – Ausschnitt und Größe von Inside Earth angepasst', en: 'CC BY 2.0 – cropped and resized by Inside Earth' },
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  role: 'image',
};
