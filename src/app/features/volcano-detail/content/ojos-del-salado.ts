import { OJOS_DEL_SALADO_IMAGE, OJOS_DEL_SALADO_IMAGE_SOURCE } from './ojos-del-salado-image';
import { OJOS_DEL_SALADO_MAP_GEO } from './ojos-del-salado-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Ojos del Salado. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 21.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Höhe: GVP und Daten der App 6.879 m, Nagy u. a. 2019 6.893 m → im Text beide Werte mit Herkunft, im Steckbrief die
 *   GVP-Höhe. Ältere, viel höhere Angaben (über 7.000 m) nicht übernommen: keine belastbare Quelle erreichbar.
 * - Rang: GVP „world's highest active volcano“, Nagy u. a. 2019 „highest volcano on Earth“ → „höchster Vulkan der Erde“;
 *   der Text sagt, dass er seit langer Zeit nicht mehr ausgebrochen ist und nur noch Dampf und Gase abgibt.
 * - Letzter Ausbruch: GVP „750 CE ± 250 Jahre“, datiert über Ascheschichten (Tephrochronologie) → „um 750 n. Chr.“, als
 *   ungefähr markiert. Ob der große explosive Ausbruch „vor 1.000 bis 1.500 Jahren“ (GVP) derselbe ist, sagen die
 *   Quellen nicht → im Text offen gelassen.
 * - 1993: nur eine unbestätigte Beobachtung einer Dampf- und Gassäule (GVP, BGVN 18:11), deshalb nicht in der Zeitleiste
 *   (sie endet beim letzten bestätigten Ausbruch), sondern unter „Heute“.
 * - See auf 6.480 m: nach Kereszturi u. a. 2020 von Vulkanwärme geheizt; ob er der höchste See der Erde ist, wird nicht
 *   behauptet.
 * - Überwachung: Keine Quelle gefunden, die eine eigene Messstation am Ojos del Salado belegt → nur die zuständige
 *   Stelle (SERNAGEOMIN, Chile) genannt.
 * - Besuch: Lage der Lager und Route nach Nagy u. a. 2019; Genehmigung für Expeditionen im Grenzgebiet nach ChileAtiende
 *   (DIFROL). Keine amtliche Quelle zur besten Reisezeit gefunden → keine Angabe.
 */
