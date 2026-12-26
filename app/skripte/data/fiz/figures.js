/**
 * Skice za skriptu iz fizike. Vlastiti crteži (nisu preuzeti iz ispita ni udžbenika).
 * Boje dolaze iz teme preko currentColor; naglasak je boja predmeta.
 */
const A = '#fbbf24'
const B = '#60a5fa'
const R = '#f87171'

const svg = (w, h, body) =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" font-family="inherit" font-size="15">${body}</svg>`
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
    text(150, 168, '4') + text(300, 168, '10') + text(40, 64, '8', 'currentColor', 'end') + text(110, 50, 'nagib = a', A) + text(226, 112, 'površina = pomak')),
  alt: 'Graf brzine u vremenu: brzina jednoliko raste od 0 do 8 m/s u 4 s, zatim je stalna do 10 s. Površina ispod grafa je pomak.',
  caption: 'Nagib v,t grafa je akceleracija, a površina ispod njega pomak.',
}

export const figVtPovratak = {
  svg: svg(360, 178,
    `<path d="M56,105 V49 H179 V105 Z" fill="${A}" fill-opacity=".18" stroke="none"/>` +
    `<path d="M179,105 V133 H302 V105 Z" fill="${B}" fill-opacity=".22" stroke="none"/>` +
    axes(56, 105, 339, 25, 't / s', '') + '<path d="M56,105 V151"/>' +
    `<path d="M56,49 H179 M179,133 H302" stroke-width="3"/>` +
    '<path d="M179,49 V133 M302,105 V133 M56,133 H179" stroke-dasharray="4 4" opacity=".5"/>' +
    text(70, 23, 'v / (m/s)', 'currentColor', 'start') + text(49, 121, '0', 'currentColor', 'end') +
    text(47, 53, '4', 'currentColor', 'end') + text(47, 137, '−2', 'currentColor', 'end') +
    text(179, 155, '3') + text(302, 155, '6') + text(117, 82, '+12 m', A) + text(240, 125, '−6 m', B)),
  alt: 'Graf brzine: prve tri sekunde brzina je 4 m/s, zatim je do šeste sekunde −2 m/s. Površine s predznakom iznose +12 m i −6 m.',
  caption: 'Dvije površine predstavljaju pomake u suprotnim smjerovima. Put dobiješ zbrajanjem njihovih iznosa, a ukupni pomak zbrajanjem s predznakom.',
}

export const figVtKocenje = {
  svg: svg(360, 175,
    `<path d="M56,127 V41 L288,127 Z" fill="${A}" fill-opacity=".18" stroke="none"/>` +
    axes(56, 127, 338, 23, 't / s', '') +
    `<path d="M56,41 L288,127" stroke="${A}" stroke-width="3"/>` +
    text(70, 22, 'v / (m/s)', 'currentColor', 'start') +
    text(47, 45, '20', 'currentColor', 'end') + text(48, 143, '0', 'currentColor', 'end') +
    text(288, 147, '8') + text(141, 107, '80 m', A)),
  alt: 'Graf kočenja: brzina se jednoliko smanjuje od 20 m/s do nule u 8 s. Površina trokuta između grafa i vremenske osi iznosi 80 m.',
  caption: 'Pravac pada, pa je akceleracija negativna. Brzina je do zaustavljanja pozitivna, pa su put i iznos pomaka jednaki.',
}

export const figHorizontalniHitac = {
  svg: svg(360, 165,
    '<path d="M75,25 V135 H327 M70,136 H330" stroke-dasharray="4 4" opacity=".38"/>' +
    `<path d="M75,30 Q192,30 310,135" stroke="${A}" stroke-width="2.6"/>` +
    arrow(75, 30, 119, 30, A) + arrow(75, 45, 75, 112, B) +
    '<path d="M150,41 H78 M221,70 H78 M276,105 H78" stroke-dasharray="3 4" opacity=".45"/>' +
    text(101, 19, 'v₀', A) + text(62, 84, 'g', B) +
    text(113, 127, 'slobodni pad', B, 'start') + text(258, 62, 'vodoravni hitac', A) +
    text(75, 153, '0') + text(310, 153, 'domet')),
  alt: 'Iz iste visine jedna kuglica pada okomito, druga se giba po paraboli. Vodoravne pomoćne crte pokazuju jednake visine u istim trenutcima.',
  caption: 'Za isto vrijeme oba tijela prijeđu isti okomiti put. Početna vodoravna brzina određuje samo koliko se bačena kuglica udalji u stranu.',
}

