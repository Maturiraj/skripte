// PIG-17 · Jednakost, diskriminacija i manjine. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski. Osobe i situacije u primjerima su izmišljene.
const poglavlje = {
  broj: 17,
  oznaka: 'PIG-17',
  naslov: 'Jednakost, diskriminacija i manjine',
  uvod: 'Prijateljica s izvrsnim životopisom ne dobije posao jer poslodavac „ne zapošljava mlade majke”. Tko za to odgovara: sud, Vlada ili i kolege koji su šutjeli? U ovom poglavlju razlikuješ tri razine odgovornosti za ljudska prava, prepoznaješ nepravedno postupanje i učiš kome se može obratiti.',
  trajanje: '45 min',

  dijagnostika: [
    { q: 'Što od navedenoga opisuje postupak, a ne samo mišljenje ili stav?', o: ['Učenik misli da su svi stariji ljudi spori.', 'Netko osjeća nelagodu prema došljacima.', 'Poslodavac odbija kandidata zbog dobi.', 'Susjeda vjeruje da dečki ne znaju kuhati.'], t: 2, exp: 'Odbijanje kandidata je postupak koji nekoga stavlja u nepovoljniji položaj. Ostalo su uvjerenja i stavovi.', lekcija: 'pojmovi' },
    { q: 'Tko u Hrvatskoj obavlja poslove središnjeg tijela za suzbijanje diskriminacije?', o: ['pučki pravobranitelj', 'predsjednik Republike', 'Ustavni sud', 'državni odvjetnik'], t: 0, exp: 'Tu mu zadaću daje Zakon o suzbijanju diskriminacije.', lekcija: 'zastita' },
    { q: 'Ministar podnese ostavku zbog lošeg stanja u ustanovama za koje je nadležan, iako nije prekršio zakon. Koja je to odgovornost?', o: ['kaznena', 'politička', 'imovinska', 'prekršajna'], t: 1, exp: 'Politička odgovornost veže se uz povjerenje i posljedice po dužnost, i bez kršenja zakona.', lekcija: 'odgovornost' },
    { q: 'Gdje su posebno uređena prava nacionalnih manjina?', o: ['u Zakonu o radu', 'u poslovniku svake škole', 'u statutima političkih stranaka', 'u ustavnom zakonu'], t: 3, exp: 'To je Ustavni zakon o pravima nacionalnih manjina, koji dopunjuju posebni zakoni.', lekcija: 'manjine' },
    { q: 'Što je stereotip?', o: ['kazna koju sud izriče za uvredu', 'pojednostavljena slika o svim članovima neke skupine', 'pravo manjine na vlastiti jezik', 'pritužba koju građanin šalje pravobranitelju'], t: 1, exp: 'Stereotip pripisuje ista obilježja svima u skupini i zanemaruje razlike među ljudima.', lekcija: 'pojmovi' },
  ],

  lekcije: [
    {
      id: 'odgovornost',
      naslov: 'Tri razine odgovornosti',
      pokriva: ['PIG-11-008'],
      blokovi: [
        { p: 'Ljudska prava ne štite se sama. Netko za njih mora **odgovarati**, a to može biti na tri razine. Razlikuješ ih po tri pitanja: koje je pravilo prekršeno, tko to procjenjuje i kakva je posljedica.' },
        { tablica: { zaglavlje: ['Razina', 'Mjerilo', 'Tko procjenjuje', 'Moguća posljedica'], redci: [
          ['**pravna**', 'Ustav, zakoni, međunarodni ugovori', 'sudovi i druga nadležna tijela', 'kazna, naknada štete, poništenje ili zabrana postupanja'],
          ['**politička**', 'povjerenje i obećanja nositelja vlasti', 'Sabor, predstavnička tijela, stranke, birači, javnost', 'opoziv, razrješenje, ostavka, gubitak izbora'],
          ['**moralna**', 'savjest i vrijednosti poput dostojanstva i poštenja', 'svatko sam i ljudi oko njega', 'grižnja savjesti, javna osuda, gubitak ugleda i povjerenja'],
        ] } },
        { p: '**Pravna odgovornost** ima propisan postupak i sankciju. Ustav kaže da je svatko tko se ogriješi o njegove odredbe o temeljnim pravima **osobno odgovoran** i da se ne može opravdati višim nalogom. Država, k tome, mora poštovati međunarodne ugovore o ljudskim pravima. Građani se, kad iskoriste domaća pravna sredstva, mogu obratiti i Europskom sudu za ljudska prava.' },
        { p: '**Političku odgovornost** nose ljudi i tijela koji upravljaju. Vlada, na primjer, odgovara Hrvatskom saboru. Takva odgovornost može postojati i kad zakon nije prekršen: dovoljno je da se prava slabo štite pa nositelj dužnosti izgubi povjerenje.' },
        { p: '**Moralnu odgovornost** ima svatko, i kad nema nikakvu dužnost. Ako gledaš kako se nekome u razredu rugaju i šutiš, zakon te možda neće kazniti. Ipak se možeš pitati jesi li mogao ili mogla pomoći.' },
        { kljuc: ['Jedan događaj, tri razine', 'Razine se ne isključuju. Isti postupak može biti protuzakonit (pravna), otvoriti pitanje povjerenja u dužnosnika (politička) i biti nepošten prema čovjeku (moralna).'] },
        { primjer: {
          id: 'pr-razine', pokriva: ['PIG-11-008'],
          q: 'U izmišljenom gradu gradska knjižnica preseljena je na drugi kat zgrade bez dizala, pa korisnici u invalidskim kolicima više ne mogu ući. Gradonačelnik je upozorenja zanemario. Razdvoji tri razine odgovornosti.',
          koraci: ['Pravna: propust da se osobama s invaliditetom prilagodbom omogući korištenje javno dostupnih resursa, bez nerazmjernog tereta, zakon smatra diskriminacijom. O tome može odlučivati sud.', 'Politička: gradonačelnik je upozoren i nije reagirao. Gradsko vijeće i građani mogu tražiti objašnjenje, a birači ga mogu ocijeniti na izborima.', 'Moralna: svi koji su za problem znali mogu se pitati jesu li poštovali dostojanstvo sugrađana i pokušali pomoći.'],
          odgovor: 'Pravna odgovornost mjeri se zakonom, politička povjerenjem u nositelja vlasti, a moralna savješću i vrijednostima. Ovdje se mogu pojaviti sve tri.',
        } },
        { provjera: { q: 'Zastupnik javno obeća zalagati se za pristupačnost škola, a zatim o tome više ne govori. Zakon nije prekršio. O kojoj odgovornosti ponajprije govorimo?', o: ['pravnoj', 'kaznenoj', 'političkoj', 'ni o jednoj'], t: 2, exp: 'Birači i javnost ocjenjuju drži li riječ. Posljedica može biti gubitak povjerenja i glasova.' } },
      ],
    },
    {
      id: 'pojmovi',
      naslov: 'Od stereotipa do nepravde',
      pokriva: ['PIG-11-009'],
      blokovi: [
        { p: '**Stereotip** je pojednostavljena slika koju pripisujemo svim članovima neke skupine. **Predrasuda** je stav stvoren unaprijed, bez dovoljno provjere, često praćen neugodnim osjećajem. **Diskriminacija** je postupanje kojim se netko po nekoj osnovi stavlja u nepovoljniji položaj.' },
        { tablica: { zaglavlje: ['Pojam', 'Gdje se vidi', 'Primjer'], redci: [
          ['stereotip', 'u slici o skupini', '„Svi stariji teško uče raditi na računalu.”'],
          ['predrasuda', 'u stavu i osjećaju', 'Ne želim u timu starijeg kolegu jer će mi sigurno smetati.'],
          ['diskriminacija', 'u postupku ili pravilu', 'Stariji radnik ne smije na tečaj samo zbog dobi.'],
        ] } },
        { p: 'Stereotip često hrani predrasudu, a predrasuda može dovesti do diskriminacije. To nije nužan slijed. Misao možeš provjeriti i promijeniti prije nego što postane postupak.' },
        { p: 'Ima i drugih oblika nepravednog i nehumanog postupanja: **uvredljivo nazivanje i ismijavanje**, **isključivanje** iz društva, **uznemiravanje**, **govor mržnje**, **nasilje** i **prisilni rad**. Ustav zabranjuje svaki oblik zlostavljanja i prisilni rad. Zabranjuje i poticanje na nasilje te na nacionalnu, rasnu ili vjersku mržnju i bilo koji oblik nesnošljivosti.' },
        { greske: ['„Stereotip koji zvuči pohvalno ne može štetiti.” I tada od čovjeka očekuje ponašanje samo zato što pripada skupini.', '„Svako različito postupanje je diskriminacija.” Zakon poznaje opravdane iznimke, na primjer privremene mjere koje pomažu skupini u nepovoljnijem položaju.', '„Bez loše namjere nema diskriminacije.” I naizgled neutralno pravilo može nekoga neopravdano staviti u nepovoljniji položaj.'] },
        { primjer: {
          id: 'pr-pojmovi', pokriva: ['PIG-11-009'],
          q: 'Trener kaže: „Cure se ne razumiju u taktiku.” Misli da će mu Lana samo smetati na dogovoru i ne dopušta joj da dođe. Prepoznaj stereotip, predrasudu i diskriminaciju.',
          koraci: ['Rečenica o svim djevojkama poopćuje: to je **stereotip**.', 'Unaprijed stvoren stav da će Lana smetati, bez provjere što zna, jest **predrasuda**.', 'Zabrana dolaska na dogovor postupak je koji Lanu po spolu stavlja u nepovoljniji položaj: to je **diskriminacija**.'],
          odgovor: 'Rečenica izražava stereotip, stav o Lani je predrasuda, a isključivanje s dogovora diskriminacija po spolu.',
        } },
        { provjera: { q: 'Kafić na vratima ističe da ne poslužuje osobe određene boje kože. Što je to?', o: ['samo stereotip', 'diskriminacija', 'dopuštena iznimka', 'politička odgovornost'], t: 1, exp: 'To je pravilo ponašanja koje ljude zbog boje kože lišava usluge. Zakon se primjenjuje i na pružanje usluga.' } },
      ],
    },
    {
      id: 'zastita',
      naslov: 'Zakon i pravobranitelji',
      pokriva: ['PIG-11-008', 'PIG-11-009'],
      blokovi: [
        { p: 'Po Ustavu svatko ima prava i slobode neovisno o osobnim obilježjima i svi su pred zakonom jednaki. **Zakon o suzbijanju diskriminacije** to razrađuje i vrijedi za državna i druga javna tijela te za sve pravne i fizičke osobe.' },
        { kljuc: ['Osnove diskriminacije u Zakonu', 'rasa, etnička pripadnost ili boja kože, spol, jezik, vjera, političko ili drugo uvjerenje, nacionalno ili socijalno podrijetlo, imovno stanje, članstvo u sindikatu, obrazovanje, društveni položaj, bračni ili obiteljski status, dob, zdravstveno stanje, invaliditet, genetsko naslijeđe, rodni identitet, izražavanje i spolna orijentacija'] },
        { tablica: { zaglavlje: ['Oblik', 'Ukratko'], redci: [
          ['izravna diskriminacija', 'po nekoj osnovi postupa se lošije nego s drugim u usporedivoj situaciji'],
          ['neizravna diskriminacija', 'naizgled neutralno pravilo stavlja neke u nepovoljniji položaj, a nije objektivno opravdano'],
          ['uznemiravanje', 'neželjeno ponašanje povezano s osnovom, koje povređuje dostojanstvo i stvara strah ili neprijateljsko, ponižavajuće ili uvredljivo okruženje'],
          ['poticanje na diskriminaciju', 'navođenje drugih da diskriminiraju'],
          ['segregacija', 'prisilno i sustavno razdvajanje ljudi po nekoj osnovi'],
        ] } },
        { p: '**Pučki pravobranitelj** opunomoćenik je Hrvatskog sabora za promicanje i zaštitu ljudskih prava. U radu je samostalan i neovisan. Može mu se podnijeti pritužba zbog nezakonitog ili nepravilnog rada javnih tijela, a po posebnim zakonima i u vezi s pravnim i fizičkim osobama. Kod diskriminacije daje obavijesti o pravima, ispituje prijave, uz pristanak stranaka provodi mirenje i upozorava javnost. Ne sudi: daje preporuke, mišljenja i upozorenja. U slučaju o kojem se već vodi sudski postupak u pravilu ne postupa.' },
        { tablica: { naslov: 'Posebni pravobranitelji', zaglavlje: ['Pravobranitelj', 'Područje'], redci: [
          ['za ravnopravnost spolova', 'jednakost i zabrana diskriminacije po spolu te s time povezanim osnovama'],
          ['za djecu', 'prava i interesi djece'],
          ['za osobe s invaliditetom', 'prava i interesi osoba s invaliditetom'],
        ] } },
        { p: 'Onaj tko smatra da je diskriminiran može tražiti i **sudsku zaštitu**: da sud utvrdi diskriminaciju, zabrani je ili otkloni, dosudi naknadu štete. U takvom postupku osoba mora diskriminaciju učiniti **vjerojatnom**, a tada druga strana mora dokazati da je nije bilo. To ne vrijedi u kaznenom i prekršajnom postupku. Zakon štiti i od **viktimizacije**: nitko ne smije proći lošije zato što je u dobroj vjeri prijavio diskriminaciju ili bio svjedok.' },
        { primjer: {
          id: 'pr-prijava', pokriva: ['PIG-11-008', 'PIG-11-009'],
          q: 'Oglas za posao prodavača traži „samo osobe mlađe od 30 godina”, bez ikakva obrazloženja. Marko ima 45 godina. Prepoznaj problem i predloži korake.',
          koraci: ['Osnova je **dob**, a područje zapošljavanje. Ako uvjet nema objektivno i razumno opravdanje, riječ je o izravnoj diskriminaciji.', 'Marko može sačuvati oglas i prepisku kao dokaze.', 'Može se obratiti pučkom pravobranitelju, a zaštitu prava može tražiti i na sudu. To je pravna razina odgovornosti.', 'Poslodavac ima i moralnu odgovornost: ljude treba procjenjivati po sposobnostima.'],
          odgovor: 'Riječ je o mogućoj diskriminaciji po dobi. Marko može prikupiti dokaze, obratiti se pučkom pravobranitelju i pokrenuti sudski postupak.',
        } },
        { provjera: { q: 'Škola sve obavijesti daje samo usmeno preko razglasa, pa ih gluhi učenik ne dobiva. Koji problem to najprije otvara?', o: ['Pravilo jednako za sve može neke dovesti u nepovoljniji položaj.', 'Nema problema jer svi slušaju isti razglas.', 'Riječ je samo o predrasudi učenika.', 'O tome odlučuju isključivo birači.'], t: 0, exp: 'Ista praksa nema isti učinak na sve. Potrebna je prilagodba, na primjer pisana obavijest.' } },
      ],
    },
    {
      id: 'manjine',
      naslov: 'Nacionalne manjine',
      pokriva: ['PIG-11-008', 'PIG-11-009'],
      blokovi: [
        { p: '**Nacionalna manjina**, prema Ustavnom zakonu o pravima nacionalnih manjina, skupina je hrvatskih državljana tradicionalno nastanjenih u Hrvatskoj. Imaju etnička, jezična, kulturna ili vjerska obilježja različita od drugih građana i žele ih očuvati. Ustav jamči ravnopravnost pripadnicima svih nacionalnih manjina. U Izvorišnim osnovama izrijekom ih navodi više od dvadeset, među njima Srbe, Talijane, Mađare, Čehe i Rome, i dodaje „i drugih”.' },
        { p: 'Prava su **individualna i kolektivna**: ostvaruju ih pojedinci, sami ili zajedno s drugima. Svaki državljanin **slobodno** se izjašnjava o pripadnosti manjini. Zabranjena je svaka diskriminacija zbog te pripadnosti.' },
        { tablica: { zaglavlje: ['Pravo', 'Što znači u praksi'], redci: [
          ['jezik i pismo', 'slobodna uporaba privatno i javno'],
          ['službena uporaba jezika i pisma', 'ravnopravno s hrvatskim, na primjer gdje manjina čini najmanje trećinu stanovnika općine ili grada'],
          ['odgoj i obrazovanje', 'nastava na jeziku i pismu manjine, uz obvezu učenja hrvatskog'],
          ['kultura i informiranje', 'udruge i ustanove, mediji i programi na jeziku manjine'],
          ['zastupljenost', 'zastupnici u Saboru (najmanje pet, najviše osam) te zastupljenost u lokalnim i područnim tijelima uz zakonske uvjete'],
          ['vijeća i predstavnici', 'u općinama, gradovima i županijama koje ispunjavaju uvjete, biraju se na četiri godine'],
        ] } },
        { p: 'Na državnoj razini djeluje i **Savjet za nacionalne manjine**. Sama prava na papiru nisu dovoljna: tijela ih moraju provoditi (pravna razina), vlast za to osigurati uvjete i odgovarati javnosti (politička), a svi mi graditi poštovanje (moralna).' },
        { primjer: {
          id: 'pr-manjine', pokriva: ['PIG-11-008', 'PIG-11-009'],
          q: 'Učenik u razredu ismijava naglasak i prezime kolegice koja pripada nacionalnoj manjini. Drugi se smiju, a razrednik to čuje i ne reagira. Analiziraj situaciju.',
          koraci: ['Postupak je ismijavanje povezano s jezikom i podrijetlom. Ako je kolegici neželjeno i stvara ponižavajuće okruženje, to je **uznemiravanje**.', 'Pravna razina: zakon zabranjuje uznemiravanje, a škola mora zaštititi učenicu.', 'Moralna razina: odgovornost nose i oni koji se smiju, iako nisu počeli.', 'Razrednik ima i profesionalnu obvezu reagirati: prekinuti ismijavanje, razgovarati i uključiti stručnu službu.'],
          odgovor: 'Riječ je o mogućem uznemiravanju. Šutnja odraslih i vršnjaka ne uklanja nepravdu, nego je olakšava.',
        } },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Ustav Republike Hrvatske; Zakon o suzbijanju diskriminacije (NN 85/08, 112/12); Ustavni zakon o pravima nacionalnih manjina (NN 155/02, 47/10, 80/10, 93/11); Zakon o pučkom pravobranitelju (NN 76/12); Zakon o ravnopravnosti spolova (NN 82/08, 69/17); Zakon o pravobranitelju za djecu (NN 73/17); Zakon o pravobranitelju za osobe s invaliditetom (NN 107/07). Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'vj-razine', vrsta: 'razvrstaj', naslov: 'Koja je to odgovornost?', pokriva: ['PIG-11-008'],
      q: 'Razvrstaj svaku posljedicu prema razini odgovornosti na koju se ponajprije odnosi.',
      skupine: ['pravna', 'politička', 'moralna'],
      stavke: [
        ['Sud dosudi naknadu štete diskriminiranoj radnici.', 0, 'O šteti odlučuje sud na temelju zakona.'],
        ['Predstavničko tijelo i birači izgube povjerenje u načelnika.', 1, 'Riječ je o povjerenju u nositelja vlasti.'],
        ['Učenik osjeća krivnju jer nije stao uz prijatelja.', 2, 'Mjerilo je vlastita savjest, a ne propisana sankcija.'],
        ['Zastupnik zbog zanemarenih obećanja ne bude ponovno izabran.', 1, 'Birači na izborima ocjenjuju njegov rad.'],
        ['Počinitelj nasilja kazni se nakon sudskog postupka.', 0, 'Kazna se izriče u zakonom propisanom postupku.'],
        ['Susjedi osude čovjeka koji nije htio pomoći staroj gospođi.', 2, 'Osuda okoline temelji se na vrijednostima poput solidarnosti.'],
      ],
    },
    {
      id: 'vj-pojmovi', vrsta: 'razvrstaj', naslov: 'Misao, stav ili postupak?', pokriva: ['PIG-11-009'],
      q: 'Razvrstaj primjere. Pitaj se: je li riječ o slici o skupini, stavu prema nekome ili postupku?',
      skupine: ['stereotip', 'predrasuda', 'diskriminacija'],
      stavke: [
        ['„Ljudi sa sela ne snalaze se s tehnologijom.”', 0, 'Ista se osobina pripisuje cijeloj skupini.'],
        ['Unaprijed osjećam nepovjerenje prema novom susjedu jer je druge vjere.', 1, 'Stav i osjećaj nastali su prije upoznavanja osobe.'],
        ['Stanodavac odbija najmoprimca zbog njegova nacionalnog podrijetla.', 2, 'Osoba zbog osnove ne dobiva stan, dakle riječ je o postupku.'],
        ['„Sve starije osobe žive u prošlosti.”', 0, 'Rečenica briše razlike među starijim ljudima.'],
        ['Poslodavka ne promiče radnicu zato što je trudna.', 2, 'Radnica je postupkom stavljena u nepovoljniji položaj.'],
        ['Ne želim sjediti s novim učenikom jer sam siguran da će biti neugodan.', 1, 'Sud o učeniku donesen je bez ikakve provjere.'],
      ],
    },
    {
      id: 'vj-koraci', vrsta: 'poredaj', naslov: 'Od primjedbe do odgovora', pokriva: ['PIG-11-008', 'PIG-11-009'],
      q: 'Radnica sumnja da je zbog vjere isključena s edukacije. Poredaj korake razumnim redoslijedom za slučaj kad se prvo pokušava riješiti bez suda.',
      niz: [
        'Zapiše što se dogodilo, kada i tko je bio prisutan.',
        'Usporedi kako se postupalo s drugim radnicima u sličnom položaju.',
        'Obrati se poslodavcu ili pučkom pravobranitelju s opisom i dokazima.',
        'Pravobranitelj ispita prijavu i predloži daljnje radnje, na primjer mirenje.',
        'Ako problem ostane neriješen, radnica traži sudsku zaštitu.',
      ],
      exp: 'Najprije se bilježe činjenice, a zatim se provjerava postoji li nejednako postupanje. Ovaj redoslijed nije zakonska obveza: sudu se može obratiti i bez prethodne prijave pravobranitelju, a pritom treba paziti na rokove.',
    },
    {
      id: 'vj-analiza', vrsta: 'otvoreni', naslov: 'Tri razine na jednom slučaju', pokriva: ['PIG-11-008'],
      q: 'Izmišljeni slučaj: županija godinama ne osigurava pristupačan prijevoz učenicima u kolicima, iako je na to upozorena. Objasni razliku pravne, političke i moralne odgovornosti na tom primjeru.',
      kriteriji: ['Za pravnu razinu navodi propis ili pravo i tijelo koje može odlučivati.', 'Za političku razinu navodi nositelje vlasti i pitanje povjerenja ili izbora.', 'Za moralnu razinu navodi vrijednost ili savjest, a ne propisanu kaznu.'],
      ogledni: 'Pravno se ispituje je li uskraćivanjem prilagodbe povrijeđeno pravo na jednako postupanje. O tome može odlučivati sud, a prijavu može ispitati nadležni pravobranitelj. Politički, župan i županijska skupština odgovaraju građanima jer su za upozorenja znali, pa mogu izgubiti povjerenje i glasove. Moralno, svi koji su mogli pomoći trebaju se pitati jesu li poštovali dostojanstvo i solidarnost prema tim učenicima.',
    },
    {
      id: 'vj-primjeri', vrsta: 'otvoreni', naslov: 'Uoči nepravdu', pokriva: ['PIG-11-009'],
      q: 'Opiši jedan izmišljeni primjer nepravednog postupanja iz škole, na radu ili na internetu. Imenuj oblik i osnovu te predloži kako reagirati. Ne koristi stvarna imena ni uvredljive izraze.',
      kriteriji: ['Primjer sadržava konkretan postupak, a ne samo mišljenje.', 'Imenuje osnovu, na primjer dob, spol, invaliditet ili podrijetlo.', 'Imenuje oblik, na primjer izravna ili neizravna diskriminacija ili uznemiravanje.', 'Predlaže sigurnu reakciju: potporu osobi, dokaze i obraćanje nadležnima.'],
      ogledni: 'U razrednoj grupi nekoliko učenika više puta šalje poruke kojima se ruga kolegi zbog mucanja. Osnova može biti zdravstveno stanje ili invaliditet, a oblik uznemiravanje. Treba podržati kolegu, ne prosljeđivati poruke, sačuvati ih kao dokaz i obavijestiti razrednika ili stručnu službu. Ako škola ne reagira, roditelji se mogu obratiti pravobranitelju za djecu.',
    },
  ],

  kviz: [
    { q: 'Po čemu se pravna odgovornost najjasnije razlikuje od moralne?', o: ['Odnosi se samo na dužnosnike.', 'Temelji se na propisima i ima propisan postupak.', 'Procjenjuje je isključivo savjest.', 'Posljedica joj je uvijek gubitak izbora.'], t: 1, pokriva: ['PIG-11-008'], exp: 'Pravna odgovornost utvrđuje se prema propisima, pred nadležnim tijelom i s propisanim posljedicama.' },
    { q: 'Vlada odgovara Saboru za svoj rad na zaštiti prava. Koja se razina time ističe?', o: ['moralna', 'imovinska', 'politička', 'roditeljska'], t: 2, pokriva: ['PIG-11-008'], exp: 'Sabor nadzire Vladu i može joj uskratiti povjerenje. To je politička odgovornost.' },
    { q: 'Prolaznik ne pomogne uplakanom djetetu koje traži roditelje i kasnije mu je žao. Što to najizravnije pokazuje?', o: ['moralnu odgovornost', 'političku odgovornost', 'neizravnu diskriminaciju', 'udružnu tužbu'], t: 0, pokriva: ['PIG-11-008'], exp: 'Žaljenje proizlazi iz savjesti i vrijednosti, a ne iz političke dužnosti.' },
    { q: 'Koja tvrdnja o trima razinama odgovornosti vrijedi?', o: ['Isti događaj smije se procjenjivati samo na jednoj razini.', 'Politička postoji jedino kad sud donese presudu.', 'Moralna vrijedi samo za one koji imaju javnu dužnost.', 'Isti događaj može otvoriti sve tri razine.'], t: 3, pokriva: ['PIG-11-008'], exp: 'Razine imaju različita mjerila i posljedice, ali se ne isključuju.' },
    { q: 'Rečenica „Svi tinejdžeri su neodgovorni” primjer je', o: ['stereotipa.', 'segregacije.', 'viktimizacije.', 'mirenja.'], t: 0, pokriva: ['PIG-11-009'], exp: 'Cijeloj se skupini pripisuje ista osobina, bez obzira na pojedinca.' },
    { q: 'Što je neizravna diskriminacija?', o: ['uvreda izrečena nekome iza leđa', 'naizgled neutralno pravilo s neopravdano nepovoljnim učinkom', 'svako pravilo koje vrijedi za sve ljude', 'privremena mjera pomoći skupini u težem položaju'], t: 1, pokriva: ['PIG-11-009'], exp: 'Pravilo izgleda jednako za sve, ali neke po zaštićenoj osnovi stavlja u nepovoljniji položaj bez objektivnog opravdanja.' },
    { q: 'Koja je od navedenih osnova izrijekom u Zakonu o suzbijanju diskriminacije?', o: ['omiljeni sportski klub', 'ocjena iz matematike', 'članstvo u sindikatu', 'vrsta mobitela'], t: 2, pokriva: ['PIG-11-009'], exp: 'Zakon izrijekom navodi članstvo u sindikatu kao jednu od osnova diskriminacije.' },
    { q: 'Što pučki pravobranitelj može učiniti kod prijave diskriminacije?', o: ['osuditi počinitelja na kaznu zatvora', 'ukinuti zakon koji smatra nepravednim', 'razriješiti voditelja ustanove', 'ispitati prijavu i dati preporuku'], t: 3, pokriva: ['PIG-11-008', 'PIG-11-009'], exp: 'Pravobranitelj ispituje, daje preporuke i upozorenja, ali ne sudi i ne ukida zakone.' },
    { q: 'Kojem se posebnom pravobranitelju može obratiti osoba zbog kršenja prava djeteta?', o: ['pravobranitelju za djecu', 'pravobranitelju za potrošače', 'pravobranitelju za sport', 'pravobranitelju za medije'], t: 0, pokriva: ['PIG-11-008', 'PIG-11-009'], exp: 'Posebni pravobranitelj za djecu štiti i promiče prava i interese djece.' },
    { q: 'Učenici jedne etničke skupine prisilno su i sustavno odvojeni od ostalih. Kako Zakon to naziva?', o: ['mirenje', 'segregacija', 'viktimizacija', 'kulturna autonomija'], t: 1, pokriva: ['PIG-11-009'], exp: 'Segregacija je prisilno i sustavno razdvajanje ljudi po nekoj od zakonskih osnova.' },
    { q: 'Tko se, prema Ustavnom zakonu, izjašnjava o pripadnosti nacionalnoj manjini?', o: ['matični ured prema prezimenu', 'vijeće manjine umjesto pojedinca', 'svaki državljanin sam i slobodno', 'škola prema jeziku kojim učenik govori'], t: 2, pokriva: ['PIG-11-009'], exp: 'Izjašnjavanje o pripadnosti osobno je i slobodno pravo. Nitko ga ne smije određivati umjesto čovjeka.' },
    { q: 'Općina ne provodi pravo manjine koje joj jamči zakon. Što je primjer pravne razine zaštite?', o: ['grižnja savjesti općinskih službenika', 'slabiji izborni rezultat načelnika', 'negodovanje mještana na trgu', 'postupak pred nadležnim tijelom ili sudom'], t: 3, pokriva: ['PIG-11-008'], exp: 'Pravna zaštita traži se u propisanom postupku pred nadležnim tijelom ili sudom.' },
  ],

  kartice: [
    ['pravna odgovornost', 'odgovornost prema propisima, s propisanim postupkom i posljedicama'],
    ['politička odgovornost', 'odgovornost nositelja vlasti Saboru, predstavničkim tijelima, biračima i javnosti'],
    ['moralna odgovornost', 'odgovornost prema savjesti i vrijednostima, koju ima svatko'],
    ['stereotip', 'pojednostavljena slika pripisana svim članovima neke skupine'],
    ['predrasuda', 'unaprijed stvoren i nedovoljno provjeren stav o osobi ili skupini'],
    ['izravna diskriminacija', 'nepovoljnije postupanje po nekoj osnovi nego s drugim u usporedivoj situaciji'],
    ['neizravna diskriminacija', 'naizgled neutralno pravilo s neopravdano nepovoljnim učinkom na neke'],
    ['segregacija', 'prisilno i sustavno razdvajanje ljudi po nekoj osnovi'],
    ['viktimizacija', 'lošiji položaj osobe zato što je prijavila diskriminaciju ili sudjelovala u postupku'],
    ['pučki pravobranitelj', 'opunomoćenik Sabora za ljudska prava i središnje tijelo za suzbijanje diskriminacije'],
    ['posebni pravobranitelji', 'za ravnopravnost spolova, za djecu i za osobe s invaliditetom'],
    ['nacionalna manjina', 'tradicionalno nastanjena skupina hrvatskih državljana s posebnim obilježjima koja želi očuvati'],
  ],

  sazetak: [
    ['Tri razine', '**Pravna**: propisi, sudovi i sankcije. **Politička**: povjerenje, razrješenje, izbori. **Moralna**: savjest i vrijednosti. Isti događaj može otvoriti sve tri.'],
    ['Misao i postupak', 'Stereotip je slika o skupini, predrasuda unaprijed stvoren stav, a diskriminacija postupanje kojim se nekoga stavlja u nepovoljniji položaj.'],
    ['Oblici', 'Izravna i neizravna diskriminacija, uznemiravanje, poticanje na diskriminaciju i segregacija.'],
    ['Zaštita', 'Pučki pravobranitelj i posebni pravobranitelji (spolovi, djeca, osobe s invaliditetom) te sudovi. Pravobranitelji ne sude.'],
    ['Manjine', 'Ustavni zakon jamči jezik i pismo, obrazovanje, kulturu, informiranje i zastupljenost, uz zakonske uvjete.'],
  ],

  ciljevi: [
    ['Razlikujem pravnu, političku i moralnu odgovornost u zaštiti ljudskih prava.', ['PIG-11-008']],
    ['Uočavam stereotipe, predrasude, diskriminaciju i drugo nepravedno postupanje.', ['PIG-11-009']],
    ['Na konkretnom slučaju određujem tko i kako može reagirati.', ['PIG-11-008', 'PIG-11-009']],
  ],

  provjera: {
    datum: '2026-12-26',
    izvori: [
      ['Ustav Republike Hrvatske', 'https://www.zakon.hr/z/94/ustav-republike-hrvatske'],
      ['Zakon o suzbijanju diskriminacije', 'https://www.zakon.hr/z/490/zakon-o-suzbijanju-diskriminacije'],
      ['Ustavni zakon o pravima nacionalnih manjina', 'https://www.zakon.hr/z/295/ustavni-zakon-o-pravima-nacionalnih-manjina'],
      ['Zakon o pučkom pravobranitelju', 'https://www.zakon.hr/z/128/zakon-o-puckom-pravobranitelju'],
      ['Zakon o ravnopravnosti spolova', 'https://www.zakon.hr/z/388/zakon-o-ravnopravnosti-spolova'],
      ['Zakon o pravobranitelju za djecu', 'https://www.zakon.hr/z/264/zakon-o-pravobranitelju-za-djecu'],
      ['Zakon o pravobranitelju za osobe s invaliditetom', 'https://www.zakon.hr/z/915/zakon-o-pravobranitelju-za-osobe-s-invaliditetom'],
    ],
  },
}

export default poglavlje
