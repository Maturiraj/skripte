// Modul 04: Emocije, motivacija i stres (katalog 2026./2027., područje B — afektivni i konativni procesi)

const emocije = {
  slug: 'emocije',
  title: 'Emocije',
  subtitle: 'Sastavnice, vrste i utjecaj na druge procese',
  duration: '18 min',
  difficulty: 'srednje',
  maturaRelevance: 'visoka',
  order: 1,
  katalog: ['B7', 'B8', 'B9'],

  mustKnow: [
    'Emocija je doživljaj našega vrednovanja i odnosa prema događajima, ljudima i sebi',
    'Sastavnice: tjelesna reakcija, izražajna reakcija, spremnost na ponašanje i subjektivni doživljaj',
    'Kognitivna interpretacija (procjena) određuje koju ćemo emociju doživjeti',
    'Obilježja: hedonistički ton (ugoda – neugoda), intenzitet, aktivacija i složenost',
    'Primarne emocije (strah, ljutnja, tuga, radost, gađenje, iznenađenje) imaju urođene izraze lica',
    'Raspoloženje je slabije, dugotrajnije i bez jasnoga povoda; afekt je snažan i kratak',
    'Umjereno uzbuđenje pogoduje većini zadataka; složeni traže nižu razinu od jednostavnih',
  ],

  quickConcept:
    'Ne ljuti nas sam događaj, nego ono što o njemu mislimo. Ako te netko gurne u tramvaju, ljutnja nestaje kad vidiš da ima bijeli štap. Događaj je isti, ali se promijenila procjena, a s njom i emocija.',

  theory: [
    {
      heading: 'Sastavnice emocije',
      content: 'Zadatak 42 na drugim rokovima 2024. i 2025. tražio je tri sastavnice i dio teksta za svaku. Ovako izgledaju na primjeru javnoga nastupa.',
      table: {
        headers: ['Sastavnica', 'Primjer'],
        rows: [
          ['Kognitivna interpretacija', '„Pogriješit ću i svi će to vidjeti.”'],
          ['Tjelesna (fiziološka) reakcija', 'ubrzan puls, znojni dlanovi'],
          ['Izražajna reakcija', 'drhtav glas, ukočeno lice'],
          ['Spremnost na ponašanje', 'pomisao na bijeg, traženje izlike'],
          ['Subjektivni doživljaj', 'osjećaj treme, strah'],
        ],
      },
    },
    {
      heading: 'Vrste emocija i dokazi o urođenosti',
      content:
        'Primarne su emocije zajedničke svim ljudima. O urođenoj osnovi govore jednaki izrazi lica u različitim kulturama, isti izrazi kod osoba koje su slijepe od rođenja, rano pojavljivanje kod dojenčadi i sličnost s nekim životinjama. Složene emocije, poput zavisti, krivnje, ponosa i nostalgije, uključuju usporedbu i vrednovanje, razvijaju se kasnije i više ovise o kulturi. Pravila prikazivanja govore kada je u nekoj sredini primjereno pokazati emociju.',
      table: null,
    },
    {
      heading: 'Utjecaj emocija na druge procese',
      content: 'Emocije su povezane s cijelim psihičkim životom, zato zadatci često pitaju na koji proces djeluju.',
      table: {
        headers: ['Proces', 'Utjecaj', 'Primjer'],
        rows: [
          ['Percepcija', 'smanjuju objektivnost', 'zaljubljena osoba ne vidi partnerove mane'],
          ['Pamćenje', 'lakše se sjećamo sadržaja u skladu s raspoloženjem', 'tužna osoba prisjeća se tužnih događaja'],
          ['Pažnja i mišljenje', 'jake emocije ometaju koncentraciju', 'ljut igrač donosi loše odluke'],
          ['Motivacija', 'potiču ili koče djelovanje', 'inat pokrene veslače u završnici'],
        ],
      },
    },
    {
      heading: 'Aktivacija i uspješnost',
      content:
        'Yerkes-Dodsonov zakon: uspješnost raste s uzbuđenjem do određene točke, a zatim pada. Za sprint je korisna visoka aktivacija, a za šah ili ispit iz matematike umjerena. Tjelesne promjene kod straha mobiliziraju energiju i pripremaju organizam za borbu ili bijeg.',
      table: null,
    },
  ],

  maturaPattern:
    'Ispituje se prepoznavanje sastavnica u tekstu, razlika između emocije i raspoloženja, hedonistički ton te utjecaj emocija na pamćenje i mišljenje. Kratki odgovori tražili su dokaz o urođenosti emocija i funkciju tjelesnih promjena kod straha.',

  taskPatterns: [
    {
      pattern: 'Navedi tri sastavnice emocije i pridruži im dio teksta',
      howToSolve: 'Tijelo iznutra (puls, znoj) → tjelesna. Lice, glas i držanje → izražajna. Radnja ili želja za radnjom → spremnost na ponašanje. Naziv osjećaja → subjektivni doživljaj.',
    },
    {
      pattern: 'Kakva je emocija po ugodi i pobuđenosti?',
      howToSolve: 'Najprije ugodna/neugodna, zatim aktivirajuća/deaktivirajuća. Bijes: neugodna i aktivirajuća. Dosada: neugodna i deaktivirajuća. Spokoj: ugodna i deaktivirajuća.',
    },
  ],

  shortcuts: [
    '🎭 TIPS: Tjelesna – Izražajna – Ponašanje – Subjektivni doživljaj',
    '🌡 Hedonistički ton = stupanj ugode, ne jačina',
    '☁️ Raspoloženje je klima, emocija je vrijeme',
  ],

  formulas: [],

  tasks: [
    {
      q: '„Kad je čula sirenu, Ani je srce počelo lupati. Lice joj se zgrčilo, ustuknula je prema zidu. Bila je prestravljena.” Navedi tri sastavnice emocije i potkrijepi ih. (3 boda)',
      steps: ['Tjelesna reakcija — srce joj je počelo lupati.', 'Izražajna reakcija — lice joj se zgrčilo.', 'Utjecaj na ponašanje — ustuknula je prema zidu.', 'Moguće i: subjektivni doživljaj — bila je prestravljena.'],
      answer: 'bilo koje tri sastavnice s točno pridruženim dijelom teksta',
    },
    {
      q: 'Dvoje učenika dobilo je isti kratak odgovor profesora. Jedan se uvrijedio, drugi nije reagirao. Objasni.',
      steps: ['Događaj je isti, a razlikuje se kognitivna interpretacija.', 'Prvi je odgovor protumačio kao omalovažavanje, drugi kao znak žurbe.', 'Različita procjena dovodi do različitih emocija.'],
      answer: 'emociju određuje procjena događaja, a ne sam događaj',
    },
  ],

  mistakes: [
    '❌ Crvenjenje i ubrzan puls navedeni kao izražajna reakcija — to su tjelesne reakcije',
    '❌ Raspoloženje opisano kao jača emocija — slabije je i traje dulje',
    '❌ „Emocije uvijek smetaju” — umjerena aktivacija poboljšava izvedbu',
    '❌ Hedonistički ton pomiješan s intenzitetom',
  ],

  quiz: [
    {
      q: 'Jakov je cijeli tjedan blago potišten, a ne zna zašto. To stanje najbolje opisuje pojam:',
      opts: ['afekt', 'raspoloženje', 'primarna emocija', 'frustracija'],
      answer: 1,
      exp: 'Dugotrajno je, slabijega intenziteta i bez jasnoga povoda.',
    },
    {
      q: 'Koja je emocija ugodna i aktivirajuća?',
      opts: ['oduševljenje', 'spokoj', 'dosada', 'bijes'],
      answer: 0,
      exp: 'Oduševljenje je ugodno i potiče na djelovanje; spokoj je ugodan, ali smiruje.',
    },
    {
      q: 'Rečenica „To mi je izazov, a ne prijetnja” izražava:',
      opts: ['tjelesnu reakciju', 'izražajnu reakciju', 'kognitivnu interpretaciju', 'spremnost na bijeg'],
      answer: 2,
      exp: 'Osoba procjenjuje značenje situacije.',
    },
    {
      q: 'Što govori u prilog urođenosti osnovnih emocija?',
      opts: ['ljudi ih mogu glumiti', 'razlikuju se po jačini', 'mogu se kontrolirati', 'osobe slijepe od rođenja pokazuju iste izraze lica'],
      answer: 3,
      exp: 'Te osobe izraze nisu mogle naučiti gledanjem.',
    },
    {
      q: 'Kod kojega će zadatka vrlo visoka aktivacija najmanje štetiti?',
      opts: ['trčanje na 100 metara', 'rješavanje jednadžbe', 'uvlačenje konca u iglu', 'prevođenje pjesme'],
      answer: 0,
      exp: 'Jednostavne i motoričke radnje podnose višu aktivaciju od složenih.',
    },
  ],

  ultraSummary: [
    'Emociju određuje naša procjena događaja.',
    'Sastavnice: tjelesna, izražajna, ponašajna, subjektivna.',
    'Raspoloženje: slabije i dulje od emocije.',
    'Primarne emocije imaju urođene izraze lica.',
    'Umjerena aktivacija daje najbolju izvedbu.',
  ],

  connections: [
    { topic: 'Stres i suočavanje sa stresom', why: 'I stres nastaje procjenom situacije' },
    { topic: 'Sukobi, asertivnost i emocionalna inteligencija', why: 'Emocionalna inteligencija počinje prepoznavanjem emocija' },
  ],
}

