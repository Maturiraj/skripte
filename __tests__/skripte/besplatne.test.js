import { readFileSync, readdirSync } from 'node:fs'
import { Script } from 'node:vm'
import { expect, it } from 'vitest'

const read = file => readFileSync('app/skripte/' + file, 'utf8')
it('poglavlja i zajednički čitač nemaju probne pretplate ni zaključane vježbe', () => {
  const sources = ['hrv/page.jsx', 'wiewers/hrv/HrvatskiViewer.jsx', 'data/hrv-components/ChapterWrapper.jsx']
  for (const dir of ['data/hrv-components','data/eng/visa','data/eng/niza','data/mat/visa','data/mat/niza']) {
    for (const name of readdirSync('app/skripte/' + dir)) {
      if (/\.jsx?$/.test(name)) sources.push(dir + '/' + name)
    }
  }
  for (const file of sources) {
    const source = read(file)
    expect(/pro-gate|setTier\(|Free trial|7 dana besplatno|(?:30|200) (?:poruka|msg)\/dan|Dostupno uz Standard plan|aiToggleProMode|_maybeShowQuizPaywall/i.test(source), file).toBe(false)
  }
})
it('prvo poglavlje hrvatskog sadrži uparivanje i puni kviz', () => {
  const source = read('data/hrv-components/poglavlje01.jsx')
  expect(source.includes('id="mg-board"')).toBe(true)
  expect(source.includes('FC_FREE_LIMIT')).toBe(false)
  expect(source.includes('QZ_FREE_LIMIT')).toBe(false)
  const next = source.match(/function qzNext\(\)\{[\s\S]*?\n\}/)[0]
  const state = {idx:4}
  new Script(next + ';qzNext()').runInNewContext({ qzState:state, QUIZ:Array(10), qzRender() {} })
  expect(state.idx).toBe(5)
})
