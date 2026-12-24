import { AIRA_IMAGE, AIRA_IMAGE_SOURCE } from './aira-image';
import { AIRA_MAP_GEO } from './aira-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Sakurajima (Kennung `aira`: GVP führt den Vulkan als „Aira“, die Aira-Caldera mit dem aktiven Kegel
 * Sakurajima). Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 23.12.2026, geprüft von mr-blue am 23.12.2026.
 *
 * Strittig, uneinheitlich belegt oder nicht direkt geprüft und deshalb vorsichtig formuliert:
 * - Die GVP-Seite (282080) war beim Entwurf nicht abrufbar (Zugriff gesperrt). Die Aussagen stützen sich auf den Katalog der
 *   JMA („National Catalogue of the Active Volcanoes in Japan“, Kapitel 90 Sakurajima, Stand rund 2013), die Stadt
 *   Kagoshima, Todde u. a. 2017 und die Vulkanaschemeldung des Tokyo VAAC (JMA). Abgleich mit dem GVP selbst steht aus.
 * - Alter der Aira-Caldera: Stadt Kagoshima und Todde u. a. 2017 nennen rund 29.000 Jahre; das japanische Verkehrsministerium
 *   rund 30.000, andere Quellen rund 22.000 Jahre (unkalibriertes Radiokarbonalter) → „vor rund 29.000 Jahren“ mit Quelle genannt.
 * - Beginn des Sakurajima: rund 26.000 Jahre (JMA: Alter Kitadake 26.000 bis 24.000; Todde u. a. 2017); die Stadt Kagoshima
 *   nennt „rund 3.000 Jahre nach der Caldera“ → passt zu 29.000 minus 3.000.
 * - Höhe: 1.117 m (JMA „Elevation Point“, in der Quelle dem Gipfel Kitadake zugeordnet; die Beschriftung im Katalog ist nicht
 *   eindeutig) → der Text nennt nur „1.117 m“ als höchsten Punkt und für den aktiven Minamidake 1.060 m (JMA, gemessen).
 * - 1914: Opferzahl 58 Tote und 112 Verletzte nach JMA (Ausbruch und Erdbeben zusammen); die Zahl nach Ausbruch allein ist
 *   nicht ausgewiesen → Text nennt beides zusammen. Die Stärke des Erdbebens (7,1) und der kleine Tsunami nach JMA.
 * - Plattengrenze 160 der Mini-Karte: PB2002-Grenze 160 (Amurische/Okinawa-Platte) quer über Kyushu; der Okinawa-Trog ist
 *   Grenze 159 außerhalb des Ausschnitts. Die Bildunterschrift nennt die Linie eine starke Vereinfachung.
 * - Abtauchen der Philippinischen-See-Platte östlich von Kyushu: USGS Open-File Report 2010-1083-M beschreibt die Platte und
 *   ihre Gräben allgemein; eine ausdrückliche Aussage zum Sakurajima liegt im Volltext nicht vor.
 * - Ausbrüche 2026: belegt nur die Meldung des Tokyo VAAC vom 2. August 2026 (Asche bis FL100, rund 3.000 m); weitere
 *   Ausbrüche stehen nur in Blogs → nicht genannt. Keine aktuelle Warnstufe genannt.
 * - Einwohnerzahlen (Kagoshima 608.219, Sakurajima-Gebiet 5.262) stammen von 2011; mit Jahr genannt.
 * - Fährzeiten: Die Fahrzeit (rund 15 Minuten, bis 20 je nach Wetter) steht auf der Seite der Stadt; die Betriebszeiten
 *   wurden im Oktober 2025 geändert → keine Uhrzeiten genannt.
 */
