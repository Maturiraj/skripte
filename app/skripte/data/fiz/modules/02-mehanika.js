/**
 * Fizika, modul 02: Mehanika (25 % ispita).
 * Ishodi prema NCVVO ispitnom katalogu za 2026./2027., tablica 5. Zadatci su vlastiti.
 */
import {
  figVtGraf, figVtPovratak, figVtKocenje, figKosina, figHorizontalniHitac,
  figRavnotezaSila, figSilaOpruge, figProjekcijaRada, figImpulsPovrsina,
  figKruznaBrzina, figUzgonTlak,
} from '../figures.js'

const pravocrtnoGibanje = {
  slug: 'pravocrtno-gibanje',
  title: 'Pravocrtno gibanje',
  subtitle: 'Put, pomak, brzina, akceleracija i njihovi grafovi',
  duration: '20 min',
  difficulty: 'lako',
  maturaRelevance: 'visoka',
  order: 1,
  catalogOutcomes: ['FIZ SŠ C.1.1.'],

  mustKnow: [
    'Put je duljina putanje (uvijek ≥ 0), pomak je vektor od početka do kraja gibanja',
    'Jednoliko pravocrtno gibanje: a = 0, pomak Δx = vt, put s = |v|t',
    'Stalna akceleracija: v = v₀ + at, Δx = v₀t + ½at²',
    'Bez vremena: v² = v₀² + 2aΔx',
    'Usporavanje: akceleracija ima predznak suprotan brzini',
    'v,t graf: nagib je akceleracija, predznačena površina je pomak',
  ],

  quickConcept:
    'Akceleracija kaže koliko se brzina promijeni svake sekunde. Ako je a = 2 m/s², brzina svake sekunde poraste za 2 m/s. Pri stalnoj akceleraciji iz mirovanja za dvostruko vrijeme prijeđeš četverostruki put.',

  theory: [
    {
      heading: 'Grafovi gibanja',
      content:
        'Vodoravna crta na v,t grafu znači stalnu brzinu. Kosa crta znači stalnu akceleraciju. Kada brzina promijeni predznak, tijelo se okrene. Predznačene površine daju pomak, a površine zbrojene po iznosu daju put.',
      figure: figVtGraf,
      table: {
        headers: ['Akceleracija', 'x,t graf', 'v,t graf', 'a,t graf'],
        rows: [
          ['a = 0', 'pravac', 'vodoravni pravac', 'na osi t'],
          ['stalna a > 0', 'parabola otvorena prema gore', 'pravac koji raste', 'vodoravni pravac iznad osi'],
          ['stalna a < 0', 'parabola otvorena prema dolje', 'pravac koji pada', 'vodoravni pravac ispod osi'],
        ],
      },
    },
    {
      heading: 'Put i pomak pri promjeni smjera',
      content:
        'Za prve tri sekunde graf daje pomak +12 m, a za sljedeće tri sekunde −6 m. Tijelo je ukupno prešlo 18 m i završilo 6 m od početne točke u prvotnom smjeru. Skica zanemaruje kratko vrijeme potrebno za promjenu smjera.',
      figure: figVtPovratak,
    },
    {
      heading: 'Srednja brzina',
      content:
        'Srednju putnu brzinu dobiješ dijeljenjem ukupnog puta s ukupnim vremenom. Obična aritmetička sredina dviju stalnih brzina vrijedi za dionice jednakog trajanja. Kod stalne akceleracije izraz (v₀ + v)/2 daje srednju predznačenu brzinu, odnosno pomak po jedinici vremena.',
      table: null,
    },
    {
      heading: 'Kočenje na grafu brzine',
      content:
        'Ako odabereš početni smjer gibanja kao pozitivan, brzina pri kočenju pada prema nuli. Nagib daje negativnu akceleraciju, a trokut ispod grafa daje put do zaustavljanja.',
      figure: figVtKocenje,
    },
  ],

  maturaPattern:
    'U sedam ispita (jesen 2023. – jesen 2026.): 6 zadataka, od toga 2 otvorena. Najčešće je to 1. zadatak u ispitu: očitaj put i pomak iz v,t grafa. Otvoreni zadatci nose 2 boda i traže jedno uvrštavanje.',

  taskPatterns: [
    { pattern: 'v,t graf s dijelom ispod osi t', howToSolve: 'Izračunaj površine odvojeno. Put = zbroj apsolutnih vrijednosti, pomak = zbroj s predznakom.' },
    { pattern: 'Kočenje do zaustavljanja', howToSolve: 'Odaberi početni smjer kao pozitivan i uvrsti v = 0. Bez vremena koristi v² = v₀² + 2aΔx s negativnim a.' },
    { pattern: 'Dva tijela s različitim početnim brzinama i jednakim vremenom kočenja', howToSolve: 'Usporedi nagibe (akceleracije) i površine trokuta (putove) ispod v,t grafa.' },
  ],

  shortcuts: [
    '🛑 Pri istom stalnom iznosu akceleracije kočenja dvostruka početna brzina daje četverostruki zaustavni put',
    '🔍 Nema t u zadatku? v² = v₀² + 2aΔx. Nema konačne brzine? Δx = v₀t + ½at²',
  ],

  formulas: [
    { label: 'Srednja putna brzina i akceleracija', formula: 'v̄ = s/Δt, ā = Δv/Δt', desc: 's je ukupni put u vremenskom intervalu Δt.' },
    { label: 'Pomak', formula: 'Δx = v₀t + ½at²', desc: 'Za a = 0 ostaje Δx = vt.' },
    { label: 'Brzina', formula: 'v = v₀ + at', desc: 'U knjižici.' },
    { label: 'Bez vremena', formula: 'v² = v₀² + 2aΔx', desc: 'Vrijedi pri stalnoj akceleraciji.' },
  ],

  tasks: [
    {
      q: 'Vlak vozi 20 m/s i počne kočiti akceleracijom iznosa 2,5 m/s². Koliki put prijeđe do zaustavljanja i koliko to traje?',
      steps: ['Početni smjer je pozitivan: v = 0, a = −2,5 m/s²', 'v² = v₀² + 2aΔx → 0 = 400 − 5Δx', 'Δx = s = 80 m', 't = v₀ / |a| = 20 / 2,5'],
      answer: 's = 80 m, t = 8 s',
    },
    {
      q: 'Tijelo iz mirovanja jednoliko ubrzava do 8 m/s za 4 s, a zatim se 6 s giba stalnom brzinom. Koliki je ukupni put i srednja brzina?',
      steps: ['Trokut: ½ · 4 · 8 = 16 m', 'Pravokutnik: 6 · 8 = 48 m', 's = 64 m', 'v̄ = 64 / 10'],
      answer: 's = 64 m, v̄ = 6,4 m/s',
    },
    {
      q: 'Tijelo se 3 s giba brzinom 4 m/s, a zatim 3 s brzinom 2 m/s u suprotnom smjeru. Koliki su put i pomak?',
      steps: ['Prvi dio: 12 m, drugi dio: 6 m unatrag', 'Put: 12 + 6 = 18 m', 'Pomak: 12 − 6 = 6 m'],
      answer: 'put 18 m, pomak 6 m u početnom smjeru',
    },
    {
      q: 'Autobus vozi 30 km brzinom 60 km/h, a sljedećih 30 km brzinom 30 km/h. Kolika je srednja putna brzina?',
      steps: ['Prva dionica traje 30/60 = 0,5 h', 'Druga dionica traje 30/30 = 1 h', 'Podijeli ukupan put ukupnim vremenom: 60 km / 1,5 h'],
      answer: '40 km/h',
    },
  ],

  mistakes: [
    '❌ Izjednačavanje puta i pomaka kad se smjer gibanja mijenja',
    '❌ Zaključak da negativna akceleracija uvijek znači kočenje: pogledaj i predznak brzine',
    '❌ Srednja brzina kao (v₁ + v₂)/2 kad vremena nisu jednaka',
  ],

  quiz: [
    { q: 'Tijelo kreće iz mirovanja stalnom akceleracijom. U 2 s prijeđe 4 m. Koliko ukupno prijeđe u 4 s?', opts: ['8 m', '12 m', '16 m', '32 m'], answer: 2, exp: 's ~ t², dvostruko vrijeme daje četverostruki put.' },
    { q: 'Vodoravni pravac na v,t grafu iznad osi t znači:', opts: ['mirovanje', 'jednoliko gibanje', 'jednoliko ubrzano gibanje', 'slobodni pad'], answer: 1, exp: 'Brzina je stalna i različita od nule.' },
    { q: 'Biciklist vozi 6 km na istok pa 8 km na sjever. Iznos pomaka je:', opts: ['10 km', '14 km', '2 km', '7 km'], answer: 0, exp: 'Okomiti pomaci: √(36 + 64) = 10 km. Put je 14 km.' },
    { q: 'Brzina s 30 m/s padne na 10 m/s za 5 s. Akceleracija je:', opts: ['4 m/s²', '−2 m/s²', '−8 m/s²', '−4 m/s²'], answer: 3, exp: 'a = (10 − 30)/5 = −4 m/s².' },
  ],

  ultraSummary: [
    'Put ≥ iznos pomaka',
    'v,t graf: nagib = a, površina = pomak',
    'Δx = v₀t + ½at², v = v₀ + at, v² = v₀² + 2aΔx',
    'Pri kočenju v i a imaju suprotne predznake. Pri zaustavljanju je v = 0.',
  ],

  connections: [
    { topic: 'Newtonovi zakoni', why: 'iz sile dobiješ a, a zatim put i brzinu' },
    { topic: 'Slobodni pad i hitci', why: 'iste formule uz a = g' },
  ],
}

