// Modul 07: Mentalno zdravlje (katalog 2026./2027., područje B — individualne razlike)

const psihickiPoremecaji = {
  slug: 'psihicki-poremecaji',
  title: 'Psihički poremećaji',
  subtitle: 'Kriteriji, skupine poremećaja i prepoznavanje opisa',
  duration: '22 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 1,
  katalog: ['B21'],

  mustKnow: [
    'Kriteriji: odstupanje od uobičajenoga, osobna patnja i narušeno svakodnevno funkcioniranje, kroz dulje vrijeme',
    'Anksiozni: generalizirani anksiozni poremećaj, panični poremećaj, fobije, socijalna fobija',
    'Poremećaji raspoloženja: depresivni i bipolarni',
    'Shizofrenija: deluzije (sumanute ideje) i halucinacije, gubitak dodira sa stvarnošću',
    'Opsesija je nametnuta misao, kompulzija prisilna radnja',
    'Poremećaji hranjenja: anoreksija i bulimija; poremećaji ličnosti: antisocijalni, narcistički, granični',
    'Uzroci su udruženi: biološki, psihološki i socijalni (biopsihosocijalni model)',
  ],

  quickConcept:
    'Tuga nakon prekida nije depresija, a pospremanje sobe nije opsesivno-kompulzivni poremećaj. O poremećaju govorimo kad teškoće traju, izazivaju patnju i onemogućuju čovjeku da živi, uči ili radi kao prije. Dijagnozu postavlja stručnjak, a ti na maturi samo prepoznaješ opis.',

  theory: [
    {
      heading: 'Skupine poremećaja i ključne riječi',
      content: 'Uz svaki poremećaj zapamti jedan znak po kojem se u tekstu odmah prepoznaje.',
      table: {
        headers: ['Poremećaj', 'Skupina', 'Prepoznaj po'],
        rows: [
          ['Generalizirani anksiozni', 'anksiozni', 'stalna, neodređena zabrinutost oko svega'],
          ['Panični', 'anksiozni', 'nagli napadaji intenzivnoga straha'],
          ['Specifična fobija', 'anksiozni', 'nerazmjeran strah od određenoga predmeta'],
          ['Socijalna fobija', 'anksiozni', 'strah od procjene i sramoćenja pred drugima'],
          ['Opsesivno-kompulzivni', 'opsesivno-kompulzivni', 'nametnute misli i radnje koje ih smiruju'],
          ['Posttraumatski stresni', 'povezan s traumom', 'ponovno proživljavanje, izbjegavanje, pojačana budnost'],
          ['Depresivni', 'raspoloženja', 'dugotrajna tuga, gubitak interesa i energije'],
          ['Bipolarni', 'raspoloženja', 'izmjena depresivnih i maničnih razdoblja'],
          ['Shizofrenija', 'psihotični', 'deluzije, halucinacije, nepovezan govor'],
          ['Hipohondrija', 'somatoformni', 'uvjerenost u tešku bolest unatoč urednim nalazima'],
          ['Anoreksija', 'hranjenja', 'izgladnjivanje i iskrivljena slika tijela'],
          ['Bulimija', 'hranjenja', 'prejedanje pa povraćanje ili drugo „poništavanje”'],
        ],
      },
    },
    {
      heading: 'Poremećaji ličnosti',
      content: 'Riječ je o trajnim i krutim obrascima ponašanja koji otežavaju odnose s ljudima.',
      table: {
        headers: ['Poremećaj', 'Obilježja'],
        rows: [
          ['Antisocijalni', 'kršenje pravila i tuđih prava, bez kajanja i suosjećanja'],
          ['Narcistički', 'osjećaj vlastite veličine, potreba za divljenjem, podcjenjivanje drugih'],
          ['Granični', 'nestabilni odnosi, slika o sebi i raspoloženja, impulzivnost'],
        ],
      },
    },
    {
      heading: 'Zašto poremećaj nastaje',
      content:
        'Predisponirajući čimbenici povećavaju ranjivost, primjerice poremećaj u obitelji. Precipitirajući ga neposredno pokreću, primjerice gubitak bliske osobe ili uzimanje droge. Održavajući ga produljuju, poput stalne obiteljske napetosti. Isti događaj zato neće jednako djelovati na sve ljude.',
      table: null,
    },
    {
      heading: 'Deluzija i halucinacija',
      content:
        'Deluzija je čvrsto, neistinito uvjerenje koje se ne mijenja unatoč dokazima („Susjed mi upravlja mislima”). Halucinacija je percepcija bez podražaja, primjerice čuti glasove u praznoj sobi. Prva je poremećaj mišljenja, druga percepcije.',
      table: null,
    },
  ],

  maturaPattern:
    'Najčešće je u pitanju kratki opis osobe ili odlomak iz članka i traži se specifičan naziv poremećaja. Ako zadatak kaže „imenuj specifični poremećaj”, odgovor „poremećaj hranjenja” ili „anksiozni poremećaj” nije dovoljno precizan.',

  taskPatterns: [
    {
      pattern: 'Imenuj poremećaj prema opisu',
      howToSolve: 'Podcrtaj neobičan znak (kajanje, povraćanje, izmjena raspoloženja, strah od jednoga predmeta) i poveži ga s ključnom riječi iz tablice.',
    },
    {
      pattern: 'Kojoj skupini pripada poremećaj?',
      howToSolve: 'Prevladava strah → anksiozni. Prevladava promjena raspoloženja → poremećaji raspoloženja. Gubi se dodir sa stvarnošću → psihotični.',
    },
  ],

  shortcuts: [
    '🎢 Bipolarni = dva pola: manija i depresija',
    '💭 Opsesija – misao; kompulzija – radnja',
    '👂 Halucinacija – osjetila; deluzija – uvjerenje',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Ante mjesecima ne može spavati jer brine o poslu, zdravlju djece, računima i vremenu, iako nema posebnoga razloga. Često je napet i umoran. Imenuj poremećaj i skupinu.',
      steps: ['Zabrinutost je stalna i nije vezana uz jedan predmet.', 'Traje mjesecima i narušava san i funkcioniranje.'],
      answer: 'generalizirani anksiozni poremećaj, anksiozni poremećaji',
    },
    {
      q: 'Objasni razliku između specifične fobije i uobičajenoga straha na primjeru pasa.',
      steps: ['Uobičajen strah: oprez pred psom koji reži, razmjeran opasnosti.', 'Fobija: intenzivan strah i od slike psa ili malog psa na uzici.', 'Osoba zbog straha mijenja život, npr. ne izlazi u park.'],
      answer: 'fobija je nerazmjerna, trajna i ometa svakodnevno funkcioniranje',
    },
  ],

  mistakes: [
    '❌ Shizofrenija kao „podvojena ličnost” — to je česta zabluda',
    '❌ Anoreksija i bulimija zamijenjene — kod bulimije postoje prejedanje i „poništavanje”',
    '❌ Antisocijalni poremećaj protumačen kao povučenost — riječ je o kršenju tuđih prava bez kajanja',
    '❌ Bipolarni poremećaj svrstan među anksiozne',
  ],

  quiz: [
    {
      q: 'Osoba pere ruke pedesetak puta dnevno jer se samo tako nakratko riješi misli o zarazi. Pranje ruku je:',
      opts: ['opsesija', 'kompulzija', 'deluzija', 'halucinacija'],
      answer: 1,
      exp: 'Kompulzija je radnja kojom se smanjuje tjeskoba izazvana opsesivnom mišlju.',
    },
    {
      q: 'Koji poremećaj pripada poremećajima raspoloženja?',
      opts: ['socijalna fobija', 'anoreksija', 'panični poremećaj', 'bipolarni poremećaj'],
      answer: 3,
      exp: 'Uz depresivni poremećaj, najpoznatiji je u toj skupini.',
    },
    {
      q: 'Žena je uvjerena da joj voditelj dnevnika šalje tajne poruke. Koji je to simptom?',
      opts: ['deluzija', 'opsesija', 'manija', 'fobija'],
      answer: 0,
      exp: 'Čvrsto neistinito uvjerenje koje ne popušta pred dokazima.',
    },
    {
      q: 'Depresija roditelja za dijete je čimbenik rizika koji nazivamo:',
      opts: ['precipitirajućim', 'zaštitnim', 'predisponirajućim', 'fizikalnim'],
      answer: 2,
      exp: 'Povećava ranjivost, ali sam po sebi ne izaziva poremećaj.',
    },
  ],

  ultraSummary: [
    'Kriteriji: odstupanje, patnja, narušeno funkcioniranje i trajanje.',
    'Anksiozni → strah; raspoloženja → depresija i manija.',
    'Shizofrenija → deluzije i halucinacije.',
    'Uvijek navedi specifičan naziv.',
    'Uzroci su biološki, psihološki i socijalni.',
  ],

  connections: [
    { topic: 'Liječenje i očuvanje mentalnoga zdravlja', why: 'Vrsta poremećaja usmjerava izbor terapije' },
    { topic: 'Stres i suočavanje sa stresom', why: 'Dugotrajan stres može pokrenuti poremećaj' },
  ],
}

