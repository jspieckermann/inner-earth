import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GLOSSARY } from '../../core/glossary/glossary';
import { I18nService } from '../../core/i18n/i18n.service';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { ChapterThumb } from './chapter-thumb';
import { GLOSSARY_ENTRY, KNOWLEDGE_CHAPTERS, KnowledgeChapter, KnowledgeEntry, THUMB_CREDITS } from './chapters';

/**
 * Kapitelübersicht unter `/knowledge`: die Kapitel mit Lesezeit und das Glossar mit der Anzahl seiner Begriffe, alle
 * nummeriert, verlinkt und mit kleinem Bild.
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
        @for (entry of entries; track entry.id; let i = $index) {
          <li class="flex gap-4 border-t border-basalt-700 py-4" [attr.data-chapter]="entry.id">
            <span class="w-8 flex-none font-display text-xl font-bold text-ink-subtle">{{ i + 1 }}</span>
            <div class="flex min-w-0 flex-1 flex-col gap-0.5">
              <h2 class="m-0 font-display text-xl leading-snug font-bold">
                <a [routerLink]="['/knowledge', entry.id]">{{ entry.title | loc }}</a>
              </h2>
              <p class="m-0 text-[15px] text-ink-muted">{{ entry.summary | loc }}</p>
              <p class="m-0 text-[13px] text-ink-subtle">{{ size(entry) }}</p>
            </div>
            <app-chapter-thumb class="w-26 flex-none" [chapter]="entry.id" [priority]="i === 0" />
          </li>
        }
      </ol>
      <p class="m-0 text-xs text-ink-subtle">{{ thumbCredits | loc }}</p>
    </div>
  `,
})
export class KnowledgeOverviewPage {
  private readonly i18n = inject(I18nService);
  protected readonly entries: readonly (KnowledgeChapter | KnowledgeEntry)[] = [...KNOWLEDGE_CHAPTERS, GLOSSARY_ENTRY];
  protected readonly thumbCredits = THUMB_CREDITS;

  /** Umfang eines Eintrags: Lesezeit des Kapitels oder Anzahl der Begriffe. */
  protected size(entry: KnowledgeChapter | KnowledgeEntry): string {
    return 'article' in entry
      ? this.i18n.t('knowledge.readingTime').replace('{minutes}', String(entry.article.minutes))
      : this.i18n.t('glossary.count').replace('{count}', String(GLOSSARY.length));
  }
}
