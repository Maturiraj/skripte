/**
 * DISCERE — Kemija
 * Modul 01: Temelji kemije
 * Sva poglavlja s kompletnim premium sadržajem za državnu maturu.
 * @implements {import('../../types').DiscereChapter[]}
 */

// ─── Poglavlje 1: Građa atoma ────────────────────────────────────────────────
const gradaAtoma = {
  slug: 'grada-atoma',
  title: 'Građa atoma',
  subtitle: 'Subatomske čestice, jezgra i elektronski omotač',
  duration: '15 min',
  difficulty: 'lako',
  maturaRelevance: 'ključna',
  order: 1,

  mustKnow: [
    'Atom = jezgra (protoni + neutroni) + elektronski omotač (elektroni)',
    'Proton (p⁺): naboj +1, masa ≈ 1 u, nalazi se u jezgri',
    'Neutron (n⁰): naboj 0, masa ≈ 1 u, nalazi se u jezgri',
    'Elektron (e⁻): naboj −1, masa ≈ 0, nalazi se u elektronskom omotaču',
    'Neutralan atom: broj protona = broj elektrona = Z',
    'Atomski broj Z = broj protona = identitet elementa u Periodnom sustavu',
  ],

  quickConcept:
    'Atom je električki neutralna čestica: koliko pozitivnih protona u jezgri, toliko negativnih elektrona okolo. Atomski broj Z jedinstven je za svaki element — svi atomi s Z=17 su klor, bez obzira na sve ostalo. Elektroni određuju kemijsko ponašanje; jezgra određuje koji je element.',

  theory: [
    {
      heading: 'Subatomske čestice i njihova svojstva',
      content:
        'Atom se sastoji od jezgre i elektronskog omotača. U jezgri se nalaze protoni i neutroni (zajedno nazvani nukleoni). Elektroni orbitiraju oko jezgre u elektronskom omotaču. Masa atoma gotovo u cijelosti je skoncentrirana u jezgri.',
      table: {
        headers: ['Čestica', 'Simbol', 'Relativni naboj', 'Približna masa', 'Lokacija'],
        rows: [
          ['Proton', 'p⁺', '+1', '1,007 u', 'Jezgra'],
          ['Neutron', 'n⁰', '0', '1,009 u', 'Jezgra'],
          ['Elektron', 'e⁻', '−1', '0,00055 u', 'Elektronski omotač'],
        ],
      },
    },
    {
      heading: 'Električna neutralnost atoma',
      content:
        'Neutralan atom ima jednak broj protona i elektrona, pa je ukupan naboj nula. Kad atom primi ili izgubi elektrone, nastaje ion. Kation (pozitivan ion) nastaje gubitkom elektrona (manje e⁻ nego p⁺). Anion (negativan ion) nastaje primanjem elektrona (više e⁻ nego p⁺).',
      table: null,
    },
  ],

  maturaPattern:
    'Na maturi se pojavljuje kao uvod u gotovo svaki tematski blok. Tipični zadaci: popunjavanje tablice čestica za zadani atom/ion, prepoznavanje elementa iz Z, ili izračun broja čestica. Dolazi u obliku kratkih zadataka u prvom dijelu ispita. Uvijek je baza za teže teme (izotopi, elektronska konfiguracija, veze).',

  taskPatterns: [
    {
      pattern: 'Zadana je oznaka elementa: ₁₁²³Na — što je što?',
      howToSolve: 'Gornji broj je maseni broj A. Donji broj (ili redni broj u PS) je Z. Ovdje: Z=11 (protoni=11), A=23, neutroni = A−Z = 12.',
    },
    {
      pattern: 'Zadana je oznaka iona, npr. Ca²⁺ (Z=20, A=40)',
      howToSolve: 'Neutralan Ca ima 20 elektrona. Ca²⁺ je izgubio 2 elektrona → elektrona = 20−2 = 18. Protoni i neutroni ostaju isti (kemija ih ne mijenja).',
    },
    {
      pattern: 'Zadana je oznaka aniona, npr. Cl⁻ (Z=17)',
      howToSolve: 'Cl je primio 1 elektron → elektrona = 17+1 = 18. Z i A se ne mijenjaju.',
    },
  ],

  shortcuts: [
    '🔵 Z čuva identitet — Z mijenjamo samo u nuklearnim reakcijama, ne u kemijskim',
    '⚡ Neutralan atom: e⁻ = Z (uvijek, bez iznimke)',
    '➕ Kation: izgubio elektrone → e⁻ < Z (manji broj elektrona od protona)',
    '➖ Anion: primio elektrone → e⁻ > Z (veći broj elektrona od protona)',
  ],

  formulas: [
    {
      label: 'Maseni broj',
      formula: 'A = Z + N',
      desc: 'A = maseni broj (ukupni nukleoni), Z = atomski broj (protoni), N = broj neutrona',
    },
    {
      label: 'Broj neutrona',
      formula: 'N = A − Z',
      desc: 'Iz poznatih A i Z lako dobivamo N',
    },
    {
      label: 'Neutralan atom',
      formula: 'broj elektrona = Z',
      desc: 'Za električki neutralan atom: br. e⁻ = br. p⁺ = Z',
    },
    {
      label: 'Ion',
      formula: 'broj elektrona = Z − naboj iona',
      desc: 'Kation X^n+: e⁻ = Z − n; Anion X^n−: e⁻ = Z + n',
    },
  ],

  tasks: [
    {
      q: 'Odredi broj protona, neutrona i elektrona atoma ₂₆⁵⁶Fe.',
      steps: [
        'Iz oznake: Z = 26, A = 56',
        'Protoni = Z = 26',
        'Neutroni = A − Z = 56 − 26 = 30',
        'Atom je neutralan → elektroni = Z = 26',
      ],
      answer: 'p⁺ = 26, n⁰ = 30, e⁻ = 26',
    },
    {
      q: 'Koliko elektrona ima ion Cu²⁺ (Z=29, A=64)?',
      steps: [
        'Neutralan Cu bi imao 29 elektrona (jer Z=29)',
        'Cu²⁺ je izgubio 2 elektrona (pozitivan ion s nabojem +2)',
        'Elektroni = 29 − 2 = 27',
        'Protoni i neutroni se ne mijenjaju: p⁺=29, n⁰=64−29=35',
      ],
      answer: 'e⁻ = 27 (p⁺ = 29, n⁰ = 35)',
    },
    {
      q: 'Navedi koji je element atom koji ima 17 protona i 18 neutrona. Koji je to ion ako ima 18 elektrona?',
      steps: [
        'Z = 17 → element je Klor (Cl) — gledamo Periodni sustav',
        'A = Z + N = 17 + 18 = 35, dakle oznaka ₁₇³⁵Cl',
        'Elektroni = 18, protoni = 17 → ion ima 1 elektron više od neutralnog atoma',
        'Anion s nabojem −1: Cl⁻',
      ],
      answer: 'Klor Cl; ion Cl⁻',
    },
  ],

  mistakes: [
    '❌ Određivanje Z i A po veličini. Z je broj protona, a A zbroj protona i neutrona. Za ¹H vrijedi A = Z = 1.',
    '❌ Pisanje da se u neutralnom atomu "elektroni i neutroni izjednačavaju" — izjednačavaju se elektroni i PROTONI',
    '❌ Mijenjanje broja protona pri ionizaciji — kemijska reakcija NIKAD ne mijenja jezgru (Z ostaje isti)',
    '❌ Za ione: koristiti Z kao broj elektrona bez korekcije za naboj',
  ],

  quiz: [
    {
      q: 'Koliko neutrona ima atom ₁₇³⁵Cl?',
      opts: ['17', '18', '35', '52'],
      answer: 1,
      exp: 'N = A − Z = 35 − 17 = 18 neutrona.',
    },
    {
      q: 'Ion Na⁺ (Z=11) ima koliko elektrona?',
      opts: ['12', '11', '10', '22'],
      answer: 2,
      exp: 'Na⁺ je izgubio 1 elektron: elektrona = 11 − 1 = 10.',
    },
    {
      q: 'Koji od ovih podataka identificira koji je element?',
      opts: ['Maseni broj A', 'Broj neutrona N', 'Atomski broj Z', 'Broj elektrona iona'],
      answer: 2,
      exp: 'Atomski broj Z = broj protona = jedinstven za svaki element. Svi atomi s Z=6 su ugljik.',
    },
  ],

  ultraSummary: [
    'Atom = jezgra (p⁺ + n⁰) + elektronski omotač (e⁻)',
    'Z = broj protona = identitet elementa',
    'A = Z + N → N = A − Z',
    'Neutralan atom: e⁻ = Z',
    'Ion: e⁻ = Z − (naboj) za katione; Z + (naboj) za anione',
  ],

  connections: [
    { topic: 'Atomski i maseni broj i izotopi', why: 'A i Z su izravno iz ovog poglavlja — izotopi dijele Z, razlikuju se po N' },
    { topic: 'Elektronska konfiguracija', why: 'Broj elektrona (= Z za neutralan atom) određuje konfiguraciju' },
    { topic: 'Periodni sustav', why: 'Z je redni broj u PS — element nalazimo direktno' },
    { topic: 'Ionska veza', why: 'Razumijevanje kationa i aniona temelj je ionske veze' },
  ],

  nextStep: { slug: 'atomski-i-maseni-broj', title: 'Atomski i maseni broj i izotopi' },
}

