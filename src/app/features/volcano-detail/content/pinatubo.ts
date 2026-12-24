import { PINATUBO_IMAGE, PINATUBO_IMAGE_SOURCE } from './pinatubo-image';
import { PINATUBO_MAP_GEO } from './pinatubo-map';
import { luzonMap } from './luzon-plate-map';
import { crossSectionFromTemplate } from './cross-section-templates';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Pinatubo. Fachaussagen belegt durch die Quellen unten; Entwurf von mr-brown am 19.12.2026.
 *
 * Strittig oder uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Höhenverlust 1991: GVP-Zusammenfassung „mehr als 300 m“; GVP nennt zugleich 1.745 m Gipfelhöhe vor dem Ausbruch und
 *   1.486 m heute (Differenz rund 260 m) → nur die beiden Höhen genannt, kein Betrag.
 * - Todesopfer 1991: USGS FS 115-97 „weniger als 300“ durch den Ausbruch; GVP „über 300“ durch Ausbruch und Taifun;
 *   UNDP nach GVP (Oktober 1991) 722, davon 281 durch den Ausbruch, 83 durch Schlammströme, 358 durch Krankheiten →
 *   Aufschlüsselung mit Herkunft, Hinweis im Kasten.
 * - Gerettete Leben: FS 113-97 „mindestens 5.000“, FS 115-97 „mindestens 5.000, vielleicht bis 20.000“ → „mindestens 5.000“.
 * - Letzter Ausbruch: GVP führt eine schwache Dampfexplosion am 30.11.2021 (VEI 1) als letzten Ausbruch; die Daten der
 *   App folgen dem. Die Zeitleiste endet deshalb mit 2021.
 * - Zuordnung des Pinatubo zum Manilagraben: USGS OFR 2010-1083-M (Subduktion der Sunda-Platte am Manilagraben unter
 *   Luzon); der Graben reicht nach Süden bis vor Mindoro. Das Plattenmodell der Mini-Karte zeichnet ihn kürzer, die
 *   Bildunterschrift sagt das.
 * - Besuch: Keine amtliche Quelle zu Wanderwegen und Zugang gefunden → nur allgemeine Hinweise.
 */
