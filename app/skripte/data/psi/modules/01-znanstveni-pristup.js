// Modul 01: Znanstveno-istraživački pristup (katalog 2026./2027., područje A)

const predmetPsihologije = {
  slug: 'predmet-psihologije',
  title: 'Predmet, ciljevi i grane psihologije',
  subtitle: 'Što psihologija proučava, kako se razvila i čime se bave psiholozi',
  duration: '20 min',
  difficulty: 'lako',
  maturaRelevance: 'ključna',
  order: 1,
  katalog: ['A1', 'A2', 'A3'],

  mustKnow: [
    'Psihologija je znanost o psihičkim procesima i ponašanju te njihovoj biološkoj osnovi',
    'Psihički procesi: kognitivni (percepcija, pamćenje, mišljenje), emocionalni/afektivni i motivacijski/konativni',
    'Na ponašanje utječu fizikalni, biološki (fiziološki), socijalni i psihološki čimbenici',
    'Četiri cilja: opis, objašnjenje, predviđanje i utjecanje na ponašanje',
    'Wilhelm Wundt osnovao je prvi psihologijski laboratorij u Leipzigu 1879. — početak znanstvenoga razdoblja',
    'Teorijske grane traže spoznaje, primijenjene rješavaju praktične probleme',
  ],

  quickConcept:
    'Svi ponekad nagađamo zašto se ljudi ponašaju kako se ponašaju. Psihologija se od toga razlikuje po postupku: pretpostavku provjerava sustavno, u unaprijed definiranim uvjetima, i prihvaća rezultat i kad joj ne odgovara. Zato tvrdnja „svi to znaju” u psihologiji nije dokaz.',

  theory: [
    {
      heading: 'Čimbenici koji utječu na ponašanje',
      content:
        'Isto ponašanje može imati različite uzroke, a na maturi se traži da prepoznaš skupinu kojoj uzrok pripada. Gledaj odakle djelovanje dolazi: iz okoline kao fizikalni podražaj, iz tijela, od drugih ljudi ili iz iskustva i očekivanja same osobe.',
      table: {
        headers: ['Čimbenik', 'Što obuhvaća', 'Primjer'],
        rows: [
          ['Fizikalni', 'svjetlo, buka, temperatura', 'zbog vrućine u učionici opada koncentracija'],
          ['Biološki / fiziološki', 'glad, umor, bolest, hormoni, geni', 'neispavan vozač sporije reagira'],
          ['Socijalni / sociokulturni', 'drugi ljudi, norme, kultura', 'tenisačica igra bolje pred navijačima'],
          ['Psihološki', 'očekivanja, emocije, stavovi, iskustvo', 'zabrinuta osoba svaki zvuk doživljava kao prijetnju'],
        ],
      },
    },
    {
      heading: 'Ciljevi psihologije',
      content:
        'Opis govori što se događa, objašnjenje zašto se događa, predviđanje što će se vjerojatno dogoditi, a utjecanje kako ponašanje promijeniti. Uzročno objašnjenje može dati samo eksperiment; opis i predviđanje mogu i druge metode.',
      table: {
        headers: ['Cilj', 'Prepoznaj po', 'Primjer'],
        rows: [
          ['Opis', 'podatci o tome što jest', '60 % učenika uči navečer'],
          ['Objašnjenje', 'uzrok: „zbog”, „jer”', 'kasno učenje smanjuje san pa slabi pamćenje'],
          ['Predviđanje', 'buduće vrijeme, „vjerojatno će”', 'učenici koji spavaju dulje imat će bolji rezultat'],
          ['Utjecanje', 'preporuka, program, mjera', 'škola uvodi radionicu o navikama spavanja'],
        ],
      },
    },
    {
      heading: 'Od neznanstvenoga do znanstvenoga pristupa',
      content:
        'O duši i ponašanju pisalo se i prije znanosti: Hipokrat je temperamente tumačio tjelesnim sokovima, a naziv psihologija nalazimo već u naslovu jednoga djela Marka Marulića. Znanstveno razdoblje počinje Wundtovim laboratorijem. Znanstveni pristup je sustavan, kontroliran, objektivan i kritičan, a drugi istraživači mogu ga ponoviti i provjeriti. Neznanstveni se oslanja na slučajna opažanja, pojedinačne primjere i autoritet.',
      table: {
        headers: ['Pravac', 'Predstavnici', 'Ključna misao'],
        rows: [
          ['Strukturalizam', 'W. Wundt, E. Titchener', 'rastaviti svijest na osnovne elemente'],
          ['Funkcionalizam', 'W. James', 'čemu psihički procesi služe'],
          ['Geštaltizam', 'M. Wertheimer, W. Köhler, K. Koffka', 'cjelina je više od zbroja dijelova'],
          ['Psihoanaliza', 'S. Freud', 'ponašanje pokreću nesvjesni sadržaji'],
          ['Biheviorizam', 'J. Watson, B. F. Skinner', 'proučava se samo opažljivo ponašanje'],
          ['Humanistička psihologija', 'A. Maslow, C. Rogers', 'čovjek teži ostvarenju svojih potencijala'],
          ['Kognitivna psihologija', 'U. Neisser, G. Miller', 'kako primamo i obrađujemo informacije'],
        ],
      },
    },
    {
      heading: 'Grane psihologije',
      content:
        'Istu pojavu različite grane istražuju različitim pitanjem. Kad zadatak traži granu, pitaj se tko su sudionici i što se o njima želi znati.',
      table: {
        headers: ['Grana', 'Vrsta', 'Pitanje o glazbi'],
        rows: [
          ['Biološka', 'teorijska', 'Koja su područja mozga aktivna dok slušamo glazbu?'],
          ['Kognitivna', 'teorijska', 'Ometa li glazba s tekstom pamćenje pročitanoga?'],
          ['Razvojna', 'teorijska', 'Kako se s dobi mijenja glazbeni ukus?'],
          ['Socijalna', 'teorijska', 'Biramo li glazbu kakvu slušaju prijatelji?'],
          ['Psihologija ličnosti', 'teorijska', 'Slušaju li ekstravertirani ljudi drugačiju glazbu?'],
          ['Klinička', 'primijenjena', 'Smanjuje li glazboterapija simptome depresije?'],
          ['Školska', 'primijenjena', 'Pomaže li pjesma u učenju stranoga jezika?'],
          ['Organizacijska', 'primijenjena', 'Povećava li glazba radnu učinkovitost?'],
        ],
      },
    },
  ],

  maturaPattern:
    'Područje A nosi 8 od 54 boda. Prvi zadatci u ispitu redovito traže prepoznavanje čimbenika, cilja ili grane na kratkom primjeru. Zadatak 40 (3 boda) u obama ljetnim rokovima 2022. i 2026. tražio je tri grane i istraživački problem za svaku od njih, a 2025. (drugi rok) obilježja znanstvenoga pristupa.',

  taskPatterns: [
    {
      pattern: 'Zadana je pojava, a traže se tri grane i istraživački problem za svaku',
      howToSolve: 'Odaberi tri jasno različite grane (npr. biološku, razvojnu, organizacijsku). Za svaku napiši pitanje s upitnikom u kojem se vide i pojava iz zadatka i predmet te grane.',
    },
    {
      pattern: 'Koji se cilj psihologije ostvaruje u primjeru?',
      howToSolve: 'Traži signal: samo podatci → opis; uzrok → objašnjenje; budućnost → predviđanje; mjera ili preporuka → utjecanje.',
    },
  ],

  shortcuts: [
    '🎯 OOPU: Opis – Objašnjenje – Predviđanje – Utjecanje',
    '📅 1879. – Leipzig – Wundt: laboratorij dijeli predznanstveno od znanstvenoga razdoblja',
    '🔧 Klinička, školska i organizacijska su primijenjene; biološka, kognitivna, razvojna, socijalna i ličnosti teorijske',
    '📏 Psihometrija izrađuje i provjerava psihologijske testove',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Imenuj tri grane psihologije i za svaku formuliraj istraživački problem u području korištenja mobitela. (3 boda)',
      steps: [
        'Kognitivna psihologija — Smanjuje li blizina mobitela kapacitet radnoga pamćenja?',
        'Razvojna psihologija — Kako se vrijeme pred zaslonom mijenja od djetinjstva do adolescencije?',
        'Klinička psihologija — Je li prekomjerno korištenje mobitela povezano sa simptomima anksioznosti?',
        'Provjera: tri različite grane, tri pitanja, u svakom je mobitel.',
      ],
      answer: 'npr. kognitivna, razvojna i klinička, svaka s vlastitim istraživačkim pitanjem',
    },
    {
      q: 'Lena tvrdi da „horoskop pogađa njezin karakter jer je u utorak točno opisao njezin dan”. Navedi dva razloga zbog kojih to nije znanstveni dokaz.',
      steps: [
        'Zaključak počiva na jednom slučajnom primjeru, a ne na većem broju provjerenih podataka.',
        'Uvjeti nisu kontrolirani i Lena pamti samo pogotke, pa provjera nije objektivna.',
        'Znanstvena provjera morala bi se moći ponoviti i dopustiti da tvrdnja padne.',
      ],
      answer: 'oslanja se na pojedinačan slučaj i nije provedeno sustavno, objektivno i ponovljivo',
    },
  ],

  mistakes: [
    '❌ Miješanje biološkoga i fizikalnoga čimbenika — umor je u tijelu (biološki), buka je u okolini (fizikalni)',
    '❌ „Istraživanje mora potvrditi hipotezu” — znanstveno je i istraživanje koje hipotezu opovrgne',
    '❌ Istraživački problem napisan kao tema („kreativnost djece”) umjesto kao pitanje',
    '❌ Izjednačavanje psihologa i psihijatra — psihijatar je liječnik i smije propisivati lijekove',
  ],

  quiz: [
    {
      q: 'Vozačica nakon noćne smjene slabije procjenjuje udaljenost. Koji čimbenik djeluje na njezinu percepciju?',
      opts: ['fizikalni', 'biološki', 'socijalni', 'sociokulturni'],
      answer: 1,
      exp: 'Umor je stanje organizma, dakle biološki (fiziološki) čimbenik.',
    },
    {
      q: 'Istraživači izvještavaju da 40 % učenika uči uz glazbu. Koji je cilj psihologije ostvaren?',
      opts: ['objašnjenje', 'utjecanje', 'predviđanje', 'opis'],
      answer: 3,
      exp: 'Podatak samo kazuje što jest, bez uzroka, prognoze ili preporuke.',
    },
    {
      q: 'Psiholog razvija postupak odabira kandidata za kontrolore leta. Kojom se granom bavi?',
      opts: ['organizacijskom', 'razvojnom', 'školskom', 'biološkom'],
      answer: 0,
      exp: 'Selekcija zaposlenika područje je organizacijske psihologije.',
    },
    {
      q: 'Što je označilo početak psihologije kao samostalne znanosti?',
      opts: ['Freudova analiza snova', 'Hipokratova tipologija', 'osnivanje laboratorija u Leipzigu', 'Watsonov biheviorizam'],
      answer: 2,
      exp: 'Wundt je 1879. osnovao prvi psihologijski laboratorij.',
    },
  ],

  ultraSummary: [
    'Psihologija znanstveno proučava psihičke procese i ponašanje.',
    'Čimbenici: fizikalni, biološki, socijalni, psihološki.',
    'Ciljevi: opis, objašnjenje, predviđanje, utjecanje.',
    'Wundt, Leipzig, 1879. — početak znanstvene psihologije.',
    'Teorijske grane traže spoznaje, primijenjene ih koriste u praksi.',
  ],

  connections: [
    { topic: 'Metode istraživanja', why: 'Cilj istraživanja određuje metodu: uzrok može utvrditi samo eksperiment' },
    { topic: 'Osjet i percepcija', why: 'Isti se čimbenici (fizikalni, biološki, psihološki, sociokulturni) traže kod percepcije' },
  ],
}

