// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...NYIRAGONGO_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const NYIRAGONGO_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/nyiragongo/header',
  width: 1600,
  height: 1067,
  credit: { de: 'MONUSCO / Neil Wetmore, CC BY-SA 2.0, zugeschnitten', en: 'MONUSCO / Neil Wetmore, CC BY-SA 2.0, cropped' },
};

export const NYIRAGONGO_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: An aerial view of the towering volcanic peak of Mt. Nyiragongo', en: 'Header image: An aerial view of the towering volcanic peak of Mt. Nyiragongo' },
  publisher: { de: 'MONUSCO / Neil Wetmore', en: 'MONUSCO / Neil Wetmore' },
  url: 'https://commons.wikimedia.org/wiki/File:An_aerial_view_of_the_towering_volcanic_peak_of_Mt._Nyiragongo.jpg',
  license: { de: 'CC BY-SA 2.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 2.0', en: 'CC BY-SA 2.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 2.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
  role: 'image',
};
