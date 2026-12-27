import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { ChapterThumb } from './chapter-thumb';
import { KNOWLEDGE_CHAPTERS, THUMB_CREDITS } from './chapters';

/**
 * Kapitelübersicht unter `/knowledge`: alle Einträge nummeriert mit kleinem Bild. Fertige Kapitel sind verlinkt
 * und nennen die Lesezeit; die übrigen tragen „folgt“ und haben keinen Link.
 */
@Component({
  selector: 'app-knowledge-overview-page',
  imports: [RouterLink, LocalizePipe, TranslatePipe, ChapterThumb],
  host: { class: 'block' },
  template: `
    <div class="mx-auto flex max-w-[65rem] flex-col gap-6 px-5 pt-8 pb-14">
      <div class="flex flex-col gap-1.5">
        <h1 class="m-0 font-display text-[clamp(1.875rem,4vw,2.5rem)] leading-tight font-bold">{{ 'nav.knowledge' | t }}</h1>
        <p class="m-0 max-w-3xl text-[17px] text-ink-muted">{{ 'knowledge.lead' | t }}</p>
      </div>
      <ol class="m-0 grid list-none grid-cols-1 gap-x-10 p-0 md:grid-cols-2">
        @for (chapter of chapters; track chapter.id; let i = $index) {
          <li class="flex gap-4 border-t border-basalt-700 py-4" [attr.data-chapter]="chapter.id">
            <span class="w-8 flex-none font-display text-xl font-bold text-ink-subtle">{{ i + 1 }}</span>
            <div class="flex min-w-0 flex-1 flex-col gap-0.5">
              <h2 class="m-0 font-display text-xl leading-snug font-bold">
                @if (chapter.article) {
                  <a [routerLink]="['/knowledge', chapter.id]">{{ chapter.title | loc }}</a>
                } @else {
                  {{ chapter.title | loc }}
                }
              </h2>
              <p class="m-0 text-[15px] text-ink-muted">{{ chapter.summary | loc }}</p>
              <p class="m-0 text-[13px] text-ink-subtle">
                @if (chapter.article; as article) {
                  {{ readingTime(article.minutes) }}
                } @else {
                  {{ 'knowledge.soon' | t }}
                }
              </p>
            </div>
            <app-chapter-thumb class="w-26 flex-none" [chapter]="chapter.id" [priority]="i === 0" />
          </li>
        }
      </ol>
      <p class="m-0 text-xs text-ink-subtle">{{ thumbCredits | loc }}</p>
    </div>
  `,
})
export class KnowledgeOverviewPage {
  private readonly i18n = inject(I18nService);
  protected readonly chapters = KNOWLEDGE_CHAPTERS;
  protected readonly thumbCredits = THUMB_CREDITS;

  protected readingTime(minutes: number): string {
    return this.i18n.t('knowledge.readingTime').replace('{minutes}', String(minutes));
  }
}