// ─── Poglavlje 2: Atomski i maseni broj, izotopi ────────────────────────────
const atomskiIMaseni = {
  slug: 'atomski-i-maseni-broj',
  title: 'Atomski i maseni broj i izotopi',
  subtitle: 'Izotopi, relativna atomska masa i masena jedinica',
  duration: '18 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 2,

  mustKnow: [
    'Atomski (protonski) broj Z = broj protona = redni broj u PS',
    'Maseni broj A = Z + N (ukupan broj nukleona)',
    'Izotopi = atomi istog elementa (isti Z), različit broj neutrona (različit A)',
    'Relativna atomska masa Ar = ponderirani prosjek masa svih prirodnih izotopa',
    'Masena jedinica: 1 u = 1/12 mase atoma ¹²C ≈ 1.66 × 10⁻²⁷ kg',
    'Izobari = atomi različitih elemenata s istim A (ali različitim Z)',
  ],

  quickConcept:
    'Svi atomi klora imaju 17 protona. Atomi ³⁵Cl imaju 18 neutrona, a atomi ³⁷Cl njih 20. Brojevi 35 i 37 označavaju broj nukleona. Za precizan račun relativne atomske mase uzmi zadane relativne izotopne mase i udjele izotopa u uzorku.',

  theory: [
    {
      heading: 'Izotopi i njihova svojstva',
      content:
        'Izotopi imaju jednak broj protona, a različit broj neutrona. U neutralnim atomima istoga elementa jednak je broj elektrona pa su im kemijska svojstva slična. Razlika u masi može utjecati na brzinu reakcije. Usporedi ³⁵Cl i ³⁷Cl.',
      table: {
        headers: ['Izotop klora', 'Z', 'A', 'N', 'Prirodna zastupljenost'],
        rows: [
          ['³⁵Cl', '17', '35', '18', '75.77%'],
          ['³⁷Cl', '17', '37', '20', '24.23%'],
        ],
      },
    },
    {
      heading: 'Relativna atomska masa',
      content:
        'Relativna atomska masa uzorka ponderirani je prosjek relativnih izotopnih masa. Za svaki izotop pomnoži njegov množinski udio s relativnom izotopnom masom i zbroji doprinose. Ako su zadani samo maseni brojevi, njima se možeš poslužiti za približan izračun. Rezultat je bez mjerne jedinice.',
      table: null,
    },
    {
      heading: 'Izobari vs. izotopi',
      content:
        'Izotopi: isti Z, različiti A (npr. ¹²C i ¹⁴C). Izobari: isti A, različiti Z (npr. ⁴⁰Ca i ⁴⁰Ar — oba imaju A=40, ali različit broj protona i to su različiti elementi).',
      table: null,
    },
  ],

  maturaPattern:
    'Izotopi dolaze najčešće u zadacima izračuna relativne atomske mase (dani su postoci izotopa, treba izračunati Ar) ili obratno — dan je Ar i jedan izotop, treba naći drugi. Ponekad kao teorijsko pitanje: "Što su izotopi?" ili "Razlikuju li se izotopi kemijskim ponašanjem?"',

  taskPatterns: [
    {
      pattern: 'Napiši oznaku atoma X s nabojem +2, Z=20, N=20.',
      howToSolve: 'A = Z+N = 20+20 = 40. Oznaka: ₂₀⁴⁰Ca²⁺. Elektroni = 20−2=18.',
    },
    {
      pattern: 'Izračunaj relativnu atomsku masu iz dviju relativnih izotopnih masa i njihovih postotnih zastupljenosti.',
      howToSolve: 'Podijeli svaki postotak sa 100. Provjeri je li zbroj udjela 1, zatim svaki udio pomnoži s pripadnom relativnom masom i zbroji umnoške.',
    },
    {
      pattern: 'Dan je Ar i jedan izotop — nađi zastupljenost.',
      howToSolve: 'Neka je x zastupljenost prvog izotopa (kao decimala). Drugi ima zastupljenost (1−x). Postavi jednadžbu: Ar = x·m₁ + (1−x)·m₂, riješite za x.',
    },
  ],

  shortcuts: [
    'Za izotope usporedi Z i A. Jednak Z uz različit A otkriva izotope.',
    'Maseni broj A je cijeli broj. Relativnu atomsku masu dobivaš ponderiranjem relativnih izotopnih masa.',
                                                                                                        'Udjele pretvori iz postotaka samo kad su tako zadani.',
    '⚠️ Izobari ≠ Izotopi! Izobari = isti A, različiti Z (različiti elementi!)',
  ],

  formulas: [
    {
      label: 'Maseni broj',
      formula: 'A = Z + N',
      desc: 'Protoni plus neutroni daju maseni broj',
    },
    {
      label: 'Relativna atomska masa (dva izotopa)',
      formula: 'Ar = x₁ · mᵣ₁ + x₂ · mᵣ₂',
      desc: 'xᵢ je množinski udio izotopa, a mᵣᵢ njegova relativna izotopna masa. Zbroj svih udjela iznosi 1.',
    },
    {
      label: 'Masena jedinica',
      formula: '1 u ≈ 1,66054 × 10⁻²⁷ kg',
      desc: 'Definirana kao 1/12 mase atoma ¹²C',
    },
  ],

  tasks: [
    {
      q: 'U uzorku klora nalazi se 75,77 % atoma ³⁵Cl i 24,23 % atoma ³⁷Cl. Relativne izotopne mase redom su 34,969 i 36,966. Izračunaj relativnu atomsku masu na dvije decimale.',
      steps: [
        'Pretvori postotke u množinske udjele 0,7577 i 0,2423.',
        'Provjeri zbroj udjela. Dobivaš 0,7577 + 0,2423 = 1.',
        'Ar = 0,7577 × 34,969 + 0,2423 × 36,966 = 35,4528731.',
        'Zaokruži tek konačni rezultat. Uporabom masenih brojeva 35 i 37 dobio bi grublju procjenu 35,4846.',
      ],
      answer: 'Ar(Cl) ≈ 35,45',
    },
    {
      q: 'Za uzorak bora vrijedi Ar(B) = 10,81. Procijeni udjele izotopa ¹⁰B i ¹¹B tako da njihove relativne mase približno izjednačiš s masenim brojevima.',
      steps: [
        'Neka je x = udio ¹⁰B (kao frakcija), tada je udio ¹¹B = (1 − x)',
        'Jednadžba: 10.81 = x · 10 + (1−x) · 11',
        '10.81 = 10x + 11 − 11x',
        '10.81 − 11 = −x → x = 0.19',
        'Udio ¹⁰B = 19%, udio ¹¹B = 81%',
      ],
      answer: 'Udio ¹⁰B ≈ 19%, udio ¹¹B ≈ 81%',
    },
  ],

  mistakes: [
    '❌ Postotnu zastupljenost upisati umjesto udjela. Uvrsti 0,7577 za 75,77 %.',
    '❌ Zamijeniti izotope i izobare. Izobari imaju jednak A i različit Z.',
    '❌ Zaokruživati prije posljednjega koraka. Zadrži preciznost dok ne izračunaš zbroj.',
    '❌ Zaključiti da izotopi imaju različit broj protona zato što se razlikuju po masi.',
  ],

  quiz: [
    {
      q: 'Koji par atoma predstavlja izotope?',
      opts: ['₆¹²C i ₇¹⁴N', '₆¹²C i ₆¹⁴C', '₁₈⁴⁰Ar i ₂₀⁴⁰Ca', '₁₇³⁵Cl i ₁₇³⁵Cl'],
      answer: 1,
      exp: '₆¹²C i ₆¹⁴C: isti Z=6 (oba su ugljik), ali A=12 i A=14 — to su izotopi.',
    },
    {
      q: 'Procijeni Ar iz masenih brojeva za uzorak s 69,2 % atoma ⁶³X i 30,8 % atoma ⁶⁵X. Zaokruži na jednu decimalu.',
      opts: ['63', '64', '63,6', '65'],
      answer: 2,
      exp: 'Ponderiranjem masenih brojeva dobivamo 0,692 × 63 + 0,308 × 65 = 63,616. Procjena na jednu decimalu iznosi 63,6.',
    },
    {
      q: 'Zašto relativna atomska masa prirodnog klora iznosi približno 35,45?',
      opts: [
        'Jer klor ima posebnu građu atoma',
        'Jer je masa elektrona uključena u izračun',
        'Jer je Ar ponderirani prosjek masa prirodnih izotopa',
        'Jer su maseni brojevi izotopa uvijek decimalni',
      ],
      answer: 2,
      exp: 'Atomi ³⁵Cl zastupljeniji su od atoma ³⁷Cl pa je ponderirani prosjek bliži relativnoj masi lakšeg izotopa.',
    },
  ],

  ultraSummary: [
    'Izotopi: isti Z, različiti N i A — kemijski gotovo identični',
    'A = Z + N; N = A − Z',
    'Ar je zbroj umnožaka množinskih udjela i relativnih izotopnih masa.',
    'Izobari: isti A, različiti Z — sasvim različiti elementi!',
    '1 u ≈ 1.66 × 10⁻²⁷ kg (referentna masa atoma ¹²C)',
  ],

  connections: [
    { topic: 'Građa atoma', why: 'Definicija Z, A i N je preduvjet za razumijevanje izotopa' },
    { topic: 'Elektronska konfiguracija', why: 'Izotopi imaju isti Z → isti elektroni → ista konfiguracija' },
    { topic: 'Količina tvari (mol)', why: 'Ar se koristi za izračun molarnih masa M = Ar g/mol' },
    { topic: 'Nuklearne reakcije', why: 'Radioaktivni izotopi (npr. ¹⁴C, ²³⁵U) — primjena u datiranju i energetici' },
  ],

  nextStep: { slug: 'elektronska-konfiguracija', title: 'Elektronska konfiguracija' },
}

