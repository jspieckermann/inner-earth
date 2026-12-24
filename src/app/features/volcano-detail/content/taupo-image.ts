// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...TAUPO_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const TAUPO_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/taupo/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Phillip Capper from Wellington, New Zealand, CC BY 2.0, zugeschnitten', en: 'Phillip Capper from Wellington, New Zealand, CC BY 2.0, cropped' },
};

export const TAUPO_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Lake Taupo and Waikato River aerial view', en: 'Header image: Lake Taupo and Waikato River aerial view' },
  publisher: { de: 'Phillip Capper from Wellington, New Zealand', en: 'Phillip Capper from Wellington, New Zealand' },
  url: 'https://commons.wikimedia.org/wiki/File:Lake_Taupo_and_Waikato_River_aerial_view.jpg',
  license: { de: 'CC BY 2.0 – Ausschnitt und Größe von Inside Earth angepasst', en: 'CC BY 2.0 – cropped and resized by Inside Earth' },
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  role: 'image',
};
