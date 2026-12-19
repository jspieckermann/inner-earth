// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...POPOCATEPETL_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const POPOCATEPETL_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/popocatepetl/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Irosasr, CC BY-SA 4.0, zugeschnitten', en: 'Irosasr, CC BY-SA 4.0, cropped' },
};

export const POPOCATEPETL_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Volcan Popocatepetl con fumarola', en: 'Header image: Volcan Popocatepetl con fumarola' },
  publisher: { de: 'Irosasr', en: 'Irosasr' },
  url: 'https://commons.wikimedia.org/wiki/File:Volcan_Popocatepetl_con_fumarola.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
