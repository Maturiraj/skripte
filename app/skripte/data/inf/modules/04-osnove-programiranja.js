/**
 * Informatika · Modul 04: Osnove programiranja
 * Ishodi kataloga 2026./2027.: INF SŠ B.1.1., B.1.2., B.1.3.
 * Svaki je program zapisan u Pythonu i u C++ jer ih ispit daje usporedno.
 */

// ─── Poglavlje 1: Varijable i operatori ──────────────────────────────────────
const varijableIOperatori = {
  slug: 'varijable-i-operatori',
  title: 'Varijable, operatori i tablica praćenja',
  subtitle: 'Pridruživanje, tipovi podataka, cjelobrojno dijeljenje i ostatak',
  duration: '22 min',
  difficulty: 'lako',
  maturaRelevance: 'ključna',
  order: 1,
  catalogOutcomes: ['B.1.1.', 'B.1.2.'],

  mustKnow: [
    'a = izraz: najprije se izračuna desna strana, pa se rezultat spremi u a',
    'Stara vrijednost varijable nestaje čim joj pridružiš novu',
    '// (Python) i / među cijelim brojevima (C++) daju cijeli dio količnika',
    '% daje ostatak: 17 % 5 = 2; ako je a < b, tada je a % b = a i a // b = 0',
    'Operatori *, /, // i % imaju isti prioritet i izvode se slijeva nadesno',
    'Tipovi: cijeli broj (int), realni broj (float), tekst (str / string), logički (bool)',
  ],

  quickConcept:
    'Varijabla je kutija s imenom u koju stane jedna vrijednost. Znak = ne znači „jednako”, nego „stavi u kutiju”. Zato x = x + 1 ima smisla: uzmi staru vrijednost, dodaj 1 i vrati je. Na ispitu ti si računalo: vrijednosti zapisuj na papir, redak po redak.',

  theory: [
    {
      heading: 'Tablica praćenja',
      content: 'Za svaku varijablu napravi stupac. Nakon svakoga retka programa zapiši novu vrijednost i precrtaj staru. Ovdje se vrijednost b mijenja dvaput, a svaki sljedeći redak koristi zadnju vrijednost.',
      code: {
        python: `a = 20
b = 6
b = a % b + a
a = b // 5`,
        cpp: `int a, b;
a = 20;
b = 6;
b = a % b + a;
a = b / 5;`,
      },
      table: {
        headers: ['Redak', 'a', 'b'],
        rows: [
          ['a = 20', '20', '–'],
          ['b = 6', '20', '6'],
          ['b = 20 % 6 + 20', '20', '22'],
          ['a = 22 // 5', '4', '22'],
        ],
      },
    },
    {
      heading: 'Dijeljenje: Python i C++ nisu isti',
      content:
        'Pomoćna knjižica na ispitu sadrži operatore, ali razliku kod dijeljenja moraš razumjeti. U C++-u rezultat ovisi o tipu: 7 / 2 je 3, a 7.0 / 2 je 3.5.',
      table: {
        headers: ['Operacija', 'Python', 'C++ (int)', 'Rezultat za 17 i 5'],
        rows: [
          ['Obično dijeljenje', '17 / 5', '17.0 / 5', '3.4'],
          ['Cjelobrojno dijeljenje', '17 // 5', '17 / 5', '3'],
          ['Ostatak', '17 % 5', '17 % 5', '2'],
        ],
      },
    },
    {
      heading: 'Učitavanje i tip',
      content:
        'U Pythonu input() uvijek vraća tekst, pa broj treba pretvoriti: int(input()) za cijeli, float(input()) za realni. U C++-u tip se određuje pri deklaraciji, a cin sam učita broj. Novac, prosjek i mjere s decimalama traže realni tip.',
      code: {
        python: `n = int(input())
cijena = float(input())
print(n * cijena)`,
        cpp: `int n;
float cijena;
cin >> n;
cin >> cijena;
cout << n * cijena;`,
      },
      table: null,
    },
  ],

  maturaPattern:
    'U višestrukome izboru redovito dolazi kratak odsječak s tri do pet pridruživanja i pitanje koju vrijednost varijabla ima na kraju. Ista se vještina kasnije traži u petljama, gdje je pogrešaka znatno više.',

  taskPatterns: [
    {
      pattern: 'Koju će vrijednost poprimiti varijabla a?',
      howToSolve: 'Ne rješavaj napamet. Napravi tablicu praćenja i u svaki izraz uvrsti zadnju zapisanu vrijednost.',
    },
    {
      pattern: 'Što radi izraz s // i % nad istim brojevima?',
      howToSolve: 'Sjeti se veze: a = (a // b) · b + a % b. Zato je a // b * b + a % b uvijek jednako a (za prirodne brojeve).',
    },
  ],

  shortcuts: [
    '➗ // reže decimale, % vraća ostatak',
    '👶 Manji % veći = manji: 7 % 22 = 7',
    '🔟 n % 10 je zadnja znamenka, n // 10 je broj bez nje',
  ],

  formulas: [
    { label: 'Veza // i %', formula: 'a = (a // b) · b + a % b', desc: 'Vrijedi za sve prirodne brojeve a i b' },
  ],

  tasks: [
    {
      q: 'Koje će vrijednosti imati x i y nakon izvođenja?',
      code: {
        python: `x = 9
y = 14
x = y - x
y = x + y
x = y % x`,
        cpp: `int x, y;
x = 9;
y = 14;
x = y - x;
y = x + y;
x = y % x;`,
      },
      steps: ['x = 14 − 9 = 5', 'y = 5 + 14 = 19', 'x = 19 % 5 = 4'],
      answer: 'x = 4, y = 19',
    },
    {
      q: 'Koju vrijednost ima c nakon izvođenja?',
      code: {
        python: `a = 53
b = 8
c = a // b * 10 + a % b`,
        cpp: `int a, b, c;
a = 53;
b = 8;
c = a / b * 10 + a % b;`,
      },
      steps: ['53 // 8 = 6', '6 * 10 = 60', '53 % 8 = 5', '60 + 5 = 65'],
      answer: '65',
    },
    {
      q: 'Koliko punih sati i minuta ima m = 200 minuta? Napiši dva izraza.',
      steps: ['Sati: m // 60 = 200 // 60 = 3', 'Minute: m % 60 = 200 − 180 = 20'],
      answer: 'm // 60 = 3 sata, m % 60 = 20 minuta',
    },
  ],

  mistakes: [
    '❌ Korištenje stare vrijednosti nakon promjene varijable',
    '❌ 7 % 22 = 0 ili 3: ostatak je 7 jer 22 stane nula puta',
    '❌ U C++-u 1 / 2 = 0.5: s cijelim brojevima rezultat je 0',
    '❌ U Pythonu broj bez int(): input() vraća tekst, pa zbrajanje spaja znakove',
  ],

  quiz: [
    {
      q: 'Koliko je 5 + 23 % 6 * 2 u programu?',
      opts: ['15', '20', '8', '14'],
      answer: 0,
      exp: '% i * idu prije +, slijeva nadesno: 23 % 6 = 5, 5 * 2 = 10, 5 + 10 = 15.',
    },
    {
      q: 'Što je u b nakon: a = 3, b = a, a = 10?',
      opts: ['10', '13', '3', 'pogreška'],
      answer: 2,
      exp: 'b je dobio kopiju vrijednosti 3. Kasnija promjena varijable a ne utječe na b.',
    },
    {
      q: 'Koji je tip prikladan za prosjek ocjena?',
      opts: ['realni broj', 'cijeli broj', 'logički tip', 'tekst'],
      answer: 0,
      exp: 'Prosjek može imati decimale, npr. 4,25.',
    },
  ],

  ultraSummary: [
    'Desna strana se računa prva, zatim se sprema',
    'Tablica praćenja: jedan stupac po varijabli',
    '// cijeli dio, % ostatak',
    'Manji % veći = manji',
    'Python: int(input()); C++: deklaracija i cin',
  ],

  connections: [
    { topic: 'Znamenke broja', why: 'Rastavljanje broja počiva na % 10 i // 10' },
    { topic: 'Binarno zbrajanje i dvojni komplement', why: 'Cjelobrojni tip ima ograničen raspon' },
  ],
}

