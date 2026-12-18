// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...CAMPI_FLEGREI_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const CAMPI_FLEGREI_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/campi-flegrei/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Francesco Guerra Photo, CC BY-SA 4.0, zugeschnitten', en: 'Francesco Guerra Photo, CC BY-SA 4.0, cropped' },
};

export const CAMPI_FLEGREI_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: View of Monte Nuovo', en: 'Header image: View of Monte Nuovo' },
  publisher: { de: 'Francesco Guerra Photo', en: 'Francesco Guerra Photo' },
  url: 'https://commons.wikimedia.org/wiki/File:View_of_Monte_Nuovo.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
