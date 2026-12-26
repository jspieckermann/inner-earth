import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { TranslationKey } from '../../core/i18n/de';
import { I18nService, Language } from '../../core/i18n/i18n.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { VOLCANO_DATA_META } from '../../core/volcanoes/volcano-data-meta';

interface SettingsModel {
  language: Language;
}

const LANGUAGE_OPTIONS: readonly { value: Language; label: string }[] = [
  { value: 'de', label: 'Deutsch' },
  { value: 'en', label: 'English' },
];

interface Source {
  name: string;
  url: string;
  textKey: TranslationKey;
  /** Einzelquellen und Bedingungen. */
  links?: readonly { url: string; textKey: TranslationKey }[];
}

const SOURCES: readonly Source[] = [
  {
    name: 'Natural Earth',
    url: 'https://www.naturalearthdata.com/',
    textKey: 'settings.naturalEarth',
    links: [{ url: 'https://www.naturalearthdata.com/about/terms-of-use/', textKey: 'settings.terms' }],
  },
  {
    name: 'ETOPO1, GMTED2010 (Terrain Tiles)',
    url: 'https://registry.opendata.aws/terrain-tiles/',
    textKey: 'settings.elevation',
    links: [
      { url: 'https://doi.org/10.7289/V5C8276M', textKey: 'settings.etopo1' },
      { url: 'https://www.usgs.gov/coastal-changes-and-impacts/gmted2010', textKey: 'settings.gmted' },
      { url: 'https://github.com/tilezen/joerd/blob/master/docs/attribution.md', textKey: 'settings.licenceNotes' },
    ],
  },
  {
    name: 'NASA Blue Marble (2002)',
    url: 'https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg',
    textKey: 'settings.blueMarble',
  },
  { name: 'MapLibre GL JS', url: 'https://maplibre.org/', textKey: 'settings.maplibre' },
];

const GVP_URL = 'https://volcano.si.edu/';
const PLATES_URL = 'https://github.com/fraxen/tectonicplates';
const PLATES_LICENSE_URL = 'https://opendatacommons.org/licenses/by/1-0/';
const PLATES_ARTICLE_URL = 'https://doi.org/10.1029/2001GC000252';
const GVP_TERMS_URL = 'https://volcano.si.edu/gvp_termsofuse.cfm';

/** Tab „Einstellungen / Über / Quellen“: Sprache, Über Inside Earth, Quellen. */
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
              @if (source.links; as links) {
                <span class="mt-1 block text-sm text-ink-muted">
                  @for (link of links; track link.url) {
                    @if (!$first) {
                      ·
                    }
                    <a [href]="link.url" target="_blank" rel="noopener noreferrer"
                      >{{ link.textKey | t }}<span class="sr-only"> ({{ 'settings.newTab' | t }})</span></a
                    >
                  }
                </span>
              }
            </li>
          }
          <li class="text-base leading-normal">
            <a [href]="gvpUrl" target="_blank" rel="noopener noreferrer"
              >Global Volcanism Program, Smithsonian Institution<span class="sr-only"> ({{ 'settings.newTab' | t }})</span></a
            >
            – <span class="text-ink-muted">{{ gvpText() }}</span>
            <span class="mt-1 block text-sm text-ink-muted"
              >{{ gvpCitation() }}
              <a [href]="doiUrl" target="_blank" rel="noopener noreferrer"
                >{{ doiUrl }}<span class="sr-only"> ({{ 'settings.newTab' | t }})</span></a
              >
              ·
              <a [href]="gvpTermsUrl" target="_blank" rel="noopener noreferrer"
                >{{ 'settings.terms' | t }}<span class="sr-only"> ({{ 'settings.newTab' | t }})</span></a
              ></span
            >
          </li>
          <li class="text-base leading-normal">
            <a [href]="platesUrl" target="_blank" rel="noopener noreferrer"
              >PB2002 – World tectonic plates and boundaries<span class="sr-only"> ({{ 'settings.newTab' | t }})</span></a
            >
            – <span class="text-ink-muted">{{ 'settings.plates' | t }}</span>
            <span class="mt-1 block text-sm text-ink-muted"
              ><a [href]="platesLicenseUrl" target="_blank" rel="noopener noreferrer"
                >{{ 'settings.platesLicense' | t }}<span class="sr-only"> ({{ 'settings.newTab' | t }})</span></a
              >
              ·
              <a [href]="platesArticleUrl" target="_blank" rel="noopener noreferrer"
                >{{ 'settings.platesArticle' | t }}<span class="sr-only"> ({{ 'settings.newTab' | t }})</span></a
              ></span
            >
          </li>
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

  protected readonly languageOptions = LANGUAGE_OPTIONS;
  protected readonly sources = SOURCES;
  protected readonly gvpUrl = GVP_URL;
  protected readonly gvpTermsUrl = GVP_TERMS_URL;
  protected readonly platesUrl = PLATES_URL;
  protected readonly platesLicenseUrl = PLATES_LICENSE_URL;
  protected readonly platesArticleUrl = PLATES_ARTICLE_URL;
  protected readonly doiUrl = `https://doi.org/${VOLCANO_DATA_META.doi}`;

  /** Nachweis der Vulkandaten mit Version und Datenstand (Abrufdatum) der Datenbank. */
  protected readonly gvpText = computed(() => {
    const dataDate = new Intl.DateTimeFormat(this.i18n.language(), { dateStyle: 'long', timeZone: 'UTC' }).format(
      new Date(VOLCANO_DATA_META.retrieved),
    );
    return this.i18n.t('settings.gvp').replace('{version}', VOLCANO_DATA_META.version).replace('{dataDate}', dataDate);
  });
  protected readonly gvpCitation = computed(() =>
    this.i18n
      .t('settings.gvpCitation')
      .replace('{year}', String(VOLCANO_DATA_META.citationYear))
      .replace('{version}', VOLCANO_DATA_META.version)
      .replace('{citationDate}', VOLCANO_DATA_META.citationDate),
  );

  private readonly model = signal<SettingsModel>({
    language: this.i18n.language(),
  });
  protected readonly settingsForm = form(this.model);

  constructor() {
    // Nur Änderungen im Formular übernehmen; der Dienst selbst löst das Effect nicht aus.
    effect(() => {
      const { language } = this.model();
      untracked(() => {
        if (language !== this.i18n.language()) this.i18n.setLanguage(language);
      });
    });
  }
}