export const PINATUBO: VolcanoDetailContent = {
  id: 'pinatubo',
  image: {
    ...PINATUBO_IMAGE,
    alt: {
      de: 'Eine gewaltige graue Aschewolke steigt am 12. Juni 1991 über Bergen und weißen Wolken auf. Im Vordergrund liegt flaches Land mit niedrigen Gebäuden',
      en: 'A huge grey ash cloud rises above mountains and white clouds on 12 June 1991. Flat land with low buildings lies in the foreground',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der die Sunda-Platte am Manilagraben nach Osten unter die Insel Luzon abtaucht',
    en: 'Above the zone where the Sunda Plate sinks eastwards beneath the island of Luzon at the Manila Trench',
  },
  essentials: [
    {
      de: 'Der Pinatubo liegt auf Luzon, der größten Insel der Philippinen, rund 100 km nordwestlich der Hauptstadt Manila.',
      en: 'Pinatubo lies on Luzon, the largest island of the Philippines, about 100 km north-west of the capital, Manila.',
    },
    {
      de: 'Vor 1991 war er ein wenig bekannter, dicht bewaldeter Berg. Aus geschichtlicher Zeit war kein Ausbruch überliefert.',
      en: 'Before 1991 it was a little-known, densely forested mountain. No eruption had been recorded in historical times.',
    },
    {
      de: 'Am 15. Juni 1991 erreichte sein Ausbruch den Höhepunkt. Es war der zweitgrößte Vulkanausbruch des 20. Jahrhunderts und mit Abstand der größte in einer dicht besiedelten Gegend.',
      en: 'On 15 June 1991 its eruption reached its climax. It was the second-largest volcanic eruption of the 20th century and by far the largest in a densely populated area.',
    },
    {
      de: 'Fachleute sagten den Ausbruch rechtzeitig voraus. Die Evakuierungen retteten mindestens 5.000 Menschen das Leben.',
      en: 'Scientists forecast the eruption in time. The evacuations saved at least 5,000 lives.',
    },
    {
      de: 'Das Schwefelgas des Ausbruchs kühlte die Erde bis 1993 um bis zu etwa 0,5 °C ab.',
      en: 'The eruption’s sulphur gas cooled the Earth by up to about 0.5 °C until 1993.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Westlich von Luzon, unter dem Südchinesischen Meer, verläuft der Manilagraben, eine tiefe Rinne im Meeresboden. Dort taucht die Sunda-Platte nach Osten unter Luzon ab. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Das Wasser lässt das heiße Gestein darüber teilweise schmelzen, und das entstandene Magma steigt auf.',
        en: 'West of Luzon, beneath the South China Sea, runs the Manila Trench, a deep groove in the seafloor. There the Sunda Plate sinks eastwards beneath Luzon. Deep down, the sinking rock releases water. The water makes the hot rock above it partly melt, and the resulting magma rises.',
      },
      {
        de: 'Auf der anderen Seite der Philippinen, im Osten, taucht zugleich die Philippinische-See-Platte nach Westen ab. Die Inseln liegen also zwischen zwei Abtauchzonen, die in entgegengesetzte Richtungen weisen.',
        en: 'On the other side of the Philippines, in the east, the Philippine Sea Plate sinks westwards at the same time. So the islands lie between two subduction zones that face in opposite directions.',
      },
      {
        de: 'Der Pinatubo besteht aus mehreren Kuppen aus zäher Lava. Er bricht nur in großen Abständen aus: Vor 1991 hatte er rund 500 Jahre geruht. Frühere große Ausbrüche schickten noch weiter reichende Glutlawinen und Schlammströme ins Land als 1991. Die sanften Hänge rings um den Berg, auf denen heute Städte und Dörfer stehen, bestehen großenteils aus den Ablagerungen solcher alten Glutlawinen und Schlammströme.',
        en: 'Pinatubo is made up of several mounds of sticky lava. It erupts only at long intervals: before 1991 it had been quiet for about 500 years. Earlier large eruptions sent glowing avalanches and mudflows even further across the land than in 1991. The gentle slopes around the mountain, where towns and villages stand today, consist largely of the deposits of such old glowing avalanches and mudflows.',
      },
    ],
    map: luzonMap(PINATUBO_MAP_GEO, 'pinatubo', {
      de: 'Westlich von Luzon taucht die Sunda-Platte am Manilagraben nach Osten ab, östlich der Inseln die Philippinische-See-Platte am Philippinengraben nach Westen (Linien mit Zacken). Der Pinatubo liegt im Westen Luzons. Die Linie ohne Zacken quer über Luzon ist eine starke Vereinfachung des Plattenmodells: Dort gleiten Platten seitlich aneinander vorbei, in Wirklichkeit vor allem an der Philippinischen Verwerfung. Den Manilagraben zeichnet das Modell nur bis auf die Höhe Nordluzons; tatsächlich reicht er bis vor die Insel Mindoro, also auch westlich von Pinatubo und Taal.',
      en: 'West of Luzon the Sunda Plate sinks eastwards at the Manila Trench; east of the islands the Philippine Sea Plate sinks westwards at the Philippine Trench (lines with teeth). Pinatubo lies in western Luzon. The line without teeth across Luzon is a strong simplification of the plate model: there plates slide past each other, in reality mainly along the Philippine Fault. The model draws the Manila Trench only as far south as northern Luzon; in reality it reaches to off the island of Mindoro, so it also runs west of Pinatubo and Taal.',
    }),
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Querschnitt durch den Pinatubo von West nach Ost',
      en: 'Cross-section through Pinatubo from west to east',
    },
    height: 0.65,
    craterWidth: 1.3,
    sides: {
      west: { de: 'West', en: 'West' },
      east: { de: 'Ost', en: 'East' },
    },
    overrides: {
      magma: {
        text: {
          de: 'Unter dem Pinatubo lag in einigen Kilometern Tiefe zähes, gasreiches Magma. 1991 drang Magma aus über 30 km Tiefe nach und brachte es in Bewegung. Am 15. Juni 1991 kamen mehr als 5 km³ Gestein und Asche heraus.',
          en: 'Sticky, gas-rich magma lay a few kilometres beneath Pinatubo. In 1991 magma from more than 30 km down pushed up into it and set it moving. On 15 June 1991 more than 5 km³ of rock and ash came out.',
        },
      },
      conduit: {
        text: {
          de: 'Durch den Schlot erreichte im Juni 1991 das erste Magma die Oberfläche und bildete eine kleine Lavakuppe. 1992 wuchs eine neue Kuppe im Kratersee.',
          en: 'In June 1991 the first magma reached the surface through the conduit and formed a small lava dome. In 1992 a new dome grew in the crater lake.',
        },
      },
      crater: {
        label: { de: 'Caldera von 1991', en: 'Caldera of 1991' },
        text: {
          de: 'Der Ausbruch holte so viel Magma aus der Tiefe, dass der Gipfel einbrach. Es entstand ein Kessel von rund 2,5 km Breite, eine Caldera. Vorher war der Berg 1.745 m hoch, heute misst er 1.486 m.',
          en: 'The eruption removed so much magma from below that the summit collapsed. A basin about 2.5 km wide formed, a caldera. Before, the mountain was 1,745 m high; today it measures 1,486 m.',
        },
      },
      layers: {
        text: {
          de: 'Der Berg besteht aus Lagen von Lava, Asche und den Ablagerungen von Glutlawinen. Sie stammen aus vielen Ausbrüchen über Tausende von Jahren.',
          en: 'The mountain is made of layers of lava, ash and the deposits of glowing avalanches. They come from many eruptions over thousands of years.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'crater-lake',
          label: { de: 'Kratersee', en: 'Crater lake' },
          text: {
            de: 'Regenwasser füllte die Caldera nach dem Ausbruch. Heute liegt darin ein See von etwa 2,5 km Breite. 2001 stieg er so hoch, dass er überzulaufen drohte. Arbeiter schnitten eine Rinne in den Kraterrand und ließen einen Teil des Wassers ab.',
            en: 'Rainwater filled the caldera after the eruption. Today it holds a lake about 2.5 km wide. In 2001 it rose so high that it threatened to overflow. Workers cut a channel into the crater rim and drained part of the water.',
          },
          shape: { d: 'M460 152L467 156L480 158L493 156L500 152Z', material: 'water' },
          marker: [560, 124],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'lahar-deposits',
          label: { de: 'Ablagerungen von Schlammströmen', en: 'Mudflow deposits' },
          text: {
            de: 'Glutlawinen füllten 1991 tiefe Täler mit bis zu 200 m lockerem Material. In den folgenden Regenzeiten spülte der Regen es als Schlammströme, Lahare genannt, ins Tiefland. Sie begruben ganze Dörfer und zerstörten die Häuser von über 100.000 Menschen.',
            en: 'In 1991 glowing avalanches filled deep valleys with up to 200 m of loose material. In the following rainy seasons the rain washed it into the lowlands as mudflows, called lahars. They buried whole villages and destroyed the homes of more than 100,000 people.',
          },
          shape: {
            d: 'M250 271L220 281L180 286L140 292L100 296L60 297L60 292L100 289L140 285L180 279L220 274Z M710 271L740 281L780 286L820 292L860 296L900 297L900 292L860 289L820 285L780 279L740 274Z',
            material: 'strata',
          },
          marker: [800, 258],
        },
      },
    ],
  }),
  timeline: [
    {
      from: -7460,
      approximate: true,
      text: {
        de: 'Einer der ältesten Ausbrüche, die aus den letzten rund 10.000 Jahren bekannt sind. Das Jahr ist um bis zu 150 Jahre unsicher.',
        en: 'One of the oldest eruptions known from the last 10,000 years or so. The year is uncertain by up to 150 years.',
      },
    },
    {
      from: -3550,
      approximate: true,
      text: {
        de: 'Ein sehr großer Ausbruch, auf derselben Stärkestufe wie der von 1991. Er ist aus seinen Ablagerungen bekannt.',
        en: 'A very large eruption, on the same scale of strength as the one in 1991. It is known from its deposits.',
      },
    },
    {
      from: -1050,
      approximate: true,
      text: {
        de: 'Ein weiterer Ausbruch dieser Stärke. Das Jahr ist um bis zu 500 Jahre unsicher.',
        en: 'Another eruption of this strength. The year is uncertain by up to 500 years.',
      },
    },
    {
      from: 1450,
      approximate: true,
      text: {
        de: 'Der letzte Ausbruch vor 1991. Danach ruht der Berg rund 500 Jahre lang.',
        en: 'The last eruption before 1991. After it the mountain rests for about 500 years.',
      },
    },
    {
      from: 1990,
      text: {
        de: 'Am 16. Juli erschüttert ein Erdbeben der Stärke 7,8 Luzon, rund 100 km nordöstlich des Pinatubo. Am Berg löst es einen Erdrutsch aus.',
        en: 'On 16 July an earthquake of magnitude 7.8 shakes Luzon about 100 km north-east of Pinatubo. On the mountain it sets off a landslide.',
      },
    },
    {
      from: 1991,
      text: {
        de: 'Ab dem 2. April reißen Dampfexplosionen Krater in die Nordflanke. Am 15. Juni folgt der Hauptausbruch, schwächere Ausbrüche dauern bis Anfang September.',
        en: 'From 2 April steam explosions blast craters into the north flank. The main eruption follows on 15 June; weaker eruptions continue until early September.',
      },
    },
    {
      from: 1992,
      text: {
        de: 'Von Juli bis Oktober wächst eine neue Lavakuppe im jungen Kratersee.',
        en: 'From July to October a new lava dome grows in the young crater lake.',
      },
    },
    {
      from: 1993,
      text: {
        de: 'Von Februar bis Juli kleine Ausbrüche. Mit ihnen endet die Ausbruchsphase, die 1991 begann.',
        en: 'Small eruptions from February to July. They end the eruptive phase that began in 1991.',
      },
    },
    {
      from: 2021,
      text: {
        de: 'Am 30. November eine schwache Dampfexplosion im Kratersee, der bislang letzte Ausbruch.',
        en: 'A weak steam explosion in the crater lake on 30 November, the most recent eruption so far.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der Ausbruch vom Juni 1991', en: 'The eruption of June 1991' },
    paragraphs: [
      {
        de: 'Im April 1991 rissen Dampfexplosionen drei kleine Krater in die Nordflanke. Fachleute des philippinischen Instituts für Vulkanologie und Seismologie (PHIVOLCS) begannen sofort, den Berg zu überwachen, und sperrten einen Umkreis von 10 km. Wenige Wochen später kamen Fachleute des US-amerikanischen Geologischen Dienstes (USGS) dazu.',
        en: 'In April 1991 steam explosions blasted three small craters into the north flank. Scientists from the Philippine Institute of Volcanology and Seismology (PHIVOLCS) immediately began to monitor the mountain and closed off a 10-km radius. A few weeks later scientists from the U.S. Geological Survey (USGS) joined them.',
      },
      {
        de: 'Ab dem 7. Juni quoll zähe Lava aus dem Berg. Am 12. Juni, dem Unabhängigkeitstag der Philippinen, kam es zum ersten großen Ausbruch. Bis zum 14. Juni wurden 79.000 Menschen in Sicherheit gebracht, darunter rund 15.000 vom US-Luftwaffenstützpunkt Clark, etwa 15 km östlich.',
        en: 'From 7 June sticky lava oozed out of the mountain. On 12 June, the Philippines’ Independence Day, the first large eruption took place. By 14 June 79,000 people had been moved to safety, including about 15,000 from the US air base at Clark, about 15 km to the east.',
      },
      {
        de: 'Am 15. Juni explodierte der Berg. Die stärkste Phase dauerte rund neun Stunden. Die Aschewolke stieg 35 km hoch, Glutlawinen füllten Täler mit bis zu 200 m dicken Ablagerungen, und der Gipfel brach ein. Zur gleichen Zeit zog der Taifun Yunya über Luzon. Sein Regen machte die Asche nass und schwer, und Tausende Dächer stürzten ein.',
        en: 'On 15 June the mountain exploded. The strongest phase lasted about nine hours. The ash cloud rose 35 km high, glowing avalanches filled valleys with deposits up to 200 m thick, and the summit collapsed. At the same time Typhoon Yunya passed over Luzon. Its rain made the ash wet and heavy, and thousands of roofs caved in.',
      },
      {
        de: 'Der Ausbruch blies fast 20 Millionen Tonnen Schwefeldioxid in die Stratosphäre, die hohe Luftschicht über dem Wetter. Daraus entstand ein feiner Schleier, der um die ganze Erde zog und weniger Sonnenlicht durchließ. Bis 1993 kühlte sich die Erde dadurch im Mittel um bis zu etwa 0,5 °C ab, am stärksten 1992.',
        en: 'The eruption blew almost 20 million tonnes of sulphur dioxide into the stratosphere, the high layer of air above the weather. It formed a fine haze that spread around the whole Earth and let less sunlight through. Until 1993 this cooled the Earth on average by up to about 0.5 °C, most strongly in 1992.',
      },
    ],
    note: {
      de: 'Die Zahl der Toten hängt davon ab, was man mitzählt. Bis Mitte Oktober 1991 meldeten die Vereinten Nationen 722 Tote: 281 durch den Ausbruch, 83 durch Schlammströme und 358 durch Krankheiten in den Notlagern.',
      en: 'The number of deaths depends on what is counted. By mid-October 1991 the United Nations reported 722 deaths: 281 from the eruption, 83 from mudflows and 358 from disease in the emergency camps.',
    },
  },
  people: [
    {
      title: { de: 'Die Aeta', en: 'The Aeta' },
      text: {
        de: 'An den Hängen des Pinatubo lebten rund 20.000 Aeta, eine indigene Volksgruppe. Fast alle wurden vor dem Ausbruch in Sicherheit gebracht, doch ihre Dörfer wurden zerstört. In den überfüllten Notlagern starben danach viele von ihnen, vor allem Kinder, an Krankheiten.',
        en: 'About 20,000 Aeta, an Indigenous people, lived on the slopes of Pinatubo. Almost all were brought to safety before the eruption, but their villages were destroyed. Afterwards many of them, above all children, died of disease in the crowded emergency camps.',
      },
    },
    {
      title: { de: 'Warnungen, die wirkten', en: 'Warnings that worked' },
      text: {
        de: 'Das gemeinsame Team aus PHIVOLCS und USGS stellte in wenigen Wochen Messgeräte auf und gab rechtzeitig Warnungen heraus. So konnten Menschen, Flugzeuge und Geräte fortgebracht werden. Die Vorhersage rettete mindestens 5.000 Menschen das Leben und bewahrte Werte von mindestens 250 Millionen US-Dollar.',
        en: 'The joint team from PHIVOLCS and USGS set up instruments within a few weeks and issued warnings in time. This allowed people, aircraft and equipment to be moved away. The forecast saved at least 5,000 lives and protected property worth at least 250 million US dollars.',
      },
    },
    {
      title: { de: 'Schlamm statt Feuer', en: 'Mud instead of fire' },
      text: {
        de: 'Nach dem Ausbruch kam der Regen. In den vier folgenden Regenzeiten trugen Schlammströme etwa die Hälfte der neuen Ablagerungen vom Berg ins Tiefland. Sie richteten dort mehr Zerstörung an als der Ausbruch selbst und begruben Orte wie das Dorf Lourdes.',
        en: 'After the eruption came the rain. In the four following rainy seasons mudflows carried about half of the new deposits from the mountain into the lowlands. There they caused more destruction than the eruption itself and buried places such as the village of Lourdes.',
      },
    },
  ],
  today: {
    asOf: '2026-12-19',
    paragraphs: [
      {
        de: 'Der Pinatubo ist ruhig. In seiner Caldera liegt ein großer Kratersee. Am 30. November 2021 gab es dort eine schwache Dampfexplosion, die erste nennenswerte Aktivität seit 1993 (Stand Dezember 2026).',
        en: 'Pinatubo is quiet. A large crater lake lies in its caldera. On 30 November 2021 a weak steam explosion occurred there, the first notable activity since 1993 (as of December 2026).',
      },
      {
        de: 'Bei starkem Regen können sich noch immer Schlammströme aus den Ablagerungen von 1991 lösen. Schon 1997 begannen Pflanzen, die Ablagerungen zu bedecken, und bremsten das Abfließen des Regens.',
        en: 'In heavy rain, mudflows can still break loose from the 1991 deposits. As early as 1997 plants had begun to cover the deposits, slowing the run-off of rain.',
      },
      {
        de: 'Das philippinische Institut für Vulkanologie und Seismologie (PHIVOLCS) überwacht den Pinatubo und veröffentlicht die aktuelle Warnstufe.',
        en: 'The Philippine Institute of Volcanology and Seismology (PHIVOLCS) monitors Pinatubo and publishes the current alert level.',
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
      title: { de: 'Zum Kratersee', en: 'To the crater lake' },
      text: {
        de: 'Ausflüge führen durch die Täler voller Ablagerungen von 1991 bis zum See in der Caldera. Zugang und Regeln legen die örtlichen Behörden fest; vorher dort informieren.',
        en: 'Trips lead through the valleys full of 1991 deposits up to the lake in the caldera. Access and rules are set by the local authorities; check with them beforehand.',
      },
    },
    {
      title: { de: 'Beste Reisezeit', en: 'Best time to go' },
      text: {
        de: 'Nach dem philippinischen Wetterdienst ist es in dieser Gegend von etwa November bis April trocken; die meisten Niederschläge fallen von Juni bis September, in der Monsun- und Taifunzeit.',
        en: 'According to the Philippine weather service, this area is dry from about November to April; most rain falls from June to September, in the monsoon and typhoon season.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Bei Regen die Flusstäler meiden: Dort können ohne lange Vorwarnung Schlammströme abgehen. Vor dem Ausflug die Hinweise von PHIVOLCS prüfen.',
        en: 'Avoid the river valleys when it rains: mudflows can come down there with little warning. Check PHIVOLCS advice before the trip.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Asche bis in den Indischen Ozean', en: 'Ash as far as the Indian Ocean' },
      text: {
        de: 'Feine Asche des Pinatubo fiel noch über dem Indischen Ozean. Satelliten verfolgten die Aschewolke mehrmals rund um die Erde.',
        en: 'Fine ash from Pinatubo fell as far away as the Indian Ocean. Satellites tracked the ash cloud several times around the globe.',
      },
    },
    {
      title: { de: 'Heiß nach Jahren', en: 'Still hot after years' },
      text: {
        de: 'Die dicken Ablagerungen der Glutlawinen speicherten ihre Hitze. Noch 1996 waren sie im Inneren bis zu 500 °C heiß.',
        en: 'The thick deposits of the glowing avalanches kept their heat. As late as 1996 they were still up to 500 °C hot inside.',
      },
    },
    {
      title: { de: 'Ein lohnender Einsatz', en: 'A worthwhile effort' },
      text: {
        de: 'Überwachung, Vorhersage und Evakuierungen kosteten rund 56 Millionen US-Dollar. Allein die geretteten Sachwerte waren mindestens fünfmal so viel wert.',
        en: 'Monitoring, forecasting and evacuations cost about 56 million US dollars. The property saved alone was worth at least five times as much.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Subduktion', en: 'Subduction' },
      text: {
        de: 'Wenn eine Platte unter eine andere abtaucht, nennt man das Subduktion. Über solchen Zonen entstehen Ketten von Vulkanen. Luzon liegt sogar zwischen zwei solchen Zonen.',
        en: 'When one plate sinks beneath another, this is called subduction. Chains of volcanoes form above such zones. Luzon even lies between two of them.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
    },
    {
      section: 'structure',
      title: { de: 'Was ist ein Lahar?', en: 'What is a lahar?' },
      text: {
        de: 'Ein Lahar ist ein Schlammstrom aus Wasser und vulkanischem Gestein. Er entsteht, wenn Regen oder Schmelzwasser lockere Asche mitreißt. Lahare fließen schneller als ein Bach und können noch Jahre nach einem Ausbruch Dörfer begraben.',
        en: 'A lahar is a mudflow of water and volcanic rock. It forms when rain or meltwater carries loose ash away. Lahars flow faster than a stream and can bury villages years after an eruption.',
      },
      topic: { de: 'Gefahren durch Vulkane', en: 'Volcanic hazards' },
    },
    {
      section: 'famous',
      title: { de: 'Wie Vulkane das Klima kühlen', en: 'How volcanoes cool the climate' },
      text: {
        de: 'Große Ausbrüche blasen Schwefelgase hoch in die Atmosphäre. Dort entstehen winzige Tröpfchen, die einen Teil des Sonnenlichts zurück ins All werfen. Am Boden wird es dann für ein bis zwei Jahre kühler, wie nach dem Pinatubo.',
        en: 'Large eruptions blow sulphur gases high into the atmosphere. There they form tiny droplets that reflect part of the sunlight back into space. At the ground it then becomes cooler for a year or two, as after Pinatubo.',
      },
      topic: { de: 'Vulkane und Klima', en: 'Volcanoes and climate' },
    },
    {
      section: 'famous',
      title: { de: 'Vorhersage rettet Leben', en: 'Forecasts save lives' },
      text: {
        de: 'Ein Vulkan kündigt einen Ausbruch oft an: durch kleine Erdbeben, Gase und das Anschwellen des Bodens. Wer diese Zeichen misst und deutet, kann rechtzeitig warnen. Der Pinatubo ist dafür eines der bekanntesten Beispiele.',
        en: 'A volcano often announces an eruption through small earthquakes, gases and swelling of the ground. Measuring and reading these signs makes timely warnings possible. Pinatubo is one of the best-known examples.',
      },
      topic: { de: 'Vulkanüberwachung', en: 'Volcano monitoring' },
    },
  ],
  sources: [
    {
      title: { de: 'Pinatubo (273083)', en: 'Pinatubo (273083)' },
      publisher: {
        de: 'Global Volcanism Program, Smithsonian Institution',
        en: 'Global Volcanism Program, Smithsonian Institution',
      },
      url: 'https://volcano.si.edu/volcano.cfm?vn=273083',
      role: 'volcano-data',
    },
    {
      title: {
        de: 'The Cataclysmic 1991 Eruption of Mount Pinatubo, Philippines',
        en: 'The Cataclysmic 1991 Eruption of Mount Pinatubo, Philippines',
      },
      publisher: {
        de: 'Newhall, C., Hendley, J. W. und Stauffer, P. H., U.S. Geological Survey Fact Sheet 113-97, 1997',
        en: 'Newhall, C., Hendley, J. W. and Stauffer, P. H., U.S. Geological Survey Fact Sheet 113-97, 1997',
      },
      url: 'https://pubs.usgs.gov/fs/1997/fs113-97/',
    },
    {
      title: { de: 'Lahars of Mount Pinatubo, Philippines', en: 'Lahars of Mount Pinatubo, Philippines' },
      publisher: {
        de: 'Newhall, C., Stauffer, P. H. und Hendley, J. W., U.S. Geological Survey Fact Sheet 114-97, 1997',
        en: 'Newhall, C., Stauffer, P. H. and Hendley, J. W., U.S. Geological Survey Fact Sheet 114-97, 1997',
      },
      url: 'https://pubs.usgs.gov/fs/1997/fs114-97/',
    },
    {
      title: {
        de: 'Benefits of Volcano Monitoring Far Outweigh Costs – The Case of Mount Pinatubo',
        en: 'Benefits of Volcano Monitoring Far Outweigh Costs – The Case of Mount Pinatubo',
      },
      publisher: {
        de: 'Newhall, C., Hendley, J. W. und Stauffer, P. H., U.S. Geological Survey Fact Sheet 115-97, 1997',
        en: 'Newhall, C., Hendley, J. W. and Stauffer, P. H., U.S. Geological Survey Fact Sheet 115-97, 1997',
      },
      url: 'https://pubs.usgs.gov/fs/1997/fs115-97/',
    },
    {
      title: {
        de: 'Report on Pinatubo (Philippines) – Dezember 2002',
        en: 'Report on Pinatubo (Philippines) – December 2002',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 27:12, 2002',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 27:12, 2002',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN200212-273083',
    },
    {
      title: {
        de: 'Report on Pinatubo (Philippines) – Dezember 2021',
        en: 'Report on Pinatubo (Philippines) – December 2021',
      },
      publisher: {
        de: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 46:12, 2021',
        en: 'Global Volcanism Program, Bulletin of the Global Volcanism Network 46:12, 2021',
      },
      url: 'https://doi.org/10.5479/si.GVP.BGVN202112-273083',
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
        de: 'PHIVOLCS – Vulkanberichte',
        en: 'PHIVOLCS – volcano reports',
      },
      publisher: {
        de: 'Philippine Institute of Volcanology and Seismology (PHIVOLCS), Philippinen',
        en: 'Philippine Institute of Volcanology and Seismology (PHIVOLCS), Philippines',
      },
      url: 'https://www.phivolcs.dost.gov.ph/',
    },
    PINATUBO_IMAGE_SOURCE,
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
