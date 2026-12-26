'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Vrijednosti na grafovima su zamišljene i pokazuju samo oblik promjene.
const R = '#fb7185', TR = '#9f1239', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', B = '#e8ecf5', TLO = '#04181b'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const linija = tocke => 'M' + tocke.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')

function Gumbi({ stavke, b, setB }) {
  return <div className={s.gumbi}>{Object.entries(stavke).map(([k, ime]) =>
    <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{ime}</button>)}</div>
}

// ── Petlja povratne sprege ──
const KUTIJE = [['Podražaj', 138, 8], ['Receptor', 272, 92], ['Središte', 226, 196], ['Efektor', 50, 196], ['Odgovor', 4, 92]]
const STRELICE = ['M262 28Q318 34 328 84', 'M334 136Q330 166 306 188', 'M222 217H182', 'M100 192Q74 168 68 140', 'M70 88Q80 38 130 28']
const PRIMJERI = {
  vruce: { ime: 'Vrućina', smjer: 1, max: 4, koraci: [
    'Tijelo se zagrijava. Temperatura krvi raste iznad zadane vrijednosti.',
    'Termoreceptori u koži i hipotalamusu bilježe porast.',
    'Hipotalamus uspoređuje temperaturu sa zadanom i šalje signale.',
    'Žile kože šire se, a znojnice izlučuju znoj.',
    'Tijelo odaje više topline i temperatura pada. Odgovor je smanjio podražaj, pa slabe i signali.'] },
  hladno: { ime: 'Hladnoća', smjer: -1, max: 4, koraci: [
    'Tijelo gubi toplinu. Temperatura krvi počinje padati.',
    'Termoreceptori u koži i hipotalamusu bilježe pad.',
    'Hipotalamus uspoređuje temperaturu sa zadanom i šalje signale.',
    'Žile kože sužavaju se, a skeletni mišići drhte.',
    'Tijelo čuva i oslobađa više topline, pa temperatura raste. Odgovor je smanjio podražaj.'] },
  porodaj: { ime: 'Porođaj', smjer: 1, max: 10, koraci: [
    'Djetetova glava pritišće vrat maternice i rasteže ga.',
    'Receptori u stijenci vrata maternice bilježe rastezanje.',
    'Mozak prima signal i potiče otpuštanje hormona oksitocina u krv.',
    'Mišići maternice stežu se jače.',
    'Stezanje jače potiskuje dijete, pa je rastezanje još veće. Odgovor je pojačao podražaj.'] },
}
function Petlja() {
  const [b, setB] = useState('vruce')
  const [k, setK] = useState(0)
  const { smjer, max, koraci } = PRIMJERI[b], poz = max > 4, kraj = k === max, cvor = k % 5
  const vr = i => poz ? (i === 10 ? 0 : 4 * 1.32 ** i) : [30, 42, 44, 30, 4][i] * smjer
  const x = i => 142 + i * (118 / max), y0 = poz ? 164 : 122
  return <div>
    <Gumbi stavke={{ vruce: 'Vrućina', hladno: 'Hladnoća', porodaj: 'Porođaj' }} b={b} setB={v => { setB(v); setK(0) }} />
    <svg viewBox="0 0 400 246" role="img" aria-label={`Petlja ${poz ? 'pozitivne' : 'negativne'} povratne sprege, korak: ${KUTIJE[cvor][0]}`}>
      <defs>{[['a', S], ['b', T]].map(([id, boja]) => <marker key={id} id={`b12-${id}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill={boja} /></marker>)}</defs>
      <rect width="400" height="246" rx="14" fill={TLO} />
      {STRELICE.map((d, i) => { const on = k > 0 && (k - 1) % 5 === i; return <path key={d} d={d} fill="none" stroke={on ? T : S} strokeWidth={on ? 5 : 3} markerEnd={`url(#b12-${on ? 'b' : 'a'})`} /> })}
      {KUTIJE.map(([ime, kx, ky], i) => <g key={ime}><rect x={kx} y={ky} width="124" height="42" rx="11" fill={i === cvor ? T : '#123038'} stroke={T} strokeWidth="2" />
        <text x={kx + 62} y={ky + 27} textAnchor="middle" fontSize="17" fontWeight="700" fill={i === cvor ? TLO : B}>{ime}</text></g>)}
      <path d={`M142 ${y0}h118`} stroke={S} strokeWidth="2" strokeDasharray="5 4" />
      <path d={linija(n(k + 1, i => [x(i), y0 - vr(i)]))} fill="none" stroke={ZU} strokeWidth="4" strokeLinejoin="round" /><circle cx={x(k)} cy={y0 - vr(k)} r="6" fill={ZU} />
      <circle cx="62" cy="48" r="17" fill={poz ? R : P} /><path d={poz ? 'M53 48h18M62 39v18' : 'M53 48h18'} stroke={TLO} strokeWidth="4" />
    </svg>
    <p className={s.opis} aria-live="polite"><strong>{KUTIJE[cvor][0]}.</strong> {poz && kraj ? 'Dijete je rođeno. Rastezanja više nema, pa petlja prestaje. Pozitivnu spregu zaustavlja događaj, a ne sam odgovor.' : koraci[cvor]}</p>
    <div className={s.gumbi}>
      <button type="button" disabled={k === 0} onClick={() => setK(k - 1)}>Natrag</button>
      <button type="button" disabled={kraj} onClick={() => setK(k + 1)}>Sljedeći korak</button>
      <button type="button" disabled={k === 0} onClick={() => setK(0)}>Ispočetka</button>
    </div>
  </div>
}

// ── Koža pri vrućini i hladnoći ──
const DIJELOVI = {
  1: ['dlaka', 'Dlake zadržavaju sloj zraka koji slabo provodi toplinu. U gustom krznu taj je sloj važan, a u čovjeka je učinak malen.'],
  2: ['znojnica', 'Izlučuje znoj na površinu kože. Tijelo se hladi kad znoj ispari.'],
  3: ['krvne žile kože', 'Kad se prošire, kožom teče više tople krvi i tijelo odaje više topline. Kad se suze, toplina ostaje dublje u tijelu.'],
  4: ['potkožno masno tkivo', 'Slabo provodi toplinu i pohranjuje energiju.'],
  5: ['mišić podizač dlake', 'Glatki mišić koji na hladnoći uspravi dlaku. Vidiš ga kao naježenu kožu.'],
}
const MJESTA = { 1: [66, 34], 2: [300, 188], 3: [206, 208], 4: [40, 258], 5: [146, 142] }
function Koza({ bezNaziva }) {
  const [b, setB] = useState(null)
  const [st, setSt] = useState('toplo')
  const top = st === 'toplo', w = top ? 15 : 5
  const dlaka = (x, y) => <path key={x} d={top ? `M${x} ${y}Q${x - 8} 90 ${x - 44} 52` : `M${x} ${y}Q${x - 2} 80 ${x - 4} 22`} stroke="#d6a36a" strokeWidth="6" fill="none" strokeLinecap="round" />
  return <div>
    {!bezNaziva && <Gumbi stavke={{ toplo: 'Vruće je', hladno: 'Hladno je' }} b={st} setB={setSt} />}
    <svg viewBox="0 0 400 284" role="img" aria-label={bezNaziva ? 'Shematski presjek kože s pet brojeva' : `Shematski presjek kože kad je ${top ? 'vruće' : 'hladno'}`}>
      <rect width="400" height="284" rx="14" fill={TLO} />
      <path d="M0 100H400V232H0z" fill="#7a3b46" /><path d="M0 92H400V114H0z" fill="#f2b8a0" />
      <path d="M0 230H400V270q0 14-14 14H14Q0 284 0 270z" fill="#a16207" />{n(13, i => <circle key={i} cx={16 + i * 31} cy={248 + (i % 2) * 14} r="15" fill="#fde68a" stroke="#ca8a04" strokeWidth="2" />)}
      {dlaka(110, 180)}{dlaka(236, 176)}
      <path d={top ? 'M112 168 168 116' : 'M112 158 150 116'} stroke={R} strokeWidth={top ? 7 : 11} strokeLinecap="round" />
      <path d="M0 214H400M258 214V148q0-16 16-16t16 16v66M20 214v-58q0-14 14-14t14 14v58M352 214v-66q0-16 14-16t14 16v66" fill="none" stroke="#ef4444" strokeWidth={w} />
      <path d="M322 92v66" stroke="#bae6fd" strokeWidth="5" /><path d="M322 156c-18 0-18 16 0 16s18 14 0 14-16 12 4 12" stroke="#bae6fd" strokeWidth="7" fill="none" strokeLinecap="round" />
      {top && <g fill={P}>{[[322, 84, 1], [306, 88, .8], [340, 88, .8]].map(([x, y, k]) => <path key={x} transform={`translate(${x} ${y}) scale(${k})`} d="M0-14q9 11 9 15a9 9 0 0 1-18 0q0-4 9-15z" />)}</g>}
      {!bezNaziva && n(top ? 4 : 1, i => { const x = top ? 176 + i * 50 : 366; return <path key={x} d={`M${x} 70q8-9 0-18t0-18`} stroke={ZU} strokeWidth="5" fill="none" strokeLinecap="round" /> })}
      {!bezNaziva && <text x="388" y="22" textAnchor="end" fontSize="15" fontWeight="700" fill={ZU}>{top ? 'odaje mnogo topline' : 'odaje malo topline'}</text>}
      {Object.entries(MJESTA).map(([k, [x, y]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
        {k === '2' && <path d="M300 188h18" stroke="#fff" strokeWidth="3" />}
        <circle cx={k === '1' && !top ? 106 : x} cy={y} r="13" fill={b === k ? T : '#fff'} stroke={TLO} strokeWidth="3" /><text x={k === '1' && !top ? 106 : x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{k}</text></g>)}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>{Object.entries(DIJELOVI).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{DIJELOVI[b][0]}.</strong> {DIJELOVI[b][1]}</> : top ? 'Žile su proširene, znoj isparava, a dlake su polegnute. Odaberi broj.' : 'Žile su sužene, znoja gotovo nema, a dlake su uspravljene. Odaberi broj.'}</p>
    </>}
  </div>
}

// ── Krivulja metabolizma endoterma i ektoterma ──
const endo = t => t < 28 ? 1 + (28 - t) * .06 : t > 34 ? 1 + (t - 34) * .09 : 1
const ekto = t => t <= 37 ? .5 * 2.5 ** ((t - 37) / 10) : .5 - (t - 37) ** 2 * .045
const br = (x, d = 1) => x.toLocaleString('hr-HR', { minimumFractionDigits: d, maximumFractionDigits: d })
function Krivulja() {
  const [t, setT] = useState(15)
  const [v, setV] = useState('met')
  const met = v === 'met', X = q => 52 + q * 8.3, Y = q => 218 - q * (met ? 65 : 4.3)
  const fe = met ? endo : () => 38, fk = met ? ekto : q => q
  return <div>
    <Gumbi stavke={{ met: 'Metabolizam', temp: 'Tjelesna temperatura' }} b={v} setB={setV} />
    <svg viewBox="0 0 400 270" role="img" aria-label={met ? 'Graf metabolizma endotermne i ektotermne životinje pri temperaturi okoliša od 0 do 40 °C' : 'Graf tjelesne temperature endotermne i ektotermne životinje pri temperaturi okoliša od 0 do 40 °C'}>
      <rect width="400" height="270" rx="14" fill={TLO} />
      {(met ? [0, 1, 2] : [0, 10, 20, 30, 40]).map(q => <g key={q}><path d={`M52 ${Y(q)}H384`} stroke={S} strokeOpacity={q ? .3 : 1} strokeWidth="2" /><text x="44" y={Y(q) + 5} textAnchor="end" fontSize="14" fill={B}>{q}</text></g>)}
      {[0, 10, 20, 30, 40].map(q => <text key={q} x={X(q)} y="237" textAnchor="middle" fontSize="14" fill={B}>{q}</text>)}
      <text x="218" y="259" textAnchor="middle" fontSize="15" fill={B}>temperatura okoliša / °C</text>
      <text x="14" y="22" fontSize="15" fill={B}>{met ? 'metabolizam (relativno)' : 'tjelesna temperatura / °C'}</text>
      <path d={`M${X(t)} 34V218`} stroke="#fff" strokeWidth="2" strokeDasharray="5 5" />
      <path d={linija(n(81, i => [X(i / 2), Y(fe(i / 2))]))} fill="none" stroke={R} strokeWidth="5" />
      <path d={linija(n(81, i => [X(i / 2), Y(fk(i / 2))]))} fill="none" stroke={P} strokeWidth="5" />
      <text x={met ? 178 : 62} y={met ? 98 : 74} fontSize="15" fontWeight="700" stroke={TLO} strokeWidth="5" paintOrder="stroke" fill={R}>endoterm (miš)</text>
      <text x={met ? 70 : 214} y={met ? 194 : 176} fontSize="15" fontWeight="700" stroke={TLO} strokeWidth="5" paintOrder="stroke" fill={P}>ektoterm (gušterica)</text>
      <circle cx={X(t)} cy={Y(fe(t))} r="7" fill={R} stroke="#fff" strokeWidth="2" /><circle cx={X(t)} cy={Y(fk(t))} r="7" fill={P} stroke="#fff" strokeWidth="2" />
    </svg>
    <input type="range" min="0" max="40" value={t} onChange={e => setT(+e.target.value)} aria-label="Temperatura okoliša" aria-valuetext={`${t} °C`} style={{ width: '100%', height: 32, accentColor: T }} />
    <p className={s.opis} aria-live="polite"><strong>Okoliš {t} °C.</strong> {met ? `Miš: ${br(endo(t))}, gušterica: ${br(ekto(t), 2)}. ` : `Miš: 38 °C, gušterica: ${t} °C. `}
      {t < 28 ? `Miš dodatno oslobađa toplinu, a gušterica je ${t < 20 ? 'hladna i spora' : 'umjereno topla, ali još sporija nego pri višoj temperaturi'}.` : t <= 34 ? 'Mišu za stalnu temperaturu dostaje toplina metabolizma u mirovanju.' : t <= 37 ? 'Miš troši energiju na hlađenje. Gušterici je metabolizam blizu najvećega.' : 'Obje su životinje u opasnosti od pregrijavanja. Gušterica bi u prirodi potražila sjenu.'}</p>
  </div>
}

// ── Godina triju životinja ──
const MJ = ['rujan', 'listopad', 'studeni', 'prosinac', 'siječanj', 'veljača', 'ožujak', 'travanj', 'svibanj', 'lipanj', 'srpanj', 'kolovoz']
const GODINA = {
  jez: { ime: 'Jež', e: [70, 60, 12, 8, 8, 8, 14, 60, 65, 65, 65, 65], m: [70, 95, 88, 78, 67, 56, 45, 30, 35, 40, 45, 55],
    o: ['Jede mnogo i skuplja mast prije zime.', 'Hibernira. Tijelo je hladno, a energija dolazi iz masti. Povremena buđenja troše velik dio zalihe.', 'Budi se mršav i traži hranu.', 'Aktivan je i hrani se beskralježnjacima.'], f: [0, 0, 1, 1, 1, 1, 1, 2, 3, 3, 3, 3] },
  sjenica: { ime: 'Sjenica', e: [58, 64, 74, 84, 88, 84, 72, 66, 74, 72, 62, 56], m: [16, 18, 22, 26, 28, 26, 20, 16, 14, 14, 14, 14],
    o: ['Ostaje aktivna. Sve više jede sjemenke jer je kukaca manje.', 'Danju mora stalno jesti. Mast skupljena danju potroši se u hladnoj noći.', 'Hladnoća popušta, pa je grijanje jeftinije.', 'Energiju troši na gnijezdo i mlade, a hrane ima mnogo.'], f: [0, 0, 1, 1, 1, 1, 2, 2, 3, 3, 3, 3] },
  guster: { ime: 'Gušterica', e: [16, 8, 3, 2, 2, 2, 6, 12, 18, 22, 24, 22], m: [46, 50, 48, 46, 44, 42, 36, 28, 26, 30, 36, 42],
    o: ['Još se sunča i hrani, ali je dan sve hladniji.', 'Miruje u skloništu, ohlađena kao i okoliš. Troši vrlo malo.', 'Izlazi na sunce i ponovno lovi.', 'Zagrijana suncem aktivna je i jede kukce. Troši više nego zimi, ali mnogo manje od sisavca jednake mase.'], f: [0, 0, 1, 1, 1, 1, 2, 2, 3, 3, 3, 3] },
}
function Godina() {
  const [z, setZ] = useState('jez')
  const [i, setI] = useState(0)
  const { ime, e, m, o, f } = GODINA[z], X = q => 30 + q * 31, Y = q => 200 - q * 1.55
  return <div>
    <Gumbi stavke={{ jez: 'Jež', sjenica: 'Sjenica', guster: 'Gušterica' }} b={z} setB={setZ} />
    <svg viewBox="0 0 400 248" role="img" aria-label={`${ime}: potrošnja energije i zaliha masti od rujna do kolovoza`}>
      <rect width="400" height="248" rx="14" fill={TLO} /><rect x={X(3) - 15} y="40" width="93" height="160" fill={P} opacity=".16" />
      <text x={X(4)} y="239" textAnchor="middle" fontSize="14" fill="#bae6fd">zima</text>
      <path d="M16 200H384" stroke={S} strokeWidth="2" /><path d={`M${X(i)} 40V200`} stroke="#fff" strokeWidth="2" strokeDasharray="5 5" />
      <path d={linija(e.map((q, j) => [X(j), Y(q)]))} fill="none" stroke={ZU} strokeWidth="5" strokeLinejoin="round" /><path d={linija(m.map((q, j) => [X(j), Y(q)]))} fill="none" stroke={R} strokeWidth="5" strokeDasharray="10 5" strokeLinejoin="round" />
      <circle cx={X(i)} cy={Y(e[i])} r="7" fill={ZU} stroke="#fff" strokeWidth="2" /><circle cx={X(i)} cy={Y(m[i])} r="7" fill={R} stroke="#fff" strokeWidth="2" />
      <path d="M18 21h24" stroke={ZU} strokeWidth="5" /><text x="50" y="26" fontSize="15" fill={B}>potrošnja energije</text><path d="M212 21h28" stroke={R} strokeWidth="5" strokeDasharray="10 5" /><text x="248" y="26" fontSize="15" fill={B}>zaliha masti</text>
      {MJ.map((q, j) => <text key={q} x={X(j)} y="221" textAnchor="middle" fontSize="14" fontWeight={j === i ? 700 : 400} fill={j === i ? T : B}>{(j + 8) % 12 + 1}.</text>)}
    </svg>
    <input type="range" min="0" max="11" value={i} onChange={ev => setI(+ev.target.value)} aria-label="Mjesec" aria-valuetext={MJ[i]} style={{ width: '100%', height: 32, accentColor: T }} />
    <p className={s.opis} aria-live="polite"><strong>{ime}, {MJ[i]}.</strong> {o[f[i]]}</p>
  </div>
}

export default { petlja: Petlja, koza: Koza, krivulja: Krivulja, godina: Godina }
