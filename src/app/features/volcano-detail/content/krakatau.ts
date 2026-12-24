import { KRAKATAU_IMAGE, KRAKATAU_IMAGE_SOURCE } from './krakatau-image';
import { KRAKATAU_MAP_GEO } from './krakatau-map';
import { sundaJavaMap } from './sunda-java-plate-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Krakatau. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 19.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Todesopfer 1883: amtliche Zahl 36.417 (USGS nach Simkin und Fiske), NOAA „rund 36.000, davon über 34.000 durch
 *   Flutwellen“, Walter u. a. 2019 „über 36.000“ → „rund 36.000“.
 * - Todesopfer 2018: BNPB 437 (Stand 14.01.2019, GVP/BGVN 44:03 und NOAA), Walter u. a. „rund 430“ → „437 nach Angaben der
 *   Katastrophenschutzbehörde“.
 * - Alter der ersten Caldera: GVP nennt „vielleicht 416“ und „um 535“ → beide Jahre, ausdrücklich unsicher.
 * - Höhe von Anak Krakatau: 338 m vor dem Abbruch, rund 155 m im August 2019 (GVP/BGVN); die Insel wächst seitdem wieder.
 *   Die Vulkandaten (GVP 2026) nennen 285 m, `volcanoes.ts` 155 m → keine aktuelle Höhe im Text.
 * - Ausbrüche 2024–2026: nur Jahresangabe der GVP-Daten (letzter Ausbruch 2026) und das Satellitenbild vom 2. Juli 2026.
 * - Aktuelle Warnstufe und Sperrradius bewusst nicht genannt (ändern sich mit der Aktivität).
 */