export const figRavnotezaSila = {
  svg: svg(360, 122,
    '<rect x="155" y="46" width="50" height="36" rx="3"/>' +
    arrow(155, 64, 75, 64, B) + arrow(205, 64, 285, 64, B) +
    text(109, 53, 'F₁', B) + text(250, 53, 'F₂', B) + text(180, 108, 'F₁ i F₂ imaju isti iznos')),
  alt: 'Dvije vodoravne sile jednakog iznosa i suprotnih smjerova djeluju na isto tijelo.',
  caption: 'Sile se poništavaju jer djeluju na isto tijelo. Akceleracija je nula, pa tijelo miruje ili se nastavlja gibati stalnom brzinom.',
}

export const figSilaOpruge = {
  svg: svg(360, 175,
    arrow(45, 81, 326, 81) + arrow(180, 146, 180, 21) +
    '<path d="M81,33 L280,129" stroke-width="2.7"/>' +
    text(324, 103, 'Δx') + text(217, 26, 'Fₑₗ') + text(167, 99, '0') +
    text(89, 143, 'stisnuta opruga', B) + text(265, 50, 'rastegnuta opruga', A)),
  alt: 'Graf sile opruge prema pomaku je pravac negativnog nagiba kroz ishodište. Pri stiskanju je sila pozitivna, a pri rastezanju negativna.',
  caption: 'Predznak u Fₑₗ = −kΔx govori da je sila usmjerena prema ravnotežnom položaju. Nagib grafa iznosi −k.',
}

export const figProjekcijaRada = {
  svg: svg(360, 145,
    '<rect x="52" y="87" width="48" height="31" rx="3"/>' +
    arrow(76, 103, 207, 32, A) + arrow(76, 103, 301, 103, B) +
    '<path d="M207,32 V103 M115,103 A39,39 0 0 0 110,84" stroke-dasharray="3 3" opacity=".65"/>' +
    text(214, 27, 'F', A) + text(304, 123, 's', B) + text(125, 92, 'α') +
    `<path d="M76,112 V117 H207 V112" stroke="${A}"/>` + text(142, 135, 'F cos α', A)),
  alt: 'Sila djeluje koso prema smjeru pomaka. Okomica iz vrha sile na smjer pomaka označava njezinu komponentu F cos α.',
  caption: 'Rad određuje komponenta sile u smjeru pomaka. Komponenta okomita na pomak ne obavlja rad.',
}

export const figImpulsPovrsina = {
  svg: svg(360, 181,
    `<path d="M61,137 V43 H135 V137 Z" fill="${A}" fill-opacity=".26" stroke="${A}"/>` +
    `<path d="M172,137 V90 H320 V137 Z" fill="${B}" fill-opacity=".26" stroke="${B}"/>` +
    axes(53, 137, 339, 18, 't', 'F') + text(97, 30, 'kraće', A) +
    text(246, 78, 'dulje', B) + text(97, 103, 'I', A) + text(247, 118, 'I', B)),
  alt: 'Dva pravokutnika jednake površine u grafu sile u vremenu. Jedan je uži i viši, a drugi širi i niži.',
  caption: 'Za isti impuls dulje trajanje djelovanja znači manju prosječnu silu. Površine pravokutnika su jednake. Prikaz uspoređuje dva zasebna događaja.',
}

