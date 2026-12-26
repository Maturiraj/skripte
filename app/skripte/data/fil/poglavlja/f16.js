// F16 · Čovjek i politička zajednica. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski; zamišljeni likovi i tekstovi tako su označeni.
const PR = '4.1.1'
const OD = '4.1.2'
const DF = '4.1.3'
const PD = '4/pojedinac-i-drustvo'
const PZ = '4/politicka-zajednica'
const SOL = '4/solidarnost'
const EK = '4/ekonomija'
const PL = '4/platon-o-drzavi'
const AR = '4/aristotel-o-zajednici'

const poglavlje = {
  broj: 16,
  oznaka: 'F16',
  naslov: 'Čovjek i politička zajednica',
  uvod: 'Možeš li dobro živjeti sam ili ti za to trebaju drugi ljudi i uređena zajednica? U ovom poglavlju prepoznaješ, određuješ i definiraš temeljne pojmove rasprave o društvu primjerenom čovjeku te upoznaješ kako su o zajednici mislili Platon i Aristotel.',
  trajanje: '100 min',

  dijagnostika: [
    { q: 'Po čemu se politička zajednica razlikuje od bilo koje skupine ljudi?', o: ['Po tome što svi njezini članovi imaju iste ukuse, navike i mišljenja.', 'Po tome što njezini članovi uređuju zajedničke poslove pravilima i odlukama.', 'Po tome što se njezini članovi međusobno osobno poznaju i redovito druže.', 'Po tome što je nastala samo radi razmjene robe i usluga među članovima.'], t: 1, exp: 'Politička zajednica obuhvaća ljude koje povezuju zajednički javni poslovi, pravila i ustanove koje o njima odlučuju. Sličnost ukusa ili osobno poznanstvo za to nisu nužni.', lekcija: 'pojmovi' },
    { q: 'Što najbolje opisuje solidarnost?', o: ['Spremnost da s drugima dijelimo teret i stanemo uz one kojima treba potpora.', 'Obvezu da u svakoj raspravi mislimo isto kao većina ljudi u svojoj skupini.', 'Osjećaj sažaljenja prema nekome koji ne traži nikakav postupak ni odgovornost.', 'Razmjenu usluga u kojoj svatko daje točno onoliko koliko je sam prije dobio.'], t: 0, exp: 'Solidarnost uključuje uzajamnu odgovornost i djelovanje. Nije isto što i jednoumlje, puko sažaljenje ili računica.', lekcija: 'solidarnost' },
    { q: 'Od koje riječi za kućanstvo potječe naziv ekonomija?', o: ['od grčke riječi polis', 'od latinske riječi societas', 'od grčke riječi oikos', 'od grčke riječi demos'], t: 2, exp: 'Grčka riječ oikonomia znači upravljanje kućanstvom: oikos je dom ili kućanstvo, a nomos pravilo ili red.', lekcija: 'ekonomija' },
    { q: 'Kada je prema Platonovoj Državi zajednica pravedna?', o: ['Kada svi građani posjeduju jednake količine zemlje i novca.', 'Kada o svakom pitanju izravno glasuju svi njezini stanovnici.', 'Kada svatko slobodno mijenja posao i ulogu kad god to poželi.', 'Kada svaki stalež radi svoj posao i ne preuzima tuđu ulogu.'], t: 3, exp: 'Za Platona je pravednost sklad cjeline: svatko obavlja ono za što je po naravi i odgoju najprikladniji.', lekcija: 'platon' },
    { q: 'Što Aristotel misli kad kaže da je čovjek po naravi političko biće?', o: ['Da se svaki čovjek rađa sa željom da vlada nad drugim ljudima.', 'Da čovjek svoje sposobnosti potpuno ostvaruje živeći u zajednici.', 'Da su ljudi po naravi neprijatelji pa ih država mora obuzdavati.', 'Da je država puki dogovor bez kojega čovjek može jednako dobro živjeti.'], t: 1, exp: 'Politički ovdje znači upućen na život u polisu. Čovjek ima govor i razum kojima s drugima raspravlja o dobrom i pravednom.', lekcija: 'aristotel' },
  ],

  lekcije: [
    {
      id: 'pojmovi',
      naslov: 'Pojedinac, društvo i politička zajednica',
      pokriva: [PR, OD, DF, PD, PZ],
      blokovi: [
        { p: 'Rasprava o **društvu primjerenom čovjeku** pita kako trebamo živjeti zajedno da bi život bio dostojan čovjeka. Da bi u njoj sudjelovao ili sudjelovala, trebaš pojmove koje možeš prepoznati u tekstu, odrediti po bitnim obilježjima i definirati jasnom rečenicom.' },
        { p: '**Pojedinac** je jedan čovjek kao zasebna osoba, s vlastitim mislima, interesima i odgovornošću. **Društvo** je širok splet trajnih odnosa, uloga, običaja i ustanova među ljudima. **Politička zajednica** je zajednica ljudi koji uređuju zajedničke javne poslove pravilima, ustanovama i odlukama vlasti. **Država** je njezin organizirani oblik s vlašću nad određenim područjem i stanovništvom; o njezinu nastanku i vlasti više ćeš učiti u idućim poglavljima.' },
        { tablica: { naslov: 'Bliski, ali različiti pojmovi', zaglavlje: ['Pojam', 'Bitno obilježje', 'Zamišljeni primjer'], redci: [
          ['pojedinac', 'zasebna osoba koja misli i odlučuje', 'Lea odlučuje hoće li se javiti za volontiranje.'],
          ['društvo', 'splet odnosa, uloga i običaja', 'Lea je kći, učenica, susjeda i članica zbora.'],
          ['politička zajednica', 'zajednički javni poslovi i pravila', 'Stanovnici grada raspravljaju o javnom prijevozu i o njemu se odlučuje.'],
          ['država', 'organizirana vlast i zakoni', 'Zakon određuje prava i dužnosti građana.'],
        ] } },
        { p: 'Odnos pojedinca i društva ide u oba smjera. Jezik, znanje i mnoge vrijednosti stječeš od drugih, ali ih možeš i preispitivati te mijenjati. Dva se naglaska pritom često suprotstavljaju. **Individualizam** polazi od vrijednosti, prava i slobode pojedinca. **Kolektivizam** prednost daje skupini i njezinim ciljevima. To su idealizirani polovi: mnoga stajališta nastoje sačuvati i osobnu slobodu i zajedničko dobro.' },
        { savjet: ['Kako napisati definiciju', 'Najprije imenuj širi rod, a zatim ono po čemu se pojam razlikuje: „Politička zajednica je **zajednica ljudi** koja **pravilima i odlukama uređuje javne poslove**.” Primjer pomaže, ali ne zamjenjuje definiciju.'] },
        { greske: ['Društvo i država nisu isto: prijateljstva i običaji dio su društva, a nije ih propisala država.', 'Pojedinac nije isto što i sebična osoba; riječ označava zasebnog čovjeka.', 'Nabrajanje primjera („to su Sabor i sudovi”) još nije definicija države.'] },
        { primjer: {
          id: 'pr-definicija', pokriva: [PR, OD, DF, PD, PZ],
          q: 'Zamišljeni učenik Noa piše: „Politička zajednica je kad su ljudi skupa, na primjer na koncertu.” Prepoznaj pogrešku i popravi definiciju.',
          koraci: ['Prepoznaj pojam o kojem je riječ: politička zajednica, a ne bilo kakvo okupljanje pojedinaca.', 'Odredi bitna obilježja: zajednički javni poslovi, pravila i način donošenja obvezujućih odluka.', 'Definiraj pomoću roda i razlike te provjeri pripada li koncert određenju.'],
          odgovor: 'Politička zajednica je zajednica ljudi koji pravilima, ustanovama i odlukama uređuju zajedničke javne poslove. Publika na koncertu to nije, iako su ljudi na istom mjestu.',
        } },
        { provjera: { q: 'Koja rečenica definira društvo, a ne državu?', o: ['Organizirana vlast koja donosi zakone i provodi ih na svojem području.', 'Skup ustanova ovlaštenih da prisilom osiguraju poštovanje propisa.', 'Splet trajnih odnosa, uloga, običaja i ustanova među ljudima.', 'Sustav javnih službi koji se financira porezima svih obveznika.'], t: 2, exp: 'Društvo je širi pojam: obuhvaća i odnose koje ne uređuje nikakva vlast. Ostale rečenice opisuju državu ili njezine dijelove.' } },
      ],
    },
    {
      id: 'solidarnost',
      naslov: 'Solidarnost i zajedničko dobro',
      pokriva: [PR, OD, DF, SOL, PD],
      blokovi: [
        { p: '**Solidarnost** je uzajamna povezanost i spremnost da s drugima dijelimo teret, preuzimamo odgovornost i stanemo uz one kojima je potrebna potpora. Uključuje stav, ali i djelovanje. Može se očitovati među susjedima, ali i prema ljudima koje nikada nećeš upoznati, primjerice kroz javno financirano liječenje.' },
        { kljuc: ['Tri obilježja solidarnosti', '**Povezanost** (tuđa nevolja tiče se i mene), **uzajamnost** (svatko može biti i onaj koji daje i onaj koji prima) i **djelovanje** (ne ostaje se na lijepim riječima).'] },
        { p: 'Solidarnost je lako pomiješati sa srodnim pojmovima. **Milosrđe** ili dobročinstvo može biti jednostrano: onaj tko ima pomaže onome tko nema. **Sažaljenje** je osjećaj koji ne mora dovesti do čina. **Interesna razmjena** vodi računa o tome što ću dobiti zauzvrat. Solidarnost naglašava da smo dio iste cjeline i da su potrebiti ravnopravni članovi, a ne samo primatelji milosti.' },
        { p: 'Otvoreno je pitanje dokle solidarnost seže. Vrijedi li samo prema „našima” ili prema svim ljudima? Smije li država na nju prisiljavati porezima ili ima pravu vrijednost samo kad je dobrovoljna? Skupina može biti vrlo složna i pritom nepravedna prema onima izvan sebe, pa solidarnost sama ne jamči pravednost.' },
        { primjer: {
          id: 'pr-solidarnost', pokriva: [PR, OD, DF, SOL, PD],
          q: 'U zamišljenom selu poplava je pogodila pet kuća. Marta daje novac jer joj je susjeda žao, a Jakov sa susjedima organizira smještaj i popravak, znajući da sutra pomoć može trebati i njemu. Gdje prepoznaješ solidarnost?',
          koraci: ['Prisjeti se obilježja: povezanost, uzajamna odgovornost i djelovanje.', 'Usporedi postupke: Martin dar je čin pomoći potaknut suosjećanjem, a Jakov izričito računa s uzajamnošću i zajedničkim teretom.', 'Pazi na zaključak: iz opisa ne slijedi da je Martina pomoć bezvrijedna niti da ona nije solidarna.'],
          odgovor: 'U Jakovljevu postupku jasno su vidljiva sva tri obilježja. Martin dar pomaže, ali sam opis ne pokazuje vidi li ona susjede kao sudionike uzajamne odgovornosti.',
        } },
        { provjera: { q: 'Koja situacija najjasnije pokazuje solidarnost?', o: ['Učenik posudi bilješke samo onome tko mu je za to unaprijed platio.', 'Razred preraspodijeli zadatke da bolesna članica ne ostane bez potpore.', 'Učenik izjavi da mu je kolege žao, a zatim nastavi sa svojim poslom.', 'Razred glasa onako kako želi najglasniji učenik da izbjegne svađu.'], t: 1, exp: 'Razred dijeli teret i djeluje radi članice kojoj treba potpora. Ostalo je razmjena, sažaljenje bez čina ili popuštanje pritisku.' } },
      ],
    },
    {
      id: 'ekonomija',
      naslov: 'Ekonomija i dobar život',
      pokriva: [PR, OD, DF, EK, AR],
      blokovi: [
        { p: '**Ekonomija** je djelatnost proizvodnje, razmjene, raspodjele i potrošnje dobara i usluga kojima se zadovoljavaju ljudske potrebe; istim se nazivom označava i znanost koja to proučava. Riječ dolazi od grčkoga *oikonomia*, upravljanje kućanstvom (*oikos* je kućanstvo).' },
        { p: 'Filozofija ne pita samo kako proizvesti više, nego i **čemu** to služi i je li raspodjela pravedna. Glad, siromaštvo ili iscrpljujući rad utječu na to koliko netko uopće može sudjelovati u javnom životu. Zato gospodarska pitanja pripadaju raspravi o društvu primjerenom čovjeku.' },
        { p: '**Aristotel** u *Politici* razlikuje stjecanje koje služi potrebama kućanstva i zajednice od stjecanja kojemu je cilj samo gomilanje novca. Prvo ima granicu jer je za dobar život potrebna ograničena količina dobara. Drugo nema prirodnu granicu i od sredstva čini svrhu. Posebno je oštro sudio o lihvarstvu, zarađivanju na posuđenom novcu.' },
        { tablica: { naslov: 'Sredstvo i svrha', zaglavlje: ['Pitanje', 'Stjecanje za potrebe', 'Stjecanje radi gomilanja'], redci: [
          ['Cilj', 'omogućiti dobar život', 'imati sve više novca'],
          ['Granica', 'određena potrebama', 'nema unutarnje granice'],
          ['Uloga novca', 'sredstvo razmjene', 'sam postaje cilj'],
        ] } },
        { greske: ['Ekonomija nije samo novac: obuhvaća i rad, dobra, usluge i njihovu raspodjelu.', 'Aristotel ne odbacuje svaku razmjenu ni imovinu; kritizira stjecanje bez mjere.'] },
        { primjer: {
          id: 'pr-ekonomija', pokriva: [PR, OD, DF, EK, AR],
          q: 'Zamišljena pekarica Dora zarađuje dovoljno za obitelj i radnike. Razmišlja o tome da udvostruči cijenu kruha jedinoj pekarnici u mjestu, samo da bi brojka na računu bila veća. Kako bi pojmovi ekonomije i Aristotelova razlika pomogli analizi?',
          koraci: ['Prepoznaj ekonomske pojmove: proizvodnja, razmjena, cijena, potreba i raspodjela.', 'Odredi cilj stjecanja: zadovoljava li ono potrebe ili novac postaje sam sebi svrhom.', 'Poveži sa zajednicom: tko zbog odluke teže dolazi do osnovnog dobra.'],
          odgovor: 'U aristotelovskom duhu Dorin je naum primjer stjecanja bez mjere: novac prestaje biti sredstvo, a šteta pogađa zajednicu. Zarada kojom se održavaju obitelj i posao time nije osuđena.',
        } },
        { provjera: { q: 'Koja definicija najbolje određuje ekonomiju kao djelatnost?', o: ['Donošenje zakona i nadzor nad njihovim provođenjem u državi.', 'Proizvodnja, razmjena, raspodjela i potrošnja dobara i usluga.', 'Štednja novca u bankama radi što većega budućega bogatstva.', 'Uzajamna potpora članova zajednice u trenutcima velike nevolje.'], t: 1, exp: 'Ekonomija obuhvaća cijeli krug od proizvodnje do potrošnje. Ostale rečenice opisuju pravo, samo jednu gospodarsku radnju ili solidarnost.' } },
      ],
    },
    {
      id: 'platon',
      naslov: 'Platon: pravedna država',
      pokriva: [PR, OD, DF, PL, PZ, EK],
      blokovi: [
        { p: 'U dijalogu *Država* **Platon**, kroz lik Sokrata, traži što je pravednost. Predlaže da je najprije potraže u gradu (polisu), gdje je veća i lakše uočljiva, a zatim u duši pojedinca. Grad nastaje zato što **nitko nije sam sebi dovoljan**: trebamo hranu, stan, odjeću i druge ljude koji to znaju proizvesti.' },
        { p: 'Iz toga slijedi **podjela rada**: bolje je i učinkovitije da svatko obavlja posao za koji je po naravi i izobrazbi najprikladniji. U idealnom gradu Platon razlikuje tri skupine, koje se često nazivaju staležima.' },
        { tablica: { naslov: 'Država i duša u Platonovoj usporedbi', zaglavlje: ['Stalež', 'Zadaća', 'Dio duše', 'Istaknuta vrlina'], redci: [
          ['vladari filozofi', 'upravljaju za dobro cjeline', 'razumski', 'mudrost'],
          ['čuvari pomoćnici (vojnici)', 'brane grad i podupiru vladare', 'srčani (voljni)', 'hrabrost'],
          ['proizvođači (seljaci, obrtnici, trgovci)', 'osiguravaju materijalna dobra', 'požudni', 'umjerenost, koju trebaju dijeliti svi'],
        ] } },
        { p: '**Umjerenost** je suglasnost svih o tome tko treba vladati, a **pravednost** je red u kojem svaki dio radi svoj posao. Vladati trebaju filozofi jer poznaju dobro. Vladari i pomoćnici nemaju privatnog vlasništva ni zasebnih obitelji, da ne bi osobnu korist stavljali ispred zajedničkoga dobra. Platon to ne propisuje proizvođačima.' },
        { p: 'Vrednovanje je predmet rasprave. U prilog Platonu ide zahtjev da vlast traži znanje i da služi cjelini. Kritičari, među njima Karl Popper, prigovaraju da takav poredak žrtvuje slobodu pojedinca i jednakost te da je autoritaran. Drugi tumači upozoravaju da Platon želi sretan cijeli grad i da sliku grada treba čitati i kao sliku uređene duše.' },
        { primjer: {
          id: 'pr-platon', pokriva: [PR, OD, DF, PL, PZ],
          q: 'U zamišljenom gradu bogati trgovac kupi zapovjedništvo nad vojskom, iako ne zna ništa o obrani. Što bi na to prigovorio Platon?',
          koraci: ['Prepoznaj pojmove: stalež, podjela rada, sposobnost, pravednost i zajedničko dobro.', 'Primijeni određenje pravednosti: svaki dio obavlja posao za koji je prikladan.', 'Pokaži posljedicu za cjelinu: uloga se stječe bogatstvom, a grad ostaje slabije branjen.'],
          odgovor: 'Platon bi to smatrao nepravdom: netko preuzima tuđu zadaću bez sposobnosti i odgoja za nju te tako narušava sklad i sigurnost cijele političke zajednice.',
        } },
        { provjera: { q: 'Zašto prema Platonovoj Državi uopće nastaje grad?', o: ['Zato što pojedinac nije sam sebi dovoljan za zadovoljenje potreba.', 'Zato što najjači čovjek silom okupi slabije pod svojom vlašću.', 'Zato što ljudi potpišu ugovor kako bi zaštitili prirodna prava.', 'Zato što bogovi zapovijedaju ljudima da izaberu jednoga kralja.'], t: 0, exp: 'Potrebe i različite sposobnosti upućuju ljude na suradnju i podjelu rada. Teorije ugovora o pravima pripadaju kasnijem razdoblju.' } },
      ],
    },
    {
      id: 'aristotel',
      naslov: 'Aristotel: čovjek je političko biće',
      pokriva: [PR, OD, DF, AR, PZ, PD, SOL],
      blokovi: [
        { p: '**Aristotel** smatra da zajednice nastaju postupno. **Kućanstvo** (obitelj) služi svakodnevnim potrebama, **selo** okuplja više kućanstava radi širih potreba, a **polis** (grad-država) više sela u zajednicu koja je dostatna sama sebi. Polis nastaje radi života, a postoji radi **dobrog života**.' },
        { p: 'Čovjek je po naravi **zoon politikon**, političko biće. Mnoge životinje žive u skupinama, ali čovjek ima **govor i razum** (logos), kojima s drugima raspravlja o korisnom i štetnom, pravednom i nepravednom. Tko ne može živjeti u zajednici ili mu ona ne treba jer je sam sebi dovoljan, Aristotel parafrazirano kaže, nije čovjek, nego zvijer ili bog.' },
        { kljuc: ['Cjelina i dio', 'Polis je za Aristotela po naravi **prije** pojedinca, kao cjelina prije dijela. Ne misli da je nastao vremenski ranije, nego da pojedinac tek u zajednici može potpuno ostvariti svoje sposobnosti i vrline.'] },
        { p: 'Dobra zajednica nije samo savez za obranu ili trgovinu. Ona odgaja građane u vrlini, a povezuju ih pravednost i **građansko prijateljstvo**, slaganje o onome što je korisno za sve. To je blisko današnjem pojmu solidarnosti, ali nije isti pojam. Vlast je dobra kad teži **zajedničkom dobru**, a iskvarena kad služi samo vladajućima.' },
        { p: 'Aristotel kritizira Platonov prijedlog zajedništva imovine i obitelji među čuvarima: za ono što pripada svima obično se svatko brine manje, a pretjerano jedinstvo briše razlike potrebne gradu. Njegova zajednica ipak ima oštre granice: žene, robove i strane stanovnike nije smatrao ravnopravnim građanima, a ropstvo je branio. To danas opravdano kritiziramo.' },
        { tablica: { naslov: 'Platon i Aristotel', zaglavlje: ['Pitanje', 'Platon (Država)', 'Aristotel (Politika)'], redci: [
          ['Polazište zajednice', 'nitko nije sam sebi dovoljan', 'čovjek je po naravi političko biće'],
          ['Cilj', 'pravedan i skladan grad', 'dobar i vrli život građana'],
          ['Jedinstvo', 'vrlo snažno; čuvari bez privatnoga', 'zajednica mnoštva različitih ljudi'],
        ] } },
        { primjer: {
          id: 'pr-aristotel', pokriva: [PR, OD, DF, AR, PZ, PD, SOL],
          q: 'Zamišljena Sara kaže: „Zajednica mi služi samo za sigurnost i kupovinu. Kako ću živjeti, nema veze s drugima.” Kako bi odgovorio Aristotel?',
          koraci: ['Prepoznaj pojmove: pojedinac, politička zajednica, sigurnost, razmjena i dobar život.', 'Razlikuj nužne uvjete od svrhe: sigurnost i razmjena potrebni su, ali nisu cijeli cilj polisa.', 'Dodaj razlog: govor, razum i vrline razvijaju se u zajedničkom životu s drugima.'],
          odgovor: 'Aristotel bi odgovorio da Sara zamjenjuje dio za cjelinu. Politička zajednica omogućuje dobar život, a pojedinac se kao razumno i vrlo biće ostvaruje s drugima.',
        } },
        { provjera: { q: 'Kojim redom Aristotel prikazuje nastanak zajednica?', o: ['selo, polis, kućanstvo', 'polis, selo, kućanstvo', 'kućanstvo, polis, selo', 'kućanstvo, selo, polis'], t: 3, exp: 'Od svakodnevnih potreba kućanstva preko sela dolazi se do samodostatnoga polisa.' } },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-pojmovi', vrsta: 'razvrstaj', naslov: 'Prepoznaj pojam', pokriva: [PR, OD, PD, PZ, SOL, EK],
      q: 'Svaki zamišljeni opis pridruži pojmu koji ponajprije oslikava.',
      skupine: ['društvo', 'politička zajednica', 'solidarnost', 'ekonomija'],
      stavke: [
        ['U jednom kraju mladi od starijih preuzimaju pozdrave, običaje i očekivanja.', 0, 'Riječ je o spletu odnosa i običaja koje ne propisuje vlast.'],
        ['Stanovnici raspravljaju o pravilima korištenja javnoga parka i donose odluku.', 1, 'Uređuju se zajednički javni poslovi obvezujućom odlukom.'],
        ['Radnici skupljaju sredstva i mijenjaju smjene kako bi pomogli ozlijeđenom kolegi.', 2, 'Teret se uzajamno dijeli radi člana kojemu treba potpora.'],
        ['Zadruga proizvodi med, prodaje ga i raspodjeljuje prihod članovima.', 3, 'Opisani su proizvodnja, razmjena i raspodjela dobara.'],
      ],
    },
    {
      id: 'v-autori', vrsta: 'razvrstaj', naslov: 'Platon ili Aristotel?', pokriva: [PL, AR, PZ, EK],
      q: 'Svaku parafraziranu misao pridruži filozofu.',
      skupine: ['Platon', 'Aristotel'],
      stavke: [
        ['Grad je pravedan kad svaki od triju staleža obavlja svoju zadaću.', 0, 'Ustroj grada od triju staleža iznosi se u dijalogu Država.'],
        ['Zajednica izrasta od kućanstva preko sela do samodostatnoga polisa.', 1, 'Taj se slijed nalazi na početku Aristotelove Politike.'],
        ['Vladati trebaju filozofi jer poznaju što je dobro za cjelinu.', 0, 'Vladavina filozofa prepoznatljiv je Platonov prijedlog.'],
        ['Za ono što je zajedničko velikom broju ljudi svatko se obično manje brine.', 1, 'To je prigovor zajedničkom vlasništvu u Politici.'],
        ['Stjecanje radi samoga gomilanja novca nema prirodnu granicu.', 1, 'Razlikovanje dviju vrsta stjecanja iznosi Aristotel.'],
      ],
    },
    {
      id: 'v-nastanak', vrsta: 'poredaj', naslov: 'Put do polisa', pokriva: [AR, PZ, PD],
      q: 'Poredaj stupnjeve prema Aristotelovu prikazu, od pojedinih ljudi do zajednice koja omogućuje dobar život.',
      niz: ['Pojedinci koji ne mogu jedni bez drugih udružuju se.', 'Nastaje kućanstvo koje zadovoljava svakodnevne potrebe.', 'Više kućanstava tvori selo.', 'Više sela tvori samodostatan polis usmjeren dobrom životu.'],
      exp: 'Svaki širi oblik zajednice zadovoljava više potreba, a tek polis postiže samodostatnost i omogućuje dobar život.',
    },
    {
      id: 'v-definicije', vrsta: 'otvoreni', naslov: 'Tri definicije', pokriva: [DF, OD, PD, SOL, EK],
      q: 'Definiraj pojmove pojedinac, solidarnost i ekonomija, svaki jednom rečenicom s bitnim obilježjem.',
      kriteriji: ['Pojedinac je određen kao zaseban čovjek ili osoba s vlastitim mislima, interesima i odgovornošću.', 'Solidarnost je određena uzajamnom povezanošću i djelovanjem kojim se dijeli teret ili pruža potpora.', 'Ekonomija je određena proizvodnjom, razmjenom, raspodjelom i potrošnjom dobara i usluga.'],
      ogledni: 'Pojedinac je zaseban čovjek koji ima vlastite misli, interese i odgovornost. Solidarnost je uzajamna spremnost da djelovanjem dijelimo teret i podupremo one kojima je pomoć potrebna. Ekonomija je djelatnost proizvodnje, razmjene, raspodjele i potrošnje dobara i usluga radi zadovoljavanja potreba.',
    },
    {
      id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Analiza zamišljenoga teksta', pokriva: [PR, OD, PD, PZ, SOL],
      q: 'Pročitaj zamišljeni tekst: „U naselju Lug svatko je govorio da je cesta do škole tuđi problem. Kad je dijete u kolicima ostalo pred blatnim prijelazom, susjedi su se okupili, podijelili poslove i od gradskoga vijeća zatražili da uredi pristup.” Prepoznaj i odredi dva pojma iz rasprave o društvu te ih poveži s tekstom.',
      kriteriji: ['Prvi pojam (npr. solidarnost ili politička zajednica) ispravno je imenovan, određen i potkrijepljen detaljem iz teksta.', 'Drugi pojam ispravno je imenovan, određen i potkrijepljen drugim detaljem ili objašnjenom vezom.'],
      ogledni: 'Prvi je pojam solidarnost, uzajamna odgovornost koja se očituje djelovanjem: susjedi dijele poslove da pristup postane moguć i onome kome je najteži. Drugi je politička zajednica, zajednica koja pravilima i odlukama uređuje javne poslove: susjedi se obraćaju gradskom vijeću jer cesta nije samo privatna stvar.',
    },
    {
      id: 'v-usporedba', vrsta: 'otvoreni', naslov: 'Koliko jedinstva treba zajednici?', pokriva: [PL, AR, PZ, DF],
      q: 'Usporedi Platonov prijedlog za čuvare s Aristotelovim prigovorom. Zatim kratko iznesi i obrazloži svoj sud.',
      kriteriji: ['Točno iznosi da Platon čuvarima uskraćuje privatno vlasništvo i zasebne obitelji radi jedinstva i zajedničkoga dobra.', 'Točno iznosi Aristotelov prigovor o slabijoj brizi za zajedničko ili o pretjeranom jedinstvu.', 'Daje vlastiti sud s razlogom koji se odnosi na raspravu.'],
      ogledni: 'Platon želi da čuvari nemaju privatnoga vlasništva ni zasebnih obitelji kako osobni interes ne bi razdirao grad. Aristotel odgovara da se o zajedničkom ljudi brinu slabije i da grad treba ostati mnoštvo različitih ljudi. Smatram da zajedništvo treba graditi na zajedničkim pravilima, a ne ukidanjem osobnoga života, jer i onaj tko služi zajednici mora imati prostor za vlastite odnose.',
    },
    {
      id: 'v-ekonomija', vrsta: 'otvoreni', naslov: 'Kada novac postaje svrha', pokriva: [EK, AR, DF],
      q: 'Definiraj ekonomiju i na vlastitom zamišljenom primjeru pokaži Aristotelovu razliku između stjecanja za potrebe i gomilanja.',
      kriteriji: ['Definicija ekonomije obuhvaća proizvodnju, razmjenu ili raspodjelu dobara i usluga radi potreba.', 'Primjer jasno razlikuje stjecanje s mjerom od stjecanja kojemu je novac sam sebi cilj.'],
      ogledni: 'Ekonomija obuhvaća proizvodnju, razmjenu, raspodjelu i potrošnju dobara i usluga. Zamišljeni stolar koji prodaje stolce da prehrani obitelj i održi radionicu stječe za potrebe. Ako počne varati na kvaliteti samo da mu se novac neprestano gomila, sredstvo je postalo svrha.',
    },
    {
      id: 'v-pravednost', vrsta: 'poredaj', naslov: 'Od potrebe do pravednosti', pokriva: [PL, EK, PR],
      q: 'Poredaj korake Platonove argumentacije u dijalogu Država.',
      niz: ['Nitko nije sam sebi dovoljan za sve svoje potrebe.', 'Ljudi se udružuju u grad i dijele poslove prema sposobnostima.', 'U idealnom gradu razlikuju se proizvođači, pomoćnici i vladari.', 'Pravednost se prepoznaje u tome da svaki dio obavlja svoju zadaću.'],
      exp: 'Argument kreće od potreba, preko podjele rada i ustroja grada, do određenja pravednosti, koje se zatim primjenjuje na dušu.',
    },
  ],

  kviz: [
    { q: 'Koji je od ovih pojmova ponajprije gospodarski?', o: ['raspodjela dobara', 'građansko prijateljstvo', 'hrabrost čuvara', 'mudrost vladara'], t: 0, pokriva: [PR, EK], exp: 'Raspodjela dobara uz proizvodnju, razmjenu i potrošnju čini ekonomiju.' },
    { q: 'Koje je obilježje bitno za određenje političke zajednice?', o: ['Jednako imovinsko stanje svih njezinih pripadnika.', 'Uređivanje javnih poslova pravilima i odlukama.', 'Zajedničko podrijetlo i vjera svih njezinih članova.', 'Osobna bliskost među svim ljudima koji joj pripadaju.'], t: 1, pokriva: [OD, PZ], exp: 'Jednaka imovina, podrijetlo ili bliskost nisu nužni. Bitni su zajednički javni poslovi i način odlučivanja o njima.' },
    { q: 'Koja je definicija solidarnosti najpotpunija?', o: ['Osjećaj žalosti koji nas obuzme kad čujemo za tuđu nesreću.', 'Dar kojim imućniji pokazuje svoju plemenitost siromašnijemu.', 'Uzajamna odgovornost koja se očituje u potpori i dijeljenju tereta.', 'Vjernost vlastitoj skupini bez obzira na to kako postupa prema drugima.'], t: 2, pokriva: [DF, SOL], exp: 'Definicija sadrži uzajamnost i djelovanje. Žalost, jednostrani dar i slijepa vjernost to ne obuhvaćaju.' },
    { q: 'Koja tvrdnja najbolje opisuje odnos pojedinca i društva kako je izložen u poglavlju?', o: ['Društvo u potpunosti određuje što će pojedinac misliti i činiti.', 'Pojedinac nastaje neovisno o drugima i društvo mu samo smeta.', 'Pojedinac i društvo dva su naziva za istu stvarnost.', 'Društvo oblikuje pojedinca, a on ga može preispitivati i mijenjati.'], t: 3, pokriva: [PD, PR], exp: 'Utjecaj ide u oba smjera: od drugih učimo, ali ostajemo sposobni prosuđivati i djelovati.' },
    { q: 'Čemu u Platonovoj usporedbi odgovara stalež pomoćnika, to jest vojnika?', o: ['razumskom dijelu duše i mudrosti', 'srčanom dijelu duše i hrabrosti', 'požudnom dijelu duše i stjecanju', 'tijelu i njegovim pet osjetila'], t: 1, pokriva: [PL, PR], exp: 'Pomoćnici brane grad i u usporedbi odgovaraju voljnom ili srčanom dijelu, čija je vrlina hrabrost.' },
    { q: 'Za koga Platon u Državi predviđa život bez privatnoga vlasništva?', o: ['za sve stanovnike grada bez iznimke', 'samo za seljake, obrtnike i trgovce', 'za vladare i njihove pomoćnike', 'samo za strance koji žive u gradu'], t: 2, pokriva: [PL, EK], exp: 'Ograničenje se odnosi na čuvare, da osobna korist ne bi nadjačala brigu za cjelinu. Na proizvođače se ne odnosi.' },
    { q: 'Zašto je prema Aristotelu govor važan za političku narav čovjeka?', o: ['Njime se raspravlja o pravednom i nepravednom.', 'Njime se jedino mogu izdavati naredbe podređenima.', 'Njime čovjek izražava samo ugodu i bol.', 'Njime pojedinac postaje neovisan o zajednici.'], t: 0, pokriva: [AR, PD], exp: 'Glas za ugodu i bol imaju i životinje, a govor i razum omogućuju zajedničko prosuđivanje o dobru i pravdi.' },
    { q: 'Što znači da polis „postoji radi dobrog života”?', o: ['Da mu je jedina zadaća obraniti građane od vanjskih napada.', 'Da svakom građaninu mora osigurati što više ugode i bogatstva.', 'Da treba ukinuti kućanstva i sela jer su postala nepotrebna.', 'Da mu svrha nadilazi preživljavanje i uključuje vrlo življenje.'], t: 3, pokriva: [AR, PZ], exp: 'Obrana i gospodarstvo nužni su uvjeti, no svrha je zajednice omogućiti život u vrlini.' },
    { q: 'U zamišljenom gradu vijeće pomaže samo svojim rođacima, a svi ih vijećnici složno podupiru. Što se ispravno može zaključiti?', o: ['Sloga vijećnika sama dokazuje da je njihova odluka pravedna.', 'Povezanost unutar skupine ne jamči pravednost prema drugima.', 'Svaka je pomoć rođacima ujedno služenje zajedničkom dobru.', 'Politička zajednica nastaje tek kad nestanu svi sporovi.'], t: 1, pokriva: [SOL, PZ], exp: 'Skupina može biti složna i nepravedna. Aristotel bi vlast koja služi samo vladajućima smatrao iskvarenom.' },
    { q: 'Koji je prigovor Platonovoj državi onaj koji se oslanja na vrijednost slobode?', o: ['Da previše vjeruje u suradnju ljudi različitih sposobnosti.', 'Da uopće ne govori o obrazovanju onih koji trebaju vladati.', 'Da životne uloge pojedinca podređuje redu cjeline.', 'Da nijednoj skupini ne daje posebnu zadaću ni odgovornost.'], t: 2, pokriva: [PL, PD], exp: 'Kritičari smatraju da pojedinac premalo odlučuje o vlastitom životu. Ostale tvrdnje netočno prikazuju Državu.' },
    { q: 'Kako glasi Aristotelov prigovor zajedništvu imovine?', o: ['O zajedničkome se ljudi obično slabije brinu.', 'Zajedništvo je dobro samo u vrlo velikim gradovima.', 'Imovina mora u cijelosti pripadati vladaru grada.', 'Svako je posjedovanje dobara protivno vrlini.'], t: 0, pokriva: [AR, EK], exp: 'Aristotel smatra da vlastita odgovornost potiče brigu, dok se dobra mogu dijeliti u korištenju među prijateljima.' },
    { q: 'Koja rečenica ima oblik definicije, a ne primjera ili vrijednosnoga suda?', o: ['Sabor i gradska vijeća dobri su primjeri javnoga odlučivanja.', 'Ekonomija je danas važnija od svih drugih područja života.', 'Solidarnost je, primjerice, kad susjedu odneseš lijekove.', 'Država je politička organizacija s vlašću nad područjem.'], t: 3, pokriva: [DF, OD], exp: 'Rečenica imenuje rod (politička organizacija) i razlikovno obilježje. Ostale daju primjer ili sud.' },
  ],

  sazetak: [
    ['Pojedinac i društvo', 'Pojedinac je zasebna osoba, a društvo splet odnosa i običaja; utjecaj među njima ide u oba smjera.'],
    ['Politička zajednica', 'Ljudi koji pravilima, ustanovama i odlukama uređuju javne poslove.'],
    ['Solidarnost', 'Uzajamna odgovornost koja se očituje u potpori; sama ne jamči pravednost.'],
    ['Ekonomija', 'Proizvodnja, razmjena, raspodjela i potrošnja dobara i usluga te znanost o tome.'],
    ['Platon', 'Grad nastaje jer nitko nije samodostatan; pravednost je kad svaki dio radi svoj posao, a vladaju filozofi.'],
    ['Aristotel', 'Čovjek je političko biće; polis nastaje radi života, a postoji radi dobrog života.'],
  ],

  kartice: [
    ['pojedinac', 'Jedan čovjek kao zasebna osoba s vlastitim mislima, interesima i odgovornošću.'],
    ['društvo', 'Splet trajnih odnosa, uloga, običaja i ustanova među ljudima.'],
    ['politička zajednica', 'Zajednica koja pravilima i odlukama uređuje zajedničke javne poslove.'],
    ['država', 'Organizirana politička vlast nad određenim područjem i stanovništvom.'],
    ['individualizam', 'Naglasak na vrijednosti, pravima i slobodi pojedinca.'],
    ['kolektivizam', 'Naglasak na prednosti skupine i njezinih ciljeva.'],
    ['solidarnost', 'Uzajamna povezanost i potpora kojom se dijeli teret.'],
    ['zajedničko dobro', 'Dobro zajednice kao cjeline i njezinih članova, a ne samo pojedine skupine.'],
    ['ekonomija', 'Proizvodnja, razmjena, raspodjela i potrošnja dobara i usluga.'],
    ['polis', 'Starogrčki grad-država, politička zajednica građana.'],
    ['podjela rada', 'Raspodjela poslova prema sposobnostima i izobrazbi.'],
    ['pravednost (Platon)', 'Red u kojem svaki dio duše ili države obavlja svoju zadaću.'],
    ['zoon politikon', 'Aristotelov izraz za čovjeka kao političko biće.'],
    ['građansko prijateljstvo', 'Sloga građana o onome što je korisno i dobro za zajednicu.'],
  ],

  ciljevi: [
    ['Prepoznajem pojmove rasprave o društvu primjerenom čovjeku u tekstu i situaciji.', [PR, PD, PZ]],
    ['Određujem pojmove po bitnim obilježjima i razlikujem ih od srodnih.', [OD, SOL, EK]],
    ['Definiram temeljne društvene i političke pojmove jasnom rečenicom.', [DF, PD, PZ, SOL, EK]],
    ['Objašnjavam Platonovo shvaćanje pravedne države i iznosim prigovor.', [PL]],
    ['Objašnjavam Aristotelovo shvaćanje čovjeka i zajednice te ga uspoređujem s Platonovim.', [AR, PL]],
  ],
}

export default poglavlje
