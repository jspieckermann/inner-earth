import { IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { LocalizePipe } from '../../../core/i18n/localize.pipe';
import { TranslatePipe } from '../../../core/i18n/translate.pipe';
import type { Localized } from '../../../core/volcanoes/volcano';
import { detailImageLoader } from '../../../shared/detail-image-loader';
import { PartPicker } from '../../../shared/part-picker';
import { EARTH_CENTER, EARTH_LAYERS, EarthLayer, pointOnCut, WEDGE } from './earth-layers';

const TITLE: Localized = {
  de: 'Schnittbild der Erde: außen die dünne Kruste, darunter der dicke Mantel, dann der flüssige äußere Kern und in der Mitte der feste innere Kern',
  en: 'Cutaway of the Earth: the thin crust on the outside, the thick mantle below it, then the liquid outer core and the solid inner core in the middle',
};

const SCALE_NOTE: Localized = {
  de: 'Die Kruste ist hier viel dicker gezeichnet, als sie wirklich ist. Maßstäblich wäre sie nur ein feiner Strich.',
  en: 'The crust is drawn much thicker here than it really is. To scale it would be no more than a fine line.',
};

/** Umriss einer Schalengrenze auf den beiden Schnittflächen: rechts und links je eine halbe Ellipse. */
function outline(radius: number): string {
  const { x, y } = EARTH_CENTER;
  return `M${x} ${y - radius}A${WEDGE.right * radius} ${radius} 0 0 1 ${x} ${y + radius}A${WEDGE.left * radius} ${radius} 0 0 1 ${x} ${y - radius}Z`;
}

/** Der innere Kern liegt als ganze Kugel im Ausschnitt und erscheint daher als Kreis. */
function ball(radius: number): string {
  const { x, y } = EARTH_CENTER;
  return `M${x} ${y - radius}A${radius} ${radius} 0 1 1 ${x} ${y + radius}A${radius} ${radius} 0 1 1 ${x} ${y - radius}Z`;
}

function shape({ id, outerRadius, innerRadius }: EarthLayer): string {
  if (id === 'inner-core') return ball(outerRadius);
  return outline(outerRadius) + (id === 'outer-core' ? ball(innerRadius) : outline(innerRadius));
}

const SHELLS = EARTH_LAYERS.map((layer) => ({ layer, d: shape(layer) }));

/** Zeigestrich von der Nummer 1, die neben der Erde steht, bis in die Mitte der Kruste. */
const CRUST = EARTH_LAYERS[0];
const CRUST_POINTER = {
  from: CRUST.marker,
  to: pointOnCut((CRUST.outerRadius + CRUST.innerRadius) / 2, 45),
};

/**
 * Schnittbild der Erde: ein gerendertes Bild (`scripts/render-knowledge-images.mjs`), darüber als SVG Klickflächen,
 * Nummern und Hervorhebung. Eine Schale wird über die Schalter unter dem Bild oder per Klick ins Bild gewählt; die
 * Hervorhebung ist ein gestrichelter heller Umriss plus invertierte Nummer.
 */
@Component({
  selector: 'app-earth-layers-graphic',
  imports: [NgOptimizedImage, LocalizePipe, TranslatePipe, PartPicker],
  providers: [{ provide: IMAGE_LOADER, useValue: detailImageLoader }],
  host: { class: 'flex flex-col gap-3' },
  template: `
    <div class="relative overflow-hidden rounded-xl bg-ocean-900">
      <img
        ngSrc="images/knowledge/inside-the-earth/earth-layers"
        ngSrcset="800w, 1600w"
        sizes="(min-width: 800px) 760px, 100vw"
        width="1600"
        height="1173"
        alt=""
        class="block h-auto w-full"
      />
      <svg
        viewBox="0 0 600 440"
        role="img"
        [attr.aria-label]="title | loc"
        class="absolute inset-0 h-full w-full"
      >
        @for (shell of shells; track shell.layer.id) {
          <path
            [attr.d]="shell.d"
            fill="transparent"
            fill-rule="evenodd"
            [attr.data-layer]="shell.layer.id"
            class="cursor-pointer"
            (click)="selectedId.set(shell.layer.id)"
          />
        }
        @if (selected(); as shell) {
          <path
            [attr.d]="shell.d"
            fill="none"
            stroke="#12110f"
            stroke-width="6"
            class="pointer-events-none"
          />
          <path
            [attr.d]="shell.d"
            fill="none"
            stroke="#f2ede6"
            stroke-width="4"
            stroke-dasharray="9 6"
            class="pointer-events-none"
            data-highlight
          />
        }
        <g aria-hidden="true" class="pointer-events-none" data-pointer>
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
        </g>
        @for (shell of shells; track shell.layer.id; let i = $index) {
          <g
            aria-hidden="true"
            class="pointer-events-none"
            font-family="Inter, system-ui, sans-serif"
            font-size="19"
            font-weight="700"
            text-anchor="middle"
          >
            <circle
              [attr.cx]="shell.layer.marker[0]"
              [attr.cy]="shell.layer.marker[1]"
              r="16"
              [attr.fill]="shell === selected() ? '#f2ede6' : '#12110f'"
              stroke="#f2ede6"
              stroke-width="1.5"
            />
            <text
              [attr.x]="shell.layer.marker[0]"
              [attr.y]="shell.layer.marker[1] + 7"
              [attr.fill]="shell === selected() ? '#12110f' : '#f2ede6'"
            >
              {{ i + 1 }}
            </text>
          </g>
        }
      </svg>
    </div>
    <p class="m-0 text-[13px] text-ink-subtle">{{ scaleNote | loc }}</p>
    <app-part-picker [parts]="layers" [label]="'knowledge.layers' | t" [(selectedId)]="selectedId">
      @if (selected(); as shell) {
        <dl class="m-0 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-3">
          <div>
            <dt class="text-[13px] text-ink-subtle">{{ 'knowledge.layerDepth' | t }}</dt>
            <dd class="m-0 text-[15px] font-semibold">{{ shell.layer.depth | loc }}</dd>
          </div>
          <div>
            <dt class="text-[13px] text-ink-subtle">{{ 'knowledge.layerTemperature' | t }}</dt>
            <dd class="m-0 text-[15px] font-semibold">{{ shell.layer.temperature | loc }}</dd>
          </div>
          <div>
            <dt class="text-[13px] text-ink-subtle">{{ 'knowledge.layerState' | t }}</dt>
            <dd class="m-0 text-[15px] font-semibold">{{ shell.layer.state | loc }}</dd>
          </div>
        </dl>
      }
    </app-part-picker>
  `,
})
export class EarthLayersGraphic {
  protected readonly layers = EARTH_LAYERS;
  protected readonly shells = SHELLS;
  protected readonly pointer = CRUST_POINTER;
  protected readonly title = TITLE;
  protected readonly scaleNote = SCALE_NOTE;

  protected readonly selectedId = signal<string | undefined>(EARTH_LAYERS[0].id);
  protected readonly selected = computed(() =>
    SHELLS.find((shell) => shell.layer.id === this.selectedId()),
  );
}
