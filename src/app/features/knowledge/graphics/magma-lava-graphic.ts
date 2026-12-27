import { Component } from '@angular/core';
import type { Localized } from '../../../core/volcanoes/volcano';
import { LabeledGraphic, LabeledGraphicContent } from './labeled-graphic';

const TITLE: Localized = {
  de: 'Schnitt durch einen Vulkan: Magma steigt aus dem Mantel in eine Magmakammer und weiter durch den Schlot auf. Sobald es an der Oberfläche austritt, heißt es Lava',
  en: 'Section through a volcano: magma rises from the mantle into a magma chamber and on through the conduit. As soon as it comes out at the surface, it is called lava',
};

const SCALE_NOTE: Localized = {
  de: 'Nicht maßstäblich: Der Mantel beginnt in Wirklichkeit viel tiefer.',
  en: 'Not to scale: in reality the mantle begins much deeper.',
};

const LABELS: LabeledGraphicContent['labels'] = [
  {
    x: 410,
    y: 112,
    text: { de: 'Lava', en: 'Lava' },
    strong: true,
    pointer: { from: [420, 119], to: [390, 145] },
  },
  { x: 297, y: 264, text: { de: 'Magma', en: 'Magma' }, strong: true, anchor: 'middle' },
  { x: 14, y: 178, text: { de: 'Oberfläche', en: 'Surface' } },
  {
    x: 14,
    y: 264,
    text: { de: 'Magmakammer', en: 'Magma chamber' },
    pointer: { from: [164, 257], to: [208, 257] },
  },
  { x: 14, y: 392, text: { de: 'Mantel, meist fest', en: 'Mantle, mostly solid' } },
];

/** Höhe des Geländes wie `ground()` der Szene in `scripts/lib/knowledge-scenes.mjs`, ohne deren kleine Unebenheiten. */
function groundLevel(x: number): number {
  return 190 - 108 * Math.max(0, 1 - Math.abs(x - 300) / 178) ** 1.45;
}

const SURFACE =
  'M' +
  Array.from({ length: 61 }, (_, i) => `${i * 10} ${groundLevel(i * 10).toFixed(1)}`).join('L');

const MAGMA_LAVA: LabeledGraphicContent = {
  basePath: 'images/knowledge/inside-the-earth/magma-lava',
  height: 1120,
  viewBox: [600, 420],
  title: TITLE,
  note: SCALE_NOTE,
  labels: LABELS,
  dashedLine: SURFACE,
};

/**
 * Schnitt durch einen Vulkan als gerendertes Bild mit Beschriftung; die gestrichelte Linie der Oberfläche trennt Magma
 * (darunter) und Lava (darüber).
 */
@Component({
  selector: 'app-magma-lava-graphic',
  imports: [LabeledGraphic],
  host: { class: 'block' },
  template: `<app-labeled-graphic [graphic]="graphic" />`,
})
export class MagmaLavaGraphic {
  protected readonly graphic = MAGMA_LAVA;
}
