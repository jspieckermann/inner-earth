import { MAYON_IMAGE, MAYON_IMAGE_SOURCE } from './mayon-image';
import { MAYON_MAP_GEO } from './mayon-map';
import { luzonMap } from './luzon-plate-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Mayon. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 19.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Höhe: Daten der App und GVP 2.462 m, Ruth & Costa 2021 2.463 m → 2.462 m.
 * - Todesopfer 1814: GVP „mehr als 1.200“, Philstar 2015 „über 1.200“ → „mehr als 1.200“.
 * - Glutlawine 1993: BGVN 18:01 meldet zuerst 68, spätere Meldungen 75 Tote → „mindestens 68“.
 * - 2006: Die Regierungszahlen (720 Tote, 762 Vermisste, Stand 13.12.2006) gelten für den Taifun Durian insgesamt,
 *   nicht nur für die Schlammströme am Mayon → so formuliert.
 * - Ausbruch 2026: Beginn Anfang Januar nach Philstar (6.1.2026) und GMA (27.6.2026, „173. Tag“); ein GVP-Bericht
 *   zu 2026 lag nicht vor. Keine aktuelle Warnstufe genannt.
 * - Zuordnung des Mayon zum Philippinengraben: USGS OFR 2010-1083-M beschreibt die Subduktion der
 *   Philippinischen-See-Platte am Philippinengraben allgemein; die Zuordnung des Mayon selbst ist nur über eine
 *   Zusammenfassung von Ruth & Costa 2021 belegt.
 * - Ruth & Costa 2021: geprüft über die USGS-Publikationsseite (Kurzfassung).
 * - Beste Reisezeit: Für Albay keine belastbare Quelle gefunden → weggelassen.
 */
