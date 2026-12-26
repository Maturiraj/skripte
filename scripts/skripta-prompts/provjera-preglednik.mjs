#!/usr/bin/env node
// Provjera poglavlja ili ispita u pregledniku na 375 i 1280 px, s dijelom riješenim.
//
//   node scripts/skripta-prompts/provjera-preglednik.mjs <url|datoteka.html>... [--rijesi 5]
//        [--izlaz .qa-shots] [--stanje prijava.json] [--odgovor "css selektor"]
//        [--otvori "selektor >> selektor"]   klikovi prije rješavanja (kartica, gumb „Počni”)
//
// Stranica mora već biti dostupna (dev poslužitelj, preview ili HTML datoteka). --stanje je Playwright
// storageState za stranice iza prijave. Izlaz: popis grešaka (do 30 redaka), snimke i nalazi.json.
// Ne provjerava je li odgovor ocijenjen točno, nego samo da se stranica ne ruši i stane na zaslon.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'

export const ODGOVORI = '[data-qa-option], [data-ans], [role="radio"], input[type="radio"], label.opt, button.opt, button.option, button.qo, .q-opt, [class*="opts"] > button, [class*="options"] > button, [class*="answers"] > button'
const SIRINE = [375, 1280]

function playwright() {
  const r = createRequire(import.meta.url)
  for (const m of ['playwright', '@playwright/test', '/opt/node22/lib/node_modules/playwright']) {
    try { return r(m) } catch { /* sljedeći */ }
  }
  throw new Error('Nema Playwrighta.')
}

// Aplikacija poglavlje prikazuje u iframeu, pa se mjeri i rješava u svakom okviru stranice.
async function mjeriSve(page, sel) {
  const nalazi = []
  for (const f of page.frames()) {
    try {
      const n = await f.evaluate(mjeri, sel)
      // Prazan pomoćni okvir nije nalaz.
      nalazi.push(...(f === page.mainFrame() ? n : n.filter(x => x !== 'stranica je prazna')))
    } catch { /* okvir je u međuvremenu nestao */ }
  }
  return nalazi
}

async function klikni(page, sel) {
  const rok = Date.now() + 3000
  do {
    for (const f of page.frames()) {
      try { await f.click(sel, { timeout: 500 }); return true } catch { /* sljedeći okvir */ }
    }
  } while (Date.now() < rok)
  return false
}

