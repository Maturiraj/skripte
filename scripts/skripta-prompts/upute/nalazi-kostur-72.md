# Nalazi neovisnog pregleda kostura (#72)

Pregledan je SHA 2f1b9d3, a stanje vrijedi za 0d8a627. Putanje su u `app/skripte/wiewers/lekcija/`.

1. **Riješeno.** Gost nije mogao čitati prvo poglavlje, jer crteži kao React komponente ne putuju s poslužitelja. Sada ih učitava `Prvo<Predmet>.jsx`.
2. **Riješeno generatorom.** `level` u datoteci pristupa mora biti jednak `predmet.razina` („A” ili „B”), inače poveznica otvara izbor razine.
3. **Otvoreno.** `Zadaci.jsx`, `Racun`: uz `inputMode="decimal"` tipkovnica na iPhoneu nema minus, pa se negativan broj ne može upisati (nije isprobano na uređaju). `broj()` neka prihvati i znak „−”.
4. **Otvoreno, potvrđeno u pregledniku.** `napredak.js`: kad `setItem` ne uspije, a zapis već postoji, klik na „Lekcija je gotova” ne radi ništa. Prijedlog: `if (staro && (staro.tekst === tekst || staro.bezPohrane))`.
5. **Poznato, nije prepreka.** Napredak nije vezan uz račun, pa ga učenici na istom računalu dijele. Isto vrijedi za postojeće skripte.
6. **Otvoreno, sitno.** `Racun` prihvaća 1 % odstupanja i za cijele brojeve. Slušanje se ne zaustavlja pri promjeni kartice (viđeno u kodu). Poveznice u kazalu visoke su 38 px na računalu.

Uz to: registracija predmeta vlastitom datotekom, da se PR-ovi ne sudaraju u `wiewers/index.js` i `data.js`.
