// Vlastiti crteži za lekcije (blok { crtez }). Precrtani su prema starim skriptama,
// sa širinom 360 da na mobitelu stanu bez pomicanja. Boje dolaze iz klasa k-* (stil.js),
// a `opis` je alternativni tekst. Sheme nisu u mjerilu i ne prikazuju obrise država.

const t = (x, y, s, klasa = 'k-t', sidro = 'middle') => `<text x="${x}" y="${y}" text-anchor="${sidro}" class="${klasa}">${s}</text>`
const okvir = (x, y, w, h, klasa = 'k-kut') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="${klasa}"/>`
const crta = (d, klasa = 'k-l') => `<path d="${d}" class="${klasa}"/>`
const krug = (x, y, r, klasa = 'k-a') => `<circle cx="${x}" cy="${y}" r="${r}" class="${klasa}"/>`
/** Vrh strelice u točki (x, y), okrenut za `kut` stupnjeva (0 = udesno). */
const vrh = (x, y, kut, klasa = 'k-a') => `<path d="M0 0L-11 -6V6Z" transform="translate(${x} ${y}) rotate(${kut})" class="${klasa}"/>`
const strelica = (x1, y1, x2, y2, klasa = 'k-la', boja = 'k-a') => crta(`M${x1} ${y1}L${x2} ${y2}`, klasa) + vrh(x2, y2, Math.round(Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI), boja)

export const popisiStanovnistva = (() => {
  // DZS, popisi stanovništva, u današnjim granicama.
  const p = [[1948, 3.78], [1953, 3.94], [1961, 4.16], [1971, 4.43], [1981, 4.60], [1991, 4.78], [2001, 4.44], [2011, 4.28], [2021, 3.87]]
  const x = (g) => 30 + (g - 1948) * 4.2, y = (v) => 190 - (v - 3.5) * 110
  return {
    naslov: 'Stanovništvo Hrvatske 1948.–2021. (milijuni)', w: 360, h: 230,
    opis: 'Linijski graf popisa: ' + p.map(([g, v]) => g + '. ' + String(v).replace('.', ',')).join('; ') + ' milijuna. Vrhunac je 1991., zatim pad.',
    kod: crta('M20 190H340') + crta('M' + p.map(([g, v]) => x(g) + ' ' + y(v)).join('L'), 'k-la') +
      p.map(([g, v], i) => krug(x(g), y(v), 4, g === 1991 ? 'k-r' : 'k-a') + (i % 2 ? '' : t(x(g), y(v) - 10, v.toFixed(2).replace('.', ','), 'k-s') + t(x(g), 210, g + '.', 'k-s'))).join('') +
      t(x(1991) - 6, y(4.78) - 8, '1991.: vrhunac', 'k-s', 'end'),
  }
})()

export const graniceploca = (() => {
  const ploce = (y, h = 40) => okvir(20, y, 155, h, 'k-pa') + okvir(185, y, 155, h, 'k-ph')
  return {
    naslov: 'Tri vrste granica litosfernih ploča', w: 360, h: 420,
    opis: 'Tri prikaza. Divergentna granica: ploče se razmiču, primjer Srednjoatlantski hrbat. Konvergentna: ploče se primiču i jedna može tonuti pod drugu, primjer Ande. Transformna: ploče klize jedna uz drugu, primjer rasjed San Andreas.',
    kod: t(180, 18, 'Divergentna: razmicanje') + ploce(48) + strelica(150, 36, 90, 36) + strelica(210, 36, 270, 36) + t(180, 108, 'npr. Srednjoatlantski hrbat', 'k-s') +
      t(180, 143, 'Konvergentna: primicanje') + okvir(20, 173, 165, 40, 'k-pa') + '<path d="M340 173H196L140 243L162 258L222 213H340Z" class="k-ph"/>' + strelica(60, 161, 130, 161) + strelica(300, 161, 230, 161) + t(180, 280, 'npr. Ande (subdukcija)', 'k-s') +
      t(180, 315, 'Transformna: klizanje (tlocrt)') + okvir(40, 327, 280, 30, 'k-pa') + okvir(40, 361, 280, 30, 'k-ph') + strelica(120, 342, 240, 342) + strelica(240, 376, 120, 376) + t(180, 411, 'npr. rasjed San Andreas', 'k-s'),
  }
})()

export const krskiOblici = {
  naslov: 'Krš: površina i podzemlje (presjek)', w: 360, h: 250,
  opis: 'Presjek vapnenačke podloge. Na površini su škrape, ponikva i polje u kršu s ponorom. U podzemlju su jama koja se spušta okomito, špilja i podzemni tok vode.',
  kod: '<path d="M10 70L22 62L28 74L36 60L44 74L52 62L60 72H90Q120 125 150 72H182V72L196 72L204 214H216L224 72H244L262 112H318L342 70H350V240H10Z" class="k-kut"/>' +
    crta('M10 222C80 205 150 236 230 220S320 214 350 224', 'k-lh') + '<ellipse cx="110" cy="170" rx="55" ry="26" class="k-ph"/>' +
    crta('M300 112V218', 'k-l') +
    t(36, 45, 'škrape') + t(120, 58, 'ponikva') + t(214, 45, 'jama') + t(290, 45, 'polje u kršu') + crta('M290 52V108') +
    t(110, 175, 'špilja') + t(318, 165, 'ponor', 'k-s') + t(110, 212, 'podzemni tok', 'k-s'),
}

export const toplinskiPojasi = (() => {
  const p = [['polarni', 'k-ph'], ['umjereni', 'k-ph'], ['žarki', 'k-pr'], ['umjereni', 'k-ph'], ['polarni', 'k-ph']]
  const y = [20, 46, 108, 188, 250, 276]
  const sirine = ['90° N', '66,5° N', '23,5° N', '23,5° S', '66,5° S', '90° S']
  return {
    naslov: 'Toplinski pojasi Zemlje', w: 360, h: 295,
    opis: 'Od sjevera prema jugu: sjeverni polarni pojas iznad 66,5° sjeverne širine, sjeverni umjereni pojas do 23,5°, žarki pojas između obratnica, južni umjereni pojas i južni polarni pojas.',
    kod: p.map(([n, k], i) => okvir(80, y[i], 265, y[i + 1] - y[i], k) + t(212, (y[i] + y[i + 1]) / 2 + (n === 'žarki' ? -10 : 5), n + ' pojas')).join('') +
      y.map((v, i) => t(72, v + 4, sirine[i], 'k-s', 'end')).join('') + crta('M80 148H345', 'k-la') + t(340, 143, 'ekvator', 'k-s', 'end'),
  }
})()

export const vrsteJezera = (() => {
  const karta = (x, y, naslov, primjer, crtez) => okvir(x, y, 170, 140) + crtez + t(x + 85, y + 112, naslov) + t(x + 85, y + 129, primjer, 'k-s')
  return {
    naslov: 'Četiri postanka jezera (presjeci)', w: 360, h: 300,
    opis: 'Tektonsko jezero leži u spuštenom bloku između rasjeda, primjer Bajkalsko. Ledenjačko leži u udubljenju koje je izdubio ledenjak, primjer Velika jezera. Sedrena barijera pregrađuje krški tok, primjer Plitvička jezera. Umjetno jezero nastaje iza brane, primjer Peruća.',
    kod: karta(5, 5, 'tektonsko', 'Bajkalsko', '<path d="M25 30H55L75 85H105L125 30H155" class="k-l"/><path d="M63 52H117L105 85H75Z" class="k-ph"/>') +
      karta(185, 5, 'ledenjačko', 'Velika jezera (SAD i Kanada)', '<path d="M200 30C215 95 325 95 340 30" class="k-l"/><path d="M214 60H326C305 88 235 88 214 60Z" class="k-ph"/>') +
      karta(5, 155, 'krško (sedreno)', 'Plitvička jezera', '<path d="M20 180H60V200H105V220H150V238" class="k-l"/><path d="M22 184H58V198H22ZM64 204H103V218H64ZM109 224H148V236H109Z" class="k-ph"/>') +
      karta(185, 155, 'umjetno (akumulacija)', 'Peruća', '<path d="M200 190L235 235H290V195" class="k-l"/><path d="M215 208H290V235H235Z" class="k-ph"/><rect x="290" y="190" width="16" height="45" class="k-a"/>' + t(326, 215, 'brana', 'k-s')),
  }
})()

export const suncevSustav = (() => {
  const p = [['Merkur', 5], ['Venera', 8], ['Zemlja', 8], ['Mars', 6], ['Jupiter', 17], ['Saturn', 15], ['Uran', 11], ['Neptun', 11]]
  return {
    naslov: 'Planeti redom od Sunca (nije u mjerilu)', w: 360, h: 345,
    opis: 'Od Sunca redom: Merkur, Venera, Zemlja i Mars (stjenoviti), zatim asteroidni pojas, pa Jupiter, Saturn, Uran i Neptun (divovi).',
    kod: '<circle cx="50" cy="16" r="13" class="k-a"/>' + t(80, 21, 'Sunce', 'k-t', 'start') +
      p.map(([n, r], i) => { const y = 44 + i * 36 + (i > 3 ? 24 : 0); return krug(50, y, r, i < 4 ? 'k-h' : 'k-b') + t(80, y + 5, i + 1 + '. ' + n, 'k-t', 'start') + t(345, y + 5, i < 4 ? 'stjenoviti' : 'div', 'k-s', 'end') }).join('') +
      crta('M20 180H340', 'k-l') + t(200, 175, 'asteroidni pojas', 'k-s'),
  }
})()

export const godisnjaDoba = (() => {
  const zemlja = (x, y) => krug(x, y, 15, 'k-h') + crta(`M${x - 9} ${y + 21}L${x + 9} ${y - 21}`, 'k-la')
  return {
    naslov: 'Revolucija i nagib osi (nije u mjerilu)', w: 360, h: 300,
    opis: 'Zemlja obilazi Sunce s osi uvijek nagnutom u istom smjeru. Oko 21. lipnja sjeverna polutka nagnuta je prema Suncu i ondje je ljeto; oko 21. prosinca nagnuta je od Sunca i ondje je zima. Oko 21. ožujka i 23. rujna su ravnodnevice.',
    kod: '<ellipse cx="180" cy="150" rx="125" ry="100" class="k-l"/>' + krug(180, 150, 24) + t(180, 193, 'Sunce', 'k-s') +
      zemlja(55, 150) + zemlja(305, 150) + zemlja(180, 50) + zemlja(180, 250) +
      t(180, 17, 'oko 21. 3.: ravnodnevica', 'k-s') + t(180, 292, 'oko 23. 9.: ravnodnevica', 'k-s') +
      t(55, 112, 'oko 21. 6.') + t(55, 192, 'ljeto na S', 'k-s') + t(305, 112, 'oko 21. 12.') + t(305, 192, 'zima na S', 'k-s'),
  }
})()

export const koordinate = {
  naslov: 'Geografska širina i dužina', w: 360, h: 300,
  opis: 'Globus s ekvatorom, obratnicama, polarnicama i početnim meridijanom. Širina se mjeri od ekvatora prema polovima od 0° do 90°, a dužina od Greenwicha prema istoku i zapadu od 0° do 180°.',
  kod: krug(150, 150, 120, 'k-kut') + crta('M150 30V270', 'k-lh') + '<ellipse cx="150" cy="150" rx="65" ry="120" class="k-l"/>' +
    crta('M30 150H270', 'k-la') + crta('M40 102H260M40 198H260M102 40H198M102 260H198') +
    t(278, 154, '0° ekvator', 'k-s', 'start') + t(266, 106, '23,5° N', 'k-s', 'start') + t(266, 202, '23,5° S', 'k-s', 'start') +
    t(204, 44, '66,5° N', 'k-s', 'start') + t(204, 264, '66,5° S', 'k-s', 'start') +
    t(150, 20, 'sjeverni pol', 'k-s') + t(150, 290, 'južni pol', 'k-s') + t(145, 130, '0° Greenwich', 'k-s', 'end'),
}

export const vremenskeZone = (() => {
  const g = [['New York', -5, '7 h'], ['London', 0, '12 h'], ['Zagreb', 1, '13 h'], ['Tokio', 9, '21 h']]
  const x = (u) => 180 + u * 14
  return {
    naslov: 'Pojasno vrijeme: 15° dužine = 1 sat', w: 360, h: 190,
    opis: 'Brojevni pravac vremenskih zona. Kad je u Londonu 12 sati (UTC), u New Yorku je 7, u Zagrebu 13, a u Tokiju 21 sat po zimskom računanju vremena. Prema istoku vrijeme se dodaje, prema zapadu oduzima.',
    kod: crta('M12 95H348') + [-12, -9, -6, -3, 0, 3, 6, 9, 12].map((u) => crta(`M${x(u)} 90V100`) + t(x(u), 115, (u > 0 ? '+' : '') + u, 'k-s')).join('') +
      g.map(([n, u, h], i) => { const gore = i % 2 === 0, y = gore ? 42 : 150, lx = n === 'London' ? x(u) - 14 : n === 'Zagreb' ? x(u) + 14 : x(u); return krug(x(u), 95, 5, n === 'Zagreb' ? 'k-r' : 'k-a') + crta(`M${x(u)} 95L${lx} ${gore ? 55 : 135}`) + t(lx, y - 6, n) + t(lx, y + 9, h, 'k-s') }).join('') +
      strelica(195, 182, 340, 182) + t(268, 174, 'istok: + sati', 'k-s') + strelica(165, 182, 20, 182) + t(92, 174, 'zapad: − sati', 'k-s'),
  }
})()

export const triStupa = {
  naslov: 'Tri sastavnice održivog razvoja', w: 360, h: 280,
  opis: 'Tri kruga koja se preklapaju: okoliš, gospodarstvo i društvo. Održivi razvoj je u njihovu zajedničkom presjeku.',
  kod: '<circle cx="130" cy="110" r="85" class="k-ph"/><circle cx="230" cy="110" r="85" class="k-pa"/><circle cx="180" cy="180" r="85" class="k-pr"/>' +
    t(95, 90, 'okoliš') + t(265, 90, 'gospodarstvo') + t(180, 230, 'društvo') + t(180, 128, 'održivi') + t(180, 146, 'razvoj'),
}