export const figKruznaBrzina = {
  svg: svg(360, 172,
    '<circle cx="142" cy="84" r="52" opacity=".7"/><circle cx="142" cy="84" r="3" fill="currentColor"/>' +
    arrow(194, 84, 146, 84, A) + arrow(194, 84, 194, 24, B) +
    '<circle cx="194" cy="84" r="4" fill="currentColor"/><path d="M183,84 V73 H194"/>' +
    text(207, 25, 'v', B) + text(174, 106, 'a', A) +
    text(139, 151, 'kružna putanja') + text(270, 69, 'v uz tangentu', B) + text(265, 94, 'a prema središtu', A)),
  alt: 'U desnoj točki kružnice brzina je usmjerena okomito prema gore, a centripetalna akceleracija vodoravno prema središtu.',
  caption: 'Brzina leži na tangenti. Centripetalna akceleracija je okomita na brzinu i mijenja joj smjer.',
}

export const figUzgonTlak = {
  svg: svg(360, 171,
    `<path d="M26,43 H334 V155 H26 Z" fill="${B}" fill-opacity=".1" stroke="none"/>` +
    '<path d="M26,43 H334"/><rect x="154" y="72" width="56" height="45" rx="2"/>' +
    arrow(182, 53, 182, 71, B) + arrow(182, 151, 182, 117, B) +
    text(224, 65, 'manji tlak', B, 'start') + text(224, 140, 'veći tlak', B, 'start') +
    arrow(120, 122, 120, 64, A) + text(106, 95, 'Fᵤ', A, 'end')),
  alt: 'Na gornju stranu uronjenog tijela djeluje manji tlak prema dolje, a na donju stranu veći tlak prema gore. Rezultanta je uzgon prema gore.',
  caption: 'Tlak raste s dubinom. Njegova je rezultantna sila na uronjeno tijelo usmjerena prema gore.',
}

const radialneSilnice = (cx, cy, premaSredistu, boja) =>
  [0, Math.PI / 3, 2 * Math.PI / 3, Math.PI, 4 * Math.PI / 3, 5 * Math.PI / 3].map((kut) => {
    const polumjerPocetka = premaSredistu ? 49 : 15
    const polumjerKraja = premaSredistu ? 15 : 49
    const x = (r) => cx + r * Math.cos(kut)
    const y = (r) => cy + r * Math.sin(kut)
    return arrow(x(polumjerPocetka), y(polumjerPocetka), x(polumjerKraja), y(polumjerKraja), boja)
  }).join('')

export const figRadijalnoPolje = {
  svg: svg(360, 155,
    radialneSilnice(94, 72, false, A) + radialneSilnice(266, 72, true, B) +
    '<circle cx="94" cy="72" r="11"/><circle cx="266" cy="72" r="11"/>' +
    text(94, 76, '+', A) + text(266, 76, '−', B) + text(94, 139, 'prema van', A) + text(266, 139, 'prema naboju', B)),
  alt: 'Silnice samostalnog pozitivnog naboja izlaze iz središta, a silnice samostalnog negativnog naboja usmjerene su prema središtu.',
  caption: 'Strelice pokazuju smjer sile na pozitivan probni naboj. Ovdje su prikazana dva odvojena slučaja.',
}

export const figSerijskiParalelni = {
  svg: svg(360, 176,
    '<path d="M23,46 H59 M94,46 H124 M159,46 H200 M231,46 H247 V27 H265 M300,27 H322 V65 H300 M265,65 H247 V46 M322,46 H344"/>' +
    '<rect x="59" y="36" width="35" height="20"/><rect x="124" y="36" width="35" height="20"/>' +
    '<rect x="265" y="17" width="35" height="20"/><rect x="265" y="55" width="35" height="20"/>' +
    text(76, 50, 'R₁') + text(141, 50, 'R₂') + text(283, 31, 'R₁') + text(283, 69, 'R₂') +
    text(111, 95, 'serijski', A) + text(284, 95, 'paralelni', B) +
    text(111, 119, 'ista struja') + text(284, 119, 'isti napon') +
    text(111, 144, 'I = I₁ = I₂') + text(284, 144, 'U = U₁ = U₂')),
  alt: 'Lijevo su dva otpornika u jednoj grani s jednakim strujama. Desno je svaki otpornik u svojoj grani između istih dviju točaka s jednakim naponima.',
  caption: 'U seriji se zbrajaju padovi napona. U paralelnom spoju zbrajaju se struje grana.',
}

