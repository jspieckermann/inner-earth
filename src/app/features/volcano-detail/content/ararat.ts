import { ARARAT_IMAGE, ARARAT_IMAGE_SOURCE } from './ararat-image';
import { ARARAT_MAP_GEO } from './ararat-map';
import { COMMON_SOURCES, gvpSource, literature } from './common-sources';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Ararat. Fachaussagen belegt durch die Quellen unten; Entwurf vom 24.12.2026.
 *
 * Uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - 1840: Die Vulkandaten führen einen Dampfausbruch; ältere Deutungen sehen nur Erdbeben und Bergsturz.
 * - Todesopfer 1840: 1.900 im Dorf Akori (NOAA), rund 10.000 durch das Erdbeben insgesamt → beide Zahlen mit Zuordnung.
 * - Höhe: 5.165 m (Vulkandaten), neuere Angaben 5.137 m → Text nennt „über 5.100 m“.
 */
export const ARARAT: VolcanoDetailContent = {
  id: 'ararat',
  image: {
    ...ARARAT_IMAGE,
    alt: {
      de: 'Der verschneite Große Ararat unter tiefblauem Himmel, gesehen von Armenien; davor eine flache, grüne Ebene',
      en: 'Snow-covered Greater Ararat under a deep blue sky, seen from Armenia, with a flat green plain in front',
    },
  },
  plateSetting: {
    de: 'Im Ostanatolischen Hochland, wo die Arabische und die Eurasische Platte zusammenstoßen',
    en: 'On the Eastern Anatolian Plateau, where the Arabian and Eurasian plates collide',
  },
  essentials: [
    {
      de: 'Der Ararat ist mit über 5.100 m der höchste Berg der Türkei. Auf Türkisch heißt er Ağrı Dağı.',
      en: 'At more than 5,100 m Mount Ararat is the highest mountain in Türkiye. Its Turkish name is Ağrı Dağı.',
    },
    {
      de: 'Er besteht aus zwei Vulkankegeln: dem Großen und dem Kleinen Ararat.',
      en: 'It is made up of two volcanic cones: Greater and Little Ararat.',
    },
    {
      de: 'Am 2. Juli 1840 bebte die Erde. Ein Bergsturz begrub das Dorf Akori; vermutlich brach dabei auch der Vulkan aus.',
      en: 'On 2 July 1840 the earth shook. A landslide buried the village of Akori, and the volcano probably erupted as well.',
    },
    {
      de: 'Viele verbinden den Berg mit der Arche Noah.',
      en: 'Many people link the mountain with Noah’s Ark.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Von Süden schiebt sich die Arabische Platte gegen die Eurasische Platte. Zwischen beiden wird das Hochland Ostanatoliens zusammengedrückt und angehoben. Die Kruste bekommt Risse, durch die Magma aufsteigen kann.',
        en: 'From the south the Arabian Plate pushes against the Eurasian Plate. Between them the highlands of Eastern Anatolia are squeezed and lifted. The crust cracks, and magma can rise through the cracks.',
      },
      {
        de: 'So entstanden in der Region mehrere große Vulkane, etwa Nemrut, Tendürek und Aragaz. Der Ararat ist der höchste von ihnen. Lavaströme und Asche bauten ihn Schicht um Schicht auf.',
        en: 'This created several large volcanoes in the region, such as Nemrut, Tendürek and Aragats. Ararat is the highest of them. Lava flows and ash built it up layer by layer.',
      },
    ],
    map: {
      geo: ARARAT_MAP_GEO,
      volcanoes: [
        { id: 'aragats', name: { de: 'Aragaz', en: 'Aragats' }, labelOffset: [12, 0] },
        { id: 'ararat', name: { de: 'Ararat', en: 'Mount Ararat' }, main: true, labelOffset: [18, 4] },
        { id: 'tenduruk-dagi', name: { de: 'Tendürek', en: 'Tendürek' }, labelOffset: [12, 14] },
        { id: 'nemrut-dagi', name: { de: 'Nemrut', en: 'Nemrut' }, labelOffset: [12, 0] },
      ],
      motion: {
        from: [208, 468],
        to: [208, 418],
        label: { x: 196, y: 428, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', anchor: 'end', small: true },
      },
      labels: [
        { x: 190, y: 160, text: { de: 'Türkei', en: 'Türkiye' }, tone: 'land', anchor: 'middle' },
        { x: 440, y: 76, text: { de: 'Armenien', en: 'Armenia' }, tone: 'land', anchor: 'middle' },
        { x: 500, y: 340, text: { de: 'Iran', en: 'Iran' }, tone: 'land', anchor: 'middle' },
        { x: 14, y: 398, text: { de: 'Arabische Platte', en: 'Arabian Plate' }, tone: 'plate' },
      ],
      caption: {
        de: 'Südwestlich des Ararat verläuft die Grenze zur Arabischen Platte, die nach Norden drückt. Die Linien stammen aus einem vereinfachten Plattenmodell. Zacken fehlen, weil hier Kontinente zusammenstoßen und kein Meeresboden mehr abtaucht.',
        en: 'South-west of Ararat runs the boundary of the Arabian Plate, which pushes north. The lines come from a simplified plate model. There are no teeth because continents collide here and no ocean floor is sinking any more.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Vereinfachter Querschnitt durch den Ararat von Nordwest nach Südost',
      en: 'Simplified cross-section through Mount Ararat from north-west to south-east',
    },
    height: 1.05,
    sides: {
      west: { de: 'Nordwest', en: 'North-west' },
      east: { de: 'Südost', en: 'South-east' },
    },
    overrides: {
      crater: {
        label: { de: 'Großer Ararat', en: 'Greater Ararat' },
        text: {
          de: 'Der Hauptgipfel ist über 5.100 m hoch.',
          en: 'The main summit is more than 5,100 m high.',
        },
        marker: [430, 34],
      },
      layers: {
        text: {
          de: 'Lavaströme und Lagen aus Asche haben den Berg aufgebaut.',
          en: 'Lava flows and layers of ash have built the mountain.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'glacier',
          label: { de: 'Eiskappe', en: 'Ice cap' },
          text: {
            de: 'Eine Eiskappe bedeckt den Hauptgipfel; das Eis zieht sich zurück.',
            en: 'An ice cap covers the main summit; the ice is retreating.',
          },
          shape: {
            d: 'M360 174L410 109L440 67L456 52L470 67L480 71L490 67L504 52L520 67L550 109L600 174L600 165L550 100L520 58L504 43L490 58L480 62L470 58L456 43L440 58L410 100L360 165Z',
            material: 'ice',
          },
          marker: [392, 122],
        },
      },
      {
        after: 'glacier',
        part: {
          id: 'little-ararat',
          label: { de: 'Kleiner Ararat', en: 'Little Ararat' },
          text: {
            de: 'Der zweite Kegel ist 3.896 m hoch und sehr gleichmäßig geformt.',
            en: 'The second cone is 3,896 m high and very evenly shaped.',
          },
          shape: { d: 'M672 236L706 204L738 158L752 158L786 214L836 290L740 268Z', material: 'strata' },
          marker: [745, 200],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -2450,
      approximate: true,
      text: {
        de: 'Ein Ausbruch ist durch geologische Spuren belegt.',
        en: 'Geological traces show that an eruption took place.',
      },
    },
    {
      from: -550,
      approximate: true,
      text: { de: 'Ein weiterer Ausbruch ist nachgewiesen.', en: 'Another eruption is on record.' },
    },
    {
      from: 1840,
      text: {
        de: 'Am 2. Juli erschüttert ein starkes Erdbeben den Berg. Ein Bergsturz zerstört Akori; dabei kommt es wohl zu einem Dampfausbruch.',
        en: 'On 2 July a strong earthquake shakes the mountain. A landslide destroys Akori, probably together with a steam-driven eruption.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der 2. Juli 1840', en: '2 July 1840' },
    paragraphs: [
      {
        de: 'Am Nordosthang des Ararat lagen das Dorf Akori und das Kloster St. Jakob. Am 2. Juli 1840 bebte die Erde mit einer Stärke von etwa 7,4.',
        en: 'The village of Akori and the monastery of St James stood on the north-eastern slope of Ararat. On 2 July 1840 an earthquake with a magnitude of about 7.4 struck.',
      },
      {
        de: 'Ein großer Teil des Hangs brach ab und begrub Dorf und Kloster. Der Schutt schoss mehr als 7 km weit und staute das Wasser in der Schlucht. In Akori starben nach Angaben der US-Behörde NOAA rund 1.900 Menschen. In der ganzen Region forderte das Erdbeben nach Schätzungen bis zu 10.000 Todesopfer.',
        en: 'A large part of the slope broke away and buried the village and the monastery. The debris travelled more than 7 km and dammed the water in the gorge. According to the US agency NOAA about 1,900 people died in Akori. Across the whole region the earthquake is estimated to have killed up to 10,000 people.',
      },
    ],
    note: {
      de: 'War es auch ein Vulkanausbruch? Das ist umstritten. Historische Berichte sprechen für eine Dampfexplosion und einen Glutstrom. Lange hielt man das Ereignis nur für ein Erdbeben mit Bergsturz.',
      en: 'Was it also a volcanic eruption? That is disputed. Historical reports point to a steam explosion and a pyroclastic flow. For a long time the event was seen only as an earthquake with a landslide.',
    },
  },
  people: [
    {
      title: { de: 'Die Arche Noah', en: 'Noah’s Ark' },
      text: {
        de: 'Nach der Bibel landete die Arche „auf den Bergen von Ararat“. Viele Expeditionen haben hier nach ihr gesucht. Gefunden wurde sie nie.',
        en: 'According to the Bible the ark came to rest “on the mountains of Ararat”. Many expeditions have searched for it here. It has never been found.',
      },
    },
    {
      title: { de: 'Symbol der Armenier', en: 'A symbol for Armenians' },
      text: {
        de: 'Der Berg liegt in der Türkei, ist aber von der armenischen Hauptstadt Jerewan gut zu sehen. Für die Armenier ist er ein wichtiges nationales Symbol.',
        en: 'The mountain lies in Türkiye but is clearly visible from Yerevan, the capital of Armenia. For Armenians it is an important national symbol.',
      },
    },
    {
      title: { de: 'Die Erstbesteigung', en: 'The first ascent' },
      text: {
        de: '1829 erreichte eine Gruppe um den Naturforscher Friedrich Parrot nach zwei vergeblichen Versuchen den Gipfel.',
        en: 'In 1829 a party led by the naturalist Friedrich Parrot reached the summit after two failed attempts.',
      },
    },
  ],
  today: {
    asOf: '2026-12-24',
    paragraphs: [
      {
        de: 'Der Ararat ist zurzeit ruhig. Die größte Gefahr in der Region sind starke Erdbeben. Sie können am Berg auch Bergstürze und Schlammströme auslösen, wie 1840.',
        en: 'Ararat is currently quiet. The greatest danger in the region is strong earthquakes. They can also set off landslides and mudflows on the mountain, as in 1840.',
      },
    ],
    monitoring: {
      label: { de: 'Global Volcanism Program: Ararat', en: 'Global Volcanism Program: Ararat' },
      url: 'https://volcano.si.edu/volcano.cfm?vn=213040',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Ausgangsort ist die Stadt Doğubayazıt im Osten der Türkei. Einen berühmten Blick auf den Berg hat man vom Kloster Chor Virap in Armenien.',
        en: 'The starting point is the town of Doğubayazıt in eastern Türkiye. There is a famous view of the mountain from the Khor Virap monastery in Armenia.',
      },
    },
    {
      title: { de: 'Besteigung', en: 'Climbing' },
      text: {
        de: 'Der Berg liegt im Grenzgebiet. Man braucht eine Genehmigung und einen zugelassenen Führer. Die meisten gehen über die Südroute.',
        en: 'The mountain lies in a border zone. You need a permit and an authorised guide. Most climbers take the southern route.',
      },
    },
    {
      title: { de: 'Beste Zeit', en: 'Best time to go' },
      text: {
        de: 'Juli bis Anfang September.',
        en: 'July to early September.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Oben liegt ein Gletscher, dort braucht man Steigeisen. Vorher die aktuellen Regeln und Reisehinweise prüfen.',
        en: 'There is a glacier near the top, where you need crampons. Check the current rules and travel advice beforehand.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Ein Berg im Wappen des Nachbarn', en: 'A mountain on the neighbour’s coat of arms' },
      text: {
        de: 'Der Ararat steht in der Türkei, schmückt aber das Staatswappen Armeniens.',
        en: 'Ararat stands in Türkiye but appears on the national coat of arms of Armenia.',
      },
    },
    {
      title: { de: 'Klein ist relativ', en: 'Little is relative' },
      text: {
        de: 'Der „Kleine“ Ararat ist mit 3.896 m höher als die Zugspitze.',
        en: 'At 3,896 m “Little” Ararat is higher than Germany’s highest mountain, the Zugspitze.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Vulkane ohne Meeresboden', en: 'Volcanoes without ocean floor' },
      text: {
        de: 'Viele Vulkane liegen dort, wo Meeresboden abtaucht. Am Ararat stoßen dagegen Kontinente zusammen. Auch dabei kann Magma aufsteigen.',
        en: 'Many volcanoes lie where ocean floor sinks. At Ararat, by contrast, continents collide. Magma can rise there too.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
      articlePath: '/knowledge/how-volcanoes-form',
      articleSection: 'subduction',
    },
    {
      section: 'famous',
      title: { de: 'Dampfausbruch', en: 'Steam-driven eruption' },
      text: {
        de: 'Trifft Wasser auf heißes Gestein, wird es schlagartig zu Dampf und sprengt den Boden auf. Dabei muss gar keine frische Lava austreten.',
        en: 'When water meets hot rock, it flashes to steam and blasts the ground apart. No fresh lava needs to come out at all.',
      },
      topic: { de: 'Ausbruchsarten', en: 'Types of eruptions' },
      articlePath: '/knowledge/how-volcanoes-erupt',
      articleSection: 'eruption-types',
    },
  ],
  sources: [
    gvpSource('Ararat', 213040),
    literature(
      'Holocene-historical volcanism and active faults as natural risk factors for Armenia and adjacent countries',
      'Karakhanian, A. et al., Journal of Volcanology and Geothermal Research 113, pp. 319–344, 2002',
      'https://doi.org/10.1016/S0377-0273(01)00264-5',
    ),
    literature('1840 Ahora earthquake and Mount Ararat', 'Università degli Studi di Milano, 2019', 'https://air.unimi.it/handle/2434/625867'),
    literature('Ararat', 'Encyclopaedia Iranica', 'https://www.iranicaonline.org/?p=5741'),
    literature(
      'Protocol concerning mountaineering activities of foreign national citizens',
      'Ministry of Foreign Affairs, Republic of Türkiye',
      'https://mfa.gov.tr/this-is-the-protocol-concerning-mountaineering-activities-of-foreign-national-citizens-for-tourism-and-sports-purposes-at-the-mo.en.mfa',
    ),
    ARARAT_IMAGE_SOURCE,
    ...COMMON_SOURCES,
  ],
  lastChecked: '2026-12-24',
};
