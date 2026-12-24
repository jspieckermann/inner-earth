import { RAINIER_IMAGE, RAINIER_IMAGE_SOURCE } from './rainier-image';
import { RAINIER_MAP_GEO } from './rainier-map';
import { cascadesMap } from './cascades-plate-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Mount Rainier. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026,
 * geprüft von mr-blue am 19.12.2026.
 *
 * Strittig oder uneinheitlich belegt:
 * - Letzter Ausbruch: Die Vulkandaten (GVP) nennen 1450 (± 100 Jahre, ohne benannte Ablagerung); der USGS nennt als
 *   letzten Ausbruch mit frischem Magma einen vor rund 1.000 Jahren. Die Zeitleiste nennt beides.
 * - Zahl der Gletscher: NPS 28 große Gletscher, USGS Fact Sheet 2008 „25 Gletscher“ → NPS.
 * - Zeit bis Orting: Fact Sheet 2008 „40 Minuten“, USGS 2024 (Modell D-CLAW) „50 Minuten“ → 2024.
 * - Menschen in Lahar-Gefahrenzonen: rund 80.000 (Stand 2008), neuere Zahl nicht gefunden.
 * - Berichte über Ausbrüche im 19. Jahrhundert (zuletzt 1894): nicht bestätigt, deshalb nicht in der Zeitleiste.
 */
