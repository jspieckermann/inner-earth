import { COMMON_SOURCES, gvpSource, literature } from './common-sources';
import { crossSectionFromTemplate } from './cross-section-templates';
import { HUNGA_TONGA_HUNGA_HA_APAI_IMAGE, HUNGA_TONGA_HUNGA_HA_APAI_IMAGE_SOURCE } from './hunga-tonga-hunga-ha-apai-image';
import { HUNGA_TONGA_HUNGA_HA_APAI_MAP_GEO } from './hunga-tonga-hunga-ha-apai-map';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Hunga Tonga-Hunga Haʻapai. Fachaussagen belegt durch die Quellen unten; Entwurf vom 24.12.2026.
 *
 * Uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Höhe der Aschewolke: 57 oder 58 km → „rund 57 km“.
 * - Todesopfer: vier in Tonga, zwei in Peru (zusammen sechs).
 * - Höhe der Flutwellen: Messungen an Land bis rund 20–22 m (Tofua, Nomuka Iki); Modelle nennen örtlich mehr.
 * - Klimawirkung: Der Bericht von APARC/WCRP (Dezember 2025) nennt nur eine sehr kleine Wirkung am Boden.
 */
export const HUNGA_TONGA_HUNGA_HA_APAI: VolcanoDetailContent = {
  id: 'hunga-tonga-hunga-ha-apai',
  image: {
    ...HUNGA_TONGA_HUNGA_HA_APAI_IMAGE,
    alt: {
      de: 'Satellitenbild vom Dezember 2021: Über dem kleinen Vulkan steht eine helle Aschewolke, das Meer ringsum ist vom Ausbruch türkis verfärbt',
      en: 'Satellite image from December 2021: a bright ash cloud stands above the small volcano, and the eruption has turned the surrounding sea turquoise',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Pazifische Platte am Tongagraben abtaucht',
    en: 'Above the zone where the Pacific Plate sinks at the Tonga Trench',
  },
  essentials: [
    {
      de: 'Hunga Tonga-Hunga Haʻapai ist ein großer Vulkan im Meer vor Tonga. Nur kleine Teile ragen aus dem Wasser.',
      en: 'Hunga Tonga-Hunga Haʻapai is a large volcano in the sea off Tonga. Only small parts rise above the water.',
    },
    {
      de: 'Am 15. Januar 2022 brach er mit ungeheurer Kraft aus. Die Aschewolke stieg rund 57 km hoch, höher als jede zuvor gemessene.',
      en: 'On 15 January 2022 it erupted with tremendous force. The ash cloud rose about 57 km, higher than any measured before.',
    },
    {
      de: 'Flutwellen trafen Tonga und liefen durch den ganzen Pazifik. Sechs Menschen starben.',
      en: 'Tsunami waves struck Tonga and crossed the whole Pacific. Six people died.',
    },
    {
      de: 'Der Ausbruch schleuderte rund 150 Millionen Tonnen Wasserdampf in die Stratosphäre.',
      en: 'The eruption hurled about 150 million tonnes of water vapour into the stratosphere.',
    },
    {
      de: 'Unter Wasser blieb ein rund 850 m tiefer Kessel zurück.',
      en: 'It left behind an underwater basin about 850 m deep.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Östlich von Tonga taucht die Pazifische Platte nach Westen in die Tiefe. Dort liegt der Tongagraben. Das abtauchende Gestein gibt Wasser ab, das heiße Gestein darüber schmilzt teilweise, und Magma steigt auf.',
        en: 'East of Tonga the Pacific Plate sinks westwards into the depths. This is where the Tonga Trench lies. The sinking rock releases water, the hot rock above it partly melts, and magma rises.',
      },
      {
        de: 'So entstand eine Kette von Vulkanen, viele davon unter Wasser. Ende 2014 und Anfang 2015 baute ein Ausbruch neues Land zwischen den kleinen Inseln Hunga Tonga und Hunga Haʻapai auf. Aus zwei Inseln wurde eine.',
        en: 'This created a chain of volcanoes, many of them under water. In late 2014 and early 2015 an eruption built new land between the small islands of Hunga Tonga and Hunga Haʻapai. Two islands became one.',
      },
    ],
    map: {
      geo: HUNGA_TONGA_HUNGA_HA_APAI_MAP_GEO,
      volcanoes: [
        { id: 'late', name: { de: 'Late', en: 'Late' }, labelOffset: [12, 5] },
        { id: 'tofua', name: { de: 'Tofua', en: 'Tofua' }, labelOffset: [12, 5] },
        {
          id: 'hunga-tonga-hunga-ha-apai',
          name: { de: 'Hunga Tonga-Hunga Haʻapai', en: 'Hunga Tonga-Hunga Haʻapai' },
          main: true,
          labelOffset: [-68, 30],
        },
      ],
      motion: {
        from: [580, 370],
        to: [528, 370],
        label: { x: 632, y: 356, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', anchor: 'end', small: true },
      },
      labels: [
        { x: 20, y: 60, text: { de: 'Pazifischer Ozean', en: 'Pacific Ocean' }, tone: 'muted' },
        { x: 350, y: 310, text: { de: 'Tongatapu', en: 'Tongatapu' }, tone: 'land', small: true },
        { x: 14, y: 360, text: { de: 'Australische Platte', en: 'Australian Plate' }, tone: 'plate' },
        { x: 632, y: 420, text: { de: 'Pazifische Platte', en: 'Pacific Plate' }, tone: 'plate', anchor: 'end' },
      ],
      caption: {
        de: 'Am Tongagraben taucht die Pazifische Platte nach Westen ab; die Zacken zeigen in diese Richtung. Darüber liegt die Vulkankette von Tonga. Die Linien weiter westlich zeigen, wo sich der Meeresboden hinter der Kette dehnt.',
        en: 'At the Tonga Trench the Pacific Plate sinks westwards; the teeth point in that direction. Above it lies the volcanic chain of Tonga. The lines further west show where the seafloor behind the chain is being stretched.',
      },
    },
  },
  structure: crossSectionFromTemplate('caldera', {
    title: {
      de: 'Vereinfachter Querschnitt durch Hunga Tonga-Hunga Haʻapai nach dem Ausbruch von 2022',
      en: 'Simplified cross-section through Hunga Tonga-Hunga Haʻapai after the 2022 eruption',
    },
    height: 0.8,
    seaLevel: 0.38,
    sides: { west: { de: 'Südwest', en: 'South-west' }, east: { de: 'Nordost', en: 'North-east' } },
    overrides: {
      caldera: {
        label: { de: 'Caldera unter Wasser', en: 'Underwater caldera' },
        text: {
          de: 'Nach dem Ausbruch von 2022 war der Kessel rund 850 m tief, etwa 700 m tiefer als vorher.',
          en: 'After the 2022 eruption the basin was about 850 m deep, some 700 m deeper than before.',
        },
      },
      wall: {
        label: { de: 'Calderarand', en: 'Caldera rim' },
        text: {
          de: 'Nur die höchsten Stellen des Rands ragen als kleine Inseln aus dem Meer.',
          en: 'Only the highest parts of the rim rise above the sea as small islands.',
        },
      },
      sea: {
        text: {
          de: 'Fast der ganze Vulkan liegt unter Wasser. Trifft Meerwasser auf heißes Magma, wird ein Ausbruch noch heftiger.',
          en: 'Almost the whole volcano lies under water. When seawater meets hot magma, an eruption becomes even more violent.',
        },
      },
    },
  }),
  timeline: [
    {
      from: 2014,
      to: 2015,
      text: {
        de: 'Ein Ausbruch lässt neues Land wachsen und verbindet zwei Inseln.',
        en: 'An eruption builds new land and joins two islands.',
      },
    },
    {
      from: 2021,
      to: 2022,
      text: {
        de: 'Im Dezember 2021 beginnt der Vulkan wieder auszubrechen. Am 15. Januar 2022 folgt die gewaltige Explosion; der größte Teil der Insel verschwindet.',
        en: 'In December 2021 the volcano starts erupting again. The huge explosion follows on 15 January 2022, and most of the island disappears.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der 15. Januar 2022', en: '15 January 2022' },
    paragraphs: [
      {
        de: 'Am späten Nachmittag riss der Vulkan auf. Satelliten sahen, wie die Aschewolke rund 57 km hoch schoss, durch die ganze Stratosphäre hindurch.',
        en: 'In the late afternoon the volcano tore open. Satellites watched the ash cloud shoot up to about 57 km, right through the stratosphere.',
      },
      {
        de: 'Flutwellen überrollten Küsten in Tonga. An Land reichte das Wasser örtlich rund 20 m hoch. Auf der Insel Mango wurden alle Häuser zerstört. Ein Seekabel riss, und Tonga war vom Internet abgeschnitten.',
        en: 'Tsunami waves swept over coasts in Tonga. In places the water reached about 20 m above sea level on land. All the houses on the island of Mango were destroyed. An undersea cable broke, and Tonga was cut off from the internet.',
      },
      {
        de: 'Vier Menschen starben in Tonga, zwei weitere im fernen Peru. Eine Druckwelle lief um die ganze Erde.',
        en: 'Four people died in Tonga and two more in distant Peru. A pressure wave travelled around the whole Earth.',
      },
    ],
    note: {
      de: 'Es war einer der stärksten Ausbrüche, die je mit modernen Geräten gemessen wurden.',
      en: 'It was one of the most powerful eruptions ever recorded with modern instruments.',
    },
  },
  people: [
    {
      title: { de: 'Ein Land im Ascheregen', en: 'A country under ash' },
      text: {
        de: 'Asche fiel auf Tongas Inseln und verschmutzte Dächer und Trinkwasser. Viele Menschen verloren ihr Zuhause.',
        en: 'Ash fell on Tonga’s islands and polluted roofs and drinking water. Many people lost their homes.',
      },
    },
    {
      title: { de: 'Kaum Folgen für das Klima', en: 'Little effect on the climate' },
      text: {
        de: 'Große Ausbrüche kühlen die Erde oft deutlich ab. Hier war die Wirkung am Boden winzig. An den Hitzerekorden von 2023 und 2024 war der Ausbruch nicht schuld.',
        en: 'Large eruptions often cool the Earth noticeably. Here the effect at the surface was tiny. The eruption was not to blame for the record heat of 2023 and 2024.',
      },
    },
  ],
  today: {
    asOf: '2026-12-24',
    paragraphs: [
      {
        de: 'Seit Januar 2022 ist keine weitere große Explosion bekannt. Messfahrten fanden 2022 aber noch Aktivität in der Caldera. Möglicherweise brach der Vulkan unter Wasser schwach weiter aus.',
        en: 'No further large explosion is known since January 2022. But survey voyages in 2022 still found activity in the caldera. The volcano may have gone on erupting weakly under water.',
      },
      {
        de: 'Vulkane unter Wasser sind schwer zu überwachen. Die größte Gefahr sind neue Explosionen und Flutwellen.',
        en: 'Underwater volcanoes are hard to monitor. The main dangers are new explosions and tsunamis.',
      },
    ],
    monitoring: {
      label: { de: 'Global Volcanism Program: Hunga Tonga-Hunga Haʻapai', en: 'Global Volcanism Program: Hunga Tonga-Hunga Haʻapai' },
      url: 'https://volcano.si.edu/volcano.cfm?vn=243040',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Der Vulkan liegt rund 65 km nördlich der Hauptinsel Tongatapu im offenen Meer. Regelmäßige Fahrten gibt es nicht.',
        en: 'The volcano lies about 65 km north of the main island of Tongatapu in the open sea. There are no regular trips.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Die Inselreste sind steil, instabil und unbewohnt. Hinweise der Behörden in Tonga beachten.',
        en: 'The remains of the island are steep, unstable and uninhabited. Follow the advice of the authorities in Tonga.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Eine Insel für sieben Jahre', en: 'An island for seven years' },
      text: {
        de: 'Das Land, das 2015 zwischen den beiden Inseln entstand, war nach dem Ausbruch von 2022 wieder verschwunden.',
        en: 'The land that formed between the two islands in 2015 was gone again after the 2022 eruption.',
      },
    },
    {
      title: { de: 'Zehn Prozent mehr Wasserdampf', en: 'Ten per cent more water vapour' },
      text: {
        de: 'Der Ausbruch erhöhte die Menge an Wasserdampf in der gesamten Stratosphäre um rund ein Zehntel. Ein großer Teil war 2025 noch immer dort.',
        en: 'The eruption raised the amount of water vapour in the entire stratosphere by about a tenth. Much of it was still there in 2025.',
      },
    },
  ],
  bridges: [
    {
      section: 'famous',
      title: { de: 'Vulkane und Flutwellen', en: 'Volcanoes and tsunamis' },
      text: {
        de: 'Verdrängt ein Ausbruch oder ein Einsturz plötzlich viel Wasser, entstehen Flutwellen. Hier trieb auch die Druckwelle in der Luft das Meer an.',
        en: 'When an eruption or a collapse suddenly displaces a lot of water, tsunamis form. Here the pressure wave in the air also drove the sea.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
      articlePath: '/knowledge/hazards',
      articleSection: 'reach',
    },
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Am Tongagraben taucht eine Platte unter eine andere ab. Das nennt man Subduktion. Sie speist die Vulkane von Tonga.',
        en: 'At the Tonga Trench one plate sinks beneath another. This is called subduction. It feeds the volcanoes of Tonga.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
      articlePath: '/knowledge/how-volcanoes-form',
      articleSection: 'subduction',
    },
  ],
  sources: [
    gvpSource('Hunga Tonga-Hunga Ha’apai', 243040),
    literature('Tonga volcano had highest plume ever recorded', 'University of Oxford, 2022', 'https://www.ox.ac.uk/node/7655056'),
    literature(
      'Tonga eruption blasted unprecedented amount of water into stratosphere',
      'NASA Jet Propulsion Laboratory, 2022',
      'https://nasa.gov/feature/jpl/tonga-eruption-blasted-unprecedented-amount-of-water-into-stratosphere',
    ),
    literature(
      'Collecting very first direct ocean measurements to fill important gaps in understanding Hunga',
      'NOAA Pacific Marine Environmental Laboratory',
      'https://www.pmel.noaa.gov/news-and-media/highlights/collecting-very-first-direct-ocean-measurements-fill-important-gaps-understanding-hunga',
    ),
    literature('Tonga eruption confirmed as largest ever recorded', 'NIWA, New Zealand, 2022', 'https://niwa.co.nz/news/tonga-eruption-confirmed-largest-ever-recorded'),
    literature(
      'Hunga Tonga-Hunga Ha’apai eruption triggered widespread deadly and damaging tsunami waves',
      'NOAA National Centers for Environmental Information',
      'https://ncei.noaa.gov/news/january-15-2022-tonga-volcanic-eruption-and-tsunami',
    ),
    literature(
      'Tsunami Runup and Inundation in Tonga from the January 2022 Eruption of Hunga Volcano',
      'Borrero, J. C. et al., Pure and Applied Geophysics, 2022',
      'https://doi.org/10.1007/s00024-022-03215-5',
    ),
    literature(
      'New report unveils global atmospheric impacts of 2022 Hunga volcano eruption',
      'World Meteorological Organization (WMO), 2025',
      'https://wmo.int/media/news/new-report-unveils-global-atmospheric-impacts-of-2022-hunga-volcano-eruption',
    ),
    HUNGA_TONGA_HUNGA_HA_APAI_IMAGE_SOURCE,
    ...COMMON_SOURCES,
  ],
  lastChecked: '2026-12-24',
};
