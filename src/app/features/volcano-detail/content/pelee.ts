import { COMMON_SOURCES, gvpSource, literature } from './common-sources';
import { crossSectionFromTemplate } from './cross-section-templates';
import { lesserAntillesMap } from './lesser-antilles-plate-map';
import { PELEE_IMAGE, PELEE_IMAGE_SOURCE } from './pelee-image';
import { PELEE_MAP_GEO } from './pelee-map';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Montagne Pelée. Fachaussagen belegt durch die Quellen unten; Entwurf vom 24.12.2026.
 *
 * Uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Todesopfer am 8. Mai 1902: je nach Quelle 26.000 bis 36.000, meist 28.000 bis 30.000 → „rund 28.000“.
 * - Zahl der Überlebenden: „zwei“ oder „wenige Dutzend“ → „nur sehr wenige“.
 * - Höhe der Lavanadel: rund 300 m (USGS: rund 305 m) bis 350 m → „rund 300 m“.
 * - Aktuelle Warnstufe bewusst nicht genannt (ändert sich mit der Aktivität).
 */
export const PELEE: VolcanoDetailContent = {
  id: 'pelee',
  image: {
    ...PELEE_IMAGE,
    alt: {
      de: 'Die Montagne Pelée im warmen Abendlicht: ein breiter Bergkegel mit zackigem Gipfel, davor grüne Felder und dicht bewachsene Hänge',
      en: 'Mount Pelée in warm evening light: a broad mountain cone with a jagged summit, with green fields and densely overgrown slopes in front',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der Atlantischer Ozeanboden unter die Karibische Platte abtaucht',
    en: 'Above the zone where Atlantic ocean floor sinks beneath the Caribbean Plate',
  },
  essentials: [
    {
      de: 'Die Montagne Pelée ist ein Schichtvulkan im Norden der Karibikinsel Martinique.',
      en: 'Mount Pelée is a stratovolcano in the north of the Caribbean island of Martinique.',
    },
    {
      de: 'Am 8. Mai 1902 zerstörte eine Glutwolke in wenigen Minuten die Stadt Saint-Pierre. Rund 28.000 Menschen starben.',
      en: 'On 8 May 1902 a glowing cloud destroyed the town of Saint-Pierre within minutes. About 28,000 people died.',
    },
    {
      de: 'Es war der Vulkanausbruch mit den meisten Todesopfern im 20. Jahrhundert.',
      en: 'It was the deadliest volcanic eruption of the 20th century.',
    },
    {
      de: 'Der letzte Ausbruch dauerte von 1929 bis 1932. Damals wurde das Gebiet rechtzeitig geräumt.',
      en: 'The last eruption lasted from 1929 to 1932. That time the area was evacuated in time.',
    },
    {
      de: 'Seit 2019 messen Fachleute wieder mehr Erdbeben unter dem Berg.',
      en: 'Since 2019 scientists have again been recording more earthquakes beneath the mountain.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Östlich der Kleinen Antillen schiebt sich der Boden des Atlantiks nach Westen unter die Karibische Platte. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und Magma steigt auf.',
        en: 'East of the Lesser Antilles the floor of the Atlantic pushes westwards beneath the Caribbean Plate. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and magma rises.',
      },
      {
        de: 'So entstand eine bogenförmige Kette von Vulkaninseln, der Vulkanbogen der Kleinen Antillen. Zu ihm gehören auch die Soufrière Hills auf Montserrat und die La Soufrière auf St. Vincent.',
        en: 'This created a curved chain of volcanic islands, the Lesser Antilles volcanic arc. Soufrière Hills on Montserrat and La Soufrière on St Vincent also belong to it.',
      },
    ],
    map: lesserAntillesMap(PELEE_MAP_GEO, 'pelee', {
      de: 'Der Boden des Atlantiks taucht von Osten unter die Karibische Platte ab; die Zacken zeigen in diese Richtung. Darüber liegt der Vulkanbogen der Kleinen Antillen mit der Montagne Pelée auf Martinique.',
      en: 'The floor of the Atlantic sinks from the east beneath the Caribbean Plate; the teeth point in that direction. Above it lies the Lesser Antilles volcanic arc with Mount Pelée on Martinique.',
    }),
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Vereinfachter Querschnitt durch die Montagne Pelée von West nach Ost',
      en: 'Simplified cross-section through Mount Pelée from west to east',
    },
    height: 0.9,
    craterWidth: 1.3,
    seaLevel: 0.665,
    sides: {
      west: { de: 'West · Saint-Pierre', en: 'West · Saint-Pierre' },
      east: { de: 'Ost · Atlantik', en: 'East · Atlantic' },
    },
    overrides: {
      crater: {
        label: { de: 'Krater Étang Sec', en: 'Étang Sec crater' },
        text: {
          de: 'In diesem Krater begann der Ausbruch von 1902. Sein Name bedeutet „trockener Teich“. Heute füllen ihn die Lavadome der letzten Ausbrüche weitgehend.',
          en: 'The 1902 eruption began in this crater. Its name means “dry pond”. Today it is largely filled by the lava domes of the latest eruptions.',
        },
        marker: [410, 62],
      },
      layers: {
        text: {
          de: 'Der Berg besteht aus Lagen von zäher Lava, Asche und dem Schutt vieler Glutlawinen.',
          en: 'The mountain is made of layers of sticky lava, ash and the debris of many glowing avalanches.',
        },
      },
      sea: {
        text: {
          de: 'Saint-Pierre liegt direkt an der Westküste am Karibischen Meer, am Fuß des Vulkans.',
          en: 'Saint-Pierre lies right on the west coast by the Caribbean Sea, at the foot of the volcano.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'domes',
          label: { de: 'Lavadome', en: 'Lava domes' },
          text: {
            de: 'Bei den Ausbrüchen von 1902 bis 1905 und von 1929 bis 1932 quoll zähe Lava aus dem Schlot und türmte sich zu steilen Kuppen auf.',
            en: 'During the eruptions of 1902 to 1905 and 1929 to 1932, sticky lava squeezed out of the conduit and piled up into steep mounds.',
          },
          shape: { d: 'M452 108L460 86L470 68L480 60L490 66L500 84L508 108Z', material: 'lava' },
          marker: [550, 62],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 1902,
      to: 1905,
      text: {
        de: 'Am 8. Mai 1902 zerstört eine Glutwolke Saint-Pierre. Am 30. August sterben in Morne-Rouge mindestens 1.000 weitere Menschen. Der Ausbruch endet erst 1905.',
        en: 'On 8 May 1902 a glowing cloud destroys Saint-Pierre. On 30 August at least 1,000 more people die in Morne-Rouge. The eruption does not end until 1905.',
      },
    },
    {
      from: 1929,
      to: 1932,
      text: {
        de: 'Bisher letzter Ausbruch: Ein neuer Lavadom wächst, Glutlawinen rasen ins Tal der Rivière Blanche. Das Gefahrengebiet ist geräumt.',
        en: 'Most recent eruption: a new lava dome grows and glowing avalanches race into the Rivière Blanche valley. The danger area has been evacuated.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Untergang von Saint-Pierre', en: 'The destruction of Saint-Pierre' },
    paragraphs: [
      {
        de: 'Saint-Pierre war 1902 die lebhafteste Stadt Martiniques. Manche nannten sie das „Paris der Karibik“. Im Frühjahr begann der Berg über ihr zu grollen und Asche auszuspucken.',
        en: 'In 1902 Saint-Pierre was the liveliest town on Martinique. Some called it the “Paris of the Caribbean”. That spring the mountain above it began to rumble and spit out ash.',
      },
      {
        de: 'Am Morgen des 8. Mai brach eine Wolke aus heißem Gas, Asche und Gestein aus dem Krater und raste den Hang hinab. Nach etwa einer Minute hatte sie die Stadt am Meer erreicht. Fast alle Menschen dort starben, rund 28.000. Nur sehr wenige überlebten, darunter der Gefangene Louis-Auguste Cyparis in seiner Zelle.',
        en: 'On the morning of 8 May a cloud of hot gas, ash and rock burst from the crater and raced down the slope. After about a minute it had reached the town by the sea. Almost everyone there died, about 28,000 people. Only very few survived, among them the prisoner Louis-Auguste Cyparis in his cell.',
      },
      {
        de: 'Der französische Geologe Alfred Lacroix untersuchte die Katastrophe. Er machte dafür den Begriff „nuée ardente“ bekannt, „glühende Wolke“. Heute sprechen Fachleute meist von einem pyroklastischen Strom.',
        en: 'The French geologist Alfred Lacroix studied the disaster. He made the term “nuée ardente” known for it, “glowing cloud”. Today most volcanologists speak of a pyroclastic flow.',
      },
    ],
    note: {
      de: 'Die Zahl der Todesopfer ist nicht genau bekannt. Die meisten Quellen nennen 28.000 bis 30.000.',
      en: 'The exact number of deaths is not known. Most sources give 28,000 to 30,000.',
    },
  },
  people: [
    {
      title: { de: 'Eine Stadt verschwindet', en: 'A town disappears' },
      text: {
        de: 'Saint-Pierre wurde nach 1902 nie wieder so groß wie zuvor. Ruinen in der Stadt erinnern bis heute an die Katastrophe.',
        en: 'After 1902 Saint-Pierre never regained its former size. Ruins in the town still recall the disaster today.',
      },
    },
    {
      title: { de: 'Lehren für die Welt', en: 'Lessons for the world' },
      text: {
        de: 'Vor 1902 waren Glutlawinen kaum erforscht. Die Katastrophe zeigte, wie schnell und tödlich sie sind. Ausbrüche dieser Art heißen seither oft „peleanisch“.',
        en: 'Before 1902 glowing avalanches had hardly been studied. The disaster showed how fast and deadly they are. Eruptions of this kind have often been called “Peléan” ever since.',
      },
    },
    {
      title: { de: 'Rechtzeitig geräumt', en: 'Evacuated in time' },
      text: {
        de: 'Als der Berg 1929 wieder erwachte, wurde das Gefahrengebiet geräumt. So blieb eine zweite Katastrophe aus.',
        en: 'When the mountain woke again in 1929, the danger area was evacuated. A second disaster was avoided.',
      },
    },
  ],
  today: {
    asOf: '2026-12-24',
    paragraphs: [
      {
        de: 'Seit April 2019 bebt es unter dem Berg häufiger als in den Jahrzehnten davor. Das Observatorium riet deshalb Ende 2020 zu erhöhter Wachsamkeit.',
        en: 'Since April 2019 there have been more earthquakes beneath the mountain than in the decades before. At the end of 2020 the observatory therefore advised heightened vigilance.',
      },
      {
        de: 'Auch 2026 blieb der Vulkan unruhig: Mitte Dezember zählte das Observatorium 234 kleine Vulkanbeben in einer Woche. Ab Mai 2026 verschob sich am Gipfel außerdem der Boden um einige Zentimeter; zuletzt bewegte er sich kaum noch.',
        en: 'The volcano remained restless in 2026: in mid-December the observatory counted 234 small volcanic earthquakes in one week. From May 2026 the ground at the summit also shifted by a few centimetres; most recently it has hardly moved.',
      },
      {
        de: 'Gefährlich wären bei einem neuen Ausbruch vor allem Glutlawinen, Ascheregen und Schlammströme. Den aktuellen Stand veröffentlicht das Observatorium jede Woche.',
        en: 'In a new eruption the main dangers would be glowing avalanches, ashfall and mudflows. The observatory publishes the current situation every week.',
      },
    ],
    monitoring: {
      label: {
        de: 'Vulkanologisches und seismologisches Observatorium Martinique (OVSM-IPGP)',
        en: 'Volcanological and Seismological Observatory of Martinique (OVSM-IPGP)',
      },
      url: 'https://www.ipgp.fr/en/observatory-releases-and-bulletins/',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Der bekannteste Weg beginnt am Parkplatz Aileron oberhalb von Morne-Rouge, auf rund 820 m Höhe.',
        en: 'The best-known route starts at the Aileron car park above Morne-Rouge, at about 820 m.',
      },
    },
    {
      title: { de: 'Wandern', en: 'Hiking' },
      text: {
        de: 'Vom Aileron führt ein markierter, steiler Pfad zum Kraterrand. An felsigen Stellen braucht man die Hände.',
        en: 'From Aileron a marked, steep path leads to the crater rim. You need your hands on rocky sections.',
      },
    },
    {
      title: { de: 'Beste Zeit', en: 'Best time to go' },
      text: {
        de: 'Am besten bei trockenem Wetter und früh am Morgen losgehen.',
        en: 'It is best to set out in dry weather and early in the morning.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Vor der Tour das Wetter und die Hinweise des Observatoriums und der Behörden prüfen. Regenjacke, Wasser und Proviant mitnehmen.',
        en: 'Check the weather and the advice of the observatory and the authorities before you go. Bring a rain jacket, water and food.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Der Turm aus Lava', en: 'The tower of lava' },
      text: {
        de: 'Ab Herbst 1902 schob sich ein Pfropfen aus fester Lava aus dem Krater. Er wurde rund 300 m hoch, bevor er 1903 zerfiel.',
        en: 'From autumn 1902 a plug of solid lava pushed out of the crater. It grew about 300 m tall before it collapsed in 1903.',
      },
    },
    {
      title: { de: 'Gerettet durch dicke Mauern', en: 'Saved by thick walls' },
      text: {
        de: 'Cyparis überlebte, weil er im Gefängnis saß.',
        en: 'Cyparis survived because he was in jail.',
      },
    },
  ],
  bridges: [
    {
      section: 'structure',
      title: { de: 'Was ist ein Lavadom?', en: 'What is a lava dome?' },
      text: {
        de: 'Sehr zähe Lava fließt nicht ab, sondern türmt sich über dem Schlot auf. Bricht ein solcher Dom ab, kann eine Glutlawine entstehen.',
        en: 'Very sticky lava does not flow away but piles up above the conduit. If such a dome breaks off, it can set off a glowing avalanche.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
      articlePath: '/knowledge/volcano-types',
      articleSection: 'cones-and-domes',
    },
    {
      section: 'famous',
      title: { de: 'Pyroklastischer Strom', en: 'Pyroclastic flow' },
      text: {
        de: 'So heißt eine Lawine aus heißem Gas, Asche und Gestein. Sie ist schneller als jeder Mensch laufen kann. Saint-Pierre ist das bekannteste Beispiel des 20. Jahrhunderts.',
        en: 'This is an avalanche of hot gas, ash and rock. It is faster than anyone can run. Saint-Pierre is the best-known example of the 20th century.',
      },
      topic: { de: 'Was ein Vulkan ausstößt', en: 'What volcanoes eject' },
      articlePath: '/knowledge/what-volcanoes-eject',
      articleSection: 'pyroclastic-flows',
    },
  ],
  sources: [
    gvpSource('Pelée', 360120),
    literature(
      'The OVSM-IPGP recommends Montagne Pelée to be placed under yellow volcanic watch',
      'Institut de physique du globe de Paris (IPGP), 2020',
      'https://www.ipgp.fr/en/news-and-agenda/news/ovsm-ipgp-recommends-montagne-pelee-to-be-placed-under-yellow-volcanic-watch',
    ),
    literature(
      'Bulletin mensuel de l’activité volcanique et sismique de la Martinique, juillet 2026',
      'OVSM-IPGP, 2026',
      'https://www.ipgp.fr/wp-content/uploads/2026/08/OVSM_2026_07_fra.pdf',
    ),
    literature(
      'Martinique. 234 séismes sous la Pelée cette semaine',
      'KARIBINFO, 2026',
      'https://www.karibinfo.com/news/martinique-234-seismes-sous-la-pelee-cette-semaine/',
    ),
    literature(
      'Volcano Watch: A pioneering volcanologist narrowly beats the reaper',
      'U.S. Geological Survey, Hawaiian Volcano Observatory',
      'https://www.usgs.gov/news/volcano-watch-a-pioneering-volcanologist-narrowly-beats-reaper',
    ),
    literature(
      'Benchmarks: May 8, 1902: The deadly eruption of Mount Pelée',
      'EARTH Magazine, American Geosciences Institute',
      'https://www.earthmagazine.org/article/benchmarks-may-8-1902-deadly-eruption-mount-pelee',
    ),
    literature('Mt. Pelée Eruption (1902)', 'How Volcanoes Work, San Diego State University', 'https://volcanoes.sdsu.edu/Pelee.html'),
    literature(
      'Randonnée pédestre Montagne Pelée par l’Aileron',
      'Comité Martiniquais du Tourisme',
      'https://www.martinique.org/en/things-to-do/culture-heritage/randonnee-pedestre-montagne-pelee-par-laileron',
    ),
    PELEE_IMAGE_SOURCE,
    ...COMMON_SOURCES,
  ],
  lastChecked: '2026-12-24',
};
