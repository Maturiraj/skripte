/**
 * Informatika · Modul 06: Pisanje programa (produženi odgovor)
 * Ishodi kataloga 2026./2027.: INF SŠ B.1.1., B.1.2., B.1.3.
 * Zadatci 34., 35. i 36. zajedno nose 9 od 50 bodova.
 */

// ─── Poglavlje 1: Kornjačina grafika ─────────────────────────────────────────
const kornjacinaGrafika = {
  slug: 'kornjacina-grafika',
  title: 'Kornjačina grafika',
  subtitle: 'Modul crtaj: kutovi, petlje i pomicanje olovke',
  duration: '25 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 1,
  catalogOutcomes: ['B.1.1.', 'B.1.3.'],

  mustKnow: [
    'Olovka je na početku u sredini ekrana, spuštena i okrenuta udesno',
    'naprijed(x) crta crtu u smjeru u kojemu olovka gleda',
    'udesno(kut) i ulijevo(kut) samo okreću olovku, ne pomiču je',
    'Pravilni n-terokut: kut okretanja je 360 : n (vanjski kut)',
    'Kvadrat 90°, jednakostranični trokut 120°, šesterokut 60°',
    'Nazivi funkcija zadani su u zadatku: koristi točno te, slovo po slovo',
  ],

  quickConcept:
    'Zamisli da hodaš po crti i u svakome vrhu se okreneš. Kad obiđeš cijeli lik, okrenuo si se ukupno 360°. Zato se kod pravilnoga lika u svakome vrhu okrećeš za 360 : n, a ne za kut koji vidiš unutar lika.',

  theory: [
    {
      heading: 'Osnovni likovi',
      content: 'Smjer okretanja određuje na kojoj je strani lik. Ako olovka gleda udesno i okrećeš se ulijevo, lik nastaje iznad početne točke. Ako se okrećeš udesno, nastaje ispod nje.',
      code: {
        python: `a = int(input())
for i in range(4):
    naprijed(a)
    udesno(90)`,
        cpp: `int a, i;
cin >> a;
for (i = 0; i < 4; i++) {
    naprijed(a);
    udesno(90);
}`,
      },
      table: {
        headers: ['Početna točka kvadrata', 'Naredbe u petlji'],
        rows: [
          ['gornji lijevi kut', 'naprijed(a), udesno(90)'],
          ['donji lijevi kut', 'naprijed(a), ulijevo(90)'],
          ['donji desni kut', 'ulijevo(90), naprijed(a)'],
          ['gornji desni kut', 'udesno(90), naprijed(a)'],
        ],
      },
    },
    {
      heading: 'Složeni lik s gotovom funkcijom',
      content:
        'U drugome dijelu zadatka često je zadana funkcija kvadrat(točaka). Tada ne crtaš stranice, nego se samo pomičeš od početne točke jednoga kvadrata do početne točke sljedećega. Važno je kamo olovka gleda nakon poziva; to piše u opisu funkcije.',
      code: {
        python: `a = int(input())
for i in range(3):
    kvadrat(a)
    naprijed(a)`,
        cpp: `int a, i;
cin >> a;
for (i = 0; i < 3; i++) {
    kvadrat(a);
    naprijed(a);
}`,
      },
      table: null,
    },
  ],

  maturaPattern:
    'To je 34. zadatak u ispitima od 2023. nadalje i nosi 3 boda: 1 za prvi podzadatak (kut ili jednostavan lik) i 2 za složeniji crtež. Prema katalogu se posebno boduje ispravno crtanje, a posebno učitavanje duljine i skrivanje olovke kad se traži.',

  taskPatterns: [
    {
      pattern: 'Nacrtaj kvadrat počevši od zadanoga vrha',
      howToSolve: 'Na papiru označi vrh i strelicu udesno. Ako prva stranica ide udesno, prvo je naprijed. Ako ide gore ili dolje, prvo se okreni.',
    },
    {
      pattern: 'Lik od više jednakih dijelova',
      howToSolve: 'Napiši naredbe za jedan dio, zatim pomak do početka sljedećega. Provjeri gleda li olovka na kraju kao na početku; tek tada sve stavi u petlju.',
    },
  ],

  shortcuts: [
    '🐢 Kut okretanja = 360 : n',
    '✏️ Prekid u crtežu: digni_olovku(), pomak, spusti_olovku()',
    '↩️ Nakon svakoga dijela vrati smjer na početni',
  ],

  formulas: [
    { label: 'Kut okretanja', formula: '360° : n', desc: 'n = broj stranica pravilnoga lika' },
    { label: 'Iz unutarnjega kuta', formula: '180° − unutarnji kut', desc: 'Trokut: 180 − 60 = 120' },
  ],

  tasks: [
    {
      q: 'Napiši program koji učitava duljinu a i broj stepenica n te crta stepenice koje se uspinju udesno. Svaka se sastoji od vodoravne i okomite crte duljine a.',
      steps: [
        'Jedna stepenica: vodoravno naprijed(a), okret ulijevo, okomito naprijed(a)',
        'Olovka sada gleda gore, pa je okreni udesno da bude kao na početku',
        'Ta četiri koraka ponovi n puta',
      ],
      answer: 'Program je u nastavku.',
      solutionCode: {
        python: `a = int(input())
n = int(input())
for i in range(n):
    naprijed(a)
    ulijevo(90)
    naprijed(a)
    udesno(90)`,
        cpp: `int a, n, i;
cin >> a >> n;
for (i = 0; i < n; i++) {
    naprijed(a);
    ulijevo(90);
    naprijed(a);
    udesno(90);
}`,
      },
    },
    {
      q: 'Napiši program koji učitava broj stranica n i duljinu a te crta pravilni n-terokut. Na kraju sakrij olovku.',
      steps: ['Kut okretanja je 360 / n', 'n puta: naprijed(a), pa okret', 'Nakon petlje sakrij_olovku()'],
      answer: 'Program je u nastavku.',
      solutionCode: {
        python: `n = int(input())
a = int(input())
for i in range(n):
    naprijed(a)
    ulijevo(360 / n)
sakrij_olovku()`,
        cpp: `int n, a, i;
cin >> n >> a;
for (i = 0; i < n; i++) {
    naprijed(a);
    ulijevo(360.0 / n);
}
sakrij_olovku();`,
      },
    },
    {
      q: 'Funkcija kvadrat(x) crta kvadrat počevši od gornjega lijevog kuta i vraća olovku u početnu točku, okrenutu udesno. Nacrtaj tri kvadrata stranice a u istome retku, s razmakom a između susjednih.',
      steps: [
        'Od početka jednoga do početka sljedećega kvadrata je a (kvadrat) + a (razmak) = 2 · a',
        'Pomak se ne smije vidjeti, pa olovku treba dignuti',
        'Prije sljedećega kvadrata olovku treba spustiti',
      ],
      answer: 'Program je u nastavku.',
      solutionCode: {
        python: `a = int(input())
for i in range(3):
    kvadrat(a)
    digni_olovku()
    naprijed(2 * a)
    spusti_olovku()`,
        cpp: `int a, i;
cin >> a;
for (i = 0; i < 3; i++) {
    kvadrat(a);
    digni_olovku();
    naprijed(2 * a);
    spusti_olovku();
}`,
      },
    },
  ],

  mistakes: [
    '❌ Okret za 60° kod trokuta: 60° je unutarnji kut, okreće se za 120°',
    '❌ Zaboravljen zadnji okret u dijelu: sljedeći dio krene u krivome smjeru',
    '❌ Zadana stranica 100 umjesto učitane a',
    '❌ Vlastiti nazivi funkcija (forward, left) umjesto onih iz zadatka',
    '❌ Zaboravljeno skrivanje olovke kad se izričito traži',
  ],

  quiz: [
    {
      q: 'Za koliko se stupnjeva olovka okreće pri crtanju pravilnoga osmerokuta?',
      opts: ['135', '80', '45', '60'],
      answer: 2,
      exp: '360 : 8 = 45. Unutarnji kut je 135.',
    },
    {
      q: 'Što crta petlja koja 3 puta ponavlja naprijed(50), ulijevo(120)?',
      opts: ['tri usporedne crte', 'pola šesterokuta', 'jednakostranični trokut', 'kvadrat bez stranice'],
      answer: 2,
      exp: '3 · 120° = 360°, pa se lik zatvara u jednakostranični trokut.',
    },
    {
      q: 'Olovka gleda udesno. Kojim naredbama crtaš crtu prema dolje?',
      opts: ['ulijevo(90), naprijed(a)', 'udesno(90), naprijed(a)', 'naprijed(a), udesno(90)', 'udesno(180), naprijed(a)'],
      answer: 1,
      exp: 'Okret udesno za 90° okreće olovku prema dolje, a zatim se crta.',
    },
  ],

  ultraSummary: [
    'Početak: sredina ekrana, gleda udesno',
    'Kut okretanja = 360 : n',
    'Jedan dio + pomak + povrat smjera, pa petlja',
    'Digni olovku kad se pomak ne smije vidjeti',
    'Učitaj a i koristi zadane nazive funkcija',
  ],

  connections: [
    { topic: 'Petlja for', why: 'Svaki pravilni lik je petlja s poznatim brojem ponavljanja' },
    { topic: 'Ugniježđene petlje', why: 'Red kvadrata bez gotove funkcije traži dvije petlje' },
  ],
}

