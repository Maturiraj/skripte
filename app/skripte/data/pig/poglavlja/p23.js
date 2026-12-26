// PIG-23 · Aktualni propisi, izvori i probni ispit. Oblik polja: wiewers/lekcija/README.md, primjer: __tests__/skripte/primjeri/drustveni.js
// Zahtjevi: nema, poglavlje je priprema ili sistematizacija. Zato su svi popisi `pokriva` prazni.
// Primjeri s brojkama su izmišljeni. Riješeni primjeri su u blokovima `savjet` jer blok `primjer` traži neprazan `pokriva`.
const poglavlje = {
  broj: 23,
  oznaka: 'P23',
  naslov: 'Aktualni propisi, izvori i probni ispit',
  uvod: 'Ovo je dodatna priprema koja povezuje gradivo politike, gospodarstva i civilnoga društva. Učiš provjeriti vrijedi li neki propis, pravilno pročitati podatak i složiti produženi odgovor, a na kraju se provjeravaš kratkim probnim ispitom.',
  trajanje: '60 min',
  provjera: {
    datum: '2026-12-26',
    izvori: [
      ['Narodne novine, službeni list Republike Hrvatske', 'https://narodne-novine.nn.hr'],
      ['Ustav Republike Hrvatske, pročišćeni tekst (Zakon.hr, neslužbena baza)', 'https://www.zakon.hr/z/94/ustav-republike-hrvatske'],
      ['Državni zavod za statistiku', 'https://dzs.gov.hr'],
      ['Hrvatska narodna banka', 'https://www.hnb.hr'],
      ['Eurostat', 'https://ec.europa.eu/eurostat'],
    ],
  },

  dijagnostika: [
    { q: 'Gdje ćeš potražiti službeno objavljen tekst hrvatskoga zakona?', o: ['na portalu s vijestima', 'u Narodnim novinama', 'u stranačkom programu', 'na forumu za maturante'], t: 1, exp: 'Narodne novine službeni su list u kojem se zakoni objavljuju prije stupanja na snagu.', lekcija: 'propisi' },
    { q: 'Zakon je objavljen danas. Što još moraš pronaći da znaš primjenjuje li se već?', o: ['broj stranica zakona', 'ime novinara koji je pisao o njemu', 'odredbu o stupanju na snagu i o primjeni', 'broj komentara na društvenim mrežama'], t: 2, exp: 'Dan objave, dan stupanja na snagu i početak primjene mogu biti tri različita datuma.', lekcija: 'propisi' },
    { q: 'Plaća je porasla 5 %, a cijene također 5 %. Što se dogodilo s kupovnom moći?', o: ['Ostala je približno ista.', 'Porasla je za 10 %.', 'Porasla je za 5 %.', 'Prepolovila se.'], t: 0, exp: 'Nominalni rast potpuno je poništen rastom cijena, pa se za plaću kupuje jednako kao prije.', lekcija: 'podaci' },
    { q: 'Što znači oznaka „u milijunima eura” iznad tablice?', o: ['Svi su iznosi točno jedan milijun.', 'Iznosi su postotci.', 'Iznosi su po stanovniku.', 'Svaki broj treba čitati kao toliko milijuna eura.'], t: 3, exp: 'Jedinica vrijedi za cijelu tablicu. Broj 250 tada znači 250 milijuna eura.', lekcija: 'podaci' },
    { q: 'Zadatak traži da **objasniš** neku pojavu. Što je najvažnije?', o: ['nabrojiti što više pojmova', 'pokazati vezu uzroka i posljedice', 'napisati vlastiti dojam', 'prepisati zadani tekst'], t: 1, exp: 'Objašnjenje pokazuje zašto i kako nešto dovodi do posljedice. Sam popis pojmova to ne pokazuje.', lekcija: 'odgovor' },
  ],

  lekcije: [
    {
      id: 'propisi',
      naslov: 'Vrijedi li to još? Provjera propisa',
      pokriva: [],
      blokovi: [
        { p: 'Propisi se mijenjaju. Udžbenik, bilješke ili video mogu biti točni u trenutku nastanka, a danas zastarjeli. Zato svaki podatak o pravu, roku, iznosu ili nadležnosti možeš provjeriti na **izvoru**.' },
        { p: '**Narodne novine** službeni su list Republike Hrvatske. Prema Ustavu zakoni i drugi propisi državnih tijela objavljuju se u njima prije nego što stupe na snagu. Oznaka poput **NN 85/10** znači: broj 85 iz 2010. godine.' },
        { p: 'Zakon se s vremenom mijenja i dopunjuje. **Pročišćeni tekst** spaja izvorni zakon i izmjene u jednu cjelinu, pa je lakši za čitanje. Pazi tko ga je izradio. Tekst u privatnoj bazi ili na tuđoj stranici koristan je pomoćni alat, ali nije službena objava. Numeracija članaka može se razlikovati među izdanjima.' },
        { tablica: { naslov: 'Tri datuma koja se lako pomiješaju', zaglavlje: ['Datum', 'Što znači', 'Gdje ga tražiš'], redci: [
          ['objava', 'propis je tiskan ili objavljen u službenom listu', 'u zaglavlju broja Narodnih novina'],
          ['stupanje na snagu', 'propis postaje dio važećeg prava', 'u pravilu u završnim odredbama'],
          ['početak primjene', 'od tada se pravilo stvarno primjenjuje; može biti kasniji', 'u prijelaznim i završnim odredbama'],
        ] } },
        { kljuc: ['Stupanje na snagu prema Ustavu', 'Zakon stupa na snagu **najranije osmi dan** od dana objave, osim ako je zbog osobito opravdanih razloga zakonom drukčije određeno. Propisi u pravilu ne djeluju unatrag. Iznimno, pojedine odredbe zakona mogu imati povratno djelovanje iz posebno opravdanih razloga.'] },
        { savjet: ['Riješeni primjer: koji tekst vrijedi?', 'Zadatak: izmišljeni zakon objavljen je u ožujku, u njemu piše da stupa na snagu osmoga dana od objave, a da se jedna odredba primjenjuje od 1. siječnja sljedeće godine. Vrijedi li ta odredba za slučaj iz lipnja iste godine? **1. korak:** zakon je u lipnju na snazi, jer je osmi dan od objave prošao. **2. korak:** za tu je odredbu određen kasniji početak primjene. **3. korak:** slučaj iz lipnja nastao je prije toga datuma. **Odgovor:** ne, ta se odredba u lipnju još ne primjenjuje, iako je zakon na snazi.'] },
        { greske: ['„Ako je zakon izglasan, već vrijedi.” Između izglasavanja i primjene stoje proglašenje, objava i stupanje na snagu.', '„Prvi tekst koji nađem tražilicom je važeći.” To može biti stara verzija ili prijedlog.', '„Prijedlog i nacrt isto su što i zakon.” Nacrt u javnom savjetovanju i prijedlog u Saboru još ne obvezuju.'] },
        { provjera: { q: 'Na internetu nađeš nacrt zakona objavljen radi javnog savjetovanja. Kako ga smiješ koristiti?', o: ['Kao važeće pravilo od dana objave.', 'Kao službeni pročišćeni tekst.', 'Kao prikaz onoga što se predlaže, a ne onoga što vrijedi.', 'Kao odluku Ustavnog suda.'], t: 2, exp: 'Nacrt se još može promijeniti ili uopće ne biti donesen. Važeći propis objavljuje se u Narodnim novinama.' } },
      ],
    },
    {
      id: 'podaci',
      naslov: 'Kako čitati podatke DZS-a, HNB-a i Eurostata',
      pokriva: [],
      blokovi: [
        { p: '**Državni zavod za statistiku (DZS)** glavni je izvor službene statistike u Hrvatskoj, primjerice o cijenama, zaposlenosti i BDP-u. **Hrvatska narodna banka (HNB)** objavljuje podatke o novcu, kreditima, kamatama i bankama. **Eurostat** je statistički ured Europske unije i pomaže usporediti države.' },
        { p: 'Prije računanja pročitaj četiri stvari: **što** se mjeri, za koje **razdoblje i mjesto**, u kojoj **jedinici** i s čime se uspoređuje. Uz podatak zapiši i datum kada si ga preuzeo ili preuzela, jer se prve procjene mogu naknadno ispraviti.' },
        { tablica: { naslov: 'Oznake koje mijenjaju značenje broja', zaglavlje: ['Oznaka', 'Značenje', 'Na što paziti'], redci: [
          ['nominalno', 'iznos po cijenama tadašnjega razdoblja', 'rast može biti samo rast cijena'],
          ['realno', 'učinak promjene cijena je uklonjen', 'pokazuje promjenu količine ili kupovne moći'],
          ['međugodišnje', 'usporedba s istim razdobljem prethodne godine', 'nije isto što i promjena od prošlog mjeseca'],
          ['po stanovniku', 'ukupna vrijednost podijeljena brojem stanovnika', 'ne pokazuje kako je dohodak raspodijeljen'],
          ['postotni bod', 'razlika dvaju postotaka', 'porast s 4 % na 6 % iznosi 2 postotna boda, a relativno 50 %'],
        ] } },
        { p: 'Za međunarodne usporedbe postoje posebne mjere. **HIPC** je usklađeni indeks potrošačkih cijena koji države računaju po zajedničkim pravilima. **Standard kupovne moći** umanjuje učinak razlika u razinama cijena među državama. Od 1. siječnja 2023. službena je valuta Hrvatske euro, pa stare iznose u kunama preračunaj po fiksnom tečaju **1 euro = 7,53450 kuna** prije usporedbe.' },
        { savjet: ['Riješeni primjer: nominalni i realni rast', 'Izmišljeni podaci: prosječna neto plaća u gradu A porasla je s 1 000 na 1 060 eura, a cijene su u istom razdoblju porasle 4 %. **1. korak:** nominalni rast je (1 060 − 1 000) : 1 000 = 6 %. **2. korak:** realni rast je 1,06 : 1,04 − 1, približno 1,9 %. **3. korak:** brzo oduzimanje 6 − 4 = 2 daje samo procjenu. **Odgovor:** kupovna moć porasla je za oko 1,9 %, a ne za 6 %.'] },
        { greske: ['„Inflacija je pala, znači cijene su niže.” Ako je inflacija i dalje pozitivna, cijene i dalje rastu, samo sporije.', '„Veći ukupni BDP znači viši životni standard.” Treba gledati i broj stanovnika, razinu cijena i raspodjelu.', '„Dvije brojke iz različitih izvora smijem uvijek zbrojiti.” Najprije provjeri imaju li istu definiciju, razdoblje i jedinicu.'] },
        { provjera: { q: 'Nezaposlenost je u izmišljenoj zemlji pala s 10 % na 8 %. Koja je tvrdnja točna?', o: ['Pala je za 2 postotna boda, odnosno relativno za 20 %.', 'Pala je za 2 %, odnosno za 20 postotnih bodova.', 'Pala je za 8 postotnih bodova.', 'Pala je za 25 % i 2 boda.'], t: 0, exp: 'Razlika stopa je 10 − 8 = 2 postotna boda, a u odnosu na početnih 10 to je smanjenje od 20 %.' } },
      ],
    },
    {
      id: 'odgovor',
      naslov: 'Kako pisati produženi odgovor',
      pokriva: [],
      blokovi: [
        { p: 'Najprije pronađi **glagol** u zadatku i prebroji što se točno traži. Ako pitanje ima dva dijela, odgovor treba imati dva vidljiva dijela. Piši kratkim rečenicama i koristi stručne pojmove samo kad ih znaš povezati sa situacijom.' },
        { tablica: { naslov: 'Što traži koji glagol', zaglavlje: ['Glagol', 'Što napisati', 'Provjeri sebe'], redci: [
          ['imenuj', 'točan naziv ili primjer', 'jesam li naveo ili navela traženi broj primjera'],
          ['objasni', 'uzrok, vezu i posljedicu', 'piše li zašto'],
          ['usporedi', 'sličnost ili razliku prema istom kriteriju', 'govorim li o obje strane'],
          ['analiziraj', 'rastavi situaciju na dijelove i pokaži odnose', 'koristim li podatke iz zadatka'],
          ['predloži', 'izvedivu mjeru i njezin očekivani učinak', 'tko, što i s kojim ograničenjem'],
        ] } },
        { kljuc: ['Kostur odgovora', '**Tvrdnja** (izravno odgovori), **objašnjenje** (zašto i kako), **primjer ili podatak** (iz zadatka), **zaključak** (vrati se na pitanje). Ako se traži vlastiti stav, navedi razlog i barem jedno ograničenje ili protuargument.'] },
        { savjet: ['Riješeni primjer: predloži mjeru', 'Zadatak: učenici u mjestu kasne jer autobus stiže nakon početka nastave. Predloži rješenje i navedi ograničenje. **1. korak, tvrdnja:** vozni red treba uskladiti s početkom nastave. **2. korak, objašnjenje:** raniji dolazak uklanja glavni uzrok kašnjenja. **3. korak, provedba:** škola i učenici prikupe podatke o dolascima i predlože izmjenu tijelu koje organizira prijevoz i prijevozniku. **4. korak, ograničenje:** ista linija možda vozi i radnike, pa treba provjeriti koga bi promjena pogodila. **Zaključak:** mjera je jeftina ako se može provesti bez dodatnog vozila, ali to prvo treba utvrditi.'] },
        { p: 'Razlikuj **opis** od **procjene**. „Općina je povećala naknadu” je opis koji se može provjeriti. „Povećanje nije pravedno” je procjena i traži mjerilo, primjerice koga opterećuje i što se za nju dobiva. U odgovoru o politici ocjenjuj argumente i postupke, a ne simpatije prema strankama.' },
        { greske: ['Dugačak uvod prije odgovora na pitanje.', 'Popis pojmova bez veze među njima.', 'Izmišljen podatak umjesto onoga iz zadatka.', 'Prijedlog „treba to riješiti” bez nositelja i konkretne radnje.'] },
        { provjera: { q: 'Koja je rečenica najbolji početak odgovora na „Objasni zašto viša cijena ulaznica može smanjiti posjet muzeju”?', o: ['Muzeji su važni za kulturu svake države.', 'Uz ostale nepromijenjene uvjete viša cijena smanjuje traženu količinu jer dio ljudi odustaje.', 'Osobno ne volim skupe ulaznice.', 'Ponuda, potražnja, tržište, cijena.'], t: 1, exp: 'Rečenica izravno odgovara, imenuje vezu i navodi razlog. Ostale su preopćenite, osobne ili samo nabrajaju pojmove.' } },
      ],
    },
    {
      id: 'probni',
      naslov: 'Mali probni ispit',
      pokriva: [],
      blokovi: [
        { p: 'Na kartici **Kviz** čeka te 14 novih pitanja iz politike, gospodarstva i civilnoga društva, a na kartici **Vježbe** dva zadatka u kojima pišeš. Ovo je vježba za samoprovjeru, a ne kopija ispita na maturi.' },
        { savjet: ['Kako ga riješiti', 'Radi bez bilježaka. Za svaki odgovor zapiši jesi li siguran ili sigurna, dvojiš li ili pogađaš. Nakon rješavanja pročitaj objašnjenja i vrati se na poglavlja u kojima si pogađao ili pogađala, čak i ako je odgovor bio točan.'] },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Ustav Republike Hrvatske (NN 56/90, 135/97, 8/98, 113/00, 124/00, 28/01, 41/01, 55/01, 76/10, 85/10, 5/14), Narodne novine, Državni zavod za statistiku, Hrvatska narodna banka i Eurostat. Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  kartice: [
    ['Narodne novine', 'Službeni list Republike Hrvatske u kojem se objavljuju propisi.'],
    ['Pročišćeni tekst', 'Tekst propisa u kojem su izmjene i dopune spojene s izvornikom.'],
    ['Stupanje na snagu', 'Trenutak od kojega je propis dio važećega prava.'],
    ['Početak primjene', 'Datum od kojega se pravilo primjenjuje; može biti kasniji od stupanja na snagu.'],
    ['Povratno djelovanje', 'Primjena pravila na ono što se dogodilo prije nego što je ono vrijedilo.'],
    ['DZS', 'Državni zavod za statistiku.'],
    ['Eurostat', 'Statistički ured Europske unije.'],
    ['Nominalna vrijednost', 'Iznos po tekućim cijenama, bez uklanjanja učinka njihove promjene.'],
    ['Realna vrijednost', 'Vrijednost iz koje je uklonjen učinak promjene cijena.'],
    ['Postotni bod', 'Jedinica za razliku dvaju postotaka.'],
    ['HIPC', 'Harmonizirani indeks potrošačkih cijena, usporediv među državama.'],
    ['Produženi odgovor', 'Povezan odgovor s tvrdnjom, objašnjenjem, primjerom i zaključkom.'],
  ],

  vjezbe: [
    {
      id: 'v-provjera-propisa', vrsta: 'poredaj', naslov: 'Od pitanja do pouzdanog odgovora', pokriva: [],
      q: 'Poredaj korake provjere vrijedi li neko pravilo na određeni dan.',
      niz: ['Zapiši točno pitanje i datum na koji se odnosi.', 'Pronađi propis i sve njegove izmjene u Narodnim novinama.', 'Provjeri dan stupanja na snagu i početak primjene.', 'Pročitaj odredbu koja odgovara na pitanje, s iznimkama.', 'Zapiši odgovor, broj Narodnih novina i datum provjere.'],
      exp: 'Bez pitanja i datuma ne znaš koju verziju tražiš. Tek nakon provjere izmjena i datuma ima smisla tumačiti odredbu i zabilježiti izvor.',
    },
    {
      id: 'v-opis-procjena', vrsta: 'razvrstaj', naslov: 'Podatak, tumačenje ili stav', pokriva: [],
      q: 'Razvrstaj izmišljene rečenice o gradu A.',
      skupine: ['provjerljiv podatak', 'tumačenje veze', 'vrijednosni stav'],
      stavke: [
        ['Grad A je u prošloj godini imao 12 000 stanovnika.', 0, 'Tvrdnju možeš provjeriti u statističkom izvoru za navedenu godinu i mjesto.'],
        ['Broj putnika vjerojatno je porastao jer su polasci češći.', 1, 'Rečenica predlaže uzrok, a njega treba dodatno dokazati.'],
        ['Grad bi prijevoz morao smatrati važnijim od parkirališta.', 2, 'Riječ je o tome što bi trebalo imati prednost, a to ovisi o mjerilima.'],
        ['Cijena mjesečne karte povećana je s 20 na 24 eura.', 0, 'Oba se iznosa mogu provjeriti u cjeniku.'],
        ['Nova je cijena nepravedna prema učenicima.', 2, 'Pojam nepravedno izražava procjenu i traži obrazloženje.'],
      ],
    },
    {
      id: 'v-otvoreni-podaci', vrsta: 'otvoreni', naslov: 'Probni zadatak: plaća i cijene', pokriva: [],
      q: 'Izmišljeni podaci: u godini dana neto plaća radnice porasla je s 900 na 945 eura, a opća razina cijena porasla je 7 %. Poslodavac tvrdi da sada živi bolje. Analiziraj tvrdnju i navedi jedan podatak koji bi još pomogao.',
      kriteriji: ['Izračunat je nominalni rast plaće od 5 %.', 'Nominalni je rast uspoređen s rastom cijena i zaključeno je da je kupovna moć pala.', 'Tvrdnja poslodavca izravno je ocijenjena.', 'Naveden je koristan dodatni podatak i objašnjeno je zašto je koristan.'],
      ogledni: 'Plaća je nominalno porasla za 45 eura, odnosno 5 %. Cijene su porasle više, za 7 %, pa je realna plaća približno 1,9 % niža (1,05 : 1,07 − 1). Uz te podatke ne možemo potvrditi da radnica živi bolje: za svoju plaću u prosjeku kupuje manje. Pomogao bi podatak o tome na što najviše troši, jer cijene tih dobara mogu rasti brže ili sporije od opće razine.',
    },
    {
      id: 'v-otvoreni-prijedlog', vrsta: 'otvoreni', naslov: 'Probni zadatak: park ili parkiralište', pokriva: [],
      q: 'Općina razmatra da mali park uz školu pretvori u parkiralište. Predloži kako se učenici mogu uključiti i koje rješenje zagovaraš. Obrazloži ga, navedi jedan protuargument i jedno ograničenje.',
      kriteriji: ['Naveden je konkretan i zakonit način sudjelovanja.', 'Rješenje je jasno i povezano s barem jednim razlogom.', 'Protuargument je pošteno prikazan i na njega je odgovoreno.', 'Navedeno je stvarno ograničenje, primjerice novac, prostor ili nedostatak podataka.'],
      ogledni: 'Učenici mogu preko vijeća učenika prikupiti podatke, uputiti općini pisani prijedlog i uključiti se u javnu raspravu ili savjetovanje ako se provodi. Zagovaram zadržavanje parka i uređenje sigurnoga mjesta za kratko zaustavljanje u blizini. Park je prostor za odmor i boravak učenika. Roditelji mogu prigovoriti da nemaju gdje stati, što je ozbiljan problem, pa bi kratko zaustavljanje i bolji pješački pristup trebali smanjiti gužvu. Ograničenje je što ne znamo ima li općina drugi prostor i koliko bi uređenje stajalo.',
    },
  ],

  kviz: [
    { q: 'Vijeće učenika želi da ravnatelj prihvati novi raspored odmora. Nema ovlast odlučiti, ali anketom i argumentima mijenja njegovo mišljenje. Što to pokazuje?', o: ['utjecaj bez formalne ovlasti odlučivanja', 'sudbenu vlast vijeća učenika nad odlukama ravnatelja', 'suverenitet škole u odnosu na državu', 'zakonodavnu inicijativu u Saboru'], t: 0, pokriva: [], exp: 'Utjecati na odluku može i onaj tko je ne donosi. Formalna ovlast ostaje ravnatelju ili drugom nadležnom tijelu.' },
    { q: 'Zakon je objavljen u Narodnim novinama. Što prema Ustavu vrijedi za njegovo stupanje na snagu, ako iznimka nije opravdana?', o: ['Stupa na snagu na dan izglasavanja.', 'Stupa na snagu najranije osmi dan od objave.', 'Stupa na snagu tek nakon referenduma.', 'Stupa na snagu kad ga objave mediji.'], t: 1, pokriva: [], exp: 'Rok od objave daje vrijeme za upoznavanje s pravilom. Drukčiji rok moguć je samo iz osobito opravdanih razloga i mora biti propisan zakonom.' },
    { q: 'U izmišljenoj državi izbori se održavaju, ali vlast zatvara oporbene kandidate i nadzire sve medije. Koji je zaključak najopravdaniji?', o: ['Poredak je potpuna demokracija jer se izbori uopće redovito održavaju.', 'Riječ je o ustavnoj monarhiji.', 'Riječ je o federalnom uređenju.', 'Izbori nisu slobodni ni pošteni, pa poredak nije demokratski.'], t: 3, pokriva: [], exp: 'Samo glasovanje nije dovoljno. Potrebni su stvarno natjecanje, sloboda izražavanja i ograničena vlast.' },
    { q: 'D’Hondtovom metodom dijele se 4 mandata: lista P ima 900, lista R 500, a lista S 200 glasova. Praga nema. Kakva je raspodjela P, R, S?', o: ['P 2, R 1, S 1', 'P 4, R 0, S 0', 'P 3, R 1, S 0', 'P 2, R 2, S 0'], t: 2, pokriva: [], exp: 'Četiri najveća količnika su 900, 500, 450 i 300. Tri pripadaju listi P, a jedan listi R.' },
    { q: 'Građanin smatra da je zakon koji mora primijeniti u suprotnosti s Ustavom. Koje tijelo ima ovlast zakon ukinuti?', o: ['Vlada', 'Ministarstvo pravosuđa', 'Ustavni sud', 'općinski načelnik'], t: 2, pokriva: [], exp: 'O suglasnosti zakona s Ustavom odlučuje Ustavni sud, koji neustavni zakon ili odredbu može ukinuti.' },
    { q: 'Mještani žele više noćne rasvjete u naselju. Susjedi traže manje svjetlosnoga onečišćenja. Koji je prijedlog općinskom vijeću najbolje obrazložen?', o: ['Sjenovite i usmjerene svjetiljke na opasnim mjestima, uz mjerenje učinka.', 'Postaviti najjače svjetiljke na svakom koraku jer više svjetla uvijek znači bolje.', 'Ugasiti svu rasvjetu jer se netko žali.', 'Odluku prepustiti najglasnijim komentarima na mreži.'], t: 0, pokriva: [], exp: 'Prijedlog uzima u obzir oba interesa, određuje mjesta primjene i predviđa provjeru učinka.' },
    { q: 'Koja je tvrdnja o Europskom parlamentu i Europskom vijeću točna?', o: ['Oba tijela građani biraju izravno.', 'Parlament građani biraju izravno, a Europsko vijeće čine ponajprije šefovi država ili vlada.', 'Europsko vijeće je sud Europske unije.', 'Europski parlament čine samo ministri država članica, koje imenuju njihove vlade.'], t: 1, pokriva: [], exp: 'Parlament predstavlja građane. Europsko vijeće određuje opće političke smjernice, a u njemu sudjeluju i njegov predsjednik i predsjednik Komisije.' },
    { q: 'Učenik ima tri slobodna sata. Može raditi, učiti ili trenirati i bira učenje. Posao bi mu donio 18 eura, ali mu je trening bio vrjedniji od posla. Koji je oportunitetni trošak učenja?', o: ['propušteni posao od 18 eura', 'posao i trening zajedno', 'cijena udžbenika', 'propušteni trening'], t: 3, pokriva: [], exp: 'Oportunitetni trošak vrijednost je najbolje propuštene mogućnosti, a to je ovdje trening, bez obzira na novčani iznos posla.' },
    { q: 'Mraz uništi dio uroda jabuka. Potražnja ostaje ista. Što u uobičajenom modelu tržišta očekuješ?', o: ['nižu cijenu i veću razmijenjenu količinu', 'višu cijenu i manju razmijenjenu količinu', 'nižu cijenu i manju razmijenjenu količinu', 'višu cijenu i veću razmijenjenu količinu'], t: 1, pokriva: [], exp: 'Manja ponuda pomiče krivulju ulijevo, pa ravnotežna cijena raste, a količina pada.' },
    { q: 'Sapunar prodaje sapun za 6 eura, varijabilni trošak je 2 eura po komadu, a fiksni 400 eura mjesečno. Koliko komada mora prodati da pokrije troškove?', o: ['100', '67', '200', '50'], t: 0, pokriva: [], exp: 'Svaki komad pokriva 4 eura fiksnih troškova, pa treba 400 : 4 = 100 komada.' },
    { q: 'Kamata na štednju je 2 %, a inflacija 5 % godišnje. Što to približno znači za štedišu, uz zanemaren porez?', o: ['Kupovna moć ušteđevine raste oko 3 %.', 'Kupovna moć ušteđevine raste 7 %.', 'Iznos na računu se smanjuje za 3 %.', 'Iznos na računu raste, ali mu kupovna moć pada oko 3 %.'], t: 3, pokriva: [], exp: 'Nominalni iznos raste 2 %, ali cijene rastu brže. Realno je 1,02 : 1,05 − 1, približno −2,9 %.' },
    { q: 'Grad planira prihode od 8 milijuna eura i rashode od 9 milijuna eura. Koji opis odgovara planu?', o: ['suficit od 1 milijuna eura', 'uravnotežen proračun', 'manjak od 1 milijuna eura', 'prihodi veći od rashoda za 17 milijuna eura'], t: 2, pokriva: [], exp: 'Rashodi su veći od prihoda za milijun eura. Za puni prikaz trebalo bi vidjeti i kako se razlika pokriva.' },
    { q: 'Na oglasu za posao piše da se primaju samo kandidati jedne vjeroispovijesti, a posao s vjerom nema nikakve veze. O čemu je ponajprije riječ?', o: ['o dopuštenom oglašavanju bez ograničenja', 'o diskriminaciji pri zapošljavanju', 'o imunitetu poslodavca', 'o političkom pluralizmu'], t: 1, pokriva: [], exp: 'Kandidati se isključuju prema vjeri, iako ona nije opravdan uvjet za taj posao.' },
    { q: 'Udruga poziva građane da potpišu zahtjev za sortiranje otpada u školi, a zatim prati je li uveden. Koju ulogu civilnoga društva to najbolje pokazuje?', o: ['preuzimanje zakonodavne vlasti umjesto izabranih predstavnika', 'vođenje sudskog postupka umjesto suda', 'sudjelovanje i nadzor nad provedbom javnoga interesa', 'ostvarivanje dobiti za osnivače'], t: 2, pokriva: [], exp: 'Udruga okuplja građane, zagovara promjenu i prati ispunjenje, ali nema ovlasti državne vlasti.' },
  ],

  sazetak: [
    ['Propis', 'Traži objavu u **Narodnim novinama**, sve izmjene i datum na koji se pitanje odnosi.'],
    ['Datumi', 'Objava, **stupanje na snagu** i **početak primjene** nisu nužno isti dan.'],
    ['Pročišćeni tekst', 'Olakšava čitanje. Provjeri je li službeno objavljen i do kojega je broja ažuriran.'],
    ['Podatak', 'Pročitaj pojam, razdoblje, mjesto, jedinicu, usporedbu i datum preuzimanja.'],
    ['Nominalno i realno', 'Realna promjena uklanja učinak cijena: (1 + nominalni rast) : (1 + inflacija) − 1.'],
    ['Produženi odgovor', 'Tvrdnja, objašnjenje, primjer, zaključak; odgovori na svaki dio i glagol zadatka.'],
    ['Opis i procjena', 'Opis provjeravaš dokazima, a procjenu obrazlažeš jasnim mjerilom i protuargumentom.'],
  ],

  ciljevi: [
    ['Pronalazim službenu objavu propisa i provjeravam vrijedi li na zadani datum.', []],
    ['Čitam podatak s godinom i jedinicom te razlikujem nominalnu i realnu promjenu.', []],
    ['Pišem povezan produženi odgovor prema glagolu u zadatku.', []],
    ['Na mješovitim pitanjima otkrivam koja poglavlja još trebam ponoviti.', []],
  ],
}

export default poglavlje
