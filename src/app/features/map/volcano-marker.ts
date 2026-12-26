import { Component, computed, inject, input, output } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { hasDetailPage } from '../../core/volcanoes/detail-pages';
import { localize, Volcano } from '../../core/volcanoes/volcano';
import { STATUS_KEYS, TYPE_KEYS } from '../../core/volcanoes/volcano-format';
import { VolcanoSymbol } from '../../shared/volcano-symbol';

/**
 * Vulkan-Marker als Schaltfläche: Zielfläche 28 px (mit Detailseite 34 px), Name für Screenreader mit Name, Land, Typ
 * und Status. Auf der Zoomstufe „Nah“ (`data-zoom-level="near"` an der Karte) steht der Name sichtbar daneben; er ist
 * `aria-hidden`, weil das `aria-label` ihn schon nennt. Kontrast der Namen: ink #f2ede6 gegen Ozean #0f3354 ≈ 11:1 und
 * gegen Land #6e6152 ≈ 5,2:1, gegen die hellste Stelle des Reliefs ≈ 4,6:1, zusätzlich mit dunklem Halo gegen helle Ränder und Linien.
 */
@Component({
  selector: 'app-volcano-marker',
  imports: [VolcanoSymbol],
  host: { class: 'relative block' },
  template: `
    <button
      type="button"
      class="marker"
      [class.detail]="detail()"
      [attr.aria-label]="label()"
      [attr.data-volcano]="volcano().id"
      (click)="selected.emit($event.detail === 0)"
      (focus)="focused.emit()"
    >
      <app-volcano-symbol
        [status]="volcano().status"
        [type]="volcano().type"
        [detail]="detail()"
        [size]="detail() ? 28 : 22"
      />
    </button>
    <span class="name" aria-hidden="true">{{ name() }}</span>
  `,
  styles: `
    .marker {
      display: flex;
      width: 1.75rem;
      height: 1.75rem;
      align-items: center;
      justify-content: center;
      padding: 0;
      border: 0;
      border-radius: 9999px;
      background: transparent;
      cursor: pointer;
    }
    .marker.detail {
      width: 2.125rem;
      height: 2.125rem;
    }
    .name {
      display: none;
      position: absolute;
      top: 50%;
      left: 100%;
      transform: translateY(-50%);
      margin-left: 0.125rem;
      white-space: nowrap;
      pointer-events: none;
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--color-ink);
      text-shadow:
        0 0 2px var(--color-basalt-950),
        0 0 3px var(--color-basalt-950),
        0 0 6px var(--color-basalt-950);
    }
    :host-context([data-zoom-level='near']) .name {
      display: block;
    }
  `,
})
export class VolcanoMarker {
  private readonly i18n = inject(I18nService);

  readonly volcano = input.required<Volcano>();
  /** Ausgewählt; `true`, wenn per Tastatur ausgelöst (Enter, Leertaste), `false` bei Klick oder Tippen. */
  readonly selected = output<boolean>();
  readonly focused = output<void>();

  protected readonly name = computed(() => localize(this.volcano().name, this.i18n.language()));
  protected readonly detail = computed(() => hasDetailPage(this.volcano().id));

  protected readonly label = computed(() => {
    const v = this.volcano();
    return [
      this.name(),
      localize(v.country, this.i18n.language()),
      this.i18n.t(TYPE_KEYS[v.type]),
      this.i18n.t(STATUS_KEYS[v.status]),
    ].join(', ');
  });
}
