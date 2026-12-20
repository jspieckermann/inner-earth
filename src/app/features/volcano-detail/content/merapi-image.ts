// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...MERAPI_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const MERAPI_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/merapi/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Saska Rahmad Feriska, CC BY-SA 4.0, zugeschnitten', en: 'Saska Rahmad Feriska, CC BY-SA 4.0, cropped' },
};

export const MERAPI_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Melihat erupsi Gunung Merapi dari Puncak Bukit Turgo', en: 'Header image: Melihat erupsi Gunung Merapi dari Puncak Bukit Turgo' },
  publisher: { de: 'Saska Rahmad Feriska', en: 'Saska Rahmad Feriska' },
  url: 'https://commons.wikimedia.org/wiki/File:Melihat_erupsi_Gunung_Merapi_dari_Puncak_Bukit_Turgo.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
