// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...NOVARUPTA_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const NOVARUPTA_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/novarupta/header',
  width: 1600,
  height: 1067,
  credit: { de: 'M. Fitz, NPS (Katmai National Park and Preserve), gemeinfrei', en: 'M. Fitz, NPS (Katmai National Park and Preserve), public domain' },
};

export const NOVARUPTA_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Novarupta (13543091424)', en: 'Header image: Novarupta (13543091424)' },
  publisher: { de: 'M. Fitz, NPS (Katmai National Park and Preserve)', en: 'M. Fitz, NPS (Katmai National Park and Preserve)' },
  url: 'https://commons.wikimedia.org/wiki/File:Novarupta_(13543091424).jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
