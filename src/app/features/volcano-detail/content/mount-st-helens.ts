import { MOUNT_ST_HELENS_IMAGE, MOUNT_ST_HELENS_IMAGE_SOURCE } from './mount-st-helens-image';
import { MOUNT_ST_HELENS_MAP_GEO } from './mount-st-helens-map';
import { cascadesMap } from './cascades-plate-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Gelände des Querschnitts von Süd (links) nach Nord (rechts): Profil der Vorlage `stratovolcano`, aber ohne die
 * Nordflanke, die 1980 abgerutscht ist. Der Südrand des Kraters bleibt der höchste Punkt; nach Norden fällt der
 * Kraterboden offen zum Tal ab. Die Vorlage hat keine Option für einen einseitig offenen Krater, deshalb ersetzt diese
 * Seite nur das Gelände; Magmakammer, Beschriftungen und Hinweis kommen weiter aus der Vorlage.
 */
const GROUND =
  'M0 300L120 292L220 272L300 240L360 200L410 150L436 118L448 110L458 116L470 140L482 160L500 166L540 168L580 166' +
  'L600 172L630 190L670 218L720 244L780 262L860 276L960 282V440H0Z';

/**
 * Detailseite Mount St. Helens. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026,
 * geprüft von mr-blue am 19.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb gerundet:
 * - Fläche der Verwüstung durch die seitliche Explosion: USGS-Seite 2023 und GVP rund 600 km², Fact Sheet 036-00
 *   230 Quadratmeilen (rund 600 km²); ältere Angaben „über 200 Quadratmeilen“ → „rund 600 km²“.
 * - Größe des Kraters: USGS 1,9 × 2,9 km, GVP 2 × 3,5 km → „rund 2 km breit und 3 km lang“.
 * - Gipfelhöhe vorher/nachher: Fact Sheet 036-00 9.677 ft → 8.363 ft (2.950 m → 2.549 m), GVP „oberste 400 m“.
 * - Beginn der Kalama-Zeit: USGS 1479, GVP 1480 → 1479 nach USGS.
 * - Ausbruch Yn (Smith-Creek-Zeit): USGS „3,5 bis 3,3 ka“ → „um 1500 v. Chr.“ (gerundet).
 * - Die Querschnittform weicht von der Vorlage ab (Gelände ohne Nordflanke, siehe GROUND).
 */
