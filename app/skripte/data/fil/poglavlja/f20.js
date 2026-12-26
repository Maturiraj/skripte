// F20 · Sloboda i zajedničko dobro. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski; zamišljeni likovi, mjesta i tekstovi tako su označeni.
const SUS = '4.2.4'
const PS = '4/politicka-sloboda'
const TOL = '4/tolerancija'
const PK = '4/patriotizam-i-kozmopolitizam'
const LIB = '4/liberalizam'
const KON = '4/konzervativizam'
const LDS = '4/liberalno-demokratsko-stajaliste'

const poglavlje = {
  broj: 20,
  oznaka: 'F20',
  naslov: 'Sloboda i zajedničko dobro',
  uvod: 'Koliko smiješ živjeti po svome, a koliko duguješ zajednici u kojoj živiš? U ovom poglavlju razlikuješ pojmove političke slobode, ispituješ granice tolerancije te uspoređuješ patriotizam i kozmopolitizam. Zatim povezuješ liberalno, konzervativno i liberalno demokratsko stajalište.',
  trajanje: '110 min',

  dijagnostika: [
    { q: 'Što se najčešće naziva negativnom slobodom?', o: ['slobodu koja šteti drugima i zato zaslužuje osudu', 'odsutnost vanjskog uplitanja u ono što želiš činiti', 'sposobnost da vladaš vlastitim željama i nagonima', 'pravo da s drugima sudjeluješ u donošenju zakona'], t: 1, exp: '„Negativna” ne znači loša, nego se sloboda određuje onim čega nema: prepreka i uplitanja drugih.', lekcija: 'sloboda' },
    { q: 'Koga u strogom smislu možemo nazvati tolerantnim?', o: ['osobu koju tuđi običaj uopće ne zanima', 'osobu koja tuđi običaj rado prihvaća kao svoj', 'osobu kojoj običaj smeta, ali ga ima razloga trpjeti', 'osobu koja običaj zabranjuje čim joj zasmeta'], t: 2, exp: 'Tolerancija pretpostavlja neko neslaganje i ujedno razlog da se ipak ne zabranjuje.', lekcija: 'tolerancija' },
    { q: 'Što znači riječ kozmopolit po svojem grčkom podrijetlu?', o: ['građanin svijeta', 'branitelj domovine', 'prijatelj mudrosti', 'čuvar običaja'], t: 0, exp: 'Sastavljena je od riječi za svijet (kozmos) i građanina (polites).', lekcija: 'domovina' },
    { q: 'Koja je misao obilježje konzervativizma?', o: ['Društvo treba iznova urediti prema jednom razumskom nacrtu.', 'Svaka je naslijeđena ustanova po sebi sredstvo tlačenja.', 'Država ne smije postojati jer svaka vlast guši pojedinca.', 'Naslijeđene ustanove čuvaju iskustvo pa ih treba mijenjati oprezno.'], t: 3, exp: 'Konzervativci ne odbacuju svaku promjenu, ali ne vjeruju naglim prekrajanjima društva.', lekcija: 'stajalista' },
    { q: 'Što liberalna demokracija dodaje samoj vladavini većine?', o: ['pravo većine da po volji mijenja prava manjine', 'zaštitu temeljnih prava i ograničenja vlasti', 'prijenos svih odluka na skupinu stručnjaka', 'obvezu da svi građani jednako misle o dobru'], t: 1, exp: 'Većina odlučuje, ali unutar granica koje štite svakoga, pa i one koji su nadglasani.', lekcija: 'libdem' },
  ],

  lekcije: [
    {
      id: 'sloboda',
      naslov: 'Što je politička sloboda',
      pokriva: [PS, LIB, SUS],
      blokovi: [
        { p: 'U poglavlju o slobodi volje pitanje je bilo možeš li uopće birati drukčije. **Politička sloboda** postavlja drugo pitanje: što ti drugi ljudi, a osobito vlast, smiju braniti ili nametati i tko o tome odlučuje. Netko može imati slobodnu volju, a ipak živjeti u državi u kojoj ne smije javno reći što misli.' },
        { p: 'Isaiah Berlin u ogledu *Dva koncepta slobode* (1958.) razlikuje dva pojma. **Negativna sloboda** odgovara na pitanje koliki je prostor u kojem se drugi ne upleću u tvoje izbore. **Pozitivna sloboda** odgovara na pitanje tko upravlja: jesi li sam svoj gospodar i sudjeluješ li u odlukama koje te obvezuju.' },
        { autor: { ime: 'Isaiah Berlin', razdoblje: '1909.–1997.', djelo: '*Dva koncepta slobode* (1958.)', teza: 'Negativnu i pozitivnu slobodu treba razlikovati; pozitivna se može zloupotrijebiti kad netko tvrdi da bolje od tebe zna što tvoje „pravo ja” zapravo želi (parafraza).', pojmovi: ['negativna sloboda', 'pozitivna sloboda', 'pluralizam vrijednosti'], prigovor: 'Sama odsutnost zabrana malo vrijedi onome tko zbog siromaštva ili neznanja ne može ništa od dopuštenog učiniti.' } },
        { p: 'Berlin ne kaže da je pozitivna sloboda bezvrijedna. Upozorava na opasan korak: ako se „pravo ja” poistovjeti s razumom, narodom ili partijom, prisila se može prikazati kao oslobađanje. S druge strane, kritičari odgovaraju da sloboda bez stvarnih mogućnosti lako ostane samo slovo na papiru.' },
        { p: 'Treće, **republikansko** shvaćanje, koje danas razvija Philip Pettit, slobodu određuje kao **nedominaciju**. Nisi slobodan ako te netko može po svojoj volji ometati, čak i kad to trenutačno ne čini. Zato su potrebni zakoni i ustanove koji takvu samovolju onemogućuju.' },
        { usporedba: { zaglavlje: ['Shvaćanje', 'Glavno pitanje', 'Što ugrožava slobodu'], redci: [
          ['negativna sloboda', 'Koliko se drugi upleću?', 'zabrane, prisila i prepreke koje postavljaju ljudi'],
          ['pozitivna sloboda', 'Tko upravlja mojim životom?', 'isključenost iz odlučivanja i nedostatak vlasti nad sobom'],
          ['nedominacija', 'Može li me netko samovoljno ometati?', 'tuđa nekontrolirana moć, i kad miruje'],
        ] } },
        { primjer: {
          id: 'pr-sloboda', pokriva: [PS, SUS],
          q: 'Zamišljeni radnik Ilko smije javno govoriti što želi, ali zna da ga poslodavac može bez razloga otpustiti, pa šuti. Poslodavac to dosad nikad nije učinio. Je li Ilko slobodan?',
          koraci: ['Pogledaj negativnu slobodu: nema zabrane govora ni stvarnog uplitanja, pa se čini da je slobodan.', 'Pogledaj nedominaciju: poslodavac ga može kazniti po volji, a Ilko se zbog toga prilagođava.', 'Usporedi odgovore i reci koje im se mjerilo razlikuje: stvarno uplitanje ili sama mogućnost samovolje.'],
          odgovor: 'Prema uskom negativnom shvaćanju Ilku se nitko nije upleo u govor, a prema republikanskom nije slobodan jer ovisi o tuđoj samovolji. Rješenje koje bi ga oslobodilo jest pravilo koje brani otkaz bez opravdana razloga.',
        } },
        { greske: ['„Negativna sloboda je loša, a pozitivna dobra.” Nazivi ne vrednuju, nego opisuju dva različita pitanja.', '„Politička sloboda isto je što i slobodna volja.” Jedno se tiče odnosa među ljudima i s vlašću, drugo naravi ljudskog izbora.'] },
        { provjera: { q: 'Građanka inzistira da joj nije dovoljno da je država pusti na miru, nego želi glasati o pravilima grada. Koju slobodu ističe?', o: ['negativnu slobodu, shvaćenu kao prostor bez uplitanja', 'slobodu volje, shvaćenu kao neovisnost o uzrocima', 'pozitivnu slobodu, shvaćenu kao sudjelovanje u vlasti', 'slobodu savjesti, shvaćenu kao pravo na vjerovanje'], t: 2, exp: 'Naglasak je na tome tko donosi odluke: želi biti suautorica pravila koja je obvezuju.' } },
      ],
    },
    {
      id: 'tolerancija',
      naslov: 'Tolerancija i njezine granice',
      pokriva: [TOL, PS],
      blokovi: [
        { p: '**Tolerancija** (snošljivost) znači da ne zabranjuješ niti progoniš uvjerenje ili način života s kojim se ne slažeš, iako bi to možda mogao. U njoj su tri sastojka: **prigovor** (nešto smatraš pogrešnim ili lošim), **razlog prihvaćanja** (ipak ga imaš zašto trpjeti) i **granica** (ono što više ne treba trpjeti).' },
        { p: 'Zato tolerancija nije isto što i ravnodušnost, kojoj je svejedno, niti isto što i odobravanje, u kojem nema prigovora. Ne znači ni da su sva mišljenja jednako istinita: možeš nekoga otvoreno kritizirati i ujedno braniti njegovo pravo da govori.' },
        { p: 'John Locke u *Pismu o toleranciji* (1689.) tvrdi da se vjera ne može iznuditi silom te da država treba brinuti o građanskim dobrima, a ne o spasenju duša. Njegova tolerancija ipak ima uske granice: iz nje je, primjerice, isključio ateiste. Voltaire je kasnije, u *Raspravi o toleranciji* (1763.), pisao protiv vjerskog fanatizma.' },
        { autor: { ime: 'John Stuart Mill', razdoblje: '1806.–1873.', djelo: '*O slobodi* (1859.)', teza: 'Jedini opravdan razlog da se protiv nečije volje nad njim upotrijebi prisila jest spriječiti štetu drugima; vlastito dobro te osobe nije dovoljan razlog (parafraza).', pojmovi: ['načelo štete', 'sloboda mišljenja i rasprave', 'tiranija većine'], prigovor: 'Gotovo svaki čin nekako pogađa druge, pa je teško odrediti što se točno računa kao šteta.' } },
        { p: 'Mill brani i slobodu rasprave: ušutkano mišljenje može biti istinito ili djelomice istinito, a i kad je pogrešno, sukob s njim čuva da istina ne postane mrtva fraza. Uz to upozorava da slobodu ne guše samo zakoni, nego i pritisak većinskoga mišljenja. **Uvreda ili neugoda** same još nisu šteta u njegovu smislu.' },
        { p: 'Karl Popper u djelu *Otvoreno društvo i njegovi neprijatelji* (1945.) formulira **paradoks tolerancije**: neograničena tolerancija može dovesti do nestanka tolerancije ako je iskoriste oni koji je žele ukinuti. Pritom ne traži da se svaka netolerantna ideja odmah zabrani; dokle god joj se može suprotstaviti argumentima i javnim mnijenjem, zabrana nije mudra. Pravo na suzbijanje čuva za one koji odbijaju raspravu i posežu za silom (parafraza).' },
        { kljuc: ['Gdje povući granicu?', 'Granica treba razlog koji vrijedi za sve, a ne samo to što ti se nešto ne sviđa. U protivnom svatko svojega protivnika može proglasiti netolerantnim i tako opravdati vlastitu netoleranciju.'] },
        { primjer: {
          id: 'pr-tolerancija', pokriva: [TOL, PS],
          q: 'U zamišljenom gradu Lipovcu jedna udruga traži zabranu javnog skupa druge jer su joj njezini stavovi uvredljivi. Skup je najavljen kao miran. Kako bi tu primijenio Millovo načelo štete?',
          koraci: ['Utvrdi prigovor: postoji duboko neslaganje, pa je ovo uopće pitanje tolerancije.', 'Ispitaj štetu: uvrijeđenost sama nije šteta; bila bi to prijetnja, nasilje ili izravno poticanje na njega.', 'Predloži postupak koji nije zabrana: protuskup, javni odgovor, a zabranu čuvaj za slučaj stvarne opasnosti.'],
          odgovor: 'Prema Millu miran skup treba dopustiti, ma koliko se stavovi činili pogrešnima. Sud bi se promijenio da organizatori pozivaju okupljene da odmah napadnu neku skupinu.',
        } },
        { provjera: { q: 'Susjed smatra da je tuđe slavlje nekog blagdana besmisleno, ali ga ne ometa jer poštuje pravo drugih da žive po svojem. Što pokazuje?', o: ['toleranciju, jer prigovor postoji, a razlog trpjeti ga nadjačava', 'ravnodušnost, jer mu je posve svejedno što drugi rade', 'odobravanje, jer time priznaje da je blagdan vrijedan', 'netoleranciju, jer slavlje u sebi smatra besmislenim'], t: 0, exp: 'Neslaganje uz suzdržavanje od ometanja, i to iz razloga, upravo je struktura tolerancije.' } },
      ],
    },
    {
      id: 'domovina',
      naslov: 'Patriotizam i kozmopolitizam',
      pokriva: [PK, SUS],
      blokovi: [
        { p: '**Patriotizam** (domoljublje) je privrženost vlastitoj zemlji i briga za nju, uz spremnost da za njezino dobro nešto i učiniš. **Kozmopolitizam** je stajalište da su svi ljudi članovi jedne moralne zajednice, pa obveze prema njima ne prestaju na državnoj granici. Kiniku Diogenu iz Sinope pripisuje se odgovor da je „građanin svijeta”, a misao su dalje razvijali stoici.' },
        { p: 'Patriotizam nije isto što i **nacionalizam** u isključivom smislu, koji vlastitu naciju stavlja iznad drugih. Domoljub može oštro kritizirati svoju vlast upravo zato što mu je stalo. Kozmopolitizam pak ne mora značiti zahtjev za jednom svjetskom državom: često je riječ o moralnom, a ne institucionalnom stajalištu. Kant je u spisu *O vječnom miru* (1795.) zamislio savez slobodnih država i pravo stranca da pri dolasku ne bude dočekan neprijateljski.' },
        { usporedba: { zaglavlje: ['', 'Patriotizam', 'Kozmopolitizam'], redci: [
          ['komu dugujem brigu', 'osobito sugrađanima i vlastitoj zajednici', 'svakom čovjeku jer je čovjek'],
          ['snaga stajališta', 'pokreće na solidarnost i odgovornost', 'kritizira nepravdu i kad koristi „našima”'],
          ['glavni prigovor', 'može prijeći u pristranost i isključivost', 'može ostati apstraktan i bez topline'],
        ] } },
        { p: 'Alasdair MacIntyre u predavanju *Je li domoljublje vrlina?* (1984.) izlaže argument da moral učimo u konkretnoj zajednici, pa odanost njoj nije puka pristranost. Martha Nussbaum u ogledu o domoljublju i kozmopolitizmu (1994.) zagovara da prva odanost pripada zajednici svih ljudi, pri čemu bliže veze ne treba odbaciti. Postoje i srednji putovi: **ustavni patriotizam**, koji zastupa Jürgen Habermas, privrženost veže uz načela slobodnog i demokratskog poretka, a ne uz podrijetlo.' },
        { primjer: {
          id: 'pr-domovina', pokriva: [PK, SUS],
          q: 'Poplava pogodi zamišljenu državu Dubravu i njezinu susjedu. Zastupnica tvrdi: „Sva pomoć najprije našima.” Kako bi odgovorili umjereni patriot i kozmopolit?',
          koraci: ['Umjereni patriot polazi od posebnih obveza prema sugrađanima, ali priznaje da one imaju granicu.', 'Kozmopolit polazi od jednake vrijednosti svakoga, pa pita gdje je nevolja veća i gdje pomoć više može učiniti.', 'Nađi dodir: oba mogu prihvatiti prednost domaćih pri sličnoj potrebi, a pomoć susjedima kad im prijeti životna opasnost.'],
          odgovor: 'Spor nije nužno sukob ljubavi i mržnje prema domovini, nego pitanje koliku težinu imaju posebne veze u odnosu na jednaku vrijednost svih. „Sva pomoć” teško je braniti čak i umjerenom patriotu.',
        } },
        { provjera: { q: 'Koja bi tvrdnja najbolje odgovarala ustavnom patriotizmu?', o: ['Domovinu volim jer su svi u njoj istoga podrijetla i vjere.', 'Nijedna država ne zaslužuje privrženost, samo čovječanstvo.', 'Domovina je uvijek u pravu i ne treba je javno kritizirati.', 'Ponosim se poretkom koji svima jamči jednaka prava i glas.'], t: 3, exp: 'Privrženost se veže uz zajednička politička načela, a ne uz podrijetlo ili bezuvjetnu poslušnost.' } },
      ],
    },
    {
      id: 'stajalista',
      naslov: 'Liberalizam i konzervativizam',
      pokriva: [LIB, KON, SUS],
      blokovi: [
        { p: '**Liberalizam** je skup stajališta kojima je polazište sloboda i jednaka vrijednost pojedinca. Vlast treba opravdanje, ograničena je pravima i zakonom, a država ne bi trebala svima nametati jednu predodžbu dobrog života. Među korijenima su Lockeova prirodna prava i Millova obrana individualnosti.' },
        { p: 'Liberali se razilaze oko države. **Klasični** liberalizam naglašava slobodu od uplitanja, vlasništvo i slobodno tržište. **Socijalni** liberalizam drži da se slobodom stvarno služimo tek uz obrazovanje i osnovnu sigurnost; Rawlsova teorija pravednosti, koju poznaješ iz poglavlja o pravednosti, pripada toj struji.' },
        { p: '**Konzervativizam** cijeni ono što je dugo izdržalo provjeru vremena: običaje, obitelj, ustanove i postupnost. Edmund Burke u *Razmišljanjima o revoluciji u Francuskoj* (1790.) kritizira pokušaj da se društvo iznova izgradi prema apstraktnim načelima.' },
        { autor: { ime: 'Edmund Burke', razdoblje: '1729.–1797.', djelo: '*Razmišljanja o revoluciji u Francuskoj* (1790.)', teza: 'Društvo je veza živih, umrlih i još nerođenih; naslijeđene ustanove nose mudrost veću od razuma jednog naraštaja (parafraza).', pojmovi: ['tradicija', 'postupna reforma', 'oprez prema apstraktnim nacrtima'], prigovor: 'Dugotrajnost ne dokazuje pravednost: i teške nepravde mogu dugo trajati i imati svoje branitelje.' } },
        { p: 'Konzervativac nije nužno protivnik promjena. Burke smatra da zajednica koja se ne može mijenjati ne može se ni očuvati. Spor je o **načinu**: popravljati postupno ono što se pokazalo lošim, a ne rušiti cjelinu. Liberali i konzervativci pritom mogu zajedno braniti vladavinu prava i vlasništvo, a razići se oko toga što država smije činiti radi zajedničkog morala.' },
        { usporedba: { zaglavlje: ['Pitanje', 'Liberalizam', 'Konzervativizam'], redci: [
          ['polazište', 'pojedinac i njegova prava', 'zajednica i naslijeđene veze'],
          ['pogled na tradiciju', 'vrijedi ako je možemo opravdati i slobodno prihvatiti', 'zaslužuje povjerenje dok nema jakih razloga protiv nje'],
          ['pogled na razum', 'ustanove smije preispitivati javna rasprava', 'razum pojedinca i naraštaja ima granice'],
          ['zajedničko dobro', 'uvjeti u kojima svatko slijedi svoj plan života', 'očuvan poredak, vrline i pripadnost'],
        ] } },
        { primjer: {
          id: 'pr-stajalista', pokriva: [LIB, KON, SUS],
          q: 'Zamišljeno vijeće sela Brijeg raspravlja treba li ukinuti stari običaj da se jedan neradni dan u godini svi moraju pridružiti uređenju sela. Usporedi liberalni i konzervativni odgovor.',
          koraci: ['Liberal pita smije li se odrasla osoba prisiljavati i tko snosi teret ako odbije.', 'Konzervativac pita čemu običaj služi i što bi se izgubilo njegovim naglim ukidanjem.', 'Poveži ih: oba mogu prihvatiti dobrovoljnost uz poticaje, ali iz različitih razloga i s različitim strahom.'],
          odgovor: 'Liberal će vjerojatno tražiti dobrovoljnost jer se plan vlastitog dana tiče pojedinca. Konzervativac će braniti običaj jer gradi pripadnost, a promjene će predlagati postupno. Nijedan odgovor ne slijedi mehanički: unutar obiju tradicija postoje razlike.',
        } },
        { greske: ['„Liberalizam znači da je sve dopušteno.” Sloboda jednoga ograničena je jednakim pravima drugih.', '„Konzervativizam odbija svaku promjenu.” Njegove glavne struje zagovaraju oprezne reforme.'] },
        { provjera: { q: 'Koji bi prigovor liberal najprije uputio zahtjevu da zakon svima propiše kako provoditi slobodno vrijeme?', o: ['Zakon ne valja jer se njime prekida svaka veza s prošlošću.', 'Zakon nameće jedan pojam dobrog života odraslim ljudima.', 'Zakon ne valja jer nijedna država ne bi smjela postojati.', 'Zakon je loš samo ako ga nije predložila stručna komisija.'], t: 1, exp: 'Liberal polazi od prava pojedinca da sam bira kako živjeti dok time ne šteti drugima.' } },
      ],
    },
    {
      id: 'libdem',
      naslov: 'Liberalno demokratsko stajalište i zajedničko dobro',
      pokriva: [LDS, LIB, PS, SUS],
      blokovi: [
        { p: '**Liberalno demokratsko stajalište** povezuje dvije ideje. Demokratska kaže **tko** vlada: građani, izravno ili preko izabranih predstavnika, i to jednakim pravom glasa. Liberalna kaže **dokle** vlast seže: prava pojedinca, sloboda govora i udruživanja, neovisni sudovi i podjela vlasti ograničavaju i većinu.' },
        { p: 'Time se spajaju dvije slobode: sudjelovanje u vlasti i zaštićen prostor od nje. Benjamin Constant već je 1819. razlikovao **slobodu starih**, neposredno sudjelovanje u odlučivanju, i **slobodu modernih**, ponajprije neometan privatni život, te upozorio da nam trebaju obje: bez političkog nadzora ni privatna sloboda nije sigurna.' },
        { p: 'Odnos nije bez napetosti. Većina može demokratskim putem poželjeti ograničiti prava manjine, a sud koji to spriječi nitko nije neposredno izabrao. Branitelji odgovaraju da su neka prava uvjet same demokracije: bez slobode govora i poštenih izbora današnja manjina ne može sutra postati većina.' },
        { usporedba: { zaglavlje: ['Stajalište', 'Što je najvažnije', 'Kako gleda na zajedničko dobro'], redci: [
          ['liberalno demokratsko', 'jednaka prava i vlast naroda', 'traži se javnom raspravom i glasanjem unutar granica prava'],
          ['socijalističko', 'jednakost i kraj izrabljivanja', 'traži zajedničku kontrolu nad ključnim gospodarskim dobrima'],
          ['anarhističko', 'sloboda bez prisilne vlasti', 'ostvaruje se dobrovoljnom suradnjom, bez države'],
        ] } },
        { p: '**Zajedničko dobro** nije nužno zbroj pojedinačnih želja. To su dobra i uvjeti koje dijelimo, poput povjerenja, javne sigurnosti, čistog okoliša ili pravednih sudova. Stajališta se razlikuju po tome tko ga određuje i koliko slobode smije stajati. Socijalističku kritiku i anarhizam podrobnije obrađuju poglavlja o pravednosti i o vlasti.' },
        { izvor: { naslov: 'Zamišljena rasprava u gradskom vijeću', podrijetlo: 'Autorski tekst za vježbu', tekst: 'Prvi vijećnik: „Većina je glasala da se na glavnom trgu više ne smiju održavati prosvjedi. To je demokracija.” Druga vijećnica: „Ako oni koji se ne slažu više nemaju gdje govoriti, sljedeće glasanje više neće biti slobodno.”', pitanja: [['Koju ideju naglašava prvi vijećnik?', 'Naglašava demokratsku ideju da odlučuje većina, ali ne pita gdje su njezine granice.'], ['Što brani druga vijećnica?', 'Brani liberalnu zaštitu prava kao uvjet da demokratsko odlučivanje ostane slobodno i popravljivo.']] } },
        { primjer: {
          id: 'pr-libdem', pokriva: [LDS, PS, SUS],
          q: 'Parlament zamišljene države većinom ukine slobodne novine jer „šire nesklad”. Kako to ocjenjuje liberalno demokratsko stajalište?',
          koraci: ['Prepoznaj demokratski element: odluka je donesena glasanjem predstavnika.', 'Provjeri liberalnu granicu: dira li odluka u temeljnu slobodu i mogućnost da se vlast nadzire.', 'Zaključi i odgovori na prigovor da se volju većine mora poštovati.'],
          odgovor: 'Odluka je neprihvatljiva jer guši slobodu izražavanja i oduzima građanima obavijesti potrebne za slobodan izbor. Većinsko glasanje ne opravdava uklanjanje uvjeta pod kojima se većina može mijenjati.',
        } },
        { provjera: { q: 'Zašto liberalni demokrat ne smatra da je svaka odluka većine opravdana?', o: ['jer odlučivati smiju samo oni s najvišim obrazovanjem', 'jer glasanje nikada ne otkriva što građani doista žele', 'jer većina ne smije poništiti temeljna prava pojedinaca', 'jer su zakoni valjani tek kad ih prihvate baš svi ljudi'], t: 2, exp: 'Prava su granica većine; bez njih bi manjina ovisila o njezinoj volji.' } },
      ],
    },
  ],

  kartice: [
    ['politička sloboda', 'sloboda u odnosima s drugima i s vlašću: zaštita od prisile i udio u odlučivanju'],
    ['negativna sloboda', 'odsutnost tuđeg uplitanja u ono što želiš činiti'],
    ['pozitivna sloboda', 'biti svoj gospodar i sudjelovati u odlukama koje te obvezuju'],
    ['nedominacija', 'stanje u kojem te nitko ne može samovoljno ometati'],
    ['tolerancija', 'trpljenje onoga s čime se ne slažeš, iz razloga i do neke granice'],
    ['načelo štete', 'Millovo pravilo: prisila protiv nečije volje opravdana je samo radi sprečavanja štete drugima'],
    ['paradoks tolerancije', 'neograničena tolerancija može omogućiti da je netolerantni unište'],
    ['patriotizam', 'privrženost vlastitoj zemlji i briga za njezino dobro'],
    ['kozmopolitizam', 'stajalište da svi ljudi pripadaju jednoj moralnoj zajednici'],
    ['liberalizam', 'stajališta koja polaze od slobode i jednake vrijednosti pojedinca te ograničene vlasti'],
    ['konzervativizam', 'stajalište koje cijeni tradiciju, ustanove i postupnu promjenu'],
    ['liberalna demokracija', 'vlast naroda ograničena pravima pojedinca i vladavinom prava'],
    ['zajedničko dobro', 'dobra i uvjeti života koje članovi zajednice dijele'],
  ],

  vjezbe: [
    {
      id: 'v-slobode', vrsta: 'razvrstaj', naslov: 'Koja je sloboda u pitanju?', pokriva: [PS],
      q: 'Svaki zamišljeni slučaj pridruži shvaćanju slobode koje je u njemu u prvom planu.',
      skupine: ['negativna sloboda', 'pozitivna sloboda', 'nedominacija'],
      stavke: [
        ['Vozač prosvjeduje jer mu nova zabrana prijeći ulazak u staru gradsku jezgru.', 0, 'Smeta mu izravna prepreka koju su drugi postavili njegovu kretanju.'],
        ['Učenici traže mjesto i glas u tijelu koje donosi školski kućni red.', 1, 'Žele sudjelovati u stvaranju pravila koja ih obvezuju.'],
        ['Podstanar strepi jer ga najmodavac može svaki dan izbaciti, iako to ne čini.', 2, 'Problem je sama mogućnost samovoljnog uplitanja.'],
        ['Umjetnica ističe da joj nitko ne smije cenzurirati sliku prije izlaganja.', 0, 'Traži prostor u kojem se drugi ne upleću u njezin izbor.'],
      ],
    },
    {
      id: 'v-tolerancija', vrsta: 'razvrstaj', naslov: 'Je li to tolerancija?', pokriva: [TOL],
      q: 'Odredi koji stav pokazuje svaki zamišljeni lik.',
      skupine: ['tolerancija', 'ravnodušnost', 'odobravanje', 'netolerancija'],
      stavke: [
        ['Roko misli da je susjedov svjetonazor pogrešan, ali brani njegovo pravo da ga iznese.', 0, 'Ima prigovor, a ipak ima razlog da ne sprečava izražavanje.'],
        ['Nika ne zna što njezin kolega vjeruje i ni najmanje je to ne zanima.', 1, 'Nema ni prigovora ni ocjene, pa nema što tolerirati.'],
        ['Tin se oduševljeno pridružuje običaju novih susjeda jer ga smatra lijepim.', 2, 'Prigovora nema; običaj pozitivno vrednuje.'],
        ['Vera traži da se skupu zabrani govor samo zato što joj se njihovo mišljenje gadi.', 3, 'Osobno gađenje uzima kao dovoljan razlog za zabranu.'],
      ],
    },
    {
      id: 'v-stajalista', vrsta: 'razvrstaj', naslov: 'Poveži misao i stajalište', pokriva: [LIB, KON, LDS, SUS],
      q: 'Svaku misao pridruži stajalištu kojemu je najbliža.',
      skupine: ['liberalizam', 'konzervativizam', 'liberalno demokratsko stajalište'],
      stavke: [
        ['Odrasla osoba sama bira način života dok time ne šteti drugima.', 0, 'Polazište je sloboda pojedinca i ograničenje prisile.'],
        ['Ustanovu koja je naraštajima služila popravljaj oprezno, a ne ruši je.', 1, 'Povjerenje u naslijeđeno i postupnost obilježja su konzervativizma.'],
        ['Građani biraju vlast, a sud štiti prava i onih koji su izbore izgubili.', 2, 'Spojeni su vlast naroda i ustavna ograničenja većine.'],
        ['Razum jednoga naraštaja preslab je da iznova nacrta cijelo društvo.', 1, 'To je sumnja u apstraktne nacrte kakvu nalazimo kod Burkea.'],
      ],
    },
    {
      id: 'v-argument', vrsta: 'poredaj', naslov: 'Složi argument o paradoksu tolerancije', pokriva: [TOL, PS],
      q: 'Poredaj korake od polazne ideje do ograničenog zaključka.',
      niz: ['Tolerantno društvo dopušta iznošenje različitih uvjerenja.', 'Neki pokret koristi tu slobodu kako bi druge silom ušutkao.', 'Bude li mu dopuštena i sila, nestat će sloboda koja ga je zaštitila.', 'Zato tolerancija smije imati granicu prema onima koji posežu za silom.'],
      exp: 'Polazi se od slobode, zatim se pokazuje prijetnja i njezina posljedica, a zaključak ograničava samo ono što prijetnju stvara.',
    },
    {
      id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Raščlani zamišljeni govor', pokriva: [KON, LIB, SUS],
      q: 'Zamišljeni tekst za vježbu: „Naš su trg tržnicom učinili djedovi i pradjedovi. Tko ga želi preko noći pretvoriti u parkiralište, ne zna što ruši. Mijenjajmo ga, ali polako i pitajući one koji ga svakodnevno koriste.” Odredi kojemu je stajalištu tekst najbliži, navedi dva uporišta iz teksta i iznesi jedan liberalni prigovor ili dopunu.',
      kriteriji: ['Stajalište je određeno kao konzervativno i potkrijepljeno dvama uporištima: naslijeđe i postupnost.', 'Iznesen je liberalni prigovor ili dopuna koja se odnosi na prava i izbor pojedinaca.'],
      ogledni: 'Tekst je najbliži konzervativizmu: vrijednost trga veže uz naraštaje koji su ga oblikovali i odbija naglu promjenu, ali ne i svaku promjenu. Liberal bi mogao dodati da tradicija nije dovoljan razlog ako nekim stanovnicima ograničava jednaka prava, na primjer pristup trgu, pa i njih treba saslušati i zaštititi.',
    },
    {
      id: 'v-domovina', vrsta: 'otvoreni', naslov: 'Usporedi dvije odanosti', pokriva: [PK, SUS],
      q: 'Usporedi patriotizam i kozmopolitizam s obzirom na to komu dugujemo brigu. Procijeni mogu li se spojiti i potkrijepi odgovor vlastitim zamišljenim primjerom.',
      kriteriji: ['Oba su stajališta točno određena i uspoređena po istom mjerilu.', 'Zauzet je sud o mogućnosti spajanja i obrazložen primjerom.'],
      ogledni: 'Patriotizam ističe posebne obveze prema vlastitoj zemlji, a kozmopolitizam obveze prema svakom čovjeku. Mogu se spojiti ako posebne veze ne opravdavaju kršenje tuđih prava. Liječnica može raditi na unapređenju zdravstva u svojem gradu i ujedno podupirati pomoć zemlji pogođenoj epidemijom.',
    },
    {
      id: 'v-vecina', vrsta: 'otvoreni', naslov: 'Obrani granicu većini', pokriva: [LDS, PS],
      q: 'Zamišljena općina referendumom želi jednoj skupini zabraniti javno okupljanje. S liberalno demokratskog stajališta ocijeni prijedlog i odgovori na prigovor da je narod rekao svoje.',
      kriteriji: ['Ocjena se poziva na zaštitu temeljne slobode koja vrijedi i za manjinu.', 'Prigovor je iznesen pošteno i na njega je odgovoreno razlogom.'],
      ogledni: 'Prijedlog treba odbiti jer sloboda okupljanja pripada svakom građaninu, a ne samo onima koje većina odobrava. Netko će reći da referendum izražava volju naroda. No narod čine i nadglasani, a ako im se oduzme mogućnost javnog djelovanja, sljedeći izbor više nije slobodan.',
    },
    {
      id: 'v-mill', vrsta: 'otvoreni', naslov: 'Ispitaj načelo štete', pokriva: [TOL, LIB],
      q: 'Zamišljeni slučaj: Lovro se bavi opasnim penjanjem bez opreme, sam i na vlastitu odgovornost. Smije li mu država to zabraniti prema Millu? Navedi razlog i jedan prigovor tom odgovoru.',
      kriteriji: ['Primijenjeno je načelo štete: opasnost za samoga sebe nije dovoljan razlog za prisilu.', 'Naveden je smislen prigovor, primjerice teret za spasioce ili ovisne o njemu.'],
      ogledni: 'Prema Millu država mu to ne smije zabraniti samo radi njegova dobra; smije ga upozoravati i nagovarati. Prigovor glasi da ni takav rizik nije posve privatan: spasioci se izlažu opasnosti, a o njemu možda netko ovisi. Tada treba procijeniti je li šteta drugima stvarna i ozbiljna.',
    },
  ],

  kviz: [
    { q: 'Koje pitanje odgovara Berlinovu pojmu pozitivne slobode?', o: ['Tko je gospodar mojih odluka i tko mnome upravlja?', 'Koliko je velik prostor u koji se nitko ne upleće?', 'Jesu li moji izbori unaprijed određeni uzrocima?', 'Koliko dobara posjedujem u usporedbi s drugima?'], t: 0, pokriva: [PS], exp: 'Pozitivna sloboda tiče se samoupravljanja; prostor bez uplitanja pripada negativnoj slobodi.' },
    { q: 'Što je prema republikanskom shvaćanju dovoljno da netko ne bude slobodan?', o: ['da ne sudjeluje osobno baš u svakom glasanju', 'da ovisi o tuđoj moći koju ništa ne nadzire', 'da mora poštovati zakone koji vrijede za sve', 'da ima manje novca nego drugi ljudi oko njega'], t: 1, pokriva: [PS], exp: 'Dominacija postoji i kad moćni trenutačno ne zadire, jer to može učiniti po volji.' },
    { q: 'Koji je sastojak nužan da bi suzdržavanje od zabrane bilo tolerancija?', o: ['potpuno neznanje o tome što drugi rade', 'uvjerenje da su sva mišljenja istinita', 'neslaganje s onim što se ipak trpi', 'nemoć da se išta poduzme protiv toga'], t: 2, pokriva: [TOL], exp: 'Bez prigovora riječ je o ravnodušnosti ili odobravanju.' },
    { q: 'Što Popperov paradoks tolerancije želi pokazati?', o: ['da treba zabraniti svako mišljenje koje nekoga vrijeđa', 'da je tolerancija nemoguća pa je ne treba ni pokušavati', 'da većina uvijek smije odlučiti koga će trpjeti', 'da bezgranična tolerancija može uništiti samu sebe'], t: 3, pokriva: [TOL], exp: 'Zato Popper dopušta obranu od onih koji odbacuju raspravu i posežu za silom.' },
    { q: 'Koja je tvrdnja u skladu s Millovom obranom slobode rasprave?', o: ['I pogrešno mišljenje može pomoći da istinu bolje razumijemo.', 'Manjinsko mišljenje treba šutjeti dok ne postane većinsko.', 'Raspravljati smiju samo oni čije je mišljenje već potvrđeno.', 'Istina se najbolje čuva ako je nitko ne smije propitivati.'], t: 0, pokriva: [TOL, LIB], exp: 'Sukob s pogreškom tjera nas da razumijemo razloge za ono što smatramo istinitim.' },
    { q: 'Koja tvrdnja razlikuje domoljublje od isključivog nacionalizma?', o: ['Domoljub nikada ne sudjeluje u javnom životu zemlje.', 'Domoljub voli svoju zemlju, a ne poriče vrijednost drugih.', 'Domoljub smatra da njegova nacija vrijedi više od ostalih.', 'Domoljub odbija svaku posebnu vezu sa svojom zajednicom.'], t: 1, pokriva: [PK], exp: 'Privrženost vlastitome ne traži omalovažavanje tuđega.' },
    { q: 'Koji je prigovor tipičan protiv kozmopolitizma?', o: ['da obveze priznaje samo prema vlastitim sugrađanima', 'da brani prednost jedne nacije pred svim drugima', 'da zanemaruje snagu bliskih veza koje nas pokreću', 'da drži kako stranci nemaju nikakvu moralnu vrijednost'], t: 2, pokriva: [PK, SUS], exp: 'Kritičari smatraju da briga za sve ljude lako ostaje apstraktna bez konkretne pripadnosti.' },
    { q: 'Po čemu se socijalni liberalizam razlikuje od klasičnoga?', o: ['Odbacuje prava pojedinca u korist naslijeđenih običaja.', 'Traži ukidanje države i svake prisilne vlasti među ljudima.', 'Smatra da slobodni izbori više nisu potrebni za vlast.', 'Državi daje veću ulogu u stvaranju uvjeta za slobodu.'], t: 3, pokriva: [LIB], exp: 'Obje struje polaze od pojedinca, ali se razlikuju oko toga što je potrebno da sloboda bude stvarna.' },
    { q: 'Kako bi konzervativac u Burkeovu duhu pristupio lošem zakonu?', o: ['Popravio bi ga postupno, čuvajući ono što u poretku valja.', 'Srušio bi cijeli poredak i sastavio novi prema jednoj teoriji.', 'Zadržao bi ga zauvijek samo zato što je jednom donesen.', 'Prepustio bi svakome da sam bira hoće li ga poštovati.'], t: 0, pokriva: [KON], exp: 'Oprez nije nepokretnost: reforma služi očuvanju cjeline.' },
    { q: 'Što liberali i konzervativci mogu zajednički braniti, iako polaze različito?', o: ['ukidanje vlasništva i zajedničko upravljanje gospodarstvom', 'vladavinu prava koja sputava samovolju nositelja vlasti', 'potpuno uklanjanje države iz života ljudske zajednice', 'pravo vođe da mijenja zakone bez ikakva nadzora'], t: 1, pokriva: [LIB, KON, SUS], exp: 'Liberal u pravu vidi zaštitu pojedinca, a konzervativac i čuvara uhodanog poretka.' },
    { q: 'Koji par točno opisuje dvije sastavnice liberalne demokracije?', o: ['vlast stručnjaka i obveza svih na isto mišljenje', 'vlast jednog vladara i prava za njegove pristaše', 'vlast naroda i ograničenja koja štite prava', 'vlast većine bez granica i ukidanje oporbe'], t: 2, pokriva: [LDS], exp: 'Demokratska sastavnica kaže tko odlučuje, a liberalna koliko daleko odluka smije sezati.' },
    { q: 'Po čemu se liberalno demokratsko stajalište razlikuje od anarhističkoga?', o: ['Liberalni demokrati ne smatraju slobodu nikakvom vrijednošću.', 'Anarhisti traže jaku središnju vlast koja štiti vlasništvo.', 'Liberalni demokrati odbacuju glasanje kao način odlučivanja.', 'Liberalni demokrati državu smatraju opravdivom ako je ograničena.'], t: 3, pokriva: [LDS, SUS], exp: 'Oba cijene slobodu, ali anarhizam osporava samu prisilnu državu.' },
  ],

  sazetak: [
    ['Politička sloboda', 'Negativna pita koliko se drugi upleću, pozitivna tko upravlja, a nedominacija može li te netko samovoljno ometati.'],
    ['Tolerancija', 'Ima prigovor, razlog prihvaćanja i granicu; Mill je veže uz štetu, a Popper upozorava na paradoks neograničenosti.'],
    ['Domovina i svijet', 'Patriotizam ističe posebne veze, kozmopolitizam jednaku vrijednost svih; umjereni se oblici mogu spojiti.'],
    ['Liberalizam i konzervativizam', 'Prvi polazi od prava pojedinca, drugi od iskustva sabranog u ustanovama i oprezne promjene.'],
    ['Liberalna demokracija', 'Narod vlada, ali prava i vladavina prava ograničavaju i većinu.'],
  ],

  ciljevi: [
    ['Razlikujem negativnu slobodu, pozitivnu slobodu i nedominaciju te ih primjenjujem na slučaj.', [PS]],
    ['Objašnjavam toleranciju i obrazlažem gdje su joj granice.', [TOL]],
    ['Uspoređujem patriotizam i kozmopolitizam te vrednujem prigovore svakome od njih.', [PK]],
    ['Tumačim liberalizam i njegove glavne struje.', [LIB]],
    ['Tumačim konzervativizam i razlikujem ga od odbijanja svake promjene.', [KON]],
    ['Objašnjavam liberalno demokratsko stajalište i napetost između većine i prava.', [LDS]],
    ['Povezujem i uspoređujem odgovore različitih stajališta na pitanje o društvu primjerenome čovjeku.', [SUS]],
  ],
}

export default poglavlje
