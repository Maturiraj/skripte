// F15 · Relativizam i univerzalnost. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski; zamišljeni likovi i tekstovi tako su označeni.
const N = '3.2.4'
const REL = '3/eticki-relativizam'
const UNI = '3/eticki-univerzalizam'
const PRA = '3/pravednost-kao-moralno-nacelo'
const DIS = '3/diskurzivna-etika'
const NIE = '3/nietzsche-o-moralu'
const RAW = '3/rawls-izvorni-polozaj'

const poglavlje = {
  broj: 15,
  oznaka: 'F15',
  naslov: 'Relativizam i univerzalnost',
  uvod: 'Vrijede li neke moralne norme za sve ljude ili svaka kultura, doba i osoba imaju svoje? U ovom poglavlju razlikuješ relativizam i univerzalizam te uspoređuješ kako o moralu i pravednosti razmišljaju Nietzsche, Habermas i Rawls.',
  trajanje: '110 min',

  dijagnostika: [
    { q: 'Što tvrdi etički relativizam?', o: ['Ispravnost moralnih sudova ovisi o nekom okviru, primjerice o kulturi.', 'Ljudi u različitim kulturama imaju različite običaje, i ništa više od toga.', 'Moralni sudovi nemaju nikakva smisla i treba ih posve prestati izricati.', 'Postoji jedno moralno pravilo koje obvezuje svako razumno biće.'], t: 0, exp: 'Relativizam je tvrdnja o tome **u odnosu na što** je nešto moralno ispravno. Sama činjenica da se običaji razlikuju još nije relativizam.', lekcija: 'dva-stajalista' },
    { q: 'Koja tvrdnja izražava etički univerzalizam?', o: ['Ono što većina ljudi trenutačno misli uvijek je ispravno.', 'Barem neka moralna načela vrijede za sve ljude.', 'Sve kulture u praksi već slijede potpuno iste običaje.', 'Svatko sam određuje što je dobro samo za njega.'], t: 1, exp: 'Univerzalizam govori o **valjanosti** načela. Ne tvrdi da ih svi poznaju ili poštuju.', lekcija: 'dva-stajalista' },
    { q: 'Kako Nietzsche pristupa moralnim vrijednostima?', o: ['Dokazuje da ih je razum otkrio jednom zauvijek.', 'Izvodi ih iz računa najveće sreće najvećeg broja.', 'Pita kako su nastale i kakvom životu služe.', 'Utemeljuje ih na suglasnosti svih sudionika rasprave.'], t: 2, exp: 'Nietzsche provodi **genealogiju** morala: istražuje podrijetlo vrijednosti i zatim propituje njihovu vrijednost.', lekcija: 'nietzsche' },
    { q: 'Prema diskurzivnoj etici, norma je valjana ako', o: ['je propiše zakonito izabrana vlast i objavi je javnosti', 'proizlazi iz predaje koju zajednica dugo, vjerno i dosljedno čuva', 'donosi najviše ugode onima koji o njoj glasaju', 'bi je mogli prihvatiti svi na koje utječe, u slobodnoj raspravi'], t: 3, exp: 'Mjerilo nije stvarno glasanje ni sila, nego mogući pristanak svih pogođenih u raspravi bez prisile.', lekcija: 'diskurz' },
    { q: 'Čemu služi Rawlsov „veo neznanja”?', o: ['Da pri izboru načela nitko ne može pogodovati vlastitom položaju.', 'Da sudionici ne znaju ništa o gospodarstvu ni o ljudskom društvu.', 'Da građani ne doznaju koje su odluke donijele njihove vlasti.', 'Da pokaže kako je prvobitno čovječanstvo doista živjelo bez zakona.'], t: 0, exp: 'Iza vela ne znaš tko ćeš biti, pa nepristrano biraš načela. Opće činjenice o društvu pritom ostaju poznate.', lekcija: 'rawls' },
  ],

  lekcije: [
    {
      id: 'dva-stajalista',
      naslov: 'Etički relativizam i univerzalizam',
      pokriva: [REL, UNI, N],
      blokovi: [
        { p: 'U jednoj se zajednici od gosta očekuje da pojede sve s tanjura, u drugoj da nešto ostavi. Ovdje lako kažeš: stvar običaja. Ali vrijedi li isto za ropstvo ili mučenje nevinih? O tom pitanju raspravljaju relativizam i univerzalizam.' },
        { p: '**Etički relativizam** tvrdi da moralni sud nije ispravan sam po sebi, nego u odnosu na neki okvir. **Kulturni relativizam** taj okvir vidi u normama kulture ili društva, a **subjektivizam** u stavovima pojedinca. Prema tome stajalištu nema neovisnog mjerila koje bi presudilo koji je okvir „pravi”.' },
        { p: '**Etički univerzalizam** tvrdi da barem neka moralna načela vrijede za sve ljude, bez obzira na to gdje i kada žive. To ne znači da se svi običaji moraju izjednačiti. Isto načelo, primjerice poštovanje prema gostu, može se u različitim sredinama očitovati na različite načine.' },
        { kljuc: ['Opis neslaganja nije isto što i relativizam', '**Opisna** tvrdnja: „Ljudi se ne slažu o tome što je ispravno.” **Metaetička** (relativistička) tvrdnja: „Ne postoji mjerilo koje vrijedi iznad njihovih okvira.” Iz prve sama po sebi ne slijedi druga, jer se ljudi mogu ne slagati i zato što neki od njih griješe.'] },
        { tablica: { naslov: 'Argumenti i teškoće', zaglavlje: ['Stajalište', 'Što mu ide u prilog', 'S čime se mora nositi'], redci: [
          ['relativizam', 'stvarna raznolikost morala; oprez prema nametanju vlastitih mjerila', 'kako onda kritizirati nepravednu praksu vlastitog ili tuđeg društva'],
          ['univerzalizam', 'omogućuje kritiku nepravde i govor o pravima svakog čovjeka', 'kako opravdati načela i ne proglasiti svoje navike općima'],
        ] } },
        { greske: ['Relativizam nije isto što i tolerancija: ako je tolerancija obveza za **sve**, to je već univerzalna norma.', 'Univerzalizam ne tvrdi da svi ljudi već misle isto.', 'Primjena načela ovisna o okolnostima još ne znači da je i samo načelo relativno.'] },
        { primjer: {
          id: 'pr-reformatorica', pokriva: [REL, UNI, N],
          q: 'Zamišljena zajednica ne dopušta djevojčicama školovanje. Zamišljena stanovnica Dora tvrdi da je to nepravedno. Kako bi njezinu kritiku procijenili kulturni relativist i univerzalist?',
          koraci: [
            'Dosljedni kulturni relativist mjerilo nalazi u normama same zajednice. Ako zabrana izražava te norme, Dorina tvrdnja da je zabrana pogrešna teško može biti istinita.',
            'Univerzalist pita postoji li načelo koje vrijedi za svakoga, primjerice jednako uvažavanje osoba. Ako postoji, zajednica može biti u zabludi, a Dora u pravu.',
            'Vrednovanje: prvi odgovor štiti od oholog suđenja izvana, ali otežava reformu iznutra. Drugi omogućuje kritiku, no mora obrazložiti svoje načelo.',
          ],
          odgovor: 'Spor nije samo o školi, nego o tome postoji li mjerilo kojim se smiju vrednovati same norme zajednice.',
        } },
        { provjera: { q: '„Kulture se razlikuju u moralnim uvjerenjima, dakle nijedno uvjerenje nije točnije od drugoga.” Što je slabost argumenta?', o: ['Premisa je sigurno netočna jer sve kulture misle jednako.', 'Iz činjenice neslaganja ne slijedi da nitko nije u pravu.', 'Zaključak je univerzalistički, pa proturječi samoj premisi.', 'Argument ne spominje nijednog filozofa koji bi ga potvrdio.'], t: 1, exp: 'Potrebna je dodatna premisa. Ljudi se mogu razilaziti i o pitanjima na koja postoji bolji i lošiji odgovor.' } },
      ],
    },
    {
      id: 'nietzsche',
      naslov: 'Nietzsche: podrijetlo i vrijednost morala',
      pokriva: [NIE, REL, UNI, N],
      blokovi: [
        { p: 'Friedrich Nietzsche (1844. – 1900.) ne pita samo koja su moralna pravila ispravna. Pita nešto neugodnije: odakle potječu naše vrijednosti „dobro” i „zlo” i koliko one same vrijede. Takvo istraživanje podrijetla naziva **genealogijom**, osobito u djelu *Uz genealogiju morala* (1887.).' },
        { p: 'U toj genealogiji razlikuje dva tipa vrednovanja. **Moral gospodara** polazi od samopotvrđivanja: „dobro” je ono plemenito, snažno i stvaralačko, a „loše” ono što se od toga razlikuje kao nisko i obično. **Moral robova** (robovski moral) polazi od reakcije: najprije moćnika proglašava „zlim”, a zatim „dobrim” naziva poniznost, strpljivost i bezopasnost.' },
        { p: 'Pokretač toga preokreta vrijednosti jest **resantiman**: potisnuta, dugotrajna ogorčenost onih koji se ne mogu izravno suprotstaviti. Nietzsche smatra da su kršćanski i srodni moral naslijedili takvo vrednovanje te da moral koji sve mjeri istim pravilom može sputavati iznimne pojedince. Zalaže se za **prevrednovanje vrijednosti** i život koji sam stvara smisao.' },
        { kljuc: ['Perspektivizam', 'Nietzsche dovodi u pitanje spoznaju oslobođenu svakoga gledišta: tumačimo uvijek iz neke perspektive, s nekim potrebama i interesima. Zato kritizira moral koji se predstavlja kao bezuvjetan za sve. Česta su tumačenja da je relativist, no to je sporno: on otvoreno **rangira** vrijednosti prema tome potiču li ili slabe život.'] },
        { greske: ['„Moral gospodara” i „moral robova” nisu samo nazivi za društvene slojeve, nego i za načine vrednovanja.', 'Nietzscheova kritika morala nije savjet da svatko radi što mu se trenutačno prohtije; on cijeni i samosvladavanje.', 'Genealogija sama ne dokazuje da je neka vrijednost loša: pokazati podrijetlo i ocijeniti vrijednost dva su koraka.'] },
        { primjer: {
          id: 'pr-skromnost', pokriva: [NIE, N],
          q: 'Zamišljeni Vito ne usuđuje se natjecati, a nadarenu kolegicu naziva umišljenom i kaže da je jedino ispravno ne isticati se. Protumači to iz Nietzscheove perspektive.',
          koraci: [
            'Uoči smjer vrednovanja: Vito ne kreće od onoga što sam želi ostvariti, nego od osude kolegice.',
            'Poveži s resantimanom: vlastitu nemoć ili strah predstavlja kao moralnu prednost, to jest skromnost.',
            'Ograniči zaključak: nije svaka skromnost resantiman. Potrebni su razlozi i pobude, a njih iz jednog čina ne znamo sigurno.',
          ],
          odgovor: 'Nietzsche bi posumnjao da se iza pohvale neisticanja krije reaktivno vrednovanje, ali to je tumačenje koje treba potkrijepiti.',
        } },
        { provjera: { q: 'Što je u Nietzscheovoj genealogiji obilježje robovskog morala?', o: ['Polazi od ponosne potvrde vlastite snage i stvaralaštva.', 'Traži pristanak svih pogođenih u slobodnoj raspravi.', 'Nastaje reakcijom: najprije drugoga proglašava zlim.', 'Bira načela ne znajući vlastiti položaj u društvu.'], t: 2, exp: 'Robovski je moral reaktivan. Njegovo „dobro” oblikuje se kao suprotnost onome što je prethodno osudio.' } },
      ],
    },
    {
      id: 'pravednost',
      naslov: 'Pravednost kao moralno načelo',
      pokriva: [PRA, UNI, REL, N],
      blokovi: [
        { p: '**Pravednost** kao moralno načelo traži da svakome pripadne ono što mu s razlogom pripada i da se s ljudima ne postupa proizvoljno. Jedna njezina jezgra glasi: jednake slučajeve tretiraj jednako, a različite postupanje opravdaj razlikom koja je doista bitna.' },
        { p: 'Što je bitna razlika? Nagradu za utrku s razlogom dobiva najbrži, a lijek onaj kojemu je potreban. Zato se pri raspodjeli pozivamo na različita mjerila: **jednakost**, **potrebu**, **zaslugu** ili unaprijed dogovorena pravila. Pravednost nije uvijek isto što i davanje svima istoga.' },
        { kljuc: ['Pravedno i zakonito', 'Zakon može biti uredno donesen, a ipak nepravedan. Da bi takvu rečenicu rekao smisleno, trebaš moralno mjerilo kojim sud o zakonu ne ovisi samo o samom zakonu.'] },
        { p: 'Univerzalist će reći da zahtjev za nepristranošću vrijedi za sve. Relativist će upozoriti da se predodžbe o zasluzi i pripadanju razlikuju među društvima. Nietzsche pak sumnja da zahtjev za jednakošću katkad skriva resantiman. Habermas i Rawls nude postupke kojima se pokušava doći do nepristranih odgovora.' },
        { primjer: {
          id: 'pr-stipendija', pokriva: [PRA, N],
          q: 'Zamišljena škola ima jednu pomoć za ekskurziju. Ana ima najbolje ocjene, a Borna si put inače ne može priuštiti. Kome je pravedno dati pomoć?',
          koraci: [
            'Odredi mjerila koja se sukobljavaju: zasluga govori u prilog Ani, potreba u prilog Borni.',
            'Pitaj za svrhu dobra: pomoć služi tome da učenik bez sredstava može sudjelovati, pa je potreba ovdje bitna razlika.',
            'Provjeri nepristranost: bi li isto mjerilo prihvatio i da ne znaš jesi li na Aninu ili Borninu mjestu? Provjeri i je li pravilo bilo unaprijed objavljeno.',
          ],
          odgovor: 'Obranjivo je dati pomoć Borni zbog svrhe pomoći. Da je riječ o nagradi za uspjeh, presudna bi mogla biti zasluga.',
        } },
        { provjera: { q: 'Koji primjer najjasnije krši zahtjev da se jednaki slučajevi tretiraju jednako?', o: ['Bolesniji pacijent dolazi na red prije zdravijega.', 'Učenik s teškoćom vida dobiva isti test, ali otisnut znatno većim slovima.', 'Brža natjecateljica dobiva medalju, a sporija ne.', 'Od dvaju istih prekršaja kažnjen je samo onaj nepoznatog učenika.'], t: 3, exp: 'Poznanstvo nije bitna razlika za kaznu. U ostalim primjerima razlika u postupanju ima relevantan razlog.' } },
      ],
    },
    {
      id: 'diskurz',
      naslov: 'Diskurzivna etika: norme pred svima pogođenima',
      pokriva: [DIS, UNI, PRA, N],
      blokovi: [
        { p: '**Diskurzivna etika** povezuje se ponajprije s Jürgenom Habermasom i Karl-Ottom Apelom. Polazi od toga da se sporna norma ne može opravdati samo u glavi jednog mislioca: treba je obrazlagati u **diskursu**, raspravi u kojoj se iznose i ispituju razlozi.' },
        { p: 'Habermasovo diskurzivno načelo, parafrazirano: valjane su samo one norme koje bi mogli prihvatiti svi na koje one utječu, kao sudionici racionalne rasprave. Uz to ide zahtjev **poopćivosti**: posljedice općega pridržavanja norme za interese svakoga moraju biti takve da ih svi pogođeni mogu prihvatiti.' },
        { tablica: { naslov: 'Uvjeti poštene rasprave (pojednostavljeno)', zaglavlje: ['Uvjet', 'Što se traži', 'Kršenje'], redci: [
          ['uključenost', 'svi pogođeni mogu sudjelovati', 'o mlađima se odlučuje bez njih'],
          ['jednakost', 'svatko može postavljati pitanja i iznositi razloge', 'riječ dobivaju samo utjecajni'],
          ['iskrenost', 'sudionici govore ono što doista misle', 'namjerno obmanjivanje radi koristi'],
          ['bez prisile', 'presuđuje snaga boljeg argumenta', 'prijetnja ili ucjena'],
        ] } },
        { p: 'Ti su uvjeti **ideal** kojemu se stvarne rasprave približavaju. Sličnost s Kantom je u poopćavanju, a razlika u tome što Kantov test maksime možeš provesti sam, dok diskurzivna etika traži razmjenu razloga među ljudima. Ona je univerzalistička, ali sadržaj svih normi ne propisuje unaprijed.' },
        { kljuc: ['Pristanak nije puko glasanje', 'Većina može izglasati normu na štetu manjine. Diskurzivna etika pita bi li je pogođeni mogli prihvatiti na temelju razloga, u slobodnoj i ravnopravnoj raspravi. Prigovor glasi da je takav ideal teško ostvariv i da neki pogođeni, primjerice buduće generacije, ne mogu sami govoriti.'] },
        { primjer: {
          id: 'pr-mobiteli', pokriva: [DIS, PRA, N],
          q: 'U zamišljenoj školi nastavničko vijeće bez učenika zabrani mobitele i na odmorima. Kako bi to procijenila diskurzivna etika?',
          koraci: [
            'Utvrdi pogođene: učenici, nastavnici i roditelji kojima se djeca trebaju javiti.',
            'Provjeri postupak: učenici nisu mogli iznijeti razloge ni odgovoriti na tuđe, pa uvjet uključenosti nije ispunjen.',
            'Razlikuj postupak od sadržaja: zabrana bi nakon poštene rasprave možda bila prihvaćena, možda s iznimkama. To unaprijed ne znamo.',
          ],
          odgovor: 'Norma još nije diskurzivno opravdana. Time nije dokazano da je njezin sadržaj pogrešan.',
        } },
        { provjera: { q: 'Što presuđuje u idealnom diskursu kako ga zamišlja Habermas?', o: ['Snaga boljeg argumenta među ravnopravnim sudionicima.', 'Ugled govornika koji o temi imaju najdulje iskustvo.', 'Broj glasova, bez obzira na to kako se do njih došlo.', 'Predaja zajednice koju nitko od sudionika ne preispituje.'], t: 0, exp: 'Autoritet, brojnost ili običaj sami ne opravdavaju normu. Razlozi moraju biti izloženi ispitivanju.' } },
      ],
    },
    {
      id: 'rawls',
      naslov: 'Rawls: izvorni položaj i veo neznanja',
      pokriva: [RAW, PRA, UNI, N],
      blokovi: [
        { p: 'John Rawls u djelu *Teorija pravednosti* (1971.) pita koja bi načela za temeljne ustanove društva izabrali slobodni i jednaki ljudi u poštenim uvjetima. Taj zamišljeni početni položaj zove se **izvorni položaj**. To je misaoni pokus, a ne povijesni događaj.' },
        { p: 'Sudionici biraju iza **vela neznanja**: ne znaju svoj društveni položaj, imovinu, spol, podrijetlo, prirodne darove ni vlastitu predodžbu dobra života. Znaju opće činjenice o društvu i da svakome trebaju neka **primarna dobra**, primjerice slobode, prilike i prihodi. Razumni su i brinu za svoje interese.' },
        { p: 'Rawls tvrdi da bi u takvoj neizvjesnosti bili oprezni i izabrali dva načela. **Prvo:** svatko ima jednake temeljne slobode. **Drugo:** društvene i ekonomske nejednakosti dopustive su ako su vezane uz položaje otvorene svima pod **pravednom jednakošću prilika** i ako su na najveću korist najslabije stojećima (**načelo razlike**). Prvo načelo ima prednost.' },
        { kljuc: ['Maksimin', 'Pri izboru pod dubokom neizvjesnošću usporedi **najgore ishode** pojedinih mogućnosti i biraj onu čiji je najgori ishod najbolji. Kritičari prigovaraju da je to pretjerano oprezno. Rawls ga smatra razumnim jer su ulozi iznimno visoki, a izbor se ne ponavlja.'] },
        { p: 'Rawls odbacuje zamisao da je dopušteno žrtvovati temeljne slobode nekih radi većeg zbroja koristi. Pojedinosti o pravednoj državi i raspodjeli proučavaš u poglavlju o pravednosti i jednakosti; ovdje je važan **postupak** kojim se opravdavaju načela.' },
        { primjer: {
          id: 'pr-drustva', pokriva: [RAW, PRA],
          q: 'Iza vela neznanja biraš između zamišljenih raspodjela prihoda za tri skupine, uz jednake slobode i prilike: A = 2, 10, 30; B = 6, 8, 12; C = 5, 9, 40. Što bira pravilo maksimina?',
          koraci: [
            'U svakoj raspodjeli nađi najlošije stanje: A ima 2, B ima 6, C ima 5.',
            'Usporedi samo ta najlošija stanja: najveće je 6.',
            'Primijeti cijenu: C ima najveći zbroj i više za dvije skupine, ali najslabije stojeći u njoj dobivaju manje nego u B.',
          ],
          odgovor: 'Maksimin bira B. Zbroj ili prosjek sami bi upućivali na drukčiji izbor.',
        } },
        { provjera: { q: 'Što sudionik u izvornom položaju **ne** zna?', o: ['da ljudima trebaju slobode i sredstva za život', 'hoće li se roditi u bogatoj ili siromašnoj obitelji', 'da društvena suradnja može donositi koristi', 'da izabrana načela uređuju temeljne ustanove'], t: 1, exp: 'Veo skriva pojedinosti o vlastitom položaju, ali ne i opće znanje potrebno za izbor načela.' } },
      ],
    },
    {
      id: 'usporedba',
      naslov: 'Povezivanje i usporedba sustava',
      pokriva: [N, REL, UNI, PRA, DIS, NIE, RAW],
      blokovi: [
        { p: 'Misaone sustave uspoređuj po istim pitanjima: Što je mjerilo ispravnoga? Vrijedi li ono za sve? Kako ga opravdavamo? Kakav karakter ili djelovanje ono potiče? Tako izbjegavaš dva nepovezana prepričavanja.' },
        { tablica: { naslov: 'Četiri odgovora', zaglavlje: ['Stajalište', 'Mjerilo ili polazište', 'Doseg', 'Mogući prigovor'], redci: [
          ['kulturni relativizam', 'norme kulture', 'unutar kulture', 'otežava kritiku tih normi'],
          ['Nietzsche', 'potiče li vrednovanje snagu i rast života', 'kritizira jedan moral za sve', 'tko i kako prosuđuje što život jača?'],
          ['diskurzivna etika', 'mogući pristanak svih pogođenih', 'univerzalan', 'idealni uvjeti rijetko su ostvareni'],
          ['Rawls', 'izbor iza vela neznanja', 'načela za temeljne ustanove', 'je li opisani izbor jedini razuman?'],
        ] } },
        { p: 'I Habermas i Rawls traže **nepristranost**, ali na različite načine: Rawls ograničava ono što birači znaju o sebi, a Habermas želi da stvarni sudionici sa svojim interesima razmjenjuju razloge. Poveznica s Kantom i Millom: Kant provjerava može li se maksima poopćiti, a Mill gleda posljedice za sreću svih pogođenih.' },
        { savjet: ['Kako napisati usporedbu', 'Napiši zajedničko pitanje, zatim barem jednu sličnost i jednu razliku, svaku obrazloži, primijeni na slučaj i na kraju procijeni prigovorom. Riječi „dok”, „međutim” i „zato” pokazuju da doista povezuješ.'] },
        { provjera: { q: 'Koja rečenica točno uspoređuje Rawlsa i Habermasa?', o: ['Obojica smatraju da pravedno postaje ono što određuje svaka kultura.', 'Rawls traži raspravu bez ikakvih pravila, a Habermas bez sudionika.', 'Obojica traže nepristranost; Rawls velom neznanja, Habermas raspravom.', 'Rawls opravdava načela silom, a Habermas voljom iznimnog pojedinca.'], t: 2, exp: 'Zajednički cilj je nepristrano opravdanje, a postupci se razlikuju.' } },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-tvrdnje', vrsta: 'razvrstaj', naslov: 'Opis, relativizam ili univerzalizam?', pokriva: [REL, UNI, N],
      q: 'Svaku zamišljenu izjavu razvrstaj prema onome što tvrdi.',
      skupine: ['samo opis razlika', 'etički relativizam', 'etički univerzalizam'],
      stavke: [
        ['„U dvama selima ljudi različito misle o nasljeđivanju.”', 0, 'Izjava bilježi neslaganje, ali ne kaže tko je u pravu ni postoji li mjerilo.'],
        ['„Ispravno je ono što nalažu norme društva u kojem se djeluje.”', 1, 'Ispravnost se veže uz okvir pojedinog društva.'],
        ['„Mučenje radi zabave pogrešno je ma gdje se događalo.”', 2, 'Sud se proteže na sva mjesta i sve ljude.'],
        ['„Moj sud da je laž loša vrijedi samo u odnosu na moje stavove.”', 1, 'To je subjektivistički oblik relativizma: okvir su stavovi pojedinca.'],
        ['„I kad neka država to poriče, svaki čovjek zaslužuje poštovanje.”', 2, 'Načelo se ne ukida time što ga neka zajednica ne priznaje.'],
      ],
    },
    {
      id: 'v-mislioci', vrsta: 'razvrstaj', naslov: 'Čije je polazište?', pokriva: [NIE, DIS, RAW, N],
      q: 'Svaku parafraziranu misao ili postupak pridruži autoru.',
      skupine: ['Nietzsche', 'Habermas', 'Rawls'],
      stavke: [
        ['Istraži iz kakvih je pobuda nastao par pojmova „dobro” i „zlo”.', 0, 'To je genealoško pitanje o podrijetlu vrijednosti.'],
        ['Izaberi načela ne znajući hoćeš li biti među povlaštenima.', 2, 'Riječ je o izboru iza vela neznanja.'],
        ['Pozovi sve pogođene da ravnopravno ispitaju razloge za normu.', 1, 'Valjanost norme ispituje se u praktičnom diskursu.'],
        ['Posumnjaj da pohvala poniznosti može izrasti iz ogorčenosti.', 0, 'To je kritika resantimana u robovskom moralu.'],
        ['Nejednakost mora biti na najveću korist najslabije stojećima.', 2, 'To je načelo razlike, dio drugog načela pravednosti.'],
      ],
    },
    {
      id: 'v-postupak', vrsta: 'poredaj', naslov: 'Ispitaj normu u diskursu', pokriva: [DIS, PRA],
      q: 'Zamišljeni stanari spore se o noćnom korištenju zajedničke praonice. Poredaj korake diskurzivnog ispitivanja.',
      niz: ['Utvrđuju na koje će sve stanare pravilo utjecati.', 'Uključuju sve pogođene i jamče im jednako pravo na riječ.', 'Iznose i ispituju razloge i posljedice prijedloga za interese svakoga.', 'Prihvaćaju pravilo koje svi mogu podržati na temelju tih razloga.'],
      exp: 'Najprije treba znati tko je pogođen, zatim osigurati sudjelovanje, ispitati razloge i tek tada suditi o pristanku.',
    },
    {
      id: 'v-veo', vrsta: 'otvoreni', naslov: 'Primijeni veo neznanja', pokriva: [RAW, PRA, N],
      q: 'Zamišljeni grad odlučuje hoće li sve javne zgrade dobiti dizala i rampe, iako to poskupljuje gradnju. Kako bi o tome razmišljao netko u Rawlsovu izvornom položaju? Dodaj jedan mogući prigovor.',
      kriteriji: ['Objašnjava da sudionik ne zna hoće li imati teškoće s kretanjem.', 'Povezuje izbor s jednakim prilikama ili položajem najslabije stojećih.', 'Iznosi smislen prigovor, primjerice o trošku ili opsegu primjene, i odgovara na njega.'],
      ogledni: 'Ne znajući hoću li koristiti kolica, ne bih pristao na pravilo koje me može isključiti iz škole ili ureda, pa bih birao pristupačne zgrade radi jednakih prilika. Prigovor je da novac nedostaje drugdje. Odgovaram da se rok gradnje može prilagoditi, ali pristup ustanovama ne smije ovisiti o sreći. Ovo je primjena Rawlsove ideje, jer on veo ponajprije koristi za temeljna načela.',
    },
    {
      id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Analiziraj zamišljeni govor', pokriva: [NIE, PRA, N],
      q: 'Pročitaj zamišljeni tekst: „Oni koji briljiraju samo se razmeću. Mi koji ništa ne pokušavamo jedini smo dobri. Zato je pravedno da nitko ne dobije priznanje.” Protumači ga Nietzscheovim pojmovima i ocijeni zaključak o pravednosti.',
      kriteriji: ['Prepoznaje da se vlastita dobrota gradi na osudi drugih, kao u robovskom moralu.', 'Objašnjava moguću ulogu resantimana, uz oprez da je riječ o tumačenju.', 'Ocjenjuje zaključak pozivajući se na bitne razlike, primjerice zaslugu.'],
      ogledni: 'Govornik najprije osuđuje uspješne, a tek potom sebe naziva dobrim. To nalikuje reaktivnom vrednovanju i možda izražava resantiman. Zaključak je slab: ako je priznanje namijenjeno postignuću, razlika u postignuću bitna je i uskraćivanje svima zahtijeva dodatni razlog. Samo neuspjeh ili neisticanje ne čine nekoga moralno boljim.',
    },
    {
      id: 'v-usporedba', vrsta: 'otvoreni', naslov: 'Usporedi dva odgovora', pokriva: [NIE, DIS, UNI, REL, N],
      q: 'Usporedi Nietzschea i diskurzivnu etiku s obzirom na pitanje mogu li norme vrijediti za sve. Navedi i jedan prigovor jednom od tih stajališta.',
      kriteriji: ['Točno izlaže Nietzscheovu sumnju prema jednom bezuvjetnom moralu za sve.', 'Točno izlaže univerzalističko mjerilo diskurzivne etike.', 'Obrazlaže prigovor i razlikuje ga od pukog neslaganja.'],
      ogledni: 'Nietzsche pita iz čijih potreba nastaju vrijednosti i sumnja da isti moral pogoduje svakome. Diskurzivna etika smatra da norma može općenito vrijediti ako je svi pogođeni mogu prihvatiti u slobodnoj raspravi. Njoj se može prigovoriti da stvarne rasprave opterećuje nejednaka moć. Nietzscheu se može prigovoriti da nije jasno tko pošteno procjenjuje što jača život. Time ga još ne treba svesti na relativista.',
    },
    {
      id: 'v-gostoprimstvo', vrsta: 'otvoreni', naslov: 'Običaj ili načelo?', pokriva: [REL, UNI, PRA],
      q: 'Zamišljena putnica tvrdi: „Budući da se pozdravi razlikuju među narodima, razlikuje se i je li dopušteno poniziti stranca.” Ocijeni taj zaključak.',
      kriteriji: ['Razlikuje oblik običaja od moralnog načela koje on može izražavati.', 'Objašnjava zašto iz raznolikosti pozdrava ne slijedi dopuštenost ponižavanja.', 'Navodi što bi relativist ipak mogao odgovoriti.'],
      ogledni: 'Pozdravi mogu na različite načine izražavati isto poštovanje, pa njihova raznolikost ne dokazuje da je ponižavanje ponegdje ispravno. Za to treba dodatni argument. Relativist može reći da je i samo značenje ponižavanja i poštovanja određeno kulturom; univerzalist zatim mora pokazati zašto dostojanstvo osobe vrijedi i izvan jedne kulture.',
    },
  ],

  kviz: [
    { q: 'Koji je okvir moralne ispravnosti u subjektivizmu?', o: ['stavovi pojedinca koji sudi', 'zakoni države u kojoj živi', 'pristanak svih pogođenih', 'izbor iza vela neznanja'], t: 0, pokriva: [REL], exp: 'Subjektivizam ispravnost veže uz stavove pojedinca, a kulturni relativizam uz norme kulture.' },
    { q: 'Što univerzalist **ne** mora tvrditi?', o: ['da neka načela vrijede i izvan njegove zajednice', 'da svi ljudi ta načela već prihvaćaju i poštuju', 'da se društvena praksa može moralno kritizirati', 'da neslaganje ne isključuje mogućnost zablude'], t: 1, pokriva: [UNI], exp: 'Valjanost načela nije isto što i njegova raširenost.' },
    { q: 'Što Nietzsche naziva genealogijom morala?', o: ['popis obiteljskih pravila koja se prenose naraštajima', 'dokaz da je moral nepromjenjiv i vječan', 'istraživanje podrijetla moralnih vrijednosti', 'dogovor o normama među svim pogođenima'], t: 2, pokriva: [NIE], exp: 'Genealogija pita kako su vrijednosti nastale i time otvara pitanje njihove vrijednosti.' },
    { q: 'Što je resantiman?', o: ['ponosna radost zbog vlastita stvaralaštva', 'razborito odabrana sredina između dviju suprotnih krajnosti', 'pravilo izbora najboljega najgoreg ishoda', 'dugotrajna ogorčenost koja ne nalazi izravan odušak'], t: 3, pokriva: [NIE], exp: 'Za Nietzschea takva ogorčenost može postati stvaralačka snaga reaktivnog vrednovanja.' },
    { q: 'Kada je različito postupanje spojivo s pravednošću?', o: ['Kad se temelji na razlici bitnoj za ono o čemu se odlučuje.', 'Kad onaj koji odlučuje bolje poznaje jednu od dviju strana.', 'Kad većina želi da manjina u svemu dobije manje.', 'Kad razlog postupanja nitko ne smije doznati ni ispitati.'], t: 0, pokriva: [PRA], exp: 'Primjerice, potreba je bitna za raspodjelu lijeka, a poznanstvo nije.' },
    { q: 'Što znači reći da je neki zakon nepravedan?', o: ['Da sigurno nije donesen propisanim postupkom.', 'Da ga se može moralno vrednovati unatoč zakonitosti.', 'Da ga barem jedna osoba u državi ne voli.', 'Da se isti zakon ne primjenjuje u drugim državama.'], t: 1, pokriva: [PRA, UNI], exp: 'Zakonitost i pravednost nisu istoznačne.' },
    { q: 'Kako se diskurzivna etika razlikuje od samostalnog ispitivanja maksime?', o: ['Posve odbacuje razloge i oslanja se na osjećaje.', 'Sud prepušta najmudrijem članu zajednice.', 'Traži stvarnu razmjenu razloga među pogođenima.', 'Odriče se svake težnje da norma vrijedi općenito.'], t: 2, pokriva: [DIS, UNI], exp: 'Poopćavanje ostaje važno, ali postaje dijaloško.' },
    { q: 'Vijeće prijetnjom iznudi suglasnost za novo pravilo. Što slijedi prema diskurzivnoj etici?', o: ['Pravilo vrijedi jer su na kraju svi rekli „da”.', 'Pravilo vrijedi ako ga vijeće smatra korisnim.', 'Pravilo je pravedno samo za one koji su prijetili.', 'Suglasnost ga ne opravdava jer nije slobodna.'], t: 3, pokriva: [DIS, PRA], exp: 'Prisila krši uvjet rasprave; presuđivati trebaju razlozi.' },
    { q: 'Što je izvorni položaj?', o: ['misaoni pokus o poštenom izboru načela', 'povijesna skupština prvih ljudskih zajednica', 'stvarni popis imovine prije njezine podjele', 'stupanj u razvoju morala svakog pojedinca'], t: 0, pokriva: [RAW], exp: 'Izvorni položaj zamišljena je situacija kojom Rawls modelira poštene uvjete.' },
    { q: 'Kada su prema Rawlsovu načelu razlike nejednakosti prihvatljive?', o: ['Kad povećavaju ukupno bogatstvo, ma tko ga dobio.', 'Kad su na najveću korist najslabije stojećima.', 'Kad ih sposobniji smatraju svojom zaslugom.', 'Kad ukidaju neke temeljne slobode siromašnih.'], t: 1, pokriva: [RAW, PRA], exp: 'Uz to vrijede jednake temeljne slobode i pravedna jednakost prilika.' },
    { q: 'Što povezuje Rawlsa i diskurzivnu etiku?', o: ['mjerilo je predaja pojedine zajednice', 'pravedno je ono što jača iznimne pojedince', 'traže nepristrano opravdanje načela ili normi', 'odbacuju svako postavljanje općih načela'], t: 2, pokriva: [N, RAW, DIS], exp: 'Rawls se služi velom neznanja, a Habermas ravnopravnom raspravom.' },
    { q: 'Koji prigovor izravno pogađa dosljedni kulturni relativizam?', o: ['Pretpostavlja da sve kulture imaju iste norme.', 'Zahtijeva da pojedinac prije svakog čina izračuna sve posljedice.', 'Nameće svim narodima jedan te isti običaj.', 'Teško objašnjava opravdanu kritiku normi vlastite kulture.'], t: 3, pokriva: [REL, N], exp: 'Ako norme kulture određuju ispravno, reformator koji ih odbacuje teško može biti u pravu.' },
  ],

  sazetak: [
    ['Etički relativizam', 'Ispravnost moralnog suda ovisi o okviru, primjerice kulturi ili stavovima pojedinca.'],
    ['Etički univerzalizam', 'Barem neka moralna načela vrijede za sve ljude.'],
    ['Pravednost', 'Zahtjev da se ne postupa proizvoljno i da se razlike u postupanju opravdaju bitnim razlozima.'],
    ['Nietzsche', 'Genealogijom propituje podrijetlo i vrijednost morala; kritizira resantiman i jedan moral za sve.'],
    ['Diskurzivna etika', 'Norme opravdava mogući pristanak svih pogođenih u slobodnoj i ravnopravnoj raspravi.'],
    ['Rawls', 'Izbor iza vela neznanja vodi, po njegovu argumentu, jednakim slobodama i uređenim nejednakostima.'],
    ['Usporedba', 'Uspoređuj mjerilo, doseg, opravdanje i prigovore.'],
  ],

  kartice: [
    ['etički relativizam', 'stajalište da moralna ispravnost ovisi o nekom okviru'],
    ['kulturni relativizam', 'ispravnost se određuje u odnosu na norme kulture'],
    ['subjektivizam', 'ispravnost se određuje u odnosu na stavove pojedinca'],
    ['etički univerzalizam', 'barem neka načela vrijede za sve'],
    ['pravednost', 'nepristrano postupanje i davanje onoga što s razlogom pripada'],
    ['genealogija morala', 'istraživanje podrijetla moralnih vrijednosti'],
    ['moral gospodara', 'vrednovanje koje polazi od samopotvrđivanja'],
    ['moral robova', 'reaktivno vrednovanje koje polazi od osude moćnijega kao zloga'],
    ['resantiman', 'potisnuta i dugotrajna ogorčenost koja oblikuje vrijednosti'],
    ['diskurs', 'rasprava u kojoj se ispituju razlozi za sporne tvrdnje i norme'],
    ['diskurzivna etika', 'etika koja norme opravdava raspravom svih pogođenih'],
    ['izvorni položaj', 'misaoni pokus o izboru načela pravednosti'],
    ['veo neznanja', 'neznanje o vlastitu položaju i osobinama pri izboru načela'],
    ['načelo razlike', 'nejednakosti trebaju biti na najveću korist najslabije stojećima'],
    ['maksimin', 'izbor mogućnosti s najboljim najgorim ishodom'],
  ],

  ciljevi: [
    ['Razlikujem etički relativizam od univerzalizma i od pukog opisa razlika.', [REL, UNI]],
    ['Objašnjavam pravednost kao moralno načelo i primjenjujem je na slučaj.', [PRA]],
    ['Tumačim Nietzscheovu genealogiju i kritiku morala.', [NIE]],
    ['Objašnjavam kako diskurzivna etika ispituje valjanost norme.', [DIS]],
    ['Objašnjavam Rawlsov izvorni položaj i veo neznanja.', [RAW]],
    ['Povezujem, uspoređujem i vrednujem različite odgovore na pitanja o dobrom karakteru i djelovanju.', [N]],
  ],
}

export default poglavlje
