import { VILLARRICA_IMAGE, VILLARRICA_IMAGE_SOURCE } from './villarrica-image';
import { VILLARRICA_MAP_GEO } from './villarrica-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Villarrica. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 21.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Opfer der Schlammströme: 1964 bei Coñaripe 25 Tote, 1971 „about 30“ Tote, beides aus zeitgenössischen Meldungen
 *   im Archiv des GVP (CSLP-Karten 1971/72) → mit „rund“ und Herkunft.
 * - Ausbruch 1971: GVP führt die Phase von Oktober 1971 bis Februar 1972; die Schlammströme kamen in der Nacht zum
 *   30. Dezember 1971.
 * - Laufende Phase: GVP führt einen Ausbruch von Dezember 2014 bis April 2025 und einen weiteren ab Februar 2026 (belegt
 *   durch Wärmesignale aus Satellitenbildern) → ohne Warnstufe und ohne Prognose.
 * - Mapuche-Name: „Rucapillán“ nach Marín Herrera 2018 (Titel) und CONAF (Parksektor „Rucapillán“). Eine belastbare
 *   Übersetzung des Namens fand sich nicht → keine Übersetzung im Text.
 * - Temperatur des Lavasees „rund 1.000 °C“ nach einer Meldung im GVP; bei einem Überflug 2015 wurden nahe 800 °C
 *   gemessen → im Text „bis rund 1.000 °C“.
 * - Besteigung: keine amtliche Quelle zu Führerpflicht oder bester Jahreszeit gefunden → nur Hinweise von CONAF.
 */