const motivacija = {
  slug: 'motivacija',
  title: 'Motivi i motivacija',
  subtitle: 'Vrste motiva, Maslowljeva hijerarhija i samoodređenje',
  duration: '18 min',
  difficulty: 'lako',
  maturaRelevance: 'ključna',
  order: 2,
  katalog: ['B10'],

  mustKnow: [
    'Motivacija je proces pokretanja, usmjeravanja i održavanja ponašanja prema cilju',
    'Biološki motivi (glad, žeđ, odmor, toplina) i psihosocijalni motivi (pripadanje, postignuće, moć)',
    'Intrinzična motivacija: poticaj je sama aktivnost; ekstrinzična: nagrada, ocjena, pohvala, izbjegavanje kazne',
    'Maslow: biološke → sigurnost → ljubav i pripadanje → poštovanje → samoaktualizacija',
    'Više potrebe postaju važne tek kad su niže barem djelomično zadovoljene',
    'Teorija samoodređenja (E. Deci, R. Ryan): autonomija, kompetencija i povezanost',
    'Kvazipotreba: nešto želimo pod utjecajem okoline iako nam nije stvarno potrebno',
  ],

  quickConcept:
    'Pitanje motivacije jest „zašto to radim?”. Ako sviraš jer uživaš u glazbi, motivacija je intrinzična. Ako sviraš zbog honorara, ekstrinzična je. Ista aktivnost, različit poticaj, i zato na maturi uvijek gledaj razlog, a ne radnju.',

  theory: [
    {
      heading: 'Maslowljeva hijerarhija potreba',
      content: 'Redoslijed je važan: potreba za poštovanjem nalazi se na četvrtoj, a samoaktualizacija na petoj razini. Kritika modela: ljudi ponekad žrtvuju niže potrebe zbog viših, primjerice umjetnik koji gladuje.',
      table: {
        headers: ['Razina', 'Potreba', 'Primjer u školi'],
        rows: [
          ['5.', 'samoaktualizacija', 'učenik razvija svoj talent za film'],
          ['4.', 'poštovanje i samopoštovanje', 'nagrada na natjecanju'],
          ['3.', 'ljubav i pripadanje', 'prihvaćenost u razredu'],
          ['2.', 'sigurnost', 'škola bez nasilja'],
          ['1.', 'biološke (fiziološke)', 'užina, voda, odmor'],
        ],
      },
    },
    {
      heading: 'Intrinzična i ekstrinzična motivacija',
      content:
        'Intrinzično motivirana osoba ustraje dulje i kvalitetnije uči. Vanjske nagrade mogu oslabiti intrinzičnu motivaciju ako ono što se već voli odjednom postane plaćeni posao. Pohvala koja govori o napretku obično je ne slabi.',
      table: {
        headers: ['', 'Intrinzična', 'Ekstrinzična'],
        rows: [
          ['Poticaj', 'zanimanje, uživanje, smisao', 'novac, ocjena, pohvala, strah od kazne'],
          ['Primjer', 'čita jer ga zanima svemir', 'čita jer je sutra kontrolni'],
        ],
      },
    },
    {
      heading: 'Tri psihološke potrebe',
      content:
        'Teorija samoodređenja kaže da smo najmotiviraniji kad imamo izbor (autonomija), kad osjećamo da nam ide (kompetencija) i kad smo prihvaćeni (povezanost). Nastavnik ih može zadovoljiti ovako: učenici biraju temu, zadatci odgovaraju njihovim sposobnostima, a rad u paru povezuje ih s drugima.',
      table: null,
    },
  ],

  maturaPattern:
    'Maslowljeva hijerarhija pojavljuje se u 8 od 10 ispita od 2022. Često se uz odlomak iz biografije ili filma pita koja je potreba zadovoljena. Zadatak 42 na prvim rokovima 2022. i 2024. tražio je tri potrebe s dokazima iz teksta, a 2025. aktivnosti za autonomiju, kompetenciju i povezanost.',

  taskPatterns: [
    {
      pattern: 'Koju potrebu prema Maslowu osoba zadovoljava?',
      howToSolve: 'Priznanje i ugled → poštovanje. Prihvaćenost i obitelj → ljubav i pripadanje. Postajanje onim što može biti → samoaktualizacija. Zdravlje, novac, dom → sigurnost.',
    },
    {
      pattern: 'Intrinzična ili ekstrinzična?',
      howToSolve: 'Dopuni rečenicu „radi to zato što…”. Ako je razlog u samoj aktivnosti ili dobrom osjećaju zbog nje, intrinzična je.',
    },
  ],

  shortcuts: [
    '🔺 Od dna: BioSiguPripaPoštuSamo',
    '🏅 Medalja = poštovanje; ostvaren životni poziv = samoaktualizacija',
    '🤝 AKP: Autonomija – Kompetencija – Povezanost',
  ],

  formulas: [],

  tasks: [
    {
      q: '„Nakon selidbe Karlo je prvo našao stalan posao i stan. Pridružio se zboru i stekao prijatelje. Danas sklada, a kolege ga cijene.” Navedi tri potrebe prema Maslowu i potkrijepi ih. (3 boda)',
      steps: ['Sigurnost — stalan posao i stan.', 'Ljubav i pripadanje — zbor i prijatelji.', 'Poštovanje — kolege ga cijene.', 'Moguće i: samoaktualizacija — sklada.'],
      answer: 'npr. sigurnost, ljubav i pripadanje, poštovanje, svaka uz dio teksta',
    },
    {
      q: 'Predloži po jednu aktivnost kojom bi trener zadovoljio potrebu igrača za autonomijom, kompetencijom i povezanošću.',
      steps: ['Autonomija: igrači sami biraju jednu vježbu na treningu.', 'Kompetencija: zadatci prilagođeni razini i povratna informacija o napretku.', 'Povezanost: iskusniji igrač postaje mentor novomu.'],
      answer: 'izbor vježbe; prilagođeni zadatci; mentorstvo ili timske aktivnosti',
    },
  ],

  mistakes: [
    '❌ Poštovanje i samoaktualizacija zamijenjeni — poštovanje dolazi iz priznanja, a samoaktualizacija iz razvoja vlastitih potencijala',
    '❌ Pomaganje radi zahvalnosti proglašeno intrinzičnim — ako je cilj zahvala, poticaj je vanjski',
    '❌ Hladnoća i potreba za odmorom svrstane u sigurnost — to su biološke potrebe',
    '❌ Samo naziv potrebe bez dokaza iz teksta',
  ],

  quiz: [
    {
      q: 'Koja je rečenica primjer intrinzične motivacije?',
      opts: ['Trčim da dobijem popust na osiguranje.', 'Trčim jer se tada osjećam slobodno.', 'Trčim jer me trener prati.', 'Trčim da me drugi hvale.'],
      answer: 1,
      exp: 'Nagrada je u samoj aktivnosti.',
    },
    {
      q: 'Novi učenik sprijatelji se s cijelim razredom. Koju je potrebu zadovoljio?',
      opts: ['sigurnost', 'poštovanje', 'samoaktualizaciju', 'ljubav i pripadanje'],
      answer: 3,
      exp: 'Bliski odnosi pripadaju trećoj razini.',
    },
    {
      q: 'Lucija kupuje treći par gotovo istih tenisica jer ih nose svi na društvenim mrežama. To je primjer:',
      opts: ['kvazipotrebe', 'biološkoga motiva', 'samoaktualizacije', 'motiva za postignućem'],
      answer: 0,
      exp: 'Potreba je nametnuta izvana i nije stvarna.',
    },
    {
      q: 'Urednik dopušta novinarki da sama odabere temu. Time zadovoljava njezinu potrebu za:',
      opts: ['povezanošću', 'sigurnošću', 'autonomijom', 'poštovanjem nadređenih'],
      answer: 2,
      exp: 'Autonomija je mogućnost vlastitoga izbora.',
    },
  ],

  ultraSummary: [
    'Motivacija pokreće, usmjerava i održava ponašanje.',
    'Intrinzična: radi aktivnosti; ekstrinzična: radi posljedice.',
    'Maslow: biološke, sigurnost, pripadanje, poštovanje, samoaktualizacija.',
    'Samoodređenje: autonomija, kompetencija, povezanost.',
    'Kvazipotreba je nametnuta, a ne stvarna.',
  ],

  connections: [
    { topic: 'Frustracija, sukob motiva i obrambeni mehanizmi', why: 'Što se događa kad se motivi sudare ili ih nešto spriječi' },
    { topic: 'Teorijski pristupi ličnosti', why: 'Samoaktualizacija je središnji pojam humanističkoga pristupa' },
  ],
}

