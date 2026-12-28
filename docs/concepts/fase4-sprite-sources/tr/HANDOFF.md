# Fase 4 – tr (pakke 5)

Tre originalark i 1774×887 RGBA, 4×2 nominelle 443×443 celler (brug kontraktens faktiske deling). Følg BOSSER.md og kontrakt.json. Fast individuelt udseende, ingen kode eller gameplayændringer.

Basis: idle0–3 / hurt0, dead0, crouch0–1. Gang: walk0–3 / walk4–5, leap_up0, leap_down0. Angreb: raise_tell0, raise_tell1, raise_release0, rush_tell0 / rush0, rush1, pause0, pause1.

Målt alpha>=128: 24 poser (8/8/8). Idle 407–410px, gang 400–405px; min margin basis 15px, gang 4px ved leap_up, angreb 6px ved bogløft. Angrebsarket er tidligere produceret og verificeret; behold regelbogen og kaffekrus. Gangcyklus (stride0/2/4 kan ligne hinanden), bog/kop og hænder skal ses i begge retninger.

Kontrol: kun kildeark, ikke produktion. Mål pixelmarginer, en fælles skalafaktor og pivot pr. rolle (idle ca. 404 px), rens støj uden at klippe; hvis skalafaktor ikke kan sikre marginer eller korrekt hoved-/fodstørrelse, send konkret rettelsesbrief. Test eksisterende rollevarianters timing/hitbox/angreb, ikke ombalancér. `pak.py`, isoleret `bosstest.py`, `kamptest.py`, `build.py --tjek` og `qa.py kladde`; dokumentér PASS/FAIL/NOT TESTED, begge retninger, fysisk telefon kun testet hvis faktisk udført. Ingen merge/release.