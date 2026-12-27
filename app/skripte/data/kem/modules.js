/**
 * Skripte — Kemija
 * Modul 01 ima puni sadržaj poglavlja; moduli 02–06 najavljuju (uskoro) samo teme
 * koje ne pokriva „Skripta po poglavljima” (./skripta, K01–K20).
 */
import { module01TeneljiKemije } from './modules/01-temelji-kemije.js'

export const chemistryModules = [
  // ── Modul 01: puni sadržaj ─────────────────────────────────────────────────
  {
    slug: module01TeneljiKemije.slug,
    title: module01TeneljiKemije.title,
    subtitle: module01TeneljiKemije.subtitle,
    icon: module01TeneljiKemije.icon,
    color: module01TeneljiKemije.color,
    colorDim: module01TeneljiKemije.colorDim,
    order: 1,
    chapterMetas: module01TeneljiKemije.chapters.map(c => ({
      slug: c.slug,
      title: c.title,
      subtitle: c.subtitle,
      duration: c.duration,
      difficulty: c.difficulty,
      maturaRelevance: c.maturaRelevance,
      order: c.order,
    })),
    _chapters: module01TeneljiKemije.chapters,
  },

  // ── Modul 02: stub ─────────────────────────────────────────────────────────
  {
    slug: 'kemijsko-racunanje',
    title: 'Kemijsko računanje',
    subtitle: 'Idealni plinovi, prinos i čistoća',
    icon: '🧮',
    color: '#60a5fa',
    colorDim: 'rgba(96,165,250,.08)',
    order: 2,
    chapterMetas: [
      { slug: 'plinovi', title: 'Idealni plinovi', subtitle: 'PV=nRT i Daltonov zakon', duration: '22 min', difficulty: 'srednje', maturaRelevance: 'visoka', order: 1 },
      { slug: 'prinos-i-cistoca', title: 'Prinos i čistoća', subtitle: 'Teorijski i eksperimentalni prinos', duration: '15 min', difficulty: 'srednje', maturaRelevance: 'visoka', order: 2 },
    ],
    _chapters: null,
  },

  // ── Modul 03: stub ─────────────────────────────────────────────────────────
  {
    slug: 'anorganska-kemija',
    title: 'Anorganska kemija',
    subtitle: 'Oksidi i nomenklatura',
    icon: '🔬',
    color: '#f59e0b',
    colorDim: 'rgba(245,158,11,.08)',
    order: 3,
    chapterMetas: [
      { slug: 'oksidi', title: 'Oksidi', subtitle: 'Kiseli, bazni i amfoterní oksidi', duration: '18 min', difficulty: 'lako', maturaRelevance: 'visoka', order: 1 },
      { slug: 'nomenklatura', title: 'Nomenklatura anorganskih spojeva', subtitle: 'Sustavno imenovanje', duration: '20 min', difficulty: 'srednje', maturaRelevance: 'visoka', order: 2 },
    ],
    _chapters: null,
  },

  // ── Modul 04: stub ─────────────────────────────────────────────────────────
  {
    slug: 'kemijska-ravnoteza',
    title: 'Kemijska ravnoteža',
    subtitle: 'Ravnotežna konstanta i Le Chatelierov princip',
    icon: '⚖️',
    color: '#a78bfa',
    colorDim: 'rgba(167,139,250,.08)',
    order: 4,
    chapterMetas: [
      { slug: 'ravnoteza-uvod', title: 'Pojam kemijske ravnoteže', subtitle: 'Ravnotežna konstanta K', duration: '20 min', difficulty: 'srednje', maturaRelevance: 'ključna', order: 1 },
      { slug: 'le-chatelier', title: 'Le Chatelierov princip', subtitle: 'Pomak ravnoteže promjenom uvjeta', duration: '22 min', difficulty: 'srednje', maturaRelevance: 'ključna', order: 2 },
    ],
    _chapters: null,
  },

  // ── Modul 05: stub ─────────────────────────────────────────────────────────
  {
    slug: 'organska-kemija-napredna',
    title: 'Organska kemija — napredna',
    subtitle: 'Amini, amidi i polimeri',
    icon: '🧬',
    color: '#f472b6',
    colorDim: 'rgba(244,114,182,.08)',
    order: 5,
    chapterMetas: [
      { slug: 'amini-amidi', title: 'Amini i amidi', subtitle: 'Dušikovi organski spojevi', duration: '22 min', difficulty: 'srednje', maturaRelevance: 'visoka', order: 1 },
      { slug: 'polimeri', title: 'Polimeri', subtitle: 'Adicijska i kondenzacijska polimerizacija', duration: '18 min', difficulty: 'srednje', maturaRelevance: 'osnova', order: 2 },
    ],
    _chapters: null,
  },

  // ── Modul 06: stub ─────────────────────────────────────────────────────────
  {
    slug: 'kemija-okolisa',
    title: 'Kemija okoliša i primjena',
    subtitle: 'Atmosfera, voda, tlo i industrijska kemija',
    icon: '🌍',
    color: '#38bdf8',
    colorDim: 'rgba(56,189,248,.08)',
    order: 6,
    chapterMetas: [
      { slug: 'atmosfera', title: 'Atmosfera i onečišćenje zraka', subtitle: 'Efekt staklenika, ozon, kiselé kiše', duration: '20 min', difficulty: 'lako', maturaRelevance: 'visoka', order: 1 },
      { slug: 'voda-kemija', title: 'Kemija vode', subtitle: 'Tvrda voda, pročišćavanje, morska voda', duration: '18 min', difficulty: 'lako', maturaRelevance: 'visoka', order: 2 },
      { slug: 'haber-process', title: 'Haber-Boschov postupak', subtitle: 'Sinteza amonijaka — industrijska kemija', duration: '18 min', difficulty: 'srednje', maturaRelevance: 'visoka', order: 3 },
      { slug: 'nuklearna-kemija', title: 'Nuklearna kemija', subtitle: 'Radioaktivnost, poluvrijeme raspada', duration: '20 min', difficulty: 'srednje', maturaRelevance: 'osnova', order: 4 },
    ],
    _chapters: null,
  },
]
