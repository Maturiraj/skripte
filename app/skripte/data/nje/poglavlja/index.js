import { spojiZvuk } from '../../../wiewers/jezici/zvuk'

// Svako se poglavlje učitava tek kad ga učenik otvori.
export const UCITAJ = {
  p01: () => spojiZvuk(import('./p01'), 'de-DE'),
  p02: () => spojiZvuk(import('./p02'), 'de-DE'),
  p03: () => spojiZvuk(import('./p03'), 'de-DE'),
  p04: () => spojiZvuk(import('./p04'), 'de-DE'),
  p05: () => spojiZvuk(import('./p05'), 'de-DE'),
  p06: () => spojiZvuk(import('./p06'), 'de-DE'),
  p07: () => spojiZvuk(import('./p07'), 'de-DE'),
  p08: () => spojiZvuk(import('./p08'), 'de-DE'),
  p09: () => spojiZvuk(import('./p09'), 'de-DE'),
  p10: () => spojiZvuk(import('./p10'), 'de-DE'),
}
