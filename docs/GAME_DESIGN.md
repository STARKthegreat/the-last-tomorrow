# THE LAST TOMORROW

**Game design document · v0.2 · 29 December 2026 · Preproduction**

> Fourteen-year-old Eli leaves home to repair a fan. He finds four seconds of his sister’s voice.

**Scope.** Design a playable prologue and Chapter 1, *The Signal*, in detail. Sketch the rest of the story so the first chapter plants clues the ending can pay off. This document proposes future work. The [README](../README.md) describes the playable prototype.

[Brief](#brief) · [Story and ending](#story-and-ending) · [New Earth](#the-world-before-the-signal) · [Prologue](#prologue--one-more-run) · [Chapter 1](#chapter-1) · [Rules](#rules) · [Presentation](#presentation) · [Build plan](#build-plan) · [Decisions](#decisions)

## Brief

| Decision | Direction |
|---|---|
| Established premise | Earth, 2230. Pollution, warming and rising seas have left survivors scavenging for tools and clean air. Scientists give Earth less than a year. Corporate sponsors pull a professor’s time-travel funding. |
| Established format | Single-player browser survival adventure. First person by default, switchable third person. Start with one chapter. |
| Proposed player experience | Feel resourceful in a place where every useful object once belonged to someone. Find out who was promised a future and who was left behind. |
| Proposed audience | Players who enjoy environmental mysteries, exploration, light stealth and mechanical puzzles. No weapons required. |
| Proposed length | 10–12 minutes for the prologue and about 26 for Chapter 1. Allow 36–38 minutes for a first run, plus optional exploration. Validate with new players. |
| Outside Chapter 1 | Playable time travel, combat, open-world traversal, procedural loot, crafting trees and multiple endings. |

**Design status.** Everything below is proposed unless identified as a prototype fact. A decision becomes established after review. Keep the two existing builds available for comparison during preproduction.

### What the player does

**Look → choose a route → recover a useful object → use it → discover a consequence.** The bus is the first example. Its radio gives Eli a reason to search. A missing seat exposes a copper loom. At the gate that same loom restores the circuit and reveals who shut down the lab.

Three tests for every encounter:

1. **Can the player read the danger?** Let the first drone sweep cross empty ground before it can reach Eli.
2. **Can they change their mind?** Show the second route from the first, then let them cross between routes.
3. **Does the object tell a story?** A corporate seal on an emergency kit reappears on the professor’s paperwork. Remove a pickup if it adds only another stop.

## The world before the signal

**Opening promise.** Let the player have a good minute in Eli’s life before asking them to save it. He is fourteen. He likes going fast, hates being watched while he reads and can identify a bad wheel bearing by ear. He still tries to beat his sister’s time down the old ferry ramp.

### How the city became a roof

The proposed setting is a fictional East African port on the Indian Ocean. Locals still give directions by landmarks below the water. “Across from the cinema” means the narrow bridge between its sign and the third floor of the flats. Kids born up here call the original pavement the seabed.

| Era | What changed | What survives in play |
|---|---|---|
| 2026 | Transit workshops join a shared municipal emergency power network. | A blue line connects bus depots, pumps and clean-air rooms. It will matter again when the streets are dry. |
| 2091 | After repeated evacuations, Eden takes over shelter admissions. Emergency routes acquire a second, restricted timetable. | Two destinations appear under the same route number. The newer one is pasted over the first. |
| 2160–2210 | Rising seas, failed coastal defences and repeated storms drive homes upstairs. Industrial fires and dust make unfiltered days rare. | A school basketball hoop sits just above the tide. Plank bridges run through former bedroom windows. Families grow onions in rain gutters. |
| 2228 | A surge breaches the pump district. The seawall holds in the private harbour. | One side of the channel still has streetlights. On Eli’s side the pump crews mark the dead by hand. |
| 2230 | Scientists warn that the remaining systems keeping Earth habitable may fail within a year. Eden stops dispatching filters to unregistered roofs. | On the morning bulletin the forecast is followed immediately by a neighbour asking for a spare washer. Both things matter today. |

**Ordinary life.** A tailor repairs mask straps on a pedal machine. Children send homework across the gap in a biscuit tin on a pulley. A man rows between balconies calling out football scores. People still argue about whose turn it is to clean the rain tank. Let one exchange finish without turning it into a quest.

### Who is waiting for Eli?

- **Dad — Juma, a ferry mechanic.** He taught Eli to listen for a missing beat in a motor. He died in the 2228 surge when the lower pump room flooded. His crew recovered his body. His name is on the brass rail outside the old ferry office. Eli keeps his bent 10 mm spanner because it reaches behind the fan housing better than a straight one.
- **Mum — Asha, a transit electrician.** She drew routes in blue grease pencil and put a small fish beside safe places to breathe. Six weeks ago Eden offered the family two seats on the last evacuation bus. Asha stepped aboard to hand the driver both children’s passes. She meant to get back off. On the platform Nia argued for a third seat. The doors closed early. Eli saw his mother pounding the window as the bus pulled away.
- **Nia, 19, Eli’s older sister.** She refused to leave him at the stop. She took him home, marked the depot on Mum’s old map and went out the next morning to trace the bus. She promised to call at dusk. Her last transmission was two taps and the sound of the ferry bell. Eli has spent 41 evenings listening for a third sound.
- **Mama Rehema, the tailor across the gap.** She offered a bed. Eli sleeps in his family’s rooftop repair room because the fixed aerial there still receives Nia’s channel. They share breakfast, trade repairs and check in by pulley every evening. Rehema knows his route today. If he fails to call, she will alert the ferry crew. He lives alone within a community that notices his absence.

**Writer’s truth — keep out of the opening.** Asha was taken to Eden’s screening depot and put to work maintaining shelter power. Nia found her there. They are alive, cut off from civilian radio, and using service logs to record where rejected families went. Their work began before Eli found the professor. Let the player first suspect this from a fresh fish mark, then prove it with a dated recording. Never turn Juma’s death into a second missing-person mystery.

### The gift

On his fourteenth birthday, three months before the opening, Nia gave Eli a skateboard she built from a ferry bench and four mismatched wheels. One wheel is yellow. She painted a crooked white finish line at the bottom of the ramp, then rode the course in 38 seconds. He insists she started early.

> **Nia, on an old birthday recording**  
> “Fourteen today. Old enough to stop blaming the board.”  
> **Eli**  
> “You put a shopping trolley wheel on it.”  
> **Nia**  
> “And I still beat you.”

Play this while the player spins the yellow wheel at the bench. Let the joke breathe. Save the news of her disappearance for the bottom of the ramp.

## Prologue — One More Run

**10–12 minutes before the Chapter 1 title.** The initial objective is *Get the roof fan through tonight*. No global rescue briefing. No professor portrait. Keep the time machine out of sight.

### 1 · The room above the sea · 0–3 minutes

Open on a ceiling fan turning with one irregular click. The player can look around immediately. Hold the bent spanner against the housing to find the fault. The brush is worn through. A picture inside the cover shows the same part in a bus ventilation motor. The battery will last until dusk, so there is no real-time countdown.

Eli opens the tin for breakfast. Three spoons rattle. He picks one up. Across the gap Rehema sends over a flatbread wrapped in yesterday’s filter bulletin.

> **Rehema** · “Got room at ours tonight.”  
> **Eli** · “Your aerial only gets the harbour.”  
> **Rehema** · “I know. I ask you every morning anyway.”

Pick up the skateboard and hear the birthday recording. An accessible family page in the notebook shows names, faces and ages. Keep the main facts on the required route even if the player skips every optional inspection.

### 2 · The old ferry run · 3–6 minutes

Lift the shutter. First uninterrupted view of the drowned city. Let the player see the two sides of the harbour, then follow the white stripe down a sunlit ramp. One push carries Eli through the first bend. Give him a small, involuntary laugh. A hand-painted sign says **NIA 0:38**. Walking is equally valid. The timer is optional and never gates progress.

At the finish Eli automatically turns toward an empty crate where Nia used to sit. Hold the look for one beat and release the camera. If he rode and beat her time he starts, “You owe me—” and stops. Otherwise he sets the crate upright. Either way the ferry bell rings twice. The same two notes are on Nia’s last message.

### 3 · The passenger window · 6–9 minutes

Pass Juma’s memorial rail. Match the name on the spanner to the inscription. A second horn sounds from the empty transit depot. Eli shelters in the old ticket booth when an ash gust rolls in. There is time to watch the school hoop disappear under a passing wake.

At the booth, pull down a damaged sunblind. Four brief sounds return from the evacuation six weeks ago. The ticket punch clicks twice. Nia says, “There are three of us.” The door hisses. Asha hits the glass. Show the remembered window reflected over today’s empty stop. Keep the scene captioned and skippable.

> **Eli, recording today’s check-in** · “Day forty-two. Dad’s spanner finally fits something. I’m trying the depot, Nia. Same time tonight.”

### 4 · The fish on the map · 9–12 minutes

The player opens the family’s tool locker with the spanner. Inside is Asha’s folded maintenance map. Nia has circled **Depot 7** and written **Mum’s bus came back empty. Check the dispatch log.** One corner is missing. Through the booth window, the player can align the printed mast with the real red mast and find the orange bus. Offer automatic alignment and a text route.

A child across the channel calls for Eli to do the ramp again. He holds up one finger. The player chooses when to walk through the depot door. Save the map and board, fade the street sound under two radio clicks, then show **THE LAST TOMORROW · Chapter 1 · The Signal**.

### Mandatory information and optional depth

Before the title, players should know Eli’s age, what happened to his father, why his mother and sister are missing, why he sleeps here and what part he needs. The notebook records the facts after each required beat. Optional objects add texture, such as the ferry race dispute and Rehema’s badly patched football. Never hide a route clue behind an optional collectible.

## Story and ending

### Cast and motives

| Character | What they want | How the player learns it |
|---|---|---|
| Eli, 14 | Repair the roof fan, get proof that his family survived and decide who can help him. | He records a message every evening. His idea of home slowly expands beyond the room with the aerial. |
| Professor Micheal | Use his last working ring to expose the decision that condemned the city. He fears Eli will walk away if he admits his role. | He handles a cancellation order calmly, then folds a second receipt to hide his signature. |
| Project Eden’s sponsors | Keep control of a shrinking network of powered shelters. Their public argument is that opening every intake would overwhelm it. | Follow identical inventory numbers from public emergency stores to private reserves. A maintenance log gives the player evidence to challenge the capacity claim. |

**Writing note.** Use “Micheal” from the original pitch for this draft. The current build says “Michael”. Confirm the spelling before recording dialogue.

### Proposed campaign arc — spoilers

| Chapter | Place and player action | Reveal or consequence |
|---|---|---|
| 1 · The Signal | In 2230, recover a power cell, open a sealed checkpoint and start the ring. | Eli hears Nia with Asha. Micheal’s signature appears twice. The console locks onto 2026 and Eli hears his own warning. |
| 2 · Before the Water | Return the brush and recording to Rehema. Decide to follow the archive key back to its source. In 2026, find the workshop while the city still works. | Eli finds the public emergency override. A recovered audit reveals Micheal knowingly approved private transfers. Eli confronts him over the radio. Eli leaves the override instructions where future engineers can find them. |
| 3 · The List | Follow the ring’s next recorded test to 2091. Compare shelter allocations with pump capacity and divert one bus to an excluded district. | Eden began selecting survivors in 2091. Micheal releases his own audit trail to the shelters, knowing it implicates him. The sponsors diverted backup power to private reserves. The bus Eli warned himself about takes passengers to a screening centre. |
| 4 · The Last Tomorrow | Return to the changed city in 2230. Use the preserved override to reconnect the districts. Send the warning to the bus radio before routing the ring’s remaining power to the pumps. | Rooftop scrubbers restart across the district. Asha and Nia use their service logs to call the excluded shelters. Nia asks Eli whether he finally beat 38 seconds. The city has time to rebuild, and the ring goes dark. |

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

```text
Home → ferry ramp → ticket booth → map [save 0] → CHAPTER TITLE
Depot 7 → orange bus [save 1] → first shot → junction
                               ├── upper catwalk ──┬── locker ──┐
                               │                 ladder         ├→ relay [save 2]
                               └── pump house ─────┴── cabinet ─┘       ↓
                                                                    checkpoint
                                                                         ↓
Ring ← observation bay ← generator ← professor and ledger ← lab [save 3]
```

Both routes converge at the mast. Put the ladder before both caches, with safe cover at each landing. The storyboard’s rooftop establishing shot now belongs to the prologue. Frame two opens the chapter proper.

### The route to Micheal

| Chapter time | What happens | What the player can do |
|---|---|---|
| 0–4 min · The empty bus | Eli retrieves a brush for home and copper for the relay. Removing the fan grille exposes a dispatch strip with the missing service route. The radio crackles on the same channel he checks every night. | Lay the strip across the map. The line from Depot 7 goes through the red mast to **P-3 · Pump Research**, beneath the checkpoint. Tune the radio or salvage first. Unclip the handset to carry it. |
| 4–7 min · First shot | Eli follows a painted fish into the yard. His wheel catches a loose grate. A drone turns, targets him and fires. | Get behind the bus, throw a stone at a distant metal sign and slip through while the drone investigates. Walking players trigger the grate with a boot. |
| 7–13 min · Two ways across | The map shows a high service walk and a lower pump channel. One has a moving beam and the other a tide stain. | Choose a route, switch by ladder if needed, collect one kit. Mark the chosen path in pencil. |
| 13–17 min · The silent checkpoint | A second drone guards the relay. It carries the same triangle as the evacuation tickets. | Distract it or time a crossing. Use the loom and fuse to open the gate. The terminal says “Research grant suspended.” |
| 17–22 min · The second signature | The lift descends to P-3. Someone has drawn a fresh fish on the inside of the airlock. | Keep the door open, question Micheal, check a dispatch record and decide when to lend him the cell. |
| 22–26 min · The first spark | A pulse passes through three conduits. The radio comes alive again. | Match the generator, observation and core signals. See 2026 and hear Eli’s own voice. Call home before the cut. |

### The first voice

> **Micheal** · “P-3 to the pump crew. If you can hear this, I’m on backup power. Anyone still out there?”  
> **Eli** · “Did a girl come through there? Yellow jacket. Her name’s Nia.”  
> **Micheal** · “Who gave you this frequency?”  
> **Eli** · “My mother.”  
> *A long pause. Paper sliding across a desk.*  
> **Micheal** · “Then you know where the blue line ends.”

The radio cuts out. Eli wants the passenger records. The player already has the brush and could go home. Give them time to mark P-3 and send Rehema a short route update. The next objective reads **Find out where Mum’s bus went**. The time machine is still a secret.

**Map behaviour.** The paper map is always recoverable from the notebook. The dispatch strip completes the route even if picked up before tuning. Tap each landmark for an accessible text direction and a sketch. Mirror the fish symbols in the world. If a player gets lost, offer a bearing to the last known landmark. The paper never predicts enemy positions.

### The first shot and the stone

1. **Warning.** A yellow sweep crosses an empty patch of road. A tightening tone, a reticle and the caption *Drone targeting you* give two seconds to react. Show a concrete barrier within a step of the starting position.
2. **Impact.** The first round tracks Eli’s last position and punches through the bus mirror beside him. If he already ducked, let him see the hole from cover. This authored shot cannot injure him. Keep camera control and provide a reduced-flash version. The next shot uses normal suit damage.
3. **Discovery.** A chip of mirror strikes a hanging sign. The drone pivots toward the clang. Loose stones sit on the safe side of the barrier. Let players notice the connection before offering the prompt.
4. **Experiment.** Throw at the sign, a puddle or concrete. On a clear hit the lens turns, the beam swings and the drone visits the impact. If a player slips through without throwing, count that as success. A miss leaves more stones within reach.
5. **Payoff.** At the next encounter, the sign is on the wrong side of the path. Players can lure the drone to a drainpipe, use cover or wait for the sweep. Never require one exact throw.

### First meeting — leave the door open

Start from Eli’s eye height. No cut to a welcoming close-up. Micheal locks the airlock by reflex, sees Eli back away and releases the inner latch. The outer pressure door remains sealed. Eli keeps the board between them. The cell stays in the player’s inventory.

> **Eli** · “Leave it open.”  
> **Micheal** · “The air in the hall—”  
> **Eli** · “I’ve got a mask.”  
> *Micheal steps away from the switch.*  
> **Micheal** · “All right.”  
> **Eli** · “You knew my mum.”  
> **Micheal** · “She taught me to read her maps. I told her that bus went to a shelter.”  
> **Eli** · “Did it?”  
> **Micheal** · “I never checked.”

Let the player ask **Where is she?**, **Who signed this?** or **Why do you need my cell?** in any order. The records terminal is available immediately. No dialogue choice obliges Eli to hand over the cell.

- **Evidence before promises.** Micheal gives Eli a working terminal and turns away while Eli listens. A dispatch recording from yesterday contains Nia’s voice saying, “Mum, pass me the blue pencil.” Eli replays those four seconds. For the first time he knows they were together yesterday. The file has no current location.
- **A reason to doubt him.** The cancellation order and a later private power receipt both carry Micheal’s signature. “I signed the first one.” Asked about the buses, he admits designing the authorisation system. He does not yet admit how many transfers he approved.
- **A test of character.** The lab has one charged emergency pack. Eli asks him to power the rooftop radio repeater instead of keeping it for the ring. Micheal connects it. Rehema answers and confirms the channel works. The salvaged cell is still needed for the ring.
- **Terms of cooperation.** Micheal explains that a low-power test can trace the archive’s original entry. Eli insists on keeping a copy and on nobody stepping through. He can inspect the machine, question Micheal or leave the room and return. Only **Lend cell for one test** starts the puzzle. No ticking clock forces the choice.

> **Micheal** · “You can trust me.”  
> **Eli** · “Show me how to switch it off.”

Micheal puts Eli’s hand on the cutoff lever. Let the player test it before charging the ring. This is their first agreement. Trust remains unsettled.

### Last sound

The console displays the first anchor, 2026. A second signal cuts across it, undated. The removable bus radio on the bench speaks in Eli’s own voice. **“Don’t get on the bus.”** Eli pulls the cutoff. Silence. On the newly restored rooftop channel he taps twice. Rehema answers twice.

> **Eli** · “Could you leave that bed made up tonight?”

Cut there. The discovery has changed where he is willing to sleep. He still has his board, his mother’s map and the brush for the fan.


## Rules

### What changes from the prototype

The [current game](../src/main.js) requires a beacon, 12 scrap, three cells, four data fragments and a keycard. Its professor explains Eden’s selection program in the lab. Saves last for the session. The [browser regression test](../tests/gameplay.py) uses scripted positioning.

For the next design test, replace the compulsory scavenger checklist with **one loom, one fuse and one cell**. Replace the early explanation of Eden with the disputed signature. Keep the three-station puzzle, the unknown temporal signature and the 2026 destination. Keep the old test for the prototype until the new rules are approved.

### Skateboard and stones

| Action | Proposed behaviour | Limit or fallback |
|---|---|---|
| Ride | Mount on dry, broad ground. Push to gain speed, coast downhill and brake before curves. The yellow wheel clicks once per turn. | Walking reaches every required area. At stairs, deep water or the lab threshold, give a dismount cue and attach the board to Eli’s pack. Never lose the gift on failure. |
| Choose silence | Carry the board past patrols. Riding on metal makes a drone investigate within 12 m. | Show a sound-radius icon before committing to noisy surfaces. A sound alone cannot trigger a shot. |
| Aim and throw | Carry three stones. Hold aim for a short arc with a landing marker, release to throw up to 12 m. Allow tap-to-aim and cancel. | Refill from rubble at cover. A stone hitting a drone cannot destroy it. A missed or cancelled throw cannot lock progression. |
| Investigate | Metal draws an idle drone within 15 m for five seconds, concrete within 8 m for three, water within 5 m for two. | A drone that sees Eli prioritises him. Break line of sight before throwing. Use a distinct sound and caption when it returns to patrol. |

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
- Save 0 follows the map at the booth. Save 1 follows the radio, map strip, brush and loom at the bus. Save 2 occurs behind safe cover at the relay approach with the complete kit. Save 3 follows entry to the lab. Retain the recording, repeater and loan state after use. The first harmless shot plays once per session.
- For the first test, keep progress in memory. Show “Progress lasts until you close or reload this tab.” Offer a confirmed restart. Decide on persistent storage before wider playtesting.
- Before Save 0, return to the last safe landing. After Save 0, use the latest checkpoint. Preserve all story items, gate state, board and collected kit. Recharge the filter on recovery.

### Temporal core puzzle

| Station | Clue | Confirmation |
|---|---|---|
| Generator | One low pulse and a single bar | First cable lights toward the observation bay. |
| Observation | Two middle tones and two bars | Window shutters open to show the ring. |
| Core | Three high tones and three bars | The machine draws power and displays its destination. |

Allow unlimited clue replays. A wrong input resets only the sequence. After two failed attempts, offer a slow replay with numbered captions. A voluntary cutoff before success safely resets the pulses and preserves the cell. After success, lock all three stations and allow the closing transmission to be replayed from the ending screen.

## Presentation

### Art and environment

One proposed East African coastal city, seen at three elevations. Choose a precise location and collect local architectural references before naming it. The images in the storyboard are concept targets. The public builds are technical references.

| Space | Visual language | What the player must spot |
|---|---|---|
| Roof and upper walkway | Sun-bleached concrete, amber fabric, patched solar panels, wind pulling at tied cloth | Red mast above a broken viaduct, painted stair stripe |
| Street and pump house | Cold green-grey water, salt stains at a consistent height, half-submerged transit shelters | Orange bus, dry ledges, bubbles and warning stencils |
| Lab | Repaired copper coils, mismatched fasteners, dark teal walls, a warm desk lamp | Two dated papers, conduit shapes, the gap in the ring |

**Eli.** Slim fourteen-year-old scavenger, short tight curls, faded teal jacket, mustard sleeve band, canvas pack with one thin battery light. The respirator comes down only in clean air. Match gloves, sleeve wear and radio scale in both cameras. Animate his weight shifting before he pulls the loom free.

**Micheal.** Greying beard, repaired lab coat and one scorched cuff. He looks at the papers before answering Eli. Use a pause and a folded receipt to convey unease.

**Art needed before construction.** Review a character turnaround for Eli, his first-person hand poses, Micheal’s expressions, the roof repair room, the family map, Nia’s board, the bus interior, an overhead fork layout, and a grey-value study of the ring. Include a scale figure and a camera position on each environment sheet.

### Controls, HUD and sound

| Action | Desktop target | Touch target |
|---|---|---|
| Move and look | WASD or arrows, mouse look. Up moves forward. | Left stick, right drag |
| Sprint, jump, crouch | Shift, Space, X | Sprint toggle, jump, crouch |
| Inspect or use | E | Context button |
| Change camera | C | Camera toggle |
| Board and brake | B to mount or carry, S to brake while riding | Board toggle and brake |
| Stone | Hold right mouse to aim, release to throw, X to cancel while aiming | Aim, throw and cancel buttons |
| Map and family notebook | M | Folded map icon |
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
| 0 · Preproduction | Approve this brief, four prologue sequences, six chapter beats, route map, visual sheets and interface sketches. | Resolve the first four decisions below. No gameplay changes in this draft. |
| 1 · Home to finish line | Fan, pulley dialogue, gift recording, ramp, optional timing and empty crate. | Four of five new players can name Eli’s age, the gift giver and the repair goal. Test walking and skating in both cameras. |
| 1B · Map to radio | Memorial, memory, map, bus and dispatch strip. | Players explain why Eli lives alone and find P-3 on the map without an objective arrow. |
| 2 · Fork and relay | First shot, stone lure, two routes, crossover, scan, filter, kit and gate. | Finish upper, lower and both crossover paths. Retry after each pickup and repair. No lost or duplicated parts. |
| 3 · Complete greybox | Recording, professor, repeater, cutoff, node puzzle and ending. | Finish without teleporting. Recover from an incorrect sequence. Explain the discrepancy in the ledger. |
| 4 · Finished sample | Bring the bus stop alone to final art, lighting, animation and sound quality. | Compare against shot 2, check both cameras and record performance on the agreed device. |
| 5 · Chapter production | Finish the remaining zones one at a time. | Capture a continuous run, review matched screenshots, check touch controls and captions, and approve a preview before release. |

### Playtest protocol

Begin with no instructions beyond the fan objective. After the title ask whose voice they hope to hear. After the first shot ask how they would move the drone. At the cutoff ask what Eli has agreed to and whether they believe Micheal. Record time to radio, first route, switches, detections, retries, puzzle attempts, total time and where help was requested. Ask what they think happened to the funding, what they believe the warning means and which landmark they remember. Treat all timings above as hypotheses. Record results separately from proposed targets.

## Decisions

| Review point | Recommendation | Alternative and impact |
|---|---|---|
| 1 · Location | Fictional East African coastal city | A named city requires accurate landmarks, transit and local history references. |
| 2 · Chapter ending | Eli hears his own warning. Delay the selection revelation. | A stranger reads evacuation names. This brings the conspiracy forward and removes the need for a voice loop. |
| 3 · Level structure | Two routes with an equal kit | Retain the full salvage quota for a longer search. Rebalance availability so missing one cache cannot block the chapter. |
| 4 · Story direction | Eden protects private reserves. Eli restores public access. | Deliberate extermination would need distinct evidence, motives and a different final confrontation. |
| 5 · Production details | Confirm professor spelling, baseline device, save policy and touch scope before the finished sample. | Revisit controls and memory budgets if mobile becomes the primary platform. |

**Next review.** Decide whether the family recording should confirm both survivors this early, whether the evacuation separation feels credible and whether Micheal has earned a single test. Stage the room, the ramp and the empty crate first. Keep the existing builds unchanged until approval.
