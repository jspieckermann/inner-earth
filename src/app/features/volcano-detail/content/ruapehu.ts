import { COMMON_SOURCES, gvpSource, literature } from './common-sources';
import { crossSectionFromTemplate } from './cross-section-templates';
import { northIslandMap } from './north-island-plate-map';
import { RUAPEHU_IMAGE, RUAPEHU_IMAGE_SOURCE } from './ruapehu-image';
import { RUAPEHU_MAP_GEO } from './ruapehu-map';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Ruapehu. Fachaussagen belegt durch die Quellen unten; Entwurf vom 24.12.2026.
 *
 * Uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Alter: „mindestens 250.000 Jahre“ (GNS, DOC); einzelne Studien nennen 230.000 oder über 340.000 Jahre.
 * - 24.12.1953: Dammbruch gegen 20 Uhr (USGS); 22:21 Uhr ist der Zeitpunkt des Zugunglücks, nicht des Dammbruchs.
 * - Aktuelle Warnstufe bewusst nicht genannt (ändert sich mit der Aktivität).
 */
export const RUAPEHU: VolcanoDetailContent = {
  id: 'ruapehu',
  image: {
    ...RUAPEHU_IMAGE,
    alt: {
      de: 'Der verschneite Gipfel des Ruapehu direkt von oben: in der Mitte der dunkle Kratersee, ringsum Grate und Rinnen im Schnee',
      en: 'The snow-covered summit of Mount Ruapehu seen from directly above: the dark crater lake in the middle, surrounded by ridges and gullies in the snow',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Pazifische Platte unter die Nordinsel Neuseelands abtaucht',
    en: 'Above the zone where the Pacific Plate sinks beneath New Zealand’s North Island',
  },
  essentials: [
    {
      de: 'Der Ruapehu ist mit 2.797 m der höchste Berg der Nordinsel Neuseelands.',
      en: 'At 2,797 m Ruapehu is the highest mountain on New Zealand’s North Island.',
    },
    {
      de: 'In seinem Krater liegt ein warmer See. Die Māori nennen ihn Te Wai ā-moe.',
      en: 'A warm lake lies in its crater. Its Māori name is Te Wai ā-moe.',
    },
    {
      de: 'Bricht der Rand des Sees, stürzen Schlammströme ins Tal. 1953 riss ein solcher Strom bei Tangiwai eine Eisenbahnbrücke mit; 151 Menschen starben.',
      en: 'If the rim of the lake breaks, mudflows rush down the valleys. In 1953 one of them swept away a railway bridge at Tangiwai and 151 people died.',
    },
    {
      de: 'Zuletzt brach er am 25. September 2007 aus.',
      en: 'It last erupted on 25 September 2007.',
    },
    {
      de: 'An seinen Hängen liegen Skigebiete und die einzigen Gletscher der Nordinsel.',
      en: 'Its slopes are home to ski fields and the only glaciers on the North Island.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Östlich der Nordinsel taucht die Pazifische Platte nach Westen ab. In großer Tiefe gibt sie Wasser ab. Dadurch schmilzt das heiße Gestein darüber teilweise, und Magma steigt auf.',
        en: 'East of the North Island the Pacific Plate sinks westwards. Deep down it releases water. This makes the hot rock above it partly melt, and magma rises.',
      },
      {
        de: 'Der Ruapehu steht am südlichen Ende der Taupō-Vulkanzone. Er ist seit mindestens 250.000 Jahren aktiv und wuchs in vier großen Phasen aus Lava und Asche.',
        en: 'Ruapehu stands at the southern end of the Taupō Volcanic Zone. It has been active for at least 250,000 years and grew from lava and ash in four main phases.',
      },
    ],
    map: northIslandMap(RUAPEHU_MAP_GEO, 'ruapehu', {
      de: 'Östlich der Nordinsel taucht die Pazifische Platte ab; die Zacken zeigen in diese Richtung. Die Linie quer über die Insel gehört zu einem vereinfachten Plattenmodell. Sie folgt ungefähr der Zone, in der sich die Erdkruste dehnt.',
      en: 'East of the North Island the Pacific Plate sinks; the teeth point in that direction. The line across the island belongs to a simplified plate model. It roughly follows the zone where the crust is being stretched.',
    }),
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Vereinfachter Querschnitt durch den Ruapehu von West nach Ost',
      en: 'Simplified cross-section through Mount Ruapehu from west to east',
    },
    height: 0.95,
    craterWidth: 1.3,
    sides: { west: { de: 'West', en: 'West' }, east: { de: 'Ost', en: 'East' } },
    overrides: {
      crater: {
        text: {
          de: 'Der aktive Krater liegt zwischen mehreren Gipfeln. Zwischen den Ausbrüchen füllt er sich mit Wasser.',
          en: 'The active crater lies between several peaks. Between eruptions it fills with water.',
        },
        marker: [410, 50],
      },
      layers: {
        text: {
          de: 'Lagen aus Lava und Asche haben den Berg in vier großen Phasen aufgebaut. Das Gestein heißt Andesit.',
          en: 'Layers of lava and ash built the mountain in four main phases. The rock is called andesite.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'crater-lake',
          label: { de: 'Kratersee', en: 'Crater lake' },
          text: {
            de: 'Der See Te Wai ā-moe wird von unten geheizt. Seine Temperatur verrät viel über den Zustand des Vulkans.',
            en: 'The lake Te Wai ā-moe is heated from below. Its temperature reveals a lot about the state of the volcano.',
          },
          shape: { d: 'M456 84L504 84L493 90L480 94L467 90Z', material: 'water' },
          marker: [550, 50],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 1945,
      text: {
        de: 'Ein Ausbruch hinterlässt am Rand des Kratersees einen Wall aus Asche und Schutt.',
        en: 'An eruption leaves a wall of ash and debris at the edge of the crater lake.',
      },
    },
    {
      from: 1953,
      text: {
        de: 'Am 24. Dezember bricht der Rand des Sees. Ein Schlammstrom zerstört die Bahnbrücke bei Tangiwai; 151 Menschen sterben.',
        en: 'On 24 December the edge of the lake breaks. A mudflow destroys the railway bridge at Tangiwai and 151 people die.',
      },
    },
    {
      from: 1995,
      to: 1996,
      text: {
        de: 'Kräftige Ausbrüche leeren den Kratersee und schleudern Asche und heiße Blöcke in die Luft.',
        en: 'Strong eruptions empty the crater lake and hurl ash and hot blocks into the air.',
      },
    },
    {
      from: 2007,
      text: {
        de: 'Am 18. März bricht der Rand des Sees erneut, niemand kommt zu Schaden. Am 25. September folgt der bisher letzte Ausbruch.',
        en: 'On 18 March the edge of the lake breaks again and nobody is hurt. The most recent eruption follows on 25 September.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Das Unglück von Tangiwai', en: 'The Tangiwai disaster' },
    paragraphs: [
      {
        de: 'Am Heiligabend 1953 brach der Vulkan nicht aus. Trotzdem kostete er 151 Menschen das Leben.',
        en: 'On Christmas Eve 1953 the volcano did not erupt. Even so, it cost 151 people their lives.',
      },
      {
        de: 'Gegen 20 Uhr gab der Damm am Rand des Kratersees nach. Das Wasser riss Eis, Asche und Gestein mit und schoss als Schlammstrom ins Tal. Gut zwei Stunden später traf er die Eisenbahnbrücke von Tangiwai.',
        en: 'At about 8 pm the dam at the edge of the crater lake gave way. The water swept up ice, ash and rock and shot down the valley as a mudflow. A good two hours later it hit the railway bridge at Tangiwai.',
      },
      {
        de: 'Wenige Minuten danach, gegen 22:21 Uhr, kam ein Zug mit 285 Menschen an Bord. Er stürzte in den Fluss.',
        en: 'A few minutes after that, at about 10:21 pm, a train with 285 people on board arrived. It plunged into the river.',
      },
    ],
    note: {
      de: 'Heute warnen Messgeräte vor solchen Schlammströmen. Als der Rand des Sees im März 2007 erneut brach, wurde niemand verletzt.',
      en: 'Today instruments warn of such mudflows. When the rim of the lake broke again in March 2007, nobody was injured.',
    },
  },
  people: [
    {
      title: { de: 'Heilige Berge', en: 'Sacred mountains' },
      text: {
        de: 'Für die Māori der Region sind diese Berge heilig. 1887 schenkte Te Heuheu Tūkino vom Stamm Ngāti Tūwharetoa die Gipfel dem Volk von Neuseeland.',
        en: 'For the Māori of the region these mountains are sacred. In 1887 Te Heuheu Tūkino of the Ngāti Tūwharetoa tribe gave the summits to the people of New Zealand.',
      },
    },
    {
      title: { de: 'Der erste Nationalpark', en: 'The first national park' },
      text: {
        de: 'Aus der Schenkung entstand der Tongariro-Nationalpark, der erste des Landes. Er ist Welterbe wegen seiner Natur und seiner Bedeutung für die Māori.',
        en: 'The gift led to Tongariro National Park, the country’s first. It is a World Heritage Site for both its nature and its meaning to the Māori.',
      },
    },
    {
      title: { de: 'Ski auf dem Vulkan', en: 'Skiing on a volcano' },
      text: {
        de: 'Am Ruapehu liegen die großen Skigebiete Whakapapa und Tūroa. Ein Warnsystem meldet dort Ausbrüche.',
        en: 'Ruapehu has two large ski fields, Whakapapa and Tūroa. A system there detects eruptions and warns skiers.',
      },
    },
  ],
  today: {
    asOf: '2026-12-24',
    paragraphs: [
      {
        de: 'GeoNet überwacht den Ruapehu mit Seismometern, GPS und Messungen von Gas und Seewasser. Der Kratersee wird immer wieder wärmer und kühlt dann ab; das ist normal. 2022 war der Vulkan zeitweise deutlich unruhiger.',
        en: 'GeoNet monitors Ruapehu with seismometers, GPS and measurements of gas and lake water. The crater lake repeatedly warms up and then cools; this is normal. In 2022 the volcano was much more restless for a while.',
      },
      {
        de: 'Die größten Gefahren sind plötzliche Dampfexplosionen am Kratersee, herausgeschleuderte Blöcke und Schlammströme.',
        en: 'The main hazards are sudden steam explosions at the crater lake, flying blocks and mudflows.',
      },
    ],
    monitoring: {
      label: { de: 'GeoNet, Neuseeland: Ruapehu', en: 'GeoNet, New Zealand: Ruapehu' },
      url: 'https://www.geonet.org.nz/about/volcano/ruapehu',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Der Berg liegt im Tongariro-Nationalpark in der Mitte der Nordinsel.',
        en: 'The mountain lies in Tongariro National Park in the centre of the North Island.',
      },
    },
    {
      title: { de: 'Beste Zeit', en: 'Best time to go' },
      text: {
        de: 'Zum Wandern der Südsommer, zum Skifahren der Südwinter.',
        en: 'The southern summer for hiking, the southern winter for skiing.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Rund um den Kratersee gelten je nach Lage Sperrzonen. Vor jeder Tour die Hinweise der Naturschutzbehörde DOC und von GeoNet lesen.',
        en: 'Exclusion zones apply around the crater lake, depending on the situation. Read the advice of the Department of Conservation (DOC) and GeoNet before every trip.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Eis und Feuer', en: 'Ice and fire' },
      text: {
        de: 'Acht Gletscher am Ruapehu tragen einen Namen. Andere Gletscher gibt es auf der Nordinsel nicht.',
        en: 'Eight glaciers on Ruapehu have names. There are no other glaciers on the North Island.',
      },
    },
    {
      title: { de: 'Ein geschenkter Park', en: 'A park given as a gift' },
      text: {
        de: 'Der Tongariro-Nationalpark war bei seiner Gründung der vierte Nationalpark der Welt.',
        en: 'When it was founded, Tongariro National Park was the fourth national park in the world.',
      },
    },
  ],
  bridges: [
    {
      section: 'famous',
      title: { de: 'Was ist ein Lahar?', en: 'What is a lahar?' },
      text: {
        de: 'Ein Lahar ist ein Schlammstrom aus Wasser, Asche und Gestein an einem Vulkan. Er kann auch ohne Ausbruch entstehen, wie 1953 am Ruapehu.',
        en: 'A lahar is a mudflow of water, ash and rock on a volcano. It can form even without an eruption, as at Ruapehu in 1953.',
      },
      topic: { de: 'Was ein Vulkan ausstößt', en: 'What volcanoes eject' },
      articlePath: '/knowledge/what-volcanoes-eject',
      articleSection: 'lahars',
    },
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Taucht eine Platte unter eine andere ab, nennt man das Subduktion. Sie speist auch den Ruapehu mit Magma.',
        en: 'When one plate sinks beneath another, this is called subduction. It also supplies Ruapehu with magma.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
      articlePath: '/knowledge/how-volcanoes-form',
      articleSection: 'subduction',
    },
  ],
  sources: [
    gvpSource('Ruapehu', 241100),
    literature(
      'Volcano Fact Sheet: Mt Ruapehu',
      'GNS Science, New Zealand',
      'https://www.gns.cri.nz/assets/Our-Science/Subfiles/Natural-Hazards-and-Risks/Subfiles/Volcanoes/Volcano-Fact-Sheet-Ruapehu.pdf',
    ),
    literature(
      'Lahars of Ruapehu volcano, New Zealand: risk mitigation',
      'Annals of Glaciology, Cambridge University Press',
      'https://www.cambridge.org/core/product/AD4A60DFAAA2B410FECE00DEC4DD1117/core-reader',
    ),
    literature('Remembering the Ruapehu eruptions – 25 years on', 'GeoNet, New Zealand', 'https://www.geonet.org.nz/news/5tLqMVFXpvYHxor2kq4VqE'),
    literature(
      'Volcano Watch: Important lessons from a deadly lahar in New Zealand 60 years ago',
      'U.S. Geological Survey, Hawaiian Volcano Observatory',
      'https://www.usgs.gov/center-news/important-lessons-a-deadly-lahar-new-zealand-60-years-ago',
    ),
    literature(
      'Central North Island volcanoes',
      'Department of Conservation (DOC), New Zealand',
      'https://www.doc.govt.nz/parks-and-recreation/places-to-go/central-north-island/places/tongariro-national-park/about-tongariro-national-park/central-north-island-volcanoes/',
    ),
    literature('Tongariro National Park', 'UNESCO World Heritage Centre', 'https://whc.unesco.org/en/list/421/'),
    literature('Evolving together: Tongariro', 'UNESCO World Heritage Centre', 'https://whc.unesco.org/en/story-tongariro/'),
    RUAPEHU_IMAGE_SOURCE,
    ...COMMON_SOURCES,
  ],
  lastChecked: '2026-12-24',
};
