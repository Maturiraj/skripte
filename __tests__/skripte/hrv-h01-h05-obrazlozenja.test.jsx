// @vitest-environment happy-dom
import { runInNewContext } from 'node:vm'
import { Children } from 'react'
import { expect, it, vi } from 'vitest'
import H01 from '@/app/skripte/data/hrv-components/poglavlje01'
import H02 from '@/app/skripte/data/hrv-components/poglavlje02'
import H03 from '@/app/skripte/data/hrv-components/poglavlje03'
import H04 from '@/app/skripte/data/hrv-components/poglavlje04'
import H05 from '@/app/skripte/data/hrv-components/poglavlje05'

vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

const chapters = [H01, H02, H03, H04, H05].map(
  Chapter => Children.toArray(Chapter().props.children)[0].props,
)

it.each(chapters.map(chapter => [chapter.chapterId, chapter]))(
  '%s prikazuje svih pet obrazloženja i napreduje samo na zahtjev',
  (chapterId, { bodyHtml, scriptsJs }) => {
    const template = document.createElement('template')
    template.innerHTML = bodyHtml
    const diag = template.content.querySelector('#diag')
    document.body.append(diag)

    try {
      const start = scriptsJs.indexOf('var DIAG_QUESTIONS')
      const end = scriptsJs.indexOf('\n}', scriptsJs.indexOf('function diagFinish', start)) + 2
      const track = vi.fn()
      const soundOk = vi.fn()
      const soundNg = vi.fn()
      const schedule = vi.fn()
      const { diagStart, diagAnswer, diagRestart, diagNext, questions } = runInNewContext(
        scriptsJs.slice(start, end) + '\n({ diagStart, diagAnswer, diagRestart, diagNext, questions: DIAG_QUESTIONS })',
        { document, track, soundOk, soundNg, CURRENT_CHAPTER: { code: chapterId }, setTimeout: schedule },
      )
      const feedback = diag.querySelector('#diag-feedback')
      const next = diag.querySelector('#diag-next')
      const skip = diag.querySelector('#diag-skip-answer')
      const count = diag.querySelector('#diag-cur')
      const options = () => [...diag.querySelectorAll('.diag-opt')]

      expect(questions).toHaveLength(5)
      expect(new Set(questions.map(q => q.exp)).size).toBe(5)
      diagStart()
      diagNext()
      expect(count.textContent).toBe('1')
      for (const [index, question] of questions.entries()) {
        expect(question.exp.length).toBeGreaterThan(45)
        expect(count.textContent).toBe(String(index + 1))
        expect(feedback.hidden).toBe(true)
        expect(next.hidden).toBe(true)
        expect(skip.hidden).toBe(false)
        expect(options().every(button => !button.disabled)).toBe(true)

        if (index === 0) options()[question.correct].click()
        else if (index === 1) options()[(question.correct + 1) % 4].click()
        else diagAnswer(null)

        expect(feedback.textContent).toContain(question.exp)
        expect(feedback.textContent).toContain(index === 0 ? 'Točno.' : question.opts[question.correct])
        expect(feedback.hidden).toBe(false)
        expect(next.hidden).toBe(false)
        expect(skip.hidden).toBe(true)
        expect(options().every(button => button.disabled)).toBe(true)
        expect(options()[question.correct].classList.contains('diag-correct')).toBe(true)
        expect(count.textContent).toBe(String(index + 1))
        expect(diag.dataset.state).toBe('quiz')
        const previousFeedback = feedback.textContent
        diagAnswer(question.correct)
        expect(feedback.textContent).toBe(previousFeedback)
        expect(next.textContent).toBe(index === 4 ? 'Prikaži rezultat' : 'Sljedeće pitanje')
        next.click()
      }

      expect(schedule).not.toHaveBeenCalled()
      expect(soundOk).toHaveBeenCalledTimes(1)
      expect(soundNg).toHaveBeenCalledTimes(1)
      expect(diag.dataset.state).toBe('result')
      expect(diag.querySelector('#diag-correct').textContent).toBe('1')
      expect(track.mock.calls.filter(([name]) => name === 'diag_complete')).toHaveLength(1)
      diagRestart()
      expect(diag.dataset.state).toBe('quiz')
      expect(count.textContent).toBe('1')
      expect(feedback.hidden).toBe(true)
      expect(feedback.textContent).toBe('')
      expect(next.hidden).toBe(true)
      expect(skip.hidden).toBe(false)
    } finally {
      diag.remove()
    }
  },
)