// ─── Poglavlje 2: Program s grananjem ────────────────────────────────────────
const programSGrananjem = {
  slug: 'program-s-grananjem',
  title: 'Program iz priče: računanje i grananje',
  subtitle: 'Od teksta do ulaza, uvjeta i ispisa',
  duration: '25 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 2,
  catalogOutcomes: ['B.1.1.', 'B.1.2.', 'B.1.3.'],

  mustKnow: [
    'Prije pisanja odredi: što se učitava, što se računa, što se ispisuje',
    'Podatke zadane u tekstu (cijena, ograničenje) upiši u program, ne učitavaj ih',
    'Realne veličine (novac, masa) učitaj kao float',
    'Broj grana jednak je broju različitih ishoda u priči',
    'Tekst u ispisu prepiši točno kako je zadan',
    'Zadatak se boduje djelomično: piši i kad nisi siguran u cijelo rješenje',
  ],

  quickConcept:
    'Priča je preduga da bi se odmah pisao kôd. Podvuci „učitava” i „ispisuje”: to su prvi i zadnji redak programa. Sve između njih je račun i odluka. Kad to troje razdvojiš, program se gotovo sam napiše.',

  theory: [
    {
      heading: 'Plan u četiri koraka',
      content: 'Isti plan vrijedi za svaki zadatak produženoga odgovora.',
      table: {
        headers: ['Korak', 'Pitanje', 'Primjer: ulaznice'],
        rows: [
          ['1. Ulaz', 'Što program učitava i kojega je tipa?', 'broj osoba (int)'],
          ['2. Račun', 'Što treba izračunati prije odluke?', 'cijena = n * 6'],
          ['3. Odluka', 'Koliko ima ishoda i gdje su granice?', 'isplati li se skupna karta'],
          ['4. Ispis', 'Što i kojim redom?', 'najmanji iznos'],
        ],
      },
    },
    {
      heading: 'Provjera prije predaje',
      content:
        'Kroz program provuci tri ulaza: jedan za svaku granu te jedan točno na granici. Granica je mjesto gdje se gubi najviše bodova: ako piše „barem 20”, isprobaj upravo 20.',
      table: null,
    },
  ],

  maturaPattern:
    'Najčešće je to 35. zadatak (3 boda): kratka priča s novcem, udaljenošću ili količinom i dva do tri moguća ishoda. U katalogu se bodovi dijele po dijelovima programa, npr. unos, uvjet i ispis, pa se i nepotpuno rješenje isplati napisati.',

  taskPatterns: [
    {
      pattern: 'Isplati li se ova ili ona ponuda?',
      howToSolve: 'Izračunaj obični iznos, pa ga u grananju zamijeni povoljnijim ako vrijede uvjeti. Ispis je samo jedan, na kraju.',
    },
    {
      pattern: 'Dovoljno je / nedostaje / nema dovoljno',
      howToSolve: 'Kreni od najpovoljnijega ishoda prema najlošijemu s if – elif – else. Tako u svakoj grani znaš da prethodni uvjet nije vrijedio.',
    },
  ],

  shortcuts: [
    '📝 Podvuci: učitava, ispisuje, ako, najmanje, najviše',
    '💶 Novac → float',
    '✅ Za svaku granu jedan testni ulaz',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Ulaznica za bazen stoji 6 €. Obiteljska karta stoji 15 € i vrijedi za najviše 4 osobe. Napiši program koji učitava broj osoba u skupini (skupina kupuje ili pojedinačne ulaznice ili jednu obiteljsku) i ispisuje najmanji iznos koji treba platiti.',
      steps: [
        'Ulaz: n (int)',
        'Račun: pojedinačno n * 6',
        'Odluka: obiteljska vrijedi ako je n <= 4 i isplati se ako je pojedinačno skuplje od 15',
        'Provjera: 2 → 12, 3 → 15, 5 → 30',
      ],
      answer: 'za 3 osobe ispisuje 15',
      solutionCode: {
        python: `n = int(input())
cijena = n * 6
if n <= 4 and cijena > 15:
    cijena = 15
print(cijena)`,
        cpp: `int n, cijena;
cin >> n;
cijena = n * 6;
if (n <= 4 && cijena > 15)
    cijena = 15;
cout << cijena;`,
      },
    },
    {
      q: 'Lovro pakira jabuke u kutije od 12 komada. Program učitava broj jabuka. Ako može napuniti barem jednu kutiju, ispisuje broj punih kutija i broj preostalih jabuka, a inače ispisuje PREMALO i koliko jabuka nedostaje do pune kutije.',
      steps: ['Punih kutija: n // 12, preostalo: n % 12', 'Uvjet za barem jednu kutiju: n >= 12', 'Nedostaje: 12 − n', 'Provjera: 30 → 2 6, 12 → 1 0, 7 → PREMALO 5'],
      answer: 'za 30 ispisuje 2 6',
      solutionCode: {
        python: `n = int(input())
if n >= 12:
    print(n // 12, n % 12)
else:
    print('PREMALO', 12 - n)`,
        cpp: `int n;
cin >> n;
if (n >= 12)
    cout << n / 12 << " " << n % 12;
else
    cout << "PREMALO " << 12 - n;`,
      },
    },
    {
      q: 'Iva vozi od kuće do mora. Program učitava udaljenost u kilometrima, potrošnju automobila u litrama na 100 km i količinu goriva u spremniku. Ako goriva ima dovoljno za put u oba smjera, ispisuje POVRATNO, ako ima samo za jedan smjer, ispisuje U JEDNOM SMJERU, a inače ispisuje koliko litara nedostaje do mora.',
      steps: ['Sva tri podatka mogu biti realna', 'Potrebno za jedan smjer: p = km * l / 100', 'Tri ishoda, od najpovoljnijega: g >= 2 * p, g >= p, inače', 'Nedostaje p − g'],
      answer: 'za 250, 6 i 20 ispisuje U JEDNOM SMJERU (treba 15 l za jedan smjer)',
      solutionCode: {
        python: `km = float(input())
l = float(input())
g = float(input())
p = km * l / 100
if g >= 2 * p:
    print('POVRATNO')
elif g >= p:
    print('U JEDNOM SMJERU')
else:
    print(p - g)`,
        cpp: `float km, l, g, p;
cin >> km >> l >> g;
p = km * l / 100;
if (g >= 2 * p)
    cout << "POVRATNO";
else if (g >= p)
    cout << "U JEDNOM SMJERU";
else
    cout << p - g;`,
      },
    },
  ],

  mistakes: [
    '❌ Učitavanje podatka koji je već zadan u tekstu (npr. cijena ulaznice)',
    '❌ int za novac: 2,50 € postaje pogreška ili 2',
    '❌ Krivi redoslijed uvjeta: ako prvo pitaš g >= p, nikad ne dođeš do povratnoga puta',
    '❌ Ispis varijable pod navodnicima: print("cijena") ispisuje riječ, ne broj',
    '❌ Prazan odgovor: i samo ispravan unos može donijeti bod',
  ],

  quiz: [
    {
      q: '„Program učitava broj sati i ispisuje cijenu. Sat stoji 2 €.” Koliko podataka program učitava?',
      opts: ['nijedan', 'dva', 'jedan', 'tri'],
      answer: 2,
      exp: 'Učitava se samo broj sati. Cijena sata zadana je i upisuje se u program.',
    },
    {
      q: 'Dostava je besplatna za račun od najmanje 40 €. Koji ulaz najbolje provjerava granicu?',
      opts: ['0', '39', '40', '100'],
      answer: 2,
      exp: 'Točno na granici vidi se je li upisano >= ili pogrešno >.',
    },
    {
      q: 'Zašto se u nizu if – elif najprije provjerava stroži uvjet?',
      opts: ['inače bi blaži uvjet uhvatio i te slučajeve', 'program je tada kraći', 'tako traži Python', 'redoslijed nije važan'],
      answer: 0,
      exp: 'Tko ispunjava stroži uvjet, ispunjava i blaži, pa bi se izvela kriva grana.',
    },
  ],

  ultraSummary: [
    'Ulaz → račun → odluka → ispis',
    'Zadane vrijednosti upiši, tražene učitaj',
    'Novac i mjere su float',
    'Od najstrožega uvjeta prema else',
    'Testiraj svaku granu i granicu',
  ],

  connections: [
    { topic: 'Grananje', why: 'Isti obrasci, samo ih sada pišeš' },
    { topic: 'Logički uvjet iz teksta', why: 'Prevođenje rečenice u uvjet' },
  ],
}

