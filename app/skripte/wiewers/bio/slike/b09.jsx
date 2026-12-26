'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Boje: zelena kloroplast, plava voda i kisik, ružičasta ugljik, žuta energija, tirkizna odabir.
const Z = '#4ade80', R = '#fb7185', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', TLO = '#04181b', STR = '#0d3b2a'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const natpis = (x, y, t, boja = '#e2e8f0', sidro = 'middle', v = 15) => <text key={t + x + y} x={x} y={y} textAnchor={sidro} fontSize={v} fill={boja}>{t}</text>

// Strelica od (x1, y1) do (x2, y2) s vrhom izračunatim iz smjera.
function Strelica({ d: [x1, y1, x2, y2], boja = S, w = 3 }) {
  const a = Math.atan2(y2 - y1, x2 - x1), v = 7 + w, k = q => `${(x2 - v * Math.cos(a + q)).toFixed(1)} ${(y2 - v * Math.sin(a + q)).toFixed(1)}`
  return <path d={`M${x1} ${y1}L${x2} ${y2}M${k(.5)}L${x2} ${y2}L${k(-.5)}`} fill="none" stroke={boja} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
}
function Hod({ koraci, i, setI, children }) {
  return <div>
    {children}
    <div className={s.gumbi}>
      <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>‹ prethodni korak</button>
      <button type="button" disabled={i === koraci.length - 1} onClick={() => setI(i + 1)}>sljedeći korak ›</button>
    </div>
    <p className={s.opis} aria-live="polite"><strong>{i + 1}. od {koraci.length}: {koraci[i][0]}.</strong> {koraci[i][1]}</p>
  </div>
}
const Izbor = ({ stavke, b, setB }) => <div className={s.gumbi}>{Object.entries(stavke).map(([k, ime]) =>
  <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{ime}</button>)}</div>
const Klizac = ({ ime, prikaz, ...p }) => <label>{ime}: <b>{prikaz}</b><input type="range" aria-label={ime} aria-valuetext={prikaz} {...p} /></label>

/* ---------- Građa kloroplasta ---------- */
const DIJELOVI = {
  1: ['vanjska membrana', 'Zajedno s unutarnjom čini ovojnicu koja odvaja kloroplast od citosola.'],
  2: ['unutarnja membrana', 'Prijenosnim proteinima nadzire što ulazi u stromu i što iz nje izlazi.'],
  3: ['granum', 'Stupić naslaganih tilakoida. U njihovim su membranama klorofil i prijenosnici elektrona. Ovdje teku primarne reakcije.'],
  4: ['stroma', 'Tekućina s enzimima Calvinova ciklusa. Ovdje teku sekundarne reakcije.'],
  5: ['kružna DNA', 'Vlastita DNA kloroplasta. Uz ribosome omogućuje stvaranje dijela njegovih proteina.'],
  6: ['škrobno zrnce', 'Privremena zaliha šećera nastaloga danju. Noću se razgrađuje.'],
}
const MJESTA = { 1: [24, 26], 2: [376, 26], 3: [200, 122], 4: [200, 196], 5: [112, 182], 6: [296, 182] }

