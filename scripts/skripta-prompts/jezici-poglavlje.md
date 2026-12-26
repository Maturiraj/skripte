# Poglavlje skripte za strani jezik

Oblik i opća pravila: `app/skripte/wiewers/lekcija/README.md`. Ovdje je ono što jezici imaju dodatno.

Jedna datoteka `app/skripte/data/<predmet>/poglavlja/p<nn>.js`: samo podaci, bez uvoza,
`const poglavlje = { ... }; export default poglavlje`.
Prvi redak: `// @autorski: zadatci i obrazloženja izvorni su i nisu službeni ispitni zadatci ni ključevi.`

## Oblik

```js
{ broj: 1 /* kao u imenu datoteke */, oznaka: 'A01' /* redni broj unutar razine */, naslov, uvod /* 2–3 rečenice */, trajanje: '50 min',
  snimke: { s1: [['Lena', 'Hallo ...'], ['Jonas', '...']] },   // samo kad se sluša
  dijagnostika: [ 5 × { q, o: [4], t: 0-3, exp, lekcija: 'id-lekcije' } ],
  lekcije: [ 3–4 × { id, naslov, pokriva: [oznake], blokovi: [...] } ],
  kartice: [ 14–18 × [pojam, značenje] ],
  vjezbe: [ 6–8 ],
  kviz: [ 10–12 × { q, o: [4], t, pokriva: [oznake], exp } ],
  sazetak: [ 5–7 × [naslov, tekst] ],
  ciljevi: [ 4–6 × ['Znam ...', [oznake]] ] }
```

Blokovi lekcije (objekt s jednim ključem):
`{p}`, `{kljuc:[naslov,tekst]}`, `{savjet:[naslov,tekst]}`, `{greske:[tekst]}`,
`{tablica:{naslov?,zaglavlje:[],redci:[[]]}}`,
`{primjer:{id:'pr-..',pokriva:[],q,koraci:[≥2],odgovor}}`,
`{provjera:{q,o:[4],t,exp}}`, `{slika:'s1', opis:'...'}` (reproduktor snimke).
Svaka lekcija ima barem jedan `primjer` i jednu `provjera`.

Vježbe (`id: 'v-..'`, `vrsta`, `naslov`, `pokriva`, `q`, po želji `slika: 's2'` za snimku):
- `razvrstaj`: `skupine: []`, `stavke: [[opis, indeksSkupine, zaštoObrazloženje]]` (opisi različiti, ≥5 stavki)
- `poredaj`: `niz: []` u točnom redoslijedu (svi elementi različiti, jedini mogući redoslijed), `exp`
- `otvoreni`: `kriteriji: [≥2]`, `ogledni`
Druge vrste ne koristi.

U tekstu je dopušten samo `**podebljani**` dio (ne u `o`, `niz`, `kartice`, `koraci` smiju).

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
- Česte zamke distraktora: razgovorni dativ uz genitivne prijedloge, pripovjedački prezent, oblik koji prolazi uz drugo značenje (suradnja, drugi veznik). Rečenica mora isključiti sve osim ključa.
- Ogledni odgovor mora ispunjavati sve vlastite kriterije, a primjeri moraju poštovati pravilo koje poglavlje uči.
- Zadatak mora biti rješiv iz onoga što učenik vidi. Kod slušanja pitanje vježbe ne ponavlja prijepis.
- Snimke: vlastiti dijalog ili monolog, prirodan govorni jezik, 80–250 riječi.
- Čitanje: vlastiti tekst kao `{p}` blokovi na ciljnom jeziku (A dulji, B kraći).
- Pisanje: otvorene vježbe s provjerljivim kriterijima i oglednim tekstom tražene duljine.
- Imena i podatci u primjerima izmišljeni su.

## Provjera

`node scripts/skripta-prompts/provjeri-poglavlje.mjs <predmet> <nn>` mora ispisati „U redu”.
