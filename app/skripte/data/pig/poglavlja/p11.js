// PIG-11 · Poduzetništvo i konkurencija. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski. Poduzetnici i iznosi u primjerima su izmišljeni.
const poglavlje = {
  broj: 11,
  oznaka: 'PIG-11',
  naslov: 'Poduzetništvo i konkurencija',
  uvod: 'Imaš ideju: sok od jabuka iz bakina voćnjaka, popravak bicikala ili aplikaciju za instrukcije. Od ideje do zarade treba upoznati kupce, nadmašiti druge i preživjeti rizik. U ovom poglavlju učiš opisati dijelove poduzetničkoga pothvata, prepoznati oblik tržišta i izračunati koliko moraš prodati da ne budeš u gubitku.',
  trajanje: '45 min',

  dijagnostika: [
    { q: 'Što je najvažnije obilježje poduzetnika?', o: ['ima stalnu plaću i siguran posao', 'povezuje resurse i preuzima rizik', 'nikada ne ulaže vlastiti novac', 'određuje zakone za svoje tržište'], t: 1, exp: 'Poduzetnik povezuje rad, kapital i druge resurse u pothvat i snosi mogućnost neuspjeha.', lekcija: 'pothvat' },
    { q: 'Što od navedenoga pripada marketingu?', o: ['samo plaćeni oglasi na internetu', 'samo vođenje poslovnih knjiga', 'istraživanje što kupci žele', 'isključivo dostava gotove robe'], t: 2, exp: 'Marketing počinje prije oglasa: od upoznavanja kupaca i njihovih potreba.', lekcija: 'marketing' },
    { q: 'Na tržištu postoji samo jedan prodavatelj proizvoda bez bliske zamjene. To je', o: ['oligopol.', 'savršena konkurencija.', 'monopolistička konkurencija.', 'monopol.'], t: 3, exp: 'Kod monopola jedan prodavatelj drži cijelu ponudu.', lekcija: 'trzista' },
    { q: 'Što su fiksni troškovi?', o: ['troškovi koji se kratkoročno ne mijenjaju s količinom', 'troškovi koji rastu sa svakim novim proizvodom', 'novac koji poduzetnik zaradi nakon prodaje', 'troškovi koji postoje samo kad nema prodaje'], t: 0, exp: 'Primjer je mjesečni najam: plaćaš ga prodao deset ili tisuću komada.', lekcija: 'rizik' },
    { q: 'Što znači da je poduzeće konkurentno?', o: ['Jedino je na tržištu.', 'Uspijeva pridobiti i zadržati kupce uz druge ponuđače.', 'Uvijek ima najnižu cijenu.', 'Ne mora mijenjati svoju ponudu.'], t: 1, exp: 'Konkurentnost se može temeljiti na cijeni, ali i na kvaliteti, brzini ili posebnosti.', lekcija: 'trzista' },
  ],

  lekcije: [
    {
      id: 'pothvat',
      naslov: 'Od ideje do pothvata',
      pokriva: ['PIG-10-008'],
      blokovi: [
        { p: '**Poduzetnički pothvat** je organiziran pokušaj da se ideja pretvori u proizvod ili uslugu koju netko želi platiti. **Poduzetnik** ili poduzetnica pritom povezuje resurse, donosi odluke i preuzima rizik. Cilj je najčešće dobit, ali pothvat može imati i društveni cilj, na primjer zapošljavanje teže zapošljivih osoba.' },
        { p: 'Dobra ideja polazi od **problema ili potrebe**. „Volim kolače” još nije poslovna ideja. „U mojem mjestu nitko ne peče kolače bez glutena po narudžbi” već opisuje prazninu na tržištu koju vrijedi provjeriti.' },
        { p: '**Inovativnost** je uvođenje nečega novoga ili bitno boljega što ima korist za korisnika. Ne mora biti veliki izum. Novost može biti **proizvod** (kruh od drukčijeg brašna), **proces** (brža priprema narudžbi), **način prodaje** (pretplata na tjednu košaru povrća) ili **organizacija rada**. Izume i znakove moguće je zaštititi, primjerice patentom ili žigom. U Hrvatskoj je za to nadležan Državni zavod za intelektualno vlasništvo.' },
        { tablica: { naslov: 'Što sadrži jednostavan poslovni plan', zaglavlje: ['Dio', 'Pitanje na koje odgovara'], redci: [
          ['ideja i proizvod', 'Što nudimo i koji problem rješavamo?'],
          ['tržište i konkurencija', 'Tko kupuje i tko već nudi nešto slično?'],
          ['marketing', 'Kako ćemo doći do kupaca i po kojoj cijeni?'],
          ['organizacija', 'Tko radi što i koji su resursi potrebni?'],
          ['financije', 'Koliko treba novca, koliki su troškovi i prihodi?'],
          ['rizici', 'Što može poći po zlu i što ćemo tada učiniti?'],
        ] } },
        { kljuc: ['Aspekti pothvata', '**Ideja i inovativnost → tržište i marketing → konkurentnost → financije → rizik.** Dijelovi ovise jedan o drugome: skuplja sirovina mijenja cijenu, a cijena mijenja krug kupaca.'] },
        { primjer: {
          id: 'pr-pothvat', pokriva: ['PIG-10-008'],
          q: 'Maturant želi popravljati bicikle u dvorištu svoje zgrade u Osijeku. Opiši tri aspekta toga pothvata.',
          koraci: ['**Potreba i tržište:** mnogi voze bicikl, a sitni kvarovi ne smiju dugo čekati. Treba provjeriti koliko je servisa u blizini.', '**Konkurentnost i inovativnost:** može preuzeti bicikl na kućnom pragu i vratiti ga isti dan.', '**Rizik:** zimi je posla manje, a loš popravak može izazvati štetu i narušiti ugled.'],
          odgovor: 'Pothvat odgovara na stvarnu potrebu, razlikuje se preuzimanjem na kućnom pragu, a mora računati na sezonski pad i odgovornost za kvalitetu. Prije početka treba provjeriti i koje uvjete propisi traže za takvu djelatnost.',
        } },
        { provjera: { q: 'Koji je primjer inovacije procesa?', o: ['pekara uvede novu vrstu peciva', 'pekara promijeni boju natpisa', 'pekara novom organizacijom peći skrati pripremu', 'pekara otvori profil na mreži'], t: 2, exp: 'Inovacija procesa mijenja način na koji se nešto proizvodi ili isporučuje, ovdje brzinu pripreme.' } },
      ],
    },
    {
      id: 'marketing',
      naslov: 'Marketing: tko kupuje i zašto baš od tebe',
      pokriva: ['PIG-10-008'],
      blokovi: [
        { p: '**Marketing** su aktivnosti kojima otkrivaš što kupci trebaju, oblikuješ ponudu i dovodiš je do njih. Reklama je samo jedan njegov dio.' },
        { p: 'Prvi je korak **istraživanje tržišta**: anketa, razgovor s mogućim kupcima, probna prodaja i pregled ponude drugih. Zatim biraš **ciljnu skupinu**, to jest kupce kojima se ponajprije obraćaš. „Svi” nisu korisna ciljna skupina jer učenik i hotel ne traže isto.' },
        { tablica: { naslov: 'Marketinški splet (4 P)', zaglavlje: ['Element', 'Pitanje', 'Primjer: domaći sok'], redci: [
          ['proizvod (product)', 'Što nudimo?', 'mutni sok od jabuka, boca od 1 l'],
          ['cijena (price)', 'Koliko kupac plaća?', 'cijena po boci i popust na kutiju'],
          ['distribucija (place)', 'Gdje i kako se kupuje?', 'tržnica, dostava, mala trgovina'],
          ['promocija (promotion)', 'Kako kupci doznaju i zašto da kupe?', 'kušanje na tržnici, objave, letak'],
        ] } },
        { p: '**Brend** je prepoznatljiv identitet: ime, znak i ono što kupci očekuju kad ih vide. Povjerenje se gradi iskustvom. Oglas koji obećava više nego što proizvod daje kratkoročno privlači, a dugoročno odbija. Zavaravajuće oglašavanje protivno je i pravilima o zaštiti potrošača.' },
        { savjet: ['Cijena nije samo trošak plus zarada', 'Pri određivanju cijene gledaj **troškove**, **cijene konkurencije** i **koliko kupci vrijednost doista cijene**. Cijena ispod troška po komadu donosi veći gubitak što više prodaješ.'] },
        { primjer: {
          id: 'pr-marketing', pokriva: ['PIG-10-008'],
          q: 'Učenička zadruga prodaje sapune s lavandom s Hvara. Opiši mogući marketinški splet za turiste.',
          koraci: ['**Proizvod:** mali sapun koji stane u kovčeg, s oznakom podrijetla sastojaka.', '**Cijena:** pristupačna za suvenir i viša od troška izrade po komadu, uz sniženje za tri komada.', '**Distribucija:** štand na rivi i dogovor s obližnjim smještajima.', '**Promocija:** miris na štandu i kratka priča o izradi na više jezika.'],
          odgovor: 'Sva četiri elementa prilagođena su istoj ciljnoj skupini: turistima koji žele mali, lako prenosiv i lokalan dar.',
        } },
        { greske: ['„Marketing je isto što i reklama.” Reklama pripada promociji, a marketing obuhvaća i proizvod, cijenu i distribuciju.', '„Dobar proizvod prodaje se sam.” Kupac najprije mora za njega doznati i moći ga kupiti.'] },
        { provjera: { q: 'Zadruga odluči sapune prodavati i preko interneta. Koji element spleta mijenja?', o: ['distribuciju', 'proizvod', 'cijenu', 'ciljnu dobit'], t: 0, exp: 'Distribucija odgovara na pitanje gdje i kako kupac dolazi do proizvoda.' } },
      ],
    },
    {
      id: 'trzista',
      naslov: 'Konkurentnost i oblici tržišta',
      pokriva: ['PIG-10-008'],
      blokovi: [
        { p: '**Konkurencija** je nadmetanje ponuđača za iste kupce. **Konkurentnost** je sposobnost da u tom nadmetanju uspiješ: nižom cijenom uz niže troškove, boljom kvalitetom, bržom uslugom ili nečim po čemu se razlikuješ.' },
        { p: 'Koliko poduzetnik može utjecati na cijenu, ovisi o **obliku tržišta**. Gledamo broj prodavatelja, sličnost proizvoda i to koliko je lako ući na tržište.' },
        { tablica: { naslov: 'Četiri oblika tržišta prema strani ponude', zaglavlje: ['Oblik', 'Prodavatelji i proizvod', 'Ulazak i utjecaj na cijenu', 'Primjer'], redci: [
          ['savršena konkurencija', 'vrlo mnogo; jednak proizvod', 'slobodan ulazak; pojedinac ne utječe na cijenu', 'model; približno tržište standardne pšenice'],
          ['monopolistička konkurencija', 'mnogo; slični, ali različiti proizvodi', 'ulazak razmjerno lak; mali utjecaj', 'kafići, frizerski saloni'],
          ['oligopol', 'nekoliko velikih; sličan ili različit proizvod', 'ulazak težak; znatan utjecaj, paze jedni na druge', 'mobilne telekomunikacije'],
          ['monopol', 'jedan; nema bliske zamjene', 'ulazak zapriječen; velik utjecaj', 'vodovodna mreža u nekom mjestu'],
        ] } },
        { p: '**Savršena konkurencija** teorijski je model: pretpostavlja i da su svi dobro obaviješteni. U stvarnosti joj se neka tržišta samo približavaju. **Monopolist** ima velik, ali ne neograničen utjecaj: ako previše digne cijenu, kupci kupuju manje. Kad bi gradnja druge, usporedne mreže bila preskupa, govorimo o **prirodnom monopolu**, a cijene i uvjete tada obično uređuje ili nadzire javna vlast.' },
        { p: 'Tržišno natjecanje štiti zakon. **Zakon o zaštiti tržišnog natjecanja** zabranjuje sporazume koji narušavaju natjecanje, na primjer dogovor o cijenama (**kartel**). Zabranjuje i **zlouporabu vladajućeg položaja**. Sam velik udio na tržištu nije zabranjen, nego njegova zlouporaba. Zakon provodi **Agencija za zaštitu tržišnog natjecanja (AZTN)**.' },
        { kljuc: ['Dva slična naziva', '**Monopol**: jedan prodavatelj. **Monopolistička konkurencija**: mnogo prodavatelja, a svaki ima malen „monopol” samo na svoju posebnost, na primjer na svoj ambijent ili recept.'] },
        { primjer: {
          id: 'pr-trzista', pokriva: ['PIG-10-008'],
          q: 'U gradu radi četrdeset pizzerija s različitim receptima i ambijentom. Odredi oblik tržišta i predloži kako nova pizzerija može biti konkurentna.',
          koraci: ['Prodavatelja je mnogo.', 'Proizvodi su slični, ali nisu jednaki, a ulazak je razmjerno lak.', 'To je **monopolistička konkurencija**, pa je ključno razlikovanje od drugih.', 'Primjer razlikovanja: tijesto od lokalnoga brašna i kasna dostava blizu studentskog doma.'],
          odgovor: 'Riječ je o monopolističkoj konkurenciji. Nova pizzerija treba jasnu posebnost za odabranu ciljnu skupinu, a ne samo nižu cijenu.',
        } },
        { provjera: { q: 'Tri velika prodavatelja tajno dogovore istu cijenu. Što je to?', o: ['prirodni monopol', 'savršena konkurencija', 'dopuštena promocija', 'zabranjeni sporazum (kartel)'], t: 3, exp: 'Dogovorom o cijeni prodavatelji uklanjaju međusobno natjecanje na štetu kupaca.' } },
      ],
    },
    {
      id: 'rizik',
      naslov: 'Rizik i točka pokrića',
      pokriva: ['PIG-10-008'],
      blokovi: [
        { p: '**Rizik** je mogućnost da ishod bude lošiji od očekivanoga. Može biti **tržišni** (slaba potražnja, novi konkurent), **financijski** (ponestane novca za račune), **proizvodni** (kvar, kašnjenje sirovina), **pravni** (propust obveze) ili **prirodni** (tuča uništi urod).' },
        { p: 'Rizik se ne može posve ukloniti, ali se njime može upravljati: istraživanjem tržišta, probnom prodajom u malom, pričuvom novca, osiguranjem, s više dobavljača i kupaca.' },
        { p: '**Fiksni troškovi** kratkoročno ne ovise o količini, na primjer najam. **Varijabilni troškovi** rastu s količinom, na primjer sirovina i ambalaža. **Prihod** je cijena pomnožena s prodanom količinom. **Dobit** je prihod umanjen za ukupne troškove, a ako je rezultat negativan, to je **gubitak**.' },
        { kljuc: ['Točka pokrića', 'Količina pri kojoj je prihod jednak ukupnim troškovima, pa nema ni dobiti ni gubitka. **Q = fiksni troškovi : (cijena po komadu − varijabilni trošak po komadu)**. Razlika u zagradi je **doprinos pokrića**: iznos kojim svaki prodani komad pokriva fiksne troškove.'] },
        { primjer: {
          id: 'pr-pokrice', pokriva: ['PIG-10-008'],
          q: 'Mjesečni fiksni troškovi male radionice svijeća iznose 1200 €. Svijeća se prodaje za 9 €, a varijabilni trošak po komadu je 4 €. Kolika je točka pokrića?',
          koraci: ['Doprinos pokrića po komadu: 9 − 4 = 5 €.', 'Točka pokrića: 1200 : 5 = 240 komada.', 'Provjera: prihod 240 · 9 = 2160 €, a troškovi 1200 + 240 · 4 = 2160 €.'],
          odgovor: 'Radionica mora prodati 240 svijeća mjesečno. Svaka sljedeća donosi 5 € dobiti.',
        } },
        { savjet: ['Što račun pretpostavlja', 'Račun vrijedi uz stalnu cijenu i stalan trošak po komadu i ako se sve proizvedeno proda. Zaokruži rezultat **naviše** ako nije cijeli broj. Točka pokrića ne jamči da će kupaca biti dovoljno.'] },
        { provjera: { q: 'Što se događa s točkom pokrića ako najam poraste, a sve ostalo ostane isto?', o: ['Spušta se.', 'Raste.', 'Ne mijenja se.', 'Postaje nula.'], t: 1, exp: 'Veće fiksne troškove treba pokriti istim doprinosom po komadu, pa treba prodati više.' } },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Zakon o zaštiti tržišnog natjecanja (NN 79/09, s kasnijim izmjenama), Državni zavod za intelektualno vlasništvo. Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-koraci', vrsta: 'poredaj', naslov: 'Od potrebe do prodaje', pokriva: ['PIG-10-008'],
      q: 'Poredaj korake opreznoga pokretanja pothvata.',
      niz: ['uočiti potrebu ili problem kupaca', 'istražiti tržište i konkurenciju', 'izraditi poslovni plan s troškovima i rizicima', 'napraviti probnu seriju i prikupiti mišljenja', 'popraviti ponudu i krenuti u širu prodaju'],
      exp: 'Najprije provjeravaš postoji li potreba i tko je već zadovoljava. Zatim planiraš, isprobaš u malom i tek onda širiš posao, čime smanjuješ rizik. U praksi se na raniji korak često vraća.',
    },
    {
      id: 'v-splet', vrsta: 'razvrstaj', naslov: 'Koji je to P?', pokriva: ['PIG-10-008'],
      q: 'Pekara uvodi kruh s bučinim sjemenkama. Svaku odluku svrstaj u element marketinškoga spleta.',
      skupine: ['proizvod', 'cijena', 'distribucija', 'promocija'],
      stavke: [
        ['štruca će biti manja i s više sjemenki', 0, 'Mijenjaju se svojstva onoga što se nudi.'],
        ['drugi kruh u istoj kupnji bit će jeftiniji', 1, 'Popust mijenja iznos koji kupac plaća.'],
        ['kruh će se dostavljati i u školsku kantinu', 2, 'Određuje se gdje kruh dolazi do kupca.'],
        ['subotom će se ispred pekare nuditi kušanje', 3, 'Kušanjem kupci doznaju za proizvod i dobivaju razlog za kupnju.'],
        ['uvodi se pakiranje narezano na kriške', 0, 'Oblik i pakiranje dio su proizvoda.'],
      ],
    },
    {
      id: 'v-trzista', vrsta: 'razvrstaj', naslov: 'Prepoznaj oblik tržišta', pokriva: ['PIG-10-008'],
      q: 'Svakom opisu zamišljenoga tržišta pridruži oblik.',
      skupine: ['savršena konkurencija', 'monopolistička konkurencija', 'oligopol', 'monopol'],
      stavke: [
        ['tisuće proizvođača nudi potpuno jednako žito i nijedan ne utječe na cijenu', 0, 'Mnogo prodavatelja i jednak proizvod.'],
        ['mnogo frizera nudi slične usluge, svaki sa svojim stilom', 1, 'Mnogo ponuđača i razlikovanje proizvoda.'],
        ['tri velike tvrtke drže gotovo cijelo tržište i prate poteze jedna druge', 2, 'Nekoliko velikih prodavatelja međusobno je ovisno.'],
        ['jedino poduzeće upravlja plinskom mrežom na nekom području', 3, 'Jedan ponuđač i vrlo težak ulazak drugih.'],
        ['mnogo pekarnica razlikuje se receptima i lokacijom', 1, 'Proizvodi su slični, ali nisu jednaki.'],
      ],
    },
    {
      id: 'v-pokrice', vrsta: 'racun', naslov: 'Isplati li se štand s limunadom?', pokriva: ['PIG-10-008'],
      q: 'Fiksni troškovi štanda za sezonu iznose 450 €. Čaša limunade prodaje se za 2,50 €, a varijabilni trošak po čaši je 0,70 €. Izračunaj doprinos pokrića po čaši, točku pokrića i dobit ako se proda 600 čaša.',
      polja: [['doprinos po čaši', 1.8, '€'], ['točka pokrića', 250, 'čaša'], ['dobit za 600 čaša', 630, '€']],
      koraci: ['Doprinos: 2,50 − 0,70 = 1,80 €.', 'Točka pokrića: 450 : 1,80 = 250 čaša.', 'Dobit: 600 · 1,80 − 450 = 1080 − 450 = 630 €.'],
      exp: 'Prvih 250 čaša pokriva fiksne troškove. Svaka od preostalih 350 čaša donosi 1,80 € dobiti: 350 · 1,80 = 630 €.',
    },
    {
      id: 'v-opis', vrsta: 'otvoreni', naslov: 'Opiši svoj pothvat', pokriva: ['PIG-10-008'],
      q: 'Prijateljica želi u Varaždinu pokrenuti uslugu šetanja pasa. Opiši četiri aspekta pothvata: marketing, inovativnost, konkurentnost i rizik.',
      kriteriji: ['za marketing opisuje ciljnu skupinu i barem jedan element spleta', 'za inovativnost predlaže novost koja ima korist za korisnika', 'za konkurentnost objašnjava po čemu je usluga bolja ili drukčija od drugih', 'za rizik navodi konkretnu opasnost i način da se ublaži'],
      ogledni: 'Ciljna su skupina zaposleni vlasnici pasa, a usluga se promovira preko veterinarskih ambulanti i letaka u kvartu. Novost je kratka poruka s fotografijom i rutom nakon svake šetnje. Konkurentnost gradi točnošću i malim skupinama pasa. Rizik je ozljeda ili bijeg psa: smanjuje ga probni susret, sigurna oprema, pisani dogovor i provjera mogućnosti osiguranja.',
    },
  ],

  kviz: [
    { q: 'Koja rečenica najbolje opisuje poduzetnički pothvat?', o: ['svaki posao u kojem se prima redovita plaća', 'pokušaj da se ideja pretvori u ponudu uz preuzimanje rizika', 'ulaganje ušteđenoga novca koje uvijek i bez iznimke donosi sigurnu zaradu', 'kupnja robe isključivo za vlastite potrebe'], t: 1, pokriva: ['PIG-10-008'], exp: 'Pothvat povezuje ideju, resurse i tržište, a uspjeh nije zajamčen.' },
    { q: 'Voćar uvede tjednu pretplatu na košaru voća s dostavom. Koja je to novost ponajprije?', o: ['novost u načinu prodaje', 'novost u sorti uzgojenoga voća', 'novost u zakonskom obliku tvrtke', 'novost u računanju poreza'], t: 0, pokriva: ['PIG-10-008'], exp: 'Voće je isto, a mijenja se način na koji ga kupac naručuje i dobiva.' },
    { q: 'Zašto se provodi istraživanje tržišta prije ulaganja?', o: ['da bi se prije početka posve uklonila svaka mogućnost kasnijega gubitka', 'da bi se konkurentima zabranio ulazak', 'da bi se provjerile potrebe kupaca i postojeća ponuda', 'da bi se izbjeglo računanje troškova'], t: 2, pokriva: ['PIG-10-008'], exp: 'Istraživanje smanjuje neizvjesnost, ali je ne uklanja.' },
    { q: 'Što pripada distribuciji u marketinškom spletu?', o: ['visina popusta za stalne kupce', 'okus i sastav novoga napitka', 'sadržaj i trajanje oglasa koji se emitira na lokalnom radiju', 'izbor trgovina u kojima se napitak prodaje'], t: 3, pokriva: ['PIG-10-008'], exp: 'Distribucija određuje put proizvoda do kupca i mjesto kupnje.' },
    { q: 'Po čemu se monopolistička konkurencija razlikuje od savršene?', o: ['Postoji samo jedan prodavatelj.', 'Proizvodi se međusobno razlikuju.', 'Na to tržište novi prodavatelji ne mogu ući.', 'Nema nikakve konkurencije.'], t: 1, pokriva: ['PIG-10-008'], exp: 'Oba oblika imaju mnogo prodavatelja, no u monopolističkoj konkurenciji ponuda nije jednaka.' },
    { q: 'Što obilježava oligopol?', o: ['nekoliko velikih prodavatelja koji paze na poteze drugih', 'vrlo mnogo malih prodavatelja istoga proizvoda', 'jedan jedini prodavatelj proizvoda za koji kupci nemaju bližu zamjenu', 'jedan kupac i mnogo malih prodavatelja'], t: 0, pokriva: ['PIG-10-008'], exp: 'Kad ih je malo, odluka jednoga o cijeni ili ponudi osjetno pogađa druge.' },
    { q: 'Poduzetnik ima vladajući položaj na tržištu. Što je prema zakonu zabranjeno?', o: ['svako povećanje broja kupaca', 'samo postojanje velikoga tržišnog udjela', 'zlouporaba toga položaja', 'ulaganje u bolji proizvod'], t: 2, pokriva: ['PIG-10-008'], exp: 'Vladajući položaj sam po sebi nije zabranjen. Zabranjeno ga je zloupotrijebiti, primjerice nametanjem nepravednih uvjeta.' },
    { q: 'Koji od ovih troškova u radionici keramike najčešće smatramo varijabilnim?', o: ['mjesečni najam prostora', 'godišnju premiju osiguranja', 'mjesečnu pretplatu na program', 'glinu za svaku novu šalicu'], t: 3, pokriva: ['PIG-10-008'], exp: 'Potrošnja gline raste s brojem izrađenih šalica.' },
    { q: 'Fiksni su troškovi 900 €, cijena je 15 €, a varijabilni trošak 9 € po komadu. Točka pokrića je', o: ['60 komada.', '100 komada.', '150 komada.', '37,5 komada.'], t: 2, pokriva: ['PIG-10-008'], exp: 'Doprinos je 15 − 9 = 6 €, a 900 : 6 = 150 komada.' },
    { q: 'Cvjećarka nabavlja cvijeće od tri dobavljača umjesto od jednoga. Koji rizik time ponajprije smanjuje?', o: ['rizik pada cijena kod konkurencije', 'rizik prekida opskrbe', 'rizik rasta najamnine', 'rizik promjene ukusa kupaca'], t: 1, pokriva: ['PIG-10-008'], exp: 'Ako jedan dobavljač zakaže, robu može dobiti od drugih.' },
    { q: 'Cijena po komadu manja je od varijabilnoga troška po komadu. Što vrijedi?', o: ['Svaka dodatna prodaja povećava gubitak.', 'Dobit raste čim se poveća prodaja.', 'Točka pokrića dostiže se vrlo brzo.', 'Fiksni troškovi prestaju postojati.'], t: 0, pokriva: ['PIG-10-008'], exp: 'Doprinos pokrića je negativan, pa prodajom nije moguće pokriti fiksne troškove.' },
    { q: 'Mala knjižara ne može imati niže cijene od velikih lanaca. Kako može jačati konkurentnost?', o: ['prestati pratiti želje svojih čitatelja', 'dogovoriti jednake cijene s drugim knjižarama', 'sakriti cijene svih knjiga dok kupac s njima ne dođe na samu blagajnu', 'ponuditi savjet, čitateljski klub i brze narudžbe'], t: 3, pokriva: ['PIG-10-008'], exp: 'Konkurentnost ne ovisi samo o cijeni. Posebna usluga daje razlog za kupnju, a dogovor o cijenama bio bi zabranjen.' },
  ],

  kartice: [
    ['poduzetnički pothvat', 'organiziran pokušaj da se ideja pretvori u ponudu koju netko želi platiti'],
    ['poduzetnik', 'osoba koja povezuje resurse, odlučuje i preuzima rizik pothvata'],
    ['inovativnost', 'uvođenje nove ili bitno bolje ponude, postupka ili načina rada'],
    ['marketinški splet', 'proizvod, cijena, distribucija i promocija'],
    ['ciljna skupina', 'kupci kojima se ponuda ponajprije obraća'],
    ['konkurentnost', 'sposobnost da se pridobiju i zadrže kupci uz druge ponuđače'],
    ['savršena konkurencija', 'model s vrlo mnogo prodavatelja jednakog proizvoda koji pojedinačno ne utječu na cijenu'],
    ['monopolistička konkurencija', 'mnogo prodavatelja sličnih, ali različitih proizvoda'],
    ['oligopol', 'nekoliko velikih prodavatelja koji ovise o potezima jedni drugih'],
    ['monopol', 'jedan prodavatelj proizvoda ili usluge bez bliske zamjene'],
    ['rizik', 'mogućnost da ishod bude lošiji od očekivanoga'],
    ['točka pokrića', 'količina pri kojoj je prihod jednak ukupnim troškovima'],
    ['doprinos pokrića po komadu', 'cijena umanjena za varijabilni trošak po komadu'],
  ],

  sazetak: [
    ['Pothvat', 'Ideja polazi od potrebe. Plan povezuje ponudu, tržište, marketing, organizaciju, financije i rizike.'],
    ['Inovativnost', 'Novost u **proizvodu**, **procesu**, **načinu prodaje** ili **organizaciji** koja ima korist.'],
    ['Marketing', 'Istraživanje, ciljna skupina i 4 P: proizvod, cijena, distribucija, promocija.'],
    ['Oblici tržišta', 'Savršena konkurencija (mnogo, jednako), monopolistička (mnogo, različito), oligopol (nekoliko), monopol (jedan).'],
    ['Zaštita natjecanja', 'Zabranjeni su karteli i zlouporaba vladajućeg položaja. Zakon provodi **AZTN**.'],
    ['Rizik', 'Ne uklanja se posve. Smanjuju ga istraživanje, probna prodaja, pričuva, osiguranje i više dobavljača.'],
    ['Točka pokrića', '**Q = fiksni troškovi : (cijena − varijabilni trošak po komadu)**.'],
  ],

  ciljevi: [
    ['Opisujem aspekte poduzetničkoga pothvata: ideju, inovativnost, marketing, konkurentnost, financije i rizik.', ['PIG-10-008']],
    ['Razlikujem četiri oblika tržišta i objašnjavam kako utječu na konkurentnost.', ['PIG-10-008']],
    ['Računam točku pokrića i tumačim rezultat.', ['PIG-10-008']],
  ],

  provjera: { datum: '2026-12-26', izvori: [
    ['Zakon o zaštiti tržišnog natjecanja, NN 79/09', 'https://narodne-novine.nn.hr/clanci/sluzbeni/2009_07_79_1877.html'],
    ['Zakon o zaštiti tržišnog natjecanja, pročišćeni tekst', 'https://www.zakon.hr/z/114/zakon-o-zastiti-trzisnog-natjecanja'],
    ['Državni zavod za intelektualno vlasništvo', 'https://www.dziv.hr/'],
  ] },
}

export default poglavlje
