import { DETAIL_PAGE_IDS } from '../../src/app/core/volcanoes/detail-pages';
import { TOP_VOLCANOES } from '../../src/app/core/volcanoes/famous-volcanoes';
import type { Volcano } from '../../src/app/core/volcanoes/volcano';

/** Vulkane der Startauswahl (Top 50) ohne fertige Detailseite, aus den Daten abgeleitet; leer, wenn keiner übrig ist. */
export const TOP_WITHOUT_PAGE: readonly Volcano[] = TOP_VOLCANOES.filter((v) => !DETAIL_PAGE_IDS.has(v.id));

/** Begründung für `test.skip`, falls kein Vulkan der Startauswahl ohne Detailseite übrig ist. */
export const NO_TOP_VOLCANO_WITHOUT_PAGE = 'Alle Vulkane der Startauswahl haben eine fertige Detailseite.';
