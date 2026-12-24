import { KILAUEA_IMAGE, KILAUEA_IMAGE_SOURCE } from './kilauea-image';
import { KILAUEA_MAP_GEO } from './kilauea-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import { hawaiiMap } from './hawaii-plate-map';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Kīlauea. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026, geprüft von
 * mr-blue am 19.12.2026.
 *
 * Strittig oder unsicher und deshalb vorsichtig formuliert:
 * - Opfer 1790: USGS nennt „mehrere Hundert (vielleicht mehr als ein paar Tausend)“ → genau so wiedergegeben.
 * - Lavamenge 2018: USGS nennt „mehr als 1 km³“ (Vulkanseite) und 1,5 km³ (Seite zum Ausbruch) → „mehr als 1 km³“.
 * - Neues Land 2018: 875 acres ≈ 3,5 km² (umgerechnet).
 * - Lage des Hotspots: ungefähr; Belege für Lage und Spur in scripts/detail-maps.config.mjs (Karte wie Mauna Loa).
 * - Der Ausbruch dauert an (Stand 17.12.2026: Pause nach Episode 58). Keine Warnstufe, keine Prognose; Verweis auf HVO.
 * - Querschnitt: Die Westseite ist die Flanke des Mauna Loa, deshalb Meer nur im Osten; die Beschriftung
 *   „Meeresspiegel“ wird dorthin verschoben.
 */

