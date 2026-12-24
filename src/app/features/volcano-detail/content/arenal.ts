import { ARENAL_IMAGE, ARENAL_IMAGE_SOURCE } from './arenal-image';
import { ARENAL_MAP_GEO } from './arenal-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Arenal. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 21.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Opfer 1968: GVP (Meldungen des Center for Short-Lived Phenomena, CSLP 20-68) 65 Tote; Mora u. a. 2022 78 Tote;
 *   andere Darstellungen bis 87 → im Text „zwischen 65 und 87, je nach Quelle“.
 * - Ende der Ausbruchsphase: Mora u. a. 2022 „Oktober 2010“, GVP „Dezember 2010“ → „Ende 2010“.
 * - Die Explosion vom 31. Juli 1968 tötete nach den Meldungen 8 bzw. 10 Männer auf einer Erkundungsfahrt → „rund zehn“.
 * - Platten: PB2002 führt den Süden Costa Ricas als eigene Panama-Platte; die Grenze läuft in den vereinfachten Daten
 *   rund 12 km nördlich des Arenal (eigene Messung). Nach USGS (Erdbeben M 7,6 Nicoya 2012) taucht die Cocos-Platte vor
 *   Nicoya unter die Karibische Platte ab → Text „unter Mittelamerika“, Bildunterschrift erklärt die Vereinfachung.
 * - Besuch: Keine amtliche Quelle zu Wegen und Öffnungszeiten des Nationalparks erreichbar (Seite der Parkbehörde SINAC
 *   nicht erreichbar) → nur belegte Evakuierungen und allgemeine Hinweise.
 */
