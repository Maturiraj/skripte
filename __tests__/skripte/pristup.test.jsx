import { readdirSync } from 'node:fs'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import Page from '@/app/skripte/page.js?lang.jsx'
import { Register } from '@/app/skripte/access'
import Reader from '@/app/skripte/Reader'
import { pristupPredmetu, objavljeniPredmeti } from '@/app/skripte/pristup'

const session = vi.hoisted(() => ({ user: null }))
vi.mock('@/lib/supabase/server', () => ({ createClient: async () => ({ auth: { getUser: async () => ({ data: session }) } }) }))
vi.mock('@/app/skripte/Reader', () => ({ default: () => null }))

const page = (sub, chapter) => Page({ searchParams: Promise.resolve({ sub, ...(chapter && { level: chapter.level, chapter: chapter.id }) }) })
const dijelovi = (view) => view.props.children.flat().filter(Boolean)
const predmeti = readdirSync('app/skripte/pristup').map((f) => f.match(/^([a-z]{3})\.js$/)?.[1]).filter(Boolean)

beforeEach(() => { session.user = null })

it('popis sadrži hrvatski i samo predmete s datotekom pristupa', async () => {
  expect((await objavljeniPredmeti()).map((s) => s.id).sort()).toEqual(['hrv', ...predmeti].sort())
  expect(await pristupPredmetu('bio')).toBe(null)
  expect(await pristupPredmetu('index')).toBe(null)
})

describe.each(predmeti)('%s', (sub) => {
  it('gost čita cijelo prvo poglavlje, a ostala traže račun', async () => {
    const { poglavlja, prvo, ucitajPrvo } = await pristupPredmetu(sub)
    expect(new Set(poglavlja.map((p) => `${p.level}/${p.id}`)).size).toBe(poglavlja.length)
    const otvoreno = await ucitajPrvo()
    expect(otvoreno.html?.length > 5000 || otvoreno.poglavlje?.slug === prvo.id || otvoreno.lekcija?.id === prvo.id).toBe(true)

    const sadrzaj = dijelovi(await page(sub, prvo)).find((d) => d.props?.meta === prvo)
    expect(sadrzaj.props.html).toBe(otvoreno.html)
    expect(sadrzaj.props.poglavlje).toBe(otvoreno.poglavlje)

    for (const zakljucano of poglavlja.filter((p) => p !== prvo)) {
      const view = dijelovi(await page(sub, zakljucano))
      expect(view.some((d) => d.props?.meta)).toBe(false)
      const poziv = view.find((d) => d.type === Register)
      expect(poziv.props.path).toContain('chapter=' + zakljucano.id)
    }
  })

  it.each(['free', 'starter', 'pro'])('račun %s čita svako poglavlje', async (tier) => {
    session.user = { id: 'test', tier }
    const { poglavlja } = await pristupPredmetu(sub)
    for (const p of poglavlja) {
      const view = await page(sub, p)
      expect(view.type).toBe(Reader)
      expect(view.props).toMatchObject({ initialSubject: sub, chapter: p.id })
    }
  })
})
