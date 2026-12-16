// Ohne Importe, damit auch das Datenskript (scripts/prepare-volcano-data.mjs) diese Regel direkt nutzen kann.

/**
 * Aktivitätsstatus nach dem Bild eines schlafenden Vulkans, bezogen auf ein Bezugsjahr (Datenstand):
 * - `active` (Aktiv): Ausbruch dauert an oder endete in den letzten 10 Jahren (Bezugsjahr − 10 oder später).
 * - `dozing` (Schlummernd): letzter Ausbruch vor weniger als 500 Jahren (Bezugsjahr − 500 oder später), aber nicht in den letzten 10.
 * - `sleeping` (Schlafend): kein Ausbruch in den letzten 500 Jahren bekannt (älter oder ohne Ausbruchsjahr). Auch er kann wieder erwachen.
 */
export type VolcanoStatus = 'active' | 'dozing' | 'sleeping';

/** Letzter bekannter Ausbruch. Negative Jahre bedeuten „v. Chr.“. */
export type LastEruption =
  | { readonly kind: 'ongoing' }
  | { readonly kind: 'year'; readonly year: number }
  | { readonly kind: 'yearsAgo'; readonly years: number }
  | { readonly kind: 'unknown' };

export const ACTIVE_WITHIN_YEARS = 10;
export const DOZING_WITHIN_YEARS = 500;

/** Leitet den Status aus dem letzten Ausbruch ab. */
export function deriveStatus(eruption: LastEruption, referenceYear: number): VolcanoStatus {
  let year: number;
  switch (eruption.kind) {
    case 'ongoing':
      return 'active';
    case 'unknown':
      return 'sleeping';
    case 'year':
      year = eruption.year;
      break;
    case 'yearsAgo':
      year = referenceYear - eruption.years;
      break;
  }
  if (year >= referenceYear - ACTIVE_WITHIN_YEARS) return 'active';
  if (year >= referenceYear - DOZING_WITHIN_YEARS) return 'dozing';
  return 'sleeping';
}
