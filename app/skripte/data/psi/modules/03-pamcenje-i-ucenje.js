// Modul 03: Pamćenje i učenje (katalog 2026./2027., područje B — kognitivni procesi)

const vrstePamcenja = {
  slug: 'vrste-pamcenja',
  title: 'Proces i vrste pamćenja',
  subtitle: 'Senzorno, kratkoročno i dugoročno pamćenje',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 1,
  katalog: ['B3'],

  mustKnow: [
    'Pamćenje obuhvaća kodiranje, pohranu (zadržavanje) i dosjećanje informacija',
    'Senzorno pamćenje: velik kapacitet, traje do nekoliko sekundi (ikoničko – slika, ehoičko – zvuk)',
    'Kratkoročno (radno) pamćenje: ograničen kapacitet, oko 7 ± 2 jedinice, dvadesetak sekundi bez ponavljanja',
    'Dugoročno pamćenje: praktički neograničen kapacitet i trajanje',
    'Deklarativno: epizodičko (vlastiti događaji) i semantičko (činjenice)',
    'Nedeklarativno/proceduralno: vještine i navike; najotpornije je na zaborav',
    'Pažnja prenosi informaciju iz senzornoga u kratkoročno, a kodiranje i ponavljanje u dugoročno pamćenje',
  ],

  quickConcept:
    'Zamisli stol u knjižnici. Senzorno je pamćenje sve što preletiš pogledom, kratkoročno ono što trenutačno stoji na stolu i s čime radiš, a dugoročno su police. Na stol stane malo toga, ali na police možeš spremati cijeli život, pod uvjetom da knjigu staviš na mjesto na kojem ćeš je znati pronaći.',

  theory: [
    {
      heading: 'Tri spremišta',
      content: 'Informacije prolaze redom: senzorno → kratkoročno → dugoročno. Pri dosjećanju se vraćaju iz dugoročnoga u kratkoročno.',
      table: {
        headers: ['Obilježje', 'Senzorno', 'Kratkoročno / radno', 'Dugoročno'],
        rows: [
          ['Kapacitet', 'velik', 'ograničen (7 ± 2)', 'praktički neograničen'],
          ['Trajanje', 'do nekoliko sekundi', 'oko 20 sekundi', 'od minuta do cijeloga života'],
          ['Uloga', 'kratko zadržava osjetni dojam', 'rad s informacijama, osjetljivo na ometanje', 'trajna pohrana znanja i vještina'],
        ],
      },
    },
    {
      heading: 'Vrste dugoročnoga pamćenja',
      content: 'Deklarativno pamćenje možemo iskazati riječima („znam da”). Nedeklarativno se pokazuje izvedbom („znam kako”) i često ga ne možemo objasniti.',
      table: {
        headers: ['Vrsta', 'Sadržaj', 'Primjer: klizačica'],
        rows: [
          ['Epizodičko (autobiografsko)', 'osobno doživljeni događaji s vremenom i mjestom', 'sjeća se prve medalje i kiše toga dana'],
          ['Semantičko', 'opće činjenice i značenja', 'zna pravila bodovanja'],
          ['Proceduralno (nedeklarativno)', 'vještine i navike', 'izvodi skok bez razmišljanja o pokretima'],
        ],
      },
    },
    {
      heading: 'Kontrolni procesi',
      content:
        'Pažnja bira što ulazi u kratkoročno pamćenje. Ponavljanjem sadržaj ondje zadržavamo. Kodiranjem ga preoblikujemo i povezujemo s poznatim, primjerice rečenicom od početnih slova. Dosjećanje je pronalaženje sadržaja u dugoročnom pamćenju; prepoznavanje je lakše od slobodnoga dosjećanja jer dobivamo znak. Okrupnjavanje (018 270 45 umjesto osam znamenaka) proširuje korisni kapacitet radnoga pamćenja.',
      table: null,
    },
  ],

  maturaPattern:
    'Najčešći je oblik kratak odlomak iz romana ili intervjua uz pitanje o vrsti pamćenja; tako je bilo u 8 od 10 ispita od 2022. Zadatak 41 na drugom roku 2023. i drugom roku 2026. tražio je da se u jednom tekstu pronađu sve tri vrste dugoročnoga pamćenja.',

  taskPatterns: [
    {
      pattern: 'Imenuj vrstu dugoročnoga pamćenja u tekstu',
      howToSolve: 'Osoba prepričava svoj doživljaj → epizodičko. Navodi podatak koji bi znao i netko drugi → semantičko. Nešto izvodi tijelom → proceduralno.',
    },
    {
      pattern: 'Pronađi sve tri vrste i pridruži im dijelove teksta',
      howToSolve: 'Napravi tri retka s nazivima i uz svaki prepiši točan izraz iz teksta. Naziv bez citata donosi samo dio bodova.',
    },
  ],

  shortcuts: [
    '🎬 EPizodičko = EPizoda iz moga života',
    '📚 SEmantičko = SEt činjenica',
    '🚲 PROceduralno = PROvedba, vožnja bicikla',
    '🔢 7 ± 2 → kapacitet kratkoročnoga pamćenja',
  ],

  formulas: [],

  tasks: [
    {
      q: '„Prvi put sam kuhala rižoto s bakom na Cresu, padao je grad. Danas ga miješam ne gledajući, a znam i da je arborio sorta riže.” Imenuj tri vrste dugoročnoga pamćenja i pridruži im dijelove teksta. (3 boda)',
      steps: [
        'Prvi put s bakom, grad — osobni događaj → epizodičko.',
        'Miješam ne gledajući — vještina → proceduralno (nedeklarativno).',
        'Arborio je sorta riže — činjenica → semantičko.',
      ],
      answer: 'epizodičko, proceduralno i semantičko, svako uz pripadajući dio teksta',
    },
    {
      q: 'Zašto broj koji ti netko izgovori zaboraviš ako te odmah zatim upitaju koliko je sati?',
      steps: [
        'Broj se nalazi u kratkoročnom pamćenju koje traje dvadesetak sekundi i osjetljivo je na ometanje.',
        'Pitanje prekida ponavljanje i zauzima ograničeni kapacitet.',
        'Informacija nije kodirana u dugoročno pamćenje pa se gubi.',
      ],
      answer: 'ometanje je prekinulo ponavljanje u kratkoročnom pamćenju ograničenoga kapaciteta',
    },
  ],

  mistakes: [
    '❌ Kratkoročno pamćenje kao „sjećanje na jučer” — sve što traje dulje od pola minute u dugoročnom je pamćenju',
    '❌ Epizodičko i semantičko zamijenjeni — datum bitke je semantičko, dan kad si odgovarao povijest epizodičko',
    '❌ „Senzorno ima mali kapacitet” — kapacitet je velik, ali je trajanje kratko',
    '❌ Odgovor „dugoročno” kad se traži specifična vrsta',
  ],

  quiz: [
    {
      q: 'Djed svira harmoniku iako 20 godina nije vježbao. Koje mu pamćenje to omogućuje?',
      opts: ['epizodičko', 'proceduralno', 'semantičko', 'ehoičko'],
      answer: 1,
      exp: 'Sviranje je vještina, pohranjena u proceduralnom pamćenju.',
    },
    {
      q: 'Koja tvrdnja vrijedi za kratkoročno pamćenje?',
      opts: ['ima neograničen kapacitet', 'traje više dana', 'pohranjuje vještine', 'osjetljivo je na ometanje'],
      answer: 3,
      exp: 'Ograničeno je i lako ga poremeti nova informacija.',
    },
    {
      q: 'Koji je proces ključan da poruka s razglasa prijeđe iz senzornoga u kratkoročno pamćenje?',
      opts: ['pažnja', 'dosjećanje', 'interferencija', 'represija'],
      answer: 0,
      exp: 'U radno pamćenje ulazi samo ono na što usmjerimo pažnju.',
    },
    {
      q: 'Znanje da je Zagreb glavni grad Hrvatske primjer je:',
      opts: ['epizodičkoga pamćenja', 'proceduralnoga pamćenja', 'semantičkoga pamćenja', 'ikoničkoga pamćenja'],
      answer: 2,
      exp: 'Riječ je o općoj činjenici, a ne o osobnom doživljaju.',
    },
  ],

  ultraSummary: [
    'Senzorno → kratkoročno → dugoročno.',
    'Kratkoročno: 7 ± 2 jedinice, oko 20 sekundi.',
    'Deklarativno = epizodičko + semantičko.',
    'Nedeklarativno = vještine i navike.',
    'Pažnja uvodi, kodiranje i ponavljanje pohranjuju.',
  ],

  connections: [
    { topic: 'Zaboravljanje i strategije učenja', why: 'Objašnjava zašto pohranjeno ponekad ne možemo pronaći' },
    { topic: 'Modeli inteligencije i njihov razvoj', why: 'Kapacitet radnoga pamćenja opada s dobi kao i fluidna inteligencija' },
  ],
}

