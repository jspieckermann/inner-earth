import { Component, computed, input } from '@angular/core';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { PlateMap } from './content/volcano-detail-content';
import { labelFill, labelSize, labelSpacing, labelTransform, labelWeight } from './svg-label-class';

let nextId = 0;

/**
 * Mini-Karte der Plattensituation aus echten Geodaten (Küsten, Plattengrenzen, Vulkane, gegebenenfalls Hotspot), mit Legende. Die sichtbare
 * Bildunterschrift ist zugleich die Textalternative der Karte.
 */
@Component({
  selector: 'app-plate-mini-map',
  imports: [LocalizePipe, TranslatePipe],
  template: `
    <figure class="m-0 flex flex-col gap-2">
      <svg [attr.viewBox]="geo().viewBox" role="img" [attr.aria-labelledby]="uid + '-caption'" class="block h-auto w-full rounded-xl">
        <defs>
          <linearGradient [attr.id]="uid + '-sea'" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#103250" />
            <stop offset="1" stop-color="#0a2035" />
          </linearGradient>
          <linearGradient [attr.id]="uid + '-land'" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#5a4f44" />
            <stop offset="1" stop-color="#463d35" />
          </linearGradient>
          <marker [attr.id]="uid + '-head'" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 0L10 5L0 10Z" fill="#ffd2b3" />
          </marker>
        </defs>
        <rect width="100%" height="100%" [attr.fill]="'url(#' + uid + '-sea)'" />
        <path [attr.d]="geo().graticule" fill="none" stroke="#ffffff" stroke-opacity="0.07" />
        <path [attr.d]="geo().land" [attr.fill]="'url(#' + uid + '-land)'" stroke="#8a7a68" stroke-width="0.8" stroke-linejoin="round" />
        <path [attr.d]="geo().boundaries" fill="none" stroke="#c9c0b4" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="5 4" />
        @if (geo().arc; as arc) {
          <path [attr.d]="arc" fill="none" stroke="#ff9a5c" stroke-opacity="0.18" stroke-width="10" stroke-linecap="round" />
          <path [attr.d]="arc" fill="none" stroke="#ff9a5c" stroke-width="1.6" stroke-dasharray="2 5" stroke-linecap="round" />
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
        <g font-family="Inter, system-ui, sans-serif" font-size="11" fill="#c9c0b4" aria-hidden="true">
          <path [attr.d]="scaleBar()" stroke="#c9c0b4" stroke-width="1.5" fill="none" />
          <text [attr.x]="26 + geo().km100" [attr.y]="scaleY() + 4">100 km</text>
          <g [attr.transform]="'translate(' + (width() - 28) + ' 30)'">
            <path d="M0 -14L6 6L0 2L-6 6Z" fill="#f2ede6" />
            <text y="20" text-anchor="middle" font-weight="600" fill="#f2ede6">N</text>
          </g>
        </g>
      </svg>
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
              <path d="M0 6H30" stroke="#ff9a5c" stroke-width="1.6" stroke-dasharray="2 4" />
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
              <path d="M0 6H30" stroke="#c9c0b4" stroke-width="1.5" stroke-dasharray="5 4" />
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
  readonly map = input.required<PlateMap>();

  /** Eindeutiger Präfix für IDs (Verläufe, Pfeilspitze, Bildunterschrift), falls die Karte mehrfach vorkommt. */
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
  protected readonly scaleY = computed(() => this.dimensions().height - 22);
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
