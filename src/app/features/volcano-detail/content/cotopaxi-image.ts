// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...COTOPAXI_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const COTOPAXI_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/cotopaxi/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Bernard Gagnon, CC BY-SA 3.0, zugeschnitten', en: 'Bernard Gagnon, CC BY-SA 3.0, cropped' },
};

export const COTOPAXI_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Cotopaxi 02', en: 'Header image: Cotopaxi 02' },
  publisher: { de: 'Bernard Gagnon', en: 'Bernard Gagnon' },
  url: 'https://commons.wikimedia.org/wiki/File:Cotopaxi_02.jpg',
  license: { de: 'CC BY-SA 3.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 3.0', en: 'CC BY-SA 3.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 3.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  role: 'image',
};
