// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...PELEE_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const PELEE_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/pelee/header',
  width: 1600,
  height: 1066,
  credit: { de: 'Eugénie Peigné, CC BY-SA 3.0, zugeschnitten', en: 'Eugénie Peigné, CC BY-SA 3.0, cropped' },
};

export const PELEE_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Montagne Pelée', en: 'Header image: Montagne Pelée' },
  publisher: { de: 'Eugénie Peigné', en: 'Eugénie Peigné' },
  url: 'https://commons.wikimedia.org/wiki/File:Montagne_Pel%C3%A9e.JPG',
  license: { de: 'CC BY-SA 3.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 3.0', en: 'CC BY-SA 3.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 3.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  role: 'image',
};
