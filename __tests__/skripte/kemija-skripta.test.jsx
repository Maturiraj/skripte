// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import KemijaViewer from '@/app/skripte/wiewers/kem/KemijaViewer'
import { SKRIPTE } from '@/app/skripte/data'
import { chemistryModules } from '@/app/skripte/data/kem/modules'
import { KEM_POGLAVLJA_META, PRVI_ROK_2027 } from '@/app/skripte/data/kem/skripta/meta'
import { loadPoglavlje } from '@/app/skripte/data/kem/skripta/load'

afterEach(cleanup)

const subject = SKRIPTE.find((s) => s.id === 'kem')
const source = (path) => readFileSync(new URL('../../app/skripte/' + path, import.meta.url), 'utf8')

describe('Kemija — skripta po poglavljima', () => {
  it('ima K01–K20 redom i isti popis u katalogu', () => {
    const oznake = Array.from({ length: 20 }, (_, i) => `K${String(i + 1).padStart(2, '0')}`)
    expect(KEM_POGLAVLJA_META.map((p) => p.oznaka)).toEqual(oznake)
    expect(subject.razine[0].poglavlja.map((p) => p.naziv)).toEqual(KEM_POGLAVLJA_META.map((p) => p.naslov))
  })

  it.each(KEM_POGLAVLJA_META.map((p) => [p.oznaka, p]))('%s je čist i sintaktički ispravan', async (_, meta) => {
    const html = await loadPoglavlje(meta.id)
    expect(html).toContain(`<title>Kemija · ${meta.oznaka} · ${meta.naslov}</title>`)
    expect(html).not.toMatch(/€|discere|maturiraj\.hr|supabase|fetch\(|api\.anthropic|fonts\.googleapis|askAI|toastSoon|Standard\+|\uFFFD/i)
    expect(html).not.toMatch(/<a [^>]*href="(?!#)|class="sidebar"|class="ai-hook|class="cta"/)
    // Svaki pozvani element koji skripta bez provjere mijenja mora i postojati.
    expect(html).not.toMatch(/getElementById\('(?:sidebar|overlay|prog-bar|prog-pct|score-ai-slot)'\)/)

    const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1])
    expect(scripts.length).toBeGreaterThan(0)
    for (const script of scripts) expect(() => new Function(script)).not.toThrow()
    const handlers = [...html.matchAll(/\son\w+="(\w+)\(/g)].map((m) => m[1])
    for (const name of new Set(handlers)) expect(scripts.join('\n')).toContain(`function ${name}(`)
  })

  it('popis ne uvozi tekst poglavlja', () => {
    for (const file of ['data.js', 'data/kem/skripta/meta.js', 'wiewers/kem/KemijaViewer.jsx']) {
      expect(source(file)).not.toMatch(/(?:from\s+|import\(\s*)['"][^'"]*poglavlje\d\d/)
    }
    expect(source('data/kem/skripta/load.js')).not.toMatch(/^import /m)
  })

  it('čuva ispravke iz uvoza', async () => {
    expect(await loadPoglavlje('poglavlje01')).not.toContain('Thompson')
    expect(await loadPoglavlje('poglavlje18')).toContain('K₂Cr₂O₇')
    expect(await loadPoglavlje('poglavlje09')).not.toMatch(/0,6995|70,0 %/)
    expect(await loadPoglavlje('poglavlje14')).not.toContain('5× kiseliji')
  })

  it('otvara poglavlje u izoliranom okviru i vraća se na popis', async () => {
    render(<KemijaViewer subject={subject} onBack={() => {}} />)
    expect(screen.getByRole('heading', { name: 'Skripta po poglavljima' })).toBeTruthy()
    expect(screen.getByText(new RegExp(PRVI_ROK_2027.replaceAll('.', '\\.')))).toBeTruthy()

    expect(screen.getByRole('link', { name: /Ispitni katalog 2027/ }).getAttribute('href')).toContain('KEM-2027.pdf')

    fireEvent.click(screen.getByRole('button', { name: /K09/ }))
    const frame = await screen.findByTitle('Kemija · Mol i Avogadrova konstanta')
    expect(frame.getAttribute('sandbox')).toBe('allow-scripts allow-forms allow-modals')
    expect(frame.getAttribute('srcdoc')).toBe(await loadPoglavlje('poglavlje09'))

    fireEvent.click(screen.getByRole('button', { name: /popis poglavlja/ }))
    expect(screen.getByRole('button', { name: /K20/ })).toBeTruthy()
  })

  it('ne najavljuje kao „uskoro” teme koje poglavlja pokrivaju', () => {
    const najave = chemistryModules.filter((m) => !m._chapters).flatMap((m) => m.chapterMetas.map((c) => c.slug))
    for (const slug of ['mol-i-molarna-masa', 'stehiometrija', 'otopine', 'ph-skala', 'redoks-reakcije', 'ugljikovodici', 'karboksilne-kiseline', 'proteini']) {
      expect(najave).not.toContain(slug)
    }
    expect(najave).toContain('plinovi')
    expect(chemistryModules[0].slug).toBe('temelji-kemije')
  })
})
