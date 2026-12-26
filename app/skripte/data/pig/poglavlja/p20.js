// PIG-20 · Politička kultura i odgovornost vlasti. Dodatna priprema bez kataloških zahtjeva.
// Tekst, primjeri i zadatci su autorski.
const poglavlje = {
  broj: 20,
  oznaka: 'P20',
  naslov: 'Politička kultura i odgovornost vlasti',
  uvod: 'Dvije države mogu imati slična pravila, a politika u njima ipak izgleda drukčije. Razlika je dijelom u tome kako građani gledaju na vlast i na vlastitu ulogu. Ovo je dodatna priprema koja povezuje gradivo o sudjelovanju građana, diobi vlasti i vladavini prava: učiš tipove političke kulture, političko povjerenje, odgovornost vlasti i načine nadzora nad njom.',
  trajanje: '45 min',

  dijagnostika: [
    { q: 'Što opisuje pojam politička kultura?', o: ['Znanje političara o umjetnosti i književnosti', 'Raširene stavove i uvjerenja građana o politici', 'Pristojno ponašanje zastupnika tijekom rasprave', 'Popis zakona koji uređuju rad političkih stranaka'], t: 1, exp: 'Riječ je o tome kako ljudi znaju, osjećaju i procjenjuju politički sustav i svoju ulogu u njemu.', lekcija: 'kultura' },
    { q: 'Vlada u parlamentarnom sustavu Hrvatske odgovorna je', o: ['Hrvatskom saboru.', 'Ustavnom sudu.', 'Vrhovnom sudu.', 'Državnom uredu za reviziju.'], t: 0, exp: 'Prema Ustavu, Vlada je odgovorna Hrvatskom saboru.', lekcija: 'odgovornost' },
    { q: 'Ministar mora odstupiti jer je izgubio potporu, iako nije prekršio zakon. To je primjer', o: ['kaznene odgovornosti.', 'imovinske odgovornosti.', 'političke odgovornosti.', 'stegovne odgovornosti.'], t: 2, exp: 'Politička odgovornost ne traži kršenje zakona. Dovoljan je gubitak povjerenja.', lekcija: 'odgovornost' },
    { q: 'Koje tijelo provjerava kako se troši javni novac?', o: ['Državno izborno povjerenstvo', 'Državno sudbeno vijeće', 'Ured pučkog pravobranitelja', 'Državni ured za reviziju'], t: 3, exp: 'Državni ured za reviziju najviša je revizijska institucija u Republici Hrvatskoj.', lekcija: 'nadzor' },
    { q: 'Gradonačelnik odlučuje o ugovoru s tvrtkom svojega brata. O čemu je riječ?', o: ['o zastupničkom imunitetu', 'o sukobu interesa', 'o diobi vlasti', 'o interpelaciji'], t: 1, exp: 'Privatni interes može utjecati na nepristranost u obavljanju javne dužnosti.', lekcija: 'sukob' },
  ],

  lekcije: [
    {
      id: 'kultura',
      naslov: 'Tipovi političke kulture i povjerenje',
      pokriva: [],
      blokovi: [
        { p: '**Politička kultura** skup je znanja, osjećaja, vrijednosti i stavova koje članovi nekoga društva imaju prema politici. Ne pita samo tko je na vlasti. Pita što ljudi očekuju od vlasti i vjeruju li da sami mogu nešto promijeniti.' },
        { p: 'Američki politolozi **Gabriel Almond** i **Sidney Verba** u knjizi „Građanska kultura” iz 1963. usporedili su pet država i opisali tri osnovna tipa.' },
        { tablica: { zaglavlje: ['Tip', 'Odnos građana prema politici', 'Zamišljeni primjer izjave'], redci: [
          ['parohijalna (lokalna, ograničena)', 'slabo znaju za središnju vlast i od nje ne očekuju mnogo', '„Država je daleko, mene zanima samo moje selo.”'],
          ['podanička', 'znaju za vlast i njezine odluke, ali sebe vide kao one koji ih primaju', '„Zakone donose oni gore, a moje je da ih poštujem.”'],
          ['participativna (sudionička)', 'znaju za vlast i vjeruju da na nju mogu i trebaju utjecati', '„Idem na javnu raspravu i poslat ću prijedlog.”'],
        ] } },
        { p: 'U stvarnim društvima tipovi se miješaju. **Građanska kultura** kod Almonda i Verbe upravo je takva mješavina. Prevladava sudjelovanje, ali ga uravnotežuju povjerenje, poštovanje pravila i mirniji stavovi.' },
        { p: '**Političko povjerenje** je očekivanje građana da će institucije i nositelji vlasti raditi pošteno, stručno i u javnom interesu. Povjerenje u demokraciju kao poredak nije isto što i povjerenje u neku vladu. Netko može snažno podupirati demokraciju, a ne vjerovati aktualnim političarima.' },
        { kljuc: ['Povjerenje i kritičnost', 'Nisko povjerenje može odvratiti ljude od sudjelovanja. Slijepo povjerenje slabi nadzor. Demokraciji koristi **kritičan građanin**: vjeruje pravilima, ali provjerava one koji ih primjenjuju.'] },
        { savjet: ['Primjer', 'Zadatak: Lana zna kad se bira gradsko vijeće i tko ga vodi. Ne glasuje jer misli da se ništa ne može promijeniti. Koji tip prevladava? **Korak 1:** zna li za vlast? Da, pa stav nije parohijalni. **Korak 2:** vjeruje li da može utjecati i djeluje li? Ne. **Odgovor:** prevladavaju obilježja podaničke kulture, uz nisko povjerenje. Jedna osoba nije dovoljna za zaključak o cijelom društvu.'] },
        { provjera: { q: 'Po čemu se podanička kultura razlikuje od participativne?', o: ['Podanici ne znaju da središnja vlast postoji.', 'Podanici sebe ne vide kao one koji utječu na odluke.', 'Podanici češće pokreću građanske inicijative.', 'Podanici ne moraju poštovati donesene zakone.'], t: 1, exp: 'Podanik zna za vlast, ali je doživljava kao nešto što odlučuje o njemu, a ne s njim.' } },
      ],
    },
    {
      id: 'odgovornost',
      naslov: 'Odgovornost vlasti',
      pokriva: [],
      blokovi: [
        { p: '**Odgovornost vlasti** znači da nositelj vlasti mora objasniti što radi i da zbog toga može snositi posljedice. Zato postoje dva pitanja: mora li se opravdati i može li ga netko sankcionirati?' },
        { tablica: { zaglavlje: ['Vrsta', 'Pitanje', 'Moguća posljedica'], redci: [
          ['politička', 'Jesu li odluke i rad dobri i zaslužuje li još povjerenje?', 'nepovjerenje, ostavka, poraz na izborima'],
          ['pravna (npr. kaznena)', 'Je li prekršen propis?', 'kazna ili druga sankcija u propisanom postupku'],
          ['moralna', 'Je li postupak pošten i častan?', 'javna osuda, gubitak ugleda'],
        ] } },
        { p: 'Vrste se mogu preklapati, ali jedna ne ovisi o drugoj. Osoba može biti politički odgovorna a da nije prekršila zakon. Sumnja ili optužba nisu isto što i krivnja: u kaznenom postupku vrijedi pretpostavka nedužnosti.' },
        { p: '**Okomita (vertikalna)** odgovornost je ona prema biračima, ponajprije na izborima. **Vodoravna (horizontalna)** odgovornost je ona prema drugim institucijama: saboru, sudovima, reviziji.' },
        { tablica: { naslov: 'Kako Sabor nadzire Vladu', zaglavlje: ['Sredstvo', 'Pravilo iz Ustava'], redci: [
          ['zastupničko pitanje', 'zastupnik ga postavlja Vladi ili ministru'],
          ['interpelacija o radu Vlade', 'podnosi je najmanje jedna desetina zastupnika'],
          ['pitanje povjerenja', 'na prijedlog najmanje jedne petine zastupnika; za nepovjerenje treba većina svih zastupnika'],
          ['istražno povjerenstvo', 'za pitanje od javnog interesa; predsjednika bira većina oporbenih zastupnika'],
        ] } },
        { p: 'Predsjednik i članovi Vlade **zajednički** odgovaraju za odluke Vlade, a **osobno** za svoje područje rada.' },
        { savjet: ['Primjer', 'Zadatak: u zamišljenom parlamentu sjedi 100 zastupnika. Oporba želi izglasati nepovjerenje ministrici. **Korak 1:** za prijedlog treba najmanje petina, dakle 20 potpisa. **Korak 2:** za odluku treba većina svih zastupnika, dakle 51 glas. **Korak 3:** ako glasuje 80 zastupnika i 45 ih je za, prijedlog ne prolazi iako ima više glasova „za” nego „protiv”. **Odgovor:** ministrica ostaje na dužnosti.'] },
        { provjera: { q: 'Što je primjer okomite odgovornosti?', o: ['Sud poništava nezakonitu odluku tijela.', 'Revizori provjeravaju račune jednoga grada.', 'Birači na izborima ne daju glas dosadašnjoj vlasti.', 'Sabor raspravlja o interpelaciji o radu Vlade.'], t: 2, exp: 'Okomita odgovornost ide od nositelja vlasti prema građanima, koji ga biraju ili ne biraju ponovno.' } },
      ],
    },
    {
      id: 'nadzor',
      naslov: 'Tko nadzire vlast',
      pokriva: [],
      blokovi: [
        { p: 'Izbori se održavaju tek povremeno. Zato vlast treba nadzirati i između njih. Svaki nadzornik ima drukčiji alat i drukčiju granicu.' },
        { tablica: { zaglavlje: ['Nadzornik', 'Što radi', 'Što ne može'], redci: [
          ['mediji', 'istražuju, objavljuju i traže odgovore', 'ne izriču pravne kazne'],
          ['sudovi', 'sude i nadziru zakonitost', 'ne ocjenjuju je li neka politika mudra'],
          ['Ustavni sud', 'ocjenjuje ustavnost zakona', 'ne donosi nove zakone umjesto Sabora'],
          ['Državni ured za reviziju', 'provjerava financijske izvještaje, zakonitost i učinkovitost poslovanja', 'ne izriče presude'],
          ['pučki pravobranitelj', 'štiti prava građana pred tijelima vlasti', 'ne zamjenjuje sud'],
          ['građani i udruge', 'glasuju, traže informacije, prosvjeduju, predlažu', 'ne mogu sami poništiti odluku'],
        ] } },
        { p: 'Ustav zabranjuje cenzuru i novinarima jamči slobodu izvještavanja i pristup informacijama. Pravo na pristup informacijama tijela javne vlasti imaju i drugi. Mediji ipak moraju provjeravati činjenice. Objava da postoji sumnja nije presuda.' },
        { p: 'Sudbena vlast je **samostalna i neovisna**. **Državni ured za reviziju** također je samostalan i neovisan. Glavnoga državnog revizora imenuje Sabor na osam godina, a on Sabor izvješćuje o radu Ureda.' },
        { kljuc: ['Lanac nadzora', 'Informacija → provjera → objašnjenje vlasti → posljedica. Ako jedna karika izostane, odgovornost slabi. Na primjer, izvješće koje nitko ne pročita teško nešto mijenja.'] },
        { savjet: ['Primjer', 'Zadatak: novinarka otkrije da je općina platila radove koji nisu izvedeni. **Korak 1:** medij provjerava dokumente i traži odgovor općine. **Korak 2:** revizija može ocijeniti zakonitost trošenja. **Korak 3:** ako postoji sumnja na kazneno djelo, postupaju državno odvjetništvo i sud. **Korak 4:** vijećnici i birači procjenjuju političku odgovornost. **Odgovor:** isti događaj pokreće više vrsta nadzora, svaku s vlastitim pravilima.'] },
        { provjera: { q: 'Što Državni ured za reviziju može učiniti?', o: ['Osuditi dužnosnika na kaznu zatvora', 'Razriješiti Vladu zbog lošeg trošenja', 'Ukinuti zakon koji smatra neustavnim', 'Ocijeniti zakonitost i učinkovitost trošenja'], t: 3, exp: 'Revizija provjerava i ocjenjuje poslovanje. Presude donose sudovi, a političke odluke predstavnička tijela.' } },
      ],
    },
    {
      id: 'sukob',
      naslov: 'Sukob interesa',
      pokriva: [],
      blokovi: [
        { p: '**Sukob interesa** nastaje kad se privatni interes dužnosnika sudara s javnim. Može biti **potencijalni** (privatni interes mogao bi utjecati na nepristranost) ili **stvarni** (utjecao je ili se osnovano smatra da je utjecao). Zakon dužnosnike i druge osobe na koje se primjenjuje naziva **obveznicima**.' },
        { p: 'Obveznici su, među ostalima, predsjednik Republike, saborski zastupnici, članovi Vlade, župani, gradonačelnici i općinski načelnici. Kad se pojavi mogući sukob, obveznik ga mora prijaviti (deklarirati) i zaštititi javni interes. U pravilu se izuzima iz odlučivanja.' },
        { p: 'Obveznici podnose **imovinsku karticu**: na početku i na kraju dužnosti, jednom godišnje do 31. siječnja te još jednom nakon godine dana od prestanka dužnosti. Dio podataka javno je dostupan.' },
        { p: '**Povjerenstvo za odlučivanje o sukobu interesa** stalno je i neovisno državno tijelo s predsjednikom i četiri člana. Mandat traje pet godina. Postupak može pokrenuti po službenoj dužnosti (na vlastitu inicijativu) ili na temelju vjerodostojne i osnovane prijave, ali ne na temelju anonimne. Prijavitelju se jamči zaštita anonimnosti.' },
        { tablica: { zaglavlje: ['Pitanje', 'Odgovor prema Zakonu'], redci: [
          ['Koje sankcije može izreći?', 'opomenu (za očito laki oblik kršenja) ili novčanu sankciju od 530 do 5309 eura'],
          ['Može li razriješiti dužnosnika?', 'razrješenje nije među sankcijama koje Povjerenstvo izriče'],
          ['Kako se odluka o sukobu interesa pobija?', 'nema žalbe, ali se može pokrenuti upravni spor pred Visokim upravnim sudom'],
        ] } },
        { greske: ['„Svaki sukob interesa je korupcija.” Sukob interesa je situacija koju treba prijaviti i razriješiti. Korupcija je zlouporaba položaja radi koristi.', '„Anonimna prijava dovoljna je za postupak.” Povjerenstvo na temelju nje ne smije pokrenuti postupak.', '„Povjerenstvo je sud.” Ono je neovisno državno tijelo, a njegove odluke o sukobu interesa mogu se provjeriti pred sudom.'] },
        { savjet: ['Primjer', 'Zadatak: županica sudjeluje u odabiru ponuđača, a jedna ponuda pripada tvrtki njezine sestre. **Korak 1:** sestra je član obitelji, pa postoji privatni interes. **Korak 2:** županica mora prijaviti okolnost. **Korak 3:** treba se izuzeti iz odlučivanja. **Korak 4:** ako to ne učini, Povjerenstvo može provesti postupak. **Odgovor:** problem postoji i ako je sestrina ponuda najpovoljnija, jer je ugrožena nepristranost.'] },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Ustav Republike Hrvatske; Zakon o sprječavanju sukoba interesa (NN 143/21, 36/24); Zakon o Državnom uredu za reviziju (NN 25/19). Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  kartice: [
    ['politička kultura', 'znanja, osjećaji, vrijednosti i stavovi građana prema politici'],
    ['parohijalna kultura', 'slaba svijest o središnjoj vlasti i mala očekivanja od nje'],
    ['podanička kultura', 'građani znaju za vlast, ali ne vide sebe kao one koji na nju utječu'],
    ['participativna kultura', 'građani vjeruju da mogu i trebaju utjecati na odluke'],
    ['građanska kultura', 'mješavina sudjelovanja s povjerenjem i poštovanjem pravila'],
    ['političko povjerenje', 'očekivanje da će vlast i institucije raditi pošteno i u javnom interesu'],
    ['politička odgovornost', 'obveza opravdati rad i snositi posljedice gubitka povjerenja'],
    ['okomita odgovornost', 'odgovornost vlasti građanima, ponajprije na izborima'],
    ['vodoravna odgovornost', 'nadzor jedne institucije nad drugom'],
    ['interpelacija', 'zahtjev za raspravu o radu Vlade ili ministra; podnosi ga najmanje desetina zastupnika'],
    ['revizija', 'provjera financijskih izvještaja, zakonitosti i učinkovitosti poslovanja'],
    ['sukob interesa', 'sudar privatnog i javnog interesa u obavljanju javne dužnosti'],
    ['imovinska kartica', 'propisani obrazac o imovini i primanjima obveznika'],
  ],

  vjezbe: [
    { id: 'v-tipovi', vrsta: 'razvrstaj', naslov: 'Koji tip kulture?', q: 'Razvrstaj izjave prema tipu političke kulture koji najbolje pokazuju.', pokriva: [],
      skupine: ['parohijalna', 'podanička', 'participativna'],
      stavke: [
        ['„Ne znam tko donosi zakone i to me se ne tiče.”', 0, 'Nema svijesti o središnjoj vlasti ni očekivanja od nje.'],
        ['„Porez je odredila država i tu se nema što reći.”', 1, 'Vlast je poznata, ali osoba sebe vidi samo kao primatelja odluke.'],
        ['„Skupljamo potpise da grad uredi školski prijelaz.”', 2, 'Građani aktivno pokušavaju utjecati na odluku.'],
        ['„Poslala sam primjedbu u javnoj raspravi o proračunu.”', 2, 'Riječ je o izravnom sudjelovanju u pripremi odluke.'],
        ['„Čekam što će ministarstvo odlučiti o maturi i prilagodit ću se.”', 1, 'Prati odluke, ali ne pokušava na njih utjecati.'],
      ] },
    { id: 'v-nadzor', vrsta: 'razvrstaj', naslov: 'Koja vrsta odgovornosti?', q: 'Razvrstaj posljedice prema vrsti odgovornosti.', pokriva: [],
      skupine: ['politička', 'pravna', 'moralna'],
      stavke: [
        ['Sabor izglasa nepovjerenje ministru.', 0, 'Predstavničko tijelo uskraćuje povjerenje.'],
        ['Sud nakon postupka osudi načelnika za kazneno djelo.', 1, 'Sankcija slijedi zbog kršenja zakona, u sudskom postupku.'],
        ['Javnost osuđuje uvredljivu šalu dužnosnice koja nije protuzakonita.', 2, 'Osuda se temelji na vrijednostima i ugledu.'],
        ['Birači na novim izborima ne izaberu dosadašnju gradonačelnicu.', 0, 'Birači ocjenjuju rad vlasti na izborima.'],
        ['Povjerenstvo dužnosniku izrekne novčanu sankciju.', 1, 'Sankcija je propisana zakonom i izriče se u postupku.'],
      ] },
    { id: 'v-postupak', vrsta: 'poredaj', naslov: 'Od prijave do suda', q: 'Poredaj korake u postupku pred Povjerenstvom za odlučivanje o sukobu interesa.', pokriva: [],
      niz: ['Povjerenstvo zaprimi vjerodostojnu prijavu.', 'Utvrdi da postoje pretpostavke i obavijesti obveznika.', 'Obveznik se očituje o navodima.', 'Povjerenstvo donese obrazloženu odluku.', 'Obveznik može pokrenuti upravni spor.'],
      exp: 'Prije odluke obveznik mora dobiti priliku da se očituje. Sudska provjera dolazi nakon odluke, i to kao upravni spor, a ne žalba.' },
    { id: 'v-pragovi', vrsta: 'racun', naslov: 'Koliko zastupnika?', q: 'Zamišljeni parlament ima 140 zastupnika i primjenjuje iste omjere kao Ustav. Izračunaj najmanji broj zastupnika za interpelaciju, za prijedlog nepovjerenja i za izglasavanje nepovjerenja.', pokriva: [],
      polja: [['interpelacija', 14, 'zastupnika'], ['prijedlog nepovjerenja', 28, 'zastupnika'], ['odluka o nepovjerenju', 71, 'glasova']],
      koraci: ['Desetina od 140 je 14.', 'Petina od 140 je 28.', 'Većina svih zastupnika je više od polovine, dakle najmanje 71.'],
      exp: 'Prag raste s težinom posljedice: rasprava traži manje zastupnika nego uklanjanje ministra ili Vlade.' },
    { id: 'v-slucaj', vrsta: 'otvoreni', naslov: 'Predloži nadzor', q: 'U zamišljenom gradu ugovori se godinama dodjeljuju istoj tvrtki, a gradonačelnikov rođak radi u njezinoj upravi. Predloži dva načina nadzora i objasni što svaki može, a što ne može utvrditi.', pokriva: [],
      kriteriji: ['Navodi dva različita nadzornika (npr. mediji, revizija, Povjerenstvo, sud, gradsko vijeće).', 'Za svaki objašnjava ovlast i njezinu granicu.', 'Ne proglašava krivnju na temelju same sumnje.'],
      ogledni: 'Povjerenstvo može provjeriti je li gradonačelnik bio u sukobu interesa i je li se izuzeo iz odlučivanja. Ne sudi za kaznena djela. Državni ured za reviziju može ocijeniti jesu li sredstva trošena zakonito i učinkovito, ali ne izriče presude. Dok postupci ne utvrde činjenice, riječ je samo o sumnji.' },
  ],

  kviz: [
    { q: 'Tko je opisao parohijalnu, podaničku i participativnu političku kulturu?', o: ['Almond i Verba', 'Locke i Montesquieu', 'Marx i Engels', 'Weber i Durkheim'], t: 0, exp: 'Gabriel Almond i Sidney Verba opisali su te tipove u knjizi „Građanska kultura”.', pokriva: [] },
    { q: 'Starac u zabačenom kraju ne zna za državne institucije i od njih ništa ne očekuje. Koji je to tip?', o: ['podanički', 'parohijalni', 'participativni', 'revolucionarni'], t: 1, exp: 'Parohijalni tip obilježava slaba svijest o središnjoj vlasti i mala očekivanja od nje.', pokriva: [] },
    { q: 'Što je građanska kultura prema Almondu i Verbi?', o: ['Stanje u kojem svi građani stalno prosvjeduju', 'Kultura u kojoj nitko ne sumnja u odluke vlasti', 'Mješavina tipova u kojoj sudjelovanje uravnotežuje povjerenje', 'Kultura ograničena na stanovnike velikih gradova'], t: 2, exp: 'To je uravnotežena mješavina: građani sudjeluju, ali i vjeruju pravilima te ih poštuju.', pokriva: [] },
    { q: 'Koja tvrdnja o političkom povjerenju vrijedi?', o: ['Tko ne vjeruje vladi, sigurno odbacuje i demokraciju.', 'Potpuno povjerenje bez provjere najbolje štiti građane.', 'Povjerenje se odnosi isključivo na političke stranke.', 'Netko može podupirati demokraciju, a ne vjerovati vladi.'], t: 3, exp: 'Potpora poretku i povjerenje u aktualne nositelje vlasti dvije su različite stvari.', pokriva: [] },
    { q: 'Po čemu se politička odgovornost razlikuje od kaznene?', o: ['Ne pretpostavlja da je prekršen zakon.', 'O njoj uvijek odlučuje općinski sud.', 'Vrijedi samo za suce i državne odvjetnike.', 'Ne može dovesti ni do kakve posljedice.'], t: 0, exp: 'Politička odgovornost tiče se povjerenja i ocjene rada, pa posljedica može nastati i bez kršenja zakona.', pokriva: [] },
    { q: 'Tko prema Ustavu može pokrenuti interpelaciju o radu Vlade?', o: ['svaki građanin s pravom glasa', 'najmanje desetina zastupnika', 'isključivo predsjednik Republike', 'samo predsjednik Ustavnog suda'], t: 1, exp: 'Ustav propisuje da interpelaciju može podnijeti najmanje jedna desetina zastupnika Hrvatskoga sabora.', pokriva: [] },
    { q: 'Kada je prema Ustavu donijeta odluka o nepovjerenju Vladi?', o: ['Kad je za nju većina nazočnih zastupnika', 'Kad je za nju petina svih zastupnika', 'Kad je za nju većina svih zastupnika', 'Kad je za nju desetina svih zastupnika'], t: 2, exp: 'Potrebna je većina od ukupnog broja zastupnika, a ne samo nazočnih.', pokriva: [] },
    { q: 'Što je primjer vodoravne odgovornosti?', o: ['Birači mijenjaju gradsku vlast na izborima.', 'Učenici raspravljaju o politici pod odmorom.', 'Stranka bira novoga predsjednika stranke.', 'Sud provjerava zakonitost odluke izvršne vlasti.'], t: 3, exp: 'Vodoravna odgovornost je nadzor jedne institucije nad drugom.', pokriva: [] },
    { q: 'Koja je važna uloga medija u nadzoru vlasti?', o: ['Istražuju i javnosti otkrivaju postupke vlasti.', 'Izriču kazne dužnosnicima koje prozovu.', 'Ukidaju zakone koje ocijene lošima.', 'Imenuju glavnoga državnog revizora.'], t: 0, exp: 'Mediji informiraju i traže objašnjenja, ali nemaju ovlasti suda ni sabora.', pokriva: [] },
    { q: 'Na koliko godina Sabor imenuje glavnoga državnog revizora?', o: ['na četiri godine', 'na osam godina', 'na pet godina', 'doživotno'], t: 1, exp: 'Prema Zakonu o Državnom uredu za reviziju mandat traje osam godina, uz mogućnost ponovnog imenovanja.', pokriva: [] },
    { q: 'Što obveznik treba učiniti kad odluka utječe na poslovni interes njegova brata?', o: ['prešutjeti vezu ako je ponuda povoljna', 'pričekati anonimnu prijavu i tek tada reagirati', 'prijaviti okolnost i izuzeti se iz odlučivanja', 'odlučiti sam kako bi ubrzao postupak'], t: 2, exp: 'Zakon traži deklariranje sukoba interesa i, ako nije drukčije propisano, izuzimanje iz odlučivanja.', pokriva: [] },
    { q: 'Koju sankciju Povjerenstvo za odlučivanje o sukobu interesa može izreći?', o: ['kaznu zatvora', 'razrješenje s dužnosti', 'zabranu glasovanja', 'opomenu'], t: 3, exp: 'Zakon predviđa opomenu i novčanu sankciju. Kaznu zatvora može izreći samo sud.', pokriva: [] },
  ],

  sazetak: [
    ['Politička kultura', 'Obuhvaća stavove građana prema politici. Almond i Verba razlikuju parohijalnu, podaničku i participativnu, a u stvarnosti se one miješaju.'],
    ['Povjerenje', 'Povjerenje u institucije olakšava suradnju, ali ne zamjenjuje kritičku provjeru.'],
    ['Odgovornost', 'Politička, pravna i moralna odgovornost imaju različita mjerila i posljedice. Vlada odgovara Saboru, a izabrana vlast i biračima.'],
    ['Nadzor', 'Mediji, sudovi, Ustavni sud, revizija, pravobranitelj i građani nadziru vlast, svatko u granicama svojih mogućnosti.'],
    ['Sukob interesa', 'Treba ga prijaviti i razriješiti. Povjerenstvo može izreći opomenu ili novčanu sankciju, a odluku o sukobu interesa moguće je pobijati upravnim sporom.'],
  ],

  ciljevi: [
    ['Razlikovati parohijalnu, podaničku i participativnu političku kulturu na primjerima.', []],
    ['Objasniti ulogu političkog povjerenja i kritičnosti građana.', []],
    ['Razlikovati vrste odgovornosti vlasti i sredstva saborskog nadzora.', []],
    ['Usporediti ovlasti i granice medija, sudova, revizije i drugih nadzornika.', []],
    ['Prepoznati sukob interesa i predložiti ispravno postupanje.', []],
  ],

  provjera: { datum: '2026-12-26', izvori: [
    ['Ustav Republike Hrvatske', 'https://www.zakon.hr/z/94/ustav-republike-hrvatske'],
    ['Zakon o sprječavanju sukoba interesa', 'https://www.zakon.hr/z/423/zakon-o-sprjecavanju-sukoba-interesa'],
    ['Zakon o Državnom uredu za reviziju', 'https://www.zakon.hr/z/478/zakon-o-drzavnom-uredu-za-reviziju'],
  ] },
}

export default poglavlje
