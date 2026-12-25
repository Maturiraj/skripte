// Modul 08: Razvoj pojedinca (katalog 2026./2027., područje B — individualne razlike)

const nasljedeIPiaget = {
  slug: 'kognitivni-razvoj',
  title: 'Nasljeđe, okolina i kognitivni razvoj',
  subtitle: 'Sazrijevanje, Piagetove faze i dječja igra',
  duration: '22 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 1,
  katalog: ['B24', 'B25', 'B26'],

  mustKnow: [
    'Razvoj ovisi o međudjelovanju nasljeđa, okoline i vlastite aktivnosti',
    'Sazrijevanje je biološki proces koji određuje kada je dijete spremno za neku vještinu',
    'Piagetove faze: senzomotorna, predoperacijska, konkretnih operacija i formalnih operacija',
    'Stalnost objekta usvaja se u senzomotornoj fazi (dojenačka dob)',
    'Predoperacijska faza: egocentrizam, animizam, artificijelizam',
    'Konkretne operacije: konzervacija i razvrstavanje; formalne: apstraktno i hipotetičko mišljenje',
    'Igre: ovladavanja (vježbanja) → simbolička → prema pravilima',
  ],

  quickConcept:
    'Dijete nije mali odrasli koji zna manje činjenica, nego drugačije misli. Petogodišnjak je uvjeren da u visokoj čaši ima više soka, ma koliko mu puta pretočio isti sok. Oko sedme godine to mu odjednom postane smiješno jer je dobilo novi način mišljenja.',

  theory: [
    {
      heading: 'Piagetove faze kognitivnoga razvoja',
      content: 'Dobne su granice okvirne, ali je redoslijed uvijek isti.',
      table: {
        headers: ['Faza', 'Dob', 'Postignuća i ograničenja', 'Tipična igra'],
        rows: [
          ['Senzomotorna', '0 – 2', 'upoznaje svijet osjetilima i pokretom; stalnost objekta', 'igra ovladavanja: zvečka, toranj od kocaka'],
          ['Predoperacijska', '2 – 7', 'govor i simboli; egocentrizam, animizam, artificijelizam; nema konzervacije', 'simbolička: štap je konj'],
          ['Konkretnih operacija', '7 – 11/12', 'konzervacija, razvrstavanje po više obilježja; konkretni sadržaji', 'prema pravilima: graničar'],
          ['Formalnih operacija', 'od 11/12', 'apstraktno mišljenje, zaključivanje iz pretpostavki', 'složene strateške igre'],
        ],
      },
    },
    {
      heading: 'Obilježja dječjega mišljenja',
      content: 'Tri se pojma lako zamijene, a ispituju se gotovo svake godine.',
      table: {
        headers: ['Obilježje', 'Objašnjenje', 'Primjer'],
        rows: [
          ['Animizam', 'neživo ima osjećaje i namjere', '„Medo je tužan jer je sam.”'],
          ['Artificijelizam', 'prirodu su stvorili ljudi', '„Netko je iskopao more.”'],
          ['Egocentrizam', 'nemogućnost zauzimanja tuđega gledišta', 'kima glavom u telefon'],
          ['Konkretnost', 'doslovno shvaćanje riječi', '„Gdje se Sunce kupa kad zađe?”'],
          ['Konzervacija', 'količina ostaje ista kad se promijeni oblik', 'spljoštena kuglica plastelina i dalje je jednaka'],
        ],
      },
    },
    {
      heading: 'Nasljeđe, okolina i sazrijevanje',
      content:
        'Okolina ne može preskočiti sazrijevanje: dojenče od šest mjeseci neće prohodati ma koliko ga vježbali. S druge strane, bez poticaja se ni zrele sposobnosti neće razviti, što pokazuju djeca koja su odrasla bez ljudskoga govora. Razdoblja u kojima je utjecaj poticaja posebno velik zovu se kritična ili osjetljiva razdoblja. Blizanci su dragocjeni za istraživanje jer jednojajčani dijele gotovo sve gene.',
      table: null,
    },
  ],

  maturaPattern:
    'Piaget ili njegove faze pojavljuju se u 8 od 10 ispita od 2022. Uobičajena su pitanja o fazi prema dječjoj izjavi, razlikovanju animizma i artificijelizma te vrsti igre. Kratki je odgovor tražio i pojam sazrijevanja.',

  taskPatterns: [
    {
      pattern: 'U kojoj je fazi dijete?',
      howToSolve: 'Traži skriveno → senzomotorna. „Igračka je tužna” ili pretvaranje → predoperacijska. Shvaća da je količina ista → konkretne operacije. Rješava „što bi bilo kad bi” → formalne operacije.',
    },
    {
      pattern: 'Imenuj vrstu igre',
      howToSolve: 'Ponavlja radnju radi vještine → ovladavanje. Pretvara se → simbolička. Dogovorena pravila i pobjednik → prema pravilima.',
    },
  ],

  shortcuts: [
    '🪜 SPKF: Senzomotorna – Predoperacijska – Konkretna – Formalna',
    '🧸 ANIMizam = ANIMirani film: stvari su žive',
    '🏗 ARTIFICIJelizam = artificijelno, ljudskom rukom napravljeno',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Imenuj obilježje mišljenja: a) „Kamenčić me je zločesto ubo.” b) „Snijeg su ljudi bacili iz aviona.” c) Dijete pokriva oči i misli da ga ti ne vidiš.',
      steps: ['a) kamenu pripisuje namjeru → animizam', 'b) prirodnu pojavu pripisuje ljudima → artificijelizam', 'c) misli da drugi vide isto što i ono → egocentrizam'],
      answer: 'a) animizam, b) artificijelizam, c) egocentrizam',
    },
    {
      q: 'Djeci od 5 i 9 godina pokažeš dva jednaka reda žetona pa jedan red razmakneš. Što će odgovoriti na pitanje gdje ih je više i zašto?',
      steps: ['Petogodišnjak: u duljem redu; vodi se izgledom jer nema konzervacije (predoperacijska faza).', 'Devetogodišnjak: jednako je, jer ništa nije dodano ni oduzeto (faza konkretnih operacija).'],
      answer: 'mlađe se vara, starije razumije konzervaciju broja',
    },
  ],

  mistakes: [
    '❌ Egocentrizam poistovjećen sa sebičnošću — dijete ne može, a ne „ne želi” vidjeti tuđe gledište',
    '❌ Animizam i artificijelizam zamijenjeni',
    '❌ Stalnost objekta smještena u predoperacijsku fazu',
    '❌ Društvene igre s kockicama nazvane simboličkima — imaju pravila',
  ],

  quiz: [
    {
      q: 'Učenik rješava: „Da ljudi imaju tri ruke, kako bi izgledale rukavice?” Koja faza to omogućuje?',
      opts: ['formalnih operacija', 'konkretnih operacija', 'predoperacijska', 'senzomotorna'],
      answer: 0,
      exp: 'Zaključuje iz pretpostavke koja nije stvarna.',
    },
    {
      q: 'Dijete iz kutije radi svemirski brod i „leti”. Koja je to igra?',
      opts: ['ovladavanja', 'prema pravilima', 'senzorna', 'simbolička'],
      answer: 3,
      exp: 'Kutija predstavlja nešto drugo.',
    },
    {
      q: 'Dojenče počinje tražiti zvečku skrivenu pod dekom. Što je usvojilo?',
      opts: ['konzervaciju', 'stalnost objekta', 'animizam', 'razvrstavanje'],
      answer: 1,
      exp: 'Zna da predmet postoji i kad ga ne vidi.',
    },
    {
      q: 'Većina zdrave djece prohoda oko prve godine bez obzira na kulturu. To najviše pokazuje ulogu:',
      opts: ['socijalnoga učenja', 'potkrepljenja', 'sazrijevanja', 'uvida'],
      answer: 2,
      exp: 'Riječ je o biološki određenom rasporedu razvoja.',
    },
  ],

  ultraSummary: [
    'Razvoj = nasljeđe + okolina + vlastita aktivnost.',
    'Senzomotorna → predoperacijska → konkretne → formalne operacije.',
    'Animizam: neživo je živo; artificijelizam: ljudi stvaraju prirodu.',
    'Konzervacija dolazi u fazi konkretnih operacija.',
    'Igra: ovladavanje, simbolička, prema pravilima.',
  ],

  connections: [
    { topic: 'Pojam o sebi i razvoj kroz život', why: 'Formalne operacije omogućuju adolescentsko razmišljanje o sebi' },
    { topic: 'Pojam i mjerenje inteligencije', why: 'Isti dokazi s blizancima objašnjavaju razlike u inteligenciji' },
  ],
}

