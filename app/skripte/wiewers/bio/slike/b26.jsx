'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Žuta: osoba ili stavka u središtu, plava i ružičasta: dva homologna kromosoma.
const T = '#2dd4bf', S = '#94a3b8', TAMNA = '#04181b', ZU = '#fbbf24', Z = '#4ade80', P = '#38bdf8', R = '#fb7185'
const zbroji = niz => { const m = new Map(); niz.forEach(x => m.set(x, (m.get(x) ?? 0) + 1)); return [...m] }
const nzd = (a, b) => (b ? nzd(b, a % b) : a)
const omjer = parovi => { const d = parovi.map(x => x[1]).reduce(nzd); return parovi.map(([k, v]) => `${v / d} ${k}`).join(' : ') }

const Izbor = ({ ime, stavke, b, setB }) => <div role="group" aria-label={ime}>
  <p className={s.redni}>{ime}</p>
  <div className={s.gumbi} style={{ marginTop: 4 }}>{stavke.map(([k, natpis]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${ime}: ${natpis}`} onClick={() => setB(k)}>{natpis}</button>)}</div></div>

/* ---------- Punnettov kvadrat ---------- */
const RED = ['A', 'a', 'B', 'b', 'C¹', 'C²', 'Iᴬ', 'Iᴮ', 'i', 'Xᴰ', 'Xᵈ', 'Y']
// Roditelj je popis lokusa, a svaki lokus par alela.
const VRSTE = {
  mono: { naziv: 'jedno svojstvo', opis: 'Sjeme graška: A daje žuto, a zeleno.', pocetak: ['Aa', 'Aa'], majka: { AA: [['A', 'A']], Aa: [['A', 'a']], aa: [['a', 'a']] } },
  test: { naziv: 'dva svojstva', opis: 'A žuto, a zeleno; B okruglo, b naborano. Geni nisu vezani.', pocetak: ['AaBb', 'AaBb'], majka: { AABB: [['A', 'A'], ['B', 'B']], AaBb: [['A', 'a'], ['B', 'b']], Aabb: [['A', 'a'], ['b', 'b']], aaBb: [['a', 'a'], ['B', 'b']], aabb: [['a', 'a'], ['b', 'b']] } },
  nepotpuna: { naziv: 'nepotpuna dominacija', opis: 'Cvijet zijevalice: C¹C¹ crven, C¹C² ružičast, C²C² bijel.', pocetak: ['C¹C²', 'C¹C²'], majka: { 'C¹C¹': [['C¹', 'C¹']], 'C¹C²': [['C¹', 'C²']], 'C²C²': [['C²', 'C²']] } },
  ab0: { naziv: 'grupe AB0', opis: 'Iᴬ i Iᴮ su kodominantni, a i je recesivan prema obama.', pocetak: ['Iᴬi', 'Iᴮi'], majka: { 'IᴬIᴬ': [['Iᴬ', 'Iᴬ']], 'Iᴬi': [['Iᴬ', 'i']], 'IᴮIᴮ': [['Iᴮ', 'Iᴮ']], 'Iᴮi': [['Iᴮ', 'i']], 'IᴬIᴮ': [['Iᴬ', 'Iᴮ']], ii: [['i', 'i']] } },
  spol: { naziv: 'gen na X-u', opis: 'Xᵈ nosi recesivni alel za daltonizam. Y nema taj gen.', pocetak: ['XᴰXᵈ', 'XᴰY'], majka: { 'XᴰXᴰ': [['Xᴰ', 'Xᴰ']], 'XᴰXᵈ': [['Xᴰ', 'Xᵈ']], 'XᵈXᵈ': [['Xᵈ', 'Xᵈ']] }, otac: { 'XᴰY': [['Xᴰ', 'Y']], 'XᵈY': [['Xᵈ', 'Y']] } },
}
const gamete = lokusi => lokusi.reduce((g, par) => g.flatMap(x => par.map(a => [...x, a])), [[]])
const spoji = (m, o) => m.map((a, i) => [a, o[i]].sort((x, y) => RED.indexOf(x) - RED.indexOf(y)).join('')).join('')
function fenotip(vrsta, g) {
  if (vrsta === 'mono') return g.includes('A') ? 'žuto' : 'zeleno'
  if (vrsta === 'test') return (g.includes('A') ? 'žuto' : 'zeleno') + ' ' + (g.includes('B') ? 'okruglo' : 'naborano')
  if (vrsta === 'nepotpuna') return { 'C¹C¹': 'crven', 'C¹C²': 'ružičast', 'C²C²': 'bijel' }[g]
  if (vrsta === 'ab0') return 'grupa ' + ((g.includes('Iᴬ') ? 'A' : '') + (g.includes('Iᴮ') ? 'B' : '') || '0')
  const sin = g.includes('Y'), ima = sin ? g.includes('Xᵈ') : g === 'XᵈXᵈ'
  return (sin ? 'sin' : 'kći') + (ima ? (sin ? ' s daltonizmom' : ' s daltonizmom') : ' bez daltonizma')
}
const NABOR = 'M-13-5-6-13 1-9 9-13 13-4 9 3 13 9 4 13-3 9-11 12-13 4-9 0z'
function Znak({ vrsta, f, g, x, y, k = 1 }) {
  const t = `translate(${x} ${y}) scale(${k})`
  if (vrsta === 'mono' || vrsta === 'test') return <g transform={t}>{f.includes('naborano') ? <path d={NABOR} fill={f.includes('žuto') ? ZU : Z} /> : <circle r="13" fill={f.includes('žuto') ? ZU : Z} />}</g>
  if (vrsta === 'nepotpuna') return <g transform={t} fill={{ crven: '#dc2626', ružičast: '#f9a8d4', bijel: '#fff' }[f]}>{[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx="0" cy="-9" rx="6" ry="9" transform={`rotate(${a})`} />)}<circle r="4" fill={ZU} /></g>
  if (vrsta === 'ab0') return <g transform={t}><circle r="16" fill="#9f1239" stroke={R} strokeWidth="2" /><text y="5" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">{f.slice(6)}</text></g>
  const boja = f.includes(' s ') ? ZU : TAMNA
  return <g transform={t} fill={boja} stroke="#fff" strokeWidth="2.5">{g.includes('Y') ? <rect x="-12" y="-12" width="24" height="24" /> : <circle r="13" />}{g === 'XᴰXᵈ' && <circle r="4" fill={ZU} stroke="none" />}</g>
}

function Punnett() {
  const [vrsta, setVrsta] = useState('mono')
  const [rod, setRod] = useState(VRSTE.mono.pocetak)
  const v = VRSTE[vrsta], oceviIzbor = v.otac ?? v.majka
  const gm = gamete(v.majka[rod[0]]), go = gamete(oceviIzbor[rod[1]])
  const n = gm.length, w = 328 / n, h = n === 2 ? 86 : 64, polja = gm.map(m => go.map(o => spoji(m, o)))
  const geni = zbroji(polja.flat()), feno = zbroji(polja.flat().map(g => fenotip(vrsta, g)))
  return <div>
    <Izbor ime="Vrsta križanja" stavke={Object.entries(VRSTE).map(([k, x]) => [k, x.naziv])} b={vrsta} setB={k => { setVrsta(k); setRod(VRSTE[k].pocetak) }} />
    <p>{v.opis}</p>
    <Izbor ime="Majka" stavke={Object.keys(v.majka).map(k => [k, k])} b={rod[0]} setB={k => setRod([k, rod[1]])} />
    <Izbor ime="Otac" stavke={Object.keys(oceviIzbor).map(k => [k, k])} b={rod[1]} setB={k => setRod([rod[0], k])} />
    <svg viewBox={`0 0 400 ${64 + n * h}`} role="img" aria-label={`Punnettov kvadrat za križanje ${rod[0]} i ${rod[1]}. Fenotipovi: ${omjer(feno)}`}>
      <rect width="400" height={64 + n * h} rx="14" fill={TAMNA} />
      <text x={66 + 164} y="20" textAnchor="middle" fontSize="15" fill={P}>gamete oca</text><text transform={`translate(18 ${56 + n * h / 2}) rotate(-90)`} textAnchor="middle" fontSize="15" fill={R}>gamete majke</text>
      {go.map((o, j) => <text key={j} x={66 + w * (j + .5)} y="46" textAnchor="middle" fontSize="17" fontWeight="700" fill={P}>{o.join('')}</text>)}
      {gm.map((m, i) => <text key={i} x="45" y={62 + h * i + h / 2} textAnchor="middle" fontSize="17" fontWeight="700" fill={R}>{m.join('')}</text>)}
      {polja.map((red, i) => red.map((g, j) => { const x = 66 + w * j, y = 56 + h * i; return <g key={`${i}-${j}`}>
        <rect x={x + 2} y={y + 2} width={w - 4} height={h - 4} rx="8" fill="#0d2b30" stroke="#1f5058" strokeWidth="1.5" />
        <Znak vrsta={vrsta} f={fenotip(vrsta, g)} g={g} x={x + w / 2} y={y + (n === 2 ? 30 : 21)} k={n === 2 ? 1.2 : 1} />
        <text x={x + w / 2} y={y + h - 11} textAnchor="middle" fontSize="16" fontWeight="600" fill="#fff">{g}</text></g> }))}
    </svg>
    <div className={s.opis} aria-live="polite">
      <p><strong>Genotipovi:</strong> {omjer(geni)}</p>
      <p><strong>Fenotipovi:</strong> {omjer(feno)}</p>
      <p>Svako polje ima vjerojatnost 1/{n * n}.{feno.length > 1 ? ` Udjeli fenotipova: ${feno.map(([k, x]) => `${k} ${(100 * x / n / n).toLocaleString('hr-HR')} %`).join(', ')}.` : ' Svi potomci imaju isti fenotip.'}</p>
    </div>
  </div>
}

/* ---------- Rodoslovlje ---------- */
// osobe: { oznaka: [x, y, spol m|z|n, ima svojstvo, nositelj] }; brakovi: [prvi, drugi, [djeca], u srodstvu]
function Stablo({ osobe, brakovi, ispod, istaknuto = [] }) {
  return <g strokeLinejoin="round">
    <g stroke={S} strokeWidth="2.5" fill="none">{brakovi.map(([a, b, djeca, srod]) => {
      const [xa, y] = osobe[a], [xb] = osobe[b], mx = (xa + xb) / 2, yd = osobe[djeca[0]][1], ys = yd - 30, xs = [mx, ...djeca.map(d => osobe[d][0])]
      return <g key={a + b}>{srod ? <path d={`M${xa} ${y - 3}H${xb}M${xa} ${y + 3}H${xb}`} /> : <path d={`M${xa} ${y}H${xb}`} />}
        <path d={`M${mx} ${srod ? y + 3 : y}V${ys}M${Math.min(...xs)} ${ys}H${Math.max(...xs)}`} />{djeca.map(d => <path key={d} d={`M${osobe[d][0]} ${ys}V${yd}`} />)}</g> })}</g>
    {Object.entries(osobe).map(([k, [x, y, spol, ima, pola]]) => <g key={k}>
      <g transform={`translate(${x} ${y})`} fill={ima ? ZU : TAMNA} stroke={istaknuto.includes(k) ? R : '#fff'} strokeWidth={istaknuto.includes(k) ? 6 : 2.5}>
        {spol === 'm' ? <rect x="-14" y="-14" width="28" height="28" /> : spol === 'z' ? <circle r="15" /> : <path d="M0-17 17 0 0 17-17 0z" />}
        {pola && (spol === 'm' ? <path d="M0-13V13H-13V-13z" fill={ZU} stroke="none" /> : <path d="M0-14A14 14 0 0 0 0 14z" fill={ZU} stroke="none" />)}</g>
      {ispod?.(k)?.map((t, i) => <text key={i} x={x} y={y + 33 + i * 18} textAnchor="middle" fontSize="15" fontWeight={i ? 700 : 400} fill={i ? T : '#e2e8f0'} stroke={TAMNA} strokeWidth="4" paintOrder="stroke">{t}</text>)}</g>)}
  </g>
}

const ZADANI_NALAZ = 'I-1'
const OBITELJI = {
  A: { osobe: { 'I-1': [130, 36, 'm'], 'I-2': [210, 36, 'z'], 'II-1': [70, 142, 'z', 1], 'II-2': [160, 142, 'm'], 'II-3': [250, 142, 'z'], 'II-4': [340, 142, 'm'], 'III-1': [255, 248, 'm'], 'III-2': [335, 248, 'z'] },
    brakovi: [['I-1', 'I-2', ['II-1', 'II-2', 'II-3']], ['II-3', 'II-4', ['III-1', 'III-2']]],
    razlog: { AD: 'II-1 ima svojstvo, a roditelji ga nemaju. Dominantni alel vidio bi se i u roditelja od kojega potječe.', AR: 'I-1 i I-2 moraju biti Aa, a II-1 je aa. Za ostale bez svojstva često znamo samo jedan alel, pa pišemo A_.', XD: 'II-1 ima svojstvo, a nema ga nijedan roditelj. Ni ovdje se dominantni alel ne bi mogao sakriti.', XR: 'II-1 je kći i jedan X dobiva od oca. Otac I-1 bi zato morao imati svojstvo, a nema ga.' } },
  B: { osobe: { 'I-1': [130, 36, 'm', 1], 'I-2': [210, 36, 'z', 1], 'II-1': [70, 142, 'z'], 'II-2': [160, 142, 'm', 1], 'II-3': [250, 142, 'z', 1], 'II-4': [340, 142, 'm'], 'III-1': [255, 248, 'm'], 'III-2': [335, 248, 'z', 1] },
    brakovi: [['I-1', 'I-2', ['II-1', 'II-2', 'II-3']], ['II-3', 'II-4', ['III-1', 'III-2']]],
    razlog: { AD: 'II-1 je aa, pa su oba njezina roditelja Aa. II-3 je Aa jer ima sina aa.', AR: 'Roditelji sa svojstvom bili bi aa, pa bi sva njihova djeca morala imati svojstvo. II-1 ga nema.', XD: 'Otac I-1 svoj jedini X predaje svakoj kćeri. II-1 bi zato morala imati svojstvo, a nema ga.', XR: 'Majka i otac imali bi samo recesivne alele, pa bi svojstvo imala sva djeca. II-1 ga nema.' } },
  C: { osobe: { 'I-1': [130, 36, 'm'], 'I-2': [210, 36, 'z'], 'II-1': [70, 142, 'm', 1], 'II-2': [250, 142, 'z'], 'II-3': [160, 142, 'm'], 'II-4': [340, 142, 'm'], 'III-1': [255, 248, 'm', 1], 'III-2': [335, 248, 'z'] },
    brakovi: [['I-1', 'I-2', ['II-1', 'II-3', 'II-2']], ['II-2', 'II-4', ['III-1', 'III-2']]],
    razlog: { AD: 'II-1 ima svojstvo, a nema ga nijedan roditelj. Dominantni alel ne može ostati skriven.', AR: 'Moguće je ako su I-1, I-2, II-2 i II-4 nositelji Aa.', ARnalaz: 'I-1 nema recesivni alel, pa ne može imati dijete aa. II-1 ima svojstvo.', XD: 'II-1 dobiva X od majke I-2. Ona bi s dominantnim alelom imala svojstvo, a nema ga.', XR: 'I-2 i II-2 su nositeljice XᴬXᵃ. Sinovi II-1 i III-1 dobili su od majke Xᵃ, a od oca Y.' } },
}
const NACINI = { AD: 'autosomno dominantno', AR: 'autosomno recesivno', XD: 'X-vezano dominantno', XR: 'X-vezano recesivno' }
// k je broj promijenjenih alela. Pretraga prolazi sve genotipove koji se slažu s crtežom.
const salje = k => (k === 0 ? [0] : k === 1 ? [0, 1] : [1])
function domena([, , spol, ima], nacin, cist) {
  const x = nacin[0] === 'X' && spol === 'm', svi = x ? [0, 1] : [0, 1, 2]
  return svi.filter(k => (nacin[1] === 'D' ? k > 0 : k === (x ? 1 : 2)) === !!ima && !(cist && k > 0))
}
const moze = (o, m, d, nacin, spol) => (nacin[0] === 'A' ? salje(o).some(a => salje(m).some(b => a + b === d)) : spol === 'm' ? salje(m).includes(d) : salje(m).some(b => o + b === d))
function rijesi({ osobe, brakovi }, nacin, nalaz) {
  const D = Object.fromEntries(Object.entries(osobe).map(([k, o]) => [k, domena(o, nacin, nalaz && k === ZADANI_NALAZ)]))
  const trojke = brakovi.flatMap(([a, b, dj]) => dj.map(d => (osobe[a][2] === 'm' ? [a, b, d] : [b, a, d])))
  const sukob = trojke.find(([o, m, d]) => !D[o].some(x => D[m].some(y => D[d].some(z => moze(x, y, z, nacin, osobe[d][2])))))
  if (sukob) return { sukob }
  const kljucevi = Object.keys(osobe), skup = Object.fromEntries(kljucevi.map(k => [k, new Set()])), g = {}
  const idi = i => {
    if (i === kljucevi.length) { kljucevi.forEach(k => skup[k].add(g[k])); return }
    for (const x of D[kljucevi[i]]) { g[kljucevi[i]] = x; if (trojke.every(([o, m, d]) => d !== kljucevi[i] || moze(g[o], g[m], x, nacin, osobe[d][2]))) idi(i + 1) }
  }
  idi(0)
  return { skup }
}
function zapis(skup, nacin, spol) {
  const dom = nacin[1] === 'D', x = nacin[0] === 'X', al = k => (k ? (dom ? 'A' : 'a') : dom ? 'a' : 'A'), X = a => (a === 'A' ? 'Xᴬ' : 'Xᵃ'), mog = [...skup]
  if (x && spol === 'm') return X(al(mog[0])) + 'Y'
  const par = k => [al(k > 0), al(k > 1)].sort().map(a => (x ? X(a) : a)).join('')
  return mog.length === 1 ? par(mog[0]) : x ? 'XᴬX_' : 'A_'
}

function Rodoslovlje() {
  const [ob, setOb] = useState('A')
  const [nacin, setNacin] = useState(null)
  const [nalaz, setNalaz] = useState(false)
  const o = OBITELJI[ob], sNalazom = ob === 'C' && nalaz, r = nacin && rijesi(o, nacin, sNalazom)
  const razlog = nacin && o.razlog[r.sukob && nacin === 'AR' && sNalazom ? 'ARnalaz' : nacin]
  return <div>
    <Izbor ime="Obitelj" stavke={Object.keys(OBITELJI).map(k => [k, k])} b={ob} setB={k => { setOb(k); setNacin(null) }} />
    <svg viewBox="0 0 400 306" role="img" aria-label={`Rodoslovlje obitelji ${ob}, tri naraštaja. Svojstvo imaju: ${Object.keys(o.osobe).filter(k => o.osobe[k][3]).join(', ')}.${r ? r.sukob ? ` Proturječje: ${r.sukob.join(', ')}.` : ` Genotipovi: ${Object.keys(o.osobe).map(k => `${k} ${zapis(r.skup[k], nacin, o.osobe[k][2])}`).join(', ')}.` : ''}`}>
      <rect width="400" height="306" rx="14" fill={TAMNA} />
      <Stablo osobe={o.osobe} brakovi={o.brakovi} istaknuto={r?.sukob} ispod={k => (r?.skup ? [k, zapis(r.skup[k], nacin, o.osobe[k][2])] : [k])} />
    </svg>
    <Izbor ime="Pretpostavi nasljeđivanje" stavke={Object.entries(NACINI)} b={nacin} setB={setNacin} />
    {ob === 'C' && <div className={s.gumbi}><button type="button" aria-pressed={nalaz} onClick={() => setNalaz(!nalaz)}>Dodaj nalaz: I-1 nema recesivni alel</button></div>}
    <p className={s.opis} aria-live="polite">{r ? <><strong>{r.sukob ? 'Nije moguće.' : 'Moguće.'}</strong> {razlog}</> : 'Žuti simbol ima svojstvo. Odaberi pretpostavku i vidi slaže li se s obitelji.'}</p>
  </div>
}

/* ---------- Oznake u rodoslovlju ---------- */
const OZNAKE = {
  1: ['Muškarac sa svojstvom', 'Kvadrat je muška osoba, a ispunjen simbol znači da osoba ima promatrano svojstvo.'],
  2: ['Žena bez svojstva', 'Krug je ženska osoba. Prazan simbol ne govori je li nositeljica.'],
  3: ['Žena nositeljica recesivnoga alela', 'Poluispunjen simbol crtamo samo kad je sigurno da je osoba heterozigot. Ovdje to slijedi iz njezina djeteta IV-1.'],
  4: ['Brak u srodstvu', 'Dvostruka crta spaja roditelje koji imaju zajedničkoga pretka. III-1 i III-2 su bratić i sestrična.'],
  5: ['Osoba čiji spol nije naveden', 'Romb rabimo kad spol nije poznat ili nije važan, primjerice za dijete koje će se tek roditi.'],
}
const SRODNO = { osobe: { 'I-1': [160, 34, 'm'], 'I-2': [240, 34, 'z'], 'II-1': [50, 124, 'z'], 'II-2': [130, 124, 'm'], 'II-3': [270, 124, 'z'], 'II-4': [350, 124, 'm'], 'III-1': [130, 214, 'm', 0, 1], 'III-2': [270, 214, 'z', 0, 1], 'IV-1': [160, 304, 'm', 1], 'IV-2': [240, 304, 'n'] },
  brakovi: [['I-1', 'I-2', ['II-2', 'II-3']], ['II-1', 'II-2', ['III-1']], ['II-3', 'II-4', ['III-2']], ['III-1', 'III-2', ['IV-1', 'IV-2'], true]] }
const MJESTA = { 1: [122, 304], 2: [278, 34], 3: [308, 214], 4: [200, 190], 5: [280, 304] }
function Simboli({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 350" role="img" aria-label="Rodoslovlje s četiri naraštaja i pet označenih simbola">
      <rect width="400" height="350" rx="14" fill={TAMNA} /><Stablo {...SRODNO} ispod={k => [k]} />
      {Object.entries(MJESTA).map(([k, [x, y]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
        <circle cx={x} cy={y} r="13" fill={b === k ? T : '#fff'} stroke={TAMNA} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TAMNA}>{k}</text></g>)}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>{Object.entries(OZNAKE).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{OZNAKE[b][0]}.</strong> {OZNAKE[b][1]}</> : 'Odaberi broj.'}</p></>}
  </div>
}

const ZADATAK = { osobe: { 'I-1': [60, 36, 'm'], 'I-2': [140, 36, 'z'], 'I-3': [250, 36, 'm'], 'I-4': [330, 36, 'z', 1], 'II-1': [60, 136, 'z', 1], 'II-2': [140, 136, 'm'], 'II-3': [290, 136, 'z'], 'III-1': [215, 236, 'n'] },
  brakovi: [['I-1', 'I-2', ['II-1', 'II-2']], ['I-3', 'I-4', ['II-3']], ['II-2', 'II-3', ['III-1']]] }
const Obitelj = () => <svg viewBox="0 0 400 286" role="img" aria-label="Rodoslovlje: I-1 i I-2 nemaju svojstvo, njihova kći II-1 ga ima, a sin II-2 nema. I-3 nema svojstvo, I-4 ga ima, a njihova kći II-3 nema. II-2 i II-3 očekuju dijete III-1.">
  <rect width="400" height="286" rx="14" fill={TAMNA} /><Stablo {...ZADATAK} ispod={k => [k]} /><text x="215" y="242" textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff">?</text></svg>

/* ---------- Vezani geni ---------- */
const IZMJENE = { nema: 'bez izmjene', izmedu: 'izmjena između gena', izvan: 'izmjena izvan gena' }
function Vezani() {
  const [r, setR] = useState(20)
  const [izmjena, setIzmjena] = useState('izmedu')
  const [cis, setCis] = useState(true)
  const nacin = r === 0 && izmjena === 'izmedu' ? 'nema' : izmjena
  const x0 = 24, x1 = 262, a = 86, b = a + 16 + r * 2.4, rez = nacin === 'izmedu' ? (a + b) / 2 : 54
  // Četiri kromatide: gornje dvije jednoga homologa, donje dvije drugoga. Izmjenjuju se srednje dvije.
  const homA = ['A', cis ? 'B' : 'b'], homB = ['a', cis ? 'b' : 'B']
  const krom = [[P, P], [P, nacin === 'nema' ? P : R], [R, nacin === 'nema' ? R : P], [R, R]].map(([l, d], i) => {
    const boja = x => (nacin === 'nema' || x < rez ? l : d), alel = (x, k) => (boja(x) === P ? homA : homB)[k]
    return { i, l, d, g: alel(a, 0) + alel(b, 1), A: alel(a, 0), B: alel(b, 1) } })
  const stare = [homA.join(''), homB.join('')], nove = [homA[0] + homB[1], homB[0] + homA[1]]
  const udjeli = [...stare.map(g => [g, (100 - r) / 2, P]), ...nove.map(g => [g, r / 2, ZU])]
  const fmt = x => x.toLocaleString('hr-HR')
  return <div>
    <div className={s.gumbi}>{Object.entries(IZMJENE).map(([k, ime]) => <button key={k} type="button" disabled={k === 'izmedu' && r === 0} aria-pressed={nacin === k} onClick={() => setIzmjena(k)}>{ime}</button>)}</div>
    <svg viewBox="0 0 400 366" role="img" aria-label={`Četiri kromatide, ${IZMJENE[nacin]}: gamete ${krom.map(k => k.g).join(', ')}. Pri učestalosti rekombinacije ${r} % očekuje se ${udjeli.map(([g, u]) => `${g} ${fmt(u)} %`).join(', ')}.`}>
      <rect width="400" height="366" rx="14" fill={TAMNA} />
      <text x={x0} y="22" fontSize="15" fill="#e2e8f0">četiri kromatide jednoga para</text><text x="330" y="22" textAnchor="middle" fontSize="15" fill="#e2e8f0">gameta</text>
      {krom.map(k => { const y = 48 + k.i * 34, nova = nove.includes(k.g); return <g key={k.i}>
        <path d={`M${x0} ${y}H${nacin === 'nema' ? x1 : rez}`} stroke={k.l} strokeWidth="12" strokeLinecap="round" />{nacin !== 'nema' && <path d={`M${rez} ${y}H${x1}`} stroke={k.d} strokeWidth="12" strokeLinecap="round" />}
        {[[a, k.A], [b, k.B]].map(([x, t], j) => <g key={j}><circle cx={x} cy={y} r="11" fill="#fff" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TAMNA}>{t}</text></g>)}
        <text x="300" y={y + 6} textAnchor="middle" fontSize="17" fontWeight="700" fill={nova ? ZU : P}>{k.g}</text><text x="356" y={y + 5} textAnchor="middle" fontSize="14" fill={nova ? ZU : S}>{nova ? 'nova' : 'stara'}</text></g> })}
      {nacin !== 'nema' && <path d={`M${rez - 7} 88 ${rez + 7} 110M${rez + 7} 88 ${rez - 7} 110`} stroke="#fff" strokeWidth="2.5" />}
      <path d="M20 180H380" stroke="#1f5058" strokeWidth="2" />
      <text x={x0} y="204" fontSize="15" fill="#e2e8f0">očekivani udio gameta u mnogo mejoza</text>
      {udjeli.map(([g, u, boja], i) => <g key={g}><text x={x0} y={234 + i * 34} fontSize="17" fontWeight="700" fill={boja}>{g}</text><rect x="66" y={218 + i * 34} width={u * 4.6} height="22" rx="4" fill={boja} /><text x={74 + u * 4.6} y={234 + i * 34} fontSize="15" fill="#fff">{fmt(u)} %</text></g>)}
    </svg>
    <label>Učestalost rekombinacije: <b>{r} %</b><input type="range" min="0" max="50" step="2" value={r} onChange={e => setR(+e.target.value)} aria-label="Učestalost rekombinacije" aria-valuetext={`${r} posto`} style={{ width: '100%', height: 32, accentColor: 'var(--a)' }} /></label>
    <div className={s.gumbi}><button type="button" aria-pressed={cis} onClick={() => setCis(true)}>roditelj AB/ab</button><button type="button" aria-pressed={!cis} onClick={() => setCis(false)}>roditelj Ab/aB</button></div>
    <p className={s.opis} aria-live="polite">{r === 0 ? 'Geni su potpuno vezani. Nastaju samo dvije vrste gameta, jednake roditeljskim kromosomima.' : r === 50 ? 'Sve su četiri gamete jednako česte, kao kad su geni na različitim kromosomima.' : `Nove kombinacije čine ${r} % gameta, a roditeljske ${100 - r} %. Što su geni udaljeniji, izmjena između njih je češća.`}</p>
  </div>
}

export default { punnett: Punnett, rodoslovlje: Rodoslovlje, simboli: Simboli, obitelj: Obitelj, vezani: Vezani }
