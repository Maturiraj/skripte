// Modul 09: Socijalna percepcija, stavovi i odnosi (katalog 2026./2027., područje C)

const socijalnaPercepcija = {
  slug: 'socijalna-percepcija',
  title: 'Dojam, atribucija i neverbalna komunikacija',
  subtitle: 'Kako stvaramo sliku o drugima i gdje pritom griješimo',
  duration: '22 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 1,
  katalog: ['C1', 'C2'],

  mustKnow: [
    'Socijalna percepcija je proces stvaranja dojma o drugima i tumačenja njihova ponašanja',
    'Neverbalna komunikacija (mimika, geste, stav tijela, ton glasa) prvenstveno izražava emocije i stavove',
    'Pogreška prvoga dojma: početni dojam zadržavamo unatoč novim informacijama',
    'Halo-efekt: jedna istaknuta osobina širi se na cijelu osobu',
    'Implicitna teorija ličnosti: uvjerenje da određene osobine idu zajedno',
    'Atribucija je pripisivanje uzroka: unutarnja (osoba) ili vanjska (situacija)',
    'Osnovna atribucijska pogreška: kod drugih precjenjujemo osobine, a podcjenjujemo situaciju',
  ],

  quickConcept:
    'O nepoznatoj osobi zaključak donosimo u nekoliko sekundi, a zatim ga branimo. Kad drugi zakasni, mislimo da je neodgovoran; kad zakasnimo mi, kriva je gužva. Ta sitna nepravda ima ime i na njoj se temelji velik dio pitanja iz ovoga poglavlja.',

  theory: [
    {
      heading: 'Pogreške pri stvaranju dojma',
      content: 'Na prvom roku 2025. za 3 boda tražile su se tri pogreške u jednom tekstu. Razlika je u tome odakle zaključak dolazi.',
      table: {
        headers: ['Pogreška', 'Mehanizam', 'Primjer: nova susjeda'],
        rows: [
          ['Pogreška prvoga dojma', 'prva informacija nadjačava kasnije', 'prvi je dan bila mrzovoljna pa je i dalje smatraš takvom iako je srdačna'],
          ['Halo-efekt', 'jedna osobina boji sve ostale', 'uredna je, dakle sigurno je i poštena i pametna'],
          ['Implicitna teorija ličnosti', 'osobna pravila o spoju osobina', '„Tko nosi naočale, voli čitati.”'],
          ['Stereotip', 'osobine skupine pripisuju se pojedincu', '„Umjetnica je, sigurno je neuredna.”'],
          ['Osnovna atribucijska pogreška', 'zanemaruje se situacija', 'nije te pozdravila — „bahata je”, a nosila je slušalice'],
        ],
      },
    },
    {
      heading: 'Atribucija',
      content:
        'Unutarnja (osobna) atribucija uzrok vidi u sposobnostima, trudu ili karakteru, a vanjska (situacijska) u okolnostima, sreći ili drugim ljudima. Vlastite uspjehe rado pripisujemo sebi, a neuspjehe okolnostima; to je pristranost u vlastitu korist. Atribucija utječe na ponašanje: učenik koji jedinicu objasni nedostatkom truda učit će više nego onaj koji je objasni nedostatkom talenta.',
      table: {
        headers: ['Izjava', 'Atribucija'],
        rows: [
          ['„Pao sam jer nisam učio.”', 'unutarnja'],
          ['„Pao sam jer je ispit bio nemoguć.”', 'vanjska'],
          ['„Pobijedila je jer je uporna.”', 'unutarnja'],
          ['„Pobijedila je jer je suparnica bila ozlijeđena.”', 'vanjska'],
        ],
      },
    },
    {
      heading: 'Neverbalna komunikacija',
      content:
        'Obuhvaća izraz lica, pogled, geste, držanje tijela, udaljenost i dodir, a način govora (ton, glasnoća, brzina) naziva se paraverbalnom komunikacijom. Kad se riječi i tijelo ne slažu, obično više vjerujemo tijelu. Oprez: prekrižene ruke mogu značiti i da je osobi hladno, a isti pokret u drugoj kulturi može imati drugo značenje.',
      table: null,
    },
  ],

  maturaPattern:
    'Pogreške pri stvaranju dojma i atribucija pojavljuju se u 9 od 10 ispita od 2022. Zadatak je najčešće kratka priča i pitanje o nazivu pojave. Za neverbalnu komunikaciju na drugom roku 2023. trebalo je iz teksta izdvojiti primjere i objasniti što se njome izražava.',

  taskPatterns: [
    {
      pattern: 'Halo-efekt, prvi dojam ili osnovna atribucijska pogreška?',
      howToSolve: 'Jedna osobina → druge osobine: halo. Rano stečen dojam ne mijenja se: prvi dojam. Zanemarena je okolnost koja objašnjava ponašanje: atribucijska pogreška.',
    },
    {
      pattern: 'Je li atribucija unutarnja ili vanjska?',
      howToSolve: 'Pitaj gdje je uzrok prema govorniku, a ne je li objašnjenje točno. U osobi → unutarnja. Izvan nje → vanjska.',
    },
  ],

  shortcuts: [
    '😇 Halo = aureola: jedna svjetla točka obasjava cijelu osobu',
    '🚗 „On vozi ludo jer je bezobziran, ja jer kasnim” → osnovna atribucijska pogreška i pristranost',
    '🗣 Ton glasa nije verbalna, nego neverbalna (paraverbalna) komunikacija',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Ravnatelj je na razgovoru vidio kandidatkinju bez osmijeha. Zaključio je da je i nesposobna. Kad je rekla da upravo dolazi s pogreba, ostao je pri mišljenju da je hladna osoba. Imenuj dvije pojave i pridruži im dijelove teksta.',
      steps: ['Iz neljubaznosti zaključuje o nesposobnosti → halo-efekt.', 'Zanemaruje pogreb kao uzrok ponašanja → osnovna atribucijska pogreška.', 'Može se priznati i pogreška prvoga dojma: mišljenje ne mijenja unatoč novoj informaciji.'],
      answer: 'halo-efekt i osnovna atribucijska pogreška (ili pogreška prvoga dojma)',
    },
    {
      q: 'Iz teksta izdvoji verbalnu i neverbalnu komunikaciju: „Mia je slegnula ramenima, uzdahnula i rekla: Nije važno.” Što neverbalna komunikacija ovdje otkriva?',
      steps: ['Verbalna: „Nije važno.”', 'Neverbalna: slijeganje ramenima, uzdah.', 'Otkriva razočaranje, suprotno izrečenim riječima.'],
      answer: 'neverbalni znakovi izražavaju emociju koju riječi skrivaju',
    },
  ],

  mistakes: [
    '❌ Implicitna teorija ličnosti i stereotip izjednačeni — prva spaja osobine, druga polazi od pripadnosti skupini',
    '❌ Osnovna atribucijska pogreška primijenjena na objašnjenje vlastitoga ponašanja',
    '❌ Unutarnja atribucija shvaćena kao točna, a vanjska kao izgovor',
    '❌ Ubrzano lupanje srca navedeno kao neverbalna komunikacija — sugovornik ga ne opaža',
  ],

  quiz: [
    {
      q: 'Profesor smatra da učenica lijepa rukopisa sigurno i redovito uči. Koja je to pojava?',
      opts: ['vanjska atribucija', 'halo-efekt', 'kognitivna disonanca', 'deindividuacija'],
      answer: 1,
      exp: 'Jedno pozitivno obilježje proširio je na druga.',
    },
    {
      q: '„Dobili smo jer je sudac bio na našoj strani.” Koja je to atribucija?',
      opts: ['unutarnja', 'implicitna', 'osnovna', 'vanjska'],
      answer: 3,
      exp: 'Uzrok uspjeha smješten je izvan igrača.',
    },
    {
      q: 'Prolaznik pomisli da je čovjek koji se spotaknuo nespretan, a ne vidi led na pločniku. To je:',
      opts: ['osnovna atribucijska pogreška', 'halo-efekt', 'pogreška prvoga dojma', 'stereotip'],
      answer: 0,
      exp: 'Ponašanje pripisuje osobi i zanemaruje situaciju.',
    },
    {
      q: 'Što se ponajprije izražava neverbalnom komunikacijom?',
      opts: ['činjenice', 'upute za rad', 'emocije i stavovi', 'brojčani podatci'],
      answer: 2,
      exp: 'Izraz lica, geste i ton najbrže odaju osjećaje.',
    },
  ],

  ultraSummary: [
    'Dojam stvaramo brzo i teško ga mijenjamo.',
    'Halo: jedna osobina → cijela osoba.',
    'Atribucija: unutarnja ili vanjska.',
    'Kod drugih precjenjujemo karakter, a podcjenjujemo situaciju.',
    'Neverbalna komunikacija izražava emocije i stavove.',
  ],

  connections: [
    { topic: 'Stavovi, stereotipi i predrasude', why: 'Stereotip je i prečac pri stvaranju dojma' },
    { topic: 'Osjet i percepcija', why: 'Očekivanja jednako mijenjaju doživljaj predmeta i ljudi' },
  ],
}

