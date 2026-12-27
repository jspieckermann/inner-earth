import { afterNextRender, Component, DestroyRef, DOCUMENT, ElementRef, inject, Injector, input, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { GlossaryEntry } from '../core/glossary/glossary-entry';
import { LocalizePipe } from '../core/i18n/localize.pipe';
import { TranslatePipe } from '../core/i18n/translate.pipe';

/** Abstand der Karte zum Begriff und zum Bildschirmrand. */
const GAP_PX = 6;
const EDGE_PX = 12;

let nextId = 0;

/**
 * Fachbegriff im Fließtext, der seine Erklärung als kleine Karte öffnet. Die Karte ist ein Popover des Browsers: Er schließt
 * sie bei Escape, bei Klick daneben und wenn eine andere öffnet. Sie steht direkt hinter dem Begriff, damit Tab in ihren
 * Link führt, und enthält nur Elemente, die in einem Absatz erlaubt sind.
 */
@Component({
  selector: 'app-glossary-term',
  imports: [RouterLink, LocalizePipe, TranslatePipe],
  template: `<button
      #button
      type="button"
      class="term"
      aria-haspopup="dialog"
      [attr.popovertarget]="id"
      [attr.aria-expanded]="open()"
      [attr.data-term]="entry().id"
      [textContent]="text()"
    ></button
    ><span
      #card
      popover="auto"
      role="dialog"
      class="card"
      [id]="id"
      [attr.aria-label]="entry().name | loc"
      [style.left.px]="position()?.left"
      [style.top.px]="position()?.top"
      [style.visibility]="position() ? 'visible' : 'hidden'"
      (beforetoggle)="onToggle($event)"
    >
      @if (open()) {
        <strong class="block font-semibold text-lava-300">{{ entry().name | loc }}</strong><span class="block">{{ entry().text | loc }}</span>
        @if (entry().article; as article) {
          <a
            class="mt-1 inline-flex min-h-11 items-center font-semibold"
            [routerLink]="['/knowledge', article.chapter]"
            [fragment]="article.section"
            (click)="close()"
            >{{ 'glossary.more' | t }}<span class="sr-only">: {{ entry().name | loc }}</span></a
          >
        }
      }
    </span>`,
  styles: `
    .term {
      display: inline;
      padding: 0;
      border: 0;
      background: none;
      color: inherit;
      font: inherit;
      text-align: inherit;
      text-decoration: underline dotted var(--color-focus) 1.5px;
      text-underline-offset: 3px;
      cursor: help;
    }
    .term:hover,
    .term[aria-expanded='true'] {
      color: var(--color-focus);
    }
    .card {
      position: fixed;
      inset: auto;
      box-sizing: border-box;
      width: max-content;
      max-width: min(20rem, calc(100vw - 1.5rem));
      max-height: calc(100vh - 1.5rem);
      margin: 0;
      padding: 0.625rem 0.875rem;
      overflow: auto;
      border: 1px solid var(--color-basalt-600);
      border-radius: 0.75rem;
      background: var(--color-basalt-800);
      color: var(--color-ink);
      font-size: 0.9375rem;
      font-weight: 400;
      line-height: 1.4;
      text-align: left;
      box-shadow: 0 8px 24px rgb(0 0 0 / 0.5);
    }
  `,
})
export class GlossaryTerm {
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  private readonly button = viewChild.required<ElementRef<HTMLElement>>('button');
  private readonly card = viewChild.required<ElementRef<HTMLElement>>('card');

  readonly entry = input.required<GlossaryEntry>();
  /** Der Begriff so, wie er im Text steht. */
  readonly text = input.required<string>();

  protected readonly id = `glossary-term-${nextId++}`;
  protected readonly open = signal(false);
  /** Lage der offenen Karte; `undefined`, bis ihre Größe bekannt ist. */
  protected readonly position = signal<{ left: number; top: number } | undefined>(undefined);
  /** Räumt die Lauscher auf, die nur bei offener Karte gebraucht werden. */
  private stopListening: (() => void) | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stopListening?.());
  }

  protected onToggle(event: Event): void {
    const open = (event as ToggleEvent).newState === 'open';
    this.open.set(open);
    this.position.set(undefined);
    this.stopListening?.();
    if (!open) return;
    this.listen();
    afterNextRender(() => this.position.set(this.place()), { injector: this.injector });
  }

  protected close(): void {
    this.card().nativeElement.hidePopover();
  }

  /** Beim Scrollen und bei neuer Fenstergröße schließt die Karte, weil sie sonst neben ihrem Begriff stünde. */
  private listen(): void {
    const listening = new AbortController();
    const { signal } = listening;
    const window = this.document.defaultView;
    const closeOnScroll = (event: Event) => {
      if (event.target !== this.card().nativeElement) this.close();
    };
    this.document.addEventListener('scroll', closeOnScroll, { capture: true, signal });
    window?.addEventListener('resize', () => this.close(), { signal });
    // Vor allen anderen: Vorschau-Karte und Kartenoptionen hören ebenfalls auf Escape und sollen offen bleiben.
    this.document.addEventListener('keydown', (event) => this.onKeydown(event), {
      capture: true,
      signal,
    });
    this.stopListening = () => listening.abort();
  }

  private onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    this.close();
    this.button().nativeElement.focus({ preventScroll: true });
  }

  /** Unter dem Begriff, bei zu wenig Platz darüber, und immer ganz im Bildschirm. */
  private place(): { left: number; top: number } {
    const term = this.button().nativeElement.getBoundingClientRect();
    const card = this.card().nativeElement.getBoundingClientRect();
    const { clientWidth, clientHeight } = this.document.documentElement;
    const within = (value: number, size: number, available: number) => Math.max(EDGE_PX, Math.min(value, available - size - EDGE_PX));
    const below = term.bottom + GAP_PX;
    const fitsBelow = below + card.height + EDGE_PX <= clientHeight;
    return {
      left: within(term.left, card.width, clientWidth),
      top: within(fitsBelow ? below : term.top - GAP_PX - card.height, card.height, clientHeight),
    };
  }
}
