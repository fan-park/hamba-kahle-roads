/* Hamba Kahle Roads — built-in route guides.
   General road knowledge for popular long-distance trips and daily commutes, written once and shown for free.
   Live driver reports on each route's roads are added on top by app.js.
   Last checked: October 2026. Review these every few months: plazas, closures and road layouts change.

   Each guide is written in one direction (from a → b). The site reverses it automatically
   when someone drives the other way. Leg names must use the form "X to Y". */

window.HKR_PLACES = {
  joburg:      ["johannesburg", "joburg", "jozi", "jhb", "egoli", "randburg", "midrand", "or tambo", "or tambo airport", "northcliff", "melville", "parktown"],
  jhbcbd:      ["johannesburg cbd", "joburg cbd", "jhb cbd", "johannesburg city", "braamfontein", "marshalltown", "newtown", "maboneng"],
  sandton:     ["sandton", "rosebank", "sandton city", "bryanston", "morningside", "sunninghill", "woodmead", "illovo"],
  soweto:      ["soweto", "orlando", "diepkloof", "meadowlands", "dobsonville", "protea glen", "jabulani", "pimville", "naledi", "zola"],
  eastrand:    ["east rand", "ekurhuleni", "boksburg", "benoni", "kempton park", "germiston", "edenvale", "alberton", "brakpan", "springs", "bedfordview", "tembisa"],
  westrand:    ["west rand", "roodepoort", "krugersdorp", "mogale city", "florida", "randfontein", "honeydew", "constantia kloof", "weltevreden park"],
  pretoria:    ["pretoria", "tshwane", "pta", "menlyn", "hatfield", "brooklyn", "lynnwood", "pretoria east"],
  centurion:   ["centurion", "irene", "midstream", "lyttelton", "highveld", "eldoraigne", "olievenhoutbosch"],
  ptacbd:      ["pretoria cbd", "pretoria central", "pretoria city", "arcadia", "sunnyside", "union buildings", "salvokop"],
  durban:      ["durban", "dbn", "ethekwini"],
  dbncbd:      ["durban cbd", "durban central", "durban city", "durban city centre", "berea", "morningside durban", "glenwood", "point waterfront"],
  umhlanga:    ["umhlanga", "umhlanga rocks", "umhlanga ridge", "la lucia", "gateway", "mount edgecombe", "durban north", "sibaya"],
  pinetown:    ["pinetown", "westville", "new germany", "kloof", "hillcrest", "gillitts", "queensburgh", "cowies hill"],
  umlazi:      ["umlazi", "isipingo", "lamontville", "prospecton", "chatsworth"],
  pmb:         ["pietermaritzburg", "pmb", "maritzburg", "msunduzi", "hilton", "howick", "camperdown", "cato ridge"],
  capetown:    ["cape town", "ct", "kaapstad", "cape town cbd", "cape town city centre", "city bowl", "sea point", "green point", "camps bay", "tamboerskloof", "gardens", "cape town city", "foreshore", "woodstock", "v&a waterfront", "waterfront"],
  ctairport:   ["cape town airport", "cape town international", "cape town international airport", "cpt", "ct airport"],
  bellville:   ["bellville", "brackenfell", "kuils river", "parow", "goodwood", "tyger valley", "northern suburbs", "kraaifontein", "edgemead", "plattekloof"],
  southern:    ["southern suburbs", "claremont", "rondebosch", "newlands", "wynberg", "constantia", "tokai", "kenilworth", "bergvliet", "plumstead", "observatory", "muizenberg", "retreat"],
  khayelitsha: ["khayelitsha", "mitchells plain", "mitchell's plain", "philippi", "gugulethu", "nyanga", "blue downs", "delft"],
  tableview:   ["table view", "blouberg", "bloubergstrand", "milnerton", "parklands", "sunningdale", "big bay", "melkbosstrand", "west beach"],
  bloem:       ["bloemfontein", "bloem", "mangaung"],
  polokwane:   ["polokwane", "pietersburg", "mokopane"],
  kruger:      ["kruger", "kruger park", "kruger national park", "malelane", "malalane", "marloth park", "crocodile bridge"],
  panorama:    ["dullstroom", "graskop", "sabie", "panorama route", "lydenburg", "mashishing", "pilgrim's rest", "pilgrims rest", "blyde river canyon", "god's window"],
  suncity:     ["sun city", "pilanesberg", "rustenburg", "hartbeespoort", "harties"],
  gqeberha:    ["gqeberha", "port elizabeth", "pe", "nelson mandela bay", "kariega", "uitenhage"],
  drakensberg: ["drakensberg", "berg", "champagne valley", "winterton", "bergville", "central berg", "cathedral peak", "royal natal"],
  ballito:     ["ballito", "salt rock", "umhlali", "north coast", "kwadukuza", "stanger", "zimbali", "king shaka airport", "king shaka"],
  southcoast:  ["margate", "south coast", "port shepstone", "shelly beach", "scottburgh", "uvongo", "ramsgate", "southbroom", "hibberdene", "umkomaas", "amanzimtoti"],
  eastlondon:  ["east london", "el", "buffalo city", "gonubie"],
  gardenroute: ["garden route", "knysna", "wilderness", "plettenberg bay", "plett", "sedgefield"],
  hermanus:    ["hermanus", "overberg", "kleinmond", "stanford", "gansbaai"],
  durbanville: ["durbanville", "durbanville hills", "durbanville wine valley", "durbanville winelands", "loch lynne", "lochlynne", "loch lynne wine estate", "loch lynne estate", "diemersdal", "meerendal", "nitida", "de grendel", "hillcrest estate", "altydgedacht", "bloemendal", "d'aria"],
  mbombela:    ["mbombela", "nelspruit", "white river", "kmia", "kruger mpumalanga airport"],
  portedward:  ["port edward", "wild coast sun", "wild coast casino", "munster", "trafalgar", "palm beach", "leisure bay"],
  mosselbay:   ["mossel bay", "mosselbaai", "hartenbos", "dana bay", "klein brak", "groot brak", "great brak"],
  clarens:     ["clarens", "golden gate", "golden gate highlands", "fouriesburg"],
  beitbridge:  ["beitbridge", "beit bridge", "musina", "messina", "zimbabwe border", "makhado", "louis trichardt"],
  mthatha:     ["mthatha", "umtata", "kwabhaca", "mount frere", "mount ayliff", "qumbu"],
  kimberley:   ["kimberley", "the big hole", "warrenton", "christiana"],
  richardsbay: ["richards bay", "rbay", "meerensee", "empangeni", "esikhawini", "umhlathuze"],
  lebombo:     ["komatipoort", "lebombo", "lebombo border", "ressano garcia", "maputo", "mozambique border"],
  underberg:   ["underberg", "himeville", "sani pass", "southern drakensberg", "southern berg", "bulwer"],
  stellenbosch:["stellenbosch", "stellies", "winelands", "somerset west"],
  langebaan:   ["langebaan", "west coast", "west coast national park", "saldanha", "paternoster", "velddrif", "yzerfontein", "jacobsbaai"],
  dundee:      ["dundee", "glencoe", "dannhauser", "wasbank"],
  nqutu:       ["nqutu", "isandlwana", "nondweni"],
  jbay:        ["jeffreys bay", "jeffrey's bay", "j-bay", "jbay", "humansdorp", "st francis bay", "cape st francis"],
  coffeebay:   ["coffee bay", "hole in the wall", "mdumbi", "mqanduli"],
  portstjohns: ["port st johns", "port saint johns", "port st. johns", "psj", "lusikisiki", "second beach", "wild coast", "mzimvubu"],
  stlucia:     ["st lucia", "saint lucia", "st. lucia", "mtubatuba", "isimangaliso", "cape vidal", "elephant coast"],
  george:      ["george", "george airport", "herolds bay", "victoria bay"],
  hazyview:    ["hazyview", "skukuza", "phabeni", "phabeni gate", "paul kruger gate", "numbi", "numbi gate", "kiepersol"],
  hoedspruit:  ["hoedspruit", "orpen", "orpen gate", "timbavati", "klaserie", "balule", "maruleng"],
  sodwana:     ["sodwana bay", "sodwana", "mbazwana"],
  hipark:      ["hluhluwe", "hluhluwe-imfolozi", "hluhluwe imfolozi", "hluhluwe-umfolozi", "hluhluwe umfolozi", "hluhluwe game reserve", "imfolozi", "umfolozi", "hilltop camp", "mpila", "nyalazi gate", "memorial gate"],
  eswatini:    ["eswatini", "swaziland", "oshoek", "oshoek border", "ngwenya", "eswatini border", "swaziland border", "mbabane", "manzini", "ezulwini"],
  upington:    ["upington", "kakamas", "keimoes", "augrabies", "augrabies falls", "kgalagadi", "kathu", "kuruman"],
  springbok:   ["springbok", "namaqualand", "vioolsdrif", "namibia border", "kamieskroon", "garies", "vanrhynsdorp", "clanwilliam", "citrusdal", "cederberg"]
};

/* Suburbs and areas inside a bigger city. A trip from a suburb uses the city's guide
   when there's no guide for the suburb itself (e.g. Soweto to Durban uses Johannesburg to Durban). */
window.HKR_PLACE_PARENT = {
  jhbcbd: "joburg", sandton: "joburg", soweto: "joburg", eastrand: "joburg", westrand: "joburg",
  centurion: "pretoria", ptacbd: "pretoria",
  dbncbd: "durban", umhlanga: "durban", pinetown: "durban", umlazi: "durban",
  bellville: "capetown", southern: "capetown", khayelitsha: "capetown", tableview: "capetown"
};

/* How each place is shown in the typing suggestions. */
window.HKR_PLACE_LABELS = {
  joburg: "Johannesburg", jhbcbd: "Johannesburg CBD", sandton: "Sandton", soweto: "Soweto", eastrand: "East Rand", westrand: "West Rand",
  pretoria: "Pretoria", centurion: "Centurion", ptacbd: "Pretoria CBD",
  durban: "Durban", dbncbd: "Durban CBD", umhlanga: "Umhlanga", pinetown: "Pinetown", umlazi: "Umlazi", pmb: "Pietermaritzburg",
  capetown: "Cape Town", ctairport: "Cape Town Airport", bellville: "Bellville", southern: "Southern Suburbs",
  khayelitsha: "Khayelitsha & Mitchells Plain", tableview: "Table View",
  bloem: "Bloemfontein", polokwane: "Polokwane", kruger: "Kruger Park (Malelane)", panorama: "Dullstroom & Graskop", suncity: "Sun City",
  gqeberha: "Gqeberha (Port Elizabeth)", drakensberg: "Drakensberg", ballito: "Ballito", southcoast: "South Coast (Margate)",
  eastlondon: "East London", gardenroute: "Garden Route (Knysna)", hermanus: "Hermanus", stellenbosch: "Stellenbosch", durbanville: "Durbanville Winelands", mbombela: "Mbombela (Nelspruit)", portedward: "Port Edward", mosselbay: "Mossel Bay", clarens: "Clarens", beitbridge: "Beitbridge (Zimbabwe border)", mthatha: "Mthatha", kimberley: "Kimberley", richardsbay: "Richards Bay", lebombo: "Komatipoort (Lebombo border)", underberg: "Underberg", langebaan: "Langebaan (West Coast)",
  dundee: "Dundee", nqutu: "Nqutu", stlucia: "St Lucia", portstjohns: "Port St Johns", jbay: "Jeffreys Bay", coffeebay: "Coffee Bay",
  george: "George", hazyview: "Hazyview", hoedspruit: "Hoedspruit", sodwana: "Sodwana Bay", hipark: "Hluhluwe-iMfolozi Park", eswatini: "Eswatini (Oshoek border)", upington: "Upington", springbok: "Springbok"
};

window.HKR_ROUTES = [
/* 1 */ {
  id: "durban-joburg", a: ["durban"], b: ["joburg", "pretoria"],
  title: "Durban to Johannesburg", route: "N3 via Pietermaritzburg, Harrismith and Heidelberg", distanceKm: 570, driveTime: "6–7 hours",
  roads: ["N3"], places: ["Pinetown", "Pietermaritzburg", "Howick", "Mooi River", "Estcourt", "Ladysmith", "Van Reenen", "Harrismith", "Villiers", "Heidelberg"],
  summary: "The N3 toll route: steep climbs out of Durban, Van Reenen's Pass into the Free State, then a long, fast run to Gauteng.",
  before: [
    "Have a card or cash ready for five mainline toll plazas.",
    "Save the N3 Helpline: 0800 63 43 57 (24 hours).",
    "Try to cross Van Reenen's Pass in daylight; mist is common.",
    "Check @N3Route on X for closures before you leave, especially on holiday weekends.",
    "Plan a break at Harrismith, roughly halfway."
  ],
  legs: [
    { name: "Durban to Pietermaritzburg", items: [
      { kind: "toll", title: "Mariannhill Toll Plaza", detail: "First mainline plaza, near Pinetown. Queues build on Friday afternoons and before long weekends." },
      { kind: "hazard", title: "Steep hills around Pinetown", detail: "Loaded trucks crawl uphill and brake hard going down. Keep a big gap and don't sit beside them." },
      { kind: "lane", title: "Pietermaritzburg bypass", detail: "The N3 skirts the city with several exits close together. Stay in the through lanes unless you're stopping." }
    ]},
    { name: "Pietermaritzburg to Ladysmith", items: [
      { kind: "hazard", title: "Town Hill", detail: "Long, steep hill between Pietermaritzburg and Hilton/Howick. Slow trucks, and often misty early in the morning." },
      { kind: "toll", title: "Mooi Toll Plaza", detail: "Mainline plaza near Mooi River. The Mooi River off-ramps are tolled too." },
      { kind: "fuel", title: "Stops at Mooi River and Estcourt", detail: "Large 24-hour fuel and food stops. A good break before the pass." },
      { kind: "toll", title: "Tugela Toll Plaza", detail: "Mainline plaza near Ladysmith." }
    ]},
    { name: "Ladysmith to Harrismith", items: [
      { kind: "hazard", title: "Van Reenen's Pass", detail: "Steep, winding pass between KwaZulu-Natal and the Free State, and a major truck route. Expect slow trucks and breakdowns; stay patient and don't tailgate." },
      { kind: "weather", title: "Mist, and snow in winter", detail: "Thick mist is common on the pass. Snow can close it on cold winter days. Check @N3Route before you set off." },
      { kind: "safety", title: "Stuck on the pass?", detail: "Call the N3 Helpline rather than walking along the road. Switch on hazards and stay behind the barrier if you can." },
      { kind: "fuel", title: "Harrismith", detail: "Big 24-hour fuel and food stops just off the N3. Roughly halfway." }
    ]},
    { name: "Harrismith to Johannesburg", items: [
      { kind: "toll", title: "Wilge Toll Plaza", detail: "Mainline plaza on the Free State stretch between Harrismith and Villiers." },
      { kind: "hazard", title: "Long, straight Free State roads", detail: "Fatigue is the main risk here. Swap drivers or stop if you feel drowsy." },
      { kind: "toll", title: "De Hoek Toll Plaza", detail: "The last plaza, just before Heidelberg. After Heidelberg the N3 is toll-free." },
      { kind: "lane", title: "Joburg end", detail: "Traffic builds around Alberton and Germiston. Know whether you need the N12, N17, R24 to OR Tambo, or Buccleuch before you get there." }
    ]}
  ]
},
/* 2 */ {
  id: "joburg-capetown", a: ["joburg", "pretoria"], b: ["capetown"],
  title: "Johannesburg to Cape Town", route: "N1 via Bloemfontein, Colesberg and Beaufort West", distanceKm: 1400, driveTime: "14–16 hours",
  roads: ["N1"], places: ["Grasmere", "Parys", "Kroonstad", "Winburg", "Bloemfontein", "Colesberg", "Hanover", "Richmond", "Three Sisters", "Beaufort West", "Laingsburg", "Touws River", "De Doorns", "Worcester", "Paarl"],
  summary: "About 1,400 km on the N1 through the Free State and Karoo. Most people split it over two days or start very early with two drivers.",
  before: [
    "Have a card or cash ready for four toll plazas: Grasmere, Vaal, Verkeerdevlei and the Huguenot Tunnel.",
    "Plan fuel stops; towns in the Karoo are far apart.",
    "Consider an overnight stop in Colesberg or Beaufort West.",
    "Check all tyres, including the spare.",
    "Pack water and snacks for the long empty stretches."
  ],
  legs: [
    { name: "Johannesburg to Bloemfontein", items: [
      { kind: "toll", title: "Grasmere Toll Plaza", detail: "South of Joburg, near Ennerdale." },
      { kind: "toll", title: "Vaal Toll Plaza", detail: "Near Parys, just before the Vaal River." },
      { kind: "fuel", title: "Kroonstad and Ventersburg", detail: "Fuel stops just off the N1, which bypasses most towns." },
      { kind: "toll", title: "Verkeerdevlei Toll Plaza", detail: "Between Winburg and Bloemfontein, near Brandfort." }
    ]},
    { name: "Bloemfontein to Colesberg", items: [
      { kind: "lane", title: "Bloemfontein western bypass", detail: "The N1 skirts the city to the west. Stay on the N1 unless you're stopping in town." },
      { kind: "fuel", title: "Small Free State towns", detail: "Springfontein, Trompsburg and Edenburg have fuel, but fill up before your tank runs low." },
      { kind: "fuel", title: "Colesberg", detail: "Popular overnight and fuel stop just before the Orange River and the Northern Cape." }
    ]},
    { name: "Colesberg to Beaufort West", items: [
      { kind: "hazard", title: "Empty Karoo stretches", detail: "Long gaps between Hanover, Richmond and Three Sisters. Refuel when you're at half a tank." },
      { kind: "weather", title: "Karoo extremes", detail: "Very hot summer afternoons and freezing winter nights. Carry water and a warm layer." },
      { kind: "tip", title: "Three Sisters junction", detail: "The N12 to Kimberley joins here. Beaufort West is about 75 km further." }
    ]},
    { name: "Beaufort West to Cape Town", items: [
      { kind: "hazard", title: "Beaufort West to Laingsburg", detail: "About 200 km with few stops, known for fatigue-related crashes. Rest before you start it." },
      { kind: "hazard", title: "Hex River Pass", detail: "Long, steep pass between the Karoo and the Hex River Valley near De Doorns. Use a lower gear downhill and watch for slow trucks uphill." },
      { kind: "toll", title: "Huguenot Tunnel", detail: "Tolled tunnel near Paarl. The free Du Toitskloof Pass (R101) goes over the mountain instead but is slower and steep." },
      { kind: "lane", title: "Cape Town end", detail: "Traffic is heavy between Paarl and Cape Town through Bellville. Avoid the morning and late-afternoon peaks if you can." }
    ]}
  ]
},
/* 3 */ {
  id: "joburg-bloem", a: ["joburg", "pretoria"], b: ["bloem"],
  title: "Johannesburg to Bloemfontein", route: "N1 via Parys and Kroonstad", distanceKm: 400, driveTime: "About 4 hours",
  roads: ["N1"], places: ["Grasmere", "Parys", "Kroonstad", "Ventersburg", "Winburg", "Brandfort"],
  summary: "A straightforward N1 run with three toll plazas and long, straight Free State stretches.",
  before: [
    "Have a card or cash ready for Grasmere, Vaal and Verkeerdevlei toll plazas.",
    "Fill up before you leave or at Kroonstad.",
    "Leave early on Friday to beat Joburg traffic on the Western Bypass."
  ],
  legs: [
    { name: "Johannesburg to Kroonstad", items: [
      { kind: "lane", title: "Joburg Western Bypass", detail: "Heavy traffic past Randburg and Roodepoort at peak times. Follow the N1 signs for your direction." },
      { kind: "toll", title: "Grasmere Toll Plaza", detail: "South of Joburg, near Ennerdale." },
      { kind: "toll", title: "Vaal Toll Plaza", detail: "Near Parys, just before the Vaal River." },
      { kind: "fuel", title: "Kroonstad", detail: "Main fuel and food stop, about halfway." }
    ]},
    { name: "Kroonstad to Bloemfontein", items: [
      { kind: "hazard", title: "Straight, quiet roads", detail: "Fatigue and speeding are the main risks. Watch for slow farm vehicles joining." },
      { kind: "toll", title: "Verkeerdevlei Toll Plaza", detail: "Between Winburg and Bloemfontein, near Brandfort." },
      { kind: "lane", title: "Bloemfontein bypass", detail: "The N1 skirts the city to the west. Take the right exit for your suburb." }
    ]}
  ]
},
/* 4 */ {
  id: "pretoria-joburg", a: ["pretoria"], b: ["joburg"],
  title: "Pretoria to Johannesburg", route: "N1 (Ben Schoeman) via Centurion and Midrand", distanceKm: 55, driveTime: "45 minutes to 1½ hours",
  roads: ["N1", "N14", "M1", "R21", "R55"], places: ["Centurion", "Brakfontein", "Midrand", "Buccleuch", "Sandton", "Allandale"],
  summary: "One of the busiest roads in the country. When you leave matters more than which way you go.",
  before: [
    "Leave before 6:00 or after 9:00 in the morning if you can.",
    "Check for crashes before you leave; one incident can add an hour.",
    "E-tolls ended in April 2024, so you don't need an e-tag on this route.",
    "On very bad days, the Gautrain is often quicker."
  ],
  legs: [
    { name: "Pretoria to Midrand", items: [
      { kind: "lane", title: "Brakfontein interchange (Centurion)", detail: "The N1 bypass and the N14 Ben Schoeman split here. Get into the right lane early; late lane changes cause crashes." },
      { kind: "hazard", title: "Peak-hour crawl", detail: "Southbound jams in the morning and northbound in the afternoon. Keep a safe gap; rear-end crashes are common." },
      { kind: "tip", title: "Alternatives", detail: "The R21 is better for OR Tambo and the East Rand. The R55 can help for Kyalami and Sunninghill." }
    ]},
    { name: "Midrand to Johannesburg", items: [
      { kind: "lane", title: "Buccleuch interchange", detail: "The N1, N3 and M1 meet here and the signs come quickly. Choose your lane well before the interchange." },
      { kind: "tip", title: "M1 for Sandton and the CBD", detail: "The M1 South takes you past Sandton into the city. Expect queues at the Grayston and Corlett off-ramps at peak times." },
      { kind: "safety", title: "Robots out on off-ramps", detail: "During power cuts, treat dead traffic lights as a four-way stop and watch for cars that don't." }
    ]}
  ]
},
/* 5 */ {
  id: "pretoria-polokwane", a: ["pretoria", "joburg"], b: ["polokwane"],
  title: "Pretoria to Polokwane", route: "N1 via Bela-Bela, Modimolle and Mokopane", distanceKm: 270, driveTime: "About 3 hours",
  roads: ["N1"], places: ["Pumulani", "Hammanskraal", "Bela-Bela", "Modimolle", "Mookgophong", "Mokopane"],
  summary: "Freeway most of the way to Modimolle, then single carriageway with four toll plazas in total.",
  before: [
    "Have a card or cash ready for Pumulani, Carousel, Kranskop and Nyl toll plazas.",
    "Expect very heavy traffic before long weekends and school holidays.",
    "Fill up at Bela-Bela or Modimolle if you're low."
  ],
  legs: [
    { name: "Pretoria to Bela-Bela", items: [
      { kind: "toll", title: "Pumulani Toll Plaza", detail: "Just north of Pretoria, past the N4 split." },
      { kind: "hazard", title: "Hammanskraal stretch", detail: "Busy taxi traffic and pedestrians near the exits. Watch for vehicles stopping on the shoulder." },
      { kind: "toll", title: "Carousel Toll Plaza", detail: "Between Hammanskraal and Bela-Bela." }
    ]},
    { name: "Bela-Bela to Mokopane", items: [
      { kind: "toll", title: "Kranskop Toll Plaza", detail: "Between Bela-Bela and Modimolle." },
      { kind: "hazard", title: "Freeway ends at Modimolle", detail: "The road narrows to single carriageway. Overtake only where you can see well ahead, and watch for slow trucks." },
      { kind: "toll", title: "Nyl Toll Plaza", detail: "Between Modimolle and Mokopane." }
    ]},
    { name: "Mokopane to Polokwane", items: [
      { kind: "safety", title: "Animals and pedestrians at night", detail: "Livestock and people walking near settlements are hard to see after dark. Slow down." },
      { kind: "lane", title: "Polokwane eastern bypass", detail: "The N1 now bypasses the city centre. Take the right exit for town or keep going for Makhado and the border." }
    ]}
  ]
},
/* 6 */ {
  id: "pretoria-kruger", a: ["pretoria", "joburg"], b: ["kruger"],
  title: "Pretoria to Kruger (Malelane)", route: "N4 via eMalahleni, Middelburg and Mbombela", distanceKm: 430, driveTime: "4½–5 hours",
  roads: ["N4", "N12", "R539"], places: ["Bronkhorstspruit", "eMalahleni", "Witbank", "Middelburg", "Belfast", "eMakhazeni", "Machadodorp", "eNtokozweni", "Waterval Boven", "Ngodwana", "Mbombela", "Nelspruit", "Kaapmuiden", "Malelane"],
  summary: "The N4 Maputo Corridor: fast highveld freeway, then a winding descent through the Elands River valley into the Lowveld.",
  before: [
    "Have a card or cash ready for toll plazas: Diamond Hill, Middelburg, Machado and Nkomazi.",
    "Check Kruger gate closing times for your month and arrive well before; gates don't wait.",
    "Coming from Joburg, the N12 links to the N4 at eMalahleni.",
    "Expect heavy truck traffic all the way to the border."
  ],
  legs: [
    { name: "Pretoria to eMalahleni", items: [
      { kind: "toll", title: "Diamond Hill Toll Plaza", detail: "On the stretch between Pretoria and Bronkhorstspruit." },
      { kind: "hazard", title: "Coal trucks", detail: "Heavy truck traffic around eMalahleni and Middelburg. Watch for trucks pulling out slowly." },
      { kind: "tip", title: "Coming from Joburg", detail: "The N12 joins the N4 at eMalahleni." }
    ]},
    { name: "eMalahleni to eNtokozweni", items: [
      { kind: "toll", title: "Middelburg Toll Plaza", detail: "Just before the first Middelburg off-ramp." },
      { kind: "weather", title: "Highveld mist around Belfast", detail: "Thick mist is common between Middelburg and eNtokozweni, especially early morning. Lights on, speed down." },
      { kind: "toll", title: "Machado Toll Plaza", detail: "Near eNtokozweni (Machadodorp)." }
    ]},
    { name: "eNtokozweni to Mbombela", items: [
      { kind: "hazard", title: "Elands River valley", detail: "Winding road through Waterval Boven, including a short tunnel. Trucks are slow uphill and brake hard downhill." },
      { kind: "tip", title: "Schoemanskloof shortcut", detail: "The R539 is shorter but steep and slower behind trucks. The N4 is usually the easier drive." },
      { kind: "lane", title: "Mbombela northern bypass", detail: "Keep to the N4 bypass unless you're stopping in town. For Hazyview and the Numbi or Phabeni gates, take the R40." }
    ]},
    { name: "Mbombela to Malelane", items: [
      { kind: "toll", title: "Nkomazi Toll Plaza", detail: "Just east of Kaapmuiden." },
      { kind: "safety", title: "Single-lane sections with trucks", detail: "Overtake only with a clear view. Border-bound trucks are heavy and slow on climbs." },
      { kind: "tip", title: "Kruger gates off the N4", detail: "Malelane Gate is near Malelane. Crocodile Bridge Gate is near Komatipoort, further east." }
    ]}
  ]
},
/* 7 */ {
  id: "joburg-panorama", a: ["joburg", "pretoria"], b: ["panorama"],
  title: "Johannesburg to Dullstroom and Graskop", route: "N12/N4 to Belfast, then R540 and Long Tom Pass", distanceKm: 390, driveTime: "4½–5 hours to Graskop",
  roads: ["N12", "N4", "R540", "R37", "R532"], places: ["eMalahleni", "Middelburg", "Belfast", "eMakhazeni", "Dullstroom", "Lydenburg", "Mashishing", "Long Tom", "Sabie", "Graskop"],
  summary: "Highveld freeway to Belfast, then cooler, misty mountain roads through Dullstroom and over Long Tom Pass.",
  before: [
    "Have a card or cash ready for the Middelburg toll plaza (and Diamond Hill if you start in Pretoria).",
    "Fill up in Dullstroom or Mashishing; mountain stretches have few stops.",
    "Pack a warm layer; Dullstroom is cold even in summer evenings.",
    "Plan viewpoints for the morning; afternoon mist often hides the views."
  ],
  legs: [
    { name: "Johannesburg to Belfast", items: [
      { kind: "lane", title: "N12 between Joburg and eMalahleni", detail: "The N12 links Joburg to the N4 at eMalahleni." },
      { kind: "toll", title: "Middelburg Toll Plaza", detail: "On the N4 just before Middelburg." },
      { kind: "weather", title: "Mist around Belfast", detail: "Common, especially early morning. Lights on, speed down." }
    ]},
    { name: "Belfast to Dullstroom", items: [
      { kind: "hazard", title: "R540 rural road", detail: "Single carriageway with potholes in places. Slow down and keep a gap so you can see them." },
      { kind: "tip", title: "Weekend traffic in Dullstroom", detail: "The main road through town gets busy on weekends. Park off the main street." }
    ]},
    { name: "Dullstroom to Graskop", items: [
      { kind: "hazard", title: "Long Tom Pass (R37)", detail: "Steep, winding pass from Mashishing to Sabie with trucks and frequent mist. Use a low gear on the way down." },
      { kind: "safety", title: "Viewpoint parking", detail: "Don't leave valuables visible at viewpoints and lock up, even for a quick photo." },
      { kind: "fuel", title: "Sabie and Graskop", detail: "Fuel and food in both towns." }
    ]}
  ]
},
/* 8 */ {
  id: "joburg-suncity", a: ["joburg", "pretoria"], b: ["suncity"],
  title: "Johannesburg to Sun City", route: "Via Hartbeespoort or the N4 Platinum Highway, then the R556", distanceKm: 170, driveTime: "2–2½ hours",
  roads: ["N4", "R512", "R556", "N14"], places: ["Lanseria", "Hartbeespoort", "Brits", "Rustenburg", "Pilanesberg", "Sun City"],
  summary: "A short weekend drive. Traffic around Hartbeespoort and the toll plazas on the N4 are the main things to plan for.",
  before: [
    "Have a card or cash for the Bakwena toll plazas on the N4.",
    "Leave before 08:00 on Saturday to beat weekend traffic.",
    "Check Pilanesberg gate times if you're doing a game drive."
  ],
  legs: [
    { name: "Johannesburg to Hartbeespoort", items: [
      { kind: "hazard", title: "Weekend jams near the dam", detail: "Traffic around Hartbeespoort backs up on weekends and holidays." },
      { kind: "tip", title: "Two main ways", detail: "Via Lanseria and Hartbeespoort, or the N4 Platinum Highway via Brits. The N4 has tolls but is usually quicker." }
    ]},
    { name: "Hartbeespoort to Sun City", items: [
      { kind: "toll", title: "N4 Platinum Highway tolls", detail: "Several Bakwena plazas on the N4 west of Pretoria." },
      { kind: "hazard", title: "Mining trucks near Rustenburg", detail: "Slow, heavy trucks in the platinum belt. Overtake with care on the R556." },
      { kind: "safety", title: "Animals near Pilanesberg", detail: "Drive slowly near the park after dark." }
    ]}
  ]
},
/* 9 */ {
  id: "joburg-gqeberha", a: ["joburg", "pretoria"], b: ["gqeberha"],
  title: "Johannesburg to Gqeberha", route: "N1 to Colesberg, N9 to Middelburg, N10 via Nxuba (Cradock)", distanceKm: 1050, driveTime: "11–12 hours",
  roads: ["N1", "N9", "N10", "N2"], places: ["Kroonstad", "Bloemfontein", "Colesberg", "Noupoort", "Middelburg", "Cradock", "Nxuba", "Cookhouse", "Paterson"],
  summary: "A long day: N1 through the Free State, then quieter single-lane roads through the Karoo and down to the coast.",
  before: [
    "Have a card or cash ready for Grasmere, Vaal and Verkeerdevlei toll plazas. All three are on the N1 between Joburg and Bloemfontein.",
    "Start early so you finish the mountain passes before dark.",
    "Refuel at Colesberg and again at Middelburg or Cradock.",
    "Carry water and snacks; services are far apart."
  ],
  legs: [
    { name: "Johannesburg to Bloemfontein", items: [
      { kind: "toll", title: "Three N1 toll plazas", detail: "Grasmere (south of Joburg), Vaal (near Parys) and Verkeerdevlei (near Brandfort)." },
      { kind: "fuel", title: "Kroonstad", detail: "Main fuel stop on the way to Bloemfontein." }
    ]},
    { name: "Bloemfontein to Middelburg", items: [
      { kind: "fuel", title: "Colesberg", detail: "Fill up here before turning onto the N9." },
      { kind: "lane", title: "N9 turn-off", detail: "The N9 leaves the N1 just southwest of Colesberg. Follow the signs for Middelburg." },
      { kind: "hazard", title: "Single-lane Karoo roads", detail: "The N9 and N10 carry trucks on single carriageway. Overtake only with a long, clear view." }
    ]},
    { name: "Middelburg to Gqeberha", items: [
      { kind: "fuel", title: "Nxuba (Cradock)", detail: "Last big town for fuel and food before the coast." },
      { kind: "hazard", title: "Daggaboers Nek and Olifantskop Pass", detail: "Two passes south of Cradock. Winding with slow trucks; take them in daylight." },
      { kind: "lane", title: "Where the N10 meets the N2", detail: "The junction is about 45 km from Gqeberha, which lies to the west of it." }
    ]}
  ]
},
/* 10 */ {
  id: "durban-drakensberg", a: ["durban"], b: ["drakensberg"],
  title: "Durban to the Drakensberg", route: "N3 to Estcourt, then Winterton and the R600 (Central Berg)", distanceKm: 230, driveTime: "2½–3 hours",
  roads: ["N3", "R600", "R74"], places: ["Pietermaritzburg", "Howick", "Mooi River", "Estcourt", "Winterton", "Bergville", "Champagne Valley"],
  summary: "N3 toll road up through the Midlands, then rural roads into the mountains.",
  before: [
    "Have a card or cash for Mariannhill and Mooi toll plazas.",
    "Fill up at Estcourt or Winterton; there's little fuel in the valleys.",
    "Summer afternoons bring heavy thunderstorms; winter can bring snow higher up.",
    "Arrive in daylight; resort roads are dark and have animals."
  ],
  legs: [
    { name: "Durban to Mooi River", items: [
      { kind: "toll", title: "Mariannhill Toll Plaza", detail: "First plaza, near Pinetown." },
      { kind: "hazard", title: "Town Hill climb", detail: "Steep, busy climb north of Pietermaritzburg. Slow trucks and morning mist." },
      { kind: "toll", title: "Mooi Toll Plaza", detail: "Near Mooi River." }
    ]},
    { name: "Mooi River to Champagne Valley", items: [
      { kind: "lane", title: "Turning off the N3", detail: "For Central Berg resorts, head for Winterton then the R600 into Champagne Valley. For the Northern Berg, go via Bergville (the Bergville N3 exit is tolled)." },
      { kind: "hazard", title: "Rural roads", detail: "Potholes, cattle and goats on the road. Slow down, especially near villages." },
      { kind: "weather", title: "Afternoon storms", detail: "Summer thunderstorms bring heavy rain and hail. Pull over safely if visibility drops." }
    ]}
  ]
},
/* 11 */ {
  id: "durban-ballito", a: ["durban"], b: ["ballito"],
  title: "Durban to Ballito", route: "N2 via Umhlanga and King Shaka Airport", distanceKm: 45, driveTime: "35–50 minutes",
  roads: ["N2", "M4"], places: ["Umhlanga", "Gateway", "Mount Edgecombe", "King Shaka", "oThongathi", "Tongaat", "Ballito"],
  summary: "A short run up the N2, with weekend and holiday traffic as the main headache.",
  before: [
    "Have a card or cash for the oThongathi Toll Plaza.",
    "Avoid Friday afternoons and the start of school holidays if you can.",
    "The M4 coastal road is a scenic, slower alternative."
  ],
  legs: [
    { name: "Durban to King Shaka Airport", items: [
      { kind: "hazard", title: "Umhlanga and Gateway traffic", detail: "The N2 near Umhlanga and Mount Edgecombe is busy at peak times. Expect slowdowns." },
      { kind: "toll", title: "King Shaka ramp toll", detail: "The airport ramps start the North Coast toll road." }
    ]},
    { name: "King Shaka Airport to Ballito", items: [
      { kind: "toll", title: "oThongathi Toll Plaza", detail: "Mainline plaza between the airport and Ballito." },
      { kind: "lane", title: "Ballito exits", detail: "Several exits serve Ballito, Salt Rock and Umhlali. Check which one your stay uses before you set off." }
    ]}
  ]
},
/* 12 */ {
  id: "durban-southcoast", a: ["durban"], b: ["southcoast"],
  title: "Durban to Margate (South Coast)", route: "N2 via Amanzimtoti and Scottburgh, then the R61", distanceKm: 125, driveTime: "About 1½ hours",
  roads: ["N2", "R61", "R102"], places: ["Amanzimtoti", "Kingsburgh", "Umkomaas", "Scottburgh", "Hibberdene", "Port Shepstone", "Shelly Beach", "Uvongo", "Margate"],
  summary: "A coastal drive that switches between dual and single carriageway, with heavy holiday traffic.",
  before: [
    "Going past Port Shepstone? Have a card or cash for the Oribi toll plaza (R41.00 for a car). Some exits around Port Shepstone and Shelly Beach are tolled too.",
    "December and Easter traffic can double the drive time.",
    "Check for N2 closures near Amanzimtoti before you leave."
  ],
  legs: [
    { name: "Durban to Scottburgh", items: [
      { kind: "hazard", title: "Amanzimtoti and Kingsburgh", detail: "Busy with local traffic and exits close together. Keep a gap and signal early." },
      { kind: "tip", title: "R102 alternative", detail: "The R102 runs parallel to the N2 and is the usual detour when the N2 is closed." }
    ]},
    { name: "Scottburgh to Margate", items: [
      { kind: "hazard", title: "Single-carriageway sections", detail: "The N2 narrows south of Scottburgh in places. Don't overtake on blind rises." },
      { kind: "toll", title: "Ramp tolls near Port Shepstone", detail: "Between Durban and Margate you pay at the Oribi plaza on the main road. The Umtentweni and Izotsha (Shelly Beach) ramps are tolled if you use those exits." },
      { kind: "lane", title: "Onto the R61", detail: "At Port Shepstone, keep on the coast road for Shelly Beach, Uvongo and Margate. The N2 turns inland toward Kokstad." }
    ]}
  ]
},
/* 13 */ {
  id: "durban-eastlondon", a: ["durban"], b: ["eastlondon"],
  title: "Durban to East London", route: "N2 via Port Shepstone, Kokstad, Mthatha and Butterworth", distanceKm: 670, driveTime: "8–9 hours",
  roads: ["N2"], places: ["Port Shepstone", "Oribi", "Harding", "Kokstad", "Mount Ayliff", "Mount Frere", "KwaBhaca", "Qumbu", "Mthatha", "Dutywa", "Idutywa", "Butterworth", "Kei"],
  summary: "A long, mostly single-lane road through the former Transkei. Stray livestock and potholes make daylight driving essential.",
  before: [
    "Plan to drive in daylight only; livestock on the road is the biggest danger.",
    "Have a card or cash for the Oribi Toll Plaza.",
    "Fill up at Kokstad and Mthatha.",
    "Allow extra time for traffic through Mthatha and Butterworth."
  ],
  legs: [
    { name: "Durban to Kokstad", items: [
      { kind: "toll", title: "Oribi Toll Plaza", detail: "Near Port Shepstone, where the N2 turns inland." },
      { kind: "hazard", title: "Harding and Brook's Nek", detail: "Hilly stretch near Kokstad, including the steep Brook's Nek. Mist and slow trucks are common." },
      { kind: "fuel", title: "Kokstad", detail: "Good fuel and food stop before the Eastern Cape." }
    ]},
    { name: "Kokstad to Mthatha", items: [
      { kind: "safety", title: "Stray cattle, goats and sheep", detail: "Animals wander onto the road day and night. Slow down near villages and never drive this stretch after dark if you can avoid it." },
      { kind: "hazard", title: "Potholes and narrow shoulders", detail: "Keep your speed down and leave room to react." },
      { kind: "hazard", title: "Mthatha town traffic", detail: "The N2 runs through Mthatha with traffic lights, taxis and pedestrians. Expect delays." }
    ]},
    { name: "Mthatha to East London", items: [
      { kind: "safety", title: "Livestock around Dutywa and Butterworth", detail: "Same risk as further north. Keep a lookout on bends." },
      { kind: "hazard", title: "Kei River valley", detail: "Steep, winding descent and climb at the Great Kei River crossing. Use low gears and expect slow trucks." },
      { kind: "lane", title: "East London end", detail: "The road is dual carriageway near Gonubie and single lane beyond it. Overtaking gets harder once you leave the city." }
    ]}
  ]
},
/* 14 */ {
  id: "gqeberha-eastlondon", a: ["gqeberha"], b: ["eastlondon"],
  title: "Gqeberha to East London", route: "N2 via Makhanda and Qonce", distanceKm: 300, driveTime: "3½–4 hours",
  roads: ["N2"], places: ["Coega", "Colchester", "Addo", "Makhanda", "Grahamstown", "Peddie", "Qonce", "King William's Town", "Berlin"],
  summary: "Mostly single carriageway through farmland and former Ciskei towns, with a fast finish into East London.",
  before: [
    "No toll plazas on this route.",
    "Fill up in Makhanda, about halfway.",
    "Avoid driving the Peddie stretch after dark."
  ],
  legs: [
    { name: "Gqeberha to Makhanda", items: [
      { kind: "lane", title: "Gqeberha end", detail: "Dual carriageway past Bluewater Bay and Coega; single lane beyond the Addo turn-off." },
      { kind: "hazard", title: "Single carriageway with trucks", detail: "Overtake only with a clear view; the N10 junction brings extra trucks." },
      { kind: "fuel", title: "Makhanda (Grahamstown)", detail: "The N2 bypasses town; fuel and food just off the road." }
    ]},
    { name: "Makhanda to East London", items: [
      { kind: "safety", title: "Livestock near Peddie", detail: "Animals on the road, especially at dusk. Slow down near villages." },
      { kind: "hazard", title: "Traffic lights in Qonce", detail: "Several sets of robots through King William's Town. Expect delays at peak times." },
      { kind: "tip", title: "Qonce to East London", detail: "Dual carriageway from Qonce and freeway from Berlin, the fastest part of the trip." }
    ]}
  ]
},
/* 15 */ {
  id: "capetown-gqeberha", a: ["capetown"], b: ["gqeberha"],
  title: "Cape Town to Gqeberha", route: "N2 Garden Route via Swellendam, George, Knysna and Tsitsikamma", distanceKm: 770, driveTime: "8–9 hours",
  roads: ["N2"], places: ["Somerset West", "Sir Lowry's Pass", "Caledon", "Riviersonderend", "Swellendam", "Riversdale", "Mossel Bay", "George", "Wilderness", "Knysna", "Plettenberg Bay", "Tsitsikamma", "Bloukrans", "Storms River", "Humansdorp", "Jeffreys Bay"],
  summary: "The full Garden Route on the N2: mountain pass out of Cape Town, open Overberg farmland, then forests, lagoons and the Tsitsikamma toll road.",
  before: [
    "Have a card or cash for the Tsitsikamma Toll Plaza near Nature's Valley.",
    "Leave Cape Town early to miss N2 traffic through Somerset West.",
    "Fill up in Swellendam, George or Knysna.",
    "Check wind warnings for Sir Lowry's Pass, especially for trailers and caravans."
  ],
  legs: [
    { name: "Cape Town to Swellendam", items: [
      { kind: "safety", title: "N2 past the airport", detail: "Stay on the N2, keep doors locked and don't stop on the shoulder. Use only the exits you know." },
      { kind: "hazard", title: "Somerset West traffic lights", detail: "The N2 stops being a freeway past Somerset West and has robots. Queues build at peak times." },
      { kind: "weather", title: "Sir Lowry's Pass wind and fog", detail: "Strong southeasterly gusts in summer and mist in winter. Slow down, especially towing." },
      { kind: "fuel", title: "Caledon and Swellendam", detail: "Fuel and food stops on the Overberg stretch." }
    ]},
    { name: "Swellendam to George", items: [
      { kind: "hazard", title: "Long overtaking stretches", detail: "Mostly single carriageway with trucks. Use the passing lanes rather than risking it." },
      { kind: "fuel", title: "Riversdale and Mossel Bay", detail: "Good stops before George." }
    ]},
    { name: "George to Plettenberg Bay", items: [
      { kind: "hazard", title: "Kaaimans Pass", detail: "Winding section between George and Wilderness. Slow down on the bends." },
      { kind: "hazard", title: "Knysna holiday traffic", detail: "The N2 runs through Knysna and backs up in December and Easter holidays." }
    ]},
    { name: "Plettenberg Bay to Gqeberha", items: [
      { kind: "toll", title: "Tsitsikamma Toll Plaza", detail: "Near Nature's Valley, on the toll road over the Bloukrans Bridge." },
      { kind: "tip", title: "Storms River", detail: "Good rest stop just off the N2 in the Tsitsikamma." },
      { kind: "lane", title: "Gqeberha end", detail: "Dual carriageway between the Van Stadens Bridge and the city; single carriageway west of it." }
    ]}
  ]
},
/* 16 */ {
  id: "capetown-gardenroute", a: ["capetown"], b: ["gardenroute", "george"],
  title: "Cape Town to Knysna (Garden Route)", route: "N2 via Swellendam, Mossel Bay and George", distanceKm: 490, driveTime: "5½–6 hours",
  roads: ["N2"], places: ["Somerset West", "Sir Lowry's Pass", "Caledon", "Swellendam", "Riversdale", "Mossel Bay", "George", "Wilderness", "Sedgefield", "Knysna"],
  summary: "No tolls, one big mountain pass, and holiday traffic in the Garden Route towns.",
  before: [
    "No toll plazas between Cape Town and Knysna.",
    "Leave early to miss N2 traffic through Somerset West.",
    "Check wind warnings for Sir Lowry's Pass if you're towing.",
    "Book ahead in December; Knysna and Plett fill up."
  ],
  legs: [
    { name: "Cape Town to Swellendam", items: [
      { kind: "safety", title: "N2 past the airport", detail: "Stay on the N2, keep doors locked and don't stop on the shoulder." },
      { kind: "weather", title: "Sir Lowry's Pass", detail: "Strong summer winds and winter mist. Slow down, especially towing." },
      { kind: "fuel", title: "Caledon and Swellendam", detail: "Fuel and food on the Overberg stretch." }
    ]},
    { name: "Swellendam to George", items: [
      { kind: "hazard", title: "Trucks on single carriageway", detail: "Use the passing lanes; don't risk overtaking on rises." },
      { kind: "fuel", title: "Mossel Bay", detail: "Last big stop before George." }
    ]},
    { name: "George to Knysna", items: [
      { kind: "hazard", title: "Kaaimans Pass", detail: "Winding section into Wilderness. Watch the bends." },
      { kind: "hazard", title: "Knysna bottleneck", detail: "Holiday traffic through town can back up for kilometres. Arrive before midday if you can." }
    ]}
  ]
},
/* 17 */ {
  id: "capetown-hermanus", a: ["capetown"], b: ["hermanus"],
  title: "Cape Town to Hermanus", route: "N2 over Sir Lowry's Pass, then the R43 from Botrivier", distanceKm: 120, driveTime: "About 1½ hours",
  roads: ["N2", "R43", "R44"], places: ["Somerset West", "Sir Lowry's Pass", "Grabouw", "Houw Hoek", "Botrivier", "Kleinmond", "Gordon's Bay", "Hermanus"],
  summary: "A short trip with a choice: the faster N2 over the mountains, or the coastal R44 (Clarence Drive) via Gordon's Bay and Kleinmond.",
  before: [
    "No toll plazas on either route.",
    "Whale season (roughly June to November) brings busy weekends in Hermanus.",
    "Check the wind forecast if you're towing over Sir Lowry's Pass."
  ],
  legs: [
    { name: "Cape Town to Botrivier", items: [
      { kind: "safety", title: "N2 past the airport", detail: "Stay on the N2, keep doors locked and don't stop on the shoulder." },
      { kind: "weather", title: "Sir Lowry's Pass", detail: "Strong summer winds and winter mist." },
      { kind: "tip", title: "Coastal alternative (R44)", detail: "Clarence Drive from Gordon's Bay is beautiful but slow and winding, with cyclists. Check it's open after storms." }
    ]},
    { name: "Botrivier to Hermanus", items: [
      { kind: "lane", title: "R43 turn-off at Botrivier", detail: "Leave the N2 at Botrivier for the R43 to Hermanus." },
      { kind: "hazard", title: "Weekend traffic into town", detail: "Busy on whale-season weekends. Park outside the centre and walk." }
    ]}
  ]
},
/* 18 */ {
  id: "capetown-stellenbosch", a: ["capetown", "ctairport"], b: ["stellenbosch"],
  title: "Cape Town to Stellenbosch", route: "N1 and R304, or N2 and R310/R44", distanceKm: 50, driveTime: "45 minutes to 1 hour",
  roads: ["N1", "N2", "R304", "R310", "R44", "M12"], places: ["Bellville", "Kuils River", "Polkadraai", "Somerset West", "Stellenbosch"],
  summary: "A short commute where timing and choosing the right approach make the difference.",
  before: [
    "No toll plazas.",
    "Avoid 7:00–9:00 inbound to Stellenbosch and 16:00–18:00 outbound.",
    "Check which approach your destination is on: north side (R304) or south side (R310/R44)."
  ],
  legs: [
    { name: "Cape Town to Stellenbosch", items: [
      { kind: "tip", title: "Two main approaches", detail: "N1 to the R304 for the north side of town, or the N2 to the R310 for the south and the wine farms near Spier." },
      { kind: "hazard", title: "Peak-hour queues", detail: "Long queues on all approaches into Stellenbosch on weekday mornings." },
      { kind: "safety", title: "Students and cyclists", detail: "Lots of pedestrians and cyclists in town. Slow down on campus roads." }
    ]}
  ]
},
/* 19 */ {
  id: "ctairport-capetown", a: ["ctairport"], b: ["capetown"],
  title: "Cape Town Airport to the City", route: "N2 into the city centre", distanceKm: 20, driveTime: "20–40 minutes",
  roads: ["N2"], places: ["Airport", "Borcherds Quarry", "Hospital Bend", "Woodstock", "Eastern Boulevard", "City Centre"],
  summary: "A short drive, but this stretch of N2 has a safety reputation. Plan the route before you leave the car park.",
  before: [
    "Set your navigation before you leave the airport so you don't stop or hesitate on the N2.",
    "Avoid the inbound morning peak (about 6:30–9:00).",
    "Keep doors locked and bags out of sight."
  ],
  legs: [
    { name: "Cape Town Airport to the City", items: [
      { kind: "safety", title: "Stay on the N2", detail: "Don't take unfamiliar off-ramps or follow detours into nearby areas. If your maps app suggests a back route, stay on the N2." },
      { kind: "safety", title: "Never stop on the shoulder", detail: "If you have a problem, keep driving slowly to a busy, well-lit place like a fuel station." },
      { kind: "lane", title: "Hospital Bend", detail: "Where the N2 meets the M3 near Groote Schuur. For the city centre, follow Eastern Boulevard / City Centre signs." },
      { kind: "tip", title: "City Bowl streets", detail: "Many one-way streets and bus-only lanes. Watch for MyCiTi lanes marked in red." }
    ]}
  ]
},
/* 20 */ {
  id: "capetown-langebaan", a: ["capetown"], b: ["langebaan"],
  title: "Cape Town to Langebaan (West Coast)", route: "R27 West Coast Road via Table View and Yzerfontein", distanceKm: 125, driveTime: "About 1½ hours",
  roads: ["R27", "R45", "R315"], places: ["Milnerton", "Table View", "Blouberg", "Melkbosstrand", "Yzerfontein", "West Coast National Park", "Langebaan", "Vredenburg", "Velddrif"],
  summary: "A quick, scenic run up the R27 with long straights, strong wind and the West Coast National Park on the way.",
  before: [
    "No toll plazas.",
    "Fill up in Table View or Melkbosstrand; there's little until Langebaan.",
    "Flower season (around August and September) brings heavy weekend traffic into the park.",
    "Check West Coast National Park gate times if you're driving through it."
  ],
  legs: [
    { name: "Cape Town to Melkbosstrand", items: [
      { kind: "hazard", title: "Table View traffic", detail: "The R27 through Milnerton and Table View has robots and heavy commuter traffic." },
      { kind: "fuel", title: "Melkbosstrand", detail: "Last convenient fuel before the open road." }
    ]},
    { name: "Melkbosstrand to Langebaan", items: [
      { kind: "weather", title: "Strong crosswinds", detail: "The southeaster blows hard across the R27 in summer, with blowing sand. Hold the wheel firmly, especially towing." },
      { kind: "hazard", title: "Long straights", detail: "Easy to speed and to doze. Keep an eye on your speed and take a break if needed." },
      { kind: "safety", title: "Tortoises and buck", detail: "Wildlife crosses the road, especially in the national park. Stick to the park's speed limits." }
    ]}
  ]
},
/* ---------- Commuter guides: Gauteng ---------- */
/* 21 */ {
  id: "soweto-joburg", a: ["soweto"], b: ["jhbcbd", "sandton", "joburg"], commute: true,
  title: "Soweto to Joburg CBD and Sandton", route: "Soweto Highway (M70) to the CBD, or the N1 Western Bypass to Sandton", distanceKm: 25, driveTime: "30–60 minutes at peak",
  roads: ["M70", "N1", "N12", "M1", "M7"], places: ["Soweto", "Orlando", "Diepkloof", "Nasrec", "Booysens", "Braamfontein", "Western Bypass", "Malibongwe", "William Nicol", "Rivonia"],
  summary: "Two different commutes: the Soweto Highway straight into town for the CBD, or the N1 Western Bypass north for Sandton and the northern suburbs.",
  before: [
    "Leave before 6:00 to beat the worst of the morning queues.",
    "Check for crashes on the N1 Western Bypass before you choose your route.",
    "No tolls on this route since e-tolls ended in April 2024.",
    "Rea Vaya buses run along the Soweto Highway if you'd rather not drive."
  ],
  legs: [
    { name: "Soweto to Joburg CBD", items: [
      { kind: "lane", title: "Rea Vaya bus lanes", detail: "The Soweto Highway has bus-only lanes in both directions. Stay out of them; they're enforced." },
      { kind: "hazard", title: "Taxis stopping suddenly", detail: "Minibus taxis pull in and out without warning near stops and intersections. Keep a gap and watch the car two ahead." },
      { kind: "tip", title: "FNB Stadium events", detail: "Big matches and concerts at Nasrec back up the Soweto Highway for hours. Check the events calendar." },
      { kind: "lane", title: "Into the city", detail: "The Soweto Highway leads to Booysens, just south of the CBD. Plan which street you'll take into town before you get there." }
    ]},
    { name: "Soweto to Sandton", items: [
      { kind: "lane", title: "N1 Western Bypass northbound", detail: "Join the N1 north and stay in the middle lanes; the left lane slows at every on-ramp." },
      { kind: "hazard", title: "Heavy morning queues", detail: "The bypass is often stop-start from Roodepoort past Randburg on weekday mornings. Allow extra time." },
      { kind: "lane", title: "Sandton exits", detail: "William Nicol and Rivonia exits serve Sandton. Move left early; late lane changes cause many crashes here." },
      { kind: "safety", title: "Robots out on off-ramps", detail: "During power cuts, treat dead traffic lights as a four-way stop and watch for cars that don't." }
    ]}
  ]
},
/* 22 */ {
  id: "eastrand-joburg", a: ["eastrand"], b: ["jhbcbd", "sandton", "joburg"], commute: true,
  title: "East Rand to Johannesburg", route: "N12 and R24 to the George Bizos (Gillooly's) interchange, then the N3 or M2", distanceKm: 25, driveTime: "35–75 minutes at peak",
  roads: ["N12", "R24", "N3", "R21", "M2"], places: ["Boksburg", "Benoni", "Kempton Park", "Edenvale", "Bedfordview", "Germiston", "Gillooly's", "George Bizos", "Geldenhuys", "Elands", "Eastgate"],
  summary: "Most East Rand commuters funnel through the George Bizos (Gillooly's) interchange in Bedfordview, one of the busiest interchanges in the country.",
  before: [
    "No tolls on these roads since e-tolls ended in April 2024.",
    "Check for crashes at Gillooly's before you leave; one incident backs up every approach.",
    "For Sandton, consider the N3 north; for the CBD, the R24 into town or the M2.",
    "The Gautrain from Rhodesfield or Marlboro can beat peak traffic to Sandton."
  ],
  legs: [
    { name: "East Rand to Bedfordview", items: [
      { kind: "hazard", title: "N12 through Boksburg and Germiston", detail: "Heavy traffic and many trucks. Keep a safe gap; rear-end crashes are common at peak." },
      { kind: "lane", title: "R24 airport freeway", detail: "From Kempton Park and OR Tambo, the R24 runs west through Edenvale. Watch for airport traffic merging and drivers looking for exits." },
      { kind: "safety", title: "Smash-and-grab at robots", detail: "Keep bags and phones out of sight at intersections and off-ramps." }
    ]},
    { name: "Bedfordview to Johannesburg", items: [
      { kind: "hazard", title: "George Bizos (Gillooly's) interchange", detail: "Where the N12, R24 and N3 meet. Lanes split and merge quickly. Know your lane before you reach it." },
      { kind: "lane", title: "Into the CBD on the R24", detail: "Past Eastgate the R24 stops being a freeway and becomes city streets with robots through Bruma and Kensington." },
      { kind: "lane", title: "N3 north for Sandton", detail: "Take the N3 Eastern Bypass north towards Buccleuch for Sandton and Woodmead. Expect queues near Linksfield." },
      { kind: "tip", title: "M2 via Geldenhuys", detail: "The Geldenhuys interchange connects to the M2 for Germiston and the south of the CBD." }
    ]}
  ]
},
/* 23 */ {
  id: "westrand-sandton", a: ["westrand"], b: ["sandton", "joburg"], commute: true,
  title: "West Rand to Sandton", route: "N1 Western Bypass, or Beyers Naude Drive and Malibongwe", distanceKm: 30, driveTime: "40–75 minutes at peak",
  roads: ["N1", "N14", "M5", "R512", "M47"], places: ["Roodepoort", "Krugersdorp", "Florida", "Constantia Kloof", "Beyers Naude", "Malibongwe", "William Nicol", "Rivonia", "Muldersdrift", "Western Bypass"],
  summary: "The N1 Western Bypass is the main route, but it's one of Joburg's slowest stretches at peak. Beyers Naude Drive is the usual alternative.",
  before: [
    "No tolls on this route since e-tolls ended in April 2024.",
    "Check the N1 Western Bypass for crashes before you choose a route.",
    "Leave before 6:15 or after 8:45 to miss the worst queues."
  ],
  legs: [
    { name: "West Rand to the N1", items: [
      { kind: "lane", title: "Joining from Roodepoort", detail: "Most Roodepoort commuters join the N1 at Christiaan de Wet or 14th Avenue. Expect on-ramp queues from about 6:30." },
      { kind: "tip", title: "From Krugersdorp", detail: "The N14 towards Muldersdrift links to Beyers Naude Drive (M5) towards Randburg, avoiding part of the bypass." },
      { kind: "safety", title: "Robots out", detail: "During power cuts, treat dead traffic lights as a four-way stop, especially on Hendrik Potgieter and Christiaan de Wet." }
    ]},
    { name: "The N1 to Sandton", items: [
      { kind: "hazard", title: "Western Bypass crawl", detail: "Often stop-start from Beyers Naude to William Nicol at peak. Keep a safe gap; rear-end crashes are common." },
      { kind: "lane", title: "Malibongwe and William Nicol exits", detail: "William Nicol leads to Sandton via Bryanston. Get into the left lanes early." },
      { kind: "tip", title: "Rivonia exit", detail: "Rivonia Road takes you to Sandton CBD and Sunninghill. Queues on the off-ramp can reach the highway." }
    ]}
  ]
},
/* 24 */ {
  id: "centurion-ptacbd", a: ["centurion"], b: ["ptacbd", "pretoria"], commute: true,
  title: "Centurion to Pretoria CBD", route: "N14 Ben Schoeman into Salvokop, or the R21 to the Fountains circle", distanceKm: 15, driveTime: "20–45 minutes at peak",
  roads: ["N14", "R21", "N1", "M18", "R101"], places: ["Centurion", "Brakfontein", "Lyttelton", "Fountains", "Salvokop", "Irene", "Groenkloof", "Monument Park"],
  summary: "A short commute where both main routes narrow into city streets near Fountains, so that's where queues build.",
  before: [
    "No tolls on these roads since e-tolls ended in April 2024.",
    "The Gautrain from Centurion to Pretoria station takes about 10 minutes and avoids the queue.",
    "Avoid 6:45–8:15 inbound if you can."
  ],
  legs: [
    { name: "Centurion to Pretoria CBD", items: [
      { kind: "lane", title: "N14 Ben Schoeman northbound", detail: "From Brakfontein the N14 runs past Lyttelton and Groenkloof and ends in Salvokop, just south of the CBD." },
      { kind: "tip", title: "R21 alternative", detail: "From Irene and the east, the R21 runs past Monument Park to the Fountains circle, where it becomes Nelson Mandela Drive." },
      { kind: "hazard", title: "Fountains bottleneck", detail: "Both routes meet city traffic near Fountains. Expect queues at peak and taxis changing lanes." },
      { kind: "safety", title: "Robots out in town", detail: "CBD intersections jam badly during power cuts. Treat dead traffic lights as a four-way stop." }
    ]}
  ]
},
/* ---------- Commuter guides: Durban ---------- */
/* 25 */ {
  id: "umlazi-dbncbd", a: ["umlazi"], b: ["dbncbd", "durban"], commute: true,
  title: "Umlazi to Durban CBD", route: "N2 to the Reunion interchange, then the M4 (Inkosi Albert Luthuli Highway)", distanceKm: 20, driveTime: "25–50 minutes at peak",
  roads: ["M4", "N2", "R102", "M35"], places: ["Umlazi", "Isipingo", "Reunion", "Prospecton", "Mobeni", "Southern Freeway", "Albert Luthuli Highway"],
  summary: "The M4 is the direct route into the CBD from the south; the N2 bypasses the city as the Outer Ring Road.",
  before: [
    "No tolls on this route.",
    "Leave before 6:15 to beat the main inbound rush.",
    "Check for N2 closures near Isipingo and Prospecton after heavy rain."
  ],
  legs: [
    { name: "Umlazi to Durban CBD", items: [
      { kind: "lane", title: "Reunion interchange", detail: "Where the N2 meets the M4 next to the old airport. Follow M4 signs for the city; the N2 swings inland as the Outer Ring Road." },
      { kind: "hazard", title: "Port trucks", detail: "The M4 runs alongside the port and industrial areas. Expect heavy trucks merging and slow lanes." },
      { kind: "hazard", title: "Taxis on the R102", detail: "The R102 through Isipingo is busy with taxis and pedestrians. Slow down near ranks." },
      { kind: "weather", title: "Flooding after heavy rain", detail: "Low-lying roads near Isipingo and Prospecton flood quickly in storms. Don't drive through water you can't see the bottom of." }
    ]}
  ]
},
/* 26 */ {
  id: "pinetown-dbncbd", a: ["pinetown"], b: ["dbncbd", "durban"], commute: true,
  title: "Pinetown to Durban CBD", route: "N3 via the EB Cloete interchange, or the M13 through Westville", distanceKm: 17, driveTime: "25–50 minutes at peak",
  roads: ["N3", "M13", "N2", "M10"], places: ["Pinetown", "Westville", "Cowies Hill", "Paradise Valley", "EB Cloete", "Spaghetti Junction", "Fields Hill", "Mayville", "Sherwood", "45th Cutting"],
  summary: "Two parallel routes: the N3 through the EB Cloete interchange, or the M13 through Westville, which many commuters use to avoid the N3 queues.",
  before: [
    "No tolls between Pinetown and the CBD; the Mariannhill Toll Plaza is west of Pinetown.",
    "Check for crashes at the EB Cloete interchange before choosing the N3 or M13.",
    "Expect roadworks around EB Cloete during its upgrade."
  ],
  legs: [
    { name: "Pinetown to Westville", items: [
      { kind: "hazard", title: "Fields Hill (M13)", detail: "Steep hill between Kloof and Pinetown, known for serious truck crashes. Slow down and keep well back from heavy vehicles." },
      { kind: "lane", title: "M13 or N3?", detail: "The M13 (King Cetshwayo Highway) runs parallel to the N3 through Westville and is often quicker when the N3 is jammed." }
    ]},
    { name: "Westville to Durban CBD", items: [
      { kind: "hazard", title: "EB Cloete interchange", detail: "The four-level 'Spaghetti Junction' where the N2 and N3 meet. Very heavy traffic and quick lane splits; know your lane early." },
      { kind: "roadworks", title: "Interchange upgrade", detail: "SANRAL is upgrading EB Cloete. Lane layouts and speed limits change; follow the temporary signs." },
      { kind: "lane", title: "Into town", detail: "The M13 becomes King Dinuzulu Road near the city; the N3 ends in the CBD. Expect robots and taxis once you're off the freeway." }
    ]}
  ]
},
/* 27 */ {
  id: "umhlanga-dbncbd", a: ["umhlanga"], b: ["dbncbd", "durban"], commute: true,
  title: "Umhlanga to Durban CBD", route: "M4 (Ruth First Highway) along the coast, or the N2", distanceKm: 18, driveTime: "20–45 minutes at peak",
  roads: ["M4", "N2", "M41", "M12", "M17"], places: ["Umhlanga", "La Lucia", "Gateway", "Umhlanga Ridge", "Durban North", "Virginia", "Moses Mabhida", "Ruth First Highway", "Leo Boyd Highway"],
  summary: "The M4 coastal road is the most direct; the N2 can be quicker from Umhlanga Ridge and Gateway, but both queue at peak.",
  before: [
    "No tolls on this route.",
    "Umhlanga Rocks Drive and Gateway traffic build early; leave before 6:30 if you can.",
    "Big events at Moses Mabhida Stadium slow the M4 near the stadium."
  ],
  legs: [
    { name: "Umhlanga to Durban CBD", items: [
      { kind: "hazard", title: "Umhlanga Ridge and Gateway", detail: "Very busy around the M41 and Umhlanga Rocks Drive at peak. Allow extra time just to reach the highway." },
      { kind: "tip", title: "M4 coastal route", detail: "The M4 runs past La Lucia and Virginia Airport, then becomes the Ruth First Highway past Moses Mabhida Stadium into town." },
      { kind: "lane", title: "N2 alternative", detail: "From Umhlanga Ridge, the N2 south can be quicker, but it joins heavy traffic heading for the EB Cloete interchange." },
      { kind: "safety", title: "Robots in the CBD", detail: "Once off the M4 you're on one-way city streets. Watch for taxis and pedestrians, and keep valuables out of sight." }
    ]}
  ]
},
/* 28 */ {
  id: "pmb-durban", a: ["pmb"], b: ["durban", "dbncbd", "pinetown"], commute: true,
  title: "Pietermaritzburg to Durban", route: "N3 via Cato Ridge, Hammarsdale and Pinetown", distanceKm: 80, driveTime: "1–1½ hours",
  roads: ["N3", "M13"], places: ["Pietermaritzburg", "Camperdown", "Cato Ridge", "Hammarsdale", "Key Ridge", "Harrison Flats", "Mariannhill", "Pinetown", "EB Cloete"],
  summary: "A fast but heavy commute on the busiest truck route in the country, with one toll plaza and a bottleneck at the Durban end.",
  before: [
    "Have a card or cash for the Mariannhill Toll Plaza, or ask the N3 Toll Concession about frequent-user discounts.",
    "Save the N3 Helpline: 0800 63 43 57.",
    "Leave before 5:45 to beat the Pinetown and EB Cloete queues.",
    "Check @N3Route on X for crashes before you set off."
  ],
  legs: [
    { name: "Pietermaritzburg to Cato Ridge", items: [
      { kind: "hazard", title: "Heavy trucks", detail: "The N3 is the main freight route to the port. Expect slow trucks on every climb; overtake only in the right lane." },
      { kind: "weather", title: "Early-morning mist", detail: "Mist settles in the valleys around Camperdown and Cato Ridge. Lights on, speed down, bigger gap." }
    ]},
    { name: "Cato Ridge to Pinetown", items: [
      { kind: "hazard", title: "Long descents", detail: "Steep downhill sections towards Hammarsdale and Harrison Flats. Trucks brake hard; leave plenty of room." },
      { kind: "toll", title: "Mariannhill Toll Plaza", detail: "Mainline plaza near Pinetown. Many commuters use the M13 from Key Ridge to avoid it, but Fields Hill is steep." },
      { kind: "tip", title: "M13 split at Key Ridge", detail: "The M13 leaves the N3 near Assagay and runs through Hillcrest and Kloof. It avoids the toll but goes down Fields Hill." }
    ]},
    { name: "Pinetown to Durban", items: [
      { kind: "hazard", title: "EB Cloete interchange", detail: "Where the N2 and N3 meet in Westville. Heavy, slow traffic at peak and roadworks during the upgrade." },
      { kind: "lane", title: "Durban end", detail: "Know whether you need the N2 north, the N2 south or the N3 into town before you reach EB Cloete." }
    ]}
  ]
},
/* ---------- Commuter guides: Cape Town ---------- */
/* 29 */ {
  id: "bellville-capetown", a: ["bellville"], b: ["capetown"], commute: true,
  title: "Bellville to Cape Town City Centre", route: "N1 inbound via Plattekloof and Koeberg", distanceKm: 20, driveTime: "25–60 minutes at peak",
  roads: ["N1", "M5", "R27", "R102", "N7"], places: ["Bellville", "Tyger Valley", "Durban Road", "Plattekloof", "Monte Vista", "Goodwood", "Koeberg", "Paarden Eiland", "Foreshore", "Voortrekker Road"],
  summary: "The N1 is the main route in from the northern suburbs, and inbound jams of up to 12 km are common on weekday mornings.",
  before: [
    "No tolls on this route.",
    "Leave before 6:15 or after 8:45 to miss the worst inbound queue.",
    "Voortrekker Road (R102) runs parallel but has many robots."
  ],
  legs: [
    { name: "Bellville to Koeberg", items: [
      { kind: "hazard", title: "Morning queue from Durban Road", detail: "Inbound traffic is often stop-start from Durban Road past Plattekloof. Keep a safe gap; rear-end crashes are common." },
      { kind: "lane", title: "N7 and Plattekloof merges", detail: "Traffic joins from the N7 and Plattekloof Road. Stay out of the far-left lane through these merges." },
      { kind: "tip", title: "Koeberg interchange", detail: "The M5 and R27 connect here. Stay on the N1 for the city centre." }
    ]},
    { name: "Koeberg to Cape Town City Centre", items: [
      { kind: "lane", title: "City exits", detail: "Lower Church Street and Christiaan Barnard Street serve the Foreshore and CTICC; the N1 ends at Buitengracht near the Waterfront." },
      { kind: "tip", title: "Afternoon reverse", detail: "Outbound traffic jams in the afternoon from about 15:30. Leaving town after 18:00 is usually much quicker." }
    ]}
  ]
},
/* 30 */ {
  id: "southern-capetown", a: ["southern"], b: ["capetown"], commute: true,
  title: "Southern Suburbs to Cape Town City Centre", route: "M3 (Blue Route, Edinburgh Drive and Philip Kgosana Drive)", distanceKm: 18, driveTime: "20–50 minutes at peak",
  roads: ["M3", "N2", "M4", "M5"], places: ["Tokai", "Bergvliet", "Constantia", "Wynberg", "Bishopscourt", "Newlands", "Edinburgh Drive", "Paradise Road", "Rondebosch", "Hospital Bend", "Philip Kgosana Drive", "De Waal Drive"],
  summary: "The M3 is the main route from Tokai and Constantia into town, but the traffic lights through Bishopscourt and Newlands slow everything at peak.",
  before: [
    "No tolls on this route.",
    "Leave before 6:30 to beat the queue at the Newlands robots.",
    "Expect roadworks between Newlands and Wynberg during the City's M3 congestion project."
  ],
  legs: [
    { name: "Tokai to Newlands", items: [
      { kind: "hazard", title: "Blue Route peak traffic", detail: "Heavy inbound traffic from Tokai and Bergvliet from about 6:30. Keep a safe gap." },
      { kind: "hazard", title: "Robots through Bishopscourt and Newlands", detail: "The M3 stops being a freeway here, with several traffic lights on Edinburgh Drive and Union Avenue. Queues build at each one." },
      { kind: "roadworks", title: "M3 congestion project", detail: "The City plans changes to the intersections between Newlands and Wynberg from late 2026. Follow temporary signs." }
    ]},
    { name: "Newlands to Cape Town City Centre", items: [
      { kind: "lane", title: "Hospital Bend", detail: "The M3 and N2 share the road past Groote Schuur. Know whether you need the N2 or the M3 into town before you get there." },
      { kind: "tip", title: "Philip Kgosana Drive", detail: "The old De Waal Drive takes you along the mountain into the Gardens and the city centre." },
      { kind: "tip", title: "Alternatives", detail: "Main Road (M4) and the M5 run parallel through the suburbs. Slower, but useful if the M3 is blocked." }
    ]}
  ]
},
/* 31 */ {
  id: "khayelitsha-capetown", a: ["khayelitsha"], b: ["capetown"], commute: true,
  title: "Khayelitsha and Mitchells Plain to Cape Town", route: "N2 inbound past the airport, or the M5 from the south", distanceKm: 30, driveTime: "35–75 minutes at peak",
  roads: ["N2", "M5", "R300", "R310", "M7"], places: ["Khayelitsha", "Mitchells Plain", "Mew Way", "Spine Road", "Borcherds Quarry", "Airport", "Bonteheuwel", "Langa", "Jan Smuts", "Hospital Bend", "Baden Powell"],
  summary: "The N2 is the main route into town but has a serious safety reputation near the airport; plan your route and stay on the highway.",
  before: [
    "No tolls on this route.",
    "Leave before 6:00 to beat the heaviest inbound traffic.",
    "Keep doors locked and bags out of sight the whole way.",
    "Check whether MyCiTi's N2 Express bus is running if you'd rather not drive."
  ],
  legs: [
    { name: "Khayelitsha to the airport", items: [
      { kind: "lane", title: "Joining the N2", detail: "Mew Way and Spine Road connect Khayelitsha to the N2. From Mitchells Plain, the R300 links to the N2." },
      { kind: "lane", title: "Bus and taxi lanes", detail: "Obey any lanes marked for buses and minibus taxis; traffic officers enforce them at peak." },
      { kind: "hazard", title: "Taxis and pedestrians", detail: "People cross the N2 near Nyanga and Borcherds Quarry. Watch the shoulders, especially early morning when it's dark." }
    ]},
    { name: "The airport to Cape Town", items: [
      { kind: "safety", title: "Stay on the N2 past the airport", detail: "This stretch is known for objects thrown at cars and robberies. Don't stop on the shoulder; drive to a busy fuel station if you have a problem." },
      { kind: "safety", title: "Fake obstacles", detail: "Criminals sometimes put rocks or spikes on the road. If you hit something, keep driving slowly to a safe, busy place." },
      { kind: "lane", title: "Hospital Bend", detail: "The N2 meets the M3 near Groote Schuur. Follow City Centre signs onto Nelson Mandela Boulevard or the M3." },
      { kind: "tip", title: "M5 alternative", detail: "From Mitchells Plain, Baden Powell Drive to the M5 runs north through the southern suburbs. Longer, but avoids the airport stretch." }
    ]}
  ]
},
/* 32 */ {
  id: "tableview-capetown", a: ["tableview"], b: ["capetown"], commute: true,
  title: "Table View to Cape Town City Centre", route: "R27 (Marine Drive) through Milnerton, or the M5 to the N1", distanceKm: 15, driveTime: "25–55 minutes at peak",
  roads: ["R27", "N1", "M5", "M14"], places: ["Table View", "Parklands", "Blouberg", "Milnerton", "Marine Drive", "Koeberg", "Paarden Eiland", "Foreshore"],
  summary: "A short distance that takes long at peak: the R27 has robots all through Table View and Milnerton.",
  before: [
    "No tolls on this route.",
    "Leave before 6:15 to beat the Marine Drive queue.",
    "MyCiTi buses run from Table View to the city in their own lanes and are often quicker at peak."
  ],
  legs: [
    { name: "Table View to Milnerton", items: [
      { kind: "hazard", title: "Robots on the R27", detail: "Traffic lights all the way through Table View and Milnerton. Queues build from about 6:30." },
      { kind: "lane", title: "MyCiTi lanes", detail: "Bus lanes run along parts of the R27. Stay out of them; they're enforced." },
      { kind: "weather", title: "Southeaster and sand", detail: "Strong summer wind blows sand across the road near the beachfront. Slow down when visibility drops." }
    ]},
    { name: "Milnerton to Cape Town City Centre", items: [
      { kind: "tip", title: "M5 and N1 alternative", detail: "From Milnerton, the M5 to the Koeberg interchange and the N1 can be quicker when Marine Drive is jammed." },
      { kind: "lane", title: "Into town", detail: "The R27 runs past Paarden Eiland towards the Foreshore. Take the N1 for the CBD and Waterfront exits." }
    ]}
  ]
},
/* 33 */ {
  id: "dundee-durban", a: ["dundee"], b: ["durban"],
  title: "Dundee to Durban", route: "R602 through Glencoe, N11 to Ladysmith, then the N3", distanceKm: 320, driveTime: "3½–4 hours",
  roads: ["N3", "N11", "R602"], places: ["Dundee", "Glencoe", "Wasbank", "Ladysmith", "Colenso", "Estcourt", "Mooi River", "Howick", "Pietermaritzburg", "Pinetown"],
  summary: "Country roads across to Ladysmith, then the N3 toll road down through the Midlands to Durban.",
  before: [
    "Have a card or cash for the N3 tolls: a ramp toll where you join at the Ladysmith (N11) interchange, then the Mooi and Mariannhill plazas.",
    "Save the N3 Helpline: 0800 63 43 57 (24 hours).",
    "Do the stretch to Ladysmith in daylight if you can: animals on the road and few streetlights.",
    "Check @N3Route on X for closures before you leave, especially on holiday weekends."
  ],
  legs: [
    { name: "Dundee to Ladysmith", items: [
      { kind: "hazard", title: "Rural roads to the N11", detail: "Two-lane road through Glencoe and past Wasbank. Watch for livestock, pedestrians and slow trucks, especially at dusk." },
      { kind: "hazard", title: "Potholes and broken edges", detail: "Provincial roads in northern KZN are often patched or potholed. Slow down where the surface breaks up and don't swerve suddenly." },
      { kind: "fuel", title: "Ladysmith", detail: "The last big town before the N3, with fuel and food." }
    ]},
    { name: "Ladysmith to Pietermaritzburg", items: [
      { kind: "toll", title: "Ladysmith (N11) ramp toll", detail: "Joining the N3 southbound at the N11 interchange is tolled." },
      { kind: "fuel", title: "Stops at Estcourt and Mooi River", detail: "Large fuel and food stops just off the N3, a good break halfway." },
      { kind: "toll", title: "Mooi Toll Plaza", detail: "Mainline plaza near Mooi River. The Mooi River off-ramps are tolled too." },
      { kind: "hazard", title: "Town Hill", detail: "Long, steep hill between Hilton and Pietermaritzburg. Slow trucks, and often misty early in the morning." }
    ]},
    { name: "Pietermaritzburg to Durban", items: [
      { kind: "lane", title: "Pietermaritzburg bypass", detail: "The N3 skirts the city with exits close together. Stay in the through lanes unless you're stopping." },
      { kind: "toll", title: "Mariannhill Toll Plaza", detail: "The last plaza, near Pinetown. Queues build on Friday afternoons and before long weekends." },
      { kind: "hazard", title: "Steep hills around Pinetown", detail: "Loaded trucks crawl uphill and brake hard going down. Keep a big gap." },
      { kind: "tip", title: "R33 via Greytown", detail: "Looks shorter on the map, through Pomeroy, Tugela Ferry and Greytown, but it's slower: rural single-lane road with speed humps, potholes and livestock. Only in daylight, and best if you know it." }
    ]}
  ]
},
/* 34 */ {
  id: "dundee-nqutu", a: ["dundee"], b: ["nqutu"],
  title: "Dundee to Nqutu", route: "R68 east", distanceKm: 50, driveTime: "45 minutes to 1 hour",
  roads: ["R68"], places: ["Dundee", "Nqutu", "Isandlwana"],
  summary: "A short rural run on the R68 through battlefields country.",
  before: [
    "Fill up in Dundee; there's little in between.",
    "Drive in daylight if you can: livestock and pedestrians are common and there are few streetlights.",
    "Minibus taxis stop often, so keep a safe following distance."
  ],
  legs: [
    { name: "Dundee to Nqutu", items: [
      { kind: "lane", title: "Leaving Dundee", detail: "The R68 and R33 share the road for the first few kilometres east of Dundee. Stay on the R68 where the R33 splits off towards Vryheid." },
      { kind: "hazard", title: "Livestock and pedestrians", detail: "Cattle, goats and people on or beside the road, especially near villages and at dusk." },
      { kind: "hazard", title: "Rough sections", detail: "Potholes and broken edges in places. Slow down and don't swerve suddenly." },
      { kind: "safety", title: "Taxis stopping", detail: "Minibus taxis pull over to drop off and pick up, sometimes without warning. Keep a gap and don't overtake on blind rises." },
      { kind: "tip", title: "Battlefields", detail: "Isandlwana and Rorke's Drift are signposted in this area if you're visiting the battlefields." }
    ]}
  ]
},
/* 35 */ {
  id: "joburg-southcoast", a: ["joburg", "pretoria"], b: ["southcoast", "portedward"],
  title: "Johannesburg to Margate (South Coast)", route: "N3 to Durban, then the N2 south and the R61", distanceKm: 690, driveTime: "7½–8½ hours",
  roads: ["N3", "N2", "R61"], places: ["Heidelberg", "Villiers", "Harrismith", "Van Reenen", "Ladysmith", "Estcourt", "Mooi River", "Pietermaritzburg", "Pinetown", "Amanzimtoti", "Scottburgh", "Hibberdene", "Port Shepstone", "Shelly Beach", "Uvongo", "Margate"],
  summary: "The N3 down to Durban, then south along the coast. One of the busiest holiday drives in December.",
  before: [
    "Have a card or cash for five N3 mainline plazas (De Hoek, Wilge, Tugela, Mooi and Mariannhill), plus the Oribi plaza if you go past Port Shepstone (R41.00 for a car).",
    "Save the N3 Helpline: 0800 63 43 57 (24 hours).",
    "On peak December days, leave very early; the N3 can crawl from Harrismith onwards.",
    "Plan a break at Harrismith or Mooi River.",
    "Check @N3Route on X for closures before you leave."
  ],
  legs: [
    { name: "Johannesburg to Harrismith", items: [
      { kind: "toll", title: "De Hoek Toll Plaza", detail: "The first plaza, just past Heidelberg." },
      { kind: "toll", title: "Wilge Toll Plaza", detail: "Mainline plaza on the Free State stretch between Villiers and Harrismith." },
      { kind: "hazard", title: "Long, straight Free State roads", detail: "Fatigue is the main risk here. Swap drivers or stop if you feel drowsy." },
      { kind: "fuel", title: "Harrismith", detail: "Big 24-hour fuel and food stops just off the N3. Roughly halfway to Durban." }
    ]},
    { name: "Harrismith to Pietermaritzburg", items: [
      { kind: "hazard", title: "Van Reenen's Pass", detail: "Steep, winding pass into KwaZulu-Natal and a major truck route. Expect slow trucks and breakdowns; don't tailgate." },
      { kind: "weather", title: "Mist, and snow in winter", detail: "Thick mist is common on the pass. Snow can close it on cold winter days." },
      { kind: "toll", title: "Tugela Toll Plaza", detail: "Mainline plaza near Ladysmith." },
      { kind: "toll", title: "Mooi Toll Plaza", detail: "Mainline plaza near Mooi River." },
      { kind: "hazard", title: "Town Hill", detail: "Long, steep descent into Pietermaritzburg. Slow trucks, and often misty in the morning." }
    ]},
    { name: "Pietermaritzburg to Durban", items: [
      { kind: "toll", title: "Mariannhill Toll Plaza", detail: "The last N3 plaza, near Pinetown. Queues build before long weekends." },
      { kind: "lane", title: "EB Cloete interchange", detail: "Near Westville, follow signs for the N2 south (Port Shepstone) instead of carrying on into Durban. Get into the right lanes early; it's a busy interchange." }
    ]},
    { name: "Durban to Margate", items: [
      { kind: "hazard", title: "Amanzimtoti and Kingsburgh", detail: "Busy with local traffic and exits close together. Keep a gap and signal early." },
      { kind: "hazard", title: "Single-carriageway sections", detail: "The N2 narrows south of Scottburgh in places. Don't overtake on blind rises." },
      { kind: "toll", title: "Ramp tolls near Port Shepstone", detail: "Between Durban and Margate you pay at the Oribi plaza on the main road. The Umtentweni and Izotsha (Shelly Beach) ramps are tolled if you use those exits." },
      { kind: "lane", title: "Onto the R61", detail: "At Port Shepstone, keep on the coast road for Shelly Beach, Uvongo and Margate. The N2 turns inland toward Kokstad." }
    ]}
  ]
},
/* 36 */ {
  id: "durban-stlucia", a: ["durban"], b: ["stlucia", "hipark"],
  title: "Durban to St Lucia", route: "N2 north via Ballito and Empangeni, then the R618 from Mtubatuba", distanceKm: 250, driveTime: "2½–3 hours",
  roads: ["N2", "R618"], places: ["Umhlanga", "King Shaka", "Tongaat", "oThongathi", "Ballito", "KwaDukuza", "Stanger", "Gingindlovu", "Mtunzini", "Empangeni", "Richards Bay", "Mtubatuba", "St Lucia"],
  summary: "The N2 North Coast toll road, then sugar-cane country and a short run to the estuary.",
  before: [
    "Have a card or cash for the North Coast toll plazas, including oThongathi, Mvoti and Mtunzini.",
    "On holiday weekends, leave Durban early; traffic towards Ballito backs up.",
    "Arrive in daylight. Hippos walk the streets of St Lucia at night, so drive slowly after dark.",
    "Fill up in Empangeni or Mtubatuba."
  ],
  legs: [
    { name: "Durban to KwaDukuza", items: [
      { kind: "hazard", title: "Umhlanga and Gateway traffic", detail: "The N2 near Umhlanga and Mount Edgecombe is busy at peak times." },
      { kind: "toll", title: "oThongathi Toll Plaza", detail: "Mainline plaza between King Shaka Airport and Ballito." },
      { kind: "toll", title: "Mvoti Toll Plaza", detail: "Mainline plaza near KwaDukuza (Stanger)." }
    ]},
    { name: "KwaDukuza to Empangeni", items: [
      { kind: "toll", title: "Mtunzini Toll Plaza", detail: "Mainline plaza near Mtunzini." },
      { kind: "hazard", title: "Cane and timber trucks", detail: "Heavy trucks join from farm roads and slow down on hills. Watch for mud on the road in the harvest season." }
    ]},
    { name: "Empangeni to St Lucia", items: [
      { kind: "hazard", title: "Pedestrians and livestock", detail: "Further north, people and animals use the road verges. Take extra care at dusk." },
      { kind: "lane", title: "Turn off at Mtubatuba", detail: "Leave the N2 at Mtubatuba and take the R618 east to St Lucia, about 25 km." },
      { kind: "safety", title: "Hippos after dark", detail: "Hippos graze in St Lucia town at night. Drive slowly, and don't get out to look." }
    ]}
  ]
},
/* 37 */ {
  id: "joburg-eastlondon", a: ["joburg", "pretoria"], b: ["eastlondon"],
  title: "Johannesburg to East London", route: "N1 to Bloemfontein, then the N6 via Aliwal North and Komani", distanceKm: 990, driveTime: "10–11 hours",
  roads: ["N1", "N6"], places: ["Grasmere", "Parys", "Kroonstad", "Winburg", "Brandfort", "Bloemfontein", "Reddersburg", "Smithfield", "Rouxville", "Aliwal North", "Jamestown", "Penhoek", "Komani", "Queenstown", "Cathcart", "Stutterheim"],
  summary: "A long day: fast N1 freeway to Bloemfontein, then the toll-free N6 across the Orange River and through the Eastern Cape highlands.",
  before: [
    "Have a card or cash for the N1 tolls (Grasmere, Vaal and Verkeerdevlei). The N6 has no tolls.",
    "It's a 10-hour-plus drive. Consider an overnight stop in Bloemfontein or Aliwal North.",
    "Penhoek Pass gets mist, and snow in winter. Check conditions before you go.",
    "Fill up in Bloemfontein and Aliwal North; towns are far apart on the N6."
  ],
  legs: [
    { name: "Johannesburg to Bloemfontein", items: [
      { kind: "toll", title: "Three N1 toll plazas", detail: "Grasmere (south of Joburg), Vaal (near Parys) and Verkeerdevlei (near Brandfort)." },
      { kind: "hazard", title: "Long, straight Free State roads", detail: "Fatigue is the main risk. Swap drivers or stop if you feel drowsy." },
      { kind: "lane", title: "Onto the N6", detail: "The N6 starts at an interchange on the N1 western bypass around Bloemfontein. Follow the N6 signs for Aliwal North." }
    ]},
    { name: "Bloemfontein to Aliwal North", items: [
      { kind: "hazard", title: "Single carriageway with trucks", detail: "Mostly two-lane road with heavy trucks. Only overtake where you can see well ahead." },
      { kind: "safety", title: "Small towns", detail: "The N6 runs through or past Reddersburg, Smithfield and Rouxville. Slow down for the town speed limits." },
      { kind: "fuel", title: "Aliwal North", detail: "Fuel and food just after crossing the Orange River into the Eastern Cape." }
    ]},
    { name: "Aliwal North to East London", items: [
      { kind: "weather", title: "Penhoek Pass", detail: "Mountain pass north of Komani. Mist is common, and snow can close it in winter." },
      { kind: "hazard", title: "Livestock and potholes", detail: "Animals on the road and patched surfaces are common in the Eastern Cape. Avoid driving this stretch at night." },
      { kind: "lane", title: "Through Komani", detail: "The N6 runs through Komani (Queenstown) with robots and traffic circles. Follow the N6 signs for East London." },
      { kind: "lane", title: "East London end", detail: "The N6 ends at the N2 interchange on the edge of the city." }
    ]}
  ]
},
/* 38 */ {
  id: "bloem-durban", a: ["bloem"], b: ["durban"],
  title: "Bloemfontein to Durban", route: "N1 to Winburg, the N5 via Bethlehem to Harrismith, then the N3", distanceKm: 650, driveTime: "7–8 hours",
  roads: ["N1", "N5", "N3"], places: ["Brandfort", "Winburg", "Senekal", "Paul Roux", "Bethlehem", "Kestell", "Harrismith", "Van Reenen", "Ladysmith", "Estcourt", "Mooi River", "Pietermaritzburg", "Pinetown"],
  summary: "Free State farm roads through Bethlehem, then the N3 over Van Reenen's Pass and down to the coast.",
  before: [
    "Have a card or cash for the tolls: Verkeerdevlei on the N1, then Tugela, Mooi and Mariannhill on the N3.",
    "Save the N3 Helpline: 0800 63 43 57 (24 hours).",
    "Try to cross Van Reenen's Pass in daylight; mist is common.",
    "Fill up in Bethlehem or Harrismith."
  ],
  legs: [
    { name: "Bloemfontein to Bethlehem", items: [
      { kind: "toll", title: "Verkeerdevlei Toll Plaza", detail: "On the N1 near Brandfort, before you turn off at Winburg." },
      { kind: "lane", title: "Onto the N5 at Winburg", detail: "Leave the N1 at the Winburg interchange and follow the N5 east towards Senekal and Bethlehem." },
      { kind: "hazard", title: "Two-lane farm road", detail: "The N5 is mostly single carriageway with trucks and farm vehicles. Watch for crossroads without robots." },
      { kind: "safety", title: "Through Senekal", detail: "The N5 runs through the town centre. Slow down for pedestrians and intersections." }
    ]},
    { name: "Bethlehem to Harrismith", items: [
      { kind: "lane", title: "Through Bethlehem", detail: "The N5 runs through the city centre on one-way streets. Follow the N5 signs carefully." },
      { kind: "fuel", title: "Bethlehem", detail: "Plenty of fuel and food; a good break before the N3." },
      { kind: "lane", title: "Onto the N3 at Harrismith", detail: "The N5 ends at an interchange with the N3. Join the N3 towards Durban." }
    ]},
    { name: "Harrismith to Pietermaritzburg", items: [
      { kind: "hazard", title: "Van Reenen's Pass", detail: "Steep, winding pass into KwaZulu-Natal and a major truck route. Expect slow trucks and breakdowns." },
      { kind: "weather", title: "Mist, and snow in winter", detail: "Thick mist is common on the pass. Snow can close it on cold winter days." },
      { kind: "toll", title: "Tugela Toll Plaza", detail: "Mainline plaza near Ladysmith." },
      { kind: "toll", title: "Mooi Toll Plaza", detail: "Mainline plaza near Mooi River." },
      { kind: "hazard", title: "Town Hill", detail: "Long, steep descent into Pietermaritzburg. Slow trucks, and often misty in the morning." }
    ]},
    { name: "Pietermaritzburg to Durban", items: [
      { kind: "lane", title: "Pietermaritzburg bypass", detail: "The N3 skirts the city with exits close together. Stay in the through lanes." },
      { kind: "toll", title: "Mariannhill Toll Plaza", detail: "The last plaza, near Pinetown. Queues build before long weekends." },
      { kind: "hazard", title: "Steep hills around Pinetown", detail: "Loaded trucks crawl uphill and brake hard going down. Keep a big gap." }
    ]}
  ]
},
/* 39 */ {
  id: "capetown-durbanville", a: ["capetown", "ctairport"], b: ["durbanville"],
  title: "Cape Town to the Durbanville Winelands", route: "N1 to Durbanville, then Koeberg Road (M58) into the vineyards", distanceKm: 35, driveTime: "40–50 minutes",
  roads: ["N1", "R302", "M13", "M58", "M48"], places: ["Century City", "Plattekloof", "Tyger Valley", "Bellville", "Durbanville", "Koeberg Road", "Loch Lynne", "Diemersdal", "Meerendal"],
  summary: "A short run out on the N1, through Durbanville town, then quiet country roads to the wine farms, including Loch Lynne on Koeberg Road.",
  before: [
    "No toll plazas.",
    "Agree on a designated driver if there's wine tasting or a function. Breath-test roadblocks are common on weekends.",
    "Check your venue's directions or booking for the exact farm entrance: they can be easy to miss.",
    "Fill up in Durbanville if you need fuel. There's nothing once you're among the farms."
  ],
  legs: [
    { name: "Cape Town to Bellville", items: [
      { kind: "lane", title: "Onto the N1", detail: "From the City Bowl and Foreshore, join the N1 heading out of town towards Paarl." },
      { kind: "hazard", title: "Century City and Plattekloof", detail: "Queues build around the Century City and Plattekloof interchanges at peak times and on weekends near the malls." },
      { kind: "safety", title: "Stay on the highway", detail: "Keep doors locked and don't stop on the shoulder. If you break down, pull as far left as you can and call for help." }
    ]},
    { name: "Bellville to Durbanville", items: [
      { kind: "lane", title: "Turning off for Durbanville", detail: "Leave the N1 for Durbanville via the R302 (Durban Road) or the M13 past Tyger Valley. Follow your maps app for the exit that suits your farm." },
      { kind: "hazard", title: "Tyger Valley traffic", detail: "Busy around the Tyger Valley and Willowbridge shopping area, especially on Saturday mornings." },
      { kind: "fuel", title: "Durbanville town", detail: "Fuel, shops and ATMs in town: the last stop before the farms." }
    ]},
    { name: "Durbanville to the wine farms", items: [
      { kind: "lane", title: "Koeberg Road (M58)", detail: "From the circle in Durbanville town centre, Koeberg Road heads north out of town past Loch Lynne and other farms." },
      { kind: "hazard", title: "Narrow country roads", detail: "Two-lane roads through the vineyards, with bends, slow farm vehicles and weekend cyclists. Take it easy." },
      { kind: "tip", title: "Farm entrances", detail: "Slow down as you get close: gates and turn-offs come up quickly, and some have a gravel driveway." },
      { kind: "safety", title: "Driving back at night", detail: "The farm roads are dark and unlit. Watch for people walking on the verge and for other drivers who've been tasting." }
    ]}
  ]
},
/* 40 */ {
  id: "joburg-mbombela", a: ["joburg", "pretoria"], b: ["mbombela"],
  title: "Johannesburg to Mbombela (Nelspruit)", route: "N12 to eMalahleni, then the N4 via Middelburg and eNtokozweni", distanceKm: 330, driveTime: "3½–4 hours",
  roads: ["N12", "N4"], places: ["eMalahleni", "Witbank", "Middelburg", "Belfast", "eMakhazeni", "Machadodorp", "eNtokozweni", "Waterval Boven", "Ngodwana", "Schoemanskloof", "Mbombela", "Nelspruit"],
  summary: "Highveld freeway to eMalahleni, two toll plazas on the N4, then a choice of two valleys down into the Lowveld.",
  before: [
    "Have a card or cash ready for two toll plazas: Middelburg and Machado.",
    "Expect heavy trucks all the way: this is the main road to Maputo.",
    "Check the weather around Belfast. Thick mist is common, especially early and late in the day.",
    "Coming from Pretoria, take the N4 east instead and add the Diamond Hill toll plaza."
  ],
  legs: [
    { name: "Johannesburg to eMalahleni", items: [
      { kind: "lane", title: "N12 out of Joburg", detail: "Head east on the N12 past the East Rand. It joins the N4 at eMalahleni (Witbank)." },
      { kind: "hazard", title: "Coal trucks", detail: "Slow, heavy trucks around Ogies and eMalahleni, and the road surface suffers for it. Watch for potholes in the left lane." },
      { kind: "fuel", title: "eMalahleni and Middelburg", detail: "Plenty of fuel and food at both towns, just off the highway." }
    ]},
    { name: "eMalahleni to eNtokozweni", items: [
      { kind: "toll", title: "Middelburg Toll Plaza", detail: "Mainline plaza just before the first Middelburg off-ramp." },
      { kind: "fuel", title: "Alzu Petroport", detail: "Big 24-hour stop on both sides of the N4 between Middelburg and Belfast. A good halfway break." },
      { kind: "weather", title: "Highveld mist around Belfast", detail: "Mist can come down quickly around Belfast (eMakhazeni). Slow down, lights on, and leave a big gap." },
      { kind: "toll", title: "Machado Toll Plaza", detail: "Mainline plaza near eNtokozweni (Machadodorp)." }
    ]},
    { name: "eNtokozweni to Mbombela", items: [
      { kind: "tip", title: "Two ways down", detail: "After the Machado plaza the N4 splits. Schoemanskloof is usually quicker and quieter; the Elands River valley goes via Waterval Boven and Ngodwana. They meet again near Montrose." },
      { kind: "hazard", title: "Elands River valley", detail: "Winding road with a tunnel at Waterval Boven, heavy trucks and few safe places to pass or stop. Don't overtake on the bends." },
      { kind: "safety", title: "Trucks on the descents", detail: "Loaded trucks crawl down in low gear and some lose their brakes. Never sit close behind one on a downhill." },
      { kind: "lane", title: "Into Mbombela", detail: "Stay on the N4 northern bypass if you're passing through to White River or Kruger. For town, take the R104 exit." }
    ]}
  ]
},
/* 41 */ {
  id: "durban-portedward", a: ["durban"], b: ["portedward"],
  title: "Durban to Port Edward", route: "N2 south to Port Shepstone, then the R61 past Margate", distanceKm: 170, driveTime: "About 2 hours",
  roads: ["N2", "R61", "R102", "R620"], places: ["Amanzimtoti", "Kingsburgh", "Umkomaas", "Scottburgh", "Hibberdene", "Port Shepstone", "Shelly Beach", "Margate", "Ramsgate", "Southbroom", "Port Edward"],
  summary: "The whole KZN South Coast: quick N2 to Port Shepstone, then the R61 down to the last town before the Eastern Cape.",
  before: [
    "Have a card or cash ready for the South Coast toll road around Port Shepstone.",
    "Fill up before Southbroom. Fuel is thinner on the last stretch to Port Edward.",
    "In December, leave early: the road past Amanzimtoti and through the Margate area gets very busy.",
    "Going on to the Wild Coast Sun? It's just across the Mtamvuna River bridge after Port Edward."
  ],
  legs: [
    { name: "Durban to Scottburgh", items: [
      { kind: "hazard", title: "Amanzimtoti and Kingsburgh", detail: "The busiest part of the N2 south of Durban. Queues at peak hours and on holiday weekends." },
      { kind: "tip", title: "R102 alternative", detail: "The old coast road runs alongside the N2. It's slower, with robots and towns, but useful if the N2 is blocked." }
    ]},
    { name: "Scottburgh to Port Shepstone", items: [
      { kind: "hazard", title: "Single-carriageway sections", detail: "The N2 narrows in places south of Scottburgh. Overtake only on the passing lanes." },
      { kind: "safety", title: "Pedestrians and taxis", detail: "People cross the N2 near Umzinto and Hibberdene, and taxis stop on the shoulder. Take extra care at dusk." },
      { kind: "toll", title: "South Coast toll road", detail: "Tolled from around Hibberdene to Southbroom, with the Oribi mainline plaza and ramp plazas at Umtentweni and Izotsha (Shelly Beach). What you pay depends on where you leave it." }
    ]},
    { name: "Port Shepstone to Port Edward", items: [
      { kind: "lane", title: "Onto the R61", detail: "At Port Shepstone the N2 turns inland towards Kokstad. Keep left for the R61 down the coast." },
      { kind: "hazard", title: "Holiday traffic near Margate", detail: "The exits for Shelly Beach, Uvongo, Margate and Ramsgate back up in December and over Easter." },
      { kind: "fuel", title: "Last big stops", detail: "Shelly Beach and Margate have the last big choice of fuel, shops and ATMs." },
      { kind: "safety", title: "Southbroom to Port Edward", detail: "Quieter, more rural road with pedestrians, livestock and few streetlights. Best in daylight." },
      { kind: "tip", title: "The Eastern Cape border", detail: "Port Edward is the last town in KZN. The R61 carries on over the Mtamvuna River towards Bizana and the Wild Coast." }
    ]}
  ]
},
/* 42 */ {
  id: "capetown-mosselbay", a: ["capetown"], b: ["mosselbay"],
  title: "Cape Town to Mossel Bay", route: "N2 via Caledon, Swellendam and Riversdale", distanceKm: 385, driveTime: "4–4½ hours",
  roads: ["N2"], places: ["Somerset West", "Sir Lowry's Pass", "Grabouw", "Caledon", "Riviersonderend", "Swellendam", "Heidelberg", "Riversdale", "Albertinia", "Mossel Bay", "Hartenbos"],
  summary: "No tolls and one mountain pass, then long open stretches through the Overberg to the start of the Garden Route.",
  before: [
    "No toll plazas between Cape Town and Mossel Bay.",
    "Leave early to miss N2 traffic through Somerset West.",
    "Check wind warnings for Sir Lowry's Pass if you're towing.",
    "Plan a stop at Swellendam or Riversdale: the straight stretches after that are tiring."
  ],
  legs: [
    { name: "Cape Town to Swellendam", items: [
      { kind: "safety", title: "N2 past the airport", detail: "Stay on the N2, keep doors locked and don't stop on the shoulder." },
      { kind: "hazard", title: "Somerset West traffic lights", detail: "The N2 runs through a string of robots here. It backs up on Friday afternoons and at the start of holidays." },
      { kind: "weather", title: "Sir Lowry's Pass", detail: "Strong summer winds and winter mist. Slow down, especially towing." },
      { kind: "hazard", title: "Houwhoek Pass", detail: "Bends and slow trucks between Grabouw and Botrivier. Use the passing lanes." },
      { kind: "fuel", title: "Caledon and Swellendam", detail: "Fuel and food on the Overberg stretch." }
    ]},
    { name: "Swellendam to Mossel Bay", items: [
      { kind: "hazard", title: "Long overtaking stretches", detail: "Single carriageway with trucks and caravans. Wait for the passing lanes rather than risking it on a rise." },
      { kind: "safety", title: "Fatigue", detail: "Long, straight and warm in summer. Swap drivers or stop if you feel drowsy." },
      { kind: "fuel", title: "Riversdale and Albertinia", detail: "The last fuel and food stops before Mossel Bay." },
      { kind: "lane", title: "Into Mossel Bay", detail: "The N2 bypasses the town. Take the Mossel Bay exit (R102) for the centre and the Point, or carry on for Hartenbos and George." },
      { kind: "hazard", title: "December traffic", detail: "Mossel Bay, Hartenbos and the beaches fill up over the summer holidays. Allow extra time for the last few kilometres." }
    ]}
  ]
},
/* 43 */ {
  id: "joburg-clarens", a: ["joburg", "pretoria"], b: ["clarens"],
  title: "Johannesburg to Clarens", route: "N3 to Villiers, then the R26 via Frankfort and Reitz to Bethlehem, and the R712", distanceKm: 320, driveTime: "3½–4 hours",
  roads: ["N3", "R26", "R712", "N5"], places: ["Heidelberg", "Villiers", "Frankfort", "Tweeling", "Reitz", "Bethlehem", "Clarens", "Golden Gate"],
  summary: "An easy N3 start, then Free State farm roads to Bethlehem and a short mountain run into Clarens.",
  before: [
    "Have a card or cash ready for the De Hoek toll plaza on the N3.",
    "Fill up before you leave the N3. The towns on the R26 are small and far apart.",
    "Do the farm roads in daylight: potholes, livestock and no streetlights.",
    "In winter, check for snow and ice around Clarens and Golden Gate before you go."
  ],
  legs: [
    { name: "Johannesburg to Villiers", items: [
      { kind: "lane", title: "Joburg end", detail: "Traffic builds around Alberton and Germiston. Clear it before the afternoon peak, especially on a Friday." },
      { kind: "toll", title: "De Hoek Toll Plaza", detail: "Mainline plaza just past Heidelberg. It's the only toll on this route." },
      { kind: "lane", title: "Leaving the N3 at Villiers", detail: "Take the Villiers off-ramp for the R26 towards Frankfort." }
    ]},
    { name: "Villiers to Bethlehem", items: [
      { kind: "hazard", title: "Potholes on the R26", detail: "Free State secondary roads are often badly potholed. Slow down, especially after rain when the holes fill with water." },
      { kind: "safety", title: "Livestock and farm vehicles", detail: "Cattle, sheep and slow tractors on a two-lane road with narrow shoulders." },
      { kind: "fuel", title: "Frankfort and Reitz", detail: "Small towns with fuel. Don't count on anything in between." },
      { kind: "lane", title: "Through Bethlehem", detail: "Follow the signs through town for the R712 to Clarens. Bethlehem is the last big town for fuel, shops and ATMs." }
    ]},
    { name: "Bethlehem to Clarens", items: [
      { kind: "hazard", title: "R712 to Clarens", detail: "About 35 km of rolling road with bends near the end. Watch for cyclists and slow traffic on weekends." },
      { kind: "weather", title: "Snow, ice and storms", detail: "Snow and black ice are possible in winter, and summer afternoons bring heavy thunderstorms." },
      { kind: "tip", title: "Via Harrismith and Golden Gate", detail: "The scenic alternative: stay on the N3 to Harrismith, then the R712 through Golden Gate. It's longer and adds the Wilge toll plaza." },
      { kind: "tip", title: "Weekends in Clarens", detail: "The village square fills up on Saturdays and long weekends. Park once and walk." }
    ]}
  ]
},
/* 44 */ {
  id: "joburg-beitbridge", a: ["joburg", "pretoria"], b: ["beitbridge"],
  title: "Johannesburg to Beitbridge (Zimbabwe border)", route: "N1 via Pretoria, Polokwane, Makhado and Musina", distanceKm: 530, driveTime: "5½–6½ hours, plus border queues",
  roads: ["N1"], places: ["Pretoria", "Hammanskraal", "Bela-Bela", "Modimolle", "Mokopane", "Polokwane", "Makhado", "Louis Trichardt", "Musina", "Beitbridge"],
  summary: "The N1 north all the way: six toll plazas, a mountain range with two tunnels, then the busiest land border in the region.",
  before: [
    "Have a card or cash ready for six toll plazas between Pretoria and Musina.",
    "Have your passport, the car's registration papers, and a letter from the bank or owner if the car isn't fully yours.",
    "In December, expect long queues at the border. Fill up, buy food and water, and charge your phone in Musina first.",
    "Plan to arrive in daylight. The last stretch and the border area are not where you want to be stuck at night."
  ],
  back: {
    route: "N1 via Musina, Makhado, Polokwane and Pretoria",
    summary: "The N1 south all the way: first the busiest land border in the region, then a mountain range with two tunnels, and six toll plazas between Musina and Pretoria.",
    before: [
      "Have a card or cash ready for six toll plazas between Musina and Pretoria.",
      "Have your passport, the car's registration papers, and a letter from the bank or owner if the car isn't fully yours.",
      "In early January, expect long queues at the border. Fill up, buy food and water, and charge your phone before you join the queue.",
      "Cross early in the day. The border area and the stretch to Makhado are not where you want to be stuck at night."
    ]
  },
  legs: [
    { name: "Johannesburg to Polokwane", items: [
      { kind: "lane", title: "N1 through Pretoria", detail: "From Joburg, stay on the N1 past Midrand and Centurion. North of Pretoria the road becomes the toll route to Polokwane.",
        back: { detail: "After Pumulani, stay on the N1 past Pretoria, Centurion and Midrand into Joburg. There are no more toll plazas." } },
      { kind: "toll", title: "Pumulani Toll Plaza", detail: "Just north of Pretoria." },
      { kind: "toll", title: "Carousel Toll Plaza", detail: "Between Hammanskraal and Bela-Bela." },
      { kind: "toll", title: "Kranskop Toll Plaza", detail: "Between Bela-Bela and Modimolle." },
      { kind: "hazard", title: "Freeway ends at Modimolle", detail: "After Modimolle the N1 is mostly single carriageway with passing lanes. Wait for them rather than overtaking on a rise.",
        back: { title: "Freeway starts at Modimolle", detail: "Until Modimolle the N1 is mostly single carriageway with passing lanes. Wait for them rather than overtaking on a rise." } },
      { kind: "toll", title: "Nyl Toll Plaza", detail: "Between Modimolle and Mokopane." },
      { kind: "lane", title: "Polokwane eastern bypass", detail: "Stay on the bypass unless you're stopping in town. It's the last big city for shops and banks.",
        back: { detail: "Stay on the bypass unless you're stopping in town. It's the biggest city for shops and banks before Pretoria." } }
    ]},
    { name: "Polokwane to Makhado", items: [
      { kind: "toll", title: "Capricorn Toll Plaza", detail: "Between Polokwane and Makhado (Louis Trichardt)." },
      { kind: "safety", title: "Animals and pedestrians", detail: "Rural stretches with people walking along the road and livestock on the verge. Slow down at dusk." },
      { kind: "fuel", title: "Makhado (Louis Trichardt)", detail: "Fuel and food before the climb over the Soutpansberg.",
        back: { detail: "Fuel and food after the Soutpansberg, before the stretch to Polokwane." } }
    ]},
    { name: "Makhado to Beitbridge", items: [
      { kind: "hazard", title: "Soutpansberg and its tunnels", detail: "North of Makhado the N1 climbs through the mountains and two short tunnels. Lights on, no overtaking, and watch for slow trucks.",
        back: { detail: "Before Makhado the N1 winds through the mountains and two short tunnels. Lights on, no overtaking, and watch for slow trucks." } },
      { kind: "toll", title: "Baobab Toll Plaza", detail: "Between Makhado and Musina." },
      { kind: "fuel", title: "Musina", detail: "The last town before the border: fill up, buy water and food, and draw cash.",
        back: { detail: "The first town after the border: fill up, buy water and food, and draw cash. The N1 goes around the town, so turn off if you need to stop." } },
      { kind: "hazard", title: "Truck queues before the border", detail: "Trucks often queue for kilometres on the N1 between Musina and the border. Stay in the lane for light vehicles and follow the officials' directions.",
        back: { title: "Truck queues after the border", detail: "Trucks heading for Zimbabwe often queue for kilometres on the other side of the N1 between the border and Musina. Slow down and watch for people walking along the queue." } },
      { kind: "safety", title: "At the border", detail: "Keep valuables out of sight, lock the car, and only deal with officials in uniform. Ignore people offering to 'help' you jump the queue." }
    ]}
  ]
},
/* 45 */ {
  id: "joburg-mthatha", a: ["joburg", "pretoria"], b: ["mthatha"],
  title: "Johannesburg to Mthatha", route: "N3 to Pietermaritzburg, the R56 via Ixopo, then the N2 through Kokstad", distanceKm: 870, driveTime: "10–11 hours",
  roads: ["N3", "R56", "N2"], places: ["Heidelberg", "Harrismith", "Van Reenen", "Ladysmith", "Estcourt", "Mooi River", "Pietermaritzburg", "Richmond", "Ixopo", "Umzimkulu", "Kokstad", "Mount Ayliff", "Mount Frere", "KwaBhaca", "Qumbu", "Mthatha"],
  summary: "A long day: the N3 down to Pietermaritzburg, quieter country roads through Ixopo, then the N2 into the Eastern Cape.",
  before: [
    "Have a card or cash ready for four N3 toll plazas: De Hoek, Wilge, Tugela and Mooi.",
    "Leave very early so the Eastern Cape stretch after Kokstad is in daylight: livestock and potholes make it risky at night.",
    "Save the N3 Helpline: 0800 63 43 57 (24 hours).",
    "Consider splitting the trip with a night in Pietermaritzburg or Kokstad."
  ],
  legs: [
    { name: "Johannesburg to Harrismith", items: [
      { kind: "toll", title: "De Hoek Toll Plaza", detail: "The first plaza, just past Heidelberg." },
      { kind: "toll", title: "Wilge Toll Plaza", detail: "Between Villiers and Harrismith." },
      { kind: "safety", title: "Long, straight Free State roads", detail: "Fatigue is the main risk. Swap drivers or stop at Harrismith." }
    ]},
    { name: "Harrismith to Pietermaritzburg", items: [
      { kind: "hazard", title: "Van Reenen's Pass", detail: "Steep and busy with trucks. Mist is common, and it can snow in winter." },
      { kind: "toll", title: "Tugela Toll Plaza", detail: "Near Ladysmith." },
      { kind: "toll", title: "Mooi Toll Plaza", detail: "Near Mooi River." },
      { kind: "lane", title: "Off at Pietermaritzburg", detail: "Leave the N3 at Pietermaritzburg for the R56 towards Richmond and Ixopo. Your maps app will pick the exit for your part of town." }
    ]},
    { name: "Pietermaritzburg to Kokstad", items: [
      { kind: "hazard", title: "R56 country road", detail: "Two lanes through Richmond and Ixopo, with bends, slow trucks and potholes in places." },
      { kind: "safety", title: "Livestock and pedestrians", detail: "Cattle and people on the road near villages, especially around Umzimkulu. Slow down." },
      { kind: "fuel", title: "Ixopo and Kokstad", detail: "Ixopo is a small stop; Kokstad is the big one, with fuel, food and shops." }
    ]},
    { name: "Kokstad to Mthatha", items: [
      { kind: "safety", title: "Stray cattle, goats and sheep", detail: "Common on the N2 through Mount Ayliff, KwaBhaca (Mount Frere) and Qumbu. Never drive this stretch at night if you can avoid it." },
      { kind: "hazard", title: "Potholes and narrow shoulders", detail: "Keep your speed down so you can react, and watch for vehicles stopping suddenly." },
      { kind: "hazard", title: "Mthatha town traffic", detail: "Slow going through town, especially at month-end and in December." },
      { kind: "tip", title: "Via Durban instead", detail: "Some go down the N3 to Durban, then the N2 via Port Shepstone and Kokstad. It's longer, but all main road, and adds the Mariannhill and Oribi tolls." }
    ]}
  ]
},
/* 46 */ {
  id: "joburg-kimberley", a: ["joburg", "pretoria"], b: ["kimberley"],
  title: "Johannesburg to Kimberley", route: "N12 via Potchefstroom, Klerksdorp, Wolmaransstad and Warrenton", distanceKm: 480, driveTime: "About 5 hours",
  roads: ["N12"], places: ["Potchefstroom", "Klerksdorp", "Wolmaransstad", "Bloemhof", "Christiana", "Warrenton", "Kimberley"],
  summary: "No tolls, and a long, flat run west through maize country on the N12.",
  before: [
    "No toll plazas between Joburg and Kimberley.",
    "Fill up in Potchefstroom or Klerksdorp: the towns after that are smaller and further apart.",
    "Watch for heavy trucks the whole way, and drive the single-carriageway parts in daylight if you can.",
    "Going on to Upington? From Kimberley, take the N8 west to Groblershoop, then the N10. Add about 4 hours."
  ],
  legs: [
    { name: "Johannesburg to Klerksdorp", items: [
      { kind: "lane", title: "Out of Joburg", detail: "Head west on the N12 past Soweto towards Potchefstroom. Traffic builds here on Friday afternoons." },
      { kind: "fuel", title: "Potchefstroom and Klerksdorp", detail: "Plenty of fuel and food. A good place for a first stop." }
    ]},
    { name: "Klerksdorp to Kimberley", items: [
      { kind: "hazard", title: "Single carriageway with trucks", detail: "Past Klerksdorp the N12 is mostly two lanes with heavy grain and mining trucks. Overtake only where you can see far ahead." },
      { kind: "hazard", title: "Potholes and broken edges", detail: "Some stretches are patched or rough. Slow down where the surface breaks up." },
      { kind: "safety", title: "Long, flat and tiring", detail: "Straight roads and heat make it easy to drift. Stop in Wolmaransstad or Christiana if you're drowsy." },
      { kind: "lane", title: "Warrenton junction", detail: "At Warrenton the N18 splits off towards Vryburg. Stay on the N12 for Kimberley." }
    ]}
  ]
},
/* 47 */ {
  id: "durban-richardsbay", a: ["durban"], b: ["richardsbay"],
  title: "Durban to Richards Bay", route: "N2 North Coast toll road, then the John Ross Parkway (R34)", distanceKm: 175, driveTime: "About 2 hours",
  roads: ["N2", "R34"], places: ["Umhlanga", "Ballito", "KwaDukuza", "Stanger", "Gingindlovu", "Mtunzini", "Empangeni", "Richards Bay"],
  summary: "A fast run up the N2 through three toll plazas and sugar-cane country to the harbour city.",
  before: [
    "Have a card or cash ready for three toll plazas: oThongathi, Mvoti and Mtunzini.",
    "Avoid Umhlanga and Gateway at weekday peaks to save time getting out of Durban.",
    "Expect heavy trucks heading to and from the harbour."
  ],
  legs: [
    { name: "Durban to KwaDukuza", items: [
      { kind: "hazard", title: "Umhlanga and Gateway traffic", detail: "The N2 north of Durban backs up at peak times and on weekends." },
      { kind: "toll", title: "oThongathi Toll Plaza", detail: "Mainline plaza between King Shaka Airport and Ballito." },
      { kind: "toll", title: "Mvoti Toll Plaza", detail: "Mainline plaza near KwaDukuza (Stanger)." }
    ]},
    { name: "KwaDukuza to Richards Bay", items: [
      { kind: "toll", title: "Mtunzini Toll Plaza", detail: "Mainline plaza near Mtunzini." },
      { kind: "hazard", title: "Cane and timber trucks", detail: "Slow, heavy trucks join from farm roads, especially in the cutting season. Keep a big gap." },
      { kind: "lane", title: "Turn-off to Richards Bay", detail: "Leave the N2 for the John Ross Parkway (R34) towards Richards Bay; Empangeni is off the other side of the N2." },
      { kind: "safety", title: "Pedestrians near Esikhawini", detail: "People cross the main roads near Esikhawini and Empangeni. Take extra care at dusk." }
    ]}
  ]
},
/* 48 */ {
  id: "joburg-lebombo", a: ["joburg", "pretoria"], b: ["lebombo"],
  title: "Johannesburg to Komatipoort (Lebombo border)", route: "N12 and N4 via eMalahleni, Mbombela and Malelane", distanceKm: 450, driveTime: "About 5 hours, plus border queues",
  roads: ["N12", "N4"], places: ["eMalahleni", "Middelburg", "Belfast", "Machadodorp", "eNtokozweni", "Mbombela", "Nelspruit", "Kaapmuiden", "Malelane", "Komatipoort", "Lebombo"],
  summary: "The N4 Maputo Corridor all the way to Mozambique: three toll plazas, a long descent into the Lowveld, and a border that gets very busy over the holidays.",
  before: [
    "Have a card or cash ready for three toll plazas: Middelburg, Machado and Nkomazi. From Pretoria, add Diamond Hill.",
    "For Mozambique, take your passport, the car's registration papers, and a letter from the bank or owner if the car isn't fully yours. Check the current entry requirements before you go.",
    "The border is open 24 hours, but queues can be very long in December and over Easter.",
    "Expect heavy truck traffic all the way: this is the main freight road to Maputo."
  ],
  legs: [
    { name: "Johannesburg to eNtokozweni", items: [
      { kind: "lane", title: "N12 to eMalahleni", detail: "Head east on the N12. It joins the N4 at eMalahleni (Witbank)." },
      { kind: "toll", title: "Middelburg Toll Plaza", detail: "Mainline plaza before Middelburg." },
      { kind: "weather", title: "Mist around Belfast", detail: "Thick mist can come down quickly. Lights on and leave a big gap." },
      { kind: "toll", title: "Machado Toll Plaza", detail: "Near eNtokozweni (Machadodorp)." }
    ]},
    { name: "eNtokozweni to Malelane", items: [
      { kind: "tip", title: "Two ways down", detail: "Schoemanskloof is usually quicker; the Elands River valley goes via Waterval Boven. They meet again near Montrose." },
      { kind: "safety", title: "Trucks on the descents", detail: "Never sit close behind a loaded truck going downhill." },
      { kind: "lane", title: "Mbombela bypass", detail: "Stay on the N4 bypass unless you're stopping in town." },
      { kind: "toll", title: "Nkomazi Toll Plaza", detail: "Just east of Kaapmuiden." }
    ]},
    { name: "Malelane to the Lebombo border", items: [
      { kind: "safety", title: "Single-lane sections with trucks", detail: "Heavy freight traffic and few places to pass. Be patient." },
      { kind: "fuel", title: "Komatipoort", detail: "The last South African town: fuel, food and cash before the border." },
      { kind: "hazard", title: "Border queues", detail: "Over the holidays, light vehicles may be processed at a checkpoint a few kilometres before the border. Follow the officials' directions and don't try to skip the queue." },
      { kind: "tip", title: "On to Maputo", detail: "After Ressano Garcia, the toll road continues about 90 km to Maputo, with toll plazas on the Mozambique side." }
    ]}
  ]
},
/* 49 */ {
  id: "durban-underberg", a: ["durban"], b: ["underberg"],
  title: "Durban to Underberg", route: "N3 to Howick, then the R617 via Bulwer", distanceKm: 200, driveTime: "2½–3 hours",
  roads: ["N3", "R617"], places: ["Pinetown", "Pietermaritzburg", "Howick", "Boston", "Bulwer", "Underberg", "Himeville"],
  summary: "N3 up through the Midlands, then a winding mountain road into the southern Drakensberg.",
  before: [
    "Have a card or cash for the Mariannhill toll plaza. It's the only toll on this route.",
    "Fill up in Howick if you need to: there's little fuel until Underberg.",
    "Check the weather: mist and summer storms are common, and it can snow in winter.",
    "Heading up Sani Pass? You need your passport for the Lesotho border, and the top section needs a high-clearance 4x4. Check current conditions first."
  ],
  legs: [
    { name: "Durban to Howick", items: [
      { kind: "toll", title: "Mariannhill Toll Plaza", detail: "Mainline plaza near Pinetown." },
      { kind: "hazard", title: "Steep hills around Pinetown", detail: "Loaded trucks crawl uphill and brake hard going down. Keep a big gap." },
      { kind: "hazard", title: "Town Hill", detail: "Long, steep climb out of Pietermaritzburg towards Hilton, often misty early in the morning." },
      { kind: "lane", title: "Off at Howick", detail: "Leave the N3 at Howick for the R617 towards Boston and Bulwer." }
    ]},
    { name: "Howick to Underberg", items: [
      { kind: "hazard", title: "Winding mountain road", detail: "The R617 has tight bends and steep sections, especially around Bulwer. Take it slowly." },
      { kind: "weather", title: "Mist and storms", detail: "Mist can come down fast, and summer afternoons bring heavy thunderstorms." },
      { kind: "safety", title: "Livestock and slow farm traffic", detail: "Cattle on the road and tractors on the bends. Watch for them after blind corners." },
      { kind: "fuel", title: "Underberg", detail: "Fuel, shops and the last ATMs before Himeville and the Sani Pass road." }
    ]}
  ]
},
/* 50 */ {
  id: "umhlanga-ballito", a: ["umhlanga"], b: ["ballito"],
  title: "Umhlanga and Durban North to Ballito", route: "N2 past King Shaka Airport, or the M4 coast road", distanceKm: 30, driveTime: "25–40 minutes",
  roads: ["N2", "M4"], places: ["Durban North", "Umhlanga", "Gateway", "Sibaya", "La Mercy", "King Shaka", "Tongaat", "Ballito", "Salt Rock"],
  summary: "A short hop up the North Coast: the N2 past the airport with one toll plaza, or the toll-free M4 along the coast.",
  before: [
    "Have a card or cash for the oThongathi Toll Plaza, or take the M4 coast road to skip it.",
    "Avoid the N2 at Gateway and the Umhlanga interchange at weekday peaks and on Saturday afternoons.",
    "Heading to Salt Rock or Umhlali? Check which Ballito exit your stay uses before you set off."
  ],
  legs: [
    { name: "Umhlanga to King Shaka Airport", items: [
      { kind: "hazard", title: "Gateway and the Umhlanga interchange", detail: "The N2 on-ramps near Gateway and Umhlanga Ridge queue at peak times and on weekends." },
      { kind: "tip", title: "M4 coast road", detail: "The M4 runs north from Umhlanga past Sibaya and La Mercy with no tolls. It's slower and mostly single lane, but a good option when the N2 is busy." },
      { kind: "toll", title: "King Shaka ramp toll", detail: "Only if you get on or off the N2 at the airport interchange." }
    ]},
    { name: "King Shaka Airport to Ballito", items: [
      { kind: "toll", title: "oThongathi Toll Plaza", detail: "Mainline plaza between the airport and Ballito." },
      { kind: "lane", title: "Ballito exits", detail: "Several exits serve Ballito, Salt Rock and Umhlali. Get into the left lane early." },
      { kind: "hazard", title: "Holiday traffic in Ballito", detail: "Ballito's main roads and the roads around the shopping centres back up in December and over long weekends." }
    ]}
  ]
},
/* 51 */ {
  id: "durban-portstjohns", a: ["durban"], b: ["portstjohns"],
  title: "Durban to Port St Johns", route: "N2 down the South Coast, then the R61 via Port Edward, Bizana, Flagstaff and Lusikisiki", distanceKm: 355, driveTime: "5–6 hours",
  roads: ["N2", "R61"], places: ["Amanzimtoti", "Scottburgh", "Port Shepstone", "Margate", "Port Edward", "Bizana", "Flagstaff", "Lusikisiki", "Port St Johns"],
  summary: "The South Coast N2, then the R61 into the Eastern Cape: a slow, rural road through Bizana, Flagstaff and Lusikisiki down to the Wild Coast.",
  before: [
    "Leave early. The Eastern Cape part is best driven in daylight, and you want to arrive before dark.",
    "Fill up and draw cash in Shelly Beach, Margate or Port Edward. There's fuel in Bizana, Flagstaff and Lusikisiki, but less choice.",
    "Have a card or cash ready for the South Coast toll road around Port Shepstone.",
    "Staying up in the hills? Some places are on steep gravel roads, so check access with your stay if your car sits low."
  ],
  legs: [
    { name: "Durban to Port Shepstone", items: [
      { kind: "hazard", title: "Amanzimtoti and Kingsburgh", detail: "The busiest part of the N2 south of Durban. Queues at peak hours and on holiday weekends." },
      { kind: "hazard", title: "Single-carriageway sections", detail: "The N2 narrows in places south of Scottburgh. Overtake only on the passing lanes." },
      { kind: "toll", title: "South Coast toll road", detail: "Tolled around Port Shepstone and Shelly Beach, with the Oribi plaza and ramp plazas at Umtentweni and Izotsha. What you pay depends on where you get on and off." }
    ]},
    { name: "Port Shepstone to Port Edward", items: [
      { kind: "lane", title: "Onto the R61", detail: "At Port Shepstone the N2 turns inland towards Kokstad. Keep left for the R61 down the coast." },
      { kind: "hazard", title: "Holiday traffic near Margate", detail: "The exits for Shelly Beach, Uvongo, Margate and Ramsgate back up in December and over Easter." },
      { kind: "fuel", title: "Last big stops", detail: "Shelly Beach and Margate have the last big choice of fuel, shops and ATMs before the Eastern Cape." }
    ]},
    { name: "Port Edward to Lusikisiki", items: [
      { kind: "tip", title: "Into the Eastern Cape", detail: "Just after Port Edward the R61 crosses the Mtamvuna River and heads inland to Bizana." },
      { kind: "safety", title: "Livestock and pedestrians", detail: "Cattle, goats and people on the road through the villages, with few streetlights. Slow down in every settlement." },
      { kind: "hazard", title: "Rough patches and roadworks", detail: "Some sections are patched or potholed, and work on the new N2 Wild Coast road can bring stop-go delays. Allow extra time." },
      { kind: "lane", title: "Turn for Flagstaff", detail: "Past Bizana, the R61 turns south at the junction with the R394. Follow the signs for Flagstaff and Lusikisiki." }
    ]},
    { name: "Lusikisiki to Port St Johns", items: [
      { kind: "safety", title: "Taxis and busy towns", detail: "Taxis stop often and town centres fill up, especially at month-end and in December." },
      { kind: "hazard", title: "Down to the Mzimvubu River", detail: "The road drops to the river before town, with steep sections and tight bends. Use a low gear going down." },
      { kind: "tip", title: "Arriving in town", detail: "Port St Johns' roads are narrow and mostly unlit. Aim to arrive with daylight to spare." }
    ]}
  ]
},
/* 52 */ {
  id: "joburg-ballito", a: ["joburg", "pretoria"], b: ["ballito"],
  title: "Johannesburg to Ballito", route: "N3 to Durban's outskirts, then the N2 north past Umhlanga", distanceKm: 610, driveTime: "6½–7½ hours",
  roads: ["N3", "N2"], places: ["Heidelberg", "Villiers", "Harrismith", "Van Reenen", "Ladysmith", "Estcourt", "Mooi River", "Pietermaritzburg", "Pinetown", "Westville", "Umhlanga", "King Shaka", "Ballito"],
  summary: "The N3 all the way down to Durban's outskirts, then a short run up the N2 to the North Coast without going through the city centre.",
  before: [
    "Have a card or cash ready for five N3 toll plazas and the oThongathi plaza on the N2.",
    "Try to cross Van Reenen's Pass in daylight; mist is common.",
    "Save the N3 Helpline: 0800 63 43 57 (24 hours).",
    "Plan a break at Harrismith, roughly halfway."
  ],
  legs: [
    { name: "Johannesburg to Harrismith", items: [
      { kind: "toll", title: "De Hoek Toll Plaza", detail: "The first plaza, just past Heidelberg." },
      { kind: "toll", title: "Wilge Toll Plaza", detail: "Between Villiers and Harrismith." },
      { kind: "hazard", title: "Long, straight Free State roads", detail: "Fatigue is the main risk here. Swap drivers or stop if you feel drowsy." },
      { kind: "fuel", title: "Harrismith", detail: "Big 24-hour fuel and food stops just off the N3. Roughly halfway." }
    ]},
    { name: "Harrismith to Pietermaritzburg", items: [
      { kind: "hazard", title: "Van Reenen's Pass", detail: "Steep, winding descent into KwaZulu-Natal on a major truck route. Expect slow trucks and breakdowns; stay patient and don't tailgate." },
      { kind: "weather", title: "Mist, and snow in winter", detail: "Thick mist is common on the pass. Check @N3Route before you set off." },
      { kind: "toll", title: "Tugela Toll Plaza", detail: "Near Ladysmith." },
      { kind: "fuel", title: "Stops at Estcourt and Mooi River", detail: "Large 24-hour fuel and food stops." },
      { kind: "toll", title: "Mooi Toll Plaza", detail: "Near Mooi River." }
    ]},
    { name: "Pietermaritzburg to Ballito", items: [
      { kind: "hazard", title: "Town Hill", detail: "Long, steep descent from Hilton into Pietermaritzburg. Slow trucks, and often misty early in the morning." },
      { kind: "toll", title: "Mariannhill Toll Plaza", detail: "The last N3 plaza, near Pinetown. Queues build before long weekends." },
      { kind: "lane", title: "Onto the N2 North", detail: "Near Westville the N3 meets the N2 at the big EB Cloete interchange. Follow the N2 North signs for Umhlanga and Ballito early." },
      { kind: "hazard", title: "Umhlanga and Gateway traffic", detail: "The N2 north of Durban backs up at weekday peaks and on holiday weekends." },
      { kind: "toll", title: "oThongathi Toll Plaza", detail: "Mainline plaza between King Shaka Airport and Ballito." }
    ]}
  ]
},
/* 53 */ {
  id: "joburg-jbay", a: ["joburg", "pretoria"], b: ["jbay"],
  title: "Johannesburg to Jeffreys Bay", route: "N1 to Colesberg, N9 and N10 via Nxuba (Cradock), then the N2 west past Gqeberha", distanceKm: 1120, driveTime: "12–13 hours",
  roads: ["N1", "N9", "N10", "N2"], places: ["Kroonstad", "Bloemfontein", "Colesberg", "Noupoort", "Middelburg", "Cradock", "Nxuba", "Cookhouse", "Paterson", "Gqeberha", "Jeffreys Bay", "Humansdorp"],
  summary: "A very long day, or better two: the N1 through the Free State, single-lane Karoo roads down to the coast, then the N2 past Gqeberha to J-Bay.",
  before: [
    "Have a card or cash ready for Grasmere, Vaal and Verkeerdevlei toll plazas. There are no tolls after Bloemfontein.",
    "Think about splitting it over two days, with a night in Colesberg or Cradock.",
    "Refuel at Colesberg and again at Middelburg or Cradock.",
    "Carry water and snacks; services are far apart."
  ],
  back: {
    route: "N2 east past Gqeberha, N10 and N9 via Nxuba (Cradock) to Colesberg, then the N1",
    summary: "A very long day, or better two: the N2 past Gqeberha, single-lane Karoo roads up through Nxuba (Cradock) to Colesberg, then the N1 through the Free State to Joburg.",
    before: [
      "Have a card or cash ready for Verkeerdevlei, Vaal and Grasmere toll plazas. All three are on the N1 between Bloemfontein and Joburg; there are none before that.",
      "Think about splitting it over two days, with a night in Cradock or Colesberg.",
      "Refuel at Cradock or Middelburg, and again at Colesberg.",
      "Carry water and snacks; services are far apart."
    ]
  },
  legs: [
    { name: "Johannesburg to Bloemfontein", items: [
      { kind: "toll", title: "Three N1 toll plazas", detail: "Grasmere (south of Joburg), Vaal (near Parys) and Verkeerdevlei (near Brandfort).",
        back: { detail: "Verkeerdevlei (near Brandfort) comes first, before Kroonstad. Then Vaal (near Parys) and Grasmere (south of Joburg)." } },
      { kind: "fuel", title: "Kroonstad", detail: "Main fuel stop on the way to Bloemfontein.",
        back: { detail: "Main fuel stop between Bloemfontein and Joburg." } }
    ]},
    { name: "Bloemfontein to Middelburg", items: [
      { kind: "fuel", title: "Colesberg", detail: "Fill up here before turning onto the N9.",
        back: { detail: "Fill up here before the N1 stretch to Bloemfontein." } },
      { kind: "lane", title: "N9 turn-off", detail: "The N9 leaves the N1 just southwest of Colesberg. Follow the signs for Middelburg.",
        back: { title: "N9 to the N1", detail: "After Middelburg, stay on the N9 through Noupoort; the N10 splits off towards De Aar. The N9 ends at the N1 just southwest of Colesberg. Take the N1 north towards Bloemfontein." } },
      { kind: "hazard", title: "Single-lane Karoo roads", detail: "The N9 and N10 carry trucks on single carriageway. Overtake only with a long, clear view." }
    ]},
    { name: "Middelburg to Gqeberha", items: [
      { kind: "fuel", title: "Nxuba (Cradock)", detail: "Last big town for fuel and food before the coast.",
        back: { detail: "The main town for fuel and food between Gqeberha and Colesberg." } },
      { kind: "hazard", title: "Daggaboers Nek and Olifantskop Pass", detail: "Two passes south of Cradock. Winding with slow trucks; take them in daylight.",
        back: { title: "Olifantskop Pass and Daggaboers Nek", detail: "Two passes before Cradock, Olifantskop first. Winding with slow trucks; take them in daylight." } },
      { kind: "lane", title: "Where the N10 meets the N2", detail: "Turn west onto the N2 towards Gqeberha.",
        back: { title: "N10 turn-off", detail: "About 45 km past Gqeberha, leave the N2 for the N10 north towards Paterson and Cradock." } }
    ]},
    { name: "Gqeberha to Jeffreys Bay", items: [
      { kind: "hazard", title: "Gqeberha peaks", detail: "The N2 through Gqeberha is busy at weekday peaks, roughly 07:00 to 08:30 and 16:00 to 17:30." },
      { kind: "fuel", title: "Last big stop", detail: "Gqeberha has plenty of fuel and food before the last stretch to J-Bay.",
        back: { title: "Fill up in Gqeberha", detail: "Plenty of fuel and food here. It's the last city before Bloemfontein." } },
      { kind: "lane", title: "Jeffreys Bay turn-off", detail: "Stay on the N2 west towards Humansdorp. The Jeffreys Bay turn-offs come before Humansdorp.",
        back: { title: "Getting onto the N2", detail: "Take the N2 east towards Gqeberha, not west towards Humansdorp." } }
    ]}
  ]
},
/* 54 */ {
  id: "durban-coffeebay", a: ["durban"], b: ["coffeebay"],
  title: "Durban to Coffee Bay", route: "N2 via Port Shepstone, Kokstad and Mthatha, then the coast road from Viedgesville", distanceKm: 530, driveTime: "7–8 hours",
  roads: ["N2"], places: ["Port Shepstone", "Oribi", "Harding", "Kokstad", "Mount Ayliff", "Mount Frere", "KwaBhaca", "Qumbu", "Mthatha", "Viedgesville", "Mqanduli", "Coffee Bay"],
  summary: "The N2 through the former Transkei to Mthatha, then a winding rural road down to the Wild Coast.",
  before: [
    "Plan to drive in daylight only; livestock on the road is the biggest danger.",
    "Have a card or cash for the Oribi Toll Plaza near Port Shepstone. It's the only toll on this route.",
    "Fill up at Kokstad and again in Mthatha. There's little choice of fuel after Mthatha.",
    "Check for roadworks before you go: work between Kokstad and Mthatha can bring stop-go delays."
  ],
  legs: [
    { name: "Durban to Kokstad", items: [
      { kind: "toll", title: "Oribi Toll Plaza", detail: "Near Port Shepstone, where the N2 turns inland." },
      { kind: "hazard", title: "Harding and Brook's Nek", detail: "Hilly stretch near Kokstad, including the steep Brook's Nek. Mist and slow trucks are common." },
      { kind: "fuel", title: "Kokstad", detail: "Good fuel and food stop before the Eastern Cape." }
    ]},
    { name: "Kokstad to Mthatha", items: [
      { kind: "safety", title: "Stray cattle, goats and sheep", detail: "Animals wander onto the road day and night. Slow down near villages and avoid this stretch after dark." },
      { kind: "hazard", title: "Roadworks and potholes", detail: "Work on the N2 around KwaBhaca (Mount Frere) brings stop-go sections and short closures for blasting. Allow extra time." },
      { kind: "hazard", title: "Mthatha town traffic", detail: "The N2 runs through Mthatha with traffic lights, taxis and pedestrians. Expect delays." }
    ]},
    { name: "Mthatha to Coffee Bay", items: [
      { kind: "lane", title: "Turn-off at Viedgesville", detail: "South of Mthatha, leave the N2 at Viedgesville for the road to Coffee Bay." },
      { kind: "safety", title: "Livestock and people on the road", detail: "Cattle, goats and pedestrians through every village, with no streetlights. Slow down." },
      { kind: "hazard", title: "Winding road to the coast", detail: "Narrow and hilly with tight bends and some rough patches. Take it slowly, especially in rain." },
      { kind: "tip", title: "Arrive in daylight", detail: "Coffee Bay's roads are unlit, and some places to stay are up steep gravel tracks." }
    ]}
  ]
},
/* ---------- Added for January 2027. Their return wording is in the "New guides" group further down. ---------- */
/* 55 */ {
  id: "joburg-george", a: ["joburg", "pretoria"], b: ["george", "gardenroute", "mosselbay"],
  title: "Johannesburg to George (Garden Route)", route: "N1 to Colesberg, then the N9 via Graaff-Reinet, Willowmore and Uniondale", distanceKm: 1160, driveTime: "12½–13½ hours",
  roads: ["N1", "N9", "N12"], places: ["Grasmere", "Parys", "Kroonstad", "Winburg", "Bloemfontein", "Colesberg", "Noupoort", "Middelburg", "Graaff-Reinet", "Aberdeen", "Willowmore", "Uniondale", "Outeniqua Pass", "George"],
  summary: "The N1 through the Free State, then the quiet N9 across the Karoo and over the Outeniqua Mountains into the Garden Route. Best split over two days.",
  before: [
    "Have a card or cash ready for Grasmere, Vaal and Verkeerdevlei toll plazas. There are no tolls after Bloemfontein.",
    "Think about splitting it over two days, with a night in Colesberg or Graaff-Reinet.",
    "Refuel at Colesberg and Graaff-Reinet. The Karoo towns after that are small and far apart.",
    "In winter, check for snow on the N9 before you leave. It can close Lootsberg Pass."
  ],
  legs: [
    { name: "Johannesburg to Bloemfontein", items: [
      { kind: "toll", title: "Three N1 toll plazas", detail: "Grasmere (south of Joburg), Vaal (near Parys) and Verkeerdevlei (near Brandfort)." },
      { kind: "fuel", title: "Kroonstad", detail: "Main fuel stop on the way to Bloemfontein." },
      { kind: "lane", title: "Bloemfontein western bypass", detail: "The N1 skirts the city to the west. Stay on the N1 unless you're stopping in town." }
    ]},
    { name: "Bloemfontein to Graaff-Reinet", items: [
      { kind: "fuel", title: "Colesberg", detail: "Fill up here before you turn onto the N9. It's also the usual overnight stop." },
      { kind: "lane", title: "N9 turn-off", detail: "The N9 leaves the N1 just southwest of Colesberg. Follow the signs for Noupoort and Middelburg." },
      { kind: "lane", title: "Past Middelburg", detail: "The N9 and N10 share the road around Middelburg, then split. Follow the N9 signs for Graaff-Reinet, not the N10 to Cradock." },
      { kind: "weather", title: "Lootsberg Pass", detail: "High mountain pass between Middelburg and Graaff-Reinet. Mist is common, and snow and ice can close it in winter." },
      { kind: "safety", title: "Buck on the road at night", detail: "Kudu and smaller buck cross the N9, and there are no lights. Be off it before sunset if you can." }
    ]},
    { name: "Graaff-Reinet to Uniondale", items: [
      { kind: "fuel", title: "Graaff-Reinet", detail: "The biggest town on the N9, with fuel, food and places to stay. The N9 goes through the middle of town, so slow down. Some maps show its new name, Robert Sobukwe Town." },
      { kind: "hazard", title: "Aberdeen to Willowmore", detail: "Long, empty and very straight. Fatigue is the main risk; stop if you feel drowsy." },
      { kind: "fuel", title: "Willowmore and Uniondale", detail: "Small towns with fuel, but don't count on everything being open late or on Sundays." }
    ]},
    { name: "Uniondale to George", items: [
      { kind: "hazard", title: "Potjiesberg Pass", detail: "Winding pass just west of Uniondale. Take the bends slowly." },
      { kind: "lane", title: "Where the N9 meets the N12", detail: "Just before the Outeniqua Pass, turn left onto the N12 for George. Right goes to Oudtshoorn." },
      { kind: "hazard", title: "Outeniqua Pass", detail: "Steep, winding descent into George with trucks and frequent mist. Use a low gear and pull off only at the viewpoints." },
      { kind: "tip", title: "Going on from George", detail: "The N2 runs west to Mossel Bay and east to Wilderness, Knysna and Plettenberg Bay. Knysna's main road is slow in the holidays." }
    ]}
  ]
},
/* 56 */ {
  id: "joburg-hazyview", a: ["joburg", "pretoria"], b: ["hazyview"],
  title: "Johannesburg to Hazyview (Kruger)", route: "N12 and N4 to Mbombela, then the R40 through White River", distanceKm: 400, driveTime: "4½–5½ hours",
  roads: ["N12", "N4", "R40", "R536"], places: ["eMalahleni", "Witbank", "Middelburg", "Belfast", "Machadodorp", "eNtokozweni", "Schoemanskloof", "Mbombela", "Nelspruit", "White River", "Hazyview", "Skukuza"],
  summary: "The N4 down into the Lowveld, then the R40 through White River to Hazyview, close to the Phabeni and Paul Kruger gates.",
  before: [
    "Have a card or cash ready for two toll plazas: Middelburg and Machado.",
    "Check Kruger's gate times for your month and aim to be there well before closing. Phabeni Gate lets nobody in late.",
    "Fill up in Mbombela, White River or Hazyview.",
    "Take ID for everyone in the car for the park gate."
  ],
  legs: [
    { name: "Johannesburg to eMalahleni", items: [
      { kind: "lane", title: "N12 out of Joburg", detail: "Head east on the N12 past the East Rand. It joins the N4 at eMalahleni (Witbank)." },
      { kind: "hazard", title: "Coal trucks", detail: "Slow, heavy trucks around Ogies and eMalahleni. Watch for potholes in the left lane." }
    ]},
    { name: "eMalahleni to Mbombela", items: [
      { kind: "toll", title: "Middelburg Toll Plaza", detail: "Mainline plaza just before the first Middelburg off-ramp." },
      { kind: "weather", title: "Highveld mist around Belfast", detail: "Mist can come down quickly around Belfast (eMakhazeni). Lights on, slow down and leave a big gap." },
      { kind: "toll", title: "Machado Toll Plaza", detail: "Mainline plaza near eNtokozweni (Machadodorp)." },
      { kind: "tip", title: "Two ways down", detail: "After the Machado plaza the N4 splits. Schoemanskloof is usually quicker and quieter; the Elands River valley goes via Waterval Boven. They meet again near Montrose." }
    ]},
    { name: "Mbombela to Hazyview", items: [
      { kind: "lane", title: "Onto the R40", detail: "Leave the N4 at Mbombela for the R40 north to White River, then carry on through town to Hazyview." },
      { kind: "hazard", title: "R40 to Hazyview", detail: "Hilly road through plantations and villages, with timber trucks, taxis and people walking. Overtake only where you can see far ahead." },
      { kind: "safety", title: "Stay on the R40", detail: "Maps may suggest the R538 past Numbi Gate. That road has a history of robberies, so stick to the R40, and use the Numbi road in daylight only." },
      { kind: "tip", title: "Which Kruger gate?", detail: "From Hazyview, take the R536 east. Phabeni Gate is the closest; Paul Kruger Gate is further along the same road and closest to Skukuza." }
    ]}
  ]
},
/* 57 */ {
  id: "joburg-hoedspruit", a: ["joburg", "pretoria"], b: ["hoedspruit"],
  title: "Johannesburg to Hoedspruit", route: "N12 and N4 to Belfast, then Dullstroom, Mashishing and the Abel Erasmus Pass", distanceKm: 450, driveTime: "About 6 hours",
  roads: ["N12", "N4", "R540", "R36", "R527"], places: ["eMalahleni", "Middelburg", "Belfast", "eMakhazeni", "Dullstroom", "Lydenburg", "Mashishing", "Ohrigstad", "Abel Erasmus", "Strijdom Tunnel", "Hoedspruit"],
  summary: "Highveld freeway to Belfast, mountain roads through Dullstroom and Mashishing, then down the Abel Erasmus Pass into the bushveld.",
  before: [
    "Have a card or cash ready for the Middelburg toll plaza. Coming from Pretoria, add Diamond Hill.",
    "Leave early enough to do the pass and the bushveld roads in daylight.",
    "Fill up in Dullstroom or Mashishing; there's little fuel between Ohrigstad and Hoedspruit.",
    "Staying in a reserve? Check its gate times: most don't let you in after dark."
  ],
  legs: [
    { name: "Johannesburg to Belfast", items: [
      { kind: "lane", title: "N12 out of Joburg", detail: "Head east on the N12 past the East Rand. It joins the N4 at eMalahleni (Witbank)." },
      { kind: "toll", title: "Middelburg Toll Plaza", detail: "On the N4 just before Middelburg. It's the only plaza from Joburg." },
      { kind: "lane", title: "Off the N4 at Belfast", detail: "Leave the N4 at Belfast (eMakhazeni) for the R540 to Dullstroom." }
    ]},
    { name: "Belfast to Mashishing", items: [
      { kind: "weather", title: "Mist around Dullstroom", detail: "Common early and late in the day, and it's cold up here even in summer. Lights on, speed down." },
      { kind: "hazard", title: "R540 rural road", detail: "Single carriageway with potholes in places. Slow down and keep a gap so you can see them." },
      { kind: "tip", title: "Watch your maps app", detail: "It may send you down the R36 straight from the N4 to Mashishing (Lydenburg). Lodges in the area say to go through Dullstroom instead." }
    ]},
    { name: "Mashishing to Hoedspruit", items: [
      { kind: "hazard", title: "R36 to Ohrigstad", detail: "Rough and patched in places, with slow trucks and big speed humps in Ohrigstad. Roadworks can bring stop-go delays." },
      { kind: "hazard", title: "Abel Erasmus Pass and the Strijdom Tunnel", detail: "Steep, winding descent into the Lowveld with a short tunnel. Use a low gear, lights on, and watch for animals and stalls at the roadside." },
      { kind: "lane", title: "Onto the R527", detail: "After the tunnel, turn right onto the R527 for Hoedspruit. The R36 carries on to Tzaneen." },
      { kind: "safety", title: "Wild animals and livestock", detail: "Kudu, warthog and cattle cross the last stretch, most of all at dusk. Slow down." }
    ]}
  ]
},
/* 58 */ {
  id: "joburg-sodwana", a: ["joburg", "pretoria"], b: ["sodwana", "hipark"],
  title: "Johannesburg to Sodwana Bay", route: "N17 to Ermelo, the N2 via Piet Retief and Pongola to Hluhluwe, then the R22", distanceKm: 625, driveTime: "7½–8½ hours",
  roads: ["N17", "N2", "R22"], places: ["Springs", "Leandra", "Trichardt", "Bethal", "Ermelo", "Piet Retief", "eMkhondo", "Pongola", "Mkuze", "Hluhluwe", "Mbazwana", "Sodwana Bay"],
  summary: "The N17 across the highveld, the N2 through timber country and Pongola, then a slow rural road from Hluhluwe to the coast.",
  before: [
    "Have a card or cash ready for five N17 toll plazas: Gosforth, Dalpark, Leandra, Trichardt and Ermelo.",
    "Leave by 05:00. You want the last stretch from Hluhluwe in daylight: cattle, people and speed humps.",
    "Fill up and draw cash in Hluhluwe. There's less choice after that.",
    "There's an entry fee at the park gate. This is a malaria area, so ask a pharmacist before you go."
  ],
  legs: [
    { name: "Johannesburg to Ermelo", items: [
      { kind: "toll", title: "Gosforth Toll Plaza", detail: "The first plaza, near Germiston." },
      { kind: "toll", title: "Dalpark Toll Plaza", detail: "Near Brakpan." },
      { kind: "hazard", title: "Dual carriageway ends at Springs", detail: "After Springs the N17 has passing lanes instead. Wait for them; coal trucks are slow and hard to see past." },
      { kind: "toll", title: "Leandra Toll Plaza", detail: "Near Leandra." },
      { kind: "toll", title: "Trichardt Toll Plaza", detail: "Between Trichardt and Bethal." },
      { kind: "toll", title: "Ermelo Toll Plaza", detail: "The last plaza, about 13 km before Ermelo." }
    ]},
    { name: "Ermelo to Pongola", items: [
      { kind: "fuel", title: "Ermelo and Piet Retief", detail: "Plenty of fuel and food in Ermelo. Piet Retief (eMkhondo) is the next good stop." },
      { kind: "roadworks", title: "N2 roadworks", detail: "SANRAL is rebuilding parts of the N2 between Ermelo and Pongola. Expect stop-go delays and check before you leave." },
      { kind: "hazard", title: "Timber trucks", detail: "Heavy trucks and long bends through the plantations around Piet Retief. Overtake only where you can see far ahead." }
    ]},
    { name: "Pongola to Hluhluwe", items: [
      { kind: "safety", title: "Livestock and pedestrians", detail: "Cattle, goats and people on the N2 past Mkuze, especially at dusk. Slow down near settlements." },
      { kind: "lane", title: "Off the N2 at Hluhluwe", detail: "Take the R22 off-ramp into Hluhluwe. In town, follow the R22 signs for Mbazwana and Sodwana Bay." }
    ]},
    { name: "Hluhluwe to Sodwana Bay", items: [
      { kind: "hazard", title: "R22 to Mbazwana", detail: "About 80 km of tar with speed humps and animals on the road. It takes longer than it looks." },
      { kind: "lane", title: "Turn at Mbazwana", detail: "In Mbazwana, turn off the R22 for Sodwana Bay. The park gate is about 15 km on." },
      { kind: "safety", title: "After dark", detail: "There are no lights and cattle sleep on the warm tar. If you're running late, stop in Hluhluwe for the night." }
    ]}
  ]
},
/* 59 */ {
  id: "joburg-eswatini", a: ["joburg", "pretoria"], b: ["eswatini"],
  title: "Johannesburg to Oshoek (Eswatini border)", route: "N17 via Bethal, Ermelo and Chrissiesmeer", distanceKm: 335, driveTime: "About 4 hours, plus the border",
  roads: ["N17"], places: ["Springs", "Leandra", "Trichardt", "Bethal", "Ermelo", "Chrissiesmeer", "Warburton", "Lochiel", "Oshoek", "Ngwenya"],
  summary: "The N17 the whole way: five toll plazas to Ermelo, then quieter lake and forest country to the busiest border with Eswatini.",
  before: [
    "Have a card or cash ready for five toll plazas: Gosforth, Dalpark, Leandra, Trichardt and Ermelo.",
    "Take your passport, the car's registration papers, and a letter from the bank or owner if the car isn't fully yours.",
    "Plan to reach the border between 07:00 and 22:00. Some sources list it as open 24 hours, others don't, so check before a late trip.",
    "Take some cash in rand: you pay a road fee for a South African car on the Eswatini side. Check whether you need SARS's online traveller declaration too."
  ],
  legs: [
    { name: "Johannesburg to Ermelo", items: [
      { kind: "toll", title: "Gosforth Toll Plaza", detail: "The first plaza, near Germiston." },
      { kind: "toll", title: "Dalpark Toll Plaza", detail: "Near Brakpan." },
      { kind: "hazard", title: "Dual carriageway ends at Springs", detail: "After Springs the N17 has passing lanes instead. Wait for them; coal trucks are slow and hard to see past." },
      { kind: "toll", title: "Leandra Toll Plaza", detail: "Near Leandra." },
      { kind: "toll", title: "Trichardt Toll Plaza", detail: "Between Trichardt and Bethal." },
      { kind: "toll", title: "Ermelo Toll Plaza", detail: "The last plaza, about 13 km before Ermelo." }
    ]},
    { name: "Ermelo to Oshoek", items: [
      { kind: "lane", title: "Through Ermelo", detail: "The N17 goes through town and shares a short stretch with the N11. Follow the N17 signs for Chrissiesmeer and Oshoek." },
      { kind: "fuel", title: "Fill up in Ermelo", detail: "The last big town, with fuel, food and cash. There's little after it." },
      { kind: "weather", title: "Mist around Chrissiesmeer", detail: "Thick mist sits over the lakes and plantations, mostly early in the morning. Lights on, speed down." },
      { kind: "hazard", title: "Timber trucks and livestock", detail: "Slow trucks from the plantations and cattle near the villages before the border. Take care at dusk." }
    ]},
    { name: "Oshoek to the Eswatini border", items: [
      { kind: "hazard", title: "Border queues", detail: "Longest on the Friday before a long weekend, before Easter and before Christmas. Go early in the day if you can." },
      { kind: "safety", title: "At the border", detail: "Lock the car, keep valuables out of sight and only deal with officials in uniform." },
      { kind: "tip", title: "On to Mbabane", detail: "The Eswatini side is called Ngwenya. The MR3 from there is a good road down to Mbabane." }
    ]}
  ]
},
/* 60 */ {
  id: "joburg-upington", a: ["joburg", "pretoria"], b: ["upington"],
  title: "Johannesburg to Upington", route: "N14 via Ventersdorp, Vryburg, Kuruman and Kathu", distanceKm: 790, driveTime: "8½–9½ hours",
  roads: ["N14"], places: ["Krugersdorp", "Tarlton", "Ventersdorp", "Coligny", "Sannieshof", "Delareyville", "Vryburg", "Kuruman", "Kathu", "Olifantshoek", "Upington"],
  summary: "The N14 all the way west, with no tolls: maize country to Vryburg, then the edge of the Kalahari.",
  before: [
    "No toll plazas on the N14.",
    "Fill up in Vryburg and Kuruman or Kathu. After Kathu there's little before Upington.",
    "Carry water. Summer afternoons near Upington are often over 35 degrees.",
    "Check your tyres, including the spare. Help is far away on the last stretch."
  ],
  legs: [
    { name: "Johannesburg to Ventersdorp", items: [
      { kind: "lane", title: "Out of Joburg", detail: "Pick up the N14 at Krugersdorp and head west through Tarlton. It's slow through the West Rand at weekday peaks." },
      { kind: "hazard", title: "Trucks and crossroads", detail: "Single carriageway with farm vehicles and trucks turning. Keep a gap and watch the side roads." }
    ]},
    { name: "Ventersdorp to Vryburg", items: [
      { kind: "hazard", title: "Potholes and broken edges", detail: "Parts of the N14 through North West are patched or rough. Slow down where the surface breaks up." },
      { kind: "safety", title: "Small towns", detail: "The road runs through or past Sannieshof and Delareyville. Slow down for the town limits and speed humps." },
      { kind: "lane", title: "Through Vryburg", detail: "The N14 crosses the N18 in the middle of town. Follow the N14 signs for Kuruman." }
    ]},
    { name: "Vryburg to Kathu", items: [
      { kind: "fuel", title: "Vryburg, Kuruman and Kathu", detail: "The three main stops for fuel, food and a bed. Kuruman is roughly two thirds of the way." },
      { kind: "hazard", title: "Mine traffic near Kathu", detail: "Buses, bakkies and trucks around the mines, busiest when shifts change." }
    ]},
    { name: "Kathu to Upington", items: [
      { kind: "safety", title: "Long, hot and empty", detail: "About 200 km with only Olifantshoek on the way. Take a break before you start it." },
      { kind: "safety", title: "Kudu at dusk", detail: "Buck jump out from the bush along this road, most of all at sunset and at night. Finish in daylight." },
      { kind: "tip", title: "Going further", detail: "From Upington, the N14 carries on to Kakamas, Augrabies Falls and Springbok, and the R360 goes to the Kgalagadi park." }
    ]}
  ]
},
/* 61 */ {
  id: "durban-mthatha", a: ["durban"], b: ["mthatha"],
  title: "Durban to Mthatha", route: "N2 via Port Shepstone, Harding and Kokstad", distanceKm: 425, driveTime: "5½–6½ hours",
  roads: ["N2"], places: ["Amanzimtoti", "Scottburgh", "Port Shepstone", "Oribi", "Harding", "Kokstad", "Mount Ayliff", "Mount Frere", "KwaBhaca", "Qumbu", "Mthatha"],
  summary: "The N2 down the South Coast, inland over the hills to Kokstad, then through the former Transkei to Mthatha.",
  before: [
    "Drive in daylight only; livestock on the road is the biggest danger.",
    "Have a card or cash for the Oribi Toll Plaza near Port Shepstone. It's the only toll on this route.",
    "Fill up at Port Shepstone or Kokstad.",
    "Check for roadworks before you go: work around KwaBhaca (Mount Frere) can bring stop-go delays and short closures."
  ],
  legs: [
    { name: "Durban to Port Shepstone", items: [
      { kind: "hazard", title: "Amanzimtoti and Kingsburgh", detail: "The busiest part of the N2 south of Durban. Queues at peak hours and on holiday weekends." },
      { kind: "hazard", title: "Single-carriageway sections", detail: "The N2 narrows in places south of Scottburgh. Overtake only on the passing lanes." },
      { kind: "toll", title: "Oribi Toll Plaza", detail: "Near Port Shepstone, where the N2 turns inland." }
    ]},
    { name: "Port Shepstone to Kokstad", items: [
      { kind: "lane", title: "N2 inland", detail: "At Port Shepstone, follow the N2 signs for Kokstad. The R61 carries on down the coast to Margate." },
      { kind: "hazard", title: "Hills around Harding", detail: "Long climbs and bends with timber and cane trucks. Mist is common, so keep your lights on." },
      { kind: "fuel", title: "Kokstad", detail: "The N2 goes around the town, with fuel and food just off it. The last good stop before the Eastern Cape." }
    ]},
    { name: "Kokstad to Mthatha", items: [
      { kind: "hazard", title: "Brook's Nek", detail: "Steep pass just south of Kokstad with slow trucks. Use a low gear going down." },
      { kind: "safety", title: "Stray cattle, goats and sheep", detail: "Animals wander onto the road day and night. Slow down near villages and never drive this stretch after dark if you can avoid it." },
      { kind: "roadworks", title: "KwaBhaca (Mount Frere)", detail: "Work on the N2 brings stop-go sections and short closures for blasting. The town itself is slow too." },
      { kind: "hazard", title: "Mthatha town traffic", detail: "The N2 runs through Mthatha with traffic lights, taxis and pedestrians. Expect delays, especially at month-end." }
    ]}
  ]
},
/* 62 */ {
  id: "capetown-eastlondon", a: ["capetown"], b: ["eastlondon"],
  title: "Cape Town to East London", route: "N2 along the Garden Route to Gqeberha, then Makhanda and Qonce", distanceKm: 1050, driveTime: "12½–13½ hours",
  roads: ["N2", "R72"], places: ["Somerset West", "Sir Lowry's Pass", "Caledon", "Swellendam", "Riversdale", "Mossel Bay", "George", "Knysna", "Plettenberg Bay", "Tsitsikamma", "Storms River", "Humansdorp", "Gqeberha", "Makhanda", "Port Alfred", "Peddie", "Qonce", "East London"],
  summary: "The N2 from one end to the other: the Overberg, the whole Garden Route, then the Eastern Cape. Plan it as two days.",
  before: [
    "Split it over two days. Knysna, Plettenberg Bay or Storms River is roughly halfway.",
    "Have a card or cash for the Tsitsikamma Toll Plaza near Nature's Valley. It's the only toll on this route.",
    "Leave Cape Town early to miss N2 traffic through Somerset West.",
    "Do the stretch after Gqeberha in daylight: livestock and trucks on single carriageway."
  ],
  legs: [
    { name: "Cape Town to Mossel Bay", items: [
      { kind: "safety", title: "N2 past the airport", detail: "Stay on the N2, keep doors locked and don't stop on the shoulder." },
      { kind: "weather", title: "Sir Lowry's Pass wind and fog", detail: "Strong southeasterly gusts in summer and mist in winter. Slow down, especially towing." },
      { kind: "hazard", title: "Long overtaking stretches", detail: "Mostly single carriageway with trucks through the Overberg. Use the passing lanes rather than risking it." },
      { kind: "fuel", title: "Swellendam and Riversdale", detail: "Good fuel and food stops on the way to Mossel Bay." }
    ]},
    { name: "Mossel Bay to Plettenberg Bay", items: [
      { kind: "hazard", title: "Kaaimans Pass", detail: "Winding section between George and Wilderness, with roadworks in the area. Slow down on the bends." },
      { kind: "hazard", title: "Knysna holiday traffic", detail: "The N2 runs through Knysna and backs up in December and Easter holidays." }
    ]},
    { name: "Plettenberg Bay to Gqeberha", items: [
      { kind: "toll", title: "Tsitsikamma Toll Plaza", detail: "Near Nature's Valley, on the toll road over the Bloukrans Bridge." },
      { kind: "tip", title: "Storms River", detail: "Good rest stop just off the N2 in the Tsitsikamma." },
      { kind: "fuel", title: "Gqeberha", detail: "The biggest stop after George. Fill up before you carry on." }
    ]},
    { name: "Gqeberha to East London", items: [
      { kind: "hazard", title: "Single carriageway with trucks", detail: "One lane each way for most of the way after the Addo turn-off. Overtake only with a clear view." },
      { kind: "tip", title: "R72 coast road", detail: "The R72 via Alexandria and Port Alfred is a little shorter and quieter. Fill up in Port Alfred; there's little after it." },
      { kind: "safety", title: "Livestock near Peddie", detail: "Animals on the road, especially at dusk. Slow down near villages." },
      { kind: "hazard", title: "Traffic lights in Qonce", detail: "Several sets of robots through Qonce (King William's Town), then dual carriageway and freeway into East London." }
    ]}
  ]
},
/* 63 */ {
  id: "capetown-springbok", a: ["capetown"], b: ["springbok"],
  title: "Cape Town to Springbok", route: "N7 via Malmesbury, Clanwilliam and Vanrhynsdorp", distanceKm: 560, driveTime: "About 6 hours",
  roads: ["N7"], places: ["Malmesbury", "Moorreesburg", "Piketberg", "Piekenierskloof", "Citrusdal", "Clanwilliam", "Klawer", "Vanrhynsdorp", "Bitterfontein", "Garies", "Kamieskroon", "Springbok"],
  summary: "The N7 north all the way: Swartland wheat, the Olifants River valley, then wide open Namaqualand. It's also the road to Namibia.",
  before: [
    "No toll plazas on the N7.",
    "Fill up in Vanrhynsdorp. The towns after it are small and far apart.",
    "Carry water, and check your tyres and spare before you leave.",
    "Coming for the flowers (around August and September)? Book early, and expect slow traffic and people parked on the verge."
  ],
  legs: [
    { name: "Cape Town to Piketberg", items: [
      { kind: "safety", title: "N7 past Dunoon", detail: "People cross the freeway here and near Malmesbury. Watch the shoulders, especially in the dark." },
      { kind: "hazard", title: "Freeway ends after Malmesbury", detail: "From there it's mostly single carriageway with trucks. Wait for the passing lanes." }
    ]},
    { name: "Piketberg to Clanwilliam", items: [
      { kind: "hazard", title: "Piekenierskloof Pass", detail: "Long, winding pass between Piketberg and Citrusdal, with slow trucks. Roadworks here can bring stop-go delays." },
      { kind: "fuel", title: "Citrusdal and Clanwilliam", detail: "Fuel, padstals and food just off the N7. Good places for a first break." }
    ]},
    { name: "Clanwilliam to Vanrhynsdorp", items: [
      { kind: "hazard", title: "No shoulder", detail: "From around Klawer the N7 has no tarred shoulder for long stretches. Keep left without dropping a wheel off the edge." },
      { kind: "fuel", title: "Vanrhynsdorp", detail: "Roughly halfway, and the last bigger stop before Springbok. Fill up here." }
    ]},
    { name: "Vanrhynsdorp to Springbok", items: [
      { kind: "safety", title: "Long, empty stretches", detail: "More than 250 km with only Bitterfontein, Garies and Kamieskroon on the way. Fatigue is the main risk, so stop and stretch." },
      { kind: "safety", title: "Animals and no lights", detail: "Buck and livestock cross at night and there's little signal. Finish in daylight." },
      { kind: "tip", title: "On to Namibia", detail: "The Vioolsdrif border is about 120 km past Springbok on the N7. Fill up in Springbok first." }
    ]}
  ]
},
/* 64 */ {
  id: "bloem-capetown", a: ["bloem"], b: ["capetown"],
  title: "Bloemfontein to Cape Town", route: "N1 via Colesberg, Beaufort West and Worcester", distanceKm: 1000, driveTime: "10–11 hours",
  roads: ["N1"], places: ["Reddersburg", "Edenburg", "Trompsburg", "Springfontein", "Colesberg", "Hanover", "Richmond", "Three Sisters", "Beaufort West", "Leeu-Gamka", "Laingsburg", "Touws River", "De Doorns", "Worcester", "Paarl"],
  summary: "The N1 across the whole Karoo, with one toll at the very end. Doable in a long day with two drivers, easier over two.",
  before: [
    "Have a card or cash ready for the Huguenot Tunnel. It's the only toll on this route.",
    "Beaufort West is just over halfway, and the usual overnight stop.",
    "Refuel when you're at half a tank. Karoo towns are far apart.",
    "Pack water, snacks and a warm layer, and check all your tyres."
  ],
  legs: [
    { name: "Bloemfontein to Colesberg", items: [
      { kind: "lane", title: "Leaving Bloemfontein", detail: "Join the N1 on the western side of the city and follow the signs for Colesberg." },
      { kind: "fuel", title: "Small Free State towns", detail: "Edenburg, Trompsburg and Springfontein have fuel, but fill up before your tank runs low." },
      { kind: "fuel", title: "Colesberg", detail: "Popular fuel and overnight stop, about 35 km after you cross the Orange River." }
    ]},
    { name: "Colesberg to Beaufort West", items: [
      { kind: "hazard", title: "Empty Karoo stretches", detail: "Long gaps between Hanover, Richmond and Three Sisters. Stop before you get tired, not after." },
      { kind: "weather", title: "Karoo extremes", detail: "Very hot summer afternoons and freezing winter nights. Carry water and a warm layer." },
      { kind: "lane", title: "Three Sisters junction", detail: "The N12 from Kimberley joins here, and brings more trucks. Beaufort West is about 75 km further." }
    ]},
    { name: "Beaufort West to Worcester", items: [
      { kind: "hazard", title: "Beaufort West to Laingsburg", detail: "About 200 km with few stops, known for fatigue-related crashes. Rest before you start it." },
      { kind: "safety", title: "Average-speed cameras", detail: "Parts of this road time you between two points, so slowing down at the camera doesn't help. Keep to the limit." },
      { kind: "hazard", title: "Hex River Pass", detail: "Long, steep way down into the Hex River Valley before De Doorns. Use a lower gear and keep well back from trucks." }
    ]},
    { name: "Worcester to Cape Town", items: [
      { kind: "hazard", title: "Robots in Worcester", detail: "The N1 has traffic lights at Worcester, a surprise after hours of open road. Slow down in time." },
      { kind: "toll", title: "Huguenot Tunnel", detail: "Tolled tunnel before Paarl. The free Du Toitskloof Pass (R101) goes over the mountain instead but is slower and steep." },
      { kind: "lane", title: "Cape Town end", detail: "Traffic is heavy between Paarl and Cape Town through Bellville. Avoid the morning and late-afternoon peaks if you can." }
    ]}
  ]
},
/* 65 */ {
  id: "richardsbay-hluhluwe", a: ["richardsbay"], b: ["hipark"],
  title: "Richards Bay to Hluhluwe-iMfolozi Park", route: "N2 north to Mtubatuba, then the R618 west to Nyalazi Gate", distanceKm: 75, driveTime: "About 1¼ hours",
  roads: ["N2", "R618", "R34"], places: ["Richards Bay", "Empangeni", "KwaMbonambi", "Mtubatuba", "KwaMsane", "Nyalazi", "Hluhluwe", "Hilltop"],
  summary: "A short run up the N2 through timber country, then a rural road to the park's Nyalazi Gate. No tolls.",
  before: [
    "Take your ID or passport. South Africans pay the lower daily conservation fee only if they show it.",
    "Fill up in Richards Bay, Empangeni or Mtubatuba. In the park, fuel is sold only at Hilltop Camp.",
    "The park is a low-risk malaria area. Ask a pharmacist before you go, and pack insect repellent.",
    "No pets are allowed in the park."
  ],
  legs: [
    { name: "Richards Bay to Mtubatuba", items: [
      { kind: "lane", title: "Onto the N2 north", detail: "Take the John Ross Parkway (R34) or the northern road out to the N2, and head north for Mtubatuba." },
      { kind: "hazard", title: "Single carriageway from the R34", detail: "North of the R34 the N2 becomes one lane each way. There have been deadly head-on crashes between KwaMbonambi and Mtubatuba, so don't overtake on rises or near junctions." },
      { kind: "hazard", title: "Cane and timber trucks", detail: "Slow, heavy trucks join from farm and plantation roads, especially around KwaMbonambi. Keep a big gap." },
      { kind: "safety", title: "Protests near Mtubatuba", detail: "Protests have closed the N2 near Mtubatuba before. If the road ahead is blocked, turn back rather than drive through a crowd." }
    ]},
    { name: "Mtubatuba to Nyalazi Gate", items: [
      { kind: "lane", title: "R618 west at Mtubatuba", detail: "Leave the N2 at Mtubatuba and take the R618 west towards Nongoma. (East goes to St Lucia.) Nyalazi Gate is about 26 km on, on the left." },
      { kind: "fuel", title: "Last town for fuel", detail: "Mtubatuba is the last town with fuel and shops before Nyalazi Gate." },
      { kind: "hazard", title: "People, cattle and wild animals", detail: "The R618 runs through villages and along the reserve. Watch for pedestrians, livestock and game on the road, and slow down at dusk." },
      { kind: "tip", title: "Staying at Hilltop Camp?", detail: "Memorial Gate is closer to Hilltop. Stay on the N2 past Mtubatuba to the Hluhluwe turn-off; the gate is about 13 km on. It adds roughly half an hour." }
    ]},
    { name: "Nyalazi Gate to Hilltop Camp", items: [
      { kind: "safety", title: "Go slowly and stay in your car", detail: "Rhino and elephant have right of way; give them space and only get out at marked spots. The speed limit is low, so distances take longer than you'd think." },
      { kind: "safety", title: "Gate times are strict", detail: "Gates open 05:00 to 19:00 in summer and 06:00 to 18:00 in winter. Check which applies in March and October. Be at your camp or out of the gate before closing." },
      { kind: "fuel", title: "Fuel at Hilltop Camp", detail: "Petrol and diesel during the day. Nowhere else in the park." }
    ]}
  ]
}
];


/* Approximate corridors for each guide, used to check that a pinned driver report is actually on this trip.
   Each path is an ordered list of [lat, lng] waypoints; tol is how far from the line (in km) still counts. */
window.HKR_ROUTE_PATHS = (() => {
  const P = {
    joburg: [-26.204, 28.047], pretoria: [-25.746, 28.188], durban: [-29.858, 31.021], capetown: [-33.925, 18.424],
    pinetown: [-29.817, 30.857], pmb: [-29.601, 30.379], howick: [-29.477, 30.231], mooi: [-29.211, 29.994],
    estcourt: [-29.008, 29.871], ladysmith: [-28.560, 29.781], vanreenen: [-28.371, 29.384], harrismith: [-28.273, 29.127],
    villiers: [-27.031, 28.600], heidelberg: [-26.504, 28.358], grasmere: [-26.43, 27.88], parys: [-26.90, 27.45],
    kroonstad: [-27.65, 27.23], ventersburg: [-28.08, 27.14], winburg: [-28.52, 27.01], brandfort: [-28.70, 26.46],
    bloem: [-29.118, 26.214], colesberg: [-30.72, 25.10], hanover: [-31.07, 24.44], richmond: [-31.42, 23.94],
    threesisters: [-31.85, 23.10], beaufortwest: [-32.357, 22.583], laingsburg: [-33.20, 20.86], touwsriver: [-33.34, 20.03],
    dedoorns: [-33.48, 19.67], worcester: [-33.646, 19.448], paarl: [-33.734, 18.962],
    centurion: [-25.86, 28.19], midrand: [-25.99, 28.13], sandton: [-26.107, 28.057],
    hammanskraal: [-25.40, 28.28], belabela: [-24.88, 28.29], modimolle: [-24.70, 28.41], mookgophong: [-24.52, 28.71],
    mokopane: [-24.19, 29.01], polokwane: [-23.904, 29.469],
    bronkhorstspruit: [-25.81, 28.74], emalahleni: [-25.871, 29.233], middelburg: [-25.775, 29.464], belfast: [-25.69, 30.03],
    machadodorp: [-25.67, 30.25], watervalboven: [-25.65, 30.33], ngodwana: [-25.58, 30.67], mbombela: [-25.475, 30.97],
    kaapmuiden: [-25.53, 31.31], malelane: [-25.48, 31.51],
    dullstroom: [-25.42, 30.11], lydenburg: [-25.10, 30.45], sabie: [-25.10, 30.78], graskop: [-24.93, 30.84],
    lanseria: [-25.94, 27.93], hartbeespoort: [-25.74, 27.85], brits: [-25.63, 27.78], rustenburg: [-25.667, 27.242], suncity: [-25.335, 27.093],
    noupoort: [-31.19, 24.95], middelburgec: [-31.49, 25.01], cradock: [-32.17, 25.62], cookhouse: [-32.74, 25.81],
    paterson: [-33.43, 25.97], gqeberha: [-33.96, 25.60],
    winterton: [-28.81, 29.53], bergville: [-28.73, 29.35], champagne: [-28.99, 29.37],
    umhlanga: [-29.726, 31.085], kingshaka: [-29.61, 31.12], tongaat: [-29.57, 31.12], ballito: [-29.539, 31.214],
    amanzimtoti: [-30.05, 30.88], umkomaas: [-30.20, 30.80], scottburgh: [-30.29, 30.75], hibberdene: [-30.58, 30.57],
    portshepstone: [-30.74, 30.45], margate: [-30.86, 30.37],
    harding: [-30.58, 29.88], kokstad: [-30.55, 29.42], mountayliff: [-30.81, 29.37], mountfrere: [-30.91, 28.98],
    qumbu: [-31.16, 28.87], mthatha: [-31.589, 28.784], dutywa: [-32.10, 28.31], butterworth: [-32.33, 28.15], eastlondon: [-33.015, 27.912],
    colchester: [-33.69, 25.82], makhanda: [-33.31, 26.53], peddie: [-33.20, 27.12], qonce: [-32.88, 27.40], berlin: [-32.89, 27.58],
    somersetwest: [-34.08, 18.85], sirlowrys: [-34.15, 18.93], caledon: [-34.23, 19.43], riviersonderend: [-34.15, 19.91],
    swellendam: [-34.02, 20.44], riversdale: [-34.09, 21.26], mosselbay: [-34.18, 22.13], george: [-33.963, 22.462],
    wilderness: [-33.99, 22.58], sedgefield: [-34.02, 22.80], knysna: [-34.036, 23.048], plett: [-34.05, 23.37],
    stormsriver: [-33.97, 23.88], humansdorp: [-34.03, 24.77], jbay: [-34.05, 24.92],
    gordonsbay: [-34.16, 18.87], kleinmond: [-34.34, 19.03], grabouw: [-34.15, 19.02], houwhoek: [-34.21, 19.15],
    botrivier: [-34.23, 19.21], hermanus: [-34.418, 19.235],
    durbanville: [-33.832, 18.648], lochlynne: [-33.795, 18.625], centurycity: [-33.89, 18.51],
    bellville: [-33.90, 18.63], kuilsriver: [-33.92, 18.68], stellenbosch: [-33.934, 18.861], ctairport: [-33.97, 18.60],
    polkadraai: [-33.96, 18.75], hospitalbend: [-33.95, 18.47], woodstock: [-33.93, 18.45],
    milnerton: [-33.87, 18.50], tableview: [-33.82, 18.49], melkbos: [-33.72, 18.44], yzerfontein: [-33.34, 18.16],
    langebaan: [-33.09, 18.03], vredenburg: [-32.91, 17.99],
    soweto: [-26.25, 27.86], nasrec: [-26.23, 27.98], booysens: [-26.23, 28.02], jhbcbd: [-26.204, 28.047],
    braamfontein: [-26.19, 28.03], westernbypass: [-26.13, 27.95], rivonia: [-26.06, 28.06],
    benoni: [-26.19, 28.32], boksburg: [-26.21, 28.26], germiston: [-26.22, 28.17], bedfordview: [-26.18, 28.13],
    kempton: [-26.10, 28.23], edenvale: [-26.14, 28.15], gillooly: [-26.16, 28.11],
    krugersdorp: [-26.10, 27.77], roodepoort: [-26.16, 27.87], florida: [-26.17, 27.91], constantiakloof: [-26.13, 27.91],
    randburg: [-26.09, 27.97], muldersdrift: [-26.04, 27.85],
    irene: [-25.88, 28.22], lyttelton: [-25.84, 28.20], fountains: [-25.77, 28.20], ptacbd: [-25.746, 28.188],
    umlazi: [-29.97, 30.88], isipingo: [-29.99, 30.93], prospecton: [-29.97, 30.94], mobeni: [-29.94, 30.96], dbncbd: [-29.858, 31.021],
    westville: [-29.83, 30.93], ebcloete: [-29.84, 30.96], mayville: [-29.84, 30.99],
    durbannorth: [-29.79, 31.04], virginia: [-29.77, 31.06], mabhida: [-29.83, 31.03],
    camperdown: [-29.73, 30.53], catoridge: [-29.74, 30.59], hammarsdale: [-29.79, 30.66], mariannhill: [-29.84, 30.83],
    tygervalley: [-33.875, 18.63], plattekloof: [-33.87, 18.57], goodwood: [-33.91, 18.55], paarden: [-33.91, 18.47],
    tokai: [-34.06, 18.45], constantia: [-34.02, 18.45], wynberg: [-34.00, 18.47], newlands: [-33.97, 18.46], rondebosch: [-33.96, 18.47],
    khayelitsha: [-34.04, 18.67], mitchellsplain: [-34.05, 18.62], langa: [-33.94, 18.53],
    dundee: [-28.168, 30.234], glencoe: [-28.18, 30.15], wasbank: [-28.32, 30.10], nqutu: [-28.22, 30.67],
    helpmekaar: [-28.37, 30.38], pomeroy: [-28.56, 30.43], tugelaferry: [-28.75, 30.45], greytown: [-29.06, 30.59],
    kwadukuza: [-29.34, 31.29], gingindlovu: [-29.02, 31.58], mtunzini: [-28.95, 31.75], empangeni: [-28.75, 31.89],
    mtubatuba: [-28.42, 32.18], stlucia: [-28.38, 32.41],
    reddersburg: [-29.65, 26.17], smithfield: [-30.21, 26.53], rouxville: [-30.42, 26.83], aliwal: [-30.69, 26.71],
    jamestown: [-31.12, 26.81], komani: [-31.90, 26.88], cathcart: [-32.30, 27.14], stutterheim: [-32.57, 27.42],
    entokozweni: [-25.67, 30.25], ogies: [-26.05, 29.05], portedward: [-31.05, 30.22], southbroom: [-30.92, 30.32],
    albertinia: [-34.20, 21.58], heidelbergwc: [-34.09, 20.96], mosselbaytown: [-34.18, 22.13],
    frankfort: [-27.28, 28.49], reitz: [-27.80, 28.43], clarens: [-28.51, 28.42], goldengate: [-28.51, 28.62],
    makhado: [-23.05, 29.90], musina: [-22.35, 30.04], beitbridge: [-22.22, 30.00],
    richmondkzn: [-29.87, 30.27], ixopo: [-30.15, 30.06], umzimkulu: [-30.26, 29.94],
    potchefstroom: [-26.71, 27.10], klerksdorp: [-26.85, 26.67], wolmaransstad: [-27.20, 25.98], christiana: [-27.91, 25.17], warrenton: [-28.11, 24.85], kimberley: [-28.74, 24.77],
    richardsbay: [-28.78, 32.04], komatipoort: [-25.43, 31.95], lebombo: [-25.44, 31.98],
    bulwer: [-29.80, 29.77], underberg: [-29.79, 29.50],
    viedgesville: [-31.72, 28.76], coffeebay: [-31.98, 29.15],
    lamercy: [-29.64, 31.15], bizana: [-30.86, 29.85], flagstaff: [-31.08, 29.49], lusikisiki: [-31.37, 29.57], portstjohns: [-31.63, 29.54],
    senekal: [-28.32, 27.62], paulroux: [-28.30, 27.95], bethlehem: [-28.23, 28.31], kestell: [-28.31, 28.70],
    graaffreinet: [-32.25, 24.53], aberdeen: [-32.48, 24.07], willowmore: [-33.29, 23.49], uniondale: [-33.66, 23.13],
    whiteriver: [-25.33, 31.01], hazyview: [-25.04, 31.13], ohrigstad: [-24.75, 30.56], strijdom: [-24.45, 30.61], hoedspruit: [-24.35, 30.95],
    springs: [-26.25, 28.44], leandra: [-26.37, 28.92], trichardt: [-26.49, 29.23], bethal: [-26.45, 29.46], ermelo: [-26.52, 29.98],
    pietretief: [-27.01, 30.81], pongola: [-27.38, 31.62], mkuze: [-27.62, 32.04], hluhluwe: [-28.02, 32.27], mbazwana: [-27.49, 32.59], sodwana: [-27.54, 32.65],
    chrissiesmeer: [-26.28, 30.21], warburton: [-26.23, 30.47], oshoek: [-26.213, 30.986], eswatini: [-26.213, 30.986],
    ventersdorp: [-26.32, 26.82], coligny: [-26.33, 26.32], sannieshof: [-26.53, 25.81], delareyville: [-26.69, 25.46], vryburg: [-26.96, 24.73],
    kuruman: [-27.45, 23.43], kathu: [-27.70, 23.05], olifantshoek: [-27.94, 22.74], upington: [-28.455, 21.242],
    malmesbury: [-33.46, 18.73], moorreesburg: [-33.15, 18.66], piketberg: [-32.90, 18.76], citrusdal: [-32.59, 19.01], clanwilliam: [-32.18, 18.89],
    vanrhynsdorp: [-31.61, 18.74], bitterfontein: [-31.04, 18.27], garies: [-30.56, 17.99], kamieskroon: [-30.21, 17.93], springbok: [-29.664, 17.886],
    kwambonambi: [-28.60, 32.08], nyalazi: [-28.2505, 31.989], hipark: [-28.2505, 31.989], hilltop: [-28.08, 32.04], portalfred: [-33.59, 26.89], alexandria: [-33.65, 26.41]
  };
  window.HKR_POINTS = P;
  const path = (...k) => k.map(x => { if (!P[x]) throw new Error("No coordinates for " + x); return P[x]; });
  const LONG = 25, SUBURB = 6;
  return {
    "durban-joburg": { tol: LONG, paths: [path("durban", "pinetown", "pmb", "howick", "mooi", "estcourt", "ladysmith", "vanreenen", "harrismith", "villiers", "heidelberg", "joburg", "pretoria")] },
    "joburg-capetown": { tol: LONG, paths: [path("pretoria", "joburg", "grasmere", "parys", "kroonstad", "winburg", "bloem", "colesberg", "hanover", "richmond", "threesisters", "beaufortwest", "laingsburg", "touwsriver", "dedoorns", "worcester", "paarl", "capetown")] },
    "joburg-bloem": { tol: LONG, paths: [path("pretoria", "joburg", "grasmere", "parys", "kroonstad", "ventersburg", "winburg", "brandfort", "bloem")] },
    "pretoria-joburg": { tol: 8, paths: [path("pretoria", "centurion", "midrand", "sandton", "joburg")] },
    "pretoria-polokwane": { tol: LONG, paths: [path("joburg", "pretoria", "hammanskraal", "belabela", "modimolle", "mookgophong", "mokopane", "polokwane")] },
    "pretoria-kruger": { tol: LONG, paths: [path("joburg", "pretoria", "bronkhorstspruit", "emalahleni", "middelburg", "belfast", "machadodorp", "watervalboven", "ngodwana", "mbombela", "kaapmuiden", "malelane")] },
    "joburg-panorama": { tol: LONG, paths: [path("joburg", "emalahleni", "middelburg", "belfast", "dullstroom", "lydenburg", "sabie", "graskop"), path("pretoria", "bronkhorstspruit", "emalahleni")] },
    "joburg-suncity": { tol: 15, paths: [path("joburg", "lanseria", "hartbeespoort", "brits", "rustenburg", "suncity"), path("pretoria", "hartbeespoort")] },
    "joburg-gqeberha": { tol: LONG, paths: [path("pretoria", "joburg", "grasmere", "parys", "kroonstad", "winburg", "bloem", "colesberg", "noupoort", "middelburgec", "cradock", "cookhouse", "paterson", "gqeberha")] },
    "durban-drakensberg": { tol: 15, paths: [path("durban", "pinetown", "pmb", "howick", "mooi", "estcourt", "winterton", "bergville"), path("winterton", "champagne")] },
    "durban-ballito": { tol: SUBURB, paths: [path("dbncbd", "durbannorth", "umhlanga", "kingshaka", "tongaat", "ballito")] },
    "durban-southcoast": { tol: 10, paths: [path("dbncbd", "amanzimtoti", "umkomaas", "scottburgh", "hibberdene", "portshepstone", "margate")] },
    "durban-eastlondon": { tol: LONG, paths: [path("durban", "amanzimtoti", "scottburgh", "portshepstone", "harding", "kokstad", "mountayliff", "mountfrere", "qumbu", "mthatha", "dutywa", "butterworth", "eastlondon")] },
    "gqeberha-eastlondon": { tol: LONG, paths: [path("gqeberha", "colchester", "makhanda", "peddie", "qonce", "berlin", "eastlondon")] },
    "capetown-gqeberha": { tol: LONG, paths: [path("capetown", "somersetwest", "sirlowrys", "caledon", "riviersonderend", "swellendam", "riversdale", "mosselbay", "george", "wilderness", "sedgefield", "knysna", "plett", "stormsriver", "humansdorp", "jbay", "gqeberha")] },
    "capetown-gardenroute": { tol: LONG, paths: [path("capetown", "somersetwest", "sirlowrys", "caledon", "riviersonderend", "swellendam", "riversdale", "mosselbay", "george", "wilderness", "sedgefield", "knysna")] },
    "capetown-hermanus": { tol: 10, paths: [path("capetown", "somersetwest", "sirlowrys", "grabouw", "houwhoek", "botrivier", "hermanus"), path("somersetwest", "gordonsbay", "kleinmond", "hermanus")] },
    "capetown-stellenbosch": { tol: SUBURB, paths: [path("capetown", "bellville", "kuilsriver", "stellenbosch"), path("ctairport", "polkadraai", "stellenbosch"), path("capetown", "ctairport", "somersetwest", "stellenbosch")] },
    "ctairport-capetown": { tol: 4, paths: [path("ctairport", "hospitalbend", "woodstock", "capetown")] },
    "capetown-langebaan": { tol: 10, paths: [path("capetown", "milnerton", "tableview", "melkbos", "yzerfontein", "langebaan", "vredenburg")] },
    "soweto-joburg": { tol: SUBURB, paths: [path("soweto", "nasrec", "booysens", "jhbcbd", "braamfontein", "sandton"), path("soweto", "westernbypass", "randburg", "rivonia", "sandton")] },
    "eastrand-joburg": { tol: SUBURB, paths: [path("benoni", "boksburg", "germiston", "bedfordview", "jhbcbd"), path("kempton", "edenvale", "gillooly", "sandton"), path("boksburg", "bedfordview", "gillooly")] },
    "westrand-sandton": { tol: SUBURB, paths: [path("krugersdorp", "roodepoort", "florida", "constantiakloof", "randburg", "sandton"), path("krugersdorp", "muldersdrift", "westernbypass", "rivonia", "sandton")] },
    "centurion-ptacbd": { tol: 4, paths: [path("centurion", "irene", "lyttelton", "fountains", "ptacbd"), path("centurion", "lyttelton", "ptacbd")] },
    "umlazi-dbncbd": { tol: 4, paths: [path("umlazi", "isipingo", "prospecton", "mobeni", "dbncbd")] },
    "pinetown-dbncbd": { tol: 4, paths: [path("pinetown", "westville", "ebcloete", "mayville", "dbncbd")] },
    "umhlanga-dbncbd": { tol: 4, paths: [path("umhlanga", "virginia", "durbannorth", "mabhida", "dbncbd")] },
    "pmb-durban": { tol: SUBURB, paths: [path("pmb", "camperdown", "catoridge", "hammarsdale", "mariannhill", "pinetown", "westville", "ebcloete", "dbncbd")] },
    "joburg-mbombela": { tol: LONG, paths: [path("joburg", "benoni", "ogies", "emalahleni", "middelburg", "belfast", "machadodorp", "watervalboven", "ngodwana", "mbombela"), path("pretoria", "bronkhorstspruit", "emalahleni")] },
    "durban-portedward": { tol: 15, paths: [path("dbncbd", "amanzimtoti", "umkomaas", "scottburgh", "hibberdene", "portshepstone", "margate", "southbroom", "portedward")] },
    "capetown-mosselbay": { tol: LONG, paths: [path("capetown", "ctairport", "somersetwest", "sirlowrys", "grabouw", "houwhoek", "caledon", "riviersonderend", "swellendam", "heidelbergwc", "riversdale", "albertinia", "mosselbay")] },
    "joburg-clarens": { tol: LONG, paths: [path("pretoria", "joburg", "heidelberg", "villiers", "frankfort", "reitz", "bethlehem", "clarens"), path("villiers", "harrismith", "goldengate", "clarens")] },
    "joburg-beitbridge": { tol: LONG, paths: [path("joburg", "midrand", "centurion", "pretoria", "hammanskraal", "belabela", "modimolle", "mookgophong", "mokopane", "polokwane", "makhado", "musina", "beitbridge")] },
    "joburg-mthatha": { tol: LONG, paths: [path("joburg", "heidelberg", "villiers", "harrismith", "vanreenen", "ladysmith", "estcourt", "mooi", "howick", "pmb", "richmondkzn", "ixopo", "umzimkulu", "kokstad", "mountayliff", "mountfrere", "qumbu", "mthatha")] },
    "joburg-kimberley": { tol: LONG, paths: [path("joburg", "potchefstroom", "klerksdorp", "wolmaransstad", "christiana", "warrenton", "kimberley")] },
    "durban-richardsbay": { tol: 15, paths: [path("dbncbd", "umhlanga", "kingshaka", "tongaat", "ballito", "kwadukuza", "gingindlovu", "mtunzini", "empangeni", "richardsbay")] },
    "joburg-lebombo": { tol: LONG, paths: [path("joburg", "benoni", "ogies", "emalahleni", "middelburg", "belfast", "machadodorp", "watervalboven", "ngodwana", "mbombela", "kaapmuiden", "malelane", "komatipoort", "lebombo"), path("pretoria", "bronkhorstspruit", "emalahleni")] },
    "durban-underberg": { tol: 15, paths: [path("durban", "pinetown", "pmb", "howick", "bulwer", "underberg")] },
    "capetown-durbanville": { tol: SUBURB, paths: [path("capetown", "paarden", "centurycity", "plattekloof", "tygervalley", "durbanville", "lochlynne"), path("ctairport", "bellville", "tygervalley", "durbanville", "lochlynne")] },
    "bellville-capetown": { tol: 4, paths: [path("bellville", "tygervalley", "plattekloof", "goodwood", "paarden", "capetown")] },
    "southern-capetown": { tol: 4, paths: [path("tokai", "constantia", "wynberg", "newlands", "rondebosch", "hospitalbend", "capetown")] },
    "khayelitsha-capetown": { tol: 5, paths: [path("khayelitsha", "mitchellsplain", "ctairport", "langa", "hospitalbend", "capetown")] },
    "tableview-capetown": { tol: 4, paths: [path("tableview", "milnerton", "paarden", "capetown")] },
    "dundee-durban": { tol: 20, paths: [path("dundee", "glencoe", "wasbank", "ladysmith", "estcourt", "mooi", "howick", "pmb", "pinetown", "durban"), path("dundee", "helpmekaar", "pomeroy", "tugelaferry", "greytown", "pmb")] },
    "dundee-nqutu": { tol: 8, paths: [path("dundee", "nqutu")] },
    "joburg-southcoast": { tol: LONG, paths: [path("pretoria", "joburg", "heidelberg", "villiers", "harrismith", "vanreenen", "ladysmith", "estcourt", "mooi", "howick", "pmb", "pinetown", "westville", "amanzimtoti", "umkomaas", "scottburgh", "hibberdene", "portshepstone", "margate")] },
    "durban-stlucia": { tol: 15, paths: [path("dbncbd", "umhlanga", "kingshaka", "tongaat", "ballito", "kwadukuza", "gingindlovu", "mtunzini", "empangeni", "mtubatuba", "stlucia")] },
    "joburg-eastlondon": { tol: LONG, paths: [path("pretoria", "joburg", "grasmere", "parys", "kroonstad", "winburg", "brandfort", "bloem", "reddersburg", "smithfield", "rouxville", "aliwal", "jamestown", "komani", "cathcart", "stutterheim", "eastlondon")] },
    "umhlanga-ballito": { tol: SUBURB, paths: [path("durbannorth", "umhlanga", "kingshaka", "tongaat", "ballito"), path("umhlanga", "lamercy", "ballito")] },
    "durban-portstjohns": { tol: 15, paths: [path("dbncbd", "amanzimtoti", "umkomaas", "scottburgh", "hibberdene", "portshepstone", "margate", "southbroom", "portedward", "bizana", "flagstaff", "lusikisiki", "portstjohns")] },
    "joburg-ballito": { tol: LONG, paths: [path("pretoria", "joburg", "heidelberg", "villiers", "harrismith", "vanreenen", "ladysmith", "estcourt", "mooi", "howick", "pmb", "pinetown", "westville", "durbannorth", "umhlanga", "kingshaka", "tongaat", "ballito")] },
    "joburg-jbay": { tol: LONG, paths: [path("pretoria", "joburg", "grasmere", "parys", "kroonstad", "winburg", "bloem", "colesberg", "noupoort", "middelburgec", "cradock", "cookhouse", "paterson", "gqeberha", "jbay")] },
    "durban-coffeebay": { tol: LONG, paths: [path("durban", "amanzimtoti", "scottburgh", "portshepstone", "harding", "kokstad", "mountayliff", "mountfrere", "qumbu", "mthatha", "viedgesville", "coffeebay")] },
    "bloem-durban": { tol: LONG, paths: [path("bloem", "brandfort", "winburg", "senekal", "paulroux", "bethlehem", "kestell", "harrismith", "vanreenen", "ladysmith", "estcourt", "mooi", "howick", "pmb", "pinetown", "durban")] },
    "joburg-george": { tol: LONG, paths: [path("pretoria", "joburg", "grasmere", "parys", "kroonstad", "winburg", "bloem", "colesberg", "noupoort", "middelburgec", "graaffreinet", "aberdeen", "willowmore", "uniondale", "george")] },
    "joburg-hazyview": { tol: LONG, paths: [path("joburg", "benoni", "ogies", "emalahleni", "middelburg", "belfast", "machadodorp", "watervalboven", "ngodwana", "mbombela", "whiteriver", "hazyview"), path("pretoria", "bronkhorstspruit", "emalahleni")] },
    "joburg-hoedspruit": { tol: 15, paths: [path("joburg", "benoni", "ogies", "emalahleni", "middelburg", "belfast", "dullstroom", "lydenburg", "ohrigstad", "strijdom", "hoedspruit"), path("pretoria", "bronkhorstspruit", "emalahleni")] },
    "joburg-sodwana": { tol: LONG, paths: [path("joburg", "germiston", "springs", "leandra", "trichardt", "bethal", "ermelo", "pietretief", "pongola", "mkuze", "hluhluwe", "mbazwana", "sodwana")] },
    "joburg-eswatini": { tol: LONG, paths: [path("joburg", "germiston", "springs", "leandra", "trichardt", "bethal", "ermelo", "chrissiesmeer", "warburton", "oshoek")] },
    "joburg-upington": { tol: LONG, paths: [path("joburg", "krugersdorp", "ventersdorp", "coligny", "sannieshof", "delareyville", "vryburg", "kuruman", "kathu", "olifantshoek", "upington")] },
    "durban-mthatha": { tol: LONG, paths: [path("durban", "amanzimtoti", "scottburgh", "portshepstone", "harding", "kokstad", "mountayliff", "mountfrere", "qumbu", "mthatha")] },
    "capetown-eastlondon": { tol: LONG, paths: [path("capetown", "somersetwest", "sirlowrys", "caledon", "riviersonderend", "swellendam", "riversdale", "mosselbay", "george", "wilderness", "sedgefield", "knysna", "plett", "stormsriver", "humansdorp", "jbay", "gqeberha", "colchester", "makhanda", "peddie", "qonce", "berlin", "eastlondon"), path("colchester", "alexandria", "portalfred", "eastlondon")] },
    "capetown-springbok": { tol: LONG, paths: [path("capetown", "malmesbury", "moorreesburg", "piketberg", "citrusdal", "clanwilliam", "vanrhynsdorp", "bitterfontein", "garies", "kamieskroon", "springbok")] },
    "bloem-capetown": { tol: LONG, paths: [path("bloem", "colesberg", "hanover", "richmond", "threesisters", "beaufortwest", "laingsburg", "touwsriver", "dedoorns", "worcester", "paarl", "capetown")] },
    "richardsbay-hluhluwe": { tol: 15, paths: [path("richardsbay", "kwambonambi", "mtubatuba", "nyalazi", "hilltop")] }
  };
})();

/* "When to drive" tips for the long-distance guides. Typical patterns, not guarantees.
   Written to read correctly in both directions. December dates are for the 2026–27 holidays
   (schools close 9 December 2026 and reopen 13 January 2027): update them each year. */
(function () {
  const PEAK = "Avoid both cities' weekday peaks: roughly 06:00 to 09:00 and 15:30 to 18:30.";
  const dec = (to, back) => `December rush: busiest heading to ${to} from the weekend schools close (10 to 13 December) to the weekend before Christmas (18 to 20 December), and heading back to ${back} from 2 to 10 January.`;
  const VANREENEN = "Try to cross Van Reenen's Pass in daylight. Mist, slow trucks and crashes make it much harder at night, and it can snow in winter.";
  const SIRLOWRY = "Sir Lowry's Pass gets strong south-easterly winds in summer and fog in winter. Check the weather before you go, especially if you're towing.";
  const CT_PEAK = "Avoid the N2 between Cape Town and Somerset West at weekday peaks, roughly 06:00 to 09:00 and 15:30 to 18:30.";
  const W = {
    "durban-joburg": [PEAK, "Friday afternoons and the start of long weekends bring queues at the toll plazas, especially Mariannhill and Mooi.", dec("Durban and the coast", "Gauteng"), VANREENEN],
    "joburg-capetown": ["Split it over two days (Colesberg, Richmond and Beaufort West are the usual overnight stops), or leave by 04:00 with two drivers sharing.", "Plan to do the Karoo in daylight. At night there are long dark stretches, animals on the road and tired truck drivers.", dec("Cape Town", "Gauteng"), "Clear Joburg's N1 Western Bypass before 06:00 or after 09:00 to miss the morning crawl."],
    "joburg-bloem": ["Clear Joburg's N1 Western Bypass before 06:00 or after 09:00 to miss the morning crawl.", "Friday afternoons and long weekends bring queues at the Grasmere and Vaal toll plazas.", dec("the Free State and beyond", "Gauteng"), "The long, straight Free State roads are tiring. Stop at Kroonstad rather than pushing through."],
    "pretoria-joburg": ["Weekday peaks are the problem: roughly 05:30 to 09:00 and 15:00 to 18:30, and the queues build in both directions.", "Before 05:30, or between 10:00 and 14:30, is usually smooth.", "Friday afternoons are often the worst of the week, and rain makes every peak longer."],
    "pretoria-polokwane": ["Get through the Pretoria end of the N1 before 06:00 or after 09:00 to miss peak traffic.", "Do the single-carriageway stretch after Modimolle in daylight: animals and pedestrians on the road at night.", "Easter is very busy because of the pilgrimage to Moria near Polokwane, as are Friday afternoons and long weekends.", dec("Limpopo", "Gauteng")],
    "pretoria-kruger": ["Kruger's gates close in the late afternoon (times change with the season), so leave Pretoria early, ideally before 06:00.", "Drive the Elands River valley in daylight: a winding road, heavy trucks and few safe places to stop.", "Friday afternoons and long weekends bring queues at the Diamond Hill and Middelburg toll plazas.", "December and Easter: busiest heading to the Lowveld at the start of the holidays and back to Gauteng at the end."],
    "joburg-panorama": ["Clear Joburg's N12 east before 06:00 or after 09:00 to miss peak traffic.", "Mist is common around Belfast, Dullstroom and Long Tom Pass, especially early and late in the day. Daylight makes the mountain roads much easier.", "Friday afternoons are the slowest time to reach Dullstroom, and long weekends fill the town.", "December and Easter: busiest heading out at the start of the holidays and back to Gauteng at the end."],
    "joburg-suncity": ["Saturday mornings heading out and Sunday afternoons heading back are the busiest, especially around Hartbeespoort.", "Leave before 08:00 on a Saturday, or head home before 14:00 on a Sunday, to miss most of the queues.", "Long weekends and school holidays are much busier.", "Animals wander near Pilanesberg, so avoid that stretch after dark if you can."],
    "joburg-gqeberha": ["Leave by 04:00 or 05:00. It's a long day, and you want the single-lane Karoo roads in daylight.", "Avoid the N9 and N10 at night: animals on the road, few lights and long gaps between towns.", dec("the coast", "Gauteng"), "Plan your stops at Colesberg and Nxuba (Cradock); there's little in between."],
    "durban-drakensberg": ["Afternoon thunderstorms are common in summer (October to March), so aim to be off the mountain roads by early afternoon.", "Do the rural roads after the N3 in daylight: livestock, pedestrians and potholes.", "Friday afternoons and long weekends bring queues at the Mariannhill and Mooi toll plazas.", "December and Easter: busiest heading to the Berg at the start of the holidays and back to Durban at the end."],
    "durban-ballito": ["Weekday peaks around Umhlanga and Gateway: roughly 06:30 to 08:30 and 15:30 to 18:00.", "On weekends, Friday afternoons heading north and Sunday afternoons heading south are the slowest.", "December: very busy from the weekend schools close (10 to 13 December) through New Year, as holidaymakers arrive on the North Coast."],
    "durban-southcoast": ["Weekday peaks around Amanzimtoti on the N2: roughly 06:30 to 08:30 and 15:30 to 18:00.", "On weekends, Friday afternoons heading south and Sunday afternoons heading back to Durban are the busiest.", "December: very busy from the weekend schools close (10 to 13 December) through New Year, and the single-carriageway sections near Port Shepstone and Margate slow right down."],
    "durban-eastlondon": ["Drive in daylight only. Livestock, potholes and few streetlights make this road dangerous at night.", "Leave by 05:00 or 06:00 so the whole trip fits into daylight, with time for stops at Kokstad or Mthatha.", "Allow extra time through Mthatha, especially at month-end and on Friday afternoons.", "December: very busy into the Eastern Cape before Christmas, and back towards KZN and Gauteng in early January."],
    "gqeberha-eastlondon": ["Drive in daylight if you can: livestock near Peddie and trucks on the single carriageway.", "Avoid both city ends at weekday peaks, roughly 07:00 to 08:30 and 16:00 to 17:30.", "December: busy before Christmas and again in early January, with holiday traffic in both directions."],
    "capetown-gqeberha": [CT_PEAK, SIRLOWRY, "December: very busy from the weekend schools close (10 to 13 December) to New Year, especially around Knysna and Plettenberg Bay, and heading home in the first half of January.", "It's an 8 to 9 hour drive with passes and long overtaking stretches, so plan to do it all in daylight."],
    "capetown-gardenroute": [CT_PEAK, SIRLOWRY, "Knysna's main road crawls in the December holidays and on long weekends. Allow extra time for the last few kilometres.", "December: busiest heading to the Garden Route from the weekend schools close (10 to 13 December) to Christmas, and back to Cape Town in the first half of January."],
    "capetown-hermanus": [CT_PEAK, "Saturday mornings heading out and Sunday afternoons heading back are the busiest. Hermanus town is busiest in December and during whale season (roughly July to November).", SIRLOWRY],
    "joburg-mbombela": ["Clear the N12 past the East Rand before 06:00 or after 09:00 to miss peak traffic.", "Friday afternoons and long weekends bring queues at the Middelburg and Machado toll plazas.", "Do the descent after eNtokozweni in daylight: winding roads, heavy trucks and few safe places to stop.", dec("the Lowveld", "Gauteng")],
    "durban-portedward": ["Weekday peaks around Amanzimtoti on the N2: roughly 06:30 to 08:30 and 15:30 to 18:00.", "Friday afternoons heading south and Sunday afternoons heading back to Durban are the busiest.", "December: very busy from the weekend schools close (10 to 13 December) through New Year, especially around Margate.", "Do the stretch between Southbroom and Port Edward in daylight if you can."],
    "capetown-mosselbay": [CT_PEAK, SIRLOWRY, "It's a 4 to 4½ hour drive with long single-carriageway stretches, so plan to do it in daylight.", "December: busiest heading to the Garden Route from the weekend schools close (10 to 13 December) to Christmas, and back to Cape Town in the first half of January."],
    "joburg-beitbridge": ["Leave Joburg by 04:00 or 05:00 so you reach the border in daylight.", "December: the border is busiest from mid-December, and coming back into South Africa from about 2 to 6 January. Queues of 10 km or more on the N1 near Musina are common at the peaks.", "Avoid Friday afternoons and the start of long weekends at the Pretoria end and the toll plazas.", "Do the stretch north of Makhado and the tunnels in daylight."],
    "joburg-mthatha": ["Leave by 04:00 so the Eastern Cape stretch after Kokstad is in daylight.", dec("the Eastern Cape", "Gauteng"), VANREENEN, "Avoid Mthatha town at month-end and on Friday afternoons if you can."],
    "joburg-kimberley": ["Clear the N12 past Soweto before 06:00 or after 09:00 to miss Joburg's peak.", "Drive the single-carriageway stretch after Klerksdorp in daylight: heavy trucks and few lights.", "Summer afternoons are very hot. Start early and carry water.", dec("the Northern Cape", "Gauteng")],
    "durban-richardsbay": ["Get past Umhlanga and Gateway before 06:30 or after 09:00.", "Friday afternoons heading north and Sunday afternoons heading south are the busiest.", "December: very busy on the North Coast from the weekend schools close (10 to 13 December) through New Year."],
    "joburg-lebombo": ["Leave Joburg early so the descent into the Lowveld and the border are in daylight.", "December: the border is busiest from mid-December, and coming back into South Africa in the first week of January. Over Easter it gets very busy too.", "Friday afternoons and long weekends bring queues at the Middelburg and Machado toll plazas.", "Expect extra checkpoints and police on the N4 near the border over the holidays."],
    "durban-underberg": ["Aim to be off the mountain road by early afternoon in summer, before the storms.", "Friday afternoons heading up and Sunday afternoons heading back are the busiest.", "In winter, check for snow on the R617 and roads closed around Underberg and Himeville.", "December and Easter: busiest heading to the Berg at the start of the holidays and back to Durban at the end."],
    "joburg-clarens": ["Leave Joburg before 14:00 on a Friday, or go on Saturday morning: Friday afternoon traffic on the N3 is heavy.", "Do the R26 farm roads in daylight because of potholes and livestock.", "Winter weekends after snow are very busy, and the roads can be icy early in the morning.", "Sunday afternoons heading back to Gauteng are the busiest, especially at the De Hoek toll plaza."],
    "capetown-durbanville": [CT_PEAK.replace("the N2 between Cape Town and Somerset West", "the N1 between Cape Town and Bellville"), "Saturday mornings are busy around the Tyger Valley shops; mid-morning and early afternoon are quieter on the farm roads.", "If you're coming back after dark, the farm roads are unlit: drive slowly and keep an eye out for people walking on the verge."],
    "capetown-stellenbosch": ["Weekday peaks: roughly 06:30 to 09:00 and 16:00 to 18:30, when both the R304 and R310/R44 approaches queue.", "University terms (February to November) add student traffic in town on weekday mornings.", "Weekends are easier, apart from summer Saturdays when the wine farms are busy."],
    "ctairport-capetown": ["Weekday peaks on the N2 (roughly 06:00 to 09:00 into town and 15:30 to 18:30 out of town) can turn 20 minutes into an hour.", "For an evening flight, leave extra time: traffic out of town past Hospital Bend builds from mid-afternoon.", "Late at night, stay on the N2 and keep doors locked. Don't follow shortcuts off the highway."],
    "capetown-langebaan": ["Avoid the R27 through Table View at weekday peaks, roughly 06:30 to 08:30 and 16:00 to 18:00.", "The south-easter is strongest on summer afternoons, so mornings are calmer for the crosswind stretches.", "Saturday mornings heading out and Sunday afternoons heading back are busy, and flower season (August to September) brings extra traffic to the West Coast National Park.", "December and Easter: busiest at the start and end of the holidays."],
    "dundee-durban": ["Do the Dundee to Ladysmith stretch in daylight: livestock, potholes and no streetlights.", "Friday afternoons and long weekends bring queues at the Mooi and Mariannhill toll plazas.", "Avoid Pinetown and Durban at weekday peaks, roughly 06:30 to 08:30 and 15:30 to 18:00.", "December: the N3 is busiest from the weekend schools close (10 to 13 December) to Christmas, and again from 2 to 10 January as Gauteng holidaymakers travel."],
    "dundee-nqutu": ["Drive in daylight if you can: livestock, pedestrians and rough sections, with few streetlights.", "Taxis stop often, especially on weekday mornings, late afternoons and at month-end.", "December: busier around Christmas and New Year as people travel home."],
    "joburg-southcoast": ["Leave by 05:00 to reach the coast in daylight and get through Durban before the afternoon peak.", dec("the coast", "Gauteng"), VANREENEN, "Friday afternoons bring queues at the toll plazas, especially Mooi and Mariannhill, and around Amanzimtoti."],
    "durban-stlucia": ["Get past Umhlanga and Gateway before 06:30 or after 09:00 to miss N2 peak traffic.", "Do the last stretch from Mtubatuba in daylight: pedestrians, livestock, and hippos in St Lucia town at night.", "December and Easter: busiest heading north at the start of the holidays and back to Durban at the end."],
    "joburg-eastlondon": ["Leave by 04:00 or 05:00 so the N6 (single carriageway, livestock and potholes) is in daylight.", "Penhoek Pass between Jamestown and Komani gets mist, and snow in winter. Check the weather before you go.", dec("the Eastern Cape", "Gauteng")],
    "umhlanga-ballito": ["Weekday peaks around Gateway and the Umhlanga interchange: roughly 06:30 to 08:30 and 15:30 to 18:00.", "Friday afternoons heading north and Sunday afternoons heading south are the slowest.", "December: very busy from the weekend schools close (10 to 13 December) through New Year, especially around Ballito."],
    "durban-portstjohns": ["Leave Durban by 06:00 or 07:00 so the whole Eastern Cape part is in daylight.", "Drive after Port Edward in daylight only: livestock, pedestrians and few streetlights.", "December: very busy heading to the Wild Coast from the weekend schools close (10 to 13 December) to Christmas, and back to Durban and Gauteng in early January.", "Avoid Bizana, Flagstaff and Lusikisiki at month-end and on Friday afternoons, when taxis and shoppers fill the main roads."],
    "joburg-ballito": ["Leave Gauteng early so Van Reenen's Pass is in daylight and you reach Durban's N2 before the afternoon peak, which builds from about 15:30.", dec("the coast", "Gauteng"), VANREENEN, "Friday afternoons bring queues at the toll plazas, especially Mooi and Mariannhill, and at oThongathi on holiday weekends."],
    "joburg-jbay": ["Leave by 04:00 or 05:00, or split the drive over two days: you want the single-lane Karoo roads in daylight.", "Avoid the N9 and N10 at night: animals on the road, few lights and long gaps between towns.", dec("the coast", "Gauteng"), "J-Bay itself is busiest from mid-December to New Year, so expect queues at the N2 turn-offs."],
    "durban-coffeebay": ["Drive in daylight only: livestock, potholes and few streetlights after Kokstad.", "Leave Durban by 06:00 so you reach the coast with daylight to spare.", "Allow extra time through Mthatha, especially at month-end and on Friday afternoons.", "December: very busy into the Eastern Cape before Christmas, and back towards KZN and Gauteng in early January."],
    "bloem-durban": ["Leave early so the two-lane farm roads to Harrismith, and Van Reenen's Pass, are in daylight.", VANREENEN, "Friday afternoons and long weekends bring queues at the Tugela, Mooi and Mariannhill toll plazas.", dec("the coast", "the Free State and Gauteng")],
    /* The guides added for January 2027 leave out exact dates, so these don't need a yearly update. */
    "joburg-george": ["Leave by 04:00 or 05:00, or split the drive over two days.", "Do the N9 in daylight: buck on the road, no lights and long gaps between towns.", "Busiest heading to the coast when schools close in December and before Easter. Heading back to Gauteng, it's 2 to 10 January.", "Snow can close the N9 between Middelburg and Graaff-Reinet in winter. Check before you go."],
    "joburg-hazyview": ["Leave Joburg by 05:00 or 06:00 to miss the N12 peak and reach the park gate with time to spare.", "Do the descent after eNtokozweni and the R40 in daylight: winding roads, heavy trucks and people walking.", "Friday afternoons and the start of long weekends bring queues at the Middelburg and Machado toll plazas.", "December and Easter: busiest heading to the Lowveld at the start of the holidays and back to Gauteng at the end."],
    "joburg-hoedspruit": ["Leave Joburg before 06:00, or after 09:00 on a weekday, to miss the N12 peak.", "Aim to be off the Abel Erasmus Pass and into Hoedspruit before sunset: animals, bends and slow trucks.", "Friday afternoons are the slowest time to reach Dullstroom, and long weekends fill the town.", "December and Easter: busiest heading to the Lowveld at the start of the holidays and back to Gauteng at the end."],
    "joburg-sodwana": ["Leave by 05:00 so you do the last stretch from Hluhluwe in daylight.", "Get past Springs before 06:00 on a weekday, or after 09:00.", "Busiest when schools close in December, over New Year and at Easter, when Sodwana's campsites fill up.", "Mist is common on the highveld and around Piet Retief early in the morning."],
    "joburg-eswatini": ["Get past Springs before 06:00 on a weekday, or after 09:00.", "The border is busiest on Fridays before long weekends, before Easter and before Christmas. Early mornings are quieter.", "Do the stretch after Ermelo in daylight: mist, timber trucks and cattle."],
    "joburg-upington": ["Leave Joburg by 05:00 to miss the West Rand traffic and finish in daylight.", "Avoid the road between Kathu and Upington at dusk and at night, when kudu are about.", "Summer afternoons are very hot. Do as much as you can in the morning.", "Busiest heading west when schools close in December and before Easter, and back to Gauteng from 2 to 10 January."],
    "durban-mthatha": ["Leave Durban by 06:00 so the whole Eastern Cape part is in daylight.", "Avoid Amanzimtoti at weekday peaks, roughly 06:30 to 08:30 and 15:30 to 18:00.", "Reach Mthatha before mid-afternoon if you can, especially at month-end and on Fridays.", "Very busy into the Eastern Cape in the two weeks before Christmas and before Easter."],
    "capetown-eastlondon": ["Leave Cape Town before 06:00 and stop for the night in Knysna or the Tsitsikamma.", SIRLOWRY, "The Garden Route is busiest from when schools close in December to New Year, especially around Knysna and Plettenberg Bay.", "Plan the second day so you're past Peddie well before dark."],
    "capetown-springbok": ["Get out of Cape Town before 06:30 or after 09:00 on a weekday, and avoid Friday afternoons.", "Finish in daylight: buck and livestock on the road, no lights and little phone signal.", "Summer afternoons in Namaqualand are very hot. Start early.", "Flower season (around August and September) brings a lot of slow traffic, most of all on weekends."],
    "bloem-capetown": ["Leave by 04:00 or 05:00, or split the drive with a night in Beaufort West.", "Plan to do the Karoo in daylight. At night there are long dark stretches, animals on the road and tired truck drivers.", "Busiest heading to Cape Town when schools close in December and before Easter.", "Avoid reaching Paarl and Bellville between 06:00 and 09:00 on a weekday."],
    "richardsbay-hluhluwe": ["Leave Richards Bay about 1½ hours before the gate opens. Animals are most active in the first few hours.", "Drive the N2 and R618 in daylight. People, cattle and wild animals use the road, and there's little lighting.", "Gate closing times are strictly enforced. Start back from the far side of the park well before closing.", "December and Easter: the N2 north is busiest at the start of the holidays."]
  };
  /* The same tips for the return trip, for guides with their own return wording (see "back" in the guides). */
  const W_BACK = {
    "joburg-beitbridge": ["Get through the border early in the morning, so you do the drive to Joburg in daylight.", "The border is busiest coming back into South Africa from about 2 to 6 January. Allow extra hours for the queue.", "Do the tunnels and the stretch north of Makhado in daylight.", "Sunday afternoons in early January are busiest heading back to Gauteng, especially at the toll plazas between Mokopane and Pretoria."],
    "joburg-jbay": ["Leave by 04:00 or 05:00, or split the drive over two days: you want the single-lane Karoo roads in daylight.", "Avoid the N10 and N9 at night: animals on the road, few lights and long gaps between towns.", "The drive back to Gauteng is busiest from 2 to 10 January.", "J-Bay itself is busiest from mid-December to New Year, so allow extra time to get out to the N2."]
  };
  for (const r of window.HKR_ROUTES) {
    if (W[r.id]) r.when = W[r.id];
    if (W_BACK[r.id]) r.back.when = W_BACK[r.id];
  }
})();

/* Return-trip wording. Each guide above is written one way and the site reverses it. The lines below replace
   the ones that only make sense driving the first way: which plaza comes last, which way a hill goes, what
   to do at a turn-off, and when to leave. Lines that aren't listed read right both ways and stay as they are.

   For each guide: route, summary, before, when and driveTime replace the guide's own (leave one out to keep it).
   items is keyed by the item's title in the guide, and gives its new title and/or detail.
   fixes corrects a line in the guide itself (both ways) at the same time.

   GOING LIVE IN STEPS: only groups with live: true are used. The rest keep the old reversed text and the
   "read exits the other way round" note. To put a group live, set live: true, run node tools/build-guides.js
   and commit. Page titles, descriptions and addresses don't change. The Johannesburg to Jeffreys Bay and
   Beitbridge guides have their own return wording inside the guide and are always live. */
(function () {
  const HELPLINE = "Save the N3 Helpline: 0800 63 43 57 (24 hours).";
  const N3_CHECK = "Check @N3Route on X for closures before you leave, especially on holiday weekends.";
  const VANREENEN = "Try to cross Van Reenen's Pass in daylight. Mist, slow trucks and crashes make it much harder at night, and it can snow in winter.";
  const SIRLOWRY = "Sir Lowry's Pass gets strong south-easterly winds in summer and fog in winter. Check the weather before you go, especially if you're towing.";
  const CT_PEAK = "Avoid the N2 between Somerset West and Cape Town at weekday peaks, roughly 06:00 to 09:00 and 15:30 to 18:30.";
  const TO_GAUTENG = "The drive back to Gauteng is busiest from 2 to 10 January and at the end of school holidays and long weekends.";
  const INTO_JOBURG = "Try not to reach Joburg between 15:30 and 18:30 on a weekday, or between 06:00 and 09:00.";
  const N1_TOLLS = "Verkeerdevlei (near Brandfort) comes first, before Kroonstad. Then Vaal (near Parys) and Grasmere (south of Joburg).";
  const CLIMB = "Steep, winding climb out of KwaZulu-Natal on a major truck route. Expect slow trucks and breakdowns; stay patient and don't tailgate.";
  const TOWNHILL_UP = "Long, steep climb out of Pietermaritzburg towards Hilton. Slow trucks, and often misty early in the morning.";
  const TOWNHILL_DOWN = "Long, steep descent from Hilton into Pietermaritzburg. Slow trucks, and often misty early in the morning.";
  const N2_NORTH = "From Margate, follow the R61 up the coast past Uvongo and Shelly Beach. At Port Shepstone, follow the N2 signs for Durban, not Kokstad.";
  const TWO_WAYS_UP = { title: "Two ways up", detail: "Near Montrose the N4 splits. Schoemanskloof is usually quicker and quieter; the Elands River valley goes via Ngodwana and Waterval Boven. They meet again before the Machado plaza." };

  const RETURNS = [
  { group: "1. Johannesburg to Durban", live: true, guides: {
    "durban-joburg": {
      route: "N3 via Heidelberg, Harrismith and Pietermaritzburg",
      summary: "The N3 toll route: a long, fast run across the Free State, down Van Reenen's Pass into KwaZulu-Natal, then the steep hills between Pietermaritzburg and Durban.",
      before: [
        "Have a card or cash ready for five mainline toll plazas.",
        HELPLINE,
        "Try to go down Van Reenen's Pass in daylight; mist is common.",
        N3_CHECK,
        "Plan a break at Harrismith, roughly halfway and just before the pass."
      ],
      when: [
        "Leave Joburg before 06:00 or after 09:00 on a weekday, and try not to reach Pinetown and Durban between 15:30 and 18:30.",
        "Friday afternoons and the start of long weekends bring queues at the toll plazas, especially Mooi and Mariannhill.",
        "The drive to the coast is busiest when schools close and on the weekends before Christmas and Easter. Heading back to Gauteng, it's 2 to 10 January.",
        VANREENEN
      ],
      items: {
        "Joburg end": { title: "Leaving Joburg", detail: "Traffic is heavy around Germiston and Alberton at peak times. The N12 and N17 meet the N3 here, so follow the N3 signs for Durban. It opens up after Heidelberg." },
        "De Hoek Toll Plaza": { detail: "The first plaza, just past Heidelberg." },
        "Wilge Toll Plaza": { detail: "Mainline plaza on the Free State stretch between Villiers and Harrismith." },
        "Harrismith": { detail: "Big 24-hour fuel and food stops just off the N3. Roughly halfway, and the place to rest before the pass." },
        "Van Reenen's Pass": { detail: "Steep, winding descent into KwaZulu-Natal on a major truck route. Use a lower gear, keep well back from trucks and watch for breakdowns around the bends." },
        "Stops at Mooi River and Estcourt": { title: "Stops at Estcourt and Mooi River", detail: "Large 24-hour fuel and food stops. A good break after the pass." },
        "Town Hill": { detail: TOWNHILL_DOWN },
        "Mariannhill Toll Plaza": { detail: "The last plaza, near Pinetown. Queues build on Friday afternoons and before long weekends." }
      }
    }
  } },

  { group: "2. N1 and Karoo", live: true, guides: {
    "joburg-gqeberha": {
      route: "N10 via Nxuba (Cradock) to Middelburg, N9 to Colesberg, then the N1",
      summary: "A long day: single-lane roads up from the coast and through the Karoo to Colesberg, then the N1 through the Free State.",
      before: [
        "Have a card or cash ready for Verkeerdevlei, Vaal and Grasmere toll plazas. All three are on the N1 between Bloemfontein and Joburg; there are none before that.",
        "Start early so you do the mountain passes and the Karoo roads in daylight.",
        "Refuel at Cradock or Middelburg, and again at Colesberg.",
        "Carry water and snacks; services are far apart."
      ],
      when: [
        "Leave by 04:00 or 05:00. It's a long day, and you want most of the single-lane Karoo roads in daylight.",
        "Avoid the N10 and N9 at night: animals on the road, few lights and long gaps between towns.",
        TO_GAUTENG,
        "Plan your stops at Nxuba (Cradock) and Colesberg; there's little in between."
      ],
      items: {
        "Three N1 toll plazas": { detail: N1_TOLLS },
        "Kroonstad": { detail: "Main fuel stop between Bloemfontein and Joburg." },
        "Colesberg": { detail: "Fill up here before the N1 stretch to Bloemfontein." },
        "N9 turn-off": { title: "N9 to the N1", detail: "After Middelburg, stay on the N9 through Noupoort; the N10 splits off towards De Aar. The N9 ends at the N1 just southwest of Colesberg. Take the N1 north towards Bloemfontein." },
        "Nxuba (Cradock)": { detail: "The main town for fuel and food between Gqeberha and Colesberg." },
        "Daggaboers Nek and Olifantskop Pass": { title: "Olifantskop Pass and Daggaboers Nek", detail: "Two passes before Cradock, Olifantskop first. Winding with slow trucks; take them in daylight." },
        "Where the N10 meets the N2": { title: "N10 turn-off", detail: "About 45 km from Gqeberha, leave the N2 for the N10 north towards Paterson and Cradock." }
      }
    },
    "joburg-capetown": {
      route: "N1 via Beaufort West, Colesberg and Bloemfontein",
      summary: "About 1,400 km on the N1 through the Karoo and Free State. Most people split it over two days or start very early with two drivers.",
      before: [
        "Have a card or cash ready for four toll plazas: the Huguenot Tunnel, Verkeerdevlei, Vaal and Grasmere.",
        "Plan fuel stops; towns in the Karoo are far apart.",
        "Consider an overnight stop in Beaufort West or Colesberg.",
        "Check all tyres, including the spare.",
        "Pack water and snacks for the long empty stretches."
      ],
      when: [
        "Split it over two days (Beaufort West, Richmond and Colesberg are the usual overnight stops), or leave by 04:00 with two drivers sharing.",
        "Plan to do the Karoo in daylight. At night there are long dark stretches, animals on the road and tired truck drivers.",
        TO_GAUTENG,
        "Joburg's N1 Western Bypass crawls on weekdays from 06:00 to 09:00 and 15:30 to 18:30. Time your arrival around it."
      ],
      items: {
        "Vaal Toll Plaza": { detail: "Near Parys." },
        "Grasmere Toll Plaza": { detail: "The last plaza, south of Joburg near Ennerdale." },
        "Kroonstad and Ventersburg": { title: "Ventersburg and Kroonstad" },
        "Verkeerdevlei Toll Plaza": { detail: "Between Bloemfontein and Winburg, near Brandfort." },
        "Bloemfontein western bypass": { detail: "The N1 skirts the city to the west. Stay on the N1 unless you're stopping in town." },
        "Colesberg": { detail: "Popular overnight and fuel stop, just before the Orange River and the Free State." },
        "Empty Karoo stretches": { detail: "Long gaps between Three Sisters, Richmond and Hanover. Refuel when you're at half a tank." },
        "Three Sisters junction": { detail: "About 75 km after Beaufort West, the N12 to Kimberley splits off. Stay on the N1 for Colesberg." },
        "Beaufort West to Laingsburg": { title: "Laingsburg to Beaufort West" },
        "Hex River Pass": { detail: "Long, steep climb out of the Hex River Valley after De Doorns. Expect slow trucks on the way up, and be patient behind them." },
        "Huguenot Tunnel": { detail: "Tolled tunnel just past Paarl. The free Du Toitskloof Pass (R101) goes over the mountain instead but is slower and steep." },
        "Cape Town end": { title: "Leaving Cape Town", detail: "The N1 out past Bellville to Paarl jams on weekday afternoons from about 15:30. An early start misses it." }
      },
      fixes: { "Colesberg": { detail: "Popular overnight and fuel stop in the Northern Cape, just after you cross the Orange River." } }
    },
    "joburg-bloem": {
      route: "N1 via Kroonstad and Parys",
      before: [
        "Have a card or cash ready for Verkeerdevlei, Vaal and Grasmere toll plazas.",
        "Fill up before you leave or at Kroonstad.",
        "On Sundays and at the end of long weekends, leave early to beat the queues at the toll plazas."
      ],
      when: [
        INTO_JOBURG,
        "Sunday afternoons and the end of long weekends bring queues at the Vaal and Grasmere toll plazas.",
        TO_GAUTENG,
        "The long, straight Free State roads are tiring. Stop at Kroonstad rather than pushing through."
      ],
      items: {
        "Joburg Western Bypass": { detail: "Heavy traffic past Roodepoort and Randburg at peak times. For the East Rand, take the N12 before you reach it." },
        "Grasmere Toll Plaza": { detail: "The last plaza, south of Joburg near Ennerdale." },
        "Vaal Toll Plaza": { detail: "Near Parys." },
        "Verkeerdevlei Toll Plaza": { detail: "The first plaza, between Bloemfontein and Winburg, near Brandfort." },
        "Bloemfontein bypass": { title: "Leaving Bloemfontein", detail: "Join the N1 on the western side of the city and follow it north towards Winburg and Kroonstad." }
      }
    },
    "joburg-eastlondon": {
      route: "N6 via Komani and Aliwal North to Bloemfontein, then the N1",
      summary: "A long day: the toll-free N6 up through the Eastern Cape highlands and over the Orange River, then the fast N1 from Bloemfontein.",
      before: [
        "The N6 has no tolls. Have a card or cash for the three on the N1 after Bloemfontein: Verkeerdevlei, Vaal and Grasmere.",
        "It's a 10-hour-plus drive. Consider an overnight stop in Aliwal North or Bloemfontein.",
        "Penhoek Pass gets mist, and snow in winter. Check conditions before you go.",
        "Fill up in East London and Aliwal North; towns are far apart on the N6."
      ],
      when: [
        "Leave by 04:00 or 05:00: it's a long day, and Joburg is the busy end of it.",
        "Do the N6 in daylight as far as you can. It's single carriageway, with livestock and potholes.",
        "Penhoek Pass between Komani and Jamestown gets mist, and snow in winter. Check the weather before you go.",
        TO_GAUTENG
      ],
      items: {
        "Three N1 toll plazas": { detail: N1_TOLLS },
        "Onto the N6": { title: "From the N6 to the N1", detail: "The N6 ends at an interchange on the N1 western bypass around Bloemfontein. Take the N1 north towards Kroonstad." },
        "Small towns": { detail: "The N6 runs through or past Rouxville, Smithfield and Reddersburg. Slow down for the town speed limits." },
        "Aliwal North": { detail: "Fuel and food just before you cross the Orange River into the Free State." },
        "Through Komani": { detail: "The N6 runs through Komani (Queenstown) with robots and traffic circles. Follow the N6 signs for Aliwal North." },
        "East London end": { title: "Leaving East London", detail: "The N6 starts at the N2 interchange on the edge of the city. Follow the N6 signs for Stutterheim." }
      }
    }
  } },

  { group: "3. N3 trips", live: true, guides: {
    "joburg-ballito": {
      route: "N2 south past Umhlanga, then the N3 from Durban's outskirts",
      summary: "A short run down the N2 from the North Coast, then the N3 all the way up to Gauteng without going through Durban's city centre.",
      before: [
        "Have a card or cash ready for the oThongathi plaza on the N2 and five N3 toll plazas.",
        "Try to cross Van Reenen's Pass in daylight; mist is common.",
        HELPLINE,
        "Plan a break at Harrismith, roughly halfway."
      ],
      when: [
        "Leave Ballito before 06:30 or after 09:00 on a weekday, so you miss the N2 peak around Umhlanga and Gateway.",
        TO_GAUTENG,
        VANREENEN,
        "Sunday afternoons and the end of long weekends bring queues at the toll plazas, especially Mooi and De Hoek."
      ],
      items: {
        "De Hoek Toll Plaza": { detail: "The last plaza, just before Heidelberg." },
        "Wilge Toll Plaza": { detail: "Between Harrismith and Villiers." },
        "Van Reenen's Pass": { detail: CLIMB },
        "Stops at Estcourt and Mooi River": { title: "Stops at Mooi River and Estcourt", detail: "Large 24-hour fuel and food stops. A good break before the pass." },
        "Town Hill": { detail: TOWNHILL_UP },
        "Mariannhill Toll Plaza": { detail: "The first N3 plaza, near Pinetown. Queues build before long weekends." },
        "Onto the N2 North": { title: "From the N2 onto the N3", detail: "Near Westville the N2 meets the N3 at the big EB Cloete interchange. Follow the N3 signs for Pietermaritzburg, and choose your lane early." },
        "oThongathi Toll Plaza": { detail: "Mainline plaza between Ballito and King Shaka Airport." }
      }
    },
    "joburg-southcoast": {
      route: "R61 and N2 north to Durban, then the N3",
      summary: "North along the coast to Durban, then the N3 up to Gauteng. One of the busiest holiday drives in early January.",
      before: [
        "Have a card or cash for the Oribi plaza if you go past Port Shepstone (R41.00 for a car), then five N3 mainline plazas (Mariannhill, Mooi, Tugela, Wilge and De Hoek).",
        HELPLINE,
        "On peak days in early January, leave very early; the N3 to Gauteng gets very slow.",
        "Plan a break at Mooi River or Harrismith.",
        "Check @N3Route on X for closures before you leave."
      ],
      when: [
        "Leave by 05:00 to get past Durban before the morning peak and over Van Reenen's Pass in daylight.",
        TO_GAUTENG,
        VANREENEN,
        "Sunday afternoons and the end of long weekends bring queues at the toll plazas, and around Amanzimtoti."
      ],
      items: {
        "De Hoek Toll Plaza": { detail: "The last plaza, just before Heidelberg." },
        "Wilge Toll Plaza": { detail: "Mainline plaza on the Free State stretch between Harrismith and Villiers." },
        "Harrismith": { detail: "Big 24-hour fuel and food stops just off the N3. Roughly halfway between Durban and Joburg." },
        "Van Reenen's Pass": { detail: CLIMB },
        "Town Hill": { detail: TOWNHILL_UP },
        "Mariannhill Toll Plaza": { detail: "The first N3 plaza, near Pinetown. Queues build before long weekends." },
        "EB Cloete interchange": { detail: "Near Westville, follow the signs from the N2 onto the N3 for Pietermaritzburg. Choose your lane early; it's a busy interchange." },
        "Single-carriageway sections": { detail: "The N2 is narrow in places before Scottburgh. Don't overtake on blind rises." },
        "Ramp tolls near Port Shepstone": { detail: "Between Margate and Durban you pay at the Oribi plaza on the main road. The Izotsha (Shelly Beach) and Umtentweni ramps are tolled if you get on there." },
        "Onto the R61": { title: "Onto the N2", detail: N2_NORTH }
      }
    },
    "bloem-durban": {
      route: "N3 to Harrismith, the N5 via Bethlehem to Winburg, then the N1",
      summary: "The N3 up from the coast and over Van Reenen's Pass, then Free State farm roads through Bethlehem.",
      before: [
        "Have a card or cash for the tolls: Mariannhill, Mooi and Tugela on the N3, then Verkeerdevlei on the N1.",
        HELPLINE,
        "Try to cross Van Reenen's Pass in daylight; mist is common.",
        "Fill up in Harrismith or Bethlehem."
      ],
      when: [
        "Leave early so Van Reenen's Pass and the two-lane farm roads after Harrismith are in daylight.",
        VANREENEN,
        "Sunday afternoons and the end of long weekends bring queues at the Mariannhill, Mooi and Tugela toll plazas.",
        "The N3 away from the coast is busiest from 2 to 10 January and at the end of school holidays."
      ],
      items: {
        "Verkeerdevlei Toll Plaza": { detail: "On the N1 near Brandfort, after you join it at Winburg." },
        "Onto the N5 at Winburg": { title: "Onto the N1 at Winburg", detail: "The N5 ends at the Winburg interchange. Take the N1 south for Bloemfontein." },
        "Bethlehem": { detail: "Plenty of fuel and food; a good break before the farm roads to Winburg." },
        "Onto the N3 at Harrismith": { title: "Onto the N5 at Harrismith", detail: "Leave the N3 at Harrismith and follow the N5 west towards Kestell and Bethlehem." },
        "Van Reenen's Pass": { detail: CLIMB },
        "Town Hill": { detail: TOWNHILL_UP },
        "Mariannhill Toll Plaza": { detail: "The first plaza, near Pinetown. Queues build before long weekends." }
      }
    },
    "dundee-durban": {
      route: "N3 to Ladysmith, the N11, then the R602 through Glencoe",
      summary: "The N3 toll road up through the Midlands, then country roads across from Ladysmith to Dundee.",
      before: [
        "Have a card or cash for the N3 tolls: the Mariannhill and Mooi plazas, then a ramp toll where you leave at the Ladysmith (N11) interchange.",
        HELPLINE,
        "Do the stretch after Ladysmith in daylight if you can: animals on the road and few streetlights.",
        N3_CHECK
      ],
      when: [
        "Leave Durban early enough to do the Ladysmith to Dundee stretch in daylight: livestock, potholes and no streetlights.",
        "Friday afternoons and long weekends bring queues at the Mariannhill and Mooi toll plazas.",
        "Avoid Durban and Pinetown at weekday peaks, roughly 06:30 to 08:30 and 15:30 to 18:00.",
        "The N3 towards Gauteng is busiest from 2 to 10 January and at the end of school holidays."
      ],
      items: {
        "Rural roads to the N11": { title: "Rural roads after the N11", detail: "Two-lane road past Wasbank and through Glencoe. Watch for livestock, pedestrians and slow trucks, especially at dusk." },
        "Ladysmith": { detail: "Fuel and food, and the last big town before Dundee." },
        "Ladysmith (N11) ramp toll": { detail: "Leaving the N3 at the N11 interchange is tolled." },
        "Stops at Estcourt and Mooi River": { title: "Stops at Mooi River and Estcourt" },
        "Town Hill": { detail: "Long, steep climb between Pietermaritzburg and Hilton. Slow trucks, and often misty early in the morning." },
        "Mariannhill Toll Plaza": { detail: "The first plaza, near Pinetown. Queues build on Friday afternoons and before long weekends." },
        "R33 via Greytown": { detail: "Looks shorter on the map, through Greytown, Tugela Ferry and Pomeroy, but it's slower: rural single-lane road with speed humps, potholes and livestock. Only in daylight, and best if you know it." }
      }
    },
    "joburg-clarens": {
      route: "R712 to Bethlehem, the R26 via Reitz and Frankfort to Villiers, then the N3",
      summary: "A short mountain run out of Clarens, Free State farm roads from Bethlehem, then an easy N3 finish.",
      before: [
        "Have a card or cash ready for the De Hoek toll plaza on the N3.",
        "Fill up in Bethlehem. The towns on the R26 are small and far apart.",
        "Do the farm roads in daylight: potholes, livestock and no streetlights.",
        "In winter, check for snow and ice around Clarens and Golden Gate before you go."
      ],
      when: [
        "Leave Clarens before midday on a Sunday: afternoon traffic back to Gauteng is heavy, especially at the De Hoek toll plaza.",
        "Do the R26 farm roads in daylight because of potholes and livestock.",
        "Winter mornings can be icy around Clarens, so let the sun get onto the road first.",
        TO_GAUTENG
      ],
      items: {
        "Joburg end": { detail: "Traffic builds around Germiston and Alberton at weekday peaks and on Sunday afternoons." },
        "De Hoek Toll Plaza": { detail: "Mainline plaza just before Heidelberg. It's the only toll on this route." },
        "Leaving the N3 at Villiers": { title: "Joining the N3 at Villiers", detail: "The R26 from Frankfort meets the N3 at Villiers. Take the N3 north for Heidelberg and Joburg." },
        "Frankfort and Reitz": { title: "Reitz and Frankfort" },
        "Through Bethlehem": { detail: "Follow the signs through town for the R26 to Reitz. Bethlehem is the biggest town on this route for fuel, shops and ATMs." },
        "R712 to Clarens": { title: "R712 to Bethlehem", detail: "About 35 km of rolling road with bends near the start. Watch for cyclists and slow traffic on weekends." },
        "Via Harrismith and Golden Gate": { title: "Via Golden Gate and Harrismith", detail: "The scenic alternative: take the R712 through Golden Gate to Harrismith, then the N3. It's longer and adds the Wilge toll plaza." },
        "Weekends in Clarens": { detail: "The village square fills up on Saturdays and long weekends, and most people leave on Sunday afternoon." }
      }
    },
    "joburg-mthatha": {
      route: "N2 through Kokstad, the R56 via Ixopo to Pietermaritzburg, then the N3",
      summary: "A long day: the N2 out of the Eastern Cape, quieter country roads through Ixopo, then the N3 from Pietermaritzburg up to Gauteng.",
      before: [
        "Have a card or cash ready for four N3 toll plazas: Mooi, Tugela, Wilge and De Hoek.",
        "Leave at first light, not before: the stretch to Kokstad has livestock and potholes that make it risky in the dark.",
        HELPLINE,
        "Consider splitting the trip with a night in Kokstad or Pietermaritzburg."
      ],
      when: [
        "Leave at first light so the whole Eastern Cape stretch to Kokstad is in daylight.",
        TO_GAUTENG,
        VANREENEN,
        "Avoid Mthatha town at month-end and on Friday afternoons if you can."
      ],
      items: {
        "De Hoek Toll Plaza": { detail: "The last plaza, just before Heidelberg." },
        "Wilge Toll Plaza": { detail: "Between Harrismith and Villiers." },
        "Van Reenen's Pass": { detail: "Steep climb, busy with trucks. Mist is common, and it can snow in winter." },
        "Off at Pietermaritzburg": { title: "Onto the N3 at Pietermaritzburg", detail: "The R56 from Ixopo and Richmond brings you into Pietermaritzburg. Follow the signs for the N3 north towards Howick and Joburg." },
        "R56 country road": { detail: "Two lanes through Ixopo and Richmond, with bends, slow trucks and potholes in places." },
        "Ixopo and Kokstad": { title: "Kokstad and Ixopo", detail: "Kokstad is the big stop, with fuel, food and shops; Ixopo is a small one." },
        "Stray cattle, goats and sheep": { detail: "Common on the N2 through Qumbu, KwaBhaca (Mount Frere) and Mount Ayliff. Never drive this stretch at night if you can avoid it." },
        "Via Durban instead": { detail: "Some stay on the N2 past Kokstad to Port Shepstone and Durban, then take the N3. It's longer, but all main road, and adds the Oribi and Mariannhill tolls." }
      }
    },
    "durban-drakensberg": {
      route: "R600 (Central Berg) to Winterton and Estcourt, then the N3",
      summary: "Rural roads out of the mountains, then the N3 toll road down through the Midlands.",
      before: [
        "Have a card or cash for Mooi and Mariannhill toll plazas.",
        "Fill up at Winterton or Estcourt; there's little fuel in the valleys.",
        "Summer afternoons bring heavy thunderstorms; winter can bring snow higher up.",
        "Leave in daylight; resort roads are dark and have animals."
      ],
      when: [
        "Afternoon thunderstorms are common in summer (October to March), so aim to be off the mountain roads by early afternoon.",
        "Do the rural roads to the N3 in daylight: livestock, pedestrians and potholes.",
        "Sunday afternoons and the end of long weekends bring queues at the Mooi and Mariannhill toll plazas.",
        "December and Easter: busiest heading to the Berg at the start of the holidays and back to Durban at the end."
      ],
      items: {
        "Mariannhill Toll Plaza": { detail: "The last plaza, near Pinetown." },
        "Town Hill climb": { title: "Town Hill", detail: "Steep, busy descent into Pietermaritzburg. Slow trucks and morning mist." },
        "Turning off the N3": { title: "Getting to the N3", detail: "From the Central Berg, take the R600 out of Champagne Valley to Winterton, then head for the N3 at Estcourt. From the Northern Berg, go via Bergville (that N3 interchange has a ramp toll)." }
      }
    },
    "durban-underberg": {
      route: "R617 via Bulwer to Howick, then the N3",
      summary: "A winding mountain road out of the southern Drakensberg, then the N3 down through the Midlands.",
      before: [
        "Have a card or cash for the Mariannhill toll plaza. It's the only toll on this route.",
        "Fill up in Underberg: there's little fuel until Howick.",
        "Check the weather: mist and summer storms are common, and it can snow in winter.",
        "Coming down Sani Pass from Lesotho? You need your passport and a high-clearance 4x4. Check the border hours and conditions first."
      ],
      items: {
        "Mariannhill Toll Plaza": { detail: "Mainline plaza near Pinetown, close to the end of the trip." },
        "Town Hill": { detail: TOWNHILL_DOWN },
        "Off at Howick": { title: "Onto the N3 at Howick", detail: "The R617 from Bulwer and Boston meets the N3 at Howick. Take the N3 south for Pietermaritzburg and Durban." },
        "Underberg": { detail: "Fuel, shops and ATMs. Fill up here before the mountain road." }
      }
    }
  } },

  { group: "4. N1 North, N4 and N12", live: true, guides: {
    "pretoria-polokwane": {
      route: "N1 via Mokopane, Modimolle and Bela-Bela",
      summary: "Mostly single carriageway as far as Modimolle, then freeway to Pretoria, with four toll plazas in total.",
      before: [
        "Have a card or cash ready for Nyl, Kranskop, Carousel and Pumulani toll plazas.",
        "Expect very heavy traffic at the end of long weekends and school holidays.",
        "Fill up in Polokwane. Modimolle and Bela-Bela have fuel too if you're low."
      ],
      when: [
        "Reach the Pretoria end of the N1 before 15:30 or after 18:30 on a weekday, and avoid it from 06:00 to 09:00.",
        "Do the single-carriageway stretch before Modimolle in daylight: animals and pedestrians on the road at night.",
        "Easter is very busy because of the pilgrimage to Moria near Polokwane, with everyone heading home from Easter Sunday onwards.",
        TO_GAUTENG
      ],
      items: {
        "Pumulani Toll Plaza": { detail: "The last plaza, just north of Pretoria before the N4 joins." },
        "Carousel Toll Plaza": { detail: "Between Bela-Bela and Hammanskraal." },
        "Kranskop Toll Plaza": { detail: "Between Modimolle and Bela-Bela." },
        "Freeway ends at Modimolle": { title: "Freeway starts at Modimolle", detail: "Until Modimolle the road is mostly single carriageway. Overtake only where you can see well ahead, and watch for slow trucks." },
        "Nyl Toll Plaza": { detail: "Between Mokopane and Modimolle." },
        "Polokwane eastern bypass": { title: "Leaving Polokwane", detail: "The N1 goes around the city on the eastern side. From town, follow the N1 signs south for Mokopane." }
      }
    },
    "pretoria-kruger": {
      route: "N4 via Mbombela, Middelburg and eMalahleni",
      summary: "The N4 Maputo Corridor: a winding climb out of the Lowveld through the Elands River valley, then fast highveld freeway to Pretoria.",
      before: [
        "Have a card or cash ready for toll plazas: Nkomazi, Machado, Middelburg and Diamond Hill.",
        "Planning a last game drive? Leave enough daylight for the N4 after you're out of the park.",
        "Going to Joburg, take the N12 from eMalahleni.",
        "Expect heavy truck traffic all the way from the border."
      ],
      when: [
        "Leave Malelane by mid-morning, so you're through the Elands River valley and past Belfast in daylight.",
        "Drive the Elands River valley in daylight: a winding road, heavy trucks and few safe places to stop.",
        "Sunday afternoons and the end of long weekends bring queues at the Middelburg and Diamond Hill toll plazas.",
        "December and Easter: busiest heading to the Lowveld at the start of the holidays and back to Gauteng at the end."
      ],
      items: {
        "Diamond Hill Toll Plaza": { detail: "The last plaza, between Bronkhorstspruit and Pretoria." },
        "Coming from Joburg": { title: "Going to Joburg", detail: "The N12 for Joburg splits off the N4 at eMalahleni." },
        "Middelburg Toll Plaza": { detail: "On the N4 just past Middelburg." },
        "Highveld mist around Belfast": { detail: "Thick mist is common between eNtokozweni and Middelburg, especially early morning. Lights on, speed down." },
        "Mbombela northern bypass": { detail: "Keep to the N4 bypass unless you're stopping in town." },
        "Single-lane sections with trucks": { detail: "Overtake only with a clear view. Trucks from the border are heavy and slow on climbs." },
        "Kruger gates off the N4": { title: "Getting onto the N4", detail: "Malelane Gate is just off the N4 near Malelane. From Crocodile Bridge Gate, join it near Komatipoort, further east." }
      }
    },
    "joburg-mbombela": {
      route: "N4 via eNtokozweni and Middelburg to eMalahleni, then the N12",
      summary: "A choice of two valleys up out of the Lowveld, two toll plazas on the N4, then highveld freeway from eMalahleni.",
      before: [
        "Have a card or cash ready for two toll plazas: Machado and Middelburg.",
        "Expect heavy trucks all the way: this is the main road from Maputo.",
        "Check the weather around Belfast. Thick mist is common, especially early and late in the day.",
        "Going to Pretoria, stay on the N4 at eMalahleni and add the Diamond Hill toll plaza."
      ],
      when: [
        "Reach the East Rand before 15:30 or after 18:30 on a weekday: the N12 into Joburg jams at peak.",
        "Sunday afternoons and the end of long weekends bring queues at the Machado and Middelburg toll plazas.",
        "Do the climb to eNtokozweni in daylight: winding roads, heavy trucks and few safe places to stop.",
        TO_GAUTENG
      ],
      items: {
        "N12 out of Joburg": { title: "N12 into Joburg", detail: "At eMalahleni (Witbank), leave the N4 for the N12. It runs past the East Rand into Joburg." },
        "eMalahleni and Middelburg": { title: "Middelburg and eMalahleni" },
        "Middelburg Toll Plaza": { detail: "Mainline plaza just past Middelburg." },
        "Alzu Petroport": { detail: "Big 24-hour stop on both sides of the N4 between Belfast and Middelburg. A good halfway break." },
        "Two ways down": TWO_WAYS_UP,
        "Trucks on the descents": { title: "Trucks on the hills", detail: "Loaded trucks crawl up the climbs, and some lose their brakes on the downhills. Never sit close behind or in front of one." },
        "Into Mbombela": { title: "Leaving Mbombela", detail: "Coming from White River or Kruger, the N4 northern bypass keeps you out of town. From the centre, follow the N4 signs west." }
      }
    },
    "joburg-lebombo": {
      route: "N4 and N12 via Malelane, Mbombela and eMalahleni",
      summary: "The N4 Maputo Corridor from the Mozambique border: a border that gets very busy after the holidays, a long climb out of the Lowveld, and three toll plazas.",
      before: [
        "Have a card or cash ready for three toll plazas: Nkomazi, Machado and Middelburg. Going to Pretoria, add Diamond Hill.",
        "At the border, have your passport, the car's registration papers, and a letter from the bank or owner if the car isn't fully yours.",
        "The border is open 24 hours, but queues can be very long in early January and after Easter.",
        "Expect heavy truck traffic all the way: this is the main freight road from Maputo."
      ],
      when: [
        "Get through the border early in the day, so the climb out of the Lowveld is in daylight.",
        "The border is busiest coming back into South Africa in the first week of January. After Easter it gets very busy too.",
        "Sunday afternoons and the end of long weekends bring queues at the Machado and Middelburg toll plazas.",
        "Expect extra checkpoints and police on the N4 near the border over the holidays."
      ],
      items: {
        "N12 to eMalahleni": { title: "N12 into Joburg", detail: "At eMalahleni (Witbank), leave the N4 for the N12. It runs past the East Rand into Joburg." },
        "Middelburg Toll Plaza": { detail: "Mainline plaza just past Middelburg." },
        "Two ways down": TWO_WAYS_UP,
        "Trucks on the descents": { title: "Trucks on the hills", detail: "Loaded trucks crawl uphill and brake hard going down. Never sit close behind one." },
        "Nkomazi Toll Plaza": { detail: "Between Malelane and Kaapmuiden." },
        "Komatipoort": { detail: "The first South African town after the border: fuel, food and cash." },
        "Border queues": { detail: "Coming back into South Africa, queues are longest in early January. Follow the officials' directions, keep valuables out of sight and don't try to skip the queue." },
        "On to Maputo": { title: "Coming from Maputo", detail: "The toll road from Maputo to Ressano Garcia is about 90 km, with toll plazas on the Mozambique side." }
      }
    },
    "joburg-panorama": {
      driveTime: "4½–5 hours from Graskop",
      route: "Long Tom Pass and the R540 to Belfast, then the N4 and N12",
      summary: "Cooler, misty mountain roads over Long Tom Pass and through Dullstroom, then highveld freeway from Belfast.",
      before: [
        "Have a card or cash ready for the Middelburg toll plaza (and Diamond Hill if you're going to Pretoria).",
        "Fill up in Graskop, Sabie or Mashishing; mountain stretches have few stops.",
        "Keep a warm layer in the car; Dullstroom is cold even in summer evenings.",
        "Check the weather on Long Tom Pass before you leave; mist can hide the road."
      ],
      when: [
        "Leave by mid-morning so Long Tom Pass and the R540 are behind you before the afternoon mist and storms.",
        "Mist is common around Long Tom Pass, Dullstroom and Belfast, especially early and late in the day. Daylight makes the mountain roads much easier.",
        "Sunday afternoons and the end of long weekends are the slowest, on the N4 and into Joburg on the N12.",
        "December and Easter: busiest heading out at the start of the holidays and back to Gauteng at the end."
      ],
      items: {
        "N12 between Joburg and eMalahleni": { detail: "At eMalahleni, the N12 for Joburg splits off the N4. For Pretoria, stay on the N4." },
        "Middelburg Toll Plaza": { detail: "On the N4 just past Middelburg." },
        "Long Tom Pass (R37)": { detail: "Steep, winding pass from Sabie to Mashishing with trucks and frequent mist. Use a low gear on the way down." },
        "Sabie and Graskop": { title: "Graskop and Sabie", detail: "Fuel and food in both towns. Fill up before the pass." }
      }
    },
    "joburg-suncity": {
      route: "R556, then the N4 Platinum Highway or Hartbeespoort",
      before: [
        "Have a card or cash for the Bakwena toll plazas on the N4.",
        "Leave before 14:00 on Sunday to beat weekend traffic.",
        "Fitting in a last game drive at Pilanesberg? Check the gate times first."
      ],
      items: {
        "Two main ways": { detail: "Via Hartbeespoort and Lanseria, or the N4 Platinum Highway via Brits. The N4 has tolls but is usually quicker." }
      }
    },
    "joburg-kimberley": {
      route: "N12 via Warrenton, Christiana, Wolmaransstad, Klerksdorp and Potchefstroom",
      summary: "No tolls, and a long, flat run east through maize country on the N12.",
      before: [
        "No toll plazas between Kimberley and Joburg.",
        "Fill up in Kimberley: the towns before Klerksdorp are smaller and further apart.",
        "Watch for heavy trucks the whole way, and drive the single-carriageway parts in daylight if you can.",
        "Coming from Upington? Take the N10 to Groblershoop, then the N8 east to Kimberley. Add about 4 hours."
      ],
      when: [
        "Reach Joburg before 15:30 or after 18:30 on a weekday: the N12 past Soweto jams at peak.",
        "Drive the single-carriageway stretch before Klerksdorp in daylight: heavy trucks and few lights.",
        "Summer afternoons are very hot. Start early and carry water.",
        TO_GAUTENG
      ],
      items: {
        "Out of Joburg": { title: "Into Joburg", detail: "The N12 comes in past Soweto. Traffic builds here at weekday peaks and on Sunday afternoons." },
        "Potchefstroom and Klerksdorp": { title: "Klerksdorp and Potchefstroom", detail: "Plenty of fuel and food. A good place for a last stop." },
        "Single carriageway with trucks": { detail: "Until Klerksdorp the N12 is mostly two lanes with heavy grain and mining trucks. Overtake only where you can see far ahead." },
        "Long, flat and tiring": { detail: "Straight roads and heat make it easy to drift. Stop in Christiana or Wolmaransstad if you're drowsy." },
        "Warrenton junction": { detail: "At Warrenton the N18 from Vryburg joins. Stay on the N12 for Christiana and Klerksdorp." }
      }
    },
    "pretoria-joburg": {
      route: "N1 (Ben Schoeman) via Midrand and Centurion",
      before: [
        "Leave before 15:00 or after 18:30 in the afternoon if you can: that's when most people drive north.",
        "Check for crashes before you leave; one incident can add an hour.",
        "E-tolls ended in April 2024, so you don't need an e-tag on this route.",
        "On very bad days, the Gautrain is often quicker."
      ],
      items: {
        "Brakfontein interchange (Centurion)": { detail: "The N1 and the N14 Ben Schoeman split here. Take the N14 for the Pretoria CBD, or stay on the N1 for the eastern suburbs. Choose your lane early; late lane changes cause crashes." },
        "Alternatives": { detail: "The R21 is a good option from OR Tambo and the East Rand. The R55 can help from Kyalami and Sunninghill." },
        "M1 for Sandton and the CBD": { title: "M1 from the CBD and Sandton", detail: "The M1 north runs past Sandton and joins the N1 at Buccleuch. Expect queues around Corlett and Grayston at peak times." },
        "Robots out on off-ramps": { title: "Robots out near the on-ramps" }
      }
    }
  } },

  { group: "5. KZN coast and Eastern Cape", live: true, guides: {
    "durban-ballito": {
      route: "N2 via King Shaka Airport and Umhlanga",
      summary: "A short run down the N2, with weekend and holiday traffic as the main headache.",
      before: [
        "Have a card or cash for the oThongathi Toll Plaza.",
        "Avoid Sunday afternoons and the end of school holidays if you can.",
        "The M4 coastal road is a scenic, slower alternative."
      ],
      items: {
        "King Shaka ramp toll": { detail: "You only pay here if you get on or off the N2 at the airport interchange." },
        "oThongathi Toll Plaza": { detail: "Mainline plaza between Ballito and the airport." },
        "Ballito exits": { title: "Getting onto the N2", detail: "Several interchanges serve Ballito, Salt Rock and Umhlali. Use the one closest to you, and head south for Durban." }
      }
    },
    "umhlanga-ballito": {
      summary: "A short hop down the North Coast: the N2 past the airport with one toll plaza, or the toll-free M4 along the coast.",
      before: [
        "Have a card or cash for the oThongathi Toll Plaza, or take the M4 coast road to skip it.",
        "Avoid the N2 at Gateway and the Umhlanga interchange at weekday peaks and on Saturday afternoons.",
        "Coming from Salt Rock or Umhlali? Use the N2 interchange closest to you rather than driving through Ballito."
      ],
      items: {
        "Gateway and the Umhlanga interchange": { detail: "The N2 off-ramps near Gateway and Umhlanga Ridge queue at peak times and on weekends." },
        "M4 coast road": { detail: "The M4 runs south along the coast past La Mercy and Sibaya to Umhlanga with no tolls. It's slower and mostly single lane, but a good option when the N2 is busy." },
        "oThongathi Toll Plaza": { detail: "Mainline plaza between Ballito and the airport." },
        "Ballito exits": { title: "Getting onto the N2", detail: "Several interchanges serve Ballito, Salt Rock and Umhlali. Head south for Umhlanga and Durban." }
      }
    },
    "durban-richardsbay": {
      route: "John Ross Parkway (R34), then the N2 North Coast toll road",
      summary: "A fast run down the N2 through sugar-cane country and three toll plazas to Durban.",
      before: [
        "Have a card or cash ready for three toll plazas: Mtunzini, Mvoti and oThongathi.",
        "Avoid Gateway and Umhlanga at weekday peaks to save time getting into Durban.",
        "Expect heavy trucks heading to and from the harbour."
      ],
      when: [
        "Reach Umhlanga and Gateway before 06:30 or between 09:00 and 15:30.",
        "Friday afternoons heading north and Sunday afternoons heading south are the busiest.",
        "The North Coast is very busy from when schools close in December through New Year."
      ],
      items: {
        "oThongathi Toll Plaza": { detail: "Mainline plaza between Ballito and King Shaka Airport." },
        "Turn-off to Richards Bay": { title: "Getting onto the N2", detail: "Take the John Ross Parkway (R34) out of Richards Bay to the N2, then head south for Durban. Empangeni is on the other side of the N2." }
      }
    },
    "durban-stlucia": {
      route: "R618 to Mtubatuba, then the N2 south via Empangeni and Ballito",
      summary: "A short run from the estuary to the N2, then sugar-cane country and the North Coast toll road.",
      before: [
        "Have a card or cash for the North Coast toll plazas: Mtunzini, Mvoti and oThongathi.",
        "At the end of holiday weekends, leave early; traffic backs up from Ballito towards Durban.",
        "Leave after sunrise if you can. Hippos walk the streets of St Lucia at night.",
        "Fill up in Mtubatuba or Empangeni."
      ],
      when: [
        "Reach Umhlanga and Gateway before 15:30 or after 18:00 on a weekday to miss N2 peak traffic.",
        "Do the stretch to Mtubatuba in daylight: pedestrians, livestock, and hippos in St Lucia town at night.",
        "December and Easter: busiest heading north at the start of the holidays and back to Durban at the end."
      ],
      items: {
        "oThongathi Toll Plaza": { detail: "Mainline plaza between Ballito and King Shaka Airport." },
        "Pedestrians and livestock": { detail: "People and animals use the road verges all the way to Empangeni. Take extra care at dusk." },
        "Turn off at Mtubatuba": { title: "Joining the N2 at Mtubatuba", detail: "The R618 from St Lucia meets the N2 at Mtubatuba after about 25 km. Take the N2 south for Durban." },
        "Hippos after dark": { detail: "Hippos graze in St Lucia town at night. If you leave before dawn, drive slowly, and don't get out to look." }
      }
    },
    "durban-southcoast": {
      route: "R61 to Port Shepstone, then the N2 via Scottburgh and Amanzimtoti",
      before: [
        "Going past Port Shepstone? Have a card or cash for the Oribi toll plaza (R41.00 for a car). Some ramps around Shelly Beach and Port Shepstone are tolled too.",
        "December and Easter traffic can double the drive time.",
        "Check for N2 closures near Amanzimtoti before you leave."
      ],
      items: {
        "Single-carriageway sections": { detail: "The N2 is narrow in places before Scottburgh. Don't overtake on blind rises." },
        "Ramp tolls near Port Shepstone": { detail: "Between Margate and Durban you pay at the Oribi plaza on the main road. The Izotsha (Shelly Beach) and Umtentweni ramps are tolled if you get on there." },
        "Onto the R61": { title: "Onto the N2", detail: N2_NORTH }
      }
    },
    "durban-portedward": {
      route: "R61 past Margate to Port Shepstone, then the N2 north",
      summary: "The whole KZN South Coast: the R61 from the last town before the Eastern Cape, then a quick N2 from Port Shepstone.",
      before: [
        "Have a card or cash ready for the South Coast toll road around Port Shepstone.",
        "Fill up in Port Edward or wait for Margate. There's little in between.",
        "In December, leave early: the Margate area and the road past Amanzimtoti get very busy.",
        "Coming from the Wild Coast Sun? Port Edward is just across the Mtamvuna River bridge."
      ],
      when: [
        "Weekday peaks around Amanzimtoti on the N2: roughly 06:30 to 08:30 and 15:30 to 18:00.",
        "Friday afternoons heading south and Sunday afternoons heading back to Durban are the busiest.",
        "The South Coast is very busy from when schools close in December through New Year, especially around Margate.",
        "Do the stretch between Port Edward and Southbroom in daylight if you can."
      ],
      items: {
        "Single-carriageway sections": { detail: "The N2 is narrow in places before Scottburgh. Overtake only on the passing lanes." },
        "Pedestrians and taxis": { detail: "People cross the N2 near Hibberdene and Umzinto, and taxis stop on the shoulder. Take extra care at dusk." },
        "South Coast toll road": { detail: "Tolled from Southbroom to around Hibberdene, with ramp plazas at Izotsha (Shelly Beach) and Umtentweni and the Oribi mainline plaza. What you pay depends on where you join it." },
        "Onto the R61": { title: "Onto the N2", detail: "At Port Shepstone the R61 meets the N2. Follow the signs for Durban; the other way goes inland to Kokstad." },
        "Holiday traffic near Margate": { detail: "The ramps at Ramsgate, Margate, Uvongo and Shelly Beach back up in December and over Easter." },
        "Last big stops": { title: "First big stops", detail: "Margate and Shelly Beach have the first big choice of fuel, shops and ATMs." },
        "Southbroom to Port Edward": { title: "Port Edward to Southbroom" },
        "The Eastern Cape border": { detail: "Port Edward is the first town in KZN if you're coming over the Mtamvuna River from Bizana and the Wild Coast." }
      }
    },
    "durban-eastlondon": {
      route: "N2 via Butterworth, Mthatha, Kokstad and Port Shepstone",
      before: [
        "Plan to drive in daylight only; livestock on the road is the biggest danger.",
        "Have a card or cash for the Oribi Toll Plaza near Port Shepstone.",
        "Fill up at Mthatha and Kokstad.",
        "Allow extra time for traffic through Butterworth and Mthatha."
      ],
      when: [
        "Drive in daylight only. Livestock, potholes and few streetlights make this road dangerous at night.",
        "Leave by 05:00 or 06:00 so the whole trip fits into daylight, with time for stops at Mthatha or Kokstad.",
        "Allow extra time through Mthatha, especially at month-end and on Friday afternoons.",
        "Heading back towards KZN and Gauteng, the road is busiest in early January and after Easter."
      ],
      items: {
        "Oribi Toll Plaza": { detail: "Near Port Shepstone, where the N2 comes back to the coast." },
        "Harding and Brook's Nek": { title: "Brook's Nek and Harding", detail: "Hilly stretch on both sides of Kokstad, including the steep Brook's Nek. Mist and slow trucks are common." },
        "Kokstad": { detail: "Good fuel and food stop as you leave the Eastern Cape." },
        "Livestock around Dutywa and Butterworth": { title: "Livestock around Butterworth and Dutywa", detail: "Animals wander onto the road here too, all the way to Kokstad. Keep a lookout on bends." },
        "East London end": { title: "Leaving East London", detail: "The N2 is dual carriageway near Gonubie, then single lane. Overtaking gets harder once you leave the city." }
      }
    },
    "durban-portstjohns": {
      route: "R61 via Lusikisiki, Flagstaff, Bizana and Port Edward, then the N2 up the South Coast",
      summary: "The R61 out of the Wild Coast: a slow, rural road through Lusikisiki, Flagstaff and Bizana, then the South Coast and the N2 to Durban.",
      before: [
        "Leave early. The Eastern Cape part is best driven in daylight.",
        "Fill up before you go. There's fuel in Lusikisiki, Flagstaff and Bizana, but less choice than on the South Coast.",
        "Have a card or cash ready for the South Coast toll road around Port Shepstone.",
        "Allow extra time: work on the new N2 Wild Coast road can bring stop-go delays."
      ],
      when: [
        "Leave Port St Johns after sunrise, by 07:00 if you can, so the whole Eastern Cape part is in daylight.",
        "Drive as far as Port Edward in daylight only: livestock, pedestrians and few streetlights.",
        "The road back to Durban and Gauteng is busiest in early January and after Easter.",
        "Avoid Lusikisiki, Flagstaff and Bizana at month-end and on Friday afternoons, when taxis and shoppers fill the main roads."
      ],
      items: {
        "Single-carriageway sections": { detail: "The N2 is narrow in places before Scottburgh. Overtake only on the passing lanes." },
        "South Coast toll road": { detail: "Tolled around Shelly Beach and Port Shepstone, with ramp plazas at Izotsha and Umtentweni and the Oribi plaza. What you pay depends on where you get on and off." },
        "Onto the R61": { title: "Onto the N2", detail: "At Port Shepstone the R61 meets the N2. Follow the signs for Durban; the other way goes inland to Kokstad." },
        "Holiday traffic near Margate": { detail: "The ramps at Ramsgate, Margate, Uvongo and Shelly Beach back up in December and over Easter." },
        "Last big stops": { title: "First big stops", detail: "Margate and Shelly Beach have the first big choice of fuel, shops and ATMs after the Eastern Cape." },
        "Into the Eastern Cape": { title: "Into KwaZulu-Natal", detail: "From Bizana the R61 comes down to the Mtamvuna River and crosses it just before Port Edward." },
        "Turn for Flagstaff": { title: "Turn for Bizana", detail: "After Flagstaff, the R61 turns at the junction with the R394. Follow the signs for Bizana and Port Edward." },
        "Down to the Mzimvubu River": { title: "Up from the Mzimvubu River", detail: "The road climbs away from the river after town, with steep sections and tight bends. Be patient behind slow trucks and taxis." },
        "Arriving in town": { title: "Leaving town", detail: "Port St Johns' roads are narrow and mostly unlit. Wait for daylight before you set off." }
      }
    },
    "durban-coffeebay": {
      route: "The coast road to Viedgesville, then the N2 via Mthatha, Kokstad and Port Shepstone",
      summary: "A winding rural road up from the Wild Coast, then the N2 through Mthatha and the former Transkei to KwaZulu-Natal.",
      before: [
        "Plan to drive in daylight only; livestock on the road is the biggest danger.",
        "Fill up in Mthatha and again at Kokstad. There's little choice of fuel before Mthatha.",
        "Have a card or cash for the Oribi Toll Plaza near Port Shepstone. It's the only toll on this route.",
        "Check for roadworks before you go: work between Mthatha and Kokstad can bring stop-go delays."
      ],
      when: [
        "Drive in daylight only: livestock, potholes and few streetlights until Kokstad.",
        "Leave Coffee Bay soon after sunrise, so you have daylight to spare at the Durban end.",
        "Allow extra time through Mthatha, especially at month-end and on Friday afternoons.",
        "Heading back towards KZN and Gauteng, the road is busiest in early January and after Easter."
      ],
      items: {
        "Oribi Toll Plaza": { detail: "Near Port Shepstone, where the N2 comes back to the coast." },
        "Harding and Brook's Nek": { title: "Brook's Nek and Harding", detail: "Hilly stretch on both sides of Kokstad, including the steep Brook's Nek. Mist and slow trucks are common." },
        "Kokstad": { detail: "Good fuel and food stop as you leave the Eastern Cape." },
        "Turn-off at Viedgesville": { title: "Joining the N2 at Viedgesville", detail: "The road from Coffee Bay meets the N2 at Viedgesville, south of Mthatha. Take the N2 north for Mthatha." },
        "Winding road to the coast": { title: "Winding road up from the coast" },
        "Arrive in daylight": { title: "Leave in daylight", detail: "Coffee Bay's roads are unlit, and some places to stay are up steep gravel tracks." }
      }
    },
    "gqeberha-eastlondon": {
      route: "N2 via Qonce and Makhanda",
      summary: "A fast start out of East London, then mostly single carriageway through former Ciskei towns and farmland.",
      items: {
        "Gqeberha end": { detail: "Single lane until the Addo turn-off, then dual carriageway past Coega and Bluewater Bay into the city." },
        "Traffic lights in Qonce": { detail: "Several sets of robots through Qonce (King William's Town). Expect delays at peak times." },
        "Qonce to East London": { title: "East London to Qonce", detail: "Freeway to Berlin, then dual carriageway to Qonce, the fastest part of the trip." }
      }
    },
    "dundee-nqutu": {
      route: "R68 west",
      before: [
        "Fill up in Nqutu; there's little in between.",
        "Drive in daylight if you can: livestock and pedestrians are common and there are few streetlights.",
        "Minibus taxis stop often, so keep a safe following distance."
      ],
      items: {
        "Leaving Dundee": { title: "Into Dundee", detail: "The R33 from Vryheid joins the R68 a few kilometres east of Dundee, and they share the road into town." }
      }
    }
  } },

  { group: "6. Western Cape", live: true, guides: {
    "capetown-gqeberha": {
      route: "N2 Garden Route via Tsitsikamma, Knysna, George and Swellendam",
      summary: "The full Garden Route on the N2: the Tsitsikamma toll road, then forests and lagoons, open Overberg farmland and Sir Lowry's Pass down into Cape Town.",
      before: [
        "Have a card or cash for the Tsitsikamma Toll Plaza near Nature's Valley.",
        "Plan your arrival: the N2 through Somerset West is slow at peak times.",
        "Fill up in Knysna, George or Swellendam.",
        "Check wind warnings for Sir Lowry's Pass, especially for trailers and caravans."
      ],
      when: [
        "It's an 8 to 9 hour drive with passes and long overtaking stretches, so leave early and do it all in daylight.",
        CT_PEAK,
        SIRLOWRY,
        "The Garden Route is busiest in the December holidays, especially around Plettenberg Bay and Knysna. Traffic back to Cape Town peaks in the first half of January."
      ],
      items: {
        "Somerset West traffic lights": { detail: "The N2 has robots through Somerset West before it becomes a freeway again. Queues build at peak times." },
        "Sir Lowry's Pass wind and fog": { detail: "Strong southeasterly gusts in summer and mist in winter. It's a steep way down, so slow down and use a lower gear, especially towing." },
        "Caledon and Swellendam": { title: "Swellendam and Caledon" },
        "Riversdale and Mossel Bay": { title: "Mossel Bay and Riversdale", detail: "Good stops after George." },
        "Kaaimans Pass": { detail: "Winding section between Wilderness and George. Slow down on the bends." },
        "Tsitsikamma Toll Plaza": { detail: "Near Nature's Valley, after the Bloukrans Bridge." },
        "Gqeberha end": { title: "Leaving Gqeberha", detail: "Dual carriageway as far as the Van Stadens Bridge, then single carriageway." }
      }
    },
    "capetown-gardenroute": {
      route: "N2 via George, Mossel Bay and Swellendam",
      before: [
        "No toll plazas between Knysna and Cape Town.",
        "Plan your arrival: the N2 through Somerset West is slow at peak times.",
        "Check wind warnings for Sir Lowry's Pass if you're towing.",
        "In the December holidays, leave early; Knysna's main road crawls later in the day."
      ],
      when: [
        "Leave Knysna early: the main road crawls in the December holidays and on long weekends.",
        CT_PEAK,
        SIRLOWRY,
        "Traffic back to Cape Town is busiest in the first half of January and at the end of long weekends."
      ],
      items: {
        "Sir Lowry's Pass": { detail: "Strong summer winds and winter mist, and a steep way down. Slow down, especially towing." },
        "Caledon and Swellendam": { title: "Swellendam and Caledon" },
        "Mossel Bay": { detail: "Plenty of fuel and food before the long stretch to Swellendam." },
        "Kaaimans Pass": { detail: "Winding section between Wilderness and George. Watch the bends." },
        "Knysna bottleneck": { detail: "Holiday traffic through town can back up for kilometres. Get going early if you can." }
      }
    },
    "capetown-mosselbay": {
      route: "N2 via Riversdale, Swellendam and Caledon",
      summary: "No tolls: long open stretches through the Overberg, then the mountain passes down into Cape Town.",
      before: [
        "No toll plazas between Mossel Bay and Cape Town.",
        "Plan your arrival: the N2 through Somerset West is slow at peak times.",
        "Check wind warnings for Sir Lowry's Pass if you're towing.",
        "Plan a stop at Riversdale or Swellendam: the straight stretches are tiring."
      ],
      when: [
        CT_PEAK,
        SIRLOWRY,
        "It's a 4 to 4½ hour drive with long single-carriageway stretches, so plan to do it in daylight.",
        "Traffic back to Cape Town is busiest in the first half of January and at the end of long weekends."
      ],
      items: {
        "Somerset West traffic lights": { detail: "The N2 runs through a string of robots here. It backs up on Sunday afternoons and at the end of holidays." },
        "Sir Lowry's Pass": { detail: "Strong summer winds and winter mist, and a steep way down. Slow down, especially towing." },
        "Houwhoek Pass": { detail: "Bends and slow trucks between Botrivier and Grabouw. Use the passing lanes." },
        "Caledon and Swellendam": { title: "Swellendam and Caledon" },
        "Riversdale and Albertinia": { title: "Albertinia and Riversdale", detail: "The first fuel and food stops after Mossel Bay." },
        "Into Mossel Bay": { title: "Leaving Mossel Bay", detail: "The N2 runs past the town. From the centre and the Point, take the R102 out to it and head west." },
        "December traffic": { detail: "Mossel Bay, Hartenbos and the beaches fill up over the summer holidays. Allow extra time to get out to the N2." }
      }
    },
    "capetown-hermanus": {
      route: "R43 to Botrivier, then the N2 over Sir Lowry's Pass",
      summary: "A short trip with a choice: the faster N2 over the mountains, or the coastal R44 (Clarence Drive) via Kleinmond and Gordon's Bay.",
      items: {
        "Sir Lowry's Pass": { detail: "Strong summer winds and winter mist, and a steep way down." },
        "Coastal alternative (R44)": { detail: "Clarence Drive to Gordon's Bay is beautiful but slow and winding, with cyclists. Check it's open after storms." },
        "R43 turn-off at Botrivier": { title: "Onto the N2 at Botrivier", detail: "The R43 from Hermanus meets the N2 at Botrivier. Take the N2 for Cape Town." },
        "Weekend traffic into town": { title: "Weekend traffic out of town", detail: "Slow on whale-season weekends, especially on Sunday afternoons." }
      }
    },
    "capetown-stellenbosch": {
      route: "R304 to the N1, or R310/R44 to the N2",
      summary: "A short commute where timing and choosing the right way out make the difference.",
      before: [
        "No toll plazas.",
        "Avoid 7:00–9:00 inbound to Stellenbosch and 16:00–18:00 outbound.",
        "Pick your road by where you start: the R304 from the north side of town, the R310 or R44 from the south."
      ],
      items: {
        "Two main approaches": { title: "Two main ways out", detail: "The R304 to the N1 from the north side of town, or the R310 to the N2 from the south and the wine farms near Spier." },
        "Peak-hour queues": { detail: "Long queues on the roads out of Stellenbosch on weekday afternoons." }
      }
    },
    "ctairport-capetown": {
      route: "N2 from the city centre",
      summary: "A short drive, but this stretch of N2 has a safety reputation and traffic can make you late for a flight. Plan the route before you leave.",
      before: [
        "Set your navigation before you leave so you don't stop or hesitate on the N2.",
        "Avoid the outbound afternoon peak (about 15:30–18:30), or leave an extra hour for your flight.",
        "Keep doors locked and bags out of sight."
      ],
      items: {
        "Hospital Bend": { detail: "Where the M3 and N2 split near Groote Schuur. Get into the N2 lanes early and follow the airport signs." }
      }
    },
    "capetown-langebaan": {
      route: "R27 West Coast Road via Yzerfontein and Table View",
      summary: "A quick, scenic run down the R27 with long straights, strong wind and the West Coast National Park on the way.",
      before: [
        "No toll plazas.",
        "Fill up in Langebaan; there's little until Melkbosstrand.",
        "Flower season (around August and September) brings heavy weekend traffic around the park.",
        "Check West Coast National Park gate times if you're driving through it."
      ],
      items: {
        "Table View traffic": { detail: "The R27 through Table View and Milnerton has robots and heavy commuter traffic." },
        "Melkbosstrand": { detail: "First convenient fuel after the open road." }
      }
    },
    "capetown-durbanville": {
      route: "Koeberg Road (M58) to Durbanville, then the N1",
      summary: "Quiet country roads from the wine farms, including Loch Lynne on Koeberg Road, through Durbanville town, then a short run in on the N1.",
      before: [
        "No toll plazas.",
        "Agree on a designated driver if there's wine tasting or a function. Breath-test roadblocks are common on weekends.",
        "Leaving after dark? Take the farm roads slowly: they're unlit.",
        "Need fuel? Durbanville is the first place for it after the farms."
      ],
      items: {
        "Onto the N1": { title: "Into Cape Town", detail: "Stay on the N1 for the Foreshore, the Waterfront and the City Bowl." },
        "Century City and Plattekloof": { detail: "Queues build around the Plattekloof and Century City interchanges at peak times and on weekends near the malls." },
        "Turning off for Durbanville": { title: "Getting onto the N1", detail: "From Durbanville, take the R302 (Durban Road) or the M13 past Tyger Valley to the N1, then head for Cape Town." },
        "Durbanville town": { detail: "Fuel, shops and ATMs in town: the first stop after the farms." },
        "Koeberg Road (M58)": { detail: "Koeberg Road runs south past Loch Lynne and other farms to the circle in Durbanville town centre." },
        "Farm entrances": { title: "Leaving the farm", detail: "Farm gates open straight onto the road, sometimes on a bend. Look twice before you pull out." }
      }
    }
  } },

  { group: "7. Daily commutes", live: true, guides: {
    "soweto-joburg": {
      route: "Soweto Highway (M70) from the CBD, or the N1 Western Bypass from Sandton",
      summary: "Two different commutes: the Soweto Highway straight out of town from the CBD, or the N1 Western Bypass south from Sandton and the northern suburbs.",
      before: [
        "Leave before 15:30 or after 18:30 to miss the worst of the afternoon queues.",
        "Check for crashes on the N1 Western Bypass before you choose your route.",
        "No tolls on this route since e-tolls ended in April 2024.",
        "Rea Vaya buses run along the Soweto Highway if you'd rather not drive."
      ],
      items: {
        "Into the city": { title: "Out of the city", detail: "The Soweto Highway starts near Booysens, just south of the CBD. Plan which street you'll take out of town before you set off." },
        "N1 Western Bypass northbound": { title: "N1 Western Bypass southbound", detail: "Join the N1 south and stay in the middle lanes; the left lane slows at every on-ramp." },
        "Heavy morning queues": { title: "Heavy afternoon queues", detail: "The bypass is often stop-start from Randburg past Roodepoort on weekday afternoons. Allow extra time." },
        "Sandton exits": { title: "Joining from Sandton", detail: "The William Nicol and Rivonia on-ramps queue in the afternoon. Merge early and leave a gap; late lane changes cause many crashes here." }
      }
    },
    "eastrand-joburg": {
      route: "N3 or M2 to the George Bizos (Gillooly's) and Geldenhuys interchanges, then the N12 or R24",
      summary: "Most people heading home to the East Rand funnel through the George Bizos (Gillooly's) interchange in Bedfordview, one of the busiest interchanges in the country.",
      before: [
        "No tolls on these roads since e-tolls ended in April 2024.",
        "Check for crashes at Gillooly's before you leave; one incident backs up every approach.",
        "From Sandton, consider the N3 south; from the CBD, the R24 or the M2.",
        "The Gautrain from Sandton to Marlboro or Rhodesfield can beat peak traffic."
      ],
      items: {
        "N12 through Boksburg and Germiston": { title: "N12 through Germiston and Boksburg" },
        "R24 airport freeway": { detail: "Towards Kempton Park and OR Tambo, the R24 runs east through Edenvale. Watch for airport traffic merging and drivers looking for exits." },
        "Into the CBD on the R24": { title: "Out of the CBD on the R24", detail: "The R24 is city streets with robots through Kensington and Bruma, and becomes a freeway near Eastgate." },
        "N3 north for Sandton": { title: "N3 south from Sandton", detail: "From Sandton and Woodmead, take the N3 Eastern Bypass south from Buccleuch. Expect queues near Linksfield." },
        "M2 via Geldenhuys": { detail: "From the south of the CBD, the M2 runs east to the Geldenhuys interchange for the N3 and Germiston." }
      }
    },
    "westrand-sandton": {
      route: "N1 Western Bypass, or Malibongwe and Beyers Naude Drive",
      before: [
        "No tolls on this route since e-tolls ended in April 2024.",
        "Check the N1 Western Bypass for crashes before you choose a route.",
        "Leave before 15:30 or after 18:30 to miss the worst queues."
      ],
      items: {
        "Joining from Roodepoort": { title: "Off-ramps for Roodepoort", detail: "Most Roodepoort commuters leave the N1 at 14th Avenue or Christiaan de Wet. Expect the off-ramps to queue at peak." },
        "From Krugersdorp": { title: "To Krugersdorp", detail: "Beyers Naude Drive (M5) from Randburg links to the N14 near Muldersdrift, avoiding part of the bypass." },
        "Western Bypass crawl": { detail: "Often stop-start from William Nicol to Beyers Naude at peak. Keep a safe gap; rear-end crashes are common." },
        "Malibongwe and William Nicol exits": { title: "Joining at William Nicol or Malibongwe", detail: "William Nicol brings you to the N1 from Sandton via Bryanston. The on-ramps queue at peak." },
        "Rivonia exit": { title: "Rivonia on-ramp", detail: "Rivonia Road is the way onto the N1 from Sandton CBD and Sunninghill. The queue can start well before the ramp." }
      }
    },
    "centurion-ptacbd": {
      route: "N14 Ben Schoeman from Salvokop, or the R21 from the Fountains circle",
      summary: "A short commute where the queues build near Fountains, as city traffic squeezes onto the two main routes.",
      before: [
        "No tolls on these roads since e-tolls ended in April 2024.",
        "The Gautrain from Pretoria station to Centurion takes about 10 minutes and avoids the queue.",
        "Avoid 15:45–18:00 outbound if you can."
      ],
      items: {
        "N14 Ben Schoeman northbound": { title: "N14 Ben Schoeman southbound", detail: "The N14 starts in Salvokop, just south of the CBD, and runs past Groenkloof and Lyttelton to Brakfontein." },
        "R21 alternative": { detail: "Nelson Mandela Drive becomes the R21 at the Fountains circle, then runs past Monument Park towards Irene and the east." }
      }
    },
    "umlazi-dbncbd": {
      route: "M4 (Inkosi Albert Luthuli Highway) to the Reunion interchange, then the N2",
      summary: "The M4 is the direct route out of the CBD to the south; the N2 bypasses the city as the Outer Ring Road.",
      before: [
        "No tolls on this route.",
        "Leave before 15:30 to beat the main outbound rush.",
        "Check for N2 closures near Prospecton and Isipingo after heavy rain."
      ],
      items: {
        "Reunion interchange": { detail: "Where the M4 meets the N2 next to the old airport. Know which exit you need for Umlazi or Isipingo before you get there." }
      }
    },
    "pinetown-dbncbd": {
      items: {
        "Fields Hill (M13)": { detail: "If you're carrying on past Pinetown: the steep hill up to Kloof is known for serious truck crashes. Slow down and keep well back from heavy vehicles." },
        "Into town": { title: "Out of town", detail: "The M13 starts as King Dinuzulu Road; the N3 starts in the CBD. Expect robots and taxis until you're on the freeway." }
      }
    },
    "umhlanga-dbncbd": {
      summary: "The M4 coastal road is the most direct; the N2 can be quicker to Umhlanga Ridge and Gateway, but both queue at peak.",
      before: [
        "No tolls on this route.",
        "Leave the CBD before 15:30 if you can; Gateway and Umhlanga Rocks Drive fill up in the afternoon.",
        "Big events at Moses Mabhida Stadium slow the M4 near the stadium."
      ],
      items: {
        "Umhlanga Ridge and Gateway": { detail: "Very busy around the M41 and Umhlanga Rocks Drive at peak. Allow extra time for the last stretch after the highway." },
        "M4 coastal route": { detail: "The Ruth First Highway (M4) runs out of town past Moses Mabhida Stadium, then Virginia Airport and La Lucia." },
        "N2 alternative": { detail: "For Umhlanga Ridge, the N2 north can be quicker, but you first have to get past the heavy traffic at the EB Cloete interchange." },
        "Robots in the CBD": { detail: "Until you're on the M4 you're on one-way city streets. Watch for taxis and pedestrians, and keep valuables out of sight." }
      }
    },
    "pmb-durban": {
      route: "N3 via Pinetown, Hammarsdale and Cato Ridge",
      summary: "A fast but heavy commute on the busiest truck route in the country, with a bottleneck at the Durban end and one toll plaza.",
      before: [
        "Have a card or cash for the Mariannhill Toll Plaza, or ask the N3 Toll Concession about frequent-user discounts.",
        "Save the N3 Helpline: 0800 63 43 57.",
        "Leave before 15:30 or after 18:00 to miss the EB Cloete and Pinetown queues.",
        "Check @N3Route on X for crashes before you set off."
      ],
      items: {
        "Early-morning mist": { detail: "Mist settles in the valleys around Cato Ridge and Camperdown. Lights on, speed down, bigger gap." },
        "Long descents": { title: "Long hills", detail: "Steep sections past Harrison Flats and Hammarsdale. Trucks crawl up and brake hard on the way down; leave plenty of room." },
        "Mariannhill Toll Plaza": { detail: "Mainline plaza near Pinetown. Many commuters use the M13 up Fields Hill to avoid it and rejoin the N3 at Key Ridge." },
        "M13 split at Key Ridge": { title: "M13 to Key Ridge", detail: "From Pinetown the M13 climbs Fields Hill, runs through Kloof and Hillcrest, and joins the N3 near Assagay. It avoids the toll but it's slower." },
        "Durban end": { title: "Leaving Durban", detail: "Follow the N3 signs for Pietermaritzburg. If you're coming in on the N2, choose your lane well before EB Cloete." }
      }
    },
    "bellville-capetown": {
      route: "N1 outbound via Koeberg and Plattekloof",
      summary: "The N1 is the main route out to the northern suburbs, and outbound jams are common on weekday afternoons.",
      before: [
        "No tolls on this route.",
        "Leave before 15:30 or after 18:00 to miss the worst outbound queue.",
        "Voortrekker Road (R102) runs parallel but has many robots."
      ],
      items: {
        "Morning queue from Durban Road": { title: "Afternoon queue to Durban Road", detail: "Outbound traffic is often stop-start past Plattekloof to Durban Road. Keep a safe gap; rear-end crashes are common." },
        "N7 and Plattekloof merges": { title: "N7 and Plattekloof exits", detail: "Traffic leaves and joins at the N7 and Plattekloof Road. Stay out of the far-left lane unless you're getting off." },
        "Koeberg interchange": { detail: "The M5 and R27 connect here. Stay on the N1 for Bellville." },
        "City exits": { title: "Getting onto the N1", detail: "Join from Buitengracht near the Waterfront, or from Christiaan Barnard Street on the Foreshore." },
        "Afternoon reverse": { title: "When to leave town" }
      }
    },
    "southern-capetown": {
      route: "M3 (Philip Kgosana Drive, Edinburgh Drive and Blue Route)",
      summary: "The M3 is the main route out to Constantia and Tokai, but the traffic lights through Newlands and Bishopscourt slow everything at peak.",
      before: [
        "No tolls on this route.",
        "Leave before 15:30 or after 18:30 to miss the queue at the Newlands robots.",
        "Expect roadworks between Newlands and Wynberg during the City's M3 congestion project."
      ],
      items: {
        "Blue Route peak traffic": { detail: "Heavy outbound traffic towards Bergvliet and Tokai in the late afternoon. Keep a safe gap." },
        "Robots through Bishopscourt and Newlands": { title: "Robots through Newlands and Bishopscourt", detail: "The M3 stops being a freeway here, with several traffic lights on Union Avenue and Edinburgh Drive. Queues build at each one." },
        "Hospital Bend": { detail: "The M3 and N2 share the road past Groote Schuur, then split. Get into the M3 lanes early for the Southern Suburbs." },
        "Philip Kgosana Drive": { detail: "The old De Waal Drive takes you from the Gardens and the city centre along the mountain to Hospital Bend." }
      }
    },
    "khayelitsha-capetown": {
      route: "N2 outbound past the airport, or the M5 to the south",
      summary: "The N2 is the main route out of town but has a serious safety reputation near the airport; plan your route and stay on the highway.",
      before: [
        "No tolls on this route.",
        "Leave before 15:30 or after 18:30 to miss the heaviest outbound traffic.",
        "Keep doors locked and bags out of sight the whole way.",
        "Check whether MyCiTi's N2 Express bus is running if you'd rather not drive."
      ],
      items: {
        "Joining the N2": { title: "Leaving the N2", detail: "Mew Way and Spine Road connect the N2 to Khayelitsha. For Mitchells Plain, take the R300." },
        "Taxis and pedestrians": { detail: "People cross the N2 near Borcherds Quarry and Nyanga. Watch the shoulders, especially after dark." },
        "Hospital Bend": { detail: "The N2 and M3 split near Groote Schuur. Get into the N2 lanes early and follow the airport signs." },
        "M5 alternative": { detail: "For Mitchells Plain, the M5 runs south through the southern suburbs to Baden Powell Drive. Longer, but avoids the airport stretch." }
      }
    },
    "tableview-capetown": {
      route: "R27 (Marine Drive) through Milnerton, or the N1 to the M5",
      summary: "A short distance that takes long at peak: the R27 has robots all through Milnerton and Table View.",
      before: [
        "No tolls on this route.",
        "Leave before 15:30 or after 18:30 to miss the Marine Drive queue.",
        "MyCiTi buses run from the city to Table View in their own lanes and are often quicker at peak."
      ],
      items: {
        "Robots on the R27": { detail: "Traffic lights all the way through Milnerton and Table View. Queues build from mid-afternoon." },
        "M5 and N1 alternative": { title: "N1 and M5 alternative", detail: "The N1 to the Koeberg interchange, then the M5 to Milnerton, can be quicker when Marine Drive is jammed." },
        "Into town": { title: "Out of town", detail: "From the CBD and Waterfront, take the N1 to the R27 turn-off at Paarden Eiland, then follow Marine Drive." }
      }
    }
  } },

  { group: "8. New guides", live: true, newPages: true, guides: {
    "joburg-george": {
      route: "N9 via Uniondale, Willowmore and Graaff-Reinet to Colesberg, then the N1",
      summary: "Over the Outeniqua Mountains and across the Karoo on the quiet N9, then the N1 through the Free State. Best split over two days.",
      before: [
        "Have a card or cash ready for Verkeerdevlei, Vaal and Grasmere toll plazas. All three are on the N1 between Bloemfontein and Joburg; there are none before that.",
        "Think about splitting it over two days, with a night in Graaff-Reinet or Colesberg.",
        "Fill up in George, then at Graaff-Reinet and Colesberg. The other Karoo towns are small and far apart.",
        "In winter, check for snow on the N9 before you leave. It can close Lootsberg Pass."
      ],
      when: [
        "Leave George by 04:00 or 05:00, or split the drive over two days.",
        "Do the N9 in daylight: buck on the road, no lights and long gaps between towns.",
        TO_GAUTENG,
        "Joburg is slow on weekdays from 06:00 to 09:00 and 15:30 to 18:30. Time your arrival around it."
      ],
      items: {
        "Three N1 toll plazas": { detail: N1_TOLLS },
        "Kroonstad": { detail: "Main fuel stop between Bloemfontein and Joburg." },
        "Colesberg": { detail: "Fill up here before the N1 stretch to Bloemfontein. It's also the usual overnight stop." },
        "N9 turn-off": { title: "N9 to the N1", detail: "The N9 ends at the N1 just southwest of Colesberg. Take the N1 north towards Bloemfontein." },
        "Past Middelburg": { detail: "The N10 from Cradock joins before Middelburg and splits off again towards De Aar. Follow the N9 signs for Noupoort and Colesberg." },
        "Aberdeen to Willowmore": { title: "Willowmore to Aberdeen" },
        "Willowmore and Uniondale": { title: "Uniondale and Willowmore" },
        "Potjiesberg Pass": { detail: "Winding pass just before Uniondale. Take the bends slowly." },
        "Where the N9 meets the N12": { title: "Where the N9 leaves the N12", detail: "Just past the top of the Outeniqua Pass, turn right onto the N9 for Uniondale. Straight on, the N12 goes to Oudtshoorn." },
        "Outeniqua Pass": { detail: "Steep, winding climb out of George with trucks and frequent mist. Pull off only at the viewpoints." },
        "Going on from George": { title: "Coming from the coast", detail: "From Mossel Bay or Knysna, take the N2 to George first. Knysna's main road is slow in the holidays, so allow extra time." }
      }
    },
    "joburg-hazyview": {
      route: "R40 through White River to Mbombela, then the N4 and N12",
      summary: "The R40 through White River, then the N4 up out of the Lowveld and the N12 into Joburg.",
      before: [
        "Have a card or cash ready for two toll plazas: Machado and Middelburg.",
        "Planning a last game drive? Be out of the park in time to reach the N4 in daylight.",
        "Fill up in Hazyview, White River or Mbombela.",
        "Check the weather around Belfast. Thick mist is common, especially early and late in the day."
      ],
      when: [
        "Leave by mid-morning, so the R40 and the climb to eNtokozweni are in daylight.",
        "Reach the East Rand before 15:30 or after 18:30 on a weekday: the N12 into Joburg jams at peak.",
        "Sunday afternoons and the end of long weekends bring queues at the Machado and Middelburg toll plazas.",
        TO_GAUTENG
      ],
      items: {
        "N12 out of Joburg": { title: "N12 into Joburg", detail: "At eMalahleni (Witbank), leave the N4 for the N12. It runs past the East Rand into Joburg." },
        "Middelburg Toll Plaza": { detail: "Mainline plaza just past Middelburg." },
        "Two ways down": TWO_WAYS_UP,
        "Onto the R40": { title: "Onto the N4", detail: "Follow the R40 through White River to Mbombela, then take the N4 west." },
        "R40 to Hazyview": { title: "R40 to White River" },
        "Which Kruger gate?": { title: "Coming out of Kruger", detail: "From Paul Kruger Gate or Phabeni Gate, take the R536 west to Hazyview, then the R40 south." }
      }
    },
    "joburg-hoedspruit": {
      route: "R527 and the Abel Erasmus Pass to Mashishing, Dullstroom and Belfast, then the N4 and N12",
      summary: "Out of the bushveld and up the Abel Erasmus Pass, mountain roads through Mashishing and Dullstroom, then highveld freeway from Belfast.",
      before: [
        "Have a card or cash ready for the Middelburg toll plaza. Going to Pretoria, add Diamond Hill.",
        "Leave early enough to do the bushveld roads and the pass in daylight.",
        "Fill up in Hoedspruit; there's little fuel before Ohrigstad.",
        "Keep a warm layer in the car: Dullstroom is cold after the Lowveld."
      ],
      when: [
        "Leave by mid-morning, so you're over the pass and past Dullstroom before the afternoon mist and storms.",
        "Drive the R527 and R36 in daylight: animals, slow trucks and rough patches.",
        "Sunday afternoons and the end of long weekends are the slowest, on the N4 and into Joburg on the N12.",
        TO_GAUTENG
      ],
      items: {
        "N12 out of Joburg": { title: "N12 into Joburg", detail: "At eMalahleni (Witbank), leave the N4 for the N12. It runs past the East Rand into Joburg." },
        "Middelburg Toll Plaza": { detail: "On the N4 just past Middelburg. It's the only plaza on the way to Joburg." },
        "Off the N4 at Belfast": { title: "Onto the N4 at Belfast", detail: "The R540 from Dullstroom meets the N4 at Belfast (eMakhazeni). Take the N4 west for Middelburg." },
        "Watch your maps app": { detail: "It may send you down the R36 from Mashishing (Lydenburg) straight to the N4. Lodges in the area say to go through Dullstroom instead." },
        "R36 to Ohrigstad": { title: "R36 past Ohrigstad" },
        "Abel Erasmus Pass and the Strijdom Tunnel": { title: "Strijdom Tunnel and the Abel Erasmus Pass", detail: "A short tunnel, then a steep, winding climb out of the Lowveld. Lights on, be patient behind trucks, and watch for animals and stalls at the roadside." },
        "Onto the R527": { title: "Onto the R36", detail: "The R527 from Hoedspruit ends at the R36. Turn left for the Strijdom Tunnel and Ohrigstad." },
        "Wild animals and livestock": { detail: "Kudu, warthog and cattle cross the first stretch, most of all early in the morning. Slow down." }
      }
    },
    "joburg-sodwana": {
      route: "R22 to Hluhluwe, the N2 via Pongola and Piet Retief to Ermelo, then the N17",
      summary: "A slow rural road from the coast to Hluhluwe, the N2 through Pongola and timber country, then the N17 across the highveld.",
      before: [
        "Have a card or cash ready for five N17 toll plazas: Ermelo, Trichardt, Leandra, Dalpark and Gosforth.",
        "Leave after sunrise. You want the stretch to Hluhluwe in daylight: cattle, people and speed humps.",
        "Fill up in Hluhluwe, then at Pongola, Piet Retief or Ermelo.",
        "Check for roadworks on the N2 between Pongola and Ermelo before you go."
      ],
      when: [
        "Leave soon after sunrise, so the R22 is in daylight and you reach Joburg before dark.",
        "The N17 into Joburg is slow from 15:30 to 18:30 on weekdays, from Springs onwards.",
        TO_GAUTENG,
        "Mist is common on the N2 around Piet Retief and on the highveld, early in the morning."
      ],
      items: {
        "Gosforth Toll Plaza": { detail: "The last plaza, near Germiston." },
        "Dual carriageway ends at Springs": { title: "Dual carriageway starts at Springs", detail: "Until Springs the N17 has passing lanes instead. Wait for them; coal trucks are slow and hard to see past." },
        "Trichardt Toll Plaza": { detail: "Between Bethal and Trichardt." },
        "Ermelo Toll Plaza": { detail: "The first plaza, about 13 km past Ermelo." },
        "Ermelo and Piet Retief": { title: "Piet Retief and Ermelo", detail: "Piet Retief (eMkhondo) is a good stop after Pongola. Ermelo has plenty of fuel and food before the N17." },
        "Livestock and pedestrians": { detail: "Cattle, goats and people on the N2 before and after Mkuze, especially at dusk. Slow down near settlements." },
        "Off the N2 at Hluhluwe": { title: "Onto the N2 at Hluhluwe", detail: "Follow the R22 through Hluhluwe to the N2, then head north for Mkuze and Pongola." },
        "R22 to Mbazwana": { title: "R22 to Hluhluwe" },
        "Turn at Mbazwana": { title: "Onto the R22 at Mbazwana", detail: "Mbazwana is about 15 km from the park gate. Take the R22 south for Hluhluwe." },
        "After dark": { detail: "There are no lights and cattle sleep on the warm tar, so don't start this stretch before sunrise." }
      }
    },
    "joburg-eswatini": {
      route: "N17 via Chrissiesmeer, Ermelo and Bethal",
      summary: "The N17 the whole way: forest and lake country from the border to Ermelo, then five toll plazas on the way into Joburg.",
      before: [
        "Have a card or cash ready for five toll plazas: Ermelo, Trichardt, Leandra, Dalpark and Gosforth.",
        "At the border, have your passport, the car's registration papers, and a letter from the bank or owner if the car isn't fully yours.",
        "Plan to cross between 07:00 and 22:00. Some sources list it as open 24 hours, others don't, so check before a late trip.",
        "Fill up in Ermelo; there's little between the border and town."
      ],
      when: [
        "Cross the border in the morning, so you're past Ermelo and its trucks in daylight.",
        "Queues are longest coming back into South Africa on the last day of a long weekend, after Easter and in early January.",
        "Mist is common between the border and Ermelo, mostly early in the morning.",
        "The N17 into Joburg is slow from 15:30 to 18:30 on weekdays, from Springs onwards."
      ],
      items: {
        "Gosforth Toll Plaza": { detail: "The last plaza, near Germiston." },
        "Dual carriageway ends at Springs": { title: "Dual carriageway starts at Springs", detail: "Until Springs the N17 has passing lanes instead. Wait for them; coal trucks are slow and hard to see past." },
        "Trichardt Toll Plaza": { detail: "Between Bethal and Trichardt." },
        "Ermelo Toll Plaza": { detail: "The first plaza, about 13 km past Ermelo." },
        "Through Ermelo": { detail: "The N17 goes through town and shares a short stretch with the N11. Follow the N17 signs for Bethal." },
        "Fill up in Ermelo": { detail: "The first big town after the border, with fuel, food and cash." },
        "Timber trucks and livestock": { detail: "Slow trucks from the plantations and cattle near the villages after the border. Take care at dusk." },
        "Border queues": { detail: "Longest on the last day of a long weekend, after Easter and in early January. Go early in the day if you can." },
        "On to Mbabane": { title: "Coming from Mbabane", detail: "The MR3 brings you to the border. The Eswatini side is called Ngwenya." }
      }
    },
    "joburg-upington": {
      route: "N14 via Kathu, Kuruman, Vryburg and Ventersdorp",
      summary: "The N14 all the way east, with no tolls: the edge of the Kalahari to Vryburg, then maize country to Krugersdorp.",
      before: [
        "No toll plazas on the N14.",
        "Fill up in Upington, then at Kathu or Kuruman and in Vryburg.",
        "Carry water. Summer afternoons near Upington are often over 35 degrees.",
        "Check your tyres, including the spare. Help is far away on the first stretch."
      ],
      when: [
        "Leave Upington at first light: it's cooler, and you have the whole day to reach Joburg.",
        "Avoid the road between Upington and Kathu at dusk and at night, when kudu are about.",
        "The West Rand is slow on weekdays from 15:30 to 18:30, so aim to arrive before or after that.",
        TO_GAUTENG
      ],
      items: {
        "Out of Joburg": { title: "Into Joburg", detail: "The N14 comes in through Tarlton to Krugersdorp. It's slow through the West Rand at weekday peaks." },
        "Small towns": { detail: "The road runs through or past Delareyville and Sannieshof. Slow down for the town limits and speed humps." },
        "Through Vryburg": { detail: "The N14 crosses the N18 in the middle of town. Follow the N14 signs for Delareyville." },
        "Vryburg, Kuruman and Kathu": { title: "Kathu, Kuruman and Vryburg", detail: "The three main stops for fuel, food and a bed. Kuruman is roughly a third of the way." },
        "Kudu at dusk": { detail: "Buck jump out from the bush along this road, most of all at sunset and at night. Start in daylight." },
        "Going further": { title: "Coming from further west", detail: "The N14 from Springbok, Augrabies Falls and Kakamas and the R360 from the Kgalagadi park both come into Upington. Rest here before you carry on." }
      }
    },
    "durban-mthatha": {
      route: "N2 via Kokstad, Harding and Port Shepstone",
      summary: "The N2 through the former Transkei to Kokstad, over the hills past Harding, then up the South Coast.",
      before: [
        "Drive in daylight only; livestock on the road is the biggest danger.",
        "Have a card or cash for the Oribi Toll Plaza near Port Shepstone. It's the only toll on this route.",
        "Fill up at Mthatha or Kokstad.",
        "Check for roadworks before you go: work around KwaBhaca (Mount Frere) can bring stop-go delays and short closures."
      ],
      when: [
        "Leave after sunrise and drive in daylight only: livestock, potholes and few streetlights until Kokstad.",
        "Get out of Mthatha early, especially at month-end and on Fridays.",
        "Avoid Amanzimtoti at weekday peaks, roughly 06:30 to 08:30 and 15:30 to 18:00.",
        "Heading back towards KZN and Gauteng, the road is busiest in early January and after Easter."
      ],
      items: {
        "Single-carriageway sections": { detail: "The N2 is narrow in places before Scottburgh. Overtake only on the passing lanes." },
        "Oribi Toll Plaza": { detail: "Near Port Shepstone, where the N2 comes back to the coast." },
        "N2 inland": { title: "N2 up the coast", detail: "At Port Shepstone, follow the N2 signs for Durban. The R61 goes the other way, to Margate." },
        "Kokstad": { detail: "The N2 goes around the town, with fuel and food just off it. A good stop as you leave the Eastern Cape." },
        "Brook's Nek": { detail: "Steep pass just before Kokstad with slow trucks. Be patient on the climb." }
      }
    },
    "capetown-eastlondon": {
      route: "N2 via Qonce and Makhanda to Gqeberha, then the Garden Route",
      summary: "The N2 through the Eastern Cape, then the whole Garden Route and the Overberg to Cape Town. Plan it as two days.",
      before: [
        "Split it over two days. Storms River, Plettenberg Bay or Knysna is roughly halfway.",
        "Have a card or cash for the Tsitsikamma Toll Plaza near Nature's Valley. It's the only toll on this route.",
        "Do the stretch to Gqeberha in daylight: livestock and trucks on single carriageway.",
        "Plan your arrival: the N2 through Somerset West is slow at peak times."
      ],
      when: [
        "Leave East London at first light and stop for the night in the Tsitsikamma or Knysna.",
        CT_PEAK,
        SIRLOWRY,
        "Traffic back to Cape Town is busiest in the first half of January and at the end of long weekends."
      ],
      items: {
        "Sir Lowry's Pass wind and fog": { detail: "Strong southeasterly gusts in summer and mist in winter. It's a steep way down, so use a lower gear, especially towing." },
        "Swellendam and Riversdale": { title: "Riversdale and Swellendam", detail: "Good fuel and food stops after Mossel Bay." },
        "Kaaimans Pass": { detail: "Winding section between Wilderness and George, with roadworks in the area. Slow down on the bends." },
        "Tsitsikamma Toll Plaza": { detail: "Near Nature's Valley, after the Bloukrans Bridge." },
        "Gqeberha": { detail: "The biggest stop before George. Fill up before you carry on." },
        "Single carriageway with trucks": { detail: "One lane each way for most of the way until the Addo turn-off. Overtake only with a clear view." },
        "R72 coast road": { detail: "The R72 via Port Alfred and Alexandria is a little shorter and quieter. Fill up in East London; there's little before Port Alfred." },
        "Traffic lights in Qonce": { detail: "Freeway and dual carriageway out of East London, then several sets of robots through Qonce (King William's Town)." }
      }
    },
    "capetown-springbok": {
      route: "N7 via Vanrhynsdorp, Clanwilliam and Malmesbury",
      summary: "The N7 south all the way: wide open Namaqualand, the Olifants River valley, then Swartland wheat fields into Cape Town.",
      before: [
        "No toll plazas on the N7.",
        "Fill up in Springbok. The towns before Vanrhynsdorp are small and far apart.",
        "Carry water, and check your tyres and spare before you leave.",
        "In flower season (around August and September), expect slow traffic and people parked on the verge."
      ],
      when: [
        "Leave by mid-morning so you reach Cape Town in daylight.",
        "Avoid the N7 into Cape Town from 06:00 to 09:00 on weekdays, and the N1 out of town from 15:30.",
        "Summer afternoons in Namaqualand are very hot. Start early.",
        "Traffic towards Cape Town is busiest on Sunday afternoons and at the end of school holidays."
      ],
      items: {
        "Freeway ends after Malmesbury": { title: "Freeway starts at Malmesbury", detail: "Until there it's mostly single carriageway with trucks. Wait for the passing lanes." },
        "Piekenierskloof Pass": { detail: "Long, winding pass between Citrusdal and Piketberg, with slow trucks. Roadworks here can bring stop-go delays." },
        "Citrusdal and Clanwilliam": { title: "Clanwilliam and Citrusdal", detail: "Fuel, padstals and food just off the N7. Good places for a last break." },
        "No shoulder": { detail: "The N7 has no tarred shoulder for long stretches until around Klawer. Keep left without dropping a wheel off the edge." },
        "Vanrhynsdorp": { detail: "Roughly halfway, and the first bigger stop after Springbok." },
        "Long, empty stretches": { detail: "More than 250 km with only Kamieskroon, Garies and Bitterfontein on the way. Fatigue is the main risk, so stop and stretch." },
        "Animals and no lights": { detail: "Buck and livestock cross at night and there's little signal. Start in daylight." },
        "On to Namibia": { title: "Coming from Namibia", detail: "Springbok is about 120 km from the Vioolsdrif border. Fill up and rest here before the long stretch south." }
      }
    },
    "bloem-capetown": {
      route: "N1 via Worcester, Beaufort West and Colesberg",
      summary: "The N1 across the whole Karoo, with one toll at the start. Doable in a long day with two drivers, easier over two.",
      before: [
        "Have a card or cash ready for the Huguenot Tunnel. It's the only toll on this route.",
        "Beaufort West is just under halfway, and the usual overnight stop.",
        "Refuel when you're at half a tank. Karoo towns are far apart.",
        "Pack water, snacks and a warm layer, and check all your tyres."
      ],
      when: [
        "Leave Cape Town by 05:00, or split the drive with a night in Beaufort West.",
        "Plan to do the Karoo in daylight. At night there are long dark stretches, animals on the road and tired truck drivers.",
        "The N1 out of Cape Town jams on weekday afternoons from about 15:30.",
        "The N1 north is busiest from 2 to 10 January and at the end of school holidays."
      ],
      items: {
        "Leaving Bloemfontein": { title: "Into Bloemfontein", detail: "The N1 skirts the city to the west. Take the right exit for your suburb." },
        "Small Free State towns": { detail: "Springfontein, Trompsburg and Edenburg have fuel, but fill up before your tank runs low." },
        "Colesberg": { detail: "Popular fuel and overnight stop, about 35 km before you cross the Orange River." },
        "Empty Karoo stretches": { detail: "Long gaps between Three Sisters, Richmond and Hanover. Stop before you get tired, not after." },
        "Three Sisters junction": { detail: "About 75 km after Beaufort West, the N12 to Kimberley splits off. Stay on the N1 for Colesberg." },
        "Beaufort West to Laingsburg": { title: "Laingsburg to Beaufort West" },
        "Hex River Pass": { detail: "Long, steep climb out of the Hex River Valley after De Doorns. Expect slow trucks on the way up, and be patient behind them." },
        "Robots in Worcester": { detail: "The N1 has traffic lights at Worcester. The freeway ends before it, so slow down in time." },
        "Huguenot Tunnel": { detail: "Tolled tunnel just past Paarl. The free Du Toitskloof Pass (R101) goes over the mountain instead but is slower and steep." },
        "Cape Town end": { title: "Leaving Cape Town", detail: "The N1 out past Bellville to Paarl jams on weekday afternoons from about 15:30. An early start misses it." }
      }
    },
    "richardsbay-hluhluwe": {
      route: "R618 from Nyalazi Gate to Mtubatuba, then the N2 south",
      summary: "A rural road from the park's Nyalazi Gate to Mtubatuba, then a short run down the N2 through timber country. No tolls.",
      before: [
        "Be out of the gate before closing time. It's strictly enforced.",
        "Fill up in Mtubatuba if you're low. In the park, fuel is sold only at Hilltop Camp.",
        "Leave with daylight to spare: people, cattle and game use the R618.",
        "Check Mtubatuba on the traffic news before you go. Protests have closed the N2 there before."
      ],
      when: [
        "Gate closing times are strictly enforced. Start back from the far side of the park well before closing.",
        "Drive the R618 and N2 in daylight. People, cattle and wild animals use the road, and there's little lighting.",
        "December and Easter: the N2 south is busiest at the end of the holidays and on Sunday afternoons."
      ],
      items: {
        "Onto the N2 north": { title: "Into Richards Bay", detail: "Turn off the N2 at the signs for Richards Bay. Empangeni is on the other side of the N2." },
        "Single carriageway from the R34": { title: "Single carriageway to the R34", detail: "The N2 is one lane each way until the R34. There have been deadly head-on crashes between Mtubatuba and KwaMbonambi, so don't overtake on rises or near junctions." },
        "R618 west at Mtubatuba": { title: "Onto the N2 at Mtubatuba", detail: "From Nyalazi Gate, take the R618 east for about 26 km to the N2, then head south for Richards Bay." },
        "Last town for fuel": { title: "First town for fuel", detail: "Mtubatuba is the first town with fuel and shops after Nyalazi Gate." },
        "Staying at Hilltop Camp?": { title: "Coming from Hilltop Camp?", detail: "Memorial Gate is closer. It brings you to the N2 at Hluhluwe, further north. It's a longer drive, but with less of it at park speed." }
      }
    }
  } }
  ];

  const routes = Object.fromEntries(window.HKR_ROUTES.map(r => [r.id, r]));
  for (const g of RETURNS) for (const [id, { items = {}, fixes = {}, ...back }] of Object.entries(g.guides)) {
    const r = routes[id];
    if (!r || r.back) throw new Error("Return wording: " + (r ? "two versions for " : "no guide called ") + id);
    const all = r.legs.flatMap(l => l.items);
    const find = title => {
      const hits = all.filter(it => it.title === title);
      if (hits.length !== 1) throw new Error(`Return wording for ${id}: ${hits.length} items called "${title}"`);
      return hits[0];
    };
    for (const [title, words] of Object.entries(items)) { const it = find(title); if (g.live) it.back = words; }
    for (const [title, words] of Object.entries(fixes)) { const it = find(title); if (g.live) Object.assign(it, words); }
    if (g.live) r.back = back;
    if (g.newPages) r.newPages = true;   // Google hasn't listed these before, so build-guides.js gives the return page its own description
  }
  window.HKR_RETURN_GROUPS = RETURNS.map(g => ({ group: g.group, live: g.live, guides: Object.keys(g.guides) }));
})();

/* Toll fees for a normal car (Class 1), from SANRAL's tariff list that took effect on 1 March 2026.
   Tolls usually go up every March: update FEES and TOTALS then (nra.co.za publishes the new list in February). */
window.HKR_TOLL_NOTE = "Toll fees are for a normal car (Class 1), from 1 March 2026. They usually go up every March.";
(function () {
  const FEES = {
    "Gosforth Toll Plaza": 17, "Dalpark Toll Plaza": 15.5, "Leandra Toll Plaza": 50.5, "Trichardt Toll Plaza": 25, "Ermelo Toll Plaza": 45,
    "Mariannhill Toll Plaza": 16.5, "Mooi Toll Plaza": 70, "Tugela Toll Plaza": 100, "Wilge Toll Plaza": 94, "De Hoek Toll Plaza": 67,
    "Grasmere Toll Plaza": 27.5, "Vaal Toll Plaza": 91.5, "Verkeerdevlei Toll Plaza": 78.5, "Huguenot Tunnel": 54.5,
    "Pumulani Toll Plaza": 16.5, "Carousel Toll Plaza": 75, "Kranskop Toll Plaza": 61.5, "Nyl Toll Plaza": 79.5,
    "Diamond Hill Toll Plaza": 51, "Middelburg Toll Plaza": 84, "Machado Toll Plaza": 126, "Nkomazi Toll Plaza": 95,
    "King Shaka ramp toll": 8.5, "oThongathi Toll Plaza": 15.5, "Mvoti Toll Plaza": 18.5, "Mtunzini Toll Plaza": 63.5,
    "Oribi Toll Plaza": 41, "Tsitsikamma Toll Plaza": 73, "Ladysmith (N11) ramp toll": 30, "Capricorn Toll Plaza": 63.5, "Baobab Toll Plaza": 61.5
  };
  const TEXT = { // \u00a0 keeps a name and its price on one line when the label wraps on a small phone
    "Three N1 toll plazas": "R197.50 for all three",
    "Ramp tolls near Port Shepstone": "Oribi\u00a0R41.00 · Umtentweni\u00a0R17.50 · Izotsha\u00a0R12.50",
    "South Coast toll road": "Oribi\u00a0R41.00 · Umtentweni\u00a0R17.50 · Izotsha\u00a0R12.50"
  };
  /* What a car pays driving the whole guide one way. Left out where it depends on the exit you use. */
  const TOTALS = {
    "durban-joburg": 347.5, "joburg-capetown": 252, "joburg-bloem": 197.5, "pretoria-polokwane": 232.5, "pretoria-kruger": 356,
    "joburg-panorama": 84, "joburg-gqeberha": 197.5, "durban-drakensberg": 86.5, "durban-ballito": 15.5, "durban-eastlondon": 41,
    "capetown-gqeberha": 73, "pmb-durban": 16.5, "dundee-durban": 116.5, "durban-stlucia": 97.5, "joburg-eastlondon": 197.5,
    "bloem-durban": 265, "joburg-mbombela": 210, "joburg-clarens": 67,
    "joburg-beitbridge": 357.5, "joburg-mthatha": 331, "durban-richardsbay": 97.5, "joburg-lebombo": 305, "durban-underberg": 16.5,
    "umhlanga-ballito": 15.5, "joburg-ballito": 363, "joburg-jbay": 197.5, "durban-coffeebay": 41,
    "joburg-george": 197.5, "joburg-hazyview": 210, "joburg-hoedspruit": 84, "joburg-sodwana": 153, "joburg-eswatini": 153,
    "durban-mthatha": 41, "capetown-eastlondon": 73, "bloem-capetown": 54.5
  };
  const rand = n => "R" + n.toFixed(2);
  for (const r of window.HKR_ROUTES) {
    for (const l of r.legs) for (const it of l.items) {
      if (it.kind !== "toll") continue;
      if (FEES[it.title] != null) it.fee = rand(FEES[it.title]);
      else if (TEXT[it.title]) it.fee = TEXT[it.title];
    }
    if (TOTALS[r.id] != null) r.tollTotal = rand(TOTALS[r.id]);
  }
})();

/* Toll fee pages (tolls/<slug>), the guides that use each highway, and the link text guides show. */
window.HKR_TOLL_PAGES = {
  "n3-toll-fees-johannesburg-to-durban": { label: "Every N3 toll gate and fee, Johannesburg to Durban",
    guides: ["durban-joburg", "joburg-ballito", "joburg-southcoast", "joburg-mthatha", "bloem-durban", "dundee-durban", "durban-drakensberg", "joburg-clarens"] },
  "n1-toll-fees-johannesburg-to-cape-town": { label: "Every N1 toll gate and fee, Johannesburg to Cape Town",
    guides: ["joburg-capetown", "joburg-bloem", "joburg-gqeberha", "joburg-jbay", "joburg-eastlondon", "joburg-george", "bloem-capetown"] },
  "n1-toll-fees-pretoria-to-polokwane-and-beitbridge": { label: "Every N1 North toll gate and fee, Pretoria to Beitbridge",
    guides: ["pretoria-polokwane", "joburg-beitbridge"] },
  "n4-toll-fees-pretoria-to-mbombela-and-kruger": { label: "Every N4 toll gate and fee, Pretoria to Kruger",
    guides: ["pretoria-kruger", "joburg-mbombela", "joburg-lebombo", "joburg-panorama", "joburg-hazyview", "joburg-hoedspruit"] }
};
