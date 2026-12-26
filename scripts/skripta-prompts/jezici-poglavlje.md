# Poglavlje skripte za strani jezik

Oblik: `app/skripte/wiewers/lekcija/README.md` i primjer `__tests__/skripte/primjeri/jezici.js`.
Popunjava se datoteka `app/skripte/data/<predmet>/poglavlja/n<nn>.js` (samo podaci, bez uvoza).
Prvi redak: `// @autorski: zadatci i obrazloženja izvorni su i nisu službeni ispitni zadatci ni ključevi.`

Opseg: dijagnostika 5, lekcije 3–4 (svaka s primjerom i provjerom), kartice 14–18, vježbe 6–8, kviz 10–12.

## Pravila

- Svaka oznaka zahtjeva poglavlja mora biti u `pokriva` barem jedne lekcije, jednog primjera,
  jedne vježbe i u `ciljevi`. Nema oznaka izvan popisa.
- Objašnjenja na hrvatskom (standard), primjeri i zadatci na ciljnom jeziku, na razini iz kataloga
  (A = viša, približno B2; B = osnovna, približno B1 / A2+).
- Sve je izvorno: ne prepisuj udžbenike, tuđe skripte ni tekst NCVVO zadataka.
- Ne piši koliko se često nešto pojavljuje na maturi ni koliko nosi bodova.
- Netočni odgovori: uvjerljivi (tipične pogreške učenika), slične duljine kao točan i jednoznačno
  netočni. Nijedan distraktor ne smije biti obranjiv u drugom registru ili čitanju rečenice.
  Točan odgovor ravnomjerno po A–D i najčešće nije najdulji.
- Zadatak mora biti rješiv iz onoga što učenik vidi. Kod slušanja pitanje vježbe ne ponavlja prijepis.
- Slušanje: segment `slusanje`, vlastiti dijalog ili monolog, prirodan govorni jezik, 80–250 riječi.
- Čitanje: segment `citanje`, vlastiti tekst (A dulji, B kraći).
- Pisanje: segment `pisanje`, provjerljivi kriteriji i ogledni tekst tražene duljine.
- Imena i podatci u primjerima izmišljeni su.

- Tekst pitanja mora biti svojstven poglavlju (ne „Welcher Satz ist richtig?”): pitanja se ne smiju ponavljati među poglavljima.

## Segmenti i zajednički zahtjevi

- Datoteka n<nn>.js već postoji s popisom zahtjeva u zaglavlju; prepiši je cijelu (prvi redak `@autorski`, popis zahtjeva smiješ izostaviti). `broj` i `naslov` zadrži, `oznaka` 'A<nn>' ili 'B<nn>'.
- Stavke segmenata (`citanje`, `slusanje`, `pisanje`) imaju `id`, `naslov`, `pokriva`; pitanja u njima kao ostala pitanja.
- Zahtjev koji dijeli više poglavlja: pokrij ga i ovdje (lekcija, primjer, vježba, cilj), osim ako ne pristaje temi.

## Provjera

`node app/skripte/wiewers/lekcija/provjeri.mjs <predmet> <nn>` mora ispisati „U redu”.