const pojamOSebi = {
  slug: 'pojam-o-sebi-i-razvoj',
  title: 'Pojam o sebi i razvoj kroz život',
  subtitle: 'Privrženost, adolescencija, odraslost i starost',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'visoka',
  order: 2,
  katalog: ['B25', 'B27'],

  mustKnow: [
    'Privrženost je snažna emocionalna veza djeteta i skrbnika (J. Bowlby, M. Ainsworth)',
    'Pojam o sebi: skup znanja, uvjerenja i vrednovanja o sebi',
    'Sastavnice: slika o sebi (tko sam) i samopoštovanje (koliko vrijedim); razlikuju se stvarno i idealno ja',
    'Adolescentski egocentrizam: izmišljena publika, osobni mit i iluzija neranjivosti',
    'Mladenački idealizam: kritičnost prema svijetu i vjera da se sve može promijeniti',
    'Glavni je zadatak adolescencije izgradnja identiteta (E. Erikson)',
    'U starosti slabe brzina i radno pamćenje, a znanje i mudrost mogu ostati očuvani',
  ],

  quickConcept:
    'Odgovor na pitanje „tko sam ja?” mijenja se cijeli život. Dijete kaže „imam crveni bicikl”, a adolescent „ne znam jesam li ista osoba s roditeljima i s prijateljima”. Pojam o sebi gradimo iz iskustva, usporedbe s drugima i načina na koji nas važni ljudi gledaju.',

  theory: [
    {
      heading: 'Privrženost',
      content:
        'H. Harlow pokazao je da se mladunci majmuna u strahu privijaju uz mekanu „majku”, a ne uz žičanu koja daje mlijeko: bliskost nije samo hranjenje. M. Ainsworth opisala je sigurnu, izbjegavajuću i ambivalentnu privrženost. Sigurno privrženo dijete slobodno istražuje i utješi se kad se roditelj vrati. Rana iskustva utječu na očekivanja u kasnijim odnosima, ali ih ne određuju zauvijek.',
      table: null,
    },
    {
      heading: 'Kako se razvija pojam o sebi',
      content: 'Dijete se oko druge godine prepoznaje u zrcalu. S dobi opis postaje složeniji, a u adolescenciji i najosjetljiviji na tuđe mišljenje.',
      table: {
        headers: ['Razdoblje', 'Tipičan opis sebe', 'Socioemocionalni razvoj'],
        rows: [
          ['Rano djetinjstvo', '„Imam psa, trčim brzo.”', 'osamostaljivanje, igra s vršnjacima'],
          ['Školska dob', '„Bolja sam u matematici od Ane.”', 'uspoređivanje, osjećaj kompetentnosti'],
          ['Adolescencija', '„Drugačiji sam s različitim ljudima.”', 'identitet, važnost vršnjaka, odvajanje od roditelja'],
          ['Odrasla dob', '„Pouzdana sam partnerica i liječnica.”', 'bliske veze, posao, briga za druge'],
          ['Starost', '„Ponosan sam na svoj život.”', 'osvrt na život, prilagodba gubitcima'],
        ],
      },
    },
    {
      heading: 'Mišljenje adolescenata',
      content: 'Zadatak 43 na prvim rokovima 2024. i 2026. tražio je po tri obilježja s primjerima. Ovo su četiri najvažnija.',
      table: {
        headers: ['Obilježje', 'Misao', 'Posljedica'],
        rows: [
          ['Izmišljena publika', '„Svi gledaju moj prištić.”', 'pretjerana briga o izgledu'],
          ['Osobni mit (bajka o sebi)', '„Nitko nije ovako volio.”', 'osjećaj da ga nitko ne razumije'],
          ['Iluzija neranjivosti', '„Meni se to ne može dogoditi.”', 'rizična vožnja, eksperimentiranje'],
          ['Mladenački idealizam', '„Mi ćemo ukloniti nepravdu.”', 'kritičnost prema odraslima'],
        ],
      },
    },
    {
      heading: 'Samopoštovanje',
      content:
        'Samopoštovanje je vrednovanje sebe, a samoefikasnost uvjerenje o uspjehu u određenom zadatku. Zdravo samopoštovanje ne znači misliti da si najbolji, nego prihvaćati i svoje slabosti. Grade ga realni ciljevi, prihvaćanje bliskih ljudi i iskustvo uspjeha, a ruši stalno uspoređivanje s uljepšanim slikama na mrežama.',
      table: null,
    },
  ],

  maturaPattern:
    'Adolescentski egocentrizam spominje se u 5 od 10 ispita od 2022., dva puta kao zadatak za 3 boda. Kratki odgovori tražili su osobni mit i samopoštovanje, a pitanja višestrukoga izbora privrženost i promjene u starosti.',

  taskPatterns: [
    {
      pattern: 'Imenuj obilježje mišljenja adolescenta',
      howToSolve: 'Boji se tuđih pogleda → izmišljena publika. Misli da je jedinstven u osjećajima → osobni mit. Vjeruje da mu se ništa neće dogoditi → iluzija neranjivosti.',
    },
    {
      pattern: 'Što opada, a što ostaje u starosti?',
      howToSolve: 'Opadaju brzina, radno pamćenje i fluidna inteligencija. Ostaju znanje, rječnik i iskustvo, a mudrost može rasti.',
    },
  ],

  shortcuts: [
    '👀 Publika = svi me gledaju; mit = nitko me ne razumije; neranjivost = meni se ne može dogoditi',
    '🪞 Slika o sebi opisuje, samopoštovanje ocjenjuje',
    '🧸 Harlow: mekana majka pobjeđuje mlijeko',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Navedi tri obilježja adolescentskoga egocentrizma i svako potkrijepi vlastitim primjerom. (3 boda)',
      steps: ['Izmišljena publika: Lara ne ide na trening jer misli da će svi gledati njezine nove aparatiće za zube.', 'Osobni mit: Jan je uvjeren da nitko nikada nije bio tako razočaran kao on.', 'Iluzija neranjivosti: Bruno vozi romobil bez kacige jer „zna voziti i neće pasti”.'],
      answer: 'izmišljena publika, osobni mit, iluzija neranjivosti, svako s primjerom',
    },
    {
      q: 'Objasni razliku između pojma o sebi, samopoštovanja i samoefikasnosti na primjeru plesačice.',
      steps: ['Pojam o sebi: „Plesačica sam, uporna i tiha.”', 'Samopoštovanje: „Vrijedim i kad mi nastup ne uspije.”', 'Samoefikasnost: „Mogu naučiti ovu koreografiju do petka.”'],
      answer: 'opis sebe; vrednovanje sebe; uvjerenje o uspjehu u zadatku',
    },
  ],

  mistakes: [
    '❌ Adolescentski egocentrizam izjednačen s Piagetovim iz predoperacijske faze — mladi razumiju tuđe gledište, ali precjenjuju zanimanje drugih za sebe',
    '❌ Osobni mit i izmišljena publika zamijenjeni',
    '❌ Privrženost svedena na zadovoljenje gladi',
    '❌ „Starost znači opće propadanje” — mnoge su sposobnosti dobro očuvane',
  ],

  quiz: [
    {
      q: 'Luka ne želi u školu s novom frizurom jer će „cijela škola pričati samo o tome”. Koje je to obilježje?',
      opts: ['osobni mit', 'mladenački idealizam', 'izmišljena publika', 'iluzija neranjivosti'],
      answer: 2,
      exp: 'Precjenjuje pažnju koju mu drugi posvećuju.',
    },
    {
      q: 'Uvjerenje o vlastitoj vrijednosti naziva se:',
      opts: ['samopoštovanje', 'samoefikasnost', 'samoregulacija', 'socijalna uloga'],
      answer: 0,
      exp: 'Samopoštovanje je vrednujuća sastavnica pojma o sebi.',
    },
    {
      q: 'Dijete se uznemiri kad majka ode, a po njezinu povratku brzo se smiri i nastavi igrati. Koja je to privrženost?',
      opts: ['izbjegavajuća', 'sigurna', 'ambivalentna', 'ravnodušna'],
      answer: 1,
      exp: 'Majka mu je sigurna baza za istraživanje.',
    },
    {
      q: 'Što je u zdrave osamdesetogodišnjakinje najbolje očuvano?',
      opts: ['brzina reagiranja', 'kapacitet radnoga pamćenja', 'fluidna inteligencija', 'poznavanje značenja riječi'],
      answer: 3,
      exp: 'Rječnik pripada kristaliziranoj inteligenciji.',
    },
  ],

  ultraSummary: [
    'Sigurna privrženost potiče istraživanje i povjerenje.',
    'Pojam o sebi = slika o sebi + samopoštovanje.',
    'Adolescent: izmišljena publika, osobni mit, neranjivost, idealizam.',
    'Zadatak adolescencije je identitet.',
    'Starost: sporija obrada, ali očuvano znanje.',
  ],

  connections: [
    { topic: 'Nasljeđe, okolina i kognitivni razvoj', why: 'Kognitivni razvoj omogućuje složeniji pojam o sebi' },
    { topic: 'Stilovi roditeljstva', why: 'Toplina i granice oblikuju samopoštovanje djeteta' },
    { topic: 'Teorijski pristupi ličnosti', why: 'Rogers govori o skladu stvarnoga i idealnoga ja' },
  ],
}

