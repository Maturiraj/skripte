# Upute za jedno poglavlje Filozofije (maturiraj.hr, državna matura 2026./2027.)

Napiši JEDNU datoteku `/home/user/skripte/app/skripte/data/fil/poglavlja/fNN.js` (`const poglavlje = {...}; export default poglavlje`). Ništa drugo ne mijenjaj i ne commitaj.

## Ulaz
- Stavke tvog poglavlja: `python3 -c "import json;[print(z['id'],'|',z['stavka']) for z in json.load(open('/home/user/skripte/app/skripte/data/fil/katalog.json')) if z['poglavlje']==N]"`
- Naslov i opis: `/home/user/skripte/app/skripte/data/fil/meta.js`. Raspored svih poglavlja je ondje, pa ne obrađuj naširoko ono što pripada drugom poglavlju.
- Katalog (tekst): `/tmp/claude-0/s/555357937572/scratchpad/kat/FIL.txt` (traži rg-om, ne čitaj cijeli).
- Oblik podataka: uzorak `/home/user/skripte/app/skripte/data/bio/poglavlja/b02.js`. Pročitaj samo redke 1-60 i od `vjezbe:` po potrebi.

## Sadržaj
- polja: broj, oznaka ('F01'…), naslov (kao u meta.js), uvod (2-3 rečenice), trajanje, dijagnostika (točno 5: q,o[4],t,exp,lekcija), lekcije (3-6: id, naslov, pokriva, blokovi), vjezbe (7-10), kviz (točno 12: q,o[4],t,pokriva,exp), sazetak [[pojam, tekst]], kartice [[pojam, značenje]] (10-16), ciljevi [[rečenica u 1. licu, [id-evi]]].
- blokovi: {p}, {kljuc:[naslov,tekst]}, {savjet:[naslov,tekst]}, {greske:[…]}, {tablica:{naslov?,zaglavlje,redci}}, {primjer:{id,pokriva,q,koraci[≥2],odgovor}}, {provjera:{q,o,t,exp}}. Nema slika. U tekstu je dopušteno samo **podebljano**.
- vježbe samo ovih vrsta: otvoreni {id,vrsta,naslov,pokriva,q,kriteriji[≥2, svaki 1 bod],ogledni}; razvrstaj {…,skupine:[..],stavke:[[tekst, indeksSkupine, obrazloženje≥15 znakova]],}; poredaj {…,q,niz:[točan redoslijed],exp}. Barem 3 otvorena, među njima jedan s kratkim vlastitim zamišljenim tekstom za analizu.
- SVAKA stavka (id) mora biti u `pokriva` barem jedne lekcije, jednog primjera, jedne vježbe i u ciljevima. Koristi isključivo id-eve svojega poglavlja. I svaki kviz ima pokriva.
- Za stavke tipa „Ishod x.y.z“: pokrij ih stvarnom radnjom koju traže (prepoznaje, definira, tumači, razlikuje, uspoređuje, vrednuje…) na gradivu poglavlja.

## Kvaliteta
- Sve izvorno. Ne prepisuj udžbenike, tuđe skripte ni NCVVO zadatke.
- Činjenice i pripisivanje autorima provjeri (WebSearch preko ToolSearch, prvenstveno plato.stanford.edu; iep.utm.edu). Izravne citate NE koristi, osim ako si ih provjerio u pouzdanom izvoru; bolje parafraziraj i jasno reci da je parafraza. Zamišljene likove i primjere jasno označi kao zamišljene. Sporna tumačenja navedi kao tumačenja.
- Bez tvrdnji o tome što je na maturi često i bez bodova koji nisu u katalogu.
- Prirodan i točan hrvatski (standard, pravopisno uredan) za maturanta; obraćaj se s „ti“, rodno neutralno gdje ide. Hrvatsko nazivlje.
- Netočni odgovori moraju biti uvjerljivi i slične duljine kao točan; točan NE smije sustavno biti najdulji (cilj: najdulji u najviše trećini pitanja). Položaj točnog odgovora (t) rasporedi ravnomjerno 0-3 u dijagnostici, provjerama i kvizu.
- Ciljana veličina 30-45 KB. Piši odmah cijelu datoteku, bez dugog planiranja.

## Provjera
`node /tmp/claude-0/s/555357937572/scratchpad/kat/check.mjs N` mora ispisati OK. U završnoj poruci: samo „OK“ i do 3 retka o tvrdnjama u koje nisi posve siguran.

## Dopune
- Dopušteno je i *kurziv* (naslovi djela). Blokovi i vrste vježbi ostaju kao gore. Identitet i popis poglavlja su u meta.js (PREDMET).
- Česte pogreške koje izbjegni: distraktor iz posve drugog područja (odaje rješenje), rješenje koje spominje nešto čega nema u zadatku, vježba koja se oslanja na podebljanje u stavkama.

## Segmenti obitelji „drustveni” (kostur, README u app/skripte/wiewers/lekcija/README.md)
Dodatni blokovi: {autor:{ime,razdoblje?,djelo?,teza,pojmovi?,prigovor?}}, {usporedba:{zaglavlje,redci}}, {izvor:{naslov,podrijetlo,tekst,pitanja:[[pitanje,odgovor]]}}. Primjer svih oblika: /home/user/skripte/__tests__/skripte/primjeri/drustveni.js.
Segmenti na razini poglavlja: citanje:[{id,naslov,podrijetlo,pokriva,odlomci:[],pitanja:[{q,o[4],t,exp}]}], pisanje:[{id,naslov,pokriva,zadatak,opseg:[od,do],plan:[],kriteriji:[[naziv,opis,bodovi]],ogledni}]. Pitanje se u cijelom predmetu ne smije ponoviti.
Provjera ovakvoga poglavlja: iz /home/user/skripte `node app/skripte/wiewers/lekcija/provjeri.mjs fil N` (mora „U redu”; vrijedi umjesto check.mjs).

## Poglavlja 21-24 (esej)
Svako ima barem 2 segmenta `citanje` s autorskim tekstovima i barem 2 segmenta `pisanje` (opseg i bodovi kriterija su naši, ne predstavljaj ih kao službene). Službene sastavnice vrednovanja i broj bodova eseja navodi samo točno prema katalogu (FIL.txt, poglavlja 3 i 5): upotreba pojmova (6 pojmova), argumentacija (5 problema), primjeri i navodi, kompozicija; ukupno 44 boda; 150 minuta za cijeli ispit. Tekstovi za analizu su autorski i tako označeni.
