import type { GlossaryEntry } from './glossary-entry';

/**
 * Fachbegriffe der Anwendung, nach Kennung geordnet; die Glossarseite sortiert nach der eingestellten Sprache. Mehrdeutige
 * Alltagswörter („Platte“, „Schild“, „Mantel“, „Kern“, „Bombe“) stehen bewusst nicht als Form in der Liste.
 */
export const GLOSSARY: readonly GlossaryEntry[] = [
  {
    id: 'andesite',
    name: { de: 'Andesit', en: 'Andesite' },
    text: {
      de: 'Graues Vulkangestein mit mittlerem Gehalt an Kieselsäure, benannt nach den Anden.',
      en: 'Grey volcanic rock with a medium silica content, named after the Andes.',
    },
    forms: { de: [], en: [] },
  },
  {
    id: 'ash-column',
    name: { de: 'Aschesäule', en: 'Ash column' },
    text: {
      de: 'Hohe Säule aus heißer Asche und Gas, die bei einem explosiven Ausbruch über dem Krater aufsteigt.',
      en: 'Tall column of hot ash and gas that rises above the crater during an explosive eruption.',
    },
    forms: {
      de: ['Aschesäulen', 'Eruptionssäule', 'Eruptionssäulen'],
      en: ['ash columns', 'eruption column', 'eruption columns'],
    },
    article: { chapter: 'how-volcanoes-erupt', section: 'eruption-types' },
  },
  {
    id: 'basalt',
    name: { de: 'Basalt', en: 'Basalt' },
    text: {
      de: 'Dunkles Vulkangestein aus dünnflüssiger Lava, aus dem auch der größte Teil des Meeresbodens besteht.',
      en: 'Dark volcanic rock from runny lava, which also makes up most of the ocean floor.',
    },
    forms: { de: ['Basalts', 'Basalte', 'Basalten'], en: ['basalts'] },
    article: { chapter: 'volcano-types', section: 'shield' },
  },
  {
    id: 'caldera',
    name: { de: 'Caldera', en: 'Caldera' },
    text: {
      de: 'Großer Kessel, der entsteht, wenn die Decke über einer entleerten Magmakammer einstürzt.',
      en: 'Large basin that forms when the roof above an emptied magma chamber collapses.',
    },
    forms: { de: ['Calderen', 'Calderas'], en: ['calderas'] },
    article: { chapter: 'volcano-types', section: 'caldera' },
  },
  {
    id: 'carbon-dioxide',
    name: { de: 'Kohlendioxid', en: 'Carbon dioxide' },
    text: {
      de: 'Unsichtbares Gas ohne Geruch, das schwerer ist als Luft und sich in Senken sammeln kann.',
      en: 'Invisible gas without a smell that is heavier than air and can collect in hollows.',
    },
    forms: { de: ['Kohlendioxids'], en: [] },
    article: { chapter: 'what-volcanoes-eject', section: 'gases' },
  },
  {
    id: 'cinder-cone',
    name: { de: 'Schlackenkegel', en: 'Cinder cone' },
    text: {
      de: 'Kleiner, steiler Vulkan aus lockeren Lavabrocken, die sich rund um den Schlot auftürmen.',
      en: 'Small, steep volcano made of loose lumps of lava that pile up around the opening.',
    },
    forms: {
      de: ['Schlackenkegels', 'Schlackenkegeln'],
      en: ['cinder cones', 'scoria cone', 'scoria cones'],
    },
    article: { chapter: 'volcano-types', section: 'cones-and-domes' },
  },
  {
    id: 'conduit',
    name: { de: 'Schlot', en: 'Conduit' },
    text: {
      de: 'Röhre oder Spalte im Vulkan, durch die das Magma zur Oberfläche aufsteigt.',
      en: 'Pipe or crack inside the volcano through which magma rises to the surface.',
    },
    forms: { de: ['Schlots', 'Schlotes', 'Schlote', 'Schloten'], en: ['conduits'] },
    article: { chapter: 'inside-the-earth', section: 'magma-and-lava' },
  },
  {
    id: 'crater',
    name: { de: 'Krater', en: 'Crater' },
    text: {
      de: 'Trichterförmige Öffnung, die ein Ausbruch über dem Schlot hinterlässt.',
      en: 'Funnel-shaped opening that an eruption leaves behind above the conduit.',
    },
    forms: { de: ['Kraters', 'Kratern'], en: ['craters'] },
  },
  {
    id: 'crater-lake',
    name: { de: 'Kratersee', en: 'Crater lake' },
    text: {
      de: 'See, der sich im Krater eines Vulkans gebildet hat.',
      en: 'Lake that has formed in the crater of a volcano.',
    },
    forms: { de: ['Kratersees', 'Kraterseen'], en: ['crater lakes'] },
  },
  {
    id: 'cryovolcanism',
    name: { de: 'Kryovulkanismus', en: 'Cryovolcanism' },
    text: {
      de: 'Vulkanismus auf eisigen Himmelskörpern, bei dem Wasser, Dampf und Eis statt Lava austreten.',
      en: 'Volcanism on icy worlds where water, vapour and ice come out instead of lava.',
    },
    forms: { de: [], en: [] },
    article: { chapter: 'volcanoes-and-us', section: 'other-worlds' },
  },
  {
    id: 'dormant',
    name: { de: 'Ruhender Vulkan', en: 'Dormant volcano' },
    text: {
      de: 'Vulkan, der gerade nicht ausbricht, aber wieder ausbrechen könnte.',
      en: 'Volcano that is not erupting now but could erupt again.',
    },
    forms: {
      de: ['ruhender Vulkan', 'ruhende Vulkane', 'ruhenden Vulkan', 'ruhenden Vulkane', 'ruhenden Vulkanen'],
      en: ['dormant volcanoes', 'dormant'],
    },
    article: { chapter: 'hazards', section: 'forecasting' },
  },
  {
    id: 'earth-core',
    name: { de: 'Erdkern', en: 'Earth’s core' },
    text: {
      de: 'Heißes Inneres der Erde aus Metall, innen fest und außen flüssig.',
      en: 'Hot centre of the Earth made of metal, solid inside and liquid outside.',
    },
    forms: { de: ['Erdkerns', 'Erdkerne'], en: ['Earth’s core'] },
    article: { chapter: 'inside-the-earth', section: 'layers' },
  },
  {
    id: 'earth-crust',
    name: { de: 'Erdkruste', en: 'Earth’s crust' },
    text: {
      de: 'Dünne, feste äußere Schale der Erde, auf der wir leben.',
      en: 'Thin, solid outer layer of the Earth on which we live.',
    },
    forms: { de: [], en: ['Earth’s crust'] },
    article: { chapter: 'inside-the-earth', section: 'layers' },
  },
  {
    id: 'earth-mantle',
    name: { de: 'Erdmantel', en: 'Earth’s mantle' },
    text: {
      de: 'Dicke Schale aus heißem, überwiegend festem Gestein zwischen Erdkruste und Erdkern.',
      en: 'Thick layer of hot, mostly solid rock between the Earth’s crust and the Earth’s core.',
    },
    forms: { de: ['Erdmantels'], en: ['Earth’s mantle'] },
    article: { chapter: 'inside-the-earth', section: 'layers' },
  },
  {
    id: 'extinct',
    name: { de: 'Erloschener Vulkan', en: 'Extinct volcano' },
    text: {
      de: 'Vulkan, bei dem Fachleute keinen Ausbruch mehr erwarten.',
      en: 'Volcano that experts no longer expect to erupt.',
    },
    forms: {
      de: ['erloschener Vulkan', 'erloschene Vulkane', 'erloschenen Vulkan', 'erloschenen Vulkane', 'erloschenen Vulkanen'],
      en: ['extinct volcanoes', 'extinct'],
    },
    article: { chapter: 'hazards', section: 'forecasting' },
  },
  {
    id: 'fissure-volcano',
    name: { de: 'Spaltenvulkan', en: 'Fissure volcano' },
    text: {
      de: 'Vulkan oder Ausbruch, bei dem die Lava aus langen Rissen im Boden austritt statt aus einem Gipfelkrater.',
      en: 'Volcano or eruption where lava comes out of long cracks in the ground instead of a summit crater.',
    },
    forms: {
      de: [
        'Spaltenvulkans',
        'Spaltenvulkane',
        'Spaltenvulkanen',
        'Spaltenausbruch',
        'Spaltenausbrüche',
        'Spaltenausbrüchen',
        'Spalteneruption',
        'Spalteneruptionen',
      ],
      en: ['fissure volcanoes', 'fissure eruption', 'fissure eruptions'],
    },
    article: { chapter: 'volcano-types', section: 'fissures' },
  },
  {
    id: 'flank-collapse',
    name: { de: 'Flankenkollaps', en: 'Flank collapse' },
    text: {
      de: 'Abrutschen einer ganzen Bergseite eines Vulkans, das auch eine Flutwelle auslösen kann.',
      en: 'Sliding away of a whole side of a volcano, which can also trigger a huge wave.',
    },
    forms: { de: [], en: ['flank collapses'] },
    article: { chapter: 'hazards', section: 'reach' },
  },
  {
    id: 'fumarole',
    name: { de: 'Fumarole', en: 'Fumarole' },
    text: {
      de: 'Stelle am Vulkan, an der heißer Dampf und Gase aus dem Boden strömen.',
      en: 'Place on a volcano where hot steam and gases stream out of the ground.',
    },
    forms: { de: ['Fumarolen'], en: ['fumaroles'] },
    article: { chapter: 'what-volcanoes-eject', section: 'gases' },
  },
  {
    id: 'geothermal-energy',
    name: { de: 'Erdwärme', en: 'Geothermal energy' },
    text: {
      de: 'Hitze aus der Tiefe der Erde, mit der man Strom erzeugen und Häuser heizen kann.',
      en: 'Heat from deep within the Earth that can be used to generate electricity and heat homes.',
    },
    forms: { de: ['Geothermie'], en: [] },
    article: { chapter: 'volcanoes-and-us', section: 'energy' },
  },
  {
    id: 'geyser',
    name: { de: 'Geysir', en: 'Geyser' },
    text: {
      de: 'Heiße Quelle, die immer wieder Wasser und Dampf in die Luft schießt.',
      en: 'Hot spring that shoots water and steam into the air again and again.',
    },
    forms: { de: ['Geysirs', 'Geysire', 'Geysiren'], en: ['geysers'] },
  },
  {
    id: 'hawaiian-eruption',
    name: { de: 'Hawaiianischer Ausbruch', en: 'Hawaiian eruption' },
    text: {
      de: 'Ruhige Ausbruchsart, bei der dünnflüssige Lava als Fontäne sprudelt und in Strömen abfließt.',
      en: 'Calm type of eruption in which runny lava gushes up as a fountain and flows away in streams.',
    },
    forms: {
      de: ['hawaiianischer Ausbruch', 'hawaiianische Ausbrüche', 'hawaiianischen Ausbrüche', 'hawaiianischen Ausbrüchen'],
      en: ['Hawaiian eruption', 'Hawaiian eruptions'],
    },
    article: { chapter: 'how-volcanoes-erupt', section: 'eruption-types' },
  },
  {
    id: 'hotspot',
    name: { de: 'Hotspot', en: 'Hotspot' },
    text: {
      de: 'Stelle, an der besonders heißes Gestein aus der Tiefe aufsteigt und Vulkane auch mitten auf einer Platte entstehen lässt.',
      en: 'Place where unusually hot rock rises from the depths and creates volcanoes even in the middle of a plate.',
    },
    forms: { de: ['Hotspots'], en: ['hotspots'] },
    article: { chapter: 'how-volcanoes-form', section: 'hotspots' },
  },
  {
    id: 'hydrogen-sulphide',
    name: { de: 'Schwefelwasserstoff', en: 'Hydrogen sulphide' },
    text: {
      de: 'Giftiges Gas, das nach faulen Eiern riecht.',
      en: 'Poisonous gas that smells of rotten eggs.',
    },
    forms: { de: [], en: [] },
    article: { chapter: 'what-volcanoes-eject', section: 'gases' },
  },
  {
    id: 'ignimbrite',
    name: { de: 'Ignimbrit', en: 'Ignimbrite' },
    text: {
      de: 'Gestein aus den Ablagerungen einer großen Glutlawine.',
      en: 'Rock made of the deposits of a large pyroclastic flow.',
    },
    forms: { de: ['Ignimbrits', 'Ignimbrite'], en: ['ignimbrites'] },
  },
  {
    id: 'lahar',
    name: { de: 'Lahar', en: 'Lahar' },
    text: {
      de: 'Schlammstrom aus Wasser und vulkanischem Gestein, der den Tälern folgt.',
      en: 'Mudflow of water and volcanic rock that follows the valleys.',
    },
    forms: {
      de: ['Lahars', 'Lahare', 'Laharen', 'Schlammstrom', 'Schlammstroms', 'Schlammströme', 'Schlammströmen'],
      en: ['lahars', 'mudflow', 'mudflows'],
    },
    article: { chapter: 'what-volcanoes-eject', section: 'lahars' },
  },
  {
    id: 'lapilli',
    name: { de: 'Lapilli', en: 'Lapilli' },
    text: {
      de: 'Vulkanische Steinchen zwischen 2 und 64 Millimeter Größe, die ein Ausbruch durch die Luft schleudert.',
      en: 'Small volcanic stones between 2 and 64 millimetres in size that an eruption hurls through the air.',
    },
    forms: { de: [], en: [] },
    article: { chapter: 'what-volcanoes-eject', section: 'lava-and-ash' },
  },
  {
    id: 'lava',
    name: { de: 'Lava', en: 'Lava' },
    text: {
      de: 'Geschmolzenes Gestein, das die Erdoberfläche erreicht hat, und das Gestein, zu dem es erstarrt.',
      en: 'Molten rock that has reached the Earth’s surface, and the rock it hardens into.',
    },
    forms: { de: ['Laven'], en: ['lavas'] },
    article: { chapter: 'inside-the-earth', section: 'magma-and-lava' },
  },
  {
    id: 'lava-bomb',
    name: { de: 'Vulkanbombe', en: 'Volcanic bomb' },
    text: {
      de: 'Lavafetzen von mehr als 64 Millimeter Größe, der im Flug erstarrt.',
      en: 'Lump of lava more than 64 millimetres in size that hardens in flight.',
    },
    forms: {
      de: ['Vulkanbomben', 'Lavabombe', 'Lavabomben'],
      en: ['volcanic bombs', 'lava bomb', 'lava bombs'],
    },
    article: { chapter: 'what-volcanoes-eject', section: 'lava-and-ash' },
  },
  {
    id: 'lava-dome',
    name: { de: 'Lavadom', en: 'Lava dome' },
    text: {
      de: 'Steile Kuppe aus sehr zäher Lava, die sich direkt über dem Schlot auftürmt.',
      en: 'Steep mound of very sticky lava that piles up right above the conduit.',
    },
    forms: {
      de: ['Lavadoms', 'Lavadome', 'Lavadomen', 'Lavakuppe', 'Lavakuppen'],
      en: ['lava domes'],
    },
    article: { chapter: 'volcano-types', section: 'cones-and-domes' },
  },
  {
    id: 'lava-fountain',
    name: { de: 'Lavafontäne', en: 'Lava fountain' },
    text: {
      de: 'Strahl aus glühender Lava, den Gasblasen in die Höhe treiben.',
      en: 'Jet of glowing lava driven upwards by gas bubbles.',
    },
    forms: { de: ['Lavafontänen'], en: ['lava fountains'] },
    article: { chapter: 'how-volcanoes-erupt', section: 'eruption-types' },
  },
  {
    id: 'lava-lake',
    name: { de: 'Lavasee', en: 'Lava lake' },
    text: {
      de: 'See aus flüssiger Lava, der längere Zeit offen in einem Krater steht.',
      en: 'Lake of liquid lava that lies open in a crater for some time.',
    },
    forms: { de: ['Lavasees', 'Lavaseen'], en: ['lava lakes'] },
    article: { chapter: 'how-volcanoes-erupt', section: 'eruption-types' },
  },
  {
    id: 'lava-tube',
    name: { de: 'Lavaröhre', en: 'Lava tube' },
    text: {
      de: 'Tunnel unter einer erstarrten Kruste, durch den Lava weit fließen kann und dabei kaum abkühlt.',
      en: 'Tunnel beneath a hardened crust through which lava can flow a long way while hardly cooling.',
    },
    forms: { de: ['Lavaröhren', 'Lavatunnel', 'Lavatunneln'], en: ['lava tubes'] },
    article: { chapter: 'volcano-types', section: 'shield' },
  },
  {
    id: 'maar',
    name: { de: 'Maar', en: 'Maar' },
    text: {
      de: 'Rundes Becken, das eine Explosion aus dem Boden gesprengt hat, als aufsteigendes Magma auf Wasser traf.',
      en: 'Round basin blasted out of the ground by an explosion when rising magma met water.',
    },
    forms: { de: ['Maars', 'Maare', 'Maaren'], en: ['maars'] },
  },
  {
    id: 'magma',
    name: { de: 'Magma', en: 'Magma' },
    text: {
      de: 'Geschmolzenes, gashaltiges Gestein unter der Erdoberfläche.',
      en: 'Molten rock containing gas beneath the Earth’s surface.',
    },
    forms: { de: ['Magmas'], en: ['magmas'] },
    article: { chapter: 'inside-the-earth', section: 'magma-and-lava' },
  },
  {
    id: 'magma-chamber',
    name: { de: 'Magmakammer', en: 'Magma chamber' },
    text: {
      de: 'Bereich unter einem Vulkan, in dem sich Magma sammelt.',
      en: 'Area beneath a volcano where magma collects.',
    },
    forms: { de: ['Magmakammern'], en: ['magma chambers'] },
    article: { chapter: 'inside-the-earth', section: 'magma-and-lava' },
  },
  {
    id: 'mid-ocean-ridge',
    name: { de: 'Mittelozeanischer Rücken', en: 'Mid-ocean ridge' },
    text: {
      de: 'Langes Gebirge am Meeresboden, an dem Platten auseinanderdriften und neuer Meeresboden entsteht.',
      en: 'Long mountain range on the ocean floor where plates drift apart and new ocean floor forms.',
    },
    forms: {
      de: ['mittelozeanischer Rücken', 'mittelozeanische Rücken', 'mittelozeanischen Rücken'],
      en: ['mid-ocean ridges'],
    },
    article: { chapter: 'how-volcanoes-form', section: 'plates-apart' },
  },
  {
    id: 'obsidian',
    name: { de: 'Obsidian', en: 'Obsidian' },
    text: {
      de: 'Dunkles, glänzendes Glas aus schnell erstarrter Lava.',
      en: 'Dark, shiny glass made of lava that hardened quickly.',
    },
    forms: { de: ['Obsidians'], en: [] },
  },
  {
    id: 'pillow-lava',
    name: { de: 'Kissenlava', en: 'Pillow lava' },
    text: {
      de: 'Lava, die unter Wasser zu runden, kissenförmigen Klumpen erstarrt ist.',
      en: 'Lava that has hardened under water into round, pillow-shaped lumps.',
    },
    forms: { de: ['Kissenlaven'], en: [] },
    article: { chapter: 'volcano-types', section: 'submarine' },
  },
  {
    id: 'plate-boundary',
    name: { de: 'Plattengrenze', en: 'Plate boundary' },
    text: {
      de: 'Grenze zwischen zwei tektonischen Platten, an der sie sich voneinander weg, aufeinander zu oder aneinander vorbei bewegen.',
      en: 'Border between two tectonic plates, where they move apart, towards each other or past each other.',
    },
    forms: { de: ['Plattengrenzen'], en: ['plate boundaries'] },
    article: { chapter: 'how-volcanoes-form', section: 'plate-tectonics' },
  },
  {
    id: 'plate-tectonics',
    name: { de: 'Plattentektonik', en: 'Plate tectonics' },
    text: {
      de: 'Lehre davon, wie sich die großen Platten der Erde bewegen und dabei Gebirge, Erdbeben und Vulkane entstehen.',
      en: 'Theory of how the Earth’s great plates move and thereby create mountains, earthquakes and volcanoes.',
    },
    forms: { de: [], en: [] },
    article: { chapter: 'how-volcanoes-form', section: 'plate-tectonics' },
  },
  {
    id: 'plinian-eruption',
    name: { de: 'Plinianischer Ausbruch', en: 'Plinian eruption' },
    text: {
      de: 'Sehr heftige Ausbruchsart, bei der stundenlang eine riesige Aschesäule aufsteigt.',
      en: 'Very violent type of eruption in which a huge ash column rises for hours.',
    },
    forms: {
      de: [
        'plinianischer Ausbruch',
        'plinianische Ausbrüche',
        'plinianischen Ausbruch',
        'plinianischen Ausbrüche',
        'plinianischen Ausbrüchen',
        'plinianischen Ausbruchs',
      ],
      en: ['Plinian eruption', 'Plinian eruptions'],
    },
    article: { chapter: 'how-volcanoes-erupt', section: 'eruption-types' },
  },
  {
    id: 'pumice',
    name: { de: 'Bims', en: 'Pumice' },
    text: {
      de: 'Aufgeschäumtes Vulkangestein, das wegen seiner vielen Gasblasen oft auf Wasser schwimmt.',
      en: 'Frothy volcanic rock that often floats on water because of its many gas bubbles.',
    },
    forms: { de: ['Bimsstein', 'Bimssteine', 'Bimssteinen'], en: [] },
    article: { chapter: 'what-volcanoes-eject', section: 'lava-and-ash' },
  },
  {
    id: 'pyroclastic-flow',
    name: { de: 'Glutlawine', en: 'Pyroclastic flow' },
    text: {
      de: 'Heiße Lawine aus Gas, Asche und Gestein, die schneller ins Tal rast, als ein Mensch fliehen kann.',
      en: 'Hot avalanche of gas, ash and rock that races downhill faster than anyone can flee.',
    },
    forms: {
      de: [
        'Glutlawinen',
        'Glutwolke',
        'glühende Lawine',
        'Glühende Lawinen',
        'glühende Lawinen',
        'glühenden Lawinen',
        'glühender Lawinen',
        'Glutwolken',
        'pyroklastischer Strom',
        'pyroklastische Ströme',
        'pyroklastischen Strom',
        'pyroklastischen Ströme',
        'pyroklastischen Strömen',
      ],
      en: [
        'glowing avalanche',
        'glowing avalanches',
        'glowing cloud',
        'glowing clouds',
        'pyroclastic flows',
        'pyroclastic density current',
        'pyroclastic density currents',
      ],
    },
    article: { chapter: 'what-volcanoes-eject', section: 'pyroclastic-flows' },
  },
  {
    id: 'radioactive-decay',
    name: { de: 'Radioaktiver Zerfall', en: 'Radioactive decay' },
    text: {
      de: 'Vorgang, bei dem sich instabile Atome umwandeln und dabei Wärme abgeben.',
      en: 'Process in which unstable atoms change and give off heat.',
    },
    forms: { de: ['radioaktiver Zerfall', 'radioaktiven Zerfall', 'radioaktivem Zerfall'], en: [] },
    article: { chapter: 'inside-the-earth', section: 'heat' },
  },
  {
    id: 'rhyolite',
    name: { de: 'Rhyolith', en: 'Rhyolite' },
    text: {
      de: 'Helles Vulkangestein aus sehr zäher Lava mit viel Kieselsäure.',
      en: 'Light-coloured volcanic rock from very sticky lava with a lot of silica.',
    },
    forms: { de: ['Rhyoliths', 'Rhyolithe'], en: ['rhyolites'] },
  },
  {
    id: 'ring-of-fire',
    name: { de: 'Pazifischer Feuerring', en: 'Ring of Fire' },
    text: {
      de: 'Kette von Vulkanen und Erdbebengebieten rund um den Pazifik.',
      en: 'Chain of volcanoes and earthquake zones around the Pacific.',
    },
    forms: {
      de: ['Pazifischen Feuerring', 'Pazifischen Feuerrings', 'Feuerring', 'Feuerrings'],
      en: ['Ring of Fire', 'Pacific Ring of Fire'],
    },
    article: { chapter: 'how-volcanoes-form', section: 'subduction' },
  },
  {
    id: 'seismometer',
    name: { de: 'Seismometer', en: 'Seismometer' },
    text: {
      de: 'Messgerät, das selbst winzige Erschütterungen des Bodens aufzeichnet.',
      en: 'Device that records even tiny vibrations of the ground.',
    },
    forms: { de: ['Seismometers', 'Seismometern'], en: ['seismometers'] },
    article: { chapter: 'hazards', section: 'monitoring' },
  },
  {
    id: 'shield-volcano',
    name: { de: 'Schildvulkan', en: 'Shield volcano' },
    text: {
      de: 'Breiter, flacher Vulkan, den viele Ströme dünnflüssiger Lava aufgebaut haben.',
      en: 'Wide, flat volcano built up by many flows of runny lava.',
    },
    forms: { de: ['Schildvulkans', 'Schildvulkane', 'Schildvulkanen'], en: ['shield volcanoes'] },
    article: { chapter: 'volcano-types', section: 'shield' },
  },
  {
    id: 'silica',
    name: { de: 'Kieselsäure', en: 'Silica' },
    text: {
      de: 'Stoff aus Silizium und Sauerstoff, der Magma umso zäher macht, je mehr davon darin steckt.',
      en: 'Substance made of silicon and oxygen that makes magma stickier the more of it there is.',
    },
    forms: { de: [], en: [] },
    article: { chapter: 'how-volcanoes-erupt', section: 'magma-and-gas' },
  },
  {
    id: 'steam-eruption',
    name: { de: 'Dampfausbruch', en: 'Steam-driven eruption' },
    text: {
      de: 'Ausbruch, bei dem Wasser im heißen Boden schlagartig verdampft und Gestein wegsprengt, aber kein frisches Magma austritt.',
      en: 'Eruption in which water in hot ground suddenly turns to steam and blasts away rock, but no fresh magma comes out.',
    },
    forms: {
      de: [
        'Dampfausbruchs',
        'Dampfausbrüche',
        'Dampfausbrüchen',
        'Dampfexplosion',
        'Dampfexplosionen',
        'phreatischer Ausbruch',
        'phreatische Ausbrüche',
      ],
      en: ['steam-driven eruptions', 'steam explosion', 'steam explosions', 'phreatic eruption', 'phreatic eruptions'],
    },
    article: { chapter: 'how-volcanoes-erupt', section: 'eruption-types' },
  },
  {
    id: 'stratosphere',
    name: { de: 'Stratosphäre', en: 'Stratosphere' },
    text: {
      de: 'Luftschicht über unserem Wetter, etwa zwischen 10 und 50 Kilometer Höhe.',
      en: 'Layer of air above our weather, roughly between 10 and 50 kilometres up.',
    },
    forms: { de: [], en: [] },
    article: { chapter: 'volcanoes-and-us', section: 'climate' },
  },
  {
    id: 'stratovolcano',
    name: { de: 'Schichtvulkan', en: 'Stratovolcano' },
    text: {
      de: 'Hoher, steiler Vulkan aus Schichten von Lava, Asche und Gestein.',
      en: 'Tall, steep volcano made of layers of lava, ash and rock.',
    },
    forms: {
      de: ['Schichtvulkans', 'Schichtvulkane', 'Schichtvulkanen', 'Stratovulkan', 'Stratovulkane'],
      en: ['stratovolcanoes'],
    },
    article: { chapter: 'volcano-types', section: 'stratovolcano' },
  },
  {
    id: 'strombolian-eruption',
    name: { de: 'Strombolianischer Ausbruch', en: 'Strombolian eruption' },
    text: {
      de: 'Ausbruchsart, bei der platzende Gasblasen immer wieder glühende Lavafetzen hochschleudern.',
      en: 'Type of eruption in which bursting gas bubbles hurl up glowing lumps of lava again and again.',
    },
    forms: {
      de: [
        'strombolianischer Ausbruch',
        'strombolianische Ausbrüche',
        'strombolianischen Ausbruch',
        'strombolianischen Ausbrüche',
        'strombolianischen Ausbrüchen',
      ],
      en: ['Strombolian eruption', 'Strombolian eruptions'],
    },
    article: { chapter: 'how-volcanoes-erupt', section: 'eruption-types' },
  },
  {
    id: 'subduction',
    name: { de: 'Subduktion', en: 'Subduction' },
    text: {
      de: 'Abtauchen einer tektonischen Platte unter eine andere; der Ort, an dem das geschieht, heißt Subduktionszone.',
      en: 'Sinking of one tectonic plate beneath another; the place where this happens is called a subduction zone.',
    },
    forms: {
      de: ['Subduktionszone', 'Subduktionszonen'],
      en: ['subduction zone', 'subduction zones'],
    },
    article: { chapter: 'how-volcanoes-form', section: 'subduction' },
  },
  {
    id: 'submarine-volcano',
    name: { de: 'Unterwasservulkan', en: 'Submarine volcano' },
    text: {
      de: 'Vulkan, dessen Gipfel unter der Meeresoberfläche liegt.',
      en: 'Volcano whose summit lies below the surface of the sea.',
    },
    forms: {
      de: [
        'Unterwasservulkans',
        'Unterwasservulkane',
        'Unterwasservulkanen',
        'Unterseevulkan',
        'Unterseevulkans',
        'Unterseevulkane',
        'Unterseevulkanen',
      ],
      en: ['underwater volcano', 'underwater volcanoes', 'submarine volcanoes'],
    },
    article: { chapter: 'volcano-types', section: 'submarine' },
  },
  {
    id: 'sulphur-dioxide',
    name: { de: 'Schwefeldioxid', en: 'Sulphur dioxide' },
    text: {
      de: 'Stechend riechendes Gas, das die Atemwege reizt und in großer Höhe das Klima abkühlen kann.',
      en: 'Pungent gas that irritates the airways and can cool the climate when it gets high enough.',
    },
    forms: { de: ['Schwefeldioxids'], en: [] },
    article: { chapter: 'what-volcanoes-eject', section: 'gases' },
  },
  {
    id: 'supervolcano',
    name: { de: 'Supervulkan', en: 'Supervolcano' },
    text: {
      de: 'Vulkan, der mindestens einmal mit der höchsten Stufe 8 des VEI ausgebrochen ist.',
      en: 'Volcano that has erupted at least once with the highest step, 8, of the VEI.',
    },
    forms: { de: ['Supervulkans', 'Supervulkane', 'Supervulkanen'], en: ['supervolcanoes'] },
    article: { chapter: 'volcano-types', section: 'caldera' },
  },
  {
    id: 'tectonic-plate',
    name: { de: 'Tektonische Platte', en: 'Tectonic plate' },
    text: {
      de: 'Eines der großen Stücke, in die die feste äußere Hülle der Erde zerbrochen ist.',
      en: 'One of the large pieces into which the Earth’s solid outer shell is broken.',
    },
    forms: {
      de: [
        'tektonische Platte',
        'tektonischen Platte',
        'tektonische Platten',
        'tektonischen Platten',
        'tektonischer Platten',
        'Tektonische Platten',
        'Erdplatte',
        'Erdplatten',
      ],
      en: ['tectonic plates'],
    },
    article: { chapter: 'how-volcanoes-form', section: 'plate-tectonics' },
  },
  {
    id: 'tephra',
    name: { de: 'Tephra', en: 'Tephra' },
    text: {
      de: 'Sammelname für alles, was ein Vulkan durch die Luft schleudert, von Asche bis zu Bomben.',
      en: 'Collective name for everything a volcano hurls through the air, from ash to bombs.',
    },
    forms: { de: [], en: [] },
    article: { chapter: 'what-volcanoes-eject', section: 'lava-and-ash' },
  },
  {
    id: 'tsunami',
    name: { de: 'Tsunami', en: 'Tsunami' },
    text: {
      de: 'Lange, schnelle Meereswelle, die ein Seebeben, ein Vulkan oder ein Bergsturz auslösen kann.',
      en: 'Long, fast ocean wave that can be triggered by an undersea earthquake, a volcano or a landslide.',
    },
    forms: { de: ['Tsunamis'], en: ['tsunamis'] },
    article: { chapter: 'hazards', section: 'reach' },
  },
  {
    id: 'vei',
    name: { de: 'Vulkanexplosivitätsindex (VEI)', en: 'Volcanic Explosivity Index (VEI)' },
    text: {
      de: 'Skala von 0 bis 8, die angibt, wie groß ein explosiver Ausbruch war.',
      en: 'Scale from 0 to 8 that shows how big an explosive eruption was.',
    },
    forms: { de: ['Vulkanexplosivitätsindex', 'VEI'], en: ['Volcanic Explosivity Index', 'VEI'] },
    article: { chapter: 'how-volcanoes-erupt', section: 'eruption-size' },
  },
  {
    id: 'volcanic-arc',
    name: { de: 'Vulkanbogen', en: 'Volcanic arc' },
    text: {
      de: 'Kette von Vulkanen über einer Platte, die in die Tiefe abtaucht; im Meer heißt sie auch Inselbogen.',
      en: 'Chain of volcanoes above a plate that is sinking into the depths; in the sea it is also called an island arc.',
    },
    forms: {
      de: ['Vulkanbogens', 'Vulkanbögen', 'Inselbogen', 'Inselbogens', 'Inselbögen'],
      en: ['volcanic arcs', 'island arc', 'island arcs'],
    },
    article: { chapter: 'how-volcanoes-form', section: 'subduction' },
  },
  {
    id: 'volcanic-ash',
    name: { de: 'Vulkanasche', en: 'Volcanic ash' },
    text: {
      de: 'Feine, scharfkantige Splitter aus Gestein und Glas, kleiner als 2 Millimeter.',
      en: 'Fine, sharp-edged splinters of rock and glass, smaller than 2 millimetres.',
    },
    forms: { de: ['Asche'], en: ['ash'] },
    article: { chapter: 'what-volcanoes-eject', section: 'lava-and-ash' },
  },
  {
    id: 'volcanic-field',
    name: { de: 'Vulkanfeld', en: 'Volcanic field' },
    text: {
      de: 'Gebiet mit vielen kleinen Vulkanen statt eines einzigen großen.',
      en: 'Area with many small volcanoes instead of a single large one.',
    },
    forms: {
      de: ['Vulkanfelds', 'Vulkanfeldes', 'Vulkanfelder', 'Vulkanfeldern'],
      en: ['volcanic fields'],
    },
    article: { chapter: 'volcano-types', section: 'cones-and-domes' },
  },
  {
    id: 'volcanic-tremor',
    name: { de: 'Tremor', en: 'Volcanic tremor' },
    text: {
      de: 'Gleichmäßiges Zittern des Bodens, das entsteht, wenn sich im Vulkan Magma oder Gas bewegt.',
      en: 'Steady trembling of the ground caused by magma or gas moving inside a volcano.',
    },
    forms: { de: ['Tremors'], en: ['tremor'] },
    article: { chapter: 'hazards', section: 'monitoring' },
  },
  {
    id: 'vulcanian-eruption',
    name: { de: 'Vulkanianischer Ausbruch', en: 'Vulcanian eruption' },
    text: {
      de: 'Kurze, heftige Ausbruchsart, bei der Druck einen Pfropfen aus zäher Lava wegsprengt.',
      en: 'Short, violent type of eruption in which pressure blasts away a plug of sticky lava.',
    },
    forms: {
      de: [
        'vulkanianischer Ausbruch',
        'vulkanianische Ausbrüche',
        'vulkanianischen Ausbruch',
        'vulkanianischen Ausbrüche',
        'vulkanianischen Ausbrüchen',
      ],
      en: ['Vulcanian eruption', 'Vulcanian eruptions'],
    },
    article: { chapter: 'how-volcanoes-erupt', section: 'eruption-types' },
  },
];
