import { signedIn, Register } from '../../../access'
import { notFound } from 'next/navigation'
import chapters from '@/app/skripte/data/hrv-components/vjezbe2027.json'
import Vjezbe from '../../Vjezbe'

export function generateStaticParams() {
  return Object.keys(chapters).filter(slug => Number(slug.slice(1)) <= 28).map(chapter => ({ chapter }))
}

export async function generateMetadata({ params }) {
  const { chapter } = await params
  return { title: 'Vježbe · ' + (chapters[chapter]?.title || 'Hrvatski jezik') }
}

export default async function VjezbePage({ params }) {
  const { chapter } = await params
  if (!/^h(0[1-9]|1\d|2[0-8])$/.test(chapter)) notFound()
  const path = '/skripte/hrv/' + chapter + '/vjezbe'
  const member = await signedIn()
  if (!member && chapter !== 'h01') return <Register path={path} />
  return <>
    <Vjezbe key={chapter} slug={chapter} chapter={chapters[chapter]} />
    {!member && <Register path={path} />}
  </>
}