export const ARENAL: VolcanoDetailContent = {
  id: 'arenal',
  image: {
    ...ARENAL_IMAGE,
    alt: {
      de: 'Der Arenal als steiler, gleichmäßiger Kegel, an den unteren Hängen grün bewachsen, vor einem blauen Himmel mit großen Wolken. Davor liegt eine weite, dicht bewaldete Landschaft, rechts im Hintergrund eine Bergkette',
      en: 'Arenal as a steep, even cone green on its lower slopes, against a blue sky with large clouds. In front of it lies a wide, densely wooded landscape, with a mountain range in the background on the right',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Cocos-Platte nach Nordnordosten unter Mittelamerika abtaucht',
    en: 'Above the zone where the Cocos Plate sinks north-north-eastwards beneath Central America',
  },
  essentials: [
    {
      de: 'Der Arenal ist 1.670 m hoch und der jüngste Schichtvulkan Costa Ricas. Er erhebt sich am Ostufer des Arenal-Sees.',
      en: 'Arenal is 1,670 m high and the youngest stratovolcano in Costa Rica. It rises on the eastern shore of Lake Arenal.',
    },
    {
      de: 'Am 29. Juli 1968 erwachte er mit heftigen Explosionen. Zwei Dörfer wurden zerstört, je nach Quelle starben zwischen 65 und 87 Menschen.',
      en: 'On 29 July 1968 it awoke with violent explosions. Two villages were destroyed; depending on the source, between 65 and 87 people died.',
    },
    {
      de: 'Danach brach er über 40 Jahre fast ohne Pause aus. Aus seinem Krater flossen Lavaströme, dazu kamen ständig kleine Explosionen.',
      en: 'Afterwards it erupted almost without pause for more than 40 years. Lava flows poured from its crater, accompanied by constant small explosions.',
    },
    {
      de: 'Ende 2010 kam der Ausbruch zur Ruhe. Seitdem ist der Arenal nicht mehr ausgebrochen.',
      en: 'At the end of 2010 the eruption came to rest. Arenal has not erupted since.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Vor der Pazifikküste Costa Ricas verläuft der Mittelamerikanische Graben. Dort taucht die Cocos-Platte, ein Stück Meeresboden, nach Nordnordosten unter Mittelamerika ab, um knapp 8 cm im Jahr. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und Magma steigt auf.',
        en: 'The Middle America Trench runs off the Pacific coast of Costa Rica. There the Cocos Plate, a slab of seafloor, sinks north-north-eastwards beneath Central America by almost 8 cm a year. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and magma rises.',
      },
      {
        de: 'Über der abtauchenden Platte zieht sich eine Kette von Vulkanen durch Costa Rica, von Rincón de la Vieja im Nordwesten bis Irazú und Turrialba im Südosten. Der Arenal liegt in ihrer Mitte.',
        en: 'Above the sinking plate, a chain of volcanoes runs through Costa Rica, from Rincón de la Vieja in the north-west to Irazú and Turrialba in the south-east. Arenal lies in its middle.',
      },
      {
        de: 'An dieser Stelle ist der Vulkanismus nach Nordwesten gewandert: von alten Lavakuppen über den Vulkan Chato zum Arenal. Seine ersten Ausbrüche fanden vor rund 7.000 Jahren statt. Lange waren Arenal und Chato gleichzeitig aktiv, bis Chato vor rund 3.500 Jahren erlosch. Heute füllt ein See seinen 500 m breiten Krater.',
        en: 'At this spot, volcanic activity has moved north-westwards: from old lava domes via the Chato volcano to Arenal. Its first eruptions took place about 7,000 years ago. For a long time Arenal and Chato were active at the same time, until Chato fell silent about 3,500 years ago. Today a lake fills its crater, 500 m across.',
      },
    ],
    map: {
      geo: ARENAL_MAP_GEO,
      volcanoes: [
        {
          id: 'rincon-de-la-vieja',
          name: { de: 'Rincón de la Vieja', en: 'Rincón de la Vieja' },
          labelOffset: [-10, 0],
          labelAnchor: 'end',
        },
        { id: 'miravalles', name: { de: 'Miravalles', en: 'Miravalles' }, labelOffset: [-10, 4], labelAnchor: 'end' },
        { id: 'tenorio', name: { de: 'Tenorio', en: 'Tenorio' }, labelOffset: [10, -6] },
        { id: 'arenal', name: { de: 'Arenal', en: 'Arenal' }, main: true, labelOffset: [16, 14] },
        { id: 'poas', name: { de: 'Poás', en: 'Poás' }, labelOffset: [10, 4] },
        { id: 'irazu', name: { de: 'Irazú', en: 'Irazú' }, labelOffset: [10, 4] },
      ],
      motion: {
        from: [40, 420],
        to: [47, 401],
        label: { x: 14, y: 436, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true },
      },
      labels: [
        { x: 420, y: 300, text: { de: 'Costa Rica', en: 'Costa Rica' }, tone: 'land', anchor: 'middle' },
        { x: 200, y: 380, text: { de: 'Pazifik', en: 'Pacific' }, tone: 'muted' },
        { x: 14, y: 386, text: { de: 'Cocos-Platte', en: 'Cocos Plate' }, tone: 'plate' },
        { x: 300, y: 40, text: { de: 'Karibische Platte', en: 'Caribbean Plate' }, tone: 'plate', anchor: 'middle' },
        { x: 626, y: 330, text: { de: 'Panama-Platte', en: 'Panama Plate' }, tone: 'plate', anchor: 'end' },
        {
          x: 626,
          y: 120,
          text: { de: 'Karibisches Meer', en: 'Caribbean Sea' },
          tone: 'muted',
          anchor: 'end',
        },
      ],
      caption: {
        de: 'Vor der Pazifikküste Costa Ricas taucht die Cocos-Platte nach Nordnordosten unter Mittelamerika ab (Linie mit Zacken). Das Plattenmodell führt den größten Teil Costa Ricas als eigene kleine Panama-Platte. Ihre Grenze, die gestrichelte Linie ohne Zacken, läuft quer durchs Land, rund 12 km nördlich am Arenal vorbei. Das ist eine starke Vereinfachung: In Wirklichkeit ist der Rand der Panama-Platte eine breite Zone vieler Störungen, deren genauer Verlauf umstritten ist. Die Linie ist kein Hinweis auf eine Grenze am Vulkan selbst.',
        en: 'Off the Pacific coast of Costa Rica the Cocos Plate sinks north-north-eastwards beneath Central America (line with teeth). The plate model treats most of Costa Rica as a separate small plate, the Panama Plate. Its boundary, the dashed line without teeth, runs right across the country, passing about 12 km north of Arenal. This is a strong simplification: in reality the edge of the Panama Plate is a broad zone of many faults whose exact course is debated. The line is not a sign of a boundary at the volcano itself.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Arenal von West nach Ost',
      en: 'Cross-section through Arenal from west to east',
    },
    height: 0.75,
    craterWidth: 0.7,
    sides: {
      west: { de: 'West · Arenal-See', en: 'West · Lake Arenal' },
      east: { de: 'Ost', en: 'East' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter dem Arenal sammelt sich Magma, das zu Andesit erstarrt, einem recht zähen Gestein. Es kann viel Gas enthalten und explosiv ausbrechen.',
          en: 'Magma collects beneath Arenal and hardens into andesite, a fairly sticky rock. It can contain a lot of gas and erupt explosively.',
        },
      },
      conduit: {
        text: {
          de: 'Von 1968 bis 2010 blieb der Schlot offen. Magma stieg langsam, aber fast ohne Unterbrechung nach oben.',
          en: 'From 1968 to 2010 the conduit stayed open. Magma rose slowly but almost without interruption.',
        },
      },
      crater: {
        label: { de: 'Krater', en: 'Craters' },
        text: {
          de: 'Seit 1968 kamen Lava und Asche aus neuen Kratern an der Westflanke: bis 1973 vor allem aus Krater A weiter unten, danach aus Krater C hoch oben. Aus ihnen flossen die Lavaströme und stiegen kleine Explosionen auf.',
          en: 'From 1968, lava and ash came from new craters on the western flank: until 1973 mainly from Crater A lower down, then from Crater C high up. The lava flows poured from them, and small explosions rose from them.',
        },
      },
      layers: {
        text: {
          de: 'Der Kegel ist jung und steil. Er wuchs aus Lagen von Lava und von Asche großer Explosionen, die sich alle paar hundert Jahre wiederholten.',
          en: 'The cone is young and steep. It grew from layers of lava and of ash from large explosions, which recurred every few hundred years.',
        },
      },
    },
    extraParts: [
      {
        after: 'layers',
        part: {
          id: 'lava-flows',
          label: { de: 'Lavaströme von 1968 bis 2010', en: 'Lava flows of 1968 to 2010' },
          text: {
            de: 'Über 40 Jahre lang quoll zähe Lava langsam aus dem Krater und floss in Strömen die Flanken hinab. Hin und wieder lösten sich glühende Lawinen aus Gestein und Gas.',
            en: 'For more than 40 years sticky lava slowly oozed from the crater and flowed down the flanks in streams. From time to time, glowing avalanches of rock and gas broke loose.',
          },
          shape: {
            d: 'M455 126.7L440 133.5L410 163.5L360 210L330 229.5L300 249L300 256L330 237L360 217L410 171L440 141L455 134Z',
            material: 'lava',
          },
          marker: [384, 192],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -5000,
      approximate: true,
      text: {
        de: 'Die ersten bekannten Ausbrüche des Arenal.',
        en: 'The first known eruptions of Arenal.',
      },
    },
    {
      from: -1500,
      approximate: true,
      text: {
        de: 'Der benachbarte Vulkan Chato erlischt. Der Arenal bleibt aktiv.',
        en: 'The neighbouring Chato volcano falls silent. Arenal remains active.',
      },
    },
    {
      from: 1400,
      approximate: true,
      text: {
        de: 'Einer der großen explosiven Ausbrüche, die sich am Arenal alle paar hundert Jahre wiederholen.',
        en: 'One of the large explosive eruptions that recur at Arenal every few hundred years.',
      },
    },
    {
      from: 1968,
      text: {
        de: 'Am 29. Juli erwacht der Arenal mit heftigen Explosionen. Die Dörfer Tabacón und Pueblo Nuevo werden zerstört.',
        en: 'On 29 July Arenal awakes with violent explosions. The villages of Tabacón and Pueblo Nuevo are destroyed.',
      },
    },
    {
      from: 1975,
      text: {
        de: 'Am 17. Juni rast eine heiße Lawine aus Gestein und Gas die Flanke hinab.',
        en: 'On 17 June a hot avalanche of rock and gas races down the flank.',
      },
    },
    {
      from: 2010,
      text: {
        de: 'Am 24. Mai stürzen glühende Lawinen die Südwestflanke hinab, der Nationalpark wird geräumt. Ende 2010 endet die Ausbruchsphase, nach einer Übersichtsarbeit im Oktober, nach dem Global Volcanism Program im Dezember.',
        en: 'On 24 May glowing avalanches tumble down the south-western flank, and the national park is cleared. The eruptive phase ends in late 2010: in October according to a 2022 review, in December according to the Global Volcanism Program.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Das Erwachen vom 29. Juli 1968', en: 'The awakening of 29 July 1968' },
    paragraphs: [
      {
        de: 'Lange galt der bewaldete Berg über den Dörfern Tabacón und Pueblo Nuevo als ruhig. Am Morgen des 29. Juli 1968, gegen 8 Uhr, explodierte er. Es war sein erster Ausbruch seit rund 500 Jahren.',
        en: 'For a long time the forested mountain above the villages of Tabacón and Pueblo Nuevo was regarded as quiet. On the morning of 29 July 1968, at about 8 a.m., it exploded. It was its first eruption in about 500 years.',
      },
      {
        de: 'Weitere Explosionen folgten. Sie rissen hoch an der Westflanke neue Krater auf, und Glutlawinen rasten die Hänge hinab. Asche bedeckte weite Teile der Provinz Guanacaste.',
        en: 'More explosions followed. They tore new craters open high on the western flank, and glowing avalanches raced down the slopes. Ash covered large parts of Guanacaste Province.',
      },
      {
        de: 'Rund 4.000 Menschen aus Tabacón und Pueblo Nuevo wurden in Sicherheit gebracht. Am 31. Juli erfasste eine Explosion rund zehn Männer, die in Geländewagen das Gebiet erkunden wollten, etwa 3 km vom Vulkan entfernt.',
        en: 'About 4,000 people from Tabacón and Pueblo Nuevo were taken to safety. On 31 July an explosion caught about ten men who were exploring the area in off-road vehicles, some 3 km from the volcano.',
      },
      {
        de: 'Tabacón und Pueblo Nuevo wurden zerstört. Der Arenal aber kam nicht mehr zur Ruhe: Aus dem neuen Krater an der Westflanke floss bald Lava, über 40 Jahre lang.',
        en: 'Tabacón and Pueblo Nuevo were destroyed. But Arenal did not come to rest: lava soon flowed from the new crater on the western flank, for more than 40 years.',
      },
    ],
    note: {
      de: 'Wie viele Menschen starben, geben die Quellen verschieden an: Die zeitgenössischen Meldungen im Archiv des Global Volcanism Program nennen 65 Tote, eine Übersichtsarbeit von 2022 nennt 78, andere Darstellungen bis 87.',
      en: 'The sources give different numbers of deaths: the contemporary reports in the Global Volcanism Program archive give 65, a 2022 review gives 78, and other accounts up to 87.',
    },
  },
  people: [
    {
      title: { de: 'Zwei Dörfer verloren', en: 'Two villages lost' },
      text: {
        de: 'Vor 1968 lebten am Fuß des bewaldeten Bergs Bauernfamilien in den Dörfern Tabacón und Pueblo Nuevo. Der Ausbruch zerstörte beide Dörfer, zwischen 65 und 87 Menschen starben.',
        en: 'Before 1968, families lived at the foot of the forested mountain in the villages of Tabacón and Pueblo Nuevo. The eruption destroyed both villages, and between 65 and 87 people died.',
      },
    },
    {
      title: { de: 'Ein See für Strom', en: 'A lake for electricity' },
      text: {
        de: 'Am Westfuß des Vulkans liegt der Arenal-See. Für ein Wasserkraftwerk wurde er aufgestaut und dadurch stark vergrößert.',
        en: 'Lake Arenal lies at the western foot of the volcano. It was dammed for a hydroelectric project and greatly enlarged as a result.',
      },
    },
    {
      title: { de: 'Besucher am glühenden Berg', en: 'Visitors at the glowing mountain' },
      text: {
        de: 'Um den Vulkan liegt ein Nationalpark. Während des langen Ausbruchs musste er mehrmals geräumt werden, etwa am 24. Mai 2010, als glühende Lawinen die Flanke hinabstürzten.',
        en: 'A national park surrounds the volcano. During the long eruption it had to be cleared several times, for example on 24 May 2010, when glowing avalanches tumbled down the flank.',
      },
    },
  ],
  today: {
    asOf: '2026-12-21',
    paragraphs: [
      {
        de: 'Seit Ende 2010 bricht der Arenal nicht mehr aus. Schon ab dem Jahr 2000 waren die Explosionen seltener und die Lavaströme kürzer geworden.',
        en: 'Arenal has not erupted since late 2010. From 2000 onwards its explosions had already become rarer and its lava flows shorter.',
      },
      {
        de: 'Ob und wann er wieder ausbricht, kann niemand vorhersagen. Seine Geschichte zeigt, dass große Ausbrüche nach langer Ruhe kommen können: 1968 brach er nach rund 500 Jahren wieder aus.',
        en: 'No one can predict whether or when it will erupt again. Its history shows that large eruptions can come after a long rest: in 1968 it erupted again after about 500 years.',
      },
      {
        de: 'Das Observatorium OVSICORI der Universidad Nacional überwacht den Arenal und veröffentlicht Berichte zu seinem Zustand.',
        en: 'The OVSICORI observatory of the Universidad Nacional monitors Arenal and publishes reports on its state.',
      },
    ],
    monitoring: {
      label: {
        de: 'OVSICORI-UNA – Observatorio Vulcanológico y Sismológico de Costa Rica',
        en: 'OVSICORI-UNA – Volcanological and Seismological Observatory of Costa Rica',
      },
      url: 'https://www.ovsicori.una.ac.cr/',
    },
  },
  visit: [
    {
      title: { de: 'Am Vulkan', en: 'At the volcano' },
      text: {
        de: 'Der Arenal liegt in einem Nationalpark im Norden Costa Ricas, am Ostufer des Arenal-Sees. Der Kegel ist von weit her zu sehen.',
        en: 'Arenal lies in a national park in northern Costa Rica, on the eastern shore of Lake Arenal. Its cone can be seen from far away.',
      },
    },
    {
      title: { de: 'Sperrungen beachten', en: 'Respect closures' },
      text: {
        de: 'Während des Ausbruchs musste der Park mehrmals geräumt werden. Vor dem Besuch die Hinweise der Parkverwaltung und die Berichte von OVSICORI prüfen.',
        en: 'During the eruption the park had to be cleared several times. Before visiting, check the park administration’s advice and OVSICORI’s reports.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Die Hänge sind steil und aus lockerem Gestein. Nicht in Richtung Gipfel steigen und nur auf ausgewiesenen Wegen bleiben.',
        en: 'The slopes are steep and made of loose rock. Do not climb towards the summit, and stay on marked paths.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Ein Krater an der Seite', en: 'A crater on the side' },
      text: {
        de: 'Über 40 Jahre lang kam die Lava des Arenal nicht aus dem alten Gipfelkrater, sondern aus Kratern an der Westflanke, die erst 1968 entstanden: anfangs aus Krater A, ab 1974 aus Krater C.',
        en: 'For more than 40 years Arenal’s lava came not from the old summit crater but from craters on the western flank that only formed in 1968: first from Crater A, from 1974 from Crater C.',
      },
    },
    {
      title: { de: 'Der Jüngste', en: 'The youngest' },
      text: {
        de: 'Mit rund 7.000 Jahren ist der Arenal der jüngste Schichtvulkan Costa Ricas. Sein älterer Nachbar Chato ist schon vor rund 3.500 Jahren erloschen.',
        en: 'At about 7,000 years old, Arenal is the youngest stratovolcano in Costa Rica. Its older neighbour Chato fell silent about 3,500 years ago.',
      },
    },
    {
      title: { de: 'Sieben Abschnitte', en: 'Seven phases' },
      text: {
        de: 'Fachleute teilen den über 40 Jahre langen Ausbruch von 1968 bis 2010 in sieben Abschnitte ein. In jedem verhielt sich der Vulkan etwas anders.',
        en: 'Scientists divide the eruption of 1968 to 2010, which lasted more than 40 years, into seven phases. In each one the volcano behaved somewhat differently.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen Ketten von Vulkanen, wie die Vulkane Costa Ricas.',
        en: 'When one plate sinks beneath another, this is called subduction. Chains of volcanoes form above such zones, like the volcanoes of Costa Rica.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Schichtvulkan?', en: 'What is a stratovolcano?' },
      text: {
        de: 'Ein Schichtvulkan wächst aus abwechselnden Lagen von Lava und Asche. So entsteht ein steiler, oft sehr ebenmäßiger Kegel wie der des Arenal.',
        en: 'A stratovolcano grows from alternating layers of lava and ash. This creates a steep, often very even cone like Arenal’s.',
      },
      topic: { de: 'Vulkantypen', en: 'Volcano types' },
    },
    {
      section: 'today',
      title: { de: 'Wie man Vulkane überwacht', en: 'How volcanoes are monitored' },
      text: {
        de: 'Seismometer zeichnen Erdbeben im Berg auf, Messgeräte erfassen Gase und das Anschwellen des Bodens. Ändern sich die Werte, warnen die Fachleute die Behörden.',
        en: 'Seismometers record earthquakes inside the mountain, and instruments measure gases and swelling of the ground. When the readings change, scientists warn the authorities.',
      },
      topic: { de: 'Vulkanüberwachung', en: 'Volcano monitoring' },
    },
  ],
  sources: [
    {
      title: { de: 'Arenal (345033)', en: 'Arenal (345033)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=345033',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Arenal: Meldungen vom Juli und August 1968 (CSLP 20-68)',
        en: 'Arenal: reports of July and August 1968 (CSLP 20-68)',
      },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution, nach dem Center for Short-Lived Phenomena',
        en: 'Global Volcanism Program, Smithsonian Institution, after the Center for Short-Lived Phenomena',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=345033&vtab=Bulletin',
    },
    {
      title: { de: 'Report on Arenal (Costa Rica) – April 2011', en: 'Report on Arenal (Costa Rica) – April 2011' },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 36:4, 2011',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 36:4, 2011',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN201104-345033',
    },
    {
      title: {
        de: 'Evolution and dynamics of the open-vent eruption at Arenal volcano (Costa Rica, 1968–2010): what we learned and perspectives',
        en: 'Evolution and dynamics of the open-vent eruption at Arenal volcano (Costa Rica, 1968–2010): what we learned and perspectives',
      },
      publisher: {
        de: 'Mora, M. M., Lesage, P., Taylor-Castillo, W. u. a., Bulletin of Volcanology 84, 66, 2022',
        en: 'Mora, M. M., Lesage, P., Taylor-Castillo, W. et al., Bulletin of Volcanology 84, 66, 2022',
      },
      url: 'https://doi.org/10.1007/s00445-022-01570-8',
    },
    {
      title: {
        de: 'The 1968 andesitic lateral blast eruption at Arenal volcano, Costa Rica',
        en: 'The 1968 andesitic lateral blast eruption at Arenal volcano, Costa Rica',
      },
      publisher: {
        de: 'Alvarado, G. E., Soto, G. J., Schmincke, H.-U. u. a., Journal of Volcanology and Geothermal Research 157, S. 9–33, 2006',
        en: 'Alvarado, G. E., Soto, G. J., Schmincke, H.-U. et al., Journal of Volcanology and Geothermal Research 157, pp. 9–33, 2006',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2006.03.035',
    },
    {
      title: {
        de: 'M 7.6 – 11 km ENE of Hojancha, Costa Rica (5. September 2012), Tectonic Summary',
        en: 'M 7.6 – 11 km ENE of Hojancha, Costa Rica (5 September 2012), Tectonic Summary',
      },
      publisher: { de: 'U.S. Geological Survey', en: 'U.S. Geological Survey' },
      url: 'https://earthquake.usgs.gov/earthquakes/eventpage/usp000jrsw/executive',
    },
    ARENAL_IMAGE_SOURCE,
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
  lastChecked: '2026-12-21',
};
