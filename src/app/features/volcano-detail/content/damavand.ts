import { COMMON_SOURCES, gvpSource, literature } from './common-sources';
import { crossSectionFromTemplate } from './cross-section-templates';
import { DAMAVAND_IMAGE, DAMAVAND_IMAGE_SOURCE } from './damavand-image';
import { DAMAVAND_MAP_GEO } from './damavand-map';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Damavand. Fachaussagen belegt durch die Quellen unten; Entwurf vom 24.12.2026.
 *
 * Uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Ursache des Vulkanismus: umstritten (aufsteigendes heißes Mantelgestein, abgerissene Unterseite der Platte); eine
 *   einfache Subduktion gilt als unwahrscheinlich.
 * - Höhe: 5.670 m (Vulkandaten), 5.628 m (NASA), 5.610 m (Nivellement, EGU 2009) → „über 5.600 m“.
 * - Letzter Ausbruch: um 5350 v. Chr. ± 200 Jahre (Vulkandaten).
 */
export const DAMAVAND: VolcanoDetailContent = {
  id: 'damavand',
  image: {
    ...DAMAVAND_IMAGE,
    alt: {
      de: 'Luftbild des verschneiten Damavand: ein steiler, regelmäßiger Kegel überragt das Elburs-Gebirge',
      en: 'Aerial view of snow-covered Mount Damavand: a steep, regular cone towers over the Alborz mountains',
    },
  },
  plateSetting: {
    de: 'Im Elburs-Gebirge, wo der Zusammenstoß der Arabischen und der Eurasischen Platte das Land staucht',
    en: 'In the Alborz mountains, where the collision of the Arabian and Eurasian plates squeezes the land',
  },
  essentials: [
    {
      de: 'Der Damavand ist mit über 5.600 m der höchste Berg Irans.',
      en: 'At more than 5,600 m Mount Damavand is the highest mountain in Iran.',
    },
    {
      de: 'Der Schichtvulkan steht im Elburs-Gebirge, nordöstlich der Hauptstadt Teheran.',
      en: 'The stratovolcano stands in the Alborz mountains, north-east of the capital, Tehran.',
    },
    {
      de: 'Zuletzt brach er vor rund 7.300 Jahren aus.',
      en: 'It last erupted about 7,300 years ago.',
    },
    {
      de: 'Am Gipfel dampft es noch, und an den Hängen gibt es heiße Quellen. Der Vulkan ruht nur.',
      en: 'Steam still rises at the summit, and there are hot springs on its flanks. The volcano is only dormant.',
    },
    {
      de: 'In der persischen Sagenwelt ist auf dem Damavand der böse König Zahhak angekettet.',
      en: 'In Persian legend the evil king Zahhak is chained up on Damavand.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Von Süden drückt die Arabische Platte gegen Eurasien. Dabei wurde das Elburs-Gebirge am Kaspischen Meer aufgefaltet.',
        en: 'From the south the Arabian Plate pushes against Eurasia. This folded up the Alborz mountains by the Caspian Sea.',
      },
      {
        de: 'Warum genau hier ein großer Vulkan steht, ist nicht geklärt. Viele Fachleute vermuten, dass heißes Gestein aus dem Erdmantel aufsteigt, vielleicht weil die schwere Unterseite der Platte abgerissen und versunken ist.',
        en: 'Why a large volcano stands exactly here is not settled. Many experts suspect that hot rock is rising from the Earth’s mantle, perhaps because the heavy underside of the plate broke off and sank.',
      },
      {
        de: 'Vor höchstens 1,8 Millionen Jahren entstand ein erster Vulkan. Auf seinen Resten wuchs in den letzten 600.000 Jahren der heutige Kegel.',
        en: 'No more than 1.8 million years ago a first volcano formed. Today’s cone has grown on its remains over the past 600,000 years.',
      },
    ],
    map: {
      geo: DAMAVAND_MAP_GEO,
      volcanoes: [
        { id: 'damavand', name: { de: 'Damavand', en: 'Mount Damavand' }, main: true, labelOffset: [18, 6] },
      ],
      motion: {
        from: [320, 452],
        to: [320, 400],
        label: { x: 336, y: 438, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true },
      },
      labels: [
        { x: 260, y: 90, text: { de: 'Kaspisches Meer', en: 'Caspian Sea' }, tone: 'muted', anchor: 'middle' },
        { x: 120, y: 330, text: { de: 'Iran', en: 'Iran' }, tone: 'land', anchor: 'middle' },
      ],
      caption: {
        de: 'Der Damavand steht im Elburs-Gebirge südlich des Kaspischen Meers. Der Pfeil zeigt vereinfacht, wie die Arabische Platte von Süden nach Norden drückt. Ihre Grenze liegt weit südlich, außerhalb der Karte.',
        en: 'Mount Damavand stands in the Alborz mountains south of the Caspian Sea. The arrow shows in simplified form how the Arabian Plate pushes from south to north. Its boundary lies far to the south, outside the map.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Vereinfachter Querschnitt durch den Damavand von West nach Ost',
      en: 'Simplified cross-section through Mount Damavand from west to east',
    },
    height: 1.08,
    sides: { west: { de: 'West', en: 'West' }, east: { de: 'Ost', en: 'East' } },
    overrides: {
      magma: {
        text: {
          de: 'Heiße Quellen und Dampf am Gipfel deuten darauf hin, dass unter dem Berg noch heißes Magma liegt. Wie groß die Kammer ist, zeigt das Bild nur schematisch.',
          en: 'Hot springs and steam at the summit suggest that hot magma still lies beneath the mountain. The picture shows the size of the chamber only schematically.',
        },
      },
      crater: {
        text: {
          de: 'Im Gipfelkrater treten Dampf und Schwefelgase aus. Gelber Schwefel färbt das Gestein.',
          en: 'Steam and sulphurous gases escape in the summit crater. Yellow sulphur colours the rock.',
        },
        marker: [430, 34],
      },
      layers: {
        label: { de: 'Junger Damavand', en: 'Young Damavand' },
        text: {
          de: 'Der heutige Kegel aus Lava und Asche ist höchstens rund 600.000 Jahre alt.',
          en: 'Today’s cone of lava and ash is no more than about 600,000 years old.',
        },
      },
    },
    extraParts: [
      {
        after: 'layers',
        part: {
          id: 'old-damavand',
          label: { de: 'Alter Damavand', en: 'Old Damavand' },
          text: {
            de: 'Im Inneren stecken die Reste eines älteren, abgetragenen Vulkans. Die Form ist stark vereinfacht.',
            en: 'The remains of an older, eroded volcano lie inside. The shape is strongly simplified.',
          },
          shape: { d: 'M252 320L280 290L350 248L420 204L480 190L540 204L610 248L680 290L708 320L594 337L480 341L366 337Z', material: 'strata' },
          marker: [570, 250],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -5350,
      approximate: true,
      text: {
        de: 'Letzter bekannter Ausbruch, auf etwa 200 Jahre genau datiert.',
        en: 'Last known eruption, dated to within about 200 years.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der letzte Ausbruch', en: 'The last eruption' },
    paragraphs: [
      {
        de: 'Um 5350 v. Chr. brach der Damavand zum bisher letzten Mal aus. Schriftliche Berichte gibt es nicht: Die Schrift war noch nicht erfunden.',
        en: 'Around 5350 BCE Damavand erupted for the last time so far. There are no written reports: writing had not yet been invented.',
      },
      {
        de: 'Bekannt ist der Ausbruch nur aus dem Gestein. Er war wohl eher klein.',
        en: 'The eruption is known only from the rock. It was probably rather small.',
      },
    ],
    note: {
      de: 'Aus historischer Zeit ist kein Ausbruch des Damavand überliefert.',
      en: 'No eruption of Damavand is recorded from historical times.',
    },
  },
  people: [
    {
      title: { de: 'Der gefesselte König', en: 'The chained king' },
      text: {
        de: 'Im „Schāhnāme“, dem persischen Königsbuch, besiegt der Held Fereydun den grausamen König Zahhak und kettet ihn am Damavand fest.',
        en: 'In the “Shahnameh”, the Persian Book of Kings, the hero Fereydun defeats the cruel king Zahhak and chains him to Mount Damavand.',
      },
    },
    {
      title: { de: 'Ein Berg der Dichter', en: 'A mountain of poets' },
      text: {
        de: 'Der Damavand kommt in vielen persischen Gedichten vor. Bis heute ist er ein Wahrzeichen des Landes.',
        en: 'Damavand appears in many Persian poems. It is still a landmark of the country today.',
      },
    },
  ],
  today: {
    asOf: '2026-12-24',
    paragraphs: [
      {
        de: 'Der Damavand ruht. Dampf am Gipfel und heiße Quellen zeigen aber, dass sein Inneres noch heiß ist.',
        en: 'Damavand is dormant. But steam at the summit and hot springs show that it is still hot inside.',
      },
      {
        de: 'Gefährlich können am Gipfel die Schwefelgase werden. Käme es zu einem Ausbruch, wären Asche, Lava und Schlammströme aus geschmolzenem Schnee möglich.',
        en: 'The sulphurous gases at the summit can be dangerous. If there were an eruption, ash, lava and mudflows from melted snow would be possible.',
      },
    ],
    monitoring: {
      label: { de: 'Global Volcanism Program: Damavand', en: 'Global Volcanism Program: Damavand' },
      url: 'https://volcano.si.edu/volcano.cfm?vn=232010',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Der wichtigste Ausgangsort für die Südroute ist Polour.',
        en: 'The main starting point for the southern route is Polour.',
      },
    },
    {
      title: { de: 'Besteigung', en: 'Climbing' },
      text: {
        de: 'Vier Hauptrouten führen auf den Gipfel. Die Südroute gilt als die leichteste, die Nordroute als die schwierigste. Man braucht eine Genehmigung.',
        en: 'Four main routes lead to the summit. The southern route is considered the easiest, the northern route the hardest. A permit is required.',
      },
    },
    {
      title: { de: 'Beste Zeit', en: 'Best time to go' },
      text: { de: 'Mitte Juni bis Mitte September.', en: 'Mid-June to mid-September.' },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Langsam an die Höhe gewöhnen und die Schwefelgase am Gipfel meiden. Vorher die aktuellen Reisehinweise für Iran lesen.',
        en: 'Get used to the altitude slowly and avoid the sulphurous gases at the summit. Read the current travel advice for Iran beforehand.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Mehr als 400 Kubikkilometer', en: 'More than 400 cubic kilometres' },
      text: {
        de: 'So viel Gestein steckt im Damavand. Er ist ein sehr großer Schichtvulkan.',
        en: 'That is how much rock Damavand contains. It is a very large stratovolcano.',
      },
    },
    {
      title: { de: 'Vulkan ohne Nachbarn', en: 'A volcano without neighbours' },
      text: {
        de: 'Auf der Karte oben steht der Damavand allein. Im Umkreis von Hunderten Kilometern ist kein weiterer junger Vulkan verzeichnet.',
        en: 'On the map above Damavand stands alone. No other young volcano is listed for hundreds of kilometres around.',
      },
    },
  ],
  bridges: [
    {
      section: 'today',
      title: { de: 'Was sind Fumarolen?', en: 'What are fumaroles?' },
      text: {
        de: 'Fumarolen sind Öffnungen, aus denen Dampf und Gase strömen. Am Damavand zeigen sie, dass der Vulkan nicht erloschen ist.',
        en: 'Fumaroles are openings from which steam and gases stream out. At Damavand they show that the volcano is not extinct.',
      },
      topic: { de: 'Was ein Vulkan ausstößt', en: 'What volcanoes eject' },
      articlePath: '/knowledge/what-volcanoes-eject',
      articleSection: 'gases',
    },
    {
      section: 'structure',
      title: { de: 'Schichtvulkan', en: 'Stratovolcano' },
      text: {
        de: 'Schichtvulkane wachsen aus Lagen von zäher Lava und Asche. So entsteht ein steiler Kegel wie der des Damavand.',
        en: 'Stratovolcanoes grow from layers of sticky lava and ash. The result is a steep cone like that of Damavand.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
      articlePath: '/knowledge/volcano-types',
      articleSection: 'stratovolcano',
    },
  ],
  sources: [
    gvpSource('Damavand', 232010),
    literature(
      'The geology of Damavand volcano, Alborz Mountains, northern Iran',
      'Davidson, J. et al., Geological Society of America Bulletin 116, 2004',
      'https://doi.org/10.1130/B25344.1',
    ),
    literature('Mt. Damavand, Iran', 'NASA Earth Observatory', 'https://science.nasa.gov/earth/earth-observatory/mt-damavand-iran-5267/'),
    literature('Damāvand', 'Encyclopaedia Iranica', 'https://www.iranicaonline.org/?p=64725'),
    literature('Faraydun Strikes Zahhak', 'Smithsonian National Museum of Asian Art', 'https://asia-archive.si.edu/learn/shahnama/faraydun-strikes-zahhak'),
    literature('Mount Damavand Climbing Facts', 'Damavand Mountain Guides', 'https://www.damawand.de/Info-Tech/Damavand.html'),
    DAMAVAND_IMAGE_SOURCE,
    ...COMMON_SOURCES,
  ],
  lastChecked: '2026-12-24',
};
