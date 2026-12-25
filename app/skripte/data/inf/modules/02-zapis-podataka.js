/**
 * Informatika · Modul 02: Brojevni sustavi i zapis podataka
 * Ishod kataloga 2026./2027.: INF SŠ A.1.4. (prijenos podataka i C.1.2.)
 */

// ─── Poglavlje 1: Brojevni sustavi ───────────────────────────────────────────
const brojevniSustavi = {
  slug: 'brojevni-sustavi',
  title: 'Brojevni sustavi',
  subtitle: 'Pretvorba između dekadskoga, binarnoga i heksadekadskoga zapisa',
  duration: '25 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 1,
  catalogOutcomes: ['A.1.4.'],

  mustKnow: [
    'Sustav s bazom B ima znamenke od 0 do B − 1',
    'Heksadekadske znamenke: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15',
    'Jedna heksadekadska znamenka = točno 4 bita',
    'Binarno → dekadski: zbroji potencije broja 2 na mjestima gdje je 1',
    'Dekadski → binarno: dijeli s 2 i čitaj ostatke odozdo prema gore',
    'Mjesta iza zareza vrijede 1/2, 1/4, 1/8, 1/16…',
  ],

  quickConcept:
    'U dekadskome sustavu mjesta vrijede 1, 10, 100, a u binarnome 1, 2, 4, 8, 16. Broj je zbroj mjesta na kojima stoji 1. Heksadekadski zapis samo je kraći način pisanja binarnoga: svake četiri binarne znamenke zamijeniš jednom.',

  theory: [
    {
      heading: 'Skupine po četiri bita',
      content:
        'Tablicu ne moraš učiti napamet. Vrijednosti mjesta u skupini su 8, 4, 2, 1: skupina 1011 je 8 + 2 + 1 = 11, dakle B. Pri pretvorbi binarnoga broja u heksadekadski grupiraj zdesna nalijevo i po potrebi dodaj nule sprijeda.',
      table: {
        headers: ['Dek', 'Bin', 'Hex', 'Dek', 'Bin', 'Hex'],
        rows: [
          ['0', '0000', '0', '8', '1000', '8'],
          ['1', '0001', '1', '9', '1001', '9'],
          ['2', '0010', '2', '10', '1010', 'A'],
          ['3', '0011', '3', '11', '1011', 'B'],
          ['4', '0100', '4', '12', '1100', 'C'],
          ['5', '0101', '5', '13', '1101', 'D'],
          ['6', '0110', '6', '14', '1110', 'E'],
          ['7', '0111', '7', '15', '1111', 'F'],
        ],
      },
    },
    {
      heading: 'Brojevi sa zarezom',
      content:
        'Cijeli dio pretvori dijeljenjem s 2, a decimalni dio množenjem s 2: zapisuj cijeli dio umnoška odozgo prema dolje dok ne ostane 0. Za 0,625: 1,25 → 1; 0,5 → 0; 1,0 → 1, dakle 0,101. Za heksadekadski zapis desno od zareza grupiraj slijeva nadesno i nule dodaj na kraj.',
      table: null,
    },
  ],

  maturaPattern:
    'Pretvorbe su u svakome ispitu. Najčešće su to dva podzadatka po 1 bod (dekadska vrijednost i heksadekadski zapis istoga registra) i jedno pitanje višestrukoga izbora, npr. u kojemu sustavu može biti zapisan neki broj.',

  taskPatterns: [
    {
      pattern: 'U kojemu sustavu može biti zapisan broj…?',
      howToSolve: 'Nađi najveću znamenku. Baza mora biti barem za jedan veća od nje. Broj sa znamenkom 8 ne može biti u bazi 8, ali može u bazama 10 i 16.',
    },
    {
      pattern: 'Koliko jedinica ili nula ima binarni zapis heksadekadskoga broja?',
      howToSolve: 'Svaku znamenku zapiši s 4 bita, izostavi vodeće nule prve skupine ako se ne radi o registru i prebroji.',
    },
  ],

  shortcuts: [
    '⚡ 8-4-2-1 iznad svake skupine od četiri bita',
    '✅ Neparan broj binarno završava s 1, paran s 0',
    '📏 128 64 32 16 8 4 2 1: napiši taj niz na margini čim dobiješ ispit',
  ],

  formulas: [
    { label: 'Vrijednost binarnoga broja', formula: '… + b₂·4 + b₁·2 + b₀·1', desc: 'Svako mjesto vrijedi dvostruko više od desnoga susjeda' },
    { label: 'Broj različitih zapisa', formula: '2ⁿ', desc: 'S n bitova može se zapisati 2ⁿ različitih podataka' },
  ],

  tasks: [
    {
      q: 'Pretvori 10110110₂ u dekadski i heksadekadski zapis.',
      steps: ['Dekadski: 128 + 32 + 16 + 4 + 2 = 182', 'Skupine: 1011 | 0110', '1011 = B, 0110 = 6'],
      answer: '182 i B6',
    },
    {
      q: 'Zapiši dekadski broj 45,75 u binarnome i heksadekadskome sustavu.',
      steps: [
        '45 = 32 + 8 + 4 + 1 → 101101',
        '0,75 = 0,5 + 0,25 → 0,11',
        'Binarno: 101101,11',
        'Skupine: 0010 | 1101 , 1100 → 2, D, C',
      ],
      answer: '101101,11 i 2D,C',
    },
    {
      q: 'Koliko nula ima binarni zapis broja 5C8₁₆ (bez vodećih nula)?',
      steps: ['5 = 0101, C = 1100, 8 = 1000', 'Spojeno bez vodeće nule: 10111001000', 'Jedinica je 5, znamenaka 11, dakle nula je 6'],
      answer: '6',
    },
  ],

  mistakes: [
    '❌ Grupiranje slijeva: 110110 je 11|0110 = 36₁₆, a ne 1101|10',
    '❌ Čitanje ostataka odozgo prema dolje: prvi ostatak je zadnja znamenka',
    '❌ Dodavanje nula na krivu stranu: lijevo od zareza sprijeda, desno od zareza straga',
    '❌ Pisanje „10” umjesto A u heksadekadskome zapisu',
  ],

  quiz: [
    {
      q: 'Koja je najveća znamenka u sustavu s bazom 5?',
      opts: ['3', '4', '5', '6'],
      answer: 1,
      exp: 'Znamenke idu od 0 do B − 1, dakle do 4.',
    },
    {
      q: 'Koliko je 7E₁₆ u dekadskome sustavu?',
      opts: ['114', '122', '126', '134'],
      answer: 2,
      exp: '7 · 16 + 14 = 126.',
    },
    {
      q: 'Kako se 100 zapisuje binarno?',
      opts: ['1100100', '1101000', '1010100', '1100010'],
      answer: 0,
      exp: '64 + 32 + 4 = 100, dakle 1100100.',
    },
    {
      q: 'U kojemu sustavu može biti zapisan broj 394?',
      opts: ['s bazom 16', 's bazom 2', 's bazom 8', 's bazom 9'],
      answer: 0,
      exp: 'Znamenka 9 traži bazu veću od 9, a od ponuđenih je to samo 16.',
    },
  ],

  ultraSummary: [
    'Baza B ima znamenke 0 … B − 1',
    'Bin → dek: zbroji 128, 64, 32, 16, 8, 4, 2, 1 gdje je 1',
    'Bin ↔ hex: skupine po 4 bita, zdesna',
    'Decimalni dio: mjesta 1/2, 1/4, 1/8',
    'n bitova daje 2ⁿ različitih zapisa',
  ],

  connections: [
    { topic: 'Binarno zbrajanje i dvojni komplement', why: 'Predznačeni brojevi koriste isti zapis s drukčijim prvim bitom' },
    { topic: 'Slika i boje', why: 'Boja #E83E8C su tri heksadekadska broja' },
  ],
}

