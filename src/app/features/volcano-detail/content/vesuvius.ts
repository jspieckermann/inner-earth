import { VESUVIUS_IMAGE, VESUVIUS_IMAGE_SOURCE } from './vesuvius-image';
import { VESUVIUS_MAP_GEO } from './vesuvius-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Vesuv. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 17.12.2026, Prüfung durch
 * mr-blue steht aus.
 *
 * Strittig und deshalb offen formuliert:
 * - Datum des Ausbruchs 79 n. Chr. (24. August nach Plinius gegenüber Herbst, etwa 24. Oktober; GVP nennt 24.10. mit „?“)
 * - Zahl der Todesopfer 79 n. Chr. (nur Funde genannt: über 1.000 in Pompeji, Hunderte in Herculaneum)
 * - Todesopfer 1631 (Angaben ~3.000 bis über 6.000; Zivilschutz: über 5.000) → „Tausende“
 * - Todesopfer 1944 (Zivilschutz: 21, andere Angaben 26) → „mehr als 20“
 * - Lage und Zahl der Magmaspeicher (Auger u. a. 2001: Schicht mit Schmelze in rund 8 km Tiefe)
 * - Plattentektonik unter Kampanien (Rolle der abgetauchten Platte und der Dehnung des Tyrrhenischen Meeres)
 */
