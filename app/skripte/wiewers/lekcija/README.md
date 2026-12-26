# Kostur skripte

Zajednički motor za nove predmete: lekcije, zadatci, napredak i popis poglavlja. Predmet donosi samo podatke i crteže. Kostur se zbog jednoga predmeta ne mijenja: promjena ide u zaseban PR.

## Novi predmet

1. Kloniraj `Maturiraj/podaci` (grana `feat/rokovi-2027`) pokraj modula i izradi predmet:

```
node app/skripte/wiewers/lekcija/napravi.mjs --predmet NJEM-A --podaci ../podaci
```

Nastaju `meta.js`, `tema.js`, `katalog.json`, `poglavlja/index.js` i prazna poglavlja s popisom zahtjeva u zaglavlju. Postojeće se datoteke ne prepisuju.

2. Popuni poglavlje. Kratak primjer svake obitelji je u `__tests__/skripte/primjeri/`.
3. Provjeri ga bez pokretanja aplikacije: `node app/skripte/wiewers/lekcija/provjeri.mjs nje-a 02`.
4. U `meta.js` upiši opis za učenika i postavi `implemented` na `true`. Uvod mijenjaj ondje, a izgled u `tema.js`.
5. Kad je gotovo prvo poglavlje, ponovi naredbu iz 1. koraka uz `--upisi`. Izrađuje prikaz i upisuje predmet u `data.js` i `wiewers/index.js`. Predmet koji već ima vlastiti prikaz traži i `--zamijeni`.

6. Nakon pregleda sadržaja ponovi naredbu uz `--objavi`. Nastaju `pristup/<predmet>.js` i `wiewers/<predmet>/Prvo<Predmet>.jsx`: predmet tada dolazi na popis skripti, prvo poglavlje čita i gost, a ostala traže besplatan račun. Bez te datoteke učenik predmet ne vidi.

Test po predmetu nije potreban: `__tests__/skripte/predmeti.test.js` sam pronalazi svaku mapu s datotekom `katalog.json`.

**Pazi:** `podaci` sadrže razradu ishoda, ali ne uvijek i stupac „sadržajna osnova” iz kataloga. Ako ga katalog predmeta ima, dopuni `katalog.json` tim stavkama.

## Obitelji

`obitelj` u `meta.js` određuje kartice poglavlja i njihove nazive. Kartica bez sadržaja se ne prikazuje.

| Obitelj | Predmeti | Kartice | Blokovi namijenjeni toj obitelji |
|---|---|---|---|
| `jezici` | NJEM, TAL, SPA, FRA, LAT, GRK | Gramatika, Vokabular, Čitanje, Slušanje, Prijevod, Vježbe, Pisanje, Kviz, Sažetak | `obrazac`, `usporedba` |
| `racunski` | FIZ, KEM, INF, LOG, BIO | Gradivo, Formule, Vježbe, Kviz, Kartice, Sažetak | `formula`, `pokus`, `slika` |
| `drustveni` | SOC, PSI, POV, GEO, PIG, ETI, FIL, VJE, LIU, GLU | Gradivo, Pojmovi, Izvori, Vježbe, Esej, Kviz, Sažetak | `autor`, `usporedba`, `vrijeme`, `izvor` |
| `materinski` | SRP, CES, MAG, ITA | Gradivo, Polazni tekst, Vježbe, Esej, Kviz, Pojmovi, Sažetak | `djelo`, `stil`, `usporedba`, `vrijeme`, `izvor` |

Svaki predmet smije koristiti svaki blok.

## Tema

Izgled predmeta je jedna datoteka, `data/<predmet>/tema.js`. Sva su polja neobvezna.

| Polje | Što mijenja |
|---|---|
| `akcent`, `akcent2`, `naAkcentu` | glavna i druga boja te tekst na gumbu |
| `pozadina`, `povrsina`, `povrsina2`, `tekst`, `prigusen`, `isticanje` | podloga i tekst |
| `naslovFont`, `tekstFont`, `fontovi` | nizovi fontova i popis CSS datoteka koje ih učitavaju |
| `uzorak` | CSS pozadina preko cijele stranice, primjerice blagi prijelaz |
| `znak` | SVG tekst u naslovu predmeta i poglavlja |
| `nazivi`, `redoslijed` | drugi nazivi i redoslijed kartica, primjerice `{ gradivo: 'Teorija' }` i `['gradivo', 'citanje']` |

Boje se pišu kao `#rrggbb`. Zajednički test odbija temu s preslabim kontrastom. U crtežima za boju predmeta koristi `var(--a)`.

## Katalog

`{ id, str, razrada, stavka, poglavlje }`: `id` je jedinstven, `str` je stranica PDF-a, a `poglavlje` broj iz `meta.js` ili popis brojeva. Zahtjev s popisom poglavlja pokrivaju zajedno, a provjerava se kad su sva gotova. Poglavlje bez kataloških zahtjeva, primjerice ispitna strategija, u `meta.js` ima `bezZahtjeva: true`, a u njemu je `pokriva` prazan popis.

