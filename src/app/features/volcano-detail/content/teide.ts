import { TEIDE_IMAGE, TEIDE_IMAGE_SOURCE } from './teide-image';
import { TEIDE_MAP_GEO } from './teide-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Teide. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026, Prüfung durch
 * mr-blue steht aus.
 *
 * Strittig oder unsicher und deshalb vorsichtig formuliert:
 * - Entstehung der Caldera Las Cañadas: Abrutschen der Nordflanke (Carracedo u. a. 2007) oder Einsturz über einer
 *   geleerten Magmakammer; Martí 2019 verbindet beides → als offene Frage dargestellt.
 * - Hotspot unter den Kanaren: Carracedo u. a. 1998 dafür; Anguita & Hernán 2000 Brüche plus Restwärme; van den
 *   Bogaard 2013 stellt die gleichmäßige Altersfolge infrage → „Die Frage ist offen“.
 * - Ausbruch 1492: von Kolumbus beschrieben; Zuordnung zum Boca Cangrejo nach Carracedo u. a. → „vermutlich“.
 * - Dauer der Ausbrüche 1706 und 1798: Quellen weichen voneinander ab → keine Tageszahlen genannt.
 * - Todesopfer 1706: Zeitzeugen nennen keine, spätere Autoren einige (Romero Ruiz & Beltrán Yanes 2015) → so gesagt.
 * - Höhe: GVP 3.715 m, UNESCO 3.718 m → „über 3.700 m“.
 * - Lage heute: letzter belastbarer Stand September 2026 (PEVOLCA-Sondersitzung nach dem ersten lang anhaltenden
 *   Signal, IGN vom 9.9.2026). Ein neuerer offizieller Stand war am 18.12.2026 nicht auffindbar → „Stand September 2026“.
 * Keine Prognose.
 */
