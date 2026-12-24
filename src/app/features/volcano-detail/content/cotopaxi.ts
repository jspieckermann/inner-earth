import { COTOPAXI_IMAGE, COTOPAXI_IMAGE_SOURCE } from './cotopaxi-image';
import { COTOPAXI_MAP_GEO } from './cotopaxi-map';
import { ecuadorMap } from './ecuador-plate-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Cotopaxi. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 20.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Höhe: Daten der App und GVP 5.911 m, IG-EPN und Vasconez u. a. 2024 5.897 m → im Text „rund 5.900 m“, im Steckbrief
 *   die GVP-Höhe.
 * - Entfernung nach Quito: IG-EPN 45 km südöstlich, Vasconez u. a. 2024 60 km → IG-EPN, mit Herkunft.
 * - Größe des Gipfelkraters: IG-EPN 800 m (Nord–Süd) mal 650 m, GVP 550 mal 800 m → „bis zu 800 m“.
 * - Opfer 1877: „mehr als 400“ nach den Augenzeugenberichten von Sodiro (1877) und Wolf (1878), zusammengefasst in
 *   Vasconez u. a. 2024; eine amtliche Zählung gibt es nicht → mit Herkunft.
 * - Laufzeiten der Schlammströme 1877 (Latacunga rund 30 min, Valle de los Chillos unter 1 h, Pazifik nach über 18 h):
 *   Angaben der Augenzeugen, nicht gemessen → als Bericht formuliert.
 * - Stärke 2015: IG-EPN nennt den Ausbruch klein (VEI 1), die GVP-Liste führt die Phase höher → keine VEI-Zahl im Text.
 * - Datierung des großen Abbruchs „vor mehr als rund 5.000 Jahren“ nur nach GVP („sometime prior to about 5,000 years
 *   ago“) → als ungefähr markiert.
 * - Nordandenblock: Plattenmodell PB2002 (eigene Platte „North Andes“) und Nocquet u. a. 2014 („continental sliver“
 *   zwischen Nazca- und Südamerikanischer Platte) → im Text als eigener Block der Erdkruste am Rand Südamerikas.
 * - Wahrscheinlichste künftige Ausbrüche: nur als Einschätzung des IG-EPN wiedergegeben, keine eigene Prognose, keine
 *   Warnstufe.
 * - Besuch: Keine amtliche Quelle zu Zugangsregeln und Reisezeit gefunden → nur belegte Lage, Schließung 2015 und
 *   allgemeine Hinweise.
 */
