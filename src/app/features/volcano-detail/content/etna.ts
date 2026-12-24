import { ETNA_IMAGE, ETNA_IMAGE_SOURCE } from './etna-image';
import { ETNA_MAP_GEO } from './etna-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Ätna. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 17.12.2026, Prüfung durch
 * mr-blue steht aus.
 *
 * Strittig und deshalb offen formuliert:
 * - Ursache des Vulkanismus (Mantelströmung um den Rand des abtauchenden Ionischen Meeresbodens, Mantelplume, Mischformen)
 * - Lage und Zahl der Magmaspeicher (nur „mehrere Speicher in unterschiedlicher Tiefe“)
 * - Höhe (rund 3.369 m am Ostrand der Voragine nach INGV, Juli 2024: 3.412 m über dem Ellipsoid minus rund 43 m;
 *   ändert sich mit jedem Ausbruch)
 *
 * Letzter Ausbruch laut Vulkandaten „andauernd“; GVP (VOTW 5.4.1, 15.11.2026): Ausbruch seit Juni 2026, fortlaufend.
 */
export const ETNA: VolcanoDetailContent = {
  id: 'etna',
  image: {
    ...ETNA_IMAGE,
    alt: {
      de: 'Blick über die Dächer und Kuppeln von Catania auf den verschneiten Ätna, aus dessen Gipfel eine weiße Dampfwolke aufsteigt',
      en: 'View across the roofs and domes of Catania to the snow-covered Etna, with a white cloud of steam rising from its summit',
    },
  },
  plateSetting: {
    de: 'Am Südwestrand der abtauchenden Ionischen Platte (Afrikanische Platte), die unter Kalabrien abtaucht; die genaue Ursache des Vulkans ist umstritten',
    en: 'At the south-western edge of the sinking Ionian slab (African Plate), which sinks beneath Calabria; the exact cause of the volcano is debated',
  },
  essentials: [
    {
      de: 'Der Ätna ist der höchste und größte Vulkan Italiens und bricht fast jedes Jahr aus.',
      en: 'Etna is the highest and largest volcano in Italy and erupts almost every year.',
    },
    {
      de: 'Seine Höhe ändert sich mit den Ausbrüchen. Im Juli 2024 maßen Fachleute am Krater Voragine rund 3.369 m – so hoch wie nie zuvor.',
      en: 'Its height changes with its eruptions. In July 2024 experts measured about 3,369 m at the Voragine crater – higher than ever before.',
    },
    {
      de: 'Lavaströme haben immer wieder Dörfer zerstört. 1669 erreichte die Lava sogar die Stadt Catania.',
      en: 'Lava flows have destroyed villages again and again. In 1669 the lava even reached the city of Catania.',
    },
    {
      de: 'An seiner Ostflanke klafft ein riesiger Kessel, das Valle del Bove.',
      en: 'A huge basin, the Valle del Bove, gapes on its eastern flank.',
    },
    {
      de: 'Warum der Ätna gerade hier steht, ist bis heute nicht eindeutig geklärt.',
      en: 'Why Etna stands exactly here has still not been clearly explained.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Vor der Küste Kalabriens taucht der Boden des Ionischen Meeres, der zur Afrikanischen Platte gehört, nach Nordwesten in den Erdmantel ab. Über dieser Abtauchzone liegen die Liparischen Inseln mit dem Stromboli.',
        en: 'Off the coast of Calabria, the floor of the Ionian Sea, which belongs to the African Plate, sinks north-westwards into the mantle. The Aeolian Islands with Stromboli lie above this sinking zone.',
      },
      {
        de: 'Der Ätna liegt nicht darüber, sondern am Südrand der abtauchenden Platte. Warum gerade hier ein so großer Vulkan entstand, ist umstritten. Eine Erklärung: Die Platte weicht langsam zurück, und heißes Gestein aus dem Erdmantel strömt um ihren Rand herum nach oben. Dabei schmilzt es teilweise. Andere Fachleute vermuten unter Sizilien einen Mantelplume, einen aufsteigenden Strom besonders heißen Gesteins. Das Magma des Ätna zeigt Merkmale von beidem.',
        en: 'Etna does not lie above it but at the southern edge of the sinking plate. Why such a large volcano formed exactly here is debated. One explanation: the plate is slowly retreating, and hot mantle rock flows up around its edge, partly melting on the way. Other experts suspect a mantle plume beneath Sicily, a rising stream of especially hot rock. Etna’s magma shows features of both.',
      },
      {
        de: 'Die ersten Ausbrüche gab es hier vor rund 500.000 Jahren, teils noch unter dem Meer. Seitdem wuchs der Ätna Schicht um Schicht zu seiner heutigen Größe.',
        en: 'The first eruptions happened here about 500,000 years ago, some of them still under the sea. Since then Etna has grown layer by layer to its present size.',
      },
    ],
    map: {
      geo: ETNA_MAP_GEO,
      volcanoes: [
        { id: 'stromboli', name: { de: 'Stromboli', en: 'Stromboli' }, labelOffset: [10, -6] },
        { id: 'panarea', name: { de: 'Panarea', en: 'Panarea' }, labelOffset: [10, 6] },
        {
          id: 'lipari',
          name: { de: 'Lipari', en: 'Lipari' },
          labelOffset: [-10, 2],
          labelAnchor: 'end',
        },
        {
          id: 'vulcano',
          name: { de: 'Vulcano', en: 'Vulcano' },
          labelOffset: [-10, 16],
          labelAnchor: 'end',
        },
        { id: 'etna', name: { de: 'Ätna', en: 'Etna' }, main: true, labelOffset: [18, 6] },
      ],
      motion: {
        from: [470, 462],
        to: [462, 422],
        label: {
          x: 482,
          y: 458,
          text: { de: 'Afrika drückt nach Norden', en: 'Africa pushes north' },
          tone: 'plate',
          small: true,
        },
      },
      labels: [
        { x: 180, y: 360, text: { de: 'Sizilien', en: 'Sicily' }, tone: 'land', anchor: 'middle' },
        {
          x: 455,
          y: 120,
          text: { de: 'Kalabrien', en: 'Calabria' },
          tone: 'land',
          anchor: 'middle',
        },
        {
          x: 130,
          y: 90,
          text: { de: 'Tyrrhenisches Meer', en: 'Tyrrhenian Sea' },
          tone: 'muted',
          anchor: 'middle',
        },
        {
          x: 560,
          y: 380,
          text: { de: 'Ionisches Meer', en: 'Ionian Sea' },
          tone: 'muted',
          anchor: 'middle',
        },
        {
          x: 590,
          y: 40,
          text: { de: 'Eurasische Platte', en: 'Eurasian Plate' },
          tone: 'plate',
          anchor: 'end',
        },
        { x: 20, y: 436, text: { de: 'Afrikanische Platte', en: 'African Plate' }, tone: 'plate' },
      ],
      caption: {
        de: 'Vor Kalabrien taucht der Boden des Ionischen Meeres, der zur Afrikanischen Platte gehört, nach Nordwesten ab (Linie mit Zacken). Darüber liegen die Liparischen Inseln. Der Ätna liegt am Südwestrand dieser Abtauchzone. Die gestrichelten Linien sind Plattengrenzen im vereinfachten Modell PB2002, das die Lage hier nur grob wiedergibt.',
        en: 'Off Calabria the floor of the Ionian Sea, which belongs to the African Plate, sinks north-westwards (line with teeth). The Aeolian Islands lie above it. Etna lies at the south-western edge of this sinking zone. The dashed lines are plate boundaries in the simplified PB2002 model, which only roughly shows the situation here.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Ätna von West nach Ost',
      en: 'Cross-section through Etna from west to east',
    },
    height: 0.85,
    craterWidth: 0.8,
    sides: {
      west: { de: 'West · Bronte', en: 'West · Bronte' },
      east: { de: 'Ost · Valle del Bove', en: 'East · Valle del Bove' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter dem Ätna sammelt sich das Magma nicht in einer einzigen Kammer, sondern in mehreren Speichern in unterschiedlicher Tiefe. Wie sie zusammenhängen, wird noch erforscht.',
          en: 'Beneath Etna, magma does not collect in a single chamber but in several stores at different depths. How they are connected is still being studied.',
        },
      },
      conduit: {
        text: {
          de: 'Durch Schlote steigt Magma zu den Gipfelkratern auf. Oft reißen auch Spalten an den Flanken auf, aus denen Lava weit hinabfließt.',
          en: 'Magma rises through conduits to the summit craters. Fissures also often open on the flanks, and lava flows far down from them.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit craters' },
        text: {
          de: 'Auf dem Gipfel liegen mehrere aktive Krater. Aus ihnen kommen Explosionen, Aschewolken und manchmal Lavafontänen.',
          en: 'Several active craters lie on the summit. They produce explosions, ash clouds and sometimes lava fountains.',
        },
      },
      layers: {
        text: {
          de: 'Unzählige Lavaströme haben über Hunderttausende Jahre einen breiten, mächtigen Berg aufgebaut. Die Lava des Ätna ist recht dünnflüssig. Sie fließt oft weit, an der Südostseite schon bis ins Meer.',
          en: 'Countless lava flows have built a broad, massive mountain over hundreds of thousands of years. Etna’s lava is fairly runny. It often flows a long way, and on the south-east side it has reached the sea.',
        },
      },
    },
    extraParts: [
      {
        after: 'layers',
        part: {
          id: 'valle-del-bove',
          label: { de: 'Lava im Valle del Bove', en: 'Lava in the Valle del Bove' },
          text: {
            de: 'Das Valle del Bove ist ein hufeisenförmiger Kessel an der Ostflanke, etwa 7 km lang und 4,5 km breit. Er entstand ab etwa 7300 v. Chr., als große Teile der Flanke abrutschten. Seitdem fließen viele Lavaströme hinein. Die Zeichnung zeigt diese jüngere Lava.',
            en: 'The Valle del Bove is a horseshoe-shaped basin on the eastern flank, about 7 km long and 4.5 km wide. It formed from about 7300 BCE onwards, when large parts of the flank slid away. Since then many lava flows have poured into it. The drawing shows this younger lava.',
          },
          shape: {
            d: 'M560 156L600 198L660 242L690 254C660 266 604 240 572 182Z',
            material: 'lava',
          },
          marker: [618, 222],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -7300,
      approximate: true,
      text: {
        de: 'Ein großer Teil der Ostflanke rutscht ab: Das Valle del Bove beginnt sich zu bilden.',
        en: 'A large part of the eastern flank slides away: the Valle del Bove begins to form.',
      },
    },
    {
      from: -122,
      text: {
        de: 'Ein seltener, sehr heftiger explosiver Ausbruch. Ein Regen aus Lavasteinchen richtet an der Südflanke große Schäden an.',
        en: 'A rare, very violent explosive eruption. A rain of small lava stones causes great damage on the southern flank.',
      },
    },
    {
      from: 1669,
      text: {
        de: 'Größter Ausbruch des Ätna in historischer Zeit: Lava aus einer Spalte bei Nicolosi erreicht Catania und fließt ins Meer.',
        en: 'Etna’s largest eruption in historical times: lava from a fissure near Nicolosi reaches Catania and flows into the sea.',
      },
    },
    {
      from: 1928,
      text: {
        de: 'Ein Lavastrom zerstört die Kleinstadt Mascali an der Ostflanke.',
        en: 'A lava flow destroys the small town of Mascali on the eastern flank.',
      },
    },
    {
      from: 1991,
      to: 1993,
      text: {
        de: 'Ein Lavastrom bedroht Zafferana Etnea. Ein Erdwall und eine Sprengung halten ihn auf und lenken ihn um.',
        en: 'A lava flow threatens Zafferana Etnea. An earth barrier and a blast stop it and divert it.',
      },
    },
    {
      from: 2021,
      text: {
        de: 'Rund 50 Lavafontänen am Südost-Krater. Der Ätna erreicht 3.357 m, damals die größte gemessene Höhe.',
        en: 'About 50 lava fountains at the South-East Crater. Etna reaches 3,357 m, at the time the greatest height measured.',
      },
    },
    {
      from: 2024,
      text: {
        de: 'Im Juli schießen Lavafontänen aus dem Krater Voragine. Sein Rand wächst auf rund 3.369 m – so hoch wie nie zuvor.',
        en: 'In July lava fountains shoot from the Voragine crater. Its rim grows to about 3,369 m – higher than ever before.',
      },
    },
    {
      from: 2026,
      text: {
        de: 'Im Juni beginnt eine neue Ausbruchsphase; ab Ende Juni fließt Lava in den oberen Teil des Valle del Bove. Laut Smithsonian-Datenbank dauert der Ausbruch an.',
        en: 'In June a new eruptive phase begins; from the end of June lava flows into the upper part of the Valle del Bove. According to the Smithsonian database the eruption is continuing.',
      },
    },
  ],
  famousEruption: {
    title: {
      de: 'Lava erreicht Catania: der Ausbruch von 1669',
      en: 'Lava reaches Catania: the eruption of 1669',
    },
    paragraphs: [
      {
        de: 'Am 11. März 1669 riss die Südflanke des Ätna bei Nicolosi auf, nur rund 800 m über dem Meer. Aus der Spalte schossen Lavafetzen in die Luft. Sie türmten sich zu einem neuen Doppelkegel auf, den Monti Rossi, den „roten Bergen“.',
        en: 'On 11 March 1669 Etna’s southern flank tore open near Nicolosi, only about 800 m above the sea. Lava fragments shot into the air from the fissure. They piled up into a new double cone, the Monti Rossi, the “red mountains”.',
      },
      {
        de: 'Ein gewaltiger Lavastrom wälzte sich nach Süden. Er begrub Felder und Dörfer und erreichte am 16. April die Stadt Catania, 17 km vom Ausbruchsort entfernt. Die Lava zerstörte große Teile der Stadt und floss weiter ins Meer.',
        en: 'A huge lava flow rolled southwards. It buried fields and villages and reached the city of Catania on 16 April, 17 km from the vent. The lava destroyed large parts of the city and flowed on into the sea.',
      },
      {
        de: 'Bei Nicolosi gruben Männer mit Schaufeln und Spitzhacken eine Lücke in die Seitenwand des Lavastroms, damit die Lava woanders hinfließt. Es war der erste bekannte Versuch, Lava umzulenken. Doch nun fühlten sich die Bewohner von Paternò bedroht und zwangen die Männer aufzuhören. Die Lücke schloss sich, und die Lava floss weiter nach Catania. Der Ausbruch endete erst im Juli.',
        en: 'Near Nicolosi, men with shovels and pickaxes dug a gap in the side wall of the lava flow so that the lava would flow elsewhere. It was the first known attempt to divert lava. But now the people of Paternò felt threatened and forced the men to stop. The gap closed, and the lava flowed on towards Catania. The eruption only ended in July.',
      },
    ],
    note: {
      de: 'Wie viel Lava war das? Nach heutigen Berechnungen rund 600 Millionen Kubikmeter. Damit ließe sich ein Würfel mit rund 840 m Kantenlänge füllen.',
      en: 'How much lava was it? According to modern calculations about 600 million cubic metres. That would fill a cube with sides about 840 m long.',
    },
  },
  people: [
    {
      title: { de: 'Ein Ungeheuer unter dem Berg', en: 'A monster beneath the mountain' },
      text: {
        de: 'In griechischen Sagen liegt unter dem Ätna das Ungeheuer Typhon gefangen. Der Dichter Pindar beschrieb vor rund 2.500 Jahren, wie es Feuer und Rauch aus dem Berg speit.',
        en: 'In Greek legend the monster Typhon lies trapped beneath Etna. About 2,500 years ago the poet Pindar described how it spews fire and smoke from the mountain.',
      },
    },
    {
      title: { de: 'Ein Vulkan als Welterbe', en: 'A volcano as World Heritage' },
      text: {
        de: 'Seit 2013 gehört der höchste Teil des Ätna zum Welterbe der UNESCO: rund 19.000 Hektar ohne Siedlungen. Ausgezeichnet wurde er, weil man hier besonders gut beobachten kann, wie ein Vulkan arbeitet und die Landschaft formt.',
        en: 'Since 2013 the highest part of Etna has been a UNESCO World Heritage Site: about 19,000 hectares without settlements. It was chosen because it shows especially well how a volcano works and shapes the land.',
      },
    },
    {
      title: { de: 'Lava umlenken', en: 'Diverting lava' },
      text: {
        de: '1983 gelang es am Ätna erstmals, einen Lavastrom mit einer Sprengung teilweise umzulenken. 1992 hielt ein Erdwall von 21 m Höhe die Lava oberhalb von Zafferana Etnea einen Monat lang auf. Danach lenkte eine Sprengung die Lava in einen neuen Kanal. Die Front stoppte 850 m vor dem Ort.',
        en: 'In 1983 at Etna, a blast succeeded for the first time in partly diverting a lava flow. In 1992 an earth barrier 21 m high held back the lava above Zafferana Etnea for a month. Then a blast steered the lava into a new channel. The front stopped 850 m from the town.',
      },
    },
  ],
  today: {
    asOf: '2026-12-17',
    paragraphs: [
      {
        de: 'Der Ätna ist fast ständig aktiv. Mal steigen nur Gas und kleine Explosionen aus den Gipfelkratern, mal schießen Lavafontänen in die Höhe, und Lavaströme fließen die Flanken hinab. Im Juni 2026 begann eine neue Ausbruchsphase; ab Ende Juni floss Lava in den oberen Teil des Valle del Bove. Laut der Smithsonian-Datenbank dauert der Ausbruch an.',
        en: 'Etna is almost constantly active. Sometimes only gas and small explosions come from the summit craters, at other times lava fountains shoot up and lava flows run down the flanks. In June 2026 a new eruptive phase began; from the end of June lava flowed into the upper part of the Valle del Bove. According to the Smithsonian database the eruption is continuing.',
      },
      {
        de: 'Das Osservatorio Etneo des INGV in Catania überwacht den Vulkan rund um die Uhr: mit Seismometern, GPS-Stationen, Kameras, Wärmebildern und Gasmessungen.',
        en: 'INGV’s Osservatorio Etneo in Catania monitors the volcano around the clock with seismometers, GPS stations, cameras, thermal images and gas measurements.',
      },
      {
        de: 'Die größten Gefahren sind Lavaströme an den Flanken, Aschewolken, die den Flugverkehr behindern, und Erdbeben. Wann und wo der nächste Lavastrom austritt, lässt sich nicht genau vorhersagen.',
        en: 'The main hazards are lava flows on the flanks, ash clouds that disrupt air traffic, and earthquakes. When and where the next lava flow will break out cannot be predicted exactly.',
      },
    ],
    monitoring: {
      label: {
        de: 'INGV – Osservatorio Etneo (Ätna-Observatorium)',
        en: 'INGV – Osservatorio Etneo (Etna Observatory)',
      },
      url: 'https://www.ct.ingv.it/',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Von Catania über Nicolosi zum Rifugio Sapienza auf der Südseite, rund 1.900 m hoch. Von dort fährt eine Seilbahn bis auf rund 2.500 m.',
        en: 'From Catania via Nicolosi to the Rifugio Sapienza on the south side, at about 1,900 m. From there a cable car goes up to about 2,500 m.',
      },
    },
    {
      title: { de: 'Wandern', en: 'Hiking' },
      text: {
        de: 'Wege führen durch Lavafelder und um alte Schlackenkegel. Wie weit man Richtung Gipfel aufsteigen darf, legen die Behörden je nach Aktivität fest. Vor Ort informieren, zum Beispiel bei den Bergführern.',
        en: 'Paths lead through lava fields and around old cinder cones. How far up towards the summit you may go is set by the authorities depending on activity. Ask locally, for example the mountain guides.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Mai bis Oktober zum Wandern. Im Winter liegt oben oft Schnee.',
        en: 'May to October for hiking. In winter there is often snow higher up.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Warme Kleidung und feste Schuhe mitnehmen, oben ist es oft kühl und windig. Aktuelle Sperrungen und Hinweise der Behörden beachten.',
        en: 'Bring warm clothes and sturdy shoes, as it is often cool and windy higher up. Respect current closures and the authorities’ advice.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Ein Berg wechselt die Höhe', en: 'A mountain that changes height' },
      text: {
        de: 'Lange war der Nordost-Krater mit 3.350 m (1980/81) der höchste Punkt. Dann brachen seine Ränder ab. 2021 wuchs der Südost-Krater auf 3.357 m. Im Juli 2024 überholte ihn die Voragine mit rund 3.369 m.',
        en: 'For a long time the North-East Crater, at 3,350 m (1980/81), was the highest point. Then its rims broke away. In 2021 the South-East Crater grew to 3,357 m. In July 2024 the Voragine overtook it at about 3,369 m.',
      },
    },
    {
      title: { de: 'Eine lange Chronik', en: 'A long record' },
      text: {
        de: 'Antike Autoren berichten von Ausbrüchen um 1500 v. Chr.; Augenzeugenberichte gibt es seit dem 5. Jahrhundert v. Chr. Kaum ein Vulkan der Welt ist so lange dokumentiert.',
        en: 'Ancient authors report eruptions around 1500 BCE; eyewitness accounts exist from the 5th century BCE onwards. Hardly any volcano in the world has been documented for so long.',
      },
    },
    {
      title: { de: 'Die Flanke rutscht', en: 'The flank is sliding' },
      text: {
        de: 'Die Südostflanke des Ätna gleitet langsam Richtung Meer, um einige Zentimeter im Jahr. Messgeräte an Land und am Meeresboden zeigen das.',
        en: 'Etna’s south-eastern flank is slowly sliding towards the sea, by a few centimetres a year. Instruments on land and on the seafloor show this.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Warum steht der Ätna hier?', en: 'Why is Etna here?' },
      text: {
        de: 'Die meisten Vulkane an Land entstehen dort, wo eine Platte abtaucht, andere über Hotspots oder dort, wo die Erdkruste auseinanderreißt. Beim Ätna ist unklar, ob ein Hotspot oder Strömungen im Erdmantel am Rand der abtauchenden Platte das Magma liefern – vielleicht beides.',
        en: 'Most volcanoes on land form where a plate sinks, others above hotspots or where the crust is pulling apart. For Etna it is unclear whether a hotspot or currents in the mantle at the edge of the sinking plate supply the magma – perhaps both.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Schichtvulkan', en: 'Stratovolcano' },
      text: {
        de: 'Ein Schichtvulkan wächst aus vielen Lagen von Lava und Asche. Der Ätna ist ein besonders breiter Schichtvulkan, weil seine Lava recht dünnflüssig ist und weit fließt.',
        en: 'A stratovolcano grows from many layers of lava and ash. Etna is an especially broad stratovolcano because its lava is fairly runny and flows a long way.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
  ],
  sources: [
    {
      title: { de: 'Etna (211060)', en: 'Etna (211060)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=211060',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Etna is surpassed. New height record at 3357 meters (Pressemitteilung, 10.08.2021)',
        en: 'Etna is surpassed. New height record at 3357 meters (press release, 10 Aug 2021)',
      },
      publisher: { de: 'INGV', en: 'INGV' },
      url: 'https://www.ingv.it/en/urp-press/Press-office/Press-releases/Etna-breaks-a-new-height-record-at-3357-metres',
    },
    {
      title: {
        de: 'Wöchentlicher Bericht Ätna, 09.07.2024 (Höhe der Voragine)',
        en: 'Weekly Etna bulletin, 9 July 2024 (height of the Voragine)',
      },
      publisher: { de: 'INGV, Osservatorio Etneo', en: 'INGV, Osservatorio Etneo' },
      url: 'https://www.ct.ingv.it/joomlatools-files/docman-files/multidisciplinari/BollettinoSettimanaleEtna20240709.pdf',
    },
    {
      title: {
        de: 'Wöchentlicher Bericht Ätna, 30.06.2026',
        en: 'Weekly Etna bulletin, 30 June 2026',
      },
      publisher: { de: 'INGV, Osservatorio Etneo', en: 'INGV, Osservatorio Etneo' },
      url: 'https://www.ct.ingv.it/joomlatools-files/docman-files/multidisciplinari/BollettinoSettimanaleEtna20260630.pdf',
    },
    {
      title: {
        de: 'Geological map of Etna volcano, 1:50,000 scale',
        en: 'Geological map of Etna volcano, 1:50,000 scale',
      },
      publisher: {
        de: 'Branca, S., Coltelli, M., Groppelli, G. und Lentini, F., Italian Journal of Geosciences 130 (3), S. 265–291, 2011',
        en: 'Branca, S., Coltelli, M., Groppelli, G. and Lentini, F., Italian Journal of Geosciences 130 (3), pp. 265–291, 2011',
      },
      url: 'https://doi.org/10.3301/IJG.2011.15',
    },
    {
      title: {
        de: 'Age of the Valle del Bove formation and chronology of the post-collapse flank eruptions, Etna volcano (Italy)',
        en: 'Age of the Valle del Bove formation and chronology of the post-collapse flank eruptions, Etna volcano (Italy)',
      },
      publisher: {
        de: 'Malaguti, A. B., Branca, S., Speranza, F. u. a., Journal of Volcanology and Geothermal Research 434, 107752, 2023',
        en: 'Malaguti, A. B., Branca, S., Speranza, F. et al., Journal of Volcanology and Geothermal Research 434, 107752, 2023',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2023.107752',
    },
    {
      title: {
        de: 'The formation of Mount Etna as the consequence of slab rollback',
        en: 'The formation of Mount Etna as the consequence of slab rollback',
      },
      publisher: {
        de: 'Gvirtzman, Z. und Nur, A., Nature 401, S. 782–785, 1999',
        en: 'Gvirtzman, Z. and Nur, A., Nature 401, pp. 782–785, 1999',
      },
      url: 'https://doi.org/10.1038/44555',
    },
    {
      title: {
        de: 'Mount Etna–Iblean volcanism caused by rollback-induced upper mantle upwelling around the Ionian slab edge: An alternative to the plume model',
        en: 'Mount Etna–Iblean volcanism caused by rollback-induced upper mantle upwelling around the Ionian slab edge: An alternative to the plume model',
      },
      publisher: {
        de: 'Schellart, W. P., Geology 38, S. 691–694, 2010',
        en: 'Schellart, W. P., Geology 38, pp. 691–694, 2010',
      },
      url: 'https://doi.org/10.1130/G31037.1',
    },
    {
      title: {
        de: 'Transition of Mount Etna lavas from a mantle-plume to an island-arc magmatic source',
        en: 'Transition of Mount Etna lavas from a mantle-plume to an island-arc magmatic source',
      },
      publisher: {
        de: 'Schiano, P., Clocchiatti, R., Ottolini, L. und Busà, T., Nature 412, S. 900–904, 2001',
        en: 'Schiano, P., Clocchiatti, R., Ottolini, L. and Busà, T., Nature 412, pp. 900–904, 2001',
      },
      url: 'https://doi.org/10.1038/35091056',
    },
    {
      title: {
        de: 'Time-Resolved Seismic Tomography Detects Magma Intrusions at Mount Etna',
        en: 'Time-Resolved Seismic Tomography Detects Magma Intrusions at Mount Etna',
      },
      publisher: {
        de: 'Patanè, D., Barberi, G., Cocina, O. u. a., Science 313, S. 821–823, 2006',
        en: 'Patanè, D., Barberi, G., Cocina, O. et al., Science 313, pp. 821–823, 2006',
      },
      url: 'https://doi.org/10.1126/science.1127724',
    },
    {
      title: {
        de: 'Discovery of a Plinian basaltic eruption of Roman age at Etna volcano, Italy',
        en: 'Discovery of a Plinian basaltic eruption of Roman age at Etna volcano, Italy',
      },
      publisher: {
        de: 'Coltelli, M., Del Carlo, P. und Vezzoli, L., Geology 26, S. 1095–1098, 1998',
        en: 'Coltelli, M., Del Carlo, P. and Vezzoli, L., Geology 26, pp. 1095–1098, 1998',
      },
      url: 'https://doi.org/10.1130/0091-7613(1998)026%3C1095:DOAPBE%3E2.3.CO;2',
    },
    {
      title: {
        de: 'Der größte Ausbruch des Ätna: 1669',
        en: 'The largest eruption of Etna occurred in 1669',
      },
      publisher: {
        de: 'Dipartimento della Protezione Civile (italienischer Zivilschutz)',
        en: 'Dipartimento della Protezione Civile (Italian Civil Protection Department)',
      },
      url: 'https://www.protezionecivile.gov.it/en/approfondimento/the-largest-eruption-of-etna-occurred-in-1669/',
    },
    {
      title: {
        de: 'The large and destructive 1669 AD eruption at Etna volcano: reconstruction of the lava flow field evolution and effusion rate trend',
        en: 'The large and destructive 1669 AD eruption at Etna volcano: reconstruction of the lava flow field evolution and effusion rate trend',
      },
      publisher: {
        de: 'Branca, S., De Beni, E. und Proietti, C., Bulletin of Volcanology 75, 694, 2013',
        en: 'Branca, S., De Beni, E. and Proietti, C., Bulletin of Volcanology 75, 694, 2013',
      },
      url: 'https://doi.org/10.1007/s00445-013-0694-5',
    },
    {
      title: {
        de: 'The 1928 Eruption of Mount Etna Volcano, Sicily, and the Destruction of the Town of Mascali',
        en: 'The 1928 Eruption of Mount Etna Volcano, Sicily, and the Destruction of the Town of Mascali',
      },
      publisher: {
        de: 'Duncan, A. M., Dibben, C., Chester, D. K. und Guest, J. E., Disasters 20, S. 1–20, 1996',
        en: 'Duncan, A. M., Dibben, C., Chester, D. K. and Guest, J. E., Disasters 20, pp. 1–20, 1996',
      },
      url: 'https://doi.org/10.1111/j.1467-7717.1996.tb00511.x',
    },
    {
      title: {
        de: 'The control of lava flow during the 1991–1992 eruption of Mt. Etna',
        en: 'The control of lava flow during the 1991–1992 eruption of Mt. Etna',
      },
      publisher: {
        de: 'Barberi, F., Carapezza, M. L., Valenza, M. und Villari, L., Journal of Volcanology and Geothermal Research 56, S. 1–34, 1993',
        en: 'Barberi, F., Carapezza, M. L., Valenza, M. and Villari, L., Journal of Volcanology and Geothermal Research 56, pp. 1–34, 1993',
      },
      url: 'https://doi.org/10.1016/0377-0273(93)90048-V',
    },
    {
      title: { de: 'Lavaströme lassen sich umlenken', en: 'Lava flows may be redirected' },
      publisher: {
        de: 'Dipartimento della Protezione Civile (italienischer Zivilschutz)',
        en: 'Dipartimento della Protezione Civile (Italian Civil Protection Department)',
      },
      url: 'https://www.protezionecivile.gov.it/en/approfondimento/lava-flows-may-be-redirected/',
    },
    {
      title: {
        de: 'Gravitational collapse of Mount Etna’s southeastern flank',
        en: 'Gravitational collapse of Mount Etna’s southeastern flank',
      },
      publisher: {
        de: 'Urlaub, M., Petersen, F., Gross, F. u. a., Science Advances 4, eaat9700, 2018',
        en: 'Urlaub, M., Petersen, F., Gross, F. et al., Science Advances 4, eaat9700, 2018',
      },
      url: 'https://doi.org/10.1126/sciadv.aat9700',
    },
    {
      title: { de: 'Mount Etna', en: 'Mount Etna' },
      publisher: { de: 'UNESCO-Welterbezentrum', en: 'UNESCO World Heritage Centre' },
      url: 'https://whc.unesco.org/en/list/1427',
    },
    {
      title: {
        de: 'Pythische Ode 1 (Typhon unter dem Ätna)',
        en: 'Pythian Ode 1 (Typhon beneath Etna)',
      },
      publisher: { de: 'Pindar; Perseus Digital Library', en: 'Pindar; Perseus Digital Library' },
      url: 'http://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0162:book=P.:poem=1',
    },
    {
      title: { de: 'Seilbahn und Rifugio Sapienza', en: 'Cable car and Rifugio Sapienza' },
      publisher: { de: 'Funivia dell’Etna', en: 'Funivia dell’Etna' },
      url: 'https://www.funiviaetna.com/',
    },
    ETNA_IMAGE_SOURCE,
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
  lastChecked: '2026-12-17',
};
