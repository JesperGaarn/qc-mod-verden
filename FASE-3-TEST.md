# Fase 3 – Banebaggrunde: samlet testrapport

**Dato:** 27-12-2026
**Gren:** `feature/fase3-complete` (draft PR mod `main`). Ingen ændring af live-root. Ingen release.
**Base:** `main` efter release af fase 2 + fase 3-pilot + point/save (build 20261227105643).
**Grafikkilder:** ChatGPT-serier 02–05, bonus-prototyper og final-background (issue #8):
`art/phase3-batch-02` (92b4a51), `-batch-03` (3130a87), `-batch-04` (288ca30), `-batch-05` (66880fa), `-bonus-prototypes` (622303e), `-final-background` (aae616e).

## Hvad er gjort
- **16 banebaggrunde integreret** via `LVIMG` med målt gulvlinje (FY) og mørklægning (DIM) pr. billede. Alle 1672×941 PNG RGB (AI-GUIDE-format bevaret — ingen stiltiende formatændring).
- **Palle afelvet** (se nedenfor): nyt portræt, afelvet figur, nyt banenavn, nye replikker, normalt værksted med diskret julepynt.
- **UT-surf (17):** baggrundsbillede integreret i `bgSurf` med parallax og gentagelses-crossfade; A-SCAN-indikatorer og bølger bevaret ovenpå.
- **Vinge-skate (18):** vævs-teksturen lagt på tunnelens fjernmotiv i `t3Draw`. Den eksisterende pseudo-3D-tunnel er bevaret (se bemærkning S1).
- **Kildekoden er lagt i `game-src/`**, så arbejdet er bevaret og kan bygges/fortsættes lokalt (se anbefaling R1).

## Banestatus
Floor = målt gulvlinje (FY) i px af 941. Alle baner: billede vises, fallback virker, 0 JS-fejl.

| # | Bane | Fil | FY | DIM | Status |
|---|---|---|---|---|---|
| 0 | Tangs Bibliotek | tang | 688 | .16 | PASS (pilot) |
| 1 | Lasse Bos Campingplads | bo | 680 | .04 | PASS (pilot) |
| 2 | Julians Værksted | jul | 711 | .12 | PASS (pilot) |
| 3 | Jaris Nathold | jari | 720 | .05 | PASS |
| 4 | Palles Værksted | palle | 717 | .04 | PASS (afelvet) |
| 5 | Luthers Mansion | luther | 728 | .04 | PASS |
| 6 | Lasses Omklædning | lasse | 710 | .09 | PASS (Monika-boss uændret) |
| 7 | Stagis' Monsterdal | morten | 673 | .07 | PASS |
| 8 | Jørgens Losseplads | jorgen | 721 | .05 | PASS |
| 9 | Jans Mødelokale | jhh | 664 | .04 | PASS |
| 10 | Piets Kontor | piet | 710 | .04 | PASS (FY målt igen; auto-detektor ramte vindueskant) |
| 11 | Møgsvinene | kasper | 692 | .04 | PASS |
| 12 | (skjult bane) | bandit | 696 | .04 | PASS |
| 13 | Teamlead-kontoret | tl | 716 | .09 | PASS |
| 14 | Group Leads Mødelokale | gl | 713 | .04 | PASS |
| 15 | Produktionshallen | amr | 711 | .04 | PASS |
| 16 | Frokoststuen | tr | 721 | .05 | PASS |
| 17 | UT-surf | surf | 716 | – | PASS |
| 18 | Vinge-skate | skate-texture | – | – | PASS (prototype, se S1) |

## Palle
- **Portræt:** byttet til batch-02-portrættet (grå kollega, mørke briller, skægstubbe, blå arbejdsskjorte). Erstatter nisse-portrættet. Se `docs/fase3/palle_portraet_foer_efter.jpg`.
- **Figur i kampen:** afelvet i `palle()` — rød nissefrakke/ærmer → blå arbejdsskjorte; bælte + gul spænde fjernet (blå); nisseskæg → lette skægstubbe; mørke briller tilføjet; gråt hår bevaret. Størrelse/hitbox uændret (han var i forvejen den laveste boss).
- **Bane:** baggrunden er et normalt værksted (værktøjstavle, høvlebænk, reoler) med diskret julepynt (guirlande + julestjerner). Se `docs/fase3/palle_bane.png`.
- **Tekst:** banenavn "Palles Nisseværksted" → "Palles Værksted"; VS-replik "Ho ho ho … NEJ!" → "Nej nej nej, lav det om!"; entre-replik "Hi hi hi! Nå, lille ven?" → "Nå, lille ven? Det dur ikke."; fjende "Drillenisse" → "Rod". EN-oversættelser opdateret.
- **Kind-ID, chunks, hp, hastigheder og kollision uændret.**

## Testresultater
| Test | Resultat | Evidens |
|---|---|---|
| `python3 tools/qa.py kladde` | PASS | 0 fejl, 0 uden for skærm, 33 skærmbilleder |
| Alle 18 baner renderet in-game (mobil 844×390) | PASS | `docs/fase3/fase3_baner_1.jpg`, `fase3_baner_2.jpg` — baggrund vises, gulvlinje flugter, platforme/fjender/pickups læsbare |
| Skalering (billedets gulvlinje lagt på spillets gulv, ens i begge akser) | PASS | Ingen strækning på de testede størrelser |
| Gulvlinje pr. billede (FY målt) | PASS | Tabel ovenfor; piet genmålt |
| Huller viser pit-farve, ikke billedets gulv | PASS | Pr.-bane PIT-farve sat |
| Fallback (alle banebilleder blokeret → tegnet baggrund) | PASS | 0 JS-fejl på alle 18 baner, ingen anomalier |
| Bosszoom | PASS | Palle-kamp renderet med zoom uden klip (`docs/fase3/palle_bane.png`) |
| Gameplay/bossmekanik uændret | PASS | Boss rush: 16 af 16 bosser besejret, 0 JS-fejl |
| Regression (fuldt gennemløb) | PASS | Boss rush gennemført, ERRS [] |
| JavaScript-fejl | PASS | 0 i alle kørsler |
| UT-surf billede + A-SCAN/bølger | PASS | `fase3_baner_2.jpg` (17_surf) |
| Vinge-skate tunnel med tekstur | PASS | `fase3_baner_2.jpg` (18_skate); renderer uden fejl |
| Point/save, vælg-bane på kort, progression | PASS (uændret kode) | Ingen ændring i den kode i denne fase; testet ved sidste release |

### NOT TESTED
| Punkt | Hvorfor |
|---|---|
| Fysisk telefon (ydelse, skarphed, varme) | Kan ikke testes her |
| Deployet URL | Dev-gren deployer ikke; GitHub Pages kører kun fra main |
| Uafhængig visuel QA | Ikke udført endnu |
| Langsom forbindelse / sømme pr. ny bane | Samme crossfade-mekanisme som piloten (dér PASS); ikke gentestet pr. ny bane |
| Hukommelse over lang session | `lvLoad` frigiver andre baners billeder (kun ét ad gangen, som piloten); ikke langtidstestet |

## Fundne bemærkninger
| ID | Alvor | Bemærkning | Status |
|---|---|---|---|
| S1 | Middel | Vinge-skate-teksturen er en prototype. Tunnelen i `t3Draw` er en pseudo-3D-renderer, hvor korrekt perspektiv-mapning af en tekstur på ringene er høj risiko. Teksturen er derfor lagt diskret på tunnelens fjernmotiv (som overdragelsen foreslog: "behold eksisterende fjernmotiv indtil prototype viser behov"). Fuld tunnel-teksturering er ikke lavet. | Åben – kræver beslutning |
| B1 | Lav | Møbler i nogle baggrunde (kontorer, mødelokaler, værksted) ligger i platform-højde og kan ligne afsatser. Platformene er hvide/stribede og kan skelnes. Fra piloten. | Åben |
| B2 | Lav | Opløsning: 1672×941 PNG er lidt blødt på store skærme (PC/tablet). AI-GUIDE-format bevaret bevidst; WebP/højere opløsning er en separat beslutning. | Åben |
| B3 | Lav | Filstørrelse: 16 nye PNG'er. WebP ville reducere markant. | Åben |

## Godkendelsespunkt
Fase 3 er funktionelt færdig på dev-grenen: alle 19 baner har integreret grafik, Palle er afelvet, og QA er grøn på det, der kan testes her. **Afventer Jespers "release"** før live. Ingen fase 4 påbegyndt.
