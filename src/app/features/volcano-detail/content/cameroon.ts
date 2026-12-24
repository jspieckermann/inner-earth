import { CAMEROON_IMAGE, CAMEROON_IMAGE_SOURCE } from './cameroon-image';
import { CAMEROON_MAP_GEO } from './cameroon-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Kamerunberg. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 23.12.2026, geprüft von
 * mr-blue am 23.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Ursache der Kamerun-Linie: umstritten (Déruelle u. a. 2007: „Hot Line“ aus Mantelaufstieg unter der Platte und
 *   alten Bruchzonen; Reusch u. a. 2010: Strömung im oberen Mantel am Rand des Kongo-Kratons; Njome und de Wit 2014: keine
 *   einfache Erklärung) → Text nennt beide Deutungen, Karte zeigt keinen Hotspot.
 * - Länge der Kamerun-Linie: 1.600 km (Reusch u. a.), rund 1.700 km (Njome und de Wit), rund 2.000 km (Déruelle u. a.)
 *   → „rund 1.600 bis 2.000 km, je nach Zählung“.
 * - Länge des Lavastroms 1999: 9,2 km (Wantim u. a. 2018), rund 10 km (Suh u. a. 2010) → „etwa 9 bis 10 km“.
 * - „Rund 200 m vor dem Meer“ (1999): nur in Sekundärquellen, die den GVP-Bericht wiedergeben; GVP-Seite war nicht
 *   abrufbar (403) → Abgleich mit dem GVP-Bericht steht aus.
 * - Höhe: GVP 4.095 m (Vulkandaten); SRTM-Daten stützen nach Wikipedia nur rund 4.040 m → Text nennt 4.095 m (GVP).
 * - Pfeil der Plattenbewegung (Nordosten): Bezugssystem ohne Gesamtdrehung (NNR-MORVEL56, Argus u. a. 2011); der
 *   Richtung von mr-blue nachgerechnet (rund 48°, „nach Nordosten“ passt).
 * - Überwachung: Verzeichnis der Observatorien (WOVO) ist undatiert; Stationszahl deshalb mit diesem Vorbehalt.
 * - Querschnitt: ohne Meer. Die Küstenseite ist nur beschriftet; die Vorlage zeichnet Wasser auf beiden Seiten, und die
 *   Nordostseite liegt im Landesinneren.
 */
