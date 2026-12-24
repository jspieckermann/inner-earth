// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...RUAPEHU_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const RUAPEHU_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/ruapehu/header',
  width: 1600,
  height: 1067,
  credit: { de: 'ESA/A. Gerst, CC BY-SA 2.0, zugeschnitten', en: 'ESA/A. Gerst, CC BY-SA 2.0, cropped' },
};

export const RUAPEHU_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Mt Ruapehu New Zealand - Mt. Ruapehu Neuseeland', en: 'Header image: Mt Ruapehu New Zealand - Mt. Ruapehu Neuseeland' },
  publisher: { de: 'ESA/A. Gerst', en: 'ESA/A. Gerst' },
  url: 'https://commons.wikimedia.org/wiki/File:Mt_Ruapehu_New_Zealand_-_Mt._Ruapehu_Neuseeland.jpg',
  license: { de: 'CC BY-SA 2.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 2.0', en: 'CC BY-SA 2.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 2.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
  role: 'image',
};
