# Fase 4: samlet testrapport, 28. december 2026

Fase 4 er lagt ind i kladden på grenen `dev/fase4-samlet` (bygger på `dev/fase4-klar` `1605cb2`). Det udgivne spil er ikke ændret.

**Prøv den:** dobbeltklik på `Spil testversionen.bat` i spillets mappe. Vælg »Lås alt op« for at prøve alt udstyr med det samme. Rekordliste og login er slået fra, og det rigtige spils gemte data røres ikke. Åbn ikke `kladde/index.html` direkte: så er rekordlisten koblet til.

## Resultat
Windows 11, Microsoft Edge. Kør det hele igen med `python tools/alletest.py` (cirka 2 minutter).

| Område | Kontroller | Status |
|---|---|---|
| Kampen mod alle bosser er uændret trin for trin | 29 | PASS |
| Samme kamp med ny og gammel tegning | 29 | PASS |
| De 16 bosser: alle stillinger og angreb i begge retninger | 176 | PASS |
| Banditten: miniboss og jagt | 15 | PASS |
| Spilleren i begge dragter | 35 | PASS |
| Hatte, dragter, ansigt, vinger, auraer, spor, kæledyr, gulveffekter og genstande | 120 | PASS |
| Rustning og våben | 62 | PASS |
| Del-knappen | 58 | PASS |
| Alkymisten: brygning, valg, virkninger, gemte data, bedøvelse af alle 16 bosser, alle fem kort på 10 skærme på dansk og engelsk | 152 | PASS |
| Hjemmebane og kort på 39 skærmstørrelser | 222 | PASS |
| Fundene fra den visuelle gennemgang | 49 | PASS |
| Hele spillet samlet: tre gennemspilninger med nyt udstyr og to eliksirer på hver bane | 36 | PASS |
| 33 skærmbilleder på telefon, lille telefon og pc: fejl eller noget uden for skærmen | 0 fund | PASS |
| Startfilen på Windows | 1 | PASS |
| Rigtig telefon | | **NOT TESTED** |
| Uafhængig visuel gennemgang | | **NOT TESTED** |
| Login, rekordliste og gemning i skyen med den nye version | | **NOT TESTED** (slået fra i testen, så intet sendes ud) |
| Om balancen føles rigtig for et menneske | | **NOT TESTED** |

I gennemspilningerne styrer et program spilleren og gør ham usårlig, og bosserne slås hurtigt. De viser, at spillet hænger sammen, ikke hvor svært det er.

## ChatGPTs visuelle gennemgang
| Fund | Resultat |
|---|---|
| 1. »Pas på …«-skiltet lå under tællerne på små skærme | Rettet. Skiltet forsvinder, når bossen er kommet. »MÅL!« i Bandittens jagt bliver. Testet med alle 16 bosser |
| 2. Femte eliksirkort uden for skærmen | Rettet. Alle fem kort og knapper ses uden at rulle, også på 568 x 320. Menuen er større på pc |
| 3. Nedtonede knapper på kortet | Ikke en fejl. Billedet var taget under indtoningen. Alle fire knapper er tydelige og virker på tre telefonstørrelser |
| 4. Thomas og dronens navn | Rettet. Totterne sad i reservetegningen. Øjenbryn og overskæg er bevaret. Dronens navn var kun dækket i testbilledet |

Billede: `fund-rettet.png`. De to rettelser fra `dev/fase4-finish` (`6c39545`) er overført i hånden, uden at fjerne øjenbryn eller »MÅL!«.

## Trailer
`trailer/trailer-fase4-16x9.mp4` (60 s) og `trailer/trailer-fase4-9x16.mp4` (26,5 s). Se `trailer/SHOTLIST.md`.

## Fundet og rettet undervejs
- På lave, brede vinduer lå de nederste banenavne på kortet bag knapperne. Rettet og testet.
- På bygningen med engelske tekster stoppede spillet, når en eliksir blev afvist. Årsagen lå i byggetrinnet, som nu selv standser ved den slags fejl.
- Et billede, der ikke blev hentet, blev aldrig prøvet igen. Nu prøver spillet op til tre gange.

## Billeder
![Hjemmebane og kort](hjem-og-kort.png)
![Alkymisten](alkymist.png)
![Udstyr](udstyr-i-spillet.png)
![Pynt](pynt-i-spillet.png)

## Valg, der let kan ændres
| Valg | Nu |
|---|---|
| Stun-granat | 1,6 sekunder, derefter 6 sekunder uden ny bedøvelse |
| Slagkraft | 50 % mere skade i 8 sekunder |
| Stålskjold | Tager ét slag, holder 15 sekunder |
| Overgear | 30 % hurtigere i 8 sekunder |
| Helbredseliksir | 2 liv |
| Opskrifter (UT-Pod, F90, F400) | Stun 2/1/1, Slagkraft 1/2/1, Stålskjold 1/1/2, Overgear 3/1/0, Helbredelse 1/3/0 |
| Lager | Højst 9 af hver |
| Dagens bane, ugens bane, boss rush og world boss | Ingen eliksirer, så resultaterne kan sammenlignes |
| »Prøv bossen igen« | Brugte eliksirer forbliver brugt |
| Gulveffekter | 12, 20, 30 og 40 TE. Kun pynt |

## Kendte begrænsninger
- Gulveffekter købt i den nye version forsvinder, hvis man bagefter åbner det gamle spil på samme adresse. Eliksirer bevares.
- Kan de nye baggrunde ikke hentes, vises den gamle hjemmebane og det gamle kort. Alle funktioner kan stadig nås.