export const KRAKATAU: VolcanoDetailContent = {
  id: 'krakatau',
  image: {
    ...KRAKATAU_IMAGE,
    alt: {
      de: 'Satellitenbild der Krakatau-Inseln im blauen Meer: in der Mitte die kleine, kahle Insel Anak Krakatau mit einer weißen Aschewolke, ringsum die grünen Inselreste Sertung, Panjang und Rakata',
      en: 'Satellite image of the Krakatoa islands in the blue sea: in the middle the small, bare island of Anak Krakatau with a white ash plume, surrounded by the green remnant islands of Sertung, Panjang and Rakata',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Australische Platte unter die Sunda-Platte abtaucht',
    en: 'Above the zone where the Australian Plate sinks beneath the Sunda Plate',
  },
  essentials: [
    {
      de: 'Krakatau liegt in der Sundastraße zwischen Java und Sumatra. Vom alten Vulkan sind nur drei Inseln übrig: Rakata, Sertung und Panjang.',
      en: 'Krakatoa lies in the Sunda Strait between Java and Sumatra. Only three islands are left of the old volcano: Rakata, Sertung and Panjang.',
    },
    {
      de: 'Im August 1883 zerriss ein gewaltiger Ausbruch die Insel. Rund 36.000 Menschen starben, die meisten durch Flutwellen.',
      en: 'In August 1883 a huge eruption tore the island apart. About 36,000 people died, most of them in tsunamis.',
    },
    {
      de: 'Der Knall war bis nach Australien und bis auf die Insel Rodrigues im Indischen Ozean zu hören, fast 4.800 km entfernt.',
      en: 'The bang could be heard as far away as Australia and the island of Rodrigues in the Indian Ocean, almost 4,800 km away.',
    },
    {
      de: 'Seit 1927 wächst in der Mitte ein neuer Inselvulkan: Anak Krakatau, das „Kind des Krakatau“.',
      en: 'Since 1927 a new island volcano has been growing in the middle: Anak Krakatau, the “Child of Krakatoa”.',
    },
    {
      de: 'Im Dezember 2018 rutschte eine Flanke von Anak Krakatau ins Meer. Die Flutwelle tötete über 400 Menschen.',
      en: 'In December 2018 one flank of Anak Krakatau slid into the sea. The tsunami killed more than 400 people.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Südwestlich von Sumatra und südlich von Java liegt der Sundagraben, eine tiefe Rinne im Meeresboden. Dort taucht die Australische Platte nach Norden unter die Sunda-Platte ab, um etwa 5 bis 7 cm im Jahr. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und das entstandene Magma steigt auf.',
        en: 'South-west of Sumatra and south of Java lies the Sunda Trench, a deep groove in the seafloor. There the Australian Plate sinks northwards beneath the Sunda Plate, by about 5 to 7 cm a year. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and the resulting magma rises.',
      },
      {
        de: 'So entstand der Sundabogen, eine lange Kette von Vulkanen auf Sumatra, Java und den Inseln weiter östlich. Krakatau liegt dazwischen, in der Meerenge zwischen Sumatra und Java.',
        en: 'This created the Sunda Arc, a long chain of volcanoes on Sumatra, Java and the islands further east. Krakatoa lies in between, in the strait between Sumatra and Java.',
      },
      {
        de: 'Krakatau ist schon mehrmals eingestürzt. Ein älterer Vulkan brach vielleicht im Jahr 416 oder um 535 ein und hinterließ einen Kessel von rund 7 km Durchmesser, eine Caldera. Darin wuchsen neue Kegel: Rakata, Danan und Perbuwatan. Zusammen bildeten sie die Insel Krakatau, die 1883 zum großen Teil verschwand.',
        en: 'Krakatoa has collapsed several times. An older volcano caved in, perhaps in the year 416 or around 535, leaving a basin about 7 km across: a caldera. New cones grew inside it: Rakata, Danan and Perbuwatan. Together they formed the island of Krakatoa, most of which disappeared in 1883.',
      },
    ],
    map: sundaJavaMap(KRAKATAU_MAP_GEO, 'krakatau', {
      de: 'Die Australische Platte taucht südwestlich von Sumatra und südlich von Java nach Norden unter die Sunda-Platte ab (Linie mit Zacken). Darüber liegt der Sundabogen mit Krakatau in der Sundastraße.',
      en: 'South-west of Sumatra and south of Java the Australian Plate sinks northwards beneath the Sunda Plate (line with teeth). The Sunda Arc with Krakatoa in the Sunda Strait lies above it.',
    }),
  },
  structure: crossSectionFromTemplate('caldera', {
    title: {
      de: 'Querschnitt durch Krakatau von West nach Ost',
      en: 'Cross-section through Krakatoa from west to east',
    },
    seaLevel: 190 / 440,
    sides: {
      west: { de: 'West · Sertung', en: 'West · Sertung' },
      east: { de: 'Ost · Panjang', en: 'East · Panjang' },
    },
    overrides: {
      magma: {
        text: {
          de: 'In der Tiefe unter der Caldera sammelt sich Magma. Aus ihm ist seit 1927 der junge Vulkan Anak Krakatau gewachsen.',
          en: 'Magma collects deep beneath the caldera. Since 1927 the young volcano Anak Krakatau has grown from it.',
        },
      },
      conduit: {
        text: {
          de: 'Durch den Schlot steigt Magma bis in den Krater von Anak Krakatau. Nach dem Abbruch 2018 lag der Schlot eine Zeit lang sogar unter dem Meeresspiegel.',
          en: 'Magma rises through the conduit into the crater of Anak Krakatau. After the collapse in 2018 the vent even lay below sea level for a while.',
        },
        shape: {
          d: 'M492 372C495 340 496 280 499 166L503 166C506 280 505 340 508 372Z',
          material: 'conduit',
        },
        marker: [500, 346],
      },
      caldera: {
        text: {
          de: 'Der Kessel ist rund 7 km breit und mit Meerwasser gefüllt. 1883 brach hier die Insel Krakatau ein, als sich die Magmakammer darunter leerte.',
          en: 'The basin is about 7 km wide and filled with seawater. In 1883 the island of Krakatoa caved in here when the magma chamber beneath it emptied.',
        },
      },
      wall: {
        label: { de: 'Calderarand mit Inselresten', en: 'Caldera rim with remnant islands' },
        text: {
          de: 'Nur der Rand des Kessels ragt aus dem Meer: Sertung und Panjang sind Reste eines älteren Vulkans, Rakata im Süden ist der Rest der Insel, die 1883 einstürzte.',
          en: 'Only the rim of the basin rises out of the sea: Sertung and Panjang are remnants of an older volcano, and Rakata in the south is what is left of the island that collapsed in 1883.',
        },
      },
      sea: {
        text: {
          de: 'Die Sundastraße verbindet die Javasee mit dem Indischen Ozean. Flutwellen von Krakatau trafen 1883 und 2018 die Küsten von Java und Sumatra.',
          en: 'The Sunda Strait links the Java Sea with the Indian Ocean. Tsunamis from Krakatoa struck the coasts of Java and Sumatra in 1883 and 2018.',
        },
      },
    },
    extraParts: [
      {
        after: 'wall',
        part: {
          id: 'anak-krakatau',
          label: { de: 'Anak Krakatau', en: 'Anak Krakatau' },
          text: {
            de: 'Das „Kind des Krakatau“ wuchs ab 1927 vom Boden der Caldera aus dem Meer. Im Dezember 2018 war es 338 m hoch, dann rutschte seine Südwestflanke ab. Im August 2019 war die Insel nur noch rund 155 m hoch.',
            en: 'The “Child of Krakatoa” grew out of the sea from the caldera floor from 1927 onwards. In December 2018 it was 338 m high; then its south-west flank slid away. By August 2019 the island was only about 155 m high.',
          },
          shape: {
            d: 'M424 318L450 270L470 224L484 186L494 164L504 162L514 172L530 206L556 262L588 318Z',
            material: 'lava',
          },
          marker: [530, 270],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 535,
      approximate: true,
      text: {
        de: 'Ein älterer Vulkan stürzt ein, und eine Caldera von rund 7 km entsteht. Das Jahr ist unsicher; genannt werden auch 416.',
        en: 'An older volcano collapses, forming a caldera about 7 km wide. The year is uncertain; 416 is also mentioned.',
      },
    },
    {
      from: 1883,
      text: {
        de: 'Ab Mai steigt Asche auf. Am 26. und 27. August folgt der Höhepunkt: Die Insel bricht ein, Flutwellen töten rund 36.000 Menschen.',
        en: 'From May ash rises from the volcano. The climax follows on 26 and 27 August: the island collapses and tsunamis kill about 36,000 people.',
      },
    },
    {
      from: 1927,
      to: 1930,
      text: {
        de: 'Am 29. Dezember 1927 beginnt in der Caldera ein Ausbruch unter dem Meer. Daraus wächst eine neue Insel: Anak Krakatau.',
        en: 'On 29 December 1927 an eruption begins under the sea inside the caldera. A new island grows out of it: Anak Krakatau.',
      },
    },
    {
      from: 2018,
      to: 2020,
      text: {
        de: 'Neue Ausbruchsphase ab Juni 2018. Am 22. Dezember rutscht die Südwestflanke ins Meer; die Flutwelle tötet 437 Menschen.',
        en: 'New eruptive phase from June 2018. On 22 December the south-west flank slides into the sea; the tsunami kills 437 people.',
      },
    },
    {
      from: 2021,
      to: 2023,
      text: {
        de: 'Immer wieder Explosionen mit Aschewolken, die bis zu 2 km aufsteigen.',
        en: 'Repeated explosions with ash plumes rising up to 2 km.',
      },
    },
    {
      from: 2026,
      text: {
        de: 'Anak Krakatau stößt erneut Asche aus. Ein Satellitenbild vom 2. Juli 2026 zeigt die Aschewolke (Kopfbild).',
        en: 'Anak Krakatau emits ash again. A satellite image from 2 July 2026 shows the ash plume (header image).',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch von 1883', en: 'The 1883 eruption' },
    paragraphs: [
      {
        de: 'Im Mai 1883 sah die Besatzung eines vorbeifahrenden Schiffs eine Aschewolke über Krakatau aufsteigen. Den ganzen Sommer über blieb der Vulkan unruhig.',
        en: 'In May 1883 the crew of a passing ship saw an ash cloud rising above Krakatoa. The volcano stayed restless all summer.',
      },
      {
        de: 'Am 26. und 27. August folgten gewaltige Explosionen. Glühende Wolken aus Gas und Asche fegten über das Meer bis an die rund 40 km entfernte Küste Sumatras. Die Magmakammer leerte sich, und der größte Teil der Insel stürzte ins Meer.',
        en: 'On 26 and 27 August huge explosions followed. Glowing clouds of gas and ash swept across the sea to the coast of Sumatra, about 40 km away. The magma chamber emptied and most of the island collapsed into the sea.',
      },
      {
        de: 'Dabei entstanden Flutwellen. In der Provinz Banten auf Java war die höchste Welle rund 41 m hoch. Von den rund 36.000 Toten starben über 34.000 in den Flutwellen.',
        en: 'This set off tsunamis. In the province of Banten on Java the highest wave was about 41 m high. Of the roughly 36,000 dead, more than 34,000 died in the tsunamis.',
      },
      {
        de: 'Die Folgen reichten um die ganze Welt. Die Druckwelle der Explosion lief mehrmals um die Erde. Asche und Gase in großer Höhe kühlten das Klima: Die Temperatur auf der Erde sank im Mittel um bis zu 0,5 °C. Erst 1888 war sie wieder normal.',
        en: 'The effects reached around the world. The pressure wave of the explosion travelled around the Earth several times. Ash and gases high in the atmosphere cooled the climate: the average temperature on Earth fell by up to 0.5 °C. Only in 1888 was it back to normal.',
      },
    ],
    note: {
      de: 'Wie viele Menschen genau starben, weiß niemand. Die US-Behörde für Geologie (USGS) nennt genau 36.417 Tote, andere Quellen sprechen von rund 36.000.',
      en: 'No one knows exactly how many people died. The U.S. Geological Survey (USGS) gives a figure of exactly 36,417 dead; other sources speak of about 36,000.',
    },
  },
  people: [
    {
      title: { de: 'Die Küsten der Sundastraße', en: 'The coasts of the Sunda Strait' },
      text: {
        de: 'An den Küsten von Java und Sumatra lagen 1883 viele Dörfer und Städte. Die Flutwellen zerstörten sie. Die allermeisten Todesopfer des Ausbruchs starben im Wasser, nicht durch Asche oder Glut.',
        en: 'In 1883 many villages and towns lay on the coasts of Java and Sumatra. The tsunamis destroyed them. The vast majority of the victims of the eruption died in the water, not from ash or glowing clouds.',
      },
    },
    {
      title: { de: 'Die Nacht des 22. Dezember 2018', en: 'The night of 22 December 2018' },
      text: {
        de: 'Am Abend brach Anak Krakatau heftig aus. Gegen 21:27 Uhr erreichte die erste Flutwelle die Strände von Anyer und Carita auf Java, kurz danach eine zweite, größere. Die Katastrophenschutzbehörde BNPB zählte 437 Tote.',
        en: 'In the evening Anak Krakatau erupted violently. At about 21:27 the first tsunami wave reached the beaches of Anyer and Carita on Java, followed shortly by a second, larger one. The disaster management agency BNPB counted 437 dead.',
      },
    },
    {
      title: { de: 'Ein Vulkan in Sichtweite', en: 'A volcano within sight' },
      text: {
        de: 'Von der Westküste Javas aus kann man Anak Krakatau sehen und bei Ausbrüchen sogar hören. Im Dorf Pasauran an der Küste steht die Beobachtungsstation, die den Vulkan überwacht.',
        en: 'From the west coast of Java you can see Anak Krakatau, and during eruptions even hear it. The observation post that monitors the volcano stands in the coastal village of Pasauran.',
      },
    },
  ],
  today: {
    asOf: '2026-12-19',
    paragraphs: [
      {
        de: 'Anak Krakatau bricht seit 1927 immer wieder aus. Nach dem Abbruch 2018 wuchs die Insel wieder, und es folgten weitere Ausbruchsphasen, zuletzt 2026 (Stand Dezember 2026).',
        en: 'Anak Krakatau has erupted again and again since 1927. After the 2018 collapse the island grew again, and further eruptive phases followed, most recently in 2026 (as of December 2026).',
      },
      {
        de: 'Das indonesische Zentrum für Vulkanologie (PVMBG) überwacht den Vulkan mit Messgeräten auf den Inseln, darunter Seismometer und Kameras. Die Daten laufen in der Station in Pasauran auf Java zusammen.',
        en: 'Indonesia’s Centre for Volcanology (PVMBG) monitors the volcano with instruments on the islands, including seismometers and cameras. The data come together at the observation post in Pasauran on Java.',
      },
      {
        de: 'Gefährlich sind Explosionen mit Gesteinsbrocken und Asche nahe am Krater. Rutscht wieder eine Flanke ab, können Flutwellen entstehen, auch ohne starkes Erdbeben. Wie weit man Abstand halten muss, legen die Behörden je nach Aktivität fest.',
        en: 'Explosions hurling rocks and ash are dangerous near the crater. If another flank slides away, tsunamis can form, even without a strong earthquake. The authorities set how far away people must stay, depending on the activity.',
      },
    ],
    monitoring: {
      label: {
        de: 'PVMBG – Zentrum für Vulkanologie und Minderung geologischer Gefahren (Indonesien), Plattform MAGMA Indonesia',
        en: 'PVMBG – Centre for Volcanology and Geological Hazard Mitigation (Indonesia), MAGMA Indonesia platform',
      },
      url: 'https://magma.esdm.go.id/',
    },
  },
  visit: [
    {
      title: { de: 'Aus der Ferne', en: 'From a distance' },
      text: {
        de: 'Von der Küste bei Anyer und Carita im Westen Javas sind es rund 47 km bis Anak Krakatau. An klaren Tagen sieht man von dort die Insel und bei Ausbrüchen die Aschewolken.',
        en: 'From the coast near Anyer and Carita in western Java it is about 47 km to Anak Krakatau. On clear days you can see the island from there, and the ash clouds during eruptions.',
      },
    },
    {
      title: { de: 'Sperrzone', en: 'Exclusion zone' },
      text: {
        de: 'Um den Krater gilt eine Sperrzone, deren Größe sich mit der Aktivität ändert. Wer mit dem Boot zu den Inseln fährt, muss sie einhalten.',
        en: 'An exclusion zone surrounds the crater, and its size changes with the activity. Anyone taking a boat to the islands must respect it.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Die Trockenzeit von etwa Mai bis September. Dann regnet es im Süden Indonesiens am wenigsten.',
        en: 'The dry season from about May to September, when southern Indonesia gets the least rain.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Warnungen der Behörden beachten. Bei einer Warnung vor Flutwellen sofort die Küste verlassen und höher gelegenes Gelände aufsuchen.',
        en: 'Follow the authorities’ warnings. If there is a tsunami warning, leave the coast at once and move to higher ground.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Ein Knall um die halbe Welt', en: 'A bang heard halfway round the world' },
      text: {
        de: 'Die Explosionen von 1883 waren auf fast einem Dreizehntel der Erdoberfläche zu hören. In Australien und auf der Insel Rodrigues im Indischen Ozean hielten Menschen das Geräusch für Kanonendonner.',
        en: 'The 1883 explosions could be heard over almost one-thirteenth of the Earth’s surface. In Australia and on the island of Rodrigues in the Indian Ocean people mistook the sound for gunfire.',
      },
    },
    {
      title: { de: 'Ein kühlerer Planet', en: 'A cooler planet' },
      text: {
        de: 'Nach dem Ausbruch war es auf der Erde im Mittel bis zu 0,5 °C kühler. Erst fünf Jahre später, 1888, waren die Temperaturen wieder normal.',
        en: 'After the eruption the Earth was on average up to 0.5 °C cooler. Only five years later, in 1888, were temperatures back to normal.',
      },
    },
    {
      title: { de: 'Das Kind wächst schnell', en: 'The child grows fast' },
      text: {
        de: 'Anak Krakatau wuchs in gut 90 Jahren vom Meeresboden bis auf 338 m über dem Meer. Ende Dezember 2018, nach dem Abbruch und den folgenden Explosionen, war die Insel nur noch rund 110 m hoch, ein Drittel ihrer früheren Höhe.',
        en: 'In just over 90 years Anak Krakatau grew from the seafloor to 338 m above the sea. By the end of December 2018, after the collapse and the explosions that followed, the island was only about 110 m high, a third of its former height.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen lange Ketten von Vulkanen. Der Sundabogen mit Krakatau ist ein Beispiel dafür.',
        en: 'When one plate sinks beneath another, this is called subduction. Long chains of volcanoes form above such zones. The Sunda Arc with Krakatoa is one example.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist eine Caldera?', en: 'What is a caldera?' },
      text: {
        de: 'Eine Caldera ist ein großer Kessel. Sie entsteht, wenn sich bei einem gewaltigen Ausbruch die Magmakammer leert und der Vulkan darüber einbricht. In der Caldera von Krakatau wächst seitdem ein neuer Vulkan.',
        en: 'A caldera is a large basin. It forms when a huge eruption empties the magma chamber and the volcano above it collapses. A new volcano has been growing inside Krakatoa’s caldera ever since.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Wie Vulkane Flutwellen auslösen', en: 'How volcanoes cause tsunamis' },
      text: {
        de: 'Flutwellen entstehen, wenn sehr viel Wasser auf einmal verdrängt wird: durch Explosionen, durch Glutwolken, die ins Meer stürzen, durch den Einsturz eines Vulkans oder durch eine abrutschende Flanke. Krakatau zeigt das gleich zweimal: 1883 stürzten Glutwolken ins Meer und die Insel brach ein, 2018 rutschte eine Flanke ab.',
        en: 'Tsunamis form when a lot of water is pushed aside at once: by explosions, by glowing clouds plunging into the sea, by the collapse of a volcano or by a flank sliding away. Krakatoa shows this twice: in 1883 glowing clouds plunged into the sea and the island caved in, and in 2018 a flank slid away.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Krakatau (262000)', en: 'Krakatau (262000)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=262000',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Report on Krakatau (Indonesia), March 2019 (Bulletin of the Global Volcanism Network 44:3)',
        en: 'Report on Krakatau (Indonesia), March 2019 (Bulletin of the Global Volcanism Network 44:3)',
      },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN201903-262000',
    },
    {
      title: {
        de: 'Report on Krakatau (Indonesia), August 2019 (Bulletin of the Global Volcanism Network 44:8)',
        en: 'Report on Krakatau (Indonesia), August 2019 (Bulletin of the Global Volcanism Network 44:8)',
      },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN201908-262000',
    },
    {
      title: {
        de: 'Complex hazard cascade culminating in the Anak Krakatau sector collapse',
        en: 'Complex hazard cascade culminating in the Anak Krakatau sector collapse',
      },
      publisher: {
        de: 'Walter, T. R., Haghshenas Haghighi, M., Schneider, F. M. u. a., Nature Communications 10, 4339, 2019',
        en: 'Walter, T. R., Haghshenas Haghighi, M., Schneider, F. M. et al., Nature Communications 10, 4339, 2019',
      },
      url: 'https://doi.org/10.1038/s41467-019-12284-5',
    },
    {
      title: {
        de: 'On this day: Historic Krakatau eruption of 1883',
        en: 'On this day: Historic Krakatau eruption of 1883',
      },
      publisher: {
        de: 'NOAA National Centers for Environmental Information',
        en: 'NOAA National Centers for Environmental Information',
      },
      url: 'https://www.ncei.noaa.gov/news/day-historic-krakatau-eruption-1883',
    },
    {
      title: {
        de: 'Perkembangan Terkini Aktivitas Gunung Anak Krakatau: Tinggi Gunung Tinggal 110 Meter',
        en: 'Perkembangan Terkini Aktivitas Gunung Anak Krakatau: Tinggi Gunung Tinggal 110 Meter',
      },
      publisher: {
        de: 'Ministerium für Energie und Bodenschätze der Republik Indonesien (ESDM), PVMBG, Dezember 2018',
        en: 'Ministry of Energy and Mineral Resources of the Republic of Indonesia (ESDM), PVMBG, December 2018',
      },
      url: 'https://esdm.go.id/en/media-center/news-archives/perkembangan-terkini-aktivitas-gunung-anak-krakatau-pvmbg-tinggi-gunung-tinggal-110-meter',
    },
    {
      title: { de: 'Krakatoa Eruption of 1883: Report of the Krakatoa Committee', en: 'Krakatoa Eruption of 1883: Report of the Krakatoa Committee' },
      publisher: { de: 'Royal Society, London, 1888', en: 'Royal Society, London, 1888' },
      url: 'https://archive.org/details/eruptionofkrakat00roya',
    },
    {
      title: {
        de: 'Which volcanic eruptions were the deadliest?',
        en: 'Which volcanic eruptions were the deadliest?',
      },
      publisher: { de: 'U.S. Geological Survey', en: 'U.S. Geological Survey' },
      url: 'https://www.usgs.gov/faqs/which-volcanic-eruptions-were-deadliest',
    },
    {
      title: {
        de: 'Seismicity of the Earth 1900–2012 Java and vicinity',
        en: 'Seismicity of the Earth 1900–2012 Java and vicinity',
      },
      publisher: {
        de: 'Jones, E. S., Hayes, G. P., Bernardino, M. u. a., U.S. Geological Survey Open-File Report 2010-1083-N, 2014',
        en: 'Jones, E. S., Hayes, G. P., Bernardino, M. et al., U.S. Geological Survey Open-File Report 2010-1083-N, 2014',
      },
      url: 'https://doi.org/10.3133/ofr20101083N',
    },
    {
      title: {
        de: 'Identification of three dominant rainfall regions within Indonesia and their relationship to sea surface temperature',
        en: 'Identification of three dominant rainfall regions within Indonesia and their relationship to sea surface temperature',
      },
      publisher: {
        de: 'Aldrian, E. und Susanto, R. D., International Journal of Climatology 23 (12), S. 1435–1452, 2003',
        en: 'Aldrian, E. and Susanto, R. D., International Journal of Climatology 23 (12), pp. 1435–1452, 2003',
      },
      url: 'https://doi.org/10.1002/joc.950',
    },
    {
      title: {
        de: 'MAGMA Indonesia – Vulkanberichte',
        en: 'MAGMA Indonesia – volcano reports',
      },
      publisher: {
        de: 'Pusat Vulkanologi dan Mitigasi Bencana Geologi (PVMBG), Indonesien',
        en: 'Pusat Vulkanologi dan Mitigasi Bencana Geologi (PVMBG), Indonesia',
      },
      url: 'https://magma.esdm.go.id/',
    },
    KRAKATAU_IMAGE_SOURCE,
    {
      title: {
        de: 'Kartengrundlage der Mini-Karte: Natural Earth',
        en: 'Base map of the mini map: Natural Earth',
      },
      publisher: { de: 'Natural Earth', en: 'Natural Earth' },
      url: 'https://www.naturalearthdata.com/',
      role: 'map',
      license: { de: 'gemeinfrei', en: 'public domain' },
    },
    {
      title: {
        de: 'Plattengrenzen der Mini-Karte: An updated digital model of plate boundaries',
        en: 'Plate boundaries of the mini map: An updated digital model of plate boundaries',
      },
      publisher: {
        de: 'Bird, P., Geochemistry Geophysics Geosystems 4 (3), 2003; Daten: Hugo Ahlenius, Nordpil',
        en: 'Bird, P., Geochemistry Geophysics Geosystems 4 (3), 2003; data: Hugo Ahlenius, Nordpil',
      },
      url: 'https://github.com/fraxen/tectonicplates',
      role: 'map',
      license: { de: 'ODC-BY 1.0', en: 'ODC-BY 1.0' },
      licenseUrl: 'https://opendatacommons.org/licenses/by/1-0/',
    },
    {
      title: { de: 'Querschnitt', en: 'Cross-section' },
      publisher: { de: 'Eigene Illustration, Inside Earth', en: 'Own illustration, Inside Earth' },
      role: 'illustration',
    },
  ],
  lastChecked: '2026-12-19',
};
