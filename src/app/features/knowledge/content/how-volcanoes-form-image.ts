import type { DetailImage, DetailSource } from '../../../shared/editorial-content';

/** Kopfbild von Wikimedia Commons, aufbereitet mit `scripts/prepare-detail-image.mjs --out`. */
export const HOW_VOLCANOES_FORM_IMAGE: DetailImage = {
  basePath: 'images/knowledge/how-volcanoes-form/header',
  width: 1600,
  height: 1067,
  alt: {
    de: 'Eine lange, tiefe Spalte mit steilen Felswänden zieht sich durch eine grüne Ebene in Island, dahinter Berge mit Schneeresten',
    en: 'A long, deep fissure with steep rock walls runs through a green plain in Iceland, with mountains and patches of snow behind it',
  },
  credit: { de: 'Olga Ernst, CC BY-SA 4.0, zugeschnitten', en: 'Olga Ernst, CC BY-SA 4.0, cropped' },
};

export const HOW_VOLCANOES_FORM_IMAGE_SOURCE: DetailSource = {
  title: { de: 'Kopfbild: Spalte Almannagjá im Nationalpark Þingvellir, Island', en: 'Header image: Almannagjá rift at Þingvellir National Park, Iceland' },
  publisher: { de: 'Olga Ernst', en: 'Olga Ernst' },
  url: 'https://commons.wikimedia.org/wiki/File:Almannagj%C3%A1_rift_at_%C3%9Eingvellir_National_Park.jpg',
  license: {
    de: 'CC BY-SA 4.0 – Ausschnitt und Größe von Inside Earth angepasst; Bearbeitung ebenfalls unter CC BY-SA 4.0',
    en: 'CC BY-SA 4.0 – cropped and resized by Inside Earth; adaptation also under CC BY-SA 4.0',
  },
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  role: 'image',
};
