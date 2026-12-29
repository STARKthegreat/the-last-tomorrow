# THE LAST TOMORROW

**Game design document · v0.1 · 29 December 2026 · Preproduction**

> A scavenger follows a distress call through a drowned city. The man on the radio wants to send him back in time. Someone is still paying the electricity bill for a laboratory that officially closed.

**Scope.** Design Chapter 1, *The Signal*, in detail. Sketch the rest of the story so the first chapter plants clues the ending can pay off. This document proposes future work. The [README](../README.md) describes the playable prototype.

[Brief](#brief) · [Story and ending](#story-and-ending) · [Chapter 1](#chapter-1) · [Rules](#rules) · [Presentation](#presentation) · [Build plan](#build-plan) · [Decisions](#decisions)

## Brief

| Decision | Direction |
|---|---|
| Established premise | Earth, 2230. Pollution, warming and rising seas have left survivors scavenging for tools and clean air. Scientists give Earth less than a year. Corporate sponsors pull a professor’s time-travel funding. |
| Established format | Single-player browser survival adventure. First person by default, switchable third person. Start with one chapter. |
| Proposed player experience | Feel resourceful in a place where every useful object once belonged to someone. Find out who was promised a future and who was left behind. |
| Proposed audience | Players who enjoy environmental mysteries, exploration, light stealth and mechanical puzzles. No weapons required. |
| Proposed length | 20–25 minutes for a first playthrough, including time to explore. Validate with new players. |
| Outside Chapter 1 | Playable time travel, combat, open-world traversal, procedural loot, crafting trees and multiple endings. |

**Design status.** Everything below is proposed unless identified as a prototype fact. A decision becomes established after review. Keep the two existing builds available for comparison during preproduction.

### What the player does

**Look → choose a route → recover a useful object → use it → discover a consequence.** The bus is the first example. Its radio gives Eli a reason to search. A missing seat exposes a copper loom. At the gate that same loom restores the circuit and reveals who shut down the lab.

Three tests for every encounter:

1. **Can the player read the danger?** Let the first drone sweep cross empty ground before it can reach Eli.
2. **Can they change their mind?** Show the second route from the first, then let them cross between routes.
3. **Does the object tell a story?** A corporate seal on an emergency kit reappears on the professor’s paperwork. Remove a pickup if it adds only another stop.

## Story and ending

### Cast and motives

| Character | What they want | How the player learns it |
|---|---|---|
| Eli | Keep the rooftop shelter’s air scrubber running. He knows how to strip a bus and has never seen an ocean without a seawall. | He tests a cartridge by tapping it twice. Later he recognises the same failing rhythm in the lab pump. |
| Professor Micheal | Use his last working ring to expose the decision that condemned the city. He fears Eli will walk away if he admits his role. | He handles a cancellation order calmly, then folds a second receipt to hide his signature. |
| Project Eden’s sponsors | Keep control of a shrinking network of powered shelters. Their public argument is that opening every intake would overwhelm it. | Follow identical inventory numbers from public emergency stores to private reserves. A maintenance log gives the player evidence to challenge the capacity claim. |

**Writing note.** Use “Micheal” from the original pitch for this draft. The current build says “Michael”. Confirm the spelling before recording dialogue.

### Proposed campaign arc — spoilers

| Chapter | Place and player action | Reveal or consequence |
|---|---|---|
| 1 · The Signal | In 2230, recover a power cell, open a sealed checkpoint and start the ring. | An invoice contradicts the shutdown order. The console locks onto 2026. Eli hears his own voice. |
| 2 · Before the Water | In 2026, find the transit workshop while the city still works. Trace a serial number to the first municipal air and water network. | The network has a public emergency override. Eli leaves its maintenance instructions where future engineers can find them. |
| 3 · The List | Follow the ring’s next recorded test to 2091. Compare shelter allocations with pump capacity and divert one bus to an excluded district. | Eden began selecting survivors in 2091. The sponsors diverted backup power to private reserves. The bus Eli warned himself about takes passengers to a screening centre. |
| 4 · The Last Tomorrow | Return to the changed city in 2230. Use the preserved override to reconnect the districts. Send the warning to the bus radio before routing the ring’s remaining power to the pumps. | Rooftop scrubbers restart across the district. A second shelter answers Eli’s call. The city has time to rebuild, and the ring goes dark. |

**Why cut the funding?** In this version, Micheal helped Eden authenticate its private power transfers. He withdrew permission when he discovered the exclusions. The sponsors copied his authorisation, cancelled public research and kept the ring powered for their own evacuation. They knowingly abandoned people. The story asks whether that amounts to planning their deaths.

**Ending test.** A working pump alone cannot undo global warming. Show what the interventions made possible through the changed transit map, new evacuation corridors and an open network of shelters. Leave the longer recovery visible in the distance.

### Time-travel rules

- The ring can reach only a dated power pulse of its own underlying network. The 2026 workshop and 2091 allocation centre are the first two anchors. Establish both dates on the lab ledger.
- Eli and small items inside the ring retain their history. The rest of the world changes on arrival at the next anchor. Show one familiar landmark before and after each intervention.
- A voice can travel back along a recorded radio frequency for a few seconds. Eli must hear the warning before he learns how to send it. The message survives the final shutdown.
- Passage consumes a stored charge. A successful crossing commits the chapter’s authored change. A failed puzzle or player death never spends a charge. No free rewind.
- **Continuity check before scripting Chapter 2:** establish why the 2026 network shares the ring’s frequency, where each return charge comes from and which evidence Eli carries through.

## Chapter 1

### Level flow

One continuous transit district. Arrows indicate progression. Keep both routes traversable until Eli opens the gate.

```text
Roof → stairs → bus radio [save 1] → junction
                                      ├── upper catwalk ──┬── locker ──┐
                                      │                 ladder         ├→ relay [save 2]
                                      └── pump house ─────┴── cabinet ─┘       ↓
                                                                        checkpoint
                                                                             ↓
Ring ← observation bay ← generator ← professor and ledger ← lab [save 3]
```

The red mast locates the checkpoint from above. The orange bus leads to the junction. From either fork, a thick insulated cable runs toward the same gate. Put the ladder before the two supply caches. Put a safe landing on both ends.

### Shot list and playable beats

| Minute | Direction and sound | Player action | Exit condition |
|---|---|---|---|
| 0–2 · Above the Waterline | Hold a wide view for up to eight seconds. Two horn blasts. Settle behind Eli, then honour the selected camera. | Follow the transit stripe down the stairs. | Reach the bus without a tutorial popup obscuring the route. |
| 2–5 · The Empty Bus | A gloved hand turns a dial. “If anyone can hear me, I need a power cell. The ones under the seats will do.” | Tune the radio and take the loom beneath a missing seat, in either order. | Both actions complete. The route sketch becomes available. |
| 5–11 · Two Ways Across | Keep the mast between the lit upper walkway and a flooded workshop. Let Eli see a drone beam and bubbling water from safety. | Choose a risk, cross over if needed and recover one kit. | Reach the relay with the loom, fuse and cell. |
| 11–15 · The Silent Checkpoint | A motor rises in pitch. The scanning beam narrows. The crate seal matches the gate. | Cross on the return sweep, fit the fuse and bridge the broken circuit. | Gate latches open. Terminal displays “Research grant suspended.” |
| 15–18 · The Second Signature | In a pool of warm desk light, Micheal lays out two papers. “I signed the first one.” | Compare the dates, question Micheal and hand over the cell. | Power reaches the three control stations. |
| 18–22 · The First Spark | A pulse travels through the conduits. The ring lights only after the third correct input. | Match the generator, observation and core signals. | The console displays 2026. Eli’s radio says, in his own voice, “Don’t get on the bus.” Cut to black. |

**Pacing fallback.** If the player misses the stairwell, repeat the horn with a directional caption. If they reach the relay empty-handed, highlight the missing part and the nearest reachable cache. Avoid making them listen to the entire transmission again.

## Rules

### What changes from the prototype

The [current game](../src/main.js) requires a beacon, 12 scrap, three cells, four data fragments and a keycard. Its professor explains Eden’s selection program in the lab. Saves last for the session. The [browser regression test](../tests/gameplay.py) uses scripted positioning.

For the next design test, replace the compulsory scavenger checklist with **one loom, one fuse and one cell**. Replace the early explanation of Eden with the disputed signature. Keep the three-station puzzle, the unknown temporal signature and the 2026 destination. Keep the old test for the prototype until the new rules are approved.

### Survival and stealth

Starting values for the first greybox. Tune them after watching players.

| System | Starting rule | Feedback and recovery |
|---|---|---|
| Filter | 100 units. Lose 4 per second only inside marked contamination. Each mandatory crossing should take at most 10 seconds at walking speed. | Breathing and a segmented icon warn at 40 and 15. Clean-air stations restore 10 per second. Reading a document pauses hazards. |
| Upper route | One eight-second drone cycle and two full-height pieces of cover. A visible target takes two continuous seconds to lock. Solid cover breaks line of sight. | Give the cone a moving boundary and caption the lock tone. Crouching behind cover hides Eli. Crouching in the open still exposes him. |
| Checkpoint | Repeat the familiar scan while the player approaches the relay. A lock costs 35 filter units, then grants three seconds of protection. | Flash the seal indicator and point toward cover. Disable the checkpoint drone when the gate opens. |
| Failure | At zero, return to the latest safe checkpoint with a full filter. | Retain earned items and completed repairs. Never respawn in a scan cone. Count retries separately for each route. |

### Inventory, interaction and checkpoints

- Highlight an object only when visible and within roughly 2 m. Show one action at a time. Support interaction from either camera without reaching through walls.
- Taking a kit grants the fuse and cell together. Set a permanent kit-found flag. The other cache now holds an optional filter refill, even after parts have been spent.
- The relay checks the radio, loom, fuse and reserved cell before consuming the loom and fuse together. Keep the cell for the lab. Repeated interaction with the repaired relay cannot consume anything.
- Save 1 follows the radio and loom. Save 2 occurs behind safe cover at the relay approach with the complete kit. Save 3 follows entry to the lab. Store gate state separately so a failure never closes a repaired gate.
- For the first test, keep progress in memory. Show “Progress lasts until you close or reload this tab.” Offer a confirmed restart. Decide on persistent storage before wider playtesting.
- If Eli falls or runs out of air before Save 1, return to the roof with completed interactions intact. A kit collected after Save 1 stays collected on retry.

### Temporal core puzzle

| Station | Clue | Confirmation |
|---|---|---|
| Generator | One low pulse and a single bar | First cable lights toward the observation bay. |
| Observation | Two middle tones and two bars | Window shutters open to show the ring. |
| Core | Three high tones and three bars | The machine draws power and displays its destination. |

Allow unlimited clue replays. A wrong input resets only the sequence. After two failed attempts, offer a slow replay with numbered captions. After success, lock all three stations and allow the closing transmission to be replayed from the ending screen.

## Presentation

### Art and environment

One proposed East African coastal city, seen at three elevations. Choose a precise location and collect local architectural references before naming it. The images in the storyboard are concept targets. The public builds are technical references.

| Space | Visual language | What the player must spot |
|---|---|---|
| Roof and upper walkway | Sun-bleached concrete, amber fabric, patched solar panels, wind pulling at tied cloth | Red mast above a broken viaduct, painted stair stripe |
| Street and pump house | Cold green-grey water, salt stains at a consistent height, half-submerged transit shelters | Orange bus, dry ledges, bubbles and warning stencils |
| Lab | Repaired copper coils, mismatched fasteners, dark teal walls, a warm desk lamp | Two dated papers, conduit shapes, the gap in the ring |

**Eli.** Slim teenage scavenger, short tight curls, faded teal jacket, mustard sleeve band, canvas pack with one thin battery light. The respirator comes down only in clean air. Match gloves, sleeve wear and radio scale in both cameras. Animate his weight shifting before he pulls the loom free.

**Micheal.** Greying beard, repaired lab coat and one scorched cuff. He looks at the papers before answering Eli. Use a pause and a folded receipt to convey unease.

**Art needed before construction.** Review a character turnaround for Eli, his first-person hand poses, Micheal’s expressions, the bus interior, an overhead fork layout, and a grey-value study of the ring. Include a scale figure and a camera position on each environment sheet.

### Controls, HUD and sound

| Action | Desktop target | Touch target |
|---|---|---|
| Move and look | WASD or arrows, mouse look. Up moves forward. | Left stick, right drag |
| Sprint, jump, crouch | Shift, Space, X | Sprint toggle, jump, crouch |
| Inspect or use | E | Context button |
| Change camera | C | Camera toggle |
| Pause | Escape | Pause button |

Keep collision, interaction and detection tied to Eli. Pull the follow camera inward near walls. Preserve facing when switching views. Offer reduced camera motion, adjustable sensitivity and captions. The target HUD arrangement is:

```text
[Current objective on change]                [Filter when at risk]

                       [Aim point]
                 [Use • Tune radio]

[New item briefly]                          [Threat direction]
```

Show a compact inventory on demand with the purpose of each item. Provide separate speech, effects and ambience controls. Use the two-note bus horn, scanner pitch and the ring’s pulse as recurring cues. Make every required clue solvable with the sound muted and with colour cues removed.

### Browser and comparison builds

- [Ashen · The Deluge](https://the-last-tomorrow-ashen.vercel.app/) explores reflective floodwater and low haze. [Blender · The Wasteland](https://the-last-tomorrow-blender.vercel.app/) explores dusty backlight and torn awnings.
- Both play in Three.js with Rapier physics. These builds compare art direction and asset workflows. They do not isolate native renderer performance. See the [Ashen pipeline](ASHEN_PIPELINE.md).
- For a fair asset test, match camera, geometry budget, input path, lighting and resolution. Record authoring time, download bytes, load time, median and slowest 5% frame times. Compare the same 60-second walk on the same device.
- Proposed baseline is 30 fps at 1280 × 720 on a named test device still to be chosen. Reduce reflection resolution, fog samples and post-processing first. Check that hazards and route markers remain legible on the lowest setting.

## Build plan

Review each block before expanding scope. A greybox means playable, untextured geometry used to test distances and decisions.

| Block | Deliverable | Exit test |
|---|---|---|
| 0 · Preproduction | Approve this brief, six shots, route map, visual sheets and interface sketches. | Resolve the first four decisions below. No gameplay changes in this draft. |
| 1 · Roof to radio | One 25 m approach, 2 m clear stairs, bus shell, radio, captions and loom. | Four of five new players find the radio unaided in 90 seconds. Test both cameras across the group. No camera clipping. |
| 2 · Fork and relay | Two routes, one crossover, scan, filter, kit and gate. | Finish upper, lower and both crossover paths. Retry after each pickup and repair. No lost or duplicated parts. |
| 3 · Complete greybox | Documents, professor, node puzzle and ending. | Finish without teleporting. Recover from an incorrect sequence. Explain the discrepancy in the ledger. |
| 4 · Finished sample | Bring the bus stop alone to final art, lighting, animation and sound quality. | Compare against shot 2, check both cameras and record performance on the agreed device. |
| 5 · Chapter production | Finish the remaining zones one at a time. | Capture a continuous run, review matched screenshots, check touch controls and captions, and approve a preview before release. |

### Playtest protocol

Give each new tester only “Find out who called for help.” Record time to radio, first route, switches, detections, retries, puzzle attempts, total time and where help was requested. Ask what they think happened to the funding, what they believe the warning means and which landmark they remember. Treat all timings above as hypotheses. Record results separately from proposed targets.

## Decisions

| Review point | Recommendation | Alternative and impact |
|---|---|---|
| 1 · Location | Fictional East African coastal city | A named city requires accurate landmarks, transit and local history references. |
| 2 · Chapter ending | Eli hears his own warning. Delay the selection revelation. | A stranger reads evacuation names. This brings the conspiracy forward and removes the need for a voice loop. |
| 3 · Level structure | Two routes with an equal kit | Retain the full salvage quota for a longer search. Rebalance availability so missing one cache cannot block the chapter. |
| 4 · Story direction | Eden protects private reserves. Eli restores public access. | Deliberate extermination would need distinct evidence, motives and a different final confrontation. |
| 5 · Production details | Confirm professor spelling, baseline device, save policy and touch scope before the finished sample. | Revisit controls and memory budgets if mobile becomes the primary platform. |

**Next review:** walk through the six shots, trace both routes and settle decisions 1–4. The first playable block after approval ends at the bus.
