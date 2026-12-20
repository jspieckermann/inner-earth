// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...TAAL_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const TAAL_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/taal/header',
  width: 1600,
  height: 1067,
  credit: { de: 'Patrickroque01, CC BY-SA 4.0, zugeschnitten', en: 'Patrickroque01, CC BY-SA 4.0, cropped' },
};

export const TAAL_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Taal Lake, volcano island view Maharlika West (Tagaytay, Cavite; 05-07-2023)', en: 'Header image: Taal Lake, volcano island view Maharlika West (Tagaytay, Cavite; 05-07-2023)' },
  publisher: { de: 'Patrickroque01', en: 'Patrickroque01' },
  url: 'https://commons.wikimedia.org/wiki/File:Taal_Lake,_volcano_island_view_Maharlika_West_(Tagaytay,_Cavite;_05-07-2023).jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
