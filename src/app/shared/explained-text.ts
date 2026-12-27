import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { findTerms, TextPart } from '../core/glossary/find-terms';
import type { ArticleSection } from '../core/glossary/glossary-entry';
import { GlossaryService } from '../core/glossary/glossary.service';
import { I18nService } from '../core/i18n/i18n.service';
import type { Localized } from '../core/volcanoes/volcano';
import { GlossaryTerm } from './glossary-term';

/**
 * Textblock mit antippbaren Fachbegriffen. Der Text steht sofort da; die Kennzeichnung kommt hinzu, sobald das Glossar
 * geladen ist, und bleibt weg, wenn das Laden scheitert.
 */
@Component({
  selector: 'app-explained-text',
  imports: [GlossaryTerm, NgTemplateOutlet],
  host: { class: 'contents' },
  template: `
    @switch (format()) {
      @case ('paragraphs') {
        @for (parts of blocks(); track $index) {
          <p class="m-0">
            <ng-container [ngTemplateOutlet]="content" [ngTemplateOutletContext]="{ $implicit: parts }" />
          </p>
        }
      }
      @case ('list') {
        <ul class="m-0 flex min-w-0 list-disc flex-col gap-1 pl-5">
          @for (parts of blocks(); track $index) {
            <li>
              <ng-container [ngTemplateOutlet]="content" [ngTemplateOutletContext]="{ $implicit: parts }" />
            </li>
          }
        </ul>
      }
      @default {
        @for (parts of blocks(); track $index) {
          <ng-container [ngTemplateOutlet]="content" [ngTemplateOutletContext]="{ $implicit: parts }" />
        }
      }
    }
    <ng-template #content let-parts>
      @for (part of asParts(parts); track $index) {
        @if (part.entry; as entry) {
          <app-glossary-term [entry]="entry" [text]="part.text" />
        } @else {
          <ng-container>{{ part.text }}</ng-container>
        }
      }
    </ng-template>
  `,
})
export class ExplainedText {
  private readonly glossary = inject(GlossaryService);
  private readonly i18n = inject(I18nService);

  /** Absätze des Blocks: zweisprachig oder schon übersetzt. */
  readonly text = input.required<readonly (Localized | string)[]>();
  /** `inline` zeigt nur den Text, für einen Absatz mit eigenem Element. */
  readonly format = input<'paragraphs' | 'list' | 'inline'>('paragraphs');
  /** Kapitelabschnitt, in dem der Block steht: Begriffe, die er selbst erklärt, bleiben ohne Kennzeichnung. */
  readonly within = input<ArticleSection>();

  protected readonly blocks = computed<TextPart[][]>(() => {
    const language = this.i18n.language();
    const paragraphs = this.text().map((text) => (typeof text === 'string' ? text : text[language]));
    const index = this.glossary.index();
    return index ? findTerms(paragraphs, index, this.within()) : paragraphs.map((text) => [{ text }]);
  });

  constructor() {
    this.glossary.load();
  }

  protected asParts(parts: TextPart[]): TextPart[] {
    return parts;
  }
}
