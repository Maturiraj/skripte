'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži uz poglavlje 04. Modeli nisu u stvarnom mjerilu.
const Z = '#4ade80', R = '#fb7185', TR = '#9f1239', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', TAMNO = '#04181b'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const strelica = (x1, y1, x2, y2, w, boja = P) => {
  const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, g = w + 5, bx = x2 - ux * g, by = y2 - uy * g
  return <g><path d={`M${x1} ${y1}L${bx} ${by}`} stroke={boja} strokeWidth={w} /><path d={`M${x2} ${y2}L${bx - uy * g * .8} ${by + ux * g * .8}L${bx + uy * g * .8} ${by - ux * g * .8}z`} fill={boja} /></g>
}
// Dvosloj u vodoravnom položaju, glave na visinama a i b.
const lipid = (x, a, b) => <g key={x}>
  <path d={`M${x - 3} ${a}V${(a + b) / 2 - 2}M${x + 3} ${a}V${(a + b) / 2 - 2}M${x - 3} ${b}V${(a + b) / 2 + 2}M${x + 3} ${b}V${(a + b) / 2 + 2}`} stroke={ZU} strokeWidth="2" />
  <circle cx={x} cy={a} r="7" fill={P} /><circle cx={x} cy={b} r="7" fill={P} /></g>
const natpis = (x, y, t, sidro = 'start', boja = '#e2e8f0') => <text x={x} y={y} fontSize="15" fill={boja} textAnchor={sidro}>{t}</text>

const DIJELOVI = {
  1: ['hidrofilna glava', 'Fosfatni dio fosfolipida privlači vodu, pa je okrenut izvanstaničnoj tekućini ili citoplazmi.'],
  2: ['hidrofobni repovi', 'Lanci masnih kiselina okrenuti su jedni drugima. Zaustavljaju ione i velike polarne molekule.'],
  3: ['kanalni protein', 'Prolazi kroz cijelu membranu i čini prolaz za određene ione ili za vodu.'],
  4: ['kolesterol', 'Smješten je među repovima u membranama životinjskih stanica. Ublažava promjene fluidnosti pri promjeni temperature.'],
  5: ['ugljikohidratni lanac', 'Vezan je za protein ili lipid s vanjske strane. Služi prepoznavanju stanica.'],
  6: ['površinski protein', 'Naslonjen je na membranu i ne prolazi kroz nju. Može biti enzim ili veza s citoskeletom.'],
}
const MJESTA = { 1: [28, 46, 28, 88], 2: [60, 136], 3: [178, 46, 178, 82], 4: [252, 226, 252, 162], 5: [370, 34, 338, 42], 6: [92, 238, 92, 206] }

