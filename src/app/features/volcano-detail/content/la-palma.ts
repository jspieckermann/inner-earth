import { LA_PALMA_IMAGE, LA_PALMA_IMAGE_SOURCE } from './la-palma-image';
import { LA_PALMA_MAP_GEO } from './la-palma-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite La Palma (Cumbre Vieja). Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026,
 * Prüfung durch mr-blue steht aus.
 *
 * Strittig oder unsicher und deshalb vorsichtig formuliert:
 * - Zerstörte Gebäude 2021: 1.676 betroffene Gebäude (Dominguez Barragan u. a. 2022; Presseberichte schreiben die Zahl
 *   dem Kataster zu, eine Primärquelle des Katasters lag nicht vor), Copernicus 2.988
 *   zerstörte Bauwerke (Satellitenauswertung, Endstand), Gesetzesdekret der Kanaren 1/2022 „etwa 3.000“, ausdrücklich
 *   vorläufig → „je nach Zählung rund 1.700 bis 3.000“, mit Hinweis auf die unterschiedlichen Zählweisen.
 * - Lavafläche: IGN 1.219 ha, Copernicus 1.241 ha → „rund 1.200 Hektar“.
 * - Ende: IGN/PEVOLCA 13.12.2021, 22:21 Uhr; für beendet erklärt am 25.12.2021 (PEVOLCA, laut IGN). Copernicus nennt
 *   den 23.12. → nur „an Weihnachten“ ohne Tagesangabe.
 * - Dauer: 85 Tage und 8 Stunden (IGN). „Länger als jeder bekannte frühere Ausbruch“: IGME nennt für 1585 84 Tage, für
 *   den Ausbruch zwischen 1470 und 1492 keine Dauer → „bekannte“.
 * - Hotspot unter den Kanaren: Carracedo u. a. 1998 dafür; Anguita & Hernán 2000 Brüche plus Restwärme; van den
 *   Bogaard 2013 stellt die gleichmäßige Altersfolge infrage → „Die Frage ist offen“ (wie Teide).
 * - Todesopfer 1971 und 2021: Quellen widersprechen sich oder fehlen → nicht genannt.
 * - Name Tajogaite: 2021 vorgeschlagen, 2022 Bürgerbeteiligung, am 9.2.2024 vom Inselrat einstimmig beschlossen (RTVC).
 * - Lage heute: Vulkanampel der Regierung der Kanaren am 18.12.2026 auf Gelb (Seite ohne eigenes Datum; Begründung dort:
 *   Kohlendioxid, instabiles Gelände, hohe Temperaturen). Rückkehr nach Puerto Naos und La Bombilla: Stand Cabildo
 *   15.9.2026 (RTVC). Keine Prognose.
 */