const stiloviRoditeljstva = {
  slug: 'stilovi-roditeljstva',
  title: 'Stilovi roditeljstva',
  subtitle: 'Toplina, kontrola i teorije učenja u odgoju',
  duration: '15 min',
  difficulty: 'lako',
  maturaRelevance: 'ključna',
  order: 3,
  katalog: ['B28'],

  mustKnow: [
    'Dvije dimenzije: emocionalna toplina i kontrola (nadzor)',
    'Autoritativni: visoka toplina, visoka kontrola — najpovoljniji ishodi',
    'Autoritarni: niska toplina, visoka kontrola',
    'Popuštajući (permisivni): visoka toplina, niska kontrola',
    'Ravnodušni (zanemarujući): niska toplina, niska kontrola — najnepovoljniji ishodi',
    'Odgojni se postupci mogu objasniti potkrepljenjem, kaznom i učenjem po modelu',
  ],

  quickConcept:
    'Zamisli dvije ručice: koliko topline pokazujem i koliko granica postavljam. Najbolje djeluje kad su obje podignute, dakle „volim te i zato imamo pravila”. Kad je podignuta samo jedna ili nijedna, djetetu nedostaje ili sigurnost ili smjer.',

  theory: [
    {
      heading: 'Četiri stila',
      content: 'Ova se tablica tražila i kao zadatak: na drugom roku 2023. trebalo je stilove upisati prema dimenzijama topline i kontrole.',
      table: {
        headers: ['Stil', 'Toplina', 'Kontrola', 'Tipična rečenica', 'Djeca su često'],
        rows: [
          ['Autoritativni', 'visoka', 'visoka', '„Razumijem da si ljut, ali dogovor vrijedi.”', 'samostalna, samopouzdana, odgovorna'],
          ['Autoritarni', 'niska', 'visoka', '„Zato što ja tako kažem!”', 'poslušna, ali nesigurna ili buntovna'],
          ['Popuštajući', 'visoka', 'niska', '„Dobro, kupit ću ti, samo nemoj plakati.”', 'impulzivna, teško podnose frustraciju'],
          ['Ravnodušni', 'niska', 'niska', '„Snađi se, ne gnjavi me.”', 'niskoga samopoštovanja, sklona rizičnom ponašanju'],
        ],
      },
    },
    {
      heading: 'Teorije učenja u odgoju',
      content:
        'Pozitivno potkrepljenje: pohvala za pospremljenu sobu povećava vjerojatnost pospremanja. Popuštanje pred plačem također je potkrepljenje, ali nepoželjnoga ponašanja. Kazna nakratko zaustavlja ponašanje, no ne uči novome i može izazvati strah. Učenje po modelu: dijete čiji roditelji viču naučit će vikati, bez obzira na to što mu govore. Najučinkovitije je dosljedno potkrepljivati poželjno, dati objašnjenje i vlastitim ponašanjem biti uzor.',
      table: null,
    },
    {
      heading: 'Oprez pri zaključivanju',
      content:
        'Istraživanja stilova uglavnom su korelacijska. Odgoj djeluje na dijete, ali i temperament djeteta djeluje na roditelja. Isti roditelj može mijenjati stil ovisno o situaciji, a na dijete utječu i vršnjaci, škola i kultura.',
      table: null,
    },
  ],

  maturaPattern:
    'Tema se pojavljuje u 7 od 10 ispita od 2022., a tri je puta bila zadatak 43 za 3 boda: na prvom roku 2022. te na drugim rokovima 2023. i 2025. Traže se naziv stila, položaj na dimenzijama te opis kako bi roditelj ili dijete reagirali u zadanoj situaciji.',

  taskPatterns: [
    {
      pattern: 'Opiši reakciju roditelja određenoga stila',
      howToSolve: 'Provjeri obje dimenzije. Autoritativni: sasluša i pokaže brigu, ali provede posljedicu. Autoritarni: kazna bez razgovora. Popuštajući: razumijevanje bez granica. Ravnodušni: bez reakcije.',
    },
    {
      pattern: 'Imenuj stil prema izjavi',
      howToSolve: 'Naredba bez objašnjenja → autoritarni. Ispunjavanje svake želje → popuštajući. Nezainteresiranost → ravnodušni. Pravilo s objašnjenjem → autoritativni.',
    },
  ],

  shortcuts: [
    '🔤 AutoritaRNi = naRedbe Nema rasprave; autoritaTIVni = kooperaTIVni',
    '🎚 ++ autoritativni, –+ autoritarni, +– popuštajući, – – ravnodušni (toplina, kontrola)',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Tara se vratila sat vremena nakon dogovora. Opiši reakciju autoritarnoga, popuštajućega i autoritativnoga roditelja. (3 boda)',
      steps: ['Autoritarni: viče i zabrani izlaske mjesec dana, ne pita što se dogodilo.', 'Popuštajući: zagrli je i kaže da nije važno, bez ikakve posljedice.', 'Autoritativni: kaže da se zabrinuo, sasluša razlog i podsjeti na dogovorenu posljedicu.'],
      answer: 'kazna bez razgovora; razumijevanje bez granica; razgovor uz posljedicu',
    },
    {
      q: 'Otac svaki put kad kći odbije ručak naruči pizzu. Objasni što se događa prema teoriji operantnoga uvjetovanja i predloži bolji postupak.',
      steps: ['Pizza je pozitivno potkrepljenje odbijanja ručka, pa će se odbijanje ponavljati.', 'Bolje: ne nuditi zamjenu, a pohvaliti kušanje novoga jela.', 'Otac i sam treba jesti isti ručak jer je model.'],
      answer: 'potkrepljuje odbijanje; treba potkrepljivati poželjno ponašanje',
    },
  ],

  mistakes: [
    '❌ Autoritarni i autoritativni zamijenjeni — najčešća pogreška u ovoj temi',
    '❌ Popuštajući i ravnodušni izjednačeni — popuštajući roditelji pokazuju toplinu',
    '❌ „Autoritativni ne kažnjavaju” — postavljaju granice i posljedice, ali ih objašnjavaju',
    '❌ Navedena samo jedna dimenzija kad se traže obje',
  ],

  quiz: [
    {
      q: 'Majka pita sina zašto je dobio ukor, sasluša ga i dogovori kako će popraviti štetu. Koji je to stil?',
      opts: ['autoritarni', 'popuštajući', 'ravnodušni', 'autoritativni'],
      answer: 3,
      exp: 'Spaja toplinu i jasne zahtjeve.',
    },
    {
      q: 'Koja kombinacija opisuje popuštajući stil?',
      opts: ['niska toplina, visoka kontrola', 'visoka toplina, niska kontrola', 'niska toplina, niska kontrola', 'visoka toplina, visoka kontrola'],
      answer: 1,
      exp: 'Mnogo topline, malo granica.',
    },
    {
      q: 'Dijete autoritarnih roditelja najvjerojatnije će:',
      opts: ['slušati iz straha od kazne', 'otvoreno pregovarati o pravilima', 'dobivati sve što poželi', 'samo donositi sve odluke'],
      answer: 0,
      exp: 'Pravila se nameću bez objašnjenja i uz prijetnju kaznom.',
    },
    {
      q: 'Roditelj koji traži da dijete ne psuje, a sam psuje, zaboravlja na:',
      opts: ['klasično uvjetovanje', 'latentno učenje', 'učenje po modelu', 'učenje uvidom'],
      answer: 2,
      exp: 'Dijete oponaša ono što vidi.',
    },
  ],

  ultraSummary: [
    'Dimenzije: toplina i kontrola.',
    'Autoritativni ++, autoritarni – +, popuštajući + –, ravnodušni – –.',
    'Autoritativni stil povezan je s najboljim ishodima.',
    'Popuštanje pred plačem potkrepljuje plač.',
    'Roditelj je model, htio to ili ne.',
  ],

  connections: [
    { topic: 'Operantno uvjetovanje, promatranje i uvid', why: 'Potkrepljenja, kazne i modeli objašnjavaju odgojne postupke' },
    { topic: 'Pojam o sebi i razvoj kroz život', why: 'Odgoj utječe na samopoštovanje i privrženost' },
  ],
}

export const module08Razvoj = {
  slug: 'razvoj-pojedinca',
  title: 'Razvoj pojedinca',
  subtitle: 'Piagetove faze, pojam o sebi, adolescencija i stilovi roditeljstva',
  icon: '🌱',
  color: '#2dd4bf',
  colorDim: 'rgba(45,212,191,.08)',
  order: 8,
  chapters: [nasljedeIPiaget, pojamOSebi, stiloviRoditeljstva],
}