const metodeIstrazivanja = {
  slug: 'metode-istrazivanja',
  title: 'Metode istraživanja',
  subtitle: 'Eksperiment, korelacija, anketa, opažanje i studija slučaja',
  duration: '22 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 2,
  katalog: ['A4', 'A6'],

  mustKnow: [
    'Eksperiment jedini utvrđuje uzročno-posljedičnu vezu',
    'Korelacija pokazuje povezanost i omogućuje predviđanje, ali ne i zaključak o uzroku',
    'Koeficijent korelacije ide od –1 do +1; snagu pokazuje apsolutna vrijednost, a predznak smjer',
    'Anketa brzo prikuplja podatke o stavovima velikoga broja ljudi, ali ovisi o iskrenosti',
    'Opažanje bilježi ponašanje u prirodnim uvjetima, uz slabu kontrolu okolnosti',
    'Studija slučaja detaljno proučava jednu osobu ili malu skupinu; rezultat se ne može poopćiti',
  ],

  quickConcept:
    'Metoda se bira prema pitanju. Želiš znati što ljudi misle — anketa. Želiš vidjeti što rade — opažanje. Zanima te idu li dvije pojave zajedno — korelacija. Želiš dokazati da jedna uzrokuje drugu — eksperiment, jer samo ondje istraživač sam mijenja uvjet i nadzire sve ostalo.',

  theory: [
    {
      heading: 'Usporedba metoda',
      content: 'Za svaku metodu nauči po jednu prednost i jedan nedostatak: to je najčešći oblik pitanja višestrukoga izbora iz ovoga gradiva.',
      table: {
        headers: ['Metoda', 'Prednost', 'Nedostatak'],
        rows: [
          ['Eksperiment', 'otkriva uzrok, visoka kontrola', 'umjetni uvjeti, sve se ne smije ili ne može mijenjati'],
          ['Korelacijska', 'moguće predviđanje; za pojave koje ne smijemo izazvati', 'ne govori što je uzrok'],
          ['Anketa', 'mnogo sudionika u kratkom vremenu', 'neiskreni i društveno poželjni odgovori'],
          ['Opažanje', 'ponašanje u prirodnim uvjetima', 'opažani se mijenjaju kad znaju da ih se gleda; pristranost opažača'],
          ['Studija slučaja', 'dubok uvid u rijetke pojave', 'nema poopćavanja na populaciju'],
        ],
      },
    },
    {
      heading: 'Kako čitati korelaciju',
      content:
        'Kod pozitivne korelacije obje varijable rastu ili obje padaju. Kod negativne jedna raste dok druga pada. Kod nulte nema povezanosti. Korelacija –0,70 jača je od +0,40 jer gledamo udaljenost od nule. Ako je more toplije i prodaje se više sladoleda, a istodobno ima više utapanja, sladoled ne uzrokuje utapanja: obje pojave ovise o trećoj, a to je ljetna vrućina.',
      table: {
        headers: ['Vrsta', 'Primjer', 'Mogući r'],
        rows: [
          ['Pozitivna', 'više vježbanja — bolja kondicija', '+0,65'],
          ['Negativna', 'više izostanaka — niže ocjene', '–0,50'],
          ['Nulta', 'broj cipela odraslih — zadovoljstvo životom', '0,00'],
        ],
      },
    },
    {
      heading: 'Kritički osvrt na istraživanje',
      content:
        'Kad čitaš vijest o istraživanju, provjeri: koliko je bilo sudionika i kako su izabrani, je li metoda dopuštala zaključak koji se navodi, mogu li drugi istraživanje ponoviti te tko ga je naručio. Naslov „Kava produljuje život” najčešće stoji iza korelacijskoga istraživanja, pa je dopušteno reći samo da su pojave povezane.',
      table: null,
    },
  ],

  maturaPattern:
    'Korelacija se spominje u svih 10 ispita od 2022. do 2026. Najčešće trebaš odrediti najjaču ili najslabiju povezanost, imenovati vrstu korelacije ili prepoznati metodu iz opisa. Zadatak 40 tražio je 2023. tri metode primijenjene na isti problem, a 2024. tumačenje triju grafova korelacije.',

  taskPatterns: [
    {
      pattern: 'Koja korelacija pokazuje najjaču (najslabiju) povezanost?',
      howToSolve: 'Zanemari predznak i usporedi brojeve. Najjača je najbliža 1 (ili –1), najslabija najbliža 0.',
    },
    {
      pattern: 'Navedi tri metode i opiši kako bi svakom provjerio istu tvrdnju',
      howToSolve: 'Za svaku reci što bi konkretno radio sa sudionicima: u anketi ispunjavaju upitnik, u opažanju bilježiš ponašanje, u eksperimentu slučajno formiraš dvije skupine i mijenjaš jedan uvjet.',
    },
  ],

  shortcuts: [
    '⚡ „Uzrokuje”, „utječe na” → eksperiment; „povezano je s” → korelacija',
    '➖ Minus ne znači slabo: –0,80 je jače od +0,30',
    '🔎 Jedna osoba, puno podataka → studija slučaja (tako je radio Freud)',
  ],

  formulas: [
    { label: 'Koeficijent korelacije', formula: '–1 ≤ r ≤ +1', desc: '|r| pokazuje snagu povezanosti, predznak smjer; r = 0 znači da povezanosti nema' },
  ],

  tasks: [
    {
      q: 'U istraživanju je dobiveno r = –0,58 između vremena na društvenim mrežama i trajanja sna. Imenuj vrstu korelacije, protumači je i navedi što se iz nje ne smije zaključiti. (3 boda)',
      steps: [
        'Predznak je negativan → negativna korelacija.',
        'Tumačenje: što više vremena osoba provodi na mrežama, to kraće spava.',
        'Ne smije se zaključiti da mreže uzrokuju kraći san; moguće je da se ljudi koji ne mogu zaspati okreću mobitelu ili da oboje ovisi o stresu.',
      ],
      answer: 'negativna korelacija; više mreža ide s manje sna; uzrok nije utvrđen',
    },
    {
      q: 'Predloži metodu i postupak kojim bi provjerio poboljšava li kratka šetnja prije ispita koncentraciju.',
      steps: [
        'Pitanje sadrži utjecaj, dakle traži se eksperiment.',
        'Učenike slučajnim rasporedom podijeli u dvije skupine.',
        'Eksperimentalna skupina šeće 10 minuta, kontrolna sjedi; ostali su uvjeti jednaki.',
        'Obje skupine rješavaju isti test koncentracije i uspoređuju se rezultati.',
      ],
      answer: 'eksperiment sa slučajnim rasporedom u eksperimentalnu (šetnja) i kontrolnu skupinu',
    },
  ],

  mistakes: [
    '❌ Zaključivanje o uzroku iz korelacije — najčešća pogreška u cijelom području A',
    '❌ „Negativna korelacija znači da veze nema” — to je nulta korelacija',
    '❌ Smanjenje jedne i smanjenje druge varijable proglašeno negativnom korelacijom — obje se mijenjaju u istom smjeru, pa je pozitivna',
    '❌ Tvrdnja da opažanje dobro kontrolira uvjete — kontrolu omogućuje eksperiment',
  ],

  quiz: [
    {
      q: 'Koja vrijednost pokazuje najjaču povezanost?',
      opts: ['+0,45', '–0,72', '0,00', '+0,61'],
      answer: 1,
      exp: 'Uspoređujemo apsolutne vrijednosti: 0,72 je najveća.',
    },
    {
      q: 'Porastom broja sati učenja smanjuje se strah od ispita. Koja je to korelacija?',
      opts: ['pozitivna', 'nulta', 'uzročna', 'negativna'],
      answer: 3,
      exp: 'Jedna varijabla raste, druga pada.',
    },
    {
      q: 'Istraživač se pridruži navijačkoj skupini i potajno bilježi ponašanje članova. Koju metodu koristi?',
      opts: ['opažanje', 'anketu', 'eksperiment', 'korelacijsku metodu'],
      answer: 0,
      exp: 'Prati spontano ponašanje u prirodnim uvjetima; prikriveno, da ga opažani ne bi mijenjali.',
    },
    {
      q: 'Koji se cilj može ostvariti samo eksperimentom?',
      opts: ['opisati navike spavanja', 'predvidjeti uspjeh na temelju motivacije', 'utvrditi da buka uzrokuje pogreške', 'saznati stavove o maturi'],
      answer: 2,
      exp: 'Uzročno-posljedičnu vezu utvrđuje samo eksperiment.',
    },
  ],

  ultraSummary: [
    'Eksperiment → uzrok i posljedica.',
    'Korelacija → povezanost i predviđanje, nikad uzrok.',
    'Snaga korelacije je udaljenost od nule, predznak je smjer.',
    'Anketa → stavovi mnogih; opažanje → stvarno ponašanje.',
    'Studija slučaja → detaljno o jednoj osobi, bez poopćavanja.',
  ],

  connections: [
    { topic: 'Kako nastaje istraživanje', why: 'Varijable, hipoteza i uzorak razrađuju eksperiment korak po korak' },
    { topic: 'Teorijski pristupi ličnosti', why: 'Freudova je teorija izrasla iz studija slučaja, zato se teško znanstveno provjerava' },
  ],
}

