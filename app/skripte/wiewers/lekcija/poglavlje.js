/** Učitava tekst poglavlja i njegove crteže: `spoji(import('./p01'), import('.../slike/p01'))`. Crteži nisu obvezni. */
export async function spoji(tekst, crtezi) {
  const [a, b] = await Promise.all([tekst, crtezi])
  return { ...a.default, slike: b?.default || {} }
}
