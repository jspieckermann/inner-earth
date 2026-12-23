// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...CHIMBORAZO_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const CHIMBORAZO_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/chimborazo/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Eduardo Navas, CC BY-SA 2.0, zugeschnitten', en: 'Eduardo Navas, CC BY-SA 2.0, cropped' },
};

export const CHIMBORAZO_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Vista del Volcán Chimborazo desde Riobamba', en: 'Header image: Vista del Volcán Chimborazo desde Riobamba' },
  publisher: { de: 'Eduardo Navas', en: 'Eduardo Navas' },
  url: 'https://commons.wikimedia.org/wiki/File:Vista_del_Volc%C3%A1n_Chimborazo_desde_Riobamba.jpg',
  license: { de: 'CC BY-SA 2.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 2.0', en: 'CC BY-SA 2.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 2.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
  role: 'image',
};
