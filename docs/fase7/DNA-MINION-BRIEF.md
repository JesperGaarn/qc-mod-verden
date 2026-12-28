# Phase 7 — Character Mastery: DNA talent paths & minion evolution
**Design brief, not implementation** | 28 Dec 2026 | ChatGPT → Claude + JARVIS/QC Manager  
Read-only baseline: dev/fase6 @ 35d135073be9b65e266043fb3f0eb718fd3df7e7. Dependencies: finish current progression/3★/5★, fixed boss order, localization manifest and isolated phase 6 art integration. Revalidate on the actual next dev baseline before coding. No code, art or live change in this brief. IDs prefixed dna_ and minion_ below are **proposed contract candidates**, not established runtime keys; confirm and freeze a versioned contract before generating new assets.

## 1. Product and current facts
Goal: make build choice, timing and encounter mastery matter more than raw HP/damage. Campaign → boss hunt → target loot → choose gear + DNA + companion → harder mechanics → replay/mastery. No pay-to-win, energy, mandatory daily grind or boss mechanic bypass.

Verified on 35d1350:
- game-src/fase5.js: F5MAX=20; 1 talent point per level after level 1 (max 19); F5G three paths, F5T 12 keys, each path 3+3+2+1 ranks. Previous node must have ≥2 ranks. F5.xp and F5.t already persist under qcF5, v2; f5Kode stores ranks by F5TK order. Skill points and equipped sets are distinct. Existing F5S includes Montør, Tekniker, Vinge, Sikkerhed først sets and bonus thresholds. f5Plus and f5X already affect stats/damage.
- game-src/fase6.js: F6.fr stable boss fragment keys magnet/tryk/vind; F6.dup, F6.op, F6.sejr, F6.tør, F6.dyb; SHOP.arm owns gear. Gear upgrades already stack above ACAP via f6Plus. f5Fri gates progression bonuses off normalized challenges, including World Boss mock.
- game-src/game.js: SHOP.pet indices 0 none, 1 rubber duck, 2 cat, 3 drone, 4 Mini-Jan, 5 Thomas, 6 Mini-Buzz. Only Thomas currently calls minion(), a random skyd/hent/ups action: direct boss HP subtraction or collection or potential friendly-fire. S.ptl means knocked out until next level. Preserve ownership/visuals, but power and accidental self-harm need decoupling from a purchasable cosmetic; no HP subtraction bypassing normal hit/phase logic.
- Campaign difficulty/tier and character level are different. Roadmap says sets begin at campaign tier 3; do not silently make character level 3 equal campaign tier 3. F5 balance simulated level 10 ≈5.1 h, level 20 ≈28.1 h; not measured on humans.

## 2. DNA tree: preserve legacy DNA, add meaningful choices
Retain old ranks, IDs, total points and prerequisite rules exactly in prototype. No extra point currency. Existing F5 labels/effects from file below; EN labels here are proposed only where not already in localization catalog. Use canonical localized dictionary when implementing.

| Branch | Existing ID | DA / EN | Max | Already implemented effect per rank |
|---|---|---|---:|---|
| kamp | blik | Skarpt blik / Keen Eye | 3 | +2% damage |
| kamp | greb | Fast greb / Firm Grip | 3 | +2% block chance |
| kamp | bryg | Stærk bryg / Strong Brew | 2 | +1 s for three applicable elixirs |
| kamp | slut | Afslutteren / Finisher | 1 | +15% damage below boss 25% HP |
| sikkerhed | tid | God tid / Extra Time | 3 | +2 s |
| sikkerhed | puls | Rolig puls / Steady Pulse | 3 | +0.1 s post-hit invulnerability |
| sikkerhed | polst | Ekstra polstring / Extra Padding | 2 | +0.5 heart |
| sikkerhed | hjælp | Førstehjælp / First Aid | 1 | lethal-hit save to 0.5 heart, once per attempt |
| samler | tå | Let på tå / Light Footed | 3 | +1% speed |
| samler | øje | Skarpt øje / Sharp Eye | 3 | +1 tool in boss chest |
| samler | held | Heldig hånd / Lucky Hand | 2 | +2 percentage points gear chance in applicable boss chest |
| samler | genbrug | Genbrug / Reuse | 1 | 20% chance used elixir remains in inventory |

