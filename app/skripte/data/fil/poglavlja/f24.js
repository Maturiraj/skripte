const S = 'E/struktura-ispita-i-eseja'
const U = 'E/upotreba-pojmova-u-eseju'
const A = 'E/argumentacija-u-eseju'
const N = 'E/primjeri-i-navodi'
const R = 'E/postavljanje-i-razrada-problema'
const Z = 'E/zakljucak'

const poglavlje = {
  broj: 24,
  oznaka: 'F24',
  naslov: 'Probni esej',
  trajanje: '150 min',
  uvod: 'Ovdje sve vještine spajaš u jedan cijeli esej: čitaš dva teksta, određuješ pojmove, razrađuješ probleme i izvodiš zaključak. Zatim svoj rad procjenjuješ po sastavnicama iz ispitnoga kataloga. Tekstovi i tema u ovom poglavlju autorski su i napisani za vježbu.',

  dijagnostika: [
    { q: 'Koliko bodova prema katalogu donosi zadatak esejskoga tipa?', o: ['30 bodova', '44 boda', '74 boda', '20 bodova'], t: 1, exp: 'Esej donosi 44 boda. Prva ispitna cjelina donosi 30, a cijeli ispit 74 boda.', lekcija: 'ustroj' },
    { q: 'Što pojmu u eseju treba nakon određenja i pojašnjenja da bi bio potpuno obrađen?', o: ['da stoji u navodnicima pri svakoj uporabi', 'da mu se doda podrijetlo iz grčkoga', 'da ga primjereno upotrijebiš u raspravi', 'da ga ponoviš na kraju svakog odlomka'], t: 2, exp: 'Najviša razina ljestvice traži određenje, pojašnjenje i primjerenu uporabu pojma u eseju.', lekcija: 'pojmovi' },
    { q: 'Koja rečenica postavlja problem, a ne samo imenuje temu?', o: ['Sloboda je važna tema za svakoga čovjeka.', 'Ovaj esej govori o slobodi i o tehnologiji.', 'O slobodi su pisali mnogi filozofi iz različitih razdoblja.', 'Je li izbor slobodan ako mu netko drugi slaže ponudu?'], t: 3, exp: 'Problem pokazuje napetost na koju se može odgovoriti na različite, obrazložene načine.', lekcija: 'problem' },
    { q: 'Po čemu se argument razlikuje od same tvrdnje?', o: ['Daje razloge iz kojih tvrdnja slijedi.', 'Izrečen je sigurnijim i odlučnijim tonom.', 'Spominje barem jednoga poznatog autora.', 'Sadrži više rečenica i stručnih izraza.'], t: 0, exp: 'Argument povezuje razloge (premise) sa zaključkom. Ton, duljina i imena to ne mogu nadomjestiti.', lekcija: 'argument' },
    { q: 'Što dobar zaključak eseja ne bi trebao učiniti?', o: ['Sažeti do kojega je odgovora rasprava dovela.', 'Uvesti posve nov argument koji nije razrađen.', 'Navesti posljedicu koja slijedi iz odgovora.', 'Iznijeti tvoj sud uz potreban uvjet ili ogradu.'], t: 1, exp: 'Zaključak proizlazi iz razrade. Nov argument ostao bi neobranjen i nepovezan s njom.', lekcija: 'zakljucak' },
  ],

  lekcije: [
    {
      id: 'ustroj',
      naslov: 'Što se piše i što se vrednuje',
      pokriva: [S],
      blokovi: [
        { p: 'Ispit iz Filozofije traje **150 minuta** bez stanke i vrijeme raspoređuješ sam ili sama. Prva ispitna cjelina donosi 30 bodova, a druga, **zadatak esejskoga tipa**, 44 boda. Esej se piše na temelju ponuđenoga teksta ili tekstova uz smjernice. Tekstovi mogu biti filozofski ili nefilozofski.' },
        { tablica: { naslov: 'Sastavnice vrednovanja eseja prema katalogu', zaglavlje: ['Sastavnica', 'Što se gleda', 'Najviše bodova'], redci: [
          ['Upotreba pojmova', '6 pojmova, svaki do 3 boda', '18'],
          ['Argumentacija', '5 problema, svaki do 3 boda', '15'],
          ['Primjeri i navodi', 'ocjenjuju se u cjelini', '2'],
          ['Postavljanje problema', 'problem, stav ili teza', '3'],
          ['Razrada problema', 'dosljednost i implikacije', '3'],
          ['Zaključak', 'proizlazi iz razrade', '3'],
        ] } },
        { p: 'Posljednja tri retka zajedno čine **kompoziciju**. Katalog napominje da se njezini elementi ne moraju pojaviti navedenim redoslijedom, ali jasan slijed uvod, središnji dio, zaključak pomaže i tebi i čitatelju.' },
        { savjet: ['Naš prijedlog rasporeda', 'Ovo nije službeno pravilo: oko 10 minuta za čitanje tekstova i smjernica, 10 za plan, 55 za pisanje i 10 za provjeru i prijepis. Ostatak vremena ostaje za prvu cjelinu. Na listu za koncept možeš planirati, ali se njegov sadržaj ne boduje, pa esej moraš prepisati na list za čistopis.'] },
        { primjer: { id: 'pr-smjernice', pokriva: [S], q: 'Zamišljene smjernice traže pojmove „sloboda” i „navika”, pitanje „Objasnite kada navika ograničava slobodu” i primjer iz školskog života. Kako ih pretvaraš u plan?', koraci: ['Razvrstaj zahtjeve: dva su pojma, jedan je problem, a jedan primjer.', 'Uz svaki pojam zapiši određenje i mjesto u eseju na kojem će ti trebati.', 'Uz problem zapiši odgovor, razlog i moguć prigovor, a primjer veži uz taj razlog.'], odgovor: 'Plan je popis svih zahtjeva s mjestom u eseju za svaki. Prije predaje svaki prekrižiš tek kad ga doista pronađeš u tekstu.' } },
        { provjera: { q: 'Zašto se smjernice isplati prepisati u kratak popis prije pisanja?', o: ['Jer se popis boduje zajedno s čistopisom.', 'Jer redoslijed stavki s popisa može zamijeniti tezu.', 'Jer tako ne ispustiš pojam, problem ili primjer.', 'Jer tada tekstove ne moraš ponovno čitati.'], t: 2, exp: 'Popis je kontrolni alat. Koncept se ne boduje, a teksta se i dalje moraš držati.' } },
      ],
    },
    {
      id: 'pojmovi',
      naslov: 'Pojmovi koji rade u eseju',
      pokriva: [U],
      blokovi: [
        { p: 'Pojam ne obrađuješ rječnikom na početku eseja. Radi u tri koraka: **odredi** ga (što označava), **pojasni** ga (po čemu se razlikuje od srodnoga pojma) i **upotrijebi** ga u odgovoru na problem. Tek tada čitatelj vidi da ga razumiješ.' },
        { tablica: { zaglavlje: ['Razina', 'Zamišljena rečenica o autonomiji'], redci: [
          ['samo spomen', 'Autonomija je danas vrlo važna.'],
          ['određenje', 'Autonomija je sposobnost da sam sebi određuješ pravila djelovanja.'],
          ['pojašnjenje', 'Nije isto što i raditi što god poželiš, jer traži da o željama prosudiš.'],
          ['uporaba', 'Zato izbor iz navike nije autonoman dok ga ne možeš preispitati i promijeniti.'],
        ] } },
        { greske: ['Kružno određenje: „Sloboda je kad je netko slobodan.”', 'Svi pojmovi nabrojeni u uvodu i nikad više upotrijebljeni.', 'Isti pojam u dva značenja bez upozorenja čitatelju.', 'Određenje prepisano iz teksta bez ijedne tvoje riječi.'] },
        { primjer: { id: 'pr-pojam', pokriva: [U], q: 'Obradi pojam „manipulacija” u tri koraka, za esej o oglašavanju.', koraci: ['Određenje: utjecaj na nečiju odluku koji zaobilazi ili iskorištava slabosti njegova rasuđivanja.', 'Pojašnjenje: razlikuje se od uvjeravanja, koje daje razloge što ih slušatelj može ocijeniti.', 'Uporaba: lažna poruka da je ostao još samo jedan proizvod potiče žurbu umjesto prosudbe.'], odgovor: 'Manipulacija utječe na odluku mimo razloga koje bi osoba mogla otvoreno ocijeniti, pa poruka s lažnom oskudicom umanjuje autonomiju kupca iako mu ništa ne zabranjuje.' } },
        { provjera: { q: 'Koja rečenica pojam *odgovornost* doista upotrebljava u raspravi?', o: ['Odgovornost je jedan od ključnih pojmova etike.', 'Odgovornost dolazi od riječi koja upućuje na odgovor.', 'Mnogi ljudi danas govore o odgovornosti.', 'Tko je mogao predvidjeti štetu, za nju snosi odgovornost.'], t: 3, exp: 'Pojam ovdje služi kao dio razloga: povezuje predvidljivost štete s time tko za nju odgovara.' } },
      ],
    },
    {
      id: 'problem',
      naslov: 'Od teme do problema i njegove razrade',
      pokriva: [R],
      blokovi: [
        { p: '**Tema** kaže o čemu pišeš, **problem** kaže što je u toj temi sporno, a **teza** je tvoj odgovor koji ćeš braniti. U uvodu pokaži kako razumiješ problem i kako ga postavljaju tekstovi. Ne prepričavaj ih redom.' },
        { kljuc: ['Implikacija', 'Implikacija je ono na što se obvezuješ ako prihvatiš neku tvrdnju. Ako tvrdiš da je svaki utjecaj na izbor manipulacija, moraš prihvatiti i da je dobar savjet prijatelja manipulacija. Ne želiš li to, suzi tvrdnju.'] },
        { p: 'Razrada ide redom koji ima razlog: prvo razjasni što tvrdi jedan tekst, zatim što mu prigovara drugi, potom presudi i provjeri posljedice. Svaki od pet problema iz smjernica treba imati prepoznatljiv odgovor, najbolje u vlastitom odlomku ili dijelu odlomka. Prijelazi poput „iz toga slijedi” ili „tomu se može prigovoriti” pokazuju vezu.' },
        { primjer: { id: 'pr-problem', pokriva: [R], q: 'Pretvori temu „Sport i pravednost” u problem, tezu i plan razrade.', koraci: ['Pronađi napetost: natjecanje nagrađuje uspjeh, ali natjecatelji nemaju jednake polazne uvjete.', 'Postavi pitanje: je li pobjeda zaslužena ako uvelike ovisi o okolnostima koje sportaš nije birao?', 'Odgovori tezom s uvjetom i nabroji korake: pojam zasluge, razlog, prigovor, posljedice.'], odgovor: 'Teza: pobjeda je zaslužena samo u mjeri u kojoj pravila omogućuju da trud i umijeće bitno utječu na ishod. Razrada zatim mora reći što to znači za vrlo nejednake uvjete treniranja.' } },
        { provjera: { q: 'Učenik u uvodu tvrdi da nema objektivnih vrijednosti, a u zaključku da je cenzura objektivno zlo. Što je u razradi pošlo po zlu?', o: ['Zapala je u protuslovlje koje nije primijetila.', 'Imala je premalo navoda iz zadanih tekstova.', 'Uvod je bio prekratak da bi otvorio tako tešku temu.', 'Zaključak je morao ostati posve neodlučan.'], t: 0, exp: 'Dvije se tvrdnje ne mogu zajedno braniti bez dodatnoga razlikovanja. Razrada koja to ne primijeti ne slijedi iz postavljenoga problema.' } },
      ],
    },
    {
      id: 'argument',
      naslov: 'Argumentacija, primjeri i navodi',
      pokriva: [A, N],
      blokovi: [
        { p: 'Za svaki problem koristi niz **tvrdnja, razlog, primjer, prigovor, odgovor**. Razlog objašnjava zašto tvrdnja vrijedi. Primjer pokazuje razlog na konkretnom slučaju. Prigovor ispituje gdje bi razlog mogao zakazati.' },
        { p: 'Ljestvica razlikuje ponavljanje teksta od samostalne razrade. Za najvišu razinu nije dovoljno točno prepričati autora: potrebni su **argumenti koji prelaze okvire zadanih tekstova**, primjerice tvoje razlikovanje, nov slučaj ili povezivanje s autorom kojega poznaješ.' },
        { kljuc: ['Navod i parafraza', 'Navod stavi u navodnike samo ako su riječi točno takve i reci čije su. Nisi li siguran ili sigurna u točan oblik, parafraziraj i to pokaži izrazom poput „prema autoru”. Izmišljen citat slabi cijeli argument.'] },
        { p: 'Primjer mora biti **bitan za tvrdnju**. Zamišljen slučaj smije poslužiti ako je uvjerljiv i ako jasno kažeš da je zamišljen. Primjer sam ne dokazuje opće pravilo, ali jedan dobar protuprimjer može pokazati da je opća tvrdnja preširoka.' },
        { primjer: { id: 'pr-argument', pokriva: [A, N], q: 'Obrani tvrdnju „Više mogućnosti ne znači nužno i više slobode” primjerom i navodom.', koraci: ['Razlog: sloboda ne ovisi samo o broju mogućnosti nego i o tome možeš li ih razumjeti i usporediti.', 'Primjer (zamišljen): Ena može birati među tisuću tečajeva, ali ne zna po čemu su poredani pa uzme prvi.', 'Navod iz autorskoga teksta: „Vrata koja ne vidiš za tebe su jedva otvorena.” Prigovor: izbor je ipak bio njezin.', 'Odgovor: bio je dobrovoljan, ali slabo promišljen, što su dvije različite stvari.'], odgovor: 'Veći broj mogućnosti povećava slobodu tek kad osoba ima uvjete da među njima smisleno bira. Enin slučaj pokazuje razliku između odsutnosti prisile i promišljenoga izbora.' } },
        { provjera: { q: 'Koji primjer najbolje podupire tvrdnju da savjet može povećati nečiju autonomiju?', o: ['Prijatelj umjesto tebe potajno prijavi fakultet.', 'Prijatelj ti objasni razlike, a ti zatim odlučiš.', 'Prijatelj ponavlja da svi razumni biraju isto.', 'Prijatelj ti prešuti mogućnost koju ne voli.'], t: 1, exp: 'Objašnjenje daje razloge i ostavlja odluku tebi. Ostali slučajevi odluku preuzimaju, pritišću ili sužavaju.' } },
      ],
    },
    {
      id: 'zakljucak',
      naslov: 'Zaključak i samoprocjena',
      pokriva: [Z, S],
      blokovi: [
        { p: 'Zaključak odgovara na problem iz uvoda. Sadrži **odgovor**, **ključni razlog** ili spoj glavnih razloga, **bitnu posljedicu** i tvoj **sud**. Dobar zaključak smije imati uvjet: „da, ali samo ako”. Ne smije tvrditi više nego što je razrada pokazala.' },
        { tablica: { naslov: 'Četiri pitanja za provjeru zaključka', zaglavlje: ['Pitanje', 'Znak upozorenja'], redci: [
          ['Odgovara li na postavljeni problem?', 'Govori o drugoj temi.'],
          ['Slijedi li iz razrade?', 'Uvodi nov argument.'],
          ['Navodi li posljedicu?', 'Samo ponavlja uvod.'],
          ['Vidi li se tvoj sud?', 'Kaže da svatko ima svoje mišljenje.'],
        ] } },
        { savjet: ['Kako se procijeniti', 'Uzmi drukčiju boju i u eseju označi svaki pojam, svaki od pet odgovora, primjere i tri dijela kompozicije. Bod si daj samo za ono na što možeš pokazati prstom. Samoprocjena ne zamjenjuje ocjenjivača; zato esej daj i nastavniku ili nastavnici.'] },
        { primjer: { id: 'pr-zakljucak', pokriva: [Z], q: 'Popravi zaključak: „Dakle, algoritmi su i dobri i loši i svatko neka sam odluči.”', koraci: ['Vrati se problemu: ostaje li izbor slobodan kad ponudu slaže sustav koji korisnik ne razumije?', 'Izaberi odgovor i navedi uvjet koji je razrada obranila.', 'Dodaj posljedicu za one koji sustave izrađuju i koriste.'], odgovor: 'Izbor uz preporuke može biti slobodan, ali samo ako korisnik zna po čemu su složene i može ih promijeniti. Iz toga slijedi da odgovornost ne nosi samo korisnik nego i onaj tko određuje što on vidi.' } },
        { provjera: { q: 'Kada je uvjetni zaključak bolji od bezuvjetnoga?', o: ['Kada želiš izbjeći vlastiti sud o problemu.', 'Kada ti ponestane vremena za razradu ijednoga argumenta.', 'Kada razrada pokazuje da odgovor ovisi o okolnostima.', 'Kada tekstovi imaju suprotne naslove i autore.'], t: 2, exp: 'Uvjet je opravdan ako točno kaže o čemu odgovor ovisi i zašto. Tada je to sud, a ne izbjegavanje.' } },
      ],
    },
  ],

  citanje: [
    {
      id: 'c-pomoc',
      naslov: 'Prvi tekst: Pomoćnik u moru mogućnosti',
      podrijetlo: 'Autorski tekst za vježbu; zamišljeno stajalište',
      pokriva: [U, A, R],
      odlomci: [
        'Nitko ne može pregledati sve pjesme, knjige i vijesti koje nastanu u jednome danu. Tko tvrdi da je slobodan samo onaj tko sam pretražuje sve, od čovjeka traži nemoguće. Sustav koji predlaže ono što bi te moglo zanimati ne oduzima ti izbor. On ga tek čini izvedivim.',
        'Preporuka nije naredba. Možeš je prihvatiti, odbiti ili zanemariti. Odluka ostaje tvoja, a s njom i odgovornost. I knjižničarka koja ti pruži knjigu utječe na tebe, no nitko ne kaže da te time porobila.',
        'Štoviše, pomoćnik koji poznaje tvoje navike štedi ti pozornost za odluke koje su doista važne. Sloboda nije u tome da o svakoj sitnici razmišljaš ispočetka.',
      ],
      pitanja: [
        { q: 'Na kojoj pretpostavci počiva usporedba sustava preporuka s knjižničarkom u prvom tekstu?', o: ['Da oba utjecaja ostavljaju osobi mogućnost odbijanja.', 'Da knjižničarka i sustav jednako zarađuju na izboru.', 'Da sustav poznaje knjige bolje od svakoga čovjeka.', 'Da je svaki utjecaj na izbor nužno štetan za nas.'], t: 0, exp: 'Autor naglašava da se prijedlog može odbiti. Usporedba zanemaruje moguće razlike u interesima i preglednosti utjecaja.' },
      ],
    },
    {
      id: 'c-kritika',
      naslov: 'Drugi tekst: Izbor s pripremljene police',
      podrijetlo: 'Autorski tekst za vježbu; zamišljeno stajalište',
      pokriva: [U, A, R, N],
      odlomci: [
        'Kažu ti da biraš. No što si uopće mogao izabrati odlučeno je prije nego što si pogledao zaslon. Vrata koja ne vidiš za tebe su jedva otvorena.',
        'Onaj tko slaže ponudu ne mora htjeti ono što je dobro za tebe. Može htjeti da ostaneš što dulje. Tada ti ne nudi ono što bi nakon razmišljanja želio, nego ono od čega se teško odvajaš. Navika koju tako stječeš izgleda kao tvoj ukus.',
        'Posljedica nije samo osobna. Ako svatko vidi svijet složen po vlastitim sklonostima, sve je manje zajedničkih pitanja o kojima građani mogu raspravljati. Sloboda bez susreta s drukčijim mišljenjem postaje udobnost.',
      ],
      pitanja: [
        { q: 'Koja skrivena pretpostavka povezuje drugi i treći odlomak drugoga teksta s brigom za slobodu?', o: ['Da su svi korisnici jednako neoprezni pred zaslonom.', 'Da sloboda traži i uvjete u kojima oblikujemo želje.', 'Da je svaka navika protivna razumu i dobru životu.', 'Da o javnim pitanjima smiju raspravljati samo stručni.'], t: 1, exp: 'Autor ne prigovara samo prisili. Smatra da je važno i kako nastaju želje te jesmo li izloženi drukčijim mogućnostima.' },
      ],
    },
  ],

  pisanje: [
    {
      id: 'e-probni',
      naslov: 'Probni esej: Biramo li još sami?',
      pokriva: [S, U, A, N, R, Z],
      zadatak: 'Pročitaj oba autorska teksta i usporedbom oblikuj esej na temu „Biramo li još sami?” s uvodom, središnjim dijelom i zaključkom. Odredi šest pojmova: sloboda, autonomija, manipulacija, navika, odgovornost, javna rasprava. Razradi pet problema: (1) Zašto prema prvom tekstu preporuke mogu pomoći izboru? (2) Zašto prema drugom tekstu izbor među ponuđenim može biti slabo slobodan? (3) Kada navika podupire, a kada ograničava samoodređenje? (4) Tko je odgovoran za posljedice preporuka? (5) Pod kojim je uvjetima oslanjanje na preporuke spojivo s autonomijom? Potkrijepi argumente primjerom iz osobnoga izbora i primjerom iz javnoga informiranja.',
      opseg: [600, 900],
      plan: ['Uvod: napetost između pomoći i usmjeravanja, pitanje i teza', 'Pojmovi sloboda i autonomija uz prvi problem', 'Manipulacija i drugi problem', 'Navika i treći problem s osobnim primjerom', 'Odgovornost i javna rasprava uz četvrti problem i javni primjer', 'Prigovor, odgovor i uvjeti iz petoga problema', 'Zaključak s posljedicom i vlastitim sudom'],
      kriteriji: [
        ['Upotreba pojmova', 'Šest pojmova, svaki 0–3: određen, pojašnjen i primjereno upotrijebljen.', 18],
        ['Argumentacija', 'Pet problema, svaki 0–3; najviša razina traži sustavne argumente koji prelaze okvire tekstova.', 15],
        ['Primjeri i navodi', 'U cjelini 0–2: točni, bitni i primjereno potkrepljuju argumente.', 2],
        ['Postavljanje problema', '0–3: jasno formuliran problem ili teza uz razumijevanje tekstova.', 3],
        ['Razrada problema', '0–3: dosljedna i obuhvaća bitne implikacije.', 3],
        ['Zaključak', '0–3: proizlazi iz razrade, navodi posljedice i tvoj sud.', 3],
      ],
      ogledni: 'Svakodnevno nam sustavi predlažu što slušati, čitati i kupiti. Prvi autor u tome vidi pomoć, a drugi prikriveno usmjeravanje. Pitanje zato nije utječe li netko na naš izbor, jer utjecaja ima oduvijek, nego kakav utjecaj ostavlja izbor našim. Branit ću tezu da još možemo birati sami, ali samo ako možemo razumjeti, preispitati i promijeniti način na koji nam se ponuda slaže.\n\nSlobodu ovdje razumijem kao mogućnost da djelujem bez prisile i da među stvarnim mogućnostima biram. Prvi autor s pravom ističe da nitko ne može pregledati sve. Preporuka mi može skratiti pretragu i pokazati nešto za što inače ne bih znao. Kao i savjet knjižničarke, ona se može odbiti. Mogućnost koju nikada ne bih pronašao ne koristi mi mnogo, pa dobar odabir može proširiti moju slobodu.\n\nNo odsutnost prisile nije dovoljna za autonomiju, sposobnost da prosudim vlastite želje i sam odredim po čemu ću djelovati. Drugi autor upozorava da je ponuda složena prije moga izbora. To samo po sebi nije sporno: i police u knjižnici netko je složio. Sporno postaje kada su mjerila skrivena i služe cilju koji ne bih prihvatio, primjerice da što dulje gledam zaslon. Manipulacija je utjecaj koji odluku usmjerava zaobilazeći ili iskorištavajući slabosti rasuđivanja. Uvjeravanje mi daje razloge koje mogu ocijeniti, a manipulacija računa na to da ih neću ocjenjivati. Izbor tada može biti dobrovoljan, a ipak slabo moj.\n\nNavika je sklonost stečena ponavljanjem zbog koje nešto činimo bez nove odluke. Ona nije protivnica slobode. Aristotel drži da se i vrline stječu navikavanjem. Ako sam odlučio svako jutro slušati strani jezik i sustav me na to podsjeća, navika podupire ono do čega mi je stalo. Ako pak navečer planiram učiti, a zamišljeni niz kratkih snimki zadrži me dva sata, navika radi protiv moga promišljenog cilja. Razlika je u tome mogu li joj se suprotstaviti i bih li je nakon razmišljanja odobrio.\n\nTko je onda odgovoran? Odgovornost znači da netko mora odgovarati za ono što je činio ili propustio, osobito ako je posljedice mogao predvidjeti i na njih utjecati. Korisnik odgovara za ono što bira kad ima uvid i mogućnost promjene. Tvorac sustava odgovara za mjerila koja je postavio. Zajednica odgovara za pravila. Zato tvrdnja prvoga autora da odluka, a s njom i odgovornost, ostaje korisniku vrijedi samo djelomično. To se vidi u javnom informiranju. Javna rasprava je razmjena razloga među građanima o zajedničkim pitanjima. Zamislimo da prije lokalnoga glasanja jedan sugrađanin vidi samo poruke za gradnju spalionice, a drugi samo poruke protiv nje. Oboje mogu biti uvjereni da su dobro obaviješteni, a da ne znaju najjači razlog druge strane. Šteta tada nije samo njihova.\n\nMoglo bi se prigovoriti da ljudi i bez algoritama biraju novine i prijatelje koji im daju za pravo. To je točno, pa tehnologija nije jedini uzrok zatvorenosti. No kada sam biram novine, barem znam da sam izabrao stranu. Skrivena mjerila mogu taj izbor učiniti nevidljivim. Kant je nezrelošću nazvao nemogućnost da se služimo vlastitim razumom bez tuđega vodstva, a za samoskrivljenu nezrelost smatrao je da joj nije uzrok manjak razuma, nego odlučnosti i hrabrosti. Njegova misao pokazuje da udobnost vodstva može biti i naš problem. Ipak, od pojedinca ne možemo tražiti da preispita ono što mu je potpuno skriveno.\n\nOslanjanje na preporuke zato je spojivo s autonomijom pod trima uvjetima: da su glavna mjerila razumljiva, da ih korisnik može promijeniti ili isključiti i da povremeno sam provjerava ono što mu nije ponuđeno. Prva dva uvjeta obvezuju tvorce i zajednicu, a treći svakoga od nas.\n\nBiramo, dakle, još sami, ali to nije zajamčeno samim pritiskom na gumb. Preporuka je pomoć dok ostaje prijedlog o kojem mogu suditi. Postane li nevidljiv okvir koji ne mogu ispitati, sloboda se sužava i kada mi nitko ništa ne zabranjuje. Smatram da zato zaštita autonomije nije samo stvar osobne discipline nego i zajednički zadatak.',
    },
    {
      id: 'e-dorada',
      naslov: 'Dorada: novi uvod i zaključak',
      pokriva: [R, Z],
      zadatak: 'Zamisli da drugi učenik brani suprotnu tezu: preporuke ugrožavaju autonomiju i kada se mogu isključiti. Na temelju istih tekstova napiši samo uvod i zaključak takvoga eseja. U uvodu postavi problem i tezu, a u zaključku navedi razlog, posljedicu i sud. Opseg i bodovi ove vježbe naši su.',
      opseg: [120, 220],
      plan: ['Napetost između formalne mogućnosti i stvarne uporabe', 'Jasna teza', 'Zaključni odgovor s glavnim razlogom', 'Posljedica i vlastiti sud s mjerom'],
      kriteriji: [
        ['Problem', 'jasno je postavljen na temelju oba teksta', 2],
        ['Teza', 'određena je i dosljedna zaključku', 2],
        ['Posljedica', 'slijedi iz navedenoga razloga', 2],
      ],
      ogledni: 'Prekidač za isključivanje preporuka naizgled rješava spor: komu smetaju, neka ih isključi. No je li mogućnost koju jedva tko primjećuje dovoljna da izbor bude autonoman? Prvi autor naglašava da se prijedlog može odbiti, a drugi da se želje oblikuju prije same odluke. Tvrdim da preporuke mogu ugrožavati autonomiju i kada ih je moguće isključiti, ako su početno uključene, neprimjetne i usmjerene na zadržavanje pozornosti.\n\nPrema tome, mogućnost izlaza nužna je, ali nije dovoljna. Tko ne opaža da ga se usmjerava, nema razloga potražiti izlaz. Iz toga slijedi da od sustava treba tražiti vidljiva mjerila i početne postavke koje ne iskorištavaju slabosti korisnika. Time se ne osuđuje svaka preporuka, nego ona koja prosudbu čini manje vjerojatnom upravo ondje gdje bi trebala biti moguća.',
    },
  ],

  vjezbe: [
    { id: 'v-sastavnice', vrsta: 'razvrstaj', naslov: 'Kojoj sastavnici pripada?', pokriva: [S], q: 'Razvrstaj bilješke ocjenjivača po sastavnicama vrednovanja.', skupine: ['upotreba pojmova', 'argumentacija', 'kompozicija'], stavke: [
      ['Autonomija je određena, ali nije pojašnjena.', 0, 'Bilješka se odnosi na razumijevanje zadanoga pojma.'],
      ['Treći problem samo ponavlja rečenice iz teksta.', 1, 'Razrada pojedinoga zadanog problema dio je argumentacije.'],
      ['Zaključak ne proizlazi iz onoga što mu prethodi.', 2, 'Zaključak je jedan od triju elemenata kompozicije.'],
      ['Teza je izrečena, ali previše pojednostavljeno.', 2, 'Postavljanje problema pripada kompoziciji.'],
      ['Navika je pobrkana s prirođenim nagonom.', 0, 'Pogrešno pojašnjenje zadanoga pojma umanjuje ovu sastavnicu.'],
    ] },
    { id: 'v-postupak', vrsta: 'poredaj', naslov: 'Od zadatka do čistopisa', pokriva: [S, R], q: 'Poredaj korake našega preporučenog postupka pisanja.', niz: ['Pročitaj tekstove i sve smjernice.', 'Formuliraj problem i privremenu tezu.', 'Rasporedi pojmove, probleme i primjere u plan.', 'Napiši esej prema planu.', 'Provjeri zahtjeve i dosljednost zaključka.'], exp: 'Problem se može postaviti tek nakon čitanja, a plan treba tezu kojoj služi. Provjera dolazi kad postoji cijeli tekst. Ovo je preporuka, ne službeno pravilo.' },
    { id: 'v-pojmovi', vrsta: 'otvoreni', naslov: 'Dva pojma u odnosu', pokriva: [U], q: 'Odredi i pojasni pojmove „sloboda” i „autonomija” te ih upotrijebi u jednoj tvrdnji o izboru glazbe uz preporuke.', kriteriji: ['Oba su pojma točno određena i međusobno razlikovana.', 'Barem je jedan pojam upotrijebljen kao dio razloga za tvrdnju o izboru glazbe.'], ogledni: 'Sloboda je mogućnost izbora bez prisile, a autonomija sposobnost da o vlastitim željama prosuđujem i sam odredim čega ću se držati. Zato slobodno mogu pustiti predloženu pjesmu, a ipak ne birati posve autonomno ako po navici prihvaćam sve što slijedi i nikad se ne pitam želim li to.' },
    { id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Raščlani zamišljenu tvrdnju', pokriva: [A, R], q: 'Zamišljeni Roko piše: „Aplikaciju za učenje koriste milijuni. Zato su njezine preporuke sigurno dobre za mene i ne trebam o njima razmišljati.” Izdvoji zaključak i skrivenu pretpostavku, ocijeni argument i predloži bolju tezu.', kriteriji: ['Točno su izdvojeni zaključak i skrivena pretpostavka da je ono što koriste mnogi dobro i za pojedinca.', 'Obrazloženo je zašto pretpostavka ne vrijedi nužno i ponuđena je umjerenija teza.'], ogledni: 'Zaključak je da su preporuke sigurno dobre za Roka i da ih ne treba preispitivati. Pretpostavlja se da ono što koriste mnogi mora odgovarati i svakome pojedincu. To ne slijedi: popularnost ne pokazuje poznaje li aplikacija njegove ciljeve i predznanje. Bolja je teza da preporuke mogu biti koristan početak ako Roko provjerava pomažu li mu doista u učenju.' },
    { id: 'v-primjer', vrsta: 'otvoreni', naslov: 'Primjer i navod u službi razloga', pokriva: [N, A], q: 'Napiši kratak odlomak koji brani tvrdnju da uzak izbor vijesti šteti javnoj raspravi. Uključi jasno označen zamišljeni primjer i jedan točan navod ili parafrazu iz drugoga teksta.', kriteriji: ['Primjer je konkretan, označen kao zamišljen i povezan s razlogom.', 'Navod ili parafraza vjerni su tekstu i pripisani autoru drugoga teksta.'], ogledni: 'Uzak izbor vijesti otežava raspravu jer sugovornici ne upoznaju razloge jedni drugih. Zamislimo razred u kojem jedna skupina čita samo argumente za zabranu mobitela, a druga samo protiv nje. Svaka će protivnički stav lako smatrati neutemeljenim. To odgovara upozorenju drugoga autora da je, kad svatko vidi svijet po vlastitim sklonostima, sve manje zajedničkih pitanja za raspravu.' },
    { id: 'v-razrada', vrsta: 'razvrstaj', naslov: 'Koliko duboko ide odlomak?', pokriva: [A, R], q: 'Razvrstaj rečenice prema tome što čine s tvrdnjom prvoga teksta.', skupine: ['ponavlja tekst', 'daje vlastiti razlog', 'ispituje implikaciju'], stavke: [
      ['Autor kaže da preporuka nije naredba i da se može odbiti.', 0, 'Rečenica samo prenosi ono što već piše u tekstu.'],
      ['Odbijanje vrijedi malo ako ne znam da mi je nešto uopće predloženo.', 1, 'Uvodi nov uvjet koji tekst ne razmatra.'],
      ['Ako je svaki odbojiv utjecaj bezazlen, bezazlena je i laž kojoj se mogu ne povjerovati.', 2, 'Provjerava prihvaćamo li ono što iz tvrdnje slijedi.'],
      ['Nitko, prema autoru, ne može pregledati sve što nastane u danu.', 0, 'To je sažeta parafraza prvoga odlomka.'],
    ] },
    { id: 'v-zakljucak', vrsta: 'otvoreni', naslov: 'Zaključi iz razrade', pokriva: [Z], q: 'Zamišljena učenica Lana pokazala je da navika može pomagati cilju koji sam biraš, ali i raditi protiv njega, ovisno o tome možeš li je preispitati. Napiši njezin zaključak u dvije do četiri rečenice.', kriteriji: ['Zaključak odgovara na pitanje o navici i slobodi s uvjetom iz razrade.', 'Navodi posljedicu i sud bez uvođenja nepovezanoga argumenta.'], ogledni: 'Navika stoga nije sama po sebi ni uporište ni neprijatelj slobode. Ona joj služi dok vodi prema cilju koji mogu odobriti i dok je mogu promijeniti. Iz toga slijedi da slobodu ne čuvamo odbacivanjem svih navika, nego povremenim preispitivanjem onih koje nas vode.' },
  ],

  kviz: [
    { q: 'Koliko pojmova i problema obuhvaća katalogova ljestvica za esej?', o: ['6 pojmova i 5 problema', '5 pojmova i 6 problema', '4 pojma i 4 problema', '6 pojmova i 3 problema'], t: 0, pokriva: [S], exp: 'Upotreba pojmova odnosi se na šest pojmova, a argumentacija na razradu pet problema.' },
    { q: 'Koji elementi čine kompoziciju eseja?', o: ['pojmovi, primjeri i navodi', 'postavljanje, razrada i zaključak', 'teza, pravopis i urednost', 'oba teksta, smjernice i naslov'], t: 1, pokriva: [S, R], exp: 'Katalog u kompoziciji vrednuje postavljanje problema, razradu problema i zaključak.' },
    { q: 'Esej ima odlične primjere, ali nijedan zadani pojam nije pojašnjen. Što to znači?', o: ['Primjeri automatski nadoknađuju bodove za pojmove.', 'Cijeli se esej boduje samo prema argumentaciji.', 'Sastavnica pojmova ostaje slaba unatoč primjerima.', 'Pojmovi se tada vrednuju unutar zaključka eseja.'], t: 2, pokriva: [S, U], exp: 'Sastavnice se vrednuju prema vlastitim opisima. Primjeri ne nadomještaju pojašnjenje pojmova.' },
    { q: 'Koje pojašnjenje najbolje razlikuje uvjeravanje od manipulacije?', o: ['Uvjeravanje je uvijek kraće i pristojnije.', 'Uvjeravanje nikad ne mijenja ničiju odluku.', 'Uvjeravanje koristi samo točne brojčane podatke.', 'Uvjeravanje nudi razloge koje možeš ocijeniti.'], t: 3, pokriva: [U], exp: 'Bitna je uloga tvoga rasuđivanja: uvjeravanje mu se obraća, a manipulacija ga zaobilazi ili iskorištava.' },
    { q: 'Koja je teza dovoljno određena da je razrada može braniti?', o: ['Preporuke su spojive s autonomijom ako ih možeš razumjeti i mijenjati.', 'Preporuke su zanimljiv dio suvremenoga života svakoga čovjeka.', 'O preporukama postoje različita mišljenja i sva ih jednako treba poštovati.', 'U nastavku ću govoriti o preporukama i o ljudskoj autonomiji.'], t: 0, pokriva: [R], exp: 'Teza zauzima stav i navodi uvjet. Ostale rečenice samo najavljuju ili opisuju temu.' },
    { q: 'Što je implikacija tvrdnje „svaki utjecaj ukida slobodu”?', o: ['Samo tehnološki utjecaji mijenjaju naše odluke.', 'Ni odluka nakon dobroga savjeta nije slobodna.', 'Savjet je slobodan ako ga daje bliska osoba.', 'Sloboda raste sa svakim novim prijedlogom.'], t: 1, pokriva: [R, A], exp: 'I savjet je utjecaj, pa bi po toj tvrdnji ukidao slobodu. Ta posljedica potiče da tvrdnju suziš.' },
    { q: 'Učenik piše: „Algoritmi štete jer su štetni.” Koja je glavna slabost?', o: ['Tvrdnja nije potkrijepljena navodom poznatoga autora.', 'Tvrdnja ne spominje nijedan zadani tekst.', 'Razlog samo ponavlja ono što treba dokazati.', 'Razlog je previše konkretan za opću tezu.'], t: 2, pokriva: [A], exp: 'To je kružno obrazlaganje: premisa ne daje neovisan razlog. Navod to sam ne bi popravio.' },
    { q: 'Kako odgovoriti na jak prigovor vlastitoj tezi?', o: ['Prešutjeti ga kako teza ne bi izgledala slabom.', 'Nazvati ga mišljenjem i prijeći na drugu temu.', 'Ponoviti tezu istim riječima, ali odlučnije.', 'Priznati što pogađa i po potrebi suziti tezu.'], t: 3, pokriva: [A, R], exp: 'Ozbiljan odgovor razlikuje što se u prigovoru prihvaća, što ne i zašto. Uža teza može biti bolje obranjena.' },
    { q: 'Ne sjećaš se točnih riječi nekoga filozofa. Što je najbolje učiniti?', o: ['Parafrazirati njegovu misao i pripisati je oprezno.', 'Sastaviti sličnu rečenicu i staviti je u navodnike.', 'Pripisati rečenicu poznatijem autoru istoga doba.', 'Navesti je bez autora, ali unutar navodnika.'], t: 0, pokriva: [N], exp: 'Parafraza ne tvrdi da prenosiš točne riječi. Navodnici bez pouzdanja u oblik dovode čitatelja u zabludu.' },
    { q: 'Što jedan uvjerljiv protuprimjer može učiniti općoj tvrdnji?', o: ['Konačno dokazati njezinu potpunu suprotnost.', 'Pokazati da je preširoko postavljena.', 'Zamijeniti sve ostale dijelove razrade.', 'Potvrditi je jer iznimka dokazuje pravilo.'], t: 1, pokriva: [N, A], exp: 'Protuprimjer pobija općenitost „uvijek” ili „svaki”, ali time još ne dokazuje suprotnu opću tvrdnju.' },
    { q: 'Koji zaključak najbolje slijedi ako su razlozi pokazali korist i rizik koji ovisi o preglednosti mjerila?', o: ['Preporuke treba zabraniti jer uvijek štete.', 'Preporuke su bezopasne jer ih mnogi koriste.', 'Preporuke pomažu kada su mjerila dostupna prosudbi.', 'O preporukama se ništa određeno ne može razumno tvrditi.'], t: 2, pokriva: [Z], exp: 'Zaključak zadržava uvjet iz razrade i ne tvrdi ni više ni manje od onoga što je pokazano.' },
    { q: 'Zašto se posljednji odlomak ne bi smio svesti na prepisani uvod?', o: ['Jer zaključak mora zauzeti suprotan stav.', 'Jer zaključak treba otvoriti posve drugu temu.', 'Jer se uvod i zaključak ocjenjuju zajedno.', 'Jer treba pokazati što je rasprava donijela.'], t: 3, pokriva: [Z, R], exp: 'Nakon razrade odgovor može biti precizniji: s razlozima, uvjetom i posljedicama koje uvod još nije obrazložio.' },
  ],

  sazetak: [
    ['Bodovi eseja', 'Pojmovi 18, argumentacija 15, primjeri i navodi 2, kompozicija 9: ukupno 44.'],
    ['Pojmovi', 'Odredi, pojasni i upotrijebi svaki zadani pojam.'],
    ['Problem', 'Pokaži što je sporno, zauzmi tezu i prati njezine implikacije.'],
    ['Argument', 'Tvrdnja, razlog, primjer, prigovor i odgovor; prijeđi okvire teksta.'],
    ['Primjeri i navodi', 'Moraju biti točni i bitni; kad nisi siguran u riječi, parafraziraj.'],
    ['Zaključak', 'Odgovor, ključni razlog, posljedica i tvoj sud, bez nova argumenta.'],
  ],

  kartice: [
    ['esej', 'cjelovit argumentiran tekst s uvodom, razradom i zaključkom'],
    ['smjernice', 'upute koje određuju pojmove, probleme i primjere za esej'],
    ['tema', 'područje o kojem se piše'],
    ['problem', 'sporno pitanje unutar teme koje traži obrazložen odgovor'],
    ['teza', 'određen odgovor na problem koji braniš'],
    ['argument', 'zaključak poduprt jednim ili više razloga'],
    ['premisa', 'tvrdnja koja služi kao razlog za zaključak'],
    ['implikacija', 'ono što slijedi iz prihvaćene tvrdnje'],
    ['prigovor', 'razlog protiv teze ili protiv koraka u argumentu'],
    ['parafraza', 'vjerno prenošenje tuđe misli vlastitim riječima'],
    ['navod', 'doslovno preneseni dio tuđega teksta'],
    ['protuprimjer', 'slučaj koji pokazuje da opća tvrdnja ne vrijedi uvijek'],
    ['kompozicija', 'postavljanje problema, razrada problema i zaključak'],
  ],

  ciljevi: [
    ['Poznajem ustroj zadatka i sastavnice vrednovanja te prema njima planiram i procjenjujem svoj esej.', [S]],
    ['Određujem, pojašnjavam i primjereno upotrebljavam zadane pojmove.', [U]],
    ['Obrazlažem odgovore na probleme i razmatram prigovore argumentima koji prelaze okvire tekstova.', [A]],
    ['Biram točne i bitne primjere te vjerno navodim ili parafriziram.', [N]],
    ['Postavljam problem i tezu te ih dosljedno razrađujem do njihovih posljedica.', [R]],
    ['Izvodim zaključak iz razrade i oblikujem vlastiti sud.', [Z]],
  ],
}

export default poglavlje
