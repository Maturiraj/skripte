// PIG-01 · Politika, moć i legitimnost. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski.
const poglavlje = {
  broj: 1,
  oznaka: 'PIG-01',
  naslov: 'Politika, moć i legitimnost',
  uvod: 'Gdje će biti nova autobusna stanica, koliko novca dobiva školska knjižnica, smije li se ulica zatvoriti za promet? Ljudi žele različite stvari, a žive zajedno. U ovom poglavlju učiš što je politika, po čemu se prepoznaje politička zajednica i zašto se neka vlast prihvaća, a neka ne.',
  trajanje: '45 min',

  dijagnostika: [
    { q: 'Koja je od ovih odluka najjasnije politička?', o: ['Izbor filma za večer kod kuće', 'Odluka gradskog vijeća o cijeni vrtića', 'Kupnja novih tenisica za trening', 'Dogovor dvoje prijatelja o izletu'], t: 1, exp: 'Cijena vrtića javna je stvar. Odluku donosi ovlašteno tijelo i ona vrijedi za mnoge građane.', lekcija: 'politika' },
    { q: 'Što čini političku zajednicu?', o: ['Ljudi koji slušaju istu vrstu glazbe', 'Kupci koji nedjeljom idu u istu trgovinu', 'Ljudi povezani zajedničkim pravilima i ustanovama odlučivanja', 'Putnici koji se slučajno voze istim vlakom'], t: 2, exp: 'Političku zajednicu povezuju pravila koja vrijede za sve njezine članove i ustanove koje o njima odlučuju.', lekcija: 'zajednica' },
    { q: 'Što znači imati moć nad nekim?', o: ['Moći utjecati na njegovo ponašanje', 'Imati s njim isto mišljenje o svemu', 'Poznavati ga dulje od drugih ljudi', 'Živjeti s njim u istom naselju'], t: 0, exp: 'Moć je sposobnost da utječeš na to što drugi čine, čak i kad to sami ne bi izabrali.', lekcija: 'moc' },
    { q: 'Kada kažemo da netko ima autoritet?', o: ['Kad ga se svi boje pa šute', 'Kad ima više novca od ostalih', 'Kad govori glasnije od drugih', 'Kad drugi priznaju da ga treba slušati'], t: 3, exp: 'Autoritet počiva na priznanju. Poslušnost iz samog straha nije autoritet.', lekcija: 'moc' },
    { q: 'Legitimna vlast je ona koju', o: ['nitko nikada ne smije kritizirati.', 'građani smatraju opravdanom.', 'uvijek podupiru svi stanovnici.', 'vodi najbogatiji dio društva.'], t: 1, exp: 'Legitimnost znači da se pravo na vladanje smatra opravdanim. Ne traži da se svi slažu sa svakom odlukom.', lekcija: 'legitimnost' },
  ],

  lekcije: [
    {
      id: 'politika',
      naslov: 'Politika kao uređenje zajedničkog života',
      pokriva: ['PIG-09-001'],
      blokovi: [
        { p: 'Riječ politika dolazi od grčke riječi **polis**, što označava grad-državu. Izvorno se odnosila na poslove zajednice. **Politika** je djelatnost kojom ljudi uređuju zajednički život: raspravljaju, donose odluke koje vrijede za sve i provode ih.' },
        { p: 'Politika je **racionalna** djelatnost. To znači da ima cilj, traži razloge, uspoređuje mogućnosti i procjenjuje posljedice. To ne znači da je svaka politička odluka dobra ili mudra. Ljudi mogu krivo procijeniti, a osjećaji i interesi također utječu na odluke.' },
        { p: '**Javni odnosi** u ovom su smislu odnosi među ljudima, skupinama i ustanovama koji se tiču cijele zajednice. Ne misli se na službu za odnose s javnošću u nekoj tvrtki. **Javna stvar** pogađa mnoge i traži zajedničko pravilo. **Privatna stvar** tiče se pojedinca ili njegova kruga.' },
        { tablica: { zaglavlje: ['Korak', 'Pitanje', 'Primjer: gužva pred školom'], redci: [
          ['problem', 'Što nije u redu i koga pogađa?', 'automobili ujutro ugrožavaju učenike'],
          ['cilj', 'Što želimo postići?', 'siguran dolazak u školu'],
          ['mogućnosti', 'Kako to možemo postići?', 'pješački prijelaz, jednosmjerna ulica, zabrana zaustavljanja'],
          ['odluka', 'Tko odlučuje i zašto baš tako?', 'nadležno tijelo bira rješenje i obrazlaže ga'],
          ['provedba i provjera', 'Je li uspjelo?', 'prati se gužva i sigurnost, po potrebi se mijenja'],
        ] } },
        { kljuc: ['Četiri znaka politike', '**Javni problem**, **različiti interesi i mišljenja**, **odluka koja obvezuje** i **razlozi** za tu odluku. Sukob je sastavni dio politike, a politika traži način da se on riješi bez nasilja.'] },
        { primjer: {
          id: 'pr-javno', pokriva: ['PIG-09-001'],
          q: 'Stanari zgrade žele da općina uredi zapušteno igralište. Dio susjeda radije bi ondje parkiralište. Objasni zašto je to političko pitanje.',
          koraci: ['Provjeri tiče li se mnogih: prostor koriste djeca, roditelji, vozači i ostali susjedi.', 'Uoči različite interese: jedni žele igru, a drugi mjesto za automobile.', 'Nađi tko donosi obvezujuću odluku: tijela lokalne vlasti u okviru svojih ovlasti.', 'Pokaži racionalnost: treba usporediti potrebe, troškove i posljedice te obrazložiti izbor.'],
          odgovor: 'To je političko pitanje jer se odlučuje o zajedničkom prostoru, interesi se razlikuju, a obrazložena odluka vrijedi za sve.',
        } },
        { greske: ['„Politika su samo stranke i izbori.” To su važni dijelovi politike, ali ona obuhvaća sve uređivanje javnih stvari.', '„Racionalno znači da se svi slažu.” Racionalna rasprava traži razloge, a neslaganje može ostati.'] },
        { provjera: { q: 'Po čemu se vidi da je politika racionalna djelatnost?', o: ['Odluke se donose bez ikakvih sukoba.', 'Odluke donose samo stručnjaci.', 'Ciljevi i rješenja obrazlažu se i uspoređuju.', 'Svaka odluka na kraju ispadne točna.'], t: 2, exp: 'Racionalnost znači promišljanje ciljeva, sredstava i posljedica. Ne jamči slogu ni nepogrešivost.' } },
      ],
    },
    {
      id: 'zajednica',
      naslov: 'Politička zajednica i političko djelovanje',
      pokriva: ['PIG-09-001', 'PIG-09-002'],
      blokovi: [
        { p: '**Politička zajednica** skup je ljudi povezanih zajedničkim pravilima i ustanovama koje za njih donose odluke. Primjeri su općina, grad, županija i država. Država je posebno važna politička zajednica, a njezina obilježja učiš u sljedećem poglavlju.' },
        { tablica: { zaglavlje: ['Obilježje', 'Što znači'], redci: [
          ['članovi', 'ljudi koji imaju prava i obveze u zajednici'],
          ['zajednički interes', 'pitanja koja nitko ne može dobro riješiti sam, npr. sigurnost ili voda'],
          ['pravila', 'vrijede za članove i uređuju njihove odnose'],
          ['vlast i ustanove', 'donose, provode i štite pravila'],
          ['sudjelovanje', 'članovi izražavaju mišljenja i utječu na odluke'],
        ] } },
        { p: '**Političko djelovanje** svako je djelovanje kojim se želi utjecati na javne odluke. Tako djeluju dužnosnici, ali i građani: glasuju, javljaju se u javnoj raspravi, potpisuju zahtjev ili se udružuju. Vijeće učenika koje predlaže bolji raspored zvona također pokušava utjecati na pravila svoje zajednice.' },
        { p: 'Obilježja same politike možeš sažeti ovako: usmjerena je na **javne** stvari, uključuje **različite interese**, koristi **moć** i **vlast**, traži **dogovor ili odluku** i ima posljedice za zajednicu. Uz raspravu i kompromis postoji i sukob.' },
        { primjer: {
          id: 'pr-djelovanje', pokriva: ['PIG-09-002'],
          q: 'Mladi u malom mjestu prikupljaju potpise kako bi autobus vozio i navečer. Opiši obilježja politike u toj situaciji.',
          koraci: ['Javna stvar: prijevoz utječe na mnoge stanovnike.', 'Političko djelovanje: potpisima se želi utjecati na odluku.', 'Interesi: mladi žele više polazaka, a netko drugi može upozoravati na trošak.', 'Vlast: o prijedlogu odlučuju oni koji za to imaju ovlast, a ne sami potpisnici.'],
          odgovor: 'Riječ je o političkom djelovanju građana u političkoj zajednici: uz javni interes i različita stajališta traže odluku nadležnih.',
        } },
        { greske: ['„Politički djeluju samo političari.” Djeluje svatko tko pokušava utjecati na javnu odluku.', '„Svaka skupina ljudi je politička zajednica.” Putnike u redu za kartu ne povezuju trajna pravila i ustanove odlučivanja.'] },
        { provjera: { q: 'Koji je postupak primjer političkog djelovanja građanina?', o: ['Predlaže gradu uređenje biciklističke staze.', 'Vozi bicikl do škole svako jutro.', 'Kupuje novu kacigu za vožnju.', 'Popravlja lanac na svom biciklu.'], t: 0, exp: 'Prijedlogom gradu građanin pokušava utjecati na javnu odluku. Ostalo su privatne radnje.' } },
      ],
    },
    {
      id: 'moc',
      naslov: 'Moć, vlast i autoritet',
      pokriva: ['PIG-09-002'],
      blokovi: [
        { p: '**Moć** je sposobnost utjecaja na ponašanje drugih i na ishod odluka. Može dolaziti iz položaja, novca, znanja, broja pristaša, nadzora nad informacijama ili prijetnje silom. Moć postoji i izvan države, primjerice u vršnjačkoj skupini.' },
        { p: '**Vlast** je moć vezana uz ovlast da se donose i provode obvezujuće odluke. U državi i lokalnoj zajednici ta je ovlast uređena pravilima. Zato vlast nije samo osoba, nego položaj s pravima, obvezama i granicama.' },
        { p: '**Autoritet** je priznato pravo ili ugled zbog kojeg drugi nekoga slušaju. Liječnica ima autoritet znanja o zdravlju, ali samim time nema političku vlast. Sudac ima ovlast zbog službe, a povjerenje u njega dodatno jača njegov autoritet.' },
        { tablica: { zaglavlje: ['Pojam', 'Na čemu počiva', 'Primjer'], redci: [
          ['moć', 'na bilo kojem sredstvu utjecaja', 'veliki poslodavac utječe na odluke u malom mjestu'],
          ['vlast', 'na ovlasti za obvezujuće odluke', 'gradsko vijeće donosi gradsku odluku'],
          ['autoritet', 'na priznanju onih koji slušaju', 'ekipa prihvaća savjet iskusne kapetanice'],
        ] } },
        { kljuc: ['Kako ih razlikovati', 'Pitaj redom: **Može li utjecati?** (moć) **Smije li po pravilima odlučiti za druge?** (vlast) **Priznaju li mu drugi da ga treba slušati?** (autoritet) Ista osoba može imati sve troje.'] },
        { primjer: {
          id: 'pr-moc', pokriva: ['PIG-09-002'],
          q: 'Ravnateljica škole donosi odluku iz svoje nadležnosti. Utjecajan učenik nagovori razred da ne dođe na priredbu. Profesora povijesti svi rado slušaju jer dobro argumentira. Gdje prepoznaješ vlast, moć i autoritet?',
          koraci: ['Ravnateljica ima ovlast po pravilima: to je oblik vlasti u ustanovi.', 'Učenik nema službenu ovlast, ali mijenja ponašanje drugih: ima moć.', 'Profesora slušaju jer priznaju njegovo znanje: ima autoritet.'],
          odgovor: 'Ravnateljica ima vlast, učenik moć utjecaja, a profesor autoritet. Vlast i autoritet također mogu donijeti moć.',
        } },
        { savjet: ['Opis i procjena', '„Skupina ima velik utjecaj” opis je koji se može provjeravati. „Taj je utjecaj štetan” procjena je i za nju navedi razloge.'] },
        { provjera: { q: 'Influencer potakne tisuće ljudi da bojkotiraju proizvod. Što time najjasnije pokazuje?', o: ['državnu vlast', 'sudsku ovlast', 'tradicionalnu vlast', 'društvenu moć'], t: 3, exp: 'Utječe na ponašanje drugih, ali nema ovlast donositi obvezujuće odluke.' } },
      ],
    },
    {
      id: 'legitimnost',
      naslov: 'Legitimnost: zašto se vlast prihvaća',
      pokriva: ['PIG-09-002'],
      blokovi: [
        { p: '**Legitimnost** znači da ljudi pravo nekoga da vlada smatraju opravdanim. **Legalnost** znači da je nešto u skladu s važećim pravom. Ta se dva pojma često podudaraju, ali nisu isto: netko može poštovati propisani postupak, a svejedno gubiti povjerenje građana.' },
        { p: 'U demokraciji se legitimnost vezuje uz volju građana, slobodne izbore, poštovanje prava i mogućnost nadzora vlasti. Ustav Republike Hrvatske određuje da vlast proizlazi iz naroda i pripada narodu. Narod je ostvaruje izborom predstavnika i neposrednim odlučivanjem.' },
        { p: 'Njemački sociolog **Max Weber** razlikovao je tri čista tipa legitimne vlasti. Pitao je zašto ljudi vjeruju da trebaju slušati. Riječ je o modelima za analizu, a ne o ocjeni da je neka vlast dobra. U stvarnosti se tipovi često miješaju.' },
        { tablica: { naslov: 'Weberovi tipovi legitimne vlasti', zaglavlje: ['Tip', 'Zašto se sluša', 'Primjer'], redci: [
          ['tradicionalni', 'jer se tako oduvijek čini', 'nasljedni poglavar u zajednici koja poštuje običaj'],
          ['karizmatski', 'zbog vjere u izuzetne osobine vođe', 'vođa pokreta kojega sljedbenici smatraju iznimnim'],
          ['legalno-racionalni', 'zbog povjerenja u pravila i postupke', 'gradonačelnica izabrana po zakonu'],
        ] } },
        { p: 'Kod legalno-racionalne vlasti poslušnost se duguje **službi i pravilima**, a ne osobi. Kad gradonačelniku istekne mandat, njegove ovlasti prelaze na nasljednika. Karizmatska vlast jako ovisi o osobi, pa je njezino nasljeđivanje osjetljivo.' },
        { primjer: {
          id: 'pr-weber', pokriva: ['PIG-09-002'],
          q: 'Stanovnici izmišljenog otoka godinama slijede Maru jer vjeruju da ona ima iznimnu sposobnost vođenja. Ne drži nikakvu službu. Koji je to Weberov tip i što bi ga promijenilo?',
          koraci: ['Pronađi razlog poslušnosti: vjera u Marine osobine.', 'Isključi druge razloge: nema nasljednog običaja ni službe uređene pravilima.', 'Imenuj tip: karizmatska vlast.', 'Promjena: da zajednica usvoji pravila i vođu bira za službu, jačala bi legalno-racionalna osnova.'],
          odgovor: 'Karizmatski tip. Uvođenjem službe, pravila i izbora vlast bi se sve više temeljila na legalno-racionalnoj legitimnosti.',
        } },
        { greske: ['„Legitimno i legalno isto znače.” Legalnost se odnosi na propise, a legitimnost na opravdanost i prihvaćanje vlasti.', '„Karizmatski vođa uvijek je dobar vođa.” Weberov tip opisuje izvor vjere sljedbenika, a ne moralnu vrijednost vođe.'] },
        { provjera: { q: 'Službenik traži dokument jer to propisuje postupak, a građani ga zato predaju. Koji Weberov tip to najbolje opisuje?', o: ['tradicionalni', 'legalno-racionalni', 'karizmatski', 'nijedan od triju'], t: 1, exp: 'Poslušnost se temelji na pravilima i ovlasti službe, a ne na običaju ni na osobinama vođe.' } },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Ustav Republike Hrvatske, članak 1. (NN 56/90, 135/97, 8/98, 113/00, 124/00, 28/01, 41/01, 55/01, 76/10, 85/10, 5/14). Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  vjezbe: [
    { id: 'vj-javno', vrsta: 'razvrstaj', naslov: 'Javno ili privatno', q: 'Prepoznaj koje su situacije pitanje politike, a koje privatna stvar.', pokriva: ['PIG-09-001'],
      skupine: ['Političko pitanje', 'Privatna stvar'], stavke: [
        ['Grad raspravlja o rasporedu novca za vrtiće.', 0, 'Odlučuje se o javnom novcu i usluzi koja se tiče mnogih.'],
        ['Iva bira boju zidova u svojoj sobi.', 1, 'Odluka se tiče nje i ukućana, a ne uređenja zajednice.'],
        ['Mjesto odlučuje hoće li središnju ulicu zatvoriti za automobile.', 0, 'Uređuje se zajednički prostor, a interesi stanara i vozača razlikuju se.'],
        ['Luka odlučuje hoće li trenirati utorkom ili četvrtkom.', 1, 'Riječ je o njegovu osobnom rasporedu slobodnog vremena.'],
      ] },
    { id: 'vj-postupak', vrsta: 'poredaj', naslov: 'Od problema do provjere', q: 'Poredaj korake racionalnog rješavanja javnog problema: poplavljen pothodnik kod škole.', pokriva: ['PIG-09-001'],
      niz: ['Utvrditi da pothodnik poplavljuje i koga to pogađa', 'Odrediti cilj: siguran i suh prolaz', 'Usporediti moguća rješenja i njihove troškove', 'Donijeti i obrazložiti odluku nadležnog tijela', 'Provesti radove i provjeriti je li problem riješen'],
      exp: 'Politika je racionalna kad polazi od problema, postavlja cilj, uspoređuje mogućnosti, obrazlaže odluku i provjerava učinak. U stvarnosti se na ranije korake može i vraćati.' },
    { id: 'vj-pojmovi', vrsta: 'razvrstaj', naslov: 'Moć, vlast ili autoritet', q: 'Svakom primjeru pridruži obilježje koje je u njemu najizraženije.', pokriva: ['PIG-09-002'],
      skupine: ['Moć', 'Vlast', 'Autoritet'], stavke: [
        ['Tvrtka prijetnjom odlaska utječe na planove maloga mjesta.', 0, 'Tvrtka utječe na odluke, ali sama nema ovlast donijeti ih.'],
        ['Općinsko vijeće usvaja odluku koja vrijedi na području općine.', 1, 'Tijelo po pravilima donosi odluku koja obvezuje druge.'],
        ['Susjedi rado slušaju umirovljenu inženjerku kad procjenjuje zid.', 2, 'Slušaju je jer priznaju njezino znanje i iskustvo.'],
        ['Skupina vršnjaka ismijavanjem tjera druge da šute.', 0, 'Utječu na ponašanje pritiskom, bez ikakve ovlasti i priznanja.'],
      ] },
    { id: 'vj-weber', vrsta: 'razvrstaj', naslov: 'Tri izvora legitimnosti', q: 'Razvrstaj razloge poslušnosti po Weberovim tipovima.', pokriva: ['PIG-09-002'],
      skupine: ['Tradicionalna', 'Karizmatska', 'Legalno-racionalna'], stavke: [
        ['„Njegova obitelj vodi selo već naraštajima, tako i treba.”', 0, 'Opravdanje je naslijeđeni običaj.'],
        ['„Ona je izuzetna, samo nas ona može povesti.”', 1, 'Opravdanje je vjera u osobne osobine vođe.'],
        ['„Izabran je po pravilima i ima ovlasti te službe.”', 2, 'Opravdanje su postupak i pravila vezana uz službu.'],
      ] },
    { id: 'vj-opis', vrsta: 'otvoreni', naslov: 'Analiziraj školski slučaj', q: 'Vijeće učenika želi dulji veliki odmor. Dio nastavnika upozorava da bi nastava završavala kasnije. Objasni zašto je to primjer politike kao racionalnog uređenja zajednice i opiši barem dva obilježja politike.', pokriva: ['PIG-09-001', 'PIG-09-002'],
      kriteriji: ['Navodi da se uređuje zajedničko pravilo koje pogađa mnoge.', 'Objašnjava racionalnost razlozima, usporedbom mogućnosti ili posljedica.', 'Opisuje jedno obilježje, npr. različite interese ili političko djelovanje.', 'Opisuje drugo obilježje, npr. tko ima ovlast odlučiti ili tko ima utjecaj.'],
      ogledni: 'Duljina odmora zajedničko je pravilo škole. Racionalno je usporediti korist od odmora s kasnijim završetkom nastave i tražiti rješenje. Vijeće učenika **politički djeluje** jer pokušava utjecati na odluku. Učenici i nastavnici imaju **različite interese**. Vijeće ima utjecaj, ali odluku donosi onaj tko za nju ima ovlast.' },
  ],

  kviz: [
    { q: 'Od koje grčke riječi dolazi riječ politika?', o: ['polis', 'demos', 'kratos', 'nomos'], t: 0, pokriva: ['PIG-09-001'], exp: 'Polis je grad-država, a politika se izvorno odnosila na njegove poslove.' },
    { q: 'Koja tvrdnja najbolje određuje politiku?', o: ['natjecanje poznatih osoba za pozornost medija', 'uređivanje javnih stvari odlukama i pravilima', 'upravljanje vlastitim džeparcem i vremenom', 'prodaja proizvoda uz pomoć dobrog oglasa'], t: 1, pokriva: ['PIG-09-001'], exp: 'Politika se bavi uređenjem zajedničkog života. Medijska pozornost može biti njezin dio, ali je ne određuje.' },
    { q: 'Što pokazuje da se o javnom problemu odlučuje racionalno?', o: ['Predlagatelj govori vrlo uvjerljivo.', 'Odluka je donesena u nekoliko minuta.', 'Uspoređene su mogućnosti i posljedice.', 'Nitko nije iznio drukčije mišljenje.'], t: 2, pokriva: ['PIG-09-001'], exp: 'Racionalnost traži razloge i procjenu posljedica. Brzina, rječitost i tišina to ne jamče.' },
    { q: 'Što su javni odnosi u smislu o kojem učiš u ovom poglavlju?', o: ['reklame koje tvrtka prikazuje kupcima', 'razgovori unutar jedne obitelji', 'objave poznatih osoba o privatnom životu', 'odnosi koji se tiču cijele zajednice'], t: 3, pokriva: ['PIG-09-001'], exp: 'Ovdje su to odnosi među ljudima, skupinama i ustanovama vezani uz javne stvari.' },
    { q: 'Koje je obilježje političke zajednice?', o: ['zajednička pravila i ustanove odlučivanja', 'jednako mišljenje svih njezinih članova', 'isto zanimanje većine njezinih članova', 'osobno poznanstvo među svim članovima'], t: 0, pokriva: ['PIG-09-002'], exp: 'Pravila i ustanove povezuju članove i kad se ne poznaju i ne slažu.' },
    { q: 'Tko sve može politički djelovati?', o: ['samo članovi političkih stranaka', 'građani, skupine i dužnosnici', 'samo izabrani predstavnici', 'samo osobe zaposlene u upravi'], t: 1, pokriva: ['PIG-09-002'], exp: 'Političko djelovanje svako je nastojanje da se utječe na javne odluke.' },
    { q: 'Koja je razlika između moći i vlasti?', o: ['Moć postoji samo u državi, a vlast svugdje.', 'Moć je uvijek nezakonita, a vlast uvijek pravedna.', 'Vlast uključuje ovlast za obvezujuće odluke.', 'Vlast se temelji samo na znanju pojedinca.'], t: 2, pokriva: ['PIG-09-002'], exp: 'Moć je širi pojam utjecaja. Vlast je vezana uz ovlast da se odlučuje za druge.' },
    { q: 'Tko ima autoritet, ali ne nužno i političku vlast?', o: ['zastupnik koji glasa o zakonu', 'vijeće koje usvaja gradski proračun', 'ministrica koja potpisuje pravilnik', 'znanstvenik kojemu ljudi vjeruju'], t: 3, pokriva: ['PIG-09-002'], exp: 'Znanstvenik ima autoritet znanja, ali time ne dobiva ovlast donositi obvezujuće javne odluke.' },
    { q: 'Što znači da je vlast legitimna?', o: ['Njezino se pravo vladanja smatra opravdanim.', 'Raspolaže najjačom silom na nekom području.', 'Sve njezine odluke nailaze na odobravanje.', 'Na položaju je dulje od prethodne vlasti.'], t: 0, pokriva: ['PIG-09-002'], exp: 'Legitimnost je opravdanost i prihvaćenost prava na vladanje, a ne sila ni jednoglasje.' },
    { q: 'Koji je Weberov tip vlasti utemeljen na običaju i naslijeđu?', o: ['karizmatski', 'tradicionalni', 'legalno-racionalni', 'demokratski'], t: 1, pokriva: ['PIG-09-002'], exp: 'Tradicionalna vlast opravdava se time što se tako oduvijek činilo. Demokratski nije jedan od triju tipova.' },
    { q: 'Sljedbenici prate vođu jer vjeruju da je iznimna osoba. Koji je to tip?', o: ['tradicionalni', 'legalno-racionalni', 'karizmatski', 'birokratski'], t: 2, pokriva: ['PIG-09-002'], exp: 'Karizmatska vlast počiva na vjeri u izuzetne osobine vođe.' },
    { q: 'Na čemu počiva legalno-racionalna vlast?', o: ['na osobnoj privlačnosti i daru govora', 'na starim običajima i obiteljskom podrijetlu', 'na strahu od kazne i uporabi gole sile', 'na pravilima i ovlastima vezanima uz službu'], t: 3, pokriva: ['PIG-09-002'], exp: 'Sluša se službu uređenu pravilima. Ovlasti ne pripadaju osobi trajno.' },
  ],

  kartice: [
    ['politika', 'djelatnost uređivanja zajedničkog života i javnih odnosa'],
    ['racionalno djelovanje', 'djelovanje s ciljem, razlozima i procjenom posljedica'],
    ['javna stvar', 'pitanje koje se tiče mnogih i traži zajedničko pravilo'],
    ['politička zajednica', 'ljudi povezani zajedničkim pravilima i ustanovama odlučivanja'],
    ['političko djelovanje', 'nastojanje da se utječe na javne odluke'],
    ['moć', 'sposobnost utjecaja na ponašanje drugih i ishod odluka'],
    ['vlast', 'ovlast za donošenje i provedbu obvezujućih odluka'],
    ['autoritet', 'priznato pravo ili ugled zbog kojeg drugi nekoga slušaju'],
    ['legitimnost', 'opravdanost i prihvaćenost prava na vladanje'],
    ['legalnost', 'usklađenost s važećim pravom'],
    ['tradicionalna vlast', 'legitimnost iz običaja i naslijeđa'],
    ['karizmatska vlast', 'legitimnost iz vjere u izuzetne osobine vođe'],
    ['legalno-racionalna vlast', 'legitimnost iz pravila, postupaka i ovlasti službe'],
  ],

  sazetak: [
    ['Politika', 'Racionalno uređivanje zajednice i javnih odnosa: problem → cilj → mogućnosti → obrazložena odluka → provjera.'],
    ['Obilježja politike', 'Javne stvari, različiti interesi, djelovanje, moć i vlast, dogovor i sukob, odluke s posljedicama.'],
    ['Politička zajednica', 'Članovi, zajednički interesi, pravila, ustanove vlasti i sudjelovanje.'],
    ['Moć, vlast, autoritet', '**Moć** utječe. **Vlast** po pravilima obvezuje. **Autoritet** se priznaje.'],
    ['Legitimnost', 'Opravdanost prava na vladanje. Nije isto što i legalnost.'],
    ['Weber', '**Tradicionalna** (običaj), **karizmatska** (osobine vođe), **legalno-racionalna** (pravila). Tipovi se u praksi miješaju.'],
  ],

  ciljevi: [
    ['Prepoznajem politiku kao racionalnu djelatnost uređenja zajednice i javnih odnosa.', ['PIG-09-001']],
    ['Opisujem obilježja politike i političke zajednice te političko djelovanje.', ['PIG-09-002']],
    ['Razlikujem moć, vlast i autoritet na primjerima.', ['PIG-09-002']],
    ['Objašnjavam legitimnost i Weberova tri tipa legitimne vlasti.', ['PIG-09-002']],
  ],

  provjera: { datum: '2026-12-26', izvori: [['Ustav Republike Hrvatske (zakon.hr)', 'https://www.zakon.hr/z/94/Ustav-Republike-Hrvatske']] },
}

export default poglavlje
