import { MERAPI_IMAGE, MERAPI_IMAGE_SOURCE } from './merapi-image';
import { MERAPI_MAP_GEO } from './merapi-map';
import { sundaJavaMap } from './sunda-java-plate-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Merapi. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 19.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Todesopfer 2010: Surono u. a. 2012 nennen 367 Tote („fast 400“), BNPB laut GVP/BGVN 36:01 386 → beide Zahlen mit Herkunft.
 * - Todesopfer 1994: BGVN 19:10 „mindestens 41“, spätere Angaben 58 (UNDHA) bzw. 60 (Antara) → „Dutzende“.
 * - Todesopfer 1930: „rund 1.300“ nach CVGHM laut BGVN 36:01.
 * - Glaube: nur, was UNESCO (Achse von Yogyakarta) und Surono u. a. (Mbah Marijan als „Hüter“) belegen; keine eigene Deutung.
 * - Aktuelle Warnstufe und Sperrradien bewusst nicht genannt (ändern sich mit der Aktivität).
 * - Die Bedeutung des Namens („Feuerberg“, Kurzbeschreibung in `volcanoes.ts`) ist hier nicht belegt und steht deshalb
 *   nicht im Text.
 */
export const MERAPI: VolcanoDetailContent = {
  id: 'merapi',
  image: {
    ...MERAPI_IMAGE,
    alt: {
      de: 'Der Merapi im Morgengrauen: ein dunkler, kahler Kegel über dicht bewaldeten Hängen. Vom Gipfel zieht ein glühender Streifen aus Lava den Hang hinab, darüber hängen Wolken und eine Dampffahne',
      en: 'Merapi at dawn: a dark, bare cone above densely forested slopes. A glowing streak of lava runs down the slope from the summit, with clouds and a steam plume above',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Australische Platte unter die Sunda-Platte abtaucht',
    en: 'Above the zone where the Australian Plate sinks beneath the Sunda Plate',
  },
  essentials: [
    {
      de: 'Der Merapi auf Java ist einer der aktivsten Vulkane Indonesiens. Er erhebt sich direkt nördlich der Großstadt Yogyakarta.',
      en: 'Merapi on Java is one of Indonesia’s most active volcanoes. It rises directly north of the city of Yogyakarta.',
    },
    {
      de: 'Er liegt in einer der am dichtesten besiedelten Gegenden der Welt. Am dichtesten bewohnt ist ausgerechnet seine gefährliche Südseite.',
      en: 'It lies in one of the most densely populated areas in the world. Its most densely settled side is the dangerous south side.',
    },
    {
      de: 'Typisch für den Merapi: Auf dem Gipfel türmt sich zähe Lava zu einer Kuppe, einem Lavadom. Bricht er ab, rasen Glutlawinen die Hänge hinab.',
      en: 'Typical of Merapi: on the summit, sticky lava piles up into a mound, a lava dome. When it breaks off, glowing avalanches race down the slopes.',
    },
    {
      de: '2010 brach er so stark aus wie seit über 100 Jahren nicht. Hunderte Menschen starben, doch rechtzeitige Warnungen retteten Tausende.',
      en: 'In 2010 it erupted more strongly than at any time in over 100 years. Hundreds of people died, but timely warnings saved thousands.',
    },
    {
      de: 'Seit Ende 2020 hält ein neuer Ausbruch an (Stand Dezember 2026).',
      en: 'A new eruption has been going on since the end of 2020 (as of December 2026).',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Südlich von Java liegt der Sundagraben, eine tiefe Rinne im Meeresboden. Dort taucht die Australische Platte nach Norden unter die Sunda-Platte ab, um etwa 5 bis 7 cm im Jahr. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und das entstandene Magma steigt auf.',
        en: 'South of Java lies the Sunda Trench, a deep groove in the seafloor. There the Australian Plate sinks northwards beneath the Sunda Plate, by about 5 to 7 cm a year. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and the resulting magma rises.',
      },
      {
        de: 'So entstand der Sundabogen, eine lange Kette von Vulkanen, die sich auch quer über Java zieht. Der Merapi ist der jüngste und südlichste Vulkan einer kleinen Reihe, die von ihm aus nach Nordnordwesten bis zum Vulkan Ungaran reicht.',
        en: 'This created the Sunda Arc, a long chain of volcanoes that also runs across Java. Merapi is the youngest and southernmost volcano of a short row that extends north-north-west from it to the Ungaran volcano.',
      },
      {
        de: 'Der heutige Berg ist der zweite an dieser Stelle. Der „Alte Merapi“ brach vermutlich vor etwa 2.000 Jahren zu großen Teilen zusammen. Danach wuchs südwestlich davon der „Junge Merapi“ mit seinen steilen Hängen. Sein oberer Teil ist kahl, weil der Vulkan so oft ausbricht.',
        en: 'Today’s mountain is the second one at this spot. “Old Merapi” probably largely collapsed about 2,000 years ago. Afterwards “Young Merapi” with its steep slopes grew to the south-west. Its upper part is bare because the volcano erupts so often.',
      },
    ],
    map: sundaJavaMap(MERAPI_MAP_GEO, 'merapi', {
      de: 'Die Australische Platte taucht südlich von Java nach Norden unter die Sunda-Platte ab (Linie mit Zacken). Darüber liegt der Sundabogen mit dem Merapi in Zentraljava.',
      en: 'South of Java the Australian Plate sinks northwards beneath the Sunda Plate (line with teeth). The Sunda Arc with Merapi in Central Java lies above it.',
    }),
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Merapi von Nord nach Süd',
      en: 'Cross-section through Merapi from north to south',
    },
    height: 1.0,
    sides: {
      west: { de: 'Nord', en: 'North' },
      east: { de: 'Süd · Yogyakarta', en: 'South · Yogyakarta' },
    },
    overrides: {
      magma: {
        text: {
          de: 'In der Tiefe unter dem Berg sammelt sich Magma. Von dort steigt es zum Gipfel auf.',
          en: 'Magma collects deep beneath the mountain. From there it rises to the summit.',
        },
      },
      conduit: {
        text: {
          de: 'Durch den Schlot quillt die zähe Lava langsam nach oben in den Gipfelkrater.',
          en: 'The sticky lava slowly squeezes up through the conduit into the summit crater.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Der Ausbruch von 2010 sprengte einen neuen, rund 400 m breiten Krater in den Gipfel. Seitdem wachsen darin neue Lavadome.',
          en: 'The 2010 eruption blasted a new crater about 400 m wide into the summit. New lava domes have been growing in it ever since.',
        },
        marker: [418, 66],
      },
      layers: {
        text: {
          de: 'Der steile Kegel besteht aus vielen Lagen von Lava, Asche und den Trümmern früherer Glutlawinen.',
          en: 'The steep cone is made of many layers of lava, ash and the debris of earlier glowing avalanches.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'dome',
          label: { de: 'Lavadom', en: 'Lava dome' },
          text: {
            de: 'Seit 2021 wachsen zwei Lavadome: einer knapp unter dem Südwestrand des Kraters, einer in seiner Mitte. Von ihnen brechen immer wieder glühende Brocken ab.',
            en: 'Since 2021 two lava domes have been growing: one just below the south-west rim of the crater and one in its middle. Glowing chunks keep breaking off them.',
          },
          shape: { d: 'M466 80C470 68 490 66 496 76Z', material: 'lava' },
          marker: [500, 38],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'flows',
          label: { de: 'Ablagerungen von Glutlawinen', en: 'Glowing avalanche deposits' },
          text: {
            de: 'Glutlawinen aus heißem Gas, Asche und Gestein fließen meist durch Flusstäler nach Südwesten und Süden. 2010 kamen sie im Tal des Gendol rund 16 km weit. Bei starkem Regen werden ihre Ablagerungen zu Schlammströmen.',
            en: 'Glowing avalanches of hot gas, ash and rock usually flow down river valleys to the south-west and south. In 2010 they travelled about 16 km down the Gendol valley. In heavy rain their deposits turn into mudflows.',
          },
          shape: {
            d: 'M560 130L600 180L660 232L740 270L840 292L900 296L900 290L840 285L740 263L660 225L600 173L564 128Z',
            material: 'strata',
          },
          marker: [724, 230],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 1872,
      text: {
        de: 'Ein großer Ausbruch. Erst 2010 bricht der Merapi wieder so heftig aus.',
        en: 'A major eruption. Merapi does not erupt this violently again until 2010.',
      },
    },
    {
      from: 1930,
      text: {
        de: 'Im Dezember stürzt ein großer Teil des Lavadoms ein. Glutlawinen fordern rund 1.300 Tote.',
        en: 'In December a large part of the lava dome collapses. Glowing avalanches kill about 1,300 people.',
      },
    },
    {
      from: 1994,
      text: {
        de: 'Am 22. November bricht ein Teil des Lavadoms ab. Glutlawinen töten Dutzende Menschen an der Südsüdwestflanke.',
        en: 'On 22 November part of the lava dome breaks off. Glowing avalanches kill dozens of people on the south-south-west flank.',
      },
    },
    {
      from: 2006,
      text: {
        de: 'Glutlawinen fließen bis zu 7 km weit. Zwei Helfer sterben in einem Schutzraum bei Kaliadem.',
        en: 'Glowing avalanches travel up to 7 km. Two volunteers die in a shelter near Kaliadem.',
      },
    },
    {
      from: 2010,
      text: {
        de: 'Der stärkste Ausbruch seit 1872. Hunderte Tote, über 300.000 Menschen müssen ihre Häuser verlassen.',
        en: 'The strongest eruption since 1872. Hundreds die, and more than 300,000 people have to leave their homes.',
      },
    },
    {
      from: 2011,
      text: {
        de: 'Nach starkem Regen unterbrechen Schlammströme aus der Asche von 2010 die Straße von Magelang nach Yogyakarta.',
        en: 'After heavy rain, mudflows from the 2010 ash cut the road from Magelang to Yogyakarta.',
      },
    },
    {
      from: 2020,
      text: {
        de: 'Am 31. Dezember beginnt die Ausbruchsphase, die bis heute andauert (Stand Dezember 2026). Ab 2021 wachsen zwei neue Lavadome.',
        en: 'On 31 December the eruptive phase begins that continues to this day (as of December 2026). From 2021 two new lava domes grow.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch von 2010', en: 'The 2010 eruption' },
    paragraphs: [
      {
        de: 'Im September 2010 nahmen die Erdbeben unter dem Merapi stark zu, und der Berg blähte sich auf. Am 25. Oktober rief das Zentrum für Vulkanologie die höchste Warnstufe aus. Alle Menschen im Umkreis von 10 km sollten den Berg verlassen.',
        en: 'In September 2010 the earthquakes beneath Merapi increased sharply and the mountain swelled. On 25 October the Centre for Volcanology declared the highest alert level. Everyone within 10 km was to leave the mountain.',
      },
      {
        de: 'Am nächsten Tag brach der Vulkan aus. Glutlawinen rasten 8 km weit die Täler hinab. Im Dorf Kinahrejo, rund 5 km vom Gipfel, starben 35 Menschen.',
        en: 'The next day the volcano erupted. Glowing avalanches raced 8 km down the valleys. In the village of Kinahrejo, about 5 km from the summit, 35 people died.',
      },
      {
        de: 'Am 4. und 5. November folgte der Höhepunkt. Die Aschesäule stieg 17 km hoch. Eine Glutlawine schoss rund 16 km weit durch das Tal des Gendol in Richtung Yogyakarta. Die Sperrzone war inzwischen auf 15 und dann auf 20 km erweitert worden.',
        en: 'The climax followed on 4 and 5 November. The ash column rose 17 km high. A glowing avalanche shot about 16 km down the Gendol valley towards Yogyakarta. By then the exclusion zone had been widened to 15 and then to 20 km.',
      },
      {
        de: 'Mehr als 300.000 Menschen verließen ihre Häuser. Fachleute schätzen, dass die Warnungen 10.000 bis 20.000 Menschen das Leben retteten.',
        en: 'More than 300,000 people left their homes. Scientists estimate that the warnings saved the lives of 10,000 to 20,000 people.',
      },
    ],
    note: {
      de: 'Die Zahl der Toten wird unterschiedlich angegeben: Eine Fachstudie nennt 367, die Katastrophenschutzbehörde BNPB 386.',
      en: 'The death toll is given differently: one scientific study gives 367, the disaster management agency BNPB 386.',
    },
  },
  people: [
    {
      title: { de: 'Leben am Vulkan', en: 'Living on the volcano' },
      text: {
        de: 'Auf Java leben die Menschen mehr als dreimal so dicht beieinander wie in Japan. Viele Menschen wohnen und machen Urlaub direkt am Berg. Glutlawinen und Schlammströme haben immer wieder Felder an den West- und Südhängen verwüstet.',
        en: 'On Java people live more than three times as densely as in Japan. Many people live or holiday right on the mountain. Glowing avalanches and mudflows have repeatedly devastated fields on the western and southern slopes.',
      },
    },
    {
      title: { de: 'Der Hüter des Berges', en: 'The guardian of the mountain' },
      text: {
        de: 'Mbah Marijan war als geistiger Hüter des Merapi weithin bekannt. Er blieb 2010 in seinem Dorf Kinahrejo und starb dort mit 34 weiteren Menschen in einer Glutlawine.',
        en: 'Mbah Marijan was widely known as the spiritual guardian of Merapi. In 2010 he stayed in his village of Kinahrejo and died there with 34 other people in a glowing avalanche.',
      },
    },
    {
      title: { de: 'Eine Achse vom Vulkan zum Meer', en: 'An axis from the volcano to the sea' },
      text: {
        de: 'Sultan Mangkubumi legte Yogyakarta ab 1755 entlang einer Nord-Süd-Achse an: zwischen dem Merapi, der als Sitz von Schutzgeistern gilt, und dem Indischen Ozean, dem Reich der Königin des Südmeers. Die Achse gehört seit 2023 zum Welterbe der UNESCO.',
        en: 'From 1755 Sultan Mangkubumi laid out Yogyakarta along a north–south axis: between Merapi, regarded as the home of guardian spirits, and the Indian Ocean, the realm of the Queen of the Southern Sea. The axis has been a UNESCO World Heritage Site since 2023.',
      },
    },
  ],
  today: {
    asOf: '2026-12-19',
    paragraphs: [
      {
        de: 'Seit dem 31. Dezember 2020 bricht der Merapi aus (Stand Dezember 2026). Zwei Lavadome wachsen: einer knapp unter dem Südwestrand des Kraters, einer in der Mitte. Ende 2025 gingen von ihnen fast täglich glühende Lawinen ab, meist ein bis zwei Kilometer weit nach Südwesten.',
        en: 'Merapi has been erupting since 31 December 2020 (as of December 2026). Two lava domes are growing: one just below the south-west rim of the crater and one in the middle. At the end of 2025 glowing avalanches broke off them almost every day, usually travelling one to two kilometres to the south-west.',
      },
      {
        de: 'Ein eigenes Observatorium, das BPPTKG, überwacht nur den Merapi. Es gehört zum indonesischen Zentrum für Vulkanologie. Dazu kommen Beobachtungsposten am Berg, etwa in Kaliurang 8 km südlich des Gipfels.',
        en: 'A dedicated observatory, the BPPTKG, monitors Merapi alone. It belongs to Indonesia’s Centre for Volcanology. There are also observation posts on the mountain, such as Kaliurang, 8 km south of the summit.',
      },
      {
        de: 'Gefährlich sind vor allem Glutlawinen, Asche und – in der Regenzeit – Schlammströme in den Flusstälern. Die Behörde legt je nach Richtung unterschiedliche Sperrzonen um den Gipfel fest und veröffentlicht die aktuelle Warnstufe.',
        en: 'The main dangers are glowing avalanches, ash and – in the rainy season – mudflows in the river valleys. The agency sets exclusion zones around the summit that differ by direction, and publishes the current alert level.',
      },
    ],
    monitoring: {
      label: {
        de: 'BPPTKG – Observatorium für den Merapi (Indonesien)',
        en: 'BPPTKG – Merapi observatory (Indonesia)',
      },
      url: 'https://merapi.bgl.esdm.go.id/',
    },
  },
  visit: [
    {
      title: { de: 'Gipfel gesperrt', en: 'Summit closed' },
      text: {
        de: 'Seit Mai 2018 ist der Aufstieg zum Gipfel verboten. Die Behörden bitten dringend, das Verbot einzuhalten.',
        en: 'Climbing to the summit has been banned since May 2018. The authorities urgently ask people to respect the ban.',
      },
    },
    {
      title: { de: 'Den Berg sehen', en: 'Seeing the mountain' },
      text: {
        de: 'Der Merapi prägt die Landschaft nördlich von Yogyakarta. Die Stadt liegt 28 km südlich des Gipfels.',
        en: 'Merapi dominates the landscape north of Yogyakarta. The city lies 28 km south of the summit.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Die Trockenzeit von etwa Mai bis September. In der Regenzeit drohen in den Tälern am Berg Schlammströme.',
        en: 'The dry season from about May to September. In the rainy season mudflows can sweep down the valleys on the mountain.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Sperrzonen nie betreten. Bei Regen die Flussbetten am Berg meiden – Schlammströme kommen schnell.',
        en: 'Never enter exclusion zones. Avoid the riverbeds on the mountain when it rains – mudflows arrive fast.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Vulkan der Glutlawinen', en: 'The volcano of glowing avalanches' },
      text: {
        de: 'Nach einer älteren Zählung gab es bei 32 von 67 bekannten Ausbrüchen des Merapi Glutlawinen – mehr als bei jedem anderen Vulkan der Erde.',
        en: 'According to an older count, 32 of Merapi’s 67 known eruptions produced glowing avalanches – more than at any other volcano on Earth.',
      },
    },
    {
      title: { de: 'Gerettet durch Vorhersage', en: 'Saved by forecasting' },
      text: {
        de: '2010 warnten die Fachleute früh genug, um die Sperrzone rechtzeitig zu erweitern. So überlebten nach Schätzungen 10.000 bis 20.000 Menschen, die sonst gestorben wären.',
        en: 'In 2010 the scientists warned early enough for the exclusion zone to be widened in time. According to estimates, 10,000 to 20,000 people survived who would otherwise have died.',
      },
    },
    {
      title: { de: 'Sand aus dem Vulkan', en: 'Sand from the volcano' },
      text: {
        de: 'In den Flusstälern am Merapi wird Sand aus vulkanischem Material abgebaut. 2016 riss ein Schlammstrom neun Lastwagen von Sandgräbern mit. Die Menschen konnten sich retten.',
        en: 'In the river valleys on Merapi, sand from volcanic material is mined. In 2016 a mudflow swept away nine sand miners’ trucks. The people managed to escape.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen lange Ketten von Vulkanen. Der Sundabogen quer über Java ist ein Beispiel dafür.',
        en: 'When one plate sinks beneath another, this is called subduction. Long chains of volcanoes form above such zones. The Sunda Arc across Java is one example.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Lavadom?', en: 'What is a lava dome?' },
      text: {
        de: 'Ist Lava sehr zäh, fließt sie kaum ab. Sie türmt sich über dem Schlot zu einer Kuppe auf, dem Lavadom. Am steilen Gipfel des Merapi brechen solche Dome immer wieder ab.',
        en: 'When lava is very sticky, it hardly flows. It piles up over the conduit into a mound, the lava dome. On Merapi’s steep summit such domes break off again and again.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Glutlawinen', en: 'Glowing avalanches' },
      text: {
        de: 'Glutlawinen sind Wolken aus heißem Gas, Asche und Gestein, die die Hänge hinabrasen. Fachleute nennen sie pyroklastische Ströme. Weil sie sehr heiß und sehr schnell sind, gehören sie zu den gefährlichsten Erscheinungen an Vulkanen.',
        en: 'Glowing avalanches are clouds of hot gas, ash and rock that race down slopes. Scientists call them pyroclastic flows. Because they are very hot and very fast, they are among the most dangerous phenomena on volcanoes.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Merapi (263250)', en: 'Merapi (263250)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=263250',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Report on Merapi (Indonesia), February 2011 (Bulletin of the Global Volcanism Network 36:1)',
        en: 'Report on Merapi (Indonesia), February 2011 (Bulletin of the Global Volcanism Network 36:1)',
      },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN201102-263250',
    },
    {
      title: {
        de: 'Report on Merapi (Indonesia), October 2023 (Bulletin of the Global Volcanism Network 48:10)',
        en: 'Report on Merapi (Indonesia), October 2023 (Bulletin of the Global Volcanism Network 48:10)',
      },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN202310-263250',
    },
    {
      title: {
        de: 'The 2010 explosive eruption of Java’s Merapi volcano – A ‘100-year’ event',
        en: 'The 2010 explosive eruption of Java’s Merapi volcano – A ‘100-year’ event',
      },
      publisher: {
        de: 'Surono, Jousset, P., Pallister, J. u. a., Journal of Volcanology and Geothermal Research 241–242, S. 121–135, 2012',
        en: 'Surono, Jousset, P., Pallister, J. et al., Journal of Volcanology and Geothermal Research 241–242, pp. 121–135, 2012',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2012.06.018',
    },
    {
      title: {
        de: 'Seismicity of the Earth 1900–2012 Java and vicinity',
        en: 'Seismicity of the Earth 1900–2012 Java and vicinity',
      },
      publisher: {
        de: 'Jones, E. S., Hayes, G. P., Bernardino, M. u. a., U.S. Geological Survey Open-File Report 2010-1083-N, 2014',
        en: 'Jones, E. S., Hayes, G. P., Bernardino, M. et al., U.S. Geological Survey Open-File Report 2010-1083-N, 2014',
      },
      url: 'https://doi.org/10.3133/ofr20101083N',
    },
    {
      title: {
        de: 'The Cosmological Axis of Yogyakarta and its Historic Landmarks',
        en: 'The Cosmological Axis of Yogyakarta and its Historic Landmarks',
      },
      publisher: { de: 'UNESCO-Welterbezentrum', en: 'UNESCO World Heritage Centre' },
      url: 'https://whc.unesco.org/en/list/1671',
    },
    {
      title: {
        de: 'Masyarakat diminta taati larangan mendaki Gunung Merapi',
        en: 'Masyarakat diminta taati larangan mendaki Gunung Merapi',
      },
      publisher: { de: 'Antara, 14. April 2025', en: 'Antara, 14 April 2025' },
      url: 'https://jogja.antaranews.com/berita/740197/masyarakat-diminta-taati-larangan-mendaki-gunung-merapi',
    },
    {
      title: {
        de: 'Identification of three dominant rainfall regions within Indonesia and their relationship to sea surface temperature',
        en: 'Identification of three dominant rainfall regions within Indonesia and their relationship to sea surface temperature',
      },
      publisher: {
        de: 'Aldrian, E. und Susanto, R. D., International Journal of Climatology 23 (12), S. 1435–1452, 2003',
        en: 'Aldrian, E. and Susanto, R. D., International Journal of Climatology 23 (12), pp. 1435–1452, 2003',
      },
      url: 'https://doi.org/10.1002/joc.950',
    },
    {
      title: { de: 'Merapi-Observatorium BPPTKG', en: 'Merapi observatory BPPTKG' },
      publisher: {
        de: 'Balai Penyelidikan dan Pengembangan Teknologi Kebencanaan Geologi (BPPTKG), Indonesien',
        en: 'Balai Penyelidikan dan Pengembangan Teknologi Kebencanaan Geologi (BPPTKG), Indonesia',
      },
      url: 'https://merapi.bgl.esdm.go.id/',
    },
    MERAPI_IMAGE_SOURCE,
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
  lastChecked: '2026-12-19',
};
