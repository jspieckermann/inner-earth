import { YELLOWSTONE_IMAGE, YELLOWSTONE_IMAGE_SOURCE } from './yellowstone-image';
import { YELLOWSTONE_MAP_GEO } from './yellowstone-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Yellowstone. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026, geprüft von
 * mr-blue am 19.12.2026.
 *
 * Strittig oder unsicher und deshalb vorsichtig formuliert:
 * - Ursprung des Hotspots: tiefer Mantelplume (Smith u. a. 2009; Nelson & Grand 2018) gegen flachere Ursache im oberen
 *   Erdmantel (Christiansen, Foulger & Evans 2002); YVO 2018: „far from the final word“ → „Die Frage ist offen“.
 * - Alter der großen Ausbrüche: YVO nennt rund 2,08 bzw. 2,1 Millionen, 1,3 Millionen und 631.000 Jahre; der USGS-
 *   Faktenblatt 2005 nennt für den jüngsten noch 640.000 Jahre → im Text 631.000, Unterschied in der Anmerkung.
 * - Zeitleiste in Jahren v. Chr.: Jahre vor heute minus rund 2.000 (z. B. 70.000 Jahre → um 68000 v. Chr.).
 * - Anteil geschmolzenen Gesteins: YVO 2018 rund 5–15 % (oben) und 2–5 % (unten); Huang u. a. 2015 rund 9 % und 2 %
 *   → „etwa 5 bis 15 %“ und „nur wenige Prozent“.
 * - Hotspot-Spur: Alter nach YVO 2019 (gerundet), Lage aus der Karte von Pierce und Morgan (siehe
 *   scripts/detail-maps.config.mjs).
 * - Wahrscheinlichkeit: nur so, wie YVO sie einordnet (1 zu 730.000 pro Jahr als grobe Rechnung; nicht „überfällig“).
 * Keine Prognose, keine Warnstufe.
 */