// ─── Poglavlje 2: Matematički izrazi ─────────────────────────────────────────
const matematickiIzrazi = {
  slug: 'matematicki-izrazi',
  title: 'Matematički izrazi u programu',
  subtitle: 'Razlomci, korijeni, zagrade i funkcije iz pomoćne knjižice',
  duration: '15 min',
  difficulty: 'srednje',
  maturaRelevance: 'visoka',
  order: 2,
  catalogOutcomes: ['B.1.2.'],

  mustKnow: [
    'Brojnik i nazivnik s više članova uvijek idu u zagradu',
    'Potencija: x**2 u Pythonu, pow(x, 2) u C++-u',
    'Korijen: x**0.5 u Pythonu, sqrt(x) u C++-u',
    'Znak množenja mora se napisati: 2 * a, a ne 2a',
    'Prioritet: zagrade, potencija, * / // %, pa + −',
    'abs(x) je apsolutna vrijednost, round(x) zaokružuje, int(x) odnosno trunc(x) odbacuje decimale',
  ],

  quickConcept:
    'Razlomačka crta ima nevidljive zagrade: sve iznad nje je jedna cjelina, i sve ispod nje. U programu te zagrade moraš napisati. Isto vrijedi za korijen: sve pod njim ide u zagradu.',

  theory: [
    {
      heading: 'Od formule do kôda',
      content: 'Usporedi drugi i treći redak: jedan par zagrada mijenja cijeli izraz.',
      table: {
        headers: ['Matematički', 'Python', 'C++'],
        rows: [
          ['(a + b) / (c − d)', '(a + b) / (c - d)', '(a + b) / (c - d)'],
          ['a + b / c − d', 'a + b / c - d', 'a + b / c - d'],
          ['a / (2b)', 'a / (2 * b)', 'a / (2 * b)'],
          ['√(x² + y²)', '(x**2 + y**2)**0.5', 'sqrt(pow(x,2) + pow(y,2))'],
          ['√x + 1', 'x**0.5 + 1', 'sqrt(x) + 1'],
          ['|x − 5|', 'abs(x - 5)', 'abs(x - 5)'],
        ],
      },
    },
    {
      heading: 'Pomoćna knjižica',
      content:
        'Na ispitu dobivaš popis operatora, funkcija i osnovnih naredaba za Python i C/C++. Ne moraš učiti nazive napamet, ali moraš znati kad ih upotrijebiti. Pazi: u Pythonu round(2.5) daje 2, a round(3.5) daje 4, jer se polovica zaokružuje na paran broj; u C++-u round(2.5) daje 3.',
      table: null,
    },
  ],

  maturaPattern:
    'Zadatak višestrukoga izbora daje razlomak ili ugniježđene korijene i četiri zapisa koji se razlikuju samo u zagradama. Zna doći i obratno: zadana je naredba, a bira se matematički izraz.',

  taskPatterns: [
    {
      pattern: 'Koji zapis odgovara formuli?',
      howToSolve: 'Za svaki ponuđeni odgovor pitaj što je točno pod razlomačkom crtom. Ako iza / nema zagrade, u nazivniku je samo prvi član.',
    },
    {
      pattern: 'Ugniježđeni **0.5 ili sqrt',
      howToSolve: 'Kreni od najdublje zagrade prema van i crtaj korijen iznad onoga što je u zagradi ispred **0.5.',
    },
  ],

  shortcuts: [
    '🧷 Iza / otvori zagradu čim nazivnik ima više od jednoga člana',
    '√ **0.5 djeluje samo na ono neposredno ispred sebe',
  ],

  formulas: [
    { label: 'Hipotenuza (Python)', formula: 'c = (a**2 + b**2)**0.5', desc: 'Bez vanjske zagrade korjenovao bi se samo b²' },
  ],

  tasks: [
    {
      q: 'Zapiši u Pythonu i C++-u: y = (a − 3) / (√b + 1).',
      steps: ['Brojnik (a − 3) u zagradu', 'Nazivnik (√b + 1) u zagradu', 'Korijen: b**0.5, odnosno sqrt(b)'],
      answer: 'Python: y = (a - 3) / (b**0.5 + 1); C++: y = (a - 3) / (sqrt(b) + 1);',
    },
    {
      q: 'Koliko je z?',
      code: {
        python: `x = 6
z = (x + 10)**0.5 * (x - 4) / 2 + 1`,
        cpp: `float x, z;
x = 6;
z = sqrt(x + 10) * (x - 4) / 2 + 1;`,
      },
      steps: ['√16 = 4', '4 · 2 = 8', '8 / 2 = 4', '4 + 1 = 5'],
      answer: '5',
    },
  ],

  mistakes: [
    '❌ a / 2 * b za a/(2b): izvodi se slijeva, pa se zapravo množi s b',
    '❌ x + y**0.5 za √(x + y): nedostaje zagrada',
    '❌ x^2: u Pythonu i C++-u ^ nije potencija',
    '❌ Suvišne zagrade nisu pogreška. Ako dvojiš, dodaj ih',
  ],

  quiz: [
    {
      q: 'Koji matematički izraz odgovara naredbi p = 1 / x + y?',
      opts: ['1/(x + y)', '(1 + y)/x', 'x + 1/y', '1/x + y'],
      answer: 3,
      exp: 'Dijeljenje ide prije zbrajanja, a oko x + y nema zagrade.',
    },
    {
      q: 'Koliko je int(7.9) u Pythonu?',
      opts: ['8', '7', '7.9', '0.9'],
      answer: 1,
      exp: 'int() odbacuje decimale, ne zaokružuje.',
    },
    {
      q: 'Kako se u Pythonu zapisuje a²/(b + c)?',
      opts: ['a**2 / b + c', 'a**2 / (b + c)', '(a**2 / b) + c', 'a * 2 / (b + c)'],
      answer: 1,
      exp: 'Cijeli nazivnik mora biti u zagradi, a kvadrat je a**2.',
    },
  ],

  ultraSummary: [
    'Brojnik i nazivnik u zagrade',
    'Potencija ** ili pow, korijen **0.5 ili sqrt',
    '* se uvijek piše',
    'int() reže, round() zaokružuje',
    'Funkcije su u pomoćnoj knjižici',
  ],

  connections: [
    { topic: 'Varijable, operatori i tablica praćenja', why: 'Isti prioritet operatora' },
    { topic: 'Djeljivost i tipični algoritmi', why: 'Provjera prostoga broja koristi korijen' },
  ],
}

