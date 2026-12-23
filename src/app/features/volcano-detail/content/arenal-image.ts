// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...ARENAL_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const ARENAL_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/arenal/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Rhododendrites, CC BY-SA 4.0, zugeschnitten', en: 'Rhododendrites, CC BY-SA 4.0, cropped' },
};

export const ARENAL_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Arenal volcano (70785p) (cropped)', en: 'Header image: Arenal volcano (70785p) (cropped)' },
  publisher: { de: 'Rhododendrites', en: 'Rhododendrites' },
  url: 'https://commons.wikimedia.org/wiki/File:Arenal_volcano_(70785p)_(cropped).jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
