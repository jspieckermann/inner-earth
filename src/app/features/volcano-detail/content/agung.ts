import { AGUNG_IMAGE, AGUNG_IMAGE_SOURCE } from './agung-image';
import { AGUNG_MAP_GEO } from './agung-map';
import { baliSumbawaMap } from './bali-sumbawa-plate-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Agung. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 19.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Letzter Ausbruch: Die Phase 2017–2019 endete am 13.06.2019 (GVP). GVP führt zusätzlich 03.04.–27.05.2022 als bestätigten
 *   kleinen Ausbruch (VEI 1, Aschewolken laut Darwin VAAC, BGVN 49:01) und den 13.12.2022 als unsicher. Die Vulkandaten
 *   nennen 2022; Syahbana u. a. 2019 sprechen von der Aktivität 2017–19. Die Zeitleiste endet mit 2022 und nennt die
 *   Herkunft; Entscheidung 2019 oder 2022 durch mr-blue.
 * - Todesopfer 1963: GVP „über 1.100“, Syahbana u. a. „über 1.000“ → „über 1.000“, Notiz mit beiden Angaben.
 * - Evakuierte 2017: GVP „über 140.000“, Syahbana u. a. „rund 140.000“ → „rund 140.000“.
 * - Schließung des Flughafens Ngurah Rai: GVP 27.–29.11.2017, Syahbana u. a. 26.–29.11. → „mehrere Tage“.
 * - Glaube: nur, was GVP, Syahbana u. a. und Antara belegen (heiliger Berg der Hindus auf Bali, Besakih 7 km südwestlich,
 *   Sperrung des Aufstiegs bei Zeremonien in Pura Pasar Agung). Für „Muttertempel“ fand sich kein zugänglicher Beleg.
 * - Aktuelle Warnstufe bewusst nicht genannt.
 */
