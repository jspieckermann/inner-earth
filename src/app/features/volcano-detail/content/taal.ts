import { TAAL_IMAGE, TAAL_IMAGE_SOURCE } from './taal-image';
import { TAAL_MAP_GEO } from './taal-map';
import { luzonMap } from './luzon-plate-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Taal. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 19.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Todesopfer 1911 und 1965: Zahlen (1911 laut Presse nach PHIVOLCS 1.335; 1965 rund 200 nach Moore u. a. 1966) nur aus
 *   Zweitquellen bzw. einer Zusammenfassung bekannt → keine Zahlen, nur „Menschen starben“ (GMA nach PHIVOLCS).
 * - Zahl der Geflohenen 2020: belegt sind 148.987 Menschen in Notunterkünften am 21.1.2020 (DROMIC nach GVP) →
 *   „fast 150.000“; wie viele bei Verwandten unterkamen, ist nicht belegt.
 * - Ausbrüche 2026: nur Presse (PNA, 9.10.2026); ein GVP-Bericht zu 2026 lag nicht vor. Keine aktuelle Warnstufe genannt.
 * - Zuordnung des Taal zum Manilagraben: USGS OFR 2010-1083-M beschreibt die Subduktion der Sunda-Platte am
 *   Manilagraben unter Luzon allgemein; eine ausdrückliche Zuordnung des Taal liegt nicht im Volltext vor.
 * - Im Querschnitt bewusst kein „Meeresspiegel“: Das Wasser ist der Taalsee (Beschriftung „Seespiegel“).
 */
