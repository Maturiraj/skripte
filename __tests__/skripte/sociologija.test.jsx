// @vitest-environment happy-dom
import { Script } from 'node:vm'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SKRIPTE } from '@/app/skripte/data'
import { SOC_POGLAVLJA_META, ucitajPoglavlje } from '@/app/skripte/data/sociologija'
import SociologijaViewer from '@/app/skripte/wiewers/soc/SociologijaViewer'

import { rezovi } from '@/app/skripte/wiewers/soc/fontovi'

afterEach(cleanup)

describe('sociologija', () => {
  it('uzima oba fonta s hrvatskim znakovima iz aplikacije', () => {
    const urls = rezovi.map(r => r.url)
    expect(urls).toContain('/fonts/instrument-sans-normal-latin-ext.woff2')
    expect(urls).toContain('/fonts/dm-serif-display-normal-latin-ext.woff2')
    expect(urls.every(u => u.startsWith('/fonts/'))).toBe(true)
  })

  it('ima 12 poglavlja i isti popis u katalogu predmeta', () => {
    expect(SOC_POGLAVLJA_META).toHaveLength(12)
    expect(SKRIPTE.find((s) => s.id === 'soc').razine[0].poglavlja.map((p) => p.naziv))
      .toEqual(SOC_POGLAVLJA_META.map((p) => p.naslov))
  })

  it.each(SOC_POGLAVLJA_META)('$id: naslov, ispravne skripte, datum i kvizovi', async ({ id, broj, naslov }) => {
    const html = await ucitajPoglavlje(id)
    const oznaka = 'S' + String(broj).padStart(2, '0')
    expect(html.match(/<title>([^<]*)/)[1]).toContain(`${oznaka} · ${naslov}`)
    expect(html).toContain("new Date('2027-06-04T14:00:00+02:00')")
    expect(html).not.toMatch(/2026-06-|lipnja 2026|SOC-2026|your-project|Poruka primljena|discere\.app|localStorage\.getItem\('mt\.(user\.)?tier/)
    expect(new Set([...html.matchAll(/id:'(poglavlje-\d\d)'/g)].map((m) => m[1])).size).toBe(12)
    expect(html).not.toMatch(/fonts\.(googleapis|gstatic)|@import/)
    const doc = new DOMParser().parseFromString(html, 'text/html')
    expect(doc.querySelectorAll('.pojm')).toHaveLength(broj === 1 ? 70 : 0)
    expect(doc.querySelectorAll('#l1 .cmp')).toHaveLength(broj === 1 ? 1 : 0)
    expect(doc.querySelectorAll('.tab')).toHaveLength(broj === 1 ? 9 : 8)
    expect(doc.querySelectorAll('.layer')).toHaveLength(doc.querySelectorAll('.tab').length)
    if (broj !== 1) {
      expect(doc.querySelectorAll('#l1 .box-key')).toHaveLength(3)
      expect(html).not.toContain('sw(8)')
    }
    if ([3, 12].includes(broj)) {
      expect(html).toContain('https://www.enciklopedija.hr/clanak/demografska-tranzicija')
      expect(html).toContain('posttranzicijsku etapu ušla 1980-ih')
      expect(html).not.toMatch(/faza 4|4 faze demografske|fazi 4|1\.4 djece po zeni/i)
    }
    expect(html).not.toMatch(/localStorage|sessionStorage|document\.cookie/)
    expect(html).not.toMatch(/data-search="demografska tranzicija [34] faze|Hrvatska je u FAZI 3|FAZI 3 demografske/)
    const skripte = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)]
    expect(skripte.length).toBeGreaterThan(0)
    for (const [, js] of skripte) expect(() => new Script(js)).not.toThrow()
  })

  it('okvir je odvojen od aplikacije, a sprema samo napredak iz poglavlja', async () => {
    localStorage.clear()
    localStorage.setItem('soc_s08_history', '[{"p":"</script>"}]')
    localStorage.setItem('sb-tajna', 'x')
    render(<SociologijaViewer onBack={() => {}} />)
    fireEvent.click(screen.getByText('Obitelj i brak'))
    const okvir = await screen.findByTitle('Sociologija · Obitelj i brak')
    expect(okvir.getAttribute('sandbox')).not.toContain('allow-same-origin')
    const html = okvir.getAttribute('srcdoc')
    expect(html).toContain('soc_s08_history')
    expect(html).toContain('\\u003c/script>')
    expect(html).not.toContain('sb-tajna')
    const spremi = (kljuc, vrijednost, source = okvir.contentWindow) =>
      window.dispatchEvent(new MessageEvent('message', { source, data: { tip: 'soc-spremi', kljuc, vrijednost } }))
    spremi('soc_s08_cp', '[1]')
    spremi('mt.tier', 'pro')
    spremi('soc_s08_tabs', '[2]', window)
    expect(localStorage.getItem('soc_s08_cp')).toBe('[1]')
    expect(localStorage.getItem('mt.tier')).toBeNull()
    expect(localStorage.getItem('soc_s08_tabs')).toBeNull()
  })

  it('otvara poglavlje i mijenja ga na poruku iz izbornika', async () => {
    render(<SociologijaViewer onBack={() => {}} />)
    fireEvent.click(screen.getByText('Obitelj i brak'))
    const okvir = await screen.findByTitle('Sociologija · Obitelj i brak')
    const poruka = (source) => window.dispatchEvent(new MessageEvent('message', { source, data: { tip: 'soc-poglavlje', id: 'poglavlje-09' } }))
    poruka(window)
    expect(screen.queryByTitle('Sociologija · Obrazovanje i školstvo')).toBeNull()
    poruka(okvir.contentWindow)
    await waitFor(() => expect(screen.getByTitle('Sociologija · Obrazovanje i školstvo')).toBeTruthy())
  })
})
