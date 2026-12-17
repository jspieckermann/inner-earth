import { inject, Pipe, PipeTransform } from '@angular/core';
import type { Localized } from '../volcanoes/volcano';
import { I18nService } from './i18n.service';

/** Wählt aus einem zweisprachigen Text die aktive Sprache und folgt einem Sprachwechsel. */
@Pipe({ name: 'loc', pure: false })
export class LocalizePipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform(text: Localized): string {
    return text[this.i18n.language()];
  }
}
