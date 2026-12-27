import { HOW_VOLCANOES_ERUPT_GRAPHICS } from '../graphics/how-volcanoes-erupt-graphics';
import type { KnowledgeChapterContent } from '../knowledge-content';
import { HOW_VOLCANOES_ERUPT_IMAGE, HOW_VOLCANOES_ERUPT_IMAGE_SOURCE } from './how-volcanoes-erupt-image';
import { literature } from './literature';

/** Kapitel 4 „Wie ein Vulkan ausbricht“. Die Beschriftungen der Bilder stehen in `graphics/how-volcanoes-erupt-graphics.ts`. */
export const HOW_VOLCANOES_ERUPT: KnowledgeChapterContent = {
  image: HOW_VOLCANOES_ERUPT_IMAGE,
  lead: {
    de: 'Mal fließt Lava ruhig den Hang hinab, mal schießt Asche bis in die Stratosphäre. Woher kommt der Unterschied?',
    en: 'Sometimes lava flows calmly down the slope, sometimes ash shoots up into the stratosphere. What makes the difference?',
  },
  keyPoints: [
    { de: 'Gas im Magma treibt Ausbrüche an.', en: 'Gas in the magma drives eruptions.' },
    { de: 'Kann das Gas entweichen, fließt Lava. Bleibt es gefangen, knallt es.', en: 'If the gas can escape, lava flows. If it stays trapped, there is an explosion.' },
    { de: 'Ein Vulkan kann auf verschiedene Arten ausbrechen, sogar während eines einzigen Ausbruchs.', en: 'A volcano can erupt in different ways, even during a single eruption.' },
    { de: 'Der VEI misst die Größe eines Ausbruchs, nicht seine Gefahr.', en: 'The VEI measures the size of an eruption, not its danger.' },
  ],
  sections: [
    {
      id: 'magma-and-gas',
      heading: { de: 'Warum es fließt oder knallt', en: 'Why it flows or explodes' },
      intro: [
        {
          de: 'Magma ist geschmolzenes Gestein, in dem Gas gelöst ist, vor allem Wasserdampf. Tief unten hält der hohe Druck das Gas im Magma fest. Steigt das Magma auf, lässt der Druck nach, und es bilden sich Blasen. Das kennst du von einer Flasche Sprudel, die du schüttelst und dann öffnest.',
          en: 'Magma is molten rock with gas dissolved in it, above all water vapour. Deep down, the high pressure keeps the gas in the magma. When the magma rises, the pressure drops and bubbles form. You know this from a bottle of fizzy water that you shake and then open.',
        },
      ],
      graphic: HOW_VOLCANOES_ERUPT_GRAPHICS['magma-and-gas'],
      after: [
        {
          de: 'Was dann passiert, hängt davon ab, wie zäh das Magma ist. In dünnflüssigem Magma steigen die Blasen leicht auf und platzen an der Oberfläche. Das Gas entweicht, und die Lava fließt oder sprudelt heraus.',
          en: 'What happens next depends on how sticky the magma is. In runny magma the bubbles rise easily and burst at the surface. The gas escapes, and the lava flows or gushes out.',
        },
        {
          de: 'In zähem Magma stecken die Blasen fest, wie in kaltem Honig. Sie dehnen sich aus, und der Druck wächst. Schließlich zerreißt das Gas das Magma in winzige Stücke: Asche und Bims schießen in die Luft.',
          en: 'In sticky magma the bubbles are stuck, as in cold honey. They expand, and the pressure grows. In the end the gas tears the magma into tiny pieces: ash and pumice shoot into the air.',
        },
        {
          de: 'Zähigkeit allein reicht aber nicht. Hat zähes Magma sein Gas schon verloren, quillt es langsam heraus und bildet einen Lavadom.',
          en: 'But stickiness alone is not enough. If sticky magma has already lost its gas, it squeezes out slowly and forms a lava dome.',
        },
      ],
      curious: [
        {
          de: 'Wie zäh Magma ist, bestimmen vor allem zwei Dinge: Je mehr Kieselsäure es enthält und je kühler es ist, desto zäher ist es. Basalt ist heiß und dünnflüssig, Rhyolith kühler und sehr zäh.',
          en: 'Two things above all determine how sticky magma is: the more silica it contains and the cooler it is, the stickier it gets. Basalt is hot and runny, rhyolite is cooler and very sticky.',
        },
        {
          de: 'Bevor Magma ausbricht, sammelt es sich in Speichern unter dem Vulkan. Oft liegen mehrere davon in verschiedener Tiefe. Strömt frisches, heißes Magma nach, kann das einen Ausbruch auslösen.',
          en: 'Before magma erupts, it collects in reservoirs beneath the volcano. Often there are several at different depths. If fresh, hot magma flows in, this can trigger an eruption.',
        },
      ],
    },
    {
      id: 'eruption-types',
      heading: { de: 'Ausbruchsarten', en: 'Types of eruptions' },
      intro: [
        {
          de: 'Fachleute benennen Ausbrüche meist nach Vulkanen, an denen sie typisch sind. Hier sind vier wichtige Arten, von ruhig bis heftig.',
          en: 'Experts mostly name eruptions after volcanoes where they are typical. Here are four important types, from calm to violent.',
        },
      ],
      graphic: HOW_VOLCANOES_ERUPT_GRAPHICS['eruption-types'],
      after: [
        {
          de: 'Hawaiianisch: Dünnflüssige Lava sprudelt als Fontäne empor und fließt in Strömen davon.',
          en: 'Hawaiian: runny lava gushes up as a fountain and flows away in streams.',
        },
        {
          de: 'Strombolianisch: Große Gasblasen platzen im Schlot und schleudern glühende Fetzen hoch. Am Stromboli in Italien passiert das mehrmals pro Stunde.',
          en: 'Strombolian: large gas bubbles burst in the conduit and hurl up glowing lumps. At Stromboli in Italy this happens several times an hour.',
        },
        {
          de: 'Vulkanianisch: Ein Pfropfen aus zäher Lava verschließt den Schlot. Der Druck sprengt ihn weg, mit einem lauten Knall, Asche und Gesteinsbrocken. Der Name kommt von der Insel Vulcano.',
          en: 'Vulcanian: a plug of sticky lava blocks the conduit. The pressure blasts it away with a loud bang, ash and lumps of rock. The name comes from the island of Vulcano.',
        },
        {
          de: 'Plinianisch: Stundenlang schießt eine Säule aus Asche und Bims empor, oft höher als 20 Kilometer. Plinius der Jüngere beschrieb so den Ausbruch des Vesuvs, der Pompeji begrub.',
          en: 'Plinian: for hours a column of ash and pumice shoots up, often higher than 20 kilometres. Pliny the Younger described the eruption of Vesuvius that buried Pompeii in this way.',
        },
        {
          de: 'Die Übergänge sind fließend, und derselbe Vulkan kann mal so und mal so ausbrechen.',
          en: 'The types merge into one another, and the same volcano can erupt one way today and another way tomorrow.',
        },
      ],
      curious: [
        {
          de: 'In einem Lavasee steht flüssige Lava offen im Krater. Er bleibt nur bestehen, wenn ständig heißes Magma von unten nachkommt. Dauerhafte Lavaseen sind selten.',
          en: 'In a lava lake, liquid lava lies open in the crater. It only lasts if hot magma keeps coming up from below. Long-lasting lava lakes are rare.',
        },
        {
          de: 'Bei einem Dampfausbruch kommt gar keine frische Lava heraus. Wasser im Boden trifft auf heißes Gestein, verdampft schlagartig und sprengt den Boden auf. Solche Ausbrüche kommen oft fast ohne Vorwarnung.',
          en: 'In a steam-driven eruption no fresh lava comes out at all. Water in the ground meets hot rock, flashes to steam and blasts the ground open. Such eruptions often come with almost no warning.',
        },
        {
          de: 'Trifft das Magma selbst auf Wasser, etwa in einem See oder im flachen Meer, werden die Explosionen besonders heftig.',
          en: 'If the magma itself meets water, for example in a lake or a shallow sea, the explosions become especially violent.',
        },
      ],
    },
    {
      id: 'eruption-size',
      heading: { de: 'Wie stark ist ein Ausbruch?', en: 'How big is an eruption?' },
      intro: [
        {
          de: 'Um Ausbrüche zu vergleichen, nutzen Fachleute den Vulkanexplosivitätsindex, kurz VEI. Er reicht von 0 bis 8. Entscheidend ist vor allem, wie viel Asche, Bims und Gestein der Vulkan auswirft. Auch die Höhe der Aschesäule zählt.',
          en: 'To compare eruptions, experts use the Volcanic Explosivity Index, or VEI. It runs from 0 to 8. What matters most is how much ash, pumice and rock the volcano ejects. The height of the ash column counts too.',
        },
        {
          de: 'Ab Stufe 3 bedeutet jede Stufe etwa zehnmal so viel Material wie die davor. Wie gewaltig das ist, zeigen die Kugeln.',
          en: 'From step 3 upwards, each step means about ten times as much material as the one before. The spheres show how enormous this is.',
        },
      ],
      graphic: HOW_VOLCANOES_ERUPT_GRAPHICS['eruption-size'],
      after: [
        {
          de: 'Vulkane, die mindestens einmal Stufe 8 erreicht haben, nennt man Supervulkane.',
          en: 'Volcanoes that have reached step 8 at least once are called supervolcanoes.',
        },
        {
          de: 'Der VEI sagt aber nicht, wie gefährlich ein Ausbruch ist. Der Nevado del Ruiz in Kolumbien brach 1985 nur mit VEI 3 aus. Trotzdem starben mehr als 23.000 Menschen, weil Schlammströme die Stadt Armero begruben und weitere Orte trafen. Entscheidend ist auch, wer in der Nähe lebt und ob rechtzeitig gewarnt wird.',
          en: 'But the VEI does not say how dangerous an eruption is. Nevado del Ruiz in Colombia erupted with only VEI 3 in 1985. Even so, more than 23,000 people died because mudflows buried the town of Armero and hit other places. It also matters who lives nearby and whether people are warned in time.',
        },
      ],
      curious: [
        {
          de: 'Kleine Ausbrüche sind häufig, große selten. Ausbrüche mit VEI 7 gibt es im Schnitt nur ein- bis zweimal in tausend Jahren.',
          en: 'Small eruptions are common, large ones are rare. Eruptions of VEI 7 happen only once or twice in a thousand years on average.',
        },
        {
          de: 'Lava zählt beim VEI nicht mit. Ein Ausbruch kann also riesige Mengen Lava liefern und trotzdem eine niedrige Stufe haben, wie viele Ausbrüche auf Hawaii.',
          en: 'Lava does not count towards the VEI. So an eruption can produce huge amounts of lava and still have a low step, like many eruptions on Hawaii.',
        },
      ],
    },
  ],
  examples: [
    { volcanoId: 'kilauea', text: { de: 'Hier sprudelt und fließt dünnflüssige Lava, typisch hawaiianisch.', en: 'Runny lava gushes and flows here, typically Hawaiian.' } },
    { volcanoId: 'stromboli', text: { de: 'Seit Jahrhunderten schleudert er immer wieder Lavafetzen hoch.', en: 'It has been hurling up lumps of lava again and again for centuries.' } },
    { volcanoId: 'vesuvius', text: { de: 'Plinius der Jüngere beschrieb seinen Ausbruch im Jahr 79. Nach ihm heißt die plinianische Art.', en: 'Pliny the Younger described its eruption in the year 79. The Plinian type is named after him.' } },
    { volcanoId: 'tambora', text: { de: 'VEI 7: Sein Ausbruch 1815 veränderte das Wetter in weiten Teilen der Welt.', en: 'VEI 7: its eruption in 1815 changed the weather in large parts of the world.' } },
  ],
  sources: [
    literature('Volcanoes: Types of Volcanic Eruptions', 'Tilling, R. I., USGS', 'https://pubs.usgs.gov/gip/volc/eruptions.html'),
    literature('Eruption Classifications', 'U.S. National Park Service', 'https://www.nps.gov/subjects/volcanoes/eruption-classifications.htm'),
    literature('Hawaiian Eruptions', 'U.S. National Park Service', 'https://www.nps.gov/articles/000/hawaiian-style-eruptions.htm'),
    literature('Strombolian Eruptions', 'U.S. National Park Service', 'https://www.nps.gov/articles/000/strombolian-eruptions.htm'),
    literature('Vulcanian Eruptions', 'U.S. National Park Service', 'https://www.nps.gov/articles/000/vulcanian-eruptions.htm'),
    literature('Volcanic Explosivity Index', 'U.S. National Park Service', 'https://www.nps.gov/subjects/volcanoes/volcanic-explosivity-index.htm'),
    literature(
      'The Volcanic Explosivity Index (VEI): An estimate of explosive magnitude for historical volcanism',
      'Newhall, C. G. & Self, S., Journal of Geophysical Research 87, 1982',
      'https://doi.org/10.1029/JC087iC02p01231',
    ),
    literature('Nevado del Ruiz', 'Global Volcanism Program, Smithsonian Institution', 'https://volcano.si.edu/volcano.cfm?vn=351020'),
    literature('Plinian Eruptions', 'U.S. National Park Service', 'https://www.nps.gov/articles/000/plinian-eruptions.htm'),
    literature('Phreatic Eruptions', 'U.S. National Park Service', 'https://www.nps.gov/articles/000/phreatic-eruptions.htm'),
    literature(
      'Anticipating future Volcanic Explosivity Index (VEI) 7 eruptions and their chilling impacts',
      'Newhall, C., Self, S. & Robock, A., Geosphere 14 (2), 2018',
      'https://doi.org/10.1130/GES01513.1',
    ),
    literature(
      'New Zealand supereruption provides time marker for the Last Glacial Maximum in Antarctica',
      'Dunbar, N. W. et al., Scientific Reports 7, 2017',
      'https://doi.org/10.1038/s41598-017-11758-0',
    ),
    HOW_VOLCANOES_ERUPT_IMAGE_SOURCE,
    {
      title: { de: 'Grafiken des Kapitels', en: 'Graphics of this chapter' },
      publisher: { de: 'Eigene Illustrationen, Inside Earth', en: 'Own illustrations, Inside Earth' },
      role: 'illustration',
    },
  ],
  lastChecked: '2026-12-27',
};