export const CAMEROON: VolcanoDetailContent = {
  id: 'cameroon',
  image: {
    ...CAMEROON_IMAGE,
    alt: {
      de: 'Der Kamerunberg von der Stadt Buea aus gesehen: eine lange, breite Bergflanke mit hellen Rinnen, der Gipfel steckt in Wolken. Davor stehen Bäume am Rand einer Straße',
      en: 'Mount Cameroon seen from the town of Buea: a long, broad mountain flank with pale gullies, its summit hidden in cloud. Trees stand in front of it beside a road',
    },
  },
  plateSetting: {
    de: 'Mitten auf der Afrikanischen Platte, weit von jeder Plattengrenze, an der Kamerun-Linie',
    en: 'In the middle of the African Plate, far from any plate boundary, on the Cameroon Line',
  },
  essentials: [
    {
      de: 'Der Kamerunberg ist ein 4.095 m hoher Vulkan an der Küste Westafrikas, am Golf von Guinea.',
      en: 'Mount Cameroon is a 4,095 m high volcano on the coast of West Africa, on the Gulf of Guinea.',
    },
    {
      de: 'Er liegt an keiner Plattengrenze, sondern an der Kamerun-Linie, einer Kette von Vulkanen im Meer und an Land. Warum sie entstand, ist bis heute umstritten.',
      en: 'It does not sit on a plate boundary but on the Cameroon Line, a chain of volcanoes in the sea and on land. Why the chain formed is still debated.',
    },
    {
      de: 'Er bricht meist aus Spalten an den Flanken aus. 1922 floss Lava bis in den Atlantik, 1999 kam sie dem Meer sehr nahe.',
      en: 'It usually erupts from fissures on its flanks. In 1922 lava flowed into the Atlantic, and in 1999 it came very close to the sea.',
    },
    {
      de: 'Der letzte Ausbruch war im Jahr 2000. Danach verzeichnet das Global Volcanism Program keinen weiteren.',
      en: 'The most recent eruption was in 2000. The Global Volcanism Program records none since.',
    },
    {
      de: 'Rund 500.000 Menschen leben und arbeiten an seinen Hängen, unter anderem in Buea und Limbe.',
      en: 'About 500,000 people live and work on its slopes, including in Buea and Limbe.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Der Kamerunberg liegt mitten auf der Afrikanischen Platte. Die nächste Plattengrenze ist mehr als 2.000 km entfernt. Eine abtauchende Platte oder ein Grabenbruch, an dem Platten auseinanderdriften, gibt es hier nicht.',
        en: 'Mount Cameroon lies in the middle of the African Plate. The nearest plate boundary is more than 2,000 km away. There is no sinking plate and no rift where plates pull apart here.',
      },
      {
        de: 'Er gehört zur Kamerun-Linie: einer Kette von Vulkanen, die von Inseln im Golf von Guinea quer durch Kamerun bis in die Gegend des Tschadsees reicht. Sie ist je nach Zählung rund 1.600 bis 2.000 km lang und verläuft über die Grenze zwischen Meer und Festland. Auch die Insel Bioko mit dem Pico Basilé gehört dazu.',
        en: 'It belongs to the Cameroon Line: a chain of volcanoes that runs from islands in the Gulf of Guinea across Cameroon to the region of Lake Chad. Depending on how it is counted, it is some 1,600 to 2,000 km long, and it crosses the boundary between ocean and continent. The island of Bioko with Pico Basilé belongs to it too.',
      },
      {
        de: 'Warum es diese Kette gibt, ist umstritten. Ein Hotspot wie unter Hawaii passt schlecht: Die Vulkane werden nicht gleichmäßig in einer Richtung jünger, wie es bei einer Spur über einem Hotspot zu erwarten wäre. Zwei verbreitete Deutungen sind: Nach der einen steigt heißes Material aus dem Erdmantel unterhalb der Erdplatte unter der ganzen Linie auf, hebt die Platte an und lässt Gestein schmelzen; dabei wurden uralte Bruchzonen wieder aktiv (Déruelle u. a. 2007, „Hot Line“). Nach der anderen entsteht die Schmelze durch eine Strömung im oberen Mantel am Rand des Kongo-Kratons, eines alten, besonders dicken Teils der Platte (Reusch u. a. 2010).',
        en: 'Why the chain exists is disputed. A hotspot like the one under Hawaii fits poorly: the volcanoes do not get steadily younger in one direction, as a trail above a hotspot would. Two widely discussed interpretations are: In one, hot material rises from the mantle below the plate along the whole line, lifts the plate and makes rock melt; ancient fracture zones became active again (Déruelle et al. 2007, “Hot Line”). In the other, the melt comes from a flow in the upper mantle at the edge of the Congo Craton, an old, especially thick part of the plate (Reusch et al. 2010).',
      },
      {
        de: 'Ein Überblick von 2014 kommt zu dem Schluss, dass es bisher keine einfache Erklärung gibt (Njome und de Wit 2014). Deshalb zeigt die Karte unten keinen Hotspot.',
        en: 'A 2014 review concludes that so far there is no simple explanation (Njome and de Wit 2014). That is why the map below shows no hotspot.',
      },
      {
        de: 'Am Kamerunberg selbst steigt das Magma meist in Spalten auf, die der Nordost–Südwest-Richtung der Kette folgen. Seine Lava ist meist Basanit, ein dunkles, kieselsäurearmes Vulkangestein.',
        en: 'On Mount Cameroon itself the magma mostly rises along fissures that follow the north-east to south-west direction of the chain. Its lava is mostly basanite, a dark volcanic rock that is low in silica.',
      },
    ],
    map: {
      geo: CAMEROON_MAP_GEO,
      volcanoes: [
        { id: 'tombel-graben', name: { de: 'Tombel-Graben', en: 'Tombel Graben' }, labelOffset: [10, -8] },
        {
          id: 'cameroon',
          name: { de: 'Kamerunberg', en: 'Mount Cameroon' },
          main: true,
          labelOffset: [18, 6],
        },
        { id: 'basile-pico', name: { de: 'Pico Basilé', en: 'Pico Basilé' }, labelOffset: [12, -8] },
      ],
      motion: {
        from: [50, 310],
        to: [90, 262],
        label: {
          x: 20,
          y: 336,
          text: { de: 'Platte driftet nach Nordosten', en: 'Plate drifts north-east' },
          tone: 'plate',
          small: true,
        },
      },
      labels: [
        { x: 30, y: 60, text: { de: 'Nigeria', en: 'Nigeria' }, tone: 'land' },
        { x: 520, y: 250, text: { de: 'Kamerun', en: 'Cameroon' }, tone: 'land', anchor: 'middle' },
        { x: 200, y: 288, text: { de: 'Bioko', en: 'Bioko' }, tone: 'land', anchor: 'middle' },
        {
          x: 100,
          y: 220,
          text: { de: 'Golf von Guinea', en: 'Gulf of Guinea' },
          tone: 'muted',
          anchor: 'middle',
        },
        {
          x: 540,
          y: 400,
          text: { de: 'Afrikanische Platte', en: 'African Plate' },
          tone: 'plate',
          anchor: 'middle',
        },
      ],
      caption: {
        de: 'Der Kamerunberg liegt mitten auf der Afrikanischen Platte. Auf der Karte gibt es keine Plattengrenze; die nächste ist mehr als 2.000 km entfernt. Auch ein Hotspot ist nicht eingezeichnet, weil der Ursprung der Kamerun-Linie umstritten ist. Zur selben Kette gehört der Pico Basilé auf der Insel Bioko. Der Pfeil zeigt die Richtung, in die sich die Platte bewegt.',
        en: 'Mount Cameroon lies in the middle of the African Plate. There is no plate boundary on the map; the nearest is more than 2,000 km away. No hotspot is drawn either, because the origin of the Cameroon Line is disputed. Pico Basilé on the island of Bioko belongs to the same chain. The arrow shows the direction in which the plate moves.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Kamerunberg von Südwest nach Nordost',
      en: 'Cross-section through Mount Cameroon from south-west to north-east',
    },
    height: 0.85,
    sides: {
      west: { de: 'Südwest · Küstenseite', en: 'South-west · coastal side' },
      east: { de: 'Nordost · Hinterland', en: 'North-east · hinterland' },
    },
    overrides: {
      magma: {
        label: { de: 'Magma aus der Tiefe', en: 'Magma from depth' },
        text: {
          de: 'Das Magma kommt aus dem Erdmantel und steigt durch die Kruste auf. Welche Wege es unter dem Berg nimmt, wird noch erforscht.',
          en: 'The magma comes from the Earth’s mantle and rises through the crust. Researchers are still working out which routes it takes beneath the mountain.',
        },
      },
      conduit: {
        label: { de: 'Aufstieg des Magmas', en: 'Rising magma' },
        text: {
          de: 'Das Magma steigt durch Spalten auf. 1999 öffneten sich Spalten an der Flanke, weit unterhalb des Gipfels; 2000 brach er nahe dem Gipfel und an der oberen Flanke aus.',
          en: 'The magma rises through fissures. In 1999 fissures opened on the flank, far below the summit; in 2000 it erupted near the summit and on the upper flank.',
        },
      },
      crater: {
        label: { de: 'Krater und Kegel', en: 'Craters and cones' },
        text: {
          de: 'Auf dem Berg sitzen viele Krater und kleine Kegel aus Schlacke, jeder von einem früheren Ausbruch. Der Ausbruch von 1999 kam nicht von hier, sondern aus Spalten an der Flanke.',
          en: 'The mountain carries many craters and small cinder cones, each from an earlier eruption. The 1999 eruption did not come from here but from fissures on the flank.',
        },
      },
      layers: {
        label: { de: 'Lava- und Schlackenschichten', en: 'Layers of lava and cinders' },
        text: {
          de: 'Über sehr lange Zeit legten sich Lavaströme und Schlacke Schicht auf Schicht übereinander. Die Lava ist meist ein Basanit, ein dunkles, kieselsäurearmes Gestein.',
          en: 'Over a very long time, lava flows and cinders piled up layer upon layer. The lava is mostly a basanite, a dark rock that is low in silica.',
        },
      },
    },
    extraParts: [
      {
        after: 'layers',
        part: {
          id: 'lava-1999-2000',
          label: { de: 'Lavaströme von 1999 und 2000', en: 'Lava flows of 1999 and 2000' },
          text: {
            de: '1999 brachen auf der Flanke Spalten bei etwa 2.650 m und 1.500 m Höhe auf (zuerst oben, zwei Tage später unten). Aus den unteren floss ein etwa 9 bis 10 km langer Lavastrom bergab, durchtrennte die Küstenstraße und kam dem Meer bis auf rund 200 m nahe. 2000 folgte ein kleinerer Ausbruch.',
            en: 'In 1999 fissures opened on the flank at about 2,650 m and 1,500 m elevation (first the upper, two days later the lower). From the lower ones a lava flow some 9 to 10 km long ran downhill, cut the coastal road and came to within about 200 m of the sea. A smaller eruption followed in 2000.',
          },
          shape: {
            d: 'M200 278L220 275L300 242L360 198L380 177L380 187L360 208L300 252L220 285L200 288Z',
            material: 'lava',
          },
          marker: [276, 228],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 1909,
      text: {
        de: 'Ausbruch von April bis Juni an der Nordostflanke bei den Okoli-Kratern.',
        en: 'Eruption from April to June on the north-east flank near the Okoli craters.',
      },
    },
    {
      from: 1922,
      text: {
        de: 'Von Februar bis August bricht der Vulkan an der Südwestflanke aus. Ein Lavastrom erreicht den Atlantik.',
        en: 'From February to August the volcano erupts on its south-west flank. A lava flow reaches the Atlantic.',
      },
    },
    {
      from: 1954,
      text: {
        de: 'Ausbruch von Ende Juni bis Ende Juli, unmittelbar südlich des Gipfels.',
        en: 'Eruption from late June to late July, immediately south of the summit.',
      },
    },
    {
      from: 1959,
      text: {
        de: 'Spaltenausbruch an der Nordostflanke im Februar und März.',
        en: 'Fissure eruption on the north-east flank in February and March.',
      },
    },
    {
      from: 1982,
      text: {
        de: 'Spaltenausbruch: Lava fließt durch Wald und Ölpalmen-Plantagen, Menschen werden in Sicherheit gebracht.',
        en: 'Fissure eruption: lava flows through forest and oil-palm plantations, and people are moved to safety.',
      },
    },
    {
      from: 1999,
      text: {
        de: 'Flankenausbruch vom 28. März bis 22. April. Ein Lavastrom durchtrennt die Küstenstraße, rund 600 Menschen in Bakingili verlassen ihr Dorf.',
        en: 'Flank eruption from 28 March to 22 April. A lava flow cuts the coastal road, and about 600 people in Bakingili leave their village.',
      },
    },
    {
      from: 2000,
      text: {
        de: 'Letzter bekannter Ausbruch: Ausbruch nahe dem Gipfel und an der oberen Flanke vom 28. Mai bis 19. Juni, kleiner als der von 1999.',
        en: 'Most recent known eruption: an eruption near the summit and on the upper flank from 28 May to 19 June, smaller than the one in 1999.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch von 1999', en: 'The 1999 eruption' },
    paragraphs: [
      {
        de: 'Am 28. März 1999 brachen an der Flanke des Kamerunbergs Spalten bei etwa 2.650 m Höhe auf, zwei Tage später weitere bei etwa 1.500 m. An der oberen flogen Asche und Gesteinsbrocken umher, sie verschmutzten Pflanzen und Trinkwasser.',
        en: 'On 28 March 1999 fissures opened on the flank of Mount Cameroon at about 2,650 m elevation, and two days later more at about 1,500 m. At the upper one ash and rock fragments flew through the air and fouled plants and drinking water.',
      },
      {
        de: 'Aus der unteren Spalte floss die Lava, und zwar weit: Ein etwa 9 bis 10 km langer Strom wälzte sich bergab zur Küste, zerstörte Felder und Wald und durchtrennte die einzige große Küstenstraße. Rund 600 Menschen in Bakingili mussten das Dorf verlassen.',
        en: 'Lava poured out of the lower fissure, and it travelled far: a flow some 9 to 10 km long rolled downhill towards the coast, destroyed fields and forest and cut the only major coastal road. About 600 people in Bakingili had to leave their village.',
      },
      {
        de: 'Am 22. April war der Ausbruch vorbei. Die Lava hatte das Meer nicht erreicht, war aber nur noch rund 200 m davon entfernt. Eine Untersuchung in vier Küstenorten zeigte: Die Folgen für Landwirtschaft, Wasser und Handel dauerten länger an als der Ausbruch selbst. Einziger Gewinn: Der erkaltete Lavastrom wurde zur Touristenattraktion.',
        en: 'By 22 April the eruption was over. The lava had not reached the sea but stopped only about 200 m short of it. A study in four coastal villages found that the effects on farming, water and trade lasted longer than the eruption itself. The only gain: the cooled lava flow became a tourist attraction.',
      },
    ],
    note: {
      de: 'Wie lang war der Lavastrom? Eine Studie nennt 9,2 km, eine andere rund 10 km, je nachdem, wo man misst.',
      en: 'How long was the lava flow? One study gives 9.2 km, another about 10 km, depending on where one measures.',
    },
  },
  people: [
    {
      title: { de: 'Leben am Vulkan', en: 'Life on the volcano' },
      text: {
        de: 'Rund 500.000 Menschen leben und arbeiten an den fruchtbaren Hängen. Das größte Risiko durch Lavaströme trägt nach einer Berechnung die Küstenstadt Limbe mit der Ölraffinerie des Landes. Buea liegt näher am Gipfel, ist aber weniger gefährdet.',
        en: 'About 500,000 people live and work on the fertile slopes. According to one calculation, the coastal town of Limbe, home of the country’s oil refinery, faces the greatest risk from lava flows. Buea lies closer to the summit but is less at risk.',
      },
    },
    {
      title: { de: 'Ein Berg voller Arten', en: 'A mountain full of species' },
      text: {
        de: 'Im Nationalpark am Kamerunberg wachsen rund 2.300 Pflanzenarten, 49 davon gibt es nur hier. Der Wald ändert sich vom Küstenwald bis zum Gras nahe dem Gipfel in einem Zug – ein seltener Übergang in Afrika.',
        en: 'Mount Cameroon National Park holds about 2,300 plant species, 49 of which occur only here. The vegetation changes from coastal forest to grassland near the summit in one unbroken sweep, a rare transition in Africa.',
      },
    },
    {
      title: { de: 'Der Lauf der Hoffnung', en: 'The Race of Hope' },
      text: {
        de: 'Jedes Jahr rennen Läuferinnen und Läufer auf den Berg und wieder hinunter, 42 km weit. Die 31. Auflage fand im Februar 2026 statt. Das Rennen trägt auch den französischen Namen „La Course de l’Espoir“.',
        en: 'Every year runners race up the mountain and back down, 42 km in all. The 31st edition took place in February 2026. The race is also known by its French name, “La Course de l’Espoir”.',
      },
    },
  ],
  today: {
    asOf: '2026-12-23',
    paragraphs: [
      {
        de: 'Das Global Volcanism Program führt den Kamerunberg als Vulkan mit dem letzten Ausbruch im Jahr 2000. Er kann jederzeit wieder ausbrechen: In den letzten rund 100 Jahren brach er mehrfach aus.',
        en: 'The Global Volcanism Program lists Mount Cameroon with its last eruption in 2000. It can erupt again at any time: it erupted several times in the past roughly 100 years.',
      },
      {
        de: 'Überwacht wird er von der Station ARGV des kamerunischen Instituts für geologische und Bergbauforschung (IRGM) in Ekona bei Buea. Nach dem Verzeichnis der Vulkanobservatorien (WOVO, ohne Datum) sendet ein Netz aus sechs Erdbebenstationen seine Daten laufend zur Station; das Team ist klein. Ob und wie das Netz heute arbeitet, konnten wir nicht aus einer aktuellen Quelle belegen.',
        en: 'It is monitored by the ARGV station of Cameroon’s Institute for Geological and Mining Research (IRGM) in Ekona near Buea. According to the directory of volcano observatories (WOVO, undated), a network of six seismic stations sends its data to the station continuously; the team is small. We could not confirm from a current source whether and how the network works today.',
      },
      {
        de: 'Die größte Gefahr sind Lavaströme: Sie fließen von den Flanken schnell bis in bewohntes Land. Dazu kommen Aschefall und herumfliegende Gesteinsbrocken in der Nähe der Spalten sowie Erdbeben vor Ausbrüchen.',
        en: 'The greatest danger is lava flows: they run from the flanks quickly into inhabited land. Added to this are ashfall and flying rock fragments near the fissures, and earthquakes ahead of eruptions.',
      },
    ],
    monitoring: {
      label: {
        de: 'Antenne de Recherches Géophysiques et Volcanologiques (ARGV) des IRGM, Kamerun',
        en: 'Antenne de Recherches Géophysiques et Volcanologiques (ARGV) of the IRGM, Cameroon',
      },
      url: 'https://wovo.iavceivolcano.org/members-observatories-directory/institut-de-recherches-gogiques-et-minis-irgm-antenne-de-recherches-ghysiques-et-volcanologiques-argv/',
    },
  },
  visit: [
    {
      title: { de: 'Anreise und Ausgangspunkt', en: 'Getting there' },
      text: {
        de: 'Der Berg wird meist von der Stadt Buea am Südosthang aus bestiegen. Die Küstenstadt Limbe liegt am Fuß des Berges.',
        en: 'The mountain is usually climbed from the town of Buea on its south-east slope. The coastal town of Limbe lies at its foot.',
      },
    },
    {
      title: { de: 'Wandern', en: 'Hiking' },
      text: {
        de: 'Der Weg führt durch Regenwald, Nebelwald und Grasland bis in die kahle Gipfelregion über 4.000 m. Eine Besteigung dauert mehrere Tage, am Weg gibt es einfache Hütten. Das Ziel liegt höher als viele Alpengipfel: Höhenanpassung und Wetterschutz einplanen.',
        en: 'The route leads through rainforest, cloud forest and grassland to the bare summit region above 4,000 m. A climb takes several days, with basic huts along the way. The goal is higher than many Alpine peaks, so plan for acclimatisation and weather protection.',
      },
    },
    {
      title: { de: 'Reisezeit', en: 'When to go' },
      text: {
        de: 'Der Berg zählt zu den regenreichsten Gegenden Afrikas, am Kap Debundscha fallen über 10.000 mm Regen im Jahr. Bessere Sicht verspricht die Trockenzeit, etwa von November bis März.',
        en: 'The mountain is among the rainiest places in Africa; at Cape Debundscha more than 10,000 mm of rain falls a year. The dry season, roughly November to March, offers better views.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Reisehinweise für Kamerun können sich schnell ändern. Vor jeder Reise die aktuellen amtlichen Hinweise lesen, zum Beispiel die des Auswärtigen Amts, und sich vor Ort bei den Behörden und dem Nationalpark informieren.',
        en: 'Travel advice for Cameroon can change quickly. Before any trip, read the current official advice, for example from your foreign ministry, and ask the local authorities and the national park on site.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Der nasseste Ort', en: 'The wettest spot' },
      text: {
        de: 'Am Kap Debundscha an der Südwestküste des Berges fallen über 10.000 mm Regen im Jahr. Im Nordosten des Berges sind es weniger als 2.000 mm.',
        en: 'At Cape Debundscha on the mountain’s south-west coast more than 10,000 mm of rain falls a year. On the north-east side of the mountain it is less than 2,000 mm.',
      },
    },
    {
      title: { de: 'Lava als Attraktion', en: 'Lava as an attraction' },
      text: {
        de: 'Nach 1999 zogen die erstarrten Lavaströme Besucher an. Der Tourismus brachte den Anwohnern etwas Geld für Essen, Getränke und Unterkunft.',
        en: 'After 1999 the solidified lava flows attracted visitors. The tourism brought locals some income for food, drink and lodging.',
      },
    },
    {
      title: { de: 'Der Nyos-See an derselben Kette', en: 'Lake Nyos on the same chain' },
      text: {
        de: 'Auch der Nyos-See liegt an der Kamerun-Linie. 1986 stieg dort plötzlich Kohlendioxid aus dem See auf und erstickte mindestens 1.700 Menschen.',
        en: 'Lake Nyos lies on the Cameroon Line too. In 1986 carbon dioxide suddenly rose out of the lake and suffocated at least 1,700 people.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Was ist ein Hotspot?', en: 'What is a hotspot?' },
      text: {
        de: 'Ein Hotspot ist eine Stelle, an der heißes Gestein aus dem tiefen Erdmantel aufsteigt. Wandert eine Platte darüber hinweg, entsteht eine Kette aus immer älteren Vulkanen. Bei der Kamerun-Linie fehlt diese gleichmäßige Altersfolge, deshalb streiten Fachleute über die Ursache.',
        en: 'A hotspot is a place where hot rock rises from the deep mantle. When a plate moves over it, a chain of ever older volcanoes forms. The Cameroon Line lacks this steady sequence of ages, which is why experts disagree about its cause.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Schichtvulkan?', en: 'What is a stratovolcano?' },
      text: {
        de: 'Ein Schichtvulkan wächst, indem sich bei vielen Ausbrüchen Lava und Asche in Schichten übereinanderlegen. Der Kamerunberg ist ein riesiger Vertreter, dessen Lava eher fließt als explodiert.',
        en: 'A stratovolcano grows as lava and ash pile up in layers over many eruptions. Mount Cameroon is a giant example, whose lava tends to flow rather than explode.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
  ],
  sources: [
    {
      title: { de: 'Cameroon (224010)', en: 'Cameroon (224010)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=224010',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'The Cameroon Hot Line (CHL): A unique example of active alkaline intraplate structure in both oceanic and continental lithospheres',
        en: 'The Cameroon Hot Line (CHL): A unique example of active alkaline intraplate structure in both oceanic and continental lithospheres',
      },
      publisher: {
        de: 'Déruelle, B., Ngounouno, I. und Demaiffe, D., Comptes Rendus Géoscience 339, S. 589–600, 2007',
        en: 'Déruelle, B., Ngounouno, I. and Demaiffe, D., Comptes Rendus Géoscience 339, pp. 589–600, 2007',
      },
      url: 'https://doi.org/10.1016/j.crte.2007.07.007',
    },
    {
      title: {
        de: 'Upper mantle structure beneath Cameroon from body wave tomography and the origin of the Cameroon Volcanic Line',
        en: 'Upper mantle structure beneath Cameroon from body wave tomography and the origin of the Cameroon Volcanic Line',
      },
      publisher: {
        de: 'Reusch, A. M. u. a., Geochemistry, Geophysics, Geosystems 11, 2010',
        en: 'Reusch, A. M. et al., Geochemistry, Geophysics, Geosystems 11, 2010',
      },
      url: 'https://doi.org/10.1029/2010GC003200',
    },
    {
      title: {
        de: 'The Cameroon Line: Analysis of an intraplate magmatic province transecting both oceanic and continental lithospheres: Constraints, controversies and models',
        en: 'The Cameroon Line: Analysis of an intraplate magmatic province transecting both oceanic and continental lithospheres: Constraints, controversies and models',
      },
      publisher: {
        de: 'Njome, M. S. und de Wit, M. J., Earth-Science Reviews 139, S. 168–194, 2014',
        en: 'Njome, M. S. and de Wit, M. J., Earth-Science Reviews 139, pp. 168–194, 2014',
      },
      url: 'https://doi.org/10.1016/j.earscirev.2014.09.003',
    },
    {
      title: {
        de: 'The 1999 and 2000 eruptions of Mount Cameroon: eruption behaviour and petrochemistry of lava',
        en: 'The 1999 and 2000 eruptions of Mount Cameroon: eruption behaviour and petrochemistry of lava',
      },
      publisher: {
        de: 'Suh, C. E. u. a., Bulletin of Volcanology 65, S. 267–281, 2003',
        en: 'Suh, C. E. et al., Bulletin of Volcanology 65, pp. 267–281, 2003',
      },
      url: 'https://doi.org/10.1007/s00445-002-0257-7',
    },
    {
      title: {
        de: 'Morphology and structure of the 1999 lava flows at Mount Cameroon Volcano (West Africa) and their bearing on the emplacement dynamics of volume-limited flows',
        en: 'Morphology and structure of the 1999 lava flows at Mount Cameroon Volcano (West Africa) and their bearing on the emplacement dynamics of volume-limited flows',
      },
      publisher: {
        de: 'Suh, C. E. u. a., Geological Magazine 148, S. 22–34, 2011',
        en: 'Suh, C. E. et al., Geological Magazine 148, pp. 22–34, 2011',
      },
      url: 'https://doi.org/10.1017/S0016756810000312',
    },
    {
      title: {
        de: 'Forensic assessment of the 1999 Mount Cameroon eruption, West-Central Africa',
        en: 'Forensic assessment of the 1999 Mount Cameroon eruption, West-Central Africa',
      },
      publisher: {
        de: 'Wantim, M. N. u. a., Journal of Volcanology and Geothermal Research 358, S. 13–30, 2018',
        en: 'Wantim, M. N. et al., Journal of Volcanology and Geothermal Research 358, pp. 13–30, 2018',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2018.06.007',
    },
    {
      title: { de: 'Lava flow hazard and risk at Mt. Cameroon volcano', en: 'Lava flow hazard and risk at Mt. Cameroon volcano' },
      publisher: {
        de: 'Favalli, M. u. a., Bulletin of Volcanology 74, S. 423–439, 2012',
        en: 'Favalli, M. et al., Bulletin of Volcanology 74, pp. 423–439, 2012',
      },
      url: 'https://doi.org/10.1007/s00445-011-0540-6',
    },
    {
      title: {
        de: 'Geologically current motion of 56 plates relative to the no-net-rotation reference frame',
        en: 'Geologically current motion of 56 plates relative to the no-net-rotation reference frame',
      },
      publisher: {
        de: 'Argus, D. F., Gordon, R. G. und DeMets, C., Geochemistry, Geophysics, Geosystems 12, 2011 (Pfeil der Plattenbewegung)',
        en: 'Argus, D. F., Gordon, R. G. and DeMets, C., Geochemistry, Geophysics, Geosystems 12, 2011 (plate-motion arrow)',
      },
      url: 'https://doi.org/10.1029/2011GC003751',
    },
    {
      title: {
        de: 'Verzeichnis der Vulkanobservatorien: Antenne de Recherches Géophysiques et Volcanologiques (ARGV), IRGM',
        en: 'Directory of volcano observatories: Antenne de Recherches Géophysiques et Volcanologiques (ARGV), IRGM',
      },
      publisher: {
        de: 'World Organization of Volcano Observatories (WOVO), IAVCEI',
        en: 'World Organization of Volcano Observatories (WOVO), IAVCEI',
      },
      url: 'https://wovo.iavceivolcano.org/members-observatories-directory/institut-de-recherches-gogiques-et-minis-irgm-antenne-de-recherches-ghysiques-et-volcanologiques-argv/',
    },
    {
      title: { de: 'Mount Cameroon National Park (Faktenblatt)', en: 'Mount Cameroon National Park (fact sheet)' },
      publisher: { de: 'WWF', en: 'WWF' },
      url: 'https://wwfeu.awsassets.panda.org/downloads/fact_sheet_mount_cameroon_national_park.pdf',
    },
    {
      title: { de: 'Mount Cameroon National Park', en: 'Mount Cameroon National Park' },
      publisher: {
        de: 'Tropical Important Plant Areas, Royal Botanic Gardens, Kew',
        en: 'Tropical Important Plant Areas, Royal Botanic Gardens, Kew',
      },
      url: 'https://tipas.kew.org/core/factsheets/mount-cameroon-national-park.pdf',
    },
    {
      title: {
        de: '31st edition of the Mount Cameroon Race of Hope brings runners and mountain communities together',
        en: '31st edition of the Mount Cameroon Race of Hope brings runners and mountain communities together',
      },
      publisher: { de: 'FAO, Mountain Partnership', en: 'FAO, Mountain Partnership' },
      url: 'https://www.fao.org/mountain-partnership/news/newsroom/news-detail/31st-edition-of-the-mount-cameroon-race-of-hope-brings-runners-and-mountain-communities-together/en',
    },
    {
      title: { de: 'Lake Nyos Gas Disaster', en: 'Lake Nyos gas disaster' },
      publisher: {
        de: 'U.S. Geological Survey, Open-File Report 87-97',
        en: 'U.S. Geological Survey, Open-File Report 87-97',
      },
      url: 'https://pubs.usgs.gov/of/1987/0097/report.pdf',
    },
    CAMEROON_IMAGE_SOURCE,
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
