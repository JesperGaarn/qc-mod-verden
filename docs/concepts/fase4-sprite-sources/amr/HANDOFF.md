# Fase 4 – amr (pakke 5)

Tre originalark i 1774×887 RGBA, 4×2 nominelle 443×443 celler (brug kontraktens faktiske deling). Følg BOSSER.md og kontrakt.json. Fast individuelt udseende, ingen kode eller gameplayændringer.

Basis: idle0–3 / hurt0, dead0, crouch0–1. Gang: walk0–3 / walk4–5, leap_up0, leap_down0. Angreb: raise_tell0, raise_tell1, raise_release0, tom / tom x4.

Målt alpha>=128: 19 poser (8/8/3). Idle 412–413px, gang 410–414px. Minimum margin basis 8, gang 5 ved leap_up og angreb 6 (clipboard over hoved). Fem tomme angrebsfelter alpha>0: 29/23/43/50/51 pixels; nulstil ved pakning. Kun tre raise-poser har clipboard. Gangcyklus skal ses i begge retninger; stride kan ligne hinanden.

Kontrol: kun kildeark, ikke produktion. Mål pixelmarginer, en fælles skalafaktor og pivot pr. rolle (idle ca. 404 px), rens støj uden at klippe; hvis skalafaktor ikke kan sikre marginer eller korrekt hoved-/fodstørrelse, send konkret rettelsesbrief. Test eksisterende rollevarianters timing/hitbox/angreb, ikke ombalancér. `pak.py`, isoleret `bosstest.py`, `kamptest.py`, `build.py --tjek` og `qa.py kladde`; dokumentér PASS/FAIL/NOT TESTED, begge retninger, fysisk telefon kun testet hvis faktisk udført. Ingen merge/release.