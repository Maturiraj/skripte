/**
 * Skice za skriptu iz fizike. Vlastiti crteži (nisu preuzeti iz ispita ni udžbenika).
 * Boje dolaze iz teme preko currentColor; naglasak je boja predmeta.
 */
const A = '#fbbf24'
const B = '#60a5fa'
const R = '#f87171'

const svg = (w, h, body) =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" font-family="inherit" font-size="13">${body}</svg>`
const text = (x, y, s, fill = 'currentColor', anchor = 'middle') =>
  `<text x="${x}" y="${y}" fill="${fill}" stroke="none" text-anchor="${anchor}">${s}</text>`
const arrow = (x1, y1, x2, y2, color = 'currentColor') => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const p = (d) => `${(x2 - 9 * Math.cos(a + d)).toFixed(1)},${(y2 - 9 * Math.sin(a + d)).toFixed(1)}`
  return `<path d="M${x1},${y1} L${x2},${y2} M${p(0.45)} L${x2},${y2} L${p(-0.45)}" stroke="${color}" stroke-width="2"/>`
}
const axes = (x0, y0, x1, y1, xl, yl) =>
  arrow(x0, y0, x1, y0) + arrow(x0, y0, x0, y1) + text(x1 - 4, y0 + 18, xl) + text(x0 - 8, y1 + 6, yl, 'currentColor', 'end')
const sine = (x0, y0, len, amp, waves, color, dash = '') => {
  const pts = Array.from({ length: 81 }, (_, i) =>
    `${(x0 + (len * i) / 80).toFixed(1)},${(y0 - amp * Math.sin((2 * Math.PI * waves * i) / 80)).toFixed(1)}`)
  return `<polyline points="${pts.join(' ')}" stroke="${color}" stroke-width="2" stroke-dasharray="${dash}"/>`
}

export const figVtGraf = {
  svg: svg(360, 190,
    '<path d="M50,150 L150,60 L300,60 L300,150 Z" fill="#fbbf24" fill-opacity=".15" stroke="none"/>' +
    axes(50, 150, 340, 20, 't / s', 'v') + text(60, 24, '/ (m/s)', 'currentColor', 'start') +
    `<path d="M50,150 L150,60 L300,60" stroke="${A}" stroke-width="3"/><path d="M150,60 V150 M300,60 V150 M50,60 H150" stroke-dasharray="4 4" opacity=".5"/>` +
    text(150, 168, '4') + text(300, 168, '10') + text(40, 64, '8', 'currentColor', 'end') + text(112, 72, 'nagib = a', A, 'end') + text(210, 112, 'površina = pomak')),
  alt: 'Graf brzine u vremenu: brzina jednoliko raste od 0 do 8 m/s u 4 s, zatim je stalna do 10 s. Površina ispod grafa je pomak.',
  caption: 'Nagib v,t grafa je akceleracija, a površina ispod njega pomak.',
}

export const figKosina = {
  svg: svg(360, 210,
    '<path d="M40,180 H320 L320,40 Z"/><path d="M160,120 l36,-18 l14,28 l-36,18 z" fill="#fbbf24" fill-opacity=".2"/>' +
    arrow(185, 125, 185, 195, R) + text(196, 200, 'mg', R, 'start') +
    arrow(185, 125, 155, 65, B) + text(150, 60, 'Fₚ', B) +
    arrow(206, 114, 256, 89, A) + text(262, 82, 'F<tspan font-size="9" dy="4">tr</tspan>', A) +
    arrow(164, 136, 112, 162, R) + text(112, 122, 'mg sin α', R, 'end') +
    text(82, 175, 'α')),
  alt: 'Tijelo koje klizi niz kosinu: sila teža prema dolje, sila podloge okomito na kosinu, trenje uz kosinu i komponenta mg sin α niz kosinu.',
  caption: 'Tijelo klizi niz kosinu: niz kosinu ga vuče mg sin α, podloga ga pritišće s Fₚ = mg cos α, a trenje djeluje suprotno od gibanja.',
}

// Prava izoterma: pV = stalno kroz točku 1 (V = 40, p = 115 u jedinicama crteža).
const izoterma = (v) => (175 - (40 * 115) / v).toFixed(1)
const IZOTERMA = Array.from({ length: 31 }, (_, i) => 190 - i * 5)
  .map((v) => `${60 + v},${izoterma(v)}`)
  .join(' ')

