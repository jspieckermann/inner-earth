import type { DetailSource } from '../../../shared/editorial-content';
import type { KnowledgeChapterContent } from '../knowledge-content';
import { INSIDE_THE_EARTH_IMAGE, INSIDE_THE_EARTH_IMAGE_SOURCE } from './inside-the-earth-image';

function literature(title: string, publisher: string, url: string): DetailSource {
  return { title: { de: title, en: title }, publisher: { de: publisher, en: publisher }, url };
}

/** Kapitel 1 „Die Erde von innen“. Tiefen, Temperaturen und Zustand der Schalen stehen in der Grafik `EarthLayersGraphic`. */
export const INSIDE_THE_EARTH: KnowledgeChapterContent = {
  image: INSIDE_THE_EARTH_IMAGE,
  lead: {
    de: 'Unter unseren Füßen wird es immer heißer. Warum das so ist und wie aus festem Gestein Magma wird.',
    en: 'Beneath our feet it gets hotter and hotter. Why that is, and how solid rock turns into magma.',
  },
  keyPoints: [
    { de: 'Die Erde besteht aus Schalen: Kruste, Mantel und Kern.', en: 'The Earth is made of layers: crust, mantle and core.' },
    { de: 'Nach innen wird es immer heißer. Im inneren Kern sind es vermutlich 5.000 bis 6.000 °C.', en: 'It gets hotter towards the centre. The inner core is probably 5,000 to 6,000 °C hot.' },
    { de: 'Der Mantel ist fast überall fest, nicht flüssig.', en: 'The mantle is solid almost everywhere, not liquid.' },
    {
      de: 'Magma ist geschmolzenes Gestein in der Tiefe. Tritt es an der Oberfläche aus, heißt es Lava.',
      en: 'Magma is molten rock underground. Once it comes out at the surface, it is called lava.',
    },
  ],
  sections: [
    {
      id: 'layers',
      heading: { de: 'Der Schalenbau der Erde', en: 'The layers of the Earth' },
      intro: [
        {
          de: 'Die Erde ist ein wenig aufgebaut wie ein Pfirsich: außen eine dünne Haut, darunter viel Fruchtfleisch und in der Mitte ein Kern. Die dünne Haut ist die Kruste, auf der wir leben. Das Fruchtfleisch ist der Mantel. Der Kern besteht vor allem aus Eisen und hat selbst zwei Teile: außen flüssig, innen fest.',
          en: 'The Earth is built a little like a peach: a thin skin on the outside, plenty of flesh below it and a stone in the middle. The thin skin is the crust, on which we live. The flesh is the mantle. The core is mostly iron and has two parts of its own: liquid on the outside, solid on the inside.',
        },
        { de: 'Wähle eine Schale, um mehr über sie zu erfahren.', en: 'Choose a layer to find out more about it.' },
      ],
      graphic: 'earth-layers',
      curious: [
        {
          de: 'Niemand war je im Erdmantel. Selbst die tiefste Bohrung reicht nur gut 12 Kilometer hinab. Wir kennen die Schalen durch Erdbebenwellen: Sie laufen je nach Gestein verschieden schnell, und eine Art dieser Wellen kommt durch Flüssigkeit gar nicht hindurch. So fanden Forschende heraus, dass der äußere Kern flüssig ist.',
          en: 'Nobody has ever been to the Earth’s mantle. Even the deepest borehole reaches down only a little over 12 kilometres. We know the layers from earthquake waves: their speed depends on the rock they pass through, and one kind of these waves cannot pass through liquid at all. This is how researchers found out that the outer core is liquid.',
        },
        {
          de: 'Ganz rund ist die Erde nicht. Weil sie sich dreht, ist sie am Äquator etwas dicker: Dort ist der Weg bis zum Erdmittelpunkt rund 21 Kilometer länger als an den Polen.',
          en: 'The Earth is not perfectly round. Because it spins, it is slightly thicker at the equator: there the distance to the Earth’s centre is about 21 kilometres longer than at the poles.',
        },
      ],
    },
    {
      id: 'heat',
      heading: { de: 'Woher kommt die Hitze?', en: 'Where does the heat come from?' },
      intro: [
        {
          de: 'Die Wärme im Erdinneren hat zwei Hauptquellen. Die erste ist sehr alt: Vor rund 4,5 Milliarden Jahren entstand die Erde aus unzähligen Brocken, die zusammenstießen. Dabei wurde sie glühend heiß, und ein Teil dieser Hitze steckt noch heute in ihr. Die zweite Quelle liefert ständig nach: Im Gestein gibt es winzige Mengen radioaktiver Stoffe. Sie zerfallen ganz langsam und geben dabei Wärme ab.',
          en: 'The heat inside the Earth has two main sources. The first is very old: about 4.5 billion years ago the Earth formed from countless chunks of rock that collided. This made it glowing hot, and some of that heat is still inside it today. The second source keeps adding more: the rock contains tiny amounts of radioactive substances. They decay very slowly and give off heat as they do so.',
        },
      ],
      graphic: 'earth-heat',
      after: [
        {
          de: 'Gestein leitet Wärme schlecht. Es hält die Hitze fest wie eine dicke Decke. Deshalb kühlt die Erde nur sehr langsam ab.',
          en: 'Rock conducts heat poorly. It holds the heat in like a thick blanket. That is why the Earth cools only very slowly.',
        },
      ],
      curious: [
        {
          de: 'Wie viel Wärme aus welcher Quelle stammt, ist nicht sicher bekannt. Vermutlich trägt der radioaktive Zerfall ungefähr die Hälfte bei. Messen lässt sich das nur mit einem Trick: Beim Zerfall entstehen winzige Teilchen, sogenannte Neutrinos, die durch die ganze Erde fliegen. Große Messgeräte fangen einige wenige davon auf.',
          en: 'How much heat comes from which source is not known for certain. Radioactive decay probably contributes roughly half. It can only be measured with a trick: the decay produces tiny particles, called neutrinos, that fly through the whole Earth. Large detectors catch just a few of them.',
        },
      ],
    },
    {
      id: 'magma-and-lava',
      heading: { de: 'Was ist Magma, was ist Lava?', en: 'What is magma, what is lava?' },
      intro: [
        {
          de: 'Beides ist geschmolzenes Gestein. Der Unterschied ist der Ort: Unter der Erdoberfläche heißt es Magma. Sobald es an der Oberfläche austritt, heißt es Lava. Sie ist meist etwa 700 bis 1.200 °C heiß.',
          en: 'Both are molten rock. The difference is where it is: below the Earth’s surface it is called magma. As soon as it comes out at the surface, it is called lava. It is usually about 700 to 1,200 °C hot.',
        },
      ],
      graphic: 'magma-lava',
      after: [
        {
          de: 'Oft heißt es, der Erdmantel sei flüssig. Das stimmt nicht. Er besteht überwiegend aus festem Gestein, das sich nur extrem langsam verformt, wenige Zentimeter im Jahr. Nur an bestimmten Stellen schmilzt ein kleiner Teil davon. Diese Schmelze ist leichter als das Gestein ringsum. Deshalb steigt sie auf und sammelt sich oft unter einem Vulkan in einer Magmakammer.',
          en: 'People often say that the Earth’s mantle is liquid. That is not true. It is mostly solid rock that deforms extremely slowly, by a few centimetres a year. Only in certain places does a small part of it melt. This melt is lighter than the rock around it. That is why it rises and often collects beneath a volcano in a magma chamber.',
        },
      ],
      curious: [
        {
          de: 'Der Mantel ist heiß genug zum Schmelzen, aber der hohe Druck hält ihn fest. Gestein schmilzt trotzdem, vor allem auf zwei Wegen und ganz ohne zusätzliche Hitze: Steigt es auf, lässt der Druck nach, und ein Teil wird flüssig. Das geschieht zum Beispiel unter Hawaii und dort, wo Erdplatten auseinanderdriften. Erdplatten sind die großen Stücke, in die die feste Außenhülle der Erde zerbrochen ist. Oder Wasser kommt hinzu und senkt den Schmelzpunkt, so wie Salz das Eis auf der Straße tauen lässt. Das geschieht dort, wo eine Erdplatte unter eine andere abtaucht.',
          en: 'The mantle is hot enough to melt, but the high pressure keeps it solid. Rock still melts, mainly in two ways and without any extra heat: if it rises, the pressure drops and part of it becomes liquid. This happens beneath Hawaii, for example, and where tectonic plates drift apart. Tectonic plates are the large pieces into which the Earth’s solid outer shell is broken. Or water is added and lowers the melting point, just as salt makes ice on the road thaw. This happens where one tectonic plate sinks beneath another.',
        },
      ],
    },
  ],
  examples: [
    {
      volcanoId: 'chimborazo',
      text: {
        de: 'Weil die Erde am Äquator dicker ist, ist sein Gipfel der Punkt der Erdoberfläche, der am weitesten vom Erdmittelpunkt entfernt ist.',
        en: 'Because the Earth is thicker at the equator, its summit is the point on the Earth’s surface farthest from the Earth’s centre.',
      },
    },
    {
      volcanoId: 'kilauea',
      text: {
        de: 'Hier wird aus Magma immer wieder Lava: Er ist einer der aktivsten Vulkane der Erde.',
        en: 'Here magma turns into lava again and again: it is one of the most active volcanoes on Earth.',
      },
    },
    {
      volcanoId: 'erta-ale',
      text: {
        de: 'Auf seinem Gipfel lag über Jahrzehnte ein See aus flüssiger Lava, bis ein Ausbruch 2025 den Gipfel veränderte.',
        en: 'For decades a lake of liquid lava lay on its summit, until an eruption in 2025 changed the summit.',
      },
    },
  ],
  sources: [
    literature('The Interior of the Earth', 'Robertson, E. C., USGS, 1966', 'https://pubs.usgs.gov/gip/interior/'),
    literature('This Dynamic Earth: Inside the Earth', 'Kious, W. J. & Tilling, R. I., USGS', 'https://pubs.usgs.gov/gip/dynamic/inside.html'),
    literature('What is the difference between “magma” and “lava”?', 'USGS', 'https://www.usgs.gov/faqs/what-difference-between-magma-and-lava'),
    literature(
      'Melting of Iron at Earth’s Inner Core Boundary Based on Fast X-ray Diffraction',
      'Anzellini, S. et al., Science 340, 2013',
      'https://doi.org/10.1126/science.1233514',
    ),
    literature(
      'Partial radiogenic heat model for Earth revealed by geoneutrino measurements',
      'KamLAND Collaboration, Nature Geoscience 4, 2011',
      'https://doi.org/10.1038/ngeo1205',
    ),
    literature(
      'What is the highest point on Earth as measured from Earth’s center?',
      'NOAA National Ocean Service',
      'https://oceanservice.noaa.gov/facts/highestpoint.html',
    ),
    literature('Earth Fact Sheet', 'NASA', 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html'),
    literature('The Engine that Drives Earth', 'Woods Hole Oceanographic Institution', 'https://www.whoi.edu/oceanus/feature/the-engine-that-drives-earth/'),
    literature(
      'Convergent Plate Boundaries – Subduction Zones',
      'U.S. National Park Service',
      'https://www.nps.gov/subjects/geology/plate-tectonics-subduction-zones.htm',
    ),
    literature('Mantle', 'National Geographic Education', 'https://education.nationalgeographic.org/resource/mantle/'),
    literature(
      'How Deep Is the Deepest Hole in the World?',
      'Scientific American',
      'https://www.scientificamerican.com/article/how-deep-is-the-deepest-hole-in-the-world/',
    ),
    literature('How hot is hot when it comes to volcanoes?', 'California Volcano Observatory, USGS', 'https://www.usgs.gov/observatories/calvo/news/how-hot-hot-when-it-comes-volcanoes'),
    literature('What’s the Difference Between Magma and Lava in Volcanoes?', 'National Geographic', 'https://www.nationalgeographic.com/science/article/magma'),
    INSIDE_THE_EARTH_IMAGE_SOURCE,
    {
      title: { de: 'Erdoberfläche im Schnittbild: Blue Marble', en: 'Earth’s surface in the cutaway: Blue Marble' },
      publisher: { de: 'NASA Goddard Space Flight Center, Reto Stöckli', en: 'NASA Goddard Space Flight Center, Reto Stöckli' },
      url: 'https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg',
      license: { de: 'gemeinfrei', en: 'public domain' },
      role: 'image',
    },
    {
      title: { de: 'Grafiken des Kapitels', en: 'Graphics of this chapter' },
      publisher: { de: 'Eigene Illustrationen, Inside Earth', en: 'Own illustrations, Inside Earth' },
      role: 'illustration',
    },
  ],
  lastChecked: '2026-12-26',
};
