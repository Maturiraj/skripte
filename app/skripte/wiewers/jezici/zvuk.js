import { createElement } from 'react'
import Snimka from './Snimka'

/** Poglavlje nosi `snimke` kao podatke; ovdje postaju prikazi koje kostur umeće blokom `slika`. */
export async function spojiZvuk(tekst, jezik) {
  const { default: p } = await tekst
  const slike = Object.fromEntries(Object.entries(p.snimke || {}).map(([ime, replike]) =>
    [ime, function Zapis() { return createElement(Snimka, { jezik, replike }) }]))
  return { ...p, slike }
}
