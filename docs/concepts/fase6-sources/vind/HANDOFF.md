# Vindgiganten – fase 6 art handoff

Baseline `dev/fase6` @ `35d135073be9b65e266043fb3f0eb718fd3df7e7`. Original ImageGen raster, samme tegnestil som Trykvogteren og fase 4. Stormfugl med fyrtårnskrop, blågrønne vinger og fyrlygte som svaghed.

| Ark | Øverste række | Nederste række |
|---|---|---|
| vind-basis.png | idle0, idle1, idle2, idle3 | hurt0, shift0, open0, open1 |
| vind-angreb1.png | gust_tell0, gust_tell1, gust0, gust1 | feather_tell0, feather_tell1, chain_tell0, chain_tell1 |
| vind-angreb2.png | chain0, chain1, whirl_tell0, whirl_tell1 | whirl0, whirl1, fall0, fall1 |

- PASS: 3 PNG RGBA 1774×887, 4×2 celler, 24 ikke-tomme poses, mindst 12 px transparent margin, gulvlinje lokal y=429 (eksklusiv bbox-kant), idle 399/399/399/386 px (median 399), fælles skala 0,939462.
- PASS visuelt: rykket tilbage/frem vinge, højt løftede vinger, løftet fod, indsvøbte vinger, åben chest-luge med lys kun i open, ingen tegnede VFX/skjold/kæde. Rolige fall-poser. Ingen walk. 
- Gust1 blev billedgenereret særskilt og pakket i originalcellen (399 px råposehøjde) for at overholde margin og holde idle-skalaen. Vingernes rækkevidde i atlas er under 442 px.
- QA.json dokumenterer bbox, margin, højde, alpha, placering og SHA-256. Fodpivot er en geometrisk estimat fra nederste 13 % af silhuetten. Runtime pivot, præcise hitbox/wing-space-kollisioner, mobil-læsbarhed, animation i bevægelse og overlay: NOT TESTED. 
- Claude tester Vindgiganten isoleret (varsler i gråtoner og mobil, 116×190 hitbox, vinger, faseovergang, sårbarhed og shield som game overlay). Rapportér PASS/FAIL/NOT TESTED i #11 og fremhæv eventuelle pose-id'er til rettelse. Ingen main/release/live-data.