export const RAINIER: VolcanoDetailContent = {
  id: 'rainier',
  image: {
    ...RAINIER_IMAGE,
    alt: {
      de: 'Der schneebedeckte Mount Rainier ragt hinter der Stadt Tacoma auf; im Vordergrund Wasser, Häuser und Hochhäuser zwischen Bäumen',
      en: 'Snow-covered Mount Rainier towers behind the city of Tacoma; water, houses and tall buildings among trees in the foreground',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Juan-de-Fuca-Platte unter die Nordamerikanische Platte abtaucht',
    en: 'Above the zone where the Juan de Fuca Plate sinks beneath the North American Plate',
  },
  essentials: [
    {
      de: 'Mount Rainier ist mit 4.392 m der höchste Berg der Kaskadenkette.',
      en: 'At 4,392 m, Mount Rainier is the highest peak of the Cascade Range.',
    },
    {
      de: 'Er trägt so viel Gletschereis wie alle anderen Vulkane der Kaskaden zusammen.',
      en: 'It carries as much glacier ice as all the other Cascade volcanoes combined.',
    },
    {
      de: 'Seine größte Gefahr sind Lahare: Schlammströme aus Wasser, Gestein und Eis, die weit in die Täler rasen.',
      en: 'Its greatest hazard is lahars: mudflows of water, rock and ice that race far down the valleys.',
    },
    {
      de: 'Vor rund 5.600 Jahren stürzte sein Gipfel ein. Der Schlammstrom erreichte den Puget Sound, wo heute Tacoma liegt.',
      en: 'About 5,600 years ago its summit collapsed. The mudflow reached Puget Sound, where Tacoma lies today.',
    },
    {
      de: 'Zehntausende Menschen leben in Tälern, die frühere Lahare erreicht haben.',
      en: 'Tens of thousands of people live in valleys that earlier lahars have reached.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Vor der Küste zwischen Nordkalifornien und Vancouver Island taucht die Juan-de-Fuca-Platte unter die Nordamerikanische Platte ab, um rund 4 cm im Jahr. Das abtauchende Gestein bringt Wasser in die Tiefe. Dort lässt es das heiße Gestein darüber teilweise schmelzen, und Magma steigt auf. So entstand die Kette der Kaskadenvulkane.',
        en: 'Off the coast between northern California and Vancouver Island, the Juan de Fuca Plate sinks beneath the North American Plate by about 4 cm a year. The sinking rock carries water down into the depths. There it makes the hot rock above partly melt, and magma rises. This created the chain of Cascade volcanoes.',
      },
      {
        de: 'Mount Rainier wächst seit rund 500.000 Jahren, auf den Resten eines noch älteren Vulkans. Lava und Asche haben ihn Schicht für Schicht aufgebaut. Gletscher haben ihn in dieser Zeit immer wieder abgetragen.',
        en: 'Mount Rainier has been growing for about 500,000 years, on the remains of an even older volcano. Lava and ash built it up layer by layer. Over that time glaciers have worn it down again and again.',
      },
      {
        de: 'Im Inneren des Bergs zirkuliert heißes, saures Wasser. Es hat Teile des Gesteins zu weichem Ton zersetzt. Das macht die Flanken instabil – und ist der Grund, warum Mount Rainier auch ohne Ausbruch gefährlich sein kann.',
        en: 'Hot, acidic water circulates inside the mountain. It has turned parts of the rock into soft clay. This makes the flanks unstable – and is the reason why Mount Rainier can be dangerous even without an eruption.',
      },
    ],
    map: cascadesMap(RAINIER_MAP_GEO, 'rainier', {
      de: 'Vor der Küste taucht die Juan-de-Fuca-Platte nach Osten unter die Nordamerikanische Platte ab (Linie mit Zacken). Rund 250 bis 300 km weiter östlich liegt über der abtauchenden Platte die Kette der Kaskadenvulkane mit Mount Rainier und seinem Nachbarn Mount St. Helens.',
      en: 'Off the coast the Juan de Fuca Plate sinks eastwards beneath the North American Plate (line with teeth). Some 250 to 300 km further east, above the sinking plate, lies the chain of Cascade volcanoes with Mount Rainier and its neighbour Mount St. Helens.',
    }),
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch Mount Rainier von West nach Ost',
      en: 'Cross-section through Mount Rainier from west to east',
    },
    sides: {
      west: { de: 'West · Puyallup-Tal', en: 'West · Puyallup valley' },
      east: { de: 'Ost · White River', en: 'East · White River' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Tief unter dem Berg liegt Magma. Seine Wärme treibt ein System aus heißem Wasser und Dampf an. Es hat unter dem Gipfeleis ein Gewirr aus Dampfhöhlen ausgeschmolzen.',
          en: 'Magma lies deep beneath the mountain. Its heat drives a system of hot water and steam. It has melted a maze of steam caves beneath the summit ice.',
        },
      },
      conduit: {
        text: {
          de: 'Durch den Schlot stieg nach dem USGS zuletzt vor rund 1.000 Jahren frisches Magma bis an die Oberfläche.',
          en: 'According to the USGS, fresh magma last rose through the conduit to the surface about 1,000 years ago.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit craters' },
        text: {
          de: 'Auf dem Gipfel liegen zwei Krater, die sich überschneiden. Sie sind mit Eis gefüllt. Der heutige Gipfelkegel wuchs erst nach dem Einsturz vor 5.600 Jahren.',
          en: 'Two overlapping craters lie on the summit. They are filled with ice. Today’s summit cone only grew after the collapse 5,600 years ago.',
        },
      },
      layers: {
        text: {
          de: 'Der Berg wuchs in rund 500.000 Jahren aus vielen Lagen von Lava und Asche. Heißes, saures Wasser hat Teile davon zu weichem Ton zersetzt. Solche Flanken können abrutschen.',
          en: 'The mountain grew over about 500,000 years from many layers of lava and ash. Hot, acidic water has turned parts of it into soft clay. Such flanks can slide away.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'glacier',
          label: { de: 'Gletscher', en: 'Glaciers' },
          text: {
            de: '28 große Gletscher und viele Eisfelder bedecken rund 78 km² des Bergs. Der größte ist der Emmons-Gletscher. Schmilzt ein Ausbruch Schnee und Eis, entstehen Schlammströme. Seit Ende des 19. Jahrhunderts schrumpfen die Gletscher nach und nach.',
            en: '28 major glaciers and many ice fields cover about 78 km² of the mountain. The largest is the Emmons Glacier. When an eruption melts snow and ice, mudflows form. Since the late 19th century the glaciers have been shrinking little by little.',
          },
          shape: {
            d: 'M330 206L360 180L410 118L440 78L456 64L470 78L480 82L490 78L504 64L520 78L550 118L600 180L630 206L600 173L550 110L520 70L504 55L490 70L480 74L470 70L456 55L440 70L410 110L360 173Z',
            material: 'ice',
          },
          marker: [384, 140],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'lahars',
          label: { de: 'Ablagerungen von Laharen', en: 'Lahar deposits' },
          text: {
            de: 'In den Tälern liegen die Ablagerungen früherer Schlammströme. Im Westen füllte der Electron-Lahar vor rund 500 Jahren das Puyallup-Tal bis zu 6 m hoch; darauf steht heute die Stadt Orting. Im Osten floss vor 5.600 Jahren der Osceola-Schlammstrom das Tal des White River hinab.',
            en: 'The deposits of earlier mudflows lie in the valleys. In the west, the Electron lahar filled the Puyallup valley up to 6 m deep about 500 years ago; the town of Orting stands on it today. In the east, the Osceola mudflow ran down the White River valley 5,600 years ago.',
          },
          shape: {
            d: 'M0 300L120 292L200 274L192 268L110 283L0 290Z M960 300L840 292L760 274L768 268L850 283L960 290Z',
            material: 'strata',
          },
          marker: [96, 270],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -500000,
      approximate: true,
      text: {
        de: 'Der heutige Vulkan beginnt zu wachsen, auf den Resten eines älteren Vulkans.',
        en: 'Today’s volcano begins to grow on the remains of an older volcano.',
      },
    },
    {
      from: -3600,
      approximate: true,
      text: {
        de: 'Ein Ausbruch lässt den geschwächten Gipfel einstürzen. Der Osceola-Schlammstrom erreicht den Puget Sound.',
        en: 'An eruption makes the weakened summit collapse. The Osceola mudflow reaches Puget Sound.',
      },
    },
    {
      from: -250,
      approximate: true,
      text: {
        de: 'Der größte Ascheausbruch des Mount Rainier seit der letzten Eiszeit. Danach wächst der Gipfel zu seiner heutigen Form und Höhe.',
        en: 'Mount Rainier’s largest ash eruption since the last ice age. Afterwards the summit grows to its present shape and height.',
      },
    },
    {
      from: 440,
      approximate: true,
      text: {
        de: 'Kleine Ausbrüche mit frischem Magma, aber ohne Lavaströme.',
        en: 'Small eruptions of fresh magma, but without lava flows.',
      },
    },
    {
      from: 900,
      approximate: true,
      text: {
        de: 'Schlammströme fließen den White River hinab bis nach Auburn. Vermutlich schmolzen glühende Lawinen dafür Schnee und Eis.',
        en: 'Mudflows run down the White River as far as Auburn. Glowing avalanches probably melted snow and ice to form them.',
      },
    },
    {
      from: 1450,
      approximate: true,
      text: {
        de: 'Letzter bestätigter Ausbruch nach dem GVP, datiert auf 1450 ± 100 Jahre. Der USGS nennt als letzten Ausbruch mit frischem Magma einen vor rund 1.000 Jahren. Etwa in dieser Zeit, vor rund 500 Jahren, rutscht Gestein von der Westflanke ab: Der Electron-Lahar begräbt das Puyallup-Tal. Ob ein Ausbruch ihn auslöste, ist nicht bekannt.',
        en: 'Most recent confirmed eruption according to the GVP, dated to 1450 ± 100 years. The USGS gives about 1,000 years ago as the last eruption of fresh magma. Around this time, about 500 years ago, rock slides off the west flank: the Electron lahar buries the Puyallup valley. Whether an eruption triggered it is not known.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Osceola-Schlammstrom', en: 'The Osceola mudflow' },
    paragraphs: [
      {
        de: 'Vor rund 5.600 Jahren war Mount Rainier höher als heute. Heißes, saures Wasser hatte das Gestein im Gipfel über lange Zeit zu weichem Ton zersetzt. Dann brach der Vulkan aus – und die geschwächte Nordostflanke stürzte samt Gipfel ein.',
        en: 'About 5,600 years ago Mount Rainier was higher than it is today. Over a long time, hot, acidic water had turned the rock in the summit into soft clay. Then the volcano erupted – and the weakened north-east flank collapsed, taking the summit with it.',
      },
      {
        de: 'Das nasse Gestein wurde zu einem riesigen Schlammstrom von rund 4 km³. Er schwappte über Bergrücken und raste das Tal des White River hinab, 80 bis 150 m hoch. 70 bis 100 km vom Vulkan entfernt breitete er sich über 210 km² des Tieflands aus. Dann floss er in den Puget Sound, bis dorthin, wo heute Tacoma und Kent liegen.',
        en: 'The wet rock became a huge mudflow of about 4 km³. It surged over ridges and raced down the White River valley, 80 to 150 m deep. 70 to 100 km from the volcano it spread out over 210 km² of lowland. Then it flowed into Puget Sound, as far as where Tacoma and Kent lie today.',
      },
      {
        de: 'Am Gipfel blieb ein Krater zurück, der nach Nordosten offen war – ähnlich wie am Mount St. Helens nach 1980. Spätere Ausbrüche füllten ihn wieder auf. Der White River suchte sich einen neuen Lauf, und der Schlamm füllte einen großen Teil eines Meeresarms auf.',
        en: 'At the summit a crater remained that was open to the north-east – similar to Mount St. Helens after 1980. Later eruptions filled it in again. The White River found a new course, and the mud filled in a large part of an arm of the sea.',
      },
    ],
    note: {
      de: 'Woher weiß man das? Die Ablagerungen des Schlammstroms liegen noch heute in vielen Tälern. Ihr Alter bestimmen Fachleute an Holz, das darin oder daneben eingeschlossen ist.',
      en: 'How do we know? The mudflow’s deposits still lie in many valleys today. Scientists date them using wood that is trapped in or next to them.',
    },
  },
  people: [
    {
      title: { de: 'Wohnen auf altem Schlamm', en: 'Living on old mud' },
      text: {
        de: 'Der flache Talboden bei Orting besteht aus den Ablagerungen des Electron-Lahars. 2008 schätzte der USGS, dass rund 80.000 Menschen in den Gefahrenzonen der Lahare wohnen.',
        en: 'The flat valley floor near Orting is made of the deposits of the Electron lahar. In 2008 the USGS estimated that about 80,000 people live in the lahar hazard zones.',
      },
    },
    {
      title: { de: 'Die größte Lahar-Übung der Welt', en: 'The world’s largest lahar drill' },
      text: {
        de: 'Ein Warnsystem überwacht die Täler im Westen. Ein großer Lahar könnte Orting in rund 50 Minuten erreichen. Am 21. März 2024 übten über 45.000 Schülerinnen und Schüler, sich in Sicherheit zu bringen.',
        en: 'A warning system monitors the valleys in the west. A large lahar could reach Orting in about 50 minutes. On 21 March 2024 more than 45,000 students practised getting to safety.',
      },
    },
    {
      title: { de: 'Ein früher Nationalpark', en: 'An early national park' },
      text: {
        de: 'Seit 1899 ist der Berg ein Nationalpark, der fünftälteste der USA. Jedes Jahr kommen fast zwei Millionen Besucher.',
        en: 'The mountain has been a national park since 1899, the fifth oldest in the USA. Almost two million visitors come every year.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Mount Rainier bricht zurzeit nicht aus. Das Kaskaden-Vulkanobservatorium des USGS (CVO) und das Pacific Northwest Seismic Network überwachen ihn mit Seismometern, GPS-Stationen und Messstellen für heißes Wasser und Gas.',
        en: 'Mount Rainier is not erupting at present. The USGS Cascades Volcano Observatory (CVO) and the Pacific Northwest Seismic Network monitor it with seismometers, GPS stations and stations that measure hot water and gas.',
      },
      {
        de: 'Ab dem 8. Juli 2025 zeichneten die Geräte den größten Erdbebenschwarm auf, der je an diesem Vulkan gemessen wurde: Bis zum 25. August waren es rund 1.350 sehr kleine Beben, das stärkste mit Stärke 2,4. Nach dem USGS gab es keinen Hinweis auf eine Gefahr.',
        en: 'From 8 July 2025 the instruments recorded the largest earthquake swarm ever measured at this volcano: by 25 August there had been about 1,350 very small quakes, the strongest of magnitude 2.4. According to the USGS there was no sign of danger.',
      },
      {
        de: 'Die größte Gefahr bleiben Lahare. Sie können auch ohne Ausbruch entstehen, wenn zersetztes Gestein abrutscht. Wann das nächste Mal etwas geschieht, kann niemand vorhersagen. Aktuelle Hinweise gibt das CVO.',
        en: 'Lahars remain the greatest hazard. They can form even without an eruption when weakened rock slides away. No one can predict when something will happen next. The CVO provides current information.',
      },
    ],
    monitoring: {
      label: {
        de: 'USGS Cascades Volcano Observatory – Mount Rainier',
        en: 'USGS Cascades Volcano Observatory – Mount Rainier',
      },
      url: 'https://www.usgs.gov/volcanoes/mount-rainier',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Mit dem Auto in den Mount-Rainier-Nationalpark, etwa nach Paradise auf der Südseite oder nach Sunrise im Nordosten. Sunrise steht auf einem alten Lavastrom des Vulkans.',
        en: 'By car into Mount Rainier National Park, for example to Paradise on the south side or to Sunrise in the north-east. Sunrise stands on an old lava flow of the volcano.',
      },
    },
    {
      title: { de: 'Wandern und Bergsteigen', en: 'Hiking and climbing' },
      text: {
        de: 'Der Wonderland Trail führt in rund 150 km einmal um den Berg. Jedes Jahr erreichen Tausende den Gipfel. Dafür braucht man eine Genehmigung, sehr gute Kondition und Erfahrung mit Seil und Gletschern.',
        en: 'The Wonderland Trail circles the mountain in about 150 km. Every year thousands reach the summit. This needs a permit, excellent fitness and experience with ropes and glaciers.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Hochsommer bis Frühherbst. Der Wonderland Trail ist meist erst ab Mitte Juli bis in den Oktober weitgehend schneefrei.',
        en: 'High summer to early autumn. The Wonderland Trail is usually mostly free of snow only from mid-July into October.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Im Sommer und Herbst können Schmelzwasser und Starkregen in den Tälern des Parks Schutt mitreißen. Wer am Fluss eine Warnung erhält, geht sofort auf höheres Gelände.',
        en: 'In summer and autumn meltwater and heavy rain can sweep debris down the park’s valleys. Anyone near a river who receives a warning should move to higher ground at once.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Höhlen unter dem Gipfeleis', en: 'Caves beneath the summit ice' },
      text: {
        de: 'Die Wärme aus dem Berg hat unter dem Eis der Gipfelkrater ein Gewirr aus Dampfhöhlen ausgeschmolzen.',
        en: 'Heat from the mountain has melted a maze of steam caves beneath the ice of the summit craters.',
      },
    },
    {
      title: { de: 'Ein Ausbruch, der keiner war', en: 'An eruption that wasn’t' },
      text: {
        de: 'Im Winter 1894 berichteten Zeitungen in Seattle von Dampf und „schwarzem Rauch“ am Gipfel. Ein Foto vom 29. Dezember aus Tacoma zeigt aber nichts, und Ablagerungen wurden nie gefunden.',
        en: 'In the winter of 1894 Seattle newspapers reported steam and “black smoke” at the summit. But a photo taken from Tacoma on 29 December shows nothing, and no deposits have ever been found.',
      },
    },
    {
      title: { de: 'Eis bis tief ins Tal', en: 'Ice reaching far down' },
      text: {
        de: 'Der Carbon-Gletscher reicht bis auf rund 1.100 m hinab – tiefer als jeder andere Gletscher der USA ohne Alaska.',
        en: 'The Carbon Glacier reaches down to about 1,100 m – lower than any other glacier in the contiguous United States.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Das Gestein bringt Wasser in die Tiefe, und dort schmilzt der Erdmantel leichter. Die Kaskadenvulkane sind ein Beispiel dafür.',
        en: 'When one plate sinks beneath another, this is called subduction. The rock carries water down into the depths, where it helps the mantle melt. The Cascade volcanoes are one example.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Schichtvulkan', en: 'Stratovolcano' },
      text: {
        de: 'Ein Schichtvulkan wächst aus abwechselnden Lagen von Lava und Asche zu einem steilen Kegel. Hohe Schichtvulkane wie Mount Rainier tragen oft Gletscher – das macht sie bei Ausbrüchen besonders gefährlich.',
        en: 'A stratovolcano grows into a steep cone from alternating layers of lava and ash. High stratovolcanoes like Mount Rainier often carry glaciers – which makes them especially dangerous in eruptions.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Was ist ein Lahar?', en: 'What is a lahar?' },
      text: {
        de: 'Ein Lahar ist ein Schlammstrom aus Wasser und vulkanischem Gestein. Er fließt wie nasser Beton, oft schneller als ein Mensch laufen kann, und reißt alles mit. Lahare können noch weit entfernt vom Vulkan Städte treffen.',
        en: 'A lahar is a mudflow of water and volcanic rock. It flows like wet concrete, often faster than a person can run, and sweeps everything away. Lahars can hit towns far away from the volcano.',
      },
      topic: { de: 'Vulkanische Gefahren', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Rainier (321030)', en: 'Rainier (321030)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=321030',
      role: 'volcano-data',
    },
    {
      title: { de: 'Mount Rainier', en: 'Mount Rainier' },
      publisher: {
        de: 'U.S. Geological Survey, Cascades Volcano Observatory',
        en: 'U.S. Geological Survey, Cascades Volcano Observatory',
      },
      url: 'https://www.usgs.gov/volcanoes/mount-rainier',
    },
    {
      title: { de: 'Eruption History of Mount Rainier', en: 'Eruption History of Mount Rainier' },
      publisher: {
        de: 'U.S. Geological Survey, Cascades Volcano Observatory',
        en: 'U.S. Geological Survey, Cascades Volcano Observatory',
      },
      url: 'https://www.usgs.gov/volcanoes/mount-rainier/science/eruption-history-mount-rainier',
    },
    {
      title: {
        de: 'Holocene or Post-Glacial Eruptions of Mount Rainier',
        en: 'Holocene or Post-Glacial Eruptions of Mount Rainier',
      },
      publisher: {
        de: 'U.S. Geological Survey, Cascades Volcano Observatory',
        en: 'U.S. Geological Survey, Cascades Volcano Observatory',
      },
      url: 'https://www.usgs.gov/volcanoes/mount-rainier/science/holocene-or-post-glacial-eruptions-mount-rainier',
    },
    {
      title: {
        de: 'Mount Rainier – Living Safely With a Volcano in Your Backyard (Fact Sheet 2008-3062)',
        en: 'Mount Rainier – Living Safely With a Volcano in Your Backyard (Fact Sheet 2008-3062)',
      },
      publisher: {
        de: 'Driedger, C. L. und Scott, W. E., U.S. Geological Survey, 2008',
        en: 'Driedger, C. L. and Scott, W. E., U.S. Geological Survey, 2008',
      },
      url: 'https://pubs.usgs.gov/fs/2008/3062/',
    },
    {
      title: {
        de: 'Monitoring stations detect small magnitude earthquakes at Mount Rainier during July and August 2025',
        en: 'Monitoring stations detect small magnitude earthquakes at Mount Rainier during July and August 2025',
      },
      publisher: {
        de: 'U.S. Geological Survey, Cascades Volcano Observatory',
        en: 'U.S. Geological Survey, Cascades Volcano Observatory',
      },
      url: 'https://www.usgs.gov/observatories/cvo/news/monitoring-stations-detect-small-magnitude-earthquakes-mount-rainier',
    },
    {
      title: {
        de: 'Preparing for volcano hazards: Where is the world’s largest lahar evacuation drill held?',
        en: 'Preparing for volcano hazards: Where is the world’s largest lahar evacuation drill held?',
      },
      publisher: { de: 'U.S. Geological Survey, 2024', en: 'U.S. Geological Survey, 2024' },
      url: 'https://www.usgs.gov/news/featured-story/preparing-volcano-hazards-where-worlds-largest-lahar-evacuation-drill-held',
    },
    {
      title: { de: 'Cascadia Subduction Zone', en: 'Cascadia Subduction Zone' },
      publisher: {
        de: 'Pacific Northwest Seismic Network',
        en: 'Pacific Northwest Seismic Network',
      },
      url: 'https://pnsn.org/education/pnw-earthquakes/sources/cascadia',
    },
    {
      title: { de: 'Glaciers', en: 'Glaciers' },
      publisher: {
        de: 'National Park Service, Mount Rainier National Park',
        en: 'National Park Service, Mount Rainier National Park',
      },
      url: 'https://www.nps.gov/mora/learn/nature/glaciers.htm',
    },
    {
      title: { de: 'Climbing', en: 'Climbing' },
      publisher: {
        de: 'National Park Service, Mount Rainier National Park',
        en: 'National Park Service, Mount Rainier National Park',
      },
      url: 'https://www.nps.gov/mora/planyourvisit/climbing.htm',
    },
    {
      title: { de: 'The Wonderland Trail', en: 'The Wonderland Trail' },
      publisher: {
        de: 'National Park Service, Mount Rainier National Park',
        en: 'National Park Service, Mount Rainier National Park',
      },
      url: 'https://www.nps.gov/mora/planyourvisit/the-wonderland-trail.htm',
    },
    {
      title: { de: 'America’s Fifth Park', en: 'America’s Fifth Park' },
      publisher: {
        de: 'National Park Service, Mount Rainier National Park',
        en: 'National Park Service, Mount Rainier National Park',
      },
      url: 'https://www.nps.gov/mora/learn/management/fifth-park.htm',
    },
    RAINIER_IMAGE_SOURCE,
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
