/* What the checker holds to be true, kept apart from routes.js so a slip there can't hide itself.
   Every group names its source and the day it was read. Update FEES each March and LAST_READ whenever a group is checked again. */
const SOURCES = {
  fees: "SANRAL toll tariff poster, from 1 March 2026 (Government Gazette 54087 and 54088, 5 Feb 2026), read 26 Dec 2026",
  who: "Government Gazette 24371, South Coast Toll Road: which stretch pays at which plaza, read 26 Dec 2026",
  n3: "N3 exit list (Wikipedia) and tollroads.co.za plaza positions, read 26 Dec 2026",
  trips: "tollroads.co.za route pages, read 26 Dec 2026",
  map: "Road order from the N1, N2, N3, N4 and R61 route pages (Wikipedia), read 26 Dec 2026, and general road knowledge",
  names: "City of Joburg renaming, 26 Sep 2023, and SAnews, 15 July 2011, read 26 Dec 2026",
  school: "gov.za school calendar, read 26 Dec 2026"
};

/* Class 1 (normal car) fees in rand. SANRAL changes them every 1 March. */
const FEES_UNTIL = "2027-03-01";
const FEES = {
  huguenot: 54.5, vaal: 91.5, grasmere: 27.5, verkeerdevlei: 78.5, pumulani: 16.5, carousel: 75, kranskop: 61.5, nyl: 79.5, capricorn: 63.5, baobab: 61.5,
  tsitsikamma: 73, izotsha: 12.5, oribi: 41, oribiN: 22, oribiS: 18.5, umtentweni: 17.5, kingshakaramp: 8.5, othongathi: 15.5, mvoti: 18.5, mtunziniP: 63.5,
  mariannhill: 16.5, mooiP: 70, bergvilleramp: 30, tugela: 100, tugelaeast: 62, wilge: 94, dehoek: 67,
  diamondhill: 51, middelburgP: 84, machado: 126, nkomazi: 95, doornpoort: 20, brits: 20, marikana: 30,
  gosforth: 17, dalpark: 15.5, leandraP: 50.5, trichardtP: 25, ermeloP: 45, brandfortP: 62.5
};

