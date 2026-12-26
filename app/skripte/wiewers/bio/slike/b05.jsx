'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Boje: zelena bakterija, plava DNA domaćina, ružičasta virusna nukleinska kiselina, žuta preneseni gen.
const Z = '#4ade80', TZ = '#0d3b33', R = '#fb7185', TR = '#9f1239', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', TLO = '#04181b'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const natpis = (x, y, t, boja = '#e2e8f0', sidro = 'middle') => <text key={t + x} x={x} y={y} textAnchor={sidro} fontSize="16" fill={boja}>{t}</text>
const kut = (cx, cy, r, i) => [(cx + r * Math.sin(i * Math.PI / 3)).toFixed(1), (cy - r * Math.cos(i * Math.PI / 3)).toFixed(1)]
const sest = (cx, cy, r) => 'M' + n(6, i => kut(cx, cy, r, i).join(' ')).join('L') + 'Z'

// Vijugava prstenasta DNA; od i d su dijelovi opsega od 0 do 1.
function Petlja({ x, y, rx = 34, ry = 34, od = 0, d = 1, boja = P, w = 4 }) {
  const k = Math.round(90 * d)
  const put = n(k + 1, i => { const t = 2 * Math.PI * (od + d * i / k), m = 1 + .13 * Math.sin(9 * t); return `${(x + rx * m * Math.cos(t)).toFixed(1)} ${(y + ry * m * Math.sin(t)).toFixed(1)}` })
  return <path d={'M' + put.join('L')} fill="none" stroke={boja} strokeWidth={w} strokeLinecap="round" />
}
const val = (x, y, boja = R, k = 1) => <path d={`M${x} ${y}q5-9 10 0t10 0t10 0t10 0`} transform={k === 1 ? undefined : `rotate(${k} ${x + 20} ${y})`} fill="none" stroke={boja} strokeWidth="4" strokeLinecap="round" />

