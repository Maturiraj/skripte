/** Učitava tekst poglavlja i njegove crteže: `spoji(import('./p01'), import('.../slike/p01'))`. Crteži nisu obvezni. */
export async function spoji(tekst, crtezi) {
  const [a, b] = await Promise.all([tekst, crtezi])
  return { ...a.default, slike: b?.default || {} }
}

/** Polje `razine` za data.js. Broji i navodi samo gotova poglavlja. */
export const razineZaPopis = (...predmeti) => predmeti.map(p => ({
  id: p.razina || 'SKR',
  label: p.razina ? p.razina + ' razina' : 'Skripta za maturu',
  poglavlja: p.poglavlja.filter(m => m.implemented).map(({ id, naslov, opis }) => ({ id, naziv: naslov, teme: [opis] })),
}))
