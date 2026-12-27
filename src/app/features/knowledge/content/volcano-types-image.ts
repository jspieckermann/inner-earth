import type { DetailImage, DetailSource } from '../../../shared/editorial-content';

/** Kopfbild von Wikimedia Commons, aufbereitet mit `scripts/prepare-detail-image.mjs --out`. */
export const VOLCANO_TYPES_IMAGE: DetailImage = {
  basePath: 'images/knowledge/volcano-types/header',
  width: 1600,
  height: 1066,
  alt: {
    de: 'Luftbild mehrerer Vulkane auf Java: vorn ein gefurchter Kegel, links daneben ein dampfender Krater, beide in einer weiten, flachen Caldera, am Horizont ein hoher, spitzer Schichtvulkan',
    en: 'Aerial view of several volcanoes on Java: a furrowed cone in front, a steaming crater to its left, both in a wide, flat caldera, and a tall, pointed stratovolcano on the horizon',
  },
  credit: { de: 'Muhammad Syarif Sitompul, CC BY-SA 4.0, zugeschnitten', en: 'Muhammad Syarif Sitompul, CC BY-SA 4.0, cropped' },
};

export const VOLCANO_TYPES_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Luftbild des Nationalparks Bromo Tengger Semeru, Java', en: 'Header image: Aerial View of Bromo Tengger Semeru National Park, Java' },
  publisher: { de: 'Muhammad Syarif Sitompul', en: 'Muhammad Syarif Sitompul' },
  url: 'https://commons.wikimedia.org/wiki/File:Aerial_View_of_Bromo_Tengger_Semeru_National_Park.jpg',
  license: {
    de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0',
    en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0',
  },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
