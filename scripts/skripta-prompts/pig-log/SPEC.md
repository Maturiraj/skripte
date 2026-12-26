# Upute za pisanje poglavlja skripte (Maturiraj)

Repo: /home/user/skripte (grana već postavljena; NE diraj git, NE mijenjaj druge datoteke).
Uzorak formata: /tmp/claude-0/s/690341871937/scratchpad/b01.js (pročitaj prvih ~130 redaka i završetak; tamo su dijagnostika, lekcije, blokovi, vježbe, kviz, kartice, sažetak, ciljevi).
Vrste blokova i vježbi: app/skripte/wiewers/lekcija/Lekcija.jsx (funkcija Blok) i Zadaci.jsx (vrste: poredaj, razvrstaj, racun, otvoreni; NE koristi 'oznaci' ni blok 'slika').
Format vježbi: poredaj {niz (točan redoslijed), exp}; razvrstaj {skupine, stavke:[[opis, indeksSkupine, obrazloženje>=15 zn.]]}; racun {polja:[[ime, točanBroj, jedinica, relTolerancija?]], koraci, exp}; otvoreni {kriteriji (>=2), ogledni}. Svaka: id, vrsta, naslov, q, pokriva.
Datoteka: `// komentar` + `const poglavlje = {...}` + `export default poglavlje`. Samo podaci. U tekstu je dopušteno jedino **podebljano** (nema HTML/markdowna).

## Obvezno (automatski test)
- polja: broj, oznaka, naslov, uvod, trajanje ('45 min'), dijagnostika (5 pitanja, svako s `lekcija`=id lekcije), lekcije (3–5), vjezbe (4–6), kviz (12 pitanja), kartice ([pojam, značenje], 10–14), sazetak ([naslov, tekst]), ciljevi ([tekst, [ID-ovi]]).
- svaka lekcija: id, naslov, pokriva[], blokovi[] (p, tablica, kljuc [naslov,tekst], savjet [naslov,tekst], greske [..], primjer, provjera).
- primjer: {id, pokriva, q, koraci (>=2), odgovor}.
- SVAKI ID zahtjeva poglavlja mora biti u pokriva: barem jedne lekcije, jednog primjera, jedne vježbe i jednog cilja. U pokriva (lekcije, primjeri, vježbe, kviz) smiju biti samo ID-ovi ovog poglavlja; svako kviz pitanje ima pokriva.
- pitanja {q, o:[4 različita], t: indeks točnog, exp (>25 znakova)}. U kvizu t je ravnomjerno raspoređen (svaki indeks 2–4 puta). Točan odgovor je najdulji u najviše trećini pitanja (ciljaj); netočni su uvjerljivi i slične duljine.
- id-ovi (lekcija, primjera, vježbi) jedinstveni.

## Kvaliteta
- Sve izvorno. Ne prepisuj udžbenike, tuđe skripte, tekst kataloga ni NCVVO zadatke. Bez tvrdnji o učestalosti na maturi i bodovima.
- Prirodan, točan hrvatski za maturanta (18 god.); konkretni hrvatski primjeri; kratke rečenice. Rodno: izbjegavaj ili „riješio ili riješila”.
- Svaki zahtjev stvarno obrađen: objašnjenje, riješen primjer s koracima, vježba i obrazloženje. Glagol zahtjeva (imenuje/uspoređuje/objašnjava/analizira/predlaže) mora se vidjeti u vježbi.
- Politika: neutralno, bez stranačkih vrijednosnih sudova; razlikuj opis od procjene.
- PROPISI I PODACI: provjeri u važećem izvoru (Ustav i zakoni: narodne-novine.nn.hr, sabor.hr, zakon.hr; izbori: izbori.hr; vlada.gov.hr, hnb.hr, dzs.hr, europa.eu) alatima WebSearch/WebFetch/curl. Datum provjere je 26. 12. 2026. (današnji datum). Pazi na izmjene 2023.–2026. (izborne jedinice, broj ministarstava, euro, Schengen itd.). Ne navodi ono što nisi potvrdio/la; radije izostavi promjenjive brojke i imena dužnosnika.
- U poglavlje dodaj polje `provjera: { datum: '2026-12-26', izvori: [['naziv', 'https://…'], …] }` i kao zadnji blok zadnje lekcije `{ savjet: ['Provjereno 26. 12. 2026.', 'Izvori: <nazivi propisa/institucija bez URL-ova, s brojevima NN ako su potvrđeni>. Prije ispita provjeri je li bilo izmjena.'] }`.

## Poglavlja bez kataloških zahtjeva
Ako poglavlje nema zahtjeva, svugdje stavi `pokriva: []` (lekcije, primjeri, vježbe, kviz), a u ciljevima prazan popis ID-ova. U uvodu jednom rečenicom reci da je to dodatna priprema koja povezuje gradivo.

## Napomene iz prve skupine
- Testove pokreće voditelj; ti provjeri samo da se datoteka parsira i da su ti indeksi i pokrivenost ispravni.
