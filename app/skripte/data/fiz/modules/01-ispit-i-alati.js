/**
 * Fizika, modul 01: ispit, mjerne jedinice i obrada mjerenja.
 * Izvor strukture: NCVVO ispitni katalog za 2026./2027., poglavlja 3–5 i tablica 6.
 */

const kakoIzgledaIspit = {
  slug: 'kako-izgleda-ispit',
  title: 'Kako izgleda ispit iz fizike',
  subtitle: 'Struktura, bodovanje, knjižica formula i raspored vremena',
  duration: '12 min',
  difficulty: 'lako',
  maturaRelevance: 'ključna',
  order: 1,
  catalogOutcomes: ['Struktura ispita', 'Opis bodovanja'],

  mustKnow: [
    'Jedna razina, 180 minuta bez stanke, 35 zadataka, najviše 60 bodova',
    '1. dio: 24 zadatka višestrukog izbora po 1 bod (40 %)',
    '2. dio: 11 zadataka produženog odgovora po 2, 3 ili 4 boda, ukupno 36 bodova (60 %)',
    'Točan broj bez fizičkog izraza i postupka u 2. dijelu nosi 0 bodova',
    'Točan broj bez mjerne jedinice ili s krivom jedinicom računa se kao netočan rezultat',
    'Knjižicu formula i konstanti dobivaš na ispitu; u zadatcima se uzima g = 10 m/s²',
  ],

  quickConcept:
    'Ispit nagrađuje postupak. U otvorenim zadatcima svaki ispravno zapisan izraz nosi bod, a konačni rezultat s jedinicom samo jedan. Zato i zadatak koji ne znaš do kraja može donijeti 2 ili 3 boda, ako napišeš izraze koji mu pripadaju.',

  theory: [
    {
      heading: 'Koliko nosi koje područje',
      content:
        'Mehanika i elektromagnetizam zajedno čine polovinu bodova. Moderna fizika ima malo otvorenih zadataka, ali čak pet zatvorenih, pa se u njoj bodovi skupljaju brzo.',
      table: {
        headers: ['Potpodručje', 'Udio', 'Zatvoreni', 'Otvoreni'],
        rows: [
          ['Mehanika', '25 %', '5', '3'],
          ['Termodinamika', '15 %', '4', '2'],
          ['Elektromagnetizam', '25 %', '5', '3'],
          ['Titranje, valovi i optika', '20 %', '5', '2'],
          ['Moderna fizika', '15 %', '5', '1'],
        ],
      },
    },
    {
      heading: 'Kako se boduju otvoreni zadatci',
      content:
        'Izrazi se boduju samo ako pripadaju ishodu koji se ispituje. Nemoj prepisivati pola knjižice: formule koje nisu povezane sa zadatkom mogu odnijeti sve bodove.',
      table: {
        headers: ['Zadatak', 'Za što su bodovi'],
        rows: [
          ['2 boda', 'ispravan izraz i postupak 1 bod, točan rezultat s jedinicom još 1 bod'],
          ['3 boda', '2 boda za izraze i postupak, 1 bod za rezultat s jedinicom'],
          ['4 boda', '3 boda za izraze i postupak, 1 bod za rezultat s jedinicom'],
        ],
      },
    },
    {
      heading: 'Pribor',
      content:
        'Dopušteni su plava ili crna kemijska olovka, znanstveni kalkulator i jedno ravnalo ili trokut. Kutomjer, šestar i vlastiti listovi s formulama nisu dopušteni. Ako u zadatku višestrukog izbora označiš više odgovora, dobivaš 0 bodova.',
      table: null,
    },
  ],

  maturaPattern:
    'Pregledali smo sedam ispita, od jeseni 2023. do jeseni 2026. (245 zadataka). Raspored po područjima svaki je put bio isti kao u katalogu: 8 zadataka iz mehanike, 6 iz termodinamike, 8 iz elektromagnetizma, 7 iz titranja, valova i optike te 6 iz moderne fizike. U nastavku skripte uz svaku temu piše koliko se puta pojavila.',

  taskPatterns: [
    {
      pattern: 'Otvoreni zadatak koji ne znaš do kraja',
      howToSolve: 'Ispiši zadane veličine s jedinicama, zapiši izraz ili dva koji ih povezuju s traženom veličinom i izrazi nepoznanicu. Tek onda računaj. Izrazi nose bodove i bez konačnog rezultata.',
    },
    {
      pattern: 'Zadatak višestrukog izbora s omjerom (dvostruko, trostruko)',
      howToSolve: 'Ne uvrštavaj brojeve. Napiši izraz za oba slučaja i podijeli ih; sve što je jednako pokrati se.',
    },
  ],

  shortcuts: [
    '⏱ Prolaz 1: svi zadatci višestrukog izbora, oko 60 min. Prolaz 2: otvoreni, oko 100 min. Zadnjih 20 min: jedinice i prijenos odgovora.',
    '📏 Prije predaje prstom prođi kroz svih 11 rezultata i provjeri piše li uz svaki jedinica.',
    '📘 Vježbaj isključivo uz službenu knjižicu formula da u lipnju znaš gdje je što.',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Učenik je točno riješio 18 zadataka višestrukog izbora i osvojio 20 bodova u otvorenim zadatcima. Koliki je postotak bodova ostvario?',
      steps: ['Zatvoreni zadatci: 18 · 1 = 18 bodova', 'Ukupno: 18 + 20 = 38 bodova', 'Postotak: 38 / 60 = 0,633'],
      answer: '38 od 60 bodova, oko 63 %',
    },
    {
      q: 'U zadatku od 3 boda učenik je napisao oba potrebna izraza i dobio točan broj, ali bez mjerne jedinice. Koliko bodova dobiva?',
      steps: ['Dva ispravna izraza: 2 boda', 'Broj bez jedinice smatra se netočnim rezultatom: 0 bodova'],
      answer: '2 boda',
    },
  ],

  mistakes: [
    '❌ Samo upisan rezultat bez postupka: u otvorenom zadatku to je 0 bodova, čak i kad je broj točan',
    '❌ Rezultat bez jedinice: gubiš bod za rješenje iako je račun ispravan',
    '❌ Zaboravljen prijenos odgovora na list za odgovore: boduje se list, ne knjižica',
  ],

  quiz: [
    { q: 'Koliko bodova ukupno nose otvoreni zadatci?', opts: ['24', '30', '36', '60'], answer: 2, exp: '11 otvorenih zadataka nosi 36 bodova, tj. 60 % ispita.' },
    { q: 'Koja dva područja zajedno nose polovinu bodova?', opts: ['Mehanika i elektromagnetizam', 'Mehanika i termodinamika', 'Moderna fizika i optika', 'Termodinamika i elektromagnetizam'], answer: 0, exp: 'Svako od njih nosi 25 %.' },
    { q: 'Rezultat je 5 N, a učenik je napisao samo „5” uz ispravan postupak. Rješenje se računa kao:', opts: ['točno', 'točno uz opomenu', 'nije predviđeno', 'netočno'], answer: 3, exp: 'Točan rezultat mora sadržavati brojčanu vrijednost i mjernu jedinicu.' },
    { q: 'Kolika se vrijednost g uzima u ispitnim zadatcima?', opts: ['9,81 m/s²', '10 m/s²', '9,8 m/s²', 'bilo koja'], answer: 1, exp: 'Knjižica formula navodi 9,81 m/s², uz napomenu da se u zadatcima uzima 10 m/s².' },
  ],

  ultraSummary: [
    '180 minuta, 35 zadataka, 60 bodova',
    '24 zatvorena (24 boda) i 11 otvorenih (36 bodova)',
    'Bodovi su za izraz, postupak i rezultat s jedinicom',
    'Mehanika i elektromagnetizam nose po 25 %',
    'g = 10 m/s², formule su u knjižici',
  ],

  connections: [
    { topic: 'Veličine, jedinice i vektori', why: 'pogrešna pretvorba jedinice najjeftiniji je način da se izgubi bod' },
    { topic: 'Mjerenja i grafovi', why: 'pokus s tablicom ili grafom redovito je među otvorenim zadatcima' },
  ],
}

