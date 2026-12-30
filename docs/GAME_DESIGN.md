# THE LAST TOMORROW

**Game Design Document · V1.0 · 29 December 2026**  
Preproduction baseline for the browser greybox. Contains campaign spoilers.

> Fourteen-year-old Eli leaves home to repair a fan. He finds four seconds of his sister’s voice.

[Preproduction checklist](PREPRODUCTION.md) · [Gameplay Mechanics Bible](GAMEPLAY_MECHANICS.md) · [Prologue Level Design](PROLOGUE_LEVEL_DESIGN.md) · [Storyboard](PROLOGUE.md) · [World Bible](WORLD_BIBLE.md) · [Cast](CHARACTERS.md)

Use this document for player experience, story and scope. The Mechanics Bible owns inputs, state changes and tuning. The level document owns distances, encounter staging and acceptance tests. The storyboard supplies shot references. The [README](../README.md) describes the earlier build. V1.0 sets the design for the next build. It makes no claim that these features have shipped or passed playtesting.

[Brief](#brief) · [World](#the-world-before-the-signal) · [Prologue](#prologue) · [Campaign](#story-and-ending) · [Chapter 1](#chapter-1) · [Rules](#rules) · [Presentation](#presentation) · [Build plan](#build-plan)

## Brief

| Decision | Direction |
|---|---|
| Established premise | Earth, 2230. Pollution, warming and rising seas have left survivors scavenging for tools and clean air. Scientists give Earth less than a year. Corporate sponsors pull a professor’s time-travel funding. |
| Established format | Single-player browser survival adventure. First person by default, switchable third person. Start with one chapter. |
| Player experience | Feel resourceful in a place where every useful object once belonged to someone. Find out who was promised a future and who was left behind. |
| Audience | Players who enjoy environmental mysteries, exploration, light stealth and mechanical puzzles. No weapons required. |
| Length | 12–15 minutes for the prologue and about 26 for Chapter 1. Allow 38–41 minutes for a first run, plus optional exploration. Validate with new players. |
| Outside Chapter 1 | Playable time travel, combat, open-world traversal, procedural loot, crafting trees and multiple endings. |

### Design pillars

| Pillar | What the player experiences | What to cut if it gets in the way |
|---|---|---|
| A home worth returning to | Eli hears the faulty fan, shares breakfast and gets to enjoy the ramp before danger arrives. | Opening exposition, a survival timer at breakfast or a reward for grieving. |
| Resourcefulness under pressure | A spanner opens a fan housing and a locker. A stone turns a patrol. A dry ledge gives time to reconsider. | Scrap quotas, weapons and mandatory precision throws. |
| Family knowledge travels | The player uses Asha’s marks, Juma’s listening trick and Nia’s radio protocol to solve problems. | A compulsory lore screen that repeats what the player just did. |
| Trust through evidence | Eli controls the cell and can try the cutoff himself. The professor earns one experiment. | Forced handovers, a trust meter or an early explanation of Eden’s motives. |

### What the player does

**Look → choose a route → recover a useful object → use it → discover a consequence.** The bus is a complete example. Its radio gives Eli a reason to search. A missing seat exposes a copper loom. At the gate that same loom restores the circuit and reveals that research funding was suspended.

### Encounter tests

1. **Can the player read the danger?** Let the first drone sweep cross empty ground before it can reach Eli.
2. **Can they change their mind?** Show the second route from the first, then let them cross between routes.
3. **Does the object tell a story?** A corporate seal on an emergency kit reappears on the professor’s paperwork. Remove a pickup if it adds only another stop.

**Progression.** The player gains access, knowledge and responsibility. The first loop turns a noise into a repair goal. The next turns a family map into a route. The last turns evidence into a choice to cooperate. Each chapter has one authored outcome. Route, pace, questions and optional memories belong to the player. There is no XP grind, cash shop or random loot economy.

## The world before the signal

**Opening promise.** Let the player have a good minute in Eli’s life before asking them to save it. He is fourteen. He likes going fast, hates being watched while he reads and can identify a bad wheel bearing by ear. He still tries to beat his sister’s time down the old ferry ramp.

### How the city became a roof

The setting is Kisiwa Bay, a fictional East African port on the Indian Ocean. Locals still give directions by landmarks below the water. “Across from the cinema” means the narrow bridge between its sign and the third floor of the flats. Kids born up here call the original pavement the seabed.

| Era | What changed | What survives in play |
|---|---|---|
| 2026 | Transit workshops join a shared municipal emergency power network. | A blue line connects bus depots, pumps and clean-air rooms. It will matter again when the streets are dry. |
| 2091 | After repeated evacuations, Eden takes over shelter admissions. Emergency routes acquire a second, restricted timetable. | Two destinations appear under the same route number. The newer one is pasted over the first. |
| 2160–2210 | Rising seas, failed coastal defences and repeated storms drive homes upstairs. Industrial fires and dust make unfiltered days rare. | A school basketball hoop sits just above the tide. Plank bridges run through former bedroom windows. Families grow onions in rain gutters. |
| 2228 | A surge breaches the pump district. The seawall holds in the private harbour. | One side of the channel still has streetlights. On Eli’s side the pump crews mark the dead by hand. |
| 2230 | Scientists warn that the remaining systems keeping Earth habitable may fail within a year. Eden stops dispatching filters to unregistered roofs. | On the morning bulletin the forecast is followed immediately by a neighbour asking for a spare washer. Both things matter today. |

**Ordinary life.** A tailor repairs mask straps on a pedal machine. Children send homework across the gap in a biscuit tin on a pulley. A man rows between balconies calling out football scores. People still argue about whose turn it is to clean the rain tank. Let one exchange finish without turning it into a quest.

### Who is waiting for Eli?

- **Dad — Juma, a ferry mechanic.** He taught Eli to listen for a missing beat in a motor. He died keeping the ferry evacuation route open during the 2228 surge, when Eli was twelve. His crew brought him home. His name is on the brass rail outside the ferry office. Eli keeps his bent 10 mm spanner because it reaches behind the fan housing better than a straight one.
- **Mum — Asha, a transit electrician.** She drew routes in blue grease pencil and put a small fish beside safe places to breathe. Six weeks ago Eden offered the family two seats on the last evacuation bus. Asha stepped aboard to hand the driver both children’s passes. She meant to get back off. On the platform Nia argued for a third seat. The doors closed early. Eli saw his mother pounding the window as the bus pulled away.
- **Nia, 19, Eli’s older sister.** She stayed with Eli when the evacuation bus took Asha. The next morning she left him her best radio, arranged for Rehema to look after him and went to trace the bus. She expected to be back for breakfast. Her last transmission ended with two taps and a ferry bell. Eli has kept their dusk appointment for 41 evenings.
- **Mama Rehema, the tailor across the gap.** She offered a bed. Eli sleeps in his family’s rooftop repair room because the fixed aerial there can pick up weak signals from the far harbour. They share breakfast, trade repairs and check in by pulley every evening. Rehema knows his route today. If he fails to call, she will alert the ferry crew. He lives alone within a community that notices his absence.

**Writer’s truth — keep out of the opening.** Asha was taken to Eden’s screening depot and put to work maintaining shelter power. Nia followed a returning service crew through the depot’s staff entrance. Eden sealed the site while she was inside. Guards took her work radio at intake. She found Asha on the generator shift. They are alive, cut off from civilian radio, and using service logs to record where rejected families went. Their work began before Eli found the professor. Let the player first suspect this from a fresh fish mark, then prove it with a dated recording. Never turn Juma’s death into a second missing-person mystery.

### The morning Nia left

**Why she went alone.** Nia repairs fare readers on the early shift. Her staff pass admits one worker through the depot turnstile. A child without a boarding record would be taken to screening, the very place she fears Mum has gone. She expects a quick look at the return ledger. Eli has a job too. Only the roof aerial reaches both the depot and the ferry crews who can come for her.

**How the player sees it.** At the empty crate, thumb the worn transmit button. Match cut to the same radio in Nia’s hands six weeks earlier. Eli is already wearing his pack. She has to ask him to take it off.

> **Eli** · “I can fit through behind you.”  
> **Nia** · “And if they stop us both, who tells Rehema which gate?”  
> **Eli** · “You said we weren’t splitting up.”  
> *Nia sets down the bag. She has no quick answer.*  
> **Nia** · “I know. I thought Mum was getting off that bus, too.”  
> *She puts her good radio in his hand and takes the cracked one.*  
> **Nia** · “You’re the station. I’m the idiot out in the rain. What do you do if I miss the call?”  
> **Eli** · “Tell Rehema. Give her the gate number.”  
> **Nia** · “And?”  
> **Eli** · “Don’t come looking.”  
> **Nia** · “Save me the burnt bit of the bread.”

Have the player tap twice to test the set. Nia taps back from just outside the door. Two taps mean **I hear you**. Return to the empty crate. This time Eli taps twice and waits. The wind fills the gap.

**He did what she asked.** That morning Nia radioed from Gate 7. She had seen Mum’s bus return empty. Her last two taps came through over the bell. When she missed the next call, Eli relayed the gate number. Rehema’s crew found a sealed checkpoint and a submerged lower road. Their search marks still cover the ticket booth. Today is the first low tide since the surge at the depot that exposes the booth door. A fresh delivery of spare filters has also made the walk possible. This is why Eli can follow her trail now.

**Radio continuity.** Nia set up both handhelds with Asha’s old maintenance channel. At home Eli plugs his into the roof aerial. Away from it he can reach local transmitters. The bus has a powered antenna socket, the lab has a rooftop repeater, and neither reaches into the screened depot. Store the last message on the handset. Caption the taps, the clipped words and the bell distinctly. Replaying a recording never sounds like a new reply.

### The night Juma stayed at the wheel

In 2228, the flood cut power to the evacuation lift between the lower ferry hall and the high bridge. The crew on the bridge could haul the cage up by cable if someone below held the manual brake release. Juma and another mechanic took turns until the water reached the platform. They had loaded the last group when they heard banging beneath the stairs.

Juma sent the mechanic up with the passengers. He signalled for the empty cage to come down once more. Three children and their teacher climbed out of the stairwell into it. The brake clamped shut whenever he let go, so he stayed at the wheel while the crew above hauled the cage up. The upper catch locked. The lower hall flooded before he could reach the ladder.

**What twelve-year-old Eli remembers.** He stood on the high bridge counting the yellow bars of the lift. He saw the teacher, then the children. He kept looking behind them for his dad. For two years he has hated hearing people call Juma a hero because they always end the story before the empty lift came back up.

**What to reveal when.** At the memorial, a surviving child has left a little wire lift with four figures. Eli straightens its crooked rail. The prologue shows fragments of the rescue. The later lab record explains why the lift lost power, when the player can do something with the memory. Keep Juma’s death off screen.

### The gift

On his fourteenth birthday, three months before the opening, Nia gave Eli a skateboard she built from a ferry bench and four mismatched wheels. One wheel is yellow. She painted a crooked white finish line at the bottom of the ramp, then rode the course in 38 seconds. He insists she started early.

> **Nia, on an old birthday recording**  
> “Fourteen today. Old enough to stop blaming the board.”  
> **Eli**  
> “You put a shopping trolley wheel on it.”  
> **Nia**  
> “And I still beat you.”

Start the recording when Eli takes the board beside the shutter. Let the yellow wheel carry the joke into the birthday memory after the suit check. Let the joke breathe. Save the news of her disappearance for the bottom of the ramp.

## Prologue

**One More Run** · [P01–P08 greybox plan](PROLOGUE_LEVEL_DESIGN.md)

**12–15 minutes before the Chapter 1 title.** The initial objective is *Fix the air filter before nightfall*. No global rescue briefing. No professor portrait. Keep the time machine out of sight.

### 1 · The room above the sea · 0–4 minutes

Open on the home air filter’s tabletop fan ticking twice and missing the third beat. The player can look around immediately. Hold the bent spanner against the housing to find the fault. The brush is worn through. A picture inside the cover shows the same part in a bus ventilation motor. Rehema identifies the bus at Depot 7. Keep the repair objective visible through every optional activity. The battery lasts until 18:00 in game time. Rehema supplies emergency power if Eli runs late. No forced restart.

Eli opens the tin for breakfast. Three spoons rattle. He picks one up. Across the gap Rehema sends over a flatbread wrapped in yesterday’s filter bulletin.

> **Rehema** · “Got room at ours tonight.”  
> **Eli** · “Your aerial only gets the harbour.”  
> **Rehema** · “I know. I ask you every morning anyway.”

Pick up the skateboard and hear the birthday recording. An accessible family page in the notebook shows names, faces and ages. Keep the main facts on the required route even if the player skips every optional inspection.

#### Suit check · Before the shutter opens

Let the player put on the filtration suit. The left cuff fastens. The right catches on a frayed seam. As Eli reaches for the collar, cut on the sound of the buckle. The camera is lower now. His sleeves cover his fingers. Asha kneels in front of eight-year-old Eli in the same doorway.

> **Asha** · “Chin up.”  
> **Young Eli** · “I did it already.”  
> **Asha** · “Then I’ll be very quick.”  
> *She runs a finger under the collar and pulls out a trapped bit of shirt.*  
> **Young Eli** · “You do this every time.”  
> **Asha** · “You grow every time.”  
> *She straightens his hood, even though it was already straight.*  
> **Asha** · “Wrists?”  
> **Young Eli** · “Tight.”  
> **Asha** · “Neck?”  
> **Young Eli** · “Clear.”  
> **Asha** · “And what have I forgotten?”  
> *He presses his forehead to hers. She laughs against the mask.*

Cut back on the buckle click. The adult-sized glove is Eli’s own hand at his collar. The player frees the same fold of shirt. He leans forward a fraction out of habit. There is nobody there.

> **Eli, quietly** · “Wrists tight. Neck clear.”

Let him straighten it. Open the shutter only when the player is ready. Keep the room tone across the cut. No music cue, objective or reward during the pause. On later outings the check is a single action. The memory plays once and can be skipped or revisited.

**Payoff.** Before the first crossing, Micheal asks permission to check the suit. Eli lets him do the cuffs. When Micheal reaches for the hood, Eli smiles and says, “I’ve got that one.” In the final chapter Asha asks “Wrists?” over the radio. Give the player the reply.


### 2 · The old ferry run · 4–8 minutes

Lift the shutter. First uninterrupted view of the drowned city. Let the player see the two sides of the harbour, then follow the white stripe down a sunlit ramp. One push carries Eli through the first bend. Give him a small, involuntary laugh. A hand-painted sign says **NIA 0:38**. Walking is equally valid. The timer is optional and never gates progress.

At the finish Eli turns toward an empty crate where Nia used to sit. Hold the look for one beat and release the camera. If he rode and beat her time he starts, “You owe me—” and stops. Otherwise he sets the crate upright. Either way the ferry bell rings twice. The same two notes are on Nia’s last message. Play the radio handoff memory here.

### 3 · The last lift · 8–10 minutes

At Bell Landing, match the spanner to Juma’s name on the rail. Straighten the wire lift. Return to Eli at twelve as the teacher and three children step out. Let the player search the empty cage. Record Juma’s death in the notebook. The cause of the outage stays hidden until Chapter 2. Release control of the camera before the player walks away.

### 4 · The fish on the map · 10–15 minutes

The ash horn sounds. Cross the school court to the newly exposed booth. The player can see a school hoop disappear under a passing wake. The booth is safe to explore.

At the booth, pull down a damaged sunblind. Four brief sounds return from the evacuation six weeks ago. The ticket punch clicks twice. Nia says, “There are three of us.” The door hisses. Asha hits the glass. Show the remembered window reflected over today’s empty stop. Keep the scene captioned and skippable.

> **Eli, recording today’s check-in** · “Day forty-two. Dad’s spanner finally fits something. I’m trying the depot, Nia. Same time tonight.”

The player opens the family’s tool locker with the spanner. Inside is Asha’s folded maintenance map. Nia marked **Depot 7** and wrote **Check the dispatch log** when she passed through the booth on her last shift. The ferry crew could not open the flooded locker. Eli has Dad’s spanner. One corner is missing. Through the booth window, the player can align the printed mast with the real red mast and find the orange bus. Offer automatic alignment and a text route.

A child across the channel calls for Eli to do the ramp again. He holds up one finger. The player chooses when to walk through the depot door. With the map and board already saved, fade the street sound under two radio clicks, then show **THE LAST TOMORROW · Chapter 1 · The Signal**.

### Mandatory information and optional depth

Before the title, players should know Eli’s age, what happened to his father, why his mother and sister are missing, why he sleeps here and what part he needs. The notebook records the facts after each required beat. Optional objects add texture, such as the ferry race dispute and Rehema’s badly patched football. Never hide a route clue behind an optional collectible.

## Story and ending

### Cast and motives

| Character | What they want | How the player learns it |
|---|---|---|
| Eli, 14 | Repair the tabletop fan, get proof that his family survived and decide who can help him. | He records a message every evening. His idea of home slowly expands beyond the room with the aerial. |
| Professor Micheal | Use his last working ring to expose the decision that condemned the city. He fears Eli will walk away if he admits his role. | He handles a cancellation order calmly, then folds a second receipt to hide his signature. |
| Project Eden’s sponsors | Keep control of a shrinking network of powered shelters. Their public argument is that opening every intake would overwhelm it. | Follow identical inventory numbers from public emergency stores to private reserves. A maintenance log gives the player evidence to challenge the capacity claim. |

**Naming.** Use Professor Micheal in design, captions and future dialogue, following the original pitch. The older prototype spells it Michael.

### Campaign arc — spoilers

| Chapter | Place and player action | Reveal or consequence |
|---|---|---|
| 1 · The Signal | In 2230, recover a power cell, open a sealed checkpoint and start the ring. | Eli hears Nia with Asha. Micheal’s signature appears twice. The console locks onto 2026 and Eli hears his own warning. |
| 2 · Before the Water | Bring the recording to Rehema and check the repaired filter. Decide to follow the archive key back to its source. In 2026, find the workshop while the city still works. | Eli finds the public emergency override. A recovered audit reveals Micheal knowingly approved private transfers. Eli confronts him over the radio. Eli leaves the override instructions where future engineers can find them. |
| 3 · The List | Follow the ring’s next recorded test to 2091. Compare shelter allocations with pump capacity and divert one bus to an excluded district. | Eden began selecting survivors in 2091. Micheal releases his own audit trail to the shelters, knowing it implicates him. The sponsors diverted backup power to private reserves. The bus Eli warned himself about takes passengers to a screening centre. |
| 4 · The Last Tomorrow | Return to the changed city in 2230. Use the preserved override to reconnect the districts. Send the warning to Nia’s handheld before routing the ring’s remaining power to the pumps. | Rooftop scrubbers restart across the district. Asha and Nia use their service logs to call the excluded shelters. Nia asks Eli whether he finally beat 38 seconds. The city has time to rebuild, and the ring goes dark. |

**Why cut the funding?** In this version, Micheal helped Eden authenticate its private power transfers. He withdrew permission when he discovered the exclusions. The sponsors copied his authorisation, cancelled public research and kept the ring powered for their own evacuation. They knowingly abandoned people. The story asks whether that amounts to planning their deaths.

**Ending test.** A working pump alone cannot undo global warming. Show what the interventions made possible through the changed transit map, new evacuation corridors and an open network of shelters. Leave the longer recovery visible in the distance.

### Why Eli chooses to cross · Chapter 2 opening

Give Eli the night he asked for at Rehema’s. In the morning he brings Micheal the wire model from the memorial. The lab has the old lift event record. Play it beside a drawing of the brake. The player turns a dial to advance the cage. Four figures reach the bridge. A second line shows the automatic brake’s reserve power being sent to Eden’s empty private terminal. The automatic lift control had lost power. Its manual release was the only way to move the cage.

> **Eli** · “Can you take me to that night?”  
> **Micheal** · “There’s no anchor there.”  
> **Eli** · “Then what good is it?”  
> *Micheal turns the drawing over. On the back is the original workshop stamp, dated 2026.*  
> **Micheal** · “That’s where they decided who could turn the power back on.”  
> **Eli** · “He could’ve come up with them.”

Let the player trace the reserve line back to the 2026 workshop on Asha’s map. Micheal offers to send the evidence alone. Eli puts the spanner in his pack.

> **Eli** · “I want to put a second wheel inside the lift.”

This gives the first trip a concrete job. Recover the original public override design and leave a mechanical fallback for the ferry crews. In the last chapter a lift rises through the dark with **everyone** aboard, including the operator. Eli watches until the last person steps off.

**Continuity rule.** Preserve Juma’s death in the history Eli remembers. The workshop plans for the second wheel are recovered by Asha’s crew during the 2230 emergency, after his death. The crew can retrofit surviving lifts now. Show the recovery date on their work order. No promise that the trip can resurrect him.

### Time-travel rules

- The ring can reach only a dated power pulse of its own underlying network. The 2026 workshop and 2091 allocation centre are the first two anchors. Establish both dates on the lab ledger.
- Eli and small items inside the ring retain their history. The rest of the world changes on arrival at the next anchor. Show one familiar landmark before and after each intervention.
- A voice can travel back along a recorded radio frequency for a few seconds. Eli must hear the warning before he learns how to send it. The message survives the final shutdown.
- Passage consumes a stored charge. A successful crossing commits the chapter’s authored change. A failed puzzle or player death never spends a charge. No free rewind.

The municipal test pulse established a reference clock that the later ring uses for addressing. Keep the 2026 workshop schematic and the 2091 log consistent. Chapter 2 production must specify the charge source for each return and the exact evidence manifest before any playable crossing is built.

## Chapter 1

### Level flow

```mermaid
flowchart TD
    A[Orange bus · Save 1] --> B[Mirror shot]
    B --> C[Upper landing]
    B --> D[Pump landing]
    C <-->|Ladder| D
    C --> E[Locker]
    D --> F[Cabinet]
    E --> G[Mast · Save 2]
    F --> G
    G --> H[Relay and lift]
    H --> I[P-3 · Save 3]
    I --> J[Recording and receipt]
    J --> K[Repeater and cutoff]
    K --> L[Loan and three stations]
    L --> M[Warning and call home]
```

The ladder joins safe landings before either cache. The first kit supplies both required parts. A player who returns via the other cache can refill there once.

### The route to Micheal

| Chapter time | What happens | What the player can do |
|---|---|---|
| 0–4 min · The empty bus | Eli retrieves a brush for home and copper for the relay. Removing the fan grille exposes a dispatch strip with the missing service route. Plug Nia’s handheld into the bus aerial. An unfamiliar voice breaks through. | Lay the strip across the map. The line from Depot 7 goes through the red mast to **P-3 · Pump Research**, beneath the checkpoint. Tune the radio or salvage first. The handset returns to his belt automatically. |
| 4–7 min · First shot | Eli follows a painted fish into the yard. His wheel catches a loose grate. A drone turns, targets him and fires. | Get behind the bus, throw a stone at a distant metal sign and slip through while the drone investigates. Walking players trigger the grate with a boot. |
| 7–13 min · Two ways across | The map shows a high service walk and a lower pump channel. One has a moving beam and the other a tide stain. | Choose a route, switch by ladder if needed, collect one kit. Mark the chosen path in pencil. |
| 13–17 min · The silent checkpoint | A second drone guards the relay. It carries the same triangle as the evacuation tickets. | Distract it or time a crossing. Use the loom and fuse to open the gate. The terminal says “Research grant suspended.” |
| 17–22 min · The second signature | The lift descends to P-3. Someone has drawn a fresh fish on the inside of the airlock. | Keep the door open, question Micheal, check a dispatch record and decide when to lend him the cell. |
| 22–26 min · The first spark | A pulse passes through three conduits. The radio comes alive again. | Match the generator, observation and core signals. See 2026 and hear Eli’s own voice. Call home before the cut. |

### The first voice

> **Micheal** · “P-3 to the pump crew. If you can hear this, I’m on backup power. Anyone still out there?”  
> **Eli** · “Did a girl come through there? Yellow jacket. Her name’s Nia.”  
> **Micheal** · “Who gave you this frequency?”  
> **Eli** · “Mum set it up. My sister gave me the radio.”  
> *A long pause. Paper sliding across a desk.*  
> **Micheal** · “Then you know where the blue line ends.”

The radio cuts out. Eli wants the passenger records. The player has the brush by the time they leave the bus. The family repair takes priority. Call Rehema’s ferry, fit the recovered brush at home, then test for three steady beats. Return to the depot with the strip still in the notebook. Give them time to mark P-3 and send Rehema a short route update. The next objective reads **Find out where Mum’s bus went**. The time machine is still a secret.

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

The console displays the first anchor, 2026. A second signal cuts across it, undated. Nia’s handheld on the bench speaks in Eli’s own voice. **“Don’t get on the bus.”** Eli pulls the cutoff. Silence. On the newly restored rooftop channel he taps twice. Rehema answers twice.

> **Eli** · “Could you leave that bed made up tonight?”

Cut there. The discovery has changed where he is willing to sleep. He still has his board, his mother’s map and a copy of the dispatch record.

## Rules

### What changes from the prototype

The [current game](../src/main.js) requires a beacon, 12 scrap, three cells, four data fragments and a keycard. Its professor explains Eden’s selection program in the lab. Saves last for the session. The [browser regression test](../tests/gameplay.py) uses scripted positioning.

For the next design test, replace the compulsory scavenger checklist with **one loom, one fuse and one cell**. Replace the early explanation of Eden with the disputed signature. Keep the three-station puzzle, the unknown temporal signature and the 2026 destination. Keep regression coverage for the old build separate.

### Critical path contracts

| Phase | Required | Optional or recoverable |
|---|---|---|
| Home to booth | Diagnose the fan, take breakfast and board, seal suit, complete the crate and rail scenes, lower the blind, align the map. | Walking, assisted skating and manual skating lead to the same door. A skipped memory still records essential facts. |
| Bus to gate | Return home, install the brush and test the filter. Recover the loom and complete the map. Tune the bus radio. Take one kit. Repair the relay. | Throw stones or wait. Cross between routes before the caches. Keep the cell for the ring. |
| Lab | Check the recording and signatures, restore contact, test the cutoff, consent to one loan, match the three stations and call home. | Ask questions in any order. Leave and return. Retry the sequence without losing anything. |

Use the [mechanics and recovery rules](GAMEPLAY_MECHANICS.md) for the exact gates. A normal prologue has no hostile patrol, compulsory race or damaging ash. The first shot occurs after the bus. The first chapter ends before anyone crosses.

## Presentation

### Art and environment

Kisiwa Bay has three playable elevations. Follow the coastal realism of the [character studies](CHARACTERS.md), the [repair room](home/HOME.md) and the later Blender camera studies. Preserve worn plaster, patterned cloth, timber, practical repairs and clear silhouettes. The harbour backdrop is a composition reference. Moving cameras need parallax and collision checks before the final environment is accepted.

| Space | Visual language | What the player must spot |
|---|---|---|
| Roof and upper walkway | Sun-bleached concrete, amber fabric, patched solar panels, wind pulling at tied cloth | Red mast above a broken viaduct, painted stair stripe |
| Street and pump house | Cold green-grey water, salt stains at a consistent height, half-submerged transit shelters | Orange bus, dry ledges, bubbles and warning stencils |
| Lab | Repaired copper coils, mismatched fasteners, dark teal walls, a warm desk lamp | Two dated papers, conduit shapes, the gap in the ring |

**Eli.** Slim fourteen-year-old scavenger, short tight curls, faded teal jacket, mustard sleeve band, canvas pack with one thin battery light. The respirator comes down only in clean air. Match gloves, sleeve wear and radio scale in both cameras. Animate his weight shifting before he pulls the loom free.

**Micheal.** Greying beard, repaired lab coat and one scorched cuff. He looks at the papers before answering Eli. Use a pause and a folded receipt to convey unease.

**Camera and staging.** First person is the starting view. In third person the bench must show both the spanner and fan, switching shoulders if necessary. Frame the bread from the balcony opening. Keep the board beside the shutter until pickup and preserve the single yellow wheel. For the room use the tabletop fan, matching the Blender workbench. Studio poses guide proportions. Test the actual player controller in grey geometry.

### Controls, HUD and sound

Use the [input table](GAMEPLAY_MECHANICS.md#inputs) for keyboard, mouse and touch. Show one contextual prompt, objective changes, a filter warning when at risk and a directional threat indicator. Put family, equipment and route details in the notebook. Keep the screen clear after the clasp and the unanswered taps. Caption sounds, distinguish recordings from replies and pair each colour cue with shape or text. Provide separate speech, effects and ambience levels.

### Browser and comparison builds

- [Ashen · The Deluge](https://the-last-tomorrow-ashen.vercel.app/) explores reflective floodwater and low haze. [Blender · The Wasteland](https://the-last-tomorrow-blender.vercel.app/) explores dusty backlight and torn awnings.
- Both play in Three.js with Rapier physics. These builds compare art direction and asset workflows. They do not isolate native renderer performance. See the [Ashen pipeline](ASHEN_PIPELINE.md).
- For a fair asset test, match camera, geometry budget, input path, lighting and resolution. Record authoring time, download bytes, load time, median and slowest 5% frame times. Compare the same 60-second walk on the same device.
- The target is 30 fps at 1280 × 720 on a named test device still to be chosen. Reduce reflection resolution, fog samples and post-processing first. Check that hazards and route markers remain legible on the lowest setting.

## Build plan

The first production task is a playable untextured route. Earlier renders and prototypes establish references. Test distances, decisions and recovery before commissioning further final assets.

| Block | Deliverable | Exit test |
|---|---|---|
| 0 · Design baseline | This GDD, mechanics, eight prologue spaces, character sheets and 24 storyboard shots. | Trace every required fact to an action and every gate to a recovery path. |
| 1 · Home to finish line | Fan, pulley dialogue, gift recording, suit check, ramp, empty crate and radio handoff. | Four of five new players can name Eli’s age, the gift giver and the repair goal. Test walking and skating in both cameras. |
| 1B · Map to radio | Memorial, memory, map, bus and dispatch strip. | Players explain why Eli lives alone and find P-3 on the map without an objective arrow. |
| 2 · Fork and relay | First shot, stones, alternative routes, ladder, kit and relay. | Finish upper, lower and both crossover paths. Retry after each pickup and repair. No lost or duplicated parts. |
| 3 · Complete greybox | Recording, professor, repeater, cutoff, station puzzle and ending. | Finish without teleporting. Recover from an incorrect input. Explain the discrepancy in the ledger. |
| 4 · Vertical slice | Orange bus through first drone escape. Include the radio interruption, salvage, first shot, sound lure, fallback and recovery. | Review a continuous run with final character motion, art, HUD and sound. Repeat on touch and desktop, both cameras, captions only. Measure frame time and loading. |
| 5 · Chapter production | Finish the remaining zones one at a time. | Capture a continuous run, review matched screenshots, check touch controls and captions, and approve a preview before release. |

### Playtest protocol

Begin with no instructions beyond the fan objective. After the title ask why Nia went alone, who helped Eli and what the two taps mean. After the memorial ask why Juma stayed at the wheel. After the first shot ask how they would move the drone. At the cutoff ask what Eli has agreed to and whether they believe Micheal. Record time to radio, first route, switches, detections, retries, puzzle attempts, total time and where help was requested. Ask what they think happened to the funding, what they believe the warning means and which landmark they remember. Treat all timings above as hypotheses. Record results separately from proposed targets.

## Decisions

| V1.0 decision | Consequence |
|---|---|
| Kisiwa Bay, fictional East African port | Keep the world geography and cultural details coherent. Arrange local review before dialogue recording. |
| Asha and Nia were together yesterday | The recording proves recent survival. It cannot reveal their current location. |
| Eden protects private reserves | The player uncovers deliberate exclusion through evidence. The opening leaves motive unresolved. |
| Limited cooperation | The ending needs a voluntary cell loan, Eli’s own warning and Rehema’s reply. |
| Desktop and touch, session-only greybox | Confirm reference hardware, persistent saves and mobile performance before a wider release. |

**Change control.** Record changed behaviour in the mechanics document, adjust affected spaces and tests, and update this baseline if the player promise changes. Report actual playtest results separately. Chapters 2–4 establish narrative continuity only. They are outside the first production scope.
