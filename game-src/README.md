# game-src – kildekode til QC mod Verden

Spillet bygges fra én kilde til en enkelt HTML-fil.

- `game.js` – hele spillet (kildekode, ét modul).
- `i18n/` – engelske oversættelser (`en*.py`), lægges på EN-ordbogen ved build.
- `notes.json` – changelogen (kun gameplay, ingen grafik, ingen skjult indhold).
- `build.py` – bygger `index.html` + `version.json`.

## Byg
```
cd game-src
python3 build.py
```
Det skriver `index.html` og `version.json` i `game-src/`. Kopiér dem til `kladde/`
(og banebilleder til `kladde/img/levels/`) for at teste på kladden. Først ved en
release (Jesper skriver "release") kopieres `kladde/` til repoets rod.

## Banebaggrunde (fase 3)
`LVIMG` i `game.js` kobler baneindeks → `{f:filnavn, FY:gulvlinje, PIT:hulfarve, DIM:mørklægning}`.
Billederne ligger i `kladde/img/levels/<f>.png` (1672×941 PNG). UT-surf og Vinge-skate
tegnes særskilt i `bgSurf` og `t3Draw`.

## Noter
Denne mappe blev lagt i repoet som del af fase 3, så arbejdet er bevaret og kan
fortsættes lokalt. Tidligere lå kun den byggede `index.html` i repoet.
