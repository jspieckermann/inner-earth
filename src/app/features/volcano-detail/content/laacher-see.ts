import { LAACHER_SEE_IMAGE, LAACHER_SEE_IMAGE_SOURCE } from './laacher-see-image';
import { LAACHER_SEE_MAP_GEO } from './laacher-see-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Laacher See. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 18.12.2026, Prüfung
 * durch mr-blue steht aus.
 *
 * Strittig oder unsicher und deshalb vorsichtig formuliert:
 * - Mantelplume unter der Eifel: Ritter u. a. 2001 und Kreemer u. a. 2020 dafür; Jansen u. a. 2024: weder sicher
 *   belegt noch ausgeschlossen → „Die Frage ist offen“.
 * - Datum des Ausbruchs: Reinig u. a. 2021 13.006 ± 9 Jahre vor 1950 → „vor rund 13.000 Jahren“; Zeitleiste -11056.
 * - Menge: Schmincke u. a. 1999 rund 6,3 km³ Magma; Universität Mainz 2021 rund 20 km³ Tephra → beide so genannt.
 * - Tiefe Beben: Hensch u. a. 2019; Einschätzung des Landesamts für Geologie und Bergbau Rheinland-Pfalz, Stand
 *   Oktober 2025. Eine neuere Gesamteinschätzung war am 18.12.2026 nicht auffindbar → ausdrücklich „Stand Oktober 2025“.
 * Keine Prognose.
 */
