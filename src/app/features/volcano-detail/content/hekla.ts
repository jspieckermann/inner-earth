import { HEKLA_IMAGE, HEKLA_IMAGE_SOURCE } from './hekla-image';
import { HEKLA_MAP_GEO } from './hekla-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Hekla. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026, Prüfung durch
 * mr-blue steht aus.
 *
 * Strittig oder unsicher und deshalb vorsichtig formuliert:
 * - Zahl der Ausbrüche: Isländischer Wetterdienst „23 in historischer Zeit“ (ganzes Vulkansystem); Soosalu &
 *   Einarsson 2005 „mindestens 18 in 1100 Jahren“ (Hekla selbst) → im Text „mindestens 18 Ausbrüche“.
 * - Lage des Magmaspeichers: Soosalu & Einarsson 2005 rund 11 km (aus Dehnungsdaten), Geirsson u. a. 2012 rund 24 km
 *   (GPS) → „in großer Tiefe, vermutlich 10 bis 25 km“.
 * - „Tor zur Hölle“: Herbert von Clairvaux (um 1180) nennt Islands Feuerberg einen Ort der Hölle, ohne die Hekla zu
 *   nennen (nach Þórarinsson 1952); Olaus Magnus (16. Jahrhundert) ist die erste Quelle, die die Hekla ausdrücklich nennt.
 * - Aufgabe der Höfe im Þjórsárdalur nach 1104: in der Forschung als wahrscheinlich, aber nicht als einzige Ursache
 *   gesehen.
 * - Höhe der Aschesäule 1947: Nature 1948 „mehr als 20 km“; spätere Angaben bis 30 km → „mehr als 20 km“.
 * Keine Prognose: Abstände zwischen Ausbrüchen nur als Vergangenheit.
 */
