# Fase 4 – Tang og scanner, reviderede originale kildeark

Til lokal Claude Code: brug eksisterende pakker og kontrakten målt i #11 (8128284321, 8130540265). Ikke direkte runtime-filer. Alle fem er RGBA PNG, 1774×887, alpha 0–255. Kildearkene har visuel adskillelse i 4×2 slots, ikke kontraktens endelige atlas.

## Frame-map (kilde, læseretning)
- tang-idle-hurt-throw: række 0 idle0…3. Række 1 hurt, dead, throw_release, tom.
- tang-walk: række 0 walk0…3. Række 1 walk4…5, tom, tom.
- tang-attack-warnings: række 0 throw_tell0…2, tom. Række 1 reach_tell0…2, tom.
- tang-reach-crouch-leap: række 0 reach0…2, tom. Række 1 crouch0, crouch1, leap_up, leap_down.
- scanner-source: række 0 scanner_idle, scanner_aim, scanner_fire0, scanner_fire1. Række 1 wave0, wave1, wave2, wave_hit.

Kontrol af alpha >160 inden for hver af de 8 omtrentlige source-slots finder præcis de forventede 7+6+6+7 Tang-poser og 8 scanner/VFX. Tang idle0 opake bbox ca. 137×404 px; smal krop, lang benproportion. Højde ca. 404 px svarer til 160 enheder ×2,5 px uden opskalering. Stående walk ~405–406 px. Største action-bbox ca. 285 px bred; endelige skala, pivot, anchoring og hitbox skal kontrolleres. Rækkeark D har synlig alpha-støj omkring figurer; brug eksisterende pakker og stop hvis den ikke kan fjernes uden kvalitetstab. Reach-armen foran er udeladt, men skulderankeret/stumpen skal kontrolleres visuelt med procedurel arm før runtime. Kasteadvarsler har hånd over hovedet i sidste pose. Ingen bog eller udstyr bagt ind.

Scanner: original gul/orange diagnostisk enhed med blå skærm, kort sensor og greb. Kildegribepunkt i de fire øverste slots er omtrent (147,319), (149,329), (153,330), (156,330) i lokale kildeceller (kun øjemål, **ikke endelige metadata**). Mål grebet på de faktiske udskårne figurer og fastlæg anchor efter pakning. Skalér scannerens fremadgående del til højst 48 px foran grebet; bølgeeffekt højst 64×64 px. Pak 512×256 i 128×128 celler med transparent margin, test mod spillerens målte håndankre. Ingen ændring i pistolens simulation, ammo, cooldown, hitbox, skade eller rækkevidde. Muzzle/hånd/varselsymbol fra fase4.png kan fortsat tegnes proceduralt indtil andet aftales.

Tang slut-atlas: 3840×2048, 8×4 celler 480×512, pivot (240,488), 2,5 px/enhed, WebP ≤700 KB. Bevar frame-map i kontrakten. Orientering mod højre, mørkegrå skjorte med genkendelige briller. Kontrollér farven på proceduralt ærme/fallback. QA: tælling, margin, alpha, pivot, skulder- og håndanker, scale, budget, læsbarhed og isoleret Tang-test; dernæst samlet arena og fuld regression. Runtime NOT TESTED af ChatGPT. Ingen release.