export const TEIDE: VolcanoDetailContent = {
  id: 'teide',
  image: {
    ...TEIDE_IMAGE,
    alt: {
      de: 'Der kahle, spitze Gipfel des Teide und links daneben der breitere Pico Viejo unter blauem Himmel, im Vordergrund schwarze Vulkanasche und Kiefern',
      en: 'The bare, pointed summit of Teide with the broader Pico Viejo beside it under a blue sky, with black volcanic ash and pine trees in the foreground',
    },
  },
  plateSetting: {
    de: 'Mitten auf der Afrikanischen Platte, fast 1.000 km von der nächsten Plattengrenze entfernt',
    en: 'In the middle of the African Plate, almost 1,000 km from the nearest plate boundary',
  },
  essentials: [
    {
      de: 'Der Teide ist mit über 3.700 m der höchste Berg Spaniens. Er steht auf der Insel Teneriffa im Atlantik.',
      en: 'At more than 3,700 m, Teide is the highest mountain in Spain. It stands on the island of Tenerife in the Atlantic.',
    },
    {
      de: 'Er wuchs in einem riesigen Kessel, der Caldera Las Cañadas. Neben ihm steht sein Nachbarvulkan Pico Viejo.',
      en: 'It grew inside a huge basin, the Las Cañadas caldera. Next to it stands its neighbouring volcano, Pico Viejo.',
    },
    {
      de: 'Seit 1492 gab es auf Teneriffa mehrere Ausbrüche, zuletzt 1909. Der Ausbruch von 1706 begrub den Hafen der Stadt Garachico.',
      en: 'Since 1492 Tenerife has had several eruptions, the most recent in 1909. The eruption of 1706 buried the harbour of the town of Garachico.',
    },
    {
      de: 'Seit 2016 messen Fachleute unter Teneriffa mehr kleine Erdbeben und Veränderungen in den Gasen. Sie beobachten den Vulkan deshalb besonders genau.',
      en: 'Since 2016 experts have measured more small earthquakes and changes in the gases beneath Tenerife. They are therefore watching the volcano especially closely.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Die Kanarischen Inseln liegen mitten auf der Afrikanischen Platte. Die nächste Plattengrenze ist fast 1.000 km entfernt. Warum hier trotzdem Vulkane wachsen, ist deshalb schwerer zu erklären als in Island oder Italien.',
        en: 'The Canary Islands lie in the middle of the African Plate. The nearest plate boundary is almost 1,000 km away. That makes it harder to explain why volcanoes grow here than in Iceland or Italy.',
      },
      {
        de: 'Viele Fachleute vermuten einen Hotspot: Aus großer Tiefe steigt heißes Gestein auf, und die Platte wandert langsam darüber hinweg. Dafür spricht, dass die Inseln nach Osten im Großen und Ganzen älter werden. Fuerteventura ist über 20 Millionen Jahre alt, El Hierro rund eine Million Jahre. Andere Forschende halten Brüche in der Platte nahe der afrikanischen Küste für wichtiger. Manche Modelle verbinden beides. Die Frage ist bis heute offen.',
        en: 'Many experts suspect a hotspot: hot rock rises from great depth, and the plate slowly moves over it. One argument for this is that the islands broadly get older towards the east. Fuerteventura is more than 20 million years old, El Hierro about one million years. Other researchers think fractures in the plate near the African coast matter more. Some models combine both. The question is still open today.',
      },
      {
        de: 'Teneriffa ist aus mehreren großen Vulkanen zusammengewachsen. Vor rund 200.000 Jahren rutschte ein großer Teil der Nordflanke ins Meer. In der Lücke wuchsen seitdem der Teide und der Pico Viejo empor.',
        en: 'Tenerife grew together from several large volcanoes. About 200,000 years ago a large part of the northern flank slid into the sea. Since then Teide and Pico Viejo have grown up in the gap.',
      },
    ],
    map: {
      geo: TEIDE_MAP_GEO,
      volcanoes: [
        { id: 'la-palma', name: { de: 'La Palma', en: 'La Palma' }, labelOffset: [10, -6] },
        { id: 'hierro', name: { de: 'El Hierro', en: 'El Hierro' }, labelOffset: [10, 16] },
        {
          id: 'teide',
          name: { de: 'Teide', en: 'Teide' },
          main: true,
          labelOffset: [12, -10],
        },
        {
          id: 'gran-canaria',
          name: { de: 'Gran Canaria', en: 'Gran Canaria' },
          labelOffset: [10, 18],
        },
        {
          id: 'fuerteventura',
          name: { de: 'Fuerteventura', en: 'Fuerteventura' },
          labelOffset: [-12, 18],
          labelAnchor: 'end',
        },
        {
          id: 'lanzarote',
          name: { de: 'Lanzarote', en: 'Lanzarote' },
          labelOffset: [-12, -8],
          labelAnchor: 'end',
        },
      ],
      motion: {
        from: [150, 360],
        to: [360, 360],
        label: {
          x: 255,
          y: 384,
          anchor: 'middle',
          text: {
            de: 'Inseln nach Osten meist älter',
            en: 'Islands mostly older towards the east',
          },
          tone: 'plate',
          small: true,
        },
      },
      labels: [
        { x: 560, y: 400, text: { de: 'Afrika', en: 'Africa' }, tone: 'land', anchor: 'middle' },
        {
          x: 120,
          y: 440,
          text: { de: 'Atlantik', en: 'Atlantic' },
          tone: 'muted',
          anchor: 'middle',
        },
        {
          x: 260,
          y: 80,
          text: { de: 'Afrikanische Platte', en: 'African Plate' },
          tone: 'plate',
          anchor: 'middle',
        },
      ],
      caption: {
        de: 'Die Kanarischen Inseln liegen mitten auf der Afrikanischen Platte. Die nächste Plattengrenze verläuft fast 1.000 km weiter nördlich und liegt außerhalb der Karte. Nach Osten werden die Inseln im Großen und Ganzen älter (Pfeil). Ob ein Hotspot dahintersteckt, ist umstritten.',
        en: 'The Canary Islands lie in the middle of the African Plate. The nearest plate boundary runs almost 1,000 km further north and lies outside the map. Towards the east the islands broadly get older (arrow). Whether a hotspot is behind this is disputed.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch Teneriffa und den Teide von Nord nach Süd',
      en: 'Cross-section through Tenerife and Teide from north to south',
    },
    craterWidth: 0.6,
    seaLevel: 250 / 440,
    sides: {
      west: { de: 'Nord · Tal von Icod', en: 'North · Icod valley' },
      east: { de: 'Süd · Las Cañadas', en: 'South · Las Cañadas' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter dem Teide entstand zähes, gasreiches Magma. In der Mitte der Insel brach es oft explosiv aus. Dünnflüssige Basaltlava trat dagegen meist an den Enden der Spaltenzonen aus, die vom Teide nach Nordwesten und Nordosten laufen.',
          en: 'Thick, gas-rich magma formed beneath Teide. In the centre of the island it often erupted explosively. Runny basalt lava, by contrast, mostly came out at the ends of the rift zones that run north-west and north-east from Teide.',
        },
      },
      conduit: {
        text: {
          de: 'Der Gipfel des Teide brach zuletzt vor rund 1.150 Jahren aus. Damals flossen die Lavas Negras, die schwarzen Lavaströme an seinen Hängen. Alle Ausbrüche seit 1492 lagen an den Flanken oder in den Spaltenzonen.',
          en: 'The summit of Teide last erupted about 1,150 years ago. That was when the Lavas Negras, the black lava flows on its slopes, poured out. All eruptions since 1492 took place on the flanks or in the rift zones.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Im kleinen Gipfelkrater tritt warmes Gas aus dem Boden. Fachleute messen hier regelmäßig, wie viel Kohlendioxid entweicht. Das verrät, was sich in der Tiefe tut.',
          en: 'In the small summit crater warm gas escapes from the ground. Experts regularly measure how much carbon dioxide comes out here. This reveals what is happening at depth.',
        },
      },
      layers: {
        text: {
          de: 'Teide und Pico Viejo sind aus vielen Lagen von Lava und Asche gewachsen. Nach Norden füllten ihre Lavaströme das Tal, das beim Abrutschen der Nordflanke entstanden war.',
          en: 'Teide and Pico Viejo grew from many layers of lava and ash. To the north their lava flows filled the valley that formed when the northern flank slid away.',
        },
      },
      sea: {
        label: { de: 'Atlantik', en: 'Atlantic' },
        text: {
          de: 'Teneriffa steht auf dem Boden des Atlantiks, rund 3.000 m unter dem Meer. Vom Meeresboden bis zum Gipfel misst der Teide rund 7.500 m.',
          en: 'Tenerife stands on the floor of the Atlantic, about 3,000 m below the sea. From the seafloor to the summit Teide measures about 7,500 m.',
        },
      },
    },
    extraParts: [
      {
        after: 'layers',
        part: {
          id: 'las-canadas',
          label: { de: 'Caldera Las Cañadas', en: 'Las Cañadas caldera' },
          text: {
            de: 'Ein riesiger Kessel, rund 16 km lang und 9 km breit. Im Süden ragt seine Wand bis zu einigen Hundert Metern über den Boden. Wie er entstand, ist umstritten: Für die einen rutschte die Nordflanke ins Meer, für die anderen brach die Kuppel über leeren Magmakammern ein. Eine neuere Übersicht hält beides für beteiligt.',
            en: 'A huge basin, about 16 km long and 9 km wide. To the south its wall rises up to several hundred metres above the floor. How it formed is disputed: some think the northern flank slid into the sea, others that the top collapsed into emptied magma chambers. A more recent review thinks both played a part.',
          },
          shape: {
            d: 'M572 145L640 145L652 116L664 114L690 150L720 205L738 250L698 250L660 232L600 180Z',
            material: 'strata',
          },
          marker: [662, 92],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -200000,
      approximate: true,
      text: {
        de: 'Ein großer Teil der Nordflanke Teneriffas rutscht ins Meer. Danach wachsen Teide und Pico Viejo in der Lücke.',
        en: 'A large part of Tenerife’s northern flank slides into the sea. Afterwards Teide and Pico Viejo grow in the gap.',
      },
    },
    {
      from: 800,
      approximate: true,
      text: {
        de: 'Letzter Ausbruch am Gipfel des Teide: Die schwarzen Lavaströme der Lavas Negras fließen die Hänge hinab.',
        en: 'Most recent eruption at Teide’s summit: the black lava flows of the Lavas Negras run down the slopes.',
      },
    },
    {
      from: 1492,
      text: {
        de: 'Christoph Kolumbus sieht auf der Fahrt nach Amerika ein Feuer auf Teneriffa. Vermutlich war es ein Ausbruch an der Nordwestflanke.',
        en: 'On his voyage to America, Christopher Columbus sees a fire on Tenerife. It was probably an eruption on the north-western flank.',
      },
    },
    {
      from: 1704,
      to: 1705,
      text: {
        de: 'Ausbrüche an drei Stellen östlich der Caldera, bei Siete Fuentes, Fasnia und Arafo. Erdbeben beschädigen Häuser.',
        en: 'Eruptions at three places east of the caldera, near Siete Fuentes, Fasnia and Arafo. Earthquakes damage houses.',
      },
    },
    {
      from: 1706,
      text: {
        de: 'Lavaströme fließen in die Stadt Garachico und füllen ihren Hafen.',
        en: 'Lava flows run into the town of Garachico and fill its harbour.',
      },
    },
    {
      from: 1798,
      text: {
        de: 'An der Flanke des Pico Viejo bricht der Krater Chahorra aus, rund drei Monate lang.',
        en: 'The Chahorra crater erupts on the flank of Pico Viejo for about three months.',
      },
    },
    {
      from: 1909,
      text: {
        de: 'Letzter Ausbruch: Am 18. November öffnet sich in der Nordwest-Spaltenzone der Chinyero. Seitdem ist Teneriffa nicht mehr ausgebrochen.',
        en: 'Most recent eruption: on 18 November the Chinyero opens in the north-west rift zone. Tenerife has not erupted since.',
      },
    },
  ],
  famousEruption: {
    title: {
      de: 'Garachico 1706: Ein Hafen verschwindet',
      en: 'Garachico 1706: a harbour disappears',
    },
    paragraphs: [
      {
        de: 'Im 16. Jahrhundert war Garachico an der Nordküste der wichtigste Handelshafen Teneriffas. Von hier gingen Wein und Zucker nach Europa, Afrika und Amerika. Die Stadt lag zwischen dem Meer und einer hohen Steilwand.',
        en: 'In the 16th century Garachico on the north coast was Tenerife’s most important trading port. From here wine and sugar went to Europe, Africa and America. The town lay between the sea and a high cliff.',
      },
      {
        de: 'In der Nacht vom 4. auf den 5. Mai 1706 bebte die Erde so stark, dass die Menschen in die Kirchen flüchteten. Oberhalb der Stadt brach ein Vulkan auf. Am Abend des 5. Mai stürzte die erste Lava über die Steilwand. Die Menschen verließen die Stadt, auch die Kranken wurden fortgebracht.',
        en: 'In the night of 4 to 5 May 1706 the ground shook so hard that people fled into the churches. Above the town a volcano broke open. On the evening of 5 May the first lava poured over the cliff. People left the town, and the sick were carried away too.',
      },
      {
        de: 'Die Lava füllte die Bucht, die als Hafen diente. Die Küste wuchs rund 250 m ins Meer hinaus. Am 12. Mai flossen neue Lavaströme mitten durch die Stadt und zerstörten Häuser und ein Kloster.',
        en: 'The lava filled the bay that served as the harbour. The coast grew about 250 m out into the sea. On 12 May new lava flows ran right through the town and destroyed houses and a convent.',
      },
      {
        de: 'Garachico wurde wieder aufgebaut, aber sein Hafen war verloren. Der Ausbruch hatte die größten wirtschaftlichen Folgen aller Ausbrüche auf Teneriffa seit Beginn der Aufzeichnungen.',
        en: 'Garachico was rebuilt, but its harbour was lost. The eruption had the largest economic consequences of any recorded eruption on Tenerife.',
      },
    ],
    note: {
      de: 'Starben Menschen? Zeitzeugen berichten, niemand sei zu Schaden gekommen. Spätere Autoren nennen einige Todesopfer. Sicher belegt ist das nicht.',
      en: 'Did anyone die? Eyewitnesses reported that no one was harmed. Later authors mention a few deaths. This is not securely documented.',
    },
  },
  people: [
    {
      title: { de: 'Der Berg der Guanchen', en: 'The mountain of the Guanches' },
      text: {
        de: 'Die Ureinwohner Teneriffas, die Guanchen, nannten den Berg Echeyde. Für sie wohnte darin Guayota, ein böser Geist. Im Sommer trieben sie ihre Herden zum Weiden in die Caldera.',
        en: 'Tenerife’s original inhabitants, the Guanches, called the mountain Echeyde. For them it was the home of Guayota, an evil spirit. In summer they drove their herds into the caldera to graze.',
      },
    },
    {
      title: { de: 'Nationalpark und Welterbe', en: 'National park and World Heritage' },
      text: {
        de: 'Seit 1954 ist der Teide mit der Caldera ein Nationalpark. Seit 2007 gehört er zum Welterbe der UNESCO.',
        en: 'Since 1954 Teide and its caldera have been a national park. Since 2007 it has been a UNESCO World Heritage Site.',
      },
    },
    {
      title: { de: 'Leben am Vulkan', en: 'Living by the volcano' },
      text: {
        de: 'Teneriffa ist dicht besiedelt und ein beliebtes Reiseziel. Der Vulkan-Notfallplan der Kanaren (PEVOLCA) regelt, wer bei Gefahr warnt und wie Menschen in Sicherheit gebracht werden.',
        en: 'Tenerife is densely populated and a popular holiday destination. The Canary Islands volcanic emergency plan (PEVOLCA) sets out who warns in case of danger and how people are brought to safety.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Das spanische Nationale Geographische Institut (IGN) überwacht den Teide mit Seismometern, GPS-Stationen und Gasmessungen. Das Vulkanologische Institut der Kanaren (INVOLCAN) misst ebenfalls, vor allem die Gase.',
        en: 'Spain’s National Geographic Institute (IGN) monitors Teide with seismometers, GPS stations and gas measurements. The Volcanological Institute of the Canary Islands (INVOLCAN) also takes measurements, especially of the gases.',
      },
      {
        de: 'Seit 2016 messen die Fachleute unter Teneriffa mehr kleine Erdbeben und Veränderungen in den Gasen. Sie deuten das als steigenden Druck im heißen Wasser- und Gassystem unter dem Vulkan. Im Februar 2026 begann eine Phase mit vielen kleinen Erdbebenschwärmen, ab Juni nahm sie wieder zu.',
        en: 'Since 2016 the experts have measured more small earthquakes and changes in the gases beneath Tenerife. They interpret this as rising pressure in the system of hot water and gas beneath the volcano. In February 2026 a phase with many small earthquake swarms began, and it picked up again from June.',
      },
      {
        de: 'Stand September 2026: Der wissenschaftliche Ausschuss des Notfallplans hielt einen Ausbruch in den kommenden Wochen und Monaten für unwahrscheinlich. Im September zeichneten die Messgeräte erstmals ein lang anhaltendes, schwaches Zittern in rund 12 km Tiefe auf; an der Einschätzung änderte das nichts. Der Boden hatte sich in drei Jahren nur um rund 2 cm verformt. Spürbare kleine Erdbeben sind möglich. Den aktuellen Stand melden IGN und die Regierung der Kanaren.',
        en: 'As of September 2026: the scientific committee of the emergency plan considered an eruption in the coming weeks and months unlikely. In September, instruments recorded for the first time a long, weak tremor about 12 km down; this did not change the assessment. The ground had deformed by only about 2 cm in three years. Small felt earthquakes are possible. The current status is published by the IGN and the Canary Islands government.',
      },
    ],
    monitoring: {
      label: {
        de: 'Nationales Geographisches Institut Spaniens (IGN)',
        en: 'National Geographic Institute of Spain (IGN)',
      },
      url: 'https://www.ign.es/',
    },
  },
  visit: [
    {
      title: { de: 'Nationalpark', en: 'National park' },
      text: {
        de: 'Straßen führen von mehreren Seiten der Insel in die Caldera Las Cañadas. Dort gibt es Besucherzentren und viele Wanderwege durch Lavafelder.',
        en: 'Roads lead into the Las Cañadas caldera from several sides of the island. There are visitor centres and many trails through lava fields.',
      },
    },
    {
      title: { de: 'Seilbahn', en: 'Cable car' },
      text: {
        de: 'Eine Seilbahn fährt bis auf rund 3.555 m. Die Luft ist dort dünn und kalt. Wer Herz- oder Atemprobleme hat, sollte vorher ärztlichen Rat einholen.',
        en: 'A cable car runs up to about 3,555 m. The air there is thin and cold. Anyone with heart or breathing problems should seek medical advice first.',
      },
    },
    {
      title: { de: 'Zum Gipfel', en: 'To the summit' },
      text: {
        de: 'Der letzte Weg zum Gipfel ist nur mit Genehmigung erlaubt. Die Plätze sind begrenzt und oft lange im Voraus vergeben.',
        en: 'The final path to the summit is only allowed with a permit. Places are limited and often booked up long in advance.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Riese aus dem Meer', en: 'A giant from the sea' },
      text: {
        de: 'Vom Meeresboden gemessen ist der Teide rund 7.500 m hoch. Damit gehört er nach Angaben der UNESCO zu den drei höchsten Vulkanbauten der Erde.',
        en: 'Measured from the seafloor, Teide is about 7,500 m high. According to UNESCO, that makes it one of the three highest volcanic structures on Earth.',
      },
    },
    {
      title: { de: 'Der längste Ausbruch', en: 'The longest eruption' },
      text: {
        de: '1798 brach der Krater Chahorra am Pico Viejo rund drei Monate lang aus. So lange dauerte kein anderer Ausbruch auf Teneriffa seit Beginn der Aufzeichnungen. Man nennt ihn auch „Narices del Teide“, die Nasenlöcher des Teide.',
        en: 'In 1798 the Chahorra crater on Pico Viejo erupted for about three months. No other recorded eruption on Tenerife has lasted as long. It is also known as “Narices del Teide”, the nostrils of Teide.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Vulkane mitten auf der Platte', en: 'Volcanoes in the middle of a plate' },
      text: {
        de: 'Die meisten Vulkane liegen an Plattengrenzen. Einige wachsen aber mitten auf einer Platte, etwa auf Hawaii. Dort steigt vermutlich heißes Gestein aus großer Tiefe auf, ein Hotspot.',
        en: 'Most volcanoes lie on plate boundaries. But some grow in the middle of a plate, for example in Hawaii. There hot rock probably rises from great depth, a hotspot.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist eine Caldera?', en: 'What is a caldera?' },
      text: {
        de: 'Eine Caldera ist ein großer Kessel in einem Vulkan. Sie entsteht, wenn der Boden über einer geleerten Magmakammer einbricht oder ein Teil des Berges abrutscht.',
        en: 'A caldera is a large basin in a volcano. It forms when the ground collapses into an emptied magma chamber or part of the mountain slides away.',
      },
      topic: { de: 'Aufbau eines Vulkans', en: 'How a volcano is built' },
    },
  ],
  sources: [
    {
      title: { de: 'Tenerife (383030)', en: 'Tenerife (383030)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=383030',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Teide National Park (Welterbe 1258)',
        en: 'Teide National Park (World Heritage 1258)',
      },
      publisher: { de: 'UNESCO-Welterbezentrum', en: 'UNESCO World Heritage Centre' },
      url: 'https://whc.unesco.org/en/list/1258',
    },
    {
      title: {
        de: 'Eruptive and structural history of Teide Volcano and rift zones of Tenerife, Canary Islands',
        en: 'Eruptive and structural history of Teide Volcano and rift zones of Tenerife, Canary Islands',
      },
      publisher: {
        de: 'Carracedo, J. C., Rodríguez Badiola, E., Guillou, H. u. a., Geological Society of America Bulletin 119, S. 1027–1051, 2007',
        en: 'Carracedo, J. C., Rodríguez Badiola, E., Guillou, H. et al., Geological Society of America Bulletin 119, pp. 1027–1051, 2007',
      },
      url: 'https://doi.org/10.1130/B26087.1',
    },
    {
      title: {
        de: 'Las Cañadas caldera, Tenerife, Canary Islands: A review, or the end of a long volcanological controversy',
        en: 'Las Cañadas caldera, Tenerife, Canary Islands: A review, or the end of a long volcanological controversy',
      },
      publisher: {
        de: 'Martí, J., Earth-Science Reviews 196, 102889, 2019',
        en: 'Martí, J., Earth-Science Reviews 196, 102889, 2019',
      },
      url: 'https://doi.org/10.1016/j.earscirev.2019.102889',
    },
    {
      title: {
        de: 'Pressemitteilung zur Entstehung der Caldera Las Cañadas (1. August 2019)',
        en: 'Press release on the formation of the Las Cañadas caldera (1 August 2019)',
      },
      publisher: {
        de: 'Consejo Superior de Investigaciones Científicas (CSIC)',
        en: 'Spanish National Research Council (CSIC)',
      },
      url: 'https://www.csic.es/sites/default/files/d7/noticias/1agosto2019teide.pdf',
    },
    {
      title: {
        de: 'Hotspot volcanism close to a passive continental margin: the Canary Islands',
        en: 'Hotspot volcanism close to a passive continental margin: the Canary Islands',
      },
      publisher: {
        de: 'Carracedo, J. C., Day, S., Guillou, H. u. a., Geological Magazine 135 (5), S. 591–604, 1998',
        en: 'Carracedo, J. C., Day, S., Guillou, H. et al., Geological Magazine 135 (5), pp. 591–604, 1998',
      },
      url: 'https://doi.org/10.1017/S0016756898001447',
    },
    {
      title: {
        de: 'The Canary Islands origin: a unifying model',
        en: 'The Canary Islands origin: a unifying model',
      },
      publisher: {
        de: 'Anguita, F. und Hernán, F., Journal of Volcanology and Geothermal Research 103, S. 1–26, 2000',
        en: 'Anguita, F. and Hernán, F., Journal of Volcanology and Geothermal Research 103, pp. 1–26, 2000',
      },
      url: 'https://doi.org/10.1016/S0377-0273(00)00195-5',
    },
    {
      title: {
        de: 'The origin of the Canary Island Seamount Province – New ages of old seamounts',
        en: 'The origin of the Canary Island Seamount Province – New ages of old seamounts',
      },
      publisher: {
        de: 'van den Bogaard, P., Scientific Reports 3, 2107, 2013',
        en: 'van den Bogaard, P., Scientific Reports 3, 2107, 2013',
      },
      url: 'https://doi.org/10.1038/srep02107',
    },
    {
      title: {
        de: 'La erupción que Cristóbal Colón vio en la isla de Tenerife',
        en: 'La erupción que Cristóbal Colón vio en la isla de Tenerife (The eruption Columbus saw on Tenerife)',
      },
      publisher: {
        de: 'Carracedo, J. C. u. a., Universidad de Las Palmas de Gran Canaria (accedaCRIS)',
        en: 'Carracedo, J. C. et al., University of Las Palmas de Gran Canaria (accedaCRIS)',
      },
      url: 'https://accedacris.ulpgc.es/handle/10553/1794',
    },
    {
      title: {
        de: 'Reconstruction of the 1706 Montaña Negra eruption. Emergency procedures for Garachico and El Tanque, Tenerife, Canary Islands',
        en: 'Reconstruction of the 1706 Montaña Negra eruption. Emergency procedures for Garachico and El Tanque, Tenerife, Canary Islands',
      },
      publisher: {
        de: 'Solana, M. C. und Aparicio, A., Geological Society, London, Special Publications 161, S. 209–216, 1999',
        en: 'Solana, M. C. and Aparicio, A., Geological Society, London, Special Publications 161, pp. 209–216, 1999',
      },
      url: 'https://doi.org/10.1144/GSL.SP.1999.161.01.14',
    },
    {
      title: {
        de: 'El impacto de las coladas de 1706 en la ciudad de Garachico (Tenerife, Islas Canarias, España)',
        en: 'El impacto de las coladas de 1706 en la ciudad de Garachico (Tenerife, Islas Canarias, España) (The impact of the 1706 lava flows on the town of Garachico)',
      },
      publisher: {
        de: 'Romero Ruiz, C. und Beltrán Yanes, E., Investigaciones Geográficas 63, S. 99–115, 2015',
        en: 'Romero Ruiz, C. and Beltrán Yanes, E., Investigaciones Geográficas 63, pp. 99–115, 2015',
      },
      url: 'https://doi.org/10.14198/INGEO2015.63.07',
    },
    {
      title: {
        de: 'Historical volcanism in the Canary Islands; part 1: A review of precursory and eruptive activity, eruption parameter estimates, and implications for hazard assessment',
        en: 'Historical volcanism in the Canary Islands; part 1: A review of precursory and eruptive activity, eruption parameter estimates, and implications for hazard assessment',
      },
      publisher: {
        de: 'Longpré, M.-A. und Felpeto, A., Journal of Volcanology and Geothermal Research 419, 107363, 2021',
        en: 'Longpré, M.-A. and Felpeto, A., Journal of Volcanology and Geothermal Research 419, 107363, 2021',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2021.107363',
    },
    {
      title: { de: 'Historische Ausbrüche auf Teneriffa', en: 'Historical eruptions on Tenerife' },
      publisher: {
        de: 'Turismo de Tenerife (Cabildo de Tenerife)',
        en: 'Turismo de Tenerife (Cabildo de Tenerife)',
      },
      url: 'https://www.webtenerife.co.uk/tenerife/the-island/geology/erupciones-históricas/',
    },
    {
      title: {
        de: 'The 2016 Tenerife (Canary Islands) Long-Period Seismic Swarm',
        en: 'The 2016 Tenerife (Canary Islands) Long-Period Seismic Swarm',
      },
      publisher: {
        de: 'D’Auria, L., Barrancos, J., Padilla, G. D. u. a., Journal of Geophysical Research: Solid Earth 124, S. 8739–8752, 2019',
        en: 'D’Auria, L., Barrancos, J., Padilla, G. D. et al., Journal of Geophysical Research: Solid Earth 124, pp. 8739–8752, 2019',
      },
      url: 'https://doi.org/10.1029/2019JB017871',
    },
    {
      title: {
        de: 'Los científicos del PEVOLCA coinciden en la anómala actividad del Teide aunque sin indicios de una erupción (23.01.2025)',
        en: 'Los científicos del PEVOLCA coinciden en la anómala actividad del Teide aunque sin indicios de una erupción (23 Jan 2025)',
      },
      publisher: { de: 'Regierung der Kanarischen Inseln', en: 'Government of the Canary Islands' },
      url: 'https://www3.gobiernodecanarias.org/noticias/los-cientificos-del-pevolca-coinciden-en-la-anomala-actividad-del-teide-aunque-sin-indicios-de-una-erupcion/',
    },
    {
      title: {
        de: 'Berichte des außerordentlichen wissenschaftlichen Ausschusses (PEVOLCA)',
        en: 'Reports of the extraordinary scientific committee (PEVOLCA)',
      },
      publisher: { de: 'Regierung der Kanarischen Inseln', en: 'Government of the Canary Islands' },
      url: 'https://www.gobiernodecanarias.org/emergencias/documentos_pevolca/informes_comite_cientifico_extraordinario.html',
    },
    {
      title: {
        de: 'El PEVOLCA avisa: podrían sentirse terremotos en Tenerife, pero descarta una erupción del Teide a corto plazo (06.08.2026)',
        en: 'El PEVOLCA avisa: podrían sentirse terremotos en Tenerife, pero descarta una erupción del Teide a corto plazo (6 Aug 2026)',
      },
      publisher: { de: 'Diario de Avisos', en: 'Diario de Avisos' },
      url: 'https://diariodeavisos.elespanol.com/2026/08/pevolca-terremotos-en-tenerife-sin-riesgo-erupcion/',
    },
    {
      title: {
        de: 'No era un terremoto ni era un enjambre: lo que captaron en Canarias los sismógrafos bajo el Teide (07.09.2026)',
        en: 'No era un terremoto ni era un enjambre: lo que captaron en Canarias los sismógrafos bajo el Teide (7 Sep 2026)',
      },
      publisher: { de: 'Diario de Avisos', en: 'Diario de Avisos' },
      url: 'https://diariodeavisos.elespanol.com/canariasenred/no-era-un-terremoto-ni-era-un-enjambre-que-captaron-en-canarias-los-sismografos-bajo-el-teide/',
    },
    {
      title: {
        de: 'Lo que ocurre ahora bajo el Teide en Canarias ya no son enjambres y el IGN explica por qué (09.09.2026)',
        en: 'Lo que ocurre ahora bajo el Teide en Canarias ya no son enjambres y el IGN explica por qué (9 Sep 2026)',
      },
      publisher: { de: 'Diario de Avisos', en: 'Diario de Avisos' },
      url: 'https://diariodeavisos.elespanol.com/canariasenred/lo-que-ocurre-ahora-bajo-el-teide-en-canarias-ya-no-son-enjambres-y-el-ign-explica-por-que/',
    },
    {
      title: {
        de: 'LIG 32: Las Narices del Teide / Chahorra',
        en: 'LIG 32: Las Narices del Teide / Chahorra',
      },
      publisher: {
        de: 'Geotouristischer Führer Teneriffa, Vulkanologisches Institut der Kanaren (INVOLCAN)',
        en: 'Geotourist guide to Tenerife, Volcanological Institute of the Canary Islands (INVOLCAN)',
      },
      url: 'https://tfgeoturismo.involcan.org/wp-content/uploads/2020/01/Ficha-32.pdf',
    },
    {
      title: { de: 'Teide: Geschichte', en: 'Teide: History' },
      publisher: {
        de: 'Ministerium für den ökologischen Wandel (MITECO), Spanien',
        en: 'Ministry for the Ecological Transition (MITECO), Spain',
      },
      url: 'https://www.miteco.gob.es/es/parques-nacionales-oapn/red-parques-nacionales/parques-nacionales/teide/historia.html',
    },
    {
      title: { de: 'Wanderweg PNT 10 Telesforo Bravo', en: 'Trail PNT 10 Telesforo Bravo' },
      publisher: {
        de: 'Tenerife ON (Cabildo de Tenerife)',
        en: 'Tenerife ON (Cabildo de Tenerife)',
      },
      url: 'https://tenerifeon.es/en/routes/hiking/pnt-10-telesforo-bravo',
    },
    {
      title: {
        de: 'Complete guide on how to get up Mount Teide peak',
        en: 'Complete guide on how to get up Mount Teide peak',
      },
      publisher: {
        de: 'Teleférico del Teide (Volcano Teide)',
        en: 'Teide cable car (Volcano Teide)',
      },
      url: 'https://www.volcanoteide.com/en/complete-guide-on-how-to-get-up-mount-teide-peak',
    },
    TEIDE_IMAGE_SOURCE,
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
  lastChecked: '2026-12-18',
};
