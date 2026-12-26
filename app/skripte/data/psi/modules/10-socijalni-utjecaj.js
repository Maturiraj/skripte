// Modul 10: Socijalni utjecaj i prosocijalno ponašanje (katalog 2026./2027., područje C)

const grupaIUtjecaj = {
  slug: 'grupa-i-socijalni-utjecaj',
  title: 'Grupa i socijalni utjecaj',
  subtitle: 'Konformizam, poslušnost, facilitacija, zabušavanje i deindividuacija',
  duration: '25 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 1,
  katalog: ['C11', 'C12'],

  mustKnow: [
    'Grupa: dvoje ili više ljudi u interakciji, sa zajedničkim ciljem i osjećajem pripadnosti',
    'Obilježja grupe: norme (pravila), uloge (očekivana ponašanja), kohezivnost (povezanost), struktura moći',
    'Konformizam (S. Asch): prilagodba većini; normativni utjecaj (želim biti prihvaćen) i informacijski (mislim da znaju bolje)',
    'Poslušnost autoritetu (S. Milgram): oko dvije trećine ispitanika išlo je do kraja',
    'Socijalna facilitacija: uz druge smo bolji u dobro uvježbanom; inhibicija: lošiji u novom i složenom',
    'Socijalno zabušavanje: manji trud kad se pojedinačni doprinos ne vidi',
    'Deindividuacija: gubitak osjećaja identiteta i odgovornosti u gomili',
  ],

  quickConcept:
    'Ne moramo ni progovoriti s ljudima oko sebe da bi oni promijenili naše ponašanje. Pred publikom trčimo brže, u velikoj skupini povlačimo uže slabije, a u gomili vičemo ono što sami nikada ne bismo. Pojedinac je isti; promijenila se situacija.',

  theory: [
    {
      heading: 'Vrste socijalnoga utjecaja',
      content: 'Za svaku vrstu zapamti signal u tekstu. Zadatak 44 tražio je po tri vrste utjecaja na drugim rokovima 2022. i 2026.',
      table: {
        headers: ['Pojava', 'Signal u tekstu', 'Primjer'],
        rows: [
          ['Konformizam', 'radi isto što i ostali', 'svi ustanu na kraju predstave, pa ustaneš i ti'],
          ['Poslušnost autoritetu', 'naredba nadređenoga', 'vojnik izvrši zapovijed s kojom se ne slaže'],
          ['Socijalna facilitacija', 'publika poboljšava uvježbano', 'biciklistica ruši osobni rekord na utrci'],
          ['Socijalna inhibicija', 'publika pogoršava neuvježbano', 'početnik griješi čim ga netko gleda'],
          ['Socijalno zabušavanje', 'zajednički rad, nevidljiv doprinos', 'u skupini od šestero dvoje ne radi ništa'],
          ['Deindividuacija', 'gomila, maske, anonimnost', 'navijači bacaju stolice'],
          ['Difuzija odgovornosti', 'mnogo svjedoka', 'svatko čeka da netko drugi pozove pomoć'],
          ['Socijalna uloga', 'ponašanje u skladu s položajem', 'novi predradnik postane strog'],
        ],
      },
    },
    {
      heading: 'Tri poznata istraživanja',
      content: 'Uz ime istraživača zapamti što je pokazao. Sva su tri otvorila i etička pitanja.',
      table: {
        headers: ['Istraživač', 'Postupak', 'Nalaz'],
        rows: [
          ['S. Asch', 'procjena duljine crta uz suradnike koji namjerno griješe', 'većina je sudionika barem jednom ponovila očito pogrešan odgovor grupe'],
          ['S. Milgram', 'naredbe da se za pogreške u „pokusu učenja” daju sve jači elektrošokovi (prividni)', 'oko 65 % otišlo je do najveće jačine'],
          ['P. Zimbardo', 'studenti kao čuvari i zatvorenici u simuliranom zatvoru, Stanford', 'uloga i situacija snažno mijenjaju ponašanje; prekinuto nakon šest dana, a danas se metoda ozbiljno kritizira'],
        ],
      },
    },
    {
      heading: 'O čemu ovisi utjecaj',
      content:
        'Konformizam raste s jednoglasnošću većine, važnošću grupe i nejasnoćom zadatka, a naglo pada kad barem jedna osoba podrži drukčije mišljenje. Poslušnost je veća kad je autoritet blizu i djeluje zakonito, a manja kad je žrtva blizu ili drugi odbiju naredbu. Milgramovi ispitanici objašnjavali su da odgovornost snosi znanstvenik. Zabušavanje se smanjuje kad je doprinos vidljiv, zadatak važan, a skupina mala.',
      table: null,
    },
  ],

  maturaPattern:
    'Ovo je najplodnije poglavlje područja C. Konformizam i deindividuacija pojavljuju se u 9 od 10 ispita od 2022., a facilitacija ili inhibicija u 8. Na prvom roku 2024. zadatak 44 tražio je dva objašnjenja poslušnosti u Milgramovu eksperimentu i primjer iz života.',

  taskPatterns: [
    {
      pattern: 'Imenuj tri vrste socijalnoga utjecaja u opisu nereda',
      howToSolve: 'Deindividuacija (anonimnost u gomili), konformizam (slijede druge), difuzija odgovornosti (nitko se ne osjeća odgovornim). Uz svaku napiši što točno u tekstu na nju upućuje.',
    },
    {
      pattern: 'Normativni ili informacijski utjecaj?',
      howToSolve: 'Zna da većina griješi, ali se boji odbacivanja → normativni. Nije siguran pa vjeruje da drugi znaju → informacijski.',
    },
  ],

  shortcuts: [
    '📏 Asch – crte – konformizam; Milgram – šokovi – poslušnost; Zimbardo – zatvor – uloga',
    '🎤 Uvježbano + publika = facilitacija; novo + publika = inhibicija',
    '🎭 Maska skriva lice i savjest → deindividuacija',
    '📜 Norma vrijedi za sve članove, uloga za pojedini položaj',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Nakon koncerta dio publike pod kapuljačama prevrće kontejnere; ostali im se pridružuju, a nitko ne zove policiju. Imenuj i objasni tri vrste socijalnoga utjecaja. (3 boda)',
      steps: ['Deindividuacija: kapuljače i gomila daju anonimnost pa popušta osobna kontrola.', 'Konformizam: ostali se prilagođavaju ponašanju većine.', 'Difuzija odgovornosti: zbog mnogo prisutnih svatko misli da će netko drugi pozvati policiju.'],
      answer: 'deindividuacija, konformizam, difuzija odgovornosti, svaka s dokazom',
    },
    {
      q: 'U školskom radiju svi provjeravaju izvore. Iva montira zvuk, a prijedlozi iskusnog Marka najčešće se prihvaćaju. Ekipa se druži i nakon emisije, ali dio članova izbjegava rad. Analiziraj četiri obilježja grupe i predloži dvije mjere protiv zabušavanja.',
      steps: [
        'Provjera izvora je norma jer vrijedi za sve. Montaža je Ivina uloga jer je vezana uz njezinu zadaću.',
        'Markov utjecaj na odluke upućuje na visok neformalni status. Druženje izvan rada može upućivati na kohezivnost, odnosno povezanost članova.',
        'Podijeli ekipu u manje radne parove i uz svaki prilog navedi pojedinačna zaduženja. Rad svakog člana postaje vidljiviji i raste osobna odgovornost.',
      ],
      answer: 'Razlikuj normu, ulogu, status i kohezivnost. Bliskost članova ne jamči jednak doprinos pa pomažu manji timovi i vidljivi zadaci.',
    },
  ],

  mistakes: [
    '❌ Konformizam i poslušnost izjednačeni — prvi je prilagodba jednakima, druga izvršavanje naredbe',
    '❌ „Publika uvijek pomaže” — neuvježbane radnje pogoršava',
    '❌ Milgramovi ispitanici opisani kao okrutni ljudi — zaključak je upravo da su bili obični',
    '❌ Putnici u tramvaju nazvani grupom — nema zajedničkoga cilja ni pripadnosti',
  ],

  quiz: [
    {
      q: 'Učenik na školskom satu prvi put žonglira pred razredom i sve mu ispada, a kod kuće mu je išlo bolje. To je:',
      opts: ['socijalna facilitacija', 'socijalna inhibicija', 'deindividuacija', 'konformizam'],
      answer: 1,
      exp: 'Prisutnost drugih pogoršava slabo uvježbanu radnju.',
    },
    {
      q: 'Turist ne zna kako se koristi karta u podzemnoj pa oponaša domaće putnike. Koji je to utjecaj?',
      opts: ['normativni', 'autoritet', 'zabušavanje', 'informacijski'],
      answer: 3,
      exp: 'Druge koristi kao izvor informacija.',
    },
    {
      q: '„U našem se timu nikada ne kasni.” Koje je to obilježje grupe?',
      opts: ['socijalna norma', 'socijalna uloga', 'kohezivnost', 'interakcija'],
      answer: 0,
      exp: 'Riječ je o pravilu ponašanja za sve članove.',
    },
    {
      q: 'Što je istraživao S. Milgram?',
      opts: ['sukob skupina', 'pamćenje', 'poslušnost autoritetu', 'privrženost'],
      answer: 2,
      exp: 'Provjeravao je koliko će ljudi slušati naredbe koje štete drugomu.',
    },
    {
      q: 'U kojoj će skupini biti najmanje zabušavanja?',
      opts: ['trideset ljudi povlači uže', 'troje učenika s podijeljenim zadatcima i vlastitim ocjenama', 'razred dobiva jednu zajedničku ocjenu', 'anonimna internetska peticija'],
      answer: 1,
      exp: 'Skupina je mala, a doprinos vidljiv.',
    },
  ],

  ultraSummary: [
    'Grupa ima norme, uloge, koheziju i strukturu moći.',
    'Asch – konformizam; Milgram – poslušnost; Zimbardo – uloga.',
    'Facilitacija: bolje u uvježbanom; inhibicija: lošije u novom.',
    'Zabušavanje raste s nevidljivošću doprinosa.',
    'Deindividuacija: anonimnost briše osobnu kontrolu.',
  ],

  connections: [
    { topic: 'Prosocijalno ponašanje', why: 'Difuzija odgovornosti objašnjava zašto promatrači ne pomažu' },
    { topic: 'Uvjeravanje i otpornost na pritisak', why: 'I vršnjački je pritisak oblik socijalnoga utjecaja' },
    { topic: 'Kako nastaje istraživanje', why: 'Klasični eksperimenti danas ne bi prošli etičku provjeru' },
  ],
}

