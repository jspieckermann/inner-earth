import { Component, input } from '@angular/core';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { Volcano } from '../../core/volcanoes/volcano';
import { DetailImage } from '../../shared/editorial-content';
import { ExplainedText } from '../../shared/explained-text';
import { HeaderImage } from '../../shared/header-image';

/** Kopfbereich: großes Bild mit Nachweis, Land, Name als Hauptüberschrift und Kurzbeschreibung. */
@Component({
  selector: 'app-detail-header',
  imports: [HeaderImage, LocalizePipe, ExplainedText],
  host: { class: 'flex flex-col gap-3' },
  template: `
    <app-header-image [image]="image()" />
    <div class="flex max-w-3xl flex-col gap-1">
      <p class="m-0 text-sm font-semibold text-lava-300">{{ volcano().country | loc }}</p>
      <h1 class="m-0 font-display text-[clamp(1.875rem,4vw,2.5rem)] leading-tight font-bold">{{ volcano().name | loc }}</h1>
      @if (volcano().summary; as summary) {
        <p class="m-0 text-[17px] text-ink-muted"><app-explained-text [text]="[summary]" format="inline" /></p>
      }
    </div>
  `,
})
export class DetailHeader {
  readonly volcano = input.required<Volcano>();
  readonly image = input.required<DetailImage>();
}
