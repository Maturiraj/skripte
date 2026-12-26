// F11 · Dobro i smisao djelovanja. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski; zamišljeni likovi i tekstovi tako su označeni.
const PR = '3.1.1'
const OD = '3.1.2'
const DF = '3.1.3'
const SV = '3/sloboda-i-volja-u-djelovanju'
const VR = '3/vrijednosti'
const DJ = '3/djelovanje'
const ME = '3/moral-i-etika'
const DO = '3/dobro'
const LN = '3/ljudska-narav'
const GR = '3/normativna-etika-metaetika-i-primijenjena-etika'

const poglavlje = {
  broj: 11,
  oznaka: 'F11',
  naslov: 'Dobro i smisao djelovanja',
  uvod: 'Svaki dan nešto činiš, biraš i procjenjuješ, a rijetko pitaš po čemu je neki postupak dobar. U ovom poglavlju izgrađuješ temeljni rječnik praktične filozofije: djelovanje, slobodu i volju, vrijednosti, dobro, moral, etiku i ljudsku narav. Ti će ti pojmovi trebati u svim sljedećim poglavljima o etici.',
  trajanje: '100 min',

  dijagnostika: [
    { q: 'Koji je od ovih primjera djelovanje u filozofskom smislu?', o: ['Zjenice ti se suze kad izađeš na jako sunce.', 'Namjerno ustaneš da starijoj osobi ustupiš mjesto.', 'Okliznuo si se na ledu i pritom srušio prolaznika.', 'Dok čvrsto spavaš, okreneš se na drugu stranu.'], t: 1, exp: 'Djelovanje je namjerno činjenje kojim se nešto želi postići. Refleks, nezgoda i pokret u snu nemaju tu namjeru.', lekcija: 'djelovanje' },
    { q: 'Kako se obično razlikuju moral i etika?', o: ['Moral je filozofsko promišljanje, a etika skup običaja.', 'Moral vrijedi za pojedinca, a etika samo za državu.', 'Moral je skup pravila i uvjerenja, a etika njihovo promišljanje.', 'Moral se bavi državnim zakonima, a etika samo vjerskim propisima.'], t: 2, exp: 'Moral su norme i vrijednosti po kojima ljudi žive, a etika je filozofska disciplina koja ih ispituje i obrazlaže.', lekcija: 'moral' },
    { q: 'Što znači da nešto ima instrumentalnu vrijednost?', o: ['Vrijedi kao sredstvo za postizanje nečega drugoga.', 'Vrijedi samo po sebi, bez obzira na posljedice.', 'Vrijedi jednako za sve ljude u svim vremenima.', 'Vrijedi samo zato što ga je propisao neki važeći zakon.'], t: 0, exp: 'Instrumentalno vrijedno cijenimo zbog onoga čemu služi, kao novac. Intrinzično vrijedno cijenimo radi njega samoga.', lekcija: 'vrijednosti' },
    { q: 'Što se pita kad se raspravlja o ljudskoj naravi?', o: ['Kako se ljudi ponašaju u jednoj određenoj kulturi.', 'Koje zakone treba donijeti da bi društvo bilo sigurno.', 'Kakav karakter ima neka konkretna povijesna osoba.', 'Postoji li nešto što čovjeka kao čovjeka bitno određuje.'], t: 3, exp: 'Pitanje o ljudskoj naravi traži ono što bi bilo zajedničko i bitno ljudima uopće, a neki filozofi niječu da takvo što postoji.', lekcija: 'narav' },
    { q: 'Kad za postupak kažemo da je bio slobodan i voljan?', o: ['Kad je imao posljedice koje su se svima svidjele.', 'Kad ga osoba čini znajući što čini i bez prisile.', 'Kad ga osoba ponavlja toliko da ga više ne primjećuje.', 'Kad je u skladu s onim što većina ljudi očekuje.'], t: 1, exp: 'Voljan postupak potječe od osobe koja zna što čini i nije na to fizički prisiljena. Uspjeh i odobravanje drugih nisu uvjeti.', lekcija: 'sloboda' },
  ],

  lekcije: [
    {
      id: 'djelovanje',
      naslov: 'Što znači djelovati',
      pokriva: [DJ, PR, OD, DF],
      blokovi: [
        { p: 'Teorijska filozofija pita što jest i kako to možemo znati. **Praktična filozofija** pita što da činimo i kako da živimo. Zato cjelina nosi naziv **djelovanje i orijentacija**: da bi mogao djelovati, moraš se nekako snaći među mogućnostima, odnosno znati čemu težiš i po čemu procjenjuješ.' },
        { p: '**Djelovanje** je namjerno činjenje: netko nešto čini iz nekog razloga i s nekom svrhom. Po tome se razlikuje od **događanja** koja se osobi samo zbivaju, poput kihanja, pada ili crvenjenja. U djelovanje može spadati i **propuštanje**: ako namjerno šutiš kad bi jedna tvoja rečenica zaštitila prijatelja, i to je postupak za koji te se može pitati.' },
        { tablica: { naslov: 'Od čega se sastoji postupak', zaglavlje: ['Sastavnica', 'Pitanje', 'Primjer (vraćanje novčanika)'], redci: [
          ['djelatnik', 'Tko djeluje?', 'učenik koji je našao novčanik'],
          ['namjera i svrha', 'Što želi postići?', 'da vlasnik dobije svoje'],
          ['motiv', 'Što ga pokreće?', 'osjećaj poštenja ili nada u nagradu'],
          ['sredstvo', 'Kojim putem?', 'odnosi ga u školsku upravu'],
          ['posljedice', 'Što iz toga slijedi?', 'vlasnik dobiva novac i dokumente'],
        ] } },
        { p: 'Filozofske teorije razlikuju se i po tome koju sastavnicu smatraju presudnom za ocjenu postupka. Jedne gledaju ponajprije **karakter** djelatnika, druge **načelo i namjeru**, a treće **posljedice**. Njih ćeš upoznati u sljedećim poglavljima. Ovdje je dovoljno da ih ne pomiješaš.' },
        { p: 'Uz djelovanje ide nekoliko temeljnih pojmova. Katalog ih navodi zajedno, pa ih vrijedi znati prepoznati i kratko odrediti.' },
        { tablica: { naslov: 'Mali rječnik praktične filozofije', zaglavlje: ['Pojam', 'Kratko određenje'], redci: [
          ['odgovornost', 'obveza da za svoj postupak odgovaraš i snosiš ono što iz njega proizlazi'],
          ['savjest', 'unutarnja svijest kojom prosuđuješ je li ono što činiš ispravno'],
          ['razboritost', 'sposobnost da u konkretnoj situaciji dobro prosudiš što treba učiniti'],
          ['vrlina (krepost)', 'trajna dobra osobina karaktera, primjerice hrabrost'],
          ['dužnost', 'ono što si obvezan učiniti, i kad ti se ne čini privlačnim'],
          ['korist', 'ono što pridonosi dobrobiti ili ostvarenju nekog cilja'],
          ['užitak', 'ugodan doživljaj'],
          ['sreća (blaženstvo)', 'ispunjen i uspio život kao cjelina, a ne samo trenutačno dobro raspoloženje'],
          ['pravednost', 'davanje svakome onoga što mu pripada i pošteno postupanje'],
          ['egoizam i altruizam', 'usmjerenost na vlastito dobro, odnosno na dobro drugoga'],
        ] } },
        { kljuc: ['Kako definirati pojam', 'Dobra definicija navodi **širi rod** i **posebnu razliku**: djelovanje je činjenje (rod) koje je namjerno i usmjereno na neku svrhu (razlika). Primjer pomaže razumijevanju, ali sam nije definicija.'] },
        { greske: ['„Djelovanje je svako gibanje tijela.” Refleks je gibanje, ali nije djelovanje.', '„Ako nisam ništa učinio, ne mogu biti odgovoran.” Namjerno propuštanje može se ocjenjivati.', '„Sreća je isto što i užitak.” Užitak je doživljaj, a sreća u filozofskom smislu obuhvaća život kao cjelinu.'] },
        { primjer: {
          id: 'pr-vaza', pokriva: [DJ, PR, OD],
          q: 'Zamišljeni slučaj: Lovro se okrenuo, nehotice laktom srušio vazu i zatim namjerno sakrio krhotine da nitko ne sazna. Što je od toga djelovanje?',
          koraci: ['Razdvoji dva zbivanja: rušenje vaze i skrivanje krhotina.', 'Za svako pitaj postoji li namjera i svrha. Rušenje ih nema, a skrivanje ima: Lovro želi da se šteta ne otkrije.', 'Odredi za što se Lovru može pripisati odgovornost: za skrivanje izravno, a za rušenje samo ako je bio nepažljiv.'],
          odgovor: 'Rušenje vaze nezgoda je, a skrivanje krhotina djelovanje. Time ne kažemo da za nezgodu nema nikakve odgovornosti, nego da ona nije namjeran postupak.',
        } },
        { provjera: { q: 'Koje određenje najbolje odgovara pojmu razboritosti?', o: ['trajna spremnost da se bez straha izlažeš svakoj opasnosti', 'sposobnost da u konkretnoj situaciji prosudiš što treba činiti', 'ugodan doživljaj koji prati ispunjenje neke snažne želje', 'obveza da bez iznimke postupiš po pravilu koje ti je drugi zadao'], t: 1, exp: 'Razboritost je praktična prosudba: povezuje opća mjerila s prilikama u kojima se nalaziš.' } },
      ],
    },
    {
      id: 'sloboda',
      naslov: 'Sloboda i volja u djelovanju',
      pokriva: [SV, DJ, PR, DF],
      blokovi: [
        { p: '**Volja** je sposobnost da nešto hoćeš, odlučiš se i tu odluku provedeš. Nije isto što i **želja**. Možeš željeti spavati do podneva, a ipak htjeti ustati u sedam jer si tako odlučio. U raskoraku želje i odluke volja postaje vidljiva.' },
        { p: '**Sloboda** u djelovanju znači da je postupak doista tvoj: biraš među mogućnostima i nitko te na nj ne prisiljava. Korisno je razlikovati dvije strane. **Sloboda od** jest odsutnost zapreka i prisile. **Sloboda za** jest sposobnost da sam sebi postaviš cilj i po njemu živiš. Netko kome nitko ništa ne brani može i dalje biti rob vlastite navike.' },
        { p: 'Aristotel u *Nikomahovoj etici* razlikuje voljne i nevoljne postupke. Nevoljno je, prema njegovoj analizi, ponajprije ono što se čini **pod prisilom** (uzrok je izvan osobe, a ona mu ništa ne pridonosi) ili **iz neznanja** o bitnim okolnostima. Zanimljivi su i **mješoviti** slučajevi: kapetan u oluji baca teret u more. Nitko to ne bi učinio bez nevolje, ali u tom trenutku ipak bira, pa Aristotel takve postupke smatra bližima voljnima.' },
        { tablica: { naslov: 'Koliko je postupak slobodan?', zaglavlje: ['Slučaj', 'Što ograničava', 'Ocjena'], redci: [
          ['netko ti silom pomakne ruku', 'vanjska fizička prisila', 'to nije tvoj voljni postupak'],
          ['dodaš šećer ne znajući da je posrijedi sol', 'neznanje o okolnosti', 'nisi htio pokvariti jelo'],
          ['popustiš pred prijetnjom', 'teške mogućnosti', 'biraš, ali odgovornost može biti umanjena'],
          ['mirno odabereš izborni predmet', 'uobičajene okolnosti', 'voljan i slobodan postupak'],
        ] } },
        { kljuc: ['Sloboda i odgovornost', 'Odgovornost obično pripisujemo ondje gdje je osoba mogla znati što čini i imala barem neku mogućnost izbora. Zato prisila i neskrivljeno neznanje mogu biti **opravdanje ili olakotna okolnost**.'] },
        { p: 'Je li volja uopće slobodna ako svaka odluka ima uzroke? To je spor o determinizmu koji si mogao upoznati u poglavlju o slobodi i nužnosti. U etici polazimo od toga da ljude hvalimo i kudimo, a onda pitamo pod kojim je uvjetima to opravdano.' },
        { savjet: ['Tri pitanja za svaki slučaj', 'Je li osoba **znala** što čini? Je li bila **prisiljena**? Je li imala **drugu mogućnost**? Tek nakon toga presuđuj o odgovornosti.'] },
        { primjer: {
          id: 'pr-poruka', pokriva: [SV, PR, DF],
          q: 'Zamišljeni slučaj: Iva proslijedi poruku za koju vjeruje da je obavijest o satnici, a poveznica u njoj zapravo otvara uvredljivu sliku kolege. Je li voljno širila uvredu?',
          koraci: ['Odredi što je Iva htjela: proslijediti obavijest o satnici.', 'Provjeri znanje: nije znala što poveznica sadrži, dakle riječ je o neznanju bitne okolnosti.', 'Provjeri je li neznanje skrivljeno: je li poveznicu mogla i trebala otvoriti prije slanja?'],
          odgovor: 'Prosljeđivanje poruke bilo je voljno, ali širenje uvrede nije, jer za nju nije znala. Mogući prigovor nepažnje ostaje otvoren. Voljan je postupak onaj koji osoba čini znajući što čini i bez prisile.',
        } },
        { provjera: { q: 'Po čemu se volja razlikuje od želje?', o: ['Volja uključuje odluku i usmjerava provedbu, a želja ne mora.', 'Volja se javlja samo kod ugodnih stvari, a želja samo kod teških.', 'Volja dolazi izvana od drugih ljudi, a želja uvijek iz nas samih.', 'Volja je uvijek moralno dobra, a želja je uvijek moralno loša.'], t: 0, exp: 'Željeti možeš mnogo toga istodobno, pa i nemoguće. Htjeti znači opredijeliti se i nastojati to ostvariti.' } },
      ],
    },
    {
      id: 'vrijednosti',
      naslov: 'Vrijednosti i dobro',
      pokriva: [VR, DO, OD, DF],
      blokovi: [
        { p: '**Vrijednost** je ono što smatramo važnim i poželjnim te po čemu procjenjujemo i biramo: zdravlje, istina, prijateljstvo, pravednost, ljepota. Treba razlikovati **činjeničnu tvrdnju** (kako nešto jest) i **vrijednosni sud** (je li to dobro ili loše). „Ispit traje 90 minuta” činjenična je tvrdnja. „Ispit je nepravedno kratak” vrijednosni je sud.' },
        { p: 'Nisu sve vrijednosti moralne. Slika može biti lijepa, alat koristan, a dokaz točan, a da se time ne govori o moralu. **Moralne** vrijednosti, poput poštenja ili pravednosti, odnose se na postupke i karakter za koje osoba može odgovarati.' },
        { p: '**Intrinzična** (svojstvena) vrijednost pripada onome što cijenimo radi njega samoga. **Instrumentalnu** vrijednost ima ono što cijenimo kao sredstvo. Lijek je dobar zbog zdravlja. Ako pitaš „a zašto?” i opet „a zašto?”, dolaziš do nečega što više ne tražiš radi drugoga, ili moraš priznati da lancu nema kraja. Aristotel drži da takav krajnji cilj postoji i naziva ga srećom (*eudaimonia*).' },
        { p: '**Dobro** je temeljni pojam etike, ali riječ se rabi višeznačno. Dobar nož dobro reže (dobro kao prikladnost funkciji). Dobar obrok godi (dobro kao ugodno). Dobro je za tebe da spavaš (korisno). Dobar je čin vratiti dug (moralno dobro). Aristotel na početku *Nikomahove etike* polazi od toga da svako umijeće i istraživanje, pa i djelovanje i izbor, teže nekom dobru.' },
        { tablica: { naslov: 'Različiti odgovori na pitanje što je dobro', zaglavlje: ['Odgovor', 'Dobro je ponajprije', 'Teškoća koju treba riješiti'], redci: [
          ['hedonizam', 'užitak i odsutnost boli', 'jesu li svi užitci vrijedni biranja'],
          ['etika vrline', 'uspio život u skladu s vrlinom', 'tko određuje što je uspio život'],
          ['utilitarizam', 'što veća korist ili sreća za što više pogođenih', 'smije li se pojedinac žrtvovati za ukupni zbroj'],
          ['kantovska etika', 'bezuvjetno je dobra samo dobra volja', 'kako postupiti kad se dužnosti sukobe'],
        ] } },
        { p: 'Filozof G. E. Moore u djelu *Principia Ethica* (1903.) tvrdi da je dobro jednostavno svojstvo koje se ne može definirati drugim pojmovima. Njegov argument, sažeto i parafrazirano: ako netko kaže da je „dobro” isto što i „ugodno”, i dalje smisleno možemo pitati je li ono ugodno doista dobro. Dakle, čini se da to dvoje nije isto. Argument je utjecajan, ali i osporavan.' },
        { kljuc: ['Jesu li vrijednosti objektivne?', 'Jedni drže da vrijednosti postoje neovisno o tome što tko misli, a drugi da ovise o pojedincu, kulturi ili dogovoru. Iz toga što se ljudi razilaze **još ne slijedi** da ispravnog odgovora nema.'] },
        { primjer: {
          id: 'pr-zasto', pokriva: [VR, DO, DF],
          q: 'Zamišljeni razgovor: „Učim za ocjene.” „Zašto ti trebaju ocjene?” „Za fakultet.” „A zašto fakultet?” „Da radim ono što me ispunjava i dobro živim.” Razvrstaj navedene vrijednosti.',
          koraci: ['Definiraj mjerilo: instrumentalno vrijedno traži se radi drugoga, intrinzično radi sebe.', 'Ocjene i upis na fakultet služe daljnjem cilju, pa su ovdje sredstva.', 'Dobar i ispunjen život naveden je kao točka na kojoj pitanje „zašto” staje.'],
          odgovor: 'Ocjene i fakultet imaju u ovom lancu instrumentalnu vrijednost, a dobar život intrinzičnu. Ista stvar može imati obje: učenje netko cijeni i zbog ocjene i radi samog razumijevanja.',
        } },
        { provjera: { q: 'Koja je od ovih rečenica vrijednosni sud?', o: ['Knjižnica se u našoj školi nalazi na drugom katu.', 'Većina učenika ove škole putuje autobusom do nastave.', 'Pravilnik propisuje da se mobiteli gase prije sata.', 'Ismijavati nekoga zbog naglaska ružno je i nepravedno.'], t: 3, exp: 'Posljednja rečenica ocjenjuje postupak. Ostale opisuju stanje ili izvještavaju što neki pravilnik propisuje.' } },
      ],
    },
    {
      id: 'moral',
      naslov: 'Moral, etika i njezine grane',
      pokriva: [ME, GR, PR, OD, DF],
      blokovi: [
        { p: '**Moral** je skup vrijednosti, normi i uvjerenja o dobru i zlu po kojima pojedinci i zajednice žive i procjenjuju postupke. **Etika** je filozofska disciplina koja o moralu kritički promišlja: traži razloge, razjašnjava pojmove i ispituje opravdanost normi. Zato se naziva i **filozofijom morala**. U svakodnevnom govoru te se dvije riječi često miješaju, ali u filozofiji ih razlikuj.' },
        { p: 'Moral se ne podudara posve ni s **pravom** ni s **običajem**. Zakon se donosi u propisanom postupku i provode ga državne ustanove. Običaj je ustaljen način ponašanja. Moralna prosudba može ocjenjivati i jedno i drugo: ima smisla pitati je li neki zakon pravedan ili je li neki običaj dobar.' },
        { tablica: { naslov: 'Tri grane etike', zaglavlje: ['Grana', 'Temeljno pitanje', 'Primjer pitanja'], redci: [
          ['normativna etika', 'Što je ispravno i po kojem mjerilu?', 'Treba li uvijek održati obećanje?'],
          ['metaetika', 'Što uopće znače i na čemu počivaju moralne tvrdnje?', 'Može li sud „laganje je loše” biti istinit?'],
          ['primijenjena etika', 'Kako postupiti u određenom području ili problemu?', 'Je li dopušteno pokusima na životinjama ispitivati lijekove?'],
        ] } },
        { p: '**Normativna etika** predlaže i obrazlaže opća mjerila ispravnog djelovanja i dobrog života. **Metaetika** ne pita izravno što da činiš, nego se udaljuje korak unatrag: postoje li moralne činjenice, kako ih možemo spoznati i što činimo kad izričemo moralni sud. **Primijenjena etika** bavi se konkretnim spornim područjima, primjerice bioetikom, etikom okoliša, poslovnom etikom ili etikom umjetne inteligencije.' },
        { p: 'Jedan poznati metaetički problem uočio je David Hume: pisci o moralu znaju neprimjetno prijeći s tvrdnji koje govore što **jest** na tvrdnje koje govore što **treba** biti, a taj prijelaz traži objašnjenje. Iz opisa da ljudi nešto rade ne slijedi sam po sebi da to i trebaju raditi. Potrebna je još neka vrijednosna premisa. Kako točno tumačiti Humea, među filozofima je sporno.' },
        { kljuc: ['Grane se povezuju', 'Primijenjena etika ne svodi se na mehaničko uvrštavanje slučaja u teoriju. Konkretan problem može pokazati i slabost općeg načela, a metaetička pitanja leže u pozadini obiju.'] },
        { greske: ['„Etika je popis pravila ponašanja.” Takav popis zove se etički kodeks, a etika kao disciplina pravila i preispituje.', '„Metaetika je ‘viša’ normativna etika.” Ona ne daje strože zapovijedi, nego ispituje narav moralnih tvrdnji.', '„Legalno znači i moralno.” Zakonitost i moralna ispravnost mogu se razići.'] },
        { primjer: {
          id: 'pr-kamere', pokriva: [ME, GR, PR, OD],
          q: 'Zamišljena rasprava o kamerama u učionicama: (a) „Smijemo li ih uvesti u našoj školi?” (b) „Smije li se ikad žrtvovati privatnost radi sigurnosti?” (c) „Što uopće znači da netko ima pravo na privatnost?” Kojoj grani pripada koje pitanje?',
          koraci: ['Pitanje (a) tiče se konkretne prakse u određenom području.', 'Pitanje (b) traži opće mjerilo za odvagivanje dviju vrijednosti.', 'Pitanje (c) pita o značenju i temelju moralnog pojma.'],
          odgovor: '(a) primijenjena etika, (b) normativna etika, (c) metaetika. Odgovori na (b) i (c) mogu utjecati na to kako ćeš riješiti (a).',
        } },
        { provjera: { q: 'Koje je od ovih pitanja metaetičko?', o: ['Je li ispravno prepisati zadaću prijatelju koji je bio bolestan?', 'Koje bi načelo trebalo odlučivati kad se dvije dužnosti sukobe?', 'Izražava li rečenica „krasti je zlo” činjenicu ili stav govornika?', 'Kako bi liječnici trebali postupati s podatcima o svojim pacijentima?'], t: 2, exp: 'Pitanje ispituje što moralna rečenica znači i može li biti istinita. Ostala pitaju što činiti ili po kojem mjerilu.' } },
      ],
    },
    {
      id: 'narav',
      naslov: 'Ljudska narav',
      pokriva: [LN, DO, PR, OD, DF],
      blokovi: [
        { p: '**Ljudska narav** naziv je za svojstva, sposobnosti i sklonosti koji bi pripadali čovjeku kao čovjeku, a ne samo ovoj osobi ili kulturi. Pitanje je važno za etiku: ako znamo kakvo smo biće, možda lakše kažemo što je za nas dobro.' },
        { p: 'Aristotel čovjeka određuje kao biće koje ima **um** i koje po naravi živi u političkoj zajednici. U *Nikomahovoj etici* pita koja je čovjeku svojstvena djelatnost, kao što postoji djelatnost svirača ili kipara. Nalazi je u djelovanju duše u skladu s razumom, a ljudsko dobro u tome da se ta djelatnost vrši izvrsno, tijekom cijeloga života.' },
        { p: 'Novovjekovni mislioci različito opisuju čovjeka. Hobbes naglašava samoodržanje i sklonost sukobu kad nema zajedničke vlasti. Rousseau drži da je čovjek po naravi dobar, a da ga kvare određeni društveni odnosi. Obojicu opširnije susrećeš u drugim poglavljima. Važno je da slika čovjeka utječe na to što filozof očekuje od morala i države.' },
        { p: 'Sartre niječe da postoji unaprijed zadana ljudska narav koja bi određivala što moramo biti: čovjek najprije postoji, a tek se svojim izborima oblikuje. Ipak priznaje da svi ljudi dijele određene uvjete, primjerice da moraju djelovati, živjeti s drugima i umrijeti.' },
        { tablica: { naslov: 'Slike čovjeka', zaglavlje: ['Mislilac', 'Naglasak', 'Što slijedi za djelovanje'], redci: [
          ['Aristotel', 'razumno i društveno biće', 'dobar život razvija razum i vrline u zajednici'],
          ['Hobbes', 'težnja samoodržanju', 'potrebna su pravila i vlast koja jamči mir'],
          ['Rousseau', 'naravna dobrota koju društvo može iskvariti', 'treba preispitati odgoj i ustanove'],
          ['Sartre', 'nema unaprijed dane biti', 'za ono što od sebe činiš sam odgovaraš'],
        ] } },
        { kljuc: ['Naravno nije isto što i dobro', 'Ako je neka sklonost „prirodna”, time još nije pokazano da je ispravno po njoj postupati. Da bi se od opisa naravi došlo do zaključka o dužnosti, treba **dodatni razlog**.'] },
        { savjet: ['Kako čitati tvrdnju o čovjeku', 'Pitaj se: je li to opis (kakvi ljudi jesu) ili ocjena (kakvi bi trebali biti)? Vrijedi li za sve ljude? Koji bi je primjer mogao dovesti u pitanje?'] },
        { primjer: {
          id: 'pr-natjecanje', pokriva: [LN, DO, DF],
          q: 'Zamišljeni govornik kaže: „Ljudi su po naravi natjecatelji, zato je dobro da se učenici stalno rangiraju.” Vrednuj zaključak.',
          koraci: ['Izdvoji premisu o naravi: ljudi su po naravi skloni natjecanju.', 'Ispitaj je: ljudi i surađuju, pa natjecanje nije jedina sklonost.', 'Uoči skrivenu vrijednosnu premisu: ono što proizlazi iz naravne sklonosti dobro je poticati. Nju treba obraniti.'],
          odgovor: 'Zaključak ne slijedi bez dodatne premise. Čak i ako sklonost natjecanju postoji, treba pokazati da rangiranje pridonosi dobru učenika. Ljudska narav ovdje znači ono što bi ljudima kao takvima bilo svojstveno.',
        } },
        { provjera: { q: 'Što Sartre drži o ljudskoj naravi?', o: ['Ona je posve dobra, a kvare je tek društvene ustanove.', 'Nema unaprijed zadane biti koja bi određivala čovjeka.', 'Ona je u svojoj srži razumska i usmjerena na zajednicu.', 'Sastoji se ponajprije od nagona za samoodržanjem.'], t: 1, exp: 'Za Sartrea egzistencija prethodi esenciji: čovjek se oblikuje vlastitim izborima, u uvjetima koje nije sam stvorio.' } },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-djelovanje', vrsta: 'razvrstaj', naslov: 'Postupak ili zbivanje?', pokriva: [DJ, PR, SV],
      q: 'Razvrstaj zamišljene slučajeve.',
      skupine: ['aktivan postupak', 'puko događanje', 'namjerno propuštanje'],
      stavke: [
        ['Matej piše ispriku prijatelju jer želi obnoviti odnos.', 0, 'Postoji namjera i svrha, a Matej nešto aktivno čini.'],
        ['Ani od umora klone glava dok sluša predavanje.', 1, 'To se Ani zbiva, a ona time ništa ne namjerava postići.'],
        ['Dora namjerno ne javlja kolegi da je rok pomaknut.', 2, 'Ne čini ništa vidljivo, ali svjesno uskraćuje obavijest, pa je i to djelovanje u širem smislu.'],
        ['Petar kihne usred tišine i prekine čitanje.', 1, 'Kihanje je refleks bez odluke i cilja.'],
        ['Lea štedi džeparac kako bi kupila dar sestri.', 0, 'Niz postupaka povezan je jednom svrhom koju je sama izabrala.'],
      ],
    },
    {
      id: 'v-grane', vrsta: 'razvrstaj', naslov: 'Koja grana etike?', pokriva: [GR, ME, PR, OD],
      q: 'Svako pitanje pridruži grani etike.',
      skupine: ['normativna etika', 'metaetika', 'primijenjena etika'],
      stavke: [
        ['Po kojem općem mjerilu neki čin smatramo ispravnim?', 0, 'Traži se opće mjerilo ispravnog djelovanja.'],
        ['Postoje li moralne činjenice neovisne o našim stavovima?', 1, 'Pita se o temelju i naravi moralnih tvrdnji.'],
        ['Smije li tvrtka bez pristanka prodavati podatke kupaca?', 2, 'Riječ je o konkretnom problemu poslovne etike.'],
        ['Što znači riječ „dobro” kad je rabimo u moralnom sudu?', 1, 'Analizira se značenje moralnog pojma.'],
        ['Treba li dužnost istinitosti vrijediti bez iznimke?', 0, 'Raspravlja se o sadržaju i dosegu općeg moralnog pravila.'],
        ['Kako bi samovozeći automobil trebao postupiti u neizbježnom sudaru?', 2, 'Moralna mjerila primjenjuju se na određenu tehnologiju.'],
      ],
    },
    {
      id: 'v-odluka', vrsta: 'poredaj', naslov: 'Put do razborite odluke', pokriva: [SV, DJ, OD],
      q: 'Poredaj korake promišljenog djelovanja.',
      niz: ['Uočavam situaciju koja od mene traži neki postupak.', 'Razmatram mogućnosti i njihove vjerojatne posljedice.', 'Odlučujem se za jednu od razmotrenih mogućnosti.', 'Provodim odluku u djelo.', 'Osvrćem se na učinjeno i preuzimam odgovornost.'],
      exp: 'Prepoznavanje situacije prethodi promišljanju, promišljanje odluci, a odluka provedbi. Na učinjeno se može osvrnuti tek nakon postupka. U stvarnosti se koraci mogu brzo preklapati.',
    },
    {
      id: 'v-definicije', vrsta: 'otvoreni', naslov: 'Definiraj i razlikuj', pokriva: [DF, ME, VR, DO],
      q: 'Definiraj pojmove vrijednost, moral i etika, a zatim navedi po jedan primjer instrumentalnog i intrinzičnog dobra uz obrazloženje.',
      kriteriji: ['Vrijednost određuje kao ono što se smatra važnim i poželjnim te služi kao mjerilo procjene i izbora.', 'Moral određuje kao norme i uvjerenja po kojima se živi, a etiku kao filozofsko promišljanje morala.', 'Daje oba primjera i obrazlaže ih razlikom između sredstva i onoga što se cijeni radi sebe.'],
      ogledni: 'Vrijednost je ono što smatramo važnim i po čemu biramo. Moral je skup normi i uvjerenja o dobru i zlu po kojima živimo, a etika filozofska disciplina koja ih ispituje. Novac je instrumentalno dobro jer ga želimo radi onoga što njime dobivamo. Prijateljstvo se može smatrati intrinzičnim dobrom jer ga cijenimo i kad od njega nemamo druge koristi.',
    },
    {
      id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Analiziraj kratak tekst', pokriva: [LN, DO, VR, PR, OD],
      q: 'Zamišljeni tekst: „Svatko po naravi gleda samo sebe. Zato je glupo pomagati ako od toga nemaš ništa. Dobro je ono što meni koristi.” Izdvoji tvrdnju o ljudskoj naravi i određenje dobra, imenuj stajalište i iznesi jedan obrazložen prigovor.',
      kriteriji: ['Izdvaja tvrdnju o naravi (svatko gleda samo sebe) i određenje dobra (ono što meni koristi).', 'Prepoznaje egoističko stajalište i razlikuje ga od altruizma.', 'Iznosi obrazložen prigovor premisi ili prijelazu s opisa na vrednovanje.'],
      ogledni: 'Govornik tvrdi da je čovjek po naravi usmjeren samo na sebe i dobro izjednačuje s vlastitom korišću. To je egoizam, suprotan altruizmu koji priznaje dobro drugoga kao razlog za djelovanje. Premisa je sporna jer ljudi katkad pomažu i na vlastitu štetu. Govornik može odgovoriti da im to donosi zadovoljstvo, ali to što pomagač osjeća zadovoljstvo ne pokazuje da je ono bilo cilj. Ni iz toga kakvi ljudi jesu ne slijedi bez dodatnog razloga kakvi trebaju biti.',
    },
    {
      id: 'v-prijetnja', vrsta: 'otvoreni', naslov: 'Slobodan ili prisiljen?', pokriva: [SV, DJ, DF],
      q: 'Zamišljeni slučaj: stariji učenik prijeti Niki da će joj razbiti mobitel ako mu ne preda svoj bon za ručak, i ona ga preda. Definiraj slobodan (voljan) postupak i prosudi je li Nikin postupak takav.',
      kriteriji: ['Definira voljan postupak pomoću znanja i odsutnosti prisile, uz mogućnost izbora.', 'Uočava da Nika bira, ali među nametnutim lošim mogućnostima, te obrazlaže koliko je odgovorna.'],
      ogledni: 'Voljan je postupak onaj koji netko čini znajući što čini i bez prisile. Nika zna što radi i nitko joj ne miče ruku, pa odlučuje sama, ali mogućnosti joj je nasilno suzio drugi. To je mješoviti slučaj: predaja bona izbor je pod prijetnjom, za koji joj ne bismo prigovorili, a glavnu odgovornost snosi onaj tko prijeti.',
    },
    {
      id: 'v-narav', vrsta: 'razvrstaj', naslov: 'Čija je to slika čovjeka?', pokriva: [LN, PR],
      q: 'Parafrazirane misli pridruži filozofu.',
      skupine: ['Aristotel', 'Hobbes', 'Rousseau', 'Sartre'],
      stavke: [
        ['Čovjek je razumno biće kojemu je život u zajednici prirodan.', 0, 'Um i politički život temeljna su Aristotelova određenja čovjeka.'],
        ['Bez zajedničke vlasti briga za opstanak vodi ljude u sukob.', 1, 'To je Hobbesov opis stanja bez vrhovne vlasti.'],
        ['Po naravi smo dobri, a nejednaki društveni odnosi mogu nas iskvariti.', 2, 'Naravna dobrota i kritika društva obilježja su Rousseaua.'],
        ['Ne postoji nacrt po kojem je čovjek unaprijed napravljen.', 3, 'Sartre odbacuje unaprijed zadanu ljudsku bit.'],
      ],
    },
    {
      id: 'v-zakon', vrsta: 'otvoreni', naslov: 'Zakonito i dobro', pokriva: [ME, GR, DO, OD],
      q: 'Netko kaže: „Ako zakon nešto dopušta, onda je to i moralno dobro.” Odredi razliku između prava i morala, ocijeni tvrdnju i reci kojoj grani etike pripada pitanje o tome što riječ „dobro” znači.',
      kriteriji: ['Razlikuje zakon kao propis koji provode ustanove od moralne prosudbe o dobru i ispravnosti.', 'Obrazlaže primjerom ili argumentom zašto dopuštenost ne povlači moralnu dobrotu.', 'Pitanje o značenju riječi „dobro” pripisuje metaetici.'],
      ogledni: 'Zakon je propis donesen u određenom postupku i provode ga ustanove, a moralna prosudba pita je li nešto dobro i ispravno. Tvrdnja nije uvjerljiva: zakon možda dopušta da prekršiš obećanje dano prijatelju, a to ipak može biti loše. Smisleno je i pitati je li sam zakon pravedan. Što znači „dobro” pita metaetika.',
    },
  ],

  kviz: [
    { q: 'Koja definicija djelovanja najbolje odgovara?', o: ['svaka promjena položaja tijela u prostoru i vremenu', 'namjerno činjenje usmjereno na neku svrhu', 'svako zbivanje koje ima vidljive posljedice za druge', 'ponašanje koje se ponavlja bez ikakva razmišljanja'], t: 1, pokriva: [DJ, DF], exp: 'Bitni su namjera i svrha. Gibanje, posljedice ili ponavljanje sami ne čine djelovanje.' },
    { q: 'Koja je od navedenih pojava primjer savjesti?', o: ['Iva se trgne kad iza nje glasno tresnu vrata.', 'Iva zna da je za prekršaj propisana novčana kazna.', 'Iva osjeća glad jer je preskočila doručak i ručak.', 'Iva iznutra prosuđuje da je nepošteno zadržati višak novca.'], t: 3, pokriva: [PR, OD], exp: 'Savjest je unutarnja prosudba o ispravnosti vlastitog postupka, a ne refleks, tjelesna potreba ili znanje o propisu.' },
    { q: 'Kad Aristotelova analiza postupak smatra nevoljnim?', o: ['kad nastaje pod prisilom ili iz neznanja o okolnostima', 'kad je učinjen iz srdžbe ili zbog snažne želje za ugodom', 'kad njegove posljedice na kraju ne zadovolje djelatnika', 'kad ga većina sugrađana ne odobrava i javno ga kudi'], t: 0, pokriva: [SV, PR], exp: 'Prisila i neznanje o bitnim okolnostima ključni su uvjeti. Srdžba i želja same ne čine postupak nevoljnim.' },
    { q: 'Što označava „sloboda za”?', o: ['izostanak svake vanjske zapreke i tuđeg nadzora', 'pravo da nitko ne ocjenjuje ono što si učinio', 'sposobnost da si postaviš cilj i po njemu djeluješ', 'mogućnost da bez odgode slijediš svaki trenutačni nagon'], t: 2, pokriva: [SV, DF], exp: 'Sloboda od odnosi se na zapreke, a sloboda za na sposobnost samostalnog usmjeravanja vlastitog djelovanja.' },
    { q: 'Što je od navedenoga ponajprije instrumentalno dobro?', o: ['sreća kojoj težiš radi nje same', 'novac koji štediš za putovanje', 'radost koju ne tražiš ni zbog čega drugoga', 'razumijevanje koje cijeniš bez obzira na korist'], t: 1, pokriva: [VR, DO, PR], exp: 'Novac se ovdje cijeni kao sredstvo za putovanje. Ostali su primjeri opisani kao vrijedni sami po sebi.' },
    { q: 'Što Moore tvrdi o pojmu „dobro”?', o: ['da ne znači ništa i da ga treba izbaciti iz filozofije', 'da je isto što i užitak koji pojedinac doživljava', 'da ga određuju isključivo običaji svake zajednice', 'da se ne može definirati pomoću drugih pojmova'], t: 3, pokriva: [DO, DF, GR], exp: 'Prema Mooreu dobro je jednostavno svojstvo. Na svaku ponuđenu zamjenu i dalje možemo smisleno pitati je li to doista dobro.' },
    { q: 'Koja tvrdnja točno povezuje moral i etiku?', o: ['Etika kritički ispituje razloge i opravdanost moralnih normi.', 'Etika je zbirka običaja, a moral znanost koja ih proučava.', 'Etika vrijedi samo za profesije, a moral za privatni život.', 'Etika zamjenjuje moral čim država donese odgovarajuće zakone.'], t: 0, pokriva: [ME], exp: 'Moral je ono po čemu se živi, a etika filozofsko promišljanje toga. Profesionalni kodeksi samo su dio etičke tematike.' },
    { q: 'Kojoj grani pripada rasprava o dopuštenosti genskog uređivanja zametaka?', o: ['metaetici, jer se pita o značenju moralnih riječi', 'teoriji spoznaje, jer se pita što o genima znamo', 'primijenjenoj etici, jer se bavi konkretnom praksom', 'logici, jer se ispituje valjanost svakog pojedinog zaključka'], t: 2, pokriva: [GR, OD], exp: 'Riječ je o moralnom problemu u određenom području, bioetici.' },
    { q: 'Zašto iz tvrdnje „ljudi često lažu” ne slijedi „treba lagati”?', o: ['Zato što se o ljudskom ponašanju ništa ne može znati.', 'Zato što opis ponašanja sam ne daje vrijednosnu premisu.', 'Zato što su sve moralne tvrdnje nužno i uvijek neistinite.', 'Zato što česta ponašanja ne pripadaju djelovanju ljudi.'], t: 1, pokriva: [GR, LN, VR], exp: 'Od onoga što jest do onoga što treba biti nužan je dodatni vrijednosni razlog, na što upućuje Humeova primjedba.' },
    { q: 'U čemu Aristotel vidi čovjeku svojstvenu djelatnost?', o: ['u što duljem očuvanju tjelesnog zdravlja i snage', 'u stjecanju bogatstva koje jamči potpunu neovisnost', 'u neprestanom traženju što jačih osjetilnih užitaka', 'u djelovanju duše koje je u skladu s razumom'], t: 3, pokriva: [LN, DO], exp: 'Po razumu se čovjek razlikuje od drugih živih bića, a ljudsko dobro je izvrsno vršenje te djelatnosti.' },
    { q: 'Što je altruizam?', o: ['usmjerenost na dobro drugoga kao razlog djelovanja', 'uvjerenje da svatko treba tražiti samo svoju korist', 'stajalište da je jedino dobro vlastiti osobni užitak', 'obveza da se bez razmišljanja posluša većina ljudi'], t: 0, pokriva: [PR, DF, ME], exp: 'Altruizam stavlja dobro drugoga među razloge za djelovanje, nasuprot egoističkoj usmjerenosti na sebe.' },
    { q: 'Koja je tvrdnja o ljudskoj naravi i etici najopreznija?', o: ['Sve što je prirodno samim je time i moralno dobro.', 'Narav čovjeka nema baš nikakve veze s pitanjima o tome što je dobro.', 'Spoznaje o čovjeku pomažu, ali same ne određuju dužnosti.', 'Svi se filozofi slažu da je čovjek po naravi sebičan.'], t: 2, pokriva: [LN, ME], exp: 'Znanje o ljudskim potrebama važno je za procjenu, no za zaključak o tome što treba činiti potrebni su i vrijednosni razlozi.' },
  ],

  sazetak: [
    ['Djelovanje', 'Namjerno činjenje ili propuštanje s nekom svrhom; razlikuje se od onoga što se osobi samo događa.'],
    ['Sloboda i volja', 'Volja je sposobnost odlučivanja i provedbe; prisila i neznanje ograničavaju voljnost i odgovornost.'],
    ['Vrijednosti', 'Mjerila procjene i izbora; intrinzično cijenimo radi njega samoga, instrumentalno radi drugoga.'],
    ['Dobro', 'Višeznačan temeljni pojam etike; teorije ga različito određuju, a Moore drži da je nedefinabilan.'],
    ['Moral i etika', 'Moral su norme po kojima se živi, a etika je njihovo filozofsko promišljanje.'],
    ['Grane etike', 'Normativna traži mjerila, metaetika ispituje narav moralnih tvrdnji, primijenjena rješava konkretne probleme.'],
    ['Ljudska narav', 'Spor o tome što čovjeka bitno određuje; sam opis naravi ne govori što treba činiti.'],
  ],

  kartice: [
    ['djelovanje', 'namjerno činjenje usmjereno na neku svrhu'],
    ['volja', 'sposobnost htijenja, odlučivanja i provođenja odluke'],
    ['sloboda', 'mogućnost da sam biraš i djeluješ bez prisile'],
    ['odgovornost', 'obveza da odgovaraš za svoje postupke'],
    ['savjest', 'unutarnja prosudba o ispravnosti vlastitog postupanja'],
    ['razboritost', 'dobra prosudba o tome što činiti u konkretnoj situaciji'],
    ['vrijednost', 'ono što smatramo važnim i po čemu procjenjujemo i biramo'],
    ['intrinzično dobro', 'dobro koje se cijeni radi njega samoga'],
    ['instrumentalno dobro', 'dobro koje se cijeni kao sredstvo'],
    ['moral', 'norme i uvjerenja o dobru i zlu po kojima ljudi žive'],
    ['etika', 'filozofska disciplina koja promišlja moral'],
    ['normativna etika', 'traži i obrazlaže mjerila ispravnog djelovanja'],
    ['metaetika', 'ispituje značenje i temelj moralnih tvrdnji'],
    ['primijenjena etika', 'bavi se moralnim problemima u određenim područjima'],
    ['ljudska narav', 'ono što bi bitno pripadalo čovjeku kao čovjeku'],
    ['egoizam – altruizam', 'usmjerenost na vlastito dobro, odnosno na dobro drugoga'],
  ],

  ciljevi: [
    ['Prepoznajem temeljne pojmove praktične filozofije u primjerima i tekstovima.', [PR]],
    ['Određujem koji je pojam na djelu u zadanoj situaciji i obrazlažem zašto.', [OD]],
    ['Definiram temeljne pojmove pomoću šireg roda i posebne razlike.', [DF]],
    ['Razlikujem djelovanje od onoga što se osobi samo događa.', [DJ]],
    ['Prosuđujem koliko je neki postupak slobodan i voljan.', [SV]],
    ['Razlikujem vrijednosne sudove te intrinzična i instrumentalna dobra.', [VR]],
    ['Uspoređujem različita shvaćanja dobra.', [DO]],
    ['Razlikujem moral, etiku i pravo.', [ME]],
    ['Vrednujem tvrdnje o ljudskoj naravi i zaključke koji se iz njih izvode.', [LN]],
    ['Razvrstavam pitanja u normativnu etiku, metaetiku i primijenjenu etiku.', [GR]],
  ],
}

export default poglavlje
