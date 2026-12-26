# Kostur skripte

Zajednički čitač za nove predmete. Predmet donosi samo podatke i crteže. Kostur se zbog jednoga predmeta ne mijenja: promjena ide u zaseban PR.

## Novi predmet

1. Kopiraj `app/skripte/data/_predlozak` u `app/skripte/data/<predmet>`.
2. U `meta.js` upiši boju, znak, uvod, izvor, cjeline i poglavlja. To je jedino mjesto za identitet predmeta.
3. U `katalog.json` upiši sve zahtjeve ispitnoga kataloga, svaki s brojem poglavlja.
4. Piši poglavlja, dodaj ih u `poglavlja/index.js` i tek kad su potpuna postavi `implemented: true`.
5. Dodaj čitač `wiewers/<predmet>/<Ime>Viewer.jsx` i upiši ga u `wiewers/index.js`, a poglavlja u `data.js`:

```jsx
'use client'
import PredmetViewer from '../lekcija/PredmetViewer'
import { PREDMET } from '../../data/<predmet>/meta'
import { UCITAJ } from '../../data/<predmet>/poglavlja'

export default function ImeViewer(props) {
  return <PredmetViewer {...props} predmet={PREDMET} ucitaj={UCITAJ} />
}
```

Test po predmetu nije potreban. `__tests__/skripte/predmeti.test.js` sam pronalazi svaku mapu s datotekom `katalog.json`. Za brzu provjeru jednoga poglavlja:

```
node app/skripte/wiewers/lekcija/provjeri.mjs <predmet> 02
```

## Katalog

`{ id, str, razrada, stavka, poglavlje }`: `id` je jedinstven, `str` je stranica PDF-a, a `poglavlje` broj iz `meta.js`. Poglavlje bez kataloških zahtjeva, primjerice ispitna strategija, u `meta.js` ima `bezZahtjeva: true`.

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
- Tekst, zadatci i crteži su autorski. Ne pišu se tvrdnje o učestalosti na ispitu bez službenoga izvora.
