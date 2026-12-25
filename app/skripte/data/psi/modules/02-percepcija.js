// Modul 02: Percepcija (katalog 2026./2027., područje B — kognitivni procesi)

const osjetIPercepcija = {
  slug: 'osjet-i-percepcija',
  title: 'Osjet i percepcija',
  subtitle: 'Kako nastaje doživljaj svijeta i što ga oblikuje',
  duration: '16 min',
  difficulty: 'lako',
  maturaRelevance: 'visoka',
  order: 1,
  katalog: ['B2'],

  mustKnow: [
    'Osjet je najjednostavniji psihički doživljaj, nastao djelovanjem podražaja na osjetni organ',
    'Percepcija je aktivan proces organiziranja i tumačenja osjetnih informacija u smislenu cjelinu',
    'Funkcije percepcije: prepoznavanje (rekognicija) i određivanje položaja (lokalizacija)',
    'Na percepciju utječu fizikalni, fiziološki, psihološki i sociokulturni čimbenici',
    'Psihološki čimbenici: očekivanja, emocije, motivacija i interes, stavovi, iskustvo',
    'Pažnja je selektivna: iz mnoštva podražaja izdvajamo one koji su nam važni',
  ],

  quickConcept:
    'Oko ne radi kao kamera. Osjetni organi šalju dijelove podataka, a mozak iz njih, uz pomoć iskustva i očekivanja, slaže smislenu sliku. Zato dvoje ljudi u istoj prostoriji može doživjeti različite stvari, a oboje uredno vide i čuju.',

  theory: [
    {
      heading: 'Od podražaja do percepcije',
      content:
        'Podražaj (svjetlost, zvučni val, kemijska tvar) djeluje na osjetni organ, živčani impuls putuje u mozak i nastaje osjet: toplo, crveno, glasno. Percepcija taj materijal povezuje i daje mu značenje: „to je vruća pećnica”. Najmanja jačina podražaja koju zamjećujemo zove se apsolutni prag. Kad podražaj dugo traje bez promjene, prestajemo ga zamjećivati; to je osjetna adaptacija, primjerice na miris u prostoriji.',
      table: null,
    },
    {
      heading: 'Čimbenici koji utječu na percepciju',
      content: 'U zadatku prvo pitaj je li uzrok u samom podražaju, u tijelu, u trenutačnom psihičkom stanju ili u kulturi.',
      table: {
        headers: ['Skupina', 'Primjeri', 'Situacija'],
        rows: [
          ['Fizikalni', 'osvjetljenje, kontrast, udaljenost', 'ista stijena izgleda drugačije u podne i u zalazak sunca'],
          ['Fiziološki / biološki', 'oštećenje vida, umor, glad', 'osoba slijepa za boje drugačije vidi semafor'],
          ['Psihološki', 'očekivanje, emocije, interes, stav', 'tko čeka poziv, čini mu se da mobitel vibrira'],
          ['Sociokulturni', 'norme, običaji, uvjerenja sredine', 'isti tetovirani motiv negdje je ukras, a negdje sablazan'],
        ],
      },
    },
    {
      heading: 'Pažnja i selektivnost',
      content:
        'Pažnja je usmjerenost psihičke aktivnosti na određeni sadržaj. U bučnom kafiću pratiš sugovornika, a ipak čuješ kad netko za drugim stolom izgovori tvoje ime. Ta se pojava naziva fenomen koktel-zabave i pokazuje da i sadržaje na koje se ne usmjeravamo djelomično obrađujemo.',
      table: null,
    },
  ],

  maturaPattern:
    'Najčešće se traži imenovanje skupine čimbenika iz kratke priče ili naslova iz medija. U zadatku 41 na drugom roku 2024. trebalo je imenovati tri različita psihološka čimbenika i svaki potkrijepiti dijelom teksta. Pojam osjeta tražio se kao kratak odgovor.',

  taskPatterns: [
    {
      pattern: 'Imenuj tri psihološka čimbenika percepcije i potkrijepi ih tekstom',
      howToSolve: 'Podcrtaj mjesta gdje osoba nešto očekuje, osjeća, želi ili o nečemu već ima mišljenje. To su redom očekivanje, emocija, motivacija/interes i stav.',
    },
    {
      pattern: 'Je li čimbenik fizikalni ili fiziološki?',
      howToSolve: 'Ako bi svatko na tom mjestu doživio isto, uzrok je u podražaju (fizikalni). Ako vrijedi samo za tu osobu zbog stanja njezina tijela, uzrok je fiziološki.',
    },
  ],

  shortcuts: [
    '👁 Osjet = „crveno, okruglo”; percepcija = „jabuka”',
    '🧭 Četiri skupine: FI-FI-PSI-SO (fizikalni, fiziološki, psihološki, sociokulturni)',
    '🍸 Svoje ime u buci → fenomen koktel-zabave, selektivnost pažnje',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Tin čeka prijevoz kući. Bojeći se mraka, grmlje uz cestu na trenutak vidi kao čovjeka. Kako jedva čeka autobus, svaka svjetla u daljini čine mu se autobusom. Imenuj dva psihološka čimbenika i potkrijepi ih.',
      steps: [
        'Strah mijenja doživljaj grmlja → emocije.',
        'Čeka autobus pa ga „vidi” u svakim svjetlima → očekivanje (i motivacija).',
      ],
      answer: 'emocije (grm doživljen kao čovjek) i očekivanje (svjetla doživljena kao autobus)',
    },
    {
      q: 'Objasni razliku između osjeta i percepcije na primjeru limuna.',
      steps: [
        'Osjeti: žuto, kiselo, hrapavo — pojedinačna svojstva.',
        'Percepcija: povezivanje tih osjeta s iskustvom u cjelinu koju prepoznajemo kao limun.',
      ],
      answer: 'osjet je doživljaj pojedinoga svojstva, a percepcija smislena cjelina predmeta',
    },
  ],

  mistakes: [
    '❌ Osjet i percepcija kao sinonimi — percepcija uključuje značenje',
    '❌ Kratkovidnost svrstana u fizikalne čimbenike — ona je obilježje organizma, dakle fiziološki',
    '❌ Kulturna norma proglašena psihološkim čimbenikom — ako vrijedi za cijelu zajednicu, čimbenik je sociokulturni',
  ],

  quiz: [
    {
      q: 'Kako se naziva najjednostavniji psihički doživljaj nastao djelovanjem podražaja na osjetni organ?',
      opts: ['percepcija', 'pažnja', 'osjet', 'predodžba'],
      answer: 2,
      exp: 'Osjet je prvi korak; percepcija ga organizira i daje mu značenje.',
    },
    {
      q: 'Nakon nekoliko minuta u pekari više ne osjećamo miris kruha. Koja je to pojava?',
      opts: ['osjetna adaptacija', 'perceptivna konstantnost', 'selektivna pažnja', 'apsolutni prag'],
      answer: 0,
      exp: 'Osjetljivost se smanjuje pri dugotrajnom, nepromijenjenom podražaju.',
    },
    {
      q: 'Lektorica u jelovniku odmah uočava pravopisne pogreške koje drugi gosti ne primijete. Koji čimbenik djeluje?',
      opts: ['fizikalni', 'biološki', 'sociokulturni', 'psihološki'],
      answer: 3,
      exp: 'Interes i iskustvo osobe pripadaju psihološkim čimbenicima.',
    },
    {
      q: 'Koja funkcija percepcije omogućuje da neki predmet odredimo kao „kišobran”?',
      opts: ['lokalizacija', 'rekognicija', 'adaptacija', 'konvergencija'],
      answer: 1,
      exp: 'Rekognicija je prepoznavanje predmeta; lokalizacija određuje gdje se on nalazi.',
    },
  ],

  ultraSummary: [
    'Podražaj → osjet → percepcija.',
    'Osjet je pojedino svojstvo, percepcija smislena cjelina.',
    'Funkcije: prepoznavanje i lokalizacija.',
    'Čimbenici: fizikalni, fiziološki, psihološki, sociokulturni.',
    'Pažnja bira što će uopće ući u obradu.',
  ],

  connections: [
    { topic: 'Perceptivna organizacija, dubina i gibanje', why: 'Pokazuje po kojim pravilima mozak slaže cjeline' },
    { topic: 'Stavovi, stereotipi i predrasude', why: 'Selektivnost percepcije održava stereotipe' },
  ],
}

