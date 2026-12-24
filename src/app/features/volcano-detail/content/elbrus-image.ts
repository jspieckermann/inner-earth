// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...ELBRUS_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const ELBRUS_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/elbrus/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Ted.ns, CC BY-SA 4.0, zugeschnitten', en: 'Ted.ns, CC BY-SA 4.0, cropped' },
};

export const ELBRUS_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Вид на Эльбрус по пути в Джилы-Су', en: 'Header image: Вид на Эльбрус по пути в Джилы-Су' },
  publisher: { de: 'Ted.ns', en: 'Ted.ns' },
  url: 'https://commons.wikimedia.org/wiki/File:%D0%92%D0%B8%D0%B4_%D0%BD%D0%B0_%D0%AD%D0%BB%D1%8C%D0%B1%D1%80%D1%83%D1%81_%D0%BF%D0%BE_%D0%BF%D1%83%D1%82%D0%B8_%D0%B2_%D0%94%D0%B6%D0%B8%D0%BB%D1%8B-%D0%A1%D1%83.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
