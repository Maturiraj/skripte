// F12 · Vrlina i dobar život. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski; zamišljeni likovi i tekstovi tako su označeni.
const N = '3.1.4'
const PV = '3.1.5'
const VR = '3/vrlina'
const SR = '3/sreca'
const UZ = '3/uzitak'
const RZ = '3/razboritost'
const SOK = '3/sokrat-i-eticki-intelektualizam'
const PL = '3/platon-o-vrlini'
const AR = '3/aristotel-i-etika-vrline'
const EU = '3/eudajmonizam'
const HED = '3/hedonizam'
const HEL = '3/helenisticke-skole'

const poglavlje = {
  broj: 12,
  oznaka: 'F12',
  naslov: 'Vrlina i dobar život',
  uvod: 'Što znači živjeti dobro: ugodno se osjećati, biti dobar čovjek ili oboje? U ovom poglavlju povezuješ pojmove vrline, sreće, užitka i razboritosti te uspoređuješ odgovore Sokrata, Platona, Aristotela i helenističkih škola.',
  trajanje: '110 min',

  dijagnostika: [
    { q: 'Što se u antičkoj etici misli pod vrlinom?', o: ['Trajnu izvrsnost karaktera ili uma zbog koje čovjek dobro živi i postupa.', 'Jedan pohvalan čin koji je netko slučajno izveo u povoljnim okolnostima.', 'Poslušno izvršavanje svakog pravila koje trenutačno vrijedi u zajednici.', 'Ugodan osjećaj koji nastaje kad nas drugi ljudi pohvale za naše postupke.'], t: 0, exp: 'Vrlina (krepost) nije jednokratan čin ni osjećaj, nego postojana osobina koja se očituje u djelovanju.', lekcija: 'pojmovi' },
    { q: 'Što tvrdi hedonizam?', o: ['Vrlina je jedino dobro, a ugoda nema baš nikakvu vrijednost.', 'Užitak je najviše dobro ili ono što život čini dobrim.', 'Dobro je ono što nalaže dužnost, bez obzira na posljedice.', 'Sreća je stvar pukoga slučaja i nitko na nju ne može utjecati.'], t: 1, exp: 'Naziv dolazi od grčke riječi hedone, užitak. Hedonizam ne mora značiti neumjerenost.', lekcija: 'pojmovi' },
    { q: 'Kojem se filozofu pripisuje misao da je vrlina znanje?', o: ['Epikuru, utemeljitelju škole poznate kao Vrt', 'Pironu, začetniku antičkoga skepticizma', 'Sokratu, kako ga prikazuju Platonovi dijalozi', 'Diogenu, najpoznatijem predstavniku kinika'], t: 2, exp: 'To stajalište zove se etički intelektualizam. Sokrat nije ništa zapisao, pa ga poznajemo preko drugih, osobito Platona.', lekcija: 'sokrat' },
    { q: 'Kako Aristotel određuje etičku vrlinu s obzirom na krajnosti?', o: ['kao potpuno uklanjanje svih osjećaja iz odluke', 'kao točnu aritmetičku polovicu, jednaku za sve', 'kao uvijek onu krajnost koju je teže postići', 'kao sredinu između suviška i manjka, primjerenu nama'], t: 3, exp: 'Sredina nije matematički prosjek: ovisi o osobi i okolnostima, a određuje je razboritost.', lekcija: 'aristotel' },
    { q: 'Koja je helenistička škola učila da je vrlina jedino pravo dobro?', o: ['stoici', 'epikurejci', 'kirenaici', 'skeptici'], t: 0, exp: 'Za stoike su zdravlje, bogatstvo i ugled „ravnodušne stvari”: mogu imati vrijednost, ali sreća o njima ne ovisi.', lekcija: 'helenizam' },
  ],

  lekcije: [
    {
      id: 'pojmovi',
      naslov: 'Pojmovi za raspravu o dobrom životu',
      pokriva: [N, PV, VR, SR, UZ, RZ, EU, HED],
      blokovi: [
        { p: 'Kad pitaš kako živjeti, trebaju ti točni pojmovi. **Vrlina** ili **krepost** (grčki arete) je izvrsnost: za čovjeka to je postojana osobina zbog koje dobro misli, osjeća i postupa. Hrabrost, umjerenost, pravednost i mudrost klasični su primjeri.' },
        { p: '**Sreća** (grčki eudaimonia) u antičkoj etici nije samo dobro raspoloženje. Znači uspio, ispunjen život promatran u cjelini. Zato netko može biti trenutačno veseo, a da ne živi dobro, i obratno: proživljavati težak dan unutar dobra života.' },
        { p: '**Užitak** je doživljaj ugode, tjelesne ili duševne, ili stanje bez boli i nemira. **Razboritost** (grčki phronesis) je praktična mudrost: sposobnost da u konkretnoj situaciji prosudiš što je dobro učiniti, kada, kako i prema kome.' },
        { p: '**Eudajmonizam** je skupni naziv za etike kojima je sreća (eudaimonia) krajnji cilj djelovanja. **Hedonizam** je stajalište da je užitak najviše dobro. Ta se dva naziva ne isključuju: eudajmonizam kaže **koji je cilj**, a o tome **u čemu se sreća sastoji** postoje različiti odgovori. Hedonist poput Epikura odgovara: u ugodi.' },
        { tablica: { naslov: 'Kako se pojmovi povezuju', zaglavlje: ['Pojam', 'Na koje pitanje odgovara', 'Veza s ostalima'], redci: [
          ['sreća', 'Čemu u konačnici težim?', 'cilj kojemu vrline i užitci mogu pridonositi'],
          ['vrlina', 'Kakav čovjek trebam biti?', 'za jedne put k sreći, za druge sama jezgra sreće'],
          ['razboritost', 'Što je sada dobro učiniti?', 'povezuje opće ciljeve s pojedinom situacijom'],
          ['užitak', 'Što je ugodno?', 'za hedoniste mjerilo dobra, za druge tek dio ili pratnja dobra života'],
        ] } },
        { savjet: ['Navesti ili povezati?', 'Kad **navodiš** pojmove, imenuj one koji pripadaju raspravi. Kad ih **povezuješ**, napiši rečenicu u kojoj se vidi odnos: „Razboritost određuje što vrlina traži u ovoj situaciji.”'] },
        { primjer: {
          id: 'pr-pojmovi', pokriva: [N, PV, VR, SR, UZ, RZ],
          q: 'Zamišljeni učenik Tin može cijelu večer igrati igru ili pomoći prijatelju koji ne razumije gradivo. Koje pojmove uključuje rasprava i kako ih povezati?',
          koraci: ['Navedi pojmove: užitak (igra), vrlina (velikodušnost, odanost prijatelju), razboritost (prosudba) i sreća (život u cjelini).', 'Poveži ih: razboritost pita koliko je pomoć potrebna i što Tin duguje sebi i prijatelju.', 'Provjeri cilj: odluka se ne mjeri samo ugodom te večeri, nego time kakvim čovjekom Tin postaje.'],
          odgovor: 'Rasprava nije puki izbor između užitka i dužnosti. Razboritost odmjerava situaciju, a vrline i užitak procjenjuju se s obzirom na sreću kao cjelinu života.',
        } },
        { provjera: { q: 'U kojem su odnosu eudajmonizam i hedonizam?', o: ['Potpune su suprotnosti, jer nijedan eudajmonist ne cijeni nikakav užitak.', 'Dva su naziva za isto učenje, jer je svaka sreća samo tjelesna ugoda.', 'Mogu se preklopiti ako se sreća shvati kao život ispunjen ugodom.', 'Nemaju dodirnih točaka, jer prvi govori o spoznaji, a drugi o državi.'], t: 2, exp: 'Eudajmonizam određuje sreću kao cilj; hedonistički odgovor na pitanje što je sreća glasi: ugodan život.' } },
      ],
    },
    {
      id: 'sokrat',
      naslov: 'Sokrat: vrlina je znanje',
      pokriva: [SOK, VR, SR, EU, N, PV],
      blokovi: [
        { p: '**Sokrat** (oko 469. – 399. pr. Kr.) nije ostavio spise. Njegovu misao rekonstruiramo ponajprije iz Platonovih ranih dijaloga, pa treba imati na umu da je granica između Sokrata i Platona stvar tumačenja. Ondje Sokrat sugovornike ispituje o tome što je hrabrost, pobožnost ili pravednost i pokazuje da često ne znaju ono što misle da znaju.' },
        { p: '**Etički intelektualizam** je stajalište da je za dobro djelovanje presudno znanje: tko zaista zna što je dobro, to će i činiti. Zlo se čini iz neznanja, to jest iz pogrešne procjene dobra. Nitko ne bira svjesno ono što smatra lošim za sebe.' },
        { p: 'Posljedica je da Sokrat odbacuje ono što Grci nazivaju **akrazija**: da netko zna što je bolje, a ipak učini gore jer ga svlada želja. Po njemu takav čovjek u trenutku odluke zapravo ne zna, nego mu se blizak užitak čini većim nego što jest.' },
        { p: 'Budući da je vrlina znanje, ona se barem u načelu može tražiti i poučavati razgovorom, premda Platonovi dijalozi to pitanje ostavljaju otvorenim. Briga za dušu važnija je od bogatstva i ugleda, a vrlina je ključ sreće.' },
        { kljuc: ['Lanac intelektualizma', 'Svi žele ono što je za njih dobro. Vrlina je znanje o dobru. Zato onaj tko zna postupa dobro, a onaj tko postupa loše griješi u znanju.'] },
        { primjer: {
          id: 'pr-sokrat', pokriva: [SOK, VR, PV],
          q: 'Zamišljena učenica Lucija kaže: „Znam da mi je san važan, ali svejedno do tri ujutro gledam serije.” Kako bi to objasnio Sokrat, a što bi mu se moglo prigovoriti?',
          koraci: ['Sokratovski odgovor: Lucija ponavlja da je san važan, ali to još nije znanje koje obuhvaća pravu procjenu.', 'U trenutku odluke bliska joj se ugoda čini većom od kasnije štete.', 'Prigovor iz iskustva: čini se da ljudi katkad posve jasno vide što je bolje, a ipak popuste želji.'],
          odgovor: 'Za Sokrata je problem u pogrešnoj procjeni, a ne u znanju koje je poraženo. Kritičar, primjerice Aristotel, traži potanje objašnjenje kako strast može zasjeniti ono što inače znamo.',
        } },
        { greske: ['„Sokrat tvrdi da je dovoljno naučiti definiciju napamet.” Znanje o kojemu govori jest razumijevanje koje vodi cijeli život.', '„Sokrat smatra da ljudi nikad ne čine zlo.” Čine ga, ali iz neznanja o tome što je doista dobro.'] },
        { provjera: { q: 'Kako etički intelektualist objašnjava loš postupak?', o: ['Čovjek je dobro znao što je najbolje, ali je htio nauditi sebi.', 'Čovjek se rodio zao, pa nikakva pouka to ne može promijeniti.', 'Čovjek je poslušao razum, koji uvijek vodi prema užitku.', 'Čovjek je pogrešno procijenio što je za njega zaista dobro.'], t: 3, exp: 'Izvor lošega djelovanja jest neznanje, odnosno kriva procjena dobra.' } },
      ],
    },
    {
      id: 'platon',
      naslov: 'Platon: sklad duše',
      pokriva: [PL, VR, SR, RZ, EU, N, PV],
      blokovi: [
        { p: '**Platon** (oko 427. – 347. pr. Kr.) u djelu *Država* razlikuje tri dijela duše: **razumski**, **voljni** (srčani) i **požudni**. Oni mogu biti u sukobu, primjerice kad želiš ono što razumom odbacuješ. Time Platon ide dalje od jednostavnog intelektualizma: nije dovoljno znati, nego i ostali dijelovi duše moraju biti odgojeni.' },
        { tablica: { naslov: 'Četiri temeljne (kardinalne) vrline', zaglavlje: ['Vrlina', 'Gdje se očituje', 'Što znači'], redci: [
          ['mudrost', 'razumski dio', 'zna što je dobro za cijelu dušu i njome upravlja'],
          ['hrabrost', 'voljni dio', 'ustraje uz ono što razum prosudi, i kad je teško'],
          ['umjerenost', 'sklad svih dijelova', 'dijelovi su suglasni da razum treba vladati'],
          ['pravednost', 'cijela duša', 'svaki dio obavlja svoj posao i ne preuzima tuđi'],
        ] } },
        { p: 'Pravednost je za Platona unutarnji red, nalik zdravlju duše. Zato pravedan čovjek živi bolje od nepravednoga, čak i kad nepravedni izvana izgleda uspješnije. Temelj mudrosti je spoznaja ideje dobra. O tome kako se isti ustroj prenosi na državu učiš u poglavlju o političkoj zajednici.' },
        { kljuc: ['Vrlina kao sklad', 'Dobar život nije gušenje svake želje, nego poredak u kojem razum vodi, volja ga podupire, a požuda prihvaća mjeru.'] },
        { primjer: {
          id: 'pr-platon', pokriva: [PL, VR, RZ, SR],
          q: 'Zamišljeni Roko zna da bi trebao priznati pogrešku momčadi, ali ga je strah ruganja, a privlači ga i da sve prešuti te ode na zabavu. Analiziraj situaciju Platonovim pojmovima.',
          koraci: ['Razum prosuđuje da je priznanje dobro (mudrost).', 'Voljni dio treba stati uz razum i izdržati neugodu (hrabrost), a požudni prihvatiti odgodu ugode (umjerenost).', 'Ako svaki dio obavlja svoju ulogu, u Roku vlada red koji Platon naziva pravednošću.'],
          odgovor: 'Roko postupa vrlo tek kad razum vodi, a ostali ga dijelovi duše prate. Takav sklad Platon smatra uvjetom sretna života.',
        } },
        { provjera: { q: 'Što je za Platona pravednost u duši?', o: ['stanje u kojem svaki dio duše obavlja svoju zadaću', 'stanje u kojem su sva tri dijela duše jednako moćna', 'stanje u kojem požuda dobiva sve što zatraži od razuma', 'stanje u kojem je voljni dio potpuno uklonio razumski'], t: 0, exp: 'Pravednost nije jednaka vlast dijelova, nego red u kojemu razum vodi i svatko radi svoje.' } },
      ],
    },
    {
      id: 'aristotel',
      naslov: 'Aristotel i etika vrline',
      pokriva: [AR, VR, SR, RZ, UZ, EU, N, PV],
      blokovi: [
        { p: '**Aristotel** (384. – 322. pr. Kr.) polazi od toga da sve djelovanje teži nekom dobru. Najviše je ono koje želimo radi njega samoga, a to je **sreća**. Ona je djelatnost duše u skladu s vrlinom, i to kroz cijeli život. Potrebna su i neka **vanjska dobra**, poput zdravlja, prijatelja i osnovnih sredstava, pa sreća djelomično ovisi i o okolnostima.' },
        { p: 'Vrline dijeli na **etičke** (karakterne), kao što su hrabrost, umjerenost i darežljivost, i **dijanoetičke** (umne), među kojima su mudrost i razboritost. Etičke stječemo **navikom**: pravedan postaješ čineći pravedna djela. Umne se razvijaju ponajviše poukom i iskustvom.' },
        { tablica: { naslov: 'Sredina između krajnosti', zaglavlje: ['Manjak', 'Vrlina (sredina)', 'Suvišak'], redci: [
          ['kukavičluk', 'hrabrost', 'drska nepromišljenost'],
          ['neosjetljivost za ugodu', 'umjerenost', 'razuzdanost'],
          ['škrtost', 'darežljivost', 'rasipnost'],
        ] } },
        { p: '**Sredina** nije isti broj za sve: ona je primjerena osobi i situaciji. Određuje je **razboritost**, onako kako bi je odredio razborit čovjek. Nema ni svaki čin sredinu: ne postoji prava mjera krađe ili ubojstva.' },
        { p: 'Vrli čovjek ne čini dobro škrgućući zubima, nego u tome nalazi i **užitak**. Užitak za Aristotela prati i upotpunjuje dobru djelatnost, ali nije sam po sebi mjerilo dobra života. U desetoj knjizi *Nikomahove etike* najvišom srećom naziva misaono promatranje; o tome kako se ono odnosi prema životu etičkih vrlina tumači se različito.' },
        { kljuc: ['Etika vrline', 'Središnje pitanje nije samo „Koji je čin ispravan?”, nego „Kakav čovjek trebam postati?”.'] },
        { primjer: {
          id: 'pr-aristotel', pokriva: [AR, VR, RZ, PV],
          q: 'Zamišljena Dora vidi da se stariji učenici rugaju mlađemu. Što bi ovdje bila hrabrost kao sredina?',
          koraci: ['Odredi krajnosti: okrenuti glavu iz straha (manjak) ili se sama zaletjeti u tučnjavu (suvišak).', 'Razboritošću procijeni opasnost, vlastite mogućnosti i tko može pomoći.', 'Odaberi primjeren čin, primjerice stati uz mlađega, jasno reći da prestanu i pozvati nastavnika.'],
          odgovor: 'Hrabrost nije odsutnost straha, nego primjereno djelovanje unatoč njemu. Koji je čin primjeren, pokazuje razboritost.',
        } },
        { greske: ['„Sredina znači uvijek reagirati mlako.” Na tešku nepravdu primjerena reakcija može biti vrlo odlučna.', '„Jedno dobro djelo čini čovjeka vrlim.” Vrlina je trajno stanje koje uključuje izbor i naviku.'] },
        { provjera: { q: 'Kako se prema Aristotelu stječu etičke vrline?', o: ['Rađamo se s potpuno razvijenim vrlinama koje samo trebamo sačuvati.', 'Vježbom i navikom, ponavljanjem postupaka kakve vrli ljudi čine.', 'Isključivo čitanjem definicija, bez ikakva praktičnog iskustva.', 'Uklanjanjem svih želja i povlačenjem iz života zajednice.'], t: 1, exp: 'Po prirodi imamo sposobnost steći vrline, a ozbiljujemo je navikom.' } },
      ],
    },
    {
      id: 'helenizam',
      naslov: 'Helenističke škole: kako do mira',
      pokriva: [HEL, HED, UZ, SR, VR, RZ, EU, N, PV],
      blokovi: [
        { p: 'U helenističkom razdoblju (od kraja 4. st. pr. Kr.) filozofija se snažno shvaća kao **umijeće života**. Različite škole traže sreću, često opisanu kao **nepomućenost duše** (ataraksija), ali različitim putovima.' },
        { p: '**Kinici**, među njima Diogen iz Sinope, nadovezuju se na Sokrata: žive jednostavno i „po prirodi” te prkose društvenim konvencijama. Stariji su od helenizma, no snažno su utjecali na stoike. **Skeptici** (začetnik je Piron) uzdržavaju se od suda o tome kakve su stvari po sebi, pa i o tome što je po prirodi dobro, a mir dolazi kao posljedica. O njihovim argumentima o spoznaji učiš u osmom poglavlju.' },
        { p: '**Stoici** (utemeljitelj je Zenon iz Kitija) uče da je **vrlina jedino dobro** i dovoljna za sreću. Zdravlje i bogatstvo „ravnodušne su stvari”, premda je neke od njih razumno radije izabrati. Živjeti treba u skladu s prirodom i umom: razlikovati ono što je u tvojoj moći, poput prosudbi i izbora, od onoga što nije. Štetne strasti počivaju na pogrešnim sudovima.' },
        { p: '**Epikur** (341. – 270. pr. Kr.) zastupa hedonizam: užitak je početak i cilj sretna života. No najviše cijeni trajnu ugodu, to jest odsutnost tjelesne boli i duševnog nemira. Razlikuje prirodne i nužne želje (hrana, sigurnost), prirodne, ali nenužne (raskošna jela) i prazne (neograničena slava i bogatstvo). Razboritost odvaguje koji užitak donosi veću kasniju bol.' },
        { p: 'Epikurov hedonizam razlikuje se od hedonizma **kirenaika**, čiji je predstavnik Aristip: oni naglašavaju prisutni, osobito tjelesni užitak.' },
        { tablica: { naslov: 'Usporedba putova', zaglavlje: ['Škola', 'Put prema dobrom životu', 'Odnos prema užitku'], redci: [
          ['kinici', 'jednostavnost i neovisnost', 'sumnjičavi prema ugodama koje čine ovisnim'],
          ['stoici', 'vrlina i život po umu', 'užitak nije dobro'],
          ['epikurejci', 'razborit izbor želja', 'trajna ugoda najviše je dobro'],
          ['skeptici', 'suzdržavanje od suda', 'ne tvrde da je po prirodi dobar ili loš'],
        ] } },
        { primjer: {
          id: 'pr-helenizam', pokriva: [HEL, HED, UZ, SR, EU],
          q: 'Zamišljeni Vito nije primljen na željeni studij. Kako bi mu pristupili stoik i epikurejac?',
          koraci: ['Stoik razdvaja ono što je bilo u Vitovoj moći (trud, prosudbe) od ishoda koji nije u potpunosti ovisio o njemu.', 'Epikurejac pita koja se želja krije iza studija: potreba za sigurnošću ili prazna želja za ugledom.', 'Usporedi cilj: obojica traže mir, ali stoik kroz vrlinu, a epikurejac kroz ugodan život bez nemira.'],
          odgovor: 'Stoik bi rekao da neuspjeh ne oduzima ono jedino dobro, vrlinu. Epikurejac bi savjetovao da Vito preispita želje i izabere put koji donosi manje nemira.',
        } },
        { provjera: { q: 'Koji bi izbor najbolje odgovarao Epikurovu učenju?', o: ['Svaku večer prirediti gozbu kako bi tjelesna ugoda bila što jača.', 'Odbaciti svaku ugodu jer je jedino dobro izdržati što više boli.', 'Jesti jednostavno s prijateljima i ne stvarati si prazne želje.', 'Skupljati slavu bez granice jer ona uklanja svaki strah i nemir.'], t: 2, exp: 'Epikur traži mir i odsutnost boli, a jednostavne potrebe i prijateljstvo tomu najviše pridonose.' } },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-pojmovi', vrsta: 'razvrstaj', naslov: 'Koji je to pojam?', pokriva: [N, VR, SR, UZ, RZ],
      q: 'Svaki zamišljeni opis pridruži pojmu koji on ponajprije oslikava.',
      skupine: ['vrlina', 'sreća (eudaimonia)', 'užitak', 'razboritost'],
      stavke: [
        ['Ana godinama pošteno postupa, i kad joj to nije korisno.', 0, 'Riječ je o postojanoj osobini karaktera, a ne o jednom činu.'],
        ['Starac za svoj život kao cjelinu može reći da je bio ispunjen i dobar.', 1, 'Sreća se u antičkom smislu odnosi na cijeli uspio život.'],
        ['Nakon dugog trčanja Iva s ugodom pije hladnu vodu.', 2, 'Opisan je trenutačni doživljaj ugode.'],
        ['Marko procjenjuje kada i kako prijatelju reći neugodnu istinu.', 3, 'Praktična prosudba o pojedinačnoj situaciji jest razboritost.'],
      ],
    },
    {
      id: 'v-skole', vrsta: 'razvrstaj', naslov: 'Tko to govori?', pokriva: [SOK, PL, AR, HEL, HED, VR],
      q: 'Svaku parafraziranu misao pridruži filozofu ili školi.',
      skupine: ['Sokrat', 'Platon', 'Aristotel', 'stoici', 'epikurejci'],
      stavke: [
        ['Tko čini zlo, ne zna što je doista dobro.', 0, 'To je temeljna misao etičkog intelektualizma.'],
        ['Pravedna je duša u kojoj svaki od triju dijelova radi svoj posao.', 1, 'Trodijelna duša i sklad obilježja su Platonove Države.'],
        ['Vrlina je sredina između suviška i manjka.', 2, 'Nauk o sredini pripada Aristotelovoj etici.'],
        ['Jedino je vrlina dobro; bogatstvo je ravnodušna stvar.', 3, 'Stoici vanjske stvari ne ubrajaju među dobra.'],
        ['Cilj je ugoda shvaćena kao mir duše i tijelo bez boli.', 4, 'Tako Epikur određuje najviši užitak.'],
      ],
    },
    {
      id: 'v-odluka', vrsta: 'poredaj', naslov: 'Razborita odluka', pokriva: [AR, RZ, VR, PV],
      q: 'Zamišljeni učenik želi postupiti hrabro. Poredaj korake od početne situacije do stečene vrline, u aristotelovskom duhu.',
      niz: ['Uočava da se prijatelju nanosi nepravda.', 'Odvaguje okolnosti i prepoznaje krajnosti koje treba izbjeći.', 'Izabire primjeren čin i izvršava ga.', 'Ponavljanjem takvih izbora stječe postojanu hrabrost.'],
      exp: 'Razboritost polazi od uočene situacije, određuje mjeru i vodi izbor, a navikom iz pojedinačnih činova nastaje vrlina.',
    },
    {
      id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Analiziraj kratak tekst', pokriva: [HED, UZ, SR, EU, HEL, N, PV],
      q: 'Zamišljeni tekst: „Dobar život je skup što jačih trenutaka. Danas uživaj, o sutra ne razmišljaj, jer samo ono što osjećaš sada nešto vrijedi.” Izdvoji tezu, poveži pojmove užitka i sreće i vrednuj tekst s Epikurova gledišta.',
      kriteriji: ['Izdvaja hedonističku tezu i objašnjava da se sreća u tekstu svodi na zbroj trenutačnih jakih užitaka.', 'Primjenjuje Epikurovo razlikovanje: odsutnost boli i nemira, mjeru u željama i računanje s kasnijim posljedicama.'],
      ogledni: 'Teza je da je sreća zbroj jakih sadašnjih užitaka. Takav je stav blizak kirenaičkom naglasku na prisutnom užitku. Epikur bi prihvatio da je ugoda dobro, ali bi prigovorio da neki užitci donose veću bol i nemir. Zato razboritost ponekad nalaže da se ugode odreknemo radi trajnijeg mira.',
    },
    {
      id: 'v-sokrat-aristotel', vrsta: 'otvoreni', naslov: 'Je li znati dovoljno?', pokriva: [SOK, AR, PL, VR],
      q: 'Usporedi Sokratov i Aristotelov odgovor na pitanje je li znanje dovoljno za vrlinu. Navedi kako tome pridonosi Platonova podjela duše.',
      kriteriji: ['Točno suprotstavlja Sokratovo izjednačavanje vrline i znanja Aristotelovu naglasku na navici, izboru i razboritosti.', 'Objašnjava da sukob dijelova duše kod Platona otvara pitanje odgoja želja, a ne samo razuma.'],
      ogledni: 'Sokrat drži da onaj tko zna dobro i čini dobro. Aristotel smatra da etičku vrlinu treba steći navikom, da osjećaji moraju biti odgojeni i da razboritost prosuđuje pojedinu situaciju. Platonova trodijelna duša pokazuje da se požuda može suprotstaviti razumu, pa vrlina traži sklad svih dijelova.',
    },
    {
      id: 'v-sreca', vrsta: 'otvoreni', naslov: 'Vrednuj stoički odgovor', pokriva: [HEL, AR, SR, EU, VR],
      q: 'Zamišljena osoba izgubila je zdravlje i imovinu, ali postupa pošteno. Može li biti sretna? Usporedi stoički i Aristotelov odgovor i zauzmi obrazložen stav.',
      kriteriji: ['Razlikuje stoičku tezu da je vrlina dovoljna za sreću od Aristotelove da su potrebna i neka vanjska dobra.', 'Iznosi vlastiti stav s razlogom i uzima u obzir barem jedan prigovor.'],
      ogledni: 'Stoik odgovara potvrdno jer je jedino dobro, vrlina, sačuvano. Aristotel bi priznao da poštena osoba ostaje plemenita, ali bi velike nesreće mogle narušiti njezinu sreću. Smatram da vrlina čovjeku daje oslonac, ali teška bolest ipak sužava mogućnosti djelovanja. Stoik bi prigovorio da time sreću prepuštam slučaju.',
    },
    {
      id: 'v-dileme', vrsta: 'otvoreni', naslov: 'Poveži pojmove u vlastitoj dilemi', pokriva: [N, PV, VR, SR, UZ, RZ, PL],
      q: 'Zamisli dilemu u kojoj se ugoda i neka vrlina sukobljuju. Ukratko je opiši, navedi barem tri pojma iz poglavlja i poveži ih, a zatim pokaži kako bi Platon opisao sukob u duši.',
      kriteriji: ['Navodi barem tri relevantna pojma i jasno opisuje odnose među njima na primjeru.', 'Sukob tumači dijelovima duše i skladom pod vodstvom razuma.'],
      ogledni: 'Sara je obećala pomoći baki, a zove je društvo na izlet. Izlet nudi užitak, održano obećanje izražava vrlinu pouzdanosti, a razboritost procjenjuje može li se pomoć pošteno odgoditi i što pridonosi dobru životu, odnosno sreći. Platonovski, požuda vuče na izlet, razum prosuđuje, a voljni dio treba stati uz razum.',
    },
  ],

  kviz: [
    { q: 'Koji opis najbolje odgovara pojmu razboritosti?', o: ['sposobnost da se teorijski dokažu nužne i vječne istine', 'praktična prosudba o tome što je dobro u danoj situaciji', 'oprez koji čovjeka uvijek odvraća od svakoga rizičnog čina', 'vještina da se vlastita korist prikaže kao opće dobro'], t: 1, pokriva: [RZ, N], exp: 'Razboritost je praktična mudrost. Nije isto što i bojažljivost ni lukavost.' },
    { q: 'Što eudaimonia u antičkoj etici ponajprije znači?', o: ['uspio i ispunjen život u cjelini', 'kratkotrajno i vrlo snažno veselje', 'povoljan stjecaj vanjskih okolnosti', 'ugled koji čovjek uživa među drugima'], t: 0, pokriva: [SR, EU], exp: 'Eudaimonia se odnosi na to živi li čovjek dobro, a ne na trenutačno raspoloženje.' },
    { q: 'Koja tvrdnja ispravno povezuje vrlinu i razboritost kod Aristotela?', o: ['Razboritost zamjenjuje vrlinu, pa dobar karakter nije potreban.', 'Vrlina isključuje prosudbu jer za svaki slučaj postoji pravilo.', 'Razboritost određuje primjerenu sredinu u etičkom djelovanju.', 'Vrlina i razboritost uvijek traže suprotne postupke od čovjeka.'], t: 2, pokriva: [AR, RZ, PV], exp: 'Etička vrlina i razboritost međusobno se traže: prva usmjerava na dobar cilj, druga nalazi što konkretno učiniti.' },
    { q: 'Zašto po Sokratu nitko ne čini zlo svojevoljno u punom smislu?', o: ['jer bogovi unaprijed određuju svaki ljudski postupak', 'jer zakoni zajednice onemogućuju svaki loš izbor', 'jer ljudi nemaju nikakve želje koje bi ih mogle zavesti', 'jer svatko želi vlastito dobro, a griješi u znanju o njemu'], t: 3, pokriva: [SOK], exp: 'Loš izbor posljedica je toga što se nešto štetno pogrešno smatra dobrim.' },
    { q: 'Koji niz sadržava četiri temeljne vrline iz Platonove Države?', o: ['mudrost, hrabrost, umjerenost, pravednost', 'vjera, ufanje, ljubav, poniznost', 'darežljivost, duhovitost, blagost, ponos', 'znanje, mnijenje, vjerovanje, nagađanje'], t: 0, pokriva: [PL, VR], exp: 'To su četiri kardinalne vrline; pravednost je red među dijelovima duše.' },
    { q: 'Koji je primjer Aristotelove sredine između dviju krajnosti?', o: ['rasipnost između hrabrosti i kukavičluka', 'darežljivost između škrtosti i rasipnosti', 'škrtost između darežljivosti i umjerenosti', 'kukavičluk između drskosti i hrabrosti'], t: 1, pokriva: [AR, VR], exp: 'Darežljiv čovjek daje primjereno: ne premalo i ne pretjerano.' },
    { q: 'Kako Aristotel gleda na užitak u dobrom životu?', o: ['Jedino je mjerilo dobra, pa je najjači užitak uvijek najbolji.', 'Posve je zao, pa ga vrli čovjek mora u svemu izbjegavati.', 'Prati i upotpunjuje dobru djelatnost, ali nije jedino mjerilo.', 'Nema nikakve veze s karakterom ni s onim što čovjek čini.'], t: 2, pokriva: [UZ, AR], exp: 'Vrli čovjek uživa u dobru djelovanju; vrijednost užitka ovisi o djelatnosti koju prati.' },
    { q: 'Što je zajedničko eudajmonističkim etikama?', o: ['odbacivanje svake ugode kao prepreke moralu', 'tvrdnja da se vrline stječu samo rođenjem', 'procjena čina isključivo po zakonu države', 'usmjerenost na sreću kao krajnji cilj života'], t: 3, pokriva: [EU, SR, PV], exp: 'Razlikuju se po tome u čemu vide sreću i kako do nje dolaze.' },
    { q: 'Koja se želja za Epikura ubraja među prazne?', o: ['želja za neograničenim bogatstvom i slavom', 'želja za hranom kojom se utažuje glad', 'želja za vodom nakon dugog hodanja', 'želja za zaklonom od velike hladnoće'], t: 0, pokriva: [HED, HEL, UZ], exp: 'Prazne želje nemaju prirodnu granicu, pa stvaraju trajan nemir.' },
    { q: 'Što stoici misle o zdravlju i bogatstvu?', o: ['Jedina su prava dobra i bez njih vrlina nema smisla.', 'Ravnodušne su stvari: o njima sreća čovjeka ne ovisi.', 'Zla su koja mudrac mora uništiti čim ih primijeti.', 'Sigurni su znakovi da je netko postigao mudrost.'], t: 1, pokriva: [HEL, VR, SR], exp: 'Neke ravnodušne stvari razumno je radije izabrati, ali nisu dobra u strogom smislu.' },
    { q: 'Kako se antički skeptik nastoji približiti duševnom miru?', o: ['Dokazuje koja je jedina istinita teorija o najvišem dobru.', 'Traži što više ugoda i o njima sastavlja čvrsta pravila.', 'Uzdržava se od suda o tome što je po prirodi dobro ili zlo.', 'Napušta svaki postupak dok ne stekne potpuno sigurno znanje.'], t: 2, pokriva: [HEL, SR], exp: 'Skeptik i dalje živi prema pojavama i običajima, ali se ne veže uz tvrdnje o naravi dobra.' },
    { q: 'Zamišljena Mia odbija treći komad torte jer zna da bi joj poslije bilo loše, a druženje želi upamtiti kao ugodno. Što njezin izbor najbolje pokazuje?', o: ['da je svaki užitak loš i da ga treba odbaciti', 'da o dobru životu odlučuje samo jačina ugode', 'da se vrlina sastoji u potpunom odricanju od jela', 'razborito odmjeravanje sadašnje ugode i kasnije boli'], t: 3, pokriva: [UZ, RZ, HED, N], exp: 'Mia ne odbacuje užitak, nego ga odvaguje prema posljedicama.' },
  ],

  sazetak: [
    ['vrlina', 'Postojana izvrsnost zbog koje čovjek dobro živi i postupa.'],
    ['sreća', 'Eudaimonia: uspio i ispunjen život u cjelini, krajnji cilj eudajmonizma.'],
    ['užitak i hedonizam', 'Hedonizam u ugodi vidi najviše dobro; hedonizmi se razlikuju po tome koju ugodu cijene.'],
    ['razboritost', 'Praktična prosudba o tome što je dobro učiniti u određenoj situaciji.'],
    ['Sokrat', 'Vrlina je znanje; zlo se čini iz neznanja.'],
    ['Platon', 'Sklad triju dijelova duše pod vodstvom razuma; četiri temeljne vrline.'],
    ['Aristotel', 'Sreća je djelatnost duše u skladu s vrlinom; etičke vrline stječu se navikom i pogađaju sredinu.'],
    ['helenističke škole', 'Traže mir duše: kinici jednostavnošću, stoici vrlinom, epikurejci razboritom ugodom, skeptici suzdržavanjem od suda.'],
  ],

  kartice: [
    ['vrlina (arete)', 'postojana izvrsnost karaktera ili uma'],
    ['eudaimonia', 'sreća kao dobar i ispunjen život u cjelini'],
    ['eudajmonizam', 'etika kojoj je sreća krajnji cilj djelovanja'],
    ['užitak', 'doživljaj ugode ili stanje bez boli i nemira'],
    ['hedonizam', 'stajalište da je užitak najviše dobro'],
    ['razboritost (phronesis)', 'praktična mudrost u pojedinačnoj situaciji'],
    ['etički intelektualizam', 'vrlina je znanje, a zlo proizlazi iz neznanja'],
    ['akrazija', 'djelovanje protiv vlastite prosudbe o boljem'],
    ['kardinalne vrline', 'mudrost, hrabrost, umjerenost i pravednost'],
    ['aristotelovska sredina', 'prava mjera između manjka i suviška, primjerena osobi i situaciji'],
    ['dijanoetičke vrline', 'umne vrline, među njima mudrost i razboritost'],
    ['ataraksija', 'nepomućenost, mir duše'],
    ['ravnodušne stvari', 'za stoike ono što nije ni dobro ni zlo, poput bogatstva'],
    ['kinici', 'škola jednostavnog života po prirodi nasuprot konvencijama'],
  ],

  ciljevi: [
    ['Navodim temeljne pojmove važne za raspravu o djelovanju i orijentaciji.', [N]],
    ['Povezujem vrlinu, sreću, užitak i razboritost na konkretnom primjeru.', [PV, VR, SR, UZ, RZ]],
    ['Objašnjavam Sokratov etički intelektualizam i vrednujem ga.', [SOK]],
    ['Tumačim Platonovo učenje o vrlini kao skladu duše.', [PL]],
    ['Objašnjavam Aristotelovu etiku vrline, sredinu i ulogu navike.', [AR]],
    ['Razlikujem eudajmonizam i hedonizam te objašnjavam njihovo moguće preklapanje.', [EU, HED]],
    ['Uspoređujem odgovore helenističkih škola na pitanje o dobrom životu.', [HEL]],
  ],
}

export default poglavlje
