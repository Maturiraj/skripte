# Uputa za autora poglavlja (Biologija, matura 2026./2027., maturiraj.hr)
Pišeš JEDNO poglavlje NN. Mijenjaš samo dvije datoteke:
- /home/user/skripte/app/skripte/data/bio/poglavlja/bNN.js (samo podatci, `export default poglavlje`)
- /home/user/skripte/app/skripte/wiewers/bio/slike/bNN.jsx (autorski SVG crteži, završava s `export default { ime: Komponenta, ... }` u jednom retku)
Ne diraj druge datoteke, ne radi git naredbe, ne pokreći podagente.

## Prvo pročitaj
1. .../poglavlja/b01.js cijelu: uzor za oblik, ton i dubinu. Ista polja, iste vrste blokova i vježbi.
2. .../wiewers/bio/slike/b01.jsx i .../wiewers/lekcija/slike.module.css (uvoz: `import s from '../../lekcija/slike.module.css'`) te .../wiewers/lekcija/README.md (oblik podataka): stil crteža. Pomoćne komponente koje ti trebaju napiši u svojoj datoteci.
3. Zahtjeve: `grep '"poglavlje": N}' /home/user/skripte/app/skripte/data/bio/katalog.json`
4. .../data/bio/meta.js: opseg susjednih poglavlja, da ne ponavljaš i da upućuješ na prava.

## Sadržaj
- 6 do 9 lekcija; `trajanje` procijeni prema opsegu. SVAKA stavka iz kataloga mora imati lekciju (`pokriva`), riješeni primjer s postupkom, vježbu s obrazloženjem ili kriterijima i cilj. Obradi stavku stvarno; oznaka bez sadržaja je greška.
- Opseg i dubina: gimnazijska biologija, dovoljno za najbolji uspjeh na maturi. Objašnjenje uzroka važnije je od popisa. Svaka lekcija završava blokom `provjera`.
- 5 dijagnostičkih pitanja, 12 do 14 pitanja u kvizu, 11 do 15 vježbi raznih vrsta (barem jedna `oznaci` nad vlastitim crtežom, račun gdje je prirodan, 6+ `otvoreni`), 14 do 20 kartica, sažetak, ciljevi.
- 3 do 5 crteža, barem dva interaktivna (klizač, odabir, korak po korak) koji stvarno pokazuju proces, ne ukras. Komponenta za vježbu `oznaci` prima `bezNaziva` i tada prikazuje samo brojeve. viewBox do 400 px širine, natpisi u SVG-u barem 14 jedinica i bez preklapanja, `role="img"` i `aria-label`; gumbi izvan SVG-a imaju dostupne nazive. id-evi u <defs> počinju s `bNN-`. Nema stanja koje se postavlja u efektu ni slučajnih brojeva pri iscrtavanju.
- Kviz: jedan nedvojbeno točan odgovor, uvjerljivi ometači od stvarnih zabluda, točni odgovori ravnomjerno na A/B/C/D (svaki 2–4 puta), točan nije prepoznatljiv po duljini. `exp` objašnjava zašto je točno i zašto su glavni ometači krivi.
- Ne smiju se podudarati s pitanjima NCVVO-a, udžbenika ni drugih skripti: sve je autorsko. Ne piši tvrdnje o tome što je često na ispitu.
- Brojčane i manje poznate činjenice provjeri u pouzdanom izvoru (WebSearch/ web-fetch nisu nužni za opće školsko znanje; prednost imaju OpenStax Biology 2e, NCBI, enciklopedija.hr, struna.ihjj.hr, sveučilišni izvori). Ne izmišljaj podatke; podatke u zadatku koji su zamišljeni izrijekom nazovi zamišljenima.

## Jezik
Standardni hrvatski, obraćanje na „ti”, kratke i jasne rečenice, školsko nazivlje (npr. ugljikov(IV) oksid, stanica, tkivna tekućina). Bez duge crte (—), bez uzvika, bez HTML-a; dopušteno je **podebljano** i *kurziv* (znanstveni nazivi). Rodno neutralno gdje se obraćaš učeniku. Indeksi i naboji kao Unicode (CO₂, Na⁺). `id` lekcija bez dijakritika i jedinstveni; id primjera počinje `pr-`, vježbe `v-`.

## Provjera
`cd /home/user/skripte && node app/skripte/wiewers/lekcija/provjeri.mjs bio NN` mora ispisati „U redu”. Dodatno: svaka vježba `razvrstaj` i `poredaj` ima samo jedno obranjivo rješenje, a kriteriji traže samo ono što pitanje pita. Crteže iscrtaj na 390 px u zasebnoj stranici (Playwright je dostupan) i pogledaj sva stanja. Zatim sam pročitaj cijelo poglavlje kao stručni recenzent i popravi činjenice, račune i dvosmislena pitanja. ESLint bez grešaka: kopiraj .jsx u /home/user/.sastavi/skripte-0ef9cb na isto mjesto i ondje pokreni `npx eslint --quiet app/skripte/wiewers/bio/slike/bNN.jsx`.

## Izvješće (NAJVIŠE 6 redaka)
Izvori koje si otvorio (URL i koja činjenica), što nastavnik treba provjeriti, nesigurnosti. Bez prepričavanja sadržaja.
