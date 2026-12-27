import type { DetailImage, DetailSource } from '../../../shared/editorial-content';

/** Kopfbild von Wikimedia Commons, aufbereitet mit `scripts/prepare-detail-image.mjs --out`. */
export const HOW_VOLCANOES_ERUPT_IMAGE: DetailImage = {
  basePath: 'images/knowledge/how-volcanoes-erupt/header',
  width: 1600,
  height: 1067,
  alt: {
    de: 'Blick aus dem Weltall auf den Ausbruch des Sarytschew: Eine braune, quellende Aschewolke mit weißer Kappe steigt durch ein Loch in der Wolkendecke über einer Vulkaninsel auf',
    en: 'View from space of the eruption of Sarychev: a brown, billowing ash cloud with a white cap rises through a hole in the clouds above a volcanic island',
  },
  credit: { de: 'NASA, gemeinfrei', en: 'NASA, public domain' },
};

export const HOW_VOLCANOES_ERUPT_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Ausbruch des Sarytschew auf den Kurilen am 12. Juni 2009', en: 'Header image: Eruption of Sarychev Peak, Kuril Islands, on 12 June 2009' },
  publisher: { de: 'NASA, aufgenommen von der Internationalen Raumstation', en: 'NASA, taken from the International Space Station' },
  url: 'https://commons.wikimedia.org/wiki/File:Sarychev_Volcano.jpg',
  license: { de: 'gemeinfrei', en: 'public domain' },
  role: 'image',
};
