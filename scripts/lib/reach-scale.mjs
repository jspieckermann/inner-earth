// Logarithmische Skala für den Vergleich, wie weit die Gefahren eines Vulkans reichen.

export const SIZE = [600, 340];
/** Linker und rechter Rand der Achse; sie reicht von 1 bis 1.000 Kilometer. */
const AXIS = { left: 40, right: 560 };
export const MAX_KM = 1000;

/** Typische größere Reichweite in Kilometern; Asche reicht über die Skala hinaus. */
export const REACH = [
  { id: 'lava', km: 10 },
  { id: 'flow', km: 15 },
  { id: 'lahar', km: 80 },
  { id: 'ash', km: Infinity },
];

/** Höhe des ersten Balkens, Abstand und Dicke der Balken. */
export const BARS = { top: 62, step: 66, thickness: 26 };

/** Waagrechte Lage einer Entfernung in Kilometern. Jeder gleich lange Schritt bedeutet das Zehnfache. */
export const reachX = (km) => AXIS.left + ((AXIS.right - AXIS.left) * Math.log10(km)) / Math.log10(MAX_KM);

/** Balken je Gefahr: `[links, oben, rechts, Dicke]`; was über die Skala hinausgeht, endet am Bildrand. */
export const reachBars = () =>
  REACH.map(({ km }, i) => [AXIS.left, BARS.top + i * BARS.step, Number.isFinite(km) ? reachX(km) : SIZE[0], BARS.thickness]);