const perceptivnaOrganizacija = {
  slug: 'perceptivna-organizacija',
  title: 'Perceptivna organizacija, dubina i gibanje',
  subtitle: 'Geštaltistička načela, znakovi dubine i konstantnost',
  duration: '22 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 2,
  katalog: ['B1', 'B2'],

  mustKnow: [
    'Geštaltisti: cjelina je više od zbroja svojih dijelova',
    'Načela: figura i pozadina, blizina, sličnost, zatvaranje, kontinuitet, simetrija, zajedničko kretanje (sudbina)',
    'Monokularni znakovi dubine djeluju i s jednim okom; binokularni traže oba oka',
    'Binokularni su samo dva: razlika slika na mrežnicama i konvergencija očiju',
    'Perceptivna konstantnost: predmet doživljavamo istim iako se slika na mrežnici mijenja',
    'Prividno gibanje: stroboskopsko (niz sličica) i inducirano (kreće se okolina, a čini se da se kreće predmet)',
  ],

  quickConcept:
    'Mozak ne voli rasute točkice, pa ih automatski grupira. Ono što je blizu, slično ili se zajedno kreće vidi kao jednu cjelinu, a praznine popunjava. Slično radi s prostorom: iz ravne slike na mrežnici, koristeći se znakovima dubine, gradi trodimenzionalni svijet.',

  theory: [
    {
      heading: 'Načela perceptivne organizacije',
      content: 'Za odgovor vrijedan 3 boda uz naziv načela uvijek opiši što se na slici ili u tekstu na temelju njega grupira.',
      table: {
        headers: ['Načelo', 'Objašnjenje', 'Primjer'],
        rows: [
          ['Figura i pozadina', 'jedan dio se ističe, ostalo je podloga', 'bijela slova na crnoj ploči'],
          ['Blizina', 'bliski elementi čine skupinu', 'razmaci između riječi u rečenici'],
          ['Sličnost', 'slični elementi čine skupinu', 'igrači u istim dresovima'],
          ['Zatvaranje', 'nedovršene likove dopunjujemo', 'krug nacrtan isprekidanom crtom'],
          ['Kontinuitet', 'elemente vidimo kao neprekinut niz', 'cesta koja se nastavlja iza kamiona'],
          ['Simetrija', 'simetrične dijelove spajamo u cjelinu', 'dva krila leptira'],
          ['Zajedničko kretanje', 'što se zajedno giba, pripada zajedno', 'jato ptica'],
        ],
      },
    },
    {
      heading: 'Percepcija dubine',
      content:
        'Dva oka gledaju iz malo različitih kutova. Što je predmet bliži, to je razlika slika na mrežnicama veća, a očne se jabučice jače okreću prema nosu. Zato je iglu teže udjenuti s jednim zatvorenim okom. Slikari, koji rade na plohi, mogu koristiti samo monokularne znakove.',
      table: {
        headers: ['Znak', 'Skupina', 'Pravilo'],
        rows: [
          ['Različitost slika na mrežnicama', 'binokularni', 'veća razlika → bliže'],
          ['Konvergencija očiju', 'binokularni', 'oči više skrenute prema nosu → bliže'],
          ['Prekrivanje', 'monokularni', 'predmet koji zaklanja drugi je bliži'],
          ['Relativna veličina', 'monokularni', 'veća slika sličnoga predmeta → bliže'],
          ['Relativna visina', 'monokularni', 'ispod obzora: niže u vidnom polju → bliže; na nebu obratno'],
          ['Linearna perspektiva', 'monokularni', 'usporedne crte se u daljini sastaju'],
          ['Gradijent teksture', 'monokularni', 'jasni detalji → bliže, gušći i sitniji → dalje'],
          ['Paralaksa gibanja', 'monokularni', 'dok se vozimo, bliski predmeti „jure”, daleki se jedva miču'],
        ],
      },
    },
    {
      heading: 'Konstantnost i gibanje',
      content:
        'Prijatelj koji odlazi niz ulicu na mrežnici je sve manji, ali ga ne doživljavamo kao da se smanjuje: to je konstantnost veličine. Postoje i konstantnost oblika, boje i svjetline. Gibanje možemo doživjeti i kad ga nema. Film je niz mirnih sličica koje se brzo izmjenjuju (stroboskopsko gibanje), a kad krene susjedni vlak, na trenutak nam se čini da se kreće naš (inducirano gibanje). Perceptivne varke pokazuju da percepcija nije kopija stvarnosti.',
      table: null,
    },
  ],

  maturaPattern:
    'Gotovo svaki ispit sadrži barem jedan zadatak iz ovoga poglavlja, često uz fotografiju. Zadatak 41 tražio je tri geštaltistička načela (2022. drugi rok i 2023. prvi rok), tri monokularna znaka (2022. prvi rok) i dva binokularna znaka (2025. prvi rok).',

  taskPatterns: [
    {
      pattern: 'Uz sliku: imenuj tri načela i objasni ih',
      howToSolve: 'Pregledaj sliku redom: što je blizu, što je iste boje ili oblika, što se kreće zajedno, što je prekinuto, a vidiš ga cijelo. Uz svako načelo napiši koji dio slike objašnjava.',
    },
    {
      pattern: 'Koji znak dubine omogućuje da je predmet A bliži?',
      howToSolve: 'Ako nešto zaklanja drugo → prekrivanje. Ako su predmeti iste vrste, a različito veliki → relativna veličina. Ako zadatak traži oba oka → konvergencija ili različitost slika.',
    },
  ],

  shortcuts: [
    '👀 BInokularni = DVA oka = DVA znaka: razlika slika i konvergencija',
    '🐦 Jato, povorka, plesna skupina → zajedničko kretanje',
    '🚆 „Čini mi se da idemo, a krenuo je drugi vlak” → inducirano gibanje',
    '🎞 Animirani film → stroboskopsko gibanje',
  ],

  formulas: [],

  tasks: [
    {
      q: 'S tribine gledaš mimohod: tri odvojene skupine svirača, svaka u svojoj boji, usklađeno koračaju. Navedi tri načela perceptivne organizacije zbog kojih vidiš tri orkestra. (3 boda)',
      steps: [
        'Blizina — svirači unutar skupine stoje blizu jedni drugima, a skupine su razmaknute.',
        'Sličnost — članovi iste skupine nose istu boju.',
        'Zajedničko kretanje — koračaju istim smjerom i ritmom.',
      ],
      answer: 'blizina (razmaci), sličnost (boja), zajedničko kretanje (usklađen korak)',
    },
    {
      q: 'Hvataš loptu koja ti leti prema licu. Imenuj i objasni dva binokularna znaka koja ti pomažu.',
      steps: [
        'Različitost slika na mrežnicama: kako se lopta približava, slike lijevoga i desnoga oka sve se više razlikuju.',
        'Konvergencija očiju: očne se jabučice sve više okreću prema korijenu nosa, što mozak koristi kao podatak o udaljenosti.',
      ],
      answer: 'različitost slika na mrežnicama i konvergencija očiju',
    },
  ],

  mistakes: [
    '❌ Paralaksa gibanja svrstana u binokularne znakove — djeluje i s jednim okom',
    '❌ Zatvaranje i kontinuitet zamijenjeni — zatvaranje dopunjuje nedovršeni lik, kontinuitet nastavlja niz ili crtu',
    '❌ Konstantnost pomiješana s adaptacijom — kod adaptacije podražaj prestajemo zamjećivati',
    '❌ Navedeno samo ime načela, bez veze sa slikom — gube se bodovi',
  ],

  quiz: [
    {
      q: 'Vrata doživljavamo pravokutnima i kad su odškrinuta. Koja je to pojava?',
      opts: ['načelo zatvaranja', 'perceptivna konstantnost', 'relativna veličina', 'osjetna adaptacija'],
      answer: 1,
      exp: 'Oblik doživljavamo nepromijenjenim iako se slika na mrežnici mijenja.',
    },
    {
      q: 'Koji je znak dubine binokularan?',
      opts: ['linearna perspektiva', 'paralaksa gibanja', 'prekrivanje', 'konvergencija očiju'],
      answer: 3,
      exp: 'Konvergencija ovisi o zakretanju obaju očiju.',
    },
    {
      q: 'Rub knjige djelomično je skriven iza šalice, a ipak ga vidimo kao jednu ravnu crtu. Koje načelo to omogućuje?',
      opts: ['kontinuitet', 'blizina', 'simetrija', 'zajedničko kretanje'],
      answer: 0,
      exp: 'Crtu doživljavamo kao neprekinuti niz iza prepreke.',
    },
    {
      q: 'Iz automobila stupići uz cestu „jure”, a brda se jedva miču. Koji je to znak dubine?',
      opts: ['relativna visina', 'gradijent teksture', 'paralaksa gibanja', 'inducirano gibanje'],
      answer: 2,
      exp: 'Bliži se predmeti pri kretanju promatrača prividno gibaju brže.',
    },
  ],

  ultraSummary: [
    'Geštalt: cjelina je više od zbroja dijelova.',
    'Figura–pozadina, blizina, sličnost, zatvaranje, kontinuitet, simetrija, zajedničko kretanje.',
    'Binokularni znakovi: razlika slika i konvergencija; ostali su monokularni.',
    'Konstantnost čuva veličinu, oblik i boju predmeta.',
    'Prividno gibanje: stroboskopsko i inducirano.',
  ],

  connections: [
    { topic: 'Osjet i percepcija', why: 'Organizacija je dio istoga procesa pridavanja značenja osjetima' },
    { topic: 'Predmet, ciljevi i grane psihologije', why: 'Geštaltizam je jedan od pravaca u povijesti psihologije' },
  ],
}

export const module02Percepcija = {
  slug: 'percepcija',
  title: 'Percepcija',
  subtitle: 'Osjet, perceptivna organizacija, dubina i gibanje',
  icon: '👁️',
  color: '#22d3ee',
  colorDim: 'rgba(34,211,238,.08)',
  order: 2,
  chapters: [osjetIPercepcija, perceptivnaOrganizacija],
}