const newtonoviZakoni = {
  slug: 'newtonovi-zakoni',
  title: 'Newtonovi zakoni i sile',
  subtitle: 'Dijagram sila, trenje, kosina, opruga i povezana tijela',
  duration: '25 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 2,
  catalogOutcomes: ['FIZ SŠ B.1.2.', 'FIZ SŠ B.1.3.'],

  mustKnow: [
    'I. zakon: ako je ukupna sila nula, tijelo miruje ili se giba jednoliko po pravcu',
    'II. zakon: a = F/m, gdje je F ukupna (rezultantna) sila',
    'Trenje: Fₜᵣ = μFₚ; Fₚ je pritisna sila, a ne uvijek mg',
    'Vodoravna podloga i vodoravna sila: Fₚ = mg',
    'Kosina: niz kosinu mg sin α, pritisna sila mg cos α',
    'Elastična sila: iznos je k|Δx|, a smjer prema ravnotežnom položaju',
  ],

  quickConcept:
    'Sila ne održava gibanje, nego ga mijenja. Ako kutiju guraš stalnom brzinom, ukupna sila je nula: tvoja sila i trenje su izjednačeni. Tek ono što ostane kad zbrojiš sve sile daje akceleraciju.',

  theory: [
    {
      heading: 'Sile koje se poništavaju',
      content:
        'Dvije suprotne vodoravne sile jednakog iznosa daju nultu rezultantu. Ako tijelo već ima brzinu, I. Newtonov zakon kaže da je zadržava dok se rezultanta ne promijeni.',
      figure: figRavnotezaSila,
    },
    {
      heading: 'Postupak: dijagram sila',
      content:
        'Nacrtaj tijelo kao točku i sve sile koje na njega djeluju: težu, silu podloge, trenje, napetost niti, vanjsku silu. Os x postavi u smjeru gibanja. Napiši ma = (sile u smjeru gibanja) − (sile suprotno), a okomito na gibanje sile se poništavaju i daju Fₚ.',
      table: {
        headers: ['Situacija', 'Pritisna sila Fₚ'],
        rows: [
          ['vodoravna podloga', 'mg'],
          ['vučeš prema gore pod kutom α', 'mg − F sin α'],
          ['guraš prema dolje pod kutom α', 'mg + F sin α'],
          ['kosina nagiba α', 'mg cos α'],
          ['okomit zid (sila F pritišće o zid)', 'F'],
        ],
      },
    },
    {
      heading: 'Kosina',
      content:
        'Silu težu rastavi na komponentu niz kosinu mg sin α i komponentu okomitu na kosinu mg cos α. Kad tijelo klizi niz kosinu: a = g(sin α − μ cos α). Kad se tijelo giba uz kosinu bez vučne sile, trenje i mg sin α djeluju u istom smjeru pa usporava s a = g(sin α + μ cos α). Masa se pokrati.',
      figure: figKosina,
      table: null,
    },
    {
      heading: 'Smjer sile opruge',
      content:
        'Pomak mjeri od ravnotežnog položaja. Ako je pomak pozitivan, sila opruge je negativna. Pri stiskanju je obratno. Za idealnu oprugu iznos sile raste linearno s iznosom pomaka.',
      figure: figSilaOpruge,
    },
    {
      heading: 'Povezana tijela',
      content:
        'Dva utega preko nepomične koloture imaju jednaku akceleraciju i, uz zanemarivu masu niti i koloture, jednaku napetost niti. Napiši II. zakon za svako tijelo i zbroji jednadžbe: napetost se poništi, a = (m₁ − m₂)g/(m₁ + m₂).',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 8 zadataka, od toga 4 otvorena, i pojavljuje se u svakom ispitu. Otvoreni su bili kolotura, faktor trenja iz dinamometra, blok na hrapavoj podlozi i sanduk na kamionu uz brijeg. U zatvorenima se pita o napetosti niti ili usporedbi trenja kad se tijelo vuče i gura.',

  taskPatterns: [
    { pattern: '„Giba se jednoliko” ili „miruje”', howToSolve: 'Ukupna sila je nula. Izjednači sile suprotnih smjerova, npr. vučna sila = trenje.' },
    { pattern: 'Isto tijelo, druga masa ili dodani blok', howToSolve: 'Napiši ma = F − μmg za oba slučaja i podijeli ili oduzmi jednadžbe da ukloniš nepoznati μ.' },
    { pattern: 'Napetost niti u dizalu ili pri podizanju', howToSolve: 'N − mg = ma. Jednoliko: N = mg. Ubrzano gore: N > mg. Usporeno gore: N < mg.' },
  ],

  shortcuts: [
    '⚖️ Jednoliko = kao da miruje: zbroj sila je nula',
    '⛰ Granični kut kosine: tijelo počne kliziti kad je tan α = μ',
    '🪢 Dvije osobe vuku konopac svaka silom F: napetost je F, a ne 2F',
  ],

  formulas: [
    { label: 'II. Newtonov zakon', formula: 'a = F/m', desc: 'U knjižici formula. F je ukupna sila.' },
    { label: 'Trenje', formula: 'Fₜᵣ = μFₚ', desc: 'U knjižici. Fₚ moraš odrediti sam.' },
    { label: 'Elastična sila', formula: 'F = kx', desc: 'U knjižici. x je produljenje opruge.' },
    { label: 'Klizanje niz kosinu', formula: 'a = g(sin α − μ cos α)', desc: 'Nije u knjižici, izvedi iz dijagrama sila.' },
  ],

  tasks: [
    {
      q: 'Sanduk mase 20 kg vuče se vodoravnom silom 90 N po podlozi s faktorom trenja 0,25. Kolika je akceleracija?',
      steps: ['Fₚ = mg = 200 N', 'Fₜᵣ = 0,25 · 200 = 50 N', 'ma = F − Fₜᵣ = 90 − 50 = 40 N', 'a = 40 / 20'],
      answer: 'a = 2 m/s²',
    },
    {
      q: 'Tijelo klizi niz kosinu nagiba 30° uz faktor trenja 0,2. Kolika je akceleracija?',
      steps: ['ma = mg sin α − μmg cos α', 'a = g(sin 30° − 0,2 · cos 30°)', 'a = 10 · (0,5 − 0,173)'],
      answer: 'a = 3,3 m/s² (ne ovisi o masi)',
    },
    {
      q: 'Preko koloture vise utezi od 3 kg i 2 kg. Kolika je akceleracija i napetost niti?',
      steps: ['3 · 10 − N = 3a', 'N − 2 · 10 = 2a', 'Zbroj: 10 = 5a → a = 2 m/s²', 'N = 20 + 2 · 2'],
      answer: 'a = 2 m/s², N = 24 N',
    },
  ],

  mistakes: [
    '❌ Fₚ = mg na kosini ili kad sila djeluje pod kutom',
    '❌ U II. zakon uvrštena samo vučna sila umjesto ukupne',
    '❌ Trenje u smjeru gibanja: trenje klizanja uvijek je suprotno od gibanja po podlozi',
    '❌ sin i cos zamijenjeni na kosini: za α = 0 komponenta niz kosinu mora biti nula, dakle sinus',
  ],

  quiz: [
    { q: 'Auto vozi stalnih 90 km/h po ravnoj cesti. Ukupna sila na auto je:', opts: ['jednaka vučnoj sili', 'jednaka trenju', 'nula', 'jednaka mg'], answer: 2, exp: 'Brzina je stalna po iznosu i smjeru pa je a = 0.' },
    { q: 'Kutiju vučeš užetom prema gore pod kutom 30°. U odnosu na vodoravno vučenje istom silom trenje je:', opts: ['manje', 'jednako', 'veće', 'nula'], answer: 0, exp: 'Fₚ = mg − F sin α, pa je i μFₚ manje.' },
    { q: 'Uteg se niti podiže usporeno. Napetost niti je:', opts: ['veća od mg', 'jednaka mg', 'nula', 'manja od mg'], answer: 3, exp: 'Akceleracija je prema dolje: mg − N = m|a|.' },
    { q: 'Na oprugu objesiš uteg 2 N i ona se produlji 4 cm. Konstanta opruge je:', opts: ['0,5 N/m', '50 N/m', '8 N/m', '80 N/m'], answer: 1, exp: 'k = 2 / 0,04 = 50 N/m.' },
  ],

  ultraSummary: [
    'Prvo dijagram sila, zatim ma = Σ F',
    'Jednoliko gibanje: Σ F = 0',
    'Trenje = μ · pritisna sila (ne uvijek mg)',
    'Kosina: mg sin α niz, mg cos α okomito',
    'Kolotura: dva zakona, zbroji ih i nit nestane',
  ],

  connections: [
    { topic: 'Rad i energija', why: 'isti zadatci s kosinom brže se rješavaju energijom kad vrijeme nije zadano' },
    { topic: 'Statika fluida', why: 'uzgon je još jedna sila u dijagramu' },
    { topic: 'Magnetska i električna sila', why: 'i one ulaze u ma = Σ F' },
  ],
}

const hitci = {
  slug: 'slobodni-pad-i-hitci',
  title: 'Slobodni pad i hitci',
  subtitle: 'Gibanja u polju sile teže',
  duration: '18 min',
  difficulty: 'srednje',
  maturaRelevance: 'visoka',
  order: 3,
  catalogOutcomes: ['FIZ SŠ B.1.3.'],

  mustKnow: [
    'Bez otpora zraka sva tijela padaju jednakom akceleracijom g, bez obzira na masu',
    'Slobodni pad: v = gt, h = ½gt²',
    'Vertikalni hitac uvis: na vrhu je v = 0, ali je akceleracija i dalje g',
    'Horizontalni hitac = jednoliko gibanje vodoravno + slobodni pad okomito',
    'Vrijeme pada horizontalnog hica ovisi samo o visini, ne o početnoj brzini',
  ],

  quickConcept:
    'Kuglica koju gurneš sa stola i kuglica koju samo ispustiš s iste visine padnu na pod istodobno. Vodoravno gibanje ne utječe na okomito. Zato svaki hitac rastavi na dva neovisna, jednostavna gibanja koja povezuje samo zajedničko vrijeme.',

  theory: [
    {
      heading: 'Tri gibanja, iste formule',
      content: 'Koristi Δx = v₀t + ½at² i v = v₀ + at za svaku komponentu. Okomita akceleracija iznosi g prema dolje, a predznak ovisi o odabiru pozitivnog smjera.',
      table: {
        headers: ['Gibanje', 'Brzina', 'Visina ili položaj'],
        rows: [
          ['slobodni pad', 'v = gt', 'pad h = ½gt²'],
          ['vertikalni hitac uvis', 'v = v₀ − gt', 'h = v₀t − ½gt²'],
          ['horizontalni hitac, vodoravno', 'vₓ = v₀', 'x = v₀t'],
          ['horizontalni hitac, okomito', 'v_y = gt', 'pad y = ½gt²'],
        ],
      },
    },
    {
      heading: 'Što se događa istodobno',
      content:
        'U istom vremenu horizontalno bačeno i ispušteno tijelo s iste visine prijeđu jednak okomiti put. Točke spojene crtkano na skici zato su na istoj visini u istom trenutku.',
      figure: figHorizontalniHitac,
    },
    {
      heading: 'Najveća visina i brzina pri udaru',
      content:
        'Vertikalni hitac doseže h = v₀²/(2g) za t = v₀/g i vraća se jednako dugo. Kod horizontalnog hica brzina pri udaru je v = √(v₀² + v_y²), jer su komponente okomite. Putanja je dio parabole.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 3 zadatka, od toga 1 otvoren (klizanje po stolu pa pad s ruba, 4 boda). Zatvoreni zadatci provjeravaju razumijevanje: ovisi li vrijeme pada o masi i početnoj brzini. Isti način razmišljanja vraća se kod elektrona u električnom polju.',

  taskPatterns: [
    { pattern: 'Tijelo pada s ruba stola', howToSolve: 'Iz visine nađi t = √(2h/g), iz dometa v₀ = x/t. Ako prije toga klizi po stolu, v₀ je konačna brzina klizanja.' },
    { pattern: 'Usporedba više hitaca s različitim m, v₀ i h', howToSolve: 'Za vrijeme gledaj samo h. Za domet gledaj v₀ i h. Masu zanemari.' },
  ],

  shortcuts: [
    '⏳ Uz g = 10: pad traje 1 s s 5 m, 2 s s 20 m, 3 s s 45 m',
    '🪞 Pri povratku na visinu izbačaja penjanje i spuštanje traju jednako, a iznos brzine jednak je početnom',
  ],

  formulas: [
    { label: 'Pomak pri stalnoj akceleraciji', formula: 'Δx = v₀t + ½at²', desc: 'Za slobodni pad iz mirovanja uzmi a = g ako je smjer prema dolje pozitivan.' },
    { label: 'Vrijeme pada', formula: 't = √(2h/g)', desc: 'Nije u knjižici, slijedi iz h = ½gt².' },
    { label: 'Domet horizontalnog hica', formula: 'D = v₀ · √(2h/g)', desc: 'Nije u knjižici.' },
    { label: 'Najveća visina', formula: 'h = v₀² / (2g)', desc: 'Nije u knjižici, slijedi iz v² = v₀² + 2as.' },
  ],

  tasks: [
    {
      q: 'Kamen je bačen vodoravno brzinom 15 m/s s visine 20 m. Odredi vrijeme pada, domet i brzinu pri udaru.',
      steps: ['t = √(2 · 20 / 10) = 2 s', 'D = 15 · 2 = 30 m', 'v_y = 10 · 2 = 20 m/s', 'v = √(15² + 20²)'],
      answer: 't = 2 s, D = 30 m, v = 25 m/s',
    },
    {
      q: 'Lopta je bačena uvis brzinom 12 m/s. Koliku visinu dosegne i kada?',
      steps: ['Na vrhu v = 0: t = v₀/g = 1,2 s', 'h = v₀²/(2g) = 144 / 20'],
      answer: 'h = 7,2 m nakon 1,2 s',
    },
    {
      q: 'Kuglica se ispusti s visine 45 m. Koliko traje pad i koliki je iznos brzine neposredno prije dodira s tlom? Uzmi g = 10 m/s² i zanemari otpor zraka.',
      steps: ['Odaberi smjer prema dolje kao pozitivan: v₀ = 0, a = g', 'Iz h = ½gt² slijedi t = √(2 · 45 / 10) = 3 s', 'Iznos brzine na tlu je gt = 10 · 3'],
      answer: 't = 3 s, brzina 30 m/s prema dolje',
    },
  ],

  mistakes: [
    '❌ „Teže tijelo pada brže”: bez otpora zraka masa ne utječe na pad',
    '❌ Akceleracija nula na vrhu vertikalnog hica: nula je samo brzina',
    '❌ Uvrštavanje v₀ horizontalnog hica u okomito gibanje: okomita početna brzina je 0',
  ],

  quiz: [
    { q: 'Dvije kuglice s iste visine bačene su vodoravno brzinama 2 m/s i 6 m/s. Na tlo padnu:', opts: ['prva ranije', 'istodobno', 'druga ranije', 'ovisi o masi'], answer: 1, exp: 'Vrijeme pada ovisi samo o visini.' },
    { q: 'Akceleracija lopte u najvišoj točki vertikalnog hica je:', opts: ['0', 'g prema gore', 'v₀/t prema gore', 'g prema dolje'], answer: 3, exp: 'Sila teža djeluje cijelo vrijeme.' },
    { q: 'Tijelo slobodno pada 3 s (g = 10 m/s²). Prijeđe:', opts: ['45 m', '30 m', '90 m', '15 m'], answer: 0, exp: 'h = ½ · 10 · 9 = 45 m.' },
    { q: 'Domet horizontalnog hica s iste visine udvostruči se ako se udvostruči:', opts: ['masa', 'gustoća', 'početna brzina', 'ništa od toga'], answer: 2, exp: 'D = v₀t, a t je isti.' },
  ],

  ultraSummary: [
    'Vodoravno: stalna brzina. Okomito: slobodni pad',
    'Vrijeme daje visina: t = √(2h/g)',
    'Vrh vertikalnog hica: v = 0, a = g',
    'Brzina pri udaru: Pitagorin poučak',
  ],

  connections: [
    { topic: 'Električno polje', why: 'elektron okomit na silnice giba se po paraboli kao horizontalni hitac' },
    { topic: 'Rad i energija', why: 'brzina pri udaru može se dobiti i iz očuvanja energije' },
  ],
}

const kolicinaGibanja = {
  slug: 'kolicina-gibanja',
  title: 'Impuls sile i količina gibanja',
  subtitle: 'III. Newtonov zakon, sudari i zakon očuvanja',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 4,
  catalogOutcomes: ['FIZ SŠ B.1.4.'],

  mustKnow: [
    'III. zakon: sile akcije i reakcije jednake su po iznosu, suprotnog smjera i djeluju na različita tijela',
    'Količina gibanja p = mv je vektor u smjeru brzine',
    'Impuls sile jednak je promjeni količine gibanja: FΔt = Δp',
    'U zatvorenom sustavu ukupna količina gibanja je stalna u svakom sudaru',
    'Elastični sudar: očuvana je i kinetička energija. Neelastični: dio energije prelazi u toplinu i deformaciju',
  ],

  quickConcept:
    'Zračni jastuk ne smanjuje promjenu količine gibanja, nego produljuje vrijeme u kojem se ona dogodi. Isti Δp kroz dulji Δt znači manju silu. A u sudaru dvaju tijela što jedno izgubi, drugo dobije, pa zbroj ostaje isti.',

  theory: [
    {
      heading: 'Predznak je pola zadatka',
      content:
        'Odaberi pozitivan smjer i svakoj brzini daj predznak. Lopta koja udari o zid brzinom v i odbije se istom brzinom ima promjenu količine gibanja 2mv, a ne nula: brzina je promijenila smjer.',
      table: null,
    },
    {
      heading: 'Jednak impuls pri različitom trajanju',
      content:
        'Na F,t grafu impuls je površina između krivulje i vremenske osi uz predznak sile. Jednaki impulsi mogu nastati kraćim djelovanjem veće sile ili duljim djelovanjem manje sile.',
      figure: figImpulsPovrsina,
    },
    {
      heading: 'Vrste sudara',
      content: 'Količina gibanja čuva se uvijek, a kinetička energija samo u savršeno elastičnom sudaru.',
      table: {
        headers: ['Sudar', 'Σp', 'ΣEₖ', 'Izraz'],
        rows: [
          ['savršeno elastičan', 'očuvana', 'očuvana', 'm₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′'],
          ['neelastičan', 'očuvana', 'smanji se', 'isti izraz'],
          ['savršeno neelastičan (spoje se)', 'očuvana', 'najviše se smanji', 'm₁v₁ + m₂v₂ = (m₁ + m₂)v′'],
        ],
      },
    },
  ],

  maturaPattern:
    'U sedam ispita: 6 zadataka, od toga 3 otvorena od po 4 boda. Otvoreni su uvijek savršeno neelastični sudar povezan s još jednim zakonom: energijom (balističko njihalo), trenjem (zaustavljanje na hrapavoj podlozi) ili drugim sudarom.',

  taskPatterns: [
    { pattern: 'Tijela se nakon sudara gibaju zajedno', howToSolve: 'Napiši očuvanje količine gibanja s predznacima i izrazi zajedničku brzinu. Energiju prije i poslije nikad ne izjednačavaj.' },
    { pattern: 'Metak u blok koji se podigne na visinu h (balističko njihalo)', howToSolve: 'Radi unatrag: iz visine v′ = √(2gh), zatim iz očuvanja količine gibanja v = (m + M)v′/m.' },
    { pattern: 'Sila tijekom udarca', howToSolve: 'F = Δp/Δt, uz promjenu smjera zbroji iznose brzina.' },
  ],

  shortcuts: [
    '💥 Spojila su se? Samo količina gibanja. Odbila se elastično? Oba zakona.',
    '🔁 Odbijanje istom brzinom: Δp = 2mv',
  ],

  formulas: [
    { label: 'Količina gibanja', formula: 'p = mv', desc: 'U knjižici formula. Jedinica kg·m/s.' },
    { label: 'Impuls sile', formula: 'FΔt = Δp', desc: 'U knjižici.' },
    { label: 'Savršeno neelastični sudar', formula: 'm₁v₁ + m₂v₂ = (m₁ + m₂)v′', desc: 'Nije u knjižici. Brzine s predznakom.' },
  ],

  tasks: [
    {
      q: 'Kolica od 2 kg brzinom 6 m/s nalete na mirna kolica od 4 kg i spoje se. Kolika je zajednička brzina i koliko je kinetičke energije izgubljeno?',
      steps: ['2 · 6 = (2 + 4) · v′ → v′ = 2 m/s', 'Eₖ prije: ½ · 2 · 36 = 36 J', 'Eₖ poslije: ½ · 6 · 4 = 12 J', 'Gubitak: 36 − 12'],
      answer: 'v′ = 2 m/s, izgubljeno 24 J',
    },
    {
      q: 'Loptica mase 60 g udari o zid brzinom 25 m/s i odbije se brzinom 20 m/s. Dodir traje 5 ms. Kolika je srednja sila zida?',
      steps: ['Δp = m(v₂ + v₁) = 0,06 · 45 = 2,7 kg·m/s', 'F = Δp/Δt = 2,7 / 0,005'],
      answer: 'F = 540 N',
    },
  ],

  mistakes: [
    '❌ Očuvanje kinetičke energije u neelastičnom sudaru',
    '❌ Zanemaren smjer: tijela koja idu jedno prema drugomu imaju količine gibanja suprotnih predznaka',
    '❌ Akcija i reakcija „se ponište”: ne mogu, jer djeluju na različita tijela',
  ],

  quiz: [
    { q: 'Klizač od 60 kg odgurne klizačicu od 40 kg i sam krene unatrag brzinom 1 m/s. Njezina je brzina:', opts: ['1,5 m/s', '1 m/s', '0,67 m/s', '2,4 m/s'], answer: 0, exp: '60 · 1 = 40 · v → v = 1,5 m/s.' },
    { q: 'U savršeno neelastičnom sudaru zatvorenog sustava očuvana je:', opts: ['samo kinetička energija', 'kinetička energija i količina gibanja', 'samo količina gibanja', 'ni jedno ni drugo'], answer: 2, exp: 'Dio kinetičke energije pretvara se u toplinu.' },
    { q: 'Kamion i bicikl se sudare. Sila kamiona na bicikl u odnosu na silu bicikla na kamion je:', opts: ['veća', 'jednaka po iznosu', 'manja', 'ovisi o brzini'], answer: 1, exp: 'III. Newtonov zakon. Razlikuju se akceleracije, ne sile.' },
    { q: 'Tijelo od 3 kg ubrza s 2 na 6 m/s. Impuls sile iznosi:', opts: ['4 N·s', '18 N·s', '24 N·s', '12 N·s'], answer: 3, exp: 'Δp = 3 · 4 = 12 kg·m/s = 12 N·s.' },
  ],

  ultraSummary: [
    'p = mv, FΔt = Δp',
    'Σp prije = Σp poslije, s predznacima',
    'Spoje se: jedna zajednička brzina, energija se gubi',
    'Odbijanje: iznosi brzina se zbrajaju u Δp',
  ],

  connections: [
    { topic: 'Rad i energija', why: 'nakon sudara slijedi podizanje ili zaustavljanje' },
    { topic: 'Nuklearne reakcije', why: 'količina gibanja čuva se i u raspadima' },
  ],
}

const radIEnergija = {
  slug: 'rad-energija-snaga',
  title: 'Rad, energija i snaga',
  subtitle: 'Zakon očuvanja energije, trenje i korisnost',
  duration: '25 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 5,
  catalogOutcomes: ['FIZ SŠ D.1.5.'],

  mustKnow: [
    'Rad: W = Fs cos α. Okomita sila ne obavlja rad, sila suprotna gibanju obavlja negativan',
    'Rad ukupne sile jednak je promjeni kinetičke energije',
    'Eₖ = ½mv², E_gp = mgh, E_ep = ½kx²',
    'Bez trenja i otpora: Eₖ + Eₚ = stalno',
    'S trenjem: početna energija = konačna energija + Fₜᵣ · s',
    'Snaga P = W/t, korisnost η = dobiveno / uloženo',
  ],

  quickConcept:
    'Energija je račun na kojem se ništa ne gubi, samo se prebacuje. Na vrhu brda imaš potencijalnu, dolje kinetičku, a ako ima trenja, dio je otišao u toplinu. Ne zanima te što se događalo između, samo početno i konačno stanje.',

  theory: [
    {
      heading: 'Kad odabrati energiju umjesto Newtona',
      content:
        'Ako se u zadatku pojavljuju visina, brzina, put ili opruga, a vrijeme se ne spominje, energija je gotovo uvijek kraći put. Ako se traži vrijeme ili sila u određenom trenutku, idi preko Newtonovih zakona.',
      table: {
        headers: ['Stanje', 'Energija'],
        rows: [
          ['tijelo se giba', '½mv²'],
          ['tijelo je na visini h', 'mgh'],
          ['opruga je rastegnuta ili stisnuta za x', '½kx²'],
          ['klizanje uz trenje na putu s', 'izgubljeno μFₚs'],
        ],
      },
    },
    {
      heading: 'Kako kut utječe na rad',
      content:
        'Prvo izaberi smjer pomaka. Projekcija sile na taj smjer određuje iznos i predznak rada. Rad je pozitivan za šiljasti, nula za pravi, a negativan za tupi kut između sile i pomaka.',
      figure: figProjekcijaRada,
    },
    {
      heading: 'Rad na kosini i snaga',
      content:
        'Bez trenja je rad potreban za podizanje tereta na visinu h uvijek mgh, bilo ravno uvis ili uz kosinu. Kosina smanjuje silu, ali produljuje put. Snaga je P = Fv cos α, gdje je α kut između sile i brzine.',
      table: null,
    },
  ],

  maturaPattern:
    'Najčešća tema mehanike. U sedam ispita: 10 zadataka, od toga 4 otvorena. Tipovi: kosina pa vodoravna podloga do zaustavljanja, gubitak dijela energije na otpor zraka, zabijanje čavla, rad pod kutom, usporedba podizanja uvis i uz kosinu.',

  taskPatterns: [
    { pattern: 'Spust niz kosinu pa zaustavljanje na ravnom', howToSolve: 'mgh = μmg cos α · s₁ + μmg · s₂, gdje je s₁ = h / sin α. Masa se pokrati.' },
    { pattern: 'Sila otpora na zadanom putu (čavao, kočenje)', howToSolve: 'Sva kinetička energija ode na rad otpora: ½mv² = F · s.' },
    { pattern: 'Izgubi se x % energije', howToSolve: 'Konačna energija = (1 − x) · početna. Postotak se odnosi na početnu energiju.' },
  ],

  shortcuts: [
    '🎢 Bez trenja: v = √(2gh), bez obzira na oblik puta i masu',
    '📐 cos 90° = 0: teža ne obavlja rad pri vodoravnom gibanju, a centripetalna sila nikad',
    '🚗 Dvostruka brzina = četverostruka kinetička energija',
  ],

  formulas: [
    { label: 'Rad', formula: 'W = Fs cos α,  W = ΔE', desc: 'U knjižici formula. α je kut između sile i pomaka.' },
    { label: 'Kinetička energija', formula: 'Eₖ = ½mv²', desc: 'U knjižici.' },
    { label: 'Potencijalna energija', formula: 'ΔE_gp = mgΔh,  E_ep = ½kx²', desc: 'U knjižici.' },
    { label: 'Snaga i korisnost', formula: 'P = W/t,  η = W_d/W_u', desc: 'U knjižici.' },
    { label: 'Očuvanje energije s trenjem', formula: 'E₁ = E₂ + Fₜᵣs', desc: 'Nije u knjižici.' },
  ],

  tasks: [
    {
      q: 'Saonice se spuste niz zaleđenu padinu visoku 5 m bez trenja, a zatim klize po vodoravnoj podlozi s faktorom trenja 0,1. Koliki put prijeđu na ravnom?',
      steps: ['mgh = μmg · s', 's = h / μ = 5 / 0,1', 'Usput: brzina u podnožju je √(2 · 10 · 5) = 10 m/s'],
      answer: 's = 50 m',
    },
    {
      q: 'Dizalica podigne teret od 500 kg na visinu 12 m za 20 s. Kolika je korisna snaga, a kolika uložena ako je korisnost 75 %?',
      steps: ['W = mgh = 500 · 10 · 12 = 60 000 J', 'P_d = 60 000 / 20 = 3000 W', 'P_u = P_d / η = 3000 / 0,75'],
      answer: 'korisna 3 kW, uložena 4 kW',
    },
    {
      q: 'Opruga konstante 200 N/m stisnuta je 10 cm i izbaci kuglicu od 50 g. Kolika je brzina kuglice?',
      steps: ['½kx² = ½ · 200 · 0,01 = 1 J', '½mv² = 1 J', 'v = √(2 / 0,05) = √40'],
      answer: 'v = 6,3 m/s',
    },
  ],

  mistakes: [
    '❌ x u cm u izrazu ½kx²: pogreška od 10 000 puta',
    '❌ Za put po kosini uvrštena visina: s = h / sin α',
    '❌ Korisnost veća od 1: uloženo i dobiveno su zamijenjeni',
  ],

  quiz: [
    { q: 'Torbu nosiš vodoravno stalnom brzinom. Rad sile kojom je držiš prema gore je:', opts: ['mgs', '−mgs', 'mgs/2', '0'], answer: 3, exp: 'Sila je okomita na pomak.' },
    { q: 'Tijelo ima 100 J kinetičke energije i zaustavi se na 4 m. Sila trenja je:', opts: ['25 N', '400 N', '50 N', '12,5 N'], answer: 0, exp: 'F = E/s = 100/4 = 25 N.' },
    { q: 'Loptica slobodno pada. Na polovini visine njezina je kinetička energija:', opts: ['četvrtina ukupne', 'polovina ukupne', 'jednaka ukupnoj', 'nula'], answer: 1, exp: 'Potencijalna je pala na polovinu, a razlika je postala kinetička.' },
    { q: 'Motor snage 2 kW radi 30 s. Obavi rad od:', opts: ['60 J', '67 J', '60 kJ', '15 kJ'], answer: 2, exp: 'W = Pt = 2000 · 30 = 60 000 J.' },
  ],

  ultraSummary: [
    'Nema vremena u zadatku: probaj energiju',
    'E početna = E konačna + gubitak na trenje',
    'Bez trenja: v = √(2gh)',
    'W = Fs cos α; okomita sila ne radi',
    'η = dobiveno / uloženo ≤ 1',
  ],

  connections: [
    { topic: 'Količina gibanja', why: 'sudar + energija najčešća je kombinacija za 4 boda' },
    { topic: 'Harmonijsko titranje', why: 'izmjena kinetičke i elastične energije' },
    { topic: 'I. zakon termodinamike', why: 'isti zakon očuvanja, proširen toplinom' },
  ],
}

const kruznoGibanje = {
  slug: 'kruzno-gibanje',
  title: 'Jednoliko kružno gibanje',
  subtitle: 'Period, obodna brzina i centripetalna sila',
  duration: '15 min',
  difficulty: 'srednje',
  maturaRelevance: 'visoka',
  order: 6,
  catalogOutcomes: ['FIZ SŠ C.1.6.'],

  mustKnow: [
    'Period T je vrijeme jednog kruga, frekvencija f = 1/T',
    'Obodna brzina: v = 2πr/T, smjer tangente na kružnicu',
    'Iznos brzine je stalan, ali se smjer mijenja, pa postoji akceleracija prema središtu',
    'a_cp = v²/r, F_cp = mv²/r',
    'Centripetalna sila nije nova sila: to je trenje, napetost niti, gravitacija ili magnetska sila',
  ],

  quickConcept:
    'Kad nit s kamenom pukne, kamen ne odleti od središta, nego ravno po tangenti. Dakle, nit ga je cijelo vrijeme vukla prema unutra. Bez sile prema središtu nema kružnog gibanja.',

  theory: [
    {
      heading: 'Koja sila je centripetalna',
      content: 'Prvo odgovori što tijelo drži na kružnici, a zatim tu silu izjednači s mv²/r.',
      figure: figKruznaBrzina,
      table: {
        headers: ['Primjer', 'Uloga centripetalne sile', 'Izraz'],
        rows: [
          ['auto u zavoju', 'trenje', 'μmg = mv²/r'],
          ['satelit', 'gravitacija', 'GmM/r² = mv²/r'],
          ['čestica u magnetskom polju', 'Lorentzova sila', 'qvB = mv²/r'],
          ['osoba uz zid vrtećeg cilindra', 'sila zida', 'Fₚ = mv²/r, a trenje drži težinu'],
        ],
      },
    },
    {
      heading: 'Točke na istoj ploči',
      content:
        'Sve točke krute ploče imaju isti period i frekvenciju, ali veću obodnu brzinu što su dalje od osi (v ~ r). Kad je period zadan, akceleracija je a = 4π²r/T² i raste s r; kad je zadana brzina, a = v²/r i pada s r.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 3 zadatka, od toga 2 otvorena, no isti izraz treba i za satelite te čestice u magnetskom polju. Primjer najtežeg tipa: osoba u vrtećem cilindru kojemu propadne pod, traži se faktor trenja (4 boda).',

  taskPatterns: [
    { pattern: 'Broj okretaja u zadanom vremenu', howToSolve: 'T = t/N ili f = N/t, zatim v = 2πr/T.' },
    { pattern: 'Najveća brzina u zavoju', howToSolve: 'Trenje je jedina sila prema središtu: μmg = mv²/r → v = √(μgr).' },
  ],

  shortcuts: [
    '🎡 Okretaji u minuti podijeljeni sa 60 = frekvencija u Hz',
    '🎯 Brzina po tangenti, akceleracija i sila prema središtu, uvijek pod 90°',
  ],

  formulas: [
    { label: 'Centripetalna akceleracija', formula: 'a_cp = v²/r', desc: 'U knjižici formula.' },
    { label: 'Frekvencija', formula: 'f = 1/T', desc: 'U knjižici.' },
    { label: 'Obodna brzina', formula: 'v = 2πr/T = 2πrf', desc: 'Nije u knjižici, opseg kroz period.' },
    { label: 'Centripetalna sila', formula: 'F_cp = mv²/r', desc: 'Nije u knjižici, slijedi iz F = ma.' },
  ],

  tasks: [
    {
      q: 'Točka na rubu kotača polumjera 0,5 m napravi 120 okretaja u minuti. Kolika je obodna brzina i centripetalna akceleracija?',
      steps: ['f = 120 / 60 = 2 Hz', 'v = 2π · 0,5 · 2 = 6,28 m/s', 'a = v²/r = 39,5 / 0,5'],
      answer: 'v = 6,3 m/s, a = 79 m/s²',
    },
    {
      q: 'Kojom najvećom brzinom auto može proći zavoj polumjera 50 m ako je faktor trenja 0,5?',
      steps: ['μmg = mv²/r', 'v = √(μgr) = √(0,5 · 10 · 50) = √250'],
      answer: 'v = 15,8 m/s, oko 57 km/h',
    },
  ],

  mistakes: [
    '❌ Crtanje „centrifugalne” sile prema van u sustavu Zemlje: ukupna sila je prema središtu',
    '❌ „Brzina je stalna pa nema akceleracije”: stalan je samo iznos',
    '❌ Uvrštavanje promjera umjesto polumjera',
  ],

  quiz: [
    { q: 'Nit s kuglicom koja kruži pukne. Kuglica nastavi:', opts: ['prema središtu', 'od središta', 'po tangenti', 'po kružnici'], answer: 2, exp: 'Bez sile nastavlja u smjeru brzine.' },
    { q: 'Obodna brzina udvostruči se uz isti polumjer. Centripetalna sila:', opts: ['četverostruko je veća', 'dvostruko je veća', 'ostaje ista', 'dvostruko je manja'], answer: 0, exp: 'F ~ v².' },
    { q: 'Dva novčića leže na vrtećoj ploči, na 3 cm i 9 cm od osi. Obodna brzina vanjskog je:', opts: ['jednaka', 'trostruko veća', 'trostruko manja', 'devet puta veća'], answer: 1, exp: 'Isti period, v ~ r.' },
    { q: 'Rad centripetalne sile u jednom krugu je:', opts: ['F · 2πr', 'F · r', '½mv²', '0'], answer: 3, exp: 'Sila je uvijek okomita na brzinu.' },
  ],

  ultraSummary: [
    'v = 2πr/T, f = 1/T',
    'a = v²/r prema središtu',
    'Pitaj: koja stvarna sila drži tijelo na kružnici?',
    'Izjednači je s mv²/r',
  ],

  connections: [
    { topic: 'Gravitacija i sateliti', why: 'gravitacija je centripetalna sila' },
    { topic: 'Lorentzova sila', why: 'polumjer putanje čestice dobije se istim izjednačavanjem' },
  ],
}

const gravitacija = {
  slug: 'gravitacija-i-sateliti',
  title: 'Gravitacija i sateliti',
  subtitle: 'Newtonov zakon gravitacije i gibanje nebeskih tijela',
  duration: '15 min',
  difficulty: 'srednje',
  maturaRelevance: 'visoka',
  order: 7,
  catalogOutcomes: ['FIZ SŠ C.1.7.'],

  mustKnow: [
    'F = Gm₁m₂/r², r je udaljenost središta tijela',
    'Dvostruka udaljenost: sila četiri puta manja',
    'Satelit na visini h kruži na r = R + h',
    'Obodna brzina satelita: v = √(GM/r), ne ovisi o masi satelita',
    'Bestežinsko stanje nije izostanak gravitacije: satelit i astronaut zajedno slobodno padaju',
  ],

  quickConcept:
    'Satelit stalno pada prema Zemlji, ali se pritom giba tako brzo ustranu da ju promašuje. Gravitacija mu ne mijenja iznos brzine, nego samo zakreće smjer. Što je bliže, to je gravitacija jača i mora biti brži.',

  theory: [
    {
      heading: 'Izvod za brzinu i period',
      content:
        'Gravitacija ima ulogu centripetalne sile: GmM/r² = mv²/r, pa je v = √(GM/r). Uvrstimo v = 2πr/T i dobijemo T² = 4π²r³/(GM), odnosno masu središnjeg tijela M = 4π²r³/(GT²). To je III. Keplerov zakon: T²/r³ jednako je za sve satelite istog tijela.',
      table: null,
    },
    {
      heading: 'Kako veličine ovise o r',
      content: 'Dalji satelit je sporiji i treba mu više vremena.',
      table: {
        headers: ['Veličina', 'Ovisnost o r', 'r četiri puta veći'],
        rows: [
          ['sila', '1/r²', '16 puta manja'],
          ['ubrzanje g', 'g = GM/r²', '16 puta manje'],
          ['obodna brzina', '1/√r', '2 puta manja'],
          ['period', '√r³', '8 puta veći'],
        ],
      },
    },
  ],

  maturaPattern:
    'U sedam ispita: 6 zadataka, svi zatvoreni, u 6 od 7 ispita. Pita se smjer ukupne sile na satelit, omjer sila pri promjeni mase i udaljenosti, izraz za masu planeta iz perioda i značenje bestežinskog stanja.',

  taskPatterns: [
    { pattern: 'Omjer gravitacijskih sila', howToSolve: 'Za svaki slučaj izračunaj m/r² u jedinicama iz zadatka i usporedi.' },
    { pattern: 'Masa planeta iz perioda i polumjera putanje mjeseca', howToSolve: 'GmM/r² = m · 4π²r/T² → M = 4π²r³/(GT²). Masa mjeseca se pokrati.' },
  ],

  shortcuts: [
    '🛰 Bliže = brže i kraći period',
    '🌍 Na visini jednakoj polumjeru Zemlje g je četiri puta manji',
  ],

  formulas: [
    { label: 'Zakon gravitacije', formula: 'F_G = G m₁m₂/r²', desc: 'U knjižici formula. G, masa i polumjer Zemlje su među konstantama.' },
    { label: 'Brzina satelita', formula: 'v = √(GM/r)', desc: 'Nije u knjižici, izvodi se iz F_G = mv²/r.' },
    { label: 'Ubrzanje slobodnog pada', formula: 'g = GM/r²', desc: 'Nije u knjižici.' },
    { label: 'Masa iz perioda', formula: 'M = 4π²r³/(GT²)', desc: 'Nije u knjižici.' },
  ],

  tasks: [
    {
      q: 'Satelit kruži 630 km iznad površine Zemlje. Kolika je njegova obodna brzina i period?',
      steps: ['r = 6370 + 630 = 7000 km = 7 · 10⁶ m', 'v = √(6,67 · 10⁻¹¹ · 6 · 10²⁴ / 7 · 10⁶)', 'v = 7,56 · 10³ m/s', 'T = 2πr/v = 5,8 · 10³ s'],
      answer: 'v ≈ 7,6 km/s, T ≈ 97 min',
    },
    {
      q: 'Koliko je ubrzanje slobodnog pada na visini jednakoj polumjeru Zemlje, ako je na površini 10 m/s²?',
      steps: ['r = 2R', 'g ~ 1/r² → g′ = g / 4'],
      answer: 'g′ = 2,5 m/s²',
    },
  ],

  mistakes: [
    '❌ Uvrštena visina h umjesto R + h',
    '❌ Polumjer Zemlje ostavljen u km (u knjižici je 6 370 km)',
    '❌ „U svemirskoj postaji nema gravitacije”: na 400 km iznosi oko 90 % one na tlu',
  ],

  quiz: [
    { q: 'Masa jednog tijela se udvostruči, a razmak se udvostruči. Sila je:', opts: ['ista', 'dvostruko veća', 'četiri puta manja', 'dvostruko manja'], answer: 3, exp: '2/4 = 1/2.' },
    { q: 'Ukupna sila na satelit u kružnoj putanji:', opts: ['usmjerena je prema središtu Zemlje', 'jednaka je nuli', 'usmjerena je u smjeru brzine', 'usmjerena je od Zemlje'], answer: 0, exp: 'Djeluje samo gravitacija, prema središtu.' },
    { q: 'Od dvaju satelita brže se giba:', opts: ['teži', 'lakši', 'onaj bliže Zemlji', 'onaj dalje od Zemlje'], answer: 2, exp: 'v = √(GM/r).' },
    { q: 'Astronaut u postaji lebdi jer:', opts: ['nema gravitacije', 'on i postaja jednako padaju prema Zemlji', 'nema zraka', 'djeluje centrifugalna sila Mjeseca'], answer: 1, exp: 'Imaju istu akceleraciju pa nema pritiska na pod.' },
  ],

  ultraSummary: [
    'F ~ m₁m₂/r², r od središta do središta',
    'r = R + h',
    'v = √(GM/r), masa satelita nije važna',
    'M = 4π²r³/(GT²)',
  ],

  connections: [
    { topic: 'Kružno gibanje', why: 'centripetalna sila je polazište izvoda' },
    { topic: 'Coulombov zakon', why: 'isti oblik zakona, 1/r²' },
    { topic: 'Svemir', why: 'gravitacija oblikuje zvijezde i galaksije' },
  ],
}

const statikaFluida = {
  slug: 'statika-fluida',
  title: 'Statika fluida',
  subtitle: 'Tlak, hidraulika i uzgon',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 8,
  catalogOutcomes: ['FIZ SŠ B.2.1.'],

  mustKnow: [
    'Tlak: p = F/S, jedinica paskal (Pa = N/m²)',
    'Hidrostatski tlak p = ρgh ovisi o dubini i gustoći, ne o obliku posude ni količini tekućine',
    'Ukupni tlak na dubini h: atmosferski + ρgh',
    'Na istoj razini iste povezane tekućine tlak je jednak',
    'Uzgon F_u = ρ_tekućine · g · V_uronjeno, djeluje prema gore',
    'Lebdi ili pluta: F_u = mg. Tone: F_u < mg',
  ],

  quickConcept:
    'Uzgon nastaje jer je tlak na donju stranu tijela veći nego na gornju. Tekućina „ne zna” od čega je tijelo, samo koliko je mjesta zauzelo. Zato olovna i drvena kugla istog obujma, potpuno uronjene, imaju jednak uzgon.',

  theory: [
    {
      heading: 'Tlak u tekućini',
      content:
        'Dubina se mjeri od slobodne površine prema dolje. Ako je zadana visina iznad dna, dubina je visina stupca minus ta visina. Kod U-cijevi usporedi tlak na razini granice dviju tekućina: ρ₁h₁ = ρ₂h₂. Hidraulički uređaj prenosi isti tlak: F₁/S₁ = F₂/S₂.',
      table: null,
    },
    {
      heading: 'Pliva, lebdi ili tone',
      content: 'Dok tijelo potpuno uronjeno držiš rukom ili niti, dodaj i tu silu u ravnotežu.',
      figure: figUzgonTlak,
      table: {
        headers: ['Stanje', 'Uvjet za gustoće', 'Ravnoteža sila'],
        rows: [
          ['pluta', 'ρ_tijela < ρ_tek', 'ρ_tek g V_ur = mg'],
          ['lebdi', 'ρ_tijela = ρ_tek', 'ρ_tek g V = mg'],
          ['tone, visi na niti', 'ρ_tijela > ρ_tek', 'N + F_u = mg'],
          ['lakše tijelo držano pod vodom', 'ρ_tijela < ρ_tek', 'F_u = mg + F'],
        ],
      },
    },
  ],

  maturaPattern:
    'U sedam ispita: 7 zadataka (po jedan u svakom), od toga 2 otvorena od 3 boda: sila na čep u trupu broda i gustoća tekućine iz očitanja dinamometra i menzure. Zatvoreni: usporedba tlakova u U-cijevi, ronilac u stisnutoj boci, sila kojom se lopta drži pod vodom.',

  taskPatterns: [
    { pattern: 'Sila na čep, vrata ili prozor pod vodom', howToSolve: 'F = p · S = ρghS. Atmosferski tlak uzmi u obzir samo ako s druge strane nije zrak.' },
    { pattern: 'Tijelo na dinamometru u zraku i u tekućini', howToSolve: 'Razlika očitanja je uzgon. Iz F_u = ρgV dobiješ V ili ρ tekućine.' },
    { pattern: 'Koliki dio tijela viri iz tekućine', howToSolve: 'V_ur/V = ρ_tijela/ρ_tekućine.' },
  ],

  shortcuts: [
    '🌊 Svakih 10 m vode dodaje približno 1 atmosferu (10⁵ Pa)',
    '🧊 Led gustoće 900 kg/m³ u vodi: 90 % je uronjeno',
  ],

  formulas: [
    { label: 'Tlak', formula: 'p = F/S', desc: 'U knjižici formula.' },
    { label: 'Hidrostatski tlak', formula: 'p = ρgh', desc: 'U knjižici. h je dubina.' },
    { label: 'Uzgon', formula: 'F_u = ρgV', desc: 'U knjižici. ρ je gustoća tekućine, V uronjeni obujam.' },
    { label: 'Hidraulika', formula: 'F₁/S₁ = F₂/S₂', desc: 'Nije u knjižici, slijedi iz jednakosti tlakova.' },
  ],

  tasks: [
    {
      q: 'Koliki je ukupni tlak na dubini 15 m u jezeru? Atmosferski tlak je 101 kPa.',
      steps: ['p_h = 1000 · 10 · 15 = 150 000 Pa', 'p = 101 kPa + 150 kPa'],
      answer: 'p = 251 kPa',
    },
    {
      q: 'Aluminijsko tijelo obujma 2 dm³ i gustoće 2700 kg/m³ visi na niti potpuno uronjeno u vodu. Kolika je napetost niti?',
      steps: ['mg = 2700 · 0,002 · 10 = 54 N', 'F_u = 1000 · 10 · 0,002 = 20 N', 'N = mg − F_u'],
      answer: 'N = 34 N',
    },
    {
      q: 'Na manji klip hidrauličke preše površine 5 cm² djeluje sila 100 N. Kolika sila djeluje na veći klip od 200 cm²?',
      steps: ['F₂ = F₁ · S₂/S₁', 'F₂ = 100 · 200 / 5'],
      answer: 'F₂ = 4000 N',
    },
  ],

  mistakes: [
    '❌ U uzgon uvrštena gustoća tijela umjesto gustoće tekućine',
    '❌ Kod plutanja uvršten cijeli obujam, a ne uronjeni dio',
    '❌ Visina iznad dna umjesto dubine ispod površine',
  ],

  quiz: [
    { q: 'Dvije kugle jednakog obujma, željezna i aluminijska, potpuno su uronjene u vodu. Uzgon je:', opts: ['veći na željeznu', 'jednak', 'veći na aluminijsku', 'nula na željeznu'], answer: 1, exp: 'Ovisi samo o obujmu i gustoći tekućine.' },
    { q: 'Drvo gustoće 600 kg/m³ pluta u vodi. Uronjeno je:', opts: ['60 %', '40 %', '50 %', '100 %'], answer: 0, exp: '600/1000 = 0,6.' },
    { q: 'Spremnik visok 5 m pun je vode. Hidrostatski tlak 2 m iznad dna je:', opts: ['20 kPa', '50 kPa', '70 kPa', '30 kPa'], answer: 3, exp: 'Dubina je 3 m: 1000 · 10 · 3 = 30 kPa.' },
    { q: 'Loptu lakšu od vode držiš uronjenu. Sila ruke je:', opts: ['mg prema dolje', 'F_u prema gore', 'F_u − mg prema dolje', 'F_u + mg prema dolje'], answer: 2, exp: 'Ravnoteža: F + mg = F_u.' },
  ],

  ultraSummary: [
    'p = ρgh, h od površine prema dolje',
    'Ista razina iste tekućine: isti tlak',
    'F_u = ρ_tek g V_ur',
    'Pluta: uronjeni udio = omjer gustoća',
    'Razlika očitanja dinamometra = uzgon',
  ],

  connections: [
    { topic: 'Newtonovi zakoni', why: 'uzgon je dio dijagrama sila' },
    { topic: 'Plinski zakoni', why: 'mjehurić koji izranja: tlak pada, obujam raste' },
  ],
}

const dinamikaFluida = {
  slug: 'dinamika-fluida',
  title: 'Dinamika fluida',
  subtitle: 'Protok, jednadžba kontinuiteta i Bernoullijeva jednadžba',
  duration: '18 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 9,
  catalogOutcomes: ['FIZ SŠ C.2.2.'],

  mustKnow: [
    'Protok q = Sv = V/t, jedinica m³/s',
    'Kontinuitet: S₁v₁ = S₂v₂, u užem dijelu tekućina je brža',
    'Dinamički tlak: ½ρv²',
    'Bernoulli za vodoravnu cijev: statički + dinamički tlak = stalno',
    'U suženju: brzina veća, dinamički tlak veći, statički tlak manji',
    'Promjer dvostruko manji → presjek četiri puta manji → brzina četiri puta veća',
  ],

  quickConcept:
    'Kad palcem suziš crijevo, voda izlazi brže jer ista količina mora proći kroz manji otvor. Da bi ubrzala, nešto ju mora gurnuti: tlak ispred suženja veći je nego u njemu. Zato je ondje gdje je fluid brz, statički tlak malen.',

  theory: [
    {
      heading: 'Kontinuitet i Bernoulli zajedno',
      content:
        'Najprije iz kontinuiteta nađi brzinu u drugom dijelu cijevi, a zatim iz p₁ + ½ρv₁² = p₂ + ½ρv₂² razliku statičkih tlakova: p₁ − p₂ = ½ρ(v₂² − v₁²). Izrazi vrijede za idealni fluid u vodoravnoj cijevi.',
      table: {
        headers: ['U užem dijelu', 'Promjena'],
        rows: [
          ['protok', 'jednak'],
          ['brzina', 'veća'],
          ['dinamički tlak', 'veći'],
          ['statički tlak', 'manji'],
        ],
      },
    },
    {
      heading: 'Promjer, polumjer i presjek',
      content:
        'Presjek je S = πr² = πd²/4. U omjeru se π pokrati pa vrijedi v₂/v₁ = (d₁/d₂)². Kad se cijev grana u dvije jednake, zbroji presjeke: S₁v₁ = 2S₂v₂.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 7 zadataka (po jedan u svakom), od toga 3 otvorena. Zatvoreni pitaju što se događa s tlakom u suženju ili omjer dinamičkih tlakova. Otvoreni nose 3 ili 4 boda: protok i dinamički tlak ili gustoća iz razlike statičkih tlakova. Jedan je takav primjer i u samom ispitnom katalogu.',

  taskPatterns: [
    { pattern: 'Dinamički tlak iz protoka', howToSolve: 'v = q/S, zatim p = ½ρv². Dva izraza i rezultat = 3 boda.' },
    { pattern: 'Omjer dinamičkih tlakova', howToSolve: 'p₂/p₁ = (v₂/v₁)²: trostruka brzina znači deveterostruki tlak.' },
  ],

  shortcuts: [
    '🚿 Usko = brzo = nizak statički tlak',
    '⭕ Omjer promjera uvijek kvadriraj',
  ],

  formulas: [
    { label: 'Jednadžba kontinuiteta', formula: 'S₁v₁ = S₂v₂', desc: 'U knjižici formula.' },
    { label: 'Bernoullijeva jednadžba', formula: 'p₁ + ½ρv₁² = p₂ + ½ρv₂²', desc: 'U knjižici, za vodoravnu cijev.' },
    { label: 'Protok', formula: 'q = Sv = V/t', desc: 'Nije u knjižici.' },
    { label: 'Dinamički tlak', formula: 'p_din = ½ρv²', desc: 'Dio Bernoullijeve jednadžbe.' },
  ],

  tasks: [
    {
      q: 'Voda teče vodoravnom cijevi promjera 4 cm brzinom 1,5 m/s i ulazi u suženje promjera 2 cm. Kolika je brzina u suženju i razlika statičkih tlakova?',
      steps: ['v₂ = v₁(d₁/d₂)² = 1,5 · 4 = 6 m/s', 'p₁ − p₂ = ½ · 1000 · (6² − 1,5²)', '= 500 · 33,75'],
      answer: 'v₂ = 6 m/s, Δp = 16 875 Pa ≈ 16,9 kPa',
    },
    {
      q: 'Kroz cijev presjeka 30 cm² svake sekunde prođe 6 L vode. Koliki je dinamički tlak?',
      steps: ['q = 6 · 10⁻³ m³/s, S = 3 · 10⁻³ m²', 'v = q/S = 2 m/s', 'p = ½ · 1000 · 2²'],
      answer: 'p = 2000 Pa = 2 kPa',
    },
  ],

  mistakes: [
    '❌ „Uže, pa je tlak veći”: veći je dinamički, a statički je manji',
    '❌ Omjer promjera bez kvadrata',
    '❌ Protok u L/s ili L/min uvršten bez pretvorbe',
  ],

  quiz: [
    { q: 'Presjek cijevi smanji se tri puta. Brzina fluida:', opts: ['smanji se tri puta', 'poveća se tri puta', 'poveća se devet puta', 'ostane ista'], answer: 1, exp: 'Sv = stalno.' },
    { q: 'Promjer cijevi smanji se tri puta. Brzina fluida:', opts: ['poveća se tri puta', 'poveća se šest puta', 'smanji se devet puta', 'poveća se devet puta'], answer: 3, exp: 'S ~ d².' },
    { q: 'U suženju vodoravne cijevi statički tlak je:', opts: ['manji', 'veći', 'isti', 'nula'], answer: 0, exp: 'Zbroj statičkog i dinamičkog tlaka je stalan.' },
    { q: 'Brzina 4 m/s, voda. Dinamički tlak je:', opts: ['2 kPa', '4 kPa', '8 kPa', '16 kPa'], answer: 2, exp: '½ · 1000 · 16 = 8000 Pa.' },
  ],

  ultraSummary: [
    'q = Sv, S₁v₁ = S₂v₂',
    'S ~ d² → omjer promjera kvadriraj',
    'p + ½ρv² = stalno',
    'Usko: brže i niži statički tlak',
  ],

  connections: [
    { topic: 'Statika fluida', why: 'statički tlak iz ρgh i p = F/S' },
    { topic: 'Rad i energija', why: 'Bernoulli je očuvanje energije po jedinici obujma' },
  ],
}

export const module02Mehanika = {
  slug: 'mehanika',
  title: 'Mehanika',
  subtitle: 'Gibanje, sile, energija, gravitacija i fluidi. Nosi 25 % ispita.',
  icon: '⚙️',
  color: '#60a5fa',
  colorDim: 'rgba(96,165,250,.08)',
  order: 2,
  chapters: [
    pravocrtnoGibanje,
    newtonoviZakoni,
    hitci,
    kolicinaGibanja,
    radIEnergija,
    kruznoGibanje,
    gravitacija,
    statikaFluida,
    dinamikaFluida,
  ],
}
