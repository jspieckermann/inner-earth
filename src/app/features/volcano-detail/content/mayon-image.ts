// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...MAYON_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const MAYON_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/mayon/header',
  width: 1600,
  height: 1067,
  credit: { de: 'MarvinBikolano, CC BY-SA 4.0, zugeschnitten', en: 'MarvinBikolano, CC BY-SA 4.0, cropped' },
};

export const MAYON_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Mayon Volcano 2025', en: 'Header image: Mayon Volcano 2025' },
  publisher: { de: 'MarvinBikolano', en: 'MarvinBikolano' },
  url: 'https://commons.wikimedia.org/wiki/File:Mayon_Volcano_2025.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
