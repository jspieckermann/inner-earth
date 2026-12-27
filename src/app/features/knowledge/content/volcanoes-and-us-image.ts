import type { DetailImage, DetailSource } from '../../../shared/editorial-content';

/** Kopfbild von Wikimedia Commons, aufbereitet mit `scripts/prepare-detail-image.mjs --out`. */
export const VOLCANOES_AND_US_IMAGE: DetailImage = {
  basePath: 'images/knowledge/volcanoes-and-us/header',
  width: 1600,
  height: 1067,
  alt: {
    de: 'Weinreben wachsen auf Lanzarote in Mulden aus schwarzer Vulkanasche, jede geschützt von einer halbrunden Mauer aus Lavasteinen',
    en: 'Grapevines on Lanzarote grow in hollows of black volcanic ash, each sheltered by a semicircular wall of lava stones',
  },
  credit: { de: '-jkb-, CC BY-SA 3.0, zugeschnitten', en: '-jkb-, CC BY-SA 3.0, cropped' },
};

export const VOLCANOES_AND_US_IMAGE_SOURCE: DetailSource = {
  title: {
    de: 'Kopfbild: „Vineyards in La Geria“, Weinberge auf Lanzarote',
    en: 'Header image: “Vineyards in La Geria”, Lanzarote',
  },
  publisher: { de: '-jkb-', en: '-jkb-' },
  url: 'https://commons.wikimedia.org/wiki/File:Vineyards_in_La_Geria.jpg',
  license: {
    de: 'CC BY-SA 3.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 3.0',
    en: 'CC BY-SA 3.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 3.0',
  },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  role: 'image',
};