const stavoviIPredrasude = {
  slug: 'stavovi-i-predrasude',
  title: 'Stavovi, stereotipi i predrasude',
  subtitle: 'Sastavnice stava, diskriminacija i kako je smanjiti',
  duration: '24 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 2,
  katalog: ['C3', 'C4', 'C5', 'C6', 'C7'],

  mustKnow: [
    'Stav je relativno trajan odnos prema osobi, skupini, predmetu ili ideji',
    'Sastavnice: kognitivna (mislim), emocionalna (osjećam) i ponašajna/konativna (činim)',
    'Stereotip: pojednostavnjeno, uopćeno uvjerenje o skupini — kognitivna sastavnica',
    'Predrasuda: neutemeljen, najčešće negativan stav; prevladava emocionalna sastavnica',
    'Diskriminacija: nepravedno postupanje prema pripadnicima skupine — ponašanje',
    'Kognitivna disonanca (L. Festinger): neugoda zbog nesklada stavova ili stava i ponašanja',
    'Samoispunjavajuće proročanstvo: očekivanje mijenja naše ponašanje i tako izazove ono što smo očekivali',
  ],

  quickConcept:
    'Niz je jednostavan: „svi oni su takvi” (stereotip), „ne podnosim ih” (predrasuda), „ne možeš se s nama družiti” (diskriminacija). Misao, osjećaj, postupak. Ako u zadatku prepoznaš koje je od toga riječ, gotovo si s polovicom pitanja iz socijalne psihologije.',

  theory: [
    {
      heading: 'Od stereotipa do diskriminacije',
      content: 'Predrasuda može postojati i bez diskriminacije, primjerice kad je zakon ne dopušta. Moguća je i diskriminacija bez osobne predrasude, kad netko samo slijedi pravilo.',
      table: {
        headers: ['Pojam', 'Razina', 'Primjer: stariji radnici'],
        rows: [
          ['Stereotip', 'mišljenje', '„Stariji ne razumiju računala.”'],
          ['Predrasuda', 'mišljenje + osjećaj', '„Nerviraju me, ne želim raditi s njima.”'],
          ['Diskriminacija', 'ponašanje', 'životopis se odbaci zbog godine rođenja'],
        ],
      },
    },
    {
      heading: 'Kako stavovi nastaju i što čine s nama',
      content:
        'Stavove učimo promatranjem obitelji i vršnjaka, potkrepljenjem, klasičnim uvjetovanjem i izravnim iskustvom, a šire ih i mediji. Predrasude jača natjecanje za ograničena dobra te traženje krivca za vlastite probleme (žrtveni jarac). Jednom usvojen stav djeluje poput filtra: selektivno opažamo, pamtimo i tumačimo ono što ga potvrđuje. Zato predrasuda preživi i susret s osobom koja je opovrgava („ona je iznimka”).',
      table: null,
    },
    {
      heading: 'Stav i ponašanje',
      content:
        'Pušač koji zna da pušenje šteti osjeća disonancu. Smanjit će je promjenom ponašanja (prestane), promjenom stava („nije tako opasno”) ili dodavanjem opravdanja („smiruje me”). Samoispunjavajuće proročanstvo ide ovako: učitelj očekuje slab rezultat → rjeđe proziva učenika i manje ga potiče → učenik manje uči → rezultat je slab. Kad se radi o pozitivnom očekivanju nastavnika, govorimo i o Pigmalionovu efektu (R. Rosenthal i L. Jacobson).',
      table: null,
    },
    {
      heading: 'Kako smanjiti predrasude i diskriminaciju',
      content: 'Sam kontakt nije dovoljan. Djelotvoran je kad su skupine ravnopravne, imaju zajednički cilj, surađuju i imaju podršku institucije.',
      table: {
        headers: ['Mjera', 'Zašto djeluje'],
        rows: [
          ['Suradnja na zajedničkom cilju', 'od „mi i oni” nastaje „mi”'],
          ['Zakoni protiv diskriminacije', 'mijenjaju ponašanje i postavljaju normu'],
          ['Obrazovanje i osobne priče', 'smanjuju neznanje i potiču empatiju'],
          ['Pozitivni modeli u medijima', 'ruše stereotipe učenjem po modelu'],
        ],
      },
    },
  ],

  maturaPattern:
    'Stereotip ili predrasuda pojavljuju se u svih 10 ispita od 2022. Često se traži sastavnica stava iz izjave te razlika triju pojmova. Zadatak 44 tražio je na prvom roku 2022. sastavnice predrasude, a na drugom roku 2024. odnos predrasude i diskriminacije te dva načina suzbijanja.',

  taskPatterns: [
    {
      pattern: 'Koja je sastavnica stava izražena?',
      howToSolve: '„Smatram, mislim, znam” → kognitivna. „Volim, ponosan sam, ne podnosim” → emocionalna. „Kupujem, glasam, idem, ne namjeravam” → ponašajna.',
    },
    {
      pattern: 'Objasni samoispunjavajuće proročanstvo na primjeru',
      howToSolve: 'Napiši tri karike: očekivanje → promijenjeno ponašanje prema osobi → osoba se ponaša u skladu s očekivanjem.',
    },
  ],

  shortcuts: [
    '🧠❤️✋ Mislim – osjećam – činim = kognitivna – emocionalna – ponašajna',
    '📶 Stereotip (S) → Predrasuda (P) → Diskriminacija (D): SPD, od glave do ruke',
    '🚬 „Znam da ne valja, a ipak to radim” → kognitivna disonanca',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Kapetan smatra da su novi učenici nepristojni. Zapamti jedan prekid razgovora, ali previdi pet ljubaznih gesta. Osjeća odbojnost i odbija ih primiti u tim. Razlikuj četiri pojave i predloži dvije mjere.',
      steps: [
        'Stereotip je uopćeno uvjerenje o novim učenicima. Odbojnost prema njima samo zbog pripadnosti skupini upućuje na predrasudu.',
        'Selektivna percepcija usmjerava pažnju na prekid razgovora koji odgovara očekivanju. Zanemarivanje suprotnih primjera učvršćuje uvjerenje.',
        'Isključenje zbog skupne pripadnosti jest diskriminacija. Stav i postupak valja razlikovati.',
        'Uvedi jednake, unaprijed poznate kriterije za ulazak u tim. Organiziraj suradnju starih i novih učenika ravnopravnog statusa na zajedničkom cilju.',
      ],
      answer: 'Stereotip usmjerava opažanje, predrasuda uključuje negativan stav, a diskriminacija se vidi u postupanju. Pomažu jednaka pravila i suradnja.',
    },
    {
      q: 'Imenuj sastavnicu stava prema recikliranju: a) „Odvajam plastiku.” b) „Ljuti me smeće u šumi.” c) „Reciklaža štedi energiju.”',
      steps: ['a) radnja → ponašajna', 'b) osjećaj → emocionalna', 'c) uvjerenje → kognitivna'],
      answer: 'a) ponašajna, b) emocionalna, c) kognitivna',
    },
  ],

  mistakes: [
    '❌ Diskriminacija opisana kao mišljenje — ona je uvijek postupak',
    '❌ „Stereotipi su uvijek negativni” — „Azijci su dobri u matematici” također je stereotip',
    '❌ Statistički podatak proglašen stereotipom — „više je žena nego muškaraca u nastavi” provjerljiva je činjenica',
    '❌ Kognitivna disonanca shvaćena kao bilo kakva neugoda — nužan je nesklad stavova ili stava i ponašanja',
  ],

  quiz: [
    {
      q: 'Vlasnik ne želi iznajmiti stan studentima. Kojim se pojmom opisuje njegov postupak?',
      opts: ['stereotip', 'halo-efekt', 'diskriminacija', 'kognitivna disonanca'],
      answer: 2,
      exp: 'Riječ je o nejednakom postupanju zbog pripadnosti skupini.',
    },
    {
      q: '„Oduševljava me kazalište.” Koja je to sastavnica stava?',
      opts: ['emocionalna', 'kognitivna', 'ponašajna', 'socijalna'],
      answer: 0,
      exp: 'Izražen je osjećaj.',
    },
    {
      q: 'Zagovornica zaštite okoliša neugodno se osjeća jer često leti zrakoplovom. To je:',
      opts: ['stereotip', 'samoispunjavajuće proročanstvo', 'deindividuacija', 'kognitivna disonanca'],
      answer: 3,
      exp: 'Ponašanje joj nije u skladu sa stavom.',
    },
    {
      q: 'Što će najvjerojatnije smanjiti netrpeljivost dvaju razreda?',
      opts: ['predavanje o lijepom ponašanju', 'zajednička priprema školske predstave', 'natjecanje s velikom nagradom', 'odvojeni odmori'],
      answer: 1,
      exp: 'Suradnja na zajedničkom cilju smanjuje podjelu.',
    },
    {
      q: 'Trener vjeruje da igračica nije talentirana pa joj daje manje savjeta, a ona doista slabije napreduje. To je:',
      opts: ['samoispunjavajuće proročanstvo', 'vanjska atribucija', 'socijalna facilitacija', 'halo-efekt'],
      answer: 0,
      exp: 'Trenerovo očekivanje promijenilo je njegovo ponašanje i dovelo do očekivanoga ishoda.',
    },
  ],

  ultraSummary: [
    'Stav: mislim, osjećam, činim.',
    'Stereotip → predrasuda → diskriminacija.',
    'Stavovi filtriraju što opažamo i pamtimo.',
    'Disonanca nas tjera da uskladimo stav i ponašanje.',
    'Predrasude smanjuju suradnja, zakon, znanje i dobri modeli.',
  ],

  connections: [
    { topic: 'Dojam, atribucija i neverbalna komunikacija', why: 'Stereotipi iskrivljuju dojam o pojedincu' },
    { topic: 'Uvjeravanje i otpornost na pritisak', why: 'Cilj uvjeravanja jest promjena stava' },
    { topic: 'Liječenje i očuvanje mentalnoga zdravlja', why: 'Stigma je primjer predrasude' },
  ],
}

