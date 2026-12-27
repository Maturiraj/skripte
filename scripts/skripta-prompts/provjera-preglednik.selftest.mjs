// node --test scripts/skripta-prompts/provjera-preglednik.selftest.mjs   (svi primjeri su izmišljeni)
import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { createServer } from 'node:http'
import { csv, provjeriStranice } from './provjera-preglednik.mjs'

const stranica = tijelo => `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="margin:0"><h1>Izmišljeno poglavlje o ljubičastom otoku</h1>${tijelo}</body>`
const dobra = stranica(`<div class="q"><p>Tko živi na otoku?</p><button class="opt" style="min-height:44px" onclick="this.textContent+=' ✓'">zmaj</button></div>`)
const losa = stranica(`<div style="width:700px">široko</div><p>Bodovi: undefined</p><img src="nema.png"><div class="q"><button class="opt" style="height:20px">zmaj</button></div><script>nepostoji()</script>`)

async function nalazi(html) {
  const mapa = mkdtempSync(path.join(tmpdir(), 'qa-')), f = path.join(mapa, 's.html')
  writeFileSync(f, html)
  return provjeriStranice([f], { izlaz: path.join(mapa, 'out') })
}

test('ispravna stranica nema grešaka i riješena je', async () => {
  for (const x of await nalazi(dobra)) assert.deepEqual([x.greske, x.kliknuto], [[], 1])
})

test('pokvarena stranica', async () => {
  const [mob] = await nalazi(losa), g = mob.greske.join(' | ')
  for (const x of ['šire od zaslona', 'undefined', 'slika se nije učitala', 'niži od 32 px', 'greška u kodu', 'klik bez povratne informacije']) assert.ok(g.includes(x), x + ' :: ' + g)
})

test('poglavlje u iframeu također se mjeri i rješava', async () => {
  const okvir = d => stranica(`<iframe style="width:100%;height:600px;border:0" srcdoc='${d}'></iframe>`)
  const unutra = w => `<body style="margin:0"><p>Izmišljeni tekst u okviru, dovoljno dugačak za provjeru.</p><div style="width:${w}px">x</div><div><button class="qo" style="min-height:44px" onclick="this.textContent+=1">zmaj</button></div></body>`.replaceAll("'", '"')
  const [ok] = await nalazi(okvir(unutra(100))), [los] = await nalazi(okvir(unutra(700)))
  assert.deepEqual([ok.greske, ok.kliknuto], [[], 1])
  assert.ok(los.greske.join().includes('šire od zaslona'), los.greske.join())
})

test('CSV: zajednički uzrok samo kad se ponavlja u tri poglavlja', () => {
  const r = (ch, g) => ({ adresa: `http://x/skripte?sub=abc&chapter=${ch}`, sirina: 375, greske: [g] })
  const t = csv([r('a', 'šire od zaslona: div.x za 9 px'), r('b', 'šire od zaslona: div.x za 5 px'), r('c', 'šire od zaslona: div.x za 7 px'), r('a', 'šire od zaslona: p.y za 3 px')])
  assert.ok(t.includes('abc,a,375,šire od zaslona,div.x,9,abc šire od zaslona div.x (3 poglavlja)'), t)
  assert.ok(t.includes('abc,a,375,šire od zaslona,p.y,3,\n'), t)
})

test('skrivena kartica se otvara i mjeri', async () => {
  const s = w => stranica(`<div class="tabs"><div class="tab">jedan</div><div class="tab" onclick="document.getElementById('d').hidden=false">dva</div></div><div id="d" hidden><div style="width:${w}px">x</div></div>`)
  const [ok] = await nalazi(s(100)), [los] = await nalazi(s(700))
  assert.ok(!ok.greske.join().includes('šire'), ok.greske.join())
  assert.ok(los.greske.join().includes('šire od zaslona'), los.greske.join())
})