function Membrana({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 260" role="img" aria-label="Shematski presjek biomembrane sa šest označenih dijelova">
      <rect width="400" height="260" rx="14" fill={TAMNO} />
      {n(23, i => 12 + i * 17).filter(x => !(x > 143 && x < 213) && !(x > 294 && x < 344) && x !== 250).map(x => lipid(x, 96, 176))}
      <path d="M148 90q14-10 24 0v92q-12 10-24 0zM184 90q12-10 24 0v92q-12 10-24 0z" fill={R} stroke="#fecdd3" strokeWidth="2" />
      <path d="M244 116l8-5 8 5v11l-8 5-8-5zM244 131l8 5 8-5v11l-8 5-8-5zM252 147v18" fill="#f97316" stroke="#fed7aa" strokeWidth="2" />
      <path d="M302 92q18-16 36 0l-4 44 4 46q-18 14-36 0l4-46z" fill="#a78bfa" stroke="#ddd6fe" strokeWidth="2" />
      <path d="M320 84V60l-14-14M320 60l16-16" stroke={Z} strokeWidth="3" fill="none" />{[[320, 72], [320, 58], [306, 44], [336, 42]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="6" fill={Z} />)}
      <ellipse cx="92" cy="197" rx="28" ry="14" fill="#c084fc" stroke="#e9d5ff" strokeWidth="2" />
      {!bezNaziva && <>{natpis(200, 22, 'izvan stanice', 'middle')}{natpis(330, 246, 'citoplazma', 'middle')}</>}
      {Object.entries(MJESTA).map(([k, [x, y, x2, y2]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
        {x2 && <path d={`M${x} ${y}L${x2} ${y2}`} stroke="#fff" strokeWidth="2" />}
        <circle cx={x} cy={y} r="13" fill={b === k ? T : '#fff'} stroke={TAMNO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TAMNO}>{k}</text></g>)}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>{Object.entries(DIJELOVI).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{DIJELOVI[b][0]}.</strong> {DIJELOVI[b][1]}</> : 'Odaberi broj.'}</p>
    </>}
  </div>
}

const TVARI = {
  kisik: ['kisik', null, (x, y) => <g><circle cx={x - 6} cy={y} r="8" fill={R} /><circle cx={x + 6} cy={y} r="8" fill={R} /></g>],
  glukoza: ['glukoza', 'prijenosnik', (x, y) => <path d={`M${x - 13} ${y}l6-11h14l6 11-6 11h-14z`} fill={Z} />],
  natrij: ['ion Na⁺', 'kanal', (x, y) => <g><circle cx={x} cy={y} r="15" fill={ZU} /><text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={TAMNO}>Na⁺</text></g>],
}
const PRESLO = [0, 3, 5, 6]
// Redoslijed mjesta u mreži 4 × 3, da čestice budu raspršene i kad ih je malo.
const MREZA = [0, 6, 9, 3, 5, 10, 1, 7, 8, 2, 4, 11]

function Prolaz() {
  const [t, setT] = useState('kisik')
  const [protein, setProtein] = useState(false)
  const [v, setV] = useState(0)
  const [ime, treba, crtaj] = TVARI[t]
  const moze = !treba || protein, u = moze ? PRESLO[v] : 0, van = 12 - u
  const y = protein && !treba ? 44 : 111 // kisik prolazi kroz lipide i kad je u membrani protein
  const cestice = (k, x0) => MREZA.slice(0, k).map(m => <g key={m}>{crtaj(x0 + (m % 4) * 38, 66 + Math.floor(m / 4) * 52)}</g>)
  const poruka = !moze ? `Hidrofobni sloj zaustavlja ${t === 'glukoza' ? 'glukozu' : 'ione Na⁺'}. Uključi protein (${treba}).`
    : u === 6 ? 'Koncentracije su izjednačene. Čestice i dalje prolaze, ali jednako u oba smjera, pa neto prijenosa nema.'
      : v === 0 ? `Put je otvoren${treba ? ` kroz ${treba}` : ' izravno kroz dvosloj'}. Pomakni vrijeme.`
        : 'Više čestica prelazi u stanicu nego iz nje. Razlika se smanjuje, pa neto prijenos usporava.'
  return <div>
    <svg viewBox="0 0 400 226" role="img" aria-label={`${ime}: izvan stanice ${van}, u stanici ${u} čestica. ${moze ? 'Tvar može proći.' : 'Tvar ne može proći.'}`}>
      <rect width="400" height="226" rx="14" fill={TAMNO} /><rect x="222" width="178" height="226" rx="14" fill="#0f2f3a" />
      <g transform="translate(200 0) rotate(90)">{n(13, i => 9 + i * 17.4).filter(x => !(protein && x > 78 && x < 158)).map(x => lipid(x, -22, 22))}</g>
      {protein && <path d="M172 76h56v18l-14 6h-28l-14-6zM172 160h56v-18l-14-6h-28l-14 6z" fill="#a78bfa" stroke="#ddd6fe" strokeWidth="2" />}
      {cestice(van, 24)}{cestice(u, 262)}
      {moze ? <>{strelica(166, y, 234, y, van / 1.7, '#fff')}{u > 0 && strelica(234, y + 14, 166, y + 14, u / 1.7, '#fff')}</>
        : <path d="M190 108l20 20M210 108l-20 20" stroke="#fff" strokeWidth="6" strokeLinecap="round" />}
      {natpis(82, 28, 'izvan stanice', 'middle')}{natpis(318, 28, 'u stanici', 'middle')}{natpis(82, 212, `${van}`, 'middle')}{natpis(318, 212, `${u}`, 'middle')}
    </svg>
    <div className={s.gumbi} role="group" aria-label="Tvar">{Object.entries(TVARI).map(([k, [i]]) => <button key={k} type="button" aria-pressed={t === k} onClick={() => { setT(k); setV(0) }}>{i}</button>)}</div>
    <div className={s.gumbi}><button type="button" aria-pressed={protein} onClick={() => { setProtein(!protein); setV(0) }}>Prijenosni protein u membrani</button></div>
    <div className={s.zoom} style={{ display: 'block' }}><label>Vrijeme<input type="range" min="0" max="3" value={v} onChange={e => setV(+e.target.value)} aria-label="Vrijeme" aria-valuetext={`${v}. trenutak od 3`} /></label></div>
    <p className={s.opis} aria-live="polite">{poruka}</p>
  </div>
}

// f: koncentracija vanjske otopine prema početnoj koncentraciji u stanici.
const OTOPINE = [
  { ime: 'jako hipotonična', f: .15, z: ['Stanica puca', 'Voda ulazi, a membrana se ne može mnogo rastegnuti. Sadržaj izlazi u okolinu.'], b: ['Najveći turgor', 'Voda ulazi dok je pritisak stijenke ne zaustavi. Stanica je čvrsta i ne puca.'], turgor: 100 },
  { ime: 'blago hipotonična', f: .6, z: ['Stanica bubri', 'Voda ulazi, pa se sadržaj razrjeđuje i volumen raste.'], b: ['Stanica je čvrsta', 'Protoplast pritišće stijenku. Volumen se jedva mijenja, a turgor je velik.'], turgor: 60 },
  { ime: 'izotonična', f: 1, z: ['Volumen je stalan', 'Voda prolazi u oba smjera jednako, pa neto prijenosa nema.'], b: ['Stanica je mlohava', 'Protoplast dodiruje stijenku, ali je ne pritišće. Turgora nema.'], turgor: 0 },
  { ime: 'blago hipertonična', f: 1.5, z: ['Stanica se smanjuje', 'Voda izlazi, a otopljene tvari ostaju u manjem volumenu.'], b: ['Počinje plazmoliza', 'Protoplast gubi vodu i odvaja se od stijenke.'], turgor: 0 },
  { ime: 'jako hipertonična', f: 2, z: ['Stanica je smežurana', 'Izašlo je mnogo vode, pa se membrana nabrala.'], b: ['Izražena plazmoliza', 'Između stijenke i protoplasta je vanjska otopina jer stijenka propušta otopljene tvari.'], turgor: 0 },
]
const GUSTOCA = 1287 // površina crteža na jednu česticu pri f = 1
const TOCKE = n(170, i => [(i * .7548777 % 1) * 400, (i * .5698403 % 1) * 260])
const obris = (r, val) => 'M' + n(72, i => { const k = i * Math.PI / 36, q = r + val * Math.cos(k * 12); return `${(200 + q * Math.cos(k)).toFixed(1)} ${(130 + q * Math.sin(k)).toFixed(1)}` }).join('L') + 'z'

function Otopine() {
  const [i, setI] = useState(2)
  const [biljna, setBiljna] = useState(false)
  const o = OTOPINE[i], [naslov, opis] = biljna ? o.b : o.z, puklo = !biljna && i === 0
  const r = puklo ? 88 : 64 / Math.sqrt(o.f), k = i > 2 ? 1 / Math.sqrt(o.f) : 1, w = 180 * k, h = 140 * k
  const rub = biljna ? w / 2 : r
  const uStanici = (x, y) => biljna ? Math.abs(x - 200) < w / 2 + 3 && Math.abs(y - 130) < h / 2 + 3 : Math.hypot(x - 200, y - 130) < r + (i === 4 ? 7 : 3)
  const debljina = i === 0 || i === 4 ? 9 : 5
  return <div>
    <svg viewBox="0 0 400 260" role="img" aria-label={`${biljna ? 'Biljna' : 'Životinjska'} stanica, ${o.ime} otopina: ${naslov.toLowerCase()}`}>
      <rect width="400" height="260" rx="14" fill="#0c3247" />
      {TOCKE.slice(0, Math.min(170, Math.round(104000 * o.f / GUSTOCA))).filter(([x, y]) => !uStanici(x, y) && x > 5 && x < 395 && y > 5 && y < 255).map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill={ZU} />)}
      {biljna ? <>
        <rect x="104" y="54" width="192" height="152" rx={i === 0 ? 26 : 16} fill="none" stroke="#a3e635" strokeWidth="9" />
        <rect x={200 - w / 2} y={130 - h / 2} width={w} height={h} rx={i > 2 ? 34 : 12} fill="#14532d" stroke={R} strokeWidth="4" />
        <rect x={200 - w * .3} y={130 - h * .28} width={w * .6} height={h * .56} rx="16" fill={P} fillOpacity=".4" stroke="#bae6fd" strokeWidth="2" />
        {[[-.39, -.2], [-.39, .2], [.39, -.2], [.39, .2]].map(([a, c]) => <ellipse key={a + '-' + c} cx={200 + a * w} cy={130 + c * h} rx="7" ry="11" fill={Z} />)}
        {n(20, j => <circle key={j} cx={200 + ((j % 5) - 2) * w * .16} cy={130 + (Math.floor(j / 5) - 1.5) * h * .235} r="3" fill={ZU} />)}
      </> : <>
        <path d={obris(r, i === 4 ? 4 : 0)} fill={TR} fillOpacity={puklo ? .3 : .85} stroke={R} strokeWidth="5" strokeDasharray={puklo ? '64 28' : undefined} />
        {i !== 2 && <circle cx="200" cy="130" r="64" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2" strokeDasharray="5 5" />}
        {n(10, j => { const q = r * (puklo ? 1.2 : .84) * Math.sqrt((j + .5) / 10), kut = j * 2.39996; return <circle key={j} cx={200 + q * Math.cos(kut)} cy={130 + q * Math.sin(kut)} r="3" fill={ZU} /> })}
      </>}
      {i < 2 && <>{strelica(200 - rub - 50, 130, 200 - rub + 14, 130, debljina)}{strelica(200 + rub + 50, 130, 200 + rub - 14, 130, debljina)}</>}
      {i > 2 && <>{strelica(200 - rub + 14, 130, 200 - rub - 50, 130, debljina)}{strelica(200 + rub - 14, 130, 200 + rub + 50, 130, debljina)}</>}
      {i === 2 && <>{strelica(200 - rub - 28, 120, 200 - rub + 20, 120, 4)}{strelica(200 - rub + 20, 140, 200 - rub - 28, 140, 4)}{strelica(200 + rub + 28, 120, 200 + rub - 20, 120, 4)}{strelica(200 + rub - 20, 140, 200 + rub + 28, 140, 4)}</>}
    </svg>
    <div className={s.gumbi} role="group" aria-label="Vrsta stanice">
      <button type="button" aria-pressed={!biljna} onClick={() => setBiljna(false)}>životinjska stanica</button>
      <button type="button" aria-pressed={biljna} onClick={() => setBiljna(true)}>biljna stanica</button>
    </div>
    <div className={s.zoom} style={{ display: 'block' }}>
      <label>Vanjska otopina: <b>{o.ime}</b><input type="range" min="0" max="4" value={i} onChange={e => setI(+e.target.value)} aria-label="Toničnost vanjske otopine" aria-valuetext={o.ime} /></label>
    </div>
    <p className={s.opis} aria-live="polite"><strong>{naslov}.</strong> {opis}</p>
    {biljna && <><p className={s.redni}>Turgor (usporedno): {o.turgor ? (o.turgor > 60 ? 'najveći' : 'velik') : 'nema ga'}</p><div className={s.stupac} aria-hidden="true"><i style={{ width: `${o.turgor}%` }} /></div></>}
  </div>
}

const KORACI = [
  ['Vežu se tri Na⁺', 'Crpka je otvorena prema citoplazmi i u tom obliku čvrsto veže ione Na⁺.'],
  ['ATP se razgrađuje', 'Fosfatna skupina veže se na crpku, a ADP odlazi. Time crpka dobiva energiju za promjenu oblika.'],
  ['Na⁺ izlaze', 'Crpka se otvorila prema van i više ne drži Na⁺ čvrsto. Tri iona odlaze iz stanice.'],
  ['Vežu se dva K⁺', 'U ovom obliku crpka čvrsto veže K⁺ iz izvanstanične tekućine.'],
  ['Fosfat se odvaja', 'Bez fosfatne skupine crpka se vraća u početni oblik, otvoren prema citoplazmi.'],
  ['K⁺ ulaze', 'Dva iona K⁺ odlaze u citoplazmu. Crpka je spremna za novi ciklus.'],
]
const ion = (x, y, na) => <g key={x + '-' + y}><circle cx={x} cy={y} r="15" fill={na ? ZU : '#c4b5fd'} /><text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={TAMNO}>{na ? 'Na⁺' : 'K⁺'}</text></g>
const plocica = (x, y, t, boja) => <g><rect x={x - 26} y={y - 14} width="52" height="28" rx="14" fill={boja} /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TAMNO}>{t}</text></g>
const fosfat = (x, y) => <g><circle cx={x} cy={y} r="12" fill={R} /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TAMNO}>P</text></g>

