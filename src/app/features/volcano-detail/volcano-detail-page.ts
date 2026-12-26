import { Component, computed, DestroyRef, effect, inject, input, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { PageNameService } from '../../core/page-name.service';
import { hasDetailPage } from '../../core/volcanoes/detail-pages';
import { TOP_VOLCANOES } from '../../core/volcanoes/famous-volcanoes';
import { formatDate } from '../../core/volcanoes/volcano-format';
import { DetailSources } from '../../shared/detail-sources';
import { PlaceholderPage } from '../../shared/placeholder-page';
import { DETAIL_CONTENT } from './content';
import { DETAIL_SECTIONS, DetailSectionId, VolcanoDetailContent } from './content/volcano-detail-content';
import { CrossSectionView } from './cross-section';
import { DetailCards } from './detail-cards';
import { DetailHeader } from './detail-header';
import { DetailProfile } from './detail-profile';
import { EruptionTimeline } from './eruption-timeline';
import { KnowledgeBridge } from './knowledge-bridge';
import { PlateMiniMap } from './plate-mini-map';

/**
 * Vulkan-Detailseite unter `/volcano/<kennung>`. Mit fertigem Inhalt (Registry `DETAIL_CONTENT`) zeigt sie den festen
 * Aufbau aus `DETAIL_SECTIONS` in kompakter Form: Abschnitte durch feine Linien getrennt, auf breiten Bildschirmen die
 * Überschrift links neben dem Inhalt. Ohne Inhalt, oder wenn er sich nicht laden lässt, zeigt sie den Platzhalter. Der
 * Vulkanname steht im Browsertitel, solange die Seite offen ist.
 */
@Component({
  selector: 'app-volcano-detail-page',
  imports: [
    RouterLink,
    TranslatePipe,
    LocalizePipe,
    PlaceholderPage,
    DetailHeader,
    DetailProfile,
    PlateMiniMap,
    CrossSectionView,
    EruptionTimeline,
    KnowledgeBridge,
    DetailCards,
    DetailSources,
  ],
  host: { class: 'block' },
  template: `
    @if (shown(); as v) {
      <article class="mx-auto flex max-w-[65rem] flex-col gap-7 px-5 pt-2 pb-14">
        <div class="flex flex-col gap-3">
          <a routerLink="/map" class="inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-semibold">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" />
            </svg>
            {{ 'detail.backToMap' | t }}
          </a>
          @if (content.value(); as c) {
            <app-detail-header [volcano]="v" [image]="c.image" />
          } @else {
            <h1 class="m-0 font-display text-[clamp(1.875rem,4vw,2.5rem)] leading-tight font-bold">{{ v.name | loc }}</h1>
          }
        </div>

        @if (content.value(); as c) {
          @for (section of sections; track section.id) {
            <section [id]="section.id" [attr.aria-labelledby]="section.id + '-title'" class="border-t border-basalt-800 pt-7">
              @if (section.id === 'sources') {
                <app-detail-sources [sources]="c.sources" [checkedOn]="c.lastChecked" [headingId]="section.id + '-title'" />
              } @else {
                <div class="flex flex-wrap gap-x-10 gap-y-2">
                  <h2 [id]="section.id + '-title'" class="m-0 flex-[0_0_12.5rem] font-display text-xl leading-snug font-bold">
                    {{ section.headingKey | t }}
                  </h2>
                  <div class="flex min-w-0 flex-[1_1_35rem] flex-col gap-3.5">
                    @switch (section.id) {
                      @case ('profile') {
                        <app-detail-profile [volcano]="v" [plateSetting]="c.plateSetting" />
                      }
                      @case ('essentials') {
                        <ul class="m-0 flex list-inside flex-col gap-1 p-0">
                          @for (point of c.essentials; track $index) {
                            <li>{{ point | loc }}</li>
                          }
                        </ul>
                      }
                      @case ('formation') {
                        @for (paragraph of c.formation.paragraphs; track $index) {
                          <p class="m-0">{{ paragraph | loc }}</p>
                        }
                        <app-plate-mini-map class="mt-1" [volcanoId]="c.id" [map]="c.formation.map" />
                      }
                      @case ('structure') {
                        <app-cross-section [volcanoId]="c.id" [data]="c.structure" />
                      }
                      @case ('history') {
                        <app-eruption-timeline [timeline]="c.timeline" />
                      }
                      @case ('famous') {
                        <h3 class="m-0 text-base font-semibold">{{ c.famousEruption.title | loc }}</h3>
                        @for (paragraph of c.famousEruption.paragraphs; track $index) {
                          <p class="m-0">{{ paragraph | loc }}</p>
                        }
                        @if (c.famousEruption.note; as note) {
                          <p class="m-0 text-sm text-ink-subtle">{{ note | loc }}</p>
                        }
                      }
                      @case ('people') {
                        <app-detail-cards [cards]="c.people" />
                      }
                      @case ('today') {
                        <p class="m-0 text-[13px] text-ink-subtle" data-as-of>{{ asOf(c) }}</p>
                        @for (paragraph of c.today.paragraphs; track $index) {
                          <p class="m-0">{{ paragraph | loc }}</p>
                        }
                        <p class="m-0 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[15px]">
                          <svg class="flex-none text-lava-300" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                            <path d="M12 3 22 20H2Z" />
                            <path d="M12 10v4M12 17v.5" stroke-linecap="round" />
                          </svg>
                          <span>{{ 'detail.warnings' | t }}</span>
                          <a
                            [href]="c.today.monitoring.url"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex min-h-11 items-center font-semibold"
                            >{{ c.today.monitoring.label | loc }}<span aria-hidden="true">&nbsp;↗</span
                            ><span class="sr-only"> ({{ 'settings.newTab' | t }})</span></a
                          >
                        </p>
                      }
                      @case ('visit') {
                        <app-detail-cards [cards]="c.visit" />
                      }
                      @case ('facts') {
                        <app-detail-cards [cards]="c.facts" [highlight]="true" />
                      }
                    }
                    @for (bridge of bridgesFor(c, section.id); track $index) {
                      <app-knowledge-bridge [bridge]="bridge" />
                    }
                  </div>
                </div>
              }
            </section>
          }
        }
      </article>
    } @else {
      <app-placeholder-page headingKey="page.volcano" [showBackToMap]="true" />
    }
  `,
})
export class VolcanoDetailPage {
  private readonly i18n = inject(I18nService);
  private readonly pageName = inject(PageNameService);

  /** Kennung aus der Adresse `/volcano/:id`. */
  readonly id = input.required<string>();

  protected readonly sections = DETAIL_SECTIONS;

  /** Bekannter Vulkan mit fertiger Detailseite (siehe `DETAIL_PAGE_IDS`), sonst `undefined` (Platzhalter). */
  protected readonly volcano = computed(() => {
    const id = this.id();
    return hasDetailPage(id) ? TOP_VOLCANOES.find((v) => v.id === id) : undefined;
  });

  protected readonly content = resource({
    params: () => (this.volcano() ? this.id() : undefined),
    loader: ({ params }) => DETAIL_CONTENT[params](),
  });

  /** Der gezeigte Vulkan; `undefined`, wenn es keinen Inhalt gibt oder er sich nicht laden lässt (Platzhalter). */
  protected readonly shown = computed(() => (this.content.error() ? undefined : this.volcano()));

  constructor() {
    effect(() => {
      const volcano = this.shown();
      if (volcano) this.pageName.set(volcano.name);
      else this.pageName.clear();
    });
    inject(DestroyRef).onDestroy(() => this.pageName.clear());
  }

  protected bridgesFor(content: VolcanoDetailContent, section: DetailSectionId) {
    return content.bridges.filter((bridge) => bridge.section === section);
  }

  protected asOf(content: VolcanoDetailContent): string {
    return this.i18n.t('detail.asOf').replace('{date}', formatDate(content.today.asOf, this.i18n.language()));
  }
}
