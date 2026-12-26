import type { DetailImage, DetailSource } from '../../../shared/editorial-content';

/** Kopfbild von Wikimedia Commons, aufbereitet mit `scripts/prepare-detail-image.mjs --out`. */
export const INSIDE_THE_EARTH_IMAGE: DetailImage = {
  basePath: 'images/knowledge/inside-the-earth/header',
  width: 1600,
  height: 1067,
  alt: {
    de: 'Rot glühende Lava schießt in hohem Bogen aus dem Boden und fällt auf dunkles, erstarrtes Gestein',
    en: 'Glowing red lava shoots out of the ground in a high arc and falls onto dark, solidified rock',
  },
  credit: { de: 'J. D. Griggs, USGS (Hawaiian Volcano Observatory), gemeinfrei', en: 'J. D. Griggs, USGS (Hawaiian Volcano Observatory), public domain' },
};

export const INSIDE_THE_EARTH_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Lavafontäne am Kīlauea, Hawaii', en: 'Header image: Lava fountain at Kīlauea, Hawaii' },
  publisher: { de: 'J. D. Griggs, USGS (Hawaiian Volcano Observatory)', en: 'J. D. Griggs, USGS (Hawaiian Volcano Observatory)' },
  url: 'https://commons.wikimedia.org/wiki/File:Pahoeoe_fountain_original.jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
