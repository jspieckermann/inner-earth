// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...OJOS_DEL_SALADO_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const OJOS_DEL_SALADO_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/ojos-del-salado/header',
  width: 1600,
  height: 1066,
  credit: { de: 'sergejf, CC BY-SA 2.0, zugeschnitten', en: 'sergejf, CC BY-SA 2.0, cropped' },
};

export const OJOS_DEL_SALADO_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Ojos del Salado looming big on the horizon', en: 'Header image: Ojos del Salado looming big on the horizon' },
  publisher: { de: 'sergejf', en: 'sergejf' },
  url: 'https://commons.wikimedia.org/wiki/File:Ojos_del_Salado_looming_big_on_the_horizon.jpg',
  license: { de: 'CC BY-SA 2.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 2.0', en: 'CC BY-SA 2.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 2.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
  role: 'image',
};
