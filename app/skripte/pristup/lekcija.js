/** Pristup predmetu na zajedničkom kosturu. `razine`: [{ predmet, ucitaj }], prva je ona koju čita gost. `Prikaz` je klijentska komponenta prvoga poglavlja. */
export function lekcija(razine, Prikaz) {
  const poglavlja = razine.flatMap(({ predmet }) => predmet.poglavlja.filter((m) => m.implemented).map(({ id, naslov, opis }) => ({
    id, naslov, opis, ...(predmet.razina && { level: predmet.razina, razina: predmet.razina + ' razina' }),
  })))
  const { predmet, ucitaj } = razine[0]
  const prvo = poglavlja[0]
  return {
    poglavlja,
    prvo,
    // Crteži su React komponente i ne putuju s poslužitelja; učitava ih Prikaz.
    ucitajPrvo: async () => {
      const { slike, ...tekst } = await ucitaj[prvo.id]()
      return { lekcija: { ...tekst, id: prvo.id }, predmet, Prikaz }
    },
  }
}
