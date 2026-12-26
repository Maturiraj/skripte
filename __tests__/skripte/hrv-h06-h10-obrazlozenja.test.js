// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { runInNewContext } from 'node:vm'
import { expect, it, vi } from 'vitest'
import * as feedback from '../../app/skripte/data/hrv-components/hrvDijagnostikaTeme.js'
import { katalogUrl, lektiraHtml, prviIspit } from '../../app/skripte/data/hrv-components/hrvKatalog.js'
import { SHARED_LIT_CSS } from '../../app/skripte/data/hrv-components/shared-lit-styles.js'

const chapters = process.env.HRV_TEST_CHAPTERS ?? resolve('app/skripte/data/hrv-components')

function prepareChapter(chapter) {
  const jsx = readFileSync(resolve(chapters, `poglavlje${chapter}.jsx`), 'utf8')
  function template(name) {
    const start = jsx.indexOf(`const ${name} = `)
    const [declaration] = jsx.slice(start).match(/^const [A-Z_]+ = `(?:[^\\`]|\\[\s\S])*`/)
    return runInNewContext(declaration + '\n' + name, {
      katalogUrl, lektiraHtml, prviIspit, ...feedback,
    })
  }
  const dom = document.createElement('template')
  dom.innerHTML = template('BODY_HTML')
  const diag = dom.content.querySelector('#diag')
  document.body.append(diag)

  const js = template('SCRIPTS_JS')
  const start = js.indexOf('var DIAG_QUESTIONS')
  const finish = js.indexOf('\n}', js.indexOf('function diagFinish', start)) + 2
  const track = vi.fn()
  const api = runInNewContext(js.slice(start, finish) + '\n({ DIAG_QUESTIONS, diagStart, diagAnswer, diagRestart })', {
    document, track, CURRENT_CHAPTER: { code: 'h' + chapter },
    soundOk: vi.fn(), soundNg: vi.fn(), sessionStorage,
    setTimeout,
  })
  return { diag, api, track }
}

it.each(['06', '07', '08', '09', '10'])('H%s objašnjava pet pitanja prije nastavka', chapter => {
  vi.useFakeTimers()
  const { diag, api, track } = prepareChapter(chapter)
  const style = document.createElement('style')
  style.textContent = SHARED_LIT_CSS
  document.head.append(style)
  const { DIAG_QUESTIONS, diagStart, diagAnswer, diagRestart } = api
  const find = id => diag.querySelector('#' + id)
  const options = () => [...diag.querySelectorAll('.diag-opt')]
  try {
    expect(DIAG_QUESTIONS).toHaveLength(5)
    diagStart()
    const result = find('diag-res-msg')
    const next = find('diag-next')
    const explanation = find('diag-feedback')
    const skip = find('diag-skip-answer')
    const index = find('diag-idx')
    expect(diag.dataset.state).toBe('quiz')
    expect(getComputedStyle(diag.querySelector('.diag-quiz')).display).toBe('block')
    expect(document.activeElement).toBe(find('diag-q'))

    DIAG_QUESTIONS.forEach((question, i) => {
      expect(question.exp.trim().length).toBeGreaterThan(50)
      expect(index.textContent).toBe(String(i + 1))
      expect(explanation.hidden).toBe(true)
      expect(next.hidden).toBe(true)
      expect(skip.hidden).toBe(false)

      const choices = options()
      if (i === 0) choices[(question.correct + 1) % choices.length].click()
      else if (i === 2) skip.click()
      else choices[question.correct].click()

      expect(choices[question.correct].classList.contains('diag-correct')).toBe(true)
      expect(choices.every(button => button.disabled)).toBe(true)
      if (i === 0) expect(choices[(question.correct + 1) % choices.length].classList.contains('diag-wrong')).toBe(true)
      expect(explanation.hidden).toBe(false)
      expect(explanation.textContent).toContain(question.exp)
      if (i === 0 || i === 2) expect(explanation.textContent).toContain(question.opts[question.correct])
      expect(skip.hidden).toBe(true)
      expect(document.activeElement).toBe(next)
      expect(next.textContent).toBe(i < 4 ? 'Sljedeće pitanje' : 'Prikaži rezultat')

      diagAnswer(question.correct)
      vi.advanceTimersByTime(2000)
      expect(index.textContent).toBe(String(i + 1))
      expect(diag.dataset.state).toBe('quiz')
      next.click()
    })

    expect(diag.dataset.state).toBe('result')
    expect(getComputedStyle(diag.querySelector('.diag-result')).display).toBe('block')
    expect(find('diag-correct').textContent).toBe('3')
    expect(document.activeElement).toBe(result)
    expect(track.mock.calls.filter(([event]) => event === 'diag_complete')).toHaveLength(1)

    diagRestart()
    expect(diag.dataset.state).toBe('quiz')
    expect(index.textContent).toBe('1')
    expect(explanation.hidden).toBe(true)
    expect(explanation.textContent).toBe('')
    expect(next.hidden).toBe(true)
    expect(options().every(button => !button.disabled)).toBe(true)
  } finally {
    style.remove()
    diag.remove()
    vi.useRealTimers()
  }
})