export const LA_PALMA: VolcanoDetailContent = {
  id: 'la-palma',
  image: {
    ...LA_PALMA_IMAGE,
    alt: {
      de: 'Der Kegel Tajogaite im Januar 2023: ein kahler Berg aus rötlicher, grauer und gelblicher Schlacke mit aufgerissenem Krater, dahinter Kiefernwald, aus dem Kegel steigt etwas Dampf in die Wolken',
      en: 'The Tajogaite cone in January 2023: a bare hill of reddish, grey and yellowish cinder with a torn-open crater, pine forest behind it, and some steam rising from the cone into the clouds',
    },
  },
  plateSetting: {
    de: 'Mitten auf der Afrikanischen Platte, fast 1.000 km von der nächsten Plattengrenze entfernt',
    en: 'In the middle of the African Plate, almost 1,000 km from the nearest plate boundary',
  },
  essentials: [
    {
      de: 'Die Cumbre Vieja ist ein langer Vulkanrücken im Süden der Kanareninsel La Palma. Alle acht überlieferten Ausbrüche auf La Palma seit dem späten 15. Jahrhundert fanden hier statt.',
      en: 'Cumbre Vieja is a long volcanic ridge in the south of La Palma in the Canary Islands. All eight recorded eruptions on La Palma since the late 15th century took place here.',
    },
    {
      de: 'Vom 19. September bis 13. Dezember 2021 brach am Westhang der Kegel Tajogaite aus, 85 Tage lang.',
      en: 'From 19 September to 13 December 2021 the Tajogaite cone erupted on the western slope, for 85 days.',
    },
    {
      de: 'Die Lava bedeckte rund 1.200 Hektar Land. Je nach Zählung wurden rund 1.700 bis 3.000 Gebäude zerstört oder beschädigt. Mehr als 7.000 Menschen mussten ihre Häuser verlassen.',
      en: 'The lava covered about 1,200 hectares of land. Depending on how they were counted, about 1,700 to 3,000 buildings were destroyed or damaged. More than 7,000 people had to leave their homes.',
    },
    {
      de: 'Wo die Lava ins Meer floss, wuchs die Insel: Zwei Lavadeltas bildeten zusammen 48 Hektar neues Land.',
      en: 'Where the lava flowed into the sea, the island grew: two lava deltas formed 48 hectares of new land.',
    },
    {
      de: 'Warum es auf den Kanaren überhaupt Vulkane gibt, ist bis heute umstritten.',
      en: 'Why there are volcanoes in the Canary Islands at all is still disputed today.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Die Kanarischen Inseln liegen mitten auf der Afrikanischen Platte. Die nächste Plattengrenze ist fast 1.000 km entfernt. Warum hier trotzdem Vulkane wachsen, ist deshalb schwerer zu erklären als in Island oder Italien.',
        en: 'The Canary Islands lie in the middle of the African Plate. The nearest plate boundary is almost 1,000 km away. That makes it harder to explain why volcanoes grow here than in Iceland or Italy.',
      },
      {
        de: 'Viele Fachleute vermuten einen Hotspot: Aus großer Tiefe steigt heißes Gestein auf, und die Platte wandert langsam darüber hinweg. Dafür spricht, dass die Inseln nach Osten im Großen und Ganzen älter werden. Fuerteventura ist über 20 Millionen Jahre alt, La Palma und El Hierro im Westen sind die jüngsten. Andere Forschende halten Brüche in der Platte nahe der afrikanischen Küste für wichtiger. Manche Modelle verbinden beides. Die Frage ist bis heute offen.',
        en: 'Many experts suspect a hotspot: hot rock rises from great depth, and the plate slowly moves over it. One argument for this is that the islands broadly get older towards the east. Fuerteventura is more than 20 million years old, while La Palma and El Hierro in the west are the youngest. Other researchers think fractures in the plate near the African coast matter more. Some models combine both. The question is still open today.',
      },
      {
        de: 'La Palma tauchte vor rund 1,8 Millionen Jahren aus dem Meer auf. Zuerst wuchsen im Norden große Vulkane, wo heute die Caldera de Taburiente liegt. Vor rund 120.000 Jahren wanderten die Ausbrüche in den Süden. Seitdem wächst dort die Cumbre Vieja, ein Rücken, der von Norden nach Süden verläuft. Auf ihm reihen sich viele kleine Vulkankegel.',
        en: 'La Palma rose out of the sea about 1.8 million years ago. At first large volcanoes grew in the north, where the Caldera de Taburiente lies today. About 120,000 years ago the eruptions moved south. Since then Cumbre Vieja has been growing there, a ridge that runs from north to south. Many small volcanic cones line up along it.',
      },
    ],
    map: {
      geo: LA_PALMA_MAP_GEO,
      volcanoes: [
        {
          id: 'la-palma',
          name: { de: 'La Palma', en: 'La Palma' },
          main: true,
          labelOffset: [12, -10],
        },
        { id: 'hierro', name: { de: 'El Hierro', en: 'El Hierro' }, labelOffset: [10, 16] },
        {
          id: 'tenerife',
          name: { de: 'Teneriffa', en: 'Tenerife' },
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
        de: 'Die Kanarischen Inseln liegen mitten auf der Afrikanischen Platte. Die nächste Plattengrenze verläuft fast 1.000 km weiter nördlich und liegt außerhalb der Karte. Nach Osten werden die Inseln im Großen und Ganzen älter (Pfeil); La Palma und El Hierro ganz im Westen sind die jüngsten. Ob ein Hotspot dahintersteckt, ist umstritten. Auf Teneriffa steht der Teide.',
        en: 'The Canary Islands lie in the middle of the African Plate. The nearest plate boundary runs almost 1,000 km further north and lies outside the map. Towards the east the islands broadly get older (arrow); La Palma and El Hierro in the far west are the youngest. Whether a hotspot is behind this is disputed. Teide stands on Tenerife.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch die Cumbre Vieja von West nach Ost',
      en: 'Cross-section through Cumbre Vieja from west to east',
    },
    height: 0.6,
    craterWidth: 0.8,
    seaLevel: 262 / 440,
    sides: {
      west: { de: 'West · Valle de Aridane', en: 'West · Aridane Valley' },
      east: { de: 'Ost · zur Ostküste', en: 'East · towards the east coast' },
    },
    overrides: {
      magma: {
        label: { de: 'Magma in der Tiefe', en: 'Magma at depth' },
        text: {
          de: 'Unter der Cumbre Vieja steigt Magma aus großer Tiefe auf. Das stärkste Erdbeben während des Ausbruchs 2021, am 19. November mit Stärke 5,1, lag 36 km tief.',
          en: 'Beneath Cumbre Vieja magma rises from great depth. The strongest earthquake during the 2021 eruption, on 19 November with magnitude 5.1, was 36 km deep.',
        },
      },
      conduit: {
        text: {
          de: '2021 öffnete sich am Westhang eine Spalte mit mehreren Schloten. Über ihnen wuchs der Kegel Tajogaite.',
          en: 'In 2021 a fissure with several vents opened on the western slope. The Tajogaite cone grew above them.',
        },
      },
      crater: {
        label: { de: 'Krater auf dem Kamm', en: 'Craters on the ridge' },
        text: {
          de: 'Auf dem Kamm reihen sich Krater von Norden nach Süden. 1949 brachen hier der Duraznero und der Hoyo Negro aus. Am Hoyo Negro traf Magma auf Wasser, und es kam zu heftigen Explosionen.',
          en: 'Craters line up along the ridge from north to south. In 1949 Duraznero and Hoyo Negro erupted here. At Hoyo Negro magma met water, causing violent explosions.',
        },
      },
      layers: {
        label: { de: 'Lava und Schlacke', en: 'Lava and cinder' },
        text: {
          de: 'Seit rund 120.000 Jahren wächst die Cumbre Vieja aus Lava und Schlacke. Viele kleine Kegel reihen sich auf dem langen Rücken. Ihre Lava floss an beiden Hängen hinab, oft bis ins Meer.',
          en: 'Cumbre Vieja has been growing from lava and cinder for about 120,000 years. Many small cones line up along the long ridge. Their lava flowed down both slopes, often into the sea.',
        },
      },
      sea: {
        label: { de: 'Atlantik', en: 'Atlantic' },
        text: {
          de: 'La Palma steht auf dem Boden des Atlantiks, rund 4.000 m unter dem Meer. Vom Meeresboden bis zum höchsten Gipfel misst die Insel rund 6.500 m.',
          en: 'La Palma stands on the floor of the Atlantic, about 4,000 m below the sea. From the seafloor to its highest summit the island measures about 6,500 m.',
        },
      },
    },
    extraParts: [
      {
        after: 'layers',
        part: {
          id: 'tajogaite',
          label: { de: 'Kegel Tajogaite (2021)', en: 'Tajogaite cone (2021)' },
          text: {
            de: 'Der Kegel wuchs 2021 in 85 Tagen am Westhang auf. Er ragt rund 200 m über seine Umgebung, sein Gipfel liegt 1.121 m hoch. Seinen Namen trägt er nach der Stelle, an der er entstand. Offiziell beschlossen hat ihn der Inselrat am 9. Februar 2024.',
            en: 'The cone grew on the western slope in 85 days in 2021. It rises about 200 m above its surroundings, and its summit is 1,121 m high. It is named after the place where it formed. The island council officially adopted the name on 9 February 2024.',
          },
          shape: {
            d: 'M376 216L388 196L393 191L397 195L402 189L408 190L420 183Z',
            material: 'strata',
          },
          marker: [397, 170],
        },
      },
      {
        after: 'tajogaite',
        part: {
          id: 'lava-delta',
          label: { de: 'Lavastrom und Lavadelta', en: 'Lava flow and lava delta' },
          text: {
            de: 'Die Lava floss bis zu 6,5 km weit nach Westen. Am 28. September 2021 erreichte sie das Meer. Dort wuchs sie zu zwei Lavadeltas, zusammen 48 Hektar neues Land.',
            en: 'The lava flowed up to 6.5 km to the west. On 28 September 2021 it reached the sea. There it built two lava deltas, together 48 hectares of new land.',
          },
          shape: {
            d: 'M376 213L360 225L300 256L290 259L268 259L262 270L300 259L360 228L376 216Z',
            material: 'lava',
          },
          marker: [306, 238],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -120000,
      approximate: true,
      text: {
        de: 'Die Ausbrüche auf La Palma wandern in den Süden der Insel. Die Cumbre Vieja beginnt zu wachsen.',
        en: 'Eruptions on La Palma move to the south of the island. Cumbre Vieja begins to grow.',
      },
    },
    {
      from: 1470,
      to: 1492,
      approximate: true,
      text: {
        de: 'Irgendwann in diesen Jahren bricht der Vulkan Tacande (Montaña Quemada) aus. Es ist der älteste überlieferte Ausbruch auf La Palma.',
        en: 'At some point in these years the Tacande volcano (Montaña Quemada) erupts. It is the oldest recorded eruption on La Palma.',
      },
    },
    {
      from: 1585,
      text: {
        de: 'Ausbruch des Tahuya (Jedey), 84 Tage lang.',
        en: 'Eruption of Tahuya (Jedey), lasting 84 days.',
      },
    },
    {
      from: 1646,
      text: {
        de: 'Ausbruch des Volcán de Martín im Südosten, 81 Tage lang.',
        en: 'Eruption of the Volcán de Martín in the south-east, lasting 81 days.',
      },
    },
    {
      from: 1677,
      text: {
        de: 'Ausbruch des San Antonio bei Fuencaliente im Süden, 66 Tage lang.',
        en: 'Eruption of San Antonio near Fuencaliente in the south, lasting 66 days.',
      },
    },
    {
      from: 1712,
      text: {
        de: 'Ausbruch von El Charco (Montaña Lajón) am Westhang, 56 Tage lang.',
        en: 'Eruption of El Charco (Montaña Lajón) on the western slope, lasting 56 days.',
      },
    },
    {
      from: 1949,
      text: {
        de: 'Ausbruch des San Juan, 37 Tage lang. Er beginnt am 24. Juni am Krater Duraznero auf dem Kamm. Später öffnen sich der Hoyo Negro und am Westhang Schlote am Llano del Banco; von dort fließt Lava bis ins Meer.',
        en: 'Eruption of San Juan, lasting 37 days. It begins on 24 June at the Duraznero crater on the ridge. Later Hoyo Negro opens, and so do vents at Llano del Banco on the western slope; from there lava flows into the sea.',
      },
    },
    {
      from: 1971,
      text: {
        de: 'Ausbruch des Teneguía an der Südspitze, vom 26. Oktober bis 18. November. Seine Lava bedeckt 276 Hektar.',
        en: 'Eruption of Teneguía at the southern tip, from 26 October to 18 November. Its lava covers 276 hectares.',
      },
    },
    {
      from: 2021,
      text: {
        de: 'Letzter Ausbruch: Vom 19. September bis 13. Dezember bricht am Westhang der Tajogaite aus, 85 Tage lang, länger als jeder bekannte frühere Ausbruch der Insel.',
        en: 'Most recent eruption: from 19 September to 13 December Tajogaite erupts on the western slope for 85 days, longer than any known earlier eruption on the island.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch von 2021', en: 'The eruption of 2021' },
    paragraphs: [
      {
        de: 'Im September 2021 bebte unter der Cumbre Vieja immer häufiger die Erde. Messgeräte zählten rund 1.400 Erdbeben, und der Boden hob sich um bis zu 15 cm. Am 19. September um 15:11 Uhr riss am Westhang die Erde auf. Lava schoss aus mehreren Schloten in die Höhe.',
        en: 'In September 2021 earthquakes beneath Cumbre Vieja became more and more frequent. Instruments counted about 1,400 earthquakes, and the ground rose by up to 15 cm. At 3:11 pm on 19 September the ground split open on the western slope. Lava shot up out of several vents.',
      },
      {
        de: 'Ströme aus Lava wälzten sich hangabwärts durch Dörfer wie El Paraíso und Todoque, über Straßen und Felder. Mehr als 7.000 Menschen mussten ihre Häuser verlassen. Am 28. September erreichte die Lava das Meer. Dort wuchs sie zu Lavadeltas, neuem Land.',
        en: 'Streams of lava rolled downhill through villages such as El Paraíso and Todoque, across roads and fields. More than 7,000 people had to leave their homes. On 28 September the lava reached the sea. There it built lava deltas, new land.',
      },
      {
        de: 'Asche fiel auf La Palma und bis nach Teneriffa, La Gomera, El Hierro und Gran Canaria. Der Flughafen von La Palma war insgesamt neuneinhalb Tage geschlossen. Mehr als 8.600 Erdbeben begleiteten den Ausbruch.',
        en: 'Ash fell on La Palma and as far as Tenerife, La Gomera, El Hierro and Gran Canaria. La Palma’s airport was closed for nine and a half days in total. More than 8,600 earthquakes accompanied the eruption.',
      },
      {
        de: 'Am 13. Dezember um 22:21 Uhr endete der Ausbruch nach 85 Tagen und 8 Stunden. An Weihnachten erklärten die Behörden ihn für beendet. Die Lava hatte rund 1.200 Hektar bedeckt und mehr als 90 km Straßen zerstört. Zurück blieb ein neuer Kegel, der Tajogaite.',
        en: 'At 10:21 pm on 13 December the eruption ended after 85 days and 8 hours. At Christmas the authorities declared it over. The lava had covered about 1,200 hectares and destroyed more than 90 km of roads. A new cone remained, Tajogaite.',
      },
    ],
    note: {
      de: 'Wie viele Gebäude zerstört wurden, hängt davon ab, wie man zählt. Eine Studie nannte rund 1.700 betroffene Gebäude. Die Auswertung von Satellitenbildern kam auf 2.988 zerstörte Bauwerke. Die Regierung der Kanaren nannte etwa 3.000.',
      en: 'How many buildings were destroyed depends on how they are counted. One study gave about 1,700 affected buildings. The analysis of satellite images arrived at 2,988 destroyed structures. The Canary Islands government gave a figure of about 3,000.',
    },
  },
  people: [
    {
      title: { de: 'Ein Tal unter Lava', en: 'A valley under lava' },
      text: {
        de: 'Die Lava traf das Valle de Aridane auf der Westseite der Insel. Sie zerstörte dort Häuser, Straßen und landwirtschaftliche Flächen. Der Wiederaufbau dauert bis heute an; manche Orte bekommen dabei neue Straßen und einen neuen Grundriss.',
        en: 'The lava hit the Aridane Valley on the western side of the island. There it destroyed houses, roads and farmland. Rebuilding is still going on today; some places are getting new roads and a new layout.',
      },
    },
    {
      title: { de: 'Gas im Boden', en: 'Gas in the ground' },
      text: {
        de: 'Nach dem Ausbruch strömte in den Küstenorten Puerto Naos und La Bombilla Kohlendioxid aus dem Boden. Rund 1.600 Messgeräte überwachen das unsichtbare Gas. Die Menschen durften nur Schritt für Schritt zurück. Im September 2026 waren 1.182 Wohnungen in Puerto Naos und 65 in La Bombilla wieder freigegeben.',
        en: 'After the eruption carbon dioxide seeped out of the ground in the coastal villages of Puerto Naos and La Bombilla. About 1,600 sensors monitor the invisible gas. People were only allowed back step by step. By September 2026, 1,182 homes in Puerto Naos and 65 in La Bombilla had been cleared again.',
      },
    },
    {
      title: { de: 'Ein Name für den Vulkan', en: 'A name for the volcano' },
      text: {
        de: 'Der neue Vulkan hatte zunächst keinen Namen. 2022 stimmten die Menschen auf La Palma über zehn Vorschläge ab. Am meisten Zustimmung bekam „Volcán de Tajogaite“, nach der Stelle, an der der Ausbruch begann. Im Februar 2024 beschloss der Inselrat den Namen offiziell.',
        en: 'At first the new volcano had no name. In 2022 the people of La Palma voted on ten proposals. “Volcán de Tajogaite”, after the place where the eruption began, received the most support. In February 2024 the island council officially adopted the name.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Das spanische Nationale Geographische Institut (IGN) überwacht La Palma mit Seismometern, GPS-Stationen und Satellitenmessungen. Das Vulkanologische Institut der Kanaren (INVOLCAN) misst ebenfalls, vor allem die Gase.',
        en: 'Spain’s National Geographic Institute (IGN) monitors La Palma with seismometers, GPS stations and satellite measurements. The Volcanological Institute of the Canary Islands (INVOLCAN) also takes measurements, especially of the gases.',
      },
      {
        de: 'Seit Dezember 2021 ist die Cumbre Vieja nicht mehr ausgebrochen. Die Erdbeben sind schwach und selten.',
        en: 'Cumbre Vieja has not erupted since December 2021. Earthquakes are weak and rare.',
      },
      {
        de: 'Stand 18. Dezember 2026: Die Vulkanampel der Regierung der Kanaren steht für La Palma auf Gelb. Grund sind nicht neue Anzeichen für einen Ausbruch, sondern Folgen des letzten: Kohlendioxid aus dem Boden, instabiles Gelände an den Lavaströmen und hohe Temperaturen im Gestein. Spürbare Erdbeben sind möglich. Aktuelle Hinweise geben die Regierung der Kanaren und der Inselrat von La Palma.',
        en: 'As of 18 December 2026: the Canary Islands government’s volcanic traffic light for La Palma is at yellow. The reason is not new signs of an eruption, but consequences of the last one: carbon dioxide from the ground, unstable terrain along the lava flows and high temperatures in the rock. Felt earthquakes are possible. Current advice is issued by the Canary Islands government and the La Palma island council.',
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
      title: { de: 'Der Tajogaite', en: 'Tajogaite' },
      text: {
        de: 'Den Kegel, die Aschefelder darum und die Lavaströme darf man nicht betreten. Dort drohen Gase, Steinschlag und Hitze. Absperrungen unbedingt beachten.',
        en: 'The cone, the surrounding ash fields and the lava flows must not be entered. Gases, rockfalls and heat are a danger there. Always respect the barriers.',
      },
    },
    {
      title: { de: 'Ruta de los Volcanes', en: 'Route of the Volcanoes' },
      text: {
        de: 'Der Wanderweg GR 131 führt vom Rastplatz El Pilar über den Kamm der Cumbre Vieja bis nach Fuencaliente, rund 17,5 km. Er kommt an den Kratern von 1949 vorbei, am Hoyo Negro und am Duraznero. Man braucht fünfeinhalb bis sieben Stunden.',
        en: 'The GR 131 trail runs from the El Pilar rest area along the ridge of Cumbre Vieja to Fuencaliente, about 17.5 km. It passes the craters of 1949, Hoyo Negro and Duraznero. It takes five and a half to seven hours.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Auf dem Kamm gibt es kein verlässliches Trinkwasser. Sonne, Wind, Kälte und Nebel wechseln schnell. Genug Wasser und warme Kleidung mitnehmen und früh starten.',
        en: 'There is no reliable drinking water on the ridge. Sun, wind, cold and fog change quickly. Take enough water and warm clothing, and start early.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Asche bis 8.500 m', en: 'Ash up to 8,500 m' },
      text: {
        de: 'Am letzten Tag, dem 13. Dezember 2021, stieg die Säule aus Asche und Gas am höchsten: bis 8.500 m. Wenige Stunden später war der Ausbruch vorbei.',
        en: 'On the last day, 13 December 2021, the column of ash and gas rose highest: up to 8,500 m. A few hours later the eruption was over.',
      },
    },
    {
      title: { de: 'Ein Riese aus dem Meer', en: 'A giant from the sea' },
      text: {
        de: 'Vom Meeresboden gemessen ist La Palma rund 6.500 m hoch. Mehr als die Hälfte davon liegt unter Wasser.',
        en: 'Measured from the seafloor, La Palma is about 6,500 m high. More than half of it lies under water.',
      },
    },
    {
      title: { de: 'Mehr als 200 Millionen m³', en: 'More than 200 million m³' },
      text: {
        de: 'Der Tajogaite förderte 2021 mehr als 200 Millionen m³ Lava und Asche. Ein ständiges leichtes Zittern des Bodens, der vulkanische Tremor, hielt 2.042 Stunden an.',
        en: 'In 2021 Tajogaite produced more than 200 million m³ of lava and ash. A constant slight shaking of the ground, the volcanic tremor, lasted 2,042 hours.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Vulkane mitten auf der Platte', en: 'Volcanoes in the middle of a plate' },
      text: {
        de: 'Die meisten Vulkane liegen an Plattengrenzen. Einige wachsen aber mitten auf einer Platte, etwa auf Hawaii. Dort steigt vermutlich heißes Gestein aus großer Tiefe auf, ein Hotspot. Ob das auch für die Kanaren gilt, ist offen.',
        en: 'Most volcanoes lie on plate boundaries. But some grow in the middle of a plate, for example in Hawaii. There hot rock probably rises from great depth, a hotspot. Whether this also applies to the Canary Islands is an open question.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Ein Vulkan als Rücken', en: 'A volcano shaped like a ridge' },
      text: {
        de: 'Nicht jeder Vulkan ist ein runder Kegel. Bricht Magma immer wieder entlang derselben Spalten aus, wächst ein langer Rücken mit vielen kleinen Kegeln.',
        en: 'Not every volcano is a round cone. When magma erupts again and again along the same fissures, a long ridge with many small cones grows.',
      },
      topic: { de: 'Aufbau eines Vulkans', en: 'How a volcano is built' },
    },
    {
      section: 'famous',
      title: { de: 'Lava und Gas', en: 'Lava and gas' },
      text: {
        de: 'Lava fließt meist so langsam, dass Menschen fliehen können. Häuser, Felder und Straßen kann sie aber nicht verschonen. Gefährlicher für Menschen sind oft unsichtbare Gase.',
        en: 'Lava usually flows slowly enough for people to escape. But it cannot spare houses, fields and roads. Invisible gases are often more dangerous to people.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'La Palma (383010)', en: 'La Palma (383010)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=383010',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'La erupción en cifras: Isla de La Palma 2021 (Infografik zum ersten Jahrestag)',
        en: 'La erupción en cifras: Isla de La Palma 2021 (infographic for the first anniversary)',
      },
      publisher: {
        de: 'Nationales Geographisches Institut Spaniens (IGN), nach der Mitteilung des PEVOLCA vom 25.12.2021',
        en: 'National Geographic Institute of Spain (IGN), based on the PEVOLCA statement of 25 Dec 2021',
      },
      url: 'https://www.ign.es/resources/erupcion-la-palma-2021/Infografia-primer-aniversario.pdf',
    },
    {
      title: {
        de: 'Historia volcánica de La Palma (Ausstellung „Sobre el volcán“, Tafel 4)',
        en: 'Historia volcánica de La Palma (exhibition “Sobre el volcán”, panel 4)',
      },
      publisher: {
        de: 'Geologisches und Bergbauinstitut Spaniens (IGME-CSIC)',
        en: 'Geological and Mining Institute of Spain (IGME-CSIC)',
      },
      url: 'https://info.igme.es/eventos/la-palma/exposicion/Panel-04.pdf',
    },
    {
      title: {
        de: 'Information Bulletin 151: Mobilisation and response of Copernicus EMS for the volcanic eruption in La Palma (25.01.2022)',
        en: 'Information Bulletin 151: Mobilisation and response of Copernicus EMS for the volcanic eruption in La Palma (25 Jan 2022)',
      },
      publisher: {
        de: 'Copernicus Emergency Management Service, Europäische Kommission',
        en: 'Copernicus Emergency Management Service, European Commission',
      },
      url: 'https://mapping.emergency.copernicus.eu/news/information-bulletin-151-mobilisation-and-response-of-copernicus-emergency-management-service-for-the-volcanic-eruption-in-la-palma-spain/',
    },
    {
      title: {
        de: 'Decreto ley 1/2022, de 20 de enero (Präambel, Gesetzesdekret der Kanaren zum Wiederaufbau auf La Palma)',
        en: 'Decreto ley 1/2022, de 20 de enero (preamble, Canary Islands decree-law on rebuilding La Palma)',
      },
      publisher: {
        de: 'Regierung der Kanarischen Inseln, veröffentlicht im Boletín Oficial del Estado',
        en: 'Government of the Canary Islands, published in the Boletín Oficial del Estado',
      },
      url: 'https://www.boe.es/eli/es-cn/dl/2022/01/20/1/con',
    },
    {
      title: {
        de: 'Impact assessment of buildings exposed to the tephra fallout of the 2021 Cumbre Vieja eruption in La Palma, Spain',
        en: 'Impact assessment of buildings exposed to the tephra fallout of the 2021 Cumbre Vieja eruption in La Palma, Spain',
      },
      publisher: {
        de: 'Dominguez Barragan, L., Di Maio, L., Reyes Hardy, M.-P. u. a., EGU General Assembly 2022, EGU22-12678',
        en: 'Dominguez Barragan, L., Di Maio, L., Reyes Hardy, M.-P. et al., EGU General Assembly 2022, EGU22-12678',
      },
      url: 'https://doi.org/10.5194/egusphere-egu22-12678',
    },
    {
      title: { de: 'La Palma lava flows into the sea (Oktober 2021)', en: 'La Palma lava flows into the sea (October 2021)' },
      publisher: { de: 'Europäische Weltraumorganisation (ESA)', en: 'European Space Agency (ESA)' },
      url: 'https://www.esa.int/ESA_Multimedia/Images/2021/10/La_Palma_lava_flows_into_the_sea',
    },
    {
      title: {
        de: 'Lava Burns a Path Through La Palma (September 2021)',
        en: 'Lava Burns a Path Through La Palma (September 2021)',
      },
      publisher: { de: 'NASA Earth Observatory', en: 'NASA Earth Observatory' },
      url: 'https://science.nasa.gov/earth/earth-observatory/lava-burns-a-path-through-la-palma-148880/',
    },
    {
      title: {
        de: 'Chronology and volcanology of the 1949 multi-vent rift-zone eruption on La Palma (Canary Islands)',
        en: 'Chronology and volcanology of the 1949 multi-vent rift-zone eruption on La Palma (Canary Islands)',
      },
      publisher: {
        de: 'Klügel, A., Schmincke, H.-U., White, J. D. L. und Hoernle, K. A., Journal of Volcanology and Geothermal Research 94, S. 267–282, 1999',
        en: 'Klügel, A., Schmincke, H.-U., White, J. D. L. and Hoernle, K. A., Journal of Volcanology and Geothermal Research 94, pp. 267–282, 1999',
      },
      url: 'https://doi.org/10.1016/S0377-0273(99)00107-9',
    },
    {
      title: {
        de: 'Se cumplen 50 años de la erupción del Teneguía (26.10.2021, nach Angaben von INVOLCAN)',
        en: 'Se cumplen 50 años de la erupción del Teneguía (26 Oct 2021, based on INVOLCAN figures)',
      },
      publisher: { de: 'RTVC (Radiotelevisión Canaria) / EFE', en: 'RTVC (Canary Islands Radio and Television) / EFE' },
      url: 'https://rtvc.es/se-cumplen-50-anos-de-la-erupcion-del-teneguia/',
    },
    {
      title: {
        de: 'El Cabildo de La Palma oficializa la denominación de Volcán de Tajogaite (09.02.2024)',
        en: 'El Cabildo de La Palma oficializa la denominación de Volcán de Tajogaite (9 Feb 2024)',
      },
      publisher: { de: 'RTVC (Radiotelevisión Canaria) / EFE', en: 'RTVC (Canary Islands Radio and Television) / EFE' },
      url: 'https://rtvc.es/la-denominacion-de-volcan-de-tajogaite-ya-es-oficial/',
    },
    {
      title: {
        de: 'Tajogaite, cinco años después de la erupción que transformó La Palma (18.09.2026)',
        en: 'Tajogaite, cinco años después de la erupción que transformó La Palma (18 Sep 2026)',
      },
      publisher: { de: 'RTVC (Radiotelevisión Canaria)', en: 'RTVC (Canary Islands Radio and Television)' },
      url: 'https://rtvc.es/tajogaite-cinco-anos-despues-la-erupcion-que-cambio-la-palma-16-septiembre-2026/',
    },
    {
      title: { de: 'Semáforo volcánico (Vulkanampel La Palma)', en: 'Semáforo volcánico (volcanic traffic light, La Palma)' },
      publisher: { de: 'Regierung der Kanarischen Inseln', en: 'Government of the Canary Islands' },
      url: 'https://www.gobiernodecanarias.org/infovolcanlapalma/semaforo/',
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
        de: 'Route of the Volcanoes: La Palma’s great ridge hike',
        en: 'Route of the Volcanoes: La Palma’s great ridge hike',
      },
      publisher: { de: 'La Palma 24', en: 'La Palma 24' },
      url: 'https://www.la-palma24.net/la-palma-info/en/activ/ruta_los_volcanes_la_palma',
    },
    LA_PALMA_IMAGE_SOURCE,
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
