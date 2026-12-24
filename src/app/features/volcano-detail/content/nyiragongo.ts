import { NYIRAGONGO_IMAGE, NYIRAGONGO_IMAGE_SOURCE } from './nyiragongo-image';
import { NYIRAGONGO_MAP_GEO } from './nyiragongo-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Nyiragongo. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 23.12.2026, geprüft von
 * mr-blue am 23.12.2026.
 *
 * Strittig, uneinheitlich belegt oder nicht direkt geprüft und deshalb vorsichtig formuliert:
 * - Todesopfer 1977: USGS „mindestens 70“; andere Quellen nennen Schätzungen von rund 45 bis in die Hunderte oder
 *   Tausende → Text nennt „mindestens 70“ mit Herkunft und sagt, dass andere Schätzungen weit höher liegen.
 * - Todesopfer 2002: USGS rund 50, Komorowski und Karume (2015) rund 140–160 einschließlich Gas und
 *   Tankstellenexplosion; PBS „mehr als 100“ → Text nennt beide Herkunftsangaben.
 * - Todesopfer 2021: 32 nach OCHA und IFRC; OCHA nennt außerdem rund 40 Vermisste → Text nennt „32“ mit Herkunft.
 * - Anteil der überströmten Stadt 2002: USGS „knapp 15 %“, andere Quellen 13–18 % → „rund 15 %“ nach USGS.
 * - Beginn des Lavasees: „1894“ (erste europäische Besteigung, kein Beleg für einen Lavasee) oder „1921“ (ohne Primärbeleg); sicher belegt seit 1928 (Smittarello u. a. 2022) → „seit rund 100 Jahren (sicher seit 1928)“.
 * - „Einer der größten Lavaseen der Erde“ übernimmt die vorhandene Kurzbeschreibung der App; kein Messwert genannt.
 * - Die GVP-Seite war beim Entwurf nicht abrufbar (Zugriff gesperrt). Zum Stand „Heute“ stützt sich der Text auf einen
 *   Suchtreffer zum Wochenbericht von Juli 2024 (Lavasee aktiv) und auf GeoRiskA. Abgleich mit dem GVP selbst steht aus.
 * - Lage der Plattengrenze: PB2002 führt die Grenze 212 im Modell dicht am Vulkan vorbei.
 * - Lava­geschwindigkeit „bis 60 km/h“ (1977, Schätzung von Beobachtern nach USGS).
 */
