// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...ETNA_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const ETNA_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/etna/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Dariolp83, CC BY-SA 4.0, zugeschnitten', en: 'Dariolp83, CC BY-SA 4.0, cropped' },
};

export const ETNA_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Catania vista dall\'alto e il vulcano Etna a sovrastarla', en: 'Header image: Catania vista dall\'alto e il vulcano Etna a sovrastarla' },
  publisher: { de: 'Dariolp83', en: 'Dariolp83' },
  url: 'https://commons.wikimedia.org/wiki/File:Catania_vista_dall%27alto_e_il_vulcano_Etna_a_sovrastarla.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
