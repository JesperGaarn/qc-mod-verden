# Fase 4 – pilot: spiller og Tang

Status 27. december 2026: **spilleren, scanneren, Tang, Lasse Bo, Julian, Jari, Palle, Luther, Jørgen, Stagis, Lasse, Kasper, Jan, Piet, Team Lead, Group Lead, AMR og TR (alle 16) kører med de nye tegninger i den isolerede testarena.** De er ikke lagt ind i kladden. Opskriften til de øvrige bosser ligger i `docs/fase4/BOSSER.md`. Intet er udgivet.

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
| `python tools/arena.py` | Testarena med QC og én valgt boss (alle 16): hurtig genstart, valgt angreb, langsom gengivelse, træffelter og udstyr |
| `python tools/kamptest.py` | Er kampen uændret trin for trin? 29 opstillinger: Tang i seks, alle andre bosser med alle deres angreb |
| `python tools/kamptest.py --ny` | Er kampen ens med ny og nuværende spillertegning? |
| `python tools/spillertest.py` | Tester spillerens animationer og gemmer `docs/fase4/spiller-i-arena.png` |
| `python tools/bosstest.py` | Tester bossernes tegninger i arenaen og gemmer `docs/fase4/<boss>-i-arena.png` |
| `python tools/forlaeg.py bo` | Tegner bossen, som den ser ud i dag, med træffelt og mål |
| `python tools/pak.py kilder tang mappe ud.png` | Samler flere kildeark til ét spriteark efter kontrakten |
| `python tools/pak.py ndt qc.webp ndt.png` | Farver QC-arket om til NDT-dragten |
| `python tools/atlas.py tang` | Følger et spriteark kontrakten? |
| `python tools/pak.py tang ark.png ud.png` | Skær et tegnet ark ud, rens det og pak det i de rigtige celler |

`kamptest`, `atlas` og `pak` kræver Playwright og Edge eller Chromium. `arena.py` kræver kun Python og en browser.

## Målt i det kørende spil
- Spillere uden udstyr bruger **vandpistolen** (6 skud, 1 sekunds genladning, skade 0,7). Det har de gjort siden rustningsopdateringen den 25. december. Tilstanden `old` bruges ikke længere, så scanneren skal bindes til `pistol` uden udstyr.
- Spilleren har NDT-dragt på bane 1-10 og QC-dragt fra bane 11.
- Skiltet »QC« er valgt fra start og giver 10 % flere point. Det må ikke slå de nye animationer fra.
- Tang er 163 enheder høj og 188 med løftet bog. Den tidligere celle havde plads til 144. Den er nu 480 × 512, så brede angrebsposer også kan være der.
- Tang har ingen briller i spillet i dag, kun i portrættet og på de nye tegninger.

## Spillerens animationer i arenaen
`docs/fase4/spiller-i-arena.png` viser alle tilstande i begge dragter ved siden af den nuværende figur. Koden ligger i `tools/arena/spiller.js`. `tools/arena.py` kobler den på den side, der vises i arenaen, og kladdens filer ændres ikke.

- **Hvornår:** kun standardfiguren uden udstyr, hat, dragt, ansigtspynt, vinger, aura, andet skilt end »QC« eller ændret udseende. Alt andet bruger den nuværende figur.
- **Dragt:** spillets egen regel bestemmer. NDT-dragt på bane 1-10, QC-dragt fra bane 11.
- **Skud:** scanner og bølger er kun udseende på det samme skud (`pistol`: 6 skud, 1 sekunds genladning, skade 0,7). Bølgen vises først foran scannerens spids, fordi hånden i tegningen når ud til skudpunktet.
- **Skud i løb og hop:** overkroppen fra `shoot0` sættes oven på benene fra løb eller hop. Skærelinjerne står i kontrakten under `upper`.
- **NDT-dragten** er QC-arket farvet om med `tools/pak.py ndt`. Den er et forslag, til grafikken er godkendt.
- **Scanneren** er ChatGPTs tegning. Den holdes i hånden hele tiden, og knytnæven tegnes ovenpå grebet. Den er 40 px foran grebet (højst 48).
- **Bølgen** starter ved scannerens spids, som er 9 enheder over skuddets rigtige bane, og er nede på banen efter 0,14 sekund. Et træf på bossen vises med `wave_hit`. Skuddet selv er uændret.
- **Skiltet »QC«** tegnes af spillet oven på hjelmen og spejlvendes ikke.