export const MAYON: VolcanoDetailContent = {
  id: 'mayon',
  image: {
    ...MAYON_IMAGE,
    alt: {
      de: 'Der Mayon als fast vollkommen ebenmäßiger, dunkler Kegel vor blauem Himmel. Vom Gipfel zieht eine weiße Fahne aus Dampf, die unteren Hänge sind grün',
      en: 'Mayon as an almost perfectly symmetrical dark cone against a blue sky. A white plume of steam drifts from the summit, and the lower slopes are green',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Philippinische-See-Platte am Philippinengraben nach Westen unter die Philippinen abtaucht',
    en: 'Above the zone where the Philippine Sea Plate sinks westwards beneath the Philippines at the Philippine Trench',
  },
  essentials: [
    {
      de: 'Der Mayon steht im Süden der Insel Luzon in der Provinz Albay. Er erhebt sich über dem Golf von Albay, 13 km nordwestlich der Stadt Legazpi.',
      en: 'Mayon stands in the south of the island of Luzon in Albay Province. It rises above Albay Gulf, 13 km north-west of the city of Legazpi.',
    },
    {
      de: 'Er ist 2.462 m hoch und berühmt für seinen steilen, fast vollkommen ebenmäßigen Kegel.',
      en: 'It is 2,462 m high and famous for its steep, almost perfectly symmetrical cone.',
    },
    {
      de: 'Der Mayon ist der aktivste Vulkan der Philippinen. Seit 1616 sind Ausbrüche aufgezeichnet. Seit über hundert Jahren bricht er etwa alle zehn Jahre mäßig explosiv aus.',
      en: 'Mayon is the most active volcano in the Philippines. Eruptions have been recorded since 1616. For more than a hundred years it has erupted in a mildly explosive way about every ten years.',
    },
    {
      de: 'Glutlawinen und Schlammströme rasen durch rund 40 Rinnen, die vom Gipfel ausgehen, und treffen oft bewohntes Land.',
      en: 'Glowing avalanches and mudflows rush down about 40 ravines that run from the summit, and often hit inhabited land.',
    },
    {
      de: 'Beim Ausbruch von 1814 starben mehr als 1.200 Menschen. Die Stadt Cagsawa wurde verschüttet.',
      en: 'More than 1,200 people died in the 1814 eruption. The town of Cagsawa was buried.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Östlich der Philippinen, in der Philippinensee, verläuft der Philippinengraben, eine tiefe Rinne im Meeresboden. Dort taucht die Philippinische-See-Platte nach Westen unter die Inseln ab. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und das entstandene Magma steigt auf.',
        en: 'East of the Philippines, in the Philippine Sea, runs the Philippine Trench, a deep groove in the seafloor. There the Philippine Sea Plate sinks westwards beneath the islands. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and the resulting magma rises.',
      },
      {
        de: 'Auf der anderen Seite, westlich von Luzon, taucht zugleich die Sunda-Platte nach Osten ab. Die Philippinen liegen also zwischen zwei Abtauchzonen, die in entgegengesetzte Richtungen weisen.',
        en: 'On the other side, west of Luzon, the Sunda Plate sinks eastwards at the same time. So the Philippines lie between two subduction zones that face in opposite directions.',
      },
      {
        de: 'Der Mayon ist ein Schichtvulkan. Die meisten seiner Ausbrüche kommen aus dem Schlot im Gipfel. Lavaströme, Asche und Glutlawinen legen sich so rund um den Gipfel ab, und der Kegel wächst steil und gleichmäßig in die Höhe.',
        en: 'Mayon is a stratovolcano. Most of its eruptions come from the conduit in the summit. Lava flows, ash and glowing avalanches therefore settle all around the summit, and the cone grows steeply and evenly.',
      },
    ],
    map: luzonMap(MAYON_MAP_GEO, 'mayon', {
      de: 'Östlich der Philippinen taucht die Philippinische-See-Platte am Philippinengraben nach Westen ab, westlich von Luzon die Sunda-Platte am Manilagraben nach Osten (Linien mit Zacken). Der Mayon liegt im Südosten Luzons. Die Linie ohne Zacken quer über Luzon ist eine starke Vereinfachung des Plattenmodells: Dort gleiten Platten seitlich aneinander vorbei, in Wirklichkeit vor allem an der Philippinischen Verwerfung. Den Manilagraben zeichnet das Modell nur bis auf die Höhe Nordluzons; tatsächlich reicht er bis vor die Insel Mindoro, also auch westlich von Pinatubo und Taal.',
      en: 'East of the Philippines the Philippine Sea Plate sinks westwards at the Philippine Trench; west of Luzon the Sunda Plate sinks eastwards at the Manila Trench (lines with teeth). Mayon lies in south-eastern Luzon. The line without teeth across Luzon is a strong simplification of the plate model: there plates slide past each other, in reality mainly along the Philippine Fault. The model draws the Manila Trench only as far south as northern Luzon; in reality it reaches to off the island of Mindoro, so it also runs west of Pinatubo and Taal.',
    }),
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Mayon von West nach Ost',
      en: 'Cross-section through Mayon from west to east',
    },
    height: 1.2,
    craterWidth: 0.6,
    sides: {
      west: { de: 'West', en: 'West' },
      east: { de: 'Ost · Golf von Albay', en: 'East · Albay Gulf' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter dem Mayon sammelt sich Magma, das zu einem Gestein zwischen Basalt und Andesit erstarrt. Es speist die häufigen Ausbrüche.',
          en: 'Magma collects beneath Mayon and hardens into a rock between basalt and andesite. It feeds the frequent eruptions.',
        },
      },
      conduit: {
        text: {
          de: 'Fast alle Ausbrüche des Mayon kommen durch diesen zentralen Schlot. Seit Anfang 2026 quillt durch ihn wieder langsam Lava nach oben.',
          en: 'Almost all of Mayon’s eruptions come through this central conduit. Since early 2026 lava has again been slowly rising through it.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Der Krater auf dem Gipfel ist klein. Bei den Ausbrüchen 2023 und 2026 wuchs in ihm eine Kuppe aus zäher Lava. Brechen Teile davon ab, stürzen Glutlawinen und Steine die Rinnen hinab.',
          en: 'The crater on the summit is small. In the 2023 and 2026 eruptions a mound of sticky lava grew in it. When parts of it break off, glowing avalanches and rocks tumble down the ravines.',
        },
        marker: [398, 34],
      },
      layers: {
        text: {
          de: 'Der Kegel besteht aus vielen Lagen von Lava und Asche. Lavaströme reichen weit die Flanken hinab, 2023 in der Bonga-Rinne bis zu 3,4 km.',
          en: 'The cone is made of many layers of lava and ash. Lava flows reach far down the flanks; in 2023 one reached up to 3.4 km down the Bonga ravine.',
        },
      },
    },
    extraParts: [
      {
        after: 'layers',
        part: {
          id: 'lahar-deposits',
          label: { de: 'Ablagerungen von Schlammströmen', en: 'Mudflow deposits' },
          text: {
            de: 'Am Fuß des Bergs lagern sich Glutlawinen und Schlammströme ab. Schlammströme, Lahare genannt, entstehen, wenn starker Regen lockere Asche mitreißt. 2006 lösten die Regenfälle des Taifuns Durian solche Ströme aus, die Tausende Häuser begruben.',
            en: 'Glowing avalanches and mudflows are deposited at the foot of the mountain. Mudflows, called lahars, form when heavy rain carries loose ash away. In 2006 the rains of Typhoon Durian set off such flows, which buried thousands of homes.',
          },
          shape: {
            d: 'M250 247L220 264L180 275L140 285L100 292L60 295L60 290L100 286L140 279L180 268L220 258Z M710 247L740 264L780 275L820 285L860 292L900 295L900 290L860 286L820 279L780 268L740 258Z',
            material: 'strata',
          },
          marker: [812, 252],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -3100,
      approximate: true,
      text: {
        de: 'Der älteste bekannte Ausbruch, nachgewiesen durch seine Ablagerungen. Das Jahr ist um bis zu 300 Jahre unsicher.',
        en: 'The oldest known eruption, identified from its deposits. The year is uncertain by up to 300 years.',
      },
    },
    {
      from: 470,
      approximate: true,
      text: {
        de: 'Ein weiterer Ausbruch aus der Zeit vor den Aufzeichnungen. Das Jahr ist um bis zu 75 Jahre unsicher.',
        en: 'Another eruption from before written records. The year is uncertain by up to 75 years.',
      },
    },
    {
      from: 1616,
      text: {
        de: 'Im Februar der erste aufgezeichnete Ausbruch des Mayon.',
        en: 'In February Mayon’s first recorded eruption.',
      },
    },
    {
      from: 1814,
      text: {
        de: 'Am 1. Februar einer der heftigsten bekannten Ausbrüche. Mehr als 1.200 Menschen sterben, die Stadt Cagsawa wird verschüttet.',
        en: 'On 1 February one of the most violent known eruptions. More than 1,200 people die, and the town of Cagsawa is buried.',
      },
    },
    {
      from: 1897,
      text: {
        de: 'Ein weiterer starker Ausbruch.',
        en: 'Another strong eruption.',
      },
    },
    {
      from: 1968,
      text: {
        de: 'Ein Ausbruch im April und Mai. Weitere folgen in Abständen von etwa zehn Jahren, so 1978, 1984 und 1993.',
        en: 'An eruption in April and May. Further ones follow about every ten years, for example in 1978, 1984 and 1993.',
      },
    },
    {
      from: 1993,
      text: {
        de: 'Am 2. Februar rast eine Glutlawine 6 km weit die Bonga-Rinne hinab. Mindestens 68 Menschen sterben.',
        en: 'On 2 February a glowing avalanche races 6 km down the Bonga ravine. At least 68 people die.',
      },
    },
    {
      from: 2006,
      text: {
        de: 'Von Juli bis Oktober ein Ausbruch. Ende November lösen die Regenfälle des Taifuns Durian Schlammströme aus, die Tausende Häuser begraben.',
        en: 'An eruption from July to October. At the end of November the rains of Typhoon Durian set off mudflows that bury thousands of homes.',
      },
    },
    {
      from: 2013,
      text: {
        de: 'Am 7. Mai tötet eine Explosion fünf Bergsteiger, die weniger als 500 m unter dem Gipfel unterwegs sind.',
        en: 'On 7 May an explosion kills five climbers who are less than 500 m from the summit.',
      },
    },
    {
      from: 2018,
      to: 2019,
      text: {
        de: 'Ein langer Ausbruch beginnt im Januar 2018 und dauert bis Juli 2019.',
        en: 'A long eruption begins in January 2018 and lasts until July 2019.',
      },
    },
    {
      from: 2023,
      to: 2024,
      text: {
        de: 'Ab Ende April 2023 wächst im Gipfelkrater eine Lavakuppe; ab Juni fließt Lava langsam die Rinnen hinab, Glutlawinen gehen ab. Der Ausbruch endet im Februar 2024; im Sommer 2024 folgt ein kleiner weiterer.',
        en: 'From late April 2023 a lava dome grows in the summit crater; from June lava flows slowly down the ravines, and glowing avalanches come down. The eruption ends in February 2024; a small further one follows in summer 2024.',
      },
    },
    {
      from: 2026,
      text: {
        de: 'Anfang Januar quillt erneut Lava aus dem Gipfel. Am 5. Januar gleitet eine Glutlawine 2 km weit die Bonga-Rinne hinab. Der Ausbruch dauert bis mindestens Ende Juni an.',
        en: 'In early January lava again oozes out of the summit. On 5 January a glowing avalanche slides 2 km down the Bonga ravine. The eruption continues until at least the end of June.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch von 1814', en: 'The 1814 eruption' },
    paragraphs: [
      {
        de: 'Am frühen Morgen des 1. Februar 1814 brach der Mayon heftig aus. Es war einer der heftigsten Ausbrüche seit Beginn der Aufzeichnungen im Jahr 1616.',
        en: 'Early on the morning of 1 February 1814 Mayon erupted violently. It was one of the most violent eruptions since records began in 1616.',
      },
      {
        de: 'Der Ausbruch verwüstete mehrere Orte rund um den Berg. Mehr als 1.200 Menschen starben. Die Stadt Cagsawa wurde unter dem Material des Vulkans begraben.',
        en: 'The eruption devastated several towns around the mountain. More than 1,200 people died. The town of Cagsawa was buried under material from the volcano.',
      },
      {
        de: 'Von Cagsawa blieb nur der geschwärzte Glockenturm der Kirche stehen. Er ragt bis heute aus dem Boden. 2015 erklärte das Nationalmuseum der Philippinen die Ruinen zum nationalen Kulturschatz.',
        en: 'All that remained of Cagsawa was the blackened bell tower of its church. It still rises from the ground today. In 2015 the National Museum of the Philippines declared the ruins a national cultural treasure.',
      },
    ],
    note: {
      de: 'Die Zahl der Toten ist nur ungefähr bekannt. Die Quellen nennen übereinstimmend mehr als 1.200.',
      en: 'The number of deaths is only known approximately. The sources agree on more than 1,200.',
    },
  },
  people: [
    {
      title: { de: 'Leben mit dem Berg', en: 'Living with the mountain' },
      text: {
        de: 'Im Umkreis von 6 km um den Gipfel gilt eine dauerhafte Gefahrenzone. Trotzdem leben Menschen dicht am Fuß des Bergs. Bei Ausbrüchen fordern die Behörden alle in dieser Zone auf, sie zu verlassen.',
        en: 'A permanent danger zone applies within 6 km of the summit. Even so, people live close to the foot of the mountain. During eruptions the authorities call on everyone in this zone to leave.',
      },
    },
    {
      title: { de: 'Taifun und Schlamm', en: 'Typhoon and mud' },
      text: {
        de: 'Am 30. November 2006 brachte der Taifun Durian heftigen Regen. An den Hängen des Mayon löste er Schlammströme aus, die Tausende Häuser begruben. Nach Angaben der Regierung forderte der Taifun 720 Tote, 762 Menschen wurden vermisst.',
        en: 'On 30 November 2006 Typhoon Durian brought torrential rain. On the slopes of Mayon it set off mudflows that buried thousands of homes. According to the government, the typhoon left 720 people dead and 762 missing.',
      },
    },
    {
      title: { de: 'Gefährlicher Aufstieg', en: 'A dangerous climb' },
      text: {
        de: 'Am 7. Mai 2013 kam es am Gipfel zu einer Explosion. Fünf Bergsteiger, die sich weniger als 500 m unter dem Gipfel befanden, kamen ums Leben.',
        en: 'On 7 May 2013 an explosion occurred at the summit. Five climbers who were less than 500 m from the summit were killed.',
      },
    },
  ],
  today: {
    asOf: '2026-12-19',
    paragraphs: [
      {
        de: 'Seit Anfang Januar 2026 quillt langsam Lava aus dem Gipfelkrater. Glutlawinen und Steinschlag gehen durch die Rinnen ab. Ende Juni 2026 dauerte der Ausbruch seit 173 Tagen an, und Lavaströme reichten bis zu 3,8 km die Basud-Rinne hinab (Stand der letzten ausgewerteten Meldung: Juni 2026).',
        en: 'Since early January 2026 lava has been slowly oozing out of the summit crater. Glowing avalanches and rockfalls come down the ravines. At the end of June 2026 the eruption had lasted 173 days, and lava flows reached up to 3.8 km down the Basud ravine (as of the latest report reviewed: June 2026).',
      },
      {
        de: 'Die dauerhafte Gefahrenzone von 6 km um den Gipfel darf nicht betreten werden.',
        en: 'The permanent danger zone of 6 km around the summit must not be entered.',
      },
      {
        de: 'Das philippinische Institut für Vulkanologie und Seismologie (PHIVOLCS) überwacht den Mayon rund um die Uhr und veröffentlicht die aktuelle Warnstufe.',
        en: 'The Philippine Institute of Volcanology and Seismology (PHIVOLCS) monitors Mayon around the clock and publishes the current alert level.',
      },
    ],
    monitoring: {
      label: {
        de: 'PHIVOLCS – Philippinisches Institut für Vulkanologie und Seismologie',
        en: 'PHIVOLCS – Philippine Institute of Volcanology and Seismology',
      },
      url: 'https://www.phivolcs.dost.gov.ph/',
    },
  },
  visit: [
    {
      title: { de: 'Von unten bestaunen', en: 'Admire it from below' },
      text: {
        de: 'Den Kegel sieht man bei klarem Wetter schon von Legazpi aus, der Stadt 13 km südöstlich des Gipfels.',
        en: 'In clear weather the cone can be seen from Legazpi, the city 13 km south-east of the summit.',
      },
    },
    {
      title: { de: 'Ruinen von Cagsawa', en: 'Cagsawa Ruins' },
      text: {
        de: 'Der geschwärzte Glockenturm von Cagsawa erinnert an den Ausbruch von 1814. Die Ruinen sind ein nationaler Kulturschatz der Philippinen.',
        en: 'The blackened bell tower of Cagsawa recalls the 1814 eruption. The ruins are a national cultural treasure of the Philippines.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Die Gefahrenzone von 6 km um den Gipfel nicht betreten, auch wenn der Berg ruhig wirkt. Vor jedem Ausflug die Hinweise von PHIVOLCS prüfen und bei Regen Flusstäler meiden.',
        en: 'Do not enter the 6-km danger zone around the summit, even if the mountain seems calm. Check PHIVOLCS advice before every trip and avoid river valleys when it rains.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Rund 40 Rinnen', en: 'About 40 ravines' },
      text: {
        de: 'Vom Gipfel des Mayon laufen rund 40 Rinnen strahlenförmig nach unten. Sie leiten Glutlawinen und Schlammströme ins Tal.',
        en: 'About 40 ravines run down from Mayon’s summit like the spokes of a wheel. They channel glowing avalanches and mudflows into the valley.',
      },
    },
    {
      title: { de: 'Mitten in einem Biosphärenreservat', en: 'In the middle of a biosphere reserve' },
      text: {
        de: 'Der Mayon liegt im Biosphärenreservat Albay der UNESCO.',
        en: 'Mayon lies within UNESCO’s Albay Biosphere Reserve.',
      },
    },
    {
      title: { de: 'Ruhelos', en: 'Restless' },
      text: {
        de: 'Seit 1616 sind am Mayon mehr als 60 Ausbrüche bekannt. Er ist der aktivste Vulkan der Philippinen.',
        en: 'More than 60 eruptions of Mayon are known since 1616. It is the most active volcano in the Philippines.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen Ketten von Vulkanen. Die Philippinen liegen sogar zwischen zwei solchen Zonen.',
        en: 'When one plate sinks beneath another, this is called subduction. Chains of volcanoes form above such zones. The Philippines even lie between two of them.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Schichtvulkan?', en: 'What is a stratovolcano?' },
      text: {
        de: 'Ein Schichtvulkan baut sich aus abwechselnden Lagen von Lava und Asche auf. So entstehen hohe, steile Kegel wie der Mayon.',
        en: 'A stratovolcano builds up from alternating layers of lava and ash. This creates tall, steep cones like Mayon.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Glutlawinen', en: 'Glowing avalanches' },
      text: {
        de: 'Eine Glutlawine ist eine heiße Wolke aus Gas, Asche und Gestein, die mit großer Geschwindigkeit einen Hang hinabrast. Sie ist eine der tödlichsten Gefahren an Vulkanen.',
        en: 'A glowing avalanche is a hot cloud of gas, ash and rock that races down a slope at high speed. It is one of the deadliest hazards at volcanoes.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Mayon (273030)', en: 'Mayon (273030)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=273030',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Report on Mayon (Philippines) – Januar 1993',
        en: 'Report on Mayon (Philippines) – January 1993',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 18:01, 1993',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 18:01, 1993',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN199301-273030',
    },
    {
      title: {
        de: 'Report on Mayon (Philippines) – Mai 2007',
        en: 'Report on Mayon (Philippines) – May 2007',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 32:05, 2007',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 32:05, 2007',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN200705-273030',
    },
    {
      title: {
        de: 'Report on Mayon (Philippines) – April 2013',
        en: 'Report on Mayon (Philippines) – April 2013',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 38:04, 2013',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 38:04, 2013',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN201304-273030',
    },
    {
      title: {
        de: 'A petrological and conceptual model of Mayon volcano (Philippines) as an example of an open-vent volcano',
        en: 'A petrological and conceptual model of Mayon volcano (Philippines) as an example of an open-vent volcano',
      },
      publisher: {
        de: 'Ruth, D. C. S. und Costa, F., Bulletin of Volcanology 83, Artikel 62, 2021',
        en: 'Ruth, D. C. S. and Costa, F., Bulletin of Volcanology 83, article 62, 2021',
      },
      url: 'https://doi.org/10.1007/s00445-021-01486-9',
    },
    {
      title: {
        de: 'Seismicity of the Earth 1900–2012 Philippine Sea plate and vicinity',
        en: 'Seismicity of the Earth 1900–2012 Philippine Sea plate and vicinity',
      },
      publisher: {
        de: 'Smoczyk, G. M., Hayes, G. P., Hamburger, M. W. u. a., U.S. Geological Survey Open-File Report 2010-1083-M, 2013',
        en: 'Smoczyk, G. M., Hayes, G. P., Hamburger, M. W. et al., U.S. Geological Survey Open-File Report 2010-1083-M, 2013',
      },
      url: 'https://doi.org/10.3133/ofr20101083M',
    },
    {
      title: {
        de: 'Albay’s Cagsawa Ruins declared national treasure',
        en: 'Albay’s Cagsawa Ruins declared national treasure',
      },
      publisher: { de: 'The Philippine Star, 30. Dezember 2015', en: 'The Philippine Star, 30 December 2015' },
      url: 'https://www.philstar.com/business/science-and-environment/2015/12/30/1537712/albays-cagsawa-ruins-declared-national-treasure',
    },
    {
      title: {
        de: 'Mayon Volcano now at Alert Level 3 amid rising lava, rockfall events',
        en: 'Mayon Volcano now at Alert Level 3 amid rising lava, rockfall events',
      },
      publisher: {
        de: 'Flores, D. N., The Philippine Star, 6. Januar 2026',
        en: 'Flores, D. N., The Philippine Star, 6 January 2026',
      },
      url: 'https://www.philstar.com/nation/2026/01/06/2499153/mayon-volcano-now-alert-level-3-amid-rising-lava-rockfall-events',
    },
    {
      title: {
        de: 'Mayon Volcano lava effusion seen anew on 173rd day of effusive eruption',
        en: 'Mayon Volcano lava effusion seen anew on 173rd day of effusive eruption',
      },
      publisher: { de: 'GMA News, 27. Juni 2026', en: 'GMA News, 27 June 2026' },
      url: 'https://www.gmanetwork.com/news/topstories/regions/992878/mayon-volcano-lava-effusion-seen-anew-on-173rd-day-of-effusive-eruption/story/',
    },
    {
      title: {
        de: 'PHIVOLCS – Vulkanberichte',
        en: 'PHIVOLCS – volcano reports',
      },
      publisher: {
        de: 'Philippine Institute of Volcanology and Seismology (PHIVOLCS), Philippinen',
        en: 'Philippine Institute of Volcanology and Seismology (PHIVOLCS), Philippines',
      },
      url: 'https://www.phivolcs.dost.gov.ph/',
    },
    MAYON_IMAGE_SOURCE,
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
