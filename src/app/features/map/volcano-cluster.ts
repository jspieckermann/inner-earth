import { Component, computed, DestroyRef, inject, input, output, signal } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { formatNumber } from '../../core/volcanoes/volcano-format';

/** Ab diesen Anzahlen wird der Kreis eine Stufe größer (bis 10 · bis 50 · bis 200 · mehr). */
const SIZE_STEPS = [10, 50, 200] as const;
/** Durchmesser des Kreises je Stufe in Pixeln; der rote Ring liegt außen herum. */
const DIAMETERS = [30, 38, 48, 58] as const;
const LONG_PRESS_MS = 500;

export interface ClusterActivation {
  /** Per Tastatur (Enter, Leertaste) ausgelöst: Dann soll der Fokus nach dem Auflösen folgen. */
  readonly viaKeyboard: boolean;
}

export function sizeStep(count: number): number {
  const index = SIZE_STEPS.findIndex((max) => count <= max);
  return index === -1 ? SIZE_STEPS.length : index;
}

/**
 * Gruppe mehrerer Vulkane als Schaltfläche: Kreis mit Anzahl, Größe in vier Stufen, roter Außenring, sobald ein aktiver
 * Vulkan dabei ist. Die Vorschau (Tooltip) erscheint bei Mausberührung, Fokus und langem Drücken, bleibt beim Überfahren
 * stehen und schließt mit Escape (WCAG 1.4.13). Sie ist `aria-hidden`, weil das `aria-label` dasselbe sagt.
 * Kontraste: Rand und Zahl ink #f2ede6 auf basalt-900 ≈ 15:1, Rand gegen Ozean ≈ 11:1 und gegen Land ≈ 5,3:1.
 */
@Component({
  selector: 'app-volcano-cluster',
  host: {
    class: 'relative block',
    '[class.tooltip-open]': 'tooltipOpen()',
    '(mouseenter)': 'openTooltip()',
    '(mouseleave)': 'closeTooltip()',
    '(keydown.escape)': 'onEscape($event)',
  },
  template: `
    <button
      type="button"
      class="cluster"
      [class.has-active]="active() > 0"
      [style.--d.px]="diameter()"
      [attr.aria-label]="label()"
      [attr.data-count]="count()"
      (click)="onClick($event)"
      (focus)="openTooltip(); focused.emit()"
      (blur)="closeTooltip()"
      (pointerdown)="startLongPress($event)"
      (pointerup)="cancelLongPress()"
      (pointercancel)="cancelLongPress()"
      (contextmenu)="$event.preventDefault()"
    >
      <span class="disc">{{ countText() }}</span>
    </button>
    @if (tooltipOpen()) {
      <div class="tooltip" aria-hidden="true">
        <strong>{{ countLine() }}</strong>
        <span>{{ detailLine() }}</span>
        <span class="hint">{{ hint() }}</span>
      </div>
    }
  `,
  styles: `
    .cluster {
      display: flex;
      width: calc(var(--d) + 10px);
      height: calc(var(--d) + 10px);
      align-items: center;
      justify-content: center;
      padding: 0;
      border: 3px solid transparent;
      border-radius: 9999px;
      background: transparent;
      cursor: pointer;
      touch-action: manipulation;
    }
    .cluster.has-active {
      border-color: var(--color-ember-600);
      /* Dunkle Einfassung: Auf hellem Land hätte der rote Ring allein zu wenig Kontrast (gegen sie ≈ 4,1:1). */
      box-shadow:
        0 0 0 1.5px var(--color-basalt-950),
        inset 0 0 0 1.5px var(--color-basalt-950);
    }
    .disc {
      display: flex;
      width: var(--d);
      height: var(--d);
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      border: 2px solid var(--color-ink);
      border-radius: 9999px;
      background: rgb(28 26 23 / 0.92);
      color: var(--color-ink);
      font-family: var(--font-display);
      font-size: calc(var(--d) * 0.3);
      font-weight: 700;
    }
    .tooltip {
      position: absolute;
      bottom: calc(100% + 4px);
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      width: max-content;
      max-width: 15rem;
      padding: 0.5rem 0.75rem;
      background: var(--color-basalt-900);
      border: 1px solid var(--color-basalt-600);
      border-radius: 0.625rem;
      color: var(--color-ink-muted);
      font-size: 0.8125rem;
      line-height: 1.4;
      text-align: left;
    }
    .tooltip strong {
      color: var(--color-ink);
      font-family: var(--font-display);
      font-size: 0.9375rem;
    }
    .hint {
      color: var(--color-ink-subtle);
      font-size: 0.75rem;
    }
  `,
})
export class VolcanoCluster {
  private readonly i18n = inject(I18nService);

