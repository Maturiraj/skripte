// @vitest-environment happy-dom
import { runInNewContext } from 'node:vm'
import { expect, it, vi } from 'vitest'
import H24 from '@/app/skripte/data/hrv-components/poglavlje24'

vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

it('H24 nudi sva tri narječja, obrazlaže odgovor i svaki primjer boduje samo jednom', () => {
  const { scriptsJs } = H24().props
  const src = scriptsJs.slice(scriptsJs.indexOf('const IP_PRIMJERI'), scriptsJs.indexOf('// Auto-init when Tab 5'))
  const root = document.createElement('div')
  root.innerHTML = '<div id="ip-exercise"></div><div id="ip-result"></div><button class="rc-opt" id="other"></button>'
  const scope = { getElementById: id => root.querySelector('#' + id), querySelectorAll: s => root.querySelectorAll(s) }
  const game = runInNewContext(src + '\n;({ipRender,ipAnswer,ipNext,ipReset,IP_PRIMJERI})', {document:scope})
  const labels = {kajkavski:'Kajkavski',cakavski:'Čakavski',stokavski:'Štokavski'}
  expect(new Set(game.IP_PRIMJERI.map(e => e.name)).size).toBe(25)
  game.ipRender()
  for (const [i, item] of game.IP_PRIMJERI.entries()) {
    const buttons = [...root.querySelectorAll('#ip-exercise button[data-key]')]
    expect(buttons.map(b=>b.dataset.key)).toEqual(Object.keys(labels))
    const button = buttons[i ? i % 3 : 1]
    expect(item.key).toBe(Object.keys(labels)[i%3])
    game.ipAnswer(button.dataset.key, button)
    game.ipAnswer(item.key, button)
    expect(scope.getElementById('ip-feedback').textContent).toContain(labels[item.key])
    expect(root.querySelector('.rc-fb-exp').textContent).toBe(item.context)
    expect(root.querySelector('.rc-correct').dataset.key).toBe(item.key)
    expect(buttons.every(b=>b.disabled)).toBe(true)
    game.ipNext()
  }
  expect(scope.getElementById('ip-result').textContent).toContain('24 / 25')
  expect(scope.getElementById('other').disabled).toBe(false)
  game.ipReset()
  expect(root.querySelector('.rc-score').textContent).toContain('0 / 0')
})
