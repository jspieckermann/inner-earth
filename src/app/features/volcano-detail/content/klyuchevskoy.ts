import { KLYUCHEVSKOY_IMAGE, KLYUCHEVSKOY_IMAGE_SOURCE } from './klyuchevskoy-image';
import { KLYUCHEVSKOY_MAP_GEO } from './klyuchevskoy-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Kljutschewskaja Sopka. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 23.12.2026, geprüft von mr-blue am 23.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Höhe: Daten der App, GVP und Tokyo VAAC (Quellhöhe) 4.754 m; NASA und Shapiro u. a. 2017 „4.750 m“; ältere Angaben
 *   (GVP-Bericht 2004, NASA-Bildunterschrift 2010) 4.835 m, andere Quellen bis rund 4.850 m → im Text „rund 4.750 m“,
 *   im Steckbrief die GVP-Höhe, mit Herkunft; die Höhe in volcanoes.ts bleibt unverändert.
 * - „Höchster aktiver Vulkan Eurasiens/Asiens“ (Kurzbeschreibung in volcanoes.ts, Nachrichtenmeldungen): NASA belegt nur
 *   „höchster und aktivster der 29 aktiven Vulkane Kamtschatkas“ → der Text sagt nur das.
 * - Alter: NASA „vor rund 7.000 Jahren“, andere Angaben rund 6.000 Jahre → „vor rund 6.000 bis 7.000 Jahren“.
 * - Magmaförderung: „etwa 1 m³ pro Sekunde“ nur als Schätzung im langjährigen Mittel (Fedotov u. a. 1987 über Shapiro u. a.
 *   2017), vergleichbar mit dem Wachstum der ganzen Hawaii-Kette, nicht mit einem einzelnen Hawaii-Vulkan.
 * - Ursache der außergewöhnlichen Magmaproduktion (dicke Kruste der Hawaii-Emperor-Kette, Strömung um die Plattenecke,
 *   abgerissene Plattenteile) ist in der Forschung nicht abschließend geklärt → als Vermutung formuliert.
 * - Ausbruch 1994: Höhen der Aschesäule sind Schätzungen und Berichte (Global Volcanism Network: 10 km am 30. September,
 *   15–20 km am 1. Oktober; AVO: 35.000 ft, dann 60.000 ft) → als Spanne mit Herkunft.
 * - Stand 2025/2026: Ausbruch 2025 nur nach NASA (mit KVERT als Quelle) und Ausbruch August 2026 nach Tokyo VAAC und RBC
 *   (Quelle dort: KVERT); keine Warnstufe, Verweis auf KVERT.
 * - Abgleich mit der GVP-Beschreibung steht aus (GVP-Seite war nicht abrufbar): Gipfelkrater „rund 700 m breit“, Entfernung
 *   nach Kljutschi „rund 30 km“, erste schriftliche Beobachtung 1697/98.
 * - Abgleich des Stands August 2026 mit KVERT steht aus: Ausbruch ab 15. August, Einsturz der Kraterwand am 16. August,
 *   Ausklingen bis Ende August nach RBC (zitiert KVERT) und Tokyo VAAC; keine Warnstufe.
 */