export const figEfektivniNapon = {
  svg: svg(360, 193,
    axes(48, 96, 339, 20, 't', 'u') + '<path d="M48,96 V165"/>' + sine(48, 96, 267, 55, 1, A) +
    '<path d="M48,41 H115 M48,57 H315 M48,151 H248 M48,135 H315" stroke-dasharray="4 4" opacity=".5"/>' +
    text(41, 45, 'u₀', A, 'end') + text(41, 155, '−u₀', A, 'end') +
    text(296, 50, '+Uef', B) + text(296, 150, '−Uef', B) + text(315, 172, 'T')),
  alt: 'Sinusni napon ima vrhove amplitude u₀. Pomoćne crte na plus i minus efektivnoj vrijednosti leže između vrhova i vremenske osi.',
  caption: 'Za sinusni napon efektivna vrijednost manja je od amplitude. Ona odgovara stalnom naponu koji na istom otporniku daje jednaku srednju snagu.',
}

export const figDvaGrafaVala = {
  svg: svg(360, 173,
    axes(24, 76, 174, 36, 'x', 'y') + axes(204, 76, 354, 36, 't', 'y') +
    sine(24, 76, 134, 24, 1.5, A) + sine(204, 76, 134, 24, 1.5, B) +
    '<path d="M24,120 H113 M204,120 H293 M24,116 V124 M113,116 V124 M204,116 V124 M293,116 V124"/>' +
    text(69, 137, 'λ', A) + text(250, 137, 'T', B) +
    text(95, 159, 'jedan trenutak') + text(275, 159, 'jedna točka')),
  alt: 'Lijevi graf prikazuje elongaciju duž prostora u jednom trenutku i označava valnu duljinu. Desni graf prikazuje elongaciju jedne točke kroz vrijeme i označava period.',
  caption: 'Razmak ponavljanja u prostoru je valna duljina u metrima. Razmak ponavljanja u vremenu je period titranja u sekundama.',
}

export const figOdbijanjeLom = {
  svg: svg(360, 190,
    `<path d="M25,91 H337 V169 H25 Z" fill="${B}" fill-opacity=".1" stroke="none"/>` +
    '<path d="M25,91 H337"/><path d="M170,24 V166" stroke-dasharray="4 4"/>' +
    arrow(86, 28, 170, 91, A) + arrow(170, 91, 254, 28, A) + arrow(170, 91, 222, 161, B) +
    text(50, 80, 'zrak', 'currentColor', 'start') + text(50, 114, 'voda', B, 'start') +
    text(89, 20, 'upadna', A) + text(255, 20, 'odbijena', A) +
    text(272, 152, 'lomljena', B) + text(170, 182, 'normala')),
  alt: 'Upadna i odbijena zraka u zraku simetrične su oko normale. Lomljena zraka u vodi bliža je normali od upadne.',
  caption: 'Upadni kut i kut odbijanja jednaki su. Pri prijelazu iz zraka u vodu kut loma manji je od upadnog kuta. Svi se kutovi mjere prema normali.',
}

