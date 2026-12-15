import { Component, computed, inject, input, output } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { localize, Volcano } from '../../core/volcanoes/volcano';
import { STATUS_KEYS, TYPE_KEYS } from '../../core/volcanoes/volcano-format';
import { VolcanoSymbol } from './volcano-symbol';

/** Vulkan-Marker als Schaltfläche: Zielfläche 28 px, Name für Screenreader mit Name, Land, Typ und Status. */
@Component({
  selector: 'app-volcano-marker',
  imports: [VolcanoSymbol],
  template: `
    <button
      type="button"
      class="marker"
      [attr.aria-label]="label()"
      [attr.data-volcano]="volcano().id"
      (click)="selected.emit()"
      (focus)="focused.emit()"
    >
      <app-volcano-symbol [status]="volcano().status" [type]="volcano().type" [size]="22" />
    </button>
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
  `,
})
export class VolcanoMarker {
  private readonly i18n = inject(I18nService);

  readonly volcano = input.required<Volcano>();
  readonly selected = output<void>();
  readonly focused = output<void>();

  protected readonly label = computed(() => {
    const v = this.volcano();
    const lang = this.i18n.language();
    return [
      localize(v.name, lang),
      localize(v.country, lang),
      this.i18n.t(TYPE_KEYS[v.type]),
      this.i18n.t(STATUS_KEYS[v.status]),
    ].join(', ');
  });
}
