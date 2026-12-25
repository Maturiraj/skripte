/**
 * Informatika · Modul 05: Petlje i algoritmi
 * Ishod kataloga 2026./2027.: INF SŠ B.1.3.
 */

// ─── Poglavlje 1: Petlja for ─────────────────────────────────────────────────
const petljaFor = {
  slug: 'petlja-for',
  title: 'Petlja for',
  subtitle: 'Poznat broj ponavljanja, range, zbroj, umnožak i brojač',
  duration: '22 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 1,
  catalogOutcomes: ['B.1.3.'],

  mustKnow: [
    'range(n): 0, 1, …, n − 1, dakle n ponavljanja',
    'range(p, k): od p do k − 1; gornja granica nije uključena',
    'range(p, k, korak): p, p + korak, … dok je manje od k',
    'C++: for (i = p; i < k; i++) odgovara range(p, k)',
    'Zbroj kreće od 0, umnožak od 1, brojač od 0',
    'Broj ponavljanja za range(p, k) je k − p',
  ],

  quickConcept:
    'Petlja for je lista zadataka s poznatim brojem stavki. Varijabla i redom poprima vrijednosti iz raspona, a tijelo se izvrši za svaku. Na papiru napravi redak za svaki i i nemoj preskakati.',

  theory: [
    {
      heading: 'Rasponi u oba jezika',
      content: 'Prije nego što kreneš računati, ispiši sve vrijednosti koje i poprima. To traje pet sekundi, a sprječava najčešću pogrešku.',
      table: {
        headers: ['Python', 'C++', 'Vrijednosti i'],
        rows: [
          ['range(4)', 'for (i = 0; i < 4; i++)', '0, 1, 2, 3'],
          ['range(1, 5)', 'for (i = 1; i < 5; i++)', '1, 2, 3, 4'],
          ['range(1, n + 1)', 'for (i = 1; i <= n; i++)', '1, …, n'],
          ['range(10, 30, 5)', 'for (i = 10; i < 30; i += 5)', '10, 15, 20, 25'],
          ['range(5, 0, -1)', 'for (i = 5; i > 0; i--)', '5, 4, 3, 2, 1'],
        ],
      },
    },
    {
      heading: 'Zbroj, umnožak i brojač',
      content: 'Tri obrasca od kojih se slaže većina programa. Brojač raste za 1, zbroj za vrijednost, a umnožak se množi.',
      code: {
        python: `n = int(input())
zbroj = 0
umnozak = 1
parnih = 0
for i in range(1, n + 1):
    zbroj = zbroj + i
    umnozak = umnozak * i
    if i % 2 == 0:
        parnih = parnih + 1
print(zbroj, umnozak, parnih)`,
        cpp: `int n, i, zbroj = 0, umnozak = 1, parnih = 0;
cin >> n;
for (i = 1; i <= n; i++) {
    zbroj = zbroj + i;
    umnozak = umnozak * i;
    if (i % 2 == 0)
        parnih = parnih + 1;
}
cout << zbroj << " " << umnozak << " " << parnih;`,
      },
      table: null,
    },
  ],

  maturaPattern:
    'Traži se vrijednost jedne ili dviju varijabli nakon petlje s tri do šest prolaza (1 + 1 bod). Čest je oblik „program učitava redom brojeve…”, u kojemu se zadani niz provlači kroz grananje unutar petlje.',

  taskPatterns: [
    {
      pattern: 'Vrijednost varijable nakon petlje',
      howToSolve: 'Ispiši vrijednosti i, napravi stupac za svaku varijablu i popuni redak po prolazu. Uvjet unutar petlje provjeri u svakome prolazu ispočetka.',
    },
    {
      pattern: 'Program redom učitava zadane brojeve',
      howToSolve: 'Brojeve napiši u prvi stupac. Za svaki odredi u koju granu ide i ažuriraj samo tu varijablu. Zadnja vrijednost učitane varijable ostaje zadnji broj.',
    },
  ],

  shortcuts: [
    '🚫 Gornja granica u range nikad nije uključena',
    '0️⃣ zbroj = 0, umnožak = 1',
    '🔁 range(3) = tri prolaza, bez obzira na to koristi li se i',
  ],

  formulas: [
    { label: 'Broj prolaza', formula: 'k − p', desc: 'Za range(p, k) s korakom 1' },
    { label: 'Zbroj 1 do n', formula: 'n · (n + 1) / 2', desc: 'Brza kontrola rezultata' },
  ],

  tasks: [
    {
      q: 'Koje su vrijednosti a i b nakon petlje?',
      code: {
        python: `a = 2
b = 9
for i in range(4, 7):
    a = a + i
    b = b - a % 3`,
        cpp: `int a = 2, b = 9, i;
for (i = 4; i < 7; i++) {
    a = a + i;
    b = b - a % 3;
}`,
      },
      steps: ['i poprima 4, 5, 6', 'i = 4: a = 6, b = 9 − 0 = 9', 'i = 5: a = 11, b = 9 − 2 = 7', 'i = 6: a = 17, b = 7 − 2 = 5'],
      answer: 'a = 17, b = 5',
    },
    {
      q: 'Program redom učitava 18, 7, 25, 40, 11. Koje su vrijednosti p i q na kraju?',
      code: {
        python: `p = 0
q = 0
for i in range(5):
    x = int(input())
    if x % 5 == 0:
        p = p + x // 5
    else:
        q = q + x % 5`,
        cpp: `int p = 0, q = 0, x, i;
for (i = 0; i < 5; i++) {
    cin >> x;
    if (x % 5 == 0)
        p = p + x / 5;
    else
        q = q + x % 5;
}`,
      },
      steps: ['18: ostatak 3 → q = 3', '7: ostatak 2 → q = 5', '25: djeljiv → p = 5', '40: djeljiv → p = 13', '11: ostatak 1 → q = 6'],
      answer: 'p = 13, q = 6',
    },
  ],

  mistakes: [
    '❌ range(1, 5) s vrijednošću 5: zadnja je 4',
    '❌ Umnožak koji kreće od 0: rezultat je uvijek 0',
    '❌ Ispis unutar petlje kad se traži samo konačan rezultat',
    '❌ C++ petlja bez { }: ponavlja se samo prva naredba',
  ],

  quiz: [
    {
      q: 'Koliko se puta izvede tijelo petlje for i in range(3, 11)?',
      opts: ['7', '8', '9', '11'],
      answer: 1,
      exp: '11 − 3 = 8 prolaza, za i od 3 do 10.',
    },
    {
      q: 'Koje vrijednosti daje range(2, 12, 3)?',
      opts: ['2, 5, 8', '2, 5, 8, 11', '3, 6, 9, 12', '2, 3, 4, …, 11'],
      answer: 1,
      exp: 'Kreće od 2 i raste za 3 dok je manje od 12.',
    },
    {
      q: 'Koliko je s na kraju?',
      code: {
        python: `s = 1
for i in range(3):
    s = s * 2 + i`,
        cpp: `int s = 1, i;
for (i = 0; i < 3; i++)
    s = s * 2 + i;`,
      },
      opts: ['8', '11', '12', '14'],
      answer: 2,
      exp: 'i = 0: 2; i = 1: 5; i = 2: 12.',
    },
  ],

  ultraSummary: [
    'range(p, k): od p do k − 1',
    'Ispiši vrijednosti i prije računanja',
    'zbroj od 0, umnožak od 1, brojač + 1',
    'Tablica praćenja: jedan redak po prolazu',
    'C++: više naredaba u petlji traži { }',
  ],

  connections: [
    { topic: 'Petlja while', why: 'Za nepoznat broj ponavljanja' },
    { topic: 'Ugniježđene petlje', why: 'Petlja for u petlji for' },
  ],
}

