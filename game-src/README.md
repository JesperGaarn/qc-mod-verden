# game-src – kildekode til QC mod Verden

Spillet bygges fra én kilde til en enkelt HTML-fil.

- `game.js` – hele spillet (kildekode, ét modul).
- `i18n/` – engelske oversættelser (`en*.py`), lægges på EN-ordbogen ved build.
- `notes.json` – changelogen (kun gameplay, ingen grafik, ingen skjult indhold).
- `old.html` – grund-CSS, knapper og fælles tegnefunktioner (`rr`, `el`, `txt` m.fl.). Genskabt ordret fra
  spillets første udgave i dette repo (commit `97afa63`).
- `fonts/` – Lilita One (@fontsource/lilita-one 5.2.8) og Nunito (@fontsource/nunito 5.2.7), begge med licensen OFL 1.1.
- `build.py` – bygger `index.html` + `version.json`.

## Byg
```
python3 game-src/build.py --tjek    # er kladden bygget af netop denne kilde? Ændrer intet
python3 game-src/build.py kladde    # byg direkte til kladde/
python3 game-src/build.py           # byg til game-src/ (ignoreres af git)
```
Kræver kun Python og filerne i denne mappe. Nye banebilleder lægges i `kladde/img/levels/`. Først ved en
release (Jesper skriver "release") kopieres `kladde/` til repoets rod.

## Banebaggrunde (fase 3)
`LVIMG` i `game.js` kobler baneindeks → `{f:filnavn, FY:gulvlinje, PIT:hulfarve, DIM:mørklægning}`.
Billederne ligger i `kladde/img/levels/<f>.png` (1672×941 PNG). UT-surf og Vinge-skate
tegnes særskilt i `bgSurf` og `t3Draw`.

## Noter
Denne mappe blev lagt i repoet som del af fase 3, så arbejdet er bevaret og kan
fortsættes lokalt. Tidligere lå kun den byggede `index.html` i repoet.
