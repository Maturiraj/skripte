// Tema predmeta: jedina datoteka koju predmet mijenja za svoj izgled je data/<predmet>/tema.js.
// Sva su polja neobvezna. Bez teme vrijede boje aplikacije i `boja` iz meta.js.
const VARIJABLE = {
  akcent: '--a', akcent2: '--a2', naAkcentu: '--na', pozadina: '--bg', povrsina: '--s1', povrsina2: '--s2',
  tekst: '--text', prigusen: '--muted', isticanje: '--jako', naslovFont: '--fh', tekstFont: '--fb', uzorak: '--uzorak', zaobljenost: '--zaob',
}
export const POLJA_TEME = [...Object.keys(VARIJABLE), 'znak', 'fontovi', 'nazivi', 'redoslijed']

export function temaPredmeta(predmet) {
  const tema = { akcent: predmet.boja, znak: predmet.znak, ...predmet.tema }
  const stil = {}
  for (const [polje, varijabla] of Object.entries(VARIJABLE)) if (tema[polje]) stil[varijabla] = tema[polje]
  return { ...tema, stil }
}

/** Nazivi i redoslijed kartica: obitelj daje osnovu, a tema ih smije preimenovati i presložiti. */
export function urediKartice(kartice, { nazivi = {}, redoslijed = [] }) {
  const mjesto = k => { const i = redoslijed.indexOf(k); return i < 0 ? redoslijed.length : i }
  return kartice.map(([k, ime], i) => [k, nazivi[k] || ime, i]).sort((a, b) => mjesto(a[0]) - mjesto(b[0]) || a[2] - b[2]).map(([k, ime]) => [k, ime])
}

/** Omjer kontrasta dviju boja zapisanih kao #rrggbb. */
export function kontrast(a, b) {
  const svjetlina = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4).reduce((z, c, i) => z + c * [.2126, .7152, .0722][i], 0)
  const [x, y] = [svjetlina(a), svjetlina(b)].sort((m, n) => n - m)
  return (x + .05) / (y + .05)
}

export function pregledajTemu(predmet) {
  const t = predmet.tema
  if (!t) return []
  const g = Object.keys(t).filter(k => !POLJA_TEME.includes(k)).map(k => `tema: nepoznato polje ${k}`)
  const boja = (k, zadano) => t[k] ?? zadano, hex = x => /^#[0-9a-f]{6}$/i.test(x)
  const parovi = [['tekst', '#e4edff', 'pozadina', '#07090f', 7], ['prigusen', '#6a82a8', 'pozadina', '#07090f', 4.5], ['prigusen', '#6a82a8', 'povrsina', '#0e1220', 4], ['akcent', predmet.boja, 'pozadina', '#07090f', 4.5], ['naAkcentu', '#04181b', 'akcent', predmet.boja, 4.5]]
  for (const [a, za, b, zb, min] of parovi) {
    const x = boja(a, za), y = boja(b, zb)
    if (!hex(x) || !hex(y)) g.push(`tema: ${a} i ${b} trebaju oblik #rrggbb`)
    else if (kontrast(x, y) < min) g.push(`tema: kontrast ${a} na ${b} je ${kontrast(x, y).toFixed(1)}, a treba ${min}`)
  }
  return g
}