export const AGUNG: VolcanoDetailContent = {
  id: 'agung',
  image: {
    ...AGUNG_IMAGE,
    alt: {
      de: 'Der Agung als ebenmäßiger, kahler Kegel über einer Wolkenbank, im Vordergrund grüne Reisterrassen und Wald',
      en: 'Mount Agung as an even, bare cone above a bank of clouds, with green rice terraces and forest in the foreground',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Australische Platte unter die Sunda-Platte abtaucht',
    en: 'Above the zone where the Australian Plate sinks beneath the Sunda Plate',
  },
  essentials: [
    {
      de: 'Der Agung ist mit 2.997 m der höchste Berg Balis. Für die Hindus auf Bali ist er der heiligste Berg der Insel.',
      en: 'At 2,997 m, Mount Agung is the highest mountain on Bali. For Bali’s Hindus it is the island’s most sacred mountain.',
    },
    {
      de: '1963 brach er so heftig aus wie nur wenige Vulkane im 20. Jahrhundert. Über 1.000 Menschen starben.',
      en: 'In 1963 it erupted as violently as only a few volcanoes did in the 20th century. More than 1,000 people died.',
    },
    {
      de: '2017 erwachte er wieder. Rund 140.000 Menschen verließen ihre Häuser, und Balis internationaler Flughafen war mehrere Tage geschlossen.',
      en: 'In 2017 it woke up again. About 140,000 people left their homes, and Bali’s international airport was closed for several days.',
    },
    {
      de: 'Quellen an seiner Südflanke speisen die Bewässerung der Reisterrassen.',
      en: 'Springs on its southern flank feed the irrigation of the rice terraces.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Südlich von Bali liegt der Sundagraben, eine tiefe Rinne im Meeresboden. Dort taucht die Australische Platte nach Norden unter die Sunda-Platte ab, um einige Zentimeter im Jahr. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und das entstandene Magma steigt auf.',
        en: 'South of Bali lies the Sunda Trench, a deep groove in the seafloor. There the Australian Plate sinks northwards beneath the Sunda Plate, by a few centimetres a year. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and the resulting magma rises.',
      },
      {
        de: 'So entstand der Sundabogen, eine lange Kette von Vulkanen von Sumatra über Java bis zu den Inseln östlich von Bali. Auf Bali gehören der Agung und sein Nachbar, die Batur-Caldera, dazu.',
        en: 'This created the Sunda Arc, a long chain of volcanoes from Sumatra across Java to the islands east of Bali. On Bali, Mount Agung and its neighbour, the Batur caldera, belong to it.',
      },
      {
        de: 'Der Agung erhebt sich am Südostrand der Batur-Caldera im Osten Balis. Seine Hänge reichen im Norden und Süden bis an die Küste. Der Gipfel ist rund 1,5 km lang: Im Westen liegt der höchste Punkt, im Osten ein 800 m breiter Krater mit steilen Wänden.',
        en: 'Mount Agung rises at the south-east rim of the Batur caldera in eastern Bali. Its slopes reach the coast in the north and south. The summit is about 1.5 km long: the highest point is in the west, and in the east there is an 800-m-wide crater with steep walls.',
      },
    ],
    map: baliSumbawaMap(AGUNG_MAP_GEO, 'agung', {
      de: 'Die Australische Platte taucht südlich von Bali, Lombok und Sumbawa nach Norden unter die Sunda-Platte ab (Linie mit Zacken). Darüber liegt der Sundabogen mit dem Agung im Osten Balis.',
      en: 'South of Bali, Lombok and Sumbawa the Australian Plate sinks northwards beneath the Sunda Plate (line with teeth). The Sunda Arc with Mount Agung in eastern Bali lies above it.',
    }),
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Agung von Nord nach Süd',
      en: 'Cross-section through Mount Agung from north to south',
    },
    height: 1.15,
    sides: {
      west: { de: 'Nord', en: 'North' },
      east: { de: 'Süd', en: 'South' },
    },
    overrides: {
      magma: {
        text: {
          de: 'In mehr als 12 km Tiefe unter dem Berg liegt vermutlich eine Magmakammer. Vor dem Ausbruch 2017 blähte sie sich auf, und der Boden darüber hob sich.',
          en: 'A magma chamber probably lies more than 12 km beneath the mountain. Before the 2017 eruption it swelled, and the ground above it rose.',
        },
      },
      conduit: {
        text: {
          de: 'Im Herbst 2017 drang Magma in der Tiefe in einen Spalt zwischen Agung und Batur ein. Ab Ende November brach der Vulkan am Gipfel aus.',
          en: 'In autumn 2017 magma forced its way into a crack deep between Agung and Batur. From the end of November the volcano erupted at the summit.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Ein rund 800 m breiter Krater mit steilen Wänden. Ende 2017 bedeckte frische Lava seinen Boden und füllte ihn etwa zu einem Drittel.',
          en: 'A crater about 800 m wide with steep walls. At the end of 2017 fresh lava covered its floor and filled about a third of it.',
        },
        marker: [404, 62],
      },
      layers: {
        text: {
          de: 'Der hohe, ebenmäßige Kegel besteht aus vielen Lagen von Lava und Asche.',
          en: 'The tall, even cone is made of many layers of lava and ash.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'lava-1963',
          label: { de: 'Lavastrom von 1963', en: 'Lava flow of 1963' },
          text: {
            de: 'Ab dem 19. Februar 1963 floss ein Lavastrom 7,5 km weit die Nordflanke hinab.',
            en: 'From 19 February 1963 a lava flow ran 7.5 km down the northern flank.',
          },
          shape: { d: 'M430 59L410 90L360 161L330 191L330 181L360 151L410 80L430 49Z', material: 'lava' },
          marker: [340, 120],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'deposits-1963',
          label: { de: 'Glutlawinen und Schlammströme von 1963', en: 'Glowing avalanches and mudflows of 1963' },
          text: {
            de: 'Am 17. März und 16. Mai 1963 rasten Glutlawinen bis zu 14 km weit die Täler hinab. Danach spülte Regen die Asche als Schlammströme ins Tal. Sie richteten die meisten Schäden an.',
            en: 'On 17 March and 16 May 1963 glowing avalanches raced up to 14 km down the valleys. Afterwards rain washed the ash down as mudflows. They caused most of the damage.',
          },
          shape: {
            d: 'M560 104L600 161L660 221L740 265L840 291L900 295L900 287L840 283L740 257L660 213L600 153L560 96Z',
            material: 'strata',
          },
          marker: [740, 228],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 1808,
      text: {
        de: 'Der erste überlieferte Ausbruch.',
        en: 'The first recorded eruption.',
      },
    },
    {
      from: 1843,
      text: {
        de: 'Ein großer Ausbruch. Danach ruht der Berg 120 Jahre lang.',
        en: 'A large eruption. Afterwards the mountain rests for 120 years.',
      },
    },
    {
      from: 1963,
      to: 1964,
      text: {
        de: 'Einer der größten Ausbrüche des 20. Jahrhunderts. Lava, Glutlawinen und Schlammströme; über 1.000 Tote.',
        en: 'One of the largest eruptions of the 20th century. Lava, glowing avalanches and mudflows; more than 1,000 dead.',
      },
    },
    {
      from: 2017,
      to: 2019,
      text: {
        de: 'Ab September 2017 viele Erdbeben, rund 140.000 Menschen verlassen ihre Häuser. Ab November Ausbrüche mit Aschewolken; Lava füllt den Krater.',
        en: 'From September 2017 many earthquakes, and about 140,000 people leave their homes. From November eruptions with ash clouds; lava fills the crater.',
      },
    },
    {
      from: 2022,
      text: {
        de: 'Im April und Mai steigen kleine Aschewolken auf. Das Smithsonian zählt sie als kleinen Ausbruch.',
        en: 'In April and May small ash clouds rise. The Smithsonian counts them as a small eruption.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch von 1963', en: 'The 1963 eruption' },
    paragraphs: [
      {
        de: 'Nach 120 Jahren Ruhe bebte im Februar 1963 die Erde unter dem Agung. Am 18. Februar begann der Ausbruch. Ab dem nächsten Tag floss Lava die Nordflanke hinab, am Ende 7,5 km weit.',
        en: 'After 120 years of rest, the ground beneath Mount Agung shook in February 1963. The eruption began on 18 February. From the next day lava flowed down the northern flank, eventually 7.5 km.',
      },
      {
        de: 'Am 17. März folgte der Höhepunkt. Rund dreieinhalb Stunden lang schoss eine Säule aus Asche und Gas 19 bis 26 km hoch. Glutlawinen rasten bis zu 14 km weit durch die Täler. Am 16. Mai kam es zu einer zweiten großen Explosion mit einer Säule von rund 20 km Höhe.',
        en: 'The climax followed on 17 March. For about three and a half hours a column of ash and gas shot 19 to 26 km high. Glowing avalanches raced up to 14 km down the valleys. On 16 May there was a second large explosion with a column about 20 km high.',
      },
      {
        de: 'Die meisten Schäden richteten Glutlawinen und Schlammströme an. Über 1.000 Menschen starben. Asche und Schwefelgase gelangten bis in die obere Atmosphäre und verteilten sich dort.',
        en: 'Most of the damage was caused by glowing avalanches and mudflows. More than 1,000 people died. Ash and sulphur gases reached the upper atmosphere and spread out there.',
      },
    ],
    note: {
      de: 'Die Zahl der Toten wird unterschiedlich angegeben: Das Smithsonian nennt über 1.100, eine neuere Studie über 1.000.',
      en: 'The death toll is given differently: the Smithsonian gives more than 1,100, a more recent study more than 1,000.',
    },
  },
  people: [
    {
      title: { de: 'Ein heiliger Berg', en: 'A sacred mountain' },
      text: {
        de: 'Für die Hindus auf Bali ist der Agung heilig. An seinen Hängen stehen bedeutende Tempel, etwa Besakih 7 km südwestlich des Gipfels und Pura Pasar Agung. Bei großen Zeremonien in Pura Pasar Agung wird der Aufstieg zeitweise gesperrt.',
        en: 'For Bali’s Hindus, Mount Agung is sacred. Important temples stand on its slopes, such as Besakih, 7 km south-west of the summit, and Pura Pasar Agung. During major ceremonies at Pura Pasar Agung the climb is closed for a time.',
      },
    },
    {
      title: { de: 'Wasser für die Reisfelder', en: 'Water for the rice fields' },
      text: {
        de: 'An der Südflanke sprudeln in 300 bis 500 m Höhe viele kühle Quellen. Ihr Wasser verteilt das balinesische Bewässerungssystem Subak auf die Reisterrassen an den unteren Hängen.',
        en: 'On the southern flank many cool springs emerge at 300 to 500 m altitude. Bali’s subak irrigation system distributes their water to the rice terraces on the lower slopes.',
      },
    },
    {
      title: { de: 'Flucht vor dem Berg', en: 'Fleeing the mountain' },
      text: {
        de: '2017 lebten rund 200.000 Menschen in den Gefahrenzonen. Die Sperrzone reichte zeitweise nur 4 km weit, doch Tausende Menschen außerhalb flohen trotzdem – aus Angst und wegen des lauten Donnerns aus dem Berg.',
        en: 'In 2017 about 200,000 people lived in the hazard zones. At times the exclusion zone extended only 4 km, but thousands of people outside it fled anyway – out of fear and because of the loud thundering from the mountain.',
      },
    },
  ],
  today: {
    asOf: '2026-12-19',
    paragraphs: [
      {
        de: 'Die letzte große Ausbruchsphase dauerte von November 2017 bis Juni 2019. 2022 stiegen noch einmal kleine Aschewolken auf. Seitdem ist der Agung ruhig (Stand Dezember 2026).',
        en: 'The last major eruptive phase lasted from November 2017 to June 2019. In 2022 small ash clouds rose once more. Since then Mount Agung has been quiet (as of December 2026).',
      },
      {
        de: 'Das indonesische Zentrum für Vulkanologie (PVMBG) überwacht den Berg vom Observatorium in Rendang aus, rund 8 km südwestlich des Gipfels. Zu Beginn der Krise 2017 standen am Agung selbst nur zwei Seismometer. Im Oktober und November 2017 kamen sieben weitere hinzu.',
        en: 'Indonesia’s Centre for Volcanology (PVMBG) monitors the mountain from the observatory in Rendang, about 8 km south-west of the summit. At the start of the 2017 crisis there were only two seismometers on Mount Agung itself. Seven more were added in October and November 2017.',
      },
      {
        de: 'Bei einem neuen Ausbruch drohen Glutlawinen, Asche und – vor allem bei Regen – Schlammströme. Asche kann auch den Flugverkehr auf Bali und Lombok stören. Die aktuelle Warnstufe veröffentlicht PVMBG.',
        en: 'In a new eruption there is a danger of glowing avalanches, ash and – especially when it rains – mudflows. Ash can also disrupt air traffic on Bali and Lombok. PVMBG publishes the current alert level.',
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
      title: { de: 'Aufstieg', en: 'Climbing' },
      text: {
        de: 'Der Aufstieg ist nur mit einem Führer aus der Gegend erlaubt. Bei extremem Wetter und bei großen Zeremonien wird er gesperrt.',
        en: 'The climb is only allowed with a local guide. It is closed in extreme weather and during major ceremonies.',
      },
    },
    {
      title: { de: 'Tempel und Reisterrassen', en: 'Temples and rice terraces' },
      text: {
        de: 'Der Tempel Besakih an der Südwestflanke und die Reisterrassen an den unteren Hängen lassen sich auch ohne Gipfelbesteigung besuchen.',
        en: 'The Besakih temple on the south-western flank and the rice terraces on the lower slopes can also be visited without climbing to the summit.',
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
        de: 'Vor dem Aufbruch die Hinweise von PVMBG und der Behörden auf Bali prüfen und Sperrzonen nie betreten.',
        en: 'Before setting off, check the advice of PVMBG and the authorities on Bali, and never enter exclusion zones.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Zwei Vulkane, ein Jahr', en: 'Two volcanoes, one year' },
      text: {
        de: 'Im September 1963, mitten im Ausbruch des Agung, brach auch der Nachbarvulkan Batur rund 18 km nordwestlich aus.',
        en: 'In September 1963, in the middle of Mount Agung’s eruption, the neighbouring Batur volcano about 18 km to the north-west also erupted.',
      },
    },
    {
      title: { de: 'Ein Wirbelsturm lenkt die Asche', en: 'A cyclone steers the ash' },
      text: {
        de: 'Im November 2017 drehte der tropische Wirbelsturm Cempaka die Winde. Die Aschewolke zog nach Südwesten, und der Flughafen von Denpasar musste schließen.',
        en: 'In November 2017 tropical cyclone Cempaka changed the wind direction. The ash cloud drifted south-west, and Denpasar’s airport had to close.',
      },
    },
    {
      title: { de: 'Mehrere Millionen Tonnen Schwefel', en: 'Several million tonnes of sulphur' },
      text: {
        de: 'Beim Ausbruch 1963 gelangten 7 bis 7,5 Millionen Tonnen Schwefeldioxid in die Luft.',
        en: 'The 1963 eruption released 7 to 7.5 million tonnes of sulphur dioxide into the air.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen lange Ketten von Vulkanen. Der Sundabogen mit dem Agung ist ein Beispiel dafür.',
        en: 'When one plate sinks beneath another, this is called subduction. Long chains of volcanoes form above such zones. The Sunda Arc with Mount Agung is one example.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Schichtvulkan?', en: 'What is a stratovolcano?' },
      text: {
        de: 'Ein Schichtvulkan wächst aus vielen Lagen von Lava und Asche, die sich bei Ausbrüchen übereinanderlegen. So entstehen hohe, steile Kegel wie der Agung.',
        en: 'A stratovolcano grows from many layers of lava and ash laid down one on top of another in eruptions. This creates tall, steep cones like Mount Agung.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'today',
      title: { de: 'Wie man Vulkane überwacht', en: 'How volcanoes are monitored' },
      text: {
        de: 'Seismometer zeichnen Erdbeben im Berg auf, GPS-Stationen messen, ob sich der Boden hebt, und Messgeräte erfassen Gase. Ändern sich die Werte, warnen die Fachleute die Behörden.',
        en: 'Seismometers record earthquakes in the mountain, GPS stations measure whether the ground is rising, and instruments measure gases. When the readings change, scientists warn the authorities.',
      },
      topic: { de: 'Vulkanüberwachung', en: 'Volcano monitoring' },
    },
  ],
  sources: [
    {
      title: { de: 'Agung (264020)', en: 'Agung (264020)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=264020',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'The 2017–19 activity at Mount Agung in Bali (Indonesia): Intense unrest, monitoring, crisis response, evacuation, and eruption',
        en: 'The 2017–19 activity at Mount Agung in Bali (Indonesia): Intense unrest, monitoring, crisis response, evacuation, and eruption',
      },
      publisher: {
        de: 'Syahbana, D. K., Kasbani, K., Suantika, G. u. a., Scientific Reports 9, 8848, 2019',
        en: 'Syahbana, D. K., Kasbani, K., Suantika, G. et al., Scientific Reports 9, 8848, 2019',
      },
      url: 'https://doi.org/10.1038/s41598-019-45295-9',
    },
    {
      title: {
        de: 'The 1963–1964 eruption of Agung volcano (Bali, Indonesia)',
        en: 'The 1963–1964 eruption of Agung volcano (Bali, Indonesia)',
      },
      publisher: {
        de: 'Self, S. und Rampino, M. R., Bulletin of Volcanology 74, S. 1521–1536, 2012',
        en: 'Self, S. and Rampino, M. R., Bulletin of Volcanology 74, pp. 1521–1536, 2012',
      },
      url: 'https://doi.org/10.1007/s00445-012-0615-z',
    },
    {
      title: {
        de: 'Report on Agung (Indonesia), January 2024 (Bulletin of the Global Volcanism Network 49:1)',
        en: 'Report on Agung (Indonesia), January 2024 (Bulletin of the Global Volcanism Network 49:1)',
      },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN202401-264020',
    },
    {
      title: {
        de: 'Pendakian Gunung Agung ditutup sementara karena upacara agama',
        en: 'Pendakian Gunung Agung ditutup sementara karena upacara agama',
      },
      publisher: { de: 'Antara, 30. September 2024', en: 'Antara, 30 September 2024' },
      url: 'https://bali.antaranews.com/berita/357623/pendakian-gunung-agung-ditutup-sementara-karena-upacara-agama',
    },
    {
      title: {
        de: 'Pemprov Bali larang mendaki Gunung Agung selama cuaca ekstrem',
        en: 'Pemprov Bali larang mendaki Gunung Agung selama cuaca ekstrem',
      },
      publisher: { de: 'Antara, 11. Januar 2025', en: 'Antara, 11 January 2025' },
      url: 'https://bali.antaranews.com/berita/367010/pemprov-bali-larang-mendaki-gunung-agung-selama-cuaca-ekstrem',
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
    AGUNG_IMAGE_SOURCE,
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
