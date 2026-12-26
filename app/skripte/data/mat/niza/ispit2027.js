export const MAT_B_ISPIT = {
  trajanje: 150,
  izbor: { od: 1, do: 20, bodovi: 20 },
  kratki: { od: 21, do: 35, dvaOdgovoraOd: 31, bodovi: 20 },
  podrucja: [
    { naziv: 'Brojevi', udio: 20, boja: 'var(--red)' },
    { naziv: 'Algebra i funkcije', udio: 40, boja: 'var(--amber)' },
    { naziv: 'Oblik i prostor', udio: 15, boja: 'var(--cyan)' },
    { naziv: 'Mjerenje', udio: 15, boja: 'var(--violet)' },
    { naziv: 'Podatci, statistika i vjerojatnost', udio: 10, boja: 'var(--green)' },
  ],
  katalog: 'https://www.ncvvo.hr/wp-content/uploads/2026/09/MAT-2027.pdf',
};

export const MAT_B_BODOVI = MAT_B_ISPIT.izbor.bodovi + MAT_B_ISPIT.kratki.bodovi;
