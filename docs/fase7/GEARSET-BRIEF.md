# Phase 6/7 — Targeted gearsets and build identities
Design proposal, NOT approved balance or implementation | 28 Dec 2026 | ChatGPT → Claude / JARVIS
Baseline: dev/fase6 @ 35d135073be9b65e266043fb3f0eb718fd3df7e7. Dependency: phase 6 integration and progression/3★/5★ work; phase 7 DNA/minion brief @ 16fb3c9. Recheck actual integration head before coding. No assets, code or save changes.

## 1. Verified baseline and boundary
Sources: game-src/game.js (NIV, EW, ASL, AIT, ACAP, aStats, SHOP), fase5.js (F5S, F5T, f5Plus, f5Del, f5Fri), fase6.js (F6B, F6, f6Plus, f6Norm, workshop), docs/fase5/BALANCE.md, docs/fase6/BALANCE.md, game-src/i18n/en14.py, and DNA-MINION-BRIEF.md. 
- Campaign difficulty/tier 1–4 (not character level or farm difficulty). Set acquisition unlocks at campaign tier 3 including replay after unlock; do not unlock at character level 3 (which currently unlocks boss hunts). Heroic/Mythic/Nightmare remain separate farm difficulties. Character level capped at 20, 19 skill points.
- Tiers 1–2: base items, baseline stats and existing loot remain; no new set drops or acquisition even via generic F5 loot or craft UI. Legacy Montør/Tekniker/Vinge 3/5 and Sikkerhed først 2/3 are existing collection bonuses, not this new set system. Preserve their original effects and ownership for everyone pending separate migration/balance decision; do not retroactively revoke them. This is an explicit compatibility exception to the new-set gating.
- Eight actual slots: hjelm/head, skul/shoulders, bryst/chest, ben/legs, stov/boots, vaab/one-hand, skjo/shield, stav/two-hand. Staff excludes weapon+shield. New prototypes use four armor slots only; no new slots. Count distinct equipped valid IDs, not ownership or duplicates. Preserve old IDs and rarity (0 common, 1 rare, 2 epic, 3 unique).
- AIT legacy stats already capped in aStats: damage25, block20, speed10, jump8, respite0.5, time15, hp1.5; F5 and F6 add bonuses afterward. Do not silently expand caps. F6 upgrades +10% own stat per rank, max3, existing costs 8/16/32 fragments plus boss parts. Set bonuses themselves never scale with upgrade rank.
- F6 hunt has magnet and tryk source loot tables, normal no epic, base drop chance 3/5/8/12%, existing held talent modifier, pity30, fragments 3/5/8/12 (first victory double), tools 4/6/9/12, parts 1/1/2/3. F6 workshop rare 12 boss fragments + half scaled AIT material vector; epic 35. Duplicate salvage 30% scaled material cost rounded down, never owner or fragment. F5 generic pity12 separate. Vind WB normalized mock, currently no loot; never make it obligatory for sets. 
- Balance simulation (not human telemetry): campaign 3350XP/h,765 tools/h,30 parts/h; hunt N 1749/163/41; H 2400/229/38; M 2743/252/56; NM 3043/255/64. Deep 926/87/21. Keep hunt XP below campaign, tools below half campaign; do not add another guaranteed extra roll. Existing F5 simulation level20 ~28h is not measured playtime.

## 2. Minimal item contract — candidate IDs, bilingual
Three rare four-piece families; same stat per slot and budget as existing h2/s2/b2/l2. No stat inflation vs those exact peers: time +6 (head), respite +0.25 (shoulders), HP +0.5 and respite +0.1 (chest), speed +5 (legs); obey actual aStats semantics. Candidate stable IDs below are new, never reuse existing IDs or display strings; freeze in versioned item contract before code/assets. English and Danish labels both mandatory; no baked text or sprite requests yet.

| Set ID / DA / EN | Item ID | Slot | DA / EN | Target boss |
|---|---|---|---|---|
| set_magnet_anchor / Magnetforankring / Magnetic Anchor | set_mag_h | hjelm | Ankerhjelm / Anchor Helmet | magnet |
| same | set_mag_s | skul | Ankerskuldre / Anchor Shoulders | magnet |
| same | set_mag_b | bryst | Ankervest / Anchor Vest | magnet |
| same | set_mag_l | ben | Ankerbenværn / Anchor Legguards | magnet |
| set_pressure_precision / Trykrespons / Pressure Response | set_prs_h | hjelm | Trykhjelm / Pressure Helmet | tryk |
| same | set_prs_s | skul | Trykskuldre / Pressure Shoulders | tryk |
| same | set_prs_b | bryst | Trykvest / Pressure Vest | tryk |
| same | set_prs_l | ben | Trykbenværn / Pressure Legguards | tryk |
| set_field_recon / Feltinspektion / Field Recon | set_rec_h | hjelm | Felthjelm / Field Helmet | magnet |
| same | set_rec_s | skul | Feltskuldre / Field Shoulders | tryk |
| same | set_rec_b | bryst | Feltvest / Field Vest | tryk |
| same | set_rec_l | ben | Feltbenværn / Field Legguards | magnet |

