// K-D13 · Kiseline, baze i amfoterne jedinke. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski.
const P = 'KEM-12-008' // pojmovi: kiselina, hidroksid, lužina; tri teorije
const J = 'KEM-12-009' // Brønsted-Lowryjeve jedinke u primjeru

const poglavlje = {
  broj: 13,
  oznaka: 'K-D13',
  naslov: 'Kiseline, baze i amfoterne jedinke',
  uvod: 'Amonijak nema nijednu skupinu OH, a njegova je otopina lužnata. Hidrogenkarbonatni ion u jednoj reakciji prima proton, a u drugoj ga predaje. U ovom poglavlju učiš razlikovati kiselinu, hidroksid i lužinu, gledati reakciju kroz tri teorije i u zadanoj jednadžbi prepoznati ulogu svake jedinke.',
  trajanje: '60 min',

  dijagnostika: [
    { q: 'Koja je razlika između natrijeva hidroksida i natrijeve lužine?', o: ['Razlike nema, to su dva imena za krutinu.', 'Hidroksid je spoj, a lužina njegova vodena otopina.', 'Lužina je spoj, a hidroksid njegova vodena otopina.', 'Hidroksid sadrži OH⁻ ione, a lužina H₃O⁺ ione u suvišku.'], t: 1, exp: 'Natrijev hidroksid, NaOH, jest ionski spoj. Natrijeva lužina jest vodena otopina toga spoja.', lekcija: 'pojmovi' },
    { q: 'Što prema Brønstedu i Lowryju čini baza?', o: ['predaje proton', 'prima elektronski par od druge jedinke', 'prima proton', 'u vodi uvijek otpušta vlastiti OH⁻ ion'], t: 2, exp: 'Brønsted-Lowryjeva baza akceptor je protona, H⁺. Ne mora sadržavati skupinu OH.', lekcija: 'bronsted' },
    { q: 'Koja od ovih jedinki može i predati i primiti proton?', o: ['CO₃²⁻', 'Cl⁻', 'NH₄⁺', 'HCO₃⁻'], t: 3, exp: 'HCO₃⁻ predajom protona daje CO₃²⁻, a primanjem protona H₂CO₃.', lekcija: 'amfoterne' },
    { q: 'Što je Lewisova kiselina?', o: ['akceptor elektronskog para', 'donor elektronskog para', 'svaka tvar koja sadrži vodik', 'tvar koja u vodi daje OH⁻ ione'], t: 0, exp: 'Lewisova kiselina prima elektronski par, a Lewisova baza ga daje.', lekcija: 'lewis' },
    { q: 'Kako se zove konjugirana baza kiseline H₂PO₄⁻?', o: ['H₃PO₄', 'HPO₄²⁻', 'PO₄³⁻', 'H₃O⁺'], t: 1, exp: 'Konjugirana baza nastaje kad kiselina preda točno jedan proton: H₂PO₄⁻ → HPO₄²⁻.', lekcija: 'bronsted' },
  ],

  lekcije: [
    {
      id: 'pojmovi',
      naslov: 'Kiselina, hidroksid i lužina (Arrhenius)',
      pokriva: [P],
      blokovi: [
        { p: 'Prema **Arrheniusu** kiselina je tvar koja u vodenoj otopini povećava koncentraciju vodikovih, točnije **oksonijevih iona** (H₃O⁺). Baza je tvar koja u vodenoj otopini povećava koncentraciju **hidroksidnih iona** (OH⁻). Teorija vrijedi samo za vodene otopine.' },
        { formula: { naziv: 'Arrheniusova kiselina i baza u vodi', izraz: 'HCl + H₂O → H₃O⁺ + Cl⁻      NaOH(s) → Na⁺(aq) + OH⁻(aq)', uvjet: 'za vodene otopine; zapis HCl(aq) → H⁺(aq) + Cl⁻(aq) kraći je oblik prve jednadžbe' } },
        { p: 'Tri pojma koja se lako pomiješaju opisuju različite stvari. **Hidroksid** je naziv za **vrstu spoja**: sadrži hidroksidne ione OH⁻ uz pozitivne ione, najčešće metalne. **Lužina** je naziv za **otopinu**: vodena otopina u kojoj ima više OH⁻ nego H₃O⁺ iona, u užem smislu otopina topljivoga hidroksida. **Baza** je naziv prema **ponašanju** tvari, a opseg mu ovisi o teoriji.' },
        { tablica: { naslov: 'Isti pojmovi na primjerima', zaglavlje: ['Primjer', 'Je li hidroksid?', 'Što daje s vodom?'], redci: [
          ['NaOH(s)', 'da', 'otapa se i daje natrijevu lužinu'],
          ['Ca(OH)₂(s)', 'da', 'slabo se otapa; bistra otopina (vapnena voda) jest lužina'],
          ['Cu(OH)₂(s)', 'da', 'praktički se ne otapa, pa ne daje primjetno lužnatu otopinu; ipak reagira s kiselinama kao baza'],
          ['NH₃(g)', 'ne', 'nastaje lužnata otopina jer NH₃ uzima proton od vode'],
          ['C₂H₅OH(l)', 'ne', 'miješa se s vodom, ali ne otpušta OH⁻: skupina −OH vezana je kovalentno'],
        ] } },
        { kljuc: ['Spoj, otopina, uloga', '**Hidroksid** pita od čega je tvar građena. **Lužina** pita kakva je otopina. **Baza** pita što tvar radi u reakciji.'] },
        { p: 'Arrheniusova teorija ne objašnjava zašto je otopina amonijaka lužnata bez OH⁻ iona u samom amonijaku, niti opisuje reakcije bez vode, primjerice nastanak bijeloga dima NH₄Cl iz plinovitih NH₃ i HCl. Zato su potrebne šire teorije.' },
        { primjer: {
          id: 'pr-pojmovi', pokriva: [P],
          q: 'Kalcijev oksid, CaO, otopi se u suvišku vode, a suspenzija se profiltrira. Odredi što je u tom postupku hidroksid, a što lužina.',
          koraci: ['CaO s vodom reagira: CaO + H₂O → Ca(OH)₂.', 'Ca(OH)₂ je spoj građen od iona Ca²⁺ i OH⁻, dakle hidroksid. Neotopljeni talog na filtru isti je taj hidroksid.', 'Bistri filtrat sadrži otopljene ione: Ca(OH)₂(aq) → Ca²⁺(aq) + 2 OH⁻(aq). To je vodena otopina sa suviškom OH⁻, dakle lužina.'],
          odgovor: 'Hidroksid je spoj Ca(OH)₂ (i talog), a lužina je bistra vodena otopina, vapnena voda. CaO nije ni hidroksid ni lužina, nego bazični oksid.',
        } },
        { greske: ['„Svaka baza je hidroksid.” NH₃ je baza, a nije hidroksid.', '„Hidroksid i lužina isto su.” Cu(OH)₂ je hidroksid, a lužinu praktički ne daje jer se ne otapa.', '„Svaka tvar sa skupinom OH je baza.” Alkoholi nisu hidroksidi, a u H₂SO₄ skupine OH upravo otpuštaju proton.'] },
        { provjera: { q: 'Koja je tvrdnja o željezovu(III) hidroksidu, Fe(OH)₃, koji se u vodi gotovo ne otapa, točna?', o: ['Nije hidroksid jer ne daje lužinu.', 'Lužina je jer sadrži tri skupine OH.', 'Hidroksid je, a lužinu praktički ne daje.', 'Arrheniusova je kiselina jer sadrži vodik.'], t: 2, exp: 'Hidroksid je prema sastavu. Zbog vrlo male topljivosti ne daje primjetno lužnatu otopinu, ali reagira s kiselinama.' } },
      ],
    },
    {
      id: 'bronsted',
      naslov: 'Brønsted i Lowry: prijenos protona',
      pokriva: [P, J],
      blokovi: [
        { p: 'Prema **Brønstedu i Lowryju** kiselina je **donor protona**, a baza **akceptor protona**. Proton je ovdje ion H⁺. Kiselina ga ne može predati ako nema jedinke koja ga prima, pa se uloge određuju **u paru**, iz konkretne reakcije.' },
        { p: 'Kad kiselina preda proton, ostaje njezina **konjugirana baza**. Kad baza primi proton, nastaje njezina **konjugirana kiselina**. Jedinke jednoga **konjugiranoga para** razlikuju se točno za jedan H⁺, pa im se i naboj razlikuje za jedan.' },
        { formula: { naziv: 'Kiselinsko-bazna reakcija', izraz: 'kiselina₁ + baza₂ ⇌ baza₁ + kiselina₂', velicine: [['kiselina₁ / baza₁', 'prvi konjugirani par'], ['baza₂ / kiselina₂', 'drugi konjugirani par']], uvjet: 'u svakom paru kiselina ima jedan H⁺ više od baze' } },
        { savjet: ['Kako odrediti uloge', '1. Usporedi svaki reaktant s produktom koji mu je najsličniji. 2. Tko je izgubio H⁺, bio je **kiselina**; tko ga je dobio, **baza**. 3. Kod povratne reakcije provjeri i suprotni smjer: ondje produkti imaju obrnute uloge.'] },
        { primjer: {
          id: 'pr-bronsted', pokriva: [P, J],
          q: 'U reakciji CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻ odredi Brønsted-Lowryjevu kiselinu i bazu slijeva i zdesna te konjugirane parove.',
          koraci: ['CO₃²⁻ prelazi u HCO₃⁻: dobio je H⁺, pa je baza.', 'H₂O prelazi u OH⁻: izgubila je H⁺, pa je kiselina.', 'U povratnom smjeru HCO₃⁻ predaje proton (kiselina), a OH⁻ ga prima (baza).', 'Parovi se razlikuju za jedan H⁺: HCO₃⁻ / CO₃²⁻ i H₂O / OH⁻.'],
          odgovor: 'Slijeva: CO₃²⁻ je baza, H₂O kiselina. Zdesna: HCO₃⁻ je kiselina, OH⁻ baza. Konjugirani parovi su HCO₃⁻ / CO₃²⁻ i H₂O / OH⁻.',
        } },
        { p: 'U toj teoriji baza u otopini natrijeve lužine jest **ion OH⁻**: on prima proton. Na⁺ u reakciji ne sudjeluje. Reakcija ne traži vodu: u NH₃(g) + HCl(g) → NH₄Cl(s) klorovodik predaje proton amonijaku.' },
        { greske: ['„HCl i OH⁻ čine konjugirani par.” Konjugirani par nikad nisu kiselina i baza iz istoga reaktantskog para; HCl je par s Cl⁻.', '„H₂SO₄ i SO₄²⁻ konjugirani su par.” Razlikuju se za dva protona; par uz H₂SO₄ jest HSO₄⁻.'] },
        { provjera: { q: 'U reakciji HF + H₂O ⇌ H₃O⁺ + F⁻ koje su dvije jedinke Brønsted-Lowryjeve baze?', o: ['HF i H₃O⁺', 'H₂O i F⁻', 'HF i H₂O', 'H₃O⁺ i F⁻'], t: 1, exp: 'H₂O prima proton slijeva, a F⁻ u povratnom smjeru. HF i H₃O⁺ protone predaju.' } },
      ],
    },
    {
      id: 'amfoterne',
      naslov: 'Amfoterne jedinke: i kiselina i baza',
      pokriva: [J],
      blokovi: [
        { p: 'Jedinka je **amfoterna** ako se može ponašati i kao kiselina i kao baza. Kad to čini predajom i primanjem protona, zove se i **amfiprotna**. Za to joj trebaju vodik koji može otpustiti i slobodan elektronski par na koji može primiti H⁺. Kakva će biti, ovisi o **partneru** u reakciji.' },
        { tablica: { naslov: 'Važne amfoterne jedinke', zaglavlje: ['Jedinka', 'Kao kiselina daje', 'Kao baza daje'], redci: [
          ['H₂O', 'OH⁻', 'H₃O⁺'],
          ['HCO₃⁻', 'CO₃²⁻', 'H₂CO₃'],
          ['HS⁻', 'S²⁻', 'H₂S'],
          ['H₂PO₄⁻', 'HPO₄²⁻', 'H₃PO₄'],
          ['HPO₄²⁻', 'PO₄³⁻', 'H₂PO₄⁻'],
        ] } },
        { p: 'Voda je najpoznatiji primjer. S HCl je baza, s NH₃ kiselina, a sama sa sobom oboje: 2 H₂O ⇌ H₃O⁺ + OH⁻.' },
        { kljuc: ['Sredina niza', 'U nizu H₃PO₄ → H₂PO₄⁻ → HPO₄²⁻ → PO₄³⁻ krajnje jedinke idu samo u jednom smjeru, a srednje su amfoterne. Sam vodik u formuli nije dovoljan: CH₄ u vodi ne predaje protone.'] },
        { primjer: {
          id: 'pr-amfoter', pokriva: [J],
          q: 'Jednadžbama pokaži da je hidrogenkarbonatni ion, HCO₃⁻, amfoteran. Upotrijebi H₃O⁺ i OH⁻ kao partnere.',
          koraci: ['Uz H₃O⁺, jaku kiselinu, HCO₃⁻ prima proton: HCO₃⁻ + H₃O⁺ → H₂CO₃ + H₂O. Ovdje je baza. Nastala H₂CO₃ većinom se raspada na CO₂ i H₂O.', 'Uz OH⁻, jaku bazu, HCO₃⁻ predaje proton: HCO₃⁻ + OH⁻ → CO₃²⁻ + H₂O. Ovdje je kiselina.', 'Provjeri naboje: u objema su jednadžbama jednaki slijeva i zdesna.'],
          odgovor: 'HCO₃⁻ je u prvoj reakciji Brønsted-Lowryjeva baza, a u drugoj kiselina, pa je amfoteran.',
        } },
        { p: 'Amfoterni mogu biti i neki **hidroksidi i oksidi**, primjerice Al(OH)₃, Zn(OH)₂ i Al₂O₃. Netopljivi su u vodi, a otapaju se i u jakim kiselinama i u jakim lužinama: Al(OH)₃ + 3 H₃O⁺ → Al³⁺ + 6 H₂O, te Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻.' },
        { pokus: { naslov: 'dva taloga, kiselina i lužina', cilj: 'Usporediti ponašanje aluminijeva i magnezijeva hidroksida prema kiselini i lužini.', hipoteza: 'Amfoterni Al(OH)₃ otapa se i u kiselini i u suvišku lužine, a Mg(OH)₂ samo u kiselini.', nezavisna: 'dodani reagens (kiselina ili lužina) i vrsta hidroksida', zavisna: 'otapa li se talog', stalno: 'količine otopina i temperatura', postupak: ['Nosi zaštitne naočale i rukavice; NaOH i HCl nagrizaju.', 'U dvije epruvete s otopinom AlCl₃ kapaj razrijeđenu otopinu NaOH dok ne nastane bijeli talog; isto učini u dvije epruvete s otopinom MgCl₂.', 'U po jednu epruvetu svakoga taloga dodaj razrijeđenu HCl i promućkaj.', 'U druge dvije epruvete dodaj suvišak otopine NaOH i promućkaj.'], rezultat: 'Oba se taloga otapaju u kiselini. U suvišku lužine otapa se samo talog aluminijeva hidroksida.', zakljucak: 'Al(OH)₃ je amfoteran, a Mg(OH)₂ se ponaša samo kao baza.' } },
        { provjera: { q: 'Koja od jedinki SO₄²⁻, H₃O⁺, HS⁻ i NH₄⁺ može u vodi djelovati i kao kiselina i kao baza?', o: ['SO₄²⁻', 'H₃O⁺', 'NH₄⁺', 'HS⁻'], t: 3, exp: 'HS⁻ predajom protona daje S²⁻, a primanjem H₂S. SO₄²⁻ nema proton, a H₃O⁺ i NH₄⁺ u vodi djeluju kao kiseline.' } },
      ],
    },
    {
      id: 'lewis',
      naslov: 'Lewis: elektronski par',
      pokriva: [P],
      blokovi: [
        { p: '**Lewisova baza** daje elektronski par (donor), a **Lewisova kiselina** prima ga (akceptor). Nastaje kovalentna veza u kojoj oba elektrona potječu od baze: **koordinativna** (donorsko-akceptorska) veza. Proton za tu definiciju nije potreban.' },
        { p: 'Lewisova baza mora imati **slobodan elektronski par** koji može podijeliti: NH₃, H₂O, OH⁻, F⁻. Lewisova kiselina mora ga imati **kamo primiti**: ion H⁺, mnogi metalni ioni (Al³⁺, Cu²⁺) i molekule s nepotpunim oktetom, poput BF₃.' },
        { usporedba: { naslov: 'Tri teorije', zaglavlje: ['Teorija', 'Kiselina', 'Baza', 'Primjer baze'], redci: [
          ['Arrhenius', 'povećava c(H₃O⁺) u vodi', 'povećava c(OH⁻) u vodi', 'NaOH'],
          ['Brønsted i Lowry', 'donor protona', 'akceptor protona', 'NH₃, OH⁻, CO₃²⁻'],
          ['Lewis', 'akceptor elektronskog para', 'donor elektronskog para', 'NH₃, F⁻, H₂O'],
        ] } },
        { p: 'Teorije se ne isključuju, nego šire. Proton se na bazu veže preko njezina elektronskog para, pa je svaka Brønstedova baza i Lewisova baza. Obrnuta strana je šira za kiseline: BF₃ je Lewisova kiselina, a nema proton koji bi mogao predati.' },
        { primjer: {
          id: 'pr-lewis', pokriva: [P],
          q: 'Odredi Lewisovu kiselinu i bazu u reakciji BF₃ + NH₃ → F₃B−NH₃ i objasni zašto to nije Brønsted-Lowryjeva reakcija.',
          koraci: ['Bor u BF₃ ima oko sebe samo šest valentnih elektrona, pa može primiti još jedan par.', 'Dušik u NH₃ ima jedan slobodan elektronski par i daje ga boru.', 'Nastaje koordinativna veza B−N. Nijedan H⁺ nije prešao s jedne jedinke na drugu.'],
          odgovor: 'BF₃ je Lewisova kiselina, NH₃ Lewisova baza. Nema prijenosa protona, pa to nije Brønsted-Lowryjeva kiselinsko-bazna reakcija.',
        } },
        { greske: ['„Lewisova kiselina daje elektronski par.” Obrnuto je: kiselina ga prima.', '„BF₃ je baza jer sadrži tri fluora sa slobodnim parovima.” U reakciji s NH₃ odlučuje bor, koji par prima.'] },
        { provjera: { q: 'U reakciji Cu²⁺ + 4 NH₃ → [Cu(NH₃)₄]²⁺ koju ulogu ima ion Cu²⁺?', o: ['Lewisove kiseline', 'Lewisove baze', 'Brønstedove kiseline', 'Arrheniusove baze'], t: 0, exp: 'Cu²⁺ prima elektronske parove s dušikovih atoma. Protoni se pritom ne prenose.' } },
      ],
    },
  ],

  kartice: [
    ['Arrheniusova kiselina', 'tvar koja u vodi povećava koncentraciju H₃O⁺ iona'],
    ['Arrheniusova baza', 'tvar koja u vodi povećava koncentraciju OH⁻ iona'],
    ['hidroksid', 'spoj koji sadrži OH⁻ ione uz pozitivne, najčešće metalne ione'],
    ['lužina', 'lužnata vodena otopina, u užem smislu otopina topljivoga hidroksida'],
    ['Brønsted-Lowryjeva kiselina', 'donor protona'],
    ['Brønsted-Lowryjeva baza', 'akceptor protona'],
    ['konjugirani par', 'kiselina i baza koje se razlikuju za jedan H⁺'],
    ['amfoterna jedinka', 'može djelovati i kao kiselina i kao baza'],
    ['amfoterni hidroksid', 'reagira i s jakim kiselinama i s jakim lužinama, primjerice Al(OH)₃'],
    ['Lewisova kiselina', 'akceptor elektronskog para'],
    ['Lewisova baza', 'donor elektronskog para'],
    ['koordinativna veza', 'kovalentna veza u kojoj elektronski par potječe od jedne strane'],
  ],

  vjezbe: [
    {
      id: 'v-pojmovi', vrsta: 'razvrstaj', naslov: 'Hidroksid, lužina ili ni jedno', pokriva: [P],
      q: 'Razvrstaj opise: je li riječ o hidroksidu kao čvrstom spoju, o lužini ili ni o jednom?',
      skupine: ['čvrsti hidroksid', 'lužina', 'ni jedno'],
      stavke: [
        ['bijele granule KOH u boci', 0, 'To je čvrsti ionski spoj, još nije otopina.'],
        ['bistra vapnena voda', 1, 'To je vodena otopina Ca(OH)₂ sa suviškom OH⁻.'],
        ['plavi talog Cu(OH)₂ na filtru', 0, 'Netopljivi hidroksid u čvrstom stanju.'],
        ['plinoviti amonijak u boci', 2, 'NH₃ je baza, ali nije hidroksid, a plin nije otopina.'],
        ['otopina NaOH za čišćenje odvoda', 1, 'Vodena otopina topljivoga hidroksida.'],
        ['etanol', 2, 'Skupina OH vezana je kovalentno; ne daje OH⁻ ione.'],
      ],
    },
    {
      id: 'v-uloge', vrsta: 'razvrstaj', naslov: 'Uloge u reakcijama', pokriva: [J],
      q: 'Odredi Brønsted-Lowryjevu ulogu podebljane jedinke u zadanoj reakciji.',
      skupine: ['kiselina', 'baza'],
      stavke: [
        ['**HNO₃** + H₂O → H₃O⁺ + NO₃⁻', 0, 'HNO₃ predaje proton vodi.'],
        ['NH₃ + **H₂O** ⇌ NH₄⁺ + OH⁻', 0, 'Voda predaje proton i postaje OH⁻.'],
        ['HCl + **H₂O** → H₃O⁺ + Cl⁻', 1, 'Voda prima proton i postaje H₃O⁺.'],
        ['**HPO₄²⁻** + H₃O⁺ ⇌ H₂PO₄⁻ + H₂O', 1, 'HPO₄²⁻ prima proton.'],
        ['**HPO₄²⁻** + OH⁻ ⇌ PO₄³⁻ + H₂O', 0, 'Ista jedinka sada predaje proton: amfoterna je.'],
        ['NH₄⁺ + **CN⁻** ⇌ NH₃ + HCN', 1, 'CN⁻ prima proton i postaje HCN.'],
      ],
    },
    {
      id: 'v-amfo', vrsta: 'razvrstaj', naslov: 'Je li amfoterna?', pokriva: [J],
      q: 'Razvrstaj jedinke prema tome što mogu u vodenoj otopini.',
      skupine: ['samo kiselina', 'samo baza', 'amfoterna'],
      stavke: [
        ['H₃O⁺', 0, 'Predaje proton; primanjem bi nastao H₄O²⁺, koji u vodi ne nastaje.'],
        ['PO₄³⁻', 1, 'Nema proton za predaju, ali ga može primiti.'],
        ['H₂PO₄⁻', 2, 'Može dati HPO₄²⁻ ili H₃PO₄.'],
        ['CO₃²⁻', 1, 'Nema vodika, a prima proton i daje HCO₃⁻.'],
        ['HS⁻', 2, 'Može dati S²⁻ ili H₂S.'],
        ['H₃PO₄', 0, 'Predaje proton; dodatni proton u vodi ne prima.'],
      ],
    },
    {
      id: 'v-fosfat', vrsta: 'poredaj', naslov: 'Od kiseline do baze', pokriva: [J],
      q: 'Poredaj jedinke redom kojim nastaju kad fosforna kiselina predaje protone jedan po jedan.',
      niz: ['H₃PO₄', 'H₂PO₄⁻', 'HPO₄²⁻', 'PO₄³⁻'],
      exp: 'Svakim predanim protonom naboj pada za jedan. Prva je samo kiselina, posljednja samo baza, a dvije srednje su amfoterne.',
    },
    {
      id: 'v-lewis', vrsta: 'razvrstaj', naslov: 'Donor ili akceptor para?', pokriva: [P],
      q: 'Razvrstaj jedinke prema ulozi koju obično imaju po Lewisu.',
      skupine: ['Lewisova kiselina', 'Lewisova baza'],
      stavke: [
        ['BF₃', 0, 'Bor ima nepotpun oktet i prima par.'],
        ['F⁻', 1, 'Ima slobodne parove koje može dati.'],
        ['Al³⁺', 0, 'Pozitivan ion prima parove, primjerice od molekula vode.'],
        ['H₂O', 1, 'Kisik daje slobodan par metalnom ionu ili protonu.'],
        ['H⁺', 0, 'Nema elektrona i prima elektronski par.'],
        ['NH₃', 1, 'Dušik ima slobodan elektronski par.'],
      ],
    },
    {
      id: 'v-amonijak', vrsta: 'otvoreni', naslov: 'Lužnato bez OH⁻ u formuli', pokriva: [P],
      q: 'Objasni zašto je vodena otopina amonijaka lužnata iako NH₃ nije hidroksid. Napiši jednadžbu i ulogu amonijaka po Brønsted-Lowryjevoj i Lewisovoj teoriji.',
      kriteriji: [
        'Jednadžba: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, iz koje je vidljivo da OH⁻ nastaje iz vode.',
        'Po Brønstedu i Lowryju NH₃ je baza jer prima proton.',
        'Po Lewisu NH₃ je baza jer daje slobodni elektronski par s dušika.',
      ],
      ogledni: 'Amonijak uzima proton od vode: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. Ioni OH⁻ nastaju od vode, pa je otopina lužnata. NH₃ je Brønsted-Lowryjeva baza jer prima proton i Lewisova baza jer na H⁺ veže slobodni elektronski par dušika.',
    },
    {
      id: 'v-hidrogensulfid', vrsta: 'otvoreni', naslov: 'Dokaži amfoternost', pokriva: [J],
      q: 'Dokaži jednadžbama da je ion HS⁻ amfoteran i u svakoj označi konjugirane parove.',
      kriteriji: [
        'Jednadžba u kojoj HS⁻ prima proton, primjerice HS⁻ + H₃O⁺ → H₂S + H₂O.',
        'Jednadžba u kojoj HS⁻ predaje proton, primjerice HS⁻ + OH⁻ ⇌ S²⁻ + H₂O.',
        'Točno navedeni parovi: H₂S / HS⁻ i H₃O⁺ / H₂O, odnosno HS⁻ / S²⁻ i H₂O / OH⁻.',
      ],
      ogledni: 'Kao baza: HS⁻ + H₃O⁺ → H₂S + H₂O, parovi H₂S / HS⁻ i H₃O⁺ / H₂O. Kao kiselina: HS⁻ + OH⁻ ⇌ S²⁻ + H₂O, parovi HS⁻ / S²⁻ i H₂O / OH⁻. Budući da može primiti i predati proton, amfoteran je.',
    },
    {
      id: 'v-aluminij', vrsta: 'otvoreni', naslov: 'Talog koji nestaje', pokriva: [J, P],
      q: 'U otopinu aluminijeve soli dokapava se NaOH: nastaje bijeli talog, koji se u suvišku lužine ponovno otapa. Objasni jednadžbama i reci koju ulogu Al(OH)₃ ima u drugom koraku.',
      kriteriji: [
        'Nastanak taloga: Al³⁺ + 3 OH⁻ → Al(OH)₃.',
        'Otapanje: Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻.',
        'Al(OH)₃ u drugom koraku djeluje kao kiselina (po Lewisu prima elektronski par od OH⁻), pa je amfoteran.',
      ],
      ogledni: 'Najprije nastaje netopljivi hidroksid: Al³⁺ + 3 OH⁻ → Al(OH)₃. U suvišku lužine Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻. Tu aluminij prima elektronski par iona OH⁻, pa se Al(OH)₃ ponaša kao Lewisova kiselina. Kako s kiselinama reagira kao baza, amfoteran je.',
    },
  ],

  kviz: [
    { pokriva: [P], q: 'Koji je od navedenih spojeva hidroksid?', o: ['CH₃OH', 'Mg(OH)₂', 'H₂SO₄', 'NH₃'], t: 1, exp: 'Mg(OH)₂ sadrži ione Mg²⁺ i OH⁻. U metanolu je skupina OH vezana kovalentno.' },
    { pokriva: [P], q: 'Koji opis odgovara pojmu lužina?', o: ['svaka tvar koja sadrži skupinu OH', 'svaki čvrsti spoj metala i kisika', 'vodena otopina sa suviškom OH⁻ iona', 'vodena otopina sa suviškom H₃O⁺ iona'], t: 2, exp: 'Lužina je lužnata vodena otopina. Čvrsti spoj još nije lužina.' },
    { pokriva: [P], q: 'Zašto se za reakciju NH₃(g) + HCl(g) → NH₄Cl(s) ne može primijeniti Arrheniusova teorija?', o: ['Jer se u reakciji ne prenosi nijedan proton.', 'Jer amonijak nema slobodan elektronski par.', 'Jer nastali produkt nije ionski spoj.', 'Jer se reakcija odvija bez vode.'], t: 3, exp: 'Arrhenius definira kiseline i baze samo u vodenoj otopini. Proton ipak prelazi s HCl na NH₃.' },
    { pokriva: [J], q: 'U reakciji HSO₄⁻ + H₂O ⇌ SO₄²⁻ + H₃O⁺ koja je konjugirana kiselina vode?', o: ['H₃O⁺', 'HSO₄⁻', 'SO₄²⁻', 'OH⁻'], t: 0, exp: 'Voda primi proton i nastane H₃O⁺.' },
    { pokriva: [J], q: 'Koji je od ovih parova konjugirani par kiseline i baze?', o: ['H₃O⁺ i OH⁻', 'NH₄⁺ i NH₃', 'H₂CO₃ i CO₃²⁻', 'HCl i NaOH'], t: 1, exp: 'NH₄⁺ i NH₃ razlikuju se za točno jedan H⁺. Ostali se parovi razlikuju za dva protona ili nisu srodne jedinke.' },
    { pokriva: [J], q: 'Kojoj se od navedenih jedinki može pripisati amfoternost?', o: ['NO₃⁻', 'H₃PO₄', 'H₂PO₄⁻', 'PO₄³⁻'], t: 2, exp: 'H₂PO₄⁻ može predati proton (HPO₄²⁻) i primiti ga (H₃PO₄).' },
    { pokriva: [J], q: 'U kojoj je od ovih reakcija voda Brønsted-Lowryjeva kiselina?', o: ['HCl + H₂O → H₃O⁺ + Cl⁻', 'HF + H₂O ⇌ H₃O⁺ + F⁻', 'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺', 'CN⁻ + H₂O ⇌ HCN + OH⁻'], t: 3, exp: 'Samo u posljednjoj voda predaje proton i prelazi u OH⁻.' },
    { pokriva: [J], q: 'Koja je konjugirana baza iona HCO₃⁻?', o: ['CO₃²⁻', 'H₂CO₃', 'CO₂', 'OH⁻'], t: 0, exp: 'Oduzimanjem jednoga H⁺ od HCO₃⁻ dobiva se CO₃²⁻.' },
    { pokriva: [P], q: 'Koja jedinka u reakciji BF₃ + F⁻ → BF₄⁻ daje elektronski par?', o: ['BF₃', 'F⁻', 'BF₄⁻', 'nijedna'], t: 1, exp: 'F⁻ daje par boru, pa je Lewisova baza, a BF₃ Lewisova kiselina.' },
    { pokriva: [P], q: 'Koja tvrdnja o odnosu teorija vrijedi?', o: ['Svaka je Lewisova kiselina i Arrheniusova.', 'Brønstedove baze nužno sadrže skupinu OH.', 'Brønstedova baza ima par kojim veže proton.', 'Lewisova reakcija uvijek prenosi proton.'], t: 2, exp: 'Proton se veže preko elektronskog para baze, pa je svaka Brønstedova baza ujedno Lewisova.' },
    { pokriva: [J], q: 'Po čemu se Al(OH)₃ razlikuje od Mg(OH)₂ u suvišku otopine NaOH?', o: ['Prelazi u plin i napušta otopinu.', 'Ne reagira s kiselinama ni bazama.', 'Raspada se na aluminij i vodu.', 'Otapa se jer reagira s OH⁻ ionima.'], t: 3, exp: 'Al(OH)₃ je amfoteran i s OH⁻ daje [Al(OH)₄]⁻. Mg(OH)₂ ostaje kao talog.' },
    { pokriva: [P], q: 'Što je točno za ion OH⁻ u otopini natrijeve lužine?', o: ['Brønsted-Lowryjeva je baza jer može primiti proton.', 'Brønsted-Lowryjeva je kiselina jer sadrži atom vodika.', 'Lewisova je kiselina jer ima negativan naboj.', 'Nije baza, nego je to samo spoj NaOH.'], t: 0, exp: 'OH⁻ prima proton i daje vodu. Natrijev ion u reakciji ne sudjeluje.' },
  ],

  sazetak: [
    ['Arrhenius', 'U vodi: kiselina povećava c(H₃O⁺), baza c(OH⁻).'],
    ['Hidroksid i lužina', 'Hidroksid je spoj s ionima OH⁻, lužina je lužnata vodena otopina.'],
    ['Brønsted i Lowry', 'Kiselina daje proton, baza ga prima; konjugirani se par razlikuje za jedan H⁺.'],
    ['Amfoterne jedinke', 'H₂O, HCO₃⁻, HS⁻, H₂PO₄⁻, HPO₄²⁻ i predaju i primaju proton; Al(OH)₃ reagira i s kiselinom i s lužinom.'],
    ['Lewis', 'Kiselina prima elektronski par, baza ga daje; nastaje koordinativna veza.'],
  ],

  ciljevi: [
    ['Razlikujem kiselinu, hidroksid i lužinu i objašnjavam ih Arrheniusovom, Brønsted-Lowryjevom i Lewisovom teorijom.', [P]],
    ['U zadanom primjeru određujem Brønsted-Lowryjevu kiselinu, bazu i amfoternu jedinku te konjugirane parove.', [J]],
  ],
}

export default poglavlje
