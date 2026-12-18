// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...EYJAFJALLAJOKULL_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const EYJAFJALLAJOKULL_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/eyjafjallajokull/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Bjarki Sigursveinsson, CC BY-SA 3.0, zugeschnitten', en: 'Bjarki Sigursveinsson, CC BY-SA 3.0, cropped' },
};

export const EYJAFJALLAJOKULL_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Eyjafjallajökull 17-4-2010', en: 'Header image: Eyjafjallajökull 17-4-2010' },
  publisher: { de: 'Bjarki Sigursveinsson', en: 'Bjarki Sigursveinsson' },
  url: 'https://commons.wikimedia.org/wiki/File:Eyjafjallaj%C3%B6kull_17-4-2010.jpg',
  license: { de: 'CC BY-SA 3.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 3.0', en: 'CC BY-SA 3.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 3.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  role: 'image',
};