Kendt forskel: sveddråberne vises ikke på den nye figur.

## Tang og bosserne i arenaen
`docs/fase4/tang-i-arena.png` viser alle 26 poser i begge retninger. Koden ligger i `tools/arena/boss.js`, og alt om poser og tider står i kontrakten under `play`. En ny boss kræver derfor kun ark og målte hænder, ikke ny kode.

- **Kildeark:** `a8772dc`. Støjen i `tang-reach-crouch-leap` lå under grænsen og er fjernet uden at skade figuren. Skala 0,98.
- **Den lange arm** tegnes stadig i kode med spillets længde og højde. Den har nu mørkegråt ærme og kontur og starter i skulderen på hvert billede.
- **Bogen** og andre genstande i hånden tegnes af spillet, så tekst kan oversættes og ikke spejlvendes.
- **Når bossen rammes under et varsel**, bliver figuren lys, men varslets pose bliver stående. Ellers kunne hurtige skud skjule angrebet.
- **Uden ark** bruges spillets egen figur.

## Pakke 1: Lasse Bo, Julian og Jari
Kilder: `art/phase4-bo` (`59c3ad6`), `art/phase4-jul` (`687d7b9`, rettet udgave) og `art/phase4-jari` (`fdbef51`), 69 poser. Billeder: `docs/fase4/bo-i-arena.png`, `jul-i-arena.png` og `jari-i-arena.png`.

| Test | Status |
|---|---|
| Pakning af de tre ark: poser, størrelse og filstørrelse (318-386 KB) | PASS |
| `python tools/bosstest.py bo jul jari`: alle poser og angreb i begge retninger | PASS |
| Kampen er uændret for alle bosser, også med de nye tegninger (29 + 29) | PASS |
| Fysisk telefon og uafhængig visuel gennemgang | NOT TESTED |

**Julian er rettet:** skaldet og med kasketskyggen fremad. Det første ark (`2ef585a`) er skiftet ud. Det nye VS-portræt (`jul-vs.png` på art-grenen) er set, men ikke lagt i kladden.

Rettet ved pakningen (kildefilerne er ikke ændret): Lasse Bos prutte-varsel er spejlvendt (`spejl`), så bagdelen vender mod spilleren som i dag.

Bemærk: Lasse Bo er 44 enheder bred, når han står, mens feltet, hvor han kan rammes, stadig er 68. Skud kan derfor ramme lidt uden for tegningen. Feltet er ikke ændret, fordi det er gameplay.

## Pakke 2: Palle, Luther og Jørgen
Kilder: `art/phase4-palle` (`b8f5443`), `art/phase4-luther` (`ac2c85f`) og `art/phase4-jorgen` (`37f9e95`, rettet udgave), 58 poser. Billeder: `docs/fase4/palle-i-arena.png`, `luther-i-arena.png` og `jorgen-i-arena.png`.

| Test | Status |
|---|---|
| Pakning af de tre ark (242-357 KB) | PASS |
| `python tools/bosstest.py palle luther jorgen`: alle poser og angreb i begge retninger | PASS |
| Kampen er uændret for alle bosser, også med de nye tegninger (29 + 29) | PASS |
| Fysisk telefon og uafhængig visuel gennemgang | NOT TESTED |

