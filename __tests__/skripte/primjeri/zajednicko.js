// Zajednički dijelovi kratkih primjera. Svaki je primjer cijelo, valjano poglavlje jedne obitelji.
export const Z = 'PRIMJER-1'
export const pitanje = (q, o, t, exp, ostalo) => ({ q, o, t, exp, ...ostalo })
export const kviz = pitanja => pitanja.map(p => ({ ...p, pokriva: [Z] }))
export const cilj = tekst => [[tekst, [Z]]]
