// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...YELLOWSTONE_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const YELLOWSTONE_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/yellowstone/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Jim Peaco, NPS (Yellowstone National Park), gemeinfrei', en: 'Jim Peaco, NPS (Yellowstone National Park), public domain' },
};

export const YELLOWSTONE_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Aerial view of Excelsior Geyser and Grand Prismatic Spring (23320428202)', en: 'Header image: Aerial view of Excelsior Geyser and Grand Prismatic Spring (23320428202)' },
  publisher: { de: 'Jim Peaco, NPS (Yellowstone National Park)', en: 'Jim Peaco, NPS (Yellowstone National Park)' },
  url: 'https://commons.wikimedia.org/wiki/File:Aerial_view_of_Excelsior_Geyser_and_Grand_Prismatic_Spring_(23320428202).jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
