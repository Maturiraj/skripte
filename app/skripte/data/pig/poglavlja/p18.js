// PIG-18 · Civilno društvo i sudjelovanje. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski. Propisi su provjereni 26. 12. 2026.
const poglavlje = {
  broj: 18,
  oznaka: 'PIG-18',
  naslov: 'Civilno društvo i sudjelovanje',
  uvod: 'Demokracija ne traje samo jedan izborni dan. Između izbora ljudi se udružuju, volontiraju, komentiraju nacrte propisa i prosvjeduju. U ovom poglavlju učiš opisati civilno društvo i objasniti zašto se isplati sudjelovati kad se odlučuje o tvojim i zajedničkim interesima.',
  trajanje: '45 min',

  dijagnostika: [
    { q: 'Što najbolje opisuje civilno društvo?', o: ['tijela koja donose i provode zakone', 'dobrovoljno djelovanje građana izvan državne vlasti i radi ciljeva koji nisu dobit', 'poduzeća koja posluju na tržištu', 'službe koje čuvaju javni red'], t: 1, exp: 'Civilno društvo čine građani i organizacije koji se sami povezuju. Nije dio državne vlasti i ne postoji radi zarade.', lekcija: 'pojam' },
    { q: 'Volontiranje je ulaganje vremena i znanja za druge', o: ['uz ugovorenu satnicu', 'uz obveznu školsku ocjenu', 'bez uvjeta novčane nagrade', 'samo unutar vlastite obitelji'], t: 2, exp: 'Volonter pomaže dobrovoljno i ne uvjetuje pomoć plaćom ili drugom imovinskom koristi.', lekcija: 'udruge' },
    { q: 'Čemu služi javno savjetovanje o nacrtu propisa?', o: ['Da javnost iznese primjedbe prije donošenja propisa.', 'Da birači glasovanjem sami donesu zakon.', 'Da sud presudi je li nacrt dobar.', 'Da se izaberu novi zastupnici.'], t: 0, exp: 'Savjetovanje prikuplja prijedloge i mišljenja. Odluku i dalje donosi nadležno tijelo.', lekcija: 'savjetovanje' },
    { q: 'Tko osniva savjet mladih u gradu?', o: ['srednje škole', 'udruge mladih', 'policijska uprava', 'gradsko vijeće'], t: 3, exp: 'Savjet mladih osniva predstavničko tijelo, u gradu je to gradsko vijeće.', lekcija: 'savjetovanje' },
    { q: 'Organizatori žele javni prosvjed na gradskom trgu. Kome se u pravilu prijavljuje?', o: ['Hrvatskom saboru', 'policijskoj upravi', 'općinskom sudu', 'pučkom pravobranitelju'], t: 1, exp: 'Prijava se podnosi policijskoj upravi na čijem će se području prosvjed održati.', lekcija: 'prosvjed' },
  ],

  lekcije: [
    {
      id: 'pojam',
      naslov: 'Što je civilno društvo',
      pokriva: ['PIG-11-010'],
      blokovi: [
        { p: '**Civilno društvo** je prostor u kojem se građani **dobrovoljno** povezuju i djeluju radi zajedničkih interesa i vrijednosti. Taj se prostor nalazi između obitelji i privatnog života, države i tržišta. Udruga za zaštitu rijeke nije državno tijelo, ne postoji radi dobiti, a djeluje javno.' },
        { tablica: { naslov: 'Tri područja društva', zaglavlje: ['Područje', 'Što ga pokreće', 'Primjer'], redci: [
          ['država', 'vlast i obvezujuće odluke', 'ministarstvo, sud, gradsko vijeće'],
          ['tržište', 'razmjena i dobit', 'trgovačko društvo, obrt'],
          ['civilno društvo', 'dobrovoljnost, solidarnost i zajednički ciljevi', 'udruga, zaklada, sindikat, građanska inicijativa'],
        ] } },
        { p: 'U civilno društvo ubrajamo udruge, zaklade, sindikate, udruge poslodavaca i neformalne građanske inicijative. Često se ubrajaju i druge dobrovoljne zajednice, primjerice vjerske. Granice nisu svuda jednake. **Političke stranke** obično se promatraju odvojeno jer žele same obnašati vlast.' },
        { p: 'Zašto je to važno za **razvoj demokracije**? Organizirani građani prenose vlasti probleme koje ona možda ne vidi. Nadziru troše li dužnosnici javni novac kako treba. Daju glas manjim skupinama. Ljudi pritom uče raspravljati, dogovarati se i poštovati drukčije mišljenje.' },
        { p: 'Gdje vlast zabranjuje slobodno udruživanje, građani teško mogu javno prigovoriti. Zato Ustav jamči **slobodu udruživanja** (čl. 43.). Ta sloboda nije neograničena: zabranjeno je nasilno ugrožavanje demokratskog ustavnog poretka, neovisnosti, jedinstvenosti i teritorijalne cjelovitosti države.' },
        { kljuc: ['Obrazac za opis', '**Tko** se povezuje, **kako** (dobrovoljno, izvan vlasti, ne radi dobiti) i **što time dobiva demokracija** (glas, nadzor, prijedloge, solidarnost).'] },
        { primjer: {
          id: 'pr-pojam', pokriva: ['PIG-11-010'],
          q: 'Stanari jednog naselja sami se organiziraju jer grad godinama ne uređuje pješački prijelaz kraj škole. Prikupljaju podatke, javno ih objavljuju i traže sastanak s gradom. Opiši zašto je to djelovanje civilnoga društva i što pridonosi demokraciji.',
          koraci: ['Provjeri dobrovoljnost: stanari se sami organiziraju, nitko ih na to ne obvezuje.', 'Provjeri odnos prema vlasti i dobiti: nisu gradsko tijelo i ne žele zaraditi.', 'Prepoznaj javni cilj: sigurnost djece i svih pješaka.', 'Poveži s demokracijom: vlast dobiva informaciju, a građani je javno pozivaju na odgovornost.'],
          odgovor: 'To je građanska inicijativa, dio civilnoga društva. Pridonosi demokraciji jer prenosi potrebe građana vlasti i nadzire kako ona radi.',
        } },
        { greske: ['„Civilno društvo je protivnik države.” Ono može kritizirati vlast, ali s njom i surađivati.', '„Civilno društvo su samo registrirane udruge.” Tu su i neformalne inicijative te druge dobrovoljne organizacije.'] },
        { provjera: { q: 'Što od navedenoga nije dio civilnoga društva?', o: ['humanitarna zaklada', 'sindikat nastavnika', 'ministarstvo obrazovanja', 'inicijativa roditelja učenika'], t: 2, exp: 'Ministarstvo je tijelo državne uprave, dakle dio vlasti.' } },
      ],
    },
    {
      id: 'udruge',
      naslov: 'Udruge i volontiranje',
      pokriva: ['PIG-11-010', 'PIG-11-011'],
      blokovi: [
        { p: '**Udruga** je oblik slobodnog i dobrovoljnog udruživanja bez namjere stjecanja dobiti. Ljudi je osnivaju radi zaštite svojih interesa ili radi ciljeva kao što su ljudska prava, okoliš, kultura, sport ili humanitarna pomoć. Udruga koja se upiše u registar udruga postaje pravna osoba. Uvjete osnivanja vidiš u četvrtom poglavlju.' },
        { p: '**Volontiranje** je dobrovoljno ulaganje vlastitog vremena, truda, znanja i vještina za dobrobit druge osobe ili zajednice, bez uvjeta novčane nagrade. Primjeri su pomoć u učenju, rad u skloništu za životinje ili pomoć nakon poplave.' },
        { p: 'Ako imaš **najmanje 15**, a manje od 18 godina, možeš volontirati samo uz **pisanu suglasnost** zakonskog zastupnika. Aktivnosti moraju biti primjerene tvojoj dobi i ne smiju ugroziti zdravlje ni školske obveze. Mlađa djeca mogu sudjelovati samo u odgojno-obrazovnim volonterskim aktivnostima, pod posebnim uvjetima.' },
        { p: 'O obavljenom volontiranju organizator izdaje **potvrdu**. Za kratkotrajno volontiranje mora je izdati ako je zatražiš. Kod dugotrajnog možeš zatražiti i potvrdu o stečenim kompetencijama. Volontiranjem tako pomažeš drugima, a i sam ili sama stječeš iskustvo.' },
        { tablica: { naslov: 'Kako sudjelovanje štiti interese', zaglavlje: ['Razina interesa', 'Primjer', 'Put djelovanja'], redci: [
          ['osobni', 'trebaš pristupačan ulaz u školu', 'prijedlog, pritužba, razgovor s nadležnima'],
          ['skupni', 'učenici iz sela trebaju bolji autobus', 'vijeće učenika, udruga, zajednički zahtjev'],
          ['društveni', 'čist zrak u cijelom gradu', 'udruge, javno savjetovanje, javni skup'],
        ] } },
        { p: '**Demokratsko odlučivanje** bolje je kad se čuju oni na koje odluka utječe. Tko sudjeluje može braniti svoj interes, dati informaciju koju vlast nema i upozoriti na štetu. Tko šuti, prepušta drugima da govore umjesto njega. Sudjelovanje ipak ne jamči da će zahtjev biti prihvaćen jer se različiti interesi moraju vagati.' },
        { savjet: ['Osobni i društveni interes', 'U odgovoru pokaži oboje: što **ti** time štitiš ili dobivaš i što dobivaju **drugi**. Jedan postupak često služi i jednomu i drugomu.'] },
        { primjer: {
          id: 'pr-volontiranje', pokriva: ['PIG-11-010', 'PIG-11-011'],
          q: 'Maja ima 16 godina i želi preko udruge pomagati mlađim učenicima u učenju. Objasni što joj treba i kako time sudjeluje u životu zajednice.',
          koraci: ['Maja ima više od 15, a manje od 18 godina, pa treba pisanu suglasnost zakonskog zastupnika.', 'Aktivnost mora biti primjerena dobi i ne smije štetiti školskim obvezama.', 'Osobni interes: stječe iskustvo i može zatražiti potvrdu.', 'Društveni interes: učenici dobivaju pomoć, a udruga može pokazati gradu gdje je potpora potrebna.'],
          odgovor: 'Uz suglasnost može volontirati. Time razvija svoje vještine, pomaže drugima i sudjeluje u civilnom društvu koje uočava i rješava probleme.',
        } },
        { provjera: { q: 'Koja je aktivnost volontiranje?', o: ['plaćeni studentski posao u udruzi', 'dobrovoljno uređivanje knjižnice bez naknade', 'kupnja ulaznice za koncert s humanitarnom svrhom', 'obvezni rad prema ugovoru o radu'], t: 1, exp: 'Volontiranje je dobrovoljno ulaganje vremena i truda bez uvjeta plaće. Kupnja ulaznice je potpora novcem.' } },
      ],
    },
    {
      id: 'savjetovanje',
      naslov: 'Savjetovanja i vijeća mladih',
      pokriva: ['PIG-11-011'],
      blokovi: [
        { p: '**Javno savjetovanje** je prilika da javnost komentira nacrt propisa ili drugog akta **prije** donošenja. Tijela državne uprave provode ga preko portala **e-Savjetovanja**. Gradovi, općine i županije mogu koristiti taj portal ili svoju internetsku stranicu.' },
        { p: 'Savjetovanje se provodi o zakonima i podzakonskim propisima, a o općim aktima i planskim dokumentima kad utječu na interese građana i pravnih osoba. U pravilu traje **30 dana**. Propisane su i iznimke.' },
        { tablica: { naslov: 'Tijek savjetovanja', zaglavlje: ['Korak', 'Što se događa'], redci: [
          ['1. objava', 'nacrt, razlozi i ciljevi te poziv javnosti'],
          ['2. komentiranje', 'građani i organizacije šalju prijedloge i mišljenja'],
          ['3. izvješće', 'tijelo objavljuje primjedbe i razloge zašto neke nisu prihvaćene'],
          ['4. odluka', 'nadležno tijelo prima izvješće i donosi akt'],
        ] } },
        { p: '**Savjet mladih** je savjetodavno tijelo općine, grada ili županije koje zagovara interese mladih. Njegove članove, u dobi **od 15 do 30 godina**, bira predstavničko tijelo, primjerice gradsko vijeće. Na državnoj razini postoji Savjet mladih Republike Hrvatske.' },
        { p: 'Savjet mladih daje mišljenja i prijedloge o temama važnima za mlade. Na njegov prijedlog predstavničko tijelo raspravit će pitanje od interesa za mlade, najkasnije na prvoj sljedećoj sjednici, ako je prijedlog stigao barem sedam dana prije nje. Savjet mladih **savjetuje**, a ne donosi odluke umjesto vijeća. U školi sličnu ulogu zastupanja učenika ima vijeće učenika.' },
        { kljuc: ['Dobar komentar', '**Dio nacrta → problem → prijedlog → razlog.** „Predlažem produljiti radno vrijeme čitaonice jer učenici putnici do 18 sati ne stignu doći.”'] },
        { primjer: {
          id: 'pr-savjetovanje', pokriva: ['PIG-11-011'],
          q: 'Grad objavljuje nacrt plana po kojem bi klub mladih radio samo prijepodne. Kako mladi mogu zaštititi svoj interes i zašto se isplati to učiniti?',
          koraci: ['Uključe se u javno savjetovanje dok još traje.', 'Komentar potkrijepe činjenicom: prijepodne su u školi.', 'Predlože poslijepodnevni termin i obrate se savjetu mladih.', 'Nakon savjetovanja provjere izvješće i odgovor na prijedlog.'],
          odgovor: 'Komentarom i preko savjeta mladih mogu utjecati prije donošenja odluke. Time štite svoj interes i pomažu gradu da novac uloži u klub koji će se doista koristiti.',
        } },
        { provjera: { q: 'Što tijelo mora učiniti nakon isteka roka savjetovanja?', o: ['prihvatiti sve zaprimljene prijedloge građana i udruga', 'raspisati lokalni referendum', 'objaviti izvješće s odgovorima na primjedbe', 'ponoviti savjetovanje sljedeće godine'], t: 2, exp: 'Izvješće sadrži primjedbe i očitovanja, uz razloge za neprihvaćanje. Sve prijedloge ne mora prihvatiti.' } },
      ],
    },
    {
      id: 'prosvjed',
      naslov: 'Javno okupljanje i prosvjed',
      pokriva: ['PIG-11-011'],
      blokovi: [
        { p: 'Ustav svakome priznaje pravo na **javno okupljanje i mirni prosvjed** u skladu sa zakonom (čl. 42.). Prosvjedom ljudi javno pokazuju nezadovoljstvo, potporu ili zahtjev. Tako mogu otvoriti temu i pokazati vlasti da ona zanima mnoge.' },
        { p: 'Mirnim okupljanjem i javnim prosvjedom zakon smatra organizirano okupljanje **više od 20 ljudi** radi javnog izražavanja političkih, socijalnih i nacionalnih uvjerenja i ciljeva. Organizator ga u pravilu prijavljuje **policijskoj upravi 5 dana** prije početka. Iz osobito opravdanih razloga to smije učiniti najkasnije **48 sati** prije. Za neka mjesta i slučajeve prijava nije potrebna.' },
        { p: 'Prijava **nije molba za dopuštenje mišljenja**. Ona policiji omogućuje da zaštiti sudionike i druge. Okupljanje se ipak može zabraniti ili prekinuti iz zakonom određenih razloga, primjerice zbog poticanja na nasilje ili mržnju. Protiv zabrane organizator može pokrenuti postupak pred upravnim sudom.' },
        { tablica: { naslov: 'Prava i odgovornosti', zaglavlje: ['Tko', 'Smije ili treba'], redci: [
          ['sudionici', 'mirno izražavati stav; ne smiju nositi oružje ni alkoholna pića'],
          ['organizator', 'prijaviti kad je propisano, osigurati red i dovoljno redara, omogućiti prolaz hitnim službama'],
          ['policija', 'štititi mirno okupljanje; silu primijeniti samo kad je nužno i razmjerno'],
        ] } },
        { p: 'Mjesto se ne može birati bez ikakvih ograničenja. Primjerice, prosvjed ne smije ometati vozila hitne pomoći uz bolnicu. Ne smije se održavati ni u blizini vrtića i osnovne škole dok su djeca u njima.' },
        { greske: ['„Svaki prosvjed mora odobriti gradonačelnik.” Prijava se, kad je potrebna, podnosi policijskoj upravi.', '„Sloboda okupljanja dopušta i nasilje.” Ustavno pravo odnosi se na javno okupljanje i mirni prosvjed u skladu sa zakonom.'] },
        { primjer: {
          id: 'pr-prosvjed', pokriva: ['PIG-11-011'],
          q: 'Udruga želi u subotu okupiti oko 200 ljudi na trgu jer se planira zatvoriti jedini park u četvrti. Na trgu vrijede opća pravila o prijavi. Što treba napraviti i koje interese sudionici štite?',
          koraci: ['Okupljanje više od 20 ljudi radi javnog zahtjeva je mirni prosvjed.', 'Prijavu treba podnijeti policijskoj upravi 5 dana prije, dakle u pravilu najkasnije u ponedjeljak prije te subote.', 'Treba odrediti voditelja i redare te brinuti za miran tijek.', 'Osobni interes je mjesto za odmor blizu doma, a društveni zdrav okoliš i prostor za sve.'],
          odgovor: 'Udruga pravodobno prijavljuje skup i osigurava red. Prosvjedom javno brani interes stanara i cijele zajednice, ali konačnu odluku donosi nadležno tijelo.',
        } },
        { provjera: { q: 'Zašto prosvjed može zaštititi interese građana?', o: ['Zato što odmah mijenja zakon.', 'Zato što javno pokazuje zahtjev i potiče odgovorne da odgovore.', 'Zato što zamjenjuje sudsku presudu.', 'Zato što obvezuje sve da se slože.'], t: 1, exp: 'Prosvjed stvara javni pritisak i otvara raspravu. Sam po sebi ne donosi propis ni presudu.' } },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Ustav Republike Hrvatske (NN 56/90, 135/97, 8/98, 113/00, 124/00, 28/01, 41/01, 55/01, 76/10, 85/10, 5/14; čl. 42., 43. i 46.); Zakon o udrugama (NN 74/14, 70/17, 98/19, 151/22); Zakon o volonterstvu (NN 58/07, 22/13, 84/21); Zakon o pravu na pristup informacijama (NN 25/13, 85/15, 69/22; čl. 11.); Zakon o savjetima mladih (NN 41/14, 83/23); Zakon o javnom okupljanju (NN 128/99, 90/05, 139/05, 150/05, 82/11, 78/12, 114/22). Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-podrucja', vrsta: 'razvrstaj', naslov: 'Vlast, tržište ili civilno društvo', pokriva: ['PIG-11-010'],
      q: 'Svrstaj svaki primjer u područje kojemu pripada.',
      skupine: ['država', 'tržište', 'civilno društvo'],
      stavke: [
        ['udruga za pomoć starijim osobama', 2, 'Dobrovoljno udruživanje bez namjere stjecanja dobiti.'],
        ['pekarnica koja prodaje kruh radi zarade', 1, 'Posluje na tržištu kako bi ostvarila dobit.'],
        ['županijska skupština', 0, 'Predstavničko tijelo donosi odluke koje obvezuju.'],
        ['neregistrirana inicijativa susjeda za uređenje parka', 2, 'Građani se sami povezuju radi zajedničkog cilja.'],
        ['općinski sud', 0, 'Sud je tijelo sudbene vlasti.'],
        ['trgovačko društvo koje izrađuje aplikacije', 1, 'Nudi proizvod na tržištu radi dobiti.'],
      ],
    },
    {
      id: 'v-uloga', vrsta: 'otvoreni', naslov: 'Što demokracija dobiva', pokriva: ['PIG-11-010'],
      q: 'Opiši pojam civilnoga društva i na primjeru navedi dva načina na koja ono pridonosi razvoju demokracije.',
      kriteriji: ['opisuje civilno društvo kao dobrovoljno djelovanje izvan državne vlasti i ne radi dobiti', 'navodi dva doprinosa, primjerice nadzor vlasti, glas manjih skupina, prijedloge ili učenje dijaloga', 'daje konkretan primjer povezan s doprinosom'],
      ogledni: 'Civilno društvo prostor je dobrovoljnog udruživanja i djelovanja građana izvan vlasti, a ne radi dobiti. Udruga koja prati potrošnju gradskog novca nadzire vlast. Udruga osoba s invaliditetom daje glas skupini i predlaže uklanjanje prepreka.',
    },
    {
      id: 'v-put', vrsta: 'poredaj', naslov: 'Od nacrta do odluke', pokriva: ['PIG-11-011'],
      q: 'Poredaj korake sudjelovanja građana u javnom savjetovanju.',
      niz: ['Tijelo objavljuje nacrt s obrazloženjem i poziva javnost.', 'Građanin čita nacrt i uočava problem za sebe ili druge.', 'Građanin šalje obrazložen prijedlog u roku.', 'Tijelo objavljuje izvješće s odgovorima na primjedbe.', 'Nadležno tijelo donosi akt.'],
      exp: 'Sudjeluje se dok je odluka još otvorena. Izvješće pokazuje što je prihvaćeno, a što nije i zašto.',
    },
    {
      id: 'v-racun', vrsta: 'racun', naslov: 'Što kaže izvješće', pokriva: ['PIG-11-011'],
      q: 'U zamišljenom savjetovanju stiglo je 40 primjedbi. Prihvaćeno ih je 10, djelomično 6, a ostale nisu prihvaćene. Izračunaj broj neprihvaćenih i postotak primjedbi koje su prihvaćene barem djelomično.',
      polja: [['neprihvaćene primjedbe', 24, 'primjedbe'], ['barem djelomično prihvaćene', 40, '%']],
      koraci: ['Neprihvaćenih je 40 − 10 − 6 = 24.', 'Barem djelomično prihvaćenih je 10 + 6 = 16.', 'Udio je 16 : 40 = 0,4, odnosno 40 %.'],
      exp: 'Dio primjedbi utjecao je na nacrt. Za neprihvaćene tijelo mora navesti razloge, pa ih građani mogu provjeriti i dalje o njima raspravljati.',
    },
    {
      id: 'v-interesi', vrsta: 'otvoreni', naslov: 'Zašto se uključiti', pokriva: ['PIG-11-011'],
      q: 'Grad namjerava ukinuti večernju autobusnu liniju. Objasni zašto je važno da se građani uključe u odlučivanje. Navedi jedan osobni i jedan društveni interes te dva načina sudjelovanja.',
      kriteriji: ['objašnjava da se sudjelovanjem utječe na odluku i vlasti daju informacije o posljedicama', 'navodi osobni i društveni interes', 'navodi dva primjerena načina, primjerice savjetovanje, predstavku, udrugu, savjet mladih ili mirni prosvjed'],
      ogledni: 'Ako se korisnici ne jave, grad možda neće znati koga ukidanje pogađa. Osobni je interes da stignem kući s treninga, a društveni da radnici u smjeni imaju prijevoz. Mogu gradu poslati predstavku i s drugima organizirati mirni prosvjed. To ne jamči uspjeh, ali zahtjev ulazi u raspravu.',
    },
  ],

  kviz: [
    { q: 'Koje obilježje najbolje razlikuje udrugu od trgovačkog društva?', o: ['Udruga nema nikakva pravila ni statut za svoj rad.', 'Udruga ne djeluje radi stjecanja dobiti.', 'Udruga je uvijek dio državne uprave.', 'Udruga ne smije imati prihode.'], t: 1, pokriva: ['PIG-11-010'], exp: 'Udruga može imati prihode, ali nije osnovana radi dobiti. Ima statut i nije državno tijelo.' },
    { q: 'Udruga objavljuje analizu gradske potrošnje i traži objašnjenje. Koju ulogu ponajprije ima?', o: ['nadzire vlast', 'obnaša sudbenu vlast u gradu', 'donosi gradski proračun', 'zamjenjuje gradsko vijeće'], t: 0, pokriva: ['PIG-11-010'], exp: 'Javnim praćenjem i pitanjima udruga potiče odgovornost vlasti, ali ne preuzima njezine ovlasti.' },
    { q: 'Zašto je sloboda udruživanja važna za demokraciju?', o: ['Jamči da svaka udruga za svoj rad svake godine dobije novac iz proračuna.', 'Uklanja sve razlike u mišljenjima.', 'Omogućuje građanima da organizirano i neovisno zastupaju stavove.', 'Daje udrugama pravo donositi zakone.'], t: 2, pokriva: ['PIG-11-010'], exp: 'Udruženi građani lakše iznose različite interese i nadziru vlast. Udruga ne donosi zakone.' },
    { q: 'Koji primjer pripada neformalnom djelovanju civilnoga društva?', o: ['inspektori ministarstva po službenoj dužnosti obilaze poplavljena sela', 'prodaja telefona u trgovini', 'sjednica Vlade', 'susjedi sami organiziraju pomoć poplavljenima'], t: 3, pokriva: ['PIG-11-010'], exp: 'Susjedi se dobrovoljno povezuju i pomažu bez vlasti i zarade, čak i ako nisu registrirani.' },
    { q: 'Petar ima 17 godina i želi volontirati. Što mu je potrebno?', o: ['pisana suglasnost zakonskog zastupnika', 'ugovor o radu s plaćom', 'potvrda o članstvu u političkoj stranci', 'dozvola gradskog vijeća'], t: 0, pokriva: ['PIG-11-011'], exp: 'Maloljetni volonter s navršenih 15 godina volontira uz pisanu suglasnost zakonskog zastupnika.' },
    { q: 'Kada je najbolje poslati primjedbu u javnom savjetovanju?', o: ['tek nakon što doneseni akt već stupi na snagu', 'za vrijeme otvorenog roka savjetovanja', 'samo na dan izbora', 'nakon isteka mandata vijeća'], t: 1, pokriva: ['PIG-11-011'], exp: 'U roku primjedba ulazi u postupak i izvješće, a nacrt se još može mijenjati.' },
    { q: 'Koliko u pravilu traje savjetovanje s javnošću prema Zakonu o pravu na pristup informacijama?', o: ['5 dana', '15 dana', '30 dana', '60 dana'], t: 2, pokriva: ['PIG-11-011'], exp: 'Zakon propisuje u pravilu 30 dana, uz propisane iznimke.' },
    { q: 'Što savjet mladih može učiniti?', o: ['sam usvojiti gradski proračun', 'zabraniti provedbu svake gradonačelnikove odluke o mladima', 'birati zastupnike u Sabor', 'predložiti vijeću raspravu o temi važnoj za mlade'], t: 3, pokriva: ['PIG-11-011'], exp: 'Savjet mladih je savjetodavno tijelo. Predlaže i daje mišljenja, a vijeće odlučuje.' },
    { q: 'Koja je tvrdnja o sudjelovanju u odlučivanju točna?', o: ['Omogućuje zastupanje interesa, ali ne jamči željeni ishod.', 'Ima smisla samo kada štiti isključivo osobnu korist onoga tko sudjeluje.', 'Potrebno je samo onima koji obnašaju vlast.', 'Uvijek obvezuje vlast da prihvati zahtjev.'], t: 0, pokriva: ['PIG-11-011'], exp: 'Sudjelovanjem se utječe na raspravu i odluku, no različiti se interesi moraju uskladiti.' },
    { q: 'Organizatori iz osobito opravdanih razloga ne mogu prijaviti prosvjed u redovnom roku. Koliko najkasnije prije početka to smiju učiniti?', o: ['12 sati', '48 sati', '24 sata', '10 dana'], t: 1, pokriva: ['PIG-11-011'], exp: 'Redovni je rok 5 dana, a iznimno se prijava može podnijeti najkasnije 48 sati prije.' },
    { q: 'Koji postupak sudionika prosvjeda nije dopušten?', o: ['nošenje velikog transparenta s jasno napisanim zahtjevom vlasti', 'mirno uzvikivanje stava', 'nošenje predmeta pogodnog za ozljeđivanje', 'razgovor s novinarima'], t: 2, pokriva: ['PIG-11-011'], exp: 'Zakon zabranjuje oružje i predmete pogodne za nanošenje ozljeda.' },
    { q: 'Učenici iz udruge traže sigurniju biciklističku stazu. Zašto je to i osobni i društveni interes?', o: ['Zato što će sigurnu stazu smjeti koristiti samo upisani članovi te udruge.', 'Zato što udruga time ostvaruje dobit.', 'Zato što o stazi odlučuju samo učenici.', 'Štiti njihovu sigurnost, ali i sigurnost drugih biciklista.'], t: 3, pokriva: ['PIG-11-010', 'PIG-11-011'], exp: 'Učenici imaju vlastitu korist, a rješenje pomaže i široj zajednici.' },
  ],

  kartice: [
    ['civilno društvo', 'prostor dobrovoljnog djelovanja građana izvan državne vlasti, a ne radi dobiti'],
    ['udruga', 'dobrovoljno udruženje bez namjere stjecanja dobiti'],
    ['sloboda udruživanja', 'ustavno pravo osnivati udruge, uključivati se u njih i istupati iz njih u skladu sa zakonom'],
    ['građanska inicijativa', 'organizirano nastojanje građana da otvore pitanje ili nešto promijene'],
    ['volontiranje', 'dobrovoljno ulaganje vremena i znanja za druge bez uvjeta novčane nagrade'],
    ['demokratsko sudjelovanje', 'uključivanje građana u raspravu i utjecaj na odluke'],
    ['javno savjetovanje', 'prikupljanje mišljenja o nacrtu prije donošenja akta'],
    ['e-Savjetovanja', 'središnji državni internetski portal za savjetovanja s javnošću'],
    ['izvješće o savjetovanju', 'pregled primjedaba i odgovora, uz razloge za neprihvaćanje'],
    ['savjet mladih', 'savjetodavno tijelo koje zagovara interese mladih od 15 do 30 godina'],
    ['mirni prosvjed', 'javno nenasilno izražavanje stava ili zahtjeva'],
    ['redar', 'osoba koju organizator određuje za održavanje reda i mira na skupu'],
  ],

  sazetak: [
    ['Civilno društvo', 'Građani se **dobrovoljno** povezuju izvan državne vlasti i ne radi dobiti: udruge, zaklade, sindikati, inicijative.'],
    ['Važnost za demokraciju', 'Prenosi potrebe građana, nadzire vlast, daje glas manjim skupinama, predlaže rješenja i uči dijalogu.'],
    ['Volontiranje', 'Bez uvjeta plaće. Od 15 do 18 godina uz pisanu suglasnost zakonskog zastupnika.'],
    ['Savjetovanje', 'Komentira se nacrt, u pravilu 30 dana. Tijelo objavljuje izvješće.'],
    ['Savjet mladih', 'Od 15 do 30 godina. Savjetuje i predlaže, a ne odlučuje umjesto vijeća.'],
    ['Prosvjed', 'Mirno i u skladu sa zakonom. Prijava policijskoj upravi u pravilu 5 dana prije.'],
    ['Zašto sudjelovati', 'Štitiš osobne i društvene interese, iako uspjeh nije zajamčen.'],
  ],

  ciljevi: [
    ['Opisujem civilno društvo i njegovu važnost za razvoj demokracije.', ['PIG-11-010']],
    ['Objašnjavam zašto sudjelovanje u odlučivanju štiti i promiče osobne i društvene interese.', ['PIG-11-011']],
  ],

  provjera: {
    datum: '2026-12-26',
    izvori: [
      ['Ustav Republike Hrvatske', 'https://www.zakon.hr/z/94/Ustav-Republike-Hrvatske'],
      ['Zakon o udrugama', 'https://www.zakon.hr/z/64/Zakon-o-udrugama'],
      ['Zakon o volonterstvu', 'https://www.zakon.hr/z/258/Zakon-o-volonterstvu'],
      ['Zakon o pravu na pristup informacijama', 'https://www.zakon.hr/z/126/Zakon-o-pravu-na-pristup-informacijama'],
      ['Zakon o savjetima mladih', 'https://www.zakon.hr/z/716/Zakon-o-savjetima-mladih'],
      ['Zakon o javnom okupljanju', 'https://www.zakon.hr/z/444/Zakon-o-javnom-okupljanju'],
    ],
  },
}

export default poglavlje