// Bakteriofag; (x, y) je vrh repa kojim dodiruje bakteriju.
function Fag({ x, y, k = 1, dna = R }) {
  return <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0-24V0M-5-20H5M-5-14H5M-5-8H5" stroke={S} strokeWidth="4" />
    <path d="M0-4-13-15-20 2M0-4l13-11 7 17" fill="none" stroke={S} strokeWidth="2.5" />
    <path d={sest(0, -42, 19)} fill="#334155" stroke="#e2e8f0" strokeWidth="3" />
    {dna && <path d="M-9-36q4-12 7-2t6-2 6 0M-8-46q8-6 16 0" fill="none" stroke={dna} strokeWidth="3.5" />}
  </g>
}
const Stanica = ({ x, y, w, h, pukla }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={TZ} fillOpacity={pukla ? .35 : 1} stroke={Z} strokeWidth="6" strokeDasharray={pukla ? '34 26' : undefined} />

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

/* ---------- Plan građe ---------- */
const DIJELOVI = {
  1: ['dvolančana DNA', 'Nasljedna uputa ovoga virusa. Može biti linearna ili prstenasta.'],
  2: ['kapsida', 'Proteinski omotač od ponavljanih podjedinica, kapsomera. Štiti nukleinsku kiselinu.'],
  3: ['jednolančana RNA', 'Nasljedna uputa ovoga virusa. Virus sadrži ili DNA ili RNA.'],
  4: ['ovojnica', 'Lipidni dvosloj preuzet od membrane stanice u kojoj je virus nastao.'],
  5: ['glikoproteinski izdanak', 'Prepoznaje receptor na stanici i tako određuje koju stanicu virus može zaraziti.'],
}
const MJESTA = { 1: [74, 118], 2: [154, 82], 3: [282, 125], 4: [240, 60], 5: [377, 63] }
const sinus = (x, y, f, a) => 'M' + n(29, i => `${x + i * 2.4} ${(y + a * Math.sin(i * .45 + f)).toFixed(1)}`).join('L')

function Grada({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 250" role="img" aria-label="Shematski presjek dvaju virusa s pet označenih dijelova. Lijevi nema vanjsku membranu, desni ima.">
      <rect width="400" height="250" rx="14" fill={TLO} />
      <path d={sest(100, 112, 62)} fill="#172554" stroke="none" />
      {n(6, i => { const [x1, y1] = kut(100, 112, 62, i), [x2, y2] = kut(100, 112, 62, i + 1)
        return n(5, j => <circle key={i + '-' + j} cx={(+x1 + (x2 - x1) * j / 5).toFixed(1)} cy={(+y1 + (y2 - y1) * j / 5).toFixed(1)} r="7" fill={P} stroke={TLO} strokeWidth="1.5" />) })}
      {n(9, i => <path key={i} d={`M${73 + i * 7.2} ${(112 + 13 * Math.sin(i * 1.35 + .6)).toFixed(1)}V${(112 - 13 * Math.sin(i * 1.35 + .6)).toFixed(1)}`} stroke="#fecdd3" strokeWidth="2" />)}
      <path d={sinus(68, 112, 0, 14)} fill="none" stroke={R} strokeWidth="4" /><path d={sinus(68, 112, Math.PI, 14)} fill="none" stroke={R} strokeWidth="4" />
      {n(14, i => <g key={i} transform={`rotate(${i * 360 / 14 + 8} 295 112)`}><path d="M295 38v-16" stroke={ZU} strokeWidth="4" /><circle cx="295" cy="19" r="6" fill={ZU} /></g>)}
      <circle cx="295" cy="112" r="73" fill="#1e293b" stroke={T} strokeWidth="4" /><circle cx="295" cy="112" r="65" fill="none" stroke={T} strokeWidth="4" />
      <path d={sest(295, 112, 46)} fill="#172554" />
      {n(6, i => { const [x1, y1] = kut(295, 112, 46, i), [x2, y2] = kut(295, 112, 46, i + 1)
        return n(5, j => <circle key={i + '-' + j} cx={(+x1 + (x2 - x1) * j / 5).toFixed(1)} cy={(+y1 + (y2 - y1) * j / 5).toFixed(1)} r="5.5" fill={P} stroke={TLO} strokeWidth="1.5" />) })}
      <path d="M266 96q6-12 12 0t12 0 12 0 12 0q12 3 9 14t-14 13q-6 12-12 0t-14 0" fill="none" stroke={R} strokeWidth="4" strokeLinecap="round" />
      {!bezNaziva && <>{natpis(100, 230, 'virus bez ovojnice')}{natpis(295, 230, 'virus s ovojnicom')}</>}
      {Object.entries(MJESTA).map(([k, [x, y]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
        <circle cx={x} cy={y} r="13" fill={b === k ? T : '#fff'} stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{k}</text></g>)}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>{Object.entries(DIJELOVI).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{DIJELOVI[b][0]}.</strong> {DIJELOVI[b][1]}</> : 'Odaberi broj.'}</p>
    </>}
  </div>
}

/* ---------- Prioni ---------- */
function Prion() {
  const [k, setK] = useState(0)
  const pr = 2 ** k
  return <div>
    <svg viewBox="0 0 400 190" role="img" aria-label={`Od 16 molekula proteina ${pr} ima prionski oblik, a ${16 - pr} uobičajeni oblik.`}>
      <rect width="400" height="190" rx="14" fill={TLO} />
      {n(16, i => { const x = 36 + (i % 8) * 47, y = 48 + Math.floor(i / 8) * 62
        return i < pr
          ? <path key={i} d={`M${x - 15} ${y + 14}V${y - 14}L${x - 5} ${y + 14}V${y - 14}L${x + 5} ${y + 14}V${y - 14}L${x + 15} ${y + 14}V${y - 14}`} fill="none" stroke={R} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
          : <path key={i} d={`M${x - 14} ${y + 6}q-2-20 9-18t2 16 8 4 1-17 8 17`} fill="none" stroke={T} strokeWidth="5" strokeLinecap="round" /> })}
      {natpis(20, 174, `uobičajeni oblik: ${16 - pr}`, T, 'start')}{natpis(380, 174, `prionski oblik: ${pr}`, R, 'end')}
    </svg>
    <div className={s.kocka} style={{ display: 'block' }}>
      <label>Krug pretvorbe: <b>{k}</b><input type="range" min="0" max="4" value={k} onChange={e => setK(+e.target.value)} aria-label="Krug pretvorbe" aria-valuetext={`${k}. krug, priona ${pr}`} /></label>
    </div>
    <p className={s.opis} aria-live="polite">Ukupno je i dalje 16 molekula. {k === 0 ? 'Jedan je protein pogrešno savijen.' : k === 4 ? 'Više nema proteina uobičajenoga oblika.' : 'Svaki prion u jednom je krugu preoblikovao po jedan protein.'}</p>
  </div>
}

/* ---------- Ciklus bakteriofaga ---------- */
const POCETAK = [
  ['Prihvaćanje', 'Repna vlakna vežu se na odgovarajući receptor na površini bakterije.'],
  ['Ubacivanje DNA', 'U bakteriju ulazi samo DNA faga. Prazna kapsida ostaje vani.'],
]
const PUTOVI = {
  liticki: [...POCETAK,
    ['Stvaranje dijelova', 'Bakterijska DNA je razgrađena. Enzimi i ribosomi bakterije rade prema uputi faga: umnažaju njegovu DNA i stvaraju proteine.'],
    ['Sastavljanje', 'DNA se pakira u glave, a na njih se spajaju repovi. Nastaju cjeloviti fagi.'],
    ['Liza', 'Enzim faga razgrađuje staničnu stijenku. Bakterija puca, a fagi mogu zaraziti nove stanice.']],
  lizogeni: [...POCETAK,
    ['Ugradnja', 'DNA faga ugrađuje se u kromosom bakterije. Ugrađenu DNA zovemo profag. Bakterija ostaje živa.'],
    ['Dioba bakterije', 'Prije svake diobe bakterija udvostruči i profag, pa ga dobivaju obje nove stanice. Novi fagi ne nastaju.'],
    ['Aktivacija', 'Stres, primjerice ultraljubičasto zračenje, može izdvojiti profag iz kromosoma. Tada počinje litički ciklus.']],
}
const LIZOGENA = { x: 118, od: .62, d: .22 }

function Ciklus() {
  const [put, setPut] = useState('liticki')
  const [i, setI] = useState(0)
  const koraci = PUTOVI[put], k = i < 2 ? i : put + i
  const kromosom = <Petlja x={LIZOGENA.x} y={168} rx={38} ry={38} />
  const profag = <Petlja x={LIZOGENA.x} y={168} rx={38} ry={38} od={LIZOGENA.od} d={LIZOGENA.d} boja={R} w={7} />
  return <div>
    <Izbor stavke={{ liticki: 'litički ciklus', lizogeni: 'lizogeni ciklus' }} b={put} setB={p => { setPut(p); setI(Math.min(i, 2)) }} />
    <Hod koraci={koraci} i={i} setI={setI}>
      <svg viewBox="0 0 400 270" role="img" aria-label={`Bakteriofag i bakterija, ${put === 'liticki' ? 'litički' : 'lizogeni'} ciklus: ${koraci[i][0].toLowerCase()}`}>
        <rect width="400" height="270" rx="14" fill={TLO} />
        {k !== 'lizogeni3' && <Stanica x={40} y={98} w={320} h={140} pukla={k === 'liticki4'} />}
        {k === 0 && <>{kromosom}<Fag x={230} y={92} />{natpis(258, 48, 'bakteriofag', undefined, 'start')}{natpis(170, 174, 'kromosom bakterije', P, 'start')}</>}
        {k === 1 && <>{kromosom}<Fag x={230} y={92} dna={null} /><path d="M230 92v24q-12 10 0 20t0 20 0 18" fill="none" stroke={R} strokeWidth="5" strokeLinecap="round" />{natpis(258, 48, 'prazna kapsida', undefined, 'start')}{natpis(248, 156, 'DNA faga', R, 'start')}</>}
        {k === 'liticki2' && <>
          {[[70, 158], [84, 196], [106, 134]].map(([x, y]) => <path key={x} d={`M${x} ${y}q6-8 12 0t12 0`} fill="none" stroke={P} strokeWidth="4" strokeLinecap="round" />)}
          {[[150, 140], [152, 172], [150, 204]].map(([x, y]) => <g key={y}>{val(x, y)}</g>)}
          {[[226, 142], [226, 184], [262, 162], [262, 204]].map(([x, y]) => <path key={x + '-' + y} d={sest(x, y, 14)} fill="#334155" stroke="#e2e8f0" strokeWidth="3" />)}
          {[[298, 132], [314, 152], [298, 176], [322, 190]].map(([x, y]) => <path key={x + '-' + y} d={`M${x} ${y}v22M${x - 5} ${y + 5}h10M${x - 5} ${y + 11}h10M${x - 5} ${y + 17}h10`} stroke={S} strokeWidth="4" />)}
          {natpis(170, 80, 'DNA faga', R)}{natpis(244, 58, 'glave')}{natpis(312, 80, 'repovi', S)}
        </>}
        {k === 'liticki3' && n(8, j => <Fag key={j} x={100 + (j % 4) * 66} y={164 + Math.floor(j / 4) * 58} k={.78} />)}
        {k === 'liticki4' && [[36, 72], [120, 62], [214, 76], [310, 64], [372, 124], [94, 176], [190, 170], [286, 184]].map(([x, y]) => <Fag key={x} x={x} y={y} k={.78} />)}
        {k === 'lizogeni2' && <>{kromosom}{profag}{natpis(176, 150, 'profag: DNA faga', R, 'start')}{natpis(176, 172, 'u kromosomu bakterije', P, 'start')}</>}
        {k === 'lizogeni3' && [[18, 100], [206, 294]].map(([x, c]) => <g key={x}><Stanica x={x} y={100} w={176} h={120} /><Petlja x={c + (x === 18 ? 6 : 0)} y={160} rx={36} ry={32} /><Petlja x={c + (x === 18 ? 6 : 0)} y={160} rx={36} ry={32} od={LIZOGENA.od} d={LIZOGENA.d} boja={R} w={7} /></g>)}
        {k === 'lizogeni3' && natpis(200, 60, 'obje stanice nasljeđuju profag', R)}
        {k === 'lizogeni4' && <>{kromosom}<Petlja x={250} y={168} rx={18} ry={18} boja={R} w={5} /><path d="M166 156q26-22 54 0" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="5 5" /><path d="m222 146 2 13-13-3" fill="none" stroke="#fff" strokeWidth="3" />
          {natpis(200, 60, 'izdvojena DNA faga', R)}</>}
      </svg>
    </Hod>
  </div>
}

/* ---------- Retrovirus ---------- */
const RETRO = [
  ['Vezanje', 'Glikoproteini na ovojnici HIV-a prepoznaju receptor na površini pomoćnoga limfocita T.'],
  ['Ulazak', 'Ovojnica se stapa s membranom, a kapsida s RNA i enzimima ulazi u citoplazmu.'],
  ['Prepisivanje RNA u DNA', 'Enzim reverzna transkriptaza prema virusnoj RNA izrađuje DNA. To je smjer obrnut od uobičajenoga.'],
  ['Ugradnja', 'Virusna DNA dospijeva u jezgru, gdje je virusni enzim integraza ugrađuje u DNA stanice. Ugrađenu virusnu DNA zovemo provirus.'],
  ['Stvaranje dijelova', 'Stanica prepisuje provirus u RNA. Dio RNA služi za stvaranje virusnih proteina, a dio kao nasljedna uputa novih virusa.'],
  ['Pupanje', 'Dijelovi se skupljaju uz membranu, a virus izlazi obavijen njezinim komadićem. Stanica ne mora odmah puknuti.'],
]
const virion = (x, y) => <g key={x + '-' + y}>
  {n(8, i => <path key={i} transform={`rotate(${i * 45} ${x} ${y})`} d={`M${x} ${y - 28}v-9`} stroke={ZU} strokeWidth="5" strokeLinecap="round" />)}
  <circle cx={x} cy={y} r="28" fill="#1e293b" stroke={T} strokeWidth="4" /><path d={sest(x, y, 18)} fill="#172554" stroke={P} strokeWidth="3" /><path d={`M${x - 9} ${y}q4-9 9 0t9 0`} fill="none" stroke={R} strokeWidth="4" /></g>
const dvolanac = (x, y, d, boja) => <path d={`M${x} ${y - 5}h${d}M${x} ${y + 5}h${d}`} stroke={boja} strokeWidth="5" />

function Retro() {
  const [i, setI] = useState(0)
  return <Hod koraci={RETRO} i={i} setI={setI}>
    <svg viewBox="0 0 400 310" role="img" aria-label={`Umnažanje HIV-a u limfocitu: ${RETRO[i][0].toLowerCase()}`}>
      <rect width="400" height="310" rx="14" fill={TLO} /><path d="M0 100h400v196q0 14-14 14H14q-14 0-14-14z" fill="#2a1220" />
      <path d={i === 5 ? 'M0 100h142c14 0-6-20-6-34a30 30 0 0 1 60 0c0 14-20 34-6 34h210' : 'M0 100h400'} fill={i === 5 ? '#2a1220' : 'none'} stroke={S} strokeWidth="6" />
      <path d="M94 100V88l-9-9M94 88l9-9" fill="none" stroke={Z} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="260" cy="238" rx="124" ry="56" fill="#0f2740" stroke={S} strokeWidth="4" />{natpis(260, 284, 'jezgra', S)}
      {dvolanac(160, 232, 200, P)}
      {i === 0 && <>{virion(94, 40)}{natpis(140, 40, 'HIV', undefined, 'start')}{natpis(112, 86, 'receptor', Z, 'start')}{natpis(40, 130, 'citoplazma', '#fda4af', 'start')}</>}
      {i === 1 && <>{[122, 146, 170].map(x => <path key={x} d={`M${x} 98v-14`} stroke={ZU} strokeWidth="5" strokeLinecap="round" />)}<path d="M112 100h70" stroke={T} strokeWidth="7" />
        <path d={sest(80, 158, 24)} fill="#172554" stroke={P} strokeWidth="4" />{val(60, 158)}{natpis(196, 78, 'ovojnica u membrani', T, 'start')}{natpis(116, 164, 'kapsida s RNA', undefined, 'start')}</>}
      {i === 2 && <>{val(24, 134)}{val(64, 134)}<path d="M66 146v16m-6-6 6 7 6-7" fill="none" stroke="#fff" strokeWidth="3" />{dvolanac(24, 178, 84, R)}
        {natpis(120, 140, 'virusna RNA', R, 'start')}{natpis(82, 162, 'reverzna transkriptaza', ZU, 'start')}{natpis(24, 206, 'virusna DNA', R, 'start')}</>}
      {i >= 3 && dvolanac(230, 232, 60, R)}
      {i === 3 && <>{natpis(260, 214, 'provirus', R)}{natpis(200, 146, 'virusna DNA sada je dio DNA stanice')}</>}
      {i === 4 && <><path d="M250 222q-20-44-66-54m9-6-10 6 7 9" fill="none" stroke="#fff" strokeWidth="3" />{val(136, 166)}{val(136, 184)}
        <circle cx="66" cy="170" r="10" fill={S} /><circle cx="66" cy="184" r="13" fill={S} />{val(46, 178)}
        {[[30, 134], [50, 126], [70, 134]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="8" fill={T} />)}{natpis(90, 136, 'virusni proteini', T, 'start')}{natpis(30, 218, 'ribosom', S, 'start')}{natpis(230, 164, 'nova virusna RNA', R, 'start')}</>}
      {i === 5 && <>{n(5, j => <path key={j} transform={`rotate(${j * 40 - 80} 166 66)`} d="M166 34v-9" stroke={ZU} strokeWidth="5" strokeLinecap="round" />)}<path d={sest(166, 66, 17)} fill="#172554" stroke={P} strokeWidth="3" /><path d="M157 66q4-9 9 0t9 0" fill="none" stroke={R} strokeWidth="4" />
        {virion(290, 48)}{natpis(290, 142, 'pupoljak i slobodan virus')}</>}
    </svg>
  </Hod>
}

/* ---------- Horizontalni prijenos gena ---------- */
const PRIJENOS = {
  konjugacija: [
    ['Dodir', 'Stanica s plazmidom spolnim se pilusom veže za stanicu koja ga nema.'],
    ['Prijenos lanca', 'Jedan lanac plazmidne DNA prelazi u drugu stanicu. Svaka stanica izrađuje komplementarni lanac.'],
    ['Ishod', 'Obje stanice imaju cijeli plazmid. Prva ga nije izgubila, a druga može biti novi davatelj.']],
  transformacija: [
    ['Slobodna DNA', 'Jedna je bakterija uginula i raspala se. Komadići njezine DNA ostali su u okolišu.'],
    ['Primanje', 'Druga bakterija kroz svoju površinu unosi komadić DNA. Nije potreban ni dodir živih stanica ni virus.'],
    ['Ishod', 'Preneseni gen zamijenio je sličan odsječak kromosoma i prenosit će se potomcima.']],
  transdukcija: [
    ['Pogrešno pakiranje', 'U zaraženoj bakteriji u jednu je kapsidu umjesto DNA faga zapakiran odsječak bakterijske DNA.'],
    ['Prijenos', 'Takav fag prihvati se za drugu bakteriju i ubaci joj gen prve bakterije.'],
    ['Ishod', 'Gen se ugrađuje u kromosom. Stanica ne propada jer nije dobila uputu za stvaranje faga.']],
}
function Prijenos() {
  const [v, setV] = useState('konjugacija')
  const [i, setI] = useState(0)
  const [L, D] = [96, 304], gen = (x, w = 8) => <Petlja x={x} y={150} rx={34} ry={30} od={.62} d={.14} boja={ZU} w={w} />
  const plazmid = x => <circle cx={x} cy="150" r="14" fill="none" stroke={ZU} strokeWidth="6" />
  const kon = v === 'konjugacija', tf = v === 'transformacija', td = v === 'transdukcija'
  const kx = kon ? -22 : 0
  return <div>
    <Izbor stavke={{ konjugacija: 'konjugacija', transformacija: 'transformacija', transdukcija: 'transdukcija' }} b={v} setB={x => { setV(x); setI(0) }} />
    <Hod koraci={PRIJENOS[v]} i={i} setI={setI}>
      <svg viewBox="0 0 400 240" role="img" aria-label={`Dvije bakterije, ${v}: ${PRIJENOS[v][i][0].toLowerCase()}`}>
        <rect width="400" height="240" rx="14" fill={TLO} />
        <Stanica x={10} y={98} w={172} h={104} pukla={(tf || (td && i > 0))} /><Stanica x={218} y={98} w={172} h={104} />
        {natpis(L, 226, tf ? 'uginula bakterija' : 'davatelj')}{natpis(D, 226, 'primatelj')}
        <Petlja x={D - kx} y={150} rx={34} ry={30} />
        {kon && <><Petlja x={L + kx} y={150} rx={34} ry={30} />{plazmid(150)}
          {i === 0 && <><path d="M182 142q18-16 36 0" fill="none" stroke={Z} strokeWidth="5" />{natpis(200, 84, 'spolni pilus', Z)}<path d="M200 90v36" stroke={Z} strokeWidth="2" strokeDasharray="4 4" />{natpis(150, 60, 'plazmid', ZU)}<path d="M150 66v66" stroke={ZU} strokeWidth="2" strokeDasharray="4 4" /></>}
          {i === 1 && <><path d="M178 137h44M178 163h44" stroke={Z} strokeWidth="5" /><path d="M164 150h72a14 14 0 0 1 14-14" fill="none" stroke={ZU} strokeWidth="3" strokeLinecap="round" />{natpis(200, 78, 'jedan lanac DNA plazmida', ZU)}<path d="M200 84v58" stroke={ZU} strokeWidth="2" strokeDasharray="4 4" /></>}
          {i === 2 && <>{plazmid(250)}{natpis(200, 70, 'plazmid je u objema stanicama', ZU)}</>}</>}
        {tf && <>{[[40, 140], [60, 176], [100, 164], [128, 134]].map(([x, y]) => <path key={x} d={`M${x} ${y}q6-8 12 0t12 0`} fill="none" stroke={P} strokeWidth="5" strokeLinecap="round" />)}
          {i === 0 && <><path d="M150 72q6-8 12 0t12 0" fill="none" stroke={ZU} strokeWidth="7" strokeLinecap="round" />{natpis(186, 77, 'slobodna DNA s genom', ZU, 'start')}</>}
          {i === 1 && <><path d="M230 126q6-8 12 0t12 0" fill="none" stroke={ZU} strokeWidth="7" strokeLinecap="round" /><path d="M186 74q24 6 38 34m1-13-1 14-12-7" fill="none" stroke="#fff" strokeWidth="3" />{natpis(200, 52, 'komadić DNA ulazi u stanicu', ZU)}</>}
          {i === 2 && <>{gen(D)}{natpis(D, 78, 'gen u kromosomu', ZU)}</>}</>}
        {td && <>{i === 0 && <>{[[34, 138], [44, 176]].map(([x, y]) => <path key={x} d={`M${x} ${y}q6-8 12 0t12 0`} fill="none" stroke={P} strokeWidth="5" strokeLinecap="round" />)}<Fag x={88} y={186} k={.8} /><Fag x={136} y={186} k={.8} dna={ZU} />{natpis(136, 78, 'bakterijski gen u kapsidi', ZU)}<path d="M136 84v46" stroke={ZU} strokeWidth="2" strokeDasharray="4 4" /></>}
          {i === 1 && <><Fag x={D} y={94} k={.9} dna={null} /><path d="M304 94v16" stroke={ZU} strokeWidth="6" strokeLinecap="round" />{natpis(270, 60, 'fag ubacuje gen', ZU, 'end')}</>}
          {i === 2 && <>{gen(D)}{natpis(D, 78, 'gen u kromosomu', ZU)}</>}</>}
      </svg>
    </Hod>
  </div>
}

export default { grada: Grada, prion: Prion, ciklus: Ciklus, retro: Retro, prijenos: Prijenos }
