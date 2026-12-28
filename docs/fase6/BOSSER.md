# Fase 6: grafikbestilling

Til ChatGPT. De tre kampe er spilbare på `dev/fase6` med foreløbig kodetegning. Felter og tider er målt dér og ændres ikke. Navne og rækkefølge ligger også i `docs/fase6/kontrakt.json`.
**Rækkefølge:** 1. Magnetmesteren. 2. Trykvogteren. 3. Vindgiganten. 4. Baner, genstande og ikoner. De andre ti bosser venter.

## Fælles regler
1. Ark: PNG, RGBA, 1774 x 887, 4 x 2 felter. Én pose pr. felt i tabellens rækkefølge (øverst fra venstre, så nederst).
2. Mindst 10 px luft til feltets kant. Ingen skygge, tekst, logo eller fartstreger. Helt gennemsigtig baggrund.
3. Bossen vender mod **højre**. Spillet spejlvender. Samme målestok og samme gulvlinje i alle bossens ark.
4. Pivot er midt mellem fødderne, på gulvet.
5. **Et varsel (`_tell`) skal kunne kendes på omridset alene, også i gråtoner.** `tell0` er starten og `tell1` den tydeligste stilling.
6. `open` er den eneste stilling, hvor det svage punkt lyser. Det skal kunne ses på formen: noget er åbnet, ikke kun skiftet farve.
7. Effekter (damp, vind, lyn, kæder, skrot) tegnes **ikke** med. Spillet lægger dem på.
8. Originalt design, stil som i `AI-GUIDE.md` afsnit 2.

Levér på `art/phase6-<boss>` i `docs/concepts/fase6-sources/<boss>/`.

## Magnetmesteren (`magnet`)
![Forlæg](forlaeg/magnet.png)

Kranfører-robot på bælter med en stor hesteskomagnet over hovedet. Træffelt 84 x 126, tegnet højde 137, idle ca. **400 px** høj. Bælterne må ikke være bredere end 95 enheder (277 px), for lige ved siden af dem snurrer to skærehjul, som spillet tegner.

| Ark | Øverst | Nederst |
|---|---|---|
| `magnet-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, open0, open1 |
| `magnet-gang.png` | roll0, roll1, roll2, roll3 | throw_tell0, throw_tell1, shock_tell0, shock_tell1 |
| `magnet-angreb.png` | pull_tell0, pull_tell1, pull0, pull1 | push_tell0, push_tell1, push0, push1 |

- `pull_tell` 0,95 sek.: magneten løftes og vippes **bagud**, armene ind til kroppen. `pull` 2,1 sek.: læner sig bagud og trækker.
- `push_tell` 0,95 sek.: magneten vippes **fremad og ned**, armene ud. `push` 2,1 sek.: læner sig fremad. Skal kunne skelnes fra `pull` på omridset.
- `throw_tell` 1,3 sek.: ser op og løfter begge arme (skrot falder). `shock_tell` 1,15 sek.: slår magneten mod gulvet.
- `open` 2,9 sek.: en luge i magnetens bue står åben, og kernen ses. Bossen er forpustet.

## Trykvogteren (`tryk`)
![Forlæg](forlaeg/tryk.png)

Rund kobberkedel med ben, messingbånd, manometer på maven og skorsten som hat. Træffelt 80 x 132, idle ca. **390 px** høj. Lad manometeret være uden viser. Spillet tegner den, for den viser, hvor tæt overtrykket er.

| Ark | Øverst | Nederst |
|---|---|---|
| `tryk-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, open0, open1 |
| `tryk-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, over_tell0, over_tell1 |
| `tryk-angreb.png` | steam_tell0, steam_tell1, wave_tell0, wave_tell1 | wave0, rain_tell0, rain_tell1, rain0 |

- `steam_tell` 0,85 sek.: holder sig for maven og puster kinderne op. `wave_tell` 0,95 sek.: ét ben højt løftet. `wave0`: foden i gulvet.
- `rain_tell` 0,85 sek.: skorstenen peger opad, armene over hovedet. `over_tell` 1,5 sek.: hele kroppen er svulmet op og ryster.
- `open` 3,3 sek.: lugen på maven står åben, og ilden ses.

## Vindgiganten (`vind`), World Boss 2.0
![Forlæg](forlaeg/vind.png)

Kæmpe stormfugl, der er vokset sammen med et fyrtårn i havnen. Træffelt 116 x 190, idle ca. **400 px** høj. Vingerne må gå ud over træffeltet, men højst 210 enheder (442 px) i alt, og de må ikke røre nabofeltet. Den står stille i højre side og går aldrig. Skjoldet (sekskanter) tegner spillet.

| Ark | Øverst | Nederst |
|---|---|---|
| `vind-basis.png` | idle0, idle1, idle2, idle3 | hurt0, shift0, open0, open1 |
| `vind-angreb1.png` | gust_tell0, gust_tell1, gust0, gust1 | feather_tell0, feather_tell1, chain_tell0, chain_tell1 |
| `vind-angreb2.png` | chain0, chain1, whirl_tell0, whirl_tell1 | whirl0, whirl1, fall0, fall1 |

- `gust_tell` 1 sek.: vingerne trækkes langt **bagud**. `gust` 2,6 sek.: vingerne slår **frem**. `feather_tell` 0,9 sek.: vingerne lodret op.
- `chain_tell` 1,05 sek.: ét ben løftet med en kæde om. `whirl_tell` 1 sek.: vingerne svøbt om kroppen. `shift` 2 sek.: skriger mod himlen mellem to faser.
- `open` 3-5 sek.: brystet er åbent, og lygten ses. `fall`: bossen giver op, når fælles liv er nul. Venligt, ikke voldsomt.

## Baner
Én pr. boss: 1672 x 941, uden gulv og figurer, rolige nederste 25 %, ingen tekst: `fabriksgaard.png`, `kedelrum.png`, `havn-storm.png`. Bossen og gule varsler skal stå tydeligt foran, så hold bagvæggen mørk og med lav kontrast.

## Genstande (`fase6-ting.png`)
Et ark 1774 x 887, 4 x 2 felter, gennemsigtigt, set lige fra siden:

| Felt | Indhold | Størrelse i spillet |
|---|---|---|
| 1 | Isoleret plade, normal | 54 x 11 |
| 2 | Isoleret plade, i brug (trykket ned, kant løftet) | 54 x 11 |
| 3 | Ventil, lukket (rat på rør) | 30 x 52 |
| 4 | Ventil, åben (rat drejet, håndtag ned) | 30 x 52 |
| 5 | Container som læ, uden tekst | 62 x 58 |
| 6 | Stålkugle | 44 x 44 |
| 7 | Skrotklump | 36 x 34 |
| 8 | Anker med kædeled | 48 x 60 |

De tre ventiltegn (trekant, cirkel, firkant) tegner spillet, så de altid er skarpe.

## Ikoner og portrætter
- 512 x 512, RGBA, ét motiv, læsbart ved 18 px: `magnetkerne`, `trykventil`, `stormfjer`, `genbrug` (hammer og løs plade), `dybet` (skakt), `trofae-jagt`.
- Portrætter til VS-billedet: 1024 x 1024, gennemsigtige, brystbillede mod højre: `magnet`, `tryk`, `vind`.

## Når arkene kommer
Jeg pakker dem, måler bredde, højde, gulvlinje og luft for hver pose og prøver dem i den isolerede arena, før de kobles på. Hvis en pose ikke passer, får du billedet og målet tilbage.
