// @vitest-environment happy-dom
import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { aiAsk, FEEDBACK_EMAIL, MATURA_HRV, safeHtml, submitFeedback, syncTier } from '@/app/skripte/data/hrv-components/hrvRuntime'

const props = vi.hoisted(() => ({ zadnji: null }))
vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({
  default: (p) => { props.zadnji = p; return null },
}))

vi.mock('@/lib/hooks/useAuth', () => ({
  useAuth: () => ({ userTier: 'free', planResolved: true, planError: false }),
}))

const MODULI = import.meta.glob('/app/skripte/data/hrv-components/poglavlje??.jsx')
const ESEJ_2027 = ['d03', 'd07', 'd09', 'd11', 'd18', 'd20']

beforeEach(() => localStorage.clear())
afterEach(() => { cleanup(); vi.unstubAllGlobals(); document.body.innerHTML = '' })

describe('poglavlja iz hrvatskoga', () => {
  it('ima ih 28', () => expect(Object.keys(MODULI)).toHaveLength(28))

  it.each(Object.entries(MODULI))('%s', async (_putanja, ucitaj) => {
    const Poglavlje = (await ucitaj()).default
    render(<Poglavlje />)
    const { bodyHtml, scriptsJs } = props.zadnji

    // Skripta mora biti ispravan JavaScript.
    expect(() => new Function(scriptsJs)).not.toThrow()
    expect(scriptsJs).not.toMatch(/api\.anthropic\.com|your-project|SUPABASE_(URL|ANON_KEY)|toggleTier|aiToggleProMode|Pretplata u izradi/)
    expect(scriptsJs).toContain('window.__mtSubmitFeedback(ev)')
    expect(scriptsJs).toContain("window.location.href = '/pretplata'")

    // Zvjezdica označava točno šest djela za esej 2027.
    document.body.innerHTML = bodyHtml
    const zvjezdice = [...document.querySelectorAll('.sb-item[data-star]')]
    expect(zvjezdice.map((a) => a.dataset.code).sort()).toEqual(ESEJ_2027)
    expect(zvjezdice.every((a) => a.dataset.star === '2027')).toBe(true)
  }, 30000)
})

it('H27 uči propisanu duljinu i trajanje eseja', async () => {
  const Poglavlje = (await MODULI['/app/skripte/data/hrv-components/poglavlje27.jsx']()).default
  render(<Poglavlje />)
  const sve = props.zadnji.bodyHtml + props.zadnji.scriptsJs
  expect(sve).toContain('najmanje 440 riječi')
  expect(sve).toContain('wsSetTimer(9600)')
  expect(sve).not.toMatch(/350[-–]450|380[-–]430|sadržaj 40%/i)
})

describe('hrvRuntime', () => {
  const sse = (...dijelovi) => dijelovi
    .map((text) => 'data: ' + JSON.stringify({ type: 'content_block_delta', delta: { text } }) + '\n\n').join('')

  it('šalje pitanje na /api/ai i spaja odgovor', async () => {
    const fetchMock = vi.fn(async () => new Response(sse('Dobar ', 'dan')))
    vi.stubGlobal('fetch', fetchMock)
    expect(await aiAsk({ system: 's', content: 'x'.repeat(4500) })).toBe('Dobar dan')
    const [url, init] = fetchMock.mock.calls[0]
    const body = JSON.parse(init.body)
    expect(url).toBe('/api/ai')
    expect(body.mode).toBe('profesor')
    expect(body.messages.map((m) => m.content.length)).toEqual([4000, 500])
  })

  it.each([[401, /Prijavi se/], [403, /Pro/], [429, /Pričekaj/], [503, /nije dostupan/]])('status %i daje jasnu poruku', async (status, poruka) => {
    vi.stubGlobal('fetch', async () => new Response('{}', { status }))
    await expect(aiAsk({ system: 's', content: 'x' })).rejects.toThrow(poruka)
  })

  it('propušta samo dopuštene oznake', () => {
    expect(safeHtml('<strong>a</strong>\n<img src=x onerror="b">')).toBe('<strong>a</strong><br>&lt;img src=x onerror=&quot;b&quot;&gt;')
  })

  it('prijava greške ne tvrdi da je poruka poslana', () => {
    document.body.innerHTML = '<textarea id="fb-message"></textarea><div id="fb-msg"></div>'
    submitFeedback(null, 'H01')
    expect(document.getElementById('fb-msg').textContent).toMatch(/barem 3 znaka/)
    vi.stubGlobal('location', { href: 'https://maturiraj.test/' })
    document.getElementById('fb-message').value = 'Greška u datumu'
    submitFeedback(null, 'H01')
    expect(window.location.href).toContain('mailto:' + FEEDBACK_EMAIL)
    expect(decodeURIComponent(window.location.href)).toContain('Greška u datumu')
    expect(document.getElementById('fb-msg').textContent).not.toMatch(/primljen|primili/i)
  })

  it('plan iz računa prepisuje lokalnu vrijednost', () => {
    localStorage.setItem('mt.pro_mode', 'pro')
    expect(syncTier('free')).toBe('free')
    expect(localStorage.getItem('mt.pro_mode')).toBe('free')
    expect(syncTier('starter')).toBe('standard')
    expect(localStorage.getItem('mt.user.tier')).toBe('standard')
  })

  it('greška u applyTier ne ruši stranicu', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    window.applyTier = () => { throw new Error('x') }
    expect(syncTier('pro')).toBe('pro')
    delete window.applyTier
  })

  it('ChapterWrapper izlaže async funkcije i track() prije skripte poglavlja', async () => {
    const { default: Wrapper } = await vi.importActual('@/app/skripte/data/hrv-components/ChapterWrapper')
    render(<Wrapper chapterId="H20" bodyHtml="<p>x</p>" stylesCss="" scriptsJs={'async function aiAsk(){}\nfunction b(){}'} />)
    const skripta = [...document.querySelectorAll('script')].map((s) => s.textContent).find((s) => s.includes('aiAsk'))
    expect(skripta.indexOf('window.aiAsk=aiAsk;')).toBeGreaterThan(-1)
    expect(skripta.indexOf('window.aiAsk=aiAsk;')).toBeLessThan(skripta.indexOf('}catch(__chapterRuntimeErr)'))
    expect(typeof window.track).toBe('function')
  })

  it('datumi mature su 16. i 17. lipnja 2027.', () => {
    expect([MATURA_HRV.dan1, MATURA_HRV.dan2].map((d) => d.slice(0, 10))).toEqual(['2027-06-16', '2027-06-17'])
  })
})
