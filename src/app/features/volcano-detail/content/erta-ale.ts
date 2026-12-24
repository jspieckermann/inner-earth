import { ERTA_ALE_IMAGE, ERTA_ALE_IMAGE_SOURCE } from './erta-ale-image';
import { ERTA_ALE_MAP_GEO } from './erta-ale-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Erta Ale. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 23.12.2026, geprüft von
 * mr-blue am 23.12.2026.
 *
 * Strittig, uneinheitlich belegt oder nicht direkt geprüft und deshalb vorsichtig formuliert:
 * - Höhe: GVP 585 m; La Rosa 2025 ~600 m; 613 m nur Wikipedia → App-Wert 585 m bleibt, im Text „rund 600 m“
 *   nach La Rosa et al. 2025.
 * - Alter des Lavasees: La Rosa et al. 2025: Aufzeichnungen seit den 1940er-Jahren; andere
 *   Quellen nennen 1906 → Text sagt „seit Jahrzehnten“.
 * - Beginn der Spaltenphase 2017: Planet Labs „Mitte Januar“, Moore et al. 2019 „21. Januar“ → Text nennt nur
 *   „Januar 2017“. Ende „bis mindestens Mitte 2019“ (Moore: Juni; Repositorium: Juli 2019) → „bis 2019“.
 * - Lavasee nach Juli 2025: Die Veröffentlichungen beschreiben den Zustand des Sees nach dem Einsturz der Caldera noch
 *   nicht abschließend → Text sagt das ausdrücklich und macht keine Aussage zum heutigen Zustand.
 * - Lavasee 2017: Moore et al. 2019 nennen den See nur VOR dem Ausbruch 2017 stabil; während der Magmagang-Intrusion
 *   sank der Seespiegel deutlich → Text: lief über, sank danach stark ab (ohne Zahl). „Verschwand zeitweise“ ist nicht belegt.
 * - Die GVP-Seite war beim Entwurf nicht abrufbar (Zugriff gesperrt); GVP-Aussagen stützen sich auf die Vulkandaten der App.
 * - Name „rauchender Berg“ und „Tor zur Hölle“ nach der Planet-Labs-Bildbeschreibung; „rauchender Berg“ auch
 *   bei NASA Earth Observatory, „Tor zur Hölle“ eher touristische Überlieferung (offen für das Expertengremium).
 * - Keine amtliche ständige Überwachung belegt: nur Satellitendaten (COMET) und Forschung der Universität Addis Abeba.
 */
