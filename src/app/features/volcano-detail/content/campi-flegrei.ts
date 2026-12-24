import { CAMPI_FLEGREI_IMAGE, CAMPI_FLEGREI_IMAGE_SOURCE } from './campi-flegrei-image';
import { CAMPI_FLEGREI_MAP_GEO } from './campi-flegrei-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Campi Flegrei. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 17.12.2026, Prüfung
 * durch mr-blue steht aus.
 *
 * Strittig und deshalb offen formuliert:
 * - Ursache der Bodenhebung seit 2005 (Magma in rund 4 km Tiefe oder vor allem aufsteigende Gase und Wasser)
 * - Ob und wann ein Ausbruch folgt (keine Prognose; Verweis auf INGV und Zivilschutz)
 * - Lage der Magmaspeicher (Zollo u. a. 2008: Schicht mit Schmelze in rund 7,5 km Tiefe; Verbindung zum Vesuv nur
 *   Hypothese)
 * - Folgen des Kampanischen Ignimbrits für die damaligen Menschen
 * - Zahl der 1983/84 Umgesiedelten (Angaben 30.000–44.000) → „Zehntausende“
 * - Todesopfer 1538 (Angaben um 24) → „einige“
 *
 * Stand „Heute“: Hebung rund 1,7 m (Zivilschutz, Ende Oktober 2026); stärkstes Beben der Phase Md 4,7 am 31.07.2026.
 */
