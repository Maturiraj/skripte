import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { SOC_PRVI_ROK, SOC_RAZINA } from '@/app/skripte/data/sociologija'

const ids = SOC_RAZINA.poglavlja.map((p) => p.id)

describe('sociologija', () => {
  it('ima 12 poglavlja i jedan datum prvog roka', () => {
    expect(ids).toHaveLength(12)
    expect(SOC_PRVI_ROK.datum).toBe('2027-06-04')
  })

  it.each(ids)('%s se učitava i nema zabranjenog sadržaja', async (id) => {
    const html = await SOC_RAZINA.chapters[id]
    for (const bad of ['€', 'discere', 'maturiraj', 'supabase', 'fetch(', 'api.anthropic', 'ai-profesor', 'fonts.googleapis', '2027-06-04', 'lipnja 2026']) {
      expect(html.toLowerCase()).not.toContain(bad)
    }
    const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
    expect(scripts.length).toBeGreaterThan(0)
    for (const [, code] of scripts) expect(() => new Function(code)).not.toThrow()
  })

  it('zajednička tablica i pojmovnik postoje samo u S01', async () => {
    for (const id of ids) {
      const html = await SOC_RAZINA.chapters[id]
      expect(html.includes('Tri perspektive — dolazi')).toBe(id === 'poglavlje-01')
      expect(html.includes('id="pojm-grid"')).toBe(id === 'poglavlje-01')
    }
  })

  it('popis ne uvozi tekst poglavlja', () => {
    const dir = join(process.cwd(), 'app/skripte/data/sociologija')
    expect(readFileSync(join(dir, 'meta.js'), 'utf8')).not.toContain('import')
    expect(readFileSync(join(dir, 'index.js'), 'utf8')).not.toMatch(/^import .*poglavlje/m)
  })
})
