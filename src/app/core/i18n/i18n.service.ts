import { computed, DOCUMENT, inject, Service, signal } from '@angular/core';
import { StorageService } from '../storage.service';
import { DE, Dictionary, TranslationKey } from './de';
import { EN } from './en';

export type Language = 'de' | 'en';

export const LANGUAGES: readonly Language[] = ['de', 'en'];
export const LANGUAGE_STORAGE_KEY = 'inside-earth.language';

const DICTIONARIES: Record<Language, Dictionary> = { de: DE, en: EN };

function isLanguage(value: unknown): value is Language {
  return LANGUAGES.includes(value as Language);
}

/** Hält die aktive Sprache (Start: Deutsch), übersetzt Schlüssel und merkt sich die Wahl auf dem Gerät. */
@Service()
export class I18nService {
  private readonly storage = inject(StorageService);
  private readonly document = inject(DOCUMENT);

  private readonly current = signal<Language>(this.restore());
  readonly language = this.current.asReadonly();
  private readonly dictionary = computed(() => DICTIONARIES[this.current()]);

  constructor() {
    this.applyDocumentLanguage();
  }

  setLanguage(language: Language): void {
    this.current.set(language);
    this.storage.set(LANGUAGE_STORAGE_KEY, language);
    this.applyDocumentLanguage();
  }

  t(key: TranslationKey): string {
    return this.dictionary()[key];
  }

  private restore(): Language {
    const stored = this.storage.get(LANGUAGE_STORAGE_KEY);
    return isLanguage(stored) ? stored : 'de';
  }

  private applyDocumentLanguage(): void {
    this.document.documentElement.lang = this.current();
  }
}
