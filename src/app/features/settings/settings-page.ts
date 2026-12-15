import { Component, effect, inject, signal, untracked } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { I18nService, Language } from '../../core/i18n/i18n.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { SettingsService } from '../../core/settings/settings.service';

interface SettingsModel {
  language: Language;
  reduceMotion: boolean;
}

const LANGUAGE_OPTIONS: readonly { value: Language; label: string }[] = [
  { value: 'de', label: 'Deutsch' },
  { value: 'en', label: 'English' },
];

const SOURCES = [
  { name: 'Natural Earth', url: 'https://www.naturalearthdata.com/', textKey: 'settings.naturalEarth' },
  { name: 'MapLibre GL JS', url: 'https://maplibre.org/', textKey: 'settings.maplibre' },
] as const;

/** Tab „Einstellungen / Über / Quellen“: Sprache, Animationen, Über Inside Earth, Quellen. */
@Component({
  selector: 'app-settings-page',
  imports: [FormField, TranslatePipe],
  host: { class: 'block' },
  template: `
    <div class="mx-auto flex max-w-190 flex-col gap-5 px-4 py-8 md:px-6 md:py-12">
      <h1 class="m-0 mb-2 font-display text-3xl font-bold tracking-tight md:text-4xl">{{ 'nav.settings' | t }}</h1>

      <section class="card">
        <fieldset class="m-0 border-0 p-0">
          <legend class="card-title mb-3 p-0">{{ 'settings.language' | t }}</legend>
          <div class="flex flex-wrap gap-3">
            @for (option of languageOptions; track option.value) {
              <label class="choice" [lang]="option.value">
                <input type="radio" [value]="option.value" [formField]="settingsForm.language" />
                {{ option.label }}
              </label>
            }
          </div>
        </fieldset>
      </section>

      <section class="card" aria-labelledby="settings-animations">
        <h2 id="settings-animations" class="card-title mt-0 mb-3">{{ 'settings.animations' | t }}</h2>
        <label class="flex min-h-12 cursor-pointer items-center gap-3 text-base">
          <input type="checkbox" [formField]="settingsForm.reduceMotion" aria-describedby="settings-animations-help" />
          {{ 'settings.reduceMotion' | t }}
        </label>
        <p id="settings-animations-help" class="m-0 ml-8 text-sm leading-normal text-ink-subtle">
          {{ 'settings.reduceMotionHelp' | t }}
        </p>
      </section>

      <section class="card" aria-labelledby="settings-about">
        <h2 id="settings-about" class="card-title mt-0 mb-3">{{ 'settings.about' | t }}</h2>
        <p class="m-0 mb-4 text-base leading-relaxed text-ink-muted">{{ 'settings.aboutText' | t }}</p>
        <p class="m-0 font-display text-xl font-semibold text-lava-300">„{{ 'settings.motto' | t }}“</p>
      </section>

      <section class="card" aria-labelledby="settings-sources">
        <h2 id="settings-sources" class="card-title mt-0 mb-3">{{ 'settings.sources' | t }}</h2>
        <ul class="m-0 flex list-none flex-col gap-3.5 p-0">
          @for (source of sources; track source.url) {
            <li class="text-base leading-normal">
              <a [href]="source.url" target="_blank" rel="noopener noreferrer"
                >{{ source.name }}<span class="sr-only"> ({{ 'settings.newTab' | t }})</span></a
              >
              – <span class="text-ink-muted">{{ source.textKey | t }}</span>
            </li>
          }
        </ul>
      </section>
    </div>
  `,
  styles: `
    .card {
      padding: 1.5rem;
      background: var(--color-basalt-900);
      border: 1px solid var(--color-basalt-700);
      border-radius: 1rem;
    }
    .card-title {
      font-family: var(--font-display);
      font-size: 1.375rem;
      font-weight: 600;
    }
    .choice {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      min-height: 3rem;
      padding: 0 1.125rem;
      border: 1px solid var(--color-basalt-600);
      border-radius: 0.75rem;
      cursor: pointer;
    }
    .choice:has(input:checked) {
      border-color: var(--color-lava-500);
    }
    input {
      width: 1.25rem;
      height: 1.25rem;
      margin: 0;
      accent-color: var(--color-lava-500);
    }
  `,
})
export class SettingsPage {
  private readonly i18n = inject(I18nService);
  private readonly settings = inject(SettingsService);

  protected readonly languageOptions = LANGUAGE_OPTIONS;
  protected readonly sources = SOURCES;

  private readonly model = signal<SettingsModel>({
    language: this.i18n.language(),
    reduceMotion: this.settings.reduceMotion(),
  });
  protected readonly settingsForm = form(this.model);

  constructor() {
    // Nur Änderungen im Formular übernehmen; die Dienste selbst lösen das Effect nicht aus.
    effect(() => {
      const { language, reduceMotion } = this.model();
      untracked(() => {
        if (language !== this.i18n.language()) this.i18n.setLanguage(language);
        if (reduceMotion !== this.settings.reduceMotion()) this.settings.setReduceMotion(reduceMotion);
      });
    });
  }
}
