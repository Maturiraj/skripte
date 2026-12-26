/**
 * Fizika, modul 05: Titranje, valovi i optika (20 % ispita).
 * Ishodi prema NCVVO ispitnom katalogu za 2026./2027., tablica 5. Zadatci su vlastiti.
 */
import { figDvaGrafaVala, figStojni, figOdbijanjeLom, figLeca, figYoung } from '../figures.js'

const harmonijskoTitranje = {
  slug: 'harmonijsko-titranje',
  title: 'Harmonijsko titranje',
  subtitle: 'Opruga, njihalo, LC krug i energija titranja',
  duration: '28 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 1,
  catalogOutcomes: ['FIZ SŠ C.3.4.', 'FIZ SŠ D.3.4.'],

  mustKnow: [
    'Elongacija y(t) = A sin(ωt + φ₀), ω = 2π/T = 2πf',
    'Opruga: T = 2π√(m/k). Njihalo: T = 2π√(l/g). LC krug: T = 2π√(LC)',
    'Period ne ovisi o amplitudi, a kod njihala ni o masi',
    'Najveća brzina v₀ = 2πA/T je u ravnotežnom položaju',
    'Najveća akceleracija a₀ = 4π²A/T² je u krajnjim položajima, suprotno od elongacije',
    'Ukupna energija: E = ½kA² = ½ky² + ½mv²',
    'Rezonancija: vanjska frekvencija jednaka vlastitoj, prijenos energije je najveći',
  ],

  quickConcept:
    'Titranje je stalna zamjena: u krajnjem položaju tijelo stoji i sva je energija u opruzi, u sredini je najbrže i sva je energija kinetička. Povučeš li oprugu dalje, tijelo mora prijeći veći put, ali ga vuče i jača sila, pa period ostaje isti.',

  theory: [
    {
      heading: 'Što je najveće, a što nula',
      content: 'U jednom periodu tijelo prijeđe put od četiri amplitude.',
      table: {
        headers: ['Položaj', 'y', 'v', 'a', 'Eₖ', 'Eₚ'],
        rows: [
          ['ravnotežni', '0', 'najveća', '0', 'najveća', '0'],
          ['krajnji', '±A', '0', 'najveća', '0', 'najveća'],
        ],
      },
    },
    {
      heading: 'Jednadžbe ovisne o vremenu',
      content:
        'Ako tijelo kreće iz ravnotežnog položaja: y = A sin ωt, v = v₀ cos ωt, a = −a₀ sin ωt. Kut ωt je u radijanima, pa kalkulator mora biti u načinu RAD. S grafa očitaj A (najveća elongacija) i T (jedan puni titraj).',
      table: null,
    },
    {
      heading: 'Prigušeno i prisilno titranje, LC krug',
      content:
        'Kod prigušenog titranja amplituda opada jer se energija gubi. Kod prisilnog tijelo titra frekvencijom vanjske sile. U LC krugu energija prelazi između električnog polja kondenzatora i magnetskog polja zavojnice, kao između opruge i utega.',
      table: null,
    },
  ],

  maturaPattern:
    'Druga najčešća tema ispita: 13 zadataka u sedam ispita, od toga 6 otvorenih od po 4 boda. Računaj s njim u drugom dijelu ispita. Traži se brzina ili akceleracija u trenutku t iz grafa, energija pri zadanoj elongaciji ili brzini, visina ili kut otklona njihala.',

  taskPatterns: [
    { pattern: 'Graf y(t) i pitanje o brzini u trenutku t', howToSolve: 'Očitaj A i T. v₀ = 2πA/T, zatim v = v₀ cos(2πt/T) u radijanima.' },
    { pattern: 'Energija kad je brzina polovina najveće', howToSolve: 'Eₖ ~ v², pa je Eₖ = E/4, a Eₚ = 3E/4, uz E = ½kA².' },
    { pattern: 'Promjena mase ili konstante opruge', howToSolve: 'f ~ √(k/m). Za dvostruku frekvenciju treba k/m četiri puta veći.' },
    { pattern: 'Visina njihala iz kuta', howToSolve: 'Iz perioda l = gT²/(4π²), zatim h = l(1 − cos α).' },
  ],

  shortcuts: [
    '⏱ Četvrtina perioda: od ravnoteže do krajnjeg položaja',
    '🧮 sin ωt računaj u RAD',
    '🌙 Na Mjesecu njihalo titra sporije, a uteg na opruzi jednako',
  ],

  formulas: [
    { label: 'Periodi', formula: 'T = 2π√(m/k),  T = 2π√(l/g),  T = 2π√(LC)', desc: 'U knjižici formula.' },
    { label: 'Elongacija', formula: 'y = A sin(ωt + φ₀)', desc: 'U knjižici.' },
    { label: 'Brzina', formula: 'v = v₀ cos(ωt + φ₀),  v₀ = 2πA/T', desc: 'U knjižici.' },
    { label: 'Akceleracija', formula: 'a = −a₀ sin(ωt + φ₀),  a₀ = 4π²A/T²', desc: 'U knjižici.' },
    { label: 'Energija titranja', formula: 'E = ½kA²', desc: 'Iz izraza za elastičnu energiju, x = A.' },
  ],

  tasks: [
    {
      q: 'Uteg od 0,5 kg titra na opruzi konstante 200 N/m amplitudom 10 cm. Odredi period, najveću brzinu i najveću akceleraciju.',
      steps: ['T = 2π√(0,5/200) = 2π · 0,05 = 0,314 s', 'v₀ = 2πA/T = 0,1/0,05 = 2 m/s', 'a₀ = kA/m = 200 · 0,1/0,5'],
      answer: 'T = 0,31 s, v₀ = 2 m/s, a₀ = 40 m/s²',
    },
    {
      q: 'Kolika je duljina njihala koje ima period 2 s? (g = 10 m/s²)',
      steps: ['T = 2π√(l/g) → l = gT²/(4π²)', 'l = 10 · 4 / 39,5'],
      answer: 'l = 1,01 m',
    },
    {
      q: 'Tijelo titra na opruzi konstante 100 N/m amplitudom 20 cm. Kolika je kinetička energija pri elongaciji 10 cm?',
      steps: ['E = ½ · 100 · 0,2² = 2 J', 'Eₚ = ½ · 100 · 0,1² = 0,5 J', 'Eₖ = E − Eₚ'],
      answer: 'Eₖ = 1,5 J (tri četvrtine ukupne)',
    },
  ],

  mistakes: [
    '❌ Kalkulator u stupnjevima pri računanju sin ωt',
    '❌ „Veća amplituda, veći period”: period je isti, veća je samo energija',
    '❌ Na polovini amplitude energija nije podijeljena popola: Eₚ je četvrtina',
  ],

  quiz: [
    { q: 'Amplituda titranja utega na opruzi se udvostruči. Ukupna energija:', opts: ['ostane ista', 'udvostruči se', 'učetverostruči se', 'poveća se √2 puta'], answer: 2, exp: 'E = ½kA².' },
    { q: 'Masa utega na opruzi poveća se 4 puta. Period je:', opts: ['dvostruko veći', 'četiri puta veći', 'isti', 'dvostruko manji'], answer: 0, exp: 'T ~ √m.' },
    { q: 'Tijelo za 6 s prijeđe put od 8 amplituda. Period je:', opts: ['6 s', '1,5 s', '0,75 s', '3 s'], answer: 3, exp: '8A su dva titraja, 6/2 = 3 s.' },
    { q: 'Akceleracija je najveća:', opts: ['u ravnotežnom položaju', 'u krajnjim položajima', 'na polovini amplitude', 'svugdje je ista'], answer: 1, exp: 'Ondje je najveća sila, F = kA.' },
  ],

  ultraSummary: [
    'T opruge: m i k. T njihala: l i g',
    'v₀ = 2πA/T u sredini, a₀ = 4π²A/T² na krajevima',
    'E = ½kA² = Eₖ + Eₚ',
    'ωt u radijanima',
    'Rezonancija: f = f₀',
  ],

  connections: [
    { topic: 'Rad i energija', why: 'očuvanje energije s elastičnom silom' },
    { topic: 'Valovi', why: 'val je titranje koje se širi' },
    { topic: 'Izmjenična struja', why: 'isti sinusni zapis' },
  ],
}

