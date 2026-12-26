// PIG-14 · Država, proračun i porezi. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski. Propisi provjereni 26. 12. 2026.
const poglavlje = {
  broj: 14,
  oznaka: 'PIG-14',
  naslov: 'Država, proračun i porezi',
  uvod: 'Cesta do škole, cjepivo, vatrogasci i mirovina tvoje bake imaju nešto zajedničko: u svemu sudjeluje država. U ovom poglavlju učiš zašto se država uključuje u gospodarstvo, odakle joj novac i kako ga troši. Zatim gledaš kako odgovorno odlučuju poduzeća, pojedinci i cijela zajednica.',
  trajanje: '45 min',

  dijagnostika: [
    { q: 'Zašto javnu rasvjetu u pravilu ne plaća svaki prolaznik posebno?', o: ['Zato što rasvjeta ne stvara nikakav trošak.', 'Zato što je teško isključiti one koji ne plate.', 'Zato što je zakon zabranio privatne svjetiljke.', 'Zato što je koriste samo državni službenici.'], t: 1, exp: 'Svjetlo na ulici koriste svi koji prolaze. Kad se neplatiše teško mogu isključiti, tržište takvo dobro slabo nudi.', lekcija: 'uloga' },
    { q: 'Što je proračunski manjak (deficit)?', o: ['Rashodi države veći su od njezinih prihoda.', 'Prihodi države veći su od njezinih rashoda.', 'Cijene u državi rastu brže nego prošle godine.', 'Izvoz države manji je od njezina uvoza robe.'], t: 0, exp: 'Manjak nastaje kad država u nekom razdoblju potroši više nego što prikupi prihodima.', lekcija: 'proracun' },
    { q: 'Koji je od ovih poreza uključen u cijenu koju plaćaš na blagajni?', o: ['porez na dobit', 'porez na dohodak', 'porez na dodanu vrijednost', 'nijedan porez nije u cijeni'], t: 2, exp: 'PDV je neizravan porez. Trgovac ga zaračunava u cijeni i zatim uplaćuje državi.', lekcija: 'porezi' },
    { q: 'Kolika je opća stopa PDV-a u Hrvatskoj 2026. godine?', o: ['13 %', '18 %', '20 %', '25 %'], t: 3, exp: 'Opća stopa je 25 %. Za određena dobra i usluge postoje snižene stope.', lekcija: 'porezi' },
    { q: 'Što znači da je poduzeće društveno odgovorno?', o: ['Svu dobit svake godine daruje u dobrotvorne svrhe.', 'Uz zaradu pazi na učinke na ljude i okoliš.', 'Poštuje zakon samo kad očekuje inspekciju.', 'Posluje isključivo s državnim ustanovama.'], t: 1, exp: 'Odgovorno poduzeće i dalje želi zaradu, ali vodi računa o tome kako je ostvaruje i kome pritom šteti ili koristi.', lekcija: 'odgovornost' },
  ],

  lekcije: [
    {
      id: 'uloga',
      naslov: 'Zašto država ulazi u gospodarstvo',
      pokriva: ['PIG-10-009'],
      blokovi: [
        { p: 'U tržišnom gospodarstvu većinu odluka donose kućanstva i poduzeća. Ipak, tržište neke stvari rješava slabo. Zato gotovo sve suvremene države imaju **mješovito gospodarstvo**: tržište uz pravila i djelovanje države.' },
        { tablica: { naslov: 'Gdje tržište zapinje', zaglavlje: ['Problem', 'Primjer', 'Što država može učiniti'], redci: [
          ['javna dobra', 'obrana, javna rasvjeta, nasip uz Savu', 'platiti ih zajedničkim novcem'],
          ['vanjski učinci', 'tvornica zagađuje rijeku nizvodnim selima', 'zabraniti, ograničiti ili naplatiti zagađivanje'],
          ['tržišna moć', 'poduzeća se potajno dogovore o cijeni', 'štititi tržišno natjecanje i kažnjavati dogovore'],
          ['nejednake informacije', 'kupac ne zna što je u hrani', 'propisati deklaracije i nadzor'],
          ['socijalni rizici', 'bolest, starost, gubitak posla', 'organizirati osiguranja i socijalnu pomoć'],
        ] } },
        { kljuc: ['Tri gospodarske zadaće države', '**Alokacija**: usmjerava resurse u ono što tržište nudi premalo (škole, ceste). **Preraspodjela**: porezima i davanjima ublažava velike razlike u dohotku. **Stabilizacija**: nastoji ublažiti krize, nezaposlenost i nagli rast cijena.'] },
        { p: 'Država djeluje na više načina. Donosi zakone i nadzire njihovu primjenu. Prikuplja poreze i troši proračun. Zapošljava ljude, naručuje radove i vlasnica je nekih poduzeća. Može davati **subvencije**, to jest novčanu potporu određenoj djelatnosti.' },
        { p: 'Ni država nije nepogrešiva. Odluke mogu biti spore, skupe ili donesene u korist uske skupine. Zato je važno **opisati** mjeru odvojeno od toga kako je **procjenjuješ**. O opsegu državne uloge ljudi se opravdano razilaze.' },
        { primjer: {
          id: 'pr-uloga', pokriva: ['PIG-10-009'],
          q: 'Poduzeće ispušta otpadne vode u potok, pa okolni voćari imaju štetu. Objasni zašto tržište to samo ne rješava i što država može učiniti.',
          koraci: ['Štetu trpe ljudi koji ne sudjeluju u kupnji ni prodaji proizvoda toga poduzeća. To je negativan **vanjski učinak**.', 'Poduzeće taj trošak ne plaća, pa je proizvodnja za njega jeftinija nego za zajednicu.', 'Država može propisati dopuštene granice, nadzirati ih, naplatiti zagađivanje ili poticati pročistač.'],
          odgovor: 'Tržišna cijena ne uključuje štetu voćarima. Država pravilima, nadzorom i naknadama tjera zagađivača da o toj šteti vodi računa.',
        } },
        { provjera: { q: 'Država isplaćuje naknadu nezaposlenima dok traže posao. Koja je to ponajprije zadaća?', o: ['zaštita tržišnog natjecanja', 'proizvodnja javnog dobra obrane', 'preraspodjela i socijalna zaštita', 'nadzor deklaracija na proizvodima'], t: 2, exp: 'Naknada prenosi dio zajedničkih sredstava onima koji su ostali bez dohotka. Usput pomaže i stabilizaciji jer održava potrošnju.' } },
      ],
    },
    {
      id: 'proracun',
      naslov: 'Državni proračun: plan novca',
      pokriva: ['PIG-10-009'],
      blokovi: [
        { p: '**Proračun** je plan prihoda i primitaka te rashoda i izdataka za jednu godinu. Uz njega se iskazuju i projekcije za sljedeće dvije godine. Državni proračun donosi Hrvatski sabor. Općine, gradovi i županije imaju vlastite proračune.' },
        { tablica: { zaglavlje: ['Odakle novac dolazi', 'Kamo novac odlazi'], redci: [
          ['porezi, npr. PDV i porez na dobit', 'mirovine i socijalne naknade'],
          ['doprinosi', 'zdravstvo i obrazovanje'],
          ['pomoći, među njima sredstva iz EU fondova', 'plaće u državnim službama, obrana i sigurnost'],
          ['pristojbe, naknade i prihodi od imovine', 'ulaganja u prometnice i drugu infrastrukturu, kamate na dug'],
        ] } },
        { p: 'Vlada utvrđuje prijedlog proračuna i šalje ga Saboru do **15. studenoga**. Sabor o njemu raspravlja i donosi ga do kraja godine. Ako ga ne donese na vrijeme, uvodi se **privremeno financiranje**, najdulje za prva tri mjeseca. Tijekom godine proračun se može promijeniti **izmjenama i dopunama**, koje se često zovu rebalans.' },
        { kljuc: ['Manjak, višak i dug', '**Deficit**: rashodi su veći od prihoda. **Suficit**: prihodi su veći od rashoda. **Javni dug** je ukupan iznos koji opća država duguje. Deficit nastaje u jednom razdoblju, a dug se gomila kroz godine.'] },
        { p: 'Zakon traži da proračun bude **uravnotežen**: svi rashodi i izdaci moraju imati izvor. Izvor mogu biti i primici, primjerice zajam. Zato uravnotežen proračun i dalje može imati deficit. Ostala su načela, među njima, **transparentnost** i dobro financijsko upravljanje.' },
        { p: 'Kao članica Europske unije Hrvatska prati i zajednička fiskalna pravila. Referentne su vrijednosti: deficit opće države do **3 % BDP-a** i javni dug do **60 % BDP-a**. BDP je vrijednost svih konačnih dobara i usluga proizvedenih u zemlji u godini dana.' },
        { primjer: {
          id: 'pr-deficit', pokriva: ['PIG-10-009'],
          q: 'Zamišljena država ima BDP 200 milijardi eura, prihode 90 milijardi i rashode 94 milijarde eura. Izračunaj deficit i njegov udio u BDP-u.',
          koraci: ['Deficit = rashodi − prihodi = 94 − 90 = 4 milijarde eura.', 'Udio u BDP-u = 4 : 200 × 100 = 2 %.', 'Usporedi s referentnom vrijednošću: 2 % manje je od 3 %.'],
          odgovor: 'Deficit je 4 milijarde eura ili 2 % BDP-a. Ispod je referentne vrijednosti, ali se zbog njega dug ipak može povećati.',
        } },
        { provjera: { q: 'Gospodarstvo usporava. Što se u pravilu događa s proračunom ako država ništa ne mijenja?', o: ['Porezni prihodi rastu, a socijalni rashodi padaju.', 'Porezni prihodi slabe, a socijalni rashodi rastu.', 'Prihodi i rashodi ostaju potpuno jednaki planu.', 'Javni dug odmah nestaje jer se manje ulaže.'], t: 1, exp: 'Manja potrošnja i zarada znače manje poreza, a više ljudi treba naknade. Zato se manjak u krizi lako poveća.' } },
      ],
    },
    {
      id: 'porezi',
      naslov: 'Porezi koje trebaš razlikovati',
      pokriva: ['PIG-10-009'],
      blokovi: [
        { p: '**Porez** je obvezno davanje za koje ne dobivaš izravnu protuuslugu. Njime se plaćaju javne potrebe i utječe na ponašanje. **Izravne** poreze snosi onaj tko ostvaruje dohodak ili dobit. **Neizravni** porezi skriveni su u cijeni i prevaljuju se na kupca.' },
        { tablica: { naslov: 'Stope u 2026.', zaglavlje: ['Porez', 'Što se oporezuje', 'Stope'], redci: [
          ['PDV (neizravni)', 'isporuke dobara i usluga', 'opća 25 %; snižene 13 % i 5 %; u posebnim slučajevima 0 %'],
          ['porez na dohodak (izravni)', 'npr. dohodak od rada, na godišnjoj razini', 'niža do 60.000 eura porezne osnovice, viša na dio iznad; visinu određuje općina ili grad'],
          ['porez na dobit (izravni)', 'dobit poduzeća', '10 % uz prihode do 1.000.000 eura; 18 % uz veće prihode'],
        ] } },
        { p: 'Primjeri sniženih stopa: **5 %** vrijedi za kruh, mlijeko, knjige i odobrene lijekove. **13 %** vrijedi, među ostalim, za hotelski smještaj i pripremanje jela u ugostiteljstvu.' },
        { p: 'Kod poreza na dohodak dio dohotka se ne oporezuje. To je **osobni odbitak**, a osnovni iznosi **600 eura mjesečno**. Niža stopa lokalne jedinice mora biti u rasponu od 15 do 23 %, a viša od 25 do 33 %. Uži rasponi ovise o veličini i statusu jedinice. Ako odluke nema, vrijede 20 % i 30 %.' },
        { savjet: ['Pazi na prag prihoda', 'Kod poreza na dobit **prihodi** određuju stopu, a porez se računa na **dobit**. Kod poreza na dohodak viša stopa vrijedi samo za dio osnovice **iznad** praga. Za dobit iz 2026. dio srednjih i velikih poduzetnika plaća i poseban porez na prekomjernu profitnu maržu, koji u zadatcima zanemarujemo.'] },
        { primjer: {
          id: 'pr-dohodak', pokriva: ['PIG-10-009'],
          q: 'Godišnja porezna osnovica iznosi 70.000 eura. Niža stopa je 20 %, a viša 30 %. Koliki je porez i koliki je njegov udio u osnovici?',
          koraci: ['Na prvih 60.000 eura: 60.000 × 0,20 = 12.000 eura.', 'Iznad praga je 70.000 − 60.000 = 10.000 eura, pa je porez 10.000 × 0,30 = 3.000 eura.', 'Ukupno 15.000 eura. Udio: 15.000 : 70.000 × 100 ≈ 21,43 %.'],
          odgovor: 'Porez je 15.000 eura, približno 21,43 % osnovice. Viša stopa nije obuhvatila cijeli iznos.',
        } },
        { greske: ['„Cijena s PDV-om 25 % umanjena za 25 % daje cijenu bez PDV-a.” Ne daje. Cijenu s PDV-om dijeliš s 1,25.', '„Kad prijeđeš prag, viša stopa vrijedi na sve.” Vrijedi samo na dio iznad praga.', '„Doprinosi su isto što i porez na dohodak.” Doprinosi imaju posebnu namjenu, primjerice mirovinsko ili zdravstveno osiguranje.'] },
        { provjera: { q: 'Knjiga bez PDV-a stoji 20 eura, a stopa je 5 %. Kolika je cijena s PDV-om?', o: ['21 euro', '20,05 eura', '25 eura', '19 eura'], t: 0, exp: 'PDV je 20 × 0,05 = 1 euro, pa je cijena 21 euro.' } },
      ],
    },
    {
      id: 'odgovornost',
      naslov: 'Odgovorno poslovanje i odlučivanje',
      pokriva: ['PIG-10-010'],
      blokovi: [
        { p: '**Društveno odgovorno poslovanje** znači da poduzeće uz zaradu vodi računa o učincima na radnike, kupce, susjede i okoliš. Poštivanje zakona je nužan početak. Odgovornost često traži i više od toga. Sličan način razmišljanja vrijedi za gradove, škole, udruge i tebe.' },
        { tablica: { zaglavlje: ['Područje', 'Odgovorno ponašanje', 'Zašto koristi zajednici'], redci: [
          ['etičko poslovanje', 'istinito oglašavanje, poštena plaća na vrijeme, bez mita', 'gradi povjerenje i pošteno natjecanje'],
          ['racionalnost i štedljivost', 'manje rasipanja energije i hrane, promišljena nabava', 'isti cilj postiže se s manje resursa'],
          ['odnos prema okolišu', 'razvrstavanje otpada, čišća proizvodnja', 'čuva zdravlje i resurse za kasnije'],
          ['odnos prema investicijama', 'ulaganje procijenjeno po koristi, trošku, riziku i učinku na okolinu', 'novac ide tamo gdje donosi trajnu korist'],
          ['socijalno osjetljive skupine', 'pristupačni prostori, zapošljavanje osoba s invaliditetom, pomoć starijima i siromašnima', 'više ljudi može ravnopravno sudjelovati'],
        ] } },
        { p: 'Neke su obveze propisane. Primjerice, poslodavac s najmanje 20 radnika u pravilu mora ispuniti **kvotu** od 3 % zaposlenih osoba s invaliditetom ili ispuniti obvezu na drugi propisani način. Postoje iznimke. Donacija sama ne čini poduzeće odgovornim ako istodobno zagađuje ili ne isplaćuje plaće.' },
        { kljuc: ['Pet pitanja za odluku', '1. Kome odluka koristi, a kome šteti? 2. Je li zakonita i poštena? 3. Koliko košta sada i kasnije? 4. Kako djeluje na okoliš? 5. Jesu li oni na koje utječe imali priliku reći mišljenje?'] },
        { savjet: ['Pazi na zeleni privid', 'Lijepa poruka o okolišu nije dokaz. Traži mjerljive podatke: koliko je manje energije, vode ili otpada i u odnosu na koje razdoblje.'] },
        { primjer: {
          id: 'pr-odgovornost', pokriva: ['PIG-10-010'],
          q: 'Pekarnica u Osijeku navečer baca neprodani kruh, a pekarske peći troše mnogo energije. Predloži dvije odgovorne mjere i navedi njihovu ulogu u zajednici.',
          koraci: ['Prepoznaj područja: štedljivost, okoliš i briga za socijalno osjetljive.', 'Prva mjera: planirati količine prema prodaji, a ispravan višak darovati prema pravilima o sigurnosti hrane.', 'Druga mjera: usporediti cijenu štedljivije peći s očekivanom uštedom i ulaganje provesti ako se isplati.'],
          odgovor: 'Planiranjem i darivanjem smanjuje se otpad i pomaže ljudima u potrebi. Promišljeno ulaganje u peć štedi energiju i novac te manje opterećuje okoliš.',
        } },
        { provjera: { q: 'Koji je postupak najbliži odgovornom odlučivanju o novom parkiralištu umjesto parka?', o: ['Odlučiti prema najnižoj cijeni asfalta.', 'Odluku objaviti tek nakon završetka radova.', 'Izabrati ono što donosi najbržu zaradu.', 'Usporediti koristi i štete te pitati stanare.'], t: 3, exp: 'Odgovorna odluka gleda troškove, koristi i okoliš te uključuje one na koje utječe.' } },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Zakon o proračunu (NN 144/21); Zakon o porezu na dodanu vrijednost; Zakon o porezu na dohodak (s izmjenama do NN 152/24 za 2026.); Zakon o porezu na dobit (s izmjenama do NN 142/26); Pravilnik o kvoti za zapošljavanje osoba s invaliditetom (NN 151/24); Vijeće EU-a. Izmjene zakona o porezu na dohodak i PDV-u (NN 142/26) te Zakona o proračunu (NN 149/26) stupaju na snagu 1. 1. 2027. Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'vj-zadace', vrsta: 'razvrstaj', naslov: 'Koja je to zadaća države?', pokriva: ['PIG-10-009'],
      q: 'Razvrstaj mjere prema zadaći koja u njima najviše dolazi do izražaja.',
      skupine: ['Alokacija', 'Preraspodjela', 'Stabilizacija'],
      stavke: [
        ['Gradnja nasipa za obranu od poplava.', 0, 'Nasip je javno dobro koje tržište samo ne bi dovoljno ponudilo.'],
        ['Dječji doplatak obiteljima slabijih primanja.', 1, 'Dio zajedničkog novca prenosi se kućanstvima kojima je potreban.'],
        ['Privremene potpore za očuvanje radnih mjesta u krizi.', 2, 'Cilj je spriječiti nagli rast nezaposlenosti i pad potrošnje.'],
        ['Financiranje javnih knjižnica.', 0, 'Resursi se usmjeravaju u uslugu od koje koristi ima cijela zajednica.'],
        ['Mjera za ublažavanje naglog rasta cijena energije.', 2, 'Takva mjera nastoji ublažiti poremećaj u cijelom gospodarstvu.'],
        ['Besplatan topli obrok za djecu iz siromašnih obitelji.', 1, 'Pomoć smanjuje razlike u životnim mogućnostima među kućanstvima.'],
      ],
    },
    {
      id: 'vj-proracun', vrsta: 'poredaj', naslov: 'Put državnog proračuna', pokriva: ['PIG-10-009'],
      q: 'Poredaj korake od pripreme do izvještavanja o proračunu.',
      niz: ['Ministarstva i drugi korisnici pripremaju prijedloge svojih financijskih planova.', 'Vlada utvrđuje prijedlog državnog proračuna.', 'Sabor raspravlja i donosi proračun.', 'Od 1. siječnja proračun se izvršava.', 'Izrađuje se godišnji izvještaj o izvršenju.'],
      exp: 'Najprije se planira, zatim Vlada predlaže, a Sabor donosi. Tek potom slijede trošenje i izvještaj o tome kako je plan izvršen.',
    },
    {
      id: 'vj-porezi', vrsta: 'racun', naslov: 'Tri poreza u brojkama', pokriva: ['PIG-10-009'],
      q: 'Izračunaj. a) Jakna s PDV-om 25 % stoji 100 eura: kolika je cijena bez PDV-a? b) Bruto plaća je 2.500 eura, mirovinski doprinosi 20 % bruto plaće, osobni odbitak 600 eura, niža stopa poreza 20 %, bez drugih olakšica: koliki je mjesečni porez? c) Poduzeće ima prihode 800.000 eura i oporezivu dobit 60.000 eura: koliki je porez na dobit?',
      polja: [['Cijena bez PDV-a', 80, 'eura'], ['Porez na dohodak', 280, 'eura'], ['Porez na dobit', 6000, 'eura']],
      koraci: ['a) 100 : 1,25 = 80 eura.', 'b) Doprinosi: 2.500 × 0,20 = 500 eura. Dohodak: 2.000 eura. Osnovica: 2.000 − 600 = 1.400 eura. Porez: 1.400 × 0,20 = 280 eura.', 'c) Prihodi su ispod 1.000.000 eura, pa je stopa 10 %: 60.000 × 0,10 = 6.000 eura.'],
      exp: 'PDV se iz cijene izdvaja dijeljenjem, porez na dohodak računa se na osnovicu nakon umanjenja, a stopu poreza na dobit određuju prihodi.',
    },
    {
      id: 'vj-ulaganje', vrsta: 'racun', naslov: 'Isplati li se štedljiva rasvjeta?', pokriva: ['PIG-10-010'],
      q: 'Škola ulaže 12.000 eura u štedljivu rasvjetu i godišnje štedi 3.000 eura na struji. Za koliko se godina ulaganje vraća i kolika je čista ušteda nakon 10 godina? Zanemari kamate, održavanje i promjene cijena.',
      polja: [['Rok povrata', 4, 'godine'], ['Čista ušteda nakon 10 godina', 18000, 'eura']],
      koraci: ['Rok povrata: 12.000 : 3.000 = 4 godine.', 'Ušteda u 10 godina: 10 × 3.000 = 30.000 eura.', 'Čista ušteda: 30.000 − 12.000 = 18.000 eura.'],
      exp: 'Odgovoran odnos prema investicijama gleda trošak danas i korist kroz više godina. Manja potrošnja struje ujedno je korisna za okoliš.',
    },
    {
      id: 'vj-podrucja', vrsta: 'razvrstaj', naslov: 'Prepoznaj područje odgovornosti', pokriva: ['PIG-10-010'],
      q: 'Svaki postupak svrstaj u područje koje najizravnije pokazuje.',
      skupine: ['Etičko poslovanje', 'Okoliš i štedljivost', 'Socijalno osjetljive skupine'],
      stavke: [
        ['Trgovac jasno ispisuje sve uvjete akcije.', 0, 'Kupac dobiva istinitu i potpunu informaciju prije kupnje.'],
        ['Hotel skuplja kišnicu za zalijevanje vrta.', 1, 'Troši se manje pitke vode, pa se čuva prirodni resurs.'],
        ['Banka prilagođava poslovnicu korisnicima u kolicima.', 2, 'Uklanjanje prepreka omogućuje ravnopravan pristup usluzi.'],
        ['Direktor odbija dar dobavljača koji želi posao.', 0, 'Odluka o nabavi ostaje poštena i bez sukoba interesa.'],
        ['Ured isključuje uređaje koji se ne koriste.', 1, 'Manja potrošnja energije smanjuje trošak i opterećenje okoliša.'],
        ['Udruga stanara organizira dostavu namirnica nepokretnim susjedima.', 2, 'Pomoć je usmjerena ljudima koji teško sami zadovolje potrebe.'],
      ],
    },
    {
      id: 'vj-odluka', vrsta: 'otvoreni', naslov: 'Ulaganje u tvojem gradu', pokriva: ['PIG-10-010', 'PIG-10-009'],
      q: 'Grad može obnoviti dom za starije ili urediti novi parking u središtu. Novca ima samo za jedno. Odaberi i obrazloži, pa navedi ulogu koju u tome imaju grad i građani.',
      kriteriji: ['Jasno je naveden izbor i ono čega se time odričemo.', 'Uspoređene su koristi i troškovi, uključujući kasnije održavanje.', 'Razmotren je učinak na okoliš i na socijalno osjetljive skupine.', 'Opisana je uloga grada kao javne vlasti i način uključivanja građana.'],
      ogledni: 'Biram obnovu doma za starije, a odričem se novih parkirnih mjesta. Obnovom se poboljšava sigurnost i pristupačnost za ljude koji teško mogu sami riješiti problem. Bolja izolacija može smanjiti troškove grijanja i opterećenje okoliša. Prije odluke treba usporediti procjene gradnje i održavanja. Grad sredstva planira u proračunu i javno objavljuje plan, a građani, korisnici doma i poduzetnici iz središta iznose prijedloge u javnoj raspravi. Drukčiji izbor može biti opravdan ako podatci pokažu hitniju potrebu.',
    },
  ],

  kviz: [
    { q: 'Koji je primjer negativnog vanjskog učinka?', o: ['Buka iz pogona ometa stanare koji ništa ne kupuju od njega.', 'Kupac plati više jer je izabrao skuplji model telefona.', 'Poduzeće izgubi kupce jer je povisilo cijene.', 'Radnik dobije nižu plaću jer radi kraće vrijeme.'], t: 0, pokriva: ['PIG-10-009'], exp: 'Trošak buke pada na treće osobe, izvan odnosa prodavatelja i kupca.' },
    { q: 'Zašto država štiti tržišno natjecanje?', o: ['Da bi sva poduzeća imala jednaku dobit na kraju godine.', 'Da bi spriječila dogovore i zlouporabu tržišne moći.', 'Da bi svi proizvodi imali istu cijenu u cijeloj zemlji.', 'Da bi zamijenila privatna poduzeća državnima.'], t: 1, pokriva: ['PIG-10-009'], exp: 'Natjecanje potiče bolju ponudu. Tajni dogovori i zlouporaba moći štete kupcima i drugim poduzećima.' },
    { q: 'Što je subvencija?', o: ['porez koji se plaća pri uvozu luksuzne robe', 'kazna za poduzeće koje prekrši propise', 'novčana potpora države određenoj djelatnosti', 'dio plaće koji radnik uplaćuje za mirovinu'], t: 2, pokriva: ['PIG-10-009'], exp: 'Subvencijom država potiče ili pomaže neku djelatnost, primjerice dio poljoprivredne proizvodnje.' },
    { q: 'Tko donosi državni proračun Republike Hrvatske?', o: ['Vlada Republike Hrvatske', 'Hrvatska narodna banka', 'Ministarstvo financija', 'Hrvatski sabor'], t: 3, pokriva: ['PIG-10-009'], exp: 'Vlada utvrđuje prijedlog, a Sabor donosi proračun.' },
    { q: 'Država ima prihode 50 i rashode 47 milijardi eura. Što je ostvarila?', o: ['suficit od 3 milijarde eura', 'deficit od 3 milijarde eura', 'javni dug od 97 milijardi eura', 'suficit od 97 milijardi eura'], t: 0, pokriva: ['PIG-10-009'], exp: 'Prihodi su za 3 milijarde veći od rashoda, pa je riječ o višku.' },
    { q: 'Poduzeće ima prihode od 1.500.000 eura i oporezivu dobit od 100.000 eura. Koliki je porez na dobit?', o: ['10.000 eura', '18.000 eura', '270.000 eura', '25.000 eura'], t: 1, pokriva: ['PIG-10-009'], exp: 'Prihodi su veći od milijun eura, pa se na dobit primjenjuje 18 %.' },
    { q: 'Tko određuje visinu niže i više stope godišnjeg poreza na dohodak unutar zakonskih raspona?', o: ['poslodavac za svakog svojeg radnika', 'županijska skupština za cijelu županiju', 'predstavničko tijelo općine ili grada', 'Hrvatska narodna banka za cijelu državu'], t: 2, pokriva: ['PIG-10-009'], exp: 'Stope odlukom određuju općinska i gradska vijeća, odnosno Gradska skupština u Zagrebu.' },
    { q: 'Koji postupak najbolje pokazuje etičko poslovanje?', o: ['prikrivanje kvara da bi se roba brže prodala', 'isticanje popusta s izmišljenom starom cijenom', 'odgađanje isplate plaća radi veće zarade', 'otvoreno upozorenje kupca na nedostatak robe'], t: 3, pokriva: ['PIG-10-010'], exp: 'Poštena informacija omogućuje kupcu da odluči znajući sve bitno.' },
    { q: 'Općina bira kotlovnicu za školu. Koji pristup pokazuje racionalno djelovanje?', o: ['Uspoređuje ukupne troškove nabave, rada i održavanja.', 'Uzima onu s najnižom cijenom nabave bez drugih podataka.', 'Uzima najskuplju jer je cijena jamstvo kvalitete.', 'Odgađa izbor dok se stara kotlovnica ne pokvari.'], t: 0, pokriva: ['PIG-10-010'], exp: 'Jeftina nabava može značiti skup rad. Važan je ukupni trošak i korist kroz vrijeme.' },
    { q: 'Koja mjera izravno uvažava socijalno osjetljive skupine?', o: ['uklanjanje sjedala iz čekaonice radi ljepšeg izgleda', 'uvođenje rampe i dizala na ulazu u javnu zgradu', 'ukidanje šaltera i uvođenje samo internetske prijave', 'jednaka naknada bez obzira na dohodak i potrebe'], t: 1, pokriva: ['PIG-10-010'], exp: 'Rampa i dizalo omogućuju pristup osobama koje teško svladavaju stube.' },
    { q: 'Tvrtka se hvali da je „zelena”. Što je najbolji dokaz?', o: ['zelena boja ambalaže i loga', 'oglas s fotografijom guste šume', 'mjerljiv pad otpada u odnosu na raniju godinu', 'izjava direktora da voli prirodu'], t: 2, pokriva: ['PIG-10-010'], exp: 'Podatak koji se može usporediti i provjeriti vrijedi više od dojma.' },
    { q: 'Koja je uloga javne rasprave prije velikog gradskog ulaganja?', o: ['Zamjenjuje svaku stručnu procjenu troškova.', 'Jamči da će svi građani biti zadovoljni.', 'Oslobađa vlast odgovornosti za odluku.', 'Omogućuje da pogođeni iznesu potrebe i prigovore.'], t: 3, pokriva: ['PIG-10-010'], exp: 'Rasprava poboljšava informiranost i sudjelovanje, ali vlast i dalje odgovara za odluku.' },
  ],

  kartice: [
    ['mješovito gospodarstvo', 'tržišno gospodarstvo u kojem država postavlja pravila i sama sudjeluje'],
    ['javno dobro', 'dobro iz kojeg je teško isključiti korisnike, a korištenje jednoga ne umanjuje ga drugima'],
    ['vanjski učinak', 'korist ili šteta za osobe koje ne sudjeluju u razmjeni'],
    ['preraspodjela', 'prijenos dijela dohotka porezima i davanjima radi ublažavanja razlika'],
    ['proračun', 'godišnji plan prihoda i primitaka te rashoda i izdataka'],
    ['deficit', 'manjak: rashodi su veći od prihoda'],
    ['javni dug', 'ukupan dug opće države nagomilan kroz vrijeme'],
    ['PDV', 'neizravni porez uključen u cijenu dobara i usluga'],
    ['osobni odbitak', 'neoporezivi dio dohotka; osnovni je 600 eura mjesečno u 2026.'],
    ['porez na dobit', 'porez na dobit poduzeća, po stopi 10 % ili 18 % ovisno o prihodima'],
    ['društveno odgovorno poslovanje', 'poslovanje koje uz zaradu pazi na ljude, zajednicu i okoliš'],
    ['investicija', 'ulaganje sredstava danas radi koristi u budućnosti'],
  ],

  sazetak: [
    ['Uloga države', 'Postavlja pravila, osigurava javna dobra, ublažava štetne učinke i razlike te nastoji **stabilizirati** gospodarstvo. Ni njezine odluke nisu uvijek uspješne.'],
    ['Proračun', 'Vlada predlaže, **Sabor donosi**. Deficit je manjak u razdoblju, a javni dug nagomilana obveza. Referentne vrijednosti EU-a su 3 % i 60 % BDP-a.'],
    ['Porezi 2026.', 'PDV **25 %**, 13 % i 5 % (u posebnim slučajevima 0 %). Dohodak: dvije stope koje određuje općina ili grad, prag 60.000 eura. Dobit: **10 % ili 18 %**.'],
    ['Odgovorno poslovanje', 'Poštenje, štedljivost, briga za okoliš, promišljene investicije i uvažavanje socijalno osjetljivih skupina.'],
    ['Odluke u zajednici', 'Pitaj tko dobiva, tko plaća, što je dugoročno i jesu li pogođeni saslušani.'],
  ],

  ciljevi: [
    ['Objašnjavam zašto i kako država sudjeluje u suvremenom gospodarstvu te računam s proračunom i porezima.', ['PIG-10-009']],
    ['Prepoznajem ulogu odgovornog poslovanja i odlučivanja u zajednici na konkretnim primjerima.', ['PIG-10-010']],
  ],

  provjera: {
    datum: '2026-12-26',
    izvori: [
      ['Porezna uprava: porez na dohodak', 'https://porezna-uprava.gov.hr/hr/porez-na-dohodak-4588/4588'],
      ['Porezna uprava: porezne stope godišnjeg poreza na dohodak', 'https://porezna-uprava.gov.hr/hr/porezne-stope-godisnjeg-poreza-na-dohodak/4764'],
      ['Zakon o porezu na dohodak (pročišćeni tekst)', 'https://www.zakon.hr/z/85/zakon-o-porezu-na-dohodak'],
      ['NN 142/2026: izmjene Zakona o porezu na dohodak', 'https://narodne-novine.nn.hr/clanci/sluzbeni/full/2026_12_142_1785.html'],
      ['NN 142/2026: izmjene Zakona o porezu na dobit', 'https://narodne-novine.nn.hr/clanci/sluzbeni/full/2026_12_142_1786.html'],
      ['Zakon o porezu na dodanu vrijednost (pročišćeni tekst)', 'https://www.zakon.hr/z/1455/zakon-o-porezu-na-dodanu-vrijednost'],
      ['Zakon o proračunu (pročišćeni tekst)', 'https://www.zakon.hr/z/283/zakon-o-proracunu'],
      ['NN 149/2026: izmjene Zakona o proračunu', 'https://narodne-novine.nn.hr/eli/sluzbeni/2026/149/1903/pdf'],
      ['Pravilnik o kvoti za zapošljavanje osoba s invaliditetom', 'https://narodne-novine.nn.hr/clanci/sluzbeni/2024_12_151_2489.html'],
      ['Vijeće EU-a: reforma gospodarskog upravljanja', 'https://www.consilium.europa.eu/hr/policies/reform/'],
    ],
  },
}

export default poglavlje
