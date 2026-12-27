import { IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { LocalizePipe } from '../../../core/i18n/localize.pipe';
import type { Localized } from '../../../core/volcanoes/volcano';
import { detailImageLoader } from '../../../shared/detail-image-loader';

type Point = readonly [number, number];

interface Stroke {
  readonly from: Point;
  readonly to: Point;
}

interface GraphicArrow extends Stroke {
  /** Kleiner blauer Pfeil für aufsteigendes Wasser statt einer Plattenbewegung. */
  readonly water?: boolean;
}

export interface GraphicLabel {
  readonly x: number;
  readonly y: number;
  readonly text: Localized;
  readonly strong?: boolean;
  readonly anchor?: 'middle' | 'end';
  /** Zeigestrich von der Beschriftung zum gemeinten Teil. */
  readonly pointer?: Stroke;
}

/** Nummer im Bild mit Namen in der Liste darunter, wenn die Namen im Bild keinen Platz haben. */
export interface GraphicMarker {
  readonly at: Point;
  readonly name: Localized;
}

export interface GraphicLegendEntry {
  readonly symbol: 'line' | 'dot';
  readonly text: Localized;
}

/** Gerendertes Bild mit Beschriftung; alle Punkte liegen in den Koordinaten von `viewBox`. */
export interface LabeledGraphicContent {
  /** Bild unter `public/<basePath>-800.webp` und `-1600.webp`. */
  readonly basePath: string;
  /** Höhe des 1600 Pixel breiten Bildes. */
  readonly height: number;
  readonly viewBox: Point;
  /** Textalternative mit der Kernaussage des Bildes. */
  readonly title: Localized;
  /** Hinweis unter dem Bild, z. B. zum Maßstab. */
  readonly note: Localized;
  readonly labels?: readonly GraphicLabel[];
  /** Gestrichelte Linie über dem Bild, z. B. die Erdoberfläche. */
  readonly dashedLine?: string;
  /** Bewegungsrichtungen. */
  readonly arrows?: readonly GraphicArrow[];
  readonly markers?: readonly GraphicMarker[];
  readonly legend?: readonly GraphicLegendEntry[];
  /** Liste unter dem Bild, z. B. ein Beispiel je Stufe. */
  readonly facts?: readonly Localized[];
}

/** Umriss eines Pfeils mit Spitze bei `to`. */
function arrowOutline({ from, to, water }: GraphicArrow): string {
  const size = water ? 0.6 : 1;
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const [ux, uy] = [(to[0] - from[0]) / length, (to[1] - from[1]) / length];
  const at = (along: number, across: number) =>
    `${(from[0] + ux * along - uy * across * size).toFixed(1)} ${(from[1] + uy * along + ux * across * size).toFixed(1)}`;
  const neck = length - 18 * size;
  return `M${[at(0, -4), at(neck, -4), at(neck, -12), at(length, 0), at(neck, 12), at(neck, 4), at(0, 4)].join('L')}Z`;
}

/** Gerendertes Bild, darüber als SVG Beschriftungen, Zeigestriche, Pfeile und Nummern, darunter Legende, Listen und Hinweis. */
@Component({
  selector: 'app-labeled-graphic',
  imports: [NgOptimizedImage, LocalizePipe],
  providers: [{ provide: IMAGE_LOADER, useValue: detailImageLoader }],
  host: { class: 'flex flex-col gap-3' },
  template: `
    <div class="relative overflow-hidden rounded-xl bg-ocean-900">
      <img
        [ngSrc]="graphic().basePath"
        ngSrcset="800w, 1600w"
        sizes="(min-width: 800px) 760px, 100vw"
        width="1600"
        [height]="graphic().height"
        alt=""
        class="block h-auto w-full"
      />
      <svg
        [attr.viewBox]="'0 0 ' + graphic().viewBox.join(' ')"
        role="img"
        [attr.aria-label]="graphic().title | loc"
        class="absolute inset-0 h-full w-full"
      >
        @if (graphic().dashedLine; as line) {
          <path [attr.d]="line" fill="none" stroke="#f2ede6" stroke-width="2" stroke-dasharray="8 6" />
        }
        @for (arrow of arrows(); track $index) {
          <path [attr.d]="arrow.outline" [attr.fill]="arrow.water ? '#8fd3ff' : '#f2ede6'" stroke="#12110f" stroke-width="3" stroke-linejoin="round" paint-order="stroke" data-arrow />
        }
        @for (label of graphic().labels; track $index) {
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
        @for (marker of graphic().markers; track $index) {
          <g font-family="Inter, system-ui, sans-serif" font-size="19" font-weight="700" text-anchor="middle" data-marker>
            <circle [attr.cx]="marker.at[0]" [attr.cy]="marker.at[1]" r="13" fill="#12110f" stroke="#f2ede6" stroke-width="1.5" />
            <text [attr.x]="marker.at[0]" [attr.y]="marker.at[1] + 7" fill="#f2ede6">{{ $index + 1 }}</text>
          </g>
        }
      </svg>
    </div>
    @if (graphic().legend; as legend) {
      <ul class="m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 text-[15px]" data-legend>
        @for (entry of legend; track $index) {
          <li class="flex items-center gap-2">
            <svg class="flex-none" width="28" height="16" viewBox="0 0 28 16" aria-hidden="true">
              <rect width="28" height="16" rx="4" fill="#0f2233" />
              @if (entry.symbol === 'line') {
                <path d="M2 11 10 6l7 4 9-6" fill="none" stroke="#fff4dc" stroke-width="2" />
              } @else {
                <circle cx="14" cy="8" r="4" fill="#ff7a2f" stroke="#12110f" stroke-width="1.2" />
              }
            </svg>
            {{ entry.text | loc }}
          </li>
        }
      </ul>
    }
    @if (graphic().markers; as markers) {
      <ol class="m-0 grid list-decimal grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] gap-x-5 gap-y-0.5 pl-6 text-[15px]" data-names>
        @for (marker of markers; track $index) {
          <li>{{ marker.name | loc }}</li>
        }
      </ol>
    }
    @if (graphic().facts; as facts) {
      <ul class="m-0 flex list-none flex-col gap-0.5 p-0 text-[15px]" data-facts>
        @for (fact of facts; track $index) {
          <li>{{ fact | loc }}</li>
        }
      </ul>
    }
    <p class="m-0 text-[13px] text-ink-subtle">{{ graphic().note | loc }}</p>
  `,
})
export class LabeledGraphic {
  readonly graphic = input.required<LabeledGraphicContent>();
  protected readonly arrows = computed(() => (this.graphic().arrows ?? []).map((arrow) => ({ outline: arrowOutline(arrow), water: arrow.water })));
}
