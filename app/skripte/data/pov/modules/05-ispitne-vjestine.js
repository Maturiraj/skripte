/**
 * Skripte — Povijest
 * Modul 05: Ispitne vještine
 * Područja prate NCVVO ispitni katalog 2026./2027. Izvori: ../IZVORI.md
 * Zadatci su autorski; nisu preuzeti iz provedenih ispita.
 */

// ─── Izvori, karte i karikature ───
const izvoriKarteKarikature = {
  slug: "izvori-karte-karikature",
  title: "Izvori, karte i karikature",
  subtitle: "Kako čitati polazni materijal u zadatcima 1 – 46",
  duration: "20 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 1,
  mustKnow: [
    "Ispit ima 47 zadataka, 66 bodova i traje 135 minuta",
    "30 zadataka višestrukoga izbora (30 bodova) i 8 kronologija (8 bodova)",
    "8 zadataka uz polazni sadržaj s po dva pitanja (16 bodova)",
    "Zadatak 47: produženi odgovor (12 bodova)",
    "Najviše bodova nosi razdoblje nakon 1918.: 27 od 66",
    "Netočan odgovor donosi 0 bodova, bez kaznenih bodova: ne ostavljaj prazno"
  ],
  quickConcept: "Velik dio zadataka ima izvor, sliku ili kartu. Odgovor je često spoj onoga što vidiš i onoga što znaš. Zato najprije pročitaj pitanje, zatim podatke o izvoru, a tek onda sadržaj.",
  timeline: [],
  theory: [
    {
      heading: "Pet pitanja za svaki izvor",
      content: "Tko ga je stvorio, kada, komu je namijenjen, zašto je nastao i što prešućuje. Primarni izvor nastaje u vrijeme događaja, a sekundarni poslije, na temelju drugih izvora. Pristranost ne čini izvor beskorisnim: ona je podatak o autoru.",
      table: {
        headers: [
          "Vrsta",
          "Prvo pogledaj",
          "Zamka"
        ],
        rows: [
          [
            "Tekst",
            "tko su mi, a tko oni; ključne pojmove",
            "odgovor koji je točan, ali se ne odnosi na izvor"
          ],
          [
            "Karikatura",
            "natpise, simbole, godinu",
            "doslovno tumačenje pretjerivanja"
          ],
          [
            "Plakat",
            "komu se obraća, boje, vođu",
            "zanemarivanje svrhe"
          ],
          [
            "Zemljovid",
            "legendu, granice, strelice",
            "današnje granice u staroj karti"
          ],
          [
            "Tablica i grafikon",
            "mjerne jedinice, najveću promjenu",
            "zaključak bez podatka"
          ]
        ]
      }
    },
    {
      heading: "Simboli u karikaturama",
      content: "Medvjed je Rusija ili SSSR, lav ili John Bull Velika Britanija, Ujak Sam SAD, Marianne ili pijetao Francuska, orao Njemačka. Turban i fes često označuju Osmansko Carstvo.",
      table: null
    },
    {
      heading: "Koliko bodova treba za ocjenu",
      content: "Pragovi NCVVO-a za školsku godinu 2026./2027. zadani su unaprijed.",
      table: {
        headers: [
          "Ocjena",
          "Riješenost",
          "Bodovi od 66"
        ],
        rows: [
          [
            "dovoljan (2)",
            "od 30 %",
            "od 19,80"
          ],
          [
            "dobar (3)",
            "od 50 %",
            "od 33,00"
          ],
          [
            "vrlo dobar (4)",
            "od 70 %",
            "od 46,20"
          ],
          [
            "odličan (5)",
            "od 85 %",
            "od 56,10"
          ]
        ]
      }
    }
  ],
  terms: [
    {
      term: "primarni izvor",
      def: "nastao u vrijeme događaja"
    },
    {
      term: "sekundarni izvor",
      def: "nastao naknadno, na temelju drugih izvora"
    },
    {
      term: "perspektiva",
      def: "gledište s kojega autor prikazuje događaj"
    },
    {
      term: "kontekst",
      def: "okolnosti nastanka izvora"
    }
  ],
  maturaPattern: "Struktura ispita objavljena je u katalogu za 2026./2027.: 9 zadataka iz prapovijesti i staroga vijeka, 11 iz srednjega i ranoga novog, 13 iz razdoblja do 1918. i 14 nakon 1918.",
  taskPatterns: [
    {
      pattern: "Čiju perspektivu opisuje izvor?",
      howToSolve: "Podcrtaj zamjenice i vrijednosne riječi, zatim isključi one koji bi događaj opisali suprotno."
    },
    {
      pattern: "Uzrok ili posljedica?",
      howToSolve: "Pazi na riječ neposredna. Neposredna posljedica dolazi odmah i izravno, bez međukoraka."
    }
  ],
  shortcuts: [
    "⏱️ Okvirno: 85 minuta za zadatke 1 – 46, 35 za zadatak 47, 15 za provjeru",
    "🔍 Najprije pitanje, zatim izvor",
    "✂️ Ukloni dva sigurno netočna odgovora, tek onda biraj"
  ],
  sources: [
    {
      title: "Povelja Kulina bana iz 1189. · analiza parafraze",
      text: "Bosanski ban Kulin 1189. obećava dubrovačkim trgovcima slobodno kretanje i sigurnost na području pod njegovom vlašću. Parafraza odabrane odredbe Povelje, prema Hrvatskoj enciklopediji.",
      questions: [
        {
          q: "Što se neposredno može zaključiti iz sadržaja odredbe?",
          opts: [
            "Trgovinski odnosi bili su uređeni jamstvom bosanskoga bana.",
            "Trgovina se odvijala samo u Dubrovniku.",
            "Povelja nabraja sve proizvode dubrovačkih trgovaca.",
            "Jamstvo se odnosilo na sve europske trgovce."
          ],
          answer: 0,
          exp: "U odredbi su nositelj vlasti, korisnici jamstva i cilj razabirljivi. Sama odredba ne govori o cjelokupnom opsegu trgovine."
        },
        {
          q: "Koji bi izvor pomogao provjeriti je li se odredba primjenjivala?",
          opts: [
            "Kasniji udžbenik bez izvora.",
            "Zapisi trgovaca ili sporovi o prolasku na području Bosne nakon 1189.",
            "Popis suvremenih granica.",
            "Tekst povelje bez podataka o stvarnim putovanjima."
          ],
          answer: 1,
          exp: "Povelja pokazuje što je obećano. Zapisi o putovanjima ili sporovima daju neovisne dokaze o primjeni."
        }
      ]
    },
    {
      title: "Dva opisa istoga događaja, 1848. (primjer za vježbu)",
      text: "Prvi: Naša je hrabra vojska prešla Dravu da obrani zakonitoga kralja i prava domovine. Drugi: Pobunjeni ban provalio je u našu zemlju i pogazio njezine zakone.",
      questions: [
        {
          q: "Čija je perspektiva u drugome opisu?",
          opts: [
            "hrvatska",
            "francuska",
            "mletačka",
            "mađarska"
          ],
          answer: 3,
          exp: "Bana naziva pobunjenikom, a zemlju u koju ulazi našom."
        },
        {
          q: "O kojemu je događaju riječ?",
          opts: [
            "o opsadi Sigeta",
            "o Jelačićevu pohodu na Ugarsku",
            "o Rakovičkoj buni",
            "o bitki kod Mohača"
          ],
          answer: 1,
          exp: "Prelazak Drave u rujnu 1848. početak je pohoda."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj dokumente.",
      items: [
        {
          event: "Zlatna bula Andrije II.",
          year: "1222."
        },
        {
          event: "Cetingradska isprava",
          year: "1527."
        },
        {
          event: "Hrvatsko-ugarska nagodba",
          year: "1868."
        },
        {
          event: "Vidovdanski ustav",
          year: "1921."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Zašto je pristran izvor ipak vrijedan povjesničaru?",
      steps: [
        "Pokazuje stavove i ciljeve autora.",
        "Usporedba s drugim izvorima otkriva razlike."
      ],
      answer: "Pristranost otkriva kako je sudionik vidio događaj ili što je želio postići."
    }
  ],
  mistakes: [
    "❌ Biranje općenito točne tvrdnje koja ne proizlazi iz izvora",
    "❌ Zanemarivanje godine ispod slike",
    "❌ Označavanje dvaju odgovora: zadatak tada nosi 0 bodova"
  ],
  quiz: [
    {
      q: "Koliko bodova nosi zadatak 47?",
      opts: [
        "6",
        "12",
        "8",
        "16"
      ],
      answer: 1,
      exp: "Raspodjela je 6 + 3 + 3."
    },
    {
      q: "Koji je od navedenih primarni izvor za 1848.?",
      opts: [
        "udžbenik iz 2020.",
        "dokumentarni film",
        "enciklopedija",
        "proglas iz ožujka 1848."
      ],
      answer: 3,
      exp: "Nastao je u vrijeme događaja."
    },
    {
      q: "Koju državu u karikaturama najčešće simbolizira medvjed?",
      opts: [
        "Rusiju ili SSSR",
        "SAD",
        "Francusku",
        "Njemačku"
      ],
      answer: 0,
      exp: "Simbol je u uporabi stoljećima."
    },
    {
      q: "Što znači neposredna posljedica?",
      opts: [
        "dogodila se prije događaja",
        "dogodila se stoljeće poslije",
        "izravno proizlazi iz događaja",
        "nije povezana s događajem"
      ],
      answer: 2,
      exp: "Traži prvi izravni učinak."
    }
  ],
  ultraSummary: [
    "47 zadataka, 66 bodova, 135 minuta",
    "Tko, kada, komu, zašto, što nedostaje",
    "Prvo pitanje, zatim izvor",
    "Nakon 1918. = 27 bodova",
    "Ništa ne ostavljaj prazno"
  ],
  connections: [
    {
      topic: "Kronologija",
      why: "osam bodova koje možeš osigurati"
    },
    {
      topic: "Zadatak 47",
      why: "isti postupak u dužemu odgovoru"
    }
  ]
}

// ─── Kronologija ───
const kronologija = {
  slug: "kronologija",
  title: "Kronologija",
  subtitle: "Kako riješiti osam zadataka s nizovima",
  duration: "18 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 2,
  mustKnow: [
    "Osam zadataka traži točan niz četiriju događaja",
    "Pri nizanju je važniji redoslijed od točnoga nadnevka",
    "Razlikuj stoljeća: 9. stoljeće su godine 801. – 900.",
    "Godine prije Krista broje se unatrag: 490. je prije 480. pr. Kr.",
    "Traži prvi i posljednji događaj, time obično otpadaju dva odgovora",
    "Uči u uzročnim lancima, ne u popisima"
  ],
  quickConcept: "Ne moraš znati sva četiri nadnevka. Dovoljno je sigurno smjestiti dva događaja i provjeriti koji ih nizovi krše. Uzrok uvijek dolazi prije posljedice.",
  timeline: [],
  theory: [
    {
      heading: "Uzročni lanci koje vrijedi znati",
      content: "",
      table: {
        headers: [
          "Tema",
          "Lanac"
        ],
        rows: [
          [
            "Rim",
            "Saveznički rat → Spartak → Katilina → prvi trijumvirat → Cezar → August"
          ],
          [
            "Hrvatski vladari",
            "Trpimir → Branimir → Tomislav → Držislav → Krešimir IV. → Zvonimir → Koloman"
          ],
          [
            "Hrvatska i Osmanlije",
            "Krbava → Mohač → Cetin → Siget → Sisak → Karlovci"
          ],
          [
            "19. stoljeće u Hrvatskoj",
            "Preporod → Zahtijevanja → Bach → Nagodba → Khuen → novi kurs"
          ],
          [
            "Put u II. svj. rat",
            "Versailles → kriza → Hitler → Anschluss → München → pakt → Poljska"
          ],
          [
            "1941.",
            "puč → travanjski rat → NDH → Rimski ugovori → Sisački odred"
          ],
          [
            "Socijalistička Jugoslavija",
            "izbori → Informbiro → samoupravljanje → Ranković → proljeće → ustav"
          ],
          [
            "Neovisnost",
            "izbori → Božićni ustav → referendum → neovisnost → Vukovar → priznanje"
          ]
        ]
      }
    },
    {
      heading: "Postupak",
      content: "Prvo označi najstariji i najmlađi događaj. Zatim prekriži nizove koji ih ne stavljaju na rub. Na kraju usporedi preostala dva niza i provjeri samo mjesto na kojemu se razlikuju.",
      table: null
    }
  ],
  terms: [
    {
      term: "lenta vremena",
      def: "crta s događajima poredanima kronološki"
    },
    {
      term: "terminus",
      def: "godina koja služi kao siguran oslonac"
    }
  ],
  maturaPattern: "U osam zadataka iz kronologije možeš dobiti osam bodova. Prema NCVVO-ovoj analizi ispita 2013. – 2015. od 30 takvih zadataka 14 je bilo teško, 13 srednje teško, a samo 3 lagana. Prema katalogu dolaze iz svih područja: 1, 2, 3 i 2 zadatka.",
  taskPatterns: [
    {
      pattern: "Dva niza razlikuju se samo u sredini",
      howToSolve: "Provjeri samo ta dva događaja, ostalo je već riješeno."
    },
    {
      pattern: "Lenta vremena s upitnikom",
      howToSolve: "Smjesti ponuđene događaje u razmak između susjednih godina."
    }
  ],
  shortcuts: [
    "📌 Zapamti oslonce: 476., 1102., 1492., 1526., 1789., 1848., 1868., 1918., 1945., 1991.",
    "🔙 Pr. Kr.: veći broj je stariji"
  ],
  sources: [
    {
      title: "Bilješka učenika (primjer za vježbu)",
      text: "Tomislav je vladao početkom 10. stoljeća. Krešimir je vladao nakon što je Crkva podijeljena, a Zvonimir nakon Krešimira. Držislav je dobio kraljevske oznake prije 1000. godine.",
      questions: [
        {
          q: "Koji je vladar prema bilješci drugi po redu?",
          opts: [
            "Tomislav",
            "Krešimir",
            "Držislav",
            "Zvonimir"
          ],
          answer: 2,
          exp: "Držislav vlada krajem 10. stoljeća, dakle prije raskola 1054."
        },
        {
          q: "Koji oslonac autor koristi za Krešimira?",
          opts: [
            "crkveni raskol",
            "hidžru",
            "Verdunski ugovor",
            "Zlatnu bulu"
          ],
          answer: 0,
          exp: "Raskol je bio 1054., a Krešimir vlada od 1058."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje iz svih razdoblja.",
      items: [
        {
          event: "pad Zapadnoga Rimskog Carstva",
          year: "476."
        },
        {
          event: "Kolomanova krunidba",
          year: "1102."
        },
        {
          event: "Mohačka bitka",
          year: "1526."
        },
        {
          event: "ukidanje kmetstva u Hrvatskoj",
          year: "1848."
        }
      ]
    },
    {
      q: "Poredaj događaje iz hrvatske povijesti 20. stoljeća.",
      items: [
        {
          event: "Vidovdanski ustav",
          year: "1921."
        },
        {
          event: "Banovina Hrvatska",
          year: "1939."
        },
        {
          event: "hrvatsko proljeće",
          year: "1971."
        },
        {
          event: "međunarodno priznanje",
          year: "1992."
        }
      ]
    },
    {
      q: "Poredaj događaje iz europske povijesti.",
      items: [
        {
          event: "Westfalski mir",
          year: "1648."
        },
        {
          event: "pad Bastille",
          year: "1789."
        },
        {
          event: "ujedinjenje Njemačke",
          year: "1871."
        },
        {
          event: "Versajski ugovor",
          year: "1919."
        }
      ]
    },
    {
      q: "Poredaj događaje hladnoga rata.",
      items: [
        {
          event: "blokada Berlina",
          year: "1948."
        },
        {
          event: "Korejski rat",
          year: "1950."
        },
        {
          event: "Kubanska kriza",
          year: "1962."
        },
        {
          event: "pad Berlinskoga zida",
          year: "1989."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Zašto prividno dobar slijed „gospodarska kriza → pad vlade → smanjenje povjerenja” još ne dokazuje uzrok?",
      steps: [
        "Odvoji vremenski redoslijed od uzročne veze.",
        "Navedi dokaz koji bi pokazao kako kriza doprinosi političkoj promjeni."
      ],
      answer: "Treba opisati odnos između događaja i provjeriti ga, recimo zapisnikom o gubitku potpore vladi nakon nezaposlenosti i prosvjeda. Isti redoslijed sam po sebi ostavlja otvorenima druge uzroke."
    },
    {
      q: "U nizu su Krbavska bitka, Zadarski mir, opsada Sigeta i Mohačka bitka. Poredaj ih i objasni kojim osloncem.",
      steps: [
        "Zadarski je mir u 14. stoljeću.",
        "Krbava 1493., Mohač 1526., Siget 1566."
      ],
      answer: "Zadarski mir → Krbava → Mohač → Siget; oslonac je Mohač kao kraj Jagelovića."
    }
  ],
  mistakes: [
    "❌ Računanje 490. pr. Kr. kao mlađe od 480. pr. Kr.",
    "❌ Učenje datuma bez uzroka i posljedice",
    "❌ Provjera svih četiriju nizova od početka umjesto uklanjanja"
  ],
  quiz: [
    {
      q: "U kojemu je stoljeću 1102. godina?",
      opts: [
        "u 10.",
        "u 11.",
        "u 13.",
        "u 12."
      ],
      answer: 3,
      exp: "Dvanaesto stoljeće traje od 1101. do 1200."
    },
    {
      q: "Koji je događaj najstariji?",
      opts: [
        "Peloponeski rat",
        "Maratonska bitka",
        "bitka kod Heroneje",
        "Aleksandrova smrt"
      ],
      answer: 1,
      exp: "Maraton je 490. pr. Kr."
    },
    {
      q: "Što je prvo pri rješavanju niza?",
      opts: [
        "izračunati razmake",
        "odrediti rubne događaje",
        "čitati odgovor A",
        "tražiti hrvatski događaj"
      ],
      answer: 1,
      exp: "Rubni događaji uklanjaju najviše nizova."
    },
    {
      q: "Koji se događaj nalazi između 1868. i 1918.?",
      opts: [
        "preporod",
        "Banovina Hrvatska",
        "Zahtijevanja naroda",
        "Riječka rezolucija"
      ],
      answer: 3,
      exp: "Donesena je 1905."
    }
  ],
  ultraSummary: [
    "Osam zadataka, osam bodova",
    "Rubni događaji uklanjaju netočne nizove",
    "Uzrok je prije posljedice",
    "Pr. Kr.: veći broj je stariji",
    "Deset oslonaca dovoljno je za većinu nizova"
  ],
  connections: [
    {
      topic: "Izvori, karte i karikature",
      why: "godina ispod izvora je oslonac"
    },
    {
      topic: "Zadatak 47",
      why: "redoslijed daje strukturu odgovoru"
    }
  ]
}

// ─── Najčešće zamjene ───
const najcesceZamjene = {
  slug: "najcesce-zamjene",
  title: "Najčešće zamjene",
  subtitle: "Parovi koje pristupnici miješaju, prema analizi NCVVO-a",
  duration: "20 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 3,
  mustKnow: [
    "NCVVO je analizirao odgovore pristupnika na ispitima 2013. – 2015. i opisao najčešće pogreške",
    "Česta je pogreška znati pojam, ali ga smjestiti u krivo vrijeme ili prostor",
    "Zadatci s nizovima bili su teži od običnoga izbora: samo su 3 od 30 bila lagana",
    "Često se miješaju vladari, mirovni ugovori, savezi i tajne policije",
    "Prije odgovora provjeri tri podatka iz pitanja: stoljeće, prostor i sudionike"
  ],
  quickConcept: "Velik dio pogrešaka nije potpuno neznanje, nego poznat pojam iz pogrešnoga stoljeća ili države. Zato parove uči zajedno i za svaki zapamti jednu razliku koja ih sigurno razdvaja.",
  timeline: [],
  theory: [
    {
      heading: "Gdje se gube bodovi",
      content: "Podatci su iz starijih ispita, u kojima se odgovor upisivao. Danas je odgovor ponuđen, ali netočna mogućnost može biti upravo ovakav pojam.",
      table: {
        headers: [
          "Traženo",
          "Točnih odgovora",
          "Česta zamjena"
        ],
        rows: [
          [
            "polis bez robno-novčanoga gospodarstva (Sparta)",
            "47 %",
            "Atena"
          ],
          [
            "ugovor o podjeli Franačke (Verdun, 843.)",
            "13 %",
            "Aachenski mir"
          ],
          [
            "hrvatski saveznik kod Barija 871. (Domagoj)",
            "oko 23 %",
            "drugi hrvatski knezovi"
          ],
          [
            "kralj kojemu krunu šalje Grgur VII. (Zvonimir)",
            "33 %",
            "Tomislav"
          ],
          [
            "mir koji je povod uroti (Vašvar, 1664.)",
            "5 %",
            "drugi mirovi s Osmanlijama"
          ],
          [
            "godina članka 42. Sabora (1861.)",
            "3 %",
            "druge godine 19. stoljeća"
          ],
          [
            "prva sovjetska tajna policija (Čeka)",
            "17 %",
            "kasnije službe"
          ]
        ]
      }
    },
    {
      heading: "Vladari i dokumenti",
      content: "",
      table: {
        headers: [
          "Par",
          "Razlika koja odlučuje"
        ],
        rows: [
          [
            "Branimir i Tomislav",
            "879. pismo Ivana VIII. knezu; 925. pismo Ivana X. kralju"
          ],
          [
            "Tomislav i Zvonimir",
            "početak 10. st.; 1075., kruna od izaslanika Grgura VII."
          ],
          [
            "Nikola i Petar Zrinski",
            "Siget 1566.; pogubljen 1671."
          ],
          [
            "Listopadska diploma i članak 42.",
            "1860. obnova ustavnosti; 1861. uvjeti za savez s Ugarskom"
          ],
          [
            "Austro-ugarska i Hrvatsko-ugarska nagodba",
            "1867. uređuje Monarhiju; 1868. položaj Hrvatske"
          ],
          [
            "Svibanjska i Krfska deklaracija",
            "unutar Monarhije; izvan nje, pod Karađorđevićima"
          ],
          [
            "Trojni savez i Trojni pakt",
            "1882., Prvi svjetski rat; 1940., Drugi svjetski rat"
          ]
        ]
      }
    },
    {
      heading: "Države, ratovi i ustanove",
      content: "",
      table: {
        headers: [
          "Par",
          "Razlika koja odlučuje"
        ],
        rows: [
          [
            "Država SHS i Kraljevstvo SHS",
            "29. listopada 1918. u Zagrebu; 1. prosinca 1918. u Beogradu"
          ],
          [
            "Korejski i Vijetnamski rat",
            "1950. – 1953., 38. paralela; završava 1975. ujedinjenjem pod Sjeverom"
          ],
          [
            "Liga naroda i Ujedinjeni narodi",
            "nakon 1918.; od 1945."
          ],
          [
            "predsjednik i premijer 1991.",
            "Franjo Tuđman; Franjo Gregurić na čelu vlade jedinstva"
          ],
          [
            "Čeka, NKVD i KGB",
            "od 1917.; od 1934., Staljinove čistke; od 1954., hladni rat"
          ],
          [
            "Erdutski i Daytonski sporazum",
            "hrvatsko Podunavlje; Bosna i Hercegovina"
          ]
        ]
      }
    }
  ],
  terms: [
    {
      term: "ometač",
      def: "netočan ponuđeni odgovor koji se čini uvjerljivim"
    },
    {
      term: "anakronizam",
      def: "smještanje pojave u vrijeme u kojemu nije postojala"
    }
  ],
  maturaPattern: "Pogrešan ponuđeni odgovor može biti stvaran pojam iz susjednoga razdoblja. Zato je korisnije znati razliku između dvaju pojmova nego definiciju samo jednoga.",
  taskPatterns: [
    {
      pattern: "Dva ti odgovora zvuče poznato",
      howToSolve: "Svakomu dodaj stoljeće i državu. Onaj koji se ne slaže s pitanjem otpada."
    },
    {
      pattern: "Pitanje traži godinu",
      howToSolve: "Smjesti događaj između dvaju sigurnih oslonaca. Članak 42. dolazi nakon Listopadske diplome (1860.), a prije Nagodbe (1868.)."
    }
  ],
  shortcuts: [
    "🔀 Uči u parovima, a ne u popisima",
    "🌍 Vrijeme – prostor – sudionici: provjeri sva tri",
    "👑 Papa Ivan = knez i kralj iz 9. i 10. st.; papa Grgur = Zvonimir"
  ],
  sources: [
    {
      title: "Bilješke dvojice učenika (primjer za vježbu)",
      text: "Prvi: Knez Tomislav primio je 1075. krunu od Grgura VII. Drugi: Zvonimir je 1075. okrunjen uz potporu Grgura VII., a Tomislav je vladao 150 godina prije.",
      questions: [
        {
          q: "Koju pogrešku čini prvi učenik?",
          opts: [
            "pripisao je događaj krivomu vladaru",
            "zamijenio je papu i cara",
            "naveo je pogrešnu godinu",
            "izmislio je papu"
          ],
          answer: 0,
          exp: "Godina i papa su točni, ali krunu tada prima Zvonimir."
        },
        {
          q: "Kojim se podatkom drugi učenik osigurao od zamjene?",
          opts: [
            "mjestom krunidbe",
            "imenom dinastije",
            "vremenskim razmakom dvojice vladara",
            "brojem biskupija"
          ],
          answer: 2,
          exp: "Razmak od stoljeća i pol isključuje Tomislava."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj ugovore i mirove.",
      items: [
        {
          event: "Verdunski ugovor",
          year: "843."
        },
        {
          event: "Zadarski mir",
          year: "1358."
        },
        {
          event: "Vašvarski mir",
          year: "1664."
        },
        {
          event: "mir u Srijemskim Karlovcima",
          year: "1699."
        }
      ]
    },
    {
      q: "Poredaj događaje nakon neoapsolutizma.",
      items: [
        {
          event: "Listopadska diploma",
          year: "1860."
        },
        {
          event: "članak 42. Hrvatskoga sabora",
          year: "1861."
        },
        {
          event: "Austro-ugarska nagodba",
          year: "1867."
        },
        {
          event: "Hrvatsko-ugarska nagodba",
          year: "1868."
        }
      ]
    },
    {
      q: "Poredaj sukobe.",
      items: [
        {
          event: "Španjolski građanski rat",
          year: "1936."
        },
        {
          event: "Korejski rat",
          year: "1950."
        },
        {
          event: "Kubanska kriza",
          year: "1962."
        },
        {
          event: "Domovinski rat",
          year: "1991."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Učenik tvrdi da je fotografija američkih vojnika iz 1951. nastala u Vijetnamu. Kako ćeš provjeriti?",
      steps: [
        "Usporedi godinu s ratovima: 1951. traje Korejski rat.",
        "Provjeri natpise, reljef i zastave."
      ],
      answer: "Američke kopnene postrojbe u Vijetnam stižu tek 1965., pa godina upućuje na Koreju."
    }
  ],
  mistakes: [
    "❌ Izbor poznatoga imena bez provjere stoljeća",
    "❌ Zamjena polisa Velike Grčke (Sirakuza) i polisa matične Grčke",
    "❌ Navođenje današnje države umjesto povijesne, npr. Bosne i Hercegovine umjesto Osmanskoga Carstva"
  ],
  quiz: [
    {
      q: "Kojemu je vladaru papa Grgur VII. poslao kraljevske znakove?",
      opts: [
        "Tomislavu",
        "Stjepanu Držislavu",
        "Zvonimiru",
        "Petru Krešimiru IV."
      ],
      answer: 2,
      exp: "Okrunjen je 1075. u Solinu."
    },
    {
      q: "Koji je rat vođen od 1950. do 1953.?",
      opts: [
        "Korejski",
        "Vijetnamski",
        "Alžirski",
        "Zaljevski"
      ],
      answer: 0,
      exp: "Završio je primirjem uz crtu blizu 38. paralele."
    },
    {
      q: "Koji je dokument Sabor donio 1861.?",
      opts: [
        "Hrvatsko-ugarsku nagodbu",
        "Zahtijevanja naroda",
        "Riječku rezoluciju",
        "članak 42. o odnosu prema Ugarskoj"
      ],
      answer: 3,
      exp: "Savez s Ugarskom uvjetovan je priznanjem hrvatske samostalnosti."
    },
    {
      q: "Što razlikuje Krfsku deklaraciju od Svibanjske?",
      opts: [
        "nastala je 1918.",
        "predviđa državu izvan Monarhije",
        "potpisala ju je Italija",
        "tražila je trijalizam"
      ],
      answer: 1,
      exp: "Obje su iz 1917."
    },
    {
      q: "Koji je savez sklopljen 1940.?",
      opts: [
        "Trojna antanta",
        "Trojni pakt",
        "Trojni savez",
        "Mala antanta"
      ],
      answer: 1,
      exp: "Sklopili su ga Njemačka, Italija i Japan."
    }
  ],
  ultraSummary: [
    "Česta pogreška: poznat pojam, krivo vrijeme",
    "Branimir 879., Tomislav 925., Zvonimir 1075.",
    "1860. diploma, 1861. članak 42., 1867. i 1868. nagodbe",
    "Koreja 1950. – 1953., Vijetnam do 1975.",
    "Provjeri vrijeme, prostor i sudionike"
  ],
  connections: [
    {
      topic: "Kronologija",
      why: "zamjene se najlakše otkrivaju slijedom događaja"
    },
    {
      topic: "Izvori, karte i karikature",
      why: "natpis i godina isključuju krivi pojam"
    }
  ]
}

// ─── Zadatak 47: produženi odgovor ───
const zadatak47 = {
  slug: "zadatak-47",
  title: "Zadatak 47: produženi odgovor",
  subtitle: "Kako osvojiti 12 bodova",
  duration: "25 min",
  difficulty: "teško",
  maturaRelevance: "ključna",
  order: 4,
  mustKnow: [
    "47.1. nosi 6 bodova: po jedan za svaki točno objašnjen pojam",
    "47.2. nosi 3 boda: namjena, svrha i poruka izvora",
    "47.3. nosi 3 boda: tri primjera ili elementa iz izvora",
    "U redovitim rokovima od 2022. izvor je bio iz razdoblja od 1861. nadalje, ali probni ispit 2024. imao je Deklaraciju o neovisnosti iz 1776.",
    "Izvor može biti karikatura, plakat, fotografija ili dokument",
    "Pojam moraš objasniti, a ne samo spomenuti"
  ],
  quickConcept: "Zadatak nije esej s ukrasima, nego provjera šest pojmova i razumijevanja izvora. Piši po jedan kratak odlomak za svaki pojam, redom kojim su zadani, s godinom, osobom ili posljedicom.",
  timeline: [],
  theory: [
    {
      heading: "Struktura odgovora 47.1.",
      content: "Za svaki pojam napiši što je to, kada i tko sudjeluje te zašto je važno za izvor. Dvije do tri rečenice obično su dovoljne. Poveži pojmove riječima zato, nakon toga i posljedica toga.",
      table: {
        headers: [
          "Dio",
          "Što napisati",
          "Bodovi"
        ],
        rows: [
          [
            "47.1.",
            "šest pojmova, svaki objašnjen",
            "6"
          ],
          [
            "47.2.",
            "komu je namijenjen, zašto je nastao, što poručuje",
            "3"
          ],
          [
            "47.3.",
            "tri vidljiva elementa koji to dokazuju",
            "3"
          ]
        ]
      }
    },
    {
      heading: "Teme dosadašnjih zadataka",
      content: "",
      table: {
        headers: [
          "Rok",
          "Tema i vrsta izvora"
        ],
        rows: [
          [
            "2022., ljetni",
            "Prvi svjetski rat, značka iz 1915."
          ],
          [
            "2022., jesenski",
            "kriza na Balkanu, karikatura iz 1912."
          ],
          [
            "2023., probni",
            "britanski imperijalizam i Suez, karikatura iz 1882."
          ],
          [
            "2023., ljetni",
            "aneksija BiH 1908., naslovnica novina"
          ],
          [
            "2023., jesenski",
            "Američki građanski rat, karikatura iz 1865."
          ],
          [
            "2024., probni",
            "američka Deklaracija o neovisnosti, dokument iz 1776."
          ],
          [
            "2024., prvi",
            "Staljinov kult, plakat iz 1930-ih"
          ],
          [
            "2024., drugi",
            "Atlantska povelja, dokument iz 1941."
          ],
          [
            "2025., prvi",
            "Kubanska kriza, karikatura iz 1962."
          ],
          [
            "2025., drugi",
            "blokada Berlina, karikatura iz 1948."
          ],
          [
            "2026., prvi",
            "hrvatsko proljeće, slikovni prilog"
          ],
          [
            "2026., drugi",
            "uspostava komunističke vlasti 1945. – 1947., slikovni prilog"
          ]
        ]
      }
    },
    {
      heading: "Dodatno",
      content: "Teme se mijenjaju, pa popis služi za vježbu, a ne za pogađanje. U zadatcima od 2026. pojavljuju se i hrvatske teme.",
      table: null
    },
    {
      heading: "Namjena, svrha i poruka",
      content: "Namjena odgovara na pitanje komu (publika), svrha zašto (uvjeriti, upozoriti, ismijati, pozvati), a poruka što autor tvrdi. Poruku napiši kao punu rečenicu.",
      table: null
    }
  ],
  terms: [
    {
      term: "namjena",
      def: "publika kojoj je izvor upućen"
    },
    {
      term: "svrha",
      def: "učinak koji autor želi postići"
    },
    {
      term: "poruka",
      def: "tvrdnja koju izvor prenosi"
    }
  ],
  maturaPattern: "Od 2024. pitanje 47.1. navodi šest pojmova u natuknicama, što je ujedno gotov plan odgovora.",
  taskPatterns: [
    {
      pattern: "Pojam ne znaš objasniti",
      howToSolve: "Napiši barem razdoblje, sudionike i posljedicu. Prazan odgovor sigurno nosi 0 bodova."
    },
    {
      pattern: "Traže se tri elementa iz izvora",
      howToSolve: "Navedi što doslovno vidiš (natpis, lik, predmet), a ne svoj zaključak."
    }
  ],
  shortcuts: [
    "🧱 Što – kada/tko – zašto: formula za svaki pojam",
    "🎯 Komu – zašto – što: formula za 47.2.",
    "👀 47.3. = samo ono što se vidi"
  ],
  extended: [
    {
      title: "Zadatak produženoga odgovora: nacistički plakat",
      source: "Zamisli plakat iz Njemačke 1930-ih: vođa stoji uzdignute ruke iznad mnoštva, iza njega su zastave i zrake svjetlosti, a natpis poziva na jedinstvo naroda, države i vođe.",
      parts: [
        {
          q: "Objasni društveno-povijesne okolnosti koristeći se pojmovima.",
          criteria: [
            "posljedice Versajskoga ugovora",
            "Velika gospodarska kriza",
            "Hitlerov dolazak na vlast",
            "Nürnberški zakoni",
            "propaganda i kult vođe",
            "politika popuštanja"
          ],
          model: "Versajskim ugovorom 1919. Njemačka gubi teritorije, plaća reparacije i preuzima odgovornost za rat, što izaziva ogorčenje. Kriza koja počinje 1929. ostavlja milijune ljudi bez posla i jača radikalne stranke. Hitler je 30. siječnja 1933. imenovan kancelarom te ubrzo ukida demokraciju i druge stranke. Nürnberškim zakonima 1935. Židovima se oduzimaju građanska prava. Propaganda pod vodstvom Josepha Goebbelsa nadzire medije i prikazuje vođu kao spasitelja. Velika Britanija i Francuska politikom popuštanja 1938. u Münchenu prepuštaju Sudete Njemačkoj, što potiče daljnje osvajanje."
        },
        {
          q: "Komu je plakat namijenjen te koja mu je svrha i poruka?",
          criteria: [
            "namjena",
            "svrha",
            "poruka"
          ],
          model: "Namijenjen je stanovnicima Njemačke. Svrha je učvrstiti odanost vođi i stranci. Poruka je da su narod, država i vođa jedno i da vođi treba slijepo vjerovati."
        },
        {
          q: "Navedi tri elementa koji upućuju na poruku.",
          criteria: [
            "element 1",
            "element 2",
            "element 3"
          ],
          model: "Vođa je prikazan iznad mnoštva, svjetlost iza njega daje mu gotovo svetački izgled, a natpis i zastave naglašavaju jedinstvo."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Popravi odgovor: Hladni rat je bio loš i trajao je dugo.",
      steps: [
        "Dodaj definiciju i sudionike.",
        "Dodaj vrijeme i obilježje."
      ],
      answer: "Hladni rat je sukob Zapadnoga bloka predvođenog SAD-om i Istočnoga predvođenog SSSR-om nakon 1945., bez izravnoga rata, ali uz utrku u naoružanju i posredne ratove."
    }
  ],
  mistakes: [
    "❌ Nabrajanje pojmova bez objašnjenja",
    "❌ Zamjena svrhe i poruke",
    "❌ Opis vlastitoga mišljenja umjesto elemenata iz izvora",
    "❌ Pisanje izvan predviđenoga prostora ili samo na listu za koncept"
  ],
  quiz: [
    {
      q: "Što u 47.1. donosi bod?",
      opts: [
        "svaki spomenuti pojam",
        "duljina odgovora",
        "lijep rukopis",
        "svaki točno objašnjen pojam"
      ],
      answer: 3,
      exp: "Šest pojmova nosi šest bodova."
    },
    {
      q: "Što je svrha propagandnoga plakata?",
      opts: [
        "utjecati na mišljenje i ponašanje",
        "točno prikazati prošlost",
        "ukrasiti zid",
        "navesti sve žrtve"
      ],
      answer: 0,
      exp: "Svrha odgovara na pitanje zašto."
    },
    {
      q: "Koji je odgovor prikladan za 47.3.?",
      opts: [
        "autor ima pravo",
        "rat je strašan",
        "na slici je medvjed s crvenom zvijezdom",
        "događaj je važan"
      ],
      answer: 2,
      exp: "Traži se vidljiv element."
    },
    {
      q: "Kako najbolje rasporediti odgovor na 47.1.?",
      opts: [
        "početi zaključkom",
        "pisati samo o prvome pojmu",
        "pojam po pojam, zadanim redom",
        "nabrojiti godine"
      ],
      answer: 2,
      exp: "Ocjenjivač tako lako prepoznaje svaki pojam."
    }
  ],
  ultraSummary: [
    "6 + 3 + 3 = 12 bodova",
    "Pojam: što, kada, tko, zašto",
    "Komu, zašto, što poručuje",
    "Tri vidljiva elementa",
    "Vježbaj s vremenom: oko 35 minuta"
  ],
  connections: [
    {
      topic: "Hladni rat",
      why: "riješeni model o Berlinu"
    },
    {
      topic: "Socijalistička Jugoslavija",
      why: "riješeni model o hrvatskome proljeću"
    }
  ]
}

export const module05 = {
  slug: "ispitne-vjestine",
  title: "Ispitne vještine",
  subtitle: "Izvori, karte, kronologija i zadatak 47 (svih 66 bodova)",
  icon: "🎯",
  color: "#a78bfa",
  colorDim: "rgba(167,139,250,.08)",
  order: 5,
  chapters: [izvoriKarteKarikature, kronologija, najcesceZamjene, zadatak47],
}
