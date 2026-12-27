import { COMMON_SOURCES, gvpSource, literature } from './common-sources';
import { crossSectionFromTemplate } from './cross-section-templates';
import { EREBUS_IMAGE, EREBUS_IMAGE_SOURCE } from './erebus-image';
import { EREBUS_MAP_GEO } from './erebus-map';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Erebus. Fachaussagen belegt durch die Quellen unten; Entwurf vom 24.12.2026.
 *
 * Uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Ursache: Grabenbruch (Rift) und möglicherweise ein Hotspot; der Anteil des Hotspots ist umstritten.
 * - Zahl der dauerhaften Lavaseen weltweit: „einer von wenigen“.
 * - Flug TE901: Ursache und Schuldfrage waren lange umstritten; der Text nennt nur den belegten Ablauf.
 */
export const EREBUS: VolcanoDetailContent = {
  id: 'erebus',
  image: {
    ...EREBUS_IMAGE,
    alt: {
      de: 'Der verschneite Mount Erebus in der Antarktis, aus dem Flugzeug fotografiert',
      en: 'Snow-covered Mount Erebus in Antarctica, photographed from an aircraft',
    },
  },
  plateSetting: {
    de: 'Auf der Antarktischen Platte, in einer Zone, in der die Erdkruste gedehnt wird',
    en: 'On the Antarctic Plate, in a zone where the crust is being stretched',
  },
  essentials: [
    {
      de: 'Der Erebus ist 3.794 m hoch und steht auf der Rossinsel in der Antarktis.',
      en: 'Mount Erebus is 3,794 m high and stands on Ross Island in Antarctica.',
    },
    {
      de: 'Er ist der südlichste aktive Vulkan der Erde.',
      en: 'It is the southernmost active volcano on Earth.',
    },
    {
      de: 'In seinem Krater brodelt mindestens seit 1972 ein Lavasee. Solche dauerhaften Seen gibt es nur an wenigen Vulkanen.',
      en: 'A lava lake has been bubbling in its crater since at least 1972. Only a few volcanoes have such long-lasting lakes.',
    },
    {
      de: 'Ab und zu schleudern kleine Explosionen glühende Lavabrocken bis auf den Kraterrand.',
      en: 'From time to time small explosions hurl glowing lumps of lava as far as the crater rim.',
    },
    {
      de: '1979 prallte ein Flugzeug gegen den Berg. Alle 257 Menschen an Bord starben.',
      en: 'In 1979 an aircraft crashed into the mountain. All 257 people on board died.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Der Erebus liegt weitab von jeder Plattengrenze. In dieser Gegend wird die Erdkruste der Antarktis aber gedehnt. Sie ist dort dünner, und Magma kann leichter aufsteigen.',
        en: 'Mount Erebus lies far from any plate boundary. But in this region the crust of Antarctica is being stretched. It is thinner there, and magma can rise more easily.',
      },
      {
        de: 'Manche Fachleute vermuten zusätzlich einen Hotspot: eine Stelle, an der besonders heißes Gestein aus der Tiefe aufsteigt. Das Magma des Erebus ist reich an Kohlendioxid und bildet ein seltenes Gestein namens Phonolith.',
        en: 'Some experts also suspect a hotspot: a place where especially hot rock rises from deep below. The magma of Erebus is rich in carbon dioxide and forms a rare rock called phonolite.',
      },
    ],
    map: {
      geo: EREBUS_MAP_GEO,
      volcanoes: [
        { id: 'erebus', name: { de: 'Erebus', en: 'Mount Erebus' }, main: true, labelOffset: [18, -14] },
        { id: 'royal-society-range', name: { de: 'Royal Society Range', en: 'Royal Society Range' }, labelOffset: [12, -6] },
        { id: 'morning', name: { de: 'Mount Morning', en: 'Mount Morning' }, labelOffset: [12, 14] },
      ],
      motion: {
        from: [470, 300],
        to: [522, 300],
        label: { x: 632, y: 326, text: { de: 'Dehnung der Kruste', en: 'Stretching of the crust' }, tone: 'plate', anchor: 'end', small: true },
      },
      labels: [
        { x: 520, y: 70, text: { de: 'Rossmeer', en: 'Ross Sea' }, tone: 'muted', anchor: 'middle' },
        { x: 14, y: 60, text: { de: 'Antarktis', en: 'Antarctica' }, tone: 'land', small: true },
        { x: 632, y: 440, text: { de: 'Antarktische Platte', en: 'Antarctic Plate' }, tone: 'plate', anchor: 'end' },
      ],
      caption: {
        de: 'Der Erebus steht auf der Rossinsel. Eine Plattengrenze gibt es hier nicht, die nächste ist mehr als 1.300 km entfernt. Der Pfeil zeigt vereinfacht, dass die Kruste gedehnt wird. Südlich der Insel schwimmt auf dem Meer eine dicke Eisplatte, das Ross-Schelfeis (hellgraue Fläche).',
        en: 'Mount Erebus stands on Ross Island. There is no plate boundary here; the nearest is more than 1,300 km away. The arrow shows in simplified form that the crust is being stretched. South of the island a thick sheet of ice floats on the sea: the Ross Ice Shelf (light grey area).',
      },
    },
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Vereinfachter Querschnitt durch den Erebus von West nach Ost',
      en: 'Simplified cross-section through Mount Erebus from west to east',
    },
    craterWidth: 1.3,
    seaLevel: 0.67,
    sides: { west: { de: 'West', en: 'West' }, east: { de: 'Ost', en: 'East' } },
    overrides: {
      conduit: {
        text: {
          de: 'Durch den Schlot steigen ständig Gase und Magma auf. In rund 10 km Tiefe bremst eine Engstelle den Nachschub zeitweise.',
          en: 'Gases and magma constantly rise through the conduit. About 10 km down a bottleneck slows the supply at times.',
        },
      },
      crater: {
        text: {
          de: 'Im Hauptkrater liegt ein kleinerer, innerer Krater mit dem Lavasee.',
          en: 'Inside the main crater lies a smaller inner crater with the lava lake.',
        },
        marker: [410, 40],
      },
      sea: {
        text: {
          de: 'Der Vulkan steht auf einer Insel. Das Meer ringsum ist die meiste Zeit des Jahres zugefroren.',
          en: 'The volcano stands on an island. The surrounding sea is frozen for most of the year.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'lava-lake',
          label: { de: 'Lavasee', en: 'Lava lake' },
          text: {
            de: 'Hier liegt Schmelze offen im Krater. Aufsteigende Gasblasen lassen sie ab und zu explodieren.',
            en: 'Here molten rock lies open in the crater. Rising gas bubbles make it explode from time to time.',
          },
          shape: { d: 'M463 75L497 75L493 78L480 83L467 78Z', material: 'magma' },
          marker: [550, 40],
        },
      },
      {
        after: 'layers',
        part: {
          id: 'ice',
          label: { de: 'Eis und Gletscher', en: 'Ice and glaciers' },
          text: {
            de: 'Fast der ganze Berg ist von Eis bedeckt. Warme Gase schmelzen Höhlen hinein und bauen darüber Türme aus Eis.',
            en: 'Almost the whole mountain is covered in ice. Warm gases melt caves into it and build towers of ice above them.',
          },
          shape: { d: 'M520 78L550 118L600 180L660 232L740 270L738 281L656 244L594 191L543 128L514 88Z M440 78L410 118L360 180L300 232L220 270L222 281L304 244L366 191L417 128L446 88Z', material: 'ice' },
          marker: [630, 172],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 1841,
      text: {
        de: 'James Clark Ross entdeckt den Berg und sieht ihn ausbrechen. Er benennt ihn nach seinem Schiff.',
        en: 'James Clark Ross discovers the mountain and sees it erupting. He names it after his ship.',
      },
    },
    {
      from: 1972,
      text: {
        de: 'Seitdem ist der Lavasee im Krater fast durchgehend belegt. Bis heute gibt es immer wieder kleine Explosionen.',
        en: 'Since then the lava lake in the crater has been documented almost continuously. Small explosions still occur today.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Feuer im ewigen Eis', en: 'Fire in the eternal ice' },
    paragraphs: [
      {
        de: 'Im Januar 1841 segelte der Brite James Clark Ross weiter nach Süden als alle vor ihm. Er erwartete Eis. Stattdessen sah er einen Berg, der Feuer und Rauch spuckte.',
        en: 'In January 1841 the British explorer James Clark Ross sailed further south than anyone before him. He expected ice. Instead he saw a mountain spitting fire and smoke.',
      },
      {
        de: 'Er nannte ihn Erebus, nach einem seiner beiden Schiffe. In der griechischen Sage steht der Name für die Finsternis der Unterwelt.',
        en: 'He named it Erebus, after one of his two ships. In Greek myth the name stands for the darkness of the underworld.',
      },
      {
        de: 'Erst 1908 standen Menschen auf dem Kraterrand: eine Gruppe um Edgeworth David aus der Expedition von Ernest Shackleton.',
        en: 'People first stood on the crater rim in 1908: a party led by Edgeworth David from Ernest Shackleton’s expedition.',
      },
    ],
  },
  people: [
    {
      title: { de: 'Das Unglück von 1979', en: 'The disaster of 1979' },
      text: {
        de: 'Am 28. November 1979 flog eine Maschine der Air New Zealand mit Ausflüglern über die Antarktis. Die Besatzung glaubte sich über dem offenen McMurdo-Sund. Das Flugzeug prallte gegen den Erebus. 237 Passagiere und 20 Besatzungsmitglieder starben.',
        en: 'On 28 November 1979 an Air New Zealand aircraft was taking sightseers over Antarctica. The crew believed they were over the open McMurdo Sound. The plane crashed into Mount Erebus. The 237 passengers and 20 crew died.',
      },
    },
    {
      title: { de: 'Labor im Eis', en: 'A laboratory in the ice' },
      text: {
        de: 'Forschende untersuchen hier Lavasee, Gase und Eishöhlen. In den dunklen, warmen Höhlen leben winzige Organismen.',
        en: 'Researchers study the lava lake, gases and ice caves here. Tiny organisms live in the dark, warm caves.',
      },
    },
  ],
  today: {
    asOf: '2026-12-24',
    paragraphs: [
      {
        de: 'Der Erebus ist dauerhaft aktiv, aber meist nur schwach. Der Lavasee dampft, und selten fliegen glühende Brocken aus dem Krater. Aus der Ferne beobachten ihn Satelliten.',
        en: 'Mount Erebus is permanently active, but usually only weakly. The lava lake steams, and now and then glowing lumps fly out of the crater. Satellites watch it from afar.',
      },
      {
        de: 'Gefährlich ist er vor allem für die Forschenden am Gipfel. Orte, in denen Menschen dauerhaft wohnen, gibt es in der Nähe nicht, nur Forschungsstationen.',
        en: 'It is mainly dangerous for the researchers at the summit. There are no permanent settlements nearby, only research stations.',
      },
    ],
    monitoring: {
      label: { de: 'Global Volcanism Program: Erebus', en: 'Global Volcanism Program: Erebus' },
      url: 'https://volcano.si.edu/volcano.cfm?vn=390020',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Auf den Gipfel kommen praktisch nur Forschende der Antarktis-Programme. Manche Kreuzfahrten ins Rossmeer führen in Sichtweite des Vulkans.',
        en: 'In practice only researchers from the Antarctic programmes reach the summit. Some cruises to the Ross Sea come within sight of the volcano.',
      },
    },
    {
      title: { de: 'Schutzgebiet', en: 'Protected area' },
      text: {
        de: 'Tramway Ridge nahe dem Gipfel ist streng geschützt. Wer hinein will, braucht eine Genehmigung für Forschung.',
        en: 'Tramway Ridge near the summit is strictly protected. Anyone entering needs a permit for research.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Türme aus Eis', en: 'Towers of ice' },
      text: {
        de: 'Wo warme Gase aus dem Boden strömen, gefriert ihr Dampf sofort. So wachsen hohe, hohle Eistürme.',
        en: 'Where warm gases stream out of the ground, their steam freezes at once. Tall, hollow ice towers grow this way.',
      },
    },
    {
      title: { de: 'Rund 120 bekannte Höhlen', en: 'About 120 known caves' },
      text: {
        de: 'So viele Eishöhlen haben Forschende am Erebus besucht. Vermutlich gibt es noch einmal so viele.',
        en: 'That is how many ice caves researchers have visited on Erebus. There are probably as many again.',
      },
    },
  ],
  bridges: [
    {
      section: 'structure',
      title: { de: 'Was ist ein Lavasee?', en: 'What is a lava lake?' },
      text: {
        de: 'In einem Lavasee liegt Schmelze offen im Krater. Er bleibt nur flüssig, wenn ständig heißes Magma von unten nachkommt.',
        en: 'In a lava lake molten rock lies open in the crater. It only stays liquid if hot magma keeps arriving from below.',
      },
      topic: { de: 'Ausbruchsarten', en: 'Types of eruptions' },
      articlePath: '/knowledge/how-volcanoes-erupt',
      articleSection: 'eruption-types',
    },
    {
      section: 'formation',
      title: { de: 'Vulkane mitten auf einer Platte', en: 'Volcanoes in the middle of a plate' },
      text: {
        de: 'Nicht alle Vulkane stehen an Plattengrenzen. Magma kann auch dort aufsteigen, wo eine Platte gedehnt wird oder ein Hotspot liegt.',
        en: 'Not all volcanoes stand at plate boundaries. Magma can also rise where a plate is stretched or where there is a hotspot.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
      articlePath: '/knowledge/how-volcanoes-form',
      articleSection: 'hotspots',
    },
  ],
  sources: [
    gvpSource('Erebus', 390020),
    literature(
      'Shining a light on Mount Erebus’ deep magmatic system',
      'Royal Society Te Apārangi, New Zealand',
      'https://www.royalsociety.org.nz/research/shining-a-light-on-mount-erebus-deep-magmatic-system',
    ),
    literature('Erebus disaster', 'NZHistory, New Zealand Ministry for Culture and Heritage', 'https://nzhistory.govt.nz/culture/erebus-disaster'),
    literature('Clean conduct: New rules proposed for entering ice caves on Mount Erebus', 'The Antarctic Sun, U.S. Antarctic Program, 2012', 'https://antarcticsun.usap.gov/science/2757'),
    literature('Management Plan for Antarctic Specially Protected Area No. 175', 'Antarctic Treaty Secretariat', 'https://www.env.go.jp/nature/nankyoku/kankyohogo/database/jyouyaku/aspa/aspa_pdf_en/175.pdf'),
    literature('Mount Erebus', 'State Library of South Australia', 'https://digital.collections.slsa.sa.gov.au/nodes/view/2229'),
    EREBUS_IMAGE_SOURCE,
    ...COMMON_SOURCES,
  ],
  lastChecked: '2026-12-24',
};
