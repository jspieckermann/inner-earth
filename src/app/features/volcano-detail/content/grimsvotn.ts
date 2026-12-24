import { GRIMSVOTN_IMAGE, GRIMSVOTN_IMAGE_SOURCE } from './grimsvotn-image';
import { GRIMSVOTN_MAP_GEO } from './grimsvotn-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Grímsvötn. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026, Prüfung
 * durch mr-blue steht aus.
 *
 * Strittig oder unsicher und deshalb vorsichtig formuliert:
 * - „Größter Ausbruch seit 100 Jahren“: nur für die Grímsvötn selbst belegt (AP mit M. T. Gudmundsson; Gudmundsson
 *   u. a. 2012: Klasse von Ausbrüchen, die etwa alle 100 bis 200 Jahre vorkommt, zuvor 1619 und 1873). „Größter in
 *   ganz Island seit 100 Jahren“ ist nicht belegt und wird nicht behauptet.
 * - Höhe der Aschesäule 2011: Gudmundsson u. a. 2012 „15–20 km“, NASA nach Wetterdienst „rund 20 km“, USGS „rund
 *   17 km“ → „15 bis 20 km“.
 * - Ende des Ausbruchs 2011: GVP 25. Mai, Gudmundsson u. a. 2012 28. Mai → „Ende Mai“.
 * - Aschemenge 2011: vorläufige Schätzung 0,6–0,8 km³ (Gudmundsson u. a. 2012) → „nach ersten Schätzungen“.
 * - Gestrichene Flüge 2011: keine belegte Gesamtzahl; nur Eurocontrol für den 24. Mai (rund 500 von 29.000).
 * - Laki: Spalte 27 km (GVP, Wetterdienst); der Nationalpark nennt für die Kraterreihe über 29 km → Länge nur für die
 *   Spalte genannt. Dauer: Wetterdienst und Wieners & Hálfdanarson 8 Monate (Juni 1783 bis Februar 1784), GVP 7 Monate.
 *   Laki gehört nach GVP und Wetterdienst zum Vulkansystem der Grímsvötn; der Text sagt „Vulkansystem“, nicht „Vulkan“.
 * - Gjálp 1996: im GVP unter Grímsvötn geführt („fissure N of caldera rim“); manche Autoren rechnen die Spalte zur
 *   Bárðarbunga → im Text „nördlich der Caldera“, ohne Zuordnung.
 * - Ausbruch 2004: Beginn 1. November (GVP) bzw. 2. November (NASA) → „Anfang November“.
 * - Gletscherläufe „alle 4 bis 6 Jahre“: Björnsson 1992 für die Zeit seit den 1940er Jahren bis 1992.
 * Keine Prognose: „Heute“ nennt den letzten Monatsbericht des Wetterdiensts (September 2026) mit Stand-Datum.
 */
