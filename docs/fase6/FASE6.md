# Fase 6: Bossjagt, Dybet, World Boss 2.0 og værksted

Alt ligger på `dev/fase6` og i kladden. Intet er udgivet, og den rigtige database er ikke rørt. Skærme: [fase6.png](fase6.png). Tal: [BALANCE.md](BALANCE.md). Grafikbestilling: [BOSSER.md](BOSSER.md).

## Hvad der er nyt
Menuen Udfordringer har fået **Bossjagt og Dybet** med fire faner.

**Bossjagt** (fra karakterniveau 3). To nye bosser med hver fire trin. Det næste trin låses op, når man har vundet det forrige.
| Trin | Magnetmesteren | Trykvogteren |
|---|---|---|
| Normal | Magneten trækker og skubber. Stå på en gul plade. Skrot falder | Tre ventiler med tegn. Stå på den rigtige for at åbne kedlen |
| Heroisk | Pladerne flytter sig, og gulvet får strøm | To ventiler i rækkefølge |
| Mytisk | To plader hænger højt, og en stålkugle ruller | Én ventil sidder højt oppe, og møtrikker falder |
| Mareridt | Sidste fase uden plader: hop i takt | Ventilerne bytter tegn |

Lukket tager bossen en fjerdedel skade, åben halvanden gang. Godt udstyr hjælper, men kan ikke erstatte mekanikken.

**Bytte.** Hver boss har egne materialer og otte egne dele. Normal giver kun sjælden udrustning. Senest den 30. sejr giver en ny del.
**Værksted.** Byg en bestemt del, opgrader i tre trin a 10 %, eller genbrug. **Kun dubletter kan genbruges**, og man skal bekræfte. Det, man ejer, kan ikke forsvinde.
**Dybet** (fra niveau 5). Én boss pr. etage uden ende, jagtboss på hver femte. Livet følger med, og man vælger én hjælp pr. etage. Dør man, mister man halvdelen af byttet.
**World Boss 2.0** er en **prøve uden server**. Vindgiganten har tre faser på 150 sekunder. Alle har samme udstyr og fem hjerter. Tre forsøg om ugen og fri øvelse. Medspillerne er tænkte.

## World Boss 2.0: hvad en rigtig server skal kunne
Spillet taler kun med `WBS` i `game-src/fase6.js`: `hent`, `start`, `puls`, `slut` og `krav`. En server kan overtage de samme fem kald.
1. Serveren udsteder forsøgets nummer og tæller de tre forsøg. Klienten må ikke gøre det.
2. Hvert nummer kan kun afsluttes én gang, og hver belønning kun hentes én gang, også når to kald kommer samtidig (unik nøgle i databasen).
3. Skade har et loft efter tid. Serveren skal selv måle tiden.
4. Fælles liv regnes af serveren efter antal aktive spillere.

**Begrænsning i prøven:** data ligger i browseren og kan ændres af brugeren. To faner i samme browser deler data uden lås. Den gamle World Boss er uændret og bruger stadig sin egen tabel.

## Gemte data
Ny nøgle `qcF6`: materialer, dubletter, opgraderinger, sejre og rekord. Den er også med i gem-koden. Mangler den, starter alt på nul. Et fund i bossens kuffert fra fase 5 kan nu også være en dublet.

## Test (Windows 11, Microsoft Edge)
Hele `tools/alletest.py`: PASS, 0 FAIL. Derefter fik træk- og skubvarslet pile og ord, og fase 5, fase 6 og det samlede spil blev testet igen: PASS.
| Test | Kontroller | Resultat |
|---|---|---|
| Fase 6 (`fase6test.py`): kampe, varsler, bytte, genbrug, byg, Dybet, World Boss, gemte data, 9 skærmstørrelser på dansk og engelsk | 331-332 * | PASS |
| Økonomiens tre regler (`balance6.py`) | 1 | PASS |
| Fase 5 | 256 | PASS |
| De 16 bossers kamp er uændret, gammel og ny tegning | 29 + 29 | PASS |
| 16 bosser og Banditten | 176 + 15 | PASS |
| Spiller, pynt, rustning og våben | 35 + 120 + 62 | PASS |
| Alkymist, hjem og kort, fund fra gennemgangen | 152 + 222 + 49 | PASS |
| Del-knap og hele spillet samlet | 58 + 36 | PASS |
| Alle skærme (`qa.py`) | | 0 fejl |

\* Én kontrol kører kun, når Kaffepause bliver trukket på første etage i Dybet.

Testen viser også, at prøven ikke kalder den rigtige World Boss-tabel.

## Rettelser efter Jespers ja (28. december)
- **Luthers bane:** butleren og Turbo er væk. Der ligger og falder nu alkymistens flasker: Stålskjold (tager ét slag) og Slagkraft. De virker med det samme og bruger ikke af spillerens lager. Det gælder også i udfordringer. Billede: [luther-flasker.png](luther-flasker.png). Andre baner har stadig blå og gul potion.
- **Sprog:** nye spillere starter på engelsk. Et gemt sprogvalg respekteres, og en gammel spiller uden sprogvalg beholder dansk. En dansk spiller på en helt ny enhed starter på engelsk og kan skifte på forsiden.
- Facit for kampen er kun ændret for Luther. De andre 15 er uændrede.
- Test: `sprogtest.py` 25 PASS, og hele `alletest.py` PASS igen.

## Ikke testet
Rigtig telefon. Balance med mennesker. Login, rekordlister og cloud med den nye kladde. World Boss med en server og rigtige spillere.

## Mangler
Rigtig grafik til de tre bosser, baner og genstande (bestilt). De ti øvrige bosser fra ideoplægget venter, til de to første er spillet af mennesker.