export const YELLOWSTONE: VolcanoDetailContent = {
  id: 'yellowstone',
  image: {
    ...YELLOWSTONE_IMAGE,
    alt: {
      de: 'Luftaufnahme des Midway Geyser Basin: links dampft der Krater des Excelsior-Geysirs, dahinter leuchtet die Grand Prismatic Spring blau mit orangem Rand, dazwischen ein Holzsteg über hellem Sinterboden, am Rand Nadelwald und der Firehole River',
      en: 'Aerial view of Midway Geyser Basin: on the left the crater of Excelsior Geyser is steaming, behind it Grand Prismatic Spring glows blue with an orange rim, a wooden boardwalk crosses the pale sinter ground between them, with conifer forest and the Firehole River at the edge',
    },
  },
  plateSetting: {
    de: 'Mitten auf der Nordamerikanischen Platte, über einem Hotspot, mehr als 1.000 km von der nächsten Plattengrenze entfernt',
    en: 'In the middle of the North American Plate, above a hotspot, more than 1,000 km from the nearest plate boundary',
  },
  essentials: [
    {
      de: 'Unter dem ersten Nationalpark der Welt liegt eines der größten aktiven Vulkansysteme der Erde.',
      en: 'One of the largest active volcanic systems on Earth lies beneath the world’s first national park.',
    },
    {
      de: 'Drei gewaltige Ausbrüche vor rund 2,1 Millionen, 1,3 Millionen und 631.000 Jahren ließen den Boden einstürzen. Zurück blieben riesige Kessel, Calderas.',
      en: 'Three huge eruptions about 2.1 million, 1.3 million and 631,000 years ago made the ground collapse. They left behind enormous basins called calderas.',
    },
    {
      de: 'Seitdem gab es rund 80 meist ruhige Ausbrüche. Zuletzt floss vor rund 70.000 Jahren Lava.',
      en: 'Since then there have been about 80 mostly quiet eruptions. Lava last flowed about 70,000 years ago.',
    },
    {
      de: 'Die Hitze aus der Tiefe speist mehr als 10.000 heiße Quellen, Dampfaustritte und Schlammtöpfe. Über 500 davon sind Geysire, mehr als irgendwo sonst auf der Erde.',
      en: 'Heat from below feeds more than 10,000 hot springs, steam vents and mud pots. Over 500 of them are geysers, more than anywhere else on Earth.',
    },
    {
      de: 'Ist ein neuer Riesenausbruch „überfällig“? Nein, sagen die Fachleute des Observatoriums: Vulkane folgen keinem Fahrplan.',
      en: 'Is a new giant eruption “overdue”? No, say the observatory’s scientists: volcanoes do not follow a timetable.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Yellowstone liegt mitten auf der Nordamerikanischen Platte, mehr als 1.000 km von der nächsten Plattengrenze entfernt. Unter ihm liegt ein Hotspot: eine Stelle, an der heißes Gestein aus der Tiefe aufsteigt und Magma entsteht.',
        en: 'Yellowstone lies in the middle of the North American Plate, more than 1,000 km from the nearest plate boundary. Beneath it is a hotspot: a place where hot rock rises from deep below and magma forms.',
      },
      {
        de: 'Die Platte wandert langsam nach Südwesten über den Hotspot hinweg. Deshalb scheinen die Vulkane nach Nordosten zu wandern. Ihre Spur zieht sich durch die Snake River Plain, eine breite Ebene in Idaho. Die ältesten Vulkanfelder an der Grenze von Nevada und Oregon sind rund 16,5 Millionen Jahre alt. Zum Yellowstone hin werden sie immer jünger.',
        en: 'The plate slowly moves south-west over the hotspot. That is why the volcanoes seem to move north-east. Their trail runs through the Snake River Plain, a broad plain in Idaho. The oldest volcanic fields, on the border of Nevada and Oregon, are about 16.5 million years old. Towards Yellowstone they get younger and younger.',
      },
      {
        de: 'Wie tief der Hotspot wurzelt, ist umstritten. Messungen mit Erdbebenwellen zeigen unter Yellowstone heißes Gestein bis in mehrere Hundert Kilometer Tiefe. Manche Forschende sehen darin einen Mantelplume, eine Säule aus heißem Gestein, die tief aus dem Erdmantel aufsteigt, nach einer Studie sogar von der Grenze zum Erdkern. Andere halten eine flachere Ursache im oberen Erdmantel für wahrscheinlicher. Die Frage ist offen.',
        en: 'How deep the hotspot is rooted is disputed. Measurements with earthquake waves show hot rock beneath Yellowstone down to several hundred kilometres. Some researchers see it as a mantle plume, a column of hot rock rising from deep in the mantle, according to one study even from the boundary with the Earth’s core. Others think a shallower cause in the upper mantle is more likely. The question is open.',
      },
    ],
    map: {
      geo: YELLOWSTONE_MAP_GEO,
      volcanoes: [
        {
          id: 'yellowstone',
          name: { de: 'Yellowstone', en: 'Yellowstone' },
          main: true,
          labelOffset: [-16, -18],
          labelAnchor: 'end',
        },
        {
          id: 'craters-of-the-moon',
          name: { de: 'Craters of the Moon', en: 'Craters of the Moon' },
          labelOffset: [-10, -10],
          labelAnchor: 'end',
        },
        {
          id: 'hell-s-half-acre',
          name: { de: 'Hell’s Half Acre', en: 'Hell’s Half Acre' },
          labelOffset: [10, 18],
        },
      ],
      motion: {
        from: [600, 380],
        to: [530, 410],
        label: {
          x: 620,
          y: 372,
          anchor: 'end',
          text: { de: 'Platte driftet nach Südwesten', en: 'Plate drifts south-west' },
          tone: 'plate',
          small: true,
        },
      },
      labels: [
        { x: 540, y: 196, text: { de: 'Hotspot', en: 'Hotspot' }, tone: 'land' },
        {
          x: 250,
          y: 392,
          text: { de: 'Snake River Plain', en: 'Snake River Plain' },
          tone: 'muted',
          anchor: 'middle',
        },
        {
          x: 91,
          y: 410,
          text: { de: 'vor rund 16,5 Mio. Jahren', en: 'about 16.5 million years ago' },
          tone: 'muted',
          anchor: 'middle',
          small: true,
        },
        {
          x: 411,
          y: 232,
          text: { de: 'vor 6,5 Mio. Jahren', en: '6.5 million years ago' },
          tone: 'muted',
          anchor: 'end',
          small: true,
        },
        {
          x: 320,
          y: 80,
          text: { de: 'Nordamerikanische Platte', en: 'North American Plate' },
          tone: 'plate',
          anchor: 'middle',
        },
      ],
      caption: {
        de: 'Yellowstone liegt mitten auf der Nordamerikanischen Platte; auf der Karte gibt es keine Plattengrenze. Die Ringe zeigen den Hotspot unter Yellowstone. Die gepunktete Linie ist seine Spur: Die Platte driftet nach Südwesten über ihn hinweg (Pfeil). So reihen sich entlang der Snake River Plain ältere Vulkanfelder bis an die Grenze von Nevada und Oregon, rund 16,5 bis 6,5 Millionen Jahre alt, je weiter im Südwesten, desto älter. Craters of the Moon und Hell’s Half Acre sind junge Lavafelder auf der Ebene.',
        en: 'Yellowstone lies in the middle of the North American Plate; there is no plate boundary on the map. The rings mark the hotspot beneath Yellowstone. The dotted line is its trail: the plate drifts south-west over it (arrow). So older volcanic fields line up along the Snake River Plain as far as the border of Nevada and Oregon, about 16.5 to 6.5 million years old, older the further south-west they lie. Craters of the Moon and Hell’s Half Acre are young lava fields on the plain.',
      },
    },
  },
  structure: crossSectionFromTemplate('caldera', {
    title: {
      de: 'Querschnitt durch die Yellowstone-Caldera von West nach Ost',
      en: 'Cross-section through the Yellowstone Caldera from west to east',
    },
    height: 0.6,
    seaLevel: 'none',
    sides: {
      west: { de: 'West', en: 'West' },
      east: { de: 'Ost', en: 'East' },
    },
    overrides: {
      magma: {
        label: { de: 'Magmaspeicher aus Rhyolith', en: 'Rhyolite magma reservoir' },
        text: {
          de: 'In rund 4 bis 14 km Tiefe liegt ein Speicher aus zähem, kieselsäurereichem Magma, Rhyolith. Er ist größtenteils fest, wie ein Schwamm aus Kristallen. Nur etwa 5 bis 15 % sind geschmolzen.',
          en: 'About 4 to 14 km down lies a reservoir of sticky, silica-rich magma called rhyolite. It is mostly solid, like a sponge of crystals. Only about 5 to 15 % of it is molten.',
        },
        shape: { d: 'M340 366A160 18 0 1 0 660 366A160 18 0 1 0 340 366Z', material: 'magma' },
        marker: [410, 366],
      },
      conduit: {
        label: { de: 'Weg der Lava', en: 'Path of the lava' },
        text: {
          de: 'Seit dem letzten großen Ausbruch stieg Magma rund 80 Mal bis an die Oberfläche, meist als Lavastrom, nicht explosiv. Der letzte Lavastrom floss vor rund 70.000 Jahren auf dem Pitchstone-Plateau.',
          en: 'Since the last great eruption magma has reached the surface about 80 times, mostly as lava flows rather than explosions. The last lava flow poured out about 70,000 years ago on the Pitchstone Plateau.',
        },
        shape: {
          d: 'M594 352C596 340 597 328 598 311L602 311C603 328 604 340 606 352Z',
          material: 'conduit',
        },
        marker: [640, 300],
      },
      caldera: {
        label: { de: 'Yellowstone-Caldera', en: 'Yellowstone Caldera' },
        text: {
          de: 'Der Kessel ist rund 45 mal 85 km groß. Er entstand vor 631.000 Jahren beim letzten großen Ausbruch. Seitdem haben Lavaströme ihn fast ganz aufgefüllt.',
          en: 'The basin is about 45 by 85 km across. It formed 631,000 years ago in the last great eruption. Since then lava flows have almost completely filled it.',
        },
        marker: [380, 284],
      },
      wall: {
        label: { de: 'Calderarand', en: 'Caldera rim' },
        text: {
          de: 'Am Rand des Kessels sieht man dicke Schichten aus verschweißter Asche und Bims, den Lava Creek Tuff. Er stammt vom Ausbruch vor 631.000 Jahren.',
          en: 'At the rim of the basin you can see thick layers of welded ash and pumice, the Lava Creek Tuff. It comes from the eruption 631,000 years ago.',
        },
      },
    },
    extraParts: [
      {
        after: 'caldera',
        part: {
          id: 'hydrothermal',
          label: { de: 'Heißes Wasser unter den Geysiren', en: 'Hot water beneath the geysers' },
          text: {
            de: 'Regen- und Schmelzwasser sickert in die Tiefe und wird dort von der Hitze des Magmas erhitzt. Unter Druck bleibt es flüssig, obwohl es heißer als 100 °C ist. Steigt es auf und verdampft plötzlich, schießt es als Geysir in die Höhe.',
            en: 'Rain and meltwater seep down and are heated by the magma’s heat. Under pressure the water stays liquid even though it is hotter than 100 °C. When it rises and suddenly turns to steam, it shoots up as a geyser.',
          },
          shape: {
            d: 'M380 323L640 323C600 352 420 352 380 323Z M428 311L430 282L434 282L436 311Z M494 311L497 270L501 270L504 311Z M552 311L554 288L558 288L560 311Z',
            material: 'water',
          },
          marker: [500, 252],
        },
      },
      {
        after: 'magma',
        part: {
          id: 'basalt',
          label: { de: 'Tieferer Magmaspeicher aus Basalt', en: 'Deeper basalt magma reservoir' },
          text: {
            de: 'In rund 20 bis 50 km Tiefe liegt ein noch größerer Speicher aus Basalt, einem dünnflüssigeren Magma. Nur wenige Prozent davon sind geschmolzen. Er verbindet den Hotspot mit dem Speicher darüber und liefert ihm Wärme.',
            en: 'About 20 to 50 km down lies an even larger reservoir of basalt, a runnier magma. Only a few per cent of it is molten. It links the hotspot to the reservoir above and supplies it with heat.',
          },
          shape: { d: 'M250 420A180 13 0 1 0 610 420A180 13 0 1 0 250 420Z', material: 'magma' },
          marker: [300, 420],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -2080000,
      approximate: true,
      text: {
        de: 'Vor rund 2,1 Millionen Jahren: Der größte Ausbruch hinterlässt den Huckleberry Ridge Tuff und einen Kessel von bis zu 80 km Länge. Er war rund 6.000-mal größer als der Ausbruch des Mount St. Helens 1980.',
        en: 'About 2.1 million years ago: the largest eruption leaves behind the Huckleberry Ridge Tuff and a basin up to 80 km long. It was about 6,000 times larger than the 1980 eruption of Mount St. Helens.',
      },
    },
    {
      from: -1300000,
      approximate: true,
      text: {
        de: 'Vor rund 1,3 Millionen Jahren: Ein kleinerer, aber immer noch gewaltiger Ausbruch formt die Henry’s-Fork-Caldera bei Island Park, westlich des heutigen Nationalparks.',
        en: 'About 1.3 million years ago: a smaller but still huge eruption forms the Henry’s Fork Caldera near Island Park, west of today’s national park.',
      },
    },
    {
      from: -629000,
      approximate: true,
      text: {
        de: 'Vor rund 631.000 Jahren: Der Ausbruch des Lava Creek Tuff lässt die heutige Yellowstone-Caldera einstürzen.',
        en: 'About 631,000 years ago: the eruption of the Lava Creek Tuff makes today’s Yellowstone Caldera collapse.',
      },
    },
    {
      from: -178000,
      approximate: true,
      text: {
        de: 'Vor rund 180.000 bis 70.000 Jahren: Die meisten der mächtigen Lavaströme, die heute die Caldera füllen, fließen aus.',
        en: 'About 180,000 to 70,000 years ago: most of the thick lava flows that fill the caldera today pour out.',
      },
    },
    {
      from: -68000,
      approximate: true,
      text: {
        de: 'Vor rund 70.000 Jahren: Letzter Ausbruch, ein Lavastrom auf dem Pitchstone-Plateau.',
        en: 'About 70,000 years ago: most recent eruption, a lava flow on the Pitchstone Plateau.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch des Lava Creek Tuff', en: 'The eruption of the Lava Creek Tuff' },
    paragraphs: [
      {
        de: 'Vor 631.000 Jahren hatte sich in nur rund 5 km Tiefe eine große Menge zähes, gasreiches Magma gesammelt. Es drückte nach oben, die Erdkruste bekam Risse, die Erde bebte.',
        en: '631,000 years ago a large amount of sticky, gas-rich magma had collected only about 5 km below the surface. It pushed upwards, the crust cracked and the ground shook.',
      },
      {
        de: 'Als das Magma nahe an die Oberfläche kam, dehnten sich die Gase schlagartig aus. Glühende Lawinen aus Bims, Asche und Gas rasten in alle Richtungen über das Land. Asche stieg hoch in die Luft. Man findet sie heute noch in Iowa, Louisiana und Kalifornien.',
        en: 'As the magma came close to the surface, the gases expanded all at once. Glowing avalanches of pumice, ash and gas raced across the land in every direction. Ash rose high into the air. It can still be found today in Iowa, Louisiana and California.',
      },
      {
        de: 'Weil so viel Magma auf einmal ausbrach, sackte der Boden darüber ein. So entstand die Yellowstone-Caldera, rund 45 mal 85 km groß. Der Ausbruch war rund 2.500-mal größer als der des Mount St. Helens 1980.',
        en: 'Because so much magma erupted at once, the ground above it sank. That is how the Yellowstone Caldera formed, about 45 by 85 km across. The eruption was about 2,500 times larger than that of Mount St. Helens in 1980.',
      },
    ],
    note: {
      de: 'Ältere Quellen nennen für diesen Ausbruch 640.000 Jahre. Neuere Messungen kommen auf rund 631.000 Jahre.',
      en: 'Older sources give 640,000 years for this eruption. Newer measurements arrive at about 631,000 years.',
    },
  },
  people: [
    {
      title: { de: 'Der erste Nationalpark der Welt', en: 'The world’s first national park' },
      text: {
        de: '1872 wurde Yellowstone zum ersten Nationalpark der Welt. Menschen halten sich hier aber schon seit mehr als 11.000 Jahren auf. 27 Stämme der amerikanischen Ureinwohner haben eine Verbindung zu diesem Gebiet.',
        en: 'In 1872 Yellowstone became the world’s first national park. But people have spent time here for more than 11,000 years. 27 Native American tribes have ties to the area.',
      },
    },
    {
      title: { de: 'Werkzeug aus Vulkanglas', en: 'Tools from volcanic glass' },
      text: {
        de: 'Am Obsidian Cliff holten Menschen schon vor mehr als 11.000 Jahren Obsidian, schwarzes Vulkanglas, für scharfe Werkzeuge. Über Handelswege kam es bis zu den Großen Seen und nach Ohio.',
        en: 'At Obsidian Cliff people were already collecting obsidian, black volcanic glass, for sharp tools more than 11,000 years ago. Along trade routes it travelled as far as the Great Lakes and Ohio.',
      },
    },
    {
      title: { de: 'Das Erdbeben von 1959', en: 'The 1959 earthquake' },
      text: {
        de: 'Am Hebgen Lake, gleich westlich des Parks, bebte 1959 die Erde mit Stärke 7,3. 28 Menschen starben, die meisten in einem Bergsturz. Manche Geysire hörten auf, andere sprangen neu an.',
        en: 'In 1959 a magnitude 7.3 earthquake struck at Hebgen Lake, just west of the park. 28 people died, most of them in a landslide. Some geysers stopped erupting, others started up.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Das Yellowstone Volcano Observatory überwacht den Vulkan mit Seismometern, GPS-Stationen, Satellitenmessungen und Messungen von Gasen und Wasser. Jedes Jahr gibt es in der Region 1.000 bis 3.000 Erdbeben; die meisten sind zu schwach, um sie zu spüren.',
        en: 'The Yellowstone Volcano Observatory monitors the volcano with seismometers, GPS stations, satellite measurements and measurements of gases and water. Every year there are 1,000 to 3,000 earthquakes in the region; most are too weak to be felt.',
      },
      {
        de: 'Der Boden hebt und senkt sich immer wieder um einige Zentimeter. Von Juli 2025 bis Mitte Januar 2026 hob er sich am Nordrand der Caldera nahe dem Norris Geyser Basin. Laut Monatsbericht vom 1. Dezember 2026 hat er sich seitdem kaum bewegt, und die Erdbeben lagen im üblichen Rahmen.',
        en: 'The ground rises and sinks again and again by a few centimetres. From July 2025 to mid-January 2026 it rose on the north rim of the caldera near Norris Geyser Basin. According to the monthly update of 1 December 2026 it has hardly moved since then, and earthquakes were at their usual level.',
      },
      {
        de: 'Häufiger als Ausbrüche sind Dampfexplosionen. Am 23. Juli 2024 explodierte der Black Diamond Pool im Biscuit Basin; Wasser, Schlamm und Steine flogen 120 bis 180 m hoch und zerstörten einen Steg. Verletzt wurde niemand.',
        en: 'Steam explosions are more common than eruptions. On 23 July 2024 Black Diamond Pool in Biscuit Basin exploded; water, mud and rocks flew 120 to 180 m high and destroyed a boardwalk. No one was hurt.',
      },
      {
        de: 'Rechnet man grob mit den bisherigen großen Ausbrüchen, liegt die Wahrscheinlichkeit eines neuen nach dem Observatorium bei etwa 1 zu 730.000 pro Jahr. Die Fachleute betonen: Yellowstone ist nicht „überfällig“, und es ist nicht sicher, dass es je wieder einen so großen Ausbruch gibt. Wahrscheinlicher wären Lavaströme. Aktuelle Einschätzungen gibt das Observatorium.',
        en: 'A rough calculation based on the past great eruptions puts the chance of another at about 1 in 730,000 per year, according to the observatory. The scientists stress that Yellowstone is not “overdue”, and it is not certain there will ever be such a large eruption again. Lava flows would be more likely. The observatory provides current assessments.',
      },
    ],
    monitoring: {
      label: {
        de: 'Yellowstone Volcano Observatory (USGS)',
        en: 'Yellowstone Volcano Observatory (USGS)',
      },
      url: 'https://www.usgs.gov/observatories/yvo',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Der Nationalpark liegt im Nordwesten von Wyoming und reicht bis nach Montana und Idaho. Straßen führen zu den großen Geysirbecken, etwa zum Upper Geyser Basin mit dem Old Faithful und zum Midway Geyser Basin mit der Grand Prismatic Spring.',
        en: 'The national park lies in north-western Wyoming and extends into Montana and Idaho. Roads lead to the large geyser basins, such as Upper Geyser Basin with Old Faithful and Midway Geyser Basin with Grand Prismatic Spring.',
      },
    },
    {
      title: { de: 'Old Faithful', en: 'Old Faithful' },
      text: {
        de: 'Der bekannteste Geysir schießt seine Fontäne meist rund 40 m hoch, mal 32, mal 56 m. Ein Ausbruch dauert 1,5 bis 5 Minuten.',
        en: 'The best-known geyser usually shoots its fountain about 40 m high, sometimes 32 m, sometimes 56 m. An eruption lasts 1.5 to 5 minutes.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'In den heißen Gebieten nur auf Stegen und Wegen gehen. Mehr als 20 Menschen sind an Verbrühungen in heißen Quellen gestorben. Von Bären und Wölfen mindestens 91 m Abstand halten, von Bisons und Wapitis mindestens 23 m.',
        en: 'In the thermal areas stay on boardwalks and trails. More than 20 people have died from burns in hot springs. Keep at least 91 m away from bears and wolves and at least 23 m from bison and elk.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Der größte Explosionskrater', en: 'The largest explosion crater' },
      text: {
        de: 'Am Nordufer des Yellowstone Lake liegt die Mary Bay. Sie ist der größte bekannte Krater einer Dampfexplosion auf der Erde, 2,6 km breit und rund 13.800 Jahre alt.',
        en: 'Mary Bay lies on the north shore of Yellowstone Lake. It is the largest known steam-explosion crater on Earth, 2.6 km across and about 13,800 years old.',
      },
    },
    {
      title: { de: 'Der höchste Geysir', en: 'The tallest geyser' },
      text: {
        de: 'Der Steamboat-Geysir im Norris Geyser Basin ist der höchste aktive Geysir der Welt. Nach Jahren der Ruhe ist er seit 2018 wieder recht aktiv.',
        en: 'Steamboat Geyser in Norris Geyser Basin is the world’s tallest active geyser. After years of quiet it has been fairly active again since 2018.',
      },
    },
    {
      title: { de: 'Supervulkan', en: 'Supervolcano' },
      text: {
        de: 'Als „Supervulkan“ gilt ein Vulkan, der bei einem einzigen Ausbruch mehr als 1.000 km³ Gestein und Asche ausgeworfen hat. Beim größten Ausbruch Yellowstones waren es rund 2.450 km³, beim jüngsten großen rund 1.000 km³.',
        en: 'A “supervolcano” is a volcano that has thrown out more than 1,000 km³ of rock and ash in a single eruption. Yellowstone’s largest eruption produced about 2,450 km³, its most recent great eruption about 1,000 km³.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Hotspots', en: 'Hotspots' },
      text: {
        de: 'Die meisten Vulkane liegen an Plattengrenzen. Über einem Hotspot entstehen Vulkane dagegen mitten auf einer Platte. Weil die Platte darüber hinwegzieht, bleibt eine Spur aus immer älteren Vulkanen zurück, in Yellowstone wie auf Hawaii.',
        en: 'Most volcanoes lie on plate boundaries. Above a hotspot, however, volcanoes form in the middle of a plate. Because the plate moves over it, a trail of older and older volcanoes is left behind, at Yellowstone just as in Hawaii.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist eine Caldera?', en: 'What is a caldera?' },
      text: {
        de: 'Eine Caldera ist ein großer Kessel. Sie entsteht, wenn sich bei einem gewaltigen Ausbruch die Magmakammer leert und der Boden darüber einbricht. In Yellowstone ist der Kessel so groß, dass man ihn vom Boden aus kaum als Ganzes erkennt.',
        en: 'A caldera is a large basin. It forms when a huge eruption empties the magma chamber and the ground above collapses. At Yellowstone the basin is so large that you can hardly see it as a whole from the ground.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'today',
      title: { de: 'Wovor man sich wirklich schützen muss', en: 'What people really need protection from' },
      text: {
        de: 'Nicht jeder Vulkan bedroht Menschen vor allem durch Ausbrüche. In Yellowstone sind heißes Wasser, Dampfexplosionen und Erdbeben die häufigeren Gefahren.',
        en: 'Not every volcano threatens people mainly through eruptions. At Yellowstone hot water, steam explosions and earthquakes are the more frequent hazards.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Yellowstone (325010)', en: 'Yellowstone (325010)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=325010',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Steam Explosions, Earthquakes, and Volcanic Eruptions – What’s in Yellowstone’s Future? (Fact Sheet 2005-3024)',
        en: 'Steam Explosions, Earthquakes, and Volcanic Eruptions – What’s in Yellowstone’s Future? (Fact Sheet 2005-3024)',
      },
      publisher: {
        de: 'Lowenstern, J. B., Christiansen, R. L., Smith, R. B., Morgan, L. A. und Heasler, H., U.S. Geological Survey, 2005',
        en: 'Lowenstern, J. B., Christiansen, R. L., Smith, R. B., Morgan, L. A. and Heasler, H., U.S. Geological Survey, 2005',
      },
      url: 'https://pubs.usgs.gov/fs/2005/3024/',
    },
    {
      title: {
        de: 'Questions About Yellowstone Volcanic History',
        en: 'Questions About Yellowstone Volcanic History',
      },
      publisher: { de: 'Yellowstone Volcano Observatory, USGS', en: 'Yellowstone Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/volcanoes/yellowstone/questions-about-yellowstone-volcanic-history',
    },
    {
      title: { de: 'Summary of Yellowstone Eruption History', en: 'Summary of Yellowstone Eruption History' },
      publisher: { de: 'Yellowstone Volcano Observatory, USGS', en: 'Yellowstone Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/volcanoes/yellowstone/science/summary-yellowstone-eruption-history',
    },
    {
      title: { de: 'Questions About Supervolcanoes', en: 'Questions About Supervolcanoes' },
      publisher: { de: 'Yellowstone Volcano Observatory, USGS', en: 'Yellowstone Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/volcanoes/yellowstone/questions-about-supervolcanoes',
    },
    {
      title: {
        de: 'Is Yellowstone overdue for an eruption? When will Yellowstone erupt?',
        en: 'Is Yellowstone overdue for an eruption? When will Yellowstone erupt?',
      },
      publisher: { de: 'U.S. Geological Survey, häufige Fragen', en: 'U.S. Geological Survey, FAQ' },
      url: 'https://www.usgs.gov/faqs/yellowstone-overdue-eruption-when-will-yellowstone-erupt',
    },
    {
      title: {
        de: 'A window into Yellowstone’s interior, part II: The Yellowstone crust-mantle volcanic system (16.07.2018)',
        en: 'A window into Yellowstone’s interior, part II: The Yellowstone crust-mantle volcanic system (16 Jul 2018)',
      },
      publisher: { de: 'Yellowstone Volcano Observatory, USGS (Caldera Chronicles)', en: 'Yellowstone Volcano Observatory, USGS (Caldera Chronicles)' },
      url: 'https://www.usgs.gov/observatories/yvo/news/window-yellowstones-interior-part-ii-yellowstone-crust-mantle-volcanic',
    },
    {
      title: {
        de: 'The Yellowstone magmatic system from the mantle plume to the upper crust',
        en: 'The Yellowstone magmatic system from the mantle plume to the upper crust',
      },
      publisher: {
        de: 'Huang, H.-H., Lin, F.-C., Schmandt, B., Farrell, J., Smith, R. B. und Tsai, V. C., Science 348 (6236), S. 773–776, 2015',
        en: 'Huang, H.-H., Lin, F.-C., Schmandt, B., Farrell, J., Smith, R. B. and Tsai, V. C., Science 348 (6236), pp. 773–776, 2015',
      },
      url: 'https://doi.org/10.1126/science.aaa5648',
    },
    {
      title: {
        de: 'The Yellowstone hotspot and Columbia River Basalts (09.12.2019; Alter der Vulkanfelder der Hotspot-Spur)',
        en: 'The Yellowstone hotspot and Columbia River Basalts (9 Dec 2019; ages of the volcanic fields along the hotspot track)',
      },
      publisher: { de: 'Yellowstone Volcano Observatory, USGS (Caldera Chronicles)', en: 'Yellowstone Volcano Observatory, USGS (Caldera Chronicles)' },
      url: 'https://www.usgs.gov/news/yellowstone-hotspot-and-columbia-river-basalts',
    },
    {
      title: {
        de: 'Track of the Yellowstone hotspot showing ages and locations of volcanic fields (Lage der Spur auf der Mini-Karte)',
        en: 'Track of the Yellowstone hotspot showing ages and locations of volcanic fields (position of the track on the mini map)',
      },
      publisher: {
        de: 'Pierce, K. L. und Morgan, L. A., U.S. Geological Survey, nach Open-File Report 90-415',
        en: 'Pierce, K. L. and Morgan, L. A., U.S. Geological Survey, after Open-File Report 90-415',
      },
      url: 'https://www.usgs.gov/media/images/track-yellowstone-hotspot-showing-ages-and-locations-volcanic-fields',
    },
    {
      title: {
        de: 'Just how long has the Yellowstone hotspot been around? (31.01.2021)',
        en: 'Just how long has the Yellowstone hotspot been around? (31 Jan 2021)',
      },
      publisher: {
        de: 'Poland, M. und Camp, V., Yellowstone Volcano Observatory, USGS (Caldera Chronicles)',
        en: 'Poland, M. and Camp, V., Yellowstone Volcano Observatory, USGS (Caldera Chronicles)',
      },
      url: 'https://www.usgs.gov/observatories/yvo/news/just-how-long-has-yellowstone-hotspot-been-around',
    },
    {
      title: {
        de: 'Geodynamics of the Yellowstone hotspot and mantle plume: Seismic and GPS imaging, kinematics, and mantle flow',
        en: 'Geodynamics of the Yellowstone hotspot and mantle plume: Seismic and GPS imaging, kinematics, and mantle flow',
      },
      publisher: {
        de: 'Smith, R. B., Jordan, M., Steinberger, B. u. a., Journal of Volcanology and Geothermal Research 188, S. 26–56, 2009',
        en: 'Smith, R. B., Jordan, M., Steinberger, B. et al., Journal of Volcanology and Geothermal Research 188, pp. 26–56, 2009',
      },
      url: 'https://doi.org/10.1016/j.jvolgeores.2009.08.020',
    },
    {
      title: {
        de: 'Lower-mantle plume beneath the Yellowstone hotspot revealed by core waves',
        en: 'Lower-mantle plume beneath the Yellowstone hotspot revealed by core waves',
      },
      publisher: {
        de: 'Nelson, P. L. und Grand, S. P., Nature Geoscience 11, S. 280–284, 2018',
        en: 'Nelson, P. L. and Grand, S. P., Nature Geoscience 11, pp. 280–284, 2018',
      },
      url: 'https://doi.org/10.1038/s41561-018-0075-y',
    },
    {
      title: { de: 'Upper-mantle origin of the Yellowstone hotspot', en: 'Upper-mantle origin of the Yellowstone hotspot' },
      publisher: {
        de: 'Christiansen, R. L., Foulger, G. R. und Evans, J. R., Geological Society of America Bulletin 114 (10), S. 1245–1256, 2002',
        en: 'Christiansen, R. L., Foulger, G. R. and Evans, J. R., Geological Society of America Bulletin 114 (10), pp. 1245–1256, 2002',
      },
      url: 'https://doi.org/10.1130/0016-7606(2002)114%3C1245:UMOOTY%3E2.0.CO;2',
    },
    {
      title: { de: 'The source of Yellowstone’s heat (16.04.2018)', en: 'The source of Yellowstone’s heat (16 Apr 2018)' },
      publisher: { de: 'Yellowstone Volcano Observatory, USGS (Caldera Chronicles)', en: 'Yellowstone Volcano Observatory, USGS (Caldera Chronicles)' },
      url: 'https://www.usgs.gov/observatories/yvo/news/source-yellowstones-heat',
    },
    {
      title: {
        de: 'July 23, 2024, hydrothermal explosion in Biscuit Basin (29.07.2024)',
        en: 'July 23, 2024, hydrothermal explosion in Biscuit Basin (29 Jul 2024)',
      },
      publisher: { de: 'Yellowstone Volcano Observatory, USGS (Caldera Chronicles)', en: 'Yellowstone Volcano Observatory, USGS (Caldera Chronicles)' },
      url: 'https://www.usgs.gov/observatories/yvo/news/july-23-2024-hydrothermal-explosion-biscuit-basin',
    },
    {
      title: {
        de: 'Yellowstone Volcano Observatory Monthly Update (01.07.2026; Hebung am Nordrand der Caldera)',
        en: 'Yellowstone Volcano Observatory Monthly Update (1 Jul 2026; uplift on the north caldera rim)',
      },
      publisher: { de: 'U.S. Geological Survey, Hazard Notification System', en: 'U.S. Geological Survey, Hazard Notification System' },
      url: 'https://volcanoes.usgs.gov/hans-public/notice/DOI-USGS-YVO-2026-07-01T17:25:56+00:00',
    },
    {
      title: {
        de: 'Volcano Updates: Yellowstone (Monatsbericht vom 01.12.2026)',
        en: 'Volcano Updates: Yellowstone (monthly update of 1 Dec 2026)',
      },
      publisher: { de: 'Yellowstone Volcano Observatory, USGS', en: 'Yellowstone Volcano Observatory, USGS' },
      url: 'https://www.usgs.gov/volcanoes/yellowstone/volcano-updates',
    },
    {
      title: { de: 'Hydrothermal Features', en: 'Hydrothermal Features' },
      publisher: { de: 'National Park Service, Yellowstone', en: 'National Park Service, Yellowstone' },
      url: 'https://www.nps.gov/yell/learn/nature/hydrothermal-features.htm',
    },
    {
      title: { de: 'History & Culture', en: 'History & Culture' },
      publisher: { de: 'National Park Service, Yellowstone', en: 'National Park Service, Yellowstone' },
      url: 'https://www.nps.gov/yell/learn/historyculture/index.htm',
    },
    {
      title: { de: 'Obsidian Cliff', en: 'Obsidian Cliff' },
      publisher: { de: 'National Park Service, Yellowstone', en: 'National Park Service, Yellowstone' },
      url: 'https://www.nps.gov/yell/learn/historyculture/obsidiancliff.htm',
    },
    {
      title: { de: 'Safety', en: 'Safety' },
      publisher: { de: 'National Park Service, Yellowstone', en: 'National Park Service, Yellowstone' },
      url: 'https://www.nps.gov/yell/planyourvisit/safety.htm',
    },
    YELLOWSTONE_IMAGE_SOURCE,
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
