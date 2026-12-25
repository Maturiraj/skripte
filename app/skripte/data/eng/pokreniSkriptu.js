// Pokreće inline skriptu poglavlja niže razine i vraća funkciju za čišćenje.
// Skripta registrira slušače na document. Bez uklanjanja ostaju i nakon
// prelaska na drugo poglavlje, pa jedna tipka odgovara na više pitanja.
import { omoguciTipkovnicu } from './tipkovnica'

const POLJA = 'input, textarea, select, [contenteditable="true"]'

export function pokreniSkriptu(id, kod) {
  const slusaci = []
  document.addEventListener = function (tip, fn, opcije) {
    // Prečaci (1-4, P, C...) ne smiju reagirati dok učenik upisuje odgovor.
    const slusac = tip === 'keydown'
      ? (e) => {
          if (e.key !== 'Escape' && e.target?.closest?.(POLJA)) return
          fn(e)
        }
      : fn
    slusaci.push([tip, slusac, opcije])
    EventTarget.prototype.addEventListener.call(document, tip, slusac, opcije)
  }

  const el = document.createElement('script')
  el.id = id
  el.textContent = kod
  try {
    document.body.appendChild(el)
  } finally {
    delete document.addEventListener
  }
  omoguciTipkovnicu(document)

  return () => {
    for (const [tip, slusac, opcije] of slusaci) document.removeEventListener(tip, slusac, opcije)
    el.remove()
  }
}
