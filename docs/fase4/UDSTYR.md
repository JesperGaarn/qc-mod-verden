# Fase 4 – rustning, våben og genstande på den nye figur

**Status 28. december 2026: Jesper har valgt løsning A (omfarvning, løse dele og nye stillinger). Alt udstyr og al pynt er lagt ind i kladden.** Resultater: `TESTRAPPORT.md`. Koden ligger i `game-src/f4/udstyr.js`, delene i `dele.json`, og `tools/dele.py` pakker dem. Thomas er den helt skaldede udgave (`902a9a3`).

Resten er forslaget, som det så ud før valget.

## Problemet
Spillet tegner i dag figuren i kode og lægger udstyr oven på i samme kode. Den nye figur er færdige billeder. Derfor viser arenaen den **gamle** figur, så snart spilleren har rustning, våben, hat eller et ændret udseende på. Uden en løsning ser spillere med udstyr aldrig den nye figur.

At tegne alle kombinationer er umuligt: alene rustning og våben kan sættes sammen på omkring 46.000 måder.

## Gennemgang

| Del | Antal | I dag | Passer til den nye figur? |
|---|---|---|---|
| Hjelme | 4 | Farve efter sjældenhed, få detaljer | Ja, omfarvning virker i prototypen. Lampe, visir og ZCI-skilt mangler |
| Brystplader | 4 | Farvet plade | Ja, vesten omfarves. Rotormærket mangler |
| Støvler | 3 | Farvet støvle | Ja, omfarvning virker |
| Skulderpuder | 4 | To ovaler | Ja, løse dele virker. Skal tegnes |
| Benskinner | 3 | Knæplade | Ja, løse dele virker. Skal tegnes |
| Skjolde | 3 | Samme form i tre farver | Ja, i bagerste hånd. Skal tegnes |
| 1-hånds våben | 4 | De tre første har samme form | Ja, i hånden. Skal tegnes, og figuren mangler en slagbevægelse |
| 2-hånds stave | 3 | Samme form i tre farver | Ja, i hånden. Skal tegnes, og figuren mangler en kastebevægelse |
| Hud, hårfarve, hjelm- og vestfarve | 4 slags valg | Farver | Ja, omfarvning virker |
| Pistoler fra butikken | 5 ud over standard | Tegnet i kode | Ikke endnu: skal tegnes som scanneren |
| Hatte | 15 | Tegnet i kode | Ikke endnu: løs del på hjelmens punkt |
| Ansigtsting (næse, briller, balaklava) | 7 | Tegnet i kode | Ikke endnu: løs del på ansigtet, som mangler et målt punkt |
| Frisurer, dame, briller, skæg | 5 + 1 + 5 | Tegnet i kode | Ikke endnu: løse dele på hovedet. »Dame« kræver et valg om eget ark |
| Dragter fra butikken | 9 | Omfarvning og mønstre | Delvist: ensfarvede dragter kan omfarves. Slips, smoking, skelet, ninja og kappe kræver tegninger |
| Vinger og auraer | 4 + 4 | Tegnet i kode bag figuren | Ikke endnu, men de kan sandsynligvis genbruges uændret |

## Anbefalet løsning
1. **Omfarvning** af hjelm, vest, støvler, hud og hår direkte i arket. Programmet finder selv felterne, så der skal ingen ekstra ark til.
2. **Løse dele** på målte punkter i hvert af figurens 18 billeder: skuldre, knæ, bagerste hånd og våbenhånd.
3. **Få nye stillinger** til slag og stav.
4. Det, der endnu ikke passer, bruger fortsat den nuværende figur. Intet udstyr forsvinder.

## Teknisk
- Kode: `tools/arena/udstyr.js`. Punkter: `player.gear` i `kontrakt.json` (`hjelm`, `vest`, `sko` med vinkel, `bag`, `skul`).
- Rækkefølge: krop, benskinner, skulderpuder, skjold, våben, fingre, QC-skilt.
- Våbnet ligger bag fingrene, ligesom scanneren.
- Det omfarvede ark gemmes og laves kun igen, når udstyret ændres.
- Prøv den: `python tools/arena.py`, vælg udstyr, og tryk »Nyt udstyr (prototype)«.
- Test: `python tools/udstyrstest.py`.

