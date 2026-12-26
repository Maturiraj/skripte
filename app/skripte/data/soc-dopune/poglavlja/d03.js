// S-D03 · Norme, vrijednosti, simboli, rituali i supkulture.
// Tekst, primjeri i zadatci su autorski.
const poglavlje = {
  broj: 3,
  oznaka: 'S-D03',
  naslov: 'Norme, vrijednosti, simboli, rituali i supkulture',
  uvod: 'Zašto se u jednoj kući obuća izuva na ulazu, a u drugoj ne? Zašto ista boja negdje znači slavlje, a drugdje žalost? U ovom poglavlju učiš kako su vrijednosti povezane s normama i kako sustavno usporediti norme, vrijednosti, simbole, rituale i supkulture.',
  trajanje: '60 min',

  dijagnostika: [
    { q: 'Što je od navedenoga vrijednost, a ne norma?', o: ['poštenje', 'ne prepisuj na ispitu', 'ustupi mjesto starijoj osobi', 'vrati posuđenu stvar'], t: 0, exp: 'Vrijednost je opća ideja o tome što je dobro i poželjno. Ostalo su pravila koja govore kako postupiti.', lekcija: 'povezanost' },
    { q: 'Što treba usporediti da bi usporedba normi dvaju društava bila sociološka?', o: ['koje je od tih pravila bolje i naprednije', 'koliko su oba pravila slična našima', 'pravilo, vrijednost iza njega, sankciju i kontekst', 'koliko zakona o tome ima svako od njih'], t: 2, exp: 'Usporedba po istim kriterijima pokazuje sličnosti i razlike bez rangiranja društava.', lekcija: 'usporedba' },
    { q: 'Po čemu se simbol razlikuje od običnoga predmeta ili pokreta?', o: ['Uvijek je izrađen od skupocjenoga materijala.', 'Predstavlja značenje koje mu daju ljudi.', 'Ima isto značenje u svim društvima.', 'Koristi se samo u vjerskim obredima.'], t: 1, exp: 'Značenje simbola nije u samoj stvari, nego u dogovoru i navici skupine.', lekcija: 'simboli' },
    { q: 'Što je ritual?', o: ['svaka radnja koju netko ponavlja sam od sebe', 'pisano pravilo za čije kršenje slijedi kazna', 'predmet koji predstavlja neku zajednicu', 'ustaljen niz radnji sa simboličnim značenjem'], t: 3, exp: 'Ritual se izvodi na propisan ili uobičajen način i govori nešto o zajednici i njezinim vrijednostima.', lekcija: 'simboli' },
    { q: 'Koja skupina najbolje odgovara pojmu supkulture?', o: ['skejteri sa svojim govorom, stilom i pravilima', 'slučajni putnici koji se voze istim jutarnjim tramvajem', 'svi stanovnici jedne države s istim državljanstvom', 'ljudi rođeni istoga dana u različitim gradovima'], t: 0, exp: 'Supkultura je skupina unutar šire kulture koja dijeli prepoznatljive vrijednosti, norme i simbole.', lekcija: 'supkulture' },
  ],

  lekcije: [
    {
      id: 'povezanost',
      naslov: 'Kako su vrijednosti i norme povezane',
      pokriva: ['SOC-11-002'],
      blokovi: [
        { p: '**Vrijednosti** su opće ideje o tome što je dobro, važno i poželjno, primjerice zdravlje, sloboda ili poštovanje. **Norme** su pravila koja govore kako se u određenoj situaciji treba ili ne smije ponašati. Vrijednost daje razlog, a norma ga pretvara u postupak.' },
        { p: 'Lanac izgleda ovako: **vrijednost → norma → ponašanje → sankcija**. Ako cijenimo zdravlje, nastaje pravilo da se u zatvorenim javnim prostorima ne puši. Tko ga poštuje, ne izaziva reakciju. Tko ga prekrši, može dobiti opomenu ili novčanu kaznu. **Sankcija** je reakcija okoline na ponašanje, pozitivna (pohvala, nagrada) ili negativna (prijekor, kazna).' },
        { tablica: { zaglavlje: ['Vrsta norme', 'Primjer', 'Uobičajena reakcija na kršenje'], redci: [
          ['običaj', 'čestitati prijatelju rođendan', 'blaga, neformalna: čuđenje ili lagana zamjerka'],
          ['moralna norma', 'ne iznevjeriti povjerenje', 'snažna osuda okoline, gubitak ugleda'],
          ['pravna norma (zakon)', 'ne krasti', 'formalna sankcija koju izriče ovlaštena ustanova'],
        ] } },
        { p: 'Veza nije „jedna vrijednost, jedna norma”. Iz vrijednosti **poštovanje** slijedi više normi: pozdraviti, ne prekidati sugovornika, ne ismijavati tuđa uvjerenja. Jedna norma može počivati na više vrijednosti: zabrana prepisivanja štiti i poštenje i pravednost prema drugim učenicima.' },
        { p: 'Vrijednosti se mogu i **sukobiti**. Prijateljica te moli da joj na ispitu pokažeš odgovore. Solidarnost govori „pomozi”, a poštenje „nemoj”. Norma tada pokazuje kojoj vrijednosti zajednica u toj situaciji daje prednost. Kad se vrijednosti u društvu promijene, mijenjaju se i norme, ali ne uvijek istom brzinom. Neko se pravilo može još dugo poštivati iz navike, iako razlog za nj više ne uvjerava.' },
        { primjer: {
          id: 'pr-povezanost', pokriva: ['SOC-11-002'],
          q: 'Zamišljeni primjer: razred se dogovori da se tijekom tuđega izlaganja ne gleda u mobitel. Onaj tko to prekrši izazove nezadovoljne poglede. Pokaži povezanost vrijednosti, norme i sankcije.',
          koraci: ['Pronađi pravilo: dok netko izlaže, ne gleda se u mobitel. To je norma.', 'Pitaj zašto pravilo postoji: da se izlagaču pokaže pažnja i uvažavanje. Vrijednost je poštovanje.', 'Pronađi reakciju na kršenje: nezadovoljni pogledi. To je neformalna negativna sankcija.'],
          odgovor: 'Vrijednost poštovanja opravdava normu o mobitelu, a neformalna sankcija potiče učenike da je poštuju. Tako norma štiti vrijednost u svakodnevnom ponašanju.',
        } },
        { greske: ['„Norma i vrijednost su isto.” Poštenje je vrijednost, a „ne prepisuj” norma koja iz nje slijedi.', '„Norme su samo zakoni.” Većina svakodnevnih normi nije zapisana, a ipak se provodi neformalnim sankcijama.'] },
        { provjera: { q: 'Koji niz ispravno ide od vrijednosti prema sankciji?', o: ['globa → zabrana buke → mir', 'mir → zabrana noćne buke → globa', 'zabrana buke → mir → globa', 'globa → mir → zabrana buke'], t: 1, exp: 'Mir i odmor su vrijednost, zabrana noćne buke norma, a globa sankcija za njezino kršenje.' } },
      ],
    },
    {
      id: 'usporedba',
      naslov: 'Norme i vrijednosti različitih društava',
      pokriva: ['SOC-09-010'],
      blokovi: [
        { p: 'Usporediti ne znači samo nabrojiti zanimljivosti niti presuditi tko je u pravu. Sustavna usporedba oba društva promatra po **istim kriterijima**: što je pravilo, koju vrijednost izražava, kako okolina reagira na kršenje i u kojim okolnostima vrijedi. Zatim se izriče barem jedna sličnost i jedna razlika.' },
        { p: 'Različite norme mogu izražavati **istu vrijednost**: u jednom se društvu poštovanje pokazuje naklonom, a u drugom rukovanjem. Vrijedi i obrnuto: naizgled ista norma može počivati na različitim razlozima. Zato se iz samoga ponašanja ne smije odmah zaključiti što ljudi cijene.' },
        { usporedba: { zaglavlje: ['Kriterij', 'Ulazak u dom u Japanu', 'Ulazak u dom u mnogim hrvatskim obiteljima'], redci: [
          ['norma', 'vanjska obuća izuva se na ulazu; očekivanje je vrlo čvrsto', 'običaji se razlikuju: negdje se gost izuva, a negdje mu domaćin kaže da ne mora'],
          ['vrijednosti', 'čistoća i obzir prema domaćinu', 'čistoća, ali i gostoljubivost, da se gost osjeća slobodno'],
          ['kršenje', 'ozbiljan propust koji domaćinu može biti vrlo neugodan', 'ovisi o kućanstvu, od zanemarivanja do blage zamjerke'],
          ['sličnost', 'gost se prilagođava pravilima doma', 'gost se prilagođava pravilima doma'],
        ] } },
        { p: 'Ni jedno društvo nije jedinstveno. Norme se razlikuju prema naraštaju, kraju, vjeri ili društvenoj skupini, pa je bolje reći „često” ili „u mnogim obiteljima” nego „svi”. Usporediti se mogu i dva razdoblja istoga društva, primjerice nekadašnja i današnja očekivanja o tome kako se djeca obraćaju roditeljima.' },
        { p: '**Etnocentrizam** procjenjuje druge prema mjerilima vlastite kulture. **Kulturni relativizam** nastoji postupak razumjeti u njegovu kontekstu. Razumjeti pritom ne znači nužno odobravati.' },
        { primjer: {
          id: 'pr-usporedba', pokriva: ['SOC-09-010'],
          q: 'Dva su zamišljena društva. U društvu A odluke o imanju donosi najstarija osoba, a mlađi joj ne proturječe javno. U društvu B svi punoljetni članovi obitelji raspravljaju i glasaju. Usporedi norme i vrijednosti.',
          koraci: ['Norme: u A odlučuje najstarija osoba i javno se ne proturječi, u B se raspravlja i glasa.', 'Vrijednosti: A naglašava poštovanje starijih, iskustvo i slogu, B ravnopravnost i osobni glas.', 'Sličnost: oba imaju pravilo za donošenje zajedničke odluke i urednu obiteljsku suradnju.', 'Razlika: ovlast u A ovisi o dobi, a u B pripada svim punoljetnima.'],
          odgovor: 'Oba društva uređuju zajedničko odlučivanje, ali A to čini normom pokornosti starijima, koja izražava poštovanje dobi i iskustva, a B normom rasprave i glasanja, koja izražava ravnopravnost.',
        } },
        { izvor: { naslov: 'Iz dnevnika učenice na razmjeni', podrijetlo: 'Izmišljeni tekst za vježbu; osobe, mjesta i podatci nisu stvarni.', tekst: '„Kod obitelji domaćina nitko ne počinje jesti dok baka ne sjedne. Kod kuće jede tko prvi dođe. Prvo sam pomislila da su ovdje strogi, a onda mi je domaćica rekla da tako pokazuju koliko im je baka važna.”', pitanja: [['Koju normu i koju vrijednost tekst opisuje?', 'Norma: ne počinje se jesti dok baka ne sjedne. Vrijednost: poštovanje prema starijoj članici obitelji.'], ['Kako se mijenja učeničina procjena?', 'Najprije sudi prema navikama od kuće, a nakon objašnjenja razumije pravilo u njegovu kontekstu.']] } },
        { savjet: ['Okvir za odgovor', 'U oba društva … (sličnost). U prvome je norma … jer se cijeni …, a u drugome … jer se cijeni … (razlika).'] },
        { greske: ['„Njihova je kultura zaostala jer to rade drukčije.” To je etnocentrička procjena, a ne usporedba.', 'Opisati prvo društvo po normama, a drugo po vrijednostima. Oba treba usporediti po istim kriterijima.'] },
        { provjera: { q: 'U Japanu napojnica u restoranu nije uobičajena, a u SAD-u se očekuje. Koji je zaključak opravdan?', o: ['Japanci ne cijene dobru uslugu.', 'Amerikanci više poštuju konobare.', 'Norme o zahvali za uslugu razlikuju se.', 'Jedno je društvo pristojnije od drugoga.'], t: 2, exp: 'Iz razlike u normi ne slijedi da jedno društvo ne cijeni uslugu ni ljude koji je pružaju. Poštovanje i zahvalnost mogu se iskazivati na drukčije načine.' } },
      ],
    },
    {
      id: 'simboli',
      naslov: 'Simboli i rituali različitih društava',
      pokriva: ['SOC-10-002'],
      blokovi: [
        { p: '**Simbol** je riječ, predmet, pokret, boja ili slika koja predstavlja neko značenje koje dijele pripadnici skupine. Zastava je komad tkanine, ali može predstavljati državu i pripadnost. **Ritual** (obred) je ustaljen niz radnji sa simboličnim značenjem, koji se izvodi u određenim prilikama i na uobičajen način. Rituali se služe simbolima: pri vjenčanju u mnogim se društvima razmjenjuje prstenje.' },
        { p: 'Ritual nije isto što i navika. Kava svako jutro može biti samo navika. Ako se obitelj svake godine na isti dan okupi i nazdravi u spomen na pretka, radnja ima zajedničko značenje i postaje ritual. Ritual ne mora biti vjerski: tu su svečana dodjela diploma, minuta šutnje ili navijačka pjesma prije utakmice.' },
        { autor: { ime: 'Émile Durkheim', razdoblje: '1858.–1917.', djelo: '*Elementarni oblici religijskoga života* (1912.)', teza: 'Zajednički obredi učvršćuju **solidarnost** skupine.', pojmovi: ['obred', 'solidarnost'] } },
        { p: 'Isti simbol ili pokret ne mora svugdje značiti isto. Crna je boja žalosti u velikom dijelu Europe, a u Kini se uz žalost tradicionalno veže bijela. Kimanje glavom u Hrvatskoj znači „da”, dok u Bugarskoj pokreti za „da” i „ne” tradicionalno idu gotovo obrnuto.' },
        { p: '**Obredi prijelaza** obilježavaju promjenu društvenoga položaja, primjerice rođenje, odrastanje, vjenčanje i smrt.' },
        { autor: { ime: 'Arnold van Gennep', razdoblje: '1873.–1957.', djelo: '*Obredi prijelaza* (1909.)', teza: 'Obredi prijelaza imaju tri faze: **odvajanje** od prijašnjega položaja, **prijelaznu fazu** („na pragu”, ni staro ni novo) i **ponovno uključivanje** s novim položajem.', pojmovi: ['odvajanje', 'prijelazna faza', 'uključivanje'] } },
        { tablica: { zaglavlje: ['Obred', 'Gdje i kada', 'Simboli i radnje', 'Značenje'], redci: [
          ['bar micva i bat micva', 'židovske zajednice; dječaci s 13, djevojčice s 12 ili 13 godina', 'u mnogim zajednicama čitanje iz svetoga teksta i obiteljsko slavlje', 'preuzimanje vjerske odgovornosti'],
          ['quinceañera', 'dio Latinske Amerike; 15. rođendan djevojke', 'svečana haljina, ples, često i vjerski blagoslov', 'prijelaz iz djetinjstva u mladost'],
          ['Dan punoljetnosti (Seijin no hi)', 'Japan; drugi ponedjeljak u siječnju', 'svečana odjeća, često kimono, i lokalna svečanost', 'primanje među odrasle'],
          ['maturalna zabava', 'Hrvatska; završni razred srednje škole', 'svečana odjeća, ples, fotografije razreda', 'oproštaj od škole i ulazak u novo razdoblje'],
        ] } },
        { primjer: {
          id: 'pr-rituali', pokriva: ['SOC-10-002'],
          q: 'Usporedi quinceañeru i japanski Dan punoljetnosti: navedi sličnost, razliku i ulogu simbola.',
          koraci: ['Zajednički kriterij 1, svrha: oba obreda obilježavaju odrastanje.', 'Kriterij 2, tko sudjeluje: quinceañera je obiteljsko slavlje jedne djevojke, a japanska svečanost javno okuplja cijelo godište mladih žena i muškaraca.', 'Kriterij 3, dob i simboli: prva se veže uz 15. rođendan i svečanu haljinu, druga uz određeni dan u godini i često kimono.'],
          odgovor: 'Sličnost je javno obilježavanje prijelaza prema odraslosti, uz svečanu odjeću kao simbol posebne prigode. Razlika je u tome što quinceañera slavi pojedinku u krugu obitelji i prijatelja, a japanski obred cijelo godište u lokalnoj zajednici.',
        } },
        { greske: ['„Simbol ima svoje prirodno značenje.” Značenje mu pridaju ljudi, pa se razlikuje među društvima i mijenja s vremenom.', '„Rituali postoje samo u religiji i tradicionalnim društvima.” Obilježavaju i školu, sport, državu i obitelj u suvremenim društvima.'] },
        { provjera: { q: 'Nova članica zbora prolazi probno razdoblje: više nije samo publika, a još nije punopravna članica. Koja je to faza obreda prijelaza?', o: ['odvajanje', 'ponovno uključivanje', 'sankcioniranje', 'prijelazna faza'], t: 3, exp: 'Osoba je „na pragu”: napustila je prijašnji položaj, ali novi još nije potpuno stekla.' } },
      ],
    },
    {
      id: 'supkulture',
      naslov: 'Kako usporediti supkulture',
      pokriva: ['SOC-10-003'],
      blokovi: [
        { p: '**Supkultura** je skupina unutar šire kulture čiji pripadnici dijele prepoznatljive vrijednosti, norme, simbole i načine druženja. Uglavnom i dalje sudjeluju u širem društvu. **Kontrakultura** izričito odbacuje važne dominantne vrijednosti i nudi drukčije, primjerice hipijevski pokret 1960-ih sa zagovaranjem mira i zajedničkoga života.' },
        { p: 'Supkulture ne treba samo nabrojiti. Usporedi ih po istim kriterijima: **što cijene**, koja **pravila** vrijede među članovima, kojim se **simbolima** prepoznaju, koje **rituale** imaju i kakav je njihov **odnos prema široj kulturi**.' },
        { usporedba: { zaglavlje: ['Kriterij (tipičan, pojednostavljen opis)', 'Skejteri', 'Ljubitelji cosplaya', 'Navijačke skupine'], redci: [
          ['vrijednosti', 'vještina, upornost, sloboda izraza', 'kreativnost, izrada i uživljavanje u lik', 'odanost klubu, zajedništvo'],
          ['pravila', 'čeka se red; tuđi se pokušaj poštuje', 'za fotografiranje drugoga traži se dopuštenje', 'podržava se svoje i u porazu'],
          ['simboli', 'daska, odjeća, žargon', 'kostimi likova', 'boje, šalovi, grb'],
          ['rituali', 'okupljanja na istome mjestu, slavljenje uspjelog trika', 'susreti i revije kostima', 'zajednički odlazak na utakmicu i pjevanje'],
          ['odnos prema široj kulturi', 'vlastiti stil; sport je ušao i na Olimpijske igre', 'dio popularne kulture s vlastitim događajima', 'dijele ljubav prema sportu; dio skupina sukobljava se s vlastima ili protivnicima'],
        ] } },
        { p: 'Opis vrijedi za skupinu, a ne za svaku osobu. Članovi se razlikuju, a netko može istodobno pripadati u više supkultura. Supkultura nije isto što i devijantnost: najveći dio njezinih aktivnosti ne krši zakone. Granica supkulture i kontrakulture ovisi o odnosu prema dominantnim vrijednostima, a ne o neobičnoj odjeći. Punk se, primjerice, u sociologiji često opisuje kao supkultura, a zbog otvorenoga odbacivanja konformizma i potrošačkoga društva neke se njegove struje smatraju kontrakulturnima.' },
        { primjer: {
          id: 'pr-supkulture', pokriva: ['SOC-10-003'],
          q: 'Zamišljene skupine: „Vrtlari s krova” vikendom uzgajaju povrće, razmjenjuju sjeme i cijene strpljenje. „Noćni trkači” trče utorkom navečer, nose reflektirajuće trake i nikoga ne ostavljaju zadnjeg. Usporedi ih kao supkulture.',
          koraci: ['Vrijednosti: vrtlari cijene strpljenje i samostalan uzgoj, trkači izdržljivost i solidarnost.', 'Norme i rituali: vrtlari razmjenjuju sjeme, a trkači se sastaju utorkom i čekaju najsporije.', 'Simboli: sjeme i vrtni alat naspram reflektirajućih traka.', 'Odnos prema široj kulturi: nijedna skupina prema opisu ne odbacuje dominantne vrijednosti.'],
          odgovor: 'Obje skupine grade zajedništvo redovitim susretima i imaju prepoznatljive simbole. Razlikuju se po glavnim vrijednostima, pravilima i aktivnostima. Prema opisu to nisu kontrakulture.',
        } },
        { kljuc: ['Pitanje za razlikovanje', 'Ima li skupina samo **posebnosti** unutar šire kulture ili se **suprotstavlja** njezinim važnim vrijednostima? Neobičan izgled sam po sebi nije dovoljan.'] },
        { provjera: { q: 'Koja rečenica doista uspoređuje dvije supkulture?', o: ['Skejteri i cosplayeri primjeri su supkultura.', 'Skejteri cijene vještinu vožnje, a cosplayeri izradu kostima.', 'Skejteri imaju daske, žargon i mjesta okupljanja.', 'Cosplayeri su meni zanimljiviji od skejtera.'], t: 1, exp: 'Usporedba stavlja obje skupine uz isti kriterij, ovdje uz ono što cijene. Popis, opis jedne skupine i osobni dojam to ne čine.' } },
      ],
    },
  ],

  kartice: [
    ['vrijednost', 'opća ideja o tome što je dobro, važno i poželjno'],
    ['norma', 'pravilo ponašanja u određenoj situaciji'],
    ['sankcija', 'reakcija na ponašanje: nagrada ili kazna, formalna ili neformalna'],
    ['povezanost vrijednosti i normi', 'vrijednost daje razlog, norma ga pretvara u pravilo, a sankcija potiče poštivanje'],
    ['kriteriji usporedbe normi', 'pravilo, vrijednost, sankcija, kontekst; zatim sličnost i razlika'],
    ['kulturni relativizam', 'razumijevanje postupka u njegovu kulturnom kontekstu'],
    ['simbol', 'nositelj značenja koje dijele pripadnici skupine'],
    ['ritual', 'ustaljen niz radnji sa simboličnim značenjem'],
    ['obred prijelaza', 'ritual koji obilježava promjenu društvenoga položaja'],
    ['tri faze po van Gennepu', 'odvajanje, prijelazna faza, ponovno uključivanje'],
    ['supkultura', 'skupina unutar šire kulture s vlastitim vrijednostima, normama i simbolima'],
    ['kontrakultura', 'skupina koja odbacuje važne dominantne vrijednosti i nudi druge'],
  ],

  vjezbe: [
    {
      id: 'v-pojmovi', vrsta: 'razvrstaj', naslov: 'Vrijednost, norma ili sankcija?', pokriva: ['SOC-11-002'],
      q: 'Razvrstaj primjere.',
      skupine: ['vrijednost', 'norma', 'sankcija'],
      stavke: [
        ['sigurnost', 0, 'To je opća ideja o onome što je važno, bez upute za postupanje.'],
        ['u prometu veži pojas', 1, 'Pravilo koje vrijednost sigurnosti pretvara u postupak.'],
        ['novčana kazna za nevezan pojas', 2, 'Formalna negativna reakcija na kršenje norme.'],
        ['pohvala učeniku koji je vratio nađeni novčanik', 2, 'Sankcija može biti i pozitivna, a ovdje nagrađuje pošten postupak.'],
        ['ne upadaj drugome u riječ', 1, 'Pravilo ponašanja koje proizlazi iz poštovanja.'],
        ['solidarnost', 0, 'Opća ideja o tome da je dobro pomagati i držati zajedno.'],
      ],
    },
    {
      id: 'v-povezanost', vrsta: 'otvoreni', naslov: 'Kad se vrijednosti sukobe', pokriva: ['SOC-11-002'],
      q: 'Zamišljena situacija: prijatelj te zamoli da nastavnici kažeš da ste zajedno radili na projektu, iako on nije sudjelovao. Objasni povezanost vrijednosti i normi na tom primjeru i navedi moguću sankciju.',
      kriteriji: ['Navedene su dvije vrijednosti u sukobu, primjerice prijateljska solidarnost i poštenje.', 'Uz vrijednost je navedena norma koja iz nje slijedi.', 'Navedena je moguća sankcija za kršenje neke od tih normi.'],
      ogledni: 'Solidarnost vodi do norme „pomozi prijatelju”, a poštenje do norme „ne laži o tome tko je radio”. Ako slažem i to se otkrije, nastavnica može sniziti ocjenu ili me opomenuti. Ako odbijem, prijatelj mi može zamjeriti, što je neformalna sankcija.',
    },
    {
      id: 'v-usporedba', vrsta: 'otvoreni', naslov: 'Usporedi dva društva', pokriva: ['SOC-09-010'],
      q: 'Zamišljeni primjer: u društvu A od gosta se očekuje da pojede sve s tanjura, jer ostavljena hrana vrijeđa domaćina. U društvu B od gosta se očekuje da ostavi malo, jer prazan tanjur znači da mu nisu dali dovoljno. Usporedi norme i vrijednosti tih društava.',
      kriteriji: ['Jasno su uspoređene obje norme o hrani na tanjuru.', 'Navedena je barem jedna sličnost, primjerice da oba pravila izražavaju obzir prema domaćinu.', 'Objašnjena je razlika u tome kako se taj obzir pokazuje, bez vrednovanja društava.'],
      ogledni: 'U oba društva norma o jelu izražava poštovanje prema domaćinu i gostoljubivost. Razlikuju se po postupku: u A se zahvalnost za trud pokazuje praznim tanjurom, a u B ostatak pokazuje da je domaćin bio izdašan.',
    },
    {
      id: 'v-pravila', vrsta: 'razvrstaj', naslov: 'Ista vrijednost ili različite?', pokriva: ['SOC-09-010', 'SOC-11-002'],
      q: 'Za svaki par normi iz zamišljenih društava odredi što opis pokazuje.',
      skupine: ['ista vrijednost, različite norme', 'različite vrijednosti, različite norme'],
      stavke: [
        ['jedni iz poštovanja prema starijima ustaju, a drugi iz istoga razloga sjednu niže od njih', 0, 'Postupci su različiti, ali oba izražavaju poštovanje prema starijima.'],
        ['jedni traže točan dolazak jer cijene učinkovitost, drugi opušten jer cijene neprekinut razgovor', 1, 'Opis navodi dva različita razloga: učinkovitost i odnose među ljudima.'],
        ['jedni darom, a drugi pomoći u kući pokazuju zahvalnost domaćinu', 0, 'Zahvalnost je zajednička, a razlikuje se način iskazivanja.'],
        ['jedni nasljedstvo daju najstarijem radi očuvanja imanja, drugi ga dijele jednako radi ravnopravnosti', 1, 'Očuvanje cjelovitog imanja i ravnopravnost djece različite su vrijednosti.'],
      ],
    },
    {
      id: 'v-faze', vrsta: 'poredaj', naslov: 'Obred prijelaza u zamišljenoj družini', pokriva: ['SOC-10-002'],
      q: 'Poredaj korake primanja u zamišljenu planinarsku družinu.',
      niz: ['kandidatkinja napušta skupinu posjetitelja i odlazi s vodičima', 'tijekom probnog uspona još nije ni gošća ni članica', 'na vrhu dobiva maramu i družina je pozdravlja kao članicu'],
      exp: 'To su odvajanje, prijelazna faza i ponovno uključivanje. Marama je simbol novoga položaja.',
    },
    {
      id: 'v-simboli', vrsta: 'otvoreni', naslov: 'Dva obreda, dva skupa simbola', pokriva: ['SOC-10-002'],
      q: 'Zamišljeni primjer: u selu A punoljetnost se slavi sadnjom stabla uz cijelo selo, a u selu B mlada osoba dobije obiteljski ključ na večeri s najbližima. Usporedi simbole i rituale.',
      kriteriji: ['Navedena je sličnost: oba obreda obilježavaju novi, odrasli položaj.', 'Uspoređeno je značenje simbola, stabla i ključa.', 'Navedena je razlika u sudionicima ili načinu izvođenja.'],
      ogledni: 'Oba su obreda prijelaza i javljaju okolini da je osoba odrasla. Stablo može značiti rast i doprinos zajednici, a ključ povjerenje i odgovornost za dom. U selu A obred je javan, a u B obiteljski.',
    },
    {
      id: 'v-supkulture', vrsta: 'otvoreni', naslov: 'Usporedi supkulture', pokriva: ['SOC-10-003'],
      q: 'Odaberi dvije supkulture koje poznaješ ili one iz tablice. Usporedi ih po vrijednostima, simbolima i odnosu prema široj kulturi.',
      kriteriji: ['Uspoređene su vrijednosti objiju supkultura.', 'Uspoređeni su simboli objiju supkultura.', 'Opisan je odnos objiju prema široj kulturi, uz barem jednu sličnost i jednu razliku.'],
      ogledni: 'Skejteri ponajprije cijene vještinu i upornost, a cosplayeri kreativnost. Prepoznaju se po daskama i odjeći, odnosno po kostimima likova. Obje skupine imaju vlastita okupljanja, a uobičajeno ne odbacuju dominantne vrijednosti, pa su supkulture. Skejtanje je više sport, a cosplay dio popularne kulture.',
    },
    {
      id: 'v-odnos', vrsta: 'razvrstaj', naslov: 'Supkultura ili kontrakultura?', pokriva: ['SOC-10-003'],
      q: 'Razvrstaj zamišljene skupine i poznati primjer prema odnosu s dominantnom kulturom.',
      skupine: ['supkultura', 'kontrakultura'],
      stavke: [
        ['ljubitelji starih bicikala s vlastitim žargonom i susretima, koji inače žive kao i drugi', 0, 'Imaju posebnosti, ali ne odbacuju dominantne vrijednosti.'],
        ['zajednica koja odbacuje privatno vlasništvo i natjecanje te živi po suprotnim pravilima', 1, 'Izričito se suprotstavlja važnim vrijednostima i nudi druge.'],
        ['hipiji koji 1960-ih odbacuju rat i potrošački način života i zagovaraju drukčiji', 1, 'Pokret se suprotstavljao dominantnim vrijednostima i nudio zamjenske.'],
        ['igrači društvenih igara koji se sastaju petkom i tamno se odijevaju', 0, 'Odjeća i redoviti susreti ne znače suprotstavljanje društvu.'],
      ],
    },
  ],

  kviz: [
    { pokriva: ['SOC-11-002'], q: 'Koja tvrdnja najbolje opisuje povezanost normi i vrijednosti?', o: ['Norme pretvaraju vrijednosti u pravila ponašanja.', 'Vrijednosti su kazne za kršenje društvenih normi.', 'Norme i vrijednosti nastaju posve neovisno.', 'Vrijednosti vrijede samo ako su zapisane u zakonu.'], t: 0, exp: 'Vrijednost određuje što je poželjno, a norma kako se prema tome postupa.' },
    { pokriva: ['SOC-11-002'], q: 'Škola zabranjuje snimanje drugih bez pristanka. Koju vrijednost ta norma ponajprije štiti?', o: ['štedljivost', 'natjecanje', 'privatnost', 'točnost'], t: 2, exp: 'Pravilo štiti pravo osobe da odlučuje hoće li biti snimljena.' },
    { pokriva: ['SOC-11-002'], q: 'Što pokazuje primjer učenika koji bira između pomaganja prijatelju i poštenja na ispitu?', o: ['Vrijednosti nemaju utjecaja na norme.', 'Vrijednosti se mogu međusobno sukobiti.', 'Svaka norma proizlazi iz zakona.', 'Sankcije uklanjaju sve sukobe.'], t: 1, exp: 'Dvije vrijednosti upućuju na različite postupke, pa treba odlučiti kojoj dati prednost.' },
    { pokriva: ['SOC-09-010'], q: 'U društvu A sugovornika se gleda u oči, a u društvu B mlađi iz poštovanja spuštaju pogled. Koji je zaključak opravdan?', o: ['U društvu B mladi ne poštuju starije.', 'Društvo A otvorenije je i zato bolje.', 'Društva nemaju nijednu istu vrijednost.', 'Poštovanje se može izražavati različitim normama.'], t: 3, exp: 'Spušten pogled u B izraz je poštovanja. Njegovo se značenje ne smije tumačiti mjerilima društva A.' },
    { pokriva: ['SOC-09-010'], q: 'Koji par podataka omogućuje usporedbu vrijednosti dvaju društava?', o: ['A cijeni samostalnost, a B zajedništvo obitelji.', 'A ima mnogo gradova, a B cijeni zajedništvo.', 'A cijeni samostalnost, a B ima toplu klimu.', 'A ima više stanovnika, a B veću površinu.'], t: 0, exp: 'Oba podatka odnose se na isti kriterij, ono što se u društvu cijeni.' },
    { pokriva: ['SOC-09-010'], q: 'Istraživačica nastoji razumjeti nepoznat pogrebni običaj prema značenju koje ima za zajednicu. Kojim se pristupom služi?', o: ['etnocentričnim pristupom', 'pristupom kulturnoga šoka', 'kulturnim relativizmom', 'formalnim sankcioniranjem'], t: 2, exp: 'Kulturni relativizam postupak tumači u njegovu kontekstu, a ne mjerilima promatrača.' },
    { pokriva: ['SOC-10-002'], q: 'Što pokazuje razlika između crne i bijele kao boje žalosti?', o: ['Boje imaju prirodno i stalno značenje.', 'Značenje simbola ovisi o društvu.', 'Žalost postoji samo u jednom društvu.', 'Simboli ne mogu biti boje.'], t: 1, exp: 'Ista se ideja može izražavati različitim simbolima, jer im značenje daju ljudi.' },
    { pokriva: ['SOC-10-002'], q: 'Što je zajedničko bar micvi i japanskom Danu punoljetnosti?', o: ['Oba se slave istoga dana u godini.', 'Oba su državni blagdani u istoj zemlji.', 'Oba uključuju isti sveti tekst.', 'Oba obilježavaju prijelaz prema odraslosti.'], t: 3, exp: 'Obredi se razlikuju po dobi, simbolima i sudionicima, ali oba obilježavaju novi položaj mlade osobe.' },
    { pokriva: ['SOC-10-002'], q: 'Koji je od ovih primjera ritual?', o: ['grb otisnut na školskoj majici', 'pravilo da se u knjižnici ne viče', 'zajednička minuta šutnje u spomen', 'nasumično kretanje ljudi na trgu'], t: 2, exp: 'To je ustaljena radnja sa zajedničkim značenjem. Grb je simbol, a tišina u knjižnici norma.' },
    { pokriva: ['SOC-10-003'], q: 'Po čemu se kontrakultura razlikuje od supkulture?', o: ['Odbacuje važne dominantne vrijednosti.', 'Uvijek ima manje članova od supkulture.', 'Nema vlastite simbole ni pravila.', 'Okuplja isključivo maloljetne osobe.'], t: 0, exp: 'Ključan je odnos prema dominantnoj kulturi, a ne veličina ni dob članova.' },
    { pokriva: ['SOC-10-003'], q: 'Dvije glazbene supkulture imaju koncerte kao mjesto okupljanja, ali jedna njeguje vlastitu izradu odjeće, a druga skupe marke. Što je točno?', o: ['Nemaju nikakvih sličnosti.', 'Slične su po okupljanju, a razlikuju se po stilu.', 'Obje su nužno kontrakulture.', 'Razlikuju se samo po mjestu okupljanja.'], t: 1, exp: 'Usporedba navodi i ono što je zajedničko i ono po čemu se skupine razlikuju.' },
    { pokriva: ['SOC-10-003'], q: 'Skupina ima neobičan stil i vlastiti žargon, ali podržava dominantne vrijednosti. Kako ju je najtočnije odrediti?', o: ['kao kontrakulturu', 'kao devijantnu skupinu', 'kao zasebno društvo', 'kao supkulturu'], t: 3, exp: 'Posebni stil i jezik upućuju na supkulturu, a bez odbacivanja vrijednosti nema kontrakulture.' },
  ],

  sazetak: [
    ['vrijednosti i norme', 'vrijednost je razlog, norma pravilo, sankcija reakcija; vrijednosti se mogu i sukobiti'],
    ['usporedba društava', 'isti kriteriji za oba, barem jedna sličnost i razlika, bez rangiranja'],
    ['simboli', 'značenje im daje skupina i ono se razlikuje među društvima'],
    ['rituali', 'ustaljene radnje sa značenjem; obredi prijelaza imaju tri faze'],
    ['supkulture', 'uspoređuju se po vrijednostima, pravilima, simbolima, ritualima i odnosu prema široj kulturi'],
    ['kontrakultura', 'suprotstavlja se važnim dominantnim vrijednostima'],
  ],

  ciljevi: [
    ['Opisati na primjeru kako su norme povezane s vrijednostima.', ['SOC-11-002']],
    ['Usporediti norme i vrijednosti različitih društava po istim kriterijima.', ['SOC-09-010']],
    ['Usporediti simbole i rituale različitih društava.', ['SOC-10-002']],
    ['Usporediti različite supkulture i razlikovati ih od kontrakultura.', ['SOC-10-003']],
  ],
}

export default poglavlje
