import { Component } from '@angular/core';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { VolcanoStatus, VolcanoType } from '../../core/volcanoes/volcano';
import { STATUS_HINT_KEYS, STATUS_KEYS, TYPE_KEYS } from '../../core/volcanoes/volcano-format';
import { VolcanoSymbol } from './volcano-symbol';

const STATUSES: readonly VolcanoStatus[] = ['active', 'dozing', 'sleeping'];
const TYPES: readonly VolcanoType[] = ['stratovolcano', 'shield', 'caldera'];

/** Auf- und zuklappbare Legende: Aktivitätsstufen (Farbe und Form, mit ihrer Regel) und Typsymbole der Marker. */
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
      <div class="flex flex-col gap-3 px-3.5 pt-1 pb-3.5 text-sm">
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
    summary::-webkit-details-marker {
      display: none;
    }
  `,
})
export class MapLegend {
  protected readonly statuses = STATUSES;
  protected readonly types = TYPES;
  protected readonly statusKeys = STATUS_KEYS;
  protected readonly statusHintKeys = STATUS_HINT_KEYS;
  protected readonly typeKeys = TYPE_KEYS;
}
