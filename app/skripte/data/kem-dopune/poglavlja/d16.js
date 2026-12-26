// K-D16 · Kemijska ravnoteža i konstanta ravnoteže. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri, zadatci i podatci su autorski; brojčani podatci izmišljeni su za vježbu.
const IZRAZ = 'KEM-18-001'
const RACUN = 'KEM-18-002'
const SASTAV = 'KEM-18-003'

const poglavlje = {
  broj: 16,
  oznaka: 'K-D16',
  naslov: 'Kemijska ravnoteža i konstanta ravnoteže',
  uvod: 'Mnoge reakcije ne idu do kraja: reaktanti i produkti na kraju ostaju zajedno u smjesi. U ovom poglavlju učiš napisati izraz za konstantu ravnoteže, izračunati je iz sastava smjese i iz nje zaključiti kakva će smjesa nastati.',
  trajanje: '90 min',

  dijagnostika: [
    { q: 'Što označava znak ⇌ u jednadžbi kemijske reakcije?', o: ['da se reakcija odvija samo pri zagrijavanju', 'da se reakcija odvija u oba smjera', 'da su mase reaktanata i produkata jednake', 'da reakcija teče dok se reaktanti ne potroše'], t: 1, exp: 'Znak ⇌ pokazuje povratnu reakciju: istodobno teku polazna i povratna reakcija.', lekcija: 'ravnoteza' },
    { q: 'Koliko je c(HCl) ako je 0,50 mol HCl u 2,0 dm³ smjese?', o: ['1,0 mol dm⁻³', '4,0 mol dm⁻³', '0,25 mol dm⁻³', '2,5 mol dm⁻³'], t: 2, exp: 'Množinska koncentracija je c = n / V = 0,50 mol : 2,0 dm³ = 0,25 mol dm⁻³.', lekcija: 'racun' },
    { q: 'U reakciji N₂ + 3 H₂ → 2 NH₃ potroši se 0,2 mol N₂. Koliko se potroši H₂?', o: ['0,6 mol', '0,2 mol', '0,4 mol', '0,3 mol'], t: 0, exp: 'Omjer množina N₂ i H₂ jednak je omjeru koeficijenata 1 : 3, pa se troši 3 · 0,2 = 0,6 mol H₂.', lekcija: 'racun' },
    { q: 'Što u izrazu za konstantu ravnoteže postaje koeficijent iz jednadžbe reakcije?', o: ['faktor kojim se množi koncentracija', 'djelitelj cijelog razlomka', 'pribrojnik uz koncentraciju', 'eksponent koncentracije te tvari'], t: 3, exp: 'Koncentracija svake tvari potencira se njezinim stehiometrijskim koeficijentom.', lekcija: 'izraz' },
    { q: 'Smjesa je u kemijskoj ravnoteži. Što se događa s koncentracijama tvari ako se uvjeti ne mijenjaju?', o: ['Sve se izjednače.', 'Ostaju stalne.', 'Reaktantima rastu, produktima padaju.', 'Sve padaju prema nuli.'], t: 1, exp: 'U ravnoteži su koncentracije stalne, ali općenito nisu međusobno jednake.', lekcija: 'ravnoteza' },
  ],

  lekcije: [
    {
      id: 'ravnoteza',
      naslov: 'Dinamička ravnoteža i graf koncentracija',
      pokriva: [SASTAV],
      blokovi: [
        { p: '**Povratna reakcija** odvija se u oba smjera. Primjer je N₂O₄(g) ⇌ 2 NO₂(g): molekule N₂O₄ raspadaju se na NO₂, a molekule NO₂ istodobno se ponovno spajaju u N₂O₄.' },
        { p: 'Na početku s čistim N₂O₄ teče samo polazna reakcija. Kako nastaje NO₂, povratna reakcija ubrzava, a polazna usporava jer je N₂O₄ sve manje. Kad se **brzine polazne i povratne reakcije izjednače**, sustav je u **kemijskoj ravnoteži**.' },
        { kljuc: ['Ravnoteža je dinamička', 'Reakcije nisu stale. Obje i dalje teku jednakom brzinom, pa se **koncentracije više ne mijenjaju**. Stalne koncentracije ne znače jednake koncentracije. Ravnoteža se ovako opisuje u zatvorenom sustavu pri stalnoj temperaturi.'] },
        { p: 'Graf ovisnosti koncentracije o vremenu čita se ovako: dok se krivulje mijenjaju, sustav nije u ravnoteži; od trenutka kad sve postanu vodoravne, u ravnoteži je. Koja se koncentracija smanjuje, ta tvar se troši (reaktant), a koja raste, ta nastaje (produkt). **Omjer promjena koncentracija jednak je omjeru koeficijenata** u jednadžbi.' },
        { tablica: { naslov: 'Primjer podataka za graf: reakcija u zatvorenoj posudi', zaglavlje: ['t / min', '0', '1', '2', '3', '4', '5'], redci: [['c(A) / mol dm⁻³', '1,00', '0,70', '0,55', '0,50', '0,50', '0,50'], ['c(B) / mol dm⁻³', '0,00', '0,60', '0,90', '1,00', '1,00', '1,00']] } },
        { primjer: { id: 'pr-graf', pokriva: [SASTAV, IZRAZ, RACUN], q: 'Prema podatcima iz tablice s tvarima A i B (obje su plinovi) odredi kad je uspostavljena ravnoteža, jednadžbu reakcije i konstantu Kc.', koraci: ['Od 3. minute nadalje koncentracije se ne mijenjaju: c(A) = 0,50 mol dm⁻³, c(B) = 1,00 mol dm⁻³.', 'Promjene: Δc(A) = 0,50 − 1,00 = −0,50 mol dm⁻³; Δc(B) = +1,00 mol dm⁻³. Omjer je 1 : 2.', 'A se troši, B nastaje, a ostaje i A: A(g) ⇌ 2 B(g).', 'Kc = c(B)² / c(A) = 1,00² / 0,50 = 2,0 mol dm⁻³'], odgovor: 'Ravnoteža je uočljiva od 3. minute; A(g) ⇌ 2 B(g); Kc = 2,0 mol dm⁻³.' } },
        { greske: ['U ravnoteži reakcije nisu prestale.', 'Mjesto gdje se krivulje koncentracija sijeku nije nužno ravnoteža: ravnoteža je ondje gdje krivulje postanu vodoravne.', 'Koncentracije reaktanata i produkata u ravnoteži ne moraju biti jednake.'] },
        { provjera: { q: 'Koja tvrdnja vrijedi za sustav u kemijskoj ravnoteži?', o: ['Polazna i povratna reakcija su stale.', 'Koncentracije svih tvari su jednake.', 'Brzine obiju reakcija su jednake.', 'Reaktanti su potpuno potrošeni.'], t: 2, exp: 'Ravnoteža je dinamička: reakcije teku jednakim brzinama, pa su koncentracije stalne.' } },
      ],
    },
    {
      id: 'izraz',
      naslov: 'Izraz za konstantu ravnoteže i natrag do jednadžbe',
      pokriva: [IZRAZ],
      blokovi: [
        { p: 'Za opću reakciju a A + b B ⇌ c C + d D u ravnoteži je omjer umnoška koncentracija produkata i umnoška koncentracija reaktanata, uz koeficijente kao eksponente, stalan pri zadanoj temperaturi. To je **empirijska (koncentracijska) konstanta ravnoteže Kc**.' },
        { formula: { naziv: 'Konstanta ravnoteže', izraz: 'Kc = [c(C)ᶜ · c(D)ᵈ] / [c(A)ᵃ · c(B)ᵇ]', velicine: [['c(X)', 'ravnotežna množinska koncentracija tvari X', 'mol dm⁻³'], ['a, b, c, d', 'stehiometrijski koeficijenti iz jednadžbe', '']], uvjet: 'za ravnotežni sustav pri stalnoj temperaturi; uvrštavaju se samo ravnotežne koncentracije' } },
        { p: '**Što ulazi u izraz?** Ulaze plinovi i otopljene tvari. **Čvrste tvari i čiste tekućine ne pišu se**, jer im se koncentracija tijekom reakcije ne mijenja i uključena je u konstantu. Isto vrijedi za vodu kad je otapalo u razrijeđenoj otopini. Vodena para, H₂O(g), jest plin i piše se.' },
        { tablica: { naslov: 'Jednadžba, izraz i jedinica', zaglavlje: ['Jednadžba', 'Kc', 'Jedinica'], redci: [['H₂(g) + I₂(g) ⇌ 2 HI(g)', 'c(HI)² / [c(H₂) · c(I₂)]', '1 (nema jedinice)'], ['N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)', 'c(NH₃)² / [c(N₂) · c(H₂)³]', 'dm⁶ mol⁻²'], ['CaCO₃(s) ⇌ CaO(s) + CO₂(g)', 'c(CO₂)', 'mol dm⁻³'], ['Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq)', 'c(FeSCN²⁺) / [c(Fe³⁺) · c(SCN⁻)]', 'dm³ mol⁻¹']] } },
        { kljuc: ['Jedinica empirijske konstante', 'Jedinica je (mol dm⁻³) na potenciju Δν, gdje je Δν = zbroj koeficijenata produkata minus zbroj koeficijenata reaktanata, ali samo za tvari koje ulaze u izraz. Za amonijak: Δν = 2 − 4 = −2, pa je jedinica dm⁶ mol⁻².'] },
        { p: 'Za plinske reakcije konstanta se može izraziti i parcijalnim tlakovima (**Kp**), istim oblikom: umjesto c(X) piše se p(X). Vrijednosti Kp i Kc općenito se razlikuju.' },
        { p: '**Konstanta pripada točno određenoj jednadžbi.** Ako se jednadžba okrene, nova konstanta je recipročna: K′ = 1 / K. Ako se svi koeficijenti pomnože s n, nova konstanta je K′ = Kⁿ. Za n = ½ to je drugi korijen. Jedinica se mijenja na isti način.' },
        { primjer: { id: 'pr-izraz', pokriva: [IZRAZ], q: 'Napiši Kc i jedinicu za 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) te izraz za obrnutu reakciju.', koraci: ['Produkt ide u brojnik: c(SO₃)².', 'Reaktanti idu u nazivnik: c(SO₂)² · c(O₂).', 'Kc = c(SO₃)² / [c(SO₂)² · c(O₂)]; Δν = 2 − 3 = −1, jedinica je dm³ mol⁻¹.', 'Obrnuta reakcija ima K′ = 1 / Kc = c(SO₂)² · c(O₂) / c(SO₃)², jedinica mol dm⁻³.'], odgovor: 'Kc = c(SO₃)² / [c(SO₂)² · c(O₂)] (dm³ mol⁻¹); K′ = 1 / Kc (mol dm⁻³).' } },
        { p: '**Obrnuti zadatak:** iz izraza se vraćamo na jednadžbu. Tvari iz brojnika su produkti, iz nazivnika reaktanti, a eksponenti su koeficijenti. Čvrste tvari i čiste tekućine iz izraza se ne vide, pa ih treba dodati prema zadatku i zakonu očuvanja atoma.' },
        { primjer: { id: 'pr-obrnuto', pokriva: [IZRAZ], q: 'Plinskoj reakciji pripada Kc = c(CO) · c(H₂)³ / [c(CH₄) · c(H₂O)]. Napiši jednadžbu i jedinicu konstante.', koraci: ['Brojnik daje produkte: CO i 3 H₂.', 'Nazivnik daje reaktante: CH₄ i H₂O.', 'CH₄(g) + H₂O(g) ⇌ CO(g) + 3 H₂(g). Provjera: s obje strane 1 C, 6 H i 1 O.', 'Δν = 4 − 2 = 2, pa je jedinica mol² dm⁻⁶.'], odgovor: 'CH₄(g) + H₂O(g) ⇌ CO(g) + 3 H₂(g); jedinica mol² dm⁻⁶.' } },
        { greske: ['Koeficijent je eksponent, a ne faktor: za 2 HI piše se c(HI)², a ne 2 · c(HI).', 'Koncentracije se u brojniku i nazivniku množe, nikad ne zbrajaju.', 'Čvrsta tvar ne upisuje se u izraz, ali mora biti prisutna da bi ravnoteža postojala.'] },
        { provjera: { q: 'Koji je izraz Kc za C(s) + CO₂(g) ⇌ 2 CO(g)?', o: ['c(CO)² / c(CO₂)', 'c(CO)² / [c(C) · c(CO₂)]', '2 c(CO) / c(CO₂)', 'c(CO₂) / c(CO)²'], t: 0, exp: 'Ugljik je čvrst pa se ne piše, a koeficijent 2 uz CO postaje eksponent.' } },
      ],
    },
    {
      id: 'racun',
      naslov: 'Od sastava smjese do konstante i natrag',
      pokriva: [RACUN],
      blokovi: [
        { p: 'Ako su poznate ravnotežne množine i volumen, najprije se izračunaju koncentracije c = n / V, a zatim uvrste u izraz. Množine se smiju izravno uvrstiti samo kad se volumen u izrazu skrati, odnosno kad je Δν = 0.' },
        { primjer: { id: 'pr-hi', pokriva: [RACUN], q: 'U posudi od 2,0 dm³ u ravnoteži su 0,20 mol H₂, 0,20 mol I₂(g) i 1,40 mol HI. Izračunaj Kc za H₂(g) + I₂(g) ⇌ 2 HI(g).', koraci: ['c(H₂) = c(I₂) = 0,20 mol : 2,0 dm³ = 0,10 mol dm⁻³', 'c(HI) = 1,40 mol : 2,0 dm³ = 0,70 mol dm⁻³', 'Kc = 0,70² / (0,10 · 0,10) = 49'], odgovor: 'Kc = 49' } },
        { p: 'Često nisu zadane sve ravnotežne koncentracije, nego početne i jedna ravnotežna. Tada pomaže tablica s tri retka: **početak, promjena, ravnoteža**. Promjene su u omjeru koeficijenata, s minusom za tvari koje se troše i plusom za tvari koje nastaju.' },
        { tablica: { naslov: 'N₂O₄(g) ⇌ 2 NO₂(g); na početku samo N₂O₄, u ravnoteži c(NO₂) = 0,120 mol dm⁻³', zaglavlje: ['c / mol dm⁻³', 'N₂O₄', 'NO₂'], redci: [['početak', '0,100', '0'], ['promjena', '−0,060', '+0,120'], ['ravnoteža', '0,040', '0,120']] } },
        { primjer: { id: 'pr-n2o4', pokriva: [RACUN], q: 'Iz podataka u tablici za N₂O₄(g) ⇌ 2 NO₂(g) izračunaj Kc.', koraci: ['Nastalo je 0,120 mol dm⁻³ NO₂, pa je potrošeno upola toliko N₂O₄: 0,060 mol dm⁻³.', 'c(N₂O₄) u ravnoteži = 0,100 − 0,060 = 0,040 mol dm⁻³', 'Kc = 0,120² / 0,040 = 0,36 mol dm⁻³'], odgovor: 'Kc = 0,36 mol dm⁻³' } },
        { p: '**Obrnuti smjer:** ako je Kc poznat, iz njega se računa nepoznata koncentracija. Izraz se napiše, uvrste se poznate veličine i riješi se za nepoznatu.' },
        { primjer: { id: 'pr-pcl5', pokriva: [RACUN], q: 'Za PCl₅(g) ⇌ PCl₃(g) + Cl₂(g) pri nekoj je temperaturi Kc = 0,040 mol dm⁻³. Na početku je u posudi samo PCl₅, a u ravnoteži je c(Cl₂) = 0,20 mol dm⁻³. Kolike su ravnotežna i početna koncentracija PCl₅?', koraci: ['Iz PCl₅ nastaju PCl₃ i Cl₂ u omjeru 1 : 1, pa je c(PCl₃) = 0,20 mol dm⁻³.', '0,040 = 0,20 · 0,20 / c(PCl₅), pa je c(PCl₅) = 1,0 mol dm⁻³.', 'Potrošeno je 0,20 mol dm⁻³ PCl₅: početna koncentracija bila je 1,0 + 0,20 = 1,2 mol dm⁻³.'], odgovor: 'Ravnotežna 1,0 mol dm⁻³, početna 1,2 mol dm⁻³.' } },
        { greske: ['U Kc se ne uvrštavaju početne koncentracije.', 'Promjena mora slijediti koeficijente: ako nastane 2x jedne tvari s koeficijentom 2, tvari s koeficijentom 1 troši se x.', 'Množine bez dijeljenja volumenom daju krivi rezultat kad je Δν različit od nule.'] },
        { savjet: ['Provjera rezultata', 'Sve ravnotežne koncentracije moraju biti pozitivne. Na kraju ih uvrsti natrag u izraz i provjeri dobivaš li zadani Kc.'] },
        { provjera: { q: 'Za A(g) ⇌ 2 B(g) početna je c(A) = 0,50 mol dm⁻³ bez B, a u ravnoteži c(B) = 0,40 mol dm⁻³. Kolika je ravnotežna c(A)?', o: ['0,10 mol dm⁻³', '0,30 mol dm⁻³', '0,40 mol dm⁻³', '0,50 mol dm⁻³'], t: 1, exp: 'Za 0,40 mol dm⁻³ B troši se 0,20 mol dm⁻³ A, pa ostaje 0,30 mol dm⁻³.' } },
      ],
    },
    {
      id: 'analiza',
      naslov: 'Što konstanta govori o sastavu smjese',
      pokriva: [SASTAV],
      blokovi: [
        { p: '**Veličina konstante** pokazuje prema kojoj je strani ravnoteža pomaknuta. Ako je Kc vrlo velik (mnogo veći od 1), u ravnotežnoj smjesi prevladavaju produkti; ako je vrlo malen (mnogo manji od 1), prevladavaju reaktanti; ako je blizu 1, ima znatnih količina i jednih i drugih. To je gruba procjena i ne govori ništa o brzini reakcije. Konstanta se mijenja s temperaturom, a ne ovisi o početnim koncentracijama.' },
        { p: 'Za bilo koji sastav, i izvan ravnoteže, može se izračunati **reakcijski kvocijent Q**: izraz istog oblika kao Kc, ali s trenutačnim koncentracijama. Usporedba Q i Kc pokazuje kamo će reakcija ići.' },
        { tablica: { naslov: 'Usporedba Q i Kc', zaglavlje: ['Odnos', 'Što se događa', 'Koncentracije'], redci: [['Q < Kc', 'prevladava polazna reakcija (udesno)', 'produkti rastu, reaktanti padaju'], ['Q = Kc', 'sustav je u ravnoteži', 'stalne su'], ['Q > Kc', 'prevladava povratna reakcija (ulijevo)', 'produkti padaju, reaktanti rastu']] } },
        { primjer: { id: 'pr-q', pokriva: [SASTAV], q: 'Za H₂(g) + I₂(g) ⇌ 2 HI(g) pri nekoj je temperaturi Kc = 49. Smjesa ima c(H₂) = c(I₂) = 0,20 mol dm⁻³ i c(HI) = 2,0 mol dm⁻³. Je li u ravnoteži?', koraci: ['Q = 2,0² / (0,20 · 0,20) = 100', 'Q = 100 veće je od Kc = 49.', 'Kvocijent se mora smanjiti: HI se troši, a H₂ i I₂ nastaju.'], odgovor: 'Nije u ravnoteži; reakcija ide ulijevo.' } },
        { p: 'Ravnotežni sastav iz Kc i početnih koncentracija dobiva se tablicom u kojoj je promjena označena s x. Kad su početne koncentracije reaktanata jednake i u izrazu nastane potpuni kvadrat, dovoljno je korjenovati obje strane.' },
        { primjer: { id: 'pr-sastav', pokriva: [SASTAV, RACUN], q: 'Na početku su c(H₂) = c(I₂) = 1,00 mol dm⁻³, a HI nema. Kc = 49. Kakav je ravnotežni sastav?', koraci: ['Ravnoteža: c(H₂) = c(I₂) = 1,00 − x, c(HI) = 2x.', '49 = (2x)² / (1,00 − x)², pa korjenovanjem 7 = 2x / (1,00 − x).', '7,00 − 7x = 2x, pa je x = 0,778 mol dm⁻³.', 'c(H₂) = c(I₂) = 0,222 mol dm⁻³; c(HI) = 1,556 mol dm⁻³.'], odgovor: 'c(H₂) = c(I₂) ≈ 0,22 mol dm⁻³, c(HI) ≈ 1,56 mol dm⁻³; prevladava produkt.' } },
        { greske: ['Q ima isti oblik kao Kc, ali se u ravnoteži, i samo tada, s njim podudara.', 'Velik Kc ne znači da je reakcija brza.', 'Pri korjenovanju odaberi rješenje koje daje pozitivne koncentracije.'] },
        { provjera: { q: 'Za reakciju R(g) ⇌ P(g) vrijedi Kc = 0,001. Što prevladava u ravnotežnoj smjesi?', o: ['produkt P', 'obje tvari jednako', 'reaktant R', 'samo produkt P'], t: 2, exp: 'Omjer c(P) / c(R) iznosi 0,001, pa je reaktanta tisuću puta više nego produkta.' } },
      ],
    },
  ],

  kartice: [
    ['povratna reakcija', 'reakcija koja se odvija u oba smjera'],
    ['kemijska ravnoteža', 'stanje u kojem su brzine polazne i povratne reakcije jednake, a koncentracije stalne'],
    ['konstanta Kc', 'omjer ravnotežnih koncentracija produkata i reaktanata, svaka na potenciju svojega koeficijenta'],
    ['heterogena ravnoteža', 'ravnoteža s tvarima u više faza; čvrste tvari i čiste tekućine ne pišu se u Kc'],
    ['reakcijski kvocijent Q', 'izraz istog oblika kao Kc s trenutačnim koncentracijama'],
    ['Δν', 'razlika zbroja koeficijenata produkata i reaktanata koji ulaze u izraz'],
    ['konstanta obrnute reakcije', 'recipročna vrijednost konstante polazne reakcije'],
  ],

  vjezbe: [
    { id: 'v-faze', vrsta: 'razvrstaj', naslov: 'Ulazi li u izraz?', pokriva: [IZRAZ], q: 'Razvrstaj tvari prema tome pišu li se u izraz za Kc reakcije u kojoj sudjeluju.', skupine: ['piše se', 'ne piše se'], stavke: [
      ['CaO(s) pri raspadu vapnenca', 1, 'Čvrsta tvar ima stalnu koncentraciju, uključenu u konstantu.'],
      ['H₂O(g) u reakciji metana s vodenom parom', 0, 'Vodena para je plin i koncentracija joj se mijenja.'],
      ['H₂O(l) kao otapalo u razrijeđenoj otopini', 1, 'Voda kao otapalo ima praktički stalnu koncentraciju.'],
      ['Fe³⁺(aq) pri nastanku FeSCN²⁺', 0, 'Otopljenom ionu koncentracija se mijenja tijekom reakcije.'],
      ['Br₂(l) kao čista tekućina u ravnoteži s parom', 1, 'Čista tekućina ima stalnu koncentraciju i ne piše se.'],
      ['CO₂(g) pri raspadu vapnenca', 0, 'Plin se uvijek upisuje s ravnotežnom koncentracijom.'],
    ] },
    { id: 'v-nocl', vrsta: 'otvoreni', naslov: 'Od izraza do jednadžbe', pokriva: [IZRAZ], q: 'Plinskoj reakciji pripada Kc = c(NO)² · c(Cl₂) / c(NOCl)². Napiši jednadžbu reakcije, jedinicu konstante i izraz za konstantu jednadžbe NO(g) + ½ Cl₂(g) ⇌ NOCl(g).', kriteriji: ['Jednadžba je 2 NOCl(g) ⇌ 2 NO(g) + Cl₂(g).', 'Jedinica Kc je mol dm⁻³.', 'Nova konstanta je K′ = c(NOCl) / [c(NO) · c(Cl₂)^½], odnosno K′ = (1 / Kc)^½.'], ogledni: 'Brojnik daje produkte, a nazivnik reaktant: 2 NOCl(g) ⇌ 2 NO(g) + Cl₂(g). Δν = 3 − 2 = 1, pa je jedinica mol dm⁻³. Tražena je jednadžba obrnuta i podijeljena s 2, zato je K′ = c(NOCl) / [c(NO) · c(Cl₂)^½] = (1 / Kc)^½.' },
    { id: 'v-so3', vrsta: 'racun', naslov: 'Konstanta iz sastava', pokriva: [RACUN], q: 'U ravnoteži 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g) izmjereno je c(SO₂) = 0,20, c(O₂) = 0,10 i c(SO₃) = 0,60 mol dm⁻³. Izračunaj Kc.', polja: [['Kc', 90, 'dm³ mol⁻¹']], koraci: ['Kc = c(SO₃)² / [c(SO₂)² · c(O₂)]', 'Kc = 0,60² / (0,20² · 0,10) = 0,36 / 0,0040 = 90 dm³ mol⁻¹'], exp: 'Eksponenti su jednaki koeficijentima, a sve zadane koncentracije već su ravnotežne.' },
    { id: 'v-metanol', vrsta: 'racun', naslov: 'Tablica promjena', pokriva: [RACUN], q: 'U posudu od 1,0 dm³ stavljeno je 1,00 mol CO i 2,00 mol H₂. U ravnoteži CO(g) + 2 H₂(g) ⇌ CH₃OH(g) ima 0,60 mol metanola. Izračunaj ravnotežne koncentracije reaktanata i Kc.', polja: [['c(CO)', 0.4, 'mol dm⁻³'], ['c(H₂)', 0.8, 'mol dm⁻³'], ['Kc', 2.34, 'dm⁶ mol⁻²']], koraci: ['c(CO) = 1,00 − 0,60 = 0,40 mol dm⁻³', 'c(H₂) = 2,00 − 2 · 0,60 = 0,80 mol dm⁻³', 'Kc = 0,60 / (0,40 · 0,80²) = 2,34 dm⁶ mol⁻²'], exp: 'Za svaki mol metanola troše se jedan mol CO i dva mola H₂.' },
    { id: 'v-co', vrsta: 'racun', naslov: 'Sastav iz konstante', pokriva: [SASTAV, RACUN], q: 'Za CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g) pri nekoj je temperaturi Kc = 4,0. Na početku su c(CO) = c(H₂O) = 0,90 mol dm⁻³, a produkata nema. Izračunaj ravnotežne koncentracije.', polja: [['c(CO)', 0.3, 'mol dm⁻³'], ['c(H₂)', 0.6, 'mol dm⁻³']], koraci: ['4,0 = x² / (0,90 − x)²', '2,0 = x / (0,90 − x), pa je x = 0,60 mol dm⁻³', 'c(CO) = 0,90 − 0,60 = 0,30 mol dm⁻³; c(H₂) = x = 0,60 mol dm⁻³'], exp: 'Obje su strane potpuni kvadrati, pa se rješava korjenovanjem. Provjera: 0,60² / 0,30² = 4,0.' },
    { id: 'v-q', vrsta: 'razvrstaj', naslov: 'Kamo ide reakcija?', pokriva: [SASTAV], q: 'Za H₂(g) + I₂(g) ⇌ 2 HI(g) vrijedi Kc = 49. Koncentracije su navedene redom c(H₂), c(I₂), c(HI) u mol dm⁻³. Odredi što se događa.', skupine: ['udesno', 'u ravnoteži', 'ulijevo'], stavke: [
      ['0,20; 0,20; 0,20', 0, 'Q = 0,04 / 0,04 = 1, manje je od 49, pa nastaje HI.'],
      ['0,10; 0,10; 1,00', 2, 'Q = 1,00 / 0,010 = 100, veće je od 49, pa se HI troši.'],
      ['0,50; 0,020; 0,70', 1, 'Q = 0,49 / 0,010 = 49, jednako je konstanti.'],
      ['0,10; 0,40; 1,00', 0, 'Q = 1,00 / 0,040 = 25, manje je od 49, pa nastaje HI.'],
    ] },
    { id: 'v-postupak', vrsta: 'poredaj', naslov: 'Redoslijed rješavanja', pokriva: [SASTAV, RACUN], q: 'Poredaj korake za određivanje ravnotežnog sastava iz Kc i početnih koncentracija.', niz: ['Napiši uravnoteženu jednadžbu i izraz za Kc.', 'Upiši početne koncentracije svih tvari.', 'Izrazi promjene pomoću x prema koeficijentima.', 'Uvrsti ravnotežne koncentracije u izraz i riješi x.', 'Izračunaj sastav i provjeri dobiva li se zadani Kc.'], exp: 'Izraz i promjene ovise o jednadžbi, pa se ona postavlja prva, a provjera dolazi na kraju.' },
    { id: 'v-graf', vrsta: 'otvoreni', naslov: 'Čitanje grafičkih podataka', pokriva: [SASTAV], q: 'Tvari A, B i C su plinovi. Podatci za graf (t / min: c(A), c(B), c(C) u mol dm⁻³) glase: 0: 1,00; 1,20; 0,00. 2: 0,75; 0,70; 0,25. 4: 0,65; 0,50; 0,35. 6: 0,60; 0,40; 0,40. 8: 0,60; 0,40; 0,40. Odredi od kada se uočava ravnoteža, napiši jednadžbu i izračunaj Kc.', kriteriji: ['Ravnoteža se uočava od 6. minute jer se koncentracije više ne mijenjaju.', 'Iz promjena 0,40 : 0,80 : 0,40 slijedi A(g) + 2 B(g) ⇌ C(g).', 'Kc = c(C) / [c(A) · c(B)²] ≈ 4,2 dm⁶ mol⁻².'], ogledni: 'Od 6. minute koncentracije su stalne. A se smanji za 0,40, B za 0,80, a C poraste za 0,40 mol dm⁻³, pa je A(g) + 2 B(g) ⇌ C(g). Kc = 0,40 / (0,60 · 0,40²) ≈ 4,2 dm⁶ mol⁻².' },
  ],

  kviz: [
    { q: 'Koji izraz odgovara reakciji 2 NO(g) + O₂(g) ⇌ 2 NO₂(g)?', o: ['c(NO₂)² / [c(NO)² · c(O₂)]', 'c(NO)² · c(O₂) / c(NO₂)²', 'c(NO₂) / [c(NO) · c(O₂)]', '2 c(NO₂) / [2 c(NO) · c(O₂)]'], t: 0, pokriva: [IZRAZ], exp: 'Produkt ide u brojnik, reaktanti u nazivnik, a koeficijenti postaju eksponenti.' },
    { q: 'Kc = c(H₂)² · c(S₂) / c(H₂S)² pripada kojoj plinskoj reakciji?', o: ['2 H₂ + S₂ ⇌ 2 H₂S', '2 H₂S ⇌ 2 H₂ + S₂', 'H₂S ⇌ H₂ + S₂', '2 H₂S ⇌ H₂ + 2 S₂'], t: 1, pokriva: [IZRAZ], exp: 'H₂S je u nazivniku pa je reaktant, a eksponenti daju koeficijente 2, 2 i 1.' },
    { q: 'Koja je jedinica Kc za N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g)?', o: ['mol² dm⁻⁶', 'dm³ mol⁻¹', 'dm⁶ mol⁻²', 'mol dm⁻³'], t: 2, pokriva: [IZRAZ], exp: 'Δν = 2 − 4 = −2, pa je jedinica (mol dm⁻³)⁻².' },
    { q: 'Konstanta reakcije X ⇌ 2 Y iznosi 4,0 mol dm⁻³. Kolika je konstanta reakcije 2 Y ⇌ X?', o: ['4,0 dm³ mol⁻¹', '2,0 dm³ mol⁻¹', '16 dm³ mol⁻¹', '0,25 dm³ mol⁻¹'], t: 3, pokriva: [IZRAZ], exp: 'Obrnuta reakcija ima recipročnu konstantu, 1 / 4,0 = 0,25, i recipročnu jedinicu.' },
    { q: 'U ravnoteži A(g) + B(g) ⇌ C(g) koncentracije A, B i C su 0,50; 0,20 i 0,40 mol dm⁻³. Koliki je Kc?', o: ['4,0 dm³ mol⁻¹', '0,25 dm³ mol⁻¹', '0,57 dm³ mol⁻¹', '0,040 dm³ mol⁻¹'], t: 0, pokriva: [RACUN], exp: 'Kc = 0,40 / (0,50 · 0,20) = 4,0 dm³ mol⁻¹.' },
    { q: 'Za 2 A(g) ⇌ B(g) početna je c(A) = 1,0 mol dm⁻³ bez B, a u ravnoteži c(B) = 0,30 mol dm⁻³. Koliki je Kc?', o: ['0,75 dm³ mol⁻¹', '1,9 dm³ mol⁻¹', '0,61 dm³ mol⁻¹', '0,30 dm³ mol⁻¹'], t: 1, pokriva: [RACUN], exp: 'c(A) = 1,0 − 2 · 0,30 = 0,40, pa je Kc = 0,30 / 0,40² ≈ 1,9 dm³ mol⁻¹.' },
    { q: 'Za D(g) ⇌ E(g) + F(g) vrijedi Kc = 0,50 mol dm⁻³. U ravnoteži su c(E) = c(F) = 0,30 mol dm⁻³. Kolika je c(D)?', o: ['0,60 mol dm⁻³', '0,045 mol dm⁻³', '0,18 mol dm⁻³', '1,7 mol dm⁻³'], t: 2, pokriva: [RACUN], exp: 'c(D) = 0,30 · 0,30 / 0,50 = 0,18 mol dm⁻³.' },
    { q: 'Za neku je reakciju Kc = 2 · 10⁸. Što se može zaključiti o ravnotežnoj smjesi?', o: ['Reakcija je vrlo brza.', 'Prevladavaju reaktanti.', 'Koncentracije su jednake.', 'Prevladavaju produkti.'], t: 3, pokriva: [SASTAV], exp: 'Vrlo velik Kc znači da je ravnoteža pomaknuta prema produktima; o brzini ne govori.' },
    { q: 'Za R(g) ⇌ P(g) vrijedi Kc = 3,0. Koliki je udio množine P u ravnotežnoj smjesi R i P?', o: ['25 %', '33 %', '75 %', '100 %'], t: 2, pokriva: [SASTAV], exp: 'c(P) = 3 c(R), pa od četiri dijela smjese tri pripadaju P.' },
    { q: 'U nekom je trenutku Q veći od Kc. Što slijedi?', o: ['Koncentracije produkata smanjivat će se.', 'Koncentracije produkata povećavat će se.', 'Konstanta Kc povećat će se do Q.', 'Sustav je već u ravnoteži.'], t: 0, pokriva: [SASTAV], exp: 'Prevladava povratna reakcija dok se Q ne smanji na Kc; konstanta se pritom ne mijenja.' },
    { q: 'Na grafu c–t krivulja reaktanta pada pa postaje vodoravna iznad nule. Što to pokazuje?', o: ['Reaktant je potpuno potrošen.', 'Uspostavljena je ravnoteža uz preostali reaktant.', 'Obje su reakcije potpuno stale.', 'Reaktanta i produkta ima jednako.'], t: 1, pokriva: [SASTAV], exp: 'Stalna koncentracija veća od nule znači da u ravnotežnoj smjesi ostaje reaktanta, a reakcije i dalje teku.' },
  ],

  sazetak: [
    ['Ravnoteža', 'Polazna i povratna reakcija teku jednakom brzinom; koncentracije su stalne, ali ne nužno jednake.'],
    ['Izraz za Kc', 'Produkti u brojniku, reaktanti u nazivniku, koeficijenti su eksponenti; čvrste tvari i čiste tekućine ne pišu se.'],
    ['Preinake jednadžbe', 'Obrnuta reakcija: 1 / K. Koeficijenti pomnoženi s n: Kⁿ.'],
    ['Račun', 'Koristi ravnotežne koncentracije; kad nedostaju, napravi tablicu početak, promjena, ravnoteža.'],
    ['Procjena sastava', 'Velik Kc: prevladavaju produkti. Malen Kc: prevladavaju reaktanti.'],
    ['Q i Kc', 'Q < Kc: udesno; Q > Kc: ulijevo; Q = Kc: ravnoteža.'],
    ['Graf c–t', 'Vodoravne krivulje pokazuju ravnotežu, a omjer promjena daje koeficijente.'],
  ],

  ciljevi: [
    ['Pišem izraz za Kc s jedinicom i iz izraza pišem jednadžbu reakcije.', [IZRAZ]],
    ['Računam Kc iz sastava ravnotežne smjese i nepoznate koncentracije iz Kc.', [RACUN]],
    ['Analiziram sastav smjese s pomoću Kc, kvocijenta Q i grafičkih podataka.', [SASTAV]],
  ],
}

export default poglavlje
