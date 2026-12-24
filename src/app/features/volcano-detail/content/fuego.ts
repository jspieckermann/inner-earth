import { FUEGO_IMAGE, FUEGO_IMAGE_SOURCE } from './fuego-image';
import { FUEGO_MAP_GEO } from './fuego-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Fuego. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 21.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Opfer vom 3. Juni 2018: amtlich bestätigt nach CONRED 110 Tote und 197 Vermisste (Stand 12. Juni 2018) und
 *   169 Tote und 256 Vermisste (Stand 22. August 2018), beides nach GVP; Charbonnier u. a. 2023 nennen „mindestens
 *   430“ Tote → im Text die amtliche Zahl mit Stand und die Schätzung der Studie, keine Zahl als gesichert.
 * - Platten: USGS (Erdbeben M 7,4 Champerico 2012): Die Cocos-Platte taucht nach Nordnordosten unter Mittelamerika ab,
 *   unter Karibische und Nordamerikanische Platte nahe ihrem Tripelpunkt. In PB2002 liegt dieser Punkt vor der Küste,
 *   und die Grenze zwischen Nordamerikanischer und Karibischer Platte läuft östlich des Fuego über Land → Text sagt
 *   „unter Mittelamerika“, die Bildunterschrift erklärt die Vereinfachung.
 * - Meseta: Beginn vor rund 230.000 Jahren, Ende „late Pleistocene or early Holocene“ (GVP) → Zeitleiste nur mit dem
 *   Beginn; dass ihr Abbruch die Lawine von Escuintla auslöste, ist nach GVP nur wahrscheinlich („may have“).
 * - Ablauf 2018: Ursache der tödlichen Glutlawinen nach Charbonnier u. a. 2023 (Abbruch abgelagerten Materials in einer
 *   alten Abbruchnische an der oberen Südostflanke); als Erklärung der Studie formuliert.
 * - Besuch: Keine amtliche Quelle zu Wanderungen am Fuego oder am Acatenango gefunden → nur Lage, Gefahren und Verweis
 *   auf INSIVUMEH und CONRED.
 */
