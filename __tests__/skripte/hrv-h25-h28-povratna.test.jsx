// @vitest-environment happy-dom
import { runInNewContext } from 'node:vm'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'
import H25 from '@/app/skripte/data/hrv-components/poglavlje25'
import H26 from '@/app/skripte/data/hrv-components/poglavlje26'
import H27 from '@/app/skripte/data/hrv-components/poglavlje27'
import H28 from '@/app/skripte/data/hrv-components/poglavlje28'

const wrapper = vi.hoisted(() => ({ props: null }))
vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({
  default: props => {
    wrapper.props = props
    return null
  },
}))

it.each([[25, H25], [26, H26], [27, H27], [28, H28]])(
  'H%i drži objašnjenje na zaslonu do ručnog prelaska i čuva ključ pri miješanju',
  (chapter, Chapter) => {
    renderToStaticMarkup(<Chapter />)
    const { bodyHtml, scriptsJs } = wrapper.props
    const template = document.createElement('template')
    template.innerHTML = bodyHtml
    const diag = template.content.querySelector('#diag0')
    document.body.append(diag)

    try {
      const bank = scriptsJs.match(/^const DIAG0_Q=\[[\s\S]*?^\];/m)[0]
      const start = scriptsJs.indexOf('let d0idx=0,d0score=0;')
      const end = scriptsJs.indexOf('\n', scriptsJs.indexOf('function diag0Reset()', start))
      const schedule = vi.fn()
      const sw = vi.fn()
      const { questions, diag0Start, diag0Reset } = runInNewContext(
        bank + '\n' + scriptsJs.slice(start, end) + '\n({ questions: DIAG0_Q, diag0Start, diag0Reset })',
        {
          document,
          setTimeout: schedule,
          sw,
          Math: { random: () => 0, round: Math.round },
        },
      )
      const counter = diag.querySelector('#d0num')
      const score = diag.querySelector('#d0correct')
      const options = () => [...diag.querySelectorAll('#d0opts .diag-opt')]
      const next = () => diag.querySelector('#d0opts .nb-btn')
      const feedback = () => diag.querySelector('[role="status"]')
      const snapshot = JSON.stringify(questions)

      const intro = diag.querySelector('.diag-intro-desc')
      expect(intro.textContent).toContain(questions.length + ' pitanja')
      expect(intro.textContent).toContain('pročitati objašnjenje prije nastavka')
      expect(counter.textContent).toBe(`Pitanje 1 / ${questions.length}`)
      diag0Start()
      for (const [i, question] of questions.entries()) {
        const last = i === questions.length - 1
        const optionsAtStart = options()
        const correct = optionsAtStart.findIndex(option => option.textContent === question.o[question.t])
        expect(correct).toBe(chapter >= 27 && question.o.length === 2 ? 1 - question.t : question.t)
        expect(next()).toBeNull()
        expect(feedback().textContent).toBe('')
        expect(question.e).toBeTruthy()

        const chosen = optionsAtStart[i === 0 ? (correct + 1) % optionsAtStart.length : correct]
        chosen.click()
        expect(optionsAtStart[correct].classList.contains('correct')).toBe(true)
        expect(chosen.classList.contains('wrong')).toBe(i === 0)
        expect(optionsAtStart.every(option => option.disabled)).toBe(true)
        expect(feedback().textContent).toContain(question.e)
        expect(feedback().textContent).toContain(i === 0 ? question.o[question.t] : 'Točno.')
        expect(score.textContent).toBe(i + ' točno')
        expect(counter.textContent).toBe(`Pitanje ${i + 1} / ${questions.length}`)
        expect(diag.dataset.state).toBe('quiz')
        chosen.onclick()
        expect(score.textContent).toBe(i + ' točno')

        const previousButton = next()
        expect(previousButton.textContent).toBe(last ? 'Prikaži rezultat' : 'Sljedeće pitanje')
        previousButton.click()
        previousButton.onclick()
      }

      expect(schedule).not.toHaveBeenCalled()
      expect(diag.dataset.state).toBe('result')
      expect(diag.querySelector('#d0rtitle').textContent).toContain(`${questions.length - 1} / ${questions.length}`)
      diag.querySelector('#d0rbtn').click()
      expect(sw).toHaveBeenCalledOnce()
      diag0Reset()
      expect(diag.dataset.state).toBe('intro')
      diag0Start()
      expect(score.textContent).toBe('0 točno')
      expect(feedback().textContent).toBe('')
      expect(next()).toBeNull()
      expect(JSON.stringify(questions)).toBe(snapshot)
    } finally {
      diag.remove()
    }
  },
)
