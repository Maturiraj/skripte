// F10 · Od problema do usporedbe autora. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri, zadatci i zamišljeni likovi su autorski.
const R = '2.3.1'
const U = '2/usporedba-autora-o-istom-spoznajnom-problemu'

const poglavlje = {
  broj: 10,
  oznaka: 'F10',
  naslov: 'Od problema do usporedbe autora',
  uvod: 'Poznavati Platona, Descartesa ili Humea jedno je, a pokazati u čemu se i zašto razlikuju drugo je. U ovom poglavlju učiš raščlaniti spoznajni problem i teoriju na dijelove te usporediti odgovore autora prema istim mjerilima. Gradivo o spoznaji iz prethodnih poglavlja ovdje dobiva alat s kojim ga možeš slagati u cjelinu.',
  trajanje: '75 min',

  dijagnostika: [
    { q: 'Što znači raščlaniti neku filozofsku teoriju?', o: ['Prepričati redom sve što je autor o njoj napisao.', 'Izdvojiti njezine dijelove i pokazati kako su povezani.', 'Odmah reći slažeš li se s njom i zašto ti je bliska.', 'Navesti kada je autor živio i tko je na njega utjecao.'], t: 1, exp: 'Raščlamba rastavlja teoriju na pitanje, tezu, pojmove, razloge i pretpostavke te pokazuje što iz čega slijedi.', lekcija: 'rasclamba' },
    { q: 'Koje je pitanje spoznajni problem?', o: ['Odakle potječe ono što znamo o svijetu?', 'Koje su dužnosti građana prema državi?', 'Po čemu je neko umjetničko djelo lijepo?', 'Je li sve što postoji samo tvarne naravi?'], t: 0, exp: 'Spoznajni problem tiče se spoznaje: njezina izvora, sigurnosti, granica ili uloge onoga tko spoznaje.', lekcija: 'rasclamba' },
    { q: 'Kada je usporedba dvaju autora smislena?', o: ['kada su obojica živjela u istom stoljeću i istoj zemlji', 'kada se u svemu slažu pa im se stavovi mogu spojiti', 'kada jedan govori o spoznaji, a drugi o pravednosti', 'kada odgovaraju na isto pitanje i mjeriš ih jednako'], t: 3, exp: 'Potrebni su zajedničko pitanje i ista mjerila. Vrijeme i mjesto života to ne mogu zamijeniti.', lekcija: 'mjerila' },
    { q: 'Tko od navedenih autora odbacuje postojanje urođenih ideja?', o: ['Platon', 'Descartes', 'Locke', 'Leibniz'], t: 2, exp: 'Locke tvrdi da um na početku nema ideja i da sva njihova građa dolazi iz iskustva: osjeta i refleksije.', lekcija: 'izvor' },
    { q: 'Što je, prema Humeu, izvor naše ideje nužne veze uzroka i učinka?', o: ['urođeno načelo koje razum vidi jasno i razgovijetno', 'navika nastala opetovanim opažanjem istoga slijeda', 'kategorija razuma koja prethodi svakom iskustvu', 'sjećanje duše na ono što je gledala prije rođenja'], t: 1, exp: 'Hume smatra da nužnu vezu ne opažamo. Nakon mnogih istih slijedova um po navici od jednoga očekuje drugo.', lekcija: 'uzrok' },
  ],

  lekcije: [
    {
      id: 'rasclamba',
      naslov: 'Kako raščlaniti problem i teoriju',
      pokriva: [R, U],
      blokovi: [
        { p: '**Spoznajni problem** nastaje kada nešto što se o znanju činilo samorazumljivim više nije. Vidiš da je veslo u vodi slomljeno, a znaš da nije. Smiješ li onda vjerovati osjetilima? Iz takva slučaja izrasta opće pitanje: koliko je osjetilna spoznaja pouzdana?' },
        { p: '**Raščlaniti** znači rastaviti cjelinu na dijelove i pokazati kako se ti dijelovi drže zajedno. Prepričavanje niže ono što je netko rekao, a raščlamba pita čemu koja rečenica služi: je li to teza, razlog za nju, objašnjenje pojma ili primjer.' },
        { tablica: { naslov: 'Šest pitanja za raščlambu jedne teorije', zaglavlje: ['Dio', 'Što pitaš', 'Primjer: Locke'], redci: [
          ['problem', 'Na koje pitanje teorija odgovara?', 'Odakle umu građa za spoznaju?'],
          ['teza', 'Koji je glavni odgovor?', 'Sve ideje potječu iz iskustva.'],
          ['pojmovi', 'Koje pojmove moram razumjeti?', 'ideja, osjet, refleksija'],
          ['razlozi', 'Čime se teza podupire?', 'Ideje koje imamo mogu se objasniti bez pretpostavke da su urođene.'],
          ['pretpostavke', 'Što se uzima kao dano?', 'Ono čega um nikada nije bio svjestan ne može se smatrati da je u njemu.'],
          ['posljedice', 'Što slijedi ako je teza točna?', 'Granice iskustva određuju i granice naših ideja.'],
        ] } },
        { p: 'Redoslijed nije slučajan. Dok ne znaš **problem**, ne možeš procijeniti odgovara li teza na njega. Dok ne razjasniš **pojmove**, lako ćeš u razlozima pročitati nešto čega nema. **Pretpostavke** autor često ne izriče, pa ih otkrivaš pitanjem: što mora biti istina da bi ovaj razlog uopće vodio do ove teze?' },
        { kljuc: ['Teza nije tema', '„Spoznaja” je tema. „Kakvu ulogu osjetila imaju u spoznaji?” je problem. „Osjetila sama ne daju sigurno znanje” je teza: tvrdnja s kojom se netko može složiti ili je osporiti.'] },
        { primjer: {
          id: 'pr-rasclamba', pokriva: [R],
          q: 'Zamišljena učenica Dora kaže: „Osjetilima se ne može vjerovati. Štap u čaši vode izgleda mi slomljen, a kad ga izvadim, cijeli je. Tko me jednom prevari, može me prevariti uvijek.” Raščlani njezin stav.',
          koraci: ['Problem: možemo li se u spoznaji osloniti na osjetila?', 'Teza: osjetilima se ne može vjerovati. Razlog: barem su nas jednom prevarila (slučaj sa štapom).', 'Skrivena pretpostavka: izvor koji je jednom pogriješio nije pouzdan ni u jednom drugom slučaju.', 'Provjera pretpostavke: pogrešku sa štapom otkrivamo opet gledanjem i opipom, pa jedan krivi dojam ne pokazuje da su svi krivi.'],
          odgovor: 'Dorin stav ima tezu i primjer kao razlog, ali počiva na prejakoj pretpostavci. Primjer opravdava oprez prema osjetilima, a ne njihovo potpuno odbacivanje.',
        } },
        { provjera: { q: '„Brojevi se ne mogu vidjeti ni dotaknuti, a ipak o njima sigurno znamo. Dakle, neko znanje ne dolazi iz osjetila.” Koja je rečenica ovdje zaključak?', o: ['Brojeve ne možemo ni vidjeti ni dotaknuti.', 'O brojevima imamo sigurno i pouzdano znanje.', 'Neko znanje ne dolazi iz naših osjetila.', 'Sve znanje o brojevima dolazi od drugih ljudi.'], t: 2, exp: 'Riječ „dakle” uvodi ono što se iz prethodnih tvrdnji izvodi. Prve dvije tvrdnje služe kao razlozi.' } },
      ],
    },
    {
      id: 'mjerila',
      naslov: 'Mjerila usporedbe',
      pokriva: [U, R],
      blokovi: [
        { p: '**Usporediti** autore znači pokazati u čemu se njihovi odgovori na isto pitanje podudaraju, u čemu se razilaze i zašto. Dva sažetka jedan ispod drugoga još nisu usporedba: čitatelju tada prepuštaš da sam pronađe veze.' },
        { p: 'Usporedbi treba **zajednički problem** i nekoliko **mjerila**. Mjerilo je potpitanje koje jednako postavljaš svakom autoru. Ako jednoga pitaš o izvoru spoznaje, a drugoga o njezinim granicama, ne možeš znati slažu li se.' },
        { tablica: { naslov: 'Mjerila koja pomažu kod spoznajnih problema', zaglavlje: ['Mjerilo', 'Potpitanje'], redci: [
          ['izvor', 'Iz čega spoznaja nastaje: osjetila, razum ili oboje?'],
          ['sigurnost', 'Može li se nešto znati nužno i bez mogućnosti pogreške?'],
          ['granice', 'Do čega spoznaja dopire, a do čega ne?'],
          ['uloga subjekta', 'Prima li subjekt gotov objekt ili ga i sam oblikuje?'],
          ['metoda', 'Kojim se postupkom dolazi do pouzdanog znanja?'],
        ] } },
        { p: 'Ne trebaš uvijek sva mjerila. Izaberi dva ili tri koja se doista tiču postavljenog pitanja. Zatim za svako mjerilo odgovori za oba autora i odmah imenuj odnos: **slaganje**, **razlika** ili **djelomično slaganje**.' },
        { kljuc: ['Po mjerilima, a ne po autorima', 'Umjesto „najprije sve o prvom, zatim sve o drugom” piši: „Što se tiče izvora, prvi tvrdi …, dok drugi …”. Tako je svaka rečenica dio usporedbe.'] },
        { p: 'Na kraju potraži **izvor neslaganja**. To je polazna pretpostavka ili drukčije shvaćen pojam zbog kojega se odgovori razilaze. Dva autora mogu obojica cijeniti matematiku kao sigurno znanje, a različito objašnjavati odakle ta sigurnost dolazi.' },
        { savjet: ['Jedna rečenica za provjeru', 'Pokušaj dovršiti: „Oba autora pitaju …, slažu se da …, a razilaze se u … zato što …”. Ako koje mjesto ostaje prazno, tu još nemaš usporedbu.'] },
        { primjer: {
          id: 'pr-mjerila', pokriva: [U],
          q: 'Netko je napisao: „Platon govori o idejama. Aristotel je bio njegov učenik i proučavao je prirodu.” Pretvori to u usporedbu o izvoru spoznaje općega.',
          koraci: ['Postavi zajedničko pitanje: kako dolazimo do spoznaje onoga što je zajedničko mnogim pojedinačnim stvarima?', 'Odgovori za obojicu prema istom mjerilu: Platon drži da osjeti potiču dušu da se prisjeti ideja, a Aristotel da se opće zahvaća polazeći od opažanja, pamćenja i iskustva.', 'Imenuj odnos i njegov izvor: obojica smatraju da znanje nadilazi pojedini osjet, a razilaze se u tome postoji li ono opće odvojeno od pojedinačnih stvari.'],
          odgovor: 'Platon i Aristotel slažu se da znanje zahvaća opće. Za Platona su osjeti povod prisjećanju na ideje koje postoje neovisno o stvarima, a za Aristotela polazište puta na kojem um zahvaća oblik prisutan u samim stvarima.',
        } },
        { provjera: { q: 'Koja rečenica doista uspoređuje dva autora?', o: ['Descartes je sumnjao, a Locke je napisao ogled o ljudskom razumu i mnogo čitao.', 'Descartes i Locke važni su novovjekovni filozofi o kojima se i danas raspravlja.', 'Descartes je zastupao racionalizam. Locke je rođen u Engleskoj 1632. godine.', 'O izvoru ideja Descartes dopušta urođene, dok ih Locke posve odbacuje.'], t: 3, exp: 'Samo ta rečenica primjenjuje isto mjerilo (izvor ideja) na obojicu i imenuje razliku.' } },
      ],
    },
    {
      id: 'izvor',
      naslov: 'Izvor spoznaje: od Platona do Leibniza',
      pokriva: [U, R],
      blokovi: [
        { p: 'Ovdje autore ne učiš iznova, nego ih slažeš oko jednoga pitanja: **odakle potječe znanje?** Pojedine teorije potanje upoznaješ u poglavlju o osjetilima i razumu.' },
        { p: '**Platon** u dijalogu *Menon* prikazuje Sokrata koji pitanjima vodi neobrazovanog roba do rješenja geometrijskog zadatka. Iz toga se izvodi da je učenje **prisjećanje**: duša znanje već nosi, a pitanja i osjeti mogu ga probuditi. **Aristotel** odbacuje gotovo urođeno znanje. Imamo sposobnost opažanja, iz opažaja nastaje pamćenje, iz mnogih sjećanja iskustvo, a iz njega um zahvaća opća počela. Kako točno teče taj posljednji korak, tumači se različito.' },
        { p: '**Descartes** traži temelj koji sumnja ne može srušiti. Nalazi ga u uvidu da postoji dok misli, a pouzdanim smatra ono što razum shvaća jasno i razgovijetno. Neke ideje, poput ideje Boga, smatra urođenima. **Locke** um prije iskustva uspoređuje s neispisanim papirom: ideje dolaze iz **osjeta** (vanjskog iskustva) i **refleksije** (opažanja vlastitih radnji uma).' },
        { p: '**Leibniz** odgovara Lockeu. Osjetila daju primjere, ali iz ma koliko primjera ne slijedi da nešto **mora** biti tako. Zato nužne istine, primjerice matematičke, imaju temelj u samom umu. Um uspoređuje s komadom mramora čije žile već naznačuju kip: urođeno je prisutno kao sklonost koju iskustvo pomaže otkriti.' },
        { tablica: { naslov: 'Pet odgovora prema istim mjerilima (sažetak parafrazom)', zaglavlje: ['Autor', 'Uloga osjetila', 'Ima li nečeg prije iskustva?'], redci: [
          ['Platon', 'potiču prisjećanje', 'da, duša je upoznala ideje'],
          ['Aristotel', 'polazište svake spoznaje', 'sposobnosti, ali ne gotovo znanje'],
          ['Descartes', 'mogu prevariti; sigurnost daje razum', 'da, urođene ideje'],
          ['Locke', 's refleksijom daju sve ideje', 'sposobnosti, ali ne ideje ni načela'],
          ['Leibniz', 'daju povod i pojedinačne primjere', 'da, sklonosti uma prema nužnim istinama'],
        ] } },
        { kljuc: ['Pazi na grube etikete', 'Racionalist ne mora odbacivati iskustvo, a empirist ne niječe razum. Locke, primjerice, najsigurnijim smatra intuitivno i demonstrativno znanje, do kojega se dolazi radom uma s idejama. Spor je ponajprije o tome odakle ideje i na čemu počiva opravdanje.'] },
        { primjer: {
          id: 'pr-leibniz', pokriva: [R, U],
          q: 'Raščlani Leibnizov prigovor empirizmu i usporedi ga s Lockeovim stajalištem. Polazi od tvrdnje da je zbroj 2 i 3 nužno 5.',
          koraci: ['Problem: odakle nam znanje da nešto mora biti tako, a ne samo da je dosad tako bilo?', 'Leibnizov razlog: iskustvo pokazuje pojedinačne slučajeve, a iz njih nužnost ne slijedi.', 'Zaključak: temelj nužnih istina jest u umu, iako nas na njih mogu potaknuti prsti ili kamenčići.', 'Usporedba: Locke bi ideje brojeva izveo iz iskustva, a nužnost objasnio time što um neposredno ili dokazom uviđa odnose među tim idejama.'],
          odgovor: 'Obojica priznaju da je tvrdnja sigurna i da iskustvo ima ulogu. Razilaze se oko toga može li um koji sve ideje dobiva iz iskustva objasniti nužnost: Locke misli da može, odnosima među idejama, a Leibniz da um mora nešto unijeti sam.',
        } },
        { provjera: { q: 'U čemu se Aristotel i Locke slažu?', o: ['Spoznaja kreće od opažanja, a gotovo znanje nije urođeno.', 'Opće ideje postoje odvojeno od pojedinačnih stvari koje vidimo.', 'Učenje je prisjećanje duše na ono što je već prije spoznala.', 'Osjetila uvijek varaju, pa sigurnost daje samo čisti razum.'], t: 0, exp: 'To je djelomično slaganje: obojica polaze od iskustva, ali se njihovi opisi onoga što um s njime čini bitno razlikuju.' } },
      ],
    },
    {
      id: 'uzrok',
      naslov: 'Ogledni slučaj: Hume i Kant o uzročnosti',
      pokriva: [R, U],
      blokovi: [
        { p: 'Problem: kamen pogodi prozor i staklo pukne. Opažamo udarac, zatim pucanje. **Po čemu znamo da je udarac morao izazvati pucanje**, a ne da je ono samo slijedilo za njim?' },
        { p: '**Hume** polazi od toga da svaka ideja sa sadržajem mora potjecati iz nekog **dojma**. Tražeći dojam nužne veze među vanjskim događajima, nalazimo samo slijed i blizinu. Kad isti slijed opazimo mnogo puta, nastaje **navika** očekivanja. Ideja nužnosti potječe iz tog unutarnjeg osjećaja da nas um vodi od uzroka k učinku.' },
        { p: '**Kant** priznaje Humeu da se nužnost ne može pročitati iz opažaja. No ne zaključuje da joj je temelj navika. Uzročnost je **pojam razuma a priori** (kategorija): tek pomoću nje možemo razlikovati objektivni slijed događaja od pukog slijeda vlastitih dojmova. Zato vrijedi nužno za sve moguće iskustvo, ali ne i za stvari o sebi, neovisne o uvjetima naše spoznaje.' },
        { tablica: { naslov: 'Usporedba po mjerilima', zaglavlje: ['Mjerilo', 'Hume', 'Kant', 'Odnos'], redci: [
          ['nužnost u opažaju', 'ne opažamo je', 'ne opažamo je', 'slaganje'],
          ['izvor pojma uzroka', 'navika nakon ponovljenog iskustva', 'sam razum, prije iskustva', 'razlika'],
          ['status načela', 'ne može se dokazati razumom', 'nužno vrijedi za predmete iskustva', 'razlika'],
          ['uporaba izvan iskustva', 'ne daje znanje', 'ne daje znanje', 'slaganje'],
        ] } },
        { p: 'Izvor neslaganja leži u shvaćanju **iskustva**. Za Humea se ono sastoji od dojmova među kojima um tek naknadno stvara veze. Za Kanta uređeno iskustvo predmeta već pretpostavlja pojmove kojima razum povezuje ono što je dano osjetilima.' },
        { greske: ['„Hume tvrdi da uzroci ne postoje.” Točnije: pita što o uzročnoj vezi možemo opravdano znati. Kako shvaća samu vezu u stvarima, tumači se različito.', '„Kant je samo spojio empirizam i racionalizam.” To ne kaže što je čiji doprinos ni koje su granice takve spoznaje.', '„Kant dokazuje da svaki pojedini uzrok možemo znati bez iskustva.” A priori je opće načelo, a koji je uzrok čega otkrivamo iskustvom.'] },
        { primjer: {
          id: 'pr-zvono', pokriva: [U, R],
          q: 'Zamišljeni Vito svako jutro čuje pijetla, a potom vidi izlazak sunca. Kako bi Hume i Kant pristupili njegovoj tvrdnji da pijetao izaziva svitanje?',
          koraci: ['Zajednički problem: kada iz slijeda smijemo zaključiti na uzrok?', 'Hume: Vitovo očekivanje nastalo je navikom. Daljnje iskustvo, primjerice jutro bez pijetla u kojem ipak svane, može ga ispraviti.', 'Kant: svitanje mora imati neki uzrok, no opće načelo ne kaže da je to pijetao. To treba ispitati iskustvom.'],
          odgovor: 'Obojica bi tražila iskustvenu provjeru konkretne veze. Razlika je u općem načelu: Kant ga smatra nužnim uvjetom iskustva, a Hume naše oslanjanje na uzročnost objašnjava navikom.',
        } },
        { provjera: { q: 'Što je Humeu i Kantu zajedničko u pitanju uzročnosti?', o: ['Nužnu vezu izravno vidimo svaki put kada se dva događaja slijede.', 'Pojam uzroka nastaje samo navikom i nema nikakvu drugu osnovu.', 'Nužnost uzročne veze ne možemo jednostavno iščitati iz opažaja.', 'Uzročnost pouzdano vrijedi i za ono što nadilazi svako iskustvo.'], t: 2, exp: 'Od te zajedničke točke putovi se razilaze: Hume objašnjava nužnost navikom, a Kant pojmom razuma.' } },
      ],
    },
    {
      id: 'sinteza',
      naslov: 'Od usporedbe do zaključka',
      pokriva: [U, R],
      blokovi: [
        { p: 'Dobra usporedba završava **zaključkom** koji sažima odnos među teorijama. Nije dovoljno napisati „imaju sličnosti i razlike”. Reci koja je razlika najvažnija i što o njoj ovisi.' },
        { p: 'Razlikuj tri koraka: **izlaganje** (što autor tvrdi), **usporedbu** (kako se to odnosi prema drugom autoru) i **vrednovanje** (koliko je koji odgovor uvjerljiv i zašto). Vrednovanje bez točnog izlaganja ocjenjuje teoriju koju nitko nije zastupao. Kako se ono razvija u esej, učiš u poglavljima cjeline E.' },
        { tablica: { naslov: 'Rečenične veze za usporedbu', zaglavlje: ['Odnos', 'Kako ga možeš izreći'], redci: [
          ['slaganje', '„Obojica polaze od toga da …”'],
          ['djelomično slaganje', '„I jedan i drugi prihvaćaju …, ali iz toga ne izvode isto.”'],
          ['razlika', '„Dok prvi tvrdi …, drugi smatra …”'],
          ['izvor neslaganja', '„Razlika proizlazi iz toga što … shvaćaju kao …”'],
        ] } },
        { savjet: ['Najprije najjača inačica', 'Teoriju prikaži tako da bi je njezin zastupnik prepoznao kao svoju. Prigovor upućen iskrivljenoj, slabijoj inačici ne pogađa pravu teoriju.'] },
        { primjer: {
          id: 'pr-zakljucak', pokriva: [U],
          q: 'Poboljšaj zaključak: „Descartes i skeptici imaju nešto slično, ali su i različiti.”',
          koraci: ['Imenuj sličnost: i skeptici i Descartes ozbiljno uzimaju razloge za sumnju.', 'Imenuj razliku: skeptici se suzdržavaju od suda, a Descartesu je sumnja put do sigurnog temelja.', 'Poveži u zaključak koji kaže što o razlici ovisi.'],
          odgovor: 'Iako i skeptici i Descartes polaze od razloga za sumnju, razilaze se u njezinu ishodu: skeptika ona vodi suzdržavanju od suda, a Descartesa uvidu u vlastito postojanje na kojem želi graditi znanje.',
        } },
        { provjera: { q: 'Koja je rečenica vrednovanje, a ne samo izlaganje ili usporedba?', o: ['Locke smatra da ideje potječu iz osjeta i iz refleksije.', 'Za razliku od Lockea, Leibniz dopušta urođene sklonosti uma.', 'Obojica priznaju da osjetila imaju neku ulogu u spoznaji.', 'Leibnizov je prigovor jak jer primjeri ne jamče nužnost.'], t: 3, exp: 'Vrednovanje prosuđuje snagu stajališta i navodi razlog. Ostale rečenice izlažu ili uspoređuju.' } },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-dijelovi', vrsta: 'razvrstaj', naslov: 'Problem, teza ili razlog?', pokriva: [R],
      q: 'Svi iskazi pripadaju jednoj raspravi o pouzdanosti pamćenja. Odredi ulogu svakoga.',
      skupine: ['problem', 'teza', 'razlog'],
      stavke: [
        ['Možemo li se u spoznaji prošlosti osloniti na pamćenje?', 0, 'To je pitanje na koje rasprava traži odgovor.'],
        ['Pamćenje je korisno, ali samo po sebi nije dovoljno jamstvo.', 1, 'To je glavni odgovor koji se brani.'],
        ['Ljudi se katkad živo sjećaju onoga što se nije dogodilo.', 2, 'Navodi se u prilog opreza prema pamćenju.'],
        ['Kada je sjećanje opravdan razlog za vjerovanje?', 0, 'Pitanje sužava ono što treba riješiti.'],
        ['Zapisi i svjedoci često isprave ono čega se sjećamo.', 2, 'Činjenica kojom se podupire stajalište.'],
        ['Sjećanje treba prihvatiti dok nemamo razloga sumnjati u nj.', 1, 'Tvrdnja s kojom se netko može složiti ili je osporiti.'],
      ],
    },
    {
      id: 'v-koraci', vrsta: 'poredaj', naslov: 'Put do usporedbe', pokriva: [U, R],
      q: 'Poredaj korake od postavljanja pitanja do zaključne prosudbe.',
      niz: ['Odredi spoznajni problem na koji odgovaraju oba autora.', 'Raščlani odgovor svakoga autora na tezu, pojmove i razloge.', 'Izaberi mjerila koja ćeš jednako primijeniti na oba odgovora.', 'Po svakom mjerilu utvrdi slaganja i razlike.', 'Objasni iz koje pretpostavke proizlazi glavno neslaganje.', 'Prosudi koji je odgovor uvjerljiviji i obrazloži zašto.'],
      exp: 'Problem određuje što uopće uspoređuješ. Raščlamba daje građu, mjerila je čine usporedivom, a prosudba dolazi tek nakon točnog prikaza.',
    },
    {
      id: 'v-autori', vrsta: 'razvrstaj', naslov: 'Slaganje ili razlika?', pokriva: [U],
      q: 'Odredi izražava li tvrdnja slaganje ili razliku među navedenim autorima.',
      skupine: ['slaganje', 'razlika'],
      stavke: [
        ['Platon i Aristotel: postoje li ideje odvojeno od stvari.', 1, 'Platon to tvrdi, a Aristotel odbacuje.'],
        ['Descartes i Leibniz: um ne ovisi samo o osjetilima.', 0, 'Obojica priznaju doprinos koji ne dolazi iz osjetila.'],
        ['Locke i Leibniz: je li um na početku poput neispisana papira.', 1, 'Leibniz tu sliku odbacuje i govori o urođenim sklonostima.'],
        ['Hume i Kant: nužna veza nije dana u samom opažaju.', 0, 'To Kant preuzima kao ozbiljan Humeov uvid.'],
        ['Hume i Kant: odakle potječe nužnost u pojmu uzroka.', 1, 'Jedan je objašnjava navikom, drugi pojmom razuma.'],
        ['Aristotel i Locke: spoznaja započinje opažanjem.', 0, 'Obojica iskustvo uzimaju kao polazište.'],
      ],
    },
    {
      id: 'v-mjerila', vrsta: 'otvoreni', naslov: 'Usporedi po dvama mjerilima', pokriva: [U],
      q: 'Usporedi Descartesa i Lockea u odgovoru na pitanje o izvoru i sigurnosti spoznaje. Navedi i jedan izvor njihova neslaganja.',
      kriteriji: ['Usporedba izvora: Descartes dopušta urođene ideje i prednost daje razumu, a Locke sve ideje izvodi iz osjeta i refleksije.', 'Usporedba sigurnosti: Descartes je utemeljuje na jasnom i razgovijetnom uvidu, a Locke najsigurnijim smatra intuiciju i dokaz, dok je osjetilno znanje o vanjskim stvarima slabijeg stupnja.', 'Imenovan izvor neslaganja, primjerice pitanje može li um imati sadržaj koji ne potječe iz iskustva.'],
      ogledni: 'Descartes drži da um ima i urođene ideje te da sigurnost daje jasan i razgovijetan uvid razuma. Locke sve ideje izvodi iz osjeta i refleksije. I on cijeni uvid i dokaz, ali znanju o vanjskim stvarima pridaje niži stupanj sigurnosti. Razilaze se ponajprije u tome može li um raspolagati sadržajem koji mu iskustvo nije dalo.',
    },
    {
      id: 'v-tekst', vrsta: 'otvoreni', naslov: 'Raščlani zamišljeni tekst', pokriva: [R],
      q: 'Zamišljeni tekst: „Kažu da učimo gledajući. No dijete koje vidi tri jabuke vidi jabuke, a ne broj tri. Broj mu nitko ne može pokazati prstom. Zato um u spoznaju unosi nešto čega u opažaju nema.” Odredi problem, tezu, razlog i jednu pretpostavku.',
      kriteriji: ['Problem: nastaje li sva spoznaja iz opažanja ili um nešto sam pridonosi?', 'Teza: um u spoznaju unosi nešto čega u opažaju nema.', 'Razlog: broj se ne opaža kao pojedina stvar, iako opažamo predmete koje brojimo.', 'Pretpostavka: ono što se ne može izravno opaziti ne može se iz opažaja ni dobiti, primjerice apstrahiranjem.'],
      ogledni: 'Tekst pita potječe li sva spoznaja iz opažanja. Teza je da um nešto dodaje, a razlog to što se vide jabuke, a ne sam broj tri. Pritom se pretpostavlja da um broj ne može izdvojiti iz onoga što opaža. Upravo bi tu pretpostavku empirist mogao osporiti.',
    },
    {
      id: 'v-uzrok', vrsta: 'otvoreni', naslov: 'Hume, Kant i nova situacija', pokriva: [U, R],
      q: 'Netko svaki put kada pritisne prekidač vidi da se upali svjetlo i kaže: „Vidim da pritisak nužno uzrokuje svjetlo.” Kako bi na to odgovorili Hume i Kant? Istakni jedno slaganje i jednu razliku.',
      kriteriji: ['Slaganje: sama nužnost ne vidi se; opaža se pritisak, a zatim svjetlo.', 'Hume: uvjerenje o nužnoj vezi objašnjava navikom stečenom ponavljanjem.', 'Kant: uzročnost je pojam razuma a priori koji vrijedi za iskustvo, dok se konkretni uzrok utvrđuje iskustveno.'],
      ogledni: 'Obojica bi rekla da se nužnost ne vidi: vidimo samo pritisak i zatim svjetlo. Hume bi uvjerenje objasnio navikom očekivanja. Kant bi tvrdio da svaka promjena u iskustvu nužno ima uzrok jer uzročnost unosi razum, ali bi za tvrdnju da je uzrok baš prekidač tražio iskustvenu provjeru.',
    },
    {
      id: 'v-sud', vrsta: 'otvoreni', naslov: 'Od usporedbe do prosudbe', pokriva: [U, R],
      q: 'Platon i Aristotel različito objašnjavaju kako spoznajemo opće. Ukratko iznesi razliku, procijeni koji ti je odgovor uvjerljiviji i navedi jedan mogući prigovor svojem izboru.',
      kriteriji: ['Točno iznesena razlika: prisjećanje na odvojene ideje nasuprot putu od opažanja preko iskustva do općega.', 'Izbor obrazložen razlogom koji se tiče spoznajnog problema, a ne samo osobnom sklonošću.', 'Naveden prigovor koji doista pogađa izabrano stajalište.'],
      ogledni: 'Platon smatra da se duša pri spoznaji općega prisjeća ideja, a Aristotel da opće zahvaćamo polazeći od opaženih pojedinačnih stvari. Uvjerljivijim smatram Aristotelov odgovor jer objašnjava zašto bez iskustva o životinjama ne znamo njihove vrste i ne pretpostavlja postojanje duše prije rođenja. Prigovor glasi: iz ograničenog broja slučajeva nije jasno kako dolazimo do onoga što vrijedi nužno.',
    },
  ],

  kviz: [
    { q: 'Po čemu se raščlamba razlikuje od prepričavanja?', o: ['Pokazuje koju ulogu imaju dijelovi i kako su povezani.', 'Prenosi autorove rečenice istim redom, ali mnogo kraćim riječima.', 'Dodaje podatke o autorovu životu, školovanju i utjecaju.', 'Izbacuje sve razloge i zadržava samo glavnu autorovu tvrdnju.'], t: 0, pokriva: [R], exp: 'Raščlamba razlikuje problem, tezu, razloge i pretpostavke te njihove veze.' },
    { q: 'Koji je od ovih iskaza teza?', o: ['Osjetilna spoznaja i njezina pouzdanost u svakodnevici', 'Možemo li se u spoznaji osloniti na vlastita osjetila?', 'Osjetila sama ne mogu jamčiti sigurno znanje.', 'Štap u čaši vode, veslo u moru i daleki toranj'], t: 2, pokriva: [R], exp: 'Teza je tvrdnja koja se može braniti ili osporiti. Ostalo su tema, pitanje i primjeri.' },
    { q: '„Snovi mogu biti jednako živi kao java. Zato sam dojam živosti ne jamči da sam budan.” Koju ulogu ima prva rečenica?', o: ['To je zaključak koji iz druge rečenice tek treba izvesti.', 'To je razlog koji podupire tvrdnju u drugoj rečenici.', 'To je definicija pojma jave kojom rasprava započinje.', 'To je prigovor kojim se pobija ono što slijedi poslije.'], t: 1, pokriva: [R], exp: 'Riječ „zato” pokazuje da je druga rečenica zaključak, a prva njezin razlog.' },
    { q: 'Što je mjerilo usporedbe?', o: ['autor čije stajalište unaprijed smatraš točnim i najboljim', 'godina nastanka djela prema kojoj redaš autore', 'broj primjera kojima svaki autor potkrepljuje tezu', 'potpitanje koje jednako postavljaš svakom od autora'], t: 3, pokriva: [U], exp: 'Isto potpitanje omogućuje da se odgovori doista stave jedan uz drugi.' },
    { q: 'Kako Platon i Aristotel stoje prema osjetima u spoznaji općega?', o: ['Obojici su dovoljni sami, bez ikakva daljnjeg rada uma.', 'Platonu su polazište apstrakcije, a Aristotelu puka varka.', 'Platonu su povod prisjećanju, a Aristotelu polazište spoznaje.', 'Obojica ih posve odbacuju jer pokazuju samo promjenu.'], t: 2, pokriva: [U], exp: 'Oba autora osjetima daju neku ulogu, ali različitu: povod nasuprot polazištu.' },
    { q: 'Koji je Leibnizov glavni razlog protiv tvrdnje da sve znanje potječe iz osjetila?', o: ['Iz pojedinačnih primjera ne slijedi da nešto mora biti tako.', 'Osjetila nam ne daju ni primjere ni povod za ikakvo mišljenje.', 'Sva su naša opažanja samo snovi iz kojih se ne možemo probuditi.', 'Ljudi različito opažaju, pa ništa ne mogu pouzdano znati.'], t: 0, pokriva: [U, R], exp: 'Primjeri pokazuju kako je bilo u opaženim slučajevima, a ne da mora biti tako uvijek.' },
    { q: 'Koja je usporedba Descartesa i Lockea točna?', o: ['Obojica sve ideje izvode isključivo iz vanjskih osjeta.', 'Descartes dopušta urođene ideje, a Locke ih odbacuje.', 'Locke dopušta urođene ideje, a Descartes ih posve odbacuje.', 'Obojica niječu da se išta može znati s potpunom sigurnošću.'], t: 1, pokriva: [U], exp: 'Urođenost ideja jedno je od glavnih mjesta njihova razilaženja.' },
    { q: 'Što Hume nalazi kada traži dojam nužne veze među dvama vanjskim događajima?', o: ['skrivenu silu koja se jasno vidi pri svakom sudaru', 'urođenu ideju uzroka koja prethodi svakom opažanju', 'logički dokaz da učinak ne može izostati nakon uzroka', 'samo blizinu i slijed, a nužnost među njima ne opaža'], t: 3, pokriva: [R], exp: 'Zato ideju nužnosti izvodi iz navikom stvorenog očekivanja.' },
    { q: 'Kako Kant odgovara na Humeov problem uzročnosti?', o: ['Nužnu vezu ipak izravno opažamo ako dovoljno pažljivo gledamo.', 'Uzročnost je navika koju ponavljanjem s vremenom pojačavamo.', 'Uzročnost je pojam a priori koji vrijedi za predmete iskustva.', 'Uzročnost vrijedi samo za stvari o sebi, izvan svakog iskustva.'], t: 2, pokriva: [U], exp: 'Kant nužnost temelji u razumu i ograničava njezinu spoznajnu uporabu na moguće iskustvo.' },
    { q: 'Dva autora slažu se da je matematika sigurna, ali različito objašnjavaju zašto. Kakav je to odnos?', o: ['djelomično slaganje, uz razliku u utemeljenju', 'potpuno slaganje, jer im je konačna tvrdnja ista', 'potpuna suprotnost, jer im se razlozi ne podudaraju', 'neusporedivost, jer svaki polazi od svojih razloga'], t: 0, pokriva: [U, R], exp: 'Zaključak im je zajednički, a razlozi nisu. Usporedba mora zabilježiti oboje.' },
    { q: 'Zašto je važno potražiti izvor neslaganja dvaju autora?', o: ['Da se pokaže kako je stariji autor uvijek bio manje u pravu.', 'Da se razumije iz kojih različitih polazišta nastaju odgovori.', 'Da se dokaže kako se svi filozofi zapravo u potpunosti slažu.', 'Da se izbjegne navođenje razloga kojima brane svoja stajališta.'], t: 1, pokriva: [U], exp: 'Tek izvor neslaganja objašnjava zašto se autori razilaze, a ne samo da se razilaze.' },
    { q: 'Netko Lockeu pripiše tvrdnju da um nema nikakvih sposobnosti i zatim je lako pobije. Gdje je pogreška?', o: ['Upotrijebio je samo jedno mjerilo umjesto barem njih pet.', 'Nije naveo kada je Locke živio i tko su mu bili suvremenici.', 'Kritiku nije smio iznijeti jer se autore samo izlaže.', 'Pobija iskrivljenu inačicu, a ne ono što Locke zastupa.'], t: 3, pokriva: [R], exp: 'Locke niječe urođene ideje i načela, a ne sposobnosti uma. Vrednovanje mora poći od točnog prikaza.' },
  ],

  sazetak: [
    ['spoznajni problem', 'Pitanje o izvoru, sigurnosti, granicama ili načinu spoznaje koje nema samorazumljiv odgovor.'],
    ['raščlamba', 'Izdvajanje problema, teze, pojmova, razloga, pretpostavki i posljedica te njihovih veza.'],
    ['usporedba', 'Primjena istih mjerila na odgovore dvaju autora na isti problem.'],
    ['izvor neslaganja', 'Polazna pretpostavka ili shvaćanje pojma zbog kojega se odgovori razilaze.'],
    ['izvor spoznaje', 'Platon: prisjećanje; Aristotel i Locke: polazište u iskustvu; Descartes i Leibniz: doprinos samog uma.'],
    ['uzročnost', 'Hume nužnost objašnjava navikom, a Kant pojmom razuma a priori koji vrijedi za iskustvo.'],
    ['vrednovanje', 'Obrazložena prosudba snage stajališta, nakon točnog izlaganja i usporedbe.'],
  ],

  kartice: [
    ['raščlaniti', 'rastaviti na dijelove i pokazati kako su povezani'],
    ['problem', 'pitanje na koje teorija pokušava odgovoriti'],
    ['teza', 'glavna tvrdnja koja se brani'],
    ['razlog (premisa)', 'tvrdnja koja podupire zaključak'],
    ['skrivena pretpostavka', 'ono što argument uzima kao dano, a ne izriče'],
    ['mjerilo usporedbe', 'potpitanje koje se jednako postavlja svakom autoru'],
    ['djelomično slaganje', 'zajednička tvrdnja uz različite razloge ili posljedice'],
    ['prisjećanje', 'Platonovo objašnjenje učenja kao buđenja znanja koje duša već ima'],
    ['urođene ideje', 'sadržaji uma koji ne potječu iz iskustva'],
    ['refleksija (Locke)', 'opažanje radnji vlastitog uma'],
    ['navika (Hume)', 'sklonost očekivanju stečena ponovljenim iskustvom'],
    ['kategorija (Kant)', 'čisti pojam razuma, primjerice uzročnost'],
    ['vrednovanje', 'obrazložena prosudba uvjerljivosti nekoga stajališta'],
  ],

  ciljevi: [
    ['Mogu raščlaniti filozofsku teoriju na problem, tezu, pojmove, razloge i pretpostavke.', [R]],
    ['Mogu usporediti autore o istom spoznajnom problemu prema jednakim mjerilima.', [U]],
    ['Mogu objasniti iz čega proizlazi neslaganje dvaju odgovora na pitanje o izvoru spoznaje ili uzročnosti.', [U, R]],
    ['Mogu iz usporedbe izvesti zaključak i odvojiti ga od vlastite obrazložene prosudbe.', [U]],
  ],
}

export default poglavlje
