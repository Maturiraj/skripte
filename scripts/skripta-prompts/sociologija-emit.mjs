// Pretvara izvorne HTML skripte iz sociologije u module aplikacije.
//   node scripts/skripta-prompts/sociologija-emit.mjs <mapa s Maturiraj_Sociologija_S01_*.html ... S12_*.html>
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { obradi } from "./sociologija-2027.mjs"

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

  h = obradi(h, n)
  const literal = h.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')
  writeFileSync(path.join(cilj, `poglavlje${nn}.js`),
    `// Izrađeno iz ${file} (scripts/skripta-prompts/sociologija-emit.mjs). Ne uređuj ručno.\n\nexport default \`${literal}\`\n`)
  console.log(nn, file)
}
