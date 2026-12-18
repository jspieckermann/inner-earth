// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...STROMBOLI_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const STROMBOLI_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/stromboli/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Carsten Steger, CC BY-SA 4.0, zugeschnitten', en: 'Carsten Steger, CC BY-SA 4.0, cropped' },
};

export const STROMBOLI_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Aerial image of Stromboli (view from the northeast)', en: 'Header image: Aerial image of Stromboli (view from the northeast)' },
  publisher: { de: 'Carsten Steger', en: 'Carsten Steger' },
  url: 'https://commons.wikimedia.org/wiki/File:Aerial_image_of_Stromboli_(view_from_the_northeast).jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
