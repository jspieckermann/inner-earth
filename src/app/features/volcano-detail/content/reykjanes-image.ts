// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...REYKJANES_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const REYKJANES_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/reykjanes/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Roman_Zacharij, CC BY-SA 4.0, zugeschnitten', en: 'Roman_Zacharij, CC BY-SA 4.0, cropped' },
};

export const REYKJANES_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Volcanic Eruption in Iceland in August 2025', en: 'Header image: Volcanic Eruption in Iceland in August 2025' },
  publisher: { de: 'Roman_Zacharij', en: 'Roman_Zacharij' },
  url: 'https://commons.wikimedia.org/wiki/File:Volcanic_Eruption_in_Iceland_in_August_2025.jpeg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
