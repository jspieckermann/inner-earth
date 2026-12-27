import { HOW_VOLCANOES_FORM_GRAPHICS } from '../graphics/how-volcanoes-form-graphics';
import type { KnowledgeChapterContent } from '../knowledge-content';
import { HOW_VOLCANOES_FORM_IMAGE, HOW_VOLCANOES_FORM_IMAGE_SOURCE } from './how-volcanoes-form-image';
import { literature } from './literature';

/** Kapitel 2 „Wie entsteht ein Vulkan?“. Die Beschriftungen der Bilder stehen in `graphics/how-volcanoes-form-graphics.ts`. */
export const HOW_VOLCANOES_FORM: KnowledgeChapterContent = {
  image: HOW_VOLCANOES_FORM_IMAGE,
  lead: {
    de: 'Vulkane stehen nicht zufällig in der Landschaft. Warum es sie an manchen Orten oft gibt und an anderen gar nicht.',
    en: 'Volcanoes do not stand just anywhere. Why some places have many of them and others have none at all.',
  },
  keyPoints: [
    { de: 'Die äußere Schale der Erde ist in Platten zerbrochen, die sich langsam bewegen.', en: 'The Earth’s outer shell is broken into plates that move slowly.' },
    { de: 'Die meisten Vulkane liegen dort, wo sich zwei Platten treffen.', en: 'Most volcanoes lie where two plates meet.' },
    {
      de: 'Magma entsteht, wo Platten auseinanderdriften, wo eine Platte abtaucht und über Hotspots.',
      en: 'Magma forms where plates drift apart, where one plate sinks and above hotspots.',
    },
    { de: 'Unter den Platten liegt kein Meer aus Magma, sondern überwiegend festes Gestein.', en: 'There is no sea of magma beneath the plates, but mostly solid rock.' },
  ],
  sections: [
    {
      id: 'plate-tectonics',
      heading: { de: 'Das Puzzle der Erdoberfläche', en: 'The puzzle of the Earth’s surface' },
      intro: [
        {
          de: 'Die äußere Schale der Erde ist nicht aus einem Stück. Sie ist zerbrochen wie ein Puzzle aus sieben großen und vielen kleinen Teilen. Diese Teile heißen tektonische Platten. Sie sind meist rund 100 Kilometer dick und tragen Kontinente und Meeresböden.',
          en: 'The Earth’s outer shell is not made in one piece. It is broken like a puzzle with seven large pieces and many small ones. These pieces are called tectonic plates. Most are around 100 kilometres thick, and they carry the continents and ocean floors.',
        },
        {
          de: 'Die Platten bewegen sich jedes Jahr um einige Zentimeter, etwa so schnell, wie Fingernägel wachsen. Auf der Karte siehst du, was das mit Vulkanen zu tun hat: Die meisten liegen an den Grenzen der Platten.',
          en: 'The plates move by a few centimetres every year, about as fast as fingernails grow. The map shows what this has to do with volcanoes: most of them lie along the plate boundaries.',
        },
      ],
      graphic: HOW_VOLCANOES_FORM_GRAPHICS['plate-map'],
      after: [
        {
          de: 'Schwimmen die Platten also auf Magma? Nein. Unter ihnen liegt der Erdmantel, und der ist überwiegend fest. Er ist aber so heiß, dass er sich über Millionen Jahre langsam verformt. Nur an bestimmten Orten schmilzt ein kleiner Teil davon. Drei solche Orte sind besonders wichtig: wo Platten auseinanderdriften, wo eine Platte abtaucht und über Hotspots.',
          en: 'So do the plates float on magma? No. Beneath them lies the Earth’s mantle, and it is mostly solid. But it is so hot that it slowly deforms over millions of years. Only in certain places does a small part of it melt. Three of these places are especially important: where plates drift apart, where one plate sinks and above hotspots.',
        },
      ],
      curious: [
        {
          de: 'Eine Platte besteht aus der Kruste und dem obersten, starren Teil des Mantels. Darunter ist der Mantel etwas weicher, sodass sich die Platten darüber bewegen können.',
          en: 'A plate consists of the crust and the uppermost, rigid part of the mantle. Below that the mantle is somewhat softer, so the plates can move over it.',
        },
        {
          de: 'Nicht an jeder Plattengrenze stehen Vulkane. An der San-Andreas-Verwerfung in Kalifornien etwa gleiten zwei Platten seitlich aneinander vorbei. Dabei schmilzt kaum Gestein, aber es kommt oft zu Erdbeben.',
          en: 'Not every plate boundary has volcanoes. Along the San Andreas Fault in California, for example, two plates slide past each other sideways. Hardly any rock melts there, but earthquakes are common.',
        },
      ],
    },
    {
      id: 'plates-apart',
      heading: { de: 'Wo Platten auseinanderdriften', en: 'Where plates drift apart' },
      intro: [
        {
          de: 'Island wird jedes Jahr um etwa zwei Zentimeter breiter. Die Insel liegt auf der Grenze zwischen der Nordamerikanischen und der Eurasischen Platte, und die beiden bewegen sich voneinander weg.',
          en: 'Iceland gets about two centimetres wider every year. The island lies on the boundary between the North American and the Eurasian Plate, and the two are moving away from each other.',
        },
      ],
      graphic: HOW_VOLCANOES_FORM_GRAPHICS.rift,
      after: [
        {
          de: 'Zwischen den Platten steigt heißes Gestein aus dem Mantel auf. In der Tiefe sorgt der gewaltige Druck dafür, dass es fest bleibt. Weiter oben lässt der Druck nach, und ein Teil des Gesteins schmilzt. Dieses Magma dringt in die Spalten und erstarrt zu neuem Boden. Manchmal fließt es als Lava aus.',
          en: 'Between the plates, hot rock rises from the mantle. Deep down, the enormous pressure keeps it solid. Further up the pressure drops, and part of the rock melts. This magma pushes into the fissures and hardens into new ground. Sometimes it flows out as lava.',
        },
        {
          de: 'Die meisten Grenzen dieser Art liegen tief im Meer. Dort bilden sie den längsten Gebirgszug der Erde, die mittelozeanischen Rücken. In Island ragt ein Stück davon aus dem Wasser.',
          en: 'Most boundaries of this kind lie deep in the ocean. There they form the longest mountain range on Earth, the mid-ocean ridges. In Iceland a part of it rises above the water.',
        },
      ],
      curious: [
        {
          de: 'Auch ein Kontinent kann auseinanderreißen. Dann sinkt ein Streifen Land ab, und es entsteht ein Grabenbruch. In Ostafrika geschieht das gerade, und entlang der Gräben stehen Vulkane wie der Nyiragongo. Reißt der Kontinent eines Tages ganz durch, kann dort ein neues Meer entstehen. So ist das Rote Meer entstanden.',
          en: 'A continent can tear apart too. Then a strip of land sinks and a rift valley forms. This is happening in East Africa right now, and volcanoes such as Nyiragongo stand along the rifts. If the continent tears all the way through one day, a new sea can form there. This is how the Red Sea came into being.',
        },
        {
          de: 'Dass Island so viel Lava liefert und aus dem Meer ragt, erklären die meisten Fachleute mit einem zusätzlichen Hotspot unter der Insel.',
          en: 'Most experts explain why Iceland produces so much lava and rises above the sea by an additional hotspot beneath the island.',
        },
      ],
    },
    {
      id: 'subduction',
      heading: { de: 'Wo eine Platte abtaucht', en: 'Where one plate sinks' },
      intro: [
        {
          de: 'Vor Japan und vor den Anden in Südamerika bewegen sich Platten aufeinander zu. Die schwere Meeresplatte schiebt sich dabei unter die andere und sinkt in den Mantel. Fachleute nennen das Subduktion.',
          en: 'Off Japan and off the Andes in South America, plates move towards each other. The heavy oceanic plate pushes beneath the other one and sinks into the mantle. Experts call this subduction.',
        },
      ],
      graphic: HOW_VOLCANOES_FORM_GRAPHICS.subduction,
      after: [
        {
          de: 'Die abtauchende Platte bringt Wasser mit, das in ihrem Gestein steckt. In etwa 100 Kilometern Tiefe ist ein großer Teil davon herausgepresst und steigt in den heißen Mantel darüber. Dort wirkt es wie Salz auf Eis: Das Gestein schmilzt schon bei einer niedrigeren Temperatur. Das Magma entsteht also vor allem im Mantel über der Platte, nicht aus der Platte selbst.',
          en: 'The sinking plate carries water with it, locked in its rock. By a depth of about 100 kilometres much of it has been squeezed out and rises into the hot mantle above. There it works like salt on ice: the rock melts at a lower temperature. So the magma forms mainly in the mantle above the plate, not from the plate itself.',
        },
        {
          de: 'Rund um den Pazifik gibt es viele solche Grenzen, von Neuseeland über Japan und Alaska bis zu den Anden. Ihre Vulkane bilden zusammen den Pazifischen Feuerring. Hier liegt ein großer Teil der aktiven Vulkane der Erde.',
          en: 'There are many such boundaries around the Pacific, from New Zealand via Japan and Alaska to the Andes. Together their volcanoes form the Pacific Ring of Fire. A large share of the Earth’s active volcanoes lies here.',
        },
      ],
      curious: [
        {
          de: 'Über einer abtauchenden Platte reihen sich die Vulkane oft in einem Bogen auf. Liegen sie im Meer, entsteht ein Inselbogen.',
          en: 'Above a sinking plate, volcanoes often line up in an arc. Where they stand in the sea, an island arc forms.',
        },
        {
          de: 'Der Feuerring ist kein geschlossener Ring und hängt auch unterirdisch nicht zusammen. Bricht ein Vulkan in Japan aus, löst das in Chile keinen Ausbruch aus.',
          en: 'The Ring of Fire is not a closed ring, nor is it connected underground. If a volcano erupts in Japan, this does not trigger an eruption in Chile.',
        },
        {
          de: 'Stoßen zwei Kontinente zusammen, taucht keiner von beiden tief ab, weil ihr Gestein zu leicht ist. Stattdessen falten sich Gebirge auf, zum Beispiel der Himalaja. Vulkane sind bei solchen Zusammenstößen selten. Es gibt sie aber, etwa den Ararat in der Türkei und den Elbrus im Kaukasus. Woher ihr Magma genau kommt, wird noch erforscht.',
          en: 'When two continents collide, neither sinks deep because their rock is too light. Instead, mountains fold up, such as the Himalayas. Volcanoes are rare in such collisions. But they do exist, for example Ararat in Türkiye and Elbrus in the Caucasus. Exactly where their magma comes from is still being studied.',
        },
      ],
    },
    {
      id: 'hotspots',
      heading: { de: 'Über einem Hotspot', en: 'Above a hotspot' },
      intro: [
        {
          de: 'Hawaii liegt mitten auf der Pazifischen Platte, mehr als 3.000 Kilometer von der nächsten Plattengrenze entfernt. Trotzdem stehen dort einige der aktivsten Vulkane der Erde. Der Grund ist vermutlich ein Hotspot: eine Stelle, an der ungewöhnlich heißes Gestein aus der Tiefe aufsteigt. Unter der Platte lässt der Druck nach, und ein Teil davon schmilzt.',
          en: 'Hawaii lies in the middle of the Pacific Plate, more than 3,000 kilometres from the nearest plate boundary. Yet some of the most active volcanoes on Earth stand there. The reason is probably a hotspot: a place where unusually hot rock rises from the depths. Beneath the plate the pressure drops, and part of it melts.',
        },
      ],
      graphic: HOW_VOLCANOES_FORM_GRAPHICS.hotspot,
      after: [
        {
          de: 'Stell dir vor, du ziehst ein Blatt Papier langsam über eine Kerze. Die Kerze bleibt stehen, aber auf dem Papier entsteht eine Reihe von Brandflecken. So ähnlich wandert die Platte über den Hotspot. Ein Vulkan wächst, wird von der Magmaquelle weggetragen und erlischt. Daneben wächst der nächste. Deshalb sind die Inseln Hawaiis nach Nordwesten hin immer älter.',
          en: 'Imagine slowly pulling a sheet of paper over a candle. The candle stays where it is, but a row of scorch marks appears on the paper. The plate moves over the hotspot in much the same way. A volcano grows, is carried away from the source of magma and goes extinct. The next one grows beside it. That is why the islands of Hawaii get older and older towards the north-west.',
        },
      ],
      curious: [
        {
          de: 'Wie tief Hotspots reichen, ist nicht sicher geklärt. Viele Fachleute vermuten schmale Ströme heißen Gesteins, die tief im Mantel beginnen. Dieses Gestein ist fest und steigt nur sehr langsam auf.',
          en: 'How deep hotspots reach is not known for certain. Many experts suspect narrow currents of hot rock that begin deep in the mantle. This rock is solid and rises only very slowly.',
        },
        {
          de: 'Nicht jeder Vulkan mitten auf einer Platte gehört sicher zu einem Hotspot. In Kamerun zum Beispiel fehlt die Reihe immer älterer Vulkane. Magma kann auch aufsteigen, wo eine Platte gedehnt und dadurch dünner wird. Bei manchen Vulkanen, etwa in der Eifel, wird die Ursache noch erforscht.',
          en: 'Not every volcano in the middle of a plate certainly belongs to a hotspot. In Cameroon, for example, the row of ever older volcanoes is missing. Magma can also rise where a plate is stretched and so becomes thinner. For some volcanoes, such as those in the Eifel in Germany, the cause is still being studied.',
        },
      ],
    },
  ],
  examples: [
    {
      volcanoId: 'reykjanes',
      text: { de: 'Hier kannst du an Land sehen, wie zwei Platten auseinanderdriften.', en: 'Here you can see on land how two plates drift apart.' },
    },
    {
      volcanoId: 'fuji',
      text: { de: 'Japans höchster Berg steht über abtauchenden Platten.', en: 'Japan’s highest mountain stands above sinking plates.' },
    },
    {
      volcanoId: 'cotopaxi',
      text: { de: 'Einer von vielen Vulkanen der Anden: Vor der Küste taucht der Meeresboden ab.', en: 'One of the many volcanoes of the Andes: off the coast the ocean floor sinks.' },
    },
    {
      volcanoId: 'mauna-loa',
      text: { de: 'Der Riese auf Hawaii wächst über einem Hotspot.', en: 'The giant on Hawaii grows above a hotspot.' },
    },
  ],
  sources: [
    literature('This Dynamic Earth: Understanding plate motions', 'Kious, W. J. & Tilling, R. I., USGS', 'https://pubs.usgs.gov/gip/dynamic/understanding.html'),
    literature('This Dynamic Earth: “Hotspots”: Mantle thermal plumes', 'Kious, W. J. & Tilling, R. I., USGS', 'https://pubs.usgs.gov/gip/dynamic/hotspots.html'),
    literature('This Dynamic Earth: “Ring of Fire”', 'Kious, W. J. & Tilling, R. I., USGS', 'https://pubs.usgs.gov/gip/dynamic/fire.html'),
    literature('Convergent Plate Boundaries – Subduction Zones', 'U.S. National Park Service', 'https://www.nps.gov/subjects/geology/plate-tectonics-subduction-zones.htm'),
    literature('Convergent Plate Boundaries – Collisional Mountain Ranges', 'U.S. National Park Service', 'https://www.nps.gov/subjects/geology/plate-tectonics-collisional-mountain-ranges.htm'),
    literature('Divergent Plate Boundary – Continental Rift', 'U.S. National Park Service', 'https://www.nps.gov/subjects/geology/plate-tectonics-continental-rift.htm'),
    literature('Transform Plate Boundaries', 'U.S. National Park Service', 'https://www.nps.gov/subjects/geology/plate-tectonics-transform-plate-boundaries.htm'),
    literature('Hotspots', 'U.S. National Park Service', 'https://www.nps.gov/subjects/geology/plate-tectonics-hotspots.htm'),
    literature('What is the mid-ocean ridge?', 'NOAA Ocean Exploration', 'https://oceanexplorer.noaa.gov/facts/mid-ocean-ridge.html'),
    literature('Plate Tectonics and the Ring of Fire', 'National Geographic Education', 'https://education.nationalgeographic.org/resource/plate-tectonics-ring-fire/'),
    literature('What is a hotspot and how do you know it’s there?', 'USGS', 'https://www.usgs.gov/faqs/what-hotspot-and-how-do-you-know-its-there'),
    literature(
      'Can an eruption at one volcano trigger an eruption at another volcano?',
      'USGS',
      'https://www.usgs.gov/faqs/can-eruption-one-volcano-trigger-eruption-another-volcano',
    ),
    literature('Ararat', 'Global Volcanism Program, Smithsonian Institution', 'https://volcano.si.edu/volcano.cfm?vn=213040'),
    literature('Elbrus', 'Global Volcanism Program, Smithsonian Institution', 'https://volcano.si.edu/volcano.cfm?vn=214010'),
    literature(
      'Insights Into the Source of Magmatic Hot-Lines: Forty Years of Geophysical Studies of the Cameroon Volcanic Line',
      'Adams, A. N., Frontiers in Earth Science 10, 2022',
      'https://doi.org/10.3389/feart.2022.838993',
    ),
    literature(
      'Petrogenesis of volcanic rocks from the Quaternary Eifel volcanic fields, Germany',
      'Jansen, M. W. et al., Contributions to Mineralogy and Petrology 179, 2024',
      'https://doi.org/10.1007/s00410-024-02137-w',
    ),
    HOW_VOLCANOES_FORM_IMAGE_SOURCE,
    {
      title: { de: 'Plattenkarte, Plattengrenzen: World tectonic plates and boundaries (nach Bird 2003)', en: 'Plate map, plate boundaries: World tectonic plates and boundaries (after Bird 2003)' },
      publisher: { de: 'Hugo Ahlenius, Nordpil, und Peter Bird', en: 'Hugo Ahlenius, Nordpil, and Peter Bird' },
      url: 'https://github.com/fraxen/tectonicplates',
      license: { de: 'ODC-BY 1.0, vereinfacht', en: 'ODC-BY 1.0, simplified' },
      licenseUrl: 'https://opendatacommons.org/licenses/by/1-0/',
      role: 'map',
    },
    {
      title: { de: 'Plattenkarte, Lage der Vulkane: Volcanoes of the World (v. 5.4.1; 15. November 2026)', en: 'Plate map, location of volcanoes: Volcanoes of the World (v. 5.4.1; 15 Nov 2026)' },
      publisher: { de: 'Global Volcanism Program, Smithsonian Institution, zusammengestellt von E. Venzke', en: 'Global Volcanism Program, Smithsonian Institution, compiled by E. Venzke' },
      url: 'https://doi.org/10.5479/si.GVP.VOTW5-2026.5.4',
      license: { de: 'Smithsonian Terms of Use, nichtkommerzielle Nutzung', en: 'Smithsonian Terms of Use, non-commercial use' },
      licenseUrl: 'https://volcano.si.edu/gvp_termsofuse.cfm',
      role: 'volcano-data',
    },
    {
      title: { de: 'Plattenkarte, Erdoberfläche: Blue Marble', en: 'Plate map, Earth’s surface: Blue Marble' },
      publisher: {
        de: 'NASA Goddard Space Flight Center, Bild von Reto Stöckli, Bearbeitung von Robert Simmon',
        en: 'NASA Goddard Space Flight Center, image by Reto Stöckli, enhancements by Robert Simmon',
      },
      url: 'https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg',
      license: { de: 'gemeinfrei, abgedunkelt', en: 'public domain, darkened' },
      role: 'map',
    },
    {
      title: { de: 'Grafiken des Kapitels', en: 'Graphics of this chapter' },
      publisher: { de: 'Eigene Illustrationen, Inside Earth', en: 'Own illustrations, Inside Earth' },
      role: 'illustration',
    },
  ],
  lastChecked: '2026-12-27',
};