export const MOUNT_ST_HELENS: VolcanoDetailContent = {
  id: 'mount-st-helens',
  image: {
    ...MOUNT_ST_HELENS_IMAGE,
    alt: {
      de: 'Luftbild von Norden in den Krater des Mount St. Helens: Hohe graue Kraterwände umschließen einen dunklen, dampfenden Lavadom, links und rechts davon schmutziges Gletschereis; im Hintergrund Wälder und ein See',
      en: 'Aerial view from the north into the crater of Mount St. Helens: high grey crater walls surround a dark, steaming lava dome, with dirty glacier ice to its left and right; forests and a lake in the background',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Juan-de-Fuca-Platte unter die Nordamerikanische Platte abtaucht',
    en: 'Above the zone where the Juan de Fuca Plate sinks beneath the North American Plate',
  },
  essentials: [
    {
      de: 'Mount St. Helens ist der aktivste Vulkan der Kaskadenkette im Nordwesten der USA.',
      en: 'Mount St. Helens is the most active volcano of the Cascade Range in the north-western USA.',
    },
    {
      de: 'Am 18. Mai 1980 rutschte seine Nordflanke ab – der größte Bergsturz, den Menschen je aufgezeichnet haben. Dann explodierte der Vulkan zur Seite.',
      en: 'On 18 May 1980 its north flank slid away – the largest landslide ever recorded. Then the volcano exploded sideways.',
    },
    {
      de: 'Die Explosion verwüstete rund 600 km² Wald. 57 Menschen starben.',
      en: 'The blast devastated about 600 km² of forest. 57 people died.',
    },
    {
      de: 'Seitdem ist der Gipfel rund 400 m niedriger, und ein riesiger Krater öffnet sich nach Norden.',
      en: 'Since then the summit has been about 400 m lower, and a huge crater opens to the north.',
    },
    {
      de: 'Von 1980 bis 1986 und von 2004 bis 2008 wuchsen im Krater Lavadome.',
      en: 'Lava domes grew in the crater from 1980 to 1986 and from 2004 to 2008.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Vor der Küste zwischen Nordkalifornien und Vancouver Island stoßen zwei Platten zusammen. Die Juan-de-Fuca-Platte bewegt sich um rund 4 cm im Jahr auf die Nordamerikanische Platte zu und taucht unter ihr ab. Die Grenze zwischen beiden ist rund 1.000 km lang.',
        en: 'Off the coast between northern California and Vancouver Island, two plates collide. The Juan de Fuca Plate moves towards the North American Plate by about 4 cm a year and sinks beneath it. The boundary between them is about 1,000 km long.',
      },
      {
        de: 'Das abtauchende Gestein enthält Wasser. In der Tiefe wird es frei und lässt das heiße Gestein darüber teilweise schmelzen. Das Magma steigt auf. So entstand weit im Landesinneren die Kette der Kaskadenvulkane, zu der auch Mount Rainier, Mount Adams und Mount Hood gehören.',
        en: 'The sinking rock contains water. At depth the water is released and makes the hot rock above it partly melt. The magma rises. This created the chain of Cascade volcanoes far inland, which also includes Mount Rainier, Mount Adams and Mount Hood.',
      },
      {
        de: 'Mount St. Helens ist für einen so großen Vulkan jung. Seine ersten Lavadome wuchsen vor rund 275.000 Jahren. Den Kegel, den die Menschen vor 1980 kannten, baute er größtenteils erst in den letzten 4.000 Jahren auf.',
        en: 'For such a large volcano, Mount St. Helens is young. Its first lava domes grew about 275,000 years ago. Most of the cone that people knew before 1980 was built only in the last 4,000 years.',
      },
    ],
    map: cascadesMap(MOUNT_ST_HELENS_MAP_GEO, 'mount-st-helens', {
      de: 'Vor der Küste taucht die Juan-de-Fuca-Platte nach Osten unter die Nordamerikanische Platte ab (Linie mit Zacken). Rund 250 bis 300 km weiter östlich liegt über der abtauchenden Platte die Kette der Kaskadenvulkane, von Mount Baker im Norden bis Mount Hood im Süden.',
      en: 'Off the coast the Juan de Fuca Plate sinks eastwards beneath the North American Plate (line with teeth). Some 250 to 300 km further east, above the sinking plate, lies the chain of Cascade volcanoes, from Mount Baker in the north to Mount Hood in the south.',
    }),
  },
  structure: {
    ...crossSectionFromTemplate('stratovolcano', {
      title: {
        de: 'Querschnitt durch Mount St. Helens von Süd nach Nord',
        en: 'Cross-section through Mount St. Helens from south to north',
      },
      sides: {
        west: { de: 'Süd', en: 'South' },
        east: { de: 'Nord · North Fork Toutle', en: 'North · North Fork Toutle' },
      },
      overrides: {
        magma: {
          text: {
            de: 'Unter dem Berg sammelt sich Magma in mehreren Kilometern Tiefe. Im Frühjahr 1980 drang ein Teil davon bis in den Berg vor und wölbte die Nordflanke um rund 140 m nach außen.',
            en: 'Magma collects several kilometres below the mountain. In spring 1980 some of it pushed up into the mountain and bulged the north flank outwards by about 140 m.',
          },
        },
        conduit: {
          text: {
            de: 'Durch den Schlot stieg von 2004 bis 2008 Magma auf, das fast schon fest war. Es wurde wie aus einer Tube in den Krater gedrückt.',
            en: 'From 2004 to 2008 magma that was almost solid rose through the conduit. It was squeezed into the crater like paste from a tube.',
          },
          shape: {
            d: 'M526 372C529 310 530 207 532 168L536 168C538 207 539 310 542 372Z',
            material: 'conduit',
          },
          marker: [534, 300],
        },
        crater: {
          label: { de: 'Nach Norden offener Krater', en: 'Crater open to the north' },
          text: {
            de: 'Bergsturz und Explosionen rissen 1980 den Gipfel weg. Zurück blieb ein hufeisenförmiger Krater, rund 2 km breit und 3 km lang. Nach Norden ist er offen. Der Gipfel liegt seitdem rund 400 m tiefer, auf 2.549 m.',
            en: 'In 1980 the landslide and explosions tore the summit away. What remained is a horseshoe-shaped crater about 2 km wide and 3 km long. It is open to the north. Since then the summit has been about 400 m lower, at 2,549 m.',
          },
          shape: {
            d: 'M448 110L458 116L470 140L482 160L500 166L540 168L580 166L600 172L600 182L580 176L540 178L500 176L482 170L470 150L458 126L448 120Z',
            material: 'lava',
          },
          marker: [604, 132],
        },
        layers: {
          text: {
            de: 'Der Kegel besteht aus Lagen von Lava und Asche und aus alten Lavadomen. Den größten Teil oberhalb von rund 1.800 m baute der Vulkan in den letzten 4.000 Jahren auf.',
            en: 'The cone is made of layers of lava and ash and of old lava domes. The volcano built most of the part above about 1,800 m in the last 4,000 years.',
          },
          shape: {
            d: 'M140 288L220 272L300 240L360 200L410 150L436 118L448 110L458 116L470 140L482 160L500 166L540 168L580 166L600 172L630 190L670 218L720 244L780 262L820 269C650 339 310 358 140 288Z',
            material: 'strata',
          },
          marker: [300, 266],
        },
      },
      extraParts: [
        {
          after: 'crater',
          part: {
            id: 'dome',
            label: { de: 'Lavadom', en: 'Lava dome' },
            text: {
              de: 'Zähe Lava quoll aus dem Schlot und türmte sich auf: von 1980 bis 1986 in Schüben, von 2004 bis 2008 ohne Pause. Der junge Dom schob sich durch den Gletscher, der im Krater gewachsen war. Beide Dome zusammen füllen nur rund ein Zehntel des Kraters.',
              en: 'Sticky lava squeezed out of the conduit and piled up: in spurts from 1980 to 1986, and without a break from 2004 to 2008. The young dome pushed through the glacier that had grown in the crater. Together the two domes fill only about a tenth of the crater.',
            },
            shape: {
              d: 'M494 167C504 150 518 140 534 138C552 140 566 150 576 167Z',
              material: 'lava',
            },
            marker: [535, 154],
          },
        },
        {
          after: 'layers',
          part: {
            id: 'avalanche',
            label: { de: 'Ablagerung des Bergsturzes', en: 'Landslide deposit' },
            text: {
              de: 'Am 18. Mai 1980 rasten rund 2,5 km³ Gestein bis zu 23 km weit ins Tal des North Fork Toutle River. Dort blieb eine hügelige Ablagerung liegen, im Schnitt rund 45 m dick. Die einzelnen Hügel heißen Hummocks.',
              en: 'On 18 May 1980 about 2.5 km³ of rock raced up to 23 km into the valley of the North Fork Toutle River. A hilly deposit was left there, on average about 45 m thick. The individual hills are called hummocks.',
            },
            shape: {
              d: 'M690 228L700 222L716 230L730 224L746 236L762 232L780 244L800 240L822 252L846 248L870 258L900 256L930 266L960 262L960 282L860 276L780 262L720 244Z',
              material: 'strata',
            },
            marker: [830, 262],
          },
        },
      ],
    }),
    ground: GROUND,
  },
  timeline: [
    {
      from: -275000,
      approximate: true,
      text: {
        de: 'Erste bekannte Ausbrüche: Westlich des heutigen Bergs wachsen Lavadome.',
        en: 'First known eruptions: lava domes grow west of today’s mountain.',
      },
    },
    {
      from: -1500,
      approximate: true,
      text: {
        de: 'Der größte bekannte Ausbruch des Vulkans, rund viermal so groß wie der von 1980. Seine Asche findet man bis 950 km entfernt.',
        en: 'The volcano’s largest known eruption, about four times larger than the one in 1980. Its ash has been found up to 950 km away.',
      },
    },
    {
      from: 1479,
      to: 1482,
      text: {
        de: 'Zwei große explosive Ausbrüche kurz nacheinander. Danach wächst der Berg in rund 240 Jahren um etwa 500 m.',
        en: 'Two large explosive eruptions in quick succession. Over the next 240 years or so the mountain grows by about 500 m.',
      },
    },
    {
      from: 1620,
      to: 1720,
      approximate: true,
      text: {
        de: 'Ein großer Lavadom wächst auf dem Gipfel und gibt dem Berg die ebenmäßige Kegelform, die er bis 1980 hat.',
        en: 'A large lava dome grows on the summit and gives the mountain the even cone shape it keeps until 1980.',
      },
    },
    {
      from: 1800,
      text: {
        de: 'Explosiver Ausbruch. 1801 fließt an der Nordflanke ein Lavastrom.',
        en: 'An explosive eruption. In 1801 a lava flow runs down the north flank.',
      },
    },
    {
      from: 1831,
      to: 1857,
      text: {
        de: 'Siedler beobachten immer wieder kleinere Ausbrüche. An der Nordflanke wächst der Goat-Rocks-Dom.',
        en: 'Settlers repeatedly watch smaller eruptions. The Goat Rocks dome grows on the north flank.',
      },
    },
    {
      from: 1980,
      text: {
        de: 'Am 18. Mai rutscht die Nordflanke ab, der Vulkan explodiert zur Seite. 57 Menschen sterben. Sichtbare Asche fällt bis in die Great Plains, über 1.500 km entfernt.',
        en: 'On 18 May the north flank slides away and the volcano explodes sideways. 57 people die. Visible ash falls as far as the Great Plains, more than 1,500 km away.',
      },
    },
    {
      from: 1980,
      to: 1986,
      text: {
        de: 'In 17 Schüben wächst im neuen Krater ein Lavadom.',
        en: 'In 17 spurts a lava dome grows in the new crater.',
      },
    },
    {
      from: 2004,
      to: 2008,
      text: {
        de: 'Letzter Ausbruch: Nach kurzer Vorwarnung wächst von Oktober 2004 bis Januar 2008 ohne Pause ein neuer Lavadom im Krater.',
        en: 'Most recent eruption: after a short warning, a new lava dome grows in the crater without a break from October 2004 to January 2008.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der 18. Mai 1980', en: '18 May 1980' },
    paragraphs: [
      {
        de: 'Am 16. März 1980 begann der Berg zu beben. Elf Tage später sprengten Dampfexplosionen einen Krater in das Gipfeleis. Bis Mitte Mai zählten die Fachleute mehr als 10.000 Erdbeben. Die Nordflanke wölbte sich um rund 2 m am Tag nach außen – ein Zeichen, dass Magma tief in den Berg gedrungen war.',
        en: 'On 16 March 1980 the mountain began to shake. Eleven days later steam explosions blasted a crater into the summit ice. By mid-May scientists had counted more than 10,000 earthquakes. The north flank bulged outwards by about 2 m a day – a sign that magma had pushed deep into the mountain.',
      },
      {
        de: 'Am Sonntag, dem 18. Mai, um 8:32 Uhr bebte die Erde mit der Stärke 5,1. Die ganze aufgewölbte Nordflanke rutschte ab. Damit war der Deckel vom Magma weg: Eine Explosion jagte seitlich durch die abrutschenden Massen, mit mindestens 480 km/h. Sie fällte Wälder auf rund 600 km². Innerhalb von 15 Minuten stieg eine Aschesäule über 24 km hoch.',
        en: 'On Sunday 18 May, at 8:32 a.m., a magnitude 5.1 earthquake struck. The whole bulging north flank slid away. That took the lid off the magma: an explosion shot sideways through the sliding masses at at least 480 km/h. It flattened forests across about 600 km². Within 15 minutes an ash column rose more than 24 km high.',
      },
      {
        de: 'Neun Stunden lang brach der Vulkan danach aus. Glühende Lawinen aus Asche und Bims füllten das Gebiet nördlich des Kraters. Schmelzwasser und Schutt wurden zu Schlammströmen, die Brücken und Häuser mitrissen. Der Wind trug die Asche nach Osten: In Spokane, 400 km entfernt, wurde es am Tag stockdunkel.',
        en: 'The volcano then erupted for nine hours. Glowing avalanches of ash and pumice filled the area north of the crater. Meltwater and debris turned into mudflows that swept away bridges and houses. The wind carried the ash eastwards: in Spokane, 400 km away, day turned pitch dark.',
      },
    ],
    note: {
      de: 'Warum zur Seite? Normalerweise drückt das Gestein darüber das Magma zusammen. Als die Flanke abrutschte, fiel dieser Druck schlagartig weg – wie beim Öffnen einer geschüttelten Flasche. Weil die Öffnung nach Norden zeigte, schoss die Explosion vor allem in diese Richtung.',
      en: 'Why sideways? Normally the rock above presses down on the magma. When the flank slid away, this pressure suddenly disappeared – like opening a shaken bottle. Because the opening faced north, the explosion shot mainly in that direction.',
    },
  },
  people: [
    {
      title: { de: 'David Johnston', en: 'David Johnston' },
      text: {
        de: 'Der Vulkanologe des USGS beobachtete den Berg am Morgen des 18. Mai von einem Posten im Norden, Coldwater II. Die seitliche Explosion riss ihn mit. Der Höhenzug heißt heute Johnston Ridge, das Vulkanobservatorium in Vancouver (Washington) trägt seinen Namen.',
        en: 'On the morning of 18 May the USGS volcanologist was watching the mountain from a post to the north, Coldwater II. The sideways blast swept him away. The ridge is now called Johnston Ridge, and the volcano observatory in Vancouver, Washington, bears his name.',
      },
    },
    {
      title: { de: 'Asche und Schlamm', en: 'Ash and mud' },
      text: {
        de: 'Schlammströme beschädigten 27 Brücken und fast 200 Häuser. Im Columbia River lagerte sich so viel Material ab, dass 31 Schiffe in den Häfen flussaufwärts festsaßen.',
        en: 'Mudflows damaged 27 bridges and almost 200 homes. So much material settled in the Columbia River that 31 ships were stranded in ports upstream.',
      },
    },
    {
      title: { de: 'Ein Schutzgebiet für den Neuanfang', en: 'A protected area for a new start' },
      text: {
        de: '1982 wurde das Gebiet um den Vulkan zum Mount St. Helens National Volcanic Monument. Die Straße dorthin heißt zum Gedenken an die Opfer Spirit Lake Memorial Highway.',
        en: 'In 1982 the area around the volcano became the Mount St. Helens National Volcanic Monument. In memory of the victims, the road there is called the Spirit Lake Memorial Highway.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Seit dem Ende des Domwachstums im Januar 2008 bricht der Vulkan nicht aus. Das Kaskaden-Vulkanobservatorium des USGS (CVO) und das Pacific Northwest Seismic Network überwachen ihn mit Seismometern, GPS-Stationen, Kameras und Gasmessungen.',
        en: 'The volcano has not erupted since dome growth ended in January 2008. The USGS Cascades Volcano Observatory (CVO) and the Pacific Northwest Seismic Network monitor it with seismometers, GPS stations, cameras and gas measurements.',
      },
      {
        de: 'Ein Lavadom kann nach Wochen, Monaten oder Jahren Pause wieder zu wachsen beginnen. 2004 kündigte sich das nur acht Tage vorher mit Erdbeben an. Ob und wann der Vulkan wieder ausbricht, kann niemand vorhersagen.',
        en: 'A lava dome can start growing again after a pause of weeks, months or years. In 2004 earthquakes gave only eight days’ warning. No one can predict whether or when the volcano will erupt again.',
      },
      {
        de: 'Auch ohne Ausbruch gibt es Gefahren: kleine Dampfexplosionen im Krater, Steinschlag von Dom und Kraterwänden und Schlammströme nach Schneeschmelze oder Starkregen. Aktuelle Hinweise gibt das CVO.',
        en: 'Even without an eruption there are hazards: small steam explosions in the crater, rockfalls from the dome and crater walls, and mudflows after snowmelt or heavy rain. The CVO provides current information.',
      },
    ],
    monitoring: {
      label: {
        de: 'USGS Cascades Volcano Observatory – Mount St. Helens',
        en: 'USGS Cascades Volcano Observatory – Mount St. Helens',
      },
      url: 'https://www.usgs.gov/volcanoes/mount-st.-helens',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Von Westen führt der Spirit Lake Memorial Highway zum Vulkan. Ein Erdrutsch zerstörte im Mai 2023 die Straße kurz vor dem Johnston Ridge Observatory. Der Neubau soll im Frühjahr 2027 fertig sein. Besucherzentren und Aussichtspunkte weiter unten bleiben offen.',
        en: 'From the west, the Spirit Lake Memorial Highway leads to the volcano. In May 2023 a landslide destroyed the road shortly before the Johnston Ridge Observatory. The rebuild is due to be finished in spring 2027. Visitor centres and viewpoints further down remain open.',
      },
    },
    {
      title: { de: 'Wandern', en: 'Hiking' },
      text: {
        de: 'Der Hummocks Trail führt über die Hügel des Bergsturzes von 1980. Wer auf den Kraterrand steigen will, braucht das ganze Jahr eine Genehmigung. Der übliche Weg über den Monitor Ridge ist hin rund 8 km lang und überwindet fast 1.400 Höhenmeter.',
        en: 'The Hummocks Trail crosses the hills left by the 1980 landslide. Anyone who wants to climb to the crater rim needs a permit all year round. The usual route via Monitor Ridge is about 8 km one way and gains almost 1,400 m.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Später Frühling bis Frühherbst ist die beliebteste Zeit. Im Winter liegt der Berg unter Schnee, und am Kraterrand wachsen gefährliche Schneewechten.',
        en: 'Late spring to early autumn is the most popular time. In winter the mountain is under snow, and dangerous snow cornices grow on the crater rim.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Der Krater selbst ist streng gesperrt. Am Kraterrand mindestens 9 m Abstand halten: Überhängender Schnee kann abbrechen.',
        en: 'The crater itself is strictly closed. Stay at least 9 m back from the crater rim: overhanging snow can break off.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Eine Million Schwimmbecken', en: 'A million swimming pools' },
      text: {
        de: 'Der Bergsturz von 1980 bewegte rund 2,5 km³ Gestein. Das würde etwa eine Million olympische Schwimmbecken füllen.',
        en: 'The 1980 landslide moved about 2.5 km³ of rock. That would fill about a million Olympic swimming pools.',
      },
    },
    {
      title: { de: 'Holz für 300.000 Häuser', en: 'Timber for 300,000 homes' },
      text: {
        de: 'Die seitliche Explosion warf so viele Bäume um, dass ihr Holz für rund 300.000 kleine Wohnhäuser gereicht hätte.',
        en: 'The sideways blast knocked down so many trees that their timber would have been enough for about 300,000 small homes.',
      },
    },
    {
      title: { de: 'Der Fuji Amerikas', en: 'America’s Fuji' },
      text: {
        de: 'Vor 1980 war Mount St. Helens ein ebenmäßiger Kegel. Manche nannten ihn deshalb den Fuji Amerikas.',
        en: 'Before 1980 Mount St. Helens was an even cone. That is why some called it America’s Fuji.',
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
      title: { de: 'Was ist ein Lavadom?', en: 'What is a lava dome?' },
      text: {
        de: 'Ist Lava sehr zäh, fließt sie kaum ab. Sie türmt sich über dem Schlot zu einer steilen Kuppe auf, dem Lavadom. Im Krater des Mount St. Helens sind seit 1980 zwei davon gewachsen.',
        en: 'When lava is very sticky, it hardly flows. It piles up over the conduit into a steep mound, the lava dome. Two of them have grown in the crater of Mount St. Helens since 1980.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Bergsturz am Vulkan', en: 'Volcanic landslides' },
      text: {
        de: 'Wächst Magma in einem Vulkan, kann eine Flanke instabil werden und abrutschen. Der Bergsturz kann dann einen Ausbruch auslösen – wie am Mount St. Helens. Solche Ablagerungen findet man an vielen Vulkanen der Erde.',
        en: 'When magma grows inside a volcano, a flank can become unstable and slide away. The landslide can then trigger an eruption – as at Mount St. Helens. Such deposits are found at many volcanoes around the world.',
      },
      topic: { de: 'Vulkanische Gefahren', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'St. Helens (321050)', en: 'St. Helens (321050)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=321050',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Mount St. Helens – From the 1980 Eruption to 2000 (Fact Sheet 036-00)',
        en: 'Mount St. Helens – From the 1980 Eruption to 2000 (Fact Sheet 036-00)',
      },
      publisher: { de: 'U.S. Geological Survey, 2000', en: 'U.S. Geological Survey, 2000' },
      url: 'https://pubs.usgs.gov/fs/2000/fs036-00/',
    },
    {
      title: { de: '1980 Cataclysmic Eruption', en: '1980 Cataclysmic Eruption' },
      publisher: {
        de: 'U.S. Geological Survey, Cascades Volcano Observatory',
        en: 'U.S. Geological Survey, Cascades Volcano Observatory',
      },
      url: 'https://www.usgs.gov/volcanoes/mount-st.-helens/science/1980-cataclysmic-eruption',
    },
    {
      title: {
        de: 'Holocene activity prior to the May 18, 1980 eruption',
        en: 'Holocene activity prior to the May 18, 1980 eruption',
      },
      publisher: {
        de: 'U.S. Geological Survey, Cascades Volcano Observatory',
        en: 'U.S. Geological Survey, Cascades Volcano Observatory',
      },
      url: 'https://www.usgs.gov/volcanoes/mount-st.-helens/science/holocene-activity-prior-may-18-1980-eruption',
    },
    {
      title: {
        de: 'Eruption History of Mount St. Helens through start of Holocene',
        en: 'Eruption History of Mount St. Helens through start of Holocene',
      },
      publisher: {
        de: 'U.S. Geological Survey, Cascades Volcano Observatory',
        en: 'U.S. Geological Survey, Cascades Volcano Observatory',
      },
      url: 'https://www.usgs.gov/volcanoes/mount-st.-helens/eruption-history-mount-st-helens-through-start-holocene',
    },
    {
      title: {
        de: 'The 2004–2008 Eruption of Mount St. Helens and “What ifs”',
        en: 'The 2004–2008 Eruption of Mount St. Helens and “What ifs”',
      },
      publisher: {
        de: 'U.S. Geological Survey, Cascades Volcano Observatory',
        en: 'U.S. Geological Survey, Cascades Volcano Observatory',
      },
      url: 'https://www.usgs.gov/volcanoes/mount-st.-helens/science/2004-2008-eruption-mount-st-helens-and-what-ifs',
    },
    {
      title: { de: 'Legacy of David A. Johnston', en: 'Legacy of David A. Johnston' },
      publisher: {
        de: 'U.S. Geological Survey, Cascades Volcano Observatory',
        en: 'U.S. Geological Survey, Cascades Volcano Observatory',
      },
      url: 'https://www.usgs.gov/observatories/cascades-volcano-observatory/legacy-david-a-johnston',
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
      title: {
        de: 'SR 504 South Coldwater Slide – Spirit Lake Outlet Bridge Washout',
        en: 'SR 504 South Coldwater Slide – Spirit Lake Outlet Bridge Washout',
      },
      publisher: {
        de: 'Washington State Department of Transportation',
        en: 'Washington State Department of Transportation',
      },
      url: 'https://wsdot.wa.gov/construction-planning/search-projects/sr-504-south-coldwater-slide-spirit-lake-outlet-bridge-washout',
    },
    {
      title: { de: 'Mount St. Helens Summit (Klettern)', en: 'Mount St. Helens Summit (climbing)' },
      publisher: {
        de: 'U.S. Forest Service, Gifford Pinchot National Forest',
        en: 'U.S. Forest Service, Gifford Pinchot National Forest',
      },
      url: 'https://www.fs.usda.gov/r06/giffordpinchot/recreation/mount-st-helens-summit',
    },
    {
      title: {
        de: 'Mount Rainier – Living Safely With a Volcano in Your Backyard (Fact Sheet 2008-3062)',
        en: 'Mount Rainier – Living Safely With a Volcano in Your Backyard (Fact Sheet 2008-3062)',
      },
      publisher: {
        de: 'Driedger, C. L. und Scott, W. E., U.S. Geological Survey, 2008 (Name des David A. Johnston Cascades Volcano Observatory)',
        en: 'Driedger, C. L. and Scott, W. E., U.S. Geological Survey, 2008 (name of the David A. Johnston Cascades Volcano Observatory)',
      },
      url: 'https://pubs.usgs.gov/fs/2008/3062/',
    },
    MOUNT_ST_HELENS_IMAGE_SOURCE,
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
