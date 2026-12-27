# Fase 4 – jari – original art sources

Generated from user's existing original portrait and BOSSER.md; 3 source sheets, not production atlases. 23 occupied poses, 1774×887. Basis minimum opaque margin 8px rather than 10; check padding when packing. Idle height ~412px, larger than requested 330; use one common scale. Angreb 7 poses, last cell blank, red creeper included, tag omitted. Check spin width/height and hitbox alignment. Walk frames similar, verify in motion.

Run tools/pak.py kilder jari <source dir> out.png; verify alpha, anchors, pivot, consistent scale, all frames, hitbox, isolated bosstest and full regression. Gameplay unchanged. NOT TESTED in engine.