// Izvršava se unutar poglavlja. Raspored se priprema jednom po pokušaju.
export const rasporedOpcija = `
function promijesajPoredak(niz) {
  const kopija = niz.slice();
  for (let i = kopija.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopija[i], kopija[j]] = [kopija[j], kopija[i]];
  }
  return kopija;
}

function rasporediOpcije(pitanja) {
  return pitanja.map(pitanje => {
    const red = promijesajPoredak(pitanje.opts.map((_, i) => i));
    return {
      ...pitanje,
      opts: red.map(i => pitanje.opts[i]),
      correct: red.indexOf(pitanje.correct)
    };
  });
}
`
