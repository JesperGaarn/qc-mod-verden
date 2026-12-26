# Fase 2 – Boss- og spillerportrætter (v1.1): testrapport

**Status:** Integreret på kladden (build 20261226205341). Ikke udgivet – live er uændret.
**Pakke:** QC-mod-Verden-Fase-2-v1.1 (erstatter v1.0 og pilotpakken v0.1). I v1.1 er kun `bo.png` (Lasse Bo) ny – de øvrige 15 filer er byte-identiske med v1.0 (md5 tjekket). 15 boss-portrætter + QC-spillerportræt, inkl. de rettede Tang, Luther og Stagis.

**Testmetode:** Automatiske browsertests (Chromium via Playwright) mod det lokalt byggede spil i testtilstand, en gameplay-sammenligning med kladden fra før fase 2, og visuel gennemgang af alle skærmbilleder. Kun emulerede skærme – ikke en fysisk telefon.

**Mærkning:** PASS = testet og i orden · FAIL = testet og fejler · NOT TESTED = ikke testet.

---

## 1. Ændringer og berørte filer

| Fil | Ændring |
|---|---|
| `kladde/img/bosses/*.png` (15 filer) | Nye boss-portrætter fra v1.0-pakken, uændrede (1024 × 1024 PNG med alfakanal). Pilotens tre filer er erstattet. |
| `kladde/img/player/qc-player-vs.png` | Nyt fast QC-spillerportræt. |
| `kladde/index.html` (bygget fra spillets kildekode) | 1) Portræt-kort for alle 15 kind-ID'er (fx `jhh → jan.png`, `morten → morten.png`). 2) VS-introen viser bossens portræt til højre (spejlet, så den kigger mod spilleren) og QC-portrættet til venstre. 3) Billederne hentes først, når de skal bruges: QC-portrættet kort efter start, bossens portræt når banen starter. 4) Navnene rykkes ind mod midten, når der vises portræt, så de ikke ligger hen over hovederne. 5) Replikken ligger over Skyd/Hop-knapperne på telefon (fra piloten). |
| `FASE-2-TEST.md`, `docs/fase2/*.jpg` | Denne rapport og skærmbilleder. |

**Ikke ændret:** gameplay-figurer, animationer, stats, hitboxes, angreb, konti, gemmefiler, progression, sæsoner, spilmekanik, live-versionen og "Nyt i spillet".

**Ikke implementeret:** Portrætter på kortets bane-skilte. Boss-hovederne der er ca. 40 px høje, og et brystportræt med rekvisitter bliver ulæseligt i den størrelse.

**QC-portrættet** er et fast standardportræt. Det viser ikke spillerens valgte hat, pynt eller udrustning, og spillet præsenterer det ikke som en gengivelse af dem.

---

## 2. Resultater pr. boss

Alle tal er målt i testen. "Portræt" = billedet blev vist i VS-introen på mobil (844 × 390), lille mobil (667 × 375) og PC (1440 × 860). "Hitbox" og "Liv" er målt på bossen i kampen. "Gameplay ens" = 20 sekunders simuleret kamp gav præcis samme resultat før og efter fase 2.