export const LAACHER_SEE: VolcanoDetailContent = {
  id: 'laacher-see',
  image: {
    ...LAACHER_SEE_IMAGE,
    alt: {
      de: 'Luftaufnahme des Laacher Sees: ein fast runder, dunkelblauer See in einem bewaldeten Kessel, dahinter Felder und Dörfer der Eifel',
      en: 'Aerial view of Laacher See: an almost round, dark blue lake in a wooded basin, with fields and villages of the Eifel behind it',
    },
  },
  plateSetting: {
    de: 'Mitten auf der Eurasischen Platte, Hunderte Kilometer von der nächsten Plattengrenze entfernt',
    en: 'In the middle of the Eurasian Plate, hundreds of kilometres from the nearest plate boundary',
  },
  essentials: [
    {
      de: 'Der Laacher See in der Eifel liegt in einem Vulkankessel, einer Caldera. Er ist kein Kratersee, sondern füllt den eingestürzten Kessel.',
      en: 'Laacher See in the Eifel lies in a volcanic basin, a caldera. It is not a crater lake; it fills the collapsed basin.',
    },
    {
      de: 'Vor rund 13.000 Jahren gab es hier einen der größten Vulkanausbrüche Mitteleuropas der letzten 100.000 Jahre. Seine Asche fiel bis nach Norditalien und bis in die Gegend von Sankt Petersburg.',
      en: 'About 13,000 years ago one of Central Europe’s largest eruptions of the last 100,000 years took place here. Its ash fell as far as northern Italy and the area around St Petersburg.',
    },
    {
      de: 'Der Vulkan gilt als schlafend, aber nicht als erloschen. Tief unter ihm messen Fachleute seit 2013 leise Erdbeben.',
      en: 'The volcano is considered dormant, but not extinct. Since 2013 experts have measured faint earthquakes deep beneath it.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Die Eifel liegt mitten auf der Eurasischen Platte. Die nächste Plattengrenze ist Hunderte Kilometer entfernt. Trotzdem gibt es hier zwei Vulkanfelder: die Westeifel und die Osteifel. Der Laacher See gehört zur Osteifel.',
        en: 'The Eifel lies in the middle of the Eurasian Plate. The nearest plate boundary is hundreds of kilometres away. Even so, there are two volcanic fields here: the West Eifel and the East Eifel. Laacher See belongs to the East Eifel.',
      },
      {
        de: 'Woher das Magma kommt, ist nicht ganz geklärt. Messungen von Erdbebenwellen zeigen unter der Eifel eine Zone mit heißem Gestein im Erdmantel. Manche Fachleute sehen darin einen Mantelplume, eine aufsteigende Säule aus heißem Gestein. Dazu passt, dass sich die Region um rund 1 mm im Jahr hebt. Untersuchungen der Gesteine können einen Plume aber weder sicher belegen noch ausschließen. Die Frage ist offen.',
        en: 'Where the magma comes from is not fully settled. Measurements of earthquake waves show a zone of hot rock in the mantle beneath the Eifel. Some experts see it as a mantle plume, a rising column of hot rock. This fits with the region rising by about 1 mm a year. But studies of the rocks can neither firmly confirm nor rule out a plume. The question is open.',
      },
      {
        de: 'Vor dem großen Ausbruch sammelte sich unter dem Laacher See über Zehntausende Jahre Magma in der Kruste. Dann brach es in einem gewaltigen Ausbruch hervor.',
        en: 'Before the great eruption, magma collected in the crust beneath Laacher See over tens of thousands of years. Then it burst out in a huge eruption.',
      },
    ],
    map: {
      geo: LAACHER_SEE_MAP_GEO,
      volcanoes: [
        {
          id: 'laacher-see',
          name: { de: 'Laacher See', en: 'Laacher See' },
          main: true,
          labelOffset: [12, -8],
        },
        {
          id: 'west-eifel-volcanic-field',
          name: { de: 'Westeifel-Vulkanfeld', en: 'West Eifel volcanic field' },
          labelOffset: [-10, 16],
          labelAnchor: 'end',
        },
      ],
      motion: {
        from: [470, 330],
        to: [530, 280],
        label: {
          x: 462,
          y: 346,
          anchor: 'end',
          text: { de: 'Platte driftet nach Nordosten', en: 'Plate drifts north-east' },
          tone: 'plate',
          small: true,
        },
      },
      labels: [
        {
          x: 60,
          y: 150,
          text: { de: 'Nordsee', en: 'North Sea' },
          tone: 'muted',
          anchor: 'middle',
        },
        {
          x: 360,
          y: 200,
          text: { de: 'Mitteleuropa', en: 'Central Europe' },
          tone: 'land',
          anchor: 'middle',
        },
        {
          x: 470,
          y: 440,
          text: { de: 'Eurasische Platte', en: 'Eurasian Plate' },
          tone: 'plate',
          anchor: 'middle',
        },
      ],
      caption: {
        de: 'Die Eifel liegt mitten auf der Eurasischen Platte. Die nächste Plattengrenze ist Hunderte Kilometer entfernt und liegt außerhalb der Karte. Gemessen im weltweiten Bezugssystem bewegt sich die Platte hier langsam nach Nordosten (Pfeil). Ob unter der Eifel ein Mantelplume aufsteigt, ist umstritten.',
        en: 'The Eifel lies in the middle of the Eurasian Plate. The nearest plate boundary is hundreds of kilometres away and lies outside the map. Measured in the global reference frame, the plate here moves slowly north-eastwards (arrow). Whether a mantle plume rises beneath the Eifel is disputed.',
      },
    },
  },
  structure: crossSectionFromTemplate('caldera', {
    title: {
      de: 'Querschnitt durch den Laacher See von West nach Ost',
      en: 'Cross-section through Laacher See from west to east',
    },
    height: 0.6,
    seaLevel: 'none',
    sides: {
      west: { de: 'West', en: 'West' },
      east: { de: 'Ost · zum Rhein', en: 'East · towards the Rhine' },
    },
    overrides: {
      magma: {
        label: { de: 'Magma in der Kruste', en: 'Magma in the crust' },
        text: {
          de: 'Vor dem Ausbruch lag hier ein großer Magmaspeicher. Messungen zeigen heute in 4 bis 10 km Tiefe eine Zone, die vielleicht noch Reste von Magma enthält.',
          en: 'Before the eruption a large magma store lay here. Today measurements show a zone 4 to 10 km down that may still hold remnants of magma.',
        },
      },
      conduit: {
        label: { de: 'Weg nach oben', en: 'Path upwards' },
        text: {
          de: 'In 10 bis 40 km Tiefe gibt es seit 2013 leise, tiefe Erdbeben. Fachleute deuten sie so: Langsam steigen Magma und Gase aus dem Erdmantel nach. Die Beben sind sehr schwach und an der Oberfläche nicht zu spüren.',
          en: 'Since 2013 there have been faint, deep earthquakes 10 to 40 km down. Experts interpret them like this: magma and gases are slowly rising from the mantle. The quakes are very weak and cannot be felt at the surface.',
        },
      },
      caldera: {
        label: { de: 'Caldera', en: 'Caldera' },
        text: {
          de: 'Als sich der Magmaspeicher beim Ausbruch leerte, brach die Decke darüber ein. So entstand der Kessel, rund 2,3 km lang und 1,9 km breit.',
          en: 'When the magma store emptied during the eruption, the roof above it collapsed. That is how the basin formed, about 2.3 km long and 1.9 km wide.',
        },
      },
      wall: {
        label: { de: 'Kesselrand', en: 'Basin rim' },
        text: {
          de: 'Rund um den Kessel liegen Bims und Asche des Ausbruchs. An der Wingertsbergwand bei Mendig sieht man die Schichten wie in einem Buch.',
          en: 'Pumice and ash from the eruption lie all around the basin. At the Wingertsberg wall near Mendig the layers can be seen like the pages of a book.',
        },
      },
    },
    extraParts: [
      {
        after: 'caldera',
        part: {
          id: 'lake',
          label: { de: 'Laacher See', en: 'Laacher See' },
          text: {
            de: 'Der See bedeckt rund 3,3 km² und ist an der tiefsten Stelle etwa 51 m tief. Im See und am Ufer steigen Gasbläschen auf. Es ist Kohlendioxid, das aus dem Magma in der Tiefe stammt.',
            en: 'The lake covers about 3.3 km² and is about 51 m deep at its deepest point. In the lake and along the shore gas bubbles rise. It is carbon dioxide that comes from magma deep below.',
          },
          shape: {
            d: 'M338 290L686 290L683 302L680 311L360 311L340 300Z',
            material: 'water',
          },
          marker: [420, 300],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -11056,
      approximate: true,
      text: {
        de: 'Großer Ausbruch des Laacher-See-Vulkans. Asche fällt über weiten Teilen Europas. Danach bricht der Kessel ein, in dem heute der See liegt.',
        en: 'Great eruption of the Laacher See volcano. Ash falls across large parts of Europe. Afterwards the basin collapses in which the lake lies today.',
      },
    },
    {
      from: -8900,
      approximate: true,
      text: {
        de: 'Letzter Ausbruch in der Eifel: Im Westeifel-Vulkanfeld entsteht das Ulmener Maar.',
        en: 'Most recent eruption in the Eifel: the Ulmener Maar forms in the West Eifel volcanic field.',
      },
    },
    {
      from: 1093,
      text: {
        de: 'Am Ufer des Sees entsteht die Benediktinerabtei Maria Laach.',
        en: 'The Benedictine abbey of Maria Laach is established on the shore of the lake.',
      },
    },
    {
      from: 2013,
      text: {
        de: 'Erstmals werden tief unter dem Laacher See leise, tiefe Erdbeben registriert.',
        en: 'For the first time, faint deep earthquakes are recorded far beneath Laacher See.',
      },
    },
    {
      from: 2022,
      text: {
        de: 'Das Deutsche GeoForschungsZentrum baut ein Observatorium auf. Ein dichtes Netz von Messgeräten durchleuchtet den Untergrund der Eifel.',
        en: 'The GFZ German Research Centre for Geosciences sets up an observatory. A dense network of instruments scans the ground beneath the Eifel.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch vor 13.000 Jahren', en: 'The eruption 13,000 years ago' },
    paragraphs: [
      {
        de: 'Vor rund 13.000 Jahren ging die letzte Eiszeit zu Ende. In der Eifel wuchsen Wälder. Dann brach unter dem heutigen Laacher See ein Vulkan aus.',
        en: 'About 13,000 years ago the last Ice Age was coming to an end. Forests grew in the Eifel. Then a volcano erupted beneath what is now Laacher See.',
      },
      {
        de: 'Eine Säule aus Asche und Bims stieg mindestens 20 km hoch. Glühende Ströme aus Gas und Gestein rasten die Hänge hinab und begruben die Wälder. Manche Bäume blieben verkohlt in der Asche erhalten. Insgesamt warf der Vulkan rund 20 km³ Asche und Bims aus.',
        en: 'A column of ash and pumice rose at least 20 km high. Glowing flows of gas and rock raced down the slopes and buried the forests. Some trees were preserved, charred, in the ash. In all, the volcano threw out about 20 km³ of ash and pumice.',
      },
      {
        de: 'Asche und Bims stauten den nahen Rhein. Dahinter bildete sich ein See von rund 140 km². Als der Damm brach, raste eine Flutwelle das Rheintal hinab. Ihre Ablagerungen findet man noch bei Bonn, mehr als 50 km entfernt.',
        en: 'Ash and pumice dammed the nearby Rhine. Behind it a lake of about 140 km² formed. When the dam burst, a flood wave raced down the Rhine valley. Its deposits can still be found near Bonn, more than 50 km away.',
      },
      {
        de: 'Die verkohlten Bäume verraten das Alter: Aus ihren Jahresringen und mit der Radiokarbon-Methode bestimmten Forschende 2021 das Datum auf 13.006 Jahre vor 1950, auf neun Jahre genau.',
        en: 'The charred trees reveal the age: using their annual rings and radiocarbon dating, researchers fixed the date in 2021 at 13,006 years before 1950, to within nine years.',
      },
    ],
    note: {
      de: 'Warum ist das Datum so wichtig? Die Asche liegt als dünne Schicht in Seen und Mooren in weiten Teilen Europas. Wer sie findet, weiß: Diese Schicht ist überall gleich alt.',
      en: 'Why does the date matter so much? The ash lies as a thin layer in lakes and bogs across large parts of Europe. Anyone who finds it knows: this layer is the same age everywhere.',
    },
  },
  people: [
    {
      title: { de: 'Ein Kloster am Vulkan', en: 'A monastery by the volcano' },
      text: {
        de: 'Seit 1093 steht am Ufer die Benediktinerabtei Maria Laach. Am Bau ihrer Kirche wurde mehr als 130 Jahre lang gearbeitet.',
        en: 'Since 1093 the Benedictine abbey of Maria Laach has stood on the shore. Building its church took more than 130 years.',
      },
    },
    {
      title: { de: 'Der See wird kleiner', en: 'The lake gets smaller' },
      text: {
        de: 'Zweimal senkten Menschen den Wasserspiegel: im Mittelalter und im 19. Jahrhundert. Dafür gruben sie Stollen durch den Kesselrand. So gewannen sie Ackerland.',
        en: 'Twice people lowered the water level: in the Middle Ages and in the 19th century. To do so they dug tunnels through the rim of the basin. That way they gained farmland.',
      },
    },
    {
      title: { de: 'Vulkanpark', en: 'Volcano park' },
      text: {
        de: 'Rund um den See erklärt heute der Vulkanpark mit vielen Stationen die Geschichte der Vulkane in der Osteifel.',
        en: 'Today the volcano park around the lake explains the history of the East Eifel volcanoes at many sites.',
      },
    },
  ],
  today: {
    asOf: '2026-12-18',
    paragraphs: [
      {
        de: 'Der Landeserdbebendienst Rheinland-Pfalz überwacht die Eifel zusammen mit dem Deutschen GeoForschungsZentrum (GFZ) und dem Karlsruher Institut für Technologie (KIT). Seismometer, GPS-Stationen und Gasmessungen zeichnen auf, was im Untergrund geschieht.',
        en: 'The Rhineland-Palatinate state earthquake service monitors the Eifel together with the GFZ German Research Centre for Geosciences and the Karlsruhe Institute of Technology (KIT). Seismometers, GPS stations and gas measurements record what is happening underground.',
      },
      {
        de: 'Seit 2013 messen die Fachleute tief unter dem See leise Erdbeben in 10 bis 40 km Tiefe. Sie deuten sie als Zeichen, dass langsam Magma und Gase aus dem Erdmantel aufsteigen. Ein Ausbruch steht dadurch nicht bevor.',
        en: 'Since 2013 experts have measured faint earthquakes 10 to 40 km beneath the lake. They interpret them as a sign that magma and gases are slowly rising from the mantle. This does not mean an eruption is imminent.',
      },
      {
        de: 'Stand Oktober 2025: Das Landesamt für Geologie und Bergbau Rheinland-Pfalz stuft den Vulkan als lange schlafend ein. Würde er erwachen, gäbe es deutliche Vorzeichen, etwa Schwärme von Erdbeben in geringer Tiefe. Solche Vorzeichen wurden nicht beobachtet.',
        en: 'As of October 2025: the Rhineland-Palatinate State Office for Geology and Mining classes the volcano as long dormant. If it were to wake up, there would be clear warning signs, such as swarms of shallow earthquakes. No such signs have been observed.',
      },
    ],
    monitoring: {
      label: {
        de: 'Landesamt für Geologie und Bergbau Rheinland-Pfalz (Landeserdbebendienst)',
        en: 'Rhineland-Palatinate State Office for Geology and Mining (state earthquake service)',
      },
      url: 'https://www.lgb-rlp.de/',
    },
  },
  visit: [
    {
      title: { de: 'Am See', en: 'At the lake' },
      text: {
        de: 'Die Abtei Maria Laach liegt direkt am See. Mit etwas Glück sieht man bei ruhigem Wasser Gasbläschen aufsteigen.',
        en: 'The abbey of Maria Laach lies right on the lake. With some luck you can see gas bubbles rising when the water is calm.',
      },
    },
    {
      title: { de: 'Wingertsbergwand', en: 'Wingertsberg wall' },
      text: {
        de: 'Bei Mendig zeigt eine hohe Wand die Schichten des Ausbruchs. 20 Bildtafeln erklären, was vor 13.000 Jahren geschah.',
        en: 'Near Mendig a tall wall shows the layers of the eruption. 20 illustrated boards explain what happened 13,000 years ago.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'So groß wie Pinatubo', en: 'As big as Pinatubo' },
      text: {
        de: 'Mit rund 6 km³ Magma war der Ausbruch ähnlich groß wie der des Pinatubo auf den Philippinen 1991; beide erreichen Stufe 6 von 8.',
        en: 'With about 6 km³ of magma, the eruption was similar in size to that of Pinatubo in the Philippines in 1991; both reach level 6 out of 8.',
      },
    },
    {
      title: { de: 'Nicht der letzte Ausbruch', en: 'Not the last eruption' },
      text: {
        de: 'Nach dem Laacher See brach die Eifel noch einmal aus. Vor rund 10.900 Jahren entstand in der Westeifel das Ulmener Maar. Es ist der bisher letzte Ausbruch in der Eifel.',
        en: 'After Laacher See the Eifel erupted once more. About 10,900 years ago the Ulmener Maar formed in the West Eifel. It is the most recent eruption in the Eifel so far.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Vulkane mitten auf der Platte', en: 'Volcanoes in the middle of a plate' },
      text: {
        de: 'Die meisten Vulkane liegen an Plattengrenzen. Einige wachsen aber mitten auf einer Platte, wie in der Eifel. Eine mögliche Erklärung ist heißes Gestein, das aus großer Tiefe aufsteigt.',
        en: 'Most volcanoes lie on plate boundaries. But some grow in the middle of a plate, as in the Eifel. One possible explanation is hot rock rising from great depth.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist eine Caldera?', en: 'What is a caldera?' },
      text: {
        de: 'Eine Caldera ist ein großer Kessel in einem Vulkan. Sie entsteht, wenn sich die Magmakammer bei einem Ausbruch leert und die Decke darüber einbricht.',
        en: 'A caldera is a large basin in a volcano. It forms when the magma chamber empties during an eruption and the roof above it collapses.',
      },
      topic: { de: 'Aufbau eines Vulkans', en: 'How a volcano is built' },
    },
  ],
  sources: [
    {
      title: {
        de: 'Osteifel-Vulkanfeld (210812), mit dem Laacher See als jüngstem Ausbruch',
        en: 'East Eifel Volcanic Field (210812), with Laacher See as its youngest eruption',
      },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=210812',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'Rout & Wörner (2020): Magmaspeicher des Laacher-See-Vulkans vor dem Ausbruch, Contributions to Mineralogy and Petrology',
        en: 'Rout & Wörner (2020): the magma reservoir of the Laacher See volcano before the eruption, Contributions to Mineralogy and Petrology',
      },
      publisher: { de: 'Springer', en: 'Springer' },
      url: 'https://doi.org/10.1007/s00410-020-01710-3',
    },
    {
      title: {
        de: 'Precise date for the Laacher See eruption synchronizes the Younger Dryas',
        en: 'Precise date for the Laacher See eruption synchronizes the Younger Dryas',
      },
      publisher: {
        de: 'Reinig, F., Wacker, L., Jöris, O. u. a., Nature 595, S. 66–69, 2021',
        en: 'Reinig, F., Wacker, L., Jöris, O. et al., Nature 595, pp. 66–69, 2021',
      },
      url: 'https://doi.org/10.1038/s41586-021-03608-x',
    },
    {
      title: {
        de: 'Eruption of the Laacher See volcano redated (Pressemitteilung, 1. Juli 2021)',
        en: 'Eruption of the Laacher See volcano redated (press release, 1 July 2021)',
      },
      publisher: {
        de: 'Johannes Gutenberg-Universität Mainz',
        en: 'Johannes Gutenberg University Mainz',
      },
      url: 'https://press.uni-mainz.de/eruption-of-the-laacher-see-volcano-redated',
    },
    {
      title: {
        de: 'Evolution and environmental impacts of the eruption of Laacher See Volcano (Germany) 12,900 a BP',
        en: 'Evolution and environmental impacts of the eruption of Laacher See Volcano (Germany) 12,900 a BP',
      },
      publisher: {
        de: 'Schmincke, H.-U., Park, C. und Harms, E., Quaternary International 61, S. 61–72, 1999',
        en: 'Schmincke, H.-U., Park, C. and Harms, E., Quaternary International 61, pp. 61–72, 1999',
      },
      url: 'https://doi.org/10.1016/S1040-6182(99)00017-8',
    },
    {
      title: {
        de: 'Lake Formation and Catastrophic Dam Burst during the Late Pleistocene Laacher See Eruption (Germany)',
        en: 'Lake Formation and Catastrophic Dam Burst during the Late Pleistocene Laacher See Eruption (Germany)',
      },
      publisher: {
        de: 'Park, C. und Schmincke, H.-U., Naturwissenschaften 84, S. 521–525, 1997',
        en: 'Park, C. and Schmincke, H.-U., Naturwissenschaften 84, pp. 521–525, 1997',
      },
      url: 'https://doi.org/10.1007/s001140050438',
    },
    {
      title: {
        de: 'Deep low-frequency earthquakes reveal ongoing magmatic recharge beneath Laacher See Volcano (Eifel, Germany)',
        en: 'Deep low-frequency earthquakes reveal ongoing magmatic recharge beneath Laacher See Volcano (Eifel, Germany)',
      },
      publisher: {
        de: 'Hensch, M., Dahm, T., Ritter, J. u. a., Geophysical Journal International 216, S. 2025–2036, 2019',
        en: 'Hensch, M., Dahm, T., Ritter, J. et al., Geophysical Journal International 216, pp. 2025–2036, 2019',
      },
      url: 'https://doi.org/10.1093/gji/ggy532',
    },
    {
      title: {
        de: 'Häufige Fragen zu tiefen Erdbeben und Vulkanismus in der Eifel (Oktober 2025)',
        en: 'Frequently asked questions on deep earthquakes and volcanism in the Eifel (October 2025)',
      },
      publisher: {
        de: 'Landesamt für Geologie und Bergbau Rheinland-Pfalz',
        en: 'Rhineland-Palatinate State Office for Geology and Mining',
      },
      url: 'https://www.lgb-rlp.de/fileadmin/dokumente/pdf/2025/FAQ_eifel_DLF.pdf',
    },
    {
      title: {
        de: 'Häufige Fragen zur Eifel-Forschung (17. September 2025)',
        en: 'Frequently asked questions on Eifel research (17 September 2025)',
      },
      publisher: {
        de: 'GFZ Helmholtz-Zentrum für Geoforschung',
        en: 'GFZ Helmholtz Centre for Geosciences',
      },
      url: 'https://www.gfz.de/fileadmin/gfz/sec21/projects/Eifel/FAQ_eifel_public_17092025.pdf',
    },
    {
      title: {
        de: 'A mantle plume below the Eifel volcanic fields, Germany',
        en: 'A mantle plume below the Eifel volcanic fields, Germany',
      },
      publisher: {
        de: 'Ritter, J. R. R., Jordan, M., Christensen, U. R. u. a., Earth and Planetary Science Letters 186, S. 7–14, 2001',
        en: 'Ritter, J. R. R., Jordan, M., Christensen, U. R. et al., Earth and Planetary Science Letters 186, pp. 7–14, 2001',
      },
      url: 'https://doi.org/10.1016/S0012-821X(01)00226-6',
    },
    {
      title: {
        de: 'Geodetic evidence for a buoyant mantle plume beneath the Eifel volcanic area, NW Europe',
        en: 'Geodetic evidence for a buoyant mantle plume beneath the Eifel volcanic area, NW Europe',
      },
      publisher: {
        de: 'Kreemer, C., Blewitt, G. und Davis, P. M., Geophysical Journal International 222, S. 1316–1332, 2020',
        en: 'Kreemer, C., Blewitt, G. and Davis, P. M., Geophysical Journal International 222, pp. 1316–1332, 2020',
      },
      url: 'https://doi.org/10.1093/gji/ggaa227',
    },
    {
      title: {
        de: 'Petrogenesis of volcanic rocks from the Quaternary Eifel volcanic fields, Germany',
        en: 'Petrogenesis of volcanic rocks from the Quaternary Eifel volcanic fields, Germany',
      },
      publisher: {
        de: 'Jansen, M. W., Münker, C., Pakulla, J. J. u. a., Contributions to Mineralogy and Petrology 179, 57, 2024',
        en: 'Jansen, M. W., Münker, C., Pakulla, J. J. et al., Contributions to Mineralogy and Petrology 179, 57, 2024',
      },
      url: 'https://doi.org/10.1007/s00410-024-02137-w',
    },
    {
      title: { de: 'ITRF2014 plate motion model', en: 'ITRF2014 plate motion model' },
      publisher: {
        de: 'Altamimi, Z., Métivier, L., Rebischung, P. u. a., Geophysical Journal International 209, S. 1906–1912, 2017',
        en: 'Altamimi, Z., Métivier, L., Rebischung, P. et al., Geophysical Journal International 209, pp. 1906–1912, 2017',
      },
      url: 'https://doi.org/10.1093/gji/ggx136',
    },
    {
      title: {
        de: 'Gas migration beneath Laacher See: acoustic imaging of shallow CO2 in the sediment and water column',
        en: 'Gas migration beneath Laacher See: acoustic imaging of shallow CO2 in the sediment and water column',
      },
      publisher: {
        de: 'Albers, S., Vandorpe, T., Caudron, C. u. a., EGU General Assembly 2024, EGU24-14791',
        en: 'Albers, S., Vandorpe, T., Caudron, C. et al., EGU General Assembly 2024, EGU24-14791',
      },
      url: 'https://meetingorganizer.copernicus.org/EGU24/EGU24-14791.html',
    },
    {
      title: { de: 'Laacher See', en: 'Laacher See' },
      publisher: {
        de: 'KuLaDig – Kultur. Landschaft. Digital. (LVR und Partner)',
        en: 'KuLaDig – Kultur. Landschaft. Digital. (LVR and partners)',
      },
      url: 'https://www.kuladig.de/Objektansicht/KLD-291604',
    },
    {
      title: { de: 'Wingertsbergwand', en: 'Wingertsberg wall' },
      publisher: { de: 'Deutsche Vulkanstraße', en: 'German Volcano Route' },
      url: 'https://www.deutsche-vulkanstrasse.com/en/geology/wingertsberg',
    },
    {
      title: {
        de: 'Vulkanpark – Nationaler Geopark Laacher See',
        en: 'Volcano park – Laacher See national geopark',
      },
      publisher: { de: 'Eifel Tourismus GmbH', en: 'Eifel Tourismus GmbH' },
      url: 'https://www.eifel.info/en/nature/volcanicity-in-the-eifel/volcano-park-laacher-see-national-geopark',
    },
    LAACHER_SEE_IMAGE_SOURCE,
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
