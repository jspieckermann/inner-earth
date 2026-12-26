// Kartenausschnitte der Mini-Karten auf den Vulkan-Detailseiten, ein Eintrag je Vulkan mit Detailseite.
// Erzeugen: node scripts/prepare-detail-maps.mjs [--only <id>]
//
// id          Kennung des Vulkans; er ist immer auf der Karte. Lage aus public/data/volcanoes.json, sonst über seine
//             GVP-Nummer oder Lage in der Startauswahl (src/app/core/volcanoes/volcanoes.ts)
// west, east  Grad östlicher Länge des Ausschnitts; north: Grad nördlicher Breite des oberen Rands
// width/height Größe in Bildpunkten; refLat: Bezugsbreite der Projektion (Mitte des Ausschnitts)
// subduction  optional: near = Punkt [Länge, Breite] nahe der Subduktionszone (gewählt wird die nächstgelegene
//             Plattengrenze); teethSide = Seite der oberen Platte ('north' | 'south'), dorthin zeigen die Zacken;
//             upperPlate = statt teethSide ein Punkt [Länge, Breite] auf der oberen Platte, für gekrümmte Grenzen
// spreading   optional: near = Punkt [Länge, Breite] nahe einem Rücken, an dem Platten auseinanderdriften (gewählt wird
//             die nächstgelegene Plattengrenze); Pfeile zeigen zu beiden Seiten von ihr weg
// hotspot     optional: at = Lage [Länge, Breite] des Hotspots (muss im Ausschnitt liegen); track = optional ältere
//             Punkte seiner Spur [[Länge, Breite], …] von alt nach jung; die Spur endet beim Hotspot und wird am Rand
//             abgeschnitten
// arc         optional: Vulkane des Vulkanbogens in ihrer Reihenfolge entlang des Bogens; der Bogen verbindet sie
// volcanoes   optional: weitere Nachbarvulkane ohne Bogen
// ice         optional: true für eisbedecktes Gebiet; die Höhendaten zeigen dort den Fels unter dem Eis, das Relief
//             zeichnet darum alles innerhalb der Küstenlinie und das Schelfeis als Eis
// seabed      optional: false, wenn die Höhendaten für das Meer im Ausschnitt fehlerhaft sind (Kaspisches Meer); es
//             erscheint dann als glatte Fläche
// lakes       optional: Punkte [[Länge, Breite], …] in Seen, die Natural Earth und Satellitenbild nicht zeigen; gefüllt
//             wird die ebene Fläche um den Punkt
// haze        optional: true, wenn das Satellitenbild im Tiefland Wolkenreste zeigt, die wie Schnee aussähen
// Gemeinsame Ausschnitte: Vulkane derselben Region teilen Ausschnitt und Plattensituation, damit ihre Karten nicht
// auseinanderlaufen. Jeder Vulkan braucht trotzdem einen eigenen Eintrag (er selbst ist der hervorgehobene Hauptvulkan).

// Süditalien, Golf von Neapel bis Kalabrien. Ohne Subduktionszone: PB2002 hat keine Grenze, die zur Lage von Vesuv
// und Campi Flegrei passt (keine Adria-Platte; die Kalabrische Subduktion liegt weit im Südosten und speist die
// Liparischen Inseln, nicht Kampanien). Die Grenzen im Süden bleiben einfache Linien; der Text erklärt die Situation.
const NAPLES = { west: 12.0, east: 18.4, north: 41.9, width: 640, height: 480, refLat: 40.1 };

// Tyrrhenisches Meer bis Sizilien. Subduktionszone: PB2002-Grenze EU/AF vor Kalabrien (Ionische Platte taucht nach
// Nordwesten unter Kalabrien ab); die Zacken zeigen zur oberen Platte. Kein Vulkanbogen: Der Liparische Bogen ist
// ringförmig und mit den vier erfassten Inseln nicht richtig darstellbar.
const SICILY = {
  west: 12.2,
  east: 18.4,
  north: 40.0,
  width: 640,
  height: 480,
  refLat: 38.1,
  subduction: { near: [16.5, 37.35], upperPlate: [16.3, 39.0] },
};

// Südisland, Reykjanes bis Mýrdalsjökull. PB2002 führt die Grenze von Reykjanes durch die Südisländische
// Erdbebenzone (eine Transformzone, an der die Platten aneinander vorbeigleiten) und erst östlich der Hekla
// (Knick bei -19,24/63,86) nach Nordosten durch die Östliche Vulkanzone. `segment` beschränkt die Pfeilpaare auf
// diesen Abschnitt; auf der Transformzone zeigten sie fälschlich nach Norden und Süden.
const SOUTH_ICELAND = {
  west: -22.6,
  east: -16.6,
  north: 64.9,
  width: 640,
  height: 480,
  refLat: 63.9,
  spreading: { near: [-18.3, 64.3], segment: { from: [-19.24, 63.86], to: [-17.37, 64.74] } },
};

// Vatnajökull, Hekla bis Askja. Eigener Ausschnitt für Grímsvötn: In SOUTH_ICELAND läge er nur rund 75 Bildpunkte vom
// rechten Rand, unter der Beschriftung „Eurasische Platte“, und Bárðarbunga und Askja fehlten. Pfeilpaare wie in
// SOUTH_ICELAND nur auf der Östlichen Vulkanzone (vom Knick östlich der Hekla bis unter den Vatnajökull), nicht auf
// der Südisländischen Erdbebenzone.
const VATNAJOKULL = {
  west: -20.4,
  east: -14.4,
  north: 65.35,
  width: 640,
  height: 480,
  refLat: 64.4,
  spreading: { near: [-18.3, 64.3], segment: { from: [-19.24, 63.86], to: [-17.37, 64.74] } },
};

