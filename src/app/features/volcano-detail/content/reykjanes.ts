import { REYKJANES_IMAGE, REYKJANES_IMAGE_SOURCE } from './reykjanes-image';
import { REYKJANES_MAP_GEO } from './reykjanes-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Reykjanes. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026, Prüfung
 * durch mr-blue steht aus.
 *
 * Strittig oder unsicher und deshalb vorsichtig formuliert:
 * - Zuordnung: Das GVP führt Svartsengi und die Kraterreihe Sundhnúkur unter „Reykjanes“ (371020). Den Fagradalsfjall
 *   (Ausbrüche 2021–2023) führt das GVP als eigenen Vulkan (371032), nicht unter Krýsuvík-Trölladyngja (371030), dessen
 *   letzter Ausbruch dort im 14. Jahrhundert liegt. Der isländische Vulkankatalog beschreibt Reykjanes und Svartsengi
 *   als zwei benachbarte Vulkansysteme; der Wetterdienst spricht vom Vulkan „Reykjanes-Svartsengi“ und vom System
 *   Fagradalsfjall. Der Text sagt deshalb „Nachbarsystem Fagradalsfjall“ und nennt die GVP-Sicht ausdrücklich.
 * - Zahl der Ausbrüche: neun von Dezember 2023 bis August 2025 (Vulkankatalog; Parks u. a. 2026). „Sechs im Jahr 2024“
 *   ist daraus abgeleitet: einer 2023 (NASA, 18.12.2023), zwei 2025 (Parks u. a. 2026: 1. April und 16. Juli).
 * - Zahl der Vulkansysteme: Wetterdienst (Gefahrenbericht 2026) sieben, Vulkankatalog sechs (ohne eigenes System
 *   Fagradalsfjall) → „sieben“ nach der neueren Quelle; „die beiden westlichsten“ gilt in beiden Zählungen.
 * - Einwohnerzahl Grindavík: Eos „etwa 3.300“, AFP „4.000“ → „mehrere Tausend Menschen“.
 * - Datum der Räumung: Universität Uppsala und Eos (12/2023) 10. November, AFP 11. November → „noch in derselben Nacht“.
 * - Ursache des schnellen Magmaflusses: Sigmundsson u. a. 2024 und Eos 2/2024: tektonische Spannung mindestens so
 *   wichtig wie der Magmadruck; über welchen Zeitraum sie sich aufbaute, sagen die Quellen nicht → „langsam“.
 * - 14.1.2024: NASA „burned three homes“; ob die zweite Spalte innerhalb oder außerhalb des Walls lag, beschreiben die
 *   Quellen unterschiedlich → nur „am Stadtrand“.
 * - Schräge Plattengrenze: Keiding u. a. 2008 (GPS 2000–2006) rund 18 mm/Jahr seitlich, rund 7 mm/Jahr Öffnung.
 * - Lage heute: letzter Bericht des Wetterdiensts vom 11.12.2026 (isländisch). Keine Prognose; die Aussage des
 *   Wetterdiensts zum „wahrscheinlichsten Szenario“ wird als solche zitiert. Die Ausbruchsserie gilt dort nicht als beendet.
 * - Mini-Karte ohne Pfeile: PB2002 legt die Grenze als Linie entlang der Halbinsel; die Platten driften schräg dazu.
 */
