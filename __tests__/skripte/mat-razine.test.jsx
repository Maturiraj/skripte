// @vitest-environment happy-dom
import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import MatChapterViewer from '@/components/MatChapterViewer'
import { useMatProgress } from '@/hooks/useMatProgress'

const save = vi.hoisted(() => vi.fn())
vi.mock('@/hooks/useMatProgress', () => ({
  useMatProgress: vi.fn(() => ({progress: 80, saveProgress: save})),
}))
vi.mock('next/navigation', () => ({useRouter: () => ({})}))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

it.each([['niza','B',null,0],['visa','A','p01',1]])(
  'Matematika %s · odvojene oznake i napredak',
  (level, letter, expectedId, writes) => {
    const {getByTitle} = render(<MatChapterViewer level={level} chapterId="p01" htmlContent="<p>Kviz</p>" />)
    const frame = getByTitle('MAT-'+letter+' · p01')
    expect(useMatProgress).toHaveBeenCalledWith(expectedId)
    window.dispatchEvent(new MessageEvent('message', {
      source: frame.contentWindow, data: {type: 'maturiraj:saveProgress', pct: 42},
    }))
    expect(save).toHaveBeenCalledTimes(writes)
  }
)
