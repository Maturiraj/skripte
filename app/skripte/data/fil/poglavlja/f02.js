// F02 · Bitak, biće i postajanje. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski.
const BITAK = '1/bitak'
const BICE = '1/bice'
const BIT = '1/bit-i-esencija'
const KRET = '1/kretanje-i-mirovanje'
const MOG = '1/mogucnost-i-zbiljnost'
const DIJ = '1/dijalektika'
const VRP = '1/vrijeme-i-prostor'
const PRED = '1/predsokratovci-o-postojanju'

const poglavlje = {
  broj: 2,
  oznaka: 'F02',
  naslov: 'Bitak, biće i postajanje',
  uvod: 'Sjeme postaje stablo, dijete odraste, a ti i dalje govoriš da je to „isto” biće. Što to znači da nešto jest i kako se može mijenjati, a ne prestati biti ono što jest? U ovom poglavlju učiš pojmove kojima filozofija, od predsokratovaca do Hegela, odgovara na ta pitanja.',
  trajanje: '100 min',

  dijagnostika: [
    { q: 'Što u filozofiji označava riječ „biće”?', o: ['samo ono što je živo i može osjećati', 'sve ono što na bilo koji način jest', 'samo ono što se može opaziti osjetilima', 'samo ono što je stvorio neki um'], t: 1, exp: 'U filozofskom je smislu biće sve što jest: kamen, čovjek, broj ili misao. Svakodnevno značenje „živi stvor” mnogo je uže.', lekcija: 'bitak' },
    { q: 'Koji je predsokratovac smatrao da je počelo svega voda?', o: ['Heraklit', 'Demokrit', 'Parmenid', 'Tales'], t: 3, exp: 'Prema Aristotelovu izvještaju Tales je počelom smatrao vodu. Heraklit ističe vatru, Demokrit atome i prazninu, a Parmenid jedno nepromjenjivo biće.', lekcija: 'predsokratovci' },
    { q: 'Neobrađeni komad mramora u odnosu na kip koji od njega može nastati jest:', o: ['kip u mogućnosti', 'kip u zbiljnosti', 'bit svakoga kipa', 'uzrok bez učinka'], t: 0, exp: 'Mramor još nije kip, ali to može postati. Kip je u njemu prisutan kao mogućnost.', lekcija: 'kretanje' },
    { q: 'Što je najbliže Heraklitovu shvaćanju svijeta?', o: ['Promjena je privid, a zbilja je nepokretna.', 'Sve je sastavljeno od nepromjenjivih brojeva.', 'Sve se mijenja, ali po određenom redu.', 'Promjene nastaju bez ikakva reda i mjere.'], t: 2, exp: 'Heraklit ističe stalnu mijenu i napetost suprotnosti, ali njima upravlja logos, red ili razumni zakon.', lekcija: 'predsokratovci' },
    { q: 'Kako se u razgovoru prepoznaje dijalektički postupak?', o: ['Jedan govornik niže tvrdnje, a drugi ih samo bilježi.', 'Tvrdnja se ispituje prigovorima i zatim poboljšava.', 'Pobjeđuje onaj koji govori glasnije i uvjerljivije.', 'Svako se mišljenje prihvaća kao jednako istinito.'], t: 1, exp: 'Dijalektika napreduje suočavanjem suprotnih stajališta: prigovor otkriva slabost tvrdnje i tjera na bolju formulaciju.', lekcija: 'dijalektika' },
  ],

  lekcije: [
    {
      id: 'bitak',
      naslov: 'Biće, bitak i bit',
      pokriva: [BITAK, BICE, BIT],
      blokovi: [
        { p: '**Biće** je sve ono što na bilo koji način jest: ovaj stol, tvoja prijateljica, broj sedam, sjećanje na ljeto. U svakodnevnom govoru „biće” obično znači živi stvor, no filozofski je pojam mnogo širi.' },
        { p: '**Bitak** je ono po čemu bića jesu, samo „biti”. Biće je ono što jest, a bitak je to da jest. Stol, pas i misao različita su bića, a za sva tri možemo reći da jesu. Grana filozofije koja pita o biću kao biću i o bitku zove se **ontologija**, a dio je metafizike.' },
        { kljuc: ['Biće i bitak', '**Biće** = ono što jest (imenuješ ga i možeš ga razlikovati od drugih). **Bitak** = „jest” toga bića. Bitak nije još jedna stvar pokraj ostalih. Upravo na toj razlici u 20. stoljeću inzistira Heidegger.'] },
        { p: '**Bit** ili **esencija** (lat. essentia) jest ono po čemu je nešto baš to što jest. „Bit” i „esencija” ovdje su dva naziva za isti pojam. Bit trokuta jest da je lik omeđen trima stranicama. Boja kojom je nacrtan ne pripada njegovoj biti: to je **nebitno** ili **akcidentalno** svojstvo, koje se može promijeniti, a trokut ostaje trokut.' },
        { p: 'Bit odgovara na pitanje **što** nešto jest, a **egzistencija** (opstojnost) na pitanje **postoji li** ono. Možeš točno objasniti što bi bio jednorog, a da jednorozi ne postoje. O odnosu biti i egzistencije kod čovjeka posebno raspravlja egzistencijalizam, o kojem učiš u petom poglavlju.' },
        { tablica: { zaglavlje: ['Pojam', 'Pitanje na koje odgovara', 'Primjer'], redci: [
          ['biće', 'Što to jest, o čemu govorimo?', 'ovaj hrast u dvorištu'],
          ['bitak', 'Što znači da uopće jest?', 'to da hrast, kamen i broj jesu'],
          ['bit (esencija)', 'Po čemu je to baš to?', 'ono što hrast čini hrastom'],
          ['egzistencija', 'Postoji li?', 'hrast doista stoji u dvorištu'],
        ] } },
        { primjer: {
          id: 'pr-bit', pokriva: [BIT, BICE, BITAK],
          q: 'Zamišljeni primjer: Lana kaže: „Moj bicikl više nije bicikl jer sam ga obojila u žuto i stavila novu košaru.” Ima li pravo?',
          koraci: ['Odredi biće o kojem je riječ: konkretan Lanin bicikl.', 'Odredi bit: vozilo na dva kotača koje vozač pokreće pedalama.', 'Provjeri dira li promjena u bit. Boja i košara su akcidentalna svojstva.', 'Uoči da bicikl i prije i poslije promjene jest, dakle njegov bitak nije doveden u pitanje.'],
          odgovor: 'Nema pravo. Promijenila su se nebitna svojstva, a bit je ostala ista. Da bicikl rastavi i pretopi, više ne bi bilo bića s tom biti.',
        } },
        { greske: ['„Biće i bitak su isto.” Biće je ono što jest, a bitak je ono po čemu ono jest.', '„Bit je najupadljivije svojstvo.” Upadljivo svojstvo može biti posve nebitno.'] },
        { provjera: { q: 'Koja tvrdnja govori o biti, a ne o egzistenciji?', o: ['U našem dvorištu doista raste jedan hrast.', 'Hrast ispred škole posađen je prošle godine.', 'Kvadrat je lik s četiri jednake stranice i četiri prava kuta.', 'Na ploči je upravo sada nacrtan jedan kvadrat.'], t: 2, exp: 'Tvrdnja kaže što kvadrat jest. Ostale govore o tome da nešto postoji ili o okolnostima pojedinog bića.' } },
      ],
    },
    {
      id: 'predsokratovci',
      naslov: 'Predsokratovci: od čega je sve i što uistinu jest',
      pokriva: [PRED, BITAK, KRET],
      blokovi: [
        { p: '**Predsokratovci** su grčki mislioci ponajprije 6. i 5. stoljeća pr. Kr. Umjesto mitskih priča traže razumno objašnjenje svijeta. Mnogi traže **arhe**, počelo: ono iz čega sve nastaje i što ostaje u podlozi promjena. Njihove spise znamo samo u odlomcima i po izvještajima kasnijih autora, pa su neka tumačenja sporna.' },
        { tablica: { zaglavlje: ['Mislilac', 'Što je temelj svega', 'Kako objašnjava promjenu'], redci: [
          ['Tales', 'voda', 'sve potječe od vode'],
          ['Anaksimandar', 'apeiron, ono neograničeno i neodređeno', 'iz njega se izlučuju suprotnosti i u njega se vraćaju'],
          ['Anaksimen', 'zrak', 'razrjeđivanjem i zgušnjavanjem'],
          ['Pitagorovci', 'broj i brojčani odnosi', 'svijet je uređen po mjeri i skladu'],
          ['Heraklit', 'vječno živa vatra; red mu daje logos', 'stalna mijena i jedinstvo suprotnosti'],
          ['Parmenid', 'jedno, nepromjenjivo biće', 'promjena pripada varljivu mnijenju'],
          ['Empedoklo', 'četiri korijena: zemlja, voda, zrak, vatra', 'Ljubav ih spaja, a Svađa razdvaja'],
          ['Anaksagora', 'bezbrojni sastojci; u svemu ima ponešto od svega', 'um (nous) pokreće miješanje i izlučivanje'],
          ['Leukip i Demokrit', 'atomi i praznina', 'atomi se gibaju, spajaju i razdvajaju'],
        ] } },
        { p: '**Heraklit** ističe da se sve mijenja. U poznatoj slici rijeke kroz koju gaziš teku uvijek nove vode, a rijeka je ipak ista: postojanost postoji upravo kroz mijenu. Uzrečica „sve teče” (panta rhei) sažetak je kasnije predaje, a ne njegov zabilježen izričaj.' },
        { p: '**Parmenid** polazi od razuma: ono što jest, jest, a ono što nije ne može se ni misliti ni izreći. Kad bi biće nastalo, moralo bi nastati iz nebića, a to je nemoguće. Zato zaključuje da biće ne nastaje i ne propada, da je jedno, cjelovito i nepokretno. Njegov učenik **Zenon** tu je poziciju branio paradoksima, na primjer da brzonogi Ahilej ne može dostići kornjaču jer najprije mora stići onamo gdje je ona već bila, i tako bez kraja.' },
        { p: 'Kasniji mislioci (Empedoklo, Anaksagora, atomisti) pokušavaju spojiti Parmenidov zahtjev s iskustvom: temeljni sastojci ne nastaju i ne propadaju, a promjena je njihovo **spajanje i razdvajanje**.' },
        { kljuc: ['Heraklit i Parmenid', 'Heraklit polazi od mijene i u njoj nalazi red. Parmenid polazi od toga da nebiće nije i niječe zbiljnost mijene. Prikaz u kojem su oni čista suprotnost korisno je pojednostavnjenje, ali i tumačenje o kojem se raspravlja.'] },
        { primjer: {
          id: 'pr-pred', pokriva: [PRED, KRET, BITAK],
          q: 'Kako bi Parmenid, Heraklit i Demokrit objasnili da se kocka leda otopila?',
          koraci: ['Parmenid: ono što uistinu jest ne može prestati biti; dojam nastanka i nestanka pripada osjetilnom mnijenju.', 'Heraklit: mijena je stalna i slijedi red; suprotnosti, poput hladnoga i toploga, prelaze jedna u drugu.', 'Demokrit (današnjim primjerom): atomi ostaju isti, a mijenja se njihov raspored i gibanje u praznini.'],
          odgovor: 'Za Parmenida promjena nije istinski bitak, za Heraklita je temeljna značajka svijeta, a za Demokrita je preraspodjela nepromjenjivih atoma.',
        } },
        { savjet: ['Kako uspoređivati', 'Za svakog mislioca odgovori na dva pitanja: **što uistinu jest** i **kako je moguća promjena**. Samo popis počela još nije usporedba.'] },
        { provjera: { q: 'Zašto Parmenid odbacuje mogućnost da biće nastane?', o: ['Moralo bi nastati iz nebića, koje nije.', 'Moralo bi nastati iz zraka, koji se zgušnjava.', 'Nastanak bi zahtijevao atome i prazninu.', 'Nastanak bi prekinuo vječni rat suprotnosti.'], t: 0, exp: 'Ono što nije ne može biti izvor ničega. Zato biće nema ni nastanka ni propadanja.' } },
      ],
    },
    {
      id: 'kretanje',
      naslov: 'Kretanje, mirovanje, mogućnost i zbiljnost',
      pokriva: [KRET, MOG, BICE],
      blokovi: [
        { p: 'U filozofiji **kretanje** nije samo premještanje s mjesta na mjesto. Aristotel tim pojmom u širem smislu obuhvaća svaku promjenu: promjenu mjesta, kakvoće (list požuti) i veličine (dijete naraste). Uz to razlikuje i **nastajanje i propadanje** samoga bića. **Mirovanje** je izostanak kretanja u onome što bi se moglo kretati.' },
        { p: 'Parmenidov je problem: kako nešto može postati ono što nije? Aristotel odgovara da „nije” ima više značenja. Sjeme još nije stablo, ali nije ni puko ništa: ono je stablo **u mogućnosti** (grč. dynamis, lat. potentia). Izraslo stablo jest stablo **u zbiljnosti** (grč. energeia ili entelecheia, lat. actus).' },
        { kljuc: ['Promjena', 'Promjena je **prijelaz iz mogućnosti u zbiljnost**. Zato ne nastaje ni iz čega: nastaje iz bića koje to već može postati.'] },
        { p: 'Mogućnost nije isto što i puka zamislivost. Iz žira može izrasti hrast, a ne bukva. Ono što nešto može postati ovisi o tome kakvo jest. Pritom mogućnost ne mora biti ostvarena: žir koji pojede vjeverica nikad ne postane hrast. Aristotel smatra da zbiljnost ima prednost, jer mogućnost razumijemo tek prema onome za što je mogućnost.' },
        { primjer: {
          id: 'pr-mog', pokriva: [MOG, KRET, BICE],
          q: 'Zamišljeni primjer: Ivan ne zna svirati gitaru, vježba godinu dana i sada svira. Opiši to pojmovima mogućnosti i zbiljnosti.',
          koraci: ['Biće koje se mijenja je Ivan; on ostaje isti čovjek tijekom promjene.', 'Na početku je svirač u mogućnosti: ne svira, ali može naučiti.', 'Vježbanje je kretanje, prijelaz iz mogućnosti prema zbiljnosti.', 'Na kraju je svirač u zbiljnosti, i onda kad trenutno miruje i ne svira.'],
          odgovor: 'Ivanova mogućnost sviranja ostvarila se učenjem. Stečena sposobnost jedna je razina ostvarenosti, a samo sviranje njezino je djelovanje.',
        } },
        { greske: ['„Kretanje je uvijek promjena mjesta.” Kod Aristotela to je i promjena kakvoće ili veličine.', '„Sve što je moguće kad-tad se ostvari.” Mogućnost može ostati neostvarena.'] },
        { provjera: { q: 'Koji primjer pokazuje promjenu kakvoće, a ne mjesta?', o: ['Autobus stiže iz Splita u Zadar.', 'Zelena rajčica na grani pocrveni.', 'Lopta se otkotrlja do vrata.', 'Učenik prijeđe u drugu klupu.'], t: 1, exp: 'Rajčica ostaje na istome mjestu, ali mijenja svojstvo, boju. Ostala tri primjera su promjene mjesta.' } },
      ],
    },
    {
      id: 'dijalektika',
      naslov: 'Dijalektika: mišljenje kroz suprotnosti',
      pokriva: [DIJ, KRET],
      blokovi: [
        { p: 'Riječ **dijalektika** dolazi od grčkoga izraza povezanoga s razgovaranjem. Ima više značenja, pa uvijek pogledaj kod kojega se autora pojavljuje.' },
        { tablica: { zaglavlje: ['Gdje', 'Što je dijalektika'], redci: [
          ['Sokratov razgovor u Platonovim dijalozima', 'pitanjima ispitati tvrdnju i otkriti proturječje u sugovornikovim stavovima'],
          ['Platon', 'put uma od pretpostavki prema spoznaji ideja i njihovih odnosa'],
          ['Aristotel', 'raspravljanje koje polazi od uvaženih, općeprihvaćenih mnijenja'],
          ['Hegel', 'razvoj mišljenja i zbilje kroz proturječja'],
          ['Marx', 'dijalektika primijenjena na materijalne, društvene odnose i povijest'],
        ] } },
        { p: 'Za **Hegela** proturječje nije samo pogreška koju treba izbrisati, nego pokretač razvoja. Jedan pojam, domišljen do kraja, pokazuje svoju jednostranost i prelazi u suprotnost. Viša cjelina ih zatim **ukida** (njem. aufheben) u trostrukom smislu: dokida njihovu jednostranost, čuva ono vrijedno i uzdiže ga na višu razinu. Na početku njegove logike čisti bitak, posve neodređen, pokazuje se istim što i ništa, a njihovo je jedinstvo **postajanje**.' },
        { savjet: ['Teza, antiteza, sinteza', 'Ta trijada dobro pomaže pamćenju, ali je naknadno uvriježena shema. Hegel je ne koristi kao svoju formulu i ne primjenjuje je mehanički.'] },
        { p: 'Misao o jedinstvu suprotnosti ima preteču u Heraklita: put gore i put dolje jedan je te isti put. No Heraklitova mijena i Hegelov sustavni razvoj pojmova nisu ista teorija.' },
        { primjer: {
          id: 'pr-dij', pokriva: [DIJ],
          q: 'Zamišljeni razgovor. Mia: „Sloboda je činiti što god želim.” Noa: „Tada tvoja sloboda može uništiti moju.” Mia: „Onda je sloboda činiti što želim tako da i drugi to mogu.” Kako se ovdje vidi dijalektika?',
          koraci: ['Prepoznaj polaznu tvrdnju i pojam koji ispituje: slobodu.', 'Uoči prigovor koji otkriva njezinu jednostranost.', 'Uoči da nova tvrdnja čuva želju pojedinca, ali uključuje i druge.', 'Provjeri otvara li nova tvrdnja nova pitanja, na primjer jesu li sve želje uistinu moje.'],
          odgovor: 'Tvrdnja se kroz prigovor ne odbacuje u cijelosti, nego preoblikuje u bogatiju. Ispitivanje se može nastaviti.',
        } },
        { provjera: { q: 'Što kod Hegela znači da se suprotnosti „ukidaju”?', o: ['Obje se posve brišu i ništa od njih ne ostaje.', 'Jedna pobjeđuje, a druga se proglašava lažnom.', 'Obje ostaju odvojene i jednako vrijede zauvijek.', 'Nadilaze se, a ono vrijedno u njima ostaje sačuvano.'], t: 3, exp: 'Ukidanje istodobno znači dokidanje, čuvanje i uzdizanje na višu razinu.' } },
      ],
    },
    {
      id: 'vrijeme',
      naslov: 'Vrijeme i prostor',
      pokriva: [VRP, KRET],
      blokovi: [
        { p: 'Sve što se kreće, kreće se negdje i nekada. No jesu li **prostor** i **vrijeme** samostalne zbilje, odnosi među stvarima ili način na koji ih mi opažamo?' },
        { tablica: { zaglavlje: ['Autor', 'Shvaćanje'], redci: [
          ['Aristotel', 'vrijeme je broj (mjera) kretanja s obzirom na prije i poslije; praznoga prostora nema'],
          ['Augustin', 'prošlost više nije, budućnost još nije; vrijeme mjerimo u duši, kao pamćenje, pažnju i očekivanje'],
          ['Newton', 'apsolutni prostor i apsolutno vrijeme postoje neovisno o stvarima'],
          ['Leibniz', 'prostor je red usporednoga postojanja, a vrijeme red slijeda; to su odnosi'],
          ['Kant', 'prostor i vrijeme su čisti oblici našega zora, uvjeti pod kojima nam se predmeti pojavljuju'],
        ] } },
        { p: 'Ove se pozicije razlikuju po odgovoru na misaono pitanje: **što bi ostalo kad bismo uklonili sve stvari?** Za Newtona ostaju prazan prostor i tijek vremena. Za Leibniza nema više ničega među čime bi postojali prostorni i vremenski odnosi. Kant ne tvrdi da su prostor i vrijeme puka izmišljotina: vrijede za sve što možemo iskusiti, ali ih ne možemo pripisati stvarima po sebi.' },
        { primjer: {
          id: 'pr-vrijeme', pokriva: [VRP, KRET],
          q: 'Zamisli svemir u kojem se ništa nikad ne mijenja. Teče li u njemu vrijeme? Odgovori iz Aristotelove i Newtonove perspektive.',
          koraci: ['Aristotel vrijeme veže uz kretanje: ono je mjera promjene po prije i poslije.', 'Bez ikakve promjene nema što brojiti ni razlikovati kao ranije i kasnije.', 'Newtonovo apsolutno vrijeme teče ravnomjerno, bez odnosa prema ičemu izvanjskom.'],
          odgovor: 'Prema aristotelovskom shvaćanju u posve nepromjenjivu svemiru ne bi bilo vremena, a prema Newtonovu vrijeme bi i dalje teklo.',
        } },
        { greske: ['„Vrijeme je isto što i sat.” Sat je sprava za mjerenje, a filozofsko je pitanje što se njime mjeri.', '„Kant tvrdi da prostor ne postoji.” On tvrdi da je prostor oblik našega opažanja i da vrijedi za sve pojave.'] },
        { provjera: { q: 'Tko prostor i vrijeme shvaća kao odnose među stvarima i događajima?', o: ['Newton', 'Kant', 'Leibniz', 'Parmenid'], t: 2, exp: 'Leibniz odbacuje apsolutni prostor i vrijeme: prostor je red supostojanja, a vrijeme red slijeda.' } },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-pojmovi', vrsta: 'razvrstaj', naslov: 'Biće, bitak ili bit?', pokriva: [BICE, BITAK, BIT],
      q: 'Svaki izraz svrstaj uz pojam koji najbolje pogađa.',
      skupine: ['biće', 'bitak', 'bit'],
      stavke: [
        ['mačka koja spava na prozoru', 0, 'To je pojedinačno nešto što jest.'],
        ['ono po čemu sve što jest uopće jest', 1, 'Riječ je o samome „biti”, a ne o nekoj stvari.'],
        ['ono po čemu je krug baš krug', 2, 'Govori o tome što krug čini krugom.'],
        ['broj sedam', 0, 'I ono što nije tjelesno može se smatrati bićem.'],
        ['bez čega sat više ne bi bio sat: da pokazuje vrijeme', 2, 'Izdvaja nužno svojstvo te vrste stvari.'],
        ['to „jest” koje dijele kamen, čovjek i misao', 1, 'Zajedničko im je da jesu, koliko god bili različiti.'],
      ],
    },
    {
      id: 'v-pred', vrsta: 'razvrstaj', naslov: 'Tko bi to rekao?', pokriva: [PRED, KRET],
      q: 'Parafrazirane tvrdnje pridruži misliocu.',
      skupine: ['Heraklit', 'Parmenid', 'Demokrit', 'Empedoklo'],
      stavke: [
        ['Sklad nastaje iz napetosti suprotnosti, a sve se mijenja po logosu.', 0, 'Mijena, suprotnosti i logos obilježja su Heraklitove misli.'],
        ['Ono što jest ne nastaje, ne propada i ne kreće se.', 1, 'Nepromjenjivost bića Parmenidova je teza.'],
        ['Postoje samo nedjeljiva tjelešca i praznina u kojoj se gibaju.', 2, 'Atomi i praznina temelj su atomizma.'],
        ['Četiri korijena miješaju se i razdvajaju pod utjecajem Ljubavi i Svađe.', 3, 'Četiri korijena i dvije sile uči Empedoklo.'],
      ],
    },
    {
      id: 'v-put', vrsta: 'poredaj', naslov: 'Od mogućnosti do zbiljnosti', pokriva: [MOG, KRET, BICE],
      q: 'Poredaj stanja i promjene od najranijega do najkasnijega.',
      niz: ['glina u zemlji koja može postati posuda', 'lončar počinje oblikovati glinu', 'oblikovana, ali još mekana posuda', 'pečena posuda spremna za upotrebu', 'posuda u kojoj se doista čuva voda'],
      exp: 'Glina je posuda u mogućnosti, oblikovanje i pečenje su kretanje, a gotova posuda je zbiljnost. Čuvanje vode ostvaruje ono za što posuda služi.',
    },
    {
      id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Analiziraj zamišljeni tekst', pokriva: [BIT, KRET, MOG, BICE, BITAK],
      q: 'Zamišljeni tekst: „Na tavanu stoji djedov drveni čamac. Daske su mu izblijedjele i godinama ga nitko nije pomaknuo. Unuka kaže da to više nije čamac, nego samo drvo, jer ne plovi. Djed odgovara da čamac jest i dok miruje.” Objasni spor pojmovima biti, mogućnosti i zbiljnosti te zauzmi stav.',
      kriteriji: ['Određuje bit čamca i povezuje je s unukinim ili djedovim stajalištem.', 'Razlikuje mogućnost plovidbe od zbiljske plovidbe i objašnjava da mirovanje ne uklanja mogućnost.', 'Zauzima stav i obrazlaže ga, uz uvjet pod kojim bi se odgovor promijenio.'],
      ogledni: 'Ako je bit čamca da je napravljen za plovidbu i da može ploviti, onda mirovanje ne mijenja njegovu bit. Na tavanu on zbiljski jest čamac, a plovi samo u mogućnosti. Unuka izjednačuje bit s trenutnom djelatnošću. Kad bi daske istrunule toliko da više ne može ploviti, imalo bi smisla reći da je to još samo drvo koje je nekoć bilo čamac.',
    },
    {
      id: 'v-usporedba', vrsta: 'otvoreni', naslov: 'Mijenja li se išta uistinu?', pokriva: [PRED, KRET, MOG, BITAK],
      q: 'Usporedi Parmenidov i Aristotelov odgovor na pitanje je li promjena moguća. Kojim ti se čini uvjerljivijim i zašto?',
      kriteriji: ['Točno izlaže Parmenidov argument o bitku i nebiću.', 'Objašnjava kako Aristotel razlikovanjem mogućnosti i zbiljnosti omogućuje promjenu.', 'Obrazlaže vlastiti sud i razmatra barem jedan prigovor.'],
      ogledni: 'Parmenid tvrdi da bi promjena tražila nastanak iz nebića, što je nemoguće, pa biće ostaje nepromjenjivo. Aristotel uvodi treći slučaj: biće u mogućnosti nije još ono što će postati, ali nije ništa. Uvjerljiviji mi je Aristotel jer objašnjava iskustvo rasta i učenja. Parmenidovac bi mogao prigovoriti da je „mogućnost” samo drugo ime za nebiće; odgovor je da mogućnost uvijek pripada nečemu što zbiljski jest.',
    },
    {
      id: 'v-dij', vrsta: 'otvoreni', naslov: 'Sastavi dijalektički korak', pokriva: [DIJ],
      q: 'Polazna tvrdnja glasi: „Pravedno je svima dati potpuno jednako.” Uputi joj prigovor i oblikuj bolju tvrdnju koja čuva ono vrijedno u prvoj.',
      kriteriji: ['Navodi prigovor koji pokazuje jednostranost polazne tvrdnje.', 'Oblikuje novu tvrdnju koja uvažava prigovor i čuva vrijedan dio polazne te to objašnjava.'],
      ogledni: 'Prigovor: ako učenik u kolicima i njegovi prijatelji dobiju jednako, na primjer samo stube, on ne može ući. Bolja tvrdnja: svi zaslužuju jednako uvažavanje, a ono katkad traži različita sredstva. Čuva se jednakost, a uklanja mehaničko izjednačavanje.',
    },
    {
      id: 'v-vrijeme', vrsta: 'razvrstaj', naslov: 'Vrijeme i prostor: čija je teza?', pokriva: [VRP],
      q: 'Svaku tezu pridruži autoru.',
      skupine: ['Aristotel', 'Augustin', 'Newton', 'Leibniz', 'Kant'],
      stavke: [
        ['Vrijeme je mjera kretanja prema prije i poslije.', 0, 'Vrijeme se ovdje veže uz brojivu promjenu.'],
        ['Prošlo, sadašnje i buduće prisutni su u duši kao pamćenje, gledanje i očekivanje.', 1, 'Augustin istražuje vrijeme kroz doživljaj duše.'],
        ['Prostor ostaje isti i nepomičan neovisno o tijelima u njemu.', 2, 'To je shvaćanje apsolutnoga prostora.'],
        ['Prostor nije ništa drugo nego red stvari koje postoje istodobno.', 3, 'Prostor je shvaćen kao odnos među stvarima.'],
        ['Prostor i vrijeme oblici su pod kojima nam se predmeti uopće mogu pojaviti.', 4, 'Riječ je o oblicima zora, dakle o uvjetima iskustva.'],
      ],
    },
  ],

  kviz: [
    { q: 'Koji par ispravno razlikuje biće i bitak?', o: ['Biće je ono što jest, a bitak to po čemu jest.', 'Biće je ono što je živo, a bitak ono neživo.', 'Biće je pojam u glavi, a bitak stvar izvan nje.', 'Biće je ono prošlo, a bitak ono što traje sada.'], t: 0, pokriva: [BICE, BITAK], exp: 'Biće je svako „nešto” što jest, a bitak je samo njegovo „jest”.' },
    { q: 'Koje je svojstvo za čovjeka najjasnije akcidentalno?', o: ['da je živo biće', 'da ima tijelo', 'da je danas u crvenoj majici', 'da je po naravi sposoban misliti'], t: 2, pokriva: [BIT], exp: 'Majicu možeš presvući i ostati isti čovjek. Takvo svojstvo ne pripada biti.' },
    { q: 'Netko točno opiše zmaja, a zatim doda da zmajevi ne postoje. Što je time pokazao?', o: ['Da se o onome čega nema ne može ništa reći.', 'Da pitanje što nešto jest nije isto što i postoji li.', 'Da svaki opisani pojam nužno negdje postoji.', 'Da bit nekog bića ovisi o njegovoj boji i veličini.'], t: 1, pokriva: [BIT, BICE], exp: 'Opis se tiče biti (esencije), a tvrdnja o nepostojanju egzistencije.' },
    { q: 'Što je Anaksimandar smatrao počelom?', o: ['vodu, iz koje sve potječe', 'zrak, koji se zgušnjava', 'atome koji se gibaju', 'apeiron, ono neograničeno'], t: 3, pokriva: [PRED], exp: 'Apeiron nije nijedna određena tvar, nego ono neograničeno iz kojega nastaju suprotnosti.' },
    { q: 'Kako Anaksimen objašnjava da od zraka nastaju različite stvari?', o: ['Ljubavlju i Svađom među korijenima.', 'Razrjeđivanjem i zgušnjavanjem zraka.', 'Gibanjem atoma kroz prazan prostor.', 'Djelovanjem uma na sve sastojke.'], t: 1, pokriva: [PRED, KRET], exp: 'Jedna tvar poprima različite oblike prema tome koliko je rijetka ili gusta.' },
    { q: 'Što Zenonovi paradoksi o kretanju ponajprije nastoje pokazati?', o: ['Da brži trkač uvijek mora pobijediti sporijega.', 'Da se vrijeme može mjeriti samo pomoću sata.', 'Da pretpostavka o kretanju vodi u teškoće.', 'Da se svijet sastoji od četiriju korijena.'], t: 2, pokriva: [PRED, KRET, VRP], exp: 'Zenon brani Parmenida pokazujući da pretpostavka o mnoštvu i kretanju dovodi do neprihvatljivih posljedica.' },
    { q: 'Koja tvrdnja o mirovanju i mogućnosti vrijedi?', o: ['Pjevačica koja šuti i dalje može pjevati.', 'Pjevačica koja šuti više nije pjevačica.', 'Mogućnost postoji samo dok traje radnja.', 'Mirovanje znači gubitak svake mogućnosti.'], t: 0, pokriva: [MOG, KRET], exp: 'Stečena sposobnost ostaje i kad se trenutno ne očituje u djelovanju.' },
    { q: 'Što je kod Aristotela promjena?', o: ['nastanak nečega iz potpunoga ništa', 'privid koji nastaje u našim osjetilima', 'zamjena zbiljskoga bića praznim prostorom', 'prijelaz iz mogućnosti u zbiljnost'], t: 3, pokriva: [MOG, KRET], exp: 'Ono što se mijenja već jest nešto i može postati drukčije.' },
    { q: 'Koji je primjer odnosa mogućnosti i zbiljnosti ispravan?', o: ['Hrast je mogućnost, a žir iz kojeg je narastao zbiljnost.', 'Brašno je kruh u mogućnosti, a ispečen kruh u zbiljnosti.', 'Kamen je ptica u mogućnosti jer ga možemo baciti uvis.', 'Kip je mramor u mogućnosti, a blok mramora kip u zbiljnosti.'], t: 1, pokriva: [MOG], exp: 'Od brašna se uz odgovarajući postupak može dobiti kruh. Mogućnost ovisi o tome kakvo nešto jest.' },
    { q: 'Po čemu je Hegelova dijalektika prepoznatljiva?', o: ['Proturječje se smatra pukom pogreškom koju treba ukloniti.', 'Rasprava polazi samo od brojčanih odnosa među stvarima.', 'Proturječje pokreće razvoj prema bogatijoj cjelini.', 'Svaka tvrdnja ostaje nepromijenjena i nakon prigovora.'], t: 2, pokriva: [DIJ], exp: 'Suprotnosti se ukidaju: nadilaze se i ujedno čuvaju u višem jedinstvu.' },
    { q: 'U kojem se slučaju razgovor vodi dijalektički?', o: ['Prigovor se ispita pa se polazna tvrdnja preciznije oblikuje.', 'Svatko ponavlja svoje stajalište i ne sluša tuđe prigovore.', 'Spor se rješava glasanjem bez ikakva navođenja razloga.', 'Tvrdnja se prihvaća jer ju je izrekao ugledan stručnjak.'], t: 0, pokriva: [DIJ], exp: 'Bitno je da suprotno stajalište doista mijenja i razvija mišljenje.' },
    { q: 'Što bi Newton rekao o svemiru iz kojega su uklonjena sva tijela?', o: ['Prostora i vremena više ne bi bilo uopće.', 'Ostalo bi vrijeme, ali nikakav prostor.', 'Ostao bi samo red stvari koje supostoje.', 'Apsolutni prostor i vrijeme i dalje bi postojali.'], t: 3, pokriva: [VRP], exp: 'Za Newtona prostor i vrijeme ne ovise o tijelima. Leibniz bi to odbacio jer ih shvaća kao odnose.' },
  ],

  sazetak: [
    ['Biće', 'Sve ono što na bilo koji način jest.'],
    ['Bitak', 'Ono po čemu bića jesu; o njemu pita ontologija.'],
    ['Bit (esencija)', 'Ono po čemu je nešto baš to što jest; razlikuje se od nebitnih svojstava i od egzistencije.'],
    ['Predsokratovci', 'Traže počelo i pitaju što uistinu jest; razilaze se oko mnoštva i promjene.'],
    ['Heraklit i Parmenid', 'Prvi ističe mijenu uređenu logosom, drugi nepromjenjivost bića.'],
    ['Mogućnost i zbiljnost', 'Aristotel promjenu tumači kao prijelaz iz jednoga u drugo.'],
    ['Dijalektika', 'Mišljenje kroz suprotna stajališta; kod Hegela i zakonitost razvoja.'],
    ['Vrijeme i prostor', 'Mjera kretanja, iskustvo duše, apsolutne zbilje, odnosi ili oblici zora.'],
  ],

  kartice: [
    ['biće', 'sve što na bilo koji način jest'],
    ['bitak', 'ono po čemu bića jesu'],
    ['ontologija', 'filozofska disciplina o biću i bitku'],
    ['bit ili esencija', 'ono po čemu je nešto upravo to što jest'],
    ['egzistencija', 'opstojnost, činjenica da nešto postoji'],
    ['akcidentalno svojstvo', 'svojstvo koje se može promijeniti, a da biće ostane ono što jest'],
    ['arhe', 'počelo, temelj iz kojega sve potječe'],
    ['apeiron', 'Anaksimandrovo neograničeno i neodređeno počelo'],
    ['logos', 'kod Heraklita razumni red ili zakon mijene'],
    ['atom', 'kod Demokrita nedjeljivo i nepromjenjivo tjelešce'],
    ['kretanje', 'promjena mjesta, kakvoće ili veličine'],
    ['mogućnost', 'ono što biće može postati prema svojoj naravi'],
    ['zbiljnost', 'ostvarenost onoga što je bilo moguće'],
    ['ukidanje (aufheben)', 'Hegelov pojam za dokidanje, čuvanje i uzdizanje'],
  ],

  ciljevi: [
    ['Razlikujem biće, bitak i bit na vlastitim primjerima.', [BICE, BITAK, BIT]],
    ['Objašnjavam kako predsokratovci odgovaraju na pitanje što uistinu jest i uspoređujem njihove odgovore.', [PRED]],
    ['Tumačim kretanje i mirovanje pomoću mogućnosti i zbiljnosti.', [KRET, MOG]],
    ['Prepoznajem dijalektički postupak i razlikujem značenja dijalektike.', [DIJ]],
    ['Uspoređujem različita shvaćanja vremena i prostora.', [VRP]],
  ],
}

export default poglavlje
