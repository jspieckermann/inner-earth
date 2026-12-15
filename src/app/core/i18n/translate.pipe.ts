import { inject, Pipe, PipeTransform } from '@angular/core';
import { TranslationKey } from './de';
import { I18nService } from './i18n.service';

/** Übersetzt einen Schlüssel in die aktive Sprache und folgt einem Sprachwechsel. */
@Pipe({ name: 't', pure: false })
export class TranslatePipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform(key: TranslationKey): string {
    return this.i18n.t(key);
  }
}
