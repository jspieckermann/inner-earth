// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...KILIMANJARO_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const KILIMANJARO_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/kilimanjaro/header',
  width: 1600,
  height: 1067,
  credit: { de: 'RVBS, CC BY-SA 4.0, zugeschnitten', en: 'RVBS, CC BY-SA 4.0, cropped' },
};

export const KILIMANJARO_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Mountain at the border of Kenya and Tanzania- Mount Kilimanjaro 09', en: 'Header image: Mountain at the border of Kenya and Tanzania- Mount Kilimanjaro 09' },
  publisher: { de: 'RVBS', en: 'RVBS' },
  url: 'https://commons.wikimedia.org/wiki/File:Mountain_at_the_border_of_Kenya_and_Tanzania-_Mount_Kilimanjaro_09.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
