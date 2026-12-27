import { COMMON_SOURCES, gvpSource, literature } from './common-sources';
import { crossSectionFromTemplate } from './cross-section-templates';
import { ELBRUS_IMAGE, ELBRUS_IMAGE_SOURCE } from './elbrus-image';
import { ELBRUS_MAP_GEO } from './elbrus-map';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Elbrus. Fachaussagen belegt durch die Quellen unten; Entwurf vom 24.12.2026.
 *
 * Uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Letzter Ausbruch: um 50 n. Chr. mit rund 50 Jahren Unsicherheit, nur aus geologischen Spuren erschlossen.
 * - Tiefe der Magmakammer: je nach Studie 0–7 km bzw. 1–8 km, tiefere Quelle 15–40 km → „wenige Kilometer“.
 * - Ursache des Vulkanismus: Zusammenstoß der Platten; der genaue Ablauf im Erdmantel ist umstritten.
 * - „Höchster Berg Europas“ hängt davon ab, wo man die Grenze zu Asien zieht.
 */
export const ELBRUS: VolcanoDetailContent = {
  id: 'elbrus',
  image: {
    ...ELBRUS_IMAGE,
    alt: {
      de: 'Eine gerade Straße führt durch braunes Hügelland auf den verschneiten Elbrus mit seinen zwei Gipfeln zu',
      en: 'A straight road leads through brown hills towards snow-covered Mount Elbrus with its two summits',
    },
  },
  plateSetting: {
    de: 'Im Kaukasus, wo die Arabische und die Eurasische Platte zusammenstoßen',
    en: 'In the Caucasus, where the Arabian and Eurasian plates collide',
  },
  essentials: [
    {
      de: 'Der Elbrus im Kaukasus ist 5.642 m hoch. Er gilt meist als höchster Berg Europas.',
      en: 'Mount Elbrus in the Caucasus is 5,642 m high. It is usually regarded as Europe’s highest mountain.',
    },
    {
      de: 'Er ist ein Vulkan mit zwei Gipfeln. Der westliche ist etwas höher als der östliche.',
      en: 'It is a volcano with two summits. The western one is slightly higher than the eastern one.',
    },
    {
      de: 'Zuletzt brach er vor rund 2.000 Jahren aus.',
      en: 'It last erupted about 2,000 years ago.',
    },
    {
      de: 'Nahe dem Gipfel treten noch heute schwach Gase aus, und an den Hängen gibt es warme Quellen.',
      en: 'Weak gas emissions still occur near the summit today, and there are warm springs on its flanks.',
    },
    {
      de: 'Der Berg trägt große Gletscher. Sie werden kleiner.',
      en: 'The mountain carries large glaciers. They are shrinking.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Von Süden drückt die Arabische Platte gegen die Eurasische Platte. Der Zusammenstoß faltete den Kaukasus auf.',
        en: 'From the south the Arabian Plate pushes against the Eurasian Plate. The collision folded up the Caucasus mountains.',
      },
      {
        de: 'Der junge Vulkanismus im Großen Kaukasus hängt mit diesem Zusammenstoß zusammen. Wie genau das Magma entsteht, wird noch erforscht. Eine Erklärung: Ein Rest alten Meeresbodens riss ab und sank in die Tiefe. Dadurch stieg heißes Gestein aus dem Erdmantel auf und heizte die Erdkruste.',
        en: 'The young volcanic activity in the Greater Caucasus is linked to this collision. How exactly the magma forms is still being studied. One explanation is that a remnant of old ocean floor broke off and sank. Hot rock then rose from the Earth’s mantle and heated the crust.',
      },
      {
        de: 'Der heutige Elbrus ist rund 200.000 Jahre alt. Lange Ruhezeiten wechselten sich mit Ausbrüchen ab.',
        en: 'Today’s Elbrus is about 200,000 years old. Long quiet periods alternated with eruptions.',
      },
    ],
    map: {
      geo: ELBRUS_MAP_GEO,
      volcanoes: [
        { id: 'elbrus', name: { de: 'Elbrus', en: 'Mount Elbrus' }, main: true, labelOffset: [18, -12] },
        { id: 'kazbek', name: { de: 'Kasbek', en: 'Kazbek' }, labelOffset: [12, 5] },
        { id: 'samsari-volcanic-center', name: { de: 'Samsari', en: 'Samsari' }, labelOffset: [12, 5] },
        { id: 'aragats', name: { de: 'Aragaz', en: 'Aragats' }, labelOffset: [12, 5] },
      ],
      motion: {
        from: [560, 462],
        to: [560, 410],
        label: { x: 632, y: 396, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', anchor: 'end', small: true },
      },
      labels: [
        { x: 20, y: 200, text: { de: 'Schwarzes Meer', en: 'Black Sea' }, tone: 'muted' },
        { x: 400, y: 60, text: { de: 'Russland', en: 'Russia' }, tone: 'land', anchor: 'middle' },
        { x: 290, y: 270, text: { de: 'Georgien', en: 'Georgia' }, tone: 'land', anchor: 'middle' },
      ],
      caption: {
        de: 'Der Elbrus steht im Großen Kaukasus. Der Pfeil zeigt vereinfacht, wie die Arabische Platte von Süden nach Norden drückt. Ihre Grenze liegt weiter südlich, außerhalb der Karte.',
        en: 'Mount Elbrus stands in the Greater Caucasus. The arrow shows in simplified form how the Arabian Plate pushes from south to north. Its boundary lies further south, outside the map.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Vereinfachter Querschnitt durch den Elbrus von West nach Ost',
      en: 'Simplified cross-section through Mount Elbrus from west to east',
    },
    height: 1.05,
    sides: { west: { de: 'West', en: 'West' }, east: { de: 'Ost', en: 'East' } },
    overrides: {
      magma: {
        text: {
          de: 'Messungen deuten auf eine Magmakammer in wenigen Kilometern Tiefe hin. Darunter liegt wohl eine zweite, tiefere Quelle.',
          en: 'Measurements point to a magma chamber a few kilometres down. A second, deeper source probably lies beneath it.',
        },
      },
      crater: {
        label: { de: 'Westgipfel', en: 'Western summit' },
        text: {
          de: 'Der höchste Punkt des Berges, 5.642 m hoch. Eis und Schnee bedecken ihn das ganze Jahr.',
          en: 'The highest point of the mountain, at 5,642 m. Ice and snow cover it all year round.',
        },
        marker: [430, 34],
      },
      layers: {
        text: {
          de: 'Der Kegel wuchs aus vielen Lavaströmen und Ascheschichten. Der längste Strom reicht rund 24 km den Nordosthang hinab.',
          en: 'The cone grew from many lava flows and layers of ash. The longest flow reaches about 24 km down the north-east flank.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'east-summit',
          label: { de: 'Ostgipfel', en: 'Eastern summit' },
          text: {
            de: 'Der etwas niedrigere zweite Gipfel. Ihn erreichte 1829 der Kabardiner Kilar Chaschirow als Erster.',
            en: 'The slightly lower second summit. In 1829 the Kabardian Kilar Khashirov was the first to reach it.',
          },
          shape: { d: 'M524 78L548 64L566 62L590 92L624 144L668 233L600 174L550 109Z', material: 'strata' },
          marker: [610, 74],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'glaciers',
          label: { de: 'Gletscher', en: 'Glaciers' },
          text: {
            de: 'Der Elbrus trug 2017 noch rund 112 km² Eis. Bei einem Ausbruch könnte es schmelzen und Schlammströme auslösen.',
            en: 'In 2017 Elbrus still carried about 112 km² of ice. In an eruption it could melt and set off mudflows.',
          },
          shape: { d: 'M330 193L360 165L410 100L440 58L456 43L470 58L480 62L490 58L504 43L520 58L526 67L548 55L566 53L590 83L624 135L646 179L646 188L624 144L590 92L566 62L548 64L526 76L520 67L504 52L490 67L480 71L470 67L456 52L440 67L410 109L360 174L330 202Z', material: 'ice' },
          marker: [356, 140],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 50,
      approximate: true,
      text: {
        de: 'Letzter bekannter Ausbruch. Er ist nur aus geologischen Spuren bekannt, das Datum ist auf rund 50 Jahre unsicher.',
        en: 'Last known eruption. It is known only from geological traces, and the date is uncertain by about 50 years.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Ein Ausbruch ohne Augenzeugen', en: 'An eruption without eyewitnesses' },
    paragraphs: [
      {
        de: 'Vor rund 2.000 Jahren, zur Zeit des Römischen Reiches, brach der Elbrus zum bisher letzten Mal aus. Einen Bericht von Augenzeugen kennen wir nicht.',
        en: 'About 2,000 years ago, at the time of the Roman Empire, Elbrus erupted for the last time so far. We know of no eyewitness report.',
      },
      {
        de: 'Dass es ihn gab, verrät das Gestein: Die jüngsten Lavaströme am Berg sehen noch frisch aus. Aus solchen Spuren haben Fachleute den Zeitpunkt ungefähr bestimmt.',
        en: 'The rock reveals that it happened: the youngest lava flows on the mountain still look fresh. From traces like these, scientists have roughly worked out the date.',
      },
    ],
    note: {
      de: 'Aus den Jahrhunderten danach ist kein Ausbruch sicher belegt.',
      en: 'No eruption is reliably documented from the centuries since.',
    },
  },
  people: [
    {
      title: { de: 'Der Erste auf dem Gipfel', en: 'First to the summit' },
      text: {
        de: '1829 führte General Emmanuel eine Expedition an den Elbrus. Der Kabardiner Kilar Chaschirow erreichte dabei den Ostgipfel. Der Westgipfel folgte 1874 durch eine britische Gruppe.',
        en: 'In 1829 General Emmanuel led an expedition to Elbrus. The Kabardian Kilar Khashirov reached the eastern summit. A British party followed on the western summit in 1874.',
      },
    },
    {
      title: { de: 'Wasser aus dem Eis', en: 'Water from the ice' },
      text: {
        de: 'Die Gletscher speisen Flüsse im Kaukasus, darunter den Kuban.',
        en: 'The glaciers feed rivers in the Caucasus, including the Kuban.',
      },
    },
  ],
  today: {
    asOf: '2026-12-24',
    paragraphs: [
      {
        de: 'Der Elbrus ruht, gilt aber nicht als erloschen. Fachleute messen Verformungen des Gesteins und Beben unter dem Berg. Auffällig viele Erdbeben gibt es nicht.',
        en: 'Elbrus is dormant but not considered extinct. Scientists measure deformation of the rock and earthquakes beneath the mountain. There is no striking number of earthquakes.',
      },
      {
        de: 'Bei einem neuen Ausbruch wäre vor allem das Eis gefährlich: Schmelzwasser könnte große Schlammströme in die Täler schicken.',
        en: 'In a new eruption the ice would be the main danger: meltwater could send large mudflows into the valleys.',
      },
    ],
    monitoring: {
      label: { de: 'Global Volcanism Program: Elbrus', en: 'Global Volcanism Program: Elbrus' },
      url: 'https://volcano.si.edu/volcano.cfm?vn=214010',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Die Südseite erreicht man über das Tal bei Terskol. In Azau auf rund 2.350 m beginnt eine Seilbahn.',
        en: 'The south side is reached through the valley near Terskol. A cable car starts at Azau, at about 2,350 m.',
      },
    },
    {
      title: { de: 'Besteigung', en: 'Climbing' },
      text: {
        de: 'Der Weg führt über Gletscher in große Höhe. Er ist nur etwas für erfahrene und an die Höhe gewöhnte Bergsteiger mit Führung.',
        en: 'The route crosses glaciers at high altitude. It is only for experienced, acclimatised climbers with a guide.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Das Wetter schlägt schnell um. Vor jeder Reise die aktuellen Reisehinweise des eigenen Außenministeriums für Russland lesen.',
        en: 'The weather changes quickly. Before any trip, read your own foreign ministry’s current travel advice for Russia.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Europa oder Asien?', en: 'Europe or Asia?' },
      text: {
        de: 'Wo Europa endet, ist nicht eindeutig festgelegt. Zieht man die Grenze nördlich des Kaukasus, ist der Mont Blanc der höchste Berg Europas.',
        en: 'Where Europe ends is not clearly defined. If the border is drawn north of the Caucasus, Mont Blanc is Europe’s highest mountain.',
      },
    },
    {
      title: { de: 'Zwei Gipfel, ein Vulkan', en: 'Two summits, one volcano' },
      text: {
        de: 'Beide Gipfel gehören zum selben Vulkan.',
        en: 'Both summits belong to the same volcano.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Wenn Kontinente zusammenstoßen', en: 'When continents collide' },
      text: {
        de: 'Stoßen zwei Kontinente zusammen, falten sich Gebirge auf. Manchmal entstehen dabei auch Vulkane, wie der Elbrus.',
        en: 'When two continents collide, mountains fold up. Sometimes volcanoes form as well, such as Elbrus.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
      articlePath: '/knowledge/how-volcanoes-form',
      articleSection: 'subduction',
    },
    {
      section: 'today',
      title: { de: 'Ruhend oder erloschen?', en: 'Dormant or extinct?' },
      text: {
        de: 'Ein Vulkan kann Tausende Jahre ruhen und dann wieder ausbrechen. Warme Quellen und Gase zeigen, dass der Elbrus im Inneren noch heiß ist.',
        en: 'A volcano can rest for thousands of years and then erupt again. Warm springs and gases show that Elbrus is still hot inside.',
      },
      topic: { de: 'Vulkanstatus', en: 'Volcano status' },
      articlePath: '/knowledge/hazards',
      articleSection: 'forecasting',
    },
  ],
  sources: [
    gvpSource('Elbrus', 214010),
    literature('Elbrus (214010)', 'DECADE / EarthChem', 'https://decade.earthchem.org/d/214010'),
    literature(
      'Age of the magma chamber and its physicochemical state under Elbrus Greater Caucasus, Russia using zircon petrochronology and modeling insights',
      'Bindeman, I. N. et al., Scientific Reports 13, 2023',
      'https://doi.org/10.1038/s41598-023-36793-y',
    ),
    literature('Geochronology of eruptions and parental magma sources of Elbrus volcano, the Greater Caucasus: K-Ar and Sr-Nd-Pb isotope data', 'Lebedev, V. A. et al., Geochemistry International 48, pp. 41–67, 2010', 'https://doi.org/10.1134/s0016702910010039'),
    literature('Contemporary State of the Elbrus Volcanic Center (The Northern Caucasus)', 'Milyukov, V. et al., Pageoph Topical Volumes, pp. 295–313, 2018', 'https://doi.org/10.1007/978-3-319-96277-1_21'),
    literature('Volume Changes of Elbrus Glaciers From 1997 to 2017', 'Kutuzov, S. et al., Frontiers in Earth Science 7, 2019', 'https://doi.org/10.3389/feart.2019.00153'),
    literature(
      'Military scientific expedition of 1829 to the foot of Elbrus led by G. A. Emanuel: significance, myths',
      'The New Past 2/2023, Southern Federal University',
      'https://newpast.sfedu.ru/en/archive/for-whom-the-bell-tolls-2-2023/military-scientific-expedition-of-1829-to-the-foot-of-elbrus-leaded-by-g-a-emanuel-significance-myth/',
    ),
    ELBRUS_IMAGE_SOURCE,
    ...COMMON_SOURCES,
  ],
  lastChecked: '2026-12-24',
};