// ─── Poglavlje 2: Petlja while ───────────────────────────────────────────────
const petljaWhile = {
  slug: 'petlja-while',
  title: 'Petlja while',
  subtitle: 'Ponavljanje dok vrijedi uvjet i brojenje prolaza',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 2,
  catalogOutcomes: ['B.1.3.'],

  mustKnow: [
    'Uvjet se provjerava prije svakoga prolaza, i prije prvoga',
    'Ako je uvjet odmah lažan, tijelo se ne izvede nijednom',
    'Kad jednom uđeš u tijelo, izvedu se sve naredbe do kraja, iako uvjet u međuvremenu postane lažan',
    'Nešto u tijelu mora mijenjati uvjet, inače je petlja beskonačna',
    'while se koristi kad broj ponavljanja nije unaprijed poznat',
    'Varijabla nakon petlje ima vrijednost za koju uvjet više ne vrijedi',
  ],

  quickConcept:
    'while je portir koji na početku svakoga kruga pita „vrijedi li uvjet?”. Dok vrijedi, puštaju te u još jedan krug. Portir ne prekida krug u sredini: provjerava samo na ulazu.',

  theory: [
    {
      heading: 'Praćenje petlje while',
      content: 'Tablica treba imati i stupac za uvjet. Zadnji redak je onaj u kojemu je uvjet lažan i u njemu se tijelo ne izvodi.',
      code: {
        python: `x = 20
k = 0
while x > 5:
    x = x - 4
    k = k + 1`,
        cpp: `int x = 20, k = 0;
while (x > 5) {
    x = x - 4;
    k = k + 1;
}`,
      },
      table: {
        headers: ['Provjera', 'x poslije', 'k poslije'],
        rows: [
          ['20 > 5 da', '16', '1'],
          ['16 > 5 da', '12', '2'],
          ['12 > 5 da', '8', '3'],
          ['8 > 5 da', '4', '4'],
          ['4 > 5 ne', 'kraj: 4', 'kraj: 4'],
        ],
      },
    },
    {
      heading: 'for ili while?',
      content: 'Ako u zadatku piše „za svaki od n…” ili „deset brojeva”, koristi for. Ako piše „dok ne…”, „sve dok” ili „učitavanje završava kada”, koristi while.',
      table: null,
    },
  ],

  maturaPattern:
    'Prepoznatljiv je zadatak „za koji će se testni primjer petlja izvesti točno tri puta” (1 bod). U dijelu s kratkim odgovorom traže se vrijednosti dviju varijabli nakon petlje while.',

  taskPatterns: [
    {
      pattern: 'Za koji se ulaz petlja izvede točno N puta?',
      howToSolve: 'Isprobaj redom sve ponuđene odgovore. Za svaki zapiši niz vrijednosti i prebroji strelice, ne vrijednosti: 5 → 9 → 14 → 18 su tri prolaza.',
    },
    {
      pattern: 'Uvjet koristi dvije varijable koje se obje mijenjaju',
      howToSolve: 'Prije svakoga prolaza ponovno izračunaj obje strane uvjeta s novim vrijednostima.',
    },
  ],

  shortcuts: [
    '🚦 Uvjet se gleda samo na ulazu u krug',
    '➡️ Broj prolaza = broj strelica',
    '🏁 Kraj: uvjet je lažan, pa je npr. nakon while x > 5 sigurno x <= 5',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Za koji se od ulaza 2, 6, 7, 11 petlja izvede točno tri puta?',
      code: {
        python: `a = int(input())
while a < 18:
    if a % 2 == 0:
        a = a + 3
    else:
        a = a + 6`,
        cpp: `int a;
cin >> a;
while (a < 18)
    if (a % 2 == 0)
        a = a + 3;
    else
        a = a + 6;`,
      },
      steps: [
        '2 → 5 → 11 → 17 → 23: četiri prolaza',
        '6 → 9 → 15 → 21: tri prolaza',
        '7 → 13 → 19: dva prolaza',
        '11 → 17 → 23: dva prolaza',
      ],
      answer: '6',
    },
    {
      q: 'Koje su vrijednosti p i z nakon petlje?',
      code: {
        python: `p = 1
z = 3
while p < 40:
    p = p * z
    z = z + 1`,
        cpp: `int p = 1, z = 3;
while (p < 40) {
    p = p * z;
    z = z + 1;
}`,
      },
      steps: ['1 < 40: p = 3, z = 4', '3 < 40: p = 12, z = 5', '12 < 40: p = 60, z = 6', '60 < 40 ne vrijedi, kraj'],
      answer: 'p = 60, z = 6',
    },
  ],

  mistakes: [
    '❌ Prekid petlje usred tijela čim uvjet postane lažan',
    '❌ Brojenje vrijednosti umjesto prolaza: rezultat je za jedan prevelik',
    '❌ Prerano stajanje: vrijednost na kraju ne zadovoljava uvjet (p = 60, iako piše p < 40)',
    '❌ Zaboravljena promjena varijable: beskonačna petlja',
  ],

  quiz: [
    {
      q: 'Koliko se puta izvede petlja: x = 3; while x > 10: x = x + 1?',
      opts: ['jednom', '7 puta', 'nijednom', 'beskonačno'],
      answer: 2,
      exp: 'Uvjet 3 > 10 odmah je lažan.',
    },
    {
      q: 'Koliko je x nakon: x = 50; while x > 7: x = x // 2?',
      opts: ['7', '6', '3', '12'],
      answer: 1,
      exp: '50 → 25 → 12 → 6; 6 > 7 je laž.',
    },
    {
      q: 'Kad je while bolji izbor od for?',
      opts: ['kad se unosi dok se ne upiše 0', 'kad treba ispisati brojeve od 1 do 10', 'kad je poznat broj učenika', 'kad se petlja izvodi točno n puta'],
      answer: 0,
      exp: 'Broj unosa nije unaprijed poznat, pa ponavljanje ovisi o uvjetu.',
    },
  ],

  ultraSummary: [
    'Uvjet se provjerava prije svakoga prolaza',
    'Tijelo se uvijek izvede do kraja',
    'Broj prolaza = broj strelica u nizu',
    'Na kraju uvjet više ne vrijedi',
    '„dok”, „sve dok”, „završava kada” → while',
  ],

  connections: [
    { topic: 'Znamenke broja', why: 'Najčešća primjena petlje while na maturi' },
    { topic: 'Program iz priče: petlja', why: '36. zadatak često traži petlju while' },
  ],
}

