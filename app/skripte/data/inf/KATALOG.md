# Informatika: audit i usklađenost s katalogom

## Izvori

| Izvor | Što je korišteno |
|---|---|
| [Ispitni katalog 2026./2027.](https://www.ncvvo.hr/wp-content/uploads/2026/09/INF-2027.pdf) | ishodi, struktura i bodovanje; SHA-256 `884d2929c409cd377756a8967fd05dd60ed4b6029e0159ca62b2fc6cc64bbc7a` |
| [Ispitni katalog 2025./2026.](https://www.ncvvo.hr/wp-content/uploads/2025/09/INF-2026.pdf) | usporedba: ishodi i struktura su isti, primjeri u C-u sada koriste `cout` umjesto `printf` |
| [Provedeni ispiti NCVVO-a](https://www.ncvvo.hr/kategorija/drzavna-matura/provedeni-ispiti/) | 10 ispita s ključevima, oba roka od 2021./2022. do 2025./2026.; od 2016. do 2021. samo za usporedbu učestalosti |

NCVVO dopušta besplatno korištenje ispitnih materijala, ali ne i komercijalno. Zato su svi zadatci u skripti **autorski**: preuzet je samo oblik zadatka.

## Struktura ispita

100 minuta, 36 zadataka, 50 bodova, jedna razina.

| Područje | Zadataka | Bodova | Moduli |
|---|---|---|---|
| Informacije i digitalna tehnologija (A) | 15 | 18 (36 %) | 1, 2, 3 |
| Računalno razmišljanje i programiranje (B) | 16 | 27 (54 %) | 4, 5, 6 |
| Digitalna pismenost i e-društvo (C, D) | 5 | 5 (10 %) | 7 |

## Audit staroga kostura

| Stara cjelina | Nalaz | Odluka |
|---|---|---|
| Algoritmi: pseudokod, složenost | složenosti nema u katalogu ni u pregledanim ispitima; ispiti od 2022. koriste Python i C | izbačeno, zamijenjeno pisanjem programa |
| Python: funkcije, liste, rječnici | nema ih u ishodima, pomoćnoj knjižici ni u deset ispita | izbačeno; ostaju varijable, grananje i petlje, uz C++ |
| Baze podataka: SQL, normalizacija | nema ishoda; „baza podataka” javlja se samo kao netočan odgovor | izbačeno |
| Računalne mreže: TCP/IP, protokoli | nema ishoda; pojavljuju se brzina prijenosa i zapis IPv4 adrese | svedeno na poglavlje Prijenos podataka |
| Digitalni sustavi: logička vrata | sklopova nema u ishodima; traže se izrazi i tablice istinitosti | zamijenjeno modulom Logički izrazi |
| *Nedostajalo je* | dvojni komplement, slika, RLE, putanje, crtanje, licence, tablice i grafikoni, sigurnost | dodano |

## Učestalost u deset ispita (2022. – 2026.)

Broj ispita u kojima je tema pronađena pretragom teksta; tema se katkad javlja i samo kao dio zadatka.

| Tema | Ispita |
|---|---|
| brojevni sustavi, dvojni komplement, prijenos podataka, tablica istinitosti | 10 |
| petlje for i while, znamenke i ostatak, crtanje (modul crtaj) | 10 |
| licence i autorska prava, tablice i grafikoni | 10 |
| slika i pikseli, sažimanje, ASCII | 8 |
| zlonamjerni programi i phishing | 7 |
| SQL, liste, vlastite funkcije, složenost | 0 |

## Pokrivenost ishoda

Povezivanje poglavlja s ishodima je naše; katalog navodi samo ishode. Svako poglavlje ima polje `catalogOutcomes`, a test `__tests__/skripte/informatika.test.jsx` pada ako neki ishod ostane nepokriven.

| Ishod | Poglavlja |
|---|---|
| A.1.1. | grada-racunala |
| A.1.2. | mape-i-datoteke |
| A.1.3. | sazimanje-podataka |
| A.1.4. | brojevni-sustavi, dvojni-komplement, memorija-i-tekst, slika-i-boje, prijenos-podataka |
| A.1.5. | tablica-istinitosti, logicki-uvjet-iz-teksta |
| B.1.1. | varijable-i-operatori, tipicni-algoritmi, modul 6 |
| B.1.2. | logicki-uvjet-iz-teksta, varijable-i-operatori, matematicki-izrazi, grananje, program-s-grananjem |
| B.1.3. | grananje, moduli 5 i 6 |
| C.1.1. | uredski-alati, internet-i-suradnja |
| C.1.2. | prijenos-podataka, internet-i-suradnja |
| C.1.3. | internet-i-suradnja |
| D.1.1. | autorska-prava-i-licence |
| D.1.2. | sigurnost-na-internetu |

## Kad se katalog promijeni

1. Usporedi novi PDF s ovim i ažuriraj SHA-256.
2. Promijeni module, zatim kostur predmeta `inf` u `../../data.js`; test uspoređuje naslove.
3. Svaki novi program pokreni u Pythonu i C++-u prije objave.
