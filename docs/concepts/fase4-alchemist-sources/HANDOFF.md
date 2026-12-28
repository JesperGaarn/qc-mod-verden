# Alkymisten – grafikoplæg, ikke gameplaygodkendelse

Originale illustrationer til QC mod Verden, 28.12.2026. Ingen ekstern IP eller arbejdssystemer. Branch er kun kildegrafik/brief. Ingen release.

## Hjemmebane
- `alchemist-home.png`: 1672×941 RGB, visuelt forslag baseret på den nuværende `kladde/img/home-aalborg.webp`. **IKKE en pixelidentisk erstatning**: billedgeneratoren kan have ændret små detaljer. Brug den som vejledning, ikke som ny baggrund.
- `alchemist-bod.png`: 1448×1086 RGBA, selvstændig lilla/creme markise, egetræ, kolber, urter og bryggekedel; ingen skilte/tekst. Synlig alpha>=128 bbox x210–1220, y76–1019.
- Anbefalet placering på uændret 1672×941 hjemmebaggrund: tegn hele PNG'en i rect x625 y331 w400 h300, synlig bod ca. x683–962 y352–613. Tilpas med samme k/ox/oy som homePic. Beregn hitfelt fra den synlige bod, ikke transparent padding. Bevar parkering og eksisterende hotspot-koordinater; test kollisionsfri placering/layout ved de samme 33 skærmstørrelser. Evt. lokal kontakt-/sæson-skygge kan tilføjes i rendereren. Klikbart skilt/label tegnes i kode.
- Alchemist åbner senere bryggeri/crafting. Ingen opskrifter, økonomi eller knapper fastlåst endnu.

## Potions
Hver PNG er selvstændig og 512×512 RGBA, eksporteret proportionalt fra en original 1254×1254 firkantet tegning. Forskellige former, farver, emblem; ingen læselig tekst.

| ID/fils navn | Visuelt navn | Foreslået virkning (ikke godkendte tal) |
|---|---|---|
| potion-stun.png | Stun-granat | Kastes på bossen, kort bedøvelse ved et gyldigt træf. Ingen skade nødvendig; undgå chain-stun (immunitetsvindue/cooldown). |
| potion-skade.png | Slagkraft | Øger spillerens skade midlertidigt. |
| potion-skjold.png | Stålskjold | Absorberer ét gyldigt træf eller giver kort beskyttelse; må ikke dubleres med eksisterende immunitet. |
| potion-fart.png | Overgear | Midlertidig løbefart. Afstem mod eksisterende gule Turbo (skudtempo) og stats. |
| potion-helbred.png | Helbredseliksir | Gendanner begrænset tabt liv, aldrig over max. |

Alle effekter, varighed, ressourceomkostning, adgang, lager og brugskontrol afventes Jespers godkendelse. Forslag, ikke ny mekanik. Brug eksisterende ikoner for blå immun og gul turbo uændret; ekstra eliksirer må ikke automatisk ændre nuværende regelværk. Claude integrerer graffiler på kladden, laver en separat alchemist-test med UI-prototype, og tester efter særskilt aftale. Isoleret boss-test for stun skal indeholde kun bossen; mål angrebstiming, stun-slut, ingen permanent stun og korrekt gemt data. Dokumentér PASS/FAIL/NOT TESTED. Ingen merge/release. Grafikken er ikke testet i engine.