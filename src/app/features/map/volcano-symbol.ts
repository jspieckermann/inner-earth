import { Component, input } from '@angular/core';
import { VolcanoStatus, VolcanoType } from '../../core/volcanoes/volcano';

/**
 * Darstellung eines Vulkans als Symbol, gemeinsam für Marker, Legende und Vorschau-Karte.
 * Status über Farbe und Form: aktiv = rot mit äußerem Ring, schlummernd = orange gefüllt, schlafend = hohl mit grauem Ring.
 * Typ als Zeichen in der Mitte: Schichtvulkan = spitzer Kegel, Schildvulkan = flache Kuppel, Caldera = eingesunkener Gipfel.
 * Kontraste (Grafik, ≥ 3:1): heller Rand ink #f2ede6 gegen Ozean #0f3354 ≈ 11:1 und gegen Land #6e6152 ≈ 5,3:1;
 * Zeichen basalt-950 auf lava-500 ≈ 7:1, auf ember-600 ≈ 4,3:1; ink-subtle auf basalt-900 ≈ 10:1.
 * Ohne Status (Typ-Legende) neutral, ohne Typ (Status-Legende) ohne Zeichen.
 */
@Component({
  selector: 'app-volcano-symbol',
  host: { class: 'inline-block shrink-0 leading-none' },
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      [class]="'status-' + (status() ?? 'none')"
    >
      @if (status() === 'active') {
        <circle class="halo" cx="12" cy="12" r="11" />
      }
      <circle class="body" cx="12" cy="12" r="8.5" />
      @if (status() === 'sleeping') {
        <circle class="hollow" cx="12" cy="12" r="6.5" />
      }
      @switch (type()) {
        @case ('stratovolcano') {
          <path class="glyph" d="M8 15.5 12 8.5l4 7Z" />
        }
        @case ('shield') {
          <path class="glyph" d="M7 15.5Q12 9.5 17 15.5Z" />
        }
        @case ('caldera') {
          <path class="glyph" d="M7 15.5 9.6 10l1.4 2h2l1.4-2 2.6 5.5Z" />
        }
      }
    </svg>
  `,
  styles: `
    svg {
      display: block;
      overflow: visible;
    }
    .body {
      stroke: var(--color-ink);
      stroke-width: 1.5;
    }
    .halo {
      fill: none;
      stroke: var(--color-ember-600);
      stroke-width: 1.5;
    }
    .hollow {
      fill: none;
      stroke: #9a938a;
      stroke-width: 2;
    }
    .status-active .body {
      fill: var(--color-ember-600);
    }
    .status-dozing .body {
      fill: var(--color-lava-500);
    }
    .status-sleeping .body,
    .status-none .body {
      fill: var(--color-basalt-900);
    }
    .glyph {
      fill: var(--color-basalt-950);
    }
    .status-sleeping .glyph,
    .status-none .glyph {
      fill: var(--color-ink-subtle);
    }
  `,
})
export class VolcanoSymbol {
  readonly status = input<VolcanoStatus | null>(null);
  readonly type = input<VolcanoType | null>(null);
  readonly size = input(24);
}
