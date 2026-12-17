import { effect, inject, Injectable, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslationKey } from './i18n/de';
import { I18nService } from './i18n/i18n.service';
import { PageNameService } from './page-name.service';

/**
 * Setzt den Browsertitel „<Bereich> · Inside Earth“ in der aktiven Sprache; Routentitel sind Übersetzungsschlüssel.
 * Meldet eine Seite einen eigenen Namen (`PageNameService`), steht er statt des Bereichs im Titel.
 */
@Injectable()
export class I18nTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly i18n = inject(I18nService);
  private readonly pageName = inject(PageNameService);
  private readonly pageKey = signal<TranslationKey | undefined>(undefined);

  constructor() {
    super();
    effect(() => {
      const name = this.pageName.name();
      const key = this.pageKey();
      const app = this.i18n.t('app.title');
      const page = name ? name[this.i18n.language()] : key ? this.i18n.t(key) : undefined;
      this.title.setTitle(page ? `${page} · ${app}` : app);
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.pageKey.set(this.buildTitle(snapshot) as TranslationKey | undefined);
  }
}
