// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Window } from 'happy-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ENG_NIZA_RAZINA } from '@/app/skripte/data/eng/niza'
import { pokreniSkriptu } from '@/app/skripte/data/eng/pokreniSkriptu'
import { ENG_VISA_RAZINA } from '@/app/skripte/data/eng/visa'
import { omoguciTipkovnicu } from '@/app/skripte/data/eng/tipkovnica'
import EngleskiViewer from '@/app/skripte/wiewers/eng/EngleskiViewer'

const push = vi.fn()
const router = { push }
vi.mock('next/navigation', () => ({ useRouter: () => router }))
// Poglavlje 05 je JSX u .js datoteci, što Vite ne prevodi. Next ga prevodi.
vi.mock('@/app/skripte/data/eng/visa/poglavlje05', () => ({ ENG_VISA_CH05: () => null }))
vi.mock('@/lib/hooks/useAuth', () => ({ useAuth: () => ({ isPaid: false }) }))

const NIZA = Object.entries(ENG_NIZA_RAZINA.chapters)
const VISA = Object.entries(ENG_VISA_RAZINA.chapters).filter(([, p]) => typeof p === 'string')

const SKRIPTA = /<script[^>]*>([\s\S]*?)<\/script>/g

// Učitava HTML u zaseban prozor i izvršava skriptu poglavlja u zatvorenom opsegu.
// izvrsi(kod) vidi iste funkcije i varijable kao inline handleri u pregledniku.
function ucitaj(html, skripta) {
  const w = new Window({ url: 'https://maturiraj.test/' })
  const kod = skripta ?? [...html.matchAll(SKRIPTA)].map((m) => m[1]).join('\n;\n')
  w.document.body.innerHTML = html.replace(SKRIPTA, '').replace(/^[\s\S]*?<body[^>]*>/, '').replace(/<\/body>[\s\S]*$/, '')
  w.scrollTo = () => {}
  w.Element.prototype.scrollIntoView = () => {}
  const okolina = {
    window: w,
    document: w.document,
    localStorage: w.localStorage,
    IntersectionObserver: class { observe() {} unobserve() {} disconnect() {} },
    requestAnimationFrame: () => 0,
    cancelAnimationFrame: () => {},
    setTimeout: () => 0,
    setInterval: () => 0,
  }
  const izvrsi = new Function(...Object.keys(okolina), kod + '\n;return (__kod) => eval(__kod)')(...Object.values(okolina))
  return { doc: w.document, izvrsi }
}

function ucitajNizu(Poglavlje) {
  const { container } = render(<Poglavlje />)
  const html = container.innerHTML
  const kod = document.querySelector('script[id^="skripta-ch"]').textContent
  cleanup()
  return ucitaj(html, kod)
}

function provjeriInterakciju({ doc, izvrsi }) {
  const kodovi = new Set()
  doc.querySelectorAll('*').forEach((el) => {
    for (const { name, value } of el.attributes) if (/^on[a-z]+$/.test(name)) kodovi.add(value)
  })
  for (const kod of kodovi) {
    expect(() => new Function('event', kod), kod).not.toThrow()
    for (const [, ime] of kod.matchAll(/(?:^|[;){\s])([a-zA-Z_]\w*)\(/g)) {
      if (['if', 'for', 'while', 'switch'].includes(ime)) continue
      expect(izvrsi('typeof ' + ime), ime + ' iz: ' + kod).toBe('function')
    }
  }

  // Svako pitanje ima točno jedan ključ.
  doc.querySelectorAll('.q-opts, .cg-opts, .rq-opts').forEach((pitanje) => {
    const tocni = [...pitanje.querySelectorAll('[onclick]')].filter((o) => /,\s*true\s*\)|'correct'/.test(o.getAttribute('onclick')))
    expect(tocni, pitanje.textContent).toHaveLength(1)
  })

  // Rješenje ne smije pisati u polju za unos.
  doc.querySelectorAll('input[placeholder]').forEach((polje) => {
    const kod = polje.getAttribute('onkeydown') || ''
    const argumenti = [...kod.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1].toLowerCase())
    expect(argumenti).not.toContain(polje.placeholder.toLowerCase())
  })

  // Vježbe u ispitnom formatu: ključ je među ponuđenima i provjera ga prihvaća.
  doc.querySelectorAll('.iv').forEach((vjezba) => {
    const stavke = [...vjezba.querySelectorAll('li[data-k]')]
    stavke.forEach((li) => { li.querySelector('select, input').value = li.dataset.k })
    izvrsi('ivProvjeri')(vjezba.querySelector('button'))
    expect(vjezba.querySelector('.iv-r').textContent).toBe(stavke.length + ' / ' + stavke.length)
  })
}

