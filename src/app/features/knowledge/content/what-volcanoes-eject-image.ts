import type { DetailImage, DetailSource } from '../../../shared/editorial-content';

/** Kopfbild von Wikimedia Commons, aufbereitet mit `scripts/prepare-detail-image.mjs --out`. */
export const WHAT_VOLCANOES_EJECT_IMAGE: DetailImage = {
  basePath: 'images/knowledge/what-volcanoes-eject/header',
  width: 1600,
  height: 1067,
  alt: {
    de: 'Der Vulkan Augustine in Alaska ragt aus dem Meer: Aus seinem Gipfel steigt eine Aschewolke auf und breitet sich als dunkle Decke über den ganzen Himmel aus',
    en: 'Augustine volcano in Alaska rises from the sea: an ash cloud climbs from its summit and spreads across the whole sky as a dark blanket',
  },
  credit: {
    de: 'Cyrus Read, U.S. Geological Survey, gemeinfrei',
    en: 'Cyrus Read, U.S. Geological Survey, public domain',
  },
};

export const WHAT_VOLCANOES_EJECT_IMAGE_SOURCE: DetailSource = {
  title: {
    de: 'Kopfbild: Ausbruch des Augustine in Alaska, 2006',
    en: 'Header image: Eruption of Augustine, Alaska, 2006',
  },
  publisher: { de: 'Cyrus Read, U.S. Geological Survey', en: 'Cyrus Read, U.S. Geological Survey' },
  url: 'https://commons.wikimedia.org/wiki/File:Augustine_Eruption_2006.jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
