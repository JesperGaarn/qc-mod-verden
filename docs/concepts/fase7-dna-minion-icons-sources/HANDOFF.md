# Phase 7 — DNA & minion icons (art only)

Original ImageGen atlas, split into precisely six independent transparent PNGs.
Public design reference: [DNA-MINION-BRIEF.md](https://github.com/JesperGaarn/qc-mod-verden/blob/16fb3c9adbb10fd44236b64ce629e66b41c78c3a/docs/fase7/DNA-MINION-BRIEF.md).

| ID / filename stem | EN | DA | Motif |
|---|---|---|---|
| dna_combat_precision | Precision Check | Præcisionsmåling | Industrial measuring brackets, amber target |
| dna_guard_ward | Safety Barrier | Sikkerhedsbarriere | Three cyan panels and hazard posts |
| dna_collect_reclaim | Material Recovery | Materialeredning | Wrench in recovery cradle with green arrow |
| minion_striker | Striker | Angriber | Angular gold lightning |
| minion_guardian | Guardian | Vagt | Pointed blue shield |
| minion_scout | Scout | Spejder | Circular brass compass with red-white needle |

All six filenames use the exact ID plus .png. 512×512 RGBA; maximum motif dimension 410 px (80.08%); minimum outer margin 51 px. No text, logo or rarity frame. DNA art is centered within a circle-safe envelope. At 27 px the simulated circular crop removes at most 0.067% of alpha mass (antialiased edge); no meaningful motif clipping. Minion icons preview at 26px UI and 36px combat. No character sprites, overlays, mastery marks, other signatures or poses.

## QA
- Technical: PASS for all six dimensions, RGBA, alpha, margins, exact filenames and distinct SHA-256 hashes. Per-file measurements and Git blob SHA-1 in [QA.json](QA.json).
- Visual: PASS in the actual-size 26/27/36 px light/dark contact sheet, including DNA circular masks and grayscale shape differentiation. See [CONTACT-SHEET.png](CONTACT-SHEET.png).
- Actual mobile/game runtime and integration: NOT TESTED. Claude owns integration and runtime validation. Render previews at native sizes, do not stretch or tint silhouettes.
- No implementation changes or gameplay assertions. Source-only art branch, no main merge or release. No other art is authorized by this handoff. Await the Kranfører gameplay/pose contract.
