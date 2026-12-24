import { RUIZ_NEVADO_DEL_IMAGE, RUIZ_NEVADO_DEL_IMAGE_SOURCE } from './ruiz-nevado-del-image';
import { RUIZ_NEVADO_DEL_MAP_GEO } from './ruiz-nevado-del-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Nevado del Ruiz. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 20.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Höhe: Daten der App und GVP 5.279 m, Servicio Geológico Colombiano (SGC) 5.321 m, ältere USGS-Seiten 5.389 m → im
 *   Text „über 5.200 m“, im Steckbrief die GVP-Höhe.
 * - Arenas-Krater: GVP 1 km breit und 240 m tief, SGC 870 mal 830 m und 247 m tief → „rund 1 km breit und 240 m tief“.
 * - Todesopfer 1985: „mehr als 23.000“ (Pierson u. a. 1990; USGS), „mindestens 25.000“ (Naranjo u. a. 1986; SGC
 *   „25.000“; USGS Volcano Watch 2009 „mehr als 25.000“ für den ganzen Ausbruch) → Spanne mit Herkunft im Kasten.
 * - Entfernung und Laufzeit bis Armero: USGS Volcano Watch 2009 „45 km vom Vulkan“ und „etwa zwei Stunden“; USGS/CVO
 *   (nach Ewert u. a. 1993) „74 km vom Krater“ (Weg der Ströme durch die Täler) und „zweieinhalb Stunden“ → beides mit
 *   Bezug genannt.
 * - Opfer 1595 und 1845: SGC „mehr als 600“ und „mehr als 1.000“, USGS „Hunderte“ je Ereignis → SGC mit Herkunft.
 * - Laufende Ausbruchsphase seit November 2014: GVP-Wochenberichte bis Dezember 2025, Daten der App (GVP, Stand
 *   November 2026) letzter Ausbruch 2026 → Zeitleiste endet mit 2014–2026, keine Warnstufe genannt.
 * - Nordandenblock: Plattenmodell PB2002 (eigene Platte „North Andes“) und Nocquet u. a. 2014 → wie bei Cotopaxi.
 * - Die vorläufige Gefahrenkarte von 1985: nach USGS „einen Monat vor dem Ausbruch“ fertig; genaue Daten und ihre
 *   Verbreitung sind in den Quellen uneinheitlich → nur „rund einen Monat vorher“.
 * - Beste Reisezeit: keine belastbare Quelle gefunden → weggelassen.
 */
