import { MAUNA_LOA_IMAGE, MAUNA_LOA_IMAGE_SOURCE } from './mauna-loa-image';
import { MAUNA_LOA_MAP_GEO } from './mauna-loa-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import { hawaiiMap } from './hawaii-plate-map';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Mauna Loa. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026, geprüft von
 * mr-blue am 19.12.2026.
 *
 * Strittig oder unsicher und deshalb vorsichtig formuliert:
 * - Lage des Hotspots: eine Fläche, kein Punkt (USGS: rund 200 Meilen breit, umfasst Mauna Loa, Kīlauea und
 *   Kamaʻehuakanaloa) → „ungefähr“ in der Bildunterschrift. Belege für Lage und Spur in scripts/detail-maps.config.mjs.
 * - Richtung der Plattenbewegung: USGS nennt „nordwestlich“ (Eruptions of Hawaiian Volcanoes) und „west-nordwestlich“
 *   (This Dynamic Earth) → „nach Nordwesten“; Geschwindigkeit wegen abweichender Angaben (7,5 bzw. 10 cm pro Jahr) nicht
 *   genannt.
 * - Zahl der Ausbrüche: USGS nennt heute 34 seit 1843; ältere Texte 33 → 34.
 * - Eingedrückter Meeresboden: USGS Volcano Watch 1998 („rund 8.000 m“, gemessen an der Durchbiegung der Kruste).
 * - Magmaspeicher in 3–4 km Tiefe: Poland u. a. 2014, aus Verformung und Erdbeben abgeleitet.
 * Keine Prognose, keine Warnstufe.
 */

