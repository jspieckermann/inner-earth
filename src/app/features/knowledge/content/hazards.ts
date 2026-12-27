import { HAZARDS_GRAPHICS } from '../graphics/hazards-graphics';
import type { KnowledgeChapterContent } from '../knowledge-content';
import { HAZARDS_IMAGE, HAZARDS_IMAGE_SOURCE } from './hazards-image';
import { literature, OWN_ILLUSTRATIONS } from './literature';

/** Kapitel 6 „Gefahren & Schutz“. Die Beschriftungen der Bilder stehen in `graphics/hazards-graphics.ts`. */
export const HAZARDS: KnowledgeChapterContent = {
  image: HAZARDS_IMAGE,
  lead: {
    de: 'Millionen Menschen leben in der Nähe von Vulkanen. Wer die Gefahren kennt und früh gewarnt wird, kann sich schützen.',
    en: 'Millions of people live near volcanoes. Those who know the hazards and are warned early can protect themselves.',
  },
  keyPoints: [
    {
      de: 'Lava ist selten die tödlichste Gefahr. Glutlawinen und Lahare fordern viel mehr Opfer.',
      en: 'Lava is rarely the deadliest hazard. Pyroclastic flows and lahars claim far more victims.',
    },
    {
      de: 'Asche reicht viel weiter als Lava, Glutlawinen und Lahare: Hunderte bis Tausende Kilometer.',
      en: 'Ash reaches much further than lava, pyroclastic flows and lahars: hundreds to thousands of kilometres.',
    },
    {
      de: 'Viele Ausbrüche kündigen sich an. Tag und Stunde kann aber niemand sicher vorhersagen.',
      en: 'Many eruptions give warning signs. But nobody can reliably predict the day and hour.',
    },
    {
      de: 'Im Ernstfall gelten die Anweisungen der örtlichen Behörden. Inside Earth gibt keine Warnungen.',
      en: 'In an emergency, follow the instructions of the local authorities. Inside Earth does not issue warnings.',
    },
  ],
  sections: [
    {
      id: 'reach',
      heading: { de: 'Welche Gefahr reicht wie weit?', en: 'Which hazard reaches how far?' },
      intro: [
        {
          de: 'Nicht jede Gefahr trifft dieselben Orte. Lava und Glutlawinen bedrohen vor allem die Umgebung des Vulkans. Lahare folgen den Tälern, Asche dem Wind.',
          en: 'Not every hazard hits the same places. Lava and pyroclastic flows mainly threaten the area around the volcano. Lahars follow the valleys, ash follows the wind.',
        },
      ],
      graphic: HAZARDS_GRAPHICS.reach,
      after: [
        {
          de: 'Wie weit eine Gefahr wirklich reicht, hängt vom Ausbruch und vom Gelände ab. Bei sehr großen Ausbrüchen kamen Glutlawinen viel weiter als 15 Kilometer.',
          en: 'How far a hazard really reaches depends on the eruption and the terrain. In very large eruptions, pyroclastic flows travelled much further than 15 kilometres.',
        },
        {
          de: 'Asche ist selten sofort lebensgefährlich, trifft aber die meisten Menschen. Sie reizt Augen und Lunge, verschmutzt Trinkwasser, schadet Pflanzen und kann nass so schwer werden, dass Dächer einstürzen.',
          en: 'Ash is rarely life-threatening right away, but it affects the most people. It irritates eyes and lungs, pollutes drinking water, harms plants and, when wet, can become so heavy that roofs collapse.',
        },
      ],
      curious: [
        {
          de: 'Ein Vulkan kann auch ohne Erdbeben eine Flutwelle auslösen, einen Tsunami. 2018 rutschte in Indonesien ein Teil des Vulkans Anak Krakatau ins Meer. Die Wellen trafen die Küsten fast ohne Vorwarnung; mehr als 400 Menschen starben.',
          en: 'A volcano can trigger a huge wave, a tsunami, even without an earthquake. In 2018 part of the volcano Anak Krakatau in Indonesia slid into the sea. The waves hit the coasts almost without warning; more than 400 people died.',
        },
        {
          de: 'Vulkane können instabil werden. Dann rutscht eine ganze Bergflanke ab, wie 1980 am Mount St. Helens. Einen solchen Bergsturz nennt man auch Flankenkollaps.',
          en: 'Volcanoes can become unstable. Then a whole side of the mountain slides away, as at Mount St. Helens in 1980. Such a landslide is also called a flank collapse.',
        },
        {
          de: 'Für Flugzeuge ist Asche besonders gefährlich: In heißen Triebwerken kann sie schmelzen, sich festsetzen und sie zum Stillstand bringen. Neun Zentren weltweit beobachten deshalb Aschewolken und warnen die Luftfahrt.',
          en: 'Ash is especially dangerous for aircraft: in hot engines it can melt, stick and make them stop. That is why nine centres around the world watch ash clouds and warn aviation.',
        },
        {
          de: 'Auch ohne Ausbruch kann es an Vulkanen gefährlich sein: Heiße Quellen und Dampf können schwere Verbrühungen verursachen, und manchmal sprengt Dampf den Boden auf.',
          en: 'Volcanoes can be dangerous even without an eruption: hot springs and steam can cause severe scalds, and sometimes steam blasts the ground open.',
        },
      ],
    },
    {
      id: 'monitoring',
      heading: { de: 'Wie Vulkane überwacht werden', en: 'How volcanoes are monitored' },
      intro: [
        {
          de: 'Steigt Magma auf, verrät es sich oft: Es bricht sich seinen Weg durchs Gestein, drückt den Boden nach oben und gibt Gas ab. Genau das messen Observatorien.',
          en: 'When magma rises, it often gives itself away: it breaks its way through the rock, pushes the ground up and releases gas. That is exactly what observatories measure.',
        },
      ],
      graphic: HAZARDS_GRAPHICS.monitoring,
      after: [
        {
          de: 'Kein Gerät genügt allein. Erst wenn mehrere Messungen zusammenpassen, ergibt sich ein Bild. Dazu müssen Fachleute wissen, wie sich der Vulkan verhält, wenn er ruhig ist.',
          en: 'No single device is enough. Only when several measurements fit together does a picture emerge. For this, experts need to know how the volcano behaves when it is calm.',
        },
        {
          de: 'Viele Vulkane der Welt werden kaum oder gar nicht vor Ort überwacht. Satelliten helfen, solche Lücken zu schließen.',
          en: 'Many of the world’s volcanoes are hardly monitored on site, or not at all. Satellites help to close such gaps.',
        },
      ],
      curious: [
        {
          de: 'Radarsatelliten vergleichen Bilder desselben Gebiets und erkennen so, ob sich der Boden um wenige Zentimeter gehoben hat. Das Verfahren heißt InSAR und funktioniert auch bei Nacht und durch Wolken.',
          en: 'Radar satellites compare images of the same area and so detect whether the ground has risen by a few centimetres. The method is called InSAR and works even at night and through clouds.',
        },
        {
          de: 'Am Vulkan gibt es besondere Beben: Ein gleichmäßiges Zittern, Tremor genannt, entsteht, wenn sich Magma oder Gas im Untergrund bewegt.',
          en: 'Volcanoes have special quakes: a steady trembling, called tremor, arises when magma or gas moves underground.',
        },
      ],
    },
    {
      id: 'forecasting',
      heading: { de: 'Kann man Ausbrüche vorhersagen?', en: 'Can eruptions be predicted?' },
      intro: [
        {
          de: 'Ein bisschen wie beim Wetter: Fachleute können sagen, dass ein Ausbruch wahrscheinlicher wird. Auf Tag und Stunde genau vorhersagen lässt er sich nicht, und auch nicht, wie stark er wird.',
          en: 'It is a bit like the weather: experts can say that an eruption is becoming more likely. It cannot be predicted to the exact day and hour, nor can its strength.',
        },
        {
          de: 'Warnzeichen können Stunden, Wochen oder Monate vorher beginnen. Manchmal hören sie wieder auf, ohne dass etwas geschieht.',
          en: 'Warning signs can begin hours, weeks or months beforehand. Sometimes they stop again without anything happening.',
        },
      ],
      graphic: HAZARDS_GRAPHICS.forecasting,
      after: [
        {
          de: 'Wie gut das gelingen kann, zeigte 1991 der Pinatubo auf den Philippinen. Fachleute deuteten die Zeichen richtig, und Zehntausende Menschen verließen rechtzeitig das Gebiet. Das rettete Tausenden das Leben.',
          en: 'Pinatubo in the Philippines showed in 1991 how well this can work. Experts read the signs correctly, and tens of thousands of people left the area in time. This saved thousands of lives.',
        },
        {
          de: 'Schläft ein Vulkan, heißt er ruhend: Er könnte wieder ausbrechen, auch nach Tausenden Jahren. Erloschen heißt er, wenn Fachleute keinen Ausbruch mehr erwarten.',
          en: 'If a volcano is asleep, it is called dormant: it could erupt again, even after thousands of years. It is called extinct if experts no longer expect an eruption.',
        },
      ],
      curious: [
        {
          de: 'Die Grenze zwischen ruhend und erloschen ist unscharf. Manche Vulkane schliefen Zehntausende Jahre und erwachten doch wieder. Darum zählt nicht nur die Zeit: Gibt es noch Magma im Untergrund, gilt ein Vulkan nicht als erloschen.',
          en: 'The line between dormant and extinct is blurred. Some volcanoes slept for tens of thousands of years and still woke up again. So time is not all that counts: if there is still magma underground, a volcano is not considered extinct.',
        },
        {
          de: 'Eine Warnung ohne Ausbruch ist kein Fehler. Trotzdem ist sie schwierig: Wer oft umsonst fliehen musste, nimmt die nächste Warnung vielleicht nicht mehr ernst.',
          en: 'A warning without an eruption is not a mistake. Still, it is difficult: people who have often had to flee for nothing may not take the next warning seriously.',
        },
        {
          de: 'Kann ein Erdbeben einen Vulkan wecken? Manchmal vielleicht, wenn der Vulkan ohnehin kurz vor einem Ausbruch steht. Sicher nachweisen lässt sich das kaum.',
          en: 'Can an earthquake wake a volcano? Sometimes perhaps, if the volcano is already close to erupting. It is hard to prove for certain.',
        },
      ],
    },
    {
      id: 'safety',
      heading: { de: 'Was im Ernstfall hilft', en: 'What helps in an emergency' },
      intro: [
        {
          de: 'Inside Earth warnt nicht vor Ausbrüchen. Es gelten immer die Anweisungen der örtlichen Behörden. Zivilschutz und Observatorien raten im Kern überall zum Gleichen:',
          en: 'Inside Earth does not warn of eruptions. The instructions of the local authorities always apply. At heart, civil protection and observatories give the same advice everywhere:',
        },
      ],
      graphic: HAZARDS_GRAPHICS.safety,
      after: [
        {
          de: 'Warnungen und Sperrungen beachten, auch wenn der Vulkan ruhig aussieht.',
          en: 'Heed warnings and closures, even if the volcano looks calm.',
        },
        {
          de: 'Früh gehen: Gefährdete Gebiete verlassen, sobald die Behörden dazu auffordern. Vor einer Glutlawine, die schon unterwegs ist, kann niemand fliehen.',
          en: 'Leave early: get out of threatened areas as soon as the authorities tell you to. Nobody can flee from a pyroclastic flow that is already on its way.',
        },
        {
          de: 'Täler und Flussläufe meiden. Wer einen Lahar hört oder eine Warnung davor bekommt, geht sofort auf höheres Gelände.',
          en: 'Avoid valleys and riverbeds. Anyone who hears a lahar or gets a warning about one should go to higher ground at once.',
        },
        {
          de: 'Bei Ascheregen drinnen bleiben, Fenster und Türen schließen. Draußen schützen eine dicht sitzende FFP2-Maske (N95) und eine Schutzbrille.',
          en: 'When ash falls, stay indoors and close windows and doors. Outdoors, a tight-fitting FFP2 (N95) mask and goggles give protection.',
        },
      ],
      curious: [
        {
          de: 'Viele Länder nutzen Warnstufen oder Farben, etwa Grün, Gelb, Orange und Rot. Sie bedeuten nicht überall dasselbe. Wer reist, informiert sich deshalb beim zuständigen Observatorium.',
          en: 'Many countries use alert levels or colours, such as green, yellow, orange and red. They do not mean the same everywhere. So travellers should check with the responsible observatory.',
        },
        {
          de: 'Üben hilft: Am Mount Rainier in den USA proben Schulen regelmäßig, wie alle zu Fuß auf sicheres, höheres Gelände kommen, falls ein Lahar droht.',
          en: 'Practice helps: at Mount Rainier in the USA, schools regularly rehearse how everyone can walk to safe, higher ground if a lahar threatens.',
        },
        {
          de: 'Lava lässt sich manchmal umlenken: Auf der Halbinsel Reykjanes in Island schützen Wälle aus Erde und Gestein ein Kraftwerk und einen Ort. Sicher aufhalten können sie die Lava nicht.',
          en: 'Lava can sometimes be diverted: on the Reykjanes peninsula in Iceland, walls of earth and rock protect a power station and a town. They cannot reliably stop the lava.',
        },
      ],
    },
  ],
  examples: [
    {
      volcanoId: 'pinatubo',
      text: {
        de: 'Vor dem Ausbruch von 1991 brachten sich Zehntausende rechtzeitig in Sicherheit.',
        en: 'Before the 1991 eruption, tens of thousands of people reached safety in time.',
      },
    },
    {
      volcanoId: 'ruiz-nevado-del',
      text: {
        de: '1985 kam die Warnung nicht rechtzeitig an. Mehr als 23.000 Menschen starben.',
        en: 'In 1985 the warning did not get through in time. More than 23,000 people died.',
      },
    },
    {
      volcanoId: 'campi-flegrei',
      text: {
        de: 'Hier hebt und senkt sich der Boden seit Langem. Ob ein Ausbruch folgt, weiß niemand.',
        en: 'The ground here has long been rising and sinking. Nobody knows whether an eruption will follow.',
      },
    },
    {
      volcanoId: 'rainier',
      text: {
        de: 'Ein Warnsystem überwacht die Täler, in denen Zehntausende Menschen leben.',
        en: 'A warning system watches over the valleys, where tens of thousands of people live.',
      },
    },
  ],
  sources: [
    literature(
      'Volcanic fatalities database: analysis of volcanic threat with distance and victim classification',
      'Brown, S. K. et al., Journal of Applied Volcanology 6, 2017',
      'https://doi.org/10.1186/s13617-017-0067-4',
    ),
    literature('Volcano Hazards', 'USGS Fact Sheet 060-00', 'https://pubs.usgs.gov/fs/2000/fs060-00/volcano-hazards.html'),
    literature(
      'Volcanic Ash Impacts & Mitigation: Effects on Aircraft',
      'USGS',
      'https://volcanoes.usgs.gov/volcanic_ash/ash_clouds_air_routes_effects_on_aircraft.html',
    ),
    literature(
      'Complex hazard cascade culminating in the Anak Krakatau sector collapse',
      'Walter, T. R. et al., Nature Communications 10, 2019',
      'https://doi.org/10.1038/s41467-019-12284-5',
    ),
    literature(
      'Benefits of Volcano Monitoring Far Outweigh Costs – The Case of Mount Pinatubo',
      'USGS Fact Sheet 115-97',
      'https://pubs.usgs.gov/fs/1997/fs115-97/',
    ),
    literature(
      'Active, dormant, and extinct: Clarifying confusing classifications',
      'USGS Yellowstone Volcano Observatory',
      'https://www.usgs.gov/observatories/yvo/news/active-dormant-and-extinct-clarifying-confusing-classifications',
    ),
    literature('Volcanoes', 'Ready.gov, Federal Emergency Management Agency (FEMA)', 'https://www.ready.gov/volcanoes'),
    literature(
      'Protect Yourself from Ash during a Volcanic Eruption',
      'Centers for Disease Control and Prevention (CDC)',
      'https://www.cdc.gov/natural-disasters/psa-toolkit/protect-yourself-from-ash-during-a-volcanic-eruption.html',
    ),
    HAZARDS_IMAGE_SOURCE,
    OWN_ILLUSTRATIONS,
  ],
  lastChecked: '2026-12-27',
};
