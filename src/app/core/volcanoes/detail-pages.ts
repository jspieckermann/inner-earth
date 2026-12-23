/**
 * Vulkane mit fertiger Detailseite (Kennungen). Maßgeblich für Marker-Hervorhebung, „Mehr erfahren“ in der
 * Vorschau-Karte und die Detailseite selbst; ein Test sichert ab, dass jede Kennung hier genau einen Inhalt in
 * `features/volcano-detail/content` hat und umgekehrt.
 */
export const DETAIL_PAGE_IDS: ReadonlySet<string> = new Set([
  'santorini',
  'vesuvius',
  'campi-flegrei',
  'etna',
  'stromboli',
  'hekla',
  'eyjafjallajokull',
  'teide',
  'laacher-see',
  'grimsvotn',
  'reykjanes',
  'la-palma',
  'mount-st-helens',
  'rainier',
  'popocatepetl',
  'novarupta',
  'yellowstone',
  'mauna-loa',
  'kilauea',
  'krakatau',
  'merapi',
  'tambora',
  'agung',
  'pinatubo',
  'mayon',
  'taal',
  'ruiz-nevado-del',
  'cotopaxi',
  'chimborazo',
  'ojos-del-salado',
  'villarrica',
  'fuego',
  'arenal',
  'kilimanjaro',
  'nyiragongo',
  'erta-ale',
  'cameroon',
  'fournaise-piton-de-la',
  'klyuchevskoy',
  'fuji',
  'aira',
]);

export function hasDetailPage(id: string): boolean {
  return DETAIL_PAGE_IDS.has(id);
}