**Important:** these 12 keep their original art; do not order new icons yet. Genbrug the talent is potion reuse, not F6 salvage. Existing F5 prerequisites require 2 ranks in previous node; preserve F5TK array/order and UTF-8 IDs. A six-point investment unlocks that branch's DNA specialization options, provided campaign tier 3 unlocked. Existing allocation is never removed if tier/level missing. Select exactly **one** active DNA signature globally, not one per branch. No new spend; choice changes freely at hub before an encounter, frozen in active run. Reallocation retains old free reset and clears invalid signature only; return all points as existing. If sets unlock earlier/later in progression job, revalidate gate; no mandatory perfect gear.

### Proposed six signature choices (prototype numbers, not final balance)
| Candidate ID | DA / EN | Branch | Exact trigger & cap | Trade-off |
|---|---|---|---|---|
| dna_combat_precision | Præcisionsmåling / Precision Check | kamp | First valid player hit during boss open/vulnerable window gets +20% of that hit's already legal damage; 20 s global signature cooldown, once per opening, no overkill reward. Legacy bosses: first legal hit after a completed tell/attack cycle, only when no invulnerability. | Rewards deliberate timing; no passive boost while closed |
| dna_combat_reaction | Kontrolleret reaktion / Controlled Reaction | kamp | First use of an equipped potion per encounter grants +10% bonus on next legal player hit within 6 s; one trigger/encounter, no extra drink or inventory refund. | Small burst after planned potion, no benefit if skipped |
| dna_guard_ward | Sikkerhedsbarriere / Safety Barrier | sikkerhed | After a fully resolved telegraphed attack without taking damage, gain a one-hit 0.5-heart damage reduction for 5 s; 25 s cooldown; cannot stack with earlier ward, does not negate instant-fail mechanics. | Timing and movement, not immunity |
| dna_guard_recovery | Hurtig genopretning / Rapid Recovery | sikkerhed | Once per encounter, after taking nonlethal damage, gain +6% movement for 5 s; no extra invulnerability, HP or jump height. | Escape/reposition rather than free tanking |
| dna_collect_reclaim | Materialeredning / Material Recovery | samler | After first eligible completed boss per attempt, +1 existing tool material from its allowed pool if ≥1 correct mechanic resolved; same deterministic claim as reward, no duplicate; no extra gear/fragment/pity/TE. | Progression convenience versus combat bonus |
| dna_collect_route | Feltinspektion / Field Inspection | samler | First 5 s after picking up a legitimate tool in a combat level, show nearest existing collectible via unobtrusive directional indicator; 20 s cooldown, no spawn or auto-collect. No effect if none. | Convenience for exploration; no increased drop |

If a reliable mechanic-completion event doesn't exist, the related signature is **disabled in first prototype**, not faked by timer or position. Implement normalized challenge gate BEFORE any signature or minion effect; no ranked/world boss score change. Offline WB practice uses same normalized rules unless explicitly tagged unranked sandbox; no shared scores. No active-run change, no extra potion cap exception (max 2 distinct slots, one each per level).

**Prototype order:** DNA Precision + Barrier + Material Recovery, one representative per path, then other 3 only after tests. Show branches with existing 4 nodes and connecting edges, locked states, visible points (e.g. 6/19 spent), requirements and a separate signature slot. No overwhelming tree grid. Preview effect and gear interaction side-by-side; keyboard/focus + large touch targets; default EN, DA available. Use CSS/legacy icons/text only until stable asset manifest.

## 3. Minion evolution: mastery separate from appearance
Unlock an account-wide **support module** at character level 3 (intro tutorial); do not require Thomas, TE purchase, premium, or pet ownership. Any owned appearance may be selected; "none" remains valid and support can be independently off. Default no minion gameplay effect for migration until user explicitly chooses specialization. Existing purchased pets remain owned and appearance selectable; existing Thomas retains personality lines and skin, but random damage/friendly fire is removed from new support logic; do not keep old and new combat effects simultaneously. Existing Thomas legacy playtest mode, if retained at all, is unranked optional and must never affect progression, score or live state. All pets share identical power progression; no pet-specific advantage. No new loot rarity or currency for MVP.

