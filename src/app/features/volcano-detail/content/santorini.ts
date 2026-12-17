import { SANTORINI_MAP_GEO } from './santorini-map';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Santorin. Fachaussagen belegt durch die Quellen unten; geprüft von mr-blue am 17.12.2026.
 * Strittig und deshalb als ungefähr formuliert: Datierung der minoischen Eruption, Rolle beim Niedergang der Minoer.
 *
 * Offen für das Expertengremium:
 * - Datierung der minoischen Eruption (Radiokarbon um 1610–1530 v. Chr. gegenüber Archäologie)
 * - Größe der Eruption („eine der größten der letzten 10.000 Jahre“; Volumenschätzungen schwanken stark)
 * - Ausmaß der Flutwelle auf Kreta und Rolle beim Niedergang der Minoer
 * - 1650 Kolumbo: Todesopfer durch Gase (Angaben ~50–70; keine Zahl genannt)
 * - Hebung 2011/2012 „einige Zentimeter“ (Literatur ~5–14 cm)
 * - Erdbebenserie 2025 (Stand-Datum beachten; Ursache wird noch untersucht)
 * - Krakatau „ein neuer Inselvulkan wächst“ (Teileinsturz 2018)
 * - Höhe der Calderawände „bis zu rund 300 m“ (je nach Messpunkt bis ~350–400 m)
 */
