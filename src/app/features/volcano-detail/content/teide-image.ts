// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...TEIDE_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const TEIDE_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/teide/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Mrgnr0, CC BY-SA 4.0, zugeschnitten', en: 'Mrgnr0, CC BY-SA 4.0, cropped' },
};

export const TEIDE_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: El Teide and Pico Viejo', en: 'Header image: El Teide and Pico Viejo' },
  publisher: { de: 'Mrgnr0', en: 'Mrgnr0' },
  url: 'https://commons.wikimedia.org/wiki/File:El_Teide_and_Pico_Viejo.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