// ─── Poglavlje 2: Zbrajanje i dvojni komplement ──────────────────────────────
const dvojniKomplement = {
  slug: 'dvojni-komplement',
  title: 'Binarno zbrajanje i dvojni komplement',
  subtitle: 'Prijenos, registar i zapis negativnih brojeva',
  duration: '22 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 2,
  catalogOutcomes: ['A.1.4.'],

  mustKnow: [
    '1 + 1 = 10: pišemo 0, prenosimo 1; 1 + 1 + 1 = 11: pišemo 1, prenosimo 1',
    'Registar ima stalan broj bitova, pa se broj dopunjuje nulama sprijeda',
    'U dvojnome komplementu prvi bit 1 znači da je broj negativan',
    'Negativan broj: zapiši pozitivni, zamijeni sve bitove, dodaj 1',
    'Raspon za n bitova: od −2ⁿ⁻¹ do 2ⁿ⁻¹ − 1; za 8 bitova od −128 do 127',
    'Pozitivan broj u dvojnome komplementu zapisuje se isto kao obični binarni',
  ],

  quickConcept:
    'U dvojnome komplementu prvi bit ima negativnu vrijednost. U 8-bitovnome registru mjesta vrijede −128, 64, 32, 16, 8, 4, 2, 1. Zato je 11111111 = −128 + 127 = −1. Tim pravilom svaki registar pročitaš jednim zbrajanjem.',

  theory: [
    {
      heading: 'Dva načina čitanja negativnoga broja',
      content:
        'Prvi način: −128 pribroji ostale vrijednosti. Za 10110010 to je −128 + 32 + 16 + 2 = −78. Drugi način: zamijeni bitove (01001101), dodaj 1 (01001110 = 78) i stavi minus. Oba daju isto; drugi upotrijebi za provjeru.',
      table: null,
    },
    {
      heading: 'Raspon ovisi o broju bitova',
      content: 'Pozitivnih je za jedan manje od negativnih jer nula zauzima jedno mjesto među zapisima koji počinju s 0.',
      table: {
        headers: ['Bitova', 'Najmanji', 'Najveći', 'Ukupno zapisa'],
        rows: [
          ['4', '−8', '7', '16'],
          ['8', '−128', '127', '256'],
          ['16', '−2¹⁵ = −32 768', '2¹⁵ − 1 = 32 767', '2¹⁶ = 65 536'],
          ['32', '−2³¹', '2³¹ − 1', '2³²'],
        ],
      },
    },
  ],

  maturaPattern:
    'Dvojni komplement pojavio se u svih deset ispita od 2022. do 2026. Tipičan je par: zadan je 8-bitovni registar, traže se heksadekadski zapis i dekadska vrijednost u dvojnome komplementu. Zbrajanje dvaju binarnih brojeva zaseban je podzadatak.',

  taskPatterns: [
    {
      pattern: 'Registar zapisan u dvojnome komplementu, koja je dekadska vrijednost?',
      howToSolve: 'Pogledaj prvi bit. Ako je 0, čitaj kao običan broj. Ako je 1, uzmi −128 i pribroji ostala mjesta na kojima je 1.',
    },
    {
      pattern: 'Koliko bitova treba ako je najveći broj 2¹⁵ − 1?',
      howToSolve: 'Najveći je 2ⁿ⁻¹ − 1, pa je n − 1 = 15 i n = 16. Ako je zadan ukupan broj zapisa 2¹⁶, tada je odmah n = 16, a to su 2 bajta.',
    },
  ],

  shortcuts: [
    '➖ Prvi bit 1 → kreni od −128',
    '🔁 Brzi komplement: prepiši zdesna do prve jedinice (i nju), ostalo zamijeni',
    '🧷 −1 je u svakome registru niz samih jedinica',
  ],

  formulas: [
    { label: 'Najmanji broj', formula: '−2ⁿ⁻¹', desc: 'n = broj bitova registra' },
    { label: 'Najveći broj', formula: '2ⁿ⁻¹ − 1', desc: 'Jedno mjesto zauzima nula' },
  ],

  tasks: [
    {
      q: 'Zbroji binarne brojeve 101101 i 11011.',
      steps: [
        'Poravnaj zdesna: 101101 + 011011',
        'Zdesna: 1+1=10 (0, prijenos 1); 0+1+1=10 (0, 1); 1+0+1=10 (0, 1); 1+1+1=11 (1, 1); 0+1+1=10 (0, 1); 1+0+1=10',
        'Kontrola: 45 + 27 = 72 = 64 + 8',
      ],
      answer: '1001000',
    },
    {
      q: 'U 8-bitovnome registru piše 11010110. Koja je dekadska vrijednost ako je riječ o dvojnome komplementu?',
      steps: ['Prvi bit je 1, broj je negativan', '−128 + 64 + 16 + 4 + 2 = −42', 'Provjera: 00101001 + 1 = 00101010 = 42'],
      answer: '−42',
    },
    {
      q: 'Zapiši −50 u 8-bitovnome registru i u heksadekadskome obliku.',
      steps: ['50 = 00110010', 'Zamijeni bitove: 11001101', 'Dodaj 1: 11001110', 'Skupine: 1100 = C, 1110 = E'],
      answer: '11001110, odnosno CE',
    },
  ],

  mistakes: [
    '❌ Zaboravljeno „+ 1” nakon zamjene bitova: rezultat promaši za jedan',
    '❌ Komplementiranje pozitivnoga broja: 37 se u registru zapisuje samo dopunjen nulama',
    '❌ Zapis bez punoga broja bitova: 110010 treba prvo dopuniti na 00110010',
    '❌ Raspon 8 bitova kao −127 do 128: ispravno je −128 do 127',
  ],

  quiz: [
    {
      q: 'Koliko je 11111100 u 8-bitovnome dvojnom komplementu?',
      opts: ['−4', '252', '−3', '−124'],
      answer: 0,
      exp: '−128 + 64 + 32 + 16 + 8 + 4 = −4.',
    },
    {
      q: 'Koji je najveći broj u 10-bitovnome registru s dvojnim komplementom?',
      opts: ['1024', '1023', '512', '511'],
      answer: 3,
      exp: '2⁹ − 1 = 511.',
    },
    {
      q: 'Koliko je 1111 + 1 u binarnome sustavu?',
      opts: ['1112', '10000', '11110', '1000'],
      answer: 1,
      exp: '15 + 1 = 16 = 10000.',
    },
  ],

  ultraSummary: [
    '1 + 1 = 10, prenosi se 1',
    'Prvi bit 1 = negativan; u 8 bitova vrijedi −128',
    'Negativan zapis: zamijeni bitove i dodaj 1',
    'Raspon: −2ⁿ⁻¹ do 2ⁿ⁻¹ − 1',
    'Pozitivan broj samo dopuni nulama sprijeda',
  ],

  connections: [
    { topic: 'Brojevni sustavi', why: 'Bez brzih potencija broja 2 dvojni komplement je spor' },
    { topic: 'Varijable, operatori i tablica praćenja', why: 'Cjelobrojni tipovi u programu imaju isti raspon' },
  ],
}