// Südwestisland, Halbinsel Reykjanes bis Hengill und Reykjavík. Ohne `spreading`: PB2002 führt die Grenze als eine
// Linie entlang der Halbinsel (Knick bei -21,3/64,07 bis -22,87/63,77, Streichen etwa N66°O). Die Platten driften
// dort aber schräg dazu auseinander (etwa N105°O); Pfeile senkrecht zur Linie wichen um rund 50° von der wahren
// Richtung ab. Die Grenze bleibt deshalb eine einfache Linie, die Bildunterschrift erklärt die schräge Spreizung.
const SOUTHWEST_ICELAND = { west: -23.4, east: -20.6, north: 64.35, width: 640, height: 480, refLat: 63.9 };

// Kanarische Inseln bis zur afrikanischen Küste. Keine Plattengrenze im Ausschnitt: Die nächste liegt über 900 km
// entfernt (Azoren-Gibraltar-Zone im Norden, Mittelatlantischer Rücken im Westen).
const CANARIES = { west: -18.8, east: -11.8, north: 30.6, width: 640, height: 480, refLat: 28.3 };

// Eifel bis zur Nordseeküste (zur Orientierung). Keine Plattengrenze im Ausschnitt: Die Eifel liegt mitten in der Eurasischen Platte.
const EIFEL = { west: 2.6, east: 11.6, north: 53.7, width: 640, height: 480, refLat: 51.7 };

// Kaskaden, Washington und Nordoregon: Mount Baker im Norden bis Mount Hood im Süden, im Westen bis vor die Küste.
// Subduktionszone: PB2002-Grenze JF/NA vor der Küste (Juan-de-Fuca-Platte taucht nach Osten unter die Nordamerikanische
// Platte ab); `upperPlate` liegt im Inland, damit die Zacken auch dort nach Osten zeigen, wo die Grenze vor Vancouver
// Island nach Nordwesten dreht. Der Bogen folgt dem Eintrag von Nord nach Süd. Der Rücken der Juan-de-Fuca-Platte liegt
// westlich des Ausschnitts.
const CASCADES = {
  west: -127.5,
  east: -118.5,
  north: 49.5,
  width: 640,
  height: 480,
  refLat: 47.0,
  subduction: { near: [-125.8, 46.5], upperPlate: [-121.5, 47.0] },
  arc: ['baker', 'glacier-peak', 'rainier', 'st-helens', 'adams', 'hood'],
};

// Zentralmexiko: Colima im Westen bis Pico de Orizaba im Osten, im Süden bis zum Mittelamerikanischen Graben vor der
// Pazifikküste. Subduktionszone: PB2002-Grenze CO/NA (Cocos-Platte taucht nach Norden unter die Nordamerikanische
// Platte ab); `upperPlate` im Hochland, die Zacken zeigen nach Norden. Der Bogen des Transmexikanischen Vulkangürtels
// verläuft schräg zum Graben (von West nach Ost).
const CENTRAL_MEXICO = {
  west: -105.0,
  east: -95.5,
  north: 21.6,
  width: 640,
  height: 480,
  refLat: 18.0,
  subduction: { near: [-99.5, 16.1], upperPlate: [-99.0, 19.0] },
  arc: ['colima', 'toluca-nevado-de', 'popocatepetl', 'orizaba-pico-de'],
};

// Katmai, Alaska-Halbinsel bis Kodiak und zum Aleutengraben südöstlich von Kodiak. Die Katmai-Gruppe liegt oben links,
// der Graben quert die Ecke unten rechts: So bleibt er im Bild, und die dicht beieinander liegenden Vulkane der Gruppe
// (rund 10 km Abstand) sind trotzdem einzeln erkennbar. Subduktionszone: PB2002-Grenze PA/NA (Pazifische Platte taucht
// nach Nordwesten unter die Nordamerikanische Platte ab); `upperPlate` auf der Alaska-Halbinsel, die Zacken zeigen nach
// Nordwesten. Kein Bogen: Mit fünf Vulkanen auf engem Raum wäre er nicht lesbar.
const KATMAI = {
  west: -156.6,
  east: -149.6,
  north: 58.75,
  width: 640,
  height: 480,
  refLat: 57.4,
  subduction: { near: [-151.5, 56.3], upperPlate: [-155.0, 58.5] },
};

// Kamtschatka, Kljutschewskaja Sopka mit ihren Nachbarn. Subduktionszone: PB2002-Grenze PA/OK (Pazifische Platte taucht
// nach Nordwesten ab, Kamtschatka-Graben); `upperPlate` auf der Halbinsel, die Zacken zeigen nach Nordwesten. Die zweite
// Grenze im Ausschnitt (Nr. 109, Nordamerikanische/Ochotskische Platte) bleibt ohne Zacken; die Bildunterschrift
// erklärt die Vereinfachung. Kamen (5 km) und Uschkowski (10 km) fehlen, Bezymianny (10 km) steht dicht am Hauptvulkan:
// Sonst drängten sich Marker und Beschriftungen. Kein Bogen: Die Auswahl der Nachbarn ist nicht lückenlos.
const KAMCHATKA = {
  west: 157.6,
  east: 165.2,
  north: 57.2,
  width: 640,
  height: 480,
  refLat: 55.7,
  subduction: { near: [163.5, 54.8], upperPlate: [159.5, 56.0] },
};

