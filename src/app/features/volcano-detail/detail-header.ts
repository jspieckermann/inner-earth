import { IMAGE_LOADER, ImageLoaderConfig, NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { Volcano } from '../../core/volcanoes/volcano';
import { DetailImage } from './content/volcano-detail-content';

/** Bilddateien liegen als `<basePath>-800.webp` und `<basePath>-1600.webp` vor. */
export function detailImageLoader(config: ImageLoaderConfig): string {
  const width = config.width !== undefined && config.width <= 800 ? 800 : 1600;
  return `${config.src}-${width}.webp`;
}

/** Kopfbereich: großes Bild mit Nachweis, Land, Name als Hauptüberschrift und Kurzbeschreibung. */
@Component({
  selector: 'app-detail-header',
  imports: [NgOptimizedImage, LocalizePipe],
  providers: [{ provide: IMAGE_LOADER, useValue: detailImageLoader }],
  host: { class: 'flex flex-col gap-3' },
  template: `
    <figure class="m-0 flex flex-col gap-1">
      <div class="relative h-[clamp(12.5rem,30vw,20rem)] overflow-hidden rounded-xl bg-ocean-700">
        <img
          [ngSrc]="image().basePath"
          ngSrcset="800w, 1600w"
          sizes="(min-width: 1080px) 1000px, 100vw"
          fill
          [alt]="image().alt | loc"
          priority
          class="object-cover"
        />
      </div>
      <figcaption class="text-xs text-ink-subtle">{{ credit() }}</figcaption>
    </figure>
    <div class="flex max-w-3xl flex-col gap-1">
      <p class="m-0 text-sm font-semibold text-lava-300">{{ volcano().country | loc }}</p>
      <h1 class="m-0 font-display text-[clamp(1.875rem,4vw,2.5rem)] leading-tight font-bold">{{ volcano().name | loc }}</h1>
      @if (volcano().summary; as summary) {
        <p class="m-0 text-[17px] text-ink-muted">{{ summary | loc }}</p>
      }
    </div>
  `,
})
export class DetailHeader {
  private readonly i18n = inject(I18nService);
  readonly volcano = input.required<Volcano>();
  readonly image = input.required<DetailImage>();

  protected readonly credit = computed(() =>
    this.i18n.t('detail.imageCredit').replace('{credit}', this.image().credit[this.i18n.language()]),
  );
}
