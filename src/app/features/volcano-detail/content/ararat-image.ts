// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...ARARAT_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const ARARAT_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/ararat/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Diego Delso, CC BY-SA 4.0, zugeschnitten', en: 'Diego Delso, CC BY-SA 4.0, cropped' },
};

export const ARARAT_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Monasterio Khor Virap, Armenia, 2016-10-01, DD 05', en: 'Header image: Monasterio Khor Virap, Armenia, 2016-10-01, DD 05' },
  publisher: { de: 'Diego Delso', en: 'Diego Delso' },
  url: 'https://commons.wikimedia.org/wiki/File:Monasterio_Khor_Virap,_Armenia,_2016-10-01,_DD_05.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