export const AIRA: VolcanoDetailContent = {
  id: 'aira',
  image: {
    ...AIRA_IMAGE,
    alt: {
      de: 'Blick über die Häuser von Kagoshima auf den Sakurajima: Ein breiter, dunkler Vulkankegel steht jenseits der Bucht unter blauem Himmel mit weißen Wolken. Rechts ragt ein bewachsener Hang ins Bild',
      en: 'View over the houses of Kagoshima to Sakurajima: a broad, dark volcanic cone stands across the bay under a blue sky with white clouds. A vegetated slope juts into the picture on the right',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Philippinische-See-Platte östlich von Kyushu nach Nordwesten abtaucht, am Rand einer riesigen Caldera',
    en: 'Above the zone where the Philippine Sea Plate sinks north-westwards east of Kyushu, on the edge of a huge caldera',
  },
  essentials: [
    {
      de: 'Sakurajima ist der aktive Vulkan in der Aira-Caldera, einem Kessel von 17 mal 23 km im Süden der japanischen Insel Kyushu. Die Kagoshima-Bucht füllt den Kessel zum Teil.',
      en: 'Sakurajima is the active volcano inside the Aira caldera, a basin 17 by 23 km across in the south of the Japanese island of Kyushu. Kagoshima Bay fills part of the basin.',
    },
    {
      de: 'Er sitzt am Südrand der Caldera, gegenüber der Großstadt Kagoshima. 2011 hatte die Stadt rund 608.000 Einwohner.',
      en: 'It sits on the southern rim of the caldera, opposite the city of Kagoshima. In 2011 the city had about 608,000 inhabitants.',
    },
    {
      de: 'Bis 1914 war der Sakurajima eine Insel. Der Lavastrom des Ausbruchs von 1914 füllte die Meerenge und verband ihn mit der Ōsumi-Halbinsel.',
      en: 'Until 1914 Sakurajima was an island. The lava flow of the 1914 eruption filled the strait and joined it to the Ōsumi Peninsula.',
    },
    {
      de: 'Sein höchster Punkt liegt auf 1.117 m. Der aktive Gipfelkrater am Minamidake liegt auf rund 1.060 m.',
      en: 'Its highest point is at 1,117 m. The active summit crater on Minamidake lies at about 1,060 m.',
    },
    {
      de: 'Seit Oktober 1955 ist der Gipfelkrater sehr aktiv. Auch 2026 gab es Ausbrüche. Der Sakurajima gehört zu den aktivsten Vulkanen Japans.',
      en: 'Since October 1955 the summit crater has been very active. There were eruptions in 2026 as well. Sakurajima is one of the most active volcanoes in Japan.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Östlich von Kyushu verläuft ein Tiefseegraben im Meeresboden. Dort taucht die Philippinische-See-Platte, ein Stück Meeresboden, nach Nordwesten unter Kyushu ab. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und das Magma steigt auf. So entsteht die Kette von Vulkanen, zu der der Sakurajima gehört.',
        en: 'East of Kyushu a deep-sea trench runs along the seafloor. There the Philippine Sea Plate, a slab of seafloor, sinks north-westwards beneath Kyushu. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and the magma rises. This is how the chain of volcanoes forms to which Sakurajima belongs.',
      },
      {
        de: 'Vor rund 29.000 Jahren ereignete sich im heutigen Nordteil der Kagoshima-Bucht ein gewaltiger Ausbruch. Er leerte eine große Magmakammer, und das Land darüber brach ein. So entstand die Aira-Caldera, ein Kessel von 17 km Länge von Nord nach Süd und 23 km von West nach Ost. Das Meer füllt ihn heute zum Teil.',
        en: 'About 29,000 years ago a huge eruption took place in what is now the northern part of Kagoshima Bay. It emptied a large magma chamber, and the land above collapsed. This is how the Aira caldera formed, a basin 17 km long from north to south and 23 km from west to east. The sea fills part of it today.',
      },
      {
        de: 'Am Südrand der Caldera begann vor rund 26.000 Jahren eine neue Tätigkeit: Der Sakurajima entstand. Er besteht aus zwei großen Vulkanen, dem Kitadake im Norden und dem Minamidake im Süden, dazu kleineren Nebenvulkanen. Zuerst war der Kitadake tätig, bis vor rund 5.000 Jahren. Dann wanderte der Schlot nach Süden. Der Minamidake ist der Teil, der heute ausbricht.',
        en: 'About 26,000 years ago new activity began on the southern rim of the caldera: Sakurajima was born. It consists of two large volcanoes, Kitadake in the north and Minamidake in the south, plus smaller satellite volcanoes. Kitadake was active first, until about 5,000 years ago. Then the vent moved south. Minamidake is the part that erupts today.',
      },
    ],
    map: {
      geo: AIRA_MAP_GEO,
      volcanoes: [
        { id: 'kirishimayama', name: { de: 'Kirishima', en: 'Kirishima' }, labelOffset: [10, 4] },
        {
          id: 'yonemaru-sumiyoshiike',
          name: { de: 'Yonemaru-Sumiyoshiike', en: 'Yonemaru-Sumiyoshiike' },
          labelOffset: [-10, -4],
          labelAnchor: 'end',
        },
        { id: 'aira', name: { de: 'Sakurajima', en: 'Sakurajima' }, main: true, labelOffset: [16, 4] },
        { id: 'ata', name: { de: 'Ata', en: 'Ata' }, labelOffset: [-10, 4], labelAnchor: 'end' },
        { id: 'kikai', name: { de: 'Kikai', en: 'Kikai' }, labelOffset: [-10, 4], labelAnchor: 'end' },
        {
          id: 'kuchinoerabujima',
          name: { de: 'Kuchinoerabujima', en: 'Kuchinoerabujima' },
          labelOffset: [10, 4],
        },
      ],
      motion: {
        from: [600, 452],
        to: [566, 422],
        label: { x: 626, y: 468, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true, anchor: 'end' },
      },
      labels: [
        { x: 40, y: 60, text: { de: 'Kyushu', en: 'Kyushu' }, tone: 'land' },
        { x: 14, y: 345, text: { de: 'Eurasische Platte', en: 'Eurasian Plate' }, tone: 'plate' },
        { x: 626, y: 395, text: { de: 'Philippinische', en: 'Philippine' }, tone: 'plate', anchor: 'end' },
        { x: 626, y: 412, text: { de: 'See-Platte', en: 'Sea Plate' }, tone: 'plate', anchor: 'end' },
        { x: 626, y: 60, text: { de: 'Pazifischer Ozean', en: 'Pacific Ocean' }, tone: 'muted', anchor: 'end' },
        { x: 14, y: 440, text: { de: 'Ostchinesisches Meer', en: 'East China Sea' }, tone: 'muted', small: true },
      ],
      caption: {
        de: 'Östlich von Kyushu taucht die Philippinische-See-Platte nach Nordwesten ab (Linien mit Zacken rechts im Bild). Die gestrichelte Linie ohne Zacken quer über Kyushu ist im Plattenmodell (PB2002) die Grenze zwischen der Amurischen Platte im Norden und der kleinen Okinawa-Platte im Süden. Das Modell setzt damit die Dehnung des Okinawa-Trogs, eines Beckens hinter dem Ryukyu-Inselbogen, an Land fort. Die Linie ist eine starke Vereinfachung und zeigt nicht die abtauchende Platte. Im Modell liegt Südkyushu auf der kleinen Okinawa-Platte, die man vereinfacht zur Eurasischen Platte zählt. Sakurajima liegt in der Aira-Caldera, knapp 50 km südlich dieser Linie. Die Vulkane von Kirishima bis Kuchinoerabujima gehören zum selben Vulkanbogen.',
        en: 'East of Kyushu the Philippine Sea Plate sinks north-westwards (lines with teeth on the right of the map). The dashed line without teeth across Kyushu is, in the plate model (PB2002), the boundary between the Amur Plate in the north and the small Okinawa Plate in the south. The model thus continues, on land, the stretching of the Okinawa Trough, a basin behind the Ryukyu island arc. The line is a strong simplification and does not show the sinking plate. In the model, southern Kyushu lies on the small Okinawa Plate, which simpler maps count as part of the Eurasian Plate. Sakurajima lies in the Aira caldera, almost 50 km south of this line. The volcanoes from Kirishima to Kuchinoerabujima belong to the same volcanic arc.',
      },
    },
  },
  structure: crossSectionFromTemplate('caldera', {
    title: {
      de: 'Vereinfachter Querschnitt durch die Aira-Caldera von Nord nach Süd',
      en: 'Simplified cross-section through the Aira caldera from north to south',
    },
    seaLevel: 0.6,
    sides: {
      west: { de: 'Nord', en: 'North' },
      east: { de: 'Süd · Ōsumi-Halbinsel', en: 'South · Ōsumi Peninsula' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter der Caldera liegt nach der JMA ein tiefer Magmaspeicher in rund 10 km Tiefe unter der Mitte der Caldera und ein flacherer in rund 4 km Tiefe unter dem Sakurajima. Das Bild zeigt beide vereinfacht als eine Kammer. Nach 1914 haben sich nach der JMA mindestens 1 Milliarde m³ Magma neu angesammelt, und es kommt weiter Magma hinzu.',
          en: 'According to the JMA there is a deep magma reservoir about 10 km down beneath the centre of the caldera and a shallower one about 4 km beneath Sakurajima. The picture shows both simplified as one chamber. According to the JMA at least 1 billion m³ of magma has accumulated again since 1914, and more magma keeps arriving.',
        },
        marker: [440, 398],
      },
      conduit: {
        text: {
          de: 'Durch den Schlot steigt Magma zum Gipfelkrater des Minamidake auf. Daneben gibt es den Showa-Krater an der Ostflanke, der 2006 nach 58 Jahren wieder tätig wurde.',
          en: 'Magma rises through the conduit to the summit crater of Minamidake. Beside it lies the Showa crater on the eastern flank, which became active again in 2006 after 58 years.',
        },
        shape: {
          d: 'M616 386C620 330 640 250 656 60L664 60C664 250 652 330 632 386Z',
          material: 'conduit',
        },
        marker: [640, 250],
      },
      caldera: {
        label: { de: 'Kagoshima-Bucht', en: 'Kagoshima Bay' },
        text: {
          de: 'Das Meer füllt einen Teil der Aira-Caldera, die Kagoshima-Bucht. Die Caldera entstand vor rund 29.000 Jahren bei einem gewaltigen Ausbruch im heutigen Nordteil der Bucht.',
          en: 'The sea fills part of the Aira caldera, Kagoshima Bay. The caldera formed about 29,000 years ago in a huge eruption in what is now the northern part of the bay.',
        },
        marker: [420, 292],
      },
      wall: {
        label: { de: 'Calderarand', en: 'Caldera rim' },
        text: {
          de: 'Der Kessel misst 17 km von Nord nach Süd und 23 km von West nach Ost. Seinen Rand bilden die Hänge rund um die Bucht. Am Südrand sitzt der Sakurajima.',
          en: 'The basin measures 17 km from north to south and 23 km from west to east. Its rim is formed by the slopes around the bay. Sakurajima sits on the southern rim.',
        },
      },
    },
    extraParts: [
      {
        after: 'wall',
        part: {
          id: 'sakurajima',
          label: { de: 'Sakurajima', en: 'Sakurajima' },
          text: {
            de: 'Der Kegel des Sakurajima steigt am Südrand der Caldera aus der Bucht auf. Er besteht aus dem Kitadake im Norden und dem Minamidake im Süden; aktiv ist der Minamidake. Seit 1914 hängt der Berg durch einen Lavastrom mit der Ōsumi-Halbinsel zusammen. Die Höhen sind stark überhöht gezeichnet.',
            en: 'The cone of Sakurajima rises from the bay on the southern rim of the caldera. It consists of Kitadake in the north and Minamidake in the south; Minamidake is the active one. Since 1914 the mountain has been joined to the Ōsumi Peninsula by a lava flow. The heights are drawn greatly exaggerated.',
          },
          shape: {
            d: 'M500 318L540 292L585 205L622 122L648 70L660 46L672 68L686 130L702 218L724 318Z',
            material: 'strata',
          },
          marker: [590, 120],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -29000,
      approximate: true,
      text: {
        de: 'Ein gewaltiger Ausbruch im heutigen Nordteil der Kagoshima-Bucht lässt die Aira-Caldera einbrechen.',
        en: 'A huge eruption in what is now the northern part of Kagoshima Bay makes the Aira caldera collapse.',
      },
    },
    {
      from: -26000,
      to: -24000,
      approximate: true,
      text: {
        de: 'Am Südrand der Caldera entsteht der Sakurajima. Zuerst baut sich der Alte Kitadake auf. Danach ruht der Berg rund 10.000 Jahre.',
        en: 'Sakurajima arises on the southern rim of the caldera. Old Kitadake grows first. Afterwards the mountain rests for about 10,000 years.',
      },
    },
    {
      from: -11000,
      to: -3000,
      approximate: true,
      text: {
        de: 'Der Neue Kitadake ist tätig, mit mindestens zehn heftigen Ausbrüchen. Danach wandert der Schlot nach Süden, und der Minamidake entsteht.',
        en: 'New Kitadake is active, with at least ten violent eruptions. Then the vent moves south, and Minamidake forms.',
      },
    },
    {
      from: 764,
      text: {
        de: 'Der große Tenpyō-hōji-Ausbruch an der Ostseite des Minamidake. Der Hügel Nabeyama entsteht, und davor fließt ein Lavastrom.',
        en: 'The large Tenpyō-hōji eruption on the east side of Minamidake. The hill Nabeyama forms, and a lava flow runs in front of it.',
      },
    },
    {
      from: 1471,
      to: 1476,
      text: {
        de: 'Der große Bunmei-Ausbruch an der Nordostseite des Kitadake und der Südwestseite des Minamidake. Lava, Gesteinsbrocken und Asche töten viele Menschen und Tiere und begraben viele Häuser.',
        en: 'The great Bunmei eruption on the north-east side of Kitadake and the south-west side of Minamidake. Lava, rocks and ash kill many people and animals and bury many houses.',
      },
    },
    {
      from: 1779,
      to: 1782,
      text: {
        de: 'Der große An’ei-Ausbruch beginnt am 8. November 1779 am Gipfel, an der Südflanke und im Nordosten bis zum Meeresboden. Über 150 Menschen sterben. Unterseeische Ausbrüche lösen Tsunamis aus und lassen kleine Inseln im Nordosten entstehen.',
        en: 'The great An’ei eruption begins on 8 November 1779 at the summit, on the southern flank and in the north-east out to the seafloor. More than 150 people die. Submarine eruptions set off tsunamis and raise small islands in the north-east.',
      },
    },
    {
      from: 1914,
      text: {
        de: 'Am 12. Januar bricht der Sakurajima an der West- und der Südostflanke aus. Ein Lavastrom füllt die Meerenge zur Ōsumi-Halbinsel, und aus der Insel wird eine Halbinsel.',
        en: 'On 12 January Sakurajima erupts on its west and south-east flanks. A lava flow fills the strait to the Ōsumi Peninsula, and the island becomes a peninsula.',
      },
    },
    {
      from: 1946,
      text: {
        de: 'Am Showa-Krater an der Ostseite des Minamidake fließt von März an Lava, die bis zur Küste reicht. Ein Mensch stirbt.',
        en: 'From March, lava flows from the Showa crater on the east side of Minamidake and reaches the coast. One person dies.',
      },
    },
    {
      from: 1955,
      text: {
        de: 'Im Oktober wird der Gipfelkrater des Minamidake sehr aktiv. Seither gibt es immer wieder Explosionen mit Asche und Gesteinsbrocken.',
        en: 'In October the summit crater of Minamidake becomes very active. Since then there have been repeated explosions with ash and rocks.',
      },
    },
    {
      from: 2006,
      text: {
        de: 'Der Showa-Krater wird im Juni nach 58 Jahren wieder tätig. Seit 2008 ist er sehr aktiv.',
        en: 'The Showa crater becomes active again in June after 58 years. It has been very active since 2008.',
      },
    },
    {
      from: 2026,
      text: {
        de: 'Am 2. August meldet das Tokyo VAAC der JMA einen Ausbruch mit Asche bis in rund 3.000 m Höhe.',
        en: 'On 2 August the Tokyo VAAC of the JMA reports an eruption with ash up to about 3,000 m.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch von 1914', en: 'The eruption of 1914' },
    paragraphs: [
      {
        de: 'Der Ausbruch von 1914 war nach einer Studie von 2017 das größte explosive Ereignis Japans im 20. Jahrhundert. Vorboten gab es früh: Ein bis zwei Monate vorher sank der Wasserspiegel in Brunnen einiger Dörfer. Am 10. Januar begannen Beben, am 11. wurden sie häufig. Am Morgen des 12. Januar sprudelte heißes Wasser an der Südküste, und weiße Wolken stiegen vom Gipfel und von den Flanken auf.',
        en: 'According to a 2017 study, the 1914 eruption was the largest explosive event in Japan in the twentieth century. There were early warnings: one to two months before, the water level in the wells of some villages dropped. On 10 January earthquakes began, and on 11 January they became frequent. On the morning of 12 January hot water gushed out on the south coast, and white clouds rose from the summit and the flanks.',
      },
      {
        de: 'Gegen 10 Uhr brach der Berg an der Westflanke aus, zehn Minuten später auch an der Südostflanke. In der Nacht zum 13. Januar gab es schwarze Wolken, Blitze und Druckwellen. In der Nacht des 13. Januar verwüsteten glühende Lawinen aus Asche und Gas die Hochfläche von Hakamagoshi. Ab dem Abend des 13. Januar floss Lava.',
        en: 'At around 10 am the mountain erupted on its west flank, ten minutes later on its south-east flank as well. In the night to 13 January there were black clouds, lightning and shock waves. On the night of 13 January glowing avalanches of ash and gas devastated the Hakamagoshi plateau. From the evening of 13 January lava flowed.',
      },
      {
        de: 'Der Lavastrom nach Westen erreichte das Meer und verschluckte die kleine Insel Karasujima. Der Lavastrom nach Südosten bedeckte die Orte Waki, Arimura und Seto und sperrte am 29. Januar die Meerenge zwischen Sakurajima und der Ōsumi-Halbinsel. Seither ist der Berg mit dem Festland verbunden, und aus der Insel wurde eine Halbinsel.',
        en: 'The lava flow to the west reached the sea and swallowed the small island of Karasujima. The lava flow to the south-east covered the villages of Waki, Arimura and Seto and, on 29 January, closed off the strait between Sakurajima and the Ōsumi Peninsula. Since then the mountain has been joined to the mainland, and the island became a peninsula.',
      },
      {
        de: 'Am 12. Januar um 18:29 Uhr, rund acht Stunden nach Beginn des Ausbruchs, erschütterte ein Beben der Stärke 7,1 die Gegend und richtete besonders in der Stadt Kagoshima schwere Schäden an. Ein kleiner Tsunami folgte. Ausbruch und Beben zusammen töteten 58 Menschen und verletzten 112. Rund 2.140 Gebäude wurden verschüttet oder verbrannten. Insgesamt förderte der Berg rund 1,58 km³ Magma, gerechnet als dichtes Gestein.',
        en: 'On 12 January at 6:29 pm, about eight hours after the eruption began, an earthquake of magnitude 7.1 shook the area and caused severe damage, especially in the city of Kagoshima. A small tsunami followed. The eruption and the earthquake together killed 58 people and injured 112. About 2,140 buildings were buried or burned down. In all the mountain erupted about 1.58 km³ of magma, counted as dense rock.',
      },
    ],
    note: {
      de: 'Die Zahl der Toten nennt die JMA für Ausbruch und Erdbeben zusammen. Wie viele davon dem Ausbruch allein zuzurechnen sind, ist hier nicht angegeben.',
      en: 'The JMA gives the number of deaths for the eruption and the earthquake together. How many of them are due to the eruption alone is not stated here.',
    },
  },
  people: [
    {
      title: { de: 'Eine Stadt neben dem Vulkan', en: 'A city beside the volcano' },
      text: {
        de: 'Die Stadt Kagoshima liegt auf der anderen Seite der Bucht. 2011 hatte sie rund 608.000 Einwohner. Auf der Sakurajima-Halbinsel selbst wohnten Anfang 2011 rund 5.300 Menschen.',
        en: 'The city of Kagoshima lies on the other side of the bay. In 2011 it had about 608,000 inhabitants. About 5,300 people lived on the Sakurajima peninsula itself at the start of 2011.',
      },
    },
    {
      title: { de: 'Asche und Gesteinsbrocken', en: 'Ash and rocks' },
      text: {
        de: 'Seit 1955 haben Explosionen immer wieder Schäden verursacht. Die JMA nennt Ascheschäden auf Feldern, einen Stromausfall durch Ascheregen und zerbrochene Fensterscheiben. Gesteinsbrocken fliegen bis in bewohnte Gebiete.',
        en: 'Since 1955 explosions have repeatedly caused damage. The JMA lists ash damage to fields, a power outage caused by ashfall and broken window panes. Rocks fly into inhabited areas.',
      },
    },
    {
      title: { de: 'Forschung am Berg', en: 'Research on the mountain' },
      text: {
        de: 'Das Sakurajima Volcano Research Center der Universität Kyoto beobachtet den Berg. Es misst in drei Stollen, in Haruta (1985), Arimura (2006) und Komen (2016), wie sich der Boden verformt. So lässt sich verfolgen, wie sich Magma bewegt.',
        en: 'The Sakurajima Volcano Research Center of Kyoto University observes the mountain. In three tunnels, at Haruta (1985), Arimura (2006) and Komen (2016), it measures how the ground deforms. This makes it possible to follow how magma moves.',
      },
    },
  ],
  today: {
    asOf: '2026-12-23',
    paragraphs: [
      {
        de: 'Der Sakurajima ist sehr aktiv. Seit 1955 bricht der Minamidake immer wieder aus; im Juni 2006 kam der Showa-Krater dazu. Am 2. August 2026 meldete das Tokyo VAAC der JMA einen Ausbruch mit Asche bis in rund 3.000 m Höhe.',
        en: 'Sakurajima is very active. Since 1955 Minamidake has erupted again and again; in June 2006 the Showa crater joined in. On 2 August 2026 the Tokyo VAAC of the JMA reported an eruption with ash up to about 3,000 m.',
      },
      {
        de: 'Im Umkreis von 2 km um den Minamidake-Krater und den Showa-Krater ist der Zutritt bei den Warnstufen 1 bis 3 verboten. Auf den Berg zu steigen ist verboten.',
        en: 'Within 2 km of the Minamidake crater and the Showa crater, entry is prohibited at alert levels 1 to 3. Climbing the mountain is prohibited.',
      },
      {
        de: 'Die Japanische Wetterbehörde (JMA) überwacht den Sakurajima ständig und gibt Warnstufen heraus. Dazu beobachtet das Sakurajima Volcano Research Center der Universität Kyoto den Berg. Diese Seite nennt keine aktuelle Warnstufe und macht keine Aussage über künftige Ausbrüche.',
        en: 'The Japan Meteorological Agency (JMA) monitors Sakurajima continuously and issues alert levels. The Sakurajima Volcano Research Center of Kyoto University also observes the mountain. This page gives no current alert level and makes no statement about future eruptions.',
      },
    ],
    monitoring: {
      label: {
        de: 'JMA – Japanische Wetterbehörde: Vulkanwarnungen',
        en: 'JMA – Japan Meteorological Agency: volcanic warnings',
      },
      url: 'https://www.jma.go.jp/bosai/map.html#contents=volcano&lang=en',
    },
  },
  visit: [
    {
      title: { de: 'Blick vom Festland', en: 'View from the mainland' },
      text: {
        de: 'Von der Stadt Kagoshima aus sieht man den Sakurajima über die Bucht, wie auf dem Bild oben.',
        en: 'From the city of Kagoshima you can see Sakurajima across the bay, as in the picture above.',
      },
    },
    {
      title: { de: 'Mit der Fähre', en: 'By ferry' },
      text: {
        de: 'Die Fähre der Stadt Kagoshima fährt in rund 15 Minuten zum Sakurajima, bei schlechtem Wetter bis zu 20 Minuten. Die Betriebszeiten haben sich im Oktober 2025 geändert; den aktuellen Fahrplan vorher beim Betreiber prüfen.',
        en: 'The ferry run by the city of Kagoshima crosses to Sakurajima in about 15 minutes, up to 20 minutes in bad weather. The operating hours changed in October 2025; check the current timetable with the operator beforehand.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Der Berg darf nicht bestiegen werden. Bei den Warnstufen 1 bis 3 ist der Zutritt innerhalb von 2 km um die Krater verboten. Vor dem Besuch die Hinweise der JMA und der Stadt prüfen.',
        en: 'The mountain may not be climbed. At alert levels 1 to 3 entry within 2 km of the craters is prohibited. Check the notices of the JMA and the city before visiting.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Zwei Vulkane in einem', en: 'Two volcanoes in one' },
      text: {
        de: 'Der Sakurajima besteht aus dem Kitadake und dem Minamidake. Nur der Minamidake ist heute tätig.',
        en: 'Sakurajima consists of Kitadake and Minamidake. Only Minamidake is active today.',
      },
    },
    {
      title: { de: 'Von der Insel zur Halbinsel', en: 'From island to peninsula' },
      text: {
        de: 'Der Sakurajima misst heute 12,2 km von West nach Ost und 9,5 km von Nord nach Süd, bei 52 km Umfang. Er hängt seit 1914 an der Ōsumi-Halbinsel.',
        en: 'Sakurajima is now 12.2 km from west to east and 9.5 km from north to south, with a circumference of 52 km. It has been joined to the Ōsumi Peninsula since 1914.',
      },
    },
    {
      title: { de: 'Magma füllt sich wieder auf', en: 'Magma is refilling' },
      text: {
        de: 'Seit dem Ausbruch von 1914 hat sich nach der JMA mindestens 1 Milliarde m³ Magma neu angesammelt. Und es kommt weiter Magma hinzu.',
        en: 'According to the JMA, at least 1 billion m³ of magma has accumulated again since the 1914 eruption. And more magma keeps arriving.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Was ist eine Caldera?', en: 'What is a caldera?' },
      text: {
        de: 'Eine Caldera ist ein großer Kessel. Sie entsteht, wenn bei einem gewaltigen Ausbruch die Magmakammer sich leert und das Land darüber einbricht. In der Caldera kann später ein neuer Vulkan wachsen, wie der Sakurajima in der Aira-Caldera.',
        en: 'A caldera is a large basin. It forms when a huge eruption empties the magma chamber and the land above collapses. A new volcano can later grow inside the caldera, like Sakurajima in the Aira caldera.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'structure',
      title: { de: 'Magmaspeicher in zwei Stockwerken', en: 'Magma storage on two levels' },
      text: {
        de: 'Magma sammelt sich oft nicht in einer einzigen Kammer, sondern in mehreren Speichern in verschiedener Tiefe. Am Sakurajima gibt es einen tiefen und einen flachen. Sie lassen sich über Bodenbewegungen und Beben nachweisen.',
        en: 'Magma often does not collect in a single chamber but in several reservoirs at different depths. At Sakurajima there are a deep one and a shallow one. They can be traced by ground movements and earthquakes.',
      },
      topic: { de: 'Aufbau eines Vulkans', en: 'How a volcano is built' },
    },
    {
      section: 'today',
      title: { de: 'Warnstufen', en: 'Alert levels' },
      text: {
        de: 'Japan nutzt für seine Vulkane Warnstufen von 1 bis 5. Mit der Stufe ändert sich, was Menschen tun sollen: etwa nicht in die Nähe des Kraters gehen oder sich in Sicherheit bringen. Die aktuelle Stufe gibt die JMA bekannt.',
        en: 'Japan uses alert levels from 1 to 5 for its volcanoes. The level changes what people should do: for example, not to go near the crater, or to move to safety. The JMA announces the current level.',
      },
      topic: { de: 'Vulkanüberwachung', en: 'Volcano monitoring' },
    },
  ],
  sources: [
    {
      title: { de: 'Aira (282080)', en: 'Aira (282080)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=282080',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'National Catalogue of the Active Volcanoes in Japan: 90. Sakurajima',
        en: 'National Catalogue of the Active Volcanoes in Japan: 90. Sakurajima',
      },
      publisher: {
        de: 'Japan Meteorological Agency (JMA), Japan',
        en: 'Japan Meteorological Agency (JMA), Japan',
      },
      url: 'https://www.data.jma.go.jp/vois/data/filing/souran_eng/volcanoes/090_sakurajima.pdf',
    },
    {
      title: {
        de: 'The 1914 Taisho eruption of Sakurajima volcano: stratigraphy and dynamics of the largest explosive event in Japan during the twentieth century',
        en: 'The 1914 Taisho eruption of Sakurajima volcano: stratigraphy and dynamics of the largest explosive event in Japan during the twentieth century',
      },
      publisher: {
        de: 'Todde, A., Cioni, R., Pistolesi, M., Geshi, N., Bonadonna, C., Bulletin of Volcanology 79, 72, 2017',
        en: 'Todde, A., Cioni, R., Pistolesi, M., Geshi, N., Bonadonna, C., Bulletin of Volcanology 79, 72, 2017',
      },
      url: 'https://doi.org/10.1007/s00445-017-1154-4',
    },
    {
      title: {
        de: 'History of Sakurajima and the Aira caldera',
        en: 'History of Sakurajima and the Aira caldera',
      },
      publisher: { de: 'Stadt Kagoshima, Japan', en: 'City of Kagoshima, Japan' },
      url: 'https://www.city.kagoshima.lg.jp/kikikanri/leadingcity/history.html',
    },
    {
      title: {
        de: 'Volcanic Ash Advisory Sakurajima, 2. August 2026, 02:37 UTC (Meldung 2026/132)',
        en: 'Volcanic Ash Advisory Sakurajima, 2 August 2026, 02:37 UTC (advisory 2026/132)',
      },
      publisher: {
        de: 'Tokyo Volcanic Ash Advisory Center (VAAC), Japan Meteorological Agency',
        en: 'Tokyo Volcanic Ash Advisory Center (VAAC), Japan Meteorological Agency',
      },
      url: 'https://www.data.jma.go.jp/vaac/data/TextData/2026/20260802_28208001_0132_Text.html',
    },
    {
      title: {
        de: 'Third observation tunnel on Sakurajima completed (29 August 2016)',
        en: 'Third observation tunnel on Sakurajima completed (29 August 2016)',
      },
      publisher: {
        de: 'Kyoto University, Sakurajima Volcano Research Center, Disaster Prevention Research Institute',
        en: 'Kyoto University, Sakurajima Volcano Research Center, Disaster Prevention Research Institute',
      },
      url: 'https://www.kyoto-u.ac.jp/en/news/2016-10-05-0',
    },
    {
      title: {
        de: 'Seismicity of the Earth 1900–2012 Philippine Sea plate and vicinity',
        en: 'Seismicity of the Earth 1900–2012 Philippine Sea plate and vicinity',
      },
      publisher: {
        de: 'Smoczyk, G. M., Hayes, G. P., Hamburger, M. W. u. a., U.S. Geological Survey Open-File Report 2010-1083-M, 2013',
        en: 'Smoczyk, G. M., Hayes, G. P., Hamburger, M. W. et al., U.S. Geological Survey Open-File Report 2010-1083-M, 2013',
      },
      url: 'https://doi.org/10.3133/ofr20101083M',
    },
    {
      title: { de: 'Sakurajima Ferry – Erstfahrer', en: 'Sakurajima Ferry – first-time riders' },
      publisher: { de: 'Stadt Kagoshima, Japan', en: 'City of Kagoshima, Japan' },
      url: 'https://www.city.kagoshima.lg.jp/sakurajima-ferry/howtouse/hajimete.html',
    },
    {
      title: { de: 'Volcanic Warnings', en: 'Volcanic Warnings' },
      publisher: {
        de: 'Japan Meteorological Agency (JMA), Japan',
        en: 'Japan Meteorological Agency (JMA), Japan',
      },
      url: 'https://www.jma.go.jp/bosai/map.html#contents=volcano&lang=en',
    },
    AIRA_IMAGE_SOURCE,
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
