import { POPOCATEPETL_IMAGE, POPOCATEPETL_IMAGE_SOURCE } from './popocatepetl-image';
import { POPOCATEPETL_MAP_GEO } from './popocatepetl-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Popocatépetl. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026, geprüft von
 * mr-blue am 19.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Entfernung nach Mexiko-Stadt: GVP 70 km, USGS 2000 60 km → „rund 70 km“ nach GVP.
 * - Menschen im Umkreis von 100 km: Fachliteratur „über 20 Millionen“, CENAPRED laut Presse 25 Millionen → „über 20“.
 * - Zahl der Lavadome: „mindestens 38“ (1996–2015, Mendoza-Rosas u. a. 2017); andere Zählungen über 40.
 * - Datierung des letzten plinianischen Ausbruchs: GVP 823, Siebe u. a. 1996 laut Eos 822–823 → „um 823“.
 * - Rolle der Schlammströme beim Niedergang von Cholula: nur „vermutlich“ (Eos 2024).
 * - Beste Reisezeit (Trocken- und Regenzeit): kein Beleg einer Überwachungsstelle gefunden; nur allgemein formuliert.
 * - Aktuelle Warnstufe des Semáforo de Alerta Volcánica bewusst nicht genannt (ändert sich schnell); Sperrradius 12 km
 *   mit Stand-Datum.
 */
