import { EYJAFJALLAJOKULL_IMAGE, EYJAFJALLAJOKULL_IMAGE_SOURCE } from './eyjafjallajokull-image';
import { EYJAFJALLAJOKULL_MAP_GEO } from './eyjafjallajokull-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Eyjafjallajökull. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026,
 * Prüfung durch mr-blue steht aus.
 *
 * Strittig oder unsicher und deshalb vorsichtig formuliert:
 * - Ausbruch um 920: nur aus Bodenprofilen erschlossen („vermutlich“).
 * - Ausbruch 1612: Jahr 1612 oder 1613, keine Ablagerungen sicher zugeordnet („vermutlich“).
 * - Zahl der gestrichenen Flüge: ICAO-Bericht und Eurocontrol „rund 100.000“; andere Angaben bis 107.000 → „rund“.
 * - Zahl der Reisenden: Eurocontrol „rund 10 Millionen“; Oxford Economics 7 Millionen → „Millionen“.
 * - Zahl der Evakuierten: nicht belegt, deshalb nicht genannt.
 */
export const EYJAFJALLAJOKULL: VolcanoDetailContent = {
  id: 'eyjafjallajokull',
  image: {
    ...EYJAFJALLAJOKULL_IMAGE,
    alt: {
      de: 'Der verschneite Eyjafjallajökull am 17. April 2010: Über dem Gipfel türmt sich eine helle Wolke aus Dampf und Asche, im Vordergrund Wiesen und Bauernhöfe',
      en: 'The snow-covered Eyjafjallajökull on 17 April 2010: a pale cloud of steam and ash towers above the summit, with meadows and farms in the foreground',
    },
  },
  plateSetting: {
    de: 'Auf Island, wo die Nordamerikanische und die Eurasische Platte auseinanderdriften; in einer Seitenzone südlich der Östlichen Vulkanzone',
    en: 'In Iceland, where the North American and Eurasian plates drift apart; in a flank zone south of the Eastern Volcanic Zone',
  },
  essentials: [
    {
      de: 'Der Eyjafjallajökull ist ein Vulkan unter einem Gletscher im Süden Islands.',
      en: 'Eyjafjallajökull is a volcano beneath a glacier in the south of Iceland.',
    },
    {
      de: 'Im April 2010 brach er unter rund 200 m dickem Eis aus. Schmelzwasser und Magma erzeugten viel feine Asche.',
      en: 'In April 2010 it erupted beneath ice about 200 m thick. Meltwater and magma produced a lot of fine ash.',
    },
    {
      de: 'Der Wind trug die Asche nach Europa. Rund 100.000 Flüge fielen aus, die meisten in den ersten fünf Tagen.',
      en: 'The wind carried the ash to Europe. About 100,000 flights were cancelled, most of them in the first five days.',
    },
    {
      de: 'Für einen Vulkan war der Ausbruch nur mittelgroß. Seine Folgen waren so groß, weil er mitten unter einer der verkehrsreichsten Flugrouten der Welt lag.',
      en: 'For a volcano the eruption was only medium-sized. Its effects were so large because it sat right below some of the busiest air routes in the world.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Island liegt auf dem Mittelatlantischen Rücken. Hier driften die Nordamerikanische und die Eurasische Platte auseinander, zusammen um rund 2 cm im Jahr. In die Lücke steigt heißes Gestein aus dem Erdmantel auf und schmilzt teilweise. Unter Island steigt zudem außergewöhnlich viel heißes Gestein auf. Deshalb ragt der Rücken hier als Insel aus dem Meer.',
        en: 'Iceland lies on the Mid-Atlantic Ridge. Here the North American and Eurasian plates drift apart, by about 2 cm a year in total. Hot rock from the mantle rises into the gap and partly melts. In addition, an unusually large amount of hot rock rises beneath Iceland. That is why the ridge rises out of the sea as an island here.',
      },
      {
        de: 'Die meisten Vulkane Islands liegen in Zonen, in denen die Platten auseinanderweichen. Der Eyjafjallajökull liegt südlich davon in einer Seitenzone. Dort reißt die Kruste kaum auf, aber trotzdem steigt Magma auf. Zu dieser Zone gehören auch die Nachbarvulkane Katla und die Westmännerinseln.',
        en: 'Most of Iceland’s volcanoes lie in zones where the plates move apart. Eyjafjallajökull lies south of them in a flank zone. There the crust hardly splits apart, yet magma still rises. The neighbouring volcanoes Katla and the Westman Islands also belong to this zone.',
      },
    ],
    map: {
      geo: EYJAFJALLAJOKULL_MAP_GEO,
      volcanoes: [
        {
          id: 'hekla',
          name: { de: 'Hekla', en: 'Hekla' },
          labelOffset: [-12, -8],
          labelAnchor: 'end',
        },
        {
          id: 'torfajokull',
          name: { de: 'Torfajökull', en: 'Torfajökull' },
          labelOffset: [10, -6],
        },
        {
          id: 'tindfjallajokull',
          name: { de: 'Tindfjallajökull', en: 'Tindfjallajökull' },
          labelOffset: [-10, 4],
          labelAnchor: 'end',
        },
        {
          id: 'eyjafjallajokull',
          name: { de: 'Eyjafjallajökull', en: 'Eyjafjallajökull' },
          main: true,
          labelOffset: [-14, 20],
          labelAnchor: 'end',
        },
        { id: 'katla', name: { de: 'Katla', en: 'Katla' }, labelOffset: [10, 16] },
        {
          id: 'vestmannaeyjar',
          name: { de: 'Westmännerinseln', en: 'Westman Islands' },
          labelOffset: [10, 16],
        },
        {
          id: 'grimsvotn',
          name: { de: 'Grímsvötn', en: 'Grímsvötn' },
          labelOffset: [-28, 20],
        },
      ],
      motion: {
        from: [560, 300],
        to: [606, 312],
        label: {
          x: 630,
          y: 338,
          anchor: 'end',
          text: { de: 'Plattenbewegung', en: 'Plate motion' },
          tone: 'plate',
          small: true,
        },
      },
      labels: [
        { x: 520, y: 236, text: { de: 'Island', en: 'Iceland' }, tone: 'land', anchor: 'middle' },
        {
          x: 420,
          y: 420,
          text: { de: 'Atlantik', en: 'Atlantic' },
          tone: 'muted',
          anchor: 'middle',
        },
        {
          x: 150,
          y: 150,
          text: { de: 'Nordamerikanische Platte', en: 'North American Plate' },
          tone: 'plate',
          anchor: 'middle',
        },
        {
          x: 630,
          y: 190,
          text: { de: 'Eurasische Platte', en: 'Eurasian Plate' },
          tone: 'plate',
          anchor: 'end',
        },
      ],
      caption: {
        de: 'Auf Island driften die Nordamerikanische und die Eurasische Platte auseinander, zusammen um rund 2 cm im Jahr. Die durchgezogene Linie zeigt die Grenze im vereinfachten Modell PB2002. Östlich der Hekla zieht sie nach Nordosten durch die Östliche Vulkanzone; dort zeigen die Pfeilpaare vereinfacht das Auseinanderdriften. Westlich davon führt sie durch die Südisländische Erdbebenzone, in der die Platten aneinander vorbeigleiten, und weiter über die Halbinsel Reykjanes ins Meer. Das Modell zeigt nur eine Linie; in Wirklichkeit verteilt sich die Grenze auf mehrere Zonen. Der Eyjafjallajökull, die Katla und die Westmännerinseln liegen südlich davon in einer Seitenzone. Oben rechts liegt der Grímsvötn unter dem Vatnajökull, in der Östlichen Vulkanzone. Der Pfeil unten rechts zeigt, wie sich die Eurasische gegenüber der Nordamerikanischen Platte bewegt.',
        en: 'In Iceland the North American and Eurasian plates drift apart, by about 2 cm a year in total. The solid line shows the boundary in the simplified PB2002 model. East of Hekla it runs north-eastwards through the Eastern Volcanic Zone, where the pairs of arrows show, simplified, the plates moving apart. West of it, it runs through the South Iceland Seismic Zone, where the plates slide past each other, and on across the Reykjanes Peninsula into the sea. The model shows a single line; in reality the boundary is split between several zones. Eyjafjallajökull, Katla and the Westman Islands lie south of it in a flank zone. At the top right, Grímsvötn lies beneath Vatnajökull, in the Eastern Volcanic Zone. The arrow at the bottom right shows how the Eurasian Plate moves relative to the North American Plate.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Eyjafjallajökull von Nord nach Süd',
      en: 'Cross-section through Eyjafjallajökull from north to south',
    },
    height: 0.85,
    craterWidth: 1.3,
    sides: {
      west: { de: 'Nord · Þórsmörk', en: 'North · Þórsmörk' },
      east: { de: 'Süd · Küste', en: 'South · Coast' },
    },
    overrides: {
      magma: {
        label: { de: 'Magma in der Kruste', en: 'Magma in the crust' },
        text: {
          de: 'Schon 1994 und 1999 drang Magma in die Kruste unter dem Berg ein, ohne auszubrechen. 2010 traf frisches Magma in einigen Kilometern Tiefe auf älteres Magma, vermutlich einen Rest des Ausbruchs von 1821 bis 1823.',
          en: 'As early as 1994 and 1999, magma pushed into the crust beneath the mountain without erupting. In 2010 fresh magma met older magma a few kilometres down, probably left over from the eruption of 1821 to 1823.',
        },
      },
      conduit: {
        text: {
          de: 'Im März 2010 stieg Magma zuerst an der Ostflanke auf, am Pass Fimmvörðuháls. Mitte April fand es den Weg zum Gipfel.',
          en: 'In March 2010 magma first rose on the eastern flank, at the Fimmvörðuháls pass. In mid-April it found its way to the summit.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Unter dem Eis liegt ein rund 2,5 km breiter Gipfelkrater. Hier begann am 14. April 2010 der Hauptausbruch.',
          en: 'Beneath the ice lies a summit crater about 2.5 km wide. The main eruption began here on 14 April 2010.',
        },
        marker: [480, 62],
      },
      layers: {
        text: {
          de: 'Der Berg ist aus vielen Lagen von Lava und Asche gewachsen. Er ist rund 25 km lang und 15 km breit.',
          en: 'The mountain grew from many layers of lava and ash. It is about 25 km long and 15 km wide.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'glacier',
          label: { de: 'Gletscher', en: 'Glacier' },
          text: {
            de: 'Eine Eiskappe von heute rund 64 km² (2010 noch rund 72 km²) bedeckt den Berg oberhalb von etwa 800 bis 900 m. Im Gipfelkrater war das Eis vor 2010 bis zu rund 200 m dick. Schmilzt ein Ausbruch das Eis, rasen Schmelzwasserfluten ins Tal, sogenannte Gletscherläufe.',
            en: 'An ice cap of about 64 km² today (about 72 km² in 2010) covers the mountain above roughly 800 to 900 m. In the summit crater the ice was up to about 200 m thick before 2010. When an eruption melts the ice, meltwater floods race down into the valley, known as glacial outburst floods.',
          },
          shape: {
            d: 'M350 205L410 145L440 111L449 99L467 111L480 115L493 111L511 99L520 111L550 145L610 205L550 136L520 102L511 90L480 88L449 90L440 102L410 136Z',
            material: 'ice',
          },
          marker: [404, 128],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 920,
      approximate: true,
      text: {
        de: 'Vermutlich Ausbruch an einer Spalte am Nordwesthang, etwa zur selben Zeit wie ein Ausbruch der Katla.',
        en: 'Probably an eruption from a fissure on the north-western slope, at about the same time as an eruption of Katla.',
      },
    },
    {
      from: 1612,
      approximate: true,
      text: {
        de: 'Ausbruch mit einem Gletscherlauf, 1612 oder 1613. Ablagerungen dazu sind nicht sicher gefunden.',
        en: 'Eruption with a glacial outburst flood, in 1612 or 1613. No deposits have been securely linked to it.',
      },
    },
    {
      from: 1821,
      to: 1823,
      text: {
        de: 'Ausbruch mit Unterbrechungen über mehr als ein Jahr, mit Ascheregen und kleinen Gletscherläufen.',
        en: 'An eruption with pauses lasting more than a year, with ash fall and small glacial outburst floods.',
      },
    },
    {
      from: 1994,
      text: {
        de: 'Erdbebenschwärme: Magma dringt in die Kruste unter dem Berg ein, ohne auszubrechen. 1999 wiederholt sich das.',
        en: 'Earthquake swarms: magma pushes into the crust beneath the mountain without erupting. This happens again in 1999.',
      },
    },
    {
      from: 2010,
      text: {
        de: 'Am 20. März öffnet sich an der Ostflanke, am Pass Fimmvörðuháls, eine Spalte. Bis zum 12. April sprudeln dort Lavafontänen.',
        en: 'On 20 March a fissure opens on the eastern flank, at the Fimmvörðuháls pass. Lava fountains play there until 12 April.',
      },
    },
    {
      from: 2010,
      text: {
        de: 'Letzter Ausbruch, 14. April bis 22. Mai: Der Gipfel bricht unter dem Eis aus. Gletscherläufe fluten Täler, die Aschewolke legt den Flugverkehr in weiten Teilen Europas lahm. Rund 100.000 Flüge fallen aus.',
        en: 'Most recent eruption, 14 April to 22 May: the summit erupts beneath the ice. Glacial floods surge through valleys, and the ash cloud grounds air traffic across large parts of Europe. About 100,000 flights are cancelled.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch von 2010', en: 'The eruption of 2010' },
    paragraphs: [
      {
        de: 'Seit Anfang 2010 bebte unter dem Eyjafjallajökull immer wieder die Erde. Messungen zeigten, dass Magma in den Berg drückte. Am 20. März riss an der Ostflanke eine kurze Spalte auf. Lavafontänen schossen 150 bis 200 m hoch. Tausende kamen, um das Schauspiel zu sehen.',
        en: 'From early 2010 the ground beneath Eyjafjallajökull shook again and again. Measurements showed that magma was pushing into the mountain. On 20 March a short fissure tore open on the eastern flank. Lava fountains shot 150 to 200 m high. Thousands came to watch the spectacle.',
      },
      {
        de: 'Am 12. April war dieser Ausbruch vorbei. Nur anderthalb Tage später, in der Nacht zum 14. April, brach der Gipfel unter rund 200 m dickem Eis aus. Die Menschen am Fuß des Vulkans wurden noch in der Nacht in Sicherheit gebracht. Das Eis schmolz, und Gletscherläufe stürzten ins Tal des Flusses Markarfljót. Arbeiter rissen mit Baggern Lücken in die Hauptstraße, damit das Wasser abfließen konnte.',
        en: 'By 12 April this eruption was over. Only a day and a half later, in the night of 14 April, the summit erupted beneath ice about 200 m thick. The people at the foot of the volcano were evacuated during the night. The ice melted, and glacial floods poured into the valley of the Markarfljót river. Workers used bulldozers to break gaps in the main road so the water could drain away.',
      },
      {
        de: 'Wo Magma und Schmelzwasser aufeinandertrafen, zersprang das Magma in feinste Asche. Die Aschesäule war meist 4 bis 8 km hoch, nie höher als 10 km. Doch der Wind trug die Asche tagelang nach Süden und Osten. Weil Asche Flugzeugtriebwerke beschädigen kann, wurde der Luftraum über weiten Teilen Europas gesperrt. Rund 100.000 Flüge fielen aus, die meisten in den ersten fünf Tagen. Millionen Reisende saßen fest.',
        en: 'Where magma and meltwater met, the magma shattered into very fine ash. The ash column was mostly 4 to 8 km high and never higher than 10 km. But for days the wind carried the ash south and east. Because ash can damage aircraft engines, airspace was closed across large parts of Europe. About 100,000 flights were cancelled, most of them in the first five days. Millions of travellers were stranded.',
      },
      {
        de: 'Am 22. Mai endete der Ausbruch. Rund die Hälfte der Asche war auf Island gefallen, die andere Hälfte trug der Wind nach Süden und Osten, das meiste davon fiel ins Meer.',
        en: 'The eruption ended on 22 May. About half of the ash had fallen on Iceland, the wind carried the other half south and east, most of it into the sea.',
      },
    ],
    note: {
      de: 'Wie viel Asche erreichte Europa? Nur ein winziger Teil, weniger als 0,02 Prozent, fiel auf das europäische Festland. Das meiste blieb in der Luft verteilt oder fiel vorher ins Meer.',
      en: 'How much ash reached Europe? Only a tiny fraction, less than 0.02 per cent, fell on mainland Europe. Most of it stayed dispersed in the air or fell into the sea beforehand.',
    },
  },
  people: [
    {
      title: { de: 'Europa ohne Flugzeuge', en: 'Europe without aircraft' },
      text: {
        de: 'Im April 2010 standen in vielen Ländern Europas die Flugzeuge tagelang still. Noch während des Ausbruchs änderte Europa seine Regeln, wie viel Asche in der Luft beim Fliegen erlaubt ist.',
        en: 'In April 2010 aircraft stood still for days in many European countries. While the eruption was still going on, Europe changed its rules on how much ash in the air is allowed for flying.',
      },
    },
    {
      title: { de: 'Gut vorbereitet', en: 'Well prepared' },
      text: {
        de: 'Fachleute hatten die Gefahren schon 2005 untersucht. 2006 übten alle Bewohner der gefährdeten Gebiete, ihre Häuser schnell zu verlassen. 2010 klappten die Evakuierungen wie geplant.',
        en: 'Experts had assessed the hazards back in 2005. In 2006 everyone living in the threatened areas practised leaving their homes quickly. In 2010 the evacuations worked as planned.',
      },
    },
    {
      title: { de: 'Ein Hof unter Asche', en: 'A farm under ash' },
      text: {
        de: 'Der Hof Þorvaldseyri am Südfuß des Vulkans lag nach dem Ausbruch unter Asche. Die Familie räumte monatelang auf. Heute zeigt ein Besucherzentrum auf dem Hof Bilder und einen Film vom Ausbruch.',
        en: 'The farm of Þorvaldseyri at the southern foot of the volcano lay under ash after the eruption. The family spent months clearing it. Today a visitor centre on the farm shows pictures and a film of the eruption.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Der Isländische Wetterdienst (Veðurstofa Íslands) überwacht den Eyjafjallajökull rund um die Uhr: mit Seismometern, GPS-Stationen, Kameras und Messstellen an den Flüssen, die das Schmelzwasser des Gletschers ableiten.',
        en: 'The Icelandic Meteorological Office (Veðurstofa Íslands) monitors Eyjafjallajökull around the clock: with seismometers, GPS stations, cameras and gauges on the rivers that carry the glacier’s meltwater.',
      },
      {
        de: 'Seit 2010 ist der Vulkan nicht mehr ausgebrochen. Nur rund 27 km weiter östlich liegt die Katla unter dem Gletscher Mýrdalsjökull. Auch sie wird genau beobachtet.',
        en: 'The volcano has not erupted since 2010. Only about 27 km further east lies Katla, beneath the Mýrdalsjökull glacier. It too is closely watched.',
      },
      {
        de: 'Die größten Gefahren bei einem neuen Ausbruch sind Gletscherläufe, Aschefall und Gase. Wegen des wärmeren Klimas schmilzt der Gletscher langsam.',
        en: 'The main hazards in a new eruption are glacial floods, ash fall and gases. Because of the warmer climate the glacier is slowly melting.',
      },
    ],
    monitoring: {
      label: {
        de: 'Isländischer Wetterdienst (Veðurstofa Íslands)',
        en: 'Icelandic Meteorological Office (Veðurstofa Íslands)',
      },
      url: 'https://en.vedur.is/',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Die Ringstraße führt am Südfuß des Vulkans entlang. Dort liegt auch das Besucherzentrum auf dem Hof Þorvaldseyri.',
        en: 'The Ring Road runs along the southern foot of the volcano. The visitor centre at the Þorvaldseyri farm is there too.',
      },
    },
    {
      title: { de: 'Wandern', en: 'Hiking' },
      text: {
        de: 'Der Weg über den Pass Fimmvörðuháls verbindet den Ort Skógar mit dem Tal Þórsmörk, rund 22 bis 25 km mit über 1.000 Höhenmetern. Er führt an den Kratern von 2010 vorbei, Magni und Móði.',
        en: 'The trail over the Fimmvörðuháls pass links the village of Skógar with the Þórsmörk valley, about 22 to 25 km with more than 1,000 m of ascent. It passes the craters of 2010, Magni and Móði.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Im Hochsommer. Auf dem Pass liegt sonst oft noch Schnee.',
        en: 'In high summer. Otherwise there is often still snow on the pass.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Das Wetter schlägt am Pass schnell um. Karte, Kompass oder GPS und warme Kleidung mitnehmen. 2010 starben zwei Besucher des Ausbruchs an Unterkühlung.',
        en: 'The weather on the pass changes quickly. Bring a map, compass or GPS and warm clothing. In 2010 two visitors to the eruption died of hypothermia.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Ein mittelgroßer Ausbruch', en: 'A medium-sized eruption' },
      text: {
        de: 'Nach der Stärke-Skala für Vulkanausbrüche erreichte der Ausbruch von 2010 je nach Berechnung nur die Stufe 3 bis 4 von 8. Andere Ausbrüche waren viel größer. Doch selten traf einer so viele Menschen, die gar nicht in der Nähe wohnten.',
        en: 'On the scale of explosive strength for eruptions, the 2010 eruption only reached level 3 to 4 out of 8, depending on the method. Other eruptions were much larger. But rarely has one affected so many people who did not live anywhere nearby.',
      },
    },
    {
      title: { de: 'Feine Asche', en: 'Fine ash' },
      text: {
        de: 'Mindestens 70 Millionen Tonnen der Asche waren feiner als 0,028 mm, also feiner als Mehl. Solche Teilchen schweben lange in der Luft und reisen weit.',
        en: 'At least 70 million tonnes of the ash were finer than 0.028 mm, finer than flour. Such particles float in the air for a long time and travel far.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Mittelozeanischer Rücken', en: 'Mid-ocean ridge' },
      text: {
        de: 'Wo zwei Platten auseinanderdriften, steigt Magma auf und bildet neuen Meeresboden. Auf Island liegt ein solcher Rücken an Land. Neben den Hauptzonen gibt es Seitenzonen wie die des Eyjafjallajökull.',
        en: 'Where two plates drift apart, magma rises and forms new seafloor. In Iceland such a ridge lies on land. Besides the main zones there are flank zones like the one of Eyjafjallajökull.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'famous',
      title: { de: 'Warum Asche Flugzeugen schadet', en: 'Why ash harms aircraft' },
      text: {
        de: 'Vulkanasche besteht aus winzigen Splittern aus Gestein und Glas. Im heißen Triebwerk kann sie schmelzen und sich festsetzen. Deshalb weichen Flugzeuge Aschewolken aus.',
        en: 'Volcanic ash is made of tiny splinters of rock and glass. In a hot engine it can melt and stick. That is why aircraft avoid ash clouds.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Eyjafjallajökull (372020)', en: 'Eyjafjallajökull (372020)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=372020',
      role: 'volcano-data',
    },
    {
      title: { de: 'Eyjafjallajökull', en: 'Eyjafjallajökull' },
      publisher: {
        de: 'Isländischer Wetterdienst (Veðurstofa Íslands)',
        en: 'Icelandic Meteorological Office (Veðurstofa Íslands)',
      },
      url: 'https://en.vedur.is/volcanoes/about-volcanoes/eyjafjallajokull/',
    },
    {
      title: {
        de: 'The 2010 Eyjafjallajökull eruption, Iceland – Report to ICAO (Juni 2012)',
        en: 'The 2010 Eyjafjallajökull eruption, Iceland – Report to ICAO (June 2012)',
      },
      publisher: {
        de: 'Isländischer Wetterdienst, Institut für Geowissenschaften der Universität Island, Zivilschutz Island',
        en: 'Icelandic Meteorological Office, Institute of Earth Sciences of the University of Iceland, Icelandic Civil Protection',
      },
      url: 'https://www.almannavarnir.is/wp-content/uploads/2016/05/ICAOreport_web_lr.pdf',
    },
    {
      title: {
        de: 'Ash generation and distribution from the April–May 2010 eruption of Eyjafjallajökull, Iceland',
        en: 'Ash generation and distribution from the April–May 2010 eruption of Eyjafjallajökull, Iceland',
      },
      publisher: {
        de: 'Gudmundsson, M. T., Thordarson, T., Höskuldsson, Á. u. a., Scientific Reports 2, 572, 2012',
        en: 'Gudmundsson, M. T., Thordarson, T., Höskuldsson, Á. et al., Scientific Reports 2, 572, 2012',
      },
      url: 'https://doi.org/10.1038/srep00572',
    },
    {
      title: {
        de: 'Intrusion triggering of the 2010 Eyjafjallajökull explosive eruption',
        en: 'Intrusion triggering of the 2010 Eyjafjallajökull explosive eruption',
      },
      publisher: {
        de: 'Sigmundsson, F., Hreinsdóttir, S., Hooper, A. u. a., Nature 468, S. 426–430, 2010',
        en: 'Sigmundsson, F., Hreinsdóttir, S., Hooper, A. et al., Nature 468, pp. 426–430, 2010',
      },
      url: 'https://doi.org/10.1038/nature09558',
    },
    {
      title: {
        de: 'Ash-cloud of April and May 2010: Impact on Air Traffic (STATFOR Doc394, 28.06.2010)',
        en: 'Ash-cloud of April and May 2010: Impact on Air Traffic (STATFOR Doc394, 28 Jun 2010)',
      },
      publisher: { de: 'EUROCONTROL', en: 'EUROCONTROL' },
      url: 'https://www.eurocontrol.int/archive_download/all/node/10542',
    },
    {
      title: {
        de: 'Geodynamics of Iceland and the signatures of plate spreading',
        en: 'Geodynamics of Iceland and the signatures of plate spreading',
      },
      publisher: {
        de: 'Sigmundsson, F., Einarsson, P., Hjartardóttir, Á. R. u. a., Journal of Volcanology and Geothermal Research 391, 106436, 2020',
        en: 'Sigmundsson, F., Einarsson, P., Hjartardóttir, Á. R. et al., Journal of Volcanology and Geothermal Research 391, 106436, 2020',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2018.08.014',
    },
    {
      title: {
        de: 'Volcanism in Iceland in historical time: Volcano types, eruption styles and eruptive history',
        en: 'Volcanism in Iceland in historical time: Volcano types, eruption styles and eruptive history',
      },
      publisher: {
        de: 'Thordarson, T. und Larsen, G., Journal of Geodynamics 43, S. 118–152, 2007',
        en: 'Thordarson, T. and Larsen, G., Journal of Geodynamics 43, pp. 118–152, 2007',
      },
      url: 'https://doi.org/10.1016/j.jog.2006.09.005',
    },
    {
      title: {
        de: 'Ash clouds and air routes: Eyjafjallajökull 2010',
        en: 'Ash clouds and air routes: Eyjafjallajökull 2010',
      },
      publisher: { de: 'U.S. Geological Survey', en: 'U.S. Geological Survey' },
      url: 'https://volcanoes.usgs.gov/volcanic_ash/ash_clouds_air_routes_eyjafjallajokull.html',
    },
    {
      title: {
        de: 'A new Visitor Centre rises from the ashes of seeming defeat (Þorvaldseyri)',
        en: 'A new Visitor Centre rises from the ashes of seeming defeat (Þorvaldseyri)',
      },
      publisher: { de: 'Icelandic Times', en: 'Icelandic Times' },
      url: 'https://icelandictimes.com/?p=7992',
    },
    {
      title: { de: 'Wanderweg Fimmvörðuháls', en: 'Trails: Fimmvörðuháls' },
      publisher: {
        de: 'Ferðafélag Íslands (Isländischer Wanderverein)',
        en: 'Ferðafélag Íslands (Touring Club of Iceland)',
      },
      url: 'https://www.fi.is/en/moya/adverts/429',
    },
    EYJAFJALLAJOKULL_IMAGE_SOURCE,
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
