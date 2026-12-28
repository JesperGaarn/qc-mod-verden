# Fase 4 – gl (pakke 5)

Tre originalark i 1774×887 RGBA, 4×2 nominelle 443×443 celler (brug kontraktens faktiske deling). Følg BOSSER.md og kontrakt.json. Fast individuelt udseende, ingen kode eller gameplayændringer.

Basis: idle0–3 / hurt0, dead0, crouch0–1. Gang: walk0–3 / walk4–5, leap_up0, leap_down0. Angreb: raise_tell0, raise_tell1, raise_release0, rush_tell0 / rush0, rush1, tom, tom.

Målt alpha>=128: 22 poser (8/8/6). Idle 432–433px (minimum margin 3px), gang 411–412px (leap_up 6px), angreb min 11px. Tomme angrebsfelter har 371/94 pixels alpha>0. Gang og angreb regenereret for at fjerne gule udbrud og grå linjer. Basis/gang holder portrættets blå/gule chart; de tre raise-poser har specificeret mørk tavle med grøn graf, ingen tekst. Dette er bevidst visuel afvigelse fra ens tavlefarve; kontrollér om skiftet opleves som problem. Tjek gangcyklus (stride0/2/4 kan ligne hinanden).

Kontrol: kun kildeark, ikke produktion. Mål pixelmarginer, en fælles skalafaktor og pivot pr. rolle (idle ca. 404 px), rens støj uden at klippe; hvis skalafaktor ikke kan sikre marginer eller korrekt hoved-/fodstørrelse, send konkret rettelsesbrief. Test eksisterende rollevarianters timing/hitbox/angreb, ikke ombalancér. `pak.py`, isoleret `bosstest.py`, `kamptest.py`, `build.py --tjek` og `qa.py kladde`; dokumentér PASS/FAIL/NOT TESTED, begge retninger, fysisk telefon kun testet hvis faktisk udført. Ingen merge/release.