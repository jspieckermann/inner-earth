import { Component, computed, inject, input } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { Localized, Volcano } from '../../core/volcanoes/volcano';
import {
  formatCoordinates,
  formatElevation,
  formatLastEruption,
  STATUS_HINT_KEYS,
  STATUS_KEYS,
  TYPE_KEYS,
} from '../../core/volcanoes/volcano-format';
import { VolcanoSymbol } from '../../shared/volcano-symbol';

/** Steckbrief: dieselben Werte und Formate wie die Vorschau-Karte, dazu Lage und Plattensituation. */
@Component({
  selector: 'app-detail-profile',
  imports: [TranslatePipe, LocalizePipe, VolcanoSymbol],
  template: `
    <dl class="m-0 grid grid-cols-[repeat(auto-fit,minmax(12.5rem,1fr))] gap-x-8">
      <div class="item">
        <dt>{{ 'preview.elevation' | t }}</dt>
        <dd>{{ elevation() }}</dd>
      </div>
      <div class="item">
        <dt>{{ 'preview.type' | t }}</dt>
        <dd>{{ typeKey() | t }}</dd>
      </div>
      <div class="item">
        <dt>{{ 'preview.status' | t }}</dt>
        <dd>
          <span class="inline-flex items-center gap-1.5">
            <app-volcano-symbol [status]="volcano().status" [type]="volcano().type" [size]="16" [detail]="true" />
            {{ statusKey() | t }}
          </span>
          <span class="block text-[13px] font-normal text-ink-subtle">{{ statusHintKey() | t }}</span>
        </dd>
      </div>
      <div class="item">
        <dt>{{ 'preview.lastEruption' | t }}</dt>
        <dd>{{ lastEruption() }}</dd>
      </div>
      <div class="item">
        <dt>{{ 'detail.location' | t }}</dt>
        <dd>{{ coordinates() }}</dd>
      </div>
      <div class="item">
        <dt>{{ 'detail.plates' | t }}</dt>
        <dd class="text-[15px] font-normal">{{ plateSetting() | loc }}</dd>
      </div>
    </dl>
  `,
  styles: `
    .item {
      padding: 0.375rem 0;
    }
    dt {
      font-size: 0.8125rem;
      color: var(--color-ink-subtle);
    }
    dd {
      margin: 0;
      font-weight: 600;
    }
  `,
})
export class DetailProfile {
  private readonly i18n = inject(I18nService);
  readonly volcano = input.required<Volcano>();
  readonly plateSetting = input.required<Localized>();

  private readonly t = (key: Parameters<I18nService['t']>[0]) => this.i18n.t(key);

  protected readonly typeKey = computed(() => TYPE_KEYS[this.volcano().type]);
  protected readonly statusKey = computed(() => STATUS_KEYS[this.volcano().status]);
  protected readonly statusHintKey = computed(() => STATUS_HINT_KEYS[this.volcano().status]);
  protected readonly elevation = computed(() =>
    formatElevation(this.volcano().elevation, this.i18n.language(), this.t),
  );
  protected readonly lastEruption = computed(() =>
    formatLastEruption(this.volcano().lastEruption, this.i18n.language(), this.t),
  );
  protected readonly coordinates = computed(() =>
    formatCoordinates(this.volcano().coordinates, this.i18n.language()),
  );
}
