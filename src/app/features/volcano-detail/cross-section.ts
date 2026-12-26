import { IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { detailImageLoader } from '../../shared/detail-image-loader';
import { PartPicker } from '../../shared/part-picker';
import { CrossSection, MATERIAL_ORDER, SvgLabel } from './content/volcano-detail-content';
import { labelFill, labelSize, labelWeight } from './svg-label-class';

/**
 * Beschrifteter Querschnitt: fertiges Bild (`scripts/render-cross-sections.mjs`), darüber deckungsgleich ein SVG mit
 * Klickflächen, Hervorhebung, Nummern und Beschriftungen. Ein Teil wird über die Schalter unter dem Bild (Tastatur,
 * Screenreader) oder per Klick auf Fläche oder Nummer im Bild gewählt; die Hervorhebung ist ein gestrichelter heller Umriss plus invertierte
 * Nummer, nicht nur Farbe. Ohne Wahl ist der erste Teil aktiv.
 */
@Component({
  selector: 'app-cross-section',
  imports: [LocalizePipe, TranslatePipe, NgOptimizedImage, PartPicker],
  providers: [{ provide: IMAGE_LOADER, useValue: detailImageLoader }],
  host: { class: 'flex flex-col gap-3' },
  template: `
    <div class="relative overflow-hidden rounded-xl bg-basalt-800">
      <img
        [ngSrc]="'images/volcanoes/' + volcanoId() + '/cross-section'"
        ngSrcset="800w, 1600w"
        sizes="(min-width: 1040px) 760px, 100vw"
        width="1600"
        height="733"
        alt=""
        class="block h-auto w-full"
      />
      <svg [attr.viewBox]="data().viewBox" role="img" [attr.aria-label]="data().title | loc" class="absolute inset-0 h-full w-full">
        @for (part of drawOrder(); track part.id) {
          <path [attr.d]="part.shape.d" fill="transparent" [attr.data-part]="part.id" class="cursor-pointer" (click)="select(part.id)" />
        }
        @if (data().seaLevelY; as y) {
          <line x1="0" [attr.y1]="y" x2="100%" [attr.y2]="y" stroke="#c9c0b4" stroke-opacity="0.6" stroke-dasharray="2 5" />
        }
        @if (selected(); as part) {
          <g fill="none" stroke-linejoin="round" class="pointer-events-none">
            <path [attr.d]="part.shape.d" stroke="#12110f" stroke-opacity="0.7" stroke-width="5" />
            <path [attr.d]="part.shape.d" stroke="#f2ede6" stroke-width="2.5" stroke-dasharray="8 5" data-highlight />
          </g>
        }
        <g font-family="Inter, system-ui, sans-serif" paint-order="stroke" stroke="#12110f" stroke-width="4" stroke-linejoin="round" class="pointer-events-none">
          @for (label of data().labels; track $index) {
            <text
              [attr.x]="label.x"
              [attr.y]="label.y"
              [attr.text-anchor]="label.anchor ?? 'start'"
              [attr.fill]="fill(label)"
              [attr.font-weight]="weight(label)"
              [attr.font-size]="size(label)"
            >
              {{ label.text | loc }}
            </text>
          }
        </g>
        @for (part of data().parts; track part.id; let i = $index) {
          <g
            aria-hidden="true"
            font-family="Inter, system-ui, sans-serif"
            font-size="17"
            font-weight="700"
            text-anchor="middle"
            class="cursor-pointer select-none"
            [attr.data-number]="part.id"
            (click)="select(part.id)"
          >
            <circle
              [attr.cx]="part.marker[0]"
              [attr.cy]="part.marker[1]"
              r="17"
              [attr.fill]="part.id === selectedId() ? '#f2ede6' : '#12110f'"
              stroke="#f2ede6"
              stroke-width="1.5"
            />
            <text [attr.x]="part.marker[0]" [attr.y]="part.marker[1] + 6" [attr.fill]="part.id === selectedId() ? '#12110f' : '#f2ede6'">
              {{ i + 1 }}
            </text>
          </g>
        }
      </svg>
    </div>
    <app-part-picker [parts]="data().parts" [label]="'detail.crossSectionParts' | t" [(selectedId)]="selectedId" />
  `,
})
export class CrossSectionView {
  readonly volcanoId = input.required<string>();
  readonly data = input.required<CrossSection>();

  protected readonly selectedId = linkedSignal<string | undefined>(() => this.data().parts[0]?.id);
  protected readonly drawOrder = computed(() =>
    [...this.data().parts].sort((a, b) => MATERIAL_ORDER.indexOf(a.shape.material) - MATERIAL_ORDER.indexOf(b.shape.material)),
  );
  protected readonly selected = computed(() => this.data().parts.find((p) => p.id === this.selectedId()));
  protected readonly fill = labelFill;
  protected readonly weight = labelWeight;
  /** Der Querschnitt ist breiter als die Karte und wird stärker verkleinert, daher größere Schrift. */
  protected readonly size = (label: SvgLabel) => Math.round(labelSize(label) * 1.3);

  select(id: string): void {
    this.selectedId.set(id);
  }
}
