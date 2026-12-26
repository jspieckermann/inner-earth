import { IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { LocalizePipe } from '../../../core/i18n/localize.pipe';
import type { Localized } from '../../../core/volcanoes/volcano';
import { detailImageLoader } from '../../../shared/detail-image-loader';

interface GraphicLabel {
  readonly x: number;
  readonly y: number;
  readonly text: Localized;
  readonly strong?: boolean;
  readonly anchor?: 'middle';
  /** Zeigestrich von der Beschriftung zum gemeinten Teil. */
  readonly pointer?: {
    readonly from: readonly [number, number];
    readonly to: readonly [number, number];
  };
}

const TITLE: Localized = {
  de: 'Schnitt durch einen Vulkan: Magma steigt aus dem Mantel in eine Magmakammer und weiter durch den Schlot auf. Sobald es an der Oberfläche austritt, heißt es Lava',
  en: 'Section through a volcano: magma rises from the mantle into a magma chamber and on through the conduit. As soon as it comes out at the surface, it is called lava',
};

const SCALE_NOTE: Localized = {
  de: 'Nicht maßstäblich: Der Mantel beginnt in Wirklichkeit viel tiefer.',
  en: 'Not to scale: in reality the mantle begins much deeper.',
};

const LABELS: readonly GraphicLabel[] = [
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

/**
 * Schnitt durch einen Vulkan als gerendertes Bild mit Beschriftung; die gestrichelte Linie der Oberfläche trennt Magma
 * (darunter) und Lava (darüber).
 */
@Component({
  selector: 'app-magma-lava-graphic',
  imports: [NgOptimizedImage, LocalizePipe],
  providers: [{ provide: IMAGE_LOADER, useValue: detailImageLoader }],
  host: { class: 'flex flex-col gap-3' },
  template: `
    <div class="relative overflow-hidden rounded-xl bg-ocean-900">
      <img
        ngSrc="images/knowledge/inside-the-earth/magma-lava"
        ngSrcset="800w, 1600w"
        sizes="(min-width: 800px) 760px, 100vw"
        width="1600"
        height="1120"
        alt=""
        class="block h-auto w-full"
      />
      <svg
        viewBox="0 0 600 420"
        role="img"
        [attr.aria-label]="title | loc"
        class="absolute inset-0 h-full w-full"
      >
        <path
          [attr.d]="surface"
          fill="none"
          stroke="#f2ede6"
          stroke-width="2"
          stroke-dasharray="8 6"
        />
        @for (label of labels; track $index) {
          @if (label.pointer; as pointer) {
            <path
              [attr.d]="'M' + pointer.from + 'L' + pointer.to"
              stroke="#12110f"
              stroke-width="5"
            />
            <path
              [attr.d]="'M' + pointer.from + 'L' + pointer.to"
              stroke="#f2ede6"
              stroke-width="2.5"
            />
            <circle
              [attr.cx]="pointer.to[0]"
              [attr.cy]="pointer.to[1]"
              r="4.5"
              fill="#f2ede6"
              stroke="#12110f"
              stroke-width="1.5"
            />
          }
          <text
            [attr.x]="label.x"
            [attr.y]="label.y"
            [attr.text-anchor]="label.anchor"
            [attr.font-weight]="label.strong ? 700 : 400"
            fill="#f2ede6"
            stroke="#12110f"
            stroke-width="4"
            stroke-linejoin="round"
            paint-order="stroke"
            font-family="Inter, system-ui, sans-serif"
            font-size="21"
          >
            {{ label.text | loc }}
          </text>
        }
      </svg>
    </div>
    <p class="m-0 text-[13px] text-ink-subtle">{{ scaleNote | loc }}</p>
  `,
})
export class MagmaLavaGraphic {
  protected readonly surface = SURFACE;
  protected readonly title = TITLE;
  protected readonly scaleNote = SCALE_NOTE;
  protected readonly labels = LABELS;
}
