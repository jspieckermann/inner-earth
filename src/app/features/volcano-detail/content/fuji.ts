import { FUJI_IMAGE, FUJI_IMAGE_SOURCE } from './fuji-image';
import { FUJI_MAP_GEO } from './fuji-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Fuji. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 23.12.2026, geprüft von mr-blue am 23.12.2026.
 *
 * Strittig, uneinheitlich belegt oder nicht direkt geprüft und deshalb vorsichtig formuliert:
 * - Die GVP-Seite (283030) war beim Entwurf nicht abrufbar (Zugriff gesperrt). Die Aussagen stützen sich auf den
 *   Katalog der JMA („National Catalogue of the Active Volcanoes in Japan“, Kapitel 55 Fujisan) und die Geologie-Seite des
 *   Erdbebenforschungsinstituts der Universität Tokio (ERI). Abgleich mit dem GVP selbst steht aus.
 * - Alter der Vorgänger: Der Text folgt dem GSJ (Alter Fuji etwa 100.000 bis 17.000 Jahre, junger Fuji seit rund 17.000
 *   Jahren) und nennt die ältere Gliederung (ERI: 80.000 bis 11.000 Jahre) als Hinweis. Die Zeitleiste nutzt die Angaben
 *   der JMA (Einsturz vor 20.000 Jahren, Lavaergüsse 17.000 bis 8.000 Jahre); für den Komitake gibt es kein Alter
 *   („mittleres Pleistozän“) → keine Zahl. Beleg der GSJ-Gliederung: Die GSJ-Seite war nicht abrufbar; Abgleich mit Takada u. a., Geological Map of Fuji Volcano, 2. Aufl., GSJ 2016, steht aus.
 * - Plattenzuordnung: PB2002 und die Fachliteratur unterscheiden Amurische und Ochotskische Platte; einfache Darstellungen
 *   sprechen von Eurasischer und Nordamerikanischer Platte. Text und Bildunterschrift nennen beide Namen. Die Aussage zur
 *   „Fuji-Magma aus der Pazifischen Platte, aufsteigend durch einen Riss in der Philippinischen-See-Platte“ stammt vom GSJ
 *   (Seite „Fuji Volcano“); beim Entwurf war nur ein Suchtreffer, nicht der Volltext abrufbar → mit „nach dem GSJ“ gekennzeichnet.
 * - Hōei-Erdbeben: Datum (28. Oktober 1707), Stärke (Mw 8,7) und die Spanne von 49 Tagen nach Chesley u. a. 2012 (Titel,
 *   Zusammenfassung) und Pressebericht; nur der Titel und die Zusammenfassung lagen vor, nicht der Volltext. Der Zusammenhang
 *   ist eine Deutung der Studie, kein Beweis → so formuliert.
 * - Ausbruchsende: JMA nennt das Ende „in der Nacht zum 1. Januar“ (1708). Andere Quellen nennen spätere Daten → nur JMA.
 * - Zahl der Todesopfer 1707: nicht belegt → keine Zahl; belegt ist nur, dass in verschütteten Dörfern Menschen verhungerten.
 * - Mini-Karte: Lage der PB2002-Grenze 112 (rund 20 km westlich des Fuji, eigene Messung) und ihre Deutung als Grenze
 *   zwischen Amurischer und Ochotskischer Platte (Itoigawa-Shizuoka-Linie) sind nicht belegt → nur „vereinfachte Linie“.
 * - Besteigungssaison: nur das Ende 2026 (10. September) nach dem offiziellen Portal belegt, kein Beginn und keine Gebühren.
 * - Zahl der Besteigenden: 2011 (JMA); neuere Zahlen nicht geprüft → mit Jahr genannt.
 */
