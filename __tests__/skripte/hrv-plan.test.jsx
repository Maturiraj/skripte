// @vitest-environment happy-dom
import { readFileSync, readdirSync } from 'node:fs'
import { act, cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ChapterWrapper from '@/app/skripte/data/hrv-components/ChapterWrapper'
import { posaljiPrijavu, postaviPlan, skriptaPlan } from '@/app/skripte/data/hrv-components/racun'

const auth = vi.hoisted(() => ({ value: {} }))
vi.mock('@/lib/hooks/useAuth', () => ({ useAuth: () => auth.value }))

const DIR = 'app/skripte/data/hrv-components/'
const poglavlja = readdirSync(DIR).filter((f) => /^poglavlje\d\d\.jsx$/.test(f))

beforeEach(() => { localStorage.clear(); delete window.__mtPlan })
afterEach(() => { cleanup(); vi.useRealTimers() })

describe('plan u skriptama iz hrvatskoga', () => {
  it('dolazi iz računa, a ne iz preglednika', () => {
    localStorage.setItem('mt.user.tier', 'pro')
    localStorage.setItem('mt.pro_mode', 'pro')
    expect(postaviPlan('free')).toBe('free')
    expect(window.__mtPlan).toBe('free')
    expect(localStorage.getItem('mt.user.tier')).toBeNull()
    expect(skriptaPlan('starter')).toBe('standard')
    expect(skriptaPlan('pro')).toBe('pro')
    expect(skriptaPlan(undefined)).toBe('free')
  })

  it('omotač prenosi plan i ostaje na besplatnom kad provjera ne uspije', () => {
    const el = <ChapterWrapper chapterId="H05" bodyHtml="<p>x</p>" stylesCss="" scriptsJs="" />
    auth.value = { userTier: 'pro', planResolved: false, planError: false }
    const { rerender } = render(el)
    expect(window.__mtPlan).toBe('free')
    auth.value = { userTier: 'pro', planResolved: true, planError: false }
    rerender(<ChapterWrapper chapterId="H05" bodyHtml="<p>x</p>" stylesCss="" scriptsJs="" />)
    expect(window.__mtPlan).toBe('pro')
    auth.value = { userTier: 'pro', planResolved: true, planError: true }
    rerender(<ChapterWrapper chapterId="H05" bodyHtml="<p>y</p>" stylesCss="" scriptsJs="" />)
    expect(window.__mtPlan).toBe('free')
  })

  it('ne briše stanje poglavlja kad stigne plan', () => {
    vi.useFakeTimers()
    const el = () => <ChapterWrapper chapterId="H05" bodyHtml="<p id='kartica'>x</p>" stylesCss="" scriptsJs="" />
    auth.value = { userTier: 'free', planResolved: false, planError: false }
    const { rerender } = render(el())
    const kartica = document.getElementById('kartica')
    kartica.dataset.otvorena = '1'
    act(() => vi.advanceTimersByTime(2600))
    auth.value = { userTier: 'pro', planResolved: true, planError: false }
    rerender(el())
    expect(document.getElementById('kartica')).toBe(kartica)
    expect(kartica.dataset.otvorena).toBe('1')
  })

  it('pokreće poglavlje i kad se plan dugo ne razriješi', () => {
    vi.useFakeTimers()
    auth.value = { userTier: 'free', planResolved: false, planError: false }
    const skripta = () => [...document.querySelectorAll('script')].some((s) => s.textContent.includes('oznakaH05'))
    render(<ChapterWrapper chapterId="H05" bodyHtml="<p>x</p>" stylesCss="" scriptsJs="var oznakaH05=1;" />)
    expect(skripta()).toBe(false)
    act(() => vi.advanceTimersByTime(2600))
    expect(skripta()).toBe(true)
  })

  it.each(poglavlja)('%s ne nudi otključavanje iz preglednika', (file) => {
    const source = readFileSync(DIR + file, 'utf8')
    expect(source).not.toMatch(/mt\.(user\.)?tier|mt\.(hrv\.)?pro_mode|toggleTier|setTier|Mock: postavljen/)
    expect(source).not.toContain('Poruka primljena')
  })
})

describe('prijava greške', () => {
  it('ne tvrdi da je poruka poslana', () => {
    document.body.innerHTML = '<div id="fb-msg"></div><textarea id="fb-message"></textarea><input id="fb-email">'
    const poruka = document.getElementById('fb-message')
    poruka.value = 'a'
    posaljiPrijavu(null, 'H05')
    expect(document.getElementById('fb-msg').className).toContain('error')
    poruka.value = 'Krivi datum u 2. odlomku'
    posaljiPrijavu(null, 'H05')
    expect(document.getElementById('fb-msg').textContent).toContain('programa za e-poštu')
  })
})

it('popis poglavlja ne prikazuje izmišljene korisnike ni brojke', () => {
  const page = readFileSync('app/skripte/hrv/page.jsx', 'utf8')
  expect(page).not.toMatch(/RECENT_ACTIVITY|liveCount|Marko T\.|12\.847|devMode/)
})
