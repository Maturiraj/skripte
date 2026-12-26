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
    'Suvremeni test uspoređuje rezultat s normama odgovarajuće dobne skupine',
    'Na ljestvici s prosjekom 100 i standardnim odstupanjem 15 oko 68 % rezultata normalne raspodjele leži između 85 i 115',
    'Sam IQ nije dovoljan za dijagnozu intelektualnih teškoća',
    'Biološki čimbenici, životni uvjeti i kultura djeluju zajedno',
    'Dobar test je standardiziran, valjan, pouzdan i objektivan',
  ],

  quickConcept:
    'Dvoje učenika različite dobi ima IQ 100. Jesu li riješili jednak broj zadataka? Ne mora biti. Oboje su u sredini raspodjele svojih vršnjaka, a stariji učenik možda je rješavao teže zadatke.',

  theory: [
    {
      heading: 'Kako čitati raspodjelu',
      content:
        'Na vodoravnoj osi očitaj rezultat, a po visini krivulje vidi gdje su rezultati najgušće raspoređeni. Na drugom roku 2026. u zadatku 43 trebalo je smjestiti rezultate 100 i 135. Na ljestvici s prosjekom 100 i standardnim odstupanjem 15 rezultat 100 je u sredini, a 135 desno od 130, više od dva odstupanja iznad prosjeka. Nazive kategorija čitaj prema zadanoj podjeli.',
      table: {
        headers: ['Rezultat', 'Položaj na prikazanoj ljestvici'],
        rows: [
          ['70', 'Dva odstupanja ispod prosjeka. Oko 2,3 % rezultata je niže.'],
          ['85', 'Jedno odstupanje ispod prosjeka.'],
          ['100', 'Prosječan rezultat, vrh krivulje.'],
          ['115', 'Jedno odstupanje iznad prosjeka.'],
          ['130', 'Dva odstupanja iznad prosjeka. Oko 2,3 % rezultata je više.'],
          ['135', 'Vrlo visok rezultat, u školskoj podjeli područje darovitosti.'],
        ],
      },
    },
    {
      heading: 'Od Bineta do današnjih testova',
      content:
        'A. Binet i T. Simon izradili su 1905. prvi test kako bi u školi prepoznali djecu kojoj treba pomoć. W. Stern predložio je omjer mentalne i kronološke dobi. Taj omjer nema smisla kod odraslih jer mentalna dob ne raste cijeli život, pa današnji testovi, poput Wechslerovih, uspoređuju osobu s prosjekom njezine dobne skupine. Standardizacija osigurava jednake upute, uvjete i bodovanje. Baždarenjem se utvrđuju norme prema rezultatima referentne skupine. Iz suvremenog IQ-a ne računamo mentalnu dob. Za procjenu intelektualnih teškoća uz intelektualno funkcioniranje treba procijeniti i prilagodbeno ponašanje, primjerice razumijevanje novca, snalaženje u društvenim situacijama i samostalnu brigu o sebi. Značajna ograničenja u oba područja moraju potjecati iz razvojnog razdoblja.',
      table: null,
    },
    {
      heading: 'Nasljeđe, okolina i kultura',
      content:
        'Veća prosječna sličnost rezultata jednojajčanih nego dvojajčanih blizanaca u usporedivim uvjetima ide u prilog genetskom utjecaju. Ne određuje ishod pojedinog djeteta. Na razvoj djeluju i prehrana, zdravlje, školovanje te prilike za učenje. Zadatak s lokalnim izrekama može uz zaključivanje mjeriti poznavanje kulture.',
      table: {
        headers: ['Usporedba', 'Što uzeti u obzir'],
        rows: [
          ['Dob i vrsta sposobnosti', 'Brzina rješavanja novih problema može s dobi opadati dok stečeno znanje ostaje očuvano ili raste.'],
          ['Spol', 'Prosječni rezultati opće inteligencije žena i muškaraca vrlo su slični. U pojedinim sposobnostima prosjeci se mogu razlikovati, ali raspodjele se preklapaju.'],
          ['Pripadnost skupini', 'Provjeri jezik, pristup obrazovanju i prikladnost normi. Iz prosjeka skupine ne možeš predvidjeti rezultat pojedinca.'],
        ],
      },
    },
  ],

  maturaPattern:
    'Najprije prepoznaj vrstu podatka. Ako su zadane mentalna i kronološka dob, računaj omjer. Ako je zadana raspodjela, označi prosjek i očitaj udaljenost rezultata od njega.',

  taskPatterns: [
    {
      pattern: 'Izračunaj IQ ili mentalnu dob',
      howToSolve: 'Uvrsti u IQ = MD / KD · 100. Ako je poznat IQ, onda je MD = IQ · KD / 100. Provjeri smisao: ako je MD manja od KD, IQ mora biti ispod 100.',
    },
    {
      pattern: 'S kim se uspoređuje rezultat testa?',
      howToSolve: 'S normama dobne skupine za koju je test baždaren.',
    },
  ],

  shortcuts: [
    '➗ Mentalna gore, kronološka dolje: „M iznad K”',
    '🔔 Zvono: puno u sredini, malo na rubovima',
    '👯 Sličnost parova u uzorku ne određuje rezultat pojedinca.',
  ],

  formulas: [
    { label: 'Omjerni kvocijent inteligencije', formula: 'IQ = MD / KD · 100', desc: 'MD = mentalna dob, KD = kronološka dob' },
    { label: 'Mentalna dob', formula: 'MD = IQ · KD / 100', desc: 'Samo za povijesni omjerni IQ' },
  ],

  tasks: [
    {
      q: 'U povijesnom testu osmogodišnje dijete postiže rezultat tipičan za desetogodišnjake. Izračunaj omjerni IQ. Možeš li istu formulu primijeniti na suvremeni dobno normirani rezultat?',
      steps: ['Mentalna dob je 10 godina, kronološka 8.', 'IQ = 10 / 8 · 100 = 125.', 'Suvremeni rezultat opisuje položaj u dobnoj skupini, a ne omjer dobi.'],
      answer: 'Omjerni IQ iznosi 125. Iz suvremenog rezultata ne može se na taj način izračunati mentalna dob.',
    },
    {
      q: 'Učenici koji su tek počeli učiti hrvatski slabije rješavaju analogije s hrvatskim poslovicama. Dokazuje li to slabije zaključivanje? Predloži provjeru.',
      steps: ['Izdvoji što zadatak traži osim zaključivanja. Treba razumjeti preneseno značenje poslovica.', 'Usporedi izvedbu na primjereno normiranim neverbalnim analogijama uz razumljive upute.', 'Ako se razlika smanji, to podupire ulogu jezičnog iskustva. I neverbalni zadaci mogu ovisiti o iskustvu.'],
      answer: 'Ne. Poznavanje jezika i kulture može utjecati na rezultat. Usporedi ga s izvedbom na slikovnim analogijama.',
    },
  ],

  mistakes: [
    '❌ Zamjena brojnika i nazivnika. Mentalna dob ide u brojnik.',
    '❌ Zaključak da IQ 70 sam dokazuje intelektualne teškoće. Nedostaje procjena prilagodbenog ponašanja i podataka o razvoju.',
    '❌ Uspoređivanje s najboljim u skupini umjesto s dobnim normama.',
    '❌ Zaključak da nasljednost znači nepromjenjivost. Uvjeti razvoja također utječu na sposobnosti.',
  ],

  quiz: [
    {
      q: 'Dijete od 10 godina ima mentalnu dob 7 godina. Koliki je povijesni omjerni IQ?',
      opts: ['143', '70', '107', '30'],
      answer: 1,
      exp: '7 / 10 · 100 = 70.',
    },
    {
      q: 'Jednojajčani blizanci u uzorku imaju sličnije rezultate od dvojajčanih odraslih u usporedivim uvjetima. Što nalaz podupire?',
      opts: ['školovanje nema učinka', 'svaki par ima jednake rezultate', 'sve su razlike nasljedne', 'genetski čimbenici pridonose razlikama'],
      answer: 3,
      exp: 'Jednojajčani blizanci genetski su sličniji. Nalaz podupire utjecaj nasljeđa, ali ne isključuje djelovanje okoline.',
    },
    {
      q: 'Rezultat tridesetogodišnjakinje na testu inteligencije uspoređuje se s:',
      opts: ['normama odgovarajuće dobne skupine', 'najboljim rezultatom u skupini', 'prosjekom svih koji su taj dan rješavali test', 'rezultatom njezinih roditelja'],
      answer: 0,
      exp: 'Norme opisuju raspodjelu rezultata referentne skupine. Prosjek je samo jedan njezin pokazatelj.',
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
    'Za dijagnozu nije dovoljan sam IQ.',
    'Razvoj ovisi o međudjelovanju nasljeđa i okoline.',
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
