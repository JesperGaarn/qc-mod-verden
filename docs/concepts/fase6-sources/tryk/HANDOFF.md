# Trykvogteren – fase 6 art handoff

Baseline `dev/fase6` @ `35d135073be9b65e266043fb3f0eb718fd3df7e7`. Original ImageGen raster art, fase 4-stilreference, ingen spilændringer.

| Ark | Øverste række | Nederste række |
|---|---|---|
| tryk-basis.png | idle0, idle1, idle2, idle3 | hurt0, dead0, open0, open1 |
| tryk-gang.png | walk0, walk1, walk2, walk3 | walk4, walk5, over_tell0, over_tell1 |
| tryk-angreb.png | steam_tell0, steam_tell1, wave_tell0, wave_tell1 | wave0, rain_tell0, rain_tell1, rain0 |

## QA, før integration

- PASS: 3 PNG RGBA 1774×887, 24 ikke-tomme celler, 4×2, x-grænser 0/443/887/1330/1774, y-grænser 0/443/887.
- PASS: målt minimum 12 px transparent margin i alle 24 celler. Gulvlinje y=429 lokalt (eksklusiv bbox-kant), fælles 0,948081264 skalafaktor. Idle0–3: 390/395/390/376 px; median 390 px.
- PASS (visuel kontrol): højrevendt, uden bagte effekter, uden skygge, uden tekst; manometer uden viser, åben luge med ild kun open0/open1. Steam: hænder ved maven og pustede kinder; wave: løftet ben; rain: løftede arme og lodret skorsten; over: bredere kedel.
- Pivot: centreret på estimeret fodmidte (mål fra nederste 13 % af silhuetten), baseline fælles; præcis runtime-pivot, eventuel kosmetisk hoppen og læsbarhed på mobil: NOT TESTED. Dead-pose er siddende. Gangen er billedgenereret (ikke rigget); frame-to-frame kontinuitet, tell-silhuetter i bevægelse og game overlay er NOT TESTED.
- QA.json: bbox, margin, højde, alpha, placering og SHA-256 per ark/pose. Alpha <=20 fjernet og ark pakket med ensartet Lanczos-skalering uden kreativ ændring.

Claude: integrér fra denne art-gren i separat dev-map, test kun Trykvogteren i første isolerede testbuild (manometerviser, tydelige varsler i gråtoner og ved mobilstørrelse, pivot, hitbox, open-luge, seks gangframes, og alle angreb). Rapportér PASS/FAIL/NOT TESTED og testlink i #11. Hvis et specifikt felt svigter, giv pose-id, screenshot og måling tilbage. Ingen main/release/live-data ændringer. 
