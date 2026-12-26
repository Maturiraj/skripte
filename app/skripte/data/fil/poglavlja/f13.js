// F13 · Dužnost i autonomija. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski; zamišljeni likovi i tekstovi tako su označeni.
const IS = '3.2.1'
const DU = '3/duznost'
const SA = '3/savjest'
const MA = '3/maksima'
const IM = '3/hipoteticki-i-kategoricki-imperativ'
const AU = '3/autonomija'
const AH = '3/autonomne-i-heteronomne-etike'
const DE = '3/deontoloska-etika'
const KA = '3/kant'
const RU = '3/rousseau-o-moralu'

const poglavlje = {
  broj: 13,
  oznaka: 'F13',
  naslov: 'Dužnost i autonomija',
  uvod: 'Je li čin dobar zbog onoga što donosi ili zbog razloga iz kojega ga činiš? U ovom poglavlju tumačiš etiku dužnosti Immanuela Kanta i Rousseauovo shvaćanje savjesti i moralne slobode te razlikuješ moral koji si sam zadaješ od onoga koji ti dolazi izvana.',
  trajanje: '110 min',

  dijagnostika: [
    { q: 'Kada prema Kantu čin ima pravu moralnu vrijednost?', o: ['kada se čini iz dužnosti, to jest iz poštovanja prema moralnom zakonu', 'kada donese najviše ugode i najmanje boli svima kojih se on tiče u životu', 'kada proizlazi iz spontane naklonosti i topline prema drugome', 'kada je u skladu s običajima zajednice u kojoj se čovjek nalazi'], t: 0, exp: 'Kant razlikuje čin koji je samo u skladu s dužnošću od čina učinjenoga iz dužnosti. Tek ovaj drugi ima moralnu vrijednost.', lekcija: 'duznost' },
    { q: 'Što je maksima?', o: ['opći moralni zakon koji vrijedi samo za državne službenike', 'subjektivno načelo po kojem netko zapravo odlučuje djelovati', 'posljedica koju neki čin proizvede u životu drugih ljudi oko nas', 'kazna koja slijedi ako se neka obveza ne ispuni'], t: 1, exp: 'Maksima je osobno pravilo djelovanja, primjerice: „Kad mi zatreba novac, obećat ću vratiti iako znam da neću.”', lekcija: 'imperativi' },
    { q: 'Koja je rečenica primjer hipotetičkog imperativa?', o: ['Ne smiješ lagati, ma što time dobio ili izgubio.', 'Poštuj svaku osobu kao biće koje ima dostojanstvo.', 'Ako želiš položiti ispit, redovito uči.', 'Djeluj tako da tvoje pravilo može vrijediti za sve.'], t: 2, exp: 'Hipotetički imperativ vrijedi pod uvjetom da želiš neki cilj. Bez te želje nalog te ne obvezuje.', lekcija: 'imperativi' },
    { q: 'Što znači autonomija volje u Kantovoj etici?', o: ['pravo da se čini sve što se u nekom trenutku poželi', 'sposobnost da se živi bez ikakvih obveza prema drugima', 'spremnost da se bez pitanja slijedi ugledan autoritet', 'sposobnost uma da sam sebi daje zakon koji vrijedi za sve'], t: 3, exp: 'Grčki autos znači sam, a nomos zakon. Autonomija nije samovolja, nego samozakonodavstvo umnog bića.', lekcija: 'autonomija' },
    { q: 'Koju ulogu Rousseau pripisuje savjesti?', o: ['unutarnjeg vodiča koji čovjeka potiče da ljubi dobro', 'skupa propisa koje je čovjek naučio napamet još u školi', 'računala koje zbraja buduće koristi i štete od čina', 'straha od javne sramote koji čovjeka drži u redu'], t: 0, exp: 'U djelu Emil savjest je prikazana kao urođeno unutarnje načelo pravednosti i vrline.', lekcija: 'rousseau' },
  ],

  lekcije: [
    {
      id: 'duznost',
      naslov: 'Dužnost, dobra volja i deontologija',
      pokriva: [DU, DE, KA, IS, SA],
      blokovi: [
        { p: '**Immanuel Kant** (1724. – 1804.), njemački prosvjetiteljski filozof, svoju je etiku izložio ponajprije u djelima *Utemeljenje metafizike ćudoređa* (1785.) i *Kritika praktičkog uma* (1788.). Pita što čovjeka obvezuje bezuvjetno, a ne samo kad mu to odgovara.' },
        { p: 'Kant polazi od **dobre volje**. Pamet, hrabrost, bogatstvo pa i sreća mogu se zlorabiti: hladnokrvan i domišljat prevarant opasniji je od nespretnoga. Dobra volja jedina je dobra bez ograničenja. Njezina vrijednost ne ovisi o tome uspije li ono što je naumila.' },
        { p: '**Dužnost** je nužnost da nešto učiniš iz poštovanja prema moralnom zakonu. Čovjek nije samo umno biće: ima želje i sklonosti koje ga mogu vući drugamo. Zato mu se moralni zakon javlja kao obveza, kao „trebaš”.' },
        { tablica: { naslov: 'Tri vrste postupanja: zamišljeni trgovac', zaglavlje: ['Kako postupa', 'Zašto', 'Kantova procjena'], redci: [
          ['vara neiskusnog kupca', 'da više zaradi', 'protivno dužnosti'],
          ['naplaćuje pošteno', 'jer bi ga prijevara mogla stajati ugleda', 'u skladu s dužnošću, ali iz koristi'],
          ['naplaćuje pošteno', 'jer zna da kupca ne smije prevariti', 'iz dužnosti: ima moralnu vrijednost'],
        ] } },
        { p: 'Izvana druga dva čina izgledaju jednako. Razlikuje ih **motiv**. Kant ne tvrdi da su sklonosti zle ni da moraš pomagati preko volje. Tvrdi da se moralna vrijednost čina ne temelji na njima: ako netko pomaže samo dok mu je ugodno, pomoć prestaje kad nestane ugode.' },
        { p: '**Deontološka etika** (grčki deon: ono što treba) naziv je za etike dužnosti. Ispravnost čina ne svodi se na dobrotu posljedica: postoje obveze i zabrane koje vrijede i onda kad bi njihovo kršenje donijelo korist. Time se razlikuje od **konzekvencijalizma**, koji čin prosuđuje po posljedicama, i od **etike vrline**, koja polazi od pitanja kakav čovjek trebaš biti. Kantova je etika najpoznatiji primjer deontologije.' },
        { p: 'S dužnošću je povezana **savjest**: unutarnja svijest kojom prosuđuješ vlastite čine i namjere s obzirom na to što si dužan. Kant je slikovito opisuje kao unutarnji sud pred kojim se čovjek sam optužuje ili opravdava. Savjest nije isto što i neugoda zbog mogućeg otkrivanja: može te opominjati i kad nitko nikada neće doznati.' },
        { savjet: ['Kako tumačiti misaoni sustav', 'Ne nabrajaj samo pojmove. Reci **na koje pitanje** sustav odgovara, **što mu je mjerilo** dobra čina i **kako bi ga primijenio** na zadani slučaj. Za deontologiju: mjerilo je dužnost, a ne zbroj koristi.'] },
        { primjer: {
          id: 'pr-duznost', pokriva: [DU, DE, KA, IS, SA],
          q: 'Zamišljena učenica Dora nađe novčanik i vrati ga. Kaže: „Nitko me nije vidio, ali nisam ga smjela zadržati.” Kako bi njezin čin protumačio deontolog Kantova smjera?',
          koraci: ['Utvrdi motiv: Dora ne očekuje nagradu niti se boji kazne, jer nitko ne zna za nalaz.', 'Prepoznaj dužnost: tuđu stvar ne treba prisvojiti, bez obzira na vlastitu korist.', 'Poveži sa savješću: Dora sama prosuđuje svoju namjeru pred onim što smatra obveznim.'],
          odgovor: 'Ako je to doista njezin razlog, Dora je postupila iz dužnosti. Čin ima moralnu vrijednost zbog načela koje ga vodi, a ne zato što je vlasnik možda bio osobito sretan.',
        } },
        { provjera: { q: 'Zamišljeni Luka daruje novac udruzi samo zato da ga pohvale u novinama. Kako bi ga procijenio Kant?', o: ['Čin je moralno vrijedan jer udruga od darovanog novca ima korist.', 'Čin je u skladu s dužnošću, ali nije učinjen iz dužnosti.', 'Čin je protivan dužnosti jer se novac nikad ne smije darovati.', 'Čin se ne može opisati jer motivi ne igraju nikakvu ulogu.'], t: 1, exp: 'Pomaganje je u skladu s dužnošću, no Lukin je razlog vlastita slava. Zato tom činu nedostaje prava moralna vrijednost.' } },
      ],
    },
    {
      id: 'imperativi',
      naslov: 'Maksima i kategorički imperativ',
      pokriva: [MA, IM, KA, DE, IS, DU],
      blokovi: [
        { p: '**Maksima** je subjektivno načelo djelovanja: pravilo po kojem ti stvarno postupaš. Ima oblik „u takvim okolnostima učinit ću to radi toga”. **Moralni zakon** objektivno je načelo, ono koje bi vrijedilo za svako umno biće. Etičko je pitanje može li tvoja maksima proći kao takav zakon.' },
        { p: '**Imperativ** je nalog uma izražen riječju „treba”. **Hipotetički imperativ** nalaže sredstvo za cilj koji želiš: „Ako želiš biti u formi, vježbaj.” Odustaneš li od cilja, nalog otpada. **Kategorički imperativ** nalaže bezuvjetno: „Ne obećavaj lažno.” Moralne su obveze po Kantu kategoričke.' },
        { p: 'Gramatički oblik nije dovoljan. „Uči!” zvuči bezuvjetno, a može prešutno značiti „ako želiš proći”. Pitaj se ovisi li obveza o nekoj tvojoj želji.' },
        { kljuc: ['Dvije glavne formulacije', '**Formula općeg zakona** (parafraza): djeluj samo po onoj maksimi za koju možeš htjeti da postane opći zakon. **Formula čovječnosti** (parafraza): čovječnost u sebi i drugome uvijek uzimaj i kao svrhu, a nikada samo kao sredstvo.'] },
        { p: 'Prvu formulaciju provjeravaš u koracima. Najprije iskreno izrekni maksimu. Zatim zamisli svijet u kojem po njoj postupaju svi. Napokon pitaj: može li takav svijet uopće postojati i mogu li ga razumno htjeti? Kod lažnog obećanja, da svi obećavaju bez namjere da održe riječ, nitko obećanjima ne bi vjerovao. Maksima potkopava upravo ono na što računa.' },
        { p: 'Druga formulacija ne zabranjuje da se ljudima služiš kao sredstvom: vozač autobusa sredstvo je da stigneš u školu. Zabranjeno je postupati s osobom **samo** kao sa sredstvom, primjerice prijevarom ili prisilom, kao da ne može sama odlučivati. Osobe imaju **dostojanstvo**, a ne cijenu.' },
        { p: 'Kant formulacije smatra izrazima istoga temeljnog načela. To nije isto što i pravilo „Ne čini drugome što ne želiš da drugi čini tebi”: ono polazi od onoga što netko želi, a Kant od onoga što se može umno htjeti kao zakon.' },
        { primjer: {
          id: 'pr-imperativ', pokriva: [MA, IM, KA, DU, IS],
          q: 'Zamišljeni učenik Filip kani prepisati zadaću jer mu je ponestalo vremena. Ispitaj njegovu odluku kategoričkim imperativom.',
          koraci: ['Izreci maksimu: „Kad nemam vremena, tuđi ću rad predati kao svoj da dobijem ocjenu.”', 'Poopći je: svatko u stisci predaje tuđi rad kao svoj. Zadaća tada više ne bi pokazivala ničije znanje pa ni prevara ne bi postizala svrhu.', 'Provjeri formulu čovječnosti: Filip nastavnika dovodi u zabludu i računa na to da ovaj ne zna što ocjenjuje.'],
          odgovor: 'Maksima ne prolazi provjeru, pa je dužnost ne prepisati. To vrijedi i ako Filipa nitko ne bi otkrio, jer prosudba ne ovisi o ishodu.',
        } },
        { greske: ['„Kategorički imperativ pita bi li posljedice bile neugodne kad bi svi tako postupali.” Ne broji se ugoda ni šteta, nego može li se maksima bez proturječja htjeti kao zakon.', '„Kant zabranjuje svako korištenje drugih ljudi.” Zabranjuje da ih se koristi samo kao sredstvo.'] },
        { provjera: { q: 'Što razlikuje kategorički imperativ od hipotetičkoga?', o: ['Kategorički se odnosi na budućnost, a hipotetički na prošlost.', 'Kategorički vrijedi za pojedinca, a hipotetički za cijelo društvo.', 'Kategorički obvezuje bez obzira na to koje ciljeve netko želi.', 'Kategorički je tek prijedlog, a hipotetički je strog i obvezan.'], t: 2, exp: 'Hipotetički nalog ovisi o željenom cilju; kategorički ne ovisi ni o kakvoj želji.' } },
      ],
    },
    {
      id: 'autonomija',
      naslov: 'Autonomija i heteronomija',
      pokriva: [AU, AH, KA, IS, DE],
      blokovi: [
        { p: '**Autonomija** znači samozakonodavstvo. Za Kanta je volja autonomna kad se određuje zakonom koji potječe iz njezina vlastitog uma. Ti si tada ujedno onaj koji zakonu podliježe i onaj koji ga postavlja. **Heteronomija** (grčki heteros: drugi) nastaje kad volji zakon daje nešto drugo: želja, korist, nagrada, kazna ili tuđi nalog koji prihvaćaš samo zato što je izdan.' },
        { p: 'Autonomija nije „radim što hoću”. Tko slijepo slijedi svaki poriv, pušta da njime upravlja ono što nije sam umno odabrao. Autonomna volja može se ograničiti, primjerice održati neugodno obećanje. Zakon koji si daje nije privatan: mora moći vrijediti za sva umna bića.' },
        { p: 'Na autonomiji Kant temelji dostojanstvo osobe. Zamišlja i **carstvo svrha**: zajednicu umnih bića u kojoj je svatko član koji sudjeluje u zakonodavstvu i nitko nije puko sredstvo.' },
        { tablica: { naslov: 'Autonomne i heteronomne etike', zaglavlje: ['Obilježje', 'Autonomna etika', 'Heteronomna etika'], redci: [
          ['izvor obveze', 'vlastiti um ili savjest moralnog subjekta', 'nešto izvan moralnog zakonodavstva subjekta'],
          ['tipičan razlog', '„Uviđam da sam to dužan.”', '„Tako je naređeno” ili „Tako ću dobiti što želim.”'],
          ['primjeri', 'Kantova etika samozakonodavstva', 'moral utemeljen samo na autoritetu, božanskoj zapovijedi, običaju ili kazni'],
        ] } },
        { p: 'Za Kanta heteronomne nisu samo etike poslušnosti. Heteronomnom smatra i etiku koja moral izvodi iz težnje za srećom ili ugodom, jer tada nalog ovisi o sklonosti i ostaje hipotetičan.' },
        { p: 'Isti sadržaj može se prihvatiti na dva načina. Netko ne krade jer se boji zatvora, a netko drugi jer uviđa da je krađa nepravedna. Autonomija zato ne traži da odbaciš sve što su te naučili, nego da to sam provjeriš i usvojiš iz razloga koje možeš opravdati.' },
        { primjer: {
          id: 'pr-autonomija', pokriva: [AU, AH, KA, IS],
          q: 'Troje zamišljenih prijatelja ne širi glasinu. Ana: „Trener je to zabranio.” Boris: „Mogli bi me otkriti.” Cvita: „Ne mogu htjeti da svatko širi neprovjerene optužbe.” Tko razmišlja autonomno?',
          koraci: ['Kod Ane je razlog sama zabrana koju je izrekao netko drugi.', 'Kod Borisa je razlog strah od posljedica za njega.', 'Kod Cvite razlog je načelo koje sama provjerava i koje bi trebalo vrijediti za sve.'],
          odgovor: 'Cvitin razlog odgovara Kantovoj autonomiji. Anin i Borisov su heteronomni, premda se njihovo ponašanje izvana ne razlikuje od Cvitina.',
        } },
        { provjera: { q: 'Koji razlog najjasnije pokazuje heteronomiju?', o: ['Govorim istinu jer uviđam da laž ne može biti opće pravilo.', 'Pomažem jer sam promislio i prihvaćam to kao svoju obvezu.', 'Držim riječ jer drugu osobu ne želim rabiti samo kao sredstvo.', 'Ne varam jer bi me roditelji tada kaznili oduzimanjem mobitela.'], t: 3, exp: 'Obveza ovdje ovisi o tuđoj kazni. Nestane li prijetnje, nestaje i razlog.' } },
      ],
    },
    {
      id: 'rousseau',
      naslov: 'Rousseau: savjest i moralna sloboda',
      pokriva: [RU, SA, AU, AH, IS],
      blokovi: [
        { p: '**Jean-Jacques Rousseau** (1712. – 1778.), filozof rođen u Ženevi, smatra da je čovjek po prirodi dobar, a da ga kvare određeni društveni odnosi: uspoređivanje, taština i nejednakost. „Po prirodi dobar” ne znači da je prvobitni čovjek već kreposna osoba, nego da u njemu nema urođene zloće.' },
        { p: 'U *Raspravi o nejednakosti* razlikuje dvije vrste ljubavi prema sebi. **Ljubav prema sebi** (amour de soi) prirodna je briga za vlastito održanje. **Samoljublje** ili sebičnost (amour-propre) rađa se u društvu iz uspoređivanja: želim biti cijenjeniji od drugih. Uz brigu za sebe čovjek po prirodi ima i **samilost**, nelagodu pred tuđom patnjom.' },
        { p: 'U djelu o odgoju *Emil* (1762.), u dijelu poznatom kao ispovijest savojskoga vikara, **savjest** se opisuje kao urođeno načelo pravednosti i vrline i kao nepogrešiv unutarnji glas. Um nas uči spoznati dobro, a savjest nas potiče da ga volimo (parafraza). Taj glas mogu nadglasati predrasude, strasti i buka društva, pa odgoj treba sačuvati sposobnost da ga čuješ.' },
        { p: 'U *Društvenom ugovoru* (1762.) Rousseau govori o **moralnoj slobodi**. Tko slijedi samo požudu, rob je; slobodan je onaj tko se pokorava zakonu koji je sam sebi propisao (parafraza). U političkom smislu riječ je o zakonu u čijem donošenju građani sudjeluju kao dio zajednice. Sam društveni ugovor obrađuje se u poglavlju o državi.' },
        { p: 'Mnogi tumači ističu da je ta misao utjecala na Kantov pojam autonomije, a poznato je i da je Kant Rousseaua vrlo cijenio. Ipak postoji važna razlika: Rousseau velik naglasak stavlja na savjest kao **osjećaj**, dok Kant obvezu utemeljuje u **umu**.' },
        { tablica: { naslov: 'Rousseau i Kant', zaglavlje: ['Pitanje', 'Rousseau', 'Kant'], redci: [
          ['Što me upućuje na dobro?', 'savjest kao unutarnji osjećaj, uz pomoć uma', 'praktični um i moralni zakon'],
          ['Uloga osjećaja', 'samilost i savjest pozitivan su oslonac morala', 'sklonosti nisu temelj moralne vrijednosti'],
          ['Sloboda', 'poslušnost zakonu koji si sami propisujemo', 'autonomija umne volje'],
        ] } },
        { primjer: {
          id: 'pr-rousseau', pokriva: [RU, SA, AH, IS],
          q: 'Zamišljeni Ivo smije se s društvom kolegi koji je pogriješio, iako mu je pritom neugodno. Kako bi to protumačio Rousseau?',
          koraci: ['Prepoznaj samilost: neugoda pokazuje da Iva dira tuđa poniženost.', 'Prepoznaj društveni pritisak: želja da u očima drugih bude cijenjen izraz je samoljublja nastalog uspoređivanjem.', 'Odredi ulogu savjesti: unutarnji glas upućuje ga da stane uz kolegu, a mišljenje skupine taj glas nadglasava.'],
          odgovor: 'Ivo ne pokazuje da je po prirodi zao. Vodi ga tuđe mišljenje umjesto vlastite savjesti; moralno bi slobodan bio kad bi slijedio načelo koje sam priznaje ispravnim.',
        } },
        { provjera: { q: 'Što Rousseau smatra važnim izvorom moralnog kvarenja čovjeka?', o: ['društveno uspoređivanje iz kojega rastu taština i želja za prednošću', 'prirodnu brigu za vlastito održanje koju ima baš svako živo biće na svijetu', 'samilost zbog koje se čovjek previše zauzima za tuđe patnje', 'savjest koja čovjeka neprestano navodi na međusobno suparništvo'], t: 0, exp: 'Prirodna ljubav prema sebi i samilost nisu problem. Kvari nas potreba da vrijedimo više od drugih.' } },
      ],
    },
    {
      id: 'vrednovanje',
      naslov: 'Primjena i prigovori etici dužnosti',
      pokriva: [DE, KA, DU, MA, IM, SA, IS, AU],
      blokovi: [
        { p: 'Snaga je Kantove etike u tome što jednako obvezuje sve i štiti osobu od toga da bude žrtvovana tuđoj koristi. Ne dopušta iznimku koju priznaješ samo sebi. No dobro tumačenje vidi i teškoće.' },
        { tablica: { naslov: 'Prigovori i mogući odgovori', zaglavlje: ['Prigovor', 'U čemu je teškoća', 'Mogući odgovor'], redci: [
          ['krutost', 'Zabrana laži vrijedila bi i kad bi laž spasila život; Kant je u jednom spisu doista branio tako strogo stajalište.', 'Neki tumači smatraju da preciznije određena maksima dopušta drukčiji zaključak.'],
          ['sukob dužnosti', 'Obećanje i pomoć unesrećenome mogu tražiti različite postupke.', 'Treba utvrditi koji razlog u toj situaciji doista obvezuje.'],
          ['opis maksime', 'Isti se čin može opisati široko ili vrlo usko.', 'Maksima mora iskreno navesti razlog koji te vodi.'],
          ['mjesto osjećaja', 'Čini se hladnim cijeniti dužnost više od topline.', 'Osjećaji su poželjni, ali obveza ne smije ovisiti samo o njima.'],
        ] } },
        { p: 'Savjest također traži promišljanje. Snažan osjećaj sigurnosti sam po sebi ne pokazuje da je sud ispravan: netko može iskreno nositi predrasude svoje okoline. Kantovac zato provjerava maksimu, a Rousseauov pristup pita govori li to savjest ili samo taština i mnijenje drugih.' },
        { savjet: ['Kako zauzeti stav', 'Navedi tezu, razlog i **najjači prigovor** na svoj stav. „Kant je prestrog” nije argument dok ne pokažeš na kojem slučaju pravilo vodi neprihvatljivom zaključku i zašto ga tako ocjenjuješ.'] },
        { primjer: {
          id: 'pr-sukob', pokriva: [DE, DU, MA, IM, SA],
          q: 'Zamišljena Nika obećala je doći na probu, no putem vidi starijeg čovjeka koji je pao i treba pomoć. Krši li pomaganjem dužnost?',
          koraci: ['Utvrdi obveze: održati obećanje i pomoći čovjeku u nevolji.', 'Ispitaj maksimu: „Obećanje ću odgoditi kad netko hitno treba pomoć koju mogu pružiti” može se htjeti kao opće pravilo.', 'Razlikuj to od maksime: „Prekršit ću obećanje čim mi se ponudi nešto ugodnije.”'],
          odgovor: 'Obrazložen je stav da Nika treba pomoći i obavijestiti ostale. Time ne pravi iznimku radi vlastite koristi. To je primjena Kantovih načela, a ne njegov vlastiti primjer.',
        } },
        { provjera: { q: 'Koji bi primjer najizravnije izrazio prigovor o krutosti Kantove etike?', o: ['Trgovac svima pošteno naplaćuje jer se jako boji da će zbog prijevare izgubiti kupce.', 'Zabranjeno je lagati čak i progonitelju koji traži skrivenog prijatelja.', 'Učenik uči redovito jer želi upisati željeni fakultet.', 'Susjed pomaže susjedu jer od njega očekuje protuuslugu.'], t: 1, exp: 'Prigovor cilja na to da bezuvjetno pravilo može voditi ishodu koji mnogima izgleda moralno neprihvatljiv.' } },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-imperativi', vrsta: 'razvrstaj', naslov: 'Uvjetno ili bezuvjetno?', pokriva: [IM, KA],
      q: 'Svaki nalog razvrstaj prema tome kako obvezuje u zamišljenoj situaciji.',
      skupine: ['hipotetički imperativ', 'kategorički imperativ'],
      stavke: [
        ['Ako želiš da ti vjeruju, govori istinu.', 0, 'Istinoljubivost se ovdje nalaže samo kao sredstvo za povjerenje.'],
        ['Govori istinu, čak i kad ti to nimalo ne koristi.', 1, 'Obveza ne ovisi ni o kakvu željenom cilju.'],
        ['Štedi, pa ćeš si ljeti priuštiti putovanje.', 0, 'Nalog vrijedi samo za onoga tko želi putovati.'],
        ['Nikoga ne obmanjuj kako bi ga iskoristio.', 1, 'Zabrana štiti osobu i ne postavlja nikakav uvjet.'],
      ],
    },
    {
      id: 'v-motivi', vrsta: 'razvrstaj', naslov: 'Autonomija ili heteronomija?', pokriva: [AU, AH, SA, DU],
      q: 'Razvrstaj razloge zamišljenih osoba u Kantovu smislu.',
      skupine: ['autonomni razlog', 'heteronomni razlog'],
      stavke: [
        ['Vraćam dug jer uviđam da sam to dužan učiniti.', 0, 'Osoba sama priznaje obvezu kao zakon svoje volje.'],
        ['Vraćam dug jer će me inače svi ogovarati.', 1, 'Razlog je strah od tuđe reakcije, a ne vlastiti uvid.'],
        ['Priznajem pogrešku jer ne mogu htjeti da svatko krivnju svaljuje na drugoga.', 0, 'Osoba sama provjerava može li njezino pravilo vrijediti za sve.'],
        ['Pomažem u kući samo zato što za to dobivam veći džeparac.', 1, 'Volju određuje nagrada, pa je nalog uvjetovan.'],
      ],
    },
    {
      id: 'v-provjera', vrsta: 'poredaj', naslov: 'Provjera maksime', pokriva: [MA, IM, KA, DE],
      q: 'Poredaj korake kojima po formuli općeg zakona ispituješ namjeru da lažno obećaš povrat novca.',
      niz: ['Iskreno izreci pravilo: u stisci ću obećati povrat iako ga ne kanim ispuniti.', 'Zamisli da to pravilo postane zakon po kojem postupaju svi u stisci.', 'Utvrdi da u takvu svijetu nitko ne bi vjerovao obećanju i da bi namjera propala.', 'Zaključi da je dužnost ne dati lažno obećanje.'],
      exp: 'Najprije treba imati jasnu maksimu, zatim je poopćiti, potom ispitati proturječje i tek onda izvesti dužnost.',
    },
    {
      id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Analiziraj kratak tekst', pokriva: [RU, SA, AH, IS],
      q: 'Zamišljeni tekst: „Dobro je ono što moja skupina odobrava. Kad me nešto iznutra peče, to zanemarim, jer jedino je važno da me drugi cijene.” Izdvoji tezu i vrednuj je s Rousseauova gledišta.',
      kriteriji: ['Izdvaja tezu da je tuđe odobravanje mjerilo dobra i prepoznaje ovisnost o nečemu izvan vlastita suda.', 'Primjenjuje Rousseauove pojmove savjesti i samoljubivog uspoređivanja te obrazlaže ocjenu teze.'],
      ogledni: 'Autor mjerilo dobra prepušta skupini, pa je njegov moral heteronoman. Rousseau bi rekao da unutarnji nemir može biti glas savjesti, a potreba da ga drugi cijene izraz amour-propre koji taj glas nadglasava. Zato tezu ne prihvaćam: skupina može tražiti i nepravdu.',
    },
    {
      id: 'v-laz', vrsta: 'otvoreni', naslov: 'Protumači deontološki odgovor', pokriva: [DE, DU, KA, MA, IS],
      q: 'Zamišljeni prodavač rabljenog bicikla razmišlja hoće li prešutjeti puknuće na okviru i kupcu reći da je bicikl ispravan. Protumači slučaj Kantovom etikom.',
      kriteriji: ['Oblikuje maksimu i provjerava može li se htjeti kao opći zakon ili uzima li kupca samo kao sredstvo.', 'Zaključak o dužnosti temelji na tom načelu, a ne na tome hoće li prijevara biti otkrivena.'],
      ogledni: 'Maksima glasi: „Lagat ću o mani da više zaradim.” Kad bi svi prodavači tako činili, tvrdnjama o ispravnosti nitko ne bi vjerovao. Kupac bi bio samo sredstvo zarade jer odlučuje u zabludi. Prodavač zato ima dužnost reći istinu, čak i ako izgubi prodaju.',
    },
    {
      id: 'v-usporedba', vrsta: 'otvoreni', naslov: 'Rousseau i Kant', pokriva: [RU, KA, AU, SA],
      q: 'Usporedi Rousseauovo i Kantovo shvaćanje onoga što čovjeka vodi prema dobru. Navedi jednu sličnost i jednu razliku.',
      kriteriji: ['Sličnost: moralna sloboda ili autonomija uključuje pokoravanje zakonu koji čovjek sam sebi daje.', 'Razlika: Rousseau ističe savjest kao unutarnji osjećaj, a Kant utemeljenje obveze u praktičnom umu.'],
      ogledni: 'Obojica slobodu razlikuju od slijeđenja poriva i vežu je uz zakon koji si čovjek sam daje. Rousseau pritom velik prostor daje savjesti koja nas potiče da volimo dobro. Kant ne odbacuje savjest, ali obvezu utemeljuje u umu koji zahtijeva poopćivo načelo.',
    },
    {
      id: 'v-prigovor', vrsta: 'otvoreni', naslov: 'Obrani ili kritiziraj', pokriva: [DE, DU, IM, IS, AH],
      q: 'Zamišljeni voditelj naredi volonteru da donatorima javi netočan iznos prikupljene pomoći kako bi dali još novca. Zauzmi stav o tome treba li volonter poslušati i razmotri jedan prigovor.',
      kriteriji: ['Stav obrazlaže razlikom između dužnosti i naloga autoriteta ili cilja koji se želi postići.', 'Iznosi ozbiljan prigovor vlastitu stavu i na njega odgovara.'],
      ogledni: 'Volonter ne treba poslušati: nalog ne postaje dužnost samo zato što ga daje voditelj, a donatore bi se obmanom rabilo samo kao sredstvo. Prigovor glasi da bi veći iznos pomogao mnogima. Odgovaram da dobar cilj može biti razlog za iskren poziv, ali ne i za kategorički zabranjenu obmanu.',
    },
  ],

  kviz: [
    { q: 'Koja je od navedenih stvari po Kantu dobra bez ograničenja?', o: ['dobra volja', 'oštra pamet', 'trajna sreća', 'velika hrabrost'], t: 0, pokriva: [KA, DU], exp: 'Pamet, hrabrost i sreća mogu služiti lošim ciljevima; dobra volja ne.' },
    { q: 'Što znači postupiti iz dužnosti?', o: ['činiti ono što donosi najveću korist većini', 'činiti ono što treba zato što to treba', 'činiti ono što drugi od nas glasno očekuju', 'činiti ono prema čemu osjećamo veliku sklonost'], t: 1, pokriva: [DU, DE], exp: 'Motiv je poštovanje prema moralnom zakonu, a ne korist, očekivanje ili sklonost.' },
    { q: 'Koja je rečenica primjer maksime?', o: ['Svako umno biće posjeduje dostojanstvo.', 'Ljudi često lažu kada se nečega boje.', 'Kad mi je neugodno, izbjeći ću istinu.', 'Laganje u pravilu narušava povjerenje.'], t: 2, pokriva: [MA], exp: 'Maksima je pravilo po kojem subjekt kani postupati, a ne opis ponašanja drugih.' },
    { q: 'Kada hipotetički imperativ prestaje obvezivati?', o: ['kad ga nitko drugi više ne prihvaća', 'kad postane neugodan za izvršavanje', 'kad ga netko izrekne bez riječi „ako”', 'kad se odustane od cilja kojemu služi'], t: 3, pokriva: [IM], exp: 'Nalaže sredstvo samo onome tko hoće cilj; oblik rečenice nije presudan.' },
    { q: 'Što traži formula čovječnosti?', o: ['da osobu nikada ne uzimamo samo kao sredstvo', 'da se nikada ne služimo tuđim radom ni uslugom', 'da uvijek udovoljimo željama druge osobe', 'da usrećimo što veći broj ljudi oko sebe'], t: 0, pokriva: [KA, IM], exp: 'Smijemo računati na tuđe usluge, ali uz poštovanje osobe kao svrhe.' },
    { q: 'Po čemu je deontološka etika prepoznatljiva?', o: ['Čin prosuđuje jedino prema ukupnim posljedicama.', 'Priznaje obveze koje ne ovise samo o posljedicama.', 'Sreću smatra jedinim pravim temeljem svake naše obveze.', 'Moral izvodi samo iz navika dobrog karaktera.'], t: 1, pokriva: [DE, IS], exp: 'Ime dolazi od grčke riječi deon, ono što treba.' },
    { q: 'Koja tvrdnja ispravno opisuje autonomnu volju?', o: ['Svaki trenutačni poriv prihvaća kao svoj zakon.', 'Zakon preuzima od onoga tko ima najveću moć.', 'Slijedi zakon vlastitog uma koji može vrijediti za sve.', 'Sama bira pravila koja vrijede samo u njezinu korist.'], t: 2, pokriva: [AU, KA], exp: 'Autonomija spaja samozakonodavstvo i općost; nije samovolja.' },
    { q: 'Koja je etika u Kantovu smislu heteronomna?', o: ['ona koja obvezu izvodi iz zakona vlastitog uma', 'ona koja traži da se maksima može poopćiti', 'ona koja osobe smatra zakonodavcima i svrhama', 'ona koja obvezu izvodi iz željene nagrade'], t: 3, pokriva: [AH], exp: 'Kad nagrada određuje volju, zakon joj dolazi od nečega izvan njezina samozakonodavstva.' },
    { q: 'Što Rousseau razumije pod ljubavlju prema sebi (amour de soi)?', o: ['prirodnu brigu za vlastito održanje', 'taštu želju da budemo iznad drugih', 'naučenu vještinu računanja koristi', 'potrebu da nas zajednica stalno hvali'], t: 0, pokriva: [RU], exp: 'Od nje razlikuje amour-propre, koji se razvija društvenim uspoređivanjem.' },
    { q: 'Kako Rousseau u djelu Emil prikazuje savjest?', o: ['kao strah od kazne usađen strogim odgojem', 'kao urođeni unutarnji glas koji vodi dobru', 'kao mišljenje većine koje pojedinac preuzme', 'kao hladan izračun budućih dobitaka i šteta'], t: 1, pokriva: [RU, SA], exp: 'Taj glas mogu prigušiti predrasude i strasti, pa ga odgoj treba čuvati.' },
    { q: 'Zamišljenu Emu nitko ne prati, a ipak je muči to što je prijatelju prešutjela istinu radi vlastite koristi. Koji pojam to najbolje opisuje?', o: ['hipotetički imperativ', 'heteronomni nalog', 'savjest', 'samilost'], t: 2, pokriva: [SA, IS], exp: 'Ema sama prosuđuje svoj postupak pred obvezom; vanjski nadzor nije potreban.' },
    { q: 'Što je zajedničko Rousseauovoj moralnoj slobodi i Kantovoj autonomiji?', o: ['sloboda je mogućnost da se zadovolji svaka želja', 'sloboda počinje tek kad nestanu sve obveze', 'slobodu jamči poslušnost svakom vladaru', 'slobodan čovjek slijedi zakon koji si sam daje'], t: 3, pokriva: [RU, AU, AH], exp: 'Obojica slobodu vežu uz samozakonodavstvo, iako ga različito utemeljuju.' },
  ],

  sazetak: [
    ['dužnost', 'Obveza da postupiš iz poštovanja prema moralnom zakonu, a ne samo iz sklonosti ili koristi.'],
    ['savjest', 'Unutarnja prosudba vlastitih čina i namjera; kod Rousseaua urođeni glas koji potiče na dobro.'],
    ['maksima', 'Subjektivno načelo po kojem netko djeluje.'],
    ['imperativi', 'Hipotetički nalaže sredstvo za željeni cilj, a kategorički obvezuje bezuvjetno.'],
    ['autonomija i heteronomija', 'Zakon volji daje vlastiti um ili nešto izvan njezina samozakonodavstva.'],
    ['deontološka etika', 'Etika dužnosti: ispravnost čina ne svodi se na posljedice.'],
    ['Kant', 'Moralnu vrijednost ima čin iz dužnosti; maksima mora moći vrijediti kao opći zakon, a osoba nije puko sredstvo.'],
    ['Rousseau', 'Prirodna dobrota, samilost i savjest; moralna sloboda kao poslušnost zakonu koji si sam propisuješ.'],
  ],

  kartice: [
    ['dobra volja', 'volja koja je dobra bez ograničenja, neovisno o uspjehu'],
    ['dužnost', 'nužnost djelovanja iz poštovanja prema moralnom zakonu'],
    ['u skladu s dužnošću', 'čin koji izvana odgovara obvezi, makar motiv bio drukčiji'],
    ['maksima', 'osobno načelo po kojem netko djeluje'],
    ['hipotetički imperativ', 'uvjetni nalog: ako želiš cilj, učini potrebno'],
    ['kategorički imperativ', 'bezuvjetni nalog moralnog zakona'],
    ['formula općeg zakona', 'djeluj po maksimi koju možeš htjeti kao zakon za sve'],
    ['formula čovječnosti', 'osobu nikad ne uzimaj samo kao sredstvo'],
    ['autonomija', 'samozakonodavstvo umne volje'],
    ['heteronomija', 'određenje volje nečim izvan njezina samozakonodavstva'],
    ['deontologija', 'etika dužnosti i obveza'],
    ['savjest', 'unutarnja prosudba o ispravnosti vlastitih čina'],
    ['samilost', 'prirodna nelagoda pred tuđom patnjom (Rousseau)'],
    ['amour-propre', 'samoljublje koje se razvija uspoređivanjem s drugima'],
    ['moralna sloboda', 'poslušnost zakonu koji si čovjek sam propiše (Rousseau)'],
  ],

  ciljevi: [
    ['Tumačim Kantov i Rousseauov odgovor na pitanja o dobrom karakteru i djelovanju.', [IS]],
    ['Objašnjavam razliku između čina u skladu s dužnošću i čina iz dužnosti.', [DU, KA]],
    ['Prepoznajem ulogu savjesti u moralnoj prosudbi.', [SA]],
    ['Oblikujem maksimu i ispitujem je kategoričkim imperativom.', [MA, IM]],
    ['Objašnjavam autonomiju i razlikujem autonomne od heteronomnih etika.', [AU, AH]],
    ['Vrednujem deontološku etiku s pomoću primjera i prigovora.', [DE]],
    ['Tumačim Rousseauovo shvaćanje prirode, savjesti i moralne slobode.', [RU]],
  ],
}

export default poglavlje