const zaboravljanjeIStrategije = {
  slug: 'zaboravljanje-i-strategije',
  title: 'Zaboravljanje i strategije učenja',
  subtitle: 'Krivulja zaboravljanja, interferencija i učinkovito učenje',
  duration: '20 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 2,
  katalog: ['B4', 'B5', 'B6'],

  mustKnow: [
    'Ebbinghausova krivulja: najviše zaboravljamo u prvim satima nakon učenja, a zatim sve sporije',
    'Uzroci: gubljenje tragova, nemogućnost pronalaženja, interferencija i represija (motivirano zaboravljanje)',
    'Proaktivna interferencija: staro ometa novo',
    'Retroaktivna interferencija: novo ometa staro',
    'Raspoređeno učenje učinkovitije je od učenja u jednom bloku',
    'Smisleno povezivanje, samoispitivanje i mnemotehnike poboljšavaju pohranu i dosjećanje',
  ],

  quickConcept:
    'Zaboravljanje nije kvar, nego redovita pojava, i to najbrža odmah nakon učenja. Zato kratko ponavljanje isti dan vrijedi više od dugoga tjedan dana poslije. Drugi veliki problem jest gužva: slični se sadržaji međusobno ometaju, pa španjolski i talijanski nije pametno učiti jedan za drugim.',

  theory: [
    {
      heading: 'Uzroci zaboravljanja i kako im doskočiti',
      content: 'Na drugom roku 2025. za 3 boda tražila su se tri uzroka i za svaki specifičan savjet. Uz svaki uzrok zato nauči i protumjeru.',
      table: {
        headers: ['Uzrok', 'Što se događa', 'Savjet'],
        rows: [
          ['Postupno gubljenje tragova', 'neupotrijebljeni sadržaj blijedi', 'češće ponavljati na početku, zatim sve rjeđe'],
          ['Nemogućnost pronalaženja', 'sadržaj postoji, ali nedostaje znak („na vrhu jezika”)', 'povezati s poznatim, koristiti mnemotehnike'],
          ['Proaktivna interferencija', 'staro znanje ometa novo', 'prije učenja izbjegavati slično gradivo'],
          ['Retroaktivna interferencija', 'novo znanje ometa staro', 'nakon učenja odmor ili san, a ne slično gradivo'],
          ['Represija (potiskivanje)', 'neugodan sadržaj nesvjesno se potiskuje', 'povezati gradivo s nečim ugodnim'],
        ],
      },
    },
    {
      heading: 'Interferencija bez zabune',
      content:
        'Pogledaj što osoba ne uspijeva. Ako ne uspijeva novo jer se nameće staro, interferencija je proaktivna: promijenio si lozinku, a prsti tipkaju staru. Ako ne uspijeva staro jer se nameće novo, retroaktivna je: nakon godine učenja njemačkoga ne možeš se sjetiti engleske riječi koju si znao.',
      table: null,
    },
    {
      heading: 'Metode učinkovitoga učenja',
      content:
        'Raspoređeno učenje dijeli gradivo na više kraćih razdoblja. Aktivno učenje znači postavljati pitanja, prepričati vlastitim riječima i ispitati se bez bilježnice; samoispitivanje jača dosjećanje više nego ponovno čitanje. Smisleno učenje novo povezuje s postojećim znanjem. San nakon učenja učvršćuje pamćenje. Mnemotehnike umjetno stvaraju znakove za dosjećanje: akronim, rečenica od početnih slova, rima ili metoda mjesta (sadržaj zamišljaš na poznatom putu).',
      table: null,
    },
  ],

  maturaPattern:
    'Interferencija je najčešća tema: situacija iz života i pitanje je li proaktivna ili retroaktivna. Tražili su se i represija, mnemotehnika te vrijeme najbržega zaboravljanja. Zadatak 41 na drugom roku 2025. povezao je uzroke zaboravljanja sa savjetima za učenje.',

  taskPatterns: [
    {
      pattern: 'Proaktivna ili retroaktivna interferencija?',
      howToSolve: 'Odredi što osoba pokušava reći ili učiniti. Ako joj izlazi staro umjesto novoga → proaktivna. Ako joj izlazi novo umjesto staroga → retroaktivna.',
    },
    {
      pattern: 'Navedi uzroke zaboravljanja i specifične savjete',
      howToSolve: 'Savjet mora odgovarati baš tom uzroku. „Uči više” ne donosi bod; „nakon psihologije ne uči sociologiju, nego prošeći” odgovara retroaktivnoj interferenciji.',
    },
  ],

  shortcuts: [
    '⏩ PROaktivna: PRijašnje smeta',
    '⏪ REtroaktivna: REcentno (novo) smeta',
    '📉 Najveći pad: prvih nekoliko sati nakon učenja',
    '🗓 Ponovi isti dan, sutra, za tjedan i za mjesec',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Dora je prešla s klavijature rasporeda QWERTY na QWERTZ i stalno griješi Y i Z. Nakon pola godine na starom računalu griješi obrnuto. Imenuj obje pojave.',
      steps: [
        'U prvom slučaju stara navika ometa novu → proaktivna interferencija.',
        'U drugom nova navika ometa staru → retroaktivna interferencija.',
      ],
      answer: 'najprije proaktivna, zatim retroaktivna interferencija',
    },
    {
      q: 'Izradi plan ponavljanja za ispit iz Psihologije i obrazloži ga dvama nalazima istraživanja.',
      steps: [
        'Plan: svako poglavlje ponoviti isti dan, sljedeći dan, nakon tjedan dana i nakon mjesec dana, uz samoispitivanje.',
        'Nalaz 1: krivulja zaboravljanja pokazuje da je pad najbrži odmah nakon učenja, pa se prvo ponavljanje ne odgađa.',
        'Nalaz 2: raspoređeno učenje daje trajnije znanje od jednoga dugog bloka.',
      ],
      answer: 'raspoređena ponavljanja, najgušća na početku, uz aktivno dosjećanje',
    },
  ],

  mistakes: [
    '❌ „Pro” protumačeno kao „novo” — kod proaktivne interferencije smeta ono prijašnje',
    '❌ Represija izjednačena s namjernim izbjegavanjem — ona je nesvjesna',
    '❌ Uvjerenje da se zaboravlja ravnomjerno — krivulja naglo pada pa se izravnava',
    '❌ Mnemotehnika nazvana vrstom pamćenja — ona je postupak kodiranja',
  ],

  quiz: [
    {
      q: 'Učitelj nove učenike cijeli rujan zove imenima lanjskih. Koja je to pojava?',
      opts: ['represija', 'retroaktivna interferencija', 'proaktivna interferencija', 'gubljenje tragova'],
      answer: 2,
      exp: 'Stara imena ometaju dosjećanje novih.',
    },
    {
      q: 'Kada se nakon učenja zaboravlja najbrže?',
      opts: ['u prvih nekoliko sati', 'nakon tjedan dana', 'nakon mjesec dana', 'uvijek jednako brzo'],
      answer: 0,
      exp: 'Tako pokazuje Ebbinghausova krivulja zaboravljanja.',
    },
    {
      q: 'Vozač se ne može sjetiti ničega vezanog uz tešku nesreću, iako nije bio ozlijeđen. Psihoanalitičari bi to nazvali:',
      opts: ['proaktivnom interferencijom', 'represijom', 'adaptacijom', 'osjetnim pamćenjem'],
      answer: 1,
      exp: 'Neugodan sadržaj nesvjesno je potisnut (motivirano zaboravljanje).',
    },
    {
      q: 'Rečenica u kojoj svaka riječ počinje prvim slovom pojma koji učimo primjer je:',
      opts: ['raspoređenoga učenja', 'interferencije', 'uvida', 'mnemotehnike'],
      answer: 3,
      exp: 'Mnemotehnika olakšava kodiranje i kasnije dosjećanje.',
    },
  ],

  ultraSummary: [
    'Najviše zaboravimo u prvim satima.',
    'Proaktivna: staro ometa novo; retroaktivna: novo ometa staro.',
    'Represija je nesvjesno potiskivanje neugodnoga.',
    'Raspoređeno i aktivno učenje pobjeđuje kampanjsko.',
    'Mnemotehnike stvaraju znakove za dosjećanje.',
  ],

  connections: [
    { topic: 'Proces i vrste pamćenja', why: 'Zaboravljanje se različito odvija u kratkoročnom i dugoročnom pamćenju' },
    { topic: 'Frustracija, sukob motiva i obrambeni mehanizmi', why: 'Represija je i obrambeni mehanizam ličnosti' },
  ],
}

