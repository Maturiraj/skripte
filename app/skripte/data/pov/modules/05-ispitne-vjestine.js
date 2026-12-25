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
      title: "Dva opisa istoga događaja, 1848. (primjer za vježbu)",
      text: "Prvi: Naša je hrabra vojska prešla Dravu da obrani zakonitoga kralja i prava domovine. Drugi: Pobunjeni ban provalio je u našu zemlju i pogazio njezine zakone.",
      questions: [
        {
          q: "Čija je perspektiva u drugome opisu?",
          opts: [
            "mađarska",
            "hrvatska",
            "francuska",
            "mletačka"
          ],
          answer: 0,
          exp: "Bana naziva pobunjenikom, a zemlju u koju ulazi našom."
        },
        {
          q: "O kojemu je događaju riječ?",
          opts: [
            "o opsadi Sigeta",
            "o Rakovičkoj buni",
            "o bitki kod Mohača",
            "o Jelačićevu pohodu na Ugarsku"
          ],
          answer: 3,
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
        "proglas iz ožujka 1848.",
        "dokumentarni film",
        "enciklopedija"
      ],
      answer: 1,
      exp: "Nastao je u vrijeme događaja."
    },
    {
      q: "Koju državu u karikaturama najčešće simbolizira medvjed?",
      opts: [
        "SAD",
        "Francusku",
        "Njemačku",
        "Rusiju ili SSSR"
      ],
      answer: 3,
      exp: "Simbol je u uporabi stoljećima."
    },
    {
      q: "Što znači neposredna posljedica?",
      opts: [
        "izravno proizlazi iz događaja",
        "dogodila se prije događaja",
        "dogodila se stoljeće poslije",
        "nije povezana s događajem"
      ],
      answer: 0,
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
  maturaPattern: "U osam zadataka iz kronologije možeš dobiti osam bodova. Prema katalogu dolaze iz svih područja: 1, 2, 3 i 2 zadatka.",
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
      text: "Tomislav je bio kralj u 10. stoljeću. Krešimir je vladao nakon što je Crkva podijeljena, a Zvonimir nakon Krešimira. Držislav je dobio kraljevske oznake prije 1000. godine.",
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
            "hidžru",
            "Verdunski ugovor",
            "crkveni raskol",
            "Zlatnu bulu"
          ],
          answer: 2,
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
        "u 12.",
        "u 10.",
        "u 11.",
        "u 13."
      ],
      answer: 0,
      exp: "Dvanaesto stoljeće traje od 1101. do 1200."
    },
    {
      q: "Koji je događaj najstariji?",
      opts: [
        "Peloponeski rat",
        "bitka kod Heroneje",
        "Aleksandrova smrt",
        "Maratonska bitka"
      ],
      answer: 3,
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
        "Riječka rezolucija",
        "Banovina Hrvatska",
        "Zahtijevanja naroda"
      ],
      answer: 1,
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

// ─── Zadatak 47: produženi odgovor ───
const zadatak47 = {
  slug: "zadatak-47",
  title: "Zadatak 47: produženi odgovor",
  subtitle: "Kako osvojiti 12 bodova",
  duration: "25 min",
  difficulty: "teško",
  maturaRelevance: "ključna",
  order: 3,
  mustKnow: [
    "47.1. nosi 6 bodova: po jedan za svaki točno objašnjen pojam",
    "47.2. nosi 3 boda: namjena, svrha i poruka izvora",
    "47.3. nosi 3 boda: tri primjera ili elementa iz izvora",
    "Dosad je u pregledanim rokovima od 2022. uvijek bio iz razdoblja od 1861. nadalje",
    "Najčešći je izvor karikatura, plakat, fotografija ili dokument",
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
            "2023., ljetni",
            "aneksija BiH 1908., naslovnica novina"
          ],
          [
            "2023., jesenski",
            "Američki građanski rat, karikatura iz 1865."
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
  chapters: [izvoriKarteKarikature, kronologija, zadatak47],
}