export const COTOPAXI: VolcanoDetailContent = {
  id: 'cotopaxi',
  image: {
    ...COTOPAXI_IMAGE,
    alt: {
      de: 'Der Cotopaxi unter Wolken: Sein Gipfel ist von Gletschern bedeckt, die unteren Hänge sind dunkel und kahl. Im Vordergrund liegt eine weite, steinige Ebene',
      en: 'Cotopaxi beneath clouds: its summit is covered by glaciers, and the lower slopes are dark and bare. A wide, stony plain lies in the foreground',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Nazca-Platte nach Osten unter den Nordwestrand Südamerikas abtaucht',
    en: 'Above the zone where the Nazca Plate sinks eastwards beneath the north-western edge of South America',
  },
  essentials: [
    {
      de: 'Der Cotopaxi ist rund 5.900 m hoch. Er liegt nach Angaben des Instituto Geofísico rund 45 km südöstlich von Quito, der Hauptstadt Ecuadors.',
      en: 'Cotopaxi is about 5,900 m high. According to the Instituto Geofísico it lies about 45 km south-east of Quito, the capital of Ecuador.',
    },
    {
      de: 'Sein Kegel ist fast vollkommen ebenmäßig. Den Gipfel bedecken Gletscher von rund 10 km² Fläche.',
      en: 'Its cone is almost perfectly symmetrical. Glaciers covering about 10 km² blanket the summit.',
    },
    {
      de: 'Seit Beginn der spanischen Eroberung hatte er fünf große Ausbruchsphasen. Die letzte und am besten beschriebene ist die von 1877.',
      en: 'Since the start of the Spanish conquest it has had five major eruptive phases. The most recent and best described is that of 1877.',
    },
    {
      de: 'Die größte Gefahr sind Schlammströme aus Schmelzwasser und Asche. In den Tälern, die sie erreichen können, leben heute über 300.000 Menschen.',
      en: 'The greatest danger is mudflows of meltwater and ash. More than 300,000 people now live in the valleys they could reach.',
    },
    {
      de: 'Zuletzt brach der Cotopaxi 2015 und von Oktober 2022 bis Juli 2023 aus, beide Male mit Asche, aber vergleichsweise schwach.',
      en: 'Cotopaxi last erupted in 2015 and from October 2022 to July 2023, both times with ash but comparatively weakly.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Vor der Pazifikküste Ecuadors verläuft ein Tiefseegraben. Dort taucht die Nazca-Platte, ein Stück Meeresboden, nach Osten unter Südamerika ab, um etwa 5 bis 7 cm im Jahr. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und Magma steigt auf.',
        en: 'A deep-sea trench runs off the Pacific coast of Ecuador. There the Nazca Plate, a slab of seafloor, sinks eastwards beneath South America by about 5 to 7 cm a year. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and magma rises.',
      },
      {
        de: 'Der Rand Südamerikas ist hier nicht aus einem Stück. Die Küste und die Anden im Norden und in der Mitte Ecuadors gehören zum Nordandenblock, einem eigenen Block der Erdkruste. Er ist zwischen der Nazca-Platte und dem festen Kern der Südamerikanischen Platte eingeklemmt und bewegt sich etwas anders als dieser.',
        en: 'The edge of South America is not one solid piece here. The coast and the Andes of northern and central Ecuador belong to the North Andean Block, a separate block of the Earth’s crust. It is wedged between the Nazca Plate and the stable core of the South American Plate and moves slightly differently from it.',
      },
      {
        de: 'Die Anden Ecuadors bestehen aus zwei Gebirgsketten, der West- und der Ostkordillere. Auf beiden stehen Vulkane, dazwischen liegt ein Hochtal, die „Allee der Vulkane“. Der Cotopaxi steht auf der Ostkordillere. Sein heutiger Kegel ist jung: Er wuchs erst, nachdem ein älterer Berg an dieser Stelle vor mehr als rund 5.000 Jahren zum großen Teil abgebrochen war.',
        en: 'The Andes of Ecuador consist of two mountain ranges, the Western and the Eastern Cordillera. Volcanoes stand on both, with a high valley between them, the “Avenue of the Volcanoes”. Cotopaxi stands on the Eastern Cordillera. Its present cone is young: it only grew after a large part of an older mountain on this spot collapsed more than about 5,000 years ago.',
      },
    ],
    map: ecuadorMap(COTOPAXI_MAP_GEO, 'cotopaxi', {
      de: 'Vor der Küste Ecuadors taucht die Nazca-Platte nach Osten unter den Nordandenblock ab (Linie mit Zacken). Cotopaxi und Chimborazo gehören zum Vulkanbogen der Nordanden. Die gestrichelte Linie ohne Zacken ist im Plattenmodell die Grenze zwischen Nordandenblock und Südamerikanischer Platte. Dass sie fast durch den Cotopaxi läuft, ist eine starke Vereinfachung des Plattenmodells und kein Hinweis auf eine Grenze am Vulkan selbst.',
      en: 'Off the coast of Ecuador the Nazca Plate sinks eastwards beneath the North Andean Block (line with teeth). Cotopaxi and Chimborazo belong to the Northern Andean Volcanic Arc. In the plate model, the dashed line without teeth is the boundary between the North Andean Block and the South American Plate. That it runs almost through Cotopaxi is a strong simplification of the plate model, not a sign of a boundary at the volcano itself.',
    }),
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Cotopaxi von Nord nach Süd',
      en: 'Cross-section through Cotopaxi from north to south',
    },
    height: 1.05,
    craterWidth: 0.8,
    sides: {
      west: { de: 'Nord · Valle de los Chillos', en: 'North · Valle de los Chillos' },
      east: { de: 'Süd · Latacunga', en: 'South · Latacunga' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter dem Cotopaxi sammelt sich Magma, das zu Andesit erstarrt, einem recht zähen Gestein. In ihm steckt viel Gas, deshalb brechen viele Ausbrüche explosiv aus.',
          en: 'Magma collects beneath Cotopaxi and hardens into andesite, a fairly sticky rock. It contains a lot of gas, which is why many eruptions are explosive.',
        },
      },
      conduit: {
        text: {
          de: 'Durch den Schlot steigt Magma zum Gipfel auf. Die Asche vom Oktober 2022 bestand zu rund einem Fünftel aus frischem Gestein: Neues Magma war bis dicht unter die Oberfläche gelangt.',
          en: 'Magma rises to the summit through the conduit. About one fifth of the ash from October 2022 was fresh rock: new magma had come up to just below the surface.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Auf dem Gipfel liegen mehrere Krater ineinander. Der größte ist bis zu 800 m breit. Aus ihm steigen Dampf, Gase und bei Ausbrüchen Asche auf.',
          en: 'Several craters lie one inside another on the summit. The largest is up to 800 m across. Steam, gases and, during eruptions, ash rise from it.',
        },
        marker: [480, 48],
      },
      layers: {
        text: {
          de: 'Der Kegel ist aus vielen Lagen von Lava, Asche und den Ablagerungen glühender Lawinen gewachsen. Seine Hänge sind bis zu 35° steil, sein Fuß misst rund 20 km im Durchmesser.',
          en: 'The cone has grown from many layers of lava, ash and the deposits of glowing avalanches. Its slopes are up to 35° steep, and its base is about 20 km across.',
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
            de: 'Gletscher bedecken rund 10,5 km² des Gipfels. Sie sind im Mittel 47 m dick und enthalten zusammen rund 450 Millionen m³ Eis. Schmelzen heiße Lawinen bei einem Ausbruch das Eis, entsteht in Minuten sehr viel Wasser.',
            en: 'Glaciers cover about 10.5 km² of the summit. They are 47 m thick on average and together hold about 450 million m³ of ice. When hot avalanches melt the ice during an eruption, a great deal of water forms within minutes.',
          },
          shape: {
            d: 'M380 148L410 109L440 67L461 52L467 60L467 51L461 43L440 58L410 100L380 139Z M493 60L499 52L520 67L550 109L580 148L580 139L550 100L520 58L499 43L493 51Z',
            material: 'ice',
          },
          marker: [396, 112],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'lahar-deposits',
          label: { de: 'Ablagerungen von Schlammströmen', en: 'Mudflow deposits' },
          text: {
            de: 'Aus Schmelzwasser, Asche und Geröll entstehen Schlammströme, Lahare genannt. Sie folgen den Flusstälern nach Norden ins Valle de los Chillos und nach Süden bis Latacunga. Dort liegen die Ablagerungen früherer Ströme, zuletzt der großen von 1877.',
            en: 'Meltwater, ash and rubble form mudflows, called lahars. They follow the river valleys north into the Valle de los Chillos and south as far as Latacunga. The deposits of earlier flows lie there, most recently those of the great flows of 1877.',
          },
          shape: {
            d: 'M250 254L220 269L180 278L140 287L100 293L60 296L60 290L100 287L140 281L180 272L220 263L250 248Z M710 254L740 269L780 278L820 287L860 293L900 296L900 290L860 287L820 281L780 272L740 263L710 248Z',
            material: 'strata',
          },
          marker: [800, 256],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -3000,
      approximate: true,
      text: {
        de: 'Spätestens um diese Zeit bricht ein großer Teil des älteren Bergs ab. Danach wächst der heutige Kegel.',
        en: 'By this time at the latest, a large part of the older mountain collapses. Afterwards the present cone grows.',
      },
    },
    {
      from: 1130,
      approximate: true,
      text: {
        de: 'Ein sehr großer Ausbruch. Er ist der jüngste dieser Größe, den das Global Volcanism Program für den Cotopaxi führt.',
        en: 'A very large eruption. It is the most recent of this size that the Global Volcanism Program lists for Cotopaxi.',
      },
    },
    {
      from: 1532,
      to: 1534,
      text: {
        de: 'Die erste der fünf großen Ausbruchsphasen seit Beginn der spanischen Eroberung.',
        en: 'The first of the five major eruptive phases since the start of the Spanish conquest.',
      },
    },
    {
      from: 1742,
      to: 1744,
      text: {
        de: 'Eine große Ausbruchsphase. 1744 bricht der Berg besonders heftig aus.',
        en: 'A major eruptive phase. In 1744 the mountain erupts especially violently.',
      },
    },
    {
      from: 1766,
      to: 1768,
      text: {
        de: 'Die nächste große Ausbruchsphase, mit einem starken Ausbruch im April 1768.',
        en: 'The next major eruptive phase, with a strong eruption in April 1768.',
      },
    },
    {
      from: 1853,
      to: 1854,
      text: {
        de: 'Eine weitere große Ausbruchsphase.',
        en: 'Another major eruptive phase.',
      },
    },
    {
      from: 1877,
      to: 1880,
      text: {
        de: 'Die letzte große Ausbruchsphase. Am 26. Juni 1877 rasen Schlammströme in alle Richtungen ins Land.',
        en: 'The last major eruptive phase. On 26 June 1877 mudflows race across the land in all directions.',
      },
    },
    {
      from: 1940,
      text: {
        de: 'Einer der letzten kleineren Ausbrüche. Danach ist der Vulkan rund 70 Jahre lang weitgehend ruhig.',
        en: 'One of the last smaller eruptions. Afterwards the volcano is largely quiet for about 70 years.',
      },
    },
    {
      from: 1976,
      text: {
        de: 'Am Cotopaxi entsteht die erste feste Messstation für Erdbeben, die in Südamerika einen Vulkan überwacht.',
        en: 'The first permanent earthquake station in South America dedicated to watching a volcano is set up on Cotopaxi.',
      },
    },
    {
      from: 2015,
      text: {
        de: 'Am 14. August beginnen Dampfexplosionen, Asche fällt bis 48 km entfernt. Die Ausbrüche dauern bis November, die letzte Asche steigt im Januar 2016 auf.',
        en: 'Steam explosions begin on 14 August, and ash falls up to 48 km away. The eruptions last until November; the last ash rises in January 2016.',
      },
    },
    {
      from: 2022,
      to: 2023,
      text: {
        de: 'Von Oktober 2022 bis Juli 2023 stößt der Vulkan immer wieder Asche aus, bis in den Süden Quitos. Es ist der bislang letzte Ausbruch.',
        en: 'From October 2022 to July 2023 the volcano repeatedly emits ash, as far as southern Quito. It is the most recent eruption so far.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der 26. Juni 1877', en: '26 June 1877' },
    paragraphs: [
      {
        de: 'Schon seit Anfang 1877 stiegen Gas und Asche aus dem Krater auf. Nachts leuchtete er, und in der Umgebung grollte es unter der Erde. Am 25. Juni brach der Berg heftiger aus als je zuvor in diesem Jahr: Die Aschesäule stieg 6 bis 8 km über den Krater.',
        en: 'From the start of 1877 gas and ash had been rising from the crater. At night it glowed, and underground rumbling was heard nearby. On 25 June the mountain erupted more violently than at any time that year: the ash column rose 6 to 8 km above the crater.',
      },
      {
        de: 'Der Morgen des 26. Juni begann klar und ruhig. Um 6:30 Uhr stieg eine riesige Säule auf, um 8 Uhr verdunkelte sie den Himmel über Quito. Gegen 10 Uhr quoll der Krater über wie ein Topf, der überkocht. Glühende Lawinen aus Gas und Gestein stürzten die Flanken hinab, auf Schnee und Eis.',
        en: 'The morning of 26 June began clear and calm. At 6:30 a.m. a huge column rose, and by 8 a.m. it had darkened the sky over Quito. Around 10 a.m. the crater boiled over like a pot on the stove. Glowing avalanches of gas and rock rushed down the flanks, onto snow and ice.',
      },
      {
        de: 'Das Eis schmolz, und das Wasser riss Asche und Geröll mit. In allen Richtungen rasten Schlammströme die Täler hinab. Nach dem Bericht des Augenzeugen Theodor Wolf brauchten sie bis in die Gegend von Latacunga, rund 40 km talabwärts, nur etwa eine halbe Stunde. Im Norden erreichten sie in weniger als einer Stunde das Valle de los Chillos.',
        en: 'The ice melted, and the water swept ash and rubble along. Mudflows raced down the valleys in all directions. According to the eyewitness Theodor Wolf, they took only about half an hour to reach the area of Latacunga, some 40 km down the valleys. In the north they reached the Valle de los Chillos in less than an hour.',
      },
      {
        de: 'Die Ströme zerstörten mehr als ein Dutzend Brücken, begruben Höfe und Textilfabriken und vernichteten den Ort San Felipe. Latacunga wurde schwer getroffen, entging aber der völligen Zerstörung, auch weil ein Fluss einen großen Teil des Schlamms abführte. Viele Menschen retteten sich auf die nahen Hügel. Über den Río Esmeraldas gelangten die Ströme nach mehr als 18 Stunden bis in den Pazifik, rund 325 km vom Vulkan.',
        en: 'The flows destroyed more than a dozen bridges, buried farms and textile mills and wiped out the village of San Felipe. Latacunga was hit hard but escaped complete destruction, partly because a river carried much of the mud away. Many people saved themselves by fleeing to the nearby hills. Via the Río Esmeraldas the flows reached the Pacific after more than 18 hours, about 325 km from the volcano.',
      },
    ],
    note: {
      de: 'Eine amtliche Zählung der Opfer gibt es nicht. Nach den Berichten der Augenzeugen Luis Sodiro und Theodor Wolf starben mehr als 400 Menschen, und die Ströme rissen über 5.000 Rinder mit.',
      en: 'There is no official count of the victims. According to the eyewitnesses Luis Sodiro and Theodor Wolf, more than 400 people died and the flows swept away over 5,000 cattle.',
    },
  },
  people: [
    {
      title: { de: 'Leben in den Tälern', en: 'Living in the valleys' },
      text: {
        de: 'Seit 1877 sind die Orte am Cotopaxi stark gewachsen. Heute leben über 300.000 Menschen in Gebieten, die Schlammströme wie damals erreichen könnten, etwa zwischen Mulaló und Latacunga und im Valle de los Chillos bei Quito.',
        en: 'Since 1877 the towns around Cotopaxi have grown a great deal. Today more than 300,000 people live in areas that mudflows like those of that time could reach, for example between Mulaló and Latacunga and in the Valle de los Chillos near Quito.',
      },
    },
    {
      title: { de: 'Asche auf den Feldern', en: 'Ash on the fields' },
      text: {
        de: 'Der Ausbruch von 2015 war klein. Trotzdem schadete die Asche, die vor allem nach Westen zog, der Landwirtschaft und dem Tourismus in der Provinz Cotopaxi. Der Nationalpark rund um den Vulkan blieb bis Ende Dezember 2015 für Besucher geschlossen.',
        en: 'The 2015 eruption was small. Even so, the ash, which drifted mainly westwards, harmed farming and tourism in Cotopaxi Province. The national park around the volcano stayed closed to visitors until late December 2015.',
      },
    },
    {
      title: { de: 'Trinkwasser für Quito', en: 'Drinking water for Quito' },
      text: {
        de: 'Asche kann Wasserwerke verschmutzen. Die Wasserbetriebe Quitos erarbeiteten deshalb 2004 einen Notfallplan, um bei einem Ausbruch des Cotopaxi rund eine halbe Million Menschen weiter mit Trinkwasser zu versorgen.',
        en: 'Ash can contaminate waterworks. Quito’s water company therefore drew up an emergency plan in 2004 to keep supplying about half a million people with drinking water if Cotopaxi erupts.',
      },
    },
  ],
  today: {
    asOf: '2026-12-20',
    paragraphs: [
      {
        de: 'Seit dem Ende des Ausbruchs im Juli 2023 steigen am Cotopaxi vor allem Dampf und Gase auf (Stand der Beschreibung des Instituto Geofísico: Februar 2026). Er gehört zu den am besten überwachten Vulkanen Ecuadors: Messgeräte erfassen Erdbeben, Verformungen des Bodens, Gase und das Wasser der heißen Quellen.',
        en: 'Since the eruption ended in July 2023, Cotopaxi has mainly released steam and gases (as described by the Instituto Geofísico in February 2026). It is one of the best-monitored volcanoes in Ecuador: instruments record earthquakes, ground deformation, gases and the water of the hot springs.',
      },
      {
        de: 'Wann und wie stark er wieder ausbricht, kann niemand vorhersagen. Das Instituto Geofísico hält Ausbrüche wie 2015 oder 2022/23 für am wahrscheinlichsten, schließt aber einen großen Ausbruch wie 1877 nicht aus. Nach Ausbrüchen kann schon starker Regen Asche von den Hängen spülen und kleine Schlammströme auslösen.',
        en: 'No one can predict when or how strongly it will erupt again. The Instituto Geofísico considers eruptions like those of 2015 or 2022/23 the most likely, but does not rule out a large eruption like that of 1877. After eruptions, even heavy rain can wash ash off the slopes and set off small mudflows.',
      },
      {
        de: 'Das Instituto Geofísico der Escuela Politécnica Nacional (IG-EPN) überwacht den Cotopaxi und veröffentlicht Berichte zu seinem aktuellen Zustand.',
        en: 'The Instituto Geofísico of the Escuela Politécnica Nacional (IG-EPN) monitors Cotopaxi and publishes reports on its current state.',
      },
    ],
    monitoring: {
      label: {
        de: 'IG-EPN – Instituto Geofísico, Escuela Politécnica Nacional (Ecuador)',
        en: 'IG-EPN – Geophysical Institute, National Polytechnic School (Ecuador)',
      },
      url: 'https://www.igepn.edu.ec/cotopaxi',
    },
  },
  visit: [
    {
      title: { de: 'Im Nationalpark', en: 'In the national park' },
      text: {
        de: 'Der Vulkan liegt im Parque Nacional Cotopaxi, rund 35 km nordöstlich von Latacunga. Rund 2 km nördlich des Kraters steht hoch am Berg die Schutzhütte José Rivas.',
        en: 'The volcano lies in Cotopaxi National Park, about 35 km north-east of Latacunga. The José Rivas mountain hut stands high on the mountain, about 2 km north of the crater.',
      },
    },
    {
      title: { de: 'Wenn der Vulkan unruhig wird', en: 'When the volcano stirs' },
      text: {
        de: 'Bei erhöhter Aktivität kann der Park ganz oder teilweise schließen, wie 2015 für mehrere Monate. Vor dem Besuch die Berichte des Instituto Geofísico und die Hinweise der Parkverwaltung prüfen.',
        en: 'When activity increases, the park can close fully or partly, as it did for several months in 2015. Check the Instituto Geofísico’s reports and the park administration’s advice before visiting.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Der Gipfel liegt rund 5.900 m hoch; die dünne Luft macht schon kurze Wege anstrengend. Bei starkem Regen die Bachrinnen am Berg meiden, denn dort können sich Schlammströme lösen.',
        en: 'The summit is about 5,900 m high; the thin air makes even short walks strenuous. In heavy rain keep away from the gullies on the mountain, because mudflows can break loose there.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Schlamm bis zum Pazifik', en: 'Mud all the way to the Pacific' },
      text: {
        de: 'Die Schlammströme von 1877 flossen über Flüsse bis in den Pazifik. Der Río Esmeraldas trug noch Trümmer von Häusern mit, mehr als 18 Stunden nach dem Ausbruch.',
        en: 'The mudflows of 1877 travelled along rivers all the way to the Pacific. The Río Esmeraldas was still carrying debris from houses more than 18 hours after the eruption.',
      },
    },
    {
      title: { de: 'Ein Vorreiter der Überwachung', en: 'A pioneer of monitoring' },
      text: {
        de: '1976 bekam der Cotopaxi als erster Vulkan Südamerikas eine feste Messstation für Erdbeben. Seitdem ist das Messnetz an ihm immer weiter gewachsen.',
        en: 'In 1976 Cotopaxi became the first volcano in South America to get a permanent earthquake station. Since then the monitoring network on it has kept growing.',
      },
    },
    {
      title: { de: 'Ein Eispanzer voller Wasser', en: 'An armour of ice full of water' },
      text: {
        de: 'Die Gletscher des Cotopaxi enthalten rund 450 Millionen m³ Eis. Deshalb können schon mittelgroße Ausbrüche gewaltige Schlammströme auslösen.',
        en: 'Cotopaxi’s glaciers hold about 450 million m³ of ice. That is why even medium-sized eruptions can set off huge mudflows.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen Ketten von Vulkanen. Entlang der über 7.000 km langen Anden reihen sich Vulkane in vier Abschnitten, mit vulkanfreien Lücken dazwischen.',
        en: 'When one plate sinks beneath another, this is called subduction. Chains of volcanoes form above such zones. Along the Andes, which are more than 7,000 km long, volcanoes line up in four sections with volcano-free gaps between them.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Lahar?', en: 'What is a lahar?' },
      text: {
        de: 'Ein Lahar ist ein Schlammstrom aus Wasser und vulkanischem Gestein. Auf vergletscherten Vulkanen liefert geschmolzenes Eis das Wasser. Lahare folgen den Tälern und können noch weit entfernte Orte treffen.',
        en: 'A lahar is a mudflow of water and volcanic rock. On glacier-covered volcanoes, melted ice supplies the water. Lahars follow the valleys and can hit places far away.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
    {
      section: 'today',
      title: { de: 'Wie man Vulkane überwacht', en: 'How volcanoes are monitored' },
      text: {
        de: 'Seismometer zeichnen Erdbeben im Berg auf, Messgeräte erfassen Gase und das Anschwellen des Bodens. Ändern sich die Werte, warnen die Fachleute die Behörden.',
        en: 'Seismometers record earthquakes inside the mountain, and instruments measure gases and swelling of the ground. When the readings change, scientists warn the authorities.',
      },
      topic: { de: 'Vulkanüberwachung', en: 'Volcano monitoring' },
    },
  ],
  sources: [
    {
      title: { de: 'Cotopaxi (352050)', en: 'Cotopaxi (352050)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=352050',
      role: 'volcano-data',
    },
    {
      title: { de: 'Cotopaxi', en: 'Cotopaxi' },
      publisher: {
        de: 'Instituto Geofísico, Escuela Politécnica Nacional (IG-EPN), Ecuador, Stand 23. Februar 2026',
        en: 'Instituto Geofísico, Escuela Politécnica Nacional (IG-EPN), Ecuador, as of 23 February 2026',
      },
      url: 'https://www.igepn.edu.ec/cotopaxi',
    },
    {
      title: {
        de: 'Numerical simulation of long-distance debris flows (lahars) on glacier-clad volcanoes: the case of Cotopaxi, Ecuador',
        en: 'Numerical simulation of long-distance debris flows (lahars) on glacier-clad volcanoes: the case of Cotopaxi, Ecuador',
      },
      publisher: {
        de: 'Vasconez, F. J., Phillips, J., Woodhouse, M. J. und Andrade, S. D., Frontiers in Earth Science 12, 2024',
        en: 'Vasconez, F. J., Phillips, J., Woodhouse, M. J. and Andrade, S. D., Frontiers in Earth Science 12, 2024',
      },
      url: 'https://doi.org/10.3389/feart.2024.1426088',
    },
    {
      title: {
        de: 'Report on Cotopaxi (Ecuador) – November 2004',
        en: 'Report on Cotopaxi (Ecuador) – November 2004',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 29:11, 2004',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 29:11, 2004',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN200411-352050',
    },
    {
      title: {
        de: 'Report on Cotopaxi (Ecuador) – April 2016',
        en: 'Report on Cotopaxi (Ecuador) – April 2016',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 41:4, 2016',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 41:4, 2016',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN201604-352050',
    },
    {
      title: {
        de: 'Report on Cotopaxi (Ecuador) – Februar 2023',
        en: 'Report on Cotopaxi (Ecuador) – February 2023',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 48:2, 2023',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 48:2, 2023',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN202302-352050',
    },
    {
      title: {
        de: 'Report on Cotopaxi (Ecuador) – August 2023',
        en: 'Report on Cotopaxi (Ecuador) – August 2023',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 48:8, 2023',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 48:8, 2023',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN202308-352050',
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
        de: 'Motion of continental slivers and creeping subduction in the northern Andes',
        en: 'Motion of continental slivers and creeping subduction in the northern Andes',
      },
      publisher: {
        de: 'Nocquet, J.-M., Villegas-Lanza, J. C., Chlieh, M. u. a., Nature Geoscience 7, S. 287–291, 2014',
        en: 'Nocquet, J.-M., Villegas-Lanza, J. C., Chlieh, M. et al., Nature Geoscience 7, pp. 287–291, 2014',
      },
      url: 'https://doi.org/10.1038/ngeo2099',
    },
    COTOPAXI_IMAGE_SOURCE,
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
  lastChecked: '2026-12-20',
};
