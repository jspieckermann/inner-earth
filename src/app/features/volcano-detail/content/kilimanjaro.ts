import { KILIMANJARO_IMAGE, KILIMANJARO_IMAGE_SOURCE } from './kilimanjaro-image';
import { KILIMANJARO_MAP_GEO } from './kilimanjaro-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Kilimandscharo. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 23.12.2026, geprüft von
 * mr-blue am 23.12.2026.
 *
 * Strittig, uneinheitlich belegt oder nicht direkt geprüft und deshalb vorsichtig formuliert:
 * - Letzte Tätigkeit: „rund 150.000 bis 200.000 Jahre“ nach dem GVP-Bericht von 2013 und Nonnotte et al. 2008
 *   (Kibo-Kegel 274–170 ka, Vulkanismus eventuell bis 150 ka). Kein historischer Ausbruch belegt; das GVP nennt die
 *   Angabe „vor rund 200 Jahren“ unbelegt.
 * - Die GVP-Seite selbst war beim Entwurf nicht abrufbar (Zugriff gesperrt); die Aussagen zum GVP stützen sich auf den
 *   Bericht BGVN 2013-04 (Suchtreffer) und die Vulkandaten der App. Abgleich mit dem GVP selbst steht aus.
 * - Eisfläche: 1,76 km² (2011) nach Cullen et al. 2013; die IUCN nennt für einen späteren Stand rund 0,98 km² und
 *   einen Verlust von 88,3 % von 1912 bis 2013. Der Text nennt die Studie mit Jahr und macht keine eigene Vorhersage.
 * - Höhe von Mawenzi „rund 5.150 m“: nur aus allgemeinen Quellen, keine amtliche Angabe → nicht im Text.
 * - Zugelassener Führer für die Besteigung: Regel nach mehreren Reiseinformationen, nicht von TANAPA belegt → vorsichtig.
 * - Plattenzuordnung: PB2002 führt nur die Somalische Platte; die Fachliteratur kennt zwischen den Grabenarmen die
 *   Victoria-Mikroplatte (Saria et al. 2014).
 *
 * Offen für das Expertengremium:
 * - Kein berühmter Ausbruch belegt: Der Abschnitt beschreibt stattdessen den Aufbau des Kibo.
 */
