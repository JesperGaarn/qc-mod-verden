# QC mod Verden – guide til AI-hjælpere

Denne fil er fælles for alle AI'er, der hjælper med spillet (Claude, ChatGPT og andre).
Læs den først. Når noget her ændrer sig, retter Claude filen i repoet.

**Arbejdsdeling**
- **ChatGPT:** laver billeder (baggrunde, portrætter, ikoner, loadingskærme).
- **Claude:** bygger billederne ind, skriver al kode, tester og udgiver.
- **Jesper:** bestemmer, sender billeder og feedback mellem dem, siger "release".

---

## 1. Om spillet

- 2D-platformspil til mobil (vandret skærm) og PC, spilles i browseren.
- Man er en QC-inspektør (hjelm med pandelampe, gul refleksvest) fra en vingefabrik i Aalborg, der kæmper mod kollegaer som bosser. Tonen er venlig drilleri mellem kollegaer – sjovt, aldrig ondskabsfuldt.
- **Verden 1: Aalborg** (sæson 1, til 28. feb. 2027). Senere verdener: Hull, Le Havre, Taiwan – én pr. sæson (3 måneder).
- Hver verden har 4 niveauer. Sværhedsgraden stiger pr. niveau.
- Hjemmebanen er en kaj ved Limfjorden i Aalborg (Aalborgtårnet, Jomfru Ane Gade, Limfjordsbroen, vindmøller).
- Sæsontemaer skifter automatisk: jul, fastelavn, påske, sommer, Halloween.

### Baner og bosser i Aalborg

| Bane | Boss |
|---|---|
| Tangs Bibliotek | Tang |
| Lasse Bos Campingplads | Lasse Bo |
| Julians Værksted | Julian |
| Jaris Nathold | Jari |
| Palles Nisseværksted | Palle |
| Luthers Mansion | Luther |
| Lasses Omklædning | Lasse (styres som marionet af sin kone Monika, mørkt hår) |
| Stagis' Monsterdal | Stagis (monstertræner med sit monster Glimt) |
| Jørgens Losseplads | Jørgen |
| Jans Mødelokale | Jan |
| Piets Kontor | Piet (finaleboss) |
| Teamlead-kontoret | Team Lead |
| Group Leads Mødelokale | Group Lead |
| Produktionshallen | AMR |
| Frokoststuen | TR |
| UT-surf | UT-surf (bonusbane) |
| Inde i vingen | Vinge-skate (bonusbane) |

---

## 2. Stilguide (gælder alle billeder)

Brug denne beskrivelse ordret i hver prompt, så stilen holder:

> **Stil:** 2D-tegneserie til mobilspil. Kraftige mørke konturer, flade lyse farver med let skygge, venlige runde former, store udtryksfulde øjne. Samme stil som en hyggelig isometrisk mobilspil-by. Ingen fotorealisme, ingen 3D-render.