const nacrtIstrazivanja = {
  slug: 'nacrt-istrazivanja',
  title: 'Kako nastaje istraživanje',
  subtitle: 'Problem, hipoteza, varijable, uzorak i etička načela',
  duration: '22 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 3,
  katalog: ['A5', 'A6', 'A7'],

  mustKnow: [
    'Koraci: problem → hipoteza → nacrt i metoda → prikupljanje podataka → obrada i tumačenje → zaključak i objava',
    'Problem je pitanje, a hipoteza provjerljiva tvrdnja o očekivanom odgovoru',
    'Nezavisna varijabla: ono što istraživač mijenja; zavisna: ono što mjeri',
    'Slučajni raspored ujednačuje eksperimentalnu i kontrolnu skupinu',
    'Reprezentativni uzorak po važnim obilježjima odgovara populaciji i dopušta poopćavanje (generalizaciju)',
    'Etička načela: dobrovoljnost, informiranost, bez štete, pravo na odustajanje, povjerljivost, naknadno objašnjenje',
  ],

  quickConcept:
    'Svako istraživanje odgovara na jedno pitanje. Pitanje pretvoriš u tvrdnju koja može biti pogrešna (hipoteza), odlučiš što ćeš mijenjati (nezavisna varijabla) i što mjeriti (zavisna varijabla), a sve ostalo držiš jednakim. Na kraju podatci odlučuju, a ne ono čemu si se nadao.',

  theory: [
    {
      heading: 'Koraci na jednom primjeru',
      content: 'Zadatak 40 tražio je 2025. i 2026. upravo nazive koraka uz primjer. Nauči ih kao niz i odmah ih primijeni na konkretno istraživanje.',
      table: {
        headers: ['Korak', 'Primjer: podsjetnici i uzimanje vode'],
        rows: [
          ['1. Formuliranje problema', 'Utječu li podsjetnici na mobitelu na količinu popijene vode?'],
          ['2. Postavljanje hipoteze', 'Sudionici s podsjetnicima popit će više vode.'],
          ['3. Nacrt i odabir metode', 'eksperiment: dvije slučajno formirane skupine, 14 dana'],
          ['4. Prikupljanje podataka', 'svaki sudionik dnevno bilježi popijenu količinu'],
          ['5. Obrada i tumačenje', 'usporedba prosjeka dviju skupina, odgovor na problem'],
        ],
      },
    },
    {
      heading: 'Varijable i skupine',
      content:
        'Nezavisna varijabla je uvjet koji istraživač uvodi ili mijenja, a zavisna je ishod koji ovisi o tom uvjetu. U rečenici „utjecaj X na Y” X je nezavisna, a Y zavisna. Eksperimentalna skupina dobiva postupak, kontrolna ne, pa razliku na kraju možemo pripisati postupku. Obilježja po kojima su skupine izjednačene (dob, spol, inteligencija) nisu ni zavisna ni nezavisna varijabla, nego kontrolirani uvjeti.',
      table: null,
    },
    {
      heading: 'Populacija i uzorak',
      content:
        'Populacija su svi na koje se zaključak odnosi, a uzorak oni koje smo ispitali. Uzorak je reprezentativan ako po dobi, spolu, mjestu života i sličnim obilježjima sliči populaciji, što se najbolje postiže slučajnim odabirom. Dobrovoljci s jednoga portala ili članovi jednoga kluba nisu reprezentativni jer dijele obilježja koja mogu utjecati na odgovor.',
      table: null,
    },
    {
      heading: 'Etička načela',
      content: 'Ako se prava svrha mora prešutjeti da se ne bi utjecalo na rezultat, sudionicima se mora objasniti odmah nakon istraživanja.',
      table: {
        headers: ['Načelo', 'Kako izgleda u praksi'],
        rows: [
          ['Informirani, dobrovoljni pristanak', 'sudionik unaprijed zna što ga čeka; za djecu pristaju roditelji'],
          ['Zaštita od štete', 'bez tjelesne i psihičke štete; negativni se učinci uklanjaju'],
          ['Pravo na odustajanje', 'u svakom trenutku i bez posljedica'],
          ['Povjerljivost', 'objavljuju se skupni rezultati, bez imena'],
          ['Naknadno objašnjenje', 'nakon istraživanja otkriva se njegova prava svrha'],
        ],
      },
    },
  ],

  maturaPattern:
    'Prvi kratki odgovor u ispitu (zadatak 28) redovito dolazi iz ovoga poglavlja: imenuj varijablu, formuliraj hipotezu ili objasni reprezentativan uzorak. U zadatku 40 tražili su se populacija i uzorak (2022.), grana, hipoteza i varijable (2023.), etička načela (2024.) te koraci istraživanja (2025. i 2026.).',

  taskPatterns: [
    {
      pattern: 'Odredi zavisnu i nezavisnu varijablu',
      howToSolve: 'Prepiši problem u oblik „utječe li X na Y”. X je nezavisna, Y zavisna. Ne navodi sudionike ni obilježja po kojima su izjednačeni.',
    },
    {
      pattern: 'Formuliraj hipotezu za zadani problem',
      howToSolve: 'Napiši izjavnu rečenicu s objema varijablama i smjerom: „Učenici koji… imat će viši…”. Bez upitnika i bez „treba”.',
    },
  ],

  shortcuts: [
    '🔁 Nezavisnu Namještam, zavisnu Zapisujem',
    '❓ Problem ima upitnik, hipoteza točku',
    '🎲 Slučajni odabir → tko ulazi u uzorak; slučajni raspored → tko ide u koju skupinu',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Osmisli pokus kojim bi provjerio utječe li vrsta rasvjete na pogreške pri prepisivanju. Odredi hipotezu, uzorak, varijable, postupak i zaštitu sudionika.',
      steps: [
        'Hipoteza je da će ljudi uz dnevno svjetlo napraviti manje pogrešaka nego uz umjetno.',
        'Pozovi 40 punoljetnih dobrovoljaca iz jednog ureda. Slučajno ih podijeli u dvije jednake skupine. Taj uzorak ne predstavlja sve zaposlene.',
        'Mijenjaj vrstu rasvjete (nezavisna varijabla), a mjeri broj pogrešno prepisanih znakova (zavisna varijabla).',
        'Izjednači jakost osvjetljenja, tekst, opremu i trajanje rada. Nakon deset minuta usporedi prosječan broj pogrešaka u skupinama.',
        'Prije pokusa zatraži informirani pristanak, omogući odustajanje i poslodavcu prikaži samo skupne rezultate.',
      ],
      answer: 'Dobar nacrt omogućuje testiranje hipoteze uz kontrolu drugih uvjeta, mjerljiv ishod i zaštitu sudionika.',
    },
    {
      q: 'Istraživač je na mreži objavio imena i rezultate sudionika testa pamćenja, a trojici koja su htjela odustati rekao je da moraju završiti. Koja je načela prekršio i kako je trebalo postupiti?',
      steps: [
        'Povjerljivost podataka: trebalo je objaviti samo skupne rezultate bez imena.',
        'Pravo na odustajanje: sudionici smiju prekinuti sudjelovanje u svakom trenutku bez posljedica.',
      ],
      answer: 'povjerljivost (anonimnost) i dobrovoljnost, odnosno pravo na odustajanje',
    },
  ],

  mistakes: [
    '❌ Zamjena varijabli — ako se mjeri, zavisna je',
    '❌ „Veliki uzorak je reprezentativan” — tisuću čitatelja jednoga portala i dalje nije slika populacije',
    '❌ Hipoteza u obliku pitanja ili preporuke',
    '❌ Uvjerenje da se svrha nikada ne smije prešutjeti — smije, ako je nužno i ako slijedi naknadno objašnjenje',
  ],

  quiz: [
    {
      q: 'Ispituje se kako količina sna utječe na brzinu reagiranja vozača jednake dobi. Zavisna je varijabla:',
      opts: ['količina sna', 'dob vozača', 'brzina reagiranja', 'vozačko iskustvo'],
      answer: 2,
      exp: 'Mjeri se brzina reagiranja; dob je izjednačena, a san se mijenja.',
    },
    {
      q: 'Koja je rečenica hipoteza?',
      opts: ['Kako glazba djeluje na učenje?', 'Učenici koji uče u tišini zapamtit će više riječi.', 'Ispitano je 80 učenika.', 'Učenike treba poticati na učenje u tišini.'],
      answer: 1,
      exp: 'To je provjerljiva tvrdnja o odnosu dviju varijabli.',
    },
    {
      q: 'Uzorak koji dopušta poopćavanje rezultata na populaciju naziva se:',
      opts: ['reprezentativni', 'prigodni', 'kontrolni', 'eksperimentalni'],
      answer: 0,
      exp: 'Reprezentativni uzorak po važnim obilježjima odgovara populaciji.',
    },
    {
      q: 'Čemu služi kontrolna skupina?',
      opts: ['povećava broj sudionika', 'provjerava iskrenost odgovora', 'zamjenjuje sudionike koji odustanu', 'omogućuje usporedbu sa skupinom koja je primila postupak'],
      answer: 3,
      exp: 'Bez usporedbe ne bismo znali je li promjenu izazvao postupak.',
    },
  ],

  ultraSummary: [
    'Problem → hipoteza → nacrt → podatci → tumačenje.',
    'Nezavisnu varijablu mijenjamo, zavisnu mjerimo.',
    'Kontrolna i eksperimentalna skupina razlikuju se samo u postupku.',
    'Reprezentativan uzorak dopušta generalizaciju na populaciju.',
    'Etika: pristanak, bez štete, odustajanje, povjerljivost, naknadno objašnjenje.',
  ],

  connections: [
    { topic: 'Metode istraživanja', why: 'Nacrt ovisi o odabranoj metodi' },
    { topic: 'Grupa i socijalni utjecaj', why: 'Milgramov i Zimbardov eksperiment klasični su primjeri etičkih dvojbi' },
  ],
}

export const module01ZnanstveniPristup = {
  slug: 'znanstveni-pristup',
  title: 'Znanstveno-istraživački pristup',
  subtitle: 'Predmet i grane psihologije, metode i nacrt istraživanja',
  icon: '🔬',
  color: '#60a5fa',
  colorDim: 'rgba(96,165,250,.08)',
  order: 1,
  chapters: [predmetPsihologije, metodeIstrazivanja, nacrtIstrazivanja],
}