export const OJOS_DEL_SALADO: VolcanoDetailContent = {
  id: 'ojos-del-salado',
  image: {
    ...OJOS_DEL_SALADO_IMAGE,
    alt: {
      de: 'Der Ojos del Salado unter tiefblauem Himmel: ein breites Gipfelmassiv mit mehreren Kuppen und Schneeflecken. Davor liegt eine kahle, sandige Wüstenebene',
      en: 'Ojos del Salado under a deep blue sky: a broad summit massif with several domes and patches of snow. A bare, sandy desert plain lies in front of it',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Nazca-Platte nach Osten unter Südamerika abtaucht',
    en: 'Above the zone where the Nazca Plate sinks eastwards beneath South America',
  },
  essentials: [
    {
      de: 'Der Ojos del Salado ist der höchste Vulkan der Erde. Das Global Volcanism Program nennt 6.879 m, eine Studie ungarischer Forscher von 2019 6.893 m.',
      en: 'Ojos del Salado is the highest volcano on Earth. The Global Volcanism Program gives 6,879 m, a 2019 study by Hungarian researchers 6,893 m.',
    },
    {
      de: 'Er steht genau auf der Grenze zwischen Chile und Argentinien, in der Puna de Atacama. Diese Hochebene liegt im Mittel rund 4.000 m hoch.',
      en: 'It stands right on the border between Chile and Argentina, in the Puna de Atacama. This high plateau lies at about 4,000 m on average.',
    },
    {
      de: 'Trotz seiner Höhe trägt er kaum Eis. Es fällt so wenig Schnee, dass sich nur kleine Firnfelder halten.',
      en: 'Despite its height it carries hardly any ice. So little snow falls that only small patches of firn survive.',
    },
    {
      de: 'Zuletzt brach er wohl um 750 n. Chr. aus. Seitdem steigen nur noch Dampf und Gase aus dem Gipfel auf.',
      en: 'It probably last erupted around 750 CE. Since then only steam and gases have risen from the summit.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Weit im Westen, vor der Küste Chiles, verläuft ein Tiefseegraben. Dort taucht die Nazca-Platte, ein Stück Meeresboden, nach Osten unter Südamerika ab, um rund 7 bis 8 cm im Jahr. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und Magma steigt auf.',
        en: 'Far to the west, off the coast of Chile, runs a deep-sea trench. There the Nazca Plate, a slab of seafloor, sinks eastwards beneath South America by about 7 to 8 cm a year. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and magma rises.',
      },
      {
        de: 'Über dieser Zone stehen in der Puna de Atacama viele Vulkane mit über 6.000 m Höhe. Der Ojos del Salado ist der höchste von ihnen. Sein Gipfelgebiet ist von Nordosten nach Südwesten gestreckt und liegt über einem großen Kessel, einer Caldera, die heute fast ganz verschüttet ist.',
        en: 'Above this zone, many volcanoes more than 6,000 m high stand in the Puna de Atacama. Ojos del Salado is the highest of them. Its summit area stretches from north-east to south-west and lies above a large basin, a caldera, which is now almost completely buried.',
      },
      {
        de: 'Auf dem Gipfel drängen sich Krater, kleine Kegel aus Schlacke und Kuppen aus zäher Lava. Die jüngsten Ausbrüche kamen aus einer Spalte, die von Nordnordost nach Südsüdwest über das Gipfelgebiet läuft. Aus ihr floss ein dicker, zäher Lavastrom, und es entstanden mindestens ein Dutzend kleine Kegel, Kuppen und Explosionskrater.',
        en: 'Craters, small cones of cinder and domes of sticky lava crowd the summit. The most recent eruptions came from a fissure running from north-north-east to south-south-west across the summit area. A thick, sticky lava flow poured from it, and at least a dozen small cones, domes and explosion craters formed.',
      },
    ],
    map: {
      geo: OJOS_DEL_SALADO_MAP_GEO,
      volcanoes: [
        {
          id: 'nevada-sierra',
          name: { de: 'Sierra Nevada', en: 'Sierra Nevada' },
          labelOffset: [-10, 0],
          labelAnchor: 'end',
        },
        { id: 'condor-el', name: { de: 'El Cóndor', en: 'El Cóndor' }, labelOffset: [10, 0] },
        { id: 'falso-azufre', name: { de: 'Falso Azufre', en: 'Falso Azufre' }, labelOffset: [10, 4] },
        { id: 'incahuasi-nevado-de', name: { de: 'Incahuasi', en: 'Incahuasi' }, labelOffset: [10, 4] },
        {
          id: 'ojos-del-salado',
          name: { de: 'Ojos del Salado', en: 'Ojos del Salado' },
          main: true,
          labelOffset: [-16, 8],
          labelAnchor: 'end',
        },
      ],
      motion: {
        from: [20, 82],
        to: [62, 76],
        label: { x: 14, y: 108, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true },
      },
      labels: [
        { x: 330, y: 330, text: { de: 'Chile', en: 'Chile' }, tone: 'land', anchor: 'middle' },
        { x: 600, y: 330, text: { de: 'Argentinien', en: 'Argentina' }, tone: 'land', anchor: 'middle' },
        { x: 150, y: 400, text: { de: 'Pazifik', en: 'Pacific' }, tone: 'muted' },
        { x: 14, y: 36, text: { de: 'Nazca-Platte', en: 'Nazca Plate' }, tone: 'plate' },
        {
          x: 620,
          y: 449,
          text: { de: 'Südamerikanische Platte', en: 'South American Plate' },
          tone: 'plate',
          anchor: 'end',
        },
        {
          x: 505,
          y: 290,
          text: { de: 'Puna de Atacama', en: 'Puna de Atacama' },
          tone: 'muted',
          anchor: 'middle',
          small: true,
        },
      ],
      caption: {
        de: 'Vor der Küste Chiles taucht die Nazca-Platte nach Osten unter die Südamerikanische Platte ab (Linie mit Zacken). Der Ojos del Salado steht mit anderen Sechstausendern auf der Hochebene der Puna de Atacama, an der Grenze zwischen Chile und Argentinien.',
        en: 'Off the coast of Chile the Nazca Plate sinks eastwards beneath the South American Plate (line with teeth). Ojos del Salado stands with other peaks over 6,000 m high on the Puna de Atacama plateau, on the border between Chile and Argentina.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Ojos del Salado von West nach Ost',
      en: 'Cross-section through Ojos del Salado from west to east',
    },
    height: 1.1,
    sides: {
      west: { de: 'West · Chile', en: 'West · Chile' },
      east: { de: 'Ost · Argentinien', en: 'East · Argentina' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter dem Ojos del Salado sammelte sich Magma, das zu hellen, kieselsäurereichen Gesteinen wie Dazit erstarrte. Solches Magma ist zäh und reich an Gas.',
          en: 'Magma collected beneath Ojos del Salado and hardened into pale, silica-rich rocks such as dacite. Magma like this is sticky and rich in gas.',
        },
      },
      conduit: {
        text: {
          de: 'Durch Schlote und Spalten stieg das Magma zum Gipfel auf. Heute steigen auf diesem Weg nur noch heiße Gase nach oben.',
          en: 'Magma rose to the summit through conduits and fissures. Today only hot gases still rise along this path.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Auf dem Gipfel liegen mehrere Krater. Aus Spalten, den Fumarolen, steigen Dampf und vulkanische Gase auf. Auf 6.480 m liegt ein kleiner See, den die Wärme des Vulkans heizt.',
          en: 'Several craters lie on the summit. Steam and volcanic gases rise from vents called fumaroles. At 6,480 m lies a small lake that is warmed by the heat of the volcano.',
        },
        marker: [480, 78],
      },
      layers: {
        text: {
          de: 'Der Berg ist aus Lagen von Lava und Asche aufgebaut. Er steht auf der Hochebene der Puna, die im Mittel schon rund 4.000 m hoch liegt. Ein großer Teil seiner Höhe steckt also im Sockel.',
          en: 'The mountain is built of layers of lava and ash. It stands on the Puna plateau, which already lies at about 4,000 m on average. So a large part of its height lies in its base.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'domes',
          label: { de: 'Lavakuppen und kleine Kegel', en: 'Lava domes and small cones' },
          text: {
            de: 'Zähe Lava floss nicht weit, sondern türmte sich zu Kuppen auf. Zusammen mit kleinen Kegeln aus Schlacke sitzen sie entlang einer Spalte im Gipfelgebiet. Dort fanden die jüngsten Ausbrüche statt.',
            en: 'Sticky lava did not flow far but piled up into domes. Together with small cones of cinder, they sit along a fissure in the summit area. That is where the most recent eruptions took place.',
          },
          shape: { d: 'M560 113.4Q575 112 590 154.4Z', material: 'lava' },
          marker: [575, 124],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -9700,
      approximate: true,
      text: {
        de: 'Nach dem Ende der letzten Eiszeit fließen aus dem Gipfelgebiet immer wieder Lavaströme.',
        en: 'After the end of the last ice age, lava flows repeatedly pour from the summit area.',
      },
    },
    {
      from: 500,
      to: 1000,
      approximate: true,
      text: {
        de: 'Ein großer explosiver Ausbruch. Glühende Lawinen aus Gas und Bims rasen die Hänge hinab.',
        en: 'A large explosive eruption. Glowing avalanches of gas and pumice race down the slopes.',
      },
    },
    {
      from: 750,
      approximate: true,
      text: {
        de: 'Der letzte bekannte Ausbruch. Fachleute datieren ihn über Ascheschichten, mit einer Unsicherheit von rund 250 Jahren.',
        en: 'The last known eruption. Scientists date it using layers of ash, with an uncertainty of about 250 years.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der letzte große Ausbruch', en: 'The last great eruption' },
    paragraphs: [
      {
        de: 'Seit Menschen hier Berichte schreiben, hat niemand einen Ausbruch des Ojos del Salado gesehen. Was zuletzt geschah, lesen Fachleute aus dem Gestein. Vor etwa 1.000 bis 1.500 Jahren brach der Vulkan heftig explosiv aus.',
        en: 'For as long as people have written records here, no one has seen Ojos del Salado erupt. Scientists read what happened last from the rock. About 1,000 to 1,500 years ago the volcano erupted with great explosive force.',
      },
      {
        de: 'Das Magma war zäh und voller Gas. Als es aufstieg, schäumte es auf und zerriss zu Bims, einem leichten, porösen Gestein. Glühende Lawinen aus Gas und Bims stürzten die Hänge hinab. Ihre Ablagerungen liegen noch heute am Berg.',
        en: 'The magma was sticky and full of gas. As it rose, it frothed up and tore apart into pumice, a light, porous rock. Glowing avalanches of gas and pumice rushed down the slopes. Their deposits still lie on the mountain today.',
      },
      {
        de: 'Später öffnete sich im Gipfelgebiet eine lange Spalte. Aus ihr quoll ein dicker, zäher Lavastrom, und entlang der Spalte entstanden mindestens ein Dutzend kleine Kegel, Kuppen und Explosionskrater. Wann genau das geschah, ist nicht datiert; der jüngste datierte Ausbruch fand um 750 n. Chr. statt.',
        en: 'Later a long fissure opened in the summit area. A thick, sticky lava flow oozed from it, and at least a dozen small cones, domes and explosion craters formed along the fissure. Exactly when this happened has not been dated; the most recent dated eruption took place around 750 CE.',
      },
    ],
    note: {
      de: 'Die Zeiten sind ungefähr. Das Global Volcanism Program datiert den letzten Ausbruch über Ascheschichten auf 750 n. Chr., mit einer Unsicherheit von rund 250 Jahren. Ob er zum großen explosiven Ausbruch gehört, ist nicht bekannt.',
      en: 'The dates are approximate. The Global Volcanism Program dates the last eruption to 750 CE using layers of ash, with an uncertainty of about 250 years. Whether it belongs to the large explosive eruption is not known.',
    },
  },
  people: [
    {
      title: { de: 'Ein Ziel für Bergsteiger', en: 'A goal for mountaineers' },
      text: {
        de: 'Der höchste Vulkan der Erde lockt Bergsteiger an. Die übliche Route führt von der chilenischen Seite über Lager auf rund 5.260 m und 5.830 m zum Gipfel.',
        en: 'The highest volcano on Earth attracts mountaineers. The usual route leads from the Chilean side via camps at about 5,260 m and 5,830 m to the summit.',
      },
    },
    {
      title: { de: 'Ein Labor für den Mars', en: 'A laboratory for Mars' },
      text: {
        de: 'Kälte, Trockenheit, Wind und starke UV-Strahlung machen den Berg dem Mars ähnlicher als die meisten Orte der Erde. Forscher untersuchen hier, welche Mikroben in den Seen, im Dauerfrostboden und an den Gasaustritten überleben.',
        en: 'Cold, dryness, wind and strong UV radiation make the mountain more like Mars than most places on Earth. Researchers study which microbes survive in its lakes, in the permafrost and at its gas vents.',
      },
    },
    {
      title: { de: 'Ein Berg auf der Grenze', en: 'A mountain on the border' },
      text: {
        de: 'Über den Gipfel läuft die Grenze zwischen Chile und Argentinien. Wer von Chile aus in solche Grenzgebiete aufbricht, braucht eine Genehmigung der chilenischen Grenzbehörde DIFROL.',
        en: 'The border between Chile and Argentina runs across the summit. Anyone setting out from Chile into such border areas needs a permit from DIFROL, the Chilean border authority.',
      },
    },
  ],
  today: {
    asOf: '2026-12-21',
    paragraphs: [
      {
        de: 'Am Ojos del Salado ist seit langer Zeit kein Ausbruch belegt. Aus Spalten im Gipfelgebiet steigen aber ständig Dampf und vulkanische Gase auf. Ein kleiner See auf 6.480 m wird von der Wärme des Vulkans geheizt.',
        en: 'No eruption of Ojos del Salado has been recorded for a long time. But steam and volcanic gases constantly rise from vents in the summit area. A small lake at 6,480 m is warmed by the heat of the volcano.',
      },
      {
        de: 'Am 14. November 1993 sahen Beobachter drei Stunden lang eine graue Säule aus Dampf und Gasen über dem Berg, zwei Tage später noch einmal schwächer. Ob das ein kleiner Ausbruch war, ist nicht bestätigt.',
        en: 'On 14 November 1993 observers saw a grey column of steam and gases above the mountain for three hours, and a weaker one two days later. Whether this was a small eruption has not been confirmed.',
      },
      {
        de: 'Für die Vulkane Chiles ist der Geologische Dienst SERNAGEOMIN zuständig. Er veröffentlicht Berichte und Warnungen zu ihrem Zustand.',
        en: 'The geological survey SERNAGEOMIN is responsible for Chile’s volcanoes. It publishes reports and warnings on their state.',
      },
    ],
    monitoring: {
      label: {
        de: 'SERNAGEOMIN – Servicio Nacional de Geología y Minería (Chile)',
        en: 'SERNAGEOMIN – National Geology and Mining Service (Chile)',
      },
      url: 'https://www.sernageomin.cl/',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Der Vulkan liegt rund 20 km südlich der Straße, die über den Paso de San Francisco von Chile nach Argentinien führt. Die Gegend ist sehr abgelegen.',
        en: 'The volcano lies about 20 km south of the road that crosses the Paso de San Francisco from Chile to Argentina. The area is very remote.',
      },
    },
    {
      title: { de: 'Genehmigung', en: 'Permit' },
      text: {
        de: 'Für Expeditionen im chilenischen Grenzgebiet verlangt die Grenzbehörde DIFROL eine Genehmigung, die man vorab im Internet beantragt.',
        en: 'For expeditions in the Chilean border zone, the border authority DIFROL requires a permit, which must be applied for online in advance.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Die Luft ist dünn, kalt und sehr trocken, der Wind oft stark und die UV-Strahlung hoch. Wer aufsteigen will, braucht Erfahrung im Hochgebirge und Zeit, sich an die Höhe zu gewöhnen.',
        en: 'The air is thin, cold and very dry, the wind is often strong and the UV radiation high. Anyone who wants to climb needs experience in high mountains and time to get used to the altitude.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Fast ohne Eis', en: 'Almost without ice' },
      text: {
        de: 'Der Ojos del Salado ist der höchste Berg der Erde ohne nennenswerte Eisdecke. Gletscher könnten sich hier erst knapp über dem Gipfel bilden, so trocken ist die Luft.',
        en: 'Ojos del Salado is the highest mountain on Earth without a significant ice cover. The air is so dry that glaciers could only form just above the summit.',
      },
    },
    {
      title: { de: 'Ein warmer See in eisiger Höhe', en: 'A warm lake at an icy height' },
      text: {
        de: 'Auf 6.480 m liegt ein See, den die Wärme des Vulkans heizt. In seinem Schlamm leben viele Arten von Mikroben, darunter solche, die Kälte lieben.',
        en: 'At 6,480 m lies a lake warmed by the heat of the volcano. Many kinds of microbes live in its mud, including some that thrive in the cold.',
      },
    },
    {
      title: { de: 'Zwei Höhen', en: 'Two heights' },
      text: {
        de: 'Wie hoch der Gipfel genau ist, hängt von der Messung ab: Das Global Volcanism Program nennt 6.879 m, eine Studie von 2019 6.893 m.',
        en: 'Exactly how high the summit is depends on the survey: the Global Volcanism Program gives 6,879 m, a 2019 study 6,893 m.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen Ketten von Vulkanen, wie hier am Westrand Südamerikas.',
        en: 'When one plate sinks beneath another, this is called subduction. Chains of volcanoes form above such zones, as here on the western edge of South America.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist eine Caldera?', en: 'What is a caldera?' },
      text: {
        de: 'Leert sich eine Magmakammer bei einem großen Ausbruch, sackt der Boden darüber ein. Es entsteht ein weiter Kessel, eine Caldera. Unter dem Ojos del Salado liegt eine, die fast ganz verschüttet ist.',
        en: 'When a magma chamber empties in a large eruption, the ground above it sinks. A wide basin forms, called a caldera. There is one beneath Ojos del Salado, almost completely buried.',
      },
      topic: { de: 'Vulkantypen', en: 'Volcano types' },
    },
    {
      section: 'today',
      title: { de: 'Schlafend oder erloschen?', en: 'Dormant or extinct?' },
      text: {
        de: 'Ein Vulkan, der seit Jahrhunderten ruht, aber noch Gase ausstößt, gilt als schlafend, nicht als erloschen. Die warmen Gase zeigen, dass es in der Tiefe noch heiß ist.',
        en: 'A volcano that has been quiet for centuries but still gives off gases is considered dormant, not extinct. The warm gases show that it is still hot deep down.',
      },
      topic: { de: 'Vulkanaktivität', en: 'Volcanic activity' },
    },
  ],
  sources: [
    {
      title: { de: 'Nevados Ojos del Salado (355130)', en: 'Nevados Ojos del Salado (355130)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=355130',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Report on Nevados Ojos del Salado (Chile-Argentina) – November 1993',
        en: 'Report on Nevados Ojos del Salado (Chile-Argentina) – November 1993',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 18:11, 1993',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 18:11, 1993',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN199311-355130',
    },
    {
      title: {
        de: 'Shallow ground temperature measurements on the highest volcano on Earth, Mt. Ojos del Salado, Arid Andes, Chile',
        en: 'Shallow ground temperature measurements on the highest volcano on Earth, Mt. Ojos del Salado, Arid Andes, Chile',
      },
      publisher: {
        de: 'Nagy, B., Ignéczi, Á., Kovács, J., Szalai, Z. und Mari, L., Permafrost and Periglacial Processes 30, S. 3–18, 2019',
        en: 'Nagy, B., Ignéczi, Á., Kovács, J., Szalai, Z. and Mari, L., Permafrost and Periglacial Processes 30, pp. 3–18, 2019',
      },
      url: 'https://doi.org/10.1002/ppp.1989',
    },
    {
      title: {
        de: 'Cold, Dry, Windy, and UV Irradiated: Surveying Mars-Relevant Conditions in Ojos del Salado Volcano (Andes Mountains, Chile)',
        en: 'Cold, Dry, Windy, and UV Irradiated: Surveying Mars-Relevant Conditions in Ojos del Salado Volcano (Andes Mountains, Chile)',
      },
      publisher: {
        de: 'Kereszturi, A., Aszalós, J. M., Heiling, Z. u. a., Astrobiology 20 (6), S. 677–683, 2020',
        en: 'Kereszturi, A., Aszalós, J. M., Heiling, Z. et al., Astrobiology 20 (6), pp. 677–683, 2020',
      },
      url: 'https://doi.org/10.1089/ast.2019.2165',
    },
    {
      title: {
        de: 'Seismicity of the Earth 1900–2007, Nazca Plate and South America',
        en: 'Seismicity of the Earth 1900–2007, Nazca Plate and South America',
      },
      publisher: {
        de: 'Rhea, S., Tarr, A. C., Hayes, G. u. a., U.S. Geological Survey Open-File Report 2010-1083-E, 2010',
        en: 'Rhea, S., Tarr, A. C., Hayes, G. et al., U.S. Geological Survey Open-File Report 2010-1083-E, 2010',
      },
      url: 'https://doi.org/10.3133/ofr20101083E',
    },
    {
      title: {
        de: 'Autorización de expediciones a cumbres frecuentes en Chile',
        en: 'Autorización de expediciones a cumbres frecuentes en Chile',
      },
      publisher: {
        de: 'ChileAtiende, Regierung von Chile (Dirección Nacional de Fronteras y Límites del Estado, DIFROL)',
        en: 'ChileAtiende, Government of Chile (Dirección Nacional de Fronteras y Límites del Estado, DIFROL)',
      },
      url: 'https://www.chileatiende.gob.cl/fichas/32170',
    },
    OJOS_DEL_SALADO_IMAGE_SOURCE,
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
  lastChecked: '2026-12-21',
};
