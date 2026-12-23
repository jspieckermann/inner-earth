// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...FOURNAISE_PITON_DE_LA_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const FOURNAISE_PITON_DE_LA_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/fournaise-piton-de-la/header',
  width: 1600,
  height: 1066,
  credit: { de: 'Arnaud Maunier, CC BY-SA 4.0, zugeschnitten', en: 'Arnaud Maunier, CC BY-SA 4.0, cropped' },
};

export const FOURNAISE_PITON_DE_LA_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Le volcan, le Piton de la Fournaise', en: 'Header image: Le volcan, le Piton de la Fournaise' },
  publisher: { de: 'Arnaud Maunier', en: 'Arnaud Maunier' },
  url: 'https://commons.wikimedia.org/wiki/File:Le_volcan,_le_Piton_de_la_Fournaise.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
