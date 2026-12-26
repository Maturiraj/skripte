// ── HOW TO ADD A NEW CHAPTER ──────────────────────────────────────────────────
// All chapters are HTML strings exported as `html` from their module.
//
// 1. Edit the file in this folder (p01.js, p02.js, etc.)
// 2. Set implemented: true in MAT_VISA_POGLAVLJA_META for that chapter
// 3. The chapter will automatically appear in MatematikaViewer
// ─────────────────────────────────────────────────────────────────────────────

import { html as matP00AHtml } from './p00a'
import { html as matP00BHtml } from './p00b'
import { html as matP01Html } from './p01'
import { html as matP02Html } from './p02'
import { html as matP03Html } from './p03'
import { html as matP04Html } from './p04'
import { html as matP05Html } from './p05'
import { html as matP06Html } from './p06'
import { html as matP07Html } from './p07'
import { html as matP08Html } from './p08'
import { html as matP09Html } from './p09'
import { html as matP10Html } from './p10'
import { html as matP11Html } from './p11'
import { html as matP12Html } from './p12'
import { html as matP13Html } from './p13'
import { html as matP14Html } from './p14'
import { html as matP15Html } from './p15'
import { html as matP16Html } from './p16'
import { html as matP17Html } from './p17'
import { html as matP18Html } from './p18'
import { html as matP19Html } from './p19'
import { html as matP20Html } from './p20'
import { html as matP21Html } from './p21'

// ── Blok struktura (sekcije se u pregledniku grupiraju po 'kategorija') ────────
// Uvod                     (p00a–p00b)
// Algebra i brojevi        (p01–p05)
// Funkcije                 (p06–p08)
// Geometrija               (p09–p13)
// Nizovi i kombinatorika   (p14–p15)
// Analiza                  (p16–p18)
// Sinteza i ponavljanje    (p19–p20)
// Vjerojatnost             (p21)
// ─────────────────────────────────────────────────────────────────────────────

import { MAT_VISA_POGLAVLJA_META } from './meta'
export { MAT_VISA_POGLAVLJA_META }

export const MAT_VISA_RAZINA = {
  id: 'visa',
  label: 'A razina (viša)',
  poglavlja: MAT_VISA_POGLAVLJA_META,
  chapters: {
    'p00a': matP00AHtml,
    'p00b': matP00BHtml,
    'p01': matP01Html,
    'p02': matP02Html,
    'p03': matP03Html,
    'p04': matP04Html,
    'p05': matP05Html,
    'p06': matP06Html,
    'p07': matP07Html,
    'p08': matP08Html,
    'p09': matP09Html,
    'p10': matP10Html,
    'p11': matP11Html,
    'p12': matP12Html,
    'p13': matP13Html,
    'p14': matP14Html,
    'p15': matP15Html,
    'p16': matP16Html,
    'p17': matP17Html,
    'p18': matP18Html,
    'p19': matP19Html,
    'p20': matP20Html,
    'p21': matP21Html,
  },
}
