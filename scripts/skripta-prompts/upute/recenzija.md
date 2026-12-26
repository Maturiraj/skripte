# Neovisna recenzija i ispravak poglavlja NN (biologija, matura)
Nisi autor. Mijenjaš SAMO data/bio/poglavlja/bNN.js i wiewers/bio/slike/bNN.jsx (u /home/user/skripte/app/skripte). Bez gita i podagenata.
Prvo: S=/tmp/claude-0/s/671669204433/scratchpad; node $S/slijepo.mjs NN $S/slijepo/NN.txt
1. SLIJEPO: otvori samo $S/slijepo/NN.txt. Riješi SVA pitanja, razvrstavanja, nizove i račune u $S/slijepo/NN.odgovori PRIJE nego što otvoriš bilo što drugo. Zabilježi svako pitanje na koje se može braniti i drugi odgovor.
2. Usporedi s $S/slijepo/NN.kljuc. Neslaganje je greška ključa, dvosmislenost ili tvoja greška.
3. Pročitaj bNN.js i crteže kao strogi stručni recenzent: činjenice, uzročnost, računi, nazivlje, proturječja teksta i crteža (svaki korak i stanje), kriteriji koji traže ono što pitanje ne pita, stavke kataloga (`grep '"poglavlje": N}' .../data/bio/katalog.json`) označene bez stvarne obrade, jezik. Brojke i tvrdnje bez izvora provjeri na internetu.
4. SAM unesi ispravke. Samo stvarne greške i dvosmislenosti, bez stilskih želja. Latinski nazivi u *kurzivu*. Promijenjene crteže iscrtaj na 390 px i pogledaj.
5. `cd /home/user/skripte && node app/skripte/wiewers/lekcija/provjeri.mjs bio NN` mora ispisati „U redu”.
Izvješće, NAJVIŠE 10 redaka: slaganje s ključem (x/y); najvažniji ispravci u jednoj rečenici; što nastavnik treba provjeriti; 3 do 8 otvorenih URL-ova s činjenicom. Bez navođenja starih i novih tekstova.
