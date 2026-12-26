import { novele } from './matosCitanje'
import primjeri from './primjeriPisanja.json'

const encode = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const tekst = paragraphs => paragraphs.map(p => '<p style="margin:12px 0">' + encode(p) + '</p>').join('')
function otkrij(naslov, tijelo) {
  return `<details class="ncvvo-detail" style="border-left-color:var(--gold)">
    <summary class="ncvvo-summary">${encode(naslov)}</summary>
    <div style="font-size:15px;line-height:1.75;color:var(--t1);overflow-wrap:anywhere">${tijelo}</div>
  </details>`
}

export function primjerPisanja(naziv) {
  const {title, kind, prompt, paragraphs, size, checks} = primjeri[naziv]
  const uputa = kind === 'Esej'
    ? 'Zapiši svoju tvrdnju i dva argumenta prije nego što otvoriš primjer.'
    : 'Odredi temu, namjenu i autorov stav. Napiši od 200 do 250 riječi pa usporedi svoj sažetak s primjerom.'
  return `<section data-primjer="${naziv}" style="display:grid;grid-template-columns:minmax(0,1fr);gap:10px;margin:22px 0">
    <strong style="font-size:18px;color:var(--gold)">${encode(title)}</strong>
    <p class="prose">${uputa}</p>
    ${otkrij(kind === 'Esej' ? 'Prizori za čitanje' : 'Pročitaj polazni tekst', tekst(prompt))}
    ${naziv === 'Matos' ? `<nav aria-label="Cjelovite novele na portalu Književnost.hr" style="display:grid;gap:8px">
      ${novele.map(n => `<a href="${n.url}" target="_blank" rel="noopener noreferrer" style="color:var(--gold);text-decoration:underline">${encode(n.naslov)} · cijela novela ↗</a>`).join('')}
    </nav>` : ''}
    ${otkrij(kind + ' · ' + size + ' riječi', tekst(paragraphs))}
    <strong>Provjeri svoj tekst</strong>
    ${checks.map(([q,a]) => otkrij(q, tekst([a]))).join('')}
  </section>`
}

export function ogledniEseji() {
  const izbor = [
    ['Stranac', 'Albert Camus · Stranac'],
    ['Zlocin', 'Fjodor M. Dostojevski · Zločin i kazna'],
    ['Stanac', 'Marin Držić · Novela od Stanca'],
    ['Matos', 'Antun Gustav Matoš · Izbor iz novela'],
    ['Hamlet', 'William Shakespeare · Hamlet'],
    ['Simic', 'Antun Branko Šimić · Izbor iz poezije'],
  ]
  return `<section aria-label="Ogledni eseji" style="margin:24px 0;overflow-wrap:anywhere">
    <h2 style="font-size:20px;color:var(--gold)">Ogledni eseji za 2026./2027.</h2>
    <p class="prose">Odaberi djelo. Pronađi zadane ulomke u svojem izdanju i napiši najmanje 440 riječi. Primjeri su autorska rješenja za vježbu. Drukčiju tezu možeš obraniti dokazima iz djela.</p>
    <div style="display:grid;grid-template-columns:minmax(0,1fr);gap:8px">
      ${izbor.map(([key,label]) => otkrij(label, primjerPisanja(key))).join('')}
    </div>
  </section>`
}
