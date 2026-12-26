// F08 · Skepticizam i granice spoznaje. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri, zadatci i zamišljeni likovi su autorski.
const SK = '2/skepticizam-i-skepticka-skola'
const SO = '2/solipsizam'
const BE = '2/berkeley'
const HU = '2/hume'
const UZ = '2/nacelo-uzrocnosti'
const KA = '2/kant-kriticizam-i-kopernikanski-obrat'
const SU = '2/analiticki-i-sinteticki-sudovi'

const poglavlje = {
  broj: 8,
  oznaka: 'F08',
  naslov: 'Skepticizam i granice spoznaje',
  uvod: 'Možeš li biti siguran da je svijet onakav kakvim ti se čini, pa čak i da uopće postoji izvan tvoje svijesti? U ovom poglavlju pratiš put od antičkih skeptika preko solipsizma, Berkeleyja i Humea do Kanta. Svaki od tih odgovora drukčije povlači granicu onoga što možemo spoznati.',
  trajanje: '100 min',

  dijagnostika: [
    { q: 'Što antički skeptik čini kad za dvije suprotne tvrdnje nađe jednako jake razloge?', o: ['Prihvaća onu koju zastupa više ljudi.', 'Zaključuje da su obje tvrdnje sigurno neistinite.', 'Suzdržava se od suda o tome koja je istinita.', 'Odabire onu koja mu je osobno draža.'], t: 2, exp: 'Skeptici takvo suzdržavanje zovu epohé. Ne tvrde da su obje strane neistinite, jer bi i to bio sud.', lekcija: 'skeptici' },
    { q: 'Što tvrdi solipsist u najstrožem smislu?', o: ['Postoji samo moja svijest i ono što je u njoj.', 'Postoje samo tvarna tijela i njihova gibanja.', 'Postoje mnoge svijesti, ali nema tvarnih tijela.', 'Postoji svijet, ali o njemu ne znamo baš ništa.'], t: 0, exp: 'Solipsizam (od latinskoga solus, sam, i ipse, sâm) priznaje samo vlastito ja. Tvrdnja da postoje i druge svijesti već nije solipsizam.', lekcija: 'svijest' },
    { q: 'Prema Berkeleyju, što znači da osjetilna stvar, primjerice stol, postoji?', o: ['da je građena od tvari koju nitko ne može opaziti', 'da je zamislio samo onaj tko je upravo gleda', 'da je ljudski razum može izvesti bez osjetila', 'da je opaža neki duh, bio on ljudski ili božanski'], t: 3, exp: 'Za osjetilne stvari vrijedi: biti znači biti opažen. Uz opaženo postoje i duhovi koji opažaju.', lekcija: 'svijest' },
    { q: 'Odakle, prema Humeu, dolazi naš osjećaj da uzrok nužno proizvodi posljedicu?', o: ['iz čistog razuma koji tu nužnost uviđa unaprijed', 'iz navike nastale opetovanim iskustvom slijeda', 'iz izravnog opažanja sile u samim predmetima', 'iz urođene ideje koju imamo prije svakog iskustva'], t: 1, exp: 'Opažamo da jedno slijedi za drugim, ne i nužnu vezu. Ponavljanje stvara naviku očekivanja.', lekcija: 'hume' },
    { q: 'Što Kant preokreće svojim „kopernikanskim obratom”?', o: ['Zemlju i Sunce zamjenjuje u svojoj teoriji prirode.', 'Razum potpuno zamjenjuje osjetilnim iskustvom.', 'Pretpostavlja da se predmeti spoznaje ravnaju prema našim moćima.', 'Pretpostavlja da um sam stvara sve stvari iz ničega.'], t: 2, exp: 'Predmet kakav spoznajemo mora se ravnati prema oblicima naše spoznaje. To ne znači da ga um stvara.', lekcija: 'kant' },
  ],

  lekcije: [
    {
      id: 'skeptici',
      naslov: 'Skepticizam i skeptička škola',
      pokriva: [SK, '2.2.1', '2.2.2'],
      blokovi: [
        { p: '**Skepticizam** je stajalište koje dovodi u pitanje mogućnost sigurnoga znanja, bilo općenito, bilo o nekom području (osjetilnom svijetu, moralu, Bogu). Grčka riječ *sképsis* znači razmatranje, istraživanje. Skeptik zato u antici nije onaj tko je odustao od pitanja, nego onaj tko i dalje istražuje jer odgovor još nije našao.' },
        { p: 'U antici se razlikuju dvije struje. **Pironovci** se pozivaju na Pirona iz Elide (4./3. st. pr. Kr.), koji nije ostavio filozofske spise; njihovo nam je učenje najpotpunije poznato iz djela Seksta Empirika. **Akademski skeptici** djelovali su u Platonovoj Akademiji; Arkezilaj i Karnead osporavali su ponajprije stoičku tvrdnju da postoje dojmovi koji jamče vlastitu istinitost.' },
        { p: 'Pironovski skeptik suprotstavlja pojave i mišljenja: kula izdaleka izgleda okrugla, izbliza četvrtasta. Kad razlozi na obje strane djeluju jednako jako, slijedi **epohé**, suzdržavanje od suda, a s njim, prema Sekstovu opisu, i **ataraksija**, duševni mir. Skeptik pritom ne poriče da mu se med čini sladak. Ne sudi o tome kakav je med po svojoj naravi.' },
        { tablica: { naslov: 'Agripinih pet načina (tropa) koji vode suzdržavanju', zaglavlje: ['Način', 'Pitanje koje skeptik postavlja'], redci: [
          ['neslaganje', 'Zašto povjerovati tebi kad se i stručnjaci oko toga spore?'],
          ['beskonačni regres', 'Čime dokazuješ svoj razlog, pa razlog za taj razlog, i tako bez kraja?'],
          ['relativnost', 'Čini li se stvar takvom svakome i u svim okolnostima?'],
          ['pretpostavka', 'Zašto bismo prihvatili polazište koje samo pretpostavljaš?'],
          ['kružno dokazivanje', 'Oslanja li se tvoj dokaz na ono što tek treba dokazati?'],
        ] } },
        { kljuc: ['Sumnja nije isto što i nijekanje', 'Rečenica „Znanje je nemoguće” sama je tvrdnja koja traži opravdanje i lako pogađa samu sebe. Pironovci je zato ne izriču kao nauk, nego se suzdržavaju. Takvim suzdržavanjem razlikuju se od **dogmatika**, to jest od onih koji drže da su istinu našli.'] },
        { p: 'Skeptička sumnja nije jednaka **metodičkoj sumnji** kakvu nalazimo u Descartesa. Descartes sumnja da bi došao do nečega sigurnoga, pa sumnju na kraju nadvladava. Antički skeptik nema unaprijed zadan izlaz. Kad tumačiš neki sustav, pitaj: je li sumnja put do sigurnosti ili mjesto na kojem se ostaje?' },
        { primjer: {
          id: 'pr-skeptik', pokriva: [SK, '2.2.1'],
          q: 'Zamišljena učenica Petra kaže: „Jedni povjesničari ovaj sukob objašnjavaju gospodarstvom, drugi vjerom. Za oboje vidim jednako dobre razloge, pa zasad ne kažem tko ima pravo.” Protumači njezin postupak iz skeptičke perspektive.',
          koraci: ['Uoči sukob mišljenja: dva objašnjenja međusobno se natječu.', 'Uoči procjenu: razlozi joj se čine jednako jakima, a to je polazište suzdržavanja.', 'Provjeri što ne tvrdi: ne kaže da su oba objašnjenja neistinita ni da se istina nikada neće moći utvrditi.'],
          odgovor: 'Petra postupa poput pironovca: suzdržava se od suda (epohé) i ostavlja istraživanje otvorenim. Od potpunog skeptika razlikovala bi se ako tako postupa samo u ovom pitanju.',
        } },
        { provjera: { q: 'Koja rečenica najbliže izražava pironovsko stajalište?', o: ['Sigurno je da nitko ništa ne može znati.', 'Sigurno je da osjetila uvijek varaju čovjeka.', 'Istinito je samo ono što razum sam dokaže.', 'Zasad ne mogu odlučiti, pa dalje istražujem.'], t: 3, exp: 'Prve tri rečenice tvrde nešto kao sigurno. Pironovac se suzdržava i nastavlja istraživati.' } },
      ],
    },
    {
      id: 'svijest',
      naslov: 'Solipsizam i Berkeley',
      pokriva: [SO, BE, '2.2.1', '2.2.2'],
      blokovi: [
        { p: 'Ako neposredno poznajem samo vlastite doživljaje, kako znam da postoji išta izvan njih? **Solipsizam** na to odgovara krajnje: postoji samo moja svijest, a drugi ljudi i stvari tek su njezini sadržaji. Korisno je razlikovati **spoznajni** solipsizam („sigurno znam samo za vlastitu svijest”) od **metafizičkoga** („ništa drugo ni ne postoji”). Prvi govori o dosegu znanja, drugi o tome što postoji.' },
        { p: 'Solipsizam je teško strogo pobiti, jer svaki dokaz koji bi mi netko ponudio solipsist može proglasiti još jednim vlastitim doživljajem. No to što ga je teško pobiti nije razlog da ga prihvatimo. Prigovara mu se, primjerice, da ne objašnjava zašto se doživljaji često protive mojoj volji i da je čudno uvjeravati druge da ne postoje.' },
        { p: 'Irski filozof **George Berkeley** (1685. – 1753.) polazi od empirizma: ono što neposredno opažamo jesu **ideje**, to jest osjetilni sadržaji poput boja, zvukova i oblika. Smatra da je pojam tvari koja bi postojala posve neovisno o svakom opažanju i stajala iza ideja neodrživ. To se stajalište zove **imaterijalizam** ili subjektivni idealizam. Za osjetilne stvari vrijedi *esse est percipi*: biti znači biti opažen.' },
        { p: 'Time Berkeley ne kaže da je stol privid. Trešnja koju vidiš, dotičeš i kušaš posve je stvarna; ona jest skup tih ideja, a ne nešto skriveno iza njih. Osim ideja postoje **duhovi** koji opažaju. Stvari ne nestaju kad zatvoriš oči jer ih stalno opaža Bog, koji je i izvor reda među našim idejama.' },
        { kljuc: ['Berkeley nije solipsist', 'Priznaje **tvoju svijest, druge duhove i Boga**. Poriče samo tvar neovisnu o svakom duhu. Kritičari ipak pitaju može li on, polazeći od vlastitih ideja, dovoljno dobro opravdati postojanje drugih umova. To je prigovor, a ne njegovo stajalište.'] },
        { tablica: { zaglavlje: ['Pitanje', 'Metafizički solipsist', 'Berkeley'], redci: [
          ['Postoji li moja svijest?', 'da', 'da'],
          ['Postoje li druge svijesti?', 'ne', 'da, konačni duhovi i Bog'],
          ['Postoji li tvar neovisna o duhu?', 'ne', 'ne'],
          ['Zašto je iskustvo uređeno?', 'nema objašnjenja izvan moje svijesti', 'uređuje ga Bog'],
        ] } },
        { primjer: {
          id: 'pr-soba', pokriva: [BE, SO, '2.2.2'],
          q: 'Izašao si iz prazne sobe u kojoj gori svijeća. Kako bi na pitanje gori li ona i dalje odgovorili metafizički solipsist, a kako Berkeley?',
          koraci: ['Za solipsista postoji samo ono što je sadržaj moje svijesti. Svijeća koju više ne doživljavam ne postoji negdje drugdje, izvan te svijesti.', 'Za Berkeleyja osjetilna stvar mora biti opažana, ali ne nužno od mene: mogu je opažati drugi duhovi, a Bog je opaža uvijek.'],
          odgovor: 'Strogi solipsist ne može reći da svijeća gori neovisno o njegovoj svijesti. Berkeley može: ona postoji i dalje, iako ne kao tvar neovisna o svakom duhu.',
        } },
        { provjera: { q: 'U čemu se Berkeley i metafizički solipsist razlikuju?', o: ['Berkeley priznaje tvar neovisnu o duhu, a solipsist je poriče.', 'Berkeley priznaje i druge duhove, a solipsist samo vlastiti.', 'Berkeley odbacuje iskustvo, a solipsist se na njega oslanja.', 'Berkeley sumnja da postoji Bog, a solipsist u to ne sumnja.'], t: 1, exp: 'Obojica odbacuju tvar neovisnu o duhu, ali Berkeley prihvaća mnoge duhove i Boga.' } },
      ],
    },
    {
      id: 'hume',
      naslov: 'Hume i načelo uzročnosti',
      pokriva: [HU, UZ, SK, '2.2.1'],
      blokovi: [
        { p: 'Škotski filozof **David Hume** (1711. – 1776.) sve sadržaje uma dijeli na **dojmove** (živi doživljaji: vidim plamen, osjećam bol) i **ideje** (njihove blijeđe preslike u sjećanju i mišljenju). Za sporan pojam zato pita: iz kojega dojma potječe? Ako takva dojma nema, pojam je sumnjiv.' },
        { p: 'Predmete ljudskoga istraživanja dijeli i na dvije vrste. **Odnosi među idejama** (primjerice u geometriji) otkrivaju se samim mišljenjem i njihovo bi nijekanje bilo proturječno. **Činjenice** (sutra će sunce izaći) doznajemo iz iskustva, a suprotno se uvijek može bez proturječja zamisliti.' },
        { p: '**Načelo uzročnosti** kaže da sve što se događa ima uzrok. Kad bijela kugla udari crvenu i crvena krene, opažamo tri stvari: **dodir** u prostoru i vremenu, **slijed** (uzrok prethodi) i, nakon mnogih takvih slučajeva, **stalnu povezanost**. Ne opažamo nikakvu silu koja bi drugi događaj činila nužnim.' },
        { p: 'Može li nužnost dokazati razum? Bez proturječja mogu zamisliti da crvena kugla ostane mirovati. Može li je dokazati iskustvo? Iskustvo govori o dosad opaženim slučajevima, a zaključak da će budućnost nalikovati prošlosti već pretpostavlja ono što bi trebalo dokazati. To se obično naziva **problemom indukcije**.' },
        { p: 'Humeov je odgovor **navika**: nakon ponovljenih parova um, čim opazi prvi događaj, očekuje drugi. Osjećaj nužnosti dojam je toga prijelaza u nama. Hume ne savjetuje da prestanemo očekivati posljedice; navika je vodič bez kojega ne bismo mogli živjeti. Osporava da je to očekivanje utemeljeno u razumskom dokazu.' },
        { kljuc: ['Koliko je Hume skeptik?', 'Često ga se čita kao skeptika jer razum ne može opravdati zaključke o neopaženom. Neki tumači naglašavaju njegov **naturalizam** (ljudska narav ionako vodi naše vjerovanje), a neki smatraju da ne niječe moći u prirodi, nego samo to da ih možemo spoznati. To su sporna tumačenja. Sam je svoj umjereni skepticizam razlikovao od krajnjega pironizma.'] },
        { savjet: ['Kako pisati o Humeu', 'Nemoj napisati „Hume tvrdi da uzroci ne postoje”. Preciznije je: **nužnu vezu ne opažamo i ne možemo je dokazati**, a vjerovanje u nju objašnjava navika.'] },
        { primjer: {
          id: 'pr-kava', pokriva: [HU, UZ],
          q: 'Zamišljeni Marin kaže: „Sto puta popio sam kavu navečer i nisam mogao zaspati. Dakle, nužno je da ni večeras neću zaspati.” Što bi na to rekao Hume?',
          koraci: ['Utvrdi što je Marin opazio: sto puta isti slijed, kava pa nesanica.', 'Odvoji opaženo od dodanoga: nužnost i večerašnji slučaj nisu dio nijednoga od tih sto dojmova.', 'Objasni odakle ipak dolazi njegova sigurnost: ponavljanje je stvorilo naviku očekivanja.'],
          odgovor: 'Marin smije očekivati nesanicu i razumno je da pripazi, ali iz prošlih slučajeva ne slijedi logički da se ona nužno mora ponoviti.',
        } },
        { provjera: { q: 'Zašto, prema Humeu, iskustvo ne može dokazati da će budućnost nalikovati prošlosti?', o: ['Takav bi dokaz već pretpostavio to što dokazuje.', 'Prošlih događaja uopće se ne možemo sjećati.', 'Iskustvo nam ne pokazuje nikakav slijed događaja.', 'Razum to može dokazati pa iskustvo nije potrebno.'], t: 0, exp: 'Reći da će budućnost nalikovati prošlosti jer je dosad tako bilo znači vrtjeti se u krugu.' } },
      ],
    },
    {
      id: 'kant',
      naslov: 'Kant: kriticizam i kopernikanski obrat',
      pokriva: [KA, '2.2.1', '2.2.2'],
      blokovi: [
        { p: '**Immanuel Kant** (1724. – 1804.) zapisao je da ga je Humeov problem uzročnosti potaknuo da preispita metafiziku. Ne želi ni **dogmatizam**, koji vjeruje razumu bez prethodne provjere njegovih moći, ni skepticizam, koji od sigurnoga znanja odustaje. Njegov se put zove **kriticizam**: najprije treba ispitati što um uopće može spoznati, odakle i dokle. Tomu je posvećena *Kritika čistoga uma* (1781.).' },
        { p: '**Kopernikanski obrat**: dotad se, kaže Kant, pretpostavljalo da se naša spoznaja mora ravnati prema predmetima. Predlaže da pokušamo obrnuto, da se predmeti, ukoliko ih spoznajemo, ravnaju prema ustroju naše spoznaje. Usporedba s Kopernikom ističe promjenu gledišta: ono što smo pripisivali samim stvarima dijelom potječe od položaja i uloge onoga tko ih promatra.' },
        { tablica: { naslov: 'Što subjekt unosi u iskustvo', zaglavlje: ['Moć', 'Njezini oblici', 'Uloga'], redci: [
          ['osjetilnost', 'prostor i vrijeme', 'u njima nam predmeti bivaju dani'],
          ['razum', 'kategorije, među njima uzročnost', 'njima se dano povezuje i misli'],
        ] } },
        { p: 'Spoznaja zato traži oboje, osjetilnu građu i pojmove. Parafrazirano: misli bez sadržaja prazne su, a zorovi (neposredni osjetilni prikazi) bez pojmova slijepi. **Uzročnost** tako za Kanta nije navika stečena ponavljanjem, nego **pojam a priori**: bez njega ne bismo imali objektivno iskustvo poretka događaja. Koji je točno uzrok nekoga događaja i dalje moramo istražiti iskustvom.' },
        { p: '**Granica spoznaje**: poznajemo **pojave** (fenomene), stvari kako nam se daju u našim oblicima, a ne **stvari o sebi** (kaže se i „stvari po sebi”), kakve bi bile neovisno o njima. Pojam **noumena** označava ono što bi se tek mislilo, bez osjetilnoga zora. Zato o Bogu, besmrtnosti duše i svijetu kao cjelini teorijski um ne može steći znanje. Pojave nisu puke tlapnje: o njima je moguće objektivno znanje.' },
        { kljuc: ['Um ne stvara svijet', 'Subjekt daje **oblik** iskustvu, a ne izmišlja njegovu građu. Zato Kant svoje stajalište (transcendentalni idealizam) razlikuje od Berkeleyjeva. Tumači se ne slažu treba li pojavu i stvar o sebi shvatiti kao dva predmeta ili kao dva načina promatranja istoga.'] },
        { primjer: {
          id: 'pr-naocale', pokriva: [KA, '2.2.1'],
          q: 'Zamišljeni učenik tumači Kanta ovako: „Kao da svi nosimo plave naočale pa sve vidimo plavo.” Što ta usporedba pogađa, a gdje šepa?',
          koraci: ['Pogađa: način na koji nam se svijet pojavljuje ovisi i o ustroju onoga tko spoznaje, i to jednako za sve ljude.', 'Šepa: naočale možemo skinuti i usporediti, a oblike spoznaje ne možemo odložiti.', 'Šepa i u tome što plava boja samo iskrivljuje već gotovu sliku, dok su Kantovi oblici uvjet da iskustva predmeta uopće bude.'],
          odgovor: 'Usporedba dobro pokazuje udio subjekta, ali pogrešno sugerira da iza „naočala” možemo provjeriti kakve su stvari o sebi i da su oblici tek smetnja.',
        } },
        { provjera: { q: 'Što prema Kantu ne možemo teorijski spoznati?', o: ['pojave koje su nam dane u prostoru i vremenu', 'uzročne veze među događajima u našem iskustvu', 'stvari kakve su same o sebi, neovisno o nama', 'matematičke odnose koji vrijede za sve pojave'], t: 2, exp: 'Znanje seže dokle seže moguće iskustvo. Stvar o sebi možemo misliti, ali ne i spoznati.' } },
      ],
    },
    {
      id: 'sudovi',
      naslov: 'Analitički i sintetički sudovi',
      pokriva: [SU, KA, '2.2.2'],
      blokovi: [
        { p: '**Sud** je misao kojom nešto o nečemu tvrdimo ili niječemo. Kant razlikuje dvije vrste. U **analitičkom** sudu predikat je već sadržan u pojmu subjekta: „Svaki je trokut lik s tri kuta.” Takav sud **razjašnjava** pojam, ali ne dodaje ništa novo, a njegovo nijekanje vodi u proturječje.' },
        { p: 'U **sintetičkom** sudu predikat pojmu subjekta dodaje nešto što u njemu nije sadržano: „Stol u učionici dug je dva metra.” Takav sud **proširuje** znanje. Da je sud sintetički, ne znači da je istinit; to treba provjeriti.' },
        { p: 'Tu razliku križaj s onom između **a priori** (opravdano neovisno o iskustvu) i **a posteriori** (opravdano iskustvom), koju upoznaješ u prethodnom poglavlju. Analitički sudovi su a priori. Sintetički a posteriori su obične iskustvene tvrdnje. Kant tvrdi da postoje i **sintetički sudovi a priori**: proširuju znanje, a ipak vrijede nužno i općenito. Njegovi su primjeri „7 + 5 = 12” i „Svaka promjena ima uzrok”.' },
        { tablica: { zaglavlje: ['', 'a priori', 'a posteriori'], redci: [
          ['analitički', '„Neženja nije oženjen.”', 'Kant takve ne priznaje.'],
          ['sintetički', '„Svaka promjena ima uzrok.”', '„Ova je ruža crvena.”'],
        ] } },
        { p: 'Glavno je pitanje *Kritike*: **kako su mogući sintetički sudovi a priori?** Odgovor daje obrat: nužno vrijede za sve predmete iskustva zato što izražavaju oblike i pojmove po kojima iskustvo uopće nastaje. Izvan mogućega iskustva to jamstvo prestaje. Hume takvu vrstu suda ne priznaje; kasniji su je filozofi, primjerice logički empiristi, također odbacivali.' },
        { savjet: ['Test u dva pitanja', 'Prvo: je li predikat već u pojmu subjekta? Drugo: trebam li iskustvo da bih sud opravdao? Na prvo odgovaraš „analitički ili sintetički”, na drugo „a priori ili a posteriori”.'] },
        { primjer: {
          id: 'pr-sudovi', pokriva: [SU, KA],
          q: 'Odredi vrstu sudova: (1) „Svaka udovica imala je supružnika.” (2) „U našem razredu ima udovica.”',
          koraci: ['U prvom sudu udovica znači osobu čiji je supružnik umro, pa je predikat sadržan u pojmu subjekta.', 'Za drugi sud pojam razreda ne govori ništa o udovicama; moramo provjeriti tko je u razredu.'],
          odgovor: '(1) je analitički i a priori. (2) je sintetički i a posteriori, bez obzira na to pokaže li se istinitim ili neistinitim.',
        } },
        { provjera: { q: 'Koji sud Kant smatra sintetičkim a priori?', o: ['Svako tijelo jest protežno.', 'Neki su labudovi crni.', 'Nijedan neženja nije oženjen.', 'Svaka promjena ima uzrok.'], t: 3, exp: 'Pojam promjene ne sadrži pojam uzroka, a sud ipak vrijedi nužno. Sudovi o tijelu i neženji analitički su, a o labudovima iskustveni.' } },
      ],
    },
    {
      id: 'usporedba',
      naslov: 'Usporedi odgovore',
      pokriva: ['2.2.1', '2.2.2', SK, SO, BE, HU, UZ, KA],
      blokovi: [
        { p: 'Misaoni sustav tumačiš kad objasniš **koje pitanje postavlja, što odgovara i kojim razlogom**. Dva sustava razlikuješ kad pronađeš točku na kojoj na isto pitanje odgovaraju različito. Samo nabrajanje imena nije ni tumačenje ni usporedba.' },
        { tablica: { naslov: 'Gdje je granica spoznaje?', zaglavlje: ['Stajalište', 'Postoji li nešto neovisno o mojoj svijesti?', 'Uzročnost', 'Doseg znanja'], redci: [
          ['pironovci', 'suzdržavaju se od suda', 'suzdržavaju se od suda o skrivenim uzrocima', 'bilježe kako im se čini'],
          ['metafizički solipsist', 'ne', 'najviše red među vlastitim doživljajima', 'vlastita svijest'],
          ['Berkeley', 'da: drugi duhovi i Bog, ali ne tvar', 'djelatni su uzroci samo duhovi', 'ideje i duhovi'],
          ['Hume', 'prirodno u to vjerujemo, razum to ne dokazuje', 'stalna povezanost i navika', 'nužni odnosi među idejama i iskustvene činjenice, bez spoznatljive nužne veze među događajima'],
          ['Kant', 'da: stvar o sebi, nespoznatljiva', 'pojam a priori koji vrijedi za pojave', 'predmeti mogućega iskustva'],
        ] } },
        { greske: ['Skeptik tvrdi da ništa ne postoji. (Suzdržava se od suda, ne niječe postojanje.)', 'Berkeley je solipsist. (Priznaje druge duhove i Boga.)', 'Hume zabranjuje očekivati posljedice. (Očekivanje objašnjava navikom.)', 'Kant kaže da um stvara stvari. (Um daje oblik iskustvu, a ne stvara njegovu građu.)', 'Sintetički znači neistinit ili nesiguran. (Znači da predikat dodaje nešto pojmu subjekta.)'] },
        { primjer: {
          id: 'pr-uspor', pokriva: ['2.2.1', '2.2.2', HU, KA, UZ, SK],
          q: 'Usporedi kako pironovac, Hume i Kant pristupaju tvrdnji „Vatra nužno uzrokuje toplinu”.',
          koraci: ['Pironovac: protiv razloga za tvrdnju stavlja suprotne razloge i suzdržava se od suda o skrivenoj naravi vatre, iako se i on grije kad mu je hladno.', 'Hume: opažamo stalno da toplina prati vatru, ali nužnost ne opažamo; očekujemo je iz navike.', 'Kant: da svaka promjena ima uzrok vrijedi a priori za iskustvo, no da baš vatra grije doznajemo iskustvom.'],
          odgovor: 'Pironovac ne sudi, Hume nužnost objašnjava navikom, a Kant brani nužnost uzročnoga povezivanja kao uvjeta iskustva. Pritom Kant ne tvrdi da se pojedini prirodni zakon može otkriti bez opažanja.',
        } },
        { provjera: { q: 'Koja tvrdnja točno razlikuje Humea i Kanta?', o: ['Hume poriče iskustvo, a Kant mu jedini vjeruje.', 'Hume nužnost veže uz naviku, a Kant uz pojam a priori.', 'Hume priznaje stvar o sebi, a Kant je posve odbacuje.', 'Hume sve dokazuje razumom, a Kant samo osjetilima.'], t: 1, exp: 'Obojica smatraju da nužnost ne crpimo iz pojedinoga opažaja, ali različito objašnjavaju njezino podrijetlo i valjanost.' } },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-tko', vrsta: 'razvrstaj', naslov: 'Tko bi to rekao?', pokriva: [SK, SO, BE, HU, '2.2.2'],
      q: 'Svaku parafrazu pridruži stajalištu kojemu najbolje odgovara.',
      skupine: ['pironovac', 'solipsist', 'Berkeley', 'Hume'],
      stavke: [
        ['Razlozi su s obje strane jednako jaki, pa ne presuđujem.', 0, 'Suzdržavanje od suda obilježje je pironovaca.'],
        ['Osim moje svijesti nema nikoga i ničega.', 1, 'Priznaje se samo vlastita svijest.'],
        ['Jabuka je stvarna, ali nije tvar neovisna o svakom duhu.', 2, 'Imaterijalizam: stvar je skup opaženih ideja.'],
        ['Očekujem grom nakon munje jer su dosad dolazili zajedno.', 3, 'Navika iz ponovljenoga slijeda objašnjava očekivanje.'],
        ['Med mi se čini sladak; kakav je po naravi, ne tvrdim.', 0, 'Pojavu prihvaća, a o naravi stvari ne sudi.'],
        ['Kad svi ljudi zaspe, svijet i dalje opaža Bog.', 2, 'Bog jamči trajnost osjetilnih stvari.'],
        ['Za pojam najprije tražim dojam iz kojega potječe.', 3, 'To je Humeov postupak ispitivanja pojmova.'],
      ],
    },
    {
      id: 'v-sudovi', vrsta: 'razvrstaj', naslov: 'Razjašnjava li ili proširuje?', pokriva: [SU, KA],
      q: 'Razvrstaj sudove prema Kantovoj podjeli.',
      skupine: ['analitički a priori', 'sintetički a priori', 'sintetički a posteriori'],
      stavke: [
        ['Svaki kvadrat ima četiri stranice.', 0, 'Četiri stranice sadržane su u pojmu kvadrata.'],
        ['7 + 5 = 12', 1, 'Kant tvrdi da pojam zbroja još ne sadrži broj 12.'],
        ['Svaka promjena ima uzrok.', 1, 'Vrijedi nužno, a pojam uzroka nije u pojmu promjene.'],
        ['Ovaj je kamen topao.', 2, 'Toplinu kamena doznajemo samo opažanjem.'],
        ['Svaki sin jest nečije dijete.', 0, 'Biti dijete sadržano je u pojmu sina.'],
        ['U Jadranskom moru žive dupini.', 2, 'Pojam mora to ne sadrži; treba iskustvo.'],
      ],
    },
    {
      id: 'v-navika', vrsta: 'poredaj', naslov: 'Od dojma do očekivanja', pokriva: [HU, UZ],
      q: 'Poredaj korake Humeova objašnjenja vjerovanja u uzročnu vezu.',
      niz: ['Opažam jedan događaj i za njim drugi.', 'Isti par događaja opažam mnogo puta.', 'U umu nastaje navika povezivanja tih dvaju događaja.', 'Kad ponovno opazim prvi, očekujem drugi.', 'Taj unutarnji prijelaz doživljavam kao nužnu vezu.'],
      exp: 'Nijedan pojedini opažaj ne sadrži nužnost. Ona se javlja tek kad ponavljanje oblikuje očekivanje.',
    },
    {
      id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Ivin dnevnik', pokriva: [SO, SK, '2.2.1'],
      q: 'Pročitaj zamišljeni zapis: „Noćas sam sanjala razgovor s bratom i bio je posve uvjerljiv. Možda su i današnji ljudi samo likovi u mojoj glavi. Sigurna sam jedino da nešto doživljavam. Zato zaključujem da drugi ne postoje.” Protumači kako se Ivino razmišljanje kreće od sumnje prema solipsizmu i ocijeni slijedi li njezin zaključak.',
      kriteriji: ['Razlikuje sumnju (ne mogu biti sigurna da drugi postoje) od metafizičkog solipsizma (drugi ne postoje).', 'Objašnjava da zaključak ne slijedi: iz nedostatka sigurnosti ne proizlazi nepostojanje, a skeptik bi se suzdržao od suda.'],
      ogledni: 'Iva polazi od sna: ako uvjerljiv doživljaj može varati, možda ne može biti sigurna ni u postojanje drugih. To je skeptička sumnja i vodi najviše do tvrdnje da sigurno zna samo za vlastite doživljaje. Posljednja rečenica ide dalje, do metafizičkog solipsizma. Ona ne slijedi, jer to što nešto ne mogu dokazati ne znači da ga nema. Dosljedan skeptik suzdržao bi se od suda.',
    },
    {
      id: 'v-berkeley', vrsta: 'otvoreni', naslov: 'Stablo u šumi', pokriva: [BE, '2.2.1'],
      q: 'Protumači kako bi Berkeley odgovorio na pitanje postoji li stablo u šumi u kojoj nema nijednog čovjeka. Iznesi i jedan prigovor njegovu odgovoru.',
      kriteriji: ['Navodi da osjetilna stvar postoji kao opažena te da stablo opaža Bog (ili drugi duh), pa ne prestaje postojati.', 'Iznosi smislen prigovor, primjerice da odgovor ovisi o prethodnom prihvaćanju Božjeg postojanja ili da tvar ipak jednostavnije objašnjava iskustvo.'],
      ogledni: 'Berkeley bi rekao da stablo postoji: biti za osjetilne stvari znači biti opažen, ali opažatelj ne mora biti čovjek. Bog ga stalno opaža. Prigovor: tko ne prihvaća Berkeleyjeve razloge za Božje postojanje, neće imati jamstvo da stablo traje neopaženo.',
    },
    {
      id: 'v-uspor', vrsta: 'otvoreni', naslov: 'Hume i Kant o uzroku', pokriva: [HU, KA, UZ, '2.2.2'],
      q: 'Usporedi Humeovo i Kantovo shvaćanje uzročnosti: navedi jednu sličnost i jednu bitnu razliku.',
      kriteriji: ['Navodi sličnost, primjerice da se nužna veza ne može jednostavno očitati iz pojedinoga opažaja.', 'Navodi razliku: za Humea ideja nužnosti potječe iz navike, a za Kanta je uzročnost pojam a priori nužan za objektivno iskustvo.'],
      ogledni: 'Obojica drže da nužnost ne vidimo u samom slijedu događaja. Hume je objašnjava navikom očekivanja koja nastaje ponavljanjem. Kant odgovara da je uzročnost pojam a priori bez kojega ne bi bilo objektivnoga iskustva poretka događaja, pa vrijedi nužno za sve pojave, ali ne i za stvari o sebi.',
    },
    {
      id: 'v-vrednuj', vrsta: 'otvoreni', naslov: 'Isplati li se suzdržavati?', pokriva: [SK, '2.2.1'],
      q: 'Objasni skeptičko suzdržavanje od suda na vlastitom primjeru i ocijeni može li se tako živjeti.',
      kriteriji: ['Na primjeru pokazuje jednako jake suprotne razloge i suzdržavanje od suda (epohé), uz mogući duševni mir.', 'Obrazlaže ocjenu: razmatra prigovor da djelovanje traži odluke i moguć odgovor da skeptik slijedi pojave, potrebe i običaje bez tvrdnje o naravi stvari.'],
      ogledni: 'Primjer: dva jednako uvjerljiva članka suprotno ocjenjuju neku prehranu, pa ne sudim koji je u pravu. Prigovor glasi da ipak moram nešto jesti. Pironovac bi odgovorio da može slijediti glad i običaj bez tvrdnje da zna što je po sebi najbolje. Smatram da je to moguće za neke dvojbe, ali teško kad od odluke ovisi tuđe zdravlje jer tada tražimo barem vjerojatnije razloge.',
    },
    {
      id: 'v-sud', vrsta: 'otvoreni', naslov: 'Zašto sintetički a priori?', pokriva: [SU, KA],
      q: 'Objasni zašto su sintetički sudovi a priori važni za Kantov odgovor skepticizmu i gdje je granica njihova važenja.',
      kriteriji: ['Objašnjava da takvi sudovi proširuju znanje, a vrijede nužno i neovisno o pojedinom iskustvu.', 'Povezuje ih s kopernikanskim obratom: vrijede za predmete mogućega iskustva, ne za stvari o sebi.'],
      ogledni: 'Ako postoje sudovi koji nam govore nešto novo, a vrijede nužno, znanje nije samo skup navika i pojmovnih objašnjenja. Kant njihovu valjanost temelji na tome što subjekt svojim oblicima i kategorijama sudjeluje u nastanku iskustva. Zato vrijede za pojave, a o stvarima o sebi ne daju znanje.',
    },
  ],

  kviz: [
    { q: 'Što u antičkom skepticizmu znači epohé?', o: ['suzdržavanje od suda', 'nijekanje svakog postojanja', 'sigurno znanje o naravi stvari', 'prihvaćanje mišljenja većine'], t: 0, pokriva: [SK], exp: 'Epohé slijedi kad suprotni razlozi djeluju jednako jako.' },
    { q: 'Koji skeptički prigovor pogađa niz u kojem svaki razlog traži novi razlog?', o: ['prigovor kružnog dokazivanja', 'prigovor relativnosti pojava', 'prigovor beskonačnog regresa', 'prigovor neslaganja mišljenja'], t: 2, pokriva: [SK], exp: 'Kod regresa niz razloga nema kraja, a kod kruga se vraća na ono što treba dokazati.' },
    { q: 'Koja je tvrdnja primjer spoznajnog, a ne nužno metafizičkog solipsizma?', o: ['Osim moje svijesti doista ne postoji ništa drugo.', 'Sigurno znam samo za ono što je u mojoj svijesti.', 'Sve stvari postoje jer ih neprestano opaža Bog.', 'O postojanju drugih ljudi svi jednako sigurno znamo.'], t: 1, pokriva: [SO], exp: 'Spoznajna inačica govori o dosegu sigurnoga znanja i ne mora nijekati da postoji nešto drugo.' },
    { q: 'Što Berkeley odbacuje?', o: ['postojanje duhova koji opažaju ideje', 'stvarnost stvari koje vidimo i dodirujemo', 'ulogu iskustva u spoznaji osjetilnoga svijeta', 'tvar koja postoji neovisno o svakom duhu'], t: 3, pokriva: [BE], exp: 'Stvari su za njega stvarne, ali nisu nositelji neovisni o opažanju.' },
    { q: 'Što su u Humea dojmovi i ideje?', o: ['Dojmovi su živi doživljaji, a ideje njihove slabije preslike.', 'Dojmovi su urođeni pojmovi, a ideje osjetilni doživljaji.', 'Dojmovi su stvari o sebi, a ideje pojave koje opažamo.', 'Dojmovi su zaključci razuma, a ideje nagoni i navike.'], t: 0, pokriva: [HU], exp: 'Jednostavne ideje potječu od prethodnih dojmova.' },
    { q: 'Što od navedenoga, prema Humeu, ne opažamo kad jedna kugla udari drugu?', o: ['da se kugle u jednom trenutku dodiruju', 'da gibanje prve prethodi gibanju druge', 'nužnu silu koja veže ta dva događaja', 'da druga kugla nakon udarca mijenja mjesto'], t: 2, pokriva: [UZ, HU], exp: 'Dodir i slijed opažamo, a nužnu vezu ne.' },
    { q: 'Što obilježava Kantov kriticizam?', o: ['odbacivanje svakog znanja jer razum vara', 'ispitivanje mogućnosti i granica same spoznaje', 'povjerenje u razum bez ikakve provjere', 'izvođenje svih pojmova iz osjetilnih dojmova'], t: 1, pokriva: [KA], exp: 'Kriticizam je put između dogmatizma i skepticizma.' },
    { q: 'Koji su prema Kantu oblici osjetilnosti?', o: ['uzrok i posljedica', 'subjekt i predikat', 'supstancija i svojstvo', 'prostor i vrijeme'], t: 3, pokriva: [KA], exp: 'Uzročnost i supstancija kategorije su razuma, a prostor i vrijeme oblici zora.' },
    { q: 'Kada je sud analitički?', o: ['kad je predikat već sadržan u pojmu subjekta', 'kad ga je moguće opravdati samo opažanjem', 'kad predikat dodaje novo pojmu subjekta', 'kad ga prihvaća većina razumnih ljudi'], t: 0, pokriva: [SU], exp: 'Analitički sud razjašnjava pojam i ne proširuje ga.' },
    { q: 'Koji je sud sintetički a posteriori?', o: ['Svaki trokut ima tri kuta.', 'Svaka promjena ima svoj uzrok.', 'Susjedova je ograda zelena.', 'Nijedan neženja nije u braku.'], t: 2, pokriva: [SU], exp: 'Boja ograde nije sadržana u pojmu i utvrđuje se iskustvom.' },
    { q: 'Učenica kaže: „Ne tvrdim ni da drugi postoje ni da ne postoje jer razloge ne mogu presuditi.” Čemu je to najbliže?', o: ['metafizičkom solipsizmu', 'skeptičkom suzdržavanju', 'Berkeleyjevu imaterijalizmu', 'Kantovu kriticizmu uma'], t: 1, pokriva: [SK, SO, '2.2.1'], exp: 'Ne niječe druge, nego se suzdržava od suda u oba smjera.' },
    { q: 'Koja usporedba točno razlikuje Berkeleyja i Kanta?', o: ['Berkeley priznaje tvar, a Kant poriče iskustvo.', 'Berkeley poriče duhove, a Kant priznaje samo njih.', 'Berkeley sumnja u ideje, a Kant u matematiku.', 'Berkeley odbacuje tvar, a Kant zadržava stvar o sebi.'], t: 3, pokriva: [BE, KA, '2.2.2'], exp: 'Kant drži da stvar o sebi ne spoznajemo, ali je ne uklanja iz svoje teorije. Za Berkeleyja nema tvari neovisne o duhu.' },
  ],

  sazetak: [
    ['Skepticizam', 'Dovodi u pitanje sigurno znanje. Pironovci se suzdržavaju od suda i dalje istražuju; akademski skeptici osporavaju jamstva istine.'],
    ['Solipsizam', 'Spoznajni: sigurno znam samo za vlastitu svijest. Metafizički: ništa drugo ne postoji.'],
    ['Berkeley', 'Za osjetilne stvari biti znači biti opažen. Nema tvari neovisne o duhu, ali postoje duhovi i Bog.'],
    ['Hume', 'Sporne pojmove provjerava dojmovima; vjerovanje u uzročnu vezu objašnjava navikom.'],
    ['Uzročnost', 'Opažamo dodir, slijed i stalnu povezanost, a ne nužnu silu.'],
    ['Kant', 'Ispituje granice uma. Predmeti iskustva ravnaju se prema oblicima spoznaje; znamo pojave, ne stvari o sebi.'],
    ['Sudovi', 'Analitički razjašnjavaju, sintetički proširuju. Kant tvrdi da postoje sintetički sudovi a priori.'],
  ],

  kartice: [
    ['skepticizam', 'stajalište koje dovodi u pitanje mogućnost sigurnoga znanja'],
    ['skeptička škola', 'antički skeptici, osobito pironovci i akademski skeptici'],
    ['epohé', 'suzdržavanje od suda'],
    ['ataraksija', 'duševni mir, neuznemirenost'],
    ['dogmatik', 'u skeptika: onaj tko drži da je istinu pronašao'],
    ['solipsizam', 'stajalište koje sigurnost ili postojanje ograničava na vlastitu svijest'],
    ['esse est percipi', 'biti znači biti opažen (Berkeley, za osjetilne stvari)'],
    ['imaterijalizam', 'poricanje tvari neovisne o duhu'],
    ['dojam i ideja', 'u Humea: živi doživljaj i njegova slabija preslika'],
    ['načelo uzročnosti', 'sve što se događa ima uzrok'],
    ['navika', 'u Humea: izvor očekivanja da će posljedica slijediti uzrok'],
    ['kriticizam', 'Kantovo prethodno ispitivanje moći i granica spoznaje'],
    ['kopernikanski obrat', 'predmeti iskustva ravnaju se prema ustroju naše spoznaje'],
    ['pojava i stvar o sebi', 'stvar kako nam je dana i stvar neovisno o našim oblicima spoznaje'],
    ['analitički sud', 'predikat je sadržan u pojmu subjekta'],
    ['sintetički sud', 'predikat dodaje nešto pojmu subjekta'],
  ],

  ciljevi: [
    ['Tumačim skeptičko suzdržavanje od suda i razlikujem dvije antičke skeptičke struje.', [SK, '2.2.1']],
    ['Razlikujem spoznajni i metafizički solipsizam te solipsizam od skepticizma.', [SO, '2.2.2']],
    ['Objašnjavam Berkeleyjev imaterijalizam i zašto on nije solipsizam.', [BE, SO, '2.2.2']],
    ['Tumačim Humeovu analizu načela uzročnosti pomoću dojmova i navike.', [HU, UZ, '2.2.1']],
    ['Objašnjavam Kantov kriticizam, kopernikanski obrat i granicu spoznaje.', [KA, '2.2.1']],
    ['Razlikujem analitičke i sintetičke sudove te navodim Kantove primjere.', [SU, KA]],
    ['Uspoređujem odgovore skeptika, Berkeleyja, Humea i Kanta na pitanje o dosegu znanja.', ['2.2.2', SK, BE, HU, KA]],
  ],
}

export default poglavlje
