/** Pristup za predmete čiji su moduli podaci za StructuredSkriptaViewer. */
export function strukturirano(moduli) {
  const puni = moduli.filter((m) => m._chapters?.length)
  const poglavlja = puni.flatMap((m) => m._chapters.map((c) => ({ id: c.slug, naslov: c.title, opis: c.subtitle })))
  return {
    poglavlja,
    prvo: poglavlja[0],
    ucitajPrvo: async () => {
      const { _chapters, ...modul } = puni[0]
      return { modul, poglavlje: _chapters[0] }
    },
  }
}