export const CAMPI_FLEGREI: VolcanoDetailContent = {
  id: 'campi-flegrei',
  image: {
    ...CAMPI_FLEGREI_IMAGE,
    alt: {
      de: 'Luftbild: im Vordergrund der bewaldete Krater des Monte Nuovo, dahinter Häuser an der Küste, ein kleiner See und das blaue Wasser des Golfs von Pozzuoli, am Horizont Inseln',
      en: 'Aerial view: the wooded crater of Monte Nuovo in the foreground, behind it houses along the coast, a small lake and the blue water of the Gulf of Pozzuoli, with islands on the horizon',
    },
  },
  plateSetting: {
    de: 'Im Zusammenstoßgebiet von Afrikanischer und Eurasischer Platte, am Rand des sich dehnenden Tyrrhenischen Meeres',
    en: 'In the collision zone of the African and Eurasian plates, at the edge of the stretching Tyrrhenian Sea',
  },
  essentials: [
    {
      de: 'Die Campi Flegrei sind kein Berg, sondern ein Kessel von rund 13 km Durchmesser – eine Caldera.',
      en: 'Campi Flegrei is not a mountain but a basin about 13 km across – a caldera.',
    },
    {
      de: 'Ein Teil liegt unter Häusern von Pozzuoli und Neapel, ein Teil unter dem Meer im Golf von Pozzuoli.',
      en: 'Part of it lies beneath the houses of Pozzuoli and Naples, part beneath the sea in the Gulf of Pozzuoli.',
    },
    {
      de: 'Vor knapp 40.000 Jahren gab es hier den größten Vulkanausbruch im Mittelmeerraum in den letzten 200.000 Jahren.',
      en: 'Almost 40,000 years ago the largest volcanic eruption in the Mediterranean region in the last 200,000 years happened here.',
    },
    {
      de: 'Der Boden hebt und senkt sich langsam. Von 2005 bis Oktober 2026 hob er sich in Pozzuoli um rund 1,7 m.',
      en: 'The ground slowly rises and falls. Between 2005 and October 2026 it rose by about 1.7 m in Pozzuoli.',
    },
    {
      de: 'Der bisher letzte Ausbruch war 1538. Damals entstand in einer Woche ein neuer Berg, der Monte Nuovo.',
      en: 'The most recent eruption was in 1538. In one week a new mountain grew: Monte Nuovo.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Afrika schiebt sich langsam gegen Europa – um wenige Millimeter im Jahr. Unter dem Apennin, dem Gebirge, das Italien der Länge nach durchzieht, ist dabei über Millionen Jahre Gestein tief in den Erdmantel abgetaucht. Zugleich wird die Erdkruste unter dem Tyrrhenischen Meer gedehnt und dünner. Entlang der Westküste Italiens entstand so eine Reihe von Vulkanen. Die Campi Flegrei liegen nur rund 25 km westlich des Vesuvs.',
        en: 'Africa is slowly pushing against Europe – by a few millimetres a year. Over millions of years, rock has sunk deep into the mantle beneath the Apennines, the mountain range that runs the length of Italy. At the same time the crust beneath the Tyrrhenian Sea is being stretched and thinned. This created a row of volcanoes along Italy’s west coast. Campi Flegrei lies only about 25 km west of Vesuvius.',
      },
      {
        de: 'Das Magma trägt die chemischen Spuren dieser Abtauchzone. Wie die abgetauchte Platte unter Neapel heute aussieht und wie viel die Dehnung der Kruste beiträgt, ist unter Fachleuten noch umstritten.',
        en: 'The magma carries the chemical traces of this sinking zone. Experts still disagree on what the sunken plate beneath Naples looks like today and how much the stretching of the crust contributes.',
      },
      {
        de: '„Campi Flegrei“ heißt „brennende Felder“. Statt eines großen Kegels gibt es hier Dutzende kleine Krater und Hügel. Sie liegen in einem großen Kessel, der bei zwei gewaltigen Ausbrüchen einbrach: vor knapp 40.000 und vor rund 15.000 Jahren.',
        en: '“Campi Flegrei” means “burning fields”. Instead of one big cone there are dozens of small craters and hills. They lie in a large basin that collapsed during two huge eruptions: almost 40,000 and about 15,000 years ago.',
      },
    ],
    map: {
      geo: CAMPI_FLEGREI_MAP_GEO,
      volcanoes: [
        {
          id: 'colli-albani',
          name: { de: 'Albaner Berge', en: 'Alban Hills' },
          labelOffset: [12, 5],
        },
        {
          id: 'ischia',
          name: { de: 'Ischia', en: 'Ischia' },
          labelOffset: [-10, 18],
          labelAnchor: 'end',
        },
        { id: 'vesuvius', name: { de: 'Vesuv', en: 'Vesuvius' }, labelOffset: [12, 5] },
        {
          id: 'campi-flegrei',
          name: { de: 'Campi Flegrei', en: 'Campi Flegrei' },
          main: true,
          labelOffset: [-16, -10],
          labelAnchor: 'end',
        },
        { id: 'stromboli', name: { de: 'Stromboli', en: 'Stromboli' }, labelOffset: [10, 18] },
      ],
      motion: {
        from: [212, 474],
        to: [204, 426],
        label: {
          x: 204,
          y: 394,
          anchor: 'middle',
          text: { de: 'Afrika drückt nach Norden', en: 'Africa pushes north' },
          tone: 'plate',
          small: true,
        },
      },
      labels: [
        { x: 330, y: 120, text: { de: 'Italien', en: 'Italy' }, tone: 'land', anchor: 'middle' },
        {
          x: 150,
          y: 300,
          text: { de: 'Tyrrhenisches Meer', en: 'Tyrrhenian Sea' },
          tone: 'muted',
          anchor: 'middle',
        },
        {
          x: 430,
          y: 330,
          text: { de: 'Kalabrien', en: 'Calabria' },
          tone: 'land',
          anchor: 'middle',
        },
        {
          x: 590,
          y: 40,
          text: { de: 'Eurasische Platte', en: 'Eurasian Plate' },
          tone: 'plate',
          anchor: 'end',
        },
      ],
      caption: {
        de: 'Die Campi Flegrei und der Vesuv liegen am Golf von Neapel, an der Westküste Italiens. Die gestrichelten Linien im Süden zeigen die Grenze zur Afrikanischen Platte im vereinfachten Modell PB2002. Das Abtauchen unter dem Apennin, das die Vulkane Kampaniens geprägt hat, zeigt das Modell nicht.',
        en: 'Campi Flegrei and Vesuvius lie on the Gulf of Naples, on Italy’s west coast. The dashed lines in the south show the boundary with the African Plate in the simplified PB2002 model. The model does not show the sinking beneath the Apennines that shaped the volcanoes of Campania.',
      },
    },
  },
  structure: crossSectionFromTemplate('caldera', {
    title: {
      de: 'Vereinfachter Querschnitt durch die Campi Flegrei von West nach Ost',
      en: 'Simplified cross-section through Campi Flegrei from west to east',
    },
    seaLevel: 290 / 440,
    sides: {
      west: { de: 'West · Monte di Procida', en: 'West · Monte di Procida' },
      east: { de: 'Ost · Solfatara · Camaldoli', en: 'East · Solfatara · Camaldoli' },
    },
    overrides: {
      magma: {
        text: {
          de: 'In rund 7,5 km Tiefe haben Messungen mit Erdbebenwellen eine Schicht mit teilweise geschmolzenem Gestein gefunden. Ob sie mit dem Magma unter dem Vesuv zusammenhängt, ist eine offene Frage. Den Ausbruch von 1538 speiste Magma aus nur rund 4 bis 5 km Tiefe.',
          en: 'Measurements with seismic waves have found a layer of partly molten rock about 7.5 km down. Whether it is connected to the magma beneath Vesuvius is an open question. The 1538 eruption was fed by magma from only about 4 to 5 km down.',
        },
      },
      conduit: {
        text: {
          de: 'Heute steigt kein Magma bis an die Oberfläche, wohl aber heiße Gase und Wasserdampf. Sie strömen vor allem an der Solfatara aus.',
          en: 'Today no magma reaches the surface, but hot gases and steam do. They escape mainly at the Solfatara.',
        },
        shape: {
          d: 'M600 374C603 330 604 300 606 264L610 264C612 300 613 330 616 374Z',
          material: 'conduit',
        },
        marker: [608, 340],
      },
      caldera: {
        label: { de: 'Caldera mit Golf von Pozzuoli', en: 'Caldera with the Gulf of Pozzuoli' },
        text: {
          de: 'Ein Kessel von rund 13 km Durchmesser. Er entstand, als bei zwei gewaltigen Ausbrüchen vor knapp 40.000 und rund 15.000 Jahren der Boden einbrach. Sein südlicher Teil liegt unter dem Meer.',
          en: 'A basin about 13 km across. It formed when the ground collapsed during two huge eruptions almost 40,000 and about 15,000 years ago. Its southern part lies under the sea.',
        },
        marker: [430, 304],
      },
      wall: {
        text: {
          de: 'Die Hügel rund um den Kessel bestehen aus Schichten von Asche und Tuff, einem Gestein aus verfestigter Asche. Zu ihnen gehört die Camaldoli-Höhe, mit 458 m der höchste Punkt.',
          en: 'The hills around the basin are made of layers of ash and tuff, a rock made of hardened ash. The Camaldoli ridge, at 458 m the highest point, is one of them.',
        },
      },
    },
    extraParts: [
      {
        after: 'caldera',
        part: {
          id: 'land',
          label: { de: 'Boden, der sich hebt und senkt', en: 'Ground that rises and falls' },
          text: {
            de: 'Ein Teil der Caldera liegt an Land, hier stehen Pozzuoli und Teile von Neapel. Der Boden hebt und senkt sich langsam. Das nennt man Bradyseismos. Von 2005 bis Oktober 2026 hob er sich in Pozzuoli um rund 1,7 m.',
            en: 'Part of the caldera is on land, where Pozzuoli and parts of Naples stand. The ground slowly rises and falls. This is called bradyseism. Between 2005 and October 2026 it rose by about 1.7 m in Pozzuoli.',
          },
          shape: { d: 'M540 318L556 284L686 284L680 318Z', material: 'strata' },
          marker: [662, 301],
        },
      },
      {
        after: 'land',
        part: {
          id: 'solfatara',
          label: { de: 'Solfatara', en: 'Solfatara' },
          text: {
            de: 'Ein kleiner Krater, entstanden bei einem Ausbruch vor rund 4.000 Jahren. Aus seinem Boden strömen Dampf und Gase mit bis zu rund 160 °C. Ein Teil davon ist Schwefelwasserstoff, der nach faulen Eiern riecht.',
            en: 'A small crater formed in an eruption about 4,000 years ago. Steam and gases at up to about 160 °C pour out of its floor. Part of it is hydrogen sulphide, which smells of rotten eggs.',
          },
          shape: { d: 'M578 284L594 258L602 264L614 264L622 258L638 284Z', material: 'lava' },
          marker: [608, 232],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -38000,
      approximate: true,
      text: {
        de: 'Kampanischer Ignimbrit: der größte Vulkanausbruch im Mittelmeerraum in den letzten 200.000 Jahren. Seine Asche verteilt sich über Südost- und Osteuropa bis ins östliche Mittelmeer.',
        en: 'Campanian Ignimbrite: the largest volcanic eruption in the Mediterranean region in the last 200,000 years. Its ash spreads over south-eastern and eastern Europe as far as the eastern Mediterranean.',
      },
    },
    {
      from: -13000,
      approximate: true,
      text: {
        de: 'Neapolitanischer Gelber Tuff: Ein zweiter gewaltiger Ausbruch gibt der Caldera ihre heutige Form.',
        en: 'Neapolitan Yellow Tuff: a second huge eruption gives the caldera its present shape.',
      },
    },
    {
      from: -2850,
      to: -1850,
      approximate: true,
      text: {
        de: 'Die letzte lange Ausbruchsphase. Dabei entstehen unter anderem die Krater der Solfatara, des Averner Sees und von Astroni.',
        en: 'The last long eruptive period. Among others, the craters of the Solfatara, Lake Avernus and Astroni form.',
      },
    },
    {
      from: 1538,
      text: {
        de: 'Nach mehr als 3.000 Jahren Ruhe: In einer Woche wächst der Monte Nuovo. Es ist der bisher letzte Ausbruch.',
        en: 'After more than 3,000 years of rest, Monte Nuovo grows within a week. It is the most recent eruption so far.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Ein neuer Berg: Monte Nuovo 1538', en: 'A new mountain: Monte Nuovo 1538' },
    paragraphs: [
      {
        de: 'Schon Jahrzehnte vorher hob sich der Boden bei Pozzuoli um mehrere Meter. Wo vorher flaches Meer war, lag nun trockenes Land. In den Tagen vor dem Ausbruch bebte die Erde immer wieder.',
        en: 'For decades beforehand the ground near Pozzuoli had risen by several metres. Where there had been shallow sea, there was now dry land. In the days before the eruption the earth shook again and again.',
      },
      {
        de: 'Am Abend des 29. September 1538 riss nahe dem Dorf Tripergole der Boden auf. Asche, Schlamm und glühende Steine flogen in die Luft und begruben das Dorf. Innerhalb weniger Tage wuchs ein neuer Berg aus Asche und Gesteinsbrocken: der Monte Nuovo, der „neue Berg“.',
        en: 'On the evening of 29 September 1538 the ground tore open near the village of Tripergole. Ash, mud and glowing stones were thrown into the air and buried the village. Within a few days a new mountain of ash and rock fragments grew: Monte Nuovo, the “new mountain”.',
      },
      {
        de: 'Als es ruhiger wurde, stiegen Neugierige auf den neuen Berg. Bei einer späten Explosion kamen einige von ihnen ums Leben. Am 6. Oktober endete der Ausbruch. Seitdem ist kein Magma mehr an die Oberfläche gelangt.',
        en: 'When things calmed down, curious people climbed the new mountain. Some of them were killed by a late explosion. The eruption ended on 6 October. Since then no magma has reached the surface.',
      },
    ],
    note: {
      de: 'Was lernen Forschende daraus? Vor 1538 sammelte sich über lange Zeit Magma in der Tiefe, und der Boden hob sich, bevor es ausbrach. Ob die heutige Hebung ähnlich verläuft, ist offen. Deshalb wird sie genau beobachtet.',
      en: 'What do researchers learn from this? Before 1538, magma collected at depth for a long time and the ground rose before it erupted. Whether today’s uplift will follow a similar path is an open question. That is why it is watched closely.',
    },
  },
  people: [
    {
      title: { de: 'Der Säulenmarkt von Pozzuoli', en: 'The market columns of Pozzuoli' },
      text: {
        de: 'In Pozzuoli stehen die Säulen eines römischen Marktes aus dem 1. oder 2. Jahrhundert. Mehrere Meter über dem Boden haben Meeresmuscheln Löcher hineingebohrt. Der Boden muss also unter den Meeresspiegel gesunken und später wieder gestiegen sein.',
        en: 'In Pozzuoli stand the columns of a Roman market from the 1st or 2nd century. Several metres above the ground, sea molluscs have bored holes into them. So the ground must have sunk below sea level and later risen again.',
      },
    },
    {
      title: { de: 'Eine Stadt zieht um', en: 'A town on the move' },
      text: {
        de: '1970 mussten die Bewohner der Altstadt von Pozzuoli, des Rione Terra, ihre Häuser verlassen, weil der Boden sich hob und Mauern rissen. 1982 bis 1984 hob er sich erneut um fast 1,8 m, und Tausende Erdbeben erschütterten die Stadt. Zehntausende Menschen wurden umgesiedelt, viele in den neuen Ortsteil Monteruscello.',
        en: 'In 1970 the residents of Pozzuoli’s old town, the Rione Terra, had to leave their homes because the ground was rising and walls cracked. From 1982 to 1984 it rose again by almost 1.8 m and thousands of earthquakes shook the town. Tens of thousands of people were resettled, many in the new district of Monteruscello.',
      },
    },
    {
      title: { de: 'Thermen und Unterwelt', en: 'Baths and the underworld' },
      text: {
        de: 'In Baia nutzten die Römer heiße Quellen und Dampf aus dem Boden für ihre Bäder. Weil der Boden seitdem absank, liegen viele römische Ruinen der Gegend heute unter Wasser. Den nahen Averner See beschrieb der Dichter Vergil als Eingang zur Unterwelt.',
        en: 'At Baiae the Romans used hot springs and steam from the ground for their baths. Because the ground has sunk since then, many Roman ruins in the area now lie under water. The poet Virgil described nearby Lake Avernus as an entrance to the underworld.',
      },
    },
  ],
  today: {
    asOf: '2026-12-17',
    paragraphs: [
      {
        de: 'Seit 2005 hebt sich der Boden wieder. Bis Ende Oktober 2026 stieg er in Pozzuoli um rund 1,7 m. Dabei bebt die Erde oft, meist nur schwach. Das stärkste Beben dieser Phase hatte am 31. Juli 2026 die Magnitude 4,7.',
        en: 'Since 2005 the ground has been rising again. By the end of October 2026 it had risen by about 1.7 m in Pozzuoli. The earth often shakes, mostly only weakly. The strongest earthquake of this phase, on 31 July 2026, had a magnitude of 4.7.',
      },
      {
        de: 'Seit 2012 gilt die Warnstufe Gelb, die zweite von vier Stufen. Das Vesuv-Observatorium des INGV überwacht die Caldera rund um die Uhr: mit Seismometern, GPS-Stationen, Gasmessungen und Messbojen im Golf.',
        en: 'Since 2012 the alert level has been yellow, the second of four levels. INGV’s Vesuvius Observatory monitors the caldera around the clock with seismometers, GPS stations, gas measurements and buoys in the gulf.',
      },
      {
        de: 'Warum sich der Boden hebt, ist umstritten. Manche Fachleute sehen Magma in rund 4 km Tiefe als Ursache, andere vor allem heiße Gase und Wasser aus der Tiefe, die den Untergrund unter Druck setzen. Ob und wann ein Ausbruch folgt, kann niemand vorhersagen. Hinweise auf aufsteigendes Magma sehen die Behörden derzeit nicht.',
        en: 'Why the ground is rising is debated. Some experts see magma about 4 km down as the cause, others mainly hot gases and water from depth that put the underground under pressure. No one can predict whether or when an eruption will follow. The authorities currently see no signs of rising magma.',
      },
      {
        de: 'Rund 500.000 Menschen leben in der „roten Zone“, die bei einem Ausbruch geräumt würde. Die größten Gefahren sind heute Erdbeben, Schäden durch die Bodenhebung und Gase.',
        en: 'About 500,000 people live in the “red zone” that would be evacuated in an eruption. The main hazards today are earthquakes, damage from the ground uplift and gases.',
      },
    ],
    monitoring: {
      label: {
        de: 'INGV – Osservatorio Vesuviano (Vesuv-Observatorium)',
        en: 'INGV – Osservatorio Vesuviano (Vesuvius Observatory)',
      },
      url: 'https://www.ov.ingv.it/',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Pozzuoli liegt westlich von Neapel und ist mit der Vorortbahn und der Metro erreichbar.',
        en: 'Pozzuoli lies west of Naples and can be reached by suburban train and metro.',
      },
    },
    {
      title: { de: 'Sehenswert', en: 'What to see' },
      text: {
        de: 'Der römische Säulenmarkt in Pozzuoli, der Averner See, die Ausgrabungen von Cuma und Baia und der bewaldete Krater von Astroni, ein Naturschutzgebiet.',
        en: 'The Roman market columns in Pozzuoli, Lake Avernus, the excavations of Cumae and Baiae and the wooded crater of Astroni, a nature reserve.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Frühling und Herbst: angenehm warm und weniger voll als im Hochsommer.',
        en: 'Spring and autumn: pleasantly warm and less crowded than in high summer.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Heiße Böden und Gase können lebensgefährlich sein: Absperrungen nie übertreten. Ob Orte wie die Solfatara geöffnet sind, vorher beim Betreiber erfragen.',
        en: 'Hot ground and gases can be deadly: never cross barriers. Check with the operator beforehand whether places such as the Solfatara are open.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Römischer Beton', en: 'Roman concrete' },
      text: {
        de: 'Die Römer mischten Vulkanasche aus der Gegend um Baia und Pozzuoli in ihren Mörtel. Er wurde sogar unter Wasser hart. Nach Pozzuoli, lateinisch Puteoli, heißt solches Material bis heute Puzzolan.',
        en: 'The Romans mixed volcanic ash from the area around Baiae and Pozzuoli into their mortar. It even set under water. Such material is still called pozzolana after Pozzuoli, Puteoli in Latin.',
      },
    },
    {
      title: {
        de: 'Ein Ausbruch für einen ganzen Kontinent',
        en: 'An eruption for a whole continent',
      },
      text: {
        de: 'Asche des Kampanischen Ignimbrits findet man von Italien bis weit nach Osteuropa. Ob der Ausbruch das Leben der damaligen Menschen in Europa stark verändert hat, wird noch erforscht.',
        en: 'Ash from the Campanian Ignimbrite is found from Italy far into eastern Europe. Whether the eruption greatly changed the lives of people in Europe at that time is still being studied.',
      },
    },
    {
      title: { de: 'Viele Krater, ein Vulkan', en: 'Many craters, one volcano' },
      text: {
        de: 'Fast jeder Ausbruch der letzten 15.000 Jahre kam aus einem neuen Schlot. Deshalb ist die Caldera von Dutzenden kleinen Kratern und Kegeln übersät.',
        en: 'Almost every eruption of the last 15,000 years came from a new vent. That is why the caldera is dotted with dozens of small craters and cones.',
      },
    },
  ],
  bridges: [
    {
      section: 'structure',
      title: { de: 'Was ist eine Caldera?', en: 'What is a caldera?' },
      text: {
        de: 'Eine Caldera ist ein großer Kessel. Sie entsteht, wenn sich bei einem gewaltigen Ausbruch die Magmakammer leert und der Boden darüber einbricht. In den Campi Flegrei geschah das gleich zweimal.',
        en: 'A caldera is a large basin. It forms when a huge eruption empties the magma chamber and the ground above it collapses. At Campi Flegrei this happened twice.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'today',
      title: {
        de: 'Wie misst man, ob sich der Boden hebt?',
        en: 'How do you measure ground uplift?',
      },
      text: {
        de: 'GPS-Stationen bestimmen ihre Höhe auf wenige Millimeter genau. Satelliten vergleichen Radarbilder aus verschiedenen Monaten. So sehen Fachleute, wo und wie schnell sich ein Vulkan aufbläht.',
        en: 'GPS stations measure their height to within a few millimetres. Satellites compare radar images from different months. This shows experts where and how fast a volcano is swelling.',
      },
      topic: { de: 'Vulkanüberwachung', en: 'Volcano monitoring' },
    },
  ],
  sources: [
    {
      title: { de: 'Campi Flegrei (211010)', en: 'Campi Flegrei (211010)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=211010',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Campi Flegrei: Vulkan, rote Zone und Warnstufe',
        en: 'Phlegraean Fields: volcano, red zone and alert level',
      },
      publisher: {
        de: 'Dipartimento della Protezione Civile (italienischer Zivilschutz)',
        en: 'Dipartimento della Protezione Civile (Italian Civil Protection Department)',
      },
      url: 'https://rischi.protezionecivile.gov.it/en/volcanic/volcanoes-italy/phlegraean-fields/',
    },
    {
      title: { de: 'Bradyseismos: frühere Ereignisse', en: 'Bradyseism: past events' },
      publisher: {
        de: 'Dipartimento della Protezione Civile (italienischer Zivilschutz)',
        en: 'Dipartimento della Protezione Civile (Italian Civil Protection Department)',
      },
      url: 'https://rischi.protezionecivile.gov.it/en/volcanic/volcanoes-italy/phlegraen-fields/bradyseism-phlegraean-fields/past-events/',
    },
    {
      title: { de: 'Bradyseismos: die aktuelle Krise', en: 'Bradyseism: the current crisis' },
      publisher: {
        de: 'Dipartimento della Protezione Civile (italienischer Zivilschutz)',
        en: 'Dipartimento della Protezione Civile (Italian Civil Protection Department)',
      },
      url: 'https://rischi.protezionecivile.gov.it/en/volcanic/volcanoes-italy/phlegraean-fields/bradyseism-phlegraean-fields/current-crisis/',
    },
    {
      title: {
        de: 'Bollettino di Sorveglianza Campi Flegrei, August 2026',
        en: 'Bollettino di Sorveglianza Campi Flegrei, August 2026',
      },
      publisher: { de: 'INGV, Osservatorio Vesuviano', en: 'INGV, Osservatorio Vesuviano' },
      url: 'https://www.ov.ingv.it/index.php/monitoraggio-e-infrastrutture/bollettini-tutti/bollett-mensili-cf/anno-2026-3/1990-bollettino-mensile-campi-flegrei-2026-08/file',
    },
    {
      title: {
        de: 'Campi Flegrei: neues Langzeitmodell zur Entwicklung des Bradyseismos (Pressemitteilung, 12.01.2026)',
        en: 'Campi Flegrei: new long-term model of the evolution of bradyseism (press release, 12 Jan 2026)',
      },
      publisher: { de: 'INGV', en: 'INGV' },
      url: 'https://ingv.it/stampa-urp/ufficio-stampa/comunicati-stampa/campi-flegrei-presentato-un-nuovo-modello-a-lungo-termine-dell-evoluzione-del-bradisismo',
    },
    {
      title: {
        de: 'High-precision 14C and 40Ar/39Ar dating of the Campanian Ignimbrite (Y-5)',
        en: 'High-precision 14C and 40Ar/39Ar dating of the Campanian Ignimbrite (Y-5)',
      },
      publisher: {
        de: 'Giaccio, B., Hajdas, I., Isaia, R. u. a., Scientific Reports 7, 45940, 2017',
        en: 'Giaccio, B., Hajdas, I., Isaia, R. et al., Scientific Reports 7, 45940, 2017',
      },
      url: 'https://doi.org/10.1038/srep45940',
    },
    {
      title: {
        de: 'The age of the Neapolitan Yellow Tuff caldera-forming eruption (Campi Flegrei caldera – Italy)',
        en: 'The age of the Neapolitan Yellow Tuff caldera-forming eruption (Campi Flegrei caldera – Italy)',
      },
      publisher: {
        de: 'Deino, A. L., Orsi, G., de Vita, S. und Piochi, M., Journal of Volcanology and Geothermal Research 133, S. 157–170, 2004',
        en: 'Deino, A. L., Orsi, G., de Vita, S. and Piochi, M., Journal of Volcanology and Geothermal Research 133, pp. 157–170, 2004',
      },
      url: 'https://doi.org/10.1016/S0377-0273(03)00396-2',
    },
    {
      title: {
        de: 'Magma transfer at Campi Flegrei caldera (Italy) before the 1538 AD eruption',
        en: 'Magma transfer at Campi Flegrei caldera (Italy) before the 1538 AD eruption',
      },
      publisher: {
        de: 'Di Vito, M. A., Acocella, V., Aiello, G. u. a., Scientific Reports 6, 32245, 2016',
        en: 'Di Vito, M. A., Acocella, V., Aiello, G. et al., Scientific Reports 6, 32245, 2016',
      },
      url: 'https://doi.org/10.1038/srep32245',
    },
    {
      title: {
        de: 'The Campi Flegrei caldera: historical revision and new data on seismic crises, bradyseisms, the Monte Nuovo eruption and ensuing earthquakes',
        en: 'The Campi Flegrei caldera: historical revision and new data on seismic crises, bradyseisms, the Monte Nuovo eruption and ensuing earthquakes',
      },
      publisher: {
        de: 'Guidoboni, E. und Ciuccarelli, C., Bulletin of Volcanology 73, S. 655–677, 2011',
        en: 'Guidoboni, E. and Ciuccarelli, C., Bulletin of Volcanology 73, pp. 655–677, 2011',
      },
      url: 'https://doi.org/10.1007/s00445-010-0430-3',
    },
    {
      title: {
        de: 'Rapid sea-level movements and noneruptive crustal deformations in the Phlegrean Fields caldera, Italy',
        en: 'Rapid sea-level movements and noneruptive crustal deformations in the Phlegrean Fields caldera, Italy',
      },
      publisher: {
        de: 'Morhange, C., Marriner, N., Laborel, J. u. a., Geology 34, S. 93–96, 2006',
        en: 'Morhange, C., Marriner, N., Laborel, J. et al., Geology 34, pp. 93–96, 2006',
      },
      url: 'https://doi.org/10.1130/G21894.1',
    },
    {
      title: {
        de: 'Unrest episodes at Campi Flegrei: A reconstruction of vertical ground movements during 1905–2009',
        en: 'Unrest episodes at Campi Flegrei: A reconstruction of vertical ground movements during 1905–2009',
      },
      publisher: {
        de: 'Del Gaudio, C., Aquino, I., Ricciardi, G. P. u. a., Journal of Volcanology and Geothermal Research 195, S. 48–56, 2010',
        en: 'Del Gaudio, C., Aquino, I., Ricciardi, G. P. et al., Journal of Volcanology and Geothermal Research 195, pp. 48–56, 2010',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2010.05.014',
    },
    {
      title: {
        de: 'History of earthquakes and vertical ground movement in Campi Flegrei caldera, southern Italy',
        en: 'History of earthquakes and vertical ground movement in Campi Flegrei caldera, southern Italy',
      },
      publisher: {
        de: 'Dvorak, J. J. und Mastrolorenzo, G., Geological Society of America Special Paper 263, 1991 (U.S. Geological Survey)',
        en: 'Dvorak, J. J. and Mastrolorenzo, G., Geological Society of America Special Paper 263, 1991 (U.S. Geological Survey)',
      },
      url: 'https://www.usgs.gov/publications/history-earthquakes-and-vertical-ground-movement-campi-flegrei-caldera-southern-italy',
    },
    {
      title: {
        de: 'Seismic reflections reveal a massive melt layer feeding Campi Flegrei caldera',
        en: 'Seismic reflections reveal a massive melt layer feeding Campi Flegrei caldera',
      },
      publisher: {
        de: 'Zollo, A., Maercklin, N., Vassallo, M. u. a., Geophysical Research Letters 35, L12306, 2008',
        en: 'Zollo, A., Maercklin, N., Vassallo, M. et al., Geophysical Research Letters 35, L12306, 2008',
      },
      url: 'https://doi.org/10.1029/2008GL034242',
    },
    {
      title: {
        de: 'Magmas near the critical degassing pressure drive volcanic unrest towards a critical state',
        en: 'Magmas near the critical degassing pressure drive volcanic unrest towards a critical state',
      },
      publisher: {
        de: 'Chiodini, G., Paonita, A., Aiuppa, A. u. a., Nature Communications 7, 13712, 2016',
        en: 'Chiodini, G., Paonita, A., Aiuppa, A. et al., Nature Communications 7, 13712, 2016',
      },
      url: 'https://doi.org/10.1038/ncomms13712',
    },
    {
      title: {
        de: 'Cenozoic Volcanism in the Tyrrhenian Sea Region',
        en: 'Cenozoic Volcanism in the Tyrrhenian Sea Region',
      },
      publisher: {
        de: 'Peccerillo, A., Advances in Volcanology, Springer, 2017',
        en: 'Peccerillo, A., Advances in Volcanology, Springer, 2017',
      },
      url: 'https://doi.org/10.1007/978-3-319-42491-0',
    },
    {
      title: {
        de: 'Aeneis, Buch 6 (Averner See als Eingang zur Unterwelt)',
        en: 'Aeneid, book 6 (Lake Avernus as an entrance to the underworld)',
      },
      publisher: {
        de: 'Vergil; lateinischer Text: The Latin Library',
        en: 'Virgil; Latin text: The Latin Library',
      },
      url: 'https://www.thelatinlibrary.com/vergil/aen6.shtml',
    },
    {
      title: {
        de: 'Zehn Bücher über Architektur, Buch 2, Kapitel 6 (Puzzolan)',
        en: 'Ten Books on Architecture, book 2, chapter 6 (pozzolana)',
      },
      publisher: {
        de: 'Vitruv; lateinischer Text: The Latin Library',
        en: 'Vitruvius; Latin text: The Latin Library',
      },
      url: 'https://www.thelatinlibrary.com/vitruvius/vitruvius2.html',
    },
    CAMPI_FLEGREI_IMAGE_SOURCE,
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