export const VESUVIUS: VolcanoDetailContent = {
  id: 'vesuvius',
  image: {
    ...VESUVIUS_IMAGE,
    alt: {
      de: 'Luftbild: im Vordergrund die Ausgrabungen von Pompeji mit dem Amphitheater, dahinter dicht bebautes Land und der dunkle Vesuv mit zwei Gipfeln, links der junge Kegel, rechts der Monte Somma',
      en: 'Aerial view: the excavations of Pompeii with the amphitheatre in the foreground, densely built-up land behind and the dark Vesuvius with two summits, the young cone on the left and Monte Somma on the right',
    },
  },
  plateSetting: {
    de: 'Im Zusammenstoßgebiet von Afrikanischer und Eurasischer Platte, am Rand des sich dehnenden Tyrrhenischen Meeres',
    en: 'In the collision zone of the African and Eurasian plates, at the edge of the stretching Tyrrhenian Sea',
  },
  essentials: [
    {
      de: 'Der Vesuv ist ein Doppelberg: ein junger Kegel im Kessel eines älteren Vulkans, des Monte Somma.',
      en: 'Vesuvius is a double mountain: a young cone inside the basin of an older volcano, Monte Somma.',
    },
    {
      de: 'Im Jahr 79 begrub er die römischen Städte Pompeji und Herculaneum unter Bims, Asche und glühenden Lawinen.',
      en: 'In the year 79 it buried the Roman towns of Pompeii and Herculaneum under pumice, ash and glowing avalanches.',
    },
    {
      de: 'Von 1631 bis 1944 brach er immer wieder aus. Seit 1944 ist er still.',
      en: 'From 1631 to 1944 it erupted again and again. It has been quiet since 1944.',
    },
    {
      de: 'Rund um den Berg leben Hunderttausende Menschen. Für den Ernstfall gibt es einen Evakuierungsplan für 25 Gemeinden.',
      en: 'Hundreds of thousands of people live around the mountain. There is an evacuation plan for 25 municipalities in case of an emergency.',
    },
    {
      de: 'Das Vesuv-Observatorium von 1841 gilt als ältestes Vulkanobservatorium der Welt.',
      en: 'The Vesuvius Observatory, founded in 1841, is considered the oldest volcano observatory in the world.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Afrika schiebt sich langsam gegen Europa – um wenige Millimeter im Jahr. Unter dem Apennin, dem Gebirge, das Italien der Länge nach durchzieht, ist dabei über Millionen Jahre Gestein tief in den Erdmantel abgetaucht. Zugleich wird die Erdkruste unter dem Tyrrhenischen Meer westlich von Italien gedehnt und dünner. So entstand entlang der Westküste Italiens eine Reihe von Vulkanen, von der südlichen Toskana über die Albaner Berge bei Rom bis zum Golf von Neapel.',
        en: 'Africa is slowly pushing against Europe – by a few millimetres a year. Over millions of years, rock has sunk deep into the mantle beneath the Apennines, the mountain range that runs the length of Italy. At the same time the crust beneath the Tyrrhenian Sea, west of Italy, is being stretched and thinned. This created a row of volcanoes along Italy’s west coast, from southern Tuscany via the Alban Hills near Rome to the Gulf of Naples.',
      },
      {
        de: 'Das Magma des Vesuvs trägt die chemischen Spuren dieser Abtauchzone. Wie die abgetauchte Platte unter Neapel heute genau aussieht und wie viel die Dehnung der Kruste zum Vulkanismus beiträgt, ist unter Fachleuten noch umstritten.',
        en: 'The magma of Vesuvius carries the chemical traces of this sinking zone. Experts still disagree on what the sunken plate beneath Naples looks like today and how much the stretching of the crust contributes to the volcanism.',
      },
      {
        de: 'Der Vesuv selbst ist jung. Sein Kegel wuchs erst nach dem Ausbruch von 79 n. Chr., und zwar im Kessel des älteren Vulkans Monte Somma. Dieser Kessel entstand Schritt für Schritt bei großen Ausbrüchen, beginnend vor rund 20.000 Jahren.',
        en: 'Vesuvius itself is young. Its cone only grew after the eruption of 79 CE, inside the basin of the older volcano Monte Somma. That basin formed step by step during large eruptions, starting about 20,000 years ago.',
      },
    ],
    map: {
      geo: VESUVIUS_MAP_GEO,
      volcanoes: [
        {
          id: 'colli-albani',
          name: { de: 'Albaner Berge', en: 'Alban Hills' },
          labelOffset: [12, 5],
        },
        {
          id: 'ischia',
          name: { de: 'Ischia', en: 'Ischia' },
          labelOffset: [-10, 18],
          labelAnchor: 'end',
        },
        {
          id: 'campi-flegrei',
          name: { de: 'Campi Flegrei', en: 'Campi Flegrei' },
          labelOffset: [-10, -10],
          labelAnchor: 'end',
        },
        { id: 'vesuvius', name: { de: 'Vesuv', en: 'Vesuvius' }, main: true, labelOffset: [18, 6] },
        { id: 'stromboli', name: { de: 'Stromboli', en: 'Stromboli' }, labelOffset: [10, 18] },
      ],
      motion: {
        from: [212, 474],
        to: [204, 426],
        label: {
          x: 204,
          y: 394,
          anchor: 'middle',
          text: { de: 'Afrika drückt nach Norden', en: 'Africa pushes north' },
          tone: 'plate',
          small: true,
        },
      },
      labels: [
        { x: 330, y: 120, text: { de: 'Italien', en: 'Italy' }, tone: 'land', anchor: 'middle' },
        {
          x: 150,
          y: 300,
          text: { de: 'Tyrrhenisches Meer', en: 'Tyrrhenian Sea' },
          tone: 'muted',
          anchor: 'middle',
        },
        {
          x: 430,
          y: 330,
          text: { de: 'Kalabrien', en: 'Calabria' },
          tone: 'land',
          anchor: 'middle',
        },
        {
          x: 590,
          y: 40,
          text: { de: 'Eurasische Platte', en: 'Eurasian Plate' },
          tone: 'plate',
          anchor: 'end',
        },
      ],
      caption: {
        de: 'Der Vesuv und die Campi Flegrei liegen am Golf von Neapel, an der Westküste Italiens. Die gestrichelten Linien im Süden zeigen die Grenze zur Afrikanischen Platte im vereinfachten Modell PB2002. Das Abtauchen unter dem Apennin, das die Vulkane Kampaniens geprägt hat, zeigt das Modell nicht.',
        en: 'Vesuvius and Campi Flegrei lie on the Gulf of Naples, on Italy’s west coast. The dashed lines in the south show the boundary with the African Plate in the simplified PB2002 model. The model does not show the sinking beneath the Apennines that shaped the volcanoes of Campania.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Vesuv von Nord nach Süd',
      en: 'Cross-section through Vesuvius from north to south',
    },
    sides: {
      west: { de: 'Nord · Monte Somma', en: 'North · Monte Somma' },
      east: { de: 'Süd · Golf von Neapel', en: 'South · Gulf of Naples' },
    },
    overrides: {
      magma: {
        text: {
          de: 'In rund 8 km Tiefe haben Messungen mit Erdbebenwellen eine ausgedehnte Schicht entdeckt, in der Gestein teilweise geschmolzen ist. Gesteinsuntersuchungen zeigen, dass sich Magma für jüngere Ausbrüche auch in geringerer Tiefe sammelte. Wie diese Speicher heute aussehen, wird noch erforscht.',
          en: 'Measurements with seismic waves have found an extensive layer of partly molten rock about 8 km down. Rock studies show that magma for later eruptions also collected at shallower depths. What these stores look like today is still being studied.',
        },
      },
      conduit: {
        text: {
          de: 'Durch den Schlot stieg das Magma bis 1944 immer wieder auf. Seitdem ist er verstopft – der Vesuv gilt als „geschlossener“ Vulkan.',
          en: 'Until 1944 magma rose through the conduit again and again. Since then it has been blocked – Vesuvius is considered a “closed” volcano.',
        },
      },
      crater: {
        text: {
          de: 'Seit 1944 ist der Krater auf dem Gipfel ruhig. Nur an einigen Stellen tritt heißer Dampf aus.',
          en: 'The summit crater has been quiet since 1944. Warm steam escapes at only a few places.',
        },
      },
      layers: {
        text: {
          de: 'Der junge Kegel, der Gran Cono, besteht aus Lagen von Lava und Asche. Er wuchs erst nach 79 n. Chr. Sein Gipfel liegt 1.281 m über dem Meer.',
          en: 'The young cone, the Gran Cono, is made of layers of lava and ash. It only grew after 79 CE. Its summit stands 1,281 m above sea level.',
        },
        // Nur der junge Kegel: Seine Schichten enden am Atrio del Cavallo und laufen nicht unter den Monte Somma.
        shape: {
          d: 'M380 160L410 118L440 78L456 64L470 78L480 82L490 78L504 64L520 78L550 118L600 180L660 232L740 270L820 288C720 350 500 346 398 322L390 228Z',
          material: 'strata',
        },
        marker: [640, 250],
      },
    },
    extraParts: [
      {
        after: 'layers',
        part: {
          id: 'somma',
          label: { de: 'Monte Somma', en: 'Monte Somma' },
          text: {
            de: 'Der ältere Vulkan. Seine Schichten reichen tief unter die Nordflanke. Sein Gipfel brach bei großen Ausbrüchen nach und nach ein. Übrig blieb ein halbrunder Wall, der den jungen Kegel im Norden umgibt. Zwischen Wall und Kegel liegt ein Tal, das Atrio del Cavallo. Der Wall lenkt Lava und glühende Lawinen vor allem nach Süden und Westen.',
            en: 'The older volcano. Its layers reach deep beneath the northern flank. Its summit collapsed bit by bit during large eruptions. What is left is a half-ring wall that surrounds the young cone to the north. Between the wall and the cone lies a valley, the Atrio del Cavallo. The wall steers lava and glowing avalanches mainly to the south and west.',
          },
          shape: {
            d: 'M170 281L250 256L290 200L316 132L334 112L348 122L364 148L376 160L386 228L394 320C320 334 230 316 170 281Z',
            material: 'strata',
          },
          marker: [318, 210],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 79,
      text: {
        de: 'Pompeji-Ausbruch: Bims, Asche und glühende Lawinen begraben Pompeji, Herculaneum und Stabiae.',
        en: 'Pompeii eruption: pumice, ash and glowing avalanches bury Pompeii, Herculaneum and Stabiae.',
      },
    },
    {
      from: 472,
      text: {
        de: 'Ein heftiger explosiver Ausbruch, nach 79 n. Chr. einer der beiden stärksten.',
        en: 'A violent explosive eruption, one of the two strongest after 79 CE.',
      },
    },
    {
      from: 1631,
      text: {
        de: 'Nach langer Ruhe bricht der Vesuv im Dezember gewaltsam aus. Glühende Lawinen erreichen die Küste, Tausende Menschen sterben.',
        en: 'After a long rest Vesuvius erupts violently in December. Glowing avalanches reach the coast and thousands of people die.',
      },
    },
    {
      from: 1637,
      to: 1944,
      text: {
        de: 'Fast ständige Aktivität mit kurzen Pausen: kleine Explosionen am Gipfel und häufige Lavaströme.',
        en: 'Almost continuous activity with short breaks: small explosions at the summit and frequent lava flows.',
      },
    },
    {
      from: 1906,
      text: {
        de: 'Starker Ausbruch im April. Unter der Last der Asche stürzen Dächer ein, viele Menschen sterben.',
        en: 'A strong eruption in April. Roofs collapse under the weight of the ash and many people die.',
      },
    },
    {
      from: 1944,
      text: {
        de: 'Letzter Ausbruch im März: Lava zerstört große Teile von San Sebastiano und Massa di Somma.',
        en: 'Most recent eruption, in March: lava destroys large parts of San Sebastiano and Massa di Somma.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Untergang von Pompeji', en: 'The destruction of Pompeii' },
    paragraphs: [
      {
        de: 'Pompeji war eine lebendige Stadt mit Läden, Bädern und einem Amphitheater. Der grüne Berg darüber hatte jahrhundertelang geruht. Dass er ein gefährlicher Vulkan war, ahnten die meisten nicht. Nur Gelehrte wie Strabon vermuteten, dass hier einst Feuer gebrannt hatte.',
        en: 'Pompeii was a lively town with shops, baths and an amphitheatre. The green mountain above it had been resting for centuries. Most people had no idea that it was a dangerous volcano. Only scholars such as Strabo suspected that fire had once burned here.',
      },
      {
        de: 'Dann riss der Gipfel auf. Eine Säule aus Bims und Asche stieg Dutzende Kilometer hoch. Stundenlang regnete es Bimssteine auf Pompeji, bis Dächer einbrachen. Am nächsten Morgen rasten glühende Lawinen aus Gas, Asche und Gestein die Hänge hinab. Wer noch in der Stadt war, hatte kaum eine Chance. In Pompeji wurden bisher die Überreste von mehr als tausend Menschen gefunden. In Herculaneum suchten Hunderte Schutz in Bootshäusern am Strand – vergeblich.',
        en: 'Then the summit tore open. A column of pumice and ash rose tens of kilometres high. For hours pumice rained down on Pompeii until roofs gave way. The next morning glowing avalanches of gas, ash and rock raced down the slopes. Anyone still in the town had almost no chance. The remains of more than a thousand people have been found in Pompeii so far. In Herculaneum, hundreds sought shelter in boat houses on the beach – in vain.',
      },
      {
        de: 'Ein Augenzeuge hat alles beschrieben: Plinius der Jüngere sah den Ausbruch aus Misenum auf der anderen Seite des Golfs. Sein Onkel, Plinius der Ältere, wollte mit Schiffen der Flotte Menschen retten und starb dabei in Stabiae. Nach diesen Briefen heißen heute besonders heftige Ausbrüche mit hoher Aschesäule „plinianisch“.',
        en: 'An eyewitness described it all: Pliny the Younger watched the eruption from Misenum on the other side of the gulf. His uncle, Pliny the Elder, set out with ships of the fleet to rescue people and died at Stabiae. Thanks to these letters, especially violent eruptions with a tall ash column are called “Plinian” today.',
      },
    ],
    note: {
      de: 'Wann genau? Nach den Briefen des Plinius galt lange der 24. August. Eine 2018 in Pompeji gefundene Kohle-Inschrift und andere Funde sprechen eher für den Herbst, etwa den 24. Oktober. Geklärt ist die Frage nicht.',
      en: 'When exactly? Based on Pliny’s letters, 24 August was long accepted. A charcoal inscription found in Pompeii in 2018 and other finds point rather to the autumn, perhaps 24 October. The question is not settled.',
    },
  },
  people: [
    {
      title: { de: 'Eine Stadt wie eingefroren', en: 'A town frozen in time' },
      text: {
        de: 'Asche und Bims bewahrten Pompeji und Herculaneum fast 1.700 Jahre lang. Seit dem 18. Jahrhundert werden sie ausgegraben. Heute gehören sie zum Welterbe der UNESCO.',
        en: 'Ash and pumice preserved Pompeii and Herculaneum for almost 1,700 years. They have been excavated since the 18th century. Today they are a UNESCO World Heritage Site.',
      },
    },
    {
      title: { de: 'Leben am Vulkan', en: 'Living on the volcano' },
      text: {
        de: 'Die fruchtbaren Böden locken seit jeher Menschen an die Hänge. Heute liegen dort viele Städte und Dörfer. Der Zivilschutz plant für den Ernstfall, rund 670.000 Menschen aus 25 Gemeinden innerhalb von 72 Stunden in Sicherheit zu bringen.',
        en: 'The fertile soils have always drawn people to the slopes. Today many towns and villages lie there. For an emergency, civil protection plans to move about 670,000 people from 25 municipalities to safety within 72 hours.',
      },
    },
    {
      title: { de: 'Ein Ausbruch im Krieg', en: 'An eruption in wartime' },
      text: {
        de: 'Im März 1944, mitten im Zweiten Weltkrieg, brach der Vesuv aus. Lava zerstörte große Teile von San Sebastiano und Massa di Somma. Südöstlich des Vulkans, etwa in Terzigno, brachen Dächer unter der Last der Asche ein; mehr als 20 Menschen starben.',
        en: 'In March 1944, in the middle of the Second World War, Vesuvius erupted. Lava destroyed large parts of San Sebastiano and Massa di Somma. South-east of the volcano, for example in Terzigno, roofs collapsed under the weight of the ash; more than 20 people died.',
      },
    },
  ],
  today: {
    asOf: '2026-12-17',
    paragraphs: [
      {
        de: 'Seit 1944 ist der Vesuv ruhig. Messgeräte zeichnen nur kleine Erdbeben und heißen Dampf im Krater auf. Die Warnstufe steht auf Grün, der niedrigsten von vier Stufen.',
        en: 'Vesuvius has been quiet since 1944. Instruments record only small earthquakes and hot steam in the crater. The alert level is green, the lowest of four levels.',
      },
      {
        de: 'Das Vesuv-Observatorium, heute Teil des italienischen Instituts für Geophysik und Vulkanologie (INGV), überwacht den Berg rund um die Uhr mit Seismometern, GPS-Stationen und Gasmessungen.',
        en: 'The Vesuvius Observatory, now part of Italy’s National Institute of Geophysics and Volcanology (INGV), monitors the mountain around the clock with seismometers, GPS stations and gas measurements.',
      },
      {
        de: 'Wann der Vesuv wieder ausbricht, kann niemand vorhersagen. Der Notfallplan rechnet mit einem explosiven Ausbruch mittlerer Stärke. Dann drohen Ascheregen, glühende Lawinen an den Hängen und Schlammströme nach Regen.',
        en: 'No one can predict when Vesuvius will erupt again. The emergency plan assumes an explosive eruption of medium size. In that case ash fall, glowing avalanches on the slopes and mudflows after rain would be likely.',
      },
    ],
    monitoring: {
      label: {
        de: 'INGV – Osservatorio Vesuviano (Vesuv-Observatorium)',
        en: 'INGV – Osservatorio Vesuviano (Vesuvius Observatory)',
      },
      url: 'https://www.ov.ingv.it/',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Von Neapel mit Bus oder Auto bis zu einem Parkplatz auf rund 1.000 m Höhe. Die Ausgrabungen von Pompeji und Herculaneum erreicht man mit der Regionalbahn.',
        en: 'From Naples by bus or car to a car park at about 1,000 m. The excavations of Pompeii and Herculaneum can be reached by regional train.',
      },
    },
    {
      title: { de: 'Wandern', en: 'Hiking' },
      text: {
        de: 'Ein Weg im Nationalpark Vesuv führt vom Parkplatz bis zum Kraterrand. Eintrittskarten gibt es nur vorab im Internet.',
        en: 'A trail in Vesuvius National Park leads from the car park to the crater rim. Tickets are only sold online in advance.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Frühling und Herbst. Im Sommer ist es heiß und voll. Bei schlechtem Wetter oder Gefahr kann der Weg gesperrt sein.',
        en: 'Spring and autumn. In summer it is hot and crowded. The trail can be closed in bad weather or when there is a hazard.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Feste Schuhe, Wasser und Sonnenschutz mitnehmen. Auf den Wegen bleiben und Sperrungen beachten.',
        en: 'Bring sturdy shoes, water and sun protection. Stay on the paths and respect closures.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Hohlräume in der Asche', en: 'Hollows in the ash' },
      text: {
        de: 'Die Körper der Opfer von Pompeji zerfielen in der Asche und hinterließen Hohlräume. Ausgräber gossen sie seit dem 19. Jahrhundert mit Gips aus. So entstanden die bekannten Abgüsse.',
        en: 'The bodies of Pompeii’s victims decayed in the ash and left hollows. Since the 19th century excavators have filled them with plaster. That is how the famous casts were made.',
      },
    },
    {
      title: { de: 'Ein Name für eine Ausbruchsart', en: 'A name for a type of eruption' },
      text: {
        de: 'Wegen der Briefe von Plinius dem Jüngeren heißen besonders heftige Ausbrüche mit hoher Säule aus Bims und Asche „plinianisch“ – überall auf der Welt.',
        en: 'Because of Pliny the Younger’s letters, especially violent eruptions with a tall column of pumice and ash are called “Plinian” – all over the world.',
      },
    },
    {
      title: { de: 'Ein Vulkan, viele Ausbrüche', en: 'One volcano, many eruptions' },
      text: {
        de: 'In den letzten rund 20.000 Jahren gab es am Somma-Vesuv acht große explosive Ausbrüche. Der von 79 n. Chr. ist nur der bekannteste.',
        en: 'In the last 20,000 years or so Somma-Vesuvius has had eight major explosive eruptions. The one in 79 CE is just the best known.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Das Gestein bringt Wasser in die Tiefe, und dort schmilzt der Erdmantel leichter. Die Vulkane Kampaniens tragen die Spuren einer solchen Zone.',
        en: 'When one plate sinks beneath another, this is called subduction. The rock carries water down into the depths, where it helps the mantle melt. The volcanoes of Campania carry the traces of such a zone.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Schichtvulkan', en: 'Stratovolcano' },
      text: {
        de: 'Ein Schichtvulkan wächst aus abwechselnden Lagen von Lava und Asche zu einem steilen Kegel. Sein Magma ist oft zäh und reich an Gas, deshalb brechen solche Vulkane oft explosiv aus – wie der Vesuv.',
        en: 'A stratovolcano grows into a steep cone from alternating layers of lava and ash. Its magma is often sticky and rich in gas, so such volcanoes often erupt explosively – like Vesuvius.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Glühende Lawinen', en: 'Glowing avalanches' },
      text: {
        de: 'Fachleute nennen sie pyroklastische Ströme: Wolken aus heißem Gas, Asche und Gestein, die schneller als ein Auto die Hänge hinabrasen. Sie sind die tödlichste Gefahr explosiver Vulkane.',
        en: 'Experts call them pyroclastic flows: clouds of hot gas, ash and rock that race down the slopes faster than a car. They are the deadliest hazard of explosive volcanoes.',
      },
      topic: { de: 'Vulkanische Gefahren', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Vesuvius (211020)', en: 'Vesuvius (211020)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=211020',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Vesuv: Ausbruchsgeschichte und Notfallplan',
        en: 'Vesuvius: eruptive history and emergency plan',
      },
      publisher: {
        de: 'Dipartimento della Protezione Civile (italienischer Zivilschutz)',
        en: 'Dipartimento della Protezione Civile (Italian Civil Protection Department)',
      },
      url: 'https://www.protezionecivile.gov.it/en/approfondimento/national-civil-protection-plan-volcanic-risk-vesuvius/',
    },
    {
      title: { de: 'Vesuv: Ausbruch von 1631', en: 'Vesuvius: eruption of 1631' },
      publisher: {
        de: 'Dipartimento della Protezione Civile (italienischer Zivilschutz)',
        en: 'Dipartimento della Protezione Civile (Italian Civil Protection Department)',
      },
      url: 'https://www.protezionecivile.gov.it/en/approfondimento/eruption-of-1631/',
    },
    {
      title: {
        de: 'Vesuv: Ausbruchsgeschichte bis 1944',
        en: 'Vesuvius: eruptive history up to 1944',
      },
      publisher: {
        de: 'Dipartimento della Protezione Civile (italienischer Zivilschutz)',
        en: 'Dipartimento della Protezione Civile (Italian Civil Protection Department)',
      },
      url: 'https://www.protezionecivile.gov.it/en/approfondimento/eruptive-history/',
    },
    {
      title: {
        de: 'Seismic Evidence of an Extended Magmatic Sill Under Mt. Vesuvius',
        en: 'Seismic Evidence of an Extended Magmatic Sill Under Mt. Vesuvius',
      },
      publisher: {
        de: 'Auger, E., Gasparini, P., Virieux, J. und Zollo, A., Science 294, S. 1510–1512, 2001',
        en: 'Auger, E., Gasparini, P., Virieux, J. and Zollo, A., Science 294, pp. 1510–1512, 2001',
      },
      url: 'https://doi.org/10.1126/science.1064893',
    },
    {
      title: {
        de: 'Temporal variations in column height and magma discharge rate during the 79 A.D. eruption of Vesuvius',
        en: 'Temporal variations in column height and magma discharge rate during the 79 A.D. eruption of Vesuvius',
      },
      publisher: {
        de: 'Carey, S. und Sigurdsson, H., Geological Society of America Bulletin 99, S. 303–314, 1987',
        en: 'Carey, S. and Sigurdsson, H., Geological Society of America Bulletin 99, pp. 303–314, 1987',
      },
      url: 'https://doi.org/10.1130/0016-7606(1987)99%3C303:TVICHA%3E2.0.CO;2',
    },
    {
      title: {
        de: 'Impact of the AD 79 explosive eruption on Pompeii, II. Causes of death of the inhabitants',
        en: 'Impact of the AD 79 explosive eruption on Pompeii, II. Causes of death of the inhabitants',
      },
      publisher: {
        de: 'Luongo, G., Perrotta, A., Scarpati, C. u. a., Journal of Volcanology and Geothermal Research 126, S. 169–200, 2003',
        en: 'Luongo, G., Perrotta, A., Scarpati, C. et al., Journal of Volcanology and Geothermal Research 126, pp. 169–200, 2003',
      },
      url: 'https://doi.org/10.1016/S0377-0273(03)00147-1',
    },
    {
      title: {
        de: 'Herculaneum victims of Vesuvius in AD 79',
        en: 'Herculaneum victims of Vesuvius in AD 79',
      },
      publisher: {
        de: 'Mastrolorenzo, G., Petrone, P. P., Pagano, M. u. a., Nature 410, S. 769–770, 2001',
        en: 'Mastrolorenzo, G., Petrone, P. P., Pagano, M. et al., Nature 410, pp. 769–770, 2001',
      },
      url: 'https://doi.org/10.1038/35071167',
    },
    {
      title: {
        de: 'Briefe, Buch 6 (Briefe 16 und 20 an Tacitus)',
        en: 'Letters, book 6 (letters 16 and 20 to Tacitus)',
      },
      publisher: {
        de: 'Plinius der Jüngere; lateinischer Text: The Latin Library',
        en: 'Pliny the Younger; Latin text: The Latin Library',
      },
      url: 'https://www.thelatinlibrary.com/pliny.ep6.html',
    },
    {
      title: {
        de: 'Cenozoic Volcanism in the Tyrrhenian Sea Region',
        en: 'Cenozoic Volcanism in the Tyrrhenian Sea Region',
      },
      publisher: {
        de: 'Peccerillo, A., Advances in Volcanology, Springer, 2017',
        en: 'Peccerillo, A., Advances in Volcanology, Springer, 2017',
      },
      url: 'https://doi.org/10.1007/978-3-319-42491-0',
    },
    {
      title: {
        de: 'Geographika, Buch 5, Kapitel 4, Abschnitt 8 (Vesuv)',
        en: 'Geography, book 5, chapter 4, section 8 (Vesuvius)',
      },
      publisher: {
        de: 'Strabon; englische Übersetzung: LacusCurtius, University of Chicago',
        en: 'Strabo; English translation: LacusCurtius, University of Chicago',
      },
      url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/5D*.html',
    },
    {
      title: {
        de: 'Pompeji, Herculaneum und Torre Annunziata',
        en: 'Archaeological Areas of Pompei, Herculaneum and Torre Annunziata',
      },
      publisher: { de: 'UNESCO-Welterbezentrum', en: 'UNESCO World Heritage Centre' },
      url: 'https://whc.unesco.org/en/list/829',
    },
    {
      title: { de: 'Der Weg zum Gran Cono', en: 'The Gran Cono trail' },
      publisher: { de: 'Ente Parco Nazionale del Vesuvio', en: 'Ente Parco Nazionale del Vesuvio' },
      url: 'https://www.parconazionaledelvesuvio.it/',
    },
    VESUVIUS_IMAGE_SOURCE,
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
  lastChecked: '2026-12-17',
};