// ─── Poglavlje 3: Znamenke ───────────────────────────────────────────────────
const znamenkeBroja = {
  slug: 'znamenke-broja',
  title: 'Znamenke broja',
  subtitle: 'Rastavljanje broja s % 10 i // 10',
  duration: '18 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 3,
  catalogOutcomes: ['B.1.3.'],

  mustKnow: [
    'n % 10 daje zadnju znamenku, n // 10 briše zadnju znamenku',
    'Petlja while n > 0 prolazi znamenke zdesna nalijevo',
    'Nakon petlje n je 0; ako broj treba poslije, spremi kopiju',
    'n % 100 daje zadnje dvije znamenke',
    'Broj prolaza jednak je broju znamenaka',
    'U izrazu a * x % 10 najprije se množi, pa se uzima ostatak umnoška',
  ],

  quickConcept:
    'Broj je hrpa pločica sa znamenkama. Operator % 10 pogleda pločicu na desnome kraju, a // 10 je makne. Ponavljaj dok hrpa nije prazna. Pritom znamenke dobivaš obrnutim redom.',

  theory: [
    {
      heading: 'Osnovni obrazac',
      content: 'Unutar petlje mijenja se samo srednji dio: zbrajaš, množiš, brojiš ili tražiš najveću znamenku.',
      code: {
        python: `n = int(input())
zbroj = 0
while n > 0:
    zn = n % 10
    zbroj = zbroj + zn
    n = n // 10
print(zbroj)`,
        cpp: `int n, zn, zbroj = 0;
cin >> n;
while (n > 0) {
    zn = n % 10;
    zbroj = zbroj + zn;
    n = n / 10;
}
cout << zbroj;`,
      },
      table: {
        headers: ['n prije', 'zn', 'zbroj', 'n poslije'],
        rows: [
          ['5273', '3', '3', '527'],
          ['527', '7', '10', '52'],
          ['52', '2', '12', '5'],
          ['5', '5', '17', '0'],
        ],
      },
    },
    {
      heading: 'Zamka prioriteta',
      content:
        'Izrazi a * x % 10 i a * (x % 10) nisu isti. Za a = 7 i x = 25 prvi je 175 % 10 = 5, a drugi 7 · 5 = 35. Ovakav se zapis pojavio u oba roka 2026.',
      table: null,
    },
  ],

  maturaPattern:
    'Rad sa znamenkama ili ostatkom % 10 pojavio se u svih deset ispita od 2022. do 2026.: kao pitanje „što radi program”, kao redak koji nedostaje ili kao praćenje vrijednosti. Često se uspoređuje trenutačna znamenka s prethodnom.',

  taskPatterns: [
    {
      pattern: 'Što radi program s petljom while a > 0?',
      howToSolve: 'Nađi što se radi sa znamenkom: + zn je zbroj, + 1 je brojenje, * zn umnožak. Zatim pročitaj uvjet: „<= 5” znači znamenke manje od 6.',
    },
    {
      pattern: 'Usporedba s prethodnom znamenkom (varijabla p)',
      howToSolve: 'U tablici drži stupce zn, p i brojač. p dobiva vrijednost zn tek na kraju prolaza, pa uspoređuješ s desnim susjedom.',
    },
  ],

  shortcuts: [
    '🔚 % 10 gleda, // 10 briše',
    '🔁 Obrnuti broj: o = o * 10 + zn',
    '📏 Kontrola: petlja ima onoliko prolaza koliko broj ima znamenaka',
  ],

  formulas: [
    { label: 'Obrnuti broj', formula: 'o = o * 10 + n % 10', desc: 'o kreće od 0; ponavljaj uz n = n // 10' },
  ],

  tasks: [
    {
      q: 'Koje su vrijednosti b i m nakon izvođenja?',
      code: {
        python: `a = 694182
b = 0
m = 0
while a > 0:
    z = a % 10
    if z % 2 == 0:
        b = b + 1
    if z > m:
        m = z
    a = a // 10`,
        cpp: `int a = 694182, b = 0, m = 0, z;
while (a > 0) {
    z = a % 10;
    if (z % 2 == 0)
        b = b + 1;
    if (z > m)
        m = z;
    a = a / 10;
}`,
      },
      steps: ['Znamenke zdesna: 2, 8, 1, 4, 9, 6', 'Parne su 2, 8, 4, 6 → b = 4', 'Najveća se mijenja: 2, 8, 9 → m = 9'],
      answer: 'b = 4, m = 9 (broj parnih znamenaka i najveća znamenka)',
    },
    {
      q: 'Koja je vrijednost a za x = 34 i x = 507?',
      code: {
        python: `x = int(input())
a = 1
while x > 0:
    a = a + x % 10
    x = x // 10`,
        cpp: `int x, a = 1;
cin >> x;
while (x > 0) {
    a = a + x % 10;
    x = x / 10;
}`,
      },
      steps: ['% ide prije +, pa se pribraja zadnja znamenka', '34: 1 + 4 + 3 = 8', '507: 1 + 7 + 0 + 5 = 13'],
      answer: '8 i 13',
    },
    {
      q: 'Napiši program koji učitava prirodni broj i ispisuje umnožak njegovih neparnih znamenaka. Ako ih nema, ispisuje 1.',
      steps: ['Umnožak kreće od 1', 'Petlja while uz % 10 i // 10', 'Množi samo ako je znamenka neparna: zn % 2 == 1', 'Ispis je nakon petlje'],
      answer: 'npr. za 3254 ispisuje 15',
      solutionCode: {
        python: `n = int(input())
um = 1
while n > 0:
    zn = n % 10
    if zn % 2 == 1:
        um = um * zn
    n = n // 10
print(um)`,
        cpp: `int n, zn, um = 1;
cin >> n;
while (n > 0) {
    zn = n % 10;
    if (zn % 2 == 1)
        um = um * zn;
    n = n / 10;
}
cout << um;`,
      },
    },
  ],

  mistakes: [
    '❌ zn = zn // 10 umjesto n = n // 10: petlja nikad ne završi',
    '❌ Umnožak koji kreće od 0',
    '❌ Čitanje znamenaka slijeva: petlja ih daje zdesna',
    '❌ // 10 stavljen unutar if-a: kad uvjet ne vrijedi, broj se ne smanjuje i petlja je beskonačna',
  ],

  quiz: [
    {
      q: 'Koliko je 8462 // 100 % 10?',
      opts: ['4', '6', '84', '62'],
      answer: 0,
      exp: '8462 // 100 = 84, a 84 % 10 = 4.',
    },
    {
      q: 'Koliko prolaza ima petlja while n > 0: n = n // 10 za n = 70005?',
      opts: ['2', '4', '5', '6'],
      answer: 2,
      exp: 'Broj ima pet znamenaka, a nule se također broje.',
    },
    {
      q: 'Koji izraz daje znamenku desetica broja n?',
      opts: ['n % 100', 'n // 10', 'n % 10 // 10', 'n // 10 % 10'],
      answer: 3,
      exp: 'Makni jedinice (// 10), pa uzmi zadnju znamenku (% 10).',
    },
  ],

  ultraSummary: [
    '% 10 = zadnja znamenka, // 10 = broj bez nje',
    'while n > 0, promjena n uvijek izvan if-a',
    'Znamenke dolaze zdesna nalijevo',
    'Umnožak od 1, zbroj i brojač od 0',
    'a * x % 10 = (a * x) % 10',
  ],

  connections: [
    { topic: 'Petlja while', why: 'Isti način praćenja' },
    { topic: 'Varijable, operatori i tablica praćenja', why: 'Pravila za // i %' },
  ],
}