const SECTION = crossSectionFromTemplate('shield', {
  title: {
    de: 'Querschnitt durch Kīlauea von West nach Ost',
    en: 'Cross-section through Kīlauea from west to east',
  },
  height: 1.2,
  craterWidth: 1.3,
  seaLevel: 0.595,
  // Das Meer liegt nur im Osten; die Beschriftung gehört dorthin, nicht auf die Flanke des Mauna Loa.
  seaLabelX: 800,
  sides: {
    west: { de: 'West · Mauna Loa', en: 'West · Mauna Loa' },
    east: { de: 'Ost · Puna', en: 'East · Puna' },
  },
  overrides: {
    magma: {
      label: { de: 'Magmaspeicher unter dem Gipfel', en: 'Magma reservoirs beneath the summit' },
      text: {
        de: 'Unter dem Gipfel liegen zwei Magmaspeicher: einer rund 1 bis 2 km unter dem Krater Halemaʻumaʻu, ein zweiter rund 3 bis 5 km tief unter dem Südteil der Caldera.',
        en: 'Two magma reservoirs lie beneath the summit: one about 1 to 2 km below Halemaʻumaʻu crater, a second about 3 to 5 km deep beneath the southern part of the caldera.',
      },
      shape: {
        d: 'M452 246A28 7 0 1 0 508 246A28 7 0 1 0 452 246Z M490 284A40 9 0 1 0 570 284A40 9 0 1 0 490 284Z',
        material: 'magma',
      },
      marker: [428, 250],
    },
    conduit: {
      label: { de: 'Aufstieg des Magmas', en: 'Rising magma' },
      text: {
        de: 'Kīlauea hat ein eigenes Leitungssystem für Magma. Es reicht mehr als 60 km tief in die Erde. Lange hielt man Kīlauea nur für einen Nebenkrater des Mauna Loa.',
        en: 'Kīlauea has its own plumbing system for magma. It reaches more than 60 km deep into the Earth. For a long time Kīlauea was thought to be just a side vent of Mauna Loa.',
      },
    },
    crater: {
      label: { de: 'Gipfelcaldera Kaluapele', en: 'Kaluapele summit caldera' },
      text: {
        de: 'Der Kessel auf dem Gipfel entstand um 1470, als der Boden nach einem langen Ausbruch einbrach. 2018 sank sein Boden noch einmal um mehr als 500 m ab.',
        en: 'The basin on the summit formed around 1470, when the ground collapsed after a long eruption. In 2018 its floor sank again by more than 500 m.',
      },
      shape: {
        d: 'M444 199L462 211L468 211L470 219L462 219L444 207Z M492 211L498 211L516 199L516 207L498 219L490 219Z',
        material: 'lava',
      },
      marker: [446, 170],
    },
    flows: {
      label: { de: 'Junge Lavaströme', en: 'Young lava flows' },
      text: {
        de: 'Nur rund 10 % der Oberfläche sind älter als 1.000 Jahre. Der Rest ist jüngere Lava aus dünnflüssigen Strömen.',
        en: 'Only about 10 % of the surface is older than 1,000 years. The rest is younger lava from runny flows.',
      },
      shape: { d: 'M516 199L560 214L660 245L660 251L560 220L516 205Z', material: 'lava' },
      marker: [590, 196],
    },
    sea: {
      label: { de: 'Pazifik', en: 'Pacific Ocean' },
      text: {
        de: 'Im Osten und Süden fließt die Lava von Kīlauea oft bis ins Meer. Dort erstarrt sie und baut neues Land an die Küste.',
        en: 'To the east and south, Kīlauea’s lava often flows all the way into the sea. There it solidifies and adds new land to the coast.',
      },
      shape: { d: 'M727 262L800 281L960 300L960 262Z', material: 'water' },
      marker: [880, 276],
    },
  },
  extraParts: [
    {
      after: 'magma',
      part: {
        id: 'halemaumau',
        label: { de: 'Krater Halemaʻumaʻu', en: 'Halemaʻumaʻu crater' },
        text: {
          de: 'Halemaʻumaʻu ist ein tiefer Krater in der Caldera. Hier lag von 2008 bis 2018 ein Lavasee. Nach der Hawaii-Überlieferung wohnt hier Pele, die Göttin der Vulkane. Seit Dezember 2024 schießt die Lava hier in kurzen Episoden als Fontäne empor.',
          en: 'Halemaʻumaʻu is a deep crater inside the caldera. A lava lake filled it from 2008 to 2018. According to Hawaiian tradition, Pele, the goddess of volcanoes, lives here. Since December 2024 lava has shot up here as fountains in short episodes.',
        },
        shape: { d: 'M468 211L492 211L489 226L471 226Z', material: 'magma' },
        marker: [504, 170],
      },
    },
    {
      after: 'conduit',
      part: {
        id: 'east-rift',
        label: { de: 'Ostriftzone', en: 'East Rift Zone' },
        text: {
          de: 'Vom Gipfel zieht eine Zone voller Spalten nach Osten bis zur Küste. Magma dringt hier seitlich ein und bricht weit vom Gipfel entfernt aus. Von 1983 bis 2018 floss hier fast ohne Pause Lava aus dem Schlot Puʻuʻōʻō.',
          en: 'A zone full of cracks runs east from the summit to the coast. Magma pushes in sideways here and erupts far from the summit. From 1983 to 2018 lava flowed here almost without a break from the Puʻuʻōʻō vent.',
        },
        shape: { d: 'M512 252L672 252L680 248L684 251L676 258L512 258Z', material: 'conduit' },
        marker: [620, 276],
      },
    },
    {
      after: 'flows',
      part: {
        id: 'lava-2018',
        label: { de: 'Lava von 2018', en: 'Lava of 2018' },
        text: {
          de: '2018 brach Magma weit unten an der Ostriftzone aus, in der Siedlung Leilani Estates. Die Lava bedeckte 35,5 km², floss in die Bucht von Kapoho und schuf rund 3,5 km² neues Land.',
          en: 'In 2018 magma erupted far down the East Rift Zone, in the Leilani Estates subdivision. The lava covered 35.5 km², flowed into Kapoho Bay and created about 3.5 km² of new land.',
        },
        shape: { d: 'M680 250L727 262L768 262L780 270L728 268L680 255Z', material: 'lava' },
        marker: [700, 222],
      },
    },
    {
      after: 'sea',
      part: {
        id: 'mauna-loa-flank',
        label: { de: 'Flanke des Mauna Loa', en: 'Flank of Mauna Loa' },
        text: {
          de: 'Kīlauea liegt an der Südostflanke des viel größeren Mauna Loa. Von dort aus gesehen ist er nur eine Beule am Hang, aber ein eigener Vulkan.',
          en: 'Kīlauea lies on the south-east flank of the much larger Mauna Loa. Seen from there, it is only a bulge on the slope, but it is a volcano of its own.',
        },
        shape: { d: 'M0 168L140 190L260 210L390 217L300 245L160 281L0 300Z', material: 'strata' },
        marker: [110, 236],
      },
    },
    {
      after: 'mauna-loa-flank',
      part: {
        id: 'hotspot',
        label: { de: 'Magma aus dem Hotspot', en: 'Magma from the hotspot' },
        text: {
          de: 'Unter Hawaii steigt heißes Gestein aus großer Tiefe auf und schmilzt teilweise. Kīlauea liegt heute über dem Hotspot und gehört deshalb zu den aktivsten Vulkanen der Erde.',
          en: 'Beneath Hawaii hot rock rises from great depth and partly melts. Kīlauea lies above the hotspot today and is therefore one of the most active volcanoes on Earth.',
        },
        shape: { d: 'M330 402A150 20 0 1 0 630 402A150 20 0 1 0 330 402Z', material: 'magma' },
        marker: [380, 402],
      },
    },
  ],
});

