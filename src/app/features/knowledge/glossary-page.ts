import { afterNextRender, Component, computed, DestroyRef, effect, ElementRef, inject, Injector } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { GLOSSARY } from '../../core/glossary/glossary';
import type { GlossaryEntry } from '../../core/glossary/glossary-entry';
import { I18nService } from '../../core/i18n/i18n.service';
import { LocalizePipe } from '../../core/i18n/localize.pipe';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { PageNameService } from '../../core/page-name.service';
import { DetailSources } from '../../shared/detail-sources';
import { jumpTo } from '../../shared/jump-to';
import { findChapter, GLOSSARY_ENTRY } from './chapters';
import { GLOSSARY_LAST_CHECKED, GLOSSARY_SOURCES } from './content/glossary-sources';

interface LetterGroup {
  readonly letter: string;
  readonly entries: readonly GlossaryEntry[];
}

/** Erster Buchstabe ohne Umlautzeichen: „Übergang“ steht unter U. */
function initial(name: string): string {
  return name.charAt(0).normalize('NFD').charAt(0).toUpperCase();
}

/**
 * Glossar unter `/knowledge/glossary`: alle Fachbegriffe alphabetisch nach der eingestellten Sprache, mit Buchstabenleiste
 * und Links in die Kapitel. Nennt die Adresse einen Begriff (`#lahar`) oder Buchstaben (`#letter-L`), beginnt die Seite dort.
 */
@Component({
  selector: 'app-glossary-page',
  imports: [RouterLink, LocalizePipe, TranslatePipe, DetailSources],
  host: { class: 'block' },
  template: `
    <article class="mx-auto flex max-w-[65rem] flex-col gap-7 px-5 pt-2 pb-14">
      <div class="flex flex-col gap-3">
        <a routerLink="/knowledge" class="inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-semibold">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
          {{ 'knowledge.allChapters' | t }}
        </a>
        <h1 class="m-0 font-display text-[clamp(1.875rem,4vw,2.5rem)] leading-tight font-bold">
          {{ title | loc }}
        </h1>
        <p class="m-0 max-w-3xl text-[17px] text-ink-muted">{{ 'glossary.lead' | t }}</p>
        <nav [attr.aria-label]="'glossary.letters' | t">
          <ul class="m-0 -ml-2 flex list-none flex-wrap p-0">
            @for (group of groups(); track group.letter) {
              <li>
                <!-- Der Klick springt auch dann, wenn die Adresse den Buchstaben schon nennt. -->
                <a
                  [routerLink]="[]"
                  [fragment]="'letter-' + group.letter"
                  (click)="jump('letter-' + group.letter)"
                  class="flex size-11 items-center justify-center font-display text-lg font-bold"
                  >{{ group.letter }}</a
                >
              </li>
            }
          </ul>
        </nav>
      </div>

      @for (group of groups(); track group.letter) {
        <section [attr.aria-labelledby]="'letter-' + group.letter" class="flex flex-wrap gap-x-10 gap-y-2 border-t border-basalt-800 pt-5">
          <h2
            [id]="'letter-' + group.letter"
            tabindex="-1"
            class="m-0 scroll-mt-4 flex-[0_0_3rem] font-display text-2xl leading-snug font-bold text-lava-300"
          >
            {{ group.letter }}
          </h2>
          <dl class="m-0 flex min-w-0 flex-[1_1_18rem] flex-col gap-4">
            @for (entry of group.entries; track entry.id) {
              <div>
                <dt [id]="entry.id" tabindex="-1" class="scroll-mt-4 font-semibold">
                  {{ entry.name | loc }}
                </dt>
                <dd class="m-0">
                  {{ entry.text | loc }}
                  @if (entry.article; as article) {
                    <a class="mt-0.5 block w-fit py-1 text-[15px]" [routerLink]="['/knowledge', article.chapter]" [fragment]="article.section"
                      >{{ 'glossary.chapter' | t }}: {{ chapterTitle(article.chapter) }}<span class="sr-only"> ({{ entry.name | loc }})</span></a
                    >
                  }
                </dd>
              </div>
            }
          </dl>
        </section>
      }

      <section aria-labelledby="sources-title" class="border-t border-basalt-800 pt-7">
        <app-detail-sources [sources]="sources" [checkedOn]="lastChecked" headingId="sources-title" />
      </section>
    </article>
  `,
})
export class GlossaryPage {
  private readonly i18n = inject(I18nService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  /** Begriff oder Buchstabe aus der Adresse. */
  private readonly fragment = toSignal(inject(ActivatedRoute).fragment);

  protected readonly title = GLOSSARY_ENTRY.title;
  protected readonly sources = GLOSSARY_SOURCES;
  protected readonly lastChecked = GLOSSARY_LAST_CHECKED;

  protected readonly groups = computed<LetterGroup[]>(() => {
    const language = this.i18n.language();
    const { compare } = new Intl.Collator(language);
    const groups: { letter: string; entries: GlossaryEntry[] }[] = [];
    for (const entry of [...GLOSSARY].sort((a, b) => compare(a.name[language], b.name[language]))) {
      const letter = initial(entry.name[language]);
      const last = groups.at(-1);
      if (last?.letter === letter) last.entries.push(entry);
      else groups.push({ letter, entries: [entry] });
    }
    return groups;
  });

  constructor() {
    const pageName = inject(PageNameService);
    pageName.set(this.title);
    inject(DestroyRef).onDestroy(() => pageName.clear());

    const injector = inject(Injector);
    effect(() => {
      const target = this.fragment();
      if (target) afterNextRender(() => this.jump(target), { injector });
    });
  }

  protected jump(id: string): void {
    jumpTo(this.host.nativeElement, id);
  }

  protected chapterTitle(id: string): string {
    return findChapter(id)?.title[this.i18n.language()] ?? '';
  }
}
