import { COMMON_SOURCES, gvpSource, literature } from './common-sources';
import { crossSectionFromTemplate } from './cross-section-templates';
import { lesserAntillesMap } from './lesser-antilles-plate-map';
import { SOUFRIERE_HILLS_IMAGE, SOUFRIERE_HILLS_IMAGE_SOURCE } from './soufriere-hills-image';
import { SOUFRIERE_HILLS_MAP_GEO } from './soufriere-hills-map';
import type { VolcanoDetailContent } from './volcano-detail-content';

/**
 * Detailseite Soufrière Hills. Fachaussagen belegt durch die Quellen unten; Entwurf vom 24.12.2026.
 *
 * Uneinheitlich belegt und deshalb vorsichtig formuliert:
 * - Ende des Ausbruchs: Der Lavadom wuchs zuletzt bis Februar 2010; die Vulkandaten (GVP) führen 2013 als letztes Jahr.
 * - Aktuelle Gefahrenstufe bewusst nicht genannt (ändert sich mit der Aktivität).
 */
export const SOUFRIERE_HILLS: VolcanoDetailContent = {
  id: 'soufriere-hills',
  image: {
    ...SOUFRIERE_HILLS_IMAGE,
    alt: {
      de: 'Die Soufrière Hills vom Meer aus: Eine dunkle Aschewolke steigt vom Vulkan auf, an seinem Fuß liegen die Häuser der verlassenen Stadt Plymouth',
      en: 'Soufrière Hills seen from the sea: a dark ash cloud rises from the volcano, with the houses of the abandoned town of Plymouth at its foot',
    },
  },
  plateSetting: {
    de: 'Über der Zone, in der Atlantischer Ozeanboden unter die Karibische Platte abtaucht',
    en: 'Above the zone where Atlantic ocean floor sinks beneath the Caribbean Plate',
  },
  essentials: [
    {
      de: 'Die Soufrière Hills liegen im Süden der kleinen Karibikinsel Montserrat, einem Britischen Überseegebiet.',
      en: 'Soufrière Hills lies in the south of the small Caribbean island of Montserrat, a British Overseas Territory.',
    },
    {
      de: 'Am 18. Juli 1995 erwachte der Vulkan. Der Ausbruch dauerte viele Jahre.',
      en: 'On 18 July 1995 the volcano woke up. The eruption lasted for many years.',
    },
    {
      de: 'Die Hauptstadt Plymouth wurde geräumt und unter Asche und Schutt begraben. Sie ist bis heute verlassen.',
      en: 'The capital, Plymouth, was evacuated and buried under ash and debris. It is still abandoned today.',
    },
    {
      de: 'Am 25. Juni 1997 starben 19 Menschen in Glutlawinen.',
      en: 'On 25 June 1997, 19 people died in glowing avalanches.',
    },
    {
      de: 'Mehr als die Hälfte der Insel wurde unbewohnbar, rund zwei Drittel der Bevölkerung zogen fort.',
      en: 'More than half of the island became uninhabitable, and about two-thirds of the population left.',
    },
  ],
  formation: {
    paragraphs: [
      {
        de: 'Montserrat gehört zum Vulkanbogen der Kleinen Antillen. Östlich davon schiebt sich der Boden des Atlantiks nach Westen unter die Karibische Platte. In großer Tiefe gibt das abtauchende Gestein Wasser ab. Dadurch schmilzt das heiße Gestein darüber teilweise, und Magma steigt auf.',
        en: 'Montserrat belongs to the Lesser Antilles volcanic arc. East of it, the floor of the Atlantic pushes westwards beneath the Caribbean Plate. Deep down, the sinking rock releases water. This makes the hot rock above it partly melt, and magma rises.',
      },
      {
        de: 'Das Magma der Soufrière Hills ist sehr zäh. Es fließt kaum, sondern türmt sich über dem Schlot zu Lavadomen auf. Brechen sie ab, rasen Glutlawinen zu Tal.',
        en: 'The magma of Soufrière Hills is very sticky. It hardly flows but piles up into lava domes above the conduit. When they break off, glowing avalanches race down into the valleys.',
      },
    ],
    map: lesserAntillesMap(SOUFRIERE_HILLS_MAP_GEO, 'soufriere-hills', {
      de: 'Der Boden des Atlantiks taucht von Osten unter die Karibische Platte ab; die Zacken zeigen in diese Richtung. Die Soufrière Hills auf Montserrat sind einer der Vulkane im Bogen der Kleinen Antillen.',
      en: 'The floor of the Atlantic sinks from the east beneath the Caribbean Plate; the teeth point in that direction. Soufrière Hills on Montserrat is one of the volcanoes in the Lesser Antilles arc.',
    }),
  },
  structure: crossSectionFromTemplate('stratovolcano', {
    title: {
      de: 'Vereinfachter Querschnitt durch die Soufrière Hills von West nach Ost',
      en: 'Simplified cross-section through Soufrière Hills from west to east',
    },
    height: 0.8,
    craterWidth: 1.3,
    seaLevel: 0.665,
    sides: {
      west: { de: 'West · Plymouth', en: 'West · Plymouth' },
      east: { de: 'Ost · Atlantik', en: 'East · Atlantic' },
    },
    overrides: {
      crater: {
        text: {
          de: 'Im Gipfelkrater wuchs ab 1995 ein Lavadom nach dem anderen. Die Kraterwände sind an mehreren Stellen eingebrochen.',
          en: 'From 1995 one lava dome after another grew in the summit crater. The crater walls have collapsed in several places.',
        },
        marker: [410, 80],
      },
      layers: {
        text: {
          de: 'Der Vulkan besteht aus alten Lavadomen und dem Schutt, der von ihnen abgebrochen ist.',
          en: 'The volcano is made of old lava domes and the debris that has broken off them.',
        },
      },
      sea: {
        text: {
          de: 'Montserrat ist eine kleine Insel. Glutlawinen erreichten hier mehrfach das Meer.',
          en: 'Montserrat is a small island. Glowing avalanches reached the sea here several times.',
        },
      },
    },
    extraParts: [
      {
        after: 'crater',
        part: {
          id: 'dome',
          label: { de: 'Lavadom', en: 'Lava dome' },
          text: {
            de: 'Am 11. Februar 2010 brach ein Teil des Doms ab. Seither ist er nicht mehr messbar gewachsen. Er ist aber noch groß und kann weiter abbröckeln.',
            en: 'On 11 February 2010 part of the dome collapsed. It has not measurably grown since. But it is still large and can keep crumbling.',
          },
          shape: { d: 'M448 126L454 104L466 84L480 76L494 84L506 102L512 126Z', material: 'lava' },
          marker: [552, 80],
        },
      },
    ],
  }),
  timeline: [
    {
      from: 1995,
      text: {
        de: 'Am 18. Juli beginnt der Ausbruch. Im August wird Plymouth erstmals geräumt.',
        en: 'The eruption begins on 18 July. In August Plymouth is evacuated for the first time.',
      },
    },
    {
      from: 1997,
      text: {
        de: 'Am 25. Juni bricht ein Teil des Lavadoms ab; 19 Menschen sterben. Ab August zerstören Glutlawinen das seit 1996 geräumte Plymouth.',
        en: 'On 25 June part of the lava dome collapses and 19 people die. From August glowing avalanches destroy Plymouth, which had been evacuated since 1996.',
      },
    },
    {
      from: 2010,
      text: {
        de: 'Am 11. Februar bricht der Dom teilweise ab. Danach wächst er nicht mehr messbar.',
        en: 'On 11 February the dome partly collapses. After that it no longer grows measurably.',
      },
    },
    {
      from: 2013,
      text: {
        de: 'In diesem Jahr endet der Ausbruch nach den Daten des Global Volcanism Program.',
        en: 'The eruption ends in this year according to the data of the Global Volcanism Program.',
      },
    },
  ],
  famousEruption: {
    title: { de: 'Der 25. Juni 1997', en: '25 June 1997' },
    paragraphs: [
      {
        de: 'Seit mehr als anderthalb Jahren wuchs im Krater ein Lavadom. Der Süden der Insel war Sperrgebiet. Trotzdem hielten sich an diesem Tag rund 80 Menschen in den gesperrten Zonen auf.',
        en: 'A lava dome had been growing in the crater for more than a year and a half. The south of the island was closed off. Even so, about 80 people were inside the closed zones that day.',
      },
      {
        de: 'Gegen 12:55 Uhr begann der Dom abzubrechen. In 25 Minuten rasten drei Schübe aus glühenden Blöcken, Asche und Gas ins Tal. Der dritte richtete den größten Schaden an. 19 Menschen starben.',
        en: 'At about 12:55 the dome began to collapse. Within 25 minutes three pulses of glowing blocks, ash and gas raced down the valley. The third caused the most damage. Nineteen people died.',
      },
      {
        de: 'Im selben Jahr wurde auch die Hauptstadt Plymouth zerstört. Der Flughafen der Insel ging ebenfalls verloren.',
        en: 'The capital, Plymouth, was also destroyed in the same year. The island’s airport was lost as well.',
      },
    ],
  },
  people: [
    {
      title: { de: 'Eine Hauptstadt unter Asche', en: 'A capital under ash' },
      text: {
        de: 'Plymouth liegt verlassen im Sperrgebiet. Häuser stecken bis zu den oberen Stockwerken in Asche und Schutt.',
        en: 'Plymouth lies abandoned in the exclusion zone. Houses are buried up to their upper floors in ash and debris.',
      },
    },
    {
      title: { de: 'Neuanfang im Norden', en: 'A new start in the north' },
      text: {
        de: 'Rund zwei Drittel der Menschen verließen die Insel. Wer blieb, zog in den Norden.',
        en: 'About two-thirds of the people left the island. Those who stayed moved to the north.',
      },
    },
  ],
  today: {
    asOf: '2026-12-24',
    paragraphs: [
      {
        de: 'Der Vulkan ist zurzeit ruhig. Das Montserrat Volcano Observatory überwacht ihn weiter. Die Zahl der Beben war im November 2026 gering.',
        en: 'The volcano is currently quiet. The Montserrat Volcano Observatory continues to monitor it. The number of earthquakes was low in November 2026.',
      },
      {
        de: 'Gefährlich bleibt vor allem der große Lavadom. Teile davon können auch heute noch abbrechen und Glutlawinen auslösen. Bei starkem Regen drohen Schlammströme.',
        en: 'The main danger is still the large lava dome. Parts of it can still break off today and set off glowing avalanches. Mudflows are possible in heavy rain.',
      },
    ],
    monitoring: {
      label: { de: 'Montserrat Volcano Observatory (MVO)', en: 'Montserrat Volcano Observatory (MVO)' },
      url: 'https://www.mvo.ms/',
    },
  },
  visit: [
    {
      title: { de: 'Anreise', en: 'Getting there' },
      text: {
        de: 'Montserrat erreicht man von Antigua mit dem Flugzeug, zeitweise auch mit der Fähre. Den Fahrplan vorher prüfen.',
        en: 'You reach Montserrat from Antigua by plane and at times also by ferry. Check the timetable beforehand.',
      },
    },
    {
      title: { de: 'Aussicht', en: 'Views' },
      text: {
        de: 'Vom Vulkanobservatorium blickt man auf den Vulkan und das Sperrgebiet.',
        en: 'The volcano observatory looks out over the volcano and the exclusion zone.',
      },
    },
    {
      title: { de: 'Plymouth', en: 'Plymouth' },
      text: {
        de: 'Seit Juni 2023 dürfen Gäste mit zugelassenen Führern nach Plymouth, wenn die Behörden es erlauben.',
        en: 'Since June 2023 visitors have been allowed into Plymouth with licensed guides when the authorities permit it.',
      },
    },
    {
      title: { de: 'Sicherheit', en: 'Safety' },
      text: {
        de: 'Das Sperrgebiet nie auf eigene Faust betreten. Der Zugang hängt von der Aktivität des Vulkans ab.',
        en: 'Never enter the exclusion zone on your own. Access depends on the activity of the volcano.',
      },
    },
  ],
  facts: [
    {
      title: { de: 'Hauptstadt ohne Einwohner', en: 'A capital without residents' },
      text: {
        de: 'Plymouth ist auf dem Papier noch immer die Hauptstadt von Montserrat, obwohl dort niemand mehr wohnt.',
        en: 'On paper Plymouth is still the capital of Montserrat, although nobody lives there any more.',
      },
    },
    {
      title: { de: 'Ein Name, viele Vulkane', en: 'One name, many volcanoes' },
      text: {
        de: 'Mehrere Vulkane der Karibik heißen Soufrière. Das französische Wort „soufre“ bedeutet Schwefel.',
        en: 'Several Caribbean volcanoes are called Soufrière. The French word “soufre” means sulphur.',
      },
    },
  ],
  bridges: [
    {
      section: 'formation',
      title: { de: 'Inselbogen', en: 'Island arc' },
      text: {
        de: 'Taucht Meeresboden unter eine andere Platte ab, wächst darüber oft eine gebogene Kette von Vulkaninseln. Die Kleinen Antillen sind ein Beispiel dafür.',
        en: 'Where ocean floor sinks beneath another plate, a curved chain of volcanic islands often grows above it. The Lesser Antilles are one example.',
      },
      topic: { de: 'Plattentektonik', en: 'Plate tectonics' },
      articlePath: '/knowledge/how-volcanoes-form',
      articleSection: 'subduction',
    },
    {
      section: 'structure',
      title: { de: 'Warum Lavadome gefährlich sind', en: 'Why lava domes are dangerous' },
      text: {
        de: 'Ein Lavadom ist steil und innen oft noch heiß. Wird er zu groß, bricht er ab. Dann entsteht eine Glutlawine wie am 25. Juni 1997.',
        en: 'A lava dome is steep and often still hot inside. If it gets too big, it collapses. That creates a glowing avalanche like the one on 25 June 1997.',
      },
      topic: { de: 'Was ein Vulkan ausstößt', en: 'What volcanoes eject' },
      articlePath: '/knowledge/what-volcanoes-eject',
      articleSection: 'pyroclastic-flows',
    },
  ],
  sources: [
    gvpSource('Soufrière Hills', 360050),
    literature(
      'MVO Special Report 03: The 25 June 1997 dome collapse',
      'Montserrat Volcano Observatory, 1997',
      'https://www.geo.mtu.edu/volcanoes/west.indies/soufriere/govt/specrep/specrep03.html',
    ),
    literature(
      'Pyroclastic flows and surges generated by the 25 June 1997 dome collapse, Soufrière Hills Volcano, Montserrat',
      'Loughlin, S. C. et al., Geological Society, London, 2002',
      'https://www.earth.ox.ac.uk/node/409336',
    ),
    literature(
      'Volcano Watch: Update on Soufriere Hills, Montserrat',
      'U.S. Geological Survey, Hawaiian Volcano Observatory',
      'https://www.usgs.gov/news/volcano-watch-update-soufriere-hills-montserrat',
    ),
    literature('Activity on Soufriere Hills Volcano', 'NASA Earth Observatory', 'https://earthobservatory.nasa.gov/images/Related/20295/activity-on-soufriere-hills-volcano'),
    literature('Access to Zone V', 'Government of Montserrat', 'https://www.gov.ms/?p=33500'),
    literature(
      'Karibik: Seismische Aktivität an Soufrière Hills und Montagne Pelée',
      'Vulkane.net, 2026',
      'https://www.vulkane.net/blogmobil/karibik-seismische-aktivitaet-an-soufriere-hills-und-montagne-pelee/',
    ),
    SOUFRIERE_HILLS_IMAGE_SOURCE,
    ...COMMON_SOURCES,
  ],
  lastChecked: '2026-12-24',
};