Kendte mangler: lampens kant farves lidt med i to billeder (`idle1`, `jump_up0`), delene er foreløbigt tegnet i kode, og våbnet vises ikke, mens figuren er ramt.

## Tegninger til ChatGPT (først når Jesper har valgt)

Fælles regler: PNG, RGBA, 1774 x 887, 4 x 2 felter, gennemsigtig baggrund, mindst 10 px luft, sort kontur og stil som QC-spilleren. **Ingen tekst, hænder, skygge eller glød.** Samme målestok i hele arket. Genstande vender mod højre. Sjældenhed vises med accentfarve: almindelig grå `#a9b2bb`, sjælden blå `#3f8fe0`, episk lilla `#9a55e0`. **Hver genstand skal kunne kendes på formen, ikke kun farven.**

### U1: våben og skjolde

| Ark | Øverste række | Nederste række |
|---|---|---|
| `udstyr-vaaben.png` | skruetrækker, momentnøgle, ultralydsprobe, Jans røde kuglepen | kosteskaft, UT-stav, vingespidsstav, (tom) |
| `udstyr-skjold.png` | pladeskjold, vingeskjold, kulfiberskjold, (tom) | (tom) x 4 |

- Våben og stave står lodret med håndtaget nederst. Håndtaget er frit og lige, så hånden kan lægges over.
- Et 1-hånds våben er cirka 1,5 gange så langt som hjelmen er bred. En stav er cirka 2,5 gange. Et skjold er cirka 1,3 gange så højt.
- Momentnøglen har skraldehoved, proben har ledning og måleflade, UT-staven har probe i toppen, vingespidsstaven ender i en hvid vindmøllevinge.
- Skjoldene ses let fra siden: plade med nitter, et stykke vindmøllevinge, vævet kulfiber.

### U2: rustning

| Ark | Øverste række | Nederste række |
|---|---|---|
| `udstyr-skuldre-knae.png` | laminatpuder, kulfiberpuder, vingepuder, modige skulderpuder (røde) | arbejdsbukser (knæforstærkning), knæbeskytter, turbineknæ, (tom) |
| `udstyr-detaljer.png` | pandelampe, visir (halvt gennemsigtigt), ZCI-skilt uden tekst, rotormærke til bryst | springfjeder til støvle, fjederstøvle-detalje, (tom), (tom) |

- Tegn **én** skulderpude og **ét** knæ. Programmet sætter dem på begge sider og drejer dem.

### U3: nye stillinger til figuren
`qc-udstyr.png`, samme målestok og figur som de nuværende QC-ark, tomme hænder klar til at gribe:

| Øverste række | Nederste række |
|---|---|
| slag0 (armen trukket tilbage), slag1 (rammer foran), slag2 (følger igennem), (tom) | stav0 (staven løftes), stav1 (peger frem), (tom), (tom) |

Slaget varer 0,2 sekund og kan gentages efter 0,42. Staven kan bruges igen efter 0,58. **Tiderne ændres ikke**, så stillingerne skal kunne læses hurtigt.

### U4: senere
Pistoler (5), hatte (15), ansigtsting (7), frisurer (5) og særlige dragter. Beskrives, når U1 til U3 er godkendt.

## Det skal Jesper vælge

| Valg | Konsekvens |
|---|---|
| **A. Omfarvning, løse dele og få nye stillinger (anbefales)** | Alt udstyr kan kombineres. Fem nye ark i første omgang. Regler og egenskaber er uændrede |
| B. Kun omfarvning | Ingen nye ark, men våben, skjold, puder og knæ viser stadig den gamle figur |
| C. Vent | Den nye figur ses kun uden udstyr og med standardudseende |

Tegning af U1 til U3 og færdig kode venter på valget. Bosserne venter ikke.
