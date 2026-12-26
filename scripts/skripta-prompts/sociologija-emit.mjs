// Pretvara izvorne HTML skripte iz sociologije u module aplikacije.
//   node scripts/skripta-prompts/sociologija-emit.mjs <mapa s Maturiraj_Sociologija_S01_*.html ... S12_*.html>
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const izvor = process.argv[2]
if (!izvor) throw new Error('Navedi mapu s izvornim HTML datotekama.')
const cilj = 'app/skripte/data/sociologija'

/** Zamjena koja mora pogoditi barem jednom, da promjena izvora ne prođe neopaženo. */
function zamijeni(html, sto, cime, ime) {
  const out = html.replaceAll(sto, cime)
  if (out === html) throw new Error(`Nema: ${ime}`)
  return out
}
function funkcija(html, ime, nova) {
  const start = html.indexOf(`function ${ime}(`)
  const end = html.indexOf('\n', start)
  if (start < 0) throw new Error(`Nema funkcije ${ime}`)
  return html.slice(0, start) + nova + html.slice(end)
}

// Demografska tranzicija: ista podjela u svim poglavljima. Klasični model ima tri faze, a
// prošireni dodaje četvrtu (pad stanovništva).
const TRANZICIJA = 'Klasični model ima 3 faze: (1) visoki natalitet i mortalitet → (2) visoki natalitet, nagli pad mortaliteta (eksplozija) → (3) niski natalitet i mortalitet. Prošireni model dodaje (4): natalitet ispod razine zamjene, pad stanovništva (implozija). <strong>Hrvatska = faza 4</strong>.'
const ISPRAVCI = {
  3: [
    ['Na <strong>maturi</strong> se često pita <strong>4-fazni model</strong>, koji dodaje:', '<strong>Prošireni model (4 faze)</strong> dodaje:'],
    ['Populacija stagnira ili stari. Udio starih raste, manje radno sposobnih — socijalni problem. HR, DE, JP, IT. Potrebna imigracija.', 'Populacija se ustaljuje i stari. Padne li natalitet ispod razine zamjene, počinje faza 4.'],
    ['Faza 3 — Razvijene države danas', 'Faza 3 — Niski natalitet i mortalitet'],
    ['→ 3 (niski oba)</li>', '→ 3 (niski oba) → 4 (pad stanovništva)</li>'],
    ['4 faze: 1) visoki oba → 2) eksplozija (pad mort.) → 3) pad nataliteta → 4) niski oba + pad populacije (implozija). HR = faza 4.', '4 faze: 1) visoki oba → 2) eksplozija (pad mort.) → 3) niski oba → 4) natalitet ispod razine zamjene, pad populacije (implozija). HR = faza 4. Klasični model staje na fazi 3.'],
    ['Niski oba = faza 3 (razvijene zemlje danas).', 'Niski oba = faza 3.'],
  ],
  12: [
    ['Demografska tranzicija — 3 faze</div>', 'Demografska tranzicija — 3 faze i proširena 4.</div>'],
    ['(razvijena društva danas → stagnacija/pad populacije).</div>', '(populacija se ustaljuje i stari). <strong>Faza 4</strong> (prošireni model): natalitet ispod razine zamjene → pad populacije, npr. Hrvatska.</div>'],
    ['3 faze — visoki/visoki → visoki/pad → niski/niski mortalitet</li>', 'visoki/visoki → visoki/pad → niski/niski; prošireni model dodaje 4. fazu (pad populacije, npr. Hrvatska)</li>'],
    ["'Faza 4 \\u2014 demografska implozija'],ok:2,fb:'Hrvatska je u FAZI 3 demografske tranzicije: niski natalitet + niski mortalitet \\u2192 stagnacija/pad populacije. Karakteristika razvijenih drustava (zapadne zemlje, Japan).'", "'Faza 4 \\u2014 demografska implozija'],ok:3,fb:'Hrvatska je u FAZI 4 proširenog modela: natalitet je ispod razine zamjene (2,1), a populacija pada. U klasičnom modelu s tri faze pripada fazi 3.'"],
    ['NISKI natalitet + NISKI mortalitet → stagnacija ili pad populacije. Karakteristika razvijenih drustava (HR, NJ, IT, JP).', 'NISKI natalitet + NISKI mortalitet → populacija se ustaljuje i stari. Padne li natalitet ispod razine zamjene, prošireni model govori o fazi 4.'],
    ["{t:'Faza 3 \\u2014 niski natalitet, niski mortalitet',ok:true},{t:'Demografska eksplozija',ok:false}],c:'Hrvatska je u FAZI 3 demografske tranzicije: niski natalitet (1.4 djece po zeni) + niski mortalitet → stagnacija/pad populacije. Karakteristika razvijenih drustava (Hrvatska, Italija, Njemacka, Japan).',w:'Razvijene zemlje s niskim natalitetom = faza 3. Faza 1", "{t:'Faza 3 \\u2014 niski natalitet i mortalitet, stabilna populacija',ok:false},{t:'Faza 4 \\u2014 natalitet ispod razine zamjene, pad populacije',ok:true}],c:'Hrvatska je u FAZI 4 proširenog modela: natalitet je ispod razine zamjene (1.4 djece po zeni) i populacija pada. U klasičnom modelu s tri faze pripada fazi 3.',w:'Pad populacije = faza 4 (prošireni model). Faza 1"],
  ],
}

