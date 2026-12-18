// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...LAACHER_SEE_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const LAACHER_SEE_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/laacher-see/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Df1paw, CC BY-SA 4.0, zugeschnitten', en: 'Df1paw, CC BY-SA 4.0, cropped' },
};

export const LAACHER_SEE_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Laacher See - Luftaufnahme', en: 'Header image: Laacher See - Luftaufnahme' },
  publisher: { de: 'Df1paw', en: 'Df1paw' },
  url: 'https://commons.wikimedia.org/wiki/File:Laacher_See_-_Luftaufnahme.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