// ─── Poglavlje 3: Elektronska konfiguracija ─────────────────────────────────
const elektronskiKonfiguracija = {
  slug: 'elektronska-konfiguracija',
  title: 'Elektronska konfiguracija',
  subtitle: 'Ljuske, podljuske i raspoređivanje elektrona',
  duration: '22 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 3,

  mustKnow: [
    'Elektroni se nalaze u ljuskama (K,L,M,N...) i podljuskama (s,p,d,f)',
    'Aufbauov princip: elektroni popunjavaju orbitale od najniže energije naviše',
    'Paulijev princip isključenja: u jednoj orbitali max 2 elektrona, suprotnih spinova',
    'Hundovo pravilo vrijedi za orbitale jednake energije. Svaku najprije zaposjedne po jedan elektron paralelna spina, zatim slijedi sparivanje.',
    'Okvirni redoslijed popunjavanja u neutralnim atomima je 1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p.',
    'U glavnim skupinama valentni elektroni zauzimaju vanjsku ljusku atoma.',
  ],

  quickConcept:
    'Kako iz konfiguracije prepoznati svojstva natrija? U neutralnom atomu natrija rasporedi 11 elektrona. Zapis 1s²2s²2p⁶3s¹ pokazuje da je u vanjskoj ljusci samo jedan elektron. Gubitkom tog elektrona nastaje Na⁺ s istim rasporedom elektrona kao u atomu neona. Takve su čestice izoelektronske. I ion F⁻ ima deset elektrona (9 + 1), ali u njegovoj jezgri ostaje devet protona.',

  theory: [
    {
      heading: 'Ljuske i podljuske',
      content:
        'Prva ljuska ima samo podljusku s, druga s i p, treća s, p i d, a četvrta još i f. Te podljuske imaju redom 1, 3, 5 i 7 orbitala. Svaka orbitala može primiti dva elektrona suprotnih spinova. Zato druga ljuska prima 2 × (1 + 3) = 8 elektrona. Najveći je kapacitet ljuske 2n².',
      table: {
        headers: ['Ljuska', 'n', 'Podljuske', 'Max elektrona', '2n²'],
        rows: [
          ['K', '1', '1s', '2', '2'],
          ['L', '2', '2s, 2p', '8', '8'],
          ['M', '3', '3s, 3p, 3d', '18', '18'],
          ['N', '4', '4s, 4p, 4d, 4f', '32', '32'],
        ],
      },
    },
    {
      heading: 'Redoslijed punjenja orbitala (Aufbau)',
      content:
        'U kaliju i kalciju popunjava se 4s prije 3d. Relativne energije orbitala mijenjaju se s brojem protona i rasporedom elektrona. Krom i bakar odstupaju od jednostavnoga predviđanja. U osnovnom stanju Cr ima konfiguraciju [Ar]3d⁵4s¹, a Cu [Ar]3d¹⁰4s¹.',
      table: null,
    },
    {
      heading: 'Valentni elektroni i kemijsko ponašanje',
      content:
        'Valencijski elektroni = elektroni u zadnjoj popunjenoj ljusci (za glavne grupe). Oni određuju: koliko veza element može tvoriti, hoće li dati ili primiti elektrone, položaj u Periodnom sustavu (grupe 1-18). Primjer: O (Z=8) = 1s²2s²2p⁴ → u 2. ljusci ima 6 valencijskih elektrona (2+4).',
      table: null,
    },
  ],

  maturaPattern:
    'Uvježbaj zapis konfiguracije atoma i iona, brojanje valentnih elektrona i određivanje položaja u periodnom sustavu. Za provjeru zbroji eksponente. Za Fe³⁺ zbroj mora biti 26 − 3 = 23.',

  taskPatterns: [
    {
      pattern: 'Zapiši konfiguraciju za element Z=n (neutralan atom)',
      howToSolve: 'Upiši Z elektrona redom po Aufbau principu: 1s²2s²2p⁶3s²3p⁶4s²3d¹⁰... dok ne iskoristiš sve elektrone.',
    },
    {
      pattern: 'Zapiši konfiguraciju za ion X^(n+) ili X^(n-)',
      howToSolve: 'Zapiši konfiguraciju atoma. Za kation željeza prvo ukloni elektrone iz 4s, a potom iz 3d ako to naboj zahtijeva. Za anion dodaj onoliko elektrona koliko pokazuje apsolutna vrijednost naboja.',
    },
    {
      pattern: 'Iz konfiguracije odredi grupu i periodu u PS',
      howToSolve: 'U glavnim skupinama najviši zaposjednuti n atoma u osnovnom stanju daje periodu. Za [Ne]3s²3p⁴ to je 3. perioda. Šest valentnih elektrona u p-bloku upućuje na 10 + 6 = 16. skupinu.',
    },
  ],

  shortcuts: [
    '🎯 Najčešće konfiguracije na maturi: H(1), He(2), Li(3), C(6), N(7), O(8), Na(11), Mg(12), Al(13), Si(14), P(15), S(16), Cl(17), Ar(18), K(19), Ca(20)',
    '⚡ Atomi 1. i 2. skupine imaju jedan odnosno dva valentna elektrona. Za skupine 13–18 oduzmi 10 od broja skupine. Iznimka je helij s dva elektrona.',
    '🔵 U skraćenom zapisu zamijeni početni dio oznakom plemenitog plina u uglatim zagradama. Primjer za Ca je [Ar]4s².',
    '⚠️ Pri nastanku Fe²⁺ atom željeza gubi oba elektrona iz 4s.',
  ],

  formulas: [
    {
      label: 'Max elektrona u ljusci n',
      formula: 'Nₘₐₓ = 2n²',
      desc: 'K(n=1): 2, L(n=2): 8, M(n=3): 18, N(n=4): 32',
    },
    {
      label: 'Kapaciteti podljuski',
      formula: 's:2e / p:6e / d:10e / f:14e',
      desc: 'Svaka orbitala max 2 elektrona: s ima 1, p ima 3, d ima 5, f ima 7 orbitala',
    },
  ],

  tasks: [
    {
      q: 'Zapiši elektronsku konfiguraciju atoma klora (Z = 17). Je li ion Cl⁻ izoelektronski s atomom argona (Z = 18)?',
      steps: [
        'Trebamo rasporediti 17 elektrona',
        '1s² → raspoređena 2 elektrona, ostaje 15',
        '2s² → ukupno 4, ostaje 13',
        '2p⁶ → ukupno 10, ostaje 7',
        '3s² → ukupno 12, ostaje 5',
        '3p⁵ → ukupno 17. Ion Cl⁻ prima još jedan elektron u 3p. Sada ima 18 elektrona, kao Ar, i završetak 3s²3p⁶.',
      ],
      answer: '1s²2s²2p⁶3s²3p⁵ ili [Ne]3s²3p⁵ — 7 valentnih elektrona. Cl⁻ i Ar jesu izoelektronski, a neutralni Cl i Ar nisu.',
    },
    {
      q: 'Zapiši konfiguraciju iona Fe³⁺ (Z=26).',
      steps: [
        'Neutralni Fe (Z=26): 1s²2s²2p⁶3s²3p⁶4s²3d⁶',
        'Za Fe³⁺ treba ukloniti tri elektrona, prvo iz 4s.',
        'Ukloni 4s² (2 elektrona), pa još 1 iz 3d',
        'Fe³⁺: 1s²2s²2p⁶3s²3p⁶3d⁵ ili [Ar]3d⁵',
      ],
      answer: '[Ar]3d⁵ — napola popunjena 3d podljuska (posebna stabilnost)',
    },
    {
      q: 'Koji element ima konfiguraciju [Ne]3s²3p⁶? U kojoj je grupi i periodi?',
      steps: [
        '[Ne] = 1s²2s²2p⁶ (10 elektrona)',
        '3s²3p⁶ = još 8 elektrona → ukupno 18 elektrona → Z=18',
        'Z=18 → Argon (Ar) — plemeniti plin',
        'Zadnja ljuska: 3 → 3. perioda',
        'Valencijski elektroni: 3s²3p⁶ = 8 → 18. grupa (VIII A, plemeniti plinovi)',
      ],
      answer: 'Argon (Ar), 3. perioda, 18. grupa — popunjene podljuske 3s i 3p, prazna 3d',
    },
  ],

  mistakes: [
    '❌ Zamjena redoslijeda zapisivanja i broja elektrona. Zapisi [Ar]3d²4s² i [Ar]4s²3d² opisuju istu konfiguraciju titana.',
    '❌ Uklanjanje elektrona iz 3d dok u atomu željeza još ima elektrona u 4s.',
    '❌ Pisanje 2p⁸ — p-podljuska prima maks. 6 elektrona!',
    '❌ Sparivanje elektrona u jednoj orbitali dok je druga orbitala iste podljuske prazna.',
    '❌ Miješanje broja valentnih elektrona s brojem ljuski',
  ],

  quiz: [
    {
      q: 'Koja je elektronska konfiguracija atoma sumpora (Z=16)?',
      opts: [
        '1s²2s²2p⁶3s²3p⁴',
        '1s²2s²2p⁶3s²3p⁶',
        '1s²2s²2p⁶3s⁴3p²',
        '1s²2s²2p⁴3s²3p⁴',
      ],
      answer: 0,
      exp: '16 elektrona: 1s²(2)+2s²(4)+2p⁶(10)+3s²(12)+3p⁴(16). 4 valentna elektrona u 3p.',
    },
    {
      q: 'Koliko valencijskih elektrona ima fosfor (Z=15)?',
      opts: ['3', '5', '6', '15'],
      answer: 1,
      exp: 'P: 1s²2s²2p⁶3s²3p³. Valentni elektroni = 3s²+3p³ = 2+3 = 5. Stoga P je u 15. grupi (V.A).',
    },
    {
      q: 'Koji plemeniti plin ima konfiguraciju 1s²2s²2p⁶3s²3p⁶?',
      opts: ['Ne', 'He', 'Ar', 'Kr'],
      answer: 2,
      exp: 'Brojimo elektrone: 2+2+6+2+6 = 18. Z=18 je Argon (Ar).',
    },
  ],

  ultraSummary: [
    'Redoslijed punjenja: 1s→2s→2p→3s→3p→4s→3d→4p...',
    'Max u ljusci n: 2n² | Max u podljuski: s=2, p=6, d=10, f=14',
    'Za glavne skupine prebroji elektrone u vanjskoj ljusci atoma.',
    'Usporedi broj elektrona s brojem protona. Manjak elektrona označuje kation, višak anion.',
    '⚠️ Fe²⁺ ima konfiguraciju [Ar]3d⁶, a Fe³⁺ ima [Ar]3d⁵.',
  ],

  connections: [
    { topic: 'Periodni sustav', why: 'Konfiguracija vanjske ljuske otkriva položaj elementa glavne skupine.' },
    { topic: 'Kemijske veze', why: 'Valentni elektroni sudjeluju u tvorbi svih vrsta kemijskih veza' },
    { topic: 'Ionizacijska energija', why: 'Energija potrebna za odvajanje elektrona ovisi o konfiguraciji' },
    { topic: 'Oksidacijski broj', why: 'Tipični oksidacijski brojevi elementa su određeni valentnim elektronima' },
  ],

  nextStep: { slug: 'periodni-sustav', title: 'Periodni sustav' },
}