// ─── Poglavlje 4: Ugniježđene petlje ─────────────────────────────────────────
const ugnijezdenePetlje = {
  slug: 'ugnijezdene-petlje',
  title: 'Ugniježđene petlje',
  subtitle: 'Petlja u petlji: broj izvođenja i praćenje',
  duration: '18 min',
  difficulty: 'teško',
  maturaRelevance: 'visoka',
  order: 4,
  catalogOutcomes: ['B.1.3.'],

  mustKnow: [
    'Za svaki prolaz vanjske petlje unutarnja se izvede cijela, ispočetka',
    'Neovisne petlje: ukupan broj izvođenja = umnožak brojeva prolaza',
    'Ako granica unutarnje petlje ovisi o i, prolaze treba zbrojiti',
    'Uvlaka (ili { }) pokazuje pripada li naredba unutarnjoj ili vanjskoj petlji',
    'range(1, 1) i range(3, 2) nemaju nijedan prolaz',
    'Varijabla postavljena u vanjskoj petlji svaki se put vraća na početnu vrijednost',
  ],

  quickConcept:
    'Vanjska petlja je kazaljka sata, a unutarnja kazaljka minuta. Dok se sat pomakne za jedan, minute naprave cijeli krug. Zato najprije odredi vrijednosti vanjske varijable, pa za svaku odradi cijelu unutarnju petlju.',

  theory: [
    {
      heading: 'Neovisne granice',
      content: 'Unutarnja se petlja uvijek izvede jednako mnogo puta, pa samo množimo. Ovdje je to 6 · 5 = 30 izvođenja, a svako dodaje 2.',
      code: {
        python: `s = 0
for i in range(6):
    for j in range(5):
        s = s + 2`,
        cpp: `int s = 0, i, j;
for (i = 0; i < 6; i++)
    for (j = 0; j < 5; j++)
        s = s + 2;`,
      },
      table: null,
    },
    {
      heading: 'Granica ovisi o vanjskoj varijabli',
      content: 'Za svaki i posebno zapiši koje vrijednosti ima j. Redak brojac = brojac + j pripada unutarnjoj petlji.',
      code: {
        python: `brojac = 0
for i in range(1, 5):
    for j in range(1, i):
        brojac = brojac + j`,
        cpp: `int brojac = 0, i, j;
for (i = 1; i < 5; i++)
    for (j = 1; j < i; j++)
        brojac = brojac + j;`,
      },
      table: {
        headers: ['i', 'vrijednosti j', 'brojac'],
        rows: [
          ['1', 'nema', '0'],
          ['2', '1', '1'],
          ['3', '1, 2', '4'],
          ['4', '1, 2, 3', '10'],
        ],
      },
    },
  ],

  maturaPattern:
    'U oba roka 2026. to je bio 33. zadatak: dvije varijable, jedna se mijenja u vanjskoj, a druga u unutarnjoj petlji (1 + 1 bod). Brojevi prolaza su mali, pa se sve stigne ispisati.',

  taskPatterns: [
    {
      pattern: 'Koliko je s nakon dviju neovisnih petlji?',
      howToSolve: 'Pomnoži brojeve prolaza, pa rezultat pomnoži onime što se pribraja.',
    },
    {
      pattern: 'Jedna varijabla u vanjskoj, druga u unutarnjoj petlji',
      howToSolve: 'Za svaki i napravi mali blok: najprije vanjske naredbe, zatim popis vrijednosti j. Pazi vraća li se neka varijabla na 0 ili 1 na početku bloka.',
    },
  ],

  shortcuts: [
    '✖️ Neovisne granice → množi',
    '➕ Ovisne granice → ispiši i zbroji',
    '👀 Uvlaka odlučuje kamo naredba pripada',
  ],

  formulas: [
    { label: 'Neovisne petlje', formula: 'broj izvođenja = m · n', desc: 'm i n su brojevi prolaza vanjske i unutarnje petlje' },
  ],

  tasks: [
    {
      q: 'Koje su vrijednosti p i z nakon izvođenja?',
      code: {
        python: `p = 0
z = 0
for i in range(2, 5):
    n = i + 1
    p = p + n
    for j in range(i, n + 1):
        z = z + j`,
        cpp: `int p = 0, z = 0, i, j, n;
for (i = 2; i < 5; i++) {
    n = i + 1;
    p = p + n;
    for (j = i; j < n + 1; j++)
        z = z + j;
}`,
      },
      steps: ['i = 2: n = 3, p = 3; j = 2, 3 → z = 5', 'i = 3: n = 4, p = 7; j = 3, 4 → z = 12', 'i = 4: n = 5, p = 12; j = 4, 5 → z = 21'],
      answer: 'p = 12, z = 21',
    },
    {
      q: 'Koja je vrijednost f na kraju?',
      code: {
        python: `for i in range(3, 6):
    f = 1
    for j in range(1, i):
        f = f * j`,
        cpp: `int f, i, j;
for (i = 3; i < 6; i++) {
    f = 1;
    for (j = 1; j < i; j++)
        f = f * j;
}`,
      },
      steps: ['f se u svakome vanjskom prolazu vraća na 1', 'Zato je važan samo zadnji prolaz: i = 5', 'j = 1, 2, 3, 4 → f = 24'],
      answer: '24',
    },
  ],

  mistakes: [
    '❌ Unutarnja petlja izvedena samo jednom ukupno',
    '❌ Previd naredbe f = 1 u vanjskoj petlji: vrijednost se ne prenosi u sljedeći prolaz',
    '❌ Množenje prolaza kad granica ovisi o i',
  ],

  quiz: [
    {
      q: 'Koliko se puta izvede unutarnja naredba: for i in range(7): for j in range(3): …?',
      opts: ['10', '21', '18', '28'],
      answer: 1,
      exp: '7 · 3 = 21.',
    },
    {
      q: 'Koliko se zvjezdica ispiše: for i in range(1, 5): for j in range(i): print("*")?',
      opts: ['4', '10', '16', '20'],
      answer: 1,
      exp: '1 + 2 + 3 + 4 = 10.',
    },
    {
      q: 'Što se dogodi s unutarnjom petljom range(1, i) kad je i = 1?',
      opts: ['izvede se jednom', 'ne izvede se', 'pogreška', 'beskonačna je'],
      answer: 1,
      exp: 'range(1, 1) je prazan.',
    },
  ],

  ultraSummary: [
    'Unutarnja petlja izvede se cijela za svaki vanjski prolaz',
    'Neovisne granice: množi',
    'Ovisne granice: ispiši j za svaki i',
    'Provjeri što se vraća na početnu vrijednost',
    'Uvlaka određuje pripadnost',
  ],

  connections: [
    { topic: 'Petlja for', why: 'Ista pravila za range, samo dvaput' },
    { topic: 'Kornjačina grafika', why: 'Crtanje više likova petlja je u petlji' },
  ],
}