export const FUJI: VolcanoDetailContent = {
  id: 'fuji',
  image: {
    ...FUJI_IMAGE,
    alt: {
      de: 'Der Fuji als breiter, sehr regelmäßiger Kegel mit einer kleinen Schneekappe unter blauem Himmel. Im Vordergrund liegt der ruhige Kawaguchi-See mit einer Brücke am Ufer',
      en: 'Mount Fuji as a broad, very regular cone with a small snow cap under a blue sky. In the foreground lies the calm Lake Kawaguchi with a bridge at the shore',
    },
  },
  plateSetting: {
    de: 'Nahe der Stelle, an der die Amurische (Eurasische), die Ochotskische (Nordamerikanische) und die Philippinische-See-Platte zusammentreffen',
    en: 'Close to the spot where the Amur (Eurasian), Okhotsk (North American) and Philippine Sea plates meet',
  },
  essentials: [
    {
      de: 'Der Fuji ist mit 3.776 m der höchste Berg Japans. Er liegt auf der Hauptinsel Honshu, südwestlich von Tokio.',
      en: 'Mount Fuji, at 3,776 m, is the highest mountain in Japan. It stands on the main island of Honshu, south-west of Tokyo.',
    },
    {
      de: 'Der Fuji ist ein Schichtvulkan von rund 400 km³ Rauminhalt. Sein Fuß misst etwa 50 km im Durchmesser. Er wuchs auf zwei älteren Vulkanen, dem Komitake und dem Alten Fuji.',
      en: 'Fuji is a stratovolcano with a volume of about 400 km³. Its base is about 50 km across. It grew on two older volcanoes, Komitake and Old Fuji.',
    },
    {
      de: 'Er steht nahe der Stelle, an der drei Platten der Erdkruste zusammentreffen. Unter ihm liegen zwei abtauchende Platten übereinander: oben die Philippinische-See-Platte, tiefer die Pazifische Platte.',
      en: 'It stands close to the spot where three plates of the Earth’s crust meet. Two sinking plates lie one above the other beneath it: the Philippine Sea Plate above, the Pacific Plate deeper down.',
    },
    {
      de: 'Der letzte Ausbruch war der Hōei-Ausbruch von Dezember 1707 bis Anfang Januar 1708. Seither ist kein Ausbruch bestätigt.',
      en: 'The last eruption was the Hōei eruption from December 1707 to early January 1708. No eruption has been confirmed since.',
    },
    {
      de: 'Seit 2013 gehört der Fuji als Kulturstätte zum Welterbe der UNESCO: als heiliger Ort und Quelle künstlerischer Inspiration.',
      en: 'Since 2013 Mount Fuji has been a UNESCO World Heritage site, listed as a cultural property: a sacred place and a source of artistic inspiration.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Der Fuji steht an einer ungewöhnlichen Stelle. In Zentraljapan stoßen drei Platten aneinander: im Westen die Amurische Platte (vereinfacht: Eurasische), im Nordosten die Ochotskische Platte (vereinfacht: Nordamerikanische) und im Süden die Philippinische-See-Platte. Einfache Darstellungen sprechen nur von Eurasischer und Nordamerikanischer Platte.',
        en: 'Mount Fuji stands in an unusual place. In central Japan three plates meet: the Amur Plate (simplified: Eurasian) in the west, the Okhotsk Plate (simplified: North American) in the north-east and the Philippine Sea Plate in the south. Simpler maps speak only of the Eurasian and North American plates.',
      },
      {
        de: 'Die Philippinische-See-Platte, ein Stück Meeresboden, taucht hier unter die beiden anderen ab: im Südwesten am Nankai-Graben (hier Suruga-Trog genannt) nach Nordwesten, im Südosten am Sagamigraben nach Nordnordwesten. Nach dem Geologischen Dienst Japans (GSJ) entsteht das Magma des Fuji durch das Abtauchen der Pazifischen Platte und steigt durch einen Riss in der Philippinischen-See-Platte auf.',
        en: 'The Philippine Sea Plate, a slab of seafloor, sinks beneath the other two here: in the south-west at the Nankai Trough (here called the Suruga Trough) towards the north-west, in the south-east at the Sagami Trough towards the north-north-west. According to the Geological Survey of Japan (GSJ), Fuji’s magma forms as the Pacific Plate sinks and rises through a split in the Philippine Sea Plate.',
      },
      {
        de: 'Der Fuji besteht aus drei Vulkanen, die übereinander gewachsen sind. Zuerst entstand der Komitake aus Andesit, einem recht zähen Gestein. Der Alte Fuji war nach dem GSJ etwa von 100.000 bis 17.000 Jahren vor heute tätig; ältere Gliederungen nennen 80.000 bis 11.000 Jahre. Der heutige, junge Fuji wuchs in den letzten rund 17.000 Jahren. Er besteht vor allem aus Basalt, einem dünnflüssigen Gestein, und hat mehr als 100 Seitenkrater.',
        en: 'Fuji consists of three volcanoes that grew on top of one another. First came Komitake, made of andesite, a fairly sticky rock. According to the GSJ, Old Fuji was active from about 100,000 to 17,000 years ago; older schemes give 80,000 to 11,000 years. Today’s young Fuji has grown over the last roughly 17,000 years. It is made mainly of basalt, a runny rock, and has more than 100 flank craters.',
      },
    ],
    map: {
      geo: FUJI_MAP_GEO,
      volcanoes: [
        { id: 'asamayama', name: { de: 'Asama', en: 'Asama' }, labelOffset: [10, 4] },
        { id: 'hakoneyama', name: { de: 'Hakone', en: 'Hakone' }, labelOffset: [10, 4] },
        { id: 'izu-tobu', name: { de: 'Izu-Tōbu', en: 'Izu-Tōbu' }, labelOffset: [-6, 22], labelAnchor: 'end' },
        { id: 'izu-oshima', name: { de: 'Izu-Ōshima', en: 'Izu-Ōshima' }, labelOffset: [10, 14] },
        { id: 'fuji', name: { de: 'Fuji', en: 'Fuji' }, main: true, labelOffset: [-16, -2], labelAnchor: 'end' },
      ],
      motion: {
        from: [318, 452],
        to: [280, 420],
        label: { x: 318, y: 470, text: { de: 'Plattenbewegung', en: 'Plate motion' }, tone: 'plate', small: true },
      },
      labels: [
        { x: 88, y: 150, text: { de: 'Honshu', en: 'Honshu' }, tone: 'land' },
        { x: 14, y: 60, text: { de: 'Amurische Platte', en: 'Amur Plate' }, tone: 'plate' },
        {
          x: 626,
          y: 96,
          text: { de: 'Ochotskische Platte', en: 'Okhotsk Plate' },
          tone: 'plate',
          anchor: 'end',
        },
        {
          x: 626,
          y: 450,
          text: { de: 'Philippinische-See-Platte', en: 'Philippine Sea Plate' },
          tone: 'plate',
          anchor: 'end',
        },
        { x: 218, y: 440, text: { de: 'Suruga-Trog', en: 'Suruga Trough' }, tone: 'muted', small: true, anchor: 'end' },
        { x: 490, y: 402, text: { de: 'Sagamigraben', en: 'Sagami Trough' }, tone: 'muted', small: true },
      ],
      caption: {
        de: 'Im Plattenmodell (PB2002) treffen südlich des Fuji drei Platten zusammen: die Amurische (vereinfacht: Eurasische) im Westen, die Ochotskische (vereinfacht: Nordamerikanische) im Nordosten und die Philippinische-See-Platte im Süden. Die Philippinische-See-Platte taucht am Nankai-Graben (hier Suruga-Trog) und am Sagamigraben nach Nordwesten ab (Linien mit Zacken). Die gestrichelte Linie ohne Zacken, die vom Dreifachpunkt nach Norden über Land läuft, ist eine starke Vereinfachung: Sie zeigt keine Subduktion, sondern im Modell die Grenze zwischen den beiden Platten an Land. Sie verläuft rund 20 km westlich am Fuji vorbei. Hakone, Izu-Tōbu und Izu-Ōshima gehören wie der Fuji zum Vulkangürtel dieser Gegend.',
        en: 'In the plate model (PB2002), three plates meet south of Mount Fuji: the Amur (simplified: Eurasian) Plate in the west, the Okhotsk (simplified: North American) Plate in the north-east and the Philippine Sea Plate in the south. The Philippine Sea Plate sinks north-westwards at the Nankai Trough (here the Suruga Trough) and the Sagami Trough (lines with teeth). The dashed line without teeth that runs north from the triple point across land is a strong simplification: it does not show subduction but, in the model, the boundary between the two plates on land. It passes about 20 km west of Fuji. Like Fuji, Hakone, Izu-Tōbu and Izu-Ōshima belong to the volcanic belt of this region.',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Vereinfachter Querschnitt durch den Fuji von Nordwest nach Südost',
      en: 'Simplified cross-section through Mount Fuji from north-west to south-east',
    },
    height: 1.08,
    sides: {
      west: { de: 'Nordwest', en: 'North-west' },
      east: { de: 'Südost · Hōei-Krater', en: 'South-east · Hōei crater' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Die Kammer ist nur schematisch gezeichnet. Tief unter dem Berg treten immer wieder tieffrequente Beben auf, deren Wellen langsam schwingen, besonders viele in den Jahren 2000 und 2001. Nach der JMA gelten die Bereiche, in denen sie entstehen, als flüssigkeitsführend.',
          en: 'The chamber is drawn only schematically. Deep beneath the mountain, deep low-frequency earthquakes occur again and again, especially many in 2000 and 2001. According to the JMA, the zones where they originate are thought to contain fluids.',
        },
      },
      conduit: {
        text: {
          de: 'Auf diesem Weg steigt Magma zum Gipfel auf. Der Fuji bricht aber seit rund 2.300 Jahren meist nicht am Gipfel aus, sondern aus Spalten an den Flanken. Mehr als 100 solcher Ausbruchsstellen sind bekannt.',
          en: 'Magma rises to the summit along this path. For about 2,300 years, however, Fuji has mostly not erupted at the summit but from fissures on its flanks. More than 100 such eruption sites are known.',
        },
      },
      crater: {
        label: { de: 'Gipfelkrater', en: 'Summit crater' },
        text: {
          de: 'Auf dem Gipfel liegt der Krater. Über etwa 2.450 m ist der Berg kahl; der starke Wind trägt dort das Gestein ab. An der Westflanke frisst sich eine tiefe Erosionsrinne in den Berg, der Ōsawa-Einschnitt.',
          en: 'The crater lies on the summit. Above about 2,450 m the mountain is bare, and the strong wind wears the rock away. On the west flank a deep erosion gully cuts into the mountain, the Ōsawa gully.',
        },
        marker: [480, 24],
      },
      layers: {
        text: {
          de: 'Der Kegel ist aus vielen Lagen von Lava und Asche gewachsen. Er besteht überwiegend aus Basalt. Sein Rauminhalt beträgt mit den beiden älteren Vulkanen rund 400 km³.',
          en: 'The cone has grown from many layers of lava and ash. It consists mostly of basalt. Together with the two older volcanoes its volume is about 400 km³.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'hoei-crater',
          label: { de: 'Hōei-Krater', en: 'Hōei crater' },
          text: {
            de: 'Am 16. Dezember 1707 riss die Südostflanke auf. Dabei entstanden drei Krater, die Hōei-Krater Nr. 1 bis 3. An der Stelle steht heute der Hügel Hōeizan. Von hier kam der letzte Ausbruch des Fuji.',
            en: 'On 16 December 1707 the south-east flank tore open. Three craters formed, the Hōei craters No. 1 to 3. The hill Hōeizan stands on the spot today. The last eruption of Fuji came from here.',
          },
          shape: {
            d: 'M584 148L600 170L610 180L620 189L632 199L640 214L628 212L616 204L604 196L592 184L580 166Z',
            material: 'lava',
          },
          marker: [650, 176],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'older-volcanoes',
          label: { de: 'Ältere Vulkane', en: 'Older volcanoes' },
          text: {
            de: 'Im Inneren steckt der Alte Fuji (große Form). Der noch ältere Komitake liegt unter der Nordflanke (kleinere Form links). Beide sind unter dem heutigen Kegel begraben. Die Formen sind stark vereinfacht.',
            en: 'Inside lies Old Fuji (the large shape). The even older Komitake lies beneath the northern flank (the smaller shape on the left). Both are buried beneath today’s cone. The shapes are strongly simplified.',
          },
          shape: {
            d: 'M260 292L300 258L360 205L420 150L480 100L540 150L600 205L660 258L700 292Z M215 292L255 275L300 236L345 197L385 160L430 195L470 235L520 292Z',
            material: 'strata',
          },
          marker: [432, 252],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -15000,
      to: -6000,
      approximate: true,
      text: {
        de: 'Nach einem großen Einsturz des Berges vor rund 20.000 Jahren fließen gewaltige Mengen Lava aus. Sie füllen die hufeisenförmige Einbruchsform wieder auf.',
        en: 'After a large collapse of the mountain about 20,000 years ago, huge amounts of lava pour out. They fill the horseshoe-shaped collapse scar again.',
      },
    },
    {
      from: -3600,
      to: -1500,
      approximate: true,
      text: {
        de: 'Der Hauptkegel des heutigen Fuji entsteht, aus Ausbrüchen am Gipfel und an den Flanken.',
        en: 'The main cone of today’s Fuji is built, from eruptions at the summit and on the flanks.',
      },
    },
    {
      from: -1500,
      to: -300,
      approximate: true,
      text: {
        de: 'Heftige Explosionen am Gipfel schleudern immer wieder Asche aus. Vor rund 2.900 Jahren bricht die Südostseite ein und eine gewaltige Schuttlawine, die Gotenba-Schuttlawine, geht ab.',
        en: 'Violent explosions at the summit throw out ash again and again. About 2,900 years ago the south-east side collapses and a huge debris avalanche, the Gotenba debris avalanche, sweeps down.',
      },
    },
    {
      from: 800,
      to: 802,
      text: {
        de: 'Am 15. April 800 bricht der Fuji an der Nordostflanke aus, mit viel Asche, Schlacke und Lava. 801 folgt ein weiterer Ausbruch.',
        en: 'On 15 April 800 Fuji erupts on its north-east flank with much ash, scoria and lava. Another eruption follows in 801.',
      },
    },
    {
      from: 864,
      to: 866,
      text: {
        de: 'Im Juni 864 bricht der Fuji an der Nordwestflanke aus. Ein riesiger Lavastrom, die Aokigahara-Lava, erreicht den Motosu-See und teilt einen See in den Shōji-See und den Sai-See. Er begräbt Häuser und tötet Fische.',
        en: 'In June 864 Fuji erupts on its north-west flank. A huge lava flow, the Aokigahara lava, reaches Lake Motosu and splits one lake into Lake Shōji and Lake Sai. It buries houses and kills fish.',
      },
    },
    {
      from: 1707,
      text: {
        de: 'Am 16. Dezember beginnt der Hōei-Ausbruch an der Südostflanke. Er dauert gut zwei Wochen und endet in der Nacht zum 1. Januar 1708. Asche fällt bis in die Stadt Edo, das heutige Tokio.',
        en: 'On 16 December the Hōei eruption begins on the south-east flank. It lasts a good two weeks and ends in the night to 1 January 1708. Ash falls as far as the city of Edo, today’s Tokyo.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Hōei-Ausbruch von 1707', en: 'The Hōei eruption of 1707' },
    paragraphs: [
      {
        de: 'Am 28. Oktober 1707 erschütterte das Hōei-Erdbeben die Küsten Japans. Es hatte die Stärke 8,7. Nach einer Studie von 2012 änderte das Beben die Spannungen im Gestein unter dem Fuji. Das könnte den Ausbruch 49 Tage später ausgelöst haben: Basaltisches Magma stieg in eine Kammer mit hellerem, zähem Magma auf, beide vermischten sich, und es kam zu einer gewaltigen Explosion. Diese Erklärung ist eine Deutung der Studie, kein sicherer Beweis.',
        en: 'On 28 October 1707 the Hōei earthquake shook the coasts of Japan. Its magnitude was 8.7. According to a 2012 study, the quake changed the stresses in the rock beneath Fuji. That may have set off the eruption 49 days later: basaltic magma rose into a chamber holding lighter, stickier magma, the two mixed, and a huge explosion followed. This explanation is the study’s interpretation, not certain proof.',
      },
      {
        de: 'Schon ein bis zwei Monate vor dem Ausbruch spürten Menschen am Berg Beben. In den Tagen vor dem Ausbruch wurden sie häufiger, und am Vortag auch am Fuß des Berges. Am Morgen des 16. Dezember explodierte die Südostflanke. Eine schwarze Wolke stieg auf, Gesteinsbrocken flogen, Druckwellen und Blitze begleiteten die Explosion.',
        en: 'One to two months before the eruption people on the mountain felt earthquakes. In the days before the eruption they grew more frequent, and the day before they were felt at the foot of the mountain too. On the morning of 16 December the south-east flank exploded. A black cloud rose, rocks flew, and shock waves and lightning accompanied the blast.',
      },
      {
        de: 'Der Ausbruch war ein sogenannter plinianischer Ausbruch: Eine hohe Säule aus Gas und Asche steigt auf und breitet sich weit aus. Zuerst kam helles, dazitisches Material, später dunkler Basalt. Noch am selben Tag fiel Asche auf Edo, das heutige Tokio; in Kawasaki lag sie 5 cm hoch. Insgesamt förderte der Berg rund 0,7 km³ Magma, gerechnet als dichtes Gestein.',
        en: 'It was a so-called Plinian eruption: a tall column of gas and ash rises and spreads far. First came pale, dacitic material, later dark basalt. The same day ash fell on Edo, today’s Tokyo; in Kawasaki it lay 5 cm deep. In all the mountain erupted about 0.7 km³ of magma, counted as dense rock.',
      },
      {
        de: 'Der Ausbruch hielt mit wechselnder Stärke bis in die Nacht zum 1. Januar 1708 an. Die Asche begrub Felder und Häuser. In Dörfern, deren Häuser oder Felder verschüttet waren, verhungerten viele Menschen. Später verstopfte die Asche Flüsse; bei Regen kam es noch jahrzehntelang zu Schlammströmen und Überschwemmungen.',
        en: 'The eruption went on with varying strength until the night to 1 January 1708. The ash buried fields and houses. In villages whose houses or fields were buried, many people starved. Later the ash clogged rivers; for decades, rain brought mudflows and floods.',
      },
    ],
    note: {
      de: 'Wie viele Menschen insgesamt starben, ist hier nicht angegeben: Die benutzten Quellen nennen keine Zahl.',
      en: 'How many people died in total is not stated here: the sources used give no figure.',
    },
  },
  people: [
    {
      title: { de: 'Heiliger Berg und Welterbe', en: 'A sacred mountain and World Heritage' },
      text: {
        de: 'Der Fuji gilt seit langer Zeit als heilig. Pilger nutzten die Seen und Quellen am Fuß für Waschungen. 2013 nahm die UNESCO „Fujisan, heiliger Ort und Quelle künstlerischer Inspiration“ in die Welterbeliste auf, als Kulturstätte mit 25 Teilen. Holzschnitte von Hokusai und Hiroshige haben die westliche Kunst stark beeinflusst.',
        en: 'Fuji has long been regarded as sacred. Pilgrims used the lakes and springs at its foot for ablutions. In 2013 UNESCO inscribed “Fujisan, sacred place and source of artistic inspiration” on the World Heritage List, as a cultural property with 25 component parts. Woodblock prints by Hokusai and Hiroshige strongly influenced Western art.',
      },
    },
    {
      title: { de: 'Seen aus Lava', en: 'Lakes made by lava' },
      text: {
        de: 'Der Lavastrom von 864 veränderte die Landschaft am Nordfuß: Er teilte einen großen See in zwei kleinere, den Shōji-See und den Sai-See.',
        en: 'The lava flow of 864 changed the landscape at the northern foot: it split a large lake into two smaller ones, Lake Shōji and Lake Sai.',
      },
    },
    {
      title: { de: 'Ein Berg für Hunderttausende', en: 'A mountain for hundreds of thousands' },
      text: {
        de: 'Im Sommer 2011 zählte ein Infrarotzähler zwischen dem 1. Juli und dem 31. August rund 293.000 Menschen, die den Fuji bestiegen. Die meisten gingen über den Yoshida-Weg, den Weg von Norden.',
        en: 'In the summer of 2011 an infrared counter recorded about 293,000 people climbing Fuji between 1 July and 31 August. Most took the Yoshida trail, the route from the north.',
      },
    },
  ],
  today: {
    asOf: '2026-12-23',
    paragraphs: [
      {
        de: 'Der Fuji ruht. Seit 1707 ist kein Ausbruch bestätigt. Er gilt nicht als erloschen: Die JMA zählt ihn zu den Vulkanen, die dauerhaft überwacht werden.',
        en: 'Fuji is quiet. No eruption has been confirmed since 1707. It is not considered extinct: the JMA counts it among the volcanoes that are monitored continuously.',
      },
      {
        de: 'Am 15. März 2011 traf ein Beben der Stärke 6,4 den Südfuß des Fuji. Danach nahmen die Beben unter dem Gipfel zeitweise zu. Ein Ausbruch folgte nicht.',
        en: 'On 15 March 2011 an earthquake of magnitude 6.4 struck the southern foot of Fuji. Afterwards the earthquakes beneath the summit increased for a time. No eruption followed.',
      },
      {
        de: 'Die Japanische Wetterbehörde (JMA) überwacht den Fuji und gibt Warnungen und Warnstufen heraus. Diese Seite macht keine Aussage über künftige Ausbrüche und nennt keine aktuelle Warnstufe.',
        en: 'The Japan Meteorological Agency (JMA) monitors Fuji and issues warnings and alert levels. This page makes no statement about future eruptions and gives no current alert level.',
      },
    ],
    monitoring: {
      label: {
        de: 'JMA – Japanische Wetterbehörde: Vulkanwarnungen',
        en: 'JMA – Japan Meteorological Agency: volcanic warnings',
      },
      url: 'https://www.jma.go.jp/bosai/map.html#contents=volcano&lang=en',
    },
  },
  visit: [
    {
      title: { de: 'Blick auf den Fuji', en: 'Viewing Mount Fuji' },
      text: {
        de: 'Das Bild oben entstand am Ufer des Kawaguchi-Sees nördlich des Berges. Der See gehört zu den Teilen des Welterbes.',
        en: 'The picture above was taken on the shore of Lake Kawaguchi, north of the mountain. The lake is one of the component parts of the World Heritage site.',
      },
    },
    {
      title: { de: 'Besteigung', en: 'Climbing' },
      text: {
        de: 'Nach dem offiziellen Besteigungsportal gibt es vier Wege: Yoshida, Subashiri, Gotemba und Fujinomiya. Die Saison 2026 dauerte bis zum 10. September. Außerhalb der Saison raten die Behörden dringend ab: Hütten und Erste-Hilfe-Stationen sind geschlossen, das Wetter kann sehr schlecht sein.',
        en: 'According to the official climbing website there are four trails: Yoshida, Subashiri, Gotemba and Fujinomiya. The 2026 season ran until 10 September. Outside the season the authorities strongly advise against climbing: huts and first-aid stations are closed, and the weather can be severe.',
      },
    },
    {
      title: { de: 'Vorbereitung', en: 'Preparation' },
      text: {
        de: 'Vor der Tour auf der offiziellen Seite die aktuellen Regeln und Öffnungszeiten der Wege prüfen. Sie ändern sich von Jahr zu Jahr.',
        en: 'Before the trip, check the current rules and opening times of the trails on the official website. They change from year to year.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Mehr als 100 Seitenkrater', en: 'More than 100 flank craters' },
      text: {
        de: 'Am Fuji sind mehr als 100 Ausbruchsstellen an den Flanken bekannt. In den letzten 2.300 Jahren kamen die Ausbrüche aus Spalten an den Seiten des Berges.',
        en: 'More than 100 eruption sites on the flanks of Fuji are known. In the last 2,300 years the eruptions came from fissures on the sides of the mountain.',
      },
    },
    {
      title: { de: 'Ein Berg auf zwei Vorgängern', en: 'A mountain on two predecessors' },
      text: {
        de: 'Der heutige Fuji wuchs über dem Alten Fuji und dem Komitake. Zusammen haben die drei Vulkane rund 400 km³ Rauminhalt.',
        en: 'Today’s Fuji grew on top of Old Fuji and Komitake. Together the three volcanoes have a volume of about 400 km³.',
      },
    },
    {
      title: { de: 'Kahl über 2.450 m', en: 'Bare above 2,450 m' },
      text: {
        de: 'Über etwa 2.450 m ist die Oberfläche des Fuji nackter Fels. Der Wind trägt das Gestein dort stark ab.',
        en: 'Above about 2,450 m the surface of Fuji is bare rock. The wind wears the rock away strongly there.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Wo drei Platten zusammentreffen', en: 'Where three plates meet' },
      text: {
        de: 'Die Erdkruste besteht aus Platten, die sich langsam gegeneinander bewegen. Treffen drei Platten aufeinander, heißt die Stelle Dreifachpunkt. Wo eine Platte unter eine andere abtaucht, spricht man von Subduktion; über solchen Zonen entstehen Vulkane.',
        en: 'The Earth’s crust is made of plates that move slowly against each other. Where three plates meet, the spot is called a triple junction. Where one plate sinks beneath another this is called subduction; volcanoes form above such zones.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Schichtvulkan?', en: 'What is a stratovolcano?' },
      text: {
        de: 'Ein Schichtvulkan wächst aus vielen Lagen von Lava und Asche zu einem Kegel. Seine Hänge sind unten flach und oben steil. Der Fuji ist ein besonders regelmäßiges Beispiel.',
        en: 'A stratovolcano grows from many layers of lava and ash into a cone. Its slopes are gentle at the bottom and steep at the top. Fuji is an especially regular example.',
      },
      topic: { de: 'Vulkantypen', en: 'Types of volcanoes' },
    },
    {
      section: 'famous',
      title: { de: 'Wenn ein Erdbeben einen Vulkan weckt', en: 'When an earthquake wakes a volcano' },
      text: {
        de: 'Starke Erdbeben können die Spannungen im Gestein ändern und so Magma in Bewegung bringen. Ob ein Beben einen Ausbruch auslöst, lässt sich nur im Nachhinein und nicht sicher beurteilen, wie beim Hōei-Ausbruch.',
        en: 'Strong earthquakes can change the stresses in rock and so set magma moving. Whether a quake triggers an eruption can only be judged afterwards, and not with certainty, as with the Hōei eruption.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
  ],
  sources: [
    {
      title: { de: 'Fuji (283030)', en: 'Fuji (283030)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=283030',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'National Catalogue of the Active Volcanoes in Japan: 55. Fujisan',
        en: 'National Catalogue of the Active Volcanoes in Japan: 55. Fujisan',
      },
      publisher: {
        de: 'Japan Meteorological Agency (JMA), Japan',
        en: 'Japan Meteorological Agency (JMA), Japan',
      },
      url: 'https://www.data.jma.go.jp/vois/data/filing/souran_eng/volcanoes/055_fujisan.pdf',
    },
    {
      title: { de: 'Geology of Fuji Volcano', en: 'Geology of Fuji Volcano' },
      publisher: {
        de: 'Volcano Research Center, Earthquake Research Institute, University of Tokyo',
        en: 'Volcano Research Center, Earthquake Research Institute, University of Tokyo',
      },
      url: 'https://www.eri.u-tokyo.ac.jp/VRC/vrc/others/fujigeol.html',
    },
    {
      title: { de: 'Fuji Volcano', en: 'Fuji Volcano' },
      publisher: {
        de: 'Geological Survey of Japan (GSJ), AIST, Japan',
        en: 'Geological Survey of Japan (GSJ), AIST, Japan',
      },
      url: 'https://gbank.gsj.jp/volcano/Act_Vol/fujisan/text/eng/exp-1e.html',
    },
    {
      title: {
        de: 'The 1707 Mw8.7 Hoei earthquake triggered the largest historical eruption of Mt. Fuji',
        en: 'The 1707 Mw8.7 Hoei earthquake triggered the largest historical eruption of Mt. Fuji',
      },
      publisher: {
        de: 'Chesley, C., LaFemina, P. C., Puskas, C., Kobayashi, D., Geophysical Research Letters 39, L24309, 2012',
        en: 'Chesley, C., LaFemina, P. C., Puskas, C., Kobayashi, D., Geophysical Research Letters 39, L24309, 2012',
      },
      url: 'https://doi.org/10.1029/2012GL053868',
    },
    {
      title: {
        de: 'Fujisan, sacred place and source of artistic inspiration',
        en: 'Fujisan, sacred place and source of artistic inspiration',
      },
      publisher: {
        de: 'UNESCO-Welterbezentrum, Welterbe Nr. 1418',
        en: 'UNESCO World Heritage Centre, World Heritage List No. 1418',
      },
      url: 'https://whc.unesco.org/en/list/1418',
    },
    {
      title: { de: 'Mt. Fuji Climbing Official Website', en: 'Mt. Fuji Climbing Official Website' },
      publisher: {
        de: 'Council for the Promotion of Appropriate Use of Mt. Fuji (Umweltministerium, Präfekturen Yamanashi und Shizuoka)',
        en: 'Council for the Promotion of Appropriate Use of Mt. Fuji (Ministry of the Environment, Yamanashi and Shizuoka prefectures)',
      },
      url: 'https://www.fujisan-climb.jp/en/',
    },
    {
      title: { de: 'Volcanic Warnings', en: 'Volcanic Warnings' },
      publisher: {
        de: 'Japan Meteorological Agency (JMA), Japan',
        en: 'Japan Meteorological Agency (JMA), Japan',
      },
      url: 'https://www.jma.go.jp/bosai/map.html#contents=volcano&lang=en',
    },
    FUJI_IMAGE_SOURCE,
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
