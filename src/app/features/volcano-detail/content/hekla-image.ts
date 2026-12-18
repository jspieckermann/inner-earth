// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...HEKLA_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const HEKLA_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/hekla/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Jakub Hałun, CC BY-SA 4.0, zugeschnitten', en: 'Jakub Hałun, CC BY-SA 4.0, cropped' },
};

export const HEKLA_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: View of Hekla from Road 32, Iceland, 20230501 1120 3861', en: 'Header image: View of Hekla from Road 32, Iceland, 20230501 1120 3861' },
  publisher: { de: 'Jakub Hałun', en: 'Jakub Hałun' },
  url: 'https://commons.wikimedia.org/wiki/File:View_of_Hekla_from_Road_32,_Iceland,_20230501_1120_3861.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