- **Farver:** klare og mættede – himmelblå, varm teglrød, græsgrøn, sandfarvede fliser. Refleksgul (#e6ff3a) til QC-figuren.
- **Konturer:** mørke (næsten sort), jævn tykkelse.
- **Lys:** dagslys fra venstre. Til jul/Halloween lægger Claude selv mørke og lys ovenpå – tegn altid dagslys.
- **Ingen tekst, logoer eller skilte** i billederne. Claude tilføjer navne og skilte i spillet, så de kan oversættes og skifte.
- **Ingen rigtige firmanavne eller logoer** (fx ingen Siemens-logo). Ingen kendte figurer eller beskyttede designs (fx ingen Pokémon, Disney osv.) – lav egne figurer i samme ånd.
- **Personer** tegnes som tegneseriefigurer ud fra Jespers beskrivelse – ikke ud fra fotos af rigtige mennesker.

---

## 3. Krav til billeder, så Claude kan bruge dem uden at rette

| Type | Format | Størrelse | Baggrund |
|---|---|---|---|
| Baggrund / hjemmebane / baner | PNG | 1672 × 941 (16:9) | fyldt |
| Boss-portræt (VS-intro, skilt) | PNG | 1024 × 1024 | gennemsigtig |
| Hel figur (ét samlet billede) | PNG | ca. 400 × 1000, figuren fylder højden | gennemsigtig |
| Ikon (udstyr, rustning, pynt) | PNG | 512 × 512 | gennemsigtig |
| Loadingskærm | PNG | 1672 × 941 | fyldt, nederste 20 % roligt/mørkt til tekst |

Vigtigt:
- **Hele figurer** laves som ét samlet billede – ikke som løse dele. Løse dele (hoved, arme, ben) har vist sig ikke at kunne samles pænt.
- Figurer ses **fra siden og vender mod højre**, står op, fødderne nederst i billedet.
- **Redigering af et eksisterende billede:** upload det og skriv "behold alt andet præcis som det er – samme komposition, placering, størrelse og stil". Claude har placeret trykfelter efter bygningernes placering, så intet må flytte sig.
- Send billedet som fil (PNG eller zip) – ikke som skærmbillede.

---

## 4. Færdige prompts

Erstat det i [firkantede parenteser].

### Boss-portræt
```
[Stilguiden fra afsnit 2]
Tegn et portræt af en boss til et mobilspil: [navn], [alder ca.], [udseende: hår, skæg, briller, kropsbygning], [tøj], [typisk ting/rekvisit], [personlighed/udtryk, fx "sur og råbende"].
Brystbillede, kigger let mod højre, 1024 × 1024, gennemsigtig baggrund. Ingen tekst.
```

### Hel figur (boss eller spiller)
```
[Stilguiden fra afsnit 2]
Tegn en hel figur til et 2D-platformspil: [beskrivelse som ovenfor].
Figuren ses fra siden, vender mod højre, står oprejst med armene ned langs siden, fødderne nederst i billedet.
Ét samlet billede, ca. 400 × 1000 pixels, gennemsigtig baggrund. Ingen tekst, ingen skygge på jorden.
```

### Baggrund til en bane
```
[Stilguiden fra afsnit 2]
Tegn en bred baggrund til en bane i et 2D-platformspil set fra siden: [sted, fx "et rodet omklædningsrum med blå skabe og træbænke"].
Nederste 25 % skal være et fladt, roligt gulv, som figurerne kan løbe på. Ingen personer, ingen tekst.
1672 × 941 pixels.
```

### Ikon til udstyr eller rustning
```
[Stilguiden fra afsnit 2]
Tegn et ikon til et mobilspil: [genstand, fx "en ridderhjelm af kulfiber, sjælden kvalitet, blå glød"].
Genstanden fylder ca. 80 % af billedet, set lidt skråt forfra. 512 × 512, gennemsigtig baggrund. Ingen tekst.
```

### Ny verden (hjemmebane)
```
[Stilguiden fra afsnit 2]
Isometrisk tegneserie-illustration af [by, fx Hull i England] set skråt oppefra, 16:9, 1672 × 941.
[2–3 kendte steder i byen] i baggrunden.
På en stor plads står fem tydeligt adskilte bygninger med god afstand: en stor industrihal med en port (venstre midt), et træværksted (venstre forrest), en lille butik med markise (højre midt), en rustningsbod med hjelme og skjolde (højre forrest) og en tom parkeringsplads forrest i midten.
Samme placering af de fem bygninger som i Aalborg-billedet. Ingen tekst, ingen personer.
```

---

## 5. Regler for ændringer i spillet

- **Før hver release:** Claude kører `python3 tools/qa.py kladde`, som tager skærmbilleder af de vigtigste skærme på telefon, lille telefon og PC og finder JavaScript-fejl og knapper uden for skærmen. En separat testassistent, der ikke har bygget ændringen, gennemser billederne. Fejl rettes før release.
- **Hver morgen:** En planlagt opgave tjekker, at det live spil kører, og laver en kort rapport om spillerne.

- **Målrettet test sker isoleret:** Når én ting testes, åbnes en testscene, der kun indeholder den (fx kun QC og Tang), med hurtig genstart og angreb, der kan gentages. Scenen bruger spillets rigtige kode og billeder og egne, midlertidige gemte data. Intet fjernes fra kladden eller det udgivne spil. Fase 4: `python tools/arena.py`. Før godkendelse testes hele spillet også i den normale kladde.
- **Kampen må ikke ændre sig ved et uheld:** `python tools/kamptest.py` sammenligner kampen mod alle bosser trin for trin med et gemt facit. Ved ændret tegning køres også `--ny`, `python tools/spillertest.py` og `python tools/bosstest.py`.
- **Spriteark** følger `docs/fase4/kontrakt.json` og kontrolleres med `python tools/atlas.py`. Opskrift til bosserne: `docs/fase4/BOSSER.md`.
- Alt bygges først på kladden: https://jespergaarn.github.io/qc-mod-verden/kladde/
- Det går først live, når Jesper skriver "release".
- "Nyt i spillet" nævner kun nyheder i selve spillet – ikke ren grafik.
- Spillet må ikke kobles til noget på arbejdet (systemer, data eller konti).
- Hemmeligheder i spillet nævnes ikke i changelog eller i denne fil.