const klasicnoUvjetovanje = {
  slug: 'klasicno-uvjetovanje',
  title: 'Klasično uvjetovanje',
  subtitle: 'Pavlov, shema uvjetovanja i njezina primjena',
  duration: '20 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 3,
  katalog: ['B6'],

  mustKnow: [
    'Učenje je relativno trajna promjena ponašanja ili znanja nastala iskustvom',
    'I. P. Pavlov: neutralni podražaj povezivanjem s neuvjetovanim počinje sam izazivati reakciju',
    'NUP → NUR (urođeno); NP + NUP → NUR (povezivanje); UP → UR (naučeno)',
    'Uvjetovani podražaj (UP) nekadašnji je neutralni podražaj (NP)',
    'Generalizacija: ista reakcija na slične podražaje; diskriminacija: samo na određeni',
    'Gašenje: UP se ponavlja bez NUP; spontano vraćanje: ugašena reakcija ponovno se javi',
  ],

  quickConcept:
    'Nešto što ti prije nije značilo ništa počne izazivati osjećaj ili refleks jer se više puta pojavilo uz nešto što ga izaziva samo po sebi. Zvuk bušilice nije bolan, ali nakon nekoliko posjeta zubaru dovoljan je da ti se stegne želudac.',

  theory: [
    {
      heading: 'Shema uvjetovanja u tri koraka',
      content: 'Zadatak 41 dva je puta (2024. i 2026., prvi rok) za 3 boda tražio cijelu shemu na primjeru oglašavanja. Napiši sva tri koraka, kratice i konkretne podražaje.',
      table: {
        headers: ['Korak', 'Shema', 'Primjer: melodija i kolač'],
        rows: [
          ['1. Prije uvjetovanja', 'NUP → NUR', 'miris kolača → ugoda'],
          ['', 'NP → nema reakcije', 'melodija → nema posebne reakcije'],
          ['2. Tijekom uvjetovanja', 'NP + NUP → NUR', 'melodija + miris kolača → ugoda'],
          ['3. Nakon uvjetovanja', 'UP → UR', 'melodija → ugoda'],
        ],
      },
    },
    {
      heading: 'Pojave povezane s uvjetovanjem',
      content: 'Generalizacija i diskriminacija međusobno su suprotne: prva širi, druga sužava krug podražaja.',
      table: {
        headers: ['Pojava', 'Opis', 'Primjer'],
        rows: [
          ['Generalizacija', 'reakcija i na slične podražaje', 'nakon ugriza ose strah od svih kukaca'],
          ['Diskriminacija', 'reakcija samo na određeni podražaj', 'pas laje samo na zvono svojega stana'],
          ['Gašenje', 'reakcija slabi kad izostane NUP', 'dijete više puta bez boli posjeti liječnika'],
          ['Spontano vraćanje', 'ugašena reakcija nakon stanke opet se javi', 'strah se nakratko vrati poslije praznika'],
          ['Uvjetovanje višega reda', 'UP služi kao novi NUP', 'čekaonica počne plašiti kao i zvuk bušilice'],
        ],
      },
    },
    {
      heading: 'Primjena',
      content:
        'Klasičnim uvjetovanjem nastaju mnogi strahovi, averzije prema hrani i emocionalne reakcije na mirise i pjesme. J. Watson i R. Rayner pokazali su 1920. na dječaku poznatom kao mali Albert da se strah može uvjetovati, što bi danas bilo etički neprihvatljivo. Na istom načelu rade i terapije, primjerice postupno suočavanje s podražajem straha u opuštenom stanju, a oglašivači proizvod uparuju s ugodnim prizorima.',
      table: null,
    },
  ],

  maturaPattern:
    'Klasično uvjetovanje pojavljuje se u svih 10 ispita od 2022. do 2026. Pitanja višestrukoga izbora traže da odrediš što je u primjeru UP, NUP, UR ili NUR ili da imenuješ generalizaciju, odnosno diskriminaciju, a zadatak produženoga odgovora traži cijelu shemu.',

  taskPatterns: [
    {
      pattern: 'Što je u primjeru uvjetovani podražaj?',
      howToSolve: 'Najprije nađi reakciju. Zatim pitaj što je izaziva bez učenja — to je NUP. Ono što je stajalo uz njega i sada samo izaziva reakciju jest UP.',
    },
    {
      pattern: 'Shematski prikaži razvoj pozitivnoga stava prema proizvodu',
      howToSolve: 'Ugodni prizor je NUP, ugoda NUR, proizvod prvo NP pa UP, a ugoda na sam proizvod UR. Zapiši sva tri koraka.',
    },
  ],

  shortcuts: [
    '🔔 Pavlov: hrana = NUP, slina na hranu = NUR, zvuk = NP pa UP, slina na zvuk = UR',
    '♻️ NUR i UR obično su ista reakcija, samo na drugi podražaj',
    '🐝 Generalizacija = general, „svi su isti”; diskriminacija = razlikovanje',
  ],

  formulas: [
    { label: 'Prije uvjetovanja', formula: 'NUP → NUR', desc: 'neuvjetovani podražaj izaziva neuvjetovanu (urođenu) reakciju' },
    { label: 'Tijekom uvjetovanja', formula: 'NP + NUP → NUR', desc: 'neutralni se podražaj više puta javlja uz neuvjetovani, najbolje neposredno prije njega' },
    { label: 'Nakon uvjetovanja', formula: 'UP → UR', desc: 'nekad neutralni podražaj sada sam izaziva naučenu reakciju' },
  ],

  tasks: [
    {
      q: 'Reklama za sok uvijek prikazuje smijeh prijatelja na plaži. Prikaži shemom kako gledatelj razvija ugodu prema soku. (3 boda)',
      steps: [
        'Prije: smijeh prijatelja na plaži (NUP) → ugoda (NUR); sok (NP) → bez posebne reakcije.',
        'Tijekom: sok (NP) + smijeh na plaži (NUP) → ugoda (NUR).',
        'Nakon: sok (UP) → ugoda (UR).',
      ],
      answer: 'NUP → NUR; NP + NUP → NUR; UP → UR, uz imenovane podražaje iz primjera',
    },
    {
      q: 'Marta se u dizalu zaglavila i jako uplašila. Sada izbjegava dizala, žičare i male prostorije. Imenuj pojavu i objasni kako bi se strah ugasio.',
      steps: [
        'Strah se proširio na slične prostore → generalizacija uvjetovanoga podražaja.',
        'Gašenje: ponovljene vožnje dizalom (UP) bez zaglavljivanja (NUP) postupno smanjuju strah (UR).',
      ],
      answer: 'generalizacija; strah se gasi kad se dizalo više puta pojavi bez neugodnoga događaja',
    },
  ],

  mistakes: [
    '❌ UP i NUP zamijenjeni — neuvjetovani djeluje sam po sebi, bez učenja',
    '❌ Shema bez primjera — kratice same donose samo 1 bod',
    '❌ Gašenje shvaćeno kao zaboravljanje — potrebno je izlaganje UP-u bez NUP-a',
    '❌ Diskriminacija podražaja pomiješana s diskriminacijom ljudi iz socijalne psihologije',
  ],

  quiz: [
    {
      q: 'Dijete se uplaši glasnoga pucnja balona. Poslije se boji i kad vidi balon. Što je balon nakon učenja?',
      opts: ['neuvjetovani podražaj', 'uvjetovani podražaj', 'neuvjetovana reakcija', 'uvjetovana reakcija'],
      answer: 1,
      exp: 'Balon je bio neutralan, a nakon povezivanja s pucnjem sam izaziva strah.',
    },
    {
      q: 'Mačka dotrči na zvuk otvaranja svoje konzerve, ali ne i drugih limenki. To je primjer:',
      opts: ['diskriminacije', 'generalizacije', 'gašenja', 'spontanoga vraćanja'],
      answer: 0,
      exp: 'Reagira samo na određeni podražaj, a ne i na slične.',
    },
    {
      q: 'Osobi pozli od pokvarene ribe pa joj je poslije mučno već od mirisa ribarnice. Što je bila neuvjetovana reakcija?',
      opts: ['miris ribarnice', 'pokvarena riba', 'odlazak iz ribarnice', 'mučnina nakon pokvarene ribe'],
      answer: 3,
      exp: 'Mučnina nakon pokvarene hrane javlja se bez učenja; pokvarena riba je NUP.',
    },
    {
      q: 'Kako se gasi uvjetovana reakcija?',
      opts: ['nagrađivanjem reakcije', 'pojačavanjem neuvjetovanoga podražaja', 'ponavljanjem UP-a bez NUP-a', 'kažnjavanjem reakcije'],
      answer: 2,
      exp: 'Kad UP prestane najavljivati NUP, reakcija slabi.',
    },
  ],

  ultraSummary: [
    'Učimo povezivanjem dvaju podražaja.',
    'NUP → NUR; NP + NUP → NUR; UP → UR.',
    'UP je nekadašnji neutralni podražaj.',
    'Generalizacija širi, diskriminacija sužava.',
    'Gašenje: UP bez NUP-a.',
  ],

  connections: [
    { topic: 'Operantno uvjetovanje, promatranje i uvid', why: 'Ondje se uči iz posljedica, a ovdje iz povezivanja podražaja' },
    { topic: 'Uvjeravanje i otpornost na pritisak', why: 'Oglasi stvaraju pozitivan stav uvjetovanjem' },
    { topic: 'Psihički poremećaji', why: 'Fobije se mogu objasniti i liječiti načelima uvjetovanja' },
  ],
}