**Mastery XP (provisional):** 3 points for first eligible clear per campaign level + tier or boss hunt boss + difficulty, 1 for repeat victory. One award per committed completed encounter, never on loss, quit/reset, World Boss/normalized, replaying reward panel or save/import/retry. Completion of a valid previously unfinished run may claim once; repeats played legitimately remain permitted. Tie to existing reward transaction identity and idempotent settlement, not a local timestamp alone. No daily cap, no time gate. Simulate XP/hour; variety should win over fastest same-level loop. Stage thresholds total 0 / 12 / 30 / 60 mastery points. Stage progression account-wide, once per threshold; no respec cost. At stage I choose one role, later ranks improve bounded cooldown/utility, not cost or damage inflation.

| Stage | DA / EN | Threshold | Unlock | Visual contract later |
|---|---|---:|---|---|
| 0 | Rekrut / Recruit | 0 | Support tutorial; no armed skill until selected | existing pet art only |
| 1 | Ledsager / Companion | 12 | choose one role/action | one small role marker later |
| 2 | Specialist / Specialist | 30 | cooldown improvement | optional small attachment later |
| 3 | Mester / Master | 60 | capped final utility | cosmetic evolution silhouette later, independent gameplay |

Role skill triggered only by player using one dedicated button (or contextual action if mobile input space cannot support another). One ready cooldown chip, role icon later, no autonomous spam. Freeze selected role and stage in run; max 2 activations per eligible encounter. A knocked-out pet/support (S.ptl, if preserved) cannot trigger until next level, never permanently lost. For no visible pet, support UI must not imply a visual hitbox; either render existing freely available default support cosmetic or explicitly choose support off. Test this decision before finalizing contract.

| Candidate ID | DA / EN | Stage 1 | Stage 2 | Stage 3 |
|---|---|---|---|---|
| minion_striker | Angriber / Striker | next valid player hit within 5 s adds +10% legal damage; CD 45 s | CD 40 s | +15% legal damage, CD 35 s |
| minion_guardian | Vagt / Guardian | absorb 0.5 heart on next nonlethal hit within 5 s; CD 45 s | CD 40 s | duration 7 s, CD 35 s |
| minion_scout | Spejder / Scout | point toward nearest existing reachable collectible for 8 s; CD 45 s | 12 s, CD 40 s | 15 s, CD 35 s |

Support damage resolves through player hit pipeline, not direct b.hp mutation. Cannot damage invulnerable boss, bypass shield/damage gates, count as extra hit or grant kill credit. No max HP heal, no immunity, no extra loot/spawn, no potion refund. Guardian ward and DNA ward cannot stack: choose larger, never both, consume only on real nonlethal damage; explicit warning and tests. Striker and Precision cannot multiply: additive modifiers are capped together at +25% legal hit, on top of existing phase 5/6 legal damage; audit cap ordering and ensure combat remains mechanistic. First aid retains its once-per-attempt existing behavior. Every role should be viable without a paid pet. Role switching at hub unlimited. No mandatory daily tasks.

## 4. Data contract and migration gate (proposed, not code)
Keep qcF5 v2, F5TK order (including exact UTF-8 key 'hjælp'), F5B and share-code positional fields intact. Do not insert new fields in existing positional arrays; separate versioned extension only with migration tests. Proposed new namespace qcF7 v1 with signature ID/role ID (null or known contract), mastery integer, claimed first-clear keys and selected loadout IDs. Use one canonical source of truth for owned cosmetics (existing SHOP), talent allocations (qcF5), gear (SHOP.arm/eq), fragments/dupes (qcF6); no copies in F7. Save import/export must be backwards compatible and atomic; if older build lacks F7, it must not delete extension. Do not infer completion of encounters from corrupted or missing data; preserve prior ownership, XP, unlocks, stars, mission progress, duplicates and material balances. Unknown candidate IDs default inactive without wiping known data. Negative/overflow/NaN/rank mismatch rejected or clamped; impossible allocations require explicit documented safe recovery.