/* key: [names in guides (longest is matched first), lat, lng, roads that serve it] */
const P = {
  // towns and landmarks
  beitbridge: ["Beitbridge", -22.22, 30.0, "N1"], musina: ["Musina", -22.35, 30.04, "N1"], makhado: ["Makhado|Louis Trichardt", -23.05, 29.9, "N1"],
  soutpansberg: ["Soutpansberg", -22.9, 29.93, "N1"], polokwane: ["Polokwane", -23.904, 29.469, "N1"], mokopane: ["Mokopane", -24.19, 29.01, "N1 N11"],
  mookgophong: ["Mookgophong", -24.52, 28.71, "N1"], modimolle: ["Modimolle", -24.7, 28.41, "N1"], belabela: ["Bela-Bela", -24.88, 28.29, "N1"],
  hammanskraal: ["Hammanskraal", -25.4, 28.28, "N1"], pretoria: ["Pretoria", -25.746, 28.188, "N1 N4 N14 R21"], centurion: ["Centurion", -25.86, 28.19, "N1 N14 R21"],
  midrand: ["Midrand", -25.99, 28.13, "N1"], joburg: ["Johannesburg|Joburg", -26.204, 28.047, "N1 N3 N12 N14 N17 M1 M2 R24 R512"],
  vaalriver: ["Vaal River", -26.80, 27.66, "N1"], parys: ["Parys", -26.9, 27.45, "N1 R59"], kroonstad: ["Kroonstad", -27.65, 27.23, "N1"],
  ventersburg: ["Ventersburg", -28.08, 27.14, "N1"], winburg: ["Winburg", -28.52, 27.01, "N1 N5"], brandfort: ["Brandfort", -28.7, 26.46, "N1 R30"],
  bloem: ["Bloemfontein", -29.118, 26.214, "N1 N6 N8"], edenburg: ["Edenburg", -29.74, 25.94, "N1"], trompsburg: ["Trompsburg", -30.03, 25.78, "N1"],
  springfontein: ["Springfontein", -30.27, 25.7, "N1"], orangen1: ["Orange River", -30.5, 25.33, "N1"], colesberg: ["Colesberg", -30.72, 25.1, "N1 N9"],
  hanover: ["Hanover", -31.07, 24.44, "N1"], richmondnc: ["Richmond", -31.42, 23.94, "N1"], threesisters: ["Three Sisters", -31.85, 23.1, "N1 N12"],
  beaufortwest: ["Beaufort West", -32.357, 22.583, "N1 N12 R61"], laingsburg: ["Laingsburg", -33.2, 20.86, "N1"], touwsriver: ["Touws River", -33.34, 20.03, "N1"],
  hexriver: ["Hex River Pass", -33.4, 19.85, "N1"], dedoorns: ["De Doorns", -33.48, 19.67, "N1"], worcester: ["Worcester", -33.646, 19.448, "N1"],
  paarl: ["Paarl", -33.734, 18.962, "N1 R101"], bellville: ["Bellville", -33.9, 18.63, "N1 R102 R302"], capetown: ["Cape Town", -33.925, 18.424, "N1 N2 N7 R27 M3 M5"],
  durban: ["Durban", -29.858, 31.021, "N2 N3 M4 M13 R102"], westville: ["EB Cloete|Westville", -29.835, 30.95, "N2 N3 M13"], pinetown: ["Pinetown", -29.817, 30.857, "N3 M13"],
  hammarsdale: ["Hammarsdale", -29.79, 30.66, "N3"], catoridge: ["Cato Ridge", -29.74, 30.59, "N3"], camperdown: ["Camperdown", -29.73, 30.53, "N3"],
  pmb: ["Pietermaritzburg", -29.601, 30.379, "N3 R33 R56"], townhill: ["Town Hill", -29.57, 30.34, "N3"], hilton: ["Hilton", -29.55, 30.3, "N3"], howick: ["Howick", -29.477, 30.231, "N3 R617"],
  mooiriver: ["Mooi River", -29.211, 29.994, "N3"], estcourt: ["Estcourt", -29.008, 29.871, "N3"], ladysmith: ["Ladysmith", -28.56, 29.781, "N3 N11 R616"],
  vanreenen: ["Van Reenen's Pass|Van Reenen", -28.371, 29.384, "N3"], harrismith: ["Harrismith", -28.273, 29.127, "N3 N5 R712"], warden: ["Warden", -27.85, 28.97, "N3"],
  villiers: ["Villiers", -27.031, 28.6, "N3 R26"], heidelberg: ["Heidelberg", -26.504, 28.358, "N3"], germiston: ["Germiston|Alberton", -26.24, 28.15, "N3 N12 N17 M2"],
  dundee: ["Dundee", -28.168, 30.234, "R33 R68 R602"], glencoe: ["Glencoe", -28.18, 30.15, "R602"], wasbank: ["Wasbank", -28.32, 30.1, "R602"], nqutu: ["Nqutu", -28.22, 30.67, "R68"],
  pomeroy: ["Pomeroy", -28.56, 30.43, "R33"], tugelaferry: ["Tugela Ferry", -28.75, 30.45, "R33"], greytown: ["Greytown", -29.06, 30.59, "R33"], vryheid: ["Vryheid", -27.77, 30.79, "R33 R34"],
  winterton: ["Winterton", -28.81, 29.53, "R600 R74"], champagne: ["Champagne Valley|Central Berg", -28.99, 29.37, "R600"], bergville: ["Bergville", -28.73, 29.35, "R74 R616"],
  boston: ["Boston", -29.68, 30.0, "R617"], bulwer: ["Bulwer", -29.8, 29.77, "R617"], underberg: ["Underberg", -29.79, 29.5, "R617"], himeville: ["Himeville", -29.75, 29.51, "R617"],
  richmondkzn: ["Richmond", -29.87, 30.27, "R56"], ixopo: ["Ixopo", -30.15, 30.06, "R56"], umzimkulu: ["Umzimkulu", -30.26, 29.94, "R56"],
  umhlanga: ["Umhlanga|Gateway", -29.726, 31.065, "N2 M4 M41"], kingshaka: ["King Shaka Airport|King Shaka|the airport", -29.61, 31.12, "N2 M4"], tongaat: ["Tongaat", -29.57, 31.12, "N2"],
  ballito: ["Ballito", -29.539, 31.214, "N2 M4"], kwadukuza: ["KwaDukuza|Stanger", -29.34, 31.29, "N2"], gingindlovu: ["Gingindlovu", -29.02, 31.58, "N2"],
  mtunzini: ["Mtunzini", -28.95, 31.75, "N2"], empangeni: ["Empangeni", -28.75, 31.89, "N2 R34"], esikhawini: ["Esikhawini", -28.88, 31.9, "N2"], richardsbay: ["Richards Bay", -28.78, 32.04, "R34"],
  mtubatuba: ["Mtubatuba", -28.42, 32.18, "N2 R618"], stlucia: ["St Lucia", -28.38, 32.41, "R618"],
  amanzimtoti: ["Amanzimtoti|Kingsburgh", -30.05, 30.88, "N2 R102"], umkomaas: ["Umkomaas", -30.2, 30.8, "N2 R102"], scottburgh: ["Scottburgh", -30.29, 30.75, "N2 R102"], umzinto: ["Umzinto", -30.31, 30.66, "N2"],
  hibberdene: ["Hibberdene", -30.58, 30.57, "N2 R102"], umtentwenit: ["Umtentweni", -30.71, 30.47, "N2"], portshepstone: ["Port Shepstone", -30.754, 30.43, "N2 R61 R102"],
  shellybeach: ["Shelly Beach|Izotsha", -30.80, 30.40, "R61 R620"], uvongo: ["Uvongo", -30.83, 30.39, "R61 R620"], margate: ["Margate", -30.86, 30.37, "R61 R620"], ramsgate: ["Ramsgate", -30.89, 30.34, "R61 R620"],
  southbroom: ["Southbroom", -30.92, 30.32, "R61 R620"], portedward: ["Port Edward", -31.05, 30.22, "R61"], bizana: ["Bizana", -30.86, 29.85, "R61"], flagstaff: ["Flagstaff", -31.08, 29.49, "R61"],
  lusikisiki: ["Lusikisiki", -31.37, 29.57, "R61"], portstjohns: ["Port St Johns", -31.63, 29.54, "R61"],
  harding: ["Harding", -30.58, 29.88, "N2"], kokstad: ["Kokstad", -30.55, 29.42, "N2 R56"], brooksnek: ["Brook's Nek", -30.62, 29.38, "N2"], mountayliff: ["Mount Ayliff", -30.81, 29.37, "N2"],
  mountfrere: ["Mount Frere|KwaBhaca", -30.91, 28.98, "N2"], qumbu: ["Qumbu", -31.16, 28.87, "N2"], mthatha: ["Mthatha", -31.589, 28.784, "N2 R61"], viedgesville: ["Viedgesville", -31.71, 28.69, "N2"],
  coffeebay: ["Coffee Bay", -31.98, 29.15, ""], dutywa: ["Dutywa", -32.1, 28.31, "N2"], butterworth: ["Butterworth", -32.33, 28.15, "N2"], keiriver: ["Great Kei River|Kei River", -32.51, 27.98, "N2"],
  eastlondon: ["East London", -33.015, 27.912, "N2 N6"], berlin: ["Berlin", -32.89, 27.58, "N2"], qonce: ["Qonce|King William's Town", -32.88, 27.4, "N2"], peddie: ["Peddie", -33.2, 27.12, "N2"],
  makhanda: ["Makhanda|Grahamstown", -33.31, 26.53, "N2"], n10junction: ["Where the N10 meets the N2", -33.655, 25.92, "N2 N10"], colchester: ["Colchester", -33.69, 25.82, "N2"], coega: ["Coega", -33.77, 25.68, "N2"],
  gqeberha: ["Gqeberha", -33.96, 25.6, "N2"], vanstadens: ["Van Stadens Bridge", -33.91, 25.2, "N2"], jbay: ["Jeffreys Bay|J-Bay", -34.05, 24.92, "N2"], humansdorp: ["Humansdorp", -34.03, 24.77, "N2"],
  stormsriver: ["Storms River", -33.97, 23.88, "N2"], bloukrans: ["Bloukrans Bridge", -33.97, 23.64, "N2"], plett: ["Plettenberg Bay|Plett", -34.05, 23.37, "N2"], knysna: ["Knysna", -34.036, 23.048, "N2"],
  sedgefield: ["Sedgefield", -34.02, 22.8, "N2"], wilderness: ["Wilderness", -33.99, 22.58, "N2"], kaaimans: ["Kaaimans Pass", -33.99, 22.55, "N2"], george: ["George", -33.963, 22.462, "N2 N9 N12"],
  hartenbos: ["Hartenbos", -34.12, 22.11, "N2 R102"], mosselbay: ["Mossel Bay", -34.18, 22.1, "N2 R102"], albertinia: ["Albertinia", -34.2, 21.58, "N2"], riversdale: ["Riversdale", -34.09, 21.26, "N2"], heidelbergwc: ["Heidelberg", -34.09, 20.96, "N2"],
  swellendam: ["Swellendam", -34.02, 20.44, "N2"], riviersonderend: ["Riviersonderend", -34.15, 19.91, "N2"], caledon: ["Caledon", -34.23, 19.43, "N2"], botrivier: ["Botrivier", -34.23, 19.21, "N2 R43"],
  houwhoek: ["Houwhoek Pass|Houw Hoek", -34.21, 19.15, "N2"], grabouw: ["Grabouw", -34.15, 19.02, "N2"], sirlowrys: ["Sir Lowry's Pass", -34.15, 18.93, "N2"], somersetwest: ["Somerset West", -34.08, 18.85, "N2 R44"],
  hermanus: ["Hermanus", -34.418, 19.235, "R43"], kleinmond: ["Kleinmond", -34.34, 19.03, "R44"], gordonsbay: ["Gordon's Bay", -34.16, 18.87, "R44"],
  noupoort: ["Noupoort", -31.19, 24.95, "N9"], middelburgec: ["Middelburg", -31.49, 25.01, "N9 N10"], cradock: ["Nxuba|Cradock", -32.17, 25.62, "N10 R61"], daggaboers: ["Daggaboers Nek", -32.45, 25.75, "N10"],
  cookhouse: ["Cookhouse", -32.74, 25.81, "N10"], olifantskop: ["Olifantskop Pass|Olifantskop", -33.3, 25.9, "N10"], paterson: ["Paterson", -33.43, 25.97, "N10"], deaar: ["De Aar", -30.65, 24.01, "N10"],
  graaffreinet: ["Graaff-Reinet", -32.25, 24.53, "N9 R61"], willowmore: ["Willowmore", -33.29, 23.49, "N9"], uniondale: ["Uniondale", -33.66, 23.13, "N9"],
  reddersburg: ["Reddersburg", -29.65, 26.17, "N6"], smithfield: ["Smithfield", -30.21, 26.53, "N6"], rouxville: ["Rouxville", -30.42, 26.83, "N6"], orangen6: ["Orange River", -30.68, 26.71, "N6"],
  aliwal: ["Aliwal North", -30.69, 26.71, "N6"], jamestown: ["Jamestown", -31.12, 26.81, "N6"], penhoek: ["Penhoek Pass|Penhoek", -31.45, 26.75, "N6"], komani: ["Komani|Queenstown", -31.9, 26.88, "N6 R61"],
  cathcart: ["Cathcart", -32.3, 27.14, "N6"], stutterheim: ["Stutterheim", -32.57, 27.42, "N6"],
  senekal: ["Senekal", -28.32, 27.62, "N5"], paulroux: ["Paul Roux", -28.3, 27.95, "N5"], bethlehem: ["Bethlehem", -28.23, 28.31, "N5 R26 R712"], kestell: ["Kestell", -28.31, 28.7, "N5"],
  frankfort: ["Frankfort", -27.28, 28.49, "R26"], reitz: ["Reitz", -27.8, 28.43, "R26"], clarens: ["Clarens", -28.51, 28.42, "R712 R711"], goldengate: ["Golden Gate", -28.51, 28.62, "R712"],
  soweto: ["Soweto", -26.25, 27.86, "N1 N12 M70"], potchefstroom: ["Potchefstroom", -26.71, 27.1, "N12"], klerksdorp: ["Klerksdorp", -26.85, 26.67, "N12"], wolmaransstad: ["Wolmaransstad", -27.2, 25.98, "N12"],
  bloemhof: ["Bloemhof", -27.65, 25.6, "N12"], christiana: ["Christiana", -27.91, 25.17, "N12"], warrenton: ["Warrenton", -28.11, 24.85, "N12 N18"], kimberley: ["Kimberley", -28.74, 24.77, "N8 N12"],
  vryburg: ["Vryburg", -26.96, 24.73, "N14 N18"], groblershoop: ["Groblershoop", -28.9, 21.98, "N8 N10"], upington: ["Upington", -28.45, 21.25, "N10 N14"], mahikeng: ["Mahikeng", -25.85, 25.64, "N18"],
  eastrand: ["East Rand|Benoni|Boksburg", -26.19, 28.3, "N12 R21 R24"], ogies: ["Ogies", -26.05, 29.05, "N12"], emalahleni: ["eMalahleni|Witbank", -25.871, 29.233, "N4 N12"], bronkhorstspruit: ["Bronkhorstspruit", -25.81, 28.74, "N4"],
  middelburgmp: ["Middelburg", -25.775, 29.464, "N4 N11"], alzu: ["Alzu Petroport", -25.75, 29.75, "N4"], belfast: ["Belfast|eMakhazeni", -25.69, 30.03, "N4 R540"], machadodorp: ["eNtokozweni|Machadodorp", -25.67, 30.25, "N4 R36"],
  schoemanskloof: ["Schoemanskloof", -25.45, 30.45, "R539 N4"], watervalboven: ["Waterval Boven", -25.65, 30.33, "N4"], ngodwana: ["Ngodwana", -25.58, 30.67, "N4"], montrose: ["Montrose", -25.46, 30.72, "N4 R539"],
  mbombela: ["Mbombela|Nelspruit", -25.475, 30.97, "N4 R40 R104 R37"], whiteriver: ["White River", -25.33, 31.01, "R40"], hazyview: ["Hazyview", -25.04, 31.13, "R40"], kaapmuiden: ["Kaapmuiden", -25.53, 31.31, "N4 R38"],
  malelane: ["Malelane", -25.48, 31.51, "N4"], komatipoort: ["Komatipoort", -25.43, 31.95, "N4"], lebombo: ["Lebombo|Ressano Garcia", -25.44, 31.98, "N4"], maputo: ["Maputo", -25.97, 32.57, "N4"],
  dullstroom: ["Dullstroom", -25.42, 30.11, "R540"], lydenburg: ["Mashishing|Lydenburg", -25.1, 30.45, "R540 R37 R36"], longtom: ["Long Tom Pass|Long Tom", -25.14, 30.62, "R37"], sabie: ["Sabie", -25.1, 30.78, "R37 R532"], graskop: ["Graskop", -24.93, 30.84, "R532"],
  lanseria: ["Lanseria", -25.94, 27.93, "R512 N14"], hartbeespoort: ["Hartbeespoort", -25.74, 27.85, "R512 N4"], britst: ["Brits", -25.63, 27.78, "N4 R511"], rustenburg: ["Rustenburg", -25.667, 27.242, "N4"], suncity: ["Sun City|Pilanesberg", -25.335, 27.093, "R556 R565"],
  yzerfontein: ["Yzerfontein", -33.34, 18.16, "R27 R315"], melkbos: ["Melkbosstrand", -33.72, 18.44, "R27"], tableview: ["Table View", -33.82, 18.49, "R27 M5 M14"], milnerton: ["Milnerton", -33.87, 18.5, "R27 M5"], langebaan: ["Langebaan", -33.09, 18.03, "R27"],
  bethal: ["Bethal", -26.45, 29.46, "N17"], ermelo: ["Ermelo", -26.52, 29.98, "N17 N11 N2"], chrissiesmeer: ["Chrissiesmeer", -26.28, 30.21, "N17"], oshoek: ["Oshoek", -26.21, 30.99, "N17"], pietretief: ["Piet Retief|eMkhondo", -27.0, 30.8, "N2"],
  pongola: ["Pongola", -27.38, 31.62, "N2"], hluhluwe: ["Hluhluwe", -28.02, 32.27, "N2 R22"], sodwana: ["Sodwana Bay", -27.54, 32.67, "R22"], hoedspruit: ["Hoedspruit", -24.35, 30.95, "R40 R527"], ohrigstad: ["Ohrigstad", -24.75, 30.56, "R36"],
  ventersdorp: ["Ventersdorp", -26.32, 26.82, "N14"], krugersdorp: ["Krugersdorp", -26.1, 27.77, "N14"], kuruman: ["Kuruman", -27.46, 23.43, "N14"], kathu: ["Kathu", -27.7, 23.05, "N14"],
  malmesbury: ["Malmesbury", -33.46, 18.73, "N7"], clanwilliam: ["Clanwilliam", -32.18, 18.89, "N7"], vanrhynsdorp: ["Vanrhynsdorp", -31.61, 18.74, "N7"], springbok: ["Springbok", -29.66, 17.89, "N7 N14"],
  // toll plazas (names without "Toll Plaza"); positions are close, not exact
  baobab: ["Baobab", -22.55, 30.02, "N1", 1], capricorn: ["Capricorn", -23.35, 29.75, "N1", 1], nyl: ["Nyl", -24.4, 28.85, "N1", 1], kranskop: ["Kranskop", -24.8, 28.4, "N1", 1], carousel: ["Carousel", -25.2, 28.3, "N1", 1], pumulani: ["Pumulani", -25.64, 28.27, "N1", 1],
  grasmere: ["Grasmere", -26.43, 27.88, "N1", 1], vaal: ["Vaal", -26.856, 27.635, "N1", 1], verkeerdevlei: ["Verkeerdevlei", -28.82, 26.6, "N1", 1], huguenot: ["Huguenot Tunnel|Huguenot", -33.74, 19.1, "N1", 1],
  mariannhill: ["Mariannhill", -29.82, 30.78, "N3", 1], mooiP: ["Mooi", -29.22, 30.0, "N3", 1], bergvilleramp: ["Ladysmith (N11) ramp|Bergville ramp", -28.589, 29.61, "N3 N11", 1], tugela: ["Tugela", -28.45, 29.56, "N3", 1], wilge: ["Wilge", -27.1, 28.62, "N3", 1], dehoek: ["De Hoek", -26.62, 28.42, "N3", 1],
  othongathi: ["oThongathi", -29.575, 31.14, "N2", 1], mvoti: ["Mvoti", -29.4, 31.27, "N2", 1], mtunziniP: ["Mtunzini Toll", -28.95, 31.74, "N2", 1], oribi: ["Oribi", -30.748, 30.434, "N2 R61", 1], tsitsikamma: ["Tsitsikamma", -33.98, 23.55, "N2", 1],
  diamondhill: ["Diamond Hill", -25.8, 28.5, "N4", 1], middelburgP: ["Middelburg Toll", -25.8, 29.4, "N4", 1], machado: ["Machado", -25.67, 30.2, "N4", 1], nkomazi: ["Nkomazi", -25.53, 31.36, "N4", 1],
  gosforth: ["Gosforth", -26.24, 28.13, "N17", 1], dalpark: ["Dalpark", -26.27, 28.3, "N17", 1], leandraP: ["Leandra", -26.37, 28.92, "N17", 1], trichardtP: ["Trichardt", -26.49, 29.25, "N17", 1], ermeloP: ["Ermelo Toll", -26.5, 29.85, "N17", 1]
};

