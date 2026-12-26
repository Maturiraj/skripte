// PIG-07 · Lokalna samouprava i javne politike. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski. Mjesta i mjere u primjerima su izmišljeni.
const poglavlje = {
  broj: 7,
  oznaka: 'PIG-07',
  naslov: 'Lokalna samouprava i javne politike',
  uvod: 'Tko brine o vrtiću u tvome mjestu, tko o zakonima za cijelu državu, a tko presuđuje spor sa susjedom? U ovom poglavlju uspoređuješ nadležnosti državnih i lokalnih tijela na primjerima iz svakodnevice. Zatim učiš procijeniti javnu politiku: što donosi, što košta i kako bi se mogla napraviti drukčije.',
  trajanje: '45 min',

  dijagnostika: [
    { q: 'Što su u Hrvatskoj jedinice lokalne samouprave?', o: ['ministarstva i državni uredi', 'općine i gradovi', 'županije i sudovi', 'mjesni odbori i javna poduzeća'], t: 1, exp: 'Lokalna samouprava su općine i gradovi. Županije su područna (regionalna) samouprava.', lekcija: 'jedinice' },
    { q: 'Tko vodi izvršne poslove županije?', o: ['županijska skupština', 'predsjednik Vlade', 'župan', 'predsjednik županijskog suda'], t: 2, exp: 'Župan je izvršno tijelo županije, a županijska skupština njezino predstavničko tijelo.', lekcija: 'nadleznosti' },
    { q: 'Što je javna politika?', o: ['svaki govor nekog političara', 'izborni program samo jedne stranke koja je trenutačno na vlasti', 'vijest o radu javne ustanove', 'smjer djelovanja vlasti radi rješavanja javnog problema'], t: 3, exp: 'Javna politika ima problem koji rješava, cilj, mjere i nekoga tko je provodi.', lekcija: 'politike' },
    { q: 'Grad uvodi besplatan prijevoz za učenike. Što je mogući nedostatak te mjere?', o: ['trošak za gradski proračun', 'manji izdaci obitelji', 'lakši dolazak u školu', 'veća dostupnost prijevoza'], t: 0, exp: 'Prijevoz koji je besplatan putniku netko ipak plaća. Ostale tri posljedice su prednosti.', lekcija: 'politike' },
    { q: 'Što čini dobar prijedlog alternativnog rješenja?', o: ['Samo potanko i uvjerljivo objašnjava zašto je postojeća mjera loša.', 'Rješava isti problem i navodi korist, trošak i provoditelja.', 'Obećava korist svima bez ikakva troška.', 'Mijenja temu i rješava neki drugi problem.'], t: 1, exp: 'Alternativa mora gađati isti problem, biti provediva i pokazati što se njome dobiva i gubi.', lekcija: 'alternative' },
  ],

  lekcije: [
    {
      id: 'jedinice',
      naslov: 'Općine, gradovi, županije i Zagreb',
      pokriva: ['PIG-12-003'],
      blokovi: [
        { p: 'Ustav jamči građanima pravo na **lokalnu i područnu (regionalnu) samoupravu**. To znači da o dijelu javnih poslova odlučuju tijela koja biraju građani nekog područja. **Općine i gradovi** jedinice su lokalne samouprave. **Županije** su jedinice područne (regionalne) samouprave.' },
        { p: 'Hrvatska ima **428 općina, 127 gradova i 20 županija**, a uz njih i **Grad Zagreb**. Zagreb kao glavni grad ima posebno uređen položaj: on je grad koji **ima i položaj županije**. Zato obavlja i gradske i županijske poslove. Zagreb nije dio Zagrebačke županije, iako je u njemu njezino sjedište.' },
        { tablica: { zaglavlje: ['Jedinica', 'Što je obilježava', 'Primjer poslova'], redci: [
          ['općina', 'u pravilu obuhvaća više naselja', 'komunalni poslovi, briga o djeci, uređenje naselja'],
          ['grad', 'u pravilu sjedište županije ili mjesto s više od 10 000 stanovnika', 'vrtići, lokalni promet, javne površine'],
          ['županija', 'šire područje s više gradova i općina', 'obrazovanje, zdravstvo, gospodarski razvoj od područnog značaja'],
          ['Grad Zagreb', 'grad s položajem županije', 'poslovi grada i poslovi županije'],
        ] } },
        { p: 'Zakon poznaje i **velike gradove**, gospodarska i kulturna središta šireg područja s više od 35 000 stanovnika. Oni i gradovi sjedišta županija imaju šire poslove, na primjer izdavanje građevinskih dozvola i održavanje javnih cesta. Mogu obavljati i poslove županije.' },
        { p: 'Lokalna samouprava **nije četvrta grana vlasti**. Ustav državnu vlast dijeli na zakonodavnu, izvršnu i sudbenu, a ograničava je pravom na samoupravu. Država nadzire **zakonitost** rada lokalnih tijela, ali ne bi smjela umjesto njih birati što je za mjesto najkorisnije.' },
        { primjer: {
          id: 'pr-jedinice', pokriva: ['PIG-12-003'],
          q: 'Stanovnici jednog sela žele novu javnu rasvjetu, a srednjoškolci iz cijelog kraja bolje uvjete u srednjim školama. Kojoj se razini najprije obratiti i zašto?',
          koraci: ['Javna rasvjeta služi svakodnevnim potrebama jednog mjesta: to je komunalni posao općine ili grada.', 'Srednje škole služe učenicima sa šireg područja: to je posao od područnog značaja.', 'Provjeri gdje mjesto pripada i tko je u konkretnom slučaju osnivač škole, jer neki gradovi preuzimaju i županijske poslove.'],
          odgovor: 'Za rasvjetu općini ili gradu, a za srednje škole najprije županiji (u Zagrebu Gradu Zagrebu).',
        } },
        { provjera: { q: 'Koja tvrdnja točno opisuje položaj Grada Zagreba?', o: ['Zagreb je općina unutar Zagrebačke županije.', 'Zagreb je županija koja nema obilježja grada.', 'Zagreb je grad koji ima i položaj županije.', 'Zagrebom izravno upravljaju ministarstva.'], t: 2, exp: 'Zagreb obavlja poslove iz djelokruga grada i iz djelokruga županije, i ima vlastitu skupštinu i gradonačelnika.' } },
      ],
    },
    {
      id: 'nadleznosti',
      naslov: 'Tko je za što nadležan',
      pokriva: ['PIG-12-003'],
      blokovi: [
        { p: '**Nadležnost** je pravo i dužnost nekog tijela da obavlja određeni posao. Državnu trodiobu upoznaješ u šestom poglavlju: Sabor donosi zakone, Vlada ih provodi, a sudovi sude. Predsjednik Republike predstavlja državu i ima posebne ustavne ovlasti.' },
        { p: 'U jedinicama samouprave postoje dvije vrste tijela. **Predstavničko tijelo** (općinsko ili gradsko vijeće, županijska ili Gradska skupština) donosi statut, proračun i opće odluke. **Izvršno tijelo** (općinski načelnik, gradonačelnik, župan) priprema prijedloge i provodi odluke. I jedne i druge biraju građani neposredno, na redovitim izborima svake četiri godine.' },
        { p: 'Gradsko vijeće **ne donosi zakone**, nego opće akte za svoje područje, koji moraju biti u skladu sa zakonom. Općine i gradovi nemaju svoje sudove. **Općinski sud je državni sud**, a ne tijelo općine.' },
        { tablica: { naslov: 'Usporedba na primjerima iz svakodnevice', zaglavlje: ['Institucija', 'Nadležnost', 'Primjer iz života'], redci: [
          ['Hrvatski sabor', 'donosi zakone i državni proračun', 'zakon koji određuje pravila sigurnosti u prometu'],
          ['Vlada i ministarstva', 'provode zakone i vode državnu politiku', 'mjere za provedbu državne mature ili zaštitu od poplava'],
          ['Predsjednik Republike', 'predstavlja državu, zapovijeda oružanim snagama', 'odlikovanje čovjeka koji je spašavao druge'],
          ['sudovi', 'rješavaju sporove i sude', 'spor radnika i poslodavca oko neisplaćene plaće'],
          ['predstavničko tijelo', 'donosi lokalne opće akte i proračun', 'odluka o komunalnom redu u gradu'],
          ['načelnik, gradonačelnik, župan', 'provodi odluke i vodi poslove jedinice', 'pokretanje uređenja dječjeg igrališta'],
        ] } },
        { p: 'Usporedi ih po tri pitanja: **koje područje** pokriva (država ili jedno mjesto i kraj), **što radi** (donosi opće pravilo, provodi ga ili presuđuje) i **kako je izabrana** ili imenovana. Sabor i gradsko vijeće oba odlučuju zajednički i biraju ih građani, ali Sabor uređuje cijelu državu zakonima, a vijeće jedan grad odlukama.' },
        { p: 'Građani mogu i sami utjecati. Peticiju ili prijedlog predstavničko tijelo mora razmotriti ako ih potpisom podrži **najmanje 10 % birača** jedinice, i odgovoriti u roku od tri mjeseca. Lokalni referendum može, među ostalima, predložiti **20 % birača**. Za manja pitanja susjedstva postoje mjesni odbori.' },
        { primjer: {
          id: 'pr-usporedba', pokriva: ['PIG-12-003'],
          q: 'Usporedi tko sudjeluje u ovim slučajevima: a) propisuje se najveća dopuštena brzina u naselju za cijelu državu, b) grad planira biciklističku stazu, c) vozač i vlasnik ograde spore se oko naknade štete.',
          koraci: ['a) Opće pravilo za cijelu državu uređuje zakon: donosi ga Sabor, a državna tijela provode ga i nadziru.', 'b) Stazu plaća i uređuje grad: gradsko vijeće osigurava novac u proračunu, a gradonačelnik organizira provedbu.', 'c) Spor o pravima dviju osoba u konkretnom slučaju rješava sud ako se one ne dogovore.'],
          odgovor: 'a) Sabor donosi pravilo, b) gradsko vijeće i gradonačelnik, c) sud. Razlikuju se po području i po vrsti posla.',
        } },
        { savjet: ['Kako odgovoriti na „usporedi”', 'Ne nabrajaj samo dvije institucije jednu za drugom. Napiši **što im je zajedničko, po čemu se razlikuju** i dodaj primjer iz života za svaku.'] },
        { provjera: { q: 'Što je zajedničko Vladi i gradonačelniku, a gdje je glavna razlika?', o: ['Oboje donose zakone, ali ih donose u potpuno različitim rokovima.', 'Oboje sude, ali u različitim sporovima.', 'Oboje donose proračun, bez ikakva glasovanja.', 'Oboje provode odluke, ali Vlada za državu, a gradonačelnik za grad.'], t: 3, exp: 'Oboje imaju izvršnu ulogu. Razlikuju se po području, a i po načinu izbora: gradonačelnika građani biraju neposredno.' } },
      ],
    },
    {
      id: 'politike',
      naslov: 'Javna politika: prednosti i nedostaci',
      pokriva: ['PIG-09-005'],
      blokovi: [
        { p: '**Javna politika** je smjer djelovanja javne vlasti kojim se želi riješiti neki javni problem. Nije isto što i politička borba stranaka. Ima **problem, cilj, mjere, novac, provoditelja** i **skupinu** na koju utječe. Može biti državna, županijska ili lokalna.' },
        { p: '**Interpretirati** prednost ili nedostatak znači reći više od „to je dobro” ili „to je loše”. Treba objasniti **kome**, **zašto** i **pod kojim uvjetom**. Ista mjera jednoj skupini može pomoći, a drugu opteretiti.' },
        { tablica: { naslov: 'Četiri primjera', zaglavlje: ['Mjera', 'Moguća prednost', 'Mogući nedostatak'], redci: [
          ['besplatan gradski prijevoz za učenike', 'manji izdaci obitelji i lakši dolazak u školu', 'trošak za proračun; slaba korist ako autobusi rijetko voze'],
          ['naplata parkiranja u središtu', 'slobodna mjesta se češće izmjenjuju i manje se kruži', 'veći teret za one koji nemaju drugi način dolaska'],
          ['naknada za odvoz otpada prema predanoj količini', 'potiče odvajanje i smanjenje otpada', 'netko bi mogao otpad odbaciti nezakonito'],
          ['stipendije za deficitarna zanimanja', 'pomaže učenicima i kraju kojem trebaju ti radnici', 'stipendisti se ipak mogu odseliti; drugi ostaju bez potpore'],
        ] } },
        { kljuc: ['Pet pitanja za procjenu', '**Pomaže li** ostvariti cilj? Koliko **košta** i tko plaća? Je li **pravedna** prema različitim skupinama? Može li se **provesti**? Ima li **neželjene posljedice**?'] },
        { p: 'Razlikuj **opis** i **procjenu**. „Grad je uveo naplatu parkiranja” opis je. „Naplata je dobra jer se mjesta češće oslobađaju” procjena je, koju treba provjeriti podatcima, na primjer brojanjem slobodnih mjesta prije i poslije.' },
        { primjer: {
          id: 'pr-parking', pokriva: ['PIG-09-005'],
          q: 'Izmišljeni grad uvodi naplatu parkiranja u središtu. Vozači nalaze mjesto brže, ali se prodavačice s ranom smjenom žale na trošak jer autobus tada ne vozi. Protumači prednost i nedostatak.',
          koraci: ['Cilj mjere je više slobodnih mjesta, pa brže pronalaženje mjesta znači da se cilj barem dijelom ostvaruje.', 'Trošak posebno pogađa radnice koje nemaju drugi prijevoz, pa je upitna pravednost.', 'Uvjet za bolju procjenu jest znati koliko je takvih ljudi i mijenja li se posjet središtu.'],
          odgovor: 'Prednost je brže parkiranje za posjetitelje. Nedostatak je nejednak teret za one koji moraju doći automobilom. Mjera zato nije jednako korisna svima.',
        } },
        { provjera: { q: 'Koja je rečenica najbolje protumačena prednost mjere „produženi boravak u školi”?', o: ['Zaposlenim roditeljima olakšava brigu o djetetu jer je ono poslije nastave zbrinuto.', 'Dobra je jer je nova i suvremena.', 'Dobra je jer je tako odlučila vlast koju su građani izabrali na slobodnim izborima.', 'Ne košta ništa jer se odvija u školi.'], t: 0, exp: 'Ta rečenica kaže kome mjera pomaže i zašto. Ostale ne objašnjavaju učinak, a posljednja nije točna jer rad i prostor koštaju.' } },
      ],
    },
    {
      id: 'alternative',
      naslov: 'Kako predložiti bolje ili drukčije rješenje',
      pokriva: ['PIG-09-006'],
      blokovi: [
        { p: '**Alternativa** je drugi način da se riješi isti problem. Može potpuno zamijeniti mjeru ili je popraviti dodatkom. Ne postoji samo jedno točno rješenje, ali postoje bolje i slabije obrazložena.' },
        { tablica: { zaglavlje: ['Korak', 'Pitanje', 'Primjer: gužva pred školom'], redci: [
          ['problem', 'Što točno ne valja?', 'ujutro se automobili zaustavljaju na kolniku'],
          ['cilj', 'Što želimo postići?', 'sigurniji dolazak učenika'],
          ['mjera', 'Što predlažemo?', 'mjesto za kratko iskrcavanje stotinjak metara od ulaza i osvijetljen put do škole'],
          ['provoditelj i novac', 'Tko i čime?', 'grad iz svojega proračuna, u dogovoru sa školom'],
          ['provjera', 'Kako znamo da djeluje?', 'broj zaustavljanja na kolniku prije i poslije'],
          ['slaba strana', 'Što može poći po zlu?', 'dio roditelja i dalje staje pred ulazom'],
        ] } },
        { p: 'Alternativa mora poštovati nadležnosti. Gradsko vijeće ne može promijeniti zakon, ali može predložiti mjeru iz svojega djelokruga ili se obratiti tijelu koje je nadležno.' },
        { greske: ['„Ukinimo mjeru.” To nije rješenje ako problem ostaje.', '„Neka sve bude besplatno.” Nedostaje odgovor na pitanje tko plaća.', '„Grad treba promijeniti zakon.” Zakone donosi Sabor.'] },
        { primjer: {
          id: 'pr-alternativa', pokriva: ['PIG-09-006', 'PIG-09-005'],
          q: 'Općina svima daje jednak novčani poklon za kupnju bicikla kako bi smanjila vožnju automobilom. Novac brzo ponestane, a do škole nema sigurne staze. Predloži alternativu.',
          koraci: ['Problem nije samo cijena bicikla, nego i nesiguran put.', 'Dio novca usmjeriti na sigurne prijelaze, rasvjetu i stazu do škole.', 'Manju potporu za bicikl dati kućanstvima slabijih primanja i nakon godine dana prebrojiti koliko se učenika vozi biciklom.'],
          odgovor: 'Sigurna staza i ciljana potpora bolje gađaju problem. Slaba strana: staza se gradi dulje i manje ljudi dobiva izravan novac.',
        } },
        { provjera: { q: 'Grad želi manje otpada na javnim površinama. Koji je prijedlog prava, obrazložena alternativa samim kaznama?', o: ['Zabraniti svako zadržavanje na trgovima.', 'Dodati koševe na prometna mjesta, češće ih prazniti i mjeriti količinu smeća.', 'Ukloniti koševe da ljudi nose otpad kući.', 'Čekati da problem nestane sam od sebe.'], t: 1, exp: 'Prijedlog gađa uzrok, ima jasne radnje i način provjere. Uklanjanje koševa i zabrane vjerojatno bi stvorili nove probleme.' } },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Ustav Republike Hrvatske (čl. 4. i dio o lokalnoj i područnoj samoupravi), Zakon o lokalnoj i područnoj (regionalnoj) samoupravi (NN 33/01 s izmjenama do NN 144/20), Zakon o Gradu Zagrebu (NN 62/01 s izmjenama do NN 144/20), popis jedinica lokalne samouprave Ministarstva demografije i useljeništva. Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'vj-razine', vrsta: 'razvrstaj', naslov: 'Tko je prvi na redu', q: 'Usporedi nadležnosti: svaki primjer iz svakodnevice svrstaj instituciji koja ima glavnu ulogu.', pokriva: ['PIG-12-003'],
      skupine: ['Hrvatski sabor', 'Vlada', 'sud', 'gradska tijela'],
      stavke: [
        ['mijenja se zakon o radu', 0, 'Zakone donosi i mijenja Hrvatski sabor.'],
        ['donosi se uredba za provedbu zakona', 1, 'Uredbe za izvršenje zakona donosi Vlada.'],
        ['presuđuje se spor o neisplaćenoj plaći', 2, 'Spor o pravima u konkretnom slučaju rješava sud.'],
        ['uređuje se park u gradskoj četvrti', 3, 'Uređenje javnih površina u naselju lokalni je posao.'],
        ['donosi se državni proračun', 0, 'Državni proračun donosi Sabor, a Vlada ga predlaže.'],
        ['odlučuje se o gradskom komunalnom redu', 3, 'To je opći akt koji donosi gradsko vijeće.'],
      ],
    },
    {
      id: 'vj-usporedi', vrsta: 'otvoreni', naslov: 'Usporedi dvije institucije', q: 'Usporedi nadležnosti Hrvatskog sabora i gradskog vijeća. Za svaku instituciju navedi primjer iz svakodnevnoga života.', pokriva: ['PIG-12-003'],
      kriteriji: ['Navedeno je barem jedno zajedničko obilježje.', 'Navedena je razlika u području i vrsti akata.', 'Za svaku je instituciju dan točan svakodnevni primjer.'],
      ogledni: 'Oba su predstavnička tijela koja biraju građani, odlučuju zajednički i donose proračun. Sabor donosi zakone i proračun za cijelu državu, na primjer zakon o sigurnosti prometa. Gradsko vijeće donosi opće akte i proračun za jedan grad, na primjer odluku o komunalnom redu. Odluke vijeća moraju biti u skladu sa zakonima.',
    },
    {
      id: 'vj-ucinci', vrsta: 'razvrstaj', naslov: 'Prednost ili nedostatak', q: 'Grad produljuje radno vrijeme knjižnice do kasne večeri. Protumači svaku posljedicu.', pokriva: ['PIG-09-005'],
      skupine: ['prednost', 'nedostatak'],
      stavke: [
        ['učenici putnici stignu učiti u knjižnici', 0, 'Usluga postaje dostupna skupini koja je ranije nije mogla koristiti.'],
        ['rastu izdaci za rad i grijanje', 1, 'Novac za to ne može se istodobno potrošiti na drugo.'],
        ['ljudi nakon posla mogu posuditi knjige', 0, 'Zaposleni lakše dolaze do javne usluge.'],
        ['navečer dolazi vrlo malo korisnika', 1, 'Trošak po korisniku tada je velik, a korist mala.'],
        ['mladi dobivaju mirno mjesto izvan kuće', 0, 'Posebno pomaže onima koji kod kuće nemaju uvjete za učenje.'],
      ],
    },
    {
      id: 'vj-protumaci', vrsta: 'otvoreni', naslov: 'Protumači mjeru', q: 'Županija plaća smještaj liječnicima koji dođu raditi na otok. Protumači jednu prednost i jedan nedostatak te mjere.', pokriva: ['PIG-09-005'],
      kriteriji: ['Prednost kaže kome mjera koristi i zašto.', 'Nedostatak kaže koji trošak ili rizik nastaje.', 'Naveden je podatak kojim bi se učinak provjerio.'],
      ogledni: 'Prednost: stanovnici otoka mogli bi lakše doći do liječnika jer smještaj privlači kandidate. Nedostatak: mjera troši županijski novac, a liječnik može otići čim potpora prestane. Učinak bih provjerio brojem popunjenih radnih mjesta nakon dvije godine i vremenom čekanja na pregled.',
    },
    {
      id: 'vj-alternativa', vrsta: 'otvoreni', naslov: 'Predloži alternativu', q: 'Grad zbog buke zabranjuje svako okupljanje mladih u parku nakon 18 sati. Predloži alternativno rješenje istog problema.', pokriva: ['PIG-09-006'],
      kriteriji: ['Prijedlog rješava buku, a ne neki drugi problem.', 'Navedeni su konkretna mjera i tko je provodi.', 'Navedeni su slaba strana i način provjere.'],
      ogledni: 'Umjesto potpune zabrane grad može odrediti tiho vrijeme od kasnijeg večernjeg sata, urediti prostor za druženje dalje od zgrada i pojačati komunalni nadzor u granicama svojih ovlasti. Slaba strana: nadzor i uređenje koštaju. Nakon šest mjeseci usporedio bih broj pritužbi na buku i korištenje parka.',
    },
    {
      id: 'vj-koraci', vrsta: 'poredaj', naslov: 'Od problema do bolje mjere', q: 'Poredaj korake kojima se predlaže alternativa postojećoj mjeri.', pokriva: ['PIG-09-006', 'PIG-09-005'],
      niz: ['odrediti problem i cilj', 'protumačiti prednosti i nedostatke postojeće mjere', 'predložiti drugu mjeru', 'odrediti provoditelja i izvor novca', 'nakon provedbe izmjeriti učinak'],
      exp: 'Prvo treba znati što se rješava, zatim što u postojećoj mjeri ne djeluje. Tek tada ima smisla predlagati, planirati provedbu i mjeriti.',
    },
  ],

  kviz: [
    { q: 'Koliko Hrvatska ima županija, ne računajući Grad Zagreb?', o: ['18', '19', '20', '21'], t: 2, pokriva: ['PIG-12-003'], exp: 'Županija je 20. Grad Zagreb ima položaj županije, ali se navodi posebno.' },
    { q: 'Koja institucija donosi proračun županije?', o: ['županijska skupština', 'Vlada Republike Hrvatske', 'župan sam, bez glasovanja', 'županijski sud'], t: 0, pokriva: ['PIG-12-003'], exp: 'Proračun donosi predstavničko tijelo, a prijedlog mu podnosi župan.' },
    { q: 'Po čemu se Sabor razlikuje od općinskog vijeća?', o: ['Samo se članovi općinskog vijeća biraju na slobodnim izborima.', 'Sabor donosi zakone, a vijeće opće akte za općinu.', 'Vijeće presuđuje sporove, a Sabor ne.', 'Sabor nema nikakve veze s proračunom.'], t: 1, pokriva: ['PIG-12-003'], exp: 'Oba biraju građani i oba donose proračun, ali na različitim razinama i s različitom vrstom akata.' },
    { q: 'Susjedi se ne mogu dogovoriti oko štete na zidu. Tko donosi obvezujuću odluku?', o: ['općinski načelnik', 'općinsko vijeće', 'mjesni odbor', 'nadležni sud'], t: 3, pokriva: ['PIG-12-003'], exp: 'Sporove o pravima rješavaju sudovi. Lokalna tijela nemaju sudbenu vlast.' },
    { q: 'Grad uvodi besplatne udžbenike za srednjoškolce. Koja je posljedica nedostatak?', o: ['Novca ostaje manje za druge gradske potrebe.', 'Obitelji imaju manje izdatke na početku godine.', 'Učenici lakše nabave sve potrebne knjige.', 'Razlike u opremljenosti učenika se smanjuju.'], t: 0, pokriva: ['PIG-09-005'], exp: 'Isti se novac ne može potrošiti dvaput. Ostale posljedice su prednosti.' },
    { q: 'Što najbolje pokazuje da je netko protumačio prednost mjere?', o: ['Naveo je tko ju je i kada predložio.', 'Objasnio je kome koristi i zbog čega.', 'Rekao je da mu se mjera sviđa.', 'Prepisao je naziv i datum mjere.'], t: 1, pokriva: ['PIG-09-005'], exp: 'Tumačenje povezuje mjeru, učinak i skupinu na koju se učinak odnosi.' },
    { q: 'Naplata parkiranja povećava izmjenu mjesta, ali opterećuje radnike bez autobusa. Kako je procijeniti?', o: ['Potpuno je dobra jer barem netko ima korist.', 'Potpuno je loša jer netko mora platiti.', 'Ima korist, ali teret nije jednak za sve.', 'Nema učinka jer se prednost i nedostatak poništavaju.'], t: 2, pokriva: ['PIG-09-005'], exp: 'Procjena uzima u obzir obje strane i pita koga pogađaju, a ne zbraja ih mehanički.' },
    { q: 'Koja je rečenica opis, a ne procjena javne politike?', o: ['Mjera je nepravedna prema starijima.', 'Novac za tu mjeru mogao je biti mnogo bolje potrošen.', 'Novi je sustav bolji od prijašnjega.', 'Grad je od rujna uveo produženi boravak.'], t: 3, pokriva: ['PIG-09-005'], exp: 'Ta rečenica samo kaže što se dogodilo. Ostale sadrže vrijednosni sud koji treba obrazložiti.' },
    { q: 'Autobus do škole je besplatan, ali vozi prerijetko. Koja alternativa izravnije rješava problem?', o: ['uskladiti vozni red sa satnicom i po potrebi dodati polazak', 'podijeliti svim učenicima letke o važnosti korištenja javnog prijevoza', 'preimenovati autobusnu liniju', 'uvesti nagradu za najboljeg putnika'], t: 0, pokriva: ['PIG-09-006'], exp: 'Problem je vozni red, pa ga treba mijenjati. Ostali prijedlozi ne utječu na učestalost vožnje.' },
    { q: 'Što obrazloženi alternativni prijedlog treba imati uz samu mjeru?', o: ['ime stranke koja ga podržava', 'cilj, provoditelja, trošak i način provjere', 'čvrsto jamstvo da nikomu u gradu neće nimalo smetati', 'tvrdnju da je jedino moguće rješenje'], t: 1, pokriva: ['PIG-09-006'], exp: 'Bez toga se ne može procijeniti je li prijedlog provediv i djeluje li.' },
    { q: 'Jednaka potpora za vrtić ide svima, a siromašnije obitelji i dalje ne mogu platiti. Koji prijedlog to ispravlja?', o: ['svima smanjiti potporu za jednak iznos', 'ukinuti potporu i ne uvesti ništa drugo', 'veću potporu dati obiteljima slabijih primanja', 'potporu davati samo onima s najvećim primanjima'], t: 2, pokriva: ['PIG-09-006'], exp: 'Ciljana potpora usmjerava novac onima kojima cijena najviše priječi upis. Slaba strana je dodatna provjera primanja.' },
    { q: 'Učenici žele da se uredi opasan pješački prijelaz pred školom. Koji je prijedlog najprimjereniji?', o: ['tražiti od suda da donese novi zakon', 'sami obojiti novi prijelaz preko noći', 'pričekati sljedeće predsjedničke izbore i tada o tome glasovati', 'obratiti se gradu ili nadležnom upravitelju ceste s podatcima'], t: 3, pokriva: ['PIG-09-006'], exp: 'Prijedlog treba uputiti nadležnome, uz dokaze o problemu. Tko upravlja cestom ovisi o njezinoj vrsti.' },
  ],

  kartice: [
    ['lokalna samouprava', 'odlučivanje o lokalnim poslovima u općinama i gradovima preko tijela koja biraju građani'],
    ['područna (regionalna) samouprava', 'samouprava na razini županije za poslove od šireg značaja'],
    ['Grad Zagreb', 'glavni grad koji ima i položaj županije'],
    ['veliki grad', 'središte šireg područja s više od 35 000 stanovnika i širim poslovima'],
    ['predstavničko tijelo', 'vijeće ili skupština; donosi statut, proračun i opće akte'],
    ['izvršno tijelo', 'općinski načelnik, gradonačelnik ili župan; provodi odluke'],
    ['nadležnost', 'pravo i dužnost tijela da obavlja određeni posao'],
    ['mjesni odbor', 'oblik neposrednog sudjelovanja građana u poslovima susjedstva ili naselja'],
    ['javna politika', 'smjer djelovanja vlasti radi rješavanja javnog problema'],
    ['neželjena posljedica', 'učinak mjere koji se nije želio postići'],
    ['alternativa', 'drugi način rješavanja istoga problema'],
    ['ciljana mjera', 'mjera usmjerena na skupinu kojoj je pomoć najpotrebnija'],
  ],

  sazetak: [
    ['Jedinice', '**428 općina, 127 gradova, 20 županija** i Grad Zagreb, koji ima i položaj županije.'],
    ['Tijela', 'Vijeće ili skupština donosi opće akte i proračun. Načelnik, gradonačelnik ili župan provodi.'],
    ['Usporedba nadležnosti', 'Sabor donosi zakone, Vlada ih provodi, sudovi sude, a lokalna tijela uređuju poslove svojega područja u skladu sa zakonom.'],
    ['Sudjelovanje', 'Prijedlog ili peticija s potporom 10 % birača mora se razmotriti; 20 % birača može predložiti referendum.'],
    ['Procjena politike', 'Cilj, trošak, pravednost, provedivost, neželjene posljedice. Reci **kome** i **zašto**.'],
    ['Alternativa', 'Problem → cilj → mjera → provoditelj i novac → provjera → slaba strana.'],
  ],

  ciljevi: [
    ['Uspoređujem nadležnosti institucija vlasti i navodim primjere iz svakodnevnoga života.', ['PIG-12-003']],
    ['Tumačim prednosti i nedostatke primjera javnih politika.', ['PIG-09-005']],
    ['Predlažem obrazložena alternativna rješenja primjerima javnih politika.', ['PIG-09-006']],
  ],

  provjera: {
    datum: '2026-12-26',
    izvori: [
      ['Ustav Republike Hrvatske, pročišćeni tekst', 'https://www.zakon.hr/z/94/ustav-republike-hrvatske'],
      ['Zakon o lokalnoj i područnoj (regionalnoj) samoupravi, pročišćeni tekst', 'https://www.zakon.hr/z/132/zakon-o-lokalnoj-i-podrucnoj-(regionalnoj)-samoupravi'],
      ['Zakon o Gradu Zagrebu, pročišćeni tekst', 'https://www.zakon.hr/z/363/zakon-o-gradu-zagrebu'],
      ['Ministarstvo demografije i useljeništva: popis jedinica lokalne samouprave', 'https://demografijaimladi.gov.hr/UserDocsImages//Direktorij%202/Slike%20od%2013.2024/Dokumenti//Popis%20jedinica%20lokalne%20samouprave.pdf'],
    ],
  },
}

export default poglavlje