export const KLYUCHEVSKOY: VolcanoDetailContent = {
  id: 'klyuchevskoy',
  image: {
    ...KLYUCHEVSKOY_IMAGE,
    alt: {
      de: 'Die Kljutschewskaja Sopka mit ihrem fast ebenmäßigen, dunklen Kegel. Aus dem Gipfel steigt eine Aschewolke auf. Im Vordergrund stehen eine kleine Holzhütte und Geröll, links liegt ein Schneefeld',
      en: 'Klyuchevskoy with its almost symmetrical dark cone. An ash cloud rises from the summit. A small wooden hut and rubble stand in the foreground, with a snow patch on the left',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Pazifische Platte nach Nordwesten unter Kamtschatka abtaucht, nahe dem Nordende des Kamtschatka-Grabens',
    en: 'Above the zone where the Pacific Plate sinks north-westwards beneath Kamchatka, near the northern end of the Kamchatka Trench',
  },
  essentials: [
    {
      de: 'Die Kljutschewskaja Sopka ist rund 4.750 m hoch. Das Global Volcanism Program führt 4.754 m, ältere Angaben reichen bis 4.835 m, auch weil Ausbrüche den Gipfel immer wieder umformen. Sie ist der höchste und aktivste der 29 aktiven Vulkane Kamtschatkas.',
      en: 'Klyuchevskoy is about 4,750 m high. The Global Volcanism Program gives 4,754 m, older figures go up to 4,835 m, also because eruptions keep reshaping the summit. It is the highest and most active of the 29 active volcanoes of Kamchatka.',
    },
    {
      de: 'Der Kegel ist vor rund 6.000 bis 7.000 Jahren entstanden (NASA: rund 7.000). Nach Schätzungen fördert der Vulkan im langjährigen Mittel etwa 1 m³ Gestein pro Sekunde, vergleichbar mit dem Wachstum der ganzen Hawaii-Kette.',
      en: 'The cone formed about 6,000 to 7,000 years ago (NASA: about 7,000). According to estimates the volcano produces about 1 m³ of rock per second on long-term average, comparable with the growth of the whole Hawaiian chain.',
    },
    {
      de: 'Er steht über dem Rand der abgetauchten Pazifischen Platte, etwa 200 km landeinwärts von der Stelle, an der der Kamtschatka-Graben in den Aleutengraben übergeht.',
      en: 'It stands above the edge of the sunken Pacific Plate, about 200 km inland from where the Kamchatka Trench turns into the Aleutian Trench.',
    },
    {
      de: 'Er ist der höchste von 13 großen Vulkanen der Kljutschewskaja-Gruppe. Zu ihr gehören auch Besymjanny und Tolbatschik, die in den letzten Jahrzehnten sehr aktiv waren.',
      en: 'It is the highest of 13 large volcanoes in the Klyuchevskoy group. Bezymianny and Tolbachik, which were very active in recent decades, belong to it too.',
    },
    {
      de: 'Zuletzt brach er im August 2026 aus. Auch 2025 war er über Monate aktiv, mit Lava und Asche bis in rund 9 km Höhe.',
      en: 'It last erupted in August 2026. It was also active for months in 2025, with lava and ash up to about 9 km high.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Vor der Ostküste Kamtschatkas verläuft ein Tiefseegraben. Dort taucht die Pazifische Platte nach Nordwesten ab, ein Stück sehr alten Meeresbodens, mit etwa 8 cm im Jahr. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und Magma steigt auf.',
        en: 'A deep-sea trench runs off the east coast of Kamchatka. There the Pacific Plate, a slab of very old seafloor, sinks north-westwards by about 8 cm a year. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and magma rises.',
      },
      {
        de: 'Am Nordende dieses Grabens biegt die Plattengrenze in einer scharfen Ecke nach Osten in den Aleutengraben ab. Die Kljutschewskaja Sopka steht nicht am Graben selbst, sondern etwa 200 km landeinwärts über dem Rand der abgetauchten Platte. Die Pazifische Platte trägt auch die Hawaii-Emperor-Kette, eine lange Reihe alter Unterwasservulkane. Sie taucht an dieser Ecke mit ab.',
        en: 'At the northern end of this trench the plate boundary turns in a sharp corner eastwards into the Aleutian Trench. Klyuchevskoy does not stand at the trench itself but about 200 km inland, above the edge of the sunken plate. The Pacific Plate also carries the Hawaiian–Emperor chain, a long row of old undersea volcanoes. It sinks along with the plate at this corner.',
      },
      {
        de: 'Forschende vermuten, dass die dicke Kruste dieser Kette viel Wasser in die Tiefe bringt und deshalb hier so viel Magma entsteht. Nach anderen Deutungen spielen auch die Strömung des Gesteins um die Plattenecke und abgerissene Teile der Platte eine Rolle. Abschließend geklärt ist das nicht. Sicher ist: Die Kljutschewskaja Sopka fördert viel mehr Magma als die meisten Vulkane an Subduktionszonen.',
        en: 'Researchers suspect that the thick crust of this chain carries a lot of water down, which is why so much magma forms here. Other explanations also point to the flow of rock around the plate corner and to torn-off pieces of the plate. This is not settled. What is certain is that Klyuchevskoy produces far more magma than most volcanoes at subduction zones.',
      },
    ],
    map: {
      geo: KLYUCHEVSKOY_MAP_GEO,
      volcanoes: [
        {
          id: 'klyuchevskoy',
          name: { de: 'Kljutschewskaja Sopka', en: 'Klyuchevskoy' },
          main: true,
          labelOffset: [14, -6],
        },
        { id: 'bezymianny', name: { de: 'Besymjanny', en: 'Bezymianny' }, labelOffset: [12, 14] },
        {
          id: 'tolbachik',
          name: { de: 'Tolbatschik', en: 'Tolbachik' },
          labelOffset: [-10, 10],
          labelAnchor: 'end',
        },
        { id: 'sheveluch', name: { de: 'Schiwelutsch', en: 'Sheveluch' }, labelOffset: [10, 4] },
        { id: 'kizimen', name: { de: 'Kisimen', en: 'Kizimen' }, labelOffset: [10, 4] },
      ],
      motion: {
        from: [610, 424],
        to: [567, 402],
        label: {
          x: 630,
          y: 448,
          text: { de: 'Plattenbewegung', en: 'Plate motion' },
          tone: 'plate',
          anchor: 'end',
          small: true,
        },
      },
      labels: [
        { x: 24, y: 40, text: { de: 'Ochotskische Platte', en: 'Okhotsk Plate' }, tone: 'plate' },
        { x: 40, y: 400, text: { de: 'Kamtschatka', en: 'Kamchatka' }, tone: 'land' },
        {
          x: 630,
          y: 80,
          text: { de: 'Nordamerikanische Platte', en: 'North American Plate' },
          tone: 'plate',
          anchor: 'end',
          small: true,
        },
        { x: 520, y: 150, text: { de: 'Beringsee', en: 'Bering Sea' }, tone: 'muted' },
        {
          x: 468,
          y: 345,
          text: { de: 'Kamtschatka-Graben', en: 'Kamchatka Trench' },
          tone: 'plate',
          anchor: 'end',
          small: true,
        },
        {
          x: 630,
          y: 472,
          text: { de: 'Pazifische Platte', en: 'Pacific Plate' },
          tone: 'plate',
          anchor: 'end',
        },
      ],
      caption: {
        de: 'Vor Kamtschatka taucht die Pazifische Platte nach Nordwesten ab (Linie mit Zacken, Kamtschatka-Graben). Die Kljutschewskaja Sopka, Besymjanny und Tolbatschik gehören zur Kljutschewskaja-Gruppe im Inneren der Halbinsel. Schiwelutsch und Kisimen sind eigenständige Nachbarn. Die Linien ohne Zacken sind weitere Grenzen des Plattenmodells: rechts unten der Übergang zum Aleutengraben, rechts oben die Grenze zur Nordamerikanischen Platte. Dort vereinfacht das Plattenmodell stark. Kamen und Uschkowski, nur 5 bis 10 km vom Vulkan entfernt, fehlen, damit sich die Marker nicht drängen.',
        en: 'Off Kamchatka the Pacific Plate sinks north-westwards (line with teeth, Kamchatka Trench). Klyuchevskoy, Bezymianny and Tolbachik belong to the Klyuchevskoy group in the interior of the peninsula. Sheveluch and Kizimen are separate neighbours. The lines without teeth are further boundaries of the plate model: at the bottom right the transition to the Aleutian Trench, at the top right the boundary with the North American Plate. The plate model simplifies strongly there. Kamen and Ushkovsky, only 5 to 10 km from the volcano, are left out so the markers do not crowd.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch die Kljutschewskaja Sopka von Nordwest nach Südost',
      en: 'Cross-section through Klyuchevskoy from north-west to south-east',
    },
    height: 1.1,
    craterWidth: 0.8,
    seaLevel: 'none',
    sides: {
      west: { de: 'Nordwest · Erman-Gletscher', en: 'North-west · Erman Glacier' },
      east: { de: 'Südost', en: 'South-east' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter dem Vulkan sammelt sich Magma, das zu dunklem Basalt oder basaltischem Andesit erstarrt. Seit Jahrtausenden speist es den Kegel, und nach Schätzungen fließt hier im Mittel rund 1 m³ pro Sekunde nach, ungewöhnlich viel.',
          en: 'Magma collects beneath the volcano and hardens into dark basalt or basaltic andesite. For thousands of years it has fed the cone, and by estimate about 1 m³ per second flows in on average, an unusually large amount.',
        },
      },
      conduit: {
        text: {
          de: 'Durch den Schlot steigt das Magma zum Gipfel auf. Meist tritt es dort aus. Manchmal bahnt es sich aber einen Weg zur Flanke und bricht dort aus, wie zuletzt 2021.',
          en: 'Magma rises to the summit through the conduit. Mostly it emerges there. Sometimes it forces a way to the flank and erupts there, as it did most recently in 2021.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Der Gipfelkrater ist rund 700 m breit. Bei vielen Ausbrüchen springen hier Lavafontänen auf, und Asche steigt auf. Jeder Ausbruch formt den Krater um. Deshalb ändert sich auch die Höhe des Gipfels.',
          en: 'The summit crater is about 700 m wide. In many eruptions lava fountains leap up here and ash rises. Every eruption reshapes the crater. That is why the height of the summit changes too.',
        },
        marker: [480, 24],
      },
      layers: {
        text: {
          de: 'Der Kegel ist aus unzähligen Lagen von Lava und Asche gewachsen.',
          en: 'The cone has grown from countless layers of lava and ash.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'glaciers',
          label: { de: 'Gletscher', en: 'Glaciers' },
          text: {
            de: 'Gletscher bedecken die oberen Hänge. Der größte, der Erman-Gletscher, ist seit 1945 gewachsen, von 1949 bis 2015 um rund 5 km² und mit seiner Spitze um mehr als 3 km. Fließt Lava aufs Eis, schmilzt es, und es entstehen Schlammströme.',
            en: 'Glaciers cover the upper slopes. The largest, the Erman Glacier, has grown since 1945, by about 5 km² from 1949 to 2015, and its front has advanced by more than 3 km. When lava flows onto the ice, it melts and mudflows form.',
          },
          shape: {
            d: 'M380 140.7L410 99.8L440 55.8L446 50L446 41L440 46.8L410 90.8L380 131.7Z M580 140.7L550 99.8L520 55.8L514 50L514 41L520 46.8L550 90.8L580 131.7Z',
            material: 'ice',
          },
          marker: [394, 108],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'flank-vent',
          label: { de: 'Nebenkrater an der Flanke', en: 'Flank vent' },
          text: {
            de: 'Neben dem Gipfel öffnen sich immer wieder Schlote an den Hängen. Im Februar 2021 entstand so an der Nordwestflanke, in rund 2.850 m Höhe nahe dem Erman-Gletscher, ein neuer Schlackenkegel. Seine Lava floss auf das Eis, und Schlammströme folgten.',
            en: 'Besides the summit, vents open again and again on the slopes. In February 2021 a new cinder cone formed this way on the north-western flank, at about 2,850 m near the Erman Glacier. Its lava flowed onto the ice, and mudflows followed.',
          },
          shape: {
            d: 'M306 219.5L330 170L350 177.5Z M250 246.3L300 220.2L306 213.5L306 219.5L300 225.2L250 251.3Z',
            material: 'lava',
          },
          marker: [330, 148],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -4500,
      approximate: true,
      text: {
        de: 'Vor 6.000 bis 7.000 Jahren beginnt der heutige Kegel zu wachsen.',
        en: '6,000 to 7,000 years ago the present cone begins to grow.',
      },
    },
    {
      from: 1697,
      to: 1698,
      text: {
        de: 'Der erste Ausbruch, über den es schriftliche Beobachtungen gibt. Danach ist der Vulkan fast ständig aktiv.',
        en: 'The first eruption for which written observations exist. Afterwards the volcano is almost constantly active.',
      },
    },
    {
      from: 1994,
      text: {
        de: 'Von Ende September bis Anfang Oktober bricht der Vulkan so stark aus, dass der Flugverkehr im Nordpazifik rund 60 Stunden lang gestört ist.',
        en: 'From late September to early October the volcano erupts so strongly that air traffic over the North Pacific is disrupted for about 60 hours.',
      },
    },
    {
      from: 2013,
      text: {
        de: 'Ab dem 15. August bricht der Vulkan aus. Im Oktober fließen Lavaströme über die Nord- und die Westflanke, und Asche steigt bis in 7,5 bis 10 km Höhe.',
        en: 'The volcano erupts from 15 August. In October lava flows run down the northern and western flanks, and ash rises to 7.5 to 10 km.',
      },
    },
    {
      from: 2021,
      text: {
        de: 'Im Februar öffnet sich an der Nordwestflanke ein neuer Schlot, und ein Schlackenkegel wächst. Die Lava dringt in den Erman-Gletscher ein.',
        en: 'In February a new vent opens on the north-western flank and a cinder cone grows. The lava intrudes into the Erman Glacier.',
      },
    },
    {
      from: 2025,
      text: {
        de: 'Ab April zeigen Satelliten immer mehr heiße Stellen. Im Sommer gibt es anhaltende Explosionen und Lavafontänen, Ende Juli einen neuen Lavastrom an der Westflanke. Im August steigt Asche bis rund 9 km hoch.',
        en: 'From April satellites show more and more hot spots. In summer there are sustained explosions and lava fountains, and at the end of July a new lava flow on the western slope. In August ash rises to about 9 km.',
      },
    },
    {
      from: 2026,
      text: {
        de: 'Am 15. August beginnt ein Ausbruch, wie KVERT meldet. Am 16. August bricht ein Teil der Kraterwand ein, und Asche steigt bis rund 9 km Höhe und zieht nach Osten. Bis Ende August lässt der Ausbruch nach. Es ist der bislang letzte Ausbruch.',
        en: 'An eruption begins on 15 August, as KVERT reports. On 16 August part of the crater wall collapses, and ash rises to about 9 km and drifts east. By the end of August the eruption wanes. It is the most recent eruption so far.',
      },
    },
  ],
  famousEruption: {
    title: {
      de: 'Der Ausbruch vom 30. September bis 2. Oktober 1994',
      en: 'The eruption of 30 September to 2 October 1994',
    },
    paragraphs: [
      {
        de: 'Seit dem 8. September 1994 brach der Gipfelkrater leicht aus. Mitte September schossen Lavafontänen 300 bis 500 m hoch, bis zum 23. September wuchsen sie auf 500 bis 700 m. Am 30. September stieg die Asche rund 3 km über den Krater, die Säule erreichte nach Schätzungen etwa 10 km Höhe.',
        en: 'From 8 September 1994 the summit crater erupted mildly. In mid-September lava fountains shot 300 to 500 m high, and by 23 September they had grown to 500 to 700 m. On 30 September the ash rose about 3 km above the crater, and the column reached an estimated 10 km.',
      },
      {
        de: 'Am 1. Oktober ab 6 Uhr wurde der Ausbruch zum Paroxysmus: Lavafontänen schossen bis 900 m über den Kraterrand, einzelne Lavafetzen nach Berichten bis 4.500 m, die Aschesäule erreichte Berichten zufolge 15 bis 20 km Höhe. Lava floss aus zwei Schloten, etwa 200 m unter dem Rand, bis in 2.800 m Höhe an der Nordwest- und der Südwestflanke. Wo sie auf einen Gletscher traf, schossen Dampfwolken über 1 km hoch auf. Schon am 30. September waren Schlammströme die Nordflanke hinabgelaufen. Ab 4. Oktober stieg nur noch Dampf auf.',
        en: 'From 6 a.m. on 1 October the eruption became paroxysmal: lava fountains shot up to 900 m above the crater rim, with single lava fragments reaching 4,500 m according to reports, and the ash column reached 15 to 20 km according to reports. Lava flowed from two vents about 200 m below the rim, down to 2,800 m on the north-western and south-western flanks. Where it met a glacier, steam clouds shot more than 1 km high. Mudflows had already run down the northern flank on 30 September. From 4 October only steam rose.',
      },
      {
        de: 'Die Asche trieb nach Südosten, bis rund 1.000 km weit. Sie lag über dem Nordpazifik, wo etwa 70 Flüge am Tag mit rund 10.000 Fluggästen unterwegs sind. Das Kamchatkan Volcanic Eruption Response Team rief am 30. September um 9:30 Uhr UTC das Alaska Volcano Observatory an. Das gab die Warnung an die Flugsicherung weiter, die die Flugzeuge um die Wolke herumleitete. Etwa 60 Stunden lang war der Luftverkehr gestört, die Störung blieb aber gering.',
        en: 'The ash drifted south-east as far as about 1,000 km. It lay over the North Pacific, where about 70 flights a day with some 10,000 passengers are under way. At 9:30 UTC on 30 September the Kamchatkan Volcanic Eruption Response Team phoned the Alaska Volcano Observatory. The observatory passed the warning on to air traffic control, which rerouted the aircraft around the cloud. Air traffic was disrupted for about 60 hours, but the disruption stayed small.',
      },
    ],
    note: {
      de: 'Die Höhen der Aschesäule sind Schätzungen und Berichte. Laut Faktenblatt des AVO meldete KVERT zuerst rund 35.000 Fuß (10,7 km), später erreichte die Säule 60.000 Fuß (18 km).',
      en: 'The heights of the ash column are estimates and reports. According to the AVO fact sheet, KVERT first reported about 35,000 ft (10.7 km); later the column reached 60,000 ft (18 km).',
    },
  },
  people: [
    {
      title: { de: 'Ein Vulkan vor der Haustür', en: 'A volcano on the doorstep' },
      text: {
        de: 'In der Nähe liegen nur wenige kleine Orte, darunter Kljutschi rund 30 km nördlich und Koserewsk. Asche fiel dort schon oft. Im Februar 2021 liefen Schlammströme von der Flankeneruption durch das Tal des Flusses Krutenkaja in Richtung Kljutschi.',
        en: 'Only a few small settlements lie nearby, among them Klyuchi about 30 km to the north and Kozyrevsk. Ash has often fallen there. In February 2021 mudflows from the flank eruption ran through the valley of the Krutenkaya River towards Klyuchi.',
      },
    },
    {
      title: { de: 'Luftverkehr im Nordpazifik', en: 'Air traffic over the North Pacific' },
      text: {
        de: 'Die Wolken des Vulkans ziehen oft nach Osten, über Flugrouten zwischen Asien und Nordamerika. 1994 leitete die Flugsicherung Flugzeuge um. 2025 galt mehrmals die höchste Warnstufe für die Luftfahrt, und Fluggesellschaften strichen Flüge nach Nome, Kotzebue und Utqiaġvik.',
        en: 'The volcano’s clouds often drift east, across flight routes between Asia and North America. In 1994 air traffic control rerouted aircraft. In 2025 the highest aviation warning level applied several times, and airlines cancelled flights to Nome, Kotzebue and Utqiaġvik.',
      },
    },
    {
      title: { de: 'Ein Labor für die Forschung', en: 'A laboratory for research' },
      text: {
        de: 'Weil hier so viel Magma aufsteigt, ist die Gruppe ein Ziel der Forschung. Mit Messgeräten für Erdbeben wollen Seismologen verstehen, woher das Magma kommt und ob die Vulkane der Gruppe aus getrennten Quellen oder aus einem gemeinsamen System gespeist werden.',
        en: 'Because so much magma rises here, the group is a target of research. With earthquake instruments, seismologists want to understand where the magma comes from and whether the volcanoes of the group are fed from separate sources or from one connected system.',
      },
    },
  ],
  today: {
    asOf: '2026-12-23',
    paragraphs: [
      {
        de: 'Die Kljutschewskaja Sopka bricht in kurzen Abständen aus, meist mit Lavafontänen und Asche am Gipfelkrater, zuletzt im August 2026. Das Vulkanasche-Beratungszentrum Tokio stützte seine Meldung vom August 2026 auf Angaben von KVERT und auf Satellitendaten.',
        en: 'Klyuchevskoy erupts at short intervals, usually with lava fountains and ash at the summit crater, most recently in August 2026. The Tokyo Volcanic Ash Advisory Centre based its August 2026 report on information from KVERT and on satellite data.',
      },
      {
        de: 'Wann und wie stark er wieder ausbricht, kann niemand vorhersagen. Warnstufen für Luftfahrt und Bevölkerung ändern sich schnell und stehen deshalb hier nicht. Aktuelle Meldungen gibt das Kamchatkan Volcanic Eruption Response Team (KVERT) heraus.',
        en: 'No one can predict when or how strongly it will erupt again. Warning levels for aviation and the public change quickly and are therefore not given here. The Kamchatkan Volcanic Eruption Response Team (KVERT) publishes current reports.',
      },
      {
        de: 'KVERT gehört zum Institut für Vulkanologie und Seismologie der Russischen Akademie der Wissenschaften (Fernöstliche Abteilung). Es überwacht die Vulkane Kamtschatkas und warnt die Luftfahrt.',
        en: 'KVERT is part of the Institute of Volcanology and Seismology of the Russian Academy of Sciences (Far Eastern Branch). It monitors the volcanoes of Kamchatka and warns aviation.',
      },
    ],
    monitoring: {
      label: {
        de: 'KVERT – Kamchatkan Volcanic Eruption Response Team (Russland)',
        en: 'KVERT – Kamchatkan Volcanic Eruption Response Team (Russia)',
      },
      url: 'https://www.kscnet.ru/ivs/kvert/',
    },
  },
  visit: [
    {
      title: { de: 'Abgelegen auf Kamtschatka', en: 'Remote, on Kamchatka' },
      text: {
        de: 'Der Vulkan liegt im Inneren der Halbinsel Kamtschatka, weit von der Küste entfernt. Der Weg dorthin ist weit, und der Berg ist ein Hochgebirge mit aktivem Krater.',
        en: 'The volcano lies in the interior of the Kamchatka Peninsula, far from the coast. The way there is long, and the mountain is high terrain with an active crater.',
      },
    },
    {
      title: { de: 'Wenn der Vulkan unruhig wird', en: 'When the volcano stirs' },
      text: {
        de: 'Bei Ausbrüchen drohen Lava, Aschefall und Schlammströme in den Flusstälern. Vor einer Reise die Berichte von KVERT prüfen und sich bei örtlichen Fachleuten erkundigen.',
        en: 'During eruptions lava, ashfall and mudflows in the river valleys are a threat. Before a trip, check the KVERT reports and ask local experts.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Der Gipfel liegt rund 4.750 m hoch, und die Hänge sind von Gletschern und Eis bedeckt. Eine Besteigung gehört in die Hände erfahrener Bergführer.',
        en: 'The summit is about 4,750 m high, and the slopes are covered with glaciers and ice. A climb belongs in the hands of experienced mountain guides.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Magma in Hawaii-Mengen', en: 'Magma in Hawaiian amounts' },
      text: {
        de: 'Nach Schätzungen fördert die Kljutschewskaja Sopka im langjährigen Mittel etwa 1 m³ Gestein pro Sekunde. Das ist für einen Vulkan an einer Subduktionszone sehr viel und vergleichbar mit dem Wachstum der ganzen Hawaii-Kette.',
        en: 'According to estimates Klyuchevskoy produces about 1 m³ of rock per second on long-term average. For a subduction-zone volcano that is a great deal, and comparable with the growth of the whole Hawaiian chain.',
      },
    },
    {
      title: { de: 'Eis wächst trotz Feuer', en: 'Ice grows despite fire' },
      text: {
        de: 'Der Erman-Gletscher am Vulkan wächst seit 1945. Seine Spitze rückte im Tal des Flusses Suchaja zwischen 1949 und 2015 um rund 3.700 m vor. Nach Ansicht der Forschenden hilft das Zusammenspiel von Vulkanismus und Vereisung den Gletschern.',
        en: 'The Erman Glacier on the volcano has been growing since 1945. Its front advanced about 3,700 m in the valley of the Sukhaya River between 1949 and 2015. In the researchers’ view, the interplay of volcanism and glaciation helps the glaciers.',
      },
    },
    {
      title: { de: 'Ein Berg unter 13', en: 'One mountain among 13' },
      text: {
        de: 'Die Kljutschewskaja-Gruppe besteht aus 13 großen Vulkanen auf engem Raum. Besymjanny liegt nur rund 10 km von der Kljutschewskaja Sopka entfernt, Tolbatschik etwa 32 km.',
        en: 'The Klyuchevskoy group consists of 13 large volcanoes in a small area. Bezymianny lies only about 10 km from Klyuchevskoy, Tolbachik about 32 km.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen Ketten von Vulkanen. An der Ecke der Gräben auf Kamtschatka entsteht ungewöhnlich viel Magma; warum, erforschen Fachleute noch.',
        en: 'When one plate sinks beneath another, this is called subduction. Chains of volcanoes form above such zones. At the corner of the trenches on Kamchatka an unusually large amount of magma forms; why is still being researched.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Wenn Lava auf Eis trifft', en: 'When lava meets ice' },
      text: {
        de: 'Fließt Lava auf einen Gletscher, schmilzt das Eis. Das Wasser reißt Asche und Geröll mit und wird zu einem Schlammstrom, einem Lahar. Er kann Täler weit unterhalb des Vulkans erreichen.',
        en: 'When lava flows onto a glacier, the ice melts. The water sweeps ash and rubble along and becomes a mudflow, a lahar. It can reach valleys far below the volcano.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
    {
      section: 'famous',
      title: { de: 'Asche und Flugzeuge', en: 'Ash and aircraft' },
      text: {
        de: 'Vulkanasche besteht aus winzigen Gesteinssplittern. Sie kann Flugzeugtriebwerke schädigen. Deshalb melden Überwachungsstellen Aschewolken an die Flugsicherung, die dann Flüge umleitet.',
        en: 'Volcanic ash consists of tiny rock splinters. It can damage aircraft engines. That is why monitoring agencies report ash clouds to air traffic control, which then reroutes flights.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
    {
      section: 'today',
      title: { de: 'Wie man Vulkane überwacht', en: 'How volcanoes are monitored' },
      text: {
        de: 'Seismometer zeichnen Erdbeben im Berg auf, Satelliten erfassen heiße Stellen und Aschewolken. Ändern sich die Werte, warnen die Fachleute die Behörden und die Luftfahrt.',
        en: 'Seismometers record earthquakes inside the mountain, and satellites detect hot spots and ash clouds. When the readings change, scientists warn the authorities and aviation.',
      },
      topic: { de: 'Vulkanüberwachung', en: 'Volcano monitoring' },
    },
  ],
  sources: [
    {
      title: { de: 'Klyuchevskoy (300260)', en: 'Klyuchevskoy (300260)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=300260',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'KVERT – Kamchatkan Volcanic Eruption Response Team',
        en: 'KVERT – Kamchatkan Volcanic Eruption Response Team',
      },
      publisher: {
        de: 'Institute of Volcanology and Seismology, Far Eastern Branch, Russian Academy of Sciences',
        en: 'Institute of Volcanology and Seismology, Far Eastern Branch, Russian Academy of Sciences',
      },
      url: 'https://www.kscnet.ru/ivs/kvert/',
    },
    {
      title: {
        de: 'Volcanic Ash Advisory Text: Klyuchevskoy, 2026/10, 17. August 2026',
        en: 'Volcanic Ash Advisory Text: Klyuchevskoy, 2026/10, 17 August 2026',
      },
      publisher: {
        de: 'Tokyo Volcanic Ash Advisory Center, Japan Meteorological Agency',
        en: 'Tokyo Volcanic Ash Advisory Center, Japan Meteorological Agency',
      },
      url: 'https://www.data.jma.go.jp/vaac/data/TextData/2026/20260817_30026000_0010_Text.html',
    },
    {
      title: {
        de: 'Ash Streams from Klyuchevskaya Sopka',
        en: 'Ash Streams from Klyuchevskaya Sopka',
      },
      publisher: {
        de: 'NASA Earth Observatory, 15. August 2025 (Stand 12. Juni 2026)',
        en: 'NASA Earth Observatory, 15 August 2025 (updated 12 June 2026)',
      },
      url: 'https://science.nasa.gov/earth/earth-observatory/ash-streams-from-klyuchevskaya-sopka-154670',
    },
    {
      title: { de: 'Klyuchevskaya Erupts', en: 'Klyuchevskaya Erupts' },
      publisher: {
        de: 'NASA Earth Observatory, 25. Oktober 2013',
        en: 'NASA Earth Observatory, 25 October 2013',
      },
      url: 'https://science.nasa.gov/earth/earth-observatory/klyuchevskaya-erupts-82227',
    },
    {
      title: {
        de: 'Understanding Kamchatka’s Extraordinary Volcano Cluster',
        en: 'Understanding Kamchatka’s Extraordinary Volcano Cluster',
      },
      publisher: {
        de: 'Shapiro, N. M., Sens-Schönfelder, C., Lühr, B. G. u. a., Eos 98, 2017',
        en: 'Shapiro, N. M., Sens-Schönfelder, C., Lühr, B. G. et al., Eos 98, 2017',
      },
      url: 'https://doi.org/10.1029/2017EO071351',
    },
    {
      title: {
        de: 'Constraints on mantle melting and composition and nature of slab components in volcanic arcs from volatiles (H2O, S, Cl, F) and trace elements in melt inclusions from the Kamchatka Arc',
        en: 'Constraints on mantle melting and composition and nature of slab components in volcanic arcs from volatiles (H2O, S, Cl, F) and trace elements in melt inclusions from the Kamchatka Arc',
      },
      publisher: {
        de: 'Portnyagin, M., Hoernle, K., Plechov, P., Mironov, N. und Khubunaya, S., Earth and Planetary Science Letters 255, S. 53–69, 2007',
        en: 'Portnyagin, M., Hoernle, K., Plechov, P., Mironov, N. and Khubunaya, S., Earth and Planetary Science Letters 255, pp. 53–69, 2007',
      },
      url: 'https://doi.org/10.1016/j.epsl.2006.12.005',
    },
    {
      title: {
        de: 'Russian Volcanic Eruption Disrupts North Pacific Air Traffic (FS 94-067)',
        en: 'Russian Volcanic Eruption Disrupts North Pacific Air Traffic (FS 94-067)',
      },
      publisher: {
        de: 'Miller, T. P., Kirianov, V. Yu. und Kelley, H. L., Alaska Volcano Observatory, USGS, Oktober 1994',
        en: 'Miller, T. P., Kirianov, V. Yu. and Kelley, H. L., Alaska Volcano Observatory, USGS, October 1994',
      },
      url: 'https://www.geo.mtu.edu/volcanoes/klyuchevskoi/misc/avoindex.html',
    },
    {
      title: {
        de: 'Kliuchevskoi, Global Volcanism Network Bulletin 19:9, September 1994',
        en: 'Kliuchevskoi, Global Volcanism Network Bulletin 19:9, September 1994',
      },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution (Kopie der Michigan Technological University)',
        en: 'Global Volcanism Program, Smithsonian Institution (copy by Michigan Technological University)',
      },
      url: 'https://geo.mtu.edu/volcanoes/klyuchevskoi/gvn/gvn.sept94.html',
    },
    {
      title: {
        de: 'Fluctuations of glaciers of the Klyuchevskaya group of volcanoes in the 20th–21st centuries',
        en: 'Fluctuations of glaciers of the Klyuchevskaya group of volcanoes in the 20th–21st centuries',
      },
      publisher: {
        de: 'Muraviev, A. Ya. und Muraviev, Ya. D., Led i Sneg (Ice and Snow) 56 (4), S. 480–492, 2016',
        en: 'Muraviev, A. Ya. and Muraviev, Ya. D., Led i Sneg (Ice and Snow) 56 (4), pp. 480–492, 2016',
      },
      url: 'https://doi.org/10.15356/2076-6734-2016-4-480-492',
    },
    {
      title: {
        de: 'Klyuchevskoy Volcano: new flank eruption named after G.S. Gorshkov, 2021 (Kamchatka)',
        en: 'Klyuchevskoy Volcano: new flank eruption named after G.S. Gorshkov, 2021 (Kamchatka)',
      },
      publisher: {
        de: 'Ozerov, A. Yu. u. a., Vestnik KRAUC, Earth Sciences 49 (1), S. 5–9, 2021',
        en: 'Ozerov, A. Yu. et al., Vestnik KRAUC, Earth Sciences 49 (1), pp. 5–9, 2021',
      },
      url: 'https://doaj.org/article/a5d6d4c1d05f4a3396f07cedf3d4712f',
    },
    {
      title: {
        de: 'На Камчатке у вулкана Ключевского обрушился кратер. Что случилось',
        en: 'На Камчатке у вулкана Ключевского обрушился кратер. Что случилось',
      },
      publisher: {
        de: 'RBC, zitiert KVERT (Ausbruch August 2026)',
        en: 'RBC, quoting KVERT (August 2026 eruption)',
      },
      url: 'https://www.rbc.ru/life/news/6a84297ca64a2e8f5c389bc7',
    },
    KLYUCHEVSKOY_IMAGE_SOURCE,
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
