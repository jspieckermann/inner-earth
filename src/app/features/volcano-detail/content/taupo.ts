import { COMMON_SOURCES, gvpSource, literature } from './common-sources';
import { crossSectionFromTemplate } from './cross-section-templates';
import { northIslandMap } from './north-island-plate-map';
import { TAUPO_IMAGE, TAUPO_IMAGE_SOURCE } from './taupo-image';
import { TAUPO_MAP_GEO } from './taupo-map';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Taupō. Fachaussagen belegt durch die Quellen unten; Entwurf vom 24.12.2026.
 *
 * Uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Datum des letzten Ausbruchs: um 232 n. Chr. (Holz getöteter Bäume, vom Eisbohrkern gestützt); eine Studie hält die Radiokarbondaten für verfälscht.
 * - Alter des Ōruanui-Ausbruchs: 25.500 bis 25.700 Jahre → „rund 25.500 Jahre“.
 * - Zahl der Ausbrüche dazwischen: mindestens 27 (GNS).
 */
export const TAUPO: VolcanoDetailContent = {
  id: 'taupo',
  image: {
    ...TAUPO_IMAGE,
    alt: {
      de: 'Luftbild der Stadt Taupō in Neuseeland: links oben der tiefblaue See, aus dem der Waikato River durch die Stadt abfließt',
      en: 'Aerial view of the town of Taupō in New Zealand: the deep blue lake at the top left, with the Waikato River flowing out of it through the town',
    },
  },
  plateSetting: {
    de: 'In der Taupō-Vulkanzone, wo sich die Erdkruste über der abtauchenden Pazifischen Platte dehnt',
    en: 'In the Taupō Volcanic Zone, where the crust is stretched above the sinking Pacific Plate',
  },
  essentials: [
    {
      de: 'Der Taupō sieht nicht aus wie ein Vulkan: Er liegt unter dem größten See Neuseelands.',
      en: 'Taupō does not look like a volcano: it lies beneath New Zealand’s largest lake.',
    },
    {
      de: 'Vor rund 25.500 Jahren brach er in einem der größten Ausbrüche der jüngeren Erdgeschichte aus. Der Boden stürzte ein, und der See entstand.',
      en: 'About 25,500 years ago it produced one of the largest eruptions of recent geological history. The ground collapsed and the lake formed.',
    },
    {
      de: 'Der letzte große Ausbruch war um das Jahr 232. Glutlawinen verwüsteten das Land bis in rund 80 km Entfernung.',
      en: 'Its last major eruption was around the year 232. Glowing avalanches devastated the land up to about 80 km away.',
    },
    {
      de: 'Der Vulkan ruht, ist aber nicht erloschen. 2022 bebte und hob sich der Boden.',
      en: 'The volcano is dormant but not extinct. In 2022 the ground shook and rose.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Östlich der Nordinsel taucht die Pazifische Platte nach Westen ab. Dabei entsteht Magma, und die Erdkruste darüber wird auseinandergezogen und dünner.',
        en: 'East of the North Island the Pacific Plate sinks westwards. Magma forms in the process, and the crust above is pulled apart and thinned.',
      },
      {
        de: 'So entstand die Taupō-Vulkanzone. Sie reicht vom Ruapehu bis zur Vulkaninsel Whakaari vor der Küste. Unter dem Taupō sammelt sich besonders viel zähes, gasreiches Magma. Deshalb sind seine Ausbrüche selten, können aber gewaltig sein.',
        en: 'This created the Taupō Volcanic Zone. It stretches from Ruapehu to the volcanic island of Whakaari off the coast. A particularly large amount of sticky, gas-rich magma collects beneath Taupō. That is why its eruptions are rare but can be enormous.',
      },
    ],
    map: northIslandMap(TAUPO_MAP_GEO, 'taupo', {
      de: 'Östlich der Nordinsel taucht die Pazifische Platte ab; die Zacken zeigen in diese Richtung. Die Linie quer über die Insel gehört zu einem vereinfachten Plattenmodell. Sie folgt ungefähr der Taupō-Vulkanzone, in der sich die Erdkruste dehnt.',
      en: 'East of the North Island the Pacific Plate sinks; the teeth point in that direction. The line across the island belongs to a simplified plate model. It roughly follows the Taupō Volcanic Zone, where the crust is being stretched.',
    }),
  },
  structure: crossSectionFromTemplate('caldera', {
    title: {
      de: 'Vereinfachter Querschnitt durch die Taupō-Caldera von West nach Ost',
      en: 'Simplified cross-section through the Taupō caldera from west to east',
    },
    height: 0.6,
    seaLevel: 0.625,
    seaLabel: { de: 'Seespiegel', en: 'Lake level' },
    sides: { west: { de: 'West', en: 'West' }, east: { de: 'Ost', en: 'East' } },
    overrides: {
      magma: {
        text: {
          de: 'Einige Kilometer unter dem See liegt heißes, teilweise geschmolzenes Gestein. Bewegt es sich, bebt die Erde und der Boden hebt oder senkt sich.',
          en: 'Hot, partly molten rock lies a few kilometres beneath the lake. When it moves, the earth shakes and the ground rises or sinks.',
        },
      },
      conduit: {
        text: {
          de: 'Die Schlote der letzten Ausbrüche liegen verborgen am Grund des Sees.',
          en: 'The vents of the latest eruptions lie hidden on the lake floor.',
        },
      },
      caldera: {
        label: { de: 'Taupō-See', en: 'Lake Taupō' },
        text: {
          de: 'Der See füllt den Kessel, der vor rund 25.500 Jahren einbrach. Beim Ausbruch um 232 sackte der Boden noch einmal ab.',
          en: 'The lake fills the basin that collapsed about 25,500 years ago. In the eruption around 232 the ground sank once more.',
        },
        marker: [628, 293],
      },
      wall: {
        text: {
          de: 'Steile Ufer aus alten Lava- und Ascheschichten begrenzen den Kessel an vielen Stellen.',
          en: 'In many places steep shores of old lava and ash layers border the basin.',
        },
      },
    },
  }),
  timeline: [
    {
      from: -23500,
      approximate: true,
      text: {
        de: 'Ōruanui-Ausbruch: Rund 1.100 km³ Asche und Gestein werden ausgeworfen. Der Boden stürzt ein, später füllt sich der See.',
        en: 'Ōruanui eruption: about 1,100 km³ of ash and rock are thrown out. The ground collapses, and later the lake fills.',
      },
    },
    {
      from: 232,
      approximate: true,
      text: {
        de: 'Bisher letzter großer Ausbruch. Glutlawinen verwüsten das Land im Umkreis von rund 80 km.',
        en: 'Most recent major eruption. Glowing avalanches devastate the land within about 80 km.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch um das Jahr 232', en: 'The eruption around the year 232' },
    paragraphs: [
      {
        de: 'Neuseeland war damals noch unbewohnt. Niemand sah, wie der Vulkan unter dem See erwachte und Bims und Asche hoch in den Himmel schleuderte, insgesamt mehr als 120 km³.',
        en: 'New Zealand was still uninhabited at the time. Nobody saw the volcano beneath the lake wake up and hurl pumice and ash high into the sky, more than 120 km³ in all.',
      },
      {
        de: 'Gegen Ende raste eine Glutlawine am Boden nach allen Seiten. Sie zerstörte alles im Umkreis von rund 80 km.',
        en: 'Towards the end a glowing avalanche raced along the ground in every direction. It destroyed everything within about 80 km.',
      },
      {
        de: 'Das Jahr 232 ermittelten Forschende aus dem Holz von Bäumen, die der Ausbruch tötete. Asche des Taupō im Eis der Antarktis bestätigt diesen Zeitpunkt ungefähr.',
        en: 'Researchers worked out the year 232 from the wood of trees killed by the eruption. Ash from Taupō in the ice of Antarctica roughly confirms this date.',
      },
    ],
    note: {
      de: 'Ganz geklärt ist das Datum nicht. Eine andere Studie hält einen späteren Zeitpunkt für möglich.',
      en: 'The date is not entirely settled. Another study considers a later date possible.',
    },
  },
  people: [
    {
      title: { de: 'Ngātoroirangi', en: 'Ngātoroirangi' },
      text: {
        de: 'Nach der Überlieferung der Māori kam der Priester und Seefahrer Ngātoroirangi in diese Gegend. Ein großes Felsbild in der Mine Bay am See zeigt sein Gesicht.',
        en: 'According to Māori tradition the priest and navigator Ngātoroirangi came to this area. A large rock carving in Mine Bay on the lake shows his face.',
      },
    },
    {
      title: { de: 'Stadt am Vulkan', en: 'A town on a volcano' },
      text: {
        de: 'Am Nordufer liegt die Stadt Taupō. Der See ist ein beliebtes Ferienziel.',
        en: 'The town of Taupō lies on the northern shore. The lake is a popular holiday destination.',
      },
    },
  ],
  today: {
    asOf: '2026-12-24',
    paragraphs: [
      {
        de: 'Von Mai 2022 bis Anfang 2023 gab es unter dem See viele kleine Beben, und der Boden verformte sich. Zum ersten Mal hoben die Behörden deshalb die Warnstufe an. Ende Mai 2023 senkten sie sie wieder.',
        en: 'From May 2022 until early 2023 there were many small earthquakes beneath the lake, and the ground deformed. For the first time the authorities raised the alert level because of this. At the end of May 2023 they lowered it again.',
      },
      {
        de: 'Solche Unruhe ist am Taupō nicht selten: In den vergangenen 150 Jahren gab es 17 ähnliche Phasen, ohne Ausbruch.',
        en: 'Such unrest is not unusual at Taupō: there have been 17 similar episodes in the past 150 years, none of them followed by an eruption.',
      },
    ],
    monitoring: {
      label: { de: 'GeoNet, Neuseeland: Taupō', en: 'GeoNet, New Zealand: Taupō' },
      url: 'https://www.geonet.org.nz/about/volcano/taupo',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Der See liegt in der Mitte der Nordinsel. Ausgangsort ist die Stadt Taupō.',
        en: 'The lake lies in the centre of the North Island. The starting point is the town of Taupō.',
      },
    },
    {
      title: { de: 'Auf dem Wasser', en: 'On the water' },
      text: {
        de: 'Die Felsbilder in der Mine Bay sieht man nur vom Boot oder Kajak aus.',
        en: 'The rock carvings in Mine Bay can only be seen from a boat or kayak.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'In heißen Gebieten rund um den See immer auf den Wegen bleiben. Aktuelle Hinweise gibt GeoNet.',
        en: 'Always stay on the paths in the hot areas around the lake. GeoNet gives current advice.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Asche am anderen Ende der Welt', en: 'Ash at the other end of the world' },
      text: {
        de: 'Auch vom großen Ausbruch vor rund 25.500 Jahren liegt Asche im Eis der Antarktis.',
        en: 'Ash from the great eruption about 25,500 years ago also lies in the ice of Antarctica.',
      },
    },
    {
      title: { de: 'Ein junges Kunstwerk', en: 'A young work of art' },
      text: {
        de: 'Das Felsbild von Ngātoroirangi wirkt uralt. Der Schnitzer Matahi Whakataka-Brightwell schuf es erst zwischen 1976 und 1980.',
        en: 'The rock carving of Ngātoroirangi looks ancient. The carver Matahi Whakataka-Brightwell only made it between 1976 and 1980.',
      },
    },
  ],
  bridges: [
    {
      section: 'structure',
      title: { de: 'Was ist eine Caldera?', en: 'What is a caldera?' },
      text: {
        de: 'Leert ein riesiger Ausbruch die Magmakammer, bricht der Boden darüber ein. Der Kessel heißt Caldera. Am Taupō hat ihn ein See gefüllt.',
        en: 'When a huge eruption empties the magma chamber, the ground above it collapses. The basin is called a caldera. At Taupō a lake has filled it.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
      articlePath: '/knowledge/volcano-types',
      articleSection: 'caldera',
    },
    {
      section: 'essentials',
      title: { de: 'Was ist ein Supervulkan?', en: 'What is a supervolcano?' },
      text: {
        de: 'So nennt man Vulkane, die mindestens einmal mehr als 1.000 km³ Material ausgeworfen haben. Der Taupō gehört dazu.',
        en: 'This is the name for volcanoes that have thrown out more than 1,000 km³ of material at least once. Taupō is one of them.',
      },
      topic: { de: 'Ausbruchsstärke', en: 'Size of eruptions' },
      articlePath: '/knowledge/how-volcanoes-erupt',
      articleSection: 'eruption-size',
    },
  ],
  sources: [
    gvpSource('Taupo', 241070),
    literature(
      'New Zealand supereruption provides time marker for the Last Glacial Maximum in Antarctica',
      'Dunbar, N. W. et al., Scientific Reports 7, 2017',
      'https://doi.org/10.1038/s41598-017-11758-0',
    ),
    literature(
      'Volcanic glass from the 1.8 ka Taupō eruption (New Zealand) detected in Antarctic ice at ~ 230 CE',
      'Piva, S. B. et al., Scientific Reports 13, 2023',
      'https://doi.org/10.1038/s41598-023-42602-3',
    ),
    literature('Taupō: supervolcano and caldera', 'Te Papa Tongarewa, Museum of New Zealand', 'https://tepapa.govt.nz/discover-collections/read-watch-play/science-and-nature/taupo-supervolcano-and-caldera'),
    literature('Taupō Volcano', 'GNS Science, New Zealand', 'https://www.gns.cri.nz/assets/News-files/N-files/Taupo-Website-Sheet.pdf'),
    literature(
      'Ash buried in Antarctica puts date on Taupō supervolcano’s last big blow',
      'New Zealand Herald',
      'https://nzherald.co.nz/waikato-news/news/ash-buried-in-antarctica-puts-date-on-taupo-supervolcanos-last-big-blow/T4AVBLTRENCTDDRVVENX4SM66A',
    ),
    literature('Alert level raised at Taupō Volcano', 'GNS Science, New Zealand, 20 September 2022', 'https://www.gns.cri.nz/news/alert-level-raised-at-taupo-volcano-20-september-2022/'),
    literature('Alert level for Taupō volcano lowered to zero', 'Radio New Zealand (RNZ), 30 May 2023', 'https://www.rnz.co.nz/news/national/490994/alert-level-for-taupo-volcano-lowered-to-zero'),
    literature('Mine Bay Māori rock carvings', 'Tourism New Zealand', 'https://www.newzealand.com/uk/feature/mine-bay-rock-carving/'),
    TAUPO_IMAGE_SOURCE,
    ...COMMON_SOURCES,
  ],
  lastChecked: '2026-12-24',
};
