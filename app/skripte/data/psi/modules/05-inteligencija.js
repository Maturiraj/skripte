// Modul 05: Inteligencija (katalog 2026./2027., područje B — individualne razlike)

const kvocijentInteligencije = {
  slug: 'pojam-i-mjerenje-inteligencije',
  title: 'Pojam i mjerenje inteligencije',
  subtitle: 'Kvocijent, normalna raspodjela te uloga nasljeđa i okoline',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 1,
  katalog: ['B14', 'B16'],

  mustKnow: [
    'Inteligencija je sposobnost učenja iz iskustva, rješavanja problema i prilagodbe novim situacijama',
    'Omjerni kvocijent: mentalna dob podijeljena s kronološkom i pomnožena sa 100',
    'Danas se rezultat uspoređuje s prosjekom vlastite dobne skupine (standardizacija)',
    'Prosjek je 100; većina ljudi ima IQ između 85 i 115',
    'IQ ispod 70 upućuje na intelektualne teškoće (oko 3 % ljudi), a iznad 130 na darovitost',
    'Nasljeđe određuje potencijal, a okolina koliko će se on ostvariti',
    'Dobar test je standardiziran, valjan, pouzdan i objektivan',
  ],

  quickConcept:
    'Kvocijent inteligencije nije količina pameti kao što je litra količina mlijeka. On samo govori gdje se osoba nalazi u usporedbi s vršnjacima. IQ 100 znači da je riješila jednako kao prosječna osoba njezine dobi.',

  theory: [
    {
      heading: 'Kako čitati raspodjelu',
      content:
        'Rezultati velikoga broja ljudi čine zvonoliku (normalnu) krivulju: najviše ih je oko sredine, a prema krajevima sve manje. Zadatak 43 na drugom roku 2026. tražio je da se na krivulji označe IQ 100 i 135 i imenuju kategorije.',
      table: {
        headers: ['Raspon IQ-a (približno)', 'Kategorija'],
        rows: [
          ['iznad 130', 'darovitost'],
          ['115 – 130', 'iznadprosječna inteligencija'],
          ['85 – 115', 'prosječna inteligencija'],
          ['70 – 85', 'ispodprosječna inteligencija'],
          ['50 – 69', 'lake intelektualne teškoće'],
          ['35 – 49', 'umjerene intelektualne teškoće'],
          ['20 – 34', 'teške intelektualne teškoće'],
          ['ispod 20', 'vrlo teške intelektualne teškoće'],
        ],
      },
    },
    {
      heading: 'Od Bineta do današnjih testova',
      content:
        'A. Binet i T. Simon izradili su 1905. prvi test kako bi u školi prepoznali djecu kojoj treba pomoć. W. Stern predložio je omjer mentalne i kronološke dobi. Taj omjer nema smisla kod odraslih jer mentalna dob ne raste cijeli život, pa današnji testovi, poput Wechslerovih, uspoređuju osobu s prosjekom njezine dobne skupine. Postupak određivanja normi zove se standardizacija ili baždarenje.',
      table: null,
    },
    {
      heading: 'Nasljeđe, okolina i kultura',
      content:
        'Što su ljudi srodniji, to su im rezultati sličniji: najsličniji su jednojajčani blizanci, čak i kad su odrasli odvojeno sličniji su od dvojajčanih koji su odrasli zajedno. To govori u prilog nasljeđu. No jednojajčani blizanci odrasli zajedno sličniji su od onih odraslih odvojeno, što pokazuje utjecaj okoline. Prehrana, poticajan dom i školovanje mogu podići rezultat. Test može biti pristran ako sadrži znanja jedne kulture. Razlike unutar svake skupine mnogo su veće od razlika između skupina, a žene i muškarci ne razlikuju se u prosječnoj općoj inteligenciji, nego u nekim specifičnim sposobnostima.',
      table: null,
    },
  ],

  maturaPattern:
    'Često se traži računanje kvocijenta ili mentalne dobi, kategorija za zadani IQ te s kim se uspoređuje rezultat ispitanika. Pojam kvocijenta ili intelektualnih teškoća pojavljuje se u 8 od 10 ispita od 2022.',

  taskPatterns: [
    {
      pattern: 'Izračunaj IQ ili mentalnu dob',
      howToSolve: 'Uvrsti u IQ = MD / KD · 100. Ako je poznat IQ, onda je MD = IQ · KD / 100. Provjeri smisao: ako je MD manja od KD, IQ mora biti ispod 100.',
    },
    {
      pattern: 'S kim se uspoređuje rezultat testa?',
      howToSolve: 'Uvijek s prosječnim rezultatom osobe iste dobi, nikada s najboljim ni sa skupinom koja je slučajno rješavala test u istoj prostoriji.',
    },
  ],

  shortcuts: [
    '➗ Mentalna gore, kronološka dolje: „M iznad K”',
    '🔔 Zvono: puno u sredini, malo na rubovima',
    '👯 Jednojajčani zajedno > jednojajčani odvojeno > dvojajčani zajedno',
  ],

  formulas: [
    { label: 'Omjerni kvocijent inteligencije', formula: 'IQ = MD / KD · 100', desc: 'MD = mentalna dob, KD = kronološka dob' },
    { label: 'Mentalna dob', formula: 'MD = IQ · KD / 100', desc: 'Koristi se kad su zadani IQ i kronološka dob' },
  ],

  tasks: [
    {
      q: 'Djevojčica ima 8 godina, a mentalna joj je dob 10. Izračunaj IQ i odredi kategoriju.',
      steps: ['IQ = MD / KD · 100', 'IQ = 10 / 8 · 100 = 125', '125 je između 115 i 130.'],
      answer: 'IQ = 125, iznadprosječna inteligencija',
    },
    {
      q: 'Dječak od 15 godina ima IQ 60. Kolika mu je mentalna dob i kojoj kategoriji pripada?',
      steps: ['MD = IQ · KD / 100 = 60 · 15 / 100', 'MD = 9 godina', 'IQ 60 nalazi se u rasponu 50 – 69.'],
      answer: 'mentalna dob 9 godina; lake intelektualne teškoće',
    },
  ],

  mistakes: [
    '❌ Obrnut omjer (KD / MD) — dobiješ prevelik IQ za dijete s teškoćama',
    '❌ IQ 72 svrstan u intelektualne teškoće — granica je 70',
    '❌ Uspoređivanje s najboljim u skupini',
    '❌ „Inteligencija je naslijeđena pa se tu ništa ne može” — okolina određuje koliko će se potencijal ostvariti',
  ],

  quiz: [
    {
      q: 'Dijete od 10 godina ima mentalnu dob 7 godina. Koliki mu je IQ?',
      opts: ['143', '70', '107', '30'],
      answer: 1,
      exp: '7 / 10 · 100 = 70.',
    },
    {
      q: 'Tko će prema istraživanjima imati najsličniji IQ?',
      opts: ['braća odrasla zajedno', 'dvojajčani blizanci odrasli zajedno', 'posvojitelj i posvojeno dijete', 'jednojajčani blizanci odrasli odvojeno'],
      answer: 3,
      exp: 'Dijele gotovo sve gene, što nadjačava razliku u okolini.',
    },
    {
      q: 'Rezultat tridesetogodišnjakinje na testu inteligencije uspoređuje se s:',
      opts: ['prosjekom tridesetogodišnjaka', 'najboljim rezultatom u skupini', 'prosjekom svih koji su taj dan rješavali test', 'rezultatom njezinih roditelja'],
      answer: 0,
      exp: 'Norma je prosjek dobne skupine.',
    },
    {
      q: 'Kako je inteligencija raspodijeljena u populaciji?',
      opts: ['jednak broj ljudi u svakoj kategoriji', 'većina ima vrlo nizak rezultat', 'većina je oko prosjeka, a prema krajevima broj opada', 'većina je darovita'],
      answer: 2,
      exp: 'To je normalna, zvonolika raspodjela.',
    },
  ],

  ultraSummary: [
    'IQ = MD / KD · 100; danas usporedba s dobnom skupinom.',
    'Prosjek 100, većina između 85 i 115.',
    'Ispod 70 teškoće, iznad 130 darovitost.',
    'Nasljeđe daje potencijal, okolina ga ostvaruje.',
    'Test mora biti standardiziran, valjan, pouzdan i objektivan.',
  ],

  connections: [
    { topic: 'Modeli inteligencije i njihov razvoj', why: 'Objašnjavaju što test zapravo mjeri' },
    { topic: 'Nasljeđe, okolina i kognitivni razvoj', why: 'Isti se nacrti s blizancima koriste u razvojnoj psihologiji' },
  ],
}

