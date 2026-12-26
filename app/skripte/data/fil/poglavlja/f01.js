// F01 · Filozofsko pitanje i pojam. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri, zadatci i zamišljeni likovi su autorski.
const SVI = ['1.1.1', '1.1.2', '1.1.3', '1.1.4']
const SV = '1/svijet'
const PR = '1/priroda'
const CO = '1/covjek'
const UN = '1/opce-i-pojedinacno-problem-univerzalija'
const IM = '1/imanentno-i-transcendentno'

const poglavlje = {
  broj: 1,
  oznaka: 'F01',
  naslov: 'Filozofsko pitanje i pojam',
  uvod: 'Riječi „svijet”, „priroda” i „čovjek” koristiš svaki dan, a teško ih je odrediti čim netko zatraži da objasniš što točno znače. U ovom poglavlju učiš kako prepoznati filozofsko pitanje, odrediti pojam i povezati ga s drugima. Na kraju ulaziš u dva stara problema: nadilazi li nešto naš svijet i postoji li ono opće.',
  trajanje: '90 min',

  dijagnostika: [
    { q: 'Koje je od ovih pitanja filozofsko?', o: ['Koliko je star planet na kojem živimo?', 'Što znači da nešto uopće postoji?', 'Koliko vrsta ptica živi u Hrvatskoj?', 'Kada je tiskana prva hrvatska knjiga?'], t: 1, exp: 'Pitanje o značenju postojanja ne rješava se samo mjerenjem ni traženjem podatka. Traži razjašnjavanje pojma i razloge.', lekcija: 'pitanje' },
    { q: 'Što radi dobra definicija pojma?', o: ['Nabraja što više primjera na koje se riječ odnosi.', 'Opisuje osjećaje koje riječ izaziva u govorniku.', 'Ponavlja istu riječ u nešto drukčijem obliku.', 'Izdvaja bitna obilježja po kojima se pojam razlikuje.'], t: 3, exp: 'Primjeri pomažu, ali definicija mora reći što je zajedničko svim slučajevima i po čemu se razlikuju od ostalih.', lekcija: 'pitanje' },
    { q: 'Što znači da je nešto transcendentno?', o: ['Da nadilazi granice iskustva ili svijeta.', 'Da se nalazi unutar samoga svijeta.', 'Da ga možemo izravno opaziti osjetilima.', 'Da je nastalo ljudskim radom i dogovorom.'], t: 0, exp: 'Transcendentno prelazi neku granicu, najčešće granicu iskustva ili svijeta. Imanentno ostaje unutar nje.', lekcija: 'imanentno' },
    { q: '„Ova ruža” i „ružičnjak pred školom” razlikuju se od pojma „ruža” po tome što je pojam „ruža”', o: ['pojedinačan', 'osjetilan', 'opći', 'zamišljen lik'], t: 2, exp: 'Pojam „ruža” može se primijeniti na mnogo ruža, pa je opći. „Ova ruža” označava jednu određenu stvar.', lekcija: 'univerzalije' },
    { q: 'U kojem se značenju riječ „priroda” koristi u rečenici „U prirodi je trokuta da ima tri stranice”?', o: ['šume, rijeke i ostali netaknuti krajolik', 'ono što nešto čini onim što jest', 'ukupnost svega što se nalazi u svemiru', 'urođena ćud neke određene osobe'], t: 1, exp: 'Ovdje „priroda” znači bit: ono bez čega trokut ne bi bio trokut.', lekcija: 'svijet-priroda' },
  ],

  lekcije: [
    {
      id: 'pitanje',
      naslov: 'Filozofsko pitanje i pojam',
      pokriva: SVI,
      blokovi: [
        { p: 'Zamisli učenicu Doru koja gleda staru fotografiju svojega razreda. Može pitati koje je godine snimljena. Može pitati i je li ona danas ista osoba kao djevojčica na slici. Na prvo pitanje odgovara datum na poleđini. Na drugo ne odgovara nijedan datum, jer najprije treba razjasniti što znači „ista osoba”.' },
        { p: '**Filozofsko pitanje** tiče se temeljnih pojmova, pretpostavki i razloga. Ne može se riješiti samo opažanjem, mjerenjem ili provjerom podatka, iako nam takva saznanja mogu pomoći. Odgovor se brani **argumentima**, a drugi ga smiju preispitati.' },
        { tablica: { zaglavlje: ['Vrsta pitanja', 'Primjer', 'Kako tražimo odgovor'], redci: [
          ['činjenično', 'Koliko učenika ima razred?', 'brojenjem, mjerenjem, provjerom izvora'],
          ['znanstveno', 'Zašto se željezo širi kad se grije?', 'opažanjem, pokusom i teorijom koja se provjerava'],
          ['filozofsko', 'Što znači da je nešto uzrok?', 'razjašnjavanjem pojmova i vrednovanjem argumenata'],
          ['pitanje ukusa', 'Voliš li više more ili planinu?', 'izražavanjem vlastite sklonosti'],
        ] } },
        { p: '**Pojam** je misao o onome što je nekim stvarima zajedničko ili bitno. **Riječ** (naziv) njegov je jezični izraz. Različite riječi, poput hrvatske „pas” i engleske „dog”, mogu izraziti isti pojam, a jedna riječ, poput „kosa”, može izraziti više pojmova.' },
        { p: 'Pojam ima **sadržaj**, to jest skup obilježja koja u njemu mislimo, i **opseg**, to jest sve na što se odnosi. Što pojmu dodaš više obilježja, to se u pravilu odnosi na manje toga: „biće”, „živo biće”, „čovjek”.' },
        { p: 'S pojmovima radiš četiri stvari. Pojam **prepoznaješ** i određuješ u tekstu, **definiraš** ga, **navodiš** srodne pojmove i **povezuješ** ih, primjerice kao nadređene, podređene ili suprotne.' },
        { kljuc: ['Kako se definira', 'Klasična definicija navodi **najbliži rodni pojam** i **vrsnu razliku**. „Kvadrat je pravokutnik (rod) kojemu su sve stranice jednake (razlika).” Definicija ne smije biti preširoka, preuska ni kružna.'] },
        { p: 'Temeljni pojmovi rasprave o postojanju: **bitak** (samo to da nešto jest), **biće** (ono što jest), **bit** ili esencija (ono po čemu je nešto baš to), **svijet**, **priroda** i **čovjek**. Bitak, biće i bit podrobnije obrađuje sljedeće poglavlje. Grana filozofije koja pita o najopćenitijim obilježjima svega što jest zove se **metafizika**, a usko je povezana s **ontologijom**, naukom o biću.' },
        { primjer: {
          id: 'pr-pitanje', pokriva: ['1.1.1', '1.1.3'],
          q: 'Zamišljeni učenik Luka piše: „Moj djed tvrdi da brojevi postoje i kad nitko ne broji. Ne znam bi li se to moglo otkriti pokusom.” Prepoznaj filozofsko pitanje i navedi pojmove o kojima ovisi odgovor.',
          koraci: ['U tekstu se ne pita koliko čega ima, nego postoje li brojevi neovisno o ljudima.', 'Nijedan pokus to ne rješava, jer svaki pokus već koristi brojeve i ne pokazuje kakvo im postojanje pripada.', 'Odgovor ovisi o tome što znači „postojati”, što je „broj” i razlikuju li se misao i ono o čemu mislimo.'],
          odgovor: 'Filozofsko je pitanje: „Postoje li brojevi neovisno o umu koji ih misli?” Ključni su pojmovi postojanje, broj, um i neovisnost.',
        } },
        { primjer: {
          id: 'pr-definicija', pokriva: ['1.1.2', '1.1.4'],
          q: 'Netko predlaže definiciju: „Čovjek je biće koje hoda na dvije noge.” Provjeri je i popravi.',
          koraci: ['Ptice također hodaju na dvije noge, pa je definicija preširoka.', 'Čovjek koji zbog ozljede ne hoda i dalje je čovjek, pa je definicija istodobno i preuska.', 'Treba povezati rodni pojam „živo biće” s obilježjem koje bolje razlikuje čovjeka, primjerice razumom ili sposobnošću za um.'],
          odgovor: 'Tradicionalni je prijedlog „Čovjek je razumno živo biće”. I o njemu se može raspravljati, ali bolje ističe ono bitno od broja nogu.',
        } },
        { greske: ['„Filozofsko je pitanje svako pitanje na koje nemamo odgovor.” Broj zrnaca pijeska na nekoj plaži ne znamo, ali pitanje zbog toga nije filozofsko.', '„Primjer je isto što i definicija.” Primjer pokazuje jedan slučaj, a definicija kaže što svi slučajevi moraju imati.'] },
        { provjera: { q: 'Koja je definicija kružna?', o: ['Živo biće je organizam koji raste i razmnožava se.', 'Trokut je lik omeđen trima dužinama u ravnini.', 'Uzrok je ono što uzrokuje ono što je uzrokovano.', 'Otok je kopno sa svih strana okruženo vodom.'], t: 2, exp: 'Pojam „uzrok” objašnjen je riječima istoga korijena, pa ne saznajemo ništa novo.' } },
      ],
    },
    {
      id: 'svijet-priroda',
      naslov: 'Svijet i priroda',
      pokriva: [SV, PR, ...SVI],
      blokovi: [
        { p: '**Svijet** u svakodnevnom govoru može značiti Zemlju, ljude ili neko područje („svijet sporta”). U filozofiji najčešće znači **cjelinu svega što postoji** ili uređenu cjelinu kojoj pripadamo. Grčka riječ **kosmos** znači red i ukras, pa kozmos nije gomila stvari, nego poredak.' },
        { p: 'Na toj se razlici otvaraju pitanja. Ima li svijet početak? Je li jedan? Postoji li neovisno o nama? Heraklit je, parafrazirano, svijet shvaćao kao poredak koji nije stvorio nijedan bog ni čovjek, nego se vječno mijenja po mjeri. Kant je upozorio da svijet kao potpunu cjelinu nikada ne možemo iskusiti: iskustvo nam daje samo njegove dijelove, a ideju cjeline stvara um.' },
        { p: '**Ontološki realizam** tvrdi da svijet, barem u nekoj mjeri, postoji neovisno o našem umu. **Ontološki antirealizam** tu neovisnost dovodi u pitanje ili poriče. O idealizmu i materijalizmu učiš u trećem poglavlju.' },
        { kljuc: ['Svijet nije samo zbroj', 'Kad svijet shvaćaš kao **cjelinu**, pitaš i kako su njegovi dijelovi povezani: zakonima, uzrocima, svrhom ili nikakvim nužnim redom.'] },
        { p: '**Priroda** (grčki physis, latinski natura) ima nekoliko značenja. Riječ physis povezana je s rađanjem i rastom. Prve grčke filozofe, predsokratovce, Aristotel opisuje kao istraživače prirode jer su tražili počelo iz kojega sve proizlazi.' },
        { tablica: { naslov: 'Značenja riječi „priroda”', zaglavlje: ['Značenje', 'Primjer', 'Suprotan pojam'], redci: [
          ['sve što postoji i zbiva se po prirodnim zakonima', 'Munja je prirodna pojava.', 'nadnaravno'],
          ['ono što nije proizveo čovjek', 'Rijeka je dio prirode, a iskopani kanal nije.', 'umjetno, kultura'],
          ['bit nečega', 'Priroda trokuta uključuje tri kuta.', 'slučajno obilježje'],
          ['urođene sklonosti', 'Radoznalost mu je u prirodi.', 'stečeno odgojem'],
        ] } },
        { p: 'Aristotel prirodu određuje, parafrazirano, kao **počelo kretanja i mirovanja** koje pripada stvari samoj. Sjeme raste samo od sebe, dok se krevet ne pravi sam: oblik mu daje stolar. Po tome se prirodne stvari razlikuju od umjetnih.' },
        { primjer: {
          id: 'pr-priroda', pokriva: [PR, '1.1.1'],
          q: 'Zamišljena rečenica: „Brana nije dio prirode, ali je u prirodi vode da teče prema nižem.” Odredi značenja riječi „priroda”.',
          koraci: ['U prvom dijelu brana se suprotstavlja prirodi jer ju je izgradio čovjek. „Priroda” znači ono što nije umjetno.', 'U drugom dijelu govori se o tome kakva je voda sama po sebi. „Priroda” znači bitno svojstvo ili način djelovanja.', 'U još širem smislu, kao sve što se zbiva po prirodnim zakonima, i brana je dio prirode jer i ona podliježe fizici.'],
          odgovor: 'Riječ je u rečenici upotrijebljena u dvama značenjima. Zato se spor o tome je li brana „prirodna” može riješiti tek kad se odredi značenje.',
        } },
        { primjer: {
          id: 'pr-svijet', pokriva: [SV, '1.1.4'],
          q: 'Poveži pojmove „svijet”, „dio” i „poredak” na primjeru rečenice: „Znam sve pojedine stvari u sobi, dakle znam i sobu.” Što se događa kad sobu zamijeniš svijetom?',
          koraci: ['Popis stvari ne govori kako su raspoređene i povezane, pa poznavanje dijelova nije isto što i poznavanje cjeline.', 'Sobu možemo pogledati s vrata, kao cjelinu. Svijet ne možemo pogledati izvana jer smo i sami njegov dio.'],
          odgovor: 'Svijet kao cjelina uključuje dijelove i njihov poredak, a tu cjelinu ne možemo dobiti pukim nabrajanjem ni izravnim opažanjem.',
        } },
        { savjet: ['Kad čitaš tekst', 'Svaku pojavu riječi „priroda” probaj zamijeniti izrazom „bit”, „neizrađeno” ili „sve prirodno”. Izraz koji čuva smisao rečenice otkriva značenje.'] },
        { provjera: { q: 'Po čemu Aristotel, prema parafrazi, razlikuje prirodne stvari od izrađenih?', o: ['Prirodne imaju u sebi počelo kretanja i mirovanja.', 'Prirodne su uvijek veće i trajnije od izrađenih.', 'Prirodne se nikada ne mijenjaju niti propadaju.', 'Prirodne su korisnije čovjeku od izrađenih.'], t: 0, exp: 'Biljka raste iz vlastitoga počela, a stol svoj oblik dobiva od majstora.' } },
      ],
    },
    {
      id: 'covjek',
      naslov: 'Tko pita: čovjek',
      pokriva: [CO, ...SVI],
      blokovi: [
        { p: 'Čovjek je dio svijeta i prirode, ali o njima i pita. Zato je posebna tema: istodobno je onaj koji istražuje i ono što se istražuje. Kant je u predavanjima iz logike pitanja o tome što mogu znati, što trebam činiti i čemu se smijem nadati povezao s pitanjem **što je čovjek**.' },
        { p: '**Filozofska antropologija** pita po čemu je čovjek čovjek. Biologija opisuje njegovo tijelo i podrijetlo. Filozofija pita i što slijedi iz toga da čovjek misli, govori, bira, zna da će umrijeti i pita o smislu.' },
        { tablica: { zaglavlje: ['Shvaćanje čovjeka (parafraza)', 'Naglasak', 'Pitanje koje ostaje'], redci: [
          ['Aristotel: čovjek je živo biće koje ima logos i živi u zajednici', 'razum, govor i zajednica', 'Što je s onima koji se razumom još ili više ne služe?'],
          ['Descartes: čovjek je jedinstvo duha koji misli i protežnoga tijela', 'dvije različite supstancije', 'Kako duh i tijelo djeluju jedno na drugo?'],
          ['Nietzsche: čovjek nije dovršen, nego je prijelaz', 'samonadilaženje i tijelo', 'Prema čemu se čovjek treba nadilaziti?'],
          ['Sartre: čovjek nema unaprijed zadanu bit', 'sloboda i vlastiti izbor', 'Koliko nas ipak određuju tijelo i okolnosti?'],
        ] } },
        { p: 'Primijeti da se ovi odgovori ne razlikuju samo u podatcima. Razlikuju se u tome što smatraju **bitnim**. O slobodi i egzistenciji više učiš u petom poglavlju.' },
        { kljuc: ['Bitno i slučajno', '**Bitno** je ono bez čega nešto ne bi bilo to što jest. **Slučajno** (akcidentalno) obilježje može izostati, poput boje kose. Definicija čovjeka traži bitno.'] },
        { primjer: {
          id: 'pr-covjek', pokriva: [CO, '1.1.2', '1.1.4'],
          q: 'Zamisli robota Tea koji razgovara, rješava zadatke i kaže da se boji gašenja. Pomaže li definicija „čovjek je razumno živo biće” odlučiti je li Teo čovjek?',
          koraci: ['Definicija ima dva obilježja: živo biće (rod) i razumnost (razlika). Oba moraju biti ispunjena.', 'Pretpostavimo li da Teo razumije što govori, ima razumnost, ali nije živo biće u biološkom smislu.', 'Prema definiciji nije čovjek. Još treba raspraviti razumije li uistinu i ovisi li to kako s njim smijemo postupati.'],
          odgovor: 'Po toj definiciji Teo nije čovjek. Primjer pokazuje da pojmovi „čovjek”, „razumno biće” i „biće vrijedno obzira” ne moraju imati isti opseg.',
        } },
        { greske: ['„Filozofsko pitanje o čovjeku rješava se popisom organa.” Popis opisuje tijelo, ali ne kaže koje je obilježje bitno ni zašto.'] },
        { provjera: { q: 'Koje je obilježje za pojedinoga čovjeka najjasnije slučajno?', o: ['da je živo biće', 'da ima tijelo', 'da je sisavac', 'da nosi naočale'], t: 3, exp: 'Čovjek bez naočala i dalje je čovjek. Ostala obilježja pripadaju onomu što čovjek kao biološko biće jest.' } },
      ],
    },
    {
      id: 'imanentno',
      naslov: 'Imanentno i transcendentno',
      pokriva: [IM, ...SVI],
      blokovi: [
        { p: '**Imanentno** (od latinskoga „ostajati unutar”) jest ono što se nalazi unutar nečega i pripada mu. **Transcendentno** (od „prekoračiti”) jest ono što neku granicu nadilazi. Zato uvijek pitaj: **unutar čega** i **iznad čega**? Najčešće je ta granica svijet ili moguće iskustvo.' },
        { tablica: { zaglavlje: ['Stajalište', 'Odnos počela ili Boga prema svijetu', 'Imanentno ili transcendentno'], redci: [
          ['klasični teizam', 'Bog je stvorio svijet, nije s njim istovjetan, a u njemu djeluje', 'transcendentan, ali i prisutan u svijetu'],
          ['deizam', 'Bog je stvorio svijet i u njegov se tijek više ne upleće', 'naglašena transcendencija'],
          ['panteizam', 'Bog i priroda ili svijet jedno su', 'imanentan'],
          ['Platonov nauk o idejama', 'ideje postoje odvojeno od osjetilnih stvari', 'transcendentne ideje'],
          ['Aristotelov nauk o formi', 'forma postoji u pojedinačnim stvarima', 'imanentna forma'],
        ] } },
        { p: 'Spinoza govori o Bogu ili prirodi i tvrdi, parafrazirano, da je Bog **imanentan**, a ne prijelazan uzrok svih stvari: ono što proizvodi ne ostaje izvan njega. Zato se njegov nauk obično tumači kao panteizam, iako se o tom nazivu raspravlja.' },
        { p: 'Pojam se primjenjuje i izvan religije. **Imanentna kritika** ocjenjuje neko stajalište po njegovim vlastitim mjerilima, a ne izvana. Kant pak razlikuje **transcendentno**, ono što prelazi granice mogućega iskustva, od **transcendentalnoga**, onoga što se tiče uvjeta koji iskustvo uopće omogućuju.' },
        { kljuc: ['Granica odlučuje', 'Nešto nije transcendentno zato što je daleko ili nevidljivo golim okom. Daleka galaksija dio je svijeta i mogućega iskustva, pa je u ovom smislu **imanentna** svijetu.'] },
        { primjer: {
          id: 'pr-imanentno', pokriva: [IM, '1.1.1', '1.1.3'],
          q: 'Zamišljeni govornik kaže: „Smisao života nije negdje izvan života. Nastaje u onome što radimo i s kim živimo.” Kako shvaća smisao i koji bi bio suprotan stav?',
          koraci: ['Ključne su riječi „nije izvan života” i „nastaje u”. Granica je ovdje sam život.', 'Smisao koji nastaje unutar te granice jest imanentan.', 'Suprotan stav smjestio bi izvor smisla izvan ili iznad ovoga života, primjerice u Bogu ili vječnom poretku.'],
          odgovor: 'Govornik zastupa imanentno shvaćanje smisla. Suprotno je transcendentno shvaćanje, po kojem smisao dolazi od nečega što nadilazi život.',
        } },
        { provjera: { q: 'Što Kant naziva transcendentnim, za razliku od transcendentalnoga?', o: ['ono što omogućuje da uopće imamo iskustvo', 'ono što prelazi granice mogućega iskustva', 'ono što opažamo u prostoru i vremenu', 'ono što naučimo ponavljanjem i navikom'], t: 1, exp: 'Transcendentalno se tiče uvjeta mogućnosti iskustva, a transcendentno nadilazi njegove granice.' } },
      ],
    },
    {
      id: 'univerzalije',
      naslov: 'Opće i pojedinačno: problem univerzalija',
      pokriva: [UN, ...SVI],
      blokovi: [
        { p: 'Pred tobom su dvije crvene jabuke. Svaka je **pojedinačna**: zauzima svoje mjesto i možeš pojesti jednu, a drugu ostaviti. No obje su „crvene” i obje su „jabuke”. Ono što se može pripisati mnogim pojedinačnim stvarima zove se **opće** ili **univerzalija**.' },
        { p: '**Problem univerzalija** glasi: postoji li ono opće stvarno, neovisno o mislima i riječima, ili postoji samo u umu ili jeziku? Ako postoji, gdje je: odvojeno od stvari ili u njima?' },
        { p: 'Antički filozof Porfirije postavio je, parafrazirano, pitanja postoje li rodovi i vrste stvarno ili samo u mislima, jesu li tjelesni ili netjelesni te postoje li odvojeno od osjetilnih stvari ili u njima. Ostavio ih je otvorenima, a srednjovjekovni su filozofi o njima opširno raspravljali.' },
        { tablica: { zaglavlje: ['Stajalište', 'Što je „crvenost”', 'Glavna poteškoća'], redci: [
          ['platonistički realizam: opće prije stvari', 'ideja koja postoji neovisno o crvenim stvarima', 'Kako odvojena ideja ima veze sa stvarima?'],
          ['umjereni (aristotelovski) realizam: opće u stvarima', 'zajednički oblik koji postoji samo u crvenim stvarima, a um ga izdvaja', 'Kako isto može biti cijelo u više stvari?'],
          ['konceptualizam: opće u umu', 'pojam koji um stvara uspoređujući stvari', 'Po čemu je pojam točan ako ništa opće nije izvan uma?'],
          ['nominalizam: postoje samo pojedinačne stvari', 'naziv ili znak kojim označujemo mnoge stvari', 'Zašto istim nazivom zovemo baš te stvari?'],
        ] } },
        { p: 'Abelard je isticao da su univerzalne riječi ono što se pripisuje mnogima, a da same stvari nisu univerzalne. Ockham je tvrdio da su opći samo znakovi, ponajprije pojmovi u umu. Granica između nominalizma i konceptualizma zato ovisi o tumačenju: Ockham se često naziva nominalistom, a ponekad i konceptualistom.' },
        { kljuc: ['Tri latinske formule', '**Ante rem**: opće prije stvari (platonizam). **In re**: opće u stvari (umjereni realizam). **Post rem**: opće nakon stvari, u umu ili jeziku (konceptualizam i nominalizam).'] },
        { p: 'Zašto je to važno? Znanost govori o vrstama i zakonima, a etika o pravdi i čovjeku. Ako je opće samo ime, treba objasniti zašto takve tvrdnje nisu proizvoljne. Ako je stvarno, treba objasniti kakvo mu postojanje pripada.' },
        { primjer: {
          id: 'pr-univerzalije', pokriva: [UN, '1.1.1', '1.1.4'],
          q: 'Zamišljeni razgovor. Iva: „Kad bi nestale sve pravedne osobe, pravednost bi i dalje postojala.” Marko: „Pravednost je samo riječ kojom skupljamo slične postupke.” Odredi stajališta i poveži ih s pojmovima imanentno i transcendentno.',
          koraci: ['Iva tvrdi da opće postoji neovisno o pojedinačnim slučajevima. To je platonistički realizam, opće prije stvari.', 'Pravednost tada nadilazi pojedine osobe i postupke, pa je u odnosu na njih transcendentna.', 'Marko priznaje samo pojedinačne postupke i riječ. To je nominalizam.', 'Umjereni realist rekao bi da je pravednost stvarna, ali samo u pravednim osobama i postupcima, dakle imanentna im.'],
          odgovor: 'Iva je platonistička realistica, a Marko nominalist. Umjereni realizam treća je mogućnost.',
        } },
        { greske: ['„Realizam o univerzalijama znači trezven, praktičan pogled na život.” Ovdje znači tvrdnju da opće stvarno postoji.', '„Nominalist niječe da postoje crvene jabuke.” On ne niječe jabuke, nego zasebnu stvarnost „crvenosti”.'] },
        { provjera: { q: '„Čovječnost postoji, ali samo u pojedinim ljudima; um je iz njih izdvaja.” Koje je to stajalište?', o: ['nominalizam', 'platonistički realizam', 'umjereni realizam', 'konceptualizam'], t: 2, exp: 'Opće je stvarno, ali nije odvojeno od pojedinačnih bića. To je opće „u stvari”. Konceptualist bi rekao da čovječnost kao nešto opće postoji samo u umu.' } },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-pitanja', vrsta: 'razvrstaj', naslov: 'Kakvo je to pitanje?', pokriva: ['1.1.1'],
      q: 'Svako pitanje smjesti u skupinu kojoj pripada.',
      skupine: ['filozofsko', 'znanstveno ili činjenično', 'pitanje ukusa'],
      stavke: [
        ['Postoji li svijet neovisno o onome tko ga promatra?', 0, 'Pita o temeljnoj pretpostavci svakog promatranja.'],
        ['Na kojoj temperaturi voda vrije na vrhu planine?', 1, 'Odgovor se dobiva mjerenjem i fizikalnom teorijom.'],
        ['Je li ljepše ljeto ili jesen?', 2, 'Izražava osobnu sklonost govornika.'],
        ['Što čovjeka čini istom osobom kroz godine?', 0, 'Traži razjašnjenje pojma istosti i osobe.'],
        ['Koliko kostiju ima odrastao čovjek?', 1, 'Podatak se utvrđuje brojenjem i anatomijom.'],
      ],
    },
    {
      id: 'v-priroda', vrsta: 'razvrstaj', naslov: 'Koje značenje prirode?', pokriva: [PR, '1.1.4'],
      q: 'Poveži rečenicu sa značenjem riječi „priroda”.',
      skupine: ['bit nečega', 'neizrađeno', 'urođene sklonosti'],
      stavke: [
        ['U prirodi je kruga da su sve točke ruba jednako udaljene od središta.', 0, 'Bez toga svojstva lik ne bi bio krug.'],
        ['Izlet smo proveli u prirodi, daleko od zgrada.', 1, 'Priroda se ovdje suprotstavlja onome što je izgradio čovjek.'],
        ['Od rođenja je mirne prirode.', 2, 'Riječ je o ćudi koju osoba nije stekla odgojem.'],
        ['Priroda je obećanja da nekoga obvezuje.', 0, 'Obveza pripada onomu što obećanje jest.'],
        ['Kamen je iz prirode, a cigla iz tvornice.', 1, 'Suprotstavljaju se nastalo bez čovjeka i proizvedeno.'],
      ],
    },
    {
      id: 'v-imanentno', vrsta: 'razvrstaj', naslov: 'Unutar ili iznad?', pokriva: [IM, '1.1.1'],
      q: 'Odredi je li ono o čemu tvrdnja govori imanentno ili transcendentno u odnosu na navedenu granicu.',
      skupine: ['imanentno', 'transcendentno'],
      stavke: [
        ['Forma stabla postoji u samome stablu.', 0, 'Forma je unutar pojedinačne stvari.'],
        ['Ideja ljepote postoji odvojeno od svih lijepih stvari.', 1, 'Ideja nadilazi osjetilne stvari.'],
        ['Božanstvo je istovjetno sa svijetom.', 0, 'Ništa božansko nije izvan svijeta.'],
        ['Stvoritelj nije dio svijeta koji je stvorio.', 1, 'Nadilazi granicu stvorenoga svijeta.'],
        ['Mjerilo za ocjenu neke teorije uzeto je iz same teorije.', 0, 'Ocjena ostaje unutar onoga što ocjenjuje.'],
      ],
    },
    {
      id: 'v-zakljucivanje', vrsta: 'poredaj', naslov: 'Od riječi do povezanog pojma', pokriva: ['1.1.2', '1.1.3', '1.1.4'],
      q: 'Poredaj korake obrade pojma „priroda” u tekstu, od prvoga do posljednjega.',
      niz: ['pronađi riječ „priroda” i pročitaj rečenice oko nje', 'odredi u kojem je značenju autor koristi', 'definiraj pojam u tom značenju', 'navedi srodne i suprotne pojmove', 'poveži ih s tvrdnjom koju autor brani'],
      exp: 'Značenje se najprije utvrđuje iz konteksta. Tek tada definicija i srodni pojmovi mogu poslužiti razumijevanju autorove tvrdnje.',
    },
    {
      id: 'v-definiraj', vrsta: 'otvoreni', naslov: 'Definiraj i poveži', pokriva: ['1.1.2', '1.1.3', '1.1.4', SV, PR, CO],
      q: 'Definiraj pojmove „svijet”, „priroda” i „čovjek” u po jednoj rečenici, navedi po jedan srodan ili suprotan pojam i objasni kako su ta tri pojma povezana.',
      kriteriji: ['Sve tri definicije navode bitno obilježje i nisu kružne.', 'Uz svaki je pojam naveden primjeren srodan ili suprotan pojam.', 'Odnos triju pojmova jasno je objašnjen.'],
      ogledni: 'Svijet je uređena cjelina svega što postoji (srodno: kozmos). Priroda je ono što nastaje i djeluje samo od sebe, bez ljudske izrade (suprotno: umjetno). Čovjek je razumno živo biće (srodno: osoba). Čovjek je dio prirode i svijeta, ali razumom može pitati o njihovoj cjelini i mijenjati prirodu.',
    },
    {
      id: 'v-analiza', vrsta: 'otvoreni', naslov: 'Analiziraj kratak tekst', pokriva: [PR, CO, IM, '1.1.1'],
      q: 'Zamišljeni tekst: „Ljudi vole reći da su iznad prirode jer grade mostove i pišu pjesme. No i ruka koja gradi i glava koja pjeva izrasle su iz nje. Nema u nama ničega što bi došlo izvana.” Odredi autorovu tvrdnju o čovjeku, protumači značenje riječi „priroda” i reci je li njegov stav imanentan ili transcendentan. Zatim iznesi jedan prigovor.',
      kriteriji: ['Tvrdnja: čovjek je u cijelosti dio prirode.', '„Priroda” je protumačena kao cjelina iz koje sve u čovjeku nastaje.', 'Stav je određen kao imanentan i obrazložen.', 'Prigovor je relevantan i potkrijepljen razlogom.'],
      ogledni: 'Autor tvrdi da čovjek ne stoji iznad prirode. Priroda je za njega sve iz čega nastaju i tijelo i misao. Stav je imanentan jer ne priznaje ništa u čovjeku što dolazi izvana. Moglo bi se prigovoriti da podrijetlo iz prirode još ne dokazuje da razum nema posebna obilježja: možemo ocjenjivati vlastite porive, a ne samo slijediti ih.',
    },
    {
      id: 'v-univerzalije', vrsta: 'otvoreni', naslov: 'Dva psa, jedno ime', pokriva: [UN, IM, '1.1.2'],
      q: 'Dva različita psa zovemo istim imenom „pas”. Objasni kako bi to protumačili platonistički realist i nominalist. Koje ti je objašnjenje uvjerljivije i zašto?',
      kriteriji: ['Točno je objašnjen platonistički realizam: opće postoji odvojeno od pojedinačnih pasa.', 'Točno je objašnjen nominalizam: postoje pojedinačni psi i opći naziv ili znak.', 'Vlastiti je stav potkrijepljen razlogom i uzima u obzir barem jednu poteškoću.'],
      ogledni: 'Platonist bi rekao da su oba psa psi jer imaju udjela u ideji psa, koja ih nadilazi. Nominalist bi rekao da postoje samo ta dva psa i naziv koji im pridajemo zbog sličnosti. Uvjerljiviji mi je nominalizam jer ne uvodi nevidljive ideje, no mora objasniti je li i sama sličnost nešto opće.',
    },
  ],

  kviz: [
    { q: 'Po čemu se filozofsko pitanje ponajprije prepoznaje?', o: ['Dotiče temeljne pojmove i traži argumentiran odgovor.', 'Ima samo jedan odgovor koji se nalazi u enciklopediji.', 'Rješava se jednim dobro pripremljenim laboratorijskim pokusom.', 'Odgovor ovisi isključivo o tome što se kome sviđa.'], t: 0, pokriva: ['1.1.1'], exp: 'Filozofsko pitanje traži razjašnjenje pojmova i pretpostavki, a odgovor se brani razlozima.' },
    { q: 'Koje su dvije sastavnice klasične definicije?', o: ['primjer i protuprimjer pojma', 'najbliži rod i vrsna razlika', 'naziv i njegovo podrijetlo', 'tvrdnja i njezin zaključak'], t: 1, pokriva: ['1.1.2'], exp: 'Rodni pojam smješta ono što definiramo, a vrsna razlika ga izdvaja unutar roda.' },
    { q: 'Koji niz ide od općenitijega prema manje općenitom pojmu?', o: ['čovjek, živo biće, biće', 'živo biće, biće, čovjek', 'biće, živo biće, čovjek', 'čovjek, biće, živo biće'], t: 2, pokriva: ['1.1.4', '1.1.3'], exp: 'Svaki sljedeći pojam ima bogatiji sadržaj i uži opseg.' },
    { q: 'Koji skup navodi temeljne pojmove rasprave o postojanju i svijetu?', o: ['vrlina, dužnost, krivnja', 'premisa, dokaz, zaključak', 'ljepota, ukus, uzvišeno', 'bitak, bit, priroda'], t: 3, pokriva: ['1.1.3'], exp: 'Bitak, bit i priroda temeljni su pojmovi metafizičke rasprave. Ostali skupovi pripadaju ponajprije etici, logici i estetici.' },
    { q: 'Što u filozofiji najčešće znači „svijet”?', o: ['samo planet Zemlju i njegovu površinu', 'cjelinu svega što postoji i njezin poredak', 'skup svih država i njihovih stanovnika', 'ono što pojedinac upravo sada vidi'], t: 1, pokriva: [SV], exp: 'Filozofija o svijetu pita kao o cjelini, a ne samo o Zemlji ili ljudima.' },
    { q: 'Zašto prema Kantu svijet kao cjelinu ne možemo iskusiti?', o: ['Jer se svijet mijenja prebrzo za naša osjetila.', 'Jer je svijet samo san onoga koji ga promatra.', 'Jer nam ljudsko znanje još nije dovoljno napredovalo.', 'Jer su iskustvu uvijek dani samo njegovi dijelovi.'], t: 3, pokriva: [SV], exp: 'Cjelina svih pojava ideja je uma. Ni bolji instrumenti ne daju je kao predmet iskustva.' },
    { q: 'U rečenici „U prirodi je čovjeka da pita” riječ „priroda” znači', o: ['ono što čovjeku bitno pripada', 'neizgrađeni krajolik oko čovjeka', 'sve biljne i životinjske vrste', 'ono što se uči samo u školi'], t: 0, pokriva: [PR], exp: 'Govori se o tome kakav je čovjek po sebi, dakle o biti ili urođenom ustrojstvu.' },
    { q: 'Koji par ispravno pokazuje prirodnu i umjetnu stvar u Aristotelovu smislu?', o: ['stol i stolica', 'kamen i rijeka', 'žir i krevet', 'kuća i most'], t: 2, pokriva: [PR], exp: 'Žir sam od sebe razvija hrast, a krevet svoj oblik dobiva od majstora.' },
    { q: 'Koja je tvrdnja o čovjeku primjer filozofske, a ne samo biološke?', o: ['Čovjek ima četverodijelno srce i toplu krv.', 'Čovjek je biće kojemu je bitno pitati o smislu.', 'Čovjek udiše kisik, a izdiše ugljikov dioksid.', 'Čovjek probavlja hranu uz pomoć enzima.'], t: 1, pokriva: [CO], exp: 'Tvrdnja govori o tome što je za čovjeka bitno i može se braniti ili pobijati argumentima.' },
    { q: 'Koji je filozof, prema uobičajenom tumačenju, čovjeka shvatio bez unaprijed zadane biti?', o: ['Aristotel', 'Platon', 'Descartes', 'Sartre'], t: 3, pokriva: [CO], exp: 'Sartre drži da čovjek najprije postoji, a ono što jest oblikuje vlastitim izborima.' },
    { q: 'Koja tvrdnja izražava imanentnost Boga u svijetu?', o: ['Bog je posve izvan svijeta i ne djeluje u njemu.', 'Bog postoji prije svijeta i odvojen je od njega.', 'Bog i priroda jedna su te ista stvarnost.', 'Bog se ne može ni zamisliti unutar svijeta.'], t: 2, pokriva: [IM], exp: 'Ako su Bog i priroda jedno, Bog nije izvan svijeta. To je panteistička misao.' },
    { q: 'Nominalist o pojmu „ljepota” najvjerojatnije kaže:', o: ['To je opći naziv; postoje samo pojedine lijepe stvari.', 'To je vječna ideja odvojena od lijepih stvari.', 'To je stvarni oblik prisutan u svakoj lijepoj stvari.', 'To je jedina stvar koja uistinu i potpuno postoji.'], t: 0, pokriva: [UN], exp: 'Nominalizam ne priznaje zasebnu opću stvarnost, nego pojedinačne stvari i opće znakove.' },
  ],

  sazetak: [
    ['Filozofsko pitanje', 'Pita o temeljnim pojmovima i pretpostavkama; odgovor se brani argumentima.'],
    ['Pojam i definicija', 'Pojam ima sadržaj i opseg. Definicija navodi rod i vrsnu razliku.'],
    ['Svijet', 'Cjelina svega što postoji i njezin poredak; raspravlja se ovisi li o umu.'],
    ['Priroda', 'Može značiti sve prirodno, neizrađeno, bit ili urođene sklonosti.'],
    ['Čovjek', 'Dio prirode koji pita o sebi i svijetu; shvaćanja se razlikuju po onome što smatraju bitnim.'],
    ['Imanentno i transcendentno', 'Unutar granice ili iznad nje; uvijek odredi o kojoj je granici riječ.'],
    ['Univerzalije', 'Spor o tome postoji li opće prije stvari, u stvarima ili samo u umu i jeziku.'],
  ],

  kartice: [
    ['filozofsko pitanje', 'pitanje o temeljnim pojmovima i razlozima koje ne rješava sam podatak'],
    ['argument', 'razlozi (premise) kojima se podupire zaključak'],
    ['pojam', 'misao o onome što je nečemu zajedničko ili bitno'],
    ['sadržaj pojma', 'skup obilježja koja se misle u pojmu'],
    ['opseg pojma', 'sve na što se pojam odnosi'],
    ['metafizika', 'grana filozofije o najopćenitijim obilježjima svega što jest'],
    ['svijet', 'cjelina svega što postoji, shvaćena i kao poredak'],
    ['priroda', 'sve prirodno, ono neizrađeno, bit ili urođena sklonost, ovisno o kontekstu'],
    ['filozofska antropologija', 'filozofsko istraživanje toga što je čovjek'],
    ['imanentno', 'ono što je unutar nečega i pripada mu'],
    ['transcendentno', 'ono što nadilazi granicu iskustva ili svijeta'],
    ['univerzalija', 'ono opće što se pripisuje mnogim pojedinačnim stvarima'],
    ['umjereni realizam', 'opće je stvarno, ali postoji u pojedinačnim stvarima'],
    ['konceptualizam', 'opće postoji kao pojam u umu'],
    ['nominalizam', 'postoje samo pojedinačne stvari; opći su samo nazivi ili znakovi'],
  ],

  ciljevi: [
    ['Mogu prepoznati filozofsko pitanje i odrediti temeljne pojmove u njemu.', ['1.1.1']],
    ['Mogu definirati pojam navodeći rod i vrsnu razliku te provjeriti definiciju.', ['1.1.2']],
    ['Mogu navesti temeljne pojmove rasprave o postojanju i svijetu.', ['1.1.3']],
    ['Mogu povezati nadređene, podređene, srodne i suprotne pojmove.', ['1.1.4']],
    ['Mogu objasniti što znači svijet kao cjelina.', [SV]],
    ['Mogu razlikovati značenja pojma priroda u zadanom tekstu.', [PR]],
    ['Mogu usporediti shvaćanja čovjeka i razlikovati bitno od slučajnoga.', [CO]],
    ['Mogu razlikovati imanentno od transcendentnoga s obzirom na zadanu granicu.', [IM]],
    ['Mogu objasniti problem univerzalija i usporediti glavna stajališta.', [UN]],
  ],
}

export default poglavlje