export const ERTA_ALE: VolcanoDetailContent = {
  id: 'erta-ale',
  image: {
    ...ERTA_ALE_IMAGE,
    alt: {
      de: 'Blick in den Gipfelkrater des Erta Ale in der Dämmerung: Unten liegt ein Lavasee mit dunkler, erstarrter Kruste, durch deren Risse rot glühende Lava scheint. Ringsum steigen steile, dunkle Kraterwände auf',
      en: 'View into the summit crater of Erta Ale at dusk: below lies a lava lake with a dark, solidified crust, through whose cracks red-glowing lava shines. Steep, dark crater walls rise all around',
    },
  },
  plateSetting: {
    de: 'Über dem Riss, an dem Afrika und Arabien in der Afar-Senke auseinanderdriften',
    en: 'Above the rift where Africa and Arabia drift apart in the Afar Depression',
  },
  essentials: [
    {
      de: 'Der Erta Ale liegt in der Afar-Senke im Nordosten Äthiopiens und ist nur rund 600 m hoch. Die Senke liegt zum Teil unter dem Meeresspiegel.',
      en: 'Erta Ale lies in the Afar Depression in north-eastern Ethiopia and is only about 600 m high. Parts of the depression lie below sea level.',
    },
    {
      de: 'Er ist ein flacher Schildvulkan. Seine Lava ist dünnflüssig und baut breite, sanfte Hänge auf.',
      en: 'It is a low shield volcano. Its lava is runny and builds broad, gentle slopes.',
    },
    {
      de: 'In der Gipfelcaldera lag bis 2025 ein Lavasee, der seit Jahrzehnten beobachtet wurde. Der Berg heißt in der Sprache der Afar „rauchender Berg“.',
      en: 'In the summit caldera a lava lake lay until 2025 that had been observed for decades. In the language of the Afar the mountain is called “smoking mountain”.',
    },
    {
      de: 'Hier reißt die Erdkruste auf: Afrika und Arabien entfernen sich voneinander. Die Kruste ist nur rund 15 km dick.',
      en: 'Here the crust is tearing apart: Africa and Arabia are moving away from each other. The crust is only about 15 km thick.',
    },
    {
      de: 'Am 15. Juli 2025 brach der Vulkan aus: Die Caldera stürzte ein, Asche stieg auf, Magma schob sich unterirdisch rund 36 km nach Süden.',
      en: 'On 15 July 2025 the volcano erupted: the caldera collapsed, ash rose, and magma pushed about 36 km southwards underground.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'In der Afar-Senke im Nordosten Äthiopiens treffen drei Platten aufeinander, die sich voneinander entfernen: die Arabische, die Nubische (Afrikanische) und die Somalische Platte. Das Plattenmodell zeigt hier vereinfacht die Grenze zwischen der Afrikanischen und der Arabischen Platte. An dieser Grenze wird die Kruste auseinandergezogen und dünner, und Magma steigt auf. Forschende nennen die Region einen beginnenden mittelozeanischen Rücken an Land.',
        en: 'In the Afar Depression in north-eastern Ethiopia three plates meet that are moving apart: the Arabian, the Nubian (African) and the Somali plates. The plate model shows the boundary between the African and the Arabian plates here in simplified form. At this boundary the crust is pulled apart and thins, and magma rises. Researchers call the region an incipient mid-ocean ridge on land.',
      },
      {
        de: 'Der Erta Ale gehört zu einem rund 150 km langen und 40 km breiten Rücken aus Vulkanen und Spalten, der Erta-Ale-Kette. Hier dehnt sich der Boden um etwa 14 mm im Jahr, weiter nördlich bei 15° N nur um rund 6 mm. Die Kruste ist mit rund 15 km die dünnste der Afar. Die Kette liegt in einer Senke, in der Salz abgelagert wurde.',
        en: 'Erta Ale belongs to a ridge of volcanoes and fissures about 150 km long and 40 km wide, the Erta Ale Range. Here the ground stretches by about 14 mm a year, further north at 15° N by only about 6 mm. At about 15 km the crust is the thinnest in the Afar. The range lies in a depression where salt was deposited.',
      },
      {
        de: 'Weil die Lava so dünnflüssig ist, wuchs der Erta Ale zu einem flachen Schild. Seine Nachbarn sind zum Teil ebenfalls aktiv: Alu-Dalafilla brach 2008 aus, Hayli Gubbi im November 2025.',
        en: 'Because the lava is so runny, Erta Ale grew into a low shield. Some of its neighbours are active too: Alu-Dalafilla erupted in 2008 and Hayli Gubbi in November 2025.',
      },
    ],
    map: {
      geo: ERTA_ALE_MAP_GEO,
      volcanoes: [
        { id: 'dallol', name: { de: 'Dallol', en: 'Dallol' }, labelOffset: [12, 4] },
        { id: 'alu-dalafilla', name: { de: 'Alu-Dalafilla', en: 'Alu-Dalafilla' }, labelOffset: [8, -12] },
        {
          id: 'erta-ale',
          name: { de: 'Erta Ale', en: 'Erta Ale' },
          main: true,
          labelOffset: [20, -12],
        },
        { id: 'hayli-gubbi', name: { de: 'Hayli Gubbi', en: 'Hayli Gubbi' }, labelOffset: [14, 20] },
        { id: 'afdera', name: { de: 'Afdera', en: 'Afdera' }, labelOffset: [12, 4] },
        { id: 'nabro', name: { de: 'Nabro', en: 'Nabro' }, labelOffset: [12, 4] },
      ],
      motion: {
        from: [470, 190],
        to: [540, 150],
        label: { x: 470, y: 214, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true },
      },
      labels: [
        { x: 20, y: 130, text: { de: 'Afrikanische Platte', en: 'African Plate' }, tone: 'plate' },
        { x: 620, y: 70, text: { de: 'Arabische Platte', en: 'Arabian Plate' }, tone: 'plate', anchor: 'end' },
        { x: 40, y: 400, text: { de: 'Äthiopien', en: 'Ethiopia' }, tone: 'land' },
        { x: 560, y: 410, text: { de: 'Eritrea', en: 'Eritrea' }, tone: 'land' },
      ],
      caption: {
        de: 'In der Afar-Senke driften die Afrikanische und die Arabische Platte auseinander (Linie mit Pfeilen, die von ihr wegzeigen). Das Plattenmodell vereinfacht: Die Fachliteratur nennt zusätzlich die Somalische Platte und den Danakil-Block. Neben dem Erta Ale stehen weitere Vulkane der Kette.',
        en: 'In the Afar Depression the African and Arabian plates drift apart (line with arrows pointing away from it). The plate model simplifies: the research literature also names the Somali Plate and the Danakil Block. Further volcanoes of the range stand next to Erta Ale.',
      },
    },
  },
  structure: crossSectionFromTemplate('shield', {
    title: {
      de: 'Querschnitt durch den Erta Ale von Nordwest nach Südost',
      en: 'Cross-section through Erta Ale from north-west to south-east',
    },
    height: 0.6,
    craterWidth: 1.2,
    sides: {
      west: { de: 'Nordwest · Alu-Dalafilla', en: 'North-west · Alu-Dalafilla' },
      east: { de: 'Südost · Hayli Gubbi', en: 'South-east · Hayli Gubbi' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter dem Erta Ale liegen mehrere Magmaspeicher übereinander, ein flacher und ein tieferer. Sie sind durch Magmagänge verbunden. Die Kruste ist hier nur rund 15 km dick.',
          en: 'Several magma stores lie above one another beneath Erta Ale, a shallow one and a deeper one. Dikes connect them. The crust here is only about 15 km thick.',
        },
      },
      conduit: {
        text: {
          de: 'Durch den Schlot steigt Magma bis in den Lavasee auf. Er bleibt so heiß und flüssig. Sinkt das Magma, fällt auch der Spiegel des Sees.',
          en: 'Magma rises through the conduit into the lava lake and keeps it hot and liquid. When the magma sinks, the level of the lake falls too.',
        },
      },
      crater: {
        label: { de: 'Gipfelcaldera', en: 'Summit caldera' },
        text: {
          de: 'Auf dem Gipfel liegen zwei längliche Einsturzkessel, die Süd- und die Nordcaldera. In der südlichen lag bis 2025 der dauerhafte Lavasee. Beim Ausbruch im Juli 2025 brach die Caldera weiter ein.',
          en: 'Two elongated collapse basins sit on the summit, the southern and the northern caldera. The permanent lava lake lay in the southern one until 2025. In the eruption of July 2025 the caldera collapsed further.',
        },
      },
      flows: {
        text: {
          de: 'Viele dünne Lavaströme bauen den flachen, breiten Schild auf. 2017 und 2025 floss auch Lava über den Rand der Caldera.',
          en: 'Many thin lava flows build the low, broad shield. In 2017 and 2025 lava also flowed over the rim of the caldera.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'lava-lake',
          label: { de: 'Lavasee', en: 'Lava lake' },
          text: {
            de: 'Ein See aus flüssiger Lava in der südlichen Caldera, seit Jahrzehnten beobachtet. Er bleibt nicht immer gleich: 2017 lief er über und sank danach stark ab, als Magma zur Spalte an der Flanke abfloss. 2025 veränderte der Ausbruch die Caldera.',
            en: 'A lake of molten lava in the southern caldera, observed for decades. It does not stay the same: in 2017 it overflowed and then dropped sharply as magma drained to the fissure on the flank. In 2025 the eruption changed the caldera.',
          },
          shape: { d: 'M460 252Q480 250 500 252L496 262Q480 266 464 262Z', material: 'magma' },
          marker: [480, 284],
        },
      },
      {
        after: 'magma',
        part: {
          id: 'dike',
          label: { de: 'Magmagang 2025', en: 'Dike 2025' },
          text: {
            de: 'Im Juli und August 2025 schob sich Magma als schmale Platte, ein Magmagang, rund 36 km nach Süden durch die Kruste. Es waren rund 0,4 km³ Magma. Der Gang ist hier nur schematisch gezeichnet.',
            en: 'In July and August 2025 magma pushed about 36 km southwards through the crust as a thin sheet, a dike. About 0.4 km³ of magma was involved. The dike is drawn here only schematically.',
          },
          shape: { d: 'M590 386L640 374L930 372L930 381L650 383L610 394Z', material: 'magma' },
          marker: [790, 350],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 2008,
      text: {
        de: 'Im November bricht der Nachbarvulkan Alu-Dalafilla aus. Messungen zeigen eine flache, lang gestreckte Magmakammer unter der Erta-Ale-Kette.',
        en: 'In November the neighbouring volcano Alu-Dalafilla erupts. Measurements show a shallow, elongated magma chamber beneath the Erta Ale Range.',
      },
    },
    {
      from: 2010,
      text: {
        de: 'Der Lavasee läuft über.',
        en: 'The lava lake overflows.',
      },
    },
    {
      from: 2017,
      to: 2019,
      text: {
        de: 'Im Januar läuft der Lavasee über. Kurz danach öffnet sich eine Spalte an der Südflanke, aus der Lava bis 2019 fließt. Magma fließt dorthin ab, und der Spiegel des Sees sinkt stark. Allein in der ersten Woche bedeckt neue Lava mehr als 2 km².',
        en: 'In January the lava lake overflows. Soon afterwards a fissure opens on the southern flank, and lava flows from it until 2019. Magma drains towards it and the level of the lake drops sharply. In the first week alone new lava covers more than 2 km².',
      },
    },
    {
      from: 2025,
      text: {
        de: 'Am 15. Juli stürzt die Caldera ein, Asche und Gas steigen auf, Lava fließt über den Rand. Ein Magmagang schiebt sich in 25 Tagen rund 36 km nach Süden. Am 23. November bricht der Nachbar Hayli Gubbi aus, der erste dokumentierte explosive Ausbruch, nach Angaben der NASA.',
        en: 'On 15 July the caldera collapses, ash and gas rise and lava flows over the rim. A dike pushes about 36 km southwards in 25 days. On 23 November the neighbour Hayli Gubbi erupts, the first documented explosive eruption, according to NASA.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Juli 2025: Die Caldera stürzt ein', en: 'July 2025: the caldera collapses' },
    paragraphs: [
      {
        de: 'Am 15. Juli 2025 begann ein Ausbruch, der anders war als die Jahre zuvor. Die Caldera auf dem Gipfel stürzte ein, und aus dem Berg stiegen Asche und Gas auf. Am 15. und 16. Juli floss Lava über den Südrand der Caldera.',
        en: 'On 15 July 2025 an eruption began that was different from the years before. The caldera on the summit collapsed, and ash and gas rose from the mountain. On 15 and 16 July lava flowed over the southern rim of the caldera.',
      },
      {
        de: 'Unter der Erde geschah noch mehr: Ein Magmagang schob sich in rund 25 Tagen etwa 36 km nach Süden und trug rund 0,4 km³ Magma durch die Kruste. Er endete in der Zone bei Afrera. So ein Magmagang ist ein typischer Vorgang an einem Riss, an dem sich Platten trennen.',
        en: 'Even more happened underground: a dike pushed about 36 km southwards in around 25 days and carried about 0.4 km³ of magma through the crust. It ended in the zone near Afrera. Such a dike is a typical process at a rift where plates separate.',
      },
    ],
    note: {
      de: 'Wie der Lavasee nach dem Einsturz aussieht, ist in den Fachveröffentlichungen noch nicht abschließend beschrieben. Der Text macht dazu deshalb keine Aussage.',
      en: 'What the lava lake looks like after the collapse has not yet been conclusively described in the research literature. The text therefore makes no statement on it.',
    },
  },
  people: [
    {
      title: { de: 'Salz aus der Senke', en: 'Salt from the depression' },
      text: {
        de: 'Die Afar schneiden seit Jahrhunderten Salzplatten aus dem Boden der Senke. Kamele tragen sie mehrere Tage durch die Wüste bis zu einer Marktstadt, von dort geht das Salz mit Lastwagen weiter.',
        en: 'The Afar have cut slabs of salt from the floor of the depression for centuries. Camels carry them for several days across the desert to a market town, from where trucks take the salt on.',
      },
    },
    {
      title: { de: 'Rauchender Berg, Tor zur Hölle', en: 'Smoking mountain, gateway to hell' },
      text: {
        de: 'Die Afar nennen den Berg „rauchender Berg“, einen seiner Krater „Tor zur Hölle“.',
        en: 'The Afar call the mountain “smoking mountain” and one of its craters “gateway to hell”.',
      },
    },
    {
      title: { de: 'Ein Ozean im Entstehen?', en: 'An ocean in the making?' },
      text: {
        de: 'Forschende untersuchen hier, wie ein Kontinent zerreißt. Sie nennen die Afar einen beginnenden mittelozeanischen Rücken an Land, an dem sich Afrika und Arabien trennen.',
        en: 'Researchers study here how a continent tears apart. They call the Afar an incipient mid-ocean ridge on land, where Africa and Arabia separate.',
      },
    },
  ],
  today: {
    asOf: '2026-12-23',
    paragraphs: [
      {
        de: 'Eine ständige amtliche Überwachung des Erta Ale ist nicht belegt. Beobachtet wird er vor allem aus dem All: Radarsatelliten messen, wie sich der Boden hebt und senkt, und Wärmebilder zeigen Lava. Forschende der Universität Addis Abeba arbeiten dabei mit internationalen Teams zusammen. Fachleute weisen darauf hin, dass es in Äthiopien schwierig ist, Messnetze am Boden zu betreiben und auszubauen.',
        en: 'Continuous official monitoring of Erta Ale is not documented. It is watched mainly from space: radar satellites measure how the ground rises and falls, and thermal images show lava. Researchers from Addis Ababa University work on this together with international teams. Experts point out that it is difficult in Ethiopia to run and expand ground-based monitoring networks.',
      },
      {
        de: 'Vor dem Ausbruch im Juli 2025 verlor ein Magmaspeicher in rund 7 km Tiefe seit 2018 an Volumen; ab 2020 öffnete sich unter der Nordcaldera ein Magmagang. Diese Signale deutet eine Studie von 2025 rückblickend aus Satellitendaten. Eine Vorhersage, wann der Vulkan wieder ausbricht, ist nicht möglich.',
        en: 'Before the eruption in July 2025 a magma store at about 7 km depth had been losing volume since 2018; from 2020 a dike opened beneath the northern caldera. A 2025 study interprets these signals in hindsight from satellite data. It is not possible to forecast when the volcano will erupt again.',
      },
      {
        de: 'Die Gefahren sind Lava, Asche und Gase in der Nähe der Caldera sowie die große Hitze in der Senke. Der Stand der Lavasee-Aktivität ändert sich; aktuelle Meldungen gibt das GVP.',
        en: 'The hazards are lava, ash and gases near the caldera, and the great heat in the depression. The state of the lava lake changes; the GVP publishes current reports.',
      },
    ],
    monitoring: {
      label: {
        de: 'COMET: Satellitenüberwachung des Erta Ale (mit Universität Addis Abeba)',
        en: 'COMET: satellite monitoring of Erta Ale (with Addis Ababa University)',
      },
      url: 'https://comet.nerc.ac.uk/comet-volcano-portal/volcano-index/Africa%20and%20Red%20Sea/Ethiopia/221080',
    },
  },
  visit: [
    {
      title: { de: 'Die Senke', en: 'The depression' },
      text: {
        de: 'Die Afar-Senke gehört zu den heißesten Orten der Erde; im Sommer steigt die Temperatur über 48 °C. Teile liegen mehr als 90 m unter dem Meeresspiegel.',
        en: 'The Afar Depression is one of the hottest places on Earth; in summer temperatures climb above 48 °C. Parts lie more than 90 m below sea level.',
      },
    },
    {
      title: { de: 'Der Vulkan', en: 'The volcano' },
      text: {
        de: 'Ob ein Lavasee zu sehen ist, ändert sich; der Ausbruch 2025 hat die Caldera verändert. Wer reist, sollte sich bei Anbietern und amtlichen Stellen nach dem aktuellen Zustand erkundigen.',
        en: 'Whether a lava lake can be seen changes; the 2025 eruption altered the caldera. Anyone travelling should ask operators and official bodies about the current state.',
      },
    },
    {
      title: { de: 'Reisehinweise', en: 'Travel advice' },
      text: {
        de: 'Aktuelle Auskünfte zu Einreise, Gesundheit und Sicherheit geben die amtlichen Stellen, in Deutschland das Auswärtige Amt.',
        en: 'Up-to-date information on entry, health and safety comes from the official authorities, in Germany the Federal Foreign Office.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Unter dem Meeresspiegel', en: 'Below sea level' },
      text: {
        de: 'Von der Afrera-Ebene bis zum Gipfel sind es nur rund 680 m: Die Ebene liegt etwa 80 m unter dem Meeresspiegel, der Gipfel rund 600 m darüber.',
        en: 'From the Afrera plain to the summit it is only about 680 m: the plain lies about 80 m below sea level, and the summit about 600 m above it.',
      },
    },
    {
      title: { de: 'Dünne Kruste', en: 'Thin crust' },
      text: {
        de: 'Unter dem Erta Ale ist die Erdkruste nur rund 15 km dick. Damit ist sie die dünnste der Afar. Kontinentale Kruste ist sonst meist deutlich dicker.',
        en: 'Beneath Erta Ale the crust is only about 15 km thick. That makes it the thinnest in the Afar. Continental crust is otherwise usually much thicker.',
      },
    },
    {
      title: { de: 'Ein Nachbar bricht aus', en: 'A neighbour erupts' },
      text: {
        de: 'Am 23. November 2025 brach rund 12 km süd-südöstlich der Hayli Gubbi aus. Es war der erste dokumentierte explosive Ausbruch, nach Angaben der NASA.',
        en: 'On 23 November 2025 Hayli Gubbi, about 12 km to the south-south-east, erupted. It was the first documented explosive eruption, according to NASA.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Wie entsteht ein neuer Ozean?', en: 'How does a new ocean form?' },
      text: {
        de: 'Wo ein Kontinent zerreißt, sinkt der Boden ab, Magma steigt auf, und es entsteht ein Rücken, an dem neuer Meeresboden wächst. Im Roten Meer ist das bereits geschehen; in der Afar-Senke kann man den Vorgang an Land untersuchen.',
        en: 'Where a continent tears apart the ground sinks, magma rises and a ridge forms where new seafloor grows. In the Red Sea this has already happened; in the Afar Depression the process can be studied on land.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Schildvulkan?', en: 'What is a shield volcano?' },
      text: {
        de: 'Dünnflüssige Lava fließt weit, bevor sie erstarrt. Viele Ströme bauen so einen flachen, breiten Berg wie einen Schild. Der Erta Ale ist ein Beispiel.',
        en: 'Runny lava flows far before it solidifies. Many flows build a low, broad mountain like a shield. Erta Ale is an example.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
  ],
  sources: [
    {
      title: { de: 'Erta Ale (221080)', en: 'Erta Ale (221080)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=221080',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Segmented dike intrusion linked to multi-level magma storage during and before the 2025 eruption at Erta Ale (East Africa)',
        en: 'Segmented dike intrusion linked to multi-level magma storage during and before the 2025 eruption at Erta Ale (East Africa)',
      },
      publisher: {
        de: 'La Rosa, A., Pagli, C., Keir, D., Ayele, A., Wang, H., Rivalta, E. und Lewi, E., Frontiers in Earth Science 13, 2025',
        en: 'La Rosa, A., Pagli, C., Keir, D., Ayele, A., Wang, H., Rivalta, E. and Lewi, E., Frontiers in Earth Science 13, 2025',
      },
      url: 'https://doi.org/10.3389/feart.2025.1719687',
    },
    {
      title: {
        de: 'The 2017 eruption of Erta ’Ale volcano, Ethiopia: insights into the shallow axial plumbing system of an incipient mid-ocean ridge',
        en: 'The 2017 eruption of Erta ’Ale volcano, Ethiopia: insights into the shallow axial plumbing system of an incipient mid-ocean ridge',
      },
      publisher: {
        de: 'Moore, C., Wright, T., Hooper, A. und Biggs, J., Geochemistry, Geophysics, Geosystems 20 (12), S. 5727–5743, 2019',
        en: 'Moore, C., Wright, T., Hooper, A. and Biggs, J., Geochemistry, Geophysics, Geosystems 20 (12), pp. 5727–5743, 2019',
      },
      url: 'https://doi.org/10.1029/2019GC008692',
    },
    {
      title: {
        de: 'Shallow axial magma chamber at the slow-spreading Erta Ale Ridge',
        en: 'Shallow axial magma chamber at the slow-spreading Erta Ale Ridge',
      },
      publisher: {
        de: 'Pagli, C., Wright, T. J., Ebinger, C. J. u. a., Nature Geoscience 5, S. 284–288, 2012',
        en: 'Pagli, C., Wright, T. J., Ebinger, C. J. et al., Nature Geoscience 5, pp. 284–288, 2012',
      },
      url: 'https://doi.org/10.1038/ngeo1414',
    },
    {
      title: {
        de: 'Erta Ale, Ethiopia (23. Januar 2017)',
        en: 'Erta Ale, Ethiopia (23 January 2017)',
      },
      publisher: { de: 'Planet Labs, Galerie', en: 'Planet Labs gallery' },
      url: 'https://www.planet.com/gallery/ertaale-20170123/',
    },
    {
      title: {
        de: 'Hayli Gubbi’s Explosive First Impression',
        en: 'Hayli Gubbi’s Explosive First Impression',
      },
      publisher: { de: 'NASA Earth Observatory', en: 'NASA Earth Observatory' },
      url: 'https://science.nasa.gov/earth/earth-observatory/hayli-gubbis-explosive-first-impression',
    },
    {
      title: {
        de: 'COMET Event Response Report 2.2: Erta Ale (Juli 2025)',
        en: 'COMET Event Response Report 2.2: Erta Ale (July 2025)',
      },
      publisher: {
        de: 'COMET, Centre for the Observation and Modelling of Earthquakes, Volcanoes and Tectonics (NERC, Großbritannien)',
        en: 'COMET, Centre for the Observation and Modelling of Earthquakes, Volcanoes and Tectonics (NERC, UK)',
      },
      url: 'https://comet.nerc.ac.uk/wp-content/uploads/2025/07/COMET_EventReport2.2_ErtaAle.pdf',
    },
    {
      title: {
        de: 'Pictures: Ethiopia’s Extreme Salt Mines',
        en: 'Pictures: Ethiopia’s Extreme Salt Mines',
      },
      publisher: {
        de: 'National Geographic, 25. Mai 2013 (Katia Andreassi)',
        en: 'National Geographic, 25 May 2013 (Katia Andreassi)',
      },
      url: 'https://www.nationalgeographic.com/travel/article/130525-salt-ethiopia-mining-extreme-volcano-heat-transportation',
    },
    ERTA_ALE_IMAGE_SOURCE,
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
