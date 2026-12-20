// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...TAMBORA_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const TAMBORA_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/tambora/header',
  width: 1600,
  height: 1067,
  credit: { de: 'NASA Johnson Space Center, Earth Science and Remote Sensing Unit (ISS020-E-6563, Expedition 20 crew), gemeinfrei', en: 'NASA Johnson Space Center, Earth Science and Remote Sensing Unit (ISS020-E-6563, Expedition 20 crew), public domain' },
};

export const TAMBORA_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Mount Tambora Volcano, Sumbawa Island, Indonesia', en: 'Header image: Mount Tambora Volcano, Sumbawa Island, Indonesia' },
  publisher: { de: 'NASA Johnson Space Center, Earth Science and Remote Sensing Unit (ISS020-E-6563, Expedition 20 crew)', en: 'NASA Johnson Space Center, Earth Science and Remote Sensing Unit (ISS020-E-6563, Expedition 20 crew)' },
  url: 'https://commons.wikimedia.org/wiki/File:Mount_Tambora_Volcano,_Sumbawa_Island,_Indonesia.jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
