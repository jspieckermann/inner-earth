import { STROMBOLI_IMAGE, STROMBOLI_IMAGE_SOURCE } from './stromboli-image';
import { STROMBOLI_MAP_GEO } from './stromboli-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Stromboli. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 17.12.2026, Prüfung
 * durch mr-blue steht aus.
 *
 * Offen formuliert: Tiefe der Magmaspeicher (nur „mehrere Kilometer“). Aufstiegsregeln ändern sich mit der
 * Aktivität; Stand ist die Verordnung der Gemeinde Lipari vom Mai 2025.
 *
 * Letzter Ausbruch laut Vulkandaten „andauernd“; GVP (VOTW 5.4.1): Ausbruch seit 1934, fortlaufend.
 * Meeresspiegel im Querschnitt: Gipfel rund 924 m, Fuß rund 2.000 m unter dem Meer → etwa ein Drittel der Höhe über Wasser.
 */
export const STROMBOLI: VolcanoDetailContent = {
  id: 'stromboli',
  image: {
    ...STROMBOLI_IMAGE,
    alt: {
      de: 'Luftbild der Insel Stromboli von Nordosten: ein steiler Vulkankegel im blauen Meer, aus dem Gipfel steigt Dampf. Unten links am Ufer die weißen Häuser des Ortes Stromboli, rechts die dunkle, kahle Rinne der Sciara del Fuoco',
      en: 'Aerial view of the island of Stromboli from the north-east: a steep volcanic cone in the blue sea with steam rising from its summit. Bottom left on the shore are the white houses of the village of Stromboli, on the right the dark, bare chute of the Sciara del Fuoco',
    },
  },
  plateSetting: {
    de: 'Über dem Ionischen Meeresboden (Afrikanische Platte), der unter Kalabrien und das Tyrrhenische Meer abtaucht, im Bogen der Liparischen Inseln',
    en: 'Above the Ionian seafloor (African Plate), which sinks beneath Calabria and the Tyrrhenian Sea, in the arc of the Aeolian Islands',
  },
  essentials: [
    {
      de: 'Der Stromboli ist seit mehr als 1.000 Jahren fast ununterbrochen aktiv.',
      en: 'Stromboli has been active almost without a break for more than 1,000 years.',
    },
    {
      de: 'Meist mehrmals pro Stunde schleudert er bei kleinen Explosionen glühende Lavabrocken in die Luft.',
      en: 'Usually several times an hour it throws glowing lumps of lava into the air in small explosions.',
    },
    {
      de: 'Die Insel ist nur die Spitze: Der Vulkan reicht von rund 2.000 m unter dem Meer bis auf 924 m darüber.',
      en: 'The island is only the tip: the volcano reaches from about 2,000 m below the sea to 924 m above it.',
    },
    {
      de: 'An der Nordwestseite leitet eine steile Rinne, die Sciara del Fuoco, Lava und Gestein ins Meer.',
      en: 'On the north-west side a steep chute, the Sciara del Fuoco, carries lava and rock into the sea.',
    },
    {
      de: 'Rutscht dort viel Gestein ab oder stürzen glühende Lawinen ins Meer, können Tsunamis entstehen – zwei große 2002, kleinere etwa 2019 und 2022.',
      en: 'When a lot of rock slides away there or glowing avalanches plunge into the sea, tsunamis can form – two large ones in 2002, smaller ones in 2019 and 2022, for example.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Vor Kalabrien taucht der Boden des Ionischen Meeres, der zur Afrikanischen Platte gehört, nach Nordwesten unter das Tyrrhenische Meer ab. In der Tiefe gibt die abtauchende Platte Wasser ab. Dadurch schmilzt das heiße Gestein des Erdmantels darüber teilweise.',
        en: 'Off Calabria, the floor of the Ionian Sea, which belongs to the African Plate, sinks north-westwards beneath the Tyrrhenian Sea. At depth the sinking plate releases water. This makes the hot mantle rock above it partly melt.',
      },
      {
        de: 'Das Magma steigt auf und hat einen Bogen aus Vulkaninseln gebildet: die Liparischen Inseln. Der Stromboli ist die nordöstlichste von ihnen.',
        en: 'The magma rises and has built an arc of volcanic islands: the Aeolian Islands. Stromboli is the north-easternmost of them.',
      },
      {
        de: 'Vor rund 200.000 Jahren entstand hier der erste Vulkan. Von ihm ist nur die kleine Felsinsel Strombolicchio übrig. Der Teil des Stromboli, der heute aus dem Meer ragt, wuchs in den letzten rund 85.000 Jahren.',
        en: 'The first volcano here formed about 200,000 years ago. Only the small rocky islet of Strombolicchio is left of it. The part of Stromboli that rises above the sea today grew over the last 85,000 years or so.',
      },
    ],
    map: {
      geo: STROMBOLI_MAP_GEO,
      volcanoes: [
        {
          id: 'stromboli',
          name: { de: 'Stromboli', en: 'Stromboli' },
          main: true,
          labelOffset: [18, -6],
        },
        { id: 'panarea', name: { de: 'Panarea', en: 'Panarea' }, labelOffset: [10, 6] },
        {
          id: 'lipari',
          name: { de: 'Lipari', en: 'Lipari' },
          labelOffset: [-10, 2],
          labelAnchor: 'end',
        },
        {
          id: 'vulcano',
          name: { de: 'Vulcano', en: 'Vulcano' },
          labelOffset: [-10, 16],
          labelAnchor: 'end',
        },
        { id: 'etna', name: { de: 'Ätna', en: 'Etna' }, labelOffset: [10, 6] },
      ],
      motion: {
        from: [470, 462],
        to: [462, 422],
        label: {
          x: 482,
          y: 458,
          text: { de: 'Afrika drückt nach Norden', en: 'Africa pushes north' },
          tone: 'plate',
          small: true,
        },
      },
      labels: [
        { x: 180, y: 360, text: { de: 'Sizilien', en: 'Sicily' }, tone: 'land', anchor: 'middle' },
        {
          x: 455,
          y: 120,
          text: { de: 'Kalabrien', en: 'Calabria' },
          tone: 'land',
          anchor: 'middle',
        },
        {
          x: 130,
          y: 90,
          text: { de: 'Tyrrhenisches Meer', en: 'Tyrrhenian Sea' },
          tone: 'muted',
          anchor: 'middle',
        },
        {
          x: 560,
          y: 380,
          text: { de: 'Ionisches Meer', en: 'Ionian Sea' },
          tone: 'muted',
          anchor: 'middle',
        },
        {
          x: 590,
          y: 40,
          text: { de: 'Eurasische Platte', en: 'Eurasian Plate' },
          tone: 'plate',
          anchor: 'end',
        },
        { x: 20, y: 436, text: { de: 'Afrikanische Platte', en: 'African Plate' }, tone: 'plate' },
      ],
      caption: {
        de: 'Vor Kalabrien taucht der Boden des Ionischen Meeres nach Nordwesten ab (Linie mit Zacken). Darüber liegen im Bogen die Liparischen Inseln, ganz im Nordosten der Stromboli. Die gestrichelten Linien sind Plattengrenzen im vereinfachten Modell PB2002, das die Lage hier nur grob wiedergibt.',
        en: 'Off Calabria the floor of the Ionian Sea sinks north-westwards (line with teeth). Above it the Aeolian Islands form an arc, with Stromboli at its north-eastern end. The dashed lines are plate boundaries in the simplified PB2002 model, which only roughly shows the situation here.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Stromboli von Nordwest nach Südost',
      en: 'Cross-section through Stromboli from north-west to south-east',
    },
    seaLevel: 139 / 440,
    sides: {
      west: { de: 'Nordwest · Sciara del Fuoco', en: 'North-west · Sciara del Fuoco' },
      east: { de: 'Südost', en: 'South-east' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Das Magma kommt aus mehreren Kilometern Tiefe. Immer wieder steigt neues Magma nach und hält den Vulkan in Gang. Wie die Speicher genau aussehen, wird noch erforscht.',
          en: 'The magma comes from several kilometres down. New magma keeps rising and keeps the volcano going. Exactly what the stores look like is still being studied.',
        },
      },
      conduit: {
        text: {
          de: 'Mit dem Magma steigen Gase auf. Sie entweichen in kurzen Explosionen, meist mehrmals pro Stunde. Selten gibt es viel stärkere Ausbrüche, die Paroxysmen.',
          en: 'Gases rise together with the magma. They escape in short explosions, usually several times an hour. Rarely there are much stronger eruptions, called paroxysms.',
        },
        // Schlot führt zur Kraterterrasse nordwestlich unter dem Gipfel, am oberen Ende der Sciara del Fuoco.
        shape: {
          d: 'M472 372C470 300 452 180 438 84L444 84C460 180 478 300 488 372Z',
          material: 'conduit',
        },
      },
      crater: {
        label: { de: 'Kraterterrasse', en: 'Crater terrace' },
        text: {
          de: 'Die aktiven Krater liegen auf rund 750 m Höhe, nordwestlich unter dem Gipfel, am oberen Ende der Sciara del Fuoco. Ihre Explosionen schleudern Lavabrocken bis einige Hundert Meter hoch.',
          en: 'The active craters lie at about 750 m, north-west of and below the summit, at the top of the Sciara del Fuoco. Their explosions throw lumps of lava up to a few hundred metres high.',
        },
        shape: { d: 'M426 98L433 88L441 77L449 70L452 80L444 88L437 98L430 108Z', material: 'lava' },
        marker: [412, 54],
      },
      layers: {
        text: {
          de: 'Lava- und Ascheschichten bilden einen steilen Kegel. Der größte Teil davon liegt unter Wasser.',
          en: 'Layers of lava and ash form a steep cone. Most of it lies under water.',
        },
      },
      sea: {
        label: { de: 'Tyrrhenisches Meer', en: 'Tyrrhenian Sea' },
        text: {
          de: 'Der Fuß des Vulkans liegt rund 2.000 m tief am Meeresboden. Über das Wasser ragt nur etwa ein Drittel des Berges.',
          en: 'The foot of the volcano lies on the seafloor about 2,000 m down. Only about a third of the mountain rises above the water.',
        },
      },
    },
    extraParts: [
      {
        after: 'layers',
        part: {
          id: 'sciara',
          label: { de: 'Sciara del Fuoco', en: 'Sciara del Fuoco' },
          text: {
            de: 'Eine steile Rinne an der Nordwestflanke. Ihre heutige Form erhielt sie vor rund 5.000 Jahren; davor war die Flanke schon mehrmals abgerutscht. Sie reicht bis unter das Meer. Lava und Gestein aus den Kratern rollen durch sie hinab.',
            en: 'A steep chute on the north-west flank. It took on its present shape about 5,000 years ago; before that the flank had already slid away several times. It reaches below the sea. Lava and rock from the craters roll down through it.',
          },
          shape: {
            d: 'M436 84L410 118L360 180L300 232L220 270L220 284L300 246L360 194L410 132L432 104Z',
            material: 'lava',
          },
          marker: [372, 176],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -200000,
      approximate: true,
      text: {
        de: 'Der erste Vulkan entsteht. Heute ist von ihm nur die Felsinsel Strombolicchio übrig.',
        en: 'The first volcano forms. Today only the rocky islet of Strombolicchio is left of it.',
      },
    },
    {
      from: -85000,
      approximate: true,
      text: {
        de: 'Der heutige Stromboli beginnt über das Meer hinauszuwachsen.',
        en: 'Present-day Stromboli begins to grow above the sea.',
      },
    },
    {
      from: -3000,
      approximate: true,
      text: {
        de: 'Die Nordwestflanke rutscht erneut ab, wie schon mehrmals zuvor. Die Sciara del Fuoco erhält ihre heutige Form.',
        en: 'The north-west flank slides away again, as it had several times before. The Sciara del Fuoco takes on its present shape.',
      },
    },
    {
      from: 200,
      to: 700,
      approximate: true,
      text: {
        de: 'Nach einer Ruhepause beginnt die Tätigkeit, wie wir sie heute kennen: kleine Explosionen in kurzen Abständen.',
        en: 'After a quiet period the activity we know today begins: small explosions at short intervals.',
      },
    },
    {
      from: 1930,
      text: {
        de: 'Ein besonders heftiger Ausbruch: Sechs Menschen sterben, große Blöcke zerstören 14 Häuser in Ginostra, und ein Tsunami von rund 2 m trifft die Insel.',
        en: 'An especially violent eruption: six people die, large blocks destroy 14 houses in Ginostra, and a tsunami of about 2 m hits the island.',
      },
    },
    {
      from: 2002,
      text: {
        de: 'Teile der Sciara del Fuoco rutschen ins Meer und lösen zwei Tsunamis aus.',
        en: 'Parts of the Sciara del Fuoco slide into the sea and trigger two tsunamis.',
      },
    },
    {
      from: 2019,
      text: {
        de: 'Zwei Paroxysmen im Juli und August. Beim ersten stirbt ein Mensch.',
        en: 'Two paroxysms in July and August. One person dies in the first.',
      },
    },
    {
      from: 2026,
      text: {
        de: 'Im Februar und März fließt mehrmals Lava aus dem Nordteil der Kraterterrasse über. Laut Smithsonian-Datenbank dauert der Ausbruch an.',
        en: 'In February and March lava overflows several times from the northern part of the crater terrace. According to the Smithsonian database the eruption is continuing.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Die Tsunamis vom 30. Dezember 2002', en: 'The tsunamis of 30 December 2002' },
    paragraphs: [
      {
        de: 'Seit Mai 2002 war der Stromboli unruhiger als sonst. Am 28. Dezember riss nahe dem Nordost-Krater eine rund 300 m lange Spalte auf. Lava floss durch die Sciara del Fuoco hinab bis ins Meer.',
        en: 'From May 2002 Stromboli was more restless than usual. On 28 December a fissure about 300 m long tore open near the North-East Crater. Lava flowed down the Sciara del Fuoco into the sea.',
      },
      {
        de: 'Zwei Tage später, am Mittag des 30. Dezember, brach ein Teil der steilen Flanke ab. Um 13:15 Uhr und um 13:23 Uhr rutschten große Gesteinsmassen ins Meer, teils über, teils unter Wasser. Jede Rutschung löste einen Tsunami aus.',
        en: 'Two days later, around midday on 30 December, part of the steep flank broke away. At 13:15 and 13:23 large masses of rock slid into the sea, partly above and partly below the water. Each slide triggered a tsunami.',
      },
      {
        de: 'An der Nordküste liefen die Wellen mehr als 9 m hoch an Land. Im Ortsteil Ficogrande zerstörten sie viele Häuser. Auch auf der Nachbarinsel Panarea gab es Schäden. Alle Bewohner und Gäste mussten die Insel verlassen. Erst nach mehreren Wochen durften die Menschen zurück.',
        en: 'On the north coast the waves ran more than 9 m up the land. In the district of Ficogrande they destroyed many houses. There was also damage on the neighbouring island of Panarea. All residents and visitors had to leave the island. Only after several weeks were people allowed back.',
      },
    ],
    note: {
      de: 'Wie viel Gestein rutschte ab? Insgesamt rund 20 bis 30 Millionen Kubikmeter. Das entspricht einem Würfel mit rund 300 m Kantenlänge.',
      en: 'How much rock slid away? About 20 to 30 million cubic metres in total. That equals a cube with sides about 300 m long.',
    },
  },
  people: [
    {
      title: { de: 'Leuchtturm des Mittelmeers', en: 'Lighthouse of the Mediterranean' },
      text: {
        de: 'Nachts sieht man die glühenden Explosionen weit über das Meer. Seit langem locken sie Besucher an. Deshalb wird der Stromboli auch „Leuchtturm des Mittelmeers“ genannt.',
        en: 'At night the glowing explosions can be seen far across the sea. They have long attracted visitors. That is why Stromboli is also called the “Lighthouse of the Mediterranean”.',
      },
    },
    {
      title: { de: 'Zwei Dörfer und Sirenen', en: 'Two villages and sirens' },
      text: {
        de: 'Auf der Insel gibt es zwei Orte: Stromboli im Nordosten und Ginostra im Südwesten. Ein Warnsystem erkennt Tsunamis, sobald sie entstehen, und warnt Minuten bevor die Welle die Küste erreicht. Dann heulen Sirenen.',
        en: 'There are two villages on the island: Stromboli in the north-east and Ginostra in the south-west. A warning system detects tsunamis as soon as they form and gives warning minutes before the wave reaches the coast. Then sirens sound.',
      },
    },
    {
      title: { de: 'Ein Roman endet am Stromboli', en: 'A novel ends at Stromboli' },
      text: {
        de: 'In Jules Vernes Roman „Reise zum Mittelpunkt der Erde“ steigen die Helden in Island in einen Vulkan hinab. Am Ende schleudert ein Ausbruch sie wieder hinaus – auf dem Stromboli.',
        en: 'In Jules Verne’s novel “Journey to the Centre of the Earth” the heroes climb down into a volcano in Iceland. At the end an eruption throws them out again – on Stromboli.',
      },
    },
  ],
  today: {
    asOf: '2026-12-17',
    paragraphs: [
      {
        de: 'Der Stromboli ist weiter aktiv. Die kleinen Explosionen gehen ständig weiter. Im Februar und März 2026 floss mehrmals Lava aus dem Nordteil der Kraterterrasse über. Laut der Smithsonian-Datenbank dauert der Ausbruch an. Der Zivilschutz gibt für den Vulkan die Warnstufe Gelb an.',
        en: 'Stromboli remains active. The small explosions carry on all the time. In February and March 2026 lava overflowed several times from the northern part of the crater terrace. According to the Smithsonian database the eruption is continuing. The Civil Protection Department gives the volcano the yellow alert level.',
      },
      {
        de: 'Das INGV überwacht den Vulkan rund um die Uhr: mit Seismometern, Kameras, Wärmebildern, GPS und Gasmessungen. Nachträglich zeigte sich: Ein Messgerät in einem Bohrloch hatte die Paroxysmen von 2019 schon 10 bzw. 7,5 Minuten vorher erkannt. Darauf baut ein Frühwarnsystem auf.',
        en: 'INGV monitors the volcano around the clock with seismometers, cameras, thermal images, GPS and gas measurements. Analysis afterwards showed that an instrument in a borehole had already detected the 2019 paroxysms 10 and 7.5 minutes beforehand. An early warning system builds on this.',
      },
      {
        de: 'Wann der nächste Paroxysmus oder Tsunami kommt, lässt sich nicht vorhersagen. Die aktuelle Lage meldet das Zentrum für die Überwachung der Liparischen Inseln.',
        en: 'When the next paroxysm or tsunami will come cannot be predicted. The current situation is reported by the Monitoring Centre for the Aeolian Islands.',
      },
    ],
    monitoring: {
      label: {
        de: 'INGV – Centro per il Monitoraggio delle Isole Eolie (CME)',
        en: 'INGV – Monitoring Centre for the Aeolian Islands (CME)',
      },
      url: 'https://cme.ingv.it/',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Die Insel erreicht man mit dem Schiff. Es gibt zwei Anlegestellen: im Ort Stromboli und in Ginostra.',
        en: 'You reach the island by boat. There are two landing places: in the village of Stromboli and in Ginostra.',
      },
    },
    {
      title: { de: 'Aufstieg', en: 'Climbing' },
      text: {
        de: 'Wie hoch man steigen darf, legt die Gemeinde Lipari je nach Aktivität fest. Laut Verordnung vom Mai 2025 geht es allein bis rund 290 m, mit zugelassenen Führern bis 400 m. Vor dem Besuch die aktuellen Regeln prüfen.',
        en: 'How high you may climb is set by the municipality of Lipari depending on activity. Under the order of May 2025 you may go alone up to about 290 m and with authorised guides up to 400 m. Check the current rules before visiting.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Auf die Sirenen und die Hinweise des Zivilschutzes achten. Die Sciara del Fuoco ist an Land und auf dem Wasser gefährlich: Dort stürzen glühende Brocken und Lava hinab bis ins Meer.',
        en: 'Pay attention to the sirens and the advice of the Civil Protection Department. The Sciara del Fuoco is dangerous on land and on the water: glowing rocks and lava tumble down into the sea there.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Namensgeber', en: 'A volcano lends its name' },
      text: {
        de: 'Nach dem Stromboli heißt eine ganze Ausbruchsart: Bei „strombolianischen“ Ausbrüchen gibt es häufige, eher kleine Explosionen mit glühenden Lavafetzen.',
        en: 'A whole type of eruption is named after Stromboli: “Strombolian” eruptions have frequent, fairly small explosions with glowing lava fragments.',
      },
    },
    {
      title: { de: 'Explosionen am laufenden Band', en: 'Explosions non-stop' },
      text: {
        de: 'Oft mehr als 100 Explosionen am Tag – je nach Phase mal mehr, mal weniger.',
        en: 'Often more than 100 explosions a day – more in some phases, fewer in others.',
      },
    },
    {
      title: { de: 'Ein Rest des ersten Vulkans', en: 'A remnant of the first volcano' },
      text: {
        de: 'Vor der Nordostküste ragt die Felsinsel Strombolicchio aus dem Meer. Sie ist der Rest des ältesten Vulkans hier, rund 200.000 Jahre alt.',
        en: 'Off the north-east coast the rocky islet of Strombolicchio rises from the sea. It is the remnant of the oldest volcano here, about 200,000 years old.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: {
        de: 'Vulkanbögen über Subduktionszonen',
        en: 'Volcanic arcs above subduction zones',
      },
      text: {
        de: 'Wo eine Platte abtaucht, entsteht darüber oft ein Bogen aus Vulkanen. Die Liparischen Inseln sind ein solcher Bogen, nur viel kleiner als etwa die Vulkane rund um den Pazifik.',
        en: 'Where a plate sinks, an arc of volcanoes often forms above it. The Aeolian Islands are such an arc, only much smaller than, for example, the volcanoes around the Pacific.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'famous',
      title: { de: 'Tsunamis ohne Erdbeben', en: 'Tsunamis without earthquakes' },
      text: {
        de: 'Die meisten Tsunamis entstehen durch Erdbeben unter dem Meer. Am Stromboli schoben 2002 abrutschende Gesteinsmassen das Wasser an.',
        en: 'Most tsunamis are caused by earthquakes under the sea. At Stromboli in 2002, sliding masses of rock pushed the water.',
      },
      topic: { de: 'Naturgefahren', en: 'Natural hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Stromboli (211040)', en: 'Stromboli (211040)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=211040',
      role: 'volcano-data',
    },
    {
      title: { de: 'Stromboli', en: 'Stromboli' },
      publisher: {
        de: 'Dipartimento della Protezione Civile (italienischer Zivilschutz)',
        en: 'Dipartimento della Protezione Civile (Italian Civil Protection Department)',
      },
      url: 'https://rischi.protezionecivile.gov.it/en/volcanic/volcanoes-italy/stromboli',
    },
    {
      title: { de: 'Stromboli', en: 'Stromboli' },
      publisher: { de: 'INGV', en: 'INGV' },
      url: 'https://www.ingv.it/en/stromboli',
    },
    {
      title: {
        de: 'Wöchentlicher Bericht Stromboli, 03.03.2026',
        en: 'Weekly Stromboli bulletin, 3 March 2026',
      },
      publisher: { de: 'INGV, Osservatorio Etneo', en: 'INGV, Osservatorio Etneo' },
      url: 'https://www.ct.ingv.it/joomlatools-files/docman-files/multidisciplinari/BollettinoSettimanaleStromboli20260303.pdf',
    },
    {
      title: { de: 'Southern Tyrrhenian Sea', en: 'Southern Tyrrhenian Sea' },
      publisher: {
        de: 'Peccerillo, A., in: Cenozoic Volcanism in the Tyrrhenian Sea Region, Advances in Volcanology, S. 339–362, Springer, 2017',
        en: 'Peccerillo, A., in: Cenozoic Volcanism in the Tyrrhenian Sea Region, Advances in Volcanology, pp. 339–362, Springer, 2017',
      },
      url: 'https://doi.org/10.1007/978-3-319-42491-0_12',
    },
    {
      title: {
        de: 'Geodynamic significance of the Aeolian volcanism (Southern Tyrrhenian Sea, Italy) in light of structural, seismological, and geochemical data',
        en: 'Geodynamic significance of the Aeolian volcanism (Southern Tyrrhenian Sea, Italy) in light of structural, seismological, and geochemical data',
      },
      publisher: {
        de: 'De Astis, G., Ventura, G. und Vilardo, G., Tectonics 22, 2003',
        en: 'De Astis, G., Ventura, G. and Vilardo, G., Tectonics 22, 2003',
      },
      url: 'https://doi.org/10.1029/2003TC001506',
    },
    {
      title: {
        de: 'Onset of the persistent activity at Stromboli Volcano (Italy)',
        en: 'Onset of the persistent activity at Stromboli Volcano (Italy)',
      },
      publisher: {
        de: 'Rosi, M., Bertagnini, A. und Landi, P., Bulletin of Volcanology 62, S. 294–300, 2000',
        en: 'Rosi, M., Bertagnini, A. and Landi, P., Bulletin of Volcanology 62, pp. 294–300, 2000',
      },
      url: 'https://doi.org/10.1007/s004450000098',
    },
    {
      title: {
        de: 'Stromboli volcano, Aeolian Islands (Italy): present eruptive activity and hazards',
        en: 'Stromboli volcano, Aeolian Islands (Italy): present eruptive activity and hazards',
      },
      publisher: {
        de: 'Rosi, M., Pistolesi, M., Bertagnini, A. u. a., Geological Society, London, Memoirs 37, S. 473–490, 2013',
        en: 'Rosi, M., Pistolesi, M., Bertagnini, A. et al., Geological Society, London, Memoirs 37, pp. 473–490, 2013',
      },
      url: 'https://doi.org/10.1144/M37.14',
    },
    {
      title: {
        de: 'Der Ausbruch von 1930 (nach Rittmann 1931)',
        en: 'The 1930 eruption (after Rittmann 1931)',
      },
      publisher: {
        de: 'Behncke, B., Italy’s Volcanoes, Spiegel bei der Michigan Technological University',
        en: 'Behncke, B., Italy’s Volcanoes, mirror at Michigan Technological University',
      },
      url: 'https://geo.mtu.edu/volcanoes/boris/mirror/mirrored_html/STROMBOLI-1930.html',
    },
    {
      title: {
        de: 'The 30 December 2002 landslide-induced tsunamis in Stromboli: sequence of the events reconstructed from the eyewitness accounts',
        en: 'The 30 December 2002 landslide-induced tsunamis in Stromboli: sequence of the events reconstructed from the eyewitness accounts',
      },
      publisher: {
        de: 'Tinti, S., Manucci, A., Pagnoni, G. u. a., Natural Hazards and Earth System Sciences 5, S. 763–775, 2005',
        en: 'Tinti, S., Manucci, A., Pagnoni, G. et al., Natural Hazards and Earth System Sciences 5, pp. 763–775, 2005',
      },
      url: 'https://doi.org/10.5194/nhess-5-763-2005',
    },
    {
      title: {
        de: 'Geophysical precursors of the July–August 2019 paroxysmal eruptive phase and their implications for Stromboli volcano (Italy) monitoring',
        en: 'Geophysical precursors of the July–August 2019 paroxysmal eruptive phase and their implications for Stromboli volcano (Italy) monitoring',
      },
      publisher: {
        de: 'Giudicepietro, F., López, C., Macedonio, G. u. a., Scientific Reports 10, 10296, 2020',
        en: 'Giudicepietro, F., López, C., Macedonio, G. et al., Scientific Reports 10, 10296, 2020',
      },
      url: 'https://doi.org/10.1038/s41598-020-67220-1',
    },
    {
      title: {
        de: 'Volcano generated tsunami recorded in the near source',
        en: 'Volcano generated tsunami recorded in the near source',
      },
      publisher: {
        de: 'Ripepe, M. und Lacanna, G., Nature Communications 15, 1802, 2024',
        en: 'Ripepe, M. and Lacanna, G., Nature Communications 15, 1802, 2024',
      },
      url: 'https://doi.org/10.1038/s41467-024-45937-1',
    },
    {
      title: {
        de: 'Stromboli, 4. Dezember 2022: Tsunami ja oder nein?',
        en: 'Stromboli, Dec. 4, 2022: tsunami yes or no?',
      },
      publisher: {
        de: 'INGV, Centro Allerta Tsunami (CAT)',
        en: 'INGV, Tsunami Alert Centre (CAT)',
      },
      url: 'https://cat.ingv.it/en/media-and-documents/news-en/372-stromboli-dec-4-2022-tsunami-yes-or-no',
    },
    {
      title: {
        de: 'Verordnung des Bürgermeisters Nr. 16 vom 05.05.2025 (Aufstieg)',
        en: 'Mayoral order no. 16 of 5 May 2025 (climbing)',
      },
      publisher: {
        de: 'Gemeinde Lipari, veröffentlicht vom INGV-CME',
        en: 'Municipality of Lipari, published by INGV-CME',
      },
      url: 'https://cme.ingv.it/statodi-attivita-dei-vulcani-eoliani/archivio-documenti-protezione-civile/ordinanze-sindacali-comune-di-lipari/stromboli/2648-2025-05-05-ordinanza-sindaco-lipari-n-16/file',
    },
    {
      title: { de: 'Reise zum Mittelpunkt der Erde', en: 'A Journey to the Centre of the Earth' },
      publisher: {
        de: 'Verne, J., 1864; Project Gutenberg',
        en: 'Verne, J., 1864; Project Gutenberg',
      },
      url: 'https://www.gutenberg.org/ebooks/18857',
    },
    STROMBOLI_IMAGE_SOURCE,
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
  lastChecked: '2026-12-17',
};