const sukobiIEmocionalna = {
  slug: 'sukobi-i-emocionalna-inteligencija',
  title: 'Sukobi, asertivnost i emocionalna inteligencija',
  subtitle: 'Kako nastaju sukobi i kako ih riješiti',
  duration: '16 min',
  difficulty: 'lako',
  maturaRelevance: 'visoka',
  order: 3,
  katalog: ['C8', 'C9', 'C10'],

  mustKnow: [
    'Sukob nastaje kad osobe ili skupine svoje ciljeve, vrijednosti ili interese doživljavaju nespojivima',
    'M. Sherif: natjecanje stvara neprijateljstvo među skupinama, a zajednički nadređeni cilj ga smanjuje',
    'Model dvostruke brige: briga za sebe i briga za druge daju pet strategija',
    'Strategije: natjecanje, popuštanje, izbjegavanje, kompromis i suradnja (rješavanje problema)',
    'Asertivnost: jasno zastupanje svojih stavova i prava bez ugrožavanja drugih',
    'Emocionalna inteligencija: prepoznavanje, razumijevanje i upravljanje svojim i tuđim emocijama',
    'Socijalna inteligencija: uspješno snalaženje u odnosima s ljudima',
  ],

  quickConcept:
    'Sukob nije nužno loš; loš je način na koji ga vodimo. Kad napadneš, dobit ćeš obranu, a kad prešutiš, problem ostaje. Treći je put asertivan: reći što se dogodilo, kako se osjećaš i što predlažeš, bez vrijeđanja.',

  theory: [
    {
      heading: 'Kako nastaje sukob među skupinama',
      content:
        'M. Sherif je u ljetnom kampu (Robbers Cave, 1954.) podijelio dječake u dvije skupine. Čim su se počeli natjecati za nagrade, pojavili su se podrugljivi nadimci i tučnjave. Zajednička druženja sama po sebi nisu pomogla. Napetost je pala tek kad su morali surađivati, primjerice popraviti opskrbu vodom, koju nijedna skupina nije mogla riješiti sama. Na individualnoj razini sukobe potiču nesporazumi, različite vrijednosti, borba za ista dobra i pogrešne atribucije tuđih namjera.',
      table: null,
    },
    {
      heading: 'Model dvostruke brige',
      content: 'Zamisli dvoje cimera i jedan televizor.',
      table: {
        headers: ['Strategija', 'Briga za sebe', 'Briga za druge', 'Primjer'],
        rows: [
          ['Natjecanje', 'visoka', 'niska', '„Gledamo utakmicu i točka.”'],
          ['Popuštanje', 'niska', 'visoka', '„Dobro, gledaj ti svoju seriju.”'],
          ['Izbjegavanje', 'niska', 'niska', 'ode iz sobe i ne razgovara'],
          ['Kompromis', 'srednja', 'srednja', 'pola večeri utakmica, pola serija; svatko nešto izgubi'],
          ['Suradnja', 'visoka', 'visoka', 'utakmica na televizoru, serija zajedno sutra na prijenosniku; oboje dobiju'],
        ],
      },
    },
    {
      heading: 'Asertivno, agresivno ili pasivno',
      content:
        'Pasivno: „Ma nema veze”, iako smeta. Agresivno: „Ti si sebičan!”. Asertivno: „Kad mi uzmeš punjač bez pitanja, ljutim se jer mi se mobitel isprazni. Molim te da me prije pitaš.” Takva ja-poruka opisuje ponašanje, osjećaj i želju. Pomažu i aktivno slušanje, usmjerenost na problem, a ne na osobu, te pravi trenutak za razgovor.',
      table: null,
    },
    {
      heading: 'Emocionalna i socijalna inteligencija',
      content:
        'Pojam su uveli P. Salovey i J. Mayer, a popularizirao ga je D. Goleman. Emocionalno inteligentna osoba imenuje što osjeća, ne donosi odluke u bijesu, sagledava situaciju iz tuđe perspektive i svojim ponašanjem smiruje napetost. To ne znači pokazivati svaku emociju u svakoj prilici ni stalno ugađati drugima.',
      table: null,
    },
  ],

  maturaPattern:
    'Emocionalna inteligencija najčešće se ispituje izborom najboljega odgovora u konfliktnoj situaciji. Tražili su se i strategija iz modela dvostruke brige (2026.), Sherif (2024.), asertivnost kao kratki odgovor (2024.) te najbolji način smanjenja sukoba dviju skupina.',

  taskPatterns: [
    {
      pattern: 'Koji je odgovor emocionalno inteligentan?',
      howToSolve: 'Traži odgovor koji uvažava tuđu perspektivu i ostaje na problemu. Odbaci opravdavanje, napad, umanjivanje osjećaja i bježanje.',
    },
    {
      pattern: 'Imenuj strategiju u sukobu',
      howToSolve: 'Svatko se odriče dijela → kompromis. Oboje dobiva što im je važno → suradnja. Jedan pobjeđuje → natjecanje. Jedan se odriče svega → popuštanje.',
    },
  ],

  shortcuts: [
    '🏕 Sherif: natjecanje dijeli, zajednički cilj spaja',
    '🍕 Kompromis = svakom pola; suradnja = zajedno napravimo veću pizzu',
    '💬 Ja-poruka: kad ti… ja osjećam… jer… i molim te…',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Dvije sekcije žele dvoranu petkom u 17 sati. Prikaži natjecanje, kompromis i suradnju u tom sukobu. (3 boda)',
      steps: ['Natjecanje: dramska sekcija zauzme dvoranu prije i ne pušta plesače.', 'Kompromis: izmjenjuju se svaki drugi petak, pa obje imaju upola manje proba.', 'Suradnja: otkriju da mogu zajedno pripremiti mjuzikl i vježbati istodobno.'],
      answer: 'jedna strana dobiva; obje popuštaju; obje dobivaju',
    },
    {
      q: 'Preoblikuj „Uvijek kasniš, baš si neodgovorna!” u asertivnu poruku.',
      steps: ['Opiši ponašanje: „Danas sam te čekao dvadeset minuta.”', 'Izreci osjećaj i razlog: „Bio sam ljut jer smo propustili početak filma.”', 'Predloži: „Molim te, javi mi ako kasniš.”'],
      answer: 'opis ponašanja + osjećaj + razlog + molba, bez etiketiranja',
    },
  ],

  mistakes: [
    '❌ Kompromis i suradnja izjednačeni — u kompromisu obje strane nešto gube',
    '❌ Asertivnost shvaćena kao tvrdoglavost ili agresivnost',
    '❌ Tvrdnja da je za smanjenje sukoba dovoljno više druženja — potreban je zajednički cilj',
    '❌ Emocionalna inteligencija svedena na „biti emotivan”',
  ],

  quiz: [
    {
      q: 'Prijateljica plače jer nije upala u zbor. Koja je reakcija emocionalno inteligentna?',
      opts: ['„Nije to ništa, ima gorih stvari.”', '„Rekla sam ti da više vježbaš.”', '„Vidim da ti je teško. Želiš li razgovarati?”', 'promjena teme'],
      answer: 2,
      exp: 'Prepoznaje emociju i nudi podršku bez umanjivanja.',
    },
    {
      q: 'Prema modelu dvostruke brige, niska briga i za sebe i za druge vodi do:',
      opts: ['izbjegavanja', 'popuštanja', 'natjecanja', 'suradnje'],
      answer: 0,
      exp: 'Osoba se povlači i ne rješava sukob.',
    },
    {
      q: 'Što je u Sherifovu istraživanju smanjilo sukob dječaka?',
      opts: ['odvajanje skupina', 'nagrada za bolju skupinu', 'kažnjavanje vođa', 'suradnja na cilju koji nijedna skupina ne može ostvariti sama'],
      answer: 3,
      exp: 'Nadređeni cilj traži suradnju svih.',
    },
    {
      q: '„Ne slažem se s prijedlogom i objasnit ću zašto.” Koja je to vrsta ponašanja?',
      opts: ['agresivno', 'asertivno', 'pasivno', 'konformističko'],
      answer: 1,
      exp: 'Jasno iznosi stav, a nikoga ne vrijeđa.',
    },
  ],

  ultraSummary: [
    'Sukob: ciljevi se čine nespojivima.',
    'Sherif: nadređeni cilj smanjuje neprijateljstvo.',
    'Pet strategija: natjecanje, popuštanje, izbjegavanje, kompromis, suradnja.',
    'Asertivno: jasno i s poštovanjem.',
    'Emocionalna inteligencija: prepoznati, razumjeti, upravljati.',
  ],

  connections: [
    { topic: 'Emocije', why: 'Prepoznavanje sastavnica emocije temelj je emocionalne inteligencije' },
    { topic: 'Stavovi, stereotipi i predrasude', why: 'Zajednički cilj smanjuje i sukobe i predrasude' },
    { topic: 'Grupa i socijalni utjecaj', why: 'Pripadnost grupi pojačava sukob „mi i oni”' },
  ],
}

export const module09SocijalnaPercepcija = {
  slug: 'socijalna-percepcija-i-stavovi',
  title: 'Socijalna percepcija, stavovi i odnosi',
  subtitle: 'Dojam, atribucija, predrasude, sukobi i emocionalna inteligencija',
  icon: '🤝',
  color: '#fb923c',
  colorDim: 'rgba(251,146,60,.08)',
  order: 9,
  chapters: [socijalnaPercepcija, stavoviIPredrasude, sukobiIEmocionalna],
}
