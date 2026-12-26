'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Boje: crvena krv bogata kisikom, plava krv siromašna kisikom, tirkizna zrak i isticanje, žuta ugljikov(IV) oksid.
// Krivulja zasićenosti izračunana je iz Hillove jednadžbe, a ne iz mjerenja.
const R = '#fb7185', TR = '#9f1239', P = '#60a5fa', TP = '#1e3a8a', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', TLO = '#04181b', SV = '#e2e8f0'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const hr = (x, d = 1) => x.toLocaleString('hr-HR', { minimumFractionDigits: d, maximumFractionDigits: d })
const natpis = (x, y, t, boja = SV, sidro = 'middle', vel = 16) => <text key={t + x + '-' + y} x={x} y={y} textAnchor={sidro} fontSize={vel} fill={boja}>{t}</text>
const Broj = ({ x, y, k, b }) => <><circle cx={x} cy={y} r="13" fill={b ? T : '#fff'} stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{k}</text></>
const Izbor = ({ stavke, b, setB, naziv }) => <div className={s.gumbi} role="group" aria-label={naziv}>{Object.entries(stavke).map(([k, ime]) =>
  <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{ime}</button>)}</div>

function Hod({ koraci, i, setI, krug }) {
  const zadnji = i === koraci.length - 1
  return <>
    <div className={s.gumbi}>
      <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>‹ prethodni korak</button>
      <button type="button" disabled={zadnji && !krug} onClick={() => setI(zadnji ? 0 : i + 1)}>{zadnji && krug ? 'ispočetka ›' : 'sljedeći korak ›'}</button>
    </div>
    <p className={s.opis} aria-live="polite"><strong>{i + 1}. od {koraci.length}: {koraci[i][0]}.</strong> {koraci[i][1]}</p>
  </>
}

/* ---------- Dišni sustav ---------- */
const DIJELOVI = {
  1: ['nosna šupljina', 'Sluznica zrak grije, vlaži i čisti prije nego što stigne do pluća.'],
  2: ['ždrijelo', 'Zajednički put zraka i hrane.'],
  3: ['grkljan', 'Sadržava glasnice. Pri gutanju ga zatvara grkljanski poklopac, pa hrana ne ulazi u dišni put.'],
  4: ['dušnik', 'Hrskavični prstenovi drže ga otvorenim, a trepetljike prema ždrijelu pomiču sluz s prašinom.'],
  5: ['dušnica', 'Lijeva i desna dušnica granaju se u pluća u sve uže ogranke, bronhiole.'],
  6: ['plućni mjehurići', 'Alveole tanke stijenke, obavijene kapilarama. Ovdje se izmjenjuju plinovi.'],
  7: ['ošit', 'Glavni dišni mišić. Kad se stegne, spušta se i povećava obujam prsne šupljine.'],
}
const MJESTA = { 1: [40, 40, 112, 50], 2: [236, 56, 156, 66], 3: [236, 96, 160, 102], 4: [236, 134, 158, 136], 5: [34, 160, 126, 174], 6: [326, 134, 326, 158], 7: [34, 316, 74, 306] }