| Boss (kind) | Portræt mobil | Portræt lille mobil | Portræt PC | Hitbox (b × h) | Liv | Gameplay ens | Fallback | Visuelt |
|---|---|---|---|---|---|---|---|---|
| Tang (tang) | PASS | PASS | PASS | 26 × 132 | 17 | PASS | PASS | PASS |
| Lasse Bo (bo) | PASS | PASS | PASS | 34 × 102 | 17 | PASS | PASS | PASS (v1.1) – nyt portræt, normalbygget. v1.0-portrættet var FAIL (for tyk, Jesper) og blev taget ud indtil v1.1. Se `docs/fase2/lasse-bo.jpg` |
| Julian (jul) | PASS | PASS | PASS | 26 × 112 | 17 | PASS | PASS | PASS |
| Jari (jari) | PASS | PASS | PASS | 25 × 108 | 17 | PASS | PASS | PASS |
| Palle (palle) | PASS | PASS | PASS | 24 × 66 | 17 | PASS | PASS | PASS – replikken dækker bunden af gaven |
| Luther (luther) | PASS | PASS | PASS | 28 × 120 | 17 | PASS | PASS | PASS |
| Lasse og Monika (lasse) | PASS | PASS | PASS | 34 × 82 | 17 | PASS | PASS | PASS – begge figurer og dukkekrydset er synlige |
| Stagis og Glimt (morten) | PASS | PASS | PASS | 26 × 112 | 17 | PASS | PASS | PASS – Glimt og Stagis er begge synlige |
| Jørgen (jorgen) | PASS | PASS | PASS | 36 × 94 | 16 | PASS | PASS | PASS |
| Jan (jhh) | PASS | PASS | PASS | 36 × 112 | 31 | PASS | PASS | PASS |
| Piet (piet) | PASS | PASS | PASS | 26 × 136 | 42 | PASS | PASS | PASS |
| Team Lead (tl) | PASS | PASS | PASS | 26 × 136 | 17 | PASS | PASS | PASS |
| Group Lead (gl) | PASS | PASS | PASS | 26 × 136 | 17 | PASS | PASS | PASS – navnet står tæt på "VS" på lille mobil, men kan læses |
| AMR (amr) | PASS | PASS | PASS | 26 × 140 | 17 | PASS | PASS | PASS |
| TR (tr) | PASS | PASS | PASS | 26 × 136 | 17 | PASS | PASS | PASS |
| QC-spiller | PASS | PASS | PASS | – | – | – | PASS | PASS |
| Kasper (kasper, ikke i pakken) | Tegnet figur (forventet) | Tegnet figur (forventet) | Tegnet figur (forventet) | 30 × 110 | 17 | PASS | – | PASS |

---

## 3. Skærmbilleder

Mobil, liggende (844 × 390) – Tang, Lasse Bo, Julian, Jari, Palle, Luther, Lasse/Monika, Stagis/Glimt:
![Mobil 1](docs/fase2/mobil_1.jpg)

Mobil, liggende – Jørgen, Jan, Piet, Team Lead, Group Lead, AMR, TR, Kasper (uden portræt):
![Mobil 2](docs/fase2/mobil_2.jpg)

Lille mobil (667 × 375):
![Lille mobil 1](docs/fase2/lille-mobil_1.jpg)
![Lille mobil 2](docs/fase2/lille-mobil_2.jpg)

PC (1440 × 860):
![PC 1](docs/fase2/pc_1.jpg)
![PC 2](docs/fase2/pc_2.jpg)

Fallback – alle portrætfiler blokeret (Tang, Lasse, Stagis, Jan):
![Fallback](docs/fase2/fallback.jpg)

Langsom forbindelse – Lasse og Stagis, mens billederne stadig hentes, og efter de er hentet:
![Langsom](docs/fase2/langsom.jpg)

---

## 4. Kontrolpunkter

