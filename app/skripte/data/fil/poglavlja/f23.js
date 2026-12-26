// F23 · Teza, protuargument i odgovor. Oznake u `pokriva` su iz ../katalog.json.
// Tekstovi za analizu, primjeri i zadatci su autorski; zamišljeni likovi i tekstovi tako su označeni.
const V1 = '1.3.3', O1 = '1.3.4', R1 = '1.3.5'
const V2 = '2.3.3', O2 = '2.3.4', R2 = '2.3.5'
const V3 = '3.3.3', O3 = '3.3.4', R3 = '3.3.5'
const V4 = '4.3.3', O4 = '4.3.4'
const VRED = [V1, V2, V3, V4]
const OBR = [O1, O2, O3, O4]
const RJE = [R1, R2, R3]

const poglavlje = {
  broj: 23,
  oznaka: 'F23',
  naslov: 'Teza, protuargument i odgovor',
  uvod: 'Znati što je neki filozof tvrdio tek je početak. U ovom poglavlju učiš vrednovati teorije, obrazložiti vlastito stajalište, ozbiljno uzeti prigovor i ponuditi rješenje problema iz očišta različitih pristupa, i to na pitanjima o bitku, spoznaji, djelovanju i politici.',
  trajanje: '120 min',

  dijagnostika: [
    { q: 'Što rečenicu čini tezom u filozofskom eseju?', o: ['Iznosi tvrdnju koju se može razlozima braniti i osporavati.', 'Navodi temu o kojoj će se u nastavku teksta opširnije govoriti.', 'Prenosi što je o temi napisao neki poznati filozof.', 'Izražava dojam autora za koji razlozi nisu potrebni.'], t: 0, exp: 'Tema („O slobodi”) još ništa ne tvrdi. Teza zauzima stajalište koje netko razuman može osporiti, pa ga treba obrazložiti.', lekcija: 'obrazlaganje' },
    { q: 'Kada je vrednovanje teorije filozofski uvjerljivo?', o: ['kad se teorija ocijeni prema tome sviđa li se čitatelju', 'kad se sud potkrijepi mjerilom i razlogom', 'kad se navede koliko je dugo teorija već poznata', 'kad se za teoriju kaže da ima dobre i loše strane'], t: 1, exp: 'Sud bez mjerila i razloga samo je mišljenje. Mjerila su primjerice dosljednost, snaga objašnjenja i prihvatljivost posljedica.', lekcija: 'vrednovanje' },
    { q: 'Što je protuargument?', o: ['ponovljena teza izrečena drukčijim riječima', 'napad na osobu koja zastupa suprotno mišljenje', 'razlog protiv teze ili njezine potpore', 'primjer koji dodatno potvrđuje ono što već tvrdiš'], t: 2, exp: 'Protuargument pogađa tezu, neku premisu ili vezu premisa i zaključka. Napad na osobu ne pogađa ništa od toga.', lekcija: 'protuargument' },
    { q: 'Što znači riješiti problem iz očišta neke teorije?', o: ['izabrati rješenje koje bi prihvatila većina ljudi', 'prepričati život i glavna djela autora teorije', 'dokazati da su sve druge teorije posve besmislene', 'primijeniti njezina načela na slučaj'], t: 3, exp: 'Očište određuje što se u slučaju smatra važnim. Rješenje mora slijediti iz načela teorije, a ne iz usputnoga dojma.', lekcija: 'ocista' },
    { q: 'Što treba učiniti nakon što navedeš snažan prigovor svojoj tezi?', o: ['odgovoriti na njega ili ograničiti tezu', 'prijeći na zaključak kao da prigovora nije bilo', 'proglasiti prigovor nevažnim bez ikakva razloga', 'zamijeniti temu eseja nekom jednostavnijom temom'], t: 0, exp: 'Prigovor bez odgovora ostaje otvorena rupa. Odgovor može pobiti prigovor, razlikovati dva značenja ili suziti tezu.', lekcija: 'protuargument' },
  ],

  lekcije: [
    {
      id: 'vrednovanje',
      naslov: 'Kako se vrednuje filozofska teorija',
      pokriva: VRED,
      blokovi: [
        { p: '**Izložiti** teoriju znači reći što tvrdi i zašto. **Vrednovati** je znači prosuditi koliko je ta tvrdnja dobro obranjena: što teorija objašnjava, gdje zapinje i po čemu je bolja ili slabija od druge. Sam sud „slažem se” ili „ne slažem se” nije vrednovanje.' },
        { tablica: { naslov: 'Pet mjerila za vrednovanje', zaglavlje: ['Mjerilo', 'Pitanje koje postavljaš', 'Primjer primjene'], redci: [
          ['dosljednost', 'Proturječi li teorija samoj sebi?', 'Tvrdnja „nijedna tvrdnja nije istinita” pogađa i sebe.'],
          ['uvjerljivost premisa', 'Zašto bismo prihvatili polazišta?', 'Je li doista svako znanje iz iskustva?'],
          ['snaga objašnjenja', 'Što teorija objašnjava, a što ne?', 'Kako materijalist objašnjava doživljaj boli?'],
          ['posljedice', 'Što slijedi ako je prihvatimo?', 'Dopušta li računanje koristi žrtvovanje nevine osobe?'],
          ['primjenjivost', 'Pomaže li u stvarnom slučaju?', 'Što zakonodavcu nalaže pojam općega dobra?'],
        ] } },
        { kljuc: ['Uravnotežen sud', 'Dobro vrednovanje ima tri dijela: **što teorija dobiva** (snaga), **gdje gubi** (slabost) i **koliko slabost teži**. Prigovor može tražiti doradu teorije, a ne njezino odbacivanje.'] },
        { usporedba: { zaglavlje: ['Područje', 'Teorija', 'Snaga', 'Prigovor'], redci: [
          ['postojanje i svijet', 'dualizam duha i tijela', 'uvažava posebnost svjesnoga iskustva', 'teško objašnjava kako netjelesno djeluje na tjelesno'],
          ['spoznaja', 'empirizam', 'traži provjeru pojmova u iskustvu', 'teže objašnjava nužnost matematike i uzročnosti'],
          ['djelovanje', 'utilitarizam', 'ozbiljno uzima dobrobit svih pogođenih', 'može dopustiti nepravdu prema manjini'],
          ['društvo i politika', 'Hobbesova teorija države', 'objašnjava zašto je sigurnost uvjet zajedničkog života', 'ostavlja malo zaštite od same vlasti'],
        ] } },
        { autor: { ime: 'Elizabeta Češka', razdoblje: '1618–1680', djelo: 'prepiska s Descartesom (od 1643.)', teza: 'Parafraza: ako je duh netjelesan i neprotežan, treba objasniti kako može pokretati tijelo, jer se čini da pokretanje traži dodir i protežnost.', pojmovi: ['dualizam', 'uzročnost', 'protežnost'], prigovor: 'Dualist može odgovoriti da uzročnost ne mora biti mehanički dodir, ali tada duguje objašnjenje te druge vrste uzročnosti.' } },
        { primjer: { id: 'pr-dualizam', pokriva: [V1, O1], q: 'Vrednuj Descartesov dualizam s obzirom na uzajamno djelovanje duha i tijela.', koraci: [
          'Teorija: duh je misleća, a tijelo protežna supstancija.',
          'Snaga: ne svodi mišljenje na kretanje tvari i uzima ozbiljno razliku među njima.',
          'Mjerilo snage objašnjenja: svakodnevno se čini da odluka pokreće ruku, a teorija mora pokazati kako.',
          'Prigovor Elizabete Češke: nije jasno kako neprotežno djeluje na protežno. Sud: slabost je ozbiljna, jer pogađa vezu koju teorija sama pretpostavlja.',
        ], odgovor: 'Dualizam dobro ističe razliku mentalnoga i tjelesnoga, ali bez uvjerljiva objašnjenja njihova djelovanja ostaje nepotpun. To još ne dokazuje da je materijalizam istinit.' } },
        { provjera: { q: 'Koja rečenica vrednuje empirizam, a ne samo ga izlaže?', o: ['Empirizam tvrdi da spoznaja ponajprije potječe iz iskustva.', 'Locke um na početku uspoređuje s neispisanom pločom.', 'Empirizam dobro traži provjeru, no teže objašnjava matematiku.', 'Empiristi se u tom pitanju razlikuju od racionalista poput Descartesa.'], t: 2, exp: 'Samo ta rečenica iznosi sud o snazi i slabosti te upućuje na razlog. Ostale izvještavaju ili uspoređuju.' } },
      ],
    },
    {
      id: 'obrazlaganje',
      naslov: 'Od teze do argumenta',
      pokriva: OBR,
      blokovi: [
        { p: '**Teza** je tvrdnja koju braniš. **Premisa** je razlog od kojega polaziš, a **zaključak** ono što iz razloga slijedi. **Primjer** pokazuje kako razlog djeluje na slučaju, ali sam rijetko dokazuje opću tvrdnju. Autoritet filozofa također nije dovoljan: važan je razlog koji je ponudio.' },
        { kljuc: ['Kostur obrazloženja', '**Teza** (što tvrdim) → **razlog** (zašto) → **pojašnjenje** (kako razlog podupire tezu) → **primjer** → **posljedica** (što iz toga slijedi). Pojašnjenje je najčešće izostavljena karika: čitatelj ne mora sam pogoditi vezu.'] },
        { p: 'Teoriju možeš obrazložiti i ako je ne prihvaćaš. Tada je prikazuješ u najjačem obliku: tako da bi se njezin zastupnik prepoznao. Taj postupak često nazivamo **načelom blagonaklonog tumačenja**.' },
        { tablica: { naslov: 'Četiri teze i njihovi razlozi', zaglavlje: ['Područje', 'Teza', 'Mogući razlog'], redci: [
          ['postojanje i svijet', 'Univerzalije nisu samo imena.', 'Različite stvari doista dijele svojstva, primjerice okrugao oblik.'],
          ['spoznaja', 'Opravdano istinito vjerovanje nije uvijek znanje.', 'Vjerovanje može biti istinito pukim slučajem, iako imamo razloge za njega.'],
          ['djelovanje', 'Laganje nije dopušteno ni radi koristi.', 'Lažac sebe izuzima iz pravila na koje sam računa.'],
          ['društvo i politika', 'Vlast treba biti ograničena.', 'I oni koji vladaju mogu pogriješiti ili zloupotrijebiti moć.'],
        ] } },
        { primjer: { id: 'pr-gettier', pokriva: [O2, V2], q: 'Obrazloži tezu da opravdano istinito vjerovanje ne mora biti znanje, a zatim prosudi domet primjera.', koraci: [
          'Zamišljeni slučaj: Nika pogleda zidni sat koji pokazuje 10:00 i povjeruje da je 10 sati. Sat je stao točno 24 sata ranije.',
          'Vjerovanje je istinito jer jest 10 sati, a opravdano jer je sat dotad bio pouzdan.',
          'Pojašnjenje: istinitost ne proizlazi iz onoga što opravdava vjerovanje, nego iz slučajne podudarnosti.',
          'Domet: takve je slučajeve 1963. istaknuo Edmund Gettier. Oni pokazuju da tri uvjeta možda nisu dovoljna, a ne da znanje ne postoji.',
        ], odgovor: 'Nika ima opravdano istinito vjerovanje, ali čini se da nema znanje. Zato klasičnoj analizi treba dodati ili preciznije odrediti uvjet koji isključuje puku sreću.' } },
        { primjer: { id: 'pr-vlast', pokriva: [O4, V4], q: 'Obrazloži tezu da vlast mora biti ograničena i odmjeri jedan mogući prigovor.', koraci: [
          'Razlog: nositelji vlasti mogu pogriješiti, a njihove odluke obvezuju sve.',
          'Pojašnjenje: ustav, neovisni sudovi i izbori omogućuju da se pogreška ili zlouporaba ispravi. Na tom je tragu Lockeovo stajalište da vlast ima povjerenu zadaću zaštite prava.',
          'Prigovor: u krizi ograničenja usporavaju djelovanje.',
          'Odgovor: hitne ovlasti mogu postojati ako su zakonite, vremenski ograničene i podložne nadzoru.',
        ], odgovor: 'Ograničena vlast nije nužno slaba vlast. Ograničenja određuju kako smije djelovati i tko je može pozvati na odgovornost.' } },
        { greske: ['**Teza koja je samo tema:** „Pisat ću o pravednosti” ništa ne tvrdi.', '**Kružni argument:** zaključak se prešutno uzima kao razlog („Duša je besmrtna jer ne može umrijeti”).', '**Pozivanje na ime:** „Tako je rekao Aristotel” bez njegova razloga.', '**Primjer umjesto argumenta:** jedan slučaj bez objašnjenja što pokazuje.'] },
        { provjera: { q: 'Koji iskaz sadrži i razlog i pojašnjenje veze s tezom o ograničenoj vlasti?', o: ['Vlast treba ograničiti jer su to mnogi ugledni filozofi tvrdili tijekom duge povijesti.', 'Vlast treba ograničiti jer griješi, a nadzor omogućuje ispravak pogreške.', 'Vlast treba ograničiti jer neograničena vlast nema nikakvih postavljenih granica.', 'Vlast treba ograničiti, što je danas posve jasno svakom razumnom čovjeku.'], t: 1, exp: 'Razlog je pogrešivost, a pojašnjenje pokazuje kako ograničenje na nju odgovara. Ostali iskazi pozivaju se na autoritet, ponavljaju tezu ili je samo proglašavaju jasnom.' } },
      ],
    },
    {
      id: 'protuargument',
      naslov: 'Protuargument i odgovor',
      pokriva: [...VRED, ...OBR],
      blokovi: [
        { p: '**Protuargument** je najozbiljniji razlog protiv tvojega stajališta koji možeš zamisliti. Ako pobijaš slabu ili iskrivljenu verziju tuđega mišljenja, činiš pogrešku **slamnatoga čovjeka**. Jak prigovor poboljšava tvoj esej jer pokazuje granice teze.' },
        { tablica: { naslov: 'Gdje prigovor može pogoditi', zaglavlje: ['Meta', 'Oblik prigovora', 'Moguć odgovor'], redci: [
          ['premisa', 'Polazište nije istinito ili nije dokazano.', 'Ponuditi dodatni razlog za premisu.'],
          ['veza', 'Zaključak ne slijedi iz premisa.', 'Dodati izostavljenu premisu i obraniti je.'],
          ['teza', 'Postoji protuprimjer.', 'Pokazati razliku među slučajevima ili suziti tezu.'],
          ['posljedica', 'Prihvaćanje teze vodi neprihvatljivom.', 'Pokazati da posljedica ne slijedi ili objasniti zašto je prihvatljiva.'],
        ] } },
        { kljuc: ['Tri poštena odgovora', '**Pobiti** (prigovor počiva na pogrešci), **razlikovati** (prigovor vrijedi za jedno značenje pojma, ali ne za drugo) ili **ograničiti** tezu (prigovor je djelomično točan). Priznati ograničenje nije poraz.'] },
        { primjer: { id: 'pr-nozick', pokriva: [V3, O3], q: 'Vrednuj hedonizam s pomoću misaonog pokusa o stroju za iskustva Roberta Nozicka.', koraci: [
          'Teza hedonizma o dobrom životu: konačno je važna samo ugoda, odnosno ugodno iskustvo.',
          'Pokus (1974.): stroj može proizvesti bilo koja željena iskustva, a iznutra se ne razlikuju od stvarnih. Bi li se čovjek trajno priključio?',
          'Prigovor: ako odbijamo jer želimo stvarno nešto činiti i stvarno biti netko, ugoda nije jedino što cijenimo.',
          'Odgovor hedonista: odbijanje može potjecati iz straha ili navike, a ne iz toga da je stvarnost vrijedna po sebi.',
        ], odgovor: 'Pokus je snažan izazov hedonizmu, ali nije neoboriv dokaz: ovisi o tome koliko je naša intuicija o odbijanju pouzdana.' } },
        { primjer: { id: 'pr-hume', pokriva: [O2, V2, O1], q: 'Na Humeov problem indukcije odgovori prigovorom i procijeni ga.', koraci: [
          'Humeova misao (parafraza): iz opaženih slučajeva logički ne slijedi da će neopaženi biti jednaki.',
          'Prigovor: indukcija se dosad pokazala uspješnom, pa je opravdana.',
          'Procjena: taj prigovor i sam zaključuje iz prošlih slučajeva na buduće, pa pretpostavlja ono što treba opravdati.',
          'Drukčiji pristup: Popper naglašava da se teorije ne mogu konačno potvrditi, ali se mogu strogo provjeravati i opovrgnuti.',
        ], odgovor: 'Pozivanje na dosadašnji uspjeh kružno je. Popperov pristup mijenja naglasak, no još se može pitati zašto se smijemo osloniti na dobro provjerenu teoriju.' } },
        { savjet: ['Kako uvesti prigovor', 'Uporabi jasne prijelaze: „Moglo bi se prigovoriti da…”, „Taj prigovor pogađa premisu…”, „Ipak, treba razlikovati…”. Čitatelj tada zna govoriš li u svoje ime ili u ime protivnika.'] },
        { provjera: { q: 'Teza glasi: „Uvijek treba slijediti volju većine.” Koji je prigovor najjači?', o: ['Zastupnici te teze često govore preglasno i nepristojno.', 'Neki ljudi ne vole glasovati nedjeljom pa ne izlaze na izbore.', 'Većina se u povijesti vrlo često sastojala od ljudi koji su se međusobno jako razlikovali.', 'Većina može odlučiti manjini oduzeti temeljna prava, a to se čini nepravednim.'], t: 3, exp: 'Protuprimjer pogađa riječ „uvijek” i traži obranu ili ograničenje teze. Ostalo se ne odnosi na istinitost teze.' } },
      ],
    },
    {
      id: 'ocista',
      naslov: 'Isti problem iz različitih očišta',
      pokriva: [...RJE, V3, V4, O4],
      blokovi: [
        { p: 'Nuditi rješenje iz očišta teorije znači postaviti tri pitanja: **što je prema toj teoriji ovdje bitno**, **koje načelo primjenjuješ** i **što iz njega slijedi**. Na kraju usporedi rješenja i obrazloži koje drži bolje i pod kojim uvjetima.' },
        { tablica: { naslov: 'Od teorije do rješenja', zaglavlje: ['Problem', 'Prvo očište', 'Drugo očište'], redci: [
          ['Je li brod kojemu su zamijenjene sve daske isti brod?', 'Ako je bitan ustroj i kontinuitet, isti je brod.', 'Ako je bitna izvorna tvar, nije isti brod.'],
          ['Sanjam li upravo sada?', 'Descartes: traži nedvojbeno polazište; barem je sigurno da mislim.', 'Pragmatist: sumnja treba konkretan razlog; provjeravaj ondje gdje razlika nešto mijenja.'],
          ['Smijem li prekršiti obećanje da pomognem unesrećenome?', 'Utilitarist: odaberi ono što donosi veće dobro svima pogođenima.', 'Kantovac: ispitaj maksimu i dužnosti; hitna pomoć i pošteno objašnjenje mogu se spojiti.'],
          ['Smije li država zabraniti opasan hobi?', 'Millovo načelo štete: sama opasnost za odraslu osobu nije dovoljan razlog.', 'Zagovornik državne brige: zabrana je opravdana ako štiti dobrobit i samoga sudionika.'],
        ] } },
        { izvor: { naslov: 'Zamišljeni slučaj: knjižnica i bučni razgovori', podrijetlo: 'Autorski tekst za vježbu', tekst: 'Gradska knjižnica ima jednu dvoranu. Jedni korisnici žele tišinu za učenje, drugi razgovor i zajednički rad. Uprava ne može svima ispuniti sve želje.', pitanja: [['Kako bi problemu pristupio utilitarist?', 'Procijenio bi koliko koristi i štete svako uređenje donosi svim pogođenima, primjerice podjelom termina.'], ['Što bi naglasio pristup nadahnut Rawlsom?', 'Pravilo koje bismo prihvatili ne znajući kojoj skupini pripadamo, uz jednaka temeljna prava i brigu za one u najslabijem položaju.']] } },
        { primjer: { id: 'pr-sloboda', pokriva: [R1, V1], q: 'Zamišljeni Tin kaže: „Moji su postupci određeni uzrocima, pa nisam slobodan.” Ponudi rješenje iz dvaju očišta.', koraci: [
          'Kompatibilist (primjerice na Humeovu tragu): slobodan je čin koji proizlazi iz tvoje volje bez vanjske prisile; uzročnost sama to ne isključuje.',
          'Libertarijanac u raspravi o slobodnoj volji: odgovornost traži da je u istim okolnostima bilo moguće i drukčije odlučiti, pa potpuni determinizam isključuje slobodu.',
          'Vrednovanje: prvo rješenje čuva svakidašnju razliku prisile i izbora, ali mora objasniti odgovornost za želje koje nismo birali. Drugo čuva „mogao sam drukčije”, ali mora objasniti da neodređen izbor nije puki slučaj.',
        ], odgovor: 'Tinov zaključak ne slijedi bez dodatne premise o tome što sloboda zahtijeva. Spor se rješava obranom određenoga pojma slobode, a ne samo tvrdnjom o uzrocima.' } },
        { primjer: { id: 'pr-skeptik', pokriva: [R2, O2], q: 'Kako odgovoriti na pitanje „Kako znaš da ne sanjaš?” iz dvaju očišta?', koraci: [
          'Descartesovski put: privremeno sumnjaj u sve dvojbeno i potraži ono što ni sumnja ne može ukloniti, a to je da misliš. Vanjski svijet tek treba dodatno obraniti.',
          'Mooreovski put zdravoga razuma: tvrdnja da imam ruke može biti uvjerljivija od premisa skeptičkoga argumenta, pa je razumnije odbaciti koju od njih.',
          'Usporedba: prvi traži siguran temelj, drugi preispituje komu pripada teret dokaza.',
        ], odgovor: 'Ni jedno rješenje nije bez prigovora: prvome treba uvjerljiv put od „mislim” do svijeta, a drugome se prigovara da pretpostavlja ono što skeptik osporava.' } },
        { primjer: { id: 'pr-tramvaj', pokriva: [R3, O3, V3], q: 'Zamišljena liječnica ima jedan lijek: može ga dati jednom teškom bolesniku ili ga podijeliti petorici kojima treba manja doza. Ponudi rješenje iz dvaju očišta.', koraci: [
          'Utilitaristički: ako su izgledi i posljedice slični, podjela petorici spašava više života.',
          'Očište koje ističe jednakost osoba: svatko ima jednako pravo na razmatranje; broj ne mora biti jedini razlog, pa treba ispitati hitnost i prethodne obveze.',
          'Vrednovanje: utilitarizam daje jasan odgovor, ali traži pouzdane procjene. Drugo očište čuva pojedinca, ali mora reći kako odlučiti kad se zahtjevi sukobe.',
        ], odgovor: 'Uz navedene pretpostavke razumno je pomoći petorici; ako je jednome lijek već obećan ili njegova terapija traje, to je dodatni razlog koji treba odvagnuti.' } },
        { provjera: { q: 'Koje rješenje doista slijedi iz Millova načela štete u slučaju odrasle osobe koja se sama izlaže riziku?', o: ['Državna prisila nije opravdana samo radi dobra te osobe ako ne šteti drugima.', 'Država smije silom zabraniti svako ponašanje koje većina građana smatra nerazboritim.', 'Država ne smije nikada ograničiti nikoga, čak ni kad on ozljeđuje druge ljude.', 'Država mora zabraniti svaki rizik jer je zdravlje važnije od svake slobode.'], t: 0, exp: 'Prema Millu prisila protiv volje punoljetnoga člana civiliziranog društva opravdana je radi sprječavanja štete drugima. Uvjeravati ga se smije.' } },
      ],
    },
  ],

  citanje: [
    {
      id: 'c-stroj', naslov: 'Je li dovoljno osjećati se dobro?', podrijetlo: 'Autorski tekst za vježbu (nije citat)', pokriva: [V3, O3, R3],
      odlomci: [
        'Ako nas nešto čini sretnima, čemu pitati je li stvarno? Osjećaj je jedino što doista imamo. Tko se raduje prijateljstvu koje mu je netko vjerno odglumio, raduje se jednako kao i onaj koji ima pravoga prijatelja.',
        'Ipak, kad bi mu kasnije otkrili prijevaru, rekao bi da je nešto izgubio i za vrijeme dok za nju nije znao. Ne bi žalio samo zbog sadašnje boli. Žalio bi što ono u što je vjerovao nije bilo ondje. Zato se čini da uz ugodu cijenimo i istinit odnos sa svijetom.',
      ],
      pitanja: [
        { q: 'Koje stajalište izražava prvi odlomak o prijateljstvu?', o: ['Za dobar život presudno je kako se osoba osjeća.', 'Za dobar život presudno je koliko prijatelja imamo.', 'Za dobar život presudno je ispunjavanje dužnosti.', 'Za dobar život presudno je poznavanje istine.'], t: 0, exp: 'Prvi odlomak vrijednost svodi na doživljaj: odglumljeno i pravo prijateljstvo donose jednaku radost.' },
        { q: 'Koju ulogu drugi odlomak ima u odnosu na prvi?', o: ['ponavlja ga i dodaje mu još jedan sličan primjer', 'iznosi protuprimjer koji dovodi prvu tvrdnju u pitanje', 'objašnjava povijest pojma sreće u antičkoj etici', 'odustaje od teme i prelazi na pitanje države'], t: 1, exp: 'Gubitak koji prevareni priznaje upućuje na to da mu nije bio važan samo osjećaj.' },
        { q: 'Kako bi zastupnik prvog odlomka najbolje odgovorio na drugi?', o: ['da prijevare u stvarnom životu nitko nikada ne otkriva', 'da je autor drugoga odlomka očito nesretna osoba', 'da je žaljenje nova bol, a ne manjak radosti', 'da prijateljstvo nije tema kojom se filozofija bavi'], t: 2, exp: 'Takav odgovor pogađa razlog prigovora: odvaja kasniju bol od vrijednosti ranijega iskustva.' },
      ],
    },
    {
      id: 'c-grad', naslov: 'Tko smije odlučiti za grad?', podrijetlo: 'Autorski tekst za vježbu (nije citat)', pokriva: [V4, O4, V2, O2, R2],
      odlomci: [
        'Kad gradimo most, pitamo inženjera, a ne sve prolaznike. Zašto bismo onda o javnim poslovima pitali svakoga? Neka odlučuju oni koji znaju, pa će odluke biti bolje.',
        'No stručnjak zna kako sagraditi most, a ne mora znati komu je most potreban i što će zbog njega netko izgubiti. Znanje o sredstvima ne daje samo po sebi pravo izbora ciljeva. Osim toga, i stručnjaci griješe, a pogrešku lakše primijeti onaj tko je osjeća na vlastitoj koži.',
      ],
      pitanja: [
        { q: 'Na kojoj se analogiji temelji teza prvog odlomka?', o: ['upravljanje gradom nalik je stručnom poslu gradnje mosta', 'upravljanje gradom nalik je igri u kojoj odlučuje sreća', 'upravljanje gradom nalik je obiteljskom slavlju i gozbi', 'upravljanje gradom nalik je sudskom procesu o krivnji'], t: 0, exp: 'Iz potrebe za stručnjakom pri gradnji mosta izvodi se da i javne odluke trebaju pripasti onima koji znaju.' },
        { q: 'Kako drugi odlomak pogađa tu analogiju?', o: ['tvrdi da mostovi u gradovima uopće nisu potrebni', 'razlikuje znanje o sredstvima od izbora ciljeva', 'dokazuje da su svi građani ujedno i inženjeri', 'poriče da se pri gradnji itko smije savjetovati'], t: 1, exp: 'Sličnost vrijedi za izvedbu, ali ne nužno za odluku o tome što zajednica želi postići.' },
        { q: 'Koji je ublaženi zaključak spojiv s oba odlomka?', o: ['stručnjaci trebaju sami odlučivati o svim pitanjima', 'stručno znanje u javnim odlukama nema nikakvu ulogu', 'stručnjaci savjetuju, a građani biraju ciljeve', 'o svakoj tehničkoj pojedinosti treba provesti poseban referendum'], t: 2, exp: 'Takva teza zadržava ono što je točno u analogiji, a uvažava prigovor o ciljevima i pogrešivosti.' },
      ],
    },
  ],

  pisanje: [
    {
      id: 'e-sumnja', naslov: 'Vrijedi li sumnjati?', pokriva: [V1, O1, R1, V2, O2, R2],
      zadatak: 'Je li svijet onakav kakvim ga opažamo i možemo li to znati? Zauzmi tezu, obrazloži je dvama razlozima, iznesi najjači prigovor, odgovori na njega i usporedi rješenja iz dvaju očišta (primjerice realizam i Kantovo razlikovanje pojave i stvari po sebi).',
      opseg: [180, 300],
      plan: ['Uvod: problem i teza', 'Prvi razlog s primjerom', 'Drugi razlog i očište druge teorije', 'Protuargument i odgovor', 'Zaključak s posljedicom'],
      kriteriji: [['Teza', 'jasna je i odgovara na oba dijela pitanja', 2], ['Obrazloženje', 'dva različita razloga s pojašnjenjem i primjerom', 4], ['Prigovor i odgovor', 'prigovor je jak, a odgovor pogađa njegov razlog', 3], ['Očišta', 'dva rješenja točno primijenjena i vrednovana', 3]],
      ogledni: 'Smatram da imamo dobre razloge vjerovati kako svijet postoji neovisno o nama, ali ne i da je u svemu onakav kakvim nam se pojavljuje.\n\nPrvo, različiti se opažaji mogu međusobno provjeravati. Štap u vodi izgleda slomljen, no dodir i vađenje iz vode ispravljaju dojam. Ispravljanje ima smisla ako postoji nešto o čemu se naši dojmovi mogu prevariti. Drugo, način opažanja ovisi o nama: ista mlaka voda jednoj se ruci čini toplom, a drugoj hladnom. Zato pojava nije jednostavna preslika stvari.\n\nRealist će reći da znanost s vremenom otkriva kakve su stvari same. Kant bi odgovorio da spoznajemo predmete samo onako kako se pojavljuju u oblicima naše osjetilnosti i pojmovima razuma, a stvari po sebi ne možemo spoznati. Prvo rješenje dobro objašnjava uspjeh znanosti, a drugo upozorava na uvjete svake spoznaje.\n\nSkeptik može prigovoriti da je i svaka provjera samo novi dojam, pa nikad ne izlazimo iz pojava. Prigovor pokazuje da nemamo apsolutnu sigurnost. Ipak, iz toga ne slijedi da su sva vjerovanja jednako dobra: ona koja podnose mnogostruku provjeru razumnije je prihvatiti od onih koja je ne podnose.\n\nZato branim skromni realizam: svijet nije naša izmišljotina, ali naše znanje o njemu ostaje ispravljivo. Posljedica je da treba i tvrditi ono za što imamo razloge i biti spreman promijeniti mišljenje.',
    },
    {
      id: 'e-zajednica', naslov: 'Pravilo i savjest u zajednici', pokriva: [V3, O3, R3, V4, O4],
      zadatak: 'Treba li uvijek poštovati zakon? Zauzmi tezu, obrazloži je, iznesi protuargument s primjerom i odgovori na njega. Usporedi rješenja iz očišta dviju teorija i vrednuj ih.',
      opseg: [180, 300],
      plan: ['Problem i ograničena teza', 'Razlozi za poštovanje zakona', 'Protuprimjer nepravednoga zakona', 'Dva očišta i njihovo vrednovanje', 'Zaključak s uvjetima'],
      kriteriji: [['Teza', 'jasno određuje opseg i uvjete', 2], ['Argumentacija', 'razlozi su pojašnjeni i povezani s tezom', 4], ['Protuargument', 'ozbiljan je i na njega se odgovara', 3], ['Očišta i sud', 'rješenja su točno izvedena i odmjerena', 3]],
      ogledni: 'Zakon u pravilu treba poštovati, ali ta obveza nije bezuvjetna kad zakon teško krši temeljna prava.\n\nZajednički život traži pravila na koja se možemo osloniti. Kad bi svatko slijedio samo ona koja mu odgovaraju, slabiji bi bili izloženi volji jačih. Hobbes zato naglašava da bez zajedničke vlasti nema sigurnosti. Njegovo očište objašnjava zašto neslaganje samo po sebi nije dovoljan razlog za neposluh.\n\nMoglo bi se prigovoriti da i nepravedan zakon može biti dio poretka, primjerice zamišljeni propis koji jednoj skupini građana zabranjuje školovanje. Ako je poredak jedina vrijednost, takav bi zakon trebalo poslušati. Smatram da to nije prihvatljivo, jer pravila trebaju štititi upravo one kojima upravljaju. Lockeovo očište daje drukčiji odgovor: vlast postoji radi zaštite prava i gubi opravdanje kad sama teško zlorabi povjerenje.\n\nHobbes dobro vidi opasnost nereda, ali premalo štiti pojedinca od vladara. Locke bolje čuva prava, no mora odgovoriti tko i kada prosuđuje da je povjerenje prekršeno. Zato prije neposluha treba iskoristiti dostupne zakonite putove, a ako oni ne postoje, neposluh mora biti razmjeran, javno obrazložen i usmjeren na ispravak nepravde.\n\nZakon dakle zaslužuje povjerenje, ali ne slijepu poslušnost. Posljedica je da građanin ima i dužnost poštivanja i dužnost kritičkoga promišljanja.',
    },
  ],

  vjezbe: [
    { id: 'v-mjerila', vrsta: 'razvrstaj', naslov: 'Izlaganje, vrednovanje ili rješenje', pokriva: [...VRED, ...RJE], q: 'Odredi što radi svaki iskaz.', skupine: ['izlaže teoriju', 'vrednuje teoriju', 'rješava problem iz očišta teorije'], stavke: [
      ['Platon opća svojstva objašnjava idejama koje postoje neovisno o pojedinim stvarima.', 0, 'Iskaz prenosi tvrdnju bez suda o njezinoj snazi.'],
      ['Teorija ideja objašnjava zajedništvo svojstava, ali teško pokazuje kako stvari sudjeluju u idejama.', 1, 'Navodi snagu i slabost s razlogom.'],
      ['Nominalist bi rekao da zajednički naziv ne obvezuje na postojanje posebne crvenoće.', 2, 'Primjenjuje stajalište na pitanje o crvenim stvarima.'],
      ['Koherentist opravdanje vidi u međusobnoj potpori vjerovanja.', 0, 'Kaže što teorija tvrdi, bez prosudbe.'],
      ['Koherentizam uvažava veze vjerovanja, no skladna priča može biti i posve izmišljena.', 1, 'Prosuđuje teoriju s pomoću mogućega prigovora.'],
      ['Utilitarist bi u sporu o gradskom parku odabrao uređenje s najvećom ukupnom dobrobiti.', 2, 'Načelo koristi primijenjeno je na slučaj.'],
      ['Rawlsovo načelo razlike dopušta nejednakosti samo ako koriste najslabije stojećima, uz prethodne uvjete.', 0, 'Izlaže sadržaj načela, ne ocjenjuje ga.'],
      ['Teorija ograničene vlasti uvjerljivo štiti prava, ali mora objasniti tko nadzire nadzornike.', 1, 'Donosi uravnotežen sud o teoriji.'],
    ] },
    { id: 'v-kostur', vrsta: 'poredaj', naslov: 'Kostur argumentiranog odlomka', pokriva: OBR, q: 'Poredaj dijelove obrazloženja tako da svaki nastavlja prethodni.', niz: [
      'Teza: Sloboda govora važna je za traženje istine.',
      'Razlog: nijedna osoba ni skupina nije nepogrešiva.',
      'Pojašnjenje: ušutkano mišljenje može biti točno ili djelomično točno, a bez njega to ne bismo otkrili.',
      'Protuargument: neki govor može drugima nanijeti ozbiljnu štetu.',
      'Odgovor: ograničenje treba vezati uz sprječavanje štete, a ne uz puko neslaganje s mišljenjem.',
      'Zaključak: sloboda rasprave treba biti široka, ali nije isto što i dopuštanje svake štete.',
    ], exp: 'Obrazloženje ide od tvrdnje preko razloga i njegova pojašnjenja do prigovora, odgovora i zaključka koji uzima u obzir ograničenje.' },
    { id: 'v-univerzalije', vrsta: 'otvoreni', naslov: 'Obrazloži i vrednuj stajalište o univerzalijama', pokriva: [V1, O1, R1], q: 'Dvije jabuke nazivamo crvenima. Obrazloži rješenje nominalista i realista o tome postoji li crvenoća, pa vrednuj jedno od njih.', kriteriji: ['Točno izneseno nominalističko rješenje s razlogom.', 'Točno izneseno realističko rješenje s razlogom.', 'Vrednovanje sa snagom i slabošću prema jasnom mjerilu.'], ogledni: 'Nominalist kaže da postoje pojedine crvene jabuke i naziv „crvena”, a ne posebna opća stvar; time ne uvodi dodatne entitete. Realist smatra da jabuke dijele zajedničko svojstvo, što objašnjava zašto isti naziv opravdano primjenjujemo na obje. Realizam ima veću snagu objašnjenja sličnosti, ali mora objasniti kakvo je postojanje općega i kako je ono u dvjema stvarima.' },
    { id: 'v-indukcija', vrsta: 'otvoreni', naslov: 'Prigovor i odgovor na zamišljeni tekst', pokriva: [V2, O2, R2], q: 'Zamišljeni tekst: „Svaki dan dosad moj je autobus stigao na vrijeme. Zato znam da će stići i sutra, a tko sumnja, samo traži probleme.” Prepoznaj tezu i razlog, iznesi protuargument i ponudi rješenje iz jednoga spoznajnog očišta.', kriteriji: ['Prepoznati tezu i razlog u tekstu.', 'Iznijeti protuargument da prošli slučajevi ne jamče budući i da prozivanje sumnjivca ne pobija prigovor.', 'Ponuditi rješenje iz imenovanog očišta, primjerice falibilizma ili Humea.'], ogledni: 'Teza je da znam kako će autobus sutra stići na vrijeme, a razlog je dosadašnja redovitost. Iz prošlih slučajeva to ne slijedi nužno: sutra može biti kvar. Posljednja rečenica ne pobija sumnju nego napada sumnjivca. Falibilist bi rekao da imam dobar razlog očekivati autobus i da mogu razborito planirati, ali se moje opravdanje može pokazati nedostatnim; zato trebam provjeriti obavijesti i ne tvrditi da je budućnost zajamčena.' },
    { id: 'v-obecanje', vrsta: 'otvoreni', naslov: 'Dilema obećanja iz dvaju očišta', pokriva: [V3, O3, R3], q: 'Obećao si prijatelju pomoć pri učenju, a susjed hitno treba odlazak liječniku i nema drugoga prijevoza. Ponudi rješenje iz utilitarističkog i kantovskog očišta te ih vrednuj.', kriteriji: ['Utilitarističko rješenje vezano uz dobrobit svih pogođenih.', 'Kantovsko rješenje vezano uz maksimu, dužnost i poštovanje osoba.', 'Obrazloženo vrednovanje i usporedba rješenja.'], ogledni: 'Utilitarist bi vjerojatno odabrao susjeda jer je šteta zbog propuštenog liječenja veća nego šteta zbog odgode učenja. Kantovski pristup pita može li se načelo „hitno pomozi i pošteno obavijesti onoga komu si nešto obećao” htjeti kao opći zakon te poštuje li prijatelja kao osobu koju ne obmanjuješ. Oba mogu voditi pomoći susjedu, ali iz različitih razloga. Utilitarizam jasno vaga štetu, a kantovski pristup bolje čuva važnost obećanja, iako mora riješiti sukob dužnosti.' },
    { id: 'v-porez', vrsta: 'otvoreni', naslov: 'Porez i pravednost', pokriva: [V4, O4], q: 'Obrazloži stajalište o tvrdnji „Država smije porezom financirati besplatne udžbenike” iz očišta Rawlsa ili Nozicka, iznesi jedan prigovor i odgovori na njega.', kriteriji: ['Teza je izvedena iz načela odabrane teorije.', 'Iznesen je relevantan prigovor iz suprotnog očišta.', 'Ponuđen je odgovor ili je teza obrazloženo ograničena.'], ogledni: 'Iz Rawlsova očišta porez je opravdan ako pridonosi poštenoj jednakosti prilika: učenik ne bi smio biti u lošijem položaju samo zbog prihoda obitelji. Nozick bi prigovorio da oporezivanje radi preraspodjele zadire u pravo na pošteno stečeno vlasništvo. Može se odgovoriti da vlasništvo postoji unutar ustanova koje svi održavaju i da obrazovne prilike utječu na to tko ga uopće može steći. Ipak, mjeru treba provoditi razborito i provjeriti pomaže li doista učenicima.' },
    { id: 'v-hobbes', vrsta: 'otvoreni', naslov: 'Ocijeni argument za snažnu vlast', pokriva: [V4, O4], q: 'Zamišljeni govornik: „Bez snažne vlasti vlada nesigurnost, pa vlasti ne smijemo postavljati nikakve granice.” Obrazloži što je u argumentu uvjerljivo, pronađi slabu kariku i ponudi poboljšanu tezu.', kriteriji: ['Prepoznata je vrijednost razloga o sigurnosti.', 'Objašnjeno je da iz potrebe za vlašću ne slijedi potreba za neograničenom vlašću.', 'Predložena je preciznija teza s ograničenjem.'], ogledni: 'Uvjerljivo je da bez zajedničkih pravila i njihova provođenja ljudi ne mogu sigurno živjeti, što naglašava Hobbes. No iz toga da je vlast potrebna ne slijedi da ne smije imati granice: i sama vlast može ugroziti sigurnost. Bolja je teza da država treba biti dovoljno djelotvorna da štiti građane, ali vezana zakonom i podložna nadzoru.' },
  ],

  kviz: [
    { q: 'Teorija u jednom dijelu tvrdi da ništa ne možemo znati, a u drugom da sa sigurnošću zna svoje polazište. Koje mjerilo to najprije pogađa?', o: ['dosljednost', 'primjenjivost', 'povijesni utjecaj', 'jezična ljepota'], t: 0, pokriva: [V2, V1], exp: 'Dvije se tvrdnje međusobno isključuju, pa je problem u nutarnjoj dosljednosti.' },
    { q: 'Zašto pozivanje na slavnog filozofa samo po sebi nije obrazloženje?', o: ['jer se stari filozofi ne smiju navoditi u eseju', 'jer ne pokazuje zašto je tvrdnja uvjerljiva', 'jer filozofi nikada nisu nudili razloge za svoje teze', 'jer je svaki autoritet uvijek u potpunoj zabludi'], t: 1, pokriva: [O1, O2], exp: 'Navod može pomoći, ali snagu daje argument koji stoji iza tvrdnje.' },
    { q: 'Materijalist kaže: „Sve je tvar.” Koji prigovor izravno traži da pojasni snagu svoje teorije?', o: ['Kako to da su materijalisti poznati već od antičkih vremena?', 'Zašto se riječ „tvar” u raznim jezicima izgovara drukčije?', 'Kako objasniti doživljaj boli samo opisom tvari?', 'Zašto neki ljudi više vole duhovne knjige?'], t: 2, pokriva: [V1, O1], exp: 'Prigovor traži objašnjenje svjesnoga iskustva, što je ozbiljan izazov materijalizmu.' },
    { q: 'Što bi fundacionist ponudio kao rješenje beskonačnog niza opravdanja?', o: ['vjerovanja koja se međusobno kružno podupiru', 'odustajanje od svakoga pokušaja opravdavanja', 'prihvaćanje onoga što većina u zajednici drži', 'temeljna, neizvedena vjerovanja'], t: 3, pokriva: [R2, O2], exp: 'Fundacionizam niz zaustavlja na temeljnim vjerovanjima. Kružna potpora pripada raspravi o koherentizmu i njegovim prigovorima.' },
    { q: 'Kompatibilist odgovara na strah da determinizam ukida odgovornost tako što', o: ['slobodu veže uz djelovanje bez prisile', 'poriče da ljudski postupci uopće imaju ikakve uzroke', 'tvrdi da nitko ni za što nikada nije odgovoran', 'odgovornost prepušta potpunom i čistom slučaju'], t: 0, pokriva: [R1], exp: 'Za kompatibilista uzročnost i sloboda mogu postojati zajedno ako postupak proizlazi iz osobe na odgovarajući način.' },
    { q: 'Protiv tvrdnje da je ispravno ono što donosi najveću korist netko navodi kažnjavanje nevine osobe radi mira u gradu. Što čini?', o: ['dokazuje da korist građana nikada nije važna', 'iznosi protuprimjer načelu', 'ponavlja utilitarističku tezu drugim riječima', 'napada osobu koja zastupa utilitarističku tezu'], t: 1, pokriva: [V3, O3], exp: 'Slučaj pokazuje moguću neprihvatljivu posljedicu načela. Utilitarist može osporiti procjenu koristi ili doraditi načelo.' },
    { q: 'Kako bi etika vrline pristupila dilemi treba li prijatelju reći neugodnu istinu?', o: ['zbrojila bi samo ugodu i bol svih koji su uključeni', 'potražila bi jedno pravilo koje ne ovisi o prilikama', 'pitala bi što bi učinila razborita osoba', 'prepustila bi odluku onome tko ima veću društvenu moć'], t: 2, pokriva: [R3, V3], exp: 'Etika vrline ističe karakter i praktičnu mudrost: iskrenost se ostvaruje primjereno situaciji.' },
    { q: 'Teza „Svaka nejednakost je nepravedna” suočena je s primjerom dodatne pomoći učeniku s teškoćama. Što je razborit odgovor?', o: ['reći da primjer nije važan jer se odnosi na školu', 'ponoviti tezu glasnije i bez ikakve promjene', 'zaključiti da pravednost uopće ne postoji', 'suziti tezu na neke nejednakosti'], t: 3, pokriva: [V4, O4], exp: 'Protuprimjer pokazuje da je teza preširoka; razlikovanje jednakoga postupanja i poštenih prilika može je popraviti.' },
    { q: 'Na pitanje o ograničavanju govora mržnje liberal polazi od načela štete. Što mora prvo ispitati?', o: ['nanosi li taj govor štetu drugima i kakvu', 'sviđa li se taj govor većini stanovnika', 'je li govornik ranije bio poznata osoba', 'koliko je riječi govornik pritom upotrijebio'], t: 0, pokriva: [O4, V4], exp: 'Načelo štete ograničenje veže uz štetu drugima, a ne uz samu neugodnost ili nepopularnost mišljenja.' },
    { q: 'Zašto je pogreška odgovoriti na izmišljenu, slabiju inačicu protivnikova stajališta?', o: ['jer se tuđa stajališta u eseju ne smiju spominjati', 'jer time stvarna tvrdnja ostaje netaknuta', 'jer svaki protivnik uvijek ima bolji argument od tvojega', 'jer se prigovori smiju iznositi samo u samom zaključku'], t: 1, pokriva: [O3, V3], exp: 'To je pogreška slamnatoga čovjeka: stvarno stajalište ostaje neodgovoreno.' },
    { q: 'Što slijedi ako netko uvjerljivo obori jedan argument za postojanje Boga?', o: ['dokazano je da Bog sigurno ne postoji', 'dokazano je da su svi drugi argumenti ispravni', 'taj argument otpada, a pitanje ostaje otvoreno', 'više se o tom pitanju ne može razumno raspravljati'], t: 2, pokriva: [V1, O1], exp: 'Pobijanje razloga za tvrdnju nije isto što i dokaz njezine suprotnosti.' },
    { q: 'Koji zaključak najbolje uzima u obzir prigovor da stroga sigurnost o vanjskom svijetu nije dostupna?', o: ['Zato su sva vjerovanja o svijetu jednako vrijedna.', 'Zato se od danas ne smije ništa uopće tvrditi.', 'Zato prigovor nema nikakve težine i treba ga zanemariti.', 'Zato su ispravljiva, ali nejednako opravdana.'], t: 3, pokriva: [O2, R2, V2], exp: 'Zaključak priznaje ograničenje, ali ne izvodi iz njega da među razlozima nema razlike.' },
  ],

  kartice: [
    ['teza', 'tvrdnja koju braniš i koju netko može razumno osporiti'],
    ['premisa', 'razlog od kojega argument polazi'],
    ['zaključak', 'tvrdnja koja slijedi iz premisa'],
    ['obrazlaganje', 'pokazivanje kako razlozi podupiru tezu'],
    ['vrednovanje', 'sud o snazi i slabosti teorije prema mjerilu i s razlogom'],
    ['dosljednost', 'odsutnost proturječja među tvrdnjama'],
    ['protuargument', 'razlog protiv teze, premise ili zaključivanja'],
    ['protuprimjer', 'slučaj koji pokazuje da opća tvrdnja ne vrijedi ili traži ograničenje'],
    ['slamnati čovjek', 'pobijanje iskrivljene ili oslabljene inačice stajališta'],
    ['kružni argument', 'argument koji u razlozima već pretpostavlja zaključak'],
    ['očište', 'polazište teorije koje određuje što je u problemu bitno'],
    ['blagonaklono tumačenje', 'prikaz tuđeg stajališta u njegovu najjačem razumnom obliku'],
  ],

  sazetak: [
    ['Vrednovanje', 'Sud o teoriji potkrijepi mjerilom: dosljednost, premise, snaga objašnjenja, posljedice i primjenjivost.'],
    ['Obrazlaganje', 'Teza, razlog, pojašnjenje, primjer i posljedica čine uvjerljiv niz.'],
    ['Protuargument', 'Iznesi najjači prigovor, a zatim ga pobij, razlikuj značenja ili ograniči tezu.'],
    ['Očišta', 'Primijeni načelo teorije na slučaj, izvedi rješenje i usporedi ga s drugim.'],
    ['Domet zaključka', 'Oboreni argument ne dokazuje suprotnu tvrdnju, a nesigurnost ne znači da su svi odgovori jednaki.'],
  ],

  ciljevi: [
    ['Kritički vrednujem teorije o bitku i svijetu i obrazlažem svoj sud.', [V1, O1]],
    ['Nudim rješenja problema o postojanju i slobodi iz različitih očišta.', [R1]],
    ['Vrednujem i argumentirano obrazlažem pristupe spoznaji.', [V2, O2]],
    ['Rješavam spoznajne probleme iz očišta različitih teorija.', [R2]],
    ['Vrednujem etičke teorije, obrazlažem ih i odgovaram na prigovore.', [V3, O3]],
    ['Predlažem rješenja moralnih dilema iz očišta različitih etičkih teorija.', [R3]],
    ['Kritički vrednujem političke teorije i argumentirano branim stajalište.', [V4, O4]],
  ],
}

export default poglavlje
