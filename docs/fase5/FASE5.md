# Fase 5 på kladden

Gren: `dev/fase5`, bygget oven på den samlede fase 4 (`dev/fase4-samlet`, `a051bc3`). Det udgivne spil er ikke ændret.
Koden ligger i `game-src/fase5.js`. Billeder: `fase5.png`.

## Hvad fandtes i forvejen
Alkymist, fem eliksirer, udrustning i fire sjældenheder, byggeri af værktøj, kister og dagens og ugens udfordring fandtes allerede. De er genbrugt og ikke lavet om. Planen på `dev/fase4-finish` (`466c876`) byggede på en ældre udgave og er erstattet af dette dokument.

## De fem systemer
| System | Sådan virker det |
|---|---|
| Bossens kuffert | Hver besejret boss giver værktøj (2 stykker på niveau 1, ét mere pr. niveau) og et trofæ. 18 % chance for en del udrustning. Går fire kufferter i træk uden, er den femte sikker. En bane, der spilles igen, giver mindre |
| Crafting | Alkymisten har fået fanen Byt: 3 stykker værktøj af én slags bliver til 1 af en anden |
| Sætbonusser | Fire sæt: Montør, Tekniker, Vinge og Sikkerhed først. Bonus ved 3 og 5 dele (Sikkerhed først ved 2 og 3) |
| Karakter og talenter | Baner, bosser og missioner giver erfaring. 20 niveauer giver 19 point til 12 talenter i tre grene med 27 trin. Talenter kan nulstilles gratis |
| Missioner | Tre om dagen og to om ugen. De er ens for alle. En klaret mission, der ikke er hentet, udbetales selv, når dagen skifter |

Spilleren finder det hele under »★ Karakter« på forsiden. Missionerne findes også under Udfordringer.

## Valg, der er truffet
- Talenter, sæt, kuffert og erfaring er slået fra i dagens og ugens udfordring, boss rush og world boss, så listerne kan sammenlignes. Missionerne tæller stadig med.
- På banernes egne top 10-lister tæller talenter og sæt med, ligesom udrustning og eliksirer allerede gør.
- Unik udrustning falder aldrig fra en boss. Den skal stadig bygges eller fortjenes.
- Data ligger i nøglen `qcF5` og følger med i gem-koden. Gamle koder virker stadig og sletter intet.
- `kamptest.py` måler kampen uden sætbonus og talenter, så den stadig kan sammenlignes med det udgivne spil. Bonusserne har deres egne kontroller i `fase5test.py`.

## NOT TESTED
- Rigtig telefon.
- Login, rekordlister og gem i skyen med den nye udgave.
- Balance. Alle tal er første bud og ligger samlet øverst i `fase5.js`.
- Gennemgang af andre end udvikleren.
