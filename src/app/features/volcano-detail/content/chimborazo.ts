import { CHIMBORAZO_IMAGE, CHIMBORAZO_IMAGE_SOURCE } from './chimborazo-image';
import { CHIMBORAZO_MAP_GEO } from './chimborazo-map';
import { ecuadorMap } from './ecuador-plate-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Chimborazo. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 20.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Höhe: Daten der App und GVP 6.261 m, IG-EPN 6.263 m, NOAA 6.268 m → im Text „über 6.200 m“, im Steckbrief die
 *   GVP-Höhe.
 * - Am weitesten vom Erdmittelpunkt entfernter Punkt der Erdoberfläche: NOAA National Ocean Service („the highest point
 *   above Earth’s center“, Grund: Abplattung der Erde, rund 1° südlich des Äquators; Gipfel „über 2.072 m“ weiter vom
 *   Erdmittelpunkt als der des Mount Everest). Keine eigene Rechnung; die Zahl wird als „über 2 km“ nach NOAA genannt.
 * - Alter des großen Flankenabbruchs: IG-EPN (nach Samaniego u. a. 2012) 60.000–65.000 Jahre, GVP rund 35.000 Jahre →
 *   Spanne mit Herkunft, Zeitleiste nach IG-EPN.
 * - Samaniego u. a. 2012: Inhalte (drei Bauten, Alter, Größe der Trümmerlawine) über die Zusammenfassung auf der Seite
 *   des IG-EPN geprüft, nicht im Volltext.
 * - Letzter Ausbruch: GVP 550 n. Chr. ± 150 Jahre, IG-EPN zwischen Anfang des 5. und Ende des 7. Jahrhunderts → „vor
 *   rund 1.500 Jahren“; Zeitleiste endet mit 550 wie die Daten der App.
 * - Holozäne Ausbrüche: GVP „mehr als ein halbes Dutzend“, Liste mit sechs bestätigten Ausbrüchen → die sechs
 *   gelisteten in der Zeitleiste, Daten mit ihrer Unsicherheit als ungefähr markiert.
 * - Ob der Gipfel einen offenen Krater hat, ist in den Quellen nicht beschrieben → Teil „Gipfel“ statt „Krater“, ohne
 *   Aussage dazu.
 * - Humboldt 1802: „bestieg“ nach Morueta-Holme u. a. 2015 („ascended“); er erreichte den Gipfel nicht. Wie hoch er kam,
 *   ist in den genutzten Quellen nicht belegt → keine Höhenangabe.
 * - Abstand der Grenze ohne Zacken: design.md nennt rund 55 km am Chimborazo; in den vereinfachten Plattendaten der
 *   Weltkarte läuft die Linie nur rund 10 km entfernt (eigene Messung) → Bildunterschrift ohne Kilometerangabe.
 * - Besuch: Keine amtliche Quelle zu Zugang und Reisezeit gefunden → nur belegte Lage und allgemeine Hinweise.
 */