export const figPV = {
  svg: svg(360, 210,
    axes(60, 175, 330, 20, 'V', 'p') +
    `<path d="M100,60 H250 V${izoterma(190)} L${IZOTERMA}" fill="${A}" fill-opacity=".12" stroke="none"/>` +
    `<path d="M100,60 H250" stroke="${A}" stroke-width="3"/><path d="M250,60 V${izoterma(190)}" stroke="${B}" stroke-width="3"/><polyline points="${IZOTERMA}" stroke="${R}" stroke-width="3"/>` +
    text(175, 50, 'izobara', A) + text(258, 108, 'izohora', B, 'start') + text(112, 152, 'izoterma', R) +
    text(92, 56, '1') + text(258, 56, '2') + text(260, 156, '3') + text(195, 98, 'W')),
  alt: 'Kružni proces u p,V dijagramu: izobarna ekspanzija 1-2, izohorno hlađenje 2-3 i izotermna kompresija 3-1.',
  caption: 'Kružni proces u p,V dijagramu: površina unutar petlje je koristan rad u jednom ciklusu.',
}

export const figPolje = {
  svg: svg(360, 170,
    '<path d="M60,30 H300 M60,140 H300" stroke-width="4"/>' +
    [90, 140, 190, 240, 280].map((x) => arrow(x, 36, x, 132, B)).join('') +
    `<path d="M20,70 H60 Q200,68 300,42" stroke="${A}" stroke-width="3" stroke-dasharray="6 4"/><circle cx="22" cy="70" r="7" fill="${A}" stroke="none"/>` +
    text(22, 95, 'e⁻', A) + text(180, 20, '+ + + + + + +') + text(180, 162, '− − − − − − −') + text(312, 90, 'E', B, 'start')),
  alt: 'Elektron ulijeće okomito na silnice homogenog polja između ploča i skreće prema pozitivnoj ploči po paraboli.',
  caption: 'Elektron skreće prema pozitivnoj ploči, suprotno od smjera E. Putanja je parabola, kao kod horizontalnog hica.',
}

export const figKrug = {
  svg: svg(360, 200,
    '<path d="M60,85 V40 H130 M190,40 H230 M230,40 V20 H250 M230,40 V70 H250 M300,20 H320 V70 H300 M320,45 H335 V165 H60 V115"/>' +
    '<path d="M45,85 H75 M52,115 H68" stroke-width="3"/>' +
    `<rect x="130" y="30" width="60" height="20" fill="${A}" fill-opacity=".2"/><rect x="250" y="10" width="50" height="20" fill="${B}" fill-opacity=".2"/><rect x="250" y="60" width="50" height="20" fill="${B}" fill-opacity=".2"/>` +
    text(160, 68, 'R₁ = 2 Ω', A) + text(275, 46, '3 Ω', B) + text(275, 96, '6 Ω', B) + text(88, 97, 'ε = 12 V', 'currentColor', 'start') + text(88, 115, 'Rᵥ = 1 Ω', 'currentColor', 'start') + arrow(80, 40, 110, 40, R) + text(96, 30, 'I', R)),
  alt: 'Strujni krug: izvor 12 V unutarnjeg otpora 1 Ω, otpornik 2 Ω serijski i paralelni spoj otpornika 3 Ω i 6 Ω.',
  caption: 'Mješoviti spoj: najprije se računa paralela, zatim zbroj s ostalim otporima.',
}

export const figLorentz = {
  svg: svg(360, 180,
    [170, 210, 250].map((x) => [40, 80, 120, 155].map((y) => `<path d="M${x - 4},${y - 4} l8,8 m0,-8 l-8,8" opacity=".45"/>`).join('')).join('') +
    `<path d="M30,140 H160 A50,50 0 0 0 160,40 H30" stroke="${A}" stroke-width="3"/><circle cx="160" cy="140" r="7" fill="${A}" stroke="none"/>` +
    arrow(160, 140, 215, 140, B) + text(222, 144, 'v', B, 'start') + arrow(160, 132, 160, 98, R) + text(170, 108, 'F', R, 'start') + text(272, 100, 'B (u papir)', 'currentColor', 'start')),
  alt: 'Pozitivna čestica ulijeće udesno u polje usmjereno u papir. Sila je prema gore i čestica opisuje polukružnicu.',
  caption: 'Pozitivna čestica u polju usmjerenom u papir (×): sila je uvijek okomita na brzinu pa je putanja kružna, a iznos brzine stalan.',
}

