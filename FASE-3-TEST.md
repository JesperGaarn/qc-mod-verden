# Fase 3 – Banebaggrunde (pilot v0.1): testrapport

**Dato:** 26-12-2026
**Pakke:** QC-mod-Verden-Fase-3-v0.1 (tang.png, bo.png, jul.png – 1672 × 941 PNG, RGB)
**Commit (kode og billeder på kladden):** `13d21c7` – build 20261226214331
**Hvor:** kun `kladde/`. Live-versionen er ikke ændret. Ingen changelog-punkter, fordi det er ren grafik.

## Testmiljø
- Headless Chromium (Playwright) mod en lokal kopi af kladde-buildet. Sammenligningsbuildet "før" er den samme kode uden fase 3.
- Skærme: mobil 844 × 390, lille mobil 667 × 375, bred mobil 915 × 412 (alle med touch) samt PC 1440 × 860 og tablet 1024 × 768.
- Der er ikke testet på en fysisk telefon. Se "Ikke testet".

## Hvad der er lavet
| Del | Løsning |
|---|---|
| Filer | `kladde/img/levels/tang.png`, `bo.png`, `jul.png`, kopieret uændret fra pakken. |
| Mapping | `LVIMG` mapper baneindeks/kind til fil: 0 → tang, 1 → bo, 2 → jul. Visningsnavne og oversættelser bruges ikke. |
| Indlæsning | Billedet hentes, når banen startes (`fresh`). Billeder fra andre baner frigives samtidig, så der højst ligger ét banebillede i hukommelsen. |
| Skalering | Billedets gulvlinje lægges præcis på spillets gulv (gy). Skaleringen er `k = gy / FY`, ens i bredde og højde, så billedet aldrig strækkes. Billedets top rammer skærmens top. |
| Gulvlinje (FY), målt pr. billede | Tang 688 px (0,73), Lasse Bo 680 px (0,72), Julian 711 px (0,76). |
| Under gulvet | Billedets eget gulv tegnes aldrig. Under gy tegnes banens gamle pit-farve, og spillets eget gulv tegnes ovenpå. Huller ser derfor ud som før og ligner ikke sikkert gulv. |
| Parallax | `cam × 0,2`. |
| Gentagelse | Billedet gentages vandret med 140 px (billedpixels) overlap og en blød crossfade i overlappet. Der bruges ingen spejling. |
| Fallback | Er billedet ikke hentet, eller er det fejlet, tegnes den gamle kodede baggrund. Når billedet så kommer, toner det ind over 0,6 s. Det skifter aldrig hårdt midt i banen. |
| Mørklægning | Mørklægningen i `drawM` er sænket, når billedet vises: Tang 0,34 → 0,16, Lasse Bo 0,06 → 0,04, Julian 0,20 → 0,12. Med den gamle værdi blev billederne mudrede. Den gamle værdi gælder stadig for fallback. |
| Uændret | Ambient-effekter (støv, fugle, gnister), alle andre baner, world boss, gulve, huller, platforme, fjender, kollision, kamera, zoom, HUD, bosser og portrætter. |

## Resultater
| # | Test | Resultat | Hvordan |
|---|---|---|---|
| 1 | Billedet vises på alle tre baner | PASS | 75 skærmbilleder: 3 baner × 5 skærme × (start, midte, slut, midte med blik mod venstre, bosszoom). Billedet var aktivt i alle 75. |
| 2 | Skalering uden strækning på forskellige skærmformater | PASS | Samme `k` i begge akser. Visuelt tjekket på 5 formater fra 667 × 375 til 1440 × 860 og 1024 × 768 (4:3). Se `docs/fase3/sizes.jpg`. |
| 3 | Bosszoom | PASS | Zoom 0,95 i alle 15 bosstest. Billedet følger med, fordi gy og vw ændres, og bliver ikke klippet i toppen. |
| 4 | Begge kameraretninger | PASS | Kameraet er stillet både med spilleren vendt mod højre og mod venstre. Baggrunden flytter sig med `cam × 0,2` i begge retninger. |
| 5 | Sømme ved gentagelse | PASS | To overgange pr. bane er lagt midt på skærmen (`docs/fase3/somme.jpg`). Der er ingen synlig kant. Rå kantforskel uden crossfade: Tang 28,2 (tydelig søm), Lasse Bo 10,0 (svag), Julian 1,6 (usynlig). Crossfaden skjuler Tangs søm. Med parallax 0,2 når en hel bane kun lige at rulle ca. én gentagelse igennem på mobil. |
| 6 | Huller kan ses tydeligt | PASS | Hullerne viser pit-farven fra gulvhøjde og ned, som før. Billedets gulv vises ikke. Se fx `tang.jpg` (midte og slut). |
| 7 | Platforme, fjender og pickups kan læses | PASS med bemærkning | Alt kan ses, og figurerne har mørk kontur. Se bemærkning B1 om møbler, der ligner afsatser. |
| 8 | Fallback ved blokeret billede | PASS | Med alle billeder blokeret var baggrunden pixel-identisk med buildet før fase 3 på alle tre baner (maks. pixelforskel 0). |
| 9 | Langsom forbindelse | PASS | Billedet blev holdt tilbage, mens banen startede: den gamle baggrund blev vist. Da billedet kom, tonede det ind (`langsom_fade`), og bagefter vistes det nye billede. Ingen fejl. |
| 10 | Øvrige baner og world boss uændrede | PASS | Pixel-sammenligning før/efter med frosset tid og fast tilfældighed for de 15 andre baner (3–11 og 13–18) og world boss: pixelforskel 0 på alle. Banen med kind `bandit` (12) indgår ikke i test eller rapport. |
| 11 | Gameplay uændret | PASS | 20 sekunders simuleret bosskamp med samme seed for 16 bosser. Tilstand, position, liv og hitbox var identiske før og efter. |
| 12 | Regression | PASS | Fuldt gennemløb: alle baner og boss rush med 16 af 16 bosser. Ingen JavaScript-fejl. |
| 13 | Ydelse (headless, ikke telefon) | PASS med forbehold | Gennemsnitlig tid pr. frame ved 844 × 390 med DPR 2: Tang 6,2 → 7,1 ms, Lasse Bo 7,3 → 6,8 ms, Julian 5,4 → 3,7 ms. Begge ligger langt under 16,7 ms. Kan ikke overføres direkte til en telefon. |
| 14 | Hukommelse | PASS | Efter Tang → Lasse Bo → Julian lå kun Julians billede i hukommelsen. Pr. bane bruges ca. 12 MB (billede + crossfade-kopi). |
| 15 | JavaScript-fejl | PASS | 0 fejl i alle kørsler. |