function Sustav({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 340" role="img" aria-label="Shematski prikaz dišnoga sustava čovjeka sa sedam označenih dijelova i uvećanim plućnim mjehurićima">
      <rect width="400" height="340" rx="14" fill={TLO} />
      <path d="M138 104V88C112 90 100 82 102 68L88 62 100 44C102 18 136 6 164 14 198 24 200 66 178 104z" fill="#23323f" stroke={S} strokeWidth="2" />
      <path d="M97 57C104 44 126 38 152 46" fill="none" stroke={T} strokeWidth="12" strokeLinecap="round" />
      <path d="M152 46C158 58 154 72 152 92" fill="none" stroke="#5eead4" strokeWidth="10" strokeLinecap="round" />
      <rect x="141" y="90" width="22" height="24" rx="5" fill="#0f766e" stroke={T} strokeWidth="2.5" />
      <path d="M116 152C72 160 56 230 60 290 88 280 116 280 134 290 140 240 138 190 132 172z" fill={TR} fillOpacity=".55" stroke={R} strokeWidth="3" strokeLinejoin="round" />
      <path d="M188 152C232 160 248 230 244 290 216 280 192 280 172 290 164 272 176 256 168 238 164 210 166 190 172 172z" fill={TR} fillOpacity=".55" stroke={R} strokeWidth="3" strokeLinejoin="round" />
      <path d="M152 112V158M152 156 112 186M152 156 194 186" fill="none" stroke={T} strokeWidth="12" strokeLinecap="round" />
      {n(5, i => <path key={i} d={`M145 ${119 + i * 8}h14`} stroke={TLO} strokeWidth="2.5" />)}
      <path d="M112 186 84 214M112 186 108 232M84 214 74 246M84 214 92 254M108 232 98 262M108 232 120 262M194 186 222 214M194 186 198 232M222 214 230 246M222 214 214 254M198 232 208 262M198 232 186 262" fill="none" stroke={T} strokeWidth="4" strokeLinecap="round" />
      {[[74, 248], [92, 256], [98, 266], [120, 264], [230, 248], [214, 256], [208, 266], [186, 264]].map(([x, y]) => <g key={x} fill="#fecdd3"><circle cx={x - 4} cy={y} r="4" /><circle cx={x + 4} cy={y} r="4" /><circle cx={x} cy={y + 5} r="4" /></g>)}
      <path d="M50 312C84 286 118 296 152 300 188 296 220 286 254 312" fill="none" stroke={ZU} strokeWidth="8" strokeLinecap="round" />
      <circle cx="230" cy="250" r="12" fill="none" stroke="#fff" strokeWidth="2" /><path d="M238 240 284 176M240 258 286 262" stroke="#fff" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="326" cy="222" r="64" fill="#1d0b14" stroke="#fff" strokeWidth="2" />
      <path d="M326 162V196" stroke={T} strokeWidth="10" /><g fill="#fecdd3" fillOpacity=".9" stroke={R} strokeWidth="2">{[[304, 204], [348, 204], [292, 230], [360, 230], [310, 252], [342, 252], [326, 226]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="17" />)}</g>
      <path d="M274 212C296 214 298 240 318 240" fill="none" stroke={P} strokeWidth="5" /><path d="M318 240C338 240 344 214 378 214" fill="none" stroke="#ef4444" strokeWidth="5" />
      {Object.entries(MJESTA).map(([k, [x, y, a, c]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
        <path d={`M${x} ${y}L${a} ${c}`} stroke="#fff" strokeWidth="1.5" /><Broj x={x} y={y} k={k} b={b === k} /></g>)}
    </svg>
    {!bezNaziva && <><div className={s.gumbi}>{Object.entries(DIJELOVI).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{DIJELOVI[b][0]}.</strong> {DIJELOVI[b][1]}</> : 'Odaberi broj.'}</p></>}
  </div>
}

/* ---------- Mehanika udisaja i izdisaja ---------- */
const FAZE = [
  ['kraj izdisaja', 'Ošit je opušten i izbočen prema gore. Tlak u plućima jednak je vanjskomu, pa zrak miruje.', 0, 'jednak vanjskomu', 0],
  ['udisaj', 'Ošit se steže i spušta, a vanjski međurebreni mišići podižu rebra. Obujam raste, tlak u plućima pada ispod vanjskoga i zrak ulazi.', .5, 'niži od vanjskoga', 1],
  ['kraj udisaja', 'Obujam je najveći. Ušlo je toliko zraka da su se tlakovi izjednačili, pa strujanje prestaje.', 1, 'jednak vanjskomu', 0],
  ['izdisaj', 'Mišići se opuštaju, a elastična se pluća stežu. Obujam se smanjuje, tlak u plućima raste iznad vanjskoga i zrak izlazi.', .5, 'viši od vanjskoga', -1],
]
function Kos() {
  const [i, setI] = useState(0)
  const [ime, , v, tlak, smjer] = FAZE[i], w = 12 * v, vrh = 184 + 34 * v, dno = 232 + 6 * v
  const L = 40 - w, D = 200 + w
  return <div>
    <svg viewBox="0 0 400 280" role="img" aria-label={`Prsni koš, ${ime}: tlak u plućima ${tlak}`}>
      <rect width="400" height="280" rx="14" fill={TLO} />
      <path d={`M108 40V60C${L + 20} 62 ${L} 100 ${L} ${dno}M132 40V60C${D - 20} 62 ${D} 100 ${D} ${dno}`} fill="none" stroke={S} strokeWidth="5" strokeLinecap="round" />
      {n(4, k => <g key={k} stroke="#e2e8f0" strokeOpacity=".6" strokeWidth="5" strokeLinecap="round"><path d={`M${L + 13 - k * 3} ${106 + k * 28 - 6 * v}l-13 ${8 - 4 * v}M${D - 13 + k * 3} ${106 + k * 28 - 6 * v}l13 ${8 - 4 * v}`} /></g>)}
      <path d={`M112 92C${L + 36} 84 ${L + 16} 120 ${L + 14} ${dno - 20}Q${L + 40} ${vrh + 6} 112 ${vrh - 8}zM128 92C${D - 36} 84 ${D - 16} 120 ${D - 14} ${dno - 20}Q${D - 40} ${vrh + 6} 128 ${vrh - 8}z`} fill={TR} fillOpacity=".6" stroke={R} strokeWidth="3" strokeLinejoin="round" />
      <path d="M120 40V96M120 94 98 116M120 94 142 116" fill="none" stroke={T} strokeWidth="9" strokeLinecap="round" />
      <path d={`M${L} ${dno}C${L + 34} ${vrh - 6} ${D - 34} ${vrh - 6} ${D} ${dno}`} fill="none" stroke={ZU} strokeWidth={smjer === 1 ? 11 : 7} strokeLinecap="round" />
      {smjer !== 0 && <path d={smjer > 0 ? 'M120 4V34m-9-10 9 10 9-10' : 'M120 34V4m-9 10 9-10 9 10'} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
      {natpis(120, 266, 'ošit', ZU)}
      {natpis(232, 60, 'obujam pluća', S, 'start')}<rect x="232" y="70" width="150" height="16" rx="8" fill="#1e293b" /><rect x="232" y="70" width={90 + 60 * v} height="16" rx="8" fill={R} />
      {natpis(232, 126, 'tlak u plućima', S, 'start')}{natpis(232, 150, tlak, smjer ? ZU : SV, 'start', 18)}
      {natpis(232, 194, 'zrak', S, 'start')}{natpis(232, 218, smjer > 0 ? 'ulazi' : smjer < 0 ? 'izlazi' : 'ne struji', smjer ? T : SV, 'start', 18)}
    </svg>
    <Hod koraci={FAZE} i={i} setI={setI} krug />
  </div>
}

/* ---------- Izmjena plinova prema tlakovima ---------- */
// [pO₂, pCO₂] u kPa: zrak u mjehuriću, krv koja dolazi u pluća, krv koja dolazi u tkivo, stanice
const UVJETI = {
  mir: { zrak: [13.3, 5.3], venska: [5.3, 6], arterijska: [13.3, 5.3], stanice: [5.3, 6] },
  napor: { zrak: [13.3, 5.3], venska: [2.7, 7.3], arterijska: [13.3, 5.3], stanice: [2.7, 7.3] },
  planina: { zrak: [7, 4], venska: [4, 4.7], arterijska: [7, 4], stanice: [4, 4.7] },
}
const ZASTO = {
  mir: 'Svaki plin ide prema svojem nižem tlaku. Razlika za CO₂ mala je, ali dovoljna jer se CO₂ u vodi otapa mnogo bolje od O₂.',
  napor: 'Mišić troši više O₂ i stvara više CO₂. Razlike tlakova veće su i u tkivu i u plućima, pa oba plina prelaze brže.',
  planina: 'U mjehurićima je tlak O₂ nizak, pa je i razlika manja, a O₂ prelazi sporije. Tlak CO₂ snižen je jer se diše dublje i češće.',
}
const strijela = (x, dolje, deb, boja) => { const g = deb / 2 + 7
  return <path d={dolje ? `M${x - deb / 2} 98h${deb}v48h${7}L${x} 164 ${x - g} 146h7z` : `M${x - deb / 2} 164h${deb}V116h${7}L${x} 98 ${x - g} 116h7z`} fill={boja} /> }
function Tlakovi() {
  const [mj, setMj] = useState('pluca')
  const [uv, setUv] = useState('mir')
  const pl = mj === 'pluca', u = UVJETI[uv], [go, gc] = pl ? u.zrak : u.stanice, [ko, kc] = pl ? u.venska : u.arterijska
  const dO = Math.abs(go - ko), dC = Math.abs(gc - kc)
  return <div>
    <Izbor naziv="Mjesto izmjene" stavke={{ pluca: 'u plućima', tkivo: 'u tkivu' }} b={mj} setB={setMj} />
    <svg viewBox="0 0 400 262" role="img" aria-label={`${pl ? 'Plućni mjehurić i krv' : 'Krv i stanice tkiva'}: kisik prelazi ${pl ? 'u krv' : 'u stanice'} uz razliku tlakova ${hr(dO)} kPa, a ugljikov(IV) oksid ${pl ? 'u mjehurić' : 'u krv'} uz razliku ${hr(dC)} kPa`}>
      <rect width="400" height="262" rx="14" fill={TLO} />
      <path d="M10 10h380v60q0 18-18 18H28q-18 0-18-18z" fill={pl ? '#0f3f44' : '#3b1d2b'} stroke={pl ? T : R} strokeWidth="4" />
      {natpis(200, 34, pl ? 'zrak u plućnom mjehuriću' : 'stanice tkiva', SV, 'middle', 17)}
      {natpis(104, 66, `O₂ ${hr(go)} kPa`, R, 'middle', 18)}{natpis(296, 66, `CO₂ ${hr(gc)} kPa`, ZU, 'middle', 18)}
      <rect x="0" y="174" width="400" height="76" fill={pl ? TP : TR} fillOpacity=".75" /><path d="M0 174H400M0 250H400" stroke="#fecdd3" strokeWidth="4" />
      {natpis(200, 197, pl ? 'krv koja dolazi iz tijela' : 'krv koja dolazi iz pluća', SV, 'middle', 17)}
      {natpis(104, 230, `O₂ ${hr(ko)} kPa`, '#fecdd3', 'middle', 18)}{natpis(296, 230, `CO₂ ${hr(kc)} kPa`, ZU, 'middle', 18)}
      {strijela(82, pl, 3 + dO, R)}{strijela(274, !pl, 3 + 2.4 * dC, ZU)}
      {natpis(104, 126, 'razlika', S, 'start', 15)}{natpis(104, 145, `${hr(dO)} kPa`, SV, 'start')}{natpis(294, 126, 'razlika', S, 'start', 15)}{natpis(294, 145, `${hr(dC)} kPa`, SV, 'start')}
    </svg>
    <Izbor naziv="Uvjeti" stavke={{ mir: 'mirovanje', napor: 'napor', planina: 'visoka planina' }} b={uv} setB={setUv} />
    <p className={s.opis} aria-live="polite">{ZASTO[uv]}</p>
  </div>
}

/* ---------- Krivulja zasićenosti hemoglobina ---------- */
const zas = (p, p50) => 100 * p ** 2.7 / (p ** 2.7 + p50 ** 2.7)
const X = p => 52 + p * 24, Y = z => 216 - z * 1.86
const krivulja = p50 => 'M' + n(71, i => `${X(i / 5).toFixed(1)} ${Y(zas(i / 5, p50)).toFixed(1)}`).join('L')
function Krivulja() {
  const [p, setP] = useState(13.3)
  const [rad, setRad] = useState('mir')
  const p50 = rad === 'rad' ? 4.8 : 3.55, z = zas(p, p50), boja = rad === 'rad' ? ZU : R
  return <div>
    <svg viewBox="0 0 400 268" role="img" aria-label={`Krivulja zasićenosti hemoglobina kisikom. Pri ${hr(p)} kPa zasićeno je oko ${Math.round(z)} posto`}>
      <rect width="400" height="268" rx="14" fill={TLO} />
      {[0, 25, 50, 75, 100].map(k => <g key={k}><path d={`M52 ${Y(k)}H388`} stroke={S} strokeOpacity={k ? .25 : 1} strokeWidth="1.5" />{natpis(45, Y(k) + 5, k, S, 'end', 14)}</g>)}
      {[0, 2, 4, 6, 8, 10, 12, 14].map(k => natpis(X(k), 234, k, S, 'middle', 14))}
      {natpis(12, 20, 'zasićenost hemoglobina (%)', S, 'start', 14)}{natpis(388, 256, 'parcijalni tlak kisika (kPa)', S, 'end', 14)}
      {rad === 'rad' && <path d={krivulja(3.55)} fill="none" stroke={R} strokeOpacity=".45" strokeWidth="3" strokeDasharray="6 5" />}
      <path d={krivulja(p50)} fill="none" stroke={boja} strokeWidth="5" />
      <path d={`M${X(p)} ${Y(0)}V${Y(z)}H52`} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" /><circle cx={X(p)} cy={Y(z)} r="8" fill="#fff" stroke={TLO} strokeWidth="2" />
      {natpis(388, 20, `${hr(p)} kPa: oko ${Math.round(z)} %`, boja, 'end', 17)}
    </svg>
    <input type="range" min="0" max="14" step="0.1" value={p} onChange={e => setP(+e.target.value)} aria-label="Parcijalni tlak kisika" aria-valuetext={`${hr(p)} kPa, zasićenost oko ${Math.round(z)} posto`} style={{ width: '100%', height: 32, accentColor: 'var(--a)' }} />
    <div className={s.gumbi} role="group" aria-label="Mjesto u tijelu"><button type="button" onClick={() => setP(13.3)}>pluća 13,3</button><button type="button" onClick={() => setP(5.3)}>tkivo 5,3</button><button type="button" onClick={() => setP(2.7)}>radni mišić 2,7</button></div>
    <Izbor naziv="Uvjeti u krvi" stavke={{ mir: 'uobičajeni uvjeti', rad: 'više CO₂, niži pH, toplije' }} b={rad} setB={setRad} />
    <p className={s.opis} aria-live="polite">{rad === 'rad' ? 'Krivulja se pomaknula udesno: pri istom tlaku hemoglobin drži manje kisika, pa ga više ostavlja radnomu mišiću.' : p >= 9 ? 'Ovdje je krivulja položena: i kad tlak malo padne, hemoglobin je gotovo pun.' : 'Ovdje je krivulja strma: malo niži tlak znači da hemoglobin otpusti mnogo kisika.'}</p>
  </div>
}

/* ---------- Put eritrocita ---------- */
const PUT = [
  ['desna pretklijetka', 'Krv iz tijela siromašna je kisikom, ali nije bez njega: hemoglobin je u mirovanju još oko 75 % zasićen.', 152, 180],
  ['desna klijetka', 'Prošao je kroz trolisni zalistak. Stezanje klijetke potiskuje ga prema plućima.', 164, 250],
  ['plućna arterija', 'Počinje mali optjecaj. Žila je arterija jer vodi krv iz srca, iako je krv siromašna kisikom.', 130, 108],
  ['kapilare pluća', 'Otpušta CO₂, prima O₂ i postaje svijetlocrven. Hemoglobin je sada oko 97 % zasićen.', 200, 46],
  ['plućna vena', 'Vena je jer vodi krv u srce, a krv je bogata kisikom.', 300, 108],
  ['lijeva pretklijetka', 'Mali je optjecaj završen. Slijedi prolaz kroz dvolisni zalistak.', 252, 180],
  ['lijeva klijetka', 'Najdeblja stijenka srca stvara tlak dovoljan za cijelo tijelo.', 238, 250],
  ['aorta', 'Počinje veliki optjecaj. Aorta se grana u arterije koje vode u sve organe.', 352, 296],
  ['kapilare tijela', 'Otpušta O₂ stanicama, a krv prima CO₂. Eritrocit prolazi polako, gotovo jedan po jedan.', 200, 372],
  ['šuplja vena', 'Krv se pod niskim tlakom vraća u desnu pretklijetku. Krug je zatvoren.', 48, 280],
]
const ODSJECCI = { 2: ['M186 226V108H90V64', P], 4: ['M310 64V108H266V160', '#ef4444'], 7: ['M276 256H352V350', '#ef4444'], 9: ['M48 350V180H128', P] }
const BROJEVI = { 1: [48, 280], 2: [152, 180], 3: [152, 254], 4: [130, 108], 5: [300, 108], 6: [250, 180], 7: [246, 254], 8: [352, 296] }
function Put({ bezNaziva }) {
  const [i, setI] = useState(0)
  const [ime, , x, y] = PUT[i], mali = i >= 2 && i <= 4, bogata = i >= 3 && i <= 7
  return <div>
    <svg viewBox="0 0 400 416" role="img" aria-label={bezNaziva ? 'Shema srca s dvama optjecajima i osam brojeva. Srce je prikazano sprijeda, pa je desna strana srca lijevo na slici.' : `Shema maloga i velikoga optjecaja. Eritrocit je sada ovdje: ${ime}`}>
      <defs><linearGradient id="b14-pluca"><stop offset=".25" stopColor={P} /><stop offset=".75" stopColor="#ef4444" /></linearGradient></defs>
      <rect width="400" height="416" rx="14" fill={TLO} />
      {Object.entries(ODSJECCI).map(([k, [d, boja]]) => <g key={k} fill="none" strokeLinejoin="round">{!bezNaziva && +k === i && <path d={d} stroke="#fff" strokeWidth="25" />}<path d={d} stroke={boja} strokeWidth="17" /></g>)}
      <rect x="66" y="26" width="268" height="40" rx="20" fill="url(#b14-pluca)" stroke={!bezNaziva && i === 3 ? '#fff' : T} strokeWidth="4" />
      <rect x="24" y="350" width="352" height="44" rx="22" fill="url(#b14-pluca)" stroke={!bezNaziva && i === 8 ? '#fff' : ZU} strokeWidth="4" />
      {natpis(200, 18, 'pluća', T, 'middle', 15)}{natpis(200, 410, 'tijelo', ZU, 'middle', 15)}
      <g strokeLinejoin="round"><rect x="112" y="152" width="70" height="58" rx="12" fill={TP} stroke="#fda4af" strokeWidth="4" /><rect x="218" y="152" width="70" height="58" rx="12" fill="#991b1b" stroke="#fda4af" strokeWidth="4" />
        <path d="M112 222H198V286Q160 306 126 286 112 276 112 258z" fill={TP} stroke="#fda4af" strokeWidth="6" /><path d="M214 224H288V264Q284 296 214 296z" fill="#991b1b" stroke="#fda4af" strokeWidth="14" /></g>
      <path d="M177 226h18V206h-18z" fill={P} /><path d="M280 248h22v17h-22z" fill="#ef4444" />
      <path d="M132 206h22v20h-22z" fill={TP} /><path d="M240 206h22v26h-22z" fill="#991b1b" />
      <path d="M133 210l10 12 10-12M241 212l10 12 10-12M178 214l8-10 8 10M292 249l10 8-10 8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {bezNaziva ? Object.entries(BROJEVI).map(([k, [a, c]]) => <g key={k} data-oznaka={k}><Broj x={a} y={c} k={k} /></g>) : <>
        <circle cx={x} cy={y} r="15" fill={bogata ? '#ef4444' : P} stroke="#fff" strokeWidth="4" /><circle cx={x} cy={y} r="6" fill={bogata ? '#b91c1c' : '#2563eb'} />
        {natpis(200, 334, mali ? 'mali optjecaj' : i >= 7 ? 'veliki optjecaj' : 'srce', SV, 'middle', 16)}
        {natpis(18, 142, 'desno', S, 'start', 14)}{natpis(382, 142, 'lijevo', S, 'end', 14)}
      </>}
    </svg>
    {!bezNaziva && <Hod koraci={PUT} i={i} setI={setI} krug />}
  </div>
}

export default { sustav: Sustav, kos: Kos, tlakovi: Tlakovi, krivulja: Krivulja, put: Put }
