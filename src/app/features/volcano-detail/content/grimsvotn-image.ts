// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...GRIMSVOTN_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const GRIMSVOTN_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/grimsvotn/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Boaworm, CC BY-SA 3.0, zugeschnitten', en: 'Boaworm, CC BY-SA 3.0, cropped' },
};

export const GRIMSVOTN_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Grimsvötn August 2011', en: 'Header image: Grimsvötn August 2011' },
  publisher: { de: 'Boaworm', en: 'Boaworm' },
  url: 'https://commons.wikimedia.org/wiki/File:Grimsv%C3%B6tn_August_2011.jpg',
  license: { de: 'CC BY-SA 3.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 3.0', en: 'CC BY-SA 3.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 3.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  role: 'image',
};
