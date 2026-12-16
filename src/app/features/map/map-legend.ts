import { Component } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { VOLCANO_TYPES, VolcanoStatus } from '../../core/volcanoes/volcano';
import { STATUS_HINT_KEYS, STATUS_KEYS, TYPE_KEYS } from '../../core/volcanoes/volcano-format';
import { VolcanoSymbol } from './volcano-symbol';

const STATUSES: readonly VolcanoStatus[] = ['active', 'dozing', 'sleeping'];

/** Auf- und zuklappbare Legende: Aktivitätsstufen (Farbe und Form, mit ihrer Regel), Typsymbole, Hervorhebung der Detailseiten und Gruppen. */
@Component({
  selector: 'app-map-legend',
  imports: [TranslatePipe, VolcanoSymbol],
  template: `
    <details class="panel">
      <summary class="flex min-h-11 cursor-pointer items-center gap-2 px-3.5 text-sm font-semibold">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
        </svg>
        {{ 'map.legend' | t }}
      </summary>
      <div class="grid gap-x-5 gap-y-3 px-3.5 pt-1 pb-3.5 text-sm sm:grid-cols-2">
        <div>
          <h2 class="m-0 mb-1.5 text-xs font-semibold tracking-wide text-ink-subtle uppercase">{{ 'map.legendStatus' | t }}</h2>
          <ul class="m-0 flex list-none flex-col gap-1.5 p-0">
            @for (status of statuses; track status) {
              <li class="flex items-start gap-2.5">
                <app-volcano-symbol class="mt-0.5" [status]="status" [size]="20" />
                <span>
                  <span class="font-semibold">{{ statusKeys[status] | t }}</span>&ngsp;
                  <span class="block max-w-56 text-xs leading-snug text-ink-subtle">{{ statusHintKeys[status] | t }}</span>
                </span>
              </li>
            }
          </ul>
        </div>
        <div>
          <h2 class="m-0 mb-1.5 text-xs font-semibold tracking-wide text-ink-subtle uppercase">{{ 'map.legendType' | t }}</h2>
          <ul class="m-0 flex list-none flex-col gap-1.5 p-0">
            @for (type of types; track type) {
              <li class="flex items-center gap-2.5">
                <app-volcano-symbol [type]="type" [size]="20" />{{ typeKeys[type] | t }}
              </li>
            }
          </ul>
        </div>
        <div class="flex flex-col gap-3">
          <div>
            <h2 class="m-0 mb-1.5 text-xs font-semibold tracking-wide text-ink-subtle uppercase">{{ 'map.legendDetail' | t }}</h2>
            <ul class="m-0 list-none p-0">
              <li class="flex items-start gap-2.5">
                <app-volcano-symbol class="mt-0.5" type="stratovolcano" status="active" [size]="24" [detail]="true" />
                <span class="block max-w-48 text-xs leading-snug text-ink-subtle">{{ 'map.legendDetailHint' | t }}</span>
              </li>
            </ul>
          </div>
          <div>
            <h2 class="m-0 mb-1.5 text-xs font-semibold tracking-wide text-ink-subtle uppercase">{{ 'map.legendGroup' | t }}</h2>
            <ul class="m-0 list-none p-0">
              <li class="flex items-start gap-2.5">
                <span class="group-example" aria-hidden="true"><span>12</span></span>
                <span class="block max-w-48 text-xs leading-snug text-ink-subtle">{{ 'map.legendGroupHint' | t }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </details>
  `,
  styles: `
    .panel {
      background: rgb(28 26 23 / 0.94);
      border: 1px solid var(--color-basalt-700);
      border-radius: 0.75rem;
      color: var(--color-ink);
    }
    summary {
      list-style: none;
    }
    /* Beispielgruppe wie auf der Karte: Kreis mit Anzahl, roter Ring für »mindestens einer aktiv«. */
    .group-example {
      display: grid;
      flex: none;
      place-items: center;
      width: 36px;
      height: 36px;
      border: 3px solid var(--color-ember-600);
      border-radius: 9999px;
    }
    .group-example > span {
      display: grid;
      place-items: center;
      width: 26px;
      height: 26px;
      box-sizing: border-box;
      border: 2px solid var(--color-ink);
      border-radius: 9999px;
      background: rgb(28 26 23 / 0.92);
      font-size: 0.6875rem;
      font-weight: 700;
    }
    summary::-webkit-details-marker {
      display: none;
    }
  `,
})
export class MapLegend {
  protected readonly statuses = STATUSES;
  protected readonly types = VOLCANO_TYPES;
  protected readonly statusKeys = STATUS_KEYS;
  protected readonly statusHintKeys = STATUS_HINT_KEYS;
  protected readonly typeKeys = TYPE_KEYS;
}
