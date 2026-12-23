// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...RUIZ_NEVADO_DEL_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const RUIZ_NEVADO_DEL_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/ruiz-nevado-del/header',
  width: 1600,
  height: 1067,
  credit: { de: 'The NASA Expedition 23 crew, gemeinfrei', en: 'The NASA Expedition 23 crew, public domain' },
};

export const RUIZ_NEVADO_DEL_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Nevado del Ruiz Volcano, Colombia', en: 'Header image: Nevado del Ruiz Volcano, Colombia' },
  publisher: { de: 'The NASA Expedition 23 crew', en: 'The NASA Expedition 23 crew' },
  url: 'https://commons.wikimedia.org/wiki/File:Nevado_del_Ruiz_Volcano,_Colombia.jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