const frustracijaIObrane = {
  slug: 'frustracija-i-obrambeni-mehanizmi',
  title: 'Frustracija, sukob motiva i obrambeni mehanizmi',
  subtitle: 'Prepreke, izbori i nesvjesna zaštita samopoštovanja',
  duration: '22 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 3,
  katalog: ['B10', 'B11', 'B12', 'B13'],

  mustKnow: [
    'Frustracija je neugodno stanje izazvano sprječavanjem zadovoljenja motiva',
    'Prepreke: vanjske (prirodna i socijalna okolina) i unutarnje/osobne (nedostatci, sukob motiva)',
    'Sukobi: dvostruko privlačenje, dvostruko odbijanje, istodobno privlačenje i odbijanje, višestruko istodobno privlačenje i odbijanje',
    'Obrambeni mehanizmi nesvjesno smanjuju anksioznost i štite samopoštovanje',
    'Oni mijenjaju doživljaj situacije, a ne samu situaciju',
    'Povremeno su korisni, a pretjerani sprječavaju rješavanje problema',
  ],

  quickConcept:
    'Kad ne možemo dobiti što želimo, možemo riješiti problem ili promijeniti priču koju si o njemu pričamo. Lisica koja nije dohvatila grožđe pa kaže da je kiselo nije dobila grožđe, ali se osjeća bolje. To je obrambeni mehanizam: racionalizacija.',

  theory: [
    {
      heading: 'Vrste sukoba motiva',
      content: 'Sukob motiva ispituje se u svih 10 ispita od 2022. Izbroji ciljeve i pogledaj privlače li ili odbijaju.',
      table: {
        headers: ['Sukob', 'Situacija', 'Primjer'],
        rows: [
          ['Višestruko (dvostruko) privlačenje', 'dva privlačna cilja, moguć je samo jedan', 'dva koncerta iste večeri'],
          ['Višestruko (dvostruko) odbijanje', 'dva neprivlačna izbora', 'učiti cijelu noć ili dobiti jedinicu'],
          ['Istodobno privlačenje i odbijanje', 'jedan cilj ima dobru i lošu stranu', 'želi na skijanje, a boji se ozljede'],
          ['Višestruko istodobno privlačenje i odbijanje', 'dva cilja, svaki s dobrom i lošom stranom', 'posao u inozemstvu s visokom plaćom ili kod kuće s obitelji i manjom plaćom'],
        ],
      },
    },
    {
      heading: 'Obrambeni mehanizmi',
      content: 'Svaki nauči uz jedan kratak primjer. U odgovoru za 3 boda navedi i njihovu funkciju: smanjuju anksioznost i štite samopoštovanje.',
      table: {
        headers: ['Mehanizam', 'Objašnjenje', 'Primjer'],
        rows: [
          ['Racionalizacija', 'prihvatljiv razlog umjesto pravoga', '„Ionako nisam htio taj posao.”'],
          ['Projekcija', 'svoje osobine pripisujemo drugima', 'škrtac tvrdi da su svi škrti'],
          ['Negiranje', 'odbijanje priznavanja stvarnosti', 'pušač: „Meni to ne šteti.”'],
          ['Represija', 'potiskivanje neugodnoga u nesvjesno', 'ne sjeća se bolnoga događaja'],
          ['Regresija', 'povratak na ranije oblike ponašanja', 'odrastao čovjek plače i lupa nogama'],
          ['Reaktivna formacija', 'ponašanje suprotno pravom osjećaju', 'pretjerana ljubaznost prema suparnici'],
          ['Kompenzacija', 'nedostatak se nadoknađuje uspjehom drugdje', 'slab sportaš postaje odličan komentator'],
          ['Supstitucija', 'nedostižan cilj zamijeni se sličnim', 'umjesto psa udomi se kunić'],
          ['Fiksacija', 'uporno ustrajanje na neostvarivom cilju', 'godinama iskazuje ljubav osobi koja ga odbija'],
          ['Premještanje', 'emocija se iskaljuje na sigurnijoj meti', 'ljut na šefa, viče na brata'],
          ['Sublimacija', 'neprihvatljiv poriv u prihvatljivoj aktivnosti', 'agresivnost u boksu'],
          ['Intelektualizacija', 'hladna analiza umjesto osjećaja', 'o bolesti govori samo statistikom'],
        ],
      },
    },
    {
      heading: 'Reakcije na frustraciju',
      content:
        'Česta je reakcija agresija: izravna, prema izvoru frustracije, ili neizravna, primjerice ogovaranje, oštećivanje predmeta ili prebacivanje na drugu osobu. Drugi reagiraju povlačenjem. Konstruktivno je povećati napor, promijeniti put do cilja ili cilj zamijeniti ostvarivim. Frustracijska tolerancija je sposobnost podnošenja frustracije; razvija se postupnim suočavanjem s primjerenim teškoćama.',
      table: null,
    },
  ],

  maturaPattern:
    'I sukob motiva i obrambeni mehanizmi pojavljuju se u svih 10 ispita od 2022., najčešće uz lik iz filma, romana ili mita. Zadatak 42 na drugom roku 2026. tražio je funkciju obrambenih mehanizama, naziv i dio teksta.',

  taskPatterns: [
    {
      pattern: 'U kojem se sukobu motiva nalazi lik?',
      howToSolve: 'Koliko je ciljeva? Jedan sa „želi, ali se boji” → istodobno privlačenje i odbijanje. Dva dobra → višestruko privlačenje. Dva loša → višestruko odbijanje.',
    },
    {
      pattern: 'Imenuj obrambeni mehanizam',
      howToSolve: 'Smišlja razlog → racionalizacija. „Drugi su takvi” → projekcija. „To nije istina” → negiranje. Ponaša se djetinjasto → regresija. Uspijeva u nečem drugom → kompenzacija.',
    },
  ],

  shortcuts: [
    '🍇 Kiselo grožđe → racionalizacija',
    '🎥 Projektor baca svoju sliku na druge → projekcija',
    '👶 Regresija = povratak unatrag; represija = pritisak u nesvjesno',
    '🔀 Kompenzacija: drugo područje; supstitucija: sličan cilj',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Petra nije primljena u zbor. Kaže: „Bolje, probe su ionako predugačke.” Objasni funkciju obrambenih mehanizama, imenuj ovaj i navedi dokaz. (3 boda)',
      steps: ['Funkcija: smanjuju anksioznost i štite samopoštovanje mijenjajući doživljaj situacije.', 'Mehanizam: racionalizacija.', 'Dokaz: „Bolje, probe su ionako predugačke.”'],
      answer: 'racionalizacija, uz funkciju i citat',
    },
    {
      q: 'Odredi sukob motiva: a) Mia mora birati između pranja suđa i čišćenja kupaonice. b) Roko bi se cijepio za put, ali se boji igle.',
      steps: ['a) dva neprivlačna izbora → višestruko odbijanje', 'b) jedan cilj koji i privlači i odbija → istodobno privlačenje i odbijanje'],
      answer: 'a) višestruko odbijanje; b) istodobno privlačenje i odbijanje',
    },
  ],

  mistakes: [
    '❌ Represija i regresija zamijenjene — slične riječi, posve različiti mehanizmi',
    '❌ Sukob „želi, ali se boji” proglašen višestrukim — riječ je o jednom cilju',
    '❌ Tvrdnja da su obrambeni mehanizmi svjesna laž — nesvjesni su',
    '❌ „Obrambeni mehanizmi rješavaju problem” — mijenjaju samo doživljaj',
  ],

  quiz: [
    {
      q: 'Ivana može upisati samo jedan od dvaju studija koje jako želi. To je sukob:',
      opts: ['višestrukoga privlačenja', 'višestrukoga odbijanja', 'istodobnoga privlačenja i odbijanja', 'socijalnih uloga'],
      answer: 0,
      exp: 'Oba su cilja privlačna, a ostvariv je samo jedan.',
    },
    {
      q: 'Učenik koji stalno prepisuje tvrdi da „svi u razredu varaju”. Koji je to mehanizam?',
      opts: ['regresija', 'kompenzacija', 'projekcija', 'negiranje'],
      answer: 2,
      exp: 'Vlastito obilježje pripisuje drugima.',
    },
    {
      q: 'Nakon ozljede koja joj je prekinula plesnu karijeru, Sara je postala uspješna kostimografkinja. Koji je to mehanizam?',
      opts: ['fiksacija', 'represija', 'racionalizacija', 'kompenzacija'],
      answer: 3,
      exp: 'Nemogućnost u jednom području nadoknadila je uspjehom u drugom.',
    },
    {
      q: 'Planinari ne mogu nastaviti uspon zbog snježne oluje. Koja je to prepreka?',
      opts: ['unutarnja', 'vanjska – prirodna okolina', 'vanjska – socijalna okolina', 'sukob motiva'],
      answer: 1,
      exp: 'Sprječava ih događaj iz prirodne okoline.',
    },
  ],

  ultraSummary: [
    'Frustracija nastaje kad je put do cilja zapriječen.',
    'Prepreke su vanjske ili unutarnje.',
    'Četiri sukoba: ++, – –, + – i dvostruki + –.',
    'Obrambeni mehanizmi nesvjesno štite samopoštovanje.',
    'Mijenjaju doživljaj, a ne situaciju.',
  ],

  connections: [
    { topic: 'Teorijski pristupi ličnosti', why: 'Obrambene mehanizme opisala je psihoanaliza (S. i A. Freud)' },
    { topic: 'Stres i suočavanje sa stresom', why: 'Frustracija je čest izvor stresa' },
  ],
}

