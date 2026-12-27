import { VOLCANO_TYPES_GRAPHICS } from '../graphics/volcano-types-graphics';
import type { KnowledgeChapterContent } from '../knowledge-content';
import { literature, OWN_ILLUSTRATIONS } from './literature';
import { VOLCANO_TYPES_IMAGE, VOLCANO_TYPES_IMAGE_SOURCE } from './volcano-types-image';

/** Kapitel 3 „Vulkantypen“. Die Beschriftungen der Bilder stehen in `graphics/volcano-types-graphics.ts`. */
export const VOLCANO_TYPES: KnowledgeChapterContent = {
  image: VOLCANO_TYPES_IMAGE,
  lead: {
    de: 'Manche Vulkane sind spitze Berge, andere flache Buckel, und einige sind gar kein Berg. Ihre Form verrät, wie sie ausbrechen.',
    en: 'Some volcanoes are pointed mountains, others are low humps, and some are not a mountain at all. Their shape reveals how they erupt.',
  },
  keyPoints: [
    { de: 'Dünnflüssige Lava baut flache, breite Vulkane. Zähe Lava, Asche und lose Brocken bauen steile.', en: 'Runny lava builds low, wide volcanoes. Sticky lava, ash and loose fragments build steep ones.' },
    { de: 'Eine Caldera entsteht, wenn der Boden über einer Magmakammer einstürzt.', en: 'A caldera forms when the ground above a magma chamber collapses.' },
    { de: 'Die meisten Vulkane liegen verborgen am Meeresboden.', en: 'Most volcanoes lie hidden on the ocean floor.' },
    { de: 'Viele Vulkane sind Mischformen und passen nicht genau zu einem Typ.', en: 'Many volcanoes are mixtures and do not fit exactly one type.' },
  ],
  sections: [
    {
      id: 'shield',
      heading: { de: 'Schildvulkan: flach und breit', en: 'Shield volcano: flat and wide' },
      mapType: 'shield',
      intro: [
        {
          de: 'Ein Schildvulkan sieht aus wie ein Schild, der auf dem Boden liegt. Seine Hänge sind meist nur wenige Grad steil.',
          en: 'A shield volcano looks like a shield lying on the ground. Its slopes are usually only a few degrees steep.',
        },
      ],
      graphic: VOLCANO_TYPES_GRAPHICS.shield,
      after: [
        {
          de: 'Seine Lava ist sehr heiß und dünnflüssig. Sie fließt oft viele Kilometer weit, bevor sie erstarrt. So legt sich Strom auf Strom, und der Berg wächst vor allem in die Breite. Der Mauna Loa auf Hawaii ist so entstanden. Er ist der größte aktive Vulkan der Erde.',
          en: 'Its lava is very hot and runny. It often flows for many kilometres before it hardens. Flow settles on flow, and the mountain grows mainly in width. Mauna Loa on Hawaii formed this way. It is the largest active volcano on Earth.',
        },
      ],
      curious: [
        {
          de: 'Bei Schildvulkanen kommt die Lava nicht nur am Gipfel heraus. Oft wandert Magma seitlich durch lange Risse im Berg, die Riftzonen, und tritt weit entfernt vom Gipfel aus. Der Kīlauea ist dafür bekannt.',
          en: 'On shield volcanoes, lava does not only come out at the summit. Magma often moves sideways through long cracks in the mountain, the rift zones, and comes out far from the summit. Kīlauea is known for this.',
        },
        {
          de: 'Oft fließt Lava durch Lavaröhren, Tunnel unter der erstarrten Kruste. Darin bleibt sie lange heiß.',
          en: 'Lava often flows through lava tubes, tunnels beneath the hardened crust. There it stays hot for a long time.',
        },
      ],
    },
    {
      id: 'stratovolcano',
      heading: { de: 'Schichtvulkan: hoch und steil', en: 'Stratovolcano: tall and steep' },
      mapType: 'stratovolcano',
      intro: [
        {
          de: 'So zeichnen die meisten Menschen einen Vulkan: ein hoher Kegel, der nach oben immer steiler wird. Der Fuji in Japan ist ein berühmtes Beispiel.',
          en: 'This is how most people draw a volcano: a tall cone that gets steeper towards the top. Fuji in Japan is a famous example.',
        },
      ],
      graphic: VOLCANO_TYPES_GRAPHICS.stratovolcano,
      after: [
        {
          de: 'Die Lava von Schichtvulkanen ist meist zäher und kommt nicht so weit. Bei Explosionen werfen sie außerdem Asche und Gesteinsbrocken aus, die rund um den Krater niederfallen. Lage um Lage aus Lava und Asche baut den steilen Kegel auf. Daher der Name.',
          en: 'The lava of stratovolcanoes is usually stickier and does not get as far. In explosions they also throw out ash and lumps of rock that fall around the crater. Layer upon layer of lava and ash builds the steep cone. Hence the name: “stratum” is Latin for layer.',
        },
      ],
      curious: [
        {
          de: 'Steile Kegel können instabil werden. Dann rutscht eine ganze Flanke als Bergsturz ab, wie 1980 am Mount St. Helens. Viele Schichtvulkane haben in ihrer Geschichte solche Abbrüche erlebt und sind danach wieder gewachsen.',
          en: 'Steep cones can become unstable. Then a whole flank slides away in a landslide, as at Mount St. Helens in 1980. Many stratovolcanoes have gone through such collapses in their history and have grown again afterwards.',
        },
      ],
    },
    {
      id: 'cones-and-domes',
      heading: { de: 'Schlackenkegel und Lavadom: klein, aber eigen', en: 'Cinder cone and lava dome: small but distinctive' },
      mapType: 'lava-dome',
      intro: [
        {
          de: 'Nicht jeder Vulkan ist riesig. Diese beiden sind meist höchstens einige Hundert Meter hoch und stehen gern auf oder neben größeren Vulkanen.',
          en: 'Not every volcano is huge. These two are usually a few hundred metres high at most and tend to stand on or beside larger volcanoes.',
        },
      ],
      graphic: VOLCANO_TYPES_GRAPHICS['cones-and-domes'],
      after: [
        {
          de: 'Ein Schlackenkegel wächst schnell. Gas schleudert Lavafetzen in die Luft, sie erstarren und fallen als lockere Brocken rund um die Öffnung nieder. Auf La Palma wuchs 2021 so in 85 Tagen ein neuer Kegel.',
          en: 'A cinder cone grows quickly. Gas hurls lumps of lava into the air, they harden and fall as loose fragments around the opening. On La Palma a new cone grew this way in 85 days in 2021.',
        },
        {
          de: 'Ein Lavadom entsteht aus sehr zäher Lava. Sie quillt wie Zahnpasta aus der Öffnung und türmt sich darüber auf, statt wegzufließen. Am Merapi in Indonesien geschieht das immer wieder.',
          en: 'A lava dome forms from very sticky lava. It squeezes out of the opening like toothpaste and piles up above it instead of flowing away. This happens again and again at Merapi in Indonesia.',
        },
      ],
      curious: [
        {
          de: 'Lavadome sind gefährlich, obwohl sie langsam wachsen. Ein Teil kann abbrechen und als glühend heiße Lawine aus Gestein, Asche und Gas ins Tal rasen. Ein Dom kann auch den Schlot verstopfen, bis der Druck darunter zu groß wird.',
          en: 'Lava domes are dangerous although they grow slowly. Part of one can break off and race into the valley as a scorching avalanche of rock, ash and gas. A dome can also plug the conduit until the pressure below becomes too great.',
        },
        {
          de: 'Die meisten Schlackenkegel brechen nur in einer einzigen Phase aus. Kommt später wieder Magma, nimmt es meist einen neuen Weg, und in der Nähe entsteht ein anderer Kegel. So bilden sich ganze Vulkanfelder.',
          en: 'Most cinder cones erupt in a single phase only. If magma rises again later, it usually takes a new path, and another cone forms nearby. This is how whole volcanic fields develop.',
        },
      ],
    },
    {
      id: 'caldera',
      heading: { de: 'Caldera und Supervulkan: der eingestürzte Riese', en: 'Caldera and supervolcano: the collapsed giant' },
      mapType: 'caldera',
      intro: [
        {
          de: 'Eine Caldera ist ein riesiger Kessel, mindestens einen Kilometer breit. Sie wird nicht aufgebaut, sie stürzt ein.',
          en: 'A caldera is a huge basin, at least one kilometre wide. It is not built up, it collapses.',
        },
      ],
      graphic: VOLCANO_TYPES_GRAPHICS.caldera,
      after: [
        {
          de: 'Bei einem großen Ausbruch leert sich ein Teil der Magmakammer. Der Decke darüber fehlt dann der Halt, und sie bricht ein. Oft sammelt sich später Wasser im Kessel.',
          en: 'In a large eruption, part of the magma chamber empties. The roof above then loses its support and collapses. Water often collects in the basin later.',
        },
        {
          de: '„Supervulkan“ ist kein eigener Bautyp. So nennt man Vulkane, die mindestens einmal mehr als 1.000 Kubikkilometer Material ausgeworfen haben, zum Beispiel Yellowstone. Solche Ausbrüche sind sehr selten: Der letzte liegt rund 25.500 Jahre zurück.',
          en: '“Supervolcano” is not a type of its own. The word describes volcanoes that have ejected more than 1,000 cubic kilometres of material at least once, such as Yellowstone. Such eruptions are very rare: the last one was about 25,500 years ago.',
        },
      ],
      curious: [
        {
          de: 'Auch Schildvulkane können Calderen haben. Dort fließt das Magma seitlich ab, und der Gipfel sackt nach und nach ein, ohne große Explosion. So war es 2018 am Kīlauea.',
          en: 'Shield volcanoes can have calderas too. There the magma drains away sideways and the summit sinks bit by bit, without a huge explosion. This happened at Kīlauea in 2018.',
        },
        {
          de: 'Bricht Yellowstone bald aus? Dafür gibt es keine Anzeichen. Der Geologische Dienst der USA nennt für einen weiteren großen Ausbruch, der eine Caldera bildet, grob 1 zu 730.000 pro Jahr. Das ist nur eine einfache Rechnung aus drei früheren Ausbrüchen. Viel wahrscheinlicher sind dort Lavaströme.',
          en: 'Will Yellowstone erupt soon? There are no signs of it. For another large eruption that forms a caldera, the US Geological Survey gives a rough figure of 1 in 730,000 per year. This is only a simple calculation from three past eruptions. Lava flows are much more likely there.',
        },
      ],
    },
    {
      id: 'fissures',
      heading: { de: 'Spaltenvulkan: Vulkan ohne Berg', en: 'Fissure volcano: a volcano without a mountain' },
      mapType: 'volcanic-field',
      intro: [
        {
          de: 'Manchmal reißt einfach der Boden auf. Aus einem Riss, der viele Kilometer lang sein kann, sprudelt Lava wie ein glühender Vorhang.',
          en: 'Sometimes the ground simply tears open. Lava gushes like a glowing curtain from a crack that can be many kilometres long.',
        },
      ],
      graphic: VOLCANO_TYPES_GRAPHICS.fissures,
      after: [
        {
          de: 'Die Lava ist dünnflüssig und breitet sich über das flache Land aus. Zurück bleiben Lavafelder und Reihen kleiner Krater, aber kein hoher Berg. Auf der Halbinsel Reykjanes in Island ist das seit 2021 mehrmals passiert.',
          en: 'The lava is runny and spreads out over the flat land. What remains are lava fields and rows of small craters, but no tall mountain. This has happened several times on the Reykjanes Peninsula in Iceland since 2021.',
        },
      ],
      curious: [
        {
          de: 'Bricht Magma immer wieder entlang derselben Spalten aus, wächst doch ein Berg, aber als langer Rücken. Beispiele sind die Hekla in Island und die Cumbre Vieja auf La Palma.',
          en: 'If magma erupts along the same fissures again and again, a mountain does grow, but as a long ridge. Examples are Hekla in Iceland and Cumbre Vieja on La Palma.',
        },
        {
          de: 'In der Erdgeschichte gab es gewaltige Spaltenausbrüche. Ihre Lava bedeckte Flächen so groß wie ganze Länder, zum Beispiel in Sibirien und Indien. Fachleute nennen das Flutbasalte.',
          en: 'There were enormous fissure eruptions in the Earth’s history. Their lava covered areas as large as whole countries, for example in Siberia and India. Experts call these flood basalts.',
        },
      ],
    },
    {
      id: 'submarine',
      heading: { de: 'Unterwasservulkan: verborgen im Meer', en: 'Submarine volcano: hidden in the sea' },
      mapType: 'submarine',
      intro: [
        {
          de: 'Schätzungen zufolge kommen rund drei Viertel des Magmas, das die Erde nach oben bringt, am Meeresboden aus. Meist bemerkt das niemand.',
          en: 'According to estimates, around three quarters of the magma that reaches the Earth’s surface comes out on the ocean floor. Usually nobody notices.',
        },
      ],
      graphic: VOLCANO_TYPES_GRAPHICS.submarine,
      after: [
        {
          de: 'Im kalten Wasser erstarrt die Lava außen sofort. Dabei entstehen runde Wülste, die Kissenlava. In großer Tiefe presst das Wasser so stark, dass Explosionen selten sind. Wächst der Vulkan bis zur Oberfläche, kann eine Insel entstehen.',
          en: 'In the cold water the outside of the lava hardens at once. This creates round lumps called pillow lava. At great depth the water presses so hard that explosions are rare. If the volcano grows up to the surface, an island can form.',
        },
      ],
      curious: [
        {
          de: 'Im flachen Wasser wird es heftig: Heißes Magma lässt Wasser schlagartig verdampfen, und das verstärkt die Explosionen. Beim Ausbruch des Hunga Tonga-Hunga Haʻapai 2022 stieg die Aschewolke rund 57 Kilometer hoch.',
          en: 'In shallow water things get violent: hot magma makes water flash to steam, and this strengthens the explosions. In the 2022 eruption of Hunga Tonga-Hunga Haʻapai the ash cloud rose about 57 kilometres high.',
        },
        {
          de: 'Auch die Inseln Hawaiis haben als Unterwasservulkane begonnen. Südöstlich von ihnen wächst schon der nächste, der Kamaʻehuakanaloa. Sein Gipfel liegt noch fast 1.000 Meter unter dem Meeresspiegel.',
          en: 'The islands of Hawaii also began as submarine volcanoes. South-east of them the next one is already growing, Kamaʻehuakanaloa. Its summit is still almost 1,000 metres below sea level.',
        },
      ],
    },
  ],
  examples: [
    { volcanoId: 'mauna-loa', text: { de: 'Schildvulkan: vom Meeresboden aus rund 9.000 Meter hoch.', en: 'Shield volcano: about 9,000 metres high from the ocean floor.' } },
    { volcanoId: 'fuji', text: { de: 'Schichtvulkan mit fast gleichmäßigem Kegel.', en: 'Stratovolcano with an almost even cone.' } },
    { volcanoId: 'la-palma', text: { de: 'Hier wuchs 2021 ein neuer Schlackenkegel.', en: 'A new cinder cone grew here in 2021.' } },
    { volcanoId: 'merapi', text: { de: 'Schichtvulkan, an dessen Gipfel Lavadome wachsen.', en: 'Stratovolcano with lava domes growing at its summit.' } },
    { volcanoId: 'yellowstone', text: { de: 'Caldera, so groß, dass man sie kaum erkennt.', en: 'Caldera so large that you can hardly recognise it.' } },
    { volcanoId: 'reykjanes', text: { de: 'Spalten und Kraterreihen statt eines Berges.', en: 'Fissures and rows of craters instead of a mountain.' } },
    { volcanoId: 'hunga-tonga-hunga-ha-apai', text: { de: 'Größtenteils unter Wasser, mit einer Caldera: gewaltiger Ausbruch 2022.', en: 'Mostly under water, with a caldera: huge eruption in 2022.' } },
  ],
  sources: [
    literature('Volcanoes: Principal Types of Volcanoes', 'Tilling, R. I., USGS', 'https://pubs.usgs.gov/gip/volc/types.html'),
    literature('Types of Volcanoes', 'U.S. National Park Service', 'https://www.nps.gov/subjects/volcanoes/types-of-volcanoes.htm'),
    literature('Composite Volcanoes (Stratovolcanoes)', 'U.S. National Park Service', 'https://www.nps.gov/articles/000/composite-volcanoes.htm'),
    literature('Cinder Cones', 'U.S. National Park Service', 'https://www.nps.gov/articles/000/cinder-cones.htm'),
    literature('What is a supervolcano? What is a supereruption?', 'USGS', 'https://www.usgs.gov/faqs/what-a-supervolcano-what-a-supereruption'),
    literature('Questions About Supervolcanoes', 'USGS', 'https://www.usgs.gov/volcanoes/yellowstone/questions-about-supervolcanoes'),
    literature('Submarine Eruptions', 'NOAA Pacific Marine Environmental Laboratory', 'https://www.pmel.noaa.gov/eoi/geology/submarine_eruptions.html'),
    literature('Shield Volcanoes', 'U.S. National Park Service', 'https://www.nps.gov/articles/000/shield-volcanoes.htm'),
    literature('Calderas', 'U.S. National Park Service', 'https://www.nps.gov/articles/000/calderas.htm'),
    literature('Fissure Volcanoes', 'U.S. National Park Service', 'https://www.nps.gov/articles/000/fissure-volcanoes.htm'),
    literature(
      'New Zealand supereruption provides time marker for the Last Glacial Maximum in Antarctica',
      'Dunbar, N. W. et al., Scientific Reports 7, 2017',
      'https://doi.org/10.1038/s41598-017-11758-0',
    ),
    literature('The 2018 rift eruption and summit collapse of Kīlauea Volcano', 'Neal, C. A. et al., Science 363, 2019', 'https://doi.org/10.1126/science.aav7046'),
    literature(
      'The 2010 explosive eruption of Java’s Merapi volcano – A ‘100-year’ event',
      'Surono et al., Journal of Volcanology and Geothermal Research 241–242, 2012',
      'https://doi.org/10.1016/j.jvolgeores.2012.06.018',
    ),
    literature('La Palma', 'Global Volcanism Program, Smithsonian Institution', 'https://volcano.si.edu/volcano.cfm?vn=383010'),
    literature('Reykjanes', 'Global Volcanism Program, Smithsonian Institution', 'https://volcano.si.edu/volcano.cfm?vn=371020'),
    literature('Do volcanoes occur in the ocean?', 'NOAA National Ocean Service', 'https://oceanservice.noaa.gov/facts/volcanoes.html'),
    literature('Submarine Volcanoes', 'Volcano World, Oregon State University', 'https://volcano.oregonstate.edu/submarine'),
    literature(
      'The January 2022 eruption of Hunga Tonga-Hunga Haʻapai volcano reached the mesosphere',
      'Proud, S. R., Prata, A. T. & Schmauß, S., Science 378, 2022',
      'https://doi.org/10.1126/science.abo4076',
    ),
    literature('Kamaʻehuakanaloa', 'USGS', 'https://www.usgs.gov/volcanoes/kama%E2%80%98ehuakanaloa'),
    VOLCANO_TYPES_IMAGE_SOURCE,
    OWN_ILLUSTRATIONS,
  ],
  lastChecked: '2026-12-27',
};
