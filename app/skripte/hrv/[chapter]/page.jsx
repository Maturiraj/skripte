/**
 * Dynamic chapter page: /skripte/hrv/[chapter]
 * e.g. /skripte/hrv/h01 → poglavlje01.jsx
 * Uses lazy imports so only the requested chapter is loaded per request.
 */
import { notFound } from 'next/navigation';
import { CHAPTERS } from '@/app/skripte/data/hrv-components/chapters';
import exercises from '@/app/skripte/data/hrv-components/vjezbe2027.json';
import Vjezbe from '../Vjezbe';
import ChapterClient from './ChapterClient';

import { signedIn, Register } from '../../access'
import FirstChapter from '../../data/hrv-components/poglavlje01'

export async function generateMetadata({ params }) {
  // In current Next.js, params is a Promise and must be awaited before access.
  const { chapter } = await params;
  const slug = (chapter || '').toLowerCase();
  const ch = CHAPTERS[slug];
  if (!ch) return {};
  return {
    title: ch.title,
    description: ch.description,
    alternates: { canonical: ch.canonical },
    openGraph: {
      title: ch.title,
      description: ch.description,
      images: ch.ogImage ? [{ url: ch.ogImage }] : [],
    },
  };
}

export default async function HrvatskiChapterPage({ params }) {
  const { chapter } = await params;
  const slug = chapter?.toLowerCase();
  const ch = CHAPTERS[slug];

  if (!Object.hasOwn(CHAPTERS, slug)) notFound();
  if (await signedIn()) {
    if (ch.number > 28) return <Vjezbe key={slug} slug={slug} chapter={exercises[slug]} />
    return <ChapterClient slug={slug} />
  }
  const prompt = <Register path={'/skripte/hrv/' + slug} />
  if (slug === 'h01') return <><FirstChapter />{prompt}</>
  return <main style={{maxWidth:720, margin:'48px auto', padding:20}}>
    <a style={{color:'#efb04a'}} href="/skripte/hrv">← Hrvatski jezik</a>
    <h1>{ch.title}</h1><p>{ch.description}</p>{prompt}
  </main>
}