// ─── Poglavlje 4: Periodni sustav ───────────────────────────────────────────
const periodniSustav = {
  slug: 'periodni-sustav',
  title: 'Periodni sustav elemenata',
  subtitle: 'Periode, grupe, blokovi i periodičnost svojstava',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 4,

  mustKnow: [
    'PS: elementi poredani po rastućem atomskom broju Z',
    'Perioda je vodoravni redak. U glavnim skupinama određuje je najviša zaposjednuta energijska razina neutralnog atoma u osnovnom stanju.',
    'Skupina je okomiti stupac. Sličan raspored valentnih elektrona pomaže objasniti srodna svojstva elemenata.',
    'Blokovi s, p, d i f povezani su s vrstom podljuske koja se popunjava. Helij je u 18. skupini i pripada bloku s.',
    'Polumjer atoma uglavnom raste niz skupinu, a u periodi se slijeva nadesno uglavnom smanjuje.',
    'Elektronegativnost i prva energija ionizacije načelno rastu prema gornjem desnom dijelu periodnoga sustava.',
  ],

  quickConcept:
    'Natrij i kalij imaju po jedan elektron u vanjskoj ljusci. U kaliju se on nalazi dalje od jezgre i jače je zasjenjen unutarnjim elektronima. Zato ga je lakše ukloniti. Uspoređuj neutralne atome u osnovnom stanju.',

  theory: [
    {
      heading: 'Grupe i periode',
      content:
        'Periodni sustav ima sedam perioda i osamnaest skupina. Elementi glavnih skupina imaju valentne elektrone u podljuskama s ili s i p. Helij s konfiguracijom 1s² ima popunjenu prvu ljusku i pripada plemenitim plinovima.',
      table: {
        headers: ['Blok', 'Grupe (IUPAC)', 'Primjeri', 'Tip'],
        rows: [
          ['s-blok', '1, 2 i He', 'H, He, Li, Mg', 'Uključuje vodik i helij'],
          ['p-blok', '13–18 bez He', 'B, C, Al, F, Ne', 'Metali, polumetali i nemetali'],
          ['d-blok', '3–12', 'Fe, Cu, Mn', 'Metali'],
          ['f-blok', '—', 'La-Lu, Ac-Lr', 'Lantanidi i aktinidi'],
        ],
      },
    },
    {
      heading: 'Periodičnost svojstava',
      content:
        'U istoj periodi sve veći naboj jezgre uglavnom jače privlači elektrone vanjske ljuske. Polumjer se smanjuje, a za uklanjanje elektrona iz izoliranoga plinovitog atoma u pravilu treba više energije. Prva energija ionizacije ima iznimke. U aluminiju se uklanja elektron iz podljuske 3p, pa je potrebna manja energija nego za elektron 3s u magneziju.',
      table: null,
    },
    {
      heading: 'Privlačenje elektrona u vezi i prihvat elektrona',
      content:
        'Elektronegativnost opisuje koliko atom u vezi privlači zajedničke elektrone. Afinitet prema elektronu ovdje izražavamo kao energiju oslobođenu kada izolirani plinoviti atom primi elektron. Ako je u zadatku zadana promjena energije sustava, oslobađanje energije ima negativan predznak. Halogenima nedostaje jedan elektron do okteta. Fluor je elektronegativniji od klora, ali klor pri prihvatu elektrona oslobađa više energije. U maloj fluorovoj podljusci 2p dodani elektron jače se odbija od ostalih elektrona nego u prostranijoj klorovoj podljusci 3p.',
      table: null,
    },
  ],

  maturaPattern:
    'Na maturi: (1) Iz elektronske konfiguracije odrediti grupu i periodu, (2) Objasniti trend atomskog radijusa ili ionizacijske energije, (3) Usporediti reaktivnost elemenata (koji je reaktivniji metal: Li ili K?), (4) Identificirati element iz opisa (element 3. periode, VI. grupe = S).',

  taskPatterns: [
    {
      pattern: 'Iz konfiguracije [Ar]4s²3d⁵ odredi grupu i periodu.',
      howToSolve: 'Zadnja ljuska je 4 → 4. perioda. Valentni elektroni za d-metale = 3d+4s = 5+2=7 → 7. grupa (VII B).',
    },
    {
      pattern: 'Koji je reaktivniji metal: Na ili K?',
      howToSolve: 'Kalij je u prvoj skupini ispod natrija. Njegov se elektron 4s lakše uklanja nego elektron 3s u natriju. Kalij stoga burnije reagira s vodom.',
    },
  ],

  shortcuts: [
    'Za glavne skupine odredi najviši zaposjednuti glavni kvantni broj neutralnog atoma.',
    'U bloku p broju valentnih elektrona dodaj 10 za broj skupine.',
    'Alkalijski metali sve burnije reagiraju s vodom od litija prema kaliju.',
    'Oksidacijska sposobnost halogena opada u nizu F₂, Cl₂, Br₂, I₂.',
  ],

  formulas: [
    {
      label: 'Perioda elementa glavne skupine',
      formula: 'perioda = najveći zaposjednuti n u neutralnom atomu u osnovnom stanju',
      desc: 'Primjer: 1s²2s²2p⁶3s²3p⁴ → zadnja ljuska je 3 → 3. perioda',
    },
    {
      label: 'Grupa iz konfiguracije',
      formula: 'Za p-blok vrijedi skupina = 10 + broj valentnih elektrona',
      desc: 'Sumpor ima konfiguraciju [Ne]3s²3p⁴. Šest valentnih elektrona svrstava ga u 16. skupinu. U bloku s broj skupine odgovara broju valentnih elektrona, osim helija u 18. skupini.',
    },
  ],

  tasks: [
    {
      q: 'Element ima konfiguraciju 1s²2s²2p⁶3s²3p⁴. Koji je element? Koja je perioda i koja je grupa?',
      steps: [
        'Ukupno elektrona: 2+2+6+2+4 = 16 → Z=16 → Sumpor (S)',
        'Zadnja ljuska = 3 → 3. perioda',
        'Valencijski elektroni: 3s²+3p⁴ = 2+4 = 6 → 16. grupa (VI A, stara notacija)',
      ],
      answer: 'Sumpor (S), 3. perioda, 16. (VI A) grupa',
    },
    {
      q: 'Poredaj po rastućem atomskom radijusu: O, S, Se.',
      steps: [
        'Svi su u 16. grupi (VI A)',
        'Idu prema dolje u grupi: O (period 2) < S (period 3) < Se (period 4)',
        'Što niže u grupi, više ljuski, manji utjecaj jezgre na valentne elektrone → veći atom',
      ],
      answer: 'O < S < Se (atomski radijus raste prema dolje u grupi)',
    },
  ],

  mistakes: [
    '❌ Miješanje periode i grupe (period = red, grupa = stupac)',
    '❌ Zaključiti da jedan trend reaktivnosti vrijedi za sve metale i sve reakcije.',
    '❌ Za d-metale: valencijske elektrone računati samo iz 4s (zanemariti 3d)',
    '❌ Reći da plemeniti plinovi nemaju valentnih elektrona — imaju 8 (osim He koji ima 2)',
  ],

  quiz: [
    {
      q: 'Element s konfiguracijom [Ne]3s¹ je u kojoj grupi i periodi?',
      opts: ['1. grupa, 2. perioda', '1. grupa, 3. perioda', '2. grupa, 3. perioda', '11. grupa, 3. perioda'],
      answer: 1,
      exp: 'Najviši zaposjednuti n je 3. Jedan elektron u podljusci 3s iza neonske konfiguracije odgovara natriju u prvoj skupini.',
    },
    {
      q: 'Koji trend atomskog radijusa je točan?',
      opts: [
        'Raste s lijeva na desno u periodi',
        'Smanjuje se prema dolje u grupi',
        'Raste prema dolje u grupi',
        'Ne mijenja se unutar iste periode',
      ],
      answer: 2,
      exp: 'Prema dolje u grupi se dodaju ljuske koje su sve dalje od jezgre → radijus raste.',
    },
    {
      q: 'Usporedi F i Cl. Koji atom jače privlači elektrone u vezi, a koji oslobađa više energije kad kao slobodan atom primi elektron?',
      opts: ['Cl u oba slučaja', 'F u oba slučaja', 'Cl u vezi, F pri prihvatu elektrona', 'F u vezi, Cl pri prihvatu elektrona'],
      answer: 3,
      exp: 'Fluor je elektronegativniji. Klor ima veći afinitet prema elektronu prema dogovoru o oslobođenoj energiji. Pri primitku dodatnog elektrona odbijanje u tijesnoj fluorovoj podljusci 2p jače je nego u klorovoj 3p.',
    },
  ],

  ultraSummary: [
    'Perioda je redak, a skupina stupac. Sumpor sa šest valentnih elektrona pripada 16. skupini.',
    'Helij pripada bloku s i 18. skupini.',
    'Polumjer atoma u pravilu raste niz skupinu i smanjuje se duž periode.',
    'Prihvat elektrona i privlačenje elektrona u vezi opisuju različita svojstva.',
    'Prva energija ionizacije uglavnom raste duž periode. Iznimku pokazuju Mg i Al.',
  ],

  connections: [
    { topic: 'Elektronska konfiguracija', why: 'Iz konfiguracije direktno čitamo grupu i periodu' },
    { topic: 'Kemijske veze', why: 'Razlika elektronegativnosti određuje vrstu veze (ionska/kovalentna)' },
    { topic: 'Oksidacijski broj', why: 'Tipični oksidacijski brojevi su vezani za grupu elementa' },
    { topic: 'Reaktivnost metala', why: 'Niz aktivnosti metala prati trend elektronegativnosti u PS' },
  ],

  nextStep: { slug: 'kemijske-veze', title: 'Kemijske veze' },
}