function Crpka() {
  const [k, setK] = useState(0)
  const f = k % 6, c = Math.floor(k / 6), prema = f === 2 || f === 3
  const na = 3 * (c + (f >= 2 ? 1 : 0)), ka = 2 * (c + (f === 5 ? 1 : 0)), atp = c + (f >= 1 ? 1 : 0)
  return <div>
    <svg viewBox="0 0 400 280" role="img" aria-label={`Natrij-kalijeva crpka, ${f + 1}. korak: ${KORACI[f][0]}. Otvorena je prema ${prema ? 'van' : 'citoplazmi'}.`}>
      <rect width="400" height="280" rx="14" fill={TAMNO} />
      {n(24, i => 8 + i * 16.7).filter(x => x < 112 || x > 288).map(x => lipid(x, 102, 178))}
      <g transform={prema ? 'translate(0 280) scale(1 -1)' : undefined}><path d="M124 86h152q8 0 8 10v88q0 10-8 10h-24L222 116H178L148 194h-24q-8 0-8-10V96q0-10 8-10z" fill="#0f766e" stroke={T} strokeWidth="3" strokeLinejoin="round" /></g>
      {ion(36, 56, 1)}{ion(82, 60, 1)}{ion(330, 236)}{ion(368, 224)}
      {f < 2 && <>{ion(200, 134, 1)}{ion(181, 166, 1)}{ion(219, 166, 1)}</>}
      {f === 2 && <>{ion(150, 48, 1)}{ion(200, 34, 1)}{ion(250, 48, 1)}</>}
      {f < 3 && <>{ion(326, 38)}{ion(366, 60)}</>}
      {f === 3 && <>{ion(181, 116)}{ion(219, 116)}</>}
      {f === 4 && <>{ion(181, 164)}{ion(219, 164)}</>}
      {f === 5 && <>{ion(178, 234)}{ion(222, 234)}</>}
      {f === 0 && plocica(76, 222, 'ATP', Z)}{f === 1 && plocica(76, 222, 'ADP', S)}
      {f > 0 && f < 4 && fosfat(132, 200)}{f === 4 && fosfat(122, 232)}
      {natpis(10, 24, 'izvan stanice')}{natpis(10, 268, 'citoplazma')}
    </svg>
    <div className={s.gumbi}>
      <button type="button" disabled={k === 0} onClick={() => setK(k - 1)}>Natrag</button>
      <button type="button" onClick={() => setK(k + 1)}>Sljedeći korak</button>
      <button type="button" disabled={k === 0} onClick={() => setK(0)}>Ispočetka</button>
    </div>
    <div aria-live="polite">
      <p className={s.opis}><strong>{f + 1}. {KORACI[f][0]}.</strong> {KORACI[f][1]}</p>
      <p>Dosad: van <b>{na}</b> Na⁺, unutra <b>{ka}</b> K⁺, potrošeno <b>{atp}</b> ATP</p>
    </div>
  </div>
}