export const CHIMBORAZO: VolcanoDetailContent = {
  id: 'chimborazo',
  image: {
    ...CHIMBORAZO_IMAGE,
    alt: {
      de: 'Der breite, schneebedeckte Chimborazo erhebt sich hinter den Dächern von Riobamba in einen wolkenlosen blauen Himmel',
      en: 'The broad, snow-covered Chimborazo rises behind the rooftops of Riobamba into a cloudless blue sky',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Nazca-Platte nach Osten unter den Nordwestrand Südamerikas abtaucht',
    en: 'Above the zone where the Nazca Plate sinks eastwards beneath the north-western edge of South America',
  },
  essentials: [
    {
      de: 'Der Chimborazo ist mit über 6.200 m der höchste Vulkan Ecuadors und der nördlichen Anden.',
      en: 'At over 6,200 m, Chimborazo is the highest volcano in Ecuador and in the northern Andes.',
    },
    {
      de: 'Sein Gipfel ist der Punkt der Erdoberfläche, der am weitesten vom Erdmittelpunkt entfernt ist. Grund ist die Form der Erde: Sie ist am Äquator etwas dicker.',
      en: 'Its summit is the point on the Earth’s surface farthest from the Earth’s centre. The reason is the shape of the Earth: it is slightly thicker at the equator.',
    },
    {
      de: 'Er liegt rund 30 km nordwestlich der Stadt Riobamba und 150 km südlich von Quito.',
      en: 'It lies about 30 km north-west of the city of Riobamba and 150 km south of Quito.',
    },
    {
      de: 'Sein letzter Ausbruch liegt rund 1.500 Jahre zurück. Fachleute halten ihn trotzdem für möglicherweise aktiv.',
      en: 'Its last eruption was about 1,500 years ago. Even so, experts consider it potentially active.',
    },
    {
      de: 'Vor Zehntausenden von Jahren brach eine Flanke des Bergs ab. Die Trümmer bedecken die Ebene, auf der heute Riobamba steht.',
      en: 'Tens of thousands of years ago one flank of the mountain collapsed. The debris covers the plain on which Riobamba stands today.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Vor der Pazifikküste Ecuadors taucht die Nazca-Platte, ein Stück Meeresboden, nach Osten unter Südamerika ab, um etwa 5 bis 7 cm im Jahr. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und Magma steigt auf.',
        en: 'Off the Pacific coast of Ecuador the Nazca Plate, a slab of seafloor, sinks eastwards beneath South America by about 5 to 7 cm a year. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and magma rises.',
      },
      {
        de: 'Die Küste und die Anden im Norden und in der Mitte Ecuadors gehören zum Nordandenblock, einem eigenen Block der Erdkruste am Rand Südamerikas. Die Anden bestehen hier aus zwei Gebirgsketten. Der Chimborazo steht auf der westlichen, der Westkordillere, als ihr südlichster Vulkan. Er bildet das Südende der „Allee der Vulkane“, des Hochtals zwischen beiden Ketten.',
        en: 'The coast and the Andes of northern and central Ecuador belong to the North Andean Block, a separate block of the Earth’s crust on the edge of South America. Here the Andes consist of two mountain ranges. Chimborazo stands on the western one, the Western Cordillera, as its southernmost volcano. It marks the southern end of the “Avenue of the Volcanoes”, the high valley between the two ranges.',
      },
      {
        de: 'Der Berg ist aus drei Vulkanen gewachsen, die nacheinander entstanden. Der älteste baute sich vor rund 120.000 bis 60.000 Jahren vor allem aus Lavaströmen auf. Danach wanderte die Tätigkeit zweimal ein Stück weiter: zuerst nach Osten, zuletzt nach Westen. Der jüngste Vulkan trägt den höchsten Gipfel.',
        en: 'The mountain grew from three volcanoes that formed one after another. The oldest was built up mainly from lava flows about 120,000 to 60,000 years ago. After that, activity moved on twice: first to the east, and finally to the west. The youngest volcano carries the highest summit.',
      },
    ],
    map: ecuadorMap(CHIMBORAZO_MAP_GEO, 'chimborazo', {
      de: 'Vor der Küste Ecuadors taucht die Nazca-Platte nach Osten unter den Nordandenblock ab (Linie mit Zacken). Chimborazo und Cotopaxi gehören zum Vulkanbogen der Nordanden. Die gestrichelte Linie ohne Zacken ist im Plattenmodell die Grenze zwischen Nordandenblock und Südamerikanischer Platte. In der Natur ist sie eine breite Zone von Verwerfungen, die schräg durch die Anden zieht. Dass die Linie dicht an Chimborazo und Cotopaxi vorbeiläuft, ist eine starke Vereinfachung und kein Hinweis auf eine Grenze an den Vulkanen selbst.',
      en: 'Off the coast of Ecuador the Nazca Plate sinks eastwards beneath the North Andean Block (line with teeth). Chimborazo and Cotopaxi belong to the Northern Andean Volcanic Arc. In the plate model, the dashed line without teeth is the boundary between the North Andean Block and the South American Plate. In nature it is a broad zone of faults that crosses the Andes at a slant. That the line passes so close to Chimborazo and Cotopaxi is a strong simplification, not a sign of a boundary at the volcanoes themselves.',
    }),
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Chimborazo von West nach Ost',
      en: 'Cross-section through Chimborazo from west to east',
    },
    height: 1.15,
    craterWidth: 0.6,
    sides: {
      west: { de: 'West', en: 'West' },
      east: { de: 'Ost · Riobamba', en: 'East · Riobamba' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Das Magma unter dem Chimborazo erstarrt vor allem zu Andesit und Dazit, zähen Gesteinen. Seit dem Ende der letzten Eiszeit brach er nur selten aus, im Mittel etwa alle 1.000 Jahre.',
          en: 'The magma beneath Chimborazo hardens mainly into andesite and dacite, which are sticky rocks. Since the end of the last ice age it has erupted only rarely, about once every 1,000 years on average.',
        },
      },
      conduit: {
        text: {
          de: 'Durch den Schlot stieg das Magma der letzten Ausbrüche auf. Sie waren klein und explosiv: Wolken aus heißem Gas und Asche fegten die Hänge hinab, bis auf rund 3.800 m Höhe.',
          en: 'The magma of the most recent eruptions rose through the conduit. They were small and explosive: clouds of hot gas and ash swept down the slopes to about 3,800 m above sea level.',
        },
      },
      crater: {
        label: { de: 'Gipfel', en: 'Summit' },
        text: {
          de: 'Der Chimborazo hat mehrere Gipfel, darunter Whymper, Veintimilla, Politécnica und Martínez. Der Whymper-Gipfel ist der höchste. Er gehört zum jüngsten der drei Vulkane, aus denen der Berg gewachsen ist.',
          en: 'Chimborazo has several summits, among them Whymper, Veintimilla, Politécnica and Martínez. The Whymper summit is the highest. It belongs to the youngest of the three volcanoes from which the mountain grew.',
        },
        marker: [560, 34],
      },
      layers: {
        text: {
          de: 'Der Berg besteht aus den Lavaströmen, Lavakuppen und Ascheschichten der drei Vulkane. Die beiden niedrigeren Gipfel sind Reste des mittleren Vulkans, der vor rund 60.000 bis 35.000 Jahren tätig war.',
          en: 'The mountain is made of the lava flows, lava domes and ash layers of the three volcanoes. The two lower summits are remnants of the middle volcano, which was active about 60,000 to 35,000 years ago.',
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
            de: 'Eis bedeckt die Gipfel und die oberen Hänge. Von 1986 bis 2013 schrumpfte seine Fläche um etwa ein Fünftel, und sein unterer Rand stieg im Mittel um 180 m. Schmölze ein Ausbruch das Eis, könnten Schlammströme entstehen.',
            en: 'Ice covers the summits and the upper slopes. From 1986 to 2013 its area shrank by about a fifth, and its lower edge rose by 180 m on average. If an eruption melted the ice, mudflows could form.',
          },
          shape: {
            d: 'M360 162L410 91L440 45L466 29L474 45L480 49L486 45L494 29L520 45L550 91L600 162L600 153L550 82L520 36L494 20L486 36L480 40L474 36L466 20L440 36L410 82L360 153Z',
            material: 'ice',
          },
          marker: [392, 104],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'debris-avalanche',
          label: { de: 'Trümmer des Flankenabbruchs', en: 'Debris from the flank collapse' },
          text: {
            de: 'Vor Zehntausenden von Jahren brach die Flanke des ältesten Vulkans ab. Eine Lawine aus Gesteinstrümmern breitete sich über 280 km² aus, im Mittel 40 m dick. Auf diesen Trümmern steht heute die Stadt Riobamba.',
            en: 'Tens of thousands of years ago the flank of the oldest volcano collapsed. An avalanche of rock debris spread over 280 km², 40 m thick on average. The city of Riobamba stands on this debris today.',
          },
          shape: {
            d: 'M690 245L740 266L780 276L840 291L900 295L940 298L940 286L900 283L840 279L780 264L740 256Z',
            material: 'strata',
          },
          marker: [820, 262],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -118000,
      approximate: true,
      text: {
        de: 'Der älteste der drei Vulkane beginnt zu wachsen, vor allem aus Lavaströmen. Er ist bis vor rund 60.000 Jahren tätig.',
        en: 'The oldest of the three volcanoes begins to grow, mainly from lava flows. It remains active until about 60,000 years ago.',
      },
    },
    {
      from: -61000,
      approximate: true,
      text: {
        de: 'Eine Flanke des ältesten Vulkans bricht ab. Eine riesige Trümmerlawine füllt die Ebene des heutigen Riobamba. Das Alter ist umstritten: Andere Datierungen nennen rund 35.000 Jahre.',
        en: 'A flank of the oldest volcano collapses. A huge debris avalanche fills the plain of present-day Riobamba. The age is disputed: other datings give about 35,000 years.',
      },
    },
    {
      from: -58000,
      approximate: true,
      text: {
        de: 'Im östlichen Teil der Abbruchnarbe wächst ein zweiter Vulkan, bis vor rund 35.000 Jahren. Danach entsteht weiter westlich der jüngste mit dem höchsten Gipfel.',
        en: 'A second volcano grows in the eastern part of the collapse scar, until about 35,000 years ago. After that, the youngest volcano with the highest summit forms farther west.',
      },
    },
    {
      from: -7500,
      approximate: true,
      text: {
        de: 'Der älteste bekannte Ausbruch nach der letzten Eiszeit, mit Glutwolken und Schlammströmen. Das Jahr ist um bis zu 2.500 Jahre unsicher.',
        en: 'The oldest known eruption after the last ice age, with glowing clouds and mudflows. The year is uncertain by up to 2,500 years.',
      },
    },
    {
      from: -5410,
      approximate: true,
      text: {
        de: 'Ein explosiver Ausbruch mit Asche, Glutwolken und Schlammströmen.',
        en: 'An explosive eruption with ash, glowing clouds and mudflows.',
      },
    },
    {
      from: -4130,
      approximate: true,
      text: {
        de: 'Ein weiterer explosiver Ausbruch mit Asche und Glutwolken.',
        en: 'Another explosive eruption with ash and glowing clouds.',
      },
    },
    {
      from: -2500,
      approximate: true,
      text: {
        de: 'Ein Ausbruch, den Fachleute aus Ascheschichten erschließen. Das Jahr ist um bis zu 1.500 Jahre unsicher.',
        en: 'An eruption that experts infer from ash layers. The year is uncertain by up to 1,500 years.',
      },
    },
    {
      from: 270,
      approximate: true,
      text: {
        de: 'Ein explosiver Ausbruch mit Asche und Glutwolken. Das Jahr ist um bis zu 150 Jahre unsicher.',
        en: 'An explosive eruption with ash and glowing clouds. The year is uncertain by up to 150 years.',
      },
    },
    {
      from: 550,
      approximate: true,
      text: {
        de: 'Der bislang letzte Ausbruch, irgendwann zwischen dem 5. und dem 7. Jahrhundert.',
        en: 'The most recent eruption so far, at some point between the 5th and 7th centuries.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Einsturz des alten Chimborazo', en: 'The collapse of the old Chimborazo' },
    paragraphs: [
      {
        de: 'Aus geschichtlicher Zeit ist kein Ausbruch des Chimborazo überliefert. Das gewaltigste Ereignis in seiner Geschichte liegt viel weiter zurück: der Einsturz einer ganzen Flanke des ältesten Vulkans.',
        en: 'No eruption of Chimborazo has been recorded in historical times. The most powerful event in its history lies much further back: the collapse of an entire flank of the oldest volcano.',
      },
      {
        de: 'Damals war der Berg über Jahrzehntausende aus Lavaströmen und Lavakuppen gewachsen. Dann gab ein großer Teil seiner Flanke nach. Eine Lawine aus Gesteinstrümmern stürzte ins Tal und breitete sich über rund 280 km² aus. Ihre Ablagerungen sind im Mittel 40 m dick, zusammen 10 bis 13 km³ Gestein.',
        en: 'At that time the mountain had been growing for tens of thousands of years from lava flows and lava domes. Then a large part of its flank gave way. An avalanche of rock debris plunged into the valley and spread over about 280 km². Its deposits are 40 m thick on average, 10 to 13 km³ of rock in all.',
      },
      {
        de: 'Die Trümmer stauten den Río Chambo auf, und für eine Weile entstand ein See. Heute steht die Stadt Riobamba auf den Ablagerungen. In der Abbruchnarbe wuchs später ein neuer Vulkan heran, aus dem der heutige Chimborazo hervorging.',
        en: 'The debris dammed the Río Chambo, and for a while a lake formed. Today the city of Riobamba stands on the deposits. Later a new volcano grew in the collapse scar, from which today’s Chimborazo emerged.',
      },
    ],
    note: {
      de: 'Wann der Einsturz geschah, ist nicht genau bekannt. Das Instituto Geofísico nennt nach neueren Datierungen 60.000 bis 65.000 Jahre, das Global Volcanism Program rund 35.000 Jahre.',
      en: 'When the collapse happened is not known precisely. The Instituto Geofísico gives 60,000 to 65,000 years based on newer datings, the Global Volcanism Program about 35,000 years.',
    },
  },
  people: [
    {
      title: { de: 'Humboldt am Chimborazo', en: 'Humboldt on Chimborazo' },
      text: {
        de: '1802 stieg der Naturforscher Alexander von Humboldt weit am Chimborazo hinauf, ohne den Gipfel zu erreichen. Er schrieb auf, in welcher Höhe welche Pflanzen wuchsen. 2012 wiederholten Forscher seine Beobachtungen: Die Pflanzen reichen heute im Mittel über 500 m höher hinauf. Das passt zur Erwärmung und zum Rückgang der Gletscher.',
        en: 'In 1802 the naturalist Alexander von Humboldt climbed high up Chimborazo, without reaching the summit. He recorded which plants grew at which height. In 2012 researchers repeated his observations: today plants reach more than 500 m higher on average. This fits with the warming and the retreat of the glaciers.',
      },
    },
    {
      title: { de: 'Wasser vom Berg', en: 'Water from the mountain' },
      text: {
        de: 'Viele Menschen am Fuß des Bergs leben von der Landwirtschaft, manche bewässern ihre Felder. Viele berichten, dass es in den letzten Jahrzehnten weniger regnet und weniger Wasser fließt. Zugleich schrumpft das Eis auf dem Gipfel.',
        en: 'Many people at the foot of the mountain live from farming, and some irrigate their fields. Many report that in recent decades there has been less rain and less flowing water. At the same time the ice on the summit is shrinking.',
      },
    },
    {
      title: { de: 'Eine Stadt auf Trümmern', en: 'A city on debris' },
      text: {
        de: 'Riobamba steht auf den Trümmern des alten Flankenabbruchs. Im Umkreis von 30 km um den Gipfel leben über 460.000 Menschen. Eiskappe, steile Hänge und die Nähe zu Riobamba und Ambato machen den Berg zu einer möglichen Gefahr.',
        en: 'Riobamba stands on the debris of the old flank collapse. More than 460,000 people live within 30 km of the summit. Its ice cap, steep slopes and closeness to Riobamba and Ambato make the mountain a potential hazard.',
      },
    },
  ],
  today: {
    asOf: '2026-12-20',
    paragraphs: [
      {
        de: 'Der Chimborazo ist ruhig. Sein letzter Ausbruch liegt rund 1.500 Jahre zurück (Stand Dezember 2026). Weil er nach der letzten Eiszeit im Mittel etwa alle 1.000 Jahre ausbrach, zählt das Instituto Geofísico ihn zu den möglicherweise aktiven Vulkanen.',
        en: 'Chimborazo is quiet. Its last eruption was about 1,500 years ago (as of December 2026). Because it erupted about once every 1,000 years on average after the last ice age, the Instituto Geofísico counts it among the potentially active volcanoes.',
      },
      {
        de: 'Die größte Gefahr ginge von der Eiskappe aus: Schmölze ein Ausbruch das Eis, könnten Schlammströme die steilen Hänge hinab in bewohnte Täler fließen. Zugleich schrumpft das Eis durch die Erwärmung.',
        en: 'The greatest danger would come from the ice cap: if an eruption melted the ice, mudflows could flow down the steep slopes into inhabited valleys. At the same time the ice is shrinking because of warming.',
      },
      {
        de: 'Für die Überwachung der Vulkane Ecuadors ist das Instituto Geofísico der Escuela Politécnica Nacional (IG-EPN) zuständig. Es veröffentlicht Informationen und Gefahrenkarten zum Chimborazo.',
        en: 'The Instituto Geofísico of the Escuela Politécnica Nacional (IG-EPN) is responsible for monitoring Ecuador’s volcanoes. It publishes information and hazard maps for Chimborazo.',
      },
    ],
    monitoring: {
      label: {
        de: 'IG-EPN – Instituto Geofísico, Escuela Politécnica Nacional (Ecuador)',
        en: 'IG-EPN – Geophysical Institute, National Polytechnic School (Ecuador)',
      },
      url: 'https://www.igepn.edu.ec/chimborazo',
    },
  },
  visit: [
    {
      title: { de: 'Blick von Riobamba', en: 'View from Riobamba' },
      text: {
        de: 'Der Vulkan liegt rund 30 km nordwestlich von Riobamba. An klaren Tagen ist sein weißer Gipfel von der Stadt aus zu sehen, wie auf dem Bild oben.',
        en: 'The volcano lies about 30 km north-west of Riobamba. On clear days its white summit can be seen from the city, as in the picture above.',
      },
    },
    {
      title: { de: 'Hoch hinaus', en: 'Going high' },
      text: {
        de: 'Der Gipfel liegt über 6.200 m hoch und ist vergletschert. Ein Aufstieg verlangt Erfahrung im Hochgebirge, gute Ausrüstung und Zeit, um sich an die dünne Luft zu gewöhnen.',
        en: 'The summit is over 6,200 m high and covered in glaciers. A climb requires high-mountain experience, good equipment and time to get used to the thin air.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Vor einem Ausflug die Hinweise der örtlichen Behörden und des Instituto Geofísico prüfen. Den Aufstieg auf das Eis nur mit erfahrener Begleitung wagen.',
        en: 'Check the advice of the local authorities and the Instituto Geofísico before a trip. Only attempt the climb onto the ice with experienced companions.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Näher an den Sternen', en: 'Closer to the stars' },
      text: {
        de: 'Der Mount Everest ist über dem Meeresspiegel höher. Doch der Gipfel des Chimborazo liegt nach dem US-amerikanischen Ozean- und Wetterdienst NOAA über 2 km weiter vom Erdmittelpunkt entfernt. Er ist damit der Punkt der Erde, der den Sternen am nächsten ist.',
        en: 'Mount Everest is higher above sea level. But according to the US agency NOAA, the summit of Chimborazo is more than 2 km farther from the Earth’s centre. That makes it the point on Earth closest to the stars.',
      },
    },
    {
      title: { de: 'Ein See für kurze Zeit', en: 'A short-lived lake' },
      text: {
        de: 'Die Trümmerlawine des alten Chimborazo staute einen Fluss, den Río Chambo. So entstand ein See, der später wieder verschwand.',
        en: 'The debris avalanche of the old Chimborazo dammed a river, the Río Chambo. This created a lake that later disappeared again.',
      },
    },
    {
      title: { de: 'Mehrere Gipfel', en: 'Several summits' },
      text: {
        de: 'Zu den Gipfeln des Chimborazo gehören Whymper, Politécnica und Martínez. Sie gehören zu zwei verschiedenen Vulkanen, die nacheinander gewachsen sind.',
        en: 'Chimborazo’s summits include Whymper, Politécnica and Martínez. They belong to two different volcanoes that grew one after the other.',
      },
    },
  ],
  bridges: [
    {
      section: 'essentials',
      title: { de: 'Warum ist die Erde am Äquator dicker?', en: 'Why is the Earth thicker at the equator?' },
      text: {
        de: 'Die Erde dreht sich. Dadurch wird sie am Äquator ein wenig nach außen gedrückt und ist dort dicker als zwischen den Polen. Ein Berg nahe dem Äquator steht deshalb weiter vom Erdmittelpunkt entfernt als ein gleich hoher Berg weiter im Norden.',
        en: 'The Earth spins. This pushes it out slightly at the equator, so it is thicker there than between the poles. A mountain near the equator therefore stands farther from the Earth’s centre than an equally high mountain farther north.',
      },
      topic: { de: 'Aufbau der Erde', en: 'Structure of the Earth' },
    },
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen Ketten von Vulkanen. Entlang der über 7.000 km langen Anden reihen sich Vulkane in vier Abschnitten, mit vulkanfreien Lücken dazwischen.',
        en: 'When one plate sinks beneath another, this is called subduction. Chains of volcanoes form above such zones. Along the Andes, which are more than 7,000 km long, volcanoes line up in four sections with volcano-free gaps between them.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'famous',
      title: { de: 'Wenn ein Vulkan zusammenbricht', en: 'When a volcano collapses' },
      text: {
        de: 'Schichtvulkane wachsen steil in die Höhe und können instabil werden. Bricht eine ganze Flanke ab, rast eine Lawine aus Gesteinstrümmern ins Tal. Ihre Ablagerungen findet man noch nach Zehntausenden von Jahren.',
        en: 'Stratovolcanoes grow steeply upwards and can become unstable. If an entire flank breaks away, an avalanche of rock debris races into the valley. Its deposits can still be found tens of thousands of years later.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
  ],
  sources: [
    {
      title: { de: 'Chimborazo (352071)', en: 'Chimborazo (352071)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=352071',
      role: 'volcano-data',
    },
    {
      title: { de: 'Chimborazo', en: 'Chimborazo' },
      publisher: {
        de: 'Instituto Geofísico, Escuela Politécnica Nacional (IG-EPN), Ecuador',
        en: 'Instituto Geofísico, Escuela Politécnica Nacional (IG-EPN), Ecuador',
      },
      url: 'https://www.igepn.edu.ec/chimborazo',
    },
    {
      title: {
        de: 'What is the highest point on Earth as measured from Earth’s center?',
        en: 'What is the highest point on Earth as measured from Earth’s center?',
      },
      publisher: {
        de: 'National Ocean Service, National Oceanic and Atmospheric Administration (NOAA), USA',
        en: 'National Ocean Service, National Oceanic and Atmospheric Administration (NOAA), USA',
      },
      url: 'https://oceanservice.noaa.gov/facts/highestpoint.html',
    },
    {
      title: {
        de: 'Eruptive history of Chimborazo volcano (Ecuador): A large, ice-capped and hazardous compound volcano in the Northern Andes',
        en: 'Eruptive history of Chimborazo volcano (Ecuador): A large, ice-capped and hazardous compound volcano in the Northern Andes',
      },
      publisher: {
        de: 'Samaniego, P., Barba, D., Robin, C. u. a., Journal of Volcanology and Geothermal Research 221–222, S. 33–51, 2012',
        en: 'Samaniego, P., Barba, D., Robin, C. et al., Journal of Volcanology and Geothermal Research 221–222, pp. 33–51, 2012',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2012.01.014',
    },
    {
      title: {
        de: 'Holocene recurrent explosive activity at Chimborazo volcano (Ecuador)',
        en: 'Holocene recurrent explosive activity at Chimborazo volcano (Ecuador)',
      },
      publisher: {
        de: 'Barba, D., Robin, C., Samaniego, P. und Eissen, J.-P., Journal of Volcanology and Geothermal Research 176, S. 27–35, 2008',
        en: 'Barba, D., Robin, C., Samaniego, P. and Eissen, J.-P., Journal of Volcanology and Geothermal Research 176, pp. 27–35, 2008',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2008.05.004',
    },
    {
      title: {
        de: 'Strong upslope shifts in Chimborazo’s vegetation over two centuries since Humboldt',
        en: 'Strong upslope shifts in Chimborazo’s vegetation over two centuries since Humboldt',
      },
      publisher: {
        de: 'Morueta-Holme, N., Engemann, K., Sandoval-Acuña, P. u. a., Proceedings of the National Academy of Sciences 112 (41), S. 12741–12745, 2015',
        en: 'Morueta-Holme, N., Engemann, K., Sandoval-Acuña, P. et al., Proceedings of the National Academy of Sciences 112 (41), pp. 12741–12745, 2015',
      },
      url: 'https://doi.org/10.1073/pnas.1509938112',
    },
    {
      title: {
        de: 'Detecting Patterns of Climate Change at Volcán Chimborazo, Ecuador, by Integrating Instrumental Data, Public Observations, and Glacier Change Analysis',
        en: 'Detecting Patterns of Climate Change at Volcán Chimborazo, Ecuador, by Integrating Instrumental Data, Public Observations, and Glacier Change Analysis',
      },
      publisher: {
        de: 'La Frenierre, J. und Mark, B. G., Annals of the American Association of Geographers 107 (4), S. 979–997, 2017',
        en: 'La Frenierre, J. and Mark, B. G., Annals of the American Association of Geographers 107 (4), pp. 979–997, 2017',
      },
      url: 'https://doi.org/10.1080/24694452.2016.1270185',
    },
    {
      title: {
        de: 'Seismicity of the Earth 1900–2007, Nazca Plate and South America',
        en: 'Seismicity of the Earth 1900–2007, Nazca Plate and South America',
      },
      publisher: {
        de: 'Rhea, S., Tarr, A. C., Hayes, G. u. a., U.S. Geological Survey Open-File Report 2010-1083-E, 2010',
        en: 'Rhea, S., Tarr, A. C., Hayes, G. et al., U.S. Geological Survey Open-File Report 2010-1083-E, 2010',
      },
      url: 'https://doi.org/10.3133/ofr20101083E',
    },
    {
      title: {
        de: 'Motion of continental slivers and creeping subduction in the northern Andes',
        en: 'Motion of continental slivers and creeping subduction in the northern Andes',
      },
      publisher: {
        de: 'Nocquet, J.-M., Villegas-Lanza, J. C., Chlieh, M. u. a., Nature Geoscience 7, S. 287–291, 2014',
        en: 'Nocquet, J.-M., Villegas-Lanza, J. C., Chlieh, M. et al., Nature Geoscience 7, pp. 287–291, 2014',
      },
      url: 'https://doi.org/10.1038/ngeo2099',
    },
    CHIMBORAZO_IMAGE_SOURCE,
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
  lastChecked: '2026-12-20',
};