- Palles og Luthers ark var tegnet i lidt forskellig størrelse. Det er udlignet ved pakningen (`arkSkala` i kontrakten), så hovedet ikke hopper.
- Jørgen går altid i kamp, ligesom i dag. Hans stå-billeder ses kun, når kampen er slut. Testen forventede først det modsatte og er rettet.
- Jørgens rollator var forskellig i de tre ark. ChatGPT har rettet det i `37f9e95`, og den er nu ens i alle billeder.
- Palle er 30 enheder bred, når han står, mens feltet, hvor han kan rammes, er 48. Feltet er ikke ændret.

## Pakke 3: Stagis, Lasse og Kasper
Kilder: `art/phase4-morten` (`3beb1b5`), `art/phase4-lasse-scooter-revision` (`5b6e75a`, rettet udgave) og `art/phase4-kasper` (`5b2ed69`), 67 poser. Billeder: `docs/fase4/morten-i-arena.png`, `lasse-i-arena.png` og `kasper-i-arena.png`.

| Test | Status |
|---|---|
| Pakning af de tre ark | PASS |
| `python tools/bosstest.py morten lasse kasper`: alle poser og angreb i begge retninger | PASS |
| Kampen er uændret for alle bosser, også med de nye tegninger (29 + 29) | PASS |
| Fysisk telefon og uafhængig visuel gennemgang | NOT TESTED |

- Små forskelle i størrelse mellem arkene er udlignet for Stagis (`arkSkala`). Stagis og Glimt er centreret over deres rigtige position (`nudge`).
- Kasper på knallert var tegnet 123 enheder høj mod cirka 80 i dag. Spilleren skal hoppe over ham, så de to billeder er gjort mindre (`poseSkala`), nu 82-92.
- Lasses løbehjul skiftede længde mellem arkene. ChatGPT har tegnet alle 22 poser om, og nu passer størrelsen uden udligning.

## Pakke 4: Jan og Piet
Kilder: `art/phase4-jhh` (`fda7f82`) og `art/phase4-piet` (`d72abac`), 44 poser. Billeder: `docs/fase4/jhh-i-arena.png` og `piet-i-arena.png`.

| Test | Status |
|---|---|
| Pakning af de to ark | PASS |
| `python tools/bosstest.py jhh piet`: alle poser og angreb i begge retninger | PASS (34 af 34) |
| Kampen er uændret for alle bosser, også med de nye tegninger (29 + 29) | PASS |
| Fysisk telefon og uafhængig visuel gennemgang | NOT TESTED |

- Gang-arkene var tegnet lidt mindre end de andre og er udlignet (`arkSkala` 1,05 og 1,04).
- Skiltet og papiret sidder i hånden i varslerne (`held`).

## Pakke 5: Team Lead, Group Lead, AMR og TR
Kilder: `art/phase4-tl` (`e25f1d7`), `art/phase4-gl` (`2ac0f36`), `art/phase4-amr` (`7f4c7c2`) og `art/phase4-tr` (`b7f8666`), 87 poser. Billeder: `docs/fase4/tl-i-arena.png`, `gl-i-arena.png`, `amr-i-arena.png` og `tr-i-arena.png`.

| Test | Status |
|---|---|
| Pakning af de fire ark | PASS |
| `python tools/bosstest.py tl gl amr tr`: alle poser og angreb i begge retninger | PASS (52 af 52) |
| Kampen er uændret for alle bosser og rollernes varianter, også med de nye tegninger (29 + 29) | PASS |
| Fysisk telefon og uafhængig visuel gennemgang | NOT TESTED |

- Group Lead var tegnet mindre i gang og angreb og er udlignet (`arkSkala` 1,04 og 1,1).
- Hver rolle har nu ét fast udseende i stedet for seks tilfældige. Varianternes angreb og replikker er uændrede.
- Group Leads tavle er delvist dækket af talebobler, når den er løftet helt op.

## Banditten (miniboss og jagt)
Kilde: `art/phase4-bandit` (`8c56301`), 16 poser. Billede: `docs/fase4/bandit-i-arena.png`. Han er ikke en af de 16 bosser og har sit eget modul, `tools/arena/bandit.js`. Vælg »Banditten som miniboss« eller »Bandittens jagt« i arenaen.

