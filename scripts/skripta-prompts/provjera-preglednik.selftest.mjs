// node --test scripts/skripta-prompts/provjera-preglednik.selftest.mjs   (svi primjeri su izmišljeni)
import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { provjeriStranice } from './provjera-preglednik.mjs'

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
