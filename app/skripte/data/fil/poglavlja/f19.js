// F19 · Pravednost i jednakost. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski; zamišljeni likovi, gradovi i tekstovi tako su označeni.
const RAZ = '4.2.2'
const KLA = '4.2.3'
const DP = '4/drustvena-pravednost'
const JED = '4/jednakost'
const LJP = '4/ljudska-prava'
const FEM = '4/feminizam'
const RAW = '4/rawls-o-pravednosti'
const MARX = '4/marx'
const SOC = '4/socijalizam'

const poglavlje = {
  broj: 19,
  oznaka: 'F19',
  naslov: 'Pravednost i jednakost',
  uvod: 'Tko u društvu treba što dobiti i u čemu ljudi moraju biti jednaki? U ovom poglavlju razlikuješ vrste jednakosti, tumačiš Rawlsa i Marxa, promišljaš ljudska prava i feminizam te razlikuješ i razvrstavaš misaone sustave o pravednom društvu.',
  trajanje: '110 min',

  dijagnostika: [
    { q: 'Što znači jednakost pred zakonom?', o: ['Isti se zakoni na svakoga primjenjuju po istim mjerilima.', 'Svi građani moraju na kraju imati jednako veliku imovinu.', 'Svatko smije sam odlučiti koji ga zakoni uopće obvezuju.', 'Sve osobe moraju obavljati iste poslove za istu zajednicu.'], t: 0, exp: 'Jednakost pred zakonom traži jednak pravni tretman, a ne jednak imetak ili isti život.', lekcija: 'jednakost' },
    { q: 'O čemu ponajprije govori društvena pravednost?', o: ['o tome kako pojedinac svladava vlastite želje', 'o raspodjeli dobara, prava i tereta u društvu', 'o tome jesu li naše spoznaje o svijetu istinite', 'o ljepoti i skladu u umjetničkim djelima'], t: 1, exp: 'Društvena pravednost pita kako ustanove dijele koristi i terete suradnje.', lekcija: 'jednakost' },
    { q: 'Što kod Rawlsa znači da biramo iza „vela neznanja”?', o: ['Ne znamo ništa o tome kako ljudska društva funkcioniraju.', 'Ne smijemo razgovarati o tome što smatramo pravednim.', 'Ne znamo kakav ćemo položaj i osobine imati u društvu.', 'Ne doznajemo koja su načela na kraju bila izabrana.'], t: 2, exp: 'Veo skriva podatke o vlastitu položaju, ali ne i opće činjenice o društvu.', lekcija: 'rawls' },
    { q: 'Što je, prema Marxu, temelj klasne podjele u kapitalizmu?', o: ['razlike u nadarenosti i marljivosti', 'razlike u vjeri i narodnoj pripadnosti', 'razlike u obrazovanju i ukusu ljudi', 'odnos prema sredstvima za proizvodnju'], t: 3, exp: 'Jedni posjeduju sredstva za proizvodnju, a drugi prodaju svoju radnu snagu.', lekcija: 'marx' },
    { q: 'Što je zajedničko feminističkim stajalištima unatoč njihovim razlikama?', o: ['Smatraju da muškarci i žene moraju biti jednaki u svemu.', 'Kritiziraju podređivanje žena i traže da ono prestane.', 'Tvrde da je dovoljno izjednačiti plaće za isti posao.', 'Odbacuju svaki pojam prava kao muški izum bez koristi.'], t: 1, exp: 'Feminizmi se razlikuju u objašnjenju i rješenjima, ali dijele kritiku podređenosti žena.', lekcija: 'feminizam' },
  ],

  lekcije: [
    {
      id: 'jednakost',
      naslov: 'Društvena pravednost i vrste jednakosti',
      pokriva: [DP, JED],
      blokovi: [
        { p: '**Društvena pravednost** pita kako bi temeljne ustanove, poput zakona, gospodarstva i školstva, trebale raspodjeljivati prava, prilike, dobra i terete. Nije dovoljno da pojedinac bude pošten: i pravilo koje svi savjesno poštuju može stalno štetiti istoj skupini.' },
        { p: 'Aristotel u *Nikomahovoj etici* razlikuje **raspodjeljujuću** (distributivnu) pravednost, koja dijeli časti i dobra razmjerno nekom mjerilu, i **ispravljajuću** (korektivnu), koja uklanja štetu nastalu u odnosima među ljudima. Jednakima pripada jednako, a nejednakima razmjerno nejednako. Sporno ostaje po čemu ljude uspoređujemo: po zasluzi, potrebi, doprinosu ili nečem drugom.' },
        { tablica: { naslov: 'Četiri značenja jednakosti', zaglavlje: ['Vrsta', 'Što traži', 'Moguća slabost'], redci: [
          ['moralna jednakost', 'svaka osoba ima jednako dostojanstvo', 'sama ne određuje kako dijeliti dobra'],
          ['formalna (pravna) jednakost', 'ista pravila i prava za sve', 'može zanemariti nejednake polazišne uvjete'],
          ['jednakost prilika', 'stvarnu mogućnost da se dođe do položaja', 'teško je ukloniti sve utjecaje obitelji i sreće'],
          ['jednakost ishoda', 'sličan rezultat, primjerice imetak', 'može zanemariti izbore i tražiti snažnu prisilu'],
        ] } },
        { kljuc: ['Jednako i pravedno nije uvijek isto', 'Jednak postupak prema ljudima u nejednakim okolnostima može produbiti razliku. Zato neki brane **različit tretman** (npr. tumača za gluhu osobu) kako bi svi imali jednaku mogućnost.'] },
        { primjer: { id: 'pr-stipendije', pokriva: [DP, JED], q: 'Zamišljeni grad Lipovac dijeli deset stipendija isključivo prema uspjehu na ispitu. Neki su učenici imali plaćene instrukcije, a drugi su uz školu radili. Je li raspodjela pravedna?', koraci: ['Utvrdi koja je jednakost poštovana: za sve vrijedi isto mjerilo, dakle formalna jednakost.', 'Utvrdi što je upitno: polazišni uvjeti nisu jednaki, pa uspjeh ne pokazuje samo trud i sposobnost.', 'Usporedi mjerila: zasluga govori za uspjeh, a potreba i jednakost prilika za dodatne kriterije.'], odgovor: 'Raspodjela je formalno jednaka, ali sa stajališta jednakosti prilika nije nužno pravedna. Moguće je rješenje uz uspjeh uvažiti i materijalne prilike te obrazložiti omjer tih mjerila.' } },
        { provjera: { q: 'Koji je primjer ispravljajuće pravednosti?', o: ['Grad dijeli mjesta u vrtiću prema potrebama obitelji.', 'Škola nagrađuje učenike razmjerno njihovu uspjehu.', 'Sud nalaže počinitelju da oštećeniku nadoknadi štetu.', 'Država određuje tko sve ima pravo glasa na izborima.'], t: 2, exp: 'Ispravljajuća pravednost popravlja štetu nastalu u odnosu među ljudima; ostali primjeri govore o raspodjeli.' } },
      ],
    },
    {
      id: 'rawls',
      naslov: 'Rawls: pravednost kao poštenje',
      pokriva: [RAW, DP, JED],
      blokovi: [
        { autor: { ime: 'John Rawls', razdoblje: '1921.–2002.', djelo: '*Teorija pravednosti* (1971.)', teza: 'Pravedna su ona temeljna načela koja bi slobodni i jednaki ljudi izabrali u poštenim uvjetima, ne znajući svoj budući položaj (parafraza).', pojmovi: ['izvorni položaj', 'veo neznanja', 'načelo razlike'], prigovor: 'Nozick prigovara da trajno preraspodjeljivanje zadire u ono što su ljudi pošteno stekli.' } },
        { p: 'Rawls svoju teoriju naziva **pravednošću kao poštenjem**. Izvorni položaj i veo neznanja misaoni su pokus: ne znaš hoćeš li biti bogat ili siromašan, zdrav ili bolestan, pa nemaš razloga krojiti pravila po vlastitoj mjeri. Ovdje nas zanima **što** bi se izabralo.' },
        { tablica: { naslov: 'Rawlsova načela po redu prednosti', zaglavlje: ['Načelo', 'Sadržaj', 'Primjer pitanja'], redci: [
          ['1. jednake temeljne slobode', 'sloboda savjesti, govora, udruživanja i politička prava za svakoga', 'Smije li se nekomu oduzeti glas radi gospodarske koristi?'],
          ['2.a pravedna jednakost prilika', 'položaji su stvarno dostupni ljudima sličnih sposobnosti i volje', 'Ovisi li upis na studij o imetku roditelja?'],
          ['2.b načelo razlike', 'nejednakosti moraju najviše koristiti onima u najlošijem položaju', 'Poboljšava li viša plaća liječnika skrb najslabijima?'],
        ] } },
        { p: 'Prednost znači da se temeljne slobode ne smiju zamijeniti za veće bogatstvo, a pravedna jednakost prilika ima prednost pred načelom razlike. Rawls zato ne traži da svi imaju jednako: viša zarada može biti opravdana ako, primjerice, potiče rad od kojega i najslabije stojeći imaju više nego pri strogoj jednakosti.' },
        { kljuc: ['Sreća nije zasluga', 'Nitko nije zaslužio obitelj u kojoj se rodio ni prirodne darove s kojima počinje. Rawls zaključuje da raspodjela ne bi smjela ovisiti samo o toj „lutriji”. Darovi se smiju koristiti, ali tako da to koristi i drugima.'] },
        { usporedba: { zaglavlje: ['Pitanje', 'Rawls', 'Nozick (*Anarhija, država i utopija*, 1974.)'], redci: [
          ['Kada je raspodjela pravedna?', 'kad temeljne ustanove zadovoljavaju dva načela', 'kad je imovina pošteno stečena i dobrovoljno prenesena'],
          ['Preraspodjela porezima', 'dopuštena i potrebna', 'sumnjiva jer zadire u prava pojedinca'],
          ['Glavna briga', 'poštene prilike i položaj najslabijih', 'nepovredivost osobe i njezina vlasništva'],
        ] } },
        { primjer: { id: 'pr-rawls', pokriva: [RAW, JED], q: 'U zamišljenoj državi Vedriji birate između pravila A (dohodci triju skupina: 10, 50, 90), pravila B (30, 45, 60) i pravila C (25, 25, 25). Temeljne slobode i prilike u svima su jednake. Koje bi pravilo izabralo načelo razlike?', koraci: ['Pronađi najlošiji položaj u svakom pravilu: A daje 10, B daje 30, C daje 25.', 'Načelo razlike ne gleda najveći zbroj ni najviši dohodak, nego koliko dobiva najslabije stojeća skupina.', 'B je nejednakiji od C, ali najslabijima daje više.'], odgovor: 'Pravilo B. Nejednakost je u njemu opravdana jer je najslabija skupina u boljem položaju nego pri potpunoj jednakosti.' } },
        { provjera: { q: 'Koja bi mjera bila spojiva s redoslijedom Rawlsovih načela?', o: ['Ukinuti slobodu govora ako to jako ubrza rast gospodarstva.', 'Uskratiti manjini pravo glasa da bi porezi mogli biti niži.', 'Rezervirati visoke položaje za djecu iz imućnih obitelji.', 'Više platiti deficitarni posao ako to pomaže najslabijima.'], t: 3, exp: 'Nejednakost u zaradi smije služiti najslabijima, ali ne smije se kupovati gubitkom temeljnih sloboda ili prilika.' } },
      ],
    },
    {
      id: 'marx',
      naslov: 'Marx i socijalizam',
      pokriva: [MARX, SOC, DP, JED],
      blokovi: [
        { autor: { ime: 'Karl Marx', razdoblje: '1818.–1883.', djelo: '*Kapital* (prvi svezak 1867.)', teza: 'U kapitalizmu su radnici formalno slobodni, ali ovise o vlasnicima sredstava za proizvodnju, koji prisvajaju višak vrijednosti njihova rada (parafraza).', pojmovi: ['klasa', 'eksploatacija', 'otuđenje', 'višak vrijednosti'], prigovor: 'Kritičari prigovaraju da ukidanje privatnog vlasništva nad sredstvima za proizvodnju može koncentrirati moć u državi i ugroziti slobodu.' } },
        { p: 'Marx društvo tumači polazeći od načina na koji ljudi proizvode ono od čega žive. **Kapitalisti** posjeduju tvornice, zemlju i strojeve, a **proleteri** nemaju drugo doli radnu snagu koju prodaju za plaću. Radnik stvara više vrijednosti nego što kroz plaću dobije natrag; taj **višak vrijednosti** prisvaja vlasnik. To Marx naziva eksploatacijom, i kad je ugovor zakonit.' },
        { p: 'U ranim rukopisima iz 1844. opisuje **otuđenje**: radniku ne pripada proizvod, sam rad doživljava kao prisilu, udaljava se od svojih ljudskih mogućnosti stvaranja te od drugih ljudi.' },
        { p: '**Socijalizam** je šira obitelj stajališta koja traže društveno vlasništvo ili nadzor nad ključnim sredstvima za proizvodnju, solidarnost i manje nejednakosti. Nisu svi socijalisti marksisti: neki žele revoluciju, a **demokratski socijalisti** postupne promjene izborima i zakonima. Socijalnu državu, koja uz tržište i privatno vlasništvo preraspodjeljuje dio dohotka, ne treba izjednačiti sa socijalizmom.' },
        { kljuc: ['Dvije faze u *Kritici Gothskog programa*', 'Marx (tekst je napisan 1875.) razlikuje nižu fazu komunističkog društva, u kojoj se prima razmjerno doprinosu rada, i višu fazu, za koju navodi načelo: svatko prema sposobnostima, svakome prema potrebama. Kasnija marksistička tradicija nižu fazu često naziva socijalizmom.'] },
        { savjet: ['Je li Marx teoretičar pravednosti?', 'To je sporno. Jedni tumači smatraju da Marx kapitalizam osuđuje kao nepravedan. Drugi ističu da je pojmove pravednosti smatrao vezanima uz određeni način proizvodnje. U odgovoru možeš navesti da je riječ o tumačenjima.'] },
        { primjer: { id: 'pr-marx', pokriva: [MARX, SOC], q: 'Zamišljena radnica Nera šiva jakne. Ne odlučuje što se ni kako proizvodi, a jakne koje sašije pripadaju vlasniku. Kako bi situaciju tumačio marksist, a što bi predložio demokratski socijalist?', koraci: ['Odredi klasni odnos: vlasnik ima sredstva za proizvodnju, a Nera prodaje radnu snagu.', 'Prepoznaj otuđenje: ne pripada joj proizvod i ne upravlja vlastitim radom.', 'Razlikuj dijagnozu i put promjene: demokratski socijalist mijenjao bi odnose zakonskim i izbornim putem.'], odgovor: 'Marksist bi istaknuo eksploataciju i otuđenje koji proizlaze iz vlasničkih odnosa. Demokratski socijalist mogao bi predložiti radničko suodlučivanje, zadruge, jače sindikate ili javno vlasništvo, usvojene demokratski.' } },
        { provjera: { q: 'Zašto za Marxa sama viša plaća ne uklanja eksploataciju?', o: ['Zato što radnici višu plaću obično ne znaju pametno trošiti.', 'Zato što ostaje odnos u kojem vlasnik prisvaja višak rada.', 'Zato što svaki rad mora ostati potpuno neplaćen i dobrovoljan.', 'Zato što bi viša plaća prekršila jednaka prava svih vlasnika.'], t: 1, exp: 'Eksploatacija za Marxa proizlazi iz odnosa vlasništva i prisvajanja viška vrijednosti, a ne samo iz niskog iznosa plaće.' } },
      ],
    },
    {
      id: 'prava',
      naslov: 'Ljudska prava: jednako dostojanstvo',
      pokriva: [LJP, JED, DP],
      blokovi: [
        { p: '**Ljudska prava** pripadaju svakoj osobi samim time što je čovjek, a ne kao nagrada za zasluge. Zato se nazivaju **univerzalnima**. Državama nameću obveze: nešto ne smiju činiti (mučiti), a nešto moraju osigurati (pošteno suđenje, obrazovanje). Opća skupština UN-a usvojila je **Opću deklaraciju o ljudskim pravima** 10. prosinca 1948.' },
        { tablica: { naslov: 'Skupine prava', zaglavlje: ['Skupina', 'Primjeri', 'Što se od države ponajprije traži'], redci: [
          ['građanska', 'pravo na život, sloboda savjesti, zabrana mučenja', 'da štiti i da se ne upliće samovoljno'],
          ['politička', 'pravo glasa, sudjelovanje u vlasti', 'da omogući ravnopravno odlučivanje'],
          ['gospodarska, socijalna i kulturna', 'obrazovanje, rad, primjeren životni standard', 'da stvara uvjete i osigurava sredstva'],
        ] } },
        { p: 'Treba razlikovati **moralna** i **zakonska** prava. Zagovornik prirodnih prava, poput Lockea, tvrdi da prava postoje prije države. Pravni pozitivist ističe da pravnu snagu imaju kad ih propisi priznaju. Ako su ljudska prava moralna, zakon koji ih krši možeš kritizirati i kad je uredno donesen.' },
        { kljuc: ['Marxov prigovor', 'U spisu *O židovskom pitanju* Marx kritizira prava čovjeka svoga doba jer, po njegovu sudu, čovjeka zamišljaju kao odvojenog pojedinca koji se štiti od drugih. Politička emancipacija zato mu nije isto što i puna ljudska emancipacija.'] },
        { savjet: ['Sukob prava', 'Prava se mogu sukobiti, primjerice sloboda govora i pravo na privatnost. U odgovoru imenuj oba prava, reci što je ugroženo i obrazloži zašto je ograničenje razmjerno ili nije.'] },
        { primjer: { id: 'pr-prava', pokriva: [LJP, DP], q: 'Zamišljena država Sjeverija uredno donese zakon po kojem pripadnici jedne manjine ne smiju upisivati srednju školu. Može li se reći da su im prava prekršena iako je zakon na snazi?', koraci: ['Odvoji zakonitost od moralne opravdanosti: postupak donošenja ne jamči da je sadržaj pravedan.', 'Pozovi se na univerzalnost: pravo na obrazovanje ne ovisi o pripadnosti skupini.', 'Uoči i kršenje jednakosti: različit tretman nema opravdanje u potrebama ili postupcima tih ljudi.'], odgovor: 'Da. Sa stajališta ljudskih prava zakon diskriminira i krši pravo na obrazovanje, pa njegova uredna procedura nije dovoljna. Dosljedni pravni pozitivist razlikovao bi pitanje vrijedi li zakon od pitanja je li dobar.' } },
        { provjera: { q: 'Što znači da su ljudska prava univerzalna?', o: ['Pripadaju svakoj osobi, neovisno o državi ili skupini.', 'Vrijede samo za građane država s najjačim gospodarstvom.', 'Nikada se ni u kojim okolnostima ne mogu međusobno sukobiti.', 'Stječu se tek nakon što netko ispuni građanske dužnosti.'], t: 0, exp: 'Univerzalnost se odnosi na nositelje prava: to su svi ljudi. Time se ne tvrdi da među pravima nikad nema napetosti.' } },
      ],
    },
    {
      id: 'feminizam',
      naslov: 'Feminizam: tko je ostao izvan jednakosti?',
      pokriva: [FEM, JED, LJP, KLA],
      blokovi: [
        { p: '**Feminizam** obuhvaća teorije i pokrete koji kritiziraju podređivanje žena i nastoje ga ukloniti. Olympe de Gouges 1791. napisala je *Deklaraciju o pravima žene i građanke*, a Mary Wollstonecraft 1792. u djelu *Obrana ženskih prava* tražila je da žene dobiju obrazovanje kako bi mogle razvijati razum.' },
        { p: 'Često se razlikuju **spol** (biološka obilježja) i **rod** (društvene uloge i očekivanja). Simone de Beauvoir u *Drugom spolu* (1949.) tvrdi da se ženom ne rađa, nego postaje (parafraza). Koliko se spol i rod mogu strogo razdvojiti, predmet je rasprave i među feministkinjama.' },
        { usporedba: { zaglavlje: ['Struja', 'Gdje vidi izvor podređenosti', 'Put promjene'], redci: [
          ['liberalni feminizam', 'u nejednakim pravima i prilikama', 'jednaka prava, obrazovanje, reforme zakona i ustanova'],
          ['socijalistički i marksistički', 'u spoju klasnih odnosa i neplaćenog rada u kući', 'promjena gospodarskih odnosa i podjele rada'],
          ['radikalni', 'u patrijarhatu, raširenoj muškoj dominaciji', 'preobrazba odnosa moći, i u privatnom životu'],
        ] } },
        { kljuc: ['Osobno može biti političko', 'Podjela kućnih poslova, skrb o djeci i nasilje u obitelji nisu samo privatne stvari: utječu na to tko ima vremena, novca i moći. Susan Moller Okin prigovara teorijama pravednosti, među njima i Rawlsovoj, da nisu dovoljno ispitale pravednost unutar obitelji.'] },
        { savjet: ['Feminizam nije jedna teorija', 'Ne pripisuj svim feministkinjama isto rješenje. Uvijek reci o kojoj struji govoriš. Podjela na struje je pregledna, ali se stajališta u praksi preklapaju.'] },
        { primjer: { id: 'pr-feminizam', pokriva: [FEM, KLA, JED], q: 'U zamišljenoj tvrtki Orion pravila za napredovanje jednaka su za sve, ali se traže redoviti večernji sastanci. Žene zaposlene u tvrtki većinom navečer brinu o djeci i rjeđe napreduju. Razvrstaj tri objašnjenja po feminističkim strujama.', koraci: ['Objašnjenje usmjereno na stvarne prilike i reformu pravila (drukčiji termini, roditeljski dopust za oba roditelja) pripada liberalnom feminizmu.', 'Objašnjenje da poduzeće zarađuje zahvaljujući neplaćenoj skrbi obavljenoj kod kuće pripada socijalističkom feminizmu.', 'Objašnjenje da se sama očekivanja o „ženskoj” brizi temelje na muškoj dominaciji pripada radikalnom feminizmu.'], odgovor: 'Sve tri struje uočavaju da jednako pravilo može proizvoditi nejednak ishod, ali uzrok i rješenje traže na različitim razinama.' } },
        { provjera: { q: 'Koji prijedlog najjasnije odražava liberalni feminizam?', o: ['Ukinuti tržište rada i sve poduzeće predati državi.', 'Uspostaviti odvojene zakone po kojima žene nemaju glas.', 'Ukloniti pravne i stvarne prepreke jednakim prilikama.', 'Prepustiti podjelu uloga isključivo tradiciji zajednice.'], t: 2, exp: 'Liberalni feminizam polazi od slobode i jednakosti pojedinca te ih želi ostvariti reformom prava i ustanova.' } },
      ],
    },
    {
      id: 'sustavi',
      naslov: 'Kako razlikovati i razvrstati stajališta',
      pokriva: [RAZ, KLA, SOC, RAW, MARX, FEM],
      blokovi: [
        { p: 'Misaoni sustav o društvu ne prepoznaješ po jednoj riječi, jer gotovo svi govore o „slobodi” i „jednakosti”. Postavi četiri pitanja: **Koja je temeljna vrijednost? Što je uzrok nepravde? Kakva je uloga države i vlasništva? Kojim putem doći do promjene?**' },
        { tablica: { naslov: 'Usporedni pregled', zaglavlje: ['Stajalište', 'Temeljna briga', 'Vlasništvo i država'], redci: [
          ['libertarizam (Nozick)', 'prava i sloboda od prisile', 'snažno privatno vlasništvo, minimalna država'],
          ['liberalni egalitarizam (Rawls)', 'slobode, poštene prilike, najslabiji', 'ustanove koje nejednakosti drže u granicama dvaju načela'],
          ['demokratski socijalizam', 'solidarnost i demokracija u gospodarstvu', 'veći udio društvenog vlasništva i nadzora'],
          ['marksizam', 'ukidanje klasne eksploatacije', 'ukidanje privatnog vlasništva nad sredstvima za proizvodnju; u besklasnom društvu država odumire'],
          ['feministička kritika', 'kraj podređenosti žena', 'rješenja ovise o struji'],
        ] } },
        { kljuc: ['Klasifikacija ovisi o kriteriju', 'Po odnosu prema **privatnom vlasništvu** Rawls i Nozick ne odvajaju se potpuno od tržišta, a marksizam ga u proizvodnji odbacuje. Po odnosu prema **preraspodjeli** Rawls je bliže socijalistima nego Nozicku. Zato uvijek navedi kriterij po kojem razvrstavaš.'] },
        { greske: ['Rawls nije socijalist samo zato što brani preraspodjelu: polazi od liberalne prednosti temeljnih sloboda.', 'Načelo razlike ne traži jednake dohotke.', 'Marksizam je jedan oblik socijalističke misli, a ne njezina cjelina.', 'Feminizam se ne svodi na jednu struju ni na jedan zakonski prijedlog.'] },
        { izvor: { naslov: 'Rasprava u zamišljenom vijeću', podrijetlo: 'Autorski tekst za vježbu', tekst: 'Vijećnik Borna: „Porez na zaradu koju je netko pošteno stekao nije pomoć, nego prisila.” Vijećnica Dunja: „Nejednakost prihvaćam, ali samo ako od nje najviše dobiju oni koji imaju najmanje.” Vijećnik Ante: „Dok tvornica pripada nekolicini, radnici će raditi za tuđu korist.”', pitanja: [['Kojim stajalištima odgovaraju tri govornika?', 'Borna zastupa libertarijansko stajalište, Dunja Rawlsovo, a Ante marksističko, odnosno socijalističko.'], ['Po kojem kriteriju Borna i Dunja ponajprije nisu suglasni?', 'Po tome smije li država preraspodjeljivati pošteno stečeno radi poboljšanja položaja drugih.']] } },
        { primjer: { id: 'pr-razvrstavanje', pokriva: [RAZ, KLA, SOC, RAW], q: 'Dva zamišljena programa traže besplatno sveučilište. Program X kaže: „Talent ne smije propasti zbog siromaštva, a tržište i privatne tvrtke ostaju.” Program Y kaže: „Znanje i glavna poduzeća trebaju biti zajednički i pod demokratskim nadzorom.” Razlikuj ih.', koraci: ['Uoči sličnost: oba podupiru isti prijedlog, pa sam prijedlog ne razlikuje sustave.', 'Usporedi obrazloženje: X se poziva na jednakost prilika, a Y na zajedničko vlasništvo i solidarnost.', 'Razvrstaj prema kriteriju vlasništva nad poduzećima.'], odgovor: 'X je blizak liberalnom egalitarizmu (Rawlsovoj pravednoj jednakosti prilika), a Y demokratskom socijalizmu.' } },
        { provjera: { q: 'Koji je kriterij najkorisniji za razlikovanje marksizma od Rawlsove teorije?', o: ['bave li se uopće pitanjem kako urediti društvo', 'smatraju li nejednakost temom vrijednom rasprave', 'koriste li pojmove poput slobode i suradnje', 'odnos prema privatnom vlasništvu nad proizvodnjom'], t: 3, exp: 'Obje se teorije bave društvom i nejednakošću; jasno ih razdvaja pitanje vlasništva nad sredstvima za proizvodnju.' } },
      ],
    },
  ],

  vjezbe: [
    { id: 'v-jednakost', vrsta: 'razvrstaj', naslov: 'Koja je to jednakost?', pokriva: [JED, DP], q: 'Svaki zahtjev razvrstaj prema vrsti jednakosti.', skupine: ['formalna jednakost', 'jednakost prilika', 'jednakost ishoda'], stavke: [
      ['Ista prometna kazna vrijedi za ministra i za studenticu.', 0, 'Traži se da se isto pravilo primijeni na svakoga.'],
      ['Učenici iz udaljenih sela dobivaju besplatan prijevoz do gimnazije.', 1, 'Uklanja se prepreka kako bi svi stvarno mogli doći do obrazovanja.'],
      ['Na kraju godine svaka obitelj treba imati jednak dohodak.', 2, 'Zahtjev se odnosi na sam rezultat raspodjele.'],
      ['Na natječaj se smije prijaviti svatko pod istim propisanim uvjetima.', 0, 'Jamči se jednako pravo prijave, bez obzira na polazišne uvjete.'],
      ['Svaki radnik na kraju mjeseca mora imati jednako veliku ušteđevinu.', 2, 'Izjednačava se ono što ljudi na kraju imaju.'],
    ] },
    { id: 'v-sustavi', vrsta: 'razvrstaj', naslov: 'Prepoznaj stajalište', pokriva: [RAZ, KLA, MARX, SOC, RAW, FEM], q: 'Svaku tvrdnju razvrstaj pod stajalište kojemu je najbliža.', skupine: ['Rawlsova teorija', 'marksizam', 'demokratski socijalizam', 'feminizam'], stavke: [
      ['Načela biramo kao da ne znamo hoćemo li biti među bogatima ili siromašnima.', 0, 'To je izbor iza vela neznanja.'],
      ['Povijest društva treba čitati kroz sukob klasa određenih odnosom prema proizvodnji.', 1, 'Klasni sukob i proizvodni odnosi temelj su Marxova tumačenja.'],
      ['Ključne službe treba postupno prenijeti u društveno vlasništvo odlukama izabranih tijela.', 2, 'Cilj je socijalistički, a put izričito demokratski i postupan.'],
      ['Teorija pravednosti mora ispitati i tko u obitelji obavlja neplaćeni rad skrbi.', 3, 'Feministička kritika širi pitanje pravednosti na privatnu sferu.'],
      ['Nejednakost je dopuštena ako najviše koristi najslabije stojećima.', 0, 'Riječ je o načelu razlike.'],
    ] },
    { id: 'v-rawls-niz', vrsta: 'poredaj', naslov: 'Red prednosti i rasuđivanja', pokriva: [RAW, DP], q: 'Poredaj korake kojima po Rawlsu ocjenjuješ prijedlog, od prvoga do posljednjega.', niz: ['Zamisli da ne znaš svoj položaj u društvu.', 'Provjeri čuva li prijedlog jednake temeljne slobode.', 'Provjeri poštuje li pravednu jednakost prilika.', 'Provjeri koristi li nejednakost ponajviše najslabijima.'], exp: 'Veo neznanja okvir je izbora, a među načelima slobode imaju prednost pred prilikama, a prilike pred načelom razlike.' },
    { id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Analiza zamišljenog govora', pokriva: [RAZ, DP, JED, RAW, SOC], q: 'Pročitaj zamišljeni ulomak: „U našem gradu svi smiju kupiti stan po istoj cijeni. Time je pravednost ispunjena. Što netko nema novca, nije stvar zajednice.” Koje shvaćanje jednakosti govornik zastupa? Suprotstavi mu drugo stajalište i obrazloži razliku.', kriteriji: ['Prepoznaje formalnu jednakost i pokazuje to na tekstu.', 'Navodi drugo stajalište (npr. Rawlsovo ili socijalističko) i njegovo glavno načelo.', 'Jasno kaže u čemu je razlika: jednako pravo kupnje nije jednaka stvarna mogućnost.'], ogledni: 'Govornik zastupa formalnu jednakost jer mu je dovoljno da cijena i pravo kupnje budu isti za sve. Rawlsovac bi odgovorio da pravednost gleda i stvarne prilike te položaj najslabije stojećih: nejednakosti u stanovanju moraju biti takve da i njima koriste. Razlika je u tome što jedno stajalište provjerava samo pravilo, a drugo i posljedice temeljnih ustanova za ljude s najmanje sredstava.' },
    { id: 'v-marx', vrsta: 'otvoreni', naslov: 'Marx i dostavljač', pokriva: [MARX, SOC], q: 'Zamišljeni dostavljač Luka radi preko aplikacije. Vozi vlastiti bicikl, a tvrtka upravlja aplikacijom, određuje cijenu dostave i zadržava dio zarade. Objasni slučaj Marxovim pojmovima i navedi jednu granicu takvog tumačenja.', kriteriji: ['Točno primjenjuje barem dva pojma (klasa, eksploatacija, otuđenje, sredstva za proizvodnju).', 'Povezuje pojmove s podatcima iz opisa slučaja.', 'Navodi obrazloženu granicu ili prigovor tumačenju.'], ogledni: 'Aplikacija je ključno sredstvo za obavljanje posla i njome upravlja tvrtka, pa Luka ovisi o njoj premda ima bicikl. Zadržani dio zarade marksist bi tumačio kao prisvajanje viška vrijednosti, a nemogućnost utjecaja na cijenu i pravila kao otuđenje od vlastita rada. Granica je u tome što Luka ima vlastito sredstvo rada i može birati sate, pa se može raspravljati koliko se uklapa u klasičnu podjelu na kapitaliste i proletere.' },
    { id: 'v-prava', vrsta: 'otvoreni', naslov: 'Sukob dvaju prava', pokriva: [LJP, DP], q: 'U zamišljenom gradu netko javno objavi tuđu zdravstvenu dokumentaciju i pozove se na slobodu izražavanja. Koja su prava u sukobu i koje bi, po tvom sudu, ovdje trebalo prevagnuti? Obrazloži.', kriteriji: ['Imenuje slobodu izražavanja i pravo na privatnost.', 'Objašnjava zašto ljudska prava obvezuju i prema pripadnicima svih skupina.', 'Donosi stajalište s razlogom o granici slobode (šteta, javni interes, razmjernost).'], ogledni: 'Sukobljavaju se sloboda izražavanja i pravo na privatnost. Oba pripadaju svakoj osobi, pa jedno ne može automatski poništiti drugo. Objavu treba ograničiti jer zdravstveni podatci mogu ozbiljno naštetiti čovjeku, a nema javnog interesa koji bi to opravdao. Drukčije bi se moglo suditi da je riječ o podatku nužnom za razotkrivanje zlouporabe javne dužnosti, i tada uz objavu samo nužnog dijela.' },
    { id: 'v-feminizam', vrsta: 'otvoreni', naslov: 'Vrednuj feministički prigovor', pokriva: [FEM, KLA, JED], q: 'Netko tvrdi: „Kad zakon ženama i muškarcima daje ista prava, feminizam više nema o čemu govoriti.” Vrednuj tvrdnju i odredi kojoj feminističkoj struji pripada tvoj glavni protuargument.', kriteriji: ['Razlikuje jednaka zakonska prava od stvarnih prilika i odnosa moći.', 'Protuargument potkrepljuje primjerom.', 'Točno razvrstava protuargument u feminističku struju i to obrazlaže.'], ogledni: 'Tvrdnja je preuska. Ista prava važan su uspjeh, ali ne jamče jednake prilike: ako se od žena očekuje da same preuzmu skrb o starijim članovima obitelji, teže će napredovati na poslu. Protuargument da taj neplaćeni rad podupire gospodarstvo pripada socijalističkom feminizmu jer uzrok traži u spoju podjele rada i gospodarskih odnosa. Branitelj tvrdnje mogao bi reći da je podjela skrbi slobodan dogovor, pa treba ispitati koliko je taj izbor doista slobodan.' },
    { id: 'v-kriterij', vrsta: 'otvoreni', naslov: 'Razvrstaj po vlastitom kriteriju', pokriva: [KLA, RAZ, MARX, RAW], q: 'Razvrstaj libertarizam, Rawlsovu teoriju i marksizam u dvije skupine po jednom jasnom kriteriju. Zatim pokaži kako se raspored mijenja kad promijeniš kriterij.', kriteriji: ['Navodi prvi kriterij i dosljedno razvrstava sva tri stajališta.', 'Navodi drugi kriterij koji daje drukčije skupine.'], ogledni: 'Prvi kriterij: traži li stajalište ukidanje privatnog vlasništva nad sredstvima za proizvodnju? Marksizam ga traži, a libertarizam i Rawlsova teorija ne, pa su oni u istoj skupini. Drugi kriterij: smatra li stajalište da velike nejednakosti treba ispravljati? Tada su Rawls i marksizam zajedno, premda bi ih ispravljali na različite načine, a libertarizam je sam jer pošteno stečenu nejednakost ne smatra nepravdom. Raspored se, dakle, mijenja s pitanjem koje postavljam.' },
  ],

  kviz: [
    { q: 'Koje pitanje pripada raspodjeljujućoj pravednosti?', o: ['Kako počinitelj može nadoknaditi nanesenu štetu?', 'Je li svjedok na sudu govorio istinu o događaju?', 'Po kojem mjerilu dijeliti mjesta u studentskom domu?', 'Kako pojedinac može postati hrabar i umjeren čovjek?'], t: 2, pokriva: [DP], exp: 'Raspodjeljujuća pravednost bavi se mjerilima po kojima se dijele dobra i mogućnosti.' },
    { q: 'Škola svima daje ispit istim sitnim tiskom, i slabovidnom učeniku. Što je time osigurano, a što nije?', o: ['Osiguran je jednak postupak, ali ne i jednaka prilika.', 'Osigurana je jednaka prilika, ali ne i isti postupak.', 'Osiguran je jednak ishod, ali ne i jednako pravilo.', 'Osigurani su jednaki i postupak i prilika za sve.'], t: 0, pokriva: [JED, DP], exp: 'Svi dobivaju isti list, no slabovidni učenik ne može jednako pokazati što zna.' },
    { q: 'Što Rawlsovo načelo razlike dopušta?', o: ['nejednakosti koje povećavaju ukupan zbroj koristi', 'nejednakosti koje odražavaju ugled pojedine obitelji', 'nejednakosti plaćene gubitkom političkih sloboda', 'nejednakosti koje najviše koriste najslabijima'], t: 3, pokriva: [RAW], exp: 'Mjerilo je položaj najslabije stojećih, uz prethodno jednake slobode i poštene prilike.' },
    { q: 'Koji od ovih prigovora Rawlsu odgovara Nozickovu stajalištu?', o: ['Rawls premalo brani privatno vlasništvo radnika nad tvornicama.', 'Preraspodjela zadire u prava na pošteno stečenu imovinu.', 'Veo neznanja ne dopušta raspravu o temeljnim slobodama.', 'Načelo razlike nalaže da svi dohodci budu potpuno jednaki.'], t: 1, pokriva: [RAW, RAZ], exp: 'Nozick pravednost veže uz način stjecanja i prijenosa, a ne uz unaprijed poželjan obrazac raspodjele.' },
    { q: 'Što Marx naziva viškom vrijednosti?', o: ['porez koji država ubire od dobiti poduzeća', 'vrijednost rada iznad one vraćene plaćom', 'robu koja ostane neprodana na tržištu', 'uštedu koju radnik odvoji od svoje plaće'], t: 1, pokriva: [MARX], exp: 'Radnik stvara više vrijednosti nego što prima, a razliku prisvaja vlasnik.' },
    { q: 'Koja tvrdnja o socijalizmu i marksizmu vrijedi?', o: ['Svaki socijalist zagovara nasilnu revoluciju kao jedini put.', 'Socijalizam i socijalna država nazivi su za isto uređenje.', 'Socijalisti uvijek brane minimalnu državu i niske poreze.', 'Marksizam je jedna od više struja socijalističke misli.'], t: 3, pokriva: [SOC, MARX, KLA], exp: 'Postoje i nemarksistički socijalizmi te demokratski put promjene.' },
    { q: 'Koji je primjer socijalnog prava?', o: ['pravo na obrazovanje', 'sloboda vjeroispovijedi', 'pravo glasa na izborima', 'zabrana mučenja zatvorenika'], t: 0, pokriva: [LJP], exp: 'Obrazovanje spada među gospodarska, socijalna i kulturna prava.' },
    { q: 'Marx u spisu *O židovskom pitanju* prigovara da tadašnja prava čovjeka', o: ['daju državi premalo vojske da obrani svoje granice', 'potpuno brišu svaku razliku između bogatih i siromašnih', 'polaze od pojedinca odvojenog od drugih ljudi', 'zabranjuju svako privatno vlasništvo u društvu'], t: 2, pokriva: [MARX, LJP], exp: 'Po Marxu takva prava štite egoističnog pojedinca, pa politička emancipacija nije potpuna.' },
    { q: 'Što se u razlikovanju spola i roda obično naziva rodom?', o: ['biološka obilježja s kojima se osoba rađa', 'pravni status osobe kao državljanina zemlje', 'obiteljsko podrijetlo i prezime predaka', 'društvene uloge i očekivanja vezana uz spol'], t: 3, pokriva: [FEM], exp: 'Rod se odnosi na društveno oblikovane uloge; koliko se oštro odvaja od spola, predmet je rasprave.' },
    { q: 'Tvrdnja da podređenost žena proizlazi iz patrijarhata koji prožima i privatne odnose najbliža je', o: ['radikalnom feminizmu', 'libertarizmu', 'liberalnom egalitarizmu', 'konzervativizmu'], t: 0, pokriva: [FEM, KLA], exp: 'Radikalni feminizam ističe mušku dominaciju kao duboko ukorijenjen odnos moći.' },
    { q: 'Dva stajališta traže isti porez na nasljedstvo. Po čemu ih najbolje razlikuješ?', o: ['po tome koliko se stranica protežu njihovi programi', 'po tome koju od njih trenutačno podupire više ljudi', 'po temeljnim razlozima i ciljevima koje navode', 'po tome koriste li u naslovu riječ „pravednost”'], t: 2, pokriva: [RAZ], exp: 'Isti prijedlog mogu podupirati različiti sustavi; razlikuju ih vrijednosti, objašnjenje nepravde i cilj.' },
    { q: 'Po kojem su kriteriju demokratski socijalizam i marksizam u istoj skupini?', o: ['oba brane minimalnu državu bez preraspodjele', 'oba kritiziraju vlasništvo proizvodnje u rukama manjine', 'oba polaze od Rawlsova izbora iza vela neznanja', 'oba smatraju da nejednakost ne treba mijenjati'], t: 1, pokriva: [KLA, SOC, MARX], exp: 'Obje struje problem vide u koncentriranom privatnom vlasništvu, premda se mogu razilaziti oko puta promjene.' },
  ],

  sazetak: [
    ['Društvena pravednost', 'Pitanje kako temeljne ustanove raspodjeljuju prava, prilike, dobra i terete.'],
    ['Jednakost', 'Razlikuj moralnu i formalnu jednakost te jednakost prilika i ishoda.'],
    ['Rawls', 'Iza vela neznanja: jednake slobode, pravedna jednakost prilika i načelo razlike.'],
    ['Marx', 'Klasni odnosi, eksploatacija i otuđenje; cilj je besklasno društvo.'],
    ['Socijalizam', 'Obitelj stajališta o društvenom vlasništvu ili nadzoru i solidarnosti.'],
    ['Ljudska prava', 'Pripadaju svakoj osobi i obvezuju države; mogu se međusobno sukobiti.'],
    ['Feminizam', 'Kritika podređenosti žena, s više struja i različitim rješenjima.'],
    ['Razlikovanje i klasifikacija', 'Usporedi vrijednost, uzrok nepravde, ulogu države i vlasništva te put promjene, uz jasan kriterij.'],
  ],

  kartice: [
    ['društvena pravednost', 'pravedna raspodjela prava, prilika, dobara i tereta u društvu'],
    ['raspodjeljujuća pravednost', 'dijeljenje dobara i časti prema nekom mjerilu'],
    ['ispravljajuća pravednost', 'popravljanje štete nastale u odnosima među ljudima'],
    ['formalna jednakost', 'ista pravila i prava za sve'],
    ['jednakost prilika', 'stvarna mogućnost da se dođe do položaja i dobara'],
    ['veo neznanja', 'neznanje o vlastitu položaju pri izboru načela pravednosti'],
    ['načelo razlike', 'nejednakosti moraju najviše koristiti najslabije stojećima'],
    ['eksploatacija', 'kod Marxa: prisvajanje viška vrijednosti tuđeg rada'],
    ['otuđenje', 'udaljenost radnika od proizvoda, rada, vlastitih mogućnosti i drugih ljudi'],
    ['socijalizam', 'stajališta koja traže društveno vlasništvo ili nadzor i solidarnost'],
    ['ljudska prava', 'prava koja pripadaju svakom čovjeku'],
    ['feminizam', 'teorije i pokreti protiv podređivanja žena'],
    ['rod', 'društvene uloge i očekivanja vezana uz spol'],
    ['patrijarhat', 'poredak odnosa u kojem prevladava muška moć'],
  ],

  ciljevi: [
    ['Objašnjavam što je društvena pravednost i razlikujem vrste jednakosti.', [DP, JED]],
    ['Tumačim Rawlsova načela pravednosti i primjenjujem ih na primjer.', [RAW]],
    ['Objašnjavam Marxove pojmove klase, eksploatacije i otuđenja te ih povezujem sa socijalizmom.', [MARX, SOC]],
    ['Obrazlažem univerzalnost ljudskih prava i prosuđujem sukob prava.', [LJP]],
    ['Razlikujem feminističke struje i vrednujem njihove prigovore.', [FEM]],
    ['Razlikujem misaone sustave o pravednom društvu prema vrijednostima, uzrocima nepravde i rješenjima.', [RAZ]],
    ['Razvrstavam misaone sustave prema jasno navedenom kriteriju.', [KLA]],
  ],
}

export default poglavlje
