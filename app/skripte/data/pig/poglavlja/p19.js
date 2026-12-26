// PIG-19 · Mediji i javno mnijenje. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski. Propisi su provjereni 26. 12. 2026.
const poglavlje = {
  broj: 19,
  oznaka: 'PIG-19',
  naslov: 'Mediji i javno mnijenje',
  uvod: 'O cijeni autobusne karte, novoj školskoj dvorani ili kandidatima na izborima većinu toga saznaješ iz medija i s interneta. Ono što vidiš utječe na to što smatraš važnim, a to zatim može utjecati i na odluke vlasti. U ovom poglavlju učiš tumačiti taj utjecaj: kroz propagandu, političke kampanje i pravo na pristup informacijama.',
  trajanje: '45 min',

  dijagnostika: [
    { q: 'Što najbolje opisuje javno mnijenje?', o: ['službeni stav Vlade o nekom pitanju', 'stavovi koje u društvu ljudi imaju o javnom pitanju', 'mišljenje urednika najčitanijeg portala', 'odluka koju Sabor donese glasovanjem'], t: 1, exp: 'Javno mnijenje čine stavovi ljudi o javnim pitanjima. Ono nije isto što i službeni stav ni odluka vlasti.', lekcija: 'mnijenje' },
    { q: 'Poruka prikazuje samo ono što ide u prilog jednoj strani i pritom izaziva strah. To upućuje na', o: ['neutralnu vijest', 'javno savjetovanje', 'ispravak informacije', 'propagandu'], t: 3, exp: 'Jednostranost i igranje na osjećaje česta su obilježja propagande.', lekcija: 'propaganda' },
    { q: 'Moraš li u zahtjevu za pristup informaciji navesti zašto je tražiš?', o: ['Ne moraš navesti razloge.', 'Moraš, i to uz dokaz.', 'Moraš ako si maloljetan.', 'Moraš ako tražiš od grada.'], t: 0, exp: 'Prema Zakonu o pravu na pristup informacijama podnositelj nije obvezan navesti razloge.', lekcija: 'pristup' },
    { q: 'Što se u Hrvatskoj zabranjuje u vrijeme izborne šutnje za Sabor?', o: ['svaki razgovor o politici među građanima', 'rad novinskih portala i televizije', 'izborna promidžba i objava procjena rezultata', 'odlazak birača na biračko mjesto'], t: 2, exp: 'Zabranjuje se izborna promidžba i objavljivanje procjena rezultata. Mediji i dalje rade, a građani glasuju.', lekcija: 'propaganda' },
    { q: 'Koje je tijelo u Hrvatskoj nadležno za nadzor pružatelja medijskih usluga?', o: ['Državno izborno povjerenstvo', 'Agencija za medije', 'Povjerenik za informiranje', 'Ministarstvo unutarnjih poslova'], t: 1, exp: 'Od ožujka 2026. Agencija za elektroničke medije nastavlja rad kao Agencija za medije, sa skraćenim nazivom AEM.', lekcija: 'politike' },
  ],

  lekcije: [
    {
      id: 'mnijenje',
      naslov: 'Kako mediji oblikuju javno mnijenje',
      pokriva: ['PIG-11-012'],
      blokovi: [
        { p: '**Mediji** su novine, radio, televizija, novinske agencije, elektroničke publikacije poput portala i drugi oblici javnog objavljivanja uredničkih sadržaja. **Javno mnijenje** čine stavovi koje ljudi imaju o javnim pitanjima. Ono nije jedinstveno: različite skupine često misle različito.' },
        { p: 'Na društvenim mrežama sadržaj može objaviti svatko, a redoslijed onoga što vidiš uglavnom određuje algoritam platforme. Zato tvoj pregled objava nije vjerna slika onoga što misli cijelo društvo.' },
        { tablica: { naslov: 'Tri načina utjecaja', zaglavlje: ['Način', 'Što medij čini', 'Primjer'], redci: [
          ['odabir tema', 'jednu temu često ističe, a drugu preskače', 'danima su na naslovnici gužve oko škola, pa o njima raspravlja cijeli grad'],
          ['okvir', 'istu temu prikazuje iz određenog kuta', 'pješačka zona prikazana kao „briga za zdravlje” ili kao „udar na obrtnike”'],
          ['izbor sugovornika i slika', 'nekome daje glas, a nekome ne', 'u prilogu o najmu stanova govore samo vlasnici, a ne i studenti'],
        ] } },
        { kljuc: ['Utjecaj nije isto što i potpuna kontrola', 'Ljudi poruke primaju različito. Na stav utječu i vlastito iskustvo, obitelj, prijatelji, obrazovanje i ranija uvjerenja. Zato je točnije reći da mediji **mogu utjecati** nego da određuju što će svi misliti.'] },
        { p: 'Slobodni mediji važni su za demokraciju jer obavještavaju građane, otvaraju rasprave i nadziru vlast. Ustav jamči slobodu tiska i drugih sredstava priopćavanja, **zabranjuje cenzuru** i novinarima jamči slobodu izvještavanja i pristupa informaciji.' },
        { p: 'Važno je i tko medij posjeduje i tko ga plaća. Ako građani to znaju, lakše procjenjuju mogući interes iza sadržaja. **Medijski pluralizam** znači da postoji više neovisnih izvora s različitim pogledima.' },
        { primjer: {
          id: 'pr-okvir', pokriva: ['PIG-11-012'],
          q: 'Grad planira zatvoriti središnju ulicu za automobile. Portal A naslovljava: „Napokon više prostora za djecu”. Portal B naslovljava: „Trgovci strahuju od praznih izloga”. Protumači mogući utjecaj na javno mnijenje.',
          koraci: ['Odredi što je isto: oba portala izvještavaju o istom planu.', 'Odredi okvir: A ističe sigurnost i kvalitetu života, a B gospodarsku štetu.', 'Poveži s mnijenjem: tko čita samo jedan portal lakše će plan vidjeti kao dobitak ili kao prijetnju.', 'Poveži s politikom: ako se pojača pritisak trgovaca ili roditelja, gradska vlast može izmijeniti plan, primjerice uvesti sate za dostavu.'],
          odgovor: 'Različiti okviri ističu različite posljedice istog plana. Mogu različito usmjeriti stavove, a time i pritisak na gradsku vlast. Nijedan naslov sam ne pokazuje je li plan dobar.',
        } },
        { provjera: { q: 'Tri tjedna mediji gotovo svaki dan objavljuju priloge o čekanju na liječnički pregled, pa ga sve više ljudi navodi kao važan problem. Koji je način utjecaja najizraženiji?', o: ['odabir i isticanje teme', 'cenzura objavljenog sadržaja', 'pravo na ispravak i odgovor', 'izborna šutnja uoči glasovanja'], t: 0, exp: 'Učestalim objavljivanjem tema dolazi u središte pozornosti. To još ne znači da svi imaju isto mišljenje o rješenju.' } },
      ],
    },
    {
      id: 'propaganda',
      naslov: 'Propaganda, dezinformacije i kampanje',
      pokriva: ['PIG-11-012'],
      blokovi: [
        { p: '**Propaganda** je namjerno i sustavno širenje poruka kako bi se ljude pridobilo za neki stav, osobu ili cilj. Obično je jednostrana. Ne mora biti potpuno lažna: može birati samo povoljne činjenice, a ostale prešutjeti.' },
        { tablica: { naslov: 'Česti propagandni postupci', zaglavlje: ['Postupak', 'Kako zvuči'], redci: [
          ['izazivanje straha', '„Ako oni pobijede, nitko više neće biti siguran.”'],
          ['etiketiranje', '„Tko to kritizira, neprijatelj je grada.”'],
          ['povođenje za većinom', '„Svi pametni već su uz nas.”'],
          ['lažna dilema', '„Ili spalionica ili brda smeća na ulicama.”'],
          ['privlačne opće riječi', '„Za bolje sutra i ponosnu budućnost!” bez ijedne mjere'],
        ] } },
        { p: '**Dezinformacija** je netočna ili obmanjujuća informacija koja se širi namjerno. **Pogrešna informacija** širi se bez namjere da se nekoga prevari. **Govor mržnje** napada ljude zbog obilježja poput nacionalnosti, vjere ili spola i u medijskim je uslugama zabranjen.' },
        { savjet: ['Provjeri prije dijeljenja', 'Pitaj: tko to tvrdi, koji je izvor, kad je nastalo, potvrđuju li to drugi neovisni izvori i što je izostavljeno? Pogledaj je li fotografija starija ili iz drugog događaja. Ako je sadržaj napravljen umjetnom inteligencijom, mediji i portali dužni su ga označiti.'] },
        { p: '**Politička kampanja** je organizirano djelovanje kojim stranke i kandidati nastoje pridobiti birače: skupovima, plakatima, intervjuima, sučeljavanjima i porukama na internetu. Uvjeravanje je dopušteno i dio je demokracije. Birač ipak treba znati tko poruku šalje i plaća.' },
        { p: 'Za kampanju vrijede pravila. Nakladnik televizije i radija koji omogućuje promidžbu mora to učiniti **pod jednakim uvjetima** za sve stranke. Političke stranke na televiziji i radiju smiju se oglašavati samo u vrijeme izborne promidžbe. U Europskoj uniji od listopada 2025. primjenjuju se i pravila o **transparentnosti političkog oglašavanja**: političke oglase treba prepoznati kao takve i vidjeti tko ih plaća.' },
        { kljuc: ['Izborna šutnja', 'Kod izbora za Sabor **24 sata prije dana izbora i na dan izbora do zatvaranja birališta** zabranjena je izborna promidžba i objavljivanje procjena rezultata. Svrha je da birač na miru donese odluku.'] },
        { primjer: {
          id: 'pr-oglas', pokriva: ['PIG-11-012'],
          q: 'Na mreži vidiš objavu: „Grad propada! Samo lista Zora može nas spasiti. Svi normalni ljudi to znaju.” Ne piše tko ju je platio. Protumači kako pokušava utjecati na birače.',
          koraci: ['Pronađi osjećaj: „Grad propada” izaziva strah i hitnost.', 'Pronađi pritisak: „svi normalni ljudi” navodi na povođenje za većinom i etiketira one koji misle drukčije.', 'Provjeri dokaze: nema podatka, mjere ni izvora.', 'Provjeri pošiljatelja: nije vidljivo tko plaća, pa birač teže procjenjuje interes.'],
          odgovor: 'Objava je propagandna: umjesto provjerljivih razloga koristi strah i pritisak većine. Prije zaključka treba tražiti izvor, naručitelja i konkretan program.',
        } },
        { provjera: { q: 'Čime se dezinformacija razlikuje od pogrešne informacije?', o: ['time što se objavljuje u tiskanom mediju', 'time što uvijek dolazi od državnog tijela', 'namjerom da se ljude obmane', 'time što se odnosi na izbore'], t: 2, exp: 'Obje mogu biti netočne. Dezinformacija se širi namjerno, a pogrešna informacija bez namjere obmane.' } },
      ],
    },
    {
      id: 'pristup',
      naslov: 'Pravo na pristup informacijama',
      pokriva: ['PIG-11-012'],
      blokovi: [
        { p: 'Ustav jamči **pravo na pristup informacijama koje posjeduju tijela javne vlasti**. Takva su, primjerice, ministarstva, gradovi, javne škole i druge javne ustanove. Bez podataka javnost teško može provjeriti tvrdnje i ocijeniti odluke.' },
        { p: 'Ostvaruje se na dva načina. Prvo, tijela sama objavljuju na internetu propise, proračun, odluke i druge podatke. Drugo, svatko može **zatražiti** informaciju. Tijelo za to ima službenika za informiranje, a ti **ne moraš navesti zašto** je tražiš.' },
        { tablica: { naslov: 'Put jednog zahtjeva', zaglavlje: ['Korak', 'Rok'], redci: [
          ['tijelo odlučuje o urednom zahtjevu', '15 dana'],
          ['u zakonom predviđenim slučajevima rok se produžuje', 'za još 15 dana'],
          ['žalba Povjereniku za informiranje protiv rješenja', '15 dana od dostave rješenja'],
          ['ako tijelo u roku ne odluči', 'također se može žaliti Povjereniku'],
          ['nezadovoljstvo rješenjem Povjerenika', 'upravni spor pred Visokim upravnim sudom'],
        ] } },
        { p: '**Povjerenik za informiranje** neovisno je državno tijelo koje štiti, prati i promiče to pravo. Bira ga Hrvatski sabor na pet godina.' },
        { p: 'Pravo nije neograničeno. Pristup se može ograničiti primjerice radi klasificiranih podataka, osobnih podataka ili postupka koji je u tijeku. U propisanim slučajevima tijelo mora provesti **test razmjernosti i javnog interesa**: odvaguje razloge za ograničenje i interes javnosti da sazna.' },
        { p: 'Novinari imaju i posebna pravila iz Zakona o medijima. Javna tijela dužna su im davati točne, potpune i pravodobne informacije. Novinar u pravilu ne mora otkriti svoj **izvor**, osim u zakonom određenim iznimnim slučajevima kad to naloži sud.' },
        { primjer: {
          id: 'pr-zahtjev', pokriva: ['PIG-11-012'],
          q: 'Učenički portal želi znati koliko je grad potrošio na obnovu školskog igrališta. Što može učiniti i kako to može utjecati na javnost?',
          koraci: ['Najprije provjeri je li podatak već objavljen na mrežnim stranicama grada.', 'Ako nije, podnese zahtjev za pristup informaciji i točno opiše što traži.', 'Čeka odluku u roku od 15 dana, koji se u zakonom predviđenim slučajevima produžuje. Na odbijanje ili šutnju može se žaliti Povjereniku.', 'Dobiveni iznos objavi uz objašnjenje i usporedbu s planom.'],
          odgovor: 'Portal koristi pravo na pristup informacijama. Provjeren podatak omogućuje raspravu utemeljenu na činjenicama i može potaknuti pitanja gradskom vijeću o trošenju novca.',
        } },
        { provjera: { q: 'Tijelo javne vlasti u propisanom roku ne odgovori na uredan zahtjev. Što podnositelj može učiniti?', o: ['čekati sljedeće izbore', 'zatražiti ispravak u medijima', 'odustati, jer je šutnja konačna', 'žaliti se Povjereniku za informiranje'], t: 3, exp: 'Zakon dopušta žalbu Povjereniku i kad tijelo u roku ne odluči o zahtjevu.' } },
      ],
    },
    {
      id: 'politike',
      naslov: 'Od naslovnice do javne politike',
      pokriva: ['PIG-11-012'],
      blokovi: [
        { p: '**Javne politike** su mjere kojima javna vlast rješava probleme zajednice, primjerice u prometu, zdravstvu ili obrazovanju. Mediji mogu problem iznijeti u javnost, pojačati pritisak građana, prikazati posljedice neke mjere i nadzirati njezinu provedbu.' },
        { kljuc: ['Lanac tumačenja', '**Medij objavi → javnost obrati pozornost i oblikuje stavove → građani, udruge i stranke pritišću → vlast raspravlja i može promijeniti mjeru.** Nijedan korak nije automatski. Vlast može i ne reagirati, a promjena može imati i druge uzroke.'] },
        { p: 'Utjecaj ide i u obrnutom smjeru. Vlast, stranke, poduzeća i interesne skupine nastoje utjecati na medije priopćenjima, konferencijama i oglasima. Zakon zabranjuje da se prisilom ili zlouporabom položaja utječe na sadržaj medija. Novac za oglašavanje javna tijela moraju dodjeljivati po unaprijed objavljenim kriterijima, a **15 %** godišnje potrošenog iznosa na takvo oglašavanje usmjeriti regionalnim i lokalnim medijima, tisku ili elektroničkim publikacijama upisanima u upisnike.' },
        { tablica: { naslov: 'Tko što radi', zaglavlje: ['Tijelo ili ustanova', 'Uloga'], redci: [
          ['Agencija za medije (AEM) i njezino Vijeće za medije', 'neovisni regulator: nadzor, dopuštenja i koncesije, pluralizam, medijska pismenost'],
          ['Hrvatska radiotelevizija (HRT)', 'javni medijski servis: mora biti neovisan o političkim i komercijalnim pritiscima, financira se i mjesečnom pristojbom'],
          ['Povjerenik za informiranje', 'štiti pravo na pristup informacijama tijela javne vlasti'],
          ['sudovi', 'odlučuju o povredama slobode medija i o sporovima za objavu ispravka'],
        ] } },
        { p: 'Ako su objavljenom informacijom povrijeđena tvoja prava ili interesi, od glavnog urednika možeš zatražiti **ispravak**. Zahtjev se podnosi pisano u roku od **30 dana** od objave. Sloboda medija zato ide zajedno s odgovornošću.' },
        { primjer: {
          id: 'pr-politika', pokriva: ['PIG-11-012'],
          q: 'Lokalni portal objavi niz tekstova i fotografija o opasnom pješačkom prijelazu pred školom. Roditelji pokrenu peticiju, a grad nakon dva mjeseca postavi semafor. Protumači ulogu medija.',
          koraci: ['Izdvoji objavu: portal je problem učinio vidljivim i dao mu dokaze.', 'Izdvoji mnijenje i djelovanje: roditelji i susjedi prepoznali su problem i pokrenuli peticiju.', 'Izdvoji ishod: grad je donio mjeru.', 'Ogradi zaključak: vremenski slijed sam ne dokazuje uzrok. Trebalo bi provjeriti je li semafor već bio planiran.'],
          odgovor: 'Portal je vjerojatno pridonio tome da problem dobije pozornost i pritisak javnosti. Da je upravo on uzrok odluke, možemo tvrditi tek uz dodatne dokaze, primjerice zapisnik sjednice ili plan radova.',
        } },
        { greske: ['„Javni servis znači da HRT mora prenositi stavove Vlade.” Javni servis mora služiti javnosti i biti neovisan o političkom utjecaju.', '„Sloboda medija znači da se smije objaviti bilo što.” Vrijede prava drugih, zabrana govora mržnje i pravo na ispravak.', '„Ako je nešto objavljeno prije odluke vlasti, sigurno ju je uzrokovalo.” Slijed događaja nije dovoljan dokaz.'] },
        { provjera: { q: 'Koja je uloga HRT-a kao javnog medijskog servisa?', o: ['zarađivati što više od oglasa', 'služiti javnosti neovisno o pritiscima', 'objavljivati samo odluke Vlade', 'odobravati tekstove drugih medija'], t: 1, exp: 'Zakon o HRT-u propisuje neovisnost o političkom utjecaju i pritiscima komercijalnih interesa.' } },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Ustav Republike Hrvatske; Zakon o medijima (NN 59/04, 84/11, 81/13, 114/22, 27/26); Zakon o elektroničkim medijima (NN 111/21, 114/22, 27/26); Zakon o provedbi Uredbe (EU) 2024/1083 (NN 27/26); Zakon o pravu na pristup informacijama (NN 25/13, 85/15, 69/22); Zakon o Hrvatskoj radioteleviziji; Zakon o izborima zastupnika u Hrvatski sabor; Uredba (EU) 2024/900. Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  citanje: [],
  pisanje: [],

  kartice: [
    ['medij', 'sredstvo javnog objavljivanja urednički oblikovanih sadržaja, primjerice televizija ili portal'],
    ['javno mnijenje', 'stavovi koje ljudi u društvu imaju o javnim pitanjima'],
    ['okvir', 'kut iz kojega se tema prikazuje i koji ističe određene posljedice'],
    ['propaganda', 'namjerno i sustavno, obično jednostrano, širenje poruka radi pridobivanja ljudi'],
    ['dezinformacija', 'netočna ili obmanjujuća informacija koja se širi namjerno'],
    ['politička kampanja', 'organizirano nastojanje da se birače pridobije za kandidata, stranku ili stav'],
    ['izborna šutnja', 'vrijeme neposredno prije i na dan izbora u kojem je zabranjena izborna promidžba'],
    ['pravo na pristup informacijama', 'ustavno pravo dobiti informacije koje posjeduju tijela javne vlasti'],
    ['Povjerenik za informiranje', 'neovisno državno tijelo koje štiti pravo na pristup informacijama'],
    ['AEM', 'Agencija za medije, neovisni regulator medija'],
    ['javni medijski servis', 'medij koji služi javnosti i mora biti neovisan, u Hrvatskoj HRT'],
    ['ispravak', 'objava kojom se ispravlja netočna ili nepotpuna informacija koja je nekoga povrijedila'],
    ['medijski pluralizam', 'postojanje više neovisnih medija s raznolikim pogledima'],
  ],

  vjezbe: [
    {
      id: 'v-postupci', vrsta: 'razvrstaj', naslov: 'Što je pred tobom?', pokriva: ['PIG-11-012'],
      q: 'Protumači čemu poruka služi i razvrstaj je.',
      skupine: ['provjerljiva informacija', 'propagandna poruka', 'uporaba prava na informaciju'],
      stavke: [
        ['„Vijeće je proračun prihvatilo s 11 glasova za i 8 protiv, piše u zapisniku.”', 0, 'Navodi konkretan podatak i mjesto na kojem se može provjeriti.'],
        ['„Samo izdajice mogu biti protiv našeg plana!”', 1, 'Etiketira neistomišljenike i ne nudi dokaze.'],
        ['Novinarka od ministarstva traži podatke o utrošku sredstava.', 2, 'Od tijela javne vlasti traži informaciju koju ono posjeduje.'],
        ['„Glasaj za nas ili će ti djeca ostati bez budućnosti.”', 1, 'Izaziva strah i nameće lažnu dilemu.'],
        ['„Državni hidrometeorološki zavod izdao je upozorenje za sutra.”', 0, 'Imenuje nadležan izvor čiju se objavu može provjeriti.'],
        ['Udruga traži od grada ugovore o zbrinjavanju otpada.', 2, 'Koristi zahtjev za pristup informaciji radi nadzora javne vlasti.'],
      ],
    },
    {
      id: 'v-lanac', vrsta: 'poredaj', naslov: 'Od problema do mjere', pokriva: ['PIG-11-012'],
      q: 'Portal otkriva da škola nema pristup za osobe s invaliditetom. Poredaj mogući slijed utjecaja, od prve objave do nadzora provedbe.',
      niz: ['Portal objavljuje provjerene podatke o problemu.', 'Tema privlači pozornost i potiče raspravu građana.', 'Udruge i roditelji iznose zahtjev gradu.', 'Gradsko vijeće odlučuje o novcu za rampu i dizalo.', 'Mediji provjeravaju jesu li radovi izvedeni.'],
      exp: 'Objava stvara pozornost, pozornost potiče stavove i djelovanje, pritisak dovodi temu pred vlast, a nakon odluke mediji mogu nadzirati provedbu. To je mogući, a ne nužan slijed.',
    },
    {
      id: 'v-pristup', vrsta: 'poredaj', naslov: 'Put do informacije', pokriva: ['PIG-11-012'],
      q: 'Grad odbija dati podatak koji trebaš za članak. Poredaj korake.',
      niz: ['Podnosiš zahtjev za pristup informaciji.', 'Grad donosi rješenje kojim odbija zahtjev.', 'Žališ se Povjereniku za informiranje.', 'Povjerenik donosi rješenje o žalbi.', 'Ako nisi zadovoljan ishodom, pokrećeš upravni spor.'],
      exp: 'Prvo odlučuje tijelo koje ima informaciju, zatim po žalbi Povjerenik, a protiv njegova rješenja može se pokrenuti upravni spor pred Visokim upravnim sudom.',
    },
    {
      id: 'v-oglasi', vrsta: 'racun', naslov: 'Gradski oglasi i lokalni mediji', pokriva: ['PIG-11-012'],
      q: 'Grad je u jednoj godini na oglašavanje svojih aktivnosti na koje se primjenjuje pravilo o 15 % potrošio 48 000 eura. Koliko je najmanje morao usmjeriti lokalnim i regionalnim medijima, tisku ili elektroničkim publikacijama iz upisnika i koliko ostaje za ostalo?',
      polja: [['najmanji iznos', 7200, '€'], ['ostatak', 40800, '€']],
      koraci: ['15 % od 48 000 € = 0,15 · 48 000 € = 7200 €.', '48 000 € − 7200 € = 40 800 €.'],
      exp: 'Pravilo dio javnog novca usmjerava prema lokalnim i regionalnim izvorima, što može pomoći pluralizmu. Ne jamči samo po sebi da će izvještavanje biti neovisno.',
    },
    {
      id: 'v-tumacenje', vrsta: 'otvoreni', naslov: 'Protumači utjecaj', pokriva: ['PIG-11-012'],
      q: 'Uoči rasprave o gradnji spalionice otpada jedna televizija tjedan dana prikazuje samo zabrinute stanovnike, a plaćeni internetski oglasi investitora govore samo o novim radnim mjestima. Protumači kako to može utjecati na javno mnijenje i gradsku politiku te navedi kako građanin može doći do potpunije slike.',
      kriteriji: ['objašnjava da prilozi ističu rizike, a oglasi koristi, pa oboje daju djelomičnu sliku', 'povezuje poruke sa stavovima javnosti i mogućim pritiskom na gradsku vlast', 'razlikuje urednički prilog od plaćenog oglasa', 'navodi barem jedan način provjere, primjerice zahtjev za pristup informaciji, studiju o utjecaju na okoliš ili više neovisnih izvora', 'ne tvrdi da će utjecaj sigurno dovesti do određene odluke'],
      ogledni: 'Televizija ističe strah od posljedica, a investitor radna mjesta. Gledatelj koji prati samo jedan izvor može zauzeti stav na temelju dijela podataka. Ako prevlada protivljenje, gradska vlast može odgoditi ili izmijeniti projekt, a ako prevlada potpora, lakše ga podupire, no ishod nije siguran. Oglas je plaćen i služi interesu naručitelja. Građanin može pročitati studiju o utjecaju na okoliš, zatražiti dokumente od grada, sudjelovati u javnoj raspravi i usporediti neovisne izvore.',
    },
  ],

  kviz: [
    { q: 'Koji primjer najbolje pokazuje da medij uokviruje temu?', o: ['Novine izlaze svakoga dana u isto vrijeme.', 'Poskupljenje karte prikazano je kao udar na studente.', 'Televizija u rasporedu ima kvizove i serije.', 'Portal na dnu svake stranice navodi adresu svojega uredništva.'], t: 1, pokriva: ['PIG-11-012'], exp: 'Okvir određuje iz kojega se kuta tema gleda, ovdje kroz štetu za studente.' },
    { q: 'Koja tvrdnja o utjecaju medija najbolje odgovara stvarnosti?', o: ['Mogu utjecati na stavove, no ljudi poruke primaju različito.', 'Potpuno određuju mišljenje svih ljudi koji ih redovito prate.', 'Ne utječu ni na što jer svatko sam odlučuje o svemu.', 'Utječu samo na osobe mlađe od osamnaest godina.'], t: 0, pokriva: ['PIG-11-012'], exp: 'Uz medije na stavove utječu iskustvo, okolina i ranija uvjerenja.' },
    { q: 'Poruka „Ili gradimo garažu ili centar grada umire” primjer je', o: ['neutralnog izvještavanja', 'prava na odgovor', 'lažne dileme', 'testa javnog interesa'], t: 2, pokriva: ['PIG-11-012'], exp: 'Nude se samo dvije mogućnosti iako postoje i druga rješenja.' },
    { q: 'Koja je tvrdnja o propagandi točna?', o: ['Uvijek se sastoji samo od izmišljenih podataka.', 'Postoji samo u onim državama u kojima se uopće ne održavaju izbori.', 'Širi se isključivo putem tiskanih plakata.', 'Može koristiti i istinite, ali jednostrano odabrane činjenice.'], t: 3, pokriva: ['PIG-11-012'], exp: 'Prešućivanjem dijela činjenica može se stvoriti iskrivljena slika i bez izravne laži.' },
    { q: 'Što birač prvo treba provjeriti kod političkog oglasa na mreži?', o: ['koliko oglas ima sviđanja i dijeljenja', 'tko ga je naručio i platio', 'koje su boje i glazba u oglasu', 'koliko dugo traje videozapis'], t: 1, pokriva: ['PIG-11-012'], exp: 'Znajući naručitelja, lakše procjenjuješ čiji interes poruka zastupa. Popularnost nije dokaz točnosti.' },
    { q: 'Što vrijedi za promidžbu stranaka na televiziji koja je omogućuje u izbornoj kampanji?', o: ['Vladajuća stranka dobiva dvostruko više vremena.', 'Urednik sam bira koje stranke smiju platiti oglas.', 'Uvjeti moraju biti jednaki za sve političke stranke.', 'Promidžba je dopuštena i na sam dan glasovanja.'], t: 2, pokriva: ['PIG-11-012'], exp: 'Zakon o elektroničkim medijima traži jednake uvjete promidžbe, a za vrijeme šutnje promidžba je zabranjena.' },
    { q: 'Koji je osnovni rok u kojem tijelo javne vlasti odlučuje o urednom zahtjevu za informaciju?', o: ['15 dana', '3 dana', '45 dana', '90 dana'], t: 0, pokriva: ['PIG-11-012'], exp: 'Osnovni je rok 15 dana, a u zakonom predviđenim slučajevima produžuje se za još 15 dana.' },
    { q: 'Zašto je pristup informacijama važan za javno mnijenje?', o: ['Jamči da će se svi građani složiti oko svake mjere.', 'Zamjenjuje izbore kao način promjene vlasti.', 'Daje medijima neograničeno pravo da objave sve osobne podatke građana.', 'Omogućuje da se stavovi temelje na provjerljivim podacima.'], t: 3, pokriva: ['PIG-11-012'], exp: 'Podaci omogućuju provjeru tvrdnji vlasti i drugih sudionika rasprave. Pravo ipak ima ograničenja.' },
    { q: 'Čemu služi test razmjernosti i javnog interesa?', o: ['mjerenju gledanosti informativnih emisija', 'odvagivanju ograničenja i interesa javnosti da sazna', 'provjeri stručnosti kandidata za novinara', 'određivanju redoslijeda stranaka na listiću'], t: 1, pokriva: ['PIG-11-012'], exp: 'Ako prevlada javni interes, pristup informaciji treba omogućiti.' },
    { q: 'Tko je u Hrvatskoj neovisni regulator medija?', o: ['Hrvatska radiotelevizija', 'Ured Vlade za udruge', 'Agencija za medije', 'Hrvatsko novinarsko društvo'], t: 2, pokriva: ['PIG-11-012'], exp: 'Agencija za medije (AEM) pravni je sljednik Agencije za elektroničke medije. HRT je medij, a ne regulator.' },
    { q: 'Portal je objavio netočan podatak koji šteti ugledu udruge. Što udruga najprije može zatražiti od glavnog urednika?', o: ['objavu ispravka', 'raspisivanje referenduma', 'zabranu rada portala', 'ostavku gradonačelnika'], t: 0, pokriva: ['PIG-11-012'], exp: 'Pravo na ispravak imaju i pravne osobe. Zahtjev se podnosi pisano u roku od 30 dana od objave.' },
    { q: 'Nakon mnogo priloga o poplavama Vlada najavi novu mjeru. Koji je zaključak najopravdaniji?', o: ['Prilozi su sigurno jedini razlog najave mjere.', 'Mediji u Hrvatskoj donose javne politike.', 'Mjera je zato sigurno dobra i dovoljna.', 'Pozornost medija mogla je pridonijeti, ali treba još dokaza.'], t: 3, pokriva: ['PIG-11-012'], exp: 'Slijed događaja ne dokazuje uzrok. Treba provjeriti i druge razloge, primjerice ranije planove.' },
  ],

  sazetak: [
    ['Javno mnijenje', 'Stavovi ljudi o javnim pitanjima. Mediji utječu **odabirom tema, okvirom i sugovornicima**, ali ne određuju sve.'],
    ['Propaganda', 'Sustavno, obično jednostrano uvjeravanje: strah, etikete, lažna dilema. **Dezinformacija** se širi namjerno.'],
    ['Kampanje', 'Uvjeravanje je dopušteno, uz pravila: jednaki uvjeti, vidljiv naručitelj i **izborna šutnja**.'],
    ['Pristup informacijama', 'Ustavno pravo. Odluka u **15 dana** (uz moguće produženje), žalba **Povjereniku**, zatim upravni spor.'],
    ['Javne politike', 'Objava → pozornost → pritisak → odluka. Nijedan korak nije automatski.'],
    ['Ustanove', '**AEM** nadzire medije, **HRT** je javni servis, Povjerenik štiti pristup informacijama.'],
    ['Odgovornost', 'Cenzura je zabranjena, a povrijeđeni može tražiti **ispravak** u roku od 30 dana.'],
  ],

  ciljevi: [
    ['Tumačim kako mediji, propaganda, kampanje i pristup informacijama utječu na javno mnijenje i javne politike.', ['PIG-11-012']],
  ],

  provjera: {
    datum: '2026-12-26',
    izvori: [
      ['Ustav Republike Hrvatske', 'https://www.zakon.hr/z/94/Ustav-Republike-Hrvatske'],
      ['Zakon o medijima', 'https://www.zakon.hr/z/38/zakon-o-medijima'],
      ['Zakon o elektroničkim medijima', 'https://www.zakon.hr/z/196/zakon-o-elektronickim-medijima'],
      ['Zakon o provedbi Uredbe (EU) 2024/1083, NN 27/26', 'https://narodne-novine.nn.hr/clanci/sluzbeni/2026_03_27_304.html'],
      ['Zakon o pravu na pristup informacijama', 'https://www.zakon.hr/z/126/zakon-o-pravu-na-pristup-informacijama'],
      ['Zakon o Hrvatskoj radioteleviziji', 'https://www.zakon.hr/z/392/zakon-o-hrvatskoj-radioteleviziji'],
      ['Zakon o izborima zastupnika u Hrvatski sabor', 'https://www.zakon.hr/z/355/zakon-o-izborima-zastupnika-u-hrvatski-sabor'],
      ['Uredba (EU) 2024/900 o političkom oglašavanju', 'https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:32024R0900'],
    ],
  },
}

export default poglavlje
