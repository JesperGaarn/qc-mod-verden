# Fase 5 – plan og sekvens

Kladde. Ingen merge/main/release. Udarbejdet af lokal Claude Code, 28. dec. 2026.
Formål: sekventere de fem fase 5-systemer, så vi ikke bygger oven på et uafklaret fundament.

## Hvad findes allerede (fundament)
- **Udfordringer**: tavlen UDFORDRINGER med I DAG / UGEN / RUSH / BOSS. Daglige/ugentlige missioner er altså delvist bygget.
- **Potions**: kun som pickups i banen (blå = immun, gul = turbo). Ingen brygning, ingen kaste-potions.
- **Udstyr/våben**: findes (vandpistol som standard, 1-hånds våben og stave – bekræftet af kamptest). Ingen sjældenheder eller sætbonusser.
- **Kosmetik**: vinger (WINGS), auraer (AURAS), kæledyr (PETS), dragter – købes for TE.
- **Økonomi/progression pr. run**: TE-valuta + butik, Opgrader pr. run, leaderboard (længst).
- **Mangler som fundament for det visuelle**: udstyr/kosmetik vises på den GAMLE tegnede figur. Den nye sprite-figur kan ikke bære udstyr/kosmetik endnu (udstyrs-laget er ikke bygget).

## De fem systemer – afhængigheder, omfang, art-behov

### 1. Loot-system og bossbelønninger
- **Tilføjer**: materialer/drops fra baner og bosser; et inventar til dem.
- **Afhænger af**: intet (kan bygges først). Er fundament for crafting og for udstyrs-sjældenheder.
- **Omfang**: mellem. Mest datamodel + gem/hent + lidt UI.
- **Art**: ikon pr. materiale (få, kan starte med enkle ikoner).

### 2. Udvidelse af crafting (alchemist + potions, inkl. stun)
- **Tilføjer**: alchemist på hjemmebanen; bryg potions af materialer; stun-potion (0,5 s) man kan kaste på bossen; "crafting i stedet for drops" (drops bliver materialer, ikke færdige items).
- **Afhænger af**: #1 (materialer). 
- **Omfang**: stort (opskrifter, UI med Bryg/Medbring, kampmekanik for kast+stun, balancering, gem/hent).
- **Art**: alchemist-bod + potion-ikoner. Bestilt hos ChatGPT (`art/phase4-alchemist`); skal verificeres/pakkes. Mekanikken kan bygges med midlertidige ikoner imens.
- **Note**: dette er det, Jesper udtrykkeligt bad om (alchemist, stun-granat, craft-i-stedet-for-drops). Fund 2's "potionkort/Bryg-Medbring" hører til her.

### 3. Udstyr, sjældenheder og sætbonusser
- **Tilføjer**: rarities (fx almindelig/sjælden/episk), sætbonusser når flere dele matcher.
- **Afhænger af**: #1 (drops som kilde) OG **udstyrs-laget på sprite-figuren** (ellers vises nyt udstyr på den gamle figur).
- **Omfang**: stort. Datamodel kan bygges tidligt; det VISUELLE venter på udstyrs-sprite-laget + art.
- **Art**: udstyrs-ark der matcher spiller-kontraktens ankre. Delvist leveret (`art/phase4-udstyr-u1-u3`, `cosmetic-*`), ikke pakket/integreret.

### 4. Talenttræ og karakterudvikling
- **Tilføjer**: vedvarende progression (talentpoint → passive/aktive bonusser) på tværs af runs.
- **Afhænger af**: intet (selvstændig). Kan bygges når som helst.
- **Omfang**: mellem. Datamodel + træ-UI + effekter i kamp.
- **Art**: ingen (ikoner kan tegnes i kode).

### 5. Daglige og ugentlige missioner (udvidelse)
- **Tilføjer**: flere/varierede mål, belønninger, nulstilling.
- **Afhænger af**: bygger videre på den eksisterende UDFORDRINGER-tavle; stærkere med #1 (belønninger = materialer) og #4 (talentpoint).
- **Omfang**: lav-mellem. Lavest risiko.
- **Art**: ingen.

## Anbefalet sekvens
1. **Loot & materialer (#1)** – fundamentet alt andet hænger på.
2. **Alchemist + potions + stun (#2)** – Jespers eksplicitte ønske; bygger direkte på #1; udvider det eksisterende potion-system.
3. **Talenttræ (#4)** – selvstændigt, høj værdi, ingen art-afhængighed; kan køre parallelt.
4. **Udstyr/sjældenheder/sæt (#3)** – datamodel nu, visuals når udstyrs-sprite-laget + art er klar.
5. **Missioner (#5)** – lægges ovenpå når belønninger (#1) og talentpoint (#4) findes.

## Første byggeklods (anbefaling)
**Loot & materialer (#1) + stun-potion som første craftede item (#2).** Det er en sammenhængende, testbar lodret skive: bosser/baner dropper materialer → alchemist brygger en stun-potion → kastes på bossen (0,5 s stun). Den leverer Jespers konkrete ønsker og udvider et system der allerede findes, med lav risiko for resten af spillet.

**Forudsætning at afklare først**: er alchemist/potion-arten fra ChatGPT klar og i rigtigt format? Hvis ikke, bygger jeg mekanikken med midlertidige ikoner og skifter til den rigtige art, når den lander.

## Omfangsnote (ærlig)
Fase 5 er fem fulde systemer – det er flere ugers arbejde samlet, ikke én byggesession. Planen her gør det muligt at levere én gennemarbejdet skive ad gangen frem for fem halvfærdige. Jeg foreslår at starte med skiven ovenfor.