const uvjeravanje = {
  slug: 'uvjeravanje-i-otpornost',
  title: 'Uvjeravanje i otpornost na pritisak',
  subtitle: 'Središnji i periferni put, oglasi, mediji i politika',
  duration: '18 min',
  difficulty: 'srednje',
  maturaRelevance: 'visoka',
  order: 2,
  katalog: ['C13', 'C14', 'C15'],

  mustKnow: [
    'Persuazija (uvjeravanje) je komunikacija kojoj je cilj promijeniti stavove ili ponašanje',
    'Središnji put: činjenice i jaki argumenti; promjena je trajnija',
    'Periferni put: emocije, privlačnost, slavne osobe, glazba; promjena je kraća',
    'Uspjeh ovisi o izvoru (stručnost, povjerenje, privlačnost), poruci, kanalu i publici',
    'Strah u poruci djeluje samo ako je umjeren i ako se ponudi rješenje',
    'Cijepljenje stavova (W. McGuire): izlaganje slabim protuargumentima jača otpornost',
    'Otpornost jačaju znanje, kritičko mišljenje, unaprijed pripremljen odgovor i barem jedan saveznik',
  ],

  quickConcept:
    'Oglas za mobitel može ti reći koliko sati traje baterija ili pokazati sretne ljude na plaži. Prvo traži da razmisliš, drugo da osjetiš. Kad znaš koji se put koristi, poruka gubi dio svoje moći, a to je pola otpornosti.',

  theory: [
    {
      heading: 'Dva puta uvjeravanja',
      content: 'U višestrukom izboru redovito dobiješ četiri slogana i biraš onaj koji koristi zadani put.',
      table: {
        headers: ['', 'Središnji put', 'Periferni put'],
        rows: [
          ['Na čemu počiva', 'podatci, dokazi, usporedba', 'emocije, izgled, popularnost'],
          ['Kad djeluje', 'publika je zainteresirana i ima vremena', 'publika je umorna, rastresena ili nezainteresirana'],
          ['Trajnost', 'dulja', 'kraća'],
          ['Primjer: bicikl', '„Okvir 9 kg, jamstvo 10 godina.”', '„Osjeti vjetar slobode!”'],
        ],
      },
    },
    {
      heading: 'Kako na nas djeluju oglasi, mediji i politika',
      content: 'Isti se postupci koriste za prodaju, humanitarne akcije i političke kampanje.',
      table: {
        headers: ['Postupak', 'Psihološko načelo', 'Primjer'],
        rows: [
          ['Slavna osoba uz proizvod', 'privlačnost izvora, uvjetovanje', 'sportašica pije određeni napitak'],
          ['„Milijun zadovoljnih kupaca”', 'konformizam', 'biramo ono što biraju drugi'],
          ['„Još samo danas!”', 'oskudnost', 'žurba smanjuje promišljanje'],
          ['Ponavljanje slogana', 'poznato nam je draže', 'politička parola na svakom panou'],
          ['Od male do velike molbe', 'želja za dosljednošću', 'prvo potpis, zatim donacija'],
        ],
      },
    },
    {
      heading: 'Kako razviti otpornost',
      content:
        'McGuireova zamisao polazi od medicine: mala doza slabijega „uzročnika” stvara obranu. Učenici koji unaprijed uvježbaju odgovore na nagovaranje na pušenje kasnije ga lakše odbijaju. Pomaže i provjera izvora: tko govori, što time dobiva, koji su dokazi i što je prešućeno? Aschovi pokusi pokazuju da je dovoljna jedna osoba koja misli drukčije da pritisak grupe znatno oslabi. Zato vrijedi biti taj prvi glas, ali i podržati ga.',
      table: null,
    },
  ],

  maturaPattern:
    'Uvjeravanje se pojavljuje u 7 od 10 ispita od 2022., najčešće prepoznavanjem središnjega ili perifernoga puta u sloganu. Zadatak 44 na prvom roku 2023. tražio je svrhu persuazije i dva načina uvjeravanja u turističkoj reklami. Cijepljenje stavova bilo je kratki odgovor na drugom roku 2026.',

  taskPatterns: [
    {
      pattern: 'Koji slogan koristi središnji (periferni) put?',
      howToSolve: 'Može li se tvrdnja provjeriti brojkom ili činjenicom? Središnji. Obećava li osjećaj, izgled ili ugled? Periferni.',
    },
    {
      pattern: 'Objasni svrhu persuazije i dva načina u oglasu',
      howToSolve: 'Prvo definiraj: komunikacija kojom se želi promijeniti stav. Zatim po jedna rečenica za jake argumente i za emocije, obje s primjerom iz zadanoga oglasa.',
    },
  ],

  shortcuts: [
    '🧮 Središnji = sadržaj; periferni = pakiranje',
    '💉 Cijepljenje stavova: mala doza protuargumenta → obrana',
    '🔍 Pitaj: tko, zašto, koji dokaz, što nedostaje?',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Grad želi potaknuti građane na vožnju biciklom. Objasni svrhu uvjeravanja te osmisli jednu poruku za središnji i jednu za periferni put. (3 boda)',
      steps: ['Svrha: promijeniti stav i ponašanje građana prema bicikliranju.', 'Središnji: „Biciklom do posla uštedi 40 € mjesečno i smanji rizik od srčanih bolesti.”', 'Periferni: plakat nasmijane skupine prijatelja uz more i poruka „Grad je tvoj!”.'],
      answer: 'promjena stava; podatci za središnji, emocije za periferni put',
    },
    {
      q: 'Vršnjaci nagovaraju Doru na energetsko piće. Kako bi joj pomoglo cijepljenje stavova i koji još čimbenik jača njezinu otpornost?',
      steps: ['Unaprijed je čula tipične nagovore i uvježbala odgovore („Imam trening, ne pijem to”).', 'Zato je spremna kad se pravi pritisak dogodi.', 'Ako je i prijateljica odbije, pritisak većine naglo slabi.'],
      answer: 'uvježbani protuargumenti i podrška barem jedne osobe',
    },
  ],

  mistakes: [
    '❌ „Preporučuju stručnjaci” automatski svrstano u središnji put — bez dokaza djeluje ugled izvora; pogledaj ostale ponuđene odgovore',
    '❌ Persuazija izjednačena s laži — uvjeravati se može i točnim podatcima',
    '❌ Zastrašivanje kao najbolji način — prejak strah bez rješenja izaziva negiranje',
    '❌ Cijepljenje stavova shvaćeno kao izbjegavanje suprotnih mišljenja — ono traži izlaganje njima',
  ],

  quiz: [
    {
      q: 'Koji slogan koristi središnji put uvjeravanja?',
      opts: ['„Miris koji osvaja!”', '„Jer ti to zaslužuješ!”', '„Perilica troši 45 litara vode i ima jamstvo pet godina.”', '„Budi dio priče!”'],
      answer: 2,
      exp: 'Nudi provjerljive podatke.',
    },
    {
      q: 'Izlaganje slabijim protuargumentima radi jačanja otpornosti naziva se:',
      opts: ['cijepljenje stavova', 'konformizam', 'periferni put', 'kognitivna disonanca'],
      answer: 0,
      exp: 'Naziv je preuzet iz medicinske usporedbe s cijepljenjem.',
    },
    {
      q: 'Kad će periferni put biti najdjelotvorniji?',
      opts: ['kad je publika vrlo zainteresirana', 'kad se traži trajna promjena', 'kad publika dobro poznaje temu', 'kad publika površno prati poruku'],
      answer: 3,
      exp: 'Bez promišljanja o sadržaju djeluju privlačnost i emocije.',
    },
    {
      q: '„Već se prijavilo 5000 maturanata, a ti?” Na koje načelo računa oglas?',
      opts: ['na strah', 'na konformizam', 'na autoritet', 'na uvid'],
      answer: 1,
      exp: 'Ponašanje mnoštva predstavlja se kao ispravan izbor.',
    },
  ],

  ultraSummary: [
    'Persuazija mijenja stavove komunikacijom.',
    'Središnji put: argumenti; periferni: emocije i privlačnost.',
    'Važni su izvor, poruka, kanal i publika.',
    'Cijepljenje stavova uvježbava obranu.',
    'Jedan saveznik znatno smanjuje pritisak grupe.',
  ],

  connections: [
    { topic: 'Klasično uvjetovanje', why: 'Proizvod uparen s ugodnim prizorom sam počinje izazivati ugodu' },
    { topic: 'Stavovi, stereotipi i predrasude', why: 'Mediji mogu i širiti i smanjivati stereotipe' },
  ],
}