export const REYKJANES: VolcanoDetailContent = {
  id: 'reykjanes',
  image: {
    ...REYKJANES_IMAGE,
    alt: {
      de: 'Blick von oben in einen Krater der Kraterreihe Sundhnúkur im August 2025: In der Mitte glüht orangerote Lava, ringsum steile Wände aus dunkler Schlacke, rechts steigt weißer Dampf auf',
      en: 'View from above into a crater of the Sundhnúkur crater row in August 2025: orange-red lava glows in the centre, surrounded by steep walls of dark cinder, with white steam rising on the right',
    },
  },
  plateSetting: {
    de: 'Auf Island, wo die Nordamerikanische und die Eurasische Platte auseinanderdriften; auf der Halbinsel Reykjanes verläuft die Grenze schräg, die Platten gleiten dort zugleich aneinander vorbei',
    en: 'In Iceland, where the North American and Eurasian plates drift apart; on the Reykjanes Peninsula the boundary runs at an angle, and the plates also slide past each other there',
  },
  essentials: [
    {
      de: 'Reykjanes ist ein Vulkanfeld im Südwesten Islands. Es hat keinen großen Vulkanberg, sondern lange Streifen aus Spalten und Kraterreihen.',
      en: 'Reykjanes is a volcanic field in south-west Iceland. It has no large volcanic mountain, but long strips of fissures and crater rows.',
    },
    {
      de: 'Von Dezember 2023 bis August 2025 brach die Kraterreihe Sundhnúkur neunmal aus, nur wenige Kilometer nördlich des Fischerorts Grindavík.',
      en: 'From December 2023 to August 2025 the Sundhnúkur crater row erupted nine times, just a few kilometres north of the fishing town of Grindavík.',
    },
    {
      de: 'Im November 2023 drang Magma in einen 15 km langen Spalt unter der Stadt. Grindavík wurde geräumt; im Januar 2024 brannten dort drei Häuser.',
      en: 'In November 2023 magma forced its way into a crack 15 km long beneath the town. Grindavík was evacuated; in January 2024 three houses burned there.',
    },
    {
      de: 'Wälle aus Erde und Gestein schützen das Kraftwerk Svartsengi, die Blaue Lagune und Grindavík vor der Lava.',
      en: 'Walls of earth and rock protect the Svartsengi power plant, the Blue Lagoon and Grindavík from the lava.',
    },
    {
      de: 'Unter Svartsengi sammelt sich weiter Magma. Der Isländische Wetterdienst sieht die Ausbruchsserie nicht als beendet an.',
      en: 'Magma continues to collect beneath Svartsengi. The Icelandic Meteorological Office does not consider the series of eruptions to be over.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Mitten durch den Atlantik zieht sich ein Gebirge unter Wasser, der Mittelatlantische Rücken. Hier driften zwei Platten auseinander: die Nordamerikanische nach Westen, die Eurasische nach Osten. Auf Island sind es zusammen rund 2 cm im Jahr. Unter Island steigt zudem außergewöhnlich viel heißes Gestein auf. Deshalb ragt der Rücken hier als Insel aus dem Meer.',
        en: 'An underwater mountain range runs through the middle of the Atlantic, the Mid-Atlantic Ridge. Here two plates drift apart: the North American Plate to the west, the Eurasian Plate to the east. In Iceland they separate by about 2 cm a year in total. In addition, an unusually large amount of hot rock rises beneath Iceland. That is why the ridge rises out of the sea here as an island.',
      },
      {
        de: 'Auf der Halbinsel Reykjanes kommt der Rücken aus dem Meer an Land. Die Plattengrenze verläuft hier schräg zur Richtung, in der die Platten auseinanderdriften. Messungen zeigen: Die Platten gleiten hier rund 1,8 cm im Jahr seitlich aneinander vorbei und weichen nur etwa 0,7 cm auseinander. Die Erdkruste ist deshalb von vielen Spalten und Brüchen durchzogen.',
        en: 'On the Reykjanes Peninsula the ridge comes ashore from the sea. Here the plate boundary runs at an angle to the direction in which the plates drift apart. Measurements show that the plates slide past each other sideways by about 1.8 cm a year here and move apart by only about 0.7 cm. The crust is therefore criss-crossed by many fissures and faults.',
      },
      {
        de: 'Auf der Halbinsel liegen sieben Vulkansysteme. Jedes ist ein langer Streifen aus Spalten und Kraterreihen, schräg zur Plattengrenze. Einen großen Vulkanberg hat keines. Das Global Volcanism Program fasst die beiden westlichsten, Reykjanes und Svartsengi, zum Vulkan Reykjanes zusammen. Zu Svartsengi gehört die Kraterreihe Sundhnúkur. Der Fagradalsfjall, der von 2021 bis 2023 ausbrach, gilt als eigenes Nachbarsystem.',
        en: 'There are seven volcanic systems on the peninsula. Each is a long strip of fissures and crater rows, at an angle to the plate boundary. None of them has a large volcanic mountain. The Global Volcanism Program combines the two westernmost, Reykjanes and Svartsengi, into the volcano Reykjanes. The Sundhnúkur crater row belongs to Svartsengi. Fagradalsfjall, which erupted from 2021 to 2023, counts as a separate neighbouring system.',
      },
      {
        de: 'Die Vulkane hier brechen nicht gleichmäßig aus, sondern in Phasen, die man auf Isländisch „Feuer“ nennt. Ein solches Feuer dauert in einem Vulkansystem einige Jahrzehnte; über die ganze Halbinsel zieht sich eine aktive Zeit über mehrere Jahrhunderte. Danach bleibt es oft viele Jahrhunderte ruhig. In den letzten 3.500 Jahren begannen die aktiven Zeiten etwa alle 900 bis 1.200 Jahre. Svartsengi war zuletzt um 1240 ausgebrochen.',
        en: 'The volcanoes here do not erupt evenly, but in phases called “Fires” in Icelandic. In one volcanic system such a Fire lasts a few decades; across the whole peninsula an active period spans several centuries. Afterwards it often stays quiet for many centuries. Over the last 3,500 years the active periods began roughly every 900 to 1,200 years. Svartsengi had last erupted around 1240.',
      },
    ],
    map: {
      geo: REYKJANES_MAP_GEO,
      volcanoes: [
        {
          id: 'reykjanes',
          name: { de: 'Reykjanes', en: 'Reykjanes' },
          main: true,
          labelOffset: [-8, 22],
          labelAnchor: 'end',
        },
        {
          id: 'fagradalsfjall',
          name: { de: 'Fagradalsfjall', en: 'Fagradalsfjall' },
          labelOffset: [-6, -12],
          labelAnchor: 'end',
        },
        {
          id: 'krysuvik-trolladyngja',
          name: { de: 'Krýsuvík', en: 'Krýsuvík' },
          labelOffset: [-26, 24],
        },
        {
          id: 'brennisteinsfjoll',
          name: { de: 'Brennisteinsfjöll', en: 'Brennisteinsfjöll' },
          labelOffset: [8, -10],
        },
        { id: 'hengill', name: { de: 'Hengill', en: 'Hengill' }, labelOffset: [10, 4] },
      ],
      motion: {
        from: [470, 380],
        to: [516, 392],
        label: {
          x: 540,
          y: 416,
          anchor: 'end',
          text: { de: 'Plattenbewegung', en: 'Plate motion' },
          tone: 'plate',
          small: true,
        },
      },
      labels: [
        { x: 560, y: 120, text: { de: 'Island', en: 'Iceland' }, tone: 'land', anchor: 'middle' },
        {
          x: 224,
          y: 286,
          text: { de: 'Grindavík', en: 'Grindavík' },
          tone: 'muted',
          anchor: 'middle',
          small: true,
        },
        {
          x: 200,
          y: 430,
          text: { de: 'Atlantik', en: 'Atlantic' },
          tone: 'muted',
          anchor: 'middle',
        },
        {
          x: 150,
          y: 60,
          text: { de: 'Nordamerikanische Platte', en: 'North American Plate' },
          tone: 'plate',
          anchor: 'middle',
        },
        {
          x: 630,
          y: 350,
          text: { de: 'Eurasische Platte', en: 'Eurasian Plate' },
          tone: 'plate',
          anchor: 'end',
        },
      ],
      caption: {
        de: 'Auf Island driften die Nordamerikanische und die Eurasische Platte auseinander, zusammen um rund 2 cm im Jahr. Die gestrichelte Linie zeigt die Grenze im vereinfachten Modell PB2002. Sie verläuft längs über die Halbinsel Reykjanes und damit schräg zur Richtung, in der die Platten auseinanderdriften. Die Platten gleiten hier vor allem aneinander vorbei und weichen nur wenig auseinander. Die Karte zeigt deshalb keine Pfeile senkrecht zur Grenze. Der Pfeil unten rechts zeigt, wie sich die Eurasische gegenüber der Nordamerikanischen Platte bewegt. Die Kraterreihe Sundhnúkur liegt gleich nördlich von Grindavík, zwischen dem Punkt für Reykjanes und dem Fagradalsfjall.',
        en: 'In Iceland the North American and Eurasian plates drift apart, by about 2 cm a year in total. The dashed line shows the boundary in the simplified PB2002 model. It runs lengthwise across the Reykjanes Peninsula and so at an angle to the direction in which the plates drift apart. Here the plates mainly slide past each other and move apart only a little. The map therefore shows no arrows at right angles to the boundary. The arrow at the bottom right shows how the Eurasian Plate moves relative to the North American Plate. The Sundhnúkur crater row lies just north of Grindavík, between the point for Reykjanes and Fagradalsfjall.',
      },
    },
  },
  structure: crossSectionFromTemplate('volcanic-field', {
    title: {
      de: 'Querschnitt durch die Halbinsel Reykjanes bei Grindavík von Nord nach Süd',
      en: 'Cross-section through the Reykjanes Peninsula near Grindavík from north to south',
    },
    height: 0.6,
    sides: {
      west: { de: 'Nord · Vogar', en: 'North · Vogar' },
      east: { de: 'Süd · Grindavík', en: 'South · Grindavík' },
    },
    overrides: {
      magma: {
        label: { de: 'Magmaspeicher', en: 'Magma reservoir' },
        text: {
          de: 'Rund 4 bis 5 km unter Svartsengi sammelt sich Magma aus größerer Tiefe. Dabei hebt sich der Boden. Bei jedem Ausbruch floss ein Teil des Magmas ab, und der Boden sank wieder. Svartsengi liegt wenige Kilometer westlich dieses Schnitts.',
          en: 'About 4 to 5 km beneath Svartsengi, magma from greater depth collects. As it does, the ground rises. In each eruption part of the magma drained away, and the ground sank again. Svartsengi lies a few kilometres west of this section.',
        },
      },
      conduit: {
        label: { de: 'Magmagang', en: 'Dike' },
        text: {
          de: 'Das Magma steigt hier nicht durch einen festen Schlot auf. Es drückt sich in einen senkrechten Spalt im Gestein, einen Gang. Am 10. November 2023 entstand so ein 15 km langer Gang in 1 bis 5 km Tiefe. Er reichte bis unter Grindavík und weitete sich um bis zu 8 m.',
          en: 'Here magma does not rise through a fixed conduit. It forces its way into a vertical crack in the rock, a dike. On 10 November 2023 a dike 15 km long formed this way, 1 to 5 km below the surface. It reached beneath Grindavík and widened by up to 8 m.',
        },
      },
      cone: {
        label: { de: 'Kraterreihe Sundhnúkur', en: 'Sundhnúkur crater row' },
        text: {
          de: 'Zwischen Dezember 2023 und August 2025 riss hier der Boden neunmal auf. Lava sprudelte aus Spalten, die bis zu einige Kilometer lang waren. Entlang der Spalten wuchsen Reihen kleiner Krater aus Schlacke.',
          en: 'Between December 2023 and August 2025 the ground split open here nine times. Lava gushed from fissures up to several kilometres long. Rows of small cinder craters grew along the fissures.',
        },
      },
      field: {
        label: { de: 'Ältere Krater und Hügel', en: 'Older craters and hills' },
        text: {
          de: 'Die Halbinsel ist von älteren Lavafeldern und Kraterreihen bedeckt. Manche Hügel entstanden in der letzten Eiszeit, als Lava unter dem Eis ausbrach.',
          en: 'The peninsula is covered by older lava fields and crater rows. Some hills formed during the last ice age, when lava erupted beneath the ice.',
        },
      },
    },
    extraParts: [
      {
        after: 'cone',
        part: {
          id: 'new-lava',
          label: { de: 'Neue Lava', en: 'New lava' },
          text: {
            de: 'Von 2023 bis 2025 floss frische Lava über die alten Lavafelder. Sie begrub Straßen und Leitungen und am Stadtrand von Grindavík auch Häuser.',
            en: 'From 2023 to 2025 fresh lava flowed over the old lava fields. It buried roads and pipelines, and on the edge of Grindavík houses as well.',
          },
          shape: { d: 'M552 275L574 286L618 286L620 300L590 300Z', material: 'lava' },
          marker: [590, 268],
        },
      },
      {
        after: 'new-lava',
        part: {
          id: 'barrier',
          label: { de: 'Schutzwall', en: 'Protective barrier' },
          text: {
            de: 'Ab November 2023 schütteten Bagger Wälle aus Erde und Gestein auf. Sie lenkten Lava an Grindavík, am Kraftwerk Svartsengi und an der Blauen Lagune vorbei. Ganz aufhalten konnten sie die Lava nicht immer.',
            en: 'From November 2023 excavators piled up walls of earth and rock. They steered lava past Grindavík, the Svartsengi power plant and the Blue Lagoon. They could not always stop the lava completely.',
          },
          shape: { d: 'M622 300L630 282L642 282L650 300Z', material: 'strata' },
          marker: [636, 266],
        },
      },
      {
        part: {
          id: 'grindavik',
          label: { de: 'Grindavík', en: 'Grindavík' },
          text: {
            de: 'Der Fischerort liegt nur wenige Kilometer südlich der Kraterreihe. Seit November 2023 wurde er mehrmals geräumt. Über dem Gang von 2023 sank der Boden in einem Teil der Stadt ein, und Spalten öffneten sich.',
            en: 'The fishing town lies just a few kilometres south of the crater row. Since November 2023 it has been evacuated several times. Above the 2023 dike the ground sank in part of the town, and fissures opened.',
          },
          shape: {
            d: 'M806 300V287L814 280L822 287V300Z M832 300V289L840 282L848 289V300Z M858 300V286L866 279L874 286V300Z M884 300V288L892 281L900 288V300Z M910 300V287L918 280L926 287V300Z',
            material: 'strata',
          },
          marker: [866, 262],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -11000,
      approximate: true,
      text: {
        de: 'Vor mehr als 13.000 Jahren entsteht der Lavaschild Sandfellshæð, rund 6 km³ Lava. Es ist der größte bekannte Lavaausbruch in diesem Gebiet.',
        en: 'More than 13,000 years ago the Sandfellshæð lava shield forms, about 6 km³ of lava. It is the largest known lava eruption in this area.',
      },
    },
    {
      from: 1210,
      to: 1240,
      text: {
        de: 'Die Reykjanes-Feuer: mindestens sechs Ausbrüche in 30 Jahren, an Land und im Meer vor der Küste. 1226 bedeckt Asche die ganze Halbinsel. Bei Svartsengi fließt Lava über rund 50 km².',
        en: 'The Reykjanes Fires: at least six eruptions in 30 years, on land and in the sea off the coast. In 1226 ash covers the whole peninsula. Near Svartsengi lava spreads over about 50 km².',
      },
    },
    {
      from: 1976,
      text: {
        de: 'Bei Svartsengi beginnt ein Erdwärmekraftwerk zu arbeiten. Grindavík bekommt im November heißes Wasser zum Heizen.',
        en: 'A geothermal power plant begins operating at Svartsengi. In November Grindavík receives hot water for heating.',
      },
    },
    {
      from: 2021,
      to: 2023,
      text: {
        de: 'Nach über einem Jahr mit Erdbeben bricht am 19. März 2021 das Nachbarsystem Fagradalsfjall aus. 2022 und 2023 folgen dort zwei weitere Ausbrüche.',
        en: 'After more than a year of earthquakes, the neighbouring Fagradalsfjall system erupts on 19 March 2021. Two more eruptions follow there in 2022 and 2023.',
      },
    },
    {
      from: 2023,
      text: {
        de: 'Am 10. November dringt Magma in einen 15 km langen Gang unter Grindavík. Die Stadt wird geräumt. Am 18. Dezember bricht die Kraterreihe Sundhnúkur aus, auf einer rund 4 km langen Spalte.',
        en: 'On 10 November magma forces its way into a dike 15 km long beneath Grindavík. The town is evacuated. On 18 December the Sundhnúkur crater row erupts along a fissure about 4 km long.',
      },
    },
    {
      from: 2024,
      text: {
        de: 'Sechs weitere Ausbrüche. Am 14. Januar erreicht Lava den Stadtrand von Grindavík, drei Häuser brennen. Am 8. Februar zerstört Lava die Heißwasserleitung von Svartsengi.',
        en: 'Six more eruptions. On 14 January lava reaches the edge of Grindavík and three houses burn. On 8 February lava destroys the hot-water pipeline from Svartsengi.',
      },
    },
    {
      from: 2025,
      text: {
        de: 'Die bisher letzten beiden Ausbrüche der Serie. Am 1. April bricht die Kraterreihe für wenige Stunden aus. Am 16. Juli beginnt ein Ausbruch, der am 5. August endet.',
        en: 'The two most recent eruptions of the series so far. On 1 April the crater row erupts for a few hours. On 16 July an eruption begins that ends on 5 August.',
      },
    },
  ],
  famousEruption: {
    title: {
      de: 'Grindavík: eine Stadt zwischen Lava und Wällen',
      en: 'Grindavík: a town between lava and walls',
    },
    paragraphs: [
      {
        de: 'Ab Oktober 2023 bebte die Erde bei Svartsengi immer häufiger. In der Tiefe hatte sich Magma gesammelt. Am 10. November schoss es in einen senkrechten Spalt im Gestein, der sich 15 km weit bis unter Grindavík zog. Für kurze Zeit strömten mehr als 7.000 m³ Magma pro Sekunde hinein.',
        en: 'From October 2023 earthquakes near Svartsengi became more and more frequent. Magma had collected at depth. On 10 November it shot into a vertical crack in the rock that stretched 15 km to beneath Grindavík. For a short time more than 7,000 m³ of magma flowed in per second.',
      },
      {
        de: 'Noch in derselben Nacht mussten die Menschen Grindavík verlassen. In dreieinhalb Stunden war der Ort mit mehreren Tausend Einwohnern geräumt. Über dem Spalt sank ein Streifen Boden ein, mitten durch einen Teil der Stadt.',
        en: 'That same night the people had to leave Grindavík. Within three and a half hours the town of several thousand inhabitants had been evacuated. Above the crack a strip of ground sank, right through part of the town.',
      },
      {
        de: 'Bagger begannen, Wälle aus Erde und Gestein aufzuschütten, zuerst um das Kraftwerk Svartsengi und die Blaue Lagune, später auch nördlich der Stadt. Am 18. Dezember brach die Kraterreihe Sundhnúkur aus, rund 4 km nordöstlich von Grindavík. Die Lava floss damals vom Ort weg.',
        en: 'Excavators began piling up walls of earth and rock, first around the Svartsengi power plant and the Blue Lagoon, later north of the town as well. On 18 December the Sundhnúkur crater row erupted, about 4 km north-east of Grindavík. At that time the lava flowed away from the town.',
      },
      {
        de: 'Am Morgen des 14. Januar 2024 riss die Erde etwa 1 km vor der Stadt auf. Die Wälle lenkten einen Teil der Lava nach Westen ab. Mittags öffnete sich eine zweite, kleinere Spalte direkt am Stadtrand. Ihre Lava setzte drei Häuser in Brand. Bis September 2024 kaufte eine staatliche Gesellschaft fast 900 der rund 1.200 Gebäude des Ortes auf. Wer möchte, soll sein Haus später zurückkaufen können.',
        en: 'On the morning of 14 January 2024 the ground split open about 1 km from the town. The walls diverted part of the lava to the west. At midday a second, smaller fissure opened right on the edge of town. Its lava set three houses on fire. By September 2024 a state-owned company had bought almost 900 of the town’s roughly 1,200 buildings. Those who wish are to be able to buy their homes back later.',
      },
    ],
    note: {
      de: 'Warum so viel auf einmal? Nicht nur der Druck des Magmas riss den Spalt auf. Mindestens ebenso wichtig war Spannung in der Erdkruste, die sich durch das Auseinanderdriften der Platten langsam aufgebaut hatte. Als das Gestein nachgab, konnte das Magma besonders schnell nachströmen.',
      en: 'Why so much at once? It was not only the pressure of the magma that split the rock open. At least as important was stress in the crust, which had slowly built up as the plates drifted apart. When the rock gave way, the magma was able to flow in especially fast.',
    },
  },
  people: [
    {
      title: { de: 'Kraftwerk und Blaue Lagune', en: 'Power plant and Blue Lagoon' },
      text: {
        de: 'Seit 1976 nutzt das Kraftwerk Svartsengi die Hitze im Untergrund. Zuerst lieferte es heißes Wasser, seit 1978 auch Strom. Es war eines der ersten Kraftwerke weltweit, das beides zugleich erzeugte. Sein salziges Abwasser sammelte sich in der Lava zu einem Teich. Daraus wurde die Blaue Lagune, heute ein bekanntes Thermalbad.',
        en: 'Since 1976 the Svartsengi power plant has used the heat underground. It first supplied hot water, and since 1978 electricity too. It was one of the first plants in the world to produce both at once. Its salty waste water collected in the lava to form a pond. This became the Blue Lagoon, today a well-known thermal spa.',
      },
    },
    {
      title: { de: 'Ohne heißes Wasser im Winter', en: 'No hot water in winter' },
      text: {
        de: 'Das Kraftwerk liefert heißes Wasser für die Heizungen der Halbinsel. Am 8. Februar 2024 zerstörte Lava die wichtigste Leitung. Rund 28.000 Menschen in der Region Suðurnes waren betroffen. Bei bis zu minus 14 Grad arbeiteten Trupps die Nacht durch an einer Ersatzleitung.',
        en: 'The power plant supplies hot water for heating across the peninsula. On 8 February 2024 lava destroyed the main pipeline. About 28,000 people in the Suðurnes region were affected. In temperatures as low as minus 14 degrees, crews worked through the night on a replacement pipeline.',
      },
    },
    {
      title: { de: 'Leben zwischen Vulkansystemen', en: 'Living among volcanic systems' },
      text: {
        de: 'Mehr als die Hälfte der Menschen in Island lebt in einem Gebiet mit sieben Vulkansystemen, auch die Hauptstadt Reykjavík. Der internationale Flughafen Keflavík liegt nur rund 5 km vom Vulkansystem Reykjanes entfernt. Der Wetterdienst erstellt deshalb Karten, die zeigen, wo Lava künftig eher ausbrechen und wohin sie fließen könnte.',
        en: 'More than half of Iceland’s people live in an area with seven volcanic systems, including the capital Reykjavík. Keflavík International Airport lies only about 5 km from the Reykjanes volcanic system. The Meteorological Office is therefore producing maps that show where lava is more likely to erupt in future and where it could flow.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Der Isländische Wetterdienst (Veðurstofa Íslands) überwacht die Halbinsel rund um die Uhr: mit Seismometern, GPS-Stationen, Satellitenmessungen und Glasfaserkabeln im Boden. Er misst auch den Druck in Bohrlöchern.',
        en: 'The Icelandic Meteorological Office (Veðurstofa Íslands) monitors the peninsula around the clock: with seismometers, GPS stations, satellite measurements and fibre-optic cables in the ground. It also measures the pressure in boreholes.',
      },
      {
        de: 'Der bisher letzte Ausbruch dauerte vom 16. Juli bis 5. August 2025. Seitdem sammelt sich unter Svartsengi wieder Magma. Im März 2026 war es mehr als vor jedem früheren Ausbruch der Serie. Der Wetterdienst schrieb damals, nichts deute auf ein Ende der Serie hin. Solche Phasen können auf der Halbinsel Jahrzehnte bis Jahrhunderte dauern, mit langen Pausen.',
        en: 'The most recent eruption so far lasted from 16 July to 5 August 2025. Since then magma has been collecting beneath Svartsengi again. In March 2026 there was more than before any earlier eruption in the series. The Meteorological Office wrote at the time that nothing indicated an end to the series. On the peninsula such phases can last decades to centuries, with long pauses.',
      },
      {
        de: 'Stand 11. Dezember 2026: Bei Svartsengi hob sich der Boden in drei Monaten um 2 bis 3 cm. Der Wetterdienst hält es für am wahrscheinlichsten, dass Magma erneut in die Kraterreihe Sundhnúkur vordringt; das könnte zu einem Ausbruch führen. Wann, kann niemand sagen. Bei früheren Ausbrüchen blieben zwischen den ersten Anzeichen und dem Ausbruch nur 20 Minuten bis gut 4 Stunden.',
        en: 'As of 11 December 2026: near Svartsengi the ground had risen by 2 to 3 cm in three months. The Meteorological Office considers it most likely that magma will again push into the Sundhnúkur crater row; this could lead to an eruption. No one can say when. In earlier eruptions there were only 20 minutes to just over 4 hours between the first signs and the eruption.',
      },
      {
        de: 'Die größten Gefahren sind Lava, Spalten im Boden und Gase. Der Wetterdienst gibt eine Gefahrenkarte heraus; Sperrungen verfügen die Behörden.',
        en: 'The main hazards are lava, fissures in the ground and gases. The Meteorological Office publishes a hazard map; closures are ordered by the authorities.',
      },
    ],
    monitoring: {
      label: {
        de: 'Isländischer Wetterdienst (Veðurstofa Íslands)',
        en: 'Icelandic Meteorological Office (Veðurstofa Íslands)',
      },
      url: 'https://www.vedur.is/en/',
    },
  },
  visit: [
    {
      title: { de: 'Geopark Reykjanes', en: 'Reykjanes Geopark' },
      text: {
        de: 'Die Halbinsel ist ein UNESCO-Geopark mit 55 besonderen Orten. Bei Sandvík führt eine Fußgängerbrücke über eine breite Spalte, die „Brücke zwischen den Kontinenten“. Sie wurde 2002 als Zeichen für die Verbindung von Europa und Nordamerika gebaut.',
        en: 'The peninsula is a UNESCO Geopark with 55 special sites. Near Sandvík a footbridge crosses a wide fissure, the “Bridge between Continents”. It was built in 2002 as a symbol of the link between Europe and North America.',
      },
    },
    {
      title: { de: 'Gunnuhver', en: 'Gunnuhver' },
      text: {
        de: 'Nahe dem Leuchtturm an der Südwestspitze dampft und brodelt es: Gunnuhver ist mit rund 20 m Breite der größte Schlammtopf Islands.',
        en: 'Near the lighthouse at the south-western tip it steams and bubbles: at about 20 m across, Gunnuhver is the largest mud pool in Iceland.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Um Grindavík und die Kraterreihe können Straßen und Wege kurzfristig gesperrt sein. Vor jedem Besuch die Gefahrenkarte des Wetterdiensts und die Hinweise von Safetravel lesen. Neue Spalten sind oft schwer zu erkennen; auf markierten Wegen bleiben.',
        en: 'Around Grindavík and the crater row, roads and paths may be closed at short notice. Before any visit, read the Meteorological Office’s hazard map and the advice from Safetravel. New fissures are often hard to see; stay on marked paths.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Ein Spalt, 8 m breit', en: 'A crack 8 m wide' },
      text: {
        de: 'Im November 2023 floss so viel Magma in den Gang unter Grindavík, dass er sich um bis zu 8 m weitete. Bis zur Oberfläche kam das Magma damals nicht.',
        en: 'In November 2023 so much magma flowed into the dike beneath Grindavík that it widened by up to 8 m. At that time the magma did not reach the surface.',
      },
    },
    {
      title: { de: 'Mehr Seitwärts als Auseinander', en: 'More sideways than apart' },
      text: {
        de: 'Auf der Halbinsel Reykjanes gleiten die Platten rund 1,8 cm im Jahr aneinander vorbei, weichen aber nur etwa 0,7 cm auseinander. Deshalb gibt es hier neben Vulkanen auch viele Erdbeben.',
        en: 'On the Reykjanes Peninsula the plates slide past each other by about 1.8 cm a year, but move apart by only about 0.7 cm. That is why there are many earthquakes here as well as volcanoes.',
      },
    },
    {
      title: { de: 'Ein Bad aus Abwasser', en: 'A spa made from waste water' },
      text: {
        de: 'Die Blaue Lagune ist kein natürlicher See. Sie entstand aus dem salzigen Wasser, das das Kraftwerk Svartsengi nach der Nutzung in die Lava leitete.',
        en: 'The Blue Lagoon is not a natural lake. It formed from the salty water that the Svartsengi power plant let out into the lava after use.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Wenn Platten schräg auseinanderdriften', en: 'When plates drift apart at an angle' },
      text: {
        de: 'An den meisten Rücken weichen die Platten im rechten Winkel zur Grenze auseinander. Auf Reykjanes verläuft die Grenze schräg. Dann gleiten die Platten zugleich aneinander vorbei, und es bebt oft.',
        en: 'At most ridges the plates move apart at right angles to the boundary. On Reykjanes the boundary runs at an angle. Then the plates also slide past each other, and earthquakes are frequent.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Spalten statt Berge', en: 'Fissures instead of mountains' },
      text: {
        de: 'Nicht jeder Vulkan ist ein Berg. In einem Vulkanfeld öffnen sich immer neue Spalten. Aus ihnen fließt Lava, und es bleiben Reihen kleiner Krater zurück.',
        en: 'Not every volcano is a mountain. In a volcanic field new fissures keep opening. Lava flows out of them, leaving rows of small craters behind.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Lava umlenken', en: 'Diverting lava' },
      text: {
        de: 'Dünnflüssige Lava folgt dem Gelände. Wälle können sie in eine andere Richtung lenken, aber nicht sicher aufhalten. Sie schützen vor allem Kraftwerke, Leitungen und Häuser.',
        en: 'Runny lava follows the terrain. Walls can steer it in another direction but cannot reliably stop it. They mainly protect power plants, pipelines and houses.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Reykjanes (371020)', en: 'Reykjanes (371020)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=371020',
      role: 'volcano-data',
    },
    {
      title: { de: 'Fagradalsfjall (371032)', en: 'Fagradalsfjall (371032)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=371032',
    },
    {
      title: {
        de: 'Reykjanes and Svartsengi volcanic systems (Catalogue of Icelandic Volcanoes)',
        en: 'Reykjanes and Svartsengi volcanic systems (Catalogue of Icelandic Volcanoes)',
      },
      publisher: {
        de: 'Sigurgeirsson, M. Á. und Einarsson, S.; Isländischer Wetterdienst, Universität Island, Katastrophenschutz',
        en: 'Sigurgeirsson, M. Á. and Einarsson, S.; Icelandic Meteorological Office, University of Iceland, Civil Protection',
      },
      url: 'https://icelandicvolcanoes.is/?volcano=REY',
    },
    {
      title: {
        de: 'Landris heldur áfram við Svartsengi (11.12.2026, isländisch)',
        en: 'Landris heldur áfram við Svartsengi (11 Dec 2026, in Icelandic)',
      },
      publisher: {
        de: 'Isländischer Wetterdienst (Veðurstofa Íslands)',
        en: 'Icelandic Meteorological Office (Veðurstofa Íslands)',
      },
      url: 'https://www.vedur.is/vaktin/landris-maelist-afram-vid-svartsengi-11-12-2026/',
    },
    {
      title: {
        de: 'Landris mælist áfram við Svartsengi (10.11.2026, isländisch)',
        en: 'Landris mælist áfram við Svartsengi (10 Nov 2026, in Icelandic)',
      },
      publisher: {
        de: 'Isländischer Wetterdienst (Veðurstofa Íslands)',
        en: 'Icelandic Meteorological Office (Veðurstofa Íslands)',
      },
      url: 'https://www.vedur.is/vaktin/landris-maelist-afram-vid-svartsengi-10-november-2026/',
    },
    {
      title: {
        de: 'Kvikumagn undir Svartsengi aldrei verið meira frá upphafi eldgosahrinunnar (31.03.2026, isländisch)',
        en: 'Kvikumagn undir Svartsengi aldrei verið meira frá upphafi eldgosahrinunnar (31 Mar 2026, in Icelandic)',
      },
      publisher: {
        de: 'Isländischer Wetterdienst (Veðurstofa Íslands)',
        en: 'Icelandic Meteorological Office (Veðurstofa Íslands)',
      },
      url: 'https://www.vedur.is/vaktin/kvikumagn-undir-svartsengi-aldrei-verid-meira-fra-upphafi-eldgosahrinunnar/',
    },
    {
      title: {
        de: 'Landris og kvikusöfnun við Svartsengi (Ereignisseite mit Berichten seit August 2025, isländisch)',
        en: 'Landris og kvikusöfnun við Svartsengi (event page with reports since August 2025, in Icelandic)',
      },
      publisher: {
        de: 'Isländischer Wetterdienst (Veðurstofa Íslands)',
        en: 'Icelandic Meteorological Office (Veðurstofa Íslands)',
      },
      url: 'https://www.vedur.is/atburdir/landris-og-kvikusofnun-vid-svartsengi/',
    },
    {
      title: {
        de: 'First part of the long-term lava hazard assessment for the Reykjanes Peninsula published (21.04.2026)',
        en: 'First part of the long-term lava hazard assessment for the Reykjanes Peninsula published (21 Apr 2026)',
      },
      publisher: {
        de: 'Isländischer Wetterdienst (Veðurstofa Íslands)',
        en: 'Icelandic Meteorological Office (Veðurstofa Íslands)',
      },
      url: 'https://www.vedur.is/en/frettir/fyrsti-hluti-af-langtimahaettumati-vegna-hraunavar-a-reykjanesskaga-kominn-ut/',
    },
    {
      title: {
        de: '2025 diking events and eruptions within the Svartsengi volcanic system, Iceland',
        en: '2025 diking events and eruptions within the Svartsengi volcanic system, Iceland',
      },
      publisher: {
        de: 'Parks, M., Drouin, V., Lanzi, C. u. a., EGU General Assembly 2026, EGU26-6017',
        en: 'Parks, M., Drouin, V., Lanzi, C. et al., EGU General Assembly 2026, EGU26-6017',
      },
      url: 'https://doi.org/10.5194/egusphere-egu26-6017',
    },
    {
      title: {
        de: 'Recent volcanism on the Reykjanes Peninsula, Iceland',
        en: 'Recent volcanism on the Reykjanes Peninsula, Iceland',
      },
      publisher: {
        de: 'Tryggvason, A., Thordarson, T., Höskuldsson, Á. u. a., EGU General Assembly 2026, EGU26-18154',
        en: 'Tryggvason, A., Thordarson, T., Höskuldsson, Á. et al., EGU General Assembly 2026, EGU26-18154',
      },
      url: 'https://doi.org/10.5194/egusphere-egu26-18154',
    },
    {
      title: {
        de: 'Fracturing and tectonic stress drive ultrarapid magma flow into dikes',
        en: 'Fracturing and tectonic stress drive ultrarapid magma flow into dikes',
      },
      publisher: {
        de: 'Sigmundsson, F., Parks, M., Geirsson, H. u. a., Science 383, S. 1228–1235, 2024',
        en: 'Sigmundsson, F., Parks, M., Geirsson, H. et al., Science 383, pp. 1228–1235, 2024',
      },
      url: 'https://doi.org/10.1126/science.adn2838',
    },
    {
      title: {
        de: 'New understanding of ultra-rapid formation of magma-filled cracks in the Earth (09.02.2024)',
        en: 'New understanding of ultra-rapid formation of magma-filled cracks in the Earth (9 Feb 2024)',
      },
      publisher: { de: 'Universität Uppsala', en: 'Uppsala University' },
      url: 'https://www.uu.se/en/department/earth-sciences/news/2024/2024-02-09-new-understanding-of-ultra-rapid-formation-of-magma-filled-cracks-in-the-earth',
    },
    {
      title: {
        de: 'Strain accumulation along an oblique plate boundary: the Reykjanes Peninsula, southwest Iceland',
        en: 'Strain accumulation along an oblique plate boundary: the Reykjanes Peninsula, southwest Iceland',
      },
      publisher: {
        de: 'Keiding, M., Árnadóttir, Th., Sturkell, E. u. a., Geophysical Journal International 172, S. 861–872, 2008',
        en: 'Keiding, M., Árnadóttir, Th., Sturkell, E. et al., Geophysical Journal International 172, pp. 861–872, 2008',
      },
      url: 'https://doi.org/10.1111/j.1365-246X.2007.03655.x',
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
      title: { de: 'Iceland Erupts (Dezember 2023)', en: 'Iceland Erupts (December 2023)' },
      publisher: { de: 'NASA Earth Observatory', en: 'NASA Earth Observatory' },
      url: 'https://science.nasa.gov/earth/earth-observatory/iceland-erupts-152227',
    },
    {
      title: {
        de: 'New Fissures Spill Lava in Iceland (Januar 2024)',
        en: 'New Fissures Spill Lava in Iceland (January 2024)',
      },
      publisher: { de: 'NASA Earth Observatory', en: 'NASA Earth Observatory' },
      url: 'https://science.nasa.gov/earth/earth-observatory/new-fissures-spill-lava-in-iceland-152344',
    },
    {
      title: {
        de: 'Another Eruption in Iceland (13.02.2024)',
        en: 'Another Eruption in Iceland (13 Feb 2024)',
      },
      publisher: { de: 'NASA Earth Observatory', en: 'NASA Earth Observatory' },
      url: 'https://science.nasa.gov/?p=1075325',
    },
    {
      title: {
        de: 'Eruption Now Unlikely near Icelandic Town (06.12.2023)',
        en: 'Eruption Now Unlikely near Icelandic Town (6 Dec 2023)',
      },
      publisher: { de: 'Cartier, K. M. S., Eos (AGU)', en: 'Cartier, K. M. S., Eos (AGU)' },
      url: 'https://eos.org/articles/eruption-now-unlikely-near-icelandic-town',
    },
    {
      title: {
        de: 'Icelanders race to repair damage after volcano damage (09.02.2024)',
        en: 'Icelanders race to repair damage after volcano damage (9 Feb 2024)',
      },
      publisher: { de: 'AFP, über phys.org', en: 'AFP, via phys.org' },
      url: 'https://phys.org/news/2024-02-icelanders-volcano.html',
    },
    {
      title: {
        de: 'Majority of Grindavík buildings now state-owned (22.09.2024)',
        en: 'Majority of Grindavík buildings now state-owned (22 Sep 2024)',
      },
      publisher: { de: 'Iceland Review', en: 'Iceland Review' },
      url: 'https://www.icelandreview.com/news/majority-of-grindavik-buildings-now-state-owned/',
    },
    {
      title: {
        de: 'Barriers set to shield Grindavík from potential eruption (30.12.2023)',
        en: 'Barriers set to shield Grindavík from potential eruption (30 Dec 2023)',
      },
      publisher: { de: 'Iceland Review', en: 'Iceland Review' },
      url: 'https://www.icelandreview.com/news/nature-travel/barriers-set-to-shield-grindavik-from-potential-eruption/',
    },
    {
      title: {
        de: 'Iceland’s recent eruptions driven by tectonic stress (23.02.2024)',
        en: 'Iceland’s recent eruptions driven by tectonic stress (23 Feb 2024)',
      },
      publisher: { de: 'Cartier, K. M. S., Eos (AGU)', en: 'Cartier, K. M. S., Eos (AGU)' },
      url: 'https://eos.org/articles/icelands-recent-eruptions-driven-by-tectonic-stress',
    },
    {
      title: { de: 'Svartsengi Power Plant', en: 'Svartsengi Power Plant' },
      publisher: { de: 'HS Orka', en: 'HS Orka' },
      url: 'https://www.hsorka.is/en/about-hs-orka/the-business/orkuver/svartsengi-power-plant/',
    },
    {
      title: { de: 'Reykjanes UNESCO Global Geopark', en: 'Reykjanes UNESCO Global Geopark' },
      publisher: { de: 'Visit Reykjanes', en: 'Visit Reykjanes' },
      url: 'https://www.visitreykjanes.is/en/destinations/nature/geopark',
    },
    {
      title: { de: 'Reisesicherheit in Island', en: 'Travel safety in Iceland' },
      publisher: {
        de: 'Safetravel (Isländischer Verband für Such- und Rettungsdienste)',
        en: 'Safetravel (Icelandic Association for Search and Rescue)',
      },
      url: 'https://safetravel.is/',
    },
    REYKJANES_IMAGE_SOURCE,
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
