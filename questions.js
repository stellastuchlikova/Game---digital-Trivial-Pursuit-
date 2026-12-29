// Schválená databáze Synapse: 600 otázek, 100 na oblast.
const QUESTION_BANK = {
  "Biologie": [
    [
      "Jaká organela obsahuje většinu genetické informace eukaryotické buňky?",
      [
        "Golgiho aparát",
        "Lysozom",
        "Endoplazmatické retikulum",
        "Buněčné jádro"
      ],
      3
    ],
    [
      "Která organela je hlavním místem tvorby bílkovin?",
      [
        "Golgiho aparát",
        "Mitochondrie",
        "Ribozom",
        "Lysozom"
      ],
      2
    ],
    [
      "Jak se nazývá organela, v níž probíhá fotosyntéza?",
      [
        "Vakuola",
        "Chloroplast",
        "Lysozom",
        "Mitochondrie"
      ],
      1
    ],
    [
      "Která organela produkuje většinu ATP při aerobním dýchání?",
      [
        "Ribozom",
        "Golgiho aparát",
        "Mitochondrie",
        "Chloroplast"
      ],
      2
    ],
    [
      "Která buněčná struktura reguluje průchod látek mezi buňkou a okolím?",
      [
        "Buněčná stěna",
        "Buněčná membrána",
        "Jaderná membrána",
        "Cytoskelet"
      ],
      1
    ],
    [
      "Jak se nazývá tekutá složka cytoplazmy?",
      [
        "Mezibuněčná hmota",
        "Cytosol",
        "Nukleoplazma",
        "Buněčná míza"
      ],
      1
    ],
    [
      "Jaká látka tvoří hlavní složku buněčné stěny rostlin?",
      [
        "Škrob",
        "Celulóza",
        "Chitin",
        "Glykogen"
      ],
      1
    ],
    [
      "Jak se nazývají buňky bez membránou ohraničeného jádra?",
      [
        "Prokaryotické",
        "Mnohojaderné",
        "Eukaryotické",
        "Diploidní"
      ],
      0
    ],
    [
      "Který typ dělení zachovává počet chromozomů v dceřiných buňkách?",
      [
        "Mitóza",
        "Endocytóza",
        "Apoptóza",
        "Meióza"
      ],
      0
    ],
    [
      "Který typ dělení snižuje počet chromozomových sad na polovinu?",
      [
        "Mitóza",
        "Pučení",
        "Meióza",
        "Binární dělení"
      ],
      2
    ],
    [
      "Jaký je úplný název zkratky DNA?",
      [
        "Deoxyribózový nukleotid",
        "Ribonukleová kyselina",
        "Adenosintrifosfát",
        "Deoxyribonukleová kyselina"
      ],
      3
    ],
    [
      "Která dusíkatá báze se v DNA páruje s adeninem?",
      [
        "Uracil",
        "Cytosin",
        "Guanin",
        "Thymin"
      ],
      3
    ],
    [
      "Která báze je v RNA místo thyminu?",
      [
        "Guanin",
        "Adenin",
        "Cytosin",
        "Uracil"
      ],
      3
    ],
    [
      "Jak se nazývá základní jednotka dědičnosti?",
      [
        "Gen",
        "Centromera",
        "Nukleotid",
        "Chromatida"
      ],
      0
    ],
    [
      "Jak nazýváme alternativní variantu téhož genu?",
      [
        "Chromatida",
        "Nukleotid",
        "Promotor",
        "Alela"
      ],
      3
    ],
    [
      "Jak se nazývá soubor pozorovatelných znaků organismu?",
      [
        "Genotyp",
        "Karyotyp",
        "Fenotyp",
        "Genom"
      ],
      2
    ],
    [
      "Jak se nazývá genetická výbava jedince?",
      [
        "Fenotyp",
        "Genotyp",
        "Karyotyp",
        "Proteom"
      ],
      1
    ],
    [
      "Kolik chromozomů má běžná diploidní tělní buňka člověka?",
      [
        "46",
        "44",
        "23",
        "48"
      ],
      0
    ],
    [
      "Jak se nazývá trvalá změna sekvence DNA?",
      [
        "Mutace",
        "Translace",
        "Replikace",
        "Transkripce"
      ],
      0
    ],
    [
      "Kdo formuloval základní zákony dědičnosti na základě pokusů s hrachem?",
      [
        "Charles Darwin",
        "Louis Pasteur",
        "Gregor Johann Mendel",
        "Thomas Hunt Morgan"
      ],
      2
    ],
    [
      "Která srdeční dutina pumpuje okysličenou krev přímo do aorty?",
      [
        "Pravá komora",
        "Pravá síň",
        "Levá komora",
        "Levá síň"
      ],
      2
    ],
    [
      "Jak se nazývají cévy vedoucí krev směrem k srdci?",
      [
        "Vlásečnice",
        "Mízovody",
        "Žíly",
        "Tepny"
      ],
      2
    ],
    [
      "Která krevní bílkovina přenáší kyslík?",
      [
        "Fibrinogen",
        "Globulin",
        "Albumin",
        "Hemoglobin"
      ],
      3
    ],
    [
      "Které krevní elementy se podílejí především na srážení krve?",
      [
        "Bílé krvinky",
        "Krevní destičky",
        "Červené krvinky",
        "Krevní plazma"
      ],
      1
    ],
    [
      "Jak se nazývají nejmenší cévy umožňující výměnu látek s tkáněmi?",
      [
        "Tepny",
        "Žíly",
        "Vlásečnice",
        "Mízní cévy"
      ],
      2
    ],
    [
      "Kde v plicích probíhá výměna kyslíku a oxidu uhličitého?",
      [
        "Plicní sklípky",
        "Hrtan",
        "Průdušky",
        "Průdušnice"
      ],
      0
    ],
    [
      "Který sval odděluje hrudní a břišní dutinu?",
      [
        "Bránice",
        "Šikmý břišní sval",
        "Přímý břišní sval",
        "Mezižeberní sval"
      ],
      0
    ],
    [
      "Který orgán vytváří žluč?",
      [
        "Játra",
        "Žlučník",
        "Žaludek",
        "Slinivka břišní"
      ],
      0
    ],
    [
      "Ve které části trávicí soustavy se vstřebává většina živin?",
      [
        "Jícen",
        "Žaludek",
        "Tlusté střevo",
        "Tenké střevo"
      ],
      3
    ],
    [
      "Jaká kyselina je běžnou součástí žaludeční šťávy?",
      [
        "Kyselina mléčná",
        "Kyselina chlorovodíková",
        "Kyselina uhličitá",
        "Kyselina octová"
      ],
      1
    ],
    [
      "Jak se nazývá základní stavební a funkční jednotka ledviny?",
      [
        "Neuron",
        "Hepatocyt",
        "Nefron",
        "Alveolus"
      ],
      2
    ],
    [
      "Který orgán shromažďuje moč před jejím vyloučením?",
      [
        "Močová trubice",
        "Ledvinná pánvička",
        "Močový měchýř",
        "Močovod"
      ],
      2
    ],
    [
      "Který enzym ve slinách zahajuje štěpení škrobu?",
      [
        "Lipáza",
        "Amyláza",
        "Pepsin",
        "Trypsin"
      ],
      1
    ],
    [
      "Jak se nazývá vlnovitý pohyb střev a jícnu?",
      [
        "Peristaltika",
        "Segmentace",
        "Difuze",
        "Filtrace"
      ],
      0
    ],
    [
      "Jak se nazývá tkáň uvnitř kostí, kde vzniká většina krevních buněk?",
      [
        "Žlutá kostní dřeň",
        "Kloubní chrupavka",
        "Červená kostní dřeň",
        "Okostice"
      ],
      2
    ],
    [
      "Jak se nazývá spojení kostí umožňující jejich vzájemný pohyb?",
      [
        "Kostní šev",
        "Kloub",
        "Meziobratlová ploténka",
        "Kostní srůst"
      ],
      1
    ],
    [
      "Který typ tkáně tvoří stěny většiny dutých vnitřních orgánů?",
      [
        "Elastické vazivo",
        "Kosterní svalovina",
        "Srdeční svalovina",
        "Hladká svalovina"
      ],
      3
    ],
    [
      "Která část krve je její tekutou složkou?",
      [
        "Mezibuněčná tekutina",
        "Krevní destičky",
        "Krevní plazma",
        "Lymfa"
      ],
      2
    ],
    [
      "Který orgán skladuje a zahušťuje žluč?",
      [
        "Žlučník",
        "Játra",
        "Slezina",
        "Slinivka břišní"
      ],
      0
    ],
    [
      "Jak se nazývá největší tepna lidského těla?",
      [
        "Podklíčková tepna",
        "Plicnice",
        "Aorta",
        "Krkavice"
      ],
      2
    ],
    [
      "Jak se nazývá základní stavební a funkční jednotka nervové soustavy?",
      [
        "Erytrocyt",
        "Osteocyt",
        "Neuron",
        "Myocyt"
      ],
      2
    ],
    [
      "Jak se nazývá místo přenosu signálu mezi dvěma neurony?",
      [
        "Buněčné tělo",
        "Synapse",
        "Myelinová pochva",
        "Dendrit"
      ],
      1
    ],
    [
      "Která část mozku je důležitá pro koordinaci pohybů a rovnováhu?",
      [
        "Prodloužená mícha",
        "Mezimozek",
        "Hypotalamus",
        "Mozeček"
      ],
      3
    ],
    [
      "Jak se nazývá automatická stereotypní reakce na podnět?",
      [
        "Vědomé rozhodnutí",
        "Návyk",
        "Reflex",
        "Instinkt"
      ],
      2
    ],
    [
      "Která část oka reguluje velikost zornice?",
      [
        "Rohovka",
        "Sítnice",
        "Čočka",
        "Duhovka"
      ],
      3
    ],
    [
      "Jak se nazývá světločivná vrstva oka?",
      [
        "Sítnice",
        "Rohovka",
        "Cévnatka",
        "Bělima"
      ],
      0
    ],
    [
      "Která žláza produkuje hormony regulující hladinu vápníku prostřednictvím parathormonu?",
      [
        "Nadledviny",
        "Příštítná tělíska",
        "Štítná žláza",
        "Hypofýza"
      ],
      1
    ],
    [
      "Který hormon snižuje hladinu glukózy v krvi?",
      [
        "Inzulin",
        "Adrenalin",
        "Glukagon",
        "Kortizol"
      ],
      0
    ],
    [
      "Který hormon vyplavovaný dření nadledvin připravuje tělo na rychlou stresovou reakci?",
      [
        "Inzulin",
        "Aldosteron",
        "Melatonin",
        "Adrenalin"
      ],
      3
    ],
    [
      "Který hormon epifýzy pomáhá regulovat cyklus spánku a bdění?",
      [
        "Tyroxin",
        "Kortizol",
        "Melatonin",
        "Serotonin"
      ],
      2
    ],
    [
      "Jak se nazývají krevní buňky zajišťující imunitní obranu?",
      [
        "Leukocyty",
        "Trombocyty",
        "Erytrocyty",
        "Retikulocyty"
      ],
      0
    ],
    [
      "Jak se nazývají specifické bílkoviny, které rozpoznávají antigeny?",
      [
        "Protilátky",
        "Antigeny",
        "Hormony",
        "Srážecí faktory"
      ],
      0
    ],
    [
      "Jak se nazývá proces, při němž imunitní buňka pohlcuje cizí částice?",
      [
        "Fagocytóza",
        "Apoptóza",
        "Pinocytóza",
        "Exocytóza"
      ],
      0
    ],
    [
      "Které mikroorganismy jsou primárním cílem antibiotik?",
      [
        "Prvoci",
        "Bakterie",
        "Mikroskopické houby",
        "Viry"
      ],
      1
    ],
    [
      "Jak se nazývá kompletní virová částice schopná přenášet infekci?",
      [
        "Viroid",
        "Prion",
        "Plazmid",
        "Virion"
      ],
      3
    ],
    [
      "Jaký polysacharid je typickou součástí buněčných stěn hub?",
      [
        "Chitin",
        "Celulóza",
        "Škrob",
        "Glykogen"
      ],
      0
    ],
    [
      "Do které skupiny organismů patří kvasinky?",
      [
        "Řasy",
        "Houby",
        "Prvoci",
        "Bakterie"
      ],
      1
    ],
    [
      "Který jednobuněčný eukaryotický organismus se pohybuje pomocí panožek?",
      [
        "Měňavka",
        "Bičivka",
        "Krásnoočko",
        "Trepka"
      ],
      0
    ],
    [
      "Jak se nazývá získávání specifické imunity podáním vakcíny?",
      [
        "Dezinfekce",
        "Antibiotická léčba",
        "Pasivní imunizace sérem",
        "Očkování"
      ],
      3
    ],
    [
      "Jak se nazývá cizorodý znak či látka rozpoznávaná specifickou imunitou?",
      [
        "Protilátka",
        "Antigen",
        "Neurotransmiter",
        "Enzym"
      ],
      1
    ],
    [
      "Která část rostliny zpravidla přijímá vodu z půdy?",
      [
        "List",
        "Stonek",
        "Kořen",
        "Květ"
      ],
      2
    ],
    [
      "Jak se nazývá zelené barvivo účastnící se fotosyntézy?",
      [
        "Karoten",
        "Antokyan",
        "Chlorofyl",
        "Xantofyl"
      ],
      2
    ],
    [
      "Který plyn rostliny spotřebovávají při fotosyntéze?",
      [
        "Vodík",
        "Oxid uhličitý",
        "Kyslík",
        "Dusík"
      ],
      1
    ],
    [
      "Jak se nazývá přenos pylu na bliznu krytosemenné rostliny?",
      [
        "Klíčení",
        "Opylení",
        "Oplození",
        "Rozmnožování výtrusy"
      ],
      1
    ],
    [
      "Jak se nazývá samčí rozmnožovací orgán květu?",
      [
        "Semeník",
        "Kalich",
        "Tyčinka",
        "Pestík"
      ],
      2
    ],
    [
      "Jak se nazývá samičí orgán květu tvořený například bliznou, čnělkou a semeníkem?",
      [
        "Koruna",
        "Kalich",
        "Tyčinka",
        "Pestík"
      ],
      3
    ],
    [
      "Které vodivé pletivo rozvádí vodu a minerální látky z kořenů?",
      [
        "Kambium",
        "Pokožka",
        "Floém",
        "Xylém"
      ],
      3
    ],
    [
      "Jak se nazývají otvory v pokožce listu regulující výměnu plynů?",
      [
        "Průduchy",
        "Kořenové vlásky",
        "Čočinky",
        "Cévy"
      ],
      0
    ],
    [
      "Která skupina rostlin vytváří semena neuzavřená v plodu?",
      [
        "Nahosemenné",
        "Kapraďorosty",
        "Mechorosty",
        "Krytosemenné"
      ],
      0
    ],
    [
      "Jaké rozmnožovací útvary vytvářejí kapradiny místo semen?",
      [
        "Plody",
        "Semena",
        "Pylová zrna",
        "Výtrusy"
      ],
      3
    ],
    [
      "Do které třídy obratlovců patří delfín?",
      [
        "Ryby",
        "Savci",
        "Plazi",
        "Obojživelníci"
      ],
      1
    ],
    [
      "Do které skupiny obratlovců patří mlok skvrnitý?",
      [
        "Savci",
        "Ryby",
        "Plazi",
        "Obojživelníci"
      ],
      3
    ],
    [
      "Jak se nazývá proces, při němž larva výrazně mění stavbu těla na dospělce?",
      [
        "Metamorfóza",
        "Regenerace",
        "Fragmentace",
        "Pučení"
      ],
      0
    ],
    [
      "Který živočišný kmen zahrnuje pavouky, korýše a hmyz?",
      [
        "Členovci",
        "Ostnokožci",
        "Kroužkovci",
        "Měkkýši"
      ],
      0
    ],
    [
      "Kolik párů kráčivých nohou má typický dospělý pavouk?",
      [
        "Tři",
        "Čtyři",
        "Šest",
        "Pět"
      ],
      1
    ],
    [
      "Do kterého kmene patří chobotnice a sépie?",
      [
        "Žahavci",
        "Členovci",
        "Měkkýši",
        "Kroužkovci"
      ],
      2
    ],
    [
      "Kterým orgánem přijímá většina ryb kyslík rozpuštěný ve vodě?",
      [
        "Vzdušnicemi",
        "Plicními vaky",
        "Plícemi",
        "Žábrami"
      ],
      3
    ],
    [
      "Jak se nazývají orgány savců produkující mléko?",
      [
        "Mazové žlázy",
        "Potní žlázy",
        "Slinné žlázy",
        "Mléčné žlázy"
      ],
      3
    ],
    [
      "Která třída obratlovců má jako typický znak peří?",
      [
        "Ptáci",
        "Obojživelníci",
        "Plazi",
        "Savci"
      ],
      0
    ],
    [
      "Do které skupiny savců patří klokan?",
      [
        "Hmyzožravci",
        "Vačnatci",
        "Placentálové",
        "Ptakořitní"
      ],
      1
    ],
    [
      "Kdo nezávisle na Alfredu Wallaceovi formuloval teorii evoluce přirozeným výběrem?",
      [
        "Carl Linné",
        "Gregor Johann Mendel",
        "Jean-Baptiste Lamarck",
        "Charles Darwin"
      ],
      3
    ],
    [
      "Jak se nazývají dochované pozůstatky organismů z geologické minulosti?",
      [
        "Minerály",
        "Fosilie",
        "Krystaly",
        "Sedimenty"
      ],
      1
    ],
    [
      "Jak se nazývá vznik nových druhů?",
      [
        "Speciace",
        "Migrace",
        "Regenerace",
        "Hybridizace"
      ],
      0
    ],
    [
      "Jak se nazývá dědičný znak zvyšující vhodnost organismu v určitém prostředí?",
      [
        "Mutace",
        "Genetický drift",
        "Adaptace",
        "Extinkce"
      ],
      2
    ],
    [
      "Jaký vědecký název označuje dnešního člověka?",
      [
        "Homo habilis",
        "Homo sapiens",
        "Homo erectus",
        "Homo neanderthalensis"
      ],
      1
    ],
    [
      "Jak se nazývá obdobný vývoj znaků u nepříbuzných linií v podobném prostředí?",
      [
        "Divergence",
        "Izolace",
        "Hybridizace",
        "Konvergence"
      ],
      3
    ],
    [
      "Jak se nazývá proces, při němž člověk vybírá jedince k rozmnožování podle žádaných znaků?",
      [
        "Náhodné páření",
        "Přirozený výběr",
        "Umělý výběr",
        "Genetický drift"
      ],
      2
    ],
    [
      "Jak se nazývá biologická věda o zařazování organismů do skupin?",
      [
        "Embryologie",
        "Etologie",
        "Taxonomie",
        "Fyziologie"
      ],
      2
    ],
    [
      "Jak se nazývá stav, kdy zaniknou všichni jedinci určitého biologického druhu?",
      [
        "Vymření",
        "Migrace",
        "Adaptace",
        "Speciace"
      ],
      0
    ],
    [
      "Který přírodní proces zvýhodňuje jedince s dědičnými znaky vhodnými pro dané prostředí?",
      [
        "Genetický drift",
        "Přirozený výběr",
        "Genový tok",
        "Umělý výběr"
      ],
      1
    ],
    [
      "Jak označujeme autotrofní organismy podle jejich postavení na začátku potravního řetězce?",
      [
        "Parazité",
        "Producenti",
        "Rozkladači",
        "Konzumenti"
      ],
      1
    ],
    [
      "Jak se nazývají organismy rozkládající odumřelou organickou hmotu?",
      [
        "Producenti",
        "Predátoři",
        "Primární konzumenti",
        "Rozkladači"
      ],
      3
    ],
    [
      "Jak se nazývá soužití dvou organismů, z něhož mají oba prospěch?",
      [
        "Parazitismus",
        "Konkurence",
        "Komensalismus",
        "Mutualismus"
      ],
      3
    ],
    [
      "Jak se nazývá vztah, při němž jeden organismus žije na úkor hostitele?",
      [
        "Komensalismus",
        "Parazitismus",
        "Neutralismus",
        "Mutualismus"
      ],
      1
    ],
    [
      "Jak se nazývá soubor jedinců stejného druhu žijících na určitém území?",
      [
        "Biom",
        "Populace",
        "Ekosystém",
        "Biocenóza"
      ],
      1
    ],
    [
      "Jak se nazývá společenstvo organismů společně s neživým prostředím?",
      [
        "Populace",
        "Biocenóza",
        "Ekosystém",
        "Biotop"
      ],
      2
    ],
    [
      "Jakým pojmem označujeme biologickou rozmanitost?",
      [
        "Homeostáza",
        "Biogeneze",
        "Biomasa",
        "Biodiverzita"
      ],
      3
    ],
    [
      "Která molekula se při běžném přímém poskytování energie buňce hydrolyzuje na ADP a fosfát?",
      [
        "GTP",
        "NADPH",
        "ATP",
        "NADH"
      ],
      2
    ],
    [
      "Jak se nazývá počáteční fáze odbourávání glukózy v cytosolu?",
      [
        "Glykolýza",
        "Transkripce",
        "Oxidační fosforylace",
        "Krebsův cyklus"
      ],
      0
    ],
    [
      "Jak se nazývají organismy odkázané na příjem organických látek jako zdroje uhlíku?",
      [
        "Mixotrofní organismy",
        "Fotoautotrofní organismy",
        "Chemoautotrofní organismy",
        "Heterotrofní organismy"
      ],
      3
    ]
  ],
  "Chemie": [
    [
      "Která částice atomu má kladný elektrický náboj?",
      [
        "Proton",
        "Elektron",
        "Neutron",
        "Foton"
      ],
      0
    ],
    [
      "Která částice atomu je elektricky neutrální a nachází se v jádře?",
      [
        "Elektron",
        "Pozitron",
        "Neutron",
        "Proton"
      ],
      2
    ],
    [
      "Jak se nazývá záporně nabitá částice atomu?",
      [
        "Pozitron",
        "Elektron",
        "Proton",
        "Neutron"
      ],
      1
    ],
    [
      "Co udává protonové číslo prvku?",
      [
        "Počet valenčních elektronů",
        "Počet protonů v jádře",
        "Počet nukleonů v jádře",
        "Počet neutronů v jádře"
      ],
      1
    ],
    [
      "Jak nazýváme atomy stejného prvku s různým počtem neutronů?",
      [
        "Izobary",
        "Izotony",
        "Izotopy",
        "Ionty"
      ],
      2
    ],
    [
      "Jak se nazývá kladně nabitý iont?",
      [
        "Aniont",
        "Kationt",
        "Radikál",
        "Dipól"
      ],
      1
    ],
    [
      "Jak se nazývá záporně nabitý iont?",
      [
        "Radikál",
        "Dipól",
        "Kationt",
        "Aniont"
      ],
      3
    ],
    [
      "Jak se nazývají elektrony v nejvzdálenější obsazené vrstvě atomu?",
      [
        "Jaderné elektrony",
        "Valenční elektrony",
        "Volné elektrony",
        "Vnitřní elektrony"
      ],
      1
    ],
    [
      "Co udává nukleonové číslo?",
      [
        "Počet protonů a neutronů v jádře",
        "Počet neutronů v jádře",
        "Počet elektronů v obalu",
        "Počet protonů v jádře"
      ],
      0
    ],
    [
      "Kdo sestavil historickou periodickou tabulku prvků předpovídající dosud neobjevené prvky?",
      [
        "Ernest Rutherford",
        "Antoine Lavoisier",
        "John Dalton",
        "Dmitrij Ivanovič Mendělejev"
      ],
      3
    ],
    [
      "Jakou chemickou značku má draslík?",
      [
        "K",
        "Ca",
        "Kr",
        "Na"
      ],
      0
    ],
    [
      "Jakou chemickou značku má stříbro?",
      [
        "Au",
        "Al",
        "Ag",
        "Ar"
      ],
      2
    ],
    [
      "Jaký prvek má značku Pb?",
      [
        "Cín",
        "Platina",
        "Olovo",
        "Zinek"
      ],
      2
    ],
    [
      "Jaký prvek má značku Sn?",
      [
        "Křemík",
        "Stříbro",
        "Sodík",
        "Cín"
      ],
      3
    ],
    [
      "Jaký prvek má značku Fe?",
      [
        "Fosfor",
        "Fluor",
        "Železo",
        "Vápník"
      ],
      2
    ],
    [
      "Jakou značku má fosfor?",
      [
        "Pt",
        "Pb",
        "F",
        "P"
      ],
      3
    ],
    [
      "Jakou značku má měď?",
      [
        "Ca",
        "Cr",
        "Cu",
        "Co"
      ],
      2
    ],
    [
      "Jak se nazývají vodorovné řádky periodické tabulky?",
      [
        "Bloky",
        "Triády",
        "Skupiny",
        "Periody"
      ],
      3
    ],
    [
      "Do které skupiny prvků patří lithium a sodík?",
      [
        "Alkalické kovy",
        "Přechodné kovy",
        "Halogeny",
        "Kovy alkalických zemin"
      ],
      0
    ],
    [
      "Do které skupiny patří fluor a chlor?",
      [
        "Alkalické kovy",
        "Chalkogeny",
        "Halogeny",
        "Vzácné plyny"
      ],
      2
    ],
    [
      "Do které skupiny patří neon a argon?",
      [
        "Chalkogeny",
        "Halogeny",
        "Alkalické kovy",
        "Vzácné plyny"
      ],
      3
    ],
    [
      "Který z uvedených kovů je kapalný při teplotě 20 °C?",
      [
        "Rtuť",
        "Cesium",
        "Gallium",
        "Cín"
      ],
      0
    ],
    [
      "Jak se nazývá vazba tvořená sdíleným elektronovým párem?",
      [
        "Iontová vazba",
        "Kovalentní vazba",
        "Vodíková vazba",
        "Kovová vazba"
      ],
      1
    ],
    [
      "Jak se nazývá vazba založená na přitažlivosti opačně nabitých iontů?",
      [
        "Vodíková vazba",
        "Kovalentní vazba",
        "Kovová vazba",
        "Iontová vazba"
      ],
      3
    ],
    [
      "Jaký typ vazby je charakteristický delokalizovanými elektrony v kovové mřížce?",
      [
        "Iontová vazba",
        "Kovová vazba",
        "Vodíková vazba",
        "Kovalentní vazba"
      ],
      1
    ],
    [
      "Jak nazýváme čistou látku složenou z atomů nejméně dvou různých prvků chemicky vázaných?",
      [
        "Heterogenní směs",
        "Chemická sloučenina",
        "Homogenní směs",
        "Chemický prvek"
      ],
      1
    ],
    [
      "Jak se nazývá homogenní směs rozpouštědla a rozpuštěné látky?",
      [
        "Suspenze",
        "Emulze",
        "Roztok",
        "Pěna"
      ],
      2
    ],
    [
      "Jak se nazývá směs nerozpuštěných pevných částic rozptýlených v kapalině?",
      [
        "Pěna",
        "Pravý roztok",
        "Emulze",
        "Suspenze"
      ],
      3
    ],
    [
      "Jak se nazývá směs dvou vzájemně nemísitelných kapalin v podobě rozptýlených kapek?",
      [
        "Emulze",
        "Aerosol",
        "Pravý roztok",
        "Suspenze"
      ],
      0
    ],
    [
      "Jaká vlastnost atomu vyjadřuje jeho schopnost přitahovat elektrony ve vazbě?",
      [
        "Atomový poloměr",
        "Elektronová afinita",
        "Ionizační energie",
        "Elektronegativita"
      ],
      3
    ],
    [
      "Jaký je chemický vzorec amoniaku?",
      [
        "NH3",
        "N2H4",
        "NO2",
        "NH4Cl"
      ],
      0
    ],
    [
      "Jaký je vzorec oxidu uhličitého?",
      [
        "CO",
        "CO2",
        "N2O",
        "SO2"
      ],
      1
    ],
    [
      "Jaký je vzorec kyseliny sírové?",
      [
        "H2SO4",
        "HNO3",
        "H2SO3",
        "H3PO4"
      ],
      0
    ],
    [
      "Jaký je vzorec chloridu sodného?",
      [
        "NaF",
        "Na2CO3",
        "KCl",
        "NaCl"
      ],
      3
    ],
    [
      "Jaký je vzorec hydroxidu sodného?",
      [
        "Na2CO3",
        "NaOH",
        "KOH",
        "Ca(OH)2"
      ],
      1
    ],
    [
      "Jaký je vzorec kyseliny dusičné?",
      [
        "HNO2",
        "HNO3",
        "H2SO3",
        "H3PO4"
      ],
      1
    ],
    [
      "Jaký je vzorec peroxidu vodíku?",
      [
        "H2O2",
        "Na2O2",
        "H2O",
        "O2"
      ],
      0
    ],
    [
      "Jak se nazývá látka CaCO3?",
      [
        "Hydrogenuhličitan vápenatý",
        "Uhličitan vápenatý",
        "Uhličitan sodný",
        "Síran vápenatý"
      ],
      1
    ],
    [
      "Jak se nazývá sloučenina SO2?",
      [
        "Oxid siřičitý",
        "Oxid dusitý",
        "Oxid dusnatý",
        "Oxid sírový"
      ],
      0
    ],
    [
      "Jak se nazývá sloučenina CO?",
      [
        "Oxid uhelnatý",
        "Oxid siřičitý",
        "Oxid dusnatý",
        "Oxid uhličitý"
      ],
      0
    ],
    [
      "Jak se nazývá sloučenina MgO?",
      [
        "Oxid vápenatý",
        "Oxid hořečnatý",
        "Hydroxid hořečnatý",
        "Oxid manganatý"
      ],
      1
    ],
    [
      "Jaký je chemický vzorec kyseliny chlorovodíkové?",
      [
        "HCl",
        "HClO",
        "HF",
        "HClO3"
      ],
      0
    ],
    [
      "Jaký je chemický název hašeného vápna?",
      [
        "Oxid vápenatý",
        "Síran vápenatý",
        "Hydroxid vápenatý",
        "Uhličitan vápenatý"
      ],
      2
    ],
    [
      "Jaký je chemický název jedlé sody?",
      [
        "Chlorid sodný",
        "Uhličitan sodný",
        "Hydroxid sodný",
        "Hydrogenuhličitan sodný"
      ],
      3
    ],
    [
      "Jak se nazývá reakce kyseliny s hydroxidem, při níž vzniká sůl a voda?",
      [
        "Oxidace",
        "Hydrolýza",
        "Neutralizace",
        "Polymerace"
      ],
      2
    ],
    [
      "Jak se nazývá děj, při němž částice odevzdává elektrony?",
      [
        "Oxidace",
        "Sublimace",
        "Neutralizace",
        "Redukce"
      ],
      0
    ],
    [
      "Jak se nazývá děj, při němž částice přijímá elektrony?",
      [
        "Neutralizace",
        "Disociace",
        "Redukce",
        "Oxidace"
      ],
      2
    ],
    [
      "Jak se nazývá látka, která urychluje reakci a celkově se při ní nespotřebovává?",
      [
        "Katalyzátor",
        "Rozpouštědlo",
        "Reaktant",
        "Inhibitor"
      ],
      0
    ],
    [
      "Které tvrzení charakterizuje exotermickou reakci?",
      [
        "Uvolňuje teplo pouze při zvýšení tlaku.",
        "Pohlcuje teplo z okolí.",
        "Uvolňuje teplo do okolí.",
        "Probíhá bez změny entalpie."
      ],
      2
    ],
    [
      "Které tvrzení charakterizuje endotermickou reakci?",
      [
        "Uvolňuje teplo do okolí.",
        "Její entalpie reakce je záporná.",
        "Pohlcuje teplo z okolí.",
        "Probíhá bez změny entalpie."
      ],
      2
    ],
    [
      "Jaké pH má neutrální vodný roztok při 25 °C?",
      [
        "6",
        "7",
        "5",
        "8"
      ],
      1
    ],
    [
      "Jak se nazývá látka měnící barvu v závislosti na pH?",
      [
        "Acidobazický indikátor",
        "Katalyzátor",
        "Elektrolyt",
        "Inhibitor"
      ],
      0
    ],
    [
      "Jaký iont je charakteristický pro zásadité vodné roztoky?",
      [
        "Oxoniový iont (H3O+)",
        "Oxidový iont (O2−)",
        "Hydridový iont (H−)",
        "Hydroxidový iont (OH−)"
      ],
      3
    ],
    [
      "Jak nazýváme chemické reakce, při nichž se mění oxidační čísla?",
      [
        "Srážecí reakce",
        "Redoxní reakce",
        "Hydratační reakce",
        "Acidobazické reakce"
      ],
      1
    ],
    [
      "Jaký plyn ze vzduchu běžně podporuje hoření?",
      [
        "Kyslík",
        "Argon",
        "Oxid uhličitý",
        "Dusík"
      ],
      0
    ],
    [
      "Jaký prvek je základní součástí všech uhlovodíků kromě vodíku?",
      [
        "Dusík",
        "Kyslík",
        "Síra",
        "Uhlík"
      ],
      3
    ],
    [
      "Jak se nazývají uhlovodíky pouze s jednoduchými vazbami mezi uhlíky a otevřeným řetězcem?",
      [
        "Alkyny",
        "Alkeny",
        "Alkany",
        "Areny"
      ],
      2
    ],
    [
      "Jak se nazývá skupina acyklických uhlovodíků s jednou dvojnou vazbou?",
      [
        "Areny",
        "Alkany",
        "Alkeny",
        "Alkyny"
      ],
      2
    ],
    [
      "Jak se nazývá skupina acyklických uhlovodíků s jednou trojnou vazbou?",
      [
        "Alkyny",
        "Alkeny",
        "Alkany",
        "Areny"
      ],
      0
    ],
    [
      "Jaký je nejjednodušší alkan?",
      [
        "Butan",
        "Methan",
        "Propan",
        "Ethan"
      ],
      1
    ],
    [
      "Jaký je nejjednodušší alken?",
      [
        "Ethan",
        "Propen",
        "Ethyn",
        "Ethen"
      ],
      3
    ],
    [
      "Jaký je systematický název acetylenu?",
      [
        "Propan",
        "Ethyn",
        "Ethen",
        "Ethan"
      ],
      1
    ],
    [
      "Jaký je vzorec benzenu?",
      [
        "C6H12",
        "C7H8",
        "C6H14",
        "C6H6"
      ],
      3
    ],
    [
      "Do jaké skupiny organických látek patří ethanol?",
      [
        "Ketony",
        "Aldehydy",
        "Alkoholy",
        "Ethery"
      ],
      2
    ],
    [
      "Jaká funkční skupina je charakteristická pro alkoholy?",
      [
        "Aminoskupina (−NH2)",
        "Hydroxylová skupina (−OH)",
        "Aldehydová skupina (−CHO)",
        "Karboxylová skupina (−COOH)"
      ],
      1
    ],
    [
      "Jaká funkční skupina je charakteristická pro karboxylové kyseliny?",
      [
        "Karboxylová skupina (−COOH)",
        "Hydroxylová skupina (−OH)",
        "Aminoskupina (−NH2)",
        "Aldehydová skupina (−CHO)"
      ],
      0
    ],
    [
      "Jaký je systematický název kyseliny octové?",
      [
        "Kyselina methanová",
        "Kyselina propanová",
        "Kyselina butanová",
        "Kyselina ethanová"
      ],
      3
    ],
    [
      "Do které skupiny organických látek patří aceton?",
      [
        "Aldehydy",
        "Estery",
        "Ketony",
        "Alkoholy"
      ],
      2
    ],
    [
      "Jak se nazývá nejjednodušší aldehyd?",
      [
        "Propanal",
        "Methanol",
        "Ethanal",
        "Methanal"
      ],
      3
    ],
    [
      "Jak se nazývá reakce karboxylové kyseliny s alkoholem za vzniku esteru?",
      [
        "Hydrogenace",
        "Polymerace",
        "Esterifikace",
        "Hydrolýza"
      ],
      2
    ],
    [
      "Jaký alkohol tvoří alkoholickou složku běžných tuků?",
      [
        "Ethanol",
        "Propan-2-ol",
        "Glycerol",
        "Methanol"
      ],
      2
    ],
    [
      "Jak se nazývají sloučeniny se stejným sumárním vzorcem, ale odlišným propojením atomů?",
      [
        "Stereoizomery",
        "Izotopy",
        "Strukturní izomery",
        "Homology"
      ],
      2
    ],
    [
      "Jak se nazývá nejznámější monosacharid označovaný jako hroznový cukr?",
      [
        "Ribóza",
        "Fruktóza",
        "Galaktóza",
        "Glukóza"
      ],
      3
    ],
    [
      "Jak se nazývá cukr běžně obsažený v mléce?",
      [
        "Sacharóza",
        "Laktóza",
        "Fruktóza",
        "Maltóza"
      ],
      1
    ],
    [
      "Jaký disacharid je běžný řepný a třtinový cukr?",
      [
        "Celobióza",
        "Sacharóza",
        "Maltóza",
        "Laktóza"
      ],
      1
    ],
    [
      "Jaký zásobní polysacharid je typický pro rostliny?",
      [
        "Škrob",
        "Celulóza",
        "Chitin",
        "Glykogen"
      ],
      0
    ],
    [
      "Jaký zásobní polysacharid je typický pro živočichy?",
      [
        "Celulóza",
        "Škrob",
        "Glykogen",
        "Chitin"
      ],
      2
    ],
    [
      "Jak se nazývají základní stavební jednotky bílkovin?",
      [
        "Nukleotidy",
        "Mastné kyseliny",
        "Monosacharidy",
        "Aminokyseliny"
      ],
      3
    ],
    [
      "Jak se nazývá vazba spojující aminokyseliny v bílkovinách?",
      [
        "Esterová vazba",
        "Glykosidická vazba",
        "Fosfodiesterová vazba",
        "Peptidová vazba"
      ],
      3
    ],
    [
      "Jak se nazývají biologické katalyzátory?",
      [
        "Vitaminy",
        "Enzymy",
        "Protilátky",
        "Hormony"
      ],
      1
    ],
    [
      "Jak se nazývá narušení prostorové struktury bílkoviny například zahřátím?",
      [
        "Denaturace",
        "Hydrolýza",
        "Renaturace",
        "Polymerace"
      ],
      0
    ],
    [
      "Jak se nazývají stavební jednotky nukleových kyselin?",
      [
        "Disacharidy",
        "Mastné kyseliny",
        "Aminokyseliny",
        "Nukleotidy"
      ],
      3
    ],
    [
      "Jak se jinak nazývá vitamin C?",
      [
        "Kyselina listová",
        "Kyselina nikotinová",
        "Kyselina askorbová",
        "Kyselina pantothenová"
      ],
      2
    ],
    [
      "Jaká skupina organických látek zahrnuje triacylglyceroly a fosfolipidy?",
      [
        "Bílkoviny",
        "Sacharidy",
        "Nukleové kyseliny",
        "Lipidy"
      ],
      3
    ],
    [
      "Jak se nazývá oddělování pevné nerozpuštěné složky z kapaliny pomocí porézní přepážky?",
      [
        "Filtrace",
        "Krystalizace",
        "Destilace",
        "Chromatografie"
      ],
      0
    ],
    [
      "Která metoda odděluje kapaliny na základě odlišné těkavosti?",
      [
        "Filtrace",
        "Sedimentace",
        "Destilace",
        "Centrifugace"
      ],
      2
    ],
    [
      "Jak se nazývá získávání pevné látky z roztoku ve formě krystalů?",
      [
        "Extrakce",
        "Krystalizace",
        "Filtrace",
        "Dekantace"
      ],
      1
    ],
    [
      "Jaká metoda odděluje látky podle jejich rozdílného rozdělení mezi pohyblivou a stacionární fázi?",
      [
        "Chromatografie",
        "Destilace",
        "Sedimentace",
        "Centrifugace"
      ],
      0
    ],
    [
      "Jak se nazývá oddělování složek směsi působením odstředivé síly?",
      [
        "Krystalizace",
        "Destilace",
        "Filtrace",
        "Centrifugace"
      ],
      3
    ],
    [
      "Jak se nazývá postupné chemické či elektrochemické narušování kovů okolím?",
      [
        "Koroze",
        "Pasivace",
        "Legování",
        "Rekrystalizace"
      ],
      0
    ],
    [
      "Který kov se běžně používá k protikorozní ochraně oceli žárovým ponorem?",
      [
        "Cín",
        "Zinek",
        "Nikl",
        "Měď"
      ],
      1
    ],
    [
      "Jak se nazývá proces spojování mnoha malých molekul do makromolekuly?",
      [
        "Hydrolýza",
        "Polymerace",
        "Izomerace",
        "Neutralizace"
      ],
      1
    ],
    [
      "Jak se nazývá výchozí molekula, z níž vzniká polymer?",
      [
        "Monomer",
        "Katalyzátor",
        "Polymer",
        "Makromolekula"
      ],
      0
    ],
    [
      "Který polymer vzniká polymerací ethenu?",
      [
        "Polypropylen",
        "Polyethylen",
        "Polyvinylchlorid",
        "Polystyren"
      ],
      1
    ],
    [
      "Jaký je plný název plastu označovaného zkratkou PVC?",
      [
        "Polyvinylalkohol",
        "Polyvinylchlorid",
        "Polyvinylacetát",
        "Polypropylen"
      ],
      1
    ],
    [
      "Jaký uhlovodík je hlavní složkou zemního plynu?",
      [
        "Propan",
        "Ethan",
        "Butan",
        "Methan"
      ],
      3
    ],
    [
      "Které dva kationty jsou hlavní příčinou tvrdosti vody?",
      [
        "Lithný a sodný",
        "Železnatý a měďnatý",
        "Vápenatý a hořečnatý",
        "Sodný a draselný"
      ],
      2
    ],
    [
      "Jak se nazývá rozklad sloučenin působením elektrického proudu?",
      [
        "Hydrolýza",
        "Termolýza",
        "Elektrolýza",
        "Fotolýza"
      ],
      2
    ],
    [
      "Jak se nazývá směs mědi a zinku?",
      [
        "Ocel",
        "Bronz",
        "Dural",
        "Mosaz"
      ],
      3
    ],
    [
      "Jak se nazývá tradiční slitina mědi a cínu?",
      [
        "Bronz",
        "Ocel",
        "Dural",
        "Mosaz"
      ],
      0
    ]
  ],
  "Fyzika": [
    [
      "Jak se nazývá vlastnost tělesa zachovávat svůj pohybový stav?",
      [
        "Pružnost",
        "Setrvačnost",
        "Mechanická práce",
        "Hybnost"
      ],
      1
    ],
    [
      "Který zákon říká, že síly, jimiž na sebe dvě tělesa vzájemně působí, jsou stejně velké a opačně orientované?",
      [
        "Zákon setrvačnosti",
        "Zákon zachování energie",
        "Zákon akce a reakce",
        "Zákon síly"
      ],
      2
    ],
    [
      "Jak se nazývá změna rychlosti za jednotku času?",
      [
        "Rychlost",
        "Zrychlení",
        "Hybnost",
        "Výkon"
      ],
      1
    ],
    [
      "Jak se nazývá pohyb po přímce se stálou velikostí rychlosti?",
      [
        "Rovnoměrný pohyb po kružnici",
        "Rovnoměrně zpomalený přímočarý pohyb",
        "Rovnoměrný přímočarý pohyb",
        "Rovnoměrně zrychlený přímočarý pohyb"
      ],
      2
    ],
    [
      "Jak se nazývá síla působící proti vzájemnému posouvání povrchů?",
      [
        "Třecí síla",
        "Tíhová síla",
        "Dostředivá síla",
        "Vztlaková síla"
      ],
      0
    ],
    [
      "Jaká interakce způsobuje oběh planet kolem Slunce?",
      [
        "Gravitační interakce",
        "Elektromagnetická interakce",
        "Slabá jaderná interakce",
        "Silná jaderná interakce"
      ],
      0
    ],
    [
      "Jak se nazývá bod tělesa, do něhož se v homogenním gravitačním poli umisťuje působiště tíhy?",
      [
        "Těžiště",
        "Opěrný bod",
        "Geometrický střed",
        "Osa otáčení"
      ],
      0
    ],
    [
      "Jak se nazývá síla směřující při pohybu po kružnici do jejího středu?",
      [
        "Odstředivá síla",
        "Vztlaková síla",
        "Dostředivá síla",
        "Třecí síla"
      ],
      2
    ],
    [
      "Jaká veličina vyjadřuje součin hmotnosti tělesa a jeho rychlosti?",
      [
        "Hybnost",
        "Kinetická energie",
        "Výkon",
        "Impuls síly"
      ],
      0
    ],
    [
      "Jak se nazývá pohyb tělesa pouze vlivem gravitace, bez počáteční rychlosti a odporu prostředí?",
      [
        "Vodorovný vrh",
        "Rovnoměrný přímočarý pohyb",
        "Svislý vrh vzhůru",
        "Volný pád"
      ],
      3
    ],
    [
      "Jak se nazývá energie pohybujícího se tělesa?",
      [
        "Kinetická energie",
        "Gravitační potenciální energie",
        "Energie pružnosti",
        "Elektrická potenciální energie"
      ],
      0
    ],
    [
      "Jak se nazývá energie tělesa spojená s jeho polohou v gravitačním poli?",
      [
        "Elektrická potenciální energie",
        "Gravitační potenciální energie",
        "Kinetická energie",
        "Potenciální energie pružnosti"
      ],
      1
    ],
    [
      "Jaký zákon říká, že energie nemůže vzniknout ani zaniknout, pouze měnit podobu?",
      [
        "Newtonův zákon síly",
        "Zákon zachování hybnosti",
        "Zákon zachování energie",
        "Zákon zachování náboje"
      ],
      2
    ],
    [
      "Jak se nazývá fyzikální veličina vyjadřující práci vykonanou za jednotku času?",
      [
        "Hybnost",
        "Tlak",
        "Výkon",
        "Účinnost"
      ],
      2
    ],
    [
      "Jak se nazývá poměr využité energie k energii dodané?",
      [
        "Mechanická práce",
        "Výkon",
        "Příkon",
        "Účinnost"
      ],
      3
    ],
    [
      "Jaký druh energie je uložen v natažené pružině?",
      [
        "Potenciální energie pružnosti",
        "Kinetická energie",
        "Gravitační potenciální energie",
        "Elektrická energie"
      ],
      0
    ],
    [
      "Jaká přeměna energie převládá při brzdění třením?",
      [
        "Chemická energie na kinetickou energii",
        "Kinetická energie na vnitřní energii",
        "Gravitační energie na elektrickou energii",
        "Vnitřní energie na kinetickou energii"
      ],
      1
    ],
    [
      "Jak se nazývá jednoduchý stroj tvořený pevnou tyčí otáčivou kolem osy?",
      [
        "Klín",
        "Páka",
        "Kladka",
        "Šroub"
      ],
      1
    ],
    [
      "Která fyzikální veličina odpovídá součinu konstantní síly a posunutí ve směru této síly?",
      [
        "Hybnost",
        "Výkon",
        "Impuls síly",
        "Mechanická práce"
      ],
      3
    ],
    [
      "Jaký druh energie se ve vodní elektrárně vyrábí jako výsledný produkt?",
      [
        "Elektrická energie",
        "Jaderná energie",
        "Chemická energie",
        "Tepelná energie"
      ],
      0
    ],
    [
      "Jak se nazývá veličina vyjadřující hmotnost jednotkového objemu látky?",
      [
        "Tlak",
        "Hustota",
        "Hmotnost",
        "Měrný objem"
      ],
      1
    ],
    [
      "Jak se nazývá veličina vyjadřující kolmou sílu připadající na jednotku plochy?",
      [
        "Hustota",
        "Výkon",
        "Síla",
        "Tlak"
      ],
      3
    ],
    [
      "Který zákon vysvětluje velikost vztlakové síly v tekutině?",
      [
        "Ohmův zákon",
        "Archimédův zákon",
        "Hookův zákon",
        "Pascalův zákon"
      ],
      1
    ],
    [
      "Který zákon vysvětluje přenos změny tlaku v uzavřené kapalině do všech směrů?",
      [
        "Boyleův zákon",
        "Archimédův zákon",
        "Hookův zákon",
        "Pascalův zákon"
      ],
      3
    ],
    [
      "Jak se nazývá přístroj měřící atmosférický tlak?",
      [
        "Barometr",
        "Manometr",
        "Anemometr",
        "Hygrometr"
      ],
      0
    ],
    [
      "Jak se mění hydrostatický tlak v kapalině se stálou hustotou s rostoucí hloubkou?",
      [
        "Roste kvadraticky",
        "Roste lineárně",
        "Je konstantní",
        "Klesá lineárně"
      ],
      1
    ],
    [
      "Jak se nazývá síla působící v tekutině vzhůru proti tíhové síle ponořeného tělesa?",
      [
        "Vztlaková síla",
        "Třecí síla",
        "Dostředivá síla",
        "Tlaková síla na dno"
      ],
      0
    ],
    [
      "Jak se nazývá jev umožňující některým druhům hmyzu pohybovat se po vodní hladině?",
      [
        "Povrchové napětí",
        "Viskozita",
        "Kapilarita",
        "Osmóza"
      ],
      0
    ],
    [
      "Jak se nazývá jev způsobující vzestup vody v úzké skleněné trubici?",
      [
        "Difuze",
        "Kapilarita",
        "Osmóza",
        "Tepelná konvekce"
      ],
      1
    ],
    [
      "Jak se nazývá přeměna pevné látky v kapalinu?",
      [
        "Tuhnutí",
        "Tání",
        "Sublimace",
        "Kondenzace"
      ],
      1
    ],
    [
      "Jak se nazývá přeměna plynu v kapalinu?",
      [
        "Sublimace",
        "Desublimace",
        "Kondenzace",
        "Vypařování"
      ],
      2
    ],
    [
      "Jak se nazývá přímá přeměna pevné látky v plyn?",
      [
        "Kondenzace",
        "Sublimace",
        "Desublimace",
        "Tání"
      ],
      1
    ],
    [
      "Jak se nazývá přeměna kapaliny v pevnou látku?",
      [
        "Kondenzace",
        "Vypařování",
        "Tuhnutí",
        "Tání"
      ],
      2
    ],
    [
      "Jak se nazývá přímá přeměna plynu v pevnou látku?",
      [
        "Desublimace",
        "Tuhnutí",
        "Sublimace",
        "Kondenzace"
      ],
      0
    ],
    [
      "Který způsob přenosu tepla nevyžaduje látkové prostředí?",
      [
        "Proudění tepla",
        "Vedení tepla",
        "Tepelné záření",
        "Přenos hmoty"
      ],
      2
    ],
    [
      "Jaký přenos tepla převládá při cirkulaci ohřátého vzduchu?",
      [
        "Proudění",
        "Tepelné záření",
        "Sublimace",
        "Vedení tepla"
      ],
      0
    ],
    [
      "Jak se nazývá změna rozměrů tělesa při změně jeho teploty?",
      [
        "Tepelná vodivost",
        "Teplotní roztažnost",
        "Pružná deformace",
        "Skupenská přeměna"
      ],
      1
    ],
    [
      "Jakou základní jednotku má termodynamická teplota?",
      [
        "Stupeň Réaumura",
        "Kelvin",
        "Stupeň Celsia",
        "Stupeň Fahrenheita"
      ],
      1
    ],
    [
      "Jak se nazývá vypařování probíhající i uvnitř kapaliny?",
      [
        "Var",
        "Kondenzace",
        "Tání",
        "Sublimace"
      ],
      0
    ],
    [
      "Jak se nazývá uspořádaný pohyb elektricky nabitých částic?",
      [
        "Elektrický odpor",
        "Elektrický náboj",
        "Elektrický proud",
        "Elektrické napětí"
      ],
      2
    ],
    [
      "Jak se nazývá veličina vyjadřující rozdíl elektrických potenciálů?",
      [
        "Elektrický odpor",
        "Elektrický proud",
        "Elektrické napětí",
        "Elektrický výkon"
      ],
      2
    ],
    [
      "Jak se nazývá veličina vyjadřující, jak látka či součástka brání průchodu elektrického proudu?",
      [
        "Elektrické napětí",
        "Elektrický náboj",
        "Elektrická vodivost",
        "Elektrický odpor"
      ],
      3
    ],
    [
      "Jaký zákon popisuje vztah napětí, proudu a odporu ohmického vodiče?",
      [
        "Coulombův zákon",
        "Pascalův zákon",
        "Faradayův zákon",
        "Ohmův zákon"
      ],
      3
    ],
    [
      "Jak se nazývají látky, které velmi špatně vedou elektrický proud?",
      [
        "Vodiče",
        "Polovodiče",
        "Supravodiče",
        "Izolanty"
      ],
      3
    ],
    [
      "Jaký typ proudu pravidelně mění směr?",
      [
        "Pulzující stejnosměrný proud",
        "Usměrněný stejnosměrný proud",
        "Střídavý proud",
        "Stálý stejnosměrný proud"
      ],
      2
    ],
    [
      "Jak se nazývá zapojení, v němž jsou součástky za sebou na jediné nerozvětvené cestě?",
      [
        "Sériové zapojení",
        "Zapojení do hvězdy",
        "Paralelní zapojení",
        "Můstkové zapojení"
      ],
      0
    ],
    [
      "Jak se nazývá zapojení, v němž mají součástky oba konce připojené ke stejným dvěma uzlům?",
      [
        "Sériové zapojení",
        "Můstkové zapojení",
        "Zapojení do trojúhelníku",
        "Paralelní zapojení"
      ],
      3
    ],
    [
      "Jaký přístroj měří elektrický proud?",
      [
        "Ohmmetr",
        "Wattmetr",
        "Ampérmetr",
        "Voltmetr"
      ],
      2
    ],
    [
      "Jaký přístroj měří elektrické napětí?",
      [
        "Ampérmetr",
        "Wattmetr",
        "Ohmmetr",
        "Voltmetr"
      ],
      3
    ],
    [
      "Jak se nazývá magnet vytvořený průchodem proudu cívkou?",
      [
        "Permanentní magnet",
        "Elektromagnet",
        "Komutátor",
        "Diamagnet"
      ],
      1
    ],
    [
      "Jaký přístroj mění elektrickou energii na mechanickou?",
      [
        "Usměrňovač",
        "Elektrický generátor",
        "Elektromotor",
        "Transformátor"
      ],
      2
    ],
    [
      "Jaký jev využívá elektrický generátor při výrobě proudu?",
      [
        "Piezoelektrický jev",
        "Fotoelektrický jev",
        "Elektromagnetická indukce",
        "Elektrostatická indukce"
      ],
      2
    ],
    [
      "Které elektrické zařízení mění velikost střídavého napětí?",
      [
        "Elektromotor",
        "Transformátor",
        "Usměrňovač",
        "Kondenzátor"
      ],
      1
    ],
    [
      "Jak se nazývá součástka schopná uchovávat elektrický náboj?",
      [
        "Cívka",
        "Rezistor",
        "Kondenzátor",
        "Pojistka"
      ],
      2
    ],
    [
      "Jak se nazývá součástka, která běžně propouští proud hlavně jedním směrem?",
      [
        "Cívka",
        "Kondenzátor",
        "Rezistor",
        "Dioda"
      ],
      3
    ],
    [
      "Jak se nazývá jev, při němž se světlo vrací od rozhraní do původního prostředí?",
      [
        "Lom světla",
        "Pohlcení světla",
        "Odraz světla",
        "Disperze světla"
      ],
      2
    ],
    [
      "Jak se nazývá změna směru světla při šikmém průchodu rozhraním dvou optických prostředí?",
      [
        "Odraz světla",
        "Polarizace světla",
        "Pohlcení světla",
        "Lom světla"
      ],
      3
    ],
    [
      "Jak se nazývá rozklad bílého světla na jednotlivé barvy podle vlnových délek?",
      [
        "Odraz",
        "Interference",
        "Disperze",
        "Polarizace"
      ],
      2
    ],
    [
      "Který z uvedených tvarů čočky ve vzduchu rozptyluje světlo a může korigovat krátkozrakost?",
      [
        "Dvojdutá čočka",
        "Dvojvypuklá čočka",
        "Ploskovypuklá čočka",
        "Rovnoběžná skleněná destička"
      ],
      0
    ],
    [
      "Který z uvedených tvarů čočky ve vzduchu soustřeďuje světlo a může korigovat dalekozrakost?",
      [
        "Dvojdutá čočka",
        "Dvojvypuklá čočka",
        "Rovnoběžná skleněná destička",
        "Ploskodutá čočka"
      ],
      1
    ],
    [
      "Jak se nazývá bod, do něhož ideální spojka soustředí rovnoběžné paprsky?",
      [
        "Střed křivosti čočky",
        "Vrchol čočky",
        "Optický střed",
        "Ohnisko"
      ],
      3
    ],
    [
      "Jaký optický jev umožňuje přenos světla optickými vlákny?",
      [
        "Disperze světla",
        "Polarizace světla",
        "Difrakce světla",
        "Úplný odraz"
      ],
      3
    ],
    [
      "Které záření má v elektromagnetickém spektru delší vlnovou délku než červené světlo, ale kratší než mikrovlny?",
      [
        "Infračervené záření",
        "Ultrafialové záření",
        "Rádiové vlny",
        "Rentgenové záření"
      ],
      0
    ],
    [
      "Které záření leží mezi viditelným fialovým světlem a rentgenovým zářením?",
      [
        "Infračervené záření",
        "Mikrovlnné záření",
        "Ultrafialové záření",
        "Záření gama"
      ],
      2
    ],
    [
      "Jak se nazývá jev ohýbání vln kolem překážek?",
      [
        "Rezonance",
        "Interference",
        "Difrakce",
        "Polarizace"
      ],
      2
    ],
    [
      "Jak se nazývá počet kmitů za sekundu?",
      [
        "Amplituda",
        "Perioda",
        "Fázový posun",
        "Frekvence"
      ],
      3
    ],
    [
      "Jak se nazývá největší výchylka kmitajícího tělesa od rovnovážné polohy?",
      [
        "Perioda",
        "Amplituda",
        "Frekvence",
        "Vlnová délka"
      ],
      1
    ],
    [
      "Jak se nazývá vzdálenost mezi dvěma sousedními vrcholy postupující vlny?",
      [
        "Fázová rychlost",
        "Vlnová délka",
        "Perioda",
        "Amplituda"
      ],
      1
    ],
    [
      "Jak se nazývá doba jednoho úplného kmitu?",
      [
        "Vlnová délka",
        "Frekvence",
        "Amplituda",
        "Perioda"
      ],
      3
    ],
    [
      "Jak se nazývá zvuk s frekvencí vyšší než 20 kHz?",
      [
        "Slyšitelné zvukové vlny",
        "Mikrovlny",
        "Infrazvuk",
        "Ultrazvuk"
      ],
      3
    ],
    [
      "Jak se nazývá zvuk s frekvencí nižší než 20 Hz?",
      [
        "Rádiové vlny",
        "Slyšitelné zvukové vlny",
        "Infrazvuk",
        "Ultrazvuk"
      ],
      2
    ],
    [
      "Jak se nazývá výrazné zesílení vynuceného kmitání v blízkosti vlastní frekvence?",
      [
        "Interference",
        "Rezonance",
        "Tlumení",
        "Difrakce"
      ],
      1
    ],
    [
      "Jaký jev vysvětluje změnu vnímané výšky tónu projíždějící sanitky?",
      [
        "Difrakce",
        "Rezonance",
        "Interference",
        "Dopplerův jev"
      ],
      3
    ],
    [
      "Jak se nazývá zvuk odražený od překážky a slyšený s časovým odstupem?",
      [
        "Rezonance",
        "Dozvuk",
        "Ozvěna",
        "Interference"
      ],
      2
    ],
    [
      "Které tvrzení o šíření zvuku je správné?",
      [
        "Šíří se pouze v plynných látkách.",
        "Šíří se pouze v kapalinách a plynech.",
        "Šíří se v pevných látkách i ve vakuu.",
        "Šíří se v plynech, kapalinách i pevných látkách."
      ],
      3
    ],
    [
      "Jak se nazývá samovolná přeměna nestabilních atomových jader?",
      [
        "Radioaktivita",
        "Excitace",
        "Elektrolýza",
        "Ionizace"
      ],
      0
    ],
    [
      "Z jakých částic je tvořeno záření alfa?",
      [
        "Fotony",
        "Neutrony",
        "Elektrony",
        "Jádra helia"
      ],
      3
    ],
    [
      "Který druh radioaktivního záření je tvořen fotony?",
      [
        "Záření alfa",
        "Záření gama",
        "Neutronové záření",
        "Záření beta"
      ],
      1
    ],
    [
      "Jak se nazývá rozdělení těžkého atomového jádra na lehčí jádra?",
      [
        "Jaderné štěpení",
        "Fotoelektrický jev",
        "Jaderná fúze",
        "Ionizace"
      ],
      0
    ],
    [
      "Jak se nazývá spojování lehkých atomových jader?",
      [
        "Radioaktivní rozpad alfa",
        "Jaderná fúze",
        "Jaderné štěpení",
        "Radioaktivní rozpad beta"
      ],
      1
    ],
    [
      "Jak se nazývá kvantum elektromagnetického záření?",
      [
        "Neutron",
        "Proton",
        "Elektron",
        "Foton"
      ],
      3
    ],
    [
      "Jaký jev spočívá v uvolňování elektronů z látky působením dopadajícího světla?",
      [
        "Vnější fotoelektrický jev",
        "Elektrolýza",
        "Elektromagnetická indukce",
        "Termoelektrický jev"
      ],
      0
    ],
    [
      "Jak se nazývá doba, během níž se rozpadne polovina velkého počtu radioaktivních jader?",
      [
        "Střední doba života jádra",
        "Doba jednoho kmitu",
        "Poločas rozpadu",
        "Doba úplného rozpadu vzorku"
      ],
      2
    ],
    [
      "Jak se nazývá záření používané pro běžné snímkování kostí?",
      [
        "Ultrafialové záření",
        "Infračervené záření",
        "Mikrovlnné záření",
        "Rentgenové záření"
      ],
      3
    ],
    [
      "Jak se nazývá jednotka aktivity radioaktivního zářiče v soustavě SI?",
      [
        "Sievert",
        "Coulomb",
        "Becquerel",
        "Gray"
      ],
      2
    ],
    [
      "Která planeta je největší ve Sluneční soustavě?",
      [
        "Jupiter",
        "Uran",
        "Neptun",
        "Saturn"
      ],
      0
    ],
    [
      "Která planeta obíhá nejblíže ke Slunci?",
      [
        "Venuše",
        "Mars",
        "Merkur",
        "Země"
      ],
      2
    ],
    [
      "Která planeta je známá nejvýraznějšími prstenci?",
      [
        "Neptun",
        "Saturn",
        "Jupiter",
        "Uran"
      ],
      1
    ],
    [
      "Jak se nazývá galaxie, v níž se nachází Sluneční soustava?",
      [
        "Galaxie v Trojúhelníku",
        "Galaxie v Andromedě",
        "Mléčná dráha",
        "Magellanův oblak"
      ],
      2
    ],
    [
      "Jak se nazývá jednotka vzdálenosti odpovídající dráze světla za jeden rok?",
      [
        "Světelný rok",
        "Parsek",
        "Kilometr",
        "Astronomická jednotka"
      ],
      0
    ],
    [
      "Jak se nazývá zatmění, při němž Země vrhá stín na Měsíc?",
      [
        "První čtvrť",
        "Nov",
        "Zatmění Slunce",
        "Zatmění Měsíce"
      ],
      3
    ],
    [
      "Jak se nazývá fáze, kdy je ze Země viditelná téměř celá osvětlená strana Měsíce?",
      [
        "První čtvrť",
        "Nov",
        "Poslední čtvrť",
        "Úplněk"
      ],
      3
    ],
    [
      "Jak se nazývá oblast časoprostoru, z níž nemůže uniknout světlo?",
      [
        "Červený obr",
        "Neutronová hvězda",
        "Bílý trpaslík",
        "Černá díra"
      ],
      3
    ],
    [
      "Jaká je jednotka síly v soustavě SI?",
      [
        "Newton",
        "Watt",
        "Joule",
        "Pascal"
      ],
      0
    ],
    [
      "Jaká je jednotka energie v soustavě SI?",
      [
        "Watt",
        "Joule",
        "Pascal",
        "Newton"
      ],
      1
    ],
    [
      "Jaká je jednotka výkonu v soustavě SI?",
      [
        "Joule",
        "Watt",
        "Volt",
        "Newton"
      ],
      1
    ],
    [
      "Jaká je jednotka tlaku v soustavě SI?",
      [
        "Ohm",
        "Pascal",
        "Joule",
        "Newton"
      ],
      1
    ],
    [
      "Jaká je jednotka elektrického odporu v soustavě SI?",
      [
        "Ohm",
        "Siemens",
        "Volt",
        "Ampér"
      ],
      0
    ],
    [
      "Jaká je jednotka frekvence v soustavě SI?",
      [
        "Hertz",
        "Tesla",
        "Watt",
        "Sekunda"
      ],
      0
    ],
    [
      "Který fyzik formuloval speciální a obecnou teorii relativity?",
      [
        "Albert Einstein",
        "Ernest Rutherford",
        "Max Planck",
        "Niels Bohr"
      ],
      0
    ]
  ],
  "Sociální vědy": [
    [
      "Jak se nazývá psychický proces přijímání a zpracování smyslových podnětů?",
      [
        "Pozornost",
        "Paměť",
        "Vnímání",
        "Představivost"
      ],
      2
    ],
    [
      "Jak se nazývá schopnost uchovávat a vybavovat si informace?",
      [
        "Paměť",
        "Pozornost",
        "Představivost",
        "Inteligence"
      ],
      0
    ],
    [
      "Jak se nazývá proces, jímž získáváme zkušenosti a měníme své chování?",
      [
        "Motivace",
        "Vnímání",
        "Temperament",
        "Učení"
      ],
      3
    ],
    [
      "Jak se nazývá soubor vnitřních a vnějších podnětů usměrňujících chování k cíli?",
      [
        "Inteligence",
        "Temperament",
        "Vnímání",
        "Motivace"
      ],
      3
    ],
    [
      "Jak se nazývá soubor vrozených dynamických vlastností prožívání a chování?",
      [
        "Temperament",
        "Sebepojetí",
        "Motivace",
        "Charakter"
      ],
      0
    ],
    [
      "Jak nazýval Carl Gustav Jung osobnostní orientaci převážně dovnitř?",
      [
        "Extraverze",
        "Impulzivita",
        "Neuroticismus",
        "Introverze"
      ],
      3
    ],
    [
      "Kdo založil psychoanalýzu?",
      [
        "Carl Gustav Jung",
        "Sigmund Freud",
        "Abraham Maslow",
        "John B. Watson"
      ],
      1
    ],
    [
      "Který psychologický směr se zaměřuje na pozorovatelné chování?",
      [
        "Gestalt psychologie",
        "Behaviorismus",
        "Psychoanalýza",
        "Humanistická psychologie"
      ],
      1
    ],
    [
      "Který vědec proslul experimenty se psy a klasickým podmiňováním?",
      [
        "Edward Thorndike",
        "Ivan Petrovič Pavlov",
        "B. F. Skinner",
        "John B. Watson"
      ],
      1
    ],
    [
      "Kdo vytvořil známou hierarchii lidských potřeb?",
      [
        "Jean Piaget",
        "Abraham Maslow",
        "Carl Rogers",
        "Erik Erikson"
      ],
      1
    ],
    [
      "Jak se nazývá psychologický směr studující myšlení, paměť a zpracování informací?",
      [
        "Humanistická psychologie",
        "Psychoanalýza",
        "Kognitivní psychologie",
        "Behaviorismus"
      ],
      2
    ],
    [
      "Jak se nazývá schopnost vcítit se do prožívání druhého člověka?",
      [
        "Altruismus",
        "Asertivita",
        "Empatie",
        "Introspekce"
      ],
      2
    ],
    [
      "Jak se nazývá proces osvojování společenských norem, hodnot a způsobů chování?",
      [
        "Stratifikace",
        "Individualizace",
        "Sociální mobilita",
        "Socializace"
      ],
      3
    ],
    [
      "Jak se nazývá očekávaný způsob chování spojený s určitým společenským postavením?",
      [
        "Sociální role",
        "Sociální status",
        "Sociální sankce",
        "Sociální norma"
      ],
      0
    ],
    [
      "Jak se nazývá postavení jedince ve společnosti?",
      [
        "Sociální status",
        "Sociální role",
        "Sociální mobilita",
        "Sociální kontrola"
      ],
      0
    ],
    [
      "Jak se nazývá společensky uznávané pravidlo chování?",
      [
        "Sociální role",
        "Sociální norma",
        "Sociální status",
        "Sociální sankce"
      ],
      1
    ],
    [
      "Jak se nazývá odměna či trest za dodržování nebo porušování společenské normy?",
      [
        "Sociální role",
        "Sociální deviace",
        "Sociální norma",
        "Sociální sankce"
      ],
      3
    ],
    [
      "Jak se nazývá chování odchylující se od platných společenských norem?",
      [
        "Sociální deviace",
        "Sociální stratifikace",
        "Sociální konformita",
        "Sociální mobilita"
      ],
      0
    ],
    [
      "Jak se nazývá hierarchické rozvrstvení společnosti?",
      [
        "Sociální stratifikace",
        "Sociální mobilita",
        "Sociální kontrola",
        "Socializace"
      ],
      0
    ],
    [
      "Jak se nazývá přesun jedince nebo skupiny mezi společenskými vrstvami?",
      [
        "Sociální kontrola",
        "Sociální mobilita",
        "Sociální stratifikace",
        "Sociální deviace"
      ],
      1
    ],
    [
      "Jak nazýváme proces opětovného osvojování či přizpůsobování společenským normám?",
      [
        "Sociální stratifikace",
        "Resocializace",
        "Primární socializace",
        "Sociální mobilita"
      ],
      1
    ],
    [
      "Který francouzský myslitel je označován za zakladatele sociologie a pozitivismu?",
      [
        "Herbert Spencer",
        "Auguste Comte",
        "Émile Durkheim",
        "Max Weber"
      ],
      1
    ],
    [
      "Který sociolog zkoumal sebevraždu jako sociální jev a napsal stejnojmenné dílo?",
      [
        "Émile Durkheim",
        "Auguste Comte",
        "Karl Marx",
        "Max Weber"
      ],
      0
    ],
    [
      "Který sociolog napsal Protestantskou etiku a ducha kapitalismu?",
      [
        "Karl Marx",
        "Émile Durkheim",
        "Herbert Spencer",
        "Max Weber"
      ],
      3
    ],
    [
      "Jak se nazývá filozofická disciplína zkoumající morálku a správnost jednání?",
      [
        "Etika",
        "Estetika",
        "Logika",
        "Ontologie"
      ],
      0
    ],
    [
      "Jak se nazývá filozofická disciplína zkoumající podstatu a možnosti poznání?",
      [
        "Ontologie",
        "Epistemologie (gnoseologie)",
        "Estetika",
        "Axiologie"
      ],
      1
    ],
    [
      "Jak se nazývá filozofická disciplína zabývající se bytím jako takovým?",
      [
        "Etika",
        "Logika",
        "Epistemologie",
        "Ontologie"
      ],
      3
    ],
    [
      "Jak se nazývá disciplína zkoumající pravidla správného usuzování?",
      [
        "Estetika",
        "Ontologie",
        "Etika",
        "Logika"
      ],
      3
    ],
    [
      "Který filozof je autorem výroku „Myslím, tedy jsem“?",
      [
        "Gottfried Wilhelm Leibniz",
        "Baruch Spinoza",
        "René Descartes",
        "John Locke"
      ],
      2
    ],
    [
      "Jaký filozofický směr klade důraz na rozum jako hlavní zdroj poznání?",
      [
        "Empirismus",
        "Existencialismus",
        "Racionalismus",
        "Skepticismus"
      ],
      2
    ],
    [
      "Jaký filozofický směr považuje smyslovou zkušenost za základ poznání?",
      [
        "Stoicismus",
        "Empirismus",
        "Racionalismus",
        "Existencialismus"
      ],
      1
    ],
    [
      "Který antický filozof představil podobenství o jeskyni?",
      [
        "Sókratés",
        "Platón",
        "Epikúros",
        "Aristotelés"
      ],
      1
    ],
    [
      "Který antický filozof vyučoval Alexandra Makedonského?",
      [
        "Sókratés",
        "Platón",
        "Aristotelés",
        "Démokritos"
      ],
      2
    ],
    [
      "Který antický filozof proslul dialogickou metodou kladení otázek a nevytvořil vlastní písemná díla?",
      [
        "Epikúros",
        "Sókratés",
        "Aristotelés",
        "Platón"
      ],
      1
    ],
    [
      "Který filozof formuloval kategorický imperativ?",
      [
        "David Hume",
        "John Locke",
        "Friedrich Nietzsche",
        "Immanuel Kant"
      ],
      3
    ],
    [
      "Který filozof je autorem knihy Tak pravil Zarathustra?",
      [
        "Immanuel Kant",
        "Georg Wilhelm Friedrich Hegel",
        "Friedrich Nietzsche",
        "Arthur Schopenhauer"
      ],
      2
    ],
    [
      "Jak se nazývá forma vlády, při níž moc vychází z lidu?",
      [
        "Teokracie",
        "Demokracie",
        "Oligarchie",
        "Autokracie"
      ],
      1
    ],
    [
      "Jak se nazývá forma státu s prezidentem namísto dědičného panovníka?",
      [
        "Dědičná monarchie",
        "Republika",
        "Absolutní monarchie",
        "Parlamentní monarchie"
      ],
      1
    ],
    [
      "Jaký typ monarchie soustřeďuje rozhodující politickou moc do rukou panovníka bez účinných ústavních omezení?",
      [
        "Konstituční monarchie",
        "Stavovská monarchie",
        "Parlamentní monarchie",
        "Absolutní monarchie"
      ],
      3
    ],
    [
      "Jak se nazývá politický režim usilující o úplnou kontrolu politického, společenského i soukromého života?",
      [
        "Totalitní režim",
        "Parlamentní demokracie",
        "Omezený autoritářský režim",
        "Liberální demokracie"
      ],
      0
    ],
    [
      "Jak se nazývá režim omezující politický pluralismus, který však neusiluje nutně o úplnou kontrolu života občanů?",
      [
        "Liberální demokracie",
        "Totalita",
        "Autoritářský režim",
        "Přímá demokracie"
      ],
      2
    ],
    [
      "Která složka státní moci přijímá zákony?",
      [
        "Zákonodárná moc",
        "Územní samospráva",
        "Výkonná moc",
        "Soudní moc"
      ],
      0
    ],
    [
      "Která složka státní moci uvádí zákony do praxe a spravuje stát?",
      [
        "Ústavní soudnictví",
        "Výkonná moc",
        "Zákonodárná moc",
        "Soudní moc"
      ],
      1
    ],
    [
      "Která složka státní moci rozhoduje právní spory?",
      [
        "Soudní moc",
        "Výkonná moc",
        "Zákonodárná moc",
        "Územní samospráva"
      ],
      0
    ],
    [
      "Jaké dvě komory tvoří Parlament České republiky?",
      [
        "Senát a Ústavní soud",
        "Poslanecká sněmovna a Senát",
        "Senát a vláda",
        "Poslanecká sněmovna a vláda"
      ],
      1
    ],
    [
      "Jak se nazývá přímé hlasování občanů o určité otázce?",
      [
        "Parlamentní volby",
        "Senátní volby",
        "Prezidentské volby",
        "Referendum"
      ],
      3
    ],
    [
      "Jaká politická ideologie klade důraz na individuální svobodu a ochranu práv jednotlivce?",
      [
        "Nacionalismus",
        "Konzervatismus",
        "Liberalismus",
        "Socialismus"
      ],
      2
    ],
    [
      "Jaká politická ideologie tradičně klade důraz na zachování tradic a postupné změny?",
      [
        "Anarchismus",
        "Liberalismus",
        "Socialismus",
        "Konzervatismus"
      ],
      3
    ],
    [
      "Jak se nazývá základní zákon upravující uspořádání státu?",
      [
        "Ústava",
        "Občanský zákoník",
        "Jednací řád parlamentu",
        "Trestní zákoník"
      ],
      0
    ],
    [
      "Jak se nazývá dokument ústavního pořádku ČR zaručující základní lidská a občanská práva?",
      [
        "Listina základních práv a svobod",
        "Občanský zákoník",
        "Zákoník práce",
        "Trestní zákoník"
      ],
      0
    ],
    [
      "Jak se nazývá způsobilost mít práva a povinnosti?",
      [
        "Svéprávnost",
        "Trestní odpovědnost",
        "Procesní způsobilost",
        "Právní osobnost"
      ],
      3
    ],
    [
      "Jak se nazývá způsobilost vlastním právním jednáním nabývat práv a zavazovat se k povinnostem?",
      [
        "Trestní odpovědnost",
        "Právní osobnost",
        "Svéprávnost",
        "Občanství"
      ],
      2
    ],
    [
      "Jaké právní odvětví upravuje pracovní poměry a vztahy zaměstnanců a zaměstnavatelů?",
      [
        "Správní právo",
        "Rodinné právo",
        "Trestní právo",
        "Pracovní právo"
      ],
      3
    ],
    [
      "Jaké právní odvětví upravuje trestné činy a tresty?",
      [
        "Pracovní právo",
        "Obchodní právo",
        "Rodinné právo",
        "Trestní právo"
      ],
      3
    ],
    [
      "Jaké právní odvětví upravuje například vlastnictví a kupní smlouvy mezi soukromými osobami?",
      [
        "Trestní právo",
        "Ústavní právo",
        "Správní právo",
        "Občanské právo"
      ],
      3
    ],
    [
      "Jak se nazývá princip, podle něhož je obviněný považován za nevinného, dokud není prokázána vina?",
      [
        "Zásada rovnosti stran",
        "Zásada veřejnosti řízení",
        "Presumpce neviny",
        "Zákaz retroaktivity"
      ],
      2
    ],
    [
      "Jak se nazývá právnická profese zastupující a obhajující klienty před soudy?",
      [
        "Advokát",
        "Státní zástupce",
        "Notář",
        "Soudce"
      ],
      0
    ],
    [
      "Jak se nazývá zpětná účinnost právní normy?",
      [
        "Retroaktivita",
        "Promlčení",
        "Prekluze",
        "Derogace"
      ],
      0
    ],
    [
      "Jak se nazývá množství zboží, které jsou kupující ochotni za danou cenu koupit?",
      [
        "Poptávané množství",
        "Nabízené množství",
        "Skutečně prodané množství",
        "Tržní přebytek"
      ],
      0
    ],
    [
      "Jak se nazývá množství zboží, které jsou prodávající ochotni za danou cenu prodat?",
      [
        "Nabízené množství",
        "Tržní nedostatek",
        "Poptávané množství",
        "Skutečně prodané množství"
      ],
      0
    ],
    [
      "Jak se nazývá tržní struktura s jediným prodávajícím?",
      [
        "Oligopol",
        "Dokonalá konkurence",
        "Monopson",
        "Monopol"
      ],
      3
    ],
    [
      "Jak se nazývá tržní struktura s několika dominantními prodávajícími?",
      [
        "Oligopol",
        "Monopson",
        "Monopol",
        "Dokonalá konkurence"
      ],
      0
    ],
    [
      "Jak se nazývá růst celkové cenové hladiny v ekonomice?",
      [
        "Devalvace",
        "Dezinflace",
        "Inflace",
        "Deflace"
      ],
      2
    ],
    [
      "Jak se nazývá pokles celkové cenové hladiny v ekonomice?",
      [
        "Dezinflace",
        "Stagflace",
        "Inflace",
        "Deflace"
      ],
      3
    ],
    [
      "Který ekonomický ukazatel vyjadřuje hodnotu finálních statků a služeb vytvořených na území státu za určité období?",
      [
        "Čistý domácí produkt",
        "Hrubý domácí produkt",
        "Hrubý národní produkt",
        "Hrubý národní důchod"
      ],
      1
    ],
    [
      "Jak se nazývá plán příjmů a výdajů státu na určité období?",
      [
        "Obchodní bilance",
        "Platební bilance",
        "Státní rozpočet",
        "Státní dluh"
      ],
      2
    ],
    [
      "Jak se nazývá stav, kdy veřejné výdaje převyšují veřejné příjmy?",
      [
        "Rozpočtový přebytek",
        "Rozpočtový deficit",
        "Obchodní deficit",
        "Vyrovnaný rozpočet"
      ],
      1
    ],
    [
      "Jak se nazývá cena vypůjčených peněz vyjádřená jako částka nad jistinu?",
      [
        "Úrok",
        "Jistina",
        "Kurzový rozdíl",
        "Dividenda"
      ],
      0
    ],
    [
      "Jak se nazývá centrální banka České republiky?",
      [
        "Evropská centrální banka",
        "Česká národní banka",
        "Česká spořitelna",
        "Československá obchodní banka"
      ],
      1
    ],
    [
      "Jak se nazývá povinná nenávratná platba do veřejného rozpočtu bez přímé protislužby?",
      [
        "Úrok",
        "Dividenda",
        "Daň",
        "Správní poplatek"
      ],
      2
    ],
    [
      "Jak se nazývá stav, kdy se nabídka a poptávka na trhu při určité ceně vyrovnávají?",
      [
        "Tržní rovnováha",
        "Tržní nedostatek",
        "Nadměrná nabídka",
        "Převis poptávky"
      ],
      0
    ],
    [
      "Jak se nazývá víra v jednoho boha?",
      [
        "Polyteismus",
        "Ateismus",
        "Panteismus",
        "Monoteismus"
      ],
      3
    ],
    [
      "Jak se nazývá víra ve více bohů?",
      [
        "Monoteismus",
        "Agnosticismus",
        "Ateismus",
        "Polyteismus"
      ],
      3
    ],
    [
      "Jak se nazývá posvátná kniha islámu?",
      [
        "Védy",
        "Bible",
        "Tóra",
        "Korán"
      ],
      3
    ],
    [
      "Jak se nazývá soubor prvních pěti knih hebrejské Bible?",
      [
        "Talmud",
        "Tóra",
        "Nový zákon",
        "Mišna"
      ],
      1
    ],
    [
      "Jak se nazývá posvátný soubor textů křesťanství?",
      [
        "Védy",
        "Korán",
        "Bible",
        "Talmud"
      ],
      2
    ],
    [
      "Kdo je historicky označován jako zakladatel buddhismu?",
      [
        "Siddhártha Gautama (Buddha)",
        "Mahávíra",
        "Konfucius",
        "Lao-c’"
      ],
      0
    ],
    [
      "Jak se v hinduismu a buddhismu nazývá princip důsledků lidského jednání?",
      [
        "Karma",
        "Samsára",
        "Mókša",
        "Dharma"
      ],
      0
    ],
    [
      "Jak se nazývá cyklus zrození, smrti a znovuzrození v indických náboženstvích?",
      [
        "Dharma",
        "Samsára",
        "Karma",
        "Nirvána"
      ],
      1
    ],
    [
      "Jak se nazývá tradiční židovská modlitebna?",
      [
        "Bazilika",
        "Mešita",
        "Synagoga",
        "Pagoda"
      ],
      2
    ],
    [
      "Jak se nazývá muslimský postní měsíc?",
      [
        "Ramadán",
        "Šawwál",
        "Muharram",
        "Safar"
      ],
      0
    ],
    [
      "Která mezinárodní organizace má za hlavní cíle udržování mezinárodního míru a spolupráce mezi státy a vznikla roku 1945?",
      [
        "Organizace pro hospodářskou spolupráci a rozvoj",
        "Rada Evropy",
        "Organizace pro bezpečnost a spolupráci v Evropě",
        "Organizace spojených národů"
      ],
      3
    ],
    [
      "Jak se nazývá hlavní soudní orgán OSN?",
      [
        "Mezinárodní trestní soud",
        "Soudní dvůr Evropské unie",
        "Evropský soud pro lidská práva",
        "Mezinárodní soudní dvůr"
      ],
      3
    ],
    [
      "Která aliance propojuje státy Severní Ameriky a Evropy na principu kolektivní obrany?",
      [
        "Organizace pro bezpečnost a spolupráci v Evropě",
        "Severoatlantická aliance",
        "Evropská unie",
        "Rada Evropy"
      ],
      1
    ],
    [
      "Která instituce EU je přímo volena občany členských států?",
      [
        "Evropská komise",
        "Evropský parlament",
        "Evropská rada",
        "Rada Evropské unie"
      ],
      1
    ],
    [
      "Která instituce EU zpravidla navrhuje nové unijní právní předpisy?",
      [
        "Evropská komise",
        "Soudní dvůr Evropské unie",
        "Evropská rada",
        "Evropská centrální banka"
      ],
      0
    ],
    [
      "Jak se nazývá evropský prostor umožňující zpravidla cestování bez kontrol na vnitřních hranicích?",
      [
        "Celní unie EU",
        "Schengenský prostor",
        "Evropský hospodářský prostor",
        "Eurozóna"
      ],
      1
    ],
    [
      "Jak se nazývá proces rostoucího celosvětového propojování ekonomik, společností a kultur?",
      [
        "Izolacionismus",
        "Globalizace",
        "Protecionismus",
        "Regionalizace"
      ],
      1
    ],
    [
      "Jak se nazývá oficiální vyjednávání a udržování vztahů mezi státy?",
      [
        "Sankční politika",
        "Arbitráž",
        "Diplomacie",
        "Mobilizace"
      ],
      2
    ],
    [
      "Jak se nazývá skupina členských států EU používajících euro?",
      [
        "Eurozóna",
        "Schengenský prostor",
        "Evropský hospodářský prostor",
        "Celní unie EU"
      ],
      0
    ],
    [
      "Jak se nazývá člověk, který uprchl ze své země kvůli obavám z pronásledování?",
      [
        "Turista",
        "Sezónní pracovník",
        "Uprchlík",
        "Vnitřně vysídlená osoba"
      ],
      2
    ],
    [
      "Jak se nazývá záměrně šířená nepravdivá nebo zavádějící informace?",
      [
        "Stereotyp",
        "Misinformace",
        "Dezinformace",
        "Satira"
      ],
      2
    ],
    [
      "Jak se nazývá cílené ovlivňování veřejného mínění politickými nebo ideologickými sděleními?",
      [
        "Cenzura",
        "Investigativní žurnalistika",
        "Propaganda",
        "Mediální gramotnost"
      ],
      2
    ],
    [
      "Jak se nazývá mocenská kontrola a omezování zveřejňovaného obsahu?",
      [
        "Mediální pluralita",
        "Autorské právo",
        "Cenzura",
        "Propaganda"
      ],
      2
    ],
    [
      "Jak se nazývá zjednodušená zobecněná představa o skupině lidí?",
      [
        "Sociální role",
        "Sociální norma",
        "Osobnostní rys",
        "Stereotyp"
      ],
      3
    ],
    [
      "Jak se nazývá předem vytvořený hodnotící postoj k člověku nebo skupině bez dostatečného poznání?",
      [
        "Asertivita",
        "Individuální preference",
        "Předsudek",
        "Empatie"
      ],
      2
    ],
    [
      "Jaký obecný pojem označuje znevýhodňující zacházení s lidmi na základě například jejich původu?",
      [
        "Asimilace",
        "Předsudek",
        "Diskriminace",
        "Stereotypizace"
      ],
      2
    ],
    [
      "Jak se nazývá schopnost hodnotit důvěryhodnost mediálních sdělení a rozumět jejich fungování?",
      [
        "Informační technologie",
        "Finanční gramotnost",
        "Mediální gramotnost",
        "Digitální bezpečnost"
      ],
      2
    ],
    [
      "Jak se nazývá střet dvou morálních povinností, mezi nimiž je obtížné rozhodnout?",
      [
        "Společenská norma",
        "Morální konsenzus",
        "Právní sankce",
        "Morální dilema"
      ],
      3
    ],
    [
      "Jak se nazývá právo veřejně vyjadřovat své názory v mezích zákona?",
      [
        "Svoboda shromažďování",
        "Svoboda pohybu",
        "Svoboda projevu",
        "Svoboda sdružování"
      ],
      2
    ]
  ],
  "Zeměpis": [
    [
      "Jak se nazývá pomyslná kružnice rozdělující Zemi na severní a jižní polokouli?",
      [
        "Obratník Raka",
        "Rovník",
        "Severní polární kruh",
        "Nultý poledník"
      ],
      1
    ],
    [
      "Jak se nazývají pomyslné půlkružnice spojující severní a jižní pól?",
      [
        "Rovnoběžky",
        "Poledníky",
        "Vrstevnice",
        "Obratníky"
      ],
      1
    ],
    [
      "Kterou souřadnicí určujeme polohu severně nebo jižně od rovníku?",
      [
        "Nadmořská výška",
        "Zeměpisná délka",
        "Azimut",
        "Zeměpisná šířka"
      ],
      3
    ],
    [
      "Kterou souřadnicí určujeme polohu východně nebo západně od nultého poledníku?",
      [
        "Azimut",
        "Nadmořská výška",
        "Zeměpisná délka",
        "Zeměpisná šířka"
      ],
      2
    ],
    [
      "Kterou londýnskou čtvrtí tradičně prochází nultý poledník?",
      [
        "Kensington",
        "Westminster",
        "Camden",
        "Greenwich"
      ],
      3
    ],
    [
      "Jak se nazývají čáry na mapě spojující místa se stejnou nadmořskou výškou?",
      [
        "Izotermy",
        "Izobary",
        "Poledníky",
        "Vrstevnice"
      ],
      3
    ],
    [
      "Jak se nazývá poměr vzdálenosti na mapě a odpovídající vzdálenosti ve skutečnosti?",
      [
        "Měřítko mapy",
        "Kartografické zobrazení",
        "Souřadnicová síť",
        "Legenda mapy"
      ],
      0
    ],
    [
      "Jaký typ mapy znázorňuje především hranice států a správních celků?",
      [
        "Fyzickogeografická mapa",
        "Geologická mapa",
        "Politická mapa",
        "Klimatická mapa"
      ],
      2
    ],
    [
      "Jak se nazývá nejvzdálenější pevná vnější vrstva Země?",
      [
        "Zemský plášť",
        "Vnější jádro",
        "Zemská kůra",
        "Vnitřní jádro"
      ],
      2
    ],
    [
      "Jak se nazývá pevný obal Země tvořený kůrou a svrchní pevnou částí pláště?",
      [
        "Hydrosféra",
        "Litosféra",
        "Astenosféra",
        "Pedosféra"
      ],
      1
    ],
    [
      "Jak se nazývá moderní teorie vysvětlující pohyb a vzájemné působení litosférických desek?",
      [
        "Desková tektonika",
        "Teorie rozpínání Země",
        "Teorie kontinentálního driftu",
        "Teorie izostáze"
      ],
      0
    ],
    [
      "Jak se nazývá místo na zemském povrchu přímo nad ohniskem zemětřesení?",
      [
        "Zlomová linie",
        "Ohnisko sopky",
        "Epicentrum",
        "Hypocentrum"
      ],
      2
    ],
    [
      "Jak se nazývá přístroj zaznamenávající otřesy půdy?",
      [
        "Barograf",
        "Anemometr",
        "Gravimetr",
        "Seismograf"
      ],
      3
    ],
    [
      "Jak se nazývá roztavená hornina pod zemským povrchem?",
      [
        "Sediment",
        "Magma",
        "Tuf",
        "Láva"
      ],
      1
    ],
    [
      "Jak se nazývá roztavená hornina po výstupu na zemský povrch?",
      [
        "Pemza",
        "Sopečný popel",
        "Magma v magmatickém krbu",
        "Láva"
      ],
      3
    ],
    [
      "Jak se nazývá odnos hornin a půdy vodou, větrem či ledem?",
      [
        "Krystalizace",
        "Eroze",
        "Akumulace",
        "Sedimentace"
      ],
      1
    ],
    [
      "Jak se nazývá vznik jeskyní a dalších tvarů rozpouštěním například vápence?",
      [
        "Krasovění",
        "Vulkanismus",
        "Sedimentace",
        "Metamorfóza"
      ],
      0
    ],
    [
      "Jak se nazývá údolí vytvořené ledovcem, které má v příčném řezu tvar písmene U?",
      [
        "Kar",
        "Kaňon",
        "Říční niva",
        "Trog"
      ],
      3
    ],
    [
      "Ve které nejnižší vrstvě atmosféry probíhá většina povětrnostních jevů?",
      [
        "Termosféra",
        "Mezosféra",
        "Stratosféra",
        "Troposféra"
      ],
      3
    ],
    [
      "Ve které vrstvě atmosféry se nachází největší koncentrace ozonu?",
      [
        "Stratosféra",
        "Termosféra",
        "Mezosféra",
        "Troposféra"
      ],
      0
    ],
    [
      "Jak se nazývá dlouhodobý charakter počasí na určitém území?",
      [
        "Teplotní inverze",
        "Povětrnostní situace",
        "Počasí",
        "Podnebí"
      ],
      3
    ],
    [
      "Jak se nazývají sezónní větry měnící směr mezi letním a zimním obdobím?",
      [
        "Brízy",
        "Pasáty",
        "Monzuny",
        "Fény"
      ],
      2
    ],
    [
      "Jak se nazývají pravidelné větry vanoucí ze subtropů směrem k rovníku?",
      [
        "Brízy",
        "Monzuny",
        "Západní větry",
        "Pasáty"
      ],
      3
    ],
    [
      "Jak se nazývá tlaková výše?",
      [
        "Cyklona",
        "Teplá fronta",
        "Anticyklona",
        "Studená fronta"
      ],
      2
    ],
    [
      "Jak se nazývá tlaková níže?",
      [
        "Teplotní inverze",
        "Okluzní fronta",
        "Cyklona",
        "Anticyklona"
      ],
      2
    ],
    [
      "Jak se nazývají čáry na meteorologické mapě spojující místa se stejným tlakem vzduchu?",
      [
        "Izohyety",
        "Izobary",
        "Vrstevnice",
        "Izotermy"
      ],
      1
    ],
    [
      "Jaký přístroj měří rychlost větru?",
      [
        "Barometr",
        "Hygrometr",
        "Srážkoměr",
        "Anemometr"
      ],
      3
    ],
    [
      "Jak se nazývá teplý oceánský proud vycházející z oblasti Floridského průlivu a mířící do severního Atlantiku?",
      [
        "Kanárský proud",
        "Benguelský proud",
        "Labradorský proud",
        "Golfský proud"
      ],
      3
    ],
    [
      "Jak se nazývá největší oceán Země?",
      [
        "Indický oceán",
        "Atlantský oceán",
        "Tichý oceán",
        "Jižní oceán"
      ],
      2
    ],
    [
      "Který oceán leží mezi Afrikou, Asií a Austrálií?",
      [
        "Tichý oceán",
        "Jižní oceán",
        "Atlantský oceán",
        "Indický oceán"
      ],
      3
    ],
    [
      "Jak se nazývá území, z něhož odtéká voda do jedné řeky?",
      [
        "Povodí",
        "Rozvodí",
        "Úmoří",
        "Říční koryto"
      ],
      0
    ],
    [
      "Jak se nazývá území, z něhož voda odtéká do téhož moře nebo oceánu?",
      [
        "Úmoří",
        "Rozvodí",
        "Říční delta",
        "Povodí jediné řeky"
      ],
      0
    ],
    [
      "Jak se nazývá hranice mezi dvěma povodími?",
      [
        "Povodí",
        "Říční niva",
        "Rozvodí",
        "Úmoří"
      ],
      2
    ],
    [
      "Jak se nazývá říční ústí rozvětvené do několika ramen vytvářejících nánosy?",
      [
        "Meandr",
        "Delta",
        "Estuár",
        "Říční terasa"
      ],
      1
    ],
    [
      "Jak se nazývá slané jezero mezi Evropou a Asií, největší na světě podle rozlohy?",
      [
        "Mrtvé moře",
        "Aralské jezero",
        "Kaspické moře",
        "Bajkal"
      ],
      2
    ],
    [
      "Který průplav spojuje Středozemní a Rudé moře?",
      [
        "Kielský průplav",
        "Korintský průplav",
        "Suezský průplav",
        "Panamský průplav"
      ],
      2
    ],
    [
      "Který průplav umožňuje plavbu mezi Atlantským a Tichým oceánem přes Střední Ameriku?",
      [
        "Kielský průplav",
        "Suezský průplav",
        "Panamský průplav",
        "Korintský průplav"
      ],
      2
    ],
    [
      "Který průliv odděluje Evropu od Afriky u západního vstupu do Středozemního moře?",
      [
        "Bospor",
        "Hormuzský průliv",
        "Gibraltarský průliv",
        "Beringův průliv"
      ],
      2
    ],
    [
      "Který biom je charakteristický vysokými srážkami a celoročními vysokými teplotami?",
      [
        "Savana",
        "Tropický deštný les",
        "Tajga",
        "Step"
      ],
      1
    ],
    [
      "Jak se nazývá tropická travnatá krajina s roztroušenými stromy?",
      [
        "Savana",
        "Step",
        "Tundra",
        "Polopoušť"
      ],
      0
    ],
    [
      "Který biom tvoří rozsáhlé travnaté oblasti mírného pásu bez souvislého lesa?",
      [
        "Tropický deštný les",
        "Step",
        "Savana",
        "Tajga"
      ],
      1
    ],
    [
      "Jak se nazývá biom tvořený převážně jehličnatými lesy severní polokoule?",
      [
        "Tajga",
        "Savana",
        "Tundra",
        "Step"
      ],
      0
    ],
    [
      "Jak se nazývá bezlesý biom s mechy, lišejníky a nízkými keři za polárním kruhem?",
      [
        "Les mírného pásu",
        "Tajga",
        "Tundra",
        "Step"
      ],
      2
    ],
    [
      "Jak se nazývá půda nebo hornina, která zůstává zmrzlá nejméně dva po sobě jdoucí roky?",
      [
        "Rašeliniště",
        "Sezónní sněhová pokrývka",
        "Ledovec",
        "Permafrost"
      ],
      3
    ],
    [
      "Jak se nazývá vegetace tvrdolistých keřů typická pro oblast Středozemního moře?",
      [
        "Prérie",
        "Macchie",
        "Tajga",
        "Mangrovy"
      ],
      1
    ],
    [
      "Jak se nazývá věda zabývající se velikostí, strukturou a vývojem obyvatelstva?",
      [
        "Klimatologie",
        "Geomorfologie",
        "Demografie",
        "Kartografie"
      ],
      2
    ],
    [
      "Jak se nazývá přesun obyvatelstva z jednoho území na jiné?",
      [
        "Přirozený přírůstek",
        "Demografické stárnutí",
        "Urbanizace",
        "Migrace"
      ],
      3
    ],
    [
      "Jak se nazývá vystěhování z určité země?",
      [
        "Emigrace",
        "Integrace",
        "Imigrace",
        "Reemigrace"
      ],
      0
    ],
    [
      "Jak se nazývá přistěhování do určité země?",
      [
        "Deportace",
        "Emigrace",
        "Asimilace",
        "Imigrace"
      ],
      3
    ],
    [
      "Jak se nazývá proces růstu podílu městského obyvatelstva?",
      [
        "Industrializace",
        "Suburbanizace",
        "Urbanizace",
        "Deurbanizace"
      ],
      2
    ],
    [
      "Jaký pojem označuje seskupení významného města a okolních sídel, která jsou s ním funkčně propojena?",
      [
        "Katastrální území",
        "Aglomerace",
        "Říční povodí",
        "Venkovská osada"
      ],
      1
    ],
    [
      "Jak se nazývá ukazatel udávající počet obyvatel na jednotku rozlohy?",
      [
        "Hustota zalidnění",
        "Přirozený přírůstek",
        "Míra urbanizace",
        "Celkový přírůstek"
      ],
      0
    ],
    [
      "Jak se nazývá rozdíl mezi počtem narozených a zemřelých?",
      [
        "Celkový přírůstek",
        "Přirozený přírůstek",
        "Úhrnná plodnost",
        "Migrační saldo"
      ],
      1
    ],
    [
      "Jak se nazývá růst podílu starších lidí v populaci?",
      [
        "Demografické stárnutí",
        "Přirozený úbytek",
        "Migrace",
        "Urbanizace"
      ],
      0
    ],
    [
      "Do kterého hospodářského sektoru patří zemědělství a těžba?",
      [
        "Kvartérní sektor",
        "Sekundární sektor",
        "Terciární sektor",
        "Primární sektor"
      ],
      3
    ],
    [
      "Do kterého hospodářského sektoru patří zpracovatelský průmysl a stavebnictví?",
      [
        "Sekundární sektor",
        "Terciární sektor",
        "Kvartérní sektor",
        "Primární sektor"
      ],
      0
    ],
    [
      "Do kterého hospodářského sektoru patří například hotelnictví, maloobchod a kadeřnictví?",
      [
        "Terciární sektor",
        "Primární sektor",
        "Kvartérní sektor",
        "Sekundární sektor"
      ],
      0
    ],
    [
      "Jak se nazývá vývoz zboží do zahraničí?",
      [
        "Spotřeba",
        "Tranzit",
        "Import",
        "Export"
      ],
      3
    ],
    [
      "Jak se nazývá dovoz zboží ze zahraničí?",
      [
        "Tranzit",
        "Export",
        "Import",
        "Výroba"
      ],
      2
    ],
    [
      "Jak se nazývá zemědělství zaměřené na pěstování jediné plodiny na rozsáhlých plochách?",
      [
        "Smíšené zemědělství",
        "Střídání plodin",
        "Polykulturní zemědělství",
        "Monokulturní zemědělství"
      ],
      3
    ],
    [
      "Jak se nazývá obdělávání půdy za pomoci umělého přivádění vody?",
      [
        "Hnojení",
        "Zavlažování",
        "Odvodňování",
        "Terasování"
      ],
      1
    ],
    [
      "Jaký zdroj energie využívá teplo z nitra Země?",
      [
        "Větrná energie",
        "Geotermální energie",
        "Energie biomasy",
        "Solární energie"
      ],
      1
    ],
    [
      "Jaké je hlavní město Kanady?",
      [
        "Vancouver",
        "Montréal",
        "Ottawa",
        "Toronto"
      ],
      2
    ],
    [
      "Jaké je hlavní město Austrálie?",
      [
        "Canberra",
        "Melbourne",
        "Sydney",
        "Brisbane"
      ],
      0
    ],
    [
      "Jaké je hlavní město Brazílie?",
      [
        "Brasília",
        "São Paulo",
        "Rio de Janeiro",
        "Salvador"
      ],
      0
    ],
    [
      "Jaké je hlavní město Maroka?",
      [
        "Fès",
        "Rabat",
        "Marrákeš",
        "Casablanca"
      ],
      1
    ],
    [
      "Jaké je hlavní město Turecka?",
      [
        "Ankara",
        "Izmir",
        "Istanbul",
        "Antalya"
      ],
      0
    ],
    [
      "Jaké je hlavní město Nového Zélandu?",
      [
        "Dunedin",
        "Wellington",
        "Christchurch",
        "Auckland"
      ],
      1
    ],
    [
      "Kterým světadílem prochází pohoří Andy?",
      [
        "Asie",
        "Severní Amerika",
        "Afrika",
        "Jižní Amerika"
      ],
      3
    ],
    [
      "Která řeka protéká Paříží?",
      [
        "Seina",
        "Garonna",
        "Loira",
        "Rhôna"
      ],
      0
    ],
    [
      "Která řeka protéká městy Vídeň a Budapešť?",
      [
        "Visla",
        "Labe",
        "Rýn",
        "Dunaj"
      ],
      3
    ],
    [
      "Kterou zemí protéká řeka Ganga kromě Bangladéše?",
      [
        "Pákistán",
        "Indie",
        "Bhútán",
        "Nepál"
      ],
      1
    ],
    [
      "Kde leží jezero Bajkal?",
      [
        "Rusko",
        "Mongolsko",
        "Čína",
        "Kazachstán"
      ],
      0
    ],
    [
      "Na kterém světadílu leží poušť Atacama?",
      [
        "Asie",
        "Jižní Amerika",
        "Austrálie",
        "Afrika"
      ],
      1
    ],
    [
      "Jak se nazývá nejvyšší pohoří světa?",
      [
        "Andy",
        "Karakoram",
        "Himálaj",
        "Alpy"
      ],
      2
    ],
    [
      "Které pohoří tvoří tradiční část hranice mezi Evropou a Asií?",
      [
        "Pyreneje",
        "Alpy",
        "Ural",
        "Karpaty"
      ],
      2
    ],
    [
      "Jak se nazývá největší ostrov světa, nepočítáme-li kontinenty?",
      [
        "Nová Guinea",
        "Grónsko",
        "Borneo",
        "Madagaskar"
      ],
      1
    ],
    [
      "Který ostrovní stát leží jihovýchodně od Indie a má tvar kapky?",
      [
        "Seychely",
        "Maledivy",
        "Mauricius",
        "Srí Lanka"
      ],
      3
    ],
    [
      "Který průliv odděluje Asii od Severní Ameriky?",
      [
        "Gibraltarský průliv",
        "Beringův průliv",
        "Magalhãesův průliv",
        "Doverský průliv"
      ],
      1
    ],
    [
      "Na kterém poloostrově leží Španělsko a Portugalsko?",
      [
        "Apeninský poloostrov",
        "Balkánský poloostrov",
        "Pyrenejský poloostrov",
        "Skandinávský poloostrov"
      ],
      2
    ],
    [
      "Který stát má pevninskou hranici s Českem na jihu?",
      [
        "Slovensko",
        "Polsko",
        "Německo",
        "Rakousko"
      ],
      3
    ],
    [
      "Jaké je krajské město Moravskoslezského kraje?",
      [
        "Olomouc",
        "Frýdek-Místek",
        "Ostrava",
        "Opava"
      ],
      2
    ],
    [
      "Jaké je krajské město Kraje Vysočina?",
      [
        "Třebíč",
        "Havlíčkův Brod",
        "Jihlava",
        "Žďár nad Sázavou"
      ],
      2
    ],
    [
      "Která řeka protéká historickým centrem Prahy?",
      [
        "Vltava",
        "Labe",
        "Morava",
        "Berounka"
      ],
      0
    ],
    [
      "Jaká řeka protéká městem Děčín a pokračuje do Německa?",
      [
        "Labe",
        "Jizera",
        "Ohře",
        "Vltava"
      ],
      0
    ],
    [
      "Do kterého moře odvádí řeka Morava převážnou část vody prostřednictvím Dunaje?",
      [
        "Černé moře",
        "Baltské moře",
        "Severní moře",
        "Jaderské moře"
      ],
      0
    ],
    [
      "Které pohoří zahrnuje nejvyšší horu České republiky?",
      [
        "Krkonoše",
        "Šumava",
        "Beskydy",
        "Jeseníky"
      ],
      0
    ],
    [
      "Jak se nazývá nejvyšší hora Moravskoslezských Beskyd?",
      [
        "Kněhyně",
        "Lysá hora",
        "Smrk",
        "Radhošť"
      ],
      1
    ],
    [
      "Které pohoří leží podél značné části česko-německé hranice na severozápadě Čech?",
      [
        "Krušné hory",
        "Šumava",
        "Jizerské hory",
        "Krkonoše"
      ],
      0
    ],
    [
      "Jaké je hlavní město Slovinska?",
      [
        "Sarajevo",
        "Záhřeb",
        "Bratislava",
        "Lublaň"
      ],
      3
    ],
    [
      "Jaké je hlavní město Estonska?",
      [
        "Riga",
        "Tallinn",
        "Vilnius",
        "Helsinky"
      ],
      1
    ],
    [
      "Který skandinávský stát má hlavní město Oslo?",
      [
        "Finsko",
        "Norsko",
        "Dánsko",
        "Švédsko"
      ],
      1
    ],
    [
      "Kterým mořem jsou od sebe oddělena Itálie a pobřeží Chorvatska?",
      [
        "Tyrhénské moře",
        "Jaderské moře",
        "Egejské moře",
        "Jónské moře"
      ],
      1
    ],
    [
      "Jak se nazývá degradace půdy v suchých oblastech vedoucí k rozšiřování pouštních podmínek?",
      [
        "Desertifikace",
        "Urbanizace",
        "Eutrofizace",
        "Salinizace"
      ],
      0
    ],
    [
      "Jak se nazývá odstraňování lesních porostů ve velkém měřítku?",
      [
        "Rekultivace",
        "Odlesňování",
        "Desertifikace",
        "Zalesňování"
      ],
      1
    ],
    [
      "Jak se nazývá obohacování vod živinami vedoucí například k přemnožení řas?",
      [
        "Salinizace",
        "Acidifikace",
        "Zpevňování sedimentů",
        "Eutrofizace"
      ],
      3
    ],
    [
      "Jak se nazývá znečištění ovzduší, při němž se hromadí škodlivé látky a vzniká opar?",
      [
        "Teplotní inverze",
        "Ozonová díra",
        "Smog",
        "Kyselý déšť"
      ],
      2
    ],
    [
      "Jak se nazývá přírodní jev, při němž atmosférické plyny zadržují část tepla vyzařovaného Zemí?",
      [
        "Skleníkový efekt",
        "Teplotní inverze",
        "Ozonová vrstva",
        "Albedo"
      ],
      0
    ],
    [
      "Jak se nazývá rozvoj uspokojující potřeby současnosti bez ohrožení možností budoucích generací?",
      [
        "Izolacionismus",
        "Extenzivní hospodaření",
        "Udržitelný rozvoj",
        "Neomezený hospodářský růst"
      ],
      2
    ],
    [
      "Jak se nazývá postupné zvyšování průměrné teploty zemského povrchu?",
      [
        "Ochlazování klimatu",
        "Teplotní inverze",
        "Ozonová díra",
        "Globální oteplování"
      ],
      3
    ]
  ],
  "Dějepis": [
    [
      "Jak se nazývá starší doba kamenná?",
      [
        "Eneolit",
        "Mezolit",
        "Paleolit",
        "Neolit"
      ],
      2
    ],
    [
      "Jak se nazývá mladší doba kamenná?",
      [
        "Neolit",
        "Paleolit",
        "Mezolit",
        "Eneolit"
      ],
      0
    ],
    [
      "Jak se nazývá přechod od lovu a sběru k zemědělství a usedlému životu?",
      [
        "Neolitická revoluce",
        "Městská revoluce",
        "Průmyslová revoluce",
        "Zelená revoluce"
      ],
      0
    ],
    [
      "Z jakého materiálu byly typické nástroje v eneolitu kromě kamene?",
      [
        "Cín",
        "Měď",
        "Bronz",
        "Železo"
      ],
      1
    ],
    [
      "Která doba následuje po době bronzové?",
      [
        "Doba měděná",
        "Doba železná",
        "Mladší doba kamenná",
        "Střední doba kamenná"
      ],
      1
    ],
    [
      "Jak se nazývá oblast mezi řekami Eufrat a Tigris?",
      [
        "Anatolie",
        "Fénicie",
        "Persie",
        "Mezopotámie"
      ],
      3
    ],
    [
      "Jaký typ písma používali Sumerové?",
      [
        "Hieroglyfické písmo",
        "Klínové písmo",
        "Aramejské písmo",
        "Fénické písmo"
      ],
      1
    ],
    [
      "Jak se nazývá tradiční obrázkové písmo starověkého Egypta?",
      [
        "Fénické písmo",
        "Lineární písmo B",
        "Klínové písmo",
        "Hieroglyfy"
      ],
      3
    ],
    [
      "Jak se nazývá nejznámější zákoník starobabylonského panovníka?",
      [
        "Zákony dvanácti desek",
        "Chammurapiho zákoník",
        "Drakontovy zákony",
        "Justiniánův zákoník"
      ],
      1
    ],
    [
      "Jaký titul nosili panovníci starověkého Egypta?",
      [
        "Faraon",
        "Konzul",
        "Satrapa",
        "Archont"
      ],
      0
    ],
    [
      "Ve které starověké civilizaci vzniklo město Mohendžodaro?",
      [
        "Civilizace v povodí Indu (harappská civilizace)",
        "Egyptská civilizace",
        "Mezopotámská civilizace",
        "Mínojská civilizace"
      ],
      0
    ],
    [
      "Jaká stavba měla především chránit severní hranice historických čínských říší?",
      [
        "Chrám nebes",
        "Terakotová armáda",
        "Zakázané město",
        "Velká čínská zeď"
      ],
      3
    ],
    [
      "Který řecký městský stát je spojován se vznikem antické demokracie?",
      [
        "Athény",
        "Korint",
        "Sparta",
        "Théby"
      ],
      0
    ],
    [
      "Jak se nazýval řecký městský stát proslulý vojenskou výchovou občanů?",
      [
        "Athény",
        "Milétos",
        "Sparta",
        "Korint"
      ],
      2
    ],
    [
      "Jak se nazýval samostatný městský stát ve starověkém Řecku?",
      [
        "Démos",
        "Agora",
        "Polis",
        "Akropole"
      ],
      2
    ],
    [
      "Který řecký bůh byl považován za vládce olympských bohů?",
      [
        "Hermés",
        "Apollón",
        "Poseidón",
        "Zeus"
      ],
      3
    ],
    [
      "Který řecký básník je tradičně pokládán za autora Íliady a Odysseje?",
      [
        "Sofoklés",
        "Homér",
        "Hésiodos",
        "Eurípidés"
      ],
      1
    ],
    [
      "Kde se ve starověkém Řecku konaly původní olympijské hry?",
      [
        "Delfy",
        "Olympie",
        "Athény",
        "Sparta"
      ],
      1
    ],
    [
      "Proti které říši bojovaly řecké městské státy v 5. století př. n. l. za vlády Dareia I. a Xerxa I.?",
      [
        "Kartaginská říše",
        "Perská říše",
        "Římská říše",
        "Egyptská říše"
      ],
      1
    ],
    [
      "Který makedonský panovník vytvořil rozsáhlou říši sahající až do severozápadní Indie?",
      [
        "Alexandr Veliký",
        "Seleukos I.",
        "Ptolemaios I.",
        "Filip II. Makedonský"
      ],
      0
    ],
    [
      "Jak se nazývá období šíření řecké kultury po výbojích Alexandra Velikého?",
      [
        "Klasické období",
        "Archaické období",
        "Helénismus",
        "Mykénské období"
      ],
      2
    ],
    [
      "Jak se nazývalo shromáždění významných představitelů římské republiky, které ovlivňovalo její politiku?",
      [
        "Kolej pontifiků",
        "Tribunát lidu",
        "Senát",
        "Kuriátní shromáždění"
      ],
      2
    ],
    [
      "Jak se nazývaly války mezi Římem a Kartágem?",
      [
        "Samnitské války",
        "Makedonské války",
        "Řecko-perské války",
        "Punské války"
      ],
      3
    ],
    [
      "Který kartaginský vojevůdce je nejznámější osobností druhé punské války?",
      [
        "Hasdrubal Barkas",
        "Hamilkar Barkas",
        "Publius Cornelius Scipio",
        "Hannibal"
      ],
      3
    ],
    [
      "Který římský politik a vojevůdce byl roku 44 př. n. l. jmenován doživotním diktátorem?",
      [
        "Julius Caesar",
        "Marcus Antonius",
        "Pompeius Magnus",
        "Marcus Licinius Crassus"
      ],
      0
    ],
    [
      "Kdo byl prvním římským císařem?",
      [
        "Augustus",
        "Tiberius",
        "Claudius",
        "Nero"
      ],
      0
    ],
    [
      "Jak se nazývá šíření římské kultury a způsobu života do dobytých oblastí?",
      [
        "Christianizace",
        "Romanizace",
        "Helénizace",
        "Germánizace"
      ],
      1
    ],
    [
      "Který římský císař dal vybudovat nové hlavní město Konstantinopol?",
      [
        "Theodosius I.",
        "Diocletianus",
        "Justinianus I.",
        "Konstantin Veliký"
      ],
      3
    ],
    [
      "Ve kterém roce tradičně datujeme zánik Západořímské říše?",
      [
        "410",
        "509",
        "476",
        "395"
      ],
      2
    ],
    [
      "Jak se nazývala středověká říše navazující na Východořímskou říši?",
      [
        "Franská říše",
        "Svatá říše římská",
        "Osmanská říše",
        "Byzantská říše"
      ],
      3
    ],
    [
      "Jak se nazývá středověký systém vztahů založených na propůjčování léna a vzájemných závazcích?",
      [
        "Feudalismus",
        "Absolutismus",
        "Kapitalismus",
        "Merkantilismus"
      ],
      0
    ],
    [
      "Který francký panovník byl roku 800 korunován císařem?",
      [
        "Karel Veliký",
        "Ludvík Pobožný",
        "Pipin Krátký",
        "Karel Martel"
      ],
      0
    ],
    [
      "Která smlouva z roku 843 rozdělila Franskou říši mezi vnuky Karla Velikého?",
      [
        "Mersenská smlouva",
        "Vestfálský mír",
        "Verdunská smlouva",
        "Wormský konkordát"
      ],
      2
    ],
    [
      "Které město bylo hlavním městem Byzantské říše?",
      [
        "Antiochie",
        "Konstantinopol",
        "Řím",
        "Alexandrie"
      ],
      1
    ],
    [
      "Kdo je považován za proroka a zakladatele islámu?",
      [
        "Mojžíš",
        "Zarathuštra",
        "Muhammad",
        "Abrahám"
      ],
      2
    ],
    [
      "Jak se nazývaly středověké výpravy vyhlašované papežem například k získání Svaté země?",
      [
        "Vikinské výpravy",
        "Reconquista",
        "Křížové výpravy",
        "Husitské spanilé jízdy"
      ],
      2
    ],
    [
      "Jak se nazývá středověký sloh charakteristický silnými zdmi a půlkruhovými oblouky?",
      [
        "Gotika",
        "Baroko",
        "Románský sloh",
        "Renesance"
      ],
      2
    ],
    [
      "Jak se nazývá sloh charakteristický lomeným obloukem a žebrovými klenbami?",
      [
        "Renesance",
        "Románský sloh",
        "Gotika",
        "Baroko"
      ],
      2
    ],
    [
      "Jak se nazývaly středověké organizace sdružující řemeslníky stejného oboru?",
      [
        "Gildy obchodníků",
        "Městské rady",
        "Cechy",
        "Hanza"
      ],
      2
    ],
    [
      "Který státní útvar na Moravě vznikl v 9. století?",
      [
        "Velká Morava",
        "Sámova říše",
        "České knížectví",
        "Avarský kaganát"
      ],
      0
    ],
    [
      "Který velkomoravský kníže pozval na Moravu Konstantina a Metoděje?",
      [
        "Mojmír I.",
        "Svatopluk I.",
        "Mojmír II.",
        "Rostislav"
      ],
      3
    ],
    [
      "Jak se nazývá písmo vytvořené Konstantinem pro slovanskou misii?",
      [
        "Latinka",
        "Řecká abeceda",
        "Hlaholice",
        "Cyrilice"
      ],
      2
    ],
    [
      "Který český vládnoucí rod vymřel po meči roku 1306?",
      [
        "Jagellonci",
        "Habsburkové",
        "Přemyslovci",
        "Lucemburkové"
      ],
      2
    ],
    [
      "Který přemyslovský kníže je hlavním patronem české země?",
      [
        "Boleslav I.",
        "Svatý Václav",
        "Vratislav II.",
        "Břetislav I."
      ],
      1
    ],
    [
      "Který český panovník je známý jako král železný a zlatý?",
      [
        "Přemysl Otakar II.",
        "Přemysl Otakar I.",
        "Jan Lucemburský",
        "Václav II."
      ],
      0
    ],
    [
      "Který dokument roku 1212 dědičně potvrdil českou královskou hodnost?",
      [
        "Zlatá bula sicilská",
        "Kompaktáta",
        "Zlatá bula Karla IV.",
        "Majestát Rudolfa II."
      ],
      0
    ],
    [
      "Který rod nastoupil na český trůn roku 1310?",
      [
        "Jagellonci",
        "Přemyslovci",
        "Lucemburkové",
        "Habsburkové"
      ],
      2
    ],
    [
      "Kdo založil roku 1348 univerzitu v Praze?",
      [
        "Václav IV.",
        "Karel IV.",
        "Přemysl Otakar II.",
        "Jan Lucemburský"
      ],
      1
    ],
    [
      "Ve kterém městě byl roku 1415 odsouzen a upálen Jan Hus?",
      [
        "Worms",
        "Basilej",
        "Norimberk",
        "Kostnice"
      ],
      3
    ],
    [
      "Jak se nazývalo náboženské a společenské hnutí navazující na učení Jana Husa?",
      [
        "Humanismus",
        "Husitství",
        "Valdenské hnutí",
        "Katolická reformace"
      ],
      1
    ],
    [
      "Který český král bývá označován jako husitský král?",
      [
        "Václav IV.",
        "Ladislav Pohrobek",
        "Jiří z Poděbrad",
        "Vladislav Jagellonský"
      ],
      2
    ],
    [
      "Jak se nazývá kulturní období inspirované antikou, které se rozvíjelo od pozdního středověku?",
      [
        "Baroko",
        "Renesance",
        "Romantismus",
        "Rokoko"
      ],
      1
    ],
    [
      "Jak se nazývá myšlenkový proud spojený s renesancí a důrazem na vzdělání a hodnotu člověka?",
      [
        "Humanismus",
        "Absolutismus",
        "Merkantilismus",
        "Scholastika"
      ],
      0
    ],
    [
      "Kdo zdokonalil evropský knihtisk s pohyblivými kovovými literami v 15. století?",
      [
        "Leonardo da Vinci",
        "Albrecht Dürer",
        "Nicolaus Copernicus",
        "Johannes Gutenberg"
      ],
      3
    ],
    [
      "Který mořeplavec dorazil roku 1492 z Evropy do Karibiku?",
      [
        "Amerigo Vespucci",
        "Kryštof Kolumbus",
        "Vasco da Gama",
        "Fernão de Magalhães"
      ],
      1
    ],
    [
      "Který portugalský mořeplavec nalezl námořní cestu z Evropy do Indie kolem Afriky?",
      [
        "Fernão de Magalhães",
        "Vasco da Gama",
        "Pedro Álvares Cabral",
        "Bartolomeu Dias"
      ],
      1
    ],
    [
      "Který reformátor zveřejnil roku 1517 svých 95 tezí?",
      [
        "Jan Kalvín",
        "Ulrich Zwingli",
        "Jan Hus",
        "Martin Luther"
      ],
      3
    ],
    [
      "Jak se nazývalo hnutí usilující v 16. století o reformu západního křesťanství, vedoucí ke vzniku protestantismu?",
      [
        "Scholastika",
        "Protireformace",
        "Osvícenství",
        "Reformace"
      ],
      3
    ],
    [
      "Který panovnický rod nastoupil na český trůn roku 1526?",
      [
        "Jagellonci",
        "Lucemburkové",
        "Wettinové",
        "Habsburkové"
      ],
      3
    ],
    [
      "Který mír ukončil třicetiletou válku roku 1648?",
      [
        "Vestfálský mír",
        "Pražský mír",
        "Utrechtský mír",
        "Augsburský mír"
      ],
      0
    ],
    [
      "Jaký umělecký sloh následoval v evropské kultuře po renesanci a manýrismu?",
      [
        "Gotika",
        "Baroko",
        "Rokoko",
        "Neoklasicismus"
      ],
      1
    ],
    [
      "Jak se nazývá myšlenkové hnutí 18. století zdůrazňující rozum a vzdělání?",
      [
        "Osvícenství",
        "Scholastika",
        "Romantismus",
        "Humanismus"
      ],
      0
    ],
    [
      "Která habsburská panovnice zavedla všeobecný školní řád roku 1774?",
      [
        "Eleonora Magdalena",
        "Alžběta Bavorská",
        "Marie Antoinetta",
        "Marie Terezie"
      ],
      3
    ],
    [
      "Který habsburský panovník vydal toleranční patent roku 1781?",
      [
        "Leopold II.",
        "Josef II.",
        "František II.",
        "Karel VI."
      ],
      1
    ],
    [
      "Ve kterém roce byla přijata Deklarace nezávislosti USA?",
      [
        "1763",
        "1783",
        "1776",
        "1787"
      ],
      2
    ],
    [
      "Ve kterém roce začala Velká francouzská revoluce?",
      [
        "1799",
        "1776",
        "1792",
        "1789"
      ],
      3
    ],
    [
      "Který francouzský vojevůdce se roku 1804 korunoval císařem?",
      [
        "Ludvík XVIII.",
        "Napoleon III.",
        "Napoleon Bonaparte",
        "Ludvík XVI."
      ],
      2
    ],
    [
      "Který kongres po napoleonských válkách nově uspořádal Evropu?",
      [
        "Veronský kongres",
        "Berlínský kongres",
        "Cášský kongres",
        "Vídeňský kongres"
      ],
      3
    ],
    [
      "Která země byla kolébkou průmyslové revoluce?",
      [
        "Velká Británie",
        "Francie",
        "Německo",
        "Belgie"
      ],
      0
    ],
    [
      "Kdo významně zdokonalil parní stroj ve druhé polovině 18. století?",
      [
        "James Watt",
        "Thomas Newcomen",
        "George Stephenson",
        "Richard Trevithick"
      ],
      0
    ],
    [
      "Jak se nazývá hnutí obnovující český jazyk a národní kulturu na přelomu 18. a 19. století?",
      [
        "Husitství",
        "České národní obrození",
        "Česká reformace",
        "Český stavovský odboj"
      ],
      1
    ],
    [
      "Který obrozenec sestavil pětidílný Slovník česko-německý?",
      [
        "Josef Jungmann",
        "František Palacký",
        "Josef Dobrovský",
        "Pavel Josef Šafařík"
      ],
      0
    ],
    [
      "Jak se nazývá politika získávání a ovládání cizích území jako kolonií?",
      [
        "Izolacionismus",
        "Dekolonizace",
        "Pacifismus",
        "Kolonialismus"
      ],
      3
    ],
    [
      "Ve kterém roce skončila první světová válka?",
      [
        "1918",
        "1919",
        "1916",
        "1917"
      ],
      0
    ],
    [
      "Jak se nazývala mírová smlouva s Německem uzavřená roku 1919?",
      [
        "Saintgermainská smlouva",
        "Neuillyská smlouva",
        "Trianonská smlouva",
        "Versailleská smlouva"
      ],
      3
    ],
    [
      "Kdo byl prvním prezidentem Československa?",
      [
        "Edvard Beneš",
        "Milan Rastislav Štefánik",
        "Karel Kramář",
        "Tomáš Garrigue Masaryk"
      ],
      3
    ],
    [
      "Která mezinárodní organizace byla založena po první světové válce s cílem udržovat mír?",
      [
        "Severoatlantická aliance",
        "Organizace spojených národů",
        "Společnost národů",
        "Rada Evropy"
      ],
      2
    ],
    [
      "Který rok je spojován se začátkem velké hospodářské krize po krachu na newyorské burze?",
      [
        "1931",
        "1929",
        "1933",
        "1925"
      ],
      1
    ],
    [
      "Jak se nazývá dohoda z roku 1938, která vedla k odstoupení československého pohraničí Německu?",
      [
        "Briandův–Kelloggův pakt",
        "Locarnské dohody",
        "Pakt Molotov–Ribbentrop",
        "Mnichovská dohoda"
      ],
      3
    ],
    [
      "Který politický režim vznikl v Itálii pod vedením Benita Mussoliniho?",
      [
        "Komunismus",
        "Liberální demokracie",
        "Fašismus",
        "Nacismus"
      ],
      2
    ],
    [
      "Jak se nazývala ideologie německé NSDAP?",
      [
        "Liberální demokracie",
        "Bolševismus",
        "Nacismus",
        "Italský fašismus"
      ],
      2
    ],
    [
      "Jak se nazýval okupační útvar zřízený nacistickým Německem v českých zemích v roce 1939?",
      [
        "Říšská župa Sudety",
        "Protektorát Čechy a Morava",
        "Slovenský stát",
        "Generální gouvernement"
      ],
      1
    ],
    [
      "Jak se nazývá systematické pronásledování a vyvražďování evropských Židů nacistickým režimem?",
      [
        "Nucená asimilace",
        "Pogrom",
        "Apartheid",
        "Holokaust (šoa)"
      ],
      3
    ],
    [
      "Ve kterém roce skončila druhá světová válka?",
      [
        "1946",
        "1944",
        "1945",
        "1943"
      ],
      2
    ],
    [
      "Jak se nazýval vojenskopolitický blok tvořený především nacistickým Německem, Itálií a Japonskem?",
      [
        "Spojenci",
        "Mocnosti Osy",
        "Varšavská smlouva",
        "Dohoda"
      ],
      1
    ],
    [
      "Jak se nazývala konference roku 1945 na Krymu, kde se jednalo o poválečném uspořádání Evropy?",
      [
        "Postupimská konference",
        "Jaltská konference",
        "Teheránská konference",
        "Casablanská konference"
      ],
      1
    ],
    [
      "Jak se nazývá období geopolitického soupeření mezi západním a východním blokem po druhé světové válce?",
      [
        "Dekolonizace",
        "Meziválečné období",
        "Détente",
        "Studená válka"
      ],
      3
    ],
    [
      "Jak se nazývalo symbolické i fyzické rozdělení Evropy na západní a východní blok?",
      [
        "Berlínská blokáda",
        "Železná opona",
        "Marshallův plán",
        "Trumanova doktrína"
      ],
      1
    ],
    [
      "Jak se nazývala vojenská aliance východního bloku vytvořená roku 1955?",
      [
        "Rada vzájemné hospodářské pomoci",
        "Společnost národů",
        "Severoatlantická aliance",
        "Varšavská smlouva"
      ],
      3
    ],
    [
      "Ve kterém roce padla Berlínská zeď?",
      [
        "1989",
        "1991",
        "1987",
        "1990"
      ],
      0
    ],
    [
      "Jak se nazývá proces, při němž kolonie získávaly nezávislost?",
      [
        "Industrializace",
        "Kolektivizace",
        "Dekolonizace",
        "Kolonizace"
      ],
      2
    ],
    [
      "Ve kterém roce zanikl Sovětský svaz?",
      [
        "1989",
        "1990",
        "1991",
        "1993"
      ],
      2
    ],
    [
      "Která politická strana převzala v Československu rozhodující moc v únoru 1948?",
      [
        "Komunistická strana Československa",
        "Československá strana národně socialistická",
        "Československá sociální demokracie",
        "Československá strana lidová"
      ],
      0
    ],
    [
      "Jak se nazývá reformní období v Československu v roce 1968?",
      [
        "Pražské jaro",
        "Únorový převrat",
        "Sametová revoluce",
        "Normalizace"
      ],
      0
    ],
    [
      "Jak se nazývá období obnovy represivní politiky KSČ po roce 1968?",
      [
        "Perestrojka",
        "Destalinizace",
        "Pražské jaro",
        "Normalizace"
      ],
      3
    ],
    [
      "Jak se nazývala občanská iniciativa z roku 1977 upozorňující na porušování lidských práv?",
      [
        "Dva tisíce slov",
        "Charta 77",
        "Několik vět",
        "Občanské fórum"
      ],
      1
    ],
    [
      "Jak se nazývá převážně nenásilný převrat vedoucí k pádu komunistického režimu v Československu roku 1989?",
      [
        "Sametová revoluce",
        "Normalizace",
        "Únorový převrat",
        "Pražské jaro"
      ],
      0
    ],
    [
      "Kdo se stal prvním prezidentem samostatné České republiky?",
      [
        "Václav Havel",
        "Václav Klaus",
        "Miloš Zeman",
        "Alexander Dubček"
      ],
      0
    ],
    [
      "Ve kterém roce vznikla samostatná Česká republika?",
      [
        "1992",
        "1993",
        "1995",
        "1990"
      ],
      1
    ],
    [
      "Ve kterém roce vstoupila Česká republika do Evropské unie?",
      [
        "1999",
        "2002",
        "2004",
        "2007"
      ],
      2
    ]
  ]
};
