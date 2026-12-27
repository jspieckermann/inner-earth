import { afterNextRender, Component, computed, DestroyRef, effect, ElementRef, inject, Injector, input, resource } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { PageNameService } from '../../core/page-name.service';
import { TOP_VOLCANOES } from '../../core/volcanoes/famous-volcanoes';
import { DetailSources } from '../../shared/detail-sources';
import { HeaderImage } from '../../shared/header-image';
import { findArticle } from './chapters';
import { EarthHeatGraphic } from './graphics/earth-heat-graphic';
import { EarthLayersGraphic } from './graphics/earth-layers-graphic';
import { HOW_VOLCANOES_FORM_GRAPHICS } from './graphics/how-volcanoes-form-graphics';
import { LabeledGraphic } from './graphics/labeled-graphic';
import { MagmaLavaGraphic } from './graphics/magma-lava-graphic';

/**
 * Kapitel des Vulkanwissens unter `/knowledge/<kapitel>` mit festem Aufbau: Kopf, „Das Wichtigste“, Abschnitte mit
 * Grafik und aufklappbarer Vertiefung, Beispielvulkane, Quellen. Der Titel des Kapitels steht im Browsertitel, solange
 * die Seite offen ist. Nennt die Adresse einen Abschnitt (`#hotspots`), beginnt die Seite dort.
 */