/* Which places follow each other on the road. */
const CHAINS = [
  "beitbridge musina baobab soutpansberg makhado capricorn polokwane mokopane nyl modimolle kranskop belabela carousel hammanskraal pumulani pretoria centurion midrand joburg grasmere vaalriver vaal kroonstad ventersburg winburg verkeerdevlei bloem edenburg trompsburg springfontein orangen1 colesberg hanover richmondnc threesisters beaufortwest laingsburg touwsriver hexriver dedoorns worcester huguenot paarl bellville capetown",
  "durban westville pinetown mariannhill hammarsdale catoridge camperdown pmb townhill hilton howick mooiP mooiriver estcourt ladysmith tugela vanreenen harrismith warden wilge villiers dehoek heidelberg germiston joburg", "germiston pretoria",
  "ladysmith wasbank glencoe dundee nqutu", "estcourt winterton champagne", "howick boston bulwer underberg himeville", "pmb richmondkzn ixopo umzimkulu kokstad",
  "westville umhlanga kingshaka othongathi ballito mvoti kwadukuza gingindlovu mtunziniP mtunzini empangeni mtubatuba stlucia", "durban umhlanga", "empangeni richardsbay",
  "westville amanzimtoti umkomaas scottburgh hibberdene umtentwenit oribi portshepstone shellybeach uvongo margate ramsgate southbroom portedward bizana flagstaff lusikisiki portstjohns", "durban amanzimtoti",
  "portshepstone harding kokstad brooksnek mountayliff mountfrere qumbu mthatha viedgesville dutywa butterworth keiriver eastlondon berlin qonce peddie makhanda n10junction colchester coega gqeberha vanstadens jbay humansdorp stormsriver bloukrans tsitsikamma plett knysna sedgefield wilderness kaaimans george hartenbos mosselbay albertinia riversdale heidelbergwc swellendam riviersonderend caledon botrivier houwhoek grabouw sirlowrys somersetwest capetown",
  "viedgesville coffeebay", "botrivier hermanus", "capetown milnerton tableview melkbos yzerfontein langebaan",
  "colesberg noupoort middelburgec cradock daggaboers cookhouse olifantskop paterson n10junction", "middelburgec graaffreinet willowmore uniondale george",
  "bloem reddersburg smithfield rouxville orangen6 aliwal jamestown penhoek komani cathcart stutterheim eastlondon", "winburg senekal paulroux bethlehem kestell harrismith", "villiers frankfort reitz bethlehem clarens", 
  "joburg soweto potchefstroom klerksdorp wolmaransstad bloemhof christiana warrenton kimberley", "joburg eastrand ogies emalahleni",
  "pretoria diamondhill bronkhorstspruit emalahleni middelburgP middelburgmp alzu belfast machado machadodorp watervalboven ngodwana montrose mbombela kaapmuiden nkomazi malelane komatipoort lebombo", "machadodorp schoemanskloof montrose",
  "belfast dullstroom lydenburg longtom sabie graskop", "joburg lanseria hartbeespoort britst rustenburg suncity", "mbombela whiteriver hazyview", "lydenburg ohrigstad hoedspruit",
  "joburg gosforth dalpark leandraP trichardtP bethal ermeloP ermelo chrissiesmeer oshoek", "ermelo pietretief pongola hluhluwe mtubatuba", "hluhluwe sodwana",
  "joburg krugersdorp ventersdorp vryburg kuruman kathu upington", "capetown malmesbury clanwilliam vanrhynsdorp springbok"
];
/* Plazas that sit beside a town: which of the two comes first isn't worth arguing about. */
const TIES = [["tugela", "ladysmith"], ["mooiP", "mooiriver"], ["othongathi", "tongaat"], ["mvoti", "kwadukuza"], ["oribi", "portshepstone"], ["tsitsikamma", "bloukrans"], ["townhill", "hilton"], ["townhill", "pmb"], ["hexriver", "dedoorns"], ["machado", "machadodorp"], ["mtunziniP", "mtunzini"], ["orangen6", "aliwalx"], ["verkeerdevlei", "brandfort"], ["parys", "vaal"], ["parys", "vaalriver"], ["nyl", "mookgophong"]];
/* Places a little off the road, and the stop on the road they belong to. */
const BESIDE = { brandfort: "verkeerdevlei", parys: "vaal", mookgophong: "nyl", tongaat: "othongathi", bergville: "winterton", esikhawini: "empangeni", umzinto: "scottburgh", goldengate: "clarens", brits: "britst" };