const operantnoISocijalnoUcenje = {
  slug: 'operantno-i-socijalno-ucenje',
  title: 'Operantno uvjetovanje, promatranje i uvid',
  subtitle: 'Potkrepljenja i kazne, učenje po modelu, iznenadno rješenje',
  duration: '22 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 4,
  katalog: ['B6'],

  mustKnow: [
    'Operantno uvjetovanje (B. F. Skinner): ponašanje ovisi o posljedicama koje ga slijede',
    'Potkrepljenje uvijek povećava, a kazna uvijek smanjuje vjerojatnost ponašanja',
    'Pozitivno znači dodavanje podražaja. Negativno znači uklanjanje ili izostanak podražaja, koji može biti i ugodan.',
    'Oblikovanje: postupno potkrepljivanje ponašanja sve sličnijih željenom',
    'Učenje promatranjem / po modelu (A. Bandura): učimo gledajući druge i posljedice njihova ponašanja',
    'Učenje uvidom (W. Köhler): iznenadno shvaćanje odnosa među dijelovima problema',
    'Latentno (skriveno) učenje i kognitivne mape (E. Tolman): naučeno se ne mora odmah pokazati',
  ],

  quickConcept:
    'Ponašanje koje nam se isplati ponavljamo, a ono koje nas košta napuštamo. No ne moramo sve iskusiti sami: mnogo toga naučimo gledajući druge, a ponekad rješenje jednostavno „sine” kad drukčije posložimo dijelove problema.',

  theory: [
    {
      heading: 'Kako odrediti posljedicu ponašanja?',
      content: 'Najprije odaberi jedno ponašanje i prati mijenja li mu se učestalost u sličnim okolnostima. Odaberi redak prema toj promjeni, a stupac prema onome što je dodano ili uklonjeno. Namjera odrasle osobe sama po sebi nije dovoljna za zaključak.',
      table: {
        headers: ['Ponašanje se javlja…', 'Podražaj se dodaje (+)', 'Podražaj se uklanja ili izbjegava (−)'],
        rows: [
          ['češće', 'Pozitivno potkrepljenje', 'Negativno potkrepljenje'],
          ['rjeđe', 'Pozitivna kazna', 'Negativna kazna'],
        ],
      },
    },
    {
      heading: 'Potkrepljenja i kazne',
      content: 'Dva pitanja rješavaju svaki zadatak. Hoće li se ponašanje ubuduće javljati češće (potkrepljenje) ili rjeđe (kazna)? Je li se nešto dodalo ili uklonilo?',
      table: {
        headers: ['Posljedica', 'Što se događa', 'Učinak', 'Primjer'],
        rows: [
          ['Pozitivno potkrepljenje', 'dodaje se ugodno', 'ponašanje jača', 'pohvala nakon pospremanja'],
          ['Negativno potkrepljenje', 'uklanja se ili izbjegava neugodno', 'ponašanje jača', 'vežemo pojas da prestane zvučni signal'],
          ['Pozitivna kazna', 'dodaje se neugodno', 'ponašanje slabi', 'opomena zbog kašnjenja'],
          ['Negativna kazna', 'oduzima se ugodno', 'ponašanje slabi', 'bez izlaska zbog laganja'],
        ],
      },
    },
    {
      heading: 'Kako razviti poželjno ponašanje?',
      content:
        'Kazna može smanjiti učestalost ponašanja, ali sama ne pokazuje što činiti umjesto njega. Može izazvati strah ili ljutnju, a roditelj koji viče može postati model agresivnoga ponašanja. Ako je ipak potrebna, mora biti neposredna, dosljedna i usmjerena na postupak, a ne na osobu, uz objašnjenje poželjnoga ponašanja. Složene vještine uče se oblikovanjem: životinju ili početnika nagrađujemo za svaki korak bliži cilju. Nagrađivanje samo ponekad (povremeno potkrepljivanje) stvara ponašanje koje se teško gasi, primjerice kockanje.',
      table: null,
    },
    {
      heading: 'Promatranje, uvid i skriveno učenje',
      content: 'Bandurin pokus s lutkom Bobo pokazao je da djeca oponašaju agresivno ponašanje odrasloga modela. Učenje je izglednije ako je model sličan, cijenjen ili nagrađen; u posljednjem je slučaju riječ o posrednom potkrepljenju.',
      table: {
        headers: ['Vrsta učenja', 'Prepoznaj po', 'Primjer'],
        rows: [
          ['Promatranjem (po modelu, socijalno)', 'gleda pa ponavlja', 'šegrt kopira pokrete majstora'],
          ['Uvidom', '„aha!” trenutak bez niza pokušaja', 'shvatiš da se stol sklapa ako okreneš ploču'],
          ['Latentno', 'naučeno, a pokaže se tek kad zatreba', 'znaš put do trgovine jer si se ondje samo vozio'],
        ],
      },
    },
  ],

  maturaPattern:
    'Kod negativnog potkrepljenja obrati pozornost na opis posljedice. Ponašanje se javlja „kako bi se izbjeglo” nešto neugodno. Uvid se redovito opisuje pričom o izumitelju ili slaganju dijelova.',

  taskPatterns: [
    {
      pattern: 'Negativno potkrepljenje ili kazna?',
      howToSolve: 'Ako osoba nešto čini da bi izbjegla neugodu, ponašanje jača → negativno potkrepljenje. Ako nakon ponašanja slijedi neugoda ili gubitak pa ga napušta → kazna.',
    },
    {
      pattern: 'Koja je vrsta učenja opisana?',
      howToSolve: 'Dva povezana podražaja → klasično. Posljedica ponašanja → operantno. Gledanje drugoga → promatranjem. Naglo rješenje → uvidom.',
    },
  ],

  shortcuts: [
    '➕➖ Pozitivno i negativno nisu dobro i loše, nego dodati i oduzeti',
    '📈 Potkrepljenje → više; kazna → manje. Bez iznimke',
    '💡 Köhler i čimpanza Sultan → uvid; Tolman i štakori u labirintu → latentno učenje',
    '👶 Bandura i lutka Bobo → učenje promatranjem',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Vid u trgovini plače dok mu otac ne kupi bombon, nakon čega se smiri. Objasni što su operantnim uvjetovanjem naučili Vid i otac.',
      steps: [
        'Vid: na plač slijedi bombon (dodano ugodno) → pozitivno potkrepljenje, plakat će češće.',
        'Otac: na kupnju slijedi prestanak plača (uklonjeno neugodno) → negativno potkrepljenje, popuštat će češće.',
      ],
      answer: 'Vidov je plač pozitivno, a očevo popuštanje negativno potkrijepljeno',
    },
    {
      q: 'Imenuj vrstu učenja: a) Iva je gledala snimku i ponovila čvor. b) Jan je dugo gledao zagonetku, a onda odjednom vidio rješenje. c) Lea redovito predaje zadaće jer dobiva pluseve.',
      steps: ['a) ponavlja viđeno → učenje promatranjem', 'b) naglo shvaćanje odnosa → učenje uvidom', 'c) ponašanje zbog nagrade → operantno uvjetovanje (pozitivno potkrepljenje)'],
      answer: 'a) promatranjem, b) uvidom, c) operantnim uvjetovanjem',
    },
  ],

  mistakes: [
    '❌ Negativno potkrepljenje proglašeno kaznom — ono ponašanje pojačava',
    '❌ „Pozitivna kazna” protumačena kao dobra kazna — znači da se dodaje nešto neugodno',
    '❌ Uvid pomiješan s pokušajima i pogreškama — kod uvida rješenje dolazi odjednom',
    '❌ Promatranje svedeno na djecu — odrasli tako uče poslove, modu i navike',
  ],

  quiz: [
    {
      q: 'Nakon svakog javljanja učitelj pohvali Leu. Lea se idućih tjedana javlja sve rjeđe. Kako pohvala djeluje na javljanje?',
      opts: ['Kao pozitivna kazna', 'Kao negativna kazna', 'Kao pozitivno potkrepljenje', 'Kao negativno potkrepljenje'],
      answer: 0,
      exp: 'Dodana je javna pohvala, a javljanje je postalo rjeđe. U ovom primjeru pohvala djeluje kao kazna iako je učitelj namjeravao ohrabriti Leu.',
    },
    {
      q: 'Nakon bacanja igračaka dijete izgubi pravo na korištenje tableta. Što još treba znati da bi se postupak mogao nazvati negativnom kaznom?',
      opts: ['Je li roditelj bio ljutit', 'Je li dijete zaplakalo', 'Baca li dijete poslije rjeđe igračke', 'Koliko je tablet koštao'],
      answer: 2,
      exp: 'Oduzimanje privilegije objašnjava zašto je posljedica negativna. Kaznom je nazivamo tek ako se bacanje igračaka prorijedi.',
    },
    {
      q: 'Zaposlenica dolazi ranije kako bi izbjegla prometnu gužvu. Njezino je ponašanje:',
      opts: ['pozitivno kažnjeno', 'negativno kažnjeno', 'pozitivno potkrijepljeno', 'negativno potkrijepljeno'],
      answer: 3,
      exp: 'Izbjegavanje neugode povećava vjerojatnost ranoga dolaska.',
    },
    {
      q: 'Roditelj sinu zbog vrijeđanja oduzme igraću konzolu na dva dana. Sin nakon toga rjeđe vrijeđa. To je:',
      opts: ['negativna kazna', 'negativno potkrepljenje', 'pozitivna kazna', 'gašenje'],
      answer: 0,
      exp: 'Uklonjena je ugodna aktivnost i vrijeđanje se prorijedilo.',
    },
    {
      q: 'Dresura dupina u kojoj se nagrađuje svaki pokret sličniji željenom skoku zove se:',
      opts: ['latentno učenje', 'generalizacija', 'oblikovanje', 'uvid'],
      answer: 2,
      exp: 'Postupno se potkrepljuju sve točnije inačice ponašanja.',
    },
    {
      q: 'Tko je istraživao učenje promatranjem modela?',
      opts: ['I. P. Pavlov', 'A. Bandura', 'W. Köhler', 'H. Ebbinghaus'],
      answer: 1,
      exp: 'Najpoznatiji je njegov pokus s lutkom Bobo.',
    },
  ],

  ultraSummary: [
    'Posljedice upravljaju ponašanjem (Skinner).',
    'Potkrepljenje pojačava, kazna smanjuje.',
    'Pozitivno dodaje, negativno uklanja.',
    'Promatranje — Bandura; uvid — Köhler; latentno učenje — Tolman.',
    'Nagrada za poželjno učinkovitija je od kazne za nepoželjno.',
  ],

  connections: [
    { topic: 'Klasično uvjetovanje', why: 'Ondje reakciju izaziva podražaj, a ovdje je održava posljedica' },
    { topic: 'Stilovi roditeljstva', why: 'Odgojni se postupci objašnjavaju potkrepljenjima, kaznama i modelima' },
    { topic: 'Teorijski pristupi ličnosti', why: 'Bihevioristički i socijalno-kognitivni pristup izrastaju iz teorija učenja' },
  ],
}

export const module03PamcenjeIUcenje = {
  slug: 'pamcenje-i-ucenje',
  title: 'Pamćenje i učenje',
  subtitle: 'Vrste pamćenja, zaboravljanje, uvjetovanje, promatranje i uvid',
  icon: '🧩',
  color: '#34d399',
  colorDim: 'rgba(52,211,153,.08)',
  order: 3,
  chapters: [vrstePamcenja, zaboravljanjeIStrategije, klasicnoUvjetovanje, operantnoISocijalnoUcenje],
}
