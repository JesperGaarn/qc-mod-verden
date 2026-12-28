# Fase 5 — talentikoner og bosskuffert

Original grafik, følger AI-GUIDE. Ingen ændring af mekanikker, talent-ID'er eller spilfiler. Kilder til Claude (ikke pakket runtime). Brug contain, ens visuel størrelse og kontroller alpha/crop. Ikoner skal være læsbare ved 28–40 CSS px; gem evt. i 512×512 RGBA-celler eller WebP. Fallback kan fortsat være tekst.

## talent-atlas.png
4 kolonner × 3 rækker. Rækkefølgen er den eksisterende F5T-kontrakt; rækkerne svarer til Kamp, Sikkerhed, Samler. Ingen tekst i grafikken. Klip celler efter faktiske dimensioner og verificér at symbolerne er selvstændige; hvis layout afviger, brug de angivne symboler frem for blind klipning.

| Række | Kolonne | ID | Navn | Motiv |
|---|---:|---|---|---|
| 1 | 1 | blik | Skarpt blik | Scanner og sigte |
| 1 | 2 | greb | Fast greb | Handske/skjold |
| 1 | 3 | bryg | Stærk bryg | Potion med gnist |
| 1 | 4 | slut | Afslutteren | Slag/knust plade |
| 2 | 1 | tid | God tid | Stopur |
| 2 | 2 | puls | Rolig puls | Hjerte/pulslinje |
| 2 | 3 | polst | Ekstra polstring | Sikkerhedsvest |
| 2 | 4 | hjælp | Førstehjælp | Førstehjælpskasse |
| 3 | 1 | tå | Let på tå | Løbestøvle |
| 3 | 2 | øje | Skarpt øje | Lup/værktøj |
| 3 | 3 | held | Heldig hånd | Firkløver |
| 3 | 4 | genbrug | Genbrug | Potion og genbrugspile |

## boss-kuffert.png
Originalt inspektionsværktøjskuffert-ikon. Brug ved bossens loot-resultat og eventuelt relevant belønningsoversigt. Vis stadig tydelig tekst og antal; undgå at ikonet optager plads fra handlinger på 568×320/667×375.

## QA
Isoleret fase 5-talent UI med alle state-varianter (låst, valgt, lært, max), og kuffert med/uden udstyr. Tekst må ikke overlappe, ikonet må ikke stå alene i stedet for label; dansk og engelsk, reduced-motion, touchmål, fallback hvis atlas ikke indlæses. Ingen balance- eller ejerskabsændring ved integration. Ingen merge/main/release.
