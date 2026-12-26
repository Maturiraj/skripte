// F17 · Država i društveni ugovor. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski; zamišljeni likovi i tekstovi tako su označeni.
const N = '4.1.4'
const PV = '4.1.5'
const DR = '4/drzava'
const DU = '4/teorije-drustvenog-ugovora'
const HB = '4/hobbes'
const LO = '4/locke-o-vlasti'
const RO = '4/rousseau-o-opcoj-volji'

const poglavlje = {
  broj: 17,
  oznaka: 'F17',
  naslov: 'Država i društveni ugovor',
  uvod: 'Zašto bi itko morao slušati državu? Teorije društvenog ugovora odgovaraju da se opravdana vlast temelji na pristanku onih kojima se vlada. U ovom poglavlju povezuješ temeljne pojmove i uspoređuješ Hobbesa, Lockea i Rousseaua.',
  trajanje: '110 min',

  dijagnostika: [
    { q: 'Što najbolje opisuje državu?', o: ['svaku skupinu ljudi koju povezuju zajednički jezik, običaji i sjećanja', 'trenutačnu vladu, odnosno osobe koje u nekom razdoblju obnašaju vlast', 'političku organizaciju s vlašću nad stanovništvom na određenom području', 'sve dobrovoljne udruge i odnose u kojima ljudi surađuju bez prisile'], t: 2, exp: 'Država ima stanovništvo, područje i vlast. Ne treba je poistovjetiti s narodom, vladom ni društvom.', lekcija: 'pojmovi' },
    { q: 'Što je „prirodno stanje” u teorijama društvenog ugovora?', o: ['zamišljeno ili stvarno stanje ljudi bez zajedničke političke vlasti', 'život u netaknutoj prirodi, daleko od gradova i suvremene tehnike', 'stanje u kojem država postupa onako kako nalažu njezini običaji', 'prvo razdoblje povijesti o kojemu imamo pouzdane pisane izvore'], t: 0, exp: 'Ključno je da nema zajedničke vlasti koja bi presuđivala sporove, a ne gdje ljudi žive.', lekcija: 'ugovor' },
    { q: 'Kako Hobbes opisuje prirodno stanje?', o: ['kao sretnu zajednicu u kojoj nitko ne želi ono što ima drugi', 'kao uređeno društvo s neovisnim sudcima i sigurnim vlasništvom', 'kao stanje u kojem je opća volja već izražena u zakonima', 'kao stanje nesigurnosti koje naginje ratu svih protiv svih'], t: 3, exp: 'Bez zajedničke vlasti koja ulijeva strahopoštovanje vladaju suparništvo, nepovjerenje i želja za ugledom.', lekcija: 'hobbes' },
    { q: 'Što prema Lockeu narod smije ako vlast teško prekrši povjereno joj?', o: ['samo moliti vladara da se popravi i strpljivo čekati', 'pružiti otpor i uspostaviti novu zakonodavnu vlast', 'ništa, jer je jednom dani pristanak posve neopoziv', 'jedino napustiti državu i ostaviti vlasti sav imetak'], t: 1, exp: 'Vlast je za Lockea povjerena pod uvjetom da štiti prava; kad ih sustavno ugrožava, narod je smije zamijeniti.', lekcija: 'locke' },
    { q: 'Na što je prema Rousseauu usmjerena opća volja?', o: ['na zbroj svih pojedinačnih želja i osobnih koristi', 'na želju vladara da očuva vlastiti položaj i ugled', 'na zajedničko dobro građana kao članova cjeline', 'na korist najbrojnije skupine na štetu svih ostalih'], t: 2, exp: 'Rousseau razlikuje opću volju od volje svih, koja je samo zbroj posebnih interesa.', lekcija: 'rousseau' },
  ],

  lekcije: [
    {
      id: 'pojmovi',
      naslov: 'Država i pojmovi rasprave o društvu',
      pokriva: [N, PV, DR],
      blokovi: [
        { p: 'Pitanje o **društvu primjerenome čovjeku** glasi: kako urediti zajednički život da odgovara onome što ljudi jesu i što im je potrebno? Odgovor traži jasne pojmove. **Pojedinac** je pojedinačan čovjek sa svojim potrebama i izborima. **Društvo** je cjelina odnosa među ljudima, od obitelji i prijateljstva do gospodarstva i udruga. **Politička zajednica** su ljudi povezani zajedničkim ustanovama i pravilima o kojima se javno odlučuje.' },
        { p: '**Država** je politička organizacija koja na određenom području ima vlast nad stanovništvom: donosi zakone, provodi ih i sudi o njihovu kršenju, po potrebi i prisilom. Obično se ističu tri sastavnice: **stanovništvo**, **područje** i **suverena vlast**. **Suverenitet** je vrhovna vlast, ona nad kojom u državi nema više.' },
        { p: 'Državu razlikuj od **vlade**, koja je jedno tijelo vlasti i mijenja se, i od **društva**, koje obuhvaća mnogo više od političkih ustanova. Promjena vlade nakon izbora ne znači da je nastala nova država.' },
        { tablica: { naslov: 'Pojmovi kojima prosuđuješ vlast', zaglavlje: ['Pojam', 'Značenje', 'Pitanje koje postavlja'], redci: [
          ['sloboda', 'mogućnost djelovanja bez tuđe prisile ili po vlastitim zakonima', 'Što smijem i tko o tome odlučuje?'],
          ['jednakost', 'jednak moralni ili pravni status ljudi', 'Vrijede li pravila za sve jednako?'],
          ['prava', 'opravdani zahtjevi koje drugi i vlast moraju poštovati', 'Što mi nitko ne smije oduzeti?'],
          ['legalnost', 'usklađenost s važećim zakonom', 'Je li to po zakonu?'],
          ['legitimnost', 'opravdanost vlasti ili postupka', 'S kojim se pravom vlada?'],
        ] } },
        { p: 'Legalnost i legitimnost nisu isto. Zakon može biti uredno donesen, a ipak nepravedan; pobuna protiv tiranije može biti nezakonita, a ljudi je mogu smatrati opravdanom. Upravo pitanje **legitimnosti** pokreće teorije društvenog ugovora.' },
        { kljuc: ['Povezana mreža pojmova', 'Država ima vlast; vlast ograničava slobodu; prema ugovornim teorijama to je ograničenje opravdano (legitimno) samo ako se može obrazložiti slobodnim i jednakim ljudima, primjerice njihovim pristankom i zaštitom njihovih prava.'] },
        { savjet: ['Od navođenja do povezivanja', 'Kad **navodiš** pojmove, izdvoji one koji pripadaju pitanju. Kad ih **povezuješ**, pokaži odnos riječima kao što su „štiti”, „ograničava”, „opravdava” ili „pretpostavlja”.'] },
        { primjer: {
          id: 'pr-pojmovi', pokriva: [N, PV, DR],
          q: 'Zamišljena država zakonom zabranjuje sva javna okupljanja. Zakon je izglasan po propisanom postupku. Koje pojmove uključuje rasprava i kako ih povezati?',
          koraci: ['Navedi pojmove: država, vlast, zakon, sloboda, prava, legalnost i legitimnost.', 'Utvrdi legalnost: zabrana je donesena po propisanom postupku.', 'Ispitaj legitimnost: ograničava li vlast slobodu s razlogom koji bi slobodni i jednaki građani mogli prihvatiti?'],
          odgovor: 'Zabrana je legalna, ali iz toga ne slijedi da je legitimna. Država svojom prisilom ograničava slobodu pa to mora opravdati, osobito kad zahvaća prava svih građana.',
        } },
        { provjera: { q: 'Koja rečenica ispravno povezuje legalnost i legitimnost?', o: ['Zakonit postupak uvijek je i opravdan, jer zakon određuje što je pravedno.', 'Postupak može biti zakonit, a da se ipak osporava njegova opravdanost.', 'Legitimnost je samo stručniji naziv za postupanje prema slovu zakona.', 'Legalnost se tiče morala, a legitimnost isključivo sudskih postupaka.'], t: 1, exp: 'Legalnost pita je li nešto po zakonu, a legitimnost je li opravdano.' } },
      ],
    },
    {
      id: 'ugovor',
      naslov: 'Ideja društvenog ugovora',
      pokriva: [N, PV, DU, DR],
      blokovi: [
        { p: '**Teorije društvenog ugovora** opravdavaju političku vlast sporazumom, odnosno pristankom ljudi koji joj se podvrgavaju. Vlast se ne objašnjava samo snagom, podrijetlom vladara ili Božjom voljom, nego onime što bi ljudi imali razloga prihvatiti.' },
        { p: 'Većina klasičnih verzija ima tri koraka. Prvo se opisuje **prirodno stanje**, to jest život bez zajedničke političke vlasti. Zatim se pokazuju njegovi **nedostatci**. Na kraju se određuje **ugovor**: čega se ljudi odriču, što zauzvrat dobivaju i kakvu vlast time uspostavljaju.' },
        { p: 'Ugovor se uglavnom ne mora shvatiti kao stvaran potpisani dokument. On je ponajprije **misaoni pokus**: pomaže provjeriti koju bi vlast razumni ljudi mogli prihvatiti. Koliko pojedini autor prirodno stanje smatra i povijesnom činjenicom, razlikuje se i o tome postoje tumačenja.' },
        { tablica: { naslov: 'Lanac ugovorne teorije', zaglavlje: ['Korak', 'Pitanje', 'Pojmovi'], redci: [
          ['prirodno stanje', 'Kako se živi bez države?', 'sloboda, jednakost, sigurnost'],
          ['ugovor', 'Na što pristajemo i zašto?', 'pristanak, obveza, prava'],
          ['politička vlast', 'Što smije država?', 'suverenitet, zakon, legitimnost'],
        ] } },
        { p: 'Čest je prigovor da stvarni ljudi takav ugovor nikad nisu sklopili. **David Hume** tvrdio je da su vlasti povijesno često nastajale osvajanjem i silom te da puko življenje u zemlji ne dokazuje pristanak, jer mnogi nemaju stvarnu mogućnost otići.' },
        { kljuc: ['Pristanak i obveza', 'Središnja je misao: ako si na vlast s razlogom pristao ili pristala, imaš obvezu slušati je. Spor je o tome kakav pristanak vrijedi i dokle obveza seže.'] },
        { primjer: {
          id: 'pr-ugovor', pokriva: [DU, DR, PV, N],
          q: 'Zamišljeni brodolomci na otoku svađaju se oko pitke vode i odlučuju se dogovoriti o pravilima i čuvaru zalihe. Rekonstruiraj dogovor u duhu ugovorne teorije.',
          koraci: ['Prirodno stanje: nema zajedničkih pravila ni suca, svatko uzima koliko može.', 'Nedostatak: sukobi i nesigurnost štete svima.', 'Ugovor: svaki se odriče samovoljnog uzimanja, a zauzvrat dobiva zajamčen udio i nekoga tko provodi pravila.'],
          odgovor: 'Vlast čuvara opravdana je pristankom i svrhom radi koje je dana. Ostaje pitanje smiju li mu brodolomci oduzeti ovlast ako zalihu zadrži za sebe; na njega Hobbes, Locke i Rousseau ne odgovaraju jednako.',
        } },
        { provjera: { q: 'Čemu ponajprije služi prirodno stanje u ugovornoj teoriji?', o: ['dokazivanju točnog datuma nastanka prve države', 'opisivanju prirodnih ljepota koje država treba čuvati', 'pokazivanju zašto i kakva je politička vlast potrebna', 'opravdavanju svake vlasti koja je nekoć postojala'], t: 2, exp: 'Usporedbom sa životom bez vlasti pokazuje se što vlast rješava i gdje su joj granice.' } },
      ],
    },
    {
      id: 'hobbes',
      naslov: 'Hobbes: sigurnost i suveren',
      pokriva: [HB, DU, DR, PV, N],
      blokovi: [
        { p: '**Thomas Hobbes** (1588. – 1679.) svoju teoriju države najpoznatije iznosi u djelu *Levijatan* (1651.). Ljudi su u prirodnom stanju približno jednaki po sposobnosti da jedni drugima naude: i slabiji može ubiti jačega lukavstvom ili udruživanjem. Sukob potiču **suparništvo** za dobra, **nepovjerenje** i želja za **ugledom**.' },
        { p: 'Bez zajedničke vlasti nastaje stanje rata svih protiv svih. To ne znači neprekidne bitke, nego trajnu spremnost na sukob. Hobbes život u takvom stanju parafrazirano opisuje kao osamljen, bijedan, grub i kratak: nema sigurnog rada, gospodarstva ni znanosti.' },
        { p: 'Razum otkriva **prirodne zakone**, među kojima je temeljno tražiti mir. Radi mira ljudi se međusobnim sporazumom odriču prava na sve i ovlašćuju **suverena** (jednog čovjeka ili skupštinu) da djeluje u njihovo ime. Suveren nije stranka toga ugovora, pa ga podanici ne mogu optužiti da ga je prekršio.' },
        { p: 'Suverena vlast treba biti **nepodijeljena** i vrlo široka, jer podjela vodi natrag u sukob. Ipak, čovjek ne može prenijeti pravo na obranu vlastitoga života: smije se opirati onima koji ga žele ubiti. Obveza poslušnosti vezana je uz sposobnost suverena da štiti.' },
        { kljuc: ['Hobbesova razmjena', 'Manje prirodne slobode za više sigurnosti. Strah od nasilne smrti i razum vode ljude k jakoj državi.'] },
        { primjer: {
          id: 'pr-hobbes', pokriva: [HB, DU, DR],
          q: 'Zamišljeni građanin Vito kaže: „Zakon o noćnom redu mi se ne sviđa, pa ga nisam dužan poštovati.” Kako bi mu odgovorio hobbesovac?',
          koraci: ['Podsjeti na svrhu države: mir i sigurnost, koji nestaju ako svatko sam sudi o zakonima.', 'Pozovi se na ugovor: podanici su ovlastili suverena da odlučuje u njihovo ime.', 'Odredi granicu: otpor je razumljiv kad je izravno ugrožen život, a ne kad zakon samo smeta.'],
          odgovor: 'Vito je dužan poslušati, jer bi pravo svakoga da bira zakone vratilo nesigurnost. Kritičar može prigovoriti da tako širokoj vlasti nedostaje zaštita od zloporabe.',
        } },
        { greske: ['„Hobbes tvrdi da su ljudi u prirodnom stanju neprestano u borbi.” Rat je i trajna spremnost na sukob dok nema jamstva mira.', '„Suveren je nužno kralj.” Suveren može biti i skupština, premda Hobbes prednost daje monarhiji.'] },
        { provjera: { q: 'Tko prema Hobbesu sklapa ugovor kojim se uspostavlja suveren?', o: ['budući podanici međusobno, ovlašćujući suverena', 'suveren i narod kao dvije strane s uzajamnim dugom', 'vladari susjednih država radi razgraničenja zemlje', 'Bog i vladar, a narod ga poslije samo prihvaća'], t: 0, exp: 'Ljudi ugovaraju jedni s drugima; suveren nije stranka ugovora.' } },
      ],
    },
    {
      id: 'locke',
      naslov: 'Locke: vlast kao povjerenje',
      pokriva: [LO, DU, DR, PV, N],
      blokovi: [
        { p: '**John Locke** (1632. – 1704.) teoriju vlasti iznosi u *Drugoj raspravi o vladavini* (1689.). Njegovo prirodno stanje je stanje slobode i jednakosti, ali ne i samovolje: vrijedi **prirodni zakon** prema kojemu nitko ne smije drugome štetiti u životu, zdravlju, slobodi ili posjedu. Ljudi imaju prava i prije države.' },
        { p: '**Vlasništvo** Locke povezuje s **radom**: čovjek je vlasnik svoje osobe, pa rad kojim nešto obradi daje temelj za prisvajanje, uz ograničenja (primjerice, da se dobra ne upropaste). Koliko su ta ograničenja stroga, predmet je rasprava među tumačima.' },
        { p: 'Prirodno stanje ipak ima nedostatke: nema utvrđenog i poznatog zakona, nepristranog suca ni pouzdane sile koja provodi presude. Tko sudi u vlastitu sporu, lako je pristran. Zato ljudi pristankom osnivaju političko društvo, u kojemu odlučuje većina, a vlasti povjeravaju zaštitu prava.' },
        { p: '**Zakonodavna** vlast je vrhovna, ali nije neograničena: drži je se u **povjerenju**. Od nje Locke razlikuje **izvršnu** i **federativnu** (vanjske odnose, rat i mir). Ako vlast samovoljno zadire u prava ili izigra povjerenje, narod joj se smije oduprijeti i postaviti novu. To je **pravo na otpor**.' },
        { p: 'Pristanak može biti **izričit** ili **prešutan**. Prešutni Locke vidi, primjerice, u uživanju posjeda ili korištenju putova pod nekom vlašću. Kritičari, među njima Hume, dovode u pitanje je li takvo ponašanje doista pristanak.' },
        { kljuc: ['Ograničena vlada', 'Država ne stvara temeljna prava, nego ih treba štititi. Vlast koja ih krši gubi opravdanje.'] },
        { primjer: {
          id: 'pr-locke', pokriva: [LO, DU, PV],
          q: 'Zamišljena vlada bez zakona i sudske odluke oduzima obrtnicima radionice te zabranjuje predstavnicima da se sastanu. Prosudi slučaj s Lockeova gledišta.',
          koraci: ['Utvrdi prava: posjed i sloboda postoje prije vlade i ona ih je dužna štititi.', 'Provjeri povjerenje: vlada postupa samovoljno i onemogućuje zakonodavce.', 'Izvedi posljedicu: narod smije uskratiti poslušnost i uspostaviti novu vlast.'],
          odgovor: 'Vlada je izigrala svrhu radi koje je postavljena i time izgubila legitimnost. Locke zato dopušta otpor, ali ga ne opravdava svakom sitnom nepravdom.',
        } },
        { provjera: { q: 'Koji nedostatak Lockeova prirodnog stanja uklanja politička vlast?', o: ['potpunu odsutnost ikakvih prava i moralnih pravila', 'nemogućnost da čovjek radom išta prisvoji za sebe', 'prirodnu nejednakost zbog koje jedni moraju služiti', 'manjak poznatog zakona i nepristranog suca'], t: 3, exp: 'Prava i prirodni zakon već postoje, ali nedostaje pouzdana i nepristrana zaštita.' } },
      ],
    },
    {
      id: 'rousseau',
      naslov: 'Rousseau: opća volja i suverenost naroda',
      pokriva: [RO, DU, DR, PV, N],
      blokovi: [
        { p: '**Jean-Jacques Rousseau** (1712. – 1778.) u djelu *Društveni ugovor* (1762.) polazi od misli, ovdje parafrazirane, da se čovjek rađa slobodan, a posvuda živi u okovima. U ranijoj raspravi o nejednakosti prirodnog čovjeka prikazuje kao samostalnog, vođenog brigom za samoodržanje i sućuti. Nejednakost i ovisnost rastu s razvojem društva i vlasništva.' },
        { p: 'Problem ugovora jest: kako se udružiti tako da zajednica štiti svakoga, a svatko i dalje sluša samo sebe i ostaje slobodan? Rousseauov je odgovor da svaki član sebe i svoja prava predaje **cijeloj zajednici**. Budući da to čine svi jednako, nitko se ne podvrgava osobnom gospodaru, a svaki sudjeluje u vrhovnoj vlasti.' },
        { p: '**Opća volja** je volja građanskog tijela usmjerena na **zajedničko dobro**. **Volja svih** tek je zbroj posebnih, privatnih interesa. Opća volja izražava se u zakonima koji vrijede za sve. Posebne skupine sa svojim interesima mogu je iskriviti.' },
        { p: '**Suverenitet** pripada narodu i ne može se prenijeti ni podijeliti; Rousseau zato odbacuje da zastupnici mogu htjeti umjesto naroda. **Vlada** je samo izvršitelj zakona. Slušajući zakon u čijem donošenju sudjeluje, čovjek stječe **građansku** i **moralnu slobodu**.' },
        { p: 'Rousseau piše i da se onoga tko odbija slušati opću volju može prisiliti da bude slobodan. Jedni to tumače kao zaštitu od osobne ovisnosti, a drugi upozoravaju da takva misao može opravdati pritisak na manjinu. Riječ je o spornom mjestu.' },
        { kljuc: ['Sloboda pod vlastitim zakonom', 'Za Rousseaua sloboda nije samo odsutnost zapreka: slobodan je onaj tko živi po zakonu koji si sam, kao član suverenog naroda, propisuje.'] },
        { primjer: {
          id: 'pr-rousseau', pokriva: [RO, DU, DR, N],
          q: 'U zamišljenoj općini većina trgovaca glasa da se park pretvori u njihovo parkiralište jer svaki od njih od toga ima korist. Je li to nužno opća volja?',
          koraci: ['Razlikuj: zbroj privatnih koristi pripada volji svih ili volji posebne skupine.', 'Postavi pitanje opće volje: što je dobro za sve kao jednake građane?', 'Provjeri jednakost: pravilo ne smije povlastiti jednu skupinu na račun cjeline.'],
          odgovor: 'Nije nužno. Ni brojčana većina ne jamči opću volju ako glasači slijede samo posebni interes; presudna je usmjerenost na zajedničko dobro.',
        } },
        { greske: ['„Opća volja je ono što želi većina.” Glasanje je može pokazati samo ako građani pitaju za zajedničko dobro.', '„Rousseau želi povratak u prirodno stanje.” On traži legitiman oblik zajedničkog života.'] },
        { provjera: { q: 'Zašto Rousseau odbacuje predstavljanje suverena?', o: ['Smatra da narod nije sposoban ni za kakvo odlučivanje.', 'Smatra da se volja naroda ne može prenijeti na drugoga.', 'Smatra da zakone smije donositi jedino nasljedni monarh.', 'Smatra da državi uopće nisu potrebni zakoni ni vlada.'], t: 1, exp: 'Prenijeti na drugoga svoju zakonodavnu volju značilo bi odreći se slobode.' } },
      ],
    },
    {
      id: 'usporedba',
      naslov: 'Tri ugovora, tri države',
      pokriva: [HB, LO, RO, DU, DR, PV, N],
      blokovi: [
        { p: 'Sva trojica polaze od ljudi koji bez države nemaju zajedničku vlast i pitaju što je čini legitimnom. Razlikuju se jer drukčije vide čovjeka, glavnu opasnost i ono što ugovor treba sačuvati.' },
        { tablica: { naslov: 'Usporedba', zaglavlje: ['Pitanje', 'Hobbes', 'Locke', 'Rousseau'], redci: [
          ['prirodno stanje', 'nesigurnost i rat', 'sloboda pod prirodnim zakonom, ali bez nepristranog suca', 'samostalnost i sućut; izopačenje dolazi s društvom'],
          ['glavni cilj države', 'mir i sigurnost', 'zaštita života, slobode i posjeda', 'sloboda i zajedničko dobro'],
          ['vrhovna vlast', 'suveren kojega su ovlastili podanici', 'zakonodavna vlast povjerena od naroda', 'sam narod kroz opću volju'],
          ['granica poslušnosti', 'obrana vlastitoga života', 'otpor kad vlast izigra povjerenje', 'obvezuje zakon koji izražava opću volju'],
        ] } },
        { savjet: ['Usporedi po istom pitanju', 'Ne nižaj tri odvojena opisa. Odaberi pitanje (primjerice granice vlasti), reci kako svaki odgovara i objasni iz koje pretpostavke o prirodnom stanju razlika proizlazi.'] },
        { primjer: {
          id: 'pr-usporedba', pokriva: [HB, LO, RO, PV],
          q: 'Zamišljena država uvodi sveobuhvatan nadzor poruka i tvrdi da time štiti sigurnost. Što bi pitali Hobbes, Locke i Rousseau?',
          koraci: ['Hobbesovsko pitanje: služi li mjera miru? Suveren ima široku ovlast o tome prosuditi.', 'Lockeovsko pitanje: ostaje li vlast unutar povjerenja ili samovoljno zadire u slobodu i posjed?', 'Rousseauovsko pitanje: je li to zakon koji jednako vrijedi za sve i izražava zajedničko dobro?'],
          odgovor: 'Ista mjera dobiva različitu provjeru: sigurnost, zaštitu prava i opću volju. Primjena na suvremeni nadzor naše je tumačenje, a ne stav koji su ti autori izrekli.',
        } },
        { provjera: { q: 'Koji par ispravno povezuje autora i glavnu brigu?', o: ['Hobbes: izravno zakonodavstvo cijeloga naroda', 'Rousseau: nepodijeljena vlast radi straha od smrti', 'Locke: zaštita prava koja prethode vladi', 'Hobbes: pravo naroda da zamijeni svaku nevjernu vladu'], t: 2, exp: 'Za Lockea vlast postoji radi boljeg osiguranja prava koja ljudi već imaju.' } },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-pojmovi', vrsta: 'razvrstaj', naslov: 'Prepoznaj pojam', pokriva: [N, DR],
      q: 'Svaki zamišljeni opis pridruži pojmu koji on ponajprije oslikava.',
      skupine: ['država', 'društvo', 'legalnost', 'legitimnost'],
      stavke: [
        ['Ustanove na određenom području donose i provode zakone za stanovništvo.', 0, 'Spojeni su područje, stanovništvo i vlast, a to su sastavnice države.'],
        ['Susjedi, sportski klubovi i poduzeća tvore mrežu svakodnevnih odnosa.', 1, 'Društvo obuhvaća i odnose koji nisu dio državnih ustanova.'],
        ['Službenik provjerava je li odluka donesena po važećem propisu.', 2, 'Pita se samo o usklađenosti sa zakonom.'],
        ['Građani raspravljaju s kojim pravom ta vlast uopće zapovijeda.', 3, 'Riječ je o opravdanosti vlasti, a ne samo o propisu.'],
      ],
    },
    {
      id: 'v-autori', vrsta: 'razvrstaj', naslov: 'Tko bi to rekao?', pokriva: [HB, LO, RO, DU],
      q: 'Svaku parafraziranu misao pridruži autoru.',
      skupine: ['Hobbes', 'Locke', 'Rousseau'],
      stavke: [
        ['Bez zajedničke vlasti nitko nije siguran, pa je mir prva potreba.', 0, 'Nesigurnost prirodnog stanja središte je Hobbesova argumenta.'],
        ['Zakonodavci drže vlast u povjerenju i narod ih smije smijeniti.', 1, 'Povjerenje i pravo na otpor obilježavaju Lockeovu teoriju.'],
        ['Suverenost naroda ne može se predati zastupnicima.', 2, 'Neprenosiva suverenost pripada Rousseauovu nauku.'],
        ['Suveren nije stranka ugovora kojim su ga ljudi ovlastili.', 0, 'U Hobbesa se podanici sporazumijevaju međusobno.'],
        ['Rad daje temelj za vlasništvo i prije nego što postoji vlada.', 1, 'Locke prisvajanje povezuje s radom u prirodnom stanju.'],
        ['Zbroj posebnih interesa nije isto što i volja za zajedničko dobro.', 2, 'To je razlika između volje svih i opće volje.'],
      ],
    },
    {
      id: 'v-lanac', vrsta: 'poredaj', naslov: 'Hobbesov argument', pokriva: [HB, DU, PV],
      q: 'Poredaj korake argumenta od polazišta do zaključka.',
      niz: ['Ljudi žive bez zajedničke vlasti i približno su jednako ranjivi.', 'Suparništvo, nepovjerenje i želja za ugledom stvaraju stalnu opasnost.', 'Razum upućuje da treba tražiti mir.', 'Ljudi se međusobno sporazume i ovlaste suverena.', 'Suveren provodi zakone i štiti podanike, a oni su mu dužni poslušnost.'],
      exp: 'Argument kreće od stanja bez vlasti, pokazuje njegovu opasnost, uvodi razumsko rješenje i tek iz ugovora izvodi obvezu.',
    },
    {
      id: 'v-veze', vrsta: 'otvoreni', naslov: 'Poveži pojmove', pokriva: [N, PV, DR, DU],
      q: 'U 4–6 rečenica navedi najmanje četiri pojma važna za pitanje o društvu primjerenome čovjeku i poveži ih s idejom društvenog ugovora.',
      kriteriji: ['Navedena su najmanje četiri relevantna pojma, među njima država.', 'Odnosi među pojmovima izričito su objašnjeni.', 'Pojmovi su povezani s pristankom kao opravdanjem vlasti.'],
      ogledni: 'Društvo primjereno čovjeku treba štititi slobodu i prava te poštovati jednakost. Država pritom zakonima ograničava dio slobode pojedinca. Takvo ograničenje nije legitimno samo zato što je legalno. Prema ugovornim teorijama opravdava ga pristanak ljudi koji zauzvrat dobivaju zaštitu i jednaka pravila.',
    },
    {
      id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Analiziraj zamišljeni govor', pokriva: [LO, DU, DR, PV],
      q: 'Zamišljeni tekst: „Državu smo osnovali da čuva ono što je naše. Ako nam njezini čelnici sami, bez zakona, uzimaju domove, više nismo dužni slušati ih kao da ništa nije bilo.” Kojem je autoru ugovorne teorije govor najbliži? Obrazloži i navedi jedan mogući prigovor.',
      kriteriji: ['Prepoznata je Lockeova teorija.', 'Objašnjeni su zaštita prava i povjerenje kao temelj vlasti te pravo na otpor.', 'Naveden je smislen prigovor ili teškoća, s obrazloženjem.'],
      ogledni: 'Govor je najbliži Lockeu: država postoji radi zaštite prava, a vlast je čelnicima samo povjerena. Samovoljno oduzimanje domova izigrava to povjerenje i opravdava otpor. Može se prigovoriti da nije jasno tko presuđuje je li povreda dovoljno teška, pa bi različite skupine mogle svaka za sebe proglasiti pravo na pobunu.',
    },
    {
      id: 'v-volja', vrsta: 'otvoreni', naslov: 'Opća volja i manjina', pokriva: [RO, DR, PV],
      q: 'Objasni razliku između opće volje i volje svih na vlastitom zamišljenom primjeru. Zatim ocijeni može li pozivanje na opću volju ugroziti manjinu.',
      kriteriji: ['Ispravno su razlikovane opća volja i volja svih.', 'Primjer je jasan i usklađen s objašnjenjem.', 'Iznesena je ocjena opasnosti za manjinu s razlogom.'],
      ogledni: 'Ako svaki stanar zamišljene zgrade glasa samo prema tome što njemu štedi novac, zbroj glasova pokazuje volju svih. Opća volja pita što je dobro za sve, primjerice popravak dizala koji treba i slabije pokretnima. Opasnost ipak postoji: vlast može svoj interes nazvati općom voljom i ušutkati manjinu. Zato pravila moraju vrijediti za sve i mora se moći raspravljati.',
    },
    {
      id: 'v-usporedba', vrsta: 'otvoreni', naslov: 'Usporedi granice vlasti', pokriva: [HB, LO, RO, DU, N],
      q: 'Usporedi Hobbesa, Lockea i Rousseaua prema jednom pitanju: što ograničava vlast ili obvezu poslušnosti? Zaključi koji ti je odgovor najuvjerljiviji.',
      kriteriji: ['Točno je prikazan Hobbesov odgovor.', 'Točno je prikazan Lockeov odgovor.', 'Točno je prikazan Rousseauov odgovor.', 'Vlastita ocjena potkrijepljena je razlogom.'],
      ogledni: 'Hobbes daje suverenu vrlo široku vlast, ali čovjek se smije braniti kad mu je ugrožen život. Locke vlast veže uz zaštitu prava i dopušta otpor kad se povjerenje izigra. Rousseau traži da zakon izražava opću volju suverenog naroda, a ne posebni interes. Najuvjerljiviji mi je Locke jer daje prepoznatljiva mjerila zloporabe, iako ostaje spor o tome tko o njima sudi.',
    },
    {
      id: 'v-koraci', vrsta: 'poredaj', naslov: 'Od prava do otpora', pokriva: [LO, DU, PV, N],
      q: 'Poredaj korake Lockeova objašnjenja vlasti.',
      niz: ['Ljudi su slobodni i jednaki te ih obvezuje prirodni zakon.', 'Bez nepristranog suca prava su nesigurna.', 'Ljudi pristankom osnivaju političko društvo.', 'Zakonodavna vlast povjerava se radi zaštite prava.', 'Ako vlast izigra povjerenje, narod je smije zamijeniti.'],
      exp: 'Prava prethode vladi; nedostatci prirodnog stanja objašnjavaju njezinu svrhu, a iz svrhe slijedi granica vlasti.',
    },
  ],

  kviz: [
    { q: 'Koja skupina navodi tri uobičajene sastavnice države?', o: ['stanovništvo, područje i suverena vlast', 'jezik, religija i zajedničko podrijetlo', 'stranke, izbori i dnevni mediji', 'tržište, novac i privatna poduzeća'], t: 0, pokriva: [DR, N], exp: 'Država se obično određuje stanovništvom, područjem i vrhovnom vlašću.' },
    { q: 'Što znači da je neka vlast legitimna?', o: ['da posjeduje dovoljno sile da svaki otpor brzo uguši', 'da je opravdana, tj. da s pravom zahtijeva poslušnost', 'da je na vlasti dulje od svih svojih prethodnika', 'da njezine odluke osobno odgovaraju svakom građaninu'], t: 1, pokriva: [N, PV], exp: 'Legitimnost se tiče opravdanosti, a ne puke sile, trajanja ili svačijeg zadovoljstva.' },
    { q: 'Koja tvrdnja najbolje povezuje državu, slobodu i pristanak?', o: ['Pristanak uklanja svaku potrebu za zakonima, pa sloboda postaje neograničena.', 'Država je slobodna činiti sve, a pristanak građana nema nikakvu ulogu.', 'Državno ograničenje slobode ugovorne teorije opravdavaju pristankom.', 'Sloboda postoji samo ondje gdje država ne donosi baš nikakve zakone.'], t: 2, pokriva: [PV, DR, DU], exp: 'Pristanak je u ugovornim teorijama most između slobode pojedinca i obveze prema državi.' },
    { q: 'Koji prigovor pogađa ideju prešutnog pristanka?', o: ['Zakoni se uvijek objavljuju pisano, pa pristanak ne može biti usmen.', 'Države nemaju područje, pa se u njima nitko zapravo ne nalazi.', 'Ljudi bez iznimke mrze svaku vlast, pa na nju nikad ne pristaju.', 'Ostanak u zemlji ne dokazuje pristanak ako se ne može lako otići.'], t: 3, pokriva: [DU, PV], exp: 'Hume ističe da bez stvarnog izbora ostanak teško vrijedi kao pristanak.' },
    { q: 'Koji su uzroci sukoba istaknuti u Hobbesovoj teoriji?', o: ['suparništvo, nepovjerenje i želja za ugledom', 'sućut, umjerenost i ljubav prema istini', 'podjela vlasti, izbori i sloboda tiska', 'nasljedstvo, crkveni porez i carine'], t: 0, pokriva: [HB], exp: 'Ta tri uzroka u stanju bez zajedničke vlasti vode k sukobu.' },
    { q: 'Zašto Hobbes odbacuje podjelu suverene vlasti?', o: ['jer svaki podanik tada gubi pravo na obranu života', 'jer bi sukob nositelja vlasti mogao vratiti rat', 'jer suverenost po njemu pripada jedino općoj volji', 'jer prirodni zakon zabranjuje postojanje skupština'], t: 1, pokriva: [HB, DR], exp: 'Podijeljena vlast otvara spor o tome tko ima posljednju riječ.' },
    { q: 'S čime Locke povezuje temelj prisvajanja vlasništva?', o: ['s milošću vladara koji jedini dodjeljuje posjede', 'sa snagom kojom se drugima nešto može oteti', 's radom kojim čovjek nešto obradi ili prikupi', 's glasanjem naroda o svakom pojedinom predmetu'], t: 2, pokriva: [LO], exp: 'Rad pridodaje stvari nešto od onoga tko radi i time utemeljuje vlasništvo, uz ograničenja.' },
    { q: 'Kako Locke shvaća zakonodavnu vlast?', o: ['kao neograničeno vlasništvo zakonodavca nad narodom', 'kao ovlast koju narod više nikada ne može opozvati', 'kao pomoćno tijelo koje samo izvršava volju monarha', 'kao vrhovnu vlast koja je ipak samo povjerena'], t: 3, pokriva: [LO, DR, DU], exp: 'Zakonodavna je vlast najviša, ali je vezana svrhom radi koje joj je povjerena.' },
    { q: 'Što Rousseauov član zajednice prema ugovoru predaje i kome?', o: ['sebe i svoja prava cijeloj zajednici, jednako kao i ostali', 'sva svoja prava vladaru koji ostaje izvan ugovora', 'samo imovinu sudu koji rješava privatne sporove', 'pravo glasa zastupnicima koje više ne može pozvati na red'], t: 0, pokriva: [RO, DU], exp: 'Budući da se svi predaju cjelini pod istim uvjetima, nitko ne dobiva osobnoga gospodara.' },
    { q: 'Koji primjer najbolje pokazuje usmjerenost na opću volju?', o: ['Glasač bira porez koji će sniziti jedino njegove vlastite troškove.', 'Građanka pita koje je pravilo dobro za sve članove zajednice.', 'Udruga traži povlasticu koja će koristiti samo njezinim članovima.', 'Vladar proglašava svoju želju zakonom i zabranjuje raspravu.'], t: 1, pokriva: [RO, N], exp: 'Opća volja usmjerena je na zajedničko, a ne posebno dobro.' },
    { q: 'Kakva je uloga vlade u Rousseauovoj teoriji?', o: ['ona je suveren i sama određuje što je opća volja', 'ona zamjenjuje narod pri donošenju temeljnih zakona', 'ona provodi zakone, a suverenost ostaje narodu', 'ona je nepotrebna jer svatko sudi u vlastitom sporu'], t: 2, pokriva: [RO, DR], exp: 'Rousseau razlikuje suvereni narod od vlade koja izvršava zakone.' },
    { q: 'Što Hobbesa, Lockea i Rousseaua povezuje unatoč razlikama?', o: ['Svi zagovaraju apsolutnoga monarha kojemu se nitko ne smije oduprijeti.', 'Svi prirodno stanje opisuju kao neprestan i jednako krvav rat.', 'Svi smatraju da prava na vlasništvo nastaju tek odlukom većine.', 'Svi opravdanje političke vlasti traže u sporazumu među ljudima.'], t: 3, pokriva: [DU, HB, LO, RO], exp: 'Zajednička je ugovorna ideja; slika prirodnog stanja i oblik vlasti razlikuju se.' },
  ],

  sazetak: [
    ['država', 'Politička organizacija s vlašću nad stanovništvom na određenom području.'],
    ['pojmovi rasprave', 'Pojedinac, društvo, politička zajednica, sloboda, jednakost, prava, legalnost i legitimnost povezuju se pitanjem o opravdanom zajedničkom životu.'],
    ['društveni ugovor', 'Opravdanje vlasti pristankom; najčešće misaoni pokus s prirodnim stanjem.'],
    ['Hobbes', 'Radi mira ljudi ovlašćuju snažnoga suverena; pravo na obranu života ostaje.'],
    ['Locke', 'Vlada štiti prava koja joj prethode; izigrano povjerenje opravdava otpor.'],
    ['Rousseau', 'Suveren je narod; zakon treba izražavati opću volju usmjerenu na zajedničko dobro.'],
  ],

  kartice: [
    ['država', 'politička organizacija s vrhovnom vlašću nad stanovništvom na određenom području'],
    ['suverenitet', 'vrhovna vlast u državi'],
    ['vlada', 'tijelo koje upravlja i provodi zakone; nije isto što i država'],
    ['društvo', 'cjelina odnosa među ljudima, šira od državnih ustanova'],
    ['legalnost', 'usklađenost s važećim zakonom'],
    ['legitimnost', 'opravdanost vlasti ili postupka'],
    ['društveni ugovor', 'sporazum ili pristanak kojim se opravdava politička vlast'],
    ['prirodno stanje', 'stanje ljudi bez zajedničke političke vlasti'],
    ['suveren (Hobbes)', 'čovjek ili skupština koje su ljudi ovlastili da vlada radi mira'],
    ['povjerenje (Locke)', 'vlast je dana uvjetno, radi zaštite prava'],
    ['pravo na otpor', 'kod Lockea: pravo naroda suprotstaviti se vlasti koja izigra povjerenje'],
    ['prešutni pristanak', 'pristanak izveden iz ponašanja, a ne izrečen'],
    ['opća volja', 'volja građana usmjerena na zajedničko dobro'],
    ['volja svih', 'zbroj posebnih, privatnih interesa'],
  ],

  ciljevi: [
    ['Navodim temeljne pojmove važne za raspravu o društvu primjerenome čovjeku.', [N]],
    ['Povezujem te pojmove i objašnjavam njihove odnose.', [PV]],
    ['Određujem državu i razlikujem je od vlade i društva.', [DR]],
    ['Objašnjavam ideju društvenog ugovora i jedan prigovor njoj.', [DU]],
    ['Tumačim Hobbesov argument za suverenu vlast.', [HB]],
    ['Objašnjavam Lockeovo shvaćanje povjerene i ograničene vlasti.', [LO]],
    ['Razlikujem Rousseauovu opću volju od volje svih i vrednujem tu ideju.', [RO]],
  ],
}

export default poglavlje
