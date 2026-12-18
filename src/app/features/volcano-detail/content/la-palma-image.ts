// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...LA_PALMA_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const LA_PALMA_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/la-palma/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Rolfcosar, CC BY-SA 4.0, zugeschnitten', en: 'Rolfcosar, CC BY-SA 4.0, cropped' },
};

export const LA_PALMA_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Vulkan Tajogaite - La Palma', en: 'Header image: Vulkan Tajogaite - La Palma' },
  publisher: { de: 'Rolfcosar', en: 'Rolfcosar' },
  url: 'https://commons.wikimedia.org/wiki/File:Vulkan_Tajogaite_-_La_Palma.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
