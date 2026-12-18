// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...VESUVIUS_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const VESUVIUS_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/vesuvius/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Carsten Steger, CC BY-SA 4.0, zugeschnitten', en: 'Carsten Steger, CC BY-SA 4.0, cropped' },
};

export const VESUVIUS_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Aerial image of Pompeii and Mount Vesuvius (view from the southeast)', en: 'Header image: Aerial image of Pompeii and Mount Vesuvius (view from the southeast)' },
  publisher: { de: 'Carsten Steger', en: 'Carsten Steger' },
  url: 'https://commons.wikimedia.org/wiki/File:Aerial_image_of_Pompeii_and_Mount_Vesuvius_(view_from_the_southeast).jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
