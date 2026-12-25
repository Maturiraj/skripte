/**
 * Fizika, modul 03: Termodinamika (15 % ispita).
 * Ishodi prema NCVVO ispitnom katalogu za 2026./2027., tablica 5. Zadatci su vlastiti.
 */
import { figPV } from '../figures.js'

const cesticnaGrada = {
  slug: 'cesticna-grada-i-sirenje',
  title: 'Čestična građa tvari i toplinsko širenje',
  subtitle: 'Agregacijska stanja, difuzija, Brownovo gibanje i rastezanje tijela',
  duration: '15 min',
  difficulty: 'lako',
  maturaRelevance: 'ključna',
  order: 1,
  catalogOutcomes: ['FIZ SŠ C.2.3.'],

  mustKnow: [
    'Sve tvari građene su od čestica koje se neprestano gibaju, a između njih je prazan prostor',
    'Viša temperatura znači veću srednju kinetičku energiju čestica',
    'Difuzija: spontano miješanje tvari zbog gibanja čestica, brža pri višoj temperaturi',
    'Brownovo gibanje: nasumično gibanje vidljivog zrnca zbog sudara s nevidljivim molekulama',
    'Linearno širenje: l = l₀(1 + αΔt); obujamno: V = V₀(1 + βΔt), za čvrsta tijela β ≈ 3α',
    'Rupa u ploči ili prstenu širi se kao da je ispunjena istim materijalom',
  ],

  quickConcept:
    'Pri zagrijavanju se čestice ne povećavaju, nego jače titraju i trebaju više mjesta. Zato se cijelo tijelo rasteže u svim smjerovima, uključujući i otvore u njemu. Zagrijani prsten ima veću rupu, a ne manju.',

  theory: [
    {
      heading: 'Tri agregacijska stanja',
      content: 'Razlikuju se po razmaku čestica i jačini privlačenja među njima.',
      table: {
        headers: ['Stanje', 'Gibanje čestica', 'Oblik', 'Obujam'],
        rows: [
          ['čvrsto', 'titraju oko stalnih položaja', 'stalan', 'stalan'],
          ['tekuće', 'klize jedna pokraj druge', 'prema posudi', 'stalan'],
          ['plinovito', 'gibaju se slobodno i sudaraju', 'ispunjava posudu', 'promjenljiv'],
        ],
      },
    },
    {
      heading: 'Anomalija vode',
      content:
        'Voda je najgušća pri 4 °C. Pri smrzavanju se širi, pa led pluta, a zatvorena cijev puna vode zimi može puknuti. To je iznimka od pravila da se tvari hlađenjem stežu.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 7 zadataka, po jedan u svakom i svi zatvoreni. To je siguran bod: kuglica i prsten, pucanje cijevi, izraz za produljenje šipke, Brownovo gibanje ili izjava o čestičnoj građi.',

  taskPatterns: [
    { pattern: 'Kuglica ne prolazi kroz prsten od istog materijala', howToSolve: 'Rupa se širi kao i kuglica. Pomaže zagrijati prsten ili ohladiti kuglicu. Zagrijavanje obaju jednako ne pomaže.' },
    { pattern: 'Produljenje šipke ili tračnice', howToSolve: 'Δl = l₀αΔt. Δt u °C jednak je onomu u K, pretvorba nije potrebna.' },
  ],

  shortcuts: [
    '⭕ Rupa se ponaša kao materijal: zagrijana je veća',
    '🌸 Brown: vidimo zrnce, ne molekule. Molekule su uzrok gibanja.',
  ],

  formulas: [
    { label: 'Linearno širenje', formula: 'l = l₀(1 + αΔt)', desc: 'U knjižici formula.' },
    { label: 'Produljenje', formula: 'Δl = l₀αΔt', desc: 'Slijedi iz izraza u knjižici.' },
    { label: 'Obujamno širenje', formula: 'V = V₀(1 + βΔt),  β ≈ 3α', desc: 'Nije u knjižici.' },
  ],

  tasks: [
    {
      q: 'Čelična tračnica duga je 25 m pri 0 °C. Za koliko se produlji pri 40 °C? α = 1,2 · 10⁻⁵ K⁻¹',
      steps: ['Δl = l₀αΔt', 'Δl = 25 · 1,2 · 10⁻⁵ · 40'],
      answer: 'Δl = 0,012 m = 12 mm',
    },
    {
      q: 'U cisterni je 60 L alkohola pri 10 °C. Za koliko mu se poveća obujam pri 30 °C? β = 1,1 · 10⁻³ K⁻¹',
      steps: ['ΔV = V₀βΔt', 'ΔV = 60 · 1,1 · 10⁻³ · 20'],
      answer: 'ΔV = 1,32 L',
    },
  ],

  mistakes: [
    '❌ „Zagrijani prsten steže se prema unutra”: i unutarnji i vanjski promjer rastu',
    '❌ „Čestice čvrstog tijela miruju”: titraju pri svakoj temperaturi',
    '❌ Zamjena α i β: za obujam tekućine treba β',
  ],

  quiz: [
    { q: 'Šipka je malo predebela za otvor prstena od istog metala. Pomoći će:', opts: ['zagrijati šipku', 'ohladiti prsten', 'zagrijati prsten', 'jednako zagrijati oboje'], answer: 2, exp: 'Otvor prstena se širi zagrijavanjem.' },
    { q: 'Zrnce peludi u vodi giba se nasumično jer:', opts: ['u njega udaraju molekule vode', 'živo je', 'privlači ga posuda', 'voda struji'], answer: 0, exp: 'Udarci sa svih strana nisu izjednačeni.' },
    { q: 'Voda ima najveću gustoću pri:', opts: ['0 °C', '4 °C', '20 °C', '100 °C'], answer: 1, exp: 'To je anomalija vode.' },
    { q: 'Šipka duga 1 m produlji se za 1 mm. Šipka od 3 m istog materijala, uz isti Δt, produlji se za:', opts: ['1 mm', '1/3 mm', '9 mm', '3 mm'], answer: 3, exp: 'Δl ~ l₀.' },
  ],

  ultraSummary: [
    'Čestice se uvijek gibaju, među njima je praznina',
    'Temperatura = mjera srednje kinetičke energije čestica',
    'Δl = l₀αΔt, β ≈ 3α',
    'Rupa se širi zajedno s tijelom',
    'Voda se smrzavanjem širi',
  ],

  connections: [
    { topic: 'Idealni plin', why: 'isti čestični model, bez međudjelovanja' },
    { topic: 'Toplina', why: 'što se s česticama događa pri taljenju i isparavanju' },
  ],
}

const idealniPlin = {
  slug: 'idealni-plin',
  title: 'Idealni plin',
  subtitle: 'Plinski zakoni, jednadžba stanja i molekulsko-kinetički model',
  duration: '25 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 2,
  catalogOutcomes: ['FIZ SŠ D.2.4.'],

  mustKnow: [
    'Jednadžba stanja: pV = nRT, T uvijek u kelvinima',
    'Stalna količina plina: p₁V₁/T₁ = p₂V₂/T₂',
    'Izotermno: pV = stalno. Izobarno: V/T = stalno. Izohorno: p/T = stalno',
    'Srednja kinetička energija molekule: Ēₖ = (3/2)k_BT, ovisi samo o temperaturi',
    'Unutarnja energija jednoatomnog plina: U = (3/2)Nk_BT = (3/2)nRT = (3/2)pV',
    'Efektivna brzina molekula raste s √T',
  ],

  quickConcept:
    'Tlak plina je zbroj bezbroj udaraca molekula o stijenke. Zagriješ li plin, molekule udaraju jače i češće. Smanjiš li posudu, udaraju češće. Tri su gumba: p, V i T. Kad jedan držiš stalnim, druga dva se kreću po jednostavnom pravilu.',

  theory: [
    {
      heading: 'Tri promjene stanja',
      content: 'Prepoznaj što je stalno i iz p₁V₁/T₁ = p₂V₂/T₂ to pokrati.',
      table: {
        headers: ['Promjena', 'Stalno', 'Zakon', 'Znak u tekstu'],
        rows: [
          ['izotermna', 'T', 'p₁V₁ = p₂V₂', 'sporo, temperatura se ne mijenja'],
          ['izobarna', 'p', 'V₁/T₁ = V₂/T₂', 'pomičan klip bez trenja'],
          ['izohorna', 'V', 'p₁/T₁ = p₂/T₂', 'čvrst, zatvoren spremnik'],
        ],
      },
    },
    {
      heading: 'Grafovi',
      content:
        'Izoterma je u p,V grafu hiperbola; viša temperatura znači krivulju dalje od ishodišta. V,T graf pri stalnom tlaku i p,T graf pri stalnom obujmu pravci su čiji produžetak prolazi kroz 0 K.',
      table: null,
    },
    {
      heading: 'Molekulsko-kinetički model',
      content:
        'Čestice idealnog plina su točkaste, sudaraju se elastično i ne privlače se. Zato plin nema potencijalnu energiju i unutarnja energija ovisi samo o temperaturi i broju čestica. Dva plina iste temperature imaju istu srednju kinetičku energiju molekula, bez obzira na vrstu, tlak i obujam.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 12 zadataka, od toga 2 otvorena, i pojavljuje se u svakom ispitu. Najčešće: omjer tlakova ili masa dvaju plinova, efektivna brzina pri višestrukoj temperaturi, usporedba unutarnjih energija u točkama p,V grafa. Pazi na manometar: on mjeri razliku tlaka prema okolini.',

  taskPatterns: [
    { pattern: 'Dvije posude, traži se omjer', howToSolve: 'Napiši pV = nRT za obje i podijeli. Masu uvedi preko n = m/M.' },
    { pattern: 'Usporedba unutarnjih energija na p,V grafu', howToSolve: 'U ~ pV. Pomnoži koordinate svake točke i usporedi umnoške.' },
    { pattern: 'Efektivna brzina i temperatura', howToSolve: 'v ~ √T: temperatura 4 puta veća, brzina 2 puta veća. Temperatura u kelvinima.' },
  ],

  shortcuts: [
    '🌡 °C u plinskom zakonu = siguran promašaj. Prvo + 273',
    '📊 U = (3/2)pV: točke na istoj izotermi imaju jednak U',
    '🤿 Mjehurić izranja: p pada, V raste (izotermno)',
  ],

  formulas: [
    { label: 'Jednadžba stanja', formula: 'pV = nRT', desc: 'U knjižici formula. R = 8,314 J/(K·mol).' },
    { label: 'Količina tvari', formula: 'n = N/N_A = m/M', desc: 'U knjižici.' },
    { label: 'Srednja kinetička energija', formula: 'Ēₖ = (3/2)k_BT', desc: 'U knjižici, za jednu molekulu.' },
    { label: 'Unutarnja energija', formula: 'U = (3/2)Nk_BT', desc: 'U knjižici, za jednoatomni plin.' },
    { label: 'Opći plinski zakon', formula: 'p₁V₁/T₁ = p₂V₂/T₂', desc: 'Nije u knjižici, slijedi iz pV = nRT za stalan n.' },
  ],

  tasks: [
    {
      q: 'U boci od 10 L nalazi se plin pri 27 °C i tlaku 2 · 10⁵ Pa. Kolika je količina plina?',
      steps: ['T = 300 K, V = 0,01 m³', 'n = pV/(RT)', 'n = 2 · 10⁵ · 0,01 / (8,314 · 300)'],
      answer: 'n = 0,80 mol',
    },
    {
      q: 'Zatvoreni spremnik ima pri 17 °C tlak 1,5 · 10⁵ Pa. Koliki je tlak pri 75 °C?',
      steps: ['V stalan: p₁/T₁ = p₂/T₂', 'T₁ = 290 K, T₂ = 348 K', 'p₂ = 1,5 · 10⁵ · 348/290'],
      answer: 'p₂ = 1,8 · 10⁵ Pa',
    },
    {
      q: 'Kolika je srednja kinetička energija molekule idealnog plina pri 27 °C?',
      steps: ['Ēₖ = 1,5 · 1,38 · 10⁻²³ · 300'],
      answer: 'Ēₖ = 6,2 · 10⁻²¹ J',
    },
  ],

  mistakes: [
    '❌ Temperatura u °C: s 20 °C na 40 °C tlak se ne udvostruči',
    '❌ Litre uz paskale: 1 L = 10⁻³ m³',
    '❌ Razlika tlaka na manometru uzeta kao ukupni tlak: dodaj atmosferski',
    '❌ „Teže molekule imaju veću kinetičku energiju”: pri istoj T energija je ista, brzina je manja',
  ],

  quiz: [
    { q: 'Termodinamička temperatura plina poveća se 9 puta. Efektivna brzina molekula poveća se:', opts: ['9 puta', '81 put', '4,5 puta', '3 puta'], answer: 3, exp: 'v ~ √T.' },
    { q: 'Plin se izotermno stlači na trećinu obujma. Tlak je:', opts: ['trostruko veći', 'trostruko manji', 'isti', 'devet puta veći'], answer: 0, exp: 'pV = stalno.' },
    { q: 'Iz čvrste posude izotermno iziđe polovina čestica. Tlak:', opts: ['ostane isti', 'udvostruči se', 'prepolovi se', 'padne na nulu'], answer: 2, exp: 'p ~ n pri stalnim V i T.' },
    { q: 'Vodik i kisik imaju istu temperaturu. Srednja kinetička energija molekula:', opts: ['veća je kod vodika', 'jednaka je', 'veća je kod kisika', 'ovisi o tlaku'], answer: 1, exp: 'Ovisi samo o T.' },
  ],

  ultraSummary: [
    'pV = nRT, T u kelvinima, V u m³',
    'Izotermno pV, izobarno V/T, izohorno p/T stalno',
    'Ēₖ i U ovise samo o temperaturi (i broju čestica)',
    'v ~ √T',
    'Na p,V grafu: U ~ pV',
  ],

  connections: [
    { topic: 'I. zakon termodinamike', why: 'promjena U dolazi od topline i rada' },
    { topic: 'Statika fluida', why: 'tlak na dubini mijenja obujam mjehurića' },
  ],
}

const toplina = {
  slug: 'toplina-i-agregacijska-stanja',
  title: 'Toplina i promjene agregacijskih stanja',
  subtitle: 'Zagrijavanje, taljenje, isparavanje i miješanje',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 3,
  catalogOutcomes: ['FIZ SŠ D.2.5.'],

  mustKnow: [
    'Toplina prelazi s toplijeg tijela na hladnije dok se temperature ne izjednače',
    'Zagrijavanje: Q = mcΔt',
    'Taljenje: Q = mλ, isparavanje: Q = mr; temperatura se pritom ne mijenja',
    'Miješanje bez gubitaka: Q primljeno = Q predano',
    'Velik specifični toplinski kapacitet: tvar se sporo zagrijava i sporo hladi',
  ],

  quickConcept:
    'Led u piću ne hladi samo zato što je hladan, nego zato što otapanje troši mnogo topline bez promjene temperature. Otopiti kilogram leda „košta” približno koliko i zagrijati nastalu vodu za 80 °C.',

  theory: [
    {
      heading: 'Zagrijavanje u koracima',
      content:
        'Nacrtaj temperaturnu crtu i podijeli proces na odsječke: zagrijavanje (kosi dio, mcΔt) i promjenu stanja (vodoravni dio, mλ ili mr). Ukupna toplina je zbroj svih odsječaka.',
      table: {
        headers: ['Odsječak', 'Temperatura', 'Izraz'],
        rows: [
          ['led od −10 °C do 0 °C', 'raste', 'm c_led Δt'],
          ['taljenje', 'stalna, 0 °C', 'mλ'],
          ['voda od 0 °C do 100 °C', 'raste', 'm c_voda Δt'],
          ['isparavanje', 'stalna, 100 °C', 'mr'],
        ],
      },
    },
    {
      heading: 'Prijenos topline',
      content:
        'Vođenje (kroz tvar, najbolje kroz metale), strujanje (gibanjem tekućine ili plina) i zračenje (elektromagnetskim valovima, i kroz vakuum). Izolator, poput krpe, usporava prijelaz topline, ali ne „stvara hladnoću”.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 9 zadataka, od toga 4 otvorena od po 3 boda. Dva puta je to bio led ubačen u toplu tekućinu, zatim zagrijavanje vode zajedno s posudom i zagrijavanje leda do tališta. Zatvoreni uspoređuju specifične toplinske kapacitete.',

  taskPatterns: [
    { pattern: 'Led u toploj tekućini, traži se konačna temperatura', howToSolve: 'm_tek c (t₁ − t) = m_led λ + m_led c (t − 0). Nastala voda se također zagrijava, nemoj zaboraviti zadnji član.' },
    { pattern: 'Grijač zadane snage', howToSolve: 'Pt = Q (uz korisnost: ηPt = Q). Ako se grije i posuda, zbroji toplinu za posudu i vodu.' },
    { pattern: 'Tko ima najveći c', howToSolve: 'c = Q/(mΔt): uz isti Q najveći c ima tvar s najmanjim umnoškom mΔt.' },
  ],

  shortcuts: [
    '🧊 Pri promjeni stanja nema Δt: ako u izrazu za taljenje imaš Δt, nešto nije u redu',
    '🔥 Dva jednaka tijela iste tvari: konačna temperatura je prosjek',
  ],

  formulas: [
    { label: 'Toplina', formula: 'Q = mcΔt', desc: 'U knjižici formula. Vrijednosti c su zadane u zadatku.' },
    { label: 'Taljenje', formula: 'Q_t = mλ', desc: 'U knjižici. λ je latentna toplina taljenja.' },
    { label: 'Isparavanje', formula: 'Q_i = mr', desc: 'U knjižici.' },
    { label: 'Miješanje', formula: 'm₁c₁(t₁ − t) = m₂c₂(t − t₂)', desc: 'Nije u knjižici, t je konačna temperatura.' },
  ],

  tasks: [
    {
      q: 'Koliko topline treba da 0,5 kg leda od −10 °C postane voda od 20 °C? c_led = 2100 J/(kg·K), λ = 3,3 · 10⁵ J/kg, c_voda = 4200 J/(kg·K)',
      steps: ['Led do 0 °C: 0,5 · 2100 · 10 = 10 500 J', 'Taljenje: 0,5 · 3,3 · 10⁵ = 165 000 J', 'Voda do 20 °C: 0,5 · 4200 · 20 = 42 000 J', 'Zbroj odsječaka'],
      answer: 'Q = 217 500 J = 217,5 kJ',
    },
    {
      q: 'Pomiješa se 0,2 kg vode od 80 °C i 0,3 kg vode od 20 °C. Kolika je konačna temperatura?',
      steps: ['0,2 · (80 − t) = 0,3 · (t − 20), c se pokrati', '16 + 6 = 0,5t'],
      answer: 't = 44 °C',
    },
  ],

  mistakes: [
    '❌ Izostavljeno zagrijavanje vode nastale taljenjem leda',
    '❌ λ u kJ/kg uvršten uz c u J/(kg·K)',
    '❌ „Krpa hladi lonac”: ona samo smanjuje toplinu koja prijeđe na ruku',
  ],

  quiz: [
    { q: 'Dok se led tali, njegova temperatura:', opts: ['raste', 'pada', 'raste pa pada', 'stalna je'], answer: 3, exp: 'Toplina se troši na promjenu agregacijskog stanja.' },
    { q: 'Isto Q primi 1 kg tvari A (Δt = 10 K) i 1 kg tvari B (Δt = 5 K). Veći c ima:', opts: ['B', 'A', 'jednaki su', 'ne može se znati'], answer: 0, exp: 'c = Q/(mΔt), manji Δt znači veći c.' },
    { q: 'Željezna i aluminijska kuglica dva su sata u pećnici na 180 °C. Topliju površinu ima:', opts: ['željezna', 'aluminijska', 'jednake su temperature', 'ona veće mase'], answer: 2, exp: 'Obje su u toplinskoj ravnoteži s pećnicom.' },
    { q: 'Grijač od 500 W radi 2 min. Preda:', opts: ['1 kJ', '60 kJ', '250 J', '6 kJ'], answer: 1, exp: 'Q = Pt = 500 · 120 = 60 000 J.' },
  ],

  ultraSummary: [
    'Zagrijavanje mcΔt, taljenje mλ, isparavanje mr',
    'Promjena stanja: temperatura stoji',
    'Primljeno = predano',
    'Led u vodi: tali se, zatim se i on zagrijava',
    'Q = Pt za grijač',
  ],

  connections: [
    { topic: 'I. zakon termodinamike', why: 'toplina je jedan od dva načina promjene unutarnje energije' },
    { topic: 'Električna snaga', why: 'grijači i kuhala' },
  ],
}

const termodinamickiProcesi = {
  slug: 'termodinamicki-procesi',
  title: 'I. zakon termodinamike i toplinski strojevi',
  subtitle: 'Rad plina, kružni procesi i korisnost',
  duration: '22 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 4,
  catalogOutcomes: ['FIZ SŠ D.2.5.'],

  mustKnow: [
    'I. zakon: Q = W + ΔU, gdje je W rad koji obavi plin',
    'Izobarni rad: W = pΔV; općenito je rad površina ispod p,V grafa',
    'Izohorno: W = 0, Q = ΔU. Izotermno: ΔU = 0, Q = W. Adijabatski: Q = 0, W = −ΔU',
    'Kružni proces: ΔU = 0, koristan rad je površina unutar petlje',
    'Korisnost: η = W/Q₁ = 1 − Q₂/Q₁; Carnotova (najveća moguća): η = 1 − T₂/T₁, T u kelvinima',
  ],

  quickConcept:
    'Zamisli plin kao novčanik. Toplina Q je uplata, rad W je ono što plin potroši gurajući klip, a ΔU je razlika na računu. Kad primi 500 J i potroši 200 J, ostane mu 300 J i zato se zagrije.',

  theory: [
    {
      heading: 'Predznaci i posebni procesi',
      content: 'Predznaci prema izrazu iz knjižice formula Q = W + ΔU.',
      table: {
        headers: ['Proces', 'Q', 'W', 'ΔU'],
        rows: [
          ['izobarna ekspanzija', '+', '+', '+'],
          ['izohorno zagrijavanje', '+', '0', '+'],
          ['izotermna ekspanzija', '+', '+', '0'],
          ['adijabatska ekspanzija', '0', '+', '− (hladi se)'],
          ['adijabatska kompresija', '0', '−', '+ (grije se)'],
        ],
      },
    },
    {
      heading: 'Kružni proces i toplinski stroj',
      content:
        'Stroj uzme toplinu Q₁ iz toplijeg spremnika, dio pretvori u rad W, a ostatak Q₂ preda hladnijem: Q₁ = W + Q₂. Carnotov proces čine dvije izoterme i dvije adijabate. Korisnost 100 % nije moguća jer bi hladniji spremnik morao biti na 0 K (II. zakon termodinamike).',
      figure: figPV,
      table: null,
    },
  ],

  maturaPattern:
    'Najčešća tema cijelog ispita: 14 zadataka u sedam ispita, od toga 7 otvorenih. Otvoreni su najčešće od 2 boda i svode se na jedan izraz: korisnost Carnotova stroja, W = pΔV ili Q = W + ΔU. To su među najlakšim bodovima u drugom dijelu.',

  taskPatterns: [
    { pattern: '„Nad plinom se obavi rad”', howToSolve: 'W je negativan: Q = −|W| + ΔU, pa je ΔU = Q + |W|.' },
    { pattern: 'Carnotova korisnost', howToSolve: 'Pretvori obje temperature u K. η = 1 − T_hladniji/T_topliji. Traži li se temperatura, T₁ = T₂/(1 − η).' },
    { pattern: 'Rad iz p,V grafa', howToSolve: 'Površina ispod crte. Udesno je pozitivan, ulijevo negativan, za petlju ostaje površina unutar nje.' },
  ],

  shortcuts: [
    '🔒 Čvrst spremnik: W = 0. Pomičan klip: p stalan',
    '♻️ Zatvorena petlja: ΔU = 0',
    '⚡ Adijabatski = brzo ili izolirano: Q = 0',
  ],

  formulas: [
    { label: 'I. zakon termodinamike', formula: 'Q = W + ΔU', desc: 'U knjižici formula. W je rad plina.' },
    { label: 'Izobarni rad', formula: 'W = pΔV', desc: 'U knjižici.' },
    { label: 'Carnotova korisnost', formula: 'η = 1 − T₂/T₁', desc: 'U knjižici. T₁ je topliji spremnik.' },
    { label: 'Korisnost stroja', formula: 'η = W/Q₁ = 1 − Q₂/Q₁', desc: 'Iz općeg η = W_d/W_u u knjižici.' },
  ],

  tasks: [
    {
      q: 'Plin pri stalnom tlaku 2 · 10⁵ Pa primi 1500 J topline i poveća obujam za 3 dm³. Kolika je promjena unutarnje energije?',
      steps: ['W = pΔV = 2 · 10⁵ · 3 · 10⁻³ = 600 J', 'ΔU = Q − W = 1500 − 600'],
      answer: 'ΔU = 900 J',
    },
    {
      q: 'Stroj u jednom ciklusu primi 2000 J topline iz spremnika od 600 K i preda 1400 J spremniku od 300 K. Kolika je njegova korisnost, a kolika bi bila Carnotova?',
      steps: ['W = 2000 − 1400 = 600 J', 'η = 600 / 2000 = 0,30', 'η_C = 1 − 300/600 = 0,50'],
      answer: 'stvarna 30 %, najveća moguća 50 %',
    },
  ],

  mistakes: [
    '❌ Celzijevi stupnjevi u izrazu za korisnost',
    '❌ η = W/Q₂: dijeli se s uloženom, dakle primljenom toplinom Q₁',
    '❌ „Izotermno znači da nema izmjene topline”: to je adijabatski proces',
    '❌ dm³ uz paskale bez pretvorbe: 1 dm³ = 10⁻³ m³',
  ],

  quiz: [
    { q: 'Plin primi 400 J i nad okolinom obavi rad 150 J. ΔU iznosi:', opts: ['550 J', '250 J', '−250 J', '150 J'], answer: 1, exp: 'ΔU = 400 − 150.' },
    { q: 'Pri adijabatskoj ekspanziji temperatura plina:', opts: ['raste', 'ostaje ista', 'pada', 'ovisi o tlaku'], answer: 2, exp: 'Rad se obavlja na račun unutarnje energije.' },
    { q: 'Carnotov stroj radi između 500 K i 300 K. Korisnost je:', opts: ['40 %', '60 %', '20 %', '67 %'], answer: 0, exp: '1 − 300/500 = 0,4.' },
    { q: 'U čvrstom spremniku plinu poraste U za 700 J. Tada je:', opts: ['Q = 0, W = 700 J', 'Q = 700 J, W = 700 J', 'Q = −700 J, W = 0', 'Q = 700 J, W = 0'], answer: 3, exp: 'Obujam se ne mijenja pa plin ne obavlja rad.' },
  ],

  ultraSummary: [
    'Q = W + ΔU',
    'Izohorno W = 0, izotermno ΔU = 0, adijabatski Q = 0',
    'Rad = površina u p,V grafu',
    'η = W/Q₁, Carnot 1 − T₂/T₁ u kelvinima',
    'Rad nad plinom ima negativan W',
  ],

  connections: [
    { topic: 'Idealni plin', why: 'ΔU = (3/2)nRΔT povezuje temperaturu i energiju' },
    { topic: 'Rad i energija', why: 'isti pojam korisnosti' },
  ],
}

export const module03Termodinamika = {
  slug: 'termodinamika',
  title: 'Termodinamika',
  subtitle: 'Čestice, plinovi, toplina i toplinski strojevi. Nosi 15 % ispita.',
  icon: '🌡️',
  color: '#f87171',
  colorDim: 'rgba(248,113,113,.08)',
  order: 3,
  chapters: [cesticnaGrada, idealniPlin, toplina, termodinamickiProcesi],
}
