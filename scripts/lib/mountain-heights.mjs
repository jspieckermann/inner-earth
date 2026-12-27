// Umrisse von Olympus Mons (Mars) und Mount Everest (Erde) mit maßstäblichen Höhen.

export const SIZE = [600, 340];
/** Bezugshöhe: Bezugsfläche des Mars bzw. Meeresspiegel der Erde. */
export const BASELINE = 290;
const UNITS_PER_KM = 10.4;

/** Höhe in Kilometern über der Bezugsfläche und waagrechte Lage des Gipfels im Bild. */
export const MOUNTAINS = {
  olympus: { km: 21.9, x: 200 },
  everest: { km: 8.85, x: 505 },
};

/** Lage des Gipfels im Bild. */
export const summit = (id) => [MOUNTAINS[id].x, BASELINE - MOUNTAINS[id].km * UNITS_PER_KM];