export const NYIRAGONGO: VolcanoDetailContent = {
  id: 'nyiragongo',
  image: {
    ...NYIRAGONGO_IMAGE,
    alt: {
      de: 'Der Nyiragongo von oben gesehen: ein steiler, grün bewachsener Kegel mit einem weiten Krater, aus dem eine weiße Dampfwolke aufsteigt',
      en: 'Nyiragongo seen from above: a steep, green-covered cone with a wide crater from which a white cloud of steam rises',
    },
  },
  plateSetting: {
    de: 'Am westlichen Arm des Ostafrikanischen Grabens, wo der Kontinent langsam auseinanderbricht',
    en: 'On the western arm of the East African Rift, where the continent is slowly breaking apart',
  },
  essentials: [
    {
      de: 'Der Nyiragongo ist 3.470 m hoch und liegt im Osten der DR Kongo, im Virunga-Nationalpark, rund 15 km nördlich der Stadt Goma.',
      en: 'Nyiragongo is 3,470 m high and lies in the east of the DR Congo, in Virunga National Park, about 15 km north of the city of Goma.',
    },
    {
      de: 'In seinem Krater brodelt seit rund 100 Jahren (sicher seit 1928) immer wieder ein Lavasee, einer der größten der Erde.',
      en: 'For about 100 years (certainly since 1928) a lava lake, one of the largest on Earth, has repeatedly churned in its crater.',
    },
    {
      de: 'Seine Lava ist besonders dünnflüssig. 1977 schätzten Beobachter ihr Tempo am Hang auf bis zu 60 km/h.',
      en: 'Its lava is unusually runny. In 1977 observers estimated its speed on the slope at up to 60 km/h.',
    },
    {
      de: '1977, 2002 und 2021 rissen an den Flanken Spalten auf, und der Lavasee lief jedes Mal leer. 2002 und 2021 floss Lava bis nach Goma.',
      en: 'In 1977, 2002 and 2021 cracks opened on the flanks, and the lava lake drained each time. In 2002 and 2021 lava flowed as far as Goma.',
    },
    {
      de: 'Der Ausbruch 2021 kam fast ohne Vorzeichen: Die Messnetze zeichneten vorher keine auf. Erst weniger als 40 Minuten vor dem Ausbruch begannen auffällige Erdbeben.',
      en: 'The 2021 eruption came almost without warning: the monitoring networks recorded no signs beforehand. Only less than 40 minutes before the eruption did unusual earthquakes begin.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Quer durch Ostafrika wird der Kontinent auseinandergezogen. Die Erdkruste dehnt sich und wird dünner, und entlang des Ostafrikanischen Grabens steigt Magma auf. Der Graben teilt sich in einen östlichen und einen westlichen Arm. Der Nyiragongo steht am westlichen Arm. Auf beiden Seiten driften die Afrikanische (Nubische) und die Somalische Platte langsam auseinander, um wenige Millimeter im Jahr.',
        en: 'Across East Africa the continent is being pulled apart. The crust stretches and thins, and magma rises along the East African Rift. The rift splits into an eastern and a western arm. Nyiragongo stands on the western arm. On either side the African (Nubian) and Somali plates are slowly drifting apart, by a few millimetres a year.',
      },
      {
        de: 'Der Nyiragongo bildet mit Nyamulagira, Karisimbi und weiteren Vulkanen die Virunga-Kette. Sein Magma enthält sehr wenig Kieselsäure und ist deshalb dünnflüssig. Es steigt leicht auf, und die Lava fließt schnell. Das erklärt, warum seine Ströme so schnell werden können und der Vulkan seit rund 100 Jahren (sicher seit 1928) immer wieder einen Lavasee in seinem weiten Krater halten kann.',
        en: 'Nyiragongo forms the Virunga chain together with Nyamulagira, Karisimbi and other volcanoes. Its magma contains very little silica and is therefore runny. It rises easily and the lava flows fast. That explains why its flows can become so fast and why the volcano has repeatedly been able to hold a lava lake in its wide crater for about 100 years (certainly since 1928).',
      },
    ],
    map: {
      geo: NYIRAGONGO_MAP_GEO,
      volcanoes: [
        {
          id: 'nyamulagira',
          name: { de: 'Nyamulagira', en: 'Nyamulagira' },
          labelOffset: [-12, -8],
          labelAnchor: 'end',
        },
        {
          id: 'nyiragongo',
          name: { de: 'Nyiragongo', en: 'Nyiragongo' },
          main: true,
          labelOffset: [20, 30],
        },
        { id: 'karisimbi', name: { de: 'Karisimbi', en: 'Karisimbi' }, labelOffset: [10, 4] },
        { id: 'mugogo', name: { de: 'Mugogo', en: 'Mugogo' }, labelOffset: [12, 4] },
      ],
      motion: {
        from: [450, 130],
        to: [520, 130],
        label: { x: 450, y: 110, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true },
      },
      labels: [
        { x: 20, y: 60, text: { de: 'Afrikanische Platte', en: 'African Plate' }, tone: 'plate' },
        { x: 620, y: 440, text: { de: 'Somalische Platte', en: 'Somali Plate' }, tone: 'plate', anchor: 'end' },
        { x: 40, y: 300, text: { de: 'DR Kongo', en: 'DR Congo' }, tone: 'land' },
        { x: 560, y: 380, text: { de: 'Ruanda', en: 'Rwanda' }, tone: 'land', anchor: 'middle' },
      ],
      caption: {
        de: 'Im westlichen Arm des Ostafrikanischen Grabens driften die Afrikanische und die Somalische Platte auseinander (Linie mit Pfeilen, die von ihr wegzeigen). Das Plattenmodell zeichnet die Grenze grob; sie läuft hier dicht am Vulkan vorbei. In der Fachliteratur liegt zwischen dem westlichen und dem östlichen Arm außerdem die kleine Victoria-Mikroplatte.',
        en: 'In the western arm of the East African Rift the African and Somali plates drift apart (line with arrows pointing away from it). The plate model draws the boundary coarsely; here it runs close past the volcano. In the research literature the small Victoria microplate also lies between the western and the eastern arm.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Nyiragongo von Nord nach Süd',
      en: 'Cross-section through Nyiragongo from north to south',
    },
    craterWidth: 1.3,
    sides: {
      west: { de: 'Nord · Virunga', en: 'North · Virunga' },
      east: { de: 'Süd · Goma', en: 'South · Goma' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter dem Nyiragongo sammelt sich Magma, das sehr wenig Kieselsäure enthält. Es ist dünnflüssig und steigt leicht auf.',
          en: 'Magma that contains very little silica collects beneath Nyiragongo. It is runny and rises easily.',
        },
      },
      conduit: {
        text: {
          de: 'Der Schlot reicht bis in den Krater und hält den Lavasee am Leben. 1977, 2002 und 2021 floss das Magma stattdessen durch Spalten seitlich ab.',
          en: 'The conduit reaches into the crater and keeps the lava lake alive. In 1977, 2002 and 2021 the magma instead drained through cracks to the side.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Der Krater ist weit und hat steile Wände. In ihm liegt der Lavasee, wenn der Vulkan ihn gerade füllt.',
          en: 'The crater is wide with steep walls. The lava lake lies in it whenever the volcano is filling it.',
        },
      },
      layers: {
        text: {
          de: 'Der Kegel wuchs aus Lagen von Lava und Asche. Lavaströme flossen von hier schon weit in die Ebene.',
          en: 'The cone grew from layers of lava and ash. Lava flows from here have travelled far across the plain.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'lava-lake',
          label: { de: 'Lavasee', en: 'Lava lake' },
          text: {
            de: 'Im Krater liegt oft ein See aus flüssiger Lava. Sein Spiegel steigt und fällt. 1977, 2002 und 2021 lief er jeweils in kurzer Zeit leer. Danach bildete sich wieder ein Lavasee, nach 2021 tief unten im eingesunkenen Krater.',
            en: 'A lake of molten lava often lies in the crater. Its level rises and falls. In 1977, 2002 and 2021 it drained within a short time each time. After that a lava lake formed again, after 2021 deep down in the sunken crater.',
          },
          shape: { d: 'M459 72L501 72L497 84Q480 92 463 84Z', material: 'magma' },
          marker: [480, 112],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'flank-fissure',
          label: { de: 'Spalten an der Flanke', en: 'Fissures on the flank' },
          text: {
            de: 'Bei den Ausbrüchen riss der Berg 2002 an der Südflanke und 2021 an der Südostflanke auf. Aus den Spalten floss Lava ins Tal, Richtung Goma.',
            en: 'In the eruptions the mountain split open on its southern flank in 2002 and on its south-eastern flank in 2021. Lava poured from the cracks down into the valley, towards Goma.',
          },
          shape: {
            d: 'M575 149L600 180L660 232L740 270L775 277.7L775 283.7L740 276L660 238L600 186L575 155Z',
            material: 'lava',
          },
          marker: [620, 224],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 1977,
      text: {
        de: 'Am 10. Januar reißen Spalten an der Flanke auf, und der Lavasee läuft in weniger als einer Stunde leer. Sehr schnelle Lavaströme überrollen Dörfer. Nach dem USGS starben mindestens 70 Menschen; andere Schätzungen liegen deutlich höher.',
        en: 'On 10 January cracks open on the flank and the lava lake drains in less than an hour. Very fast lava flows overrun villages. According to the USGS at least 70 people died; other estimates are considerably higher.',
      },
    },
    {
      from: 2002,
      text: {
        de: 'Am 17. Januar öffnen sich Spalten an der Südflanke, und der Lavasee läuft leer. Lava fließt in die Stadt Goma und bis zum Kivusee, rund 15 Prozent der Stadt werden überströmt. Mehr als 100.000 Menschen verlieren ihr Zuhause.',
        en: 'On 17 January fissures open on the southern flank and the lava lake drains. Lava flows into the city of Goma and as far as Lake Kivu, covering about 15 per cent of the city. More than 100,000 people lose their homes.',
      },
    },
    {
      from: 2021,
      text: {
        de: 'Am 22. Mai reißen am Südosthang Spalten auf. Lava fließt Richtung Goma und bleibt rund 1,25 km vor dem Flughafen stehen. 32 Menschen sterben nach Angaben der UN. Tagelang gibt es Erdbeben, weil Magma unter Goma und dem Kivusee nach Süden wandert.',
        en: 'On 22 May fissures open on the south-eastern slope. Lava flows towards Goma and stops about 1.25 km short of the airport. 32 people die, according to the UN. Earthquakes follow for days as magma moves south beneath Goma and Lake Kivu.',
      },
    },
    {
      from: 2021,
      text: {
        de: 'Seitdem baut sich im Krater wieder ein Lavasee auf. Das GVP führt die Tätigkeit des Vulkans als andauernd.',
        en: 'Since then a lava lake has been building up again in the crater. The GVP lists the volcano’s activity as ongoing.',
      },
    },
  ],
  famousEruption: {
    title: { de: '2002: Lava in Goma', en: '2002: lava in Goma' },
    paragraphs: [
      {
        de: 'Am 17. Januar 2002 öffneten sich Spalten an der Südflanke des Nyiragongo, und der Lavasee im Krater lief leer. Die Lava floss durch Felder, dann mitten in die Stadt Goma. Sie setzte Häuser und Tanklager in Brand und begrub einen Teil des Flughafens, bevor sie den Kivusee erreichte.',
        en: 'On 17 January 2002 cracks opened on the southern flank of Nyiragongo and the lava lake in the crater drained. The lava flowed across fields and then into the middle of the city of Goma. It set houses and fuel depots on fire and buried part of the airport before it reached Lake Kivu.',
      },
      {
        de: 'Rund 15 Prozent der Stadt wurden überströmt, nach dem USGS teilte die Lava Goma in zwei Hälften. Mehr als 100.000 Menschen verloren ihr Zuhause. Das Gas Kohlendioxid, das aus dem Boden strömte, und die Explosion einer Tankstelle kosteten weitere Leben.',
        en: 'About 15 per cent of the city was covered; according to the USGS the lava split Goma in two. More than 100,000 people lost their homes. Carbon dioxide gas seeping from the ground and the explosion of a petrol station cost further lives.',
      },
    ],
    note: {
      de: 'Wie viele Menschen starben, nennen die Quellen unterschiedlich: Das USGS nennt rund 50 Tote. Komorowski und Karume zählen rund 140 bis 160 Tote, darunter Opfer des Gases und der Tankstellenexplosion.',
      en: 'The sources give different numbers of dead: the USGS names about 50 deaths. Komorowski and Karume count about 140 to 160 deaths, including victims of the gas and the petrol station explosion.',
    },
  },
  people: [
    {
      title: { de: 'Goma am Kivusee', en: 'Goma on Lake Kivu' },
      text: {
        de: 'Goma liegt rund 15 km südlich des Vulkans am Ufer des Kivusees und hat mehrere Hunderttausend Einwohner. Die Lava von 2002 und 2021 floss auf die Stadt zu. Nach dem Ausbruch 2021 waren nach UN-Angaben rund 20.000 Menschen obdachlos.',
        en: 'Goma lies about 15 km south of the volcano on the shore of Lake Kivu and has several hundred thousand inhabitants. The lava of 2002 and 2021 flowed towards the city. After the 2021 eruption about 20,000 people were homeless, according to the UN.',
      },
    },
    {
      title: { de: 'Der Virunga-Nationalpark', en: 'Virunga National Park' },
      text: {
        de: 'Der Vulkan liegt im Virunga-Nationalpark, der seit 1979 UNESCO-Welterbe ist. Der Park schützt Berggorillas und steht seit 1994 auf der Roten Liste des gefährdeten Welterbes.',
        en: 'The volcano lies in Virunga National Park, a UNESCO World Heritage Site since 1979. The park protects mountain gorillas and has been on the List of World Heritage in Danger since 1994.',
      },
    },
    {
      title: { de: 'Beobachter vor Ort', en: 'Observers on the spot' },
      text: {
        de: 'Das Observatoire Volcanologique de Goma (OVG) überwacht Nyiragongo und Nyamulagira. Beim Ausbruch 2021 halfen ihm Teams aus Belgien und Luxemburg.',
        en: 'The Observatoire Volcanologique de Goma (OVG) monitors Nyiragongo and Nyamulagira. During the 2021 eruption teams from Belgium and Luxembourg helped it.',
      },
    },
  ],
  today: {
    asOf: '2026-12-23',
    paragraphs: [
      {
        de: 'Der Nyiragongo hat seit rund 100 Jahren (sicher seit 1928) immer wieder einen Lavasee. Nach den Wochenberichten von Smithsonian und USGS (zuletzt eingesehen für Juli 2024) blieb er aktiv. Für den aktuellen Stand gelten die Meldungen des OVG und des GVP.',
        en: 'Nyiragongo has repeatedly had a lava lake for about 100 years (certainly since 1928). According to the weekly reports of the Smithsonian and the USGS (last consulted for July 2024) it stayed active. For the current situation the reports of the OVG and the GVP apply.',
      },
      {
        de: 'Der Ausbruch 2021 kam fast ohne Vorzeichen: Die Messnetze zeichneten vorher keine auf, erst weniger als 40 Minuten vor dem Ausbruch begannen auffällige Erdbeben. Deshalb war er nicht vorhersagbar. Im Kivusee ließen sich keine Messgeräte aufstellen. Genau beobachtet wurde auch, ob der See stabil bleibt.',
        en: 'The 2021 eruption came almost without precursors: the monitoring networks recorded none beforehand, and unusual earthquakes began only less than 40 minutes before the eruption. So it could not be forecast. No instruments could be installed in Lake Kivu. Experts also watched closely whether the lake stayed stable.',
      },
      {
        de: 'Gefahren sind Lavaströme aus Spalten an der Flanke, die in kurzer Zeit weit kommen, dazu Erdbeben und Gase wie Kohlendioxid. Eine Aussage, wann der Berg wieder ausbricht, ist nicht möglich.',
        en: 'The hazards are lava flows from cracks on the flank that travel far in a short time, plus earthquakes and gases such as carbon dioxide. It is not possible to say when the mountain will erupt again.',
      },
    ],
    monitoring: {
      label: {
        de: 'Observatoire Volcanologique de Goma (OVG)',
        en: 'Goma Volcano Observatory (Observatoire Volcanologique de Goma, OVG)',
      },
      url: 'https://wovo.iavceivolcano.org/members-observatories-directory/goma-volcanological-observatory-observatoire-volcanologique-de-goma-lwiro/',
    },
  },
  visit: [
    {
      title: { de: 'Besteigung', en: 'Climbing' },
      text: {
        de: 'Die Wanderung zum Krater beginnt am Posten der Parkranger in Kibati auf 1.870 m. Der Aufstieg dauert im Mittel 4 bis 6 Stunden, der Abstieg etwa 4. Oben liegt die Temperatur oft unter dem Gefrierpunkt.',
        en: 'The hike to the crater starts at the park rangers’ post in Kibati at 1,870 m. The climb takes on average 4 to 6 hours and the descent about 4. At the top temperatures are often below freezing.',
      },
    },
    {
      title: { de: 'Ausrüstung', en: 'Equipment' },
      text: {
        de: 'Warme Kleidung, Regenschutz und mindestens 3 Liter Wasser gehören ins Gepäck. Träger lassen sich am Startpunkt anheuern.',
        en: 'Pack warm clothing, rain protection and at least 3 litres of water. Porters can be hired at the start.',
      },
    },
    {
      title: { de: 'Reisehinweise', en: 'Travel advice' },
      text: {
        de: 'Ob und wie der Park und der Vulkan besucht werden können, ändert sich. Aktuelle Hinweise geben der Virunga-Nationalpark und die amtlichen Stellen, in Deutschland das Auswärtige Amt.',
        en: 'Whether and how the park and the volcano can be visited changes. Current information comes from Virunga National Park and the official authorities, in Germany the Federal Foreign Office.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Schneller als ein Auto in der Stadt', en: 'Faster than a car in town' },
      text: {
        de: 'Beobachter schätzten die Lava 1977 auf bis zu 60 km/h. Das USGS nennt sie „vielleicht die schnellsten Lavaströme, die je aufgezeichnet wurden“.',
        en: 'In 1977 observers estimated the lava at up to 60 km/h. The USGS calls them “perhaps the fastest moving lava flows ever recorded”.',
      },
    },
    {
      title: { de: 'Ein Nachbar, der mitgemessen wird', en: 'A neighbour that is monitored too' },
      text: {
        de: 'Nur rund 14 km nordnordwestlich steht der Nyamulagira, ebenfalls aktiv. Das Observatorium in Goma überwacht beide Vulkane zusammen.',
        en: 'Only about 14 km north-north-west stands Nyamulagira, also active. The observatory in Goma monitors both volcanoes together.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Was ist ein Grabenbruch?', en: 'What is a rift?' },
      text: {
        de: 'Wo ein Kontinent auseinandergezogen wird, sinkt ein Streifen der Erdkruste ab, und es entsteht ein Graben. Magma steigt in den Rissen auf. Der Nyiragongo ist ein Vulkan an so einem Graben, nicht an einer Subduktionszone.',
        en: 'Where a continent is pulled apart, a strip of crust sinks and a rift forms. Magma rises through the cracks. Nyiragongo is a volcano on such a rift, not above a subduction zone.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Lavasee?', en: 'What is a lava lake?' },
      text: {
        de: 'In manchen Kratern steigt so viel heißes Magma auf, dass es nicht erstarrt, sondern als See stehen bleibt. Der Spiegel steigt und fällt mit dem Magma darunter. Wenige Vulkane haben einen dauerhaften Lavasee.',
        en: 'In some craters so much hot magma rises that it does not solidify but stays as a lake. The surface rises and falls with the magma beneath. Few volcanoes have a lava lake that lasts.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
  ],
  sources: [
    {
      title: { de: 'Nyiragongo (223030)', en: 'Nyiragongo (223030)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=223030',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Volcano Watch: Central African Metropolis Again Threatened by Looming Volcanic Activity',
        en: 'Volcano Watch: Central African Metropolis Again Threatened by Looming Volcanic Activity',
      },
      publisher: {
        de: 'USGS Hawaiian Volcano Observatory, 16. April 2009',
        en: 'USGS Hawaiian Volcano Observatory, 16 April 2009',
      },
      url: 'https://www.usgs.gov/center-news/volcano-watch-central-african-metropolis-again-threatened-looming-volcanic-activity',
    },
    {
      title: {
        de: 'Nyiragongo, Democratic Republic of Congo, January 2002: a major eruption in the midst of a complex humanitarian emergency',
        en: 'Nyiragongo, Democratic Republic of Congo, January 2002: a major eruption in the midst of a complex humanitarian emergency',
      },
      publisher: {
        de: 'Komorowski, J.-C. und Karume, K., in: Loughlin, S. C. u. a. (Hrsg.), Global Volcanic Hazards and Risk, Cambridge University Press, 2015, S. 273–280',
        en: 'Komorowski, J.-C. and Karume, K., in: Loughlin, S. C. et al. (eds.), Global Volcanic Hazards and Risk, Cambridge University Press, 2015, pp. 273–280',
      },
      url: 'https://www.cambridge.org/core/books/global-volcanic-hazards-and-risk/nyiragongo-democratic-republic-of-congo-january-2002-a-major-eruption-in-the-midst-of-a-complex-humanitarian-emergency/EE7145DB04301FDF97555A1DF86834C4',
    },
    {
      title: {
        de: 'Eruption of the Nyiragongo volcano, 22 May 2021',
        en: 'Eruption of the Nyiragongo volcano, 22 May 2021',
      },
      publisher: {
        de: 'GeoRiskA, Königliches Museum für Zentralafrika (AfricaMuseum)',
        en: 'GeoRiskA, Royal Museum for Central Africa (AfricaMuseum)',
      },
      url: 'https://georiska.africamuseum.be/en/news/nyiragongo_eruption',
    },
    {
      title: {
        de: 'Precursor-free eruption triggered by edifice rupture at Nyiragongo volcano',
        en: 'Precursor-free eruption triggered by edifice rupture at Nyiragongo volcano',
      },
      publisher: {
        de: 'Smittarello, D. u. a., Nature 609 (7925), S. 83–88, 2022',
        en: 'Smittarello, D. et al., Nature 609 (7925), pp. 83–88, 2022',
      },
      url: 'https://doi.org/10.1038/s41586-022-05047-8',
    },
    {
      title: {
        de: 'Eruption des Nyiragongo 2021: Opferzahl und Betroffene',
        en: 'Nyiragongo eruption 2021: death toll and people affected',
      },
      publisher: {
        de: 'IFRC, Abschlussbericht des Nothilfeaufrufs MDRNYIRA21; Angaben des UN-Büros OCHA',
        en: 'IFRC, final report of emergency appeal MDRNYIRA21; figures from UN OCHA',
      },
      url: 'https://reliefweb.int/report/democratic-republic-congo/democratic-republic-congo-rwanda-emergency-appeal-mount-nyiragongo-eruption-complex-multi-hazard-emergency-appeal-ndeg-mdrnyira21-final-report',
    },
    {
      title: {
        de: 'UN says 20,000 homeless, 40 missing in DR Congo volcano aftermath',
        en: 'UN says 20,000 homeless, 40 missing in DR Congo volcano aftermath',
      },
      publisher: {
        de: 'Al Jazeera, 26. Mai 2021 (Angaben des UN-Büros OCHA)',
        en: 'Al Jazeera, 26 May 2021 (figures from UN OCHA)',
      },
      url: 'https://www.aljazeera.com/news/2021/5/26/un-says-20000-homeless-40-missing-in-dr-congo-volcano-aftermath',
    },
    {
      title: { de: 'Virunga National Park', en: 'Virunga National Park' },
      publisher: { de: 'UNESCO-Welterbezentrum', en: 'UNESCO World Heritage Centre' },
      url: 'https://whc.unesco.org/en/list/63/',
    },
    {
      title: { de: 'Nyiragongo Volcano Trek', en: 'Nyiragongo Volcano Trek' },
      publisher: { de: 'Virunga-Nationalpark', en: 'Virunga National Park' },
      url: 'https://visit.virunga.org/treks/nyiragongo-volcano-trek/',
    },
    {
      title: {
        de: 'Goma Volcanological Observatory (OVG)',
        en: 'Goma Volcanological Observatory (OVG)',
      },
      publisher: {
        de: 'World Organization of Volcano Observatories (WOVO), IAVCEI',
        en: 'World Organization of Volcano Observatories (WOVO), IAVCEI',
      },
      url: 'https://wovo.iavceivolcano.org/members-observatories-directory/goma-volcanological-observatory-observatoire-volcanologique-de-goma-lwiro/',
    },
    {
      title: { de: 'Mount Kilimanjaro, Tanzania', en: 'Mount Kilimanjaro, Tanzania' },
      publisher: {
        de: 'Geological Society of London, Plate Tectonic Stories (zum Ostafrikanischen Graben)',
        en: 'Geological Society of London, Plate Tectonic Stories (on the East African Rift)',
      },
      url: 'https://www.geolsoc.org.uk/science-and-policy/plate-tectonic-stories/mount-kilimanjaro/',
    },
    {
      title: {
        de: 'Present-day kinematics of the East African Rift',
        en: 'Present-day kinematics of the East African Rift',
      },
      publisher: {
        de: 'Saria, E., Calais, E., Stamps, D. S., Delvaux, D. und Hartnady, C. J. H., Journal of Geophysical Research: Solid Earth 119 (4), S. 3584–3600, 2014',
        en: 'Saria, E., Calais, E., Stamps, D. S., Delvaux, D. and Hartnady, C. J. H., Journal of Geophysical Research: Solid Earth 119 (4), pp. 3584–3600, 2014',
      },
      url: 'https://doi.org/10.1002/2013JB010901',
    },
    NYIRAGONGO_IMAGE_SOURCE,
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
  lastChecked: '2026-12-23',
};
