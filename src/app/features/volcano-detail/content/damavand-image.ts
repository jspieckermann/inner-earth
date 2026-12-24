// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...DAMAVAND_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const DAMAVAND_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/damavand/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Bjørn Christian Tørrissen, CC BY-SA 4.0, zugeschnitten', en: 'Bjørn Christian Tørrissen, CC BY-SA 4.0, cropped' },
};

export const DAMAVAND_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Damavand-Iran-2018', en: 'Header image: Damavand-Iran-2018' },
  publisher: { de: 'Bjørn Christian Tørrissen', en: 'Bjørn Christian Tørrissen' },
  url: 'https://commons.wikimedia.org/wiki/File:Damavand-Iran-2018.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
