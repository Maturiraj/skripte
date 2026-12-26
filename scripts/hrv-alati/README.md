Pomoćne skripte za provjeru hrvatskih skripti (nedovršeno, putanje su upisane za privremeno okruženje).
Preglednik (Playwright, `BASE=http://localhost:PORT`): `pristup.cjs` gost i besplatan račun, `voznja.cjs` kviz i kartice, `prelijev.cjs` prekriveni gumbi, `undef_tekst.cjs` „undefined” u tekstu, `gumbi.cjs` funkcije gumba.
`auth.cjs` je lokalna zamjena za prijavu s izmišljenim korisnikom i mora raditi prije `pristup.cjs`, `voznja.cjs` i `prelijev.cjs`.
Kod: `undef.cjs` traži nedefinirana imena, a `nestalo.py` tekstove kojih nakon izmjene više nema.
`besplatno.py`, `besplatno2.py` i `ostaci.py` uklanjaju stare naplate iz poglavlja; rezultat je već u PR-u #93.
