// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...CAMEROON_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const CAMEROON_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/cameroon/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Baker landry, CC BY 4.0, zugeschnitten', en: 'Baker landry, CC BY 4.0, cropped' },
};

export const CAMEROON_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Le Mont Cameroun majestueux vu depuis Buea', en: 'Header image: Le Mont Cameroun majestueux vu depuis Buea' },
  publisher: { de: 'Baker landry', en: 'Baker landry' },
  url: 'https://commons.wikimedia.org/wiki/File:Le_Mont_Cameroun_majestueux_vu_depuis_Buea.jpg',
  license: { de: 'CC BY 4.0 – Ausschnitt und Größe von Inside Earth angepasst', en: 'CC BY 4.0 – cropped and resized by Inside Earth' },
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  role: 'image',
};
