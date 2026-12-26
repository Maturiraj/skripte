// F14 · Posljedice i odgovornost. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski; zamišljeni likovi i tekstovi tako su označeni.
const RAZ = '3.2.2'
const KLA = '3.2.3'
const KO = '3/korist'
const OD = '3/odgovornost'
const EA = '3/egoizam-i-altruizam'
const KU = '3/konzekvencijalizam-i-utilitarizam'
const BE = '3/bentham'
const MI = '3/mill'

const poglavlje = {
  broj: 14,
  oznaka: 'F14',
  naslov: 'Posljedice i odgovornost',
  uvod: 'Je li postupak dobar zbog onoga što iz njega proizlazi? U ovom poglavlju upoznaješ konzekvencijalizam i utilitarizam Benthama i Milla, razlikuješ egoizam i altruizam te ispituješ za što smo odgovorni. Na kraju te etike razlikuješ od drugih misaonih sustava i svrstavaš ih.',
  trajanje: '110 min',

  dijagnostika: [
    { q: 'Po čemu konzekvencijalist prosuđuje je li postupak ispravan?', o: ['po tome kakav karakter ima osoba koja ga čini', 'po tome poštuje li pravilo koje vrijedi bez iznimke', 'po tome kakve posljedice donosi u usporedbi s drugima', 'po tome odobrava li ga većina ljudi u toj zajednici'], t: 2, exp: 'Naziv dolazi od latinske riječi za posljedicu: ispravnost ovisi o posljedicama mogućih postupaka.', lekcija: 'posljedice' },
    { q: 'Čiju sreću utilitarist uzima u obzir?', o: ['sreću svih na koje postupak utječe', 'samo sreću onoga koji donosi odluku', 'samo sreću drugih, nikada vlastitu', 'samo sreću vlastite obitelji i prijatelja'], t: 0, exp: 'Vlastita sreća broji se, ali ne više od jednako velike sreće bilo koga drugoga.', lekcija: 'posljedice' },
    { q: 'Po čemu se Mill u shvaćanju užitka najpoznatije razlikuje od Benthama?', o: ['Tvrdi da užitak uopće nije dobro, nego samo ispunjena dužnost.', 'Smatra da se broji jedino užitak onoga koji postupa.', 'Drži da su svi užitci iste vrste, a razlikuje ih samo trajanje.', 'Uz količinu užitka uzima u obzir i njegovu kakvoću.'], t: 3, exp: 'Mill razlikuje više i niže užitke; Bentham ih uspoređuje količinski.', lekcija: 'mill' },
    { q: 'Što tvrdi psihološki egoizam?', o: ['Svatko bi trebao uvijek raditi ono što mu najviše koristi.', 'Ljudima je krajnji cilj uvijek vlastita dobrobit.', 'Dobrobit drugih ljudi vrijedi više od naše vlastite.', 'Svaki čovjek može postati potpuno nesebičan ako to odluči.'], t: 1, exp: 'To je opisna tvrdnja o motivima. Tvrdnja o tome kako bismo trebali postupati pripada etičkom egoizmu.', lekcija: 'egoizam' },
    { q: 'Što obično tražimo da bismo nekome pripisali moralnu odgovornost?', o: ['da je postupak završio lošim posljedicama po druge', 'da je osoba poslije požalila zbog onoga što je učinila', 'da je mogla znati što čini i imala neki izbor', 'da postoji zakon koji taj postupak izričito zabranjuje'], t: 2, exp: 'Znanje i mogućnost izbora uobičajeni su uvjeti odgovornosti. Sam loš ishod nije dovoljan.', lekcija: 'odgovornost' },
  ],

  lekcije: [
    {
      id: 'posljedice',
      naslov: 'Posljedice kao mjerilo: korist i utilitarizam',
      pokriva: [KU, KO, RAZ],
      blokovi: [
        { p: '**Konzekvencijalizam** je skupni naziv za etičke teorije po kojima moralna ispravnost postupka ovisi o njegovim posljedicama. Ne pita najprije kakav je tko čovjek ni koje je pravilo slijedio, nego što će se dogoditi ako postupi ovako, a ne onako.' },
        { p: '**Korist** je ono što pridonosi nečijoj dobrobiti ili ostvarenju nekog cilja. U svakodnevnom govoru često znači novac ili praktičnu prednost. U utilitarizmu je značenje šire: korisno je ono što stvara sreću ili sprječava patnju.' },
        { p: '**Utilitarizam** (od latinskoga utilitas, korist) najpoznatiji je oblik konzekvencijalizma. Prema **načelu korisnosti** ispravno je ono što donosi što više sreće, a što manje patnje svima na koje utječe. Zato se naziva i načelom najveće sreće.' },
        { tablica: { naslov: 'Tri sastavnice klasičnog utilitarizma', zaglavlje: ['Sastavnica', 'Što kaže', 'Pitanje za slučaj'], redci: [
          ['posljedice', 'ispravnost ovisi o onome što iz postupka proizlazi', 'Što će se vjerojatno dogoditi?'],
          ['sreća', 'dobre su posljedice ugoda i odsutnost boli', 'Tko će se osjećati bolje, a tko gore?'],
          ['nepristranost', 'jednaka sreća svake osobe vrijedi jednako', 'Dajem li sebi ili svojima prednost bez razloga?'],
        ] } },
        { p: 'Nije svaki konzekvencijalizam utilitarizam. Konzekvencijalist bi mogao smatrati da uz sreću vrijede i druge posljedice, na primjer znanje, ili da se gleda samo dobro onoga koji postupa. Utilitarizam određuje **koje** se posljedice broje (sreća i patnja) i **čije** (svih pogođenih).' },
        { greske: ['„Utilitarist gleda samo svoju korist.” Ne: gleda dobrobit svih pogođenih.', '„Najveća sreća znači da uvijek odlučuje većina.” Ne: zbraja se i jačina sreće i patnje, a ne samo broj glasova.', '„Korisno je samo ono što donosi novac.” Ne: utilitarist korist mjeri srećom i patnjom.'] },
        { primjer: {
          id: 'pr-korist', pokriva: [KU, KO],
          q: 'Zamišljena škola ima novac za jedno od dvoga: nove klupe za jedan kabinet ili rampu i dizalo kojima bi nekoliko učenika prvi put moglo doći u sve učionice. Kako bi razmišljao utilitarist?',
          koraci: ['Utvrdi moguće postupke i sve pogođene: korisnike kabineta, učenike koji se teško kreću i njihove obitelji.', 'Procijeni koliko bi svaka mogućnost povećala dobrobit i smanjila patnju, koliko jako i koliko dugo.', 'Usporedi ukupni učinak, ne samo broj ljudi: velika i trajna promjena za malo ljudi može pretegnuti nad malom ugodom za mnogo njih.'],
          odgovor: 'Uz takve procjene utilitarist bi izabrao rampu i dizalo. Da su činjenice drukčije, i zaključak bi mogao biti drukčiji, jer ovisi o posljedicama.',
        } },
        { provjera: { q: 'Koja tvrdnja točno opisuje odnos dvaju pojmova?', o: ['Utilitarizam je jedna vrsta konzekvencijalizma.', 'Konzekvencijalizam je jedna vrsta utilitarizma.', 'To su dva imena za posve isto stajalište.', 'To su dva suprotna i nespojiva stajališta.'], t: 0, exp: 'Konzekvencijalizam je širi pojam. Utilitarizam dodaje da se broje sreća i patnja svih pogođenih.' } },
      ],
    },
    {
      id: 'bentham',
      naslov: 'Bentham: kako izmjeriti ugodu',
      pokriva: [BE, KU, KO],
      blokovi: [
        { p: '**Jeremy Bentham** (1748. – 1832.), engleski filozof i reformator prava, iznio je utilitarizam u djelu *Uvod u načela morala i zakonodavstva* (objavljeno 1789.). Zanimali su ga ne samo osobni postupci nego ponajprije zakoni i ustanove: koristi li neko pravilo ljudima ili samo stvara patnju?' },
        { p: 'Polazi od toga da ljudima upravljaju dva gospodara, **bol i ugoda** (parafraza). One objašnjavaju što činimo i ujedno su mjerilo onoga što bismo trebali činiti. **Načelo korisnosti** odobrava postupak prema tome povećava li ili umanjuje sreću onih kojih se tiče.' },
        { p: 'Da bi se ugode i boli mogle uspoređivati, Bentham navodi okolnosti koje treba odvagnuti. Kasnije se taj postupak počeo nazivati **hedonističkim računom**.' },
        { tablica: { naslov: 'Benthamova mjerila vrijednosti ugode', zaglavlje: ['Mjerilo', 'Pitanje'], redci: [
          ['jačina', 'Koliko je ugoda snažna?'],
          ['trajanje', 'Koliko dugo traje?'],
          ['izvjesnost', 'Koliko je sigurno da će nastupiti?'],
          ['blizina', 'Koliko će brzo nastupiti?'],
          ['plodnost', 'Hoće li za sobom povući nove ugode?'],
          ['čistoća', 'Hoće li je pratiti i bol?'],
          ['opseg', 'Koliko ljudi obuhvaća?'],
        ] } },
        { p: 'Za Benthama se ugode razlikuju **količinski**. Ugoda od jednostavne igre nije manje vrijedna od ugode u pjesništvu ako je jednako velika po navedenim mjerilima. U računu nitko nema povlašten položaj. Bentham je smatrao i da je za moralni obzir presudno može li neko biće patiti, pa obzir ne ograničava na ljude.' },
        { savjet: ['Račun nije kalkulator', 'Mjerila ne daju točne brojke. Služe da sustavno provjeriš što uspoređuješ i da ne zaboraviš nekoga tko je pogođen.'] },
        { primjer: {
          id: 'pr-racun', pokriva: [BE, KO],
          q: 'Zamišljena Petra bira: cijelu noć slaviti s prijateljima ili se naspavati prije ispita. Primijeni Benthamova mjerila.',
          koraci: ['Slavlje: ugoda je jaka, blizu i prilično izvjesna, ali kratka.', 'Plodnost i čistoća slavlja: mogu nastati lijepe uspomene, no vjerojatni su umor i slabiji rezultat, pa ugoda nije čista.', 'San: ugoda je slabija i dio koristi dolazi kasnije, ali povećava izglede za dobar ispit i mir nakon njega.', 'Opseg: provjeri na koga još utječe odluka, na primjer na prijatelje koji je očekuju.'],
          odgovor: 'Ako su posljedice umora ozbiljne, račun preteže na stranu sna. Zaključak nije „zabava je manje vrijedna”, nego da u ovom slučaju donosi manje ukupne ugode i više boli.',
        } },
        { provjera: { q: 'Koje Benthamovo mjerilo pita hoće li uz ugodu doći i bol?', o: ['plodnost', 'blizina', 'izvjesnost', 'čistoća'], t: 3, exp: 'Čistoća se odnosi na to prate li ugodu suprotni osjećaji. Plodnost pita hoće li za njom doći još ugoda.' } },
      ],
    },
    {
      id: 'mill',
      naslov: 'Mill: kakvoća užitka',
      pokriva: [MI, KU, KO, BE],
      blokovi: [
        { p: '**John Stuart Mill** (1806. – 1873.) odgojen je u Benthamovu krugu i razvio utilitarizam u djelu *Utilitarizam* (1861.). Prihvaća načelo najveće sreće: postupci su ispravni ako pridonose sreći, a neispravni ako stvaraju suprotno, pri čemu sreća znači ugodu i odsutnost boli.' },
        { p: 'Protivnici su prigovarali da je to nauk dostojan svinja, jer čovjeku kao cilj daje samo ugodu. Mill odgovara da ljudi imaju sposobnosti za **više užitke** (misaone, umjetničke, moralne), koji su po kakvoći vredniji od **nižih**, pretežno tjelesnih.' },
        { p: 'Kako znamo koji je užitak viši? Mill se poziva na **kompetentne sudce**: one koji poznaju obje vrste. Ako gotovo svi oni daju prednost jednoj, i uz više nezadovoljstva, ta je kakvoćom viša. U duhu njegove poznate usporedbe: bolje je biti nezadovoljan čovjek nego zadovoljna svinja (parafraza).' },
        { tablica: { naslov: 'Bentham i Mill', zaglavlje: ['Pitanje', 'Bentham', 'Mill'], redci: [
          ['Što je dobro?', 'ugoda i odsutnost boli', 'sreća kao ugoda i odsutnost boli'],
          ['Kako se uspoređuju užitci?', 'po količini', 'po količini i kakvoći'],
          ['Čija se sreća broji?', 'svih pogođenih', 'svih pogođenih, nepristrano'],
        ] } },
        { p: 'Mill ističe i da ne računamo sve iznova pri svakom postupku. Iskustvo čovječanstva sažeto je u **sporedna načela**, poput „ne laži” i „drži obećanje”. Kad se ona sukobe, odlučuje načelo korisnosti. Tumači se ne slažu je li zato Mill bliži **utilitarizmu čina**, koji procjenjuje svaki pojedini postupak, ili **utilitarizmu pravila**, koji procjenjuje pravila po posljedicama njihova prihvaćanja. Ta su dva naziva kasnija.' },
        { kljuc: ['Unutarnja sankcija', 'Mill smatra da nas na moralnost ne potiču samo kazne i tuđe mišljenje nego i **savjest**: neugodan osjećaj kad prekršimo dužnost. Ona se može odgajati tako da jača osjećaj povezanosti s drugima.'] },
        { primjer: {
          id: 'pr-mill', pokriva: [MI, BE],
          q: 'Zamišljeni razred bira izlet: tobogani ili kazališna predstava s razgovorom. Za tobogane se predviđa nešto više trenutačnog veselja. Što bi rekli Bentham i Mill?',
          koraci: ['Bentham bi usporedio količinu ugode i boli po svojim mjerilima, uključujući trajanje i daljnje posljedice.', 'Mill bi dodao pitanje o kakvoći: angažira li predstava više sposobnosti i što biraju oni koji dobro poznaju obje vrste užitka.', 'Obojica moraju uzeti u obzir sve učenike, a ne samo najglasnije.'],
          odgovor: 'Bentham bi mogao izabrati tobogane ako je ukupni zbroj veći. Mill bi mogao dati prednost predstavi zbog više kakvoće, no to nije zajamčeno bez procjene stvarnih posljedica.',
        } },
        { provjera: { q: 'Tko je prema Millu kompetentan sudac o vrijednosti dvaju užitaka?', o: ['onaj tko se strogo odriče obje vrste užitaka', 'onaj tko je iskusio i poznaje obje vrste', 'onaj koga je za suca izabrala većina ljudi', 'onaj tko je osjetio samo jači od tih dvaju'], t: 1, exp: 'Usporediti kakvoću može tek onaj tko oba užitka poznaje iz iskustva i zna ih cijeniti.' } },
      ],
    },
    {
      id: 'egoizam',
      naslov: 'Egoizam i altruizam',
      pokriva: [EA, KU, KO],
      blokovi: [
        { p: '**Egoizam** u prvi plan stavlja vlastito dobro, a **altruizam** brigu za dobro drugoga radi njega samoga. U filozofiji treba paziti: jedna vrsta egoizma opisuje kakvi ljudi jesu, a druga propisuje kako bi trebali postupati.' },
        { tablica: { zaglavlje: ['Stajalište', 'Vrsta tvrdnje', 'Tvrdnja'], redci: [
          ['psihološki egoizam', 'opisna', 'krajnji je cilj svakoga uvijek vlastita dobrobit'],
          ['etički egoizam', 'normativna', 'ispravno je ono što najbolje služi vlastitu interesu'],
          ['altruistički motiv', 'opisna', 'netko pomaže zato što želi dobro drugome'],
          ['etički altruizam', 'normativna', 'dobrobit drugih daje nam obvezujući razlog, i uz vlastiti trošak'],
        ] } },
        { p: 'Psihološki egoist može reći da i onaj tko pomaže zapravo traži dobar osjećaj. Prigovor glasi: to što zadovoljstvo **prati** pomaganje ne dokazuje da je ono bilo njegov **cilj**. Štoviše, zadovoljstvo zbog pomoći često osjećamo upravo zato što nam je stalo do drugoga.' },
        { p: 'Utilitarizam nije ni egoizam ni čisti altruizam. Tvoja se sreća broji, ali jednako kao tuđa. Mill cijeni žrtvu za dobro drugih, no ne kao vrijednu samu po sebi, nego ako povećava ukupnu sreću.' },
        { greske: ['„Egoist nikada ne pomaže.” Može pomagati ako procijeni da mu to koristi.', '„Altruist mora mrziti sebe.” Ne: briga za drugoga ne isključuje brigu za sebe.', '„Ljudi su sebični, pa trebaju biti sebični.” Iz opisa sam po sebi ne slijedi propis.'] },
        { primjer: {
          id: 'pr-egoizam', pokriva: [EA, KO],
          q: 'Zamišljeni učenik Borna dijeli svoje bilješke. Prvi opis: želi da mu drugi poslije uzvrate. Drugi opis: želi da kolegica koja je bila bolesna ne zaostane. Kako razlikovati motive?',
          koraci: ['Uoči da je vidljivi postupak u oba opisa isti.', 'Pitaj što je krajnji cilj: vlastita korist ili dobrobit kolegice.', 'Provjeri protuslučajem: bi li podijelio bilješke da sigurno zna da mu nitko neće uzvratiti?'],
          odgovor: 'U prvom je opisu motiv egoističan, a u drugom altruističan. Postupak može u oba slučaja biti koristan, ali se motivi razlikuju.',
        } },
        { provjera: { q: 'Koja je od ovih tvrdnji stajalište etičkog egoizma?', o: ['Ljudi zapravo nikad i ne mogu željeti ništa osim vlastite dobrobiti.', 'Trebam jednako vagati svoju sreću i sreću svakoga drugog čovjeka.', 'Trebam činiti ono što na duge staze najbolje služi mojem interesu.', 'Trebam pomagati drugima i kad od toga imam samo trošak i štetu.'], t: 2, exp: 'Etički egoizam propisuje što treba činiti. Prva je tvrdnja psihološki egoizam, druga utilitaristička nepristranost.' } },
      ],
    },
    {
      id: 'odgovornost',
      naslov: 'Odgovornost i prigovori utilitarizmu',
      pokriva: [OD, KU, BE, MI, KO],
      blokovi: [
        { p: '**Odgovornost** znači da se nekome postupak ili propust može pripisati i da zbog njega može biti pozvan na račun, pohvaljen ili prekoren. Uobičajeno se traži da je osoba mogla znati što čini i da je mogla postupiti drukčije. Više o slobodi i nužnosti naučio si u zasebnom poglavlju.' },
        { p: 'Ako su važne posljedice, odgovorni smo i za ono što **propustimo** učiniti kad smo mogli spriječiti zlo. Utilitarist zato traži da unaprijed razborito procijeniš učinke. Korisno je razlikovati **očekivane** posljedice (ono što se na temelju dostupnih podataka moglo predvidjeti) od **stvarnih**. Utilitaristi se ne slažu koje od njih određuju ispravnost postupka, ali prijekor obično vežemo uz ono što se moglo znati.' },
        { kljuc: ['Ispravnost i pohvala', 'Mill razlikuje **motiv** od ispravnosti čina: tko spasi utopljenika postupio je ispravno i ako se nadao nagradi. Motiv više govori o tome kakva je osoba.'] },
        { tablica: { naslov: 'Glavni prigovori', zaglavlje: ['Prigovor', 'Sadržaj', 'Mogući utilitaristički odgovor'], redci: [
          ['pravednost i prava', 'čini se da je dopušteno žrtvovati nedužnoga za veći zbroj', 'zaštita prava dugoročno stvara više sreće'],
          ['predvidljivost', 'sve posljedice ne možemo znati', 'dovoljne su razumne procjene i provjerena pravila'],
          ['prezahtjevnost', 'uvijek bismo morali činiti najkorisnije', 'procjenjujemo i granice ljudskih snaga'],
          ['bliski ljudi', 'nepristranost zanemaruje posebne obveze', 'briga za bliske obično i sama povećava opću sreću'],
        ] } },
        { savjet: ['Kako vrednovati', 'Ne zaustavi se na „ima prigovora”. Objasni što prigovor pogađa, ponudi odgovor branitelja i zatim prosudi je li odgovor dovoljan.'] },
        { primjer: {
          id: 'pr-odgovornost', pokriva: [OD, KU],
          q: 'Zamišljena volonterka Lana pažljivo je provjerila rok i pakiranje hrane i podijelila je. Zbog skrivene pogreške proizvođača nekoliko ljudi osjetilo je mučninu. Zamišljeni volonter Vid nije ništa provjerio, ali nikome nije bilo ništa. Tko je postupio neodgovorno?',
          koraci: ['Razdvoji stvarne posljedice od onoga što se moglo predvidjeti.', 'Lana je učinila razumne provjere, a štetu nije mogla predvidjeti.', 'Vid je preuzeo rizik koji je mogao i trebao uočiti; dobar ishod bio je sreća.'],
          odgovor: 'Neodgovorno je postupio Vid. Lana je uzročno sudjelovala u šteti, ali joj je teško uputiti moralni prijekor. Ipak ima razloga pomoći pogođenima i prijaviti problem.',
        } },
        { provjera: { q: 'Što pogađa prigovor iz pravednosti?', o: ['da je sreću različitih ljudi nemoguće ikako usporediti', 'da utilitarist smije gledati samo vlastitu dobrobit', 'da se posljedice ne mogu unaprijed posve predvidjeti', 'da veći zbroj sreće može opravdati nepravdu pojedincu'], t: 3, exp: 'Prigovor kaže da sam zbroj ne štiti pojedinca. Ostale tvrdnje ne govore o nepravdi.' } },
      ],
    },
    {
      id: 'sustavi',
      naslov: 'Razlikovanje i razvrstavanje etičkih sustava',
      pokriva: [RAZ, KLA, KU, MI, BE, EA],
      blokovi: [
        { p: '**Misaoni sustav** u etici povezano je učenje o dobru i ispravnom. Normativne etike nude mjerila za djelovanje. Razlikuješ ih po **glavnom pitanju** od kojega polaze. **Klasificiraš** ih kad ih prema jasno imenovanom kriteriju svrstaš u skupine.' },
        { tablica: { naslov: 'Kriterij: što je polazište prosudbe?', zaglavlje: ['Vrsta etike', 'Glavno pitanje', 'Predstavnik'], redci: [
          ['etika vrlina (aretaička)', 'Kakav čovjek trebam biti?', 'Aristotel'],
          ['konzekvencijalistička', 'Što će iz postupka proizaći?', 'Bentham, Mill'],
          ['deontološka (etika dužnosti)', 'Što mi je dužnost?', 'Kant'],
          ['diskurzivna', 'Bi li normu u slobodnoj raspravi mogli prihvatiti svi pogođeni?', 'Habermas, Apel'],
        ] } },
        { p: 'Isti sustav može pripadati u više skupina jer su kriteriji različiti. Utilitarizam je po polazištu **konzekvencijalistički**, a po shvaćanju dobra **hedonistički** (dobro je ugoda). Budući da mu je cilj sreća svih, može se povezati i s eudajmonizmom u širem smislu, no taj se naziv ponajprije rabi za antičke etike sreće.' },
        { p: 'Drugi je kriterij **izvor moralnog zakona**. **Autonomna** etika polazi od toga da moralni subjekt sam, vlastitim umom, uviđa zakon koji ga obvezuje; glavni je primjer Kant. **Heteronomna** etika izvodi obvezu iz nečega izvan te umne volje, na primjer iz tuđe zapovijedi ili željenog cilja. Kant bi zato i etiku koja polazi od sreće smatrao heteronomnom; to je ocjena s njegova stajališta.' },
        { savjet: ['Najprije kriterij, zatim skupina', 'Napiši „Prema mjerilu …, ovo je …, jer …”. Bez kriterija klasifikacija je samo popis imena.'] },
        { primjer: {
          id: 'pr-sustavi', pokriva: [RAZ, KLA],
          q: 'Zamišljeni učenik mora odlučiti hoće li priznati da je oštetio posuđenu knjigu. Četiri prijatelja daju razloge: „Pošten bi čovjek priznao.” „Priznanje će donijeti manje štete.” „Dužan si ne obmanjivati.” „Dogovorite pravilo koje oboje možete prihvatiti.” Razlikuj i razvrstaj razloge.',
          koraci: ['Prvi razlog polazi od karaktera: etika vrlina.', 'Drugi polazi od posljedica: konzekvencijalistička etika.', 'Treći polazi od dužnosti: deontološka etika.', 'Četvrti traži prihvatljivost norme u raspravi: misao bliska diskurzivnoj etici.'],
          odgovor: 'Sva četiri razloga mogu preporučiti priznanje, ali ih razlikuje ono što priznanje čini ispravnim.',
        } },
        { provjera: { q: 'Po kojem se kriteriju utilitarizam naziva hedonističkim?', o: ['po tome što dobro određuje kao ugodu', 'po tome što zakon izvodi iz dužnosti', 'po tome što polazi od vrline karaktera', 'po tome što traži dogovor u raspravi'], t: 0, exp: 'Hedonizam je odgovor na pitanje što je dobro. Konzekvencijalizam je odgovor na pitanje o čemu ovisi ispravnost.' } },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-mjerila', vrsta: 'razvrstaj', naslov: 'Koje je to mjerilo?', pokriva: [BE, KO],
      q: 'Svaku zamišljenu procjenu pridruži Benthamovu mjerilu.',
      skupine: ['trajanje', 'izvjesnost', 'plodnost', 'opseg'],
      stavke: [
        ['U novom će se parku uživati godinama, a u koncertu samo jednu večer.', 0, 'Uspoređuje se koliko dugo ugoda traje.'],
        ['Nagradna igra obećava mnogo, ali gotovo nitko ne dobije.', 1, 'Pita se koliko je vjerojatno da će ugoda nastupiti.'],
        ['Kad naučiš plivati, otvaraju ti se nove radosti na moru.', 2, 'Ugoda za sobom povlači daljnje ugode.'],
        ['Od knjižnice koristi ima cijelo naselje, a ne samo jedna obitelj.', 3, 'Gleda se na koliko se ljudi ugoda proteže.'],
      ],
    },
    {
      id: 'v-egoizam', vrsta: 'razvrstaj', naslov: 'Opis ili propis?', pokriva: [EA, RAZ],
      q: 'Razvrstaj tvrdnje zamišljenih sugovornika.',
      skupine: ['psihološki egoizam', 'etički egoizam', 'altruizam', 'utilitarizam'],
      stavke: [
        ['Ma što tko govorio, na kraju uvijek želi samo sebi dobro.', 0, 'Tvrdnja opisuje motive svih ljudi.'],
        ['Pametno je i ispravno birati ono što najviše koristi tebi.', 1, 'Propisuje se vlastiti interes kao mjerilo ispravnosti.'],
        ['Pomozi mu radi njega, pa i ako od toga nemaš ništa.', 2, 'Dobro drugoga samo je po sebi razlog za postupak.'],
        ['Zbroji dobrobit svih, a svoju računaj kao i svaku drugu.', 3, 'Traži se nepristrana procjena ukupne sreće.'],
      ],
    },
    {
      id: 'v-klasifikacija', vrsta: 'razvrstaj', naslov: 'Razvrstaj sustave po polazištu', pokriva: [KLA, RAZ, KU, BE, MI],
      q: 'Kriterij je polazište moralne prosudbe. Svaki opis svrstaj u skupinu.',
      skupine: ['etika vrlina', 'konzekvencijalizam', 'deontologija', 'diskurzivna etika'],
      stavke: [
        ['Benthamovo vaganje ugoda i boli koje zakon izaziva.', 1, 'Zakon se prosuđuje po učincima na one kojih se tiče.'],
        ['Millovo načelo da je ispravno ono što povećava opću sreću.', 1, 'Ispravnost ovisi o posljedicama za sreću.'],
        ['Aristotelovo pitanje kako postati hrabar i razborit čovjek.', 0, 'U središtu su karakter i stečene vrline.'],
        ['Kantov zahtjev da se postupi iz dužnosti prema moralnom zakonu.', 2, 'Mjerilo su dužnost i zakon, a ne ishod.'],
        ['Norma vrijedi ako je u slobodnoj raspravi mogu prihvatiti svi pogođeni.', 3, 'Valjanost norme provjerava se raspravom sudionika.'],
      ],
    },
    {
      id: 'v-postupak', vrsta: 'poredaj', naslov: 'Utilitaristička procjena korak po korak', pokriva: [KU, KO, OD],
      q: 'Poredaj korake odluke od početka do osvrta.',
      niz: ['Utvrđujem koje postupke uopće mogu izvesti.', 'Određujem na koga bi svaki od njih utjecao.', 'Procjenjujem vjerojatnu korist i štetu za pogođene.', 'Biram i provodim postupak s najboljim očekivanim učinkom.', 'Provjeravam što se dogodilo i ispravljam ono što mogu.'],
      exp: 'Najprije treba znati mogućnosti i pogođene, zatim procijeniti učinke, djelovati te preuzeti odgovornost za ono što slijedi.',
    },
    {
      id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Analiziraj kratak tekst', pokriva: [KU, BE, KO, OD],
      q: 'Zamišljeni tekst: „Vijeće je ukinulo autobusnu liniju prema malom selu i uštedjelo novac za bazen u gradu. Bazen će veseliti tisuće, a linijom se vozilo dvadesetak ljudi. Dakle, odluka je dobra.” Rekonstruiraj utilitaristički argument, navedi što je u njemu izostavljeno i odgovori tko za odluku odgovara.',
      kriteriji: ['Izdvaja premisu da tisuće imaju korist i da liniju koristi malo ljudi te zaključak da je odluka dobra, uz načelo veće ukupne koristi.', 'Uočava da broj ljudi nije dovoljan: treba procijeniti i jačinu i trajanje štete (pristup školi, liječniku, poslu) te druga rješenja.', 'Pripisuje odgovornost vijeću za posljedice koje je moglo predvidjeti.'],
      ogledni: 'Argument glasi: ispravna je odluka s većom ukupnom korišću; bazen koristi tisućama, a ukidanje linije pogađa dvadesetak ljudi; dakle odluka je dobra. No iz broja ljudi ne vidi se koliko je šteta velika. Gubitak jedinog prijevoza do liječnika može biti teži od gubitka jedne razonode. Vijeće je odgovorno za predvidljive posljedice i treba provjeriti postoji li rješenje s manje štete.',
    },
    {
      id: 'v-mill', vrsta: 'otvoreni', naslov: 'Usporedi Benthama i Milla', pokriva: [BE, MI, RAZ, KLA],
      q: 'Usporedi Benthamovo i Millovo shvaćanje užitka. Zatim objasni zašto ih, unatoč razlici, svrstavamo u isti misaoni sustav.',
      kriteriji: ['Točno razlikuje Benthamovu količinsku procjenu od Millova uvođenja kakvoće i kompetentnih sudaca.', 'Imenuje zajednički kriterij (posljedice za sreću svih pogođenih) i svrstava obojicu u utilitarizam, odnosno konzekvencijalizam.'],
      ogledni: 'Bentham ugode uspoređuje po količini, na primjer jačini i trajanju. Mill smatra da se razlikuju i po kakvoći, o kojoj sude oni koji poznaju obje vrste. Obojica ispravnost prosuđuju po posljedicama za sreću svih pogođenih, pa pripadaju utilitarizmu kao obliku konzekvencijalizma.',
    },
    {
      id: 'v-prigovor', vrsta: 'otvoreni', naslov: 'Smije li se žrtvovati jedan?', pokriva: [KU, MI, OD, EA],
      q: 'Zamišljeni slučaj: razred bi izbjegao neugodnu posljedicu kad bi svi krivnju pripisali Niki, koja nije ništa učinila. Iznesi prigovor iz pravednosti utilitarizmu, mogući odgovor utilitarista i svoju prosudbu o odgovornosti onih koji lažu.',
      kriteriji: ['Objašnjava da se veća korist mnogih čini dovoljnom za nepravdu prema nedužnoj osobi.', 'Iznosi utilitaristički odgovor o širim posljedicama, poput gubitka povjerenja i Nikine patnje.', 'Obrazloženo prosuđuje odgovornost učenika koji znaju da lažu i mogu postupiti drukčije.'],
      ogledni: 'Ako se broji samo neposredni zbroj, čini se da je dopušteno okriviti Niku. Utilitarist može odgovoriti da laž nanosi Niki veliku štetu i ruši povjerenje, pa ukupno donosi više patnje. Ipak, ostaje pitanje vrijedi li zabrana samo dok se to računski isplati. Učenici koji svjesno lažu odgovorni su, a ako pritom gledaju samo vlastitu korist, motiv im je egoističan.',
    },
  ],

  kviz: [
    { q: 'Što je konzekvencijalizam?', o: ['Učenje da je čin ispravan ako izvire iz dobra karaktera.', 'Učenje da ispravnost čina ovisi o njegovim posljedicama.', 'Učenje da je čin ispravan ako je učinjen samo iz dužnosti.', 'Učenje da je ispravno sve što pojedinac sam tako osjeća.'], t: 1, pokriva: [KU, RAZ], exp: 'Posljedice su mjerilo ispravnosti.' },
    { q: 'Kako glasi načelo korisnosti?', o: ['Čini ono što tebi samome donosi najveću materijalnu dobit.', 'Postupaj po pravilu koje bi htio kao opći zakon za sve.', 'Traži sredinu između pretjerivanja i manjka u postupcima.', 'Čini ono što donosi najviše sreće svima kojih se tiče.'], t: 3, pokriva: [KU, KO], exp: 'Gleda se sreća i patnja svih pogođenih. Ostale tvrdnje pripadaju drugim stajalištima.' },
    { q: 'Što je korist u utilitarističkom smislu?', o: ['ono što stvara sreću ili sprječava patnju', 'isključivo novčana dobit onoga koji postupa', 'ono što zakon u nekoj državi dopušta činiti', 'izvršena obveza bez obzira na njezin učinak'], t: 0, pokriva: [KO], exp: 'Korist se ne svodi na novac, nego na doprinos sreći i smanjenju patnje.' },
    { q: 'Što Benthamovo mjerilo plodnosti procjenjuje?', o: ['koliko će ljudi istodobno osjetiti tu ugodu', 'koliko je sigurno da će ugoda doista nastupiti', 'hoće li ugoda dovesti do daljnjih ugoda', 'hoće li ugodu pratiti neka neželjena bol'], t: 2, pokriva: [BE], exp: 'Broj ljudi je opseg, sigurnost je izvjesnost, a popratna bol tiče se čistoće.' },
    { q: 'Koja tvrdnja najbolje odgovara Benthamovu stajalištu?', o: ['Neke su ugode plemenitije same po sebi, bez obzira na količinu.', 'Jednake količine ugode vrijede jednako, iz čega god nastale.', 'Ugoda vrijedi samo kad je posljedica ispunjavanja dužnosti.', 'Ugoda obrazovanih ljudi u računu vrijedi više od tuđe.'], t: 1, pokriva: [BE, KO], exp: 'Bentham ugode uspoređuje količinski i nikome ne daje povlašten položaj.' },
    { q: 'Što Mill misli o višim užitcima?', o: ['Vredniji su jedino zato što uvijek traju dulje od nižih.', 'Dostupni su samo onima koji se posve odreknu tjelesnih.', 'Jednako vrijede kao niži ako pružaju jednako veselje.', 'Po kakvoći su vredniji od pretežno tjelesnih užitaka.'], t: 3, pokriva: [MI], exp: 'Mill uz količinu uvodi kakvoću. Ne traži odricanje od tjelesnih užitaka.' },
    { q: 'Što Mill naziva unutarnjom sankcijom morala?', o: ['osjećaj savjesti koji prati kršenje dužnosti', 'kaznu koju za prekršaj određuje državni sud', 'prijekor koji nam zbog postupka upute drugi', 'nagradu koju očekujemo za učinjeno dobro djelo'], t: 0, pokriva: [MI, OD], exp: 'Unutarnja sankcija dolazi iz nas samih; kazne i tuđe mišljenje vanjski su poticaji.' },
    { q: 'Netko pomaže susjedu i pritom se osjeća dobro. Što iz toga slijedi?', o: ['Motiv je sigurno bio egoističan jer je osjetio zadovoljstvo.', 'Motiv je sigurno bio altruističan jer je susjed imao koristi.', 'Iz samog zadovoljstva ne vidi se što mu je bio cilj.', 'Postupak nije moralno vrijedan jer mu je bio ugodan.'], t: 2, pokriva: [EA], exp: 'Popratni osjećaj nije nužno cilj postupka. Za motiv treba znati radi čega je pomogao.' },
    { q: 'Kada je propust najjasnije moralno prekoriti?', o: ['kad nitko nije mogao znati da prijeti ikakva šteta', 'kad je osoba mogla i znala spriječiti štetu, a nije', 'kad je osobu netko silom spriječio da išta učini', 'kad šteta nije nastala i nije ni mogla nastati'], t: 1, pokriva: [OD], exp: 'Znanje i mogućnost da se postupi drukčije temelj su za pripisivanje odgovornosti.' },
    { q: 'Koja je od ovih etika deontološka?', o: ['ona kojoj je mjerilo zbroj ugode i boli', 'ona koja u središte stavlja vrline karaktera', 'ona koja sve izvodi iz vlastita interesa', 'ona kojoj su mjerilo dužnost i moralni zakon'], t: 3, pokriva: [RAZ, KLA], exp: 'Naziv dolazi od grčke riječi za ono što treba, dužnost.' },
    { q: 'Koja je klasifikacija utilitarizma točna?', o: ['konzekvencijalistička etika s hedonističkim shvaćanjem dobra', 'deontološka etika s hedonističkim shvaćanjem dobra', 'etika vrlina s egoističkim shvaćanjem ljudskog dobra', 'diskurzivna etika s egoističkim mjerilom ispravnosti'], t: 0, pokriva: [KLA, KU], exp: 'Ispravnost ovisi o posljedicama, a dobro se u klasičnom obliku određuje kao ugoda.' },
    { q: 'Po kojem kriteriju razlikujemo autonomne i heteronomne etike?', o: ['po broju ljudi na koje postupak može utjecati', 'po tome koliko je dugo neko učenje poznato', 'po tome odakle potječe obveza moralnog zakona', 'po tome priznaje li učenje da postoji ugoda'], t: 2, pokriva: [KLA, RAZ], exp: 'Pita se izvire li obveza iz vlastite umne volje ili iz nečega izvan nje.' },
  ],

  sazetak: [
    ['konzekvencijalizam', 'Ispravnost postupka ovisi o posljedicama.'],
    ['utilitarizam', 'Ispravno je ono što donosi najviše sreće, a najmanje patnje svima pogođenima.'],
    ['korist', 'Doprinos dobrobiti; u utilitarizmu ono što stvara sreću ili sprječava patnju.'],
    ['Bentham', 'Ugode i boli važe količinski: jačina, trajanje, izvjesnost, blizina, plodnost, čistoća i opseg.'],
    ['Mill', 'Uz količinu vrijedi kakvoća; više užitke prepoznaju oni koji poznaju obje vrste.'],
    ['egoizam i altruizam', 'Usmjerenost na vlastito dobro nasuprot brizi za dobro drugoga; razlikuj opis od propisa.'],
    ['odgovornost', 'Traži da se postupak ili propust može pripisati osobi koja je mogla znati i postupiti drukčije.'],
    ['klasifikacija', 'Najprije imenuj kriterij: polazište prosudbe, shvaćanje dobra ili izvor obveze.'],
  ],

  kartice: [
    ['konzekvencijalizam', 'etike koje ispravnost čina izvode iz posljedica'],
    ['utilitarizam', 'konzekvencijalizam kojemu je mjerilo sreća svih pogođenih'],
    ['načelo korisnosti', 'ispravno je ono što povećava sreću i smanjuje patnju'],
    ['korist', 'ono što pridonosi dobrobiti'],
    ['hedonistički račun', 'vaganje ugoda i boli po Benthamovim mjerilima'],
    ['plodnost ugode', 'izgled da za njom dođu nove ugode'],
    ['čistoća ugode', 'izgled da je ne prati bol'],
    ['viši užitci', 'po Millu kakvoćom vredniji misaoni, umjetnički i moralni užitci'],
    ['kompetentni sudac', 'onaj tko poznaje obje vrste užitaka koje uspoređuje'],
    ['psihološki egoizam', 'opisna tvrdnja da je krajnji cilj uvijek vlastita dobrobit'],
    ['etički egoizam', 'stajalište da treba slijediti vlastiti interes'],
    ['altruizam', 'briga za dobro drugoga radi njega samoga'],
    ['odgovornost', 'pripisivost postupka i obveza da za njega odgovaraš'],
    ['deontološka etika', 'etika kojoj je polazište dužnost'],
  ],

  ciljevi: [
    ['Razlikujem etiku vrlina, konzekvencijalizam, deontologiju i diskurzivnu etiku po njihovu glavnom pitanju.', [RAZ]],
    ['Razvrstavam etičke sustave prema jasno imenovanom kriteriju i obrazlažem izbor.', [KLA]],
    ['Objašnjavam što je korist i primjenjujem taj pojam na konkretan slučaj.', [KO]],
    ['Prosuđujem tko je i za što odgovoran, uzimajući u obzir znanje, izbor i predvidljive posljedice.', [OD]],
    ['Razlikujem psihološki egoizam, etički egoizam i altruizam.', [EA]],
    ['Tumačim konzekvencijalizam i utilitarizam te vrednujem prigovore.', [KU]],
    ['Primjenjujem Benthamova mjerila ugode i boli.', [BE]],
    ['Objašnjavam Millovo razlikovanje viših i nižih užitaka i uspoređujem ga s Benthamom.', [MI]],
  ],
}

export default poglavlje
