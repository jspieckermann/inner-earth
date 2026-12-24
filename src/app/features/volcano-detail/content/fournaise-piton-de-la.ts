import { FOURNAISE_PITON_DE_LA_IMAGE, FOURNAISE_PITON_DE_LA_IMAGE_SOURCE } from './fournaise-piton-de-la-image';
import { FOURNAISE_PITON_DE_LA_MAP_GEO } from './fournaise-piton-de-la-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Piton de la Fournaise. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 23.12.2026, geprüft von
 * mr-blue am 23.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Entstehung des Kessels Enclos Fouqué: umstritten (Einbruch oder Hangrutsch, ein oder mehrere Schritte) → Text sagt
 *   „umstritten“ und nennt nur „seit rund 4.500 Jahren“ (Michon u. a. 2007: die meisten Ausbrüche im Kessel seit 4,5 ka).
 * - Dauer des Einsturzes 2007: Staudacher u. a. 2009 „unter 24 Stunden“, Michon u. a. 2007 „in Schüben bis 10. April“ →
 *   Hinweis im Kasten zum Ausbruch.
 * - Alter von Mauritius: Moore u. a. 2011 rund 8,9 Mio. Jahre (Beginn des Schildaufbaus); die USGS-Seite „Volcano Watch“
 *   nennt 18–28 Mio. Jahre, das passt nicht zu Moore u. a. → Text folgt der Fachliteratur („rund 9 Mio. Jahre“).
 * - Dekkan-Trapp als Beginn der Hotspot-Spur: wird von vielen, aber nicht allen Fachleuten angenommen → „viele verbinden“.
 * - Lage des Hotspots: ungefähr unter der Insel; der Punkt steht für eine Fläche (siehe scripts/detail-maps.config.mjs).
 * - Pfeil der Plattenbewegung (Nordosten): folgt der Spur Mauritius → Réunion (Mauritius liegt nordöstlich, ist älter).
 * - Stand Dezember 2026: Ausbruchsende (12.4.2026) und Aufblähung nach dem Ende aus dem OVPF-Monatsbericht Mai 2026;
 *   Aussagen zu Dezember 2026 beruhen auf Seiten, die OVPF-Berichte vom 6. und 12.12.2026 wiedergeben (ipgp.fr war nicht
 *   erreichbar) → Abgleich mit den OVPF-Berichten steht aus.
 * - Zahl der Messstationen: OVPF-Monatsberichte Mai/Juni 2026 (nur über Suchtreffer gelesen).
 * - Querschnitt: Westseite ist nach der Karte NW (Piton des Neiges); Maßstab und Höhen stark überhöht.
 */