const stres = {
  slug: 'stres-i-suocavanje',
  title: 'Stres i suočavanje sa stresom',
  subtitle: 'Procjena, znakovi stresa, strategije i otpornost',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 4,
  katalog: ['B11', 'B12', 'B13'],

  mustKnow: [
    'Stres je skup reakcija na situaciju koju procjenjujemo zahtjevnijom od svojih mogućnosti',
    'Stresor je izvor stresa: svakodnevni, veliki životni ili traumatski',
    'Hipotalamus aktivira simpatički dio autonomnoga živčanog sustava i lučenje hormona stresa',
    'Znakovi stresa: tjelesni, emocionalni, kognitivni i bihevioralni (ponašajni)',
    'Strategije: usmjerene na problem, usmjerene na emocije, izbjegavanje i prihvaćanje',
    'Otpornost: sposobnost prilagodbe i uspješnoga funkcioniranja unatoč nepovoljnim okolnostima',
    'Naučena bespomoćnost (M. Seligman): uvjerenje da na situaciju ne možemo utjecati',
  ],

  quickConcept:
    'Isti ispit jednomu je izazov, a drugomu prijetnja. Razlika je u procjeni: koliko mi je ovo važno i mogu li se s tim nositi? Zato stres možemo smanjiti na dva mjesta: mijenjajući situaciju ili mijenjajući svoj odnos prema njoj.',

  theory: [
    {
      heading: 'Što se događa u tijelu',
      content:
        'Hipotalamus uključuje simpatički živčani sustav: srce ubrzava, zjenice se šire, probava usporava, a nadbubrežna žlijezda luči adrenalin i kortizol. Tijelo je spremno na borbu ili bijeg. Parasimpatički sustav kasnije ga smiruje. H. Selye opisao je opći adaptacijski sindrom u tri faze: alarm, otpor i iscrpljenost. Dugotrajan stres slabi imunitet i povećava rizik od bolesti.',
      table: null,
    },
    {
      heading: 'Znakovi stresa',
      content: 'Na drugom roku 2023. tražile su se tri vrste znakova s primjerima. Pazi na granicu između kognitivnih i emocionalnih.',
      table: {
        headers: ['Vrsta', 'Primjeri'],
        rows: [
          ['Tjelesni', 'glavobolja, umor, nesanica, napetost mišića'],
          ['Emocionalni', 'razdražljivost, tjeskoba, bezvoljnost'],
          ['Kognitivni', 'zaboravljivost, loša koncentracija, stalno premišljanje'],
          ['Bihevioralni', 'povlačenje, pušenje, prejedanje, izbjegavanje obveza'],
        ],
      },
    },
    {
      heading: 'Strategije suočavanja',
      content: 'Suočavanje usmjereno na problem najkorisnije je kad na situaciju možemo utjecati, a suočavanje usmjereno na emocije kad ne možemo. Izbjegavanje pomaže samo kratkoročno.',
      table: {
        headers: ['Strategija', 'Što osoba čini', 'Primjer: teška ocjena iz fizike'],
        rows: [
          ['Usmjerena na problem', 'mijenja izvor stresa', 'dogovori instrukcije i izradi plan'],
          ['Usmjerena na emocije', 'mijenja svoje osjećaje', 'razgovara s prijateljicom, trči, diše'],
          ['Izbjegavanje', 'odgađa i bježi', 'ne otvara e-Dnevnik, ne ide na sat'],
          ['Prihvaćanje', 'miri se ili nalazi novi smisao', '„To je jedna ocjena, naučila sam kako ne učiti.”'],
        ],
      },
    },
    {
      heading: 'Otpornost i naučena bespomoćnost',
      content:
        'Osoba koja je više puta doživjela da njezin trud ništa ne mijenja može prestati pokušavati i kad se okolnosti promijene. To je naučena bespomoćnost. Suprotno djeluju osjećaj kontrole, optimizam, podrška bliskih ljudi, tjelovježba i dobar san; oni jačaju otpornost.',
      table: null,
    },
  ],

  maturaPattern:
    'Zadatak 42 čak je tri puta tražio tri strategije suočavanja sa stresom s primjerom: na drugom roku 2022. te na prvim rokovima 2023. i 2026. Kratki odgovori tražili su vrstu znakova stresa, naučenu bespomoćnost i otpornost.',

  taskPatterns: [
    {
      pattern: 'Imenuj tri strategije i svaku objasni na primjeru',
      howToSolve: 'Koristi pune nazive: suočavanje usmjereno na problem, suočavanje usmjereno na emocije, izbjegavanje (ili prihvaćanje). Uz svaku napiši konkretan postupak osobe iz zadatka.',
    },
    {
      pattern: 'Kojoj vrsti pripada znak stresa?',
      howToSolve: 'U tijelu → tjelesni. Osjećaj → emocionalni. Misli i pamćenje → kognitivni. Ono što bi vidjela kamera → bihevioralni.',
    },
  ],

  shortcuts: [
    '🧠 TEKB: Tjelesni – Emocionalni – Kognitivni – Bihevioralni',
    '🏃 SIMpatički = SIrena, ubrzava; PARAsimpatički = PARkira, smiruje',
    '🛠 Mogu li to promijeniti? Da → na problem; ne → na emocije',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Niko je pozvan na razgovor za posao i jako je pod stresom. Predloži tri različite strategije suočavanja i primijeni ih. (3 boda)',
      steps: ['Usmjereno na problem: istraži tvrtku i uvježba odgovore s prijateljem.', 'Usmjereno na emocije: prije razgovora radi vježbe disanja i ode na trčanje.', 'Izbjegavanje: ne odgovara na poziv i odgađa termin.'],
      answer: 'problem, emocije i izbjegavanje (ili prihvaćanje), svaka s postupkom',
    },
    {
      q: 'Ela je triput pala na vozačkom ispitu. Iako je novi instruktor sjajan, više se ne prijavljuje: „Nema smisla, ja to ne mogu.” Imenuj pojavu i objasni je.',
      steps: ['Ponovljeni neuspjesi stvorili su uvjerenje da trud ne mijenja ishod.', 'Uvjerenje je prenijela i na povoljniju situaciju.', 'M. Seligman to naziva naučenom bespomoćnošću.'],
      answer: 'naučena bespomoćnost',
    },
  ],

  mistakes: [
    '❌ Nesanica svrstana u kognitivne znakove — tjelesni je znak',
    '❌ Razgovor s prijateljem uvijek proglašen usmjerenim na emocije — ako dogovarate rješenje, usmjeren je na problem',
    '❌ Stres izjednačen sa stresorom — stresor je uzrok, stres reakcija',
    '❌ Navedene dvije inačice iste strategije umjesto triju različitih',
  ],

  quiz: [
    {
      q: 'Filip pred nastup ne može prestati zamišljati pogreške. Koji je to znak stresa?',
      opts: ['tjelesni', 'emocionalni', 'kognitivni', 'bihevioralni'],
      answer: 2,
      exp: 'Neprekidno premišljanje odvija se u mislima.',
    },
    {
      q: 'Koja je strategija usmjerena na problem?',
      opts: ['gledanje serije da zaboraviš na ispit', 'traženje produljenja roka od profesora', 'plakanje na ramenu prijateljice', 'uvjeravanje da ocjene nisu važne'],
      answer: 1,
      exp: 'Djeluje na sam izvor stresa.',
    },
    {
      q: 'Koja struktura mozga u stresnoj situaciji aktivira simpatički živčani sustav?',
      opts: ['hipotalamus', 'mali mozak', 'hipokampus', 'talamus'],
      answer: 0,
      exp: 'Hipotalamus upravlja autonomnim živčanim sustavom i lučenjem hormona.',
    },
    {
      q: 'Potres koji je srušio obiteljsku kuću pripada:',
      opts: ['svakodnevnim stresorima', 'unutarnjim preprekama', 'kvazipotrebama', 'traumatskim stresorima'],
      answer: 3,
      exp: 'Izvanredan je, ugrožava život i nadilazi uobičajeno iskustvo.',
    },
  ],

  ultraSummary: [
    'Stres ovisi o procjeni situacije i vlastitih mogućnosti.',
    'Hipotalamus → simpatikus → borba ili bijeg.',
    'Znakovi: tjelesni, emocionalni, kognitivni, bihevioralni.',
    'Suočavanje: na problem, na emocije, izbjegavanje, prihvaćanje.',
    'Otpornost se razvija; bespomoćnost se nauči.',
  ],

  connections: [
    { topic: 'Emocije', why: 'Ista procjena i ista aktivacija tijela stoje iza straha i stresa' },
    { topic: 'Liječenje i očuvanje mentalnoga zdravlja', why: 'Zdravo suočavanje sa stresom zaštitni je čimbenik' },
  ],
}

export const module04EmocijeMotivacijaStres = {
  slug: 'emocije-motivacija-stres',
  title: 'Emocije, motivacija i stres',
  subtitle: 'Afektivni i konativni procesi: od procjene do suočavanja',
  icon: '💗',
  color: '#f472b6',
  colorDim: 'rgba(244,114,182,.08)',
  order: 4,
  chapters: [emocije, motivacija, frustracijaIObrane, stres],
}
