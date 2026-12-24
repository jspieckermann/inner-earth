import { TAMBORA_IMAGE, TAMBORA_IMAGE_SOURCE } from './tambora-image';
import { TAMBORA_MAP_GEO } from './tambora-map';
import { baliSumbawaMap } from './bali-sumbawa-plate-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Tambora. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 19.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb als Spanne oder mit Herkunft formuliert:
 * - Todesopfer 1815: GVP rund 60.000, Berkeley 2015 „wahrscheinlich über 60.000“, USGS HVO 2011 „über 70.000“, USGS-FAQ
 *   92.000 (nach Blong 1984, Hungersnot); direkt durch den Ausbruch „Tausende“ (Brönnimann u. a. 2015) → Spanne „rund
 *   60.000 bis über 90.000“, die meisten durch Hunger und Krankheit. URI 2006 nennt 117.000; nicht verwendet.
 * - Tiefe der Caldera: GVP 1.250 m, NASA Earth Observatory 1.100 m → „über 1.000 m“.
 * - Volumen: GVP über 150 km³ Tephra, 30–50 km³ dichtes Gestein (GVP, Berkeley) → beide Größen erklärt.
 * - Abkühlung 1816: Stothers 1984 0,4–0,7 °C (Nordhalbkugel); Berkeley „nach manchen Schätzungen über 1 °C“ → Stothers.
 * - Letzte Ausbrüche 1880 ± 30 und 1967 ± 20 (GVP) → als ungefähr gekennzeichnet.
 * - Wie weit der Knall 1815 zu hören war, ist hier nicht belegt (Stothers liegt nur als Scan vor) und steht nicht im Text.
 */
