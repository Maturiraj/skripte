/**
 * Informatika · Modul 03: Logika
 * Ishod kataloga 2026./2027.: INF SŠ A.1.5.
 */

// ─── Poglavlje 1: Tablica istinitosti ────────────────────────────────────────
const tablicaIstinitosti = {
  slug: 'tablica-istinitosti',
  title: 'Logički operatori i tablica istinitosti',
  subtitle: 'NE, I, ILI, prioritet i popunjavanje tablice s tri varijable',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 1,
  catalogOutcomes: ['A.1.5.'],

  mustKnow: [
    'NE (crta iznad slova) mijenja 0 u 1 i 1 u 0',
    'I (A · B) je 1 samo kad su oba 1',
    'ILI (A + B) je 0 samo kad su oba 0',
    'Prioritet: zagrade, pa NE, pa I, pa ILI',
    'Tablica s n varijabli ima 2ⁿ redaka: za tri varijable to je 8',
    'Tautologija je uvijek istinita (A + NE A), a kontradikcija uvijek lažna (A · NE A)',
  ],

  quickConcept:
    'Logički izraz rješava se kao račun: NE je poput predznaka, I poput množenja, a ILI poput zbrajanja. Zato A + B · C znači A + (B · C). Jedina razlika: 1 + 1 = 1, jer „istina ili istina” ostaje istina.',

  theory: [
    {
      heading: 'Osnovni operatori',
      content: 'Isti operatori pojavljuju se u tri zapisa: riječima, u logičkoj algebri i u programskome jeziku.',
      table: {
        headers: ['A', 'B', 'NE A', 'A I B', 'A ILI B'],
        rows: [
          ['0', '0', '1', '0', '0'],
          ['0', '1', '1', '0', '1'],
          ['1', '0', '0', '0', '1'],
          ['1', '1', '0', '1', '1'],
        ],
      },
    },
    {
      heading: 'Kako popuniti tablicu bez pogreške',
      content:
        'Ne računaj cijeli izraz odjednom. Rastavi ga na dijelove spojene operatorom ILI i za svaki dio napravi pomoćni stupac. Izraz Y = A · B + NE C ima dijelove A · B i NE C. Y je 1 u svakome retku u kojemu je barem jedan dio 1.',
      table: {
        headers: ['A B C', 'A · B', 'NE C', 'Y'],
        rows: [
          ['0 0 0', '0', '1', '1'],
          ['0 0 1', '0', '0', '0'],
          ['0 1 0', '0', '1', '1'],
          ['0 1 1', '0', '0', '0'],
          ['1 0 0', '0', '1', '1'],
          ['1 0 1', '0', '0', '0'],
          ['1 1 0', '1', '1', '1'],
          ['1 1 1', '1', '0', '1'],
        ],
      },
    },
    {
      heading: 'Pravila koja skraćuju posao',
      content: 'De Morganova pravila koriste se kad je crta iznad cijele zagrade. Negacija „uđe” u zagradu, a operator se zamijeni.',
      table: {
        headers: ['Izraz', 'Jednako je'],
        rows: [
          ['NE (A + B)', 'NE A · NE B'],
          ['NE (A · B)', 'NE A + NE B'],
          ['A + NE A', '1'],
          ['A · NE A', '0'],
          ['A + 1 / A · 0', '1 / 0'],
          ['A + A · B', 'A'],
        ],
      },
    },
  ],

  maturaPattern:
    'Popunjavanje tablice istinitosti za tri varijable pojavilo se u svih deset ispita od 2022. do 2026. Nosi 1 bod i priznaje se samo ako je svih osam vrijednosti točno. Uz to dolazi i izraz sa zadanim vrijednostima (Istina/Laž) ili pitanje o tautologiji.',

  taskPatterns: [
    {
      pattern: 'Popuni stupac Y za izraz s tri varijable',
      howToSolve: 'Rastavi izraz na pribrojnike. Za pribrojnik poput A · NE B pronađi retke u kojima je A = 1 i B = 0 i upiši 1. Ponovi za svaki pribrojnik. U preostale retke upiši 0.',
    },
    {
      pattern: 'Vrijednost izraza za zadane Istina/Laž',
      howToSolve: 'Uvrsti vrijednosti, stavi zagrade oko NE pa oko I, a ILI riješi zadnji. Ako je jedan pribrojnik uz ILI istinit, cijeli je izraz istinit.',
    },
  ],

  shortcuts: [
    '⚡ I traži sve jedinice, ILI traži barem jednu',
    '🧮 NE · + je isti redoslijed kao minus, puta, plus',
    '✂️ Crta iznad cijele zagrade: negiraj svaki dio i zamijeni · i +',
  ],

  formulas: [
    { label: 'Broj redaka tablice', formula: '2ⁿ', desc: 'n = broj varijabli; za A, B, C to je 2³ = 8' },
    { label: 'De Morgan', formula: 'NE (A · B) = NE A + NE B', desc: 'Vrijedi i obratno: NE (A + B) = NE A · NE B' },
  ],

  tasks: [
    {
      q: 'Popuni tablicu istinitosti za Y = NE A · C + B · NE C. Zapiši vrijednosti Y redom za ABC = 000, 001, …, 111.',
      steps: [
        'Prvi pribrojnik NE A · C je 1 kad je A = 0 i C = 1: reci 001 i 011',
        'Drugi pribrojnik B · NE C je 1 kad je B = 1 i C = 0: reci 010 i 110',
        'U tim recima Y = 1, u ostalima Y = 0',
      ],
      answer: '0 1 1 1 0 0 1 0',
    },
    {
      q: 'Koja je vrijednost izraza NE a ILI b I NE c ako su a i c Istina, a b Laž?',
      steps: [
        'NE a = Laž, NE c = Laž',
        'Najprije I: b I NE c = Laž I Laž = Laž',
        'Zatim ILI: Laž ILI Laž = Laž',
      ],
      answer: 'Laž',
    },
    {
      q: 'Popuni tablicu za Y = NE (A + B) + A · C (redom od 000 do 111).',
      steps: [
        'NE (A + B) = NE A · NE B, a to je 1 za 000 i 001',
        'A · C je 1 za 101 i 111',
        'Ostali reci su 0',
      ],
      answer: '1 1 0 0 0 1 0 1',
    },
  ],

  mistakes: [
    '❌ Rješavanje slijeva nadesno: u A + B · C prvo se računa B · C',
    '❌ NE (A · B) = NE A · NE B: pri ulasku negacije operator se mora zamijeniti',
    '❌ Zapis 1 + 1 = 2 ili 10: u logici je 1 + 1 = 1',
    '❌ Promijenjen redoslijed redaka: uvijek 000, 001, 010, 011, 100, 101, 110, 111',
  ],

  quiz: [
    {
      q: 'Koji je izraz tautologija?',
      opts: ['A + NE A', 'A · NE A', 'A · A', 'A + A'],
      answer: 0,
      exp: 'Jedan od A i NE A uvijek je 1, pa je zbroj uvijek 1.',
    },
    {
      q: 'Za koliko je redaka tablice izraz Y = A · B · C jednak 1?',
      opts: ['1', '3', '4', '7'],
      answer: 0,
      exp: 'Umnožak je 1 samo kad su sve tri varijable 1.',
    },
    {
      q: 'Čemu je jednak izraz NE (A + NE B)?',
      opts: ['NE A + B', 'NE A · NE B', 'A · NE B', 'NE A · B'],
      answer: 3,
      exp: 'De Morgan: negiraj oba dijela i zamijeni + s ·. NE A · NE (NE B) = NE A · B.',
    },
  ],

  ultraSummary: [
    'Redoslijed: zagrade, NE, I, ILI',
    'I je 1 samo za sve jedinice, ILI je 0 samo za sve nule',
    'Tri varijable = 8 redaka, od 000 do 111',
    'Pribrojnik po pribrojnik: upiši jedinice, ostalo su nule',
    'De Morgan: negacija uđe u zagradu i zamijeni operator',
  ],

  connections: [
    { topic: 'Logički uvjet iz teksta', why: 'Isti operatori opisuju stvarne uvjete' },
    { topic: 'Grananje', why: 'and, or i not u programu imaju isti prioritet' },
  ],
}