const velicineIVektori = {
  slug: 'velicine-jedinice-vektori',
  title: 'Veličine, jedinice i vektori',
  subtitle: 'SI sustav, prefiksi, pretvorbe i zbrajanje vektora',
  duration: '15 min',
  difficulty: 'lako',
  maturaRelevance: 'osnova',
  order: 2,
  catalogOutcomes: ['Fizičke veličine i SI mjerne jedinice', 'Osnovna matematička znanja'],

  mustKnow: [
    'Prefiksi: p = 10⁻¹², n = 10⁻⁹, μ = 10⁻⁶, m = 10⁻³, c = 10⁻², k = 10³, M = 10⁶',
    'Površina se pretvara kvadratom, a obujam kubom: 1 cm² = 10⁻⁴ m², 1 cm³ = 10⁻⁶ m³',
    '1 L = 1 dm³ = 10⁻³ m³',
    'km/h u m/s: dijeli s 3,6',
    'Skalari imaju samo iznos (masa, energija, tlak), vektori i smjer (brzina, sila, polje)',
    'Kelvin: T = t + 273; razlika temperature jednaka je u °C i u K',
  ],

  quickConcept:
    'Fizički izraz vrijedi samo ako su sve veličine u istom sustavu jedinica. Zato je prvi korak svakog zadatka pretvorba u SI. Kod vektora nije važan samo iznos nego i smjer: dvije sile od 5 N mogu dati 10 N, 0 N ili bilo što između.',

  theory: [
    {
      heading: 'Pretvorbe koje se najčešće traže',
      content: 'Zapiši prefiks kao potenciju broja 10 i računaj s potencijama. Kvadrat i kub djeluju i na prefiks.',
      table: {
        headers: ['Zadano', 'U SI', 'Zašto'],
        rows: [
          ['72 km/h', '20 m/s', '72 : 3,6'],
          ['50 cm²', '5 · 10⁻³ m²', '50 · (10⁻²)²'],
          ['2,7 g/cm³', '2700 kg/m³', 'množi s 1000'],
          ['600 nm', '6 · 10⁻⁷ m', '600 · 10⁻⁹'],
          ['1 eV', '1,6 · 10⁻¹⁹ J', 'e · 1 V'],
          ['1 kWh', '3,6 · 10⁶ J', '1000 W · 3600 s'],
        ],
      },
    },
    {
      heading: 'Zbrajanje i rastavljanje vektora',
      content:
        'Usporedni vektori zbrajaju se kao brojevi s predznakom. Okomiti se zbrajaju Pitagorinim poučkom: R = √(a² + b²). Vektor F pod kutom α prema osi x ima komponente Fₓ = F cos α i F_y = F sin α. Komponenta uz kut ide s kosinusom, a nasuprot kutu sa sinusom.',
      table: null,
    },
  ],

  maturaPattern:
    'Ne dolazi kao zaseban zadatak, nego je ugrađeno u gotovo svaki. U novijim su ispitima zadavani cm², dm³, nC, μT, nm i eV, a rezultat se tražio u SI jedinici.',

  taskPatterns: [
    { pattern: 'Podatci su zadani u miješanim jedinicama', howToSolve: 'Prije uvrštavanja napravi stupac „u SI”. Tek zatim upiši brojeve u izraz.' },
    { pattern: 'Dvije sile ili dva polja pod pravim kutom', howToSolve: 'Skiciraj ih iz iste točke, iznos nađi Pitagorom, a kut iz tan φ = nasuprotna / priležeća.' },
  ],

  shortcuts: [
    '🔢 Provjera jedinica: ako lijevo stoji N, a desno dobiješ J, izraz je krivo preuređen',
    '🧮 Kalkulator: broj 6,67 · 10⁻¹¹ upiši tipkom EXP ili ×10ˣ, ne kao 6,67 × 10 ^',
    '📐 Mali kut: provjeri je li kalkulator u stupnjevima (DEG)',
  ],

  formulas: [
    { label: 'Gustoća', formula: 'ρ = m / V', desc: 'U knjižici formula. Jedinica kg/m³.' },
    { label: 'Okomiti vektori', formula: 'R = √(a² + b²)', desc: 'Nije u knjižici. Vrijedi samo kad je kut 90°.' },
    { label: 'Komponente vektora', formula: 'Fₓ = F cos α,  F_y = F sin α', desc: 'Nije u knjižici. α je kut prema osi x.' },
  ],

  tasks: [
    {
      q: 'Na tijelo djeluju dvije međusobno okomite sile od 6 N i 8 N. Kolika je rezultantna sila i koliki kut zatvara sa silom od 6 N?',
      steps: ['F = √(6² + 8²) = √100 = 10 N', 'tan φ = 8 / 6 = 1,33', 'φ = 53°'],
      answer: 'F = 10 N, φ ≈ 53° prema sili od 6 N',
    },
    {
      q: 'Voda protječe brzinom 2 m/s kroz cijev presjeka 30 cm². Koliki je protok u m³/s?',
      steps: ['S = 30 cm² = 30 · 10⁻⁴ m² = 3 · 10⁻³ m²', 'q = S · v = 3 · 10⁻³ · 2'],
      answer: 'q = 6 · 10⁻³ m³/s (6 litara u sekundi)',
    },
  ],

  mistakes: [
    '❌ 50 cm² = 0,5 m²: prefiks se mora kvadrirati, ispravno je 5 · 10⁻³ m²',
    '❌ Uvrštavanje temperature u °C u plinske zakone: ondje uvijek ide kelvin',
    '❌ Zbrajanje iznosa okomitih vektora: 3 N i 4 N pod pravim kutom daju 5 N, a ne 7 N',
  ],

  quiz: [
    { q: 'Koliko je 90 km/h u m/s?', opts: ['9', '25', '32,4', '324'], answer: 1, exp: '90 : 3,6 = 25 m/s.' },
    { q: 'Koja je veličina vektor?', opts: ['Energija', 'Tlak', 'Temperatura', 'Količina gibanja'], answer: 3, exp: 'p = mv ima smjer brzine.' },
    { q: '2 dm³ iznosi:', opts: ['2 · 10⁻³ m³', '2 · 10⁻² m³', '0,2 m³', '2 · 10⁻⁶ m³'], answer: 0, exp: '1 dm³ = (10⁻¹ m)³ = 10⁻³ m³.' },
    { q: 'Temperatura poraste s 20 °C na 50 °C. Promjena iznosi:', opts: ['303 K', '323 K', '30 K', '243 K'], answer: 2, exp: 'Razlika je jednaka u °C i u K.' },
  ],

  ultraSummary: [
    'Najprije pretvori sve u SI',
    'Prefiks se kvadrira kod površine i kubira kod obujma',
    'km/h : 3,6 = m/s',
    'Okomiti vektori: Pitagora; uz kut ide kosinus',
  ],

  connections: [
    { topic: 'Newtonovi zakoni', why: 'rastavljanje sile teže na kosini' },
    { topic: 'Električno polje', why: 'polja više naboja zbrajaju se kao vektori' },
  ],
}

