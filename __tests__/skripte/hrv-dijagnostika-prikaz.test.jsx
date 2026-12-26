// @vitest-environment happy-dom
import { runInNewContext } from 'node:vm'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'
import H06 from '@/app/skripte/data/hrv-components/poglavlje06'
import H07 from '@/app/skripte/data/hrv-components/poglavlje07'
import H08 from '@/app/skripte/data/hrv-components/poglavlje08'

const wrapper = vi.hoisted(() => ({ props: null }))
vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({
  default: props => {
    wrapper.props = props
    return null
  },
}))

it.each([['H06', H06], ['H07', H07], ['H08', H08]])(
  '%s prikazuje uvod, pitanja i rezultat dijagnostike prema stanju',
  (_name, Chapter) => {
    renderToStaticMarkup(<Chapter />)
    const { bodyHtml, stylesCss, scriptsJs } = wrapper.props
    const style = document.createElement('style')
    style.textContent = stylesCss
    const template = document.createElement('template')
    template.innerHTML = bodyHtml
    const diag = template.content.querySelector('#diag')
    document.head.append(style)
    document.body.append(diag)

    try {
      const intro = diag.querySelector('.diag-intro')
      const question = diag.querySelector('#diag-opts').closest('.diag-question')
      const result = diag.querySelector('.diag-result')
      const panels = [intro, question, result]
      const visible = () => panels.map(panel => !panel.hidden && getComputedStyle(panel).display !== 'none')

      const start = scriptsJs.indexOf('var DIAG_QUESTIONS')
      const end = scriptsJs.indexOf('\n}', scriptsJs.indexOf('function diagFinish', start)) + 2
      const { diagStart, diagAnswer, diagRestart, diagSkip } = runInNewContext(
        scriptsJs.slice(start, end) + '\n({ diagStart, diagAnswer, diagRestart, diagSkip })',
        {
          document,
          track: vi.fn(),
          CURRENT_CHAPTER: { code: _name },
          sessionStorage: { setItem: vi.fn() },
        },
      )

      expect(visible()).toEqual([true, false, false])
      diagStart()
      expect(visible()).toEqual([false, true, false])
      expect(question.querySelectorAll('button.diag-opt')).toHaveLength(4)
      const skipAnswer = () => {
        diagAnswer(null)
        const next = question.querySelector('#diag-next')
        if (next) {
          expect(next.hidden).toBe(false)
          expect(question.querySelector('#diag-feedback').textContent).toBeTruthy()
          next.click()
        }
      }
      skipAnswer()
      expect(question.querySelector('#diag-idx').textContent).toBe('2')
      for (let remaining = 4; remaining > 0; remaining--) skipAnswer()
      expect(visible()).toEqual([false, false, true])
      diagRestart()
      expect(visible()).toEqual([false, true, false])
      diagSkip()
      expect(getComputedStyle(diag).display).toBe('none')
    } finally {
      style.remove()
      diag.remove()
    }
  },
)