### Mechanics (all candidate tuning)
| Identity | 2-piece | 4-piece | Constraints |
|---|---|---|---|
| Anchor: survival through correct reactions | After resolving a real telegraph unharmed, +3% movement 3 sec, 20s cooldown | Additionally .5-heart ward for 5s after correct mechanic resolution, 30s cooldown, max 2 per encounter | Shared ward with DNA/guardian, largest only; never negate mechanics or grant invulnerability; if not enough heart damage to absorb only remaining ward applies |
| Pressure: precision/window damage | +5% on first valid vulnerable hit after a correct mechanic, 20s cooldown | Replaces +5% with +10%, same trigger and cooldown (not +15%) | No direct HP subtraction, no invulnerable hit, no shield bypass; shared new DNA/minion/set additive +25% maximum on legal hit |
| Recon: materials/visibility | Show nearest existing collectible briefly after legal pickup, 10s cooldown | Additionally +1 existing tool material on eligible victory with correctly resolved mechanic | No spawn, extra drop roll, parts, fragments, currency or pity; shared +1 material cap with DNA on this victory, no multiplication |

All new effects off in normalized WB/challenges (same gate f5Fri/f6Norm); old bonuses preserve existing behavior. No impact on enemy HP, attack timings, star thresholds, potion rules (max two types, one use each per stage). Evaluate 2+2 hybrid with only each distinct 2-piece; four-piece and its two-piece only as defined. Snapshot unique equipped IDs and legitimate tier eligibility at encounter start; no mid-fight gear changes, trigger state reset once per encounter, not by opening menus. Correct mechanic must be an authoritative runtime event, not time spent outside an attack zone; define events with Claude for actual boss types, no synthetic success if unavailable. Explicit event order: validity/phase → legacy damage logic → eligible capped new modifier → final damage, and a single ward service. Expose concise DA/EN effect and progress tooltip and target sources, no hidden effects. Test all three against existing F5 DNA and phase7 signatures; no new permanent points.

## 3. Acquisition, pity and economy
At tier3 unlock, target one missing item at workshop/hunt selection. Boss routes use existing magnet/tryk hunts, source above; choose target **before** attempt, no reroll after result. Target mode takes the place of existing F6 item roll (not an extra roll). Same 3/5/8/12% rates incl legal existing held modifier; normal gives rare only, these are rare at every difficulty. Exclude new IDs from generic F5 drops, shops, legacy craft tables and campaigns tiers1–2. No mandatory WB/Deep exclusivity. Non-target mode uses unchanged legacy roll/pity. Separate pity per target ID, candidate guarantee at 20 eligible wins (on 20th if still missing); target switch freezes counter, not transferable, no win means no increment. Guaranteed drop not additional to random; natural/drop/craft ownership ends that target. Legacy pity frozen, not consumed or advanced in target mode. First victory bonus remains fragments only as current. On already owned target reject target selection; stale snapshot owned at commit yields no duplicate set reward, no pity advancement. 
Deterministic craft from same boss fragment source + existing material economy. Proposed 12 corresponding fragments plus F6 equivalent half rare scaled cost (rare multiplier8, half =4x raw, ceil each original scaled component). No extra boss parts price beyond documented existing F6 craft requirements; confirm actual function at integration. Vector in existing six material order:
- Head h2 [24,24,20,16,0,0]; shoulders s2 [20,24,24,0,16,0]; chest b2 [24,24,24,0,0,20]; legs l2 [20,20,24,16,0,0].
- Four pieces 48 fragments + 340 total tools across six types (head 84, shoulders84, chest92, legs80; verify via contract). At normal 3 fragments/win, 16 victories excluding first bonus; actual materials and selected type constraints dominate. No second cost multiplier, no refund on failed purchase, atomic debit+grant. Craft bypasses luck, not tier/source. Upgrade and duplicate salvage use same existing rarity rules, only actual owned duplicates from approved reward paths; prototype won't grant duplicates of targeted sets. Normal legacy gear still has use as starter and for hybrid builds.
- Target hypothesis after unlock: first 2-piece 1–2h, 4-piece 3–6h with no requirement to grind WB, and no guarantee of exact hours. Compare to baseline F6 tool/h, fragment rates, material scarcity & campaign yield; if rates too generous/hard tune costs/pity, never inflate damage. Avoid duplicated deterministic route rewards or discount farming. Recon bonus must count inside existing reward rate budget.

