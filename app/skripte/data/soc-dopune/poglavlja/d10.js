// S-D10 · Društvena struktura, položaji i uloge. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski. Osobe, mjesta i ustanove u primjerima su izmišljene.
const STR = ['SOC-11-012', 'SOC-11-016']
const ULOGE = ['SOC-11-013']
const POL = ['SOC-11-017']

const poglavlje = {
  broj: 10,
  oznaka: 'S-D10',
  naslov: 'Društvena struktura, položaji i uloge',
  uvod: 'U školi se ljudi svake godine mijenjaju, a ipak se zna tko predaje, tko uči, tko vodi ustanovu i što tko od koga smije očekivati. Taj trajniji raspored odnosa sociolozi nazivaju društvenom strukturom. U ovom poglavlju učiš od čega je sastavljena, po čemu se položaj razlikuje od uloge, koje uloge razlikujemo i zašto se očekivanja ponekad sudaraju.',
  trajanje: '60 min',

  dijagnostika: [
    { q: 'Što najbolje opisuje društvenu strukturu?', o: ['popis osoba koje trenutačno žive na istom mjestu', 'relativno trajan i uređen sklop odnosa u društvu', 'skup osobina po kojima se pojedinci razlikuju', 'jedan događaj koji okupi mnogo sudionika'], t: 1, exp: 'Struktura je obrazac odnosa koji traje i kad se ljudi u njemu izmijene.', lekcija: 'struktura' },
    { q: 'Što je od navedenoga društveni položaj?', o: ['strpljivo objašnjavanje gradiva', 'redovito pisanje zadaće', 'trener mladeži', 'tješenje rasplakanoga djeteta'], t: 2, exp: '„Trener mladeži” je mjesto koje netko zauzima. Ostalo su ponašanja.', lekcija: 'polozaj' },
    { q: 'Na koje pitanje odgovara pojam društvene uloge?', o: ['Što se očekuje od osobe na određenom položaju?', 'Koliko novca osoba ima na svojem računu?', 'Kakav je urođeni temperament neke osobe?', 'Koliko ljudi živi u nekom naselju?'], t: 0, exp: 'Uloga je skup očekivanih ponašanja vezanih uz položaj.', lekcija: 'uloga' },
    { q: 'Kako nazivamo sve odnose uloga koji pripadaju jednom položaju?', o: ['sukob uloga', 'krovni položaj', 'društvena institucija', 'skup uloga'], t: 3, exp: 'Jedan položaj, primjerice nastavnički, vodi prema više partnera: učenicima, roditeljima, kolegama.', lekcija: 'vrste' },
    { q: 'Smjena na poslu preklapa se s roditeljskim sastankom. Što se sudara?', o: ['dva društva', 'očekivanja dvaju položaja', 'dvije institucije iste osobe', 'pripisani i urođeni položaj'], t: 1, exp: 'Zahtjevi položaja zaposlene osobe i položaja roditelja traže istu večer.', lekcija: 'sukobi' },
  ],

  lekcije: [
    {
      id: 'struktura',
      naslov: 'Od čega je sastavljena društvena struktura',
      pokriva: [...STR],
      blokovi: [
        { p: '**Društvena struktura** relativno je trajan i uređen sklop odnosa među dijelovima društva. „Relativno trajan” znači da se može mijenjati, ali ne nestaje čim netko ode. Kad maturanti završe školu, dolaze novi učenici, a odnos nastavnik – učenik ostaje.' },
        { p: 'Struktura se ne vidi kao zgrada. Prepoznajemo je po **ponavljanju**: ljudi na istim mjestima u sličnim se prilikama ponašaju slično i jedni od drugih očekuju slične stvari.' },
        { tablica: { naslov: 'Sastavnice društvene strukture', zaglavlje: ['Sastavnica', 'Što je', 'Primjer iz školstva'], redci: [
          ['položaj', 'mjesto koje netko zauzima u odnosima s drugima', 'učenica, razrednik, ravnateljica'],
          ['uloga', 'ponašanje koje se očekuje od osobe na položaju', 'od razrednika se očekuje da prati izostanke'],
          ['društvena skupina', 'ljudi koji su u međusobnim odnosima i osjećaju pripadnost', 'razredni odjel, školski zbor'],
          ['organizacija', 'namjerno osnovana cjelina s ciljevima, pravilima i podjelom poslova', 'jedna određena gimnazija'],
          ['institucija', 'ustaljen sustav normi i položaja kojim društvo uređuje neku važnu potrebu', 'obrazovanje'],
        ] } },
        { p: 'Sastavnice povezuju **norme** i **vrijednosti**. Vrijednost govori što se smatra poželjnim (znanje), a norma kako treba postupati (ne prepisuj na ispitu). One određuju što se očekuje od pojedinog položaja i zašto se to očekivanje smatra opravdanim.' },
        { p: 'Sastavnice su **ugniježđene i povezane**, a ne samo poredane jedna uz drugu. Uz položaje se vežu uloge. Povezani položaji i uloge tvore skupine i organizacije. Organizacije djeluju unutar institucija. Promjena jedne sastavnice zato često povlači druge: kad škola uvede nastavu na daljinu, mijenja se i ono što se očekuje od nastavnika, učenika i roditelja.' },
        { kljuc: ['Institucija nije zgrada', '**Obrazovanje**, obitelj ili zdravstvo su institucije: ustaljeni načini zadovoljavanja potreba. Određena škola ili bolnica **organizacija** je unutar institucije. U svakodnevnom govoru i nju zovemo ustanovom ili institucijom, ali sociološki pojmovi ih razlikuju.'] },
        { p: 'Struktura **ograničava i omogućuje**. Pravila sata ne dopuštaju da svatko govori kad poželi, ali upravo zato pitanje može biti saslušano. Ljudi nisu puki izvršitelji: svojim postupcima strukturu održavaju, ali je i mijenjaju.' },
        { primjer: {
          id: 'pr-struktura', pokriva: [...STR],
          q: 'Izmišljeni primjer. „U Domu zdravlja Vrbik rade liječnica Sanja i medicinski tehničar Goran. Tim obiteljske medicine svakog ponedjeljka dogovara kućne posjete. Od liječnice se očekuje da čuva povjerljive podatke. Sve to dio je zdravstvenog sustava.” Izdvoji sastavnice društvene strukture i pokaži kako su povezane.',
          koraci: ['Položaji su mjesta u odnosima: liječnica i medicinski tehničar. Sanja i Goran osobe su koje ih zauzimaju, pa njihova imena nisu sastavnice.', 'Uloga je očekivano ponašanje: čuvanje povjerljivih podataka. To je ujedno i norma.', 'Tim je skupina ljudi koji surađuju, a Dom zdravlja Vrbik organizacija s ciljem i podjelom poslova.', 'Zdravstvo je institucija, ustaljen način na koji društvo skrbi o zdravlju.'],
          odgovor: 'Liječnički i tehničarski položaj nose uloge; osobe na njima čine tim unutar organizacije (Dom zdravlja), koja djeluje u instituciji zdravstva. Norma povjerljivosti uređuje odnose, a počiva na vrijednostima zdravlja i privatnosti.',
        } },
        { greske: ['„Struktura je broj stanovnika prema dobi.” To je demografski sastav. Društvena struktura u ovom smislu govori o položajima, ulogama i odnosima.', '„Kad ode ravnatelj, nestane ravnateljski položaj.” Odlazi osoba, a položaj ostaje i popunit će ga netko drugi.', '„Struktura se nikad ne mijenja.” Trajna je samo relativno.'] },
        { provjera: { q: 'Zašto nogometni klub ostaje isti klub iako su se svi igrači izmijenili?', o: ['Jer igrači imaju jednake osobine ličnosti.', 'Jer klub nema nikakva pravila ni ciljeve.', 'Jer položaji, uloge i pravila nadživljavaju osobe.', 'Jer su novi igrači rodbina prijašnjih igrača.'], t: 2, exp: 'Organizaciju održavaju položaji (vratar, trener, predsjednik), očekivanja i pravila, a ne određene osobe.' } },
      ],
    },
    {
      id: 'polozaj',
      naslov: 'Društveni položaj: mjesto u mreži odnosa',
      pokriva: [...POL],
      blokovi: [
        { p: '**Društveni položaj** mjesto je koje osoba zauzima u odnosima s drugima: kći, učenik, vozačica autobusa, predsjednik udruge. U mnogim se udžbenicima naziva i **status**. Pazi: riječ *status* katkad znači i **ugled**. U ovom poglavlju položaj ne znači „visoko mjesto”; i prvašić i ministrica imaju položaj.' },
        { p: 'Položaj dobiva smisao u odnosu prema drugim položajima. Nema nastavnika bez učenika, liječnice bez pacijenata ni prodavača bez kupaca. S položajem dolaze **prava i dužnosti**.' },
        { autor: { ime: 'Ralph Linton', razdoblje: '1893–1953', djelo: '*The Study of Man* (*Proučavanje čovjeka*, 1936.)', teza: 'Položaj je mjesto u obrascu odnosa, sklop prava i dužnosti, a uloga je njegova dinamična strana: ostvarivanje tih prava i dužnosti.', pojmovi: ['pripisani položaj', 'postignuti položaj', 'uloga'], prigovor: 'Oštra podjela na pripisano i postignuto zanemaruje koliko podrijetlo utječe na ono što osoba može postići.' } },
        { tablica: { zaglavlje: ['Vrsta položaja', 'Kako se stječe', 'Primjeri'], redci: [
          ['pripisani', 'dodjeljuje se rođenjem ili okolnostima, bez obzira na zalaganje', 'kći, unuk, maloljetna osoba'],
          ['postignuti', 'stječe se izborom, trudom ili ispunjavanjem uvjeta', 'studentica, zidar, kapetan momčadi'],
        ] } },
        { p: 'Granica nije uvijek oštra. Na postignuti položaj utječu i okolnosti u kojima netko odrasta. Kad jedan položaj u očima drugih **zasjeni sve ostale**, nazivamo ga **krovnim** (glavnim) položajem: poznatu sportašicu i u ljekarni ponajprije vide kao sportašicu.' },
        { savjet: ['Test imenice', 'Položaj obično možeš upisati u rečenicu „Ona je ___” ili „On je ___”: sestra, knjižničar, blagajnik. Ulogu opisuješ glagolima: brine se, posuđuje knjige, naplaćuje. Test je pomoć, a ne dokaz: opis „dobar slušač” govori o ponašanju, ne o položaju.'] },
        { primjer: {
          id: 'pr-polozaj', pokriva: [...POL],
          q: 'Izmišljeni primjer. „Lana (17) učenica je trećeg razreda, starija sestra i kapetanica odbojkaške momčadi. Prije treninga priprema mrežu i bodri suigračice.” Izdvoji položaje, odredi jesu li pripisani ili postignuti i izdvoji jednu ulogu.',
          koraci: ['Potraži mjesta koja Lana zauzima: učenica, sestra, kapetanica.', '„Starija sestra” određena je rođenjem, pa je pripisani položaj.', 'Kapetanica i učenica trećeg razreda položaji su do kojih se dolazi izborom i ispunjavanjem uvjeta, pa ih ubrajamo u postignute.', 'Bodrenje suigračica i priprema mreže ponašanja su koja se od nje očekuju kao od kapetanice: to je uloga.'],
          odgovor: 'Položaji: učenica i kapetanica (postignuti), sestra (pripisani). Uloga kapetanice obuhvaća bodrenje suigračica i pripremu za trening. Broj 17 podatak je o dobi iz kojega slijedi pripisani položaj maloljetne osobe.',
        } },
        { greske: ['„Položaj imaju samo važne ili bogate osobe.” Svaka osoba zauzima više položaja.', '„Pripisani položaj dodjeljuje šef.” Pripisan je onaj koji ne ovisi o osobnom zalaganju. Imenovanje za voditeljicu na temelju rada postignuti je položaj.'] },
        { provjera: { q: 'Koji je od navedenih položaja pripisan?', o: ['unuk', 'sveučilišna profesorica', 'predsjednik razreda', 'diplomirani ekonomist'], t: 0, exp: 'Unukom se postaje rođenjem (ili posvojenjem), bez vlastitoga zalaganja. Do ostalih se položaja dolazi izborom i uvjetima.' } },
      ],
    },
    {
      id: 'uloga',
      naslov: 'Uloga i po čemu se razlikuje od položaja',
      pokriva: [...POL, ...ULOGE],
      blokovi: [
        { p: '**Društvena uloga** skup je ponašanja, prava i obveza koje drugi očekuju od osobe na određenom položaju. Položaj kaže **tko si u odnosu**, a uloga **što se od tebe u njemu očekuje**. Položaj zauzimamo, a ulogu **igramo** ili izvršavamo.' },
        { usporedba: { zaglavlje: ['Pitanje', 'Položaj', 'Uloga'], redci: [
          ['Što je?', 'mjesto u društvenoj strukturi', 'očekivano ponašanje vezano uz to mjesto'],
          ['Na što odgovara?', 'Tko je ta osoba u odnosu?', 'Što se od nje očekuje?'],
          ['Primjer', 'liječnica', 'pregledava, objašnjava nalaz, čuva povjerljivost'],
          ['Drugi primjer', 'kupac', 'čeka u redu, plaća robu'],
        ] } },
        { p: 'Očekivanja se uče **socijalizacijom**: promatranjem, poukom, pohvalama i kritikama. Neka su zapisana (ugovor o radu, kućni red), a mnoga se podrazumijevaju. Uloge su uglavnom **uzajamne**: ono što je dužnost jedne strane često je pravo druge. Nastavnik treba obrazložiti ocjenu, a učenica ima pravo čuti obrazloženje.' },
        { p: 'Razlikujemo **očekivanu ulogu** i **ostvarenu ulogu** (stvarno ponašanje). Dvije osobe na istom položaju neće se ponašati jednako: jedan trener viče, drugi mirno objašnjava. Očekivanja ostavljaju prostor za osobni stil, ali ne neograničen. Kršenje očekivanja može izazvati **sankciju**, od prijekornoga pogleda do otkaza.' },
        { kljuc: ['Uloga nije gluma', 'U sociologiji „igrati ulogu” **ne znači pretvarati se**. Osoba koja iskreno njeguje bolesnoga roditelja također ispunjava ulogu.'] },
        { primjer: {
          id: 'pr-uloga', pokriva: [...POL, ...ULOGE],
          q: 'Izmišljeni primjer. „Marin je konobar. Gostima preporučuje jela i točno izdaje račun. Često i zviždi dok nosi pladanj.” Što je položaj, što uloga, a što Marinova osobna navika?',
          koraci: ['Mjesto u odnosu prema gostima i poslodavcu jest „konobar”: to je položaj.', 'Za svako ponašanje pitaj očekuje li ga se od bilo koga na tom položaju.', 'Posluživanje, savjet o jelima i izdavanje točnog računa očekuju se od konobara.', 'Zviždanje nije očekivanje vezano uz položaj, nego osobni stil.'],
          odgovor: 'Položaj je konobar; uloga obuhvaća preporučivanje jela, posluživanje i točno izdavanje računa; zviždanje je osobna navika.',
        } },
        { greske: ['„Uloga i položaj dva su naziva za isto.” Položaj je mjesto, uloga očekivanje koje uz to mjesto ide.', '„Sve što osoba čini na poslu dio je uloge.” Uloga obuhvaća očekivana ponašanja, a ne svaku slučajnu naviku.'] },
        { provjera: { q: 'Koja rečenica opisuje ulogu, a ne položaj?', o: ['Ivka je članica vatrogasnog društva.', 'Od Ivke se očekuje da dođe na uzbunu.', 'Ivka je majka dvoje školske djece.', 'Ivka je blagajnica planinarske udruge.'], t: 1, exp: 'Jedina govori o očekivanom ponašanju. Ostale imenuju mjesto koje Ivka zauzima.' } },
      ],
    },
    {
      id: 'vrste',
      naslov: 'Kako razlikujemo uloge',
      pokriva: [...ULOGE],
      blokovi: [
        { p: 'Uloge najprije razlikujemo **po položaju** iz kojega proizlaze: roditeljska, učenička, radna, prijateljska. Ista osoba tijekom dana prelazi iz jedne u drugu, a ponašanje koje je primjereno u jednoj (šala s prijateljima) u drugoj može biti neprimjereno (usmeni ispit).' },
        { p: 'No nijedan položaj ne donosi samo jedan odnos. **Skup uloga** (engl. *role-set*) cjelina je odnosa uloga koje osoba ima na jednom položaju. Razrednica se prema **učenicima**, **roditeljima**, **kolegama** i **ravnatelju** ponaša u skladu s različitim očekivanjima, a sve to pripada jednom, razredničkom položaju.' },
        { autor: { ime: 'Robert K. Merton', razdoblje: '1910–2003', djelo: '„The Role-Set” („Skup uloga”, 1957.)', teza: 'Uz jedan položaj ne ide samo jedna uloga, nego niz odnosa s različitim partnerima, čija se očekivanja mogu razlikovati.', pojmovi: ['skup uloga', 'skup položaja'], prigovor: 'Interakcionisti dodaju da ljudi uloge ne preuzimaju gotove, nego ih u susretu s drugima i sami oblikuju.' } },
        { tablica: { naslov: 'Tri načina razlikovanja', zaglavlje: ['Kriterij', 'Jedna strana', 'Druga strana'], redci: [
          ['kako se stječe položaj uz koji ide uloga', 'uloga uz pripisani položaj: unuka', 'uloga uz postignuti položaj: odvjetnik'],
          ['koliko je propisana', '**formalna**: određena pravilima, npr. dežurni profesor', '**neformalna**: nastala u odnosima, npr. onaj tko u društvu miri posvađane'],
          ['očekivanje i ponašanje', '**očekivana**: kako bi trebalo postupati', '**ostvarena**: kako osoba stvarno postupa'],
        ] } },
        { p: 'Isti se primjer može opisati po sva tri kriterija jer odgovaraju na različita pitanja. Očekivanja se k tome **mijenjaju** s vremenom i razlikuju među kulturama: od očeva se, primjerice, danas u mnogim sredinama očekuje više svakodnevne brige o djeci nego prije.' },
        { savjet: ['Koliko položaja?', 'Kad vidiš više ponašanja, najprije pitaj proizlaze li iz **jednoga** položaja prema različitim partnerima (skup uloga) ili iz **različitih** položaja iste osobe.'] },
        { primjer: {
          id: 'pr-vrste', pokriva: [...ULOGE],
          q: 'Izmišljeni primjer. „Petra je voditeljica knjižnice. S knjižničarima dogovara smjene, gradu podnosi izvještaj, a čitateljima rješava pritužbe. Kolege joj se obraćaju i kad se posvađaju, premda to nije u opisu posla. Navečer pomaže sinu s lektirom.” Razvrstaj uloge.',
          koraci: ['Smjene, izvještaj i pritužbe proizlaze iz jednoga položaja (voditeljica) prema trima partnerima: to je njezin skup uloga.', 'Ti su zadatci dio opisa posla, pa je riječ o formalnoj ulozi.', 'Mirenje kolega nije propisano, nego je nastalo u odnosima: neformalna uloga.', 'Pomoć s lektirom proizlazi iz drugoga položaja, roditeljskoga, pa ne pripada voditeljičinu skupu uloga.'],
          odgovor: 'Formalna uloga voditeljice obuhvaća odnose s knjižničarima, gradom i čitateljima (skup uloga); neformalna je uloga pomirljive osobe; roditeljska uloga pripada drugom položaju.',
        } },
        { greske: ['„Skup uloga znači sve uloge koje osoba ima u životu.” Kod Mertona je to skup odnosa uloga **jednoga** položaja.', '„Neformalna uloga nije društvena jer nije zapisana.” I nezapisana očekivanja mogu biti vrlo snažna.'] },
        { provjera: { q: 'Što pripada skupu uloga položaja studentice?', o: ['odnos prema vlastitoj djeci, poslodavcu i susjedima', 'odnos prema trkačima, sudcima i treneru u atletici', 'odnos prema profesorima, kolegama i referadi', 'odnos prema kupcima, dobavljačima i šefu'], t: 2, exp: 'Ti odnosi proizlaze iz studentskog položaja. Ostali nabrojeni odnosi pripadaju drugim položajima koje ista osoba također može imati.' } },
      ],
    },
    {
      id: 'sukobi',
      naslov: 'Kad se očekivanja sudare',
      pokriva: [...ULOGE],
      blokovi: [
        { p: '**Sukob uloga** nastaje kad osoba ne može istodobno ispuniti očekivanja koja se na nju postavljaju. Važno je utvrditi **odakle** dolaze, jer postoje dvije različite situacije.' },
        { usporedba: { zaglavlje: ['Pitanje', 'Sukob unutar istoga položaja', 'Sukob uloga različitih položaja'], redci: [
          ['Koliko je položaja?', 'jedan', 'najmanje dva'],
          ['Što se sudara?', 'očekivanja raznih partnera ili raznih dužnosti istoga položaja', 'očekivanja jednoga položaja s očekivanjima drugoga'],
          ['Primjer', 'od razrednika roditelji traže blagost, a ravnatelj strogu primjenu kućnog reda', 'razrednikov sastanak pada u vrijeme kad mora biti uz svoje bolesno dijete'],
        ] } },
        { p: 'Prvu situaciju neki udžbenici nazivaju **sukobom unutar uloge** ili **napetošću uloge**, a drugu **sukobom među ulogama**. Nazivi se ne upotrebljavaju posvuda jednako, zato uvijek objasni koliko je položaja uključeno.' },
        { p: 'Ljudi sukob ublažavaju na više načina: određuju **prednost** jednoj obvezi, **razdvajaju** vrijeme i prostor (poslovne poruke ne čitaju za večerom), **dogovaraju** se i traže drukčija očekivanja, dio posla **prepuštaju** drugima ili napuštaju jedan položaj. Rješenje ne ovisi samo o pojedincu: klizno radno vrijeme ili dostupan vrtić ublažavaju sukob za mnoge.' },
        { kljuc: ['Nije svaka teškoća sukob uloga', 'Umor, težak zadatak ili svađa dviju osoba sami po sebi nisu sukob uloga. Potrebno je pokazati **nespojiva očekivanja** vezana uz položaje iste osobe.'] },
        { izvor: { naslov: 'Poruka u 17.40', podrijetlo: 'Autorski tekst za vježbu; osobe su izmišljene.', tekst: 'Šefica traži da ostanem do sedam jer je pošiljka zakasnila. Vozači mi pišu da bez potpisa ne mogu krenuti, a računovodstvo da bez provjere ništa ne potpisujem. U šest počinje kćerina priredba.', pitanja: [['Koji je sukob unutar jednoga položaja?', 'Vozači traže brz potpis, a računovodstvo provjeru. Oba su zahtjeva upućena istoj osobi na istom radnom mjestu.'], ['Koji je sukob uloga različitih položaja?', 'Ostanak na poslu do sedam sudara se s dolaskom na priredbu u šest: položaj zaposlene osobe i položaj roditelja traže isto vrijeme.']] } },
        { primjer: {
          id: 'pr-sukob', pokriva: [...ULOGE],
          q: 'Izmišljeni primjer. (a) Od voditeljice smjene Nives uprava traži da skrati stanke, a radnici koje vodi da ih obrani. (b) Nives u subotu mora raditi, a obećala je kćeri doći na njezin nastup. Koja je vrsta sukoba u (a), a koja u (b)?',
          koraci: ['U (a) prebroji položaje: samo je jedan, voditeljica smjene.', 'Očekivanja dolaze od dvaju partnera iz njezina skupa uloga, uprave i radnika, i međusobno su suprotna.', 'U (b) uključena su dva položaja: voditeljica smjene i majka.', 'Obveze tih dvaju položaja traže isto vrijeme.'],
          odgovor: '(a) je sukob unutar istoga položaja (napetost unutar skupa uloga), a (b) sukob uloga različitih položaja.',
        } },
        { greske: ['„Čim postoje dvije skupine ljudi, to su dva položaja.” Uprava i radnici mogu postavljati suprotne zahtjeve istom, jednom položaju.', '„Liječnik koji liječi prijatelja i liječnik od kojega uprava i pacijenti traže suprotno u istoj su vrsti sukoba.” Nisu: u prvom su slučaju dva položaja, u drugom jedan.'] },
        { provjera: { q: 'Od novinara urednica traži brzu objavu, a sugovornik da pričeka provjeru izjave. Što je to?', o: ['sukob uloga dvaju njegovih položaja', 'sukob unutar istoga položaja', 'promjena pripisanoga položaja', 'gubitak krovnoga položaja'], t: 1, exp: 'Oba zahtjeva upućena su mu kao novinaru. Dva partnera istoga skupa uloga očekuju suprotno.' } },
      ],
    },
  ],

  kartice: [
    ['društvena struktura', 'relativno trajan i uređen sklop odnosa među dijelovima društva'],
    ['sastavnice strukture', 'položaji, uloge, skupine, organizacije i institucije, povezani normama i vrijednostima'],
    ['društveni položaj (status)', 'mjesto koje osoba zauzima u odnosima s drugima'],
    ['društvena uloga', 'očekivana ponašanja, prava i obveze vezani uz položaj'],
    ['pripisani položaj', 'dodijeljen rođenjem ili okolnostima, neovisno o zalaganju'],
    ['postignuti položaj', 'stečen izborom, trudom ili ispunjavanjem uvjeta'],
    ['krovni položaj', 'položaj koji u očima drugih zasjeni sve ostale'],
    ['skup uloga', 'svi odnosi uloga koji pripadaju jednom položaju (Merton)'],
    ['formalna i neformalna uloga', 'propisana pravilima; nastala u svakodnevnim odnosima'],
    ['očekivana i ostvarena uloga', 'kako bi trebalo postupati; kako osoba stvarno postupa'],
    ['sukob unutar istoga položaja', 'suprotna očekivanja partnera ili dužnosti jednoga položaja'],
    ['sukob uloga različitih položaja', 'obveze dvaju ili više položaja iste osobe ne mogu se uskladiti'],
    ['institucija i organizacija', 'ustaljen način zadovoljavanja potrebe; konkretna, namjerno osnovana cjelina'],
  ],

  vjezbe: [
    {
      id: 'v-sastavnice', vrsta: 'razvrstaj', naslov: 'Koja je to sastavnica?', pokriva: [...STR],
      q: 'Svaki primjer pridruži sastavnici društvene strukture.',
      skupine: ['položaj', 'uloga', 'organizacija', 'institucija'],
      stavke: [
        ['blagajnica', 0, 'Imenuje mjesto u odnosu prema kupcima i poslodavcu.'],
        ['točno vraćanje ostatka kupcu', 1, 'To je ponašanje koje se očekuje od osobe na blagajni.'],
        ['izmišljena trgovačka tvrtka „Lipa”', 2, 'Konkretna, namjerno osnovana cjelina s ciljem i podjelom poslova.'],
        ['obrazovanje', 3, 'Ustaljen sustav normi i položaja kojim društvo prenosi znanje.'],
        ['gradska knjižnica u izmišljenom mjestu Brezju', 2, 'Određena cjelina sa zaposlenicima, pravilima i ciljevima.'],
        ['obitelj', 3, 'Kao opći, ustaljen način uređivanja skrbi i srodstva ona je institucija.'],
        ['unuk', 0, 'Mjesto u srodničkim odnosima.'],
      ],
    },
    {
      id: 'v-pol-ul', vrsta: 'razvrstaj', naslov: 'Položaj ili uloga?', pokriva: [...POL],
      q: 'Odredi imenuje li izraz mjesto u odnosima ili očekivano ponašanje.',
      skupine: ['položaj', 'uloga'],
      stavke: [
        ['dirigentica zbora', 0, 'To je mjesto koje netko zauzima prema pjevačima.'],
        ['davanje znaka za početak pjesme', 1, 'To se ponašanje očekuje od osobe koja dirigira.'],
        ['pacijent', 0, 'Mjesto u odnosu prema zdravstvenim djelatnicima.'],
        ['iskreno opisivanje tegoba', 1, 'Ono što se očekuje od pacijenta.'],
        ['porotnik', 0, 'Imenuje mjesto u sudskom postupku.'],
        ['nepristrano saslušavanje dokaza', 1, 'Obveza vezana uz porotnički položaj.'],
      ],
    },
    {
      id: 'v-sukobi', vrsta: 'razvrstaj', naslov: 'Jedan položaj ili više njih?', pokriva: [...ULOGE],
      q: 'Razvrstaj opise: radi li se o sukobu unutar istoga položaja, o sukobu uloga različitih položaja ili nema sukoba uloga.',
      skupine: ['unutar istoga položaja', 'između različitih položaja', 'nema sukoba uloga'],
      stavke: [
        ['Od trenera roditelji traže da svi igraju, a uprava kluba pobjedu.', 0, 'Oba su zahtjeva upućena treneru kao treneru.'],
        ['Studentica koja radi ima ispit u vrijeme svoje smjene.', 1, 'Sudaraju se obveze studentice i zaposlenice.'],
        ['Od medicinske sestre traži se i dug razgovor s pacijentom i brz obilazak svih soba.', 0, 'Dvije dužnosti istoga položaja ne mogu se istodobno ispuniti.'],
        ['Policajac zatekne vlastitog brata u prekršaju.', 1, 'Očekivanja policajca i brata vuku na suprotne strane.'],
        ['Kuharica je umorna nakon dugoga, ali uobičajenoga radnog dana.', 2, 'Umor sam po sebi nije sudar nespojivih očekivanja.'],
        ['Profesor ujutro predaje, a navečer bez preklapanja svira u sastavu.', 2, 'Ima dva položaja, ali se njihova očekivanja ne sudaraju.'],
      ],
    },
    {
      id: 'v-krugovi', vrsta: 'poredaj', naslov: 'Od užega prema širemu', pokriva: [...ULOGE, ...POL],
      q: 'Poredaj od najužega prema najširemu pojmu na primjeru jedne osobe.',
      niz: ['jedno očekivanje: razrednica izostanke upisuje na vrijeme', 'odnos razrednice prema učenicima sa svim očekivanjima', 'skup uloga razredničkoga položaja: učenici, roditelji, kolege', 'sve uloge te osobe: razrednica, kći, predsjednica udruge'],
      exp: 'Jedno očekivanje dio je jednoga odnosa uloge; odnosi prema svim partnerima čine skup uloga jednoga položaja; osoba uz to ima i druge položaje s vlastitim skupovima uloga.',
    },
    {
      id: 'v-opis-strukture', vrsta: 'otvoreni', naslov: 'Struktura jednoga kluba', pokriva: [...STR],
      q: 'Izmišljeni primjer: plivački klub „Val” ima trenericu, plivače i tajnika. Opiši njegovu društvenu strukturu: navedi položaje, jednu ulogu, odredi što je klub, imenuj širu instituciju i objasni zašto struktura ostaje kad se članovi izmijene.',
      kriteriji: ['navodi barem dva položaja (trenerica, plivač, tajnik)', 'navodi ulogu kao očekivano ponašanje vezano uz jedan od položaja', 'određuje klub kao organizaciju (ili skupinu organiziranu s ciljem i pravilima) i povezuje ga sa sportom kao institucijom', 'objašnjava da položaji, uloge i pravila traju neovisno o određenim osobama'],
      ogledni: 'Položaji su trenerica, plivač i tajnik. Od trenerice se očekuje da planira treninge i pazi na sigurnost. Klub je organizacija s ciljevima i podjelom poslova, a djeluje unutar sporta kao institucije. Kad netko ode, položaj, očekivanja i pravila ostaju pa ih preuzima druga osoba.',
    },
    {
      id: 'v-usporedba', vrsta: 'otvoreni', naslov: 'Isti položaj, različito ponašanje', pokriva: [...POL, ...ULOGE],
      q: 'Dvojica vozača autobusa voze istu liniju. Jedan pozdravlja putnike i pričeka stariju osobu, drugi šuti, ali obojica voze po voznom redu i pregledavaju karte. Objasni razliku između položaja i uloge te zašto se ponašanje može razlikovati.',
      kriteriji: ['određuje vozača autobusa kao položaj', 'određuje ulogu kao očekivanja, npr. sigurnu vožnju po voznom redu i provjeru karata', 'razliku u ponašanju objašnjava osobnim stilom ili razlikom očekivane i ostvarene uloge'],
      ogledni: 'Vozač autobusa je položaj, mjesto u odnosu prema putnicima i poslodavcu. Uloga je ono što se od njega očekuje: sigurno voziti po voznom redu i pregledavati karte. Obojica imaju isti položaj, ali ulogu ostvaruju na vlastiti način, pa jedan pozdravlja, a drugi ne.',
    },
    {
      id: 'v-dva-sukoba', vrsta: 'otvoreni', naslov: 'Dvije Damirove neprilike', pokriva: [...ULOGE],
      q: 'Damir je voditelj skladišta i otac. Radnici od njega traže slobodan petak, a direktor da svi dođu. Istoga petka škola ga zove na razgovor o sinu. Razdvoji dvije vrste sukoba i predloži po jedan način ublažavanja.',
      kriteriji: ['zahtjeve radnika i direktora određuje kao sukob unutar istoga, voditeljskog položaja', 'sudar posla i razgovora u školi određuje kao sukob uloga različitih položaja', 'predlaže smislen način za prvi sukob (dogovor, raspored smjena)', 'predlaže smislen način za drugi sukob (drugi termin, zamjena na poslu)'],
      ogledni: 'Suprotni zahtjevi radnika i direktora sukob su unutar Damirova položaja voditelja. Mogao bi dogovoriti da dio radnika uzme petak, a dio drugi dan. Poziv iz škole stvara sukob voditeljske i očinske uloge, koji može ublažiti dogovorom o drugom terminu ili zamjenom na poslu.',
    },
    {
      id: 'v-vrste-uloga', vrsta: 'otvoreni', naslov: 'Uloge u razredu', pokriva: [...ULOGE],
      q: 'U izmišljenom razredu Nika je predsjednica razreda, a društvo od nje očekuje i da nasmijava kad je napeto. Usporedi te dvije uloge i na jednoj od njih pokaži razliku očekivane i ostvarene uloge.',
      kriteriji: ['ulogu predsjednice određuje kao formalnu, vezanu uz pravila i izbor', 'ulogu osobe koja nasmijava određuje kao neformalnu, nastalu u odnosima', 'daje primjer očekivanoga i stvarnoga ponašanja za jednu od tih uloga'],
      ogledni: 'Uloga predsjednice razreda formalna je: Nika je izabrana i ima određene zadatke. Uloga šaljivice neformalna je jer ju je oblikovalo očekivanje društva. Od predsjednice se očekuje da prenese prijedlog razreda razredniku (očekivana uloga), a ako to stalno zaboravlja, ostvarena se uloga od očekivane razlikuje.',
    },
  ],

  kviz: [
    { q: 'Koja tvrdnja o društvenoj strukturi vrijedi?', o: ['Nestaje čim se promijene njezini članovi.', 'Relativno je trajna, ali se može mijenjati.', 'Sastoji se samo od zgrada i pisanih zakona.', 'Potpuno određuje svaki postupak pojedinca.'], t: 1, pokriva: [...STR], exp: 'Obrazac odnosa nadživljava pojedince, no ljudi ga postupno mijenjaju i unutar njega imaju prostora za vlastite odluke.' },
    { q: 'Koji niz sadrži samo sastavnice društvene strukture?', o: ['temperament, visina, krvna grupa', 'reljef, klima, prometnice, rijeke', 'položaji, uloge, skupine, institucije', 'raspoloženje, ukus, pamćenje, dob'], t: 2, pokriva: [...STR], exp: 'Struktura se gradi od odnosa: položaja, uloga, skupina, organizacija i institucija. Ostali nizovi navode osobne ili prirodne značajke.' },
    { q: 'U kakvu su odnosu određena bolnica i zdravstvo?', o: ['Bolnica je organizacija unutar institucije zdravstva.', 'Bolnica je institucija, a zdravstvo jedan položaj.', 'Bolnica je uloga koju propisuje zdravstvena skupina.', 'Zdravstvo je organizacija unutar institucije bolnice.'], t: 0, pokriva: [...STR], exp: 'Institucija je opći ustaljeni sustav, a organizacija konkretna cjelina koja u njemu djeluje.' },
    { q: 'Što norme i vrijednosti čine u društvenoj strukturi?', o: ['zamjenjuju položaje pa uloge nisu potrebne', 'određuju samo urođene osobine članova', 'sprječavaju svaku promjenu odnosa', 'usmjeravaju i opravdavaju očekivanja'], t: 3, pokriva: [...STR], exp: 'Vrijednost kaže što je poželjno, a norma kako postupati. Tako se oblikuju očekivanja vezana uz položaje.' },
    { q: 'Koji par ispravno navodi položaj pa njegovu ulogu?', o: ['liječenje – liječnica', 'vatrogasac – gašenje požara', 'savjetovanje – pravobranitelj', 'brižnost – starija sestra'], t: 1, pokriva: [...POL], exp: 'Vatrogasac je mjesto, a gašenje požara očekivano ponašanje. U ostalim parovima redoslijed je obrnut.' },
    { q: 'Osoba dugo čeka posao sudca, položi ispite i bude imenovana. Kakav je to položaj?', o: ['pripisani, jer ga potvrđuje drugo tijelo', 'krovni, jer se za njega mora dugo učiti', 'postignuti, jer ovisi o ispunjenim uvjetima', 'neformalni, jer ga nitko ne propisuje'], t: 2, pokriva: [...POL], exp: 'Do položaja se došlo školovanjem i ispunjavanjem uvjeta. Imenovanje ga ne čini pripisanim.' },
    { q: 'Očekuje se da knjižničar pomaže čitateljima, a jedan to čini nevoljko. Što je nevoljko pomaganje?', o: ['ostvarena uloga', 'očekivana uloga', 'novi položaj', 'skup uloga'], t: 0, pokriva: [...ULOGE], exp: 'Stvarno ponašanje osobe na položaju ostvarena je uloga; može odstupati od očekivane.' },
    { q: 'Koja je od navedenih uloga neformalna?', o: ['dežurna nastavnica na hodniku', 'sudac na nogometnoj utakmici', 'zapisničarka na službenoj sjednici', 'tješiteljica u krugu prijatelja'], t: 3, pokriva: [...ULOGE], exp: 'Nitko je pravilom ne propisuje; očekivanje nastaje u prijateljskim odnosima.' },
    { q: 'Što je skup uloga?', o: ['sve osobine koje čine nečiju ličnost', 'odnosi uloga vezani uz jedan položaj', 'svi ljudi koji imaju isti položaj', 'svi položaji stečeni rođenjem'], t: 1, pokriva: [...ULOGE], exp: 'Merton tim pojmom označuje različite partnere i očekivanja jednoga položaja.' },
    { q: 'Od profesorice učenici traže više ponavljanja, a stručno vijeće brži napredak. Što se sudara?', o: ['uloge profesorice i roditelja', 'pripisani i postignuti položaj', 'očekivanja unutar istoga položaja', 'dvije neovisne institucije'], t: 2, pokriva: [...ULOGE], exp: 'Obje skupine obraćaju joj se kao profesorici, pa je položaj samo jedan.' },
    { q: 'Koji opis prikazuje sukob uloga različitih položaja?', o: ['Konobaru gosti i šef daju suprotne upute.', 'Liječnici uprava i pacijenti traže suprotno.', 'Treneru dva igrača traže isto mjesto u momčadi.', 'Volonterka ima akciju udruge kad i obiteljsku skrb.'], t: 3, pokriva: [...ULOGE], exp: 'Volontersku i obiteljsku obvezu nose dva različita položaja. U ostalim je primjerima samo jedan.' },
    { q: 'Zašto se kaže da su uloge učitelja i učenika uzajamne?', o: ['Očekivanja jedne povezana su s očekivanjima druge.', 'Obje osobe imaju potpuno jednake dužnosti i prava.', 'Učitelj i učenik u svakom trenutku mijenjaju mjesta.', 'Obje su uloge stečene rođenjem, a ne učenjem.'], t: 0, pokriva: [...POL, ...ULOGE], exp: 'Dužnosti jedne strane često su prava druge. Uzajamnost ne znači da su dužnosti jednake.' },
  ],

  sazetak: [
    ['Struktura', 'Relativno trajan i uređen sklop odnosa. Sastavnice: položaji, uloge, skupine, organizacije, institucije; povezuju ih norme i vrijednosti.'],
    ['Položaj', 'Mjesto u odnosima (status). Pripisani ili postignuti; krovni zasjenjuje ostale.'],
    ['Uloga', 'Očekivano ponašanje uz položaj. **Položaj zauzimamo, ulogu izvršavamo.**'],
    ['Razlikovanje uloga', 'Po položaju; formalna i neformalna; očekivana i ostvarena.'],
    ['Skup uloga', 'Više partnera i očekivanja jednoga položaja (Merton).'],
    ['Dva sukoba', '**Jedan položaj**: suprotni zahtjevi unutar njega. **Različiti položaji**: obveze jednoga sudaraju se s obvezama drugoga.'],
  ],

  ciljevi: [
    ['Opisujem sastavnice društvene strukture i na primjeru pokazujem kako su povezane.', [...STR]],
    ['Razlikujem položaj od uloge te pripisani od postignutoga položaja.', [...POL]],
    ['Razlikujem društvene uloge po položaju, propisanosti i ostvarenju te prepoznajem skup uloga.', [...ULOGE]],
    ['Razlikujem sukob unutar istoga položaja od sukoba uloga različitih položaja.', [...ULOGE]],
  ],
}

export default poglavlje
