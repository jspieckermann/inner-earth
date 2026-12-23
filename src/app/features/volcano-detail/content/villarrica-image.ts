// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...VILLARRICA_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const VILLARRICA_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/villarrica/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Lhormazabal, CC BY-SA 3.0, zugeschnitten', en: 'Lhormazabal, CC BY-SA 3.0, cropped' },
};

export const VILLARRICA_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Volcan Villarrica 2', en: 'Header image: Volcan Villarrica 2' },
  publisher: { de: 'Lhormazabal', en: 'Lhormazabal' },
  url: 'https://commons.wikimedia.org/wiki/File:Volcan_Villarrica_2.jpg',
  license: { de: 'CC BY-SA 3.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 3.0', en: 'CC BY-SA 3.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 3.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  role: 'image',
};
