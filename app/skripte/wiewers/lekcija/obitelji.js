// Četiri obitelji predmeta. Obitelj se bira u meta.js i određuje kartice poglavlja, njihov redoslijed i nazive.
// Kartica se prikazuje samo ako poglavlje ima sadržaj za nju.
export const OBITELJI = {
  jezici: {
    naziv: 'Strani i klasični jezici',
    kartice: [['gradivo', 'Gramatika'], ['kartice', 'Vokabular'], ['citanje', 'Čitanje'], ['slusanje', 'Slušanje'], ['prijevod', 'Prijevod'],
      ['vjezbe', 'Vježbe'], ['pisanje', 'Pisanje'], ['kviz', 'Kviz'], ['sazetak', 'Sažetak']],
    blokovi: ['obrazac', 'usporedba'],
  },
  racunski: {
    naziv: 'Računski i prirodoslovni predmeti',
    kartice: [['gradivo', 'Gradivo'], ['formule', 'Formule'], ['vjezbe', 'Vježbe'], ['kviz', 'Kviz'], ['kartice', 'Kartice'], ['sazetak', 'Sažetak']],
    blokovi: ['formula', 'pokus', 'slika'],
  },
  drustveni: {
    naziv: 'Društveni i humanistički predmeti',
    kartice: [['gradivo', 'Gradivo'], ['kartice', 'Pojmovi'], ['citanje', 'Izvori'], ['vjezbe', 'Vježbe'], ['pisanje', 'Esej'], ['kviz', 'Kviz'], ['sazetak', 'Sažetak']],
    blokovi: ['autor', 'usporedba', 'vrijeme', 'izvor'],
  },
  materinski: {
    naziv: 'Materinski jezik i književnost',
    kartice: [['gradivo', 'Gradivo'], ['citanje', 'Polazni tekst'], ['vjezbe', 'Vježbe'], ['pisanje', 'Esej'], ['kviz', 'Kviz'], ['kartice', 'Pojmovi'], ['sazetak', 'Sažetak']],
    blokovi: ['djelo', 'stil', 'usporedba', 'vrijeme', 'izvor'],
  },
}

/** Formule se ne upisuju dvaput: kartica ih skuplja iz lekcija. */
export const formule = p => p.lekcije.flatMap(l => l.blokovi.filter(b => b.formula).map(b => ({ ...b.formula, lekcija: l.naslov })))
export const SEGMENTI = ['citanje', 'slusanje', 'prijevod', 'pisanje']
/** Dijelovi izvan gradiva koji ulaze u napredak: [ključ, stavka]. */
export const zadatci = p => SEGMENTI.flatMap(s => (p[s] || []).map(x => ['s:' + x.id, x]))

export function karticePoglavlja(obitelj, p) {
  const ima = k => k === 'formule' ? formule(p).length : k === 'gradivo' ? p.lekcije.length : p[k]?.length
  return OBITELJI[obitelj].kartice.filter(([k]) => ima(k))
}