export const POPOCATEPETL: VolcanoDetailContent = {
  id: 'popocatepetl',
  image: {
    ...POPOCATEPETL_IMAGE,
    alt: {
      de: 'Der kahle, kegelförmige Popocatépetl im Abendlicht; vom Gipfel zieht eine hellbraune Wolke aus Dampf und Asche nach links über den Himmel',
      en: 'The bare, cone-shaped Popocatépetl in evening light; a light brown cloud of steam and ash drifts from the summit to the left across the sky',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Cocos-Platte unter die Nordamerikanische Platte abtaucht',
    en: 'Above the zone where the Cocos Plate sinks beneath the North American Plate',
  },
  essentials: [
    {
      de: 'Der Popocatépetl ist mit 5.393 m der zweithöchste Vulkan Nordamerikas.',
      en: 'At 5,393 m, Popocatépetl is the second-highest volcano in North America.',
    },
    {
      de: 'Sein Name kommt aus dem Nahuatl und bedeutet „rauchender Berg“. Viele nennen ihn liebevoll „Don Goyo“.',
      en: 'Its name comes from Nahuatl and means “smoking mountain”. Many people affectionately call it “Don Goyo”.',
    },
    {
      de: 'Rund 70 km nordwestlich liegt Mexiko-Stadt. Im Umkreis von 100 km leben über 20 Millionen Menschen.',
      en: 'Mexico City lies about 70 km to the north-west. More than 20 million people live within 100 km.',
    },
    {
      de: 'Nach fast 70 Jahren Ruhe erwachte er im Dezember 1994. Seit 2005 hält sein Ausbruch an.',
      en: 'After almost 70 years of rest it woke up in December 1994. It has been erupting since 2005.',
    },
    {
      de: 'Im Krater wachsen immer wieder Lavadome, die Explosionen später zerstören.',
      en: 'Lava domes grow in the crater again and again, and explosions later destroy them.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Vor der Pazifikküste Mexikos taucht die Cocos-Platte nach Norden unter die Nordamerikanische Platte ab. Das abtauchende Gestein bringt Wasser in die Tiefe. Dort lässt es das heiße Gestein darüber teilweise schmelzen, und Magma steigt auf.',
        en: 'Off Mexico’s Pacific coast the Cocos Plate sinks northwards beneath the North American Plate. The sinking rock carries water down into the depths. There it makes the hot rock above it partly melt, and magma rises.',
      },
      {
        de: 'Unter Zentralmexiko gleitet die Cocos-Platte zunächst rund 250 km weit fast waagerecht unter der Erdkruste entlang. Erst nahe Mexiko-Stadt taucht sie steil in den Erdmantel. Deshalb liegen die Vulkane hier weit im Landesinneren: im Transmexikanischen Vulkangürtel, der quer durch das Land vom Pazifik bis zum Golf von Mexiko reicht.',
        en: 'Beneath central Mexico the Cocos Plate first slides almost horizontally under the crust for about 250 km. Only near Mexico City does it plunge steeply into the mantle. That is why the volcanoes here lie far inland: in the Trans-Mexican Volcanic Belt, which crosses the country from the Pacific to the Gulf of Mexico.',
      },
      {
        de: 'Der Popocatépetl selbst ist der jüngste von mehreren Vulkanen an dieser Stelle. Mindestens drei ältere Kegel sind in der Eiszeit abgerutscht. Der heutige Kegel wuchs südlich eines älteren Vulkans, des El Fraile.',
        en: 'Popocatépetl itself is the youngest of several volcanoes at this spot. At least three older cones collapsed during the ice age. Today’s cone grew south of an older volcano, El Fraile.',
      },
    ],
    map: {
      geo: POPOCATEPETL_MAP_GEO,
      volcanoes: [
        { id: 'colima', name: { de: 'Colima', en: 'Colima' }, labelOffset: [10, -6] },
        {
          id: 'toluca-nevado-de',
          name: { de: 'Nevado de Toluca', en: 'Nevado de Toluca' },
          labelOffset: [-10, -8],
          labelAnchor: 'end',
        },
        {
          id: 'iztaccihuatl',
          name: { de: 'Iztaccíhuatl', en: 'Iztaccíhuatl' },
          labelOffset: [8, -10],
        },
        {
          id: 'popocatepetl',
          name: { de: 'Popocatépetl', en: 'Popocatépetl' },
          main: true,
          labelOffset: [8, 28],
        },
        {
          id: 'orizaba-pico-de',
          name: { de: 'Pico de Orizaba', en: 'Pico de Orizaba' },
          labelOffset: [10, -8],
        },
      ],
      motion: {
        from: [250, 448],
        to: [270, 406],
        label: {
          x: 282,
          y: 446,
          text: { de: 'Plattenbewegung', en: 'Plate motion' },
          tone: 'plate',
          small: true,
        },
      },
      labels: [
        { x: 230, y: 70, text: { de: 'Mexiko', en: 'Mexico' }, tone: 'land', anchor: 'middle' },
        {
          x: 632,
          y: 60,
          text: { de: 'Golf von Mexiko', en: 'Gulf of Mexico' },
          tone: 'muted',
          anchor: 'end',
          small: true,
        },
        { x: 120, y: 330, text: { de: 'Pazifik', en: 'Pacific' }, tone: 'muted' },
        {
          x: 200,
          y: 128,
          text: { de: 'Transmexikanischer Vulkangürtel', en: 'Trans-Mexican Volcanic Belt' },
          tone: 'arc',
          small: true,
        },
        {
          x: 20,
          y: 30,
          text: { de: 'Nordamerikanische Platte', en: 'North American Plate' },
          tone: 'plate',
        },
        { x: 470, y: 466, text: { de: 'Cocos-Platte', en: 'Cocos Plate' }, tone: 'plate' },
      ],
      caption: {
        de: 'Die Cocos-Platte taucht vor der Pazifikküste nach Norden unter die Nordamerikanische Platte ab (Linie mit Zacken). Der Transmexikanische Vulkangürtel liegt weit im Landesinneren und schräg zum Graben, weil die Platte unter Zentralmexiko zunächst fast waagerecht unter der Kruste entlanggleitet.',
        en: 'Off the Pacific coast the Cocos Plate sinks northwards beneath the North American Plate (line with teeth). The Trans-Mexican Volcanic Belt lies far inland and at an angle to the trench, because beneath central Mexico the plate first slides almost horizontally under the crust.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Popocatépetl von West nach Ost',
      en: 'Cross-section through Popocatépetl from west to east',
    },
    height: 1.0,
    craterWidth: 1.3,
    sides: {
      west: { de: 'West · Mexiko-Stadt', en: 'West · Mexico City' },
      east: { de: 'Ost · Puebla', en: 'East · Puebla' },
    },
    overrides: {
      conduit: {
        text: {
          de: 'Seit 1996 steigt immer wieder zähes Magma durch den Schlot in den Krater auf. Dabei entweicht viel Gas.',
          en: 'Since 1996 sticky magma has risen through the conduit into the crater again and again. A lot of gas escapes as it does.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Ein Krater mit steilen Wänden, rund 400 mal 600 m groß. Explosionen schleudern immer wieder glühende Gesteinsbrocken heraus.',
          en: 'A crater with steep walls, about 400 by 600 m across. Explosions repeatedly hurl out glowing chunks of rock.',
        },
        marker: [418, 66],
      },
      layers: {
        text: {
          de: 'Der Kegel ist aus Lagen von Lava, Asche und Bims gewachsen. An der Nordwestflanke ragt der Ventorrillo auf, der Rest eines älteren Vulkans.',
          en: 'The cone grew from layers of lava, ash and pumice. On the north-west flank rises the Ventorrillo, the remnant of an older volcano.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'dome',
          label: { de: 'Lavadom im Krater', en: 'Lava dome in the crater' },
          text: {
            de: 'Seit 1996 quillt immer wieder zähe Lava in den Krater und türmt sich zu einem Dom auf. Explosionen zerstören ihn, dann wächst der nächste. Von 1996 bis 2015 waren es mindestens 38 Lavadome.',
            en: 'Since 1996 sticky lava has repeatedly squeezed into the crater and piled up into a dome. Explosions destroy it, and then the next one grows. From 1996 to 2015 there were at least 38 lava domes.',
          },
          shape: { d: 'M466 80C470 70 490 70 494 80Z', material: 'lava' },
          marker: [482, 58],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -200,
      approximate: true,
      text: {
        de: 'Einer von drei gewaltigen Ausbrüchen seit der Mitte der Nacheiszeit. Glühende Lawinen und große Schlammströme ergießen sich in die Becken am Fuß des Vulkans.',
        en: 'One of three huge eruptions since the middle of the post-glacial period. Glowing avalanches and large mudflows pour into the basins at the foot of the volcano.',
      },
    },
    {
      from: 823,
      approximate: true,
      text: {
        de: 'Der bisher letzte dieser großen Ausbrüche. Seine Schlammströme trugen vermutlich zum Niedergang der Stadt Cholula bei.',
        en: 'The most recent of these large eruptions so far. Its mudflows probably contributed to the decline of the city of Cholula.',
      },
    },
    {
      from: 1345,
      to: 1347,
      text: {
        de: 'Ein Ausbruch aus der Zeit vor der Ankunft der Spanier. Schon damals hielten die Azteken Ausbrüche in ihren Bilderhandschriften fest.',
        en: 'An eruption from the time before the Spanish arrived. Even then the Aztecs recorded eruptions in their picture manuscripts.',
      },
    },
    {
      from: 1519,
      to: 1523,
      text: {
        de: 'Ausbruch in den Jahren, in denen die Spanier das Aztekenreich erobern.',
        en: 'An eruption in the years when the Spanish conquer the Aztec Empire.',
      },
    },
    {
      from: 1919,
      to: 1927,
      text: {
        de: 'Mehrere kleine Ausbrüche. Danach ruht der Vulkan fast 70 Jahre lang.',
        en: 'Several small eruptions. Afterwards the volcano rests for almost 70 years.',
      },
    },
    {
      from: 1994,
      text: {
        de: 'Am 21. Dezember erwacht der Vulkan mit einer Aschewolke. Die Überwachung wird ausgebaut.',
        en: 'On 21 December the volcano wakes up with an ash cloud. Monitoring is expanded.',
      },
    },
    {
      from: 1996,
      text: {
        de: 'Im Krater wächst der erste Lavadom. Bei einer Explosion sterben fünf Bergsteiger nahe dem Gipfel.',
        en: 'The first lava dome grows in the crater. Five climbers die near the summit in an explosion.',
      },
    },
    {
      from: 2000,
      text: {
        de: 'Am 18. Dezember der stärkste Ausbruch seit rund 1.200 Jahren. Über 56.000 Menschen aus 40 Dörfern verlassen ihre Häuser.',
        en: 'On 18 December the strongest eruption in about 1,200 years. More than 56,000 people from 40 villages leave their homes.',
      },
    },
    {
      from: 2005,
      text: {
        de: 'Im Januar beginnt die Ausbruchsphase, die bis heute andauert (Stand Dezember 2026).',
        en: 'In January the eruptive phase begins that continues to this day (as of December 2026).',
      },
    },
    {
      from: 2023,
      text: {
        de: 'Der Vulkan stößt viel Asche aus. Schulen bleiben geschlossen, die Flughäfen von Mexiko-Stadt und Puebla schließen zeitweise.',
        en: 'The volcano emits a lot of ash. Schools stay closed and the airports of Mexico City and Puebla close for a time.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Das Erwachen von „Don Goyo“', en: 'The awakening of “Don Goyo”' },
    paragraphs: [
      {
        de: 'Fast 70 Jahre lang war der Popocatépetl ruhig. Doch 1993 nahmen die Erdbeben unter dem Berg und die Dampfaustritte im Krater deutlich zu. Ab Anfang 1994 maßen Fachleute regelmäßig die Gase, die aus dem Krater strömten, darunter Schwefeldioxid.',
        en: 'For almost 70 years Popocatépetl was quiet. But in 1993 the earthquakes beneath the mountain and the steam emissions in the crater increased markedly. From early 1994 scientists regularly measured the gases streaming from the crater, including sulphur dioxide.',
      },
      {
        de: 'Am 21. Dezember 1994 erwachte der Vulkan mit einer kleinen Explosion, und Asche stieg auf. In Rekordzeit entstand die erste Gefahrenkarte. Sie zeigt, wohin glühende Lawinen, Gesteinsbrocken und Schlammströme gelangen können. Anfang 1996 wuchs im Krater der erste Lavadom.',
        en: 'On 21 December 1994 the volcano woke up with a small explosion, and ash rose into the air. The first hazard map was produced in record time. It shows where glowing avalanches, rock fragments and mudflows can reach. In early 1996 the first lava dome grew in the crater.',
      },
      {
        de: 'Die Vorbereitung zahlte sich aus. Im Dezember 2000 nahm die Aktivität stark zu. Am 18. Dezember brach der Vulkan so heftig aus wie seit rund 1.200 Jahren nicht mehr. Über 56.000 Menschen aus den Dörfern im Umkreis von 12 km waren da schon auf dem Weg in Sicherheit.',
        en: 'The preparation paid off. In December 2000 activity increased sharply. On 18 December the volcano erupted more violently than at any time in about 1,200 years. More than 56,000 people from the villages within 12 km were already on their way to safety.',
      },
    ],
    note: {
      de: 'Leicht war die Entscheidung nicht: Viele Bewohner zögerten zu gehen, weil sie um ihre Felder und Tiere fürchteten.',
      en: 'The decision was not easy: many residents hesitated to leave because they feared for their fields and animals.',
    },
  },
  people: [
    {
      title: { de: 'Millionen Nachbarn', en: 'Millions of neighbours' },
      text: {
        de: 'Im Umkreis von 100 km um den Krater leben über 20 Millionen Menschen, in Mexiko-Stadt, Puebla und vielen kleineren Orten. Kaum ein aktiver Vulkan hat so viele Nachbarn.',
        en: 'More than 20 million people live within 100 km of the crater, in Mexico City, Puebla and many smaller places. Hardly any active volcano has so many neighbours.',
      },
    },
    {
      title: { de: 'Klöster am Vulkan', en: 'Monasteries on the volcano' },
      text: {
        de: 'An den Hängen stehen Klöster aus dem 16. Jahrhundert, die zu den ersten in Amerika gehören. Sie zählen seit 1994 zum Welterbe der UNESCO.',
        en: 'Monasteries from the 16th century, among the first in the Americas, stand on the slopes. They have been a UNESCO World Heritage Site since 1994.',
      },
    },
    {
      title: { de: 'Asche über den Städten', en: 'Ash over the cities' },
      text: {
        de: 'Asche aus dem Krater kann bis in die großen Städte treiben. 2023 fielen deshalb Schulstunden aus, und die Flughäfen von Mexiko-Stadt und Puebla stellten zeitweise den Betrieb ein.',
        en: 'Ash from the crater can drift as far as the big cities. In 2023 school lessons were cancelled for this reason, and the airports of Mexico City and Puebla were shut for a time.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Der Popocatépetl bricht weiter aus. Das Nationale Zentrum für Katastrophenschutz (CENAPRED) überwacht ihn rund um die Uhr und veröffentlicht jeden Tag einen Bericht. Am 17. Dezember 2026 zählte es zum Beispiel 27 kleinere Ausstöße von Dampf, Gas und etwas Asche.',
        en: 'Popocatépetl continues to erupt. Mexico’s National Centre for Disaster Prevention (CENAPRED) monitors it around the clock and publishes a report every day. On 17 December 2026, for example, it counted 27 smaller emissions of steam, gas and some ash.',
      },
      {
        de: 'Am Krater drohen giftige Gase, glühende Gesteinsbrocken und glühende Lawinen. CENAPRED rät deshalb dringend, 12 km Abstand vom Krater zu halten. Bei Starkregen können in den Schluchten Schlamm- und Schuttströme entstehen. Asche kann weit entfernte Städte erreichen.',
        en: 'Near the crater there is a danger of toxic gases, glowing rock fragments and glowing avalanches. CENAPRED therefore strongly advises people to stay 12 km away from the crater. Heavy rain can trigger mud and debris flows in the ravines. Ash can reach distant cities.',
      },
      {
        de: 'Wie sich der Ausbruch weiter entwickelt, kann niemand vorhersagen. Die aktuelle Warnstufe und Hinweise veröffentlicht CENAPRED.',
        en: 'No one can predict how the eruption will develop. CENAPRED publishes the current alert level and advice.',
      },
    ],
    monitoring: {
      label: {
        de: 'CENAPRED – Centro Nacional de Prevención de Desastres (Mexiko)',
        en: 'CENAPRED – National Centre for Disaster Prevention (Mexico)',
      },
      url: 'https://www.gob.mx/cenapred',
    },
  },
  visit: [
    {
      title: { de: 'Anschauen statt besteigen', en: 'Look, don’t climb' },
      text: {
        de: 'Der Gipfel ist gesperrt. An klaren Tagen sieht man den Vulkan von Mexiko-Stadt und Puebla aus, zusammen mit seinem Nachbarn Iztaccíhuatl.',
        en: 'The summit is closed. On clear days the volcano can be seen from Mexico City and Puebla, together with its neighbour Iztaccíhuatl.',
      },
    },
    {
      title: { de: 'Klöster am Weg', en: 'Monasteries along the way' },
      text: {
        de: 'Die Klöster aus dem 16. Jahrhundert an den Hängen gehören zum Welterbe der UNESCO.',
        en: 'The 16th-century monasteries on the slopes are a UNESCO World Heritage Site.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Den Sperrradius von 12 km nie betreten. Bei Ascheregen drinnen bleiben, Mund und Nase bedecken und Asche vor dem Fegen anfeuchten.',
        en: 'Never enter the 12 km exclusion zone. During ash fall stay indoors, cover your mouth and nose, and dampen ash before sweeping it.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Gewaltige Gasmengen', en: 'Huge amounts of gas' },
      text: {
        de: 'Vom Erwachen bis November 1996 gab der Vulkan rund 3,9 Millionen Tonnen Schwefeldioxid und etwa 200 Millionen Tonnen Wasserdampf ab. In der Nähe des Kraters ist die Luft deshalb gesundheitsschädlich.',
        en: 'From its awakening until November 1996 the volcano released about 3.9 million tonnes of sulphur dioxide and roughly 200 million tonnes of water vapour. Near the crater the air is therefore harmful to health.',
      },
    },
    {
      title: { de: 'Gefahrenkarte in Rekordzeit', en: 'A hazard map in record time' },
      text: {
        de: 'Nach dem Erwachen 1994 entstand die erste Gefahrenkarte des Vulkans in nur wenigen Monaten. Seitdem wird der Popocatépetl ständig überwacht – seit 2024 schon 30 Jahre lang.',
        en: 'After the awakening in 1994 the volcano’s first hazard map was produced in just a few months. Since then Popocatépetl has been monitored constantly – for 30 years as of 2024.',
      },
    },
    {
      title: { de: 'Spuren älterer Vulkane', en: 'Traces of older volcanoes' },
      text: {
        de: 'Mindestens drei frühere Kegel an dieser Stelle sind abgerutscht. Ihre Trümmer bedecken weite Flächen südlich des Vulkans.',
        en: 'At least three earlier cones at this spot collapsed. Their debris covers large areas south of the volcano.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Meist entstehen die Vulkane in einer Linie parallel zum Graben. In Mexiko liegt der Vulkangürtel schräg dazu, weil die Platte nicht überall gleich steil abtaucht: Unter Zentralmexiko gleitet sie weit fast waagerecht, im Westen taucht sie steiler ab.',
        en: 'When one plate sinks beneath another, this is called subduction. Usually the volcanoes form in a line parallel to the trench. In Mexico the volcanic belt lies at an angle to it, because the plate does not sink equally steeply everywhere: beneath central Mexico it slides almost horizontally for a long way, while in the west it sinks more steeply.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Lavadom?', en: 'What is a lava dome?' },
      text: {
        de: 'Ist Lava sehr zäh, fließt sie kaum ab. Sie türmt sich über dem Schlot zu einer Kuppe auf, dem Lavadom. Im Krater des Popocatépetl wachsen und zerbrechen solche Dome seit 1996 immer wieder.',
        en: 'When lava is very sticky, it hardly flows. It piles up over the conduit into a mound, the lava dome. In Popocatépetl’s crater such domes have grown and broken apart again and again since 1996.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'today',
      title: { de: 'Wie man Vulkane überwacht', en: 'How volcanoes are monitored' },
      text: {
        de: 'Seismometer zeichnen Erdbeben und Zittern im Berg auf, Kameras beobachten den Krater, Messgeräte erfassen Gase. Ändern sich die Werte, warnen die Fachleute die Behörden.',
        en: 'Seismometers record earthquakes and tremor in the mountain, cameras watch the crater and instruments measure gases. When the readings change, scientists warn the authorities.',
      },
      topic: { de: 'Vulkanüberwachung', en: 'Volcano monitoring' },
    },
  ],
  sources: [
    {
      title: { de: 'Popocatépetl (341090)', en: 'Popocatépetl (341090)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=341090',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Monitoreo del volcán Popocatépetl (tägliche Berichte)',
        en: 'Monitoreo del volcán Popocatépetl (daily reports)',
      },
      publisher: {
        de: 'CENAPRED, Centro Nacional de Prevención de Desastres',
        en: 'CENAPRED, National Centre for Disaster Prevention',
      },
      url: 'https://www.gob.mx/cenapred',
    },
    {
      title: {
        de: 'Popocatépetl: ¿Por qué no debes acercarte al cráter?',
        en: 'Popocatépetl: ¿Por qué no debes acercarte al cráter?',
      },
      publisher: {
        de: 'CENAPRED, 16. Dezember 2026',
        en: 'CENAPRED, 16 December 2026',
      },
      url: 'https://www.gob.mx/cenapred/articulos/popocatepetl-por-que-no-debes-acercarte-al-crater-441841?idiom=es',
    },
    {
      title: {
        de: 'Horizontal subduction and truncation of the Cocos Plate beneath central Mexico',
        en: 'Horizontal subduction and truncation of the Cocos Plate beneath central Mexico',
      },
      publisher: {
        de: 'Pérez-Campos, X., Kim, Y., Husker, A. u. a., Geophysical Research Letters 35, L18303, 2008',
        en: 'Pérez-Campos, X., Kim, Y., Husker, A. et al., Geophysical Research Letters 35, L18303, 2008',
      },
      url: 'https://doi.org/10.1029/2008GL035127',
    },
    {
      title: {
        de: 'The dynamic history of the Trans-Mexican Volcanic Belt and the Mexico subduction zone',
        en: 'The dynamic history of the Trans-Mexican Volcanic Belt and the Mexico subduction zone',
      },
      publisher: {
        de: 'Ferrari, L., Orozco-Esquivel, T., Manea, V. und Manea, M., Tectonophysics 522–523, S. 122–149, 2012',
        en: 'Ferrari, L., Orozco-Esquivel, T., Manea, V. and Manea, M., Tectonophysics 522–523, pp. 122–149, 2012',
      },
      url: 'https://doi.org/10.1016/j.tecto.2011.09.018',
    },
    {
      title: {
        de: 'Repeated volcanic disasters in Prehispanic time at Popocatépetl, central Mexico: Past key to the future?',
        en: 'Repeated volcanic disasters in Prehispanic time at Popocatépetl, central Mexico: Past key to the future?',
      },
      publisher: {
        de: 'Siebe, C., Abrams, M., Macías, J. L. und Obenholzner, J., Geology 24 (5), S. 399–402, 1996',
        en: 'Siebe, C., Abrams, M., Macías, J. L. and Obenholzner, J., Geology 24 (5), pp. 399–402, 1996',
      },
      url: 'https://doi.org/10.1130/0091-7613(1996)024%3C0399:RVDIPT%3E2.3.CO;2',
    },
    {
      title: {
        de: 'Statistical analysis of the sustained lava dome emplacement and destruction processes at Popocatépetl volcano, Central México',
        en: 'Statistical analysis of the sustained lava dome emplacement and destruction processes at Popocatépetl volcano, Central México',
      },
      publisher: {
        de: 'Mendoza-Rosas, A. T., Gómez-Vázquez, A. und De la Cruz-Reyna, S., Bulletin of Volcanology 79, 2017',
        en: 'Mendoza-Rosas, A. T., Gómez-Vázquez, A. and De la Cruz-Reyna, S., Bulletin of Volcanology 79, 2017',
      },
      url: 'https://doi.org/10.1007/s00445-017-1127-7',
    },
    {
      title: {
        de: 'Scientific and public responses to the ongoing volcanic crisis at Popocatépetl Volcano, Mexico',
        en: 'Scientific and public responses to the ongoing volcanic crisis at Popocatépetl Volcano, Mexico',
      },
      publisher: {
        de: 'De la Cruz-Reyna, S. und Tilling, R. I., Journal of Volcanology and Geothermal Research 170, S. 121–134, 2008',
        en: 'De la Cruz-Reyna, S. and Tilling, R. I., Journal of Volcanology and Geothermal Research 170, pp. 121–134, 2008',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2007.09.002',
    },
    {
      title: {
        de: 'Geochemical surveillance of magmatic volatiles at Popocatépetl volcano, Mexico',
        en: 'Geochemical surveillance of magmatic volatiles at Popocatépetl volcano, Mexico',
      },
      publisher: {
        de: 'Goff, F., Janik, C. J., Delgado, H. u. a., Geological Society of America Bulletin 110 (6), S. 695–710, 1998',
        en: 'Goff, F., Janik, C. J., Delgado, H. et al., Geological Society of America Bulletin 110 (6), pp. 695–710, 1998',
      },
      url: 'https://doi.org/10.1130/0016-7606(1998)110%3C0695:GSOMVA%3E2.3.CO;2',
    },
    {
      title: {
        de: 'Volcano Watch – Residents on slopes of Popocatepetl Volcano heed evacuation notice',
        en: 'Volcano Watch – Residents on slopes of Popocatepetl Volcano heed evacuation notice',
      },
      publisher: {
        de: 'U.S. Geological Survey, Hawaiian Volcano Observatory, 21. Dezember 2000',
        en: 'U.S. Geological Survey, Hawaiian Volcano Observatory, 21 December 2000',
      },
      url: 'https://www.usgs.gov/news/volcano-watch-residents-slopes-popocatepetl-volcano-heed-evacuation-notice',
    },
    {
      title: {
        de: 'Popocatépetl’s Wake-Up Call: Transforming Volcanology in Mexico',
        en: 'Popocatépetl’s Wake-Up Call: Transforming Volcanology in Mexico',
      },
      publisher: { de: 'González, R., Eos 105, 2024', en: 'González, R., Eos 105, 2024' },
      url: 'https://eos.org/articles/popocatepetls-wake-up-call-transforming-volcanology-in-mexico',
    },
    {
      title: {
        de: 'Earliest 16th-Century Monasteries on the Slopes of Popocatepetl',
        en: 'Earliest 16th-Century Monasteries on the Slopes of Popocatepetl',
      },
      publisher: { de: 'UNESCO-Welterbezentrum', en: 'UNESCO World Heritage Centre' },
      url: 'https://whc.unesco.org/en/list/702',
    },
    POPOCATEPETL_IMAGE_SOURCE,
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