export const figKosina = {
  svg: svg(360, 210,
    '<path d="M40,180 H320 L320,40 Z"/><path d="M160,120 l36,-18 l-14,-28 l-36,18 z" fill="#fbbf24" fill-opacity=".2"/>' +
    arrow(171, 97, 171, 177, R) + text(180, 168, 'mg', R, 'start') +
    arrow(171, 97, 139, 33, B) + text(126, 32, 'Fₚ', B) +
    arrow(189, 88, 212, 76, A) + text(226, 72, 'F<tspan font-size="9" dy="4">tr</tspan>', A) +
    arrow(153, 106, 121, 122, R) + text(114, 116, 'mg sin α', R, 'end') +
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
    arrow(100, 105, 100, 183, B) + arrow(135, 70, 135, 103, R) + arrow(205, 50, 205, 103, A) +
    text(106, 150, 'UV', B, 'start') + text(141, 92, '656 nm', R, 'start') + text(211, 92, '486 nm', A, 'start')),
  alt: 'Energijske razine vodika od n = 1 do beskonačno s prijelazima na n = 1 i n = 2.',
  caption: 'Energijske razine vodika: dulja strelica znači veću energiju, veću frekvenciju i manju valnu duljinu fotona.',
}

export const figRaspad = {
  svg: svg(360, 190,
    axes(55, 155, 335, 20, 't', '') + text(64, 26, 'N', 'currentColor', 'start') +
    `<polyline points="${Array.from({ length: 61 }, (_, i) => `${55 + i * 4},${(155 - 120 * 2 ** (-i / 15)).toFixed(1)}`).join(' ')}" stroke="${A}" stroke-width="3"/>` +
    '<path d="M55,95 H115 V155 M55,125 H175 V155 M55,140 H235 V155" stroke-dasharray="4 4" opacity=".55"/>' +
    text(48, 39, 'N₀', 'currentColor', 'end') + text(48, 99, 'N₀/2', 'currentColor', 'end') + text(48, 129, 'N₀/4', 'currentColor', 'end') +
    text(115, 173, 'T') + text(175, 173, '2T') + text(235, 173, '3T')),
  alt: 'Krivulja radioaktivnog raspada: nakon svakog vremena poluraspada T broj jezgara se prepolovi.',
  caption: 'Nakon svakog T ostaje polovina prethodnog broja, a ne polovina početnog.',
}

export const figStGraf = {
  svg: svg(360, 190, axes(50, 160, 340, 20, 't', 's') +
    `<path d="M50,160 L250,40" stroke="${A}" stroke-width="3"/><path d="M50,160 L300,110" stroke="${B}" stroke-width="3"/>` +
    text(232, 36, 'brže', A, 'end') + text(296, 100, 'sporije', B)),
  alt: 'Graf puta u vremenu s dvama pravcima iz ishodišta. Strmiji pravac pripada bržem tijelu, a položeniji sporijem.',
  caption: 'Nagib s,t grafa je brzina: strmiji pravac znači brže tijelo.',
}

export const figVertikalniHitac = {
  svg: svg(360, 190, '<path d="M30,170 H330"/>' + '<circle cx="90" cy="155" r="10"/><circle cx="180" cy="35" r="10"/><circle cx="270" cy="95" r="10"/>' +
    arrow(90, 143, 90, 80, A) + text(90, 70, 'v₀', A) + text(180, 68, 'v = 0') + arrow(270, 107, 270, 150, B) + text(286, 135, 'v', B) +
    arrow(330, 45, 330, 90, R) + text(316, 70, 'g', R) + text(90, 186, 'uspon') + text(180, 20, 'vrh') + text(270, 186, 'pad')),
  alt: 'Vertikalni hitac uvis u tri položaja: pri usponu brzina je usmjerena gore i smanjuje se, u vrhu je nula, a pri padu je usmjerena dolje i raste. Ubrzanje g cijelo je vrijeme prema dolje.',
  caption: 'Ubrzanje je i u vrhu jednako g, iako je brzina tada nula.',
}

export const figDrugiZakon = {
  svg: svg(360, 160, '<path d="M20,58 H340 M20,138 H340" opacity=".5"/><rect x="40" y="28" width="40" height="30"/><rect x="40" y="96" width="80" height="42"/>' +
    text(60, 48, 'm') + text(80, 122, '2m') + arrow(80, 43, 150, 43, A) + text(122, 33, 'F', A) + arrow(120, 117, 190, 117, A) + text(162, 107, 'F', A) +
    arrow(215, 43, 325, 43, B) + text(270, 33, 'a', B) + arrow(215, 117, 270, 117, B) + text(245, 107, 'a/2', B)),
  alt: 'Ista sila F djeluje na tijelo mase m i na tijelo mase 2m bez trenja. Tijelo dvostruko veće mase ima upola manje ubrzanje.',
  caption: 'Uz istu rezultantnu silu dvostruka masa znači upola manju akceleraciju: a = F/m.',
}

