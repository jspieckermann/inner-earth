// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...KILAUEA_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const KILAUEA_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/kilauea/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Janice Wei, NPS (Hawaiʻi Volcanoes National Park), gemeinfrei', en: 'Janice Wei, NPS (Hawaiʻi Volcanoes National Park), public domain' },
};

export const KILAUEA_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: HAVO 20211219 Halemaumau lava lake from Keanakakoi J Wei (51759578453)', en: 'Header image: HAVO 20211219 Halemaumau lava lake from Keanakakoi J Wei (51759578453)' },
  publisher: { de: 'Janice Wei, NPS (Hawaiʻi Volcanoes National Park)', en: 'Janice Wei, NPS (Hawaiʻi Volcanoes National Park)' },
  url: 'https://commons.wikimedia.org/wiki/File:HAVO_20211219_Halemaumau_lava_lake_from_Keanakakoi_J_Wei_(51759578453).jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
