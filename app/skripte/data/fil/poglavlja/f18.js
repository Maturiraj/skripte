// F18 · Moć, vlast i legitimnost. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski; zamišljeni likovi, države i tekstovi tako su označeni.
const SUS = '4.2.1'
const MV = '4/moc-i-vlast'
const LL = '4/legalnost-i-legitimnost'
const VP = '4/vladavina-prava'
const DEM = '4/demokracija-i-drugi-politicki-poretci'
const MAC = '4/machiavelli'
const ARE = '4/arendt'
const AN = '4/anarhizam'

const poglavlje = {
  broj: 18,
  oznaka: 'F18',
  naslov: 'Moć, vlast i legitimnost',
  uvod: 'Zašto jedni zapovijedaju, a drugi slušaju, i kada je to opravdano? U ovom poglavlju razlikuješ moć, vlast, legalnost i legitimnost, uspoređuješ političke poretke te tumačiš kako o politici misle Machiavelli, Arendt i anarhisti.',
  trajanje: '110 min',

  dijagnostika: [
    { q: 'Što razlikuje vlast od gole sile?', o: ['Vlast uključuje priznato ili traženo pravo da se zapovijeda.', 'Vlast nikad ne upotrebljava prisilu protiv onih kojima upravlja.', 'Vlast pripada samo jednoj osobi, a sila uvijek većoj skupini.', 'Vlast postoji jedino ondje gdje se vladare bira na izborima.'], t: 0, exp: 'Vlast se može služiti prisilom, ali se ne svodi na nju: poziva se na pravo da donosi obvezujuće odluke.', lekcija: 'pojmovi' },
    { q: 'Je li svaki zakonit postupak vlasti ujedno i legitiman?', o: ['Jest, jer je zakonitost jedino moguće mjerilo opravdanosti.', 'Nije, jer zakonit postupak može biti moralno ili politički neopravdan.', 'Jest, ako su zakon donijeli upravo oni koji trenutačno imaju vlast.', 'Nije, jer nijedan postupak vlasti nikada ne može biti opravdan.'], t: 1, exp: 'Legalnost pita je li nešto u skladu sa zakonom, a legitimnost je li vlast ili odluka opravdana i s pravom priznata.', lekcija: 'pojmovi' },
    { q: 'Što znači vladavina prava?', o: ['Vladar slobodno mijenja zakone kad god mu to koristi.', 'Pravnici umjesto građana donose sve političke odluke.', 'I građani i nositelji vlasti podređeni su zakonu.', 'Svaka se odluka većine izvršava bez ikakva ograničenja.'], t: 2, exp: 'Bit je u tome da ni vlast nije iznad zakona te da su pravila javna i jednako se primjenjuju.', lekcija: 'poretci' },
    { q: 'Po čemu je Niccolò Machiavelli osobito poznat u filozofiji politike?', o: ['po zamisli države kojom upravljaju filozofi kao najmudriji', 'po tezi da državu treba ukinuti i zamijeniti dogovorom', 'po nauku da vlast postoji jedino radi zaštite privatnog vlasništva', 'po promatranju politike kakva jest, a ne kakva bi trebala biti'], t: 3, exp: 'U Vladaru se bavi time kako se vlast stvarno stječe i čuva, a ne opisom savršene države.', lekcija: 'machiavelli' },
    { q: 'Što je anarhizam kao političko stajalište?', o: ['osporavanje opravdanosti države i prisilne vlasti', 'zagovaranje nereda i nasilja kao trajnog stanja', 'težnja što jačoj središnjoj državi i jednom vođi', 'uvjerenje da nikakva pravila među ljudima nisu moguća'], t: 0, exp: 'Anarhisti ne moraju odbacivati red i suradnju; osporavaju prisilnu i hijerarhijsku vlast, ponajprije državu.', lekcija: 'anarhizam' },
  ],

  lekcije: [
    {
      id: 'pojmovi',
      naslov: 'Moć, vlast, legalnost i legitimnost',
      pokriva: [MV, LL, SUS],
      blokovi: [
        { p: 'Netko te može natjerati da nešto učiniš prijetnjom, novcem, uvjeravanjem ili zato što priznaješ da ima pravo to tražiti. **Moć** se u uobičajenom smislu određuje kao sposobnost da se utječe na postupke drugih i ostvari ono što se želi, pa i unatoč otporu. **Vlast** je ustanovljena moć: položaj ili ustanova koja polaže pravo donositi odluke što obvezuju druge.' },
        { p: 'Moć zato postoji i izvan države, primjerice u obitelji, tvrtki ili skupini prijatelja. Netko može imati velik utjecaj bez ikakve službene funkcije, a netko drugi imati funkciju, ali ga nitko ne sluša. Filozofija politike ne pita samo tko ima moć, nego i **po kojem pravu** njome raspolaže.' },
        { p: '**Legalnost** (zakonitost) znači usklađenost s važećim zakonima i propisanim postupkom. **Legitimnost** znači opravdanost: vlast je legitimna ako ima valjan temelj zbog kojeg zaslužuje priznanje i poslušnost. Legalnost utvrđuješ uvidom u pravo, a o legitimnosti moraš raspravljati i s obzirom na vrijednosti: pristanak, pravednost, zaštitu prava.' },
        { tablica: { naslov: 'Dva različita pitanja', zaglavlje: ['', 'Legalnost', 'Legitimnost'], redci: [
          ['pitanje', 'Je li po zakonu?', 'Je li s pravom? Je li opravdano?'],
          ['mjerilo', 'važeći propisi i postupci', 'razlozi koje se može braniti, npr. pristanak i pravednost'],
          ['mogući raskorak', 'zakonit, ali nepravedan propis', 'protuzakonit, a moralno opravdan otpor'],
        ] } },
        { p: 'Sociolog Max Weber opisao je tri tipa na koje se vjera u legitimnost vlasti može oslanjati: **tradicionalnu** (tako se oduvijek činilo), **karizmatsku** (izvanredne osobine vođe) i **legalno-racionalnu** (pravila i službe). Weber pritom **opisuje** zašto ljudi vlast priznaju. To nije isto što i filozofsko pitanje **treba li** je priznati.' },
        { kljuc: ['Opisno i normativno', 'Vlast koju ljudi prihvaćaju ima priznanje, ali iz toga još ne slijedi da ga zaslužuje. Prihvaćanje može počivati na strahu, obmani ili navici.'] },
        { primjer: {
          id: 'pr-zakon', pokriva: [LL, MV],
          q: 'U zamišljenoj državi Vrelini parlament po propisanom postupku usvoji zakon kojim se jednoj manjini zabranjuje školovanje. Je li zakon legalan i je li legitiman?',
          koraci: ['Provjeri legalnost: postupak je poštovan, pa je zakon formalno važeći, ako nije protivan višem propisu poput ustava.', 'Provjeri legitimnost: zakon isključuje dio ljudi iz osnovnog dobra bez opravdana razloga.', 'Razdvoji dva suda i navedi mjerilo kojim opravdavaš drugi.'],
          odgovor: 'Zakon može biti legalan, a nelegitiman: uredan postupak sam ne opravdava povredu jednakosti i prava. Tko tako sudi, mora obrazložiti mjerilo, primjerice jednako dostojanstvo svih ljudi.',
        } },
        { greske: ['„Legalno i legitimno su istoznačnice.” Prvo se odnosi na zakon, drugo na opravdanost.', '„Vlast je legitimna čim joj se ljudi pokoravaju.” Pokornost iz straha ne dokazuje opravdanost.'] },
        { provjera: { q: 'Skupina silom preuzme zgradu vlade, a ljudi je slušaju iz straha. Što je najtočnije reći?', o: ['Ima i legitimnost, jer je poslušnost sama po sebi dovoljan dokaz.', 'Ima stvarnu moć, ali iz toga ne slijedi da je njezina vlast legitimna.', 'Nema nikakvu moć, jer moć postoji samo kad je utemeljena na zakonu.', 'Legalna je, jer uspješno preuzimanje samo stvara valjani zakon.'], t: 1, exp: 'Sposobnost da se iznudi poslušnost jest moć, no opravdanost se iz nje ne može izvesti.' } },
      ],
    },
    {
      id: 'poretci',
      naslov: 'Vladavina prava i politički poretci',
      pokriva: [VP, DEM, LL, SUS],
      blokovi: [
        { p: '**Vladavina prava** znači da se vlast izvršava prema zakonu i da mu je sama podređena. Obično se traže javni, jasni i unaprijed poznati propisi, njihova jednaka primjena, neovisni sudovi i mogućnost da se osporava odluka vlasti. Suprotnost je samovolja: odluka po hiru onoga tko ima moć.' },
        { p: 'Vladavina prava nije isto što i **vladavina pomoću zakona**, u kojoj vlast donosi zakone za druge, a sebe izuzima. Filozofi se razilaze oko toga zahtijeva li vladavina prava samo formalna svojstva zakona ili i zaštitu temeljnih prava. Po užem shvaćanju i loš sadržaj može biti uredno propisan; po širem takav poredak nije doista vladavina prava.' },
        { p: 'Aristotel u *Politici* razvrstava poretke prema dvama mjerilima: **koliko ljudi vlada** i **vladaju li za opće dobro ili za vlastitu korist**. Dobri su kraljevstvo, aristokracija i politeja, a njihova su izopačenja tiranija, oligarhija i demokracija. Kod Aristotela riječ „demokracija” označuje vladavinu siromašne većine u vlastitu korist, pa je nemoj poistovjetiti s današnjim značenjem.' },
        { p: 'Danas **demokracija** znači poredak u kojem vlast proizlazi iz naroda: građani sudjeluju na slobodnim i poštenim izborima, mogu smijeniti vlast, javno govoriti i udruživati se. U **neposrednoj** demokraciji sami odlučuju o pitanjima, kao na referendumu; u **predstavničkoj** biraju zastupnike. **Ustavna** ili liberalna demokracija ograničava i volju većine radi zaštite prava pojedinaca i manjina.' },
        { p: 'U **autoritarnom** poretku vlast je usredotočena u uskom krugu, politička je konkurencija ograničena, a odgovornost vlasti slaba. **Totalitarni** poredak ide dalje: nastoji nadzirati i oblikovati cijeli život, uključujući privatni, i to jednom obvezujućom ideologijom i terorom.' },
        { tablica: { naslov: 'Usporedba triju suvremenih tipova', zaglavlje: ['Obilježje', 'demokracija', 'autoritarizam', 'totalitarizam'], redci: [
          ['smjena vlasti', 'moguća na izborima', 'otežana ili prividna', 'isključena'],
          ['javni prigovor', 'zaštićen', 'ograničen i nadziran', 'progonjen'],
          ['privatni život', 'zaštićena sfera', 'često ostavljen po strani ako ne ugrožava vlast', 'predmet potpunog nadzora'],
        ] } },
        { savjet: ['Kako vrednovati poredak', 'Nemoj stati na imenu države. Pitaj tko odlučuje, može li ga se smijeniti, vrijedi li zakon i za njega te što se događa onome tko se ne slaže.'] },
        { primjer: {
          id: 'pr-poredak', pokriva: [VP, DEM],
          q: 'U zamišljenoj državi izbori se redovito održavaju, ali predsjednik otpušta sudce koji presude protiv njega, a jedine novine koje ga kritiziraju zatvorene su. Kako to ocijeniti?',
          koraci: ['Izbori su jedan uvjet demokracije, ali nisu dovoljni bez slobodne javnosti i stvarne mogućnosti smjene.', 'Otpuštanje sudaca pokazuje da predsjednik nije podređen neovisnom sudu, pa je vladavina prava narušena.', 'Zaključi oprezno: opis upućuje na autoritarne značajke; za totalitarizam bi trebalo mnogo više.'],
          odgovor: 'Poredak ima demokratski oblik, ali ozbiljno narušenu vladavinu prava i javnu slobodu. Opravdanije ga je opisati kao sklon autoritarizmu nego kao totalitaran.',
        } },
        { provjera: { q: 'Koja situacija najjasnije krši vladavinu prava?', o: ['Sud nakon rasprave poništi odluku vlade jer je ona protivna ustavu.', 'Parlament javnom raspravom izmijeni porezni zakon.', 'Ministar je za isti prekršaj izuzet od kazne koju plaćaju drugi.', 'Građanin se žali višem tijelu na rješenje ureda.'], t: 2, exp: 'Vladavina prava traži da isti zakon obvezuje i nositelje vlasti.' } },
      ],
    },
    {
      id: 'machiavelli',
      naslov: 'Machiavelli: kako se vlast stječe i čuva',
      pokriva: [MAC, MV, SUS, DEM],
      blokovi: [
        { p: '**Niccolò Machiavelli** (1469. – 1527.), firentinski činovnik i diplomat, napisao je *Vladara* i *Rasprave o prvoj dekadi Tita Livija*. U *Vladaru* ne gradi sliku idealne države, nego pita kako novi vladar može steći i održati vlast u nesigurnim prilikama. Zato ga se često smatra začetnikom političkog realizma.' },
        { p: 'Dva su ključna pojma. **Fortuna** je sreća ili splet okolnosti koje ne nadziremo. **Virtù** nije kršćanska ni Aristotelova vrlina, nego sposobnost, odlučnost i snalažljivost da se prilike iskoriste i nevolje predvide. Machiavelli fortunu uspoređuje s bujicom: ne možeš je spriječiti, ali možeš unaprijed podići nasipe.' },
        { p: 'Vladar, tvrdi, mora znati i ne biti dobar kad to nužnost traži. Na pitanje je li bolje da ga vole ili da ga se boje odgovara da je oboje poželjno, ali da je sigurnije izazivati strah ako se mora birati. Pritom mora izbjeći **mržnju**, osobito tako da ne dira imovinu podanika. Koristan mu je i dobar ugled, čak i kad iza njega ne stoji sve što se vidi.' },
        { p: 'Iz toga se često izvodi krilatica „cilj opravdava sredstvo”. Ona je sažetak kasnijih čitatelja, a ne Machiavellijev doslovan navod, i pojednostavnjuje ga: ne preporučuje okrutnost radi okrutnosti, a kao cilj ističe očuvanje države. Koliko time politiku odvaja od morala, stvar je tumačenja.' },
        { p: 'U *Raspravama* pokazuje naklonost **republici**: sloboda se čuva sudjelovanjem građana i dobrim ustanovama, a sukobi plemstva i puka u Rimu mogli su, po njemu, poticati zakone povoljne za slobodu. Kako uskladiti tu knjigu s *Vladarom*, još je predmet rasprave.' },
        { kljuc: ['Virtù i fortuna', 'Uspjeh u politici ovisi o okolnostima koje ne biraš i o sposobnosti da im se prilagodiš. Sama dobrota vladara, po Machiavelliju, ne jamči očuvanje države.'] },
        { primjer: {
          id: 'pr-machiavelli', pokriva: [MAC, MV, SUS],
          q: 'Zamišljeni gradonačelnik uoči poplave odgodi popularnu svečanost i novcem utvrdi nasipe, iako mu to isprva šteti ugledu. Kako bi ga protumačio Machiavellijevim pojmovima?',
          koraci: ['Prepoznaj fortunu: poplava je okolnost koju gradonačelnik ne može spriječiti.', 'Prepoznaj virtù: predviđa opasnost i djeluje prije nego što postane kasno.', 'Poveži s vlašću: nezadovoljstvo je podnošljivo dok ne prijeđe u mržnju, a zaštićen grad učvršćuje položaj.'],
          odgovor: 'Primjer pokazuje virtù kao pripremu za udarce fortune. On ne uključuje nemoralno sredstvo, pa pokazuje i da Machiavellijeva sposobnost ne znači nužno varanje ili okrutnost.',
        } },
        { greske: ['„Virtù je isto što i moralna krepost.” Kod Machiavellija je to ponajprije politička sposobnost.', '„Machiavelli savjetuje vladaru da ga narod mrzi.” Upravo upozorava da mržnju mora izbjeći.'] },
        { provjera: { q: 'Što Machiavelli misli pod fortunom?', o: ['vladarevu moralnu dobrotu kojom zadobiva ljubav', 'bogatstvo koje vladaru osigurava vjernu vojsku', 'božanski nalog kojim se potvrđuje pravo na vlast', 'promjenjive okolnosti koje čovjek ne nadzire posve'], t: 3, exp: 'Fortuna je udio nepredvidivoga; virtù je sposobnost da se na nj odgovori.' } },
      ],
    },
    {
      id: 'arendt',
      naslov: 'Arendt: moć nije nasilje',
      pokriva: [ARE, MV, LL, DEM, SUS],
      blokovi: [
        { p: '**Hannah Arendt** (1906. – 1975.), politička teoretičarka židovskog podrijetla, pobjegla je iz nacističke Njemačke i poslije djelovala u SAD-u. U *Izvorima totalitarizma* istražuje nacizam i staljinizam, a razlikovanje moći i nasilja razvija osobito u spisu *O nasilju*.' },
        { p: 'Arendt odbacuje shvaćanje po kojem je moć u biti zapovijedanje i poslušnost. Za nju **moć** nastaje kad ljudi djeluju **zajedno**: razgovaraju, dogovaraju se i poduzimaju nešto u javnom prostoru. Ne posjeduje je pojedinac; vođa „ima moć” samo dok ga skupina podupire. Kad se ljudi raziđu, moć nestaje.' },
        { p: '**Nasilje** je sredstvo: služi se oruđem, pa ga i malen broj naoružanih može primijeniti na mnoge. Može iznuditi poslušnost i uništiti moć, ali je ne može stvoriti. Zato su moć i nasilje po njoj suprotni, premda se u stvarnosti često pojavljuju zajedno. Vlast koja se sve više oslanja na nasilje otkriva da gubi potporu.' },
        { p: 'Legitimnost moći, po Arendt, potječe iz samog početnog okupljanja i zajedničkog dogovora. Nasilje se katkad može **opravdati** ciljem, primjerice samoobranom, ali po njoj nikada ne postaje legitimno.' },
        { p: '**Totalitarizam** je za nju nov oblik vladavine, a ne samo jača tiranija. Ideologija nudi jedno objašnjenje svega, a teror razara prostor među ljudima, pa oni ostaju osamljeni i teško mogu zajedno djelovati. Iz toga se vidi zašto su joj sloboda javnog govora i pluralnost, to jest činjenica da su ljudi različiti, a žive zajedno, toliko važne.' },
        { tablica: { naslov: 'Moć i nasilje prema Arendt', zaglavlje: ['', 'Moć', 'Nasilje'], redci: [
          ['izvor', 'zajedničko djelovanje ljudi', 'oruđa i sredstva prisile'],
          ['ovisi li o broju', 'da, o potpori mnogih', 'mnogo manje, jer ga oružje pojačava'],
          ['što može', 'stvoriti i održati politički poredak', 'iznuditi ili razoriti'],
        ] } },
        { primjer: {
          id: 'pr-arendt', pokriva: [ARE, MV, LL],
          q: 'Stanovnici zamišljenoga grada mirno se okupljaju i dogovore bojkot, a uprava na to šalje naoružane stražare. Gdje je prema Arendt moć, a gdje nasilje?',
          koraci: ['Moć je u zajedničkom, dogovorenom djelovanju građana.', 'Stražari predstavljaju sredstvo prisile koje može rastjerati skup.', 'Provjeri ovisi li uprava još o nečijoj potpori: i stražari moraju pristati izvršiti zapovijed.'],
          odgovor: 'Građani imaju moć iako nemaju oružje. Uprava raspolaže nasiljem, kojim može razbiti skup, ali ne može njime proizvesti slobodnu potporu. Posezanje za prisilom upućuje na slabljenje njezine moći.',
        } },
        { provjera: { q: 'Koja tvrdnja vjerno prenosi Arendtino shvaćanje?', o: ['Moć proizlazi iz zajedničkog djelovanja, a nasilje je ne može stvoriti.', 'Moć je samo drugi naziv za nasilje koje je dovoljno dobro organizirano.', 'Moć pripada vođi i ostaje mu i kad ga svi prestanu podupirati.', 'Nasilje je najčvršći temelj moći jer jamči trajnu poslušnost.'], t: 0, exp: 'Arendt razdvaja moć, koja ovisi o potpori, od nasilja, koje ovisi o sredstvima prisile.' } },
      ],
    },
    {
      id: 'anarhizam',
      naslov: 'Anarhizam: treba li nam država?',
      pokriva: [AN, LL, MV, SUS],
      blokovi: [
        { p: 'Riječ **anarhizam** potječe od grčkoga izraza za stanje bez vladara. Anarhisti osporavaju da država ima pravo prisilom upravljati ljudima, a mnogi kritiziraju i druge hijerarhije. Time ne zagovaraju nužno kaos: često predlažu dobrovoljna udruženja, uzajamnu pomoć i dogovor odozdo.' },
        { p: 'Među misliocima su **William Godwin**, koji je kritizirao prisilnu vlast i vjerovao u razvoj razuma; **Pierre-Joseph Proudhon**, koji se sam nazvao anarhistom i zagovarao uzajamnost; **Mihail Bakunjin**, pristaša revolucije i protivnik državnog socijalizma; te **Petar Kropotkin**, koji je naglašavao uzajamnu pomoć. Ne slažu se o vlasništvu, sredstvima promjene ni o izgledu budućeg društva.' },
        { p: '**Filozofski anarhizam** tvrdi da države nemaju legitimnost koja bi stvarala opću dužnost pokoravanja. Iz toga ne mora slijediti da državu treba odmah rušiti: čovjek može poštovati neki zakon jer je sam njegov sadržaj moralan. Robert Paul Wolff tvrdio je da se moralna autonomija, odlučivanje po vlastitoj prosudbi, ne može pomiriti s priznanjem tuđeg prava da zapovijeda.' },
        { p: 'Glavni su prigovori da bez države nema pouzdane zaštite slabijih, rješavanja sporova ni velikih zajedničkih pothvata. Anarhist može odgovoriti da državu pritom uspoređujemo s idealom, a ne s njezinim stvarnim nasiljem, te da suradnja postoji i bez prisile. Spor se zato vodi i o ljudskoj naravi i o dokazima što ljudi mogu sami organizirati.' },
        { kljuc: ['Teret opravdanja', 'Anarhizam okreće uobičajeno pitanje: ne mora onaj tko sumnja u vlast dokazati da je ona suvišna, nego vlast mora pokazati po kojem pravu prisiljava.'] },
        { savjet: ['Usporedi tri odgovora', 'Machiavelli ponajprije pita kako se vlast održava, Arendt odakle nastaje moć zajedničkog djelovanja, a anarhist je li prisilna vlast uopće opravdana. To nisu odgovori na posve isto pitanje, pa ih uspoređuj oprezno.'] },
        { primjer: {
          id: 'pr-anarhizam', pokriva: [AN, LL, SUS],
          q: 'Zamišljeni stanar Borna kaže: „Vozim polako pokraj škole jer ne želim ugroziti djecu, a ne zato što država ima pravo zapovijedati mi.” Je li to u skladu s filozofskim anarhizmom?',
          koraci: ['Razdvoji razlog za postupak od priznanja autoriteta.', 'Borna ima moralni razlog koji bi vrijedio i bez propisa.', 'Uoči da osporavanje opće dužnosti poslušnosti ne znači da je sve dopušteno.'],
          odgovor: 'Jest: Borna poštuje ono što zakon traži zbog sadržaja, a ne zbog prava države da zapovijeda. Kritičar može prigovoriti da zajedničko pravilo treba i ondje gdje se ljudi ne slažu o tome što je sigurno.',
        } },
        { provjera: { q: 'Što filozofski anarhist nije nužno obvezan tvrditi?', o: ['da država nema opće pravo zahtijevati poslušnost', 'da se svaka država mora odmah nasilno srušiti', 'da zakon sam po sebi ne stvara moralnu dužnost', 'da prisilna vlast treba uvjerljivo opravdanje'], t: 1, exp: 'Osporavanje legitimnosti ne povlači za sobom određenu strategiju, a osobito ne nasilje.' } },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-pojmovi', vrsta: 'razvrstaj', naslov: 'Koje je pitanje u igri?', pokriva: [MV, LL, VP],
      q: 'Svaki zamišljeni slučaj pridruži pojmu koji je u njemu u prvom planu.',
      skupine: ['moć bez službene vlasti', 'legalnost', 'legitimnost', 'vladavina prava'],
      stavke: [
        ['Učenica bez ikakve funkcije svojim prijedlozima redovito povede cijeli razred.', 0, 'Utječe na postupke drugih, a nema ustanovljen položaj s pravom zapovijedanja.'],
        ['Ured provjerava je li rješenje doneseno u propisanom roku i postupku.', 1, 'Ispituje se samo usklađenost s važećim propisima.'],
        ['Građani raspravljaju ima li vijeće pravo odlučivati o njima kad ih nitko nije pitao.', 2, 'Pitanje se odnosi na opravdanost i temelj vlasti, a ne na slovo propisa.'],
        ['Sud presudi protiv predsjednika vlade, a on presudu mora izvršiti.', 3, 'Nositelj vlasti podređen je zakonu i neovisnom sudu.'],
      ],
    },
    {
      id: 'v-poretci', vrsta: 'razvrstaj', naslov: 'Prepoznaj poredak', pokriva: [DEM, SUS],
      q: 'Svaki zamišljeni opis pridruži poretku kojemu najbolje odgovara u suvremenom značenju naziva.',
      skupine: ['demokracija', 'autoritarizam', 'totalitarizam'],
      stavke: [
        ['Vlast je poražena na izborima i mirno predaje dužnosti protivnicima.', 0, 'Mirna smjena na slobodnim izborima temeljno je obilježje demokracije.'],
        ['Oporba postoji samo na papiru, ali vlast uglavnom ne dira privatni život ljudi.', 1, 'Konkurencija je ograničena, no nema nastojanja da se oblikuje cijeli život.'],
        ['Jedina ideologija propisuje što se smije misliti, a teror dopire i u obitelj.', 2, 'Potpun nadzor uz ideologiju i teror obilježava totalitarni poredak.'],
        ['Skupština izglasa zakon, a ustavni ga sud ukine jer krši prava manjine.', 0, 'U ustavnoj demokraciji volja većine ograničena je temeljnim pravima.'],
      ],
    },
    {
      id: 'v-mislioci', vrsta: 'razvrstaj', naslov: 'Čije je stajalište?', pokriva: [MAC, ARE, AN, SUS],
      q: 'Svaku parafraziranu misao pridruži autoru ili stajalištu.',
      skupine: ['Machiavelli', 'Arendt', 'anarhizam'],
      stavke: [
        ['Ako vladar mora birati, sigurnije mu je da ga se boje nego da ga vole.', 0, 'To je poznata Machiavellijeva prosudba iz Vladara.'],
        ['Moć postoji dok ljudi djeluju zajedno i nestaje kad se raziđu.', 1, 'Arendt moć shvaća kao sposobnost zajedničkog djelovanja.'],
        ['Država nema pravo prisilom upravljati ljudima; suradnja može biti dobrovoljna.', 2, 'Osporavanje prisilne državne vlasti jezgra je anarhizma.'],
        ['Sposobnost predviđanja pomaže vladaru da se odupre hirovima sreće.', 0, 'Opisan je odnos virtù i fortune.'],
      ],
    },
    {
      id: 'v-argument', vrsta: 'poredaj', naslov: 'Od slučaja do suda o legitimnosti', pokriva: [LL, VP, MV],
      q: 'Poredaj korake kojima ocjenjuješ spornu odluku neke vlasti, od opisa prema zaključku.',
      niz: ['Opiši tko je donio odluku i koga ona obvezuje.', 'Provjeri je li donesena u skladu s važećim propisima.', 'Izaberi i obrazloži mjerilo opravdanosti koje nadilazi sam propis.', 'Razmotri najjači prigovor svojoj ocjeni.', 'Zaključi o legalnosti i legitimnosti kao o dvama odvojenim sudovima.'],
      exp: 'Najprije treba utvrditi činjenice i zakonitost, zatim obrazložiti mjerilo opravdanosti, iskušati ga prigovorom i tek tada zaključiti.',
    },
    {
      id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Analiziraj zamišljeni govor', pokriva: [ARE, MAC, MV, SUS],
      q: 'Zamišljeni tekst: „Imam vojsku i ključeve skladišta, dakle imam svu moć u gradu. Neka me ne vole; dovoljno je da me se boje.” Izdvoji tvrdnje i vrednuj ih s gledišta Arendt, a zatim usporedi s Machiavellijem.',
      kriteriji: ['Primjenom Arendtina razlikovanja objašnjava da oružje daje sredstva nasilja, a moć ovisi o potpori i zajedničkom djelovanju.', 'Uočava da Machiavelli dopušta strah, ali traži da vladar izbjegne mržnju, pa govornikov stav ocjenjuje kao nepotpun.'],
      ogledni: 'Govornik tvrdi da sredstva prisile daju svu moć i da je strah dovoljan. Arendt bi odgovorila da zapravo govori o nasilju: ono može iznuditi poslušnost, ali ne stvara potporu. Machiavelli bi prihvatio da strah može biti koristan, no upozorio bi da strah koji prijeđe u mržnju ugrožava vladara.',
    },
    {
      id: 'v-anarhizam', vrsta: 'otvoreni', naslov: 'Može li se bez države?', pokriva: [AN, LL, DEM],
      q: 'Anarhist tvrdi da ni demokratski izabrana vlast nema pravo obvezati onoga tko na nju nije pristao. Rekonstruiraj razlog, iznesi jedan prigovor i zauzmi stav.',
      kriteriji: ['Točno rekonstruira razlog: većinski izbor ne zamjenjuje vlastiti pristanak ni autonomiju pojedinca.', 'Iznosi prigovor iz potrebe za zajedničkim pravilima ili zaštitom slabijih i obrazlaže vlastiti stav.'],
      ogledni: 'Anarhist smatra da broj glasova ne daje jednima pravo da zapovijedaju drugome koji se nije obvezao. Prigovor je da bez zajedničkih pravila jači lako ugrožavaju slabije. Smatram da demokratska vlast može biti opravdana ako štiti prava i ostavlja put za promjenu odluka, ali to opravdanje ne vrijedi za svaku njezinu odluku.',
    },
    {
      id: 'v-poredak', vrsta: 'otvoreni', naslov: 'Većina i zakon', pokriva: [DEM, VP, LL, SUS],
      q: 'Zamišljena općina referendumom odluči da se jednoj obitelji bez suđenja oduzme kuća. Je li odluka opravdana time što ju je podržala velika većina? Upotrijebi pojmove demokracije, vladavine prava i legitimnosti.',
      kriteriji: ['Razlikuje volju većine od demokracije ograničene pravima i postupkom pred sudom.', 'Zaključuje o legitimnosti uz obrazloženo mjerilo, odvojeno od pitanja je li glasovanje provedeno po pravilima.'],
      ogledni: 'Većinska potpora nije dovoljna. Vladavina prava traži opći propis i mogućnost obrane pred neovisnim sudom, a ustavna demokracija štiti pojedinca i od većine. Čak i ako je glasovanje uredno provedeno, odluka nije legitimna jer obitelj kažnjava samovoljno.',
    },
    {
      id: 'v-usporedba', vrsta: 'otvoreni', naslov: 'Tri pogleda na politiku', pokriva: [SUS, MAC, ARE, AN, MV],
      q: 'Usporedi kako Machiavelli, Arendt i anarhizam pristupaju pitanju vlasti. Za svaki navedi temeljno pitanje ili tezu, a zatim jednu razliku među dvama po svojem izboru potanje obrazloži.',
      kriteriji: ['Točno određuje sva tri pristupa: očuvanje vlasti, moć kao zajedničko djelovanje i osporavanje prisilne vlasti.', 'Obrazlaže jednu razliku razlogom, a ne samo nabraja suprotne tvrdnje.'],
      ogledni: 'Machiavelli pita kako vladar ili republika mogu održati državu. Arendt smatra da moć nastaje zajedničkim djelovanjem, a anarhizam osporava pravo države na prisilu. Arendt i Machiavelli razlikuju se po tome što ona strah i nasilje ne smatra izvorom moći, dok on strah vidi kao moguće sredstvo vladarove sigurnosti.',
    },
  ],

  kviz: [
    { q: 'Koji opis najbolje odgovara pojmu legitimnosti?', o: ['opravdanost vlasti zbog koje ona s pravom traži priznanje', 'puka sposobnost da se protivnika prisili na poslušnost', 'broj propisa koje je neka vlast uspjela donijeti i objaviti', 'usklađenost svakog postupka s trenutačno važećim zakonom'], t: 0, pokriva: [LL], exp: 'Legitimnost se tiče opravdanosti, a usklađenost sa zakonom naziva se legalnost.' },
    { q: 'Kada je riječ o moći, a ne nužno o vlasti?', o: ['kad sud po zakonu donese presudu', 'kad utjecajan prijatelj bez funkcije usmjeri skupinu', 'kad nadležno ministarstvo službeno propiše rok za prijavu', 'kad skupština izglasa državni proračun'], t: 1, pokriva: [MV], exp: 'Prijatelj utječe na druge, ali nema ustanovljen položaj s pravom da ih obveže.' },
    { q: 'Koji od navedenih uvjeta pripada vladavini prava?', o: ['zakoni koji se za svaki slučaj određuju naknadno', 'sudci koji slijede želje onoga tko je na vlasti', 'javni propisi koji jednako obvezuju i vlast', 'povlastica dužnosnika da sami biraju hoće li ih poštovati'], t: 2, pokriva: [VP], exp: 'Javnost, jednaka primjena i podređenost vlasti zakonu temeljni su zahtjevi.' },
    { q: 'Po čemu Aristotel razlikuje dobre poretke od izopačenih?', o: ['po tome upravljaju li vladari vojskom ili sudovima', 'po tome koliko dugo vladajuća obitelj drži vlast', 'po tome jesu li zakoni zapisani ili se prenose usmeno', 'po tome vlada li se za opće dobro ili za korist vladajućih'], t: 3, pokriva: [DEM], exp: 'Broj vladajućih određuje vrstu, a cilj vladanja pokazuje je li poredak dobar ili izopačen.' },
    { q: 'Što ustavna demokracija dodaje načelu odlučivanja većine?', o: ['granice koje štite prava pojedinaca i manjina', 'pravo većine da manjini ukine slobodu govora', 'trajni mandat onima koji su jednom pobijedili', 'obvezu da se o svakom pitanju održi referendum'], t: 0, pokriva: [DEM, VP], exp: 'Većina odlučuje, ali unutar granica koje postavljaju ustav i temeljna prava.' },
    { q: 'Što kod Machiavellija ponajprije znači virtù?', o: ['poniznost i spremnost da se oprosti neprijatelju', 'sposobnost i odlučnost da se ovlada prilikama', 'nasljedno pravo plemića da zauzmu prijestolje', 'sretan splet okolnosti koji vladaru ide naruku'], t: 1, pokriva: [MAC], exp: 'Virtù je politička sposobnost; sretan splet okolnosti pripada fortuni.' },
    { q: 'Što vladar prema Vladaru mora izbjeći čak i ako izaziva strah?', o: ['svako savjetovanje s ljudima od povjerenja', 'brigu o vojsci i obrani vlastite države', 'mržnju podanika, osobito zbog otimanja imovine', 'svaku prilagodbu promijenjenim okolnostima vremena'], t: 2, pokriva: [MAC, MV], exp: 'Strah može držati podanike, ali ih mržnja potiče da se okrenu protiv vladara.' },
    { q: 'Zamišljeni diktator ostane bez potpore, ali još ima nekoliko naoružanih ljudi. Kako bi to opisala Arendt?', o: ['Ima potpunu moć, jer oružje zamjenjuje svaku potporu.', 'Njegova je moć porasla jer više ne ovisi o drugima.', 'Nema ni nasilja ni moći jer je izgubio legitimnost.', 'Ostalo mu je nasilje, ali mu se moć gotovo raspala.'], t: 3, pokriva: [ARE, MV], exp: 'Moć počiva na zajedničkoj potpori, a nasilje se može još neko vrijeme održati oruđem i malim brojem ljudi.' },
    { q: 'Što Arendt ističe kao obilježje totalitarne vladavine?', o: ['ideologiju i teror koji razaraju zajednički prostor ljudi', 'slabu i neuređenu državu koja svoje građane prepušta samima sebi', 'smjenu vlasti na izborima uz povremene nemire', 'vladara koji traži samo porez, a ne dira uvjerenja'], t: 0, pokriva: [ARE, DEM], exp: 'Totalitarizam osamljuje ljude i zahvaća cijeli život, što ga razlikuje od obične tiranije.' },
    { q: 'Koja tvrdnja o anarhizmu nije pogrešno pojednostavnjenje?', o: ['Svaki anarhist smatra da je nasilje najbolje sredstvo promjene.', 'Mnogi anarhisti zagovaraju red utemeljen na dobrovoljnoj suradnji.', 'Anarhisti se slažu u svim pitanjima vlasništva i gospodarstva.', 'Anarhizam traži jaču državu kako bi ona nestala sama od sebe.'], t: 1, pokriva: [AN], exp: 'Odbacivanje prisilne vlasti ne znači odbacivanje svakog reda; struje se uvelike razlikuju.' },
    { q: 'Na čemu filozofski anarhist temelji svoju sumnju u državu?', o: ['na tezi da su svi ljudi po naravi nesposobni surađivati', 'na uvjerenju da je svaki zakon po sadržaju nemoralan', 'na tome da pravo države na zapovijedanje nije opravdano', 'na tvrdnji da moć može imati samo nasljedni vladar'], t: 2, pokriva: [AN, LL], exp: 'Pojedini zakon može zabranjivati doista loše postupke, a da država ipak nema opće pravo na poslušnost.' },
    { q: 'Koji par ispravno povezuje mislioca ili struju s pitanjem koje stavlja u središte?', o: ['Machiavelli: treba li prisilnu državnu vlast posve ukinuti', 'anarhizam: kako novi vladar može najduže zadržati vlast', 'Arendt: koji urođeni vladar ima pravo na trajnu poslušnost', 'Arendt: kako iz zajedničkog djelovanja ljudi nastaje moć'], t: 3, pokriva: [SUS, ARE, MAC, AN], exp: 'Arendt polazi od zajedničkog djelovanja; preostali parovi zamjenjuju ili iskrivljuju pitanja.' },
  ],

  sazetak: [
    ['moć i vlast', 'Moć je sposobnost utjecaja; vlast je ustanovljena moć koja polaže pravo na obvezujuće odluke.'],
    ['legalnost i legitimnost', 'Legalnost je sklad sa zakonom, legitimnost opravdanost vlasti ili odluke.'],
    ['vladavina prava', 'I vlast je podređena javnim propisima koji se jednako primjenjuju, uz neovisne sudove.'],
    ['politički poretci', 'Aristotel gleda broj vladajućih i cilj vladanja; danas razlikujemo demokraciju, autoritarizam i totalitarizam.'],
    ['Machiavelli', 'Proučava stvarno stjecanje i očuvanje vlasti; ključni su virtù, fortuna i izbjegavanje mržnje.'],
    ['Arendt', 'Moć nastaje zajedničkim djelovanjem; nasilje je sredstvo koje je može razoriti, ali ne i stvoriti.'],
    ['anarhizam', 'Osporava opravdanost prisilne državne vlasti i često zagovara dobrovoljnu suradnju.'],
  ],

  kartice: [
    ['moć', 'sposobnost utjecaja na postupke drugih'],
    ['vlast', 'ustanovljena moć s priznatim ili traženim pravom na odlučivanje'],
    ['legalnost', 'usklađenost sa zakonom i propisanim postupkom'],
    ['legitimnost', 'opravdanost zbog koje vlast zaslužuje priznanje'],
    ['vladavina prava', 'podređenost svih, i vlasti, zakonu'],
    ['neposredna demokracija', 'građani sami odlučuju o pitanjima'],
    ['predstavnička demokracija', 'građani biraju zastupnike koji odlučuju'],
    ['autoritarizam', 'vlast uskog kruga uz ograničenu političku konkurenciju'],
    ['totalitarizam', 'potpun nadzor života uz ideologiju i teror'],
    ['virtù', 'Machiavellijeva politička sposobnost i odlučnost'],
    ['fortuna', 'promjenjive okolnosti izvan potpunog nadzora'],
    ['moć prema Arendt', 'sposobnost ljudi da zajednički djeluju'],
    ['nasilje prema Arendt', 'prisila koja se služi oruđem i ne stvara moć'],
    ['filozofski anarhizam', 'države nemaju opće pravo na poslušnost'],
  ],

  ciljevi: [
    ['Razlikujem moć i vlast te to pokazujem na primjeru.', [MV]],
    ['Razlikujem legalnost od legitimnosti i obrazlažem svoj sud.', [LL]],
    ['Objašnjavam vladavinu prava i prepoznajem njezino kršenje.', [VP]],
    ['Uspoređujem demokraciju s drugim političkim poretcima.', [DEM]],
    ['Tumačim Machiavellijevo shvaćanje stjecanja i očuvanja vlasti.', [MAC]],
    ['Objašnjavam Arendtino razlikovanje moći i nasilja.', [ARE]],
    ['Tumačim anarhističku kritiku države i vrednujem je.', [AN]],
    ['Tumačim različite misaone sustave koji odgovaraju na pitanje o društvu primjerenome čovjeku.', [SUS]],
  ],
}

export default poglavlje