export const figTrenje = {
  svg: svg(360, 180, '<path d="M20,130 H340"/><rect x="140" y="80" width="80" height="50"/>' +
    arrow(220, 105, 315, 105, A) + text(285, 96, 'vuča F', A) + arrow(140, 126, 65, 126, R) + text(78, 116, 'trenje', R) +
    arrow(180, 80, 180, 22, B) + text(198, 34, 'N', B) + arrow(180, 105, 180, 163, B) + text(204, 160, 'mg', B)),
  alt: 'Blok na vodoravnoj podlozi: vuča F udesno, trenje ulijevo, normalna sila N gore i težina mg dolje.',
  caption: 'Na vodoravnoj podlozi bez drugih okomitih sila N = mg, a trenje klizanja je μN, suprotno smjeru klizanja.',
}

export const figEnergija = {
  svg: svg(360, 180, '<path d="M40,30 C130,30 170,150 320,150" stroke-width="2"/><path d="M20,165 H340" opacity=".5"/><circle cx="48" cy="20" r="9"/><circle cx="312" cy="140" r="9"/>' +
    text(155, 36, 'Ep velika', A, 'start') + text(155, 54, 'Ek = 0', 'currentColor', 'start') + text(340, 100, 'Ek velika', A, 'end') + text(340, 118, 'Ep = 0', 'currentColor', 'end')),
  alt: 'Tijelo se bez trenja spušta s visine. Na vrhu miruje i ima najveću potencijalnu energiju, a na dnu najveću kinetičku.',
  caption: 'Bez trenja zbroj Ek + Ep ostaje stalan; potencijalnu energiju na dnu uzeli smo kao nulu.',
}

export const figOcuvanjeP = {
  svg: svg(360, 190, text(20, 18, 'prije', 'currentColor', 'start') + '<rect x="50" y="35" width="45" height="35"/><rect x="220" y="35" width="45" height="35"/>' +
    text(72, 57, 'm₁') + text(242, 57, 'm₂') + arrow(95, 52, 165, 52, A) + text(130, 42, 'v₁', A) + text(242, 88, 'miruje') +
    '<path d="M20,100 H340" opacity=".4"/>' + text(20, 122, 'poslije (slijepljeni)', 'currentColor', 'start') + '<rect x="130" y="135" width="90" height="35"/>' +
    text(175, 157, 'm₁ + m₂') + arrow(220, 152, 270, 152, A) + text(248, 142, 'v', A)),
  alt: 'Savršeno neelastičan sudar: tijelo mase m₁ brzinom v₁ udari u mirno tijelo mase m₂, a zatim se gibaju zajedno manjom brzinom v.',
  caption: 'U izoliranom sustavu m₁v₁ = (m₁ + m₂)v.',
}

export const figSatelit = {
  svg: svg(360, 200, '<circle cx="150" cy="105" r="80" stroke-dasharray="5 5" opacity=".6"/><circle cx="150" cy="105" r="32"/>' + text(150, 110, 'Zemlja') +
    '<circle cx="230" cy="105" r="8"/>' + arrow(222, 105, 188, 105, R) + text(204, 95, 'Fg', R) + arrow(230, 97, 230, 40, A) + text(244, 50, 'v', A) + text(240, 125, 'satelit', 'currentColor', 'start')),
  alt: 'Satelit na kružnoj putanji oko Zemlje: gravitacijska sila usmjerena je prema središtu Zemlje, a brzina je tangenta na putanju.',
  caption: 'Na kružnoj putanji gravitacija ima ulogu centripetalne sile: GMm/r² = mv²/r.',
}
