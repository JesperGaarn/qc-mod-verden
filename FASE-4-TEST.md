# Fase 4 – pilot: spiller og Tang

Status 27. december 2026: **udviklingsmiljøet er klar. Animationerne er ikke begyndt.** Intet er udgivet.

## Build
`old.html` og skrifttyperne manglede i repoet. De er genskabt uden gæt:

| Del | Kilde | Bevis |
|---|---|---|
| Grund-CSS, knapper og tegnefunktioner | Spillets første udgave, commit `97afa63` | Ordret ens |
| Lilita One 400 | npm `@fontsource/lilita-one` 5.2.8, OFL 1.1 | sha256 `d2575d4f…` som i kladden |
| Nunito 700 | npm `@fontsource/nunito` 5.2.7, OFL 1.1 | sha256 `fa89300b…` som i kladden |

Den oprindelige `build.py` giver med de genskabte filer præcis den nuværende kladde. Eneste forskel er byggetidspunktet.
`build.py` er derefter rettet, så den kun bruger filer i `game-src/` og også kører på Windows.

## Værktøjer
| Kommando | Formål |
|---|---|
| `python game-src/build.py --tjek` | Er kladden bygget af kilden? |
| `python tools/arena.py` | Testarena med kun QC og Tang: hurtig genstart, valgt angreb, langsom gengivelse, træffelter og udstyr |
| `python tools/kamptest.py` | Er kampen uændret trin for trin? Seks opstillinger |
| `python tools/atlas.py tang` | Følger et spriteark kontrakten? |
| `python tools/pak.py tang ark.png ud.png` | Skær et tegnet ark ud, rens det og pak det i de rigtige celler |

`kamptest`, `atlas` og `pak` kræver Playwright og Edge eller Chromium. `arena.py` kræver kun Python og en browser.

## Målt i det kørende spil
- Spillere uden udstyr bruger **vandpistolen** (6 skud, 1 sekunds genladning, skade 0,7). Det har de gjort siden rustningsopdateringen den 25. december. Tilstanden `old` bruges ikke længere, så scanneren skal bindes til `pistol` uden udstyr.
- Spilleren har NDT-dragt på bane 1-10 og QC-dragt fra bane 11.
- Skiltet »QC« er valgt fra start og giver 10 % flere point. Det må ikke slå de nye animationer fra.
- Tang er 163 enheder høj og 188 med løftet bog. Den tidligere celle havde plads til 144. Den er nu 480 × 512, så brede angrebsposer også kan være der.
- Tang har ingen briller i spillet i dag, kun i konceptet.

## Test
Miljø: Windows 11, Microsoft Edge, frisk kopi af grenen `dev/fase4-klar` (fra `main` `da791d7`).

| Test | Status |
|---|---|
| Oprindelig `build.py`, uændret, med de genskabte filer giver den nuværende kladde | PASS |
| Rettet `build.py --tjek` | PASS |
| Lokal kopi: `git fsck`, `main` = GitHub, udgivet spil = kladde | PASS |
| Baseline `qa.py`: 33 skærme på telefon, lille telefon og pc, 0 fejl | PASS |
| Baseline for kampen: seks opstillinger, samme resultat ved hver kørsel | PASS |
| Kampmålingen opdager en ændring på 0,01 sekund i Tangs arm-angreb | PASS |
| Testarena: 21 kontroller af angreb, genstart, udstyr, pause, midlertidige data og spærret trafik | PASS |
| Atlas-kontrol: godkender Tang-skabelonen og afviser fire slags fejl | PASS |
| QC Studios egen build på grenen giver samme kladde | PASS |
| Nye animationer, scanner og mørkegrå skjorte | IKKE BEGYNDT |
| Udstyr, bonusbaner, boss rush og gemte spil efter ændringer | NOT TESTED (intet er ændret endnu) |
| Fysisk telefon og uafhængig visuel gennemgang | NOT TESTED |

## ChatGPTs kladder (`art/phase4-animation-drafts`, `bae1bc4`)
`docs/fase4/sammenligning-kladder.png` viser dem i spillets målestok. Rød ramme: feltet, hvor Tang kan rammes. Blåt: armens start. Lilla: kastets start.

| Kontrol efter pakning med `tools/pak.py` | QC | Tang |
|---|---|---|
| Alle poser fundet | PASS, 18 | PASS, 26 |
| Passer i cellerne | PASS | FAIL: `dead0` og `reach_tell2` er for brede |
| Skarphed | PASS, formindskes til 94 % | FAIL, skal forstørres 1,8 gange |
| Størrelse som WebP | PASS, 192 KB | PASS, 546 KB |
| Greb til scanneren | Mangler | – |
| Kropsform passer til træffeltet | PASS (visuelt) | FAIL: ca. 104 enheder bred, træffeltet er 52 |
| Bevægelse i spillet | NOT TESTED | NOT TESTED |
