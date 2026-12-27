import type { DetailSource } from '../../../shared/editorial-content';
import { literature } from './literature';

/** Fachquellen der Glossarsätze; ausführliche Quellen nennen die verlinkten Kapitel. */
export const GLOSSARY_SOURCES: readonly DetailSource[] = [
  literature('Volcanic Glossary', 'U.S. National Park Service', 'https://www.nps.gov/subjects/volcanoes/volcano-glossary.htm'),
  literature('Volcano Hazards Program Glossary', 'USGS', 'https://volcanoes.usgs.gov/vsc/glossary/'),
];

/** Datum „zuletzt geprüft“ (ISO `JJJJ-MM-TT`). */
export const GLOSSARY_LAST_CHECKED = '2026-12-27';