function Kloroplast({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 250" role="img" aria-label="Shematski presjek kloroplasta sa šest označenih dijelova">
      <rect width="400" height="250" rx="14" fill={TLO} />
      <ellipse cx="200" cy="130" rx="182" ry="106" fill="#14532d" stroke={Z} strokeWidth="4" />
      <ellipse cx="200" cy="130" rx="168" ry="92" fill={STR} stroke={Z} strokeWidth="4" />
      <path d="M110 106h180M110 138h180" stroke="#22c55e" strokeWidth="6" />
      {[100, 200, 300].map(x => n(6, j => <rect key={x + '-' + j} x={x - 30} y={86 + j * 12} width="60" height="10" rx="5" fill="#16a34a" stroke="#bbf7d0" strokeWidth="1.5" />))}
      <path d="M134 182c0 8-10 8-14 14s-14 2-20-2-14-6-10-14-2-12 8-14 12-6 20 0 16 6 16 16z" fill="none" stroke={P} strokeWidth="3.5" />
      <ellipse cx="296" cy="182" rx="26" ry="15" fill="#fef3c7" stroke={ZU} strokeWidth="2" />
      <path d="M24 26 78 51M376 26 314 61" stroke="#fff" strokeWidth="2.5" /><circle cx="78" cy="51" r="4" fill="#fff" /><circle cx="314" cy="61" r="4" fill="#fff" />
      {Object.entries(MJESTA).map(([k, [x, y]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
        <circle cx={x} cy={y} r="13" fill={b === k ? T : '#fff'} stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{k}</text></g>)}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>{Object.entries(DIJELOVI).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{DIJELOVI[b][0]}.</strong> {DIJELOVI[b][1]}</> : 'Odaberi broj.'}</p>
    </>}
  </div>
}

/* ---------- Praćenje tvari kroz kloroplast ---------- */
// Svaki korak: naslov, opis, položaj oznake, istaknuta strelica.
const PUT = {
  kisik: ['kisik', 'O', P, [
    ['Ulazak vode', 'Molekula vode stiže ksilemom i ulazi u kloroplast. Pratimo njezin atom kisika.', [60, 74], 'voda'],
    ['Fotoliza', 'U tilakoidu se voda razlaže na elektrone, ione H⁺ i kisik. Dva atoma kisika iz dviju molekula vode čine O₂.', [100, 148], null],
    ['Izlazak', 'O₂ difundira iz kloroplasta. Dio troše mitohondriji, a ostatak danju izlazi kroz puči.', [60, 222], 'kisik']]],
  vodik: ['vodik', 'H', '#e2e8f0', [
    ['Ulazak vode', 'Pratimo vodik iz molekule vode.', [60, 74], 'voda'],
    ['Fotoliza', 'Vodik se razdvaja na elektron i ion H⁺. Elektron putuje prijenosnicima u membrani tilakoida.', [100, 148], null],
    ['Prijenos', 'Elektroni i H⁺ vežu se na NADP⁺. Nastaje NADPH, koji ih predaje u stromi.', [208, 132], 'naprijed'],
    ['Ugradnja', 'U Calvinovu ciklusu dio vodika završava u šećeru, a dio u novonastaloj vodi.', [300, 222], 'secer']]],
  ugljik: ['ugljik', 'C', R, [
    ['Ulazak plina', 'CO₂ ulazi kroz puči i difundira do strome.', [300, 74], 'co2'],
    ['Vezanje', 'Enzim rubisco veže CO₂ na spoj s pet ugljikovih atoma. Ugljik je sada u organskom spoju.', [337, 122], null],
    ['Redukcija', 'Uz ATP i NADPH nastaje šećer s tri ugljikova atoma.', [337, 174], null],
    ['Izlazak iz ciklusa', 'Dio šećera izlazi iz ciklusa i služi za sintezu saharoze, škroba, celuloze i drugih tvari.', [300, 222], 'secer']]],
  energija: ['energija', 'E', ZU, [
    ['Svjetlost', 'Energija dolazi kao svjetlost. Nije tvar, pa je na crtežu označena slovom E.', [136, 74], 'svjetlost'],
    ['Pobuđeni elektroni', 'Klorofil apsorbira svjetlost, a energiju preuzimaju elektroni.', [100, 148], null],
    ['ATP i NADPH', 'Energija je kratkotrajno pohranjena u ATP-u i NADPH-u i prelazi u stromu.', [208, 132], 'naprijed'],
    ['Šećer', 'Dio energije ostaje u kemijskim vezama šećera, a dio se pri pretvorbama oslobodi kao toplina.', [300, 222], 'secer']]],
}
const STRELICE = { voda: [60, 40, 60, 112], svjetlost: [146, 40, 124, 112], kisik: [60, 186, 60, 262], co2: [300, 40, 300, 102], secer: [300, 194, 300, 262], naprijed: [158, 132, 254, 132], natrag: [254, 168, 158, 168] }

function Put() {
  const [t, setT] = useState('kisik')
  const [i, setI] = useState(0)
  const [ime, znak, boja, koraci] = PUT[t], [naslov, , [x, y], aktivna] = koraci[i]
  return <div>
    <Izbor stavke={Object.fromEntries(Object.entries(PUT).map(([k, v]) => [k, v[0]]))} b={t} setB={k => { setT(k); setI(0) }} />
    <Hod koraci={koraci} i={i} setI={setI}>
      <svg viewBox="0 0 400 296" role="img" aria-label={`Kloroplast, prati se ${ime}. Korak: ${naslov.toLowerCase()}`}>
        <rect width="400" height="296" rx="14" fill={TLO} />
        <rect x="12" y="54" width="376" height="190" rx="56" fill={STR} stroke={Z} strokeWidth="4" />
        {n(4, j => <rect key={j} x="44" y={118 + j * 15} width="112" height="13" rx="6" fill="#16a34a" stroke="#bbf7d0" strokeWidth="1.5" />)}
        <circle cx="300" cy="148" r="43" fill="#0b2a22" stroke={Z} strokeWidth="3" strokeDasharray="10 6" />
        {natpis(300, 145, 'Calvinov', undefined, 'middle', 14)}{natpis(300, 163, 'ciklus', undefined, 'middle', 14)}
        {Object.entries(STRELICE).map(([k, d]) => <Strelica key={k} d={d} boja={k === aktivna ? boja : S} w={k === aktivna ? 6 : 3} />)}
        {natpis(60, 30, 'H₂O', P)}{natpis(150, 30, 'svjetlost', ZU)}{natpis(300, 30, 'CO₂', R)}{natpis(60, 284, 'O₂', P)}{natpis(300, 284, 'šećer', ZU)}
        {natpis(206, 114, 'ATP, NADPH', ZU, 'middle', 14)}{natpis(206, 192, 'ADP, NADP⁺', S, 'middle', 14)}{natpis(118, 200, 'tilakoidi', '#bbf7d0')}{natpis(200, 230, 'stroma', '#bbf7d0')}{natpis(180, 266, 'kloroplast', Z)}
        <circle cx={x} cy={y} r="13" fill={boja} stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{znak}</text>
      </svg>
    </Hod>
  </div>
}

/* ---------- Calvinov ciklus kao račun ugljikovih atoma ---------- */
const CALVIN = [
  ['Vezanje', 'Rubisco spaja 3 CO₂ s 3 molekule RuBP-a. Nastaje 6 molekula s po tri ugljikova atoma. Zbroj: 3 + 15 = 18.'],
  ['Redukcija', 'Šest molekula prima energiju iz 6 ATP-a i vodik iz 6 NADPH-a. Nastaje 6 molekula šećera G3P. Broj ugljikovih atoma se ne mijenja.'],
  ['Izlazak', 'Jedna molekula G3P izlazi iz ciklusa. To je čisti dobitak: tri ugljikova atoma, koliko ih je i ušlo.'],
  ['Obnova', 'Preostalih 5 molekula G3P uz 3 ATP-a pregrađuje se u 3 RuBP-a. Zbroj: 5 · 3 = 3 · 5 = 15. Ciklus može početi iznova.'],
]
const lanac = (x, y, k, boja) => <g key={x + '-' + y}><path d={`M${x} ${y}h${(k - 1) * 15}`} stroke={boja} strokeWidth="3" />{n(k, i => <circle key={i} cx={x + i * 15} cy={y} r="6.5" fill={boja} />)}</g>
function Calvin() {
  const [i, setI] = useState(0)
  const stupac = (x, m, k, boja, od = 0) => n(m, j => lanac(x, 62 + (j + od) * 25, k, boja))
  return <Hod koraci={CALVIN} i={i} setI={setI}>
    <svg viewBox="0 0 400 236" role="img" aria-label={`Calvinov ciklus, ${CALVIN[i][0].toLowerCase()}: svaka točka je jedan ugljikov atom`}>
      <rect width="400" height="236" rx="14" fill={TLO} /><Strelica d={[176, 124, 232, 124]} boja="#fff" w={4} />
      {i === 0 && <>{natpis(38, 32, '3 CO₂', R)}{natpis(118, 32, '3 RuBP', P)}{stupac(38, 3, 1, R, 1)}{stupac(88, 3, 5, P, 1)}{natpis(62, 128, '+', '#fff', 'middle', 20)}{natpis(310, 32, '6 molekula s 3 C', P)}{stupac(295, 6, 3, P)}</>}
      {i === 1 && <>{natpis(90, 32, '6 molekula s 3 C', P)}{stupac(75, 6, 3, P)}{natpis(204, 90, '6 ATP', ZU)}{natpis(204, 110, '6 NADPH', ZU)}{natpis(310, 32, '6 G3P', Z)}{stupac(295, 6, 3, Z)}</>}
      {i === 2 && <>{natpis(90, 32, '6 G3P', Z)}{stupac(75, 6, 3, Z)}{natpis(310, 32, 'izlazi: 1 G3P', ZU)}{stupac(295, 1, 3, ZU)}{natpis(310, 100, 'ostaje: 5 G3P', Z)}{n(5, j => lanac(295, 120 + j * 19, 3, Z))}</>}
      {i === 3 && <>{natpis(90, 32, '5 G3P', Z)}{stupac(75, 5, 3, Z)}{natpis(204, 110, '3 ATP', ZU)}{natpis(310, 32, '3 RuBP', P)}{stupac(280, 3, 5, P, 1)}</>}
      {natpis(90, 222, ['18 C', '18 C', '18 C', '15 C'][i])}{natpis(310, 222, ['18 C', '18 C', '3 C + 15 C', '15 C'][i])}
    </svg>
  </Hod>
}

/* ---------- Ograničavajući čimbenik ---------- */
const fTemp = t => t <= 30 ? 100 * 2 ** ((t - 30) / 10) : 100 * (45 - t) / 15
const granice = (sv, c, t, suho) => [['svjetlost', 12 * sv], ['ugljikov(IV) oksid', 11 * c / (suho ? 4 : 1)], ['temperatura', fTemp(t)]]
const brzina = (...a) => Math.min(...granice(...a).map(g => g[1]))
function Cimbenici() {
  const [sv, setSv] = useState(2)
  const [c, setC] = useState(4)
  const [t, setT] = useState(25)
  const [suho, setSuho] = useState(false)
  const v = brzina(sv, c, t, suho), [prvi] = granice(sv, c, t, suho).find(g => g[1] === v)
  const X = q => 50 + q * 33, Y = q => 214 - q * 1.8
  const crta = (...u) => 'M' + n(101, i => `${X(i / 10).toFixed(1)} ${Y(brzina(i / 10, ...u)).toFixed(1)}`).join('L')
  const savjet = prvi === 'svjetlost' ? 'Pojačaj svjetlost i brzina će rasti.' : prvi === 'temperatura'
    ? (t > 30 ? 'Previsoka je: enzimi gube djelotvornost. Snizi je.' : 'Enzimi rade sporo. Povisi je i brzina će rasti.')
    : suho ? 'Puči su zatvorene, pa u list ulazi malo CO₂. Nedostatak vode djeluje posredno.' : 'Pojačana svjetlost ne pomaže dok ne povećaš količinu CO₂.'
  return <div>
    <svg viewBox="0 0 400 256" role="img" aria-label={`Graf brzine fotosinteze u ovisnosti o svjetlosti. Brzina je ${Math.round(v)} od 100, a ograničava je ${prvi}.`}>
      <rect width="400" height="256" rx="14" fill={TLO} />
      {n(4, i => <path key={i} d={`M50 ${Y(25 + i * 25)}h330`} stroke="#fff" strokeOpacity=".08" strokeWidth="1.5" />)}
      <path d="M50 24v190h334" fill="none" stroke={S} strokeWidth="2.5" />
      {natpis(58, 22, 'brzina fotosinteze', S, 'start')}{natpis(384, 242, 'jakost svjetlosti', S, 'end')}{natpis(50, 234, '0', S)}{natpis(42, 39, '100', S, 'end', 14)}
      <path d={crta(4, 25, false)} fill="none" stroke={S} strokeWidth="2.5" strokeDasharray="6 6" />
      <path d={crta(c, t, suho)} fill="none" stroke={Z} strokeWidth="4.5" strokeLinejoin="round" />
      <path d={`M${X(sv)} 214V${Y(v)}`} stroke={T} strokeWidth="2" strokeDasharray="4 4" /><circle cx={X(sv)} cy={Y(v)} r="8" fill={T} stroke={TLO} strokeWidth="3" />
    </svg>
    <div className={s.kocka} style={{ display: 'block' }}>
      <Klizac ime="Svjetlost" prikaz={`${sv} od 10`} min="0" max="10" value={sv} onChange={e => setSv(+e.target.value)} />
      <Klizac ime="Udio CO₂ u zraku" prikaz={`${(c / 100).toLocaleString('hr-HR', { minimumFractionDigits: 2 })} %`} min="1" max="9" value={c} onChange={e => setC(+e.target.value)} />
      <Klizac ime="Temperatura" prikaz={`${t} °C`} min="5" max="40" step="5" value={t} onChange={e => setT(+e.target.value)} />
    </div>
    <div className={s.gumbi}><button type="button" aria-pressed={suho} onClick={() => setSuho(!suho)}>suša: puči zatvorene</button></div>
    <p className={s.opis} aria-live="polite">Brzina: <strong>{Math.round(v)}</strong> od 100. Ograničava: <strong>{prvi}</strong>. {savjet}</p>
  </div>
}

/* ---------- Točka kompenzacije ---------- */
const LISTOVI = { sunce: { d: 2, m: 8 }, sjena: { d: 1, m: 4 } }
function Kompenzacija() {
  const [l, setL] = useState('sunce')
  const [sv, setSv] = useState(0)
  const { d, m } = LISTOVI[l], bruto = Math.min(sv, m), neto = bruto - d
  const X = q => 46 + q * 33, Y = q => 182 - q * 23, predznak = q => q > 0 ? `+${q}` : q < 0 ? `−${-q}` : '0'
  const crta = k => { const a = LISTOVI[k]; return `M${X(0)} ${Y(-a.d)}L${X(a.m)} ${Y(a.m - a.d)}L${X(10)} ${Y(a.m - a.d)}` }
  const drugi = l === 'sunce' ? 'sjena' : 'sunce'
  return <div>
    <Izbor stavke={{ sunce: 'list sa sunca', sjena: 'list iz sjene' }} b={l} setB={setL} />
    <svg viewBox="0 0 400 256" role="img" aria-label={`Neto izmjena CO₂ pri jakosti svjetlosti ${sv} iznosi ${predznak(neto)}. Točka kompenzacije je pri ${d}.`}>
      <rect width="400" height="256" rx="14" fill={TLO} /><rect x="46" y="182" width="334" height="56" fill={R} fillOpacity=".12" /><rect x="46" y="34" width="334" height="148" fill={Z} fillOpacity=".07" />
      <path d="M46 24v214M46 182h338" stroke={S} strokeWidth="2.5" />{natpis(32, 187, '0', S)}{natpis(54, 24, 'neto izmjena CO₂', S, 'start')}
      {natpis(376, 202, 'jakost svjetlosti', S, 'end')}{natpis(376, 228, 'list otpušta CO₂', R, 'end')}{natpis(66, 56, 'list prima CO₂', Z, 'start')}
      <path d={crta(drugi)} fill="none" stroke={S} strokeWidth="2.5" strokeDasharray="6 6" /><path d={crta(l)} fill="none" stroke={Z} strokeWidth="4.5" strokeLinejoin="round" />
      <circle cx={X(d)} cy={Y(0)} r="6" fill="none" stroke={ZU} strokeWidth="4" />
      <circle cx={X(sv)} cy={Y(neto)} r="8" fill={T} stroke={TLO} strokeWidth="3" />
    </svg>
    <div className={s.kocka} style={{ display: 'block' }}><Klizac ime="Jakost svjetlosti" prikaz={`${sv} od 10`} min="0" max="10" value={sv} onChange={e => setSv(+e.target.value)} /></div>
    <p className={s.opis} aria-live="polite">Fotosinteza veže {bruto}, disanje otpušta {d}, neto <strong>{predznak(neto)}</strong>. {neto < 0 ? 'List troši više šećera nego što ga stvara.' : neto === 0 ? 'Ovo je točka kompenzacije: vezano i otpušteno je jednako.' : sv >= m ? 'Svjetlosno zasićenje: jača svjetlost više ne ubrzava fotosintezu.' : 'List ima višak šećera za rast i pohranu.'}</p>
  </div>
}

export default { kloroplast: Kloroplast, put: Put, calvin: Calvin, cimbenici: Cimbenici, kompenzacija: Kompenzacija }