const modeliInteligencije = {
  slug: 'modeli-inteligencije',
  title: 'Modeli inteligencije i njihov razvoj',
  subtitle: 'Spearman, Cattell, Thurstone, Sternberg i Gardner',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 2,
  katalog: ['B15', 'B17'],

  mustKnow: [
    'C. Spearman: g-faktor (opća inteligencija) i s-faktori (specifični)',
    'L. L. Thurstone: sedam primarnih mentalnih sposobnosti',
    'R. Cattell: fluidna i kristalizirana inteligencija',
    'R. Sternberg: analitička, kreativna i praktična inteligencija',
    'H. Gardner: višestruke, međusobno relativno nezavisne inteligencije',
    'Fluidna raste u djetinjstvu i adolescenciji pa opada; kristalizirana raste i u zreloj dobi te se dugo održava',
  ],

  quickConcept:
    'Psiholozi se slažu da se ljudi razlikuju, ali ne i oko toga je li pamet jedna ili ih je više. Spearman vidi jednu zajedničku snagu, Gardner niz nezavisnih talenata, a Cattell razlikuje snalaženje u novom od korištenja naučenoga.',

  theory: [
    {
      heading: 'Usporedba modela',
      content: 'Katalog izričito navodi ovih pet autora, pa svakoga nauči uz ključnu riječ i primjer.',
      table: {
        headers: ['Autor', 'Model', 'Primjer'],
        rows: [
          ['Spearman', 'g-faktor u svim zadatcima + s-faktori za pojedine', 'tko je dobar u jednom testu, obično je dobar i u drugima'],
          ['Thurstone', 'verbalno razumijevanje, rječitost, numerički, spacijalni, pamćenje, perceptivna brzina, rasuđivanje', 'zadatak sinonima ispituje verbalno razumijevanje'],
          ['Cattell', 'fluidna (rješavanje novoga) i kristalizirana (stečeno znanje)', 'nova zagonetka; tumačenje poslovice'],
          ['Sternberg', 'analitička, kreativna, praktična', 'organizatorica projekta bez sjajnih ocjena → praktična'],
          ['Gardner', 'višestruke inteligencije', 'plesač → tjelesno-kinestetička'],
        ],
      },
    },
    {
      heading: 'Gardnerove inteligencije',
      content: 'Na prvom roku 2025. zadatak 43 tražio je tri Gardnerove inteligencije u opisu zanimanja arhitekta.',
      table: {
        headers: ['Inteligencija', 'Tko je posebno koristi'],
        rows: [
          ['Lingvistička', 'novinarka, pisac'],
          ['Logičko-matematička', 'programerka, inženjer'],
          ['Spacijalna (prostorna)', 'arhitekt, pilotkinja'],
          ['Glazbena', 'skladateljica'],
          ['Tjelesno-kinestetička', 'gimnastičar, kirurginja'],
          ['Interpersonalna', 'medijatorica, trener'],
          ['Intrapersonalna', 'osoba koja dobro poznaje sebe'],
          ['Prirodoslovna', 'biologinja, šumar'],
        ],
      },
    },
    {
      heading: 'Razvoj fluidne i kristalizirane inteligencije',
      content: 'U djetinjstvu obje brzo rastu. Zato starija osoba sporije uči novu aplikaciju, ali bolje objašnjava značenje izreka.',
      table: {
        headers: ['Razdoblje', 'Fluidna', 'Kristalizirana'],
        rows: [
          ['Djetinjstvo', 'brzo raste', 'brzo raste'],
          ['Adolescencija', 'raste sporije, približava se vrhuncu', 'raste'],
          ['Zrela dob', 'postupno opada', 'i dalje polako raste'],
          ['Starost', 'opada', 'uglavnom se održava, kasno blago opada'],
        ],
      },
    },
  ],

  maturaPattern:
    'Cattellov model pojavljuje se u 7 od 10 ispita od 2022., pa je najvažniji. Na drugom roku 2022. trebalo je imenovati krivulje na grafu i opisati njihov tijek po razdobljima (3 boda). Ostali se modeli ispituju prepoznavanjem na primjeru osobe ili zadatka.',

  taskPatterns: [
    {
      pattern: 'Fluidna ili kristalizirana?',
      howToSolve: 'Je li zadatak nov i traži snalaženje ili brzinu? Fluidna. Oslanja li se na znanje, rječnik ili iskustvo? Kristalizirana.',
    },
    {
      pattern: 'Koji faktor ispituje zadatak?',
      howToSolve: 'Sinonimi → verbalno razumijevanje. Zakretanje likova → spacijalni. Nastavi niz ili otkrij pravilo → rasuđivanje. Računanje → numerički.',
    },
  ],

  shortcuts: [
    '💧 Fluidna teče i s godinama presušuje; kristalizirana se taloži',
    '🅖 Spearman = general (g) + specifične (s)',
    '🔺 Sternberg: AKP — analitička, kreativna, praktična',
  ],

  formulas: [],

  tasks: [
    {
      q: '„Voditeljica kampa lako smiruje svađe, u šumi prepoznaje svaku pticu, a navečer svira gitaru.” Imenuj tri Gardnerove inteligencije i potkrijepi ih. (3 boda)',
      steps: ['Smiruje svađe → interpersonalna.', 'Prepoznaje ptice → prirodoslovna.', 'Svira gitaru → glazbena.'],
      answer: 'interpersonalna, prirodoslovna, glazbena, svaka uz dio teksta',
    },
    {
      q: 'Baka brže od unuka rješava križaljku, a unuk brže shvati pravila nove videoigre. Objasni pomoću Cattellova modela.',
      steps: ['Križaljka traži rječnik i znanje → kristalizirana, koja raste i u zreloj dobi.', 'Nova igra traži snalaženje u nepoznatom → fluidna, koja je na vrhuncu u mladosti i poslije opada.'],
      answer: 'baka ima razvijeniju kristaliziranu, unuk fluidnu inteligenciju',
    },
  ],

  mistakes: [
    '❌ Thurstoneov spacijalni faktor pripisan samo Gardneru — prostorna sposobnost postoji u obama modelima, a zadatak uvijek navodi autora',
    '❌ Interpersonalna i intrapersonalna zamijenjene — inter je među ljudima, intra u sebi',
    '❌ „U starosti opada sva inteligencija” — kristalizirana se dugo održava',
    '❌ Praktična inteligencija poistovjećena s dobrim ocjenama — ocjene uglavnom odražavaju analitičku',
  ],

  quiz: [
    {
      q: 'Koji je psiholog uveo pojam g-faktora?',
      opts: ['R. Sternberg', 'H. Gardner', 'C. Spearman', 'R. Cattell'],
      answer: 2,
      exp: 'g je opća inteligencija prisutna u svim mentalnim zadatcima.',
    },
    {
      q: 'Ivo pred nepoznatim strojem brzo otkrije kako radi. Koja je inteligencija najvažnija?',
      opts: ['fluidna', 'kristalizirana', 'lingvistička', 'intrapersonalna'],
      answer: 0,
      exp: 'Problem je nov, a rješenje ne ovisi o ranijem znanju.',
    },
    {
      q: 'Prema Sternbergu, osoba koja smišlja neobična i nova rješenja ima izraženu:',
      opts: ['analitičku inteligenciju', 'praktičnu inteligenciju', 'opću inteligenciju', 'kreativnu inteligenciju'],
      answer: 3,
      exp: 'Kreativna se očituje u stvaranju novoga.',
    },
    {
      q: 'Zadatak „Pronađi riječ sličnoga značenja” prema Thurstoneu ispituje:',
      opts: ['perceptivnu brzinu', 'verbalno razumijevanje', 'rasuđivanje', 'numerički faktor'],
      answer: 1,
      exp: 'Traži se razumijevanje značenja riječi.',
    },
  ],

  ultraSummary: [
    'Spearman: g + s.',
    'Thurstone: sedam primarnih sposobnosti.',
    'Cattell: fluidna (novo) i kristalizirana (naučeno).',
    'Sternberg: analitička, kreativna, praktična.',
    'Gardner: više nezavisnih inteligencija.',
  ],

  connections: [
    { topic: 'Pojam i mjerenje inteligencije', why: 'Model određuje što će test mjeriti' },
    { topic: 'Sukobi, asertivnost i emocionalna inteligencija', why: 'Interpersonalna i intrapersonalna bliske su emocionalnoj inteligenciji' },
  ],
}

export const module05Inteligencija = {
  slug: 'inteligencija',
  title: 'Inteligencija',
  subtitle: 'Kvocijent, raspodjela, modeli te razvoj fluidne i kristalizirane',
  icon: '💡',
  color: '#fbbf24',
  colorDim: 'rgba(251,191,36,.08)',
  order: 5,
  chapters: [kvocijentInteligencije, modeliInteligencije],
}
