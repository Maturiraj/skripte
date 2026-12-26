# Upute za poglavlja skripte iz Logike (Maturiraj, matura 2026./2027.)

Repo: /home/user/skripte-log (NE diraj git, mijenjaj samo svoju datoteku app/skripte/data/log/poglavlja/lNN.js).
Predložak datoteke već postoji i ima popis zahtjeva u zaglavlju: pročitaj ga i prepiši cijelu datoteku.
Oblik polja i blokova: app/skripte/wiewers/lekcija/README.md. Primjer: __tests__/skripte/primjeri/racunski.js (+ zajednicko.js). Puno uzorno poglavlje drugog predmeta: /home/user/skripte/app/skripte/data/pig/poglavlja/p05.js.
Provjera: node app/skripte/wiewers/lekcija/provjeri.mjs log NN  → mora javiti „U redu”.

## Sadržaj
- oznaka 'LOG-NN'; dijagnostika 5; lekcije 3–5; vježbe 4–6; kviz 12 (t: svaki indeks 2–4 puta; točan najdulji u najviše 4 od 12; netočni uvjerljivi i slične duljine); kartice 10–14; sazetak; ciljevi.
- Svaki zahtjev poglavlja: lekcija, riješeni primjer s koracima, vježba s obrazloženjem, cilj (pokriva: ['LOG-…']). Poglavlje bez zahtjeva: NE koristi blok 'primjer' (kostur to zasad ne dopušta; riješeni primjer kao blok savjet ['Primjer', …]), pokriva: [].
- Zahtjev koji dijele poglavlja (LOG-09-003: poglavlja 3, 4, 5): svako od njih obrađuje svoj dio i ima sve četiri stvari.
- Vrste vježbi: otvoreni, razvrstaj, poredaj, racun. Tekst: samo **podebljano** i *kurziv*, bez HTML-a.

## Oznake (kao u katalogu NCVVO-a)
¬ ∧ ∨ → ↔ ∀ ∃ ⊥; istinosne vrijednosti „i” i „n”; iskazna slova P, Q, R; predikati Vxy, Dx; prirodna dedukcija u Fitchevu stilu s pravilima u∧, i∧, u∨, i∨, u⊥, u¬, i¬, u→, i→, u↔, i↔, u∃, i∃, u∀, i∀ (u = uvođenje, i = isključivanje) te teoremima modus tollens, hipotetički silogizam, De Morganovi (i za kvantifikatore), svođenje veznika. Izvod prikaži blokom tablica ['Redak','Sud','Opravdanje'], dubinu poddokaza označi s „│ ”.
Katalog: /tmp/claude-0/s/690341871937/scratchpad/dl/LOG-2027.pdf (pdftotext; simboli se u tekstu gube pa stranicu po potrebi iscrtaj pdftoppm i pogledaj). Ne prepisuj njegove primjere ni zadatke.

## Točnost
- SVAKU istinosnu tablicu, valjanost, protuprimjer, ekvivalentnost, zadovoljivost i izvod provjeri skriptom (python, sve interpretacije; za logiku prvoga reda male konačne domene). Skripte spremaj u /tmp/claude-0/s/690341871937/scratchpad/log-provjere/.
- Gdje se udžbenici razilaze u nazivlju (npr. „alternacija”, „disjunkcija”, odnosi pojmova), provjeri u pouzdanom izvoru i navedi to učeniku jednom rečenicom.
- Sve izvorno, prirodan hrvatski za maturanta, bez tvrdnji o učestalosti na maturi i bodovima.
