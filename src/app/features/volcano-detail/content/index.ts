import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Fertige Detailseiten: Kennung → Inhalt, jeweils als eigener Lazy-Chunk. Ein Vulkan hat genau dann eine fertige
 * Detailseite, wenn er hier eingetragen ist; alle anderen zeigen den Platzhalter.
 */
export const DETAIL_CONTENT: Readonly<Record<string, () => Promise<VolcanoDetailContent>>> = {
  santorini: () => import('./santorini').then((m) => m.SANTORINI),
  vesuvius: () => import('./vesuvius').then((m) => m.VESUVIUS),
  'campi-flegrei': () => import('./campi-flegrei').then((m) => m.CAMPI_FLEGREI),
  etna: () => import('./etna').then((m) => m.ETNA),
  stromboli: () => import('./stromboli').then((m) => m.STROMBOLI),
  hekla: () => import('./hekla').then((m) => m.HEKLA),
  eyjafjallajokull: () => import('./eyjafjallajokull').then((m) => m.EYJAFJALLAJOKULL),
  teide: () => import('./teide').then((m) => m.TEIDE),
  'laacher-see': () => import('./laacher-see').then((m) => m.LAACHER_SEE),
  grimsvotn: () => import('./grimsvotn').then((m) => m.GRIMSVOTN),
  reykjanes: () => import('./reykjanes').then((m) => m.REYKJANES),
  'la-palma': () => import('./la-palma').then((m) => m.LA_PALMA),
  'mount-st-helens': () => import('./mount-st-helens').then((m) => m.MOUNT_ST_HELENS),
  rainier: () => import('./rainier').then((m) => m.RAINIER),
  popocatepetl: () => import('./popocatepetl').then((m) => m.POPOCATEPETL),
  novarupta: () => import('./novarupta').then((m) => m.NOVARUPTA),
  yellowstone: () => import('./yellowstone').then((m) => m.YELLOWSTONE),
  'mauna-loa': () => import('./mauna-loa').then((m) => m.MAUNA_LOA),
  kilauea: () => import('./kilauea').then((m) => m.KILAUEA),
  krakatau: () => import('./krakatau').then((m) => m.KRAKATAU),
  merapi: () => import('./merapi').then((m) => m.MERAPI),
  tambora: () => import('./tambora').then((m) => m.TAMBORA),
  agung: () => import('./agung').then((m) => m.AGUNG),
  pinatubo: () => import('./pinatubo').then((m) => m.PINATUBO),
  mayon: () => import('./mayon').then((m) => m.MAYON),
  taal: () => import('./taal').then((m) => m.TAAL),
  'ruiz-nevado-del': () => import('./ruiz-nevado-del').then((m) => m.RUIZ_NEVADO_DEL),
  cotopaxi: () => import('./cotopaxi').then((m) => m.COTOPAXI),
  chimborazo: () => import('./chimborazo').then((m) => m.CHIMBORAZO),
  'ojos-del-salado': () => import('./ojos-del-salado').then((m) => m.OJOS_DEL_SALADO),
  villarrica: () => import('./villarrica').then((m) => m.VILLARRICA),
  fuego: () => import('./fuego').then((m) => m.FUEGO),
  arenal: () => import('./arenal').then((m) => m.ARENAL),
  kilimanjaro: () => import('./kilimanjaro').then((m) => m.KILIMANJARO),
  nyiragongo: () => import('./nyiragongo').then((m) => m.NYIRAGONGO),
  'erta-ale': () => import('./erta-ale').then((m) => m.ERTA_ALE),
  cameroon: () => import('./cameroon').then((m) => m.CAMEROON),
  'fournaise-piton-de-la': () => import('./fournaise-piton-de-la').then((m) => m.FOURNAISE_PITON_DE_LA),
  klyuchevskoy: () => import('./klyuchevskoy').then((m) => m.KLYUCHEVSKOY),
  fuji: () => import('./fuji').then((m) => m.FUJI),
  aira: () => import('./aira').then((m) => m.AIRA),
  pelee: () => import('./pelee').then((m) => m.PELEE),
  'soufriere-hills': () => import('./soufriere-hills').then((m) => m.SOUFRIERE_HILLS),
  elbrus: () => import('./elbrus').then((m) => m.ELBRUS),
  ararat: () => import('./ararat').then((m) => m.ARARAT),
  damavand: () => import('./damavand').then((m) => m.DAMAVAND),
  taupo: () => import('./taupo').then((m) => m.TAUPO),
  ruapehu: () => import('./ruapehu').then((m) => m.RUAPEHU),
  'hunga-tonga-hunga-ha-apai': () => import('./hunga-tonga-hunga-ha-apai').then((m) => m.HUNGA_TONGA_HUNGA_HA_APAI),
  erebus: () => import('./erebus').then((m) => m.EREBUS),
};

export function hasDetailContent(id: string): boolean {
  return Object.hasOwn(DETAIL_CONTENT, id);
}
