// Jednostavni SVG prikazi za karticu "Karte i grafovi". Bez vanjskih slika i ovisnosti.
const BOJE = ['#38BDF8', '#2DD4BF', '#F59E0B', '#A78BFA', '#F87171']
const T = 'fill="#A3C1D1" font-size="12" font-family="sans-serif"'
const okvir = (w, h, opis, tijelo, usko) =>
  (usko ? '<div class="geo-graf geo-graf-usko"' : '<span class="geo-graf-uputa">Pomakni graf vodoravno za cijeli prikaz.</span><div class="geo-graf"') + ' tabindex="0"><svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + opis.replace(/"/g, '') + '">' + tijelo + '</svg></div>'
const broj = (v) => String(v).replace('.', ',')

/** Grupirani stupci. serije: [[naziv, [vrijednosti]]] */
export function stupci({ naslov, oznake, serije, jedinica = '' }) {
  const W = 640, H = 270, L = 20, B = 220, maks = Math.max(...serije.flatMap((s) => s[1])) || 1
  const grupa = (W - 2 * L) / oznake.length, sir = Math.min(46, (grupa - 14) / serije.length)
  let t = '<line x1="' + L + '" x2="' + (W - L) + '" y1="' + B + '" y2="' + B + '" stroke="#34576B"/>'
  oznake.forEach((o, i) => {
    const sredina = L + grupa * (i + 0.5)
    serije.forEach(([, v], s) => {
      const h = (v[i] / maks) * 165, x = sredina - (sir * serije.length) / 2 + s * sir
      t += '<rect x="' + (x + 2) + '" y="' + (B - h) + '" width="' + (sir - 4) + '" height="' + h + '" rx="3" fill="' + BOJE[s] + '"/>'
      t += '<text x="' + (x + sir / 2) + '" y="' + (B - h - 6) + '" text-anchor="middle" ' + T + '>' + broj(v[i]) + '</text>'
    })
    t += '<text x="' + sredina + '" y="' + (B + 18) + '" text-anchor="middle" ' + T + '>' + o + '</text>'
  })
  serije.forEach(([n], s) => {
    t += '<rect x="' + (L + s * 170) + '" y="8" width="11" height="11" fill="' + BOJE[s] + '"/><text x="' + (L + 17 + s * 170) + '" y="18" ' + T + '>' + n + (jedinica ? ' (' + jedinica + ')' : '') + '</text>'
  })
  return okvir(W, H, naslov, t)
}

/** Klimatski dijagram: t = 12 temperatura (°C), p = 12 količina padalina (mm). */
export function klima({ naslov, t: temp, p }) {
  const W = 640, H = 300, L = 45, B = 240, k = (W - 2 * L) / 12
  const yT = (v) => B - (v + 10) * 4.2, yP = (v) => (v / 200) * 190
  let s = ''
  for (const v of [0, 10, 20, 30]) s += '<line x1="' + L + '" x2="' + (W - L) + '" y1="' + yT(v) + '" y2="' + yT(v) + '" stroke="#173044"/><text x="8" y="' + (yT(v) + 4) + '" ' + T + '>' + v + ' °C</text>'
  p.forEach((v, i) => {
    s += '<rect x="' + (L + i * k + 6) + '" y="' + (B - yP(v)) + '" width="' + (k - 12) + '" height="' + yP(v) + '" fill="#38BDF8" opacity=".65"/>'
    s += '<text x="' + (L + (i + 0.5) * k) + '" y="' + (B - 5) + '" text-anchor="middle" fill="#E0F2FE" font-size="10">' + v + '</text>'
    s += '<text x="' + (L + (i + 0.5) * k) + '" y="' + (B + 18) + '" text-anchor="middle" ' + T + '>' + ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][i] + '</text>'
  })
  s += '<polyline fill="none" stroke="#F87171" stroke-width="3" points="' + temp.map((v, i) => (L + (i + 0.5) * k) + ',' + yT(v)).join(' ') + '"/>'
  s += '<text x="' + L + '" y="' + (H - 16) + '" ' + T + '>crvena linija: temperatura (°C) · plavi stupci: padaline (mm)</text>'
  return okvir(W, H, naslov, s)
}

/** Linije. x = oznake, serije: [[naziv, [vrijednosti]]] */
export function linije({ naslov, x, serije, jedinica = '' }) {
  const W = 640, H = 280, L = 40, B = 225, sve = serije.flatMap((s) => s[1])
  const maks = Math.max(...sve), min = Math.min(0, ...sve), k = (W - 2 * L) / (x.length - 1)
  const y = (v) => B - ((v - min) / (maks - min)) * 165
  let t = '<line x1="' + L + '" x2="' + (W - L) + '" y1="' + B + '" y2="' + B + '" stroke="#34576B"/>'
  x.forEach((o, i) => { t += '<text x="' + (L + i * k) + '" y="' + (B + 20) + '" text-anchor="middle" ' + T + '>' + o + '</text>' })
  serije.forEach(([n, v], s) => {
    t += '<polyline fill="none" stroke="' + BOJE[s] + '" stroke-width="3" points="' + v.map((a, i) => (L + i * k) + ',' + y(a)).join(' ') + '"/>'
    v.forEach((a, i) => { t += '<circle cx="' + (L + i * k) + '" cy="' + y(a) + '" r="4" fill="' + BOJE[s] + '"/><text x="' + (L + i * k) + '" y="' + (y(a) - 9) + '" text-anchor="middle" ' + T + '>' + broj(a) + '</text>' })
    t += '<text x="' + (L + s * 200) + '" y="18" fill="' + BOJE[s] + '" font-size="12" font-family="sans-serif">● ' + n + (jedinica ? ' (' + jedinica + ')' : '') + '</text>'
  })
  return okvir(W, H, naslov, t)
}

/** Vlastiti crtež: kod = sadržaj <svg> elementa. Crteži širine do 400 stanu na mobitel bez pomicanja. */
export const crtez = ({ naslov, opis, w = 640, h = 280, kod }) => okvir(w, h, opis || naslov, kod, w <= 400)