Svaki zahtjev gotovoga poglavlja mora imati lekciju, riješeni primjer, vježbu s obrazloženjem ili kriterijima i cilj. Povezuje ih polje `pokriva: ['id', …]`.

## Poglavlje

| Polje | Oblik |
|---|---|
| `oznaka`, `naslov`, `uvod`, `trajanje` | tekst |
| `dijagnostika` | pitanja s poljem `lekcija` (id lekcije koju treba pročitati) |
| `lekcije` | `{ id, naslov, pokriva, blokovi }` |
| `kartice` | `[pojam, značenje]` |
| `vjezbe` | vidi dolje |
| `kviz` | pitanja s poljem `pokriva`, najmanje osam |
| `sazetak` | `[naslov, tekst]` |
| `ciljevi` | `[rečenica, ['id', …]]` |

**Pitanje:** `{ q, o: [četiri odgovora], t: indeks točnoga, exp }`.

**Blokovi lekcije** su objekti čiji je prvi ključ vrsta:

| Blok | Vrijednost |
|---|---|
| `p` | odlomak |
| `slika` | ime crteža; uz njega polje `opis` |
| `kljuc`, `savjet` | `[naslov, tekst]` |
| `greske` | popis čestih zabuna |
| `tablica` | `{ naslov?, zaglavlje, redci }`, prvi stupac je naziv retka |
| `primjer` | `{ id, pokriva, q, koraci: [najmanje dva], odgovor }` |
| `provjera` | jedno pitanje |
| `formula` | `{ naziv, izraz, velicine: [[znak, opis, jedinica]], uvjet? }`; kartica Formule skuplja ih sama |
| `pokus` | `{ naslov, cilj, hipoteza, nezavisna, zavisna, kontrola, stalno, postupak, rezultat, zakljucak }` |
| `usporedba` | kao `tablica`, s istaknutim stupcima |
| `vrijeme` | `[[godina, naslov, tekst]]` |
| `autor` | `{ ime, razdoblje, djelo, teza, pojmovi, prigovor }` |
| `izvor` | `{ naslov, podrijetlo, tekst ili slika ili tablica, pitanja: [[pitanje, odgovor]] }` |
| `obrazac` | `{ naziv, jezik, oblik, uporaba, primjeri: [[rečenica, prijevod]], pazi }` |
| `djelo` | `{ naslov, autor, godina, razdoblje, vrsta, tema, mjesto, pripovjedac, kompozicija, likovi: [[ime, opis]] }` |
| `stil` | `[[sredstvo, primjer, učinak]]` |

**Segmenti** su polja poglavlja. Svaka stavka ima `id`, `naslov` i `pokriva` te vrijedi kao vježba:

| Segment | Stavka |
|---|---|
| `citanje` | `{ jezik?, podrijetlo, odlomci, pitanja }` |
| `slusanje` | `{ jezik: 'de-DE', opis, snimka?, brzina?, prijepis: [[govornik, tekst]], pitanja }`; bez snimke čita glas preglednika |
| `prijevod` | `{ jezik, podrijetlo, izvornik, rijeci: [[oblik, osnova, analiza, značenje]], kriteriji, prijevod, napomena? }` |
| `pisanje` | `{ jezik?, zadatak, opseg: [od, do], plan, kriteriji: [[naziv, opis, bodovi]], ogledni }` |

**Vježbe** imaju `{ id, vrsta, naslov, pokriva, q }` i:

| Vrsta | Dodatna polja |
|---|---|
| `otvoreni` | `kriteriji` (najmanje dva, svaki 1 bod), `ogledni` |
| `razvrstaj` | `skupine`, `stavke: [[opis, indeks skupine, obrazloženje]]` |
| `poredaj` | `niz` u točnom redoslijedu, `exp` |
| `oznaci` | `slika`, `ponuda`, `rjesenje: { 1: naziv }`, `exp` |
| `racun` | `polja: [[ime, broj, jedinica, dopušteno odstupanje?]]`, `koraci`, `exp` |

Svaka vježba može imati `slika`.

## Pravila

- U tekstu je dopušteno `**podebljano**` i `*kurziv*` (znanstveni nazivi, naslovi djela). HTML se ne izvodi.
- Crteži su React komponente u `wiewers/<predmet>/slike/<oznaka>.jsx`, s `export default { ime: Komponenta }` na kraju. Zajednički stil je `lekcija/slike.module.css`. Za vježbu `oznaci` komponenta prima `bezNaziva` i pokazuje samo brojeve.
- SVG ima `role="img"` i `aria-label`, natpise od najmanje 14 jedinica i `id` koji počinje oznakom poglavlja.
- Točni odgovori u kvizu ravnomjerno su raspoređeni i ne odaju se duljinom.
- Objašnjenja uz odgovore prikazuje samo komponenta `Objasnjenje`, a postupak riješenih primjera `Koraci`. Na `Objasnjenje` se priključuje provjera plana. Riješeni primjeri su besplatni.
- Tekst, zadatci i crteži su autorski. Provjera odbija tvrdnje o učestalosti na ispitu, HTML u tekstu i pitanje koje se u predmetu ponavlja.
