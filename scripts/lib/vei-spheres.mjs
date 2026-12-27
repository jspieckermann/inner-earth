// Kugeln für den Größenvergleich der VEI-Stufen: Der Rauminhalt jeder Kugel ist maßstäblich zur Mindestmenge der Stufe.

/** Mindestmenge an ausgeworfenem Material je VEI-Stufe in Kubikkilometern. */
export const MIN_VOLUME = { 4: 0.1, 5: 1, 6: 10, 7: 100, 8: 1000 };

export const SIZE = [600, 340];
/** Boden, auf dem die Kugeln liegen; darunter stehen die Ziffern. */
export const BASELINE = 304;
const LARGEST = 280;

/** Kugeln von VEI 4 links bis VEI 8 rechts, mit gleichen Lücken dazwischen: `{ vei, x, y, r }`. */
export function veiSpheres() {
  const largestVolume = Math.max(...Object.values(MIN_VOLUME));
  const radii = Object.entries(MIN_VOLUME).map(([vei, volume]) => ({ vei: Number(vei), r: (LARGEST / 2) * Math.cbrt(volume / largestVolume) }));
  const gap = (SIZE[0] - radii.reduce((sum, { r }) => sum + 2 * r, 0)) / (radii.length + 1);
  let left = gap;
  return radii.map(({ vei, r }) => {
    const x = left + r;
    left += 2 * r + gap;
    return { vei, x, y: BASELINE - r, r };
  });
}