## 4. Save, compatibility, security
Keep all SHOP.arm/SHOP.eq, AIT IDs/order, f5 skill ranks, F6 fragments/upgrades/pity/duplicated gear, cosmetics, records, current runs and legacy export/import. No recoding positional save fields or resetting ownership. Add versioned optional namespaced state only after inspecting both save paths; new proposed keys targetId, targetPityById, processedRewardId, schemaVersion. Stable IDs are canonical, never translate ID. Unknown future IDs/fields preserved on roundtrip, not silently deleted. Missing/malformed fields safe default with explicit validation; keep backup and test on synthetic copies. 
- Preserve existing owned gear even below tier3; new set ownership cannot be acquired below unlock, but if legitimate imported earlier ownership present, preserve, disable new bonus until eligible rather than delete. Replay after unlock allowed; fails gate only if truly locked. 
- One transaction per legitimate victory: validate encounter/target snapshot and unique reward ID, apply loot and pity together, persist once; retry/idempotence guard. Defeat/abort/restart/pause/reload can't advance or duplicate. No client-authoritative anti-cheat promise: local saves can be edited; avoid accidental exploit, no live data or server changes.
- Craft verifies all balances, item unowned, tier, boss source; no negatives, no multi-click double debit. Salvage actual duplicates only, cannot sell/equip ghost ownership or gain fragments. No respec / equip rank / save reset exploits; existing player retains choice.
- If migrating active run, use old rules until finished; versioned new mechanic snapshot next run. Do not migrate live saves for test. No new gear graphics until IDs, slots, art dimensions and icon manifest approved as stable.

## 5. QA and balance matrix — acceptance targets, NOT test results
Use paired seeded simulations of >=200 encounters per cell plus isolated single-encounter fixtures for each boss/difficulty, baseline vs 2pc vs 4pc vs 2+2, controlled skill archetypes (novice, typical, expert), same existing gear stats/levels/talents, no potions vs max legal loadout. Pair identical RNG and encounter seeds; report confidence intervals, medians/p90, not just average. Human playtest before tuning signoff.

| Test | Acceptance / metrics |
|---|---|
| Tier1–2 fresh & legacy saves | zero newly acquired prototype IDs across loot/craft; equal legacy stats/reward RNG and records; no stolen ownership |
| Tier3 unlock/replay, tier4, farm modes | same target gating all modes; 0 epic drop from normal; no illicit WB rewards |
| Target RNG/pity | rates match baseline modifiers, 20th eligible win guarantee, natural wins reset target, no banking across IDs, defeat/reload no advance; legacy pity unchanged |
| Gear combinations | count distinct equipped, two families 2+2, 4 one family, staff exclusion, no double slot; old collections unchanged |
| Anchor | ward <=.5 heart, max2; shared ward and cooldown deterministic; no bypass of boss phase, hazard, timer; survival improvement candidate +3–10 percentage points typical not immortality |
| Pressure | effective hit gain <=10% from set, combined new <=25%; typical clear time 3–10% faster; no invalid damage or skip shield phases |
| Recon | no extra item roll, at most +1 material inclusive DNA, typical materials/hour not >10% over matched non-Recon run, no boss fragment/currency multiplier |
| All builds | same base item stats, existing upgrades unaffected; no individual build >15% clear-time advantage or >15pp win advantage over other same-budget builds against ALL bosses; at least one encounter where each is useful |
| Economy | hunt XP/h < campaign, hunt tools/h <382.5 baseline; compare to current Normal/Heroic/Mythic/Nightmare and Deep; record time to 2pc/4pc, p10/p50/p90, exact material choke points |
| Stars / timing / normalized | 3★/5★ and fixed boss order unchanged; no new effects on normalized runs; replay old scores unaffected |
| Robustness | old/new import/export, reload during victory/claim/craft, simultaneous clicks, corruption, equipment swap, upgrade+salvage; ledger exactly once; no negative balances |
| Localization | every set/piece/source/effect and locked reason DA+EN, max mobile lengths; no missing key |
 
Status all design / NOT TESTED. Claude should document exact baseline, scripts, hashes, expected/observed data, PASS/FAIL/NOT TESTED and screenshots for one boss-only sandbox at a time; no main/release. If a target is unattainable or overlap too heavy, reduce/remove the bonus before scaling base stats. Final tuning requires actual data, not implied approval.
