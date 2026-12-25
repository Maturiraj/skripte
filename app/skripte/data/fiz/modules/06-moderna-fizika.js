/**
 * Fizika, modul 06: Moderna fizika (15 % ispita).
 * Ishodi prema NCVVO ispitnom katalogu za 2026./2027., tablica 5. Zadatci su vlastiti.
 */
import { figRazine, figRaspad } from '../figures.js'

const relativnost = {
  slug: 'specijalna-relativnost',
  title: 'Specijalna teorija relativnosti',
  subtitle: 'Dilatacija vremena, kontrakcija duljine i relativistička energija',
  duration: '20 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 1,
  catalogOutcomes: ['FIZ SŠ C.4.7.', 'FIZ SŠ D.4.7.'],

  mustKnow: [
    'Zakoni fizike jednaki su u svim inercijalnim sustavima',
    'Brzina svjetlosti u vakuumu je c za svakog promatrača, bez obzira na gibanje izvora',
    'Vlastito vrijeme T₀ mjeri sat koji je prisutan na oba događaja; ono je najkraće',
    'Vlastita duljina L₀ mjeri se u sustavu u kojemu tijelo miruje; ona je najveća',
    'T = T₀/√(1 − v²/c²), L = L₀√(1 − v²/c²)',
    'Skraćuje se samo dimenzija u smjeru gibanja',
    'Energija mirovanja E₀ = mc², ukupna E = mc²/√(1 − v²/c²)',
  ],

  quickConcept:
    'Ako svi mjere istu brzinu svjetlosti, moraju se razilaziti u nečem drugom, a to su vrijeme i duljina. Promatraču na Zemlji sat u brzom brodu ide sporije, a brod je kraći. Astronautu je u brodu sve normalno.',

  theory: [
    {
      heading: 'Lorentzov faktor',
      content:
        'Označimo γ = 1/√(1 − v²/c²) ≥ 1. Tada je T = γT₀, L = L₀/γ i E = γmc². Kinetička energija je razlika Eₖ = (γ − 1)mc².',
      table: {
        headers: ['v/c', 'γ', 'Duljina štapa od 1 m'],
        rows: [
          ['0,1', '1,005', '0,995 m'],
          ['0,6', '1,25', '0,80 m'],
          ['0,8', '1,67', '0,60 m'],
          ['0,98', '5,03', '0,20 m'],
        ],
      },
    },
    {
      heading: 'Tko mjeri vlastito vrijeme',
      content:
        'Pitaj se: za koga su se oba događaja dogodila na istom mjestu? Za česticu koja nastane i raspadne se to je sustav čestice. Za putovanje letjelice to je sat u letjelici, a ne na matičnom brodu ili planetu.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 7 zadataka (po jedan u svakom), od toga 2 otvorena od 4 boda: vrijeme života čestice i prijeđeni put te brzina tijela iz skraćenog polumjera. Zatvoreni: brzina signala među brodovima (uvijek c), tko mjeri vlastito vrijeme, omjer ukupne energije i energije mirovanja.',

  taskPatterns: [
    { pattern: 'Vrijeme života brze čestice i put do raspada', howToSolve: 'T = T₀/√(1 − v²/c²), zatim put u sustavu Zemlje s = vT (s produljenim vremenom).' },
    { pattern: 'Zadane duljine u mirovanju i gibanju', howToSolve: 'L/L₀ = √(1 − v²/c²) → v = c√(1 − (L/L₀)²). Isti faktor koristi za vrijeme.' },
  ],

  shortcuts: [
    '💡 Svjetlosni ili radijski signal: uvijek c, ništa se ne zbraja',
    '📐 0,6 i 0,8 idu u paru: √(1 − 0,6²) = 0,8',
    '🕰 Sat u gibanju kasni, štap u gibanju je kraći',
  ],

  formulas: [
    { label: 'Kontrakcija duljine', formula: 'L = L₀√(1 − v²/c²)', desc: 'U knjižici formula.' },
    { label: 'Dilatacija vremena', formula: 'T = T₀/√(1 − v²/c²)', desc: 'U knjižici.' },
    { label: 'Ukupna energija', formula: 'E = mc²/√(1 − v²/c²)', desc: 'U knjižici.' },
    { label: 'Kinetička energija', formula: 'Eₖ = E − mc²', desc: 'Nije u knjižici.' },
  ],

  tasks: [
    {
      q: 'Mion ima vlastito vrijeme života 2,2 μs i giba se brzinom 0,98c. Koliko dugo živi za promatrača na Zemlji i koliki put prijeđe?',
      steps: ['√(1 − 0,98²) = 0,199', 'T = 2,2/0,199 = 11,1 μs', 's = vT = 0,98 · 3 · 10⁸ · 11,06 · 10⁻⁶'],
      answer: 'T = 11,1 μs, s ≈ 3,25 km',
    },
    {
      q: 'Brod vlastite duljine 100 m prolazi pokraj Zemlje brzinom 0,6c. Kolika mu je duljina izmjerena sa Zemlje?',
      steps: ['L = 100 · √(1 − 0,36) = 100 · 0,8'],
      answer: 'L = 80 m',
    },
    {
      q: 'Kolika je energija mirovanja elektrona u MeV?',
      steps: ['E₀ = mc² = 9,11 · 10⁻³¹ · 9 · 10¹⁶ = 8,2 · 10⁻¹⁴ J', 'Dijeli s 1,6 · 10⁻¹⁹ J/eV'],
      answer: 'E₀ = 0,51 MeV',
    },
  ],

  mistakes: [
    '❌ T₀ i T zamijenjeni: provjeri da je vrijeme u sustavu gibanja dulje',
    '❌ Klasično zbrajanje brzina sa svjetlošću: 0,7c + c nije 1,7c',
    '❌ Skraćivanje i visine broda: samo smjer gibanja',
  ],

  quiz: [
    { q: 'Brod se udaljava od Zemlje brzinom 0,5c i šalje laserski signal prema Zemlji. Na Zemlji signal ima brzinu:', opts: ['0,5c', '1,5c', '0,75c', 'c'], answer: 3, exp: 'Brzina svjetlosti ista je za sve.' },
    { q: 'Vlastito vrijeme leta letjelice mjeri sat:', opts: ['na Zemlji', 'u letjelici', 'na odredištu', 'bilo koji'], answer: 1, exp: 'Prisutan je i na polasku i na dolasku.' },
    { q: 'Ukupna energija čestice dvostruko je veća od energije mirovanja. Tada je γ:', opts: ['2', '1', '4', '0,5'], answer: 0, exp: 'E = γE₀.' },
    { q: 'Štap leti uzduž svoje duljine brzinom 0,8c. Mirni promatrač mjeri:', opts: ['istu duljinu', '80 % duljine', '60 % duljine', '125 % duljine'], answer: 2, exp: '√(1 − 0,64) = 0,6.' },
  ],

  ultraSummary: [
    'c je isti za sve',
    'T = γT₀, L = L₀/γ, E = γmc²',
    'Vlastito vrijeme: oba događaja na istom mjestu',
    'Skraćuje se samo u smjeru gibanja',
  ],

  connections: [
    { topic: 'Nuklearne reakcije', why: 'E = Δmc²' },
    { topic: 'Kinematika', why: 's = vT, ali s vremenom iz istog sustava' },
  ],
}

const fotoefekt = {
  slug: 'fotoefekt-i-valno-cesticni-model',
  title: 'Fotoelektrični efekt i valno-čestični model',
  subtitle: 'Fotoni, izlazni rad i de Broglieva valna duljina',
  duration: '25 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 2,
  catalogOutcomes: ['FIZ SŠ A.4.3.', 'FIZ SŠ D.4.3.'],

  mustKnow: [
    'Svjetlost predaje energiju u obrocima, fotonima: E_f = hf = hc/λ',
    'Einsteinova jednadžba: E_f = Wᵢ + Eₖ',
    'Efekt nastaje samo ako je f ≥ f_g = Wᵢ/h (λ ≤ λ_g)',
    'Frekvencija određuje energiju elektrona, a intenzitet njihov broj',
    'Zaustavni napon: eU_z = Eₖ',
    'De Broglie: svaka čestica ima valnu duljinu λ = h/p = h/(mv)',
  ],

  quickConcept:
    'Jedan foton izbacuje najviše jedan elektron. Ako foton nema dovoljno energije, ne pomaže ni milijun takvih: crvena svjetlost može biti jaka koliko hoće, a cink neće pustiti elektron. Slaba ultraljubičasta to učini odmah.',

  theory: [
    {
      heading: 'Što mijenja frekvencija, a što intenzitet',
      content: 'Foton plati „izlaznu kartu” Wᵢ, a ostatak postaje kinetička energija.',
      table: {
        headers: ['Povećamo', 'Broj elektrona', 'Eₖ elektrona', 'Zaustavni napon'],
        rows: [
          ['intenzitet (ista f)', 'veći', 'ista', 'isti'],
          ['frekvenciju', 'ne raste zbog f', 'veća', 'veći'],
          ['valnu duljinu', 'ne raste zbog λ', 'manja', 'manji'],
        ],
      },
    },
    {
      heading: 'Graf Eₖ(f)',
      content:
        'Pravac Eₖ = hf − Wᵢ. Nagib je Planckova konstanta, jednak za sve metale. Sjecište s osi f je granična frekvencija, a s osi Eₖ (produžetak) −Wᵢ. Metal s većim izlaznim radom ima pravac pomaknut udesno.',
      table: null,
    },
    {
      heading: 'Valovi materije',
      content:
        'Ogib elektrona na kristalu potvrdio je de Broglievu ideju. Za elektron ubrzan naponom U vrijedi p = √(2meU). Uz istu brzinu, najmanju valnu duljinu ima tijelo najveće mase.',
      table: null,
    },
  ],

  maturaPattern:
    'Među najčešćim temama: 12 zadataka u sedam ispita, od toga 3 otvorena. U obama ispitima iz 2026. zadnji zadatak (4 boda) tražio je de Broglievu valnu duljinu izbačenog fotoelektrona: dva koraka, prvo Einstein, zatim λ = h/(mv).',

  taskPatterns: [
    { pattern: 'De Broglieva λ fotoelektrona', howToSolve: 'Eₖ = hc/λ_f − Wᵢ (u džulima), v = √(2Eₖ/m), λ = h/(mv). Ako je zadana granična λ_g: Wᵢ = hc/λ_g.' },
    { pattern: 'Isti metal, druga energija fotona', howToSolve: 'Wᵢ je isti: Eₖ₂ = Eₖ₁ + (E_f₂ − E_f₁). Možeš računati u eV.' },
    { pattern: 'Omjer valnih duljina dviju energija', howToSolve: 'λ = h/√(2mE), pa je λ₁/λ₂ = √(E₂/E₁).' },
  ],

  shortcuts: [
    '⚡ E_f (eV) ≈ 1240 / λ (nm)',
    '🔆 Jače svjetlo: više elektrona, ne bržih',
    '🎳 Teže i brže: manja de Broglieva λ',
  ],

  formulas: [
    { label: 'Energija fotona', formula: 'E_f = hf = hc/λ', desc: 'U knjižici formula (E_f = hf). h = 6,626 · 10⁻³⁴ J·s.' },
    { label: 'Einsteinova jednadžba', formula: 'E_f = Wᵢ + Eₖ', desc: 'U knjižici.' },
    { label: 'De Broglieva valna duljina', formula: 'λ = h/p', desc: 'U knjižici.' },
    { label: 'Granična frekvencija', formula: 'f_g = Wᵢ/h', desc: 'Nije u knjižici, uvrsti Eₖ = 0.' },
    { label: 'Zaustavni napon', formula: 'eU_z = Eₖ', desc: 'Iz W = qU u knjižici.' },
  ],

  tasks: [
    {
      q: 'Metal izlaznog rada 2,3 eV obasjan je zračenjem valne duljine 300 nm. Kolika je najveća kinetička energija elektrona i zaustavni napon?',
      steps: ['E_f = hc/λ = 6,626 · 10⁻³⁴ · 3 · 10⁸ / 3 · 10⁻⁷ = 6,63 · 10⁻¹⁹ J', 'E_f = 4,14 eV', 'Eₖ = 4,14 − 2,3 = 1,84 eV', 'U_z = Eₖ/e'],
      answer: 'Eₖ = 1,84 eV = 2,9 · 10⁻¹⁹ J, U_z = 1,84 V',
    },
    {
      q: 'Kolika je granična frekvencija za isti metal?',
      steps: ['f_g = Wᵢ/h = 2,3 · 1,6 · 10⁻¹⁹ / 6,626 · 10⁻³⁴'],
      answer: 'f_g = 5,6 · 10¹⁴ Hz',
    },
    {
      q: 'Elektron je iz mirovanja ubrzan naponom 150 V. Kolika je njegova de Broglieva valna duljina?',
      steps: ['p = √(2meU) = √(2 · 9,11 · 10⁻³¹ · 1,6 · 10⁻¹⁹ · 150)', 'p = 6,6 · 10⁻²⁴ kg·m/s', 'λ = h/p'],
      answer: 'λ = 1,0 · 10⁻¹⁰ m',
    },
  ],

  mistakes: [
    '❌ eV uvršten u izraz s džulima: prije v = √(2Eₖ/m) pomnoži s 1,6 · 10⁻¹⁹',
    '❌ „Jača svjetlost daje brže elektrone”',
    '❌ E = hc/λ upotrijebljen za elektron: vrijedi samo za foton',
  ],

  quiz: [
    { q: 'Fotoni od 3 eV izbacuju elektrone najveće energije 1 eV. S fotonima od 5 eV ona je:', opts: ['1,7 eV', '3 eV', '5 eV', '2 eV'], answer: 1, exp: 'Wᵢ = 2 eV, 5 − 2 = 3 eV.' },
    { q: 'Broj izbačenih elektrona smanjit ćemo ako:', opts: ['povećamo frekvenciju', 'smanjimo zaustavni napon', 'smanjimo intenzitet zračenja', 'zagrijemo zrak'], answer: 2, exp: 'Manje fotona, manje elektrona.' },
    { q: 'Količina gibanja čestice udvostruči se. De Broglieva λ:', opts: ['prepolovi se', 'udvostruči se', 'ostane ista', 'učetverostruči se'], answer: 0, exp: 'λ = h/p.' },
    { q: 'Metal A ima veću graničnu frekvenciju od metala B. Vrijedi:', opts: ['Wₐ < W_b', 'Wₐ = W_b', 'ovisi o svjetlosti', 'Wₐ > W_b'], answer: 3, exp: 'Wᵢ = hf_g.' },
  ],

  ultraSummary: [
    'E_f = hf = hc/λ = Wᵢ + Eₖ',
    'f → energija elektrona, intenzitet → broj',
    'λ_g = hc/Wᵢ',
    'Čestice: λ = h/(mv)',
    'Računaj u J ili u eV, nikad miješano',
  ],

  connections: [
    { topic: 'Električno polje i napon', why: 'elektron ubrzan naponom U' },
    { topic: 'Model atoma', why: 'fotoni nastaju pri prijelazima elektrona' },
    { topic: 'Valna optika', why: 'ogib vrijedi i za elektrone' },
  ],
}

const modelAtoma = {
  slug: 'model-atoma-i-spektri',
  title: 'Model atoma i energijski spektri',
  subtitle: 'Rutherford, Bohr i linijski spektri',
  duration: '18 min',
  difficulty: 'srednje',
  maturaRelevance: 'visoka',
  order: 3,
  catalogOutcomes: ['FIZ SŠ A.4.4.', 'FIZ SŠ D.4.4.'],

  mustKnow: [
    'Rutherfordov pokus: većina α-čestica prolazi ravno, rijetke se odbiju natrag → atom je uglavnom prazan, s malom pozitivnom jezgrom',
    'Bohr: elektron je na dopuštenim stazama i na njima ne zrači',
    'Vodik: Eₙ = −13,6 eV/n²',
    'Emisija: elektron padne na nižu razinu i odašilje foton. Apsorpcija: primi foton i prijeđe na višu',
    'Energija fotona jednaka je razlici razina',
    'Veći n: veći polumjer staze, energija bliža nuli',
  ],

  quickConcept:
    'Elektron u atomu je kao čovjek na ljestvama: može stajati na prečkama, ali ne između njih. Pri skoku na nižu prečku odašilje foton točno određene boje. Zato svaki element ima svoj linijski spektar, kao otisak prsta.',

  theory: [
    {
      heading: 'Razvoj modela atoma',
      content: 'Svaki je model ispravio ono što prethodni nije mogao objasniti.',
      table: {
        headers: ['Znanstvenik', 'Ideja'],
        rows: [
          ['Thomson', 'pozitivna „kaša” s uronjenim elektronima, otkriće elektrona'],
          ['Rutherford', 'mala gusta pozitivna jezgra, elektroni kruže'],
          ['Bohr', 'dopuštene staze i razine, objašnjava spektar vodika'],
          ['kvantna mehanika', 'umjesto staze vjerojatnost nalaženja elektrona'],
        ],
      },
    },
    {
      heading: 'Energijske razine vodika',
      content:
        'Ionizacija iz osnovnog stanja traži 13,6 eV. Prijelazi na n = 1 su ultraljubičasti (Lymanova serija), na n = 2 dijelom vidljivi (Balmerova). Iz razine n mogući je broj različitih linija n(n − 1)/2.',
      figure: figRazine,
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 6 zadataka, svi zatvoreni, u 6 ispita. Traži se čiji je model ili pokus, gdje završava najviše α-čestica, koji prijelaz daje najveću frekvenciju i što vrijedi za energije i polumjere staza.',

  taskPatterns: [
    { pattern: 'Dijagram razina sa strelicama', howToSolve: 'Strelica dolje je emisija. Najdulja strelica: najveća energija, najveća f, najmanja λ.' },
    { pattern: 'Valna duljina prijelaza', howToSolve: 'E_f = 13,6 eV · (1/m² − 1/n²), pretvori u J, λ = hc/E_f.' },
  ],

  shortcuts: [
    '🪜 Dulji skok = kraća valna duljina',
    '🎯 Rutherford → jezgra. Bohr → razine i spektar vodika',
  ],

  formulas: [
    { label: 'Energija fotona pri prijelazu', formula: 'E_f = Eₙ − E_m = −13,6 eV · (1/n² − 1/m²),  n > m', desc: 'U knjižici formula.' },
    { label: 'Energija razine vodika', formula: 'Eₙ = −13,6 eV / n²', desc: 'Čita se iz gornjeg izraza.' },
    { label: 'Broj linija', formula: 'n(n − 1)/2', desc: 'Nije u knjižici.' },
  ],

  tasks: [
    {
      q: 'Kolika je energija i valna duljina fotona pri prijelazu elektrona u vodiku s n = 3 na n = 2?',
      steps: ['E_f = 13,6 · (1/4 − 1/9) = 1,89 eV', 'E_f = 3,02 · 10⁻¹⁹ J', 'λ = hc/E_f = 1,99 · 10⁻²⁵ / 3,02 · 10⁻¹⁹'],
      answer: 'E_f = 1,89 eV, λ ≈ 658 nm (crvena)',
    },
    {
      q: 'Kolika je energija potrebna za ionizaciju vodika iz stanja n = 2? Koliko se različitih linija može pojaviti pri povratku iz n = 4?',
      steps: ['E₂ = −13,6/4 = −3,4 eV', 'Do E = 0 treba 3,4 eV', 'Broj linija: 4 · 3/2'],
      answer: '3,4 eV; 6 linija',
    },
  ],

  mistakes: [
    '❌ Energije razina bez minusa: elektron je vezan, energija je negativna',
    '❌ „Viša razina, manja energija”: −1,5 eV je veće od −3,4 eV',
    '❌ Rutherfordu pripisan Bohrov model',
  ],

  quiz: [
    { q: 'Foton najveće frekvencije nastaje pri prijelazu:', opts: ['3 → 2', '4 → 3', '2 → 1', '5 → 4'], answer: 2, exp: 'Razlika je 10,2 eV, najveća među ponuđenima.' },
    { q: 'Većina α-čestica u Rutherfordovu pokusu:', opts: ['odbije se natrag', 'prođe gotovo bez skretanja', 'zaustavi se u foliji', 'skrene za 90°'], answer: 1, exp: 'Atom je uglavnom prazan prostor.' },
    { q: 'Pri apsorpciji fotona elektron:', opts: ['prelazi na višu razinu', 'prelazi na nižu razinu', 'nestaje', 'ulazi u jezgru'], answer: 0, exp: 'Prima energiju.' },
    { q: 'Spektar vodika prvi je uspješno objasnio:', opts: ['Thomson', 'Rutherford', 'Einstein', 'Bohr'], answer: 3, exp: 'Uveo je dopuštene energijske razine.' },
  ],

  ultraSummary: [
    'Rutherford: jezgra. Bohr: razine',
    'Eₙ = −13,6/n² eV',
    'Foton = razlika razina',
    'Dulji skok: veća f, manja λ',
    'Ionizacija: do E = 0',
  ],

  connections: [
    { topic: 'Coulombov zakon', why: 'privlačna sila drži elektron na stazi' },
    { topic: 'Svemir', why: 'spektri zvijezda otkrivaju sastav i gibanje' },
  ],
}

const jezgra = {
  slug: 'jezgra-i-nuklearne-reakcije',
  title: 'Atomska jezgra i nuklearne reakcije',
  subtitle: 'Građa jezgre, defekt mase, fisija i fuzija',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 4,
  catalogOutcomes: ['FIZ SŠ A.4.5.', 'FIZ SŠ D.4.5.'],

  mustKnow: [
    'Oznaka: A gore (nukleoni), Z dolje (protoni), N = A − Z neutrona',
    'Izotopi: isti Z, različit N',
    'U nuklearnoj reakciji čuvaju se ukupni A i ukupni Z',
    'Defekt mase: jezgra je lakša od zbroja svojih nukleona; E = Δmc²',
    'Fisija: teška jezgra pogođena neutronom podijeli se na dvije srednje i nekoliko neutrona',
    'Fuzija: lake jezgre spajaju se u težu; izvor energije zvijezda',
    'Nuklearne elektrane (pa i Krško) rade na fisiju urana 235',
  ],

  quickConcept:
    'Kad se nukleoni spoje u jezgru, malo mase „nestane” jer je otišla kao energija. Najčvršće su vezane jezgre oko željeza. Zato energiju dobivamo i kad cijepamo teške jezgre i kad spajamo lake: u oba slučaja idemo prema željezu.',

  theory: [
    {
      heading: 'Kako uravnotežiti reakciju',
      content: 'Zbroj gornjih brojeva lijevo i desno mora biti jednak, a isto vrijedi i za donje.',
      table: {
        headers: ['Čestica', 'A', 'Z'],
        rows: [
          ['neutron n', '1', '0'],
          ['proton p (¹H)', '1', '1'],
          ['α (⁴He)', '4', '2'],
          ['elektron β⁻', '0', '−1'],
          ['pozitron β⁺', '0', '+1'],
          ['foton γ', '0', '0'],
        ],
      },
    },
    {
      heading: 'Fisija i fuzija',
      content:
        'Neutroni iz fisije cijepaju nove jezgre pa nastaje lančana reakcija. U reaktoru je nadziru kontrolne šipke koje upijaju neutrone, a moderator ih usporava. Fuzija traži iznimno visoku temperaturu da jezgre nadvladaju električno odbijanje.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 6 zadataka, svi zatvoreni, u 6 ispita. Prepoznaj fisiju ili fuziju iz zapisa, odredi česticu ili izotop koji nedostaje, gorivo nuklearne elektrane Krško. Uglavnom se svodi na zbrajanje A i Z.',

  taskPatterns: [
    { pattern: 'Nepoznata jezgra ili čestica X', howToSolve: 'Napiši jednadžbu za A i jednadžbu za Z, izračunaj i element pročitaj iz periodnog sustava u knjižici.' },
    { pattern: 'Oslobođena energija', howToSolve: 'Δm = masa prije − masa poslije, pomnoži s u = 1,66 · 10⁻²⁷ kg, zatim E = Δmc².' },
  ],

  shortcuts: [
    '⚛️ 1 u odgovara približno 931 MeV',
    '✂️ fiSija = Siječe, fUzija = Ujedinjuje',
    '📋 Periodni sustav je u knjižici formula: Z → simbol',
  ],

  formulas: [
    { label: 'Ekvivalentnost mase i energije', formula: 'E = Δmc²', desc: 'U knjižici formula.' },
    { label: 'Defekt mase', formula: 'Δm = Zm_p + (A − Z)m_n − m_jezgre', desc: 'Nije u knjižici.' },
  ],

  tasks: [
    {
      q: 'Masa jezgre ⁴He je 4,00151 u, protona 1,00728 u, a neutrona 1,00867 u. Kolika je energija vezanja?',
      steps: ['Δm = 2 · 1,00728 + 2 · 1,00867 − 4,00151 = 0,03039 u', 'Δm = 5,04 · 10⁻²⁹ kg', 'E = Δmc² = 5,04 · 10⁻²⁹ · 9 · 10¹⁶'],
      answer: 'E = 4,5 · 10⁻¹² J ≈ 28 MeV',
    },
    {
      q: 'Neutron pogodi ²³⁵U, a nastanu ¹⁴⁴Ba, ⁸⁹Kr i nekoliko neutrona. Koliko?',
      steps: ['A lijevo: 1 + 235 = 236', 'A desno: 144 + 89 + x = 233 + x', 'x = 236 − 233'],
      answer: '3 neutrona',
    },
  ],

  mistakes: [
    '❌ Zaboravljen upadni neutron na lijevoj strani fisije',
    '❌ Zamjena fisije i radioaktivnog raspada: fisiju u reaktoru pokreće neutron',
    '❌ Masa u jedinici u uvrštena izravno u E = Δmc²',
  ],

  quiz: [
    { q: '²H + ³H → ⁴He + X. Čestica X je:', opts: ['neutron', 'proton', 'elektron', 'foton'], answer: 0, exp: 'A: 5 − 4 = 1; Z: 2 − 2 = 0.' },
    { q: 'Energija Sunca potječe od:', opts: ['fisije urana', 'gorenja vodika s kisikom', 'fuzije vodika', 'radioaktivnosti'], answer: 2, exp: 'Vodik se spaja u helij.' },
    { q: 'Masa jezgre u odnosu na zbroj masa slobodnih nukleona je:', opts: ['veća', 'manja', 'jednaka', 'dvostruka'], answer: 1, exp: 'Razlika je defekt mase.' },
    { q: 'Broj neutrona u ²³⁵U (Z = 92) je:', opts: ['92', '235', '327', '143'], answer: 3, exp: '235 − 92.' },
  ],

  ultraSummary: [
    'Zbroj A i zbroj Z se čuvaju',
    'E = Δmc², Δm u kg',
    'Fisija: teška + n → dvije srednje + neutroni',
    'Fuzija: lake → teža, zvijezde',
  ],

  connections: [
    { topic: 'Radioaktivnost', why: 'isti račun s A i Z' },
    { topic: 'Relativnost', why: 'energija mirovanja mc²' },
  ],
}

const radioaktivnost = {
  slug: 'radioaktivnost',
  title: 'Radioaktivni raspad i zračenje',
  subtitle: 'Vrste raspada, vrijeme poluraspada, aktivnost i učinci na organizam',
  duration: '22 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 5,
  catalogOutcomes: ['FIZ SŠ B.4.6.', 'FIZ SŠ D.4.6.'],

  mustKnow: [
    'α raspad: A − 4, Z − 2 (izleti jezgra ⁴He)',
    'β⁻ raspad: A isti, Z + 1 (elektron i antineutrino). β⁺: A isti, Z − 1 (pozitron i neutrino)',
    'γ zračenje: A i Z isti, jezgra otpušta višak energije',
    'N = N₀ · 2^(−t/T) = N₀e^(−λt), λ = ln 2/T',
    'Aktivnost A = λN, jedinica bekerel (Bq = raspad u sekundi)',
    'Prodornost: α zaustavi papir, β tanki lim, γ slabi debelo olovo',
  ],

  quickConcept:
    'Ne možemo znati kada će se raspasti određena jezgra, ali znamo da će se od mnogo njih u vremenu T raspasti polovina. U sljedećem T raspadne se polovina preostalih. Zato uzorak nikad ne nestane „nakon dva poluraspada”.',

  theory: [
    {
      heading: 'Zakon raspada',
      content:
        'Broj raspadnutih jezgara je N₀ − N. Kad je t cijeli broj poluraspada, samo dijeli s 2. Inače upotrijebi izraz s potencijom. Isti oblik vrijedi za aktivnost: A = A₀ · 2^(−t/T).',
      figure: figRaspad,
      table: {
        headers: ['Proteklo vrijeme', 'Ostalo', 'Raspalo se'],
        rows: [
          ['T', '50 %', '50 %'],
          ['2T', '25 %', '75 %'],
          ['3T', '12,5 %', '87,5 %'],
          ['4T', '6,25 %', '93,75 %'],
        ],
      },
    },
    {
      heading: 'Učinci ionizirajućeg zračenja',
      content:
        'Zračenje izbacuje elektrone iz atoma u stanici i može oštetiti DNK. Posljedice ovise o dozi, vrsti zračenja i izloženom tkivu. α je izvana najmanje opasno jer ga zaustavi koža, ali je vrlo štetno ako se izvor udahne ili proguta. Zaštita: kraće vrijeme, veća udaljenost, zaslon. Ista svojstva koriste se u liječenju tumora i dijagnostici.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 10 zadataka, od toga 3 otvorena, i pojavljuje se u svakom ispitu. Zatvoreni: niz α i β raspada, omjer preostalih jezgara, prepoznavanje β⁺. Otvoreni: aktivnost nakon zadanog vremena (3 izraza + rezultat = 4 boda; takav je primjer i u katalogu).',

  taskPatterns: [
    { pattern: 'Koliko α i koliko β raspada', howToSolve: 'Prvo α iz promjene A: n_α = ΔA/4. Zatim Z: Z₀ − 2n_α + n_β = Z_kon.' },
    { pattern: 'Aktivnost nakon vremena t', howToSolve: 'λ = ln 2/T (T u sekundama), N = N₀2^(−t/T), A = λN. Zapiši sva tri izraza.' },
    { pattern: 'Zadan je broj molova', howToSolve: 'N₀ = nN_A.' },
  ],

  shortcuts: [
    '🪙 t/T = 1, 2, 3 → ostaje 1/2, 1/4, 1/8',
    '🔢 Jedan α i dva β⁻: isti element, A manji za 4',
    '⏲ Za bekerele T mora biti u sekundama',
  ],

  formulas: [
    { label: 'Zakon raspada', formula: 'N = N₀ · 2^(−t/T) = N₀e^(−λt)', desc: 'U knjižici formula. N je broj neraspadnutih jezgara.' },
    { label: 'Konstanta raspada', formula: 'λ = ln 2 / T', desc: 'U knjižici.' },
    { label: 'Aktivnost', formula: 'A = λN', desc: 'U knjižici.' },
    { label: 'Raspadnute jezgre', formula: 'ΔN = N₀ − N', desc: 'Nije u knjižici.' },
  ],

  tasks: [
    {
      q: 'Izotop ima vrijeme poluraspada 8 dana. Koliki se postotak jezgara raspadne za 24 dana?',
      steps: ['t/T = 24/8 = 3', 'Ostaje (1/2)³ = 12,5 %', 'Raspalo se 100 − 12,5'],
      answer: '87,5 %',
    },
    {
      q: 'Uzorak ima 10¹⁵ jezgara izotopa s vremenom poluraspada 6 h. Kolika je aktivnost na početku, a kolika nakon 12 h?',
      steps: ['T = 21 600 s, λ = 0,693/21 600 = 3,21 · 10⁻⁵ s⁻¹', 'A₀ = λN₀ = 3,21 · 10¹⁰ Bq', '12 h = 2T → A = A₀/4'],
      answer: 'A₀ = 3,2 · 10¹⁰ Bq, A = 8,0 · 10⁹ Bq',
    },
    {
      q: 'Koliko α i β⁻ raspada treba da ²³²Th (Z = 90) prijeđe u ²⁰⁸Pb (Z = 82)?',
      steps: ['ΔA = 24 → 24/4 = 6 α raspada', 'Z nakon α: 90 − 12 = 78', 'Do 82 treba 4 β⁻ raspada'],
      answer: '6 α i 4 β⁻',
    },
  ],

  mistakes: [
    '❌ N je broj preostalih, a pitanje traži raspadnute',
    '❌ „Nakon 2T sve se raspalo”: ostaje četvrtina',
    '❌ β⁻ smanjuje Z: ispravno ga povećava za 1, neutron postaje proton',
    '❌ T u satima ili danima pri računanju bekerela',
  ],

  quiz: [
    { q: 'Jezgra emitira β⁻ česticu. Maseni i atomski broj:', opts: ['A − 4, Z − 2', 'A isti, Z − 1', 'A + 1, Z isti', 'A isti, Z + 1'], answer: 3, exp: 'Neutron se pretvori u proton.' },
    { q: 'Uzorci A (T = 1 h) i B (T = 2 h) imaju jednak broj jezgara. Nakon 4 h omjer N_A : N_B je:', opts: ['1 : 4', '1 : 2', '4 : 1', '1 : 16'], answer: 0, exp: '1/16 prema 1/4.' },
    { q: 'Najprodornije je:', opts: ['α zračenje', 'β zračenje', 'γ zračenje', 'jednako su prodorna'], answer: 2, exp: 'γ nema naboj ni masu.' },
    { q: 'Aktivnost od 500 Bq znači:', opts: ['500 jezgara u uzorku', '500 raspada u sekundi', '500 J energije', 'T = 500 s'], answer: 1, exp: 'Bekerel je raspad u sekundi.' },
  ],

  ultraSummary: [
    'α: −4, −2. β⁻: 0, +1. β⁺: 0, −1. γ: 0, 0',
    'Ostaje N₀/2ⁿ, n = t/T',
    'A = λN, λ = ln 2/T, T u sekundama',
    'Čitaj: ostalo ili raspalo?',
    'Zaštita: vrijeme, udaljenost, zaslon',
  ],

  connections: [
    { topic: 'Atomska jezgra', why: 'isti zakoni očuvanja A i Z' },
    { topic: 'Magnetska sila', why: 'α i β skreću u suprotnim smjerovima, γ ne skreće' },
  ],
}

const svemir = {
  slug: 'svemir',
  title: 'Nastanak i struktura svemira',
  subtitle: 'Veliki prasak, širenje svemira i život zvijezda',
  duration: '12 min',
  difficulty: 'lako',
  maturaRelevance: 'osnova',
  order: 6,
  catalogOutcomes: ['FIZ SŠ B.4.8.', 'FIZ SŠ D.4.8.'],

  mustKnow: [
    'Svemir je star oko 13,8 milijardi godina i nastao je iz vrlo gustog i vrućeg stanja (veliki prasak)',
    'Tri dokaza: crveni pomak galaksija, kozmičko pozadinsko zračenje, omjer vodika i helija',
    'Hubble: što je galaksija dalje, to se brže udaljava',
    'Crveni pomak: valna duljina svjetlosti galaksija koje se udaljavaju je veća',
    'Struktura: planet → planetarni sustav → galaksija → skup galaksija',
    'Zvijezde svijetle zbog fuzije vodika u helij',
  ],

  quickConcept:
    'Točkice na balonu koji napuhuješ udaljavaju se jedna od druge, i to brže što su dalje. Nijedna nije središte. Tako se širi i svemir: ne lete galaksije kroz prostor od jednog mjesta, nego se širi sam prostor.',

  theory: [
    {
      heading: 'Dokazi velikog praska',
      content: 'Najvažnije je znati povezati opažanje sa zaključkom.',
      table: {
        headers: ['Opažanje', 'Što znači'],
        rows: [
          ['crveni pomak spektralnih linija', 'galaksije se udaljavaju, svemir se širi'],
          ['kozmičko mikrovalno pozadinsko zračenje (oko 2,7 K)', 'ostatak zračenja iz ranog, vrućeg svemira'],
          ['oko 75 % vodika i 25 % helija po masi', 'nastali u prvim minutama'],
        ],
      },
    },
    {
      heading: 'Život zvijezde',
      content:
        'Oblak plina i prašine steže se zbog gravitacije, zagrije i započne fuzija. Zvijezda je stabilna dok su gravitacija i tlak uravnoteženi. Zvijezda poput Sunca završava kao bijeli patuljak, a masivna eksplodira kao supernova i ostavlja neutronsku zvijezdu ili crnu rupu.',
      table: null,
    },
    {
      heading: 'Od čega je svemir',
      content:
        'Vidljiva tvar čini samo oko 5 % svemira. Oko 27 % je tamna tvar, koju prepoznajemo po gravitaciji, a oko 68 % tamna energija, povezana s ubrzanim širenjem.',
      table: null,
    },
  ],

  maturaPattern:
    'U sedam ispita: 1 zadatak (zatvoren, jesen 2023., dokaz velikog praska). Ishod je u katalogu za 2027., pa ga nauči na razini opisa: tri dokaza, crveni pomak i osnovna struktura.',

  taskPatterns: [
    { pattern: '„Koje otkriće podupire teoriju velikog praska?”', howToSolve: 'Traži pozadinsko zračenje ili crveni pomak galaksija. Odbaci odgovore o jednom planetu ili zvijezdi.' },
    { pattern: 'Pomaknuta spektralna linija', howToSolve: 'Veća λ (prema crvenom): udaljavanje. Manja λ (prema plavom): približavanje.' },
  ],

  shortcuts: [
    '🎈 Balon s točkicama: širi se prostor, nema središta',
    '🔴 Crveni pomak = udaljavanje',
    '📏 Svjetlosna godina je udaljenost, a ne vrijeme',
  ],

  formulas: [
    { label: 'Svjetlosna godina', formula: '1 god. sv. = c · 1 godina ≈ 9,5 · 10¹⁵ m', desc: 'Nije u knjižici.' },
    { label: 'Hubbleov zakon', formula: 'v = H₀d', desc: 'Nije u knjižici, dovoljan je opis: v raste s udaljenošću.' },
    { label: 'Crveni pomak (za v ≪ c)', formula: 'Δλ/λ₀ ≈ v/c', desc: 'Nije u knjižici.' },
  ],

  tasks: [
    {
      q: 'Linija vodika od 656,0 nm u spektru galaksije izmjerena je na 669,1 nm. Približava li se galaksija ili udaljava i približno kojom brzinom?',
      steps: ['λ je veća → crveni pomak, galaksija se udaljava', 'Δλ/λ₀ = 13,1/656 = 0,02', 'v ≈ 0,02c'],
      answer: 'udaljava se, v ≈ 6000 km/s',
    },
    {
      q: 'Koliko je metara udaljena zvijezda od koje svjetlost do nas putuje 4 godine?',
      steps: ['1 god. sv. = 3 · 10⁸ · 3,16 · 10⁷ s = 9,5 · 10¹⁵ m', 'd = 4 · 9,5 · 10¹⁵'],
      answer: 'd ≈ 3,8 · 10¹⁶ m',
    },
  ],

  mistakes: [
    '❌ Veliki prasak kao eksplozija u već postojećem prostoru',
    '❌ Svjetlosna godina kao mjera vremena',
    '❌ „Tamna tvar i tamna energija su isto”',
  ],

  quiz: [
    { q: 'Kozmičko pozadinsko zračenje pripada području:', opts: ['gama', 'mikrovalova', 'vidljive svjetlosti', 'ultraljubičastog'], answer: 1, exp: 'Širenjem svemira valna duljina se rastegnula do mikrovalova.' },
    { q: 'Spektralne linije galaksije pomaknute su prema crvenom. Galaksija se:', opts: ['približava', 'okreće', 'hladi', 'udaljava'], answer: 3, exp: 'Valna duljina je povećana.' },
    { q: 'Prema Hubbleu brže se udaljavaju galaksije koje su:', opts: ['dalje', 'bliže', 'manje', 'starije'], answer: 0, exp: 'v ~ d.' },
    { q: 'Vidljiva tvar čini otprilike:', opts: ['95 % svemira', '50 % svemira', '5 % svemira', '27 % svemira'], answer: 2, exp: 'Ostalo su tamna tvar i tamna energija.' },
  ],

  ultraSummary: [
    'Oko 13,8 milijardi godina',
    'Dokazi: crveni pomak, pozadinsko zračenje, H i He',
    'Dalje = brže se udaljava',
    'Zvijezde: gravitacija nasuprot tlaku, fuzija',
    '5 % vidljiva tvar, 27 % tamna tvar, 68 % tamna energija',
  ],

  connections: [
    { topic: 'Zvuk i Dopplerov efekt', why: 'slična promjena valne duljine pri gibanju izvora' },
    { topic: 'Nuklearna fuzija', why: 'izvor energije zvijezda' },
    { topic: 'Gravitacija', why: 'nastanak zvijezda i galaksija' },
  ],
}

export const module06ModernaFizika = {
  slug: 'moderna-fizika',
  title: 'Moderna fizika',
  subtitle: 'Relativnost, kvanti, atom, jezgra i svemir. Nosi 15 % ispita.',
  icon: '⚛️',
  color: '#f472b6',
  colorDim: 'rgba(244,114,182,.08)',
  order: 6,
  chapters: [relativnost, fotoefekt, modelAtoma, jezgra, radioaktivnost, svemir],
}