export const VILLARRICA: VolcanoDetailContent = {
  id: 'villarrica',
  image: {
    ...VILLARRICA_IMAGE,
    alt: {
      de: 'Der Villarrica als ebenmäßiger Kegel mit schneebedecktem Gipfel unter blauem Himmel. Davor liegen ein bewaldetes Ufer und das blaue Wasser des Villarrica-Sees',
      en: 'Villarrica as a symmetrical cone with a snow-covered summit under a blue sky. A wooded shore and the blue water of Lake Villarrica lie in front of it',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Nazca-Platte nach Osten unter Südamerika abtaucht',
    en: 'Above the zone where the Nazca Plate sinks eastwards beneath South America',
  },
  essentials: [
    {
      de: 'Der Villarrica ist 2.847 m hoch und steht rund 15 km südlich der Stadt Pucón in Chile.',
      en: 'Villarrica is 2,847 m high and stands about 15 km south of the town of Pucón in Chile.',
    },
    {
      de: 'Seit 1558 sind Ausbrüche schriftlich belegt. Meist waren sie mäßig stark, mit Explosionen und manchmal Lavaströmen.',
      en: 'Eruptions have been recorded in writing since 1558. Most were moderate, with explosions and sometimes lava flows.',
    },
    {
      de: 'Im Gipfelkrater brodelt oft ein Lavasee. Nachts leuchtet der Krater dann rot.',
      en: 'A lava lake often churns in the summit crater. At night the crater then glows red.',
    },
    {
      de: 'Gletscher bedecken rund 40 km² des Bergs. Schmilzt Lava das Eis, entstehen Schlammströme, die 1964 und 1971 Menschen töteten.',
      en: 'Glaciers cover about 40 km² of the mountain. When lava melts the ice, mudflows form; in 1964 and 1971 they killed people.',
    },
    {
      de: 'Am 3. März 2015 schoss eine Lavafontäne rund 1,5 km hoch. Rund 3.600 Menschen mussten ihre Häuser verlassen.',
      en: 'On 3 March 2015 a lava fountain shot about 1.5 km high. About 3,600 people had to leave their homes.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Vor der Küste Chiles verläuft ein Tiefseegraben. Dort taucht die Nazca-Platte, ein Stück Meeresboden, nach Osten unter Südamerika ab, um rund 7 bis 8 cm im Jahr. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und Magma steigt auf.',
        en: 'A deep-sea trench runs off the coast of Chile. There the Nazca Plate, a slab of seafloor, sinks eastwards beneath South America by about 7 to 8 cm a year. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and magma rises.',
      },
      {
        de: 'So entsteht im Süden Chiles eine lange Kette von Vulkanen, zu der Llaima, Villarrica und Mocho-Choshuenco gehören. Der Villarrica liegt im Norden des chilenischen Seengebiets, zwischen dem Villarrica-See im Norden und dem Calafquén-See im Süden.',
        en: 'This creates a long chain of volcanoes in southern Chile, which includes Llaima, Villarrica and Mocho-Choshuenco. Villarrica lies in the north of the Chilean Lakes District, between Lake Villarrica to the north and Lake Calafquén to the south.',
      },
      {
        de: 'Der heutige Kegel ist jung. Er wächst am Rand eines älteren, 6 km breiten Kessels, einer Caldera. Vor rund 3.500 Jahren brach eine kleinere, 2 km breite Caldera ein, aus der der Kegel seitdem emporwächst. An seinen Flanken sitzen über 30 kleine Schlackenkegel und Spalten.',
        en: 'Today’s cone is young. It grows on the rim of an older basin 6 km wide, a caldera. About 3,500 years ago a smaller caldera 2 km wide collapsed, and the cone has been growing up out of it ever since. More than 30 small cinder cones and fissures sit on its flanks.',
      },
    ],
    map: {
      geo: VILLARRICA_MAP_GEO,
      volcanoes: [
        { id: 'llaima', name: { de: 'Llaima', en: 'Llaima' }, labelOffset: [-10, 4], labelAnchor: 'end' },
        { id: 'sollipulli', name: { de: 'Sollipulli', en: 'Sollipulli' }, labelOffset: [10, 4] },
        {
          id: 'villarrica',
          name: { de: 'Villarrica', en: 'Villarrica' },
          main: true,
          labelOffset: [-16, 6],
          labelAnchor: 'end',
        },
        { id: 'quetrupillan', name: { de: 'Quetrupillán', en: 'Quetrupillán' }, labelOffset: [10, -4] },
        { id: 'lanin', name: { de: 'Lanín', en: 'Lanín' }, labelOffset: [10, 8] },
        {
          id: 'mocho-choshuenco',
          name: { de: 'Mocho-Choshuenco', en: 'Mocho-Choshuenco' },
          labelOffset: [-10, 4],
          labelAnchor: 'end',
        },
      ],
      motion: {
        from: [22, 262],
        to: [68, 256],
        label: { x: 14, y: 288, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true },
      },
      labels: [
        { x: 330, y: 150, text: { de: 'Chile', en: 'Chile' }, tone: 'land', anchor: 'middle' },
        { x: 620, y: 380, text: { de: 'Argentinien', en: 'Argentina' }, tone: 'land', anchor: 'end' },
        { x: 20, y: 420, text: { de: 'Pazifik', en: 'Pacific' }, tone: 'muted' },
        { x: 14, y: 200, text: { de: 'Nazca-Platte', en: 'Nazca Plate' }, tone: 'plate' },
        {
          x: 620,
          y: 449,
          text: { de: 'Südamerikanische Platte', en: 'South American Plate' },
          tone: 'plate',
          anchor: 'end',
        },
      ],
      caption: {
        de: 'Vor der Küste Chiles taucht die Nazca-Platte nach Osten unter die Südamerikanische Platte ab (Linie mit Zacken). Darüber reihen sich die Vulkane der Südanden (gepunktete Linie). Quetrupillán und Lanín liegen südöstlich des Villarrica; der Lanín steht auf der Grenze zu Argentinien.',
        en: 'Off the coast of Chile the Nazca Plate sinks eastwards beneath the South American Plate (line with teeth). The volcanoes of the Southern Andes line up above it (dotted line). Quetrupillán and Lanín lie south-east of Villarrica; Lanín stands on the border with Argentina.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Villarrica von Nord nach Süd',
      en: 'Cross-section through Villarrica from north to south',
    },
    craterWidth: 0.8,
    sides: {
      west: { de: 'Nord · Pucón', en: 'North · Pucón' },
      east: { de: 'Süd · Coñaripe', en: 'South · Coñaripe' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter dem Villarrica sammelt sich Magma, das zu Basalt erstarrt, einem recht flüssigen Gestein. Seine Ausbrüche sind meist nur mäßig stark.',
          en: 'Magma collects beneath Villarrica and hardens into basalt, a fairly runny rock. Its eruptions are usually only moderately strong.',
        },
      },
      conduit: {
        text: {
          de: 'Der Schlot ist meist offen. Gase und Magma steigen fast ständig bis in den Krater auf und halten dort den Lavasee am Leben.',
          en: 'The conduit is usually open. Gases and magma rise almost constantly into the crater and keep the lava lake alive there.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Der Krater ist tief in den Gipfel eingesenkt. Aus ihm steigen ständig Gase auf, und bei kleinen Explosionen fliegen glühende Brocken über den Rand.',
          en: 'The crater is sunk deep into the summit. Gases rise from it constantly, and in small explosions glowing lumps fly over the rim.',
        },
      },
      layers: {
        text: {
          de: 'Der Kegel ist aus Lagen von Lava und Asche aufgebaut. Lavaströme flossen schon bis zu 18 km weit, glühende Lawinen aus Gas und Gestein bis zu 20 km.',
          en: 'The cone is built of layers of lava and ash. Lava flows have travelled up to 18 km, and glowing avalanches of gas and rock up to 20 km.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'lava-lake',
          label: { de: 'Lavasee', en: 'Lava lake' },
          text: {
            de: 'Am Boden des Kraters liegt oft ein kleiner See aus flüssiger Lava, bis rund 1.000 °C heiß. Sein Spiegel steigt und fällt; zeitweise liegt er rund 70 m unter dem Kraterrand. Steigt er, spritzt Lava in Fontänen auf.',
            en: 'A small lake of molten lava often lies at the bottom of the crater, up to about 1,000 °C hot. Its level rises and falls; at times it lies about 70 m below the crater rim. When it rises, lava spurts up in fountains.',
          },
          shape: { d: 'M468 78Q480 75 492 78L489 85Q480 88 471 85Z', material: 'magma' },
          marker: [480, 104],
        },
      },
      {
        after: 'lava-lake',
        part: {
          id: 'glacier',
          label: { de: 'Gletscher', en: 'Glaciers' },
          text: {
            de: 'Gletscher bedecken rund 40 km² des Bergs. Fließt Lava über das Eis, schmilzt es schnell. Das Wasser reißt Asche und Geröll mit und wird zu Schlammströmen, die bis in die Täler rasen.',
            en: 'Glaciers cover about 40 km² of the mountain. When lava flows over the ice, it melts quickly. The water carries ash and rubble along and turns into mudflows that race down into the valleys.',
          },
          shape: {
            d: 'M380 155.2L410 118L440 78L458 66L458 75L440 87L410 127L380 164Z M502 66L520 78L550 118L580 155.2L580 164L550 127L520 87L502 75Z',
            material: 'ice',
          },
          marker: [400, 140],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'flank-cone',
          label: { de: 'Schlackenkegel an der Flanke', en: 'Cinder cone on the flank' },
          text: {
            de: 'Nicht jeder Ausbruch kommt aus dem Gipfel. An den Flanken des Villarrica sitzen über 30 kleine Kegel aus Schlacke und Spalten, aus denen Lava ausgetreten ist.',
            en: 'Not every eruption comes from the summit. More than 30 small cones of cinder and fissures from which lava has poured sit on Villarrica’s flanks.',
          },
          shape: { d: 'M684 243.4L698 234L712 256.7Z', material: 'strata' },
          marker: [698, 244],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -1500,
      approximate: true,
      text: {
        de: 'Eine 2 km breite Caldera bricht ein. In ihr wächst danach der heutige Kegel.',
        en: 'A caldera 2 km wide collapses. Today’s cone then grows inside it.',
      },
    },
    {
      from: 1558,
      text: {
        de: 'Der erste schriftlich belegte Ausbruch. Ältere Ausbrüche verraten Jahresschichten im Schlamm nahe gelegener Seen.',
        en: 'The first eruption recorded in writing. Older eruptions are revealed by yearly layers in the mud of nearby lakes.',
      },
    },
    {
      from: 1948,
      to: 1949,
      text: {
        de: 'Einer der stärksten Ausbrüche des 20. Jahrhunderts am Villarrica.',
        en: 'One of the strongest eruptions at Villarrica in the 20th century.',
      },
    },
    {
      from: 1963,
      to: 1964,
      text: {
        de: 'Ein starker Ausbruch. Am 3. März 1964 tötet ein Schlammstrom beim Dorf Coñaripe rund 25 Menschen.',
        en: 'A strong eruption. On 3 March 1964 a mudflow near the village of Coñaripe kills about 25 people.',
      },
    },
    {
      from: 1971,
      to: 1972,
      text: {
        de: 'In der Nacht zum 30. Dezember 1971 fließt Lava über die Gletscher. Schlammströme zerstören Brücken und Häuser, rund 30 Menschen sterben.',
        en: 'In the night before 30 December 1971 lava flows over the glaciers. Mudflows destroy bridges and houses, and about 30 people die.',
      },
    },
    {
      from: 1984,
      to: 1985,
      text: {
        de: 'Wieder fließt Lava über das Eis. Menschen werden in Sicherheit gebracht, diesmal stirbt niemand.',
        en: 'Once again lava flows over the ice. People are evacuated, and this time no one dies.',
      },
    },
    {
      from: 2014,
      to: 2025,
      text: {
        de: 'Eine lange Ausbruchsphase. Im Februar 2015 kehrt der Lavasee zurück, am 3. März 2015 schießt eine Lavafontäne rund 1,5 km hoch.',
        en: 'A long eruptive phase. In February 2015 the lava lake returns, and on 3 March 2015 a lava fountain shoots about 1.5 km high.',
      },
    },
    {
      from: 2026,
      text: {
        de: 'Ab Februar 2026 zeigen Satellitenbilder wieder Wärme im Krater. Das Global Volcanism Program führt dies als neuen Ausbruch.',
        en: 'From February 2026 satellite images again show heat in the crater. The Global Volcanism Program lists this as a new eruption.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Die Lavafontäne vom 3. März 2015', en: 'The lava fountain of 3 March 2015' },
    paragraphs: [
      {
        de: 'Ende Februar 2015 wurde der Villarrica unruhig. Die Messgeräte zeichneten immer mehr Erdbeben auf, kleine Explosionen schleuderten Brocken bis 1 km weit. Am 2. März zeigten die Daten, dass der Spiegel des Lavasees gestiegen war.',
        en: 'In late February 2015 Villarrica became restless. The instruments recorded more and more earthquakes, and small explosions hurled lumps up to 1 km away. On 2 March the data showed that the level of the lava lake had risen.',
      },
      {
        de: 'Um 2:30 Uhr in der Nacht zum 3. März nahmen die Erdbeben plötzlich stark zu. Die Behörden riefen die höchste Warnstufe aus. Aus dem Krater schoss eine Fontäne aus glühender Lava, rund 1,5 km hoch. Lavaströme liefen die Flanken hinab.',
        en: 'At 2:30 a.m. on 3 March the earthquakes suddenly grew much stronger. The authorities declared the highest alert level. A fountain of glowing lava shot about 1.5 km high from the crater. Lava flows ran down the flanks.',
      },
      {
        de: 'Die Aschewolke stieg 6 bis 8 km über den Krater und zog rund 400 km weit nach Osten. Rund 3.600 Menschen im Umkreis von 10 km wurden in Sicherheit gebracht.',
        en: 'The ash cloud rose 6 to 8 km above the crater and drifted about 400 km to the east. About 3,600 people within 10 km were taken to safety.',
      },
      {
        de: 'So schnell, wie der Ausbruch gekommen war, ließ er nach. Am Nachmittag wurden die Erdbeben schwächer, am Abend war es fast ruhig. Die meisten Menschen kehrten noch am selben Tag nach Hause zurück.',
        en: 'The eruption faded as quickly as it had come. In the afternoon the earthquakes grew weaker, and by evening it was almost calm. Most people returned home the same day.',
      },
    ],
    note: {
      de: 'Angaben nach den Berichten des chilenischen Geologischen Dienstes SERNAGEOMIN und des Katastrophenschutzes ONEMI, zusammengefasst vom Global Volcanism Program.',
      en: 'Figures from the reports of the Chilean geological survey SERNAGEOMIN and the civil protection agency ONEMI, summarised by the Global Volcanism Program.',
    },
  },
  people: [
    {
      title: { de: 'Rucapillán', en: 'Rucapillán' },
      text: {
        de: 'Für die Mapuche heißt der Berg Rucapillán. Ihre Gemeinschaften am Rand des Nationalparks leben auf dem Land ihrer Vorfahren. Seit der Gründung des Parks 1940 haben sie nur noch eingeschränkten Zugang zu Teilen dieses Landes, pflegen aber ihre Beziehung zur Natur weiter und setzen sich dafür ein, das Land zurückzubekommen.',
        en: 'For the Mapuche, the mountain is called Rucapillán. Their communities on the edge of the national park live on the land of their ancestors. Since the park was founded in 1940 they have had only limited access to parts of this land, but they keep up their bond with nature and are working to get the land back.',
      },
    },
    {
      title: { de: 'Schlamm aus Eis', en: 'Mud from ice' },
      text: {
        de: 'Die größte Gefahr für die Orte am Berg sind Schlammströme. 1964 starben bei Coñaripe rund 25 Menschen, 1971 rund 30. 1971 richteten die Behörden deshalb in mehreren Flusstälern am Berg Notfallzonen ein.',
        en: 'The greatest danger for the towns on the mountain is mudflows. In 1964 about 25 people died near Coñaripe, and in 1971 about 30. In 1971 the authorities therefore set up emergency zones in several river valleys on the mountain.',
      },
    },
    {
      title: { de: 'Leben unter dem Vulkan', en: 'Living below the volcano' },
      text: {
        de: 'Pucón liegt nur rund 15 km vom Gipfel entfernt. Bei der Lavafontäne 2015 mussten rund 3.600 Menschen aus der Umgebung des Bergs ihre Häuser verlassen.',
        en: 'Pucón lies only about 15 km from the summit. During the 2015 lava fountain, about 3,600 people living around the mountain had to leave their homes.',
      },
    },
  ],
  today: {
    asOf: '2026-12-21',
    paragraphs: [
      {
        de: 'Der Villarrica ist fast ständig aktiv. Der Lavasee im Krater kommt und geht, kleine Explosionen und Gase steigen auf. Seit Februar 2026 zeigen Satellitenbilder wieder Wärme im Krater; das Global Volcanism Program führt dies als Ausbruch (Stand: November 2026).',
        en: 'Villarrica is almost constantly active. The lava lake in the crater comes and goes, and small explosions and gases rise. Since February 2026 satellite images have again shown heat in the crater; the Global Volcanism Program lists this as an eruption (as of November 2026).',
      },
      {
        de: 'Wann der Vulkan wieder stärker ausbricht, kann niemand vorhersagen. Bei Ausbrüchen können Lava und heiße Asche die Gletscher schmelzen und Schlammströme auslösen.',
        en: 'No one can predict when the volcano will erupt more strongly again. During eruptions, lava and hot ash can melt the glaciers and set off mudflows.',
      },
      {
        de: 'Der Geologische Dienst SERNAGEOMIN überwacht den Villarrica mit seinem Netz von Messstationen und veröffentlicht Berichte und Warnungen.',
        en: 'The geological survey SERNAGEOMIN monitors Villarrica with its network of stations and publishes reports and warnings.',
      },
    ],
    monitoring: {
      label: {
        de: 'SERNAGEOMIN – Servicio Nacional de Geología y Minería (Chile)',
        en: 'SERNAGEOMIN – National Geology and Mining Service (Chile)',
      },
      url: 'https://www.sernageomin.cl/',
    },
  },
  visit: [
    {
      title: { de: 'Im Nationalpark', en: 'In the national park' },
      text: {
        de: 'Der Vulkan liegt im Parque Nacional Villarrica, den es seit 1940 gibt. Der Sektor Rucapillán am Vulkan ist von Pucón aus über den Camino al Volcán zu erreichen. Eintritt und Öffnungszeiten nennt die Parkverwaltung CONAF.',
        en: 'The volcano lies in Villarrica National Park, which has existed since 1940. The Rucapillán sector on the volcano can be reached from Pucón via the Camino al Volcán. The park authority CONAF publishes admission and opening times.',
      },
    },
    {
      title: { de: 'Wandern', en: 'Hiking' },
      text: {
        de: 'Im Park führen Wanderwege um den Vulkan herum, etwa im Sektor Quetrupillán. Die Parkverwaltung weist darauf hin, dass dort jederzeit vulkanische Aktivität möglich ist.',
        en: 'Hiking trails lead around the volcano in the park, for example in the Quetrupillán sector. The park authority points out that volcanic activity is possible there at any time.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Am Berg drohen Steinschlag und bei Ausbrüchen Schlammströme. Vor dem Besuch die Berichte von SERNAGEOMIN und die Hinweise von CONAF prüfen und Sperrungen beachten.',
        en: 'Rockfalls threaten on the mountain, and mudflows during eruptions. Before visiting, check SERNAGEOMIN’s reports and CONAF’s advice, and respect any closures.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Ein Fenster in den Vulkan', en: 'A window into the volcano' },
      text: {
        de: 'Lavaseen sind selten. Am Villarrica liegt die flüssige Lava zeitweise offen im Krater, und Kameras am Berg zeigen nachts ihr Leuchten.',
        en: 'Lava lakes are rare. At Villarrica the molten lava at times lies open in the crater, and cameras on the mountain show its glow at night.',
      },
    },
    {
      title: { de: 'Ausbrüche im Seeschlamm', en: 'Eruptions in lake mud' },
      text: {
        de: 'Lange vor den ersten schriftlichen Berichten hinterließ der Villarrica Spuren: Fachleute zählen Ausbrüche ab etwa 1384 an Jahresschichten im Schlamm nahe gelegener Seen.',
        en: 'Long before the first written reports, Villarrica left traces: scientists count eruptions from about 1384 onwards in yearly layers in the mud of nearby lakes.',
      },
    },
    {
      title: { de: 'Feuer und Eis', en: 'Fire and ice' },
      text: {
        de: 'Auf demselben Berg liegen Gletscher von rund 40 km² und ein Lavasee von bis zu rund 1.000 °C.',
        en: 'The same mountain holds glaciers covering about 40 km² and a lava lake of up to about 1,000 °C.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen Ketten von Vulkanen, wie die Vulkane der Südanden.',
        en: 'When one plate sinks beneath another, this is called subduction. Chains of volcanoes form above such zones, like the volcanoes of the Southern Andes.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Lavasee?', en: 'What is a lava lake?' },
      text: {
        de: 'Ein Lavasee entsteht, wenn der Schlot offen bleibt und ständig frisches Magma nachströmt. Die Oberfläche kühlt ab, wird aber immer wieder aufgerissen.',
        en: 'A lava lake forms when the conduit stays open and fresh magma keeps welling up. The surface cools but is torn open again and again.',
      },
      topic: { de: 'Ausbruchsarten', en: 'Eruption styles' },
    },
    {
      section: 'people',
      title: { de: 'Was ist ein Lahar?', en: 'What is a lahar?' },
      text: {
        de: 'Ein Lahar ist ein Schlammstrom aus Wasser und vulkanischem Gestein. Auf vergletscherten Vulkanen liefert geschmolzenes Eis das Wasser.',
        en: 'A lahar is a mudflow of water and volcanic rock. On glacier-covered volcanoes, melted ice supplies the water.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Villarrica (357120)', en: 'Villarrica (357120)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=357120',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Villarrica: Berichte vom Dezember 1971 und Februar 1972 (CSLP 95-71) und Wochenbericht 25. Februar–3. März 2015',
        en: 'Villarrica: reports of December 1971 and February 1972 (CSLP 95-71) and weekly report 25 February–3 March 2015',
      },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution, nach SERNAGEOMIN, ONEMI und Universidad de Chile',
        en: 'Global Volcanism Program, Smithsonian Institution, after SERNAGEOMIN, ONEMI and Universidad de Chile',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=357120&vtab=Bulletin',
    },
    {
      title: {
        de: 'Report on Villarrica (Chile) – November 2016',
        en: 'Report on Villarrica (Chile) – November 2016',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 41:11, 2016',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 41:11, 2016',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN201611-357120',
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
        de: 'Las comunidades mapuche y el Rucapillán, una relación de reciprocidad',
        en: 'Las comunidades mapuche y el Rucapillán, una relación de reciprocidad',
      },
      publisher: {
        de: 'Marín Herrera, M., Revista Herencia 31 (1), S. 79–96, Universidad de Costa Rica, 2018',
        en: 'Marín Herrera, M., Revista Herencia 31 (1), pp. 79–96, University of Costa Rica, 2018',
      },
      url: 'https://archivo.revistas.ucr.ac.cr/index.php/herencia/article/view/34060',
    },
    {
      title: { de: 'Parque Nacional Villarrica', en: 'Parque Nacional Villarrica' },
      publisher: {
        de: 'Corporación Nacional Forestal (CONAF), Chile',
        en: 'National Forest Corporation (CONAF), Chile',
      },
      url: 'https://www.conaf.cl/parque_nacionales/parque-nacional-villarrica/',
    },
    VILLARRICA_IMAGE_SOURCE,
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
  lastChecked: '2026-12-21',
};