// ─── Poglavlje 5: Kemijske veze ─────────────────────────────────────────────
const kemijskeVeze = {
  slug: 'kemijske-veze',
  title: 'Kemijske veze',
  subtitle: 'Ionska, kovalentna i metalna veza — teorija i prepoznavanje',
  duration: '25 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 5,

  mustKnow: [
    'Ionska veza nastaje elektrostatskim privlačenjem suprotno nabijenih iona.',
    'U kovalentnoj vezi atomi dijele elektronske parove. Tako nastaju molekule ili mrežaste strukture poput dijamanta.',
    'Metalna veza: umreženi kationi metala + slobodni elektroni (elektronski oblak)',
    'Razlika elektronegativnosti služi za procjenu polarnosti veze. Brojčane granice u školskim primjerima samo su približne.',
    'U vodi se vodikova veza uspostavlja između atoma H jedne molekule i slobodnoga elektronskog para na atomu O druge molekule.',
    'Lewisova struktura: prikazuje sve valentne elektrone i veze u molekuli',
  ],

  quickConcept:
    'Usporedi Cl₂, HCl i NaCl. U molekuli klora oba atoma jednako privlače zajednički elektronski par. U klorovodiku par je pomaknut prema kloru. U kristalu natrijeva klorida nalaze se ioni Na⁺ i Cl⁻ pa promatramo privlačenje suprotnih naboja u rešetki.',

  theory: [
    {
      heading: 'Ionska veza',
      content:
        'U kristalu NaCl izmjenjuju se ioni Na⁺ i Cl⁻. U čvrstom stanju ne mogu se slobodno kretati pa kristal ne vodi električnu struju. U talini i vodenoj otopini pokretljivi ioni prenose naboj. Ionski spojevi mogu sadržavati i višeatomne ione. U NH₄Cl veza između iona je ionska, a veze N–H unutar amonijeva iona su kovalentne.',
      table: null,
    },
    {
      heading: 'Kovalentna veza',
      content:
        'Zajednički elektronski par privlače obje jezgre. Jednostruka veza ima jednu σ-vezu, dvostruka jednu σ-vezu i jednu π-vezu, a trostruka jednu σ-vezu i dvije π-veze. Što se elektronegativnosti više razlikuju, to je raspodjela elektrona u vezi neravnomjernija. Za procjenu polarnosti cijele molekule moraš uzeti u obzir i prostorni raspored veza.',
      table: {
        headers: ['Vrsta veze', 'Približna ΔEN', 'Primjer', 'Tumačenje'],
        rows: [
          ['Nepolarna kovalentna', 'ispod 0,4', 'H₂, Cl₂', 'U istovrsnim parovima ΔEN je nula'],
          ['Polarna kovalentna', 'od 0,4 do 1,7', 'HCl, veza C=O u CO₂', 'Par je pomaknut prema elektronegativnijem atomu'],
          ['Pretežno ionska', 'iznad 1,7', 'NaCl, MgO, KBr', 'Privlačenje iona u kristalu'],
        ],
      },
    },
    {
      heading: 'Metalna veza i međumolekulske sile',
      content:
        'U metalu delokalizirani elektroni omogućuju električnu vodljivost. Među molekulama djeluju Londonove disperzijske sile, koje obično jačaju s polarizabilnošću. U vodi se između molekula uspostavljaju i vodikove veze pa voda ima više vrelište od H₂S.',
      table: null,
    },
  ],

  maturaPattern:
    'Na maturi najčešće: (1) Odredi vrstu veze između zadanih elemenata (koristeći ΔEN ili položaj u PS), (2) Nacrtaj Lewisovu strukturu molekule (H₂O, CO₂, NH₃, N₂...), (3) Razloži zašto su svojstva tvari takva kakva jesu (visoko vrelište vode → vodikova veza), (4) Usporedi energije i duljine veza (trostruka veza: kraća i jača od dvostruke).',

  taskPatterns: [
    {
      pattern: 'Zadane su formule tvari — odredi vrstu kemijske veze.',
      howToSolve: 'Najprije prepoznaj čestice u tvari. Za vezu među atomima izračunaj razliku elektronegativnosti i provjeri slaže li se procjena s građom tvari. Ako zadatak daje svoje granice, primijeni ih.',
    },
    {
      pattern: 'Nacrtaj Lewisovu strukturu vodene molekule.',
      howToSolve: 'O ima 6 val. e⁻. Svaki H ima 1 val. e⁻. Ukupno 8 e⁻. O tvori 2 veze s H (2×2=4 e⁻ u vezama). Preostaje 4 e⁻ → 2 slobodna para na O. Kut H-O-H ≈ 104.5°.',
    },
    {
      pattern: 'Zašto H₂O ima neobično visoko vrelište?',
      howToSolve: 'Za odvajanje molekula vode treba svladati privlačne sile među njima, uključujući vodikove veze. Pri vrenju ostaju očuvane kovalentne veze O–H u molekulama.',
    },
  ],

  shortcuts: [
    'U NaCl provjeri jesu li ioni pokretljivi prije nego što zaključiš vodi li uzorak struju.',
    'Za kovalentnu vezu prepoznaj zajedničke elektronske parove.',
    'Procjena za ove primjere ide od nepolarne veze ispod 0,4 preko polarne od 0,4 do 1,7 do pretežno ionske iznad 1,7.',
    'Pri traženju vodikovih veza provjeri postoji li uz skupinu O–H, N–H ili F–H i odgovarajući slobodni elektronski par.',
  ],

  formulas: [
    {
      label: 'Razlika elektronegativnosti i vrsta veze',
      formula: 'ΔEN = |EN(A) − EN(B)|',
      desc: 'U ovoj procjeni ΔEN < 0,4 označava nepolarnu kovalentnu vezu, od 0,4 do 1,7 polarnu kovalentnu, a iznad 1,7 pretežno ionsku. Stvarna se svojstva mijenjaju postupno.',
    },
    {
      label: 'Broj kovalentnih veza atoma',
      formula: 'Za neutralne atome C, N, O i F s oktetom i bez formalnog naboja zbroj redova veza iznosi 8 − broj valentnih elektrona.',
      desc: 'C: 4 veze, N: 3 veze, O: 2 veze, F/Cl: 1 veza (H: 1 veza)',
    },
  ],

  tasks: [
    {
      q: 'Procijeni vrstu veze u NaCl, Cl₂, HCl i MgO. Upotrijebi zaokružene elektronegativnosti Na 0,9, Cl 3,0, H 2,1, Mg 1,2 i O 3,5.',
      steps: [
        'NaCl: Na je metal (gr.1), Cl je nemetal → ionska veza. ΔEN = |0,9−3,0| = 2,1 > 1,7 ✓',
        'Cl₂: Cl + Cl, isti element → ΔEN = 0 → nepolarna kovalentna veza',
        'HCl: H (EN=2,1) + Cl (EN=3,0) → ΔEN = 0,9 → polarna kovalentna veza',
        'MgO: Mg je metal, O je nemetal → ionska veza. ΔEN = |1,2−3,5| = 2,3 > 1,7 ✓',
      ],
      answer: 'NaCl: ionska; Cl₂: nepolarna kovalentna; HCl: polarna kovalentna; MgO: ionska',
    },
    {
      q: 'Nacrtaj Lewisovu strukturu NH₃ i odredi polarnost.',
      steps: [
        'N ima 5 val. e⁻, svaki H ima 1 val. e⁻, ukupno 5+3=8 val. e⁻',
        'N tvori 3 kovalentne veze s 3 atoma H → 6 e⁻ u vezama',
        'Preostaju 2 e⁻ → 1 slobodni par na N',
        'Tri polarne veze N–H oko dušika tvore trostranu piramidu. Dipolni se momenti zbog takva rasporeda ne poništavaju.',
      ],
      answer: 'NH₃ je polarna molekula oblika trostrane piramide. Na dušiku je jedan slobodni elektronski par.',
    },
  ],

  mistakes: [
    '❌ Svrstati HCl kao ionsku vezu jer "Cl je nemetal koji uzima elektrone" — ΔEN=0,9, dakle polarna kovalentna!',
    '❌ Upotrijebiti granicu 1,7 kao univerzalni zakon. Provjeri vrstu čestica i podatke u zadatku.',
    '❌ Proglasiti svaku vezu koja sadrži vodik vodikovom vezom. Veza O–H u samoj molekuli vode je kovalentna.',
    '❌ Zaboraviti slobodne parove elektrona pri crtanju Lewisove strukture',
    '❌ Miješati polarnost veze s polarnosti molekule (CO₂ ima polarne C=O veze, ali je nepolarna molekula zbog simetrije)',
  ],

  quiz: [
    {
      q: 'Zašto ni N₂ ni CO₂ nemaju trajni dipolni moment?',
      opts: ['Obje molekule imaju samo nepolarne veze', 'Veza u N₂ je nepolarna, a u linearnom CO₂ dipoli veza se poništavaju', 'Obje molekule sadrže ione', 'U obje molekule atomi imaju jednaku elektronegativnost'],
      answer: 1,
      exp: 'U molekuli N₂ jednaki atomi dijele tri elektronska para. Trostruka veza je nepolarna. U CO₂ obje veze C=O su polarne, ali kut O–C–O iznosi 180° pa se njihovi jednaki dipoli suprotnih smjerova poništavaju.',
    },
    {
      q: 'Zašto voda (H₂O) ima neobično visoko vrelište za malu molekulu?',
      opts: [
        'Zbog kovalentnih O–H veza unutar molekule',
        'Zbog ionske naravi molekule',
        'Zbog vodikovih veza između molekula',
        'Zbog metalnih elektrona u vodi',
      ],
      answer: 2,
      exp: 'Između susjednih molekula H₂O postoje vodikove veze (O–H...O). One su jake međumolekulske sile → treba više energije za isparavanje → visoko vrelište.',
    },
    {
      q: 'ΔEN između Na (0,9) i Cl (3,0) je 2,1. Kakva je veza?',
      opts: ['Nepolarna kovalentna', 'Polarna kovalentna', 'Ionska', 'Metalna'],
      answer: 2,
      exp: 'ΔEN = 2,1 > 1,7 → veza je ionska. NaCl je tipična sol s ionskom vezom.',
    },
  ],

  ultraSummary: [
    'Ionsku rešetku drži privlačenje iona suprotnih naboja.',
    'Kovalentna veza može povezivati atome i u molekuli i u kristalnoj mreži.',
    'Za polarnost molekule razmotri polarnost i prostorni raspored svih veza.',
    'U vodi razlikuj kovalentnu vezu O–H od vodikove veze između molekula.',
    'Metalna veza: slobodni elektroni + kationi u rešetki',
  ],

  connections: [
    { topic: 'Periodni sustav', why: 'ΔEN ovisi o položaju u PS; elektronegativnost raste → i ↑' },
    { topic: 'Molekularna geometrija (VSEPR)', why: 'Slobodni parovi i veze određuju oblik molekule' },
    { topic: 'Kiseline i baze', why: 'Ionske veze u solima objašnjavaju disocijaciju u vodi' },
    { topic: 'Redoks reakcije', why: 'Pri nastajanju NaCl iz elemenata natrij otpušta elektrone, a klor ih prima.' },
    { topic: 'Organska kemija', why: 'Kovalentne veze C–C, C–H, C=O temelj su organskih molekula' },
  ],

  nextStep: null, // kraj modula
}

// ─── Export modula ───────────────────────────────────────────────────────────
export const module01TeneljiKemije = {
  slug: 'temelji-kemije',
  title: 'Temelji kemije',
  subtitle: 'Građa atoma, periodni sustav i kemijske veze',
  icon: '⚛️',
  color: '#34d399',
  colorDim: 'rgba(52,211,153,.08)',
  order: 1,
  chapters: [gradaAtoma, atomskiIMaseni, elektronskiKonfiguracija, periodniSustav, kemijskeVeze],
}
