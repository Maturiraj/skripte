// PIG-21 · Potrošači i odgovorno financijsko odlučivanje. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski. Propisi provjereni 26. 12. 2026.
const Z = ['PIG-11-002']

const poglavlje = {
  broj: 21,
  oznaka: 'PIG-21',
  naslov: 'Potrošači i odgovorno financijsko odlučivanje',
  uvod: 'Slušalice prestanu raditi nakon tri mjeseca, poslodavac kasni s plaćom, a banka ti nudi „povoljan” kredit. U sva tri slučaja imaš prava, ali ih moraš znati ostvariti. U ovom poglavlju učiš kome se obratiti, u kojem roku i kako planirati novac da do spora ili duga uopće ne dođe.',
  trajanje: '45 min',

  dijagnostika: [
    { q: 'Tko sudi i donosi obvezujuću presudu u sporu radnika i poslodavca?', o: ['pučki pravobranitelj', 'sud', 'sindikat', 'udruga za zaštitu potrošača'], t: 1, exp: 'Obvezujuću presudu donosi sud. Ostali mogu savjetovati, zastupati ili upozoravati.', lekcija: 'putevi' },
    { q: 'Što je kolektivni ugovor?', o: ['ugovor o radu jednoga radnika', 'ugovor o zajedničkom kupovanju', 'pisani dogovor o uvjetima rada za više radnika', 'popis pravila koji donosi sud'], t: 2, exp: 'Kolektivni ugovor sklapaju sindikati s poslodavcem ili udrugom poslodavaca.', lekcija: 'rad' },
    { q: 'Kupio si jaknu u trgovini i predomislio si se. Daje li ti zakon pravo na povrat samo zato?', o: ['Ne, to ovisi o pravilima trgovine.', 'Da, u roku od 14 dana.', 'Da, u roku od 30 dana.', 'Da, dok ne skineš etiketu.'], t: 0, exp: 'Zakonsko pravo na raskid bez razloga vrijedi za kupnju na daljinu i izvan poslovnih prostorija, ne za redovnu kupnju u trgovini.', lekcija: 'potrosac' },
    { q: 'U kojem roku trgovac mora odgovoriti na pisani prigovor potrošača?', o: ['8 dana', '30 dana', '60 dana', '15 dana'], t: 3, exp: 'Rok za pisani odgovor je 15 dana od zaprimanja prigovora.', lekcija: 'potrosac' },
    { q: 'Mjesečni prihod je 600 eura, a troškovi 640 eura. Što to znači?', o: ['Proračun je uravnotežen.', 'Postoji manjak od 40 eura.', 'Postoji višak od 40 eura.', 'Štednja iznosi 40 eura.'], t: 1, exp: 'Troškovi su veći od prihoda za 40 eura, pa je to manjak.', lekcija: 'proracun' },
  ],

  lekcije: [
    {
      id: 'putevi',
      naslov: 'Koja prava štitimo i kome se obraćamo',
      pokriva: Z,
      blokovi: [
        { p: '**Ekonomska prava** odnose se na rad, zaradu, vlasništvo i poduzetništvo. **Socijalna prava** štite dostojan život: zdravstvenu zaštitu, mirovinu, pomoć u slučaju bolesti, nezaposlenosti ili siromaštva. Jamče ih Ustav i zakoni. No pravo na papiru vrijedi malo ako ne znaš kako ga zaštititi.' },
        { tablica: { zaglavlje: ['Tko', 'Što može', 'Primjer'], redci: [
          ['sud', 'presudom obvezujuće rješava spor', 'tužba zbog neisplaćene plaće ili nezakonitog otkaza'],
          ['inspekcija (Državni inspektorat)', 'nadzire poštuju li se propisi i izriče mjere', 'inspekcija rada za rad na crno, tržišna inspekcija za trgovce'],
          ['pučki pravobranitelj', 'prima pritužbe na rad tijela vlasti i javnih službi; preporučuje i upozorava', 'nadležno tijelo nepravilno postupa s tvojim zahtjevom'],
          ['sindikat', 'savjetuje, pregovara, zastupa radnike i organizira štrajk', 'pregovori o plaćama'],
          ['udruga potrošača', 'savjetuje i pomaže potrošačima', 'pomoć pri sastavljanju prigovora'],
        ] } },
        { p: 'Za mnoga socijalna prava prvo podnosiš **zahtjev** nadležnoj ustanovi. Ona odlučuje rješenjem. Ako se ne slažeš, u pravilu možeš uložiti **žalbu**, a zatim tužbu upravnom sudu. Rok i postupak pišu u uputi o pravnom lijeku na kraju rješenja. Tko nema novca za odvjetnika, može pod zakonskim uvjetima dobiti **besplatnu pravnu pomoć**.' },
        { kljuc: ['Pravobranitelj nije sud', 'Pučki pravobranitelj je opunomoćenik Hrvatskoga sabora. **Ne donosi presude** i ne ukida sudske odluke. O predmetu koji je na sudu u pravilu ne postupa, osim kod nepotrebnog odugovlačenja ili očite zlouporabe ovlasti.'] },
        { primjer: {
          id: 'pr-put', pokriva: Z,
          q: 'Ivani je odbijen zahtjev za socijalnu naknadu, a smatra da ispunjava uvjete. Objasni kako može zaštititi svoje pravo.',
          koraci: ['Pročitati rješenje, osobito razlog odbijanja i uputu o pravnom lijeku.', 'U navedenom roku podnijeti žalbu i priložiti dokaze o prihodima i okolnostima.', 'Ako žalba bude odbijena, podnijeti tužbu upravnom sudu u roku iz upute.', 'Ako smatra da tijelo postupa nepravilno, može se pritužiti i pučkom pravobranitelju, ali to ne zamjenjuje žalbu.'],
          odgovor: 'Put je žalba, a zatim upravni spor. Pritužba pravobranitelju dodatna je zaštita i ne zaustavlja rokove za žalbu i tužbu.',
        } },
        { provjera: { q: 'Susjed radi bez prijave i ugovora. Koje tijelo nadzire takve povrede?', o: ['inspekcija rada', 'Ustavni sud', 'udruga potrošača', 'turistička zajednica'], t: 0, exp: 'Rad bez prijave nadzire inspekcija rada Državnog inspektorata.' } },
      ],
    },
    {
      id: 'rad',
      naslov: 'Prava na radu: sindikat, kolektivni ugovor i rokovi',
      pokriva: Z,
      blokovi: [
        { p: 'Ustav jamči zaposlenima pravo da osnivaju **sindikate**, da u njih stupaju i iz njih istupaju. Jamči i **pravo na štrajk**, koje se u nekim službama može zakonom ograničiti. Pojedini radnik ima malu pregovaračku moć. Zajedno imaju veću.' },
        { p: '**Kolektivni ugovor** pisani je dogovor sindikata s poslodavcem ili udrugom poslodavaca. Uređuje primjerice plaće, dodatke, dopuste i radne uvjete. Ako je isto pravo različito uređeno zakonom, kolektivnim ugovorom i ugovorom o radu, u pravilu se primjenjuje ono **najpovoljnije za radnika**.' },
        { tablica: { naslov: 'Put kad poslodavac povrijedi pravo iz radnog odnosa', zaglavlje: ['Korak', 'Rok'], redci: [
          ['pisani zahtjev poslodavcu za ostvarenje prava', '15 dana od dostave odluke ili saznanja za povredu'],
          ['poslodavac odlučuje hoće li udovoljiti', '15 dana od dostave zahtjeva'],
          ['tužba nadležnom sudu', 'daljnjih 15 dana'],
        ] } },
        { savjet: ['Iznimke', 'Za **novčana potraživanja** (npr. neisplaćenu plaću) i naknadu štete ne moraš se prije tužbe obraćati poslodavcu. Posebna pravila vrijede i za zaštitu dostojanstva radnika, a ako postoji mirno rješavanje spora, rok za tužbu teče od njegova završetka.'] },
        { primjer: {
          id: 'pr-rad', pokriva: Z,
          q: 'Marku je 2. ožujka dostavljena odluka kojom mu je uskraćen godišnji odmor na koji ima pravo. Objasni što treba učiniti.',
          koraci: ['Od dostave teče 15 dana, pa zahtjev poslodavcu treba predati najkasnije 17. ožujka.', 'Zahtjev napisati i sačuvati dokaz o predaji.', 'Poslodavac ima 15 dana da udovolji zahtjevu.', 'Ako ne udovolji, Marko u daljnjih 15 dana može tražiti zaštitu pred sudom. Savjet može dobiti od sindikata.'],
          odgovor: 'Prvo pisani zahtjev poslodavcu do 17. ožujka, a ako ne uspije, tužba sudu u zakonskom roku.',
        } },
        { greske: ['„Sindikat može presuditi u sporu.” Sindikat pomaže i zastupa, a presuđuje sud.', '„Kolektivni ugovor vrijedi samo za onoga tko ga je osobno potpisao.” Potpisuju ga predstavnici, a obvezuje širi krug radnika i poslodavaca.'] },
        { provjera: { q: 'Zakon jamči najmanje neko pravo, a kolektivni ugovor daje radniku više. Što se u pravilu primjenjuje?', o: ['samo zakonski minimum', 'ono što odabere poslodavac', 'povoljnije pravo iz kolektivnog ugovora', 'prosjek obaju prava'], t: 2, exp: 'Vrijedi načelo najpovoljnijega prava za radnika, ako zakon ne određuje drukčije.' } },
      ],
    },
    {
      id: 'potrosac',
      naslov: 'Zaštita potrošača: prigovor, raskid i neispravna roba',
      pokriva: Z,
      blokovi: [
        { p: '**Potrošač** je fizička osoba koja kupuje za privatne potrebe, a ne za posao. Trgovac zna više o proizvodu i ugovoru, pa zakon štiti potrošača. Glavni su propisi Zakon o zaštiti potrošača i, za neispravnu robu, Zakon o obveznim odnosima.' },
        { p: '**Pisani prigovor** možeš predati u poslovnim prostorijama, poslati poštom ili elektroničkom poštom. Trgovac mora potvrditi primitak i u roku od **15 dana** pisano odgovoriti te jasno reći prihvaća li prigovor. Kod javnih usluga (npr. opskrbe vodom) nakon toga možeš podnijeti **reklamaciju povjerenstvu**. Spor s trgovcem možeš rješavati i izvansudski ili na sudu.' },
        { p: 'Ako kupuješ **na daljinu** (npr. u web-trgovini) ili **izvan poslovnih prostorija** (npr. od trgovca na tvojim vratima), ugovor u pravilu možeš **jednostrano raskinuti u roku od 14 dana** bez navođenja razloga. Za robu rok teče od dana kad je preuzmeš, a za usluge od sklapanja ugovora. Trgovca moraš nedvosmisleno obavijestiti. Web-trgovina mora imati i funkciju za raskid ugovora. Robu vraćaš najkasnije 14 dana od te obavijesti, a izravni trošak povrata najčešće snosiš ti ako te trgovac na to upozorio. Trgovac vraća novac u roku od 14 dana, ali kod kupnje robe može pričekati dok je ne primi ili dok ne dokažeš da je poslana.' },
        { kljuc: ['Raskid nije uvijek moguć', 'Iznimke su, među ostalim, roba izrađena po tvojoj narudžbi, lako pokvarljiva roba, otpečaćeni higijenski proizvodi i otpečaćeni računalni programi ili snimke, te usluge smještaja, prijevoza robe ili zabave za određeni datum.'] },
        { p: '**Materijalni nedostatak** postoji, primjerice, kad stvar ne odgovara opisu, nije prikladna za uobičajenu uporabu ili nema svojstva koja razumno očekuješ. Prodavatelj odgovara za nedostatke koji se pokažu u roku od **dvije godine**. Ako se pokaže u prvoj godini, pretpostavlja se da je postojao već pri preuzimanju, osim ako prodavatelj dokaže suprotno ili to ne proizlazi iz naravi stvari ili nedostatka. Prodavatelja obavijesti u roku od **dva mjeseca** od otkrivanja. Kod rabljene stvari može se ugovoriti rok od godine dana.' },
        { tablica: { naslov: 'Što kupac može tražiti', zaglavlje: ['Redoslijed', 'Pravo'], redci: [
          ['prvo', 'popravak ili zamjena, besplatno i u razumnom roku; u pravilu biraš ti'],
          ['ako to ne uspije, prodavatelj odbije ili je nedostatak vrlo ozbiljan', 'sniženje cijene ili raskid ugovora (raskid ne kod neznatnog nedostatka)'],
          ['uz navedeno', 'naknada štete prema općim pravilima'],
        ] } },
        { savjet: ['Jamstvo nije isto što i odgovornost za nedostatke', 'Za materijalni nedostatak prodavatelj odgovara po zakonu. **Komercijalno jamstvo** dodatno je obećanje prodavatelja ili proizvođača i ne ukida zakonska prava. Izmjena zakona koja vrijedi od 9. prosinca 2026. donosi i to da se nakon popravka rok odgovornosti jednom produljuje za 12 mjeseci.'] },
        { primjer: {
          id: 'pr-slusalice', pokriva: Z,
          q: 'Petra je u trgovini kupila slušalice. Nakon pet mjeseci jedna strana utihne, a prodavač kaže: „Prošlo je 14 dana.” Objasni ima li Petra pravo.',
          koraci: ['14 dana je rok za raskid kod kupnje na daljinu ili izvan poslovnih prostorija, a ovdje je riječ o nedostatku.', 'Nedostatak se pokazao unutar dvije godine, i to u prvoj godini, pa se pretpostavlja da je postojao pri preuzimanju.', 'Petra treba u roku od dva mjeseca od otkrivanja obavijestiti prodavatelja, najbolje pisano, uz dokaz o kupnji.', 'Može tražiti popravak ili zamjenu. Na pisani prigovor trgovac mora odgovoriti u roku od 15 dana.'],
          odgovor: 'Petra ima prava po osnovi materijalnog nedostatka. Prodavačev odgovor miješa dva različita roka.',
        } },
        { provjera: { q: 'Koju kupnju u pravilu možeš raskinuti u roku od 14 dana bez razloga?', o: ['majicu kupljenu na blagajni', 'knjigu naručenu preko weba', 'tortu naručenu s tvojim imenom', 'svježe jagode iz web-trgovine'], t: 1, exp: 'Knjiga kupljena na daljinu nije iznimka. Torta po narudžbi i pokvarljive jagode jesu iznimke, a majica je kupljena u trgovini.' } },
      ],
    },
    {
      id: 'proracun',
      naslov: 'Osobni proračun i kredit',
      pokriva: Z,
      blokovi: [
        { p: '**Osobni proračun** plan je prihoda i rashoda za neko razdoblje, obično mjesec. **Fiksni** troškovi ponavljaju se u sličnom iznosu (stanarina, pretplata), a **promjenjivi** ovise o navikama (izlasci, odjeća). Razlika prihoda i rashoda pokazuje **višak** ili **manjak**. Od viška stvaraš pričuvu za neplanirane troškove.' },
        { p: '**Kredit** je novac koji vraćaš s troškovima. Ne gledaj samo ratu. **Kamata** je cijena posuđenog novca, a **efektivna kamatna stopa (EKS)** godišnjim postotkom obuhvaća kamatu i druge troškove kredita koji se u nju uračunavaju. Usporedive ponude zato uspoređuj po EKS-u i po **ukupnom iznosu** koji plaćaš. Od ugovora o potrošačkom kreditu u pravilu možeš **odustati u roku od 14 dana**, ali tada vraćaš posuđeni novac i kamatu za dane korištenja.' },
        { primjer: {
          id: 'pr-kredit', pokriva: Z,
          q: 'Luka ima mjesečni prihod 900 € i rashode 780 €. Razmišlja o kreditu od 1 200 € s 12 rata po 108 € i jednokratnom naknadom 24 €. Može li ga podnijeti i koliko kredit stoji?',
          koraci: ['Višak prije kredita: 900 − 780 = **120 €**.', 'Ukupno plaća: 12 · 108 + 24 = **1 320 €**.', 'Trošak kredita: 1 320 − 1 200 = **120 €**.', 'Višak nakon rate: 120 − 108 = **12 €**.'],
          odgovor: 'Kredit stoji 120 €. Rata gotovo potroši cijeli višak, pa bi svaki neplanirani trošak stvorio problem. Bolje je najprije štedjeti ili smanjiti rashode.',
        } },
        { savjet: ['Tri pitanja prije potpisa', 'Je li mi to doista potrebno? Koliko ću ukupno vratiti? Mogu li plaćati ratu i ako se prihod smanji ili dođe neplanirani trošak?'] },
        { provjera: { q: 'Dva kredita imaju jednak iznos i rok. Što je najkorisnije usporediti?', o: ['boju reklame', 'samo nominalnu kamatu', 'broj poslovnica', 'EKS i ukupni iznos za vraćanje'], t: 3, exp: 'Nominalna kamata ne obuhvaća sve troškove, a EKS i ukupni iznos pokazuju stvarnu cijenu.' } },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Ustav Republike Hrvatske; Zakon o zaštiti potrošača (NN 19/22, 59/23, 59/26); Zakon o obveznim odnosima (NN 35/05 do 69/26); Zakon o radu (NN 93/14 do 64/23); Zakon o pučkom pravobranitelju; Zakon o potrošačkim kreditima (NN 86/26). Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'vj-spor', vrsta: 'poredaj', naslov: 'Od povrede do suda', pokriva: Z,
      q: 'Poslodavac je odlukom povrijedio radnikovo nenovčano pravo. Poredaj korake.',
      niz: ['Radniku je dostavljena odluka.', 'Radnik u roku od 15 dana podnosi zahtjev poslodavcu.', 'Poslodavac u roku od 15 dana ne udovolji zahtjevu.', 'Radnik u daljnjih 15 dana tuži nadležnom sudu.', 'Sud donosi presudu.'],
      exp: 'Prije tužbe za zaštitu takvoga prava radnik mora tražiti ostvarenje od poslodavca. Tek zatim ide sudu, a presuda je obvezujuća.',
    },
    {
      id: 'vj-kome', vrsta: 'razvrstaj', naslov: 'Kome se obratiti', pokriva: Z,
      q: 'Svrstaj situaciju prema onome kome se ponajprije obraćaš.',
      skupine: ['inspekcija', 'sud', 'pučki pravobranitelj', 'sindikat'],
      stavke: [
        ['Želiš da se provjeri radi li lokal s neprijavljenim radnicima.', 0, 'Nadzor nad radom bez prijave obavlja inspekcija rada.'],
        ['Želiš presudu kojom će se poslodavcu naložiti isplata plaće.', 1, 'Obvezujuću odluku o novčanoj tražbini donosi sud.'],
        ['Tijelo lokalne vlasti mjesecima nepravilno postupa s tvojim zahtjevom.', 2, 'Pravobranitelj prima pritužbe na nezakonit ili nepravilan rad tijela vlasti.'],
        ['Radnici žele zajednički pregovarati o većim dodacima.', 3, 'Sindikat pregovara i sklapa kolektivne ugovore.'],
      ],
    },
    {
      id: 'vj-proracun', vrsta: 'racun', naslov: 'Proračun i cijena kredita', pokriva: Z,
      q: 'Ana mjesečno prima 800 €. Fiksni troškovi su 430 €, a promjenjivi 250 €. Nudi joj se kredit od 1 500 € uz 18 rata po 95 € i naknadu od 30 €. Izračunaj višak prije kredita, ukupni trošak kredita (razliku ukupno plaćenog i posuđenog) i stanje nakon plaćanja rate (manjak upiši s minusom).',
      polja: [['Višak prije kredita', 120, '€'], ['Trošak kredita', 240, '€'], ['Stanje nakon rate', 25, '€']],
      koraci: ['800 − 430 − 250 = 120 €', '18 · 95 + 30 = 1 740 €, pa je trošak 1 740 − 1 500 = 240 €', '120 − 95 = 25 €'],
      exp: 'Anin višak pokriva ratu, ali ostaje samo 25 € mjesečno za neplanirane troškove. Kredit je dodatno skuplji za 240 €.',
    },
    {
      id: 'vj-nedostatak', vrsta: 'razvrstaj', naslov: 'Koje pravo ili pravilo?', pokriva: Z,
      q: 'Svrstaj primjer prema pravilu koje se na njega odnosi.',
      skupine: ['raskid u 14 dana bez razloga', 'materijalni nedostatak', 'nema zakonskog prava na povrat bez razloga'],
      stavke: [
        ['Naručene tenisice preko weba jednostavno ti se ne sviđaju.', 0, 'Kupnja na daljinu daje pravo na raskid bez navođenja razloga.'],
        ['Novi mobitel nakon dva mjeseca sam se gasi.', 1, 'Stvar nema svojstva koja se razumno očekuju, pa je riječ o nedostatku.'],
        ['U trgovini kupljena ispravna košulja više ti se ne sviđa.', 2, 'Kupnja u poslovnim prostorijama ne daje zakonski raskid bez razloga.'],
        ['Naručio si šalicu s vlastitom fotografijom i predomislio se.', 2, 'Roba izrađena po specifikaciji potrošača iznimka je od prava na raskid.'],
      ],
    },
    {
      id: 'vj-prigovor', vrsta: 'otvoreni', naslov: 'Objasni zaštitu', pokriva: Z,
      q: 'Iz web-trgovine stiglo ti je sušilo za kosu koje se nakon tri tjedna pregrijava i gasi. Trgovac ne odgovara na telefon. Objasni kako možeš zaštititi svoja prava.',
      kriteriji: ['Prepoznaje materijalni nedostatak i obavijest u roku od dva mjeseca od otkrivanja.', 'Objašnjava pisani prigovor i rok od 15 dana za odgovor.', 'Navodi prava (popravak ili zamjena, zatim sniženje ili raskid) i daljnje puteve: izvansudsko rješavanje, sud, inspekciju ili udrugu potrošača.'],
      ogledni: 'Riječ je o materijalnom nedostatku jer se sušilo ne može uobičajeno koristiti. Rok od 14 dana za raskid bez razloga, koji teče od preuzimanja, vjerojatno je prošao, ali to ne utječe na prava zbog nedostatka. Poslat ću pisani prigovor elektroničkom poštom s računom i opisom kvara te zatražiti zamjenu. Trgovac mora odgovoriti u roku od 15 dana. Ako ne ukloni nedostatak, mogu tražiti sniženje cijene ili raskid. Pomoć mogu potražiti u udruzi potrošača, spor rješavati izvansudski ili na sudu, a kršenje propisa prijaviti tržišnoj inspekciji.',
    },
  ],

  kviz: [
    { q: 'Koje je pravo ponajprije socijalno?', o: ['pravo na osnivanje trgovačkog društva', 'pravo na zdravstvenu zaštitu', 'pravo na slobodnu prodaju vlastite imovine', 'pravo na slobodno ulaganje novca'], t: 1, pokriva: Z, exp: 'Zdravstvena zaštita štiti dostojan život, a ostala su prava vezana uz vlasništvo i poduzetništvo.' },
    { q: 'Što pučki pravobranitelj može učiniti?', o: ['poništiti pravomoćnu sudsku presudu', 'isplatiti zaostalu plaću radniku', 'uputiti tijelu vlasti preporuku ili upozorenje', 'kazniti bilo kojeg trgovca svojom sudskom presudom'], t: 2, pokriva: Z, exp: 'Pravobranitelj daje preporuke, mišljenja, prijedloge i upozorenja. Ne sudi i ne ukida presude.' },
    { q: 'Tko u pravilu sklapa kolektivni ugovor na strani radnika?', o: ['sindikat', 'sud', 'inspekcija rada', 'pravobranitelj'], t: 0, pokriva: Z, exp: 'Sindikat zastupa radnike u kolektivnom pregovaranju.' },
    { q: 'Koji rok ima radnik za zahtjev poslodavcu nakon dostave odluke kojom mu je povrijeđeno pravo?', o: ['8 dana', '30 dana', '60 dana', '15 dana'], t: 3, pokriva: Z, exp: 'Rok je 15 dana od dostave odluke ili saznanja za povredu prava.' },
    { q: 'Od kada teče rok od 14 dana za raskid kod web-kupnje jednoga komada robe?', o: ['od dana narudžbe na webu', 'od dana preuzimanja robe', 'od dana plaćanja karticom', 'od dana slanja iz skladišta'], t: 1, pokriva: Z, exp: 'Kod kupoprodaje rok teče od dana kad potrošač ili osoba koju je odredio preuzme robu.' },
    { q: 'Trgovac je zaprimio pisani prigovor. Što mora učiniti?', o: ['odgovoriti usmeno ako ga potrošač nazove', 'odgovoriti samo ako prihvaća prigovor', 'pisano odgovoriti u roku od 15 dana', 'pisano odgovoriti tek nakon inspekcije'], t: 2, pokriva: Z, exp: 'Odgovor je obvezan i kad trgovac prigovor odbija, i mora jasno reći smatra li ga osnovanim.' },
    { q: 'Što kupac u pravilu prvo traži zbog materijalnog nedostatka?', o: ['popravak ili zamjenu', 'trostruki povrat plaćene cijene', 'kaznu za prodavača', 'zatvaranje trgovine'], t: 0, pokriva: Z, exp: 'Sniženje cijene i raskid dolaze na red ako popravak ili zamjena ne uspiju ili u drugim zakonom određenim slučajevima.' },
    { q: 'Nedostatak se pokazao osam mjeseci nakon preuzimanja nove stvari. Što se u pravilu pretpostavlja?', o: ['Kupac je sam oštetio stvar.', 'Jamstvo je jedini put zaštite.', 'Rok za prigovor nedostatka je istekao.', 'Nedostatak je postojao pri preuzimanju.'], t: 3, pokriva: Z, exp: 'Za nedostatak u prvoj godini vrijedi ta pretpostavka, osim ako prodavatelj dokaže suprotno ili narav stvari upućuje drukčije.' },
    { q: 'Koji se ugovor u pravilu ne može raskinuti bez razloga u roku od 14 dana?', o: ['web-kupnja obične lampe', 'kupnja odijela šivanog po mjeri preko weba', 'web-kupnja neotvorene igre', 'kupnja knjige na kućnom pragu'], t: 1, pokriva: Z, exp: 'Roba izrađena po specifikaciji potrošača isključena je iz prava na raskid.' },
    { q: 'Prihod je 700 €, fiksni troškovi 400 €, a promjenjivi 220 €. Koliki je višak?', o: ['180 €', '300 €', '80 €', '480 €'], t: 2, pokriva: Z, exp: 'Višak je prihod umanjen za sve rashode: 700 − 400 − 220 = 80 €.' },
    { q: 'Što pokazuje efektivna kamatna stopa?', o: ['godišnju cijenu kredita s uračunanim troškovima', 'samo iznos prve mjesečne rate', 'ukupni mjesečni prihod dužnika', 'postotak prihoda koji dužnik štedi'], t: 0, pokriva: Z, exp: 'EKS izražava ukupne uračunane troškove kredita kao godišnji postotak i olakšava usporedbu ponuda.' },
    { q: 'Što je najrazumnije kad bi nova rata bila veća od mjesečnog viška?', o: ['uzeti još jedan kredit za ratu', 'prestati pratiti vlastite troškove', 'potpisati i nadati se većem prihodu', 'odgoditi kredit ili smanjiti rashode'], t: 3, pokriva: Z, exp: 'Rata veća od viška stvara manjak svakoga mjeseca i vodi u daljnje zaduživanje.' },
  ],

  kartice: [
    ['ekonomska prava', 'prava vezana uz rad, zaradu, vlasništvo i poduzetništvo'],
    ['socijalna prava', 'prava koja štite dostojan život, npr. zdravstvena zaštita i mirovina'],
    ['inspekcija', 'državni nadzor poštovanja propisa s ovlašću izricanja mjera'],
    ['pučki pravobranitelj', 'opunomoćenik Sabora za zaštitu prava; preporučuje i upozorava, ne sudi'],
    ['sindikat', 'udruženje radnika za zaštitu njihovih gospodarskih i socijalnih interesa'],
    ['kolektivni ugovor', 'pisani dogovor o uvjetima rada između sindikata i poslodavaca'],
    ['potrošač', 'fizička osoba koja kupuje izvan svoje poslovne djelatnosti'],
    ['pisani prigovor', 'pisano nezadovoljstvo trgovcu; odgovor u roku od 15 dana'],
    ['jednostrani raskid', 'kod kupnje na daljinu ili izvan prostorija u pravilu 14 dana bez razloga'],
    ['materijalni nedostatak', 'neusklađenost stvari s ugovorenim ili razumno očekivanim svojstvima'],
    ['osobni proračun', 'plan prihoda i rashoda za određeno razdoblje'],
    ['EKS', 'efektivna kamatna stopa: godišnji postotak koji pokazuje cijenu kredita s troškovima'],
  ],

  sazetak: [
    ['Putevi zaštite', '**Sud** presuđuje, **inspekcija** nadzire, **pučki pravobranitelj** preporučuje i upozorava, a za socijalna prava često vrijedi put zahtjev, žalba, upravni sud.'],
    ['Rad', 'Sindikati i kolektivni ugovori jačaju radnike. Kod povrede prava: zahtjev poslodavcu u **15 dana**, zatim sud. Novčane tražbine ne traže prethodni zahtjev.'],
    ['Prigovor', 'Pisani odgovor trgovca u **15 dana**.'],
    ['Raskid', 'Na daljinu i izvan poslovnih prostorija u pravilu **14 dana** bez razloga, uz iznimke.'],
    ['Nedostatak', 'Odgovornost **dvije godine**, obavijest u **dva mjeseca**; popravak ili zamjena, zatim sniženje ili raskid.'],
    ['Novac', 'Proračun pokazuje višak ili manjak. Kredite uspoređuj po **EKS-u** i ukupnom iznosu.'],
  ],

  ciljevi: [
    ['Objašnjavam ulogu suda, inspekcije i pučkog pravobranitelja u zaštiti prava.', Z],
    ['Objašnjavam kako sindikati i kolektivni ugovori štite radnike.', Z],
    ['Objašnjavam pisani prigovor, raskid ugovora i prava zbog materijalnog nedostatka.', Z],
    ['Planiram proračun i procjenjujem cijenu i rizik kredita.', Z],
  ],

  provjera: {
    datum: '2026-12-26',
    izvori: [
      ['Ustav Republike Hrvatske', 'https://www.zakon.hr/z/94/Ustav-Republike-Hrvatske'],
      ['Zakon o zaštiti potrošača', 'https://www.zakon.hr/z/193/Zakon-o-za%C5%A1titi-potro%C5%A1a%C4%8Da'],
      ['Zakon o obveznim odnosima', 'https://www.zakon.hr/z/75/Zakon-o-obveznim-odnosima'],
      ['Zakon o radu', 'https://www.zakon.hr/z/307/Zakon-o-radu'],
      ['Zakon o pučkom pravobranitelju', 'https://www.zakon.hr/z/128/Zakon-o-pu%C4%8Dkom-pravobranitelju'],
      ['Zakon o potrošačkim kreditima (NN 86/26)', 'https://narodne-novine.nn.hr/eli/sluzbeni/2026/86/1071/pdf'],
    ],
  },
}

export default poglavlje