afterEach(cleanup)

describe('Engleski: poglavlja niže razine', () => {
  it.each(NIZA)('%s', (_, Poglavlje) => {
    const okno = ucitajNizu(Poglavlje)
    provjeriInterakciju(okno)

    // Točan odgovor prihvaća se i s tipografskim apostrofom i razmakom na kraju.
    const { doc, izvrsi } = okno
    doc.querySelectorAll('input.fitb, input.fitb-in').forEach((polje) => {
      const kod = polje.getAttribute('onkeydown').replace(/^if\(event\.key==='Enter'\)/, '')
      const argumenti = [...kod.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((m) => m[1].replace(/\\'/g, "'"))
      const odgovor = argumenti[2].split('|')[0]
      polje.value = odgovor.replace(/'/g, '\u2019') + ' '
      izvrsi(kod)
      const poruka = [argumenti[1], argumenti[0] + 'fb'].map((id) => doc.getElementById(id)).find((el) => el && el !== polje)
      expect(poruka.textContent, odgovor).toMatch(/✓/)
    })
  })
})

describe('Engleski: poglavlja više razine', () => {
  it.each(VISA)('%s', (id, html) => {
    const okno = ucitaj(html)
    provjeriInterakciju(okno)

    // Izbornik unutar poglavlja koristi iste naslove kao popis poglavlja.
    for (const { broj, naslov } of ENG_VISA_RAZINA.poglavlja) {
      expect(okno.doc.body.textContent, id).toContain(String(broj).padStart(2, '0') + ' · ' + naslov)
    }
    expect([...okno.doc.querySelectorAll('a[href$=".html"]')]).toEqual([])
  })

  it('A10 nudi 13 mogućnosti za svaku od osam praznina', () => {
    const { doc } = ucitaj(ENG_VISA_RAZINA.chapters['poglavlje-10'], '')
    const fields = [...doc.querySelectorAll('li[data-k] select')].slice(0, 8)
    expect(fields).toHaveLength(8)
    for (const field of fields) {
      const options = [...field.options].map(opt => opt.value).filter(Boolean)
      expect(new Set(options).size).toBe(13)
      expect(options).toContain(field.closest('li').dataset.k)
    }
  })

  it('A14 razlikuje prekratak esej od odbitka na jednome kriteriju', () => {
    const { doc } = ucitaj(ENG_VISA_RAZINA.chapters['poglavlje-14'], '')
    expect(doc.body.textContent).toMatch(/manje od 70\s*0 bodova\s*0 bodova za cijeli esej/)
    expect(doc.body.textContent).toContain('svaki ostali kriterij nosi najviše 1 bod')
  })

  it('B11 skriva transkript i daje pet pitanja s po tri odgovora', () => {
    const { doc } = ucitajNizu(ENG_NIZA_RAZINA.chapters['poglavlje-11'])
    expect(doc.getElementById('lq-a-transkript').hidden).toBe(true)
    for (let i = 1; i <= 5; i++) {
      expect(doc.getElementById('a' + i + 'e').parentElement.querySelectorAll('.rq-opt')).toHaveLength(3)
    }
  })

  it('podaci o ispitu odgovaraju katalogu', () => {
    const tekst = VISA.map(([, html]) => ucitaj(html, '').doc.body.textContent).join(' ')
    expect(tekst).not.toMatch(/180\s*–\s*200/)
    expect(tekst).not.toMatch(/40\s*% bodova/)
    expect(tekst).not.toMatch(/120 min/)
    const esej = ucitaj(ENG_VISA_RAZINA.chapters['poglavlje-13'], '').doc.querySelector('.sample-essay .se-body')
    esej.querySelectorAll('.se-label').forEach((el) => el.remove())
    const rijeci = esej.textContent.trim().split(/\s+/).length
    expect(rijeci).toBeGreaterThanOrEqual(200)
    expect(rijeci).toBeLessThanOrEqual(250)
  })
})

describe('EngleskiViewer', () => {
  beforeEach(() => push.mockClear())

  const otvori = (razina, naslov) => {
    render(<EngleskiViewer subject={{ id: 'eng' }} onBack={() => {}} />)
    fireEvent.click(screen.getAllByText(razina)[0])
    fireEvent.click(screen.getByText(naslov))
  }
  const poruka = (data, source = window) => fireEvent(window, new MessageEvent('message', { data, source, origin: window.location.origin }))

  it('otvara stranicu za kupnju iz poglavlja, ali ne i vanjsku adresu', () => {
    otvori('Niža razina', 'Present Perfect')
    poruka({ type: 'maturiraj:navigateUrl', url: 'https://primjer.test' })
    poruka({ type: 'maturiraj:navigateUrl', url: '//primjer.test' })
    expect(push).not.toHaveBeenCalled()
    poruka({ type: 'maturiraj:navigateUrl', url: '/pro' })
    expect(push).toHaveBeenCalledWith('/pro')
  })

  it('zanemaruje poruke iz drugih prozora', () => {
    otvori('Viša razina', 'Perfect vremena')
    const iframe = () => document.querySelector('iframe[srcdoc]')
    poruka({ type: 'maturiraj:backToList' }, null)
    expect(iframe()).not.toBeNull()
    poruka({ type: 'maturiraj:backToList' }, iframe().contentWindow)
    expect(iframe()).toBeNull()
  })

  it('skripta poglavlja ne ostavlja slušače i ne reagira dok učenik piše', () => {
    // happy-dom ne izvršava ubačene skripte, pa to ovdje radimo sami.
    const dodaj = vi.spyOn(document.body, 'appendChild').mockImplementationOnce((el) => { new Function(el.textContent)(); return el })
    window.__tipke = 0
    const zaustavi = pokreniSkriptu('proba', "document.addEventListener('keydown', () => { window.__tipke++ })")
    dodaj.mockRestore()
    const polje = document.body.appendChild(document.createElement('input'))

    fireEvent.keyDown(document.body, { key: '1' })
    expect(window.__tipke).toBe(1)
    fireEvent.keyDown(polje, { key: 'p' })
    expect(window.__tipke).toBe(1)

    zaustavi()
    fireEvent.keyDown(document.body, { key: '1' })
    expect(window.__tipke).toBe(1)
    polje.remove()
  })

  it('div s onclickom radi i tipkovnicom, ali samo jednom', () => {
    const el = document.body.appendChild(document.createElement('div'))
    el.setAttribute('onclick', 'otvori()')
    const klik = vi.fn()
    el.addEventListener('click', klik)
    omoguciTipkovnicu(document)
    omoguciTipkovnicu(document)
    expect(el.getAttribute('role')).toBe('button')
    fireEvent.keyDown(el, { key: 'Enter' })
    expect(klik).toHaveBeenCalledTimes(1)
    el.remove()
  })

  it('uklanja stil poglavlja pri izlasku', () => {
    const Poglavlje = ENG_NIZA_RAZINA.chapters['poglavlje-02']
    const { unmount } = render(<Poglavlje />)
    expect(document.getElementById('skripta-ch02-style')).not.toBeNull()
    unmount()
    expect(document.getElementById('skripta-ch02-style')).toBeNull()
  })
})
