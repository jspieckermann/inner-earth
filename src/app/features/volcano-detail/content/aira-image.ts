// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...AIRA_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const AIRA_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/aira/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Asturio Cantabrio, CC BY-SA 4.0, zugeschnitten', en: 'Asturio Cantabrio, CC BY-SA 4.0, cropped' },
};

export const AIRA_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Kanmachi district and Sakurajima ac', en: 'Header image: Kanmachi district and Sakurajima ac' },
  publisher: { de: 'Asturio Cantabrio', en: 'Asturio Cantabrio' },
  url: 'https://commons.wikimedia.org/wiki/File:Kanmachi_district_and_Sakurajima_ac.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
