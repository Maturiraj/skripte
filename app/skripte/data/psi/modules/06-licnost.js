// Modul 06: Ličnost (katalog 2026./2027., područje B — individualne razlike)

const pristupiLicnosti = {
  slug: 'teorijski-pristupi-licnosti',
  title: 'Teorijski pristupi ličnosti',
  subtitle: 'Psihoanalitički, humanistički, bihevioristički, socijalno-kognitivni i osobinski',
  duration: '25 min',
  difficulty: 'teško',
  maturaRelevance: 'ključna',
  order: 1,
  katalog: ['B18', 'B19'],

  mustKnow: [
    'Ličnost je relativno trajan i jedinstven sklop osobina, misli, osjećaja i ponašanja',
    'Oblikuju je nasljeđe, okolina i vlastita aktivnost osobe',
    'Psihoanalitički (Freud): id – načelo ugode, ego – načelo realnosti, superego – moral; važno je nesvjesno',
    'Humanistički (Rogers, Maslow): realno i idealno ja, bezuvjetno prihvaćanje, samoaktualizacija',
    'Bihevioristički (Skinner): ličnost je skup naučenih navika oblikovanih potkrepljenjem',
    'Socijalno-kognitivni (Bandura): recipročni determinizam, samoefikasnost, samoregulacija',
    'Osobinski: ličnost opisuju dimenzije, najčešće pet velikih',
  ],

  quickConcept:
    'Pet pristupa su kao pet kamera uperenih u istu osobu. Jedna traži nesvjesne porive, druga težnju k rastu, treća naučene navike, četvrta uvjerenja o sebi, a peta mjeri osobine. Nijedna ne vidi sve, a na maturi moraš istu situaciju objasniti kroz nekoliko njih.',

  theory: [
    {
      heading: 'Usporedba pristupa na jednom primjeru',
      content: 'Primjer: Leo ne predaje seminare na vrijeme. U odgovoru za 3 boda obavezno upotrijebi ključni pojam svakoga pristupa.',
      table: {
        headers: ['Pristup', 'Ključni pojmovi', 'Objašnjenje Leova ponašanja'],
        rows: [
          ['Psihoanalitički', 'id, ego, superego, nesvjesno', 'prevladava id koji traži trenutačnu ugodu'],
          ['Humanistički', 'pravo ja, samoaktualizacija, uvjetno prihvaćanje', 'studij ne odgovara njegovim pravim potrebama'],
          ['Bihevioristički', 'potkrepljenje, kazna, navika', 'odgađanje je potkrijepljeno jer mu uvijek produlje rok'],
          ['Socijalno-kognitivni', 'model, samoefikasnost, samoregulacija', 'ne vjeruje da može dobro napisati rad; starija braća također odgađaju'],
          ['Osobinski', 'dimenzije ličnosti', 'nisko je na dimenziji savjesnosti'],
        ],
      },
    },
    {
      heading: 'Psihoanalitički pristup',
      content:
        'S. Freud razlikuje svjesno, predsvjesno i nesvjesno. Id je urođen i traži odmah zadovoljenje nagona. Superego se razvija usvajanjem moralnih normi roditelja i društva te izaziva krivnju ili ponos. Ego posreduje između njih i stvarnosti. Kad je napetost prevelika, ego koristi obrambene mehanizme. Do nesvjesnoga psihoanaliza dolazi tumačenjem snova i slobodnim asocijacijama. Kritika: pretpostavke se teško znanstveno provjeravaju, a izvedene su iz malog broja slučajeva.',
      table: null,
    },
    {
      heading: 'Humanistički i socijalno-kognitivni pristup',
      content:
        'C. Rogers smatra da je osoba zdrava kad se njezino realno ja i idealno ja približno podudaraju. Ako ljubav dobiva samo uz uvjete („volim te kad si odlikaš”), udaljava se od svojih stvarnih potreba. Iz humanističkoga pristupa razvila se pozitivna psihologija; kritika mu je pretjeran optimizam i teška provjerljivost. A. Bandura naglašava recipročni determinizam: osoba, ponašanje i okolina utječu jedno na drugo. Samoefikasnost je uvjerenje da određeni zadatak možemo uspješno obaviti, a razvija se vlastitim uspjesima, promatranjem sličnih ljudi i ohrabrenjem.',
      table: null,
    },
  ],

  maturaPattern:
    'Zadatak 43 dva je puta tražio objašnjenje istoga ponašanja iz triju perspektiva: na prvom roku 2023. psihoanalitičke, socijalno-kognitivne i osobinske, a na drugom roku 2024. psihoanalitičke, osobinske i biheviorističke. U pitanjima višestrukoga izbora često se pita koje je pristupe najteže ili najlakše znanstveno provjeriti.',

  taskPatterns: [
    {
      pattern: 'Objasni ponašanje iz perspektive triju pristupa',
      howToSolve: 'Za svaki napiši jednu rečenicu s obveznim pojmom: psihoanalitički → id/ego/superego; bihevioristički → potkrepljenje; osobinski → ime dimenzije i položaj na njoj.',
    },
    {
      pattern: 'Id, ego ili superego?',
      howToSolve: '„Hoću odmah” → id. „Ne smijem, nije pošteno” ili ponos na dobro djelo → superego. „Mogu, ali kasnije i na razuman način” → ego.',
    },
  ],

  shortcuts: [
    '😈😇 Id želi, superego sudi, ego odlučuje',
    '🧪 Teško provjerljivi: psihoanalitički i humanistički; provjerljiviji: osobinski, bihevioristički i socijalno-kognitivni',
    '💪 Samoefikasnost ≠ samopoštovanje: prvo je „mogu to”, drugo „vrijedim”',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Tea je pronašla izgubljenu torbu i odmah je odnijela na policiju. Objasni njezin postupak iz psihoanalitičkoga, biheviorističkoga i osobinskoga pristupa. (3 boda)',
      steps: ['Psihoanalitički: snažan superego nalaže pošteno ponašanje, a ego postupa u skladu s njim.', 'Bihevioristički: poštenje joj je ranije bilo potkrijepljeno pohvalama.', 'Osobinski: visoko je na dimenziji savjesnosti (i ugodnosti).'],
      answer: 'superego; potkrepljenje; visoka savjesnost',
    },
    {
      q: 'Roditelji Jani govore: „Ponosni smo na tebe samo kad pobijediš.” Objasni posljedice prema C. Rogersu.',
      steps: ['Riječ je o uvjetnom prihvaćanju.', 'Jana počinje slijediti tuđa očekivanja kako bi zadržala ljubav.', 'Povećava se nesklad između realnoga i idealnoga ja te se otežava samoaktualizacija.'],
      answer: 'nedostatak bezuvjetnoga prihvaćanja udaljava je od samoaktualizacije',
    },
  ],

  mistakes: [
    '❌ Ego shvaćen kao „egoizam” — ego je razumni posrednik',
    '❌ Bihevioristički odgovor koji govori o osjećajima i željama umjesto o potkrepljenju',
    '❌ Superego sveden na krivnju — izaziva i ponos kad postupimo ispravno',
    '❌ Bandura svrstan među čiste bihevioriste — on uključuje uvjerenja i očekivanja',
  ],

  quiz: [
    {
      q: 'Matej bi pojeo cijelu tortu, ali odreže komad i ostatak ostavi za goste. Koji je dio ličnosti uspostavio ravnotežu?',
      opts: ['id', 'ego', 'superego', 'idealno ja'],
      answer: 1,
      exp: 'Ego usklađuje želju s okolnostima i normama.',
    },
    {
      q: 'Uvjerenje pjevačice da će uspješno otpjevati tešku ariju Bandura naziva:',
      opts: ['samoregulacijom', 'samopoštovanjem', 'recipročnim determinizmom', 'samoefikasnošću'],
      answer: 3,
      exp: 'Samoefikasnost je uvjerenje o uspjehu u određenom zadatku.',
    },
    {
      q: 'Koji pristup objašnjava razlike među ljudima njihovim položajem na dimenzijama?',
      opts: ['osobinski', 'humanistički', 'psihoanalitički', 'bihevioristički'],
      answer: 0,
      exp: 'Osobinski pristup mjeri izraženost trajnih osobina.',
    },
    {
      q: 'Što je zajednička kritika psihoanalitičkoga i humanističkoga pristupa?',
      opts: ['zanemaruju osjećaje', 'temelje se na pokusima sa životinjama', 'teško ih je znanstveno provjeriti', 'proučavaju samo opažljivo ponašanje'],
      answer: 2,
      exp: 'Pojmovi poput nesvjesnoga ili samoaktualizacije teško se mjere.',
    },
  ],

  ultraSummary: [
    'Freud: id, ego, superego i nesvjesno.',
    'Rogers i Maslow: pravo ja i samoaktualizacija.',
    'Skinner: ličnost je naučena potkrepljenjem.',
    'Bandura: samoefikasnost i recipročni determinizam.',
    'Osobinski pristup: dimenzije ličnosti.',
  ],

  connections: [
    { topic: 'Osobine i ispitivanje ličnosti', why: 'Razrađuje petofaktorski model i tehnike ispitivanja' },
    { topic: 'Liječenje i očuvanje mentalnoga zdravlja', why: 'Svaki je pristup razvio svoju vrstu psihoterapije' },
    { topic: 'Operantno uvjetovanje, promatranje i uvid', why: 'Temelj biheviorističkoga i socijalno-kognitivnoga pristupa' },
  ],
}