/** Mjeri raspored u otvorenoj stranici. */
function mjeri(sel) {
  const sirina = document.documentElement.clientWidth, nalazi = []
  const ime = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/)[0] : '')
  // Element širi od zaslona, osim kad ga nosi roditelj koji se sam pomiče.
  const uPomicnom = e => { for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX)) return true; return false }
  const siri = [...document.body.querySelectorAll('*')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > sirina + 2 && !uPomicnom(e) })
  const vrhovi = siri.filter(e => !siri.includes(e.parentElement))
  for (const e of vrhovi.slice(0, 3)) nalazi.push(`šire od zaslona: ${ime(e)} za ${Math.round(e.getBoundingClientRect().right - sirina)} px`)
  if (!vrhovi.length && document.documentElement.scrollWidth > sirina + 2) nalazi.push(`stranica se pomiče u stranu za ${document.documentElement.scrollWidth - sirina} px`)
  const slomljene = [...document.images].filter(i => i.complete && !i.naturalWidth)
  if (slomljene.length) nalazi.push(`slika se nije učitala: ${slomljene.length}`)
  const vidljivi = [...document.querySelectorAll(sel)].filter(e => e.getClientRects().length && e.type !== 'radio')
  if (sirina < 500) {
    const mali = vidljivi.filter(e => e.getBoundingClientRect().height < 32)
    if (mali.length) nalazi.push(`odgovor niži od 32 px: ${mali.length} (npr. ${ime(mali[0])})`)
  }
  const tekst = document.body.innerText.trim()
  if (tekst.length < 40 && !document.querySelector('iframe')) nalazi.push('stranica je prazna')
  const sirovo = tekst.match(/\b(undefined|NaN)\b|\[object Object\]|\$\{|\[FRAC:/)
  if (sirovo) nalazi.push(`u tekstu stoji „${sirovo[0]}”`)
  return nalazi
}

/** Klikne po jedan odgovor u prvih n skupina (skupina = zajednički roditelj). */
async function rijesi(page, sel, n) {
  const cekaj = () => new Promise(r => setTimeout(r, 150))
  const oznaceno = await page.evaluate(([sel, n]) => {
    const skupine = new Map()
    for (const e of document.querySelectorAll(sel)) {
      const cilj = e.type === 'radio' ? e.closest('label') ?? e : e
      if (!cilj.getClientRects().length || cilj.disabled) continue
      const g = e.name ? e.name : e.parentElement.closest('[class], form, fieldset, li') ?? e.parentElement
      if (!skupine.has(g)) skupine.set(g, cilj)
    }
    return [...skupine.values()].slice(0, n).map((e, i) => { e.setAttribute('data-qa-klik', i); return i })
  }, [sel, n])
  let kliknuto = 0, promjena = 0
  for (const i of oznaceno) {
    const prije = await page.evaluate(() => document.body.innerHTML.replace(/ data-qa-klik="\d+"/g, ''))
    try { await page.click(`[data-qa-klik="${i}"]`, { timeout: 3000 }) } catch { continue }
    await cekaj()
    kliknuto++
    if (prije !== await page.evaluate(() => document.body.innerHTML.replace(/ data-qa-klik="\d+"/g, ''))) promjena++
  }
  return { kliknuto, promjena }
}

export async function provjeriStranice(adrese, { n = 5, izlaz = '.qa-shots', stanje, odgovor = ODGOVORI, otvori } = {}) {
  const { chromium } = playwright()
  const browser = await chromium.launch()
  mkdirSync(izlaz, { recursive: true })
  const rez = []
  try {
    for (const [k, adresa] of adrese.entries()) {
      const url = existsSync(adresa) ? pathToFileURL(path.resolve(adresa)).href : adresa
      for (const sirina of SIRINE) {
        const ctx = await browser.newContext({ viewport: { width: sirina, height: sirina < 500 ? 812 : 800 }, hasTouch: sirina < 500, storageState: stanje })
        const page = await ctx.newPage(), greske = new Set()
        page.on('pageerror', e => greske.add(`greška u kodu: ${e.message.split('\n')[0].slice(0, 110)}`))
        page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) greske.add(`konzola: ${m.text().split('\n')[0].slice(0, 110)}`) })
        page.on('response', r => { if (r.status() >= 400) greske.add(`${r.status()} ${new URL(r.url()).pathname.slice(-80)}`) })
        page.on('requestfailed', r => { if (!/ERR_ABORTED/.test(r.failure()?.errorText)) greske.add(`nije dohvaćeno: ${r.url().slice(-80)}`) })
        page.on('dialog', d => d.dismiss())
        let kliknuto = 0, promjena = 0
        const snimka = s => page.screenshot({ path: path.join(izlaz, `${k + 1}-${sirina}-${s}.png`) })
        try {
          await page.goto(url, { waitUntil: 'load', timeout: 60000 })
          await page.waitForTimeout(800)
          for (const x of await mjeriSve(page, odgovor)) greske.add(x)
          await snimka('prije')
          for (const korak of otvori?.split('>>') ?? []) {
            if (!await klikni(page, korak.trim())) { greske.add(`nije se dalo kliknuti: ${korak.trim()}`); break }
            await page.waitForTimeout(500)
          }
          for (const f of page.frames()) {
            if (kliknuto >= n) break
            const r = await rijesi(f, odgovor, n - kliknuto)
            kliknuto += r.kliknuto
            promjena += r.promjena
          }
          for (const x of await mjeriSve(page, odgovor)) greske.add(x)
          await snimka('poslije')
          if (kliknuto && !promjena) greske.add('klik na odgovor ne mijenja stranicu')
        } catch (e) { greske.add(`nije otvoreno: ${e.message.split('\n')[0].slice(0, 100)}`) }
        rez.push({ adresa, sirina, kliknuto, greske: [...greske] })
        await ctx.close()
      }
    }
  } finally { await browser.close() }
  writeFileSync(path.join(izlaz, 'nalazi.json'), JSON.stringify(rez, null, 1))
  return rez
}

export function ispis(rez, izlaz) {
  const r = [`Stranica ${rez.length / SIRINE.length}, širine ${SIRINE.join(' i ')} px, grešaka ${rez.reduce((s, x) => s + x.greske.length, 0)}.`]
  const nerijeseno = [...new Set(rez.filter(x => !x.kliknuto).map(x => x.adresa))]
  if (nerijeseno.length) r.push(`Nije riješeno (nema prepoznatih odgovora; zadaj --odgovor): ${nerijeseno.length} stranica.`)
  for (const x of rez) for (const g of x.greske) r.push(`${x.adresa.slice(-50)} @${x.sirina}  ${g}`)
  return [...r.slice(0, 28), ...(r.length > 28 ? [`… još ${r.length - 28}`] : []), `Snimke i nalazi.json: ${izlaz}/`].join('\n')
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const opcija = (ime, z) => { const i = args.indexOf(ime); return i < 0 ? z : args.splice(i, 2)[1] }
  const izlaz = opcija('--izlaz', '.qa-shots'), n = Number(opcija('--rijesi', 5)), stanje = opcija('--stanje'), odgovor = opcija('--odgovor'), otvori = opcija('--otvori')
  if (!args.length) { console.log('Navedi adresu ili HTML datoteku.'); process.exit(2) }
  const rez = await provjeriStranice(args, { n, izlaz, stanje, odgovor, otvori })
  console.log(ispis(rez, izlaz))
  process.exitCode = rez.some(x => x.greske.length) ? 1 : 0
}
