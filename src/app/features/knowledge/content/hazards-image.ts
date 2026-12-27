import type { DetailImage, DetailSource } from '../../../shared/editorial-content';

/** Kopfbild von Wikimedia Commons, aufbereitet mit `scripts/prepare-detail-image.mjs --out`. */
export const HAZARDS_IMAGE: DetailImage = {
  basePath: 'images/knowledge/hazards/header',
  width: 1600,
  height: 1067,
  alt: {
    de: 'Eine Fachperson steht zwischen Felsblöcken neben einer dampfenden Gasquelle und nimmt mit einem Schlauch eine Gasprobe',
    en: 'A scientist stands among boulders next to a steaming gas vent and takes a gas sample with a tube',
  },
  credit: { de: 'Fred Murphy, U.S. Geological Survey, gemeinfrei', en: 'Fred Murphy, U.S. Geological Survey, public domain' },
};

export const HAZARDS_IMAGE_SOURCE: DetailSource = {
  title: {
    de: 'Kopfbild: Gasprobe an einer dampfenden Gasquelle',
    en: 'Header image: Collecting a gas sample at a fumarole',
  },
  publisher: { de: 'Fred Murphy, U.S. Geological Survey', en: 'Fred Murphy, U.S. Geological Survey' },
  url: 'https://commons.wikimedia.org/wiki/File:Collecting_Gas_Sample_at_a_Fumarole_(17932082790).jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