export const SANTORINI: VolcanoDetailContent = {
  id: 'santorini',
  image: {
    basePath: 'images/volcanoes/santorini/header',
    width: 1600,
    height: 1065,
    alt: {
      de: 'Santorin aus der Raumstation fotografiert: ein Ring aus hellen Inseln um ein tiefblaues Becken, in der Mitte die dunklen Kameni-Inseln',
      en: 'Santorini photographed from the space station: a ring of pale islands around a deep blue basin, with the dark Kameni islands in the middle',
    },
    credit: {
      de: 'NASA Johnson Space Center, Earth Science and Remote Sensing Unit (ISS048-E-72284)',
      en: 'courtesy of the Earth Science and Remote Sensing Unit, NASA Johnson Space Center (ISS048-E-72284)',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Afrikanische Platte unter die Ägäische Platte abtaucht',
    en: 'Above the zone where the African Plate sinks beneath the Aegean Plate',
  },
  essentials: [
    {
      de: 'Santorin ist kein einzelner Berg, sondern der Rand eines riesigen, eingestürzten Vulkans.',
      en: 'Santorini is not a single mountain but the rim of a huge volcano that collapsed.',
    },
    {
      de: 'Vor rund 3.600 Jahren brach er so heftig aus, dass Asche bis nach Kreta und Kleinasien fiel.',
      en: 'About 3,600 years ago it erupted so violently that ash fell as far away as Crete and Asia Minor.',
    },
    {
      de: 'Die Mitte stürzte ein, und das Meer füllte den Kessel, die Caldera.',
      en: 'Its centre collapsed and the sea flooded the basin: the caldera.',
    },
    {
      de: 'Später wuchsen in der Mitte neue Inseln, die Kameni-Inseln. Zuletzt floss dort 1950 Lava.',
      en: 'Later, new islands grew in the middle, the Kameni islands. Lava last flowed there in 1950.',
    },
    {
      de: 'Der Vulkan ist nicht erloschen: Er wird rund um die Uhr überwacht.',
      en: 'The volcano is not extinct: it is monitored around the clock.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Südlich von Kreta bewegen sich die Afrikanische und die Ägäische Platte aufeinander zu – um wenige Zentimeter im Jahr. Dabei taucht die Afrikanische Platte unter die Ägäische ab. In über 100 km Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und das entstandene Magma steigt auf.',
        en: 'South of Crete the African and Aegean plates move towards each other – by a few centimetres a year – and the African Plate sinks beneath the Aegean Plate. More than 100 km down, the sinking rock releases water. The water makes the hot rock above it partly melt, and the resulting magma rises.',
      },
      {
        de: 'So entstand quer durch die südliche Ägäis eine Kette von Vulkanen, der Südägäische Vulkanbogen. Santorin ist sein aktivster Vulkan.',
        en: 'This created a chain of volcanoes across the southern Aegean, the South Aegean Volcanic Arc. Santorini is its most active volcano.',
      },
    ],
    map: {
      geo: SANTORINI_MAP_GEO,
      volcanoes: [
        { id: 'methana', name: { de: 'Methana', en: 'Methana' }, labelOffset: [10, -8] },
        { id: 'milos', name: { de: 'Milos', en: 'Milos' }, labelOffset: [-10, 20], labelAnchor: 'end' },
        { id: 'santorini', name: { de: 'Santorin', en: 'Santorini' }, main: true, labelOffset: [18, 22] },
        { id: 'nisyros', name: { de: 'Nisyros', en: 'Nisyros' }, labelOffset: [10, 18] },
      ],
      motion: {
        from: [476, 468],
        to: [462, 424],
        label: { x: 488, y: 462, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true },
      },
      labels: [
        { x: 96, y: 132, text: { de: 'Griechenland', en: 'Greece' }, tone: 'land' },
        { x: 560, y: 132, text: { de: 'Türkei', en: 'Türkiye' }, tone: 'land', anchor: 'middle' },
        { x: 330, y: 312, text: { de: 'Kreta', en: 'Crete' }, tone: 'land', anchor: 'middle' },
        { x: 420, y: 170, text: { de: 'Ägäische Platte', en: 'Aegean Plate' }, tone: 'plate', anchor: 'middle' },
        { x: 120, y: 420, text: { de: 'Afrikanische Platte', en: 'African Plate' }, tone: 'plate' },
      ],
      caption: {
        de: 'Die Afrikanische Platte taucht südlich von Kreta nach Norden unter die Ägäische Platte ab. Darüber liegt der Vulkanbogen mit Santorin.',
        en: 'South of Crete the African Plate sinks northwards beneath the Aegean Plate. The volcanic arc with Santorini lies above it.',
      },
    },
  },
  structure: {
    viewBox: '0 0 960 440',
    seaLevelY: 170,
    title: {
      de: 'Querschnitt durch Santorin von West nach Ost',
      en: 'Cross-section through Santorini from west to east',
    },
    ground:
      'M0 250L60 232L120 200L150 170L215 140L300 116L312 128L322 170L330 230L340 300L360 318L680 318L690 260L698 170L705 112L714 92L760 98L820 112L880 148L912 170L940 196L960 210V440H0Z',
    conduit: 'M492 372C495 340 496 280 499 150L503 150C506 280 505 340 508 372Z',
    parts: [
      {
        id: 'magma',
        label: { de: 'Magmakammer', en: 'Magma chamber' },
        text: {
          de: 'In wenigen Kilometern Tiefe sammelt sich geschmolzenes Gestein. Strömt neues Magma nach, hebt sich der Boden ein wenig – so geschah es 2011 und 2012.',
          en: 'Molten rock collects a few kilometres below the surface. When fresh magma flows in, the ground rises a little – as it did in 2011 and 2012.',
        },
        shape: { d: 'M330 398A170 30 0 1 0 670 398A170 30 0 1 0 330 398Z', material: 'magma' },
        marker: [500, 398],
      },
      {
        id: 'caldera',
        label: { de: 'Caldera', en: 'Caldera' },
        text: {
          de: 'Seine heutige Form bekam der Kessel, als bei der minoischen Eruption die Decke über der leer gewordenen Magmakammer einbrach. Sein Boden liegt bis zu rund 400 m unter dem Meeresspiegel.',
          en: 'The basin got its present shape when the roof above the emptied magma chamber collapsed during the Minoan eruption. Its floor lies up to about 400 m below sea level.',
        },
        shape: { d: 'M322 170L330 230L340 300L360 318L680 318L690 260L698 170Z', material: 'water' },
        marker: [628, 268],
      },
      {
        id: 'wall',
        label: { de: 'Calderawand', en: 'Caldera wall' },
        text: {
          de: 'Steilwände, die bis zu rund 300 m aus dem Meer ragen. In ihren bunten Schichten aus Lava, Asche und Bims liest man die Geschichte vieler Ausbrüche.',
          en: 'Cliffs rising up to about 300 m out of the sea. Their colourful layers of lava, ash and pumice record the story of many eruptions.',
        },
        shape: {
          d: 'M70 226L120 200L150 170L215 140L300 116L312 128L322 170L330 230L340 300C290 330 160 300 70 226Z M686 300L690 260L698 170L705 112L714 92L760 98L820 112L880 148L912 170L948 200C880 262 770 322 686 300Z',
          material: 'strata',
        },
        marker: [236, 196],
      },
      {
        id: 'kameni',
        label: { de: 'Kameni-Inseln', en: 'Kameni islands' },
        text: {
          de: 'Seit 197 v. Chr. sind in der Mitte der Caldera neue Inseln aus Lava gewachsen. Nea Kameni entstand ab 1707 und war 1950 zuletzt aktiv.',
          en: 'Since 197 BCE new islands of lava have grown in the middle of the caldera. Nea Kameni began to form in 1707 and was last active in 1950.',
        },
        shape: {
          d: 'M412 318L440 272L462 214L474 182L486 158L500 146L514 152L526 168L538 196L556 250L590 318Z',
          material: 'lava',
        },
        marker: [462, 272],
      },
      {
        id: 'sea',
        label: { de: 'Meer', en: 'Sea' },
        text: {
          de: 'Nach dem Einsturz strömte das Meer in den Kessel. Deshalb ist Santorin heute ein Ring aus Inseln.',
          en: 'After the collapse the sea poured into the basin. That is why Santorini is a ring of islands today.',
        },
        shape: { d: 'M0 170L150 170L120 200L60 232L0 250Z M912 170L960 170L960 210L940 196Z', material: 'water' },
        marker: [52, 196],
      },
    ],
    labels: [
      { x: 20, y: 34, text: { de: 'West · Therasia', en: 'West · Therasia' }, tone: 'land' },
      { x: 940, y: 34, text: { de: 'Ost · Thira', en: 'East · Thira' }, tone: 'land', anchor: 'end' },
      { x: 20, y: 160, text: { de: 'Meeresspiegel', en: 'Sea level' }, tone: 'muted' },
      {
        x: 940,
        y: 428,
        text: { de: 'Höhen stark überhöht, nicht maßstabsgetreu', en: 'Heights strongly exaggerated, not to scale' },
        tone: 'muted',
        anchor: 'end',
        small: true,
      },
    ],
  },
  timeline: [
    {
      from: -1600,
      approximate: true,
      text: {
        de: 'Minoische Eruption: Der Vulkan bricht gewaltig aus, die Mitte stürzt ein, die Caldera erhält ihre heutige Form.',
        en: 'Minoan eruption: the volcano erupts violently, its centre collapses and the caldera takes on its present shape.',
      },
    },
    {
      from: -197,
      text: {
        de: 'Eine erste neue Insel taucht in der Caldera aus dem Meer auf.',
        en: 'A first new island rises out of the sea inside the caldera.',
      },
    },
    {
      from: 726,
      text: {
        de: 'Heftiger Ausbruch bei Palea Kameni; Bims treibt bis an die Küsten Kleinasiens.',
        en: 'Violent eruption at Palea Kameni; pumice drifts as far as the coasts of Asia Minor.',
      },
    },
    {
      from: 1570,
      to: 1573,
      text: { de: 'Die kleine Insel Mikri Kameni entsteht.', en: 'The small island of Mikri Kameni forms.' },
    },
    {
      from: 1650,
      text: {
        de: 'Ausbruch des Unterwasservulkans Kolumbo nordöstlich von Santorin; giftige Gase fordern Todesopfer auf der Insel.',
        en: 'Eruption of the underwater volcano Kolumbo north-east of Santorini; toxic gases kill people on the island.',
      },
    },
    {
      from: 1707,
      to: 1711,
      text: { de: 'Nea Kameni wächst aus dem Meer.', en: 'Nea Kameni grows out of the sea.' },
    },
    {
      from: 1866,
      to: 1870,
      text: { de: 'Lavaströme vergrößern Nea Kameni.', en: 'Lava flows enlarge Nea Kameni.' },
    },
    {
      from: 1925,
      to: 1928,
      text: {
        de: 'Nea Kameni und Mikri Kameni wachsen zu einer Insel zusammen.',
        en: 'Nea Kameni and Mikri Kameni grow together into one island.',
      },
    },
    {
      from: 1939,
      to: 1941,
      text: {
        de: 'Letzte große Ausbruchsphase auf Nea Kameni mit mehreren neuen Lavadomen.',
        en: 'The last major eruptive phase on Nea Kameni, with several new lava domes.',
      },
    },
    {
      from: 1950,
      text: {
        de: 'Letzter Ausbruch: ein kleiner Lavadom auf Nea Kameni.',
        en: 'Most recent eruption: a small lava dome on Nea Kameni.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Die minoische Eruption', en: 'The Minoan eruption' },
    paragraphs: [
      {
        de: 'Zuerst bebte die Erde. Die Menschen der Stadt Akrotiri packten ihre Sachen und flohen – in den verschütteten Häusern haben Archäologen bis heute kaum Spuren von Opfern gefunden.',
        en: 'First the ground shook. The people of the town of Akrotiri packed up and fled – archaeologists have found hardly any trace of victims in the buried houses.',
      },
      {
        de: 'Dann riss der Berg auf. Eine Säule aus Bims und Asche stieg Dutzende Kilometer hoch in den Himmel. Glühende Lawinen aus Gas und Gestein rasten die Hänge hinab und begruben die Insel unter vielen Metern Asche. Als die Magmakammer leer war, brach ihre Decke ein, und das Meer strömte in den neuen Kessel.',
        en: 'Then the mountain tore open. A column of pumice and ash rose tens of kilometres into the sky. Glowing avalanches of gas and rock raced down the slopes and buried the island under many metres of ash. Once the magma chamber had emptied, its roof collapsed and the sea poured into the new basin.',
      },
      {
        de: 'Flutwellen trafen die Küsten Kretas, und Asche fiel bis nach Kleinasien. Es war einer der größten Vulkanausbrüche der letzten 10.000 Jahre.',
        en: 'Tsunami waves struck the coasts of Crete, and ash fell as far away as Asia Minor. It was one of the largest volcanic eruptions of the last 10,000 years.',
      },
    ],
    note: {
      de: 'Wann genau? Messungen mit der Radiokarbonmethode deuten auf die Zeit um 1600 v. Chr., archäologische Funde eher auf ein etwas späteres Datum. Die Forschung ist sich bis heute nicht einig.',
      en: 'When exactly? Radiocarbon dating points to around 1600 BCE, archaeological finds rather to a somewhat later date. Researchers still disagree.',
    },
  },
  people: [
    {
      title: { de: 'Ein Pompeji der Bronzezeit', en: 'A Bronze Age Pompeii' },
      text: {
        de: 'Die Asche konservierte die Stadt Akrotiri mit mehrstöckigen Häusern und farbigen Wandbildern. Heute kann man die Ausgrabung besuchen.',
        en: 'The ash preserved the town of Akrotiri with its multi-storey houses and colourful wall paintings. Today you can visit the excavation.',
      },
    },
    {
      title: { de: 'Die Minoer auf Kreta', en: 'The Minoans on Crete' },
      text: {
        de: 'Flutwellen und Asche trafen auch die minoische Kultur auf Kreta. Ob der Ausbruch zu ihrem Niedergang beitrug, ist umstritten.',
        en: 'Tsunamis and ash also hit the Minoan civilisation on Crete. Whether the eruption contributed to its decline is disputed.',
      },
    },
    {
      title: { de: 'Leben auf Bims', en: 'Living on pumice' },
      text: {
        de: 'Der poröse Vulkanboden hält Feuchtigkeit aus Tau und Nebel. Darauf wachsen Wein, Tomaten und die gelbe Fava-Hülsenfrucht, obwohl es im Sommer kaum regnet.',
        en: 'The porous volcanic soil holds moisture from dew and mist. Grapes, tomatoes and yellow fava (a local pulse similar to split peas) grow on it, even though it hardly rains in summer.',
      },
    },
  ],
  today: {
    asOf: '2026-12-17',
    paragraphs: [
      {
        de: 'Seismometer, GPS-Stationen und Gasmessungen überwachen den Vulkan rund um die Uhr. 2011 und 2012 hob sich der Boden der Caldera um einige Zentimeter, weil frisches Magma in die Tiefe nachströmte – ein Ausbruch folgte nicht.',
        en: 'Seismometers, GPS stations and gas measurements monitor the volcano around the clock. In 2011 and 2012 the caldera floor rose by a few centimetres as fresh magma flowed in at depth – no eruption followed.',
      },
      {
        de: 'Anfang 2025 erschütterten Tausende Erdbeben das Meer zwischen Santorin und der Nachbarinsel Amorgos. Viele Bewohner und Gäste verließen die Insel damals vorübergehend.',
        en: 'In early 2025 thousands of earthquakes shook the sea between Santorini and the neighbouring island of Amorgos. Many residents and visitors left the island for a while.',
      },
      {
        de: 'Die wichtigsten Gefahren sind Erdbeben, Steinschlag und Hangrutsche an den Calderawänden sowie – bei einem neuen Ausbruch – Asche und Gase in der Nähe der Kameni-Inseln oder des Unterwasservulkans Kolumbo. Auch Flutwellen sind möglich.',
        en: 'The main hazards are earthquakes, rockfalls and landslides on the caldera walls and – in a new eruption – ash and gases near the Kameni islands or the underwater volcano Kolumbo. Tsunamis are also possible.',
      },
    ],
    monitoring: {
      label: {
        de: 'Institut zur Erforschung und Überwachung des Santorin-Vulkans (ISMOSAV)',
        en: 'Institute for the Study and Monitoring of the Santorini Volcano (ISMOSAV)',
      },
      url: 'https://www.ismosav.gr/',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Mit der Fähre, etwa von Piräus oder Kreta, oder mit dem Flugzeug. Zur Vulkaninsel Nea Kameni fahren Ausflugsboote.',
        en: 'By ferry, for example from Piraeus or Crete, or by plane. Excursion boats go to the volcanic island of Nea Kameni.',
      },
    },
    {
      title: { de: 'Wandern', en: 'Hiking' },
      text: {
        de: 'Auf Nea Kameni führt ein Pfad bis zum Krater. Auf der Hauptinsel verläuft ein Wanderweg am Calderarand von Fira nach Oia.',
        en: 'On Nea Kameni a path leads up to the crater. On the main island a trail runs along the caldera rim from Fira to Oia.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Frühling und Herbst: warm, aber nicht zu heiß, und weniger voll als im Hochsommer.',
        en: 'Spring and autumn: warm but not too hot, and less crowded than in high summer.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Wasser und Sonnenschutz mitnehmen, Abstand zu den Klippen halten und Sperrungen beachten.',
        en: 'Bring water and sun protection, keep away from cliff edges and respect closures.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Atlantis?', en: 'Atlantis?' },
      text: {
        de: 'Manche sehen im Untergang von Santorin ein mögliches Vorbild für Platons Sage von Atlantis. Beweisen lässt sich das nicht.',
        en: 'Some see the destruction of Santorini as a possible model for Plato’s legend of Atlantis. It cannot be proven.',
      },
    },
    {
      title: { de: 'Weinkörbe', en: 'Vine baskets' },
      text: {
        de: 'Viele Reben werden hier zu flachen Körben gewickelt, die am Boden liegen. So schützen sie die Trauben vor Wind und Sonne.',
        en: 'Many vines here are coiled into low baskets lying on the ground. This protects the grapes from wind and sun.',
      },
    },
    {
      title: { de: 'Schwarz, rot und weiß', en: 'Black, red and white' },
      text: {
        de: 'Es gibt schwarze, rote und weiße Strände – je nachdem, welche Lava- und Ascheschicht das Meer dort freilegt.',
        en: 'There are black, red and white beaches – depending on which layer of lava or ash the sea exposes there.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Viele explosive Vulkane der Erde liegen über solchen Zonen – Santorin ist ein Beispiel dafür.',
        en: 'When one plate sinks beneath another, this is called subduction. Many explosive volcanoes on Earth sit above such zones – Santorini is one example.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist eine Caldera?', en: 'What is a caldera?' },
      text: {
        de: 'Eine Caldera ist ein großer Kessel. Sie entsteht, wenn sich bei einem gewaltigen Ausbruch die Magmakammer leert und der Vulkan darüber einbricht. Santorin zeigt das besonders deutlich, weil das Meer den Kessel gefüllt hat.',
        en: 'A caldera is a large basin. It forms when a huge eruption empties the magma chamber and the volcano above it collapses. Santorini shows this especially clearly because the sea has filled the basin.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
  ],
  sources: [
    {
      title: { de: 'Santorini (212040)', en: 'Santorini (212040)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=212040',
    },
    {
      title: { de: 'Santorini Volcano and Its Plumbing System', en: 'Santorini Volcano and Its Plumbing System' },
      publisher: {
        de: 'Druitt, T. H., Pyle, D. M. und Mather, T. A., Elements 15 (3), S. 177–184, 2019',
        en: 'Druitt, T. H., Pyle, D. M. and Mather, T. A., Elements 15 (3), pp. 177–184, 2019',
      },
      url: 'https://doi.org/10.2138/gselements.15.3.177',
    },
    {
      title: {
        de: 'Überwachung des Santorin-Vulkans',
        en: 'Monitoring of the Santorini volcano',
      },
      publisher: {
        de: 'Institute for the Study and Monitoring of the Santorini Volcano (ISMOSAV)',
        en: 'Institute for the Study and Monitoring of the Santorini Volcano (ISMOSAV)',
      },
      url: 'https://www.ismosav.gr/',
    },
    {
      title: {
        de: 'Kopfbild: Santorin, fotografiert von der ISS am 3. September 2016 (ISS048-E-72284)',
        en: 'Header image: Santorini, photographed from the ISS on 3 September 2016 (ISS048-E-72284)',
      },
      publisher: {
        de: 'NASA, Earth Science and Remote Sensing Unit, Johnson Space Center',
        en: 'NASA, Earth Science and Remote Sensing Unit, Johnson Space Center',
      },
      url: 'https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?mission=ISS048&roll=E&frame=72284',
      license: {
        de: 'gemeinfrei in den USA, frei verwendbar nach den Nutzungsbedingungen der NASA',
        en: 'public domain in the US, free to use under NASA’s terms of use',
      },
    },
    {
      title: { de: 'Kartengrundlage der Mini-Karte: Natural Earth', en: 'Base map of the mini map: Natural Earth' },
      publisher: { de: 'Natural Earth', en: 'Natural Earth' },
      url: 'https://www.naturalearthdata.com/',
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
      license: { de: 'ODC-BY 1.0', en: 'ODC-BY 1.0' },
    },
    {
      title: { de: 'Querschnitt', en: 'Cross-section' },
      publisher: { de: 'Eigene Illustration, Inside Earth', en: 'Own illustration, Inside Earth' },
    },
  ],
  lastChecked: '2026-12-17',
};