/* Ends of a trip where the guide's own place name isn't one of the keys above. */
const ENDS = { southcoast: "margate", gardenroute: "knysna", kruger: "malelane", panorama: "graskop", drakensberg: "champagne", eswatini: "oshoek", hipark: "mtubatuba" };
/* Trips where the shortest road isn't the one the guide is about. */
const VIA = { "joburg-gqeberha": ["cradock"], "joburg-jbay": ["cradock"], "joburg-eastlondon": ["aliwal"], "bloem-durban": ["bethlehem"], "joburg-clarens": ["reitz"], "joburg-mthatha": ["ixopo"], "joburg-suncity": ["hartbeespoort"], "joburg-mbombela": ["watervalboven"], "joburg-lebombo": ["watervalboven"], "pretoria-kruger": ["watervalboven"], "capetown-gqeberha": ["george"], "joburg-george": ["graaffreinet"], "durban-portstjohns": ["portedward"], "durban-eastlondon": ["portshepstone"], "durban-coffeebay": ["portshepstone"], "durban-mthatha": ["portshepstone"], "joburg-capetown": ["beaufortwest"], "joburg-sodwana": ["pongola"] };
/* Tolls paid because of where you turn off. */
const TURNS = [
  { at: "ladysmith", from: ["estcourt"], to: ["wasbank"], add: "bergvilleramp", source: "n3" },
  { at: "portshepstone", from: ["oribi"], to: ["harding"], swap: ["oribi", "oribiN"], source: "who", unsure: true }
];
/* Road distances from another site: [km]. Only used as a second opinion. */
const KM = { "joburg-southcoast": 696, "durban-southcoast": 138, "durban-eastlondon": 652, "joburg-eastlondon": 958, "joburg-mbombela": 344, "joburg-lebombo": 450, "pretoria-polokwane": 267, "joburg-kimberley": 480, "durban-drakensberg": 214, "capetown-hermanus": 119, "gqeberha-eastlondon": 289, "durban-ballito": 47 };
/* Passes and hills: the place at the top end. Driving towards it is up. */
const HILLS = { townhill: "hilton", vanreenen: "harrismith", hexriver: "touwsriver", sirlowrys: "grabouw" };
/* Provinces each border landmark lies between. */
const BORDERS = { vanreenen: ["KwaZulu-Natal", "Free State"] };
const OLD_NAMES = [
  ["William Nicol", "Winnie Mandela Drive (renamed September 2023)"],
  ["Eastern Boulevard", "Nelson Mandela Boulevard (renamed July 2011)"]
];
/* Roads and passes with a name, and their number. */
const NAMED = { "John Ross Parkway": "R34", "Long Tom Pass": "R37", "Du Toitskloof Pass": "R101", "Clarence Drive": "R44", "Voortrekker Road": "R102", "Beyers Naude Drive": "M5", "Koeberg Road": "M58", "Durban Road": "R302", "Fields Hill": "M13", "King Cetshwayo Highway": "M13", "Soweto Highway": "M70", "Main Road": "M4" };
const FIXED = {
  helpline: "0800 63 43 57", etolls: "April 2024",
  schools: { close: [9, "December", 2026], open: [13, "January", 2027] },
  whales: [6, 11], hours: { lebombo: 24, beitbridge: 24 }
};
const PROVINCES = ["KwaZulu-Natal", "Free State", "Gauteng", "Mpumalanga", "Limpopo", "North West", "Northern Cape", "Eastern Cape", "Western Cape"];
module.exports = { SOURCES, FEES, FEES_UNTIL, P, CHAINS, TIES, BESIDE, ENDS, VIA, TURNS, KM, HILLS, BORDERS, OLD_NAMES, NAMED, FIXED, PROVINCES };