export const TAMBORA: VolcanoDetailContent = {
  id: 'tambora',
  image: {
    ...TAMBORA_IMAGE,
    alt: {
      de: 'Der Tambora von der Raumstation aus fotografiert: ein riesiger, fast runder Kessel mit steilen Wänden und hellem Boden, ringsum grün-braune, zerfurchte Hänge',
      en: 'Tambora photographed from the space station: a huge, almost round basin with steep walls and a pale floor, surrounded by green and brown furrowed slopes',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Australische Platte unter die Sunda-Platte abtaucht',
    en: 'Above the zone where the Australian Plate sinks beneath the Sunda Plate',
  },
  essentials: [
    {
      de: 'Der Tambora bildet die ganze, 60 km breite Sanggar-Halbinsel im Norden der indonesischen Insel Sumbawa.',
      en: 'Tambora forms the whole 60-km-wide Sanggar Peninsula in the north of the Indonesian island of Sumbawa.',
    },
    {
      de: 'Im April 1815 brach er so gewaltig aus wie kein anderer Vulkan seit Beginn der geschichtlichen Aufzeichnungen.',
      en: 'In April 1815 it erupted more violently than any other volcano in recorded history.',
    },
    {
      de: 'Vorher war er rund 4.000 m hoch. Heute ist er 2.850 m hoch und trägt einen Kessel von 6 km Breite und über 1.000 m Tiefe.',
      en: 'Before that it was about 4,000 m high. Today it is 2,850 m high and has a basin 6 km wide and more than 1,000 m deep.',
    },
    {
      de: 'Zehntausende Menschen starben, die meisten erst später an Hunger und Krankheiten.',
      en: 'Tens of thousands of people died, most of them later from hunger and disease.',
    },
    {
      de: 'Die Gase des Ausbruchs kühlten das Klima. 1816 wurde in Europa und Nordamerika zum „Jahr ohne Sommer“.',
      en: 'The eruption’s gases cooled the climate. 1816 became the “year without a summer” in Europe and North America.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Südlich der Inseln Bali, Lombok und Sumbawa liegt der Sundagraben, eine tiefe Rinne im Meeresboden. Dort taucht die Australische Platte nach Norden unter die Sunda-Platte ab, um einige Zentimeter im Jahr. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und das entstandene Magma steigt auf.',
        en: 'South of the islands of Bali, Lombok and Sumbawa lies the Sunda Trench, a deep groove in the seafloor. There the Australian Plate sinks northwards beneath the Sunda Plate, by a few centimetres a year. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and the resulting magma rises.',
      },
      {
        de: 'So entstand der Sundabogen, eine lange Kette von Vulkanen, die sich von Sumatra über Java bis zu den Inseln östlich von Bali zieht. Der Tambora ist einer von ihnen.',
        en: 'This created the Sunda Arc, a long chain of volcanoes stretching from Sumatra across Java to the islands east of Bali. Tambora is one of them.',
      },
      {
        de: 'Über sehr lange Zeit wuchs der Tambora zu einem rund 4.000 m hohen Kegel heran. Auf seinem Gipfel entstand schon vor mehr als 43.000 Jahren ein erster Kessel, eine Caldera. 1815 verlor der Berg einen großen Teil seines Gipfels.',
        en: 'Over a very long time Tambora grew into a cone about 4,000 m high. More than 43,000 years ago a first basin, a caldera, formed on its summit. In 1815 the mountain lost a large part of its summit.',
      },
    ],
    map: baliSumbawaMap(TAMBORA_MAP_GEO, 'tambora', {
      de: 'Die Australische Platte taucht südlich von Bali, Lombok und Sumbawa nach Norden unter die Sunda-Platte ab (Linie mit Zacken). Darüber liegt der Sundabogen mit dem Tambora auf Sumbawa.',
      en: 'South of Bali, Lombok and Sumbawa the Australian Plate sinks northwards beneath the Sunda Plate (line with teeth). The Sunda Arc with Tambora on Sumbawa lies above it.',
    }),
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Tambora von West nach Ost',
      en: 'Cross-section through Tambora from west to east',
    },
    height: 0.8,
    craterWidth: 1.3,
    seaLevel: 280 / 440,
    sides: {
      west: { de: 'West', en: 'West' },
      east: { de: 'Ost', en: 'East' },
    },
    overrides: {
      magma: {
        text: {
          de: 'In der Tiefe unter dem Berg sammelte sich vor 1815 eine riesige Menge Magma. Beim Ausbruch leerte sich die Kammer zu einem großen Teil.',
          en: 'Before 1815 a huge amount of magma collected deep beneath the mountain. The eruption largely emptied the chamber.',
        },
      },
      conduit: {
        text: {
          de: 'Durch den Schlot stieg 1815 das Magma auf. Seitdem gab es nur noch kleine Ausbrüche.',
          en: 'In 1815 the magma rose through the conduit. Since then there have only been small eruptions.',
        },
      },
      crater: {
        label: { de: 'Gipfelcaldera von 1815', en: 'Summit caldera of 1815' },
        text: {
          de: 'Als sich die Magmakammer leerte, brach der Gipfel ein. Der Kessel ist rund 6 km breit und über 1.000 m tief. Auf seinem Boden liegt zeitweise ein See, und Dampf steigt aus Spalten.',
          en: 'When the magma chamber emptied, the summit caved in. The basin is about 6 km wide and more than 1,000 m deep. At times a lake lies on its floor, and steam rises from cracks.',
        },
      },
      layers: {
        text: {
          de: 'Der Kegel besteht aus vielen Lagen von Lava und Asche aus Zehntausenden von Jahren.',
          en: 'The cone is made of many layers of lava and ash from tens of thousands of years.',
        },
      },
      sea: {
        text: {
          de: 'Der Tambora ist von drei Seiten vom Meer umgeben. 1815 erreichten Glutlawinen auf allen Seiten der Halbinsel die Küste.',
          en: 'Tambora is surrounded by the sea on three sides. In 1815 glowing avalanches reached the coast on every side of the peninsula.',
        },
      },
    },
    extraParts: [
      {
        after: 'layers',
        part: {
          id: 'deposits-1815',
          label: { de: 'Ablagerungen von 1815', en: 'Deposits from 1815' },
          text: {
            de: 'Glutlawinen und Asche von 1815 bedecken die Flanken bis zum Meer, stellenweise mehrere Meter dick. Unter ihnen fanden Forschende ein verschüttetes Dorf.',
            en: 'Glowing avalanches and ash from 1815 cover the flanks down to the sea, in places several metres thick. Researchers found a buried village beneath them.',
          },
          shape: {
            d: 'M330 225L300 246L220 276L214 279L214 272L220 269L300 239L326 220Z M630 225L660 246L740 276L746 279L746 272L740 269L660 239L634 220Z',
            material: 'strata',
          },
          marker: [702, 232],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -3910,
      approximate: true,
      text: {
        de: 'Ein früher Ausbruch, nachgewiesen durch seine Ablagerungen.',
        en: 'An early eruption, identified from its deposits.',
      },
    },
    {
      from: -3050,
      approximate: true,
      text: {
        de: 'Ein weiterer Ausbruch, ebenfalls aus seinen Ablagerungen bekannt.',
        en: 'Another eruption, also known from its deposits.',
      },
    },
    {
      from: 740,
      approximate: true,
      text: {
        de: 'Der letzte bekannte Ausbruch vor 1815. Das Jahr ist um bis zu 150 Jahre unsicher.',
        en: 'The last known eruption before 1815. The year is uncertain by up to 150 years.',
      },
    },
    {
      from: 1812,
      to: 1815,
      text: {
        de: 'Ab 1812 wird der Berg unruhig. Am 10. und 11. April 1815 folgt der Höhepunkt: der größte Ausbruch der Geschichte.',
        en: 'From 1812 the mountain becomes restless. The climax follows on 10 and 11 April 1815: the largest eruption in recorded history.',
      },
    },
    {
      from: 1816,
      text: {
        de: 'Das „Jahr ohne Sommer“: Frost im Sommer in Neuengland, Missernten und Hunger in Europa.',
        en: 'The “year without a summer”: summer frosts in New England, crop failures and hunger in Europe.',
      },
    },
    {
      from: 1819,
      text: {
        de: 'Ein kleiner Ausbruch im August.',
        en: 'A small eruption in August.',
      },
    },
    {
      from: 1880,
      approximate: true,
      text: {
        de: 'Am Südwestrand der Caldera wächst der Lavadom Doro Afi Toi, und Lava fließt aus.',
        en: 'At the south-west edge of the caldera the Doro Afi Toi lava dome grows, and lava flows out.',
      },
    },
    {
      from: 1967,
      approximate: true,
      text: {
        de: 'Letzter bekannter Ausbruch: ein kleiner Lavastrom auf dem Boden der Caldera. Das Jahr ist um bis zu 20 Jahre unsicher.',
        en: 'Most recent known eruption: a small lava flow on the caldera floor. The year is uncertain by up to 20 years.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch von 1815', en: 'The 1815 eruption' },
    paragraphs: [
      {
        de: 'Ab 1812 grollte der Berg. Im April 1815 steigerte sich der Ausbruch, und am 10. und 11. April erreichte er seinen Höhepunkt.',
        en: 'From 1812 the mountain rumbled. In April 1815 the eruption intensified, and on 10 and 11 April it reached its climax.',
      },
      {
        de: 'Der Tambora schleuderte über 150 km³ Asche und Bims heraus – zusammengepresst wären das 30 bis 50 km³ festes Gestein. Das ist weit mehr als hundertmal so viel wie beim Mount St. Helens 1980. Glutlawinen fegten auf allen Seiten der Halbinsel bis ins Meer. Als sich die Magmakammer leerte, stürzte der Gipfel ein.',
        en: 'Tambora blasted out more than 150 km³ of ash and pumice – packed together that would be 30 to 50 km³ of solid rock. That is more than a hundred times as much as Mount St. Helens in 1980. Glowing avalanches swept into the sea on every side of the peninsula. When the magma chamber emptied, the summit collapsed.',
      },
      {
        de: 'Durch den Ausbruch selbst starben Tausende Menschen. Noch mehr starben in den folgenden Monaten: Die Asche hatte Felder und Ernten vernichtet, und es folgten Hunger und Krankheiten.',
        en: 'Thousands of people died in the eruption itself. Even more died in the following months: the ash had destroyed fields and crops, and hunger and disease followed.',
      },
      {
        de: 'Der Ausbruch blies große Mengen Schwefel bis in die obere Atmosphäre. Dort bildete er einen feinen Schleier, der weniger Sonnenlicht durchließ. Auf der Nordhalbkugel war es 1816 im Mittel 0,4 bis 0,7 °C kühler.',
        en: 'The eruption blew large amounts of sulphur into the upper atmosphere. There it formed a fine haze that let less sunlight through. In 1816 the Northern Hemisphere was on average 0.4 to 0.7 °C cooler.',
      },
    ],
    note: {
      de: 'Wie viele Menschen insgesamt starben, weiß niemand genau. Die Schätzungen reichen von rund 60.000 bis über 90.000 Toten, die meisten durch Hunger.',
      en: 'No one knows exactly how many people died in total. Estimates range from about 60,000 to more than 90,000 dead, most of them from hunger.',
    },
  },
  people: [
    {
      title: { de: 'Ein verschüttetes Dorf', en: 'A buried village' },
      text: {
        de: '2004 gruben Forschende aus den USA und Indonesien ein Dorf aus, das unter rund 3 m Asche lag. In einem Haus fanden sie die Überreste von zwei Menschen, Bronzeschalen, Tontöpfe und Werkzeuge aus Eisen.',
        en: 'In 2004 researchers from the USA and Indonesia excavated a village that lay under about 3 m of ash. In one house they found the remains of two people, bronze bowls, clay pots and iron tools.',
      },
    },
    {
      title: { de: 'Hunger in Europa', en: 'Hunger in Europe' },
      text: {
        de: 'Der kalte, nasse Sommer 1816 brachte Missernten. In der Schweiz trug er zur letzten Hungersnot des Landes bei. Fachleute nennen diese Zeit die letzte große Versorgungskrise der westlichen Welt.',
        en: 'The cold, wet summer of 1816 brought crop failures. In Switzerland it contributed to the country’s last famine. Scientists call this period the last great subsistence crisis of the Western world.',
      },
    },
    {
      title: { de: 'Frankenstein', en: 'Frankenstein' },
      text: {
        de: 'Im verregneten Sommer 1816 schrieb Mary Shelley ihre Geschichte von Frankenstein. Das trübe Wetter jenes Sommers war eine Folge des Ausbruchs.',
        en: 'In the rainy summer of 1816 Mary Shelley wrote her story of Frankenstein. The gloomy weather of that summer was a consequence of the eruption.',
      },
    },
  ],
  today: {
    asOf: '2026-12-19',
    paragraphs: [
      {
        de: 'Der Tambora ist ruhig, aber nicht erloschen. Auf dem Boden der Caldera steigt Dampf aus Spalten, und zeitweise bildet sich ein See. Sein letzter bekannter Ausbruch war ein kleiner Lavastrom um 1967 (Stand Dezember 2026).',
        en: 'Tambora is quiet but not extinct. Steam rises from cracks on the caldera floor, and at times a lake forms. Its most recent known eruption was a small lava flow around 1967 (as of December 2026).',
      },
      {
        de: '2011 nahmen die Erdbeben unter dem Berg zu, und die Behörden erhöhten die Warnstufe. Ein Ausbruch folgte nicht.',
        en: 'In 2011 the earthquakes beneath the mountain increased, and the authorities raised the alert level. No eruption followed.',
      },
      {
        de: 'Das indonesische Zentrum für Vulkanologie (PVMBG) überwacht den Tambora und veröffentlicht die aktuelle Warnstufe.',
        en: 'Indonesia’s Centre for Volcanology (PVMBG) monitors Tambora and publishes the current alert level.',
      },
    ],
    monitoring: {
      label: {
        de: 'PVMBG – Zentrum für Vulkanologie und Minderung geologischer Gefahren (Indonesien), Plattform MAGMA Indonesia',
        en: 'PVMBG – Centre for Volcanology and Geological Hazard Mitigation (Indonesia), MAGMA Indonesia platform',
      },
      url: 'https://magma.esdm.go.id/',
    },
  },
  visit: [
    {
      title: { de: 'Aufstieg', en: 'Climbing' },
      text: {
        de: 'Vier offizielle Wege führen hinauf: Pancasila, Kawinda To’i, Doro Ncanga und Piong. Ein Führer aus der Gegend wird empfohlen.',
        en: 'Four official routes lead up: Pancasila, Kawinda To’i, Doro Ncanga and Piong. A local guide is recommended.',
      },
    },
    {
      title: { de: 'Am Calderarand', en: 'On the caldera rim' },
      text: {
        de: 'Vom Rand blickt man über 1.000 m tief in den 6 km breiten Kessel, den der Ausbruch von 1815 hinterlassen hat.',
        en: 'From the rim you look more than 1,000 m down into the 6-km-wide basin left by the 1815 eruption.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Die Trockenzeit von etwa Mai bis September. Dann regnet es im Süden Indonesiens am wenigsten.',
        en: 'The dry season from about May to September, when southern Indonesia gets the least rain.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Nur mit Führer gehen, genug Wasser mitnehmen und vor dem Aufbruch die Hinweise des Zentrums für Vulkanologie prüfen.',
        en: 'Only go with a guide, take enough water and check the Centre for Volcanology’s advice before setting off.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Zehnmal Pinatubo', en: 'Ten times Pinatubo' },
      text: {
        de: 'Der Tambora warf 1815 etwa zehnmal so viel Material aus wie der Pinatubo auf den Philippinen 1991.',
        en: 'In 1815 Tambora threw out about ten times as much material as Pinatubo in the Philippines in 1991.',
      },
    },
    {
      title: { de: 'Viel größer als Krakatau', en: 'Much bigger than Krakatoa' },
      text: {
        de: 'Der Tambora warf 1815 sieben- bis achtmal so viel Asche und Bims aus wie Krakatau 1883.',
        en: 'In 1815 Tambora threw out seven to eight times as much ash and pumice as Krakatoa in 1883.',
      },
    },
    {
      title: { de: 'Über 1.000 m verloren', en: 'More than 1,000 m lost' },
      text: {
        de: 'Vor 1815 war der Tambora rund 4.000 m hoch, heute misst er 2.850 m. Der Ausbruch hat ihm über 1.000 m seiner Höhe genommen.',
        en: 'Before 1815 Tambora was about 4,000 m high; today it measures 2,850 m. The eruption took more than 1,000 m off its height.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen lange Ketten von Vulkanen. Der Sundabogen mit dem Tambora ist ein Beispiel dafür.',
        en: 'When one plate sinks beneath another, this is called subduction. Long chains of volcanoes form above such zones. The Sunda Arc with Tambora is one example.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist eine Caldera?', en: 'What is a caldera?' },
      text: {
        de: 'Eine Caldera ist ein großer Kessel. Sie entsteht, wenn sich bei einem gewaltigen Ausbruch die Magmakammer leert und der Vulkan darüber einbricht. Beim Tambora sackte 1815 der ganze Gipfel ab.',
        en: 'A caldera is a large basin. It forms when a huge eruption empties the magma chamber and the volcano above it collapses. At Tambora the whole summit sank in 1815.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Wie Vulkane das Klima kühlen', en: 'How volcanoes cool the climate' },
      text: {
        de: 'Große Ausbrüche blasen Schwefelgase hoch in die Atmosphäre. Dort entstehen winzige Tröpfchen, die einen Teil des Sonnenlichts zurück ins All werfen. Am Boden wird es dann eine Zeit lang kühler.',
        en: 'Large eruptions blow sulphur gases high into the atmosphere. There they form tiny droplets that reflect part of the sunlight back into space. At the ground it then becomes cooler for a while.',
      },
      topic: { de: 'Vulkane und Klima', en: 'Volcanoes and climate' },
    },
  ],
  sources: [
    {
      title: { de: 'Tambora (264040)', en: 'Tambora (264040)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=264040',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Volcano Watch – Infamous Mount Tambora rumbling again',
        en: 'Volcano Watch – Infamous Mount Tambora rumbling again',
      },
      publisher: {
        de: 'U.S. Geological Survey, Hawaiian Volcano Observatory, 29. September 2011',
        en: 'U.S. Geological Survey, Hawaiian Volcano Observatory, 29 September 2011',
      },
      url: 'https://www.usgs.gov/observatories/hvo/news/volcano-watch-infamous-mount-tambora-rumbling-again',
    },
    {
      title: {
        de: 'Mount Tambora Volcano, Sumbawa Island, Indonesia',
        en: 'Mount Tambora Volcano, Sumbawa Island, Indonesia',
      },
      publisher: { de: 'NASA Earth Observatory, 2009', en: 'NASA Earth Observatory, 2009' },
      url: 'https://earthobservatory.nasa.gov/images/39412/mount-tambora-volcano-sumbawa-island-indonesia',
    },
    {
      title: {
        de: 'The Great Tambora Eruption in 1815 and Its Aftermath',
        en: 'The Great Tambora Eruption in 1815 and Its Aftermath',
      },
      publisher: {
        de: 'Stothers, R. B., Science 224 (4654), S. 1191–1198, 1984',
        en: 'Stothers, R. B., Science 224 (4654), pp. 1191–1198, 1984',
      },
      url: 'https://doi.org/10.1126/science.224.4654.1191',
    },
    {
      title: { de: 'Lessons from Tambora', en: 'Lessons from Tambora' },
      publisher: {
        de: 'Brönnimann, S., Grosjean, M., Joos, F., Tinner, W. und Rohr, C., PAGES Magazine 23 (2), S. 69, 2015',
        en: 'Brönnimann, S., Grosjean, M., Joos, F., Tinner, W. and Rohr, C., PAGES Magazine 23 (2), p. 69, 2015',
      },
      url: 'https://doi.org/10.22498/pages.23.2.69',
    },
    {
      title: {
        de: '200th anniversary of Tambora eruption a reminder of volcanic perils',
        en: '200th anniversary of Tambora eruption a reminder of volcanic perils',
      },
      publisher: {
        de: 'Sanders, R., Berkeley News, University of California, 31. März 2015',
        en: 'Sanders, R., Berkeley News, University of California, 31 March 2015',
      },
      url: 'https://news.berkeley.edu/2015/03/31/200th-anniversary-of-tambora-eruption-a-reminder-of-volcanic-perils',
    },
    {
      title: {
        de: 'URI volcanologist discovers lost kingdom of Tambora',
        en: 'URI volcanologist discovers lost kingdom of Tambora',
      },
      publisher: { de: 'University of Rhode Island, 27. Februar 2006', en: 'University of Rhode Island, 27 February 2006' },
      url: 'https://www.uri.edu/news/?p=66845',
    },
    {
      title: {
        de: 'Which volcanic eruptions were the deadliest?',
        en: 'Which volcanic eruptions were the deadliest?',
      },
      publisher: { de: 'U.S. Geological Survey', en: 'U.S. Geological Survey' },
      url: 'https://www.usgs.gov/faqs/which-volcanic-eruptions-were-deadliest',
    },
    {
      title: { de: 'Tambora Mountain', en: 'Tambora Mountain' },
      publisher: {
        de: 'Indonesia.travel, Ministerium für Tourismus der Republik Indonesien',
        en: 'Indonesia.travel, Ministry of Tourism of the Republic of Indonesia',
      },
      url: 'https://www.indonesia.travel/id-id/destination/bali-nusa-tenggara/west-nusa-tenggara/tambora-mountain/',
    },
    {
      title: { de: 'Hore! Pendakian Gunung Tambora Kembali Dibuka', en: 'Hore! Pendakian Gunung Tambora Kembali Dibuka' },
      publisher: {
        de: 'detikBali, nach Angaben des Nationalparks Tambora (Balai Taman Nasional Tambora)',
        en: 'detikBali, based on information from Tambora National Park (Balai Taman Nasional Tambora)',
      },
      url: 'https://www.detik.com/bali/wisata/d-8449793/hore-pendakian-gunung-tambora-kembali-dibuka',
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
      title: {
        de: 'MAGMA Indonesia – Vulkanberichte',
        en: 'MAGMA Indonesia – volcano reports',
      },
      publisher: {
        de: 'Pusat Vulkanologi dan Mitigasi Bencana Geologi (PVMBG), Indonesien',
        en: 'Pusat Vulkanologi dan Mitigasi Bencana Geologi (PVMBG), Indonesia',
      },
      url: 'https://magma.esdm.go.id/',
    },
    TAMBORA_IMAGE_SOURCE,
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