// ─── Poglavlje 5: Djeljivost i algoritmi ─────────────────────────────────────
const tipicniAlgoritmi = {
  slug: 'tipicni-algoritmi',
  title: 'Djeljivost i tipični algoritmi',
  subtitle: 'Prosti brojevi, NZD i NZV, najmanji i najveći te ispravljanje pogreške',
  duration: '25 min',
  difficulty: 'teško',
  maturaRelevance: 'visoka',
  order: 5,
  catalogOutcomes: ['B.1.1.', 'B.1.3.'],

  mustKnow: [
    'd je djelitelj broja n ako je n % d == 0',
    'Prost broj ima točno dva djelitelja: 1 i sebe; 1 nije prost',
    'Djelitelje većega broja dovoljno je tražiti od 2 do √n',
    'Euklidov algoritam: dok b nije 0, (a, b) zamijeni s (b, a % b); na kraju je a NZD',
    'NZV(a, b) = a · b : NZD(a, b)',
    'Najmanji: početna vrijednost prvi broj ili broj veći od svih mogućih; najveći obratno',
  ],

  quickConcept:
    'Ispitni programi slažu se od malog broja poznatih kockica. Kad kockicu prepoznaš, ne moraš pratiti svaki redak: vidiš „to je Euklid” i odmah znaš da je rezultat najveći zajednički djelitelj.',

  theory: [
    {
      heading: 'Je li broj prost?',
      content: 'Varijabla slozen je zastavica: kreće od 0 i postaje 1 čim nađemo djelitelja. Ne smije se vratiti na 0 u else grani jer bi zadnji pokušaj pobrisao raniji pronalazak.',
      code: {
        python: `n = int(input())
slozen = 0
for i in range(2, int(n**0.5) + 1):
    if n % i == 0:
        slozen = 1
if slozen == 1:
    print('slozen')
else:
    print('prost')`,
        cpp: `int n, i, slozen = 0;
cin >> n;
for (i = 2; i <= sqrt(n); i++)
    if (n % i == 0)
        slozen = 1;
if (slozen == 1)
    cout << "slozen";
else
    cout << "prost";`,
      },
      table: null,
    },
    {
      heading: 'Euklidov algoritam',
      content: 'Za a = 48 i b = 36: (48, 36) → (36, 12) → (12, 0), pa je NZD = 12, a NZV = 48 · 36 : 12 = 144. Početne vrijednosti treba spremiti jer ih petlja mijenja.',
      code: {
        python: `a = int(input())
b = int(input())
m = a
n = b
while b > 0:
    ost = a % b
    a = b
    b = ost
print(a, m // a * n)`,
        cpp: `int a, b, m, n, ost;
cin >> a >> b;
m = a;
n = b;
while (b > 0) {
    ost = a % b;
    a = b;
    b = ost;
}
cout << a << " " << m / a * n;`,
      },
      table: null,
    },
    {
      heading: 'Najmanji i najveći',
      content: 'Prvi broj uzmi kao trenutačno najmanji, a svaki sljedeći usporedi s njim. Uspoređuje se uvijek s trenutačnim najmanjim, a ne s prethodnim brojem.',
      code: {
        python: `n = int(input())
mini = int(input())
for i in range(n - 1):
    x = int(input())
    if x < mini:
        mini = x
print(mini)`,
        cpp: `int n, x, mini, i;
cin >> n;
cin >> mini;
for (i = 0; i < n - 1; i++) {
    cin >> x;
    if (x < mini)
        mini = x;
}
cout << mini;`,
      },
      table: null,
    },
  ],

  maturaPattern:
    'Zadnji zadatak višestrukoga izbora često nudi četiri cijela programa, a samo jedan radi ispravno. Uz to dolaze redak koji nedostaje i, u ispitima 2025., program s pogreškom u kojemu se navodi broj retka i ispravna naredba.',

  taskPatterns: [
    {
      pattern: 'Koji od četiriju programa radi ispravno?',
      howToSolve: 'Odaberi mali testni broj, npr. 4 i 7 za proste ili (4, 6) za NZV, i provjeri svaki program. Odbaci ga čim jednom pogriješi. Uključi rubni slučaj.',
    },
    {
      pattern: 'U programu je pogreška, u kojemu je retku?',
      howToSolve: 'Smisli ulaz na kojemu program griješi. Tri najčešća mjesta: početna vrijednost, uvjet (krive varijable ili znak) i granica petlje.',
    },
  ],

  shortcuts: [
    '🚩 Zastavica: postavi prije petlje, u petlji je samo mijenjaj na 1',
    '🔎 Testiraj s 2, 4, 7 i 9',
    '🧮 NZD · NZV = a · b',
  ],

  formulas: [
    { label: 'NZV', formula: 'NZV(a, b) = a · b : NZD(a, b)', desc: 'Sigurnije je najprije podijeliti: a // nzd * b' },
  ],

  tasks: [
    {
      q: 'Program treba ispisati najveći od triju brojeva, ali ne radi uvijek. U kojemu je retku pogreška i kako glasi ispravna naredba?',
      code: {
        python: `a = int(input())   # 1
b = int(input())   # 2
c = int(input())   # 3
if b > a:          # 4
    a = b          # 5
if c > b:          # 6
    a = c          # 7
print(a)           # 8`,
        cpp: `int a, b, c;
cin >> a;          // 1
cin >> b;          // 2
cin >> c;          // 3
if (b > a)         // 4
    a = b;         // 5
if (c > b)         // 6
    a = c;         // 7
cout << a;         // 8`,
      },
      steps: [
        'U varijabli a treba biti trenutačno najveći broj',
        'Redak 6 uspoređuje c s b umjesto s a',
        'Protuprimjer: 9, 2, 5. Uvjet 5 > 2 vrijedi, pa se ispisuje 5 umjesto 9',
      ],
      answer: 'Redak 6; ispravno: if c > a: odnosno if (c > a)',
    },
    {
      q: 'Napiši program koji učitava prirodni broj n i ispisuje koliko ima djelitelja.',
      steps: ['Prođi sve brojeve od 1 do n', 'Ako je n % i == 0, povećaj brojač', 'Ispiši brojač nakon petlje'],
      answer: 'za 12 ispisuje 6 (1, 2, 3, 4, 6, 12)',
      solutionCode: {
        python: `n = int(input())
br = 0
for i in range(1, n + 1):
    if n % i == 0:
        br = br + 1
print(br)`,
        cpp: `int n, i, br = 0;
cin >> n;
for (i = 1; i <= n; i++)
    if (n % i == 0)
        br = br + 1;
cout << br;`,
      },
    },
    {
      q: 'Odredi NZD(84, 30) Euklidovim algoritmom, zatim NZV.',
      steps: ['84 % 30 = 24 → (30, 24)', '30 % 24 = 6 → (24, 6)', '24 % 6 = 0 → (6, 0), NZD = 6', 'NZV = 84 : 6 · 30 = 420'],
      answer: 'NZD = 6, NZV = 420',
    },
  ],

  mistakes: [
    '❌ range(2, n // 2) za n = 4: raspon je prazan, pa 4 ispadne prost',
    '❌ mini = 0 kao početna vrijednost: nijedan prirodni broj nije manji od 0',
    '❌ else: slozen = 0 unutar petlje: briše već pronađenoga djelitelja',
    '❌ Uspoređivanje s krivom varijablom umjesto s trenutačno najvećom',
  ],

  quiz: [
    {
      q: 'Koliko je NZD(18, 24)?',
      opts: ['2', '3', '6', '72'],
      answer: 2,
      exp: '(18, 24) → (24, 18) → (18, 6) → (6, 0).',
    },
    {
      q: 'Koja je dobra početna vrijednost za najveću od n temperatura koje mogu biti i negativne?',
      opts: ['prva učitana temperatura', '0', '100', 'n'],
      answer: 0,
      exp: 'S početnom nulom program bi pogriješio kad su sve temperature negativne.',
    },
    {
      q: 'Zašto je kod provjere prostoga broja dovoljno ići do √n?',
      opts: ['jer su veći brojevi parni', 'jer petlja ne može ići dalje', 'jer je √n uvijek cijeli broj', 'jer djelitelji dolaze u parovima, a manji iz para nije veći od √n'],
      answer: 3,
      exp: 'Ako je n = a · b, barem je jedan od njih manji ili jednak √n.',
    },
  ],

  ultraSummary: [
    'n % d == 0 → d je djelitelj',
    'Zastavica se postavlja prije petlje',
    'Euklid: (a, b) → (b, a % b) dok b ne postane 0',
    'NZV = a : NZD · b',
    'Program provjeri malim i rubnim brojevima',
  ],

  connections: [
    { topic: 'Matematički izrazi u programu', why: 'Korijen kao granica petlje' },
    { topic: 'Program iz priče: petlja', why: 'Najmanji, najveći i brojanje traže se i u 36. zadatku' },
  ],
}

export const module05PetljeIAlgoritmi = {
  slug: 'petlje-i-algoritmi',
  title: 'Petlje i algoritmi',
  subtitle: 'for, while, znamenke, ugniježđene petlje i tipični algoritmi',
  icon: '🔁',
  color: '#fbbf24',
  colorDim: 'rgba(251,191,36,.08)',
  order: 5,
  chapters: [petljaFor, petljaWhile, znamenkeBroja, ugnijezdenePetlje, tipicniAlgoritmi],
}
