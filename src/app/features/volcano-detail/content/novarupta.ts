import { NOVARUPTA_IMAGE, NOVARUPTA_IMAGE_SOURCE } from './novarupta-image';
import { NOVARUPTA_MAP_GEO } from './novarupta-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Novarupta. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026, geprüft von
 * mr-blue am 19.12.2026.
 *
 * Hinweise:
 * - Typ: Die Vulkandaten führen Novarupta als Caldera (GVP-Eintrag „Novarupta“ mit der Katmai-Caldera). Der
 *   Ausbruchsort selbst ist ein Lavadom in einer 2 km breiten Senke; die Caldera liegt 10 km entfernt am Katmai.
 *   Der Querschnitt nutzt deshalb die Vorlage „Lavadom“. Typ in den Vulkandaten bewusst Lavadom statt GVP-Caldera.
 * - Die Zeitleiste enthält nur 1912: Für Novarupta selbst nennt das GVP keinen früheren Ausbruch.
 * - Uneinheitliche Zahlen: Entfernung Kodiak 160 km (NPS) bzw. 170 km (USGS) → „rund 160 km“ nach NPS;
 *   Breite der Katmai-Caldera 2,5 km (NPS 2012), 3 km (NPS-Seite) bzw. 4 km (Hildreth & Fierstein 2012) → „rund 3 km“
 *   ohne genaue Zahl im Fließtext vermieden; Kuppe 380 m (NPS) bzw. 400 m (AVO) breit → „rund 400 m“.
 * - Die Herkunft des Magmas unter dem Katmai gilt als gut belegt; wie es genau zu Novarupta gelangte, ist nach
 *   NPS (Fierstein 2012) noch Gegenstand der Forschung. Der seitliche Weg im Querschnitt ist deshalb vereinfacht.
 */