export const HEKLA: VolcanoDetailContent = {
  id: 'hekla',
  image: {
    ...HEKLA_IMAGE,
    alt: {
      de: 'Der lang gestreckte, schneebedeckte Bergrücken der Hekla hinter einer hügeligen Ebene mit Schneeresten und braunem Gras',
      en: 'The long, snow-covered ridge of Hekla behind a hilly plain with patches of snow and brown grass',
    },
  },
  plateSetting: {
    de: 'Auf Island, wo die Nordamerikanische und die Eurasische Platte auseinanderdriften; dort, wo die Östliche Vulkanzone auf die Südisländische Erdbebenzone trifft',
    en: 'In Iceland, where the North American and Eurasian plates drift apart; where the Eastern Volcanic Zone meets the South Iceland Seismic Zone',
  },
  essentials: [
    {
      de: 'Hekla ist kein spitzer Kegel, sondern ein lang gestreckter Bergrücken im Süden Islands.',
      en: 'Hekla is not a pointed cone but a long ridge in the south of Iceland.',
    },
    {
      de: 'Sie gehört zu den aktivsten Vulkanen Islands: In den letzten 1.100 Jahren brach sie mindestens 18-mal aus, zuletzt im Jahr 2000.',
      en: 'It is one of Iceland’s most active volcanoes: it has erupted at least 18 times in the last 1,100 years, most recently in 2000.',
    },
    {
      de: 'Ihre Ausbrüche beginnen plötzlich und heftig. Die ersten Warnzeichen zeigen sich meist nur 25 bis 80 Minuten vorher.',
      en: 'Its eruptions start suddenly and violently. The first warning signs usually appear only 25 to 80 minutes beforehand.',
    },
    {
      de: 'Im 16. Jahrhundert zeigte ein bekanntes Buch über den Norden Europas die Hekla als Tor zu einer Höllenwelt.',
      en: 'In the 16th century, a well-known book about northern Europe showed Hekla as a gateway to a hellish world.',
    },
    {
      de: 'Ihre Ascheschichten dienen in ganz Island als Kalender, mit dem Fachleute Böden und Funde datieren.',
      en: 'Its ash layers serve as a calendar all over Iceland, which experts use to date soils and finds.',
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
        de: 'Die Plattengrenze verläuft auf Island nicht als gerade Linie, sondern in mehreren Vulkanzonen. Hekla liegt dort, wo die Östliche Vulkanzone auf die Südisländische Erdbebenzone trifft. In der Vulkanzone weichen die Platten auseinander. In der Erdbebenzone gleiten sie eher aneinander vorbei. Das macht Hekla zu einem ungewöhnlichen Vulkan.',
        en: 'In Iceland the plate boundary does not run as a straight line but through several volcanic zones. Hekla lies where the Eastern Volcanic Zone meets the South Iceland Seismic Zone. In the volcanic zone the plates move apart. In the seismic zone they rather slide past each other. This makes Hekla an unusual volcano.',
      },
    ],
    map: {
      geo: HEKLA_MAP_GEO,
      volcanoes: [
        {
          id: 'hekla',
          name: { de: 'Hekla', en: 'Hekla' },
          main: true,
          labelOffset: [-14, -10],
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
          labelOffset: [-10, 16],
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
        de: 'Auf Island driften die Nordamerikanische und die Eurasische Platte auseinander, zusammen um rund 2 cm im Jahr. Die durchgezogene Linie zeigt die Grenze im vereinfachten Modell PB2002. Östlich der Hekla zieht sie nach Nordosten durch die Östliche Vulkanzone; dort zeigen die Pfeilpaare vereinfacht das Auseinanderdriften. Westlich davon führt sie durch die Südisländische Erdbebenzone, in der die Platten aneinander vorbeigleiten, und weiter über die Halbinsel Reykjanes ins Meer. Das Modell zeigt nur eine Linie; in Wirklichkeit verteilt sich die Grenze auf mehrere Zonen. Hekla liegt nahe dieser Kreuzung. Eyjafjallajökull, Katla und die Westmännerinseln liegen weiter südlich in einer Seitenzone. Oben rechts liegt der Grímsvötn unter dem Vatnajökull, in der Östlichen Vulkanzone. Der Pfeil unten rechts zeigt, wie sich die Eurasische gegenüber der Nordamerikanischen Platte bewegt.',
        en: 'In Iceland the North American and Eurasian plates drift apart, by about 2 cm a year in total. The solid line shows the boundary in the simplified PB2002 model. East of Hekla it runs north-eastwards through the Eastern Volcanic Zone, where the pairs of arrows show, simplified, the plates moving apart. West of it, it runs through the South Iceland Seismic Zone, where the plates slide past each other, and on across the Reykjanes Peninsula into the sea. The model shows a single line; in reality the boundary is split between several zones. Hekla lies close to this junction. Eyjafjallajökull, Katla and the Westman Islands lie further south in a flank zone. At the top right, Grímsvötn lies beneath Vatnajökull, in the Eastern Volcanic Zone. The arrow at the bottom right shows how the Eurasian Plate moves relative to the North American Plate.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch die Hekla von Nordwest nach Südost',
      en: 'Cross-section through Hekla from north-west to south-east',
    },
    height: 0.6,
    craterWidth: 0.6,
    sides: {
      west: { de: 'Nordwest', en: 'North-west' },
      east: { de: 'Südost', en: 'South-east' },
    },
    omit: ['crater'],
    overrides: {
      magma: {
        text: {
          de: 'Unter der Hekla sammelt sich Magma vermutlich in großer Tiefe, je nach Messung in rund 10 bis 25 km. GPS-Messungen zeigen, dass dieser Speicher seit dem Ausbruch von 2000 wieder wächst.',
          en: 'Beneath Hekla, magma probably collects at great depth, about 10 to 25 km depending on the measurement. GPS measurements show that this store has been growing again since the eruption of 2000.',
        },
      },
      conduit: {
        text: {
          de: 'Kurz vor einem Ausbruch drückt sich Magma rasch nach oben. Dabei bebt die Erde, oft nur 25 bis 80 Minuten vor dem Ausbruch.',
          en: 'Shortly before an eruption, magma forces its way up quickly. The ground shakes as it does, often only 25 to 80 minutes before the eruption.',
        },
      },
      layers: {
        text: {
          de: 'Der Rücken besteht aus vielen Lagen von Lava und Asche. Jeder Ausbruch beginnt mit einer explosiven Phase voller Asche; danach fließt vor allem Lava aus.',
          en: 'The ridge is made of many layers of lava and ash. Every eruption begins with an explosive, ash-rich phase; after that, mostly lava flows out.',
        },
      },
    },
    extraParts: [
      {
        after: 'conduit',
        part: {
          id: 'heklugja',
          label: { de: 'Spalte Heklugjá', en: 'Heklugjá fissure' },
          text: {
            de: 'Über den Kamm zieht sich eine rund 5,5 km lange Spalte, die Heklugjá. Bei großen Ausbrüchen reißt sie oft auf ganzer Länge auf. Deshalb wächst die Hekla zu einem langen Rücken statt zu einem spitzen Kegel. Der Schnitt quert den Rücken. Die Spalte erscheint deshalb nur als schmaler Riss unter dem Kamm.',
            en: 'A fissure about 5.5 km long, Heklugjá, runs along the crest. In large eruptions it often opens along its full length. That is why Hekla grows into a long ridge instead of a pointed cone. The section cuts across the ridge, so the fissure only appears as a narrow crack beneath the crest.',
          },
          shape: {
            d: 'M462 160L474 167L480 169L486 167L498 160L488 196L484 236L476 236L472 196Z',
            material: 'lava',
          },
          marker: [480, 124],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 1104,
      text: {
        de: 'Erster Ausbruch seit der Besiedlung Islands, ein gewaltiger explosiver Ausbruch. Asche bedeckt mehr als die Hälfte der Insel. Höfe im Tal Þjórsárdalur werden vermutlich deshalb aufgegeben.',
        en: 'First eruption since the settlement of Iceland, a huge explosive eruption. Ash covers more than half of the island. Farms in the Þjórsárdalur valley are probably abandoned as a result.',
      },
    },
    {
      from: 1947,
      to: 1948,
      text: {
        de: 'Nach rund 100 Jahren Ruhe bricht Hekla am 29. März aus. Der Ausbruch dauert 13 Monate. Ein Geologe kommt ums Leben.',
        en: 'After about 100 years of quiet, Hekla erupts on 29 March. The eruption lasts 13 months. A geologist is killed.',
      },
    },
    {
      from: 1970,
      text: {
        de: 'Fluor aus der Asche vergiftet Weiden. Viele Weidetiere erkranken oder sterben.',
        en: 'Fluorine from the ash poisons pastures. Many grazing animals fall ill or die.',
      },
    },
    {
      from: 1980,
      to: 1981,
      text: {
        de: 'Zwei kurze Ausbruchsphasen. Seit 1970 brach Hekla etwa einmal pro Jahrzehnt aus, mit eher kleinen Ausbrüchen.',
        en: 'Two short eruptive phases. From 1970 onwards Hekla erupted roughly once a decade, in fairly small eruptions.',
      },
    },
    {
      from: 1991,
      text: {
        de: 'Ausbruch mit Asche und Lavaströmen. Messgeräte zeichnen den Ablauf genau auf.',
        en: 'Eruption with ash and lava flows. Instruments record its course in detail.',
      },
    },
    {
      from: 2000,
      text: {
        de: 'Letzter Ausbruch, ab dem 26. Februar: kurz, aber heftig. Zum ersten Mal wird ein Hekla-Ausbruch vorhergesagt, rund 50 Minuten vorher.',
        en: 'Most recent eruption, from 26 February: short but intense. For the first time a Hekla eruption is predicted, about 50 minutes in advance.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch von 1947', en: 'The eruption of 1947' },
    paragraphs: [
      {
        de: 'Über 100 Jahre lang war Hekla ruhig gewesen. Am Morgen des 29. März 1947 bebte im Süden Islands die Erde. Kurz darauf riss der Berg auf. Eine riesige Säule aus Dampf und Asche stieg mehr als 20 km hoch. Man sah sie bis nach Reykjavík, über 100 km entfernt.',
        en: 'Hekla had been quiet for more than 100 years. On the morning of 29 March 1947 the ground shook in the south of Iceland. Shortly afterwards the mountain tore open. A huge column of steam and ash rose more than 20 km high. It could be seen from Reykjavík, over 100 km away.',
      },
      {
        de: 'Nach der heftigen ersten Phase floss über viele Monate Lava aus dem Berg. Erst nach 13 Monaten, im April 1948, war der Ausbruch vorbei.',
        en: 'After the violent first phase, lava flowed from the mountain for many months. Only after 13 months, in April 1948, was the eruption over.',
      },
      {
        de: 'Forscher beobachteten den Ausbruch aus der Nähe. Der Geologe Steinþór Sigurðsson stand am Rand des Lavafelds, als ihn ein hochgeschleuderter Gesteinsbrocken tödlich traf. Sein Kollege Sigurður Þórarinsson vermaß die Asche und schrieb später ein grundlegendes Werk über die Ausbrüche der Hekla.',
        en: 'Scientists watched the eruption from close by. The geologist Steinþór Sigurðsson was standing at the edge of the lava field when a lump of rock flung into the air struck and killed him. His colleague Sigurður Þórarinsson measured the ash and later wrote a fundamental work on Hekla’s eruptions.',
      },
    ],
    note: {
      de: 'Wie hoch genau? Ein Bericht in der Zeitschrift Nature von 1948 nennt „mehr als 20 km“. Spätere Auswertungen kamen auf bis zu 30 km.',
      en: 'How high exactly? A report in the journal Nature in 1948 gives “more than 20 km”. Later analyses arrived at up to 30 km.',
    },
  },
  people: [
    {
      title: { de: 'Ein Tor zur Hölle?', en: 'A gateway to hell?' },
      text: {
        de: 'Schon im Mittelalter schrieben Mönche, in Islands Feuerberg liege ein Eingang zur Hölle. Im 16. Jahrhundert zeigte der schwedische Gelehrte Olaus Magnus die Hekla in seinem Buch über die Völker des Nordens als Tor zu einer Höllenwelt.',
        en: 'As early as the Middle Ages, monks wrote that Iceland’s fire mountain held an entrance to hell. In the 16th century the Swedish scholar Olaus Magnus showed Hekla as a gateway to a hellish world in his book about the peoples of the North.',
      },
    },
    {
      title: { de: 'Ein Hof unter Asche', en: 'A farm under ash' },
      text: {
        de: 'Der Ausbruch von 1104 begrub Höfe im Tal Þjórsárdalur unter dicker Bimsasche. Der Hof Stöng wurde 1939 ausgegraben. Heute zeigt ein Nachbau in der Nähe, wie die Menschen damals lebten.',
        en: 'The eruption of 1104 buried farms in the Þjórsárdalur valley under thick pumice. The farm of Stöng was excavated in 1939. Today a reconstruction nearby shows how people lived back then.',
      },
    },
    {
      title: { de: 'Gift für das Vieh', en: 'Poison for livestock' },
      text: {
        de: 'Hekla-Asche enthält viel Fluor. 1970 legte sie sich auf die Weiden, und viele Tiere, die dort grasten, wurden krank oder starben. Bei einem Ausbruch warnen die Behörden deshalb Bauern vor Fluor im Gras und im Wasser.',
        en: 'Hekla’s ash contains a lot of fluorine. In 1970 it settled on the pastures, and many animals that grazed there fell ill or died. During an eruption the authorities therefore warn farmers about fluorine in grass and water.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Der Isländische Wetterdienst (Veðurstofa Íslands) überwacht die Hekla rund um die Uhr: mit Seismometern, GPS-Stationen und Messgeräten, die feinste Dehnungen im Gestein erfassen.',
        en: 'The Icelandic Meteorological Office (Veðurstofa Íslands) monitors Hekla around the clock: with seismometers, GPS stations and instruments that detect the tiniest stretching in the rock.',
      },
      {
        de: 'Zwischen den Ausbrüchen ist die Hekla fast ganz still. Erst kurz vorher beginnen die Beben, meist 25 bis 80 Minuten vor dem Ausbruch. GPS-Messungen zeigen, dass sich in der Tiefe seit dem Ausbruch von 2000 wieder Magma ansammelt. Wann die Hekla wieder ausbricht, kann niemand vorhersagen.',
        en: 'Between eruptions Hekla is almost completely quiet. The earthquakes only begin shortly before, usually 25 to 80 minutes before the eruption. GPS measurements show that magma has been collecting again at depth since the eruption of 2000. No one can predict when Hekla will erupt again.',
      },
      {
        de: 'Die größten Gefahren sind die heftige erste Phase mit Asche und herabfallenden Gesteinsbrocken, Lavaströme und Fluor in der Asche. Der Wetterdienst hat erklärt, er könne nicht garantieren, dass Menschen am Berg rechtzeitig gewarnt werden.',
        en: 'The main hazards are the violent first phase with ash and falling rock, lava flows and fluorine in the ash. The Meteorological Office has said it cannot guarantee that people on the mountain will be warned in time.',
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
        de: 'Die Hekla liegt rund 110 km östlich von Reykjavík. Bei klarem Wetter sieht man sie von den Straßen im Süden Islands. Nahe an den Berg führen Hochlandpisten, die oft nur im Sommer offen sind.',
        en: 'Hekla lies about 110 km east of Reykjavík. In clear weather you can see it from the roads in the south of Iceland. Highland tracks, often open only in summer, lead close to the mountain.',
      },
    },
    {
      title: { de: 'Wandern', en: 'Hiking' },
      text: {
        de: 'Ein Weg führt bis zum Gipfel. Wegen der kurzen Vorwarnzeit raten Fachleute zur Vorsicht. Lavafelder und Hänge am Fuß des Berges lassen sich auch ohne Gipfeltour erleben.',
        en: 'A trail leads to the summit. Because of the short warning time, experts advise caution. You can also experience the lava fields and lower slopes without climbing to the top.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Im Sommer, wenn die Hochlandpisten offen sind und weniger Schnee liegt.',
        en: 'In summer, when the highland tracks are open and there is less snow.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Vor jeder Tour die Hinweise des Wetterdiensts und von Safetravel lesen, den Reiseplan hinterlegen und warme, wetterfeste Kleidung mitnehmen.',
        en: 'Before any trip read the advice of the Meteorological Office and Safetravel, leave your travel plan and bring warm, weatherproof clothing.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Ein Kalender aus Asche', en: 'A calendar made of ash' },
      text: {
        de: 'Der isländische Forscher Sigurður Þórarinsson ordnete Ascheschichten der Hekla nach Jahren. So lassen sich Böden und Funde datieren. Er prägte dafür den Begriff Tephrochronologie, „Zeitbestimmung mit Asche“.',
        en: 'The Icelandic scientist Sigurður Þórarinsson arranged Hekla’s ash layers by year. This makes it possible to date soils and finds. He coined the term tephrochronology for it, “dating with ash”.',
      },
    },
    {
      title: { de: 'Fast stumm', en: 'Almost silent' },
      text: {
        de: 'Viele Vulkane kündigen sich lange vorher an: Am Eyjafjallajökull wuchs 2010 schon Monate vor dem Ausbruch Magma in den Berg. Die Hekla dagegen ist zwischen ihren Ausbrüchen fast ohne Erdbeben. Selbst den Ausbruch von 2000 erkannte man erst knapp eine Stunde vorher.',
        en: 'Many volcanoes give long warnings: at Eyjafjallajökull in 2010, magma was pushing into the mountain months before the eruption. Hekla, by contrast, has almost no earthquakes between eruptions. Even the eruption of 2000 was only recognised just under an hour beforehand.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Mittelozeanischer Rücken', en: 'Mid-ocean ridge' },
      text: {
        de: 'Wo zwei Platten auseinanderdriften, steigt Magma auf und bildet neuen Meeresboden. Fast überall liegen solche Rücken tief im Meer. Auf Island kann man einen davon an Land sehen.',
        en: 'Where two plates drift apart, magma rises and forms new seafloor. Almost everywhere such ridges lie deep under the sea. In Iceland you can see one on land.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Schichtvulkan an einer Spalte', en: 'A stratovolcano on a fissure' },
      text: {
        de: 'Ein Schichtvulkan wächst aus vielen Lagen von Lava und Asche. Meist steigt das Magma durch einen Schlot auf, und ein Kegel entsteht. Bei der Hekla kommt es aus einer langen Spalte. Deshalb ist sie ein Rücken.',
        en: 'A stratovolcano grows from many layers of lava and ash. Usually magma rises through one conduit and a cone forms. At Hekla it comes out of a long fissure. That is why it is a ridge.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
  ],
  sources: [
    {
      title: { de: 'Hekla (372070)', en: 'Hekla (372070)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=372070',
      role: 'volcano-data',
    },
    {
      title: { de: 'Hekla eruptions', en: 'Hekla eruptions' },
      publisher: {
        de: 'Isländischer Wetterdienst (Veðurstofa Íslands)',
        en: 'Icelandic Meteorological Office (Veðurstofa Íslands)',
      },
      url: 'https://en.vedur.is/volcanoes/about-volcanoes/hekla/hekla-eruptions/',
    },
    {
      title: {
        de: 'Seismic characteristics of the Hekla volcano and its surroundings, Iceland',
        en: 'Seismic characteristics of the Hekla volcano and its surroundings, Iceland',
      },
      publisher: {
        de: 'Soosalu, H. und Einarsson, P., Jökull 55, 2005',
        en: 'Soosalu, H. and Einarsson, P., Jökull 55, 2005',
      },
      url: 'https://jokull.jorfi.is/articles/jokull2005.55/jokull2005.55.087.pdf',
    },
    {
      title: {
        de: 'Seismic activity related to the 2000 eruption of the Hekla volcano, Iceland',
        en: 'Seismic activity related to the 2000 eruption of the Hekla volcano, Iceland',
      },
      publisher: {
        de: 'Soosalu, H., Einarsson, P. und Þorbjarnardóttir, B. S., Bulletin of Volcanology 68, S. 21–36, 2005',
        en: 'Soosalu, H., Einarsson, P. and Þorbjarnardóttir, B. S., Bulletin of Volcanology 68, pp. 21–36, 2005',
      },
      url: 'https://doi.org/10.1007/s00445-005-0417-7',
    },
    {
      title: {
        de: 'The millennium eruption of Hekla in February 2000',
        en: 'The millennium eruption of Hekla in February 2000',
      },
      publisher: {
        de: 'Höskuldsson, Á., Óskarsson, N., Pedersen, R. u. a., Bulletin of Volcanology 70, S. 169–182, 2007',
        en: 'Höskuldsson, Á., Óskarsson, N., Pedersen, R. et al., Bulletin of Volcanology 70, pp. 169–182, 2007',
      },
      url: 'https://doi.org/10.1007/s00445-007-0128-3',
    },
    {
      title: {
        de: 'Volcano deformation at active plate boundaries: Deep magma accumulation at Hekla volcano and plate boundary deformation in south Iceland',
        en: 'Volcano deformation at active plate boundaries: Deep magma accumulation at Hekla volcano and plate boundary deformation in south Iceland',
      },
      publisher: {
        de: 'Geirsson, H., LaFemina, P., Árnadóttir, Þ. u. a., Journal of Geophysical Research 117, B11409, 2012',
        en: 'Geirsson, H., LaFemina, P., Árnadóttir, Þ. et al., Journal of Geophysical Research 117, B11409, 2012',
      },
      url: 'https://doi.org/10.1029/2012JB009400',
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
        de: 'The 1104 AD Plinian eruption of Hekla volcano, Iceland (Tagungsbeitrag)',
        en: 'The 1104 AD Plinian eruption of Hekla volcano, Iceland (conference abstract)',
      },
      publisher: {
        de: 'American Geophysical Union, Fall Meeting 2013, V23C-2837',
        en: 'American Geophysical Union, Fall Meeting 2013, V23C-2837',
      },
      url: 'https://ui.adsabs.harvard.edu/abs/2013AGUFM.V23C2837J',
    },
    {
      title: {
        de: 'Abandonment of farms in Þjórsárdalur, Iceland (Arctic Anthropology, 2007)',
        en: 'Abandonment of farms in Þjórsárdalur, Iceland (Arctic Anthropology, 2007)',
      },
      publisher: {
        de: 'Dugmore, A. J. u. a., Durham Research Online',
        en: 'Dugmore, A. J. et al., Durham Research Online',
      },
      url: 'https://dro.dur.ac.uk/5226',
    },
    {
      title: { de: 'The New Eruption from Hekla', en: 'The New Eruption from Hekla' },
      publisher: {
        de: 'Tyrrell, G. W., Nature 161, S. 41–42, 1948',
        en: 'Tyrrell, G. W., Nature 161, pp. 41–42, 1948',
      },
      url: 'https://doi.org/10.1038/161041a0',
    },
    {
      title: {
        de: 'Jökull Nr. 62 (2012), S. 9: Sigurður Þórarinsson und der Hekla-Ausbruch 1947–1948',
        en: 'Jökull No. 62 (2012), p. 9: Sigurður Þórarinsson and the Hekla eruption of 1947–1948',
      },
      publisher: {
        de: 'Jöklarannsóknafélag Íslands; digitalisiert von timarit.is',
        en: 'Iceland Glaciological Society; digitised by timarit.is',
      },
      url: 'https://timarit.is/page/7011100',
    },
    {
      title: { de: 'Memorial to Sigurður Thórarinsson', en: 'Memorial to Sigurður Thórarinsson' },
      publisher: { de: 'Geological Society of America', en: 'Geological Society of America' },
      url: 'https://rock.geosociety.org/net/documents/gsa/memorials/v15/Thorarinsson-S.pdf',
    },
    {
      title: {
        de: 'Unique photo of Hekla eruption published for the first time (29.03.2017)',
        en: 'Unique photo of Hekla eruption published for the first time (29 Mar 2017)',
      },
      publisher: { de: 'Iceland Monitor (mbl.is)', en: 'Iceland Monitor (mbl.is)' },
      url: 'https://icelandmonitor.mbl.is/news/nature_and_travel/2017/03/29/unique_photo_of_hekla_eruption_published_for_the_fi',
    },
    {
      title: {
        de: 'Mount Hekla shows signs of high magma pressure (24.07.2020)',
        en: 'Mount Hekla shows signs of high magma pressure (24 Jul 2020)',
      },
      publisher: { de: 'Iceland Monitor (mbl.is)', en: 'Iceland Monitor (mbl.is)' },
      url: 'https://icelandmonitor.mbl.is/news/news/2020/07/24/mount_hekla_shows_signs_of_high_magma_pressure',
    },
    {
      title: {
        de: 'The Risk of Hiking up Hekla (05.04.2019)',
        en: 'The Risk of Hiking up Hekla (5 Apr 2019)',
      },
      publisher: { de: 'Iceland Monitor (mbl.is)', en: 'Iceland Monitor (mbl.is)' },
      url: 'https://icelandmonitor.mbl.is/news/nature_and_travel/2019/04/05/the_risk_of_hiking_up_hekla',
    },
    {
      title: { de: 'Volcanic ash impacts: Hekla 1970', en: 'Volcanic ash impacts: Hekla 1970' },
      publisher: { de: 'U.S. Geological Survey', en: 'U.S. Geological Survey' },
      url: 'https://volcanoes.usgs.gov/volcanic_ash/hekla.html',
    },
    {
      title: {
        de: 'The 2010 Eyjafjallajökull eruption, Iceland – Report to ICAO (Juni 2012; Fluorwarnungen für Bauern, Messnetz Südisland)',
        en: 'The 2010 Eyjafjallajökull eruption, Iceland – Report to ICAO (June 2012; fluorine warnings for farmers, south Iceland monitoring network)',
      },
      publisher: {
        de: 'Isländischer Wetterdienst, Institut für Geowissenschaften der Universität Island, Zivilschutz Island',
        en: 'Icelandic Meteorological Office, Institute of Earth Sciences of the University of Iceland, Icelandic Civil Protection',
      },
      url: 'https://www.almannavarnir.is/wp-content/uploads/2016/05/ICAOreport_web_lr.pdf',
    },
    {
      title: {
        de: 'Olaus Magnus: Historia delle genti et della natura delle cose settentrionali (Venedig 1565), Darstellung der Hekla',
        en: 'Olaus Magnus: Historia delle genti et della natura delle cose settentrionali (Venice 1565), depiction of Hekla',
      },
      publisher: {
        de: 'Cornell University Library, Digital Collections',
        en: 'Cornell University Library, Digital Collections',
      },
      url: 'https://digital.library.cornell.edu/catalog/ss:544131',
    },
    {
      title: {
        de: 'Sigurður Þórarinsson: Hekla als Höllentor in mittelalterlichen Schriften, u. a. bei Herbert von Clairvaux (Náttúrufræðingurinn, 1952)',
        en: 'Sigurður Þórarinsson: Hekla as a gateway to hell in medieval writings, including Herbert of Clairvaux (Náttúrufræðingurinn, 1952)',
      },
      publisher: {
        de: 'Náttúrufræðingurinn, über timarit.is',
        en: 'Náttúrufræðingurinn, via timarit.is',
      },
      url: 'https://timarit.is/page/4267587?lang=is',
    },
    {
      title: {
        de: 'Þjóðveldisbærinn Stöng – Iceland’s Pompeii',
        en: 'Þjóðveldisbærinn Stöng – Iceland’s Pompeii',
      },
      publisher: { de: 'HeritageDaily, Mai 2024', en: 'HeritageDaily, May 2024' },
      url: 'https://www.heritagedaily.com/2024/05/thjodveldisbaerinn-stong-icelands-pompeii/151829',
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
      title: { de: 'Reisesicherheit in Island', en: 'Travel safety in Iceland' },
      publisher: {
        de: 'Safetravel (Isländischer Verband für Such- und Rettungsdienste)',
        en: 'Safetravel (Icelandic Association for Search and Rescue)',
      },
      url: 'https://safetravel.is/',
    },
    HEKLA_IMAGE_SOURCE,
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
