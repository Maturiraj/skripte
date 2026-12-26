// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { CHAPTER_LIST } from '@/app/skripte/data/hrv-components/chapters'
import chapters from '@/app/skripte/data/hrv-components/vjezbe2027.json'
import Vjezbe from '@/app/skripte/hrv/Vjezbe'
import { generateStaticParams } from '@/app/skripte/hrv/[chapter]/vjezbe/page'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  localStorage.clear()
  history.replaceState(null, '', '/')
  vi.restoreAllMocks()
})

function open(slug) {
  return render(<Vjezbe slug={slug} chapter={chapters[slug]} />)
}

describe('Hrvatski · vježbe', () => {
  it('povezuje sva 32 poglavlja i 65 zahtjeva s jedinstvenim vježbama', () => {
    expect(CHAPTER_LIST.map(c => c.slug)).toEqual(Object.keys(chapters))
    expect(generateStaticParams().map(p => p.chapter)).toEqual(CHAPTER_LIST.slice(0,28).map(c => c.slug))
    const ids = new Set()
    for (const chapter of Object.values(chapters)) {
      expect(chapter.intro.length).toBeGreaterThan(80)
      for (const t of chapter.tasks) {
        if (t.kind === 'Kataloška stavka') expect(t.hint.length).toBeGreaterThan(50)
        expect(t.q.trim()).toBeTruthy()
        expect(t.a.trim()).toBeTruthy()
        if (t.text != null) expect(chapter.texts[t.text]).toBeTruthy()
        expect(ids.has(t.id)).toBe(false)
        ids.add(t.id)
      }
    }
    expect(ids.size).toBe(206)
    expect([...ids].filter(k => /^HRV-\d\d-\d{3}$/.test(k))).toHaveLength(65)
  })

  it('nudi osam prepričanih prizora bez naslova djela u polazištu', () => {
    const scenes = Object.values(chapters).flatMap(c => c.tasks
      .filter(t => t.kind === 'Prepoznaj djelo')
      .map(t => [c.texts[t.text], t.a]))
    expect(scenes).toHaveLength(8)
    for (const [source, solution] of scenes) {
      expect(source).toMatch(/^Prepričan prizor\n\n/)
      expect(source).not.toMatch(/Ilijad|Odisej|Eneid|Samarijan|Roland|Nibelunz|Judit|Osman/)
      expect(solution.length).toBeGreaterThan(180)
    }
  })

  it('uz svih šest vježbi za Matoša i Šimića prikazuje tekst i razradu odgovora', () => {
    for (const chapter of [chapters.h29, chapters.h30]) {
      const tasks = chapter.tasks.filter(t => t.kind !== 'Primjena')
      expect(tasks).toHaveLength(3)
      for (const task of tasks) {
        expect(chapter.texts[task.text]).toContain(chapter === chapters.h29 ? 'dvocijevke' : '\nČeka\n')
        expect(task.a.length).toBeGreaterThan(200)
      }
    }
  })

  it('prati promjenu poveznice u poglavlju bez gubitka nacrta ili otkrivanja rješenja', () => {
    const link = id => {
      history.replaceState(null, '', '#' + id)
      fireEvent(window, new Event('hashchange'))
    }
    history.replaceState(null, '', '#HRV-15-001')
    open('h32')
    const answer = () => screen.getByRole('textbox')
    fireEvent.change(answer(), { target: { value: 'Prvi nacrt' } })
    fireEvent.click(screen.getByText('Provjeri odgovor'))
    link('HRV-15-002')
    expect(screen.getByRole('combobox').value).toBe('2')
    expect(screen.queryByText('Sakrij objašnjenje')).toBeNull()
    expect(answer().value).toBe('')
    fireEvent.change(answer(), { target: { value: 'Drugi nacrt' } })
    link('nepoznato')
    expect(answer().value).toBe('Drugi nacrt')
    link('HRV-15-001')
    expect(answer().value).toBe('Prvi nacrt')
    link('HRV-15-002')
    expect(answer().value).toBe('Drugi nacrt')
  })

  it('vraća posljednju vježbu i tekst te razlikuje samoprocjenu i unos', () => {
    const view=open('h31')
    fireEvent.change(screen.getByRole('combobox'), {target:{value:'1'}})
    fireEvent.change(screen.getByRole('textbox'), {target:{value:'Želim pokušati & <provjeriti>'}})
    fireEvent.click(screen.getByText('Provjeri odgovor'))
    fireEvent.click(screen.getByText('Svladano'))
    expect(screen.getByRole('progressbar').value).toBe(1)
    view.unmount()
    history.replaceState(null, '', '/')
    open('h31')
    expect(screen.getByRole('textbox').value).toBe('Želim pokušati & <provjeriti>')
    fireEvent.change(screen.getByRole('textbox'), {target:{value:''}})
    expect(screen.getByRole('progressbar').value).toBe(0)
    expect(screen.queryByText('Sakrij objašnjenje')).toBeNull()
  })

  it('otvara pitanje s tablicom prema identifikatoru i radi kad je pohrana blokirana', () => {
    history.replaceState(null, '', '#HRV-17-012')
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => { throw new Error('kvota') } })
    open('h31')
    expect(screen.getByRole('table')).toBeTruthy()
    fireEvent.change(screen.getByRole('textbox'),{target:{value:'Trećina'}})
    expect(screen.getByRole('status').textContent).toContain('nije dostupno')
    expect(screen.getByRole('textbox').value).toBe('Trećina')
  })
})
