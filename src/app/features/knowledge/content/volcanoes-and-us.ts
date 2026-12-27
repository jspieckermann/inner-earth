import { VOLCANOES_AND_US_GRAPHICS } from '../graphics/volcanoes-and-us-graphics';
import type { KnowledgeChapterContent } from '../knowledge-content';
import { literature, OWN_ILLUSTRATIONS } from './literature';
import { VOLCANOES_AND_US_IMAGE, VOLCANOES_AND_US_IMAGE_SOURCE } from './volcanoes-and-us-image';

/** Kapitel 7 „Vulkane und wir“. Die Beschriftungen der Bilder stehen in `graphics/volcanoes-and-us-graphics.ts`. */
export const VOLCANOES_AND_US: KnowledgeChapterContent = {
  image: VOLCANOES_AND_US_IMAGE,
  lead: {
    de: 'Vulkane zerstören, aber sie schenken auch: gute Böden, Wärme aus der Tiefe und Geschichten, die Menschen bis heute erzählen.',
    en: 'Volcanoes destroy, but they also give: good soils, warmth from the depths and stories that people still tell today.',
  },
  keyPoints: [
    {
      de: 'Aus verwittertem Vulkangestein entstehen oft sehr fruchtbare Böden.',
      en: 'Weathered volcanic rock often turns into very fertile soil.',
    },
    {
      de: 'Die Hitze unter Vulkanen liefert Strom und warmes Wasser.',
      en: 'The heat beneath volcanoes provides electricity and hot water.',
    },
    {
      de: 'Große Ausbrüche können die Erde für ein bis drei Jahre abkühlen.',
      en: 'Large eruptions can cool the Earth for one to three years.',
    },
    {
      de: 'Vulkane sind nicht die Ursache der heutigen Erderwärmung.',
      en: 'Volcanoes are not the cause of today’s global warming.',
    },
    {
      de: 'Auch auf anderen Welten gibt es Vulkane. Der höchste bekannte steht auf dem Mars.',
      en: 'There are volcanoes on other worlds too. The highest known one is on Mars.',
    },
  ],
  sections: [
    {
      id: 'soils',
      heading: { de: 'Fruchtbare Böden', en: 'Fertile soils' },
      intro: [
        {
          de: 'Warum leben so viele Menschen an Vulkanen? Ein Grund ist der Boden. Direkt nach einem Ausbruch sieht es aber schlecht aus: Eine dicke Schicht frischer Asche erstickt Pflanzen und verdirbt die Ernte.',
          en: 'Why do so many people live near volcanoes? One reason is the soil. But right after an eruption things look bad: a thick layer of fresh ash smothers plants and ruins the harvest.',
        },
      ],
      graphic: VOLCANOES_AND_US_GRAPHICS.soils,
      after: [
        {
          de: 'Mit der Zeit zerfallen Asche und Lava durch Regen, Wärme und Pflanzenwurzeln. Dabei werden Nährstoffe frei, und es entsteht lockerer Boden, der Wasser gut speichert. Darauf gedeihen zum Beispiel Wein, Reis und Kaffee.',
          en: 'Over time, rain, warmth and plant roots break down ash and lava. This releases nutrients and creates loose soil that stores water well. Grapes, rice and coffee, for example, thrive on it.',
        },
      ],
      curious: [
        {
          de: 'Böden aus Vulkanasche bedecken nur etwa ein Prozent der Landfläche, ernähren aber rund zehn Prozent der Menschheit. Nicht jeder Vulkanboden ist fruchtbar: Regnet es sehr viel, werden die Nährstoffe wieder ausgewaschen.',
          en: 'Soils made of volcanic ash cover only about one per cent of the land but feed around ten per cent of humanity. Not every volcanic soil is fertile: where it rains a lot, the nutrients are washed out again.',
        },
        {
          de: 'Auf der trockenen Insel Lanzarote setzen Winzer ihre Reben in Mulden aus schwarzer Asche. Sie hält die Feuchtigkeit im Boden, und kleine Mauern halten den Wind ab.',
          en: 'On the dry island of Lanzarote, winegrowers plant their vines in hollows of black ash. It keeps moisture in the ground, and little walls keep off the wind.',
        },
      ],
    },
    {
      id: 'energy',
      heading: { de: 'Energie aus der Tiefe', en: 'Energy from the depths' },
      intro: [
        {
          de: 'In Vulkangebieten ist das Gestein schon in geringer Tiefe heiß. Wasser, das dort durch Risse fließt, wird zu heißem Wasser und Dampf. Bohrungen holen es herauf. Der Dampf treibt Turbinen an, das heiße Wasser wärmt Häuser. Das nennt man Erdwärme oder Geothermie.',
          en: 'In volcanic areas the rock is hot even at shallow depths. Water flowing through cracks there turns into hot water and steam. Wells bring it up. The steam drives turbines, the hot water heats homes. This is called geothermal energy.',
        },
      ],
      graphic: VOLCANOES_AND_US_GRAPHICS.geothermal,
      after: [
        {
          de: 'Island macht es vor: Rund 90 Prozent der Häuser heizen dort mit Erdwärme. Auf der Halbinsel Reykjanes liefert das Kraftwerk Svartsengi Strom und heißes Wasser, obwohl in der Nähe zwischen 2023 und 2025 neunmal Lava ausbrach.',
          en: 'Iceland shows how it is done: about 90 per cent of homes there are heated with geothermal energy. On the Reykjanes peninsula the Svartsengi power station supplies electricity and hot water, even though lava erupted nearby nine times between 2023 and 2025.',
        },
      ],
      curious: [
        {
          de: 'Erdwärme liefert Tag und Nacht Energie, bei jedem Wetter. Damit die Quelle nicht versiegt, pumpen viele Kraftwerke das abgekühlte Wasser wieder in die Tiefe. Dabei kann es zu kleinen Erdbeben kommen.',
          en: 'Geothermal energy is available day and night, in any weather. To keep the source from running dry, many power stations pump the cooled water back down. This can cause small earthquakes.',
        },
      ],
    },
    {
      id: 'climate',
      heading: { de: 'Vulkane und das Klima', en: 'Volcanoes and the climate' },
      intro: [
        {
          de: 'Sehr große Ausbrüche können das Wetter auf der ganzen Welt verändern. Schuld ist weniger die Asche, die bald zu Boden fällt, sondern Schwefelgas.',
          en: 'Very large eruptions can change the weather all over the world. The main cause is not the ash, which soon falls to the ground, but sulphur gas.',
        },
      ],
      graphic: VOLCANOES_AND_US_GRAPHICS.climate,
      after: [
        {
          de: 'In der Stratosphäre, hoch über den Wolken, bilden sich daraus winzige Tröpfchen. Dort regnet es nicht, deshalb bleiben sie lange in der Luft und werfen einen Teil des Sonnenlichts zurück. Nach dem Ausbruch des Pinatubo 1991 wurde es im Mittel weltweit um bis zu etwa 0,5 °C kühler. Nach ein bis drei Jahren ist der Schleier meist verschwunden.',
          en: 'In the stratosphere, high above the clouds, it forms tiny droplets. It does not rain there, so they stay in the air for a long time and throw back part of the sunlight. After the eruption of Pinatubo in 1991 it became up to about 0.5 °C cooler on average worldwide. After one to three years the veil has usually gone.',
        },
        {
          de: 'Sind Vulkane schuld an der heutigen Erderwärmung? Nein. Alle Vulkane zusammen stoßen im Jahr weniger als ein Prozent des Kohlendioxids aus, das Menschen freisetzen.',
          en: 'Are volcanoes to blame for today’s global warming? No. In a year, all volcanoes together give off less than one per cent of the carbon dioxide that people release.',
        },
      ],
      curious: [
        {
          de: 'Der Ausbruch des Tambora 1815 war der größte der letzten Jahrhunderte. 1816 folgte in Europa und Nordamerika das „Jahr ohne Sommer“ mit Frost, Missernten und Hunger.',
          en: 'The eruption of Tambora in 1815 was the largest in recent centuries. It was followed in 1816 by the “year without a summer” in Europe and North America, with frost, failed harvests and hunger.',
        },
        {
          de: 'In der Erdgeschichte gab es noch viel gewaltigere Ausbrüche, die Hunderttausende Jahre anhielten. Ihre riesigen Mengen Kohlendioxid haben das Klima damals tatsächlich erwärmt und hängen mit großen Massensterben zusammen.',
          en: 'Earth’s history has seen far more enormous eruptions that lasted for hundreds of thousands of years. Their huge amounts of carbon dioxide really did warm the climate back then and are linked to great mass extinctions.',
        },
      ],
    },
    {
      id: 'myths',
      heading: { de: 'Götter und Geschichten', en: 'Gods and stories' },
      intro: [
        {
          de: 'Lange bevor es Messgeräte gab, haben sich Menschen Vulkane mit Geschichten erklärt. Vieles davon ist überliefert, und manches ist bis heute lebendiger Glaube.',
          en: 'Long before there were measuring devices, people explained volcanoes with stories. Many of them have been handed down, and some are still living beliefs today.',
        },
      ],
      graphic: VOLCANOES_AND_US_GRAPHICS['myths-map'],
      after: [
        {
          de: 'Auf Hawaii wohnt nach der Überlieferung die Göttin Pele im Krater des Kīlauea. Viele Menschen dort ehren sie bis heute.',
          en: 'On Hawaii, according to tradition, the goddess Pele lives in the crater of Kīlauea. Many people there still honour her today.',
        },
        {
          de: 'Die Römer glaubten, unter der Insel Vulcano habe der Feuergott Vulcanus seine Schmiede. Von dieser Insel kommt das Wort „Vulkan“.',
          en: 'The Romans believed that Vulcan, the god of fire, had his forge beneath the island of Vulcano. The word “volcano” comes from this island.',
        },
        {
          de: 'In Mexiko erzählt man vom Krieger Popocatépetl und der Prinzessin Iztaccíhuatl. Als sie starb, wachte er an ihrer Seite, und beide wurden zu Bergen.',
          en: 'In Mexico people tell of the warrior Popocatépetl and Princess Iztaccíhuatl. When she died, he kept watch at her side, and both turned into mountains.',
        },
      ],
      curious: [
        {
          de: 'Solche Erzählungen bewahren manchmal echtes Wissen. Pele zog der Überlieferung nach von Insel zu Insel, von Kauaʻi bis nach Hawaiʻi. In derselben Reihenfolge werden die Inseln jünger.',
          en: 'Such stories sometimes preserve real knowledge. According to tradition, Pele moved from island to island, from Kauaʻi to Hawaiʻi. The islands get younger in the same order.',
        },
        {
          de: 'Von allen Überlieferungen gibt es mehrere Fassungen. Hier steht jeweils nur eine kurze.',
          en: 'There are several versions of all these traditions. Only one short version of each is given here.',
        },
      ],
    },
    {
      id: 'other-worlds',
      heading: { de: 'Vulkane auf anderen Welten', en: 'Volcanoes on other worlds' },
      intro: [
        {
          de: 'Vulkane gibt es nicht nur auf der Erde. Auf dem Mars steht der Olympus Mons, der höchste bekannte Vulkan im Sonnensystem.',
          en: 'Volcanoes do not exist only on Earth. On Mars stands Olympus Mons, the highest known volcano in the solar system.',
        },
      ],
      graphic: VOLCANOES_AND_US_GRAPHICS['olympus-mons'],
      after: [
        {
          de: 'Am meisten los ist auf Io, einem Mond des Jupiters: Er hat Hunderte Vulkane und ist die vulkanisch aktivste Welt, die wir kennen. Auch auf der Venus haben Forschende Spuren von Ausbrüchen aus den letzten Jahrzehnten gefunden.',
          en: 'The busiest place is Io, a moon of Jupiter: it has hundreds of volcanoes and is the most volcanically active world we know. On Venus, too, researchers have found traces of eruptions from recent decades.',
        },
      ],
      curious: [
        {
          de: 'Warum wurde der Olympus Mons so riesig? Auf dem Mars bewegen sich keine Platten wie auf der Erde. Der Vulkan blieb also über seiner Magmaquelle und wuchs immer weiter. Außerdem ist die Schwerkraft dort geringer.',
          en: 'Why did Olympus Mons grow so gigantic? On Mars there are no plates moving as they do on Earth. So the volcano stayed above its source of magma and kept growing. Gravity is also weaker there.',
        },
        {
          de: 'Io wird vom Jupiter und von Nachbarmonden ständig durchgeknetet. Das erhitzt sein Inneres. Auf eisigen Monden wie Enceladus am Saturn schießt statt Lava Wasser aus Spalten: Das nennt man Kryovulkanismus.',
          en: 'Io is constantly squeezed by Jupiter and neighbouring moons. This heats its interior. On icy moons such as Saturn’s Enceladus, water instead of lava shoots out of cracks: this is called cryovolcanism.',
        },
      ],
    },
  ],
  examples: [
    {
      volcanoId: 'vesuvius',
      text: {
        de: 'Seine fruchtbaren Hänge locken seit der Antike Menschen an, trotz der Gefahr.',
        en: 'Its fertile slopes have attracted people since ancient times, despite the danger.',
      },
    },
    {
      volcanoId: 'reykjanes',
      text: {
        de: 'Hier erzeugt ein Kraftwerk aus Erdwärme Strom und heißes Wasser.',
        en: 'Here a power station turns geothermal energy into electricity and hot water.',
      },
    },
    {
      volcanoId: 'tambora',
      text: {
        de: 'Auf seinen Ausbruch von 1815 folgte das „Jahr ohne Sommer“.',
        en: 'Its eruption in 1815 was followed by the “year without a summer”.',
      },
    },
    {
      volcanoId: 'kilauea',
      text: {
        de: 'In seinem Krater wohnt nach der Überlieferung die Göttin Pele.',
        en: 'According to tradition, the goddess Pele lives in its crater.',
      },
    },
  ],
  sources: [
    literature('Volcanic Soils', 'Neall, V. E., Encyclopedia of Life Support Systems (EOLSS)', 'https://edepot.wur.nl/484591'),
    literature('Effects on Arable Crops', 'USGS', 'https://volcanoes.usgs.gov/volcanic_ash/effects_arable_crops.html'),
    literature(
      'Agricultural Systems in Jable and Volcanic Sands in Lanzarote, Spain',
      'FAO',
      'https://www.fao.org/giahs/giahs-around-the-world/agricultural-systems-lanzarote-spain',
    ),
    literature(
      'Geothermal Energy',
      'Orkustofnun, National Energy Authority of Iceland',
      'https://orkustofnun.is/en/natural_resources/geothermal_energy',
    ),
    literature('Svartsengi Power Plant', 'HS Orka', 'https://www.hsorka.is/en/about-hs-orka/the-business/our-power-plants/svartsengi-power-plant/'),
    literature('Volcanoes Can Affect Climate', 'USGS Volcano Hazards Program', 'https://www.usgs.gov/programs/VHP/volcanoes-can-affect-climate'),
    literature('Pele', 'U.S. National Park Service', 'https://www.nps.gov/articles/pele.htm'),
    literature('Where did the term volcano come from?', 'USGS', 'https://www.usgs.gov/media/audio/where-did-term-volcano-come'),
    literature(
      'Iztaccíhuatl, la mujer dormida',
      'Instituto Nacional de Antropología e Historia (INAH)',
      'https://inah.gob.mx/foto-del-dia/iztaccihuatl-la-mujer-dormida',
    ),
    literature('Olympus Mons', 'NASA Science', 'https://science.nasa.gov/photojournal/pj-olympus-mons-26/'),
    literature('Io: Facts', 'NASA Science', 'https://science.nasa.gov/jupiter/jupiter-moons/io/facts'),
    literature(
      'NASA’s Magellan Data Reveals Volcanic Activity on Venus',
      'NASA',
      'https://www.nasa.gov/missions/veritas/nasas-magellan-data-reveals-volcanic-activity-on-venus/',
    ),
    {
      title: {
        de: 'Erdoberfläche der Weltkarte: Blue Marble, Land Surface, Shallow Water, and Shaded Topography',
        en: 'Earth’s surface on the world map: Blue Marble, Land Surface, Shallow Water, and Shaded Topography',
      },
      publisher: { de: 'NASA', en: 'NASA' },
      url: 'https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg',
      license: { de: 'gemeinfrei', en: 'public domain' },
      role: 'image',
    },
    VOLCANOES_AND_US_IMAGE_SOURCE,
    OWN_ILLUSTRATIONS,
  ],
  lastChecked: '2026-12-27',
};