// ─── Poglavlje 3: Grananje ───────────────────────────────────────────────────
const grananje = {
  slug: 'grananje',
  title: 'Grananje',
  subtitle: 'if, elif / else if i else te složeni uvjeti',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 3,
  catalogOutcomes: ['B.1.2.', 'B.1.3.'],

  mustKnow: [
    'U nizu if – elif – else izvodi se samo prva istinita grana',
    'else nema uvjet: izvodi se kad nijedan prije njega nije istinit',
    'Dva odvojena if-a provjeravaju se neovisno, pa se mogu izvesti oba',
    '== uspoređuje, = pridružuje',
    'and / or / not u Pythonu = && / || / ! u C++-u; and ide prije or',
    'Python blok određuje uvlaka, a C++ vitičaste zagrade',
  ],

  quickConcept:
    'Grananje je skretanje: čim uđeš u jednu ulicu, ostale preskačeš. Zato je redoslijed uvjeta važan. Ako prvo pitaš „je li ocjena veća od 1”, nikad nećeš stići do pitanja „je li veća od 4”.',

  theory: [
    {
      heading: 'Jedan niz ili više odvojenih grananja',
      content: 'U prvome primjeru za x = 12 ispisuje se samo A. Kad bi umjesto elif pisalo if, provjerio bi se i drugi uvjet, pa bi se ispisali i A i B.',
      code: {
        python: `x = 12
if x > 10:
    print('A')
elif x > 5:
    print('B')
else:
    print('C')`,
        cpp: `int x = 12;
if (x > 10)
    cout << "A";
else if (x > 5)
    cout << "B";
else
    cout << "C";`,
      },
      table: null,
    },
    {
      heading: 'Složeni uvjeti',
      content: 'Najprije izračunaj svaku usporedbu, zapiši T ili F iznad nje, pa primijeni not, and i or tim redom.',
      table: {
        headers: ['Značenje', 'Python', 'C++'],
        rows: [
          ['x je od 1 do 10', 'x >= 1 and x <= 10', 'x >= 1 && x <= 10'],
          ['x je izvan toga', 'x < 1 or x > 10', 'x < 1 || x > 10'],
          ['x nije djeljiv s 3', 'x % 3 != 0', 'x % 3 != 0'],
        ],
      },
    },
  ],

  maturaPattern:
    'Redovito dolazi odsječak s tri grane i složenim uvjetima u kojima se miješaju //, % i usporedbe. Boduje se samo konačna vrijednost. Grananje je i jezgra 35. zadatka, u kojemu se piše program za 3 boda.',

  taskPatterns: [
    {
      pattern: 'Koja će biti vrijednost nakon if – elif – else?',
      howToSolve: 'Izračunaj pomoćne varijable, zatim prvi uvjet dio po dio. Čim je istinit, izvrši tu granu i stani. Ostale uvjete ni ne gledaj.',
    },
    {
      pattern: 'Uvjet s and i or',
      howToSolve: 'Kod and traži jedan lažan dio (tada je sve lažno), a kod or jedan istinit (tada je sve istinito). Često nije potrebno računati ostatak.',
    },
  ],

  shortcuts: [
    '🚪 Prva istinita grana i gotovo',
    '⚡ F and … = F; T or … = T',
    '🔎 Pogledaj piše li elif ili if: to mijenja rezultat',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Koja će biti vrijednost varijable k?',
      code: {
        python: `m = 38
n = 9
k = m % n
if m // n > 4 and k > 1:
    k = m
elif k < 3 or n > m:
    k = k * n
else:
    k = n`,
        cpp: `int m, n, k;
m = 38;
n = 9;
k = m % n;
if (m / n > 4 && k > 1)
    k = m;
else if (k < 3 || n > m)
    k = k * n;
else
    k = n;`,
      },
      steps: ['k = 38 % 9 = 2', 'Prvi uvjet: 38 // 9 = 4, 4 > 4 je laž → preskoči', 'Drugi uvjet: 2 < 3 je istina → izvodi se', 'k = 2 · 9 = 18'],
      answer: '18',
    },
    {
      q: 'Što će ispisati odsječak?',
      code: {
        python: `a = 15
if a % 3 == 0:
    a = a + 1
if a % 2 == 0:
    a = a // 2
print(a)`,
        cpp: `int a = 15;
if (a % 3 == 0)
    a = a + 1;
if (a % 2 == 0)
    a = a / 2;
cout << a;`,
      },
      steps: ['15 je djeljiv s 3 → a = 16', 'Drugi if je zaseban i gleda novu vrijednost', '16 je paran → a = 8'],
      answer: '8',
    },
  ],

  mistakes: [
    '❌ Izvođenje više grana u nizu if – elif – else',
    '❌ Provjera drugoga if-a sa starom vrijednošću varijable',
    '❌ if a = 5: u uvjetu mora biti ==',
    '❌ if 1 < x and < 10: svaka strana mora imati cijelu usporedbu',
    '❌ U C++-u zaboravljene { } kad grana ima više naredaba: uvjet tada vrijedi samo za prvu',
  ],

  quiz: [
    {
      q: 'Koliko se grana izvede u nizu if – elif – elif – else?',
      opts: ['točno jedna', 'nijedna', 'najviše dvije', 'sve istinite'],
      answer: 0,
      exp: 'Izvodi se prva istinita, a ako takve nema, else.',
    },
    {
      q: 'Za x = 7, što vrijedi za x > 5 or x < 0 and x == 1?',
      opts: ['laž', 'pogreška', 'ovisi o jeziku', 'istina'],
      answer: 3,
      exp: 'and ide prvi (laž), ali x > 5 je istina, pa je cijeli izraz istinit.',
    },
    {
      q: 'Koji uvjet provjerava da x NIJE između 1 i 5 (uključivo)?',
      opts: ['x < 1 and x > 5', 'x >= 1 or x <= 5', 'x < 1 or x > 5', 'not x > 5'],
      answer: 2,
      exp: 'Broj ne može istodobno biti manji od 1 i veći od 5, pa treba or.',
    },
  ],

  ultraSummary: [
    'if – elif – else: samo prva istinita grana',
    'Odvojeni if-ovi: svaki se provjerava',
    '== je usporedba, = pridruživanje',
    'and prije or',
    'Python uvlaka, C++ { }',
  ],

  connections: [
    { topic: 'Logički uvjet iz teksta', why: 'Uvjet iz priče postaje uvjet iza if' },
    { topic: 'Program iz priče: računanje i grananje', why: 'Isto, ali program pišeš sam' },
  ],
}

export const module04OsnoveProgramiranja = {
  slug: 'osnove-programiranja',
  title: 'Osnove programiranja',
  subtitle: 'Varijable, operatori, izrazi i grananje u Pythonu i C++-u',
  icon: '🐍',
  color: '#34d399',
  colorDim: 'rgba(52,211,153,.08)',
  order: 4,
  chapters: [varijableIOperatori, matematickiIzrazi, grananje],
}
