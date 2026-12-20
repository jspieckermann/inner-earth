// Erzeugt von scripts/prepare-detail-image.mjs – nicht von Hand ändern. Den Alternativtext schreibt die Redaktion
// in der Detailseite (image: { ...KRAKATAU_IMAGE, alt: { de: …, en: … } }).
import type { DetailImage, DetailSource } from './volcano-detail-content';

export const KRAKATAU_IMAGE: Omit<DetailImage, 'alt'> = {
  basePath: 'images/volcanoes/krakatau/header',
  width: 1600,
  height: 1067,
  credit: { de: '© European Union, 2026, contains modified Copernicus Sentinel data 2026, CC BY 4.0, zugeschnitten', en: '© European Union, 2026, contains modified Copernicus Sentinel data 2026, CC BY 4.0, cropped' },
};

export const KRAKATAU_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Ash plume rises from Anak Krakatau Volcano, Indonesia (P-070474-00-07)', en: 'Header image: Ash plume rises from Anak Krakatau Volcano, Indonesia (P-070474-00-07)' },
  publisher: { de: '© European Union, 2026, contains modified Copernicus Sentinel data 2026', en: '© European Union, 2026, contains modified Copernicus Sentinel data 2026' },
  url: 'https://commons.wikimedia.org/wiki/File:Ash_plume_rises_from_Anak_Krakatau_Volcano,_Indonesia_(P-070474-00-07).jpg',
  license: { de: 'CC BY 4.0 – Ausschnitt und Größe von Inside Earth angepasst', en: 'CC BY 4.0 – cropped and resized by Inside Earth' },
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  role: 'image',
};
