/**
 * Skripte — Povijest
 * Modul 02: Srednji i rani novi vijek
 * Područja prate NCVVO ispitni katalog 2026./2027. Izvori: ../IZVORI.md
 * Zadatci su autorski; nisu preuzeti iz provedenih ispita.
 */

// ─── Rani srednji vijek u Europi ───
const raniSrednjiVijek = {
  slug: "rani-srednji-vijek",
  title: "Rani srednji vijek u Europi",
  subtitle: "Franci, Bizant, islam i feudalno društvo",
  duration: "25 min",
  difficulty: "srednje",
  maturaRelevance: "visoka",
  order: 1,
  mustKnow: [
    "Karlo Veliki okrunjen je za cara 800.; Verdunski ugovor 843. dijeli Franačku na tri dijela",
    "Bizant čuva rimsku tradiciju; Justinijan: Corpus iuris civilis i Hagia Sofija",
    "Islam: Muhamed, hidžra 622., brzo arapsko širenje; Poitiers 732.",
    "Feudalizam: senior daje feud, vazal duguje vjernost i vojnu službu",
    "Kmet duguje tlaku, naturalnu i novčanu rentu te crkvenu desetinu",
    "Crkveni raskol 1054.: Katolička i Pravoslavna crkva"
  ],
  quickConcept: "Nakon pada Zapada Europa traži novi poredak. Na Zapadu ga stvaraju Franci u savezu s papom, na Istoku opstaje Bizant, a s juga dolazi islam. Budući da središnja vlast nema novca ni činovnika, vlast se dijeli zajedno sa zemljom. To je bit feudalizma.",
  timeline: [
    {
      year: "527. – 565.",
      event: "Justinijanova vladavina"
    },
    {
      year: "622.",
      event: "Hidžra, početak islamskoga kalendara"
    },
    {
      year: "732.",
      event: "Bitka kod Poitiersa"
    },
    {
      year: "800.",
      event: "Krunidba Karla Velikog u Rimu"
    },
    {
      year: "812.",
      event: "Aachenski mir Franačke i Bizanta"
    },
    {
      year: "843.",
      event: "Verdunski ugovor"
    },
    {
      year: "962.",
      event: "Oton I. postaje car"
    },
    {
      year: "1054.",
      event: "Crkveni raskol"
    }
  ],
  theory: [
    {
      heading: "Tri civilizacijska kruga",
      content: "Franački vladari vežu se uz papu, a Karlo Veliki obnavlja carsku ideju i školstvo (karolinška renesansa). U Bizantu car ima velik utjecaj na Crkvu (cezaropapizam). Arapi u jednome stoljeću osvajaju prostor od Inda do Španjolske te prenose znanje iz medicine, astronomije i matematike. Preko Córdobe i Sicilije to znanje dolazi u Europu.",
      table: {
        headers: [
          "Obilježje",
          "Franačka",
          "Bizant",
          "Arapski kalifat"
        ],
        rows: [
          [
            "Vjera",
            "rimsko kršćanstvo",
            "istočno kršćanstvo",
            "islam"
          ],
          [
            "Vladar",
            "kralj, od 800. car",
            "bazilej",
            "kalif"
          ],
          [
            "Baština",
            "latinska",
            "grčka i rimska",
            "arapska, uz grčku i perzijsku"
          ],
          [
            "Doprinos",
            "škole, karolina",
            "pravo, mozaici, diplomacija",
            "brojke, medicina, papir"
          ]
        ]
      }
    },
    {
      heading: "Feudalno društvo",
      content: "Senior i vazal sklapaju osobni odnos zakletvom i činom investiture. Vlastelinstvo ima alod (vlasnikovu zemlju) i selišta koja obrađuju kmetovi. Društvo se dijeli na one koji mole, ratuju i rade. Kmet nije rob jer ima obitelj i selište, ali je vezan uz zemlju i podložan gospodaru.",
      table: null
    }
  ],
  terms: [
    {
      term: "feud",
      def: "zemlja ili prihod koji senior daje vazalu u zamjenu za službu"
    },
    {
      term: "investitura",
      def: "svečano uvođenje u posjed ili službu"
    },
    {
      term: "tlaka",
      def: "besplatan rad kmeta na gospodarevoj zemlji"
    },
    {
      term: "ikonoklazam",
      def: "pokret protiv štovanja slika u Bizantu u 8. i 9. stoljeću"
    },
    {
      term: "kalif",
      def: "Muhamedov nasljednik, vjerski i politički vođa"
    }
  ],
  maturaPattern: "Feudalni odnosi i kmetovi spominju se u 18 od 22 pregledana roka. Često se traži prepoznavanje strana u zakletvi vjernosti ili obveze kmeta.",
  taskPatterns: [
    {
      pattern: "Tekst zakletve",
      howToSolve: "Tko obećava vjernost, vazal je. Tko daje posjed i zaštitu, senior je."
    },
    {
      pattern: "Uzrok i posljedica raskola 1054.",
      howToSolve: "Uzrok su sporovi o vlasti pape i obredu, posljedica trajna podjela Crkve."
    }
  ],
  shortcuts: [
    "🗓️ 395. dijeli Carstvo, 1054. dijeli Crkvu",
    "🤝 812. Aachen: Istra i dalmatinsko zaleđe Francima, dalmatinski gradovi Bizantu"
  ],
  sources: [
    {
      title: "Zakletva vazala (primjer za vježbu)",
      text: "Bit ću vjeran svojemu gospodaru, štitit ću njegov život i čast i odazvati se kad me pozove u rat. On će meni osigurati posjed od kojega ću živjeti.",
      questions: [
        {
          q: "Tko izgovara zakletvu?",
          opts: [
            "senior",
            "vazal",
            "kmet",
            "opat"
          ],
          answer: 1,
          exp: "Govornik obećava vjernost i ratnu službu."
        },
        {
          q: "Kako se naziva posjed iz teksta?",
          opts: [
            "alod",
            "latifundija",
            "satrapija",
            "feud"
          ],
          answer: 3,
          exp: "Feud se dobiva uz obvezu službe, alod je puno vlasništvo."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje u Bizantu, islamskom svijetu i Franačkoj od najranijega.",
      items: [
        {
          event: "Posvećenje Justinijanove Aje Sofije",
          year: "537."
        },
        {
          event: "Hidžra iz Meke u Medinu",
          year: "622."
        },
        {
          event: "Krunidba Karla Velikoga za cara",
          year: "800."
        },
        {
          event: "Podjela Franačke Verdunskim ugovorom",
          year: "843."
        }
      ]
    },
    {
      q: "Poredaj događaje.",
      items: [
        {
          event: "Justinijanov zakonik",
          year: "529. – 534."
        },
        {
          event: "hidžra",
          year: "622."
        },
        {
          event: "krunidba Karla Velikog",
          year: "800."
        },
        {
          event: "crkveni raskol",
          year: "1054."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Objasni zašto su se vladari u ranome srednjem vijeku oslanjali na feude.",
      steps: [
        "Novca i činovnika je malo.",
        "Zemlja je glavni izvor bogatstva."
      ],
      answer: "Zemljom su plaćali vojnu službu i upravu, ali su time vazali jačali nauštrb središnje vlasti."
    }
  ],
  mistakes: [
    "❌ Izjednačavanje kmeta i roba",
    "❌ Zamjena podjele Carstva 395. i raskola 1054.",
    "❌ Računanje hidžre kao Muhamedova rođenja: to je seoba iz Meke u Medinu"
  ],
  quiz: [
    {
      q: "Koji je događaj početak islamskoga kalendara?",
      opts: [
        "hidžra",
        "bitka kod Poitiersa",
        "Muhamedova smrt",
        "pad Meke"
      ],
      answer: 0,
      exp: "Hidžra se dogodila 622."
    },
    {
      q: "Što je odredio Verdunski ugovor?",
      opts: [
        "savez s papom",
        "mir s Bizantom",
        "podjelu Franačke",
        "osnutak kalifata"
      ],
      answer: 2,
      exp: "Franačku su podijelili Karlovi unuci."
    },
    {
      q: "Što je tlaka?",
      opts: [
        "crkveni porez",
        "novčana daća",
        "rad na gospodarevoj zemlji",
        "vojna služba"
      ],
      answer: 2,
      exp: "Tlaka je radna renta."
    },
    {
      q: "Koje je djelo nastalo u doba Justinijana?",
      opts: [
        "Corpus iuris civilis",
        "Salijski zakon",
        "Velika povelja sloboda",
        "Dictatus papae"
      ],
      answer: 0,
      exp: "Zbirka rimskoga prava temelj je kasnijega europskog prava."
    }
  ],
  ultraSummary: [
    "Franci + papa = novo carstvo 800.",
    "843. Verdun dijeli Franačku",
    "Bizant čuva pravo i kulturu; islam prenosi znanje",
    "Senior daje feud, vazal vjernost; kmet radi",
    "1054. raskol Crkve"
  ],
  connections: [
    {
      topic: "Hrvatska u ranome srednjem vijeku",
      why: "nastaje između Franaka i Bizanta"
    },
    {
      topic: "Razvijeni srednji vijek",
      why: "raskol i islam pozadina su križarskih ratova"
    }
  ]
}

// ─── Hrvatska od doseljenja do 1102. ───
const hrvatskaDo1102 = {
  slug: "hrvatska-do-1102",
  title: "Hrvatska od doseljenja do 1102.",
  subtitle: "Knezovi, kraljevi, glagoljica i Pacta conventa",
  duration: "28 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 2,
  mustKnow: [
    "Hrvati se doseljavaju u 7. stoljeću; glavni pisani izvor je Konstantin VII. Porfirogenet",
    "852. Trpimirova darovnica: prvi spomen hrvatskoga imena u domaćoj vladarskoj ispravi",
    "879. papa Ivan VIII. pismom blagoslivlja kneza Branimira i narod",
    "Tomislav (oko 910. – 928.): u pismu iz 925. naslovljen je kao kralj",
    "Petar Krešimir IV. i Dmitar Zvonimir: vrhunac kraljevstva u 11. stoljeću",
    "1102. Koloman okrunjen u Biogradu, početak zajednice s Ugarskom"
  ],
  quickConcept: "Hrvatska kneževina raste na granici franačkoga i bizantskog svijeta te vješto traži oslonac u papi. Vrhunac doseže u 11. stoljeću, ali nakon izumiranja Trpimirovića nema nasljednika. Rješenje je zajednički vladar s Ugarskom uz očuvanje posebnosti Hrvatske.",
  timeline: [
    {
      year: "819. – 822.",
      event: "Ustanak Ljudevita Posavskog protiv Franaka",
      hr: true
    },
    {
      year: "852.",
      event: "Trpimirova darovnica",
      hr: true
    },
    {
      year: "879.",
      event: "Pismo pape Ivana VIII. Branimiru",
      hr: true
    },
    {
      year: "925.",
      event: "Tomislav naslovljen kao kralj; splitski crkveni sabor",
      hr: true
    },
    {
      year: "1000.",
      event: "Pohod dužda Petra II. Orseola na dalmatinske gradove",
      hr: true
    },
    {
      year: "1058. – 1074.",
      event: "Petar Krešimir IV.",
      hr: true
    },
    {
      year: "1075.",
      event: "Krunidba Dmitra Zvonimira u Solinu",
      hr: true
    },
    {
      year: "1097.",
      event: "Petar gine na Gvozdu",
      hr: true
    },
    {
      year: "oko 1100.",
      event: "Bašćanska ploča",
      hr: true
    },
    {
      year: "1102.",
      event: "Koloman hrvatsko-dalmatinski kralj",
      hr: true
    }
  ],
  theory: [
    {
      heading: "Podrijetlo i doseljenje",
      content: "Prema djelu O upravljanju carstvom Konstantina VII. Porfirogeneta Hrvati su došli u doba cara Heraklija u 7. stoljeću. O podrijetlu postoji više teorija koje se često miješaju: slavenska, iranska (oslanja se na natpise s hrvatskim imenom iz Tanaisa) i gotska (oslanja se na kroniku Tome Arhiđakona iz 13. stoljeća). Povjesničari ih razmatraju kritički.",
      table: null
    },
    {
      heading: "Vladari koje moraš poredati",
      content: "Najčešća je zamka mjesto Stjepana Držislava: vladao je krajem 10. stoljeća, dakle nakon Tomislava, a prije Petra Krešimira IV.",
      table: {
        headers: [
          "Vladar",
          "Vrijeme",
          "Po čemu ga pamtimo"
        ],
        rows: [
          [
            "Trpimir",
            "sredina 9. st.",
            "darovnica 852., dovodi benediktince"
          ],
          [
            "Domagoj",
            "oko 864. – 876.",
            "871. pomaže Francima osvojiti Bari od Saracena, ratuje s Mlečanima"
          ],
          [
            "Branimir",
            "879. – 892.",
            "priznanje pape, natpisi s njegovim imenom"
          ],
          [
            "Tomislav",
            "oko 910. – 928.",
            "kralj, rat s Bugarima, splitski sabori"
          ],
          [
            "Stjepan Držislav",
            "kraj 10. st.",
            "kraljevske oznake iz Bizanta, kameni pluteji s imenom"
          ],
          [
            "Petar Krešimir IV.",
            "1058. – 1074.",
            "naziva Jadran svojim morem, spomen Šibenika 1066."
          ],
          [
            "Dmitar Zvonimir",
            "1075. – 1089.",
            "papin vazal, Bašćanska ploča"
          ],
          [
            "Stjepan II.",
            "1089. – 1091.",
            "posljednji Trpimirović"
          ]
        ]
      }
    },
    {
      heading: "Crkva i pismo",
      content: "Splitski sabori 925. i 928. jačaju splitsku nadbiskupiju i ukidaju ninsku. Grgur Ninski brani položaj svoje biskupije. Misija Ćirila i Metoda potaknula je slavensku pismenost, a glagoljica se u Hrvatskoj održala stoljećima. Vladarske natpise poredaj ovako: Trpimirov iz Rižinica, Branimirov iz Šopota, nadgrobni natpis kraljice Jelene (976.) i Bašćanska ploča. Ona svjedoči o darovanju kralja Zvonimira i spominje hrvatsko ime na hrvatskome jeziku.",
      table: null
    },
    {
      heading: "Prijelaz na Arpadoviće",
      content: "Zvonimir je bio oženjen Jelenom, sestrom ugarskoga kralja Ladislava, koji zato 1091. traži prijestolje i osniva Zagrebačku biskupiju (oko 1094.). Koloman pobjeđuje Petra na Gvozdu 1097. Pacta conventa opisuje sporazum s hrvatskim plemstvom. Sačuvana je u kasnijem prijepisu, pa povjesničari raspravljaju o njezinoj vjerodostojnosti.",
      table: null
    }
  ],
  terms: [
    {
      term: "darovnica",
      def: "isprava kojom vladar daruje posjed ili povlasticu"
    },
    {
      term: "glagoljaši",
      def: "svećenici koji bogoslužje vode na staroslavenskome jeziku"
    },
    {
      term: "personalna unija",
      def: "zajednica država s istim vladarom"
    },
    {
      term: "ban",
      def: "kraljev zamjenik i najviši dužnosnik u Hrvatskoj"
    }
  ],
  maturaPattern: "Hrvatski narodni vladari pojavljuju se u 20 od 22 pregledana roka, vrlo često kao kronologija vladara.",
  taskPatterns: [
    {
      pattern: "Poredaj četiri vladara",
      howToSolve: "Prvo smjesti Tomislava u početak 10. st. i Zvonimira u kraj 11. st., zatim ubaci ostale."
    },
    {
      pattern: "Izvor spominje papu i kneza",
      howToSolve: "879. je Branimir i Ivan VIII., 925. je Tomislav i Ivan X., 1075. je Zvonimir i Grgur VII."
    }
  ],
  shortcuts: [
    "🔢 T-D-K-Z: Tomislav, Držislav, Krešimir, Zvonimir",
    "⛪ Branimir – 879. – Rim; Trpimir – 852. – benediktinci",
    "🪨 Bašćanska ploča: glagoljica, Zvonimir, Krk"
  ],
  sources: [
    {
      title: "Bašćanska ploča, oko 1100. (prilagođeno)",
      text: "Ja, opat Držiha, pisah ovo o ledini koju dade Zvonimir, kralj hrvatski, u svoje dane svetoj Luciji.",
      questions: [
        {
          q: "Kojim je pismom izvor izvorno uklesan?",
          opts: [
            "latinicom",
            "grčkim pismom",
            "klinopisom",
            "glagoljicom"
          ],
          answer: 3,
          exp: "Riječ je o uglatoj glagoljici s početnim obilježjima toga oblika."
        },
        {
          q: "Zašto je izvor važan za političku povijest?",
          opts: [
            "Opisuje bitku na Gvozdu.",
            "Spominje Zvonimira kao kralja hrvatskoga.",
            "Dokazuje bizantsku vlast na Krku.",
            "Donosi tekst Pacte convente."
          ],
          answer: 1,
          exp: "To je rani spomen hrvatskoga imena na hrvatskome jeziku uz kraljevski naslov."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj hrvatske vladare.",
      items: [
        {
          event: "Branimir",
          year: "879."
        },
        {
          event: "Tomislav",
          year: "oko 910."
        },
        {
          event: "Petar Krešimir IV.",
          year: "1058."
        },
        {
          event: "Dmitar Zvonimir",
          year: "1075."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Zašto je papa bio važan hrvatskim vladarima?",
      steps: [
        "Hrvatska je između Franačke i Bizanta.",
        "Papino priznanje daje ugled i samostalnost."
      ],
      answer: "Veza s Rimom jačala je međunarodni položaj i odvajala Hrvatsku od izravne franačke ili bizantske vlasti."
    }
  ],
  mistakes: [
    "❌ Stjepan Držislav prije Tomislava",
    "❌ Tvrdnja da je Hrvatska 1102. prestala postojati: zadržala je bana, sabor i posebnost",
    "❌ Pripisivanje glagoljice kralju Zvonimiru"
  ],
  quiz: [
    {
      q: "Koji je knez darovnicom 852. zabilježio hrvatsko ime?",
      opts: [
        "Branimir",
        "Trpimir",
        "Domagoj",
        "Borna"
      ],
      answer: 1,
      exp: "U ispravi se naziva knezom Hrvata."
    },
    {
      q: "Tko je 1102. okrunjen za hrvatskoga kralja?",
      opts: [
        "Ladislav",
        "Stjepan II.",
        "Andrija II.",
        "Koloman"
      ],
      answer: 3,
      exp: "Okrunjen je u Biogradu."
    },
    {
      q: "Koji je red u Hrvatsku došao u doba Trpimira?",
      opts: [
        "benediktinci",
        "isusovci",
        "franjevci",
        "dominikanci"
      ],
      answer: 0,
      exp: "Ostali su redovi nastali kasnije."
    },
    {
      q: "Protiv koga je ustao Ljudevit Posavski?",
      opts: [
        "Bizanta",
        "Mlečana",
        "Franaka",
        "Ugara"
      ],
      answer: 2,
      exp: "Ustanak je trajao od 819. do 822."
    },
    {
      q: "Koji je knez 871. sudjelovao u osvajanju Barija?",
      opts: [
        "Trpimir",
        "Branimir",
        "Domagoj",
        "Muncimir"
      ],
      answer: 2,
      exp: "Pomogao je franačkomu vladaru Ludoviku II. protiv Saracena."
    }
  ],
  ultraSummary: [
    "852. Trpimir, 879. Branimir, 925. Tomislav",
    "Krešimir IV. i Zvonimir: vrhunac u 11. st.",
    "Papa kao oslonac između Franaka i Bizanta",
    "Bašćanska ploča: glagoljica i kralj Zvonimir",
    "1102. Koloman: zajednički kralj, ban i sabor ostaju"
  ],
  connections: [
    {
      topic: "Hrvatska i Ugarska",
      why: "što se događa nakon 1102."
    },
    {
      topic: "Rani srednji vijek",
      why: "franačko-bizantski okvir"
    }
  ]
}

// ─── Razvijeni i kasni srednji vijek ───
const razvijeniIKasniSrednjiVijek = {
  slug: "razvijeni-i-kasni-srednji-vijek",
  title: "Razvijeni i kasni srednji vijek",
  subtitle: "Crkva, križari, gradovi i kriza 14. stoljeća",
  duration: "24 min",
  difficulty: "srednje",
  maturaRelevance: "visoka",
  order: 3,
  mustKnow: [
    "Borba za investituru: Grgur VII. i Henrik IV., Canossa 1077., Wormski konkordat 1122.",
    "Križarski ratovi 1096. – 1291.; u četvrtome (1202. – 1204.) stradaju Zadar i Carigrad",
    "Gradovi jačaju: komuna, cehovi, sveučilišta",
    "Magna Carta 1215. ograničuje vlast engleskoga kralja",
    "Kuga 1347. – 1351. smanjuje stanovništvo i mijenja položaj seljaka",
    "Stogodišnji rat 1337. – 1453.; pad Carigrada 1453."
  ],
  quickConcept: "Od 11. stoljeća raste broj stanovnika i prinosi, pa oživljavaju trgovina i gradovi. Papa i car bore se za prvenstvo, a križarski ratovi spajaju vjeru, slavu i trgovačku korist. U 14. stoljeću glad, kuga i rat ruše stari poredak i ubrzavaju nastanak novovjekovnih država.",
  timeline: [
    {
      year: "1077.",
      event: "Henrik IV. u Canossi"
    },
    {
      year: "1095.",
      event: "Papa Urban II. u Clermontu poziva na križarski rat"
    },
    {
      year: "1099.",
      event: "Križari osvajaju Jeruzalem"
    },
    {
      year: "1202.",
      event: "Križari i Mlečani osvajaju Zadar",
      hr: true
    },
    {
      year: "1204.",
      event: "Pad Carigrada u ruke križara"
    },
    {
      year: "1215.",
      event: "Velika povelja sloboda"
    },
    {
      year: "1309. – 1377.",
      event: "Avinjonsko sužanjstvo papa"
    },
    {
      year: "1347. – 1351.",
      event: "Crna smrt"
    },
    {
      year: "1453.",
      event: "Osmanlije osvajaju Carigrad"
    }
  ],
  theory: [
    {
      heading: "Crkva i križarski ratovi",
      content: "Papa Grgur VII. traži da crkvene službenike postavlja Crkva, a ne car. Spor je riješen kompromisom u Wormsu. Križarski su pohodi donijeli privremene države na Istoku, ali i jačanje talijanskih gradova. Krivovjerje progoni inkvizicija, a franjevci i dominikanci odgovaraju siromaštvom i propovijedanjem.",
      table: null
    },
    {
      heading: "Gradovi i znanje",
      content: "Gradski zrak čini slobodnim: seljak se u gradu mogao osloboditi osobne ovisnosti. Obrtnici se udružuju u cehove koji određuju cijenu, kakvoću i broj majstora. Sjevernonjemački trgovački gradovi udružuju se u Hanzu sa sjedištem u Lübecku, a Venecija jača i zbog bizantskih povlastica iz 1082. Na sveučilištima (Bologna, Pariz, Oxford) temelj je sedam slobodnih umijeća: trivij i kvadrivij. Herman Dalmatin u 12. stoljeću s arapskoga prevodi djela iz astronomije i matematike.",
      table: {
        headers: [
          "Stil",
          "Obilježja",
          "Primjer"
        ],
        rows: [
          [
            "Romanika",
            "debeli zidovi, polukružni luk, mali otvori",
            "katedrala sv. Stošije u Zadru"
          ],
          [
            "Gotika",
            "šiljasti luk, visina, vitraji, kontrafori",
            "Notre-Dame u Parizu, zagrebačka katedrala"
          ]
        ]
      }
    }
  ],
  terms: [
    {
      term: "ceh",
      def: "udruženje obrtnika istoga zanata"
    },
    {
      term: "konkordat",
      def: "ugovor Svete Stolice i države"
    },
    {
      term: "inkvizicija",
      def: "crkveni sud za progon krivovjerja"
    },
    {
      term: "trivij",
      def: "gramatika, retorika i dijalektika"
    },
    {
      term: "komuna",
      def: "gradska zajednica sa samoupravom"
    },
    {
      term: "Hanza",
      def: "savez njemačkih trgovačkih gradova na Sjevernome i Baltičkome moru"
    }
  ],
  maturaPattern: "Križarski ratovi spominju se u 9 od 22 pregledana roka, od toga 8 puta od 2021. Čest je izvor uz pitanje kojoj je ustanovi ili redu namijenjen.",
  taskPatterns: [
    {
      pattern: "Slika građevine",
      howToSolve: "Šiljasti luk i vitraji znače gotiku, polukružni luk i masivan zid romaniku."
    },
    {
      pattern: "Posljedica IV. križarskoga rata za Hrvatsku",
      howToSolve: "Osvajanje Zadra u korist Venecije."
    }
  ],
  shortcuts: [
    "🏰 Romanika = Rim = oblo; gotika = šiljasto",
    "⛵ 1202. Zadar, 1204. Carigrad: Venecija dobiva oboje"
  ],
  sources: [
    {
      title: "Velika povelja sloboda, 1215. (prilagođeno)",
      text: "Nijedan slobodan čovjek ne smije biti uhićen, zatvoren ni lišen posjeda, osim na temelju zakonite presude sebi jednakih ili zakona zemlje.",
      questions: [
        {
          q: "Čiju vlast izvor ograničuje?",
          opts: [
            "kraljevu",
            "papinu",
            "carevu",
            "mletačkoga dužda"
          ],
          answer: 0,
          exp: "Povelju je pod pritiskom plemstva izdao kralj Ivan bez Zemlje."
        },
        {
          q: "Koji je hrvatsko-ugarski dokument sličan po namjeni?",
          opts: [
            "Pacta conventa",
            "Vinodolski zakonik",
            "Cetingradska isprava",
            "Zlatna bula Andrije II."
          ],
          answer: 3,
          exp: "Zlatna bula iz 1222. ograničuje kralja i jamči prava plemstvu."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje.",
      items: [
        {
          event: "Canossa",
          year: "1077."
        },
        {
          event: "osvajanje Jeruzalema",
          year: "1099."
        },
        {
          event: "Velika povelja sloboda",
          year: "1215."
        },
        {
          event: "pojava crne smrti",
          year: "1347."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Nakon epidemije kuge jedan vlastelin radnicima nudi višu nadnicu, a vlast pokušava ograničiti njezin rast. Kako oba postupka proizlaze iz iste gospodarske promjene?",
      steps: [
        "Poveži gubitak stanovništva i ponudu rada.",
        "Razlikuj pregovaračku moć radnika od odgovora vlasti."
      ],
      answer: "Manjak radnika može ojačati njihov položaj jer se poslodavci natječu za rad. Pokušaj ograničenja nadnice pokazuje kako su vlasti mogle nastojati očuvati ranije odnose. Učinci su ovisili o lokalnim okolnostima."
    },
    {
      q: "Objasni jednu demografsku i jednu društvenu posljedicu kuge.",
      steps: [
        "Umire velik dio stanovništva, po procjenama oko trećine Europe.",
        "Radne snage nedostaje pa seljaci traže bolje uvjete."
      ],
      answer: "Pad broja stanovnika povećao je vrijednost rada i oslabio kmetske odnose, osobito na Zapadu."
    }
  ],
  mistakes: [
    "❌ Uvjerenje da su križari 1204. napali muslimane: osvojili su kršćanski Carigrad",
    "❌ Zamjena avinjonskoga sužanjstva i zapadnoga raskola: raskol slijedi 1378. – 1417.",
    "❌ Pripisivanje šiljastoga luka romanici"
  ],
  quiz: [
    {
      q: "Što je bila tema borbe za investituru?",
      opts: [
        "kontrola trgovine",
        "pravo postavljanja biskupa",
        "naslov kralja Engleske",
        "podjela Franačke"
      ],
      answer: 1,
      exp: "Sukobili su se papa i car."
    },
    {
      q: "Koji je grad stradao na početku IV. križarskoga rata?",
      opts: [
        "Split",
        "Zadar",
        "Dubrovnik",
        "Pula"
      ],
      answer: 1,
      exp: "Križari su ga 1202. osvojili za Veneciju."
    },
    {
      q: "Što je ceh?",
      opts: [
        "seoska općina",
        "crkveni sud",
        "vojni red",
        "udruženje obrtnika"
      ],
      answer: 3,
      exp: "Cehovi su nadzirali proizvodnju i cijene."
    },
    {
      q: "Koji je rat trajao od 1337. do 1453.?",
      opts: [
        "Stogodišnji rat",
        "Tridesetogodišnji rat",
        "Rat dviju ruža",
        "Kandijski rat"
      ],
      answer: 0,
      exp: "Vodile su ga Engleska i Francuska."
    }
  ],
  ultraSummary: [
    "Papa protiv cara: Canossa 1077., Worms 1122.",
    "Križarski ratovi: 1099. Jeruzalem, 1204. Carigrad",
    "Gradovi = cehovi, komune, sveučilišta",
    "1215. Magna Carta",
    "Kuga i ratovi mijenjaju Europu 14. st."
  ],
  connections: [
    {
      topic: "Hrvatska i Ugarska",
      why: "Zadar 1202. i Zlatna bula"
    },
    {
      topic: "Humanizam i velika otkrića",
      why: "pad Carigrada i trgovina s Istokom"
    }
  ]
}

// ─── Hrvatska u zajednici s Ugarskom ───
const hrvatskaIUgarska11021526 = {
  slug: "hrvatska-i-ugarska-1102-1526",
  title: "Hrvatska u zajednici s Ugarskom",
  subtitle: "Od Arpadovića do Mohačke bitke; Dubrovnik i Bosna",
  duration: "30 min",
  difficulty: "teško",
  maturaRelevance: "ključna",
  order: 4,
  mustKnow: [
    "Dinastije: Arpadovići, Anžuvinci, Žigmund Luksemburški, Matija Korvin, Jagelovići",
    "1242. provala Tatara; Bela IV. Zlatnom bulom daje Gradecu status slobodnoga kraljevskoga grada",
    "Šubići Bribirski pomažu dolazak Anžuvinaca na prijestolje",
    "1358. Zadarski mir: Venecija se odriče Dalmacije; Dubrovnik priznaje Ludovika I.",
    "1409. Ladislav Napuljski prodaje Veneciji prava na Dalmaciju za 100 000 dukata",
    "1493. Krbavska bitka, 1526. Mohačka bitka i pogibija Ludovika II."
  ],
  quickConcept: "Vladar je zajednički, ali Hrvatska ima bana i sabor. Kad je kralj slab, jačaju velikaši poput Šubića, Frankapana i Zrinskih. Venecija uporno traži Dalmaciju, a od 15. stoljeća Osmanlije mijenjaju sve: brane se posljednji dijelovi kraljevstva.",
  timeline: [
    {
      year: "1189.",
      event: "Povelja Kulina bana Dubrovčanima"
    },
    {
      year: "1222.",
      event: "Zlatna bula Andrije II.",
      hr: true
    },
    {
      year: "1242.",
      event: "Tatari u Hrvatskoj; Zlatna bula Gradecu",
      hr: true
    },
    {
      year: "1288.",
      event: "Vinodolski zakonik",
      hr: true
    },
    {
      year: "1358.",
      event: "Zadarski mir",
      hr: true
    },
    {
      year: "1377.",
      event: "Tvrtko I. okrunjen za kralja"
    },
    {
      year: "1409.",
      event: "Prodaja Dalmacije Veneciji",
      hr: true
    },
    {
      year: "1463.",
      event: "Osmanlije osvajaju Bosnu"
    },
    {
      year: "9. rujna 1493.",
      event: "Krbavska bitka",
      hr: true
    },
    {
      year: "29. kolovoza 1526.",
      event: "Mohačka bitka",
      hr: true
    }
  ],
  theory: [
    {
      heading: "Vladari i velikaši",
      content: "Kralj Bela IV. nakon tatarskoga razaranja potiče gradnju utvrda i slobodnih gradova. Pavao I. Šubić na prijelazu iz 13. u 14. stoljeće vlada gotovo samostalno, nosi naslov bana Hrvata i gospodara Bosne i podupire Karla Roberta. Kralj Karlo Robert poslije slama moć Šubića, a Ludovik I. pobjeđuje Veneciju.",
      table: {
        headers: [
          "Dinastija ili vladar",
          "Ključni događaj"
        ],
        rows: [
          [
            "Arpadovići (do 1301.)",
            "Zlatna bula 1222., Tatari 1242."
          ],
          [
            "Anžuvinci",
            "uspon uz pomoć Šubića, Zadarski mir 1358."
          ],
          [
            "Žigmund Luksemburški",
            "borba s Ladislavom Napuljskim, poraz kod Nikopolja 1396."
          ],
          [
            "Matija Korvin",
            "jaka središnja vlast, obrambene banovine"
          ],
          [
            "Jagelovići",
            "slaba vlast, Krbava 1493., Mohač 1526."
          ]
        ]
      }
    },
    {
      heading: "Dubrovnik i Bosna",
      content: "Dubrovnik je mudro mijenjao vrhovne gospodare: Bizant, od 1205. Veneciju, od 1358. hrvatsko-ugarskoga kralja, a zatim je plaćao danak Osmanlijama. Sam je upravljao gradom (knez, Malo i Veliko vijeće, Senat) i 1416. zabranio trgovinu robljem. Trgovao je s bosanskim i srpskim rudnicima. Bosna je vrhunac imala za Tvrtka I., a pala je 1463. Ban Kulin 1203. pred papinim se izaslanikom odriče krivovjerja zbog optužaba na račun Crkve bosanske.",
      table: null
    },
    {
      heading: "Pravo i umjetnost",
      content: "Vinodolski zakonik (1288.) i Istarski razvod pisani su na hrvatskome jeziku. Redoslijed važnih pravnih spisa: Zlatna bula Andrije II. (1222.), Dubrovački statut (1272.), Vinodolski zakonik (1288.), Poljički statut (1440.). Dalmacija je nakratko opet bizantska u 12. stoljeću, za Manuela I. Komnena. Portal trogirske katedrale izradio je majstor Radovan 1240. Šibensku katedralu gradio je Juraj Dalmatinac, a dovršio Nikola Firentinac.",
      table: null
    }
  ],
  terms: [
    {
      term: "slobodni kraljevski grad",
      def: "grad izravno podložan kralju, sa samoupravom"
    },
    {
      term: "herceg",
      def: "član kraljevske obitelji koji upravlja Hrvatskom"
    },
    {
      term: "danak u krvi",
      def: "osmansko odvođenje kršćanskih dječaka u službu"
    },
    {
      term: "antemurale Christianitatis",
      def: "predziđe kršćanstva, naziv za Hrvatsku u obrani od Osmanlija"
    }
  ],
  maturaPattern: "Traže se slijed dinastija, Zadarski mir, dubrovačka trgovina i posljedice Mohača. Osmanska osvajanja spominju se u 18 od 22 pregledana roka.",
  taskPatterns: [
    {
      pattern: "Niz dinastija s upitnikom",
      howToSolve: "Arpadovići, Anžuvinci, Luksemburgovci, (Habsburgovac Albert i njegov sin), Korvin, Jagelovići, Habsburgovci."
    },
    {
      pattern: "Posljedica Mohača",
      howToSolve: "Kralj je poginuo bez nasljednika, pa slijedi izbor nove dinastije."
    }
  ],
  shortcuts: [
    "🕊️ 1358. Venecija gubi, 1409. Venecija kupuje",
    "👑 Šubići → Anžuvinci",
    "⚔️ Krbava 1493. (ban Derenčin), Mohač 1526. (kralj Ludovik II.)"
  ],
  sources: [
    {
      title: "Zlatna bula Bele IV., 1242. (prilagođeno)",
      text: "Građanima na brdu Gradecu dajemo pravo da sami biraju suca, da slobodno trguju i da ne odgovaraju pred županom. Oni su dužni utvrditi grad zidinama.",
      questions: [
        {
          q: "Koji događaj objašnjava obvezu gradnje zidina?",
          opts: [
            "Krbavska bitka",
            "IV. križarski rat",
            "tatarska provala",
            "Mohačka bitka"
          ],
          answer: 2,
          exp: "Tatari su 1242. opustošili Zagreb."
        },
        {
          q: "Što je Gradec dobio poveljom?",
          opts: [
            "vlastitoga kralja",
            "neovisnost o Ugarskoj",
            "gradsku samoupravu",
            "pravo kovanja carskoga novca"
          ],
          answer: 2,
          exp: "Izbor suca i izuzeće od župana znače samoupravu."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje.",
      items: [
        {
          event: "Zlatna bula Gradecu",
          year: "1242."
        },
        {
          event: "Zadarski mir",
          year: "1358."
        },
        {
          event: "prodaja Dalmacije Veneciji",
          year: "1409."
        },
        {
          event: "Krbavska bitka",
          year: "1493."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Kako je Dubrovnik uz velike sile zadržao slobodu?",
      steps: [
        "Priznaje vrhovnu vlast i plaća danak.",
        "Zauzvrat zadržava samoupravu i trgovačke povlastice."
      ],
      answer: "Diplomacijom i plaćanjem osigurao je mir, a korist od trgovine bila je veća od danka."
    }
  ],
  mistakes: [
    "❌ Zamjena Krbave i Mohača: na Mohaču gine kralj, a na Krbavi je poražena hrvatska vojska",
    "❌ Uvjerenje da je Dubrovnik od 1409. pod Venecijom: mletačka vlast ondje prestaje 1358.",
    "❌ Zlatnu bulu iz 1222. pripisati Beli IV."
  ],
  quiz: [
    {
      q: "Koja je obitelj pomogla dolasku Anžuvinaca?",
      opts: [
        "Šubići",
        "Zrinski",
        "Frankapani",
        "Kačići"
      ],
      answer: 0,
      exp: "Podupirali su Karla Roberta."
    },
    {
      q: "Što je Venecija izgubila Zadarskim mirom?",
      opts: [
        "Istru",
        "Cipar",
        "Kretu",
        "Dalmaciju"
      ],
      answer: 3,
      exp: "Odrekla se posjeda od Kvarnera do Drača."
    },
    {
      q: "Tko je vodio hrvatsku vojsku na Krbavi?",
      opts: [
        "Nikola Zrinski",
        "Emerik Derenčin",
        "Toma Bakač",
        "Petar Berislavić"
      ],
      answer: 1,
      exp: "Ban Derenčin pao je u zarobljeništvo."
    },
    {
      q: "U kojemu je stoljeću pala Bosna pod osmansku vlast?",
      opts: [
        "u 14.",
        "u 15.",
        "u 16.",
        "u 17."
      ],
      answer: 1,
      exp: "Godina je 1463."
    }
  ],
  ultraSummary: [
    "Dinastije: Arpadovići → Anžuvinci → Luksemburgovci → Korvin → Jagelovići",
    "1242. Tatari i Gradec",
    "1358. mir u Zadru, 1409. prodaja Dalmacije",
    "Dubrovnik: diplomacija i trgovina",
    "1493. Krbava, 1526. Mohač"
  ],
  connections: [
    {
      topic: "Hrvatske zemlje 1527. – 1699.",
      why: "nakon Mohača biraju se Habsburgovci"
    },
    {
      topic: "Humanizam i velika otkrića",
      why: "ista epoha u Europi"
    }
  ]
}

// ─── Humanizam, otkrića i reformacija ───
const humanizamOtkricaReformacija = {
  slug: "humanizam-otkrica-reformacija",
  title: "Humanizam, otkrića i reformacija",
  subtitle: "Početak novoga vijeka",
  duration: "27 min",
  difficulty: "srednje",
  maturaRelevance: "ključna",
  order: 5,
  mustKnow: [
    "Humanizam i renesansa: čovjek u središtu, uzor je antika; počinju u Italiji",
    "Gutenbergov tisak (oko 1450.) ubrzava širenje znanja",
    "1492. Kolumbo, 1498. Vasco da Gama, 1519. – 1522. Magellanova ekspedicija",
    "Posljedice otkrića: trgovina se seli na Atlantik, pritječu plemenite kovine i rastu cijene, propadaju Asteci i Inke",
    "1517. Luther; 1555. Augsburški mir; kalvinisti i anglikanci",
    "Katolička obnova: Tridentski sabor 1545. – 1563., isusovci"
  ],
  quickConcept: "Europljani istodobno otkrivaju antiku, svijet i osobnu savjest. Tisak te promjene čini nezaustavljivima. Novi putovi obogaćuju Atlantik, a Sredozemlje slabi. Vjerska jedinstvenost Zapada nestaje i vjera postaje državno pitanje.",
  timeline: [
    {
      year: "oko 1455.",
      event: "Gutenbergova Biblija"
    },
    {
      year: "1492.",
      event: "Kolumbo u Americi; kraj rekonkviste"
    },
    {
      year: "1494.",
      event: "Ugovor u Tordesillasu"
    },
    {
      year: "1498.",
      event: "Vasco da Gama u Indiji"
    },
    {
      year: "1517.",
      event: "Lutherovih 95 teza"
    },
    {
      year: "1521.",
      event: "Pad astečkoga Tenochtitlana"
    },
    {
      year: "1540.",
      event: "Papa potvrđuje Družbu Isusovu"
    },
    {
      year: "1543.",
      event: "Kopernikovo djelo o heliocentričnome sustavu"
    },
    {
      year: "1555.",
      event: "Augsburški vjerski mir"
    }
  ],
  theory: [
    {
      heading: "Uzroci i posljedice otkrića",
      content: "Uzroci su potražnja za začinima, osmanski nadzor nad putovima, novi brodovi (karavela) i pomagala (kompas, astrolab). Posljedice su kolonijalna carstva, atlantska trgovina robljem, nove kulture (kukuruz, krumpir), rast cijena i slabljenje Venecije. Na hrvatskome prostoru veća potražnja za hranom potiče refeudalizaciju, tj. veće obveze kmetova.",
      table: {
        headers: [
          "Pomorac",
          "Služio je",
          "Postignuće"
        ],
        rows: [
          [
            "Bartolomeu Dias",
            "Portugalu",
            "rt Dobre nade 1488."
          ],
          [
            "Kristofor Kolumbo",
            "Španjolskoj",
            "Amerika 1492."
          ],
          [
            "Vasco da Gama",
            "Portugalu",
            "morski put do Indije 1498."
          ],
          [
            "Ferdinand Magellan",
            "Španjolskoj",
            "prvi oplov svijeta (dovršio ga Elcano 1522.)"
          ]
        ]
      }
    },
    {
      heading: "Reformacija i katolička obnova",
      content: "Povod je prodaja oprosta (indulgencija), a dublji su uzroci bogatstvo i svjetovnost Crkve te težnja vladara za samostalnošću. Luther uči da se čovjek spašava vjerom, a temelj je Sveto pismo. Calvin naglašava predestinaciju. Henrik VIII. 1534. postaje poglavar Engleske crkve. Tridentski sabor potvrđuje nauk, uređuje odgoj svećenika i popis zabranjenih knjiga.",
      table: null
    },
    {
      heading: "Hrvatski udio",
      content: "Marko Marulić, Janus Pannonius (Ivan Česmički), Matija Vlačić Ilirik kao istaknuti protestantski teolog, Marin Držić, Faust Vrančić s djelom Machinae novae i minijaturist Julije Klović.",
      table: null
    }
  ],
  terms: [
    {
      term: "indulgencija",
      def: "oprost vremenite kazne za grijehe"
    },
    {
      term: "refeudalizacija",
      def: "jačanje kmetskih obveza u ranome novom vijeku"
    },
    {
      term: "heliocentrizam",
      def: "nauk da se Zemlja okreće oko Sunca"
    },
    {
      term: "cuius regio, eius religio",
      def: "čija zemlja, njegova vjera"
    },
    {
      term: "kondotjer",
      def: "najamnički vojskovođa u Italiji"
    }
  ],
  maturaPattern: "Velika otkrića spominju se u 15 od 22 pregledana roka. Česti su izvori iz perspektive osvajača ili domorodaca te pitanje o gospodarskim posljedicama.",
  taskPatterns: [
    {
      pattern: "Čija je perspektiva izvora?",
      howToSolve: "Pogledaj tko govori mi, a tko oni. Opis čudnih pridošlica sa željezom i konjima pisan je iz perspektive domorodaca."
    },
    {
      pattern: "Karta plovidbe",
      howToSolve: "Oko Afrike do Indije je da Gama, zapadno preko Atlantika Kolumbo, oko svijeta Magellan."
    }
  ],
  shortcuts: [
    "🧭 Dias rt, Gama Indija, Magellan svijet",
    "📖 Luther: samo vjera, samo Pismo",
    "💰 Srebro iz Amerike → rast cijena (revolucija cijena)"
  ],
  sources: [
    {
      title: "Iz Kolumbova dnevnika, 1492. (prilagođeno)",
      text: "Ne nose oružje i ne poznaju ga. Pokazao sam im mačeve, a oni su ih uhvatili za oštricu i porezali se. Mislim da bi bili dobri sluge.",
      questions: [
        {
          q: "Što izvor otkriva o autorovu stavu?",
          opts: [
            "Domoroce smatra ravnopravnima.",
            "Boji se njihove vojske.",
            "Divi se njihovoj metalurgiji.",
            "Domoroce promatra kao buduće podređene."
          ],
          answer: 3,
          exp: "Posljednja rečenica pokazuje osvajački pogled."
        },
        {
          q: "Koje je ograničenje izvora?",
          opts: [
            "Prikazuje događaj samo iz europske perspektive.",
            "Nastao je stoljećima poslije.",
            "Napisao ga je domorodac.",
            "Ne govori o susretu."
          ],
          answer: 0,
          exp: "Domorodački glas u izvoru ne postoji."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje.",
      items: [
        {
          event: "Gutenbergova Biblija",
          year: "oko 1455."
        },
        {
          event: "Kolumbovo otkriće Amerike",
          year: "1492."
        },
        {
          event: "Lutherove teze",
          year: "1517."
        },
        {
          event: "Augsburški mir",
          year: "1555."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Kartograf treba potpis pod zemljovidom puta prvoga oplovljavanja svijeta. Kako će opisati uloge Magellana i Elcana?",
      steps: [
        "Odvoji zapovjednika koji je pokrenuo putovanje od zapovjednika završnog dijela.",
        "Navedi početnu i završnu godinu."
      ],
      answer: "Magellan je predvodio polazak 1519. i poginuo na Filipinima 1521. Elcano je zapovijedao brodom Victoria na povratku u Španjolsku 1522. Ekspedicija je prva oplovila svijet."
    },
    {
      q: "Navedi dvije gospodarske posljedice otkrića za Europu.",
      steps: [
        "Trgovački putovi sele se na Atlantik.",
        "Priljev zlata i srebra diže cijene."
      ],
      answer: "Atlantske luke jačaju, a obilje plemenitih kovina uzrokuje rast cijena."
    }
  ],
  mistakes: [
    "❌ Magellan je osobno oplovio svijet: poginuo je na Filipinima 1521.",
    "❌ Protureformacija i reformacija kao isti pokret",
    "❌ Otkrića su ojačala Veneciju: premještanjem putova njezina važnost slabi"
  ],
  quiz: [
    {
      q: "Tko je prvi došao do Indije morem oko Afrike?",
      opts: [
        "Kolumbo",
        "Dias",
        "Vasco da Gama",
        "Magellan"
      ],
      answer: 2,
      exp: "Stigao je 1498."
    },
    {
      q: "Koji je bio povod Lutherovim tezama?",
      opts: [
        "Tridentski sabor",
        "osnutak isusovaca",
        "prodaja oprosta",
        "pad Carigrada"
      ],
      answer: 2,
      exp: "Teze su objavljene 1517. u Wittenbergu."
    },
    {
      q: "Što je odlučeno Augsburškim mirom?",
      opts: [
        "Vladar određuje vjeru svoje zemlje.",
        "Kalvinizam je zabranjen u Francuskoj.",
        "Luther je izopćen.",
        "Osnovana je Družba Isusova."
      ],
      answer: 0,
      exp: "Načelo je vrijedilo za katolike i luterane."
    },
    {
      q: "Koju je teoriju zastupao Kopernik?",
      opts: [
        "geocentrizam",
        "evolucionizam",
        "merkantilizam",
        "heliocentrizam"
      ],
      answer: 3,
      exp: "Djelo je objavljeno 1543."
    }
  ],
  ultraSummary: [
    "Humanizam: čovjek i antika; tisak širi ideje",
    "1492. Kolumbo, 1498. da Gama, 1522. oplov svijeta",
    "Atlantik jača, Sredozemlje slabi, cijene rastu",
    "1517. Luther → 1555. Augsburg",
    "Trident i isusovci: katolička obnova"
  ],
  connections: [
    {
      topic: "Apsolutizam i parlamentarizam",
      why: "vjerski ratovi jačaju državu"
    },
    {
      topic: "Hrvatske zemlje 1527. – 1699.",
      why: "ista epoha na osmanskoj granici"
    }
  ]
}

// ─── Hrvatske zemlje 1527. – 1699. ───
const hrvatskeZemlje15271699 = {
  slug: "hrvatske-zemlje-1527-1699",
  title: "Hrvatske zemlje 1527. – 1699.",
  subtitle: "Habsburgovci, Osmanlije, Mlečani i Vojna krajina",
  duration: "30 min",
  difficulty: "teško",
  maturaRelevance: "ključna",
  order: 6,
  mustKnow: [
    "1. siječnja 1527. sabor u Cetinu bira Ferdinanda I. Habsburškog za kralja",
    "Hrvatska je svedena na ostatke ostataka nekoć slavnoga kraljevstva",
    "1566. Nikola Šubić Zrinski brani Siget; 1593. pobjeda kod Siska",
    "Vojna krajina: obrambeni pojas pod vojnom upravom; Karlovac 1579.",
    "1573. Seljačka buna (Matija Gubec)",
    "1671. pogubljeni Petar Zrinski i Fran Krsto Frankapan; 1699. mir u Srijemskim Karlovcima"
  ],
  quickConcept: "Hrvatska je na tromeđi triju carstava. Habsburgovci preuzimaju obranu, ali iz nje stvaraju područje izvan vlasti bana i sabora. Nezadovoljstvo zbog Beča vodi u zrinsko-frankopansku urotu, a tek pobjede nakon opsade Beča 1683. vraćaju velik dio zemlje.",
  timeline: [
    {
      year: "1527.",
      event: "Izbor Ferdinanda I. u Cetinu",
      hr: true
    },
    {
      year: "1537.",
      event: "Pad Klisa",
      hr: true
    },
    {
      year: "1566.",
      event: "Opsada Sigeta",
      hr: true
    },
    {
      year: "1573.",
      event: "Seljačka buna",
      hr: true
    },
    {
      year: "1579.",
      event: "Gradnja Karlovca",
      hr: true
    },
    {
      year: "22. lipnja 1593.",
      event: "Bitka kod Siska",
      hr: true
    },
    {
      year: "1630.",
      event: "Vlaški statuti (Statuta Valachorum)",
      hr: true
    },
    {
      year: "1664.",
      event: "Vašvarski mir",
      hr: true
    },
    {
      year: "30. travnja 1671.",
      event: "Pogubljenje Zrinskoga i Frankapana",
      hr: true
    },
    {
      year: "1699.",
      event: "Mir u Srijemskim Karlovcima",
      hr: true
    }
  ],
  theory: [
    {
      heading: "Izbor Ferdinanda i obrana",
      content: "Hrvatski velikaši biraju Ferdinanda jer se obvezuje pomoći u obrani. Slavonsko plemstvo istodobno bira Ivana Zapolju. Vojna krajina dijeli se na Hrvatsku i Slavonsku krajinu (središta Karlovac i Varaždin) i plaćaju je austrijske zemlje. Vlaški doseljenici dobivaju zemlju i vjerske povlastice u zamjenu za vojnu službu.",
      table: {
        headers: [
          "Mir",
          "Godina",
          "Posljedica"
        ],
        rows: [
          [
            "Žitvanski (Zsitvatorok)",
            "1606.",
            "sultan i car ravnopravni, prestaje danak"
          ],
          [
            "Vašvarski",
            "1664.",
            "nepovoljan unatoč pobjedi, povod uroti"
          ],
          [
            "Srijemski Karlovci",
            "1699.",
            "Slavonija i velik dio Hrvatske oslobođeni"
          ],
          [
            "Požarevac",
            "1718.",
            "habsburški i mletački dobitci; Venecija dobiva Imotski"
          ]
        ]
      }
    },
    {
      heading: "Društvo i sukobi",
      content: "Refeudalizacija povećava obveze kmetova. Buna 1573. protiv Franje Tahyja slomljena je kod Stubičkih Toplica, a Gubec je pogubljen u Zagrebu. Senjski uskoci napadaju osmanske i mletačke brodove, što vodi u Uskočki rat (1615. – 1617.). Mir je dogovoren u Parizu i potvrđen u Madridu, a uskoci su raseljeni iz Senja, među ostalim u Otočac i na Žumberak.",
      table: null
    },
    {
      heading: "Zrinsko-frankopanska urota",
      content: "Uzroci su bečki centralizam, šteta od krajiške vojske i Vašvarski mir. Urotnici traže pomoć Francuske, Poljske i Osmanlija. Nakon neuspjeha Petar Zrinski i Fran Krsto Frankapan pogubljeni su u Bečkome Novom Mjestu, a imanja su im zaplijenjena. Time nestaju dvije najjače hrvatske plemićke obitelji.",
      table: null
    },
    {
      heading: "Tko upravlja kojim dijelom",
      content: "",
      table: {
        headers: [
          "Vlast",
          "Upravitelj ili jedinica",
          "Sjetnica"
        ],
        rows: [
          [
            "habsburška Hrvatska",
            "ban i Sabor, Vojna krajina odvojeno",
            "Cetin 1527., na pečatu isprave je i šahovnica"
          ],
          [
            "mletačka Dalmacija",
            "generalni providur",
            "sjedište u Zadru"
          ],
          [
            "osmanski prostor",
            "ejalet (beglerbegluk, pašaluk), podijeljen na sandžake",
            "Bosanski ejalet od 1580."
          ]
        ]
      }
    },
    {
      heading: "Ozaljski krug",
      content: "Petar i Katarina Zrinski te Fran Krsto Frankapan bili su i književnici. Pisali su jezikom koji spaja čakavski, kajkavski i štokavski, s ciljem zajedničkoga književnog jezika.",
      table: null
    }
  ],
  terms: [
    {
      term: "Vojna krajina",
      def: "obrambeno područje pod izravnom vojnom upravom Beča"
    },
    {
      term: "uskoci",
      def: "ratnici izbjegli pred Osmanlijama, sa središtem u Senju"
    },
    {
      term: "ejalet",
      def: "najveća osmanska upravna jedinica, dijeli se na sandžake"
    },
    {
      term: "providur",
      def: "mletački upravitelj, u Dalmaciji generalni providur"
    },
    {
      term: "reliquiae reliquiarum",
      def: "ostatci ostataka, naziv za suženu Hrvatsku"
    }
  ],
  maturaPattern: "Osmanlije se pojavljuju u 18, Vojna krajina u 13, a Zrinski i Frankapani u 11 od 22 pregledana roka. Česti su izvori o raspoloženju plemstva prije i nakon Mohača.",
  taskPatterns: [
    {
      pattern: "Zašto je izabran Ferdinand?",
      howToSolve: "Traži obećanje obrane od Osmanlija, a ne samo rodbinske veze."
    },
    {
      pattern: "Karta s trima vlastima",
      howToSolve: "Sjever i zapad Habsburgovci, obala Venecija, unutrašnjost i Slavonija Osmanlije, jug Dubrovnik."
    }
  ],
  shortcuts: [
    "📅 1493. Krbava → 1526. Mohač → 1527. Cetin → 1566. Siget → 1593. Sisak",
    "🏰 Siget: poraz koji zaustavlja pohod; Sisak: pobjeda",
    "✍️ Zrinski u Sigetu je Nikola, a urotnik je Petar"
  ],
  sources: [
    {
      title: "Cetinska isprava, 1. siječnja 1527. (prilagođeno)",
      text: "Mi, biskupi, knezovi i plemići Kraljevine Hrvatske, slobodno smo izabrali Ferdinanda za kralja, imajući na umu pomoć koju nam je obećao u obrani od Turaka.",
      questions: [
        {
          q: "Koje pravo hrvatskoga plemstva dokazuje isprava?",
          opts: [
            "pravo na izbor pape",
            "pravo na slobodan izbor kralja",
            "pravo na ukidanje kmetstva",
            "pravo na vlastiti novac"
          ],
          answer: 1,
          exp: "Izričito se navodi da su slobodno izabrali kralja."
        },
        {
          q: "Koji je događaj neposredno prethodio izboru?",
          opts: [
            "bitka kod Siska",
            "Mohačka bitka",
            "pad Klisa",
            "Seljačka buna"
          ],
          answer: 1,
          exp: "Kralj Ludovik II. poginuo je 1526."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje.",
      items: [
        {
          event: "izbor Ferdinanda u Cetinu",
          year: "1527."
        },
        {
          event: "opsada Sigeta",
          year: "1566."
        },
        {
          event: "bitka kod Siska",
          year: "1593."
        },
        {
          event: "mir u Srijemskim Karlovcima",
          year: "1699."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Objasni dvije posljedice postojanja Vojne krajine za Hrvatsku.",
      steps: [
        "Krajina izravno služi Beču.",
        "Banska vlast i porezi ondje ne vrijede.",
        "Doseljava se novo stanovništvo."
      ],
      answer: "Obrana je ojačana, ali je teritorij pod banom smanjen, a sastav stanovništva promijenjen."
    }
  ],
  mistakes: [
    "❌ Tvrdnja da je Vojnom krajinom upravljao sabor",
    "❌ Zamjena Nikole Zrinskoga Sigetskog i Petra Zrinskoga",
    "❌ Srijemski Karlovci kao kraj Vojne krajine: razvojačena je tek 1873., pripojena 1881."
  ],
  quiz: [
    {
      q: "Gdje je Ferdinand izabran za hrvatskoga kralja?",
      opts: [
        "u Zagrebu",
        "u Biogradu",
        "u Varaždinu",
        "u Cetinu"
      ],
      answer: 3,
      exp: "Izbor je bio 1. siječnja 1527."
    },
    {
      q: "Koji je mir bio povod zrinsko-frankopanskoj uroti?",
      opts: [
        "Vašvarski",
        "Žitvanski",
        "Karlovački",
        "Požarevački"
      ],
      answer: 0,
      exp: "Car je sklopio nepovoljan mir unatoč pobjedi."
    },
    {
      q: "Zašto je 1579. sagrađen Karlovac?",
      opts: [
        "kao središte trgovine s Venecijom",
        "kao sjedište bana",
        "kao utvrda Vojne krajine",
        "kao biskupski grad"
      ],
      answer: 2,
      exp: "Planirana je renesansna utvrda."
    },
    {
      q: "Tko je vodio Seljačku bunu 1573.?",
      opts: [
        "Franjo Tahy",
        "Ivan Lenković",
        "Matija Gubec",
        "Toma Erdődy"
      ],
      answer: 2,
      exp: "Tahy je bio vlastelin protiv kojega je buna podignuta."
    },
    {
      q: "Koju je titulu nosio mletački upravitelj Dalmacije?",
      opts: [
        "generalni providur",
        "beglerbeg",
        "ban",
        "maršal"
      ],
      answer: 0,
      exp: "Beglerbeg je upravitelj osmanskoga ejaleta."
    }
  ],
  ultraSummary: [
    "1527. Cetin: slobodan izbor Habsburgovca",
    "Siget 1566., Sisak 1593.",
    "Vojna krajina: pod Bečom, ne pod banom",
    "1573. Gubec; 1671. Zrinski i Frankapan",
    "1699. Karlovci: oslobođena Slavonija"
  ],
  connections: [
    {
      topic: "18. stoljeće i prosvijećeni apsolutizam",
      why: "reforme Marije Terezije i Josipa II."
    },
    {
      topic: "Apsolutizam i parlamentarizam",
      why: "europski okvir"
    }
  ]
}

// ─── Apsolutizam i parlamentarizam ───
const apsolutizamIParlamentarizam = {
  slug: "apsolutizam-i-parlamentarizam",
  title: "Apsolutizam i parlamentarizam",
  subtitle: "Europa 17. stoljeća, merkantilizam i znanost",
  duration: "22 min",
  difficulty: "srednje",
  maturaRelevance: "visoka",
  order: 7,
  mustKnow: [
    "Tridesetogodišnji rat 1618. – 1648. završava Westfalskim mirom",
    "Luj XIV. (samostalno vlada 1661. – 1715.): uzor apsolutizma, Versailles",
    "Colbertov merkantilizam: što više izvoziti, što manje uvoziti",
    "Engleska: smaknuće Karla I. 1649., Cromwell, Slavna revolucija 1688.",
    "Povelja o pravima 1689.: kralj ne može vladati bez parlamenta",
    "Znanstvena revolucija: Galilei, Kepler, Newton"
  ],
  quickConcept: "U 17. stoljeću dva puta vode iz krize. Francuska skuplja vlast u rukama kralja, Engleska je ograničuje parlamentom. Obje države trebaju novac, vojsku i činovnike, no razlikuju se u tome tko odlučuje o porezima.",
  timeline: [
    {
      year: "1598.",
      event: "Nanteski edikt"
    },
    {
      year: "1618. – 1648.",
      event: "Tridesetogodišnji rat"
    },
    {
      year: "1649.",
      event: "Smaknuće Karla I."
    },
    {
      year: "1661.",
      event: "Luj XIV. preuzima vlast"
    },
    {
      year: "1685.",
      event: "Ukidanje Nanteskoga edikta"
    },
    {
      year: "1687.",
      event: "Newtonova Načela"
    },
    {
      year: "1689.",
      event: "Povelja o pravima"
    }
  ],
  theory: [
    {
      heading: "Nizozemski ustanak",
      content: "Sjeverne pokrajine ustaju protiv španjolskoga kralja Filipa II. zbog vjerskoga progona i poreza. Godine 1581. odriču mu vjernost i nastaje republika, savez pokrajina. Neovisnost joj je priznata 1648.",
      table: null
    },
    {
      heading: "Dva modela vlasti",
      content: "Luj XIV. vlada bez sazivanja Državnih staleža, plemstvo veže uz dvor, a upravu povjerava intendantima. U Engleskoj sukob oko poreza i vjere vodi u građanski rat, republiku i Cromwellovu diktaturu. Nakon obnove monarhije parlament 1688. dovodi Vilima Oranskog i postavlja mu uvjete.",
      table: {
        headers: [
          "Obilježje",
          "Francuska",
          "Engleska"
        ],
        rows: [
          [
            "Oblik vlasti",
            "apsolutna monarhija",
            "ustavna (parlamentarna) monarhija"
          ],
          [
            "Porezi",
            "određuje kralj",
            "odobrava parlament"
          ],
          [
            "Opravdanje",
            "vlast od Boga",
            "ugovor vladara i podanika (Locke)"
          ],
          [
            "Dokument",
            "Nanteski edikt i njegovo ukidanje",
            "Habeas Corpus 1679., Povelja o pravima 1689."
          ]
        ]
      }
    },
    {
      heading: "Gospodarstvo, znanost i barok",
      content: "Merkantilizam potiče manufakture, visoke carine i kolonije. U znanosti se traže pokus i matematički zakon. Barok s raskošju i pokretom služi i Crkvi i dvoru. Petar Veliki modernizira Rusiju i gradi Sankt-Peterburg (1703.).",
      table: null
    }
  ],
  terms: [
    {
      term: "merkantilizam",
      def: "gospodarska politika koja bogatstvo mjeri plemenitim kovinama i viškom izvoza"
    },
    {
      term: "manufaktura",
      def: "radionica s podjelom ručnoga rada"
    },
    {
      term: "hugenoti",
      def: "francuski kalvinisti"
    },
    {
      term: "parlamentarizam",
      def: "sustav u kojemu vlada ovisi o parlamentu"
    }
  ],
  maturaPattern: "Apsolutizam (uključujući prosvijećeni i neoapsolutizam) i merkantilizam spominju se u 18 od 22 pregledana roka. Tipičan je ulomak u kojemu treba prepoznati merkantilizam ili oblik vlasti.",
  taskPatterns: [
    {
      pattern: "Tekst o izvozu, uvozu i novcu",
      howToSolve: "Višak izvoza i državna zaštita znače merkantilizam, slobodno tržište liberalizam, zemlja kao jedini izvor bogatstva fiziokratizam."
    },
    {
      pattern: "Izvor o ovlastima parlamenta",
      howToSolve: "Odredi dokument prema godini: 1215., 1679. ili 1689."
    }
  ],
  shortcuts: [
    "☀️ Luj XIV. = Kralj Sunce = Colbert",
    "🇬🇧 1649. bez kralja, 1689. kralj uz uvjete"
  ],
  sources: [
    {
      title: "Povelja o pravima, 1689. (prilagođeno)",
      text: "Nezakonito je da kralj bez pristanka parlamenta ukida zakone, ubire poreze ili drži stalnu vojsku u vrijeme mira.",
      questions: [
        {
          q: "Koji oblik vlasti proizlazi iz dokumenta?",
          opts: [
            "apsolutna monarhija",
            "republika",
            "teokracija",
            "ustavna monarhija"
          ],
          answer: 3,
          exp: "Kralj ostaje, ali je vezan zakonom i parlamentom."
        },
        {
          q: "Koji je događaj doveo do dokumenta?",
          opts: [
            "Tridesetogodišnji rat",
            "Slavna revolucija",
            "Francuska revolucija",
            "Rat dviju ruža"
          ],
          answer: 1,
          exp: "Vilim Oranski prihvatio je uvjete parlamenta."
        }
      ]
    }
  ],
  chronology: [
    {
      q: "Poredaj događaje.",
      items: [
        {
          event: "početak Tridesetogodišnjega rata",
          year: "1618."
        },
        {
          event: "smaknuće Karla I.",
          year: "1649."
        },
        {
          event: "ukidanje Nanteskoga edikta",
          year: "1685."
        },
        {
          event: "engleska Povelja o pravima",
          year: "1689."
        }
      ]
    }
  ],
  tasks: [
    {
      q: "Usporedi položaj francuskoga kralja Luja XIV. s položajem engleskog vladara nakon Povelje o pravima. Koji konkretan primjer pokazuje različit položaj predstavničkoga tijela?",
      steps: [
        "Usporedi ovlasti vladara u upravi i zakonodavstvu.",
        "Objasni ograničenje iz engleske Povelje o pravima iz 1689."
      ],
      answer: "Luj XIV. gradio je centralizirani kraljevski nadzor. Engleska je Povelja o pravima ograničila vladara, primjerice zabranjujući mu suspendiranje zakona i ubiranje novca bez parlamentarnog pristanka. Usporedba pokazuje različit odnos kralja i predstavničkoga tijela."
    },
    {
      q: "Zašto je merkantilizam odgovarao apsolutističkim vladarima?",
      steps: [
        "Dvor i vojska traže novac.",
        "Carine i manufakture povećavaju prihode države."
      ],
      answer: "Višak izvoza punio je državnu blagajnu, a time i kraljevu moć."
    }
  ],
  mistakes: [
    "❌ Merkantilizam kao slobodna trgovina: država snažno upravlja gospodarstvom",
    "❌ Cromwell kao kralj: nosio je naslov lorda protektora",
    "❌ Westfalski mir kao kraj Stogodišnjega rata"
  ],
  quiz: [
    {
      q: "Tko je provodio merkantilizam u Francuskoj?",
      opts: [
        "Richelieu",
        "Colbert",
        "Voltaire",
        "Robespierre"
      ],
      answer: 1,
      exp: "Bio je ministar financija Luja XIV."
    },
    {
      q: "Koji je mir završio Tridesetogodišnji rat?",
      opts: [
        "Augsburški",
        "Utrechtski",
        "Vašvarski",
        "Westfalski"
      ],
      answer: 3,
      exp: "Sklopljen je 1648."
    },
    {
      q: "Što je Luj XIV. učinio 1685.?",
      opts: [
        "ukinuo Nanteski edikt",
        "sazvao Državne staleže",
        "osnovao isusovce",
        "priznao parlament"
      ],
      answer: 0,
      exp: "Hugenoti su izgubili vjerska prava i mnogi su se iselili."
    },
    {
      q: "Tko je objasnio opću gravitaciju?",
      opts: [
        "Kepler",
        "Galilei",
        "Newton",
        "Kopernik"
      ],
      answer: 2,
      exp: "Djelo je objavljeno 1687."
    }
  ],
  ultraSummary: [
    "1648. Westfalski mir",
    "Francuska = kralj; Engleska = parlament",
    "Merkantilizam: izvoz, carine, kolonije",
    "1689. Povelja o pravima",
    "Znanost traži pokus i zakon"
  ],
  connections: [
    {
      topic: "18. stoljeće i prosvijećeni apsolutizam",
      why: "vladari preuzimaju ideje razuma"
    },
    {
      topic: "Revolucije i Napoleon",
      why: "slom francuskoga apsolutizma"
    }
  ]
}

export const module02 = {
  slug: "srednji-i-rani-novi-vijek",
  title: "Srednji i rani novi vijek",
  subtitle: "Od seobe naroda do kraja 17. stoljeća (13 bodova)",
  icon: "🏰",
  color: "#60a5fa",
  colorDim: "rgba(96,165,250,.08)",
  order: 2,
  chapters: [raniSrednjiVijek, hrvatskaDo1102, razvijeniIKasniSrednjiVijek, hrvatskaIUgarska11021526, humanizamOtkricaReformacija, hrvatskeZemlje15271699, apsolutizamIParlamentarizam],
}