// Hawaii, Kauaʻi bis Kamaʻehuakanaloa. Keine Plattengrenze im Ausschnitt: Die Inseln liegen mitten auf der Pazifischen
// Platte, mehr als 3.200 km von der nächsten Grenze entfernt (USGS, This Dynamic Earth: Hotspots).
// Hotspot: Lage ungefähr unter der Südostküste der Insel Hawaiʻi, zwischen Kīlauea und Kamaʻehuakanaloa. Belege: USGS
// Volcano Watch vom 5.11.1993 (Hotspot unter Lōʻihi/Kamaʻehuakanaloa, Kīlauea und Mauna Loa); USGS, Eruptions of
// Hawaiian Volcanoes, S. 12 (Hotspot rund 200 Meilen breit, umfasst Mauna Loa, Kīlauea und Lōʻihi). Der Punkt steht für
// die Mitte einer Fläche, nicht für einen genauen Ort.
// Spur: Inselmitten von Kauaʻi, Oʻahu, Molokaʻi und Maui (aus der Küstenlinie), von alt nach jung nach den Altern der
// Hauptlaven in USGS, Eruptions of Hawaiian Volcanoes, S. 12: Kauaʻi 5,6–3,8, Oʻahu 3,4–2,2, Molokaʻi 1,8–1,3, Maui
// 1,3–0,8 Millionen Jahre; Hawaiʻi jünger als 0,7 Millionen Jahre.
const HAWAII = {
  west: -160.6,
  east: -154.4,
  north: 22.6,
  width: 640,
  height: 480,
  refLat: 20.4,
  hotspot: {
    at: [-155.25, 19.2],
    track: [
      [-159.53, 22.06],
      [-157.98, 21.47],
      [-157.02, 21.13],
      [-156.33, 20.8],
    ],
  },
};

// Yellowstone und die Snake River Plain bis Südostoregon und Nordnevada. Keine Plattengrenze im Ausschnitt: Yellowstone
// liegt mehr als 1.000 km östlich der Grenze der Nordamerikanischen Platte (eigene Messung bis zur Cascadia-Deformationsfront,
// rund 1.100 km).
// Hotspot: unter dem Yellowstone-Plateau (Smith u. a. 2009, doi:10.1016/j.jvolgeores.2009.08.020: Körper geringer
// Erdbebenwellen-Geschwindigkeit in 80–250 km Tiefe unter Yellowstone); Punkt in der Yellowstone-Caldera.
// Spur: Mitten der älteren Vulkanfelder von alt nach jung, Alter nach USGS YVO, Caldera Chronicles vom 9.12.2019
// („The Yellowstone hotspot and Columbia River Basalts“): McDermitt rund 16,5, Owyhee-Humboldt 15, Bruneau-Jarbidge 12,
// Twin Falls 10,5, Picabo 10, Heise 6,5, Yellowstone 2 Millionen Jahre. Lage abgelesen aus der Karte von Pierce und
// Morgan (USGS, „Track of the Yellowstone hotspot showing ages and locations of volcanic fields“, nach USGS Open-File
// Report 90-415), georeferenziert über Boise, Twin Falls, Winnemucca und Salt Lake City; auf 0,1° gerundet.
const YELLOWSTONE_SNAKE_RIVER = {
  west: -119.6,
  east: -108.4,
  north: 46.9,
  width: 640,
  height: 480,
  refLat: 43.6,
  hotspot: {
    at: [-110.6, 44.5],
    track: [
      [-118.0, 42.0],
      [-116.8, 42.0],
      [-115.5, 42.4],
      [-114.3, 42.8],
      [-113.2, 43.1],
      [-112.4, 43.8],
    ],
  },
};

// Sundastraße und Java: Südspitze Sumatras mit Krakatau bis Zentraljava mit Merapi, im Süden bis zum Sundagraben.
// Subduktionszone: PB2002-Grenze AU/SU südlich von Java (Australische Platte taucht nach Norden unter die Sunda-Platte
// ab, USGS Open-File Report 2010-1083-N); die Grenze verläuft hier fast west-östlich, die Zacken zeigen nach Norden.
// Westrand bei 104,6° Ost: Westlich davon setzt PB2002 die Grenze als eigenen Abschnitt fort, der sonst als Stück ohne
// Zacken neben dem Graben läge. Der Bogen folgt den Vulkanen von West nach Ost; Merbabu liegt rund 10 km nördlich des
// Merapi und fehlt deshalb, die Marker lägen übereinander.
const SUNDA_JAVA = {
  west: 104.6,
  east: 111.6,
  north: -5.4,
  width: 640,
  height: 480,
  refLat: -7.9,
  subduction: { near: [108.0, -10.1], teethSide: 'north' },
  arc: ['krakatau', 'gede-pangrango', 'papandayan', 'slamet', 'merapi'],
};

// Bali bis Sumbawa: Batur und Agung auf Bali, Rinjani auf Lombok, Tambora und Sangeang Api im Osten, im Süden bis zum
// Sundagraben. Subduktionszone: dieselbe PB2002-Grenze AU/SU wie südlich von Java; Zacken nach Norden. Der Bogen folgt
// den Vulkanen von West nach Ost.
const BALI_SUMBAWA = {
  west: 114.3,
  east: 119.7,
  north: -7.7,
  width: 640,
  height: 480,
  refLat: -9.5,
  subduction: { near: [117.0, -11.3], teethSide: 'north' },
  arc: ['batur', 'agung', 'rinjani', 'tambora', 'sangeang-api'],
};

