// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...KLYUCHEVSKOY_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const KLYUCHEVSKOY_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/klyuchevskoy/header',
  width: 1600,
  height: 1067,
  credit: { de: 'VeraKama, CC BY-SA 4.0, zugeschnitten', en: 'VeraKama, CC BY-SA 4.0, cropped' },
};

export const KLYUCHEVSKOY_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Перевал Вулканологов, вид на Ключевскую сопку', en: 'Header image: Перевал Вулканологов, вид на Ключевскую сопку' },
  publisher: { de: 'VeraKama', en: 'VeraKama' },
  url: 'https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B5%D1%80%D0%B5%D0%B2%D0%B0%D0%BB_%D0%92%D1%83%D0%BB%D0%BA%D0%B0%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3%D0%BE%D0%B2,_%D0%B2%D0%B8%D0%B4_%D0%BD%D0%B0_%D0%9A%D0%BB%D1%8E%D1%87%D0%B5%D0%B2%D1%81%D0%BA%D1%83%D1%8E_%D1%81%D0%BE%D0%BF%D0%BA%D1%83.jpg',
  license: { de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0', en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0' },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
