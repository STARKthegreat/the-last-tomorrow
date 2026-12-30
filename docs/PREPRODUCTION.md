# The Last Tomorrow · Preproduction checklist

Updated 30 December 2026 · [Design baseline](GAME_DESIGN.md#build-plan) · [Review branch and discussion](https://github.com/STARKthegreat/the-last-tomorrow/pull/3)

**Current milestone — Playtest 04, Chapter 1 greybox.** Start at /prologue.html. The playable route now runs from the failing filter through P-3 to the final call home. [Review the route, screenshots and Chromium checks](PLAYTEST_04.md). The root URL still loads the earlier prototype. This branch remains under review.

**Next decision.** Do new players understand why Eli trusts Micheal with one test and why he finally asks for the bed? Run the unaided review before approving the vertical slice. The outstanding controls, stealth and asset checks below remain open.

## How we maintain this page

Update this file in the same pull request as each milestone. Check a box only for the stated deliverable. Attach a build, test, screenshot or review record. Reopen a box if a later build breaks it. Keep prototype behaviour, observed player outcomes and final asset approval separate. Add a dated entry to the build log. Use the mechanics and level documents for tuning values.

## 0 · Story, world and visual development

- [x] [Game Design Document V1.0](GAME_DESIGN.md) with the campaign arc, opening repair mission and chapter boundaries.
- [x] [World Bible](WORLD_BIBLE.md), [cast studies](CHARACTERS.md) and [home references](home/HOME.md).
- [x] [24-shot prologue](PROLOGUE.md) with Asha, Juma and Nia.
- [x] [Gameplay Mechanics Bible](GAMEPLAY_MECHANICS.md) and [eight-space level plan](PROLOGUE_LEVEL_DESIGN.md).
- [ ] Review coastal setting, family dialogue and pronunciation with local readers before voice recording.
- [ ] Approve Eli’s production model against the character sheets in motion and in both cameras. The current build uses the prototype rig.

## 1 · Home to the empty crate

- [x] P01–P03. Diagnose the air filter, ask Rehema about parts, pack the board, remember Asha and seal the suit.
- [x] P04–P05. Walk or ride, optionally beat 38 seconds, send two taps and wait for the unanswered call. [First build](PLAYTEST_01.md).
- [x] Keep the repair goal separate from the race and let players finish on reserve power.
- [ ] Check manual steering, braking, dismounts and narrow doorways with physical touch controls in both cameras.
- [ ] Four of five new players independently recall Eli’s age, the board’s maker and the repair goal.

## 1B · Memorial, map and radio

- [x] P06–P08. Straighten the wire lift, shelter at the booth, recover the map and locate the bus. [Playtest 02](PLAYTEST_02.md).
- [x] Salvage the brush, return by ferry, install it and test the motor. Keep the dispatch strip.
- [x] Return to Depot 7, collect the copper loom and hear Micheal’s call. Fit the strip to identify P-3. [Playtest 03](PLAYTEST_03.md).
- [ ] Replace the panel-only map update with a persistent route sketch. Verify players can point to P-3 without a waypoint.
- [ ] Run the [prologue comprehension test](PROLOGUE_LEVEL_DESIGN.md#build-and-review). Record why Eli stays on the roof, why Nia left and what happened to Juma and Asha.

## 2 · First threat, fork and relay

- [x] Prototype the harmless mirror shot, metal distraction, moving scan, lock warning and suit damage.
- [x] Build the upper walk, lower channel, ladder, two caches and relay. Spend one loom and fuse. Keep the cell.
- [x] Run the four route combinations through the gate with checkpoint recovery. [Browser regression](../tests/prologue.py).
- [ ] Replace automatic metal targeting with aim, cancel, arc preview and material-specific impacts. Check misses and stone refills.
- [ ] Add crouching and obstacle-based sight checks. Tune the sweep so players see a useful reason to hide or throw.
- [ ] Verify filter exhaustion, low-air warnings, both pickup orders, alternate cache refill, and repeated recovery immediately after each pickup and gate repair.
- [ ] Observe five unaided runs. Record first route, lure use, route changes, retries and confusion at the ladder.

## 3 · P-3 laboratory

- [x] Stage lift entry, Save 3 and the open-door meeting. Preserve the cell, map, radio and repaired filter.
- [x] Let players replay Nia’s dated recording, compare the two signatures and copy the evidence in either order.
- [x] Power the repeater, reach Rehema and test the cutoff. Allow refusal, departure and voluntary return before the loan.
- [x] Implement the three pulse stations, accessible clues, retry, safe cutoff and cell return.
- [x] End on 2026, Eli’s warning and the two taps home. Verify the ending and replay in a continuous [browser run](PLAYTEST_04.md#browser-verification).
- [ ] Ask first-time players what Micheal has earned, what the two signatures imply and why Eli calls home. Record answers separately from the automated checks.

## 4 · Vertical slice and production decision

- [ ] Select one continuous sequence from bus radio to first escape. Replace storyboard stills and placeholder motion only after staging is approved.
- [ ] Compare matching Ashen and Blender assets with identical cameras, route and lighting. Record bytes, load time and frame times. [Pipeline notes](ASHEN_PIPELINE.md).
- [ ] Name desktop and phone test devices. Check 30 fps at 1280 × 720, touch reach, readable captions, muted play and reduced motion.
- [ ] Decide persistent saves, accessibility options, final audio scope, asset budgets and chapter schedule.
- [ ] Review playtest evidence, list blocking issues and record a production decision. Production release requires its own review.

## Player review record

No first-time player results have been recorded here. Duplicate the row for each anonymised session. Count an unaided completion only if the player reaches the agreed endpoint without coaching. Record the build SHA so later revisions are comparable.

| Session / build | Device / view | Time / endpoint | Recall and route | First hesitation over 20 s | Help / retries | Follow-up |
|---|---|---|---|---|---|---|
| Pending | — | — | — | — | — | — |

## Build log

| Date | Milestone | Evidence |
|---|---|---|
| 30 Dec 2026 | 04 · P-3 and the closing call | [Chapter run, six gameplay captures and test matrix](PLAYTEST_04.md) |
| 30 Dec 2026 | 03 · Radio through checkpoint | [Route tests and screenshots](PLAYTEST_03.md) |
| 30 Dec 2026 | 02 · Repair restored, P06–P08 | [Build b6162b4](https://github.com/STARKthegreat/the-last-tomorrow/commit/b6162b4f9d3dfa3fa7870510e11ba198564779a7) |
| 30 Dec 2026 | 01 · P01–P05 | [Build 60077ee](https://github.com/STARKthegreat/the-last-tomorrow/commit/60077eee745a833f272195eb21c8ff5aac814e8e) |
| 29 Dec 2026 | V1.0 design baseline | [Build 7fa6d19](https://github.com/STARKthegreat/the-last-tomorrow/commit/7fa6d19c43845acb77bfb71a33cbf33a632d91a2) |