export const TAAL: VolcanoDetailContent = {
  id: 'taal',
  image: {
    ...TAAL_IMAGE,
    alt: {
      de: 'Blick von Tagaytay über den Taalsee auf die flache Vulkaninsel mit einem kleinen, spitzen Kegel. Dahinter ein einzelner Berg, vorne ein bewaldeter Hang',
      en: 'View from Tagaytay across Taal Lake to the low Volcano Island with a small pointed cone. A lone mountain stands behind, a forested slope in front',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Sunda-Platte am Manilagraben nach Osten unter die Insel Luzon abtaucht',
    en: 'Above the zone where the Sunda Plate sinks eastwards beneath the island of Luzon at the Manila Trench',
  },
  essentials: [
    {
      de: 'Der Taal liegt im Südwesten der Insel Luzon, rund 65 km südlich von Manila, der Hauptstadt der Philippinen.',
      en: 'Taal lies in the south-west of the island of Luzon, about 65 km south of Manila, the capital of the Philippines.',
    },
    {
      de: 'Er ist ein riesiger Kessel von 15 mal 20 km, eine Caldera. Den größten Teil füllt der Taalsee. Sein Spiegel liegt nur 3 m über dem Meer, und er ist bis zu 160 m tief.',
      en: 'It is a huge basin 15 by 20 km across, a caldera. Most of it is filled by Taal Lake. The lake’s surface lies only 3 m above the sea, and it is up to 160 m deep.',
    },
    {
      de: 'Alle beobachteten Ausbrüche kamen von der Vulkaninsel, einer 5 km breiten Insel mitten im See.',
      en: 'All observed eruptions have come from Volcano Island, a 5-km-wide island in the middle of the lake.',
    },
    {
      de: 'Der Taal gehört zu den aktivsten Vulkanen der Philippinen. Bodennahe Druckwolken aus Dampf und Asche haben bei mehreren Ausbrüchen viele Menschen getötet.',
      en: 'Taal is one of the most active volcanoes in the Philippines. Ground-hugging surge clouds of steam and ash have killed many people in several eruptions.',
    },
    {
      de: 'Beim Ausbruch im Januar 2020 waren zeitweise fast 150.000 Menschen in Notunterkünften.',
      en: 'During the eruption in January 2020, at one point almost 150,000 people were in emergency shelters.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Westlich von Luzon, unter dem Südchinesischen Meer, verläuft der Manilagraben, eine tiefe Rinne im Meeresboden. Dort taucht die Sunda-Platte nach Osten unter Luzon ab. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und das entstandene Magma steigt auf.',
        en: 'West of Luzon, beneath the South China Sea, runs the Manila Trench, a deep groove in the seafloor. There the Sunda Plate sinks eastwards beneath Luzon. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and the resulting magma rises.',
      },
      {
        de: 'Im Osten der Philippinen taucht zugleich die Philippinische-See-Platte nach Westen ab. Die Inseln liegen also zwischen zwei Abtauchzonen, die in entgegengesetzte Richtungen weisen.',
        en: 'In the east of the Philippines the Philippine Sea Plate sinks westwards at the same time. So the islands lie between two subduction zones that face in opposite directions.',
      },
      {
        de: 'Der Taal ist eine Caldera: ein großer Kessel, wie er entsteht, wenn bei gewaltigen Ausbrüchen die Decke über einer geleerten Magmakammer einbricht. Heute füllt der Taalsee den Kessel. Auf seinem Grund liegen mehrere Ausbruchsstellen unter Wasser. In der Mitte ragt die Vulkaninsel auf. Sie besteht aus kleinen, zusammengewachsenen Kegeln und flachen Ringen aus Asche.',
        en: 'Taal is a caldera: a large basin of the kind that forms when, in huge eruptions, the roof above an emptied magma chamber collapses. Today Taal Lake fills the basin. Several eruption sites lie underwater on its floor. Volcano Island rises in the middle. It is made of small cones that have grown together and flat rings of ash.',
      },
    ],
    map: luzonMap(TAAL_MAP_GEO, 'taal', {
      de: 'Westlich von Luzon taucht die Sunda-Platte am Manilagraben nach Osten ab, östlich der Inseln die Philippinische-See-Platte am Philippinengraben nach Westen (Linien mit Zacken). Der Taal liegt im Südwesten Luzons. Die Linie ohne Zacken quer über Luzon ist eine starke Vereinfachung des Plattenmodells: Dort gleiten Platten seitlich aneinander vorbei, in Wirklichkeit vor allem an der Philippinischen Verwerfung. Den Manilagraben zeichnet das Modell nur bis auf die Höhe Nordluzons; tatsächlich reicht er bis vor die Insel Mindoro, also auch westlich von Pinatubo und Taal.',
      en: 'West of Luzon the Sunda Plate sinks eastwards at the Manila Trench; east of the islands the Philippine Sea Plate sinks westwards at the Philippine Trench (lines with teeth). Taal lies in south-western Luzon. The line without teeth across Luzon is a strong simplification of the plate model: there plates slide past each other, in reality mainly along the Philippine Fault. The model draws the Manila Trench only as far south as northern Luzon; in reality it reaches to off the island of Mindoro, so it also runs west of Pinatubo and Taal.',
    }),
  },
  structure: crossSectionFromTemplate('caldera', {
    title: {
      de: 'Vereinfachter Querschnitt durch die Taal-Caldera von West nach Ost',
      en: 'Simplified cross-section through the Taal caldera from west to east',
    },
    seaLevel: 280 / 440,
    seaLabel: { de: 'Seespiegel', en: 'Lake level' },
    sides: {
      west: { de: 'West', en: 'West' },
      east: { de: 'Ost', en: 'East' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter der Caldera liegt Magma. Im Januar 2020 stieg es bis an die Oberfläche der Vulkaninsel: Aus Spalten an ihrer Nordflanke schossen Lavafontänen 500 m hoch.',
          en: 'Magma lies beneath the caldera. In January 2020 it rose to the surface of Volcano Island: lava fountains shot 500 m high from cracks on its north flank.',
        },
      },
      conduit: {
        text: {
          de: 'Durch den Schlot steigen Magma und heiße Gase zum Hauptkrater der Vulkaninsel auf.',
          en: 'Magma and hot gases rise through the conduit to the Main Crater of Volcano Island.',
        },
        shape: { d: 'M492 372C495 328 496 272 498 236L502 236C504 272 505 328 508 372Z', material: 'conduit' },
      },
      caldera: {
        label: { de: 'Taalsee', en: 'Taal Lake' },
        text: {
          de: 'Der See füllt den größten Teil der Caldera, eines Kessels von 15 mal 20 km. Er ist bis zu 160 m tief. Auf seinem Grund liegen weitere Ausbruchsstellen.',
          en: 'The lake fills most of the caldera, a basin 15 by 20 km across. It is up to 160 m deep. More eruption sites lie on its floor.',
        },
        marker: [640, 300],
      },
      wall: {
        label: { de: 'Calderarand', en: 'Caldera rim' },
        text: {
          de: 'Rings um den See steigt das Land zum Rand der Caldera an. Hier liegen Städte und Dörfer. Bei großen Ausbrüchen erreichten Druckwolken und Asche auch das Ufer.',
          en: 'All around the lake the land rises to the rim of the caldera. Towns and villages lie here. In large eruptions surge clouds and ash also reached the shore.',
        },
      },
    },
    extraParts: [
      {
        after: 'caldera',
        part: {
          id: 'volcano-island',
          label: { de: 'Vulkaninsel', en: 'Volcano Island' },
          text: {
            de: 'Die 5 km breite Insel im See ist der Ort aller beobachteten Ausbrüche. Sie besteht aus kleinen Kegeln und Ringen aus Asche. Die ganze Insel ist eine dauerhafte Gefahrenzone.',
            en: 'The 5-km-wide island in the lake is the site of all observed eruptions. It is made of small cones and rings of ash. The whole island is a permanent danger zone.',
          },
          shape: {
            d: 'M400 318L430 300L452 280L470 250L484 224L490 222L496 236L504 236L510 222L516 224L530 250L548 280L570 300L600 318Z',
            material: 'strata',
          },
          marker: [588, 252],
        },
      },
      {
        after: 'volcano-island',
        part: {
          id: 'main-crater',
          label: { de: 'Hauptkrater', en: 'Main Crater' },
          text: {
            de: 'Im Hauptkrater der Insel liegt ein Kratersee. Beim Ausbruch 2020 verschwand er, später füllte er sich wieder. Heiße Gase und Wasser steigen darin auf, und von hier gingen die meisten Ausbrüche der letzten Jahre aus.',
            en: 'A crater lake lies in the island’s Main Crater. It vanished in the 2020 eruption and later filled up again. Hot gases and water well up in it, and most eruptions of recent years started here.',
          },
          shape: { d: 'M493 229L496 236L504 236L507 229Z', material: 'water' },
          marker: [500, 186],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 1572,
      text: {
        de: 'Der erste bekannte Ausbruch aus geschichtlicher Zeit.',
        en: 'The first known eruption in historical times.',
      },
    },
    {
      from: 1749,
      text: {
        de: 'Ein starker Ausbruch auf der Vulkaninsel.',
        en: 'A strong eruption on Volcano Island.',
      },
    },
    {
      from: 1754,
      text: {
        de: 'Von Mai bis Dezember einer der größten bekannten Ausbrüche. Druckwolken töten Menschen, die Orte Taal, Lipa und Tanauan müssen an neue Stellen verlegt werden.',
        en: 'From May to December one of the largest known eruptions. Surge clouds kill people, and the towns of Taal, Lipa and Tanauan have to be moved to new sites.',
      },
    },
    {
      from: 1911,
      text: {
        de: 'Ende Januar fegt eine Druckwolke über die ganze Vulkaninsel bis ans Ufer. Viele Menschen sterben.',
        en: 'In late January a surge cloud sweeps across the whole of Volcano Island to the shore. Many people die.',
      },
    },
    {
      from: 1965,
      text: {
        de: 'Ende September reißt eine Explosion einen neuen Krater in die Südwestseite der Insel. Bodennahe Druckwolken rasen über den See bis nach Agoncillo am Ufer. Menschen sterben.',
        en: 'In late September an explosion blasts a new crater in the south-west side of the island. Ground-hugging surge clouds race across the lake as far as Agoncillo on the shore. People die.',
      },
    },
    {
      from: 1966,
      to: 1977,
      text: {
        de: 'Mehrere kleinere Ausbrüche an der Südwestseite der Insel.',
        en: 'Several smaller eruptions on the south-west side of the island.',
      },
    },
    {
      from: 2020,
      text: {
        de: 'Am 12. Januar beginnt ein heftiger Ausbruch. Die Aschesäule steigt bis 15 km hoch, Asche fällt bis Manila.',
        en: 'On 12 January a violent eruption begins. The ash column rises up to 15 km high, and ash falls as far as Manila.',
      },
    },
    {
      from: 2021,
      to: 2022,
      text: {
        de: 'Kleinere Ausbrüche im Juli 2021, von November 2021 bis April 2022 und im Oktober 2022.',
        en: 'Smaller eruptions in July 2021, from November 2021 to April 2022 and in October 2022.',
      },
    },
    {
      from: 2024,
      to: 2025,
      text: {
        de: 'Von April 2024 bis Dezember 2025 immer wieder kleine Ausbrüche im Hauptkrater.',
        en: 'Repeated small eruptions in the Main Crater from April 2024 to December 2025.',
      },
    },
    {
      from: 2026,
      text: {
        de: 'Kleine Ausbrüche im Hauptkrater, darunter am 8. Oktober mit einer dunkelgrauen Wolke bis 4.000 m Höhe.',
        en: 'Small eruptions in the Main Crater, among them on 8 October with a dark grey cloud up to 4,000 m high.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch vom Januar 2020', en: 'The eruption of January 2020' },
    paragraphs: [
      {
        de: 'Schon seit März 2019 bebte die Erde unter dem Taal immer wieder. Am 12. Januar 2020 um 13 Uhr begannen Dampfexplosionen im Hauptkrater. Am Abend stieg eine Säule aus Dampf, Gas und Asche 10 bis 15 km hoch, durchzuckt von vielen Blitzen.',
        en: 'Since March 2019 the ground beneath Taal had shaken again and again. At 1 pm on 12 January 2020 steam explosions began in the Main Crater. By evening a column of steam, gas and ash rose 10 to 15 km high, lit by frequent lightning.',
      },
      {
        de: 'Nasse Asche fiel bis nach Quezon City, 75 km nördlich. Der internationale Flughafen von Manila stellte den Betrieb ein, Hunderte Flüge fielen aus. In der Nacht zum 13. Januar trat Magma aus: Zuerst sprudelten schwache Lavafontänen, dann schoss Lava aus neuen Spalten an der Nordflanke 500 m hoch.',
        en: 'Wet ash fell as far as Quezon City, 75 km to the north. Manila’s international airport shut down, and hundreds of flights were cancelled. In the night to 13 January magma broke out: first weak lava fountains spurted, then lava shot 500 m high from new cracks on the north flank.',
      },
      {
        de: 'Im Umkreis von 14 km lebten rund 460.000 Menschen. Die Behörden räumten die Insel und die gefährdeten Orte am Ufer. Am 21. Januar waren fast 150.000 Menschen in Notunterkünften.',
        en: 'About 460,000 people lived within 14 km. The authorities cleared the island and the threatened places on the shore. On 21 January almost 150,000 people were in emergency shelters.',
      },
      {
        de: 'Der Ausbruch veränderte die Landschaft: Der Kratersee verschwand, und neue Krater entstanden. Messungen zeigten, dass die Caldera um rund 1 m breiter geworden war. In Orten am Ufer rissen Spalten im Boden auf.',
        en: 'The eruption changed the landscape: the crater lake vanished, and new craters formed. Measurements showed that the caldera had become about 1 m wider. Cracks opened in the ground in towns on the shore.',
      },
    ],
    note: {
      de: 'Wie viele Menschen insgesamt ihre Häuser verließen, ist nicht genau bekannt. Belegt ist die Zahl in den Notunterkünften: 148.987 am 21. Januar 2020.',
      en: 'How many people left their homes in total is not known exactly. The number in emergency shelters is documented: 148,987 on 21 January 2020.',
    },
  },
  people: [
    {
      title: { de: 'Städte auf Wanderschaft', en: 'Towns on the move' },
      text: {
        de: 'Nach dem Ausbruch von 1754 wurden die Orte Taal, Lipa und Tanauan aufgegeben und an anderer Stelle neu gegründet.',
        en: 'After the 1754 eruption the towns of Taal, Lipa and Tanauan were abandoned and re-founded elsewhere.',
      },
    },
    {
      title: { de: 'Die tödlichen Druckwolken', en: 'The deadly surge clouds' },
      text: {
        de: 'Am Taal trifft Magma oft auf das Wasser des Sees. Dann explodiert es heftig, und bodennahe Druckwolken aus Dampf, Asche und Gestein rasen über das Wasser. Nach PHIVOLCS waren sie die Ursache vieler Todesfälle in den Jahren 1754, 1911 und 1965.',
        en: 'At Taal, magma often meets the water of the lake. It then explodes violently, and ground-hugging surge clouds of steam, ash and rock race across the water. According to PHIVOLCS they caused many deaths in 1754, 1911 and 1965.',
      },
    },
    {
      title: { de: 'Smog aus dem Vulkan', en: 'Smog from the volcano' },
      text: {
        de: 'Der Taal gibt oft große Mengen Schwefeldioxid ab. Im August 2022 lag dichter vulkanischer Smog über dem Westteil der Caldera und schädigte Pflanzen. Selbst im 12 km entfernten Tagaytay roch es nach Schwefel.',
        en: 'Taal often releases large amounts of sulphur dioxide. In August 2022 dense volcanic smog hung over the western part of the caldera and damaged plants. Even in Tagaytay, 12 km away, people smelled sulphur.',
      },
    },
  ],
  today: {
    asOf: '2026-12-19',
    paragraphs: [
      {
        de: 'Der Taal ist unruhig. 2026 gab es kleine Ausbrüche im Hauptkrater, so am 8. Oktober 2026. Danach warnte PHIVOLCS vor leichtem Ascheregen in Orten am Südwestufer des Sees (Stand Dezember 2026).',
        en: 'Taal is restless. In 2026 there were small eruptions in the Main Crater, for example on 8 October 2026. Afterwards PHIVOLCS warned of light ashfall in towns on the south-west shore of the lake (as of December 2026).',
      },
      {
        de: 'Die ganze Vulkaninsel ist eine dauerhafte Gefahrenzone und darf nicht betreten werden.',
        en: 'The whole of Volcano Island is a permanent danger zone and must not be entered.',
      },
      {
        de: 'Das philippinische Institut für Vulkanologie und Seismologie (PHIVOLCS) überwacht den Taal und veröffentlicht die aktuelle Warnstufe.',
        en: 'The Philippine Institute of Volcanology and Seismology (PHIVOLCS) monitors Taal and publishes the current alert level.',
      },
    ],
    monitoring: {
      label: {
        de: 'PHIVOLCS – Philippinisches Institut für Vulkanologie und Seismologie',
        en: 'PHIVOLCS – Philippine Institute of Volcanology and Seismology',
      },
      url: 'https://www.phivolcs.dost.gov.ph/',
    },
  },
  visit: [
    {
      title: { de: 'Blick von Tagaytay', en: 'View from Tagaytay' },
      text: {
        de: 'Von der Stadt Tagaytay, rund 12 km nördlich des Hauptkraters, blickt man über den Taalsee auf die Vulkaninsel – wie auf dem Bild oben.',
        en: 'From the city of Tagaytay, about 12 km north of the Main Crater, you look across Taal Lake to Volcano Island – as in the picture above.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Nach dem philippinischen Wetterdienst ist es in dieser Gegend von etwa November bis April trocken; die meisten Niederschläge fallen von Juni bis September, in der Monsun- und Taifunzeit.',
        en: 'According to the Philippine weather service, this area is dry from about November to April; most rain falls from June to September, in the monsoon and typhoon season.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Die Vulkaninsel nicht betreten, auch nicht mit dem Boot. Vor dem Ausflug die Hinweise von PHIVOLCS prüfen, besonders zu Asche und vulkanischem Smog.',
        en: 'Do not set foot on Volcano Island, not even by boat. Check PHIVOLCS advice before the trip, especially on ash and volcanic smog.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Ein See fast auf Meereshöhe', en: 'A lake almost at sea level' },
      text: {
        de: 'Der Spiegel des Taalsees liegt nur 3 m über dem Meer, sein tiefster Punkt 160 m tiefer. Ein Teil seines Grunds liegt also unter dem Niveau des Meeres.',
        en: 'The surface of Taal Lake lies only 3 m above the sea, its deepest point 160 m lower. So part of its floor lies below the level of the sea.',
      },
    },
    {
      title: { de: 'Der Boden hebt sich', en: 'The ground rises' },
      text: {
        de: 'Nach dem Ausbruch 2020 hob sich der Boden im Südwesten der Caldera. Dort wich das Seeufer um rund 2,5 m zurück.',
        en: 'After the 2020 eruption the ground in the south-west of the caldera rose. There the lake water receded by about 2.5 m.',
      },
    },
    {
      title: { de: 'Über 30 Ausbrüche', en: 'More than 30 eruptions' },
      text: {
        de: 'Seit 1572 sind am Taal über 30 Ausbrüche bekannt. Alle kamen von der Vulkaninsel.',
        en: 'More than 30 eruptions of Taal are known since 1572. All of them came from Volcano Island.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen Ketten von Vulkanen. Luzon liegt sogar zwischen zwei solchen Zonen.',
        en: 'When one plate sinks beneath another, this is called subduction. Chains of volcanoes form above such zones. Luzon even lies between two of them.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist eine Caldera?', en: 'What is a caldera?' },
      text: {
        de: 'Eine Caldera ist ein großer Kessel. Sie entsteht, wenn sich bei einem gewaltigen Ausbruch die Magmakammer leert und der Vulkan darüber einbricht. Oft füllt sich der Kessel später mit Wasser, wie beim Taal.',
        en: 'A caldera is a large basin. It forms when a huge eruption empties the magma chamber and the volcano above it collapses. Often the basin later fills with water, as at Taal.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Wenn Magma auf Wasser trifft', en: 'When magma meets water' },
      text: {
        de: 'Trifft heißes Magma auf Wasser, verdampft das Wasser schlagartig. Die Explosionen zerreißen das Magma zu feiner Asche und können bodennahe Druckwolken auslösen. Solche Ausbrüche sind an Vulkanen in Seen besonders gefährlich.',
        en: 'When hot magma meets water, the water turns to steam in an instant. The explosions tear the magma into fine ash and can set off ground-hugging surge clouds. Such eruptions are especially dangerous at volcanoes in lakes.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Taal (273070)', en: 'Taal (273070)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=273070',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Report on Taal (Philippines) – Juni 2020',
        en: 'Report on Taal (Philippines) – June 2020',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 45:06, 2020',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 45:06, 2020',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN202006-273070',
    },
    {
      title: {
        de: '‘Base surge’ cause of death in Taal’s past eruptions — PHIVOLCS',
        en: '‘Base surge’ cause of death in Taal’s past eruptions — PHIVOLCS',
      },
      publisher: { de: 'GMA News, 14. Januar 2020', en: 'GMA News, 14 January 2020' },
      url: 'https://www.gmanetwork.com/news/scitech/science/722065/base-surge-cause-of-death-in-taal-s-past-eruptions-phivolcs/story',
    },
    {
      title: {
        de: 'Phivolcs warns of thin ashfall after Taal logs minor phreatomagmatic eruption',
        en: 'Phivolcs warns of thin ashfall after Taal logs minor phreatomagmatic eruption',
      },
      publisher: {
        de: 'Rocamora, J., Philippine News Agency, 9. Oktober 2026',
        en: 'Rocamora, J., Philippine News Agency, 9 October 2026',
      },
      url: 'https://www.pna.gov.ph/article/phivolcs-warns-of-thin-ashfall-after-taal-logs-minor-phreatomagmatic-eruption',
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
      title: { de: 'Climate of the Philippines', en: 'Climate of the Philippines' },
      publisher: {
        de: 'Philippine Atmospheric, Geophysical and Astronomical Services Administration (PAGASA)',
        en: 'Philippine Atmospheric, Geophysical and Astronomical Services Administration (PAGASA)',
      },
      url: 'https://www.pagasa.dost.gov.ph/information/climate-philippines',
    },
    {
      title: {
        de: 'PHIVOLCS – Vulkanberichte',
        en: 'PHIVOLCS – volcano reports',
      },
      publisher: {
        de: 'Philippine Institute of Volcanology and Seismology (PHIVOLCS), Philippinen',
        en: 'Philippine Institute of Volcanology and Seismology (PHIVOLCS), Philippines',
      },
      url: 'https://www.phivolcs.dost.gov.ph/',
    },
    TAAL_IMAGE_SOURCE,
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
  lastChecked: '2026-12-19',
};