const mjerenjaIGrafovi = {
  slug: 'mjerenja-i-grafovi',
  title: 'Mjerenja, pogreške i grafovi',
  subtitle: 'Srednja vrijednost, zapis rezultata i značenje nagiba',
  duration: '15 min',
  difficulty: 'srednje',
  maturaRelevance: 'visoka',
  order: 3,
  catalogOutcomes: ['Elementarne eksperimentalne vještine', 'Osnovna matematička znanja'],

  mustKnow: [
    'Srednja vrijednost: zbroj mjerenja podijeljen njihovim brojem',
    'Maksimalna apsolutna pogreška: najveće odstupanje pojedinog mjerenja od srednje vrijednosti',
    'Zapis rezultata: x = (srednja vrijednost ± pogreška) jedinica',
    'Nezavisna varijabla (ono što mijenjamo) crta se na os x, a zavisna na os y',
    'Kontrola varijabli: mijenja se samo jedna veličina, ostale su stalne',
    'Nagib pravca Δy/Δx ima fizičko značenje i jedinicu',
  ],

  quickConcept:
    'Pokus na ispitu je zapravo zadatak s grafom ili tablicom. Prepoznaj koji zakon povezuje dvije mjerene veličine, preuredi ga u oblik pravca y = kx + l i pročitaj što je nagib. Kod opruge je to konstanta elastičnosti, a kod grafa sin β prema sin α recipročni indeks loma.',

  theory: [
    {
      heading: 'Obrada niza mjerenja',
      content:
        'Pojedino mjerenje uvijek malo odstupa pa mjerimo više puta. Rezultat je srednja vrijednost, a pouzdanost opisuje pogreška. Srednja vrijednost i pogreška zapisuju se s jednakim brojem decimalnih mjesta.',
      table: null,
    },
    {
      heading: 'Što znači nagib',
      content: 'Uzmi dvije točke pravca što dalje jednu od druge, a ne točke mjerenja koje nisu na pravcu.',
      table: {
        headers: ['Graf (y prema x)', 'Nagib', 'Površina ispod grafa'],
        rows: [
          ['s prema t', 'brzina', 'nema značenje'],
          ['v prema t', 'akceleracija', 'pomak'],
          ['F prema x (opruga)', 'konstanta k', 'rad'],
          ['U prema I', 'otpor R', 'nema značenje'],
          ['Eₖ prema f (fotoefekt)', 'Planckova konstanta h', 'nema značenje'],
          ['sin β prema sin α', '1/n (iz zraka u sredstvo)', 'nema značenje'],
        ],
      },
    },
  ],

  maturaPattern:
    'U svakom od sedam pregledanih ispita barem je jedan otvoreni zadatak opisivao učenički pokus: žarišna daljina iz tablice, indeks loma iz grafa sinusa, tlak zraka u tikvici, faktor trenja s dinamometrom. Ne traži se poznavanje određenog pokusa, nego obrada podataka.',

  taskPatterns: [
    { pattern: 'Tablica parova podataka i pitanje o srednjoj vrijednosti', howToSolve: 'Izračunaj traženu veličinu za svaki redak posebno pa tek onda prosjek. Nemoj uvrštavati prosjeke izmjerenih veličina.' },
    { pattern: 'Graf pravca iz pokusa', howToSolve: 'Napiši zakon, izrazi veličinu s osi y pomoću one s osi x i izjednači nagib s onim što stoji uz x.' },
  ],

  shortcuts: [
    '📈 Pravac kroz ishodište znači proporcionalnost: x dvostruko, y dvostruko',
    '🎯 Manja relativna pogreška = preciznije mjerenje, neovisno o jedinici',
  ],

  formulas: [
    { label: 'Srednja vrijednost', formula: 'x̄ = (x₁ + x₂ + … + xₙ) / n', desc: 'Nije u knjižici.' },
    { label: 'Maksimalna apsolutna pogreška', formula: 'Δx = max |xᵢ − x̄|', desc: 'Nije u knjižici.' },
    { label: 'Relativna pogreška', formula: 'r = Δx / x̄ · 100 %', desc: 'Nije u knjižici.' },
    { label: 'Nagib pravca', formula: 'k = (y₂ − y₁) / (x₂ − x₁)', desc: 'Nije u knjižici. Jedinica nagiba je jedinica y kroz jedinicu x.' },
  ],

  tasks: [
    {
      q: 'Period njihala izmjeren je pet puta: 2,01 s; 1,98 s; 2,05 s; 2,00 s; 1,96 s. Zapiši rezultat s maksimalnom apsolutnom pogreškom.',
      steps: ['Srednja vrijednost: 10,00 / 5 = 2,00 s', 'Odstupanja: 0,01; 0,02; 0,05; 0,00; 0,04 s', 'Najveće odstupanje: 0,05 s'],
      answer: 'T = (2,00 ± 0,05) s, relativna pogreška 2,5 %',
    },
    {
      q: 'Graf sile u ovisnosti o produljenju opruge je pravac kroz točke (0,02 m; 1 N) i (0,10 m; 5 N). Kolika je konstanta elastičnosti?',
      steps: ['F = kx, pa je nagib pravca jednak k', 'k = (5 − 1) / (0,10 − 0,02) = 4 / 0,08'],
      answer: 'k = 50 N/m',
    },
  ],

  mistakes: [
    '❌ Čitanje nagiba kao y/x iz jedne točke kad pravac ne prolazi ishodištem',
    '❌ Zapis (2,0 ± 0,05) s: broj decimala mora biti jednak, dakle (2,00 ± 0,05) s',
    '❌ Previđena jedinica na osi (cm, mA, kPa) pa je rezultat kriv 100 ili 1000 puta',
  ],

  quiz: [
    { q: 'Što je nagib grafa napona U u ovisnosti o struji I?', opts: ['Snaga', 'Naboj', 'Otpor', 'Energija'], answer: 2, exp: 'U = R · I, pa je uz I koeficijent R.' },
    { q: 'Ispituješ ovisnost perioda njihala o duljini. Što mora ostati stalno?', opts: ['Duljina niti', 'Mjesto i mali kut otklona', 'Period', 'Ništa'], answer: 1, exp: 'Mijenja se samo duljina; g i uvjet malog kuta moraju ostati isti.' },
    { q: 'Mjerenja: 4,9; 5,0; 5,1 cm. Maksimalna apsolutna pogreška je:', opts: ['0,1 cm', '0,2 cm', '5,0 cm', '0,05 cm'], answer: 0, exp: 'Srednja vrijednost je 5,0 cm, a najveće odstupanje 0,1 cm.' },
    { q: 'Površina ispod v,t grafa daje:', opts: ['akceleraciju', 'silu', 'energiju', 'pomak'], answer: 3, exp: 'Umnožak brzine i vremena je pomak.' },
  ],

  ultraSummary: [
    'Rezultat = srednja vrijednost ± najveće odstupanje, s jedinicom',
    'Na osi x je ono što mijenjamo',
    'Nagib: preuredi zakon i pročitaj što stoji uz x',
    'Najprije izračunaj svaki redak tablice, zatim prosjek',
  ],

  connections: [
    { topic: 'Pravocrtno gibanje', why: 'nagib i površina v,t grafa' },
    { topic: 'Geometrijska optika', why: 'indeks loma iz grafa sinusa' },
    { topic: 'Fotoelektrični efekt', why: 'Planckova konstanta kao nagib grafa' },
  ],
}

export const module01IspitIAlati = {
  slug: 'ispit-i-alati',
  title: 'Ispit i alati',
  subtitle: 'Struktura ispita, jedinice, vektori, mjerenja i grafovi',
  icon: '🧭',
  color: '#fbbf24',
  colorDim: 'rgba(251,191,36,.08)',
  order: 1,
  chapters: [kakoIzgledaIspit, velicineIVektori, mjerenjaIGrafovi],
}