const osobineIIspitivanje = {
  slug: 'osobine-i-ispitivanje-licnosti',
  title: 'Osobine i ispitivanje ličnosti',
  subtitle: 'Petofaktorski model, upitnici, situacijski testovi i projektivne tehnike',
  duration: '16 min',
  difficulty: 'lako',
  maturaRelevance: 'visoka',
  order: 2,
  katalog: ['B18', 'B20'],

  mustKnow: [
    'Pet dimenzija: ekstraverzija, ugodnost, savjesnost, neuroticizam (suprotno: emocionalna stabilnost) i otvorenost prema iskustvu',
    'Svatko ima položaj na svakoj dimenziji; većina ljudi je oko sredine',
    'H. Eysenck opisao je ekstraverziju i neuroticizam te ih povezao s biološkom osnovom',
    'Temperament je urođeni način reagiranja, vidljiv već u dojenačkoj dobi',
    'Tehnike: upitnici, skale procjene, situacijski testovi, intervju i projektivne tehnike',
    'Projektivne tehnike (Rorschachove mrlje, crtež, TAT) polaze od nejasnoga podražaja i otkrivaju potisnute sadržaje',
  ],

  quickConcept:
    'Ne postoje „tipovi” ljudi u ladicama, nego klizači. Svaki od nas ima pet klizača postavljenih na neku razinu, a njihova kombinacija čini nas prepoznatljivima. Psiholog ih očitava različitim tehnikama, ovisno o tome koga ispituje i zašto.',

  theory: [
    {
      heading: 'Pet velikih dimenzija',
      content: 'U zadatku opis osobe prevedi u dimenziju i položaj: visok ili nizak.',
      table: {
        headers: ['Dimenzija', 'Visok položaj', 'Nizak položaj'],
        rows: [
          ['Otvorenost prema iskustvu', 'znatiželjna, maštovita, voli novo', 'praktična, voli poznato'],
          ['Savjesnost', 'uredna, pouzdana, samodisciplinirana', 'neorganizirana, impulzivna'],
          ['Ekstraverzija', 'društvena, energična, pričljiva', 'povučena, voli mir'],
          ['Ugodnost', 'suradljiva, suosjećajna, povjerljiva', 'sumnjičava, neprijateljska'],
          ['Neuroticizam', 'zabrinuta, promjenjiva raspoloženja', 'smirena, emocionalno stabilna'],
        ],
      },
    },
    {
      heading: 'Tehnike ispitivanja ličnosti',
      content: 'Odabir ovisi o svrsi: za zapošljavanje su prikladni upitnici i situacijski testovi, a kod male djece i za potisnute strahove koriste se projektivne tehnike.',
      table: {
        headers: ['Tehnika', 'Kako izgleda', 'Prednost i nedostatak'],
        rows: [
          ['Upitnik ličnosti', 'osoba procjenjuje tvrdnje o sebi', 'brz i objektivno bodovan; moguće je uljepšavanje'],
          ['Skala procjene', 'osobu procjenjuje netko tko je poznaje', 'pogled izvana; pristranost procjenjivača'],
          ['Situacijski test', 'ponašanje u zadanoj, stvarnoj situaciji', 'vidi se stvarno ponašanje; zahtjevna izvedba'],
          ['Intervju', 'razgovor s osobom', 'fleksibilan; ovisi o ispitivaču'],
          ['Projektivna tehnika', 'tumačenje mrlje, slike ili crteža', 'teže se uljepšava; slaba objektivnost'],
        ],
      },
    },
    {
      heading: 'Nasljeđe i okolina u ličnosti',
      content:
        'Temperament ima snažnu biološku osnovu, a karakter se odnosi na moralnu i voljnu stranu ličnosti koju oblikuju odgoj i kultura. Istraživanja blizanaca pokazuju da nasljeđe objašnjava znatan dio razlika u osobinama, a ostatak ovisi o iskustvima. Osobine su relativno stabilne, ali se s godinama mogu mijenjati; primjerice, savjesnost u odrasloj dobi u prosjeku raste.',
      table: null,
    },
  ],

  maturaPattern:
    'Najčešći je oblik opis osobe ili posla uz pitanje o položaju na dimenziji petofaktorskoga modela. Projektivne tehnike spominju se u 5 od 10 ispita od 2022., a uz njih se redovito vežu djeca i nesvjesni sadržaji.',

  taskPatterns: [
    {
      pattern: 'Koje osobine treba imati osoba za zadani posao?',
      howToSolve: 'Preciznost i rokovi → savjesnost. Suradnja i briga → ugodnost. Nove ideje → otvorenost. Stres i hitnost → emocionalna stabilnost. Rad s publikom → ekstraverzija.',
    },
    {
      pattern: 'Koju tehniku koristi psiholog?',
      howToSolve: 'Nejasna slika ili crtež → projektivna. Simulacija posla → situacijski test. Tvrdnje sa zaokruživanjem → upitnik.',
    },
  ],

  shortcuts: [
    '🌊 OSEUN: Otvorenost – Savjesnost – Ekstraverzija – Ugodnost – Neuroticizam',
    '🎨 Projektivna = osoba „projicira” svoj unutarnji svijet na nejasan podražaj',
    '📋 Upitnik ličnosti nema točnih odgovora, test inteligencije ima',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Dispečer ostaje smiren, precizno bilježi pozive i pokazuje razumijevanje. Koje osobine prepoznaješ? Kako su temperament, obitelj i vršnjaci mogli pridonijeti njihovu razvoju?',
      steps: [
        'Ličnost je razmjerno trajan obrazac doživljavanja i ponašanja. Jedan poziv nije dovoljan za zaključak o osobini.',
        'Smirenost odgovara niskom neuroticizmu, preciznost savjesnosti, a razumijevanje ugodnosti.',
        'Slabija početna reaktivnost može olakšati smireno reagiranje. Temperament ima biološku osnovu, ali nije gotova ličnost.',
        'Kod kuće je mogao učiti provjeravati podatke po uzoru na roditelja. Vršnjaci su mogli poticati pažljivo slušanje tako što su mu rado povjeravali probleme.',
      ],
      answer: 'Emocionalna stabilnost, savjesnost i ugodnost mogu se razvijati međudjelovanjem bioloških sklonosti i iskustva. Opis ne dokazuje uzrok.',
    },
    {
      q: 'Zašto se petogodišnjaka neće ispitivati upitnikom ličnosti i što će psiholog odabrati?',
      steps: ['Dijete ne zna čitati i teško procjenjuje vlastite osobine.', 'Crtežom ili pričom prema slici može izraziti sadržaje koje ne zna opisati riječima.'],
      answer: 'odabrat će projektivnu tehniku, npr. crtež',
    },
  ],

  mistakes: [
    '❌ „Introverti su sramežljivi” — introverzija je manja potreba za društvom, a sramežljivost strah od procjene',
    '❌ Visok neuroticizam protumačen kao duševna bolest — to je osobina, ne poremećaj',
    '❌ Obrambeni mehanizam projekcije pomiješan s projektivnom tehnikom',
    '❌ Odgovor „ugodna je” umjesto „visok položaj na dimenziji ugodnosti”',
  ],

  quiz: [
    {
      q: 'Nora uvijek isprobava nepoznatu hranu i putuje na neobična mjesta. Visoko je na dimenziji:',
      opts: ['savjesnosti', 'neuroticizma', 'otvorenosti prema iskustvu', 'ugodnosti'],
      answer: 2,
      exp: 'Traženje novoga obilježje je otvorenosti.',
    },
    {
      q: 'Kandidati u skupini rješavaju izmišljenu krizu dok ih psiholog opaža. To je:',
      opts: ['situacijski test', 'projektivna tehnika', 'upitnik ličnosti', 'studija slučaja'],
      answer: 0,
      exp: 'Ličnost se procjenjuje u zadanoj situaciji.',
    },
    {
      q: 'Koji je glavni nedostatak upitnika ličnosti?',
      opts: ['ne može se bodovati', 'traje nekoliko dana', 'mjeri samo inteligenciju', 'ispitanik se može prikazati boljim nego što jest'],
      answer: 3,
      exp: 'Odgovori mogu biti društveno poželjni.',
    },
    {
      q: 'Osoba je sumnjičava, hladna i sklona svađi. Ima nizak položaj na dimenziji:',
      opts: ['ekstraverzije', 'ugodnosti', 'otvorenosti prema iskustvu', 'neuroticizma'],
      answer: 1,
      exp: 'Ugodnost obuhvaća povjerenje i suradljivost.',
    },
  ],

  ultraSummary: [
    'OSEUN: pet dimenzija ličnosti.',
    'Navodi se dimenzija i položaj: visok ili nizak.',
    'Temperament je urođen, karakter se oblikuje.',
    'Upitnik je brz, ali se može uljepšati.',
    'Projektivne tehnike otkrivaju potisnuto, ali su manje objektivne.',
  ],

  connections: [
    { topic: 'Teorijski pristupi ličnosti', why: 'Osobinski pristup jedan je od pet velikih pristupa' },
    { topic: 'Metode istraživanja', why: 'Upitnici i testovi moraju biti valjani i pouzdani' },
  ],
}

export const module06Licnost = {
  slug: 'licnost',
  title: 'Ličnost',
  subtitle: 'Pet teorijskih pristupa, dimenzije i tehnike ispitivanja',
  icon: '🎭',
  color: '#c084fc',
  colorDim: 'rgba(192,132,252,.08)',
  order: 6,
  chapters: [pristupiLicnosti, osobineIIspitivanje],
}