export const KILAUEA: VolcanoDetailContent = {
  id: 'kilauea',
  image: {
    ...KILAUEA_IMAGE,
    alt: {
      de: 'Der Krater Halemaʻumaʻu im Dezember 2021: steile, geschichtete Kraterwände, ein dampfender Schlot und ein dunkel verkrusteter Lavasee mit glühenden Rissen',
      en: 'Halemaʻumaʻu crater in December 2021: steep, layered crater walls, a steaming vent and a dark, crusted lava lake with glowing cracks',
    },
  },
  plateSetting: {
    de: 'Mitten auf der Pazifischen Platte, über dem Hawaii-Hotspot, mehr als 3.200 km von der nächsten Plattengrenze entfernt',
    en: 'In the middle of the Pacific Plate, above the Hawaiian hotspot, more than 3,200 km from the nearest plate boundary',
  },
  essentials: [
    {
      de: 'Kīlauea ist einer der aktivsten Vulkane der Erde. Seit Dezember 2024 bricht er in kurzen Episoden immer wieder aus.',
      en: 'Kīlauea is one of the most active volcanoes on Earth. Since December 2024 it has erupted again and again in short episodes.',
    },
    {
      de: 'Er ist ein Schildvulkan an der Südostflanke des Mauna Loa, 1.222 m hoch, aber ein eigener Vulkan mit eigenem Magma.',
      en: 'It is a shield volcano on the south-east flank of Mauna Loa, 1,222 m high, but a volcano of its own with its own magma.',
    },
    {
      de: 'Seine dünnflüssige Lava fließt meist ruhig. Doch Kīlauea kann auch explosiv ausbrechen: 1790 starben dabei mehrere Hundert Menschen, vielleicht auch mehr als ein paar Tausend.',
      en: 'Its runny lava usually flows calmly. But Kīlauea can also erupt explosively: in 1790 several hundred people died, perhaps more than a few thousand.',
    },
    {
      de: '2018 zerstörte Lava mehr als 700 Gebäude, und der Boden der Gipfelcaldera sank um mehr als 500 m ein.',
      en: 'In 2018 lava destroyed more than 700 buildings, and the floor of the summit caldera sank by more than 500 m.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Kīlauea liegt mitten auf der Pazifischen Platte, mehr als 3.200 km von der nächsten Plattengrenze entfernt. Unter Hawaii liegt ein Hotspot: Aus großer Tiefe steigt heißes Gestein auf, schmilzt teilweise und liefert Magma.',
        en: 'Kīlauea lies in the middle of the Pacific Plate, more than 3,200 km from the nearest plate boundary. Beneath Hawaii lies a hotspot: hot rock rises from great depth, partly melts and supplies magma.',
      },
      {
        de: 'Die Platte wandert über den Hotspot hinweg nach Nordwesten. Deshalb werden die Inseln nach Nordwesten immer älter: Die Laven auf Kauaʻi sind 5,6 bis 3,8 Millionen Jahre alt, die auf der Insel Hawaiʻi jünger als 0,7 Millionen Jahre. Kīlauea liegt am jungen Ende der Kette, fast direkt über dem Hotspot.',
        en: 'The plate moves north-west over the hotspot. That is why the islands get older towards the north-west: the lavas on Kauaʻi are 5.6 to 3.8 million years old, those on the Island of Hawaiʻi younger than 0.7 million years. Kīlauea lies at the young end of the chain, almost directly above the hotspot.',
      },
      {
        de: 'Vor 210.000 bis 280.000 Jahren floss die erste Lava von Kīlauea auf den Meeresboden. Vor rund 155.000 Jahren begann die Phase, in der ein Schildvulkan am schnellsten wächst. Darin steckt er bis heute. Nur 10 % seiner Oberfläche sind älter als 1.000 Jahre.',
        en: 'Between 210,000 and 280,000 years ago Kīlauea’s first lava flowed onto the seafloor. About 155,000 years ago it entered the stage in which a shield volcano grows fastest. It is still in that stage today. Only 10 % of its surface is older than 1,000 years.',
      },
    ],
    map: hawaiiMap(KILAUEA_MAP_GEO, 'kilauea'),
  },
  structure: SECTION,
  timeline: [
    {
      from: -280000,
      to: -210000,
      approximate: true,
      text: {
        de: 'Die erste Lava von Kīlauea fließt auf den Meeresboden.',
        en: 'Kīlauea’s first lava flows onto the seafloor.',
      },
    },
    {
      from: -155000,
      approximate: true,
      text: {
        de: 'Kīlauea beginnt als Schildvulkan schnell zu wachsen.',
        en: 'Kīlauea begins to grow fast as a shield volcano.',
      },
    },
    {
      from: 1470,
      approximate: true,
      text: {
        de: 'Nach dem rund 60 Jahre langen Ausbruch ʻAilāʻau bricht der Gipfel ein. Die heutige Caldera entsteht. Danach folgen rund 300 Jahre mit explosiven Ausbrüchen.',
        en: 'After the ʻAilāʻau eruption, which lasted about 60 years, the summit collapses. Today’s caldera forms. About 300 years of explosive eruptions follow.',
      },
    },
    {
      from: 1790,
      text: {
        de: 'Ein explosiver Ausbruch tötet mehrere Hundert Menschen, vielleicht mehr als ein paar Tausend. Es ist der tödlichste bekannte Ausbruch eines Vulkans der heutigen USA.',
        en: 'An explosive eruption kills several hundred people, perhaps more than a few thousand. It is the deadliest known eruption of a volcano in what is now the United States.',
      },
    },
    {
      from: 1912,
      text: {
        de: 'Thomas Jaggar beginnt am Rand der Caldera, Kīlauea ohne Unterbrechung zu beobachten. Daraus wird das Hawaiian Volcano Observatory.',
        en: 'Thomas Jaggar begins to observe Kīlauea continuously from the caldera rim. This becomes the Hawaiian Volcano Observatory.',
      },
    },
    {
      from: 1924,
      text: {
        de: '17 Tage lang schleudern Explosionen im Krater Halemaʻumaʻu Gestein, Asche und Staub in die Luft.',
        en: 'For 17 days explosions in Halemaʻumaʻu crater throw rocks, ash and dust into the air.',
      },
    },
    {
      from: 1983,
      to: 2018,
      text: {
        de: 'An der Ostriftzone fließt fast ohne Pause Lava, vor allem aus dem Schlot Puʻuʻōʻō.',
        en: 'Lava flows almost without a break on the East Rift Zone, mostly from the Puʻuʻōʻō vent.',
      },
    },
    {
      from: 2018,
      text: {
        de: 'Vom 3. Mai bis Anfang September: großer Ausbruch in Leilani Estates. Gleichzeitig bricht der Gipfel in 62 Schüben ein.',
        en: 'From 3 May to early September: a large eruption in Leilani Estates. At the same time the summit collapses in 62 steps.',
      },
    },
    {
      from: 2019,
      to: 2020,
      text: {
        de: 'Am Boden von Halemaʻumaʻu sammelt sich Grundwasser zu einem See. Im Dezember 2020 lässt neue Lava ihn verdampfen.',
        en: 'Groundwater collects into a lake at the bottom of Halemaʻumaʻu. In December 2020 new lava makes it boil away.',
      },
    },
    {
      from: 2020,
      to: 2023,
      text: {
        de: 'Mehrere Ausbrüche in der Gipfelcaldera, rund um Halemaʻumaʻu.',
        en: 'Several eruptions in the summit caldera, around Halemaʻumaʻu.',
      },
    },
    {
      from: 2024,
      to: 2026,
      text: {
        de: 'Seit dem 23. Dezember 2024 dauert ein Ausbruch in Halemaʻumaʻu an: kurze Episoden mit Lavafontänen, dazwischen meist Pausen von ein bis drei Wochen. Episode 58 endete am 14. Dezember 2026.',
        en: 'Since 23 December 2024 an eruption has been going on in Halemaʻumaʻu: short episodes with lava fountains, with pauses of mostly one to three weeks in between. Episode 58 ended on 14 December 2026.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch von 2018', en: 'The 2018 eruption' },
    paragraphs: [
      {
        de: 'Ende April 2018 sank der Boden des Schlots Puʻuʻōʻō ein. Das Magma suchte sich einen neuen Weg die Ostriftzone hinab. Am 3. Mai brach es in der Siedlung Leilani Estates aus. Am 4. Mai erschütterte ein Erdbeben der Stärke 6,9 die Insel.',
        en: 'At the end of April 2018 the floor of the Puʻuʻōʻō vent collapsed. The magma found a new path down the East Rift Zone. On 3 May it erupted in the Leilani Estates subdivision. On 4 May an earthquake of magnitude 6.9 shook the island.',
      },
      {
        de: 'Aus einer Spalte, die heute Ahuʻailāʻau heißt, floss ein Lavafluss bis in die Bucht von Kapoho; am 3. Juni erreichte er das Meer. Bis Anfang September bedeckte die Lava 35,5 km². Sie begrub mehr als 700 Gebäude und 48 km Straße.',
        en: 'From a fissure now called Ahuʻailāʻau, a river of lava flowed into Kapoho Bay; it reached the sea on 3 June. By early September the lava covered 35.5 km². It buried more than 700 buildings and 48 km of road.',
      },
      {
        de: 'Weil das Magma unten abfloss, verlor der Gipfel seinen Halt. In 62 Schüben brach der Boden der Caldera ein, insgesamt um mehr als 500 m. Der Lavasee in Halemaʻumaʻu verschwand. Ausgeflossen war mehr als 1 km³ Lava.',
        en: 'Because the magma drained away below, the summit lost its support. In 62 steps the caldera floor collapsed, by more than 500 m in total. The lava lake in Halemaʻumaʻu disappeared. More than 1 km³ of lava had poured out.',
      },
    ],
  },
  people: [
    {
      title: { de: 'Das Zuhause der Pele', en: 'The home of Pele' },
      text: {
        de: 'Nach der Überlieferung der Hawaiianer zog Pele, die Göttin der Vulkane, von Kauaʻi über Oʻahu und Maui nach Hawaiʻi. Heute wohnt sie im Krater Halemaʻumaʻu. Die Reihenfolge passt zum Alter der Inseln.',
        en: 'According to Hawaiian tradition, Pele, the goddess of volcanoes, moved from Kauaʻi via Oʻahu and Maui to Hawaiʻi. Today she lives in Halemaʻumaʻu crater. The order matches the ages of the islands.',
      },
    },
    {
      title: { de: 'Der tödliche Ausbruch von 1790', en: 'The deadly eruption of 1790' },
      text: {
        de: 'Kīlauea gilt als ruhiger Vulkan. Doch von etwa 1510 bis Anfang des 19. Jahrhunderts brach er oft explosiv aus. 1790 kamen mehrere Hundert Menschen ums Leben, vielleicht mehr als ein paar Tausend.',
        en: 'Kīlauea is seen as a calm volcano. But from about 1510 to the early 19th century it often erupted explosively. In 1790 several hundred people died, perhaps more than a few thousand.',
      },
    },
    {
      title: { de: 'Die erste Vulkanwarte der USA', en: 'The first volcano observatory in the USA' },
      text: {
        de: '1912 begann Thomas Jaggar, Kīlauea vom Rand der Caldera aus ohne Pause zu beobachten. Daraus wurde das Hawaiian Volcano Observatory, die erste Vulkanwarte der USA.',
        en: 'In 1912 Thomas Jaggar began to observe Kīlauea continuously from the caldera rim. This became the Hawaiian Volcano Observatory, the first volcano observatory in the USA.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Das Hawaiian Volcano Observatory des USGS überwacht Kīlauea mit Seismometern, Neigungsmessern, GPS-Stationen, Gasmessungen und Kameras.',
        en: 'The USGS Hawaiian Volcano Observatory monitors Kīlauea with seismometers, tiltmeters, GPS stations, gas measurements and cameras.',
      },
      {
        de: 'Seit dem 23. Dezember 2024 bricht Kīlauea in Halemaʻumaʻu in Episoden aus. Eine Episode dauert meist rund 5 bis 40 Stunden, die Fontänen erreichen manchmal 460 m Höhe. Laut dem Bericht vom 17. Dezember 2026 endete Episode 58 am 14. Dezember. Seitdem pausiert der Ausbruch, und der Gipfel hebt sich wieder.',
        en: 'Since 23 December 2024 Kīlauea has erupted in episodes in Halemaʻumaʻu. An episode mostly lasts about 5 to 40 hours, and the fountains sometimes reach 460 m. According to the update of 17 December 2026, episode 58 ended on 14 December. Since then the eruption has paused, and the summit is rising again.',
      },
      {
        de: 'Die Lage ändert sich schnell. Aktuelle Hinweise gibt das Observatorium.',
        en: 'The situation changes quickly. The observatory provides current information.',
      },
    ],
    monitoring: {
      label: {
        de: 'Hawaiian Volcano Observatory (USGS)',
        en: 'Hawaiian Volcano Observatory (USGS)',
      },
      url: 'https://www.usgs.gov/observatories/hvo',
    },
  },
  visit: [
    {
      title: { de: 'Im Nationalpark', en: 'In the national park' },
      text: {
        de: 'Der Gipfel gehört zum Hawaiʻi-Volcanoes-Nationalpark. Bei Ausbrüchen sieht man die Fontänen von Aussichtspunkten am Rand der Caldera, etwa Uēkahuna oder Kīlauea Overlook. Welche offen sind, steht auf der Seite des Parks.',
        en: 'The summit is part of Hawaiʻi Volcanoes National Park. During eruptions you can see the fountains from viewpoints on the caldera rim, such as Uēkahuna or Kīlauea Overlook. The park’s website shows which are open.',
      },
    },
    {
      title: { de: 'Vulkanische Gase', en: 'Volcanic gases' },
      text: {
        de: 'Die Gase aus dem Krater sind gefährlich, besonders für Menschen mit Herz- oder Atemwegsproblemen, Schwangere, Kinder und Säuglinge. Sie sollten Gebiete mit viel Gas meiden.',
        en: 'The gases from the crater are dangerous, especially for people with heart or breathing problems, pregnant women, children and infants. They should avoid areas with a lot of gas.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Gesperrte Bereiche nicht betreten: Die Kraterränder brechen ab, und es gibt tiefe Risse. Feine Glasfäden aus Lava, „Peles Haar“, nicht anfassen; sie sind scharf.',
        en: 'Do not enter closed areas: the crater rims break off and there are deep cracks. Do not touch the fine glass threads of lava called “Pele’s hair”; they are sharp.',
      },
    },
  ],
  facts: [
    {
      title: { de: '35 Jahre Lava', en: '35 years of lava' },
      text: {
        de: 'Von 1983 bis 2018 floss an der Ostriftzone fast ohne Pause Lava, 35 Jahre lang.',
        en: 'From 1983 to 2018 lava flowed almost without a break on the East Rift Zone, for 35 years.',
      },
    },
    {
      title: { de: 'Ein See im Krater', en: 'A lake in the crater' },
      text: {
        de: 'Im Juli 2019 sammelte sich am Boden von Halemaʻumaʻu Wasser. Der See wuchs, bis ihn am 20. Dezember 2020 neue Lava verdampfen ließ.',
        en: 'In July 2019 water collected at the bottom of Halemaʻumaʻu. The lake grew until new lava boiled it away on 20 December 2020.',
      },
    },
    {
      title: { de: 'Ein Berg aus Fontänen', en: 'A hill built by fountains' },
      text: {
        de: 'Im ersten Jahr der Episoden seit Dezember 2024 hob sich der Boden der Caldera um 68 m. Ein neuer Hügel aus Lavabrocken wuchs 42 m hoch.',
        en: 'In the first year of the episodes since December 2024, the caldera floor rose by 68 m. A new hill of lava fragments grew to 42 m high.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Hotspots', en: 'Hotspots' },
      text: {
        de: 'Die meisten Vulkane liegen an Plattengrenzen. Über einem Hotspot entstehen Vulkane dagegen mitten auf einer Platte. Weil die Platte darüber hinwegzieht, entsteht eine Kette von Vulkanen, die zum Hotspot hin immer jünger werden, wie die Inseln Hawaiis.',
        en: 'Most volcanoes lie on plate boundaries. Above a hotspot, however, volcanoes form in the middle of a plate. Because the plate moves over it, a chain of volcanoes forms that get younger towards the hotspot, like the Hawaiian islands.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Riftzonen', en: 'Rift zones' },
      text: {
        de: 'Ein Vulkan bricht nicht nur am Gipfel aus. Magma kann seitlich durch Spalten im Berg wandern und weit entfernt an die Oberfläche kommen, wie 2018 in Leilani Estates.',
        en: 'A volcano does not only erupt at its summit. Magma can travel sideways through cracks in the mountain and reach the surface far away, as in Leilani Estates in 2018.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Calderas', en: 'Calderas' },
      text: {
        de: 'Fließt viel Magma aus einem Speicher ab, verliert das Gestein darüber seinen Halt und bricht ein. So entsteht ein großer Kessel, eine Caldera. 2018 brach so die Caldera auf dem Gipfel von Kīlauea noch tiefer ein.',
        en: 'When a lot of magma drains from a reservoir, the rock above loses its support and collapses. This creates a large basin, a caldera. In 2018 the caldera on Kīlauea’s summit collapsed further in this way.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
  ],
  sources: [
    {
      title: { de: 'Kīlauea (332010)', en: 'Kīlauea (332010)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=332010',
      role: 'volcano-data',
    },
    {
      title: { de: 'Kīlauea', en: 'Kīlauea' },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/volcanoes/kilauea',
    },
    {
      title: { de: 'Geology and History of Kīlauea', en: 'Geology and History of Kīlauea' },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/volcanoes/kilauea/science/geology-and-history-kilauea',
    },
    {
      title: {
        de: '2018 Lower East Rift Zone Eruption and Summit Collapse',
        en: '2018 Lower East Rift Zone Eruption and Summit Collapse',
      },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/volcanoes/kilauea/science/2018-lower-east-rift-zone-eruption-and-summit-collapse-kilauea',
    },
    {
      title: {
        de: 'The 2018 rift eruption and summit collapse of Kīlauea Volcano',
        en: 'The 2018 rift eruption and summit collapse of Kīlauea Volcano',
      },
      publisher: { de: 'Neal, C. A. u. a., Science 363, 2019', en: 'Neal, C. A. et al., Science 363, 2019' },
      url: 'https://doi.org/10.1126/science.aav7046',
    },
    {
      title: {
        de: 'The 2018 Eruption of Kīlauea: Insights, Puzzles, and Opportunities for Volcano Science',
        en: 'The 2018 Eruption of Kīlauea: Insights, Puzzles, and Opportunities for Volcano Science',
      },
      publisher: {
        de: 'Anderson, K. R. u. a., Annual Review of Earth and Planetary Sciences 51, 2023',
        en: 'Anderson, K. R. et al., Annual Review of Earth and Planetary Sciences 51, 2023',
      },
      url: 'https://doi.org/10.1146/annurev-earth-031621-075925',
    },
    {
      title: { de: 'Volcano Watch: Where is magma stored at Kīlauea? (11.01.2024)', en: 'Volcano Watch: Where is magma stored at Kīlauea? (11 Jan 2024)' },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/observatories/hvo/news/volcano-watch-where-magma-stored-kilauea',
    },
    {
      title: { de: '2019–2020 Summit Water Lake', en: '2019–2020 Summit Water Lake' },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/volcanoes/kilauea/science/science-topics/2019-2020-summit-water',
    },
    {
      title: {
        de: 'Volcano Watch: One year of Kīlauea’s episodic summit fountaining (18.12.2025)',
        en: 'Volcano Watch: One year of Kīlauea’s episodic summit fountaining (18 Dec 2025)',
      },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/observatories/hvo/news/volcano-watch-one-year-kilaueas-episodic-summit-fountaining-highlighting',
    },
    {
      title: {
        de: 'Volcano Updates: Kīlauea (Bericht vom 17.12.2026)',
        en: 'Volcano Updates: Kīlauea (update of 17 Dec 2026)',
      },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/volcanoes/kilauea/volcano-updates',
    },
    {
      title: { de: 'Establishing the first U.S. volcano observatory', en: 'Establishing the first U.S. volcano observatory' },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/observatories/hawaiian-volcano-observatory/establishing-first-us-volcano-observatory',
    },
    {
      title: {
        de: 'Eruptions of Hawaiian Volcanoes: Past, Present, and Future (Alter der Inseln, Ausdehnung des Hotspots)',
        en: 'Eruptions of Hawaiian Volcanoes: Past, Present, and Future (ages of the islands, extent of the hotspot)',
      },
      publisher: {
        de: 'Tilling, R. I., Heliker, C. und Wright, T. L., U.S. Geological Survey, General Interest Publication',
        en: 'Tilling, R. I., Heliker, C. and Wright, T. L., U.S. Geological Survey, General Interest Publication',
      },
      url: 'https://pubs.usgs.gov/gip/hawaii/page12.html',
    },
    {
      title: {
        de: 'This Dynamic Earth: Hotspots und The long trail of the Hawaiian hotspot (mit der Überlieferung von Pele)',
        en: 'This Dynamic Earth: Hotspots and The long trail of the Hawaiian hotspot (with the tradition of Pele)',
      },
      publisher: { de: 'Kious, W. J. und Tilling, R. I., U.S. Geological Survey', en: 'Kious, W. J. and Tilling, R. I., U.S. Geological Survey' },
      url: 'https://pubs.usgs.gov/gip/dynamic/hotspots.html',
    },
    {
      title: {
        de: 'Volcano Watch: Island of Hawaiʻi sits at end of a long, old chain of 125 volcanoes (05.11.1993)',
        en: 'Volcano Watch: Island of Hawaiʻi sits at end of a long, old chain of 125 volcanoes (5 Nov 1993)',
      },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/news/volcano-watch-island-hawaii-sits-end-a-long-old-chain-125-volcanoes',
    },
    {
      title: { de: 'Eruption Viewing', en: 'Eruption Viewing' },
      publisher: { de: 'National Park Service, Hawaiʻi Volcanoes', en: 'National Park Service, Hawaiʻi Volcanoes' },
      url: 'https://www.nps.gov/havo/planyourvisit/eruption-viewing.htm',
    },
    {
      title: { de: 'Safety', en: 'Safety' },
      publisher: { de: 'National Park Service, Hawaiʻi Volcanoes', en: 'National Park Service, Hawaiʻi Volcanoes' },
      url: 'https://www.nps.gov/havo/planyourvisit/safety.htm',
    },
    KILAUEA_IMAGE_SOURCE,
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
