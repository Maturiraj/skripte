// F05 · Sloboda i nužnost. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski; zamišljeni likovi i tekstovi tako su označeni.
const U = '1.2.4'
const SN = '1/sloboda-i-nuznost'
const SD = '1/slucaj-i-determinizam'
const VO = '1/volja'
const EG = '1/egzistencija'
const TU = '1/tubitak'
const HE = '1/hegel-i-panlogizam'
const SCH = '1/schopenhauer'
const NI = '1/nietzsche-i-kritika-metafizike'
const SA = '1/sartre'
const HD = '1/heidegger'

const poglavlje = {
  broj: 5,
  oznaka: 'F05',
  naslov: 'Sloboda i nužnost',
  uvod: 'Biraš li doista ili se u tebi samo događa ono što se moralo dogoditi? U ovom poglavlju razlikuješ nužnost, slučaj i slobodu, a zatim uspoređuješ kako o volji i ljudskom postojanju misle Hegel, Schopenhauer, Nietzsche, Heidegger i Sartre.',
  trajanje: '110 min',

  dijagnostika: [
    { q: 'Što tvrdi determinizam?', o: ['Svaki je događaj potpuno određen prethodnim uvjetima i zakonima.', 'Svaki je događaj posve slučajan i nema nikakva uzroka.', 'Čovjek uvijek može postupiti drukčije nego što postupa.', 'Ishod je unaprijed zadan, ma što tko poduzeo da ga promijeni.'], t: 0, exp: 'Determinizam kaže da iz prethodnog stanja i zakona slijedi točno jedan tijek događaja. Tvrdnja da ishod ne ovisi o onome što činimo pripada fatalizmu.', lekcija: 'nuznost' },
    { q: 'Što znači da je neki događaj nužan?', o: ['da se dogodio vrlo često', 'da ga je netko želio', 'da nije mogao ne dogoditi se', 'da ga je teško objasniti'], t: 2, exp: 'Nužno je ono što ne može ne biti ili ne može biti drukčije. Učestalost i želja za to nisu dovoljne.', lekcija: 'nuznost' },
    { q: 'Koji filozof drži da je temelj svijeta slijepa, nerazumna volja?', o: ['Hegel', 'Sartre', 'Heidegger', 'Schopenhauer'], t: 3, exp: 'Za Schopenhauera je volja nesvrhovito nagnuće koje se očituje u cijeloj prirodi, pa i u čovjeku.', lekcija: 'volja' },
    { q: 'Što znači Sartreova teza da egzistencija prethodi esenciji?', o: ['Čovjekova je narav zadana prije njegova rođenja.', 'Čovjek najprije postoji, a tek izborima određuje tko je.', 'Predmeti postoje samo dok ih čovjek opaža.', 'Društvo pojedincu dodjeljuje bit koju ne može mijenjati.'], t: 1, exp: 'Prema Sartreu nema unaprijed dane ljudske biti: čovjek se oblikuje onim što čini.', lekcija: 'sartre' },
    { q: 'Što Heidegger naziva tubitkom?', o: ['svaku stvar koja se nalazi negdje u prostoru', 'božansko biće kao uzrok svega postojećeg', 'biće koje smo mi i kojemu je stalo do vlastitog bitka', 'misao odvojenu od tijela i od svijeta'], t: 2, exp: 'Tubitak (Dasein) naziv je za način na koji postoji čovjek: on razumije bitak i pita o njemu.', lekcija: 'heidegger' },
  ],

  lekcije: [
    {
      id: 'nuznost',
      naslov: 'Nužnost, slučaj i sloboda',
      pokriva: [SN, SD, U],
      blokovi: [
        { p: '**Nužno** je ono što ne može ne biti ili ne može biti drukčije. **Slučajno** je ono što je moglo i izostati. **Sloboda** u ovoj raspravi znači da je djelovanje na neki način doista tvoje: da si mu ti izvor, da biraš iz razloga ili da si mogao postupiti drukčije. Filozofi se razilaze upravo u tome koji je od tih uvjeta presudan.' },
        { p: '**Determinizam** je stajalište da je svaki događaj, pa i ljudska odluka, potpuno određen prethodnim uvjetima i zakonima. Slikovito ga je izrazio Laplace: um koji bi znao sve sile i stanja u prirodi mogao bi izračunati i budućnost i prošlost. To je misaoni pokus, a ne tvrdnja da takav um postoji.' },
        { p: '**Slučaj** se može razumjeti dvojako. Ponekad slučajnim nazivamo ono čije uzroke ne poznajemo ili susret dvaju nepovezanih uzročnih nizova. To se slaže s determinizmom. U jačem smislu slučaj bi bio događaj koji prethodni uvjeti ne određuju do kraja. Takvo stajalište zove se **indeterminizam**.' },
        { tablica: { naslov: 'Četiri stajališta', zaglavlje: ['Stajalište', 'Tvrdnja', 'Što kaže o slobodi'], redci: [
          ['tvrdi determinizam', 'sve je određeno', 'slobodne volje nema'],
          ['kompatibilizam', 'određenost i sloboda mogu zajedno', 'slobodan si kad djeluješ iz vlastitih razloga, bez prisile'],
          ['libertarijanizam (u metafizici)', 'nije sve unaprijed određeno', 'čovjek može biti izvor izbora koji nije unaprijed zadan'],
          ['fatalizam', 'ishod će nastupiti bez obzira na sve', 'tvoji napori ništa ne mijenjaju'],
        ] } },
        { kljuc: ['Slučaj nije isto što i sloboda', 'Ako se tvoja odluka dogodi posve nasumce, ni nad njom nemaš nadzor. Zato odbacivanje determinizma **samo po sebi** još ne dokazuje slobodu.'] },
        { savjet: ['Determinizam ili fatalizam?', 'U determinizmu su tvoje odluke dio uzročnog lanca i utječu na ishod. U fatalizmu ishod dolazi **ma što** odlučio.'] },
        { primjer: {
          id: 'pr-autobus', pokriva: [SN, SD, U],
          q: 'Zamišljena učenica Nera zakasnila je na autobus, na sljedećoj stanici srela staru prijateljicu i kaže: „Čisti slučaj, dakle determinizam ne vrijedi.” Vrijedi li njezin zaključak?',
          koraci: ['Utvrdi u kojem smislu kaže „slučaj”: susret nitko nije planirao.', 'Svaki od dvaju nizova (Nerino kašnjenje, prijateljičin put) može imati svoje potpune uzroke. Njihov je susret neplaniran, ali nije time neodređen.', 'Za pobijanje determinizma trebalo bi pokazati da prethodni uvjeti nisu do kraja odredili neki događaj.'],
          odgovor: 'Zaključak ne slijedi. Neplaniran susret spojiv je s determinizmom, a čak ni prava neodređenost ne bi sama dokazala Nerinu slobodu.',
        } },
        { provjera: { q: 'Kako na odnos određenosti i slobode gleda kompatibilist?', o: ['Sloboda postoji samo ako odluka nema nikakav uzrok.', 'Sloboda je nemoguća jer su sve odluke uzrokovane.', 'Sloboda znači da ishod dolazi bez obzira na naše odluke.', 'Uzrokovana odluka može biti slobodna ako nije iznuđena.'], t: 3, exp: 'Kompatibilist ne suprotstavlja slobodu uzroku, nego prisili i zapreci.' } },
      ],
    },
    {
      id: 'hegel',
      naslov: 'Hegel: sloboda kroz um',
      pokriva: [HE, SN, U],
      blokovi: [
        { p: '**Panlogizam** (prema grčkom: sve je logos) naziv je za stajalište da je zbilja u cijelosti umna i da se njezin ustroj može pojmiti mišljenjem. Obično se pripisuje Hegelu (1770. – 1831.). Za njega logika nije samo pravilo našeg zaključivanja, nego i ustroj onoga što jest.' },
        { p: 'Svijet i povijest Hegel razumije kao razvoj **duha** koji postupno spoznaje samoga sebe. Razvoj ide kroz proturječja i njihovo prevladavanje. O samoj dijalektici više učiš u drugom poglavlju.' },
        { p: 'Poznata Hegelova misao kaže da je umno zbiljsko i da je zbiljsko umno. „Zbiljsko” pritom ne znači sve što slučajno postoji, nego ono u čemu se um doista ostvario. Zato je sporno i pitanje je tumačenja opravdava li ta misao svako postojeće stanje.' },
        { p: 'Sloboda za Hegela nije samovolja, to jest činjenje onoga što ti trenutačno padne na pamet. Slobodan si kad razumiješ nužnost i kad u zakonima i ustanovama možeš prepoznati vlastiti um. Taj se odnos često sažima formulom „sloboda je spoznata nužnost”, koju je proširio osobito Engels izlažući Hegela. Hegel smatra i da se sloboda ostvaruje **među ljudima**, kroz uzajamno priznavanje, obitelj, građansko društvo i državu.' },
        { kljuc: ['Nužnost i sloboda nisu neprijatelji', 'Kod Hegela spoznata i prihvaćena umna nužnost ne ukida slobodu, nego joj daje sadržaj.'] },
        { primjer: {
          id: 'pr-hegel', pokriva: [HE, SN],
          q: 'Zamišljeni učenik Jakov kaže: „Slobodan sam samo kad me ne veže nijedno pravilo.” Kako bi mu odgovorio hegelovac?',
          koraci: ['Jakov slobodu shvaća kao samovolju, odsutnost svake vezanosti.', 'Hegelovac će upitati odakle dolaze njegove trenutačne želje: ako ih slijepo slijedi, vode ga one, a ne njegov um.', 'Pravilo čiju umnost razumiješ i u kojemu prepoznaješ sebe nije puka vanjska stega.'],
          odgovor: 'Sloboda nije život bez svake obveze, nego djelovanje prema onome što možeš razumom priznati kao svoje.',
        } },
        { greske: ['„Za Hegela je sve što postoji dobro i umno.” Hegel razlikuje puko postojanje od zbiljnosti u strogom smislu.', '„Panlogizam znači da svatko uvijek razmišlja logično.” Riječ je o ustroju zbilje, a ne o navikama pojedinaca.'] },
        { provjera: { q: 'Koja tvrdnja najbolje izražava panlogizam?', o: ['Temelj zbilje je nerazumna težnja bez cilja.', 'Zbilja ima umni ustroj koji mišljenje može pojmiti.', 'Postoje samo pojedinačne stvari i ništa opće.', 'Čovjek sam proizvoljno daje smisao besmislenu svijetu.'], t: 1, exp: 'Panlogizam izjednačuje ustroj zbilje s ustrojem uma. Prva tvrdnja bliska je Schopenhaueru.' } },
      ],
    },
    {
      id: 'volja',
      naslov: 'Volja i Schopenhauerov odgovor',
      pokriva: [VO, SCH, SN, U],
      blokovi: [
        { p: '**Volja** je u svakidašnjem govoru sposobnost da nešto hoćeš, odlučiš i ustraješ u tome. Tradicionalno pitanje o **slobodnoj volji** glasi: jesi li ti konačni izvor svojih htijenja ili i ona imaju uzroke koje nisi birao?' },
        { p: 'Schopenhauer (1788. – 1860.) u djelu **Svijet kao volja i predodžba** polazi od Kanta. Svijet kakav opažaš jest **predodžba**: pojava uređena prostorom, vremenom i uzročnošću. No svoje tijelo poznaješ i iznutra, kao htijenje. Odatle zaključuje da je unutarnja strana svijeta **volja**.' },
        { p: 'Ta volja nije razborita odluka. To je slijepo, neprestano nagnuće bez konačnog cilja, koje se očituje u padu kamena, rastu biljke i ljudskim željama. Želja nastaje iz manjka, pa boli; ispunjena brzo ustupa mjesto novoj želji ili dosadi. Zato se njegova filozofija naziva **pesimizmom**.' },
        { p: 'Pojedini su ljudski postupci nužni: slijede iz tvog značaja i motiva. Možeš činiti što hoćeš, ali ne biraš slobodno što ćeš htjeti (to je parafraza). Privremeno olakšanje daje **umjetnost**, osobito glazba, zatim **suosjećanje**, a najdalje vodi **nijekanje volje za život**, odricanje nalik asketskome.' },
        { tablica: { naslov: 'Hegel i Schopenhauer', zaglavlje: ['Pitanje', 'Hegel', 'Schopenhauer'], redci: [
          ['Što je u temelju zbilje?', 'um, duh', 'nerazumna volja'],
          ['Ima li povijest smjer?', 'razvoj svijesti o slobodi', 'bitno ponavljanje iste patnje'],
          ['Gdje je oslobođenje?', 'u umnom životu zajednice', 'u smirivanju i nijekanju htijenja'],
        ] } },
        { primjer: {
          id: 'pr-zelja', pokriva: [VO, SCH, U],
          q: 'Zamišljeni Tin mjesecima želi novi bicikl. Tjedan dana nakon kupnje već razmišlja o boljem. Protumači to Schopenhauerovim pojmovima i usporedi s hegelovskim pogledom.',
          koraci: ['Želja proizlazi iz manjka, a manjak Tin doživljava kao nezadovoljstvo.', 'Ispunjenje ga smiruje samo nakratko jer volja nema konačan cilj.', 'Hegelovac bi pitao koje želje Tin može umom priznati kao svoje, a Schopenhauer kako uopće utišati htijenje.'],
          odgovor: 'Za Schopenhauera problem nije krivi predmet, nego sama nezasitnost volje. Hegel rješenje traži u umnom oblikovanju htijenja, ne u njegovu gašenju.',
        } },
        { provjera: { q: 'Zašto prema Schopenhaueru ispunjena želja ne donosi trajan mir?', o: ['jer ljudi redovito biraju pogrešna sredstva', 'jer um još nije dovršio svoj povijesni razvoj', 'jer volja nema konačan cilj i rađa nova htijenja', 'jer društvo pojedincu nameće tuđe potrebe'], t: 2, exp: 'Volja je neprekidno nagnuće: iza zadovoljene želje dolazi nova ili dosada.' } },
      ],
    },
    {
      id: 'nietzsche',
      naslov: 'Nietzsche: kritika metafizike',
      pokriva: [NI, VO, SN, U],
      blokovi: [
        { p: 'Nietzsche (1844. – 1900.) napada **metafiziku** koja svijet dijeli na dva: „pravi”, vječan i nepromjenjiv, te „prividni”, promjenjiv i tjelesan. Smatra da je takav pravi svijet izmišljen te da se njime obezvrjeđuje jedini život koji imamo. Kad se odbaci pravi svijet, gubi smisao i nazivati ovaj svijet pukim prividom.' },
        { p: 'Poznata rečenica **„Bog je mrtav”** (u Radosnoj znanosti izgovara je lik luđaka) nije dokaz o nepostojanju Boga. Kaže da vjera više ne može nositi europsku kulturu i njezine vrijednosti. Prijeti **nihilizam**, iskustvo da ništa nema vrijednost ni cilj, a Nietzsche ga želi prevladati. Njegovu kritiku morala upoznat ćeš u petnaestom poglavlju.' },
        { p: 'Volju ne shvaća kao jednostavnu, prozirnu moć jednog „ja”, nego kao igru više nagona. Odbacuje ideju volje koja bi bila potpuni uzrok same sebe, ali odbacuje i sliku mehanički neslobodne volje. Govori radije o **jakoj i slaboj** volji. **Volja za moć** težnja je za rastom, svladavanjem i oblikovanjem, a ne samo za vlašću nad drugima; koliko je to nauk o cijeloj zbilji, sporno je među tumačima.' },
        { p: 'Od Schopenhauera preuzima važnost volje, ali ne i njezino nijekanje. Traži potvrđivanje života. Izraz **amor fati** znači ljubav prema vlastitoj sudbini. Misao o **vječnom vraćanju** možeš čitati kao kušnju: bi li htio da ti se isti život ponavlja bez kraja?' },
        { kljuc: ['Potvrda umjesto bijega', 'Schopenhauer traži utišavanje volje, a Nietzsche njezino preoblikovanje i **potvrdu** života zajedno s patnjom.'] },
        { primjer: {
          id: 'pr-nietzsche', pokriva: [NI, VO, U],
          q: 'Zamišljeni govornik kaže: „Ovaj je život samo sjena; vrijedi jedino savršeni svijet iza njega, pa svoje želje treba ugasiti.” Gdje bi Nietzsche prigovorio?',
          koraci: ['Pronađi podjelu na pravi i prividni svijet.', 'Pronađi vrijednosni sud: zemaljski se život umanjuje u korist onoga „iza”.', 'Usporedi: gašenje želja podsjeća na Schopenhauerovo nijekanje volje, koje Nietzsche odbija.'],
          odgovor: 'Nietzsche bi rekao da govornik izmišljenim svijetom obezvrjeđuje život i da umjesto gašenja treba oblikovati i potvrditi vlastite snage.',
        } },
        { provjera: { q: 'Što Nietzsche ponajprije prigovara ideji „pravog svijeta”?', o: ['da je previše nalik svijetu osjetila', 'da obezvrjeđuje ovaj promjenjivi život', 'da čovjeku priznaje premalo patnje', 'da ga je moguće dokazati samo znanošću'], t: 1, exp: 'Postavljanje vječnog svijeta iza ovoga čini zemaljski život manje vrijednim.' } },
      ],
    },
    {
      id: 'heidegger',
      naslov: 'Heidegger: tubitak',
      pokriva: [HD, TU, EG, U],
      blokovi: [
        { p: 'Heidegger (1889. – 1976.) u djelu **Bitak i vrijeme** (1927.) obnavlja pitanje o smislu **bitka**. Bitak nije još jedno **biće** među bićima. Da bi pitao o bitku, polazi od bića koje o njemu uopće može pitati: od **tubitka** (njem. Dasein). To smo mi.' },
        { p: '**Egzistencija** ovdje ne znači puko postojanje kakvo ima kamen. Tubitku je stalo do vlastitog bitka i on se odnosi prema svojim mogućnostima. Uvijek je **bitak-u-svijetu**: nije izdvojen um koji tek naknadno traži put do stvari, nego već barata stvarima i živi s drugima.' },
        { p: '**Bačenost** znači da se zatječeš u vremenu, jeziku, obitelji i okolnostima koje nisi birao. **Nabačaj** znači da se ipak razumiješ iz mogućnosti prema kojima ideš. Cjelinu te strukture Heidegger naziva **brigom**.' },
        { p: 'Najčešće živimo kao **Se**: radi se ono što se radi i misli ono što se misli. To je **neautentičnost**. U **tjeskobi**, koja nema određen predmet kao strah, i u suočenju s vlastitom smrću (**bitak-k-smrti**, prevodi se i kao bitak-pri-smrti) otkriva se da svoj život nitko ne može živjeti umjesto tebe. **Autentičnost** nije bijeg iz svijeta, nego preuzimanje vlastitih mogućnosti u njemu.' },
        { savjet: ['Pazi na naziv', 'Heideggera se često svrstava među egzistencijaliste, no on je sam odbijao tu oznaku: glavno mu je pitanje bitak, a ne samo čovjek.'] },
        { primjer: {
          id: 'pr-se', pokriva: [HD, TU, EG],
          q: 'Zamišljena maturantica Lea upisuje studij „jer se to upisuje”. Nakon razgovora o prolaznosti života pita se što ona sama može i hoće. Opiši to Heideggerovim pojmovima.',
          koraci: ['Prvi izbor vodi Se: razlog je ono što se uobičajeno čini.', 'Lea je bačena u okolnosti (obitelj, ocjene, ponuda studija) koje nije birala.', 'Misao o vlastitoj konačnosti vraća joj pitanje o njezinim mogućnostima.'],
          odgovor: 'Lea prelazi od neautentičnog prema autentičnom odnosu. Može upisati i isti studij, ali ga sada preuzima kao vlastitu mogućnost.',
        } },
        { provjera: { q: 'Što kod Heideggera označava bačenost?', o: ['potpunu slobodu da sebe stvoriš ni iz čega', 'bijeg od drugih ljudi u samoću', 'biološku smrt kao kraj organizma', 'zatečenost u okolnostima koje nisi birao'], t: 3, exp: 'Tubitak je uvijek već u nekoj situaciji i iz nje razumije svoje mogućnosti.' } },
      ],
    },
    {
      id: 'sartre',
      naslov: 'Sartre: osuđeni na slobodu',
      pokriva: [SA, EG, SN, U],
      blokovi: [
        { p: 'Sartre (1905. – 1980.) predstavnik je **egzistencijalizma**. U predavanju **Egzistencijalizam je humanizam** tvrdi da kod čovjeka **egzistencija prethodi esenciji**. Nož za papir izrađen je prema zamisli i svrsi koje mu prethode. Za čovjeka, ako nema Boga tvorca, takve unaprijed dane biti nema: najprije postoji, a izborima postaje netko.' },
        { p: 'Zato kaže da je čovjek **osuđen na slobodu**. Nije sam sebe stvorio, ali odgovara za ono što čini. Ni odustajanje od odluke nije izlaz, jer je i ono izbor. Ta odgovornost izaziva **tjeskobu**.' },
        { p: 'Sloboda nije svemoć. Uvijek si u **situaciji**: imaš tijelo, prošlost i okolnosti (**fakticitet**). One ograničavaju što možeš postići, ali ne određuju same kakav ćeš stav i sljedeći korak odabrati.' },
        { p: '**Loša vjera** (samozavaravanje) nastaje kad od sebe skrivaš slobodu („takav sam, ne mogu drukčije”) ili niječeš činjenice svoje situacije. Sartreov je primjer konobar koji pretjerano glumi konobara, kao da može biti samo to, onako kako je stol stol.' },
        { tablica: { naslov: 'Heidegger i Sartre', zaglavlje: ['Pitanje', 'Heidegger', 'Sartre'], redci: [
          ['Polazno pitanje', 'smisao bitka', 'ljudska sloboda i postojanje'],
          ['Zadanost', 'bačenost', 'fakticitet i situacija'],
          ['Bijeg od sebe', 'utapanje u Se', 'loša vjera'],
        ] } },
        { primjer: {
          id: 'pr-sartre', pokriva: [SA, EG, SN, U],
          q: 'Zamišljeni Roko kaže: „U našoj su obitelji svi prgavi. Vikao sam na brata jer drukčije ne mogu.” Kako bi to ocijenio Sartre, a kako tvrdi determinist?',
          koraci: ['Roko ima fakticitet: odgoj, temperament i prošle postupke.', 'Sartre bi prigovorio da se Roko skriva iza „naravi” kao da je stvar sa zadanim svojstvom.', 'Tvrdi determinist rekao bi da su temperament i okolnosti doista odredili postupak.'],
          odgovor: 'Za Sartrea je to loša vjera jer Roko niječe odgovornost. Determinist taj zaključak ne prihvaća, pa se spor vodi o tome određuju li nas okolnosti potpuno.',
        } },
        { greske: ['„Za Sartrea možeš postići sve što zamisliš.” Sloboda izbora nije jamstvo uspjeha.', '„Loša vjera znači slabu religioznost.” Riječ je o samozavaravanju o vlastitoj slobodi i situaciji.'] },
        { provjera: { q: 'Koji je iskaz primjer loše vjere u Sartreovu smislu?', o: ['„Okolnosti su teške, ali ja biram kako ću odgovoriti.”', '„Pogriješio sam i preuzimam posljedice svoga izbora.”', '„Takav sam po naravi i zato nemam nikakva izbora.”', '„Ne mogu poletjeti, pa ću putovati na drugi način.”'], t: 2, exp: 'Govornik sebe prikazuje kao stvar s nepromjenjivom biti i tako skriva slobodu.' } },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-stajalista', vrsta: 'razvrstaj', naslov: 'Koje je to stajalište?', pokriva: [SN, SD],
      q: 'Svaku zamišljenu izjavu pridruži stajalištu.',
      skupine: ['tvrdi determinizam', 'kompatibilizam', 'fatalizam'],
      stavke: [
        ['„Moj je izbor posljedica uzroka, pa slobodne volje nema.”', 0, 'Iz potpune uzročne određenosti izvodi se da slobode nema.'],
        ['„Izbor ima uzroke, ali slobodan je jer me nitko nije prisilio.”', 1, 'Određenost se spaja sa slobodom shvaćenom kao odsutnost prisile.'],
        ['„Učio ili ne učio, ishod ispita već je zapečaćen.”', 2, 'Tvrdi se da napori ne utječu na ishod.'],
        ['„Ono što hoću ima uzroke, a slobodan sam kad po tome mogu djelovati.”', 1, 'Sloboda je mogućnost djelovanja prema vlastitu htijenju.'],
      ],
    },
    {
      id: 'v-autori', vrsta: 'razvrstaj', naslov: 'Tko bi to zastupao?', pokriva: [HE, SCH, NI, SA, HD, VO, U],
      q: 'Svaku parafraziranu misao pridruži filozofu.',
      skupine: ['Hegel', 'Schopenhauer', 'Nietzsche', 'Heidegger', 'Sartre'],
      stavke: [
        ['Povijest je razvoj u kojem um dolazi do svijesti o slobodi.', 0, 'Umnost povijesti obilježje je Hegelova sustava.'],
        ['U temelju svijeta slijepo je htijenje koje rađa patnju.', 1, 'Volja kao nerazumno nagnuće temelj je Schopenhauerove misli.'],
        ['Vječni „pravi svijet” izmišljotina je koja umanjuje život.', 2, 'To je jezgra Nietzscheove kritike metafizike.'],
        ['Biće koje smo mi uvijek je već u svijetu i stalo mu je do bitka.', 3, 'Riječ je o analizi tubitka.'],
        ['Nema unaprijed dane ljudske biti; odgovaraš za ono što od sebe činiš.', 4, 'Egzistencija prethodi esenciji.'],
      ],
    },
    {
      id: 'v-lanac', vrsta: 'poredaj', naslov: 'Schopenhauerov put', pokriva: [SCH, VO],
      q: 'Poredaj korake Schopenhauerova razmišljanja.',
      niz: ['Svijet koji opažam dan mi je kao predodžba.', 'Vlastito tijelo poznajem i iznutra, kao htijenje.', 'Volja je unutarnja strana cijelog svijeta.', 'Neprestano htijenje donosi patnju.', 'Oslobođenje se traži u smirivanju i nijekanju volje.'],
      exp: 'Od predodžbe se preko iskustva vlastitog tijela dolazi do volje, iz njezine nezasitnosti slijedi patnja, a iz nje potreba za oslobođenjem.',
    },
    {
      id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Analiziraj kratak tekst', pokriva: [SN, SD, EG, SA, U],
      q: 'Zamišljeni tekst: „Nisam ja odlučila odustati od plesa. Tako se posložilo: ozljeda, loš raspored, takva sam osoba. Sve je to moralo tako završiti.” Izdvoji tvrdnju o nužnosti i vrednuj je sa Sartreova gledišta.',
      kriteriji: ['Izdvaja tvrdnju da je ishod bio nužan, a ne izabran, i razlikuje okolnosti (ozljeda, raspored) od zaključka da izbora nije bilo.', 'Primjenjuje Sartreove pojmove (fakticitet, sloboda, loša vjera) i navodi što bi ostalo otvoreno za prigovor.'],
      ogledni: 'Govornica tvrdi da je odustajanje moralo nastupiti. Ozljeda i raspored dio su njezina fakticiteta i mogu ograničiti mogućnosti, ali „takva sam osoba” za Sartrea je loša vjera jer skriva da je i odustajanje stav koji zauzima. Determinist bi prigovorio da su i taj stav odredili raniji uzroci. Ako je ozljeda potpuno onemogućila ples, izbor se odnosi samo na to kako se prema tome postaviti.',
    },
    {
      id: 'v-um-volja', vrsta: 'otvoreni', naslov: 'Um ili volja?', pokriva: [HE, SCH, VO, U],
      q: 'Usporedi Hegela i Schopenhauera: što je u temelju zbilje i gdje čovjek nalazi oslobođenje?',
      kriteriji: ['Točno suprotstavlja umni ustroj zbilje (panlogizam) i nerazumnu volju.', 'Povezuje te temelje s različitim putovima oslobođenja.'],
      ogledni: 'Za Hegela je zbilja u temelju umna, pa se čovjek oslobađa razumijevanjem nužnosti i sudjelovanjem u umno uređenoj zajednici. Schopenhauer u temelju vidi slijepu volju koja rađa patnju, pa olakšanje traži u umjetnosti i suosjećanju, a trajnije u nijekanju volje.',
    },
    {
      id: 'v-nietzsche', vrsta: 'otvoreni', naslov: 'Vrednuj kritiku metafizike', pokriva: [NI, VO, U],
      q: 'Objasni Nietzscheovu kritiku „pravog svijeta”, usporedi njegov odnos prema volji sa Schopenhauerovim i navedi jedan mogući prigovor.',
      kriteriji: ['Objašnjava podjelu na pravi i prividni svijet i zašto ona po Nietzscheu umanjuje život.', 'Suprotstavlja potvrđivanje života nijekanju volje.', 'Navodi obrazložen prigovor.'],
      ogledni: 'Nietzsche drži da je vječni pravi svijet izmišljen i da uz njega ovaj život izgleda manje vrijedan. Za razliku od Schopenhauera ne želi ugasiti volju, nego je oblikovati i potvrditi život. Može se prigovoriti da i njegov govor o volji za moć, ako vrijedi za sve, zvuči kao nova metafizika.',
    },
    {
      id: 'v-tubitak', vrsta: 'otvoreni', naslov: 'Dva pogleda na zadanost', pokriva: [HD, TU, EG, SA, U],
      q: 'Usporedi Heideggerovu bačenost i Sartreovu slobodu u situaciji. Navedi jednu sličnost i jednu razliku.',
      kriteriji: ['Sličnost: čovjek se zatječe u okolnostima koje nije birao, a ipak se odnosi prema mogućnostima.', 'Razlika: Heideggeru je u središtu pitanje o bitku preko analize tubitka, a Sartreu ljudska sloboda i odgovornost.'],
      ogledni: 'Obojica smatraju da čovjek nema gotovu narav poput stvari i da se iz zadanih okolnosti odnosi prema mogućnostima. Heidegger tubitak analizira da bi došao do smisla bitka, dok Sartre naglašava slobodu izbora i osobnu odgovornost.',
    },
    {
      id: 'v-redoslijed', vrsta: 'poredaj', naslov: 'Vremenska crta', pokriva: [HE, SCH, NI, HD, SA],
      q: 'Poredaj filozofe po godini rođenja, od najstarijeg.',
      niz: ['Hegel', 'Schopenhauer', 'Nietzsche', 'Heidegger', 'Sartre'],
      exp: 'Hegel je rođen 1770., Schopenhauer 1788., Nietzsche 1844., Heidegger 1889., a Sartre 1905. godine.',
    },
  ],

  kviz: [
    { q: 'Koja je razlika između determinizma i fatalizma?', o: ['Determinizam niječe uzroke, a fatalizam ih priznaje.', 'U determinizmu odluke utječu na ishod, u fatalizmu ne.', 'Determinizam vrijedi za ljude, a fatalizam za prirodu.', 'Determinizam dopušta slučaj, a fatalizam dopušta slobodan izbor.'], t: 1, pokriva: [SD], exp: 'Determinist odluke smatra karikama uzročnog lanca, a fatalist tvrdi da ishod dolazi bez obzira na njih.' },
    { q: 'Zašto indeterminizam sam po sebi ne jamči slobodu?', o: ['Nasumičan događaj također nije pod našim nadzorom.', 'Neodređen događaj uvijek je iznuđen izvana.', 'Indeterminizam tvrdi da je sve nužno povezano.', 'Slučaj postoji samo u ljudskim odlukama i nigdje drugdje.'], t: 0, pokriva: [SD, SN], exp: 'Ako se odluka dogodi nasumce, teško je reći da joj je osoba upravljački izvor.' },
    { q: 'Kako Hegel shvaća slobodu?', o: ['kao slijeđenje svake trenutačne želje', 'kao potpuno povlačenje iz svih ustanova', 'kao gašenje svakog htijenja u pojedincu', 'kao umno djelovanje u kojem prepoznajemo sebe'], t: 3, pokriva: [HE, SN], exp: 'Sloboda nije samovolja, nego razumijevanje i prihvaćanje umnog poretka kao vlastitog.' },
    { q: 'Što u Hegelovoj misli o umnom i zbiljskom znači „zbiljsko”?', o: ['sve što se ikada i bilo kako dogodilo', 'samo ono što se može opaziti osjetilima', 'ono u čemu se um doista ostvario', 'ono što pojedinac želi da bude istina'], t: 2, pokriva: [HE], exp: 'Hegel zbiljnost razlikuje od pukog, slučajnog postojanja.' },
    { q: 'Što je za Schopenhauera predodžba?', o: ['svijet kakav se javlja subjektu koji spoznaje', 'slijepi nagon koji stoji iza svih pojava', 'vječna ideja neovisna o svakom subjektu', 'slobodna odluka kojom stvaramo svoju bit'], t: 0, pokriva: [SCH], exp: 'Predodžba je svijet kao pojava, uređen prostorom, vremenom i uzročnošću. Njegova je unutarnja strana volja.' },
    { q: 'Koja tvrdnja odgovara Schopenhauerovu pogledu na ljudsko htijenje?', o: ['Čovjek posve slobodno bira što će htjeti.', 'Htijenje je uvijek razborito i usmjereno na dobro.', 'Djelujemo po htijenju, ali ga ne biramo slobodno.', 'Ispunjenje želja trajno smiruje svako htijenje.'], t: 2, pokriva: [VO, SCH, SN], exp: 'Postupci nužno slijede iz značaja i motiva, iako doživljavamo da činimo ono što hoćemo.' },
    { q: 'Što Nietzsche želi poručiti rečenicom „Bog je mrtav”?', o: ['Da je logički dokazao kako Bog nikad nije postojao.', 'Da vjera više ne nosi vrijednosti europske kulture.', 'Da znanost odgovara na sva pitanja o smislu života.', 'Da svaka potraga za vrijednostima mora odmah prestati.'], t: 1, pokriva: [NI], exp: 'To je dijagnoza kulture, iz koje slijedi opasnost nihilizma i zadaća njegova prevladavanja.' },
    { q: 'Po čemu se Nietzsche bitno razlikuje od Schopenhauera?', o: ['Niječe da su htijenja ikako važna za čovjeka.', 'Zbilju tumači kao sustav čistog i dovršenog uma.', 'Traži bijeg iz ovoga u vječni nadosjetilni svijet.', 'Umjesto nijekanja volje traži potvrdu života.'], t: 3, pokriva: [NI, VO, U], exp: 'Obojica naglašavaju volju, ali Nietzsche odbija odricanje od života.' },
    { q: 'Što je tubitak?', o: ['biće koje razumije bitak i o njemu pita', 'ukupnost svih stvari koje postoje u svijetu', 'najviše biće iz kojega proizlaze ostala bića', 'svijest odvojena od svijeta i drugih ljudi'], t: 0, pokriva: [TU, HD], exp: 'Tubitak je način bitka čovjeka, uvijek već u svijetu i s drugima.' },
    { q: 'Što Heidegger opisuje izrazom „Se”?', o: ['samotno suočavanje s vlastitom smrću', 'odluku kojom preuzimamo vlastite mogućnosti', 'anonimno ponašanje onako kako se već čini', 'znanstveno proučavanje ljudskoga organizma'], t: 2, pokriva: [HD, TU, EG], exp: 'U Se odluke i mišljenja preuzimamo od bezlične javnosti.' },
    { q: 'Zašto je prema Sartreu čovjek osuđen na slobodu?', o: ['jer mu društvo stalno nameće nove uloge', 'jer ne može izbjeći izbor ni odgovornost za njega', 'jer može ostvariti sve što zamisli i poželi', 'jer mu je Bog unaprijed odredio slobodnu narav'], t: 1, pokriva: [SA, SN], exp: 'I odbijanje izbora je izbor, a gotove biti koja bi nas opravdala nema.' },
    { q: 'Koja je usporedba autora točna?', o: ['Hegel i Schopenhauer temelj zbilje vide u umu.', 'Sartre i tvrdi determinist jednako niječu slobodu.', 'Nietzsche i Schopenhauer traže gašenje volje.', 'Heidegger i Sartre čovjeku niječu gotovu narav.'], t: 3, pokriva: [U, EG], exp: 'Obojica ljudsko postojanje razlikuju od bitka stvari sa zadanim svojstvima, premda im polazna pitanja nisu ista.' },
  ],

  sazetak: [
    ['Nužnost i slučaj', 'Nužno ne može biti drukčije, a slučajno je moglo i izostati.'],
    ['Determinizam', 'Prethodni uvjeti i zakoni potpuno određuju svaki događaj; spor je li to spojivo sa slobodom.'],
    ['Hegel', 'Zbilja je umna (panlogizam), a sloboda se ostvaruje razumijevanjem nužnosti u zajednici.'],
    ['Schopenhauer', 'Svijet je predodžba i slijepa volja; htijenje donosi patnju.'],
    ['Nietzsche', 'Odbacuje „pravi svijet” iza ovoga i traži potvrđivanje života.'],
    ['Heidegger', 'Analizom tubitka pita o smislu bitka.'],
    ['Sartre', 'Egzistencija prethodi esenciji; slobodan si i odgovoran u situaciji.'],
  ],

  kartice: [
    ['nužnost', 'ono što ne može ne biti ili biti drukčije'],
    ['slučaj', 'ono što je moglo izostati; neplaniran ili neodređen događaj'],
    ['determinizam', 'svaki je događaj određen prethodnim uvjetima i zakonima'],
    ['kompatibilizam', 'sloboda je spojiva s determinizmom'],
    ['fatalizam', 'ishod nastupa bez obzira na to što činimo'],
    ['volja', 'sposobnost htijenja i odlučivanja; kod Schopenhauera temeljno slijepo nagnuće'],
    ['panlogizam', 'stajalište da je zbilja u cijelosti umna'],
    ['predodžba', 'svijet kao pojava za subjekt'],
    ['nihilizam', 'iskustvo da najviše vrijednosti gube vrijednost i da nema cilja'],
    ['amor fati', 'ljubav prema vlastitoj sudbini'],
    ['egzistencija', 'ljudski način postojanja koji se odnosi prema vlastitim mogućnostima'],
    ['tubitak', 'biće koje smo mi i kojemu je stalo do vlastitog bitka'],
    ['bačenost', 'zatečenost u okolnostima koje nismo birali'],
    ['loša vjera', 'samozavaravanje o vlastitoj slobodi ili situaciji'],
  ],

  ciljevi: [
    ['Razlikujem nužnost, slučaj i slobodu te determinizam od fatalizma.', [SN, SD]],
    ['Tumačim Hegelov panlogizam i njegovo shvaćanje slobode.', [HE, SN]],
    ['Objašnjavam pojam volje i Schopenhauerovo učenje o njoj.', [VO, SCH]],
    ['Vrednujem Nietzscheovu kritiku metafizike.', [NI]],
    ['Objašnjavam tubitak i egzistenciju u Heideggera.', [TU, EG, HD]],
    ['Primjenjujem Sartreove pojmove na primjer i kratak tekst.', [SA, EG]],
    ['Povezujem i uspoređujem različite odgovore na pitanja o postojanju i svijetu.', [U]],
  ],
}

export default poglavlje