### Ikke testet
| Test | Status |
|---|---|
| Fysisk telefon (ydelse, skarphed, varme) | NOT TESTED |
| Den deployede kladde-URL i en rigtig browser | NOT TESTED – billedfilerne er kun tjekket for, om de kan hentes |
| Dagens udfordring, ugens bane og boss rush med billedbaggrund | NOT TESTED – samme tegnekode som almindelige baner, men ikke kørt separat |

## Fundne problemer
| ID | Alvor | Problem | Status |
|---|---|---|---|
| F1 | Rettet | Den første crossfade-kode gjorde gentagelserne helt gennemsigtige: `destination-in` sletter alt uden for det tegnede område. Det er fanget i test og rettet med én samlet gradient. | Rettet før commit |
| B1 | Middel | Møbler i baggrunden ligner afsatser i platformhøjde: Tangs skrivebord og lampe, Julians arbejdsborde og Lasse Bos picnicbord og campingvogn. En spiller kan tro, at man kan stå på dem. Platformene er hvide og stribede, så de kan skelnes, men i fart kan man blive forvirret. | Åben – se anbefaling 3 |
| B2 | Lav | Opløsningen er for lav på PC og tablet. Ved 1440 × 860 vises billedet ca. 1,1 gang forstørret ved DPR 1 og ca. 2,3 gange ved DPR 2, så det bliver lidt blødt. På mobil er det cirka 1:1. | Åben – se anbefaling 1 |
| B3 | Lav | Filerne er store: 1,5–1,7 MB PNG pr. bane, 4,9 MB i alt for tre baner. Med 18 baner bliver det ca. 30 MB. | Åben – se anbefaling 6 |
| B4 | Lav | Billedernes nederste ca. 25 % (gulvet) vises aldrig, fordi spillets eget gulv dækker det. Det er korrekt i forhold til gameplayet, men det er spildt billedflade. | Åben – se anbefaling 2 |
| B5 | Kosmetisk | Lasse Bos bane har stadig sine gamle ildfluer i ambient-laget, også i dagslys. | Bevaret med vilje (ambient må ikke ændres) |

## Anbefalinger til de resterende baner (standard)
1. **Størrelse:** Lever i 2508 × 1411 eller 3344 × 1882 (16:9), så billedet er skarpt på PC og tablet. Spillet skalerer selv ned.
2. **Gulvlinje:** Læg gulvlinjen på præcis 75 % af højden (y = 0,75 × H), og lad den være vandret og lige over hele bredden. Ting skal stå på gulvlinjen. Under linjen er der intet behov for detaljer: et roligt område i én farve er nok, da det ikke vises.
3. **Nederste tredjedel over gulvet** (fra 0,50 H til 0,75 H) er platformhøjde. Undgå vandrette flader, der ligner noget, man kan stå på (borde, hylder, kasser, kanter). Hvis de skal være der, så hold dem lave i kontrast og skrå eller afrundede.
4. **Kanter der passer sammen:** Lad billedets venstre og højre kant mødes uden søm. Brug samme kantmotiv i begge sider, fx samme søjle eller væg. Undgå unikke genstande på de yderste ca. 150 px, fordi crossfaden ellers viser dem halvt gennemsigtige.
5. **Lys og kontrast:** Midtonerne skal holdes rolige, da figurer, pickups og fjender skal kunne ses ovenpå. Undgå store hvide eller stribede områder i platformhøjde, fordi platformene selv er hvide med røde striber.
6. **Format:** Konvertér til WebP (kvalitet ca. 85). Forventet 150–300 kB pr. bane mod 1,5 MB som PNG. Det kræver kun en ændring af filendelsen i `LVIMG`.
7. **Pr. bane i handoff:** Angiv den målte gulvlinje (FY) i pixels, og om kanterne er lavet til at kunne gentages. Så kan værdien sættes direkte i `LVIMG`.
8. **Parallax 0,2 og crossfade 140 px** fastholdes som standard. Med den parallax ses en gentagelse sjældent.

## Skærmbilleder (`docs/fase3/`)
- `tang.jpg`, `bo.jpg`, `jul.jpg` – mobil: start, midte, slut, midte med blik mod venstre og bosszoom, plus PC midte.
- `sizes.jpg` – lille mobil, bred mobil og tablet.
- `somme.jpg` – gentagelsesovergange midt på skærmen.
- `fallback.jpg` – langsom forbindelse (før, toning, efter) og blokerede billeder (gammel baggrund).
