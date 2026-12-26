import { Component, computed, input, model } from '@angular/core';
import { LocalizePipe } from '../core/i18n/localize.pipe';
import type { Localized } from '../core/volcanoes/volcano';

/** Wählbarer Teil einer Illustration mit Name und Erklärung. */
export interface IllustrationPart {
  readonly id: string;
  readonly label: Localized;
  readonly text: Localized;
}

/**
 * Auswahl der Teile einer Illustration: nummerierte Schalter in der Reihenfolge der Teile und darunter die Erklärung
 * des gewählten Teils, die Screenreadern angekündigt wird; weitere Angaben zum gewählten Teil lassen sich als Inhalt übergeben. Der gewählte Schalter ist invertiert und trägt `aria-pressed`.
 */
@Component({
  selector: 'app-part-picker',
  imports: [LocalizePipe],
  host: { class: 'flex flex-col gap-3' },
  template: `
    <div role="group" [attr.aria-label]="label()" class="flex flex-wrap gap-1.5">
      @for (part of parts(); track part.id; let i = $index) {
        <button type="button" class="part" [attr.aria-pressed]="part.id === selectedId()" [attr.data-part]="part.id" (click)="selectedId.set(part.id)">
          <span class="num" aria-hidden="true">{{ i + 1 }}</span>
          {{ part.label | loc }}
        </button>
      }
    </div>
    <div aria-live="polite" aria-atomic="true" class="flex flex-col gap-2">
      <p class="m-0 text-[15px] text-ink-muted">
        @if (selected(); as part) {
          <strong class="text-ink">{{ part.label | loc }}:&nbsp;</strong><span data-part-text>{{ part.text | loc }}</span>
        }
      </p>
      <ng-content />
    </div>
  `,
  styles: `
    .part {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      min-height: 2.75rem;
      padding: 0 0.75rem 0 0.5rem;
      border-radius: 999px;
      border: 1.5px solid var(--color-basalt-600);
      background: transparent;
      color: var(--color-ink);
      font: inherit;
      font-size: 0.875rem;
      font-weight: 600;
      cursor: pointer;
    }
    .part[aria-pressed='true'] {
      border-color: var(--color-ink);
      background: var(--color-ink);
      color: var(--color-basalt-950);
    }
    .num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1.375rem;
      height: 1.375rem;
      border-radius: 999px;
      background: var(--color-basalt-800);
      color: var(--color-ink);
      font-size: 0.75rem;
    }
    .part[aria-pressed='true'] .num {
      background: var(--color-basalt-950);
    }
  `,
})
export class PartPicker {
  readonly parts = input.required<readonly IllustrationPart[]>();
  /** Zugänglicher Name der Schaltergruppe. */
  readonly label = input.required<string>();
  readonly selectedId = model<string | undefined>();

  protected readonly selected = computed(() => this.parts().find((p) => p.id === this.selectedId()));
}
