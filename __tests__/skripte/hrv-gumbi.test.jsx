// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, render, waitFor } from '@testing-library/react'
import ChapterWrapper from '@/app/skripte/data/hrv-components/ChapterWrapper'

vi.mock('@/lib/hooks/useAuth', () => ({ useAuth: () => ({ userTier: 'pro', planResolved: true, planError: null }) }))
afterEach(() => { cleanup(); vi.restoreAllMocks(); delete window.pitajProbno; delete window.obicnaProba })

it('gumb može pozvati i async funkciju poglavlja', async () => {
  // happy-dom ne pokreće umetnute skripte, pa pokrećemo točno onaj tekst koji ChapterWrapper umetne.
  const dodaj = document.body.appendChild.bind(document.body)
  let tekst = ''
  vi.spyOn(document.body, 'appendChild').mockImplementation(el => {
    if (el.tagName === 'SCRIPT') { tekst += el.textContent; return el }
    return dodaj(el)
  })
  render(<ChapterWrapper chapterId="h20" bodyHtml="<p>Proba</p>" cssStyles="" scriptsJs={'async function pitajProbno(){return 7}\nfunction obicnaProba(){return 8}'} />)
  await waitFor(() => expect(tekst).toContain('pitajProbno'))
  try { new Function(tekst)() } catch { /* ostatak zajedničke skripte treba cijelo poglavlje */ }
  expect(await window.pitajProbno()).toBe(7)
  expect(window.obicnaProba()).toBe(8)
})