  readonly count = input.required<number>();
  readonly active = input.required<number>();
  /** Name des bekanntesten Vulkans der Startauswahl in der Gruppe (in beiden Sprachen), sonst `null`. */
  readonly famous = input<{ de: string; en: string } | null>(null);
  /** Die Vulkane liegen so dicht, dass ein Auslösen auffächert statt zu zoomen. */
  readonly spread = input(false);

  readonly activated = output<ClusterActivation>();
  readonly focused = output<void>();

  protected readonly tooltipOpen = signal(false);
  private longPressTimer: ReturnType<typeof setTimeout> | undefined;
  private suppressClick = false;

  protected readonly diameter = computed(() => DIAMETERS[sizeStep(this.count())]);
  protected readonly countText = computed(() => formatNumber(this.count(), this.i18n.language()));

  private readonly activeText = computed(() =>
    this.active() === 0
      ? this.i18n.t('cluster.activeNone')
      : this.i18n.t('cluster.activeSome').replace('{active}', formatNumber(this.active(), this.i18n.language())),
  );

  protected readonly label = computed(() =>
    this.i18n
      .t(this.spread() ? 'cluster.spreadLabel' : 'cluster.label')
      .replace('{count}', this.countText())
      .replace('{active}', this.activeText()),
  );

  protected readonly countLine = computed(() => this.i18n.t('cluster.count').replace('{count}', this.countText()));

  protected readonly detailLine = computed(() => {
    const famous = this.famous();
    const parts = [this.activeText()];
    if (famous) parts.push(this.i18n.t('cluster.famous').replace('{name}', famous[this.i18n.language()]));
    return parts.join(' · ');
  });

  protected readonly hint = computed(() => this.i18n.t(this.spread() ? 'cluster.spreadHint' : 'cluster.hint'));

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.longPressTimer));
  }

  protected openTooltip(): void {
    this.tooltipOpen.set(true);
  }

  protected closeTooltip(): void {
    this.tooltipOpen.set(false);
  }

  protected onEscape(event: Event): void {
    if (!this.tooltipOpen()) return;
    // Nur die Vorschau schließen, nicht zugleich eine offene Vorschau-Karte.
    event.stopPropagation();
    this.closeTooltip();
  }

  protected startLongPress(event: PointerEvent): void {
    if (event.pointerType !== 'touch') return;
    this.cancelLongPress();
    this.longPressTimer = setTimeout(() => {
      this.suppressClick = true;
      this.openTooltip();
    }, LONG_PRESS_MS);
  }

  protected cancelLongPress(): void {
    clearTimeout(this.longPressTimer);
  }

  protected onClick(event: MouseEvent): void {
    // Nach langem Drücken zeigt die Gruppe nur ihre Vorschau; das folgende Loslassen löst nichts aus.
    if (this.suppressClick) {
      this.suppressClick = false;
      return;
    }
    this.closeTooltip();
    // Per Tastatur ausgelöste Klicks haben keine Klickzahl.
    this.activated.emit({ viaKeyboard: event.detail === 0 });
  }
}