// Luzon: ganz Luzon von den Babuyan-Inseln bis Bicol. Zwei Subduktionszonen (USGS Open-File Report 2010-1083-M):
// Im Westen taucht am Manilagraben die Sunda-Platte (Südchinesisches Meer) nach Osten unter Luzon ab, Zacken nach Osten;
// im Osten taucht am Philippinengraben die Philippinische-See-Platte nach Westen unter Luzon ab, Zacken nach Westen.
// upperPlate je Graben ein Punkt auf Luzon. Keine Vulkanbögen: Pinatubo und Taal gehören zum Bogen über dem Manilagraben,
// Mayon zum Bicol-Bogen über dem Philippinengraben; zwei Bögen mit je wenigen Vulkanen wären kaum lesbar.
const LUZON = {
  west: 117.0,
  east: 126.0,
  north: 19.2,
  width: 640,
  height: 480,
  refLat: 16.0,
  subduction: [
    { near: [119.2, 17.6], upperPlate: [121.0, 16.8] },
    { near: [125.69, 12.82], upperPlate: [123.6, 13.4] },
  ],
};

// Anden Ecuadors: Guagua Pichincha im Norden bis Sangay im Süden, im Westen bis vor den Graben vor der Küste.
// Subduktionszone: PB2002-Grenze 82 (Nazca-Platte taucht nach Osten unter den Nordandenblock ab, USGS Open-File Report
// 2010-1083-E); `upperPlate` auf dem Festland, die Zacken zeigen nach Osten. Die PB2002-Grenze 220 zwischen
// Nordandenblock und Südamerikanischer Platte läuft ohne Zacken schräg durch die Anden; in den vereinfachten Daten der
// Weltkarte (public/data/plates.json) nur wenige Kilometer am Cotopaxi und rund 10 km am Chimborazo vorbei (eigene
// Messung). Die Bildunterschrift nennt sie eine starke Vereinfachung. Westrand bei 82,2° West statt
// 81,7° West, damit der Graben (bei 1,8° Süd auf 81,6° West) nicht am Bildrand klebt.
// Bogen: Vulkanbogen der Nordanden (GVP-Region „Northern Andean Volcanic Arc“) von Nord nach Süd über die Hauptvulkane
// beider Seiten; Ecuador hat zwei Vulkanreihen (West- und Ostkordillere), der Bogen deutet sie nur als eine Kurve an.
const ECUADOR_ANDES = {
  haze: true,
  west: -82.2,
  east: -77.7,
  north: 0.6,
  width: 640,
  height: 480,
  refLat: -1.1,
  subduction: { near: [-81.3, -1.0], upperPlate: [-79.5, -1.0] },
  arc: ['guagua-pichincha', 'cotopaxi', 'chimborazo', 'sangay'],
};

// Kolumbianische Zentralkordillere: Nevado del Ruiz mit seinen Nachbarn, im Westen bis vor den Graben vor der
// Pazifikküste. Subduktionszone: PB2002-Grenze 82 (Nazca-Platte taucht nach Osten unter den Nordandenblock ab);
// `upperPlate` auf dem Festland, die Zacken zeigen nach Osten. Im Nordwesten liegen PB2002-Grenzen der Panama-Platte
// ohne Zacken. Ausschnitt gegenüber dem Richtwert (79° bis 74,2° West) um 0,5° nach Westen verschoben, damit vor dem
// Graben Platz für Beschriftung und Pfeil bleibt. Kein Bogen: Die Nachbarn liegen auf rund 70 km dicht beieinander.
const COLOMBIA_CENTRAL_CORDILLERA = {
  haze: true,
  west: -79.5,
  east: -74.7,
  north: 7.0,
  width: 640,
  height: 480,
  refLat: 5.2,
  subduction: { near: [-78.3, 4.5], upperPlate: [-76.0, 5.0] },
};

// Atacama: Ojos del Salado mit den Sechstausendern an der Grenze zwischen Chile und Argentinien, im Westen bis vor den
// Graben vor der Küste. Subduktionszone: PB2002-Grenze 79 (Nazca-Platte taucht nach Osten unter die Südamerikanische
// Platte ab, USGS Open-File Report 2010-1083-E); `upperPlate` auf dem Festland, die Zacken zeigen nach Osten. Kein
// Bogen: Die Nachbarn liegen in einer breiten Gruppe statt in einer Reihe. Westrand bei 72,8° West statt 72,6° West,
// damit westlich des Grabens Platz für Beschriftung und Pfeil bleibt.
const ATACAMA = {
  west: -72.8,
  east: -67.4,
  north: -25.4,
  width: 640,
  height: 480,
  refLat: -27.1,
  subduction: { near: [-71.6, -27.0], upperPlate: [-69.5, -27.0] },
};

// Araukanien: Llaima im Norden bis Mocho-Choshuenco im Süden, im Westen bis vor den Graben vor der Küste.
// Subduktionszone: PB2002-Grenze 79 (Nazca-Platte taucht nach Osten unter die Südamerikanische Platte ab, USGS
// Open-File Report 2010-1083-E); `upperPlate` auf dem Festland, die Zacken zeigen nach Osten. Bogen: Vulkane der
// Südlichen Vulkanzone von Nord nach Süd; Quetrupillán und Lanín liegen quer dazu auf einer Reihe nach Südosten und
// stehen deshalb als einfache Nachbarn. Westrand bei 76,2° West, damit westlich des Grabens Platz für Beschriftungen bleibt.
const ARAUCANIA = {
  west: -76.2,
  east: -71.0,
  north: -38.0,
  width: 640,
  height: 480,
  refLat: -39.4,
  subduction: { near: [-74.6, -39.4], upperPlate: [-72.5, -39.4] },
};