// ─── Poglavlje 2: Logički uvjet iz teksta ────────────────────────────────────
const uvjetIzTeksta = {
  slug: 'logicki-uvjet-iz-teksta',
  title: 'Logički uvjet iz teksta',
  subtitle: 'Od rečenice do izraza s I, ILI i NE',
  duration: '16 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 2,
  catalogOutcomes: ['A.1.5.', 'B.1.2.'],

  mustKnow: [
    '„i”, „uz uvjet da”, „pri čemu” → I',
    '„ili”, „odnosno”, „barem jedno od” → ILI',
    '„barem 12”, „najmanje 12” → ≥ 12; „najviše 5” → ≤ 5; „više od 7” → > 7',
    '„djeljiv s 4” → N % 4 == 0; „nije djeljiv s 4” → N % 4 > 0 ili N % 4 != 0',
    'NE (x > 6) je isto što i x <= 6',
    'I se izvodi prije ILI, pa zagrade trebaju kad ILI mora ići prvo',
  ],

  quickConcept:
    'Rečenicu prevodi u dva koraka. Prvo svaku tvrdnju zapiši kao usporedbu, npr. „cijena manja od 50” postaje C < 50. Zatim ih spoji onako kako su spojene u rečenici i provjeri treba li zagrada.',

  theory: [
    {
      heading: 'Riječi koje odlučuju o znaku',
      content: 'Najviše bodova gubi se na granici: pripada li sam broj rješenju ili ne.',
      table: {
        headers: ['Tekst', 'Uvjet', 'Suprotno (NE)'],
        rows: [
          ['barem / najmanje 20', 'x >= 20', 'x < 20'],
          ['najviše 20', 'x <= 20', 'x > 20'],
          ['više od 20', 'x > 20', 'x <= 20'],
          ['manje od 20', 'x < 20', 'x >= 20'],
          ['od 10 do 20 (uključivo)', 'x >= 10 I x <= 20', 'x < 10 ILI x > 20'],
        ],
      },
    },
    {
      heading: 'Kad je zagrada nužna',
      content:
        'Uvjet „član kluba i mlađi od 18 ili stariji od 65” ima dva značenja. Bez zagrade K I G < 18 ILI G > 65 vrijedi i za starije od 65 koji nisu članovi. Ako član mora biti svatko, pišemo K I (G < 18 ILI G > 65). Provjeri izraz na jednome primjeru koji razlikuje ta dva značenja.',
      table: null,
    },
  ],

  maturaPattern:
    'Jedan zadatak višestrukoga izbora daje priču i varijable, a ponuđena su četiri slična izraza. Razlikuju se u jednome operatoru, zagradi ili znaku usporedbe. Pojavljuje se i pojednostavljivanje intervala, npr. koje brojeve opisuje izraz s NE.',

  taskPatterns: [
    {
      pattern: 'Priča + varijable A, B, C, četiri ponuđena izraza',
      howToSolve: 'Sam napiši izraz prije nego što pogledaš odgovore. Ako dvojiš između dva, uvrsti konkretne brojeve za koje izrazi daju različit rezultat.',
    },
    {
      pattern: 'Koje vrijednosti x zadovoljavaju izraz?',
      howToSolve: 'Makni NE tako da okreneš usporedbu, zatim svaki interval nacrtaj na brojevnome pravcu. I je presjek, a ILI unija.',
    },
  ],

  shortcuts: [
    '🎯 barem → >=, najviše → <=',
    '🔄 NE okreće znak: > postaje <=, < postaje >=, == postaje !=',
    '📐 I = presjek intervala, ILI = unija',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Kino daje popust ako je osoba mlađa od 15 ili ako je studentica/student (S) i film počinje prije 17 sati. G je broj godina, a P sat početka. Zapiši uvjet.',
      steps: [
        '„mlađa od 15” → G < 15',
        '„student i prije 17” → S I P < 17',
        'Dva su dijela spojena s „ili”; I ima prednost, pa zagrada nije nužna',
      ],
      answer: 'G < 15 ILI S I P < 17',
    },
    {
      q: 'Pojednostavi: x > 3 I NE (x > 9) ILI x > 5 I x < 12. Koje cijele brojeve opisuje?',
      steps: [
        'NE (x > 9) je x <= 9, pa je prvi dio 3 < x <= 9',
        'Drugi dio je 5 < x < 12',
        'ILI je unija: od 3 (isključivo) do 12 (isključivo)',
      ],
      answer: '3 < x < 12, dakle 4, 5, …, 11',
    },
    {
      q: 'Napiši uvjet da je N dvoznamenkasti prirodni broj koji nije djeljiv s 3.',
      steps: ['Dvoznamenkast: N >= 10 I N <= 99', 'Nije djeljiv s 3: N % 3 != 0', 'Sve mora vrijediti istodobno, pa spajamo s I'],
      answer: 'N >= 10 I N <= 99 I N % 3 != 0',
    },
  ],

  mistakes: [
    '❌ „barem 20” kao x > 20: broj 20 mora biti uključen',
    '❌ NE (x > 6) kao x < 6: gubi se vrijednost 6',
    '❌ Uvjet djeljivosti s cijelim dijeljenjem N // 4 == 0: to vrijedi za brojeve od 0 do 3, a ne za višekratnike',
    '❌ Izostavljena zagrada kad ILI mora ići prije I',
  ],

  quiz: [
    {
      q: 'Koji izraz znači „ocjena P je najmanje 3, a broj izostanaka S je najviše 10”?',
      opts: ['P > 3 I S < 10', 'P >= 3 ILI S <= 10', 'P >= 3 I S <= 10', 'P <= 3 I S >= 10'],
      answer: 2,
      exp: 'Najmanje je >=, najviše je <=, a oba uvjeta moraju vrijediti.',
    },
    {
      q: 'Čemu je jednako NE (x >= 2 I x <= 8)?',
      opts: ['x < 2 I x > 8', 'x < 2 ILI x > 8', 'x <= 2 ILI x >= 8', 'x > 2 I x < 8'],
      answer: 1,
      exp: 'De Morgan: okreni obje usporedbe i zamijeni I s ILI.',
    },
    {
      q: 'Za koji N vrijedi N % 2 == 0 I NE (N % 5 == 0)?',
      opts: ['10', '15', '20', '14'],
      answer: 3,
      exp: '14 je paran i nije djeljiv s 5. Brojevi 10 i 20 djeljivi su s 5, a 15 je neparan.',
    },
  ],

  ultraSummary: [
    'Svaka tvrdnja postaje jedna usporedba',
    'barem je >=, najviše je <=',
    'NE okreće znak usporedbe',
    'I ide prije ILI; zagrada mijenja redoslijed',
    'Sumnju između dva odgovora riješi konkretnim brojem',
  ],

  connections: [
    { topic: 'Grananje', why: 'Isti uvjet pišeš iza naredbe if' },
    { topic: 'Program iz priče: računanje i grananje', why: 'U 35. zadatku uvjet moraš sam izvesti iz priče' },
  ],
}

export const module03Logika = {
  slug: 'logika',
  title: 'Logički izrazi',
  subtitle: 'Tablice istinitosti, prioritet operatora i uvjeti iz teksta',
  icon: '🔀',
  color: '#f472b6',
  colorDim: 'rgba(244,114,182,.08)',
  order: 3,
  chapters: [tablicaIstinitosti, uvjetIzTeksta],
}
