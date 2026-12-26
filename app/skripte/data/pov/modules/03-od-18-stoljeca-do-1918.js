/**
 * Skripte — Povijest
 * Modul 03: Od početka 18. stoljeća do 1918.
 * Područja prate NCVVO ispitni katalog 2026./2027. Izvori: ../IZVORI.md
 * Zadatci su autorski; nisu preuzeti iz provedenih ispita.
 */

// ─── 18. stoljeće i prosvijećeni apsolutizam ───
const prosvijeceniApsolutizam = {
  slug: "prosvijeceni-apsolutizam",
  title: "18. stoljeće i prosvijećeni apsolutizam",
  subtitle: "Prosvjetitelji, Marija Terezija i Josip II. u hrvatskim zemljama",
  duration: "26 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 1,
  mustKnow: [
    "Prosvjetitelji: Montesquieu (dioba vlasti), Voltaire (tolerancija), Rousseau (narodni suverenitet)",
    "1712. Hrvatska pragmatička sankcija: sabor priznaje žensku lozu Habsburgovaca",
    "Marija Terezija (1740. – 1780.): urbari, školstvo, Hrvatsko kraljevsko vijeće 1767. – 1779.",
    "Josip II. (1780. – 1790.): Patent o toleranciji 1781., ukidanje osobne ovisnosti kmetova",
    "Adam Smith: ekonomski liberalizam (1776.); fiziokrati: zemlja je izvor bogatstva",
    "1779. ugarska vlada zamjenjuje Hrvatsko kraljevsko vijeće; Rijeka je poseban predmet spora"
  ],
  quickConcept: "Prosvijećeni vladari žele jaku i bogatu državu, pa reformiraju poreze, školstvo i položaj kmetova. Načelo je sve za narod, ništa po narodu. U Hrvatskoj su reforme donijele napredak, ali i centralizaciju, koja pokreće obranu staleških prava.",
  timeline: [
    {
      year: "1712.",
      event: "Hrvatska pragmatička sankcija",
      hr: true
    },
    {
      year: "1740.",
      event: "Marija Terezija dolazi na prijestolje"
    },
    {
      year: "1756.",
      event: "Slavonski urbar",
      hr: true
    },
    {
      year: "1767.",
      event: "Hrvatsko kraljevsko vijeće",
      hr: true
    },
    {
      year: "1774.",
      event: "Opći školski red"
    },
    {
      year: "1779.",
      event: "Ukinuto Hrvatsko kraljevsko vijeće",
      hr: true
    },
    {
      year: "1780.",
      event: "Hrvatski urbar; dolazak Josipa II.",
      hr: true
    },
    {
      year: "1781.",
      event: "Patent o toleranciji"
    },
    {
      year: "1790.",
      event: "Sabor prenosi dio ovlasti na Ugarsko namjesničko vijeće",
      hr: true
    }
  ],
  theory: [
    {
      heading: "Reforme u Habsburškoj Monarhiji",
      content: "Urbari popisuju obveze kmetova da bi se spriječilo samovoljno povećavanje i osigurao porez. Škole trebaju stvoriti pismene podanike i činovnike. Josip II. ide dalje: uvodi njemački kao službeni jezik, ukida samostane koji se ne bave školstvom i zdravstvom te daje vjerska prava protestantima i pravoslavnima. Pred smrt povlači većinu reformi zbog otpora.",
      table: {
        headers: [
          "Vladar",
          "Reforme",
          "Reakcija"
        ],
        rows: [
          [
            "Marija Terezija",
            "urbari, porezni i školski sustav, obnova slavonskih županija 1745.",
            "umjeren otpor plemstva"
          ],
          [
            "Josip II.",
            "tolerancija, njemački jezik, ukidanje osobne ovisnosti kmetova",
            "snažan otpor, opoziv reformi"
          ],
          [
            "Fridrik II. Pruski",
            "vojska, uprava, vjerska snošljivost",
            "jačanje Pruske"
          ],
          [
            "Katarina II.",
            "širenje Rusije, veze s prosvjetiteljima",
            "bez ukidanja kmetstva"
          ]
        ]
      }
    },
    {
      heading: "Ideje i gospodarstvo",
      content: "Prosvjetitelji vjeruju u razum, prirodna prava i obrazovanje. Montesquieu diobu vlasti obrazlaže u djelu O duhu zakona (1748.). Fiziokrati, na čelu s Françoisom Quesnayjem, izvorom bogatstva smatraju zemlju. Enciklopediju uređuju Diderot i d'Alembert. Adam Smith smatra da tržište uređuje nevidljiva ruka, bez uplitanja države. Hrvatski su primjeri prosvjetiteljstva Matija Antun Relković (Satir) i Baltazar Adam Krčelić.",
      table: null
    },
    {
      heading: "Ratovi i granice",
      content: "U ratu za austrijsku baštinu (1740. – 1748.) i Sedmogodišnjem ratu (1756. – 1763.) sudjeluju krajišnici i Trenkovi panduri. Poljska je u trima diobama nestala s karte. Mletačka Republika ukinuta je 1797. mirom u Campoformiju, a Dalmacija prvi put dolazi pod Austriju.",
      table: null
    }
  ],
  terms: [
    {
      term: "urbar",
      def: "popis zemlje te prava i obveza kmetova i vlastelina"
    },
    {
      term: "prosvijećeni apsolutizam",
      def: "neograničena vlast koja provodi reforme u duhu prosvjetiteljstva"
    },
    {
      term: "corpus separatum",
      def: "poseban upravni položaj Rijeke"
    },
    {
      term: "kameralizam",
      def: "nauk o državnoj upravi i gospodarstvu u srednjoj Europi"
    }
  ],
  maturaPattern: "Marija Terezija, Josip II. i pragmatička sankcija spominju se u 10 od 22 pregledana roka. Čest je ulomak iz urbara ili patenta.",
  taskPatterns: [
    {
      pattern: "Ulomak s danima rabote i podavanjima",
      howToSolve: "Urbar. Odredi radi li se o Slavonskome (1756.) ili Hrvatskome (1780.)."
    },
    {
      pattern: "Karikatura ili tekst o nevidljivoj ruci",
      howToSolve: "Adam Smith i ekonomski liberalizam."
    }
  ],
  shortcuts: [
    "📜 1712. Hrvatska, 1713. Beč: hrvatski sabor bio je brži",
    "👩‍👦 Majka uređuje kmetske obveze, sin ukida osobnu ovisnost",
    "🏫 Marija Terezija = urbar + škola"
  ],
  sources: [
    {
      title: "Patent o toleranciji, 1781. (prilagođeno)",
      text: "Uvjereni u štetnost svake prisile savjesti, dopuštamo protestantima i pravoslavnima privatno obavljanje njihove vjere te im dopuštamo stjecanje posjeda i državnih službi.",
      questions: [
        {
          q: "Koji je vladar izdao dokument?",
          opts: [
            "Marija Terezija",
            "Leopold I.",
            "Josip II.",
            "Franjo Josip I."
          ],
          answer: 2,
          exp: "Patent je izdan 1781."
        },
        {
          q: "Koja je prosvjetiteljska ideja vidljiva?",
          opts: [
            "vjerska snošljivost",
            "dioba vlasti",
            "narodni suverenitet",
            "slobodno tržište"
          ],
          answer: 0,
          exp: "Izvor odbacuje prisilu savjesti."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje.",
      items: [
        {
          event: "Hrvatska pragmatička sankcija",
          year: "1712."
        },
        {
          event: "Slavonski urbar",
          year: "1756."
        },
        {
          event: "Patent o toleranciji",
          year: "1781."
        },
        {
          event: "kraj Mletačke Republike",
          year: "1797."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Zašto se dio hrvatskoga plemstva 1790. približio Ugarskoj?",
      steps: [
        "Josip II. uvodi centralizaciju i njemački jezik.",
        "Hrvatski i ugarski staleži imaju zajedničkoga protivnika."
      ],
      answer: "Plemstvo je u savezu s Ugarskom vidjelo zaštitu od bečkoga apsolutizma, ali je time otvorilo put mađarskim pritiscima."
    }
  ],
  mistakes: [
    "❌ Pripisivanje Patenta o toleranciji Mariji Tereziji",
    "❌ Tvrdnja da je Josip II. potpuno ukinuo kmetstvo: ukinuo je osobnu ovisnost, a feudalne su obveze ostale do 1848.",
    "❌ Montesquieu kao zagovornik neposredne demokracije (to je Rousseau)"
  ],
  quiz: [
    {
      q: "Što uređuje urbar?",
      opts: [
        "odnose Crkve i države",
        "vojnu službu",
        "carine",
        "odnose kmetova i vlastelina"
      ],
      answer: 3,
      exp: "Popisuje obveze i podavanja."
    },
    {
      q: "Tko je razradio načelo diobe vlasti?",
      opts: [
        "Voltaire",
        "Montesquieu",
        "Diderot",
        "Smith"
      ],
      answer: 1,
      exp: "Zakonodavna, izvršna i sudska vlast trebaju biti odvojene."
    },
    {
      q: "Što je Sabor prihvatio 1712.?",
      opts: [
        "ukidanje kmetstva",
        "nasljeđivanje po ženskoj lozi",
        "uniju s Ugarskom",
        "hrvatski kao službeni jezik"
      ],
      answer: 1,
      exp: "Time je pokazao samostalnost u odnosu na Ugarsku."
    },
    {
      q: "Što zagovara ekonomski liberalizam?",
      opts: [
        "visoke carine",
        "državne monopole",
        "cehovska pravila",
        "slobodno tržište"
      ],
      answer: 3,
      exp: "Smithovo djelo Bogatstvo naroda izašlo je 1776."
    }
  ],
  ultraSummary: [
    "1712. Pragmatička sankcija",
    "Marija Terezija: urbar, škole, Kraljevsko vijeće",
    "Josip II.: tolerancija, njemački jezik, opoziv",
    "Montesquieu, Voltaire, Rousseau, Smith",
    "Centralizam izaziva obranu staleških prava"
  ],
  connections: [
    {
      topic: "Revolucije i Napoleon",
      why: "prosvjetiteljske ideje postaju politički program"
    },
    {
      topic: "Hrvatski narodni preporod",
      why: "jezik postaje političko pitanje"
    }
  ]
}

// ─── Američka i Francuska revolucija, Napoleon ───
const revolucijeINapoleon = {
  slug: "revolucije-i-napoleon",
  title: "Američka i Francuska revolucija, Napoleon",
  subtitle: "Od Deklaracije o neovisnosti do Bečkoga kongresa i Ilirskih pokrajina",
  duration: "30 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 2,
  mustKnow: [
    "4. srpnja 1776. Deklaracija o neovisnosti; Ustav SAD-a 1787.",
    "14. srpnja 1789. pad Bastille; 26. kolovoza Deklaracija o pravima čovjeka i građanina",
    "Faze: ustavna monarhija, republika, jakobinska diktatura, Direktorij, Konzulat, Carstvo",
    "Napoleon: Građanski zakonik 1804., ratovi, poraz u Rusiji 1812. i kod Waterlooa 1815.",
    "Ilirske pokrajine 1809. – 1813., središte Ljubljana, guverner Marmont; kraj Dubrovačke Republike 1808.",
    "Bečki kongres 1814. – 1815.: legitimitet, ravnoteža sila, Sveta alijansa"
  ],
  quickConcept: "Amerikanci prvi pretvaraju prosvjetiteljske ideje u državu. Francuzi ruše staro društvo povlastica, ali revolucija klizi u teror i vlast generala. Napoleon ratovima širi zakonik i ideju nacije. Bečki kongres vraća vladare, no ne može izbrisati ideje.",
  timeline: [
    {
      year: "1773.",
      event: "Bostonska čajanka"
    },
    {
      year: "4. srpnja 1776.",
      event: "Deklaracija o neovisnosti"
    },
    {
      year: "14. srpnja 1789.",
      event: "Pad Bastille"
    },
    {
      year: "21. siječnja 1793.",
      event: "Smaknuće Luja XVI."
    },
    {
      year: "1799.",
      event: "Napoleonov državni udar"
    },
    {
      year: "1804.",
      event: "Građanski zakonik; Napoleon car"
    },
    {
      year: "1808.",
      event: "Ukinuta Dubrovačka Republika",
      hr: true
    },
    {
      year: "1809.",
      event: "Mir u Schönbrunnu, Ilirske pokrajine",
      hr: true
    },
    {
      year: "1812.",
      event: "Pohod na Rusiju"
    },
    {
      year: "1815.",
      event: "Waterloo, završetak Bečkoga kongresa"
    }
  ],
  theory: [
    {
      heading: "Nastanak SAD-a",
      content: "Trinaest kolonija odbija poreze bez zastupanja u britanskome parlamentu. Rat vodi George Washington uz francusku pomoć, a mir je sklopljen 1783. Ustav uvodi diobu vlasti i savezno uređenje. Ropstvo i prava domorodaca ostaju neriješeni.",
      table: null
    },
    {
      heading: "Francuska revolucija",
      content: "Uzroci su nejednakost triju staleža, prazna blagajna, skup kruh i nove ideje. Treći stalež proglašava se Narodnom skupštinom.",
      table: {
        headers: [
          "Faza",
          "Godine",
          "Obilježje"
        ],
        rows: [
          [
            "Ustavna monarhija",
            "1789. – 1792.",
            "ukinute feudalne povlastice, Deklaracija, ustav 1791."
          ],
          [
            "Republika i jakobinci",
            "1792. – 1794.",
            "smaknuće kralja, teror, Robespierre"
          ],
          [
            "Direktorij",
            "1795. – 1799.",
            "vlast imućnoga građanstva, uspon vojske"
          ],
          [
            "Konzulat i Carstvo",
            "1799. – 1815.",
            "Napoleon, centralizacija, zakonik"
          ]
        ]
      }
    },
    {
      heading: "Pokreti nakon Bečkoga kongresa",
      content: "Restauracija ne zaustavlja ideje slobode i nacije, pa nastaju tajna društva i ustanci.",
      table: {
        headers: [
          "Pokret",
          "Gdje i kada",
          "Cilj"
        ],
        rows: [
          [
            "karbonari",
            "Italija, ustanak u Napulju 1820.",
            "ustav i oslobođenje od tuđinske vlasti"
          ],
          [
            "Heterija",
            "Grčka, ustanak 1821.",
            "neovisnost od Osmanskoga Carstva"
          ],
          [
            "dekabristi",
            "Rusija, prosinac 1825.",
            "ustav i kraj samovlašća"
          ],
          [
            "Srpanjska revolucija",
            "Francuska 1830.",
            "Karla X. zamjenjuje Luj Filip"
          ],
          [
            "Mlada Italija",
            "Giuseppe Mazzini, 1831.",
            "ujedinjena republika Italija"
          ]
        ]
      }
    },
    {
      heading: "Hrvatske zemlje i Napoleon",
      content: "Dalmacija od 1805./1806. pripada Francuzima. Ilirske pokrajine obuhvaćaju Dalmaciju, Istru, dio slovenskih zemalja i Hrvatsku južno od Save. Francuzi grade ceste, uvode zakonik i škole, a list Kraljski Dalmatin (1806. – 1810.) prve su novine na hrvatskome jeziku. Istodobno raste porezno i vojno opterećenje te kontinentalna blokada šteti pomorstvu.",
      table: null
    }
  ],
  terms: [
    {
      term: "treći stalež",
      def: "svi koji nisu svećenstvo ni plemstvo"
    },
    {
      term: "restauracija",
      def: "obnova starih dinastija i poretka"
    },
    {
      term: "legitimitet",
      def: "načelo povratka zakonitih vladara"
    },
    {
      term: "kontinentalna blokada",
      def: "zabrana trgovine s Velikom Britanijom od 1806."
    }
  ],
  maturaPattern: "Napoleon i Ilirske pokrajine spominju se u 13 od 22 pregledana roka. Čest je ulomak zakonika ili deklaracije i pitanje o posljedicama za hrvatske zemlje.",
  taskPatterns: [
    {
      pattern: "Izvor govori o jednakosti pred zakonom",
      howToSolve: "Provjeri je li 1789. (Deklaracija) ili 1804. (zakonik koji uređuje brak, vlasništvo i ugovore)."
    },
    {
      pattern: "Posljedica Bečkoga kongresa za hrvatske zemlje",
      howToSolve: "Sve dolaze pod Habsburgovce, ali ostaju upravno razdvojene."
    }
  ],
  shortcuts: [
    "🇫🇷 1789. ideje, 1793. teror, 1799. general, 1804. car",
    "🗺️ Ilirske pokrajine: Ljubljana i Marmont, 1809. – 1813.",
    "🎩 Metternich = red, cenzura, ravnoteža"
  ],
  sources: [
    {
      title: "Deklaracija o pravima čovjeka i građanina, 1789. (prilagođeno)",
      text: "Ljudi se rađaju i žive slobodni i jednaki u pravima. Izvor svake suverenosti u biti je u naciji.",
      questions: [
        {
          q: "Koje načelo starog poretka izvor odbacuje?",
          opts: [
            "staleške povlastice",
            "pravo vlasništva",
            "postojanje države",
            "obranu zemlje"
          ],
          answer: 0,
          exp: "Jednakost u pravima isključuje povlastice po rođenju."
        },
        {
          q: "Koja skupina nije dobila puna politička prava unatoč izvoru?",
          opts: [
            "bogati građani",
            "časnici",
            "žene",
            "odvjetnici"
          ],
          answer: 2,
          exp: "Olympe de Gouges zato je 1791. napisala Deklaraciju o pravima žene."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje.",
      items: [
        {
          event: "pad Bastille",
          year: "1789."
        },
        {
          event: "smaknuće Luja XVI.",
          year: "1793."
        },
        {
          event: "Napoleonovo proglašenje carem",
          year: "1804."
        },
        {
          event: "uspostava Ilirskih pokrajina",
          year: "1809."
        }
      ]
    },
    {
      q: "Poredaj pokrete i društva.",
      items: [
        {
          event: "jakobinci",
          year: "1789."
        },
        {
          event: "ustanak karbonara",
          year: "1820."
        },
        {
          event: "ustanak dekabrista",
          year: "1825."
        },
        {
          event: "Mlada Italija",
          year: "1831."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Zašto francuski ustav iz 1791. i uspostava Konzulata 1799. ne pripadaju istoj fazi Revolucije?",
      steps: [
        "Odredi položaj monarha prema ustavu iz 1791.",
        "Usporedi promjenu 1792. s preuzimanjem vlasti 1799."
      ],
      answer: "Ustav iz 1791. ograničio je kraljevsku vlast i uveo ustavnu monarhiju. Godine 1792. proglašena je republika. Konzulat je nastao nakon Napoleonova udara 1799. i koncentrirao izvršnu vlast u rukama prvoga konzula."
    },
    {
      q: "Ocijeni francusku vlast u hrvatskim zemljama: jedna korist i jedna šteta.",
      steps: [
        "Korist: ceste, zakonik, škole, tisak na hrvatskome.",
        "Šteta: porezi, novačenje i blokada."
      ],
      answer: "Uprava je modernizirana, ali su stanovnici trpjeli porezno i vojno opterećenje te propast pomorstva."
    }
  ],
  mistakes: [
    "❌ Dubrovačka Republika ukinuta 1815.: Francuzi je ukidaju 1808., a 1815. samo nije obnovljena",
    "❌ Zamjena Deklaracije o neovisnosti (1776.) i Deklaracije o pravima (1789.)",
    "❌ Ilirske pokrajine kao cijela Hrvatska: sjever i Slavonija nisu u njima"
  ],
  quiz: [
    {
      q: "Tko je vodio jakobinsku diktaturu?",
      opts: [
        "Danton",
        "Lafayette",
        "Robespierre",
        "Mirabeau"
      ],
      answer: 2,
      exp: "Pogubljen je u srpnju 1794."
    },
    {
      q: "Gdje je bilo središte Ilirskih pokrajina?",
      opts: [
        "u Ljubljani",
        "u Zadru",
        "u Trstu",
        "u Dubrovniku"
      ],
      answer: 0,
      exp: "Guverner je bio maršal Marmont."
    },
    {
      q: "Koje je načelo zastupao Bečki kongres?",
      opts: [
        "samoodređenje naroda",
        "republikansko uređenje",
        "opće pravo glasa",
        "legitimitet"
      ],
      answer: 3,
      exp: "Vraćaju se zakoniti vladari."
    },
    {
      q: "Koje je obilježje Napoleonova zakonika?",
      opts: [
        "obnova staleža",
        "jednakost građana pred zakonom",
        "pravo glasa za žene",
        "ukidanje privatnoga vlasništva"
      ],
      answer: 1,
      exp: "Zakonik štiti i vlasništvo i vjersku snošljivost."
    },
    {
      q: "Koji je kralj došao na francusko prijestolje nakon Srpanjske revolucije?",
      opts: [
        "Karlo X.",
        "Luj Filip",
        "Luj XVIII.",
        "Napoleon III."
      ],
      answer: 1,
      exp: "Revolucija je izbila 1830. i svrgnula Karla X."
    }
  ],
  ultraSummary: [
    "1776. SAD, 1789. Francuska",
    "Jakobinci: teror 1793. – 1794.",
    "Zakonik 1804.: jednakost muških građana i vlasništvo",
    "Ilirske pokrajine 1809. – 1813.",
    "Bečki kongres: legitimitet i ravnoteža"
  ],
  connections: [
    {
      topic: "Hrvatski narodni preporod",
      why: "ilirsko ime i nacionalna ideja"
    },
    {
      topic: "Industrijsko i građansko društvo",
      why: "građanstvo postaje vodeći sloj"
    }
  ]
}

// ─── Industrijsko i građansko društvo ───
const industrijskoIGradanskoDrustvo = {
  slug: "industrijsko-i-gradansko-drustvo",
  title: "Industrijsko i građansko društvo",
  subtitle: "Izumi, društvo, ideologije i kultura 19. stoljeća",
  duration: "26 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 3,
  mustKnow: [
    "Prva industrijska revolucija: Velika Britanija, ugljen, para, tekstil, željeznica",
    "Druga industrijska revolucija: čelik, elektrika, nafta, kemija (kraj 19. st.)",
    "Prethodi agrarna revolucija: Jethro Tull i mehanička sijačica 1701.",
    "Nastaju industrijsko građanstvo i radništvo; urbanizacija i iseljavanje",
    "Ideologije: liberalizam, konzervativizam, socijalizam; Komunistički manifest 1848.",
    "Hrvatska: željeznica 1862., torpedo u Rijeci, iseljavanje i kriza vinarstva"
  ],
  quickConcept: "Više hrane omogućuje više ljudi u gradovima, a stroj zamjenjuje ruku. Tvornica stvara bogatstvo i bijedu istodobno, pa nastaju sindikati i nove ideologije. Hrvatske zemlje kasne jer nemaju kapital ni vlast nad prometnom i carinskom politikom.",
  timeline: [
    {
      year: "1701.",
      event: "Tullova mehanička sijačica"
    },
    {
      year: "1769.",
      event: "Wattov patent za poboljšani parni stroj"
    },
    {
      year: "1807.",
      event: "Fultonov parobrod"
    },
    {
      year: "1825.",
      event: "Prva javna željeznica s parnom vučom (Stockton – Darlington)"
    },
    {
      year: "1848.",
      event: "Komunistički manifest"
    },
    {
      year: "1859.",
      event: "Darwinovo djelo O podrijetlu vrsta"
    },
    {
      year: "1862.",
      event: "Pruga Zidani Most – Zagreb – Sisak",
      hr: true
    },
    {
      year: "1866.",
      event: "Torpedo u Rijeci (Luppis i Whitehead)",
      hr: true
    },
    {
      year: "1895.",
      event: "Röntgenove zrake; prva filmska projekcija braće Lumière"
    },
    {
      year: "1903.",
      event: "Prvi let braće Wright"
    }
  ],
  theory: [
    {
      heading: "Dvije industrijske revolucije",
      content: "",
      table: {
        headers: [
          "Obilježje",
          "Prva",
          "Druga"
        ],
        rows: [
          [
            "Vrijeme",
            "kraj 18. i prva polovica 19. st.",
            "druga polovica 19. st. i početak 20. st."
          ],
          [
            "Energija",
            "ugljen, para",
            "elektrika, nafta"
          ],
          [
            "Grane",
            "tekstil, željezo, željeznica",
            "čelik, kemija, elektroindustrija, automobil"
          ],
          [
            "Vodeće zemlje",
            "Velika Britanija",
            "Njemačka i SAD"
          ],
          [
            "Organizacija",
            "tvornica",
            "monopoli, karteli, tekuća vrpca"
          ]
        ]
      }
    },
    {
      heading: "Društvo i ideologije",
      content: "Zbog prenapučenosti i onečišćene vode gradovima se širi kolera. Radni je dan dug, a rade i žene i djeca. Luditi razbijaju strojeve, čartisti traže pravo glasa, a sindikati bolje uvjete. Liberali traže ustav i slobodu tržišta, konzervativci čuvaju poredak, a Marx i Engels pozivaju na radničku revoluciju. Sufražetkinje traže pravo glasa za žene.",
      table: null
    },
    {
      heading: "Znanost i umjetnost",
      content: "Pasteur razvija mikrobiologiju, Mendeljejev periodni sustav, a Tesla sustav izmjenične struje. Slijed je stilova: klasicizam (red i antika), romantizam (osjećaj i nacija), realizam, impresionizam (svjetlo i trenutak), secesija (vijugava linija, oko 1900.).",
      table: null
    },
    {
      heading: "Hrvatske zemlje",
      content: "Pruge se grade prema potrebama Beča i Budimpešte. Bolesti loze i povlastice talijanskomu vinu pogađaju Dalmaciju, a mnogi odlaze u Ameriku. U Zagrebu Milan Lenuci oblikuje Zelenu potkovu, a Eduard Slavoljub Penkala patentira mehaničku olovku (1906.). Istranin Josip Belušić 1888. patentira velocimetar, uređaj za mjerenje brzine kočija.",
      table: null
    }
  ],
  terms: [
    {
      term: "urbanizacija",
      def: "rast gradova i gradskoga stanovništva"
    },
    {
      term: "proletarijat",
      def: "radnički sloj bez vlasništva nad sredstvima za proizvodnju"
    },
    {
      term: "monopol",
      def: "nadzor tržišta jednoga poduzeća ili udruženja"
    },
    {
      term: "vinska klauzula",
      def: "povlastice uvozu talijanskoga vina u Austro-Ugarsku"
    }
  ],
  maturaPattern: "Industrijalizacija i parni stroj spominju se u 18 od 22 pregledana roka, često kao lenta vremena izuma.",
  taskPatterns: [
    {
      pattern: "Lenta vremena s izumom koji nedostaje",
      howToSolve: "Poveži izum s energijom: para do sredine stoljeća, elektrika i benzin poslije 1870."
    },
    {
      pattern: "Slika umjetničkoga djela",
      howToSolve: "Oštri obrisi i antika znače klasicizam, drama i priroda romantizam, mrlje svjetla impresionizam."
    }
  ],
  shortcuts: [
    "🚂 Sijačica → parni stroj → parobrod → lokomotiva: 1701., 1769., 1807., 1814.",
    "📸 Fotografija → fonograf → gramofon → film",
    "⚡ Prva = para, druga = struja"
  ],
  sources: [
    {
      title: "Opis tvornice, prva polovica 19. st. (primjer za vježbu)",
      text: "Djeca počinju raditi u pet ujutro. Ako zakasne, odbija im se dio plaće. Strojevi se ne zaustavljaju ni za vrijeme objeda, a prašina pamuka puni zrak.",
      questions: [
        {
          q: "Na koju se granu odnosi opis?",
          opts: [
            "rudarstvo",
            "brodogradnju",
            "kemijsku industriju",
            "tekstilnu industriju"
          ],
          answer: 3,
          exp: "Upućuje spomen pamuka."
        },
        {
          q: "Koja je bila dugoročna reakcija na takve uvjete?",
          opts: [
            "osnivanje sindikata i radno zakonodavstvo",
            "povratak cehovima",
            "ukidanje strojeva",
            "obnova kmetstva"
          ],
          answer: 0,
          exp: "Postupno se ograničuju dječji rad i radni dan."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj izume.",
      items: [
        {
          event: "mehanička sijačica",
          year: "1701."
        },
        {
          event: "Wattov parni stroj",
          year: "1769."
        },
        {
          event: "prva javna parna željeznica",
          year: "1825."
        },
        {
          event: "zrakoplov braće Wright",
          year: "1903."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Dvije izložbene cjeline imaju parni stroj, željeznicu, električnu mrežu i kemijske proizvode. Kako ih rasporediti da ilustriraju dvije industrijske revolucije i po jednu društvenu promjenu?",
      steps: [
        "Razvrstaj primjere prema energiji i primjeni.",
        "Poveži tehnologiju s oblikom rada ili života."
      ],
      answer: "Parni stroj i širenje željeznice ilustriraju prvu industrijsku revoluciju i rast gradova i tvorničkog rada. Elektrifikacija i nova kemijska industrija obilježavaju drugu. Električna mreža, primjerice, mijenja rad pogona i gradski život."
    },
    {
      q: "Zašto je industrijalizacija počela u Velikoj Britaniji?",
      steps: [
        "Ima ugljen i željezo.",
        "Kapital i sirovine stižu iz trgovine i kolonija.",
        "Agrarna revolucija oslobađa radnu snagu."
      ],
      answer: "Spoj sirovina, kapitala, radne snage i političke stabilnosti omogućio je raniji početak."
    }
  ],
  mistakes: [
    "❌ Parni stroj kao izum druge industrijske revolucije",
    "❌ Wattu pripisivati prvi parni stroj: on ga je bitno poboljšao",
    "❌ Impresionizam prije romantizma"
  ],
  quiz: [
    {
      q: "Koji je izum potaknuo agrarnu revoluciju?",
      opts: [
        "parobrod",
        "dinamo",
        "mehanička sijačica",
        "telegraf"
      ],
      answer: 2,
      exp: "Izumio ju je Jethro Tull."
    },
    {
      q: "Koji je izvor energije tipičan za drugu industrijsku revoluciju?",
      opts: [
        "vjetar",
        "voda",
        "električna energija",
        "ugljen kao jedini izvor"
      ],
      answer: 2,
      exp: "Uz nju je važna i nafta."
    },
    {
      q: "Tko su autori Komunističkoga manifesta?",
      opts: [
        "Marx i Engels",
        "Smith i Ricardo",
        "Lenjin i Trocki",
        "Owen i Fourier"
      ],
      answer: 0,
      exp: "Objavljen je 1848."
    },
    {
      q: "Koji je urbanistički projekt vezan uz Milana Lenucija?",
      opts: [
        "splitska Riva",
        "riječki Korzo",
        "osječka Tvrđa",
        "zagrebačka Zelena potkova"
      ],
      answer: 3,
      exp: "To je niz trgova i perivoja u Donjemu gradu."
    }
  ],
  ultraSummary: [
    "Agrarna → prva (para) → druga (struja)",
    "Tvornica stvara građanstvo i radništvo",
    "Liberalizam, konzervativizam, socijalizam",
    "Klasicizam → romantizam → realizam → impresionizam → secesija",
    "Hrvatska: kasni razvoj i iseljavanje"
  ],
  connections: [
    {
      topic: "Hrvatska u Austro-Ugarskoj",
      why: "pruge i financije ovise o Budimpešti"
    },
    {
      topic: "Nacije i imperijalizam",
      why: "industrija traži sirovine i tržišta"
    }
  ]
}

// ─── Hrvatski narodni preporod i 1848. ───
const preporodI1848 = {
  slug: "preporod-i-1848",
  title: "Hrvatski narodni preporod i 1848.",
  subtitle: "Od Gajeva pravopisa do bana Jelačića i neoapsolutizma",
  duration: "28 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 4,
  mustKnow: [
    "1830. Gajeva Kratka osnova pravopisa; 1832. Draškovićeva Disertacija",
    "1835. Novine Horvatske i Danica; 1842. Matica ilirska",
    "2. svibnja 1843. Kukuljević govori u Saboru na hrvatskome; 1847. hrvatski postaje službeni jezik",
    "25. ožujka 1848. Zahtijevanja naroda; ban Josip Jelačić",
    "25. travnja 1848. Jelačić ukida kmetstvo; prekid odnosa s ugarskom vladom i rat",
    "1851. – 1860. neoapsolutizam (Bachov apsolutizam)"
  ],
  quickConcept: "Mađarski pritisak da se uvede njihov jezik potiče Hrvate da vlastiti jezik podignu na razinu književnoga i službenoga. Ilirsko ime treba premostiti pokrajinske razlike. Kulturni pokret postaje politički, a 1848. donosi cjelovit program: ujedinjenje, vlastitu vladu i slobodu kmetova.",
  timeline: [
    {
      year: "1832.",
      event: "Draškovićeva Disertacija",
      hr: true
    },
    {
      year: "1835.",
      event: "Prve novine preporoda",
      hr: true
    },
    {
      year: "1841.",
      event: "Osnovane Horvatsko-vugerska i Ilirska stranka",
      hr: true
    },
    {
      year: "1843.",
      event: "Zabrana ilirskoga imena; Kukuljevićev govor",
      hr: true
    },
    {
      year: "29. srpnja 1845.",
      event: "Srpanjske žrtve",
      hr: true
    },
    {
      year: "23. listopada 1847.",
      event: "Hrvatski jezik proglašen službenim",
      hr: true
    },
    {
      year: "ožujak 1848.",
      event: "Revolucija u Beču i Pešti, pad Metternicha"
    },
    {
      year: "25. ožujka 1848.",
      event: "Zahtijevanja naroda",
      hr: true
    },
    {
      year: "rujan 1848.",
      event: "Jelačić prelazi Dravu",
      hr: true
    },
    {
      year: "31. prosinca 1851.",
      event: "Uveden neoapsolutizam"
    }
  ],
  theory: [
    {
      heading: "Povod: jezik i Požun",
      content: "Hrvatski poslanici odlaze na zajednički ugarski sabor u Požunu (današnja Bratislava). Ondje ugarska strana traži da mađarski zamijeni latinski kao službeni jezik, što Hrvati odbijaju.",
      table: null
    },
    {
      heading: "Tijek preporoda",
      content: "Nositelji su građanstvo, svećenstvo i dio plemstva. Janko Drašković traži ujedinjenje hrvatskih zemalja i štokavski kao zajednički jezik. Čitaonice, novine i narodne nošnje šire pokret. Protivnici, takozvani mađaroni, traže čvršću vezu s Ugarskom. Nakon izbora 1845. vojska puca na narod (srpanjske žrtve).",
      table: {
        headers: [
          "Ličnost",
          "Uloga"
        ],
        rows: [
          [
            "Ljudevit Gaj",
            "pravopis, novine, vođa pokreta"
          ],
          [
            "Janko Drašković",
            "politički program"
          ],
          [
            "Ivan Kukuljević Sakcinski",
            "prvi zastupnički govor na hrvatskome u Saboru"
          ],
          [
            "Dimitrija Demeter",
            "kazalište"
          ],
          [
            "Vatroslav Lisinski",
            "opera Ljubav i zloba 1846."
          ],
          [
            "Ivan Mažuranić",
            "jezik i književnost, poslije ban"
          ]
        ]
      }
    },
    {
      heading: "Revolucija 1848. – 1849.",
      content: "Zahtijevanja naroda traže sjedinjenje zemalja, odgovornu vladu, slobodu tiska, ukidanje kmetstva i Jelačića za bana. Mađarska vlada Lajosa Kossutha ne priznaje hrvatsku posebnost, pa Jelačić prekida odnose. U rujnu prelazi Dravu i pripaja Međimurje, a potom sudjeluje u slomu revolucije u Beču. Mađari su poraženi 1849. uz pomoć Rusije.",
      table: null
    },
    {
      heading: "Posljedice",
      content: "Kmetstvo ostaje ukinuto, no politički zahtjevi nisu ispunjeni. Neoapsolutizam uvodi njemački jezik, cenzuru i činovništvo, ali donosi i moderno zakonodavstvo i školstvo. Zagreb 1850. postaje jedinstven grad, a 1852. sjedište nadbiskupije s Jurjem Haulikom.",
      table: null
    }
  ],
  terms: [
    {
      term: "Ilirski pokret",
      def: "hrvatski narodni preporod pod ilirskim imenom"
    },
    {
      term: "mađaroni",
      def: "pristaše čvrste veze s Ugarskom"
    },
    {
      term: "municipalna prava",
      def: "posebna prava Kraljevine Hrvatske"
    },
    {
      term: "oktroirani ustav",
      def: "ustav koji je vladar nametnuo bez parlamenta"
    }
  ],
  maturaPattern: "1848. i Jelačić pojavljuju se u 18 od 22 pregledana roka, a preporod i njegovi nositelji u 16. Vrlo je česta kronologija 1847. – 1868.",
  taskPatterns: [
    {
      pattern: "Dva izvora o istome Jelačićevu pohodu",
      howToSolve: "Usporedi ime za protivnika, ton i cilj autora pa odredi hrvatsku, mađarsku ili bečku perspektivu."
    },
    {
      pattern: "Neposredna posljedica Jelačićeva banovanja",
      howToSolve: "Ukidanje kmetstva, a ne ukidanje Vojne krajine."
    }
  ],
  shortcuts: [
    "🗣️ 1843. govor, 1847. zakon",
    "📅 Zahtijevanja → prekid s Ugarskom → Bach → Nagodba",
    "🎼 Ljubav i zloba = prva hrvatska opera"
  ],
  sources: [
    {
      title: "Zahtijevanja naroda, 25. ožujka 1848. (prilagođeno)",
      text: "Tražimo da se za bana izabere barun Josip Jelačić, da se sjedine sve hrvatske zemlje, da nam se dade vlastita odgovorna vlada i da se ukine kmetstvo.",
      questions: [
        {
          q: "Koji je zahtjev trajno ostvaren iste godine?",
          opts: [
            "sjedinjenje svih zemalja",
            "ukidanje kmetstva",
            "odgovorna vlada za cijelu Hrvatsku",
            "ukidanje Monarhije"
          ],
          answer: 1,
          exp: "Jelačić ga je proglasio 25. travnja 1848."
        },
        {
          q: "Koja je hrvatska pokrajina tada bila pod upravom Beča odvojeno od bana?",
          opts: [
            "Zagorje",
            "Dalmacija",
            "Turopolje",
            "Podravina"
          ],
          answer: 1,
          exp: "Dalmacija je bila zasebna austrijska krunska zemlja."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje.",
      items: [
        {
          event: "Zahtijevanja naroda",
          year: "ožujak 1848."
        },
        {
          event: "Jelačićev prelazak Drave",
          year: "rujan 1848."
        },
        {
          event: "uvođenje neoapsolutizma",
          year: "1851."
        },
        {
          event: "Hrvatsko-ugarska nagodba",
          year: "1868."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Zašto su preporoditelji uzeli ilirsko ime?",
      steps: [
        "Hrvatske su zemlje podijeljene i imaju pokrajinska imena.",
        "Vjerovalo se da su Južni Slaveni potomci Ilira."
      ],
      answer: "Ime je trebalo okupiti sve pokrajine i Južne Slavene oko zajedničkoga jezika."
    }
  ],
  mistakes: [
    "❌ Hrvatski službeni jezik 1843.: tada je govor, odluka je 1847.",
    "❌ Bachov apsolutizam prije revolucije 1848.",
    "❌ Srpanjske žrtve i prosinačke žrtve su isto: srpanjske su 1845., prosinačke 1918."
  ],
  quiz: [
    {
      q: "Tko je napisao Disertaciju?",
      opts: [
        "Gaj",
        "Kukuljević",
        "Vraz",
        "Drašković"
      ],
      answer: 3,
      exp: "Objavljena je 1832. na štokavštini."
    },
    {
      q: "Zašto je 1848. izbio sukob Hrvatske i Ugarske?",
      opts: [
        "zbog odbijanja hrvatske samostalnosti",
        "zbog Bosne",
        "zbog Dalmacije",
        "zbog carinskoga rata"
      ],
      answer: 0,
      exp: "Mađarska je vlada tražila jedinstvenu državu."
    },
    {
      q: "Koji je ban ukinuo kmetstvo?",
      opts: [
        "Ivan Mažuranić",
        "Franjo Vlašić",
        "Josip Jelačić",
        "Franjo Haller"
      ],
      answer: 2,
      exp: "Učinio je to banskim pismom."
    },
    {
      q: "Što je obilježje neoapsolutizma?",
      opts: [
        "parlamentarna vlada",
        "samostalni Sabor",
        "centralizacija i njemački jezik",
        "hrvatski kao jezik uprave"
      ],
      answer: 2,
      exp: "Ustav je ukinut, a Sabor se ne saziva."
    }
  ],
  ultraSummary: [
    "Jezik → novine → politika",
    "1843. govor, 1845. žrtve, 1847. službeni jezik",
    "25. ožujka 1848. Zahtijevanja; 25. travnja kraj kmetstva",
    "Rat s Ugarskom od rujna 1848.",
    "1851. neoapsolutizam"
  ],
  connections: [
    {
      topic: "Hrvatska u Austro-Ugarskoj",
      why: "obnova ustavnosti 1860. i Nagodba 1868."
    },
    {
      topic: "Nacije i imperijalizam",
      why: "1848. u Europi i ujedinjenja"
    }
  ]
}

// ─── Nacionalne države i imperijalizam ───
const nacijeIImperijalizam = {
  slug: "nacije-i-imperijalizam",
  title: "Nacionalne države i imperijalizam",
  subtitle: "Italija, Njemačka, SAD, kolonije i Istočno pitanje",
  duration: "28 min",
  difficulty: "teško",
  maturaRelevance: "ključna",
  order: 5,
  mustKnow: [
    "Italija: Cavour i Garibaldi; kraljevina 1861., Rim 1870.",
    "Njemačka: Bismarck, krv i željezo; ratovi 1864., 1866., 1870.; carstvo 18. siječnja 1871.",
    "Američki građanski rat 1861. – 1865.: Lincoln, ukidanje ropstva",
    "Imperijalizam: podjela Afrike, Berlinska konferencija 1884. – 1885.",
    "Istočno pitanje: tko će naslijediti Osmansko Carstvo; Berlinski kongres 1878.",
    "Aneksija BiH 1908., balkanski ratovi 1912. – 1913."
  ],
  quickConcept: "Nacionalna ideja istodobno spaja (Italija, Njemačka) i razdvaja (Osmansko Carstvo, Austro-Ugarska). Industrijske sile traže sirovine, tržišta i ugled, pa dijele svijet. Suparništvo se seli na Balkan, gdje se sudaraju Austro-Ugarska i Rusija.",
  timeline: [
    {
      year: "1823.",
      event: "Monroeva doktrina"
    },
    {
      year: "1861.",
      event: "Kraljevina Italija; početak Američkoga građanskog rata"
    },
    {
      year: "1866.",
      event: "Bitka kod Sadove (Königgrätz)"
    },
    {
      year: "1870.",
      event: "Bitka kod Sedana"
    },
    {
      year: "1871.",
      event: "Proglašenje Njemačkoga Carstva"
    },
    {
      year: "1878.",
      event: "Berlinski kongres: Austro-Ugarska okupira BiH"
    },
    {
      year: "1882.",
      event: "Trojni savez"
    },
    {
      year: "1907.",
      event: "Zaokružena Trojna antanta"
    },
    {
      year: "1908.",
      event: "Mladoturska revolucija, aneksija BiH"
    },
    {
      year: "1912. – 1913.",
      event: "Balkanski ratovi"
    }
  ],
  theory: [
    {
      heading: "Ujedinjenja",
      content: "",
      table: {
        headers: [
          "",
          "Italija",
          "Njemačka"
        ],
        rows: [
          [
            "Vodeća država",
            "Pijemont-Sardinija",
            "Pruska"
          ],
          [
            "Državnik",
            "Camillo Cavour",
            "Otto von Bismarck"
          ],
          [
            "Način",
            "diplomacija, rat 1859., Garibaldijev pohod 1860.",
            "ratovi s Danskom, Austrijom i Francuskom"
          ],
          [
            "Vladar",
            "Viktor Emanuel II.",
            "Vilim I."
          ]
        ]
      }
    },
    {
      heading: "Dodatno",
      content: "Bismarck poslije vodi Kulturkampf, borbu protiv političkoga utjecaja Katoličke crkve, i gradi sustav saveza protiv Francuske.",
      table: null
    },
    {
      heading: "Američki građanski rat",
      content: "Sjever je industrijski i traži zaštitne carine, Jug je plantažni i ovisi o robovima. Nakon izbora Lincolna 1860. južne države istupaju. Proglas o oslobođenju robova stupa na snagu 1863., a ropstvo ukida 13. amandman 1865. Rat je često nazivan prvim modernim jer uključuje industriju, željeznicu i civile. Potom SAD jača kao gospodarska i imperijalna sila.",
      table: null
    },
    {
      heading: "Imperijalizam i Istočno pitanje",
      content: "Britanija želi pojas od Kaira do Rta, Francuska od zapada do istoka Afrike, pa se sukobljavaju kod Fašode 1898. Japan se modernizira od 1868. Na Balkanu Berlinski kongres priznaje neovisnost Srbije, Crne Gore i Rumunjske, a Austro-Ugarska okupira BiH. Aneksija 1908. izaziva krizu jer vrijeđa Srbiju, Rusiju i Osmansko Carstvo.",
      table: null
    }
  ],
  terms: [
    {
      term: "imperijalizam",
      def: "politika širenja i podčinjavanja drugih zemalja"
    },
    {
      term: "Kulturkampf",
      def: "Bismarckova borba s Katoličkom crkvom"
    },
    {
      term: "aneksija",
      def: "pripajanje tuđega područja"
    },
    {
      term: "Mladoturci",
      def: "pokret za ustav i modernizaciju Osmanskoga Carstva"
    },
    {
      term: "secesija (politička)",
      def: "istupanje iz državne zajednice"
    }
  ],
  maturaPattern: "Imperijalizam i kolonijalizam spominju se u 10, a ujedinjenja Italije i Njemačke u 8 od 22 pregledana roka. Zadatak 47 bio je o Balkanu 1912., aneksiji 1908. i Američkome građanskom ratu.",
  taskPatterns: [
    {
      pattern: "Karikatura država kao osoba",
      howToSolve: "Odredi godinu, prepoznaj simbole (kruna, uniforma, natpis) i saveze pa objasni tko koga podupire."
    },
    {
      pattern: "Posljedica Sedana",
      howToSolve: "Pad Napoleona III., ujedinjenje Njemačke, gubitak Alzasa i Lorene."
    }
  ],
  shortcuts: [
    "🇩🇪 Danska, Austrija, Francuska: 64, 66, 70",
    "🇮🇹 Cavour glava, Garibaldi mač",
    "🧩 1878. okupacija, 1908. aneksija"
  ],
  sources: [
    {
      title: "Berlinska konferencija · Opći akt, članci 34. i 35.",
      text: "U Općem aktu iz 1885. potpisnice su se obvezale obavijestiti ostale o novim posjedima ili protektoratima na afričkim obalama te ondje osigurati dostatnu vlast. Sažetak odredaba Općega akta.",
      questions: [
        {
          q: "Što odredbe pokazuju o kolonijalnom širenju?",
          opts: [
            "Potpisnice su htjele utvrditi pravila za priznavanje novih posjeda među sobom.",
            "Konferencija je povukla sve današnje državne granice u Africi.",
            "Potpisnice su ukinule pravo uspostave protektorata.",
            "Odredbe su uspostavile zajedničko afričko predstavničko tijelo."
          ],
          answer: 0,
          exp: "Članci uređuju obavješćivanje i izvršavanje vlasti. Iz njih se ne može iščitati potpuna podjela unutrašnjosti Afrike."
        }
      ]
    },
    {
      title: "Opis karikature iz časopisa Punch, 1892.",
      text: "Muškarac u kolonijalnoj odjeći stoji raskoračen preko Afrike. Jednom je nogom na Kairu, a drugom na Rtu. U rukama drži telegrafsku žicu.",
      questions: [
        {
          q: "Koju državu predstavlja lik?",
          opts: [
            "Veliku Britaniju",
            "Francusku",
            "Njemačku",
            "Belgiju"
          ],
          answer: 0,
          exp: "Riječ je o prikazu Cecila Rhodesa i zamisli o povezivanju Kaira i Rta."
        },
        {
          q: "Što simbolizira telegrafska žica?",
          opts: [
            "mir među kolonijama",
            "otpor domorodaca",
            "kraj trgovine",
            "povezivanje i nadzor kolonija"
          ],
          answer: 3,
          exp: "Tehnologija omogućuje upravljanje prostorom."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje.",
      items: [
        {
          event: "proglašenje Kraljevine Italije",
          year: "1861."
        },
        {
          event: "proglašenje Njemačkoga Carstva",
          year: "1871."
        },
        {
          event: "Berlinski kongres",
          year: "1878."
        },
        {
          event: "aneksija BiH",
          year: "1908."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Zašto 1861., 1870. i 1871. ne treba pamtiti kao tri zamjenjive oznake „ujedinjenja”?",
      steps: [
        "Razlikuj državu od postupnog uključivanja njezinih područja.",
        "Usporedi s njemačkim slučajem."
      ],
      answer: "Kraljevina Italija proglašena je 1861., a Rim je uključen 1870. Njemačko Carstvo proglašeno je 1871., nakon rata s Francuskom, uz vodeću ulogu Pruske."
    },
    {
      q: "Zašto je aneksija BiH dovela Europu u krizu?",
      steps: [
        "Srbija računa na BiH, a Rusija je podupire.",
        "Njemačka staje uz Austro-Ugarsku."
      ],
      answer: "Učvrstila je suprotstavljene saveze i neprijateljstvo Srbije i Austro-Ugarske."
    }
  ],
  mistakes: [
    "❌ Okupacija i aneksija BiH kao isti događaj",
    "❌ Italija ujedinjena u cijelosti 1861.: Venecija je pripojena 1866., Rim 1870.",
    "❌ Lincoln je odmah 1861. ukinuo ropstvo"
  ],
  quiz: [
    {
      q: "Koja je bitka odlučila rat Pruske i Austrije?",
      opts: [
        "Sedan",
        "Sadova",
        "Solferino",
        "Waterloo"
      ],
      answer: 1,
      exp: "Bitka je bila 1866."
    },
    {
      q: "Što je odlučio Berlinski kongres o BiH?",
      opts: [
        "da postane neovisna",
        "da je Austro-Ugarska okupira",
        "da pripadne Srbiji",
        "da ostane pod izravnom osmanskom upravom"
      ],
      answer: 1,
      exp: "Formalno je ostala pod sultanom do 1908."
    },
    {
      q: "Čemu se protivila Monroeva doktrina?",
      opts: [
        "ropstvu",
        "useljavanju",
        "slobodnoj trgovini",
        "europskomu miješanju u Ameriku"
      ],
      answer: 3,
      exp: "Proglašena je 1823."
    },
    {
      q: "Što znači Kulturkampf?",
      opts: [
        "sukob Bismarcka i Katoličke crkve",
        "rat protiv Danske",
        "kolonijalna politika",
        "školska reforma u Austriji"
      ],
      answer: 0,
      exp: "Vodio se 70-ih godina 19. stoljeća."
    }
  ],
  ultraSummary: [
    "Italija 1861./1870., Njemačka 1871.",
    "SAD: 1861. – 1865., kraj ropstva",
    "Afrika podijeljena, Berlin 1884. – 1885.",
    "1878. okupacija, 1908. aneksija BiH",
    "Balkan spaja Istočno pitanje i saveze"
  ],
  connections: [
    {
      topic: "Prvi svjetski rat",
      why: "savezi i Balkan vode u rat"
    },
    {
      topic: "Hrvatska u Austro-Ugarskoj",
      why: "aneksija utječe na hrvatske planove trijalizma"
    }
  ]
}

// ─── Hrvatska 1860. – 1914. ───
const hrvatskaUAustroUgarskoj = {
  slug: "hrvatska-u-austro-ugarskoj",
  title: "Hrvatska 1860. – 1914.",
  subtitle: "Nagodba, Mažuranić, Khuen i novi kurs",
  duration: "30 min",
  difficulty: "teško",
  maturaRelevance: "ključna",
  order: 6,
  mustKnow: [
    "1861. nastaju Narodna stranka (Strossmayer) i Stranka prava (Starčević, Kvaternik)",
    "1867. Austro-ugarska nagodba: dualizam; 1868. Hrvatsko-ugarska nagodba",
    "Autonomija: unutarnji poslovi, bogoštovlje i nastava, pravosuđe; financije su zajedničke",
    "1873. – 1880. ban Ivan Mažuranić; 1874. moderno Sveučilište u Zagrebu",
    "1883. – 1903. ban Khuen-Héderváry: mađarizacija i izborno nasilje",
    "1905. Riječka i Zadarska rezolucija; Hrvatsko-srpska koalicija"
  ],
  quickConcept: "Dualizam dijeli Hrvate na austrijski (Dalmacija, Istra) i ugarski dio (Banska Hrvatska). Nagodba priznaje Hrvatsku kao politički narod, ali novac i imenovanje bana drži Budimpešta. Hrvatske se stranke razlikuju po tome u kome traže saveznika: u Beču, Pešti, Slavenima ili samo u sebi.",
  timeline: [
    {
      year: "1860.",
      event: "Listopadska diploma, obnova ustavnosti"
    },
    {
      year: "1861.",
      event: "Hrvatski sabor; nastanak stranaka",
      hr: true
    },
    {
      year: "1867.",
      event: "Austro-ugarska nagodba"
    },
    {
      year: "1868.",
      event: "Hrvatsko-ugarska nagodba",
      hr: true
    },
    {
      year: "1871.",
      event: "Rakovička buna",
      hr: true
    },
    {
      year: "1874.",
      event: "Sveučilište u Zagrebu",
      hr: true
    },
    {
      year: "1881.",
      event: "Vojna krajina pripojena Banskoj Hrvatskoj",
      hr: true
    },
    {
      year: "1895.",
      event: "Otvorenje kazališta; spaljivanje mađarske zastave",
      hr: true
    },
    {
      year: "1904.",
      event: "Osnovana Hrvatska pučka seljačka stranka",
      hr: true
    },
    {
      year: "1905.",
      event: "Riječka rezolucija",
      hr: true
    },
    {
      year: "1912.",
      event: "Komesarijat Slavka Cuvaja",
      hr: true
    }
  ],
  theory: [
    {
      heading: "Nagodba 1868.",
      content: "Hrvatska ima Sabor, autonomnu vladu, hrvatski jezik i zastavu. No bana predlaže ugarski ministar predsjednik, a zajedničke su financije, promet i trgovina. Rijeka je umetnutim tekstom (riječka krpica) prepuštena izravnoj ugarskoj upravi.",
      table: {
        headers: [
          "Stranka",
          "Vođe",
          "Program"
        ],
        rows: [
          [
            "Narodna stranka",
            "Strossmayer, Rački",
            "južnoslavenska suradnja, federalizam"
          ],
          [
            "Stranka prava",
            "Starčević, Kvaternik",
            "samostalna hrvatska država na temelju povijesnoga prava"
          ],
          [
            "Unionisti",
            "Levin Rauch",
            "veza s Ugarskom"
          ],
          [
            "Hrvatska pučka seljačka stranka",
            "Antun i Stjepan Radić",
            "prava i prosvjeta seljaka"
          ],
          [
            "Hrvatsko-srpska koalicija",
            "Supilo, Trumbić, Pribićević",
            "novi kurs, suradnja s mađarskom oporbom i Talijanima"
          ]
        ]
      }
    },
    {
      heading: "Banovi",
      content: "Mažuranić, ban pučanin, odvaja sudstvo od uprave i uvodi obvezno pučko školstvo (1874.). Khuen koristi neravnopravan izborni zakon, potiče srpsko-hrvatske sukobe i nameće mađarske natpise. Nemiri 1883. i 1903. ruše povjerenje u Nagodbu.",
      table: null
    },
    {
      heading: "Dalmacija i Istra",
      content: "Q Tko je bio ban u doba Banske konferencije 1860./1861.? | Jelačić | =Šokčević | Mažuranić | Rauch | Konferencija je pripremala izbore za Sabor 1861. U Dalmaciji narodnjaci (Mihovil Pavlinović, Miho Klaić) traže sjedinjenje, a autonomaši zadržavanje pokrajine. U Istri se za hrvatska prava bori biskup Juraj Dobrila.",
      table: null
    },
    {
      heading: "Redoslijed banova i događaja",
      content: "",
      table: {
        headers: [
          "Ban",
          "Razdoblje",
          "Po čemu ga pamtimo"
        ],
        rows: [
          [
            "Josip Jelačić",
            "1848. – 1859.",
            "kraj kmetstva, neoapsolutizam"
          ],
          [
            "Josip Šokčević",
            "1860. – 1867.",
            "Banska konferencija, hrvatski jezik u uredima, Sabor 1861."
          ],
          [
            "Levin Rauch",
            "1868. – 1871.",
            "Nagodba i unionistička većina"
          ],
          [
            "Ivan Mažuranić",
            "1873. – 1880.",
            "reforme i sveučilište"
          ],
          [
            "Ladislav Pejačević",
            "1880. – 1883.",
            "pripojenje Vojne krajine 1881.; ostavka zbog dvojezičnih grbova"
          ],
          [
            "Dragutin Khuen-Héderváry",
            "1883. – 1903.",
            "mađarizacija"
          ],
          [
            "Teodor Pejačević",
            "1903. – 1907.",
            "blaža vlast nakon nemira 1903."
          ]
        ]
      }
    },
    {
      heading: "Banska konferencija i Sabor 1861.",
      content: "Banska konferencija 1860./1861. priprema izborni red za Sabor i traži sjedinjenje s Dalmacijom. Sabor 1861. člankom 42. prihvaća samo savez s Ugarskom koji priznaje hrvatsku samostalnost i cjelovitost. Izidor Kršnjavi kao predstojnik Odjela za bogoštovlje i nastavu krajem stoljeća potiče gradnju škola i umjetnost.",
      table: null
    }
  ],
  terms: [
    {
      term: "dualizam",
      def: "uređenje Monarhije kao dviju ravnopravnih država"
    },
    {
      term: "trijalizam",
      def: "zamisao o trećoj, južnoslavenskoj jedinici Monarhije"
    },
    {
      term: "riječka krpica",
      def: "naknadno umetnuti tekst o Rijeci u Nagodbi"
    },
    {
      term: "pravaši",
      def: "pristaše Stranke prava"
    },
    {
      term: "novi kurs",
      def: "politika okretanja od Beča prema mađarskoj i talijanskoj oporbi te Srbima"
    }
  ],
  maturaPattern: "Nagodba, stranke i banovi druge polovice 19. st. spominju se u 20 od 22 pregledana roka. Česti su govori i pisma iz kojih treba prepoznati stranku ili autora.",
  taskPatterns: [
    {
      pattern: "Govor i pitanje o stranci",
      howToSolve: "Povijesno pravo i samostalnost su pravaši, slavenska uzajamnost narodnjaci, prosvjeta seljaka HPSS."
    },
    {
      pattern: "Posljedica Rakovičke bune",
      howToSolve: "Zabrana djelovanja Stranke prava."
    }
  ],
  shortcuts: [
    "📅 67 Austrija i Ugarska, 68 Hrvatska i Ugarska",
    "🎓 Mažuranić = moderno (škola, sud, sveučilište 1874.)",
    "🧾 Khuen = 20 godina, 1883. – 1903."
  ],
  sources: [
    {
      title: "Riječka rezolucija, 1905. (prilagođeno)",
      text: "Hrvatski zastupnici smatraju dužnošću boriti se uz mađarski narod za ispunjenje njegovih prava, uvjereni da će to koristiti i hrvatskomu narodu.",
      questions: [
        {
          q: "Kako se naziva ta politika?",
          opts: [
            "trijalizam",
            "unionizam",
            "novi kurs",
            "neoapsolutizam"
          ],
          answer: 2,
          exp: "Zagovarali su je Supilo i Trumbić."
        },
        {
          q: "Što su autori očekivali zauzvrat?",
          opts: [
            "ukidanje Sabora",
            "aneksiju BiH",
            "ispunjenje Nagodbe i sjedinjenje s Dalmacijom",
            "povratak Khuena"
          ],
          answer: 2,
          exp: "Podupiru mađarsku oporbu protiv Beča uz uvjet hrvatskih ustupaka."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje.",
      items: [
        {
          event: "Hrvatsko-ugarska nagodba",
          year: "1868."
        },
        {
          event: "Rakovička buna",
          year: "1871."
        },
        {
          event: "početak Khuenove vlasti",
          year: "1883."
        },
        {
          event: "Riječka rezolucija",
          year: "1905."
        }
      ]
    },
    {
      q: "Poredaj hrvatske banove.",
      items: [
        {
          event: "Josip Jelačić",
          year: "1848."
        },
        {
          event: "Josip Šokčević",
          year: "1860."
        },
        {
          event: "Ivan Mažuranić",
          year: "1873."
        },
        {
          event: "Dragutin Khuen-Héderváry",
          year: "1883."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Usporedi izbor Ferdinanda 1527., promjenu feudalnih odnosa 1848. i Hrvatsko-ugarsku nagodbu 1868. Po čemu pripadaju različitim vrstama političke ili društvene promjene?",
      steps: [
        "Razvrstaj primjere prema dinastiji, društvenom poretku i autonomiji.",
        "Objasni jedan konkretan učinak svakoga zbivanja."
      ],
      answer: "Izbor 1527. označuje prihvaćanje habsburškoga vladara, promjene 1848. uključuju ukidanje kmetstva, a Nagodba 1868. uređuje odnose Hrvatske i Ugarske te ograničenu autonomiju Hrvatske i Slavonije."
    },
    {
      q: "Navedi po jednu prednost i nedostatak Nagodbe.",
      steps: [
        "Prednost: priznat politički narod i autonomija.",
        "Nedostatak: financije, Rijeka i ban ovise o Ugarskoj."
      ],
      answer: "Hrvatska dobiva samoupravu u trima poslovima, ali bez financijske samostalnosti."
    }
  ],
  mistakes: [
    "❌ Dalmacija je dio Hrvatske po Nagodbi: ostaje u austrijskome dijelu",
    "❌ Vojna krajina pripojena 1873.: tada je razvojačenje, pripojenje je 1881.",
    "❌ Strossmayer kao vođa pravaša"
  ],
  quiz: [
    {
      q: "Koji posao Nagodbom nije autonoman?",
      opts: [
        "financije",
        "nastava",
        "pravosuđe",
        "bogoštovlje"
      ],
      answer: 0,
      exp: "Upravo je financijska ovisnost bila najveća slabost."
    },
    {
      q: "Tko je predvodio Rakovičku bunu?",
      opts: [
        "Ante Starčević",
        "Mihovil Pavlinović",
        "Frano Supilo",
        "Eugen Kvaternik"
      ],
      answer: 3,
      exp: "Kvaternik je u njoj poginuo 1871."
    },
    {
      q: "Tko je ban u doba osnutka modernoga sveučilišta?",
      opts: [
        "Rauch",
        "Mažuranić",
        "Khuen-Héderváry",
        "Jelačić"
      ],
      answer: 1,
      exp: "Sveučilište je otvoreno 1874."
    },
    {
      q: "Za što su se zauzimala braća Radić?",
      opts: [
        "za unionizam",
        "za politička prava seljaka",
        "za autonomaštvo",
        "za riječku krpicu"
      ],
      answer: 1,
      exp: "HPSS je osnovan 1904."
    }
  ],
  ultraSummary: [
    "1861. stranke, 1868. Nagodba",
    "Autonomija bez financija",
    "Mažuranić reforme, Khuen pritisak",
    "1905. novi kurs i koalicija",
    "Dalmacija i Istra ostaju izvan Banske Hrvatske"
  ],
  connections: [
    {
      topic: "Prvi svjetski rat",
      why: "kraj Monarhije i nova država"
    },
    {
      topic: "Prva Jugoslavija",
      why: "Radić i seljačka stranka postaju glavna hrvatska snaga"
    }
  ]
}

// ─── Prvi svjetski rat i raspad Monarhije ───
const prviSvjetskiRat = {
  slug: "prvi-svjetski-rat",
  title: "Prvi svjetski rat i raspad Monarhije",
  subtitle: "Uzroci, bojišta i hrvatske zemlje 1914. – 1918.",
  duration: "28 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 7,
  mustKnow: [
    "Uzroci: imperijalizam, savezi, naoružanje, nacionalizam; povod: Sarajevski atentat 28. lipnja 1914.",
    "Centralne sile: Njemačka, Austro-Ugarska, Osmansko Carstvo, Bugarska",
    "1915. Londonski ugovor: Italiji se obećavaju Istra i dio Dalmacije",
    "1917.: SAD ulazi u rat, revolucije u Rusiji",
    "29. listopada 1918. Sabor raskida veze s Monarhijom; Država SHS",
    "1. prosinca 1918. Kraljevstvo Srba, Hrvata i Slovenaca"
  ],
  quickConcept: "Lokalni sukob Austro-Ugarske i Srbije zbog saveza u tjedan dana postaje europski rat. Brze pobjede nema, pa nastaje iscrpljujući rov i totalni rat koji troši cijelo društvo. Poraz ruši četiri carstva, a hrvatske zemlje ulaze u zajednicu sa Srbijom bez jasnih jamstava.",
  timeline: [
    {
      year: "28. lipnja 1914.",
      event: "Atentat u Sarajevu"
    },
    {
      year: "28. srpnja 1914.",
      event: "Austro-Ugarska objavljuje rat Srbiji"
    },
    {
      year: "26. travnja 1915.",
      event: "Londonski ugovor"
    },
    {
      year: "1916.",
      event: "Verdun i Somme"
    },
    {
      year: "6. travnja 1917.",
      event: "SAD ulazi u rat"
    },
    {
      year: "30. svibnja 1917.",
      event: "Svibanjska deklaracija",
      hr: true
    },
    {
      year: "20. srpnja 1917.",
      event: "Krfska deklaracija",
      hr: true
    },
    {
      year: "siječanj 1918.",
      event: "Wilsonovih 14 točaka"
    },
    {
      year: "29. listopada 1918.",
      event: "Hrvatski sabor proglašava raskid s Monarhijom",
      hr: true
    },
    {
      year: "11. studenoga 1918.",
      event: "Primirje na zapadu"
    },
    {
      year: "1. prosinca 1918.",
      event: "Proglašeno ujedinjenje u Beogradu",
      hr: true
    }
  ],
  theory: [
    {
      heading: "Uzroci, savezi i tijek",
      content: "Trojni savez čine Njemačka, Austro-Ugarska i Italija, a Antantu Francuska, Rusija i Velika Britanija. Schlieffenov plan propada na Marni. Italija 1915. prelazi na stranu Antante. Novo oružje su strojnica, bojni otrovi, tenk, zrakoplov i podmornica.",
      table: {
        headers: [
          "Bojište",
          "Ključno"
        ],
        rows: [
          [
            "Zapadno",
            "Marna, Verdun, Somme, rovovi"
          ],
          [
            "Istočno",
            "pokretnije, Rusija izlazi mirom u Brest-Litovsku 1918."
          ],
          [
            "Balkansko",
            "napad na Srbiju, povlačenje preko Albanije, Solunska fronta"
          ],
          [
            "Talijansko",
            "Soča, Kobarid 1917., Piave"
          ],
          [
            "Galipolje",
            "neuspjelo iskrcavanje Antante 1915."
          ]
        ]
      }
    },
    {
      heading: "Hrvatske zemlje i politika",
      content: "Hrvati ratuju u austrougarskoj vojsci na svim bojištima, a zapovjednik na Soči je Svetozar Boroević. Zaleđe trpi oskudicu, pojavljuje se zeleni kadar. Jugoslavenski odbor (Supilo, Trumbić, Meštrović) u Londonu radi protiv Londonskoga ugovora.",
      table: {
        headers: [
          "Dokument",
          "Tko",
          "Što traži"
        ],
        rows: [
          [
            "Svibanjska deklaracija 1917.",
            "južnoslavenski zastupnici u Beču",
            "ujedinjenje unutar Monarhije"
          ],
          [
            "Krfska deklaracija 1917.",
            "srpska vlada i Jugoslavenski odbor",
            "ujedinjenje pod Karađorđevićima"
          ]
        ]
      }
    },
    {
      heading: "Prosinac 1918.",
      content: "Država SHS nema priznanje ni vojsku, a talijanska vojska zauzima obalu. Narodno vijeće zato žuri s ujedinjenjem. Stjepan Radić upozorava zastupnike da ne srljaju kao guske u maglu. Neuspješna je i Ženevska deklaracija iz studenoga 1918., koja je predviđala ravnopravnost Države SHS i Srbije. Prosvjed na Jelačićevu trgu 5. prosinca 1918. ugušen je pucnjavom (prosinačke žrtve).",
      table: null
    }
  ],
  terms: [
    {
      term: "totalni rat",
      def: "rat koji uključuje cijelo društvo i gospodarstvo"
    },
    {
      term: "ultimatum",
      def: "zahtjev s prijetnjom i rokom"
    },
    {
      term: "zeleni kadar",
      def: "vojni bjegunci u šumama"
    },
    {
      term: "Narodno vijeće SHS",
      def: "predstavničko tijelo Države SHS sa sjedištem u Zagrebu"
    }
  ],
  maturaPattern: "Prvi svjetski rat spominje se u 21 od 22 pregledana roka. Zadatak 47 u ljetnome roku 2022. tražio je imperijalizam, saveze, Londonski ugovor i Centralne sile.",
  taskPatterns: [
    {
      pattern: "Tekst ultimatuma",
      howToSolve: "Adresat je Srbija, posljedica odbijanja rat."
    },
    {
      pattern: "Zašto je ujedinjenje bilo brzo i bez uvjeta?",
      howToSolve: "Navedi talijansko napredovanje, nerede, nepriznatost i političku podijeljenost."
    }
  ],
  shortcuts: [
    "🗓️ 29. 10. raskid, 1. 12. ujedinjenje, 5. 12. žrtve",
    "🇮🇹 Italija: Trojni savez 1882., Antanta 1915.",
    "📜 Svibanjska = unutar Monarhije; Krfska = izvan nje"
  ],
  sources: [
    {
      title: "Zaključak Hrvatskoga sabora, 29. listopada 1918. (prilagođeno)",
      text: "Razrješuju se svi dosadašnji državnopravni odnosi između Kraljevine Hrvatske, Slavonije i Dalmacije s jedne te Ugarske i Austrije s druge strane.",
      questions: [
        {
          q: "Što je neposredno nastalo nakon ove odluke?",
          opts: [
            "Kraljevina Jugoslavija",
            "Banovina Hrvatska",
            "Nezavisna Država Hrvatska",
            "Država Slovenaca, Hrvata i Srba"
          ],
          answer: 3,
          exp: "Dvije zajednice treba razlikovati: Država SHS i Kraljevstvo SHS."
        },
        {
          q: "Koji raniji dokument Sabor time prestaje priznavati?",
          opts: [
            "Hrvatsko-ugarsku nagodbu",
            "Pactu conventu",
            "Vidovdanski ustav",
            "Londonski ugovor"
          ],
          answer: 0,
          exp: "Nagodba je uređivala odnose s Ugarskom od 1868."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje.",
      items: [
        {
          event: "Sarajevski atentat",
          year: "28. lipnja 1914."
        },
        {
          event: "Londonski ugovor",
          year: "1915."
        },
        {
          event: "Krfska deklaracija",
          year: "1917."
        },
        {
          event: "raskid Sabora s Monarhijom",
          year: "29. listopada 1918."
        }
      ]
    }
  ],
  extended: [
    {
      title: "Zadatak produženoga odgovora: put u Prvi svjetski rat",
      source: "Zamisli karikaturu iz 1914. na kojoj se u lancu drže likovi s natpisima Srbija, Austro-Ugarska, Rusija, Njemačka, Francuska i Velika Britanija. Svaki prijeti sljedećemu.",
      parts: [
        {
          q: "Objasni društveno-povijesne okolnosti koristeći se pojmovima.",
          criteria: [
            "imperijalizam",
            "Trojni savez i Trojna antanta",
            "aneksija BiH",
            "balkanski ratovi",
            "Sarajevski atentat",
            "posljedice rata za Europu"
          ],
          model: "Imperijalizam je natjecanje sila za kolonije, sirovine i tržišta. Njemačka traži mjesto među starim kolonijalnim silama, što zaoštrava odnose s Velikom Britanijom i Francuskom. Sile se vežu u Trojni savez (Njemačka, Austro-Ugarska, Italija) i Trojnu antantu (Francuska, Rusija, Velika Britanija). Austro-Ugarska 1908. anektira BiH, što Srbija i Rusija smatraju prijetnjom. U balkanskim ratovima Srbija jača i postaje još veći suparnik Monarhije. Gavrilo Princip 28. lipnja 1914. ubija Franju Ferdinanda. Austro-Ugarska uz potporu Njemačke šalje ultimatum Srbiji i objavljuje rat, a savezi uvlače ostale. Rat odnosi milijune života, ruši četiri carstva i ostavlja mir s kojim su mnogi nezadovoljni."
        },
        {
          q: "Komu je karikatura namijenjena te koja joj je svrha i poruka?",
          criteria: [
            "namjena",
            "svrha",
            "poruka"
          ],
          model: "Namijenjena je čitateljima novina, odnosno domaćoj javnosti. Svrha je upozoriti na opasnost lančanoga uvlačenja u rat. Poruka je da savezi lokalni sukob pretvaraju u opći rat."
        },
        {
          q: "Navedi tri elementa koji upućuju na poruku.",
          criteria: [
            "element 1",
            "element 2",
            "element 3"
          ],
          model: "Natpisi s imenima država, prijeteće držanje likova i lanac u kojemu svaki povlači sljedećega."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Razvrstaj dugotrajno suparništvo velikih sila, sarajevski atentat, austro-ugarski ultimatum Srbiji i širenje sukoba kroz saveze prema njihovoj ulozi u izbijanju rata.",
      steps: [
        "Razlikuj pozadinski uzrok, povod i odluku koja eskalira sukob.",
        "Objasni kako je sukob prerastao regionalne okvire."
      ],
      answer: "Rivalstvo velikih sila bilo je dugoročan uzrok, atentat povod, a ultimatum i odluke donesene u Srpanjskoj krizi koraci prema ratu. Savezniške i vojne obveze te odluke država proširile su sukob."
    },
    {
      q: "Usporedi Svibanjsku i Krfsku deklaraciju.",
      steps: [
        "Obje traže južnoslavensko ujedinjenje.",
        "Svibanjska ostaje unutar Monarhije, Krfska traži novu državu s dinastijom Karađorđević."
      ],
      answer: "Cilj je sličan, ali su okvir i dinastija različiti."
    }
  ],
  mistakes: [
    "❌ Država SHS i Kraljevstvo SHS kao ista država",
    "❌ Atentat kao jedini uzrok: on je povod",
    "❌ Italija kao ratna saveznica Centralnih sila"
  ],
  quiz: [
    {
      q: "Što je Italiji obećano Londonskim ugovorom?",
      opts: [
        "Slovenija",
        "Bosna i Hercegovina",
        "Istra i dio Dalmacije",
        "cijela Hrvatska"
      ],
      answer: 2,
      exp: "Zauzvrat je ušla u rat na strani Antante."
    },
    {
      q: "Koja se država povukla iz rata mirom u Brest-Litovsku?",
      opts: [
        "Italija",
        "Srbija",
        "Rusija",
        "Rumunjska"
      ],
      answer: 2,
      exp: "Boljševička vlada potpisala je mir u ožujku 1918."
    },
    {
      q: "Koji je događaj uveo SAD u rat?",
      opts: [
        "neograničeni podmornički rat",
        "bitka na Sommi",
        "atentat u Sarajevu",
        "Brest-Litovsk"
      ],
      answer: 0,
      exp: "Uz to je djelovao i Zimmermannov telegram."
    },
    {
      q: "Tko je bio član Jugoslavenskoga odbora?",
      opts: [
        "Josip Frank",
        "Khuen-Héderváry",
        "Svetozar Boroević",
        "Ante Trumbić"
      ],
      answer: 3,
      exp: "Bio je njegov predsjednik."
    }
  ],
  ultraSummary: [
    "Uzroci: imperijalizam, savezi, nacionalizam; povod: Sarajevo",
    "Rovovi i totalni rat",
    "1915. London, 1917. SAD i Rusija",
    "29. 10. 1918. Država SHS",
    "1. 12. 1918. Kraljevstvo SHS"
  ],
  connections: [
    {
      topic: "Međuratno razdoblje",
      why: "mir stvara nove sukobe"
    },
    {
      topic: "Prva Jugoslavija",
      why: "posljedice ujedinjenja bez jamstava"
    }
  ]
}

export const module03 = {
  slug: "od-18-stoljeca-do-1918",
  title: "Od početka 18. stoljeća do 1918.",
  subtitle: "Prosvjetiteljstvo, revolucije, nacije i Prvi svjetski rat (15 bodova)",
  icon: "⚙️",
  color: "#e9b446",
  colorDim: "rgba(233,180,70,.08)",
  order: 3,
  chapters: [prosvijeceniApsolutizam, revolucijeINapoleon, industrijskoIGradanskoDrustvo, preporodI1848, nacijeIImperijalizam, hrvatskaUAustroUgarskoj, prviSvjetskiRat],
}
