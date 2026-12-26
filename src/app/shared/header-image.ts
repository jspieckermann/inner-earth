import { IMAGE_LOADER, NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { I18nService } from '../core/i18n/i18n.service';
import { LocalizePipe } from '../core/i18n/localize.pipe';
import { detailImageLoader } from './detail-image-loader';
import { DetailImage } from './editorial-content';

/** Kopfbild einer redaktionellen Seite in einem Rahmen fester Höhe, darunter der Bildnachweis. */
@Component({
  selector: 'app-header-image',
  imports: [NgOptimizedImage, LocalizePipe],
  providers: [{ provide: IMAGE_LOADER, useValue: detailImageLoader }],
  host: { class: 'block' },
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
  `,
})
export class HeaderImage {
  private readonly i18n = inject(I18nService);
  readonly image = input.required<DetailImage>();

  protected readonly credit = computed(() =>
    this.i18n.t('detail.imageCredit').replace('{credit}', this.image().credit[this.i18n.language()]),
  );
}
