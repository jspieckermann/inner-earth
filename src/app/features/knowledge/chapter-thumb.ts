import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import type { KnowledgeEntry } from './chapters';

/** Kleines Bild eines Eintrags der Kapitelübersicht; reine Illustration, daher mit leerem Alternativtext. */
@Component({
  selector: 'app-chapter-thumb',
  imports: [NgOptimizedImage],
  host: { class: 'block' },
  template: `
    <img [ngSrc]="src()" width="480" height="352" alt="" [priority]="priority()" class="block h-auto w-full rounded-lg" />
  `,
})
export class ChapterThumb {
  readonly chapter = input.required<KnowledgeEntry['id']>();
  /** Für das erste Bild der Übersicht: sofort laden. */
  readonly priority = input(false);
  protected readonly src = computed(() => `images/knowledge/thumbs/${this.chapter()}.webp`);
}