for (let n = 1; n <= 12; n++) {
  const nn = String(n).padStart(2, '0')
  const file = readdirSync(izvor).filter((f) => f.includes(`_S${nn}_`)).sort().at(-1)
  let h = readFileSync(path.join(izvor, file), 'utf8').replace(/\r\n/g, '\n')

  h = h.replace(/MATURA_NEXT=new Date\('[^']+'\)/g, "MATURA_NEXT=new Date('2027-06-04T14:00:00+02:00')")
  h = h.replace(/MATURA_LABEL='[^']*'/g, "MATURA_LABEL='Ljetni rok · 4. lipnja 2027.'")
  h = zamijeni(h, 'https://www.ncvvo.hr/wp-content/uploads/2025/09/SOC-2026.pdf', 'https://www.ncvvo.hr/wp-content/uploads/2026/09/SOC-2027.pdf', 'katalog')
  h = zamijeni(h, 'https://www.ncvvo.hr/ispitni-katalozi-za-drzavnu-maturu-2025-2026/', 'https://www.ncvvo.hr/ispitni-katalozi-za-drzavnu-maturu-2026-2027/', 'katalozi')
  h = h.replaceAll('Svi katalozi 2025/2026', 'Svi katalozi 2026/2027')
  h = zamijeni(h, 'href="https://discere.app"', 'href="/discere/sociologija"', 'Discere')
  h = h.replaceAll('Discere · discere.app', 'Discere').replaceAll('bez limita u Pro planu', 'u Pro planu')
  h = zamijeni(h, /<a href="(\/ai-profesor[^"]*)"/g, '<a href="$1" target="_blank" rel="noopener"', 'AI profesor')
  // Učestalost na maturi nije provjerena, pa je uvod ne tvrdi.
  h = h.replace(/(class="hero-sub">[^\n]*?)\s*(?:Na maturi svaki rok|Svaki rok na maturi|Matura svake godine|Sve što NCVVO pita svaki rok)\./, '$1')
  h = h.replace(/<span class="hchip ho">★ (?:Dolazi s|S)vaki rok<\/span>/g, '')
  h = h.replace(/ — dolazi gotovo svaki rok\./g, '.')
  h = zamijeni(h, /(<div class="pojm"[^>]*data-search="demografska tranzicija)[^"]*("[^\n]*?<div class="pojm-def">)[^\n]*?(<\/div><\/div>)/g,
    `$1 faze klasični prošireni model natalitet mortalitet eksplozija implozija hrvatska$2${TRANZICIJA}$3`, 'pojam tranzicija')
  for (const [staro, novo] of ISPRAVCI[n] || []) h = zamijeni(h, staro, novo, staro.slice(0, 60))
  // Okvir nema pristup pohrani stranice. SociologijaViewer upisuje početno stanje i sprema promjene.
  h = funkcija(h, 'lsSave', "function lsSave(k,v){var p=window.__socPohrana||(window.__socPohrana={});p[k]=JSON.stringify(v);parent.postMessage({tip:'soc-spremi',kljuc:k,vrijednost:p[k]},'*');}")
  h = funkcija(h, 'lsLoad', 'function lsLoad(k,d){try{var v=(window.__socPohrana||{})[k];return v&&v!=="null"?JSON.parse(v):d}catch(e){return d}}')
  h = h.replace(/try\{localStorage\.removeItem\(([^)]*)\)\}catch\(e\)\{\}/g, 'lsSave($1,null);')
  // Duge oznake odjeljaka širile su stranicu na mobitelu.
  h = zamijeni(h, '</head>', '<style>@media(max-width:560px){.sec-badge,.read-time{white-space:normal;min-width:0;flex-shrink:1}}</style>\n</head>', 'head')
  // Izbornik: SociologijaViewer otvara odabrano poglavlje.
  h = zamijeni(h, /(<a class="sb-item(?: active)?" href="#")(><span class="sb-dot"><\/span>S(\d\d) ·)/g,
    (_, a, b, broj) => `${a} onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-${broj}'},'*');return false"${b}`, 'izbornik')
  h = funkcija(h, 'submitFeedback', `function submitFeedback(ev){ev.preventDefault();var g=function(i){return document.getElementById(i)},m=g('fb-msg'),t=(g('fb-message')&&g('fb-message').value||'').trim(),e=(g('fb-email')&&g('fb-email').value||'').trim(),k=document.querySelector('input[name="fb-type"]:checked');function p(c,x){if(m){m.className='modal-msg show '+c;m.textContent=x;}}if(t.length<3){p('error','✗ Poruka mora imati barem 3 znaka.');return false;}if(t.length>1500){p('error','✗ Poruka ne smije biti dulja od 1500 znakova.');return false;}window.location.href='mailto:maturirajgreske@gmail.com?subject='+encodeURIComponent('Skripta SOC S${nn} ('+(k&&k.value||'general')+')')+'&body='+encodeURIComponent(t+(e?'\\r\\n\\r\\nE-mail za odgovor: '+e:''));p('success','Pošalji poruku iz programa za e-poštu. Ako se nije otvorio, piši na maturirajgreske@gmail.com.');return false;}`)
  // Analitika u izvorniku nema odredište.
  h = funkcija(h, 'track', 'function track(){}')
  h = funkcija(h, '_initTracking', 'function _initTracking(){}')
  h = h.replace(/var SUPABASE_URL='[^']*';\n?/, '').replace(/var SUPABASE_ANON_KEY='[^']*';\n?/, '')
  if (/localStorage|sessionStorage|document\.cookie/.test(h)) throw new Error(`S${nn}: izravna pohrana`)
  if (!h.includes('4. lipnja 2027.') || !h.includes("MATURA_NEXT=new Date('2027-06-04") || /your-project|SUPABASE_|Poruka primljena|discere\.app|2025\/09/.test(h)) throw new Error(`S${nn}: ostatak starog koda`)

  const literal = h.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')
  writeFileSync(path.join(cilj, `poglavlje${nn}.js`),
    `// Izrađeno iz ${file} (scripts/skripta-prompts/sociologija-emit.mjs). Ne uređuj ručno.\n\nexport default \`${literal}\`\n`)
  console.log(nn, file)
}
