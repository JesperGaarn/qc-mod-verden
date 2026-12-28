# Del-knap på forsiden (#12)

Status 27. december 2026: **færdig i kladden på grenen `feature/del-knap`. Ikke flettet, ikke udgivet.**

- Knappen »Del« sidder ved siden af fuldskærmsknappen og ses kun på forsiden.
- Den åbner telefonens delingsmenu med titlen »QC mod Verden«, teksten »Prøv QC mod Verden!« og linket `https://jespergaarn.github.io/qc-mod-verden/`.
- Findes menuen ikke, eller afvises den, kopieres linket, og spilleren får besked. Kan det heller ikke kopieres, vises linket markeret til manuel kopi.
- Linket står fast i koden. Kladdens adresse, parametre og spillerdata kan ikke komme med.
- Dansk og engelsk. »Nyt i spillet« har fået én linje.

## Test
Windows 11, Microsoft Edge. Telefon (844 x 390), lille telefon (667 x 375) og pc (1440 x 860) er skærmstørrelser i browseren, ikke rigtige telefoner. Delingsmenuen er en efterligning, så intet blev delt.

| Test | Status |
|---|---|
| `python tools/deltest.py`: 58 kontroller af deling, annullering, afvisning, kopiering, manuel kopi, engelsk, tastatur, placering og link | PASS |
| `python tools/qa.py kladde`: 33 skærme, 0 fejl, intet uden for skærmen | PASS |
| `python tools/kamptest.py`: kampen mod Tang er uændret | PASS |
| `python game-src/build.py --tjek` | PASS |
| Rigtig delingsmenu på iPhone og Android | NOT TESTED |
| Uafhængig visuel gennemgang | NOT TESTED |

**Fejl fundet og rettet undervejs:** Knappen lå først oven på Menu- og lydknappen. Testen overså det, så kontrollen blev rettet og fejlede som ventet, før knappen blev flyttet.

Prøv den alene: `python tools/deltest.py --vis`. Her kan du vælge, hvad telefonen svarer. Billeder ligger i `docs/del/`.