const RAVNO = 'M0 80H400', UDUB = 'M0 80H138Q160 80 162 100Q166 136 200 136Q234 136 238 100Q240 80 262 80H400', DZEP = 'M0 80H158Q184 80 180 97C146 112 146 180 200 180C254 180 254 112 220 97Q216 80 242 80H400'
const SMJER = {
  endo: ['endocitoza', [
    ['Čestica je uz stanicu', 'Bakterija je prevelika za bilo koji prijenosni protein.'],
    ['Membrana se uvija', 'Citoskelet uz utrošak energije mijenja oblik membrane oko čestice.'],
    ['Džep se zatvara', 'Rubovi membrane približavaju se jedan drugomu.'],
    ['Mjehurić je u citoplazmi', 'Dio membrane otišao je u unutrašnjost. Lizosom će se spojiti s mjehurićem i enzimima razgraditi sadržaj.']]],
  egzo: ['egzocitoza', [
    ['Mjehurić je u citoplazmi', 'U njemu su molekule proteina za izvoz, primjerice hormona inzulina.'],
    ['Mjehurić prilazi membrani', 'Duž citoskeleta pokreću ga proteini koji troše ATP.'],
    ['Membrane se spajaju', 'Membrana mjehurića postaje dio stanične membrane.'],
    ['Sadržaj je izvan stanice', 'Molekule su izašle, a da nisu prolazile kroz dvosloj. Površina membrane se povećala.']]],
}
function Mjehurici() {
  const [m, setM] = useState('endo')
  const [i, setI] = useState(0)
  const endo = m === 'endo', put = endo ? [RAVNO, UDUB, DZEP, RAVNO][i] : [RAVNO, RAVNO, DZEP, RAVNO][i]
  const krug = endo ? [0, 0, 0, 164][i] : [184, 128, 0, 0][i], y = endo ? [44, 104, 142, 164][i] : [184, 128, 142, 40][i], sirina = !endo && i === 3 ? 3.2 : 1
  const [naslov, opis] = SMJER[m][1][i]
  return <div>
    <svg viewBox="0 0 400 240" role="img" aria-label={`${SMJER[m][0]}, ${i + 1}. korak: ${naslov}`}>
      <rect width="400" height="240" rx="14" fill={TAMNO} />
      <path d={put + 'V226Q400 240 386 240H14Q0 240 0 226z'} fill="#3b1022" />
      <path d={put} fill="none" stroke={P} strokeWidth="12" /><path d={put} fill="none" stroke={ZU} strokeWidth="5" />
      {krug > 0 && <><circle cx="200" cy={krug} r="38" fill={TAMNO} stroke={P} strokeWidth="12" /><circle cx="200" cy={krug} r="38" fill="none" stroke={ZU} strokeWidth="5" /></>}
      {endo ? <ellipse cx="200" cy={y} rx="22" ry="12" fill={Z} stroke="#dcfce7" strokeWidth="3" />
        : n(7, j => <circle key={j} cx={200 + (j ? 17 * Math.cos(j * Math.PI / 3) : 0) * sirina} cy={y + (j ? 17 * Math.sin(j * Math.PI / 3) : 0)} r="5" fill={T} />)}
      {endo && i === 3 && <><circle cx="306" cy="164" r="26" fill={TR} stroke={ZU} strokeWidth="5" />{[[298, 158], [314, 160], [305, 174]].map(([a, b]) => <circle key={a} cx={a} cy={b} r="4" fill="#fff" />)}{natpis(306, 214, 'lizosom', 'middle')}</>}
      {natpis(12, 26, 'izvan stanice')}{natpis(12, 226, 'citoplazma')}
    </svg>
    <div className={s.gumbi} role="group" aria-label="Proces">{Object.entries(SMJER).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={m === k} onClick={() => { setM(k); setI(0) }}>{ime}</button>)}</div>
    <div className={s.gumbi}>
      <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>Natrag</button>
      <button type="button" disabled={i === 3} onClick={() => setI(i + 1)}>Sljedeći korak</button>
    </div>
    <p className={s.opis} aria-live="polite"><strong>{i + 1}. {naslov}.</strong> {opis}</p>
  </div>
}

export default { membrana: Membrana, prolaz: Prolaz, otopine: Otopine, crpka: Crpka, mjehurici: Mjehurici }
