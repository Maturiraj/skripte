// K-D10 · Radioaktivni raspad. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski.
const poglavlje = {
  broj: 10,
  oznaka: 'K-D10',
  naslov: 'Radioaktivni raspad',
  uvod: 'Neke se atomske jezgre same od sebe mijenjaju i pritom izbacuju čestice. Tako od jednoga kemijskog elementa nastaje drugi. U ovom poglavlju učiš što nastaje α-raspadom i β-raspadom te kako taj događaj zapisati jednadžbom.',
  trajanje: '50 min',

  dijagnostika: [
    { q: 'Što u zapisu ²³⁸₉₂U označuje broj 92?', o: ['broj neutrona u jezgri', 'ukupan broj protona i neutrona', 'broj protona u jezgri', 'relativnu masu elektrona'], t: 2, exp: 'Donji broj je protonski (atomski) broj Z, a on određuje o kojem je elementu riječ. Gornji broj, 238, nukleonski je broj.', lekcija: 'jezgra' },
    { q: 'Od čega se sastoji α-čestica?', o: ['od dva protona i dva neutrona', 'od jednog protona i jednog neutrona', 'od četiri protona i dva elektrona', 'od dva elektrona i dva neutrona'], t: 0, exp: 'α-čestica jednaka je jezgri helija-4, pa ima nukleonski broj 4 i protonski broj 2.', lekcija: 'alfa' },
    { q: 'Odakle potječe elektron koji izlazi pri β-raspadu?', o: ['iz vanjske ljuske atoma', 'iz unutarnje ljuske atoma', 'iz susjedne molekule', 'iz jezgre, pri pretvorbi neutrona'], t: 3, exp: 'U jezgri se neutron pretvori u proton, elektron i antineutrino. Elektron odmah napušta jezgru.', lekcija: 'beta' },
    { q: 'Što mora biti jednako na obje strane jednadžbe nuklearne reakcije?', o: ['broj atoma svakoga elementa', 'zbroj nukleonskih i zbroj protonskih brojeva', 'samo zbroj masenih brojeva svih neutrona', 'broj elektrona u ljuskama svih atoma'], t: 1, exp: 'Za razliku od kemijske reakcije, element se može promijeniti. Čuvaju se ukupni nukleonski broj i ukupni naboj.', lekcija: 'jednadzbe' },
    { q: 'Kako se α-raspadom mijenja protonski broj jezgre?', o: ['poveća se za 1', 'smanji se za 2', 'smanji se za 4', 'ostane isti'], t: 1, exp: 'α-čestica odnosi dva protona, pa je nova jezgra dva mjesta ranije u periodnome sustavu.', lekcija: 'alfa' },
  ],

  lekcije: [
    {
      id: 'jezgra',
      naslov: 'Nestabilna jezgra i njezin zapis',
      pokriva: ['KEM-14-010', 'KEM-14-011'],
      blokovi: [
        { p: 'Atomska jezgra građena je od **protona** i **neutrona**, koje zajednički zovemo **nukleoni**. **Protonski (atomski) broj** Z jest broj protona, a **nukleonski (maseni) broj** A zbroj protona i neutrona. Broj neutrona zato je N = A − Z.' },
        { p: 'Jezgru određenoga sastava zovemo **nuklid** i pišemo s A gore i Z dolje ispred simbola: ¹⁴₆C ima A = 14 i Z = 6, dakle 6 protona i 8 neutrona. Isti nuklid zovemo i ugljik-14.' },
        { p: 'Neki su nuklidi **nestabilni**. Njihove se jezgre same od sebe preobražavaju i pritom odašilju zračenje. Ta se pojava zove **radioaktivni raspad**. Početna se jezgra često zove **jezgra roditelj**, a nastala **jezgra kći**. Za pojedinu jezgru ne možemo predvidjeti trenutak raspada, ali možemo predvidjeti što će nastati ako znamo vrstu raspada.' },
        { tablica: { naslov: 'Čestice u jednadžbama raspada', zaglavlje: ['Čestica', 'Zapis', 'Nukleonski broj', 'Naboj (donji broj)'], redci: [
          ['α-čestica (jezgra helija)', '⁴₂He ili α', '4', '+2'],
          ['β-čestica (elektron)', '⁰₋₁e ili β⁻', '0', '−1'],
          ['proton', '¹₁p', '1', '+1'],
          ['neutron', '¹₀n', '1', '0'],
          ['antineutrino', 'ν̄', '0', '0'],
          ['γ-zračenje', 'γ', '0', '0'],
        ] } },
        { kljuc: ['Kemijska i nuklearna promjena', 'U kemijskoj reakciji mijenjaju se veze i elektroni, a jezgre ostaju iste. U radioaktivnom raspadu mijenja se **jezgra**, pa može nastati **drugi element**.'] },
        { primjer: {
          id: 'pr-zapis', pokriva: ['KEM-14-010', 'KEM-14-011'],
          q: 'Za nuklid ²²⁶₈₈Ra odredi broj protona i neutrona. Zatim navedi nukleonski i protonski broj jezgre kojoj bi se oduzela dva protona i dva neutrona.',
          koraci: ['Protona ima Z = 88.', 'Neutrona ima A − Z = 226 − 88 = 138.', 'Bez dva protona i dva neutrona: A = 226 − 4 = 222, Z = 88 − 2 = 86.', 'Protonski broj 86 ima radon, pa je to ²²²₈₆Rn.'],
          odgovor: '²²⁶₈₈Ra ima 88 protona i 138 neutrona. Nova je jezgra ²²²₈₆Rn.',
        } },
        { provjera: { q: 'Koliko neutrona ima jezgra ¹³¹₅₃I?', o: ['53 neutrona', '131 neutron', '184 neutrona', '78 neutrona'], t: 3, exp: 'Broj neutrona dobivamo oduzimanjem: 131 − 53 = 78.' } },
      ],
    },
    {
      id: 'alfa',
      naslov: 'α-raspad',
      pokriva: ['KEM-14-010', 'KEM-14-011'],
      blokovi: [
        { p: 'Pri **α-raspadu** jezgra izbacuje **α-česticu**: dva protona i dva neutrona povezana u jezgru helija, ⁴₂He. Nastaju dvije čestice, α-čestica i nova jezgra.' },
        { p: 'Nova jezgra ima **nukleonski broj manji za 4** i **protonski broj manji za 2**. Zato je to element koji je u periodnome sustavu **dva mjesta ispred** početnoga. α-raspad tipičan je za teške jezgre, poput urana, radija i polonija.' },
        { formula: { naziv: 'Opći zapis α-raspada', izraz: 'X(A, Z) → Y(A − 4, Z − 2) + ⁴₂He', velicine: [['X', 'početna jezgra', ''], ['Y', 'jezgra kći', ''], ['A', 'nukleonski broj početne jezgre', ''], ['Z', 'protonski broj početne jezgre', '']], uvjet: 'u zagradi su redom nukleonski i protonski broj; u jednadžbi se pišu lijevo gore i lijevo dolje uz simbol' } },
        { p: 'Primjer: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He. Provjera: 238 = 234 + 4 i 92 = 90 + 2.' },
        { savjet: ['Simbol čitaj iz protonskog broja', 'Najprije izračunaj A i Z nove jezgre, a tek onda u periodnome sustavu potraži simbol elementa s tim Z. Nukleonski broj ne određuje element.'] },
        { primjer: {
          id: 'pr-alfa', pokriva: ['KEM-14-010', 'KEM-14-011'],
          q: 'Polonij-210, ²¹⁰₈₄Po, raspada se α-raspadom. Koje čestice nastaju? Napiši jednadžbu.',
          koraci: ['α-raspad daje α-česticu ⁴₂He i jezgru kćer.', 'Nukleonski broj kćeri: 210 − 4 = 206.', 'Protonski broj kćeri: 84 − 2 = 82, a to je olovo, Pb.'],
          odgovor: 'Nastaju α-čestica i jezgra olova-206: ²¹⁰₈₄Po → ²⁰⁶₈₂Pb + ⁴₂He.',
        } },
        { greske: ['„Pri α-raspadu protonski broj manji je za 4.” Za 4 se smanjuje nukleonski broj, a protonski za 2.', '„Nova jezgra i dalje je isti element.” Promjenom broja protona nastaje drugi element.'] },
        { provjera: { q: 'Koja jezgra nastaje α-raspadom jezgre ²²²₈₆Rn?', o: ['²¹⁸₈₄Po', '²¹⁸₈₆Rn', '²²⁰₈₄Po', '²²²₈₇Fr'], t: 0, exp: 'A = 222 − 4 = 218, Z = 86 − 2 = 84. Element s protonskim brojem 84 je polonij.' } },
      ],
    },
    {
      id: 'beta',
      naslov: 'β-raspad',
      pokriva: ['KEM-14-010', 'KEM-14-011'],
      blokovi: [
        { p: 'Pri **β-raspadu** (točnije β⁻-raspadu) jedan se **neutron u jezgri pretvori u proton**, a pritom nastaju **elektron** i **antineutrino**: ¹₀n → ¹₁p + ⁰₋₁e + ν̄. Elektron i antineutrino napuštaju jezgru. Elektron izbačen iz jezgre zovemo **β-česticom**.' },
        { p: 'Jezgra ima jedan neutron manje i jedan proton više. Ukupan broj nukleona zato je **isti**, a **protonski broj veći je za 1**. Nastaje element **jedno mjesto iza** početnoga. β-raspad tipičan je za jezgre koje imaju previše neutrona u odnosu na protone, primjerice ¹⁴C ili ¹³¹I.' },
        { formula: { naziv: 'Opći zapis β⁻-raspada', izraz: 'X(A, Z) → Y(A, Z + 1) + ⁰₋₁e + ν̄', velicine: [['X', 'početna jezgra', ''], ['Y', 'jezgra kći', ''], ['A', 'nukleonski broj, isti prije i poslije raspada', ''], ['Z', 'protonski broj početne jezgre', ''], ['ν̄', 'antineutrino', '']] } },
        { p: 'Antineutrino nema naboj, a nukleonski mu je broj 0, pa ne mijenja račun. U mnogim se školskim jednadžbama ne piše. Postoji i β⁺-raspad, u kojem iz jezgre izlazi pozitron i protonski se broj smanjuje; kad ovdje piše β-raspad, misli se na β⁻.' },
        { primjer: {
          id: 'pr-beta', pokriva: ['KEM-14-010', 'KEM-14-011'],
          q: 'Jod-131, ¹³¹₅₃I, β-radioaktivan je. Predvidi koje čestice nastaju i napiši jednadžbu.',
          koraci: ['β-raspad daje elektron ⁰₋₁e, antineutrino ν̄ i jezgru kćer.', 'Nukleonski broj ostaje 131.', 'Protonski broj: 53 + 1 = 54, a to je ksenon, Xe.', 'Provjera donjih brojeva: 54 + (−1) = 53.'],
          odgovor: 'Nastaju jezgra ksenona-131, elektron i antineutrino: ¹³¹₅₃I → ¹³¹₅₄Xe + ⁰₋₁e + ν̄.',
        } },
        { greske: ['„β-čestica je elektron koji je atom izgubio iz ljuske.” To bi bila ionizacija. β-elektron nastaje u jezgri.', '„Elektron ima protonski broj −1, pa se Z jezgre smanji.” Zbroj donjih brojeva mora ostati isti, pa jezgra kći ima Z veći za 1.'] },
        { provjera: { q: 'Što nastaje β-raspadom jezgre ²⁴₁₁Na?', o: ['²⁴₁₀Ne i elektron', '²⁰₉F i α-čestica', '²⁴₁₂Mg i elektron', '²³₁₁Na i neutron'], t: 2, exp: 'A ostaje 24, a Z se poveća s 11 na 12. To je magnezij; izlaze i elektron i antineutrino.' } },
      ],
    },
    {
      id: 'jednadzbe',
      naslov: 'Kako napisati i dopuniti jednadžbu raspada',
      pokriva: ['KEM-14-011'],
      blokovi: [
        { p: 'U svakoj jednadžbi raspada vrijede dva pravila: **zbroj gornjih brojeva** (nukleonskih) jednak je lijevo i desno i **zbroj donjih brojeva** (naboja) jednak je lijevo i desno. Iz tih se dvaju pravila može pronaći bilo koji nepoznati član.' },
        { tablica: { zaglavlje: ['Što izlazi', 'Promjena A', 'Promjena Z', 'Pomak u periodnome sustavu'], redci: [
          ['α-čestica', '−4', '−2', 'dva mjesta unatrag'],
          ['β-čestica', '0', '+1', 'jedno mjesto naprijed'],
          ['samo γ-zračenje', '0', '0', 'nema pomaka'],
        ] } },
        { p: '**γ-zračenje** je elektromagnetsko zračenje velike energije. Često prati α-raspad ili β-raspad, kad nova jezgra ima višak energije. Ono ne mijenja ni A ni Z.' },
        { savjet: ['Postupak u četiri koraka', '1. Zapiši početni nuklid s A i Z. 2. S desne strane zapiši česticu koja izlazi. 3. Izračunaj A i Z nove jezgre. 4. Iz Z odredi simbol i provjeri oba zbroja.'] },
        { primjer: {
          id: 'pr-nepoznanica', pokriva: ['KEM-14-011'],
          q: 'Dopuni jednadžbu: X → ²³⁷₉₃Np + ⁴₂He. Koji je nuklid X i koja je to vrsta raspada?',
          koraci: ['Gornji brojevi: A = 237 + 4 = 241.', 'Donji brojevi: Z = 93 + 2 = 95, a to je americij, Am.', 'Desno izlazi α-čestica, pa je riječ o α-raspadu.'],
          odgovor: 'X je ²⁴¹₉₅Am: ²⁴¹₉₅Am → ²³⁷₉₃Np + ⁴₂He, α-raspad.',
        } },
        { greske: ['Pisanje α-čestice na lijevu stranu: pri raspadu ona nastaje, pa stoji desno od strelice.', 'Zbrajanje samo gornjih brojeva. Uvijek provjeri i donje, uključujući −1 kod elektrona.'] },
        { provjera: { q: 'Koja čestica nedostaje: ⁹⁰₃₈Sr → ⁹⁰₃₉Y + ? + ν̄', o: ['⁴₂He', '⁰₋₁e', '¹₀n', '¹₁p'], t: 1, exp: 'Gornji broj čestice je 90 − 90 = 0, a donji 38 − 39 = −1. To je elektron.' } },
      ],
    },
    {
      id: 'nizovi',
      naslov: 'Više raspada zaredom',
      pokriva: ['KEM-14-010', 'KEM-14-011'],
      blokovi: [
        { p: 'Jezgra kći može i sama biti radioaktivna. Tada slijedi novi raspad, pa još jedan, sve dok ne nastane stabilna jezgra. Takav se slijed zove **radioaktivni niz**. Niz koji počinje uranom-238 završava stabilnim olovom-206.' },
        { p: 'Početak toga niza: ²³⁸₉₂U → ²³⁴₉₀Th (α), zatim ²³⁴₉₀Th → ²³⁴₉₁Pa (β) i ²³⁴₉₁Pa → ²³⁴₉₂U (β). Nakon jednoga α-raspada i dvaju β-raspada ponovno imamo uran, ali **drugi izotop**, s četiri nukleona manje.' },
        { p: 'Nukleonski broj mijenjaju samo α-raspadi, pa se njihov broj računa prvi. Zatim iz protonskih brojeva slijedi broj β-raspada.' },
        { formula: { naziv: 'Broj raspada u nizu', izraz: 'N(α) = (A₁ − A₂) / 4;  N(β) = Z₂ − Z₁ + 2 · N(α)', velicine: [['N(α), N(β)', 'broj α-raspada i broj β-raspada', ''], ['A₁, Z₁', 'nukleonski i protonski broj početne jezgre', ''], ['A₂, Z₂', 'nukleonski i protonski broj konačne jezgre', '']], uvjet: 'za niz samo od α-raspada i β⁻-raspada' } },
        { primjer: {
          id: 'pr-niz', pokriva: ['KEM-14-010', 'KEM-14-011'],
          q: 'Torij-232, ²³²₉₀Th, nizom α-raspada i β-raspada prelazi u ²⁰⁸₈₂Pb. Koliko je kojih raspada i koje čestice pritom izlaze? Napiši ukupnu jednadžbu.',
          koraci: ['Promjena nukleonskoga broja: 232 − 208 = 24, pa je α-raspada 24 : 4 = 6.', 'Šest α-raspada smanjilo bi Z na 90 − 12 = 78.', 'Konačni je Z = 82, pa su potrebna 82 − 78 = 4 β-raspada.', 'Provjera donjih brojeva: 82 + 6 · 2 + 4 · (−1) = 90.'],
          odgovor: 'Šest α-raspada i četiri β-raspada: ²³²₉₀Th → ²⁰⁸₈₂Pb + 6 ⁴₂He + 4 ⁰₋₁e + 4 ν̄.',
        } },
        { provjera: { q: 'Jezgra doživi jedan α-raspad, a zatim dva β-raspada. Kako se konačna jezgra razlikuje od početne?', o: ['To je isti element s nukleonskim brojem manjim za 4.', 'To je element dva mjesta ispred, s istim nukleonskim brojem.', 'To je element jedno mjesto iza, s nukleonskim brojem manjim za 4.', 'To je ista jezgra jer se promjene poništavaju.'], t: 0, exp: 'Z: −2 + 1 + 1 = 0, pa je element isti. A: −4, pa nastaje drugi izotop.' } },
      ],
    },
  ],

  kartice: [
    ['radioaktivni raspad', 'spontana preobrazba nestabilne atomske jezgre uz odašiljanje zračenja'],
    ['nukleoni', 'protoni i neutroni u jezgri'],
    ['protonski broj Z', 'broj protona; određuje element'],
    ['nukleonski broj A', 'zbroj protona i neutrona'],
    ['nuklid', 'atomska vrsta s određenim brojem protona i neutrona'],
    ['α-čestica', 'jezgra helija, ⁴₂He: dva protona i dva neutrona'],
    ['β-čestica', 'elektron izbačen iz jezgre, ⁰₋₁e'],
    ['antineutrino', 'čestica bez naboja koja nastaje uz elektron pri β⁻-raspadu'],
    ['α-raspad', 'A se smanji za 4, a Z za 2'],
    ['β-raspad', 'A ostaje isti, a Z se poveća za 1'],
    ['γ-zračenje', 'elektromagnetsko zračenje iz jezgre; ne mijenja A ni Z'],
    ['radioaktivni niz', 'slijed raspada koji traje dok ne nastane stabilna jezgra'],
  ],

  vjezbe: [
    {
      id: 'v-cestice', vrsta: 'razvrstaj', naslov: 'Koji je to raspad?', pokriva: ['KEM-14-010'],
      q: 'Svakom opisu pridruži vrstu raspada.',
      skupine: ['α-raspad', 'β-raspad'],
      stavke: [
        ['iz jezgre izlazi jezgra helija', 0, 'α-čestica je jezgra helija-4.'],
        ['iz jezgre izlaze elektron i antineutrino', 1, 'Tako se neutron pretvara u proton.'],
        ['nukleonski broj smanji se za 4', 0, 'Odlaze dva protona i dva neutrona.'],
        ['nastaje element s protonskim brojem većim za 1', 1, 'U jezgri je jedan proton više.'],
        ['¹⁴₆C prelazi u ¹⁴₇N', 1, 'A je isti, a Z je porastao sa 6 na 7.'],
        ['²²⁶₈₈Ra prelazi u ²²²₈₆Rn', 0, 'A je manji za 4, a Z za 2.'],
      ],
    },
    {
      id: 'v-kci', vrsta: 'racun', naslov: 'Jezgra kći nakon α-raspada', pokriva: ['KEM-14-010', 'KEM-14-011'],
      q: 'Plutonij-239, ²³⁹₉₄Pu, raspada se α-raspadom. Odredi nukleonski broj, protonski broj i broj neutrona jezgre kćeri.',
      polja: [['nukleonski broj', 235, '', 0], ['protonski broj', 92, '', 0], ['broj neutrona', 143, '', 0]],
      koraci: ['A = 239 − 4 = 235', 'Z = 94 − 2 = 92', 'N = 235 − 92 = 143'],
      exp: 'Nastaje uran-235: ²³⁹₉₄Pu → ²³⁵₉₂U + ⁴₂He.',
    },
    {
      id: 'v-niz', vrsta: 'racun', naslov: 'Koliko je raspada?', pokriva: ['KEM-14-010', 'KEM-14-011'],
      q: 'Uran-235, ²³⁵₉₂U, nizom α-raspada i β-raspada prelazi u stabilni ²⁰⁷₈₂Pb. Koliko se dogodi α-raspada, a koliko β-raspada?',
      polja: [['α-raspada', 7, '', 0], ['β-raspada', 4, '', 0]],
      koraci: ['(235 − 207) : 4 = 7 α-raspada', 'Z nakon sedam α-raspada: 92 − 14 = 78', '82 − 78 = 4 β-raspada'],
      exp: 'Broj α-raspada slijedi iz promjene nukleonskoga broja, a broj β-raspada iz razlike protonskih brojeva.',
    },
    {
      id: 'v-redoslijed', vrsta: 'poredaj', naslov: 'Početak uranova niza', pokriva: ['KEM-14-011'],
      q: 'Poredaj nuklide redom kojim nastaju, počevši od urana-238, ako su raspadi redom α, β, β, α.',
      niz: ['²³⁸₉₂U', '²³⁴₉₀Th', '²³⁴₉₁Pa', '²³⁴₉₂U', '²³⁰₉₀Th'],
      exp: 'α-raspad smanjuje A za 4 i Z za 2, a svaki β-raspad povećava Z za 1 i ne mijenja A.',
    },
    {
      id: 'v-tricij', vrsta: 'otvoreni', naslov: 'Od vodika do helija', pokriva: ['KEM-14-010', 'KEM-14-011'],
      q: 'Tricij, ³₁H, β-radioaktivan je izotop vodika. Napiši jednadžbu njegova raspada, navedi sve nastale čestice i objasni što se dogodilo u jezgri.',
      kriteriji: ['točna jednadžba: ³₁H → ³₂He + ⁰₋₁e (s antineutrinom ili bez njega)', 'navodi da nastaju jezgra helija-3, elektron i antineutrino', 'objašnjava da se jedan neutron pretvorio u proton'],
      ogledni: '³₁H → ³₂He + ⁰₋₁e + ν̄. Nastaju jezgra helija-3, elektron (β-čestica) i antineutrino. Jedan od dvaju neutrona pretvorio se u proton, pa je Z porastao s 1 na 2, a A je ostao 3.',
    },
    {
      id: 'v-ispravak', vrsta: 'otvoreni', naslov: 'Pronađi pogrešku', pokriva: ['KEM-14-011'],
      q: 'Netko je napisao: ¹³⁷₅₅Cs → ¹³⁷₅₄Xe + ⁰₋₁e, i tvrdi da je to β-raspad. Objasni pogrešku i napiši ispravnu jednadžbu.',
      kriteriji: ['uočava da zbroj donjih brojeva nije očuvan: 54 + (−1) = 53, a ne 55', 'zaključuje da jezgra kći ima Z = 56, a to je barij', 'piše ¹³⁷₅₅Cs → ¹³⁷₅₆Ba + ⁰₋₁e (s antineutrinom ili bez njega)'],
      ogledni: 'Donji se brojevi ne slažu jer je 54 + (−1) = 53, a lijevo je 55. Pri β-raspadu Z raste za 1, pa nastaje barij: ¹³⁷₅₅Cs → ¹³⁷₅₆Ba + ⁰₋₁e + ν̄.',
    },
    {
      id: 'v-usporedba', vrsta: 'otvoreni', naslov: 'Dva puta iz iste skupine', pokriva: ['KEM-14-010'],
      q: 'Zamišljena nestabilna jezgra ima protonski broj Z i nukleonski broj A. Usporedi jezgru kćer i nastale čestice kad se raspadne α-raspadom i kad se raspadne β-raspadom.',
      kriteriji: ['za α-raspad navodi α-česticu i jezgru s A − 4 i Z − 2', 'za β-raspad navodi elektron (i antineutrino) te jezgru s A i Z + 1', 'ističe da u oba slučaja nastaje drugi element'],
      ogledni: 'α-raspadom nastaju α-čestica i jezgra s nukleonskim brojem A − 4 i protonskim brojem Z − 2. β-raspadom nastaju elektron, antineutrino i jezgra s brojevima A i Z + 1. U oba se slučaja mijenja Z, pa nastaje drugi element.',
    },
  ],

  kviz: [
    { q: 'Koje čestice nastaju β⁻-raspadom, uz jezgru kćer?', o: ['proton i neutron', 'elektron i antineutrino', 'jezgra helija i elektron', 'pozitron i neutron'], t: 1, pokriva: ['KEM-14-010'], exp: 'Neutron se pretvara u proton, a iz jezgre izlaze elektron i antineutrino.' },
    { q: 'Koja je čestica jednaka α-čestici?', o: ['jezgra helija-4', 'jezgra vodika-2', 'atom vodika-1', 'jezgra litija-6'], t: 0, pokriva: ['KEM-14-010'], exp: 'α-čestica ima dva protona i dva neutrona, kao jezgra ⁴₂He.' },
    { q: 'Koja jednadžba točno prikazuje α-raspad radija-226?', o: ['²²⁶₈₈Ra → ²²²₈₄Po + ⁴₂He', '²²⁶₈₈Ra → ²²⁶₈₉Ac + ⁰₋₁e', '²²⁶₈₈Ra → ²²⁴₈₆Rn + ²₂He', '²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He'], t: 3, pokriva: ['KEM-14-011'], exp: 'A: 226 = 222 + 4 i Z: 88 = 86 + 2. Radon ima protonski broj 86.' },
    { q: 'Što nastaje β-raspadom ugljika-14?', o: ['¹⁴₅B i pozitivan elektron', '¹⁰₄Be i jezgra helija', '¹⁴₇N i elektron', '¹³₆C i slobodan neutron'], t: 2, pokriva: ['KEM-14-010', 'KEM-14-011'], exp: 'Z raste sa 6 na 7, a A ostaje 14. Uz elektron nastaje i antineutrino.' },
    { q: 'Dopuni jednadžbu: ²¹⁴₈₄Po → X + ⁴₂He. Što je X?', o: ['²¹⁰₈₂Pb', '²¹⁰₈₆Rn', '²¹⁴₈₃Bi', '²¹⁸₈₆Rn'], t: 0, pokriva: ['KEM-14-011'], exp: 'A = 214 − 4 = 210 i Z = 84 − 2 = 82, dakle olovo.' },
    { q: 'Koji nuklid β-raspadom daje ³²₁₆S?', o: ['³²₁₇Cl', '³⁶₁₈Ar', '³²₁₅P', '³¹₁₅P'], t: 2, pokriva: ['KEM-14-011'], exp: 'Prije β-raspada Z je za 1 manji, a A jednak: ³²₁₅P → ³²₁₆S + ⁰₋₁e + ν̄.' },
    { q: 'Kako se broj neutrona mijenja u α-raspadu, odnosno u β-raspadu?', o: ['u oba se smanji za 2', 'smanji se za 2, odnosno za 1', 'smanji se za 4, odnosno ne mijenja se', 'smanji se za 2, odnosno poveća za 1'], t: 1, pokriva: ['KEM-14-010'], exp: 'α-čestica odnosi dva neutrona, a u β-raspadu jedan neutron postaje proton.' },
    { q: 'Koliko je α-raspada i β-raspada potrebno da ²³⁸₉₂U prijeđe u ²⁰⁶₈₂Pb?', o: ['6 α i 8 β', '8 α i 10 β', '5 α i 0 β', '8 α i 6 β'], t: 3, pokriva: ['KEM-14-010', 'KEM-14-011'], exp: '(238 − 206) : 4 = 8 α-raspada. Zatim 82 − (92 − 16) = 6 β-raspada.' },
    { q: 'Jezgra odašilje samo γ-zračenje. Što se događa s A i Z?', o: ['Oba broja ostaju ista.', 'A je manji za 1, Z je isti.', 'A je isti, Z je veći za 1.', 'Oba su broja manja za 1.'], t: 0, pokriva: ['KEM-14-011'], exp: 'γ-zračenje nema ni nukleone ni naboj; jezgra samo gubi višak energije.' },
    { q: 'Radij, element 2. skupine, doživi α-raspad. U kojoj je skupini periodnoga sustava nastali element?', o: ['u 1. skupini', 'u 18. skupini', 'u 4. skupini', 'u 16. skupini'], t: 1, pokriva: ['KEM-14-010'], exp: 'Radij (Z = 88) α-raspadom daje radon (Z = 86), plemeniti plin iz 18. skupine.' },
    { q: 'Koji zapis točno prikazuje β-raspad kobalta-60?', o: ['⁶⁰₂₇Co → ⁶⁰₂₆Fe + ⁰₋₁e + ν̄', '⁶⁰₂₇Co + ⁰₋₁e → ⁶⁰₂₆Fe + ν̄', '⁶⁰₂₇Co → ⁶⁰₂₈Ni + ⁰₋₁e + ν̄', '⁶⁰₂₇Co → ⁵⁶₂₅Mn + ⁴₂He + ν̄'], t: 2, pokriva: ['KEM-14-011'], exp: 'Pri β-raspadu elektron nastaje, a Z se poveća za 1: 27 = 28 + (−1).' },
    { q: 'Nuklid X nakon jednoga α-raspada i jednoga β-raspada daje ²³³₉₁Pa. Što je X?', o: ['²³⁷₉₄Pu', '²³⁷₉₀Th', '²²⁹₉₀Th', '²³⁷₉₂U'], t: 3, pokriva: ['KEM-14-011'], exp: 'Unatrag: A = 233 + 4 = 237, Z = 91 + 2 − 1 = 92.' },
  ],

  sazetak: [
    ['Zapis nuklida', 'Gore nukleonski broj A, dolje protonski broj Z. Neutrona je A − Z.'],
    ['α-raspad', 'Nastaju α-čestica ⁴₂He i jezgra s A − 4 i Z − 2.'],
    ['β-raspad', 'Neutron → proton + elektron + antineutrino. A je isti, Z veći za 1.'],
    ['γ-zračenje', 'Može pratiti raspad; ne mijenja A ni Z.'],
    ['Jednadžba', 'Zbroj gornjih i zbroj donjih brojeva jednaki su na obje strane.'],
    ['Nizovi', 'Broj α-raspada = promjena A : 4; broj β-raspada slijedi iz promjene Z.'],
  ],

  ciljevi: [
    ['Predviđam koje čestice i koja jezgra nastaju α-raspadom i β-raspadom.', ['KEM-14-010']],
    ['Pišem i dopunjujem jednadžbe radioaktivnoga raspada čuvajući nukleonski i protonski broj.', ['KEM-14-011']],
    ['Određujem broj α-raspada i β-raspada u radioaktivnom nizu.', ['KEM-14-010', 'KEM-14-011']],
  ],
}

export default poglavlje
