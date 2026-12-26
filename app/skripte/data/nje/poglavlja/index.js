import { spojiZvuk } from '../../../wiewers/jezici/zvuk'

// Svako se poglavlje učitava tek kad ga učenik otvori.
export const UCITAJ = {
  p01: () => spojiZvuk(import('./p01'), 'de-DE'),
  p02: () => spojiZvuk(import('./p02'), 'de-DE'),
  p03: () => spojiZvuk(import('./p03'), 'de-DE'),
  p04: () => spojiZvuk(import('./p04'), 'de-DE'),
  p05: () => spojiZvuk(import('./p05'), 'de-DE'),
}
