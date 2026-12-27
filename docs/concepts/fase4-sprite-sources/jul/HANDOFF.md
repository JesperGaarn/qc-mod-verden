# Fase 4 – jul – original art sources

Generated from user's existing original portrait and BOSSER.md; 3 source sheets, not production atlases. 22 occupied poses. Basis sheet has substantial low-alpha background noise (alpha>20 60%, alpha>220 22%); inspect threshold-based cleanup at packing, stop if edges degrade. Angreb PNG is 1773×887 (one pixel short): transparent pad to 1774 before packing. Idle height ~410px; common factor. Walk 0/3 and 2/5 similar, verify in motion. Reference portrait has backward cap, preserved.

Run tools/pak.py kilder jul <source dir> out.png; verify alpha, anchors, pivot, consistent scale, all frames, hitbox, isolated bosstest and full regression. Gameplay unchanged. NOT TESTED in engine.