| # | Kontrol | Resultat | Detaljer |
|---|---|---|---|
| 1 | Ens skalering | PASS | Alle portrætter, også QC, tegnes i samme kvadratiske felt: højst 64 % af skærmhøjden, 34 % af bredden og 460 px. |
| 2 | Contain, ingen beskæring af hoveder, rekvisitter eller navne | PASS | 1:1 i et kvadratisk felt. Hoveder, rekvisitter og navne er hele på alle 48 VS-billeder. Brystet flugter med bunden af feltet. |
| 3 | Spejling | PASS | Bossen spejles og kigger mod QC. QC-portrættet spejles ikke, så det kigger mod bossen. |
| 4 | Gennemsigtighed | PASS | 39–61 % gennemsigtige pixels pr. fil. Ingen hvid kasse eller kant mod baggrunden. |
| 5 | Billedkvalitet | PASS | 1024 px kilde vises ved højst ca. 460 css-px med glat nedskalering. Ingen pixelering ved 2× opløsning. |
| 6 | Sammensatte portrætter (Lasse/Monika, Stagis/Glimt) | PASS | Begge figurer i hvert billede er synlige og ubeskårne på alle tre skærme. |
| 7 | Ikke-mappede bosser bruger tegnet grafik | PASS | Kasper viser sin tegnede figur. |
| 8 | Fallback ved manglende billede | PASS | Med alle portrætfiler blokeret viste alle 15 bosser og QC deres tegnede figur. Ingen fejl. |
| 9 | Langsom forbindelse | PASS | Mens billederne blev holdt tilbage, viste Lasse, Stagis og Tang tegnede figurer. Efter billederne kom frem, viste de næste VS-introer portrætterne. Et billede skifter aldrig midt i en intro. |
| 10 | Datamængde | PASS | Ved opstart hentes kun hjemmebanen og QC-portrættet. Bossens portræt hentes først, når banen starter (målt: `jan.png` ved Jans bane). |
| 11 | Gameplay, animationer og hitboxes uændrede | PASS | 20 sekunders simuleret bosskamp for 16 bosser, med tilfældigheden nulstillet til samme seed før hver kamp: Bossens tilstand, position, liv og størrelse var identiske før og efter i alle målinger. Gameplay-figurerne tegnes af uændret kode. **Rettelse til v1.0-rapporten:** Den første testmetode seedede kun ved sidestart, så spillets egen løkke kunne bruge tilfældige tal mellem kampene. En kørsel af samme build mod sig selv gav derfor 3 falske forskelle. Metoden er rettet (kontrol: samme build mod sig selv = 0 forskelle), og resultatet ovenfor er fra den rettede metode. |
| 12 | Regression: fuld gennemspilning | PASS | Testen af alle 18 baner, gem-kode og ny enhed kører som før. |
| 13 | Regression: dagens udfordring og boss rush | PASS | Boss rush: 16 af 16 bosser besejret, ingen fejl. |
| 14 | Ingen JavaScript-fejl | PASS | 0 fejl i alle kørsler. |
| 15 | Portrætter i boss rush og world boss | NOT TESTED | De bruger samme VS-intro og samme indlæsning, men det er ikke kørt med VS-introen slået til. |
| 16 | Fysisk telefon | NOT TESTED | Kun emulerede skærme. |
| 17 | Den udgivne kladde-URL | NOT TESTED | Testet lokalt på samme filer, der er lagt på kladden. |

---

## 5. Fejl, rettelser og bemærkninger

1. **Navnene lå hen over portrætterne** (fra piloten). **Rettet:** Boss- og QC-navnet rykkes ind mod midten, når der vises portræt.
2. **Replikken blev dækket af Skyd-knappen på telefon** (eksisterende fejl). **Rettet i piloten:** Replikken ligger over knapperne. Den dækker til gengæld en smule af bunden af nogle portrætter (fx Palles gave). Det er valgt, så replikken altid kan læses.
3. **Store filer** (ikke rettet): De 16 PNG'er fylder ca. 11 MB tilsammen. Det dæmpes ved kun at hente det portræt, der skal bruges. **Anbefaling:** Konverter til WebP (typisk 80–90 % mindre). Det kræver Jespers godkendelse, fordi pakken angiver PNG.
4. **Group Lead på lille mobil:** Det lange navn står tæt på "VS", men kan læses. Ingen rettelse nødvendig.

---

## 6. Anbefalinger til fremtidige portrætter

- Behold formatet: 1024 × 1024 PNG med alfakanal, brystportræt, vendt let mod højre, ingen tekst.
- Lad brystet gå helt ned til bundkanten. Så flugter det med VS-feltet.
- Hold hoveder og vigtige rekvisitter i den øverste ⅔ af billedet. Den nederste del kan blive dækket af replikken på telefon.
- Sammensatte portrætter (to figurer) fungerer fint, når begge holder sig inden for billedet.
- Bosser uden portræt endnu: Kasper og de to bonusbaner. De viser deres tegnede figur.