export const NOVARUPTA: VolcanoDetailContent = {
  id: 'novarupta',
  image: {
    ...NOVARUPTA_IMAGE,
    alt: {
      de: 'Der Lavadom Novarupta: eine dunkle, von Blöcken übersäte Kuppe mit Schneeflecken in einer grauen Senke; im Vordergrund rostrote und graue Steine, dahinter ein schneebedeckter Berg im Nebel',
      en: 'The Novarupta lava dome: a dark mound strewn with blocks and patches of snow in a grey hollow; rust-red and grey stones in the foreground, a snow-covered mountain in the mist behind',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Pazifische Platte unter die Nordamerikanische Platte abtaucht',
    en: 'Above the zone where the Pacific Plate sinks beneath the North American Plate',
  },
  essentials: [
    {
      de: 'Im Juni 1912 entstand hier der größte Vulkanausbruch des 20. Jahrhunderts.',
      en: 'In June 1912 the largest volcanic eruption of the 20th century took place here.',
    },
    {
      de: 'In rund 60 Stunden förderte er etwa 13,5 km³ Magma – rund 30-mal so viel wie der Mount St. Helens 1980.',
      en: 'In about 60 hours it produced some 13.5 km³ of magma – roughly 30 times as much as Mount St. Helens in 1980.',
    },
    {
      de: 'Das Magma kam aus der Tiefe unter dem 10 km entfernten Katmai. Dessen Gipfel stürzte dabei ein.',
      en: 'The magma came from deep beneath Mount Katmai, 10 km away. Its summit collapsed as a result.',
    },
    {
      de: 'Glühende Aschenströme füllten ein ganzes Tal: das Valley of Ten Thousand Smokes.',
      en: 'Glowing ash flows filled an entire valley: the Valley of Ten Thousand Smokes.',
    },
    {
      de: 'Übrig blieb ein kleiner Lavadom, rund 400 m breit und 65 m hoch. Sein Name bedeutet „neuer Ausbruch“.',
      en: 'What remained is a small lava dome, about 400 m wide and 65 m high. Its name means “new eruption”.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Vor der Südküste Alaskas taucht die Pazifische Platte am Aleutengraben unter die Nordamerikanische Platte ab, um rund 6 cm im Jahr. Das abtauchende Gestein bringt Wasser in die Tiefe. Dort lässt es das heiße Gestein darüber teilweise schmelzen, und Magma steigt auf.',
        en: 'Off the south coast of Alaska the Pacific Plate sinks beneath the North American Plate at the Aleutian Trench, by about 6 cm a year. The sinking rock carries water down into the depths. There it makes the hot rock above it partly melt, and magma rises.',
      },
      {
        de: 'Auf der Alaska-Halbinsel stehen deshalb viele Vulkane. Bei Katmai drängen sich mehrere Schichtvulkane dicht zusammen: Katmai, Trident, Mageik, Griggs und andere. Novarupta liegt rund 4 km hinter ihrer Reihe.',
        en: 'That is why there are many volcanoes on the Alaska Peninsula. Near Katmai several stratovolcanoes are clustered closely together: Katmai, Trident, Mageik, Griggs and others. Novarupta lies about 4 km behind their line.',
      },
      {
        de: 'Vor 1912 gab es Novarupta noch nicht. Das Magma für den Ausbruch lag unter dem Katmai. Es floss unterirdisch rund 10 km zur Seite und brach erst dann durch. So weit entfernt von seiner Magmakammer bricht nur selten ein Vulkan aus.',
        en: 'Before 1912 Novarupta did not exist. The magma for the eruption lay beneath Mount Katmai. It flowed sideways underground for about 10 km and only then broke through. It is very rare for a volcano to erupt so far away from its magma chamber.',
      },
    ],
    map: {
      geo: NOVARUPTA_MAP_GEO,
      volcanoes: [
        { id: 'griggs', name: { de: 'Griggs', en: 'Griggs' }, labelOffset: [8, -6] },
        {
          id: 'novarupta',
          name: { de: 'Novarupta', en: 'Novarupta' },
          main: true,
          labelOffset: [-14, -8],
          labelAnchor: 'end',
        },
        { id: 'katmai', name: { de: 'Katmai', en: 'Katmai' }, labelOffset: [10, 4] },
        { id: 'trident', name: { de: 'Trident', en: 'Trident' }, labelOffset: [10, 16] },
        {
          id: 'mageik',
          name: { de: 'Mageik', en: 'Mageik' },
          labelOffset: [-10, 12],
          labelAnchor: 'end',
        },
      ],
      motion: {
        from: [600, 446],
        to: [584, 404],
        label: {
          x: 548,
          y: 446,
          text: { de: 'Plattenbewegung', en: 'Plate motion' },
          tone: 'plate',
          anchor: 'end',
          small: true,
        },
      },
      labels: [
        {
          x: 40,
          y: 160,
          text: { de: 'Alaska-Halbinsel', en: 'Alaska Peninsula' },
          tone: 'land',
          small: true,
        },
        { x: 300, y: 215, text: { de: 'Kodiak', en: 'Kodiak' }, tone: 'land', anchor: 'middle' },
        { x: 470, y: 300, text: { de: 'Golf von Alaska', en: 'Gulf of Alaska' }, tone: 'muted' },
        {
          x: 590,
          y: 40,
          text: { de: 'Nordamerikanische Platte', en: 'North American Plate' },
          tone: 'plate',
          anchor: 'end',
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
        de: 'Am Aleutengraben taucht die Pazifische Platte nach Nordwesten unter die Nordamerikanische Platte ab (Linie mit Zacken). Weit landeinwärts, auf der Alaska-Halbinsel, liegt die dichte Gruppe von Vulkanen um Novarupta und Katmai. Kodiak, wo 1912 tagelang Asche fiel, liegt auf der Insel gegenüber.',
        en: 'At the Aleutian Trench the Pacific Plate sinks north-westwards beneath the North American Plate (line with teeth). Far inland, on the Alaska Peninsula, lies the dense group of volcanoes around Novarupta and Katmai. Kodiak, where ash fell for days in 1912, lies on the island opposite.',
      },
    },
  },
  structure: crossSectionFromTemplate('lava-dome', {
    title: {
      de: 'Querschnitt durch Novarupta und den Untergrund bis zum Katmai',
      en: 'Cross-section through Novarupta and the ground as far as Mount Katmai',
    },
    height: 0.5,
    sides: {
      west: {
        de: 'Nordwest · Valley of Ten Thousand Smokes',
        en: 'North-west · Valley of Ten Thousand Smokes',
      },
      east: { de: 'Ost · Katmai (10 km)', en: 'East · Mount Katmai (10 km)' },
    },
    overrides: {
      magma: {
        label: { de: 'Magmakammer unter dem Katmai', en: 'Magma chamber beneath Mount Katmai' },
        text: {
          de: 'Das Magma für den Ausbruch lag vor allem unter dem Katmai. Als sich die Kammer 1912 leerte, verlor der Gipfel des Katmai seinen Halt und stürzte ein. Es entstand eine tiefe Caldera, in der heute ein See liegt.',
          en: 'The magma for the eruption lay mainly beneath Mount Katmai. When the chamber emptied in 1912, Katmai’s summit lost its support and collapsed. This created a deep caldera, which now holds a lake.',
        },
        shape: { d: 'M640 388A130 22 0 1 0 900 388A130 22 0 1 0 640 388Z', material: 'magma' },
        marker: [770, 388],
      },
      conduit: {
        text: {
          de: 'Durch diesen Schlot schoss das Magma 1912 an die Oberfläche. In rund 60 Stunden stieg die Säule aus Bims und Asche immer wieder 20 bis 30 km hoch.',
          en: 'In 1912 the magma shot to the surface through this conduit. Over about 60 hours the column of pumice and ash repeatedly rose 20 to 30 km high.',
        },
      },
      dome: {
        label: { de: 'Lavadom Novarupta', en: 'Novarupta lava dome' },
        text: {
          de: 'Nach den Explosionen quoll zähe Lava aus dem Schlot und verschloss ihn. Der Dom ist rund 400 m breit und 65 m hoch und liegt in einer 2 km breiten Senke. Im Bild ist er stark überhöht.',
          en: 'After the explosions sticky lava squeezed out of the conduit and plugged it. The dome is about 400 m wide and 65 m high and lies in a hollow 2 km across. In the picture it is strongly exaggerated.',
        },
      },
    },
    extraParts: [
      {
        after: 'conduit',
        part: {
          id: 'pathway',
          label: { de: 'Weg des Magmas', en: 'Path of the magma' },
          text: {
            de: 'Das Magma floss unterirdisch rund 10 km zur Seite, vom Katmai bis unter Novarupta. Wie dieser Weg genau verläuft, erforschen Fachleute bis heute.',
            en: 'The magma flowed sideways underground for about 10 km, from Mount Katmai to beneath Novarupta. Scientists are still studying exactly how this path runs.',
          },
          shape: {
            d: 'M644 382C600 380 540 376 484 372L484 382C540 386 600 390 644 394Z',
            material: 'conduit',
          },
          marker: [566, 383],
        },
      },
      {
        after: 'dome',
        part: {
          id: 'ash-flows',
          label: { de: 'Aschenströme im Tal', en: 'Ash flows in the valley' },
          text: {
            de: 'Glühende Aschenströme füllten 1912 das Tal im Nordwesten auf rund 20 km Länge, bis zu 200 m hoch. Noch Jahrzehnte später dampfte es aus unzähligen Rissen – daher der Name „Tal der zehntausend Dämpfe“.',
            en: 'In 1912 glowing ash flows filled the valley to the north-west for about 20 km, up to 200 m deep. Decades later steam was still rising from countless cracks – hence the name “Valley of Ten Thousand Smokes”.',
          },
          shape: {
            d: 'M0 300L200 298L330 292.5L330 281L200 286L0 288Z',
            material: 'strata',
          },
          marker: [120, 291],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 1912,
      text: {
        de: 'Anfang Juni: Starke Erdbeben erschüttern die Gegend. Die wenigen Bewohner des Dorfes Katmai fliehen mit Kanus die Küste entlang.',
        en: 'Early June: strong earthquakes shake the area. The few residents of Katmai village flee along the coast in canoes.',
      },
    },
    {
      from: 1912,
      text: {
        de: '6. Juni, gegen 13 Uhr: Der Ausbruch beginnt. Glühende Aschenströme füllen das spätere Valley of Ten Thousand Smokes.',
        en: '6 June, around 1 p.m.: the eruption begins. Glowing ash flows fill what will become the Valley of Ten Thousand Smokes.',
      },
    },
    {
      from: 1912,
      text: {
        de: 'Rund 11 Stunden nach Beginn stürzt der Gipfel des Katmai ein. 14 Erdbeben der Stärke 6 bis 7 begleiten den Einsturz.',
        en: 'About 11 hours after the start, the summit of Mount Katmai collapses. 14 earthquakes of magnitude 6 to 7 accompany the collapse.',
      },
    },
    {
      from: 1912,
      text: {
        de: '9. Juni: Nach rund 60 Stunden und drei Ausbruchsphasen enden die großen Explosionen.',
        en: '9 June: after about 60 hours and three eruptive phases, the large explosions end.',
      },
    },
    {
      from: 1912,
      text: {
        de: 'Danach quillt im Schlot zähe Lava auf: der Dom Novarupta. Nach den Vulkandaten endet der Ausbruch am 16. Oktober 1912.',
        en: 'Afterwards sticky lava wells up in the conduit: the Novarupta dome. According to the volcano data, the eruption ends on 16 October 1912.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Drei Tage Dunkelheit', en: 'Three days of darkness' },
    paragraphs: [
      {
        de: 'Am 6. Juni 1912 sah die Besatzung des Dampfers Dora gegen 13 Uhr eine riesige Wolke über der Alaska-Halbinsel aufsteigen. Zwei Stunden später wurde es auf dem Schiff stockdunkel. Asche fiel, Blitze zuckten. Der Kapitän änderte den Kurs und floh aufs offene Meer.',
        en: 'On 6 June 1912, at around 1 p.m., the crew of the steamer Dora saw a huge cloud rising over the Alaska Peninsula. Two hours later it was pitch dark on board. Ash fell and lightning flashed. The captain changed course and fled to the open sea.',
      },
      {
        de: 'In Kodiak, rund 160 km entfernt, war es 60 Stunden lang so finster, dass man eine Laterne in Armlänge kaum sah. Rund 30 cm Asche bedeckten die Stadt. Dächer brachen unter dem Gewicht ein, das Wasser war nicht mehr trinkbar. Die Menschen flüchteten auf ein Schiff im Hafen.',
        en: 'In Kodiak, about 160 km away, it was so dark for 60 hours that a lantern held at arm’s length could hardly be seen. About 30 cm of ash covered the town. Roofs collapsed under the weight, and the water was no longer drinkable. People took refuge on a ship in the harbour.',
      },
      {
        de: 'Die Aschewolke zog um die Welt: Am 9. Juni erreichte sie den Puget Sound bei Seattle, am 17. Juni Algerien. Die Asche und die Schwefeltröpfchen in der Luft schirmten Sonnenlicht ab. Auf der Nordhalbkugel war es danach über ein Jahr lang im Mittel rund 1 °C kühler.',
        en: 'The ash cloud travelled around the world: on 9 June it reached Puget Sound near Seattle, and on 17 June Algeria. The ash and the sulphur droplets in the air blocked sunlight. Afterwards the Northern Hemisphere was on average about 1 °C cooler for more than a year.',
      },
    ],
    note: {
      de: 'Niemand sah den Ausbruch aus der Nähe. Was am Schlot geschah, haben Fachleute aus den Ablagerungen und aus Berichten weit entfernter Zeugen zusammengesetzt.',
      en: 'No one saw the eruption up close. Scientists have pieced together what happened at the vent from the deposits and from reports by witnesses far away.',
    },
  },
  people: [
    {
      title: { de: 'Verlorene Heimat', en: 'A lost home' },
      text: {
        de: 'Das Tal war vorher mit Sträuchern und Tundra bewachsen. Alutiiq nutzten es als Weg. Die Bewohner der Dörfer in der Gegend mussten 1912 fliehen und kehrten nie zurück.',
        en: 'Before, the valley was covered in shrubs and tundra. Alutiiq people used it as a route. The residents of the villages in the area had to flee in 1912 and never returned.',
      },
    },
    {
      title: { de: 'Ein Tal voller Dampf', en: 'A valley full of steam' },
      text: {
        de: '1916 erreichte eine Expedition unter dem Botaniker Robert F. Griggs das verwüstete Tal. Überall stieg Dampf aus dem Boden. Griggs nannte es „Valley of Ten Thousand Smokes“. Vor allem durch seinen Einsatz wurde die Gegend 1918 als Katmai National Monument geschützt.',
        en: 'In 1916 an expedition led by the botanist Robert F. Griggs reached the devastated valley. Steam was rising from the ground everywhere. Griggs named it the “Valley of Ten Thousand Smokes”. Largely thanks to his efforts, the area was protected as Katmai National Monument in 1918.',
      },
    },
    {
      title: { de: 'Der falsche Vulkan', en: 'The wrong volcano' },
      text: {
        de: 'Lange hielt man den Katmai für den Ausbruchsort, denn sein Gipfel war ja eingestürzt. Erst Jahrzehnte später zeigte der Geologe Garniss Curtis, dass fast das ganze Magma bei Novarupta herauskam.',
        en: 'For a long time Mount Katmai was thought to be where the eruption took place, because its summit had collapsed. Only decades later did the geologist Garniss Curtis show that almost all of the magma came out at Novarupta.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Seit 1912 ist Novarupta nicht mehr ausgebrochen. Das Alaska Volcano Observatory (AVO) überwacht die Gegend mit Seismometern. Mehrere Vulkane der Gruppe um Katmai haben noch Gasaustritte, und unter der Gruppe gibt es häufig kleine Erdbeben.',
        en: 'Novarupta has not erupted since 1912. The Alaska Volcano Observatory (AVO) monitors the area with seismometers. Several volcanoes in the group around Katmai still have gas vents, and small earthquakes are frequent beneath the group.',
      },
      {
        de: 'Die Asche von 1912 ist noch heute ein Thema: Bei Trockenheit wirbelt der Wind feine Asche aus dem Tal auf. Solche Staubwolken können Tausende Meter hoch steigen.',
        en: 'The ash from 1912 is still an issue today: in dry spells the wind lifts fine ash out of the valley. Such dust clouds can rise thousands of metres high.',
      },
      {
        de: 'Wann in der Gruppe wieder ein Vulkan ausbricht, kann niemand vorhersagen. Aktuelle Hinweise gibt das AVO.',
        en: 'No one can predict when a volcano in the group will erupt again. The AVO provides current information.',
      },
    ],
    monitoring: {
      label: {
        de: 'Alaska Volcano Observatory – Novarupta',
        en: 'Alaska Volcano Observatory – Novarupta',
      },
      url: 'https://avo.alaska.edu/volcano/novarupta',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Der Katmai-Nationalpark ist fast nur mit dem Flugzeug oder Boot erreichbar. Meist geht es mit dem Linienflug von Anchorage nach King Salmon und von dort mit einem kleinen Flugzeug oder Wassertaxi in den Park, etwa nach Brooks Camp.',
        en: 'Katmai National Park can be reached almost only by plane or boat. Usually visitors take a scheduled flight from Anchorage to King Salmon and from there a small aircraft or water taxi into the park, for example to Brooks Camp.',
      },
    },
    {
      title: { de: 'Tour ins Tal', en: 'Tour into the valley' },
      text: {
        de: 'Von Brooks Camp fährt ein Bus mit einer Rangerin oder einem Ranger zum Robert F. Griggs Visitor Center am Rand des Tals. Die Tour dauert rund 7 Stunden und muss vorab gebucht werden. Wer mag, wandert 5,4 km hin und zurück bis auf den Talboden, mit gut 300 Höhenmetern.',
        en: 'From Brooks Camp a bus with a ranger goes to the Robert F. Griggs Visitor Center at the edge of the valley. The tour takes about 7 hours and must be booked in advance. Those who wish can hike 5.4 km there and back down to the valley floor, with just over 300 m of elevation change.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Die Touren ins Tal gibt es im Sommer und Herbst.',
        en: 'Tours into the valley run in summer and autumn.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Abseits von Orten wie Brooks Camp ist der Park weite Wildnis, in die nur selten jemand kommt. Bei Trockenheit und Wind kann feine Asche aufwirbeln.',
        en: 'Away from places like Brooks Camp the park is vast wilderness that few people ever visit. In dry, windy weather fine ash can be stirred up.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Training für den Mond', en: 'Training for the Moon' },
      text: {
        de: '1965 und 1966 übten Apollo-Astronauten der NASA im Valley of Ten Thousand Smokes. Die kahle Landschaft aus Asche und Gestein galt als gutes Abbild der Mondoberfläche.',
        en: 'In 1965 and 1966 NASA’s Apollo astronauts trained in the Valley of Ten Thousand Smokes. The barren landscape of ash and rock was seen as a good model of the Moon’s surface.',
      },
    },
    {
      title: { de: 'An Land und gut erforscht', en: 'On land and well studied' },
      text: {
        de: 'Zum ersten Mal in der überlieferten Geschichte lagerte ein großer explosiver Ausbruch seine Aschenströme an Land ab statt im Meer. So konnten Fachleute sie bis zum Schlot genau untersuchen. Heute gehört der Ausbruch zu den am besten erforschten der Welt.',
        en: 'For the first time in recorded history a large explosive eruption laid down its ash flows on land rather than in the sea. That allowed scientists to study them in detail right up to the vent. Today it is one of the best-studied eruptions in the world.',
      },
    },
    {
      title: { de: 'Die Dämpfe sind verschwunden', en: 'The smokes have gone' },
      text: {
        de: 'Bis in die 1930er-Jahre waren die meisten Dampfquellen im Tal erkaltet. Ihre farbigen Ablagerungen sieht man bis heute.',
        en: 'By the 1930s most of the steam vents in the valley had cooled. Their coloured deposits can still be seen today.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Rund um den Pazifik liegen viele solcher Zonen, mit Ketten von Vulkanen darüber – auch in Alaska.',
        en: 'When one plate sinks beneath another, this is called subduction. Many such zones surround the Pacific, with chains of volcanoes above them – including in Alaska.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist eine Caldera?', en: 'What is a caldera?' },
      text: {
        de: 'Leert sich eine Magmakammer schnell, verliert das Gestein darüber seinen Halt und sackt ein. Es entsteht ein großer Kessel, eine Caldera. Am Katmai geschah das 1912 – 10 km vom Ausbruchsort entfernt.',
        en: 'When a magma chamber empties quickly, the rock above it loses its support and sinks. A large basin forms: a caldera. At Mount Katmai this happened in 1912 – 10 km from the eruption site.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Vulkane und Klima', en: 'Volcanoes and climate' },
      text: {
        de: 'Große Ausbrüche schleudern Schwefelgase bis in große Höhen. Dort bilden sie winzige Tröpfchen, die Sonnenlicht zurückwerfen. Für ein bis zwei Jahre kann es dann auf der Erde etwas kühler werden.',
        en: 'Large eruptions hurl sulphur gases high into the atmosphere. There they form tiny droplets that reflect sunlight. For a year or two the Earth can then become slightly cooler.',
      },
      topic: { de: 'Vulkane und Klima', en: 'Volcanoes and climate' },
    },
  ],
  sources: [
    {
      title: { de: 'Novarupta (312180)', en: 'Novarupta (312180)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=312180',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'The Novarupta-Katmai eruption of 1912 – largest eruption of the twentieth century; centennial perspectives (Professional Paper 1791)',
        en: 'The Novarupta-Katmai eruption of 1912 – largest eruption of the twentieth century; centennial perspectives (Professional Paper 1791)',
      },
      publisher: {
        de: 'Hildreth, W. und Fierstein, J., U.S. Geological Survey, 2012',
        en: 'Hildreth, W. and Fierstein, J., U.S. Geological Survey, 2012',
      },
      url: 'https://doi.org/10.3133/pp1791',
    },
    {
      title: {
        de: 'Geology of the 1912 Novarupta–Katmai eruption, Alaska: an overview',
        en: 'Geology of the 1912 Novarupta–Katmai eruption, Alaska: an overview',
      },
      publisher: {
        de: 'Fierstein, J. und Hildreth, W., Bulletin of Volcanology 54, S. 646–684, 1992',
        en: 'Fierstein, J. and Hildreth, W., Bulletin of Volcanology 54, pp. 646–684, 1992',
      },
      url: 'https://doi.org/10.1007/BF00430778',
    },
    {
      title: { de: 'The Great Eruption of 1912', en: 'The Great Eruption of 1912' },
      publisher: {
        de: 'Fierstein, J., Alaska Park Science 11 (1), National Park Service, 2012',
        en: 'Fierstein, J., Alaska Park Science 11 (1), National Park Service, 2012',
      },
      url: 'https://www.nps.gov/articles/aps-v11-i1-c2.htm',
    },
    {
      title: { de: 'Valley of Ten Thousand Smokes', en: 'Valley of Ten Thousand Smokes' },
      publisher: {
        de: 'National Park Service, Katmai National Park & Preserve',
        en: 'National Park Service, Katmai National Park & Preserve',
      },
      url: 'https://www.nps.gov/katm/learn/nature/valley-of-ten-thousand-smokes.htm',
    },
    {
      title: { de: 'Volcanoes', en: 'Volcanoes' },
      publisher: {
        de: 'National Park Service, Katmai National Park & Preserve',
        en: 'National Park Service, Katmai National Park & Preserve',
      },
      url: 'https://www.nps.gov/katm/learn/nature/volcanoes.htm',
    },
    {
      title: { de: 'Novarupta', en: 'Novarupta' },
      publisher: { de: 'Alaska Volcano Observatory', en: 'Alaska Volcano Observatory' },
      url: 'https://avo.alaska.edu/volcano/novarupta',
    },
    {
      title: {
        de: 'Take a Guided Tour to the Valley of Ten Thousand Smokes',
        en: 'Take a Guided Tour to the Valley of Ten Thousand Smokes',
      },
      publisher: {
        de: 'National Park Service, Katmai National Park & Preserve',
        en: 'National Park Service, Katmai National Park & Preserve',
      },
      url: 'https://www.nps.gov/thingstodo/valley-of-ten-thousand-smokes-guided-tour.htm',
    },
    {
      title: { de: 'Directions and Transportation', en: 'Directions and Transportation' },
      publisher: {
        de: 'National Park Service, Katmai National Park & Preserve',
        en: 'National Park Service, Katmai National Park & Preserve',
      },
      url: 'https://www.nps.gov/katm/planyourvisit/directions.htm',
    },
    NOVARUPTA_IMAGE_SOURCE,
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
  lastChecked: '2026-12-18',
};
