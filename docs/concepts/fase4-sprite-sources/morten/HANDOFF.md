# Stagis (morten) – kildespriteark, pakke 3

Originale kildeark til `docs/fase4/BOSSER.md` på dev/fase4-klar. Design: turkis kasket med gul prik, synlig brun hårknold, skæg, blå jakke med hvid stribe, orange rygsæk, mørke bukser, røde sko; Glimt med to følehorn og gul halekugle. Ingen gameplayændring.

- morten-basis.png: 8 poser, idle0–3, hurt0, dead0, crouch0–1.
- morten-gang.png: 8 poser, walk0–5, leap_up0, leap_down0.
- morten-angreb.png: 6 poser, cash_tell0–1, cash_release0, car_tell0, car0–1. To sidste celler skal være tomme.

Kontrol af originalerne: alle 1774×887 RGBA. Alpha>=128 giver 8/8/6 besatte felter, ingen synlig figur i de sidste to angrebsfelter. Lav-alpha-støj i de to tomme felter (3536/1731 pixels med alpha>0); rens ved pakning og kontroller gennemsigtighed. Min. afstand til cellekant ved alpha>=128: basis 17px, gang 6px (leap_up0), angreb 15px. Idle er ca. 400px høj mod brief ca. 330px; brug én fælles skalafaktor, kontrollér hovedstørrelser, gulvlinje og Glimt/car-hitfelt. Walk0/3 og 2/5 er visuelt meget ens, kontrollér benenes skifte og ret kun ved nødvendighed. Første cash-varsel har tom hånd tilbage/over skulderen og andet tom hånd over hovedet; projektil indsættes af spillet. Ingen test i engine her.

Claude: kør pak.py og bosstest.py pr. boss, verificér animationer i begge retninger, dokumentér kamptest og sammenligning; ikke ændre hitbox, timing, kladde eller main. Ingen release.
