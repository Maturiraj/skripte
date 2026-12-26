// node --test scripts/skripta-prompts/provjera-preglednik.selftest.mjs   (svi primjeri su izmišljeni)
import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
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
  for (const x of ['šire od zaslona', 'undefined', 'slika se nije učitala', 'niži od 32 px', 'greška u kodu', 'klik na odgovor ne mijenja']) assert.ok(g.includes(x), x + ' :: ' + g)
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
  assert.deepEqual([r.kliknuto, r.greske], [1, []])
})