| Test | Status |
|---|---|
| Pakning af arket | PASS |
| `python tools/bandittest.py`: begge roller, begge retninger og samme kamp med ny og nuværende tegning | PASS (15 af 15) |
| Alle øvrige arenatest kørt igen | PASS |
| Fysisk telefon og uafhængig visuel gennemgang | NOT TESTED |

- To poser bruges ikke: `dead0` og `tired0`. Han forsvinder i dag, når han er slået, og det er ikke ændret.
- Kortet og baggrundene viser stadig den nuværende tegning.

## Udstyr på den nye figur (prototype)
Forslag, gennemgang og tegneopgaver står i `docs/fase4/UDSTYR.md`. Prototypen er slået fra og findes kun i arenaen. Jesper skal vælge løsning, før den gøres færdig.

| Test (`python tools/udstyrstest.py`, 36 kontroller) | Status |
|---|---|
| Hjelm, vest, støvler og hud findes i alle 18 billeder | PASS |
| Fem sæt udstyr og udseende i ni stillinger | PASS |
| Kampen er ens med prototypen slået til og fra (1-hånds, stav, fuldt udstyr) | PASS |
| Det, der ikke er understøttet, bruger den nuværende figur | PASS |
| Tegnetid pr. billede på pc: 0,6 ms mod 0,4 ms i dag. Ny farve første gang: cirka 20 ms | PASS |
| Fysisk telefon og uafhængig visuel gennemgang | NOT TESTED |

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
| Alle 16 bosser: kampen svarer til facit, og alle angreb er med, 29 opstillinger | PASS |
| Kampen er ens trin for trin med nye og nuværende tegninger, 29 opstillinger | PASS |
| Tangs animationer i arenaen og kontrakten for alle 16 bosser: 25 kontroller | PASS |
| De pakkede ark for Tang (363 KB) og scanner (12 KB) følger kontrakten | PASS |
| Testarena: 21 kontroller af angreb, genstart, udstyr, pause, midlertidige data og spærret trafik | PASS |
| Atlas-kontrol: godkender Tang-skabelonen og afviser fire slags fejl | PASS |
| QC Studios egen build på grenen giver samme kladde | PASS |
| Spillerens animationer i arenaen: 42 kontroller af poser, begge dragter, tilbagefald og skade under blink | PASS |
| De pakkede QC- og NDT-ark følger kontrakten (192 og 203 KB) | PASS |
| Kladde, udgivet spil og `sw.js` uændret | PASS |
| Tegnetid på denne pc: ca. 0,5 ms pr. billede for både ny og nuværende figur | Målt |
| De øvrige 15 bossers tegninger | Venter på grafik, opskrift klar |
| Hele spillet med nye animationer: udstyr, bonusbaner, boss rush, gemte spil | NOT TESTED (ikke lagt ind i kladden) |
| Fysisk telefon og uafhængig visuel gennemgang | NOT TESTED |

## ChatGPTs første kladder (`art/phase4-animation-drafts`, `bae1bc4`) – afløst for Tang
`docs/fase4/sammenligning-kladder.png` viser dem i spillets målestok. Rød ramme: feltet, hvor Tang kan rammes. Blåt: armens start. Lilla: kastets start.

| Kontrol efter pakning med `tools/pak.py` | QC | Tang |
|---|---|---|
| Alle poser fundet | PASS, 18 | PASS, 26 |
| Passer i cellerne | PASS | FAIL: `dead0` og `reach_tell2` er for brede |
| Skarphed | PASS, formindskes til 94 % | FAIL, skal forstørres 1,8 gange |
| Størrelse som WebP | PASS, 192 KB | PASS, 546 KB |
| Greb til scanneren | PASS, målt til kontrakten | – |
| Kropsform passer til træffeltet | PASS (visuelt) | FAIL: ca. 104 enheder bred, træffeltet er 52 |
| Bevægelse i arenaen | PASS | NOT TESTED |
