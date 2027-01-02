# Odabir prikaza skripte

Port `app/skripte/wiewers/index.js` vraća naziv komponente prema oznaci
predmeta. Popis strukturiranih predmeta prati
`lib/data/subjectCategories.js` iz sadrzaj. Komponente i njihovo dinamičko
učitavanje ostaju u aplikaciji. Ulazni ugovor su oznake predmeta.

## Provjera

Blood 0.0.30 uz Clang i Node 24. Iz korijena repozitorija pokrenuti

```sh
bash app/skripte/blood/run.sh
```

Usporedba koristi izvor iz iste revizije. Ovaj izdvojeni kod još nije povezan s aktivnim rutama.

Postaviti SUBJECT_CATEGORIES_JS na apsolutnu putanju do lib/data/subjectCategories.js iz Maturiraj/sadrzaj. CI koristi zaključanu reviziju.