@Component({
  selector: 'app-knowledge-chapter-page',
  imports: [
    RouterLink,
    LocalizePipe,
    TranslatePipe,
    HeaderImage,
    DetailSources,
    EarthLayersGraphic,
    EarthHeatGraphic,
    MagmaLavaGraphic,
    LabeledGraphic,
  ],
  host: { class: 'block' },
  template: `
    @if (article(); as a) {
      <article class="mx-auto flex max-w-[65rem] flex-col gap-7 px-5 pt-2 pb-14">
        <div class="flex flex-col gap-3">
          <a routerLink="/knowledge" class="inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-semibold">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
            {{ 'knowledge.allChapters' | t }}
          </a>
          @if (loaded(); as c) {
            <app-header-image [image]="c.image" />
          }
          <div class="flex max-w-3xl flex-col gap-1">
            <h1 class="m-0 font-display text-[clamp(1.875rem,4vw,2.5rem)] leading-tight font-bold">{{ a.title | loc }}</h1>
            @if (loaded(); as c) {
              <p class="m-0 text-[17px] text-ink-muted">{{ c.lead | loc }}</p>
              <p class="m-0 text-[13px] text-ink-subtle">{{ readingTime() }}</p>
            }
          </div>
        </div>

        @if (content.error()) {
          <p role="alert" class="m-0">{{ 'knowledge.loadError' | t }}</p>
        }

        @if (loaded(); as c) {
          <section aria-labelledby="key-points-title" class="flex flex-wrap gap-x-10 gap-y-2 border-t border-basalt-800 pt-7">
            <h2 id="key-points-title" class="m-0 flex-[0_0_12.5rem] font-display text-xl leading-snug font-bold">
              {{ 'knowledge.keyPoints' | t }}
            </h2>
            <ul class="m-0 flex min-w-0 flex-[1_1_35rem] list-disc flex-col gap-1 pl-5">
              @for (point of c.keyPoints; track $index) {
                <li>{{ point | loc }}</li>
              }
            </ul>
          </section>

          @for (section of c.sections; track section.id) {
            <section [id]="section.id" [attr.aria-labelledby]="section.id + '-title'" class="flex flex-wrap gap-x-10 gap-y-2 border-t border-basalt-800 pt-7">
              <h2 [id]="section.id + '-title'" tabindex="-1" class="m-0 scroll-mt-4 flex-[0_0_12.5rem] font-display text-xl leading-snug font-bold">
                {{ section.heading | loc }}
              </h2>
              <div class="flex min-w-0 flex-[1_1_35rem] flex-col gap-3.5">
                @for (paragraph of section.intro; track $index) {
                  <p class="m-0">{{ paragraph | loc }}</p>
                }
                @switch (section.graphic) {
                  @case ('earth-layers') {
                    <app-earth-layers-graphic />
                  }
                  @case ('earth-heat') {
                    <app-earth-heat-graphic />
                  }
                  @case ('magma-lava') {
                    <app-magma-lava-graphic />
                  }
                  @case ('plate-map') {
                    <app-labeled-graphic [graphic]="graphics['plate-map']" />
                  }
                  @case ('rift') {
                    <app-labeled-graphic [graphic]="graphics.rift" />
                  }
                  @case ('subduction') {
                    <app-labeled-graphic [graphic]="graphics.subduction" />
                  }
                  @case ('hotspot') {
                    <app-labeled-graphic [graphic]="graphics.hotspot" />
                  }
                }
                @for (paragraph of section.after; track $index) {
                  <p class="m-0">{{ paragraph | loc }}</p>
                }
                <details class="group rounded-[0.625rem] border border-basalt-700 px-3.5" data-curious>
                  <summary class="flex min-h-11 cursor-pointer list-none items-center gap-3 font-semibold text-focus [&::-webkit-details-marker]:hidden">
                    <span>{{ 'knowledge.curious' | t }}<span class="sr-only"> ({{ section.heading | loc }})</span></span>
                    <svg class="ml-auto flex-none transition-transform group-open:rotate-180" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </summary>
                  <div class="flex flex-col gap-2 pb-3 text-[15px] text-ink-muted">
                    @for (paragraph of section.curious; track $index) {
                      <p class="m-0">{{ paragraph | loc }}</p>
                    }
                  </div>
                </details>
              </div>
            </section>
          }

          <section aria-labelledby="examples-title" class="flex flex-wrap gap-x-10 gap-y-2 border-t border-basalt-800 pt-7">
            <h2 id="examples-title" class="m-0 flex-[0_0_12.5rem] font-display text-xl leading-snug font-bold">
              {{ 'knowledge.examples' | t }}
            </h2>
            <ul class="m-0 grid min-w-0 flex-[1_1_35rem] list-none grid-cols-[repeat(auto-fit,minmax(min(12rem,100%),1fr))] gap-x-8 gap-y-3 p-0">
              @for (example of examples(); track example.volcano.id) {
                <li>
                  <a [routerLink]="['/volcano', example.volcano.id]" class="inline-flex min-h-11 items-center font-semibold">{{
                    example.volcano.name | loc
                  }}</a>
                  <p class="m-0 text-[15px] text-ink-muted">{{ example.text | loc }}</p>
                </li>
              }
            </ul>
          </section>

          <section aria-labelledby="sources-title" class="border-t border-basalt-800 pt-7">
            <app-detail-sources [sources]="c.sources" [checkedOn]="c.lastChecked" headingId="sources-title" />
          </section>
        }
      </article>
    }
  `,
})
export class KnowledgeChapterPage {
  private readonly i18n = inject(I18nService);
  private readonly pageName = inject(PageNameService);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  /** Abschnitt aus der Adresse. */
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);
  protected readonly graphics = HOW_VOLCANOES_FORM_GRAPHICS;

  /** Kennung aus der Adresse `/knowledge/:chapter`; die Route lässt nur fertige Kapitel durch. */
  readonly chapter = input.required<string>();

  protected readonly article = computed(() => findArticle(this.chapter()));

  protected readonly content = resource({
    params: () => this.article()?.article,
    loader: ({ params }) => params.load(),
  });

  /** Geladener Inhalt; `undefined`, solange er lädt oder wenn das Laden scheitert. */
  protected readonly loaded = computed(() => (this.content.hasValue() ? this.content.value() : undefined));

  protected readonly readingTime = computed(() =>
    this.i18n.t('knowledge.readingTime').replace('{minutes}', String(this.article()?.article?.minutes ?? '')),
  );

  protected readonly examples = computed(() =>
    (this.loaded()?.examples ?? []).flatMap(({ volcanoId, text }) => {
      const volcano = TOP_VOLCANOES.find((v) => v.id === volcanoId);
      return volcano ? [{ volcano, text }] : [];
    }),
  );

  constructor() {
    effect(() => {
      const article = this.article();
      if (article) this.pageName.set(article.title);
      else this.pageName.clear();
    });
    // Erst wenn der Inhalt steht: Vorher gibt es den Abschnitt nicht, und die App setzt Fokus und Anfang der neuen Seite.
    effect(() => {
      const section = this.loaded()?.sections.find(({ id }) => id === this.fragment());
      if (section) afterNextRender(() => this.showSection(section.id), { injector: this.injector });
    });
    inject(DestroyRef).onDestroy(() => this.pageName.clear());
  }

  private showSection(id: string): void {
    const heading = this.host.nativeElement.querySelector<HTMLElement>(`#${id}-title`);
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: 'start' });
  }
}
