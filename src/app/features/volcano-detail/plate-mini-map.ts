import { IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { mapImageLoader } from '../../shared/detail-image-loader';
import { PlateMap } from './content/volcano-detail-content';
import { labelFill, labelSize, labelSpacing, labelTransform, labelWeight } from './svg-label-class';

let nextId = 0;

/**
 * Mini-Karte der Plattensituation aus echten Geodaten: Reliefbild von Land und Meeresboden
 * (`scripts/render-map-relief.mjs`), darüber deckungsgleich Plattengrenzen, Vulkane und gegebenenfalls Hotspot, dazu
 * eine Legende. Linien und Texte haben einen dunklen Rand, damit sie auf jedem Untergrund lesbar sind. Die sichtbare
 * Bildunterschrift ist zugleich die Textalternative der Karte.
 */
@Component({
  selector: 'app-plate-mini-map',
  imports: [LocalizePipe, TranslatePipe, NgOptimizedImage],
  providers: [{ provide: IMAGE_LOADER, useValue: mapImageLoader }],
  template: `
    <figure class="m-0 flex flex-col gap-2">
      <div class="relative overflow-hidden rounded-xl bg-ocean-900">
        <img
          [ngSrc]="'images/volcanoes/' + volcanoId() + '/map'"
          ngSrcset="640w, 1280w"
          sizes="(min-width: 1040px) 760px, 100vw"
          [width]="width() * 2"
          [height]="height() * 2"
          alt=""
          class="block h-auto w-full"
        />
        <svg [attr.viewBox]="geo().viewBox" role="img" [attr.aria-labelledby]="uid + '-caption'" class="absolute inset-0 h-full w-full">
          <defs>
            <marker [attr.id]="uid + '-head'" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0 0L10 5L0 10Z" fill="#ffd2b3" stroke="#0b2236" stroke-width="1" />
            </marker>
          </defs>
          <path [attr.d]="geo().graticule" fill="none" stroke="#ffffff" stroke-opacity="0.1" />
          <g fill="none" stroke="#0b2236" stroke-opacity="0.75" stroke-linecap="round" stroke-linejoin="round" data-casing>
            <path [attr.d]="geo().boundaries" stroke-width="3.5" />
            @if (geo().arc; as arc) {
              <path [attr.d]="arc" stroke-width="4" />
            }
            @if (geo().subduction; as subduction) {
              <path [attr.d]="subduction.line + subduction.teeth" stroke-width="5" />
            }
            @if (geo().spreading; as spreading) {
              <path [attr.d]="spreading.line + spreading.arrows" stroke-width="5" />
            }
            @if (geo().hotspot; as hotspot) {
              @if (hotspot.track; as track) {
                <path [attr.d]="track" stroke-width="5" />
              }
              <circle [attr.cx]="hotspot.at[0]" [attr.cy]="hotspot.at[1]" r="18" stroke-width="4" />
              <circle [attr.cx]="hotspot.at[0]" [attr.cy]="hotspot.at[1]" r="9" stroke-width="5" />
            }
            <path [attr.d]="motionPath()" stroke-width="6.5" />
          </g>
          <path [attr.d]="geo().boundaries" fill="none" stroke="#e6ddd0" stroke-width="1.5" stroke-dasharray="5 4" />
          @if (geo().arc; as arc) {
            <path [attr.d]="arc" fill="none" stroke="#ffb380" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round" />
          }
          @if (geo().subduction; as subduction) {
            <path [attr.d]="subduction.line" fill="none" stroke="#f2ede6" stroke-width="2.2" stroke-linejoin="round" />
            <path [attr.d]="subduction.teeth" fill="#f2ede6" data-teeth />
          }
          @if (geo().spreading; as spreading) {
            <path [attr.d]="spreading.line" fill="none" stroke="#f2ede6" stroke-width="2.2" stroke-linejoin="round" />
            <path
              [attr.d]="spreading.arrows"
              fill="none"
              stroke="#f2ede6"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              data-spreading
            />
          }
          @if (geo().hotspot; as hotspot) {
            @if (hotspot.track; as track) {
              <path [attr.d]="track" fill="none" stroke="#ffd166" stroke-width="2.4" stroke-dasharray="0.1 6" stroke-linecap="round" data-hotspot-track />
            }
            <g fill="none" stroke="#ffd166" data-hotspot>
              <circle [attr.cx]="hotspot.at[0]" [attr.cy]="hotspot.at[1]" r="18" stroke-width="1.6" stroke-dasharray="4 3" />
              <circle [attr.cx]="hotspot.at[0]" [attr.cy]="hotspot.at[1]" r="9" stroke-width="2.2" fill="#ffd166" fill-opacity="0.25" />
            </g>
          }
          <path [attr.d]="motionPath()" stroke="#ffd2b3" stroke-width="3.5" stroke-linecap="round" [attr.marker-end]="'url(#' + uid + '-head)'" />
          @for (v of volcanoes(); track v.id) {
            @if (v.main) {
              <circle [attr.cx]="v.x" [attr.cy]="v.y" r="13" fill="none" stroke="#0b2236" stroke-opacity="0.75" stroke-width="5" />
              <circle [attr.cx]="v.x" [attr.cy]="v.y" r="13" fill="none" stroke="#ffb380" stroke-width="2" />
            }
            <path [attr.d]="v.triangle" fill="#ff7a2f" stroke="#0b2236" stroke-width="1.2" [attr.data-volcano]="v.id" />
          }
          <g font-family="Inter, system-ui, sans-serif" paint-order="stroke" stroke="#0b2236" stroke-width="4" stroke-linejoin="round">
            @for (v of volcanoes(); track v.id) {
              <text
                [attr.x]="v.x + v.labelOffset[0]"
                [attr.y]="v.y + v.labelOffset[1]"
                [attr.text-anchor]="v.labelAnchor ?? 'start'"
                [attr.font-size]="v.main ? 16 : 12"
                [attr.font-weight]="v.main ? 700 : 400"
                [attr.fill]="v.main ? '#f2ede6' : '#d9d1c6'"
              >
                {{ v.name | loc }}
              </text>
            }
            @for (label of labels(); track $index) {
              <text
                [attr.x]="label.x"
                [attr.y]="label.y"
                [attr.text-anchor]="label.anchor ?? 'start'"
                [attr.fill]="fill(label)"
                [attr.font-weight]="weight(label)"
                [attr.font-size]="size(label)"
                [attr.letter-spacing]="spacing(label)"
                [style.text-transform]="transform(label)"
              >
                {{ label.text | loc }}
              </text>
            }
          </g>
          <g font-family="Inter, system-ui, sans-serif" font-size="11" fill="#f2ede6" stroke-linejoin="round" aria-hidden="true">
            <path [attr.d]="scaleBar()" stroke="#0b2236" stroke-width="4" fill="none" />
            <path [attr.d]="scaleBar()" stroke="#f2ede6" stroke-width="1.5" fill="none" />
            <text [attr.x]="26 + geo().km100" [attr.y]="scaleY() + 4" paint-order="stroke" stroke="#0b2236" stroke-width="3.5">100 km</text>
            <g [attr.transform]="'translate(' + (width() - 28) + ' 30)'">
              <path d="M0 -14L6 6L0 2L-6 6Z" fill="#f2ede6" stroke="#0b2236" stroke-width="3" paint-order="stroke" />
              <text y="20" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#0b2236" stroke-width="3.5">N</text>
            </g>
          </g>
        </svg>
      </div>
      <ul class="m-0 flex list-none flex-wrap gap-x-[18px] gap-y-1.5 p-0 text-[13px] text-ink-muted">
        @if (geo().subduction) {
          <li class="inline-flex items-center gap-1.5">
            <svg width="30" height="12" viewBox="0 0 30 12" aria-hidden="true">
              <path d="M0 10H30" stroke="#f2ede6" stroke-width="2" />
              <path d="M6 10l3-6 3 6ZM18 10l3-6 3 6Z" fill="#f2ede6" />
            </svg>
            {{ 'detail.legend.subduction' | t }}
          </li>
        }
        @if (geo().spreading) {
          <li class="inline-flex items-center gap-1.5">
            <svg width="30" height="12" viewBox="0 0 30 12" aria-hidden="true">
              <path d="M15 0V12" stroke="#f2ede6" stroke-width="2" />
              <path d="M11 6H3M6 3L3 6L6 9M19 6H27M24 3L27 6L24 9" fill="none" stroke="#f2ede6" stroke-width="1.5" />
            </svg>
            {{ 'detail.legend.spreading' | t }}
          </li>
        }
        @if (geo().hotspot) {
          <li class="inline-flex items-center gap-1.5">
            <svg width="30" height="16" viewBox="0 0 30 16" aria-hidden="true">
              <path d="M1 8H14" stroke="#ffd166" stroke-width="2" stroke-dasharray="0.1 4" stroke-linecap="round" />
              <circle cx="22" cy="8" r="6.5" fill="none" stroke="#ffd166" stroke-width="1.2" stroke-dasharray="3 2" />
              <circle cx="22" cy="8" r="3" fill="#ffd166" fill-opacity="0.25" stroke="#ffd166" stroke-width="1.5" />
            </svg>
            {{ 'detail.legend.hotspot' | t }}
          </li>
        }
        @if (geo().arc) {
          <li class="inline-flex items-center gap-1.5">
            <svg width="30" height="12" viewBox="0 0 30 12" aria-hidden="true">
              <path d="M1 6H30" stroke="#ffb380" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round" />
            </svg>
            {{ 'detail.legend.arc' | t }}
          </li>
        }
        <li class="inline-flex items-center gap-1.5">
          <svg width="14" height="12" viewBox="0 0 14 12" aria-hidden="true"><path d="M7 1l6 10H1Z" fill="#ff7a2f" /></svg>
          {{ 'detail.legend.volcano' | t }}
        </li>
        @if (geo().boundaries) {
          <li class="inline-flex items-center gap-1.5">
            <svg width="30" height="12" viewBox="0 0 30 12" aria-hidden="true">
              <path d="M0 6H30" stroke="#e6ddd0" stroke-width="1.5" stroke-dasharray="5 4" />
            </svg>
            {{ boundaryLegend() | t }}
          </li>
        }
      </ul>
      <figcaption [id]="uid + '-caption'" class="text-sm text-ink-muted">{{ map().caption | loc }}</figcaption>
    </figure>
  `,
})
export class PlateMiniMap {
  readonly volcanoId = input.required<string>();
  readonly map = input.required<PlateMap>();

  /** Eindeutiger Präfix für IDs (Pfeilspitze, Bildunterschrift), falls die Karte mehrfach vorkommt. */
  protected readonly uid = `plate-map-${nextId++}`;

  protected readonly geo = computed(() => this.map().geo);
  /** „weitere Plattengrenze“ nur neben einer hervorgehobenen Grenze (Subduktion oder Rücken), sonst schlicht „Plattengrenze“. */
  protected readonly boundaryLegend = computed(() =>
    this.geo().subduction || this.geo().spreading ? 'detail.legend.boundary' : 'detail.legend.plateBoundary',
  );
  protected readonly labels = computed(() => [...this.map().labels, this.map().motion.label]);
  protected readonly volcanoes = computed(() =>
    this.map().volcanoes.map((volcano) => {
      const [x, y] = this.geo().volcanoes[volcano.id] ?? [0, 0];
      const s = volcano.main ? 8 : 6;
      return { ...volcano, x, y, triangle: `M${x} ${y - s}L${x + s * 0.9} ${y + s * 0.6}L${x - s * 0.9} ${y + s * 0.6}Z` };
    }),
  );
  protected readonly motionPath = computed(() => {
    const { from, to } = this.map().motion;
    return `M${from[0]} ${from[1]}L${to[0]} ${to[1]}`;
  });

  private readonly dimensions = computed(() => {
    const [, , width, height] = this.geo().viewBox.split(/[\s,]+/).map(Number);
    return { width, height };
  });
  protected readonly width = computed(() => this.dimensions().width);
  protected readonly height = computed(() => this.dimensions().height);
  protected readonly scaleY = computed(() => this.height() - 22);
  protected readonly scaleBar = computed(() => {
    const [y, length] = [this.scaleY(), this.geo().km100];
    return `M20 ${y}h${length}M20 ${y - 5}v10M${20 + length} ${y - 5}v10`;
  });

  protected readonly fill = labelFill;
  protected readonly weight = labelWeight;
  protected readonly size = labelSize;
  protected readonly spacing = labelSpacing;
  protected readonly transform = labelTransform;
}
