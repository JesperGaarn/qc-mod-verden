# Fase 4 – tl (pakke 5)

Tre originalark i 1774×887 RGBA, 4×2 nominelle 443×443 celler (brug kontraktens faktiske deling). Følg BOSSER.md og kontrakt.json. Fast individuelt udseende, ingen kode eller gameplayændringer.

Basis: idle0–3 / hurt0, dead0, crouch0–1. Gang: walk0–3 / walk4–5, leap_up0, leap_down0. Angreb: raise_tell0, raise_tell1, raise_release0, rush_tell0 / rush0, rush1, tom, tom.

Målt alpha>=128: 22 poser (8/8/6). Idle 420–421px; gang ca. 402px; minimum margin basis 8, gang 9, angreb 12px. To tomme felter har 348/190 pixels alpha>0; nulstil ved pakning. TL's første to varsler har tom åben hånd; ingen papir. Rens og mål håndanker, ens hovedstørrelse og gulvlinje. Basis/gang fra tidligere producerede, nu verificerede ark; ny angrebsversion.

Kontrol: kun kildeark, ikke produktion. Mål pixelmarginer, en fælles skalafaktor og pivot pr. rolle (idle ca. 404 px), rens støj uden at klippe; hvis skalafaktor ikke kan sikre marginer eller korrekt hoved-/fodstørrelse, send konkret rettelsesbrief. Test eksisterende rollevarianters timing/hitbox/angreb, ikke ombalancér. `pak.py`, isoleret `bosstest.py`, `kamptest.py`, `build.py --tjek` og `qa.py kladde`; dokumentér PASS/FAIL/NOT TESTED, begge retninger, fysisk telefon kun testet hvis faktisk udført. Ingen merge/release.