// Hochland Guatemalas: Santa María im Westen bis Pacaya im Osten, im Süden bis zum Mittelamerikanischen Graben.
// PB2002 legt vor der Küste, rund 1,9° südlich des Fuego (12,58° Nord, 90,9° West), den Punkt, an dem Cocos-,
// Nordamerikanische und Karibische Platte zusammentreffen. Zwei Subduktionszonen mit Zacken zum Festland: Grenze 57
// westlich davon (Cocos-Platte unter die Nordamerikanische Platte) und Grenze 53 östlich davon (Cocos-Platte unter die
// Karibische Platte); USGS-Erdbebenseite M 7,4 Champerico 2012: Die Cocos-Platte taucht dort nach Nordnordosten unter
// Karibische und Nordamerikanische Platte nahe ihrem Tripelpunkt ab. Grenze 52 (Nordamerikanische/Karibische Platte)
// läuft ohne Zacken vom Tripelpunkt schräg nach Nordosten über Land, rund 100 km östlich des Fuego; die Bildunterschrift
// nennt sie eine starke Vereinfachung. Ausschnitt breiter als der Richtwert, damit der Graben im Süden ins Bild passt.
// Acatenango liegt nur rund 3 km nördlich des Fuego; sein Marker überlappt den Ring des Hauptvulkans (Sichtprüfung).
const GUATEMALA_HIGHLANDS = {
  west: -93.0,
  east: -88.6,
  north: 15.3,
  width: 640,
  height: 480,
  refLat: 14.0,
  subduction: [
    { near: [-92.0, 13.25], upperPlate: [-91.5, 14.8] },
    { near: [-89.6, 12.1], upperPlate: [-89.6, 13.8] },
  ],
};

// Costa Rica: Rincón de la Vieja im Nordwesten bis Irazú im Südosten, im Südwesten bis zum Mittelamerikanischen Graben
// vor Nicoya. Subduktionszone: PB2002-Grenze 216 (in PB2002 Cocos-Platte unter Panama-Platte; nach der USGS-Erdbebenseite
// M 7,6 Nicoya 2012 taucht die Cocos-Platte dort nach Nordnordosten unter die Karibische Platte ab); `upperPlate` im
// Landesinneren, die Zacken zeigen zum Festland. Die PB2002-Grenze 214 der Panama-Platte läuft ohne Zacken über Land;
// in den vereinfachten Daten der Weltkarte rund 12 km nördlich des Arenal (eigene Messung, nicht 50 km wie im Entwurf
// geschätzt). Die Bildunterschrift nennt sie eine starke Vereinfachung.
const COSTA_RICA = {
  west: -86.6,
  east: -83.0,
  north: 11.4,
  width: 640,
  height: 480,
  refLat: 10.3,
  lakes: [[-84.88, 10.51]], // Arenal-See
  subduction: { near: [-86.1, 9.9], upperPlate: [-85.0, 10.6] },
};

// Fuji und Izu: Zentraljapan vom Nordrand der Alpen bis zu den Izu-Inseln. In PB2002 enden drei Grenzen rund 37 km
// südlich des Fuji im Punkt (138,67° O, 35,03° N), an dem Amurische (vereinfacht: Eurasische), Ochotskische (vereinfacht:
// Nordamerikanische) und Philippinische-See-Platte zusammentreffen; PB2002 führt Amurische und Ochotskische Platte. Zwei Subduktionszonen mit Zacken zum Festland: Grenze 85 (Nankai-Graben, hier der
// Suruga-Trog: Philippinische-See-Platte taucht nach Nordwesten unter Südwestjapan ab) und Grenze 86 (Sagami-Graben:
// Philippinische-See-Platte taucht nach Norden unter Ostjapan ab); `upperPlate` je auf Honshu. Grenze 112 läuft ohne
// Zacken vom Dreifachpunkt nach Norden über Land (Itoigawa-Shizuoka-Linie); die Bildunterschrift nennt sie eine starke
// Vereinfachung. Die Vulkandaten führen den Fuji als „fujisan“; er ist Hauptvulkan über seine GVP-Nummer 283030.
const FUJI_IZU = {
  west: 136.78,
  east: 140.98,
  north: 36.6,
  width: 640,
  height: 480,
  refLat: 35.3,
  subduction: [
    { near: [137.6, 33.55], upperPlate: [137.2, 35.2] },
    { near: [140.2, 34.5], upperPlate: [139.8, 35.7] },
  ],
};

// Kagoshima: Südkyushu mit der Bucht von Kagoshima und dem Vulkanbogen bis Kuchinoerabujima. Der Graben östlich von
// Kyushu (PB2002-Grenze 83, Ryukyu-Graben; Philippinische-See-Platte taucht nach Nordwesten ab) liegt nur im
// Südosten im Ausschnitt; Zacken zum Festland (`upperPlate` auf Kyushu). Grenze 85 (Nankai-Graben) setzt sich vom
// Knick nach Nordosten bis zum Rand fort und bekommt als zweiter Eintrag ebenfalls Zacken. PB2002-Grenze 160
// (Amurische/Okinawa-Platte) läuft ohne Zacken quer über Kyushu knapp 50 km nördlich des Sakurajima; der Okinawa-Trog ist
// Grenze 159 außerhalb des Ausschnitts. Die Bildunterschrift nennt die Linie eine starke Vereinfachung.
const KAGOSHIMA = {
  west: 129.5,
  east: 133.4,
  north: 32.3,
  width: 640,
  height: 480,
  refLat: 31.05,
  subduction: [
    { near: [132.5, 30.3], upperPlate: [131.0, 31.6] },
    { near: [133.1, 31.2], upperPlate: [132.0, 32.0] },
  ],
};

