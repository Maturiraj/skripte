// @vitest-environment happy-dom
import { Script } from 'node:vm'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SKRIPTE } from '@/app/skripte/data'
import { SOC_POGLAVLJA_META, ucitajPoglavlje } from '@/app/skripte/data/sociologija'
import SociologijaViewer from '@/app/skripte/wiewers/soc/SociologijaViewer'

afterEach(cleanup)

describe('sociologija', () => {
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
    const skripte = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)]
    expect(skripte.length).toBeGreaterThan(0)
    for (const [, js] of skripte) expect(() => new Script(js)).not.toThrow()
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
