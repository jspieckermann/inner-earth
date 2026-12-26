import { Component, input } from '@angular/core';
import { VolcanoStatus, VolcanoType } from '../core/volcanoes/volcano';

/**
 * Darstellung eines Vulkans als Symbol, gemeinsam für Marker, Legende und Vorschau-Karte.
 * Status über Farbe und Form: aktiv = rot mit äußerem Ring, schlummernd = orange gefüllt, schlafend = hohl mit grauem Ring.
 * Typ als Zeichen in der Mitte: Schichtvulkan = spitzer Kegel, Schildvulkan = flache Kuppel, Caldera = eingesunkener Gipfel,
 * Lavadom = gerundete Kuppe auf Sockel, Vulkanfeld = drei kleine Kegel, Unterseevulkan = Kegel unter einer Welle,
 * Vulkankomplex = Kegel mit Punkt. Vulkane mit Detailseite (`detail`) tragen einen kräftigeren hellen Rand.
 * Kontraste (Grafik, ≥ 3:1): heller Rand ink #f2ede6 gegen Ozean #0f3354 ≈ 11:1 und gegen Land #6e6152 ≈ 5,3:1;
 * Zeichen basalt-950 auf lava-500 ≈ 7:1, auf ember-600 ≈ 4,3:1; ink-subtle auf basalt-900 ≈ 10:1;
 * roter Ring ember-600 #d9381e gegen seine dunkle Einfassung basalt-950 ≈ 4,1:1, unabhängig vom Untergrund.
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
      [class]="'status-' + (status() ?? 'none') + (detail() ? ' detail' : '')"
    >
      @if (status() === 'active') {
        <circle class="halo-edge" cx="12" cy="12" r="11" />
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
        @case ('lava-dome') {
          <path class="glyph" d="M8.2 15.3C8.2 10.6 15.8 10.6 15.8 15.3ZM6.5 15.3h11v1.4h-11Z" />
        }
        @case ('volcanic-field') {
          <path class="glyph" d="M6.4 15.5 8.7 11.8 11 15.5ZM9.8 15.5 12 9.6l2.2 5.9ZM13 15.5l2.3-3.7 2.3 3.7Z" />
        }
        @case ('submarine') {
          <path class="glyph" d="M7 9.6q1.25-1.2 2.5 0t2.5 0 2.5 0 2.5 0v1.4q-1.25-1.2-2.5 0t-2.5 0-2.5 0-2.5 0ZM9 16.4l3-4.3 3 4.3Z" />
        }
        @case ('other') {
          <path class="glyph" d="M8.5 16 12 10.6l3.5 5.4ZM10.8 8.2a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0Z" />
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
    .detail .body {
      stroke-width: 2.4;
    }
    /* Dunkle Einfassung: Auf hellem Land hätte der rote Ring allein zu wenig Kontrast. */
    .halo-edge {
      fill: none;
      stroke: var(--color-basalt-950);
      stroke-width: 3.5;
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
  readonly detail = input(false);
}