// Kleine Antillen, Montserrat bis St. Vincent. Subduktionszone: PB2002-Grenze 56 (Atlantischer Ozeanboden taucht nach Westen
// unter die Karibische Platte ab); `upperPlate` auf dem Inselbogen, die Zacken zeigen nach Westen.
const LESSER_ANTILLES = {
  west: -64.5,
  east: -56.9,
  north: 18.2,
  width: 640,
  height: 480,
  refLat: 15.5,
  subduction: { near: [-58.4, 15.2], upperPlate: [-61.2, 15.0] },
  arc: ['soufriere-hills', 'soufriere-guadeloupe', 'plat-pays-morne', 'pelee', 'qualibou', 'soufriere-st-vincent'],
};

// Neuseeland, Nordinsel. Subduktionszone: PB2002-Grenze 31 (Hikurangi-Graben; Pazifische Platte taucht nach Westen ab);
// `upperPlate` auf der Nordinsel. Grenze 37 (Kermadec-Mikroplatte/Australische Platte) läuft durch die Taupō-Vulkanzone,
// in der sich die Kruste dehnt; sie bleibt eine einfache Linie, die Bildunterschrift erklärt sie.
const NORTH_ISLAND = {
  west: 172.9,
  east: 179.9,
  north: -36.7,
  width: 640,
  height: 480,
  refLat: -38.8,
  subduction: { near: [178.9, -39.6], upperPlate: [176.0, -38.8] },
};