export const FUEGO: VolcanoDetailContent = {
  id: 'fuego',
  image: {
    ...FUEGO_IMAGE,
    alt: {
      de: 'Blick von Antigua Guatemala auf den Fuego: Aus seinem Gipfel steigt eine weiße Wolke auf. Rechts dahinter ragt der höhere Acatenango auf, im Vordergrund stehen Häuser und Bäume',
      en: 'View from Antigua Guatemala of Fuego: a white cloud rises from its summit. The higher Acatenango rises behind it on the right, with houses and trees in the foreground',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Cocos-Platte nach Nordnordosten unter Mittelamerika abtaucht',
    en: 'Above the zone where the Cocos Plate sinks north-north-eastwards beneath Central America',
  },
  essentials: [
    {
      de: 'Der Fuego ist 3.799 m hoch und einer der aktivsten Vulkane Mittelamerikas. Er überragt mit zwei Nachbarn die alte Hauptstadt Antigua Guatemala.',
      en: 'Fuego is 3,799 m high and one of the most active volcanoes in Central America. Together with two neighbours, it towers over the old capital, Antigua Guatemala.',
    },
    {
      de: 'Seit 1524 berichten Menschen von heftigen Ausbrüchen mit Asche, glühenden Lawinen und Lavaströmen.',
      en: 'Since 1524 people have reported violent eruptions with ash, glowing avalanches and lava flows.',
    },
    {
      de: 'Seit 2002 bricht er fast ununterbrochen aus, meist mit vielen kleinen Explosionen am Tag.',
      en: 'Since 2002 it has been erupting almost without pause, usually with many small explosions a day.',
    },
    {
      de: 'Am 3. Juni 2018 begruben Glutlawinen Orte an seinem Südosthang. Bis August 2018 zählten die Behörden 169 Tote und 256 Vermisste; eine Studie von 2023 geht von mindestens 430 Toten aus.',
      en: 'On 3 June 2018 glowing avalanches buried villages on its south-eastern slope. By August 2018 the authorities had counted 169 dead and 256 missing; a 2023 study puts the toll at at least 430.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Vor der Pazifikküste Guatemalas verläuft der Mittelamerikanische Graben. Dort taucht die Cocos-Platte, ein Stück Meeresboden, nach Nordnordosten unter Mittelamerika ab, um rund 7 bis 8 cm im Jahr. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und Magma steigt auf.',
        en: 'The Middle America Trench runs off the Pacific coast of Guatemala. There the Cocos Plate, a slab of seafloor, sinks north-north-eastwards beneath Central America by about 7 to 8 cm a year. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and magma rises.',
      },
      {
        de: 'Vor der Küste Guatemalas treffen drei Platten zusammen: die Cocos-Platte, die Nordamerikanische und die Karibische Platte. Über der abtauchenden Platte reiht sich im Hochland Guatemalas ein Vulkan an den anderen.',
        en: 'Three plates meet off the coast of Guatemala: the Cocos Plate, the North American Plate and the Caribbean Plate. Above the sinking plate, one volcano follows another in the highlands of Guatemala.',
      },
      {
        de: 'Fuego und sein nördlicher Nachbar Acatenango sind ein Doppelvulkan; ihre Gipfel liegen nur 3 km auseinander. Der Vulkanismus ist hier im Lauf der Zeit nach Süden gewandert: Zwischen beiden steht die Abbruchkante eines älteren Bergs, der Meseta. Erst nachdem er zum Teil abgebrochen war, wuchs der heutige Fuego.',
        en: 'Fuego and its northern neighbour Acatenango form a double volcano; their summits lie only 3 km apart. Volcanic activity here has moved southwards over time: between the two stands the scarp of an older mountain, the Meseta. Only after part of it had collapsed did today’s Fuego grow.',
      },
    ],
    map: {
      geo: FUEGO_MAP_GEO,
      volcanoes: [
        {
          id: 'santa-maria',
          name: { de: 'Santa María', en: 'Santa María' },
          labelOffset: [-10, -6],
          labelAnchor: 'end',
        },
        { id: 'atitlan', name: { de: 'Atitlán', en: 'Atitlán' }, labelOffset: [-10, 4], labelAnchor: 'end' },
        {
          id: 'acatenango',
          name: { de: 'Acatenango', en: 'Acatenango' },
          labelOffset: [-4, -20],
        },
        {
          id: 'fuego',
          name: { de: 'Fuego', en: 'Fuego' },
          main: true,
          labelOffset: [-16, 18],
          labelAnchor: 'end',
        },
        { id: 'agua', name: { de: 'Agua', en: 'Agua' }, labelOffset: [6, -10] },
        { id: 'pacaya', name: { de: 'Pacaya', en: 'Pacaya' }, labelOffset: [10, 10] },
      ],
      motion: {
        from: [40, 410],
        to: [54, 380],
        label: { x: 14, y: 436, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true },
      },
      labels: [
        { x: 250, y: 40, text: { de: 'Guatemala', en: 'Guatemala' }, tone: 'land', anchor: 'middle' },
        { x: 170, y: 400, text: { de: 'Pazifik', en: 'Pacific' }, tone: 'muted' },
        { x: 14, y: 340, text: { de: 'Cocos-Platte', en: 'Cocos Plate' }, tone: 'plate' },
        { x: 14, y: 120, text: { de: 'Nordamerikanische', en: 'North American' }, tone: 'plate' },
        { x: 14, y: 138, text: { de: 'Platte', en: 'Plate' }, tone: 'plate' },
        { x: 626, y: 250, text: { de: 'Karibische Platte', en: 'Caribbean Plate' }, tone: 'plate', anchor: 'end' },
      ],
      caption: {
        de: 'Vor der Pazifikküste taucht die Cocos-Platte nach Nordnordosten unter Mittelamerika ab (Linie mit Zacken). Im Plattenmodell treffen Cocos-, Nordamerikanische und Karibische Platte vor der Küste zusammen; die gestrichelte Linie ohne Zacken ist dort die Grenze zwischen Nordamerikanischer und Karibischer Platte. Dass sie schräg durch das Hochland läuft, ist eine starke Vereinfachung: In Wirklichkeit verläuft diese Grenze weiter nördlich, entlang großer Störungen quer durch Guatemala, und der Fuego steht auf der Karibischen Platte. Acatenango liegt nur 3 km nördlich des Fuego, ihre Zeichen überdecken sich fast.',
        en: 'Off the Pacific coast the Cocos Plate sinks north-north-eastwards beneath Central America (line with teeth). In the plate model, the Cocos, North American and Caribbean Plates meet off the coast; the dashed line without teeth there is the boundary between the North American and Caribbean Plates. That it runs diagonally through the highlands is a strong simplification: in reality this boundary lies further north, along large faults across Guatemala, and Fuego stands on the Caribbean Plate. Acatenango lies only 3 km north of Fuego, so their symbols almost overlap.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Fuego von Nordwest nach Südost',
      en: 'Cross-section through Fuego from north-west to south-east',
    },
    height: 1.15,
    craterWidth: 0.7,
    sides: {
      west: { de: 'Nordwest', en: 'North-west' },
      east: { de: 'Südost · Barranca Las Lajas', en: 'South-east · Las Lajas ravine' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter dem Fuego sammelt sich Magma, das heute meist zu Basalt erstarrt. Im Lauf der Zeit ist es dünnflüssiger geworden als das Magma des älteren Acatenango.',
          en: 'Magma collects beneath Fuego and today mostly hardens into basalt. Over time it has become runnier than the magma of the older Acatenango.',
        },
      },
      conduit: {
        text: {
          de: 'Der Schlot ist seit Jahren offen. Immer wieder steigt Magma auf und löst Explosionen aus, oft mehrmals in der Stunde.',
          en: 'The conduit has been open for years. Magma keeps rising and sets off explosions, often several times an hour.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Aus dem Gipfelkrater fliegen bei Explosionen glühende Brocken einige hundert Meter hoch. Asche steigt auf, und Lawinen aus heißem Gestein rollen in die Schluchten an den Flanken.',
          en: 'During explosions, glowing lumps fly a few hundred metres high from the summit crater. Ash rises, and avalanches of hot rock roll into the ravines on the flanks.',
        },
        marker: [480, 66],
      },
      layers: {
        text: {
          de: 'Der steile Kegel ist aus Lagen von Lava, Asche und Ablagerungen glühender Lawinen aufgebaut. Er ist jung: Er wuchs erst, nachdem der ältere Berg Meseta an dieser Stelle zum Teil abgebrochen war.',
          en: 'The steep cone is built of layers of lava, ash and the deposits of glowing avalanches. It is young: it only grew after the older mountain, the Meseta, had partly collapsed on this spot.',
        },
      },
    },
    extraParts: [
      {
        after: 'layers',
        part: {
          id: 'pdc-deposits-2018',
          label: { de: 'Ablagerungen der Glutlawinen von 2018', en: 'Deposits of the 2018 glowing avalanches' },
          text: {
            de: 'Am 3. Juni 2018 rasten Glutlawinen durch die Schlucht Las Lajas über 12 km weit nach Südosten. Sie lagerten rund 50 Millionen m³ Gestein und Asche ab und begruben das Dorf San Miguel Los Lotes.',
            en: 'On 3 June 2018 glowing avalanches raced more than 12 km south-east through the Las Lajas ravine. They deposited about 50 million m³ of rock and ash and buried the village of San Miguel Los Lotes.',
          },
          shape: {
            d: 'M600 162L620 181.9L660 221.8L700 243.7L740 265.5L780 275.6L780 282L740 272L700 250L660 228L620 188L600 168Z',
            material: 'strata',
          },
          marker: [720, 258],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -230000,
      approximate: true,
      text: {
        de: 'Zwischen Acatenango und dem heutigen Fuego beginnt ein älterer Berg zu wachsen, die Meseta.',
        en: 'An older mountain, the Meseta, begins to grow between Acatenango and today’s Fuego.',
      },
    },
    {
      from: 1524,
      text: {
        de: 'Mit Beginn der spanischen Zeit setzen Berichte über Ausbrüche ein. Seitdem gilt der Fuego als einer der aktivsten Vulkane der Region.',
        en: 'With the start of the Spanish era, reports of eruptions begin. Since then Fuego has been regarded as one of the most active volcanoes in the region.',
      },
    },
    {
      from: 1717,
      text: {
        de: 'Von August bis Dezember ein großer Ausbruch, einer der stärksten seit Beginn der Berichte.',
        en: 'From August to December a large eruption, one of the strongest since records began.',
      },
    },
    {
      from: 1880,
      text: {
        de: 'Ein weiterer großer Ausbruch von Juni bis August.',
        en: 'Another large eruption from June to August.',
      },
    },
    {
      from: 1932,
      text: {
        de: 'Im Januar ein großer explosiver Ausbruch mit starkem Aschefall.',
        en: 'In January a large explosive eruption with heavy ashfall.',
      },
    },
    {
      from: 1974,
      text: {
        de: 'Im Oktober einer der größten Ausbrüche der jüngeren Geschichte. Glutlawinen rasen die Ostflanke hinab.',
        en: 'In October one of the largest eruptions in recent history. Glowing avalanches race down the eastern flank.',
      },
    },
    {
      from: 1999,
      to: 2000,
      text: {
        de: 'Nach mehreren ruhigeren Jahren bricht der Fuego wieder aus.',
        en: 'After several quieter years, Fuego erupts again.',
      },
    },
    {
      from: 2002,
      text: {
        de: 'Beginn der heutigen Ausbruchsphase: Seitdem explodiert der Fuego fast jeden Tag.',
        en: 'Start of the current eruptive phase: since then Fuego has exploded almost every day.',
      },
    },
    {
      from: 2018,
      text: {
        de: 'Am 3. Juni der tödlichste Ausbruch seit Langem. Glutlawinen zerstören San Miguel Los Lotes und Teile von El Rodeo.',
        en: 'On 3 June the deadliest eruption in a long time. Glowing avalanches destroy San Miguel Los Lotes and parts of El Rodeo.',
      },
    },
    {
      from: 2026,
      text: {
        de: 'Die Ausbruchsphase, die 2002 begann, dauert an.',
        en: 'The eruptive phase that began in 2002 continues.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der 3. Juni 2018', en: '3 June 2018' },
    paragraphs: [
      {
        de: 'Am Morgen des 3. Juni 2018 begann der Fuego mit einer starken Explosion. Den ganzen Tag folgten weitere, und die Aschewolke stieg bis in rund 15 km Höhe. Zahlreiche Glutlawinen stürzten durch die Schluchten an mehreren Seiten des Bergs.',
        en: 'On the morning of 3 June 2018 Fuego began with a strong explosion. More followed all day, and the ash cloud rose to a height of about 15 km. Numerous glowing avalanches rushed down the ravines on several sides of the mountain.',
      },
      {
        de: 'Hoch an der Südostflanke hatte sich in einer alten Abbruchnische viel lockeres, heißes Material angesammelt. Nach einer Studie von 2023 brach es in mehreren Schüben ab. Die Glutlawinen folgten der Schlucht Las Lajas und flossen über 12 km weit.',
        en: 'High on the south-eastern flank, a lot of loose, hot material had piled up in an old collapse scar. According to a 2023 study, it broke away in several surges. The glowing avalanches followed the Las Lajas ravine and travelled more than 12 km.',
      },
      {
        de: 'Am Fuß der Schlucht trat die Lawine über die Ufer. Sie begrub das Dorf San Miguel Los Lotes unter heißer Asche und Gestein und traf Teile von El Rodeo und die Straße, die dort entlangführt.',
        en: 'At the foot of the ravine the avalanche spilled over its banks. It buried the village of San Miguel Los Lotes under hot ash and rock and struck parts of El Rodeo and the road running past.',
      },
      {
        de: 'Zwei Tage später unterbrachen neue Glutlawinen die Suche nach Überlebenden. Ab dem 6. Juni spülte starker Regen die lockere Asche in über 30 Schlammströmen die Täler hinab und zerstörte Brücken und Straßen. Mehr als 12.500 Menschen wurden in Sicherheit gebracht.',
        en: 'Two days later new glowing avalanches interrupted the search for survivors. From 6 June heavy rain washed the loose ash down the valleys in more than 30 mudflows, destroying bridges and roads. More than 12,500 people were evacuated.',
      },
    ],
    note: {
      de: 'Die Zahl der Opfer ist nicht sicher bekannt. Die Katastrophenschutzbehörde CONRED zählte bis zum 22. August 2018 169 bestätigte Tote und 256 Vermisste. Eine Studie von 2023 geht von mindestens 430 Toten aus.',
      en: 'The number of victims is not known for certain. The disaster agency CONRED counted 169 confirmed deaths and 256 missing people by 22 August 2018. A 2023 study puts the toll at at least 430 dead.',
    },
  },
  people: [
    {
      title: { de: 'Dörfer am Fuß des Vulkans', en: 'Villages at the foot of the volcano' },
      text: {
        de: 'Die meisten Opfer von 2018 starben in San Miguel Los Lotes und an der Straße bei El Rodeo, rund 10 km südöstlich des Gipfels. Beide liegen dort, wo die Schlucht Las Lajas aus dem Berg tritt.',
        en: 'Most of the victims of 2018 died in San Miguel Los Lotes and on the road near El Rodeo, about 10 km south-east of the summit. Both lie where the Las Lajas ravine leaves the mountain.',
      },
    },
    {
      title: { de: 'Asche auf den Feldern', en: 'Ash on the fields' },
      text: {
        de: 'Die Asche von 2018 traf auch viele Bauernfamilien. Nach Angaben des Landwirtschaftsministeriums waren allein im Bezirk Escuintla rund 5.900 Hektar Felder betroffen.',
        en: 'The ash of 2018 also hit many farming families. According to the agriculture ministry, about 5,900 hectares of fields were affected in the department of Escuintla alone.',
      },
    },
    {
      title: { de: 'Eine Stadt im Blick des Vulkans', en: 'A town in sight of the volcano' },
      text: {
        de: 'Antigua Guatemala, die alte Hauptstadt mit rund 40.000 Einwohnern, liegt in Sichtweite des Fuego. Bei starken Ausbrüchen fällt dort Asche.',
        en: 'Antigua Guatemala, the old capital with about 40,000 inhabitants, lies within sight of Fuego. During strong eruptions, ash falls there.',
      },
    },
  ],
  today: {
    asOf: '2026-12-21',
    paragraphs: [
      {
        de: 'Der Fuego bricht seit 2002 fast ununterbrochen aus. Meist explodiert er mehrmals in der Stunde, Asche steigt auf, und glühende Brocken rollen in die Schluchten. Das Global Volcanism Program führt die Ausbruchsphase als andauernd (Stand: November 2026).',
        en: 'Fuego has been erupting almost without pause since 2002. It usually explodes several times an hour, ash rises, and glowing lumps roll into the ravines. The Global Volcanism Program lists the eruptive phase as ongoing (as of November 2026).',
      },
      {
        de: 'Wann ein großer Ausbruch wie 2018 kommt, kann niemand vorhersagen. In der Regenzeit lösen Regenfälle in den Schluchten immer wieder Schlammströme aus.',
        en: 'No one can predict when a large eruption like that of 2018 will come. In the rainy season, rain repeatedly sets off mudflows in the ravines.',
      },
      {
        de: 'Das Institut INSIVUMEH überwacht den Fuego und veröffentlicht Berichte und Warnungen. Für den Katastrophenschutz ist die Behörde CONRED zuständig.',
        en: 'The institute INSIVUMEH monitors Fuego and publishes reports and warnings. The agency CONRED is responsible for disaster protection.',
      },
    ],
    monitoring: {
      label: {
        de: 'INSIVUMEH – Instituto Nacional de Sismología, Vulcanología, Meteorología e Hidrología (Guatemala)',
        en: 'INSIVUMEH – National Institute of Seismology, Volcanology, Meteorology and Hydrology (Guatemala)',
      },
      url: 'https://insivumeh.gob.gt/',
    },
  },
  visit: [
    {
      title: { de: 'Von Antigua aus', en: 'From Antigua' },
      text: {
        de: 'Von Antigua Guatemala aus sieht man den Fuego zusammen mit Acatenango und Agua. Bei klarem Wetter sind seine Aschewolken gut zu erkennen.',
        en: 'From Antigua Guatemala you can see Fuego together with Acatenango and Agua. In clear weather its ash clouds are easy to spot.',
      },
    },
    {
      title: { de: 'Nicht in die Schluchten', en: 'Stay out of the ravines' },
      text: {
        de: 'Glutlawinen und Schlammströme folgen den Schluchten am Berg, oft ohne lange Vorwarnung. Schluchten und Flussbetten am Vulkan meiden, besonders bei Regen.',
        en: 'Glowing avalanches and mudflows follow the ravines on the mountain, often without much warning. Avoid ravines and riverbeds on the volcano, especially in the rain.',
      },
    },
    {
      title: { de: 'Vorher informieren', en: 'Check before you go' },
      text: {
        de: 'Vor jedem Ausflug in die Nähe des Vulkans die Berichte von INSIVUMEH und die Hinweise von CONRED prüfen und Sperrungen beachten.',
        en: 'Before any trip near the volcano, check INSIVUMEH’s reports and CONRED’s advice, and respect any closures.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Ein Doppelvulkan', en: 'A double volcano' },
      text: {
        de: 'Fuego und Acatenango stehen so dicht beieinander, dass ihre Gipfel nur 3 km trennen. Der Acatenango ist älter, der Fuego ist der aktivere.',
        en: 'Fuego and Acatenango stand so close together that only 3 km separate their summits. Acatenango is older; Fuego is the more active.',
      },
    },
    {
      title: { de: 'Ein Abbruch bis zur Küste', en: 'A collapse that reached the coast' },
      text: {
        de: 'Als der ältere Berg Meseta zum Teil abbrach, entstand möglicherweise eine riesige Lawine aus Gestein. Ihre mutmaßlichen Ablagerungen reichen rund 50 km weit in die Küstenebene am Pazifik.',
        en: 'When the older Meseta mountain partly collapsed, it may have set off a huge avalanche of rock. Its probable deposits reach about 50 km into the coastal plain on the Pacific.',
      },
    },
    {
      title: { de: 'Der Name', en: 'The name' },
      text: {
        de: '„Fuego“ ist Spanisch und heißt „Feuer“. Der Name passt: Seit Beginn der Berichte 1524 ist der Vulkan immer wieder heftig ausgebrochen.',
        en: '“Fuego” is Spanish for “fire”. The name fits: since records began in 1524, the volcano has erupted violently again and again.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen Ketten von Vulkanen, wie der Vulkanbogen Mittelamerikas.',
        en: 'When one plate sinks beneath another, this is called subduction. Chains of volcanoes form above such zones, like the Central American volcanic arc.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'famous',
      title: { de: 'Was ist eine Glutlawine?', en: 'What is a glowing avalanche?' },
      text: {
        de: 'Eine Glutlawine, auch pyroklastischer Strom genannt, ist ein Gemisch aus heißem Gas, Asche und Gestein. Sie rast mit großer Geschwindigkeit die Hänge hinab und folgt dabei den Tälern.',
        en: 'A glowing avalanche, also called a pyroclastic flow, is a mixture of hot gas, ash and rock. It races down the slopes at great speed, following the valleys.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
    {
      section: 'today',
      title: { de: 'Wie man Vulkane überwacht', en: 'How volcanoes are monitored' },
      text: {
        de: 'Seismometer zeichnen Erdbeben und Explosionen im Berg auf, Kameras und Satelliten zeigen Asche und Wärme. Ändern sich die Werte, warnen die Fachleute die Behörden.',
        en: 'Seismometers record earthquakes and explosions inside the mountain, and cameras and satellites show ash and heat. When the readings change, scientists warn the authorities.',
      },
      topic: { de: 'Vulkanüberwachung', en: 'Volcano monitoring' },
    },
  ],
  sources: [
    {
      title: { de: 'Fuego (342090)', en: 'Fuego (342090)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=342090',
      role: 'volcano-data',
    },
    {
      title: { de: 'Report on Fuego (Guatemala) – August 2018', en: 'Report on Fuego (Guatemala) – August 2018' },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 43:8, 2018',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 43:8, 2018',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN201808-342090',
    },
    {
      title: { de: 'Report on Fuego (Guatemala) – März 2023', en: 'Report on Fuego (Guatemala) – March 2023' },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 48:3, 2023',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 48:3, 2023',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN202303-342090',
    },
    {
      title: {
        de: 'Unravelling the dynamics and hazards of the June 3rd, 2018, pyroclastic density currents at Fuego volcano (Guatemala)',
        en: 'Unravelling the dynamics and hazards of the June 3rd, 2018, pyroclastic density currents at Fuego volcano (Guatemala)',
      },
      publisher: {
        de: 'Charbonnier, S. J., Garin, F., Rodríguez, L. A. u. a., Journal of Volcanology and Geothermal Research 436, 107791, 2023',
        en: 'Charbonnier, S. J., Garin, F., Rodríguez, L. A. et al., Journal of Volcanology and Geothermal Research 436, 107791, 2023',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2023.107791',
    },
    {
      title: {
        de: 'June 3, 2018 Volcán de Fuego, Guatemala, Eruption: Global Rapid Post Disaster Damage Estimation (GRADE) Report',
        en: 'June 3, 2018 Volcán de Fuego, Guatemala, Eruption: Global Rapid Post Disaster Damage Estimation (GRADE) Report',
      },
      publisher: {
        de: 'Weltbank, Bericht AUS0000903, 2018',
        en: 'World Bank, report AUS0000903, 2018',
      },
      url: 'https://documents1.worldbank.org/curated/en/760221560927444567/txt/Volc%C3%A1n-de-Fuego-Guatemala-Eruption-Global-Rapid-Post-Disaster-Damage-Estimation-Grade-Report.txt',
    },
    {
      title: {
        de: 'M 7.4 – 33 km S of Champerico, Guatemala (7. November 2012), Tectonic Summary',
        en: 'M 7.4 – 33 km S of Champerico, Guatemala (7 November 2012), Tectonic Summary',
      },
      publisher: { de: 'U.S. Geological Survey', en: 'U.S. Geological Survey' },
      url: 'https://earthquake.usgs.gov/earthquakes/eventpage/usp000jv5f/executive',
    },
    FUEGO_IMAGE_SOURCE,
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