// ─── Poglavlje 3: Memorija i tekst ───────────────────────────────────────────
const memorijaITekst = {
  slug: 'memorija-i-tekst',
  title: 'Memorija, adresiranje i zapis teksta',
  subtitle: 'KiB, MiB, GiB, broj adresnih bitova i ASCII',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 3,
  catalogOutcomes: ['A.1.4.'],

  mustKnow: [
    '1 B = 8 bitova',
    '1 KiB = 2¹⁰ B = 1024 B, 1 MiB = 2²⁰ B, 1 GiB = 2³⁰ B, 1 TiB = 2⁴⁰ B',
    '1 kB = 1000 B, 1 MB = 1 000 000 B: bez slova „i” to su potencije broja 10',
    'Prošireni ASCII: 1 znak = 1 B, 256 različitih znakova',
    'Za 2ⁿ adresa treba n bitova; svaki bajt ima svoju adresu',
    '32 GiB = 2⁵ · 2³⁰ = 2³⁵ B, pa treba 35 adresnih bitova',
  ],

  quickConcept:
    'Ne množi velike brojeve, nego zbrajaj eksponente. 4 MiB je 2² · 2²⁰ = 2²² B. Dijeljenje oduzima eksponente: 2²² : 2¹⁰ = 2¹² = 4096. Bez džepnoga računala to je razlika između pola minute i pet minuta.',

  theory: [
    {
      heading: 'Ljestvica jedinica',
      content:
        'Prema većoj jedinici dijeli s 1024, prema manjoj množi s 1024. Kad uspoređuješ veličine, sve pretvori u istu jedinicu. Decimalni broj približno je dovoljan: 0,01 TiB ≈ 10 GiB.',
      table: {
        headers: ['Jedinica', 'Bajtova', 'Odnos'],
        rows: [
          ['KiB', '2¹⁰', '1024 B'],
          ['MiB', '2²⁰', '1024 KiB'],
          ['GiB', '2³⁰', '1024 MiB'],
          ['TiB', '2⁴⁰', '1024 GiB'],
        ],
      },
    },
    {
      heading: 'Zapis teksta',
      content:
        'Svaki znak, i razmak, ima svoj brojčani kôd. Osnovni ASCII ima 7 bitova (128 znakova), a prošireni 8 bitova (256 znakova). Unicode obuhvaća znakove svih pisama; u zapisu UTF-8 slova č, š i ž zauzimaju po 2 bajta, a engleska slova po 1.',
      table: null,
    },
  ],

  maturaPattern:
    'Ima tri oblika: poredaj memorije po veličini (1 bod), knjiga s jednakim brojem znakova po stranici (2 podzadatka) i broj bitova za adresiranje RAM-a. Brojevi su gotovo uvijek potencije broja 2, pa se sve može skratiti.',

  taskPatterns: [
    {
      pattern: 'Datoteka od N stranica zauzima X MiB, koliko je znakova na stranici?',
      howToSolve: 'Pretvori sve u potencije broja 2, podijeli bajtove brojem stranica. U proširenome ASCII-ju broj bajtova jednak je broju znakova.',
    },
    {
      pattern: 'Koliko bitova treba za adresiranje memorije od X GiB?',
      howToSolve: 'Zapiši X GiB kao 2ⁿ bajtova. Odgovor je n, a ne 2ⁿ.',
    },
  ],

  shortcuts: [
    '🔟 Ki-Mi-Gi-Ti = 10-20-30-40 u eksponentu',
    '➕ Množenje potencija zbraja eksponente, dijeljenje ih oduzima',
    '🔤 Prošireni ASCII: broj znakova = broj bajtova',
  ],

  formulas: [
    { label: 'Adresni bitovi', formula: '2ⁿ = broj bajtova', desc: 'n je broj bitova adrese' },
    { label: 'Veličina teksta', formula: 'znakova · bajtova po znaku', desc: 'U proširenome ASCII-ju 1 B po znaku' },
  ],

  tasks: [
    {
      q: 'Knjiga ima 256 stranica i zauzima 1 MiB. Kodirana je proširenim ASCII kôdom. Koliko je znakova na stranici i koliko takvih knjiga stane na USB ključić od 8 GiB?',
      steps: [
        '1 MiB = 2²⁰ B, 256 = 2⁸',
        '2²⁰ : 2⁸ = 2¹² = 4096 B, dakle 4096 znakova',
        '8 GiB = 2³³ B; 2³³ : 2²⁰ = 2¹³ = 8192',
      ],
      answer: '4096 znakova; 8192 knjige',
    },
    {
      q: 'Koliko najmanje bitova treba za adresiranje svakoga bajta memorije od 8 GiB?',
      steps: ['8 = 2³, GiB = 2³⁰ B', '2³ · 2³⁰ = 2³³ bajtova', 'Za 2³³ adresa trebaju 33 bita'],
      answer: '33',
    },
    {
      q: 'Poredaj od najmanje: 0,5 GiB, 600 MiB, 2²⁸ B, 0,001 TiB.',
      steps: ['0,5 GiB = 512 MiB', '2²⁸ B = 2⁸ MiB = 256 MiB', '0,001 TiB = 1,024 GiB ≈ 1049 MiB'],
      answer: '2²⁸ B < 0,5 GiB < 600 MiB < 0,001 TiB',
    },
  ],

  mistakes: [
    '❌ Odgovor 2³³ umjesto 33: traži se broj bitova, a ne broj adresa',
    '❌ Miješanje b i B: 1 B = 8 b',
    '❌ Računanje 1 KiB = 1000 B: to je 1 kB',
    '❌ Zaboravljeni razmaci: i razmak je znak koji zauzima bajt',
  ],

  quiz: [
    {
      q: 'Koliko je bitova potrebno za prikaz 128 različitih podataka?',
      opts: ['6', '7', '8', '128'],
      answer: 1,
      exp: '2⁷ = 128.',
    },
    {
      q: 'Koliko znakova stane u 4 KiB uz prošireni ASCII?',
      opts: ['4000', '4096', '32 768', '512'],
      answer: 1,
      exp: '4 · 1024 = 4096 bajtova, svaki znak zauzima 1 bajt.',
    },
    {
      q: 'Što je najveće?',
      opts: ['3000 MiB', '3 · 10⁹ B', '300 000 KiB', '3 GiB'],
      answer: 3,
      exp: '3 GiB = 3072 MiB, više od 3000 MiB. 3 · 10⁹ B je oko 2861 MiB, a 300 000 KiB oko 293 MiB.',
    },
  ],

  ultraSummary: [
    '1 B = 8 b; Ki, Mi, Gi, Ti = 2¹⁰, 2²⁰, 2³⁰, 2⁴⁰',
    'Sve pretvori u potencije broja 2 i računaj s eksponentima',
    'Prošireni ASCII: 1 znak = 1 B',
    '2ⁿ bajtova traži n adresnih bitova',
    'Prije usporedbe svedi na istu jedinicu',
  ],

  connections: [
    { topic: 'Slika i boje', why: 'Isti račun s bitovima po pikselu umjesto po znaku' },
    { topic: 'Prijenos podataka', why: 'Brzina je u bitovima, a veličina u bajtovima' },
  ],
}