Contract draft tasks Claude: enumerate canonical IDs & labels DA/EN, existing event hooks that reliably indicate valid attack/open/claim/knockout, stable first-clear key schema (include boss/difficulty or campaign level/tier and existing run identity), save migration format, normalized-mode predicate, cooldown/stage state and render anchors. Pin agreed version and exact asset dimensions before any new art requesting. Existing graphics reused as placeholders for internal proof only. No generator jobs for F7 until IDs & contract confirmed by JARVIS/Claude.

## 5. Interaction and UI
Hub character menu:
- DNA tab: three columns on wide, one branch at a time on mobile, existing icon/rank/prerequisite, spent/available points and signature selector. Show "active next encounter" and disable changes in combat. Compare current and previewed build stats with caps, explain locks in EN/DA.
- Companions tab: separate Appearance and Support role; mastery bar, evolution thresholds, current exact ability/cooldown and explicit support toggle. Preserve existing pet shop. No evolution button that consumes TE. If full portraits aren't ready, use existing sprites.
- Loadout preview: read current gear and DNA/role, no new save slots in MVP until schema stabilization; roadmap includes saved loadouts/relics/sockets later. Distinguish campaign tier and character level clearly.
- Combat HUD: 1 support button (touch/keyboard), cooldown/remaining uses text accessible to screen readers, disabled visual/state; existing maximum two potion choices and one use each unchanged. No overlapping HP, potion controls, warnings or boss phase banner across 568×320, 667×375, 844×390 and desktop. No text baked into assets.

## 6. QA & measurable exit gate (Claude)
1. Baseline frozen in separate worktree, exact commit; current active Jesper test folder remains untouched. Core existing regression tests zero new failures before changes, after changes and on new/old saves.
2. Migration fixtures: new save, F5 v1→v2→F7, F5 level 20 with all 19 points allocated, 0 points, invalid rank, corrupt/missing F7, all pet ownership states, old active run, import/export twice. Verify no ownership/progression loss; F5 positional share code round-trip unchanged. Compare before/after inventory and unlocks.
3. Talent eligibility: tier gate, 5→6 branch points, one active signature, respec invalidates choice, switching midrun rejected, 19-point cap, legacy branch prerequisites, cooldown and once-per-opening/attempt exactly. Damage with shield/closed/open, lethal first aid and additive 25% cap, ward overlap; no bonus in all normalized modes. 
4. Minion fixture: each stage boundary 11→12/29→30/59→60; same victory reward claimed twice grants once; loss/reset/reload/import/normalized yields no additional mastery; actual legitimate replay +1; all owned skins same ability; knocked out/no pet; both activations and cooldown; no self-harm or direct HP bypass; potion rules and existing rewards untouched.
5. Economy simulation at least 200 virtual players with 3 roles/signatures vs baseline. Report median and 90% range for first upgrade, boss clear, gear collection, mastery 12/30/60, XP/hour, loots/hour and normalized score. Test highest farm rate of easy replay vs varied route. No new path should dominate all tested encounters; target <=10% median clear time improvement with equal gear and skill, no more than +10% material/hour by stacking compared with baseline (pilot guardrail, tune not promise). Use same fixed RNG seeds compared and human mobile playtest later. 
6. Visual regression in two languages, requested sizes, touch & keyboard, contrast. Actual mobile and human balance NOT TESTED until performed. Localized labels check, no key asymmetry. 
7. Each specific encounter/feature gets isolated test build: first F5→DNA and one signature alone, then minion alone, then one combined encounter, then regression. Include plain PASS/FAIL/NOT TESTED and screenshots, precise commit, no main/release/live-data or external costs. Phase 7 not "done" before actual human playtest, contract & integration.

## 7. Milestones
- A: Claude audit current F5/F6 events, localization and save shape, confirm IDs, write versioned text-only contract. JARVIS verifies baseline; no code unless previous job complete.
- B: DNA MVP (3 signatures, existing ranks, hub UI), runtime normalization & migration.
- C: companion MVP (one selectable role per run, fixed mastery, 3 roles, no purchase power), isolation and regression.
- D: tune with playtest and add remaining signatures if justified. Only after stable IDs/contract, ChatGPT creates role/evolution icons/attachments if needed.
- E: set specialties, relics/inspection modules/sockets and loadout persistence are separate next modules, not scope creep. No new currencies until purpose proven; no copied IP.
