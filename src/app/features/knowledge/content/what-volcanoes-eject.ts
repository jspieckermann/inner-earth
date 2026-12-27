import { WHAT_VOLCANOES_EJECT_GRAPHICS } from '../graphics/what-volcanoes-eject-graphics';
import type { KnowledgeChapterContent } from '../knowledge-content';
import { literature, OWN_ILLUSTRATIONS } from './literature';
import { WHAT_VOLCANOES_EJECT_IMAGE, WHAT_VOLCANOES_EJECT_IMAGE_SOURCE } from './what-volcanoes-eject-image';

/** Kapitel 5 „Was ein Vulkan ausstößt“. Die Beschriftungen der Bilder stehen in `graphics/what-volcanoes-eject-graphics.ts`. */
export const WHAT_VOLCANOES_EJECT: KnowledgeChapterContent = {
  image: WHAT_VOLCANOES_EJECT_IMAGE,
  lead: {
    de: 'Aus einem Vulkan kommt viel mehr als Lava: Splitter aus Glas, unsichtbare Gase und Lawinen, vor denen niemand davonlaufen kann.',
    en: 'Much more than lava comes out of a volcano: splinters of glass, invisible gases and avalanches that nobody can outrun.',
  },
  keyPoints: [
    {
      de: 'Vulkanasche ist kein Rest eines Feuers. Sie besteht aus winzigen Splittern aus Gestein und Glas.',
      en: 'Volcanic ash is not left over from a fire. It consists of tiny splinters of rock and glass.',
    },
    {
      de: 'Das meiste Gas aus Vulkanen ist Wasserdampf.',
      en: 'Most of the gas from volcanoes is water vapour.',
    },
    {
      de: 'Glutlawinen sind heiße Lawinen aus Gas, Asche und Gestein. Niemand kann vor ihnen davonlaufen.',
      en: 'Pyroclastic flows are hot avalanches of gas, ash and rock. Nobody can outrun them.',
    },
    {
      de: 'Lahare sind Schlammströme. Sie folgen den Tälern und können auch ohne Ausbruch entstehen.',
      en: 'Lahars are mudflows. They follow the valleys and can form even without an eruption.',
    },
  ],
  sections: [
    {
      id: 'lava-and-ash',
      heading: { de: 'Lava, Asche und Brocken', en: 'Lava, ash and lumps' },
      intro: [
        {
          de: 'Lava ist Magma, das die Oberfläche erreicht hat. Sie kann über 1.000 Grad heiß sein. Meist fließt sie so langsam, dass Menschen ihr zu Fuß ausweichen können. Häuser, Straßen und Wälder kann sie trotzdem unter sich begraben. An steilen Hängen kann sehr dünnflüssige Lava auch schneller sein, als ein Mensch laufen kann.',
          en: 'Lava is magma that has reached the surface. It can be hotter than 1,000 degrees. It usually flows so slowly that people can walk away from it. Even so, it can bury houses, roads and forests. On steep slopes very runny lava can also be faster than a person can run.',
        },
        {
          de: 'Bei Explosionen fliegt das Magma in Stücken durch die Luft. Fachleute sortieren diese Stücke nach ihrer Größe.',
          en: 'In explosions the magma flies through the air in pieces. Experts sort these pieces by size.',
        },
      ],
      graphic: WHAT_VOLCANOES_EJECT_GRAPHICS.ejecta,
      after: [
        {
          de: 'Asche ist das feinste Material. Mit Asche aus dem Ofen hat sie nichts zu tun: Hier ist nichts verbrannt. Gas hat das Magma zerrissen, und die Tropfen sind zu scharfkantigen Splittern aus Gestein und Glas erstarrt. Der Wind kann sie über Tausende Kilometer tragen.',
          en: 'Ash is the finest material. It has nothing to do with ash from a stove: nothing has burned here. Gas tore the magma apart, and the drops froze into sharp-edged splinters of rock and glass. The wind can carry them for thousands of kilometres.',
        },
        {
          de: 'Lapilli ist italienisch und heißt „Steinchen“. Bomben sind größere Lavafetzen, die im Flug erstarren. Sie landen meist nahe am Krater und sind dort sehr gefährlich.',
          en: 'Lapilli is Italian for “little stones”. Bombs are larger lumps of lava that harden in flight. They usually land near the crater and are very dangerous there.',
        },
      ],
      curious: [
        {
          de: 'War ein Brocken schon vor der Explosion fest, heißt er Block, nicht Bombe. Alles, was ein Vulkan durch die Luft schleudert, nennen Fachleute zusammen Tephra.',
          en: 'If a lump was already solid before the explosion, it is called a block, not a bomb. Everything a volcano hurls through the air is together called tephra.',
        },
        {
          de: 'Schäumt Magma beim Ausbruch stark auf, entsteht Bims. Er enthält so viele Gasbläschen, dass er oft auf Wasser schwimmt.',
          en: 'When magma froths up strongly during an eruption, pumice forms. It contains so many gas bubbles that it often floats on water.',
        },
      ],
    },
    {
      id: 'gases',
      heading: { de: 'Gase: die unsichtbare Fracht', en: 'Gases: the invisible cargo' },
      intro: [
        {
          de: 'Vulkane stoßen Gase aus, oft auch dann, wenn sie gerade nicht ausbrechen. Den größten Anteil hat meist Wasserdampf. Dazu kommen vor allem Kohlendioxid und Schwefeldioxid.',
          en: 'Volcanoes give off gases, often even when they are not erupting. Water vapour usually makes up the largest share. Then come mainly carbon dioxide and sulphur dioxide.',
        },
      ],
      graphic: WHAT_VOLCANOES_EJECT_GRAPHICS.gases,
      after: [
        {
          de: 'Wasserdampf ist nicht giftig. Direkt am Austritt kann er aber so heiß sein, dass man sich verbrüht. Schwefeldioxid riecht stechend und reizt Augen und Atemwege.',
          en: 'Water vapour is not poisonous. But where it comes out of the ground it can be hot enough to scald you. Sulphur dioxide has a pungent smell and irritates the eyes and airways.',
        },
        {
          de: 'Kohlendioxid ist tückisch: Man sieht und riecht es nicht. Es ist schwerer als Luft und kann sich in Senken und Kellern sammeln. Dort verdrängt es die Atemluft, und Menschen und Tiere können ersticken.',
          en: 'Carbon dioxide is treacherous: you cannot see or smell it. It is heavier than air and can collect in hollows and cellars. There it displaces the air we breathe, and people and animals can suffocate.',
        },
      ],
      curious: [
        {
          de: 'Der Geruch nach faulen Eiern kommt von einem anderen Gas: Schwefelwasserstoff. In großer Menge ist es giftig, und dann riecht man es nicht mehr.',
          en: 'The smell of rotten eggs comes from another gas: hydrogen sulphide. In large amounts it is poisonous, and then you can no longer smell it.',
        },
        {
          de: '1986 stieg aus dem Nyos-See in Kamerun plötzlich eine Wolke aus Kohlendioxid auf. Mindestens 1.700 Menschen in den Tälern ringsum erstickten. Seit 2001 lassen Rohre das Gas nach und nach aus dem See entweichen.',
          en: 'In 1986 a cloud of carbon dioxide suddenly rose from Lake Nyos in Cameroon. At least 1,700 people in the surrounding valleys suffocated. Since 2001, pipes have been letting the gas escape from the lake little by little.',
        },
        {
          de: 'Öffnungen, aus denen heißer Dampf und Gase strömen, heißen Fumarolen.',
          en: 'Openings from which hot steam and gases stream are called fumaroles.',
        },
      ],
    },
    {
      id: 'pyroclastic-flows',
      heading: {
        de: 'Glutlawinen: heiß und rasend schnell',
        en: 'Pyroclastic flows: hot and very fast',
      },
      intro: [
        {
          de: 'Eine Glutlawine ist ein Gemisch aus heißem Gas, Asche und Gestein, das den Hang hinabrast. Der Fachbegriff heißt pyroklastischer Strom. Sie entsteht zum Beispiel, wenn eine Aschesäule in sich zusammenfällt oder ein Lavadom abbricht.',
          en: 'A pyroclastic flow is a mixture of hot gas, ash and rock that races down the slope. It forms, for example, when an ash column collapses or a lava dome breaks off.',
        },
      ],
      graphic: WHAT_VOLCANOES_EJECT_GRAPHICS['pyroclastic-flow'],
      after: [
        {
          de: 'Glutlawinen sind mehrere Hundert Grad heiß und oft schneller als 80 Kilometer pro Stunde, manche viel schneller. Ist eine unterwegs, ist es zu spät zur Flucht. Schutz gibt es nur, wenn alle das Gebiet vorher verlassen haben.',
          en: 'Pyroclastic flows are several hundred degrees hot and often faster than 80 kilometres per hour, some much faster. Once one is on its way, it is too late to flee. The only protection is for everyone to have left the area beforehand.',
        },
        {
          de: 'Der dichte Strom am Boden folgt meist den Tälern. Die Wolke darüber kann aber auch über Hügel hinwegziehen.',
          en: 'The dense current along the ground mostly follows the valleys. But the cloud above it can also sweep over hills.',
        },
      ],
      curious: [
        {
          de: 'Glutlawinen können sogar ein Stück übers Meer laufen: Der dichte Teil versinkt, die leichtere, heiße Wolke gleitet über das Wasser. Das geschah 1883 am Krakatau.',
          en: 'Pyroclastic flows can even travel some way across the sea: the dense part sinks, while the lighter, hot cloud glides over the water. This happened at Krakatau in 1883.',
        },
      ],
    },
    {
      id: 'lahars',
      heading: { de: 'Lahare: Ströme aus Schlamm', en: 'Lahars: rivers of mud' },
      intro: [
        {
          de: 'Ein Lahar ist ein Strom aus Wasser und vulkanischem Gestein. Das Wort kommt aus Java in Indonesien. Er fließt wie nasser Beton und kann Felsblöcke, Bäume und Brücken mitreißen.',
          en: 'A lahar is a stream of water and volcanic rock. The word comes from Java in Indonesia. It flows like wet concrete and can sweep away boulders, trees and bridges.',
        },
      ],
      graphic: WHAT_VOLCANOES_EJECT_GRAPHICS.lahar,
      after: [
        {
          de: 'Das Wasser stammt von geschmolzenem Eis, aus einem Kratersee oder von starkem Regen, der lockere Asche mitnimmt. Darum können Lahare auch ohne Ausbruch entstehen, sogar noch Jahre danach.',
          en: 'The water comes from melted ice, from a crater lake or from heavy rain that carries loose ash along. That is why lahars can form without an eruption, even years afterwards.',
        },
        {
          de: 'Lahare folgen den Tälern und können noch Orte treffen, die viele Kilometer vom Vulkan entfernt liegen. Schon ein Hügel neben dem Fluss kann Leben retten.',
          en: 'Lahars follow the valleys and can still hit places many kilometres from the volcano. Even a hill beside the river can save lives.',
        },
      ],
      curious: [
        {
          de: 'Auf dem Weg ins Tal nimmt ein Lahar immer mehr Gestein, Erde und Wasser auf. So kann er auf mehr als das Zehnfache seiner anfänglichen Größe wachsen.',
          en: 'On its way down the valley a lahar picks up more and more rock, soil and water. In this way it can grow to more than ten times its initial size.',
        },
        {
          de: 'Bricht ein Vulkan unter einem Gletscher aus, kann das Schmelzwasser plötzlich als Flut hervorbrechen. In Island heißt das Gletscherlauf. Nimmt die Flut viel Asche und Gestein mit, wird sie zum Lahar.',
          en: 'If a volcano erupts beneath a glacier, the meltwater can suddenly burst out as a flood. In Iceland this is called a jökulhlaup. If the flood picks up a lot of ash and rock, it becomes a lahar.',
        },
      ],
    },
  ],
  examples: [
    {
      volcanoId: 'eyjafjallajokull',
      text: {
        de: 'Seine feine Asche legte 2010 den Flugverkehr in weiten Teilen Europas lahm.',
        en: 'Its fine ash brought air traffic to a halt across large parts of Europe in 2010.',
      },
    },
    {
      volcanoId: 'merapi',
      text: {
        de: 'An seinem Gipfel brechen immer wieder Teile von Lavadomen ab und rasen als Glutlawinen die Hänge hinab.',
        en: 'Parts of the lava domes at its summit break off again and again and race down the slopes as pyroclastic flows.',
      },
    },
    {
      volcanoId: 'pinatubo',
      text: {
        de: 'Noch Jahre nach dem Ausbruch von 1991 spülte Regen die Asche als Lahare ins Tiefland.',
        en: 'For years after the 1991 eruption, rain washed the ash into the lowlands as lahars.',
      },
    },
    {
      volcanoId: 'ruiz-nevado-del',
      text: {
        de: '1985 schmolz ein Ausbruch Eis am Gipfel. Lahare begruben die Stadt Armero.',
        en: 'In 1985 an eruption melted ice on the summit. Lahars buried the town of Armero.',
      },
    },
  ],
  sources: [
    literature('Be Geohazard Aware', 'U.S. National Park Service', 'https://www.nps.gov/subjects/volcanoes/be-geohazard-aware.htm'),
    literature('Volcanic Ash Fall – A “Hard Rain” of Abrasive Particles', 'USGS Fact Sheet 027-00', 'https://pubs.usgs.gov/fs/fs027-00/'),
    literature(
      'Lava flows destroy everything in their path',
      'USGS Volcano Hazards Program',
      'https://www.usgs.gov/programs/VHP/lava-flows-destroy-everything-their-path',
    ),
    literature(
      'Volcanic gases can be harmful to health, vegetation and infrastructure',
      'USGS Volcano Hazards Program',
      'https://www.usgs.gov/programs/VHP/volcanic-gases-can-be-harmful-health-vegetation-and-infrastructure',
    ),
    literature(
      'Pyroclastic flows move fast and destroy everything in their path',
      'USGS Volcano Hazards Program',
      'https://www.usgs.gov/natural-hazards/volcano-hazards/pyroclastic-flows-move-fast-and-destroy-everything-their-path',
    ),
    literature(
      'Lahars move rapidly down valleys like rivers of concrete',
      'USGS Volcano Hazards Program',
      'https://www.usgs.gov/programs/VHP/lahars-move-rapidly-down-valleys-rivers-concrete',
    ),
    WHAT_VOLCANOES_EJECT_IMAGE_SOURCE,
    OWN_ILLUSTRATIONS,
  ],
  lastChecked: '2026-12-27',
};