// ─── Poglavlje 4: Slika i boje ───────────────────────────────────────────────
const slikaIBoje = {
  slug: 'slika-i-boje',
  title: 'Slika i boje',
  subtitle: 'Pikseli, dubina boje, veličina slike i heksadekadski zapis boje',
  duration: '18 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 4,
  catalogOutcomes: ['A.1.4.'],

  mustKnow: [
    'Veličina nesažete slike = širina · visina · bitova po pikselu',
    'S n bitova po pikselu dobiva se 2ⁿ boja: 8 bitova = 256 boja',
    '24 bita = 3 bajta: po 8 bitova za crvenu, zelenu i plavu (RGB)',
    'Heksadekadska boja #RRGGBB: po dvije znamenke za svaku boju',
    'Skeniranje: broj piksela = duljina u inčima · razlučivost (ppi/dpi)',
    'Zaslon koristi RGB, a pisač CMYK (cyan, magenta, žuta, crna)',
  ],

  quickConcept:
    'Slika je mreža točkica (piksela), a za svaku se pamti broj koji označava boju. Više bitova po pikselu znači više mogućih boja, ali i veću datoteku. Sve ostalo je množenje i pretvaranje jedinica.',

  theory: [
    {
      heading: 'Koliko boja, koliko bitova',
      content: 'Ako je zadan broj boja, najprije nađi broj bitova: 2ⁿ mora biti barem toliki.',
      table: {
        headers: ['Bitova po pikselu', 'Boja', 'Bajtova po pikselu'],
        rows: [
          ['1', '2', '1/8'],
          ['4', '16', '1/2'],
          ['8', '256', '1'],
          ['16', '65 536', '2'],
          ['24', '≈ 16,7 milijuna', '3'],
        ],
      },
    },
    {
      heading: 'Boja kao heksadekadski broj',
      content:
        'U #FF8000 crvena je FF = 255, zelena 80 = 128, a plava 00 = 0. #000000 je crna, a #FFFFFF bijela. Kad su sve tri vrijednosti jednake, dobije se siva. U crno-bijeloj slici od 8 × 8 točaka svaki je red jedan bajt, npr. 18₁₆ = 00011000 znači da su obojene dvije srednje točke.',
      table: null,
    },
  ],

  maturaPattern:
    'Račun veličine slike dolazi u većini ispita, često kao dio priče o fotografijama, mapi ili skeniranju. Traži se veličina u KiB ili MiB, broj slika koje stanu u zadani prostor ili broj boja.',

  taskPatterns: [
    {
      pattern: 'Dimenzije u pikselima i bitovi po pikselu, traži se MiB',
      howToSolve: 'Bitove odmah pretvori u bajtove (24 → 3), dimenzije u potencije broja 2, pomnoži i oduzmi 20 od eksponenta.',
    },
    {
      pattern: 'Skenirana slika u inčima i ppi',
      howToSolve: 'Za svaku stranicu posebno pomnoži inče i ppi. Tek onda računaj kao s običnom slikom.',
    },
  ],

  shortcuts: [
    '🎨 24 bita = 3 bajta, 16 bitova = 2 bajta',
    '📐 1024 · 1024 piksela = 2²⁰ piksela, pa je broj MiB jednak broju bajtova po pikselu',
    '⚫ #000000 crna, #FFFFFF bijela',
  ],

  formulas: [
    { label: 'Veličina slike', formula: 'Š · V · b : 8', desc: 'Š i V u pikselima, b = bitova po pikselu, rezultat u bajtovima' },
    { label: 'Broj boja', formula: '2ᵇ', desc: 'b = bitova po pikselu' },
  ],

  tasks: [
    {
      q: 'Slika ima 2048 × 1024 piksela, a boja svakoga piksela zapisana je s 24 bita. Kolika je u MiB?',
      steps: ['24 bita = 3 B', '2048 · 1024 = 2¹¹ · 2¹⁰ = 2²¹ piksela', '3 · 2²¹ B = 6 · 2²⁰ B'],
      answer: '6 MiB',
    },
    {
      q: 'Slika od 640 × 512 piksela sprema se u 256 boja. Koliko KiB zauzima?',
      steps: ['256 = 2⁸, dakle 8 bitova = 1 B po pikselu', '640 · 512 B; 512 B je pola KiB', '640 : 2 = 320'],
      answer: '320 KiB',
    },
    {
      q: 'Skenira se list 8 × 10 inča uz 128 ppi i 8 bitova po pikselu. Kolika je datoteka u KiB?',
      steps: ['Širina: 8 · 128 = 1024 piksela', 'Visina: 10 · 128 = 1280 piksela', '1024 · 1280 · 1 B = 1280 KiB'],
      answer: '1280 KiB',
    },
  ],

  mistakes: [
    '❌ Množenje s 256 umjesto s 8 bitova: broj boja nije broj bitova',
    '❌ Rezultat u bitovima protumačen kao bajtovi: podijeli s 8',
    '❌ Jednom primijenjen ppi: množi se i širina i visina',
    '❌ C u CMYK kao „crna”: C je cyan, a crna je K',
  ],

  quiz: [
    {
      q: 'Koliko se boja može prikazati s 5 bitova po pikselu?',
      opts: ['10', '25', '32', '64'],
      answer: 2,
      exp: '2⁵ = 32.',
    },
    {
      q: 'Koja je boja #00FF00?',
      opts: ['crvena', 'zelena', 'plava', 'žuta'],
      answer: 1,
      exp: 'Redoslijed je crvena, zelena, plava, a najveću vrijednost ima srednja.',
    },
    {
      q: 'Koliko slika od 512 × 512 piksela s 2 B po pikselu stane u 8 MiB?',
      opts: ['4', '8', '16', '32'],
      answer: 2,
      exp: 'Jedna slika: 2⁹ · 2⁹ · 2 = 2¹⁹ B. 8 MiB = 2²³ B, a 2²³ : 2¹⁹ = 16.',
    },
  ],

  ultraSummary: [
    'Veličina = širina · visina · bitovi po pikselu',
    'n bitova → 2ⁿ boja',
    '24 bita = 3 B = RGB',
    '#RRGGBB: po dvije hex znamenke za boju',
    'Inči · ppi = pikseli, za obje stranice',
  ],

  connections: [
    { topic: 'Sažimanje podataka', why: 'Izračunana veličina vrijedi za sliku bez kompresije' },
    { topic: 'Prijenos podataka', why: 'Veličina slike često je prvi korak zadatka o brzini' },
  ],
}