export const MAUNA_LOA: VolcanoDetailContent = {
  id: 'mauna-loa',
  image: {
    ...MAUNA_LOA_IMAGE,
    alt: {
      de: 'Blick von den Hängen des Mauna Kea auf den Mauna Loa: ein sehr breiter, flach ansteigender, dunkler Berg unter Wolken, davor rötliche Schlackenkegel und trockenes Grasland',
      en: 'View from the slopes of Mauna Kea towards Mauna Loa: a very broad, gently rising dark mountain under clouds, with reddish cinder cones and dry grassland in front',
    },
  },
  plateSetting: {
    de: 'Mitten auf der Pazifischen Platte, über dem Hawaii-Hotspot, mehr als 3.200 km von der nächsten Plattengrenze entfernt',
    en: 'In the middle of the Pacific Plate, above the Hawaiian hotspot, more than 3,200 km from the nearest plate boundary',
  },
  essentials: [
    {
      de: 'Mauna Loa ist der größte aktive Vulkan der Erde. Er bedeckt rund die Hälfte der Insel Hawaiʻi.',
      en: 'Mauna Loa is the largest active volcano on Earth. It covers about half of the Island of Hawaiʻi.',
    },
    {
      de: 'Der größte Teil liegt unter Wasser: Vom Meeresboden bis zum Gipfel misst er rund 9.000 m, mehr als der Mount Everest über dem Meer.',
      en: 'Most of it lies under water: from the seafloor to the summit it measures about 9,000 m, more than Mount Everest rises above the sea.',
    },
    {
      de: 'Er ist ein Schildvulkan: Viele Ströme aus dünnflüssiger Lava haben einen flachen, breiten Berg aufgebaut. Sein Name bedeutet „langer Berg“.',
      en: 'It is a shield volcano: many flows of runny lava have built a low, broad mountain. Its name means “long mountain”.',
    },
    {
      de: 'Seit 1843 ist er 34-mal ausgebrochen, zuletzt vom 27. November bis 10. Dezember 2022.',
      en: 'It has erupted 34 times since 1843, most recently from 27 November to 10 December 2022.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Mauna Loa liegt mitten auf der Pazifischen Platte, mehr als 3.200 km von der nächsten Plattengrenze entfernt. Unter Hawaii liegt ein Hotspot: Aus großer Tiefe steigt heißes Gestein auf, schmilzt teilweise und liefert Magma.',
        en: 'Mauna Loa lies in the middle of the Pacific Plate, more than 3,200 km from the nearest plate boundary. Beneath Hawaii lies a hotspot: hot rock rises from great depth, partly melts and supplies magma.',
      },
      {
        de: 'Die Platte wandert über den Hotspot hinweg nach Nordwesten. Eine Insel wächst, solange sie über ihm liegt. Dann trägt die Platte sie fort, und ihre Vulkane werden ruhiger, bis sie erlöschen; manche brechen auch danach noch selten aus, wie der Haleakalā auf Maui. Deshalb werden die Inseln nach Nordwesten immer älter: Die Laven auf Kauaʻi sind 5,6 bis 3,8 Millionen Jahre alt, die auf der Insel Hawaiʻi jünger als 0,7 Millionen Jahre.',
        en: 'The plate moves north-west over the hotspot. An island grows as long as it sits above it. Then the plate carries it away, and its volcanoes grow quieter until they die out; some still erupt occasionally afterwards, like Haleakalā on Maui. That is why the islands get older and older towards the north-west: the lavas on Kauaʻi are 5.6 to 3.8 million years old, those on the Island of Hawaiʻi younger than 0.7 million years.',
      },
      {
        de: 'Die Insel Hawaiʻi besteht aus fünf Vulkanen. Mauna Loa begann vor rund 600.000 bis 1 Million Jahren am Meeresboden zu wachsen und tauchte vor rund 300.000 Jahren aus dem Meer auf. Er ist noch in der Phase, in der ein Schildvulkan den größten Teil seiner Masse aufbaut.',
        en: 'The Island of Hawaiʻi is made up of five volcanoes. Mauna Loa began to grow on the seafloor about 600,000 to 1 million years ago and rose out of the sea about 300,000 years ago. It is still in the stage in which a shield volcano builds up most of its mass.',
      },
    ],
    map: hawaiiMap(MAUNA_LOA_MAP_GEO, 'mauna-loa'),
  },
  structure: crossSectionFromTemplate('shield', {
    title: {
      de: 'Querschnitt durch Mauna Loa von West nach Ost',
      en: 'Cross-section through Mauna Loa from west to east',
    },
    height: 1.4,
    seaLevel: 236 / 440,
    sides: {
      west: { de: 'West · Kona-Küste', en: 'West · Kona coast' },
      east: { de: 'Ost · Hilo', en: 'East · Hilo' },
    },
    overrides: {
      magma: {
        label: { de: 'Magmaspeicher', en: 'Magma reservoir' },
        text: {
          de: 'Rund 3 bis 4 km unter der Gipfelcaldera sammelt sich Magma. Das zeigen Messungen, wie sich der Boden hebt und senkt, und die Lage von Erdbeben.',
          en: 'Magma collects about 3 to 4 km beneath the summit caldera. Measurements of how the ground rises and sinks, and the positions of earthquakes, show this.',
        },
        shape: { d: 'M434 246A46 9 0 1 0 526 246A46 9 0 1 0 434 246Z', material: 'magma' },
        marker: [414, 246],
      },
      conduit: {
        label: { de: 'Aufstieg des Magmas', en: 'Rising magma' },
        text: {
          de: 'Aus dem Erdmantel steigt Magma durch die Pazifische Platte in den Vulkan auf. Es füllt den Magmaspeicher und bricht am Gipfel oder an den Flanken aus.',
          en: 'Magma rises from the mantle through the Pacific Plate into the volcano. It fills the magma reservoir and erupts at the summit or on the flanks.',
        },
        marker: [480, 376],
      },
      crater: {
        label: { de: 'Gipfelcaldera Mokuʻāweoweo', en: 'Mokuʻāweoweo summit caldera' },
        text: {
          de: 'Auf dem Gipfel liegt ein eingesunkener Kessel, rund 5 mal 3,2 km groß. Sein Boden liegt rund 180 m unter dem westlichen Rand. 2022 begann der Ausbruch hier.',
          en: 'On the summit lies a sunken basin, about 5 by 3.2 km across. Its floor is about 180 m below the western rim. The 2022 eruption began here.',
        },
      },
      flows: {
        label: { de: 'Junge Lavaströme', en: 'Young lava flows' },
        text: {
          de: 'Rund 90 % der Oberfläche sind mit Lava bedeckt, die in den letzten 4.000 Jahren ausgeflossen ist. Ströme aus dünnflüssiger Lava haben den flachen Schild Schicht für Schicht aufgebaut.',
          en: 'About 90 % of the surface is covered by lava that flowed out in the last 4,000 years. Flows of runny lava have built the low shield layer by layer.',
        },
        shape: {
          d: 'M300 236L400 199L452 182L452 191L400 208L300 245Z M508 182L560 199L660 236L660 245L560 208L508 191Z',
          material: 'lava',
        },
        marker: [340, 196],
      },
      sea: {
        label: { de: 'Pazifik', en: 'Pacific Ocean' },
        text: {
          de: 'Rund um die Insel ist der Pazifik tief. Die Flanken des Vulkans reichen noch rund 5.000 m unter den Meeresspiegel bis zum Meeresboden.',
          en: 'The Pacific is deep all around the island. The volcano’s flanks continue about 5,000 m below sea level down to the seafloor.',
        },
      },
    },
    extraParts: [
      {
        after: 'conduit',
        part: {
          id: 'rift',
          label: { de: 'Riftzone', en: 'Rift zone' },
          text: {
            de: 'Vom Gipfel ziehen zwei Riftzonen die Flanken hinab, nach Nordosten und nach Südwesten. Das sind Zonen voller Spalten, in die Magma seitlich eindringt. 1984 und 2022 brach es an der Nordost-Riftzone aus.',
            en: 'Two rift zones run down the flanks from the summit, to the north-east and to the south-west. They are zones full of cracks into which magma pushes sideways. In 1984 and 2022 it erupted on the Northeast Rift Zone.',
          },
          shape: { d: 'M522 242L608 214L616 218L528 251Z', material: 'conduit' },
          marker: [604, 248],
        },
      },
      {
        after: 'sea',
        part: {
          id: 'submarine',
          label: { de: 'Der Vulkan unter Wasser', en: 'The volcano under water' },
          text: {
            de: 'Über dem Meer ragt Mauna Loa 4.169 m auf. Unter dem Meeresspiegel geht er noch rund 5.000 m weiter. Der größte Teil des Vulkans liegt also unter Wasser.',
            en: 'Above the sea Mauna Loa rises 4,169 m. Below sea level it continues for about another 5,000 m. So most of the volcano lies under water.',
          },
          // Unterwasserteil des Schilds; das Loch um den Magmaspeicher (gegenläufiger Umlauf) lässt ihn sichtbar.
          shape: {
            d: 'M0 300L160 278L299 236L661 236L800 278L960 300Z M434 246A46 9 0 1 0 526 246A46 9 0 1 0 434 246Z',
            material: 'strata',
          },
          marker: [200, 286],
        },
      },
      {
        after: 'submarine',
        part: {
          id: 'depression',
          label: { de: 'Eingedrückter Meeresboden', en: 'Pressed-down seafloor' },
          text: {
            de: 'Mauna Loa ist so schwer, dass er den Meeresboden unter sich um rund 8.000 m nach unten gedrückt hat. Vom eingedrückten Boden bis zum Gipfel misst der Vulkan rund 17.000 m.',
            en: 'Mauna Loa is so heavy that it has pushed the seafloor beneath it down by about 8,000 m. From this pressed-down floor to the summit the volcano measures about 17,000 m.',
          },
          shape: { d: 'M40 300L920 300C760 356 200 356 40 300Z', material: 'lava' },
          marker: [300, 324],
        },
      },
      {
        after: 'depression',
        part: {
          id: 'hotspot',
          label: { de: 'Magma aus dem Hotspot', en: 'Magma from the hotspot' },
          text: {
            de: 'Unter Hawaii steigt heißes Gestein aus großer Tiefe auf und schmilzt teilweise. So entsteht das Magma, das Mauna Loa und die anderen jungen Vulkane der Insel speist.',
            en: 'Beneath Hawaii hot rock rises from great depth and partly melts. This produces the magma that feeds Mauna Loa and the island’s other young volcanoes.',
          },
          shape: { d: 'M330 402A150 20 0 1 0 630 402A150 20 0 1 0 330 402Z', material: 'magma' },
          marker: [380, 402],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -298000,
      approximate: true,
      text: {
        de: 'Vor rund 300.000 Jahren taucht Mauna Loa aus dem Meer auf. Am Meeresboden wuchs er schon Hunderttausende Jahre zuvor.',
        en: 'About 300,000 years ago Mauna Loa rises out of the sea. It had already been growing on the seafloor for hundreds of thousands of years.',
      },
    },
    {
      from: 1843,
      text: {
        de: 'Erster gut beschriebener Ausbruch. Seitdem zählt man 34 Ausbrüche.',
        en: 'First well-documented eruption. Since then 34 eruptions have been counted.',
      },
    },
    {
      from: 1880,
      to: 1881,
      text: {
        de: 'Ein Lavastrom fließt bis in das Gebiet der heutigen Stadt Hilo.',
        en: 'A lava flow reaches the area of today’s town of Hilo.',
      },
    },
    {
      from: 1950,
      text: {
        de: 'Vom 1. bis 23. Juni: schnellster großer Ausbruch an der Südwest-Riftzone. Lava erreicht schon nach wenigen Stunden das Meer.',
        en: '1 to 23 June: the fastest large eruption, on the Southwest Rift Zone. Lava reaches the sea after only a few hours.',
      },
    },
    {
      from: 1975,
      text: {
        de: 'Nach 25 Jahren Pause bricht Mauna Loa wieder aus.',
        en: 'After a 25-year pause Mauna Loa erupts again.',
      },
    },
    {
      from: 1984,
      text: {
        de: 'Ausbruch an der Nordost-Riftzone. Die Lava kommt bis auf rund 6 km an Hilo heran; am 15. April endet der Ausbruch.',
        en: 'Eruption on the Northeast Rift Zone. The lava comes to within about 6 km of Hilo; the eruption ends on 15 April.',
      },
    },
    {
      from: 2022,
      text: {
        de: 'Letzter Ausbruch, vom 27. November bis 10. Dezember: nach 38 Jahren, der längsten bekannten Pause. Lava fließt bis auf 2,8 km an die Inselstraße Daniel K. Inouye Highway heran.',
        en: 'Most recent eruption, from 27 November to 10 December: after 38 years, the longest pause on record. Lava flows to within 2.8 km of the Daniel K. Inouye Highway across the island.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der schnelle Ausbruch von 1950', en: 'The fast eruption of 1950' },
    paragraphs: [
      {
        de: 'Am Abend des 1. Juni 1950, um 21:04 Uhr, riss an der Südwest-Riftzone in über 3.000 m Höhe eine 2,4 km lange Spalte auf. Lava schoss heraus und floss die steile Westflanke hinab.',
        en: 'On the evening of 1 June 1950, at 9:04 pm, a 2.4 km long fissure tore open on the Southwest Rift Zone at more than 3,000 m altitude. Lava gushed out and flowed down the steep western flank.',
      },
      {
        de: 'Der erste Strom raste im Schnitt mit fast 10 km/h bergab. Er erreichte um 0:30 Uhr die Inselstraße und zerstörte einen Teil des Dorfes Hoʻokena-mauka. Ein anderer Strom erreichte schon um 1:02 Uhr das Meer.',
        en: 'The first flow raced downhill at an average of almost 10 km/h. At 12:30 am it reached the island highway and destroyed part of the village of Hoʻokena-mauka. Another flow reached the sea as early as 1:02 am.',
      },
      {
        de: 'Bis zum 23. Juni flossen sechs große Lavaströme, zusammen rund eine Milliarde Tonnen Lava. Sie zerstörten etwa zwei Dutzend Gebäude und begruben mehr als 1,6 km Straße. Niemand kam ums Leben.',
        en: 'By 23 June six large lava flows had poured out, together about a billion tonnes of lava. They destroyed about two dozen buildings and buried more than 1.6 km of highway. No one died.',
      },
    ],
  },
  people: [
    {
      title: { de: 'Klimamessung auf dem Vulkan', en: 'Climate measurements on the volcano' },
      text: {
        de: 'An der Nordflanke misst ein Observatorium der US-Wetterbehörde NOAA seit den 1950er-Jahren die Luft, etwa ihren Gehalt an Kohlendioxid. 2022 begrub Lava rund 1,6 km der Zufahrt und zerstörte 60 Strommasten. Die Messungen zogen vorübergehend auf den Mauna Kea um und fielen nur 10 Tage aus.',
        en: 'On the north flank an observatory of the US agency NOAA has measured the air since the 1950s, for example its carbon dioxide content. In 2022 lava buried about 1.6 km of the access road and destroyed 60 power poles. The measurements moved temporarily to Mauna Kea and were interrupted for only 10 days.',
      },
    },
    {
      title: { de: 'Hilo in Gefahr', en: 'Hilo under threat' },
      text: {
        de: 'Sieben Lavaströme des Mauna Loa haben schon die Stadt Hilo bedroht. Der Strom von 1880 bis 1881 floss bis in das heutige Stadtgebiet. Fast die Hälfte der Ausbrüche wanderte hangabwärts in Richtung Hilo oder Hawaiian Ocean View Estates im Südwesten.',
        en: 'Seven Mauna Loa lava flows have already threatened the town of Hilo. The flow of 1880 to 1881 reached today’s town area. Almost half of the eruptions moved downslope towards Hilo or towards Hawaiian Ocean View Estates in the south-west.',
      },
    },
    {
      title: { de: 'Wenig Zeit zur Flucht', en: 'Little time to escape' },
      text: {
        de: 'Bricht Mauna Loa an der Nordost-Riftzone aus, bleiben oft Tage bis Wochen, um sich vorzubereiten. An der steilen Südwest-Riftzone sind es manchmal nur Stunden.',
        en: 'When Mauna Loa erupts on the Northeast Rift Zone, there are often days to weeks to prepare. On the steep Southwest Rift Zone there are sometimes only hours.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Das Hawaiian Volcano Observatory des USGS überwacht Mauna Loa mit Seismometern, GPS-Stationen, Gasmessungen und Kameras. Seit Dezember 2022 ist der Vulkan nicht mehr ausgebrochen.',
        en: 'The USGS Hawaiian Volcano Observatory monitors Mauna Loa with seismometers, GPS stations, gas measurements and cameras. The volcano has not erupted since December 2022.',
      },
      {
        de: 'Laut dem Bericht vom 3. Dezember 2026 gab es im November weniger Erdbeben als im Oktober, wie in den letzten zwei Jahren üblich. Der Gipfel hebt sich leicht, Gase und Temperaturen an der Südwest-Riftzone liegen im normalen Bereich.',
        en: 'According to the update of 3 December 2026 there were fewer earthquakes in November than in October, as usual over the past two years. The summit is rising slightly, and gases and temperatures on the Southwest Rift Zone are at normal levels.',
      },
      {
        de: 'Mauna Loa ist ein aktiver Vulkan und wird nach Einschätzung des Observatoriums wieder ausbrechen; wann, lässt sich nicht vorhersagen. Die größten Gefahren sind schnelle Lavaströme, Erdbeben, vulkanische Gase und Dunst (Vog) und in seltenen Fällen explosive Ausbrüche mit Asche. Aktuelle Hinweise gibt das Observatorium.',
        en: 'Mauna Loa is an active volcano and, according to the observatory, will erupt again; when cannot be predicted. The main hazards are fast lava flows, earthquakes, volcanic gases and haze (vog) and, rarely, explosive eruptions with ash. The observatory provides current information.',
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
        de: 'Der Gipfel gehört zum Hawaiʻi-Volcanoes-Nationalpark. Nach Unwettern sind manche Straßen und Wege länger gesperrt; vorher die Hinweise des Parks lesen.',
        en: 'The summit is part of Hawaiʻi Volcanoes National Park. After storms some roads and trails stay closed for a long time; check the park’s notices before you go.',
      },
    },
    {
      title: { de: 'Zum Gipfel', en: 'To the summit' },
      text: {
        de: 'Zum Gipfel führen anstrengende Wanderungen über Lava. Der kürzeste Weg beginnt oberhalb des Mauna-Loa-Observatoriums und ist rund 10 km lang. Für Übernachtungen in den Hütten braucht man eine Genehmigung des Parks.',
        en: 'Strenuous hikes across lava lead to the summit. The shortest route starts above Mauna Loa Observatory and is about 10 km long. For overnight stays in the cabins you need a permit from the park.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'In der Höhe droht Höhenkrankheit; dann hilft nur Absteigen. Nachts friert es das ganze Jahr, Schnee und Sturm sind jederzeit möglich. 3 bis 4 Liter Wasser pro Person und Tag mitnehmen.',
        en: 'At altitude there is a risk of altitude sickness; the only cure is to descend. It freezes at night all year round, and snow and storms are possible at any time. Carry 3 to 4 litres of water per person per day.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Ein Riese aus Lava', en: 'A giant made of lava' },
      text: {
        de: 'Mauna Loa enthält mindestens 75.000 km³ Gestein. Über dem Meer bedeckt er rund 5.100 km², unter Wasser eine noch größere Fläche.',
        en: 'Mauna Loa contains at least 75,000 km³ of rock. Above the sea it covers about 5,100 km², and an even larger area under water.',
      },
    },
    {
      title: { de: 'Schneller als ein Jogger', en: 'Faster than a jogger' },
      text: {
        de: 'Ein Lavastrom von 1950 floss im Schnitt mit fast 10 km/h den Berg hinab, so schnell wie ein Mensch beim Joggen.',
        en: 'A lava flow in 1950 ran down the mountain at an average of almost 10 km/h, as fast as a person jogging.',
      },
    },
    {
      title: { de: '38 Jahre Pause', en: 'A 38-year pause' },
      text: {
        de: 'Bis 1950 brach Mauna Loa im Schnitt alle 3,5 Jahre aus. Zwischen 1984 und 2022 lagen 38 Jahre, die längste Pause seit Beginn der Aufzeichnungen.',
        en: 'Until 1950 Mauna Loa erupted on average every 3.5 years. Between 1984 and 2022 there were 38 years, the longest pause on record.',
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
      title: { de: 'Schildvulkane', en: 'Shield volcanoes' },
      text: {
        de: 'Dünnflüssige Lava fließt weit, bevor sie erstarrt. So wachsen flache, breite Vulkane, die aussehen wie ein liegender Schild. Mauna Loa ist der größte aktive von ihnen.',
        en: 'Runny lava flows a long way before it cools. This builds low, broad volcanoes that look like a shield lying on the ground. Mauna Loa is the largest active one.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Wenn Lava schnell ist', en: 'When lava is fast' },
      text: {
        de: 'Lava ist meist so langsam, dass Menschen fliehen können. Auf steilen Hängen und bei großen Mengen kann sie aber schnell werden. Dann zählt jede Stunde Vorwarnzeit.',
        en: 'Lava is usually slow enough for people to escape. But on steep slopes and in large volumes it can become fast. Then every hour of warning counts.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Mauna Loa (332020)', en: 'Mauna Loa (332020)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=332020',
      role: 'volcano-data',
    },
    {
      title: { de: 'Mauna Loa', en: 'Mauna Loa' },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/volcanoes/mauna-loa',
    },
    {
      title: { de: 'Geology and History of Mauna Loa', en: 'Geology and History of Mauna Loa' },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/volcanoes/mauna-loa/science/geology-and-history-mauna-loa',
    },
    {
      title: {
        de: 'Frequently Asked Questions about Mauna Loa Volcano',
        en: 'Frequently Asked Questions about Mauna Loa Volcano',
      },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/observatories/hawaiian-volcano-observatory/frequently-asked-questions-about-mauna-loa-volcano',
    },
    {
      title: { de: 'Volcano Watch: How high is Mauna Loa? (20.08.1998)', en: 'Volcano Watch: How high is Mauna Loa? (20 Aug 1998)' },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/news/volcano-watch-how-high-mauna-loa',
    },
    {
      title: {
        de: 'November 27 – December 10, 2022 Eruption of Mauna Loa',
        en: 'November 27 – December 10, 2022 Eruption of Mauna Loa',
      },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/volcanoes/mauna-loa/science/november-27-december-10-2022-eruption-mauna-loa',
    },
    {
      title: {
        de: 'Volcano Updates: Mauna Loa (Bericht vom 03.12.2026)',
        en: 'Volcano Updates: Mauna Loa (update of 3 Dec 2026)',
      },
      publisher: { de: 'Hawaiian Volcano Observatory, USGS', en: 'Hawaiian Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/volcanoes/mauna-loa/volcano-updates',
    },
    {
      title: {
        de: 'Magma supply, storage, and transport at shield-stage Hawaiian volcanoes (Professional Paper 1801, Kapitel 5)',
        en: 'Magma supply, storage, and transport at shield-stage Hawaiian volcanoes (Professional Paper 1801, chapter 5)',
      },
      publisher: {
        de: 'Poland, M. P., Miklius, A. und Montgomery-Brown, E. K., U.S. Geological Survey, 2014',
        en: 'Poland, M. P., Miklius, A. and Montgomery-Brown, E. K., U.S. Geological Survey, 2014',
      },
      url: 'https://doi.org/10.3133/pp18015',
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
        de: 'This Dynamic Earth: Hotspots und The long trail of the Hawaiian hotspot',
        en: 'This Dynamic Earth: Hotspots and The long trail of the Hawaiian hotspot',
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
      title: { de: '1950 Eruption of Mauna Loa', en: '1950 Eruption of Mauna Loa' },
      publisher: { de: 'National Park Service, Hawaiʻi Volcanoes', en: 'National Park Service, Hawaiʻi Volcanoes' },
      url: 'https://www.nps.gov/havo/learn/nature/mauna-loa-1950.htm',
    },
    {
      title: { de: 'Mauna Loa', en: 'Mauna Loa' },
      publisher: { de: 'National Park Service, Hawaiʻi Volcanoes', en: 'National Park Service, Hawaiʻi Volcanoes' },
      url: 'https://www.nps.gov/havo/learn/nature/mauna-loa.htm',
    },
    {
      title: {
        de: 'One year after the eruption, Mauna Loa Observatory has resumed key science activities (13.12.2023)',
        en: 'One year after the eruption, Mauna Loa Observatory has resumed key science activities (13 Dec 2023)',
      },
      publisher: { de: 'NOAA Research', en: 'NOAA Research' },
      url: 'https://research.noaa.gov/one-year-after-the-eruption-mauna-loa-observatory-has-resumed-key-science-activities/',
    },
    {
      title: { de: 'Mauna Loa Baseline Observatory', en: 'Mauna Loa Baseline Observatory' },
      publisher: { de: 'NOAA Global Monitoring Laboratory', en: 'NOAA Global Monitoring Laboratory' },
      url: 'https://gml.noaa.gov/obop/mlo/',
    },
    {
      title: { de: 'Mauna Loa Backcountry Hiking', en: 'Mauna Loa Backcountry Hiking' },
      publisher: { de: 'National Park Service, Hawaiʻi Volcanoes', en: 'National Park Service, Hawaiʻi Volcanoes' },
      url: 'https://www.nps.gov/havo/planyourvisit/hike_maunaloa.htm',
    },
    {
      title: {
        de: 'Most of Hawaiʻi Volcanoes National Park reopens (28.08.2026)',
        en: 'Most of Hawaiʻi Volcanoes National Park reopens (28 Aug 2026)',
      },
      publisher: { de: 'National Park Service, Hawaiʻi Volcanoes', en: 'National Park Service, Hawaiʻi Volcanoes' },
      url: 'https://www.nps.gov/havo/learn/news/20260828-nr-most-of-park-reopens.htm',
    },
    MAUNA_LOA_IMAGE_SOURCE,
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