export const GRIMSVOTN: VolcanoDetailContent = {
  id: 'grimsvotn',
  image: {
    ...GRIMSVOTN_IMAGE,
    alt: {
      de: 'Luftbild der Grímsvötn im August 2011: ein weiter Krater in dunkler Asche mit grauem und türkisfarbenem Wasser, dahinter Eisabbrüche und die weiße Fläche des Vatnajökull; unten links ein Stück Flugzeugflügel',
      en: 'Aerial view of Grímsvötn in August 2011: a wide crater in dark ash holding grey and turquoise water, with ice cliffs and the white expanse of Vatnajökull behind; part of an aircraft wing at the bottom left',
    },
  },
  plateSetting: {
    de: 'Auf Island, wo die Nordamerikanische und die Eurasische Platte auseinanderdriften; in der Östlichen Vulkanzone, unter dem Gletscher Vatnajökull',
    en: 'In Iceland, where the North American and Eurasian plates drift apart; in the Eastern Volcanic Zone, beneath the Vatnajökull glacier',
  },
  essentials: [
    {
      de: 'Der Grímsvötn liegt unter dem Vatnajökull, dem großen Gletscher im Südosten Islands. Sein Kessel, die Caldera, ist fast ganz von Eis bedeckt.',
      en: 'Grímsvötn lies beneath Vatnajökull, the large glacier in south-east Iceland. Its basin, the caldera, is almost entirely covered by ice.',
    },
    {
      de: 'Er gilt als aktivster Vulkan Islands: In den letzten 800 Jahren brach er mehr als 60-mal aus, zuletzt 2011.',
      en: 'It is regarded as Iceland’s most active volcano: it has erupted more than 60 times in the last 800 years, most recently in 2011.',
    },
    {
      de: 'Die Wärme des Vulkans schmilzt ständig Eis. Unter dem Eis sammelt sich ein See. Läuft er aus, rauschen Fluten unter dem Gletscher hindurch bis zur Südküste.',
      en: 'The volcano’s heat constantly melts ice. A lake collects beneath the ice. When it drains, floods rush beneath the glacier all the way to the south coast.',
    },
    {
      de: 'Im Mai 2011 stieg seine Aschesäule 15 bis 20 km hoch. Flüge fielen aus, aber viel weniger als beim Ausbruch des Eyjafjallajökull ein Jahr zuvor.',
      en: 'In May 2011 its ash column rose 15 to 20 km high. Flights were cancelled, but far fewer than during the eruption of Eyjafjallajökull a year earlier.',
    },
    {
      de: 'Zu seinem Vulkansystem gehört die Laki-Spalte. Nach ihrem Ausbruch 1783 verlor Island in den folgenden Hunger- und Krankheitsjahren fast ein Fünftel seiner Bevölkerung.',
      en: 'The Laki fissure belongs to its volcanic system. After its eruption in 1783, Iceland lost almost a fifth of its population in the years of famine and disease that followed.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Mitten durch den Atlantik zieht sich ein Gebirge unter Wasser, der Mittelatlantische Rücken. Hier driften zwei Platten auseinander: die Nordamerikanische nach Westen, die Eurasische nach Osten. Auf Island sind es zusammen rund 2 cm im Jahr. In die Lücke steigt heißes Gestein aus dem Erdmantel auf. Weil der Druck nachlässt, schmilzt es teilweise, und Magma entsteht.',
        en: 'An underwater mountain range runs through the middle of the Atlantic, the Mid-Atlantic Ridge. Here two plates drift apart: the North American Plate to the west, the Eurasian Plate to the east. In Iceland they separate by about 2 cm a year in total. Hot rock from the mantle rises into the gap. As the pressure drops, it partly melts and magma forms.',
      },
      {
        de: 'Unter Island steigt zudem außergewöhnlich viel heißes Gestein aus der Tiefe auf. Deshalb entstand hier so viel Lava, dass der Rücken als große Insel aus dem Meer ragt.',
        en: 'In addition, an unusually large amount of hot rock rises from deep below Iceland. That is why so much lava formed here that the ridge rises out of the sea as a large island.',
      },
      {
        de: 'Der Grímsvötn liegt in der Östlichen Vulkanzone. In diesem Streifen weichen die Platten auseinander. Vom Vulkan zieht ein Spaltenschwarm vor allem nach Südwesten; zusammen ist das Vulkansystem rund 100 km lang. Durch diese Spalten kann Magma auch weit entfernt vom Gipfel austreten, wie 1783 an der Laki-Spalte.',
        en: 'Grímsvötn lies in the Eastern Volcanic Zone. In this strip the plates move apart. A fissure swarm stretches from the volcano mainly to the south-west; the whole volcanic system is about 100 km long. Through these fissures magma can also erupt far from the summit, as it did at the Laki fissure in 1783.',
      },
    ],
    map: {
      geo: GRIMSVOTN_MAP_GEO,
      volcanoes: [
        {
          id: 'grimsvotn',
          name: { de: 'Grímsvötn', en: 'Grímsvötn' },
          main: true,
          labelOffset: [14, 6],
        },
        {
          id: 'bardarbunga',
          name: { de: 'Bárðarbunga', en: 'Bárðarbunga' },
          labelOffset: [10, -6],
        },
        { id: 'askja', name: { de: 'Askja', en: 'Askja' }, labelOffset: [10, 4] },
        {
          id: 'oraefajokull',
          name: { de: 'Öræfajökull', en: 'Öræfajökull' },
          labelOffset: [10, 4],
        },
        { id: 'katla', name: { de: 'Katla', en: 'Katla' }, labelOffset: [10, 4] },
        { id: 'hekla', name: { de: 'Hekla', en: 'Hekla' }, labelOffset: [8, -8] },
      ],
      motion: {
        from: [530, 350],
        to: [576, 362],
        label: {
          x: 600,
          y: 388,
          anchor: 'end',
          text: { de: 'Plattenbewegung', en: 'Plate motion' },
          tone: 'plate',
          small: true,
        },
      },
      labels: [
        { x: 520, y: 200, text: { de: 'Island', en: 'Iceland' }, tone: 'land', anchor: 'middle' },
        {
          x: 360,
          y: 455,
          text: { de: 'Atlantik', en: 'Atlantic' },
          tone: 'muted',
          anchor: 'middle',
        },
        {
          x: 140,
          y: 60,
          text: { de: 'Nordamerikanische Platte', en: 'North American Plate' },
          tone: 'plate',
          anchor: 'middle',
        },
        {
          x: 630,
          y: 120,
          text: { de: 'Eurasische Platte', en: 'Eurasian Plate' },
          tone: 'plate',
          anchor: 'end',
        },
      ],
      caption: {
        de: 'Auf Island driften die Nordamerikanische und die Eurasische Platte auseinander, zusammen um rund 2 cm im Jahr. Die durchgezogene Linie zeigt die Grenze im vereinfachten Modell PB2002. Von Südwesten zieht sie durch die Östliche Vulkanzone nach Nordosten; dort zeigen die Pfeilpaare vereinfacht das Auseinanderdriften. Weiter nördlich führt sie bei der Askja durch die Nördliche Vulkanzone. Unten links knickt sie bei der Hekla nach Westen in die Südisländische Erdbebenzone ab, in der die Platten aneinander vorbeigleiten. Das Modell zeigt nur eine Linie; in Wirklichkeit ist jede Vulkanzone ein breiter Streifen. Grímsvötn und Bárðarbunga liegen in der Östlichen Vulkanzone unter dem Vatnajökull. Der Pfeil unten rechts zeigt, wie sich die Eurasische gegenüber der Nordamerikanischen Platte bewegt.',
        en: 'In Iceland the North American and Eurasian plates drift apart, by about 2 cm a year in total. The solid line shows the boundary in the simplified PB2002 model. From the south-west it runs north-eastwards through the Eastern Volcanic Zone, where the pairs of arrows show, simplified, the plates moving apart. Further north it runs through the Northern Volcanic Zone near Askja. At the bottom left, near Hekla, it turns west into the South Iceland Seismic Zone, where the plates slide past each other. The model shows a single line; in reality each volcanic zone is a broad strip. Grímsvötn and Bárðarbunga lie in the Eastern Volcanic Zone beneath Vatnajökull. The arrow at the bottom right shows how the Eurasian Plate moves relative to the North American Plate.',
      },
    },
  },
  structure: crossSectionFromTemplate('caldera', {
    title: {
      de: 'Querschnitt durch den Grímsvötn von Nord nach Süd',
      en: 'Cross-section through Grímsvötn from north to south',
    },
    height: 0.7,
    seaLevel: 'none',
    sides: {
      west: { de: 'Nord · zur Bárðarbunga', en: 'North · towards Bárðarbunga' },
      east: { de: 'Süd · zur Küste', en: 'South · towards the coast' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter der Caldera sammelt sich Magma. Messungen beim Ausbruch 2011 zeigten: Je schneller der Druck in der Kammer sank, desto höher stieg die Aschesäule.',
          en: 'Magma collects beneath the caldera. Measurements during the 2011 eruption showed that the faster the pressure in the chamber fell, the higher the ash column rose.',
        },
      },
      conduit: {
        text: {
          de: '2011 stieg das Magma im Südwesten der Caldera auf. In kurzer Zeit schmolz es sich durch das Eis.',
          en: 'In 2011 magma rose in the south-west of the caldera. Within a short time it melted its way through the ice.',
        },
      },
      caldera: {
        text: {
          de: 'Der Kessel ist rund 6 mal 8 km groß und liegt fast ganz unter dem Eis. In ihm liegt ein Erdwärmegebiet. Die Ausbrüche von 1998, 2004 und 2011 begannen in diesem Kessel oder an seinem Rand.',
          en: 'The basin measures about 6 by 8 km and lies almost entirely beneath the ice. It holds a geothermal area. The eruptions of 1998, 2004 and 2011 began in this basin or on its rim.',
        },
        marker: [610, 318],
      },
      wall: {
        label: { de: 'Calderarand', en: 'Caldera rim' },
        text: {
          de: 'Nur der Südrand, der Berg Grímsfjall, ragt aus dem Eis, rund 1.700 m hoch. Dort stehen Hütten und eine Wetterstation. Jedes Frühjahr kommen Forschende für Messungen hierher.',
          en: 'Only the southern rim, the mountain Grímsfjall, rises out of the ice, about 1,700 m high. Huts and a weather station stand there. Every spring researchers come here to take measurements.',
        },
        marker: [800, 205],
      },
    },
    extraParts: [
      {
        after: 'caldera',
        part: {
          id: 'lake',
          label: { de: 'See unter dem Eis', en: 'Lake beneath the ice' },
          text: {
            de: 'Die Erdwärme schmilzt ständig Eis von unten. Das Wasser sammelt sich in einem See unter der Eisdecke. Ist der See hoch genug gestiegen, bahnt sich das Wasser einen Weg unter dem Gletscher hindurch. Dann fließt der See in einem Gletscherlauf (isländisch jökulhlaup) zur Südküste ab. Zwischen den 1940er Jahren und 1992 geschah das etwa alle 4 bis 6 Jahre.',
            en: 'Geothermal heat constantly melts the ice from below. The water collects in a lake beneath the ice cover. Once the lake has risen high enough, the water forces a path beneath the glacier. The lake then drains towards the south coast in a glacial outburst flood (Icelandic: jökulhlaup). Between the 1940s and 1992 this happened about every 4 to 6 years.',
          },
          shape: {
            d: 'M332 262L691 262L690 272L680 313L360 313L340 300Z',
            material: 'water',
          },
          marker: [520, 288],
        },
      },
      {
        after: 'lake',
        part: {
          id: 'glacier',
          label: { de: 'Eis des Vatnajökull', en: 'Vatnajökull ice' },
          text: {
            de: 'Der Vatnajökull bedeckt rund 7.700 km². Über dem See in der Caldera schwimmt eine Eisdecke von bis zu 200 m. Bei einem Ausbruch muss sich das Magma erst durch das Eis schmelzen. Trifft es dabei auf Wasser, zerspringt es in feine Asche.',
            en: 'Vatnajökull covers about 7,700 km². Above the lake in the caldera floats an ice cover up to 200 m thick. In an eruption the magma first has to melt its way through the ice. When it meets water on the way, it shatters into fine ash.',
          },
          shape: {
            d: 'M0 237L60 224L120 202L150 181L215 160L300 143L330 162L370 200L410 222L640 222L680 214L698 200L698 209L691 262L332 262L330 251L322 209L312 180L300 171L215 188L150 209L120 230L60 252L0 265Z M770 160L790 141L820 146L880 171L912 187L940 205L960 214L960 237L940 227L912 209L880 194L820 168L790 163Z',
            material: 'ice',
          },
          marker: [180, 185],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 1783,
      to: 1785,
      text: {
        de: 'An der Laki-Spalte, die zum Vulkansystem des Grímsvötn gehört, fließt acht Monate lang Lava aus, von Juni 1783 bis Februar 1784. Auch der Grímsvötn selbst bricht in diesen Jahren mehrmals aus.',
        en: 'Lava pours from the Laki fissure, part of the Grímsvötn volcanic system, for eight months, from June 1783 to February 1784. Grímsvötn itself also erupts several times in these years.',
      },
    },
    {
      from: 1873,
      text: {
        de: 'Großer Ausbruch. Einen vergleichbar großen gibt es danach erst wieder 2011.',
        en: 'A large eruption. The next one of comparable size does not come until 2011.',
      },
    },
    {
      from: 1934,
      text: {
        de: 'Ausbruch in der Caldera. Ein Gletscherlauf bringt rund 4,5 km³ Wasser auf die Schwemmebene Skeiðarársandur.',
        en: 'Eruption in the caldera. A glacial outburst flood carries about 4.5 km³ of water onto the Skeiðarársandur outwash plain.',
      },
    },
    {
      from: 1996,
      text: {
        de: 'Ende September bricht nördlich der Caldera eine Spalte unter dem Eis auf, die Gjálp. Das Schmelzwasser fließt in den See des Grímsvötn. Am 5. November bricht es als gewaltiger Gletscherlauf aus.',
        en: 'At the end of September a fissure opens beneath the ice north of the caldera: Gjálp. The meltwater flows into the Grímsvötn lake. On 5 November it bursts out as a huge glacial outburst flood.',
      },
    },
    {
      from: 1998,
      text: {
        de: 'Ausbruch am Südrand der Caldera, vom 18. bis 28. Dezember.',
        en: 'Eruption on the southern rim of the caldera, from 18 to 28 December.',
      },
    },
    {
      from: 2004,
      text: {
        de: 'Ende Oktober fließt Wasser aus dem See ab, und der Druck auf den Vulkan lässt nach. Anfang November bricht er aus und schmilzt sich durch rund 200 m Eis.',
        en: 'In late October water drains from the lake, easing the pressure on the volcano. In early November it erupts and melts its way through about 200 m of ice.',
      },
    },
    {
      from: 2011,
      text: {
        de: 'Letzter Ausbruch, ab dem 21. Mai: der größte am Grímsvötn seit 1873. Die Aschesäule steigt 15 bis 20 km hoch. In Island und Teilen Europas fallen Flüge aus.',
        en: 'Most recent eruption, from 21 May: the largest at Grímsvötn since 1873. The ash column rises 15 to 20 km high. Flights are cancelled in Iceland and parts of Europe.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch von 2011', en: 'The eruption of 2011' },
    paragraphs: [
      {
        de: 'Nach den Ausbrüchen von 1998 und 2004 erwarteten Fachleute einen neuen Ausbruch des Grímsvötn. Am Abend des 21. Mai 2011 war es so weit. Das Magma schmolz sich rasch durch das Eis. Eine Säule aus Asche und Dampf stieg 15 bis 20 km hoch, höher als beim Eyjafjallajökull im Jahr zuvor.',
        en: 'After the eruptions of 1998 and 2004, experts expected Grímsvötn to erupt again. On the evening of 21 May 2011 it happened. The magma quickly melted its way through the ice. A column of ash and steam rose 15 to 20 km high, higher than at Eyjafjallajökull the year before.',
      },
      {
        de: 'Starker Nordwind trieb die Asche in niedriger Höhe nach Süden. In den Gemeinden 70 bis 100 km südlich des Vulkans wurde es mitten am Tag stockdunkel. Asche wirbelte über die Straßen, die Polizei sperrte sie. Die Menschen dort erlebten bange Stunden.',
        en: 'Strong northerly winds drove the ash south at low altitude. In the communities 70 to 100 km south of the volcano it became pitch dark in the middle of the day. Ash swirled across the roads, and the police closed them. People there lived through anxious hours.',
      },
      {
        de: 'Die meiste Asche kam in den ersten beiden Tagen. Sie war gröber als 2010 und fiel schneller zu Boden. Die hohe Wolke enthielt nur wenig Asche. Trotzdem erreichte Asche Großbritannien und Skandinavien. Am 24. Mai fielen in Europa nach Angaben von Eurocontrol rund 500 von etwa 29.000 Flügen aus, vor allem wegen Asche über dem Norden Großbritanniens. 2010 waren es insgesamt rund 100.000 gewesen.',
        en: 'Most of the ash came in the first two days. It was coarser than in 2010 and fell to the ground faster. The high cloud held only a little ash. Even so, ash reached Britain and Scandinavia. On 24 May, according to Eurocontrol, about 500 of some 29,000 flights in Europe were cancelled, mainly because of ash over northern Britain. In 2010 there had been about 100,000 in total.',
      },
      {
        de: 'Seit 2010 galten neue Regeln: Fluggesellschaften durften Gebiete mit wenig Asche durchfliegen. Nach wenigen Tagen war die Störung vorbei. Ende Mai endete auch der Ausbruch. Nach ersten Schätzungen hatte er in einer Woche 0,6 bis 0,8 km³ Asche ausgeworfen, mehr als doppelt so viel wie der Eyjafjallajökull in 39 Tagen.',
        en: 'New rules had applied since 2010: airlines were allowed to fly through areas with little ash. After a few days the disruption was over. The eruption also ended in late May. According to first estimates, it had thrown out 0.6 to 0.8 km³ of ash in one week, more than twice as much as Eyjafjallajökull in 39 days.',
      },
    ],
    note: {
      de: 'Wie selten ist so ein Ausbruch? Fachleute zählen ihn zu einer Gruppe großer Ausbrüche, die am Grímsvötn etwa alle 100 bis 200 Jahre vorkommen. Die letzten davor waren 1619 und 1873.',
      en: 'How rare is such an eruption? Experts count it among a group of large eruptions that happen at Grímsvötn about every 100 to 200 years. The last ones before it were in 1619 and 1873.',
    },
  },
  people: [
    {
      title: { de: 'Die Zeit des Nebels', en: 'The time of the haze' },
      text: {
        de: 'Nach dem Ausbruch der Laki-Spalte 1783 lag monatelang ein giftiger Dunst über Island. Er schädigte das Gras, und viele Tiere, vor allem Schafe, starben an Fluor aus der Asche. Es folgten Hunger und Krankheiten. Von Anfang 1783 bis Anfang 1786 sank die Zahl der Menschen in Island von rund 49.600 auf rund 40.400.',
        en: 'After the eruption of the Laki fissure in 1783, a poisonous haze hung over Iceland for months. It damaged the grass, and many animals, especially sheep, died of fluorine from the ash. Hunger and disease followed. From early 1783 to early 1786 the number of people in Iceland fell from about 49,600 to about 40,400.',
      },
    },
    {
      title: { de: 'Fluten über den Sander', en: 'Floods across the outwash plain' },
      text: {
        de: 'Die Gletscherläufe des Grímsvötn strömen über die Schwemmebene Skeiðarársandur ins Meer. 1996 flossen in 40 Stunden 3,2 km³ Wasser aus dem See, auf dem Höhepunkt 40.000 bis 50.000 m³ pro Sekunde. Die Flut riss die Brücke über den Fluss Gígjukvísl weg und beschädigte die Ringstraße. Der Schaden betrug rund eine Milliarde Kronen.',
        en: 'The glacial outburst floods of Grímsvötn sweep across the Skeiðarársandur outwash plain to the sea. In 1996, 3.2 km³ of water drained from the lake in 40 hours, at its peak 40,000 to 50,000 m³ per second. The flood swept away the bridge over the Gígjukvísl river and damaged the Ring Road. The damage came to about one billion krónur.',
      },
    },
    {
      title: { de: 'Ein Labor im Eis', en: 'A laboratory in the ice' },
      text: {
        de: 'Seit Jahrzehnten fahren Forschende jedes Frühjahr über das Eis zum Grímsvötn. Sie messen den See und das Eis, warten Messgeräte und wohnen in Hütten auf dem Grímsfjall. Ihre Messungen helfen, Gletscherläufe und Ausbrüche besser zu verstehen.',
        en: 'For decades researchers have travelled across the ice to Grímsvötn every spring. They measure the lake and the ice, maintain instruments and stay in huts on Grímsfjall. Their measurements help to understand glacial outburst floods and eruptions better.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Der Isländische Wetterdienst (Veðurstofa Íslands) überwacht den Grímsvötn rund um die Uhr: mit Seismometern, GPS-Stationen, Satellitenmessungen und Messstellen an den Flüssen, in die das Wasser der Gletscherläufe strömt.',
        en: 'The Icelandic Meteorological Office (Veðurstofa Íslands) monitors Grímsvötn around the clock: with seismometers, GPS stations, satellite measurements and gauges on the rivers that receive the water of the glacial outburst floods.',
      },
      {
        de: 'Seit 2011 ist der Grímsvötn nicht mehr ausgebrochen. Gletscherläufe gab es weiterhin, etwa Ende 2021: Damals flossen fast 1 km³ Wasser aus dem See, auf dem Höhepunkt am 4. Dezember rund 3.600 m³ pro Sekunde.',
        en: 'Grímsvötn has not erupted since 2011. Glacial outburst floods have continued, for example at the end of 2021: nearly 1 km³ of water drained from the lake then, at its peak on 4 December about 3,600 m³ per second.',
      },
      {
        de: 'Im letzten Monatsbericht des Wetterdiensts, für September 2026, wurden unter dem Grímsvötn 16 Erdbeben gemessen, alle schwächer als Stärke 1. Wann der Vulkan wieder ausbricht, kann niemand vorhersagen.',
        en: 'In the Meteorological Office’s latest monthly report, for September 2026, 16 earthquakes were measured beneath Grímsvötn, all weaker than magnitude 1. No one can predict when the volcano will erupt again.',
      },
      {
        de: 'Die größten Gefahren sind Gletscherläufe, Asche, die weit verweht werden kann, und Gase. Aktuelle Warnungen gibt der Wetterdienst heraus.',
        en: 'The main hazards are glacial outburst floods, ash that can be carried far by the wind, and gases. Current warnings are issued by the Meteorological Office.',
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
      title: { de: 'Der Vulkan selbst', en: 'The volcano itself' },
      text: {
        de: 'Der Grímsvötn liegt mitten im Vatnajökull. Keine Straße führt dorthin. Gletscherspalten und rasche Wetterwechsel machen das Eis gefährlich. Nur mit erfahrenen Führern auf den Gletscher gehen.',
        en: 'Grímsvötn lies in the middle of Vatnajökull. No road leads there. Crevasses and rapid changes in the weather make the ice dangerous. Only go onto the glacier with experienced guides.',
      },
    },
    {
      title: { de: 'Am Sander', en: 'On the outwash plain' },
      text: {
        de: 'Die Ringstraße quert im Süden die Schwemmebene Skeiðarársandur. Hier sieht man, über welche Weiten die Gletscherläufe des Grímsvötn ins Meer strömen.',
        en: 'In the south the Ring Road crosses the Skeiðarársandur outwash plain. Here you can see the vast area across which the glacial outburst floods of Grímsvötn flow to the sea.',
      },
    },
    {
      title: { de: 'Die Laki-Krater', en: 'The Laki craters' },
      text: {
        de: 'Die Reihe aus über 130 Kratern von 1783 gehört zum Nationalpark Vatnajökull. Hin führen Hochlandpisten mit vier Furten ohne Brücke, nur mit Allradwagen. Hütte und Zeltplatz sind etwa von Juni bis September offen. Auskunft gibt das Besucherzentrum in Kirkjubæjarklaustur.',
        en: 'The row of more than 130 craters from 1783 is part of Vatnajökull National Park. Highland tracks with four unbridged river crossings lead there, for four-wheel-drive vehicles only. The hut and campsite are open from about June to September. The visitor centre in Kirkjubæjarklaustur provides information.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Vor jeder Fahrt ins Hochland die Hinweise des Wetterdiensts und von Safetravel lesen und den Reiseplan hinterlegen. Furten können nach Regen gefährlich anschwellen.',
        en: 'Before any trip into the highlands read the advice of the Meteorological Office and Safetravel and leave your travel plan. River crossings can swell dangerously after rain.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Der am besten bezeugte Lavaausbruch', en: 'The best-witnessed lava eruption' },
      text: {
        de: 'Die Laki-Spalte förderte 1783 und 1784 rund 15 km³ Lava aus einer 27 km langen Spalte. Kein anderer Lavaausbruch wurde von Augenzeugen so genau beschrieben. Nur die Eldgjá förderte um 934 in geschichtlicher Zeit noch mehr Lava.',
        en: 'In 1783 and 1784 the Laki fissure produced about 15 km³ of lava from a fissure 27 km long. No other lava eruption was described in such detail by eyewitnesses. Only Eldgjá, around 934, produced even more lava in historical times.',
      },
    },
    {
      title: { de: 'Ein Gletscher hebt ab', en: 'A glacier lifts off' },
      text: {
        de: 'Beim Gletscherlauf 2021 hob das Wasser den Gletscher über eine große Fläche um etwa einen Meter an. Eine GPS-Station rund 17 km südlich des Grímsvötn zeigte: Das Eis floss dabei etwa fünfmal so schnell wie sonst.',
        en: 'During the 2021 glacial outburst flood the water lifted the glacier by about one metre over a large area. A GPS station about 17 km south of Grímsvötn showed that the ice flowed about five times faster than usual.',
      },
    },
    {
      title: { de: 'Asche bis Skandinavien', en: 'Ash as far as Scandinavia' },
      text: {
        de: 'Asche vom Ausbruch 2011 fand man nicht nur in Island, sondern auch auf der Insel Jan Mayen, auf den Britischen Inseln und in Skandinavien.',
        en: 'Ash from the 2011 eruption was found not only in Iceland but also on the island of Jan Mayen, in the British Isles and in Scandinavia.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Mittelozeanischer Rücken', en: 'Mid-ocean ridge' },
      text: {
        de: 'Wo zwei Platten auseinanderdriften, steigt Magma auf und bildet neuen Meeresboden. Fast überall liegen solche Rücken tief im Meer. Auf Island liegt einer an Land, und manche seiner Vulkane liegen unter Gletschern.',
        en: 'Where two plates drift apart, magma rises and forms new seafloor. Almost everywhere such ridges lie deep under the sea. In Iceland one lies on land, and some of its volcanoes lie beneath glaciers.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Caldera', en: 'Caldera' },
      text: {
        de: 'Eine Caldera ist ein großer Kessel. Er entsteht, wenn die Decke über einer geleerten Magmakammer einbricht. Beim Grímsvötn liegt der Kessel unter dem Eis und hält einen See.',
        en: 'A caldera is a large basin. It forms when the roof above an emptied magma chamber collapses. At Grímsvötn the basin lies beneath the ice and holds a lake.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Vulkane unter Eis', en: 'Volcanoes beneath ice' },
      text: {
        de: 'Bricht ein Vulkan unter einem Gletscher aus, schmilzt er viel Eis. Das Wasser kann plötzlich als Flut ins Tal stürzen. Trifft Magma auf Wasser, zerspringt es in feine Asche.',
        en: 'When a volcano erupts beneath a glacier, it melts a lot of ice. The water can suddenly rush into the valley as a flood. When magma meets water, it shatters into fine ash.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Grímsvötn (373010)', en: 'Grímsvötn (373010)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=373010',
      role: 'volcano-data',
    },
    {
      title: { de: 'Grímsvötn (isländisch)', en: 'Grímsvötn (in Icelandic)' },
      publisher: {
        de: 'Isländischer Wetterdienst (Veðurstofa Íslands)',
        en: 'Icelandic Meteorological Office (Veðurstofa Íslands)',
      },
      url: 'https://eldri.vedur.is/skjalftar-og-eldgos/eldgos/helstu-eldfjoll/grimsvotn/',
    },
    {
      title: {
        de: 'Satellite measurements provide new insights into glacial outburst floods (17.04.2026)',
        en: 'Satellite measurements provide new insights into glacial outburst floods (17 Apr 2026)',
      },
      publisher: {
        de: 'Isländischer Wetterdienst (Veðurstofa Íslands)',
        en: 'Icelandic Meteorological Office (Veðurstofa Íslands)',
      },
      url: 'https://www.vedur.is/en/frettir/gervihnattamaelingar-veita-nyja-innsyn-i-edli-jokulhlaupa/',
    },
    {
      title: {
        de: 'Jarðskjálftayfirlit – september 2026 (Monatsbericht Erdbeben, isländisch)',
        en: 'Jarðskjálftayfirlit – september 2026 (monthly earthquake report, in Icelandic)',
      },
      publisher: {
        de: 'Isländischer Wetterdienst (Veðurstofa Íslands)',
        en: 'Icelandic Meteorological Office (Veðurstofa Íslands)',
      },
      url: 'https://eldri.vedur.is/skjalftar-og-eldgos/yfirlit/manudir/jardskjalftayfirlit-september-2026',
    },
    {
      title: { de: 'The May 2011 eruption of Grímsvötn', en: 'The May 2011 eruption of Grímsvötn' },
      publisher: {
        de: 'Gudmundsson, M. T., Höskuldsson, Á., Larsen, G. u. a., Geophysical Research Abstracts 14, EGU2012-12119, 2012',
        en: 'Gudmundsson, M. T., Höskuldsson, Á., Larsen, G. et al., Geophysical Research Abstracts 14, EGU2012-12119, 2012',
      },
      url: 'https://meetingorganizer.copernicus.org/EGU2012/EGU2012-12119.pdf',
    },
    {
      title: {
        de: 'Volcanic plume height correlated with magma-pressure change at Grímsvötn Volcano, Iceland',
        en: 'Volcanic plume height correlated with magma-pressure change at Grímsvötn Volcano, Iceland',
      },
      publisher: {
        de: 'Hreinsdóttir, S., Sigmundsson, F., Roberts, M. J. u. a., Nature Geoscience 7, S. 214–218, 2014',
        en: 'Hreinsdóttir, S., Sigmundsson, F., Roberts, M. J. et al., Nature Geoscience 7, pp. 214–218, 2014',
      },
      url: 'https://doi.org/10.1038/ngeo2044',
    },
    {
      title: {
        de: 'Volcano Watch: Icelandic eruption and ash fall – disaster response, take two (26.05.2011)',
        en: 'Volcano Watch: Icelandic eruption and ash fall – disaster response, take two (26 May 2011)',
      },
      publisher: { de: 'U.S. Geological Survey', en: 'U.S. Geological Survey' },
      url: 'https://www.usgs.gov/observatories/hvo/news/volcano-watch-icelandic-eruption-and-ash-fall-disaster-response-take-two',
    },
    {
      title: {
        de: 'Grímsvötn Volcano Injects Ash into the Stratosphere (Mai 2011)',
        en: 'Grímsvötn Volcano Injects Ash into the Stratosphere (May 2011)',
      },
      publisher: { de: 'NASA Earth Observatory', en: 'NASA Earth Observatory' },
      url: 'https://science.nasa.gov/earth/earth-observatory/grmsvtn-volcano-injects-ash-into-the-stratosphere-50722/',
    },
    {
      title: {
        de: 'Update on European air traffic situation following Grimsvötn eruption, 17.00 CET (24.05.2011)',
        en: 'Update on European air traffic situation following Grimsvötn eruption, 17.00 CET (24 May 2011)',
      },
      publisher: {
        de: 'EUROCONTROL, veröffentlicht von International Airport Review',
        en: 'EUROCONTROL, published by International Airport Review',
      },
      url: 'https://www.internationalairportreview.com/news/5212/update-on-european-air-traffic-situation-following-grimsvotn-eruption-17-00-cet/',
    },
    {
      title: { de: 'A history of ash and aviation', en: 'A history of ash and aviation' },
      publisher: { de: 'UK Civil Aviation Authority', en: 'UK Civil Aviation Authority' },
      url: 'https://caa.co.uk/safety-initiatives/safety-projects/volcanic-ash/a-history-of-ash-and-aviation',
    },
    {
      title: {
        de: 'Bigger Icelandic eruption, but less airline angst (23.05.2011)',
        en: 'Bigger Icelandic eruption, but less airline angst (23 May 2011)',
      },
      publisher: { de: 'Associated Press, über phys.org', en: 'Associated Press, via phys.org' },
      url: 'https://phys.org/news/2011-05-bigger-icelandic-eruption-airline-angst.html',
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
        de: 'Ash-cloud of April and May 2010: Impact on Air Traffic (STATFOR Doc394, 28.06.2010)',
        en: 'Ash-cloud of April and May 2010: Impact on Air Traffic (STATFOR Doc394, 28 Jun 2010)',
      },
      publisher: { de: 'EUROCONTROL', en: 'EUROCONTROL' },
      url: 'https://www.eurocontrol.int/archive_download/all/node/10542',
    },
    {
      title: {
        de: 'Vatnajökull jökulhlaup (Foto und Bildtext, 6.11.1996)',
        en: 'Vatnajökull jökulhlaup (photo and caption, 6 Nov 1996)',
      },
      publisher: { de: 'U.S. Geological Survey', en: 'U.S. Geological Survey' },
      url: 'https://www.usgs.gov/media/images/vatnajokull-jokulhlaup',
    },
    {
      title: {
        de: 'Changes in the Gígjukvísl river channel during the November 1996 jökulhlaup, Skeiðarársandur, Iceland',
        en: 'Changes in the Gígjukvísl river channel during the November 1996 jökulhlaup, Skeiðarársandur, Iceland',
      },
      publisher: {
        de: 'Knudsen, Ó., Jóhannesson, H., Russell, A. J. und Haraldsson, H., Jökull 50, 2001',
        en: 'Knudsen, Ó., Jóhannesson, H., Russell, A. J. and Haraldsson, H., Jökull 50, 2001',
      },
      url: 'https://jokull.jorfi.is/articles/jokull2001.50/jokull2001.50.019.pdf',
    },
    {
      title: {
        de: 'Jökulhlaups in Iceland: prediction, characteristics and simulation',
        en: 'Jökulhlaups in Iceland: prediction, characteristics and simulation',
      },
      publisher: {
        de: 'Björnsson, H., Annals of Glaciology 16, S. 95–106, 1992',
        en: 'Björnsson, H., Annals of Glaciology 16, pp. 95–106, 1992',
      },
      url: 'https://doi.org/10.3189/1992AoG16-1-95-106',
    },
    {
      title: {
        de: 'Iceland’s Grimsvotn Volcano Erupts (November 2004)',
        en: 'Iceland’s Grimsvotn Volcano Erupts (November 2004)',
      },
      publisher: { de: 'NASA Earth Observatory', en: 'NASA Earth Observatory' },
      url: 'https://science.nasa.gov/earth/earth-observatory/icelands-grimsvotn-volcano-erupts-4971',
    },
    {
      title: {
        de: '“More poison than words can describe”: what did people die of after the 1783 Laki eruption in Iceland?',
        en: '“More poison than words can describe”: what did people die of after the 1783 Laki eruption in Iceland?',
      },
      publisher: {
        de: 'Wieners, C. E. und Hálfdanarson, G., Natural Hazards and Earth System Sciences 24, S. 2971–2994, 2024',
        en: 'Wieners, C. E. and Hálfdanarson, G., Natural Hazards and Earth System Sciences 24, pp. 2971–2994, 2024',
      },
      url: 'https://doi.org/10.5194/nhess-24-2971-2024',
    },
    {
      title: {
        de: 'Vorferð JÖRFÍ 2024 (Frühjahrsreise, isländisch)',
        en: 'Vorferð JÖRFÍ 2024 (spring expedition, in Icelandic)',
      },
      publisher: {
        de: 'Gunnarsson, A., Jökull 74, 2024',
        en: 'Gunnarsson, A., Jökull 74, 2024',
      },
      url: 'https://doi.org/10.33799/jokull2024.74.131o',
    },
    {
      title: {
        de: 'The 1974 Iceland Glaciological Society spring expedition to Vatnajökull',
        en: 'The 1974 Iceland Glaciological Society spring expedition to Vatnajökull',
      },
      publisher: {
        de: 'U.S. Geological Survey, Publications Warehouse',
        en: 'U.S. Geological Survey, Publications Warehouse',
      },
      url: 'https://pubs.usgs.gov/publication/70194878',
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
        de: 'This Dynamic Earth: Understanding plate motions',
        en: 'This Dynamic Earth: Understanding plate motions',
      },
      publisher: { de: 'U.S. Geological Survey', en: 'U.S. Geological Survey' },
      url: 'https://pubs.usgs.gov/gip/dynamic/understanding.html',
    },
    {
      title: { de: 'Lakagígar', en: 'Lakagígar' },
      publisher: { de: 'Nationalpark Vatnajökull', en: 'Vatnajökull National Park' },
      url: 'https://www.vatnajokulsthjodgardur.is/en/areas/lakagigar',
    },
    {
      title: {
        de: 'Lakagígar: Hütten Blágil und Hrossatungur',
        en: 'Lakagígar: Blágil and Hrossatungur huts',
      },
      publisher: { de: 'Nationalpark Vatnajökull', en: 'Vatnajökull National Park' },
      url: 'https://vatnajokulsthjodgardur.is/en/gisting-skali-lakagigar',
    },
    {
      title: { de: 'Reisesicherheit in Island', en: 'Travel safety in Iceland' },
      publisher: {
        de: 'Safetravel (Isländischer Verband für Such- und Rettungsdienste)',
        en: 'Safetravel (Icelandic Association for Search and Rescue)',
      },
      url: 'https://safetravel.is/',
    },
    GRIMSVOTN_IMAGE_SOURCE,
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
