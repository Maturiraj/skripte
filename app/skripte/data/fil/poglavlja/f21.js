// F21 · Rekonstrukcija argumenta. Oznake u `pokriva` su iz ../katalog.json.
// Tekstovi za analizu, primjeri i zadatci su autorski; zamišljeni likovi i govornici tako su označeni.
// Bodovi i opseg u zadatcima pisanja naši su prijedlog za vježbu, a ne službena ljestvica.
const META = '1.3.1'
const ET = '3.3.1'
const POL = '4.3.1'
const SVE = [META, ET, POL]

const poglavlje = {
  broj: 21,
  oznaka: 'F21',
  naslov: 'Rekonstrukcija argumenta',
  uvod: 'Filozofski tekst rijetko sam označi što tvrdi, čime to brani i što pritom prešutno uzima. Ovdje učiš izdvojiti premise i zaključak, dopuniti skrivene pretpostavke i tako raščlaniti teorije o zbilji, moralu i politici.',
  trajanje: '120 min',

  dijagnostika: [
    { q: 'Što je argument u filozofskom smislu?', o: ['svađa dvoje ljudi od kojih nijedan ne želi popustiti drugomu', 'skup tvrdnji u kojem jedne služe kao razlozi za drugu', 'niz zanimljivih tvrdnji o istoj temi poredanih po redu', 'osobni dojam koji netko iznosi vrlo odlučnim tonom'], t: 1, exp: 'Argument ima barem jednu premisu i zaključak koji se njome nastoji opravdati. Sama zajednička tema nije dovoljna.', lekcija: 'struktura' },
    { q: 'Koja riječ najčešće najavljuje da slijedi zaključak?', o: ['naime', 'jer', 'budući da', 'prema tome'], t: 3, exp: '„Prema tome” uvodi ono što se izvodi. „Naime”, „jer” i „budući da” obično uvode razloge.', lekcija: 'struktura' },
    { q: 'Što je skrivena pretpostavka argumenta?', o: ['premisa koja nije izrečena, a potrebna je da zaključak slijedi', 'zaključak koji autor ponavlja na samome kraju svojega teksta', 'primjer koji autor navodi kako bi tekst bio življi i jasniji', 'podatak o autorovu životu koji objašnjava zašto tako misli'], t: 0, exp: 'Prešutna premisa popunjava prazninu između izrečenih razloga i zaključka.', lekcija: 'pretpostavke' },
    { q: 'Što znači da je deduktivni argument valjan?', o: ['Sve su njegove premise i zaključak doista istiniti.', 'Većina slušatelja smatra ga uvjerljivim i razumnim.', 'Ako su premise istinite, zaključak ne može biti neistinit.', 'Zaključak je istinit neovisno o tome kakve su premise.'], t: 2, exp: 'Valjanost se tiče veze između premisa i zaključka, a ne stvarne istinitosti premisa.', lekcija: 'ocjena' },
    { q: 'Autor kaže: „Sve što osjećamo ugodnim želimo. Zato je ugoda jedino dobro.” Što treba najprije provjeriti?', o: ['koliko je rečenica dugačka i je li stilski dotjerana', 'slijedi li iz želje da je to i dobro', 'je li autor živio prije ili poslije antičkih filozofa', 'sviđa li se tvrdnja o ugodi većini današnjih čitatelja'], t: 1, exp: 'Premisa govori o tome što želimo, a zaključak o tome što je dobro. Za taj prijelaz treba dodatna premisa.', lekcija: 'etika' },
  ],

  lekcije: [
    {
      id: 'struktura',
      naslov: 'Premise i zaključak',
      pokriva: SVE,
      blokovi: [
        { p: '**Raščlaniti** teoriju znači rastaviti je na dijelove i pokazati kako su povezani. Najvažniji je dio **argument**: skup tvrdnji u kojem jedne (**premise**) pružaju razlog za jednu drugu (**zaključak**). Teorija obično ima više argumenata, a zaključak jednoga može biti premisa sljedećega.' },
        { p: 'Zaključak ne mora stajati na kraju. Pisac ga često iznese odmah, a razloge doda poslije. Zato ne traži posljednju rečenicu, nego pitaj: **u što me autor želi uvjeriti?** Zatim pitaj: **čime to brani?**' },
        { tablica: { naslov: 'Riječi koje pomažu, ali ne odlučuju', zaglavlje: ['Uloga', 'Česti izrazi', 'Oprez'], redci: [
          ['razlog', 'jer, budući da, naime, zato što', '„jer” može uvoditi i objašnjenje uzroka'],
          ['zaključak', 'dakle, stoga, prema tome, iz toga slijedi', 'ponekad nema nijedne takve riječi'],
          ['ograda', 'iako, doduše, ipak', 'ono što autor priznaje nije nužno njegova teza'],
        ] } },
        { p: 'Ne smiješ svako „jer” čitati kao argument. U rečenici „Ulica je mokra jer je padala kiša” nitko ne sumnja da je ulica mokra, nego se **objašnjava** zašto je takva. U argumentu je upravo zaključak ono što treba opravdati.' },
        { kljuc: ['Četiri koraka rekonstrukcije', '1. Nađi zaključak. 2. Izdvoji razloge i napiši ih kao cijele izjavne rečenice. 3. Ukloni ukrase, ponavljanja i retorička pitanja ili ih pretvori u tvrdnje. 4. Numeriraj premise i zaključak te provjeri slijedi li jedno iz drugoga.'] },
        { primjer: {
          id: 'pr-struktura', pokriva: SVE,
          q: 'Zamišljeni govornik kaže: „Zar da o zajedničkom parku odlučuje jedan čovjek? Park koriste svi. O onome što se tiče svih moraju moći odlučivati svi.” Rekonstruiraj argument.',
          koraci: ['Retoričko pitanje pretvori u tvrdnju: o zajedničkom parku ne smije odlučivati jedan čovjek. To je ono u što te govornik želi uvjeriti.', 'Izdvoji razloge: park se tiče svih; o onome što se tiče svih trebaju moći odlučivati svi.', 'Zapiši redom i provjeri: ako vrijede obje premise, odluka jednoga čovjeka koji isključuje ostale nije opravdana.'],
          odgovor: 'P1: Ono što se tiče svih trebaju moći suodlučivati svi. P2: Park se tiče svih. Z: O parku ne smije odlučivati jedan čovjek sam.',
        } },
        { provjera: { q: '„Duša nije tijelo. Tijelo se može podijeliti na dijelove, a svijest o sebi ne može.” Koja je rečenica zaključak?', o: ['Tijelo se može razdijeliti na manje dijelove.', 'Svijest o sebi ne može se rastaviti na dijelove.', 'Duša nije isto što i ljudsko tijelo.', 'Sve što se može podijeliti ima i svijest o sebi.'], t: 2, exp: 'Prva rečenica iznosi ono što se brani, a druga navodi razliku koja joj služi kao razlog.' } },
      ],
    },
    {
      id: 'pretpostavke',
      naslov: 'Skrivene pretpostavke i dobrohotno čitanje',
      pokriva: SVE,
      blokovi: [
        { p: 'Ljudi rijetko izgovore sve premise. Argument s neizrečenim dijelom često se naziva **entimem**. **Skrivena** (prešutna) pretpostavka jest tvrdnja koju autor ne kaže, ali bez koje zaključak ne slijedi iz izrečenoga.' },
        { p: 'Pronađi je tako da usporediš pojmove. Ako se neki pojam pojavi u zaključku, a nema ga u premisama, negdje nedostaje most. U argumentu „Taj zakon usvojila je većina, dakle pravedan je” pojam **pravedan** pojavljuje se tek u zaključku. Most glasi: sve što usvoji većina pravedno je.' },
        { p: 'Pri dopunjavanju vrijedi **načelo dobrohotnosti** (naklonog tumačenja): među mogućim čitanjima odaberi ono koje argument čini što razumnijim, a ne ono koje ga je najlakše srušiti. Pritom ne smiješ autoru pripisati stav koji tekst isključuje niti argument popraviti toliko da postane tvoj.' },
        { tablica: { naslov: 'Dobra i loša dopuna za argument o većini', zaglavlje: ['Dopuna', 'Kakva je'], redci: [
          ['Većina nikada ne griješi ni u čemu.', 'preširoka: autoru pripisuje više nego što mu treba'],
          ['Zakoni su zanimljivi ako ih podupire većina.', 'beskorisna: ne povezuje premisu sa zaključkom'],
          ['Zakon koji usvoji većina pravedan je.', 'dobra: povezuje i ne dodaje suvišno; sada se može ispitati'],
        ] } },
        { kljuc: ['Od „jest” do „treba”', 'David Hume upozorio je (parafraza) da se u moralnim raspravama s tvrdnji o tome što jest često neprimjetno prelazi na tvrdnje o tome što treba biti, bez objašnjenja prijelaza. Kad su premise samo opisne, a zaključak propisuje, potraži vrijednosnu premisu.'] },
        { greske: ['Skrivena pretpostavka nije isto što i zaključak: ona je razlog, a ne ono što se brani.', 'Nije svaka neizrečena stvar pretpostavka. To da autor zna pisati ne pripada argumentu.', 'Ne dopunjuj argument primjerom. Pretpostavka je tvrdnja koja povezuje premise i zaključak.'] },
        { primjer: {
          id: 'pr-most', pokriva: SVE,
          q: '„Ljudi su oduvijek ratovali. Zato je rat moralno prihvatljiv.” Dopuni prešutnu premisu i procijeni je.',
          koraci: ['Premisa opisuje što se događalo, a zaključak prosuđuje je li to prihvatljivo. Pojam prihvatljivosti nema oslonac u premisi.', 'Najmanji most glasi: ono što ljudi oduvijek čine moralno je prihvatljivo.', 'Ispitaj most protuprimjerom: ljudi su dugo i lagali i porobljavali, a to time nije postalo ispravno.'],
          odgovor: 'Skrivena je premisa „Ono što ljudi oduvijek čine moralno je prihvatljivo”. Protuprimjeri pokazuju da je vrlo sporna, pa argument u tom obliku ne opravdava zaključak.',
        } },
        { provjera: { q: '„Ana je punoljetna državljanka, pa smije glasovati.” Koja je premisa prešutna?', o: ['Punoljetni državljani imaju pravo glasa.', 'Ana se zanima za politiku svoje zemlje.', 'Svatko tko glasuje čini to promišljeno.', 'Državljani moraju izaći na svake izbore.'], t: 0, exp: 'Zaključak govori o dopuštenju glasovanja, pa treba opće pravilo koje punoljetnim državljanima daje to pravo.' } },
      ],
    },
    {
      id: 'ocjena',
      naslov: 'Valjanost i istinitost premisa',
      pokriva: SVE,
      blokovi: [
        { p: 'Kad argument rekonstruiraš, možeš ga ocijeniti. Postavi **dva odvojena pitanja**. Prvo: slijedi li zaključak iz premisa? Drugo: jesu li premise istinite ili barem dobro obrazložene?' },
        { p: 'Deduktivni je argument **valjan** ako je nemoguće da premise budu istinite, a zaključak neistinit. Valjan argument s istinitim premisama naziva se **pouzdanim** (engleski *sound*). Valjan argument može imati neistinitu premisu i neistinit zaključak.' },
        { tablica: { naslov: 'Oblici koje vrijedi prepoznati', zaglavlje: ['Oblik', 'Shema', 'Valjan?'], redci: [
          ['potvrđivanje prethodnoga (modus ponens)', 'Ako A, onda B. A. Dakle B.', 'da'],
          ['poricanje posljedičnoga (modus tollens)', 'Ako A, onda B. Nije B. Dakle nije A.', 'da'],
          ['potvrđivanje posljedičnoga', 'Ako A, onda B. B. Dakle A.', 'ne'],
          ['poricanje prethodnoga', 'Ako A, onda B. Nije A. Dakle nije B.', 'ne'],
        ] } },
        { p: 'Nisu svi argumenti deduktivni. **Induktivni** argumenti i argumenti po analogiji daju zaključku veću ili manju vjerojatnost, ali ga ne jamče. Njih ocjenjuješ po snazi: koliko su slučajevi raznoliki i koliko je sličnost doista važna za ono što se zaključuje.' },
        { savjet: ['Kako prigovoriti', 'Prigovor usmjeri na točno određeno mjesto: „Premisa 2 ne vrijedi jer …” ili „Zaključak ne slijedi jer …”. Rečenica „Ne slažem se sa zaključkom” još ne pokazuje gdje argument griješi.'] },
        { primjer: {
          id: 'pr-valjanost', pokriva: SVE,
          q: '„Ako je država pravedna, građani imaju pravo glasa. Građani ove zamišljene države imaju pravo glasa. Dakle, ona je pravedna.” Je li argument valjan?',
          koraci: ['Zapiši oblik: ako A (pravedna), onda B (pravo glasa). B. Dakle A.', 'Zamisli slučaj u kojem su premise istinite, a zaključak nije: građani glasuju, ali se jednoj skupini uskraćuje pošteno suđenje.', 'Budući da je takav slučaj moguć, zaključak ne slijedi nužno.'],
          odgovor: 'Argument nije valjan: potvrđuje posljedično. Pravo glasa može biti nužno za pravednost, a da za nju nije dovoljno.',
        } },
        { provjera: { q: '„Sve su ptice sisavci. Orao je ptica. Dakle, orao je sisavac.” Kakav je to argument?', o: ['nevaljan, jer je njegov zaključak očito neistinit', 'valjan, ali nepouzdan jer prva premisa ne vrijedi', 'pouzdan, jer zaključak uredno slijedi iz premisa', 'nevaljan, jer mu je prva premisa posve neistinita'], t: 1, exp: 'Oblik je valjan: kad bi premise bile istinite, zaključak bi morao biti istinit. Prva premisa ipak nije istinita.' } },
      ],
    },
    {
      id: 'zbilja',
      naslov: 'Raščlamba teorija o zbilji',
      pokriva: [META],
      blokovi: [
        { p: 'U metafizici se često raspravlja o onome što se ne može izravno opaziti, pa sve ovisi o argumentima. Za svaku teoriju zapiši **pitanje**, **tezu**, **ključne pojmove**, **razloge** i **pretpostavke**. Tako različite pristupe možeš mjeriti istim mjerilima.' },
        { autor: { ime: 'René Descartes', razdoblje: '1596.–1650.', djelo: '*Meditacije o prvoj filozofiji* (1641.)', teza: 'Parafraza: um i tijelo stvarno su različiti, jer um mogu jasno i razgovijetno pojmiti kao stvar koja misli bez protežnosti, a tijelo kao protežnu stvar koja ne misli.', pojmovi: ['misleća stvar', 'protežna stvar', 'dualizam'], prigovor: 'Iz toga da nešto možemo zamisliti odvojeno ne mora slijediti da doista može postojati odvojeno.' } },
        { p: 'Raščlamba tog argumenta pokazuje most koji treba braniti: **što jasno i razgovijetno pojmim kao odvojeno, može i postojati odvojeno**. Descartes ga ne ostavlja posve prešutnim, nego ga oslanja na tvrdnju da Bog može ostvariti ono što tako pojmimo. Prigovor zato ne napada samo zaključak, nego upravo taj prijelaz.' },
        { usporedba: { zaglavlje: ['Mjerilo', 'Dualizam (Descartes)', 'Materijalizam'], redci: [
          ['što postoji', 'dvije vrste stvari: misleća i protežna', 'u osnovi samo tvarno'],
          ['tipičan razlog', 'um i tijelo mogu se pojmiti odvojeno', 'duševne pojave ovise o tjelesnima'],
          ['pretpostavka koju treba ispitati', 'pojmljivost govori o mogućnosti', 'ovisnost pokazuje da je riječ o istome'],
          ['glavna teškoća', 'kako um i tijelo djeluju jedno na drugo', 'kako objasniti doživljaj iz prve osobe'],
        ] } },
        { p: 'Primijeti da „duševne pojave ovise o mozgu” još ne znači „duševno **jest** moždano”. Ovisnost je jedan odnos, a istovjetnost drugi. Dualist može priznati ovisnost i nijekati istovjetnost, pa materijalistu treba dodatni razlog.' },
        { primjer: {
          id: 'pr-um', pokriva: [META],
          q: 'Zamišljeni učenik Luka kaže: „Udarac u glavu može izbrisati sjećanje. Dakle, um je samo mozak.” Raščlani njegov argument.',
          koraci: ['Premisa: ozljeda mozga može promijeniti ili izbrisati duševni sadržaj. Zaključak: um je isto što i mozak.', 'Prešutna premisa: sve na čiju promjenu utječe promjena drugoga istovjetno je s tim drugim.', 'Protuprimjer: glazba sa zvučnika ovisi o napravi, ali iz toga ne slijedi da je skladba isto što i zvučnik.'],
          odgovor: 'Opažaj podupire ovisnost uma o mozgu, ali ne i istovjetnost. Materijalistu treba još jedan razlog, primjerice da je istovjetnost najjednostavnije objašnjenje svih poznatih ovisnosti.',
        } },
        { provjera: { q: 'Koji prigovor pogađa prijelaz u Descartesovu argumentu, a ne samo niječe zaključak?', o: ['Um i tijelo jednostavno su jedno te isto, i tu nema rasprave.', 'Descartes je živio davno i nije mogao poznavati današnju znanost o mozgu.', 'Možda zamišljamo odvojeno i ono što zapravo ne može biti odvojeno.', 'Dualizam je nezanimljiv jer se većina ljudi njime ne bavi.'], t: 2, exp: 'Taj prigovor cilja vezu između pojmljivosti i mogućnosti. Ostali samo odbacuju tezu ili govore mimo argumenta.' } },
      ],
    },
    {
      id: 'etika',
      naslov: 'Raščlamba etičkih pristupa',
      pokriva: [ET],
      blokovi: [
        { p: 'Etički argument redovito spaja **opis situacije** s **moralnim načelom**. Teorije se razlikuju ponajprije po tome koje načelo stavljaju u premisu. Zato iza istog zaključka mogu stajati posve različiti razlozi.' },
        { usporedba: { zaglavlje: ['Pristup', 'Načelo u premisi', 'Primjer: lažno obećanje'], redci: [
          ['Kant', 'djeluj po maksimi koju možeš htjeti kao opći zakon', 'kad bi svi lažno obećavali, obećanju se ne bi vjerovalo'],
          ['utilitarizam (Mill)', 'ispravno je ono što pridonosi najvećoj sreći svih pogođenih', 'šteta od izgubljenog povjerenja nadmašuje korist'],
          ['etika vrline (Aristotel)', 'djeluj kako bi djelovala kreposna osoba', 'lagati radi dobitka ne priliči poštenom karakteru'],
        ] } },
        { autor: { ime: 'John Stuart Mill', razdoblje: '1806.–1873.', djelo: '*Utilitarizam* (1861.)', teza: 'Parafraza: kao što je dokaz da je nešto vidljivo to da ga ljudi vide, tako je pokazatelj da je nešto poželjno to da ga ljudi doista žele; svatko želi svoju sreću.', pojmovi: ['sreća', 'poželjno', 'opća sreća'], prigovor: 'George Edward Moore prigovara da „vidljivo” znači ono što se može vidjeti, a „poželjno” ono što treba željeti, pa analogija ne drži. Neki tumači ipak brane Milla: želju navodi kao svjedočanstvo, a ne kao strogi dokaz.' } },
        { p: 'Na tom se primjeru vidi zašto je rekonstrukcija važna. Ako Milla čitaš kao da dedukcijom izvodi „treba” iz „jest”, argument je slab. Ako ga čitaš dobrohotno, on tvrdi nešto skromnije: stvarne su želje razlog da nešto smatramo poželjnim. O tome koje je čitanje vjernije postoji spor.' },
        { primjer: {
          id: 'pr-obecanje', pokriva: [ET],
          q: 'Zamišljena Petra kaže: „Smijem slagati prijatelju da mi se dar sviđa jer će tako svima biti ugodnije.” Koje načelo pretpostavlja i kako bi ga ocijenio Kantov pristup?',
          koraci: ['Zaključak: Petra smije slagati. Razlog: laž će svima povećati ugodu.', 'Prešutno načelo: dopušteno je svako djelo koje povećava ugodu uključenih.', 'Kant bi ispitao maksimu „lagat ću kad to prija” i pitao mogu li htjeti da to bude opći zakon. Tada se tuđim pohvalama ne bi moglo vjerovati.'],
          odgovor: 'Petra pretpostavlja da o ispravnosti odlučuju posljedice. Kantovac odbacuje upravo to načelo; utilitarist ga u načelu prihvaća, ali bi računao i dugoročnu štetu za povjerenje.',
        } },
        { primjer: {
          id: 'pr-epikur', pokriva: [ET, META],
          q: 'Epikur (parafraza) tvrdi da nas se smrt ne tiče: dobro i zlo postoje u osjećanju, a smrt je prestanak osjećanja. Rekonstruiraj argument.',
          koraci: ['P1: Nešto je za nekoga dobro ili zlo samo ako to može osjetiti. P2: Mrtav čovjek ništa ne osjeća.', 'Z: Smrt za onoga tko je mrtav nije ni dobro ni zlo, pa je se ne treba bojati.', 'Najspornija je P1: možda čovjeku šteti i ono što ne osjeća, primjerice gubitak budućih dobara.'],
          odgovor: 'Argument je uvjerljiv onoliko koliko je uvjerljiva premisa da je svako zlo nešto što se osjeća. Tko tu premisu odbaci, mora objasniti komu i kada šteti ono što nitko ne osjeća.',
        } },
        { provjera: { q: 'Utilitarist i kantovac slažu se da Marko ne smije varati na testu. Što to pokazuje?', o: ['Da isti zaključak može proizlaziti iz različitih moralnih premisa.', 'Da se dvije teorije zapravo ne razlikuju ni u jednoj premisi.', 'Da je zaključak dokazan i da ga više nitko ne može osporiti.', 'Da u etici razlozi nisu važni, nego samo konačna odluka.'], t: 0, exp: 'Jedan se poziva na posljedice, drugi na mogućnost poopćenja maksime. Slaganje u zaključku ne briše razliku u razlozima.' } },
      ],
    },
    {
      id: 'politika',
      naslov: 'Raščlamba političkih teorija',
      pokriva: [POL],
      blokovi: [
        { p: 'Politička teorija obično polazi od slike čovjeka ili stanja bez države, zatim navodi što je u tom stanju loše, a onda iz toga opravdava određenu vlast. Raščlamba treba otkriti i **vrijednost** koja vodi zaključak: sigurnost, slobodu, jednakost ili opće dobro.' },
        { usporedba: { zaglavlje: ['Korak', 'Hobbes', 'Locke'], redci: [
          ['prirodno stanje', 'bez zajedničke vlasti prijeti rat svih protiv svih', 'vrijedi prirodni zakon, ali mu je provedba nesigurna'],
          ['što nedostaje', 'sila koja svima jamči mir i sigurnost', 'poznati zakon, nepristran sudac i moć provedbe'],
          ['vodeća vrijednost', 'samoodržanje', 'zaštita života, slobode i imovine'],
          ['zaključak o vlasti', 'snažan suveren s vrlo širokim ovlastima', 'ograničena vlast utemeljena na pristanku'],
        ] } },
        { p: 'Thomas Hobbes i John Locke zagovaraju društveni ugovor, ali dolaze do različitih zaključaka. Izvor razlike nije samo u zaključku: različito opisuju prirodno stanje i različito pretpostavljaju koliko je opasna sama vlast.' },
        { kljuc: ['Traži spornu premisu', 'U Hobbesovu je argumentu ključno: je li svaka nesigurnost bez države toliko velika da je gotovo svaka vlast bolja od nje? U Lockeovu: mogu li ljudi i bez države znati što im prirodni zakon dopušta?'] },
        { primjer: {
          id: 'pr-hobbes', pokriva: [POL],
          q: 'Rekonstruiraj pojednostavljeni Hobbesov argument za suverenu vlast i pokaži gdje ga lockeovac napada.',
          koraci: ['P1: Bez zajedničke vlasti život je nesiguran i prijeti sukob svakoga sa svakim. P2: Razumni ljudi žele ponajprije izbjeći nasilnu smrt.', 'P3: Sigurnost se može postići samo prenošenjem ovlasti na suverena dovoljno jakoga da provodi mir. Z: Razumno je podvrgnuti se suverenu.', 'Lockeovac napada P3: sigurnost ne traži neograničenu vlast, a vlast bez granica i sama ugrožava život i imovinu.'],
          odgovor: 'Spor se najjasnije vidi u premisi o tome kakva je vlast potrebna. Lockeovac može prihvatiti da je vlast potrebna, a ipak odbaciti da smije biti neograničena.',
        } },
        { provjera: { q: '„Država mora štititi imovinu, jer ljudi zato i stupaju u političku zajednicu.” Koja je premisa prešutna?', o: ['Imovina je jednako raspoređena među svim ljudima.', 'Nitko u prirodnom stanju nema nikakvu imovinu.', 'Ljudi u zajednici više ne žele nikakvu slobodu.', 'Država treba činiti ono radi čega su je ljudi osnovali.'], t: 3, exp: 'Izrečeni razlog govori o svrsi udruživanja, a zaključak o dužnosti države. Povezuje ih načelo da svrha osnivanja obvezuje.' } },
      ],
    },
  ],

  citanje: [
    {
      id: 'c-san', naslov: 'Tko sjedi za stolom?', podrijetlo: 'Autorski tekst za vježbu; govornik je zamišljen', pokriva: [META],
      odlomci: [
        'Jučer sam u snu sjedio za stolom i bio posve uvjeren da je stol pred mnom. Kad sam se probudio, stola nije bilo. Dok sam sanjao, nisam imao nikakav znak koji bi mi otkrio da sanjam.',
        'Mogu dakle sumnjati u to da postoji stol, pa i u to da moje ruke doista leže na njemu. Ne mogu pak sumnjati u to da netko sada sumnja. Sumnjati znači misliti, a za mišljenje treba onaj tko misli.',
        'Zato barem jedno znam: postojim dok mislim. Jesam li pritom i tijelo, to iz ovoga još ne slijedi.',
      ],
      pitanja: [
        { q: 'Koja je glavna teza teksta o stolu i snu?', o: ['Snovi su uvijek vjerniji zbilji nego ono što vidimo budni.', 'Stol i ruke sigurno ne postoje ni u snu ni na javi.', 'Dok mislim, sigurno je da postojim kao onaj koji misli.', 'Čovjek je ponajprije tijelo koje ponekad nešto sanja.'], t: 2, exp: 'Sve se prethodne tvrdnje sabiru u zaključku „postojim dok mislim”.' },
        { q: 'Koju ulogu u tekstu o stolu ima iskustvo sna?', o: ['Služi kao razlog da se posumnja u svjedočanstvo osjetila.', 'Dokazuje da nakon buđenja više ne možemo ništa pouzdano znati.', 'Pokazuje da je onaj tko misli isto što i njegove ruke.', 'Uvodi prigovor koji autor na kraju teksta u cijelosti prihvaća.'], t: 0, exp: 'Budući da san nema jasan znak prepoznavanja, opažanje stola ne jamči da stol postoji.' },
        { q: 'Koju pretpostavku sadrži korak od sumnje do onoga tko sumnja?', o: ['Svako tijelo može misliti i sumnjati.', 'Sve o čemu sanjamo jednom će se dogoditi.', 'Onaj tko sumnja nikada ne može pogriješiti.', 'Svako mišljenje ima nekoga tko ga misli.'], t: 3, exp: 'Tekst to gotovo i kaže. Netko bi mogao pitati jamči li mišljenje trajnog mislioca ili samo to da se misli.' },
        { q: 'Što autor teksta o stolu namjerno ostavlja otvorenim?', o: ['postoji li u ovom trenutku ikakvo mišljenje', 'je li on tijelo ili nešto različito od tijela', 'je li dok sanja uvjeren da vidi neki stol', 'može li se uopće posumnjati u ono što vidi'], t: 1, exp: 'Posljednja rečenica izričito kaže da tjelesnost iz navedenoga još ne slijedi. To nije isto kao tvrdnja da on nije tijelo.' },
      ],
    },
    {
      id: 'c-novcanik', naslov: 'Pronađeni novčanik', podrijetlo: 'Autorski tekst za vježbu; lik je zamišljen', pokriva: [ET],
      odlomci: [
        'Filip kaže da pronađeni novčanik smije zadržati. „Nitko me nije vidio”, veli, „a vlasnik je očito imućan, sudeći po karticama. Meni će taj novac značiti mnogo, njemu gotovo ništa.”',
        'Njegova sestra Lana ne slaže se. „Ne možeš htjeti da svatko tko nešto nađe to i zadrži kad god misli da mu treba više. Tada nitko ne bi mogao računati da će mu se izgubljeno vratiti. Osim toga, vlasnika pretvaraš u sredstvo za svoju korist, a da ga ništa nisi pitao.”',
      ],
      pitanja: [
        { q: 'Na što se u razgovoru o novčaniku Filip ponajprije poziva?', o: ['na to da je vlasnik unaprijed pristao da ga zadrži', 'na to da zakon nalazniku daje sav pronađeni novac', 'na to da je poštenje obilježje kreposnog karaktera', 'na to da je njegova korist veća od štete'], t: 3, exp: 'Usporedba „meni mnogo, njemu gotovo ništa” vaganje je posljedica. Opaska da ga nitko nije vidio dodatni je, slabiji razlog.' },
        { q: 'Kojem je pristupu najbliži Lanin prvi razlog?', o: ['Epikurovu savjetu da se izbjegava strah od smrti', 'Kantovu ispitivanju može li maksima postati opći zakon', 'Hobbesovu opravdanju snažne i nepodijeljene vlasti', 'Descartesovu razlikovanju misleće i protežne stvari'], t: 1, exp: 'Lana pita može li Filip htjeti da svatko postupa po istom pravilu, što odgovara Kantovu ispitu poopćivosti.' },
        { q: 'Koja je premisa prešutna u Filipovu zaključku da smije zadržati novčanik?', o: ['Dopušteno je ono čime ukupna korist postaje veća.', 'Imućni ljudi nikada ne gube stvari koje im trebaju.', 'Svaki se nalaznik mora ponašati jednako kao Lana.', 'Kartice u novčaniku pripadaju onomu tko ih pronađe.'], t: 0, exp: 'Bez takva načela iz razlike u koristi ne slijedi nikakvo dopuštenje.' },
        { q: 'Kako bi utilitarist mogao osporiti Filipa, a da ostane pri svojem načelu?', o: ['tvrdnjom da posljedice uopće nisu važne za prosudbu', 'dokazom da je maksima logički proturječna sama sebi', 'uračunavanjem štete za povjerenje među ljudima', 'pozivom na to da vlasništvo potječe od suverenove volje'], t: 2, exp: 'Utilitarist zbraja posljedice za sve pogođene, a ne samo Filipovu korist i vlasnikov novac. Time načelo ostaje, a računica se mijenja.' },
      ],
    },
    {
      id: 'c-kamere', naslov: 'Kamere na svakom uglu', podrijetlo: 'Autorski tekst za vježbu; grad i govornica su zamišljeni', pokriva: [POL],
      odlomci: [
        'Vijećnica zamišljenoga grada Lipnice kaže: „Prva je zadaća vlasti sigurnost. Bez nje ni sloboda ne vrijedi ništa, jer tko se boji izaći iz kuće, nije slobodan.”',
        '„Kamere na svakom uglu povećat će sigurnost. Pošteni građani nemaju što skrivati. Zato ih grad treba postaviti, i to bez dugih rasprava o tome tko će gledati snimke.”',
      ],
      pitanja: [
        { q: 'Koji je konačni zaključak vijećnice iz Lipnice?', o: ['Grad treba postaviti kamere bez dugih rasprava.', 'Sigurnost je prva zadaća svake gradske vlasti.', 'Onaj tko se boji izaći iz kuće nije slobodan.', 'Pošteni građani nemaju što skrivati od vlasti.'], t: 0, exp: 'Ostale su tvrdnje razlozi ili međukoraci koji vode prema prijedlogu o kamerama.' },
        { q: 'Koju premisu o kamerama treba provjeriti iskustvom?', o: ['da je sigurnost vrijedna i da je ljudima važna', 'da vlast u gradu ima neke zadaće prema građanima', 'da strah može utjecati na to kako se netko kreće', 'da će kamere doista povećati sigurnost'], t: 3, exp: 'To je činjenična tvrdnja o učinku mjere i ne može se utvrditi samim razmišljanjem.' },
        { q: 'Što prešutno pretpostavlja rečenica da pošteni nemaju što skrivati?', o: ['da pošteni ljudi nikada ne izlaze iz svojih kuća', 'da privatnost treba samo onomu tko čini nešto loše', 'da snimke nitko neće moći ni pohraniti ni vidjeti', 'da je sigurnost manje važna od slobode kretanja'], t: 1, exp: 'Tek uz tu pretpostavku nadzor poštenima ništa ne oduzima. Ona je sporna jer i pošten čovjek ima razloge za privatnost.' },
        { q: 'Koji bi prigovor lockeovskoga duha najizravnije pogodio prijedlog iz Lipnice?', o: ['Vlast uopće ne postoji, pa o gradskim kamerama nema smisla ni raspravljati.', 'Svaki bi grad trebao imati jednako velik broj vijećnika.', 'Vlast koja štiti mora i sama biti ograničena i pod nadzorom.', 'Sigurnost je nevažna jer ljudi ionako ne žele živjeti.'], t: 2, exp: 'Prigovor prihvaća vrijednost sigurnosti, ali niječe da se o ovlastima nad snimkama ne mora raspravljati.' },
      ],
    },
  ],

  pisanje: [
    {
      id: 'e-novcanik', naslov: 'Rekonstruiraj i usporedi dva razloga', pokriva: [ET],
      zadatak: 'Pročitaj autorski tekst „Pronađeni novčanik”. Rekonstruiraj Filipov i Lanin argument s prešutnim premisama, usporedi etičke pristupe koji stoje iza njih i obrazloži koji ti je argument jači.',
      opseg: [180, 300],
      plan: ['Problem i teza u dvije rečenice', 'Filipov argument: premise, zaključak, prešutno načelo', 'Lanin argument na isti način', 'Jedan prigovor jačem argumentu i odgovor', 'Zaključak koji proizlazi iz razrade'],
      kriteriji: [['Rekonstrukcija', 'oba su zaključka i njihove premise točno izdvojeni', 4], ['Pretpostavke', 'navedeno je po jedno prešutno načelo', 2], ['Usporedba i sud', 'pristupi su imenovani, a sud obrazložen', 3], ['Sastav', 'jasan uvod, razrada i zaključak', 2]],
      ogledni: 'Smije li nalaznik zadržati novac ako mu treba više nego vlasniku? Smatram da ne smije.\n\nFilip polazi od premisa da će njemu novac značiti mnogo, a vlasniku gotovo ništa, te zaključuje da ga smije zadržati. Prešutno pretpostavlja da je dopušteno ono što povećava ukupnu korist. To je razmišljanje po posljedicama, srodno utilitarizmu, iako Filip zbraja samo dvije strane i nagađa koliko je vlasnik imućan.\n\nLana tvrdi da se Filipovo pravilo ne može htjeti kao opći zakon, jer se tada nitko ne bi mogao nadati povratu izgubljenoga. Pretpostavlja da smijemo djelovati samo po pravilima koja možemo htjeti za sve, što je blisko Kantu. Njezin drugi razlog jest da vlasnik ne smije biti puko sredstvo.\n\nLanin mi je argument jači. Moglo bi se prigovoriti da je kruto zabraniti zadržavanje i onomu tko gladuje. No takav slučaj ne opisuje Filipa, a i tada bi trebalo tražiti pomoć koja vlasnika ne zaobilazi. Osim toga, i dosljedan bi utilitarist morao uračunati gubitak povjerenja.\n\nDakle, razlika u potrebi sama ne daje pravo na tuđe. Filipov zaključak ovisi o načelu koje bi, primijenjeno na sve, razorilo sigurnost na koju se i on oslanja.',
    },
    {
      id: 'e-kamere', naslov: 'Sigurnost i sloboda', pokriva: [POL],
      zadatak: 'Pročitaj autorski tekst „Kamere na svakom uglu”. Rekonstruiraj vijećničin argument, otkrij barem dvije sporne pretpostavke i ocijeni ga služeći se Hobbesovim i Lockeovim pristupom.',
      opseg: [180, 300],
      plan: ['Postavi problem', 'Numeriraj premise i zaključak', 'Dvije sporne pretpostavke', 'Hobbesovski i lockeovski pogled', 'Vlastiti sud i njegove posljedice'],
      kriteriji: [['Rekonstrukcija', 'premise i zaključak su potpuni i vjerni tekstu', 3], ['Pretpostavke', 'dvije su prepoznate i obrazložene', 4], ['Teorije', 'oba su pristupa točno primijenjena', 3], ['Zaključak', 'proizlazi iz razrade i navodi posljedice', 2]],
      ogledni: 'Problem je smije li vlast radi sigurnosti nadzirati građane bez rasprave o granicama nadzora.\n\nVijećnica zaključuje da treba postaviti kamere. Razlozi su: sigurnost je prva zadaća vlasti; kamere povećavaju sigurnost; poštenim građanima nadzor ništa ne oduzima.\n\nDvije su pretpostavke sporne. Prva je da privatnost treba samo onaj tko skriva nešto loše. Netko tko odlazi liječniku ne čini ništa nedopušteno, a ipak ne želi da se to bilježi. Druga je da će snimkama upravljati netko tko ih neće zloupotrijebiti. Također treba provjeriti povećavaju li kamere doista sigurnost.\n\nHobbesovski bi pristup dao veliku težinu zaštiti od nasilja i vlasti priznao široke ovlasti. Lockeovski pristup prihvaća zaštitu kao svrhu vlasti, ali traži poznata pravila, nepristranu kontrolu i pristanak, jer i vlast može ugroziti ono što čuva.\n\nSmatram da argument u ovom obliku ne opravdava zaključak. Kamere na nekim mjestima mogu biti opravdane, ali tek ako se pokaže njihov učinak i odredi tko, koliko dugo i u koju svrhu smije gledati snimke. Time se ne odbacuje sigurnost, nego premisa da zbog nje rasprava nije potrebna.',
    },
  ],

  vjezbe: [
    {
      id: 'v-uloge', vrsta: 'razvrstaj', naslov: 'Premisa, zaključak ili ukras?', pokriva: SVE,
      q: 'Sve rečenice pripadaju govoru u kojem netko brani tvrdnju da škola treba učiti učenike raspravljati. Odredi ulogu svake.',
      skupine: ['premisa', 'zaključak', 'nije dio argumenta'],
      stavke: [
        ['Građani u demokraciji moraju znati vagati razloge.', 0, 'To je razlog na koji se prijedlog oslanja.'],
        ['Raspravljanje uči vagati razloge.', 0, 'Povezuje školsku vježbu s ciljem iz drugoga razloga.'],
        ['Zato škola treba učiti učenike raspravljati.', 1, 'To je tvrdnja koja se brani, a uvodi je „zato”.'],
        ['Dragi prisutni, drago mi je što vas vidim.', 2, 'Pozdrav ne daje nikakav razlog za tezu.'],
      ],
    },
    {
      id: 'v-oblici', vrsta: 'razvrstaj', naslov: 'Slijedi li zaključak?', pokriva: SVE,
      q: 'Prosudi samo oblik svakoga argumenta, bez obzira na to slažeš li se s premisama.',
      skupine: ['valjan', 'nevaljan'],
      stavke: [
        ['Ako postoji samo tvar, duša nije netvarna. Postoji samo tvar. Dakle, duša nije netvarna.', 0, 'Potvrđuje se prethodni dio pogodbe (modus ponens).'],
        ['Ako je djelo dužnost, treba ga učiniti. Ovo djelo ne treba učiniti. Dakle, nije dužnost.', 0, 'Poriče se posljedični dio pogodbe (modus tollens).'],
        ['Ako je vlast tiranska, ima policiju. Ova vlast ima policiju. Dakle, tiranska je.', 1, 'Policiju može imati i vlast koja nije tiranska.'],
        ['Ako netko krade, čini zlo. Ivo ne krade. Dakle, Ivo ne čini zlo.', 1, 'Zlo se može činiti i na druge načine.'],
      ],
    },
    {
      id: 'v-koraci', vrsta: 'poredaj', naslov: 'Redoslijed rekonstrukcije', pokriva: SVE,
      q: 'Poredaj korake od prvoga čitanja do ocjene argumenta.',
      niz: ['Pročitaj odlomak i odredi pitanje o kojem je riječ.', 'Pronađi tvrdnju u koju te autor želi uvjeriti.', 'Izdvoji izrečene razloge i napiši ih jasnim rečenicama.', 'Dopuni prešutne premise dobrohotnim čitanjem.', 'Provjeri slijedi li zaključak i jesu li premise uvjerljive.'],
      exp: 'Prvo treba znati što se brani, zatim čime, pa dopuniti praznine. Ocjenjivati ima smisla tek kad je argument potpun.',
    },
    {
      id: 'v-mostovi', vrsta: 'razvrstaj', naslov: 'Koji most nedostaje?', pokriva: SVE,
      q: 'Svaku prešutnu premisu pridruži vrsti rasprave u kojoj bi poslužila.',
      skupine: ['o zbilji', 'o moralu', 'o politici'],
      stavke: [
        ['Sve što postoji zauzima neko mjesto u prostoru.', 0, 'Tvrdi nešto o tome što uopće postoji.'],
        ['Dopušteno je ono što nikomu ne nanosi štetu.', 1, 'Daje mjerilo ispravnoga postupanja.'],
        ['Vlast je opravdana samo ako na nju pristaju oni kojima upravlja.', 2, 'Govori o temelju opravdanosti vlasti.'],
        ['Ono što se može pojmiti odvojeno može i postojati odvojeno.', 0, 'Povezuje mišljenje s mogućnošću postojanja.'],
      ],
    },
    {
      id: 'v-zbilja', vrsta: 'otvoreni', naslov: 'Zamišljeni tekst o brojevima', pokriva: [META],
      q: 'Zamišljeni tekst: „Stvarno je samo ono što možeš dotaknuti. Broj sedam nitko nije dotaknuo. Zato broj sedam nije stvaran, koliko god ga spominjali.” Rekonstruiraj argument, ocijeni valjanost i ispitaj jednu premisu.',
      kriteriji: ['Točno su navedene obje premise i zaključak.', 'Utvrđeno je i obrazloženo da je argument valjan.', 'Izabrana je premisa ispitana razlogom ili protuprimjerom.'],
      ogledni: 'P1: Stvarno je samo ono što se može dotaknuti. P2: Broj sedam ne može se dotaknuti. Z: Broj sedam nije stvaran. Argument je valjan jer uz istinite premise zaključak mora biti istinit. Sporna je P1: tuđu misao ili zakon ne možemo dotaknuti, a ipak imaju učinke, pa dodirljivost nije očito mjerilo stvarnosti. Materijalist bi morao pokazati da se i oni svode na nešto tvarno.',
    },
    {
      id: 'v-etika', vrsta: 'otvoreni', naslov: 'Od opisa do dužnosti', pokriva: [ET],
      q: 'Netko tvrdi: „U prirodi jači pobjeđuje slabijega. Zato i među ljudima jači smiju činiti što žele.” Dopuni prešutnu premisu, procijeni je i reci kako bi na zaključak odgovorio jedan etički pristup.',
      kriteriji: ['Navedena je premisa koja povezuje opis prirode s dopuštenjem.', 'Premisa je ocijenjena obrazloženim prigovorom.', 'Jedan je etički pristup točno primijenjen na zaključak.'],
      ogledni: 'Prešutna premisa glasi: ono što se događa u prirodi smije se činiti i među ljudima. Sporna je jer iz opisa ne slijedi propis, a ljudi mogu promišljati i birati svoje postupke. Kantov pristup odbacio bi zaključak: pravilo „jači smiju sve” ne mogu razumno htjeti kao opći zakon, jer bi me jači mogao upotrijebiti kao puko sredstvo.',
    },
    {
      id: 'v-politika', vrsta: 'otvoreni', naslov: 'Zamišljeni proglas', pokriva: [POL],
      q: 'Zamišljeni proglas države Borovije: „Nered je najveće zlo. Samo vođa kojega nitko ne smije kritizirati može spriječiti nered. Dakle, kritiku treba zabraniti.” Raščlani argument i napadni jednu premisu s gledišta neke političke teorije.',
      kriteriji: ['Izdvojeni su zaključak i obje premise.', 'Jasno je pokazano koja se premisa osporava i zašto.', 'Prigovor je povezan s nekom političkom teorijom ili autorom.'],
      ogledni: 'P1: Nered je najveće zlo. P2: Nered može spriječiti samo vođa kojega se ne smije kritizirati. Z: Kritiku treba zabraniti. Osporavam P2. Lockeovski gledano, red jamče poznati zakoni, nepristrani suci i ograničena vlast; vođa bez kritike i sam može ugroziti život, slobodu i imovinu, pa izaziva nesigurnost umjesto da je ukloni.',
    },
    {
      id: 'v-dobrohotno', vrsta: 'otvoreni', naslov: 'Pošteno prije prigovora', pokriva: SVE,
      q: 'Netko kaže: „Zakoni trebaju štititi slabije, jer se jaki mogu zaštititi sami.” Predloži jednu preširoku i jednu dobrohotnu dopunu te objasni razliku.',
      kriteriji: ['Navedene su preširoka i dobrohotna dopuna.', 'Objašnjeno je zašto druga bolje služi ocjeni argumenta.'],
      ogledni: 'Preširoka dopuna: zakoni smiju štititi samo slabe, a jaki nemaju nikakva prava. Dobrohotna: zakoni trebaju pružiti posebnu zaštitu onima koji se ne mogu sami zaštititi. Druga povezuje razlog sa zaključkom, a ne pripisuje govorniku tvrdnju koju nije rekao i koja bi se lako srušila.',
    },
  ],

  kviz: [
    { q: 'Koja je rečenica u rekonstrukciji argumenta zaključak?', o: ['ona koja u tekstu uvijek stoji posljednja po redu', 'ona koju autor ostalim tvrdnjama nastoji opravdati', 'ona koja je u tekstu najduža i ima najviše stručnih riječi', 'ona s kojom se čitatelj na prvi pogled najviše slaže'], t: 1, pokriva: SVE, exp: 'Zaključak određuje njegova uloga, a ne mjesto ni duljina. Autor ga može iznijeti i u prvoj rečenici.' },
    { q: '„Led se otopio jer je temperatura porasla.” Zašto to obično nije argument?', o: ['U rečenici nema nijedne riječi koja bi označila razlog.', 'Svaka je tvrdnja o prirodi nužno izvan svake rasprave.', 'Rečenica ima samo jedan dio, pa nema ni uzroka ni ishoda.', 'Objašnjava uzrok onoga što se već uzima kao činjenica.'], t: 3, pokriva: [META], exp: 'Ne dokazuje se da se led otopio, nego se kaže zašto. Riječ „jer” ovdje uvodi objašnjenje.' },
    { q: '„Ta je kazna okrutna, pa je treba ukinuti.” Koja je premisa prešutna?', o: ['Okrutne kazne treba ukinuti iz pravnoga poretka.', 'Ono što država propisuje kao kaznu uvijek je i okrutno.', 'Kazne koje nisu okrutne nikada se ne smiju mijenjati.', 'Ljudi se boje kazne više nego ičega drugoga u životu.'], t: 0, pokriva: [ET, POL], exp: 'Most povezuje svojstvo „okrutna” sa zahtjevom za ukidanjem. Ostale dopune govore više ili mimo onoga što treba.' },
    { q: 'Što nalaže načelo dobrohotnosti?', o: ['Složi se s autorom čim njegov tekst zvuči uljudno.', 'Prešuti sve slabosti koje u autorovu tekstu nađeš.', 'Odaberi čitanje koje argument čini što razumnijim.', 'Zamijeni autorove premise onima koje ti više odgovaraju.'], t: 2, pokriva: SVE, exp: 'Dobrohotno čitanje nije slaganje. Ono osigurava da prigovor pogađa najbolju vjernu verziju argumenta.' },
    { q: 'Koja tvrdnja o valjanom deduktivnom argumentu vrijedi?', o: ['Zaključak mu može biti neistinit ako je neka premisa neistinita.', 'Sve su mu premise nužno istinite jer inače ne bi bio valjan.', 'Zaključak mu je samo vjerojatan i uz posve istinite premise.', 'Valjanost mu ovisi o tome koliko ljudi taj zaključak smatra istinitim.'], t: 0, pokriva: SVE, exp: 'Valjanost jamči samo prijenos istinitosti s premisa na zaključak, a ne da su premise istinite.' },
    { q: '„Ako je nešto slobodan čin, izabrano je. Ovaj je čin izabran. Dakle, slobodan je.” Gdje je pogreška?', o: ['Prva premisa nije pogodbena, pa se oblik ne može ispitati.', 'Zaključak ponavlja premisu, pa je riječ o kružnom dokazu.', 'Poreknut je prethodni dio pogodbe, pa zaključak nikako ne slijedi.', 'Potvrđen je posljedični dio, pa zaključak ne slijedi.'], t: 3, pokriva: [META, ET], exp: 'Izbor je naveden kao posljedica slobode, ne kao njezin dovoljan uvjet. Izbor pod prijetnjom primjerice ne mora biti slobodan.' },
    { q: 'Koji je prijelaz u Descartesovu argumentu za razliku uma i tijela najviše na udaru prigovora?', o: ['od toga da netko sanja do toga da se ujutro probudi', 'od toga da ljudi govore do toga da imaju zajednicu', 'od jasne pojmljivosti do mogućnosti odvojenosti', 'od toga da tijelo ima oblik do toga da ono ima i težinu'], t: 2, pokriva: [META], exp: 'Pitanje je jamči li ono što možemo jasno pojmiti i ono što doista može biti.' },
    { q: 'U čemu je srž Mooreova prigovora Millovoj analogiji?', o: ['„poželjno” ne znači što se može, nego što treba željeti', '„vidljivo” se ne može pripisati nijednom stvarnom predmetu koji postoji', 'ljudi zapravo nikada ništa ne žele, pa premisa otpada', 'sreća je nešto što se može vidjeti, a ne samo željeti'], t: 0, pokriva: [ET], exp: 'Prema Mooreu, analogija iskorištava sličan oblik riječi, iako one znače različite odnose.' },
    { q: 'Epikur tvrdi da nas se smrt ne tiče. Na kojoj premisi taj argument ponajviše počiva?', o: ['Smrt dolazi uvijek iznenada i bez ikakva upozorenja.', 'Dobro i zlo postoje samo u onome što netko osjeća.', 'Duša nakon smrti prelazi u neko drugo i bolje tijelo.', 'Ljudi se smrti boje jedino zato što ih od djetinjstva tako uče.'], t: 1, pokriva: [ET, META], exp: 'Ako mrtav ne osjeća, a zlo postoji samo u osjećanju, smrt mu nije zlo.' },
    { q: 'Gdje Locke nalazi nedostatak prirodnoga stanja?', o: ['u tome što ondje ne vrijedi nikakav moralni zakon', 'u tome što ljudi ondje nemaju razum ni jezik', 'u tome što nitko ondje ne može ništa posjedovati', 'u nedostatku poznatoga zakona i nepristranoga suca'], t: 3, pokriva: [POL], exp: 'Locke smatra da prirodni zakon vrijedi i prije države, ali mu je primjena nesigurna.' },
    { q: 'Hobbesovac i lockeovac slažu se da je vlast potrebna. Gdje se ponajprije razilaze?', o: ['u tome smije li ljudima uopće biti stalo do sigurnosti', 'u tome koliko vlast smije biti široka i tko je ograničava', 'u tome postoji li ikakva razlika između ljudi i stvari', 'u tome treba li pojam države uopće koristiti u raspravi'], t: 1, pokriva: [POL], exp: 'Iz zajedničkoga zaključka o potrebi vlasti ne slijedi isti zaključak o njezinim granicama.' },
    { q: 'Koji je odgovor najbolji prigovor nekom argumentu?', o: ['Ne sviđa mi se zaključak, pa argument smatram lošim.', 'Autor piše teško, pa njegove premise ne mogu biti točne.', 'Druga premisa ne vrijedi, a evo i primjera koji to pokazuje.', 'Mnogi misle drukčije, pa je zaključak sigurno pogrešan.'], t: 2, pokriva: SVE, exp: 'Dobar prigovor imenuje mjesto pogreške i daje razlog. Dojam i brojnost neistomišljenika to ne čine.' },
  ],

  sazetak: [
    ['Argument', 'Premise daju razlog za zaključak. Zaključak može stajati bilo gdje u tekstu, a objašnjenje uzroka nije isto što i opravdavanje tvrdnje.'],
    ['Skrivene pretpostavke', 'Traži most između pojmova u premisama i zaključku te ga dopuni dobrohotno, bez dodavanja suvišnoga.'],
    ['Ocjena', 'Odvoji valjanost od istinitosti premisa. Valjan argument s istinitim premisama pouzdan je.'],
    ['Zbilja', 'Kod teorija o umu i svijetu pazi na prijelaze: od pojmljivosti na mogućnost i od ovisnosti na istovjetnost.'],
    ['Moral', 'Isti zaključak može počivati na različitim načelima: poopćivosti, posljedicama ili vrlini.'],
    ['Politika', 'Raščlani opis stanja bez vlasti, ono što nedostaje, vodeću vrijednost i zaključak o granicama vlasti.'],
  ],

  kartice: [
    ['argument', 'skup tvrdnji u kojem premise pružaju razlog za zaključak'],
    ['premisa', 'tvrdnja koja u argumentu služi kao razlog'],
    ['zaključak', 'tvrdnja koja se premisama nastoji opravdati'],
    ['skrivena pretpostavka', 'neizrečena premisa potrebna da zaključak slijedi'],
    ['entimem', 'argument u kojem neki dio nije izrečen'],
    ['načelo dobrohotnosti', 'tumačenje argumenta u najrazumnijem obliku koji je vjeran tekstu'],
    ['valjanost', 'nemoguće je da premise budu istinite, a zaključak neistinit'],
    ['pouzdan argument', 'valjan argument čije su premise istinite'],
    ['induktivni argument', 'argument koji zaključak čini vjerojatnim, ali ga ne jamči'],
    ['modus ponens', 'ako A, onda B; A; dakle B'],
    ['modus tollens', 'ako A, onda B; nije B; dakle nije A'],
    ['jest i treba', 'iz samih opisa ne slijedi propis bez vrijednosne premise'],
    ['protuprimjer', 'slučaj koji pokazuje da opća premisa ili oblik zaključivanja ne vrijedi'],
  ],

  ciljevi: [
    ['Raščlanjujem teorije o zbilji na tezu, premise i pretpostavke te uspoređujem dualizam i materijalizam.', [META]],
    ['Raščlanjujem etičke pristupe prema načelu na kojem se temelje.', [ET]],
    ['Raščlanjujem političke teorije i nalazim premisu u kojoj se razilaze.', [POL]],
    ['Iz teksta izdvajam zaključak, premise i skrivene pretpostavke.', SVE],
    ['Razlikujem valjanost argumenta od istinitosti njegovih premisa.', SVE],
  ],
}

export default poglavlje