export const RUIZ_NEVADO_DEL: VolcanoDetailContent = {
  id: 'ruiz-nevado-del',
  image: {
    ...RUIZ_NEVADO_DEL_IMAGE,
    alt: {
      de: 'Der Nevado del Ruiz von oben, aus der Internationalen Raumstation fotografiert: Eine weiße Eiskappe umgibt den dunklen, runden Gipfelkrater, ringsum ziehen sich braune Täler und grüne Hänge',
      en: 'Nevado del Ruiz seen from above, photographed from the International Space Station: a white ice cap surrounds the dark, round summit crater, with brown valleys and green slopes all around',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Nazca-Platte nach Osten unter den Nordwestrand Südamerikas abtaucht',
    en: 'Above the zone where the Nazca Plate sinks eastwards beneath the north-western edge of South America',
  },
  essentials: [
    {
      de: 'Der Nevado del Ruiz ist über 5.200 m hoch und liegt in der Zentralkordillere Kolumbiens, rund 28 km südöstlich der Stadt Manizales.',
      en: 'Nevado del Ruiz is over 5,200 m high and lies in Colombia’s Central Cordillera, about 28 km south-east of the city of Manizales.',
    },
    {
      de: 'Eine Eiskappe bedeckt seinen Gipfel. Schmilzt ein Ausbruch das Eis, entstehen Schlammströme, die weit in die Täler reichen.',
      en: 'An ice cap covers its summit. When an eruption melts the ice, mudflows form that reach far down the valleys.',
    },
    {
      de: 'Am 13. November 1985 begrub ein solcher Schlammstrom die Stadt Armero. Über 23.000 Menschen starben, nach manchen Angaben mehr als 25.000.',
      en: 'On 13 November 1985 such a mudflow buried the town of Armero. More than 23,000 people died, by some accounts more than 25,000.',
    },
    {
      de: 'Es war der Vulkanausbruch mit den meisten Toten in der Geschichte Südamerikas, obwohl er vergleichsweise klein war.',
      en: 'It was the deadliest volcanic eruption in South America’s history, even though it was comparatively small.',
    },
    {
      de: 'Seit November 2014 ist der Vulkan wieder in einer Ausbruchsphase, mit Ascheausstößen und einer Lavakuppe im Krater.',
      en: 'Since November 2014 the volcano has again been in an eruptive phase, with ash emissions and a lava dome in the crater.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Vor der Pazifikküste Kolumbiens verläuft ein Tiefseegraben. Dort taucht die Nazca-Platte, ein Stück Meeresboden, nach Osten unter Südamerika ab, um etwa 5 bis 7 cm im Jahr. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und Magma steigt auf.',
        en: 'A deep-sea trench runs off Colombia’s Pacific coast. There the Nazca Plate, a slab of seafloor, sinks eastwards beneath South America by about 5 to 7 cm a year. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and magma rises.',
      },
      {
        de: 'Der Nordwesten Südamerikas gehört zum Nordandenblock, einem eigenen Block der Erdkruste, der zwischen der Nazca-Platte und dem festen Kern der Südamerikanischen Platte eingeklemmt ist. Der Ruiz steht auf der Zentralkordillere, einer der drei Gebirgsketten der Anden Kolumbiens, dort, wo sich mehrere große Verwerfungen kreuzen. Zusammen mit Nachbarn wie dem Nevado del Tolima und dem Cerro Machín bildet er eine Gruppe von Vulkanen.',
        en: 'The north-west of South America belongs to the North Andean Block, a separate block of the Earth’s crust that is wedged between the Nazca Plate and the stable core of the South American Plate. Ruiz stands on the Central Cordillera, one of the three mountain ranges of the Colombian Andes, at a spot where several large faults cross. Together with neighbours such as Nevado del Tolima and Cerro Machín it forms a group of volcanoes.',
      },
      {
        de: 'An dieser Stelle sind seit rund 1,8 Millionen Jahren nacheinander drei Vulkane gewachsen und wieder zerstört worden. Der heutige Gipfel ist eine breite Gruppe von Lavakuppen in einem Kessel des älteren Vulkans. Der ganze Berg bedeckt über 200 km².',
        en: 'For about 1.8 million years, three volcanoes have grown and been destroyed one after another on this spot. Today’s summit is a broad cluster of lava domes in a basin of the older volcano. The whole mountain covers more than 200 km².',
      },
    ],
    map: {
      geo: RUIZ_NEVADO_DEL_MAP_GEO,
      volcanoes: [
        { id: 'bravo-cerro', name: { de: 'Cerro Bravo', en: 'Cerro Bravo' }, labelOffset: [-10, -4], labelAnchor: 'end' },
        {
          id: 'ruiz-nevado-del',
          name: { de: 'Nevado del Ruiz', en: 'Nevado del Ruiz' },
          main: true,
          labelOffset: [-16, 8],
          labelAnchor: 'end',
        },
        {
          id: 'tolima-nevado-del',
          name: { de: 'Nevado del Tolima', en: 'Nevado del Tolima' },
          labelOffset: [-10, 10],
          labelAnchor: 'end',
        },
        { id: 'machin', name: { de: 'Cerro Machín', en: 'Cerro Machín' }, labelOffset: [10, 8] },
      ],
      motion: {
        from: [22, 300],
        to: [68, 294],
        label: { x: 14, y: 326, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true },
      },
      labels: [
        { x: 400, y: 150, text: { de: 'Kolumbien', en: 'Colombia' }, tone: 'land', anchor: 'middle' },
        { x: 20, y: 420, text: { de: 'Pazifik', en: 'Pacific' }, tone: 'muted' },
        { x: 14, y: 232, text: { de: 'Nazca-Platte', en: 'Nazca Plate' }, tone: 'plate' },
        { x: 300, y: 30, text: { de: 'Nordandenblock', en: 'North Andean Block' }, tone: 'plate' },
        {
          x: 552,
          y: 220,
          text: { de: 'Zentralkordillere', en: 'Central Cordillera' },
          tone: 'muted',
          anchor: 'middle',
          small: true,
        },
      ],
      caption: {
        de: 'Vor der Pazifikküste Kolumbiens taucht die Nazca-Platte nach Osten unter den Nordandenblock ab (Linie mit Zacken). Der Nevado del Ruiz liegt mit seinen Nachbarn auf der Zentralkordillere. Die gestrichelte Linie ohne Zacken im Nordwesten ist im Plattenmodell die Grenze zu einer weiteren kleinen Platte; sie ist dort stark vereinfacht.',
        en: 'Off Colombia’s Pacific coast the Nazca Plate sinks eastwards beneath the North Andean Block (line with teeth). Nevado del Ruiz and its neighbours lie on the Central Cordillera. In the plate model, the dashed line without teeth in the north-west is the boundary with another small plate; it is strongly simplified there.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Nevado del Ruiz von West nach Ost',
      en: 'Cross-section through Nevado del Ruiz from west to east',
    },
    height: 0.75,
    craterWidth: 1.3,
    sides: {
      west: { de: 'West · Manizales', en: 'West · Manizales' },
      east: { de: 'Ost · Armero', en: 'East · Armero' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter dem Ruiz sammelt sich Magma, das vor allem zu Andesit und Dazit erstarrt, zähen Gesteinen. Viele seiner Ausbrüche sind deshalb explosiv.',
          en: 'Magma collects beneath Ruiz and hardens mainly into andesite and dacite, which are sticky rocks. That is why many of its eruptions are explosive.',
        },
      },
      conduit: {
        text: {
          de: 'Durch den Schlot steigen Magma und Gase zum Arenas-Krater auf. Seit 2014 kommen durch ihn immer wieder Asche und Gas an die Oberfläche.',
          en: 'Magma and gases rise through the conduit to the Arenas crater. Since 2014, ash and gas have repeatedly reached the surface through it.',
        },
      },
      crater: {
        label: { de: 'Arenas-Krater', en: 'Arenas crater' },
        text: {
          de: 'Der aktive Krater auf dem Gipfel heißt Arenas. Er ist rund 1 km breit und 240 m tief. Aus ihm kamen 1985 die glühenden Lawinen, die das Eis schmolzen.',
          en: 'The active crater on the summit is called Arenas. It is about 1 km wide and 240 m deep. In 1985 the glowing avalanches that melted the ice came from it.',
        },
        marker: [434, 96],
      },
      layers: {
        text: {
          de: 'Der breite Berg besteht aus Lavaströmen, Lavakuppen und Lagen von Asche und Bims. Darunter liegen die Reste zweier älterer Vulkane an derselben Stelle.',
          en: 'The broad mountain is made of lava flows, lava domes and layers of ash and pumice. Beneath them lie the remains of two older volcanoes on the same spot.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'dome',
          label: { de: 'Lavakuppe im Krater', en: 'Lava dome in the crater' },
          text: {
            de: 'Ende 2015 quoll am Boden des Arenas-Kraters zähe Lava hervor und bildete eine Kuppe, einen Lavadom.',
            en: 'At the end of 2015 sticky lava oozed out on the floor of the Arenas crater and formed a mound, a lava dome.',
          },
          shape: { d: 'M466 134C472 124 488 124 494 134Z', material: 'lava' },
          marker: [502, 104],
        },
      },
      {
        after: 'dome',
        part: {
          id: 'glacier',
          label: { de: 'Eiskappe', en: 'Ice cap' },
          text: {
            de: 'Gletscher bedecken den Gipfel. 1985 waren es rund 25 km² Schnee und Eis. Die Glutlawinen des Ausbruchs schmolzen etwa ein Zehntel davon, und das genügte für die tödlichen Schlammströme.',
            en: 'Glaciers cover the summit. In 1985 there were about 25 km² of snow and ice. The glowing avalanches of the eruption melted about a tenth of it, and that was enough for the deadly mudflows.',
          },
          shape: {
            d: 'M350 217L360 210L410 164L440 134L449 123L449 115L440 126L410 156L360 202L350 209Z M511 123L520 134L550 164L600 210L610 217L610 209L600 202L550 156L520 126L511 115Z',
            material: 'ice',
          },
          marker: [392, 168],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'lahar-deposits',
          label: { de: 'Schlammströme von 1985', en: 'Mudflows of 1985' },
          text: {
            de: 'Die Schlammströme von 1985 folgten den Flusstälern nach Westen und Osten. Im Osten trat der Strom des Río Lagunillas aus seiner Schlucht und begrub Armero. Im Westen traf es Chinchiná. Ihre Ablagerungen liegen bis über 100 km vom Gipfel entfernt.',
            en: 'The mudflows of 1985 followed the river valleys to the west and east. In the east the flow of the Río Lagunillas left its gorge and buried Armero. In the west, Chinchiná was hit. Their deposits lie up to more than 100 km from the summit.',
          },
          shape: {
            d: 'M260 263L220 278L180 284L140 291L100 295L60 297L60 291L100 289L140 285L180 278L220 272L260 257Z M700 263L740 278L780 284L820 291L860 295L900 297L900 291L860 289L820 285L780 278L740 272L700 257Z',
            material: 'strata',
          },
          marker: [800, 262],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -6660,
      approximate: true,
      text: {
        de: 'Der älteste Ausbruch nach der letzten Eiszeit, den das Global Volcanism Program für den Ruiz führt.',
        en: 'The oldest eruption after the last ice age that the Global Volcanism Program lists for Ruiz.',
      },
    },
    {
      from: -200,
      approximate: true,
      text: {
        de: 'Ein großer explosiver Ausbruch. Das Jahr ist um bis zu 100 Jahre unsicher.',
        en: 'A large explosive eruption. The year is uncertain by up to 100 years.',
      },
    },
    {
      from: 1350,
      approximate: true,
      text: {
        de: 'Ein weiterer großer Ausbruch, aus der Zeit vor der Ankunft der Spanier.',
        en: 'Another large eruption, from the time before the Spanish arrived.',
      },
    },
    {
      from: 1595,
      text: {
        de: 'Im März ein großer Ausbruch. Schlammströme überfluten das Land, auf dem später Armero entsteht. Nach dem Servicio Geológico Colombiano sterben mehr als 600 Menschen.',
        en: 'A large eruption in March. Mudflows flood the land on which Armero is later built. According to the Colombian Geological Survey, more than 600 people die.',
      },
    },
    {
      from: 1845,
      text: {
        de: 'Am 19. Februar löst ein Ausbruch erneut Schlammströme aus, wieder über dem Gebiet von Armero. Nach dem Servicio Geológico Colombiano sterben mehr als 1.000 Menschen.',
        en: 'On 19 February an eruption again sets off mudflows, once more across the Armero area. According to the Colombian Geological Survey, more than 1,000 people die.',
      },
    },
    {
      from: 1984,
      text: {
        de: 'Ab November zeigt der Vulkan deutliche Zeichen der Unruhe.',
        en: 'From November the volcano shows clear signs of unrest.',
      },
    },
    {
      from: 1985,
      text: {
        de: 'Am 11. September ein kleiner explosiver Ausbruch. Am 13. November der Ausbruch, dessen Schlammströme Armero begraben.',
        en: 'A small explosive eruption on 11 September. On 13 November the eruption whose mudflows bury Armero.',
      },
    },
    {
      from: 1989,
      text: {
        de: 'Am 1. September ein kleiner Ausbruch. Danach bleibt der Vulkan bis 2010 meist ruhig.',
        en: 'A small eruption on 1 September. Afterwards the volcano stays mostly quiet until 2010.',
      },
    },
    {
      from: 2012,
      to: 2013,
      text: {
        de: 'Eine neue Ausbruchsphase mit kleineren Ausbrüchen am 29. Mai und 30. Juni 2012.',
        en: 'A new eruptive phase with smaller eruptions on 29 May and 30 June 2012.',
      },
    },
    {
      from: 2014,
      to: 2026,
      text: {
        de: 'Im November 2014 beginnt die bis heute andauernde Ausbruchsphase. Ende 2015 wächst eine Lavakuppe im Krater, immer wieder steigt Asche auf (Stand Dezember 2026).',
        en: 'In November 2014 the eruptive phase begins that continues to this day. At the end of 2015 a lava dome grows in the crater, and ash rises again and again (as of December 2026).',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Die Nacht von Armero', en: 'The night of Armero' },
    paragraphs: [
      {
        de: 'Ab November 1984 wurde der Nevado del Ruiz unruhig. Im September 1985 brach er kurz aus. Rund einen Monat vor der Katastrophe lag eine vorläufige Gefahrenkarte vor. Sie zeigte deutlich, dass Schlammströme die Stadt Armero treffen konnten. Armero stand auf den Ablagerungen der Ströme von 1595 und 1845, rund 45 km vom Vulkan entfernt.',
        en: 'From November 1984 Nevado del Ruiz became restless. In September 1985 it erupted briefly. About a month before the disaster a preliminary hazard map was ready. It showed clearly that mudflows could hit the town of Armero. Armero stood on the deposits of the flows of 1595 and 1845, about 45 km from the volcano.',
      },
      {
        de: 'Am Abend des 13. November 1985, um 21:08 Uhr, brach der Vulkan aus. Wolken verhüllten den Gipfel. Der Ausbruch war klein: Er förderte nur etwa 3 Prozent der Magmamenge des Mount St. Helens von 1980. Doch glühende Lawinen aus Gas und Gestein fegten über die Eiskappe und schmolzen etwa ein Zehntel von Schnee und Eis.',
        en: 'On the evening of 13 November 1985, at 9:08 p.m., the volcano erupted. Clouds hid the summit. The eruption was small: it produced only about 3 percent of the magma of Mount St. Helens in 1980. But glowing avalanches of gas and rock swept across the ice cap and melted about a tenth of the snow and ice.',
      },
      {
        de: 'Das Schmelzwasser riss lockeres Gestein mit und wurde zu Schlammströmen, die durch mehrere Täler hinabrasten. In den Flusstälern waren sie Dutzende Meter hoch und bis zu rund 60 km/h schnell. Nach rund zweieinhalb Stunden und rund 74 km durch die Täler erreichte ein Strom Armero, als die meisten Menschen schon schliefen.',
        en: 'The meltwater swept loose rock along and turned into mudflows that raced down several valleys. In the river valleys they were tens of metres high and up to about 60 km/h fast. After about two and a half hours and some 74 km through the valleys, one flow reached Armero, when most people were already asleep.',
      },
      {
        de: 'Um 23:35 Uhr traf die größte Welle die Stadt. Binnen 10 bis 20 Minuten zerstörte sie die meisten Gebäude und riss die meisten Menschen mit sich. Drei Viertel der 28.700 Einwohner starben. Weitere Schlammströme trafen Orte im Westen wie Chinchiná.',
        en: 'At 11:35 p.m. the largest surge hit the town. Within 10 to 20 minutes it destroyed most buildings and swept away most of the people. Three quarters of the 28,700 inhabitants died. Other mudflows hit places in the west such as Chinchiná.',
      },
    ],
    note: {
      de: 'Die Zahl der Toten wird verschieden angegeben: mehr als 23.000 nach Pierson u. a. 1990 und den meisten Angaben des US-amerikanischen Geologischen Dienstes (USGS), mindestens 25.000 nach Naranjo u. a. 1986 und dem Servicio Geológico Colombiano.',
      en: 'The number of deaths is given differently: more than 23,000 according to Pierson et al. 1990 and most U.S. Geological Survey (USGS) accounts, at least 25,000 according to Naranjo et al. 1986 and the Colombian Geological Survey.',
    },
  },
  people: [
    {
      title: { de: 'Lehren aus Armero', en: 'Lessons from Armero' },
      text: {
        de: 'Nach 1985 beauftragte Kolumbien seinen geologischen Dienst, alle geologischen Gefahren des Landes zu überwachen. 1988 entstand in Manizales das erste Vulkanobservatorium des Landes. Der USGS stellte ein Team auf, das bei erwachenden Vulkanen in aller Welt rasch helfen kann.',
        en: 'After 1985 Colombia tasked its geological survey with monitoring all of the country’s geological hazards. In 1988 the country’s first volcano observatory was set up in Manizales. The USGS formed a team that can quickly help at awakening volcanoes anywhere in the world.',
      },
    },
    {
      title: { de: 'Alte Namen', en: 'Old names' },
      text: {
        de: 'Vor der Ankunft der Spanier trug der Berg andere Namen: Cumanday („weißer Berg“), Tabuchía („Kerze“ oder „Feuer“) und Tama („großer Vater“).',
        en: 'Before the Spanish arrived, the mountain had other names: Cumanday (“white mountain”), Tabuchía (“candle” or “fire”) and Tama (“great father”).',
      },
    },
    {
      title: { de: 'Ein Ziel für Besucher', en: 'A destination for visitors' },
      text: {
        de: 'Der Ruiz ist der meistbesuchte Vulkan Kolumbiens, mit Gletscher, heißen Quellen und Aussichtspunkten. Seit 2022 gehört er zu den ersten 100 Stätten, die die Internationale Union der Geowissenschaften als geologisches Erbe der Welt ausgezeichnet hat.',
        en: 'Ruiz is Colombia’s most visited volcano, with a glacier, hot springs and viewpoints. Since 2022 it has been one of the first 100 sites that the International Union of Geological Sciences has recognised as geological heritage of the world.',
      },
    },
  ],
  today: {
    asOf: '2026-12-20',
    paragraphs: [
      {
        de: 'Seit November 2014 ist der Nevado del Ruiz in einer Ausbruchsphase (Stand Dezember 2026). Er stößt immer wieder Gas und Asche aus, im Krater liegt eine Lavakuppe. Von März bis Juni 2023 bebte es unter dem Vulkan so oft wie nie seit Beginn der Messungen 1985, und die Behörden riefen eine erhöhte Warnstufe aus.',
        en: 'Since November 2014 Nevado del Ruiz has been in an eruptive phase (as of December 2026). It repeatedly emits gas and ash, and a lava dome sits in the crater. From March to June 2023 there were more earthquakes beneath the volcano than at any time since measurements began in 1985, and the authorities declared a raised alert level.',
      },
      {
        de: 'Die größte Gefahr sind weiterhin Schlammströme in den Tälern der Flüsse, die am Vulkan entspringen, etwa Gualí, Azufrado, Lagunilla und Recio. Asche kann Städte wie Manizales und Pereira erreichen. Wann und wie stark der Vulkan wieder größer ausbricht, kann niemand vorhersagen.',
        en: 'The greatest danger is still mudflows in the valleys of the rivers that rise on the volcano, such as the Gualí, Azufrado, Lagunilla and Recio. Ash can reach cities such as Manizales and Pereira. No one can predict when or how strongly the volcano will next erupt on a larger scale.',
      },
      {
        de: 'Der Servicio Geológico Colombiano überwacht den Vulkan rund um die Uhr von seinem Observatorium in Manizales aus. Er veröffentlicht wöchentliche Berichte und die aktuelle Warnstufe.',
        en: 'The Colombian Geological Survey monitors the volcano around the clock from its observatory in Manizales. It publishes weekly reports and the current alert level.',
      },
    ],
    monitoring: {
      label: {
        de: 'Servicio Geológico Colombiano – Observatorio Vulcanológico y Sismológico de Manizales',
        en: 'Colombian Geological Survey – Manizales Volcanological and Seismological Observatory',
      },
      url: 'https://www2.sgc.gov.co/sgc/volcanes/VolcanNevadoRuiz/',
    },
  },
  visit: [
    {
      title: { de: 'Im Nationalpark Los Nevados', en: 'In Los Nevados National Park' },
      text: {
        de: 'Der Vulkan liegt im Parque Nacional Natural Los Nevados. Von Manizales führt eine Straße Richtung Murillo am Vulkan vorbei. Vom Eingang Brisas auf 4.100 m dürfen Besucher auf einem geregelten Weg bis ins Valle de las Tumbas auf 4.450 m.',
        en: 'The volcano lies in Los Nevados National Natural Park. A road from Manizales towards Murillo passes the volcano. From the Brisas entrance at 4,100 m, visitors may follow a regulated route up to the Valle de las Tumbas at 4,450 m.',
      },
    },
    {
      title: { de: 'Vorher informieren', en: 'Check before you go' },
      text: {
        de: 'Die Regeln für den Zutritt legt die Nationalparkverwaltung fest. Vor dem Besuch die Hinweise der Parkverwaltung und des Servicio Geológico Colombiano prüfen.',
        en: 'The rules for entry are set by the national park authority. Check the advice of the park authority and the Colombian Geological Survey before visiting.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Der Weg führt über 4.000 m hoch; die dünne Luft macht schon kurze Strecken anstrengend. In den Flusstälern unterhalb des Vulkans können bei einem Ausbruch Schlammströme abgehen: Hinweise und Fluchtwege beachten.',
        en: 'The route lies above 4,000 m; the thin air makes even short distances strenuous. In the river valleys below the volcano, mudflows can come down during an eruption: follow the signs and escape routes.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Klein, aber verheerend', en: 'Small but devastating' },
      text: {
        de: 'Der Ausbruch von 1985 förderte nur etwa 3 Prozent der Magmamenge des Mount St. Helens von 1980. Trotzdem forderte er weit mehr Todesopfer, weil Schmelzwasser die Schlammströme speiste.',
        en: 'The 1985 eruption produced only about 3 percent of the magma of Mount St. Helens in 1980. Even so, it caused far more deaths, because meltwater fed the mudflows.',
      },
    },
    {
      title: { de: 'Asche bis 31 km hoch', en: 'Ash up to 31 km high' },
      text: {
        de: 'Die Aschesäule vom 13. November 1985 stieg bis 31 km über den Meeresspiegel, weit über die Flughöhe von Verkehrsflugzeugen.',
        en: 'The ash column of 13 November 1985 rose up to 31 km above sea level, far above the cruising altitude of airliners.',
      },
    },
    {
      title: { de: '100 km in vier Stunden', en: '100 km in four hours' },
      text: {
        de: 'Innerhalb von vier Stunden nach Beginn des Ausbruchs hatten die Schlammströme 100 km zurückgelegt. Sie zerstörten mehr als 5.000 Häuser.',
        en: 'Within four hours of the start of the eruption the mudflows had travelled 100 km. They destroyed more than 5,000 homes.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen Ketten von Vulkanen. Entlang der über 7.000 km langen Anden reihen sich Vulkane in vier Abschnitten, mit vulkanfreien Lücken dazwischen.',
        en: 'When one plate sinks beneath another, this is called subduction. Chains of volcanoes form above such zones. Along the Andes, which are more than 7,000 km long, volcanoes line up in four sections with volcano-free gaps between them.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Lahar?', en: 'What is a lahar?' },
      text: {
        de: 'Ein Lahar ist ein Schlammstrom aus Wasser und vulkanischem Gestein. Auf vergletscherten Vulkanen liefert geschmolzenes Eis das Wasser. Lahare folgen den Tälern und können noch Orte treffen, die weit vom Vulkan entfernt sind.',
        en: 'A lahar is a mudflow of water and volcanic rock. On glacier-covered volcanoes, melted ice supplies the water. Lahars follow the valleys and can hit places far from the volcano.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
    {
      section: 'famous',
      title: { de: 'Warnen allein reicht nicht', en: 'Warning alone is not enough' },
      text: {
        de: 'Eine Gefahrenkarte zeigt, wohin Glutlawinen, Asche und Schlammströme gelangen können. Sie schützt aber nur, wenn die Warnung die Menschen rechtzeitig erreicht und alle wissen, wohin sie fliehen sollen. Armero ist dafür das bekannteste Beispiel.',
        en: 'A hazard map shows where glowing avalanches, ash and mudflows can reach. But it only protects people if the warning reaches them in time and everyone knows where to flee. Armero is the best-known example of this.',
      },
      topic: { de: 'Vulkanüberwachung', en: 'Volcano monitoring' },
    },
  ],
  sources: [
    {
      title: { de: 'Nevado del Ruiz (351020)', en: 'Nevado del Ruiz (351020)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=351020',
      role: 'volcano-data',
    },
    {
      title: { de: 'Volcán Nevado del Ruiz – Generalidades', en: 'Volcán Nevado del Ruiz – Generalidades' },
      publisher: { de: 'Servicio Geológico Colombiano (SGC)', en: 'Servicio Geológico Colombiano (SGC)' },
      url: 'https://www2.sgc.gov.co/sgc/volcanes/VolcanNevadoRuiz/Paginas/generalidades-volcan-nevado-ruiz.aspx',
    },
    {
      title: { de: 'El volcán Nevado del Ruiz (Hoja informativa)', en: 'El volcán Nevado del Ruiz (fact sheet)' },
      publisher: {
        de: 'Servicio Geológico Colombiano (SGC), September 2024',
        en: 'Servicio Geológico Colombiano (SGC), September 2024',
      },
      url: 'https://www2.sgc.gov.co/Temas-destacados/Documents/Hoja-informativa-volcan-Nevado-de-Ruiz-SGC.pdf',
    },
    {
      title: {
        de: '¿Qué hay detrás del monitoreo volcánico que hacemos en el SGC?',
        en: '¿Qué hay detrás del monitoreo volcánico que hacemos en el SGC?',
      },
      publisher: { de: 'Servicio Geológico Colombiano (SGC), 2023', en: 'Servicio Geológico Colombiano (SGC), 2023' },
      url: 'https://www2.sgc.gov.co/Noticias/Paginas/Que-hay-detras-del-monitoreo-volcanico-que-hacemos-en-el-SGC.aspx',
    },
    {
      title: {
        de: 'Perturbation and melting of snow and ice by the 13 November 1985 eruption of Nevado del Ruiz, Colombia, and consequent mobilization, flow and deposition of lahars',
        en: 'Perturbation and melting of snow and ice by the 13 November 1985 eruption of Nevado del Ruiz, Colombia, and consequent mobilization, flow and deposition of lahars',
      },
      publisher: {
        de: 'Pierson, T. C., Janda, R. J., Thouret, J.-C. und Borrero, C. A., Journal of Volcanology and Geothermal Research 41, S. 17–66, 1990',
        en: 'Pierson, T. C., Janda, R. J., Thouret, J.-C. and Borrero, C. A., Journal of Volcanology and Geothermal Research 41, pp. 17–66, 1990',
      },
      url: 'https://doi.org/10.1016/0377-0273(90)90082-Q',
    },
    {
      title: {
        de: 'Eruption of the Nevado del Ruiz Volcano, Colombia, On 13 November 1985: Tephra Fall and Lahars',
        en: 'Eruption of the Nevado del Ruiz Volcano, Colombia, On 13 November 1985: Tephra Fall and Lahars',
      },
      publisher: {
        de: 'Naranjo, J. L., Sigurdsson, H., Carey, S. N. und Fritz, W., Science 233, S. 961–963, 1986',
        en: 'Naranjo, J. L., Sigurdsson, H., Carey, S. N. and Fritz, W., Science 233, pp. 961–963, 1986',
      },
      url: 'https://doi.org/10.1126/science.233.4767.961',
    },
    {
      title: {
        de: 'Living with volcanoes: The U.S. Geological Survey’s Volcano Hazards Program',
        en: 'Living with volcanoes: The U.S. Geological Survey’s Volcano Hazards Program',
      },
      publisher: {
        de: 'Wright, T. L. und Pierson, T. C., U.S. Geological Survey Circular 1073, 1992',
        en: 'Wright, T. L. and Pierson, T. C., U.S. Geological Survey Circular 1073, 1992',
      },
      url: 'https://doi.org/10.3133/cir1073',
    },
    {
      title: { de: 'Nevado del Ruiz Volcano – 1985', en: 'Nevado del Ruiz Volcano – 1985' },
      publisher: {
        de: 'U.S. Geological Survey, Cascades Volcano Observatory (archivierte Seite, nach Ewert u. a. 1993)',
        en: 'U.S. Geological Survey, Cascades Volcano Observatory (archived page, after Ewert et al. 1993)',
      },
      url: 'https://web.archive.org/web/20090109213839/http://vulcan.wr.usgs.gov/Volcanoes/Colombia/Ruiz/description_eruption_lahar_1985.html',
    },
    {
      title: { de: 'Deadly Lahars from Nevado del Ruiz, Colombia', en: 'Deadly Lahars from Nevado del Ruiz, Colombia' },
      publisher: {
        de: 'U.S. Geological Survey, Volcano Hazards Program (archivierte Seite)',
        en: 'U.S. Geological Survey, Volcano Hazards Program (archived page)',
      },
      url: 'https://web.archive.org/web/20090826165222/http://volcanoes.usgs.gov/hazards/lahar/ruiz.php',
    },
    {
      title: {
        de: 'Volcano Watch – Lessons Learned from the Armero, Colombia Tragedy',
        en: 'Volcano Watch – Lessons Learned from the Armero, Colombia Tragedy',
      },
      publisher: {
        de: 'U.S. Geological Survey, Hawaiian Volcano Observatory, 29. Oktober 2009',
        en: 'U.S. Geological Survey, Hawaiian Volcano Observatory, 29 October 2009',
      },
      url: 'https://www.usgs.gov/observatories/hvo/news/volcano-watch-lessons-learned-armero-colombia-tragedy',
    },
    {
      title: {
        de: 'Report on Nevado del Ruiz (Colombia) – August 2023',
        en: 'Report on Nevado del Ruiz (Colombia) – August 2023',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 48:8, 2023',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 48:8, 2023',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN202308-351020',
    },
    {
      title: {
        de: 'Seismicity of the Earth 1900–2007, Nazca Plate and South America',
        en: 'Seismicity of the Earth 1900–2007, Nazca Plate and South America',
      },
      publisher: {
        de: 'Rhea, S., Tarr, A. C., Hayes, G. u. a., U.S. Geological Survey Open-File Report 2010-1083-E, 2010',
        en: 'Rhea, S., Tarr, A. C., Hayes, G. et al., U.S. Geological Survey Open-File Report 2010-1083-E, 2010',
      },
      url: 'https://doi.org/10.3133/ofr20101083E',
    },
    {
      title: {
        de: 'Motion of continental slivers and creeping subduction in the northern Andes',
        en: 'Motion of continental slivers and creeping subduction in the northern Andes',
      },
      publisher: {
        de: 'Nocquet, J.-M., Villegas-Lanza, J. C., Chlieh, M. u. a., Nature Geoscience 7, S. 287–291, 2014',
        en: 'Nocquet, J.-M., Villegas-Lanza, J. C., Chlieh, M. et al., Nature Geoscience 7, pp. 287–291, 2014',
      },
      url: 'https://doi.org/10.1038/ngeo2099',
    },
    RUIZ_NEVADO_DEL_IMAGE_SOURCE,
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
  lastChecked: '2026-12-20',
};
