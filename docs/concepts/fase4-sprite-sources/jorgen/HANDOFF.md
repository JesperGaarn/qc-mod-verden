# Phase 4 jorgen source handoff

17 poses, all 1774×887. Basis min margin 6 px; angreb touches cell boundary, wheels may spill a few pixels into next row, inspect and crop using component bounds rather than cut wheels. Retain all of red rollator, no jump. Check scale and hitbox alignment. NOT TESTED.

Original generated source sheets from portrait and BOSSER.md; not production atlases. Use existing packing pipeline, verify frame map, alpha, anchors, pivot, pose-to-hitbox and isolated arena; no gameplay changes. Test and report.
## Rollatorrettelse v2
Basis og angreb er korrigeret efter gangarket (samme røde ramme, tre synlige større hjul, trådkurv med skruenøgle og tandhjul). Gangarket er uændret. Poser/karakter/placering er bevaret visuelt; kontrollér håndankre igen, fordi billedredigering kan flytte detaljer. Begge 1774×887 RGBA. Basis 7 synlige hovedposer, 6px min margin ved dead. Sidste felt har lav-alpha-støj. Angreb 3 hovedposer, hjulene når 3–4px ned i næste række som tidligere; komponentbaseret beskæring skal bevare dem og rykke hele posen (ikke skære hjul) før pakning. Rens tomme felter. Ikke engine-testet. Erstat kun basis og angreb, genbrug gang. Ingen gameplayændring.
