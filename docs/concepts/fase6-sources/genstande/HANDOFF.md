# Fase 6: genstande / encounter props
Baseline dev/fase6 @ 35d1350; BOSSER.md §Genstande. 1774×887 PNG RGBA, 4×2 celler, min. 23 px luft. 8 originale ImageGen motiver, ingen tekst/skygger/tegn. Første generering havde ikke ægte alpha; den er forkastet, og ny baggrundsfjernelse brugt. QA.json måler hvert felt. Pakning: normaliseret til 6,4 px pr. spilenhed, med proportionstilpasning til de målte spilbokse, centreret i feltet. Bruger runtime crop fra QA.json; anker i bunden for gulvobjekter, centrum for kugle, behold eksisterende kollisionslogik. Positionerne i arket er ikke world coordinates.

| Felt | DA | EN | Spilmål | Eksisterende runtime-kontekst |
|---|---|---|---|---|
| 1 | Isoleret plade | Insulated plate | 54×11 | S.f6.pl (uden s:'læ'), L.plat iso |
| 2 | Isoleret plade i brug | Insulated plate, active | 54×11 | Visuel tilstand, ikke ny runtime-ID |
| 3 | Ventil, lukket | Valve, closed | 30×52 | S.f6.v; v.g |
| 4 | Ventil, åben | Valve, open | 30×52 | S.f6.v; v.g / korrekt aktivering; Claude fastlægger frame-regel |
| 5 | Container som læ | Shelter container | 62×58 | S.f6.pl, s:'læ' |
| 6 | Stålkugle | Steel ball | 44×44 | h.k:'kugle' |
| 7 | Skrotklump | Scrap pile | 36×34 | h.k:'skrot' (generisk skrot, IKKE møtrik/fjer/kasse) |
| 8 | Anker med kædeled | Anchor with chain links | 48×60 | h.k:'søjle', h.s:'kæde' |

Manifest-id'er i QA er **kun art labels**; behold runtime keys. Sektionsmålenes afrunding er højst 0,5 px i atlas. Tegn ventiltegn, varsel, kædelængde/telegraphs og andre overlays i spillet som hidtil. Ingen bagte ord, ingen tekst-grafik. Fragments og inventory-materialer håndteres i særskilt ikonpakke; eksisterende seks værktøjsmaterialer får ingen dobbeltgrafik. 
PASS: dimensioner, transparent alpha, 8 felter, mindst 23 px luft, motiv og rækkefølge visuelt.
NOT TESTED: runtime skala/ankre, læsbarhed på mobil, v.g-tilstand, alle aktive/farlige tilstande og samspil med boss-grafik. Claude tester separat hver encounter og dokumenterer PASS/FAIL/NOT TESTED. Ingen kode, main, release eller live-data.
