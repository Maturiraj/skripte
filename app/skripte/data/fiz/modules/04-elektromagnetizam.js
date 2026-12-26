/**
 * Fizika, modul 04: Elektromagnetizam (25 % ispita).
 * Ishodi prema NCVVO ispitnom katalogu za 2026./2027., tablica 5. Zadatci su vlastiti.
 */
import { figPolje, figRadijalnoPolje, figKrug, figSerijskiParalelni, figLorentz, figEfektivniNapon } from '../figures.js'

const coulomb = {
  slug: 'naboj-i-coulombov-zakon',
  title: 'Električni naboj i Coulombov zakon',
  subtitle: 'Elektriziranje, očuvanje naboja i sila između naboja',
  duration: '18 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 1,
  catalogOutcomes: ['FIZ SŠ B.2.6.'],

  mustKnow: [
    'Naboj je višekratnik elementarnog naboja e = 1,6 · 10⁻¹⁹ C',
    'Istoimeni naboji se odbijaju, raznoimeni privlače',
    'Naboj postoji i u vodičima i u izolatorima; u vodičima se elektroni mogu slobodno gibati',
    'Ukupni naboj izoliranog sustava je stalan',
    'Dodir dviju jednakih metalnih kuglica: naboj se podijeli popola, q = (q₁ + q₂)/2',
    'Coulombov zakon: F = (k/εᵣ) · q₁q₂/r²',
  ],

  quickConcept:
    'Trljanjem se naboj ne stvara, nego elektroni prelaze s jednog tijela na drugo. Sila između naboja ponaša se kao gravitacija: dvaput dalje, četiri puta slabije. Ali može i odbijati, a tekućina ili plastika oko naboja ju oslabi εᵣ puta.',

  theory: [
    {
      heading: 'Elektriziranje',
      content: 'Metalno tijelo možemo nabiti i bez dodira (influencijom), jer se slobodni elektroni u njemu razmaknu.',
      table: {
        headers: ['Način', 'Što se događa'],
        rows: [
          ['trljanje', 'elektroni prelaze s tijela na tijelo, naboji su suprotni'],
          ['dodir', 'naboj se raspodijeli, tijela su istoimeno nabijena'],
          ['influencija', 'naboji se u vodiču razdvoje zbog blizine nabijenog tijela'],
        ],
      },
    },
    {
      heading: 'Coulombova sila u ravnoteži',
      content:
        'Kuglice na nitima su zadatak o silama: teža, napetost niti, Coulombova sila i, u tekućini, uzgon. Za nit otklonjenu za kut φ prema vertikali vrijedi tan φ = F_C/(mg), odnosno F_C/(mg − F_u) u tekućini.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 7 zadataka, od toga 2 otvorena od 4 boda. Otvoreni spajaju Coulombovu silu s težinom, napetošću niti ili uzgonom. Zatvoreni: dodir kuglica, promjena sile pri promjeni εᵣ i razmaka.',

  taskPatterns: [
    { pattern: 'Mijenjaju se razmak i sredstvo', howToSolve: 'F ~ 1/(εᵣr²). Dvostruki εᵣ i dvostruki r: sila 2 · 4 = 8 puta manja.' },
    { pattern: 'Uzastopni dodiri jednakih kuglica', howToSolve: 'Računaj redom, svaki put prosjek trenutačnih naboja s predznakom.' },
  ],

  shortcuts: [
    '🔋 U izraz za silu uvrsti iznose naboja, a smjer odredi iz „isti se odbijaju”',
    '🧲 III. Newtonov zakon: sile na oba naboja jednake su i kad naboji nisu',
  ],

  formulas: [
    { label: 'Coulombov zakon', formula: 'F = (k/εᵣ) · q₁q₂/r²', desc: 'U knjižici formula. k = 9 · 10⁹ N·m²/C², zrak εᵣ ≈ 1.' },
    { label: 'Broj elementarnih naboja', formula: 'q = Ne', desc: 'Nije u knjižici.' },
  ],

  tasks: [
    {
      q: 'Naboji 2 μC i 3 μC razmaknuti su 30 cm u zraku. Kolika je sila među njima, a kolika u vodi (εᵣ = 80)?',
      steps: ['F = 9 · 10⁹ · 2 · 10⁻⁶ · 3 · 10⁻⁶ / 0,3²', 'F = 0,054 / 0,09 = 0,6 N', 'U vodi: 0,6 / 80'],
      answer: '0,6 N u zraku, 7,5 mN u vodi',
    },
    {
      q: 'Dvije jednake metalne kuglice s nabojima +8 nC i −2 nC dotaknu se i razmaknu na 3 cm. Kolikom silom djeluju jedna na drugu?',
      steps: ['q = (8 − 2)/2 = 3 nC na svakoj', 'F = 9 · 10⁹ · (3 · 10⁻⁹)² / (0,03)²'],
      answer: 'F = 9 · 10⁻⁵ N, odbojna',
    },
  ],

  mistakes: [
    '❌ Razmak nije kvadriran ili je ostao u cm',
    '❌ Prosjek naboja bez predznaka: +8 i −2 daju +3, a ne +5',
    '❌ „Veći naboj djeluje većom silom”: sile su jednake po iznosu',
  ],

  quiz: [
    { q: 'Razmak dvaju naboja smanji se tri puta. Sila je:', opts: ['3 puta veća', '3 puta manja', '9 puta veća', '9 puta manja'], answer: 2, exp: 'F ~ 1/r².' },
    { q: 'Kuglice +6e i −10e (jednake, metalne) dotaknu se. Svaka ima:', opts: ['−2e', '+8e', '−4e', '−8e'], answer: 0, exp: '(6 − 10)/2 = −2.' },
    { q: 'Naboji se prenesu iz zraka u sredstvo εᵣ = 4 uz isti razmak. Sila je:', opts: ['4 puta veća', '16 puta manja', 'ista', '4 puta manja'], answer: 3, exp: 'F ~ 1/εᵣ.' },
    { q: 'Neutralno tijelo postane pozitivno nabijeno kad:', opts: ['primi protone', 'izgubi elektrone', 'primi elektrone', 'izgubi neutrone'], answer: 1, exp: 'Prelaze samo elektroni.' },
  ],

  ultraSummary: [
    'Naboj se ne stvara, samo premješta',
    'Dodir jednakih kuglica: prosjek s predznakom',
    'F = kq₁q₂/(εᵣr²)',
    'Kuglica na niti: tan φ = F_C/mg',
  ],

  connections: [
    { topic: 'Gravitacija', why: 'isti oblik zakona' },
    { topic: 'Električno polje', why: 'polje je sila po jedinici naboja' },
    { topic: 'Model atoma', why: 'Coulombova sila drži elektron uz jezgru' },
  ],
}

const elektricnoPolje = {
  slug: 'elektricno-polje-i-napon',
  title: 'Električno polje, potencijal i napon',
  subtitle: 'Polje točkastog naboja, homogeno polje i gibanje čestice',
  duration: '22 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 2,
  catalogOutcomes: ['FIZ SŠ B.2.7.'],

  mustKnow: [
    'E = F/q, smjer polja je smjer sile na pozitivan naboj',
    'Polje točkastog naboja: E = (k/εᵣ) · q/r²; od pozitivnog, prema negativnom naboju',
    'Polja više naboja zbrajaju se kao vektori',
    'Homogeno polje između ploča: E = U/d',
    'Rad polja: W = qU; ubrzanje iz mirovanja: qU = ½mv²',
    'Unutar nabijenog vodiča u ravnoteži polje je nula',
  ],

  quickConcept:
    'Naboj mijenja prostor oko sebe, a drugi naboj to „osjeti” kao silu. Napon je energija po jedinici naboja: 12 V znači da svaki kulon dobije 12 J. Zato nabijena čestica koja prođe napon U dobije energiju qU, bez obzira na put.',

  theory: [
    {
      heading: 'Smjer polja točkastog naboja',
      content:
        'Polje točkastog naboja je radijalno. Pozitivan probni naboj odbija se od pozitivnog naboja i privlači prema negativnom naboju. Tako određuješ smjer svakog doprinosa prije zbrajanja polja.',
      figure: figRadijalnoPolje,
    },
    {
      heading: 'Polje dvaju naboja na spojnici',
      content:
        'Nacrtaj smjer polja svakog naboja u traženoj točki. Između raznoimenih naboja polja su istog smjera i zbrajaju se. Između istoimenih su suprotna i mogu se poništiti, bliže manjem naboju. Točka nule za q i 9q: r₁/r₂ = √(1/9) = 1/3.',
      table: null,
    },
    {
      heading: 'Čestica u homogenom polju',
      content:
        'Akceleracija je stalna: a = qE/m = qU/(md). Čestica puštena uzduž silnica giba se kao u slobodnom padu, a čestica koja uleti okomito na silnice po paraboli, kao horizontalni hitac. Elektron skreće suprotno od smjera polja.',
      figure: figPolje,
      table: {
        headers: ['Veličina', 'Jedinica', 'Vrsta'],
        rows: [
          ['polje E', 'N/C = V/m', 'vektor'],
          ['potencijal φ', 'V = J/C', 'skalar'],
          ['napon U = φ₁ − φ₂', 'V', 'skalar'],
        ],
      },
    },
  ],

  maturaPattern:
    'U sedam ispita: 8 zadataka, od toga 2 otvorena od 3 boda (ukupno polje dvaju naboja u točki na spojnici, jednom i uz εᵣ). Zatvoreni: putanja čestice u polju, točka u kojoj je polje nula, polje unutar šuplje metalne kugle.',

  taskPatterns: [
    { pattern: 'Ukupno polje u točki na spojnici', howToSolve: 'Izračunaj E₁ i E₂ s udaljenostima do te točke, odredi smjerove strelicama, zatim zbroji ili oduzmi.' },
    { pattern: 'Brzina čestice nakon napona U', howToSolve: 'qU = ½mv² → v = √(2qU/m). Vrijedi za brzine znatno manje od c.' },
  ],

  shortcuts: [
    '➡️ Silnice: od plusa prema minusu',
    '⚡ Elektronvolt: elektron koji prođe 1 V dobije 1 eV = 1,6 · 10⁻¹⁹ J',
    '🛡 Faradayev kavez: u metalnom oklopu E = 0',
  ],

  formulas: [
    { label: 'Električno polje', formula: 'E = F/q,  E = (k/εᵣ) · q/r²', desc: 'U knjižici formula.' },
    { label: 'Homogeno polje', formula: 'E = U/d', desc: 'U knjižici. d je razmak ploča.' },
    { label: 'Rad polja', formula: 'W = qU', desc: 'U knjižici.' },
    { label: 'Potencijal', formula: 'φ = (k/εᵣ) · q/r', desc: 'U knjižici. Nije kvadrat r.' },
  ],

  tasks: [
    {
      q: 'Naboji +4 nC i −4 nC razmaknuti su 20 cm u zraku. Koliko je polje na sredini spojnice?',
      steps: ['r = 0,1 m za oba naboja', 'E₁ = E₂ = 9 · 10⁹ · 4 · 10⁻⁹ / 0,01 = 3600 N/C', 'Oba polja usmjerena su prema negativnom naboju pa se zbrajaju'],
      answer: 'E = 7200 N/C, prema negativnom naboju',
    },
    {
      q: 'Elektron se iz mirovanja ubrza naponom 200 V. Koliku brzinu postigne?',
      steps: ['eU = ½mv²', 'v = √(2 · 1,6 · 10⁻¹⁹ · 200 / 9,11 · 10⁻³¹)'],
      answer: 'v = 8,4 · 10⁶ m/s',
    },
    {
      q: 'Između ploča razmaknutih 4 cm napon je 120 V. Kolika sila djeluje na elektron?',
      steps: ['E = U/d = 120 / 0,04 = 3000 V/m', 'F = eE = 1,6 · 10⁻¹⁹ · 3000'],
      answer: 'F = 4,8 · 10⁻¹⁶ N, prema pozitivnoj ploči',
    },
  ],

  mistakes: [
    '❌ Zbrajanje iznosa polja bez provjere smjerova',
    '❌ Udaljenost između naboja uvrštena umjesto udaljenosti do točke',
    '❌ Elektron skreće u smjeru polja: ispravno je suprotno',
  ],

  quiz: [
    { q: 'Proton uleti okomito na silnice homogenog električnog polja. Putanja je:', opts: ['kružnica', 'parabola', 'pravac', 'spirala'], answer: 1, exp: 'Stalna sila u stalnom smjeru, kao horizontalni hitac.' },
    { q: 'Polje točkastog naboja na dvostrukoj udaljenosti je:', opts: ['dvostruko manje', 'jednako', 'osam puta manje', 'četiri puta manje'], answer: 3, exp: 'E ~ 1/r².' },
    { q: 'Unutar šuplje nabijene metalne kugle polje je:', opts: ['nula', 'najveće u središtu', 'kao na površini', 'usmjereno prema središtu'], answer: 0, exp: 'Naboj je na vanjskoj površini.' },
    { q: 'Elektron i proton ubrzani su istim naponom. Jednaku imaju:', opts: ['brzinu', 'količinu gibanja', 'kinetičku energiju', 'akceleraciju'], answer: 2, exp: 'Eₖ = eU za obje čestice.' },
  ],

  ultraSummary: [
    'E = kq/(εᵣr²), zbraja se vektorski',
    'Ploče: E = U/d',
    'qU = ½mv²',
    'Okomit ulaz: parabola',
    'U vodiču E = 0',
  ],

  connections: [
    { topic: 'Hitci', why: 'ista matematika parabole' },
    { topic: 'Lorentzova sila', why: 'u magnetskom polju putanja je kružnica, ne parabola' },
    { topic: 'De Broglieva valna duljina', why: 'elektron ubrzan naponom' },
  ],
}

const kondenzatori = {
  slug: 'kondenzatori',
  title: 'Kondenzatori',
  subtitle: 'Kapacitet, dielektrik i pohranjena energija',
  duration: '15 min',
  difficulty: 'srednje',
  maturaRelevance: 'visoka',
  order: 3,
  catalogOutcomes: ['FIZ SŠ B.2.7.'],

  mustKnow: [
    'Kapacitet: C = q/U, jedinica farad (F)',
    'Pločasti kondenzator: C = ε₀εᵣS/d',
    'C ovisi samo o građi (S, d, εᵣ), ne o naboju ni naponu',
    'Spojen na izvor: U ostaje stalan',
    'Odspojen od izvora: q ostaje stalan',
    'Energija: W = ½CU²',
  ],

  quickConcept:
    'Kondenzator je spremnik naboja. Veće ploče i manji razmak znače veći spremnik, a dielektrik ga još poveća. Ključno je pitanje je li spremnik spojen na izvor: ako jest, napon je zadan izvorom; ako nije, naboj nema kamo otići.',

  theory: [
    {
      heading: 'Spojen ili odspojen',
      content: 'Prvo odredi kako se mijenja C, zatim što je stalno, i tek onda ostalo iz C = q/U.',
      table: {
        headers: ['Umetnemo dielektrik (C raste εᵣ puta)', 'Spojen na izvor', 'Odspojen'],
        rows: [
          ['napon U', 'isti', 'εᵣ puta manji'],
          ['naboj q', 'εᵣ puta veći', 'isti'],
          ['polje E = U/d', 'isto', 'εᵣ puta manje'],
          ['energija', 'εᵣ puta veća', 'εᵣ puta manja'],
        ],
      },
    },
    {
      heading: 'Promjena razmaka ploča',
      content:
        'Povećanje razmaka smanjuje kapacitet. Uz spojen izvor naboj se smanji i polje oslabi; uz odspojen izvor napon poraste, a polje ostane isto.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 4 zadatka, svi zatvoreni, u 3 ispita. Uvijek ista ideja: kondenzator spojen na izvor ili odspojen, pa se umetne dielektrik ili razmaknu ploče.',

  taskPatterns: [
    { pattern: '„Nakon toga se odspoji od izvora”', howToSolve: 'Označi q = stalno. Energiju računaj iz W = q²/(2C): veći C znači manju energiju.' },
    { pattern: '„Ostaje spojen na bateriju”', howToSolve: 'Označi U = stalno. Tada je W = ½CU² i raste s C.' },
  ],

  shortcuts: [
    '🔌 Spojen: U zaključan. Odspojen: q zaključan.',
    '📉 Dvostruki razmak ploča: polovina kapaciteta',
  ],

  formulas: [
    { label: 'Kapacitet', formula: 'C = q/U', desc: 'U knjižici formula.' },
    { label: 'Pločasti kondenzator', formula: 'C = ε₀εᵣS/d', desc: 'U knjižici. ε₀ = 8,85 · 10⁻¹² F/m.' },
    { label: 'Energija', formula: 'W = ½CU²', desc: 'U knjižici.' },
    { label: 'Energija preko naboja', formula: 'W = q²/(2C)', desc: 'Nije u knjižici, slijedi uvrštavanjem U = q/C.' },
  ],

  tasks: [
    {
      q: 'Zračni kondenzator ima ploče od 200 cm² razmaknute 1 mm i spojen je na 100 V. Koliki su kapacitet, naboj i energija?',
      steps: ['C = 8,85 · 10⁻¹² · 0,02 / 0,001 = 1,77 · 10⁻¹⁰ F', 'q = CU = 1,77 · 10⁻⁸ C', 'W = ½CU² = 8,85 · 10⁻⁷ J'],
      answer: 'C = 177 pF, q = 17,7 nC, W = 0,89 μJ',
    },
    {
      q: 'Kondenzator se nabije na 60 V, odspoji i zatim ispuni dielektrikom εᵣ = 4. Koliki je novi napon i kako se promijenila energija?',
      steps: ['q je stalan, C je 4 puta veći', 'U = q/C → 60 / 4 = 15 V', 'W = q²/(2C) → 4 puta manja'],
      answer: 'U = 15 V, energija je četiri puta manja',
    },
  ],

  mistakes: [
    '❌ „Veći napon, veći kapacitet”: poraste naboj, a C ostaje isti',
    '❌ Ista pravila za spojen i odspojen kondenzator',
    '❌ cm² i mm uvršteni bez pretvorbe',
  ],

  quiz: [
    { q: 'Kondenzator ostaje spojen na bateriju, a razmak ploča se udvostruči. Napon:', opts: ['ostaje isti', 'udvostruči se', 'prepolovi se', 'padne na nulu'], answer: 0, exp: 'Napon određuje baterija.' },
    { q: 'Isti slučaj: naboj na pločama:', opts: ['ostaje isti', 'udvostruči se', 'prepolovi se', 'učetverostruči se'], answer: 2, exp: 'C se prepolovi, a q = CU.' },
    { q: 'Odspojenom kondenzatoru umetnemo dielektrik. Energija:', opts: ['poraste', 'smanji se', 'ostane ista', 'nestane'], answer: 1, exp: 'W = q²/(2C), a C poraste.' },
    { q: 'Kapacitet ne ovisi o:', opts: ['površini ploča', 'razmaku ploča', 'dielektriku', 'naponu'], answer: 3, exp: 'C je svojstvo građe kondenzatora.' },
  ],

  ultraSummary: [
    'C = q/U = ε₀εᵣS/d',
    'Spojen: U stalan. Odspojen: q stalan',
    'W = ½CU² = q²/(2C)',
    'Dielektrik povećava C',
  ],

  connections: [
    { topic: 'Električno polje', why: 'polje između ploča E = U/d' },
    { topic: 'Izmjenična struja', why: 'kapacitivni otpor R_C = 1/(Cω)' },
    { topic: 'Elektromagnetski valovi', why: 'LC titrajni krug' },
  ],
}

const strujniKrugovi = {
  slug: 'strujni-krugovi',
  title: 'Električna struja i strujni krugovi',
  subtitle: 'Otpor, Ohmov zakon, spojevi otpornika, rad i snaga',
  duration: '28 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 4,
  catalogOutcomes: ['FIZ SŠ C.2.8.'],

  mustKnow: [
    'Struja: I = Δq/Δt, jedinica amper (A = C/s)',
    'Ohmov zakon: I = U/R',
    'Otpor vodiča: R = ρl/S; dvostruki polumjer znači četiri puta manji otpor',
    'Serijski: ista struja, naponi se zbrajaju, R = R₁ + R₂',
    'Paralelno: isti napon, struje se zbrajaju, 1/R = 1/R₁ + 1/R₂; ukupni otpor manji je od najmanjeg',
    'Realni izvor: I = ε/(R_u + R_v), napon na stezaljkama U = ε − IR_v',
    'Snaga: P = UI = I²R = U²/R',
  ],

  quickConcept:
    'Struja je kao voda u cijevima. U seriji sva voda prolazi kroz svaku cijev, pa je struja svugdje ista. U paraleli se dijeli, i više je ide tamo gdje je otpor manji. Dodavanje paralelne grane uvijek smanjuje ukupni otpor jer otvara novi put.',

  theory: [
    {
      heading: 'Serija i paralela prije mješovitog spoja',
      content:
        'Otpornici u istoj negranatoj putanji nose istu struju. Otpornici između istih dviju točaka imaju isti napon. Ta dva pravila vrijede i za dijelove većeg kruga.',
      figure: figSerijskiParalelni,
    },
    {
      heading: 'Kako riješiti mješoviti spoj',
      content:
        'Kreni od najudaljenijeg dijela sheme prema izvoru. Zamijeni paralele i serije jednim otporom dok ne ostane jedan. Izračunaj ukupnu struju, a zatim se vraćaj: struja kroz seriju je ista, a na paraleli je isti napon.',
      figure: figKrug,
      table: {
        headers: ['', 'Serijski', 'Paralelno'],
        rows: [
          ['struja', 'ista', 'zbraja se'],
          ['napon', 'zbraja se', 'isti'],
          ['n jednakih otpornika R', 'nR', 'R/n'],
          ['veću snagu troši', 'veći otpor (I²R)', 'manji otpor (U²/R)'],
          ['pregori jedna žarulja', 'sve se ugase', 'ostale svijetle'],
        ],
      },
    },
    {
      heading: 'Rad i snaga struje',
      content:
        'Obavljeni rad (energija) je W = Pt = UIt. U kućanstvu se mjeri u kWh: grijač od 2 kW za 1,5 h potroši 3 kWh.',
      table: null,
    },
  ],

  maturaPattern:
    'Među najčešćim temama ispita: 12 zadataka u sedam ispita, od toga 5 otvorenih, najčešće za 4 boda. Tipovi: omjer struja prije i poslije isključenja otpornika uz unutarnji otpor, struja u jednoj grani iz zadane snage, sklopka u dva položaja, presjek žice iz snage.',

  taskPatterns: [
    { pattern: 'Zadana snaga na jednom otporniku', howToSolve: 'I = √(P/R) ili U = √(PR) za taj otpornik, zatim po pravilima serije i paralele do traženog.' },
    { pattern: 'Uključi se ili isključi jedna grana', howToSolve: 'Nacrtaj dva kruga i izračunaj ukupni otpor i struju za svaki. Izvor (ε i R_v) je isti.' },
    { pattern: 'Promjena duljine i polumjera žice', howToSolve: 'R ~ l/r². Duljina 4 puta, polumjer 2 puta veći: 4/4 = 1, otpor je isti.' },
  ],

  shortcuts: [
    '➗ Dva otpornika paralelno: R = R₁R₂/(R₁ + R₂)',
    '✅ Provjera: paralelni otpor mora biti manji od najmanjeg u spoju',
    '💡 Struja se u paraleli dijeli obrnuto otporima: 3 Ω i 6 Ω dobivaju 2/3 i 1/3',
  ],

  formulas: [
    { label: 'Jakost struje', formula: 'I = Δq/Δt,  I = U/R', desc: 'U knjižici formula.' },
    { label: 'Otpor vodiča', formula: 'R = ρl/S', desc: 'U knjižici. ρ je otpornost materijala.' },
    { label: 'Spojevi otpornika', formula: 'R = R₁ + R₂ + …;  1/R = 1/R₁ + 1/R₂ + …', desc: 'U knjižici.' },
    { label: 'Realni izvor', formula: 'I = ε/(R_u + R_v)', desc: 'U knjižici. R_v je unutarnji otpor.' },
    { label: 'Snaga', formula: 'P = UI', desc: 'U knjižici. P = I²R = U²/R izvedi sam.' },
  ],

  tasks: [
    {
      q: 'Izvor 12 V unutarnjeg otpora 1 Ω spojen je na otpornik 2 Ω u seriji s paralelom 3 Ω i 6 Ω. Kolika je ukupna struja i struja kroz otpornik od 6 Ω?',
      steps: ['Paralela: 3 · 6/9 = 2 Ω', 'R_u = 2 + 2 = 4 Ω', 'I = 12/(4 + 1) = 2,4 A', 'Napon na paraleli: 2,4 · 2 = 4,8 V', 'I₆ = 4,8 / 6'],
      answer: 'I = 2,4 A, I₆ = 0,8 A',
    },
    {
      q: 'Koliki je otpor bakrene žice duge 50 m i presjeka 1,5 mm²? ρ = 1,7 · 10⁻⁸ Ω·m',
      steps: ['S = 1,5 · 10⁻⁶ m²', 'R = 1,7 · 10⁻⁸ · 50 / 1,5 · 10⁻⁶'],
      answer: 'R = 0,57 Ω',
    },
    {
      q: 'Grijač snage 2 kW radi na 230 V. Kolika struja kroz njega prolazi, koliki mu je otpor i koliko energije potroši za 1,5 h?',
      steps: ['I = P/U = 2000 / 230 = 8,7 A', 'R = U²/P = 230² / 2000 = 26,5 Ω', 'W = 2 kW · 1,5 h'],
      answer: 'I = 8,7 A, R = 26,5 Ω, W = 3 kWh',
    },
  ],

  mistakes: [
    '❌ Zaboravljena recipročna vrijednost: 1/R = 1/3 + 1/6 = 1/2 → R = 2 Ω, a ne 0,5 Ω',
    '❌ Izostavljen unutarnji otpor izvora',
    '❌ mm² pretvoren kao 10⁻³: ispravno je 10⁻⁶ m²',
    '❌ U = IR s ukupnim naponom na jednom otporniku u seriji',
  ],

  quiz: [
    { q: 'Tri otpornika od 6 Ω spojena su paralelno. Ukupni otpor je:', opts: ['18 Ω', '6 Ω', '3 Ω', '2 Ω'], answer: 3, exp: 'R/n = 6/3.' },
    { q: 'Žici se duljina udvostruči, a presjek ostane isti. Otpor je:', opts: ['dvostruko veći', 'dvostruko manji', 'isti', 'četiri puta veći'], answer: 0, exp: 'R ~ l.' },
    { q: 'U paralelnom spoju triju žarulja jedna pregori. Ostale (idealni izvor):', opts: ['ugase se', 'svijetle jednako', 'svijetle jače', 'svijetle slabije'], answer: 1, exp: 'Napon na njima se ne mijenja.' },
    { q: 'Otpornik od 5 Ω troši 20 W. Struja kroz njega je:', opts: ['4 A', '100 A', '2 A', '0,25 A'], answer: 2, exp: 'I = √(20/5) = 2 A.' },
  ],

  ultraSummary: [
    'I = U/R, P = UI = I²R = U²/R',
    'Serija: ista struja. Paralela: isti napon',
    'R = ρl/S, polumjer djeluje kvadratno',
    'Realni izvor: ε = I(R_u + R_v)',
    'Pojednostavi do jednog otpora pa se vraćaj natrag',
  ],

  connections: [
    { topic: 'Toplina', why: 'grijač predaje toplinu Q = Pt' },
    { topic: 'Amperova sila', why: 'struja iz I = q/t u magnetskom polju' },
    { topic: 'Mjerenja i grafovi', why: 'otpor kao nagib U,I grafa' },
  ],
}

const magnetskoPolje = {
  slug: 'magnetsko-polje',
  title: 'Magnetsko polje',
  subtitle: 'Trajni magneti, ravni vodič i zavojnica',
  duration: '15 min',
  difficulty: 'srednje',
  maturaRelevance: 'visoka',
  order: 5,
  catalogOutcomes: ['FIZ SŠ B.3.1.'],

  mustKnow: [
    'Silnice izvan magneta idu od N prema S, unutar magneta od S prema N; uvijek su zatvorene',
    'Pojedinačni magnetski pol ne postoji: prepolovljeni magnet opet ima N i S',
    'Oko ravnog vodiča silnice su koncentrične kružnice, smjer daje pravilo desne ruke',
    'Ravni vodič: B = μ₀I/(2πr)',
    'Zavojnica: B = μ₀μᵣNI/l; željezna jezgra višestruko pojačava polje',
    'Jedinica B je tesla (T)',
  ],

  quickConcept:
    'Svaka struja stvara magnetsko polje. Obuhvatiš li vodič desnom rukom s palcem u smjeru struje, prsti pokazuju smjer polja. Savij vodič u zavojnicu i polja zavoja se zbroje, pa zavojnica postaje štapićasti magnet koji se može uključiti i isključiti.',

  theory: [
    {
      heading: 'Pravilo desne ruke',
      content: 'Isto pravilo, dvije primjene. Točka (•) znači polje iz papira, križić (×) u papir.',
      table: {
        headers: ['Oblik vodiča', 'Palac', 'Savijeni prsti'],
        rows: [
          ['ravni vodič', 'smjer struje', 'smjer silnica oko vodiča'],
          ['zavojnica', 'smjer polja u zavojnici, prema N polu', 'smjer struje u zavojima'],
        ],
      },
    },
    {
      heading: 'Polje više vodiča',
      content:
        'Polja se zbrajaju kao vektori. Između dvaju paralelnih vodiča sa strujama suprotnih smjerova polja su istog smjera i zbrajaju se, a uz struje istog smjera se oduzimaju i točno na sredini između jednakih struja poništavaju.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 5 zadataka, svi zatvoreni, u 5 ispita. Traži se crtež silnica magneta, smjer igle kompasa pokraj zavojnice, polje između dvaju vodiča ili usporedba zavojnica iz tablice (N, l, jezgra).',

  taskPatterns: [
    { pattern: 'Usporedba polja više zavojnica', howToSolve: 'Usporedi NI/l, ali prvo pogledaj jezgru: željezo ima μᵣ reda stotina i više pa odlučuje.' },
    { pattern: 'Smjer ukupnog polja dvaju vodiča u točki', howToSolve: 'Za svaki vodič posebno primijeni desnu ruku, nacrtaj oba vektora i zbroji.' },
  ],

  shortcuts: [
    '✋ Desna ruka: palac struja, prsti polje',
    '🧭 Igla kompasa poravna se s poljem, N kraj pokazuje smjer B',
  ],

  formulas: [
    { label: 'Ravni vodič', formula: 'B = μ₀μᵣ I/(2πr)', desc: 'U knjižici formula. μ₀ = 4π · 10⁻⁷ T·m/A.' },
    { label: 'Zavojnica', formula: 'B = μ₀μᵣ NI/l', desc: 'U knjižici. l je duljina zavojnice, ne žice.' },
  ],

  tasks: [
    {
      q: 'Kolika je magnetska indukcija 4 cm od dugog ravnog vodiča u zraku kojim teče struja 5 A?',
      steps: ['B = μ₀I/(2πr)', 'B = 4π · 10⁻⁷ · 5 / (2π · 0,04)'],
      answer: 'B = 2,5 · 10⁻⁵ T = 25 μT',
    },
    {
      q: 'Zavojnica bez jezgre ima 500 zavoja na duljini 25 cm i struju 0,4 A. Koliko je polje u njoj?',
      steps: ['B = μ₀NI/l', 'B = 4π · 10⁻⁷ · 500 · 0,4 / 0,25'],
      answer: 'B = 1,0 · 10⁻³ T = 1 mT',
    },
  ],

  mistakes: [
    '❌ Lijeva ruka za smjer polja vodiča',
    '❌ B ~ 1/r² za ravni vodič: ispravno je 1/r',
    '❌ Silnice „završavaju” na polovima: prolaze i kroz magnet',
  ],

  quiz: [
    { q: 'Udaljenost od ravnog vodiča se utrostruči. Polje je:', opts: ['9 puta manje', '3 puta manje', '3 puta veće', 'isto'], answer: 1, exp: 'B ~ 1/r.' },
    { q: 'Najjače polje pri istoj struji ima zavojnica od 10 cm s:', opts: ['1000 zavoja, zrak', '2000 zavoja, zrak', '1000 zavoja, željezo', '500 zavoja, zrak'], answer: 2, exp: 'Željezna jezgra pojačava polje stotinama puta.' },
    { q: 'Štapićasti magnet prerežeš popola. Dobiješ:', opts: ['dva magneta s N i S polom', 'jedan N i jedan S pol', 'dva nemagnetična komada', 'jedan magnet'], answer: 0, exp: 'Magnetski monopol ne postoji.' },
    { q: 'Na sredini između dvaju paralelnih vodiča s jednakim strujama istog smjera polje je:', opts: ['dvostruko', 'polovično', 'jednako kao od jednog', 'nula'], answer: 3, exp: 'Polja su jednaka i suprotnog smjera.' },
  ],

  ultraSummary: [
    'Izvan magneta: N → S, silnice zatvorene',
    'Desna ruka: palac struja, prsti B',
    'Vodič: B ~ I/r. Zavojnica: B ~ NI/l',
    'Željezna jezgra jako pojačava polje',
  ],

  connections: [
    { topic: 'Magnetske sile', why: 'polje jednog vodiča djeluje na drugi' },
    { topic: 'Elektromagnetska indukcija', why: 'promjena ovog polja stvara napon' },
  ],
}

const magnetskeSile = {
  slug: 'lorentzova-i-amperova-sila',
  title: 'Lorentzova i Amperova sila',
  subtitle: 'Sila na vodič i na nabijenu česticu',
  duration: '22 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 6,
  catalogOutcomes: ['FIZ SŠ B.3.2.'],

  mustKnow: [
    'Amperova sila na vodič: F = BIl sin α',
    'Lorentzova sila na česticu: F = qvB sin α',
    'Sila je najveća za α = 90°, a nula kad je gibanje ili struja uzduž silnica',
    'Smjer: ispruženi dlan desne ruke, prsti u smjeru B, palac u smjeru I (ili v pozitivne čestice), sila izlazi iz dlana',
    'Za elektron je sila suprotnog smjera',
    'Okomit ulaz u polje: kružnica polumjera r = mv/(qB); iznos brzine se ne mijenja',
    'Paralelni vodiči: struje istog smjera se privlače, suprotnog odbijaju',
  ],

  quickConcept:
    'Magnetska sila uvijek gura ustranu, okomito na gibanje. Zato česticu ne može ubrzati ni usporiti, samo ju zakreće u krug. To je razlika prema električnom polju, koje česticu vuče uzduž silnica i mijenja joj energiju.',

  theory: [
    {
      heading: 'Kružna putanja',
      content:
        'Lorentzova sila je centripetalna: qvB = mv²/r, pa je r = mv/(qB). Period T = 2πm/(qB) ne ovisi o brzini. Ako čestica prije ulaska prođe napon U, brzinu nađi iz qU = ½mv².',
      figure: figLorentz,
      table: {
        headers: ['', 'Električno polje', 'Magnetsko polje'],
        rows: [
          ['djeluje na mirnu česticu', 'da', 'ne'],
          ['putanja pri okomitom ulasku', 'parabola', 'kružnica'],
          ['mijenja iznos brzine', 'da', 'ne'],
        ],
      },
    },
    {
      heading: 'Sila između paralelnih vodiča',
      content:
        'Prvi vodič na mjestu drugog stvara B₁ = μ₀I₁/(2πd), a ono na drugi djeluje silom F = B₁I₂l. Kad ima tri vodiča, izračunaj silu svakog od preostalih na promatrani vodič i zbroji ih sa smjerovima.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 8 zadataka, čak 6 otvorenih, i pojavljuje se u svakom ispitu. Dvije su vrste: čestica koja opisuje polukružnicu (traži se B, promjer ili akceleracija) i sila na vodič u polju ili između dvaju, odnosno triju paralelnih vodiča.',

  taskPatterns: [
    { pattern: 'Čestica opiše polukružnicu', howToSolve: 'qvB = mv²/r. Razmak ulaza i izlaza je promjer, dakle 2r.' },
    { pattern: 'Tri paralelna vodiča', howToSolve: 'Za svaki par izračunaj F = μ₀I₁I₂l/(2πd), odredi privlači li ili odbija, pa zbroji s predznakom.' },
    { pattern: 'Naboj koji prođe vodičem uz zadanu silu', howToSolve: 'I = F/(Bl), zatim q = It.' },
  ],

  shortcuts: [
    '🌀 Brža ili teža čestica: veći krug. Jače polje: manji krug',
    '🤝 Istosmjerne struje se privlače (obrnuto od naboja)',
    '0️⃣ Magnetska sila ne obavlja rad',
  ],

  formulas: [
    { label: 'Amperova sila', formula: 'F = BIl sin α', desc: 'U knjižici formula. α je kut između vodiča i polja.' },
    { label: 'Lorentzova sila', formula: 'F_L = qvB sin α', desc: 'U knjižici.' },
    { label: 'Polumjer putanje', formula: 'r = mv/(qB)', desc: 'Nije u knjižici, izvedi iz qvB = mv²/r.' },
    { label: 'Paralelni vodiči', formula: 'F = μ₀I₁I₂l/(2πd)', desc: 'Nije u knjižici, spoji B vodiča i Amperovu silu.' },
  ],

  tasks: [
    {
      q: 'Vodič duljine 0,4 m sa strujom 3 A nalazi se u polju 0,2 T. Kolika je sila kad je okomit na silnice, a kolika pod kutom 30°?',
      steps: ['F = 0,2 · 3 · 0,4 = 0,24 N', 'Pod 30°: 0,24 · sin 30°'],
      answer: '0,24 N i 0,12 N',
    },
    {
      q: 'Elektron ulijeće brzinom 2 · 10⁶ m/s okomito u polje 1 mT. Koliki je polumjer putanje?',
      steps: ['evB = mv²/r → r = mv/(eB)', 'r = 9,11 · 10⁻³¹ · 2 · 10⁶ / (1,6 · 10⁻¹⁹ · 10⁻³)'],
      answer: 'r = 0,0114 m ≈ 1,1 cm',
    },
    {
      q: 'Dvama paralelnim vodičima razmaknutima 5 cm teku struje od po 10 A u istom smjeru. Kolika sila djeluje na metar duljine?',
      steps: ['F = μ₀I₁I₂l/(2πd)', 'F = 2 · 10⁻⁷ · 100 · 1 / 0,05'],
      answer: 'F = 4 · 10⁻⁴ N, privlačna',
    },
  ],

  mistakes: [
    '❌ Smjer sile za elektron kao za pozitivnu česticu',
    '❌ Polumjer dan kao razmak ulazne i izlazne točke: to je promjer',
    '❌ „Magnetsko polje ubrzava česticu”: mijenja samo smjer',
  ],

  quiz: [
    { q: 'Čestica se giba uzduž magnetskih silnica. Sila na nju je:', opts: ['najveća', 'qvB', 'nula', 'ovisi o masi'], answer: 2, exp: 'sin 0° = 0.' },
    { q: 'Brzina čestice u istom polju se udvostruči. Polumjer putanje je:', opts: ['dvostruko veći', 'dvostruko manji', 'isti', 'četiri puta veći'], answer: 0, exp: 'r = mv/(qB).' },
    { q: 'Struje u paralelnim vodičima teku u suprotnim smjerovima. Vodiči se:', opts: ['privlače', 'odbijaju', 'ne djeluju', 'zakreću'], answer: 1, exp: 'Privlače se samo struje istog smjera.' },
    { q: 'Kinetička energija protona koji kruži u homogenom magnetskom polju:', opts: ['raste', 'pada', 'titra', 'stalna je'], answer: 3, exp: 'Sila je okomita na brzinu pa ne obavlja rad.' },
  ],

  ultraSummary: [
    'F = BIl sin α, F = qvB sin α',
    'Okomit ulaz: kružnica, r = mv/(qB)',
    'Elektron: smjer sile obrnut',
    'Paralelne struje istog smjera se privlače',
    'Magnetska sila ne mijenja energiju',
  ],

  connections: [
    { topic: 'Kružno gibanje', why: 'Lorentzova sila kao centripetalna' },
    { topic: 'Električno polje i napon', why: 'ubrzavanje prije ulaska u magnetsko polje' },
  ],
}

const indukcija = {
  slug: 'elektromagnetska-indukcija',
  title: 'Elektromagnetska indukcija',
  subtitle: 'Magnetski tok, Faradayev zakon i Lenzovo pravilo',
  duration: '22 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 7,
  catalogOutcomes: ['FIZ SŠ B.3.3.'],

  mustKnow: [
    'Magnetski tok: Φ = BS cos α, jedinica weber (Wb); α je kut između polja i okomice na plohu',
    'Napon se inducira samo dok se tok mijenja',
    'Faradayev zakon: Uᵢ = −NΔΦ/Δt',
    'Lenzovo pravilo: inducirana struja stvara polje koje se opire promjeni toka',
    'Vodič koji siječe silnice: Uᵢ = Blv sin α (po iznosu)',
    'Tok se mijenja ako se mijenja B, površina ili kut',
  ],

  quickConcept:
    'Magnet koji miruje u zavojnici ne daje ništa. Čim ga pomakneš, pojavi se napon, i to veći što ga brže pomičeš. Zavojnica se pritom ponaša tvrdoglavo: opire se svakoj promjeni. Približavaš li magnet, odbija ga; udaljavaš li ga, privlači ga.',

  theory: [
    {
      heading: 'Lenzovo pravilo u tri koraka',
      content:
        '1. Kakav je smjer vanjskog polja kroz petlju? 2. Raste li tok ili pada? 3. Ako raste, inducirano polje je suprotnog smjera, a ako pada, istog. Smjer struje zatim nađi desnom rukom. Kad magnet prođe kroz petlju, smjer struje se promijeni.',
      table: {
        headers: ['Gibanje petlje u homogenom polju', 'Mijenja li se tok', 'Inducirani napon'],
        rows: [
          ['pomicanje cijele unutar polja', 'ne', 'nema'],
          ['ulazak u polje ili izlazak', 'da', 'ima'],
          ['okretanje oko osi u ravnini petlje', 'da', 'ima'],
          ['okretanje oko osi usporedne s poljem', 'ne', 'nema'],
          ['promjena površine', 'da', 'ima'],
        ],
      },
    },
    {
      heading: 'Šipka na tračnicama',
      content:
        'Šipka duljine l koja brzinom v siječe silnice postaje izvor napona Uᵢ = Blv. U zatvorenom krugu teče I = Uᵢ/R, a Amperova sila F = BIl koči šipku. Da bi se gibala jednoliko, vanjska sila mora biti jednaka toj sili.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 7 zadataka, od toga 2 otvorena od 4 boda (šipka na tračnicama sa žaruljom, napon u zavojnici zbog promjene struje). Zatvoreni: pri kojem se gibanju inducira struja, čitanje Φ,t grafa, smjer struje dok magnet prolazi kroz petlju.',

  taskPatterns: [
    { pattern: 'Φ,t graf', howToSolve: 'Napon je nagib. Vodoravni dio: napon nula. Najstrmiji dio: najveći napon.' },
    { pattern: 'Struja u zavojnici mijenja se od I₁ do I₂', howToSolve: 'ΔB = μ₀NΔI/l, ΔΦ = ΔB · S, Uᵢ = NΔΦ/Δt.' },
    { pattern: 'Šipka i žarulja zadane snage', howToSolve: 'Iz P = U²/R nađi U, iz U = Blv brzinu, zatim put s = vt.' },
  ],

  shortcuts: [
    '🚫 Nema promjene toka, nema napona',
    '🧲 Lenz: približavanje odbija, udaljavanje privlači',
    '📈 Uᵢ = nagib Φ,t grafa (puta N)',
  ],

  formulas: [
    { label: 'Magnetski tok', formula: 'Φ = BS cos α', desc: 'U knjižici formula.' },
    { label: 'Faradayev zakon', formula: 'Uᵢ = −N ΔΦ/Δt', desc: 'U knjižici. Minus je Lenzovo pravilo.' },
    { label: 'Vodič u gibanju', formula: 'Uᵢ = −Blv sin α', desc: 'U knjižici.' },
  ],

  tasks: [
    {
      q: 'Zavojnica od 200 zavoja površine 50 cm² okomita je na polje koje za 0,1 s poraste od 0 do 0,3 T. Koliki se napon inducira i kolika struja teče ako je otpor 15 Ω?',
      steps: ['ΔΦ = ΔB · S = 0,3 · 5 · 10⁻³ = 1,5 · 10⁻³ Wb', 'Uᵢ = 200 · 1,5 · 10⁻³ / 0,1 = 3 V', 'I = 3 / 15'],
      answer: 'Uᵢ = 3 V (iznos), I = 0,2 A',
    },
    {
      q: 'Šipka duljine 0,5 m giba se brzinom 4 m/s po tračnicama okomito na polje 0,6 T. Otpor kruga je 3 Ω. Kolikom silom je treba vući?',
      steps: ['Uᵢ = Blv = 0,6 · 0,5 · 4 = 1,2 V', 'I = 1,2 / 3 = 0,4 A', 'F = BIl = 0,6 · 0,4 · 0,5'],
      answer: 'F = 0,12 N',
    },
  ],

  mistakes: [
    '❌ „Jako polje daje velik napon”: važna je brzina promjene, ne iznos polja',
    '❌ Kut mjeren prema plohi umjesto prema okomici na plohu',
    '❌ Zaboravljen broj zavoja N',
  ],

  quiz: [
    { q: 'Petlja se giba pravocrtno unutar homogenog polja, ne izlazeći iz njega. Inducirani napon je:', opts: ['nula', 'Blv', 'najveći', 'stalan i različit od nule'], answer: 0, exp: 'Tok kroz petlju se ne mijenja.' },
    { q: 'Tok kroz petlju raste. Inducirano polje u petlji je:', opts: ['istog smjera kao vanjsko', 'suprotnog smjera od vanjskog', 'okomito na vanjsko', 'nula'], answer: 1, exp: 'Opire se porastu.' },
    { q: 'Ista promjena toka dogodi se u dvostruko kraćem vremenu. Napon je:', opts: ['dvostruko manji', 'isti', 'četiri puta veći', 'dvostruko veći'], answer: 3, exp: 'Uᵢ ~ 1/Δt.' },
    { q: 'Sjeverni pol magneta udaljava se od prstena. Prsten magnet:', opts: ['odbija', 'ne osjeća', 'privlači', 'zagrijava'], answer: 2, exp: 'Lenz: opire se udaljavanju.' },
  ],

  ultraSummary: [
    'Φ = BS cos α, α prema okomici',
    'Uᵢ = NΔΦ/Δt: bitna je promjena',
    'Lenz: opire se promjeni',
    'Šipka: U = Blv → I = U/R → F = BIl',
  ],

  connections: [
    { topic: 'Izmjenična struja', why: 'generator je petlja koja se okreće u polju' },
    { topic: 'Magnetsko polje zavojnice', why: 'promjena struje mijenja B' },
  ],
}

const izmjenicnaStruja = {
  slug: 'izmjenicna-struja-i-transformator',
  title: 'Izmjenična struja i transformator',
  subtitle: 'Generator, elektromotor, RLC krug i prijenos napona',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'visoka',
  order: 8,
  catalogOutcomes: ['FIZ SŠ B.3.3.'],

  mustKnow: [
    'i = i₀ sin(ωt + φ₀), i₀ je najveća struja, ω = 2πf',
    'Efektivna vrijednost: I_ef = i₀/√2, U_ef = u₀/√2',
    'Induktivni otpor R_L = Lω raste s frekvencijom',
    'Kapacitivni otpor R_C = 1/(Cω) pada s frekvencijom',
    'Impedancija: Z = √(R² + (R_L − R_C)²), I = U/Z',
    'Idealni transformator: N₁/N₂ = U₁/U₂ = I₂/I₁, radi samo na izmjeničnu struju',
  ],

  quickConcept:
    'Petlja koja se okreće u magnetskom polju daje napon koji stalno mijenja smjer: to je generator. Pustiš li struju kroz petlju, ona se okreće: to je elektromotor. Transformator nema pokretnih dijelova, ali treba promjenljiv tok, pa na bateriji ne radi.',

  theory: [
    {
      heading: 'Čitanje jednadžbe struje',
      content:
        'Usporedi zadanu jednadžbu s i = i₀ sin(ωt). U i = 2 A · sin(314 s⁻¹ · t) najveća je struja 2 A, a ω = 314 s⁻¹, pa je f = 314/(2π) = 50 Hz. Na otporniku je najveći napon u₀ = R · i₀.',
      table: null,
    },
    {
      heading: 'Najveći i efektivni napon',
      content:
        'U sinusnom signalu u₀ je najveći iznos napona, a Uₑꜰ = u₀/√2. Efektivna vrijednost opisuje snagu zagrijavanja na otporniku, dok period čitaš između ponavljanja iste faze.',
      figure: figEfektivniNapon,
    },
    {
      heading: 'Elementi u izmjeničnom krugu',
      content: 'Naponi na L i C suprotni su po fazi, zato se njihovi otpori oduzimaju. Kad je R_L = R_C, krug je u rezonanciji: Z = R i struja je najveća.',
      table: {
        headers: ['Element', 'Otpor', 'Kad f raste', 'Istosmjerna struja (f = 0)'],
        rows: [
          ['otpornik', 'R', 'isti', 'prolazi'],
          ['zavojnica', 'Lω', 'raste', 'prolazi, R_L = 0'],
          ['kondenzator', '1/(Cω)', 'pada', 'ne prolazi'],
        ],
      },
    },
  ],

  maturaPattern:
    'U sedam ispita: 5 zadataka, od toga 4 otvorena od 2 boda. Traži se jedno uvrštavanje: frekvencija iz jednadžbe, najveći napon na otporniku, induktivitet iz grafa R_L(ω) ili napon na sekundaru transformatora.',

  taskPatterns: [
    { pattern: 'Jednadžba i = i₀ sin(ωt)', howToSolve: 'Očitaj i₀ i ω. f = ω/(2π), T = 2π/ω, u₀ = R i₀.' },
    { pattern: 'Graf R_L u ovisnosti o ω', howToSolve: 'R_L = Lω je pravac kroz ishodište, nagib je L.' },
    { pattern: 'Transformator sa zadanim strujama', howToSolve: 'Snaga je ista: U₁I₁ = U₂I₂. Veći napon znači manju struju.' },
  ],

  shortcuts: [
    '🏠 Utičnica: U_ef = 230 V, u₀ = 325 V, f = 50 Hz',
    '🔁 Transformator: napon prati broj zavoja, struja obrnuto',
  ],

  formulas: [
    { label: 'Trenutačna struja', formula: 'i = i₀ sin(ωt + φ₀)', desc: 'U knjižici formula.' },
    { label: 'Otpori', formula: 'R_L = Lω,  R_C = 1/(Cω)', desc: 'U knjižici.' },
    { label: 'Impedancija', formula: 'Z = √(R² + (R_L − R_C)²),  I = U/Z', desc: 'U knjižici.' },
    { label: 'Transformator', formula: 'N₁/N₂ = U₁/U₂ = I₂/I₁', desc: 'U knjižici.' },
    { label: 'Efektivne vrijednosti', formula: 'U_ef = u₀/√2,  I_ef = i₀/√2', desc: 'Nije u knjižici.' },
  ],

  tasks: [
    {
      q: 'Napon je opisan s u = 325 V · sin(314 s⁻¹ · t). Kolika je frekvencija i efektivna vrijednost?',
      steps: ['f = 314/(2π) = 50 Hz', 'U_ef = 325/√2'],
      answer: 'f = 50 Hz, U_ef = 230 V',
    },
    {
      q: 'U serijskom krugu su R = 30 Ω, R_L = 80 Ω i R_C = 40 Ω, a napon je 100 V. Kolika je struja?',
      steps: ['Z = √(30² + (80 − 40)²) = √2500 = 50 Ω', 'I = U/Z = 100 / 50'],
      answer: 'I = 2 A',
    },
    {
      q: 'Transformator ima 1000 zavoja primara i 50 zavoja sekundara, a priključen je na 230 V. Koliki je napon sekundara i struja primara ako sekundarom teče 4 A?',
      steps: ['U₂ = 230 · 50/1000 = 11,5 V', 'I₁ = I₂ · N₂/N₁ = 4 · 50/1000'],
      answer: 'U₂ = 11,5 V, I₁ = 0,2 A',
    },
  ],

  mistakes: [
    '❌ Zbrajanje R + R_L + R_C: vrijedi izraz za impedanciju',
    '❌ ω uzet kao f: podijeli s 2π',
    '❌ Struje u transformatoru u istom omjeru kao naponi: omjer je obrnut',
  ],

  quiz: [
    { q: 'Frekvencija izmjenične struje se udvostruči. Kapacitivni otpor:', opts: ['udvostruči se', 'prepolovi se', 'ostane isti', 'učetverostruči se'], answer: 1, exp: 'R_C = 1/(Cω).' },
    { q: 'Transformator priključen na bateriju:', opts: ['povećava napon', 'smanjuje napon', 'mijenja struju', 'na sekundaru ne daje trajan napon'], answer: 3, exp: 'Nema promjene magnetskog toka.' },
    { q: 'i = 3 A · sin(100π s⁻¹ · t). Frekvencija je:', opts: ['50 Hz', '100 Hz', '100π Hz', '3 Hz'], answer: 0, exp: 'f = 100π/(2π).' },
    { q: 'Primar 200, sekundar 600 zavoja. Struja sekundara u odnosu na struju primara je:', opts: ['3 puta veća', 'jednaka', '3 puta manja', '9 puta manja'], answer: 2, exp: 'I₂/I₁ = N₁/N₂.' },
  ],

  ultraSummary: [
    'ω = 2πf, iz jednadžbe čitaš i₀ i ω',
    'U_ef = u₀/√2',
    'R_L raste, R_C pada s frekvencijom',
    'Z = √(R² + (R_L − R_C)²)',
    'Transformator: U ~ N, I ~ 1/N, samo izmjenična',
  ],

  connections: [
    { topic: 'Elektromagnetska indukcija', why: 'generator i transformator rade na promjeni toka' },
    { topic: 'Harmonijsko titranje', why: 'isti sinusni zapis' },
    { topic: 'LC titrajni krug', why: 'rezonancija kad je R_L = R_C' },
  ],
}

export const module04Elektromagnetizam = {
  slug: 'elektromagnetizam',
  title: 'Elektromagnetizam',
  subtitle: 'Naboji, polja, strujni krugovi i indukcija. Nosi 25 % ispita.',
  icon: '⚡',
  color: '#a78bfa',
  colorDim: 'rgba(167,139,250,.08)',
  order: 4,
  chapters: [
    coulomb,
    elektricnoPolje,
    kondenzatori,
    strujniKrugovi,
    magnetskoPolje,
    magnetskeSile,
    indukcija,
    izmjenicnaStruja,
  ],
}
