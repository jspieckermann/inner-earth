// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...EREBUS_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const EREBUS_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/erebus/header',
  width: 1600,
  height: 1067,
  credit: { de: 'NASA/Jim Yungel, gemeinfrei', en: 'NASA/Jim Yungel, public domain' },
};

export const EREBUS_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Antarctic Volcano Mount Erebus', en: 'Header image: Antarctic Volcano Mount Erebus' },
  publisher: { de: 'NASA/Jim Yungel', en: 'NASA/Jim Yungel' },
  url: 'https://commons.wikimedia.org/wiki/File:Antarctic_Volcano_Mount_Erebus.jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
