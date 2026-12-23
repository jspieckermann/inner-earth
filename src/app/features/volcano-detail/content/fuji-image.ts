// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...FUJI_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const FUJI_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/fuji/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Alpsdake, CC BY-SA 4.0, zugeschnitten', en: 'Alpsdake, CC BY-SA 4.0, cropped' },
};

export const FUJI_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Mount Fuji from Lake Kawaguchi (2015-10-26)', en: 'Header image: Mount Fuji from Lake Kawaguchi (2015-10-26)' },
  publisher: { de: 'Alpsdake', en: 'Alpsdake' },
  url: 'https://commons.wikimedia.org/wiki/File:Mount_Fuji_from_Lake_Kawaguchi_(2015-10-26).jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