const lijecenjeIZdravlje = {
  slug: 'lijecenje-i-mentalno-zdravlje',
  title: 'Liječenje i očuvanje mentalnoga zdravlja',
  subtitle: 'Psihoterapije, zaštitni čimbenici i destigmatizacija',
  duration: '18 min',
  difficulty: 'srednje',
  maturaRelevance: 'visoka',
  order: 2,
  katalog: ['B21', 'B22', 'B23'],

  mustKnow: [
    'Mentalno zdravlje je stanje dobrobiti u kojem se osoba nosi sa stresom, radi produktivno i pridonosi zajednici',
    'Načini liječenja: biomedicinske (lijekovi), psihoterapija i njihova kombinacija',
    'Psihoanalitička terapija: uvid u nesvjesne sukobe',
    'Humanistička terapija: prihvaćanje, empatija, osobna odgovornost i rast',
    'Bihevioralna i kognitivno-bihevioralna: promjena naučenoga ponašanja i štetnih misli',
    'Zaštitni čimbenici: san, kretanje, podrška, smisao, realistično mišljenje',
    'Stigma je negativno obilježavanje osoba s poremećajem; zbog nje mnogi ne traže pomoć',
  ],

  quickConcept:
    'Mentalno zdravlje ne znači biti stalno sretan, nego moći podnijeti i teške dane te potražiti pomoć kad zatreba. Slomljenu nogu nitko ne skriva, a zbog depresije se mnogi srame. Destigmatizacija znači da oba stanja promatramo jednako: kao zdravstveni problem koji se liječi.',

  theory: [
    {
      heading: 'Pristupi liječenju',
      content: 'U ispitu se opisuje što terapeut radi, a ti određuješ vrstu terapije.',
      table: {
        headers: ['Vrsta', 'Cilj', 'Tehnike'],
        rows: [
          ['Biomedicinska', 'djelovanje na biološku osnovu', 'antidepresivi, anksiolitici, antipsihotici (propisuje psihijatar)'],
          ['Psihoanalitička', 'osvijestiti potisnute sukobe', 'slobodne asocijacije, analiza snova'],
          ['Humanistička', 'samoprihvaćanje i samoaktualizacija', 'empatija, bezuvjetno prihvaćanje, aktivno slušanje'],
          ['Bihevioralna', 'promijeniti naučeno ponašanje', 'postupno izlaganje, potkrepljivanje'],
          ['Kognitivno-bihevioralna', 'promijeniti štetne misli i ponašanje', 'provjera uvjerenja, domaći zadatci, vježbanje novih postupaka'],
          ['Grupna i obiteljska', 'iskoristiti odnose među ljudima', 'razmjena iskustava, rad s cijelom obitelji'],
        ],
      },
    },
    {
      heading: 'Zaštitni i rizični čimbenici',
      content: 'Otpornost nije nedostatak problema, nego sposobnost oporavka. Zaštitne čimbenike možemo jačati u sebi, u obitelji i u zajednici.',
      table: {
        headers: ['Razina', 'Zaštitni', 'Rizični'],
        rows: [
          ['Biološka', 'san, prehrana, kretanje', 'nasljedna ranjivost, sredstva ovisnosti'],
          ['Psihološka', 'samopoštovanje, optimizam, preispitivanje negativnih misli', 'beznađe, perfekcionizam'],
          ['Socijalna', 'prijatelji, podrška obitelji, volontiranje', 'nasilje, osamljenost, siromaštvo'],
        ],
      },
    },
    {
      heading: 'Destigmatizacija',
      content:
        'Stigma polazi od stereotipa („opasni su”, „slabići su”), a završava odbacivanjem u školi ili na poslu. Posljedice su osamljenost i kasno traženje pomoći. Smanjuju je točne informacije, upoznavanje osoba koje su se oporavile, izbjegavanje uvredljivih izraza te javni govor poznatih osoba o vlastitom iskustvu. Umjesto „shizofreničar” kažemo „osoba sa shizofrenijom”: poremećaj je dio života, a ne cijela osoba. U Hrvatskoj pomoć nude školski psiholog, liječnik obiteljske medicine, centri za mentalno zdravlje i Hrabri telefon za djecu 116 111.',
      table: null,
    },
  ],

  maturaPattern:
    'Vrsta psihoterapije tražila se kao kratki odgovor: 2023. kognitivno-bihevioralna, a 2025. humanistička. Pitanja višestrukoga izbora traže obilježje psihički zdrave osobe ili zaštitni čimbenik određene vrste. Destigmatizacija je u katalogu zaseban ishod.',

  taskPatterns: [
    {
      pattern: 'Koja je vrsta psihoterapije opisana?',
      howToSolve: 'Mijenja uvjerenje i ponašanje → kognitivno-bihevioralna. Osvještava autentične potrebe → humanistička. Tumači snove → psihoanalitička. Postupno izlaže strahu → bihevioralna.',
    },
    {
      pattern: 'Je li zaštitni čimbenik biološki, psihološki ili socijalni?',
      howToSolve: 'Tijelo → biološki. Misli i osjećaji osobe → psihološki. Druženje i podrška → socijalni.',
    },
  ],

  shortcuts: [
    '🛋 Snovi i djetinjstvo → psihoanaliza; „Što vi želite?” → humanistička; „Koji je dokaz za tu misao?” → KBT',
    '💊 Lijekove propisuje psihijatar, ne psiholog',
    '🗣 Osoba s poremećajem, a ne „poremećena osoba”',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Terapeut s Klarom bilježi misao „Svi će mi se smijati”, provjerava dokaze za nju i dogovara da na satu postavi jedno pitanje. Imenuj terapiju i obrazloži.',
      steps: ['Mijenja se misao: provjera uvjerenja → kognitivni dio.', 'Mijenja se ponašanje: postavljanje pitanja → bihevioralni dio.'],
      answer: 'kognitivno-bihevioralna psihoterapija',
    },
    {
      q: 'Predloži dvije školske aktivnosti za smanjenje stigme prema osobama s psihičkim poremećajima i objasni zašto djeluju.',
      steps: ['Razgovor s osobom koja se oporavila: neposredni kontakt ruši stereotip o opasnosti i bespomoćnosti.', 'Radionica s točnim podatcima o poremećajima: znanje smanjuje strah i potiče na traženje pomoći.'],
      answer: 'kontakt s osobom s iskustvom i edukacija',
    },
  ],

  mistakes: [
    '❌ Mentalno zdravlje definirano kao odsutnost neugodnih emocija',
    '❌ Psihoterapija i razgovor s prijateljem izjednačeni — psihoterapiju provodi educirani stručnjak',
    '❌ Bihevioralna i kognitivna terapija zamijenjene — prva mijenja ponašanje, druga misli',
    '❌ Uvjerenje da traženje pomoći znači slabost',
  ],

  quiz: [
    {
      q: 'Terapeut klijentu ne daje savjete, nego ga prihvaća i potiče da spozna vlastite potrebe. To je terapija:',
      opts: ['psihoanalitička', 'bihevioralna', 'humanistička', 'biomedicinska'],
      answer: 2,
      exp: 'Usmjerena je na osobu i njezin rast.',
    },
    {
      q: 'Osoba sa strahom od visine najprije gleda s prvoga, pa s drugoga kata. Koja je to terapija?',
      opts: ['bihevioralna', 'psihoanalitička', 'humanistička', 'obiteljska'],
      answer: 0,
      exp: 'Postupno izlaganje gasi naučeni strah.',
    },
    {
      q: 'Koji je zaštitni čimbenik socijalan?',
      opts: ['dovoljno sna', 'preispitivanje negativnih misli', 'redovita prehrana', 'podrška prijatelja'],
      answer: 3,
      exp: 'Dolazi iz odnosa s drugima.',
    },
    {
      q: 'Koje ponašanje najbolje opisuje psihički zdravu osobu?',
      opts: ['nikada ne osjeća ljutnju', 'uspješno upravlja emocijama i stresom', 'uvijek se slaže s drugima', 'nikada ne traži pomoć'],
      answer: 1,
      exp: 'Zdrava osoba doživljava sve emocije, ali se s njima zna nositi.',
    },
  ],

  ultraSummary: [
    'Mentalno zdravlje je dobrobit, a ne stalna sreća.',
    'Terapije: psihoanalitička, humanistička, (kognitivno-)bihevioralna, biomedicinska.',
    'KBT mijenja misli i ponašanje.',
    'Zaštita: san, kretanje, podrška, smisao.',
    'Stigma odgađa traženje pomoći; znanje i kontakt je smanjuju.',
  ],

  connections: [
    { topic: 'Psihički poremećaji', why: 'Terapija ovisi o vrsti i težini poremećaja' },
    { topic: 'Stavovi, stereotipi i predrasude', why: 'Stigma je predrasuda prema osobama s poremećajem' },
  ],
}

export const module07MentalnoZdravlje = {
  slug: 'mentalno-zdravlje',
  title: 'Mentalno zdravlje',
  subtitle: 'Psihički poremećaji, liječenje, zaštita i destigmatizacija',
  icon: '🌿',
  color: '#4ade80',
  colorDim: 'rgba(74,222,128,.08)',
  order: 7,
  chapters: [psihickiPoremecaji, lijecenjeIZdravlje],
}