export const KILIMANJARO: VolcanoDetailContent = {
  id: 'kilimanjaro',
  image: {
    ...KILIMANJARO_IMAGE,
    alt: {
      de: 'Der Kilimandscharo mit dem schneebedeckten, breiten Gipfel des Kibo rechts und dem zackigen Mawenzi links, dazwischen ein Waldstreifen; im Vordergrund ein grünes Maisfeld unter blauem Himmel',
      en: 'Kilimanjaro with the broad, snow-covered summit of Kibo on the right and the jagged peak of Mawenzi on the left, with a strip of forest between them; a green maize field lies in the foreground under a blue sky',
    },
  },
  plateSetting: {
    de: 'Am Rand des östlichen Arms des Ostafrikanischen Grabens, wo Ostafrika langsam auseinanderbricht',
    en: 'On the edge of the eastern arm of the East African Rift, where East Africa is slowly breaking apart',
  },
  essentials: [
    {
      de: 'Der Kilimandscharo ist mit 5.895 m der höchste Berg Afrikas und einer der größten frei stehenden Vulkanberge der Erde. Er liegt im Norden Tansanias.',
      en: 'At 5,895 m Kilimanjaro is Africa’s highest mountain and one of the largest free-standing volcanic mountains on Earth. It lies in northern Tanzania.',
    },
    {
      de: 'Er besteht aus drei Vulkanen: Shira, Mawenzi und Kibo. Kibo ist der höchste und der jüngste.',
      en: 'It is made up of three volcanoes: Shira, Mawenzi and Kibo. Kibo is the highest and the youngest.',
    },
    {
      de: 'Seine letzte vulkanische Tätigkeit liegt rund 150.000 bis 200.000 Jahre zurück. Aus Spalten im Gipfelkrater steigen aber bis heute Gase auf.',
      en: 'Its last volcanic activity was about 150,000 to 200,000 years ago. Gases still rise from cracks in the summit crater today.',
    },
    {
      de: 'Trotz der Nähe zum Äquator liegt am Gipfel Eis. Es bedeckte 1912 noch 11,4 km², 2011 nur noch 1,76 km².',
      en: 'Despite the closeness to the equator there is ice on the summit. It covered 11.4 km² in 1912 but only 1.76 km² in 2011.',
    },
    {
      de: 'Der Berg ist Nationalpark und seit 1987 UNESCO-Welterbe.',
      en: 'The mountain is a national park and has been a UNESCO World Heritage Site since 1987.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Quer durch Ostafrika wird der Kontinent auseinandergezogen. Die Erdkruste dehnt sich und wird dünner; Gesteinsblöcke sinken ab, und es entsteht ein langer Graben, der Ostafrikanische Graben. Nach der Geological Society begann diese Dehnung vor rund 22 bis 25 Millionen Jahren und dauert an. Auf beiden Seiten des Grabens driften die Nubische (Afrikanische) und die Somalische Platte langsam auseinander.',
        en: 'Across East Africa the continent is being pulled apart. The crust stretches and thins; blocks of rock sink, and a long trench forms: the East African Rift. According to the Geological Society, this stretching began about 22 to 25 million years ago and is still going on. On either side of the rift the Nubian (African) and Somali plates are slowly drifting apart.',
      },
      {
        de: 'Der Graben teilt sich in einen östlichen und einen westlichen Arm. Am östlichen Rand des Grabens, im Norden Tansanias, stehen rund 20 Vulkane. Der Kilimandscharo ist der größte von ihnen. Zwischen den beiden Armen liegt nach der Fachliteratur eine kleine eigene Platte, die Victoria-Mikroplatte.',
        en: 'The rift splits into an eastern and a western arm. About 20 volcanoes stand on the eastern edge of the rift in northern Tanzania. Kilimanjaro is the largest of them. Between the two arms, the research literature places a small plate of its own, the Victoria microplate.',
      },
      {
        de: 'Der Berg wuchs in Etappen. Vor rund 2,5 Millionen Jahren begann der Vulkanismus am Shira. Später verlagerte er sich nach Osten: Vor rund einer Million Jahren entstanden Mawenzi und Kibo nebeneinander. Mawenzi erlosch, Kibo blieb länger aktiv und baute den heutigen Gipfelkegel.',
        en: 'The mountain grew in stages. About 2.5 million years ago volcanic activity began at Shira. Later it moved eastwards: about one million years ago Mawenzi and Kibo formed side by side. Mawenzi went extinct, while Kibo stayed active longer and built today’s summit cone.',
      },
    ],
    map: {
      geo: KILIMANJARO_MAP_GEO,
      volcanoes: [
        {
          id: 'lengai-ol-doinyo',
          name: { de: 'Ol Doinyo Lengai', en: 'Ol Doinyo Lengai' },
          labelOffset: [12, 20],
        },
        {
          id: 'meru',
          name: { de: 'Meru', en: 'Meru' },
          labelOffset: [-12, 22],
          labelAnchor: 'end',
        },
        {
          id: 'kilimanjaro',
          name: { de: 'Kilimandscharo', en: 'Kilimanjaro' },
          main: true,
          labelOffset: [16, -16],
        },
        { id: 'chyulu-hills', name: { de: 'Chyulu Hills', en: 'Chyulu Hills' }, labelOffset: [12, 4] },
      ],
      motion: {
        from: [452, 392],
        to: [524, 392],
        label: { x: 452, y: 416, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true },
      },
      labels: [
        { x: 520, y: 72, text: { de: 'Kenia', en: 'Kenya' }, tone: 'land', anchor: 'middle' },
        { x: 40, y: 380, text: { de: 'Tansania', en: 'Tanzania' }, tone: 'land' },
        {
          x: 620,
          y: 452,
          text: { de: 'Somalische Platte', en: 'Somali Plate' },
          tone: 'plate',
          anchor: 'end',
        },
      ],
      caption: {
        de: 'Der Kilimandscharo liegt am Rand des östlichen Arms des Ostafrikanischen Grabens. Das Plattenmodell (PB2002) führt diesen Arm nicht als Plattengrenze, deshalb zeigt die Karte keine Grenze. Nach dem Modell liegt der Berg auf der Somalischen Platte, die sich vom übrigen Afrika nach Osten entfernt. Meru und Ol Doinyo Lengai stehen im selben Grabenbereich.',
        en: 'Kilimanjaro lies on the edge of the eastern arm of the East African Rift. The plate model (PB2002) does not list this arm as a plate boundary, so the map shows no boundary. According to the model the mountain sits on the Somali Plate, which is moving away from the rest of Africa to the east. Meru and Ol Doinyo Lengai stand in the same part of the rift.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Kilimandscharo von West nach Ost',
      en: 'Cross-section through Kilimanjaro from west to east',
    },
    height: 1.08,
    sides: {
      west: { de: 'West · Shira', en: 'West · Shira' },
      east: { de: 'Ost · Mawenzi', en: 'East · Mawenzi' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Die Kammer ist nur schematisch gezeichnet. Gase steigen aus der Tiefe bis zum Gipfel auf. Ob und wie viel Magma noch unter dem Berg liegt, ist nicht gemessen.',
          en: 'The chamber is drawn only schematically. Gases rise from depth up to the summit. Whether, and how much, magma is still under the mountain has not been measured.',
        },
      },
      conduit: {
        text: {
          de: 'Auf diesem Weg stieg früher Magma aus der Tiefe zum Gipfel auf. Heute entweichen hier Gase.',
          en: 'Magma once rose from depth to the summit along this path. Today gases escape here.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Auf dem Kibo sitzen mehrere Krater ineinander. Der jüngste Teil ist rund 150.000 bis 200.000 Jahre alt. An mehreren Stellen steigen Gase aus Spalten, den Fumarolen.',
          en: 'Several craters sit inside one another on Kibo. The youngest part is about 150,000 to 200,000 years old. At several places gases rise from cracks called fumaroles.',
        },
        marker: [480, 26],
      },
      layers: {
        text: {
          de: 'Der Kegel besteht aus vielen Lagen von Lava und Asche. Der Shira im Westen brach zu einer Caldera ein; ihr Rand bildet heute den Shira-Rücken.',
          en: 'The cone is made of many layers of lava and ash. Shira in the west collapsed into a caldera; its rim now forms the Shira Ridge.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'ice',
          label: { de: 'Gletscher und Eisfelder', en: 'Glaciers and icefields' },
          text: {
            de: 'Auf dem Gipfel des Kibo liegen Reste von Gletschern. Ihre Fläche schrumpfte von 11,4 km² im Jahr 1912 auf 1,76 km² im Jahr 2011.',
            en: 'Remnants of glaciers lie on top of Kibo. Their area shrank from 11.4 km² in 1912 to 1.76 km² in 2011.',
          },
          shape: {
            d: 'M416 94.8L440 60.2L456 45.1L457 46.2L457 55.2L456 54.1L440 69.2L416 103.8Z M503 46.2L504 45.1L520 60.2L548 100.6L548 109.6L520 69.2L504 54.1L503 55.2Z',
            material: 'ice',
          },
          marker: [424, 120],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'mawenzi',
          label: { de: 'Mawenzi', en: 'Mawenzi' },
          text: {
            de: 'Der zweite Gipfel liegt östlich von Kibo. Mawenzi ist erloschen und stark abgetragen; seine jüngsten Gesteine sind rund 450.000 bis 490.000 Jahre alt. Deshalb ragt er zackig auf.',
            en: 'The second peak lies east of Kibo. Mawenzi is extinct and heavily eroded; its youngest rocks are about 450,000 to 490,000 years old. That is why it rises in jagged form.',
          },
          shape: {
            d: 'M612 181.6L646 190L668 165L688 142L702 150L722 176L748 214L770 236L790 279.5L770 274.7L740 267.6L700 247.1L660 226.6L612 181.6Z',
            material: 'strata',
          },
          marker: [690, 205],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -2500000,
      approximate: true,
      text: {
        de: 'Vor rund 2,5 Millionen Jahren: Der Vulkanismus beginnt am Shira, dem ältesten der drei Vulkane.',
        en: 'About 2.5 million years ago: volcanic activity begins at Shira, the oldest of the three volcanoes.',
      },
    },
    {
      from: -1900000,
      approximate: true,
      text: {
        de: 'Vor rund 1,9 Millionen Jahren: Die letzten wichtigen Phasen am Shira enden. Danach bricht der nördliche Teil des Vulkans ein.',
        en: 'About 1.9 million years ago: the last major phases at Shira come to an end. After that the northern part of the volcano collapses.',
      },
    },
    {
      from: -1000000,
      approximate: true,
      text: {
        de: 'Vor rund einer Million Jahren: Die Tätigkeit verlagert sich nach Osten, Mawenzi und Kibo beginnen zu wachsen.',
        en: 'About one million years ago: activity moves eastwards and Mawenzi and Kibo begin to grow.',
      },
    },
    {
      from: -492000,
      to: -448000,
      approximate: true,
      text: {
        de: 'Vor rund 490.000 bis 450.000 Jahren: Die jüngsten Gesteine des Mawenzi entstehen. Danach erlischt er.',
        en: 'About 490,000 to 450,000 years ago: the youngest rocks of Mawenzi form. After that it goes extinct.',
      },
    },
    {
      from: -274000,
      to: -170000,
      approximate: true,
      text: {
        de: 'Vor rund 274.000 bis 170.000 Jahren: Kibo baut seinen heutigen Gipfelkegel auf.',
        en: 'About 274,000 to 170,000 years ago: Kibo builds its present summit cone.',
      },
    },
    {
      from: -175000,
      approximate: true,
      text: {
        de: 'Vor rund 150.000 bis 200.000 Jahren: letzte bekannte vulkanische Tätigkeit. Der heutige Gipfelkrater, die inneren Krater und Kegel an den Flanken entstehen.',
        en: 'About 150,000 to 200,000 years ago: last known volcanic activity. Today’s summit crater, the inner craters and cones on the flanks form.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Wie Kibo seinen Gipfel baute', en: 'How Kibo built its summit' },
    paragraphs: [
      {
        de: 'Vom Kilimandscharo ist kein Ausbruch bekannt, den Menschen erlebt oder aufgeschrieben haben. Seine letzte Tätigkeit liegt nach Altersmessungen an Gestein rund 150.000 bis 200.000 Jahre zurück, vor der letzten Eiszeit.',
        en: 'No eruption of Kilimanjaro is known that people witnessed or wrote down. Rock dating puts its last activity about 150,000 to 200,000 years ago, before the last ice age.',
      },
      {
        de: 'Damals erreichte der Kibo seine heutige Gestalt. Es entstanden der Gipfelkrater, mehrere ineinander liegende innere Krater und kleine Kegel an den Flanken. Der Ausbruchsort lag am Gipfel und an Spalten seitlich davon.',
        en: 'That was when Kibo reached its present shape. The summit crater formed, together with several craters nested inside one another and small cones on the flanks. Eruptions came from the summit and from cracks to its sides.',
      },
    ],
    note: {
      de: 'Immer wieder heißt es, der Berg sei zuletzt vor rund 200 Jahren ausgebrochen. Das GVP kennt keinen Beleg dafür, weder in der geologischen noch in der anthropologischen Fachliteratur.',
      en: 'It is often said that the mountain last erupted about 200 years ago. The GVP knows of no evidence for this, either in the geological or in the anthropological literature.',
    },
  },
  people: [
    {
      title: { de: 'Gärten am Berg', en: 'Gardens on the mountain' },
      text: {
        de: 'An den Hängen leben die Chagga. In ihren Hausgärten, den Kihamba, wachsen Bananen, darunter Kaffee und Gemüse. Wasser aus dem Bergwald leiten Gräben bis zu den Feldern. Kaffee ist bis heute die wichtigste Verkaufsfrucht.',
        en: 'The Chagga live on the slopes. In their home gardens, the kihamba, bananas grow with coffee and vegetables beneath them. Channels carry water from the mountain forest to the fields. Coffee is still the main cash crop.',
      },
    },
    {
      title: { de: 'Ein Wasserspeicher', en: 'A water store' },
      text: {
        de: 'Der Berg fängt Wasser für den Süden Kenias und den Norden Tansanias auf. Deshalb schützt ihn ein Nationalpark, der seit 1987 zum Welterbe zählt.',
        en: 'The mountain catches water for southern Kenya and northern Tanzania. That is why a national park protects it, which has been a World Heritage Site since 1987.',
      },
    },
    {
      title: { de: 'Feuer im Bergwald', en: 'Fire in the mountain forest' },
      text: {
        de: 'Brände haben seit 1880 rund 300 km² Bergwald zerstört. 2020 und 2022 verbrannten etwa 100 km². Die meisten Feuer entzünden Menschen.',
        en: 'Fires have destroyed about 300 km² of mountain forest since 1880. About 100 km² burned in 2020 and 2022. Most fires are started by people.',
      },
    },
  ],
  today: {
    asOf: '2026-12-23',
    paragraphs: [
      {
        de: 'Das GVP kennt keinen Ausbruch des Kilimandscharo in den letzten 10.000 Jahren und beschrieb den Berg 2013 als ruhend. Fumarolen im Gipfelkrater zeigen aber, dass noch Gas aufsteigt. 2013 sagte ein Tourveranstalter zu, Farbe und Geruch der Gase zu notieren.',
        en: 'The GVP knows of no eruption of Kilimanjaro in the last 10,000 years and described the mountain as dormant in 2013. Fumaroles in the summit crater show, however, that gas still rises. In 2013 a tour operator agreed to note the colour and smell of the gases.',
      },
      {
        de: 'Eine ständige Überwachung gab es nach einem Bericht des British Geological Survey von 2014 an den Vulkanen im Norden Tansanias nicht. Für Rat bei Vulkanausbrüchen ist der Geologische Dienst Tansanias (GST) zuständig. Er hat zuletzt Messstationen am Ol Doinyo Lengai aufgebaut. Für den Kilimandscharo selbst ist keine ständige Überwachung belegt.',
        en: 'According to a 2014 report by the British Geological Survey there was no continuous monitoring at the volcanoes of northern Tanzania. The Geological Survey of Tanzania (GST) is responsible for advice during volcanic eruptions. It has recently set up measuring stations at Ol Doinyo Lengai. For Kilimanjaro itself no continuous monitoring is documented.',
      },
      {
        de: 'Das Eis schrumpft. Eine Studie von 2013 maß 1,76 km² für das Jahr 2011, rund 85 Prozent weniger als 1912. Aus dem bisherigen Rückgang rechneten die Forschenden hoch: Bleibt das Klima wie heute, ist das Eis auf dem Plateau wohl bis 2040 verschwunden, und nach 2060 dürfte kein Eis mehr übrig sein. Das ist eine Hochrechnung, keine sichere Vorhersage. Als Hauptgrund nennt die IUCN den Klimawandel.',
        en: 'The ice is shrinking. A 2013 study measured 1.76 km² for the year 2011, about 85 per cent less than in 1912. From the decline so far the researchers projected: if the climate stays as it is, the ice on the plateau will probably be gone by 2040, and after 2060 no ice should be left. This is a projection, not a certain forecast. The IUCN names climate change as the main cause.',
      },
    ],
    monitoring: {
      label: {
        de: 'Geological Survey of Tanzania (GST)',
        en: 'Geological Survey of Tanzania (GST)',
      },
      url: 'https://www.gst.go.tz/',
    },
  },
  visit: [
    {
      title: { de: 'Besteigung', en: 'Climbing' },
      text: {
        de: 'Der Berg liegt im Nationalpark; dessen Regeln gelten für jede Besteigung. Dazu gehört nach mehreren Reiseinformationen ein zugelassener Führer. Die Routen dauern mehrere Tage, weil sich der Körper an die Höhe gewöhnen muss.',
        en: 'The mountain lies in a national park, and its rules apply to every climb. According to several travel guides this includes a licensed guide. The routes take several days because the body has to get used to the altitude.',
      },
    },
    {
      title: { de: 'Höhe', en: 'Altitude' },
      text: {
        de: 'Der Gipfel liegt über 5.800 m. Die Luft ist dort dünn, und Wetter und Kälte können schnell umschlagen. Gute Vorbereitung und Zeit zur Anpassung sind wichtig.',
        en: 'The summit is above 5,800 m. The air is thin there, and weather and cold can change quickly. Good preparation and time to acclimatise matter.',
      },
    },
    {
      title: { de: 'Reisehinweise', en: 'Travel advice' },
      text: {
        de: 'Aktuelle Auskünfte zu Einreise, Gesundheit und Sicherheit geben die amtlichen Stellen, in Deutschland das Auswärtige Amt. Genaue Regeln und Gebühren nennt die Parkverwaltung TANAPA.',
        en: 'Up-to-date information on entry, health and safety comes from the official authorities, in Germany the Federal Foreign Office. The park authority TANAPA gives the exact rules and fees.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Ein Berg so groß wie eine Region', en: 'A mountain as big as a region' },
      text: {
        de: 'Der Berg bedeckt fast 4.000 km². Das ist mehr als das Vierfache der Fläche Berlins.',
        en: 'The mountain covers almost 4,000 km². That is more than four times the area of Berlin.',
      },
    },
    {
      title: { de: 'Die Nase als Messgerät', en: 'The nose as a measuring device' },
      text: {
        de: 'Wo keine Messstationen stehen, helfen Beobachter: 2013 sagte ein Tourveranstalter zu, Farbe und Geruch der Fumarolen aufzuschreiben.',
        en: 'Where there are no measuring stations, observers help: in 2013 a tour operator agreed to write down the colour and smell of the fumaroles.',
      },
    },
    {
      title: { de: 'Bergwald bis hoch hinauf', en: 'Forest high up the slope' },
      text: {
        de: 'Am Kilimandscharo wächst Afrikas höchster Wald, ein Nebelwald in rund 4.000 m Höhe.',
        en: 'Africa’s highest forest grows on Kilimanjaro, a cloud forest at about 4,000 m.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Was ist ein Grabenbruch?', en: 'What is a rift?' },
      text: {
        de: 'Wo ein Kontinent auseinandergezogen wird, sinkt ein Streifen der Erdkruste ab, und es entsteht ein Graben. Magma steigt in den Rissen auf. Der Kilimandscharo ist ein Vulkan an so einem Graben, nicht an einer Subduktionszone.',
        en: 'Where a continent is pulled apart, a strip of crust sinks and a rift forms. Magma rises through the cracks. Kilimanjaro is a volcano on such a rift, not above a subduction zone.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Ruhend oder erloschen?', en: 'Dormant or extinct?' },
      text: {
        de: 'Ein Vulkan gilt als ruhend, wenn er wieder ausbrechen könnte, und als erloschen, wenn nicht mehr. Der Mawenzi gilt als erloschen, der Kibo als ruhend: Dort steigen noch Gase auf.',
        en: 'A volcano is called dormant if it could erupt again and extinct if it no longer can. Mawenzi is regarded as extinct and Kibo as dormant: gases still rise there.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
  ],
  sources: [
    {
      title: { de: 'Kilimanjaro (222150)', en: 'Kilimanjaro (222150)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=222150',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Kilimanjaro (Tanzania): Fumarolen und Alter der jüngsten Krater (Bulletin, April 2013)',
        en: 'Kilimanjaro (Tanzania): fumaroles and age of the youngest craters (Bulletin, April 2013)',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 38 (4), 2013',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 38 (4), 2013',
      },
      url: 'https://volcano.si.edu/showreport.cfm?doi=10.5479%2Fsi.GVP.BGVN201304-222150',
    },
    {
      title: {
        de: 'New K–Ar age determinations of Kilimanjaro volcano in the North Tanzanian diverging rift, East Africa',
        en: 'New K–Ar age determinations of Kilimanjaro volcano in the North Tanzanian diverging rift, East Africa',
      },
      publisher: {
        de: 'Nonnotte, P., Guillou, H., Le Gall, B., Benoit, M., Cotten, J. und Scaillet, S., Journal of Volcanology and Geothermal Research 173 (1–2), S. 99–112, 2008',
        en: 'Nonnotte, P., Guillou, H., Le Gall, B., Benoit, M., Cotten, J. and Scaillet, S., Journal of Volcanology and Geothermal Research 173 (1–2), pp. 99–112, 2008',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2007.12.042',
    },
    {
      title: { de: 'Mount Kilimanjaro, Tanzania', en: 'Mount Kilimanjaro, Tanzania' },
      publisher: {
        de: 'Geological Society of London, Plate Tectonic Stories',
        en: 'Geological Society of London, Plate Tectonic Stories',
      },
      url: 'https://www.geolsoc.org.uk/science-and-policy/plate-tectonic-stories/mount-kilimanjaro/',
    },
    {
      title: { de: 'The Pleistocene Kilimanjaro Volcano', en: 'The Pleistocene Kilimanjaro Volcano' },
      publisher: {
        de: 'IUGS Geoheritage Sites',
        en: 'IUGS Geoheritage Sites',
      },
      url: 'https://iugs-geoheritage.org/geoheritage_sites/pleistocene-kilimanjaro-volcano/',
    },
    {
      title: {
        de: 'Present-day kinematics of the East African Rift',
        en: 'Present-day kinematics of the East African Rift',
      },
      publisher: {
        de: 'Saria, E., Calais, E., Stamps, D. S., Delvaux, D. und Hartnady, C. J. H., Journal of Geophysical Research: Solid Earth 119 (4), S. 3584–3600, 2014',
        en: 'Saria, E., Calais, E., Stamps, D. S., Delvaux, D. and Hartnady, C. J. H., Journal of Geophysical Research: Solid Earth 119 (4), pp. 3584–3600, 2014',
      },
      url: 'https://doi.org/10.1002/2013JB010901',
    },
    {
      title: {
        de: 'A century of ice retreat on Kilimanjaro: the mapping reloaded',
        en: 'A century of ice retreat on Kilimanjaro: the mapping reloaded',
      },
      publisher: {
        de: 'Cullen, N. J., Sirguey, P., Mölg, T., Kaser, G., Winkler, M. und Fitzsimons, S. J., The Cryosphere 7 (2), S. 419–431, 2013',
        en: 'Cullen, N. J., Sirguey, P., Mölg, T., Kaser, G., Winkler, M. and Fitzsimons, S. J., The Cryosphere 7 (2), pp. 419–431, 2013',
      },
      url: 'https://doi.org/10.5194/tc-7-419-2013',
    },
    {
      title: { de: 'Kilimanjaro National Park', en: 'Kilimanjaro National Park' },
      publisher: {
        de: 'IUCN World Heritage Outlook',
        en: 'IUCN World Heritage Outlook',
      },
      url: 'https://worldheritageoutlook.iucn.org/node/1030',
    },
    {
      title: {
        de: 'Shimbwe Juu Kihamba Agro-Forestry Heritage Site, Tanzania',
        en: 'Shimbwe Juu Kihamba Agro-Forestry Heritage Site, Tanzania',
      },
      publisher: {
        de: 'FAO, Globally Important Agricultural Heritage Systems',
        en: 'FAO, Globally Important Agricultural Heritage Systems',
      },
      url: 'https://sfcs.fao.org/giahs/giahs-around-the-world/tanzania-shimbwe-juu-kihamba/en',
    },
    {
      title: {
        de: 'Monitoring and management of volcanic hazards (Tanzania)',
        en: 'Monitoring and management of volcanic hazards (Tanzania)',
      },
      publisher: {
        de: 'British Geological Survey, Open Report OR/14/005, 2014',
        en: 'British Geological Survey, Open Report OR/14/005, 2014',
      },
      url: 'https://earthwise.bgs.ac.uk/index.php/OR/14/005_Monitoring_and_management_of_volcanic_hazards',
    },
    {
      title: { de: 'Geological Survey of Tanzania', en: 'Geological Survey of Tanzania' },
      publisher: {
        de: 'Geological Survey of Tanzania (GST)',
        en: 'Geological Survey of Tanzania (GST)',
      },
      url: 'https://www.gst.go.tz/',
    },
    {
      title: { de: 'Tanzania National Parks', en: 'Tanzania National Parks' },
      publisher: {
        de: 'Tanzania National Parks Authority (TANAPA)',
        en: 'Tanzania National Parks Authority (TANAPA)',
      },
      url: 'https://www.tanzaniaparks.go.tz/',
    },
    KILIMANJARO_IMAGE_SOURCE,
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