export const figStojni = {
  svg: svg(360, 190,
    sine(40, 50, 280, 26, 0.5, A) + sine(40, 50, 280, -26, 0.5, A, '5 4') +
    sine(40, 135, 280, 26, 1, B) + sine(40, 135, 280, -26, 1, B, '5 4') +
    [[40, 50], [320, 50], [40, 135], [180, 135], [320, 135]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="currentColor"/>`).join('') +
    text(180, 95, 'l = λ/2 (osnovni ton)', A) + text(180, 182, 'l = λ (drugi harmonik)', B)),
  alt: 'Stojni val na napetoj žici: osnovni ton s jednim trbuhom i drugi harmonik s dva trbuha i čvorom u sredini.',
  caption: 'Točke su čvorovi. Razmak dvaju susjednih čvorova uvijek je λ/2.',
}

export const figLeca = {
  svg: svg(380, 190,
    '<path d="M10,95 H370" opacity=".5"/>' +
    `<path d="M170,20 Q186,95 170,170 Q154,95 170,20 Z" fill="${B}" fill-opacity=".18"/>` +
    '<circle cx="130" cy="95" r="3" fill="currentColor"/><circle cx="210" cy="95" r="3" fill="currentColor"/>' +
    arrow(110, 95, 110, 60, A) + arrow(290, 95, 290, 165, R) +
    `<path d="M110,60 H170 L290,165 M110,60 L290,165" stroke-dasharray="5 3" opacity=".8"/>` +
    text(130, 113, 'F') + text(210, 87, 'F') + text(100, 55, 'predmet', A) + text(300, 184, 'slika', R) + text(138, 14, 'a') + text(230, 14, 'b') +
    arrow(131, 10, 110, 10) + arrow(146, 10, 168, 10) + arrow(222, 10, 172, 10) + arrow(238, 10, 290, 10)),
  alt: 'Konvergentna leća: predmet na udaljenosti između f i 2f daje realnu, obrnutu i uvećanu sliku.',
  caption: 'Dvije zrake su dovoljne: usporedna s osi lomi se kroz žarište, a zraka kroz središte leće ne lomi se.',
}

export const figYoung = {
  svg: svg(360, 190,
    '<path d="M100,20 V80 M100,88 V102 M100,110 V170" stroke-width="4"/><path d="M310,15 V175" stroke-width="3"/>' +
    `<path d="M100,84 L310,50 M100,106 L310,50" stroke="${A}"/><path d="M100,95 H310" stroke-dasharray="5 4" opacity=".6"/>` +
    [95, 50, 140].map((y) => `<path d="M318,${y - 7} V${y + 7}" stroke="${A}" stroke-width="6"/>`).join('') +
    [72, 118].map((y) => `<path d="M318,${y - 5} V${y + 5}" opacity=".35" stroke-width="6"/>`).join('') +
    arrow(20, 95, 60, 95, B) + text(40, 85, 'λ', B) + '<path d="M88,84 H76 V106 H88" stroke-width="1.2"/>' + text(70, 112, 'd') + text(205, 180, 'a') + arrow(195, 175, 104, 175) + arrow(215, 175, 306, 175) + '<path d="M326,50 H333 V95 H326" stroke-width="1.2"/>' + text(344, 77, 's')),
  alt: 'Youngov pokus: svjetlost pada na dvije pukotine razmaka d, a na zastoru udaljenom a nastaju pruge razmaka s.',
  caption: 'Youngov pokus: razmak susjednih svijetlih pruga je s = λa/d.',
}

export const figRazine = {
  svg: svg(360, 210,
    [[185, 'n = 1', '−13,6 eV'], [105, 'n = 2', '−3,4 eV'], [70, 'n = 3', '−1,51 eV'], [50, 'n = 4', '−0,85 eV'], [25, 'n = ∞', '0 eV']]
      .map(([y, n, e]) => `<path d="M80,${y} H270"/>` + text(70, y + 4, n, 'currentColor', 'end') + text(280, y + 4, e, 'currentColor', 'start')).join('') +
    arrow(120, 105, 120, 183, B) + arrow(155, 70, 155, 103, R) + arrow(220, 50, 220, 103, A) +
    text(126, 150, 'UV', B, 'start') + text(161, 92, '656 nm', R, 'start') + text(226, 82, '486 nm', A, 'start')),
  alt: 'Energijske razine vodika od n = 1 do beskonačno s prijelazima na n = 1 i n = 2.',
  caption: 'Energijske razine vodika: dulja strelica znači veću energiju, veću frekvenciju i manju valnu duljinu fotona.',
}

export const figRaspad = {
  svg: svg(360, 190,
    axes(55, 155, 335, 20, 't', 'N') +
    `<polyline points="${Array.from({ length: 61 }, (_, i) => `${55 + i * 4},${(155 - 120 * 2 ** (-i / 15)).toFixed(1)}`).join(' ')}" stroke="${A}" stroke-width="3"/>` +
    '<path d="M55,95 H115 V155 M55,125 H175 V155 M55,140 H235 V155" stroke-dasharray="4 4" opacity=".55"/>' +
    text(48, 39, 'N₀', 'currentColor', 'end') + text(48, 99, 'N₀/2', 'currentColor', 'end') + text(48, 129, 'N₀/4', 'currentColor', 'end') +
    text(115, 173, 'T') + text(175, 173, '2T') + text(235, 173, '3T')),
  alt: 'Krivulja radioaktivnog raspada: nakon svakog vremena poluraspada T broj jezgara se prepolovi.',
  caption: 'Nakon svakog T ostaje polovina prethodnog broja, a ne polovina početnog.',
}