test('kviz na drugoj kartici se rješava', async () => {
  const t = stranica(`<div class="tabs"><div class="tab">jedan</div><div class="tab" onclick="document.getElementById('d').hidden=false">dva</div></div><div id="d" hidden><button class="opt" style="min-height:44px" onclick="this.textContent+=1">zmaj</button></div>`)
  const [r] = await nalazi(t)
  // Kartice ovog primjera nemaju vlastiti sadržaj, pa ih provjera praznih s pravom javlja.
  assert.deepEqual([r.kliknuto, r.greske.filter(g => !g.startsWith('prazna kartica'))], [1, []])
})

const karticeStr = drugi => stranica(`<div class="traka"><div class="tab" onclick="p(0)">Uči</div><div class="tab" onclick="p(1)">Vježbaj</div></div><div class="s"><p>Izmišljeni dugačak tekst prve kartice o ljubičastom otoku i njegovim stanovnicima, zmajevima i svjetionicima.</p></div><div class="s" hidden>${drugi}</div><script>function p(i){document.querySelectorAll('.s').forEach((e,j)=>e.hidden=i!==j)}</script>`)

test('kartica izvan .tabs se otvara', async () => {
  const [r] = await nalazi(karticeStr(`<p>Izmišljeni zadaci druge kartice, dovoljno dugi da se vide.</p><div style="width:700px">x</div>`))
  assert.ok(r.greske.join().includes('šire od zaslona'), r.greske.join())
})

test('prazna kartica se javlja, puna ne', async () => {
  const [puna] = await nalazi(karticeStr(`<p>Izmišljeni zadaci druge kartice, dovoljno dugi da se vide.</p>`)), [prazna] = await nalazi(karticeStr(''))
  assert.deepEqual(puna.greske, [])
  assert.deepEqual(prazna.greske, ['prazna kartica: Vježbaj'])
})

test('klik bez povratne informacije javlja se i kad drugi klik radi', async () => {
  const q = klik => `<div class="q"><button class="opt" style="min-height:44px" ${klik}>zmaj</button></div>`
  const [r] = await nalazi(stranica(q(`onclick="this.textContent+=1"`) + q('')))
  assert.deepEqual(r.greske, ['klik bez povratne informacije: 1 od 2 (npr. button.opt)'])
})

test('gost i prijavljeni se provjeravaju odvojeno, na zadanim širinama', async () => {
  const srv = createServer((q, s) => s.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(stranica(q.headers.cookie ? '<p>Izmišljeni sadržaj za člana.</p>' : '<div style="width:700px">zid</div>')))
  await new Promise(r => srv.listen(0, '127.0.0.1', r))
  const mapa = mkdtempSync(path.join(tmpdir(), 'qa-')), stanje = path.join(mapa, 'stanje.json')
  writeFileSync(stanje, JSON.stringify({ cookies: [{ name: 'clan', value: '1', domain: '127.0.0.1', path: '/', expires: -1, httpOnly: false, secure: false, sameSite: 'Lax' }], origins: [] }))
  try {
    const rez = await provjeriStranice([`http://127.0.0.1:${srv.address().port}/`], { izlaz: path.join(mapa, 'out'), stanje, gost: true, sirine: [320] })
    assert.deepEqual(rez.map(x => [x.prikaz, x.sirina, x.greske.some(g => g.startsWith('šire'))]), [['gost', 320, true], ['prijavljen', 320, false]])
    assert.ok(csv(rez).startsWith('predmet,poglavlje,sirina,vrsta,selektor,velicina,zajednicki_uzrok,prikaz\n'))
  } finally { srv.close() }
})

test('glavni stupac uži od 70 % zaslona javlja se, puni ne', async () => {
  const t = 'Izmišljena rečenica o ljubičastom otoku i njegovu zmaju. '.repeat(8)
  const s = margina => stranica(`<div class="omot"><div class="m" style="margin-left:${margina}px"><p>${t}</p><button class="opt" style="min-height:44px" onclick="this.textContent+=1">zmaj</button></div></div>`)
  const [siroka] = await nalazi(s(0)), [uska] = await nalazi(s(252))
  assert.deepEqual(siroka.greske, [])
  assert.deepEqual(uska.greske, ['glavni stupac uži od 70 % zaslona: p ima 123 px'])
})
