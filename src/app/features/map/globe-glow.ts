import { Component, computed, input } from '@angular/core';

/** Radius des Scheins im Verhältnis zur Kugel. */
const GLOW_REACH = 1.025;
/** Feste Größe des gezeichneten Scheins in Pixeln, unabhängig von der Schriftgröße des Browsers. */
const SIZE = 1024;

/**
 * Schein der Atmosphäre: ein weicher Ring hinter der Kugel, der nur neben ihr zu sehen ist. Er hellt darum nichts auf der
 * Karte auf, und die Kontraste der Linien und Namen gelten bis zum Rand. Zur flachen Karte hin blendet er aus (`strength`).
 */
@Component({
  selector: 'app-globe-glow',
  host: {
    class: 'pointer-events-none absolute top-1/2 left-1/2 block -translate-1/2',
    'aria-hidden': 'true',
    '[style.width.px]': 'size',
    '[style.height.px]': 'size',
    '[style.scale]': 'scale()',
    '[style.opacity]': 'strength()',
  },
  template: '',
  styles: `
    :host {
      /* Eigene Ebene: Beim Zoomen skaliert der Browser sie nur, statt die ganze Fläche in jedem Bild neu zu zeichnen */
      will-change: scale;
      /* Der Kugelrand liegt bei 100 % / 1,025 ≈ 97,6 % */
      background: radial-gradient(
        closest-side,
        rgb(115 170 225 / 0.8) 97.6%,
        rgb(85 145 220 / 0.4) 97.9%,
        rgb(70 125 210 / 0.16) 98.4%,
        rgb(60 115 200 / 0.05) 99.1%,
        transparent
      );
    }
  `,
})
export class GlobeGlow {
  /** Radius der Kugel auf dem Bildschirm in Pixeln. */
  readonly radius = input.required<number>();
  /** 1 = voller Schein, 0 = keiner. */
  readonly strength = input.required<number>();

  protected readonly size = SIZE;
  protected readonly scale = computed(() => (2 * GLOW_REACH * this.radius()) / SIZE);
}