// ─── Poglavlje 5: Prijenos podataka ──────────────────────────────────────────
const prijenosPodataka = {
  slug: 'prijenos-podataka',
  title: 'Prijenos podataka',
  subtitle: 'Veličina, brzina i vrijeme prijenosa; zapis IPv4 adrese',
  duration: '15 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 5,
  catalogOutcomes: ['A.1.4.', 'C.1.2.'],

  mustKnow: [
    'vrijeme = veličina u bitovima : brzina u bitovima po sekundi',
    'Veličina datoteke je u bajtovima, a brzina u bitovima, pa množi s 8',
    '1 kb/s = 1000 b/s, 1 Mb/s = 1 000 000 b/s',
    'KiB i MiB u veličini i dalje su potencije broja 2',
    'Oznaka 20/5 Mbit/s: preuzimanje 20, slanje 5',
    'IPv4 adresa ima 32 bita: četiri broja od 0 do 255, svaki po 8 bitova',
  ],

  quickConcept:
    'Datoteka je količina vode, a brzina je protok cijevi. Vrijeme dobiješ dijeljenjem, ali tek kad su obje veličine u istoj jedinici: u bitovima. Većina pogrešaka nastaje jer netko zaboravi pomnožiti s 8.',

  theory: [
    {
      heading: 'Postupak u četiri koraka',
      content:
        '1. Veličinu svih datoteka zbroji u bajtovima. 2. Pomnoži s 8. 3. Brzinu pretvori u b/s. 4. Podijeli. Ako je zadan KiB ili MiB, zapiši ga točno (1 MiB = 1 048 576 B). U takvim zadatcima brzina je često 2,048 ili 4,096 Mb/s, pa se brojevi lijepo skrate.',
      table: null,
    },
    {
      heading: 'IPv4 adresa',
      content:
        'Svaki uređaj na mreži ima IP adresu. IPv4 zapisuje se kao četiri dekadska broja odvojena točkama. Svaki pretvori zasebno u 8 bitova: 192.168.1.10 je 11000000.10101000.00000001.00001010. Broj veći od 255 ne može biti dio IPv4 adrese.',
      table: null,
    },
  ],

  maturaPattern:
    'Zadatak o prijenosu pojavio se u svih deset ispita od 2022. do 2026., obično kao kratki odgovor za 1 bod. Traži se vrijeme, brzina ili broj datoteka koje se stignu poslati. Pretvorba IPv4 adrese došla je u oba roka 2022.',

  taskPatterns: [
    {
      pattern: 'Veličina i brzina zadane, traži se vrijeme',
      howToSolve: 'Bajtove pomnoži s 8, Mb/s pretvori u b/s, podijeli. Kod oznake poput 20/5 provjeri šalje li se datoteka ili preuzima.',
    },
    {
      pattern: 'Zadano je vrijeme, traži se broj datoteka',
      howToSolve: 'Najprije izračunaj koliko se bitova prenese u tome vremenu, pa podijeli veličinom jedne datoteke u bitovima. Zaokruži naniže.',
    },
  ],

  shortcuts: [
    '✖️8 Uvijek pretvori B u b prije dijeljenja',
    '⬆️ „Postaviti”, „poslati”, „objaviti” = slanje (upload), drugi broj u oznaci',
    '🧮 125 000 B = 1 Mb, 125 B = 1 kb',
  ],

  formulas: [
    { label: 'Vrijeme prijenosa', formula: 't = 8 · V : v', desc: 'V u bajtovima, v u bitovima po sekundi, t u sekundama' },
    { label: 'Preneseno u vremenu t', formula: 'V = v · t : 8', desc: 'Rezultat u bajtovima' },
  ],

  tasks: [
    {
      q: 'Tri fotografije zauzimaju po 2 000 000 B. Koliko sekundi traje slanje brzinom 6 Mb/s?',
      steps: ['Ukupno 6 000 000 B', 'U bitovima: 48 000 000 b', '48 000 000 : 6 000 000 = 8'],
      answer: '8 s',
    },
    {
      q: 'Veza ima brzinu 40/10 Mbit/s. Koliko traje postavljanje videa od 25 000 000 B na internet?',
      steps: ['Postavljanje je slanje, pa vrijedi 10 Mbit/s', '25 000 000 · 8 = 200 000 000 b', '200 000 000 : 10 000 000 = 20'],
      answer: '20 s',
    },
    {
      q: 'Datoteka od 250 KiB prenese se za 2 sekunde. Kolika je brzina u kb/s?',
      steps: ['250 · 1024 = 256 000 B', '256 000 · 8 = 2 048 000 b', '2 048 000 : 2 = 1 024 000 b/s'],
      answer: '1024 kb/s',
    },
  ],

  mistakes: [
    '❌ Dijeljenje bajtova bitovima po sekundi: rezultat je 8 puta premalen',
    '❌ 1 Mb/s = 1 048 576 b/s: za brzine vrijede potencije broja 10',
    '❌ Korištenje brzine preuzimanja kad se datoteka šalje',
  ],

  quiz: [
    {
      q: 'Koliko traje prijenos 5 000 000 B brzinom 8 Mb/s?',
      opts: ['0,625 s', '5 s', '40 s', '8 s'],
      answer: 1,
      exp: '40 000 000 b : 8 000 000 b/s = 5 s.',
    },
    {
      q: 'Koja od navedenih može biti IPv4 adresa?',
      opts: ['193.256.1.4', '10.0.0.7', '192.168.5', '300.1.1.1'],
      answer: 1,
      exp: 'Moraju biti četiri broja, svaki od 0 do 255.',
    },
    {
      q: 'Kako se binarno zapisuje dio adrese 172?',
      opts: ['10101100', '10110100', '10101010', '11001100'],
      answer: 0,
      exp: '128 + 32 + 8 + 4 = 172.',
    },
  ],

  ultraSummary: [
    't = bitovi : (bitovi po sekundi)',
    'Bajtovi · 8 = bitovi',
    'Brzina: k = 1000, M = 1 000 000',
    'Oznaka X/Y: preuzimanje / slanje',
    'IPv4 = 4 broja od 0 do 255 = 32 bita',
  ],

  connections: [
    { topic: 'Memorija, adresiranje i zapis teksta', why: 'Pretvorba KiB i MiB u bajtove' },
    { topic: 'Internet, suradnja i e-pošta', why: 'Što se zapravo prenosi mrežom i kojim uslugama' },
  ],
}

export const module02ZapisPodataka = {
  slug: 'zapis-podataka',
  title: 'Brojevni sustavi i zapis podataka',
  subtitle: 'Binarno, heksadekadski, dvojni komplement, memorija, slika i prijenos',
  icon: '🔢',
  color: '#60a5fa',
  colorDim: 'rgba(96,165,250,.08)',
  order: 2,
  chapters: [brojevniSustavi, dvojniKomplement, memorijaITekst, slikaIBoje, prijenosPodataka],
}
