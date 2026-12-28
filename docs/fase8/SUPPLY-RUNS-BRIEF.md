# Supply Runs — first playable prototype (phase 8 candidate)
Design only | 28 Dec 2026 | ChatGPT → Claude / JARVIS
Roadmap source: issue #11 comment 8161919967. Pinned read baseline dev/fase6 @ 35d135073be9b65e266043fb3f0eb718fd3df7e7; confirm active branch and economy before implementation. This is a separate proposal, no gameplay code/art/release. Finish existing phase 6/7 integration before starting; do not infer approved tuning.

## 1. Why and what remains
The existing ID Buzz: Endless is a separate arcade maze with escalating levels, error code pickups, coffee to pause guards, potholes causing slowdown, score and milestone rewards. Verified game-src/game.js: bzMenu reads SHOP.bz (b best level, s best score, r claimed milestones), bzNext updates best, achievements, every 10th level one-time TE/cosmetic prize with BZR, saves then advances; bzMaze builds seeded grid by level. Preserve all those behaviors and keys, BZR, records, cosmetics, achievements, milestone rewards and save/export. Existing Endless remains optional under Arcade / Arkade, not deleted or replaced destructively. 
New Supply Runs primary RPG-linked transport contract: keep top-down driving and humorous small service van (original art, no real-world brand asset required), 2–5 minute purposeful task with safe/short route. Offer this as alternative materials activity, never required for leveling, gear crafting or boss unlock. No daily obligation, energy, leaderboard or paywall. One map/one task only before further contracts or visual production.

## 2. First contract: Inspection delivery / Inspektionslevering
Candidate contract ID supply_inspection_delivery; route_safe / route_short. Entry from home hub or existing driving menu, two clearly labeled tabs:
- Forsyningskørsel / Supply Runs
- Arkade: Endless / Arcade: Endless (old UI/prizes untouched)
 
Select one existing tool material that is relevant to desired workshop recipe (all 6 existing selectable; localized name from existing inventory, no new material ID). Material preview visible before start with guaranteed outcome by stars. User chooses a route at junction inside level, informed before start of risk/reward. Reward target locked from start to result; changing requires discard/restart with no reward. One van, one pickup bay, one delivery checkpoint. No combat, no raw gear bonuses to driving.
 
Map concept (diagram is topology only; no assets):
    START -- PICKUP -- FORK ===== SAFE loop ===== MERGE -- DELIVERY
                         \----- SHORT lane -----/
Safe: wider marked service road, one moving obstacle with clear warning, one slow bend; estimated 110–145s including pickup/delivery. Short: narrower lane through workshop, two warning obstacles and one pothole, estimated 70–105s; never a blind corner or unavoidable collision. Both routes can earn 3★. Distinct signs/shapes not color alone. Fixed original industrial/harbor environment, no real facilities or logos, no exact workplace layouts. Short route gives quicker completion but no special loot or multiplier. Crossing fork locks route classification (no farm loops). Return to road after hit, no instant fail except timeout/end contract explicit.
 
Flow: choose target → start → collect inspection crate at marked bay (brief stop, progress 1s) → choose route → avoid obstacles → deliver (brief stop 1s) → summary with objective/time/integrity/stars/exact awarded quantity → retry or return to hub. Cargo icon and destination arrow; cargo integrity starts 100%, candidate collision -15%, pothole speed penalty 2s, 1s collision debounce. Mark collision cause visibly. No damage to player HP or combat inventory. 
Timer 180s candidate; timer freezes on pause, no background time exploitation, no global pause affecting reward system; no animation delay counted before controls ready. Timeout or zero integrity = fail, no award. Pause/resume, cancel and retry via clearly reachable touch and keyboard controls; ensure safe area for phones, large hit targets, directional input (existing arcade controls if reliable), optional equivalent accessibility input. Movement and visibility identical for all accounts. Camera follows van or fixed zoom with clearly visible driving space; prototype test must be one isolated contract plus legacy regression. No new visuals until topology and stable art contract.

## 3. Star thresholds and reward (candidate)
| Stars | Rule after legitimate delivery | Selected existing material |
|---|---|---:|
| 0 | timeout, destroyed cargo, incomplete pickup/dropoff, cancel | 0 |
| 1 | finish <=180s and cargo >0 | 2 |
| 2 | finish <=165s and cargo >=70% | 3 |
| 3 | integrity >=90% and finish within route target: safe <=150s, short <=120s | 4 |

