// PIG-13 · Novac, banke i inflacija. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski. Iznosi u primjerima su izmišljeni.
const poglavlje = {
  broj: 13,
  oznaka: 'PIG-13',
  naslov: 'Novac, banke i inflacija',
  uvod: 'Baka štedi za krov, pekar u Osijeku treba kredit za novu peć, a ti primjećuješ da je sendvič skuplji nego lani. Sve to povezuju novac i financijske institucije. U ovom poglavlju učiš tko što radi, kako te ustanove djeluju na gospodarstvo države i pojedinoga kraja te kako se računaju kamata i inflacija.',
  trajanje: '45 min',

  dijagnostika: [
    { q: 'Cijene u trgovini iskazane su u eurima, pa ih lako uspoređuješ. Koja je to funkcija novca?', o: ['sredstvo razmjene', 'mjera vrijednosti', 'sredstvo štednje', 'sredstvo odgođenog plaćanja'], t: 1, exp: 'Kao mjera vrijednosti novac daje zajedničku jedinicu u kojoj se iskazuju cijene.', lekcija: 'novac' },
    { q: 'Tko u europodručju donosi odluke o zajedničkoj monetarnoj politici?', o: ['Ministarstvo financija svake države', 'svaka poslovna banka za sebe', 'Europska središnja banka sa središnjim bankama', 'Hrvatska agencija za nadzor financijskih usluga'], t: 2, exp: 'Odluke donosi Upravno vijeće ESB-a, u kojem sudjeluje i guverner HNB-a.', lekcija: 'novac' },
    { q: 'Odakle banka najvećim dijelom dobiva novac za kredite građanima i poduzećima?', o: ['iz depozita klijenata i drugih izvora zaduživanja', 'iz poreza koje prikuplja država', 'iz članarina koje plaćaju svi građani', 'iz kazni koje naplaćuju sudovi'], t: 0, exp: 'Banka prima depozite i druge izvore sredstava te ih plasira kao kredite.', lekcija: 'banke' },
    { q: 'Posudiš 100 € na godinu dana uz jednostavnu godišnju kamatnu stopu od 5 %. Koliko je kamata?', o: ['0,50 €', '50 €', '105 €', '5 €'], t: 3, exp: 'Kamata je 100 · 5 / 100 = 5 €. Ukupno se vraća 105 €.', lekcija: 'kamata' },
    { q: 'Što znači da je godišnja inflacija 4 %?', o: ['Svaka je roba poskupjela točno 4 %.', 'Opća razina cijena viša je 4 % nego godinu prije.', 'Plaće su porasle 4 % u godinu dana.', 'Banke daju kredite uz kamatu od 4 %.'], t: 1, exp: 'Inflacija mjeri prosječnu promjenu cijena. Neke cijene rastu više, a neke mogu i padati.', lekcija: 'inflacija' },
  ],

  lekcije: [
    {
      id: 'novac',
      naslov: 'Novac, euro i središnja banka',
      pokriva: ['PIG-11-001'],
      blokovi: [
        { p: '**Novac** je sve što je opće prihvaćeno za plaćanje. Danas je to gotovina (novčanice i kovanice) i, mnogo češće, novac na računu koji trošiš karticom ili mobitelom.' },
        { tablica: { zaglavlje: ['Funkcija', 'Što znači', 'Primjer'], redci: [
          ['sredstvo razmjene', 'novcem kupuješ robu i usluge bez trampe', 'plaćaš kartu za vlak'],
          ['mjera vrijednosti', 'cijene se iskazuju u istoj jedinici', 'uspoređuješ cijene dvaju bicikala'],
          ['sredstvo štednje (čuvanja vrijednosti)', 'kupovnu moć prenosiš u budućnost', 'odvajaš za maturalno putovanje'],
          ['sredstvo plaćanja dugova', 'njime podmiruješ obveze s odgodom', 'vraćaš ratu kredita'],
        ] } },
        { p: 'Od **1. siječnja 2023.** službena valuta u Hrvatskoj je **euro**. Kune su preračunate po fiksnom tečaju **1 € = 7,53450 kn**. Države koje koriste euro čine **europodručje**.' },
        { p: '**Europska središnja banka (ESB)** i središnje banke država europodručja čine **Eurosustav**. Njegov je prvi cilj **stabilnost cijena**. ESB teži inflaciji od **2 %** u srednjem roku, pri čemu jednako ozbiljno uzima odstupanja naviše i naniže.' },
        { p: '**Hrvatska narodna banka (HNB)** i dalje je središnja banka Hrvatske i dio je Eurosustava. Njezin guverner sudjeluje u odlučivanju o monetarnoj politici u Upravnom vijeću ESB-a. HNB više ne vodi vlastitu politiku tečaja kune, ali ima važne zadaće.' },
        { tablica: { naslov: 'Što HNB radi nakon uvođenja eura', zaglavlje: ['Zadaća', 'Objašnjenje'], redci: [
          ['monetarna politika', 'sudjeluje u donošenju odluka i provodi ih u Hrvatskoj'],
          ['nadzor banaka', 'izdaje odobrenja za rad i nadzire banke, u suradnji s ESB-om koji izravno nadzire najveće'],
          ['financijska stabilnost', 'propisuje mjere kojima se ograničavaju rizici za cijeli sustav, primjerice pri kreditiranju'],
          ['platni promet', 'brine se da plaćanja prolaze bez smetnji'],
        ] } },
        { p: 'Središnja banka najčešće djeluje preko **kamatnih stopa**. Kad ih povisi, krediti u pravilu poskupljuju, a štednja se više isplati. Ljudi i poduzeća tada troše manje, pa rast cijena usporava. Kad stope spusti, učinak je obrnut. Učinak se ne vidi odmah i nije jednak u svakoj državi.' },
        { primjer: {
          id: 'pr-stope', pokriva: ['PIG-11-001'],
          q: 'ESB povisi svoje kamatne stope. Opiši kako se to može odraziti na obrtnika u Varaždinu koji planira kupiti novi stroj na kredit.',
          koraci: ['Banke skuplje dolaze do novca i više zarađuju držeći ga kod središnje banke.', 'Zato se povećavaju kamate na nove kredite, premda ne nužno istom brzinom i u istom iznosu.', 'Obrtnik računa veće rate, pa može odgoditi kupnju ili uzeti manji kredit.', 'Kad mnogo poduzeća odgodi ulaganja, potražnja slabi i inflacija se smiruje, ali može usporiti i gospodarski rast.'],
          odgovor: 'Skuplji kredit može odgoditi ulaganje u stroj. Ista mjera koja smiruje cijene može usporiti proizvodnju i zapošljavanje.',
        } },
        { greske: ['„HNB je nakon uvođenja eura ukinut.” HNB i dalje radi, kao dio Eurosustava.', '„Središnja banka daje kredite građanima.” Građani posuđuju od banaka i drugih ovlaštenih vjerovnika, a ne od središnje banke.'] },
        { provjera: { q: 'Koji je glavni cilj monetarne politike Eurosustava?', o: ['što veća zarada poslovnih banaka', 'stabilnost cijena', 'jednake plaće u svim državama', 'punjenje državnog proračuna'], t: 1, exp: 'Prvi je cilj stabilnost cijena. Porezi i proračun pripadaju fiskalnoj politici vlade i parlamenta.' } },
      ],
    },
    {
      id: 'banke',
      naslov: 'Banke i druge ustanove u gospodarstvu',
      pokriva: ['PIG-11-001'],
      blokovi: [
        { p: '**Financijske institucije** povezuju one koji imaju višak novca s onima kojima novac treba. **Poslovna banka** prima **depozite** (štednju i novac na računima), odobrava **kredite** i obavlja plaćanja. Zarađuje na razlici između kamata koje naplaćuje i onih koje plaća te na naknadama.' },
        { p: 'Banka ne drži sav depozit u trezoru. Dio drži kao likvidna sredstva, a dio posuđuje. Zato mora procjenjivati može li dužnik vratiti kredit i imati dovoljno vlastitog kapitala za gubitke.' },
        { tablica: { zaglavlje: ['Ustanova', 'Glavna uloga', 'Utjecaj na gospodarstvo'], redci: [
          ['ESB i HNB', 'monetarna politika, nadzor, platni promet', 'stabilnije cijene i sigurniji bankovni sustav'],
          ['poslovne banke', 'depoziti, krediti, plaćanja', 'financiraju kupnju stanova i ulaganja poduzeća'],
          ['HBOR', 'državna razvojna i izvozna banka', 'potiče ulaganja i izvoz, često zajedno s poslovnim bankama'],
          ['osiguravajuća društva', 'preuzimaju rizik uz premiju', 'šteta ne mora značiti propast obitelji ili tvrtke'],
          ['mirovinski i investicijski fondovi', 'ulažu novac članova i ulagatelja', 'dio štednje usmjeravaju u dionice i obveznice'],
          ['burza', 'organizirano trgovanje vrijednosnim papirima', 'poduzeća mogu prikupiti kapital od ulagatelja'],
        ] } },
        { p: '**Utjecaj na regiju.** Kredit za obiteljski hotel na otoku, hladnjaču u Slavoniji ili pogon u Lici može otvoriti radna mjesta, povećati prihode dobavljača i zadržati mlade. Ako su krediti nekome kraju teško dostupni, ulaganja kasne i razlike među regijama mogu rasti.' },
        { p: 'Utjecaj može biti i štetan. Ako banke olako kreditiraju, dugovi i cijene nekretnina mogu naglo rasti. Kad dužnici prestanu plaćati, banke pooštre uvjete, a kriza se širi na trgovinu, gradnju i zapošljavanje. Zato postoji nadzor.' },
        { primjer: {
          id: 'pr-regija', pokriva: ['PIG-11-001'],
          q: 'Zadruga voćara iz Međimurja želi sagraditi hladnjaču. Opiši ulogu banke i mogući utjecaj na kraj.',
          koraci: ['Banka posuđuje novac koji zadruga sama još nema, a zadruga ga vraća s kamatom.', 'Prije toga banka provjerava plan, prihode i jamstva, čime procjenjuje rizik.', 'Hladnjača omogućuje da se voće skladišti i prodaje kroz dulje razdoblje.', 'To može povećati prihode voćara i posao prijevoznika. Uspjeh ovisi o potražnji i urednoj otplati.'],
          odgovor: 'Banka omogućuje ulaganje prije nego što zadruga sama uštedi cijeli iznos. Koristi se mogu preliti na kraj, ali nisu zajamčene.',
        } },
        { savjet: ['Kako opisati ulogu i utjecaj', 'Odgovor gradi u tri koraka: **tko** (ustanova) → **što radi** (uloga) → **što se mijenja** u državi ili kraju (utjecaj).'] },
        { provjera: { q: 'Koja rečenica opisuje utjecaj banke na regionalno gospodarstvo?', o: ['Banka ima logotip u plavoj boji.', 'Banka radi od 8 do 16 sati.', 'Kredit pogonu u Sisku otvara nova radna mjesta.', 'Banka izdaje klijentima bankovne kartice.'], t: 2, exp: 'Utjecaj je promjena u gospodarstvu kraja. Kartice su bankovna usluga, a same ne opisuju tu promjenu.' } },
      ],
    },
    {
      id: 'kamata',
      naslov: 'Kamata: cijena posuđenog novca',
      pokriva: ['PIG-11-001'],
      blokovi: [
        { p: '**Kamata** je naknada za korištenje tuđeg novca. Kad štediš, banka je plaća tebi. Kad se zadužiš, plaćaš je ti. **Glavnica** je iznos na koji se kamata računa, a **kamatna stopa** postotak, obično godišnji.' },
        { kljuc: ['Dvije formule', 'Jednostavni kamatni račun: K = G · p · n / 100, gdje je G glavnica, p godišnja stopa, a n broj godina. Složeni: C = G · (1 + p/100)ⁿ, gdje je C iznos na kraju. Kod složenog se kamata pripisuje glavnici, pa i ona donosi kamatu.'] },
        { p: 'U primjerima zanemarujemo naknade i poreze. U stvarnosti za kredit usporedi **efektivnu kamatnu stopu (EKS)**. Ona uz kamatu uključuje i određene troškove, pa bolje pokazuje koliko kredit stoji. Pazi i na to je li stopa **fiksna** (ne mijenja se u ugovorenom razdoblju) ili **promjenjiva**.' },
        { primjer: {
          id: 'pr-kamata', pokriva: ['PIG-11-001'],
          q: 'Položiš 2 000 € na dvije godine uz godišnju stopu od 3 %. Koliki je iznos na kraju uz jednostavni, a koliki uz složeni godišnji obračun?',
          koraci: ['Jednostavno: K = 2 000 · 3 · 2 / 100 = 120 €, pa je iznos 2 120 €.', 'Složeno, prva godina: 2 000 · 1,03 = 2 060 €.', 'Druga godina: 2 060 · 1,03 = 2 121,80 €.'],
          odgovor: 'Jednostavnim računom dobiješ 2 120 €, a složenim 2 121,80 €. Razlika od 1,80 € je kamata na kamatu.',
        } },
        { greske: ['„Niža mjesečna rata znači jeftiniji kredit.” Uz dulju otplatu rata je manja, ali ukupne kamate mogu biti veće.', '„3 % na dvije godine uvijek je 6 %.” Uz složeni obračun iznos naraste 6,09 %.'] },
        { provjera: { q: 'Uzmeš 5 000 € na godinu dana uz 6 % i vraćaš sve odjednom. Kolika je kamata?', o: ['30 €', '300 €', '600 €', '5 300 €'], t: 1, exp: 'K = 5 000 · 6 · 1 / 100 = 300 €. Ukupno vraćaš 5 300 €.' } },
      ],
    },
    {
      id: 'inflacija',
      naslov: 'Inflacija i kupovna moć',
      pokriva: ['PIG-11-001'],
      blokovi: [
        { p: '**Inflacija** je trajniji porast opće razine cijena. Poskupljenje jednog proizvoda još nije inflacija. **Deflacija** je pad opće razine cijena, a **dezinflacija** usporavanje inflacije: cijene i dalje rastu, ali sporije.' },
        { p: 'Inflacija se mjeri **indeksom potrošačkih cijena**. Statističari prate cijene mnogo proizvoda i usluga koje kućanstva kupuju. Veću težinu ima ono na što se više troši. U Hrvatskoj podatke objavljuje Državni zavod za statistiku (DZS). Za usporedbu država EU-a služi **harmonizirani indeks potrošačkih cijena (HIPC)**.' },
        { kljuc: ['Stopa inflacije', 'stopa = (novi indeks − stari indeks) / stari indeks · 100. Isto vrijedi za cijenu nepromijenjene košarice.'] },
        { tablica: { zaglavlje: ['Mogući uzrok', 'Kako diže cijene'], redci: [
          ['jaka potražnja', 'kupci žele više nego što se može ponuditi'],
          ['rast troškova', 'skuplji energija, sirovine ili rad prelijevaju se u cijene'],
          ['očekivanja', 'poduzeća i radnici unaprijed povisuju cijene i traže veće plaće'],
        ] } },
        { p: 'Inflacija smanjuje **kupovnu moć**: za isti iznos kupiš manje. Zato razlikujemo **nominalnu** kamatnu stopu (piše u ugovoru) od **realne** (pokazuje promjenu kupovne moći). Približno: realna ≈ nominalna − inflacija. Točnije: (1 + nominalna) / (1 + inflacija) − 1, pri čemu stope pišeš kao decimalne brojeve.' },
        { primjer: {
          id: 'pr-kosarica', pokriva: ['PIG-11-001'],
          q: 'Ista košarica proizvoda lani je stajala 250 €, a ove godine 260 €. Kolika je stopa rasta njezine cijene? Što to znači za štednju od 250 €?',
          koraci: ['Razlika cijena: 260 − 250 = 10 €.', 'Stopa: 10 / 250 · 100 = 4 %.', 'Ako su štediši ostala samo 250 € bez kamata, više ne može kupiti cijelu košaricu.'],
          odgovor: 'Cijena košarice porasla je 4 %. Novac koji ne donosi kamatu izgubio je dio kupovne moći.',
        } },
        { greske: ['„Kad inflacija padne s 6 % na 3 %, cijene padaju.” Cijene i dalje rastu, samo sporije.', '„Dvije godine po 5 % daju točno 10 %.” Stope se množe: 1,05 · 1,05 = 1,1025, dakle 10,25 %.'] },
        { provjera: { q: 'Indeks cijena porastao je sa 125 na 130. Kolika je inflacija?', o: ['4 %', '5 %', '30 %', '104 %'], t: 0, exp: '(130 − 125) / 125 · 100 = 4 %. Razlika od 5 indeksnih bodova nije isto što i 5 %.' } },
      ],
    },
    {
      id: 'sigurnost',
      naslov: 'Tko štiti štedišu i ulagača',
      pokriva: ['PIG-11-001'],
      blokovi: [
        { p: 'Gospodarstvo treba povjerenje. Kad bi svi štediše odjednom podizali novac, i zdrava banka mogla bi se naći u teškoćama. Zato postoji **sustav osiguranja depozita**, koji vodi **Hrvatska agencija za osiguranje depozita (HAOD)**. Financiraju ga banke, a ne državni proračun.' },
        { kljuc: ['Osigurani depoziti', 'Ako banka ne može isplatiti depozite, osigurano je do **100 000 € po deponentu po banci**. Svi računi iste osobe u istoj banci zbrajaju se. Rok u kojem novac mora biti na raspolaganju jest **7 radnih dana**.'] },
        { p: 'U posebnim slučajevima, primjerice nakon prodaje stana u kojem je deponent živio, privremeno visok iznos zaštićen je i iznad 100 000 €, ukupno do 130 000 €, i to vremenski ograničeno. Dionice i udjeli u investicijskim fondovima **nisu depoziti**, pa ih ovo osiguranje ne pokriva.' },
        { p: '**HANFA** (Hrvatska agencija za nadzor financijskih usluga) nadzire nebankovni dio sustava: tržište kapitala, osiguranje, mirovinske i investicijske fondove, leasing i faktoring koji se ne obavljaju unutar banke. Za svoj rad odgovara Hrvatskom saboru. Nadzor ne jamči da ulaganje neće izgubiti vrijednost.' },
        { tablica: { zaglavlje: ['Pitanje', 'Kome pripada'], redci: [
          ['nadzor banaka', 'HNB i ESB'],
          ['nadzor osiguravatelja i fondova', 'HANFA'],
          ['isplata osiguranih depozita', 'HAOD'],
        ] } },
        { primjer: {
          id: 'pr-depozit', pokriva: ['PIG-11-001'],
          q: 'Ivana u banci A ima 90 000 € štednje i 20 000 € na tekućem računu, a u banci B 40 000 €. Banka A ne može isplatiti depozite. Koliko je njezinih depozita u banci A osigurano? Nema privremeno visokog iznosa.',
          koraci: ['Zbroji račune u banci A: 90 000 + 20 000 = 110 000 €.', 'Granica po deponentu po banci je 100 000 €.', 'Depozit u banci B računa se zasebno i ne ulazi u ovaj zbroj.'],
          odgovor: 'Iz osiguranja joj za banku A pripada 100 000 €. Preostalih 10 000 € nije obuhvaćeno tim osiguranjem.',
        } },
        { provjera: { q: 'Koja ustanova nadzire društva za osiguranje u Hrvatskoj?', o: ['HAOD', 'DZS', 'HBOR', 'HANFA'], t: 3, exp: 'HANFA nadzire nebankovne financijske usluge, među njima i osiguranje.' } },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Zakon o Hrvatskoj narodnoj banci (NN 75/08, 54/13, 47/20), Zakon o sustavu osiguranja depozita (NN 146/20, 119/22), Zakon o Hrvatskoj agenciji za nadzor financijskih usluga (NN 140/05, 154/11, 12/12), Europska središnja banka, Hanfa. Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-tko', vrsta: 'razvrstaj', naslov: 'Tko to radi?', pokriva: ['PIG-11-001'],
      q: 'Svaku zadaću pridruži ustanovi.',
      skupine: ['HNB', 'poslovna banka', 'HANFA', 'HAOD'],
      stavke: [
        ['sudjeluje u odlučivanju o monetarnoj politici europodručja', 0, 'HNB je dio Eurosustava, a guverner sjedi u Upravnom vijeću ESB-a.'],
        ['odobrava obitelji kredit za adaptaciju kuće', 1, 'Kreditiranje građana posao je poslovnih banaka.'],
        ['nadzire društvo koje upravlja investicijskim fondom', 2, 'Investicijski fondovi pripadaju nebankovnom sektoru koji nadzire HANFA.'],
        ['isplaćuje osigurane depozite kad banka to ne može', 3, 'HAOD vodi sustav osiguranja depozita.'],
        ['prima plaću na tekući račun i izvršava uplate', 1, 'Vođenje računa i plaćanja za klijente obavlja poslovna banka.'],
      ],
    },
    {
      id: 'v-lanac', vrsta: 'poredaj', naslov: 'Od kamatne stope do cijena', pokriva: ['PIG-11-001'],
      q: 'Središnja banka želi usporiti inflaciju. Poredaj korake od uzroka prema posljedici.',
      niz: ['središnja banka povisuje kamatne stope', 'banke povisuju kamate na nove kredite', 'kućanstva i poduzeća manje se zadužuju', 'potrošnja i ulaganja slabe', 'rast cijena usporava'],
      exp: 'To je pojednostavljen lanac. U stvarnosti djelovanje kasni, a na cijene utječu i drugi čimbenici.',
    },
    {
      id: 'v-kamata', vrsta: 'racun', naslov: 'Štednja na tri godine', pokriva: ['PIG-11-001'],
      q: 'Položiš 4 000 € na tri godine uz godišnju stopu od 2,5 %, bez poreza i naknada. Izračunaj ukupnu jednostavnu kamatu i konačni iznos uz složeni godišnji obračun (na dvije decimale).',
      polja: [['Jednostavna kamata', 300, '€', 0.001], ['Iznos uz složeni obračun', 4307.56, '€', 0.0001]],
      koraci: ['K = 4 000 · 2,5 · 3 / 100 = 300 €.', 'C = 4 000 · 1,025³.', '4 000 → 4 100 → 4 202,50 → 4 307,5625 €.'],
      exp: 'Uz složeni obračun kamata iznosi 307,56 €, jer se kamata obračunava i na ranije pripisane kamate.',
    },
    {
      id: 'v-realno', vrsta: 'racun', naslov: 'Isplati li se štednja?', pokriva: ['PIG-11-001'],
      q: 'Cijena iste košarice porasla je sa 180 € na 189 €. U istoj godini štednja nosi 2 % kamate. Izračunaj inflaciju i točnu realnu kamatnu stopu (na dvije decimale; pad upiši s minusom).',
      polja: [['Inflacija', 5, '%', 0.001], ['Realna kamatna stopa', -2.86, '%', 0.02]],
      koraci: ['Inflacija: (189 − 180) / 180 · 100 = 5 %.', 'Realna stopa: 1,02 / 1,05 − 1 = −0,02857.', 'To je približno −2,86 %.'],
      exp: 'Iznos na računu raste, ali cijene rastu brže. Približni račun 2 − 5 daje −3 %.',
    },
    {
      id: 'v-grad', vrsta: 'otvoreni', naslov: 'Banka i grad na obali', pokriva: ['PIG-11-001'],
      q: 'Banke u jednome malom obalnom gradu lako odobravaju kredite za apartmane, a vrlo rijetko za proizvodnju. Opiši ulogu banaka te po jednu moguću korist i rizik za gospodarstvo toga kraja.',
      kriteriji: ['opisuje ulogu banke: prikuplja depozite i druga sredstva te odobrava kredite uz procjenu rizika', 'navodi korist, primjerice više posla u gradnji i turizmu ili veće prihode', 'navodi rizik, primjerice ovisnost o sezoni, preveliku zaduženost ili rast cijena nekretnina'],
      ogledni: 'Banke usmjeravaju sredstva onima koji ulažu i pritom procjenjuju hoće li ih moći vratiti. Krediti za apartmane mogu donijeti posao graditeljima i veće prihode od turizma. Rizik je da gospodarstvo ovisi o sezoni: nakon slabog ljeta dio dužnika teško plaća rate, a domaćim obiteljima stanovi mogu postati preskupi.',
    },
  ],

  kviz: [
    { q: 'Ivan plaća ratu kredita za motocikl. Koja se funkcija novca ovdje najjasnije vidi?', o: ['mjera vrijednosti', 'plaćanje dugova', 'čuvanje vrijednosti', 'obračunska jedinica'], t: 1, pokriva: ['PIG-11-001'], exp: 'Ratom se podmiruje obveza preuzeta ranije. Mjera vrijednosti i obračunska jedinica odnose se na iskazivanje cijena.' },
    { q: 'Što se dogodilo s ulogom HNB-a uvođenjem eura?', o: ['Prestao je postojati, a sve je njegove poslove preuzela Vlada.', 'Postao je obična poslovna banka u europodručju.', 'Postao je dio Eurosustava i sudjeluje u odlučivanju.', 'Nastavio je sam određivati tečaj kune prema euru.'], t: 2, pokriva: ['PIG-11-001'], exp: 'HNB je i dalje središnja banka, a o monetarnoj politici odlučuje se zajednički.' },
    { q: 'Središnja banka snizi kamatne stope. Što se u pravilu očekuje?', o: ['jeftiniji krediti i poticaj potrošnji i ulaganjima', 'skuplji krediti, veća štednja i manja potrošnja građana', 'trenutačan pad svih cijena u trgovinama', 'automatsko povećanje svih plaća u državi'], t: 0, pokriva: ['PIG-11-001'], exp: 'Niže stope pojeftinjuju zaduživanje. Učinak je postupan i nije jednak za sve.' },
    { q: 'Koji primjer pokazuje kako banka utječe na regionalno gospodarstvo?', o: ['Banka mijenja izgled svoje internetske stranice.', 'Banka šalje klijentima mjesečni izvadak računa.', 'Banka uvodi novi oblik bankovne kartice.', 'Banka financira preradu mlijeka u Bjelovaru.'], t: 3, pokriva: ['PIG-11-001'], exp: 'Ulaganje u preradu može otvoriti radna mjesta i povećati potražnju za mlijekom lokalnih gospodarstava.' },
    { q: 'Što je HBOR?', o: ['državna razvojna i izvozna banka', 'agencija koja mjeri inflaciju', 'tijelo koje nadzire osiguravatelje', 'burza za trgovanje dionicama'], t: 0, pokriva: ['PIG-11-001'], exp: 'HBOR kreditima i drugim programima potiče ulaganja i izvoz. Inflaciju mjeri DZS.' },
    { q: 'Na 1 000 € uz 10 % godišnje i složeni obračun, koliki je iznos nakon dvije godine?', o: ['1 100 €', '1 200 €', '1 210 €', '1 102,50 €'], t: 2, pokriva: ['PIG-11-001'], exp: 'Nakon prve godine 1 100 €, nakon druge 1 100 · 1,10 = 1 210 €.' },
    { q: 'Dvije ponude kredita imaju isti iznos i rok. Koji podatak najbolje pomaže usporediti njihovu cijenu?', o: ['boja i oblik bankovne kartice', 'efektivna kamatna stopa (EKS)', 'broj poslovnica banke u županiji', 'godina osnivanja pojedine banke'], t: 1, pokriva: ['PIG-11-001'], exp: 'EKS uz kamatu uključuje i određene troškove, pa je prikladnija za usporedbu od same nominalne stope.' },
    { q: 'Godišnja inflacija pala je sa 7 % na 3 %. Što to znači?', o: ['Cijene su u prosjeku niže za 4 %.', 'Cijene su se vratile na staru razinu.', 'Kupovna moć svakoga novca porasla je.', 'Cijene i dalje rastu, samo sporije.'], t: 3, pokriva: ['PIG-11-001'], exp: 'To je dezinflacija. Pad cijena postojao bi tek uz negativnu stopu.' },
    { q: 'Nominalna kamata na štednju iznosi 3 %, a inflacija 3 %. Kolika je realna kamata?', o: ['6 %', '0 %', '1,5 %', '9 %'], t: 1, pokriva: ['PIG-11-001'], exp: '1,03 / 1,03 − 1 = 0. Kupovna moć ostaje ista, uz zanemarene poreze i naknade.' },
    { q: 'Petra u jednoj banci ima dva računa, sa 70 000 € i 50 000 €, bez privremeno visokog iznosa. Koliko je osigurano?', o: ['120 000 €', '70 000 €', '130 000 €', '100 000 €'], t: 3, pokriva: ['PIG-11-001'], exp: 'Računi u istoj banci zbrajaju se, a granica je 100 000 € po deponentu po banci.' },
    { q: 'Koja ulaganja ne štiti sustav osiguranja depozita?', o: ['dionice kupljene na burzi', 'oročenu štednju u poslovnoj banci', 'novac na tekućem računu', 'štedni depozit po viđenju'], t: 0, pokriva: ['PIG-11-001'], exp: 'Dionica nije depozit. Njezina vrijednost može rasti i padati.' },
    { q: 'Banke naglo pooštre uvjete kreditiranja poduzeća. Koja je posljedica najvjerojatnija?', o: ['Poduzeća odmah dobivaju jeftiniji kapital.', 'Država automatski vraća njihove dugove.', 'Dio ulaganja i zapošljavanja bit će odgođen.', 'Osiguranje depozita prestaje vrijediti.'], t: 2, pokriva: ['PIG-11-001'], exp: 'Bez kredita dio planiranih ulaganja kasni, što se može osjetiti na radnim mjestima.' },
  ],

  kartice: [
    ['novac', 'opće prihvaćeno sredstvo plaćanja'],
    ['europodručje', 'države članice EU-a kojima je euro službena valuta'],
    ['ESB', 'Europska središnja banka; sa središnjim bankama europodručja čini Eurosustav'],
    ['HNB', 'središnja banka Hrvatske i dio Eurosustava'],
    ['monetarna politika', 'mjere središnje banke kojima djeluje na uvjete posuđivanja i cijene'],
    ['depozit', 'novac položen u banci, primjerice na tekućem računu ili štednji'],
    ['kamata', 'naknada za korištenje tuđeg novca'],
    ['EKS', 'efektivna kamatna stopa; uključuje kamatu i određene troškove kredita'],
    ['inflacija', 'trajniji porast opće razine cijena'],
    ['realna kamatna stopa', 'kamatna stopa ispravljena za inflaciju; pokazuje promjenu kupovne moći'],
    ['HAOD', 'vodi sustav osiguranja depozita; zaštita do 100 000 € po deponentu po banci'],
    ['HANFA', 'nadzire nebankovne financijske usluge, npr. osiguranje i fondove'],
  ],

  sazetak: [
    ['Novac', 'Sredstvo razmjene, mjera vrijednosti, čuvanje vrijednosti i plaćanje dugova. Od 2023. u Hrvatskoj je to **euro**.'],
    ['ESB i HNB', '**Eurosustav** vodi monetarnu politiku s ciljem stabilnih cijena (2 % srednjoročno). HNB sudjeluje u odlukama, nadzire banke i brine se o platnom prometu.'],
    ['Banke i ostali', 'Banke primaju depozite i daju kredite. HBOR potiče razvoj i izvoz. Krediti mogu pokrenuti kraj, a neoprezno zaduživanje izazvati krizu.'],
    ['Kamata', 'Jednostavna: K = G · p · n / 100. Složena: C = G · (1 + p/100)ⁿ. Kredite uspoređuj po **EKS-u**.'],
    ['Inflacija', 'Rast opće razine cijena. Stopa = promjena indeksa / stari indeks · 100. Realna stopa = (1 + nominalna) / (1 + inflacija) − 1.'],
    ['Zaštita', 'Depoziti do **100 000 €** po deponentu po banci (HAOD). Nebankovne usluge nadzire **HANFA**.'],
  ],

  ciljevi: [
    ['Navodim funkcije novca i opisujem ulogu ESB-a i HNB-a.', ['PIG-11-001']],
    ['Opisujem što rade banke i druge financijske institucije te kako djeluju na državu i regiju.', ['PIG-11-001']],
    ['Računam jednostavnu i složenu kamatu.', ['PIG-11-001']],
    ['Računam stopu inflacije i realnu kamatnu stopu.', ['PIG-11-001']],
    ['Znam što štiti osiguranje depozita i što nadzire HANFA.', ['PIG-11-001']],
  ],

  provjera: {
    datum: '2026-12-26',
    izvori: [
      ['Zakon o Hrvatskoj narodnoj banci (pročišćeni tekst, HNB)', 'https://www.hnb.hr/documents/20182/505925/h-zakon-o-HNB_npt.pdf/f6ce161c-bb34-474a-1998-1cc3dde8d0f9'],
      ['Zakon o sustavu osiguranja depozita', 'https://www.zakon.hr/z/2737/zakon-o-sustavu-osiguranja-depozita'],
      ['Zakon o Hrvatskoj agenciji za nadzor financijskih usluga', 'https://www.zakon.hr/z/215/zakon-o-hrvatskoj-agenciji-za-nadzor-financijskih-usluga-'],
      ['Hanfa: o nama', 'https://www.hanfa.hr/o-nama/'],
      ['ESB: strategija monetarne politike', 'https://www.ecb.europa.eu/mopo/strategy/strategy-review/html/index.en.html'],
      ['ESB: europodručje', 'https://www.ecb.europa.eu/euro/intro/html/map.en.html'],
    ],
  },
}

export default poglavlje