const valovi = {
  slug: 'mehanicki-valovi',
  title: 'Mehanički valovi',
  subtitle: 'Valna duljina, brzina, jednadžba vala, odbijanje, lom i interferencija',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 2,
  catalogOutcomes: ['FIZ SŠ C.3.5.', 'FIZ SŠ D.3.5.'],

  mustKnow: [
    'Val prenosi energiju, a ne tvar',
    'Transverzalni: čestice titraju okomito na smjer širenja. Longitudinalni: uzduž smjera širenja',
    'v = λ/T = λf',
    'Frekvenciju određuje izvor, brzinu sredstvo',
    'Prijelaz u drugo sredstvo: f ista, v i λ se mijenjaju u istom omjeru',
    'Odbijanje na čvrstom kraju: brijeg se vraća kao dol. Na slobodnom kraju: brijeg kao brijeg',
    'Konstruktivna interferencija: razlika hoda kλ. Destruktivna: (2k + 1)λ/2',
  ],

  quickConcept:
    'U „valu” na stadionu ljudi samo ustaju i sjedaju, a val obiđe cijeli stadion. Tako i čestica užeta ostaje na svom mjestu. Koliko često titra, određuje onaj tko trese uže; koliko brzo val putuje, određuje samo uže.',

  theory: [
    {
      heading: 'Dva grafa koja se lako zamijene',
      content: 'Oba izgledaju kao sinusoida. Pogledaj što piše na vodoravnoj osi.',
      figure: figDvaGrafaVala,
      table: {
        headers: ['Graf', 'Os x', 'Razmak dvaju brjegova je'],
        rows: [
          ['titranje jedne čestice', 'vrijeme t', 'period T'],
          ['slika vala u jednom trenutku', 'udaljenost x', 'valna duljina λ'],
        ],
      },
    },
    {
      heading: 'Jednadžba vala',
      content:
        'y = A sin(ωt − 2πx/λ). Uz t stoji ω = 2π/T, uz x stoji 2π/λ. Minus znači širenje u smjeru +x. Brzina širenja vala iznosi λ/T. Brzina titranja čestice ovisi o fazi, a njezin najveći iznos je 2πA/T.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 7 zadataka, po jedan u svakom i svi zatvoreni. Pita se što se ne mijenja pri prijelazu u drugo sredstvo, kako se puls odbija od čvrstog ili slobodnog kraja, čitanje A i λ s grafa te frekvencija iz vremena između brijega i ravnotežnog položaja.',

  taskPatterns: [
    { pattern: 'Vrijeme od brijega do ravnotežnog položaja', howToSolve: 'To je T/4. Od brijega do dola je T/2.' },
    { pattern: 'Val prelazi u drugo sredstvo', howToSolve: 'Izračunaj f u prvom sredstvu i prenesi je u drugo: v₂ = λ₂f.' },
  ],

  shortcuts: [
    '🔒 Frekvencija putuje s valom i ne mijenja se',
    '🏖 Plitka voda: val sporiji i kraći',
    '📏 Energija vala ~ A²',
  ],

  formulas: [
    { label: 'Brzina vala', formula: 'v = λ/T = λf', desc: 'U knjižici formula (v = λ/T).' },
    { label: 'Jednadžba vala', formula: 'y = A sin(ωt − 2πx/λ)', desc: 'U knjižici.' },
    { label: 'Interferencija', formula: 'Δx = kλ;  Δx = (2k + 1)λ/2', desc: 'Nije u knjižici. Pojačanje; poništavanje.' },
  ],

  tasks: [
    {
      q: 'Val je opisan jednadžbom y = 3 cm · sin(20π s⁻¹ · t − 5π m⁻¹ · x). Odredi amplitudu, frekvenciju, valnu duljinu i brzinu.',
      steps: ['A = 3 cm', 'ω = 20π → f = 10 Hz', '2π/λ = 5π → λ = 0,4 m', 'v = λf = 0,4 · 10'],
      answer: 'A = 3 cm, f = 10 Hz, λ = 0,4 m, v = 4 m/s',
    },
    {
      q: 'Val na vodi ima brzinu 2 m/s i valnu duljinu 0,5 m. U plićem dijelu valna duljina je 0,3 m. Kolika je ondje brzina?',
      steps: ['f = v/λ = 2/0,5 = 4 Hz, ne mijenja se', 'v₂ = λ₂f = 0,3 · 4'],
      answer: 'v₂ = 1,2 m/s',
    },
  ],

  mistakes: [
    '❌ Valna duljina čitana s grafa u kojemu je na osi x vrijeme',
    '❌ „Viša frekvencija, brži val”: u istom sredstvu skrati se samo λ',
    '❌ Zamjena brzine vala i brzine čestice',
  ],

  quiz: [
    { q: 'Na istom užetu tresemo rukom dvostruko češće. Brzina vala:', opts: ['udvostruči se', 'prepolovi se', 'ostane ista', 'učetverostruči se'], answer: 2, exp: 'Određuje je napetost i uže; λ se prepolovi.' },
    { q: 'Brijeg se na učvršćenom kraju užeta odbije kao:', opts: ['brijeg', 'dol', 'dva brijega', 'ne odbije se'], answer: 1, exp: 'Faza se promijeni za π.' },
    { q: 'Od brijega do prvog sljedećeg dola na istom mjestu prođe 0,2 s. Frekvencija je:', opts: ['2,5 Hz', '5 Hz', '0,4 Hz', '10 Hz'], answer: 0, exp: 'T/2 = 0,2 s → T = 0,4 s.' },
    { q: 'Dva vala u fazi stignu u točku s razlikom hoda 1,5λ. U točki je:', opts: ['pojačanje', 'dvostruka frekvencija', 'rezonancija', 'poništavanje'], answer: 3, exp: 'Neparan broj polovina valne duljine.' },
  ],

  ultraSummary: [
    'v = λf; f od izvora, v od sredstva',
    'Prijelaz: f ista',
    'Čvrsti kraj obrće puls',
    'Razlika hoda kλ: pojačanje',
    'Provjeri je li na osi x vrijeme ili udaljenost',
  ],

  connections: [
    { topic: 'Zvuk', why: 'longitudinalni mehanički val' },
    { topic: 'Valna optika', why: 'isti uvjeti interferencije za svjetlost' },
  ],
}

const zvuk = {
  slug: 'zvuk-i-stojni-valovi',
  title: 'Zvuk, stojni valovi i Dopplerov efekt',
  subtitle: 'Razina zvuka, tonovi žice i pomak frekvencije',
  duration: '22 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 3,
  catalogOutcomes: ['FIZ SŠ C.3.6.', 'FIZ SŠ D.3.6.'],

  mustKnow: [
    'Zvuk je longitudinalni val, ne širi se kroz vakuum; najbrži je u čvrstim tijelima',
    'Čujno područje: 20 Hz – 20 kHz',
    'Intenzitet I = P/S; za točkasti izvor pada s kvadratom udaljenosti',
    'Razina zvuka L = 10 log(I/I₀): deset puta veći I je +10 dB',
    'Stojni val nastaje interferencijom upadnog i odbijenog vala; čvorovi miruju',
    'Žica učvršćena na oba kraja: l = nλ/2, fₙ = nf₁',
    'Doppler: približavanje povisuje, udaljavanje snizuje opaženu frekvenciju',
  ],

  quickConcept:
    'Kad se hitna pomoć približava, svaki idući val krene malo bliže tebi, pa valovi stižu gušće i čuješ viši ton. Kad prođe, valovi su razvučeni i ton padne. Sirena se pritom uopće nije promijenila.',

  theory: [
    {
      heading: 'Stojni valovi',
      content:
        'Razmak susjednih čvorova je λ/2, a čvora i susjednog trbuha λ/4. Točke između dvaju susjednih čvorova titraju u fazi, ali različitim amplitudama. Čvor uvijek miruje.',
      figure: figStojni,
      table: {
        headers: ['Sustav', 'Uvjet', 'Osnovna frekvencija'],
        rows: [
          ['žica učvršćena na oba kraja', 'l = nλ/2', 'v/(2l)'],
          ['svirala otvorena na oba kraja', 'l = nλ/2', 'v/(2l)'],
          ['svirala zatvorena na jednom kraju', 'l = (2n − 1)λ/4', 'v/(4l)'],
        ],
      },
    },
    {
      heading: 'Dopplerov efekt',
      content:
        'fₚ = fᵢ(v + vₚ)/(v − vᵢ). Ovako zapisan izraz vrijedi kad se prijamnik i izvor gibaju jedan prema drugomu. Ako se netko od njih udaljava, njegovoj brzini promijeni predznak. Kod izvora koji se udaljava valna duljina je veća.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 7 zadataka (po jedan u svakom), od toga 1 otvoren od 4 boda (razina zvuka uz apsorpciju). Dva puta se pitalo za koliko padne razina kad se udaljenost poveća 10 puta (odgovor: 20 dB), dva puta stojni val, jednom Doppler.',

  taskPatterns: [
    { pattern: 'Razina zvuka pri promjeni udaljenosti', howToSolve: 'I ~ 1/r². ΔL = 10 log(I₁/I₂) = 20 log(r₂/r₁).' },
    { pattern: 'Slika stojnog vala i zadana frekvencija', howToSolve: 'Prebroji trbuhe n, λ = 2l/n, v = λf.' },
  ],

  shortcuts: [
    '🔊 Dvostruki intenzitet: +3 dB. Deset puta dalje: −20 dB',
    '🚑 Približava se: viši ton, kraća λ',
    '🎸 Kraća žica = viši ton',
  ],

  formulas: [
    { label: 'Razina zvuka', formula: 'L = 10 log(I/I₀)', desc: 'U knjižici formula. I₀ = 10⁻¹² W/m².' },
    { label: 'Intenzitet', formula: 'I = P/S', desc: 'U knjižici. Za točkasti izvor S = 4πr².' },
    { label: 'Dopplerov efekt', formula: 'fₚ = fᵢ(v + vₚ)/(v − vᵢ)', desc: 'U knjižici. Predznaci vrijede za približavanje.' },
    { label: 'Tonovi žice', formula: 'fₙ = nv/(2l)', desc: 'Nije u knjižici.' },
  ],

  tasks: [
    {
      q: 'Žica duga 0,6 m daje osnovni ton 220 Hz. Kolika je brzina vala na žici i frekvencija trećeg harmonika?',
      steps: ['λ₁ = 2l = 1,2 m', 'v = λ₁f₁ = 1,2 · 220 = 264 m/s', 'f₃ = 3f₁'],
      answer: 'v = 264 m/s, f₃ = 660 Hz',
    },
    {
      q: 'Vozilo sa sirenom od 680 Hz vozi 20 m/s. Koju frekvenciju čuje pješak dok mu se vozilo približava, a koju dok se udaljava? Brzina zvuka je 340 m/s.',
      steps: ['Približavanje: f = 680 · 340/(340 − 20) = 722,5 Hz', 'Udaljavanje: f = 680 · 340/(340 + 20)'],
      answer: '≈ 723 Hz i ≈ 642 Hz',
    },
    {
      q: 'Na udaljenosti 2 m od zvučnika intenzitet je 10⁻⁵ W/m². Kolika je razina zvuka ondje, a kolika na 20 m?',
      steps: ['L₁ = 10 log(10⁻⁵/10⁻¹²) = 70 dB', 'r je 10 puta veći → I je 100 puta manji', 'ΔL = 10 log 100 = 20 dB'],
      answer: '70 dB i 50 dB',
    },
  ],

  mistakes: [
    '❌ Decibeli se zbrajaju kao obični brojevi: dva izvora od 60 dB daju 63 dB',
    '❌ λ osnovnog tona jednaka duljini žice: jednaka je 2l',
    '❌ Predznak u Doppleru: provjeri logikom, približavanje mora dati veću frekvenciju',
  ],

  quiz: [
    { q: 'Intenzitet zvuka poveća se 1000 puta. Razina poraste za:', opts: ['1000 dB', '3 dB', '100 dB', '30 dB'], answer: 3, exp: '10 log 1000 = 30.' },
    { q: 'Na žici od 1,5 m vide se tri trbuha. Valna duljina je:', opts: ['1 m', '0,5 m', '1,5 m', '3 m'], answer: 0, exp: 'λ = 2 · 1,5/3.' },
    { q: 'Izvor zvuka udaljava se od tebe. U odnosu na mirovanje čuješ:', opts: ['viši ton', 'isti ton', 'niži ton', 'glasniji ton'], answer: 2, exp: 'Valovi su razvučeni, λ je veća.' },
    { q: 'Razmak susjednih čvorova je 20 cm. Valna duljina je:', opts: ['20 cm', '40 cm', '10 cm', '80 cm'], answer: 1, exp: 'Čvorovi su razmaknuti λ/2.' },
  ],

  ultraSummary: [
    'L = 10 log(I/I₀), 10× dalje = −20 dB',
    'Čvor–čvor: λ/2',
    'Žica: l = nλ/2',
    'Doppler: bliže = viši ton',
    'Zvuk treba sredstvo',
  ],

  connections: [
    { topic: 'Mehanički valovi', why: 'interferencija i odbijanje daju stojni val' },
    { topic: 'Svemir', why: 'crveni pomak galaksija usporediv je s Dopplerovim efektom' },
  ],
}

const geometrijskaOptika = {
  slug: 'geometrijska-optika',
  title: 'Geometrijska optika',
  subtitle: 'Odbijanje, lom, totalna refleksija i leće',
  duration: '25 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 4,
  catalogOutcomes: ['FIZ SŠ C.3.7.', 'FIZ SŠ D.3.7.'],

  mustKnow: [
    'Kutovi se mjere prema okomici na granicu, ne prema površini',
    'Odbijanje: kut upada = kut odbijanja. Ravno zrcalo: slika virtualna, uspravna, jednako velika i jednako udaljena',
    'Indeks loma n = c/v ≥ 1; u optički gušćem sredstvu svjetlost je sporija',
    'Lom: n₁ sin α = n₂ sin β; u gušće se lomi prema okomici',
    'Totalna refleksija: samo iz gušćeg u rjeđe, za α > α_g, sin α_g = n₂/n₁',
    'Leća: 1/f = 1/a + 1/b, jakost j = 1/f; b < 0 znači virtualnu sliku',
  ],

  quickConcept:
    'Svjetlost skrene na granici jer promijeni brzinu, kao auto kojemu jedan kotač prvi zađe u pijesak. Leća je samo pametno oblikovana granica: sabirna usmjeri zrake u točku. Ako predmet staviš bliže od žarišta, zrake se više ne mogu sastati i leća postaje povećalo.',

  theory: [
    {
      heading: 'Jedna granica, dvije zrake',
      content:
        'Na granici dvaju prozirnih sredstava dio svjetlosti može se odbiti, a dio proći u drugo sredstvo. Najprije nacrtaj normalu. Kut odbijanja jednak je upadnom, a kut loma ovisi o indeksima loma obaju sredstava.',
      figure: figOdbijanjeLom,
    },
    {
      heading: 'Slike konvergentne leće',
      content: 'Divergentna leća uvijek daje virtualnu, uspravnu i umanjenu sliku, a f joj je negativan.',
      figure: figLeca,
      table: {
        headers: ['Položaj predmeta', 'Slika', 'Primjer'],
        rows: [
          ['a > 2f', 'realna, obrnuta, umanjena', 'fotoaparat, oko'],
          ['a = 2f', 'realna, obrnuta, jednaka', 'b = 2f'],
          ['f < a < 2f', 'realna, obrnuta, uvećana', 'projektor'],
          ['a < f', 'virtualna, uspravna, uvećana', 'povećalo'],
        ],
      },
    },
    {
      heading: 'Povećanje i predznaci',
      content:
        'm = y′/y = −b/a. Negativno povećanje znači obrnutu, realnu sliku, pozitivno uspravnu i virtualnu. „Virtualna i uvećana 40 %” znači m = +1,4, dakle b = −1,4a.',
      table: null,
    },
    {
      heading: 'Planparalelna ploča',
      content: 'Zraka izlazi usporedna s upadnom, samo pomaknuta. Svjetlovod i endoskop rade na totalnoj refleksiji.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 8 zadataka, čak 5 otvorenih od po 3 boda. Pojavljuje se u svakom ispitu: leća iz tablice mjerenja, virtualna uvećana slika, brzina svjetlosti iz grafa sinusa ili graničnog kuta, polukružna ploča.',

  taskPatterns: [
    { pattern: 'Brzina svjetlosti u materijalu iz graničnog kuta', howToSolve: 'sin α_g = 1/n = v/c, pa je v = c · sin α_g.' },
    { pattern: 'Graf sin β prema sin α (zrak → materijal)', howToSolve: 'Nagib = sin β/sin α = 1/n = v/c.' },
    { pattern: 'Zadano povećanje i jakost leće', howToSolve: 'Iz m = −b/a izrazi b s predznakom i uvrsti u 1/f = 1/a + 1/b.' },
  ],

  shortcuts: [
    '↘️ U gušće: prema okomici. U rjeđe: od okomice',
    '📷 Realna slika = obrnuta = može na zastor',
    '🔎 a < f: povećalo',
  ],

  formulas: [
    { label: 'Indeks loma', formula: 'n = c/v', desc: 'U knjižici formula.' },
    { label: 'Zakon loma', formula: 'sin α / sin β = n₂/n₁', desc: 'U knjižici.' },
    { label: 'Jednadžba leće', formula: '1/f = 1/a + 1/b,  j = 1/f', desc: 'U knjižici. Jakost je u m⁻¹ (dioptrija), f u metrima.' },
    { label: 'Povećanje', formula: 'm = y′/y = −b/a', desc: 'U knjižici.' },
    { label: 'Granični kut', formula: 'sin α_g = n₂/n₁', desc: 'Nije u knjižici, uvrsti β = 90° u zakon loma.' },
  ],

  tasks: [
    {
      q: 'Svjetlost iz zraka upada na staklo (n = 1,5) pod kutom 30°. Koliki je kut loma i brzina svjetlosti u staklu? Koliki je granični kut pri izlasku iz stakla?',
      steps: ['sin β = sin 30°/1,5 = 0,333 → β = 19,5°', 'v = c/n = 3 · 10⁸/1,5 = 2 · 10⁸ m/s', 'sin α_g = 1/1,5 = 0,667'],
      answer: 'β = 19,5°, v = 2 · 10⁸ m/s, α_g = 41,8°',
    },
    {
      q: 'Predmet je 30 cm od konvergentne leće žarišne daljine 20 cm. Gdje nastaje slika i kakva je?',
      steps: ['1/b = 1/20 − 1/30 = 1/60', 'b = 60 cm', 'm = −60/30 = −2'],
      answer: 'b = 60 cm; slika je realna, obrnuta i dvostruko uvećana',
    },
  ],

  mistakes: [
    '❌ Kut prema površini umjesto prema okomici: ako piše „20° prema površini”, α = 70°',
    '❌ Totalna refleksija pri prijelazu iz zraka u staklo: nije moguća',
    '❌ f u cm uvršten u j = 1/f: jakost 2,5 m⁻¹ je f = 0,4 m',
    '❌ Zaboravljen minus za b virtualne slike',
  ],

  quiz: [
    { q: 'Predmet je na a = 2f od konvergentne leće. Slika je:', opts: ['uvećana', 'virtualna', 'jednako velika i obrnuta', 'u beskonačnosti'], answer: 2, exp: 'b = 2f, m = −1.' },
    { q: 'Svjetlost prelazi iz stakla u zrak. Kut loma je:', opts: ['veći od kuta upada', 'manji od kuta upada', 'jednak', 'uvijek 90°'], answer: 0, exp: 'U rjeđem sredstvu lomi se od okomice.' },
    { q: 'Leća ima jakost 4 m⁻¹. Žarišna daljina je:', opts: ['4 cm', '40 cm', '2,5 cm', '25 cm'], answer: 3, exp: 'f = 1/4 m.' },
    { q: 'Svjetlovod vodi svjetlost zahvaljujući:', opts: ['ogibu', 'totalnoj refleksiji', 'polarizaciji', 'interferenciji'], answer: 1, exp: 'Jezgra ima veći indeks loma od plašta.' },
  ],

  ultraSummary: [
    'Kutovi od okomice',
    'n₁ sin α = n₂ sin β, n = c/v',
    'sin α_g = n₂/n₁, samo iz gušćeg u rjeđe',
    '1/f = 1/a + 1/b, m = −b/a',
    'a < f: virtualna, uvećana, uspravna',
  ],

  connections: [
    { topic: 'Mjerenja i grafovi', why: 'žarišna daljina iz tablice, indeks loma iz nagiba' },
    { topic: 'Valna optika', why: 'pri lomu se mijenja λ, a boja (f) ostaje' },
  ],
}

const valnaOptika = {
  slug: 'valna-optika',
  title: 'Valna priroda svjetlosti',
  subtitle: 'Interferencija, ogib, optička rešetka i polarizacija',
  duration: '22 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 5,
  catalogOutcomes: ['FIZ SŠ C.4.1.', 'FIZ SŠ D.4.1.'],

  mustKnow: [
    'Interferencija i ogib dokazuju valnu prirodu svjetlosti',
    'Youngov pokus: s = λa/d, gdje je s razmak susjednih svijetlih pruga',
    'Svijetla pruga: razlika hoda kλ (faza 2πk). Tamna: (2k + 1)λ/2 (faza π, 3π, …)',
    'Optička rešetka: d sin α_k = kλ',
    'Polarizacija dokazuje da je svjetlost transverzalni val',
    'Brewsterov kut: tg α_B = n; odbijena i lomljena zraka su okomite',
    'Raspršenje: plava se raspršuje jače od crvene, zato je nebo plavo',
  ],

  quickConcept:
    'Dvije zrake svjetlosti mogu zajedno dati tamu. Ako u istu točku stignu brijeg i dol, ponište se. Zato iza dviju pukotina ne vidiš dvije svijetle crte nego cijeli niz pruga. Što su pukotine bliže, pruge su razmaknutije.',

  theory: [
    {
      heading: 'Youngov pokus',
      content:
        'Svjetlost iz dviju pukotina interferira na zastoru. Središnja pruga uvijek je svijetla. Razmak pruga raste s valnom duljinom i udaljenošću zastora, a pada s razmakom pukotina.',
      figure: figYoung,
      table: null,
    },
    {
      heading: 'Rešetka i broj pruga',
      content:
        'Konstanta rešetke d je razmak susjednih pukotina: 500 zareza po milimetru znači d = 1/500 mm = 2 μm. Najveći red pruge je najveći cijeli broj k manji od d/λ, a ukupan broj svijetlih pruga je 2k + 1. Bijela svjetlost se na rešetki razloži: ljubičasta skreće najmanje.',
      table: null,
    },
    {
      heading: 'Koja pojava objašnjava što',
      content: 'U zatvorenim zadatcima često treba samo prepoznati pojavu iz opisa.',
      table: {
        headers: ['Pojava', 'Primjer'],
        rows: [
          ['interferencija', 'boje mjehura od sapunice'],
          ['ogib', 'središnja pruga širi se kad suzimo jednu pukotinu pri istoj valnoj duljini'],
          ['polarizacija', 'sunčane naočale koje uklanjaju odsjaj s vode'],
          ['disperzija', 'razlaganje svjetlosti u prizmi, duga'],
          ['raspršenje', 'plavo nebo, crveni zalazak'],
        ],
      },
    },
  ],

  maturaPattern:
    'U sedam ispita: 7 zadataka (po jedan u svakom), od toga 2 otvorena od 3 boda: valna duljina lasera iz slike pruga i kut loma pri potpunoj polarizaciji. Zatvoreni: kako se mijenja razmak pruga, razlika u fazi za svijetlu ili tamnu prugu, broj pruga rešetke.',

  taskPatterns: [
    { pattern: 'Promijenjeni d, a ili λ', howToSolve: 's ~ λa/d. Npr. a dvostruko, d 1,5 puta veći: s je 2/1,5 = 1,33 puta veći.' },
    { pattern: 'Odsjaj nestane kroz polarizacijske naočale', howToSolve: 'Upadni kut je Brewsterov: tg α = n. Kut loma je β = 90° − α.' },
  ],

  shortcuts: [
    '🔴 Crvena: najveća λ, najšire pruge',
    '🕶 α_B + β = 90°',
    '🔢 Broj pruga rešetke uvijek je neparan',
  ],

  formulas: [
    { label: 'Youngov pokus', formula: 'λ = sd/a', desc: 'U knjižici formula. s: razmak pruga, d: razmak pukotina, a: udaljenost zastora.' },
    { label: 'Optička rešetka', formula: 'd sin α_k = kλ', desc: 'U knjižici.' },
    { label: 'Brewsterov kut', formula: 'tg α_B = n', desc: 'U knjižici. Vrijedi za upad iz zraka.' },
  ],

  tasks: [
    {
      q: 'Svjetlost valne duljine 600 nm pada na pukotine razmaknute 0,3 mm. Koliki je razmak svijetlih pruga na zastoru udaljenom 2 m?',
      steps: ['s = λa/d', 's = 600 · 10⁻⁹ · 2 / 3 · 10⁻⁴'],
      answer: 's = 4 · 10⁻³ m = 4 mm',
    },
    {
      q: 'Rešetka ima 500 zareza po milimetru, a svjetlost valnu duljinu 600 nm. Pod kojim je kutom prvi maksimum i koliko se ukupno svijetlih pruga može vidjeti?',
      steps: ['d = 2 · 10⁻⁶ m', 'sin α₁ = λ/d = 0,3 → α₁ = 17,5°', 'd/λ = 3,33 → najveći k je 3', 'Pruga ima 2 · 3 + 1'],
      answer: 'α₁ = 17,5°, 7 pruga',
    },
    {
      q: 'Pod kojim kutom svjetlost mora upasti na staklo (n = 1,5) da odbijena bude potpuno polarizirana? Koliki je kut loma?',
      steps: ['tg α_B = 1,5 → α_B = 56,3°', 'β = 90° − 56,3°'],
      answer: 'α_B = 56,3°, β = 33,7°',
    },
  ],

  mistakes: [
    '❌ Zamijenjeni d (pukotine) i s (pruge): d je mnogo manji',
    '❌ Udaljenost do četvrtog maksimuma uzeta kao s: ona je 4s',
    '❌ Zaboravljena središnja pruga pri brojenju',
  ],

  quiz: [
    { q: 'Crvenu svjetlost u Youngovu pokusu zamijenimo plavom. Pruge su:', opts: ['šire razmaknute', 'jednako razmaknute', 'nestale', 'gušće'], answer: 3, exp: 'Plava ima manju λ.' },
    { q: 'Razlika u fazi za prvu tamnu prugu je:', opts: ['0', 'π', '2π', 'π/2'], answer: 1, exp: 'Razlika hoda je λ/2.' },
    { q: 'Pojava koja dokazuje da je svjetlost transverzalni val:', opts: ['polarizacija', 'interferencija', 'ogib', 'lom'], answer: 0, exp: 'Longitudinalni valovi ne mogu se polarizirati.' },
    { q: 'd/λ rešetke je 2,5. Ukupno svijetlih pruga:', opts: ['2', '3', '5', '6'], answer: 2, exp: 'k = 0, ±1, ±2.' },
  ],

  ultraSummary: [
    's = λa/d',
    'd sin α = kλ, broj pruga 2k + 1',
    'Tamna: faza π, razlika hoda λ/2',
    'tg α_B = n, α_B + β = 90°',
    'Polarizacija ⇒ transverzalni val',
  ],

  connections: [
    { topic: 'Mehanički valovi', why: 'isti uvjeti pojačanja i poništavanja' },
    { topic: 'Valno-čestični model', why: 'i elektroni pokazuju ogib' },
  ],
}

const emValovi = {
  slug: 'elektromagnetski-valovi',
  title: 'Elektromagnetski valovi i spektar',
  subtitle: 'Nastanak, svojstva i podjela po valnoj duljini',
  duration: '12 min',
  difficulty: 'lako',
  maturaRelevance: 'ključna',
  order: 6,
  catalogOutcomes: ['FIZ SŠ C.4.2.', 'FIZ SŠ D.4.2.', 'FIZ SŠ C.3.4.'],

  mustKnow: [
    'Nastaju pri ubrzanom gibanju (titranju) naboja',
    'Titraju električno i magnetsko polje, međusobno okomita i okomita na smjer širenja',
    'Transverzalni su i šire se i kroz vakuum, brzinom c = 3 · 10⁸ m/s',
    'c = λf: veća frekvencija znači manju valnu duljinu i veću energiju fotona',
    'Redoslijed od najveće λ: radio, mikro, infracrveno, vidljivo, ultraljubičasto, rendgensko, gama',
    'Vidljiva svjetlost: oko 400 nm (ljubičasta) do 750 nm (crvena)',
  ],

  quickConcept:
    'Radijski val i rendgenska zraka ista su pojava, samo različite frekvencije. U vakuumu svi putuju jednako brzo. Razlikuju se po energiji fotona, i zato radiovalovi prolaze kroz tebe bez učinka, a gama-zračenje može oštetiti stanicu.',

  theory: [
    {
      heading: 'Elektromagnetski spektar',
      content: 'Redovi veličine dovoljni su za ispit. Granice među područjima nisu oštre.',
      table: {
        headers: ['Područje', 'Valna duljina', 'Primjena'],
        rows: [
          ['radiovalovi', 'od milimetara ili centimetara do kilometara', 'radio, televizija, MR'],
          ['mikrovalovi', '1 mm – 1 m', 'pećnica, radar, wi-fi'],
          ['infracrveno', '750 nm – 1 mm', 'toplinske kamere, daljinski'],
          ['vidljivo', '400 – 750 nm', 'vid'],
          ['ultraljubičasto', '10 – 400 nm', 'dezinfekcija, tamnjenje'],
          ['rendgensko', '0,01 – 10 nm', 'slikanje kostiju'],
          ['gama', '< 0,01 nm', 'liječenje tumora, raspadi jezgri'],
        ],
      },
    },
    {
      heading: 'LC titrajni krug kao izvor',
      content:
        'Kondenzator i zavojnica čine titrajni krug frekvencije f = 1/(2π√(LC)). Spojen na antenu, on zrači elektromagnetski val iste frekvencije. Radioprijamnik mijenjanjem kapaciteta postiže rezonanciju sa željenom postajom.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 7 zadataka, po jedan u svakom i svi zatvoreni. Gotovo uvijek je to spektar: koje područje ima najmanju valnu duljinu, između čega se nalazi UV, kojemu području pripada zadana frekvencija ili λ. Nauči redoslijed i bod je siguran.',

  taskPatterns: [
    { pattern: 'Zadana frekvencija, traži se područje', howToSolve: 'λ = c/f, zatim usporedi s tablicom. 1 MHz → 300 m → radiovalovi.' },
    { pattern: 'Usporedba dvaju valova u istom sredstvu', howToSolve: 'U vakuumu im je zajednička brzina, a razlikuju se λ, f i energija fotona.' },
  ],

  shortcuts: [
    '🌈 Redom: Radio, Mikro, Infra, Vidljivo, Ultra, Rendgen, Gama. λ pada, f i energija rastu',
    '🟣 „Ultra” ljubičasto: iznad ljubičastog po frekvenciji. „Infra” crveno: ispod crvenog',
  ],

  formulas: [
    { label: 'Brzina svjetlosti', formula: 'c = λf', desc: 'Iz v = λ/T u knjižici; c je među konstantama.' },
    { label: 'LC krug', formula: 'T = 2π√(LC)', desc: 'U knjižici formula.' },
  ],

  tasks: [
    {
      q: 'Radiopostaja emitira na 100 MHz. Kolika je valna duljina?',
      steps: ['λ = c/f = 3 · 10⁸ / 10⁸'],
      answer: 'λ = 3 m',
    },
    {
      q: 'Titrajni krug ima zavojnicu 2 μH i kondenzator 50 pF. Kolika je frekvencija i valna duljina vala koji zrači?',
      steps: ['LC = 2 · 10⁻⁶ · 50 · 10⁻¹² = 10⁻¹⁶ s²', 'T = 2π · 10⁻⁸ s → f = 1,59 · 10⁷ Hz', 'λ = cT = 3 · 10⁸ · 6,28 · 10⁻⁸'],
      answer: 'f = 15,9 MHz, λ = 18,8 m (radioval)',
    },
  ],

  mistakes: [
    '❌ „Gama-zračenje je brže od svjetlosti”: u vakuumu su jednako brzi',
    '❌ Zvuk kao elektromagnetski val: zvuk je mehanički',
    '❌ Zamijenjen smjer: velika frekvencija znači malu valnu duljinu',
  ],

  quiz: [
    { q: 'Najveću frekvenciju ima:', opts: ['gama-zračenje', 'infracrveno zračenje', 'mikrovalovi', 'vidljiva svjetlost'], answer: 0, exp: 'Ima najmanju valnu duljinu.' },
    { q: 'Između vidljive svjetlosti i mikrovalova nalazi se:', opts: ['ultraljubičasto', 'rendgensko', 'infracrveno', 'gama'], answer: 2, exp: 'Redoslijed: mikro, infracrveno, vidljivo.' },
    { q: 'Val valne duljine 3 cm pripada:', opts: ['vidljivoj svjetlosti', 'mikrovalovima', 'rendgenskom zračenju', 'ultraljubičastom'], answer: 1, exp: 'Mikrovalovi: 1 mm – 1 m.' },
    { q: 'Koje dvije boje imaju redom najveću i najmanju valnu duljinu?', opts: ['plava, crvena', 'zelena, žuta', 'ljubičasta, crvena', 'crvena, ljubičasta'], answer: 3, exp: 'Crvena oko 700 nm, ljubičasta oko 400 nm.' },
  ],

  ultraSummary: [
    'Titranje naboja → EM val',
    'c = λf, u vakuumu isti c za sve',
    'Radio, mikro, IR, vidljivo, UV, rendgen, gama',
    'Veća f = manja λ = veća energija',
  ],

  connections: [
    { topic: 'Fotoelektrični efekt', why: 'energija fotona hf' },
    { topic: 'Radioaktivnost', why: 'gama-zračenje iz jezgre' },
  ],
}

export const module05TitranjeValoviOptika = {
  slug: 'titranje-valovi-optika',
  title: 'Titranje, valovi i optika',
  subtitle: 'Od opruge i zvuka do leća i interferencije. Nosi 20 % ispita.',
  icon: '🌊',
  color: '#34d399',
  colorDim: 'rgba(52,211,153,.08)',
  order: 5,
  chapters: [harmonijskoTitranje, valovi, zvuk, geometrijskaOptika, valnaOptika, emValovi],
}