export const DETAIL_MAPS = [
  { id: 'pelee', ...LESSER_ANTILLES },
  { id: 'soufriere-hills', ...LESSER_ANTILLES },
  { id: 'taupo', ...NORTH_ISLAND, volcanoes: ['taranaki', 'ruapehu', 'okataina', 'whakaari-white-island'] },
  { id: 'ruapehu', ...NORTH_ISLAND, volcanoes: ['taranaki', 'taupo', 'okataina', 'whakaari-white-island'] },
  // Kaukasus. Keine Plattengrenze im Ausschnitt: Die nächste PB2002-Grenze ist rund 460 km entfernt.
  { id: 'elbrus', west: 38.5, east: 47.0, north: 44.7, width: 640, height: 480, refLat: 42.3, volcanoes: ['kazbek', 'samsari-volcanic-center', 'aragats'] },
  // Ostanatolisches Hochland. PB2002-Grenzen 106–108 treffen sich im Westen; ohne Zacken, weil dort Kontinente
  // zusammenstoßen und keine ozeanische Platte mehr abtaucht.
  { id: 'ararat', west: 40.2, east: 47.6, north: 41.6, width: 640, height: 480, refLat: 39.4, volcanoes: ['nemrut-dagi', 'tenduruk-dagi', 'aragats'] },
  // Elburs-Gebirge. Keine Plattengrenze und kein weiterer GVP-Vulkan im Ausschnitt (nächste PB2002-Grenze rund 530 km).
  { id: 'damavand', west: 48.5, east: 55.7, north: 38.2, width: 640, height: 480, refLat: 36.0, seabed: false },
  // Tonga. Subduktionszone: PB2002-Grenze 35 (Pazifische Platte taucht nach Westen ab, Tongagraben).
  {
    id: 'hunga-tonga-hunga-ha-apai',
    west: -179.0,
    east: -171.5,
    north: -18.0,
    width: 640,
    height: 480,
    refLat: -20.6,
    subduction: { near: [-173.5, -21.0], upperPlate: [-175.4, -20.8] },
    arc: ['hunga-tonga-hunga-ha-apai', 'tofua', 'late'],
  },
  // Rossinsel. Keine Plattengrenze im Ausschnitt: Die nächste PB2002-Grenze ist mehr als 1.300 km entfernt.
  { id: 'erebus', west: 160.5, east: 174.5, north: -76.6, width: 640, height: 480, refLat: -77.7, ice: true, seabed: false, volcanoes: ['royal-society-range', 'morning'] },
  // Golf von Guinea: Kamerunberg, Bioko (Pico Basilé) und Tombel-Graben. Keine Plattengrenze und kein Hotspot im
  // Ausschnitt: Die nächste PB2002-Grenze ist mehr als 2.300 km entfernt. Der Ursprung der Kamerun-Linie ist umstritten
  // (Mantelaufstieg unter einer „Hot Line“ gegenüber Randströmung im oberen Mantel), deshalb zeigt die Karte keinen
  // Hotspot; der Text nennt beide Deutungen.
  {
    id: 'cameroon',
    west: 7.8,
    east: 10.6,
    north: 5.05,
    width: 640,
    height: 480,
    refLat: 4.0,
    volcanoes: ['basile-pico', 'tombel-graben'],
  },
  // Maskarenen: La Réunion und Mauritius. Keine Plattengrenze im Ausschnitt: Die nächste PB2002-Grenze, der Zentral-
  // indische Rücken, ist rund 1.000 km entfernt.
  // Hotspot: unter La Réunion (Piton de la Fournaise ist sein heutiger Ausbruchsort); der Punkt steht für die Mitte der
  // Insel, nicht für einen genauen Ort. Spur: Mauritius, rund 8–9 Mio. Jahre alt (Moore u. a. 2011,
  // doi:10.1016/j.jvolgeores.2011.07.005), liegt im Ausschnitt; die ältere Spur (Maskarenen-Plateau, Chagos, Dekkan-
  // Trapp) liegt außerhalb. Lage der Inselmitte aus der Küstenlinie.
  {
    id: 'fournaise-piton-de-la',
    west: 54.6,
    east: 58.4,
    north: -19.4,
    width: 640,
    height: 480,
    refLat: -20.7,
    hotspot: { at: [55.53, -21.12], track: [[57.55, -20.25]] },
  },
  {
    id: 'santorini',
    west: 19.6,
    east: 29.8,
    north: 39.5,
    width: 640,
    height: 480,
    refLat: 36.5,
    subduction: { near: [24.6, 34.3], teethSide: 'north' },
    arc: ['methana', 'milos', 'santorini', 'nisyros'],
  },
  {
    id: 'vesuvius',
    ...NAPLES,
    volcanoes: ['colli-albani', 'ischia', 'campi-flegrei', 'stromboli'],
  },
  {
    id: 'campi-flegrei',
    ...NAPLES,
    volcanoes: ['colli-albani', 'ischia', 'vesuvius', 'stromboli'],
  },
  { id: 'etna', ...SICILY, volcanoes: ['lipari', 'vulcano', 'panarea', 'stromboli'] },
  { id: 'stromboli', ...SICILY, volcanoes: ['lipari', 'vulcano', 'panarea', 'etna'] },
  {
    id: 'hekla',
    ...SOUTH_ICELAND,
    volcanoes: [
      'vestmannaeyjar',
      'tindfjallajokull',
      'eyjafjallajokull',
      'katla',
      'torfajokull',
      'grimsvotn',
    ],
  },
  {
    id: 'eyjafjallajokull',
    ...SOUTH_ICELAND,
    volcanoes: ['vestmannaeyjar', 'tindfjallajokull', 'hekla', 'katla', 'torfajokull', 'grimsvotn'],
  },
  {
    id: 'grimsvotn',
    ...VATNAJOKULL,
    volcanoes: ['hekla', 'katla', 'bardarbunga', 'askja', 'oraefajokull'],
  },
  // Reykjanes (GVP 371020) umfasst nach GVP auch Svartsengi und die Kraterreihe Sundhnúkur. Fagradalsfjall führt das
  // GVP als eigenen Vulkan (371032), getrennt von Krýsuvík-Trölladyngja (371030); beide erscheinen als Nachbarn.
  {
    id: 'reykjanes',
    ...SOUTHWEST_ICELAND,
    volcanoes: ['fagradalsfjall', 'krysuvik-trolladyngja', 'brennisteinsfjoll', 'hengill'],
  },
  // Teide steht in den Vulkandaten als „tenerife“ (GVP 383030); das Skript findet ihn über die GVP-Nummer.
  // „tenerife“ deshalb nicht als Nachbarn nennen, sonst erschiene Teide doppelt.
  {
    id: 'teide',
    ...CANARIES,
    volcanoes: ['hierro', 'la-palma', 'gran-canaria', 'fuerteventura', 'lanzarote'],
  },
  // La Palma: Teneriffa erscheint hier unter seiner Kennung in den Vulkandaten („tenerife“), denn Teide ist auf dieser
  // Karte nur Nachbar.
  {
    id: 'la-palma',
    ...CANARIES,
    volcanoes: ['hierro', 'tenerife', 'gran-canaria', 'fuerteventura', 'lanzarote'],
  },
  // Laacher See fehlt in den Vulkandaten (GVP zählt ihn nicht zum Holozän); Lage aus der Startauswahl.
  { id: 'laacher-see', ...EIFEL, volcanoes: ['west-eifel-volcanic-field'] },
  // Yellowstone fehlt in den Vulkandaten (GVP 325010 zählt nicht zum Holozän-Datensatz); Lage aus der Startauswahl.
  // Nachbarn: Holozän-Vulkane der Snake River Plain aus den Vulkandaten.
  { id: 'yellowstone', ...YELLOWSTONE_SNAKE_RIVER, volcanoes: ['craters-of-the-moon', 'hell-s-half-acre'] },
  { id: 'mauna-loa', ...HAWAII, volcanoes: ['haleakala', 'mauna-kea', 'hualalai', 'kilauea', 'kamaehuakanaloa'] },
  { id: 'kilauea', ...HAWAII, volcanoes: ['haleakala', 'mauna-kea', 'hualalai', 'mauna-loa', 'kamaehuakanaloa'] },
  // Mount St. Helens steht in den Vulkandaten als „st-helens“ (GVP 321050); das Skript findet ihn als Hauptvulkan über
  // die GVP-Nummer. Im Bogen steht er deshalb unter seiner eigenen Kennung statt „st-helens“, sonst erschiene er doppelt.
  { id: 'mount-st-helens', ...CASCADES, arc: ['baker', 'glacier-peak', 'rainier', 'mount-st-helens', 'adams', 'hood'] },
  // Mount Rainier: St. Helens ist hier Nachbar und steht unter seiner Kennung in den Vulkandaten („st-helens“).
  { id: 'rainier', ...CASCADES },
  { id: 'popocatepetl', ...CENTRAL_MEXICO, volcanoes: ['iztaccihuatl'] },
  { id: 'novarupta', ...KATMAI, volcanoes: ['katmai', 'trident', 'mageik', 'griggs'] },
  { id: 'krakatau', ...SUNDA_JAVA },
  { id: 'merapi', ...SUNDA_JAVA },
  { id: 'agung', ...BALI_SUMBAWA },
  { id: 'tambora', ...BALI_SUMBAWA },
  { id: 'pinatubo', ...LUZON, volcanoes: ['taal', 'mayon', 'bulusan', 'cagua'] },
  { id: 'taal', ...LUZON, volcanoes: ['pinatubo', 'mayon', 'bulusan', 'cagua'] },
  { id: 'mayon', ...LUZON, volcanoes: ['pinatubo', 'taal', 'bulusan', 'cagua'] },
  { id: 'cotopaxi', ...ECUADOR_ANDES, volcanoes: ['iliniza', 'quilotoa', 'antisana', 'tungurahua'] },
  { id: 'chimborazo', ...ECUADOR_ANDES, volcanoes: ['iliniza', 'quilotoa', 'antisana', 'tungurahua'] },
  // Santa Isabel liegt nur rund 9 km südwestlich des Ruiz; sein Marker läge im Ring des Hauptvulkans und fehlt deshalb.
  { id: 'ruiz-nevado-del', ...COLOMBIA_CENTRAL_CORDILLERA, volcanoes: ['bravo-cerro', 'tolima-nevado-del', 'machin'] },
  // Ojos del Salado steht in den Vulkandaten als „ojos-del-salado-nevados“ (GVP 355130); das Skript findet ihn als
  // Hauptvulkan über die GVP-Nummer der Startauswahl. „ojos-del-salado-nevados“ deshalb nicht als Nachbarn nennen,
  // sonst erschiene er doppelt. Tipas liegt nur rund 10 km südlich; sein Marker läge im Ring des Hauptvulkans und fehlt.
  { id: 'ojos-del-salado', ...ATACAMA, volcanoes: ['incahuasi-nevado-de', 'condor-el', 'falso-azufre', 'nevada-sierra'] },
  {
    id: 'villarrica',
    ...ARAUCANIA,
    arc: ['llaima', 'sollipulli', 'villarrica', 'mocho-choshuenco'],
    volcanoes: ['quetrupillan', 'lanin'],
  },
  // Acatenango liegt nur rund 3 km nördlich des Fuego; er erscheint trotzdem, weil Fuego und Acatenango ein Doppelvulkan sind.
  { id: 'fuego', ...GUATEMALA_HIGHLANDS, volcanoes: ['santa-maria', 'atitlan', 'acatenango', 'agua', 'pacaya'] },
  { id: 'klyuchevskoy', ...KAMCHATKA, volcanoes: ['bezymianny', 'tolbachik', 'sheveluch', 'kizimen'] },
  { id: 'arenal', ...COSTA_RICA, volcanoes: ['rincon-de-la-vieja', 'miravalles', 'tenorio', 'poas', 'irazu'] },
  // Fuji steht in den Vulkandaten als „fujisan“ (GVP 283030); das Skript findet ihn als Hauptvulkan über die GVP-Nummer der
  // Startauswahl. „fujisan“ deshalb nicht als Nachbarn nennen, sonst erschiene er doppelt.
  { id: 'fuji', ...FUJI_IZU, volcanoes: ['hakoneyama', 'izu-tobu', 'izu-oshima', 'asamayama'] },
  { id: 'aira', ...KAGOSHIMA, volcanoes: ['yonemaru-sumiyoshiike', 'kirishimayama', 'ata', 'kikai', 'kuchinoerabujima'] },
  // Kilimandscharo fehlt in den Vulkandaten (GVP zählt ihn nicht zum Holozän); Lage aus der Startauswahl. Ohne
  // Plattengrenze: PB2002 führt den östlichen Arm des Ostafrikanischen Grabens nicht (nächste Grenze rund 760 km entfernt).
  {
    id: 'kilimanjaro',
    west: 35.4,
    east: 38.6,
    north: -1.8,
    width: 640,
    height: 480,
    refLat: -3.0,
    volcanoes: ['meru', 'chyulu-hills', 'lengai-ol-doinyo'],
  },
  // Virunga: PB2002-Grenze 212 (Afrikanische/Somalische Platte) folgt dem westlichen Arm des Ostafrikanischen Grabens
  // westlich der Vulkane.
  {
    id: 'nyiragongo',
    west: 28.3,
    east: 30.3,
    north: -0.6,
    width: 640,
    height: 480,
    refLat: -1.35,
    spreading: { near: [29.0, -1.5] },
    volcanoes: ['nyamulagira', 'karisimbi', 'mugogo'],
  },
  // Danakil: PB2002-Grenze 105 (Afrikanische/Arabische Platte) läuft durch die Afar-Senke. Erta Ale, Ale Bagu und
  // Hayli Gubbi liegen nur rund 11 km auseinander; Ale Bagu fehlt, damit sich die Marker nicht drängen. Die Pfeilpaare
  // stehen nur auf dem Abschnitt südlich des Knicks, damit sie nicht auf Alu-Dalafilla und Dallol liegen, die an der
  // Grenzlinie stehen.
  {
    id: 'erta-ale',
    west: 39.0,
    east: 42.2,
    north: 15.0,
    width: 640,
    height: 480,
    refLat: 13.8,
    lakes: [[40.9, 13.28]], // Afrera-See
    spreading: { near: [40.5, 13.6], segment: { from: [40.61, 13.7], to: [40.4, 12.6] } },
    volcanoes: ['alu-dalafilla', 'hayli-gubbi', 'dallol', 'afdera', 'nabro'],
  },
];
