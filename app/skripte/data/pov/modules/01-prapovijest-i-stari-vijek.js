/**
 * Skripte — Povijest
 * Modul 01: Prapovijest i stari vijek
 * Područja prate NCVVO ispitni katalog 2026./2027. Izvori: ../IZVORI.md
 * Zadatci su autorski; nisu preuzeti iz provedenih ispita.
 */

// ─── Prapovijest ───
const prapovijest = {
  slug: "prapovijest",
  title: "Prapovijest",
  subtitle: "Kameno i metalno doba, krapinski pračovjek i vučedolska kultura",
  duration: "20 min",
  difficulty: "lako",
  maturaRelevance: "visoka",
  order: 1,
  mustKnow: [
    "Prapovijest traje od pojave čovjeka do pojave pisma (oko 3200. pr. Kr. na Starome istoku)",
    "Paleolitik: lov i sakupljanje, nomadski život, lomljeni kamen, vatra",
    "Neolitik: zemljoradnja i stočarstvo, stalna naselja, keramika, glačani kamen (neolitička revolucija)",
    "Metalna doba: bakreno (eneolitik), brončano i željezno",
    "Krapina (Hušnjakovo): neandertalac, otkrio ga je Dragutin Gorjanović-Kramberger 1899.",
    "Vučedolska kultura (eneolitik, oko 3000. – 2400. pr. Kr.): ljevači bakra, vučedolska golubica"
  ],
  quickConcept: "Ključna je promjena prijelaz s uzimanja hrane iz prirode na njezinu proizvodnju. Višak hrane omogućio je stalna naselja, podjelu rada, trgovinu i društvene razlike. Kad na slici vidiš keramiku, žrvanj ili nastambe, misli na neolitik, a kad vidiš kalupe za lijevanje, misli na metalna doba.",
  timeline: [
    {
      year: "oko 130 000 g. prije sadašnjosti",
      event: "Neandertalci na Hušnjakovu kod Krapine",
      hr: true
    },
    {
      year: "oko 10 000. pr. Kr.",
      event: "Početak neolitičke revolucije na Bliskome istoku"
    },
    {
      year: "oko 6000. pr. Kr.",
      event: "Prvi zemljoradnici na hrvatskome prostoru (starčevačka i impresso-kultura)",
      hr: true
    },
    {
      year: "oko 3200. pr. Kr.",
      event: "Pojava pisma u Mezopotamiji, kraj prapovijesti na Istoku"
    },
    {
      year: "oko 3000. pr. Kr.",
      event: "Uspon vučedolske kulture",
      hr: true
    }
  ],
  theory: [
    {
      heading: "Razdoblja i način života",
      content: "Razdoblja se dijele prema materijalu i tehnici izrade oruđa, a svaka promjena tehnologije mijenja i društvo. U paleolitiku ljudi žive u malim skupinama bez većih razlika. U neolitiku nastaju sela, a u metalnim dobima izdvajaju se obrtnici, ratnici i vođe jer netko nadzire rudu, proizvodnju i razmjenu.",
      table: {
        headers: [
          "Razdoblje",
          "Gospodarstvo",
          "Tipični nalazi",
          "Društvo"
        ],
        rows: [
          [
            "Paleolitik",
            "lov, ribolov, sakupljanje",
            "šačni klin, špiljske slike, venere",
            "male nomadske skupine"
          ],
          [
            "Mezolitik",
            "lov, početak pripitomljavanja",
            "mikroliti, luk i strijela",
            "sezonska staništa"
          ],
          [
            "Neolitik",
            "zemljoradnja, stočarstvo",
            "keramika, žrvanj, glačana sjekira",
            "stalna sela, rodovska zajednica"
          ],
          [
            "Eneolitik i brončano doba",
            "metalurgija, razmjena",
            "kalupi, bodeži, nakit",
            "izdvajanje obrtnika i vođa"
          ],
          [
            "Željezno doba",
            "željezno oruđe i oružje",
            "mačevi, gradine",
            "plemenski savezi, ratnička elita"
          ]
        ]
      }
    },
    {
      heading: "Hrvatski prostor",
      content: "Hušnjakovo je jedno od najbogatijih neandertalskih nalazišta na svijetu. Neolitičke su kulture starčevačka u Slavoniji te danilska i hvarska na Jadranu. Na Vučedolu kraj Vukovara izdvaja se plato Gradac s kućom ljevača bakra, što pokazuje koliki je ugled imao nadzor nad metalom. Posuda iz Vinkovaca s nizom simbola često se tumači kao jedan od najstarijih europskih kalendara.",
      table: null
    }
  ],
  terms: [
    {
      term: "neolitička revolucija",
      def: "prijelaz na proizvodnju hrane i sjedilački način života"
    },
    {
      term: "eneolitik",
      def: "bakreno doba, prijelaz iz kamenoga u metalna doba"
    },
    {
      term: "animizam",
      def: "vjerovanje da prirodne pojave i predmeti imaju dušu"
    },
    {
      term: "gradina",
      def: "utvrđeno naselje na uzvisini, tipično za brončano i željezno doba"
    }
  ],
  maturaPattern: "Čest je početni zadatak ispita: slika predmeta ili postupka uz pitanje o razdoblju, ili hrvatsko nalazište. Pojmovi iz prapovijesti pojavljuju se u 19 od 22 pregledana roka.",
  taskPatterns: [
    {
      pattern: "Slika oruđa ili nastambe i pitanje o razdoblju",
      howToSolve: "Odredi materijal i tehniku. Lomljeni kamen upućuje na paleolitik, glačani kamen i keramika na neolitik, lijevanje na metalna doba."
    },
    {
      pattern: "Koji predmet nije ispravno pridružen razdoblju?",
      howToSolve: "Provjeri je li za predmet potrebna tehnologija koja tada još nije postojala, npr. keramika u paleolitiku."
    }
  ],
  shortcuts: [
    "🏺 Keramika i žrvanj = neolitik, jer nomadi ne nose teške posude",
    "🔥 Vučedol = Vukovar = bakar",
    "🦴 Krapina = Kramberger = neandertalac"
  ],
  sources: [
    {
      title: "Opis nalaza (primjer za vježbu)",
      text: "Na povišenome dijelu naselja otkrivena je građevina s pećima, dvodijelnim kalupima i ostatcima bakra. Ostale kuće u naselju bile su manje i nalazile su se izvan toga platoa.",
      questions: [
        {
          q: "Kojoj kulturi najvjerojatnije pripada opisano naselje?",
          opts: [
            "danilskoj",
            "vučedolskoj",
            "hvarskoj",
            "starčevačkoj"
          ],
          answer: 1,
          exp: "Lijevanje bakra u dvodijelnim kalupima i izdvojeni plato obilježja su Vučedola. Ostale su kulture neolitičke."
        },
        {
          q: "Što položaj građevine govori o društvu?",
          opts: [
            "Svi su stanovnici imali jednak ugled.",
            "Naselje je bilo privremeno.",
            "Stanovnici nisu poznavali razmjenu.",
            "Ljevači su imali poseban društveni položaj."
          ],
          answer: 3,
          exp: "Izdvojen i istaknut položaj radionice upućuje na ugled onih koji nadziru metal."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj tehnološka dostignuća.",
      items: [
        {
          event: "šačni klin",
          year: "paleolitik"
        },
        {
          event: "keramičko posuđe",
          year: "neolitik"
        },
        {
          event: "bakrena sjekira",
          year: "eneolitik"
        },
        {
          event: "željezni mač",
          year: "željezno doba"
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Objasni jednu gospodarsku i jednu društvenu posljedicu neolitičke revolucije.",
      steps: [
        "Gospodarska: proizvodnja hrane stvara zalihe i razmjenu.",
        "Društvena: nastaju stalna naselja i podjela rada."
      ],
      answer: "Višak hrane omogućio je razmjenu, a sjedilački život stvorio je sela i društvene razlike."
    }
  ],
  mistakes: [
    "❌ Zamjena neolitika i eneolitika: neolitik je mlađe kameno doba, eneolitik je bakreno",
    "❌ Uvjerenje da prapovijest svugdje završava istodobno: završava pojavom pisma, koja nije svugdje jednaka",
    "❌ Smještanje krapinskoga pračovjeka u neolitik: živio je u paleolitiku"
  ],
  quiz: [
    {
      q: "Koja je promjena omogućila nastanak stalnih naselja?",
      opts: [
        "početak zemljoradnje",
        "uporaba vatre",
        "izrada šačnoga klina",
        "izum pisma"
      ],
      answer: 0,
      exp: "Zemljoradnja veže ljude uz obradivu zemlju."
    },
    {
      q: "Tko je istraživao nalazište Hušnjakovo?",
      opts: [
        "Frane Bulić",
        "Ivan Kukuljević",
        "Dragutin Gorjanović-Kramberger",
        "Šime Ljubić"
      ],
      answer: 2,
      exp: "Kramberger je 1899. počeo istraživati krapinsko nalazište."
    },
    {
      q: "Koji je par ispravno povezan?",
      opts: [
        "paleolitik – keramika",
        "neolitik – željezni mač",
        "eneolitik – lijevanje bakra",
        "mezolitik – plug"
      ],
      answer: 2,
      exp: "Eneolitik je bakreno doba."
    },
    {
      q: "Prema čemu se određuje kraj prapovijesti?",
      opts: [
        "pojavi pisma",
        "pojavi željeza",
        "seobi naroda",
        "pojavi kršćanstva"
      ],
      answer: 0,
      exp: "Pojavom pisma počinje povijest u užemu smislu."
    }
  ],
  ultraSummary: [
    "Prapovijest završava pojavom pisma",
    "Paleolitik = lov i nomadstvo; neolitik = zemljoradnja i sela",
    "Metal donosi društvene razlike i elite",
    "Krapina: neandertalac, Kramberger, 1899.",
    "Vučedol: eneolitik, ljevači bakra, golubica"
  ],
  connections: [
    {
      topic: "Stari istok",
      why: "višak hrane vodi do prvih gradova i država"
    },
    {
      topic: "Hrvatski prostor u starome vijeku",
      why: "željeznodobne zajednice postaju Iliri iz pisanih izvora"
    }
  ]
}

// ─── Stari istok ───
const stariIstok = {
  slug: "stari-istok",
  title: "Stari istok",
  subtitle: "Mezopotamija, Egipat, Hebreji, Feničani i Perzija",
  duration: "25 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 2,
  mustKnow: [
    "Prve civilizacije nastaju uz velike rijeke: Eufrat i Tigris, Nil, Ind, Huang He",
    "Mezopotamija: gradovi-države, klinopis, zigurati; Hamurabijev zakonik (18. st. pr. Kr.)",
    "Egipat: faraon, hijeroglifi, piramide, vjera u zagrobni život, dar Nila",
    "Hebreji: monoteizam; David, Salomon, babilonsko sužanjstvo (586. – 538. pr. Kr.)",
    "Feničani: pomorci i trgovci, glasovno pismo (alfabet)",
    "Perzija: golemo carstvo podijeljeno na satrapije; Kir i Darije I."
  ],
  quickConcept: "Navodnjavanje velikih rijeka zahtijevalo je organizaciju rada. Iz te potrebe nastaju država, činovnici, zakoni i pismo. Vlast se opravdava vjerom, pa je faraon bog na zemlji, a mezopotamski vladar zastupnik bogova.",
  timeline: [
    {
      year: "oko 3200. pr. Kr.",
      event: "Klinopis u Sumeru"
    },
    {
      year: "oko 3100. pr. Kr.",
      event: "Ujedinjenje Gornjega i Donjega Egipta"
    },
    {
      year: "18. st. pr. Kr.",
      event: "Hamurabijev zakonik u Babilonu"
    },
    {
      year: "oko 1274. pr. Kr.",
      event: "Bitka kod Kadeša (Ramzes II. i Hetiti)"
    },
    {
      year: "oko 1000. pr. Kr.",
      event: "David kralj Izraela, prijestolnica Jeruzalem"
    },
    {
      year: "586. pr. Kr.",
      event: "Pad Jeruzalema i babilonsko sužanjstvo"
    },
    {
      year: "539. pr. Kr.",
      event: "Perzijski kralj Kir osvaja Babilon"
    }
  ],
  theory: [
    {
      heading: "Država i društvo",
      content: "Društvo je oblikovano kao piramida: vladar, svećenici i činovnici, vojska, obrtnici i trgovci, seljaci, robovi. Hamurabijev zakonik poznaje načelo odmazde, ali kazna ovisi o društvenome položaju. Zato je izvrstan izvor za pitanje o nejednakosti pred zakonom.",
      table: {
        headers: [
          "Civilizacija",
          "Pismo",
          "Vlast",
          "Najpoznatije dostignuće"
        ],
        rows: [
          [
            "Mezopotamija",
            "klinopis na glinenim pločicama",
            "kraljevi gradova-država, poslije carstava",
            "zakonici, šezdesetični sustav, zigurat"
          ],
          [
            "Egipat",
            "hijeroglifi na kamenu i papirusu",
            "faraon kao božanstvo",
            "piramide, mumificiranje, kalendar od 365 dana"
          ],
          [
            "Fenikija",
            "alfabet s 22 suglasnika",
            "gradovi-države (Tir, Sidon)",
            "pomorstvo, staklo, purpur, Kartaga"
          ],
          [
            "Izrael",
            "hebrejsko pismo",
            "kraljevstvo, poslije podijeljeno",
            "monoteizam, Stari zavjet"
          ],
          [
            "Perzija",
            "klinopis",
            "car i satrapi",
            "kraljevska cesta, jedinstveni novac"
          ]
        ]
      }
    },
    {
      heading: "Hebreji i monoteizam",
      content: "Prema biblijskoj predaji Mojsije je izveo Hebreje iz Egipta. David je Jeruzalem učinio prijestolnicom, a Salomon je sagradio Hram. Nakon Salomona kraljevstvo se dijeli na Izrael i Judeju. Babilonci 586. pr. Kr. ruše Hram i odvode stanovnike u sužanjstvo, a povratak dopušta perzijski kralj Kir. Za kasnije doba važni su rimsko rušenje Hrama 70. godine i raseljavanje Židova (dijaspora).",
      table: null
    },
    {
      heading: "Indija i Kina",
      content: "Q Koja je kasta u staroj Indiji obuhvaćala svećenike? | kšatrije | vajšije | šudre | =brahmani | Kastinski sustav opisuje Manuov zakonik. U Indiji Manuov zakonik određuje prava i dužnosti kasta: brahmani su svećenici, kšatrije ratnici i vladari, vajšije trgovci i zemljoradnici, a šudre sluge. Kasta se stječe rođenjem i ne mijenja se. Kinu je 221. pr. Kr. ujedinio prvi car Qin Shi Huangdi, a povezivanje obrambenih zidova početak je Velikoga kineskog zida.",
      table: null
    }
  ],
  terms: [
    {
      term: "zigurat",
      def: "stepenasti hram u Mezopotamiji"
    },
    {
      term: "teokracija",
      def: "vlast koja se opravdava božanskim podrijetlom"
    },
    {
      term: "satrapija",
      def: "pokrajina Perzijskoga Carstva kojom upravlja satrap"
    },
    {
      term: "monoteizam",
      def: "vjera u jednoga Boga"
    },
    {
      term: "politeizam",
      def: "vjera u više bogova"
    },
    {
      term: "kasta",
      def: "zatvorena društvena skupina kojoj se pripada rođenjem"
    }
  ],
  maturaPattern: "Mezopotamija se spominje u 17, a Egipat u 21 od 22 pregledana roka. Česti su ulomak zakona ili mita, pitanje o pismu i kronologija povijesti Židova.",
  taskPatterns: [
    {
      pattern: "Ulomak zakona s različitim kaznama za različite ljude",
      howToSolve: "Prepoznaj Hamurabija i zaključi da društvo nije ravnopravno."
    },
    {
      pattern: "Kronologija povijesti Židova",
      howToSolve: "Drži redoslijed: izlazak iz Egipta, David, Salomon, babilonsko sužanjstvo, rušenje Hrama 70. godine."
    }
  ],
  shortcuts: [
    "📜 Kamen iz Rosette → Napoleonov pohod na Egipat (1798. – 1801.) → Champollion 1822. čita hijeroglife",
    "👑 David pa Salomon: otac prije sina",
    "🔤 Feničani daju suglasnike, Grci dodaju samoglasnike"
  ],
  sources: [
    {
      title: "Hamurabijev zakonik, 18. st. pr. Kr. (prilagođeno)",
      text: "Ako tko slobodnomu čovjeku izbije oko, neka se i njemu izbije oko. Ako izbije oko tuđemu robu, neka plati polovicu njegove vrijednosti.",
      questions: [
        {
          q: "Što izvor govori o babilonskome društvu?",
          opts: [
            "Svi su bili jednaki pred zakonom.",
            "Ropstvo je bilo zabranjeno.",
            "Sudili su samo svećenici.",
            "Kazna je ovisila o položaju oštećenoga."
          ],
          answer: 3,
          exp: "Za istu ozljedu slobodnoga čovjeka i roba propisane su različite kazne."
        },
        {
          q: "Kojim je pismom zapisan zakonik?",
          opts: [
            "hijeroglifima",
            "klinopisom",
            "alfabetom",
            "linearom B"
          ],
          answer: 1,
          exp: "Klinopis je pismo Mezopotamije."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje iz povijesti Židova.",
      items: [
        {
          event: "Davidova vladavina",
          year: "oko 1000. pr. Kr."
        },
        {
          event: "gradnja Salomonova hrama",
          year: "10. st. pr. Kr."
        },
        {
          event: "babilonsko sužanjstvo",
          year: "586. pr. Kr."
        },
        {
          event: "rimsko rušenje Hrama",
          year: "70."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Usporedi evidenciju zaliha žita iz mezopotamskoga grada s opisom nilske poplave zapisanim za egipatsku upravu. Koju zajedničku potrebu pokazuju i što ne možeš zaključiti o političkom uređenju?",
      steps: [
        "Prepoznaj vezu između rijeke, proizvodnje hrane i uprave.",
        "Razmisli opisuje li svaki primjer istu razinu političke vlasti."
      ],
      answer: "Oba primjera pokazuju važnost bilježenja i organizacije proizvodnje. Zapis gradskog skladišta može pripadati pojedinom središtu, a egipatska uprava djelovati u okviru veće države. Samo iz tih opisa ne slijedi da su u svim razdobljima bili jednako organizirani."
    },
    {
      q: "Zašto su prve države nastale uz rijeke?",
      steps: [
        "Poplave donose plodan mulj, ali traže nasipe i kanale.",
        "Zajednički radovi traže upravu, evidenciju i pismo."
      ],
      answer: "Plodna zemlja daje višak hrane, a organizacija navodnjavanja potiče nastanak države, činovništva i pisma."
    }
  ],
  mistakes: [
    "❌ Pripisivanje alfabeta Egipćanima: glasovno pismo razvijaju Feničani",
    "❌ Zamjena babilonskoga sužanjstva i egipatskoga ropstva: babilonsko je u 6. st. pr. Kr.",
    "❌ Tvrdnja da Hamurabijev zakonik jednako kažnjava sve"
  ],
  quiz: [
    {
      q: "Koja je civilizacija proširila glasovno pismo Sredozemljem?",
      opts: [
        "egipatska",
        "fenička",
        "perzijska",
        "hetitska"
      ],
      answer: 1,
      exp: "Feničani su kao trgovci proširili alfabet."
    },
    {
      q: "Što je omogućilo čitanje egipatskih hijeroglifa?",
      opts: [
        "Hamurabijeva stela",
        "Bašćanska ploča",
        "svitci s Mrtvoga mora",
        "Kamen iz Rosette"
      ],
      answer: 3,
      exp: "Isti je tekst zapisan hijeroglifima, demotskim i grčkim pismom."
    },
    {
      q: "Tko je Židovima dopustio povratak iz Babilona?",
      opts: [
        "Kir",
        "Nabukodonozor",
        "Ramzes II.",
        "Aleksandar Veliki"
      ],
      answer: 0,
      exp: "Perzijski kralj Kir osvojio je Babilon 539. pr. Kr."
    },
    {
      q: "Kako se zvala pokrajina u Perzijskome Carstvu?",
      opts: [
        "nom",
        "polis",
        "satrapija",
        "provincija"
      ],
      answer: 2,
      exp: "Upravitelj se zvao satrap."
    }
  ],
  ultraSummary: [
    "Rijeke → višak hrane → država, zakon i pismo",
    "Mezopotamija: klinopis, zigurat, Hamurabi",
    "Egipat: faraon, hijeroglifi, zagrobni život",
    "Hebreji: monoteizam; David → Salomon → babilonsko sužanjstvo",
    "Feničani: alfabet; Perzija: satrapije"
  ],
  connections: [
    {
      topic: "Stara Grčka",
      why: "Grci preuzimaju alfabet i sukobljavaju se s Perzijom"
    },
    {
      topic: "Rim",
      why: "Rim preuzima Judeju, gdje nastaje kršćanstvo"
    }
  ]
}

// ─── Stara Grčka i helenizam ───
const staraGrcka = {
  slug: "stara-grcka",
  title: "Stara Grčka i helenizam",
  subtitle: "Polisi, demokracija, ratovi i Aleksandar Veliki",
  duration: "28 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 3,
  mustKnow: [
    "Minojska (Kreta) i mikenska kultura prethode grčkim polisima",
    "Polis je grad-država; Atena razvija demokraciju, Sparta ostaje vojnička oligarhija",
    "Reforme u Ateni: Drakon, Solon, (tiranin Pizistrat), Klisten, Periklo",
    "Grčko-perzijski ratovi: Maraton 490., Termopile i Salamina 480. pr. Kr.",
    "Peloponeski rat 431. – 404. pr. Kr.: Sparta pobjeđuje Atenu",
    "Aleksandar Veliki (336. – 323. pr. Kr.) i helenizam: spoj grčke i istočnjačke kulture"
  ],
  quickConcept: "Grčka nikada nije bila jedna država, nego skup polisa koje povezuju jezik, vjera i igre. Zajednički neprijatelj, Perzija, privremeno ih ujedinjuje, a suparništvo Atene i Sparte razdvaja. Iscrpljene polise pokorava Makedonija, a Aleksandar širi grčku kulturu do Inda.",
  timeline: [
    {
      year: "8. – 6. st. pr. Kr.",
      event: "Velika grčka kolonizacija"
    },
    {
      year: "594. pr. Kr.",
      event: "Solonove reforme: ukinuto dužničko ropstvo"
    },
    {
      year: "508. pr. Kr.",
      event: "Klistenove reforme, temelji demokracije"
    },
    {
      year: "490. pr. Kr.",
      event: "Maratonska bitka"
    },
    {
      year: "480. pr. Kr.",
      event: "Termopile i Salamina"
    },
    {
      year: "431. – 404. pr. Kr.",
      event: "Peloponeski rat"
    },
    {
      year: "338. pr. Kr.",
      event: "Bitka kod Heroneje, prevlast Makedonije"
    },
    {
      year: "323. pr. Kr.",
      event: "Smrt Aleksandra Velikog"
    }
  ],
  theory: [
    {
      heading: "Atena i Sparta",
      content: "Najčešće se traži usporedba. U Ateni građani odlučuju na narodnoj skupštini, no građani su samo slobodni odrasli muškarci s građanskim pravom. Žene, stranci (meteci) i robovi nemaju politička prava. U Sparti vlast dijele dva kralja, vijeće staraca i efori, a odgoj je podređen vojsci.",
      table: {
        headers: [
          "Obilježje",
          "Atena",
          "Sparta"
        ],
        rows: [
          [
            "Uređenje",
            "demokracija",
            "oligarhija s dvama kraljevima"
          ],
          [
            "Gospodarstvo",
            "pomorstvo, obrt, trgovina",
            "zemljoradnja koju obavljaju heloti"
          ],
          [
            "Odnos prema novcu",
            "robno-novčano gospodarstvo",
            "zazire od novca i trgovine"
          ],
          [
            "Odgoj",
            "tijelo i duh, govorništvo",
            "vojnički odgoj od sedme godine"
          ],
          [
            "Savez",
            "Delski (Atenski) pomorski savez",
            "Peloponeski savez"
          ],
          [
            "Nepravni slojevi",
            "meteci, robovi",
            "perijeci, heloti"
          ]
        ]
      }
    },
    {
      heading: "Kolonizacija i helenizam",
      content: "Uzroci su kolonizacije nedostatak obradive zemlje, prenapučenost, politički sukobi i trgovina. Posljedica je širenje grčke kulture Sredozemljem, uključujući Issu i Pharos na Jadranu. Aleksandar je pobijedio Perziju (Is 333., Gaugamela 331. pr. Kr.), a nakon njegove smrti carstvo dijele njegovi vojskovođe, dijadosi. Središte je helenističke znanosti Aleksandrija s knjižnicom i Muzejom.",
      table: null
    },
    {
      heading: "Kultura i znanost",
      content: "Filozofija: Sokrat, Platon, Aristotel. Povijest: Herodot i Tukidid. Medicina: Hipokrat, čiju zakletvu liječnici poznaju i danas. Matematika i fizika: Pitagora, Euklid, Arhimed. Kazalište: tragedija (Eshil, Sofoklo, Euripid) i komedija (Aristofan). U graditeljstvu se razlikuju tri reda prema kapitelu: dorski (jednostavan), jonski (zavojnice) i korintski (lišće akanta). Prve zabilježene olimpijske igre održane su 776. pr. Kr. u čast Zeusa.",
      table: null
    }
  ],
  terms: [
    {
      term: "polis",
      def: "grčki grad-država"
    },
    {
      term: "ostrakizam",
      def: "glasovanje kojim su Atenjani progonili osobu opasnu za demokraciju"
    },
    {
      term: "tiranida",
      def: "vlast pojedinca koji je do nje došao mimo zakona"
    },
    {
      term: "heloti",
      def: "porobljeni stanovnici koji obrađuju zemlju Spartancima"
    },
    {
      term: "helenizam",
      def: "razdoblje i kultura nastali spajanjem grčkih i istočnjačkih utjecaja"
    }
  ],
  maturaPattern: "Čest je opis dvaju polisa iz djela antičkoga pisca, uzrok kolonizacije i redoslijed atenskih uređenja. Grčki polisi spominju se u 14 od 22 pregledana roka.",
  taskPatterns: [
    {
      pattern: "Antički tekst o odgoju, skupštini ili ratnicima",
      howToSolve: "Traži ključne riječi. Vojnički odgoj i heloti upućuju na Spartu, skupština i brodovi na Atenu."
    },
    {
      pattern: "Kronologija političkih uređenja Atene",
      howToSolve: "Monarhija, aristokratska republika, Solon, tiranida Pizistrata, Klisten, Periklo, Tridesetorica (404.)."
    }
  ],
  shortcuts: [
    "🏃 Maraton prije Salamine: najprije kopno (490.), zatim more (480.)",
    "⚖️ Solon ruši dugove, Klisten daje demokraciju, Periklo joj daje zlatno doba",
    "🗡️ Filip osvaja Grčku, Aleksandar Perziju"
  ],
  sources: [
    {
      title: "Tukidid, Periklov govor (prilagođeno)",
      text: "Naše se uređenje zove demokracija jer vlast ne pripada nekolicini, nego većini. Pred zakonom su svi jednaki, a tko može učiniti dobro državi, ne sprječava ga siromaštvo.",
      questions: [
        {
          q: "Na koji se polis odnosi izvor?",
          opts: [
            "Spartu",
            "Korint",
            "Atenu",
            "Tebu"
          ],
          answer: 2,
          exp: "Periklo je vodio atensku demokraciju u 5. st. pr. Kr."
        },
        {
          q: "Koja skupina, unatoč tvrdnji iz izvora, nije sudjelovala u vlasti?",
          opts: [
            "meteci",
            "siromašni građani",
            "zemljoradnici s građanskim pravom",
            "veslači građani"
          ],
          answer: 0,
          exp: "Meteci su slobodni stranci bez političkih prava, kao što ih nisu imali ni žene ni robovi."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje iz grčke povijesti.",
      items: [
        {
          event: "Solonove reforme",
          year: "594. pr. Kr."
        },
        {
          event: "Maratonska bitka",
          year: "490. pr. Kr."
        },
        {
          event: "početak Peloponeskoga rata",
          year: "431. pr. Kr."
        },
        {
          event: "bitka kod Heroneje",
          year: "338. pr. Kr."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Zamisli dva zapisa o polisima. U prvom punopravni građani raspravljaju i glasuju u skupštini. U drugom je odgoj organiziran radi vojne službe, a dio stanovništva prisilno obrađuje zemlju. Kojim polisima pripadaju opisi i što treba provjeriti prije zaključka o političkim pravima?",
      steps: [
        "U prvom opisu razlikuj građane od svih stanovnika.",
        "U drugome poveži vojni odgoj i društvene skupine."
      ],
      answer: "Prvi opis odgovara Ateni, drugi Sparti. U Ateni prava skupštine nisu obuhvaćala žene, robove i doseljene strance. U Sparti su politička prava bila vezana uz spartijate, za razliku od helota i drugih skupina."
    },
    {
      q: "Usporedi atensku i današnju demokraciju.",
      steps: [
        "Sličnost: građani odlučuju i zakon vrijedi za sve građane.",
        "Razlika: atenska je izravna i isključuje žene, strance i robove."
      ],
      answer: "Obje počivaju na odlučivanju građana, ali atenska je bila izravna i ograničena na manji dio stanovništva."
    }
  ],
  mistakes: [
    "❌ Uvjerenje da su u Ateni svi stanovnici imali pravo glasa",
    "❌ Zamjena Drakona i Solona: Drakon je zapisao stroge zakone, Solon je ukinuo dužničko ropstvo",
    "❌ Zamjena helenskoga i helenističkoga: helenizam počinje s Aleksandrom"
  ],
  quiz: [
    {
      q: "Što je bio jedan od uzroka velike grčke kolonizacije?",
      opts: [
        "poraz od Perzije",
        "Aleksandrova smrt",
        "širenje kršćanstva",
        "nedostatak obradive zemlje"
      ],
      answer: 3,
      exp: "Uz to su djelovali prenapučenost i trgovina."
    },
    {
      q: "Koja je bitka dio grčko-perzijskih ratova?",
      opts: [
        "Heroneja",
        "Salamina",
        "Kana",
        "Akcij"
      ],
      answer: 1,
      exp: "Kod Salamine je 480. pr. Kr. grčka flota pobijedila perzijsku."
    },
    {
      q: "Tko je ukinuo dužničko ropstvo u Ateni?",
      opts: [
        "Drakon",
        "Solon",
        "Pizistrat",
        "Leonida"
      ],
      answer: 1,
      exp: "Solon je reforme proveo 594. pr. Kr."
    },
    {
      q: "Koji je grad bio najvažnije znanstveno središte helenizma?",
      opts: [
        "Sparta",
        "Troja",
        "Mikena",
        "Aleksandrija"
      ],
      answer: 3,
      exp: "Ondje su bili glasovita knjižnica i Muzej."
    }
  ],
  ultraSummary: [
    "Polisi su samostalni, povezani jezikom i vjerom",
    "Atena = demokracija i more; Sparta = vojska i heloti",
    "Maraton 490., Salamina 480., Peloponeski rat 431. – 404. pr. Kr.",
    "Heroneja 338. pr. Kr.: kraj samostalnosti polisa",
    "Aleksandar širi helenizam; središte je Aleksandrija"
  ],
  connections: [
    {
      topic: "Rim",
      why: "preuzima grčku umjetnost, vjeru i filozofiju"
    },
    {
      topic: "Hrvatski prostor u starome vijeku",
      why: "Issa i Pharos dio su grčke kolonizacije"
    }
  ]
}

// ─── Stari Rim ───
const stariRim = {
  slug: "stari-rim",
  title: "Stari Rim",
  subtitle: "Od kraljevstva i Republike do podjele i pada Carstva",
  duration: "30 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 4,
  mustKnow: [
    "Tri razdoblja: kraljevstvo (753. – 509.), Republika (509. – 27. pr. Kr.), Carstvo (27. pr. Kr. – 476.)",
    "Republika: konzuli, senat, skupštine; borba patricija i plebejaca, pučki tribuni",
    "Punski ratovi (264. – 146. pr. Kr.) Rimu daju prevlast na Sredozemlju",
    "Cezar ruši Republiku, Oktavijan August uvodi principat 27. pr. Kr.",
    "Dioklecijan: dominat i tetrarhija; Konstantin: Milanski edikt 313. i nova prijestolnica",
    "395. podjela Carstva, 476. pad Zapadnoga Rimskog Carstva"
  ],
  quickConcept: "Osvajanja su Rim obogatila, ali su uništila malog seljaka i ojačala vojskovođe. Republika zato propada u građanskim ratovima, a vlast preuzima jedan čovjek. Carstvo u 3. stoljeću zahvaća kriza, reforme je odgađaju, no Zapad propada pod unutarnjim slabostima i provalama naroda.",
  timeline: [
    {
      year: "509. pr. Kr.",
      event: "Uspostava Republike"
    },
    {
      year: "264. – 146. pr. Kr.",
      event: "Punski ratovi"
    },
    {
      year: "133. pr. Kr.",
      event: "Pokušaj agrarne reforme Tiberija Grakha"
    },
    {
      year: "73. – 71. pr. Kr.",
      event: "Spartakov ustanak"
    },
    {
      year: "44. pr. Kr.",
      event: "Ubojstvo Gaja Julija Cezara"
    },
    {
      year: "27. pr. Kr.",
      event: "Oktavijan dobiva naslov August, početak principata"
    },
    {
      year: "293.",
      event: "Dioklecijanova tetrarhija"
    },
    {
      year: "313.",
      event: "Milanski edikt"
    },
    {
      year: "395.",
      event: "Podjela Carstva"
    },
    {
      year: "410.",
      event: "Vizigoti s Alarikom pljačkaju Rim"
    },
    {
      year: "451.",
      event: "Bitka na Katalaunskim poljima: Aecije zaustavlja Atilu"
    },
    {
      year: "476.",
      event: "Pad Zapadnoga Rimskog Carstva"
    }
  ],
  theory: [
    {
      heading: "Od Republike do Carstva",
      content: "Plebejci postupno dobivaju pučke tribune (494. pr. Kr.), Zakonik dvanaest ploča (oko 450. pr. Kr.) i pristup konzulatu. Nakon punskih ratova latifundije s robovima istiskuju sitne seljake. Grakhi pokušavaju podijeliti državnu zemlju, ali stradaju. Marijeva reforma vojske veže vojnike uz zapovjednike. Slijede Saveznički rat, Sulina diktatura, Spartakov ustanak, Katilinina urota i prvi trijumvirat (Cezar, Pompej i Kras, 60. pr. Kr.).",
      table: {
        headers: [
          "Oblik vlasti",
          "Obilježje",
          "Vladar"
        ],
        rows: [
          [
            "Republika",
            "dva konzula na godinu dana, senat",
            "nema jednoga vladara"
          ],
          [
            "Principat",
            "car kao prvi građanin, ustanove Republike formalno ostaju",
            "August"
          ],
          [
            "Dominat",
            "car kao gospodar, dvorski ceremonijal",
            "Dioklecijan"
          ],
          [
            "Tetrarhija",
            "vlast četvorice: dva augusta i dva cezara",
            "Dioklecijan"
          ]
        ]
      }
    },
    {
      heading: "Kriza i reforme",
      content: "Dioklecijan (284. – 305.) dijeli upravu, uvodi tetrarhiju i Ediktom o cijenama pokušava zaustaviti inflaciju. Budući da je cijene odredio zakonom, roba nestaje s tržnica i raste crno tržište. Konstantin prijestolnicu 330. premješta u Konstantinopol. Teodozije 380. kršćanstvo čini državnom vjerom, a nakon njegove smrti 395. Carstvo je trajno podijeljeno.",
      table: null
    },
    {
      heading: "Kršćanstvo",
      content: "Kršćanstvo nastaje u Judeji u 1. stoljeću, a šire ga apostoli, osobito Petar i Pavao. Progoni proizlaze iz odbijanja štovanja cara. Milanski edikt dopušta slobodu vjere, a Nicejski sabor 325. osuđuje arijanstvo.",
      table: null
    },
    {
      heading: "Seoba naroda i pad Zapada",
      content: "Dolazak Huna oko 375. pokreće germanske narode prema granicama Carstva. Vizigoti 410. pljačkaju Rim i odlaze u Galiju i Hispaniju, a Vandali prelaze u sjevernu Afriku i 455. također pljačkaju Rim. Aecije 451. s germanskim saveznicima zaustavlja Hune u Galiji. Odoakar 476. svrgava posljednjega zapadnog cara Romula Augustula.",
      table: null
    }
  ],
  terms: [
    {
      term: "patriciji i plebejci",
      def: "povlašteni rodovi i puk u Republici"
    },
    {
      term: "latifundija",
      def: "velik posjed koji obrađuju robovi"
    },
    {
      term: "romanizacija",
      def: "prihvaćanje latinskoga jezika i rimskoga načina života"
    },
    {
      term: "kolonat",
      def: "sustav u kojemu je zakupnik (kolon) vezan uz zemlju"
    },
    {
      term: "limes",
      def: "utvrđena granica Carstva"
    }
  ],
  maturaPattern: "Česti su izvori o svakodnevici i vlasti, posljedice Dioklecijanovih mjera, karta podjele 395. i kronologija kasne Republike.",
  taskPatterns: [
    {
      pattern: "Karta s godinom 395.",
      howToSolve: "Podjela na Istočno i Zapadno Carstvo. Ne miješaj je s crkvenim raskolom 1054."
    },
    {
      pattern: "Posljedica careve odluke",
      howToSolve: "Prvo odredi problem koji je odluka trebala riješiti, zatim što se stvarno dogodilo."
    }
  ],
  shortcuts: [
    "🗓️ 313. dopušteno, 380. obvezno: Konstantin pa Teodozije",
    "👥 Tetrarhija = tetra = četiri",
    "⚔️ Kasna Republika: Saveznički rat → Spartak → Katilina → trijumvirat"
  ],
  sources: [
    {
      title: "Milanski edikt, 313. (prilagođeno)",
      text: "Odlučili smo kršćanima i svima drugima dati slobodu da slijede vjeru koju tko želi. Mjesta na kojima su se kršćani prije okupljali neka im se vrate bez naplate.",
      questions: [
        {
          q: "Što je izravna posljedica dokumenta?",
          opts: [
            "prestanak progona kršćana",
            "podjela Carstva",
            "zabrana poganskih kultova",
            "crkveni raskol"
          ],
          answer: 0,
          exp: "Edikt daje slobodu svim vjerama. Druge kultove zabranjuje tek Teodozije."
        },
        {
          q: "Koji se car povezuje s dokumentom?",
          opts: [
            "Dioklecijan",
            "Neron",
            "Konstantin",
            "Trajan"
          ],
          answer: 2,
          exp: "Edikt se veže uz Konstantina i Licinija."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje iz rimske povijesti.",
      items: [
        {
          event: "Spartakov ustanak",
          year: "73. pr. Kr."
        },
        {
          event: "prvi trijumvirat",
          year: "60. pr. Kr."
        },
        {
          event: "Cezarovo ubojstvo",
          year: "44. pr. Kr."
        },
        {
          event: "početak Augustova principata",
          year: "27. pr. Kr."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Na jednoj odluci postoje imena dvojice konzula, a druga naglašava Augustovu vlast. Što moraš provjeriti prije nego što ih pripišeš Republici odnosno principatu?",
      steps: [
        "Usporedi datum, naziv ustanove i stvarnog nositelja ovlasti.",
        "Provjeri je li stara ustanova mogla opstati nakon promjene poretka."
      ],
      answer: "Konzuli su postojali i u doba careva. Datum i raspodjela ovlasti ključni su za razlikovanje Republike od principata. Augustova vodeća uloga od 27. pr. Kr. može biti spojena sa zadržavanjem republikanskih ustanova."
    },
    {
      q: "Zašto je Republika propala nakon velikih osvajanja?",
      steps: [
        "Osvajanja donose robove i latifundije, a sitni seljak propada.",
        "Vojska postaje odana vojskovođama.",
        "Sukobi vojskovođa prerastaju u građanske ratove."
      ],
      answer: "Osiromašenje seljaka i jačanje vojskovođa doveli su do građanskih ratova i vlasti pojedinca."
    }
  ],
  mistakes: [
    "❌ Tvrdnja da je Milanski edikt učinio kršćanstvo državnom vjerom (to je učinjeno 380.)",
    "❌ Nazivanje Cezara prvim rimskim carem: prvi je August",
    "❌ Zamjena 395. (podjela) i 476. (pad Zapada)"
  ],
  quiz: [
    {
      q: "Koji je oblik vladavine uveo August?",
      opts: [
        "dominat",
        "tetrarhiju",
        "principat",
        "diktaturu"
      ],
      answer: 2,
      exp: "Princeps znači prvi građanin."
    },
    {
      q: "Što je bila posljedica Edikta o cijenama?",
      opts: [
        "širenje crnoga tržišta",
        "pad crnoga tržišta",
        "ukidanje poreza",
        "kraj robovlasništva"
      ],
      answer: 0,
      exp: "Trgovci nisu htjeli prodavati po propisanim cijenama."
    },
    {
      q: "Tko je štitio prava plebejaca?",
      opts: [
        "konzul",
        "cenzor",
        "pretor",
        "pučki tribun"
      ],
      answer: 3,
      exp: "Tribun je mogao uložiti veto."
    },
    {
      q: "Koji događaj označuje kraj staroga vijeka?",
      opts: [
        "Milanski edikt",
        "pad Zapadnoga Rimskog Carstva",
        "smrt Augusta",
        "podjela Carstva"
      ],
      answer: 1,
      exp: "Uzima se 476. godina."
    },
    {
      q: "Protiv koga je Rim vodio punske ratove?",
      opts: [
        "Grka",
        "Kartažana",
        "Perzijanaca",
        "Gala"
      ],
      answer: 1,
      exp: "Kartagu su osnovali Feničani, latinski Poeni."
    },
    {
      q: "Koji je narod iz sjeverne Afrike 455. opljačkao Rim?",
      opts: [
        "Huni",
        "Franci",
        "Langobardi",
        "Vandali"
      ],
      answer: 3,
      exp: "Vizigoti su Rim opljačkali ranije, 410."
    }
  ],
  ultraSummary: [
    "Kraljevstvo → Republika (509.) → Carstvo (27. pr. Kr.)",
    "Osvajanja → latifundije → građanski ratovi → vlast pojedinca",
    "August: principat; Dioklecijan: dominat i tetrarhija",
    "313. sloboda vjere, 380. državna vjera",
    "395. podjela, 476. pad Zapada"
  ],
  connections: [
    {
      topic: "Hrvatski prostor u starome vijeku",
      why: "Dalmacija i Panonija bile su rimske provincije"
    },
    {
      topic: "Rani srednji vijek",
      why: "na tlu Carstva nastaju germanske države, a Istok živi kao Bizant"
    }
  ]
}

// ─── Hrvatski prostor u starome vijeku ───
const hrvatskiProstorUStaromeVijeku = {
  slug: "hrvatski-prostor-u-starome-vijeku",
  title: "Hrvatski prostor u starome vijeku",
  subtitle: "Iliri, grčke kolonije, rimske provincije i Salona",
  duration: "22 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 5,
  mustKnow: [
    "Ilirska plemena: Histri, Liburni, Delmati, Japodi, Ardijejci; Panonci na sjeveru",
    "Grčke kolonije: Issa (Vis), Pharos (Stari Grad na Hvaru), Tragurion (Trogir), Epetion (Stobreč)",
    "Ilirsko-rimski ratovi počinju 229. pr. Kr. zbog gusarenja (kraljica Teuta)",
    "Batonov ustanak 6. – 9.; nakon njega Ilirik se dijeli na Dalmaciju i Panoniju",
    "Salona je središte provincije Dalmacije, a u blizini nastaje Dioklecijanova palača",
    "Romanizacija: ceste, gradovi, latinski jezik, a od 3. i 4. st. i kršćanstvo"
  ],
  quickConcept: "Jadran je mjesto susreta: Iliri drže obalu i zaleđe, Grci osnivaju trgovačke naseobine, a Rim u nekoliko ratova osvaja sve. Rimska vlast donosi ceste, gradove i latinski jezik, čiji su tragovi vidljivi i danas u Puli, Splitu i Zadru.",
  timeline: [
    {
      year: "početak 4. st. pr. Kr.",
      event: "Sirakužani osnivaju Issu",
      hr: true
    },
    {
      year: "385./384. pr. Kr.",
      event: "Grci s Parosa osnivaju Pharos",
      hr: true
    },
    {
      year: "229. pr. Kr.",
      event: "Prvi ilirsko-rimski rat, kraljica Teuta",
      hr: true
    },
    {
      year: "168. pr. Kr.",
      event: "Poraz ilirskoga kralja Gencija",
      hr: true
    },
    {
      year: "6. – 9.",
      event: "Batonov ustanak",
      hr: true
    },
    {
      year: "oko 305.",
      event: "Dioklecijan se povlači u palaču kraj Salone",
      hr: true
    },
    {
      year: "početak 7. st.",
      event: "Propast Salone u avarsko-slavenskim provalama",
      hr: true
    }
  ],
  theory: [
    {
      heading: "Iliri i Grci",
      content: "Iliri nisu bili jedna država. Liburni su bili vrsni pomorci, a Delmati ratnici po kojima je nazvana Dalmacija. Naselja su im gradine, a plijen s mora važan izvor prihoda. Upravo su napadi na trgovce bili povod rimskomu napadu na kraljicu Teutu. Starogradsko polje na Hvaru, nekadašnji Pharos, pod zaštitom je UNESCO-a zbog očuvane grčke podjele zemljišta. Iz borbe Isse i Ilira potječe i rani trajni savez Isse s Rimom.",
      table: null
    },
    {
      heading: "Rimska vlast",
      content: "Nakon gušenja ustanka dvojice Batona Ilirik se dijeli na provincije Dalmaciju i Panoniju. Vojnici, trgovci i ceste šire latinski jezik. U Puli je sačuvan amfiteatar, u Zadru forum, a u Splitu carska palača.",
      table: {
        headers: [
          "Antički naziv",
          "Današnje mjesto",
          "Po čemu ga pamtimo"
        ],
        rows: [
          [
            "Salona",
            "Solin",
            "središte Dalmacije, biskupi Venancije i Domnio"
          ],
          [
            "Siscia",
            "Sisak",
            "središte Panonije, kovnica novca, sv. Kvirin"
          ],
          [
            "Iader",
            "Zadar",
            "rimska kolonija, forum"
          ],
          [
            "Mursa",
            "Osijek",
            "rimska kolonija u Panoniji"
          ],
          [
            "Cibalae",
            "Vinkovci",
            "rodno mjesto careva Valentinijana i Valensa"
          ],
          [
            "Narona",
            "Vid kraj Metkovića",
            "Augusteum s kipovima careva"
          ],
          [
            "Andautonija",
            "Ščitarjevo",
            "municipij kraj Zagreba"
          ],
          [
            "Pola",
            "Pula",
            "amfiteatar, Augustov hram"
          ],
          [
            "Aquae Iasae",
            "Varaždinske Toplice",
            "lječilište"
          ]
        ]
      }
    }
  ],
  terms: [
    {
      term: "castrum",
      def: "rimski vojni logor"
    },
    {
      term: "municipij",
      def: "grad kojemu je Rim dao samoupravu"
    },
    {
      term: "kolonija (rimska)",
      def: "grad naseljen rimskim građanima, često isluženim vojnicima"
    },
    {
      term: "ilirska gradina",
      def: "utvrđeno naselje na uzvisini"
    }
  ],
  maturaPattern: "Iliri i antički gradovi spominju se u 20 od 22 pregledana roka. Traže se antički nazivi gradova, uzroci sukoba s Rimom i posljedice Batonova ustanka.",
  taskPatterns: [
    {
      pattern: "Opis grada i pitanje o antičkome nazivu",
      howToSolve: "Nauči tablicu i poveži grad sa svecem, ustanovom ili spomenikom."
    },
    {
      pattern: "Tekst o Teuti",
      howToSolve: "Uzrok rata je gusarenje, a posljedica prodor Rima na istočni Jadran."
    }
  ],
  shortcuts: [
    "🏙️ Mursa, Siscia i Cibalae su na sjeveru (Panonija), a Salona, Narona i Iader uz more (Dalmacija)",
    "🌊 Issa je sirakuška, Pharos je parski (Pharos – Paros)",
    "⚔️ Baton 6. – 9. → podjela Ilirika"
  ],
  sources: [
    {
      title: "Opis prema Polibiju, 2. st. pr. Kr. (prilagođeno)",
      text: "Kraljica je poslanicima obećala da njezina država Rimljanima neće nanositi štetu. No dodala je da kraljevi nemaju običaj braniti svojim podanicima da se okoriste na moru.",
      questions: [
        {
          q: "Na što se odnosi posljednja rečenica?",
          opts: [
            "gusarenje",
            "ribolov",
            "grčku kolonizaciju",
            "trgovinu robljem u Rimu"
          ],
          answer: 0,
          exp: "Stjecanje koristi na moru znači pljačku brodova."
        },
        {
          q: "Što je uslijedilo nakon neuspjeha pregovora?",
          opts: [
            "Iliri su osvojili Italiju.",
            "Issa je napala Rim.",
            "Rim je započeo rat protiv Ilira.",
            "Teuta je postala rimska saveznica."
          ],
          answer: 2,
          exp: "Prvi ilirsko-rimski rat izbio je 229. pr. Kr."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje na istočnome Jadranu.",
      items: [
        {
          event: "osnutak Pharosa",
          year: "385./384. pr. Kr."
        },
        {
          event: "Teutin rat s Rimom",
          year: "229. pr. Kr."
        },
        {
          event: "Batonov ustanak",
          year: "6. – 9."
        },
        {
          event: "gradnja Dioklecijanove palače",
          year: "oko 300."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Navedi dva primjera romanizacije i objasni njihovu važnost.",
      steps: [
        "Ceste i gradovi povezuju obalu i unutrašnjost.",
        "Latinski jezik postaje jezik uprave i svakodnevice."
      ],
      answer: "Ceste i gradovi promijenili su način života, a latinski je ostao temelj pismenosti i nakon pada Rima."
    }
  ],
  mistakes: [
    "❌ Izjednačavanje starih Ilira s ilircima iz 19. stoljeća",
    "❌ Zamjena Salone i Splita: Split se razvija iz Dioklecijanove palače",
    "❌ Smještanje Murse u Dalmaciju: nalazi se u Panoniji"
  ],
  quiz: [
    {
      q: "Koji se grad u antici zvao Mursa?",
      opts: [
        "Sisak",
        "Vinkovci",
        "Osijek",
        "Solin"
      ],
      answer: 2,
      exp: "Vinkovci su Cibalae, a Sisak Siscia."
    },
    {
      q: "Što je uslijedilo nakon sloma Batonova ustanka?",
      opts: [
        "podjela Ilirika na Dalmaciju i Panoniju",
        "odlazak Rimljana",
        "osnutak Isse",
        "Teutina vladavina"
      ],
      answer: 0,
      exp: "Rim je tako učvrstio nadzor."
    },
    {
      q: "Tko je osnovao Issu?",
      opts: [
        "Rimljani",
        "Atenjani",
        "Spartanci",
        "Sirakužani"
      ],
      answer: 3,
      exp: "Osnovao ju je tiranin Dionizije Stariji."
    },
    {
      q: "Koja je bila središnja luka i upravni centar provincije Dalmacije?",
      opts: [
        "Iader",
        "Salona",
        "Narona",
        "Pola"
      ],
      answer: 1,
      exp: "Salona je današnji Solin."
    }
  ],
  ultraSummary: [
    "Iliri su plemena, ne jedinstvena država",
    "Issa – Sirakuza; Pharos – Paros",
    "Teuta i gusarenje → 229. pr. Kr. rat s Rimom",
    "Baton 6. – 9. → Dalmacija i Panonija",
    "Salona = Solin, Siscia = Sisak, Mursa = Osijek"
  ],
  connections: [
    {
      topic: "Stari Rim",
      why: "provincije dijele sudbinu Carstva"
    },
    {
      topic: "Hrvatska u ranome srednjem vijeku",
      why: "nakon propasti Salone dolaze Slaveni i Hrvati"
    }
  ]
}

export const module01 = {
  slug: "prapovijest-i-stari-vijek",
  title: "Prapovijest i stari vijek",
  subtitle: "Od prvih ljudi do pada Zapadnoga Rimskog Carstva (11 bodova)",
  icon: "🏛️",
  color: "#fb923c",
  colorDim: "rgba(251,146,60,.08)",
  order: 1,
  chapters: [prapovijest, stariIstok, staraGrcka, stariRim, hrvatskiProstorUStaromeVijeku],
}