export const FOURNAISE_PITON_DE_LA: VolcanoDetailContent = {
  id: 'fournaise-piton-de-la',
  image: {
    ...FOURNAISE_PITON_DE_LA_IMAGE,
    alt: {
      de: 'Der Piton de la Fournaise als flacher, dunkelbrauner Kegel mit schwarzen Lavaströmen am Hang. Davor liegt ein Feld aus erstarrter Lava mit gelb blühenden Sträuchern, darüber ein blauer Himmel',
      en: 'Piton de la Fournaise as a low, dark brown cone with black lava flows down its slope. In front lies a field of solidified lava with yellow-flowering shrubs under a blue sky',
    },
  },
  plateSetting: {
    de: 'Mitten auf der Somalischen Platte, rund 1.000 km von der nächsten Plattengrenze, über dem Réunion-Hotspot',
    en: 'In the middle of the Somali Plate, about 1,000 km from the nearest plate boundary, above the Réunion hotspot',
  },
  essentials: [
    {
      de: 'Der Piton de la Fournaise ist einer der aktivsten Vulkane der Erde: In den letzten zwei Jahrhunderten brach er im Mittel etwa alle zehn Monate aus.',
      en: 'Piton de la Fournaise is one of the most active volcanoes on Earth: over the last two centuries it erupted on average about every ten months.',
    },
    {
      de: 'Er steht auf der Insel La Réunion im Indischen Ozean, rund 700 km östlich von Madagaskar, über einem Hotspot.',
      en: 'It stands on the island of La Réunion in the Indian Ocean, about 700 km east of Madagascar, above a hotspot.',
    },
    {
      de: 'Sein Gipfel liegt in einem rund 8 km breiten Kessel, dem Enclos Fouqué. Nur etwa zweimal pro Jahrhundert bricht er außerhalb davon aus.',
      en: 'Its summit lies in a basin about 8 km wide, the Enclos Fouqué. Only about twice a century does it erupt outside it.',
    },
    {
      de: 'Beim Ausbruch im April 2007 brach der Boden des Gipfelkraters Dolomieu um rund 340 m ein, und die Lava floss bis ins Meer.',
      en: 'During the eruption in April 2007 the floor of the summit crater Dolomieu collapsed by about 340 m, and lava flowed all the way into the sea.',
    },
    {
      de: 'Zuletzt brach er vom 13. Februar bis 12. April 2026 aus. Das Observatorium OVPF überwacht ihn in Echtzeit.',
      en: 'It most recently erupted from 13 February to 12 April 2026. The OVPF observatory monitors it in real time.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'La Réunion liegt mitten im Indischen Ozean. Die nächste Plattengrenze, der Zentralindische Rücken, ist rund 1.000 km entfernt. Dass hier ein Vulkan steht, wird mit einem Hotspot erklärt: einer Stelle, an der heißes Gestein aus dem tiefen Erdmantel aufsteigt und teilweise schmilzt.',
        en: 'La Réunion lies in the middle of the Indian Ocean. The nearest plate boundary, the Central Indian Ridge, is about 1,000 km away. A hotspot is the usual explanation for a volcano here: a place where hot rock rises from the deep mantle and partly melts.',
      },
      {
        de: 'Die Platte driftet langsam über den Hotspot hinweg, deshalb liegen die Vulkane in einer Spur: Réunion tauchte erst vor rund 2 Millionen Jahren aus dem Meer auf. Mauritius, rund 200 km nordöstlich, ist deutlich älter; seine ältesten Laven sind rund 9 Millionen Jahre alt. Weiter zurück führt die Spur über das Maskarenen-Plateau und die Chagos-Inseln bis zum Dekkan-Trapp in Indien, einer riesigen Lavaschicht von vor rund 65 Millionen Jahren. Viele Fachleute verbinden sie mit diesem Hotspot; nicht alle teilen diese Deutung.',
        en: 'The plate drifts slowly over the hotspot, so the volcanoes lie in a trail: Réunion rose out of the sea only about 2 million years ago. Mauritius, some 200 km to the north-east, is much older; its oldest lavas are about 9 million years old. Further back the trail leads over the Mascarene Plateau and the Chagos Islands to the Deccan Traps in India, a vast sheet of lava from about 65 million years ago. Many experts link it to this hotspot; not all share that view.',
      },
      {
        de: 'Auf der Insel gibt es zwei Vulkane. Der ältere Piton des Neiges im Nordwesten ist 3.069 m hoch und bricht seit mehr als 20.000 Jahren nicht mehr aus. Der Piton de la Fournaise im Südosten ist seit mehr als 500.000 Jahren aktiv und wuchs an der Flanke des älteren Vulkans.',
        en: 'There are two volcanoes on the island. The older Piton des Neiges in the north-west is 3,069 m high and has not erupted for more than 20,000 years. Piton de la Fournaise in the south-east has been active for more than 500,000 years and grew on the flank of the older volcano.',
      },
      {
        de: 'Sein heutiger Gipfelkegel steht in einem Kessel, dem Enclos Fouqué. Er ist rund 8 km breit, und seit etwa 4.500 Jahren findet dort die Mehrzahl der Ausbrüche statt. Wie der Kessel entstand, ist unter Fachleuten umstritten: durch Einbrüche oder durch einen gewaltigen Hangrutsch, in einem Schritt oder in mehreren.',
        en: 'Its present summit cone stands inside a basin, the Enclos Fouqué. It is about 8 km wide, and most eruptions have taken place there for about 4,500 years. How the basin formed is disputed among experts: by collapses or by a giant landslide, in one step or in several.',
      },
    ],
    map: {
      geo: FOURNAISE_PITON_DE_LA_MAP_GEO,
      volcanoes: [
        {
          id: 'fournaise-piton-de-la',
          name: { de: 'Piton de la Fournaise', en: 'Piton de la Fournaise' },
          main: true,
          labelOffset: [18, 24],
        },
      ],
      motion: {
        from: [430, 440],
        to: [482, 400],
        label: {
          x: 450,
          y: 466,
          text: { de: 'Platte driftet nach Nordosten', en: 'Plate drifts north-east' },
          tone: 'plate',
          small: true,
          anchor: 'middle',
        },
      },
      labels: [
        { x: 157, y: 236, text: { de: 'La Réunion', en: 'La Réunion' }, tone: 'land', anchor: 'middle' },
        { x: 157, y: 250, text: { de: 'ca. 2 Mio. J.', en: 'c. 2 Myr' }, tone: 'muted', anchor: 'middle', small: true },
        { x: 497, y: 222, text: { de: 'Mauritius', en: 'Mauritius' }, tone: 'land', anchor: 'middle' },
        { x: 497, y: 236, text: { de: 'ca. 9 Mio. J.', en: 'c. 9 Myr' }, tone: 'muted', anchor: 'middle', small: true },
        { x: 157, y: 285, text: { de: 'Hotspot', en: 'Hotspot' }, tone: 'land', anchor: 'middle' },
        {
          x: 470,
          y: 330,
          text: { de: 'Somalische Platte', en: 'Somali Plate' },
          tone: 'plate',
          anchor: 'middle',
        },
      ],
      caption: {
        de: 'La Réunion liegt nach dem Plattenmodell PB2002 mitten auf der Somalischen Platte. Einfachere Darstellungen zählen sie als östlichen Teil zur Afrikanischen Platte. Auf der Karte gibt es keine Plattengrenze; die nächste, der Zentralindische Rücken, ist rund 1.000 km entfernt. Die Ringe zeigen ungefähr die Lage des Hotspots unter der Insel; er ist eher eine Fläche als ein Punkt. Die Platte driftet nach Nordosten über ihn hinweg (Pfeil). Die gepunktete Linie ist seine Spur zur älteren Insel Mauritius (rund 9 Millionen Jahre). Die noch ältere Spur reicht über das Maskarenen-Plateau und die Chagos-Inseln bis nach Indien und liegt außerhalb der Karte.',
        en: 'La Réunion lies in the middle of the Somali Plate in the PB2002 plate model. Simpler maps count it as the eastern part of the African Plate. There is no plate boundary on the map; the nearest, the Central Indian Ridge, is about 1,000 km away. The rings show the approximate position of the hotspot beneath the island; it is more an area than a point. The plate drifts north-east over it (arrow). The dotted line is its trail to the older island of Mauritius (about 9 million years). The even older trail runs over the Mascarene Plateau and the Chagos Islands to India and lies outside the map.',
      },
    },
  },
  structure: crossSectionFromTemplate('shield', {
    title: {
      de: 'Querschnitt durch den Piton de la Fournaise von Nordwest nach Südost',
      en: 'Cross-section through Piton de la Fournaise from north-west to south-east',
    },
    height: 1.25,
    craterWidth: 1.3,
    seaLevel: 268 / 440,
    seaLabelX: 800,
    sides: {
      west: { de: 'Nordwest · Piton des Neiges', en: 'North-west · Piton des Neiges' },
      east: { de: 'Südost · Grand Brûlé und Meer', en: 'South-east · Grand Brûlé and sea' },
    },
    overrides: {
      magma: {
        label: { de: 'Flache Magmakammer', en: 'Shallow magma chamber' },
        text: {
          de: 'Das Magma sammelt sich in einer flachen Kammer, die etwa auf Höhe des Meeresspiegels liegt, mehr als 2 km unter dem Gipfel. Sie ist nur gut einen Kilometer breit.',
          en: 'The magma collects in a shallow chamber at about sea level, more than 2 km below the summit. It is only a little over a kilometre wide.',
        },
        shape: { d: 'M420 276A60 10 0 1 0 540 276A60 10 0 1 0 420 276Z', material: 'magma' },
        marker: [430, 276],
      },
      conduit: {
        label: { de: 'Aufstieg des Magmas', en: 'Rising magma' },
        text: {
          de: 'Aus der Kammer steigt das Magma zum Gipfel oder dringt seitlich in den Berg ein. So unterscheidet man Gipfelausbrüche im Krater Dolomieu, Ausbrüche an den Hängen des Kegels und Ausbrüche weit vom Kegel auf dem Boden des Kessels.',
          en: 'From the chamber the magma rises to the summit or pushes sideways into the mountain. This gives summit eruptions in the Dolomieu crater, eruptions on the slopes of the cone, and eruptions far from the cone on the floor of the basin.',
        },
        shape: {
          d: 'M472 284C475 262 476 240 478 209L482 209C484 240 485 262 488 284Z',
          material: 'conduit',
        },
        marker: [480, 250],
      },
      crater: {
        label: { de: 'Krater Dolomieu', en: 'Dolomieu crater' },
        text: {
          de: 'Am Gipfel liegt der Krater Dolomieu, aus dem viele Gipfelausbrüche kommen. 2007 brach sein Boden um rund 340 m ein; danach war er etwa 1 km lang. Daneben liegt der kleinere Krater Bory, der seit Langem ruhig ist.',
          en: 'At the summit lies the Dolomieu crater, the source of many summit eruptions. In 2007 its floor collapsed by about 340 m; afterwards it was about 1 km long. Next to it lies the smaller Bory crater, which has been quiet for a long time.',
        },
      },
      flows: {
        label: { de: 'Lava bis zum Meer', en: 'Lava down to the sea' },
        text: {
          de: 'Bei vielen Ausbrüchen fließt die Lava vom Berg nach Osten. 2007 erreichte sie das Meer und baute dort eine Plattform aus erstarrter Lava.',
          en: 'In many eruptions lava runs from the mountain towards the east. In 2007 it reached the sea and built a platform of solidified lava there.',
        },
        shape: { d: 'M660 243L780 275L780 285L660 253Z', material: 'lava' },
        marker: [716, 238],
      },
      sea: {
        label: { de: 'Indischer Ozean', en: 'Indian Ocean' },
        text: {
          de: 'Im Osten reicht das Gelände durch den Grand Brûlé bis ans Meer. Lava, die dort ankommt, erstarrt im Wasser und baut neues Land an die Küste.',
          en: 'To the east the terrain runs through the Grand Brûlé down to the sea. Lava that arrives there solidifies in the water and adds new land to the coast.',
        },
        shape: { d: 'M755 268L800 280L960 300L960 268Z', material: 'water' },
        marker: [880, 282],
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'enclos',
          label: { de: 'Kessel Enclos Fouqué', en: 'Enclos Fouqué basin' },
          text: {
            de: 'Der Gipfelkegel steht in einem rund 8 km breiten Kessel. In ihm bricht seit etwa 4.500 Jahren die Mehrzahl der Ausbrüche aus. Wie der Kessel entstand, ist unter Fachleuten umstritten. Nach Osten öffnet er sich zum Grand Brûlé.',
            en: 'The summit cone stands in a basin about 8 km wide. Most eruptions have broken out inside it for about 4,500 years. How the basin formed is disputed among experts. To the east it opens towards the Grand Brûlé.',
          },
          shape: {
            d: 'M334 231L400 210L444 195L444 203L400 218L334 239Z M516 195L560 210L660 243L660 251L560 218L516 203Z',
            material: 'lava',
          },
          marker: [372, 194],
        },
      },
      {
        after: 'sea',
        part: {
          id: 'piton-des-neiges',
          label: { de: 'Flanke des Piton des Neiges', en: 'Flank of Piton des Neiges' },
          text: {
            de: 'Der Piton de la Fournaise wuchs an der Flanke eines älteren Vulkans, des Piton des Neiges (3.069 m). Der tauchte vor rund 2 Millionen Jahren aus dem Meer auf und bricht seit mehr als 20.000 Jahren nicht mehr aus.',
            en: 'Piton de la Fournaise grew on the flank of an older volcano, Piton des Neiges (3,069 m). That one rose out of the sea about 2 million years ago and has not erupted for more than 20,000 years.',
          },
          shape: { d: 'M0 208L250 208L296 216L334 232L262 300L0 300Z', material: 'strata' },
          marker: [110, 252],
        },
      },
      {
        after: 'piton-des-neiges',
        part: {
          id: 'hotspot',
          label: { de: 'Magma aus dem Hotspot', en: 'Magma from the hotspot' },
          text: {
            de: 'Unter Réunion steigt heißes Gestein aus großer Tiefe auf und schmilzt teilweise. So speist der Hotspot die Vulkane der Insel seit Millionen Jahren, den Piton de la Fournaise seit mehr als 500.000 Jahren.',
            en: 'Beneath Réunion hot rock rises from great depth and partly melts. This is how the hotspot has fed the volcanoes of the island for millions of years, and Piton de la Fournaise for more than 500,000 years.',
          },
          shape: {
            d: 'M330 402A150 20 0 1 0 630 402A150 20 0 1 0 330 402Z M474 382L486 382L484 286L476 286Z',
            material: 'magma',
          },
          marker: [380, 402],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -2500,
      approximate: true,
      text: {
        de: 'Spätestens um diese Zeit ist der Kessel Enclos Fouqué entstanden; seitdem finden die meisten Ausbrüche in ihm statt.',
        en: 'By this time at the latest the Enclos Fouqué basin had formed; since then most eruptions have taken place inside it.',
      },
    },
    {
      from: 1977,
      text: {
        de: 'Lava fließt aus Spalten außerhalb des Kessels durch den Ort Piton Sainte-Rose und zerstört mehrere Gebäude. Danach wird das Observatorium gegründet.',
        en: 'Lava flows from fissures outside the basin through the village of Piton Sainte-Rose and destroys several buildings. The observatory is founded afterwards.',
      },
    },
    {
      from: 1986,
      text: {
        de: 'Ausbruch außerhalb des Kessels an der Südostflanke.',
        en: 'Eruption outside the basin on the south-east flank.',
      },
    },
    {
      from: 2007,
      text: {
        de: 'Einer der mengenreichsten Ausbrüche seit Beginn der Aufzeichnungen (2. April bis 1. Mai): Die Lava fließt bis ins Meer, und der Boden des Gipfelkraters Dolomieu bricht um rund 340 m ein.',
        en: 'One of the largest-volume eruptions since records began (2 April to 1 May): lava flows to the sea, and the floor of the summit crater Dolomieu collapses by about 340 m.',
      },
    },
    {
      from: 2026,
      text: {
        de: 'Letzter Ausbruch: vom 13. Februar bis zum 12. April.',
        en: 'Most recent eruption: from 13 February to 12 April.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch und Einsturz von 2007', en: 'The eruption and collapse of 2007' },
    paragraphs: [
      {
        de: 'Ende Februar 2007 häuften sich unter dem Gipfel die Erdbeben. Am 30. März öffnete sich eine Spalte, aus der nur wenige Stunden Lava quoll. Am 2. April brach eine neue Spalte weit unten im Grand Brûlé auf, rund 7 km vom Gipfel und 600 m über dem Meer. Lavafontänen schossen etwa 50 m hoch.',
        en: 'At the end of February 2007 earthquakes became more frequent beneath the summit. On 30 March a fissure opened and lava welled out for only a few hours. On 2 April a new fissure broke open far down in the Grand Brûlé, about 7 km from the summit and 600 m above sea level. Lava fountains shot up about 50 m.',
      },
      {
        de: 'Am 6. April erreichten die Fontänen rund 200 m. Zugleich sackte der Boden des Gipfels ein, in Schüben, jedes Mal von einem Beben begleitet: Je mehr Magma unten abfloss, desto weniger trug es das Dach der Kammer. Als Forschende am Nachmittag des 6. April hinsahen, klaffte dort eine 200 bis 300 m tiefe Senke, rund 1 km lang und 600 m breit. Bis zum 10. April war der Krater etwa 800 m breit, 1.100 m lang und rund 340 m tief.',
        en: 'On 6 April the fountains reached about 200 m. At the same time the summit floor sank, in steps, each one accompanied by a quake: the more magma drained away below, the less it supported the roof of the chamber. When researchers looked on the afternoon of 6 April, a hollow 200 to 300 m deep, about 1 km long and 600 m wide gaped there. By 10 April the crater was about 800 m wide, 1,100 m long and some 340 m deep.',
      },
      {
        de: 'Der Ausbruch dauerte bis zum 1. Mai. Die Lava floss bis ins Meer und baute dort eine große Plattform. Insgesamt kamen mehr als 140 Millionen Kubikmeter Lava zusammen, einer der mengenreichsten Ausbrüche seit Beginn der Aufzeichnungen.',
        en: 'The eruption lasted until 1 May. The lava flowed all the way into the sea and built a large platform there. In all, more than 140 million cubic metres of lava were erupted, one of the largest-volume eruptions since records began.',
      },
    ],
    note: {
      de: 'Wie schnell brach der Boden ein? Eine Studie beschreibt das Absacken innerhalb von weniger als 24 Stunden, eine andere Schübe, die bis zum 10. April andauerten. Die Angaben unterscheiden sich, weil der Boden in mehreren Schüben absackte und der Krater bis zum 10. April noch größer wurde.',
      en: 'How fast did the floor collapse? One study describes the sinking as happening within less than 24 hours, another describes steps that lasted until 10 April. The accounts differ because the floor sank in several steps and the crater kept growing until 10 April.',
    },
  },
  people: [
    {
      title: { de: 'Ein Observatorium nach 1977', en: 'An observatory after 1977' },
      text: {
        de: '1977 zerstörte Lava aus Spalten außerhalb des Kessels Teile des Dorfes Piton Sainte-Rose. Danach beschlossen der Staat, das Département La Réunion und das Forschungszentrum CNRS, ein Vulkanobservatorium einzurichten. Es überwacht den Berg seit Ende 1979.',
        en: 'In 1977 lava from fissures outside the basin destroyed parts of the village of Piton Sainte-Rose. Afterwards the state, the department of La Réunion and the research centre CNRS decided to set up a volcano observatory. It has monitored the mountain since late 1979.',
      },
    },
    {
      title: { de: 'Ein Labor für Calderen', en: 'A laboratory for calderas' },
      text: {
        de: 'Weil der Berg so oft ausbricht, können Forschende hier beobachten, was sonst selten gelingt. Der Einsturz von 2007 gehört zu den wenigen großen Einbrüchen, die mit GPS und Erdbebenmessern aufgezeichnet wurden.',
        en: 'Because the mountain erupts so often, researchers can watch here what they rarely get to see. The 2007 collapse is among the few large collapses recorded with GPS and seismometers.',
      },
    },
    {
      title: { de: 'Welterbe der Insel', en: 'World Heritage of the island' },
      text: {
        de: 'Seit 2010 gehört der Vulkan zum UNESCO-Welterbe „Pitons, cirques and remparts of Reunion Island“ (Gipfel, Talkessel und Steilwände der Insel Réunion).',
        en: 'Since 2010 the volcano has been part of the UNESCO World Heritage Site “Pitons, cirques and remparts of Reunion Island”.',
      },
    },
  ],
  today: {
    asOf: '2026-12-13',
    paragraphs: [
      {
        de: 'Zuletzt brach der Piton de la Fournaise vom 13. Februar bis zum 12. April 2026 aus. Danach meldete das Observatorium wieder tiefe Erdbeben und eine Aufblähung des Berges, ein Zeichen, dass sich neues Magma sammelt. Mitte Dezember 2026 brach er nach den Berichten des OVPF nicht aus; der Gipfel blähte sich weiter auf.',
        en: 'Piton de la Fournaise most recently erupted from 13 February to 12 April 2026. Afterwards the observatory again reported deep earthquakes and an inflation of the mountain, a sign that new magma is collecting. In mid-December 2026 it was not erupting according to OVPF reports; the summit continued to inflate.',
      },
      {
        de: 'Das Observatorium OVPF des Pariser Instituts für Geophysik (IPGP) überwacht den Vulkan in Echtzeit. Nach seinen Monatsberichten vom Mai und Juni 2026 sind es 41 Erdbebenstationen, 27 GNSS-Stationen (Satellitenmessung der Bodenbewegung) sowie Neigungs- und Dehnungsmesser.',
        en: 'The OVPF observatory of the Paris Institute of Earth Physics (IPGP) monitors the volcano in real time. According to its monthly reports of May and June 2026 it runs 41 seismic stations, 27 GNSS stations (satellite measurement of ground movement) and tilt and strain meters.',
      },
      {
        de: 'Meist bleibt die Lava im Kessel Enclos Fouqué. Etwa zweimal pro Jahrhundert tritt sie außerhalb aus, so 1977 und 1986. Dann kann sie bewohntes Land erreichen. Vor einem Ausbruch häufen sich meist Erdbeben unter dem Gipfel, und der Berg bläht sich auf; 2007 begannen die Beben schon einen Monat vorher.',
        en: 'Usually the lava stays in the Enclos Fouqué basin. About twice a century it breaks out outside, as in 1977 and 1986. It can then reach inhabited land. Before an eruption earthquakes usually become more frequent beneath the summit and the mountain inflates; in 2007 the quakes began a month earlier.',
      },
    ],
    monitoring: {
      label: {
        de: 'Observatoire Volcanologique du Piton de la Fournaise (OVPF-IPGP)',
        en: 'Observatoire Volcanologique du Piton de la Fournaise (OVPF-IPGP)',
      },
      url: 'https://www.ipgp.fr/en/observation/ovs/ovpf/',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Eine Bergstraße, die Route du Volcan, führt zum Aussichtspunkt Pas de Bellecombe am Rand des Kessels. Von dort sieht man auf den Gipfelkegel.',
        en: 'A mountain road, the Route du Volcan, leads to the Pas de Bellecombe viewpoint on the rim of the basin. From there you look onto the summit cone.',
      },
    },
    {
      title: { de: 'Wandern', en: 'Hiking' },
      text: {
        de: 'Vom Pas de Bellecombe führt ein markierter Weg in den Kessel und über die Lavafelder zum Krater Dolomieu. Der Weg über das Lavafeld ist mit weißer Farbe markiert; den Markierungen folgen.',
        en: 'From the Pas de Bellecombe a marked trail leads into the basin and across the lava fields to the Dolomieu crater. The route over the lava field is marked with white paint; follow the marks.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Bei Erdbeben oder Anzeichen eines Ausbruchs sperren die Behörden den Zugang zum Kessel. Vor dem Aufbruch die aktuellen Hinweise des Observatoriums OVPF und der Behörden lesen und Sperrungen beachten.',
        en: 'When there are earthquakes or signs of an eruption the authorities close access to the basin. Before setting out read the current notices of the OVPF observatory and the authorities, and respect closures.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Zwei Vulkane, eine Insel', en: 'Two volcanoes, one island' },
      text: {
        de: 'Der höhere Piton des Neiges (3.069 m) schläft seit mehr als 20.000 Jahren. Der niedrigere Piton de la Fournaise (2.632 m) bricht dagegen etwa alle zehn Monate aus.',
        en: 'The higher Piton des Neiges (3,069 m) has been asleep for more than 20,000 years. The lower Piton de la Fournaise (2,632 m), by contrast, erupts about every ten months.',
      },
    },
    {
      title: { de: 'Meist kurz', en: 'Mostly short' },
      text: {
        de: 'Drei Viertel der Ausbrüche dauern weniger als einen Monat, mehr als jeder dritte sogar weniger als eine Woche.',
        en: 'Three quarters of the eruptions last less than a month, and more than a third last less than a week.',
      },
    },
    {
      title: { de: 'Bescheiden im Vergleich', en: 'Modest by comparison' },
      text: {
        de: 'Die Lavamenge des Piton de la Fournaise ist im Schnitt etwa zehnmal kleiner als die des Kīlauea auf Hawaii und etwa halb so groß wie die des Ätna.',
        en: 'The lava output of Piton de la Fournaise is on average about ten times smaller than that of Kīlauea in Hawaii and about half that of Etna.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Was ist ein Hotspot?', en: 'What is a hotspot?' },
      text: {
        de: 'Ein Hotspot ist eine Stelle, an der heißes Gestein aus dem tiefen Erdmantel aufsteigt. Wandert eine Platte darüber hinweg, entsteht eine Kette aus immer älteren Vulkanen, so wie bei Hawaii oder hier bei Réunion und Mauritius.',
        en: 'A hotspot is a place where hot rock rises from the deep mantle. When a plate moves over it, a chain of ever older volcanoes forms, as in Hawaii or here at Réunion and Mauritius.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Schildvulkan?', en: 'What is a shield volcano?' },
      text: {
        de: 'Ein Schildvulkan ist ein flacher, breiter Berg. Er wächst, wenn dünnflüssige Lava in vielen Strömen weit fließt und erstarrt. Der Piton de la Fournaise ist dafür ein Beispiel.',
        en: 'A shield volcano is a low, broad mountain. It grows when runny lava travels far in many flows and solidifies. Piton de la Fournaise is an example.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Was ist eine Caldera?', en: 'What is a caldera?' },
      text: {
        de: 'Eine Caldera ist ein großer Kessel, der entsteht, wenn der Boden über einer sich leerenden Magmakammer einbricht. Der Einsturz am Dolomieu 2007 zeigt, wie das bei einem Schildvulkan geschieht.',
        en: 'A caldera is a large basin that forms when the ground above an emptying magma chamber collapses. The collapse at Dolomieu in 2007 shows how this happens on a shield volcano.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
  ],
  sources: [
    {
      title: { de: 'Fournaise, Piton de la (233020)', en: 'Fournaise, Piton de la (233020)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=233020',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Volcano Watch: Réunion Island, sister island on the other side of the world',
        en: 'Volcano Watch: Réunion Island, sister island on the other side of the world',
      },
      publisher: { de: 'U.S. Geological Survey, Hawaiian Volcano Observatory', en: 'U.S. Geological Survey, Hawaiian Volcano Observatory' },
      url: 'https://www.usgs.gov/news/volcano-watch-reunion-island-sister-island-other-side-world',
    },
    {
      title: {
        de: 'April 2007 collapse of Piton de la Fournaise: A new example of caldera formation',
        en: 'April 2007 collapse of Piton de la Fournaise: A new example of caldera formation',
      },
      publisher: {
        de: 'Michon, L. u. a., Geophysical Research Letters 34, L21301, 2007',
        en: 'Michon, L. et al., Geophysical Research Letters 34, L21301, 2007',
      },
      url: 'https://doi.org/10.1029/2007GL031248',
    },
    {
      title: {
        de: 'The April 2007 eruption and the Dolomieu crater collapse, two major events at Piton de la Fournaise (La Réunion Island, Indian Ocean)',
        en: 'The April 2007 eruption and the Dolomieu crater collapse, two major events at Piton de la Fournaise (La Réunion Island, Indian Ocean)',
      },
      publisher: {
        de: 'Staudacher, T. u. a., Journal of Volcanology and Geothermal Research 184, S. 126–137, 2009',
        en: 'Staudacher, T. et al., Journal of Volcanology and Geothermal Research 184, pp. 126–137, 2009',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2008.11.005',
    },
    {
      title: {
        de: 'Geology and Morphostructural Evolution of Piton de la Fournaise',
        en: 'Geology and Morphostructural Evolution of Piton de la Fournaise',
      },
      publisher: {
        de: 'Michon, L., Lénat, J.-F., Bachèlery, P. und Di Muro, A., in: Active Volcanoes of the World, Springer, S. 45–59, 2015',
        en: 'Michon, L., Lénat, J.-F., Bachèlery, P. and Di Muro, A., in: Active Volcanoes of the World, Springer, pp. 45–59, 2015',
      },
      url: 'https://doi.org/10.1007/978-3-642-31395-0_4',
    },
    {
      title: {
        de: 'Evolution of shield-building and rejuvenescent volcanism of Mauritius',
        en: 'Evolution of shield-building and rejuvenescent volcanism of Mauritius',
      },
      publisher: {
        de: 'Moore, J. u. a., Journal of Volcanology and Geothermal Research 207, S. 47–66, 2011',
        en: 'Moore, J. et al., Journal of Volcanology and Geothermal Research 207, pp. 47–66, 2011',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2011.07.005',
    },
    {
      title: {
        de: 'Observatoire Volcanologique du Piton de la Fournaise (OVPF-IPGP)',
        en: 'Observatoire Volcanologique du Piton de la Fournaise (OVPF-IPGP)',
      },
      publisher: {
        de: 'Institut de physique du globe de Paris (IPGP)',
        en: 'Institut de physique du globe de Paris (IPGP)',
      },
      url: 'https://www.ipgp.fr/en/observation/ovs/ovpf/',
    },
    {
      title: {
        de: 'OVPF: Bulletin mensuel, mai 2026 (Ausbruch 13.2.–12.4.2026, Messnetz)',
        en: 'OVPF: Monthly bulletin, May 2026 (eruption 13 Feb to 12 Apr 2026, monitoring network)',
      },
      publisher: {
        de: 'Observatoire Volcanologique du Piton de la Fournaise, IPGP',
        en: 'Observatoire Volcanologique du Piton de la Fournaise, IPGP',
      },
      url: 'https://www.ipgp.fr/volcanoweb/reunion/Bulletins-Communiques/2026/Bulletins/OVPF_20260507_bullmensu_en.pdf',
    },
    {
      title: {
        de: 'OVPF: Bulletin mensuel, juin 2026 (Messnetz)',
        en: 'OVPF: Monthly bulletin, June 2026 (monitoring network)',
      },
      publisher: {
        de: 'Observatoire Volcanologique du Piton de la Fournaise, IPGP',
        en: 'Observatoire Volcanologique du Piton de la Fournaise, IPGP',
      },
      url: 'https://www.ipgp.fr/volcanoweb/reunion/Bulletins-Communiques/2026/Bulletins/OVPF_20260602_bullmensu_en.pdf',
    },
    {
      title: {
        de: 'Pitons, cirques and remparts of Reunion Island',
        en: 'Pitons, cirques and remparts of Reunion Island',
      },
      publisher: { de: 'UNESCO-Welterbezentrum', en: 'UNESCO World Heritage Centre' },
      url: 'https://whc.unesco.org/en/list/1317/',
    },
    FOURNAISE_PITON_DE_LA_IMAGE_SOURCE,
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
