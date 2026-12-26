// Predložak: kopiraj mapu u data/<predmet> i zamijeni sve vrijednosti. Upute su u wiewers/lekcija/README.md.
export const PREDMET = {
  id: 'predlozak', // isti kao u SKRIPTE; ulazi u ključ napretka
  boja: '#2dd4bf',
  znak: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="#062a2a" stroke="#2dd4bf" stroke-width="8"/></svg>',
  uvod: 'Jedna rečenica o tome što učenik dobiva.',
  izvor: { naziv: 'Ispitni katalog, NCVVO', url: 'https://www.ncvvo.hr/' },
  cjeline: [{ id: 'A', naslov: 'Prva cjelina' }],
  // implemented je true tek kad poglavlje pokriva sve svoje zahtjeve iz katalog.json.
  poglavlja: [
    { id: 'poglavlje-01', broj: 1, cjelina: 'A', naslov: 'Naslov poglavlja', opis: 'Teme u jednoj rečenici', implemented: false },
  ],
}