// ─── Poglavlje 3: Program s petljom ──────────────────────────────────────────
const programSPetljom = {
  slug: 'program-s-petljom',
  title: 'Program iz priče: petlja',
  subtitle: 'Zbrajanje, brojenje i unos dok ne bude ispunjen uvjet',
  duration: '28 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 3,
  catalogOutcomes: ['B.1.1.', 'B.1.3.'],

  mustKnow: [
    'Poznat broj unosa („za svaki dan”, „deset fotografija”) → for',
    'Nepoznat broj unosa („dok ne skupi”, „završava kada”) → while',
    'Početne vrijednosti idu prije petlje, ispis poslije nje',
    'Redoslijed u petlji: učitaj, obradi, prebroji',
    'Uvjet petlje while suprotan je uvjetu završetka: završava kad je zbroj >= 20 → while zbroj < 20',
    'Prosjek = zbroj : broj; prije dijeljenja provjeri da broj nije 0',
  ],

  quickConcept:
    'Program s petljom ima tri dijela: pripremu, ponavljanje i zaključak. Priprema postavi brojače na početak, ponavljanje obradi po jedan podatak, a zaključak ispiše rezultat. Svaki dio ima svoje mjesto i svoj bod.',

  theory: [
    {
      heading: 'Kostur s petljom for',
      content: 'Učitava n brojeva te ispisuje prosjek i broj onih većih od 30. Zamijeni uvjet i dobit ćeš rješenje za velik broj zadataka.',
      code: {
        python: `n = int(input())
zbroj = 0
br = 0
for i in range(n):
    t = float(input())
    zbroj = zbroj + t
    if t > 30:
        br = br + 1
print(zbroj / n, br)`,
        cpp: `int n, i, br = 0;
float t, zbroj = 0;
cin >> n;
for (i = 0; i < n; i++) {
    cin >> t;
    zbroj = zbroj + t;
    if (t > 30)
        br = br + 1;
}
cout << zbroj / n << " " << br;`,
      },
      table: null,
    },
    {
      heading: 'Kostur s petljom while',
      content: 'Unos traje dok zbroj ne dosegne cilj. Ako postoje dva razloga za kraj, npr. 150 bodova ili 20 strijela, u uvjetu petlje oba moraju još trajati: while bodovi < 150 and strijele < 20.',
      code: {
        python: `cilj = int(input())
zbroj = 0
br = 0
while zbroj < cilj:
    x = int(input())
    zbroj = zbroj + x
    br = br + 1
print(br, zbroj - cilj)`,
        cpp: `int cilj, zbroj = 0, br = 0, x;
cin >> cilj;
while (zbroj < cilj) {
    cin >> x;
    zbroj = zbroj + x;
    br = br + 1;
}
cout << br << " " << zbroj - cilj;`,
      },
      table: null,
    },
  ],

  maturaPattern:
    'Najčešće 36. zadatak, za 3 boda. Program učitava niz podataka, nešto zbraja ili broji i na kraju ispisuje jednu ili dvije vrijednosti. U primjeru iz kataloga po 1 bod nose: unos s petljom, uvjet u petlji te početna vrijednost s ispisom.',

  taskPatterns: [
    {
      pattern: '„Unos završava kada…”',
      howToSolve: 'Napiši uvjet završetka, zatim ga okreni: to je uvjet uz while. Učitavanje stavi u petlju, a brojač povećaj u svakome prolazu.',
    },
    {
      pattern: 'Stanje koje se mijenja iz dana u dan',
      howToSolve: 'Jedna varijabla čuva trenutačno stanje. U svakome prolazu dodaj ono što je došlo i oduzmi ono što je otišlo. Ukupne količine zbrajaj u zasebnim varijablama.',
    },
  ],

  shortcuts: [
    '🧱 Priprema → petlja → ispis',
    '🔄 Završava kad A → while not A',
    '↔️ „ili” u završetku postaje and u uvjetu petlje',
  ],

  formulas: [
    { label: 'Prosjek', formula: 'zbroj / broj', desc: 'U C++-u barem jedna vrijednost mora biti realna' },
  ],

  tasks: [
    {
      q: 'Ema štedi za bicikl. Program učitava cijenu bicikla, a zatim iz tjedna u tjedan ušteđeni iznos (cijeli brojevi) dok ne skupi dovoljno. Ispisuje broj tjedana i koliko joj novca ostaje nakon kupnje.',
      steps: ['Broj tjedana nije poznat → while', 'Završava kad je zbroj >= cijena, pa je uvjet zbroj < cijena', 'Brojač raste u svakome prolazu', 'Provjera: 100, pa 40, 35, 30 → 3 tjedna, ostaje 5'],
      answer: 'za 100 i unose 40, 35, 30 ispisuje 3 5',
      solutionCode: {
        python: `cijena = int(input())
zbroj = 0
tjedana = 0
while zbroj < cijena:
    iznos = int(input())
    zbroj = zbroj + iznos
    tjedana = tjedana + 1
print(tjedana, zbroj - cijena)`,
        cpp: `int cijena, iznos, zbroj = 0, tjedana = 0;
cin >> cijena;
while (zbroj < cijena) {
    cin >> iznos;
    zbroj = zbroj + iznos;
    tjedana = tjedana + 1;
}
cout << tjedana << " " << zbroj - cijena;`,
      },
    },
    {
      q: 'U knjižnici je na početku k knjiga. Program učitava k i broj dana n, zatim za svaki dan broj posuđenih i broj vraćenih knjiga. Ispisuje koliko je knjiga ukupno posuđeno i koliko ih je u knjižnici na kraju.',
      steps: ['Broj dana poznat → for', 'Stanje: k = k − p + v', 'Ukupno posuđeno zbraja se zasebno', 'Provjera: 50, 2 dana: (10, 4), (6, 9) → posuđeno 16, stanje 47'],
      answer: 'za navedeni primjer ispisuje 16 47',
      solutionCode: {
        python: `k = int(input())
n = int(input())
ukupno = 0
for i in range(n):
    p = int(input())
    v = int(input())
    ukupno = ukupno + p
    k = k - p + v
print(ukupno, k)`,
        cpp: `int k, n, p, v, i, ukupno = 0;
cin >> k >> n;
for (i = 0; i < n; i++) {
    cin >> p >> v;
    ukupno = ukupno + p;
    k = k - p + v;
}
cout << ukupno << " " << k;`,
      },
    },
    {
      q: 'Dizalo smije nositi najviše 400 kg ili najviše 6 osoba. Program učitava mase osoba jednu po jednu dok ukupna masa ne dosegne barem 400 kg ili dok ne uđe 6 osoba. Ispisuje broj osoba i masu najteže osobe.',
      steps: [
        'Dva uvjeta završetka spojena s „ili”: masa >= 400 ili osoba == 6',
        'Uvjet petlje je suprotan: masa < 400 and osoba < 6',
        'Najteža kreće od 0 jer su mase pozitivne',
        'Provjera: 90, 110, 85, 120 → zbroj 405, 4 osobe, najteža 120',
      ],
      answer: 'za navedeni primjer ispisuje 4 120',
      solutionCode: {
        python: `masa = 0
osoba = 0
najteza = 0
while masa < 400 and osoba < 6:
    m = int(input())
    masa = masa + m
    osoba = osoba + 1
    if m > najteza:
        najteza = m
print(osoba, najteza)`,
        cpp: `int masa = 0, osoba = 0, najteza = 0, m;
while (masa < 400 && osoba < 6) {
    cin >> m;
    masa = masa + m;
    osoba = osoba + 1;
    if (m > najteza)
        najteza = m;
}
cout << osoba << " " << najteza;`,
      },
    },
  ],

  mistakes: [
    '❌ Uvjet završetka prepisan u while: petlja while zbroj >= cijena ne bi se izvela nijednom',
    '❌ „ili” ostavljen kao or u uvjetu petlje: petlja traje predugo',
    '❌ Početna vrijednost unutar petlje: zbroj se u svakome prolazu briše',
    '❌ Učitavanje samo prije petlje: svaki prolaz obrađuje isti broj',
    '❌ Ispis uvučen u petlju: ispisuje se više puta',
  ],

  quiz: [
    {
      q: 'Unos završava kad se upiše 0 ili kad ima 10 brojeva. Koji je uvjet petlje?',
      opts: ['x == 0 or br == 10', 'x != 0 or br < 10', 'x != 0 and br > 10', 'x != 0 and br < 10'],
      answer: 3,
      exp: 'Suprotno od „A ili B” je „ne A i ne B”.',
    },
    {
      q: 'Gdje pripada naredba br = 0 ako brojimo koliko je učenika položilo?',
      opts: ['na početak tijela petlje', 'prije petlje', 'u if', 'nakon petlje'],
      answer: 1,
      exp: 'U petlji bi se brojač vraćao na 0 u svakome prolazu.',
    },
    {
      q: '„Učitaj ocjene 25 učenika i ispiši prosjek.” Koja je petlja najprikladnija?',
      opts: ['for', 'while', 'nije potrebna', 'dvije ugniježđene'],
      answer: 0,
      exp: 'Broj ponavljanja (25) unaprijed je poznat.',
    },
  ],

  ultraSummary: [
    'Poznat broj → for, nepoznat → while',
    'Priprema prije petlje, ispis poslije',
    'Uvjet za while je suprotan završetku',
    '„ili” u završetku → and u petlji',
    'Učitaj – obradi – prebroji u svakome prolazu',
  ],

  connections: [
    { topic: 'Petlja while', why: 'Uvjet i brojenje prolaza' },
    { topic: 'Djeljivost i tipični algoritmi', why: 'Najmanji, najveći i zastavica kao gotove kockice' },
  ],
}

export const module06PisanjePrograma = {
  slug: 'pisanje-programa',
  title: 'Pisanje programa',
  subtitle: 'Zadatci produženoga odgovora: crtanje, grananje i petlje',
  icon: '✍️',
  color: '#f87171',
  colorDim: 'rgba(248,113,113,.08)',
  order: 6,
  chapters: [kornjacinaGrafika, programSGrananjem, programSPetljom],
}