const prosocijalno = {
  slug: 'prosocijalno-ponasanje',
  title: 'Prosocijalno ponašanje',
  subtitle: 'Zašto pomažemo, zašto ponekad ne i kako graditi solidarnost',
  duration: '18 min',
  difficulty: 'srednje',
  maturaRelevance: 'ključna',
  order: 3,
  katalog: ['C16', 'C17', 'C18', 'C19'],

  mustKnow: [
    'Prosocijalno ponašanje: svaki postupak kojemu je cilj dobrobit drugih',
    'Altruizam: pomaganje bez očekivanja koristi, ponekad i uz vlastiti rizik',
    'Efekt promatrača: što je više svjedoka, manja je vjerojatnost da će pojedinac pomoći',
    'Glavni razlozi: difuzija odgovornosti, nejasna situacija i procjena da ne znamo pomoći',
    'Češće pomažemo kad nismo u žurbi, kad vidimo da drugi pomažu i kad nam je osoba slična',
    'Teorije: evolucijska, socijalne razmjene, empatije i altruizma, norme odgovornosti i uzajamnosti',
    'Solidarnost se uči: modelima, iskustvom pomaganja i razvijanjem empatije',
  ],

  quickConcept:
    'Ako ti pozli u punom tramvaju, možda ćeš pomoć čekati dulje nego na praznoj stanici s jednim prolaznikom. Nisu ljudi u tramvaju lošiji, nego svatko misli da će pomoći netko drugi. Zato u nuždi uvijek pokaži na jednu osobu: „Vi u plavoj jakni, nazovite 112.”',

  theory: [
    {
      heading: 'Koraci do pomoći',
      content: 'J. Darley i B. Latané pokazali su da pomoć može izostati na bilo kojem od pet koraka.',
      table: {
        headers: ['Korak', 'Što ga može prekinuti'],
        rows: [
          ['1. Primijetiti događaj', 'žurba, pogled u mobitel'],
          ['2. Shvatiti ga kao hitan', 'drugi su mirni, pa mislimo da nije ozbiljno'],
          ['3. Preuzeti odgovornost', 'difuzija odgovornosti među svjedocima'],
          ['4. Znati kako pomoći', '„Ne znam prvu pomoć.”'],
          ['5. Odlučiti djelovati', 'strah od opasnosti, sramote ili posljedica'],
        ],
      },
    },
    {
      heading: 'Zašto pomažemo',
      content: 'Na drugom roku 2025. za 3 boda tražile su se tri teorije i objašnjenje nepomaganja prema svakoj od njih.',
      table: {
        headers: ['Teorija', 'Objašnjenje pomaganja', 'Kad ne pomažemo'],
        rows: [
          ['Evolucijska', 'pomažemo srodnicima i tako čuvamo zajedničke gene', 'osoba nam nije u rodu'],
          ['Socijalne razmjene', 'dobitak je veći od gubitka', 'pomoć je preskupa ili opasna'],
          ['Empatija i altruizam', 'suosjećamo pa želimo ublažiti patnju', 'ne uživljavamo se u položaj osobe'],
          ['Norma socijalne odgovornosti', 'treba pomoći onima koji ovise o nama', 'norma nije usvojena'],
          ['Norma uzajamnosti', 'pomažemo onima koji su pomogli ili bi mogli pomoći nama', 'ne očekujemo da će nam uzvratiti'],
        ],
      },
    },
    {
      heading: 'Kako razvijati solidarnost',
      content:
        'Djeca uče pomagati gledajući odrasle koji pomažu, a ne slušajući savjete. Volontiranje povezuje različite ljude i razbija predrasude, jača osjećaj smisla i pripadanja te koristi i onomu tko pomaže. Primjeri: vršnjačka pomoć u učenju, darivanje krvi, uključivanje doseljenoga učenika u društvo, pomoć starijem susjedu ili zagovaranje pristupačne škole za učenike s invaliditetom. Važno je pitati osobu treba li joj pomoć i kakva, kako joj ne bismo oduzeli samostalnost.',
      table: null,
    },
  ],

  maturaPattern:
    'Efekt promatrača ili difuzija odgovornosti pojavljuju se u svih 10 ispita od 2022. Na prvom roku 2026. zadatak 44 tražio je definiciju efekta promatrača i dva razloga na zadanom primjeru, a na drugom roku 2025. teorije pomaganja. Altruizam je čest kratki odgovor.',

  taskPatterns: [
    {
      pattern: 'Definiraj efekt promatrača i objasni razloge na primjeru',
      howToSolve: 'Definicija: s brojem svjedoka pada vjerojatnost pomoći. Razlog 1: difuzija odgovornosti. Razlog 2: tuđa mirnoća tumači se kao znak da nije hitno. Svaki poveži s ljudima iz teksta.',
    },
    {
      pattern: 'Koji uvjeti povećavaju vjerojatnost pomoći?',
      howToSolve: 'Navedi situacijske uvjete, a ne osobine: malo promatrača, nema žurbe, netko već pomaže, sličnost sa žrtvom, manje mjesto.',
    },
  ],

  shortcuts: [
    '👥 Više očiju, manje ruku → efekt promatrača',
    '🫱 Prosocijalno = svaka pomoć; altruizam = pomoć bez koristi za sebe',
    '📣 U nuždi se obrati jednoj konkretnoj osobi i razbij difuziju odgovornosti',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Biciklist je pao na prometnom trgu. Dvadesetak ljudi gleda, neki snimaju, nitko ne prilazi. Definiraj pojavu i objasni dva razloga. (3 boda)',
      steps: ['Efekt promatrača: s većim brojem prisutnih smanjuje se vjerojatnost da će pojedinac pomoći.', 'Difuzija odgovornosti: svatko od dvadesetak ljudi očekuje da će prići netko drugi.', 'Pogrešna procjena: budući da su drugi mirni i snimaju, čini se da pad nije ozbiljan.'],
      answer: 'efekt promatrača; difuzija odgovornosti; situacija nije protumačena kao hitna',
    },
    {
      q: 'Osmisli prosocijalnu akciju za razred u koji je došla učenica koja tek uči hrvatski i objasni njezinu važnost za solidarnost.',
      steps: ['Svaki tjedan drugi učenik postaje jezični partner i zajedno uče nove riječi.', 'Učenica zauzvrat razred uči osnovama svojega jezika, pa je odnos ravnopravan.', 'Kontakt i suradnja razvijaju empatiju i smanjuju predrasude.'],
      answer: 'partnerstvo u učenju jezika; ravnopravna suradnja gradi pripadanje i solidarnost',
    },
  ],

  mistakes: [
    '❌ Efekt promatrača objašnjen bešćutnošću ljudi — uzrok je situacija',
    '❌ Svako pomaganje nazvano altruizmom — ako očekuješ nagradu ili pohvalu, nije altruizam',
    '❌ Difuzija odgovornosti i deindividuacija zamijenjene — prva objašnjava nečinjenje, druga gubitak kontrole',
    '❌ Navedene osobine („dobar čovjek”) kad se traže situacijski uvjeti',
  ],

  quiz: [
    {
      q: 'U kojoj je situaciji najvjerojatnije da će ti pojedinac pomoći?',
      opts: ['na punom stadionu', 'u gužvi velegradskoga kolodvora', 'kad su svi u žurbi', 'na šumskoj stazi s jednim planinarom'],
      answer: 3,
      exp: 'Jedini svjedok ne može odgovornost prebaciti na druge.',
    },
    {
      q: 'Anonimni darivatelj bubrega nepoznatoj osobi primjer je:',
      opts: ['altruizma', 'norme uzajamnosti', 'konformizma', 'socijalne facilitacije'],
      answer: 0,
      exp: 'Pomaže uz vlastitu žrtvu, bez očekivanja koristi.',
    },
    {
      q: 'Čovjek ne ulazi u nabujalu rijeku jer procjenjuje da bi mogao stradati. Koja teorija to objašnjava?',
      opts: ['evolucijska', 'norma uzajamnosti', 'socijalne razmjene', 'teorija privrženosti'],
      answer: 2,
      exp: 'Procijenio je da je moguća cijena pomoći veća od dobitka.',
    },
    {
      q: 'Što je difuzija odgovornosti?',
      opts: ['okrivljavanje žrtve', 'raspršivanje odgovornosti na sve prisutne', 'preuzimanje vodstva', 'pristajanje na naredbu'],
      answer: 1,
      exp: 'S brojem svjedoka smanjuje se osobni osjećaj obveze.',
    },
  ],

  ultraSummary: [
    'Prosocijalno: za dobrobit drugih; altruizam: bez koristi za sebe.',
    'Više promatrača, manja vjerojatnost pomoći.',
    'Razlozi: difuzija odgovornosti, nejasnoća, neznanje.',
    'Teorije: evolucija, razmjena, empatija, norme.',
    'Solidarnost se uči modelima i iskustvom pomaganja.',
  ],

  connections: [
    { topic: 'Grupa i socijalni utjecaj', why: 'Difuzija odgovornosti djeluje i u neredima i kod nepomaganja' },
    { topic: 'Operantno uvjetovanje, promatranje i uvid', why: 'Pomaganje se uči po modelu i potkrepljenjem' },
  ],
}

export const module10SocijalniUtjecaj = {
  slug: 'socijalni-utjecaj',
  title: 'Socijalni utjecaj i prosocijalno ponašanje',
  subtitle: 'Grupa, konformizam, poslušnost, uvjeravanje i pomaganje',
  icon: '👥',
  color: '#f87171',
  colorDim: 'rgba(248,113,113,.08)',
  order: 10,
  chapters: [grupaIUtjecaj, uvjeravanje, prosocijalno],
}
