// Izolirani srcDoc ima neproziran izvor. Aplikacija dohvaća svoje datoteke
// i šalje samo javne podatke fonta. Ne treba proširivati CORS ni CSP.
const izvori = [
  ['Instrument Sans', 'instrument-sans', '400 700'],
  ['DM Serif Display', 'dm-serif-display', '400'],
]
export const rezovi = izvori.flatMap(([family, file, weight]) =>
  ['normal', 'italic'].flatMap(style => ['latin', 'latin-ext'].map(subset => ({
    family,
    url: `/fonts/${file}-${style}-${subset}.woff2`,
    options: { weight, style, ...(subset === 'latin-ext' ? { unicodeRange: 'U+0100-024F,U+1E00-1EFF' } : {}) },
  }))),
)

const cache = new Map()
function dohvati(url) {
  if (!cache.has(url)) {
    const podaci = fetch(url, { credentials: 'omit' }).then(response => {
      if (!response.ok) throw new Error('Font nije dostupan')
      return response.arrayBuffer()
    }).catch(() => {
      cache.delete(url)
      return null
    })
    cache.set(url, podaci)
  }
  return cache.get(url)
}

export async function posaljiFontove(okvir) {
  const fonts = await Promise.all(rezovi.map(async ({ family, url, options }) => ({
    family, options, bytes: await dohvati(url),
  })))
  if (okvir.isConnected) okvir.contentWindow?.postMessage({ tip: 'soc-fontovi', fonts: fonts.filter(f => f.bytes) }, '*')
}