Check descending, no rounding ambiguity (integer ms and health). Both route 3★ times must be playtested; no hidden perfect driving. This system is separate from campaign 3★/5★ and does not change those rules. Rewards are deterministic, targeted material (not chance); no repeat TE, gear, fragments or XP in MVP, no first-time TE unless separately proposed after measurement. Old Arcade stage prizes still work. No extra reward for retry or score. At 2–5min/run, 4 material yields 48–120/h on successful 3★ runs, below current hunt Normal ~163 tools/h and campaign ~765 tools/h, but selective value higher. Even if short route 70s fastest, theoretical ~206/h; cap reward budget by observed shortest complete legitimate runs, not nominal duration: if typical short runs <90s, reduce reward or make route longer until <=160 targeted material/h, do not add mandatory waiting. Compare value in full crafting recipe time, not only raw materials, including per-type shortages. Farming a single material via runs may help but cannot bypass source-specific boss fragments, gear pity, unlocks or other crafting components. No new currency. If users have no recipe selected, still allow choosing a material; no forced grind. Future spare-part, multiple-stop or recovery contracts after one human-tested MVP only.

## 4. Persistence and integrity
Candidate new namespaced/versioned contract state (e.g. qcSupply1; actual key after save audit) with best stars/time per contract & route, completed count, selected material preference, reward transaction ID. Preserve SHOP.bz unchanged; old data and exports roundtrip, no migration to new records, no resetting claim flags or legacy cosmetics. Preserve unknown fields; new saves optional defaults; isolated fixtures only. Reward ID generated per authoritative run, persist selected type, route, final star result and grant in one validated transaction; idempotent on reload/double click. Do not rely on local save anticheat for multiplayer, no live server writes. Abort/timeout/failed run zero, no pickup token as inventory before delivery, no double claim through save/import/return/retry, no negative or duplicate stock. No F5/F6 effects or skill/minion/potion/gear buffs to van; no bonus material from Recon/DNA since not a boss encounter. Reward account changes only selected existing material delta plus new record. Pause during delivery and reload during result must safely resume or fail closed with no duplicate payment; distinguish uncommitted attempt from committed reward. Log reason for any validation failure.
 
## 5. Implementation handoff & validation
Minimum prototype: one isolated test version containing only this contract, one readable map, control/route choice, deterministic delivery evaluation, bilingual UI, save/reward mock fixtures. No more contracts, assets, changes to production code or release under this brief. Claude implements only after integration checkpoint and stable IDs (contract/material lookup, route names, result schema, art dimensions, save extension, event definitions); hand off to art only then. Existing arcade in regression build, not requirement to expose test-only changes to live users.

| Scenario | Expected validation |
|---|---|
| Safe successful route (novice/typical) | finish, 1/2/3 thresholds exact, pickups and destination readable; 3★ accessible without risk route |
| Short route | usable, no unjust unavoidable obstacle; quicker but not exclusive reward; risk clearly understood |
| Boundary 89/90%,69/70%, deadlines ±1ms | deterministic stars, both routes, route classification locked |
| Wrong order / repeated pickup / wrong checkpoint / reverse loop | no premature award, no inventory until delivery |
| Collision debounce & pause/reload | same cargo speed rules across frame rates, timer frozen only legitimate pause, no repeated collision tick profit |
| Fail/retry/restart/target switch/double tap | no award on failure, material cannot change during attempt, exactly one reward per successful run |
| Persistence | old save/export roundtrip incl SHOP.bz.b/s/r and cosmetics, old milestone at lvl10 unchanged; new records independent; no invalid balances |
| Localization & accessibility | DA/EN complete (title, route, material, goal, time, cargo, stars, result), desktop keyboard and mobile touch, reduced-motion alternative warning and readable safe zones |
| Economy | paired >=200 simulated attempts per route incl failures, stopwatch on actual build, p10/p50/p90 completion, star rate, targeted mats/hour <=160 candidate, compare target recipe acquisition not just totals; human tests separately |
| RPG integrity | no changed campaign scores, boss unlock, set acquisition, difficulty, progression, existing material recipes or effects; no effect on actual boss reward/pity |
| Handoff | test report PASS/FAIL/NOT TESTED per condition; exact branch commit, video or screenshots of start/route/result and mobile viewport, old Arcade regression, no main/release |

Explicit decisions here are proposals; product intent from #11 is approved direction only, not tuning. All runtime, UX, economy and migration tests NOT TESTED. Reject the design if short route dominates, rewards beat intended material sources, or Arcade save preservation cannot be proved. No new gear or transport assets before stable contract.
