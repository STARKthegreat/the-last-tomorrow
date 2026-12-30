# THE LAST TOMORROW · Gameplay Mechanics Bible

**V1.0 · 29 December 2026 · Browser greybox**

[Game design](GAME_DESIGN.md) · [Prologue level design](PROLOGUE_LEVEL_DESIGN.md) · [Shot references](PROLOGUE.md)

This document defines the playable rules for *One More Run* and *The Signal*. Use the same rules in both visual builds. Speeds, distances, timings and thresholds are initial tuning values. Log revisions with the device, route, camera and observed problem.

## Inputs

| Intent | Keyboard and mouse | Touch |
|---|---|---|
| Move relative to view | WASD or arrows | Left stick |
| Look | Mouse or IJKL | Drag right side |
| Sprint, jump, toggle crouch | Shift, Space, X | Sprint toggle, jump, crouch |
| Use, inspect, push a radio key | E | One labelled context button |
| Switch first / third person | C | Camera |
| Mount or stow board | B | Board |
| Push, steer, brake | Forward, left/right, S or Down | Stick and brake |
| Aim and throw | Hold right mouse or F, release to throw | Aim then Throw |
| Cancel aim | X or Escape | Cancel |
| Map and family notebook | M | Folded map |
| Navigate panels | Arrows, Enter, Escape | Tap choice, Back |
| Pause or resume | Escape outside panels | Pause or Resume |

Support remapping, sensitivity, optional vertical look inversion, toggle sprint and tap-to-aim. In tap mode the second aim press throws. Never invert movement. Keep touch targets at least 44 CSS pixels across and clear of device edges. Captions identify speaker, recording status and directional sounds. Provide scalable text, reduced flash, reduced camera motion and separate speech, effects and ambience levels.

**Input priority.** Pause takes priority over a panel, then a memory, aim, riding and on-foot movement. Escape closes the innermost mode first. Opening a panel cancels aim without spending a stone. X cancels aim without crouching. Consume the closing input before restoring world controls. On focus or pointer-lock loss, cancel held inputs, pause and require explicit resume. Drag-look remains available without pointer lock. A paused frame advances no simulation clock, speech, patrol or race.

## M01 · Movement and view

Start in first person. Project camera forward onto the ground and normalise diagonal input. Up always approaches the object straight ahead, including immediately after switching view. Walk at 3.2 m/s, sprint at 5.2 and crouch at 1.6. Sprint requires standing clearance. Use a 0.3 m step and a 0.65 m jump. The critical path requires neither jumping nor sprinting.

Run movement and hazard checks at fixed 60 Hz with interpolated rendering. Discard elapsed background time. Begin with a 0.32 m capsule radius and 1.60 m standing height. Check against Eli’s rig before locking door sizes. Start the chase camera 2.4 m behind and 0.35 m to the side. Sweep toward the target to prevent wall clipping, retract at doorways and smoothly extend in clear space. Preserve yaw, pitch, velocity and focus on C. Restore the selected view after close-ups. Offer shoulder swap in camera settings.

## M02 · Focus and interaction

Choose the visible, usable target nearest the centre of view within 2 m of Eli’s hands. Test obstruction from both camera and actor. Show one verb with its object. Pin focus until the action finishes or is cancelled. If a prerequisite is missing, point to the physical clue, such as the board by the shutter. Never grant an item from behind glass.

One press starts each discrete action. At hand contact, apply the complete change once, then update the notebook and objective. Interrupting before contact restores the previous state. Interrupting after contact restores the result. Repeated use inspects completed work. Long physical actions have a single-press alternative. Mandatory items have fixed places, no capacity limit and no discard action.

## M03 · Memory, radio and notebook

- First use of the clasp, wheel, crate, wire lift or blind starts its linked memory. Suspend movement, hazards and timers. Offer Skip with a separate confirmation. Finish and Skip record the same facts and return to the same present-day action. Skipping the clasp still leaves the shirt to free.
- On first return write the family page and allow replay. Replay is read-only. Restore position, camera and objective exactly. Open readings, full-screen conversations and map alignment suspend hazards. A floating prompt offers no protection.
- Two presses mean “I hear you.” Count distinct presses without a rhythm test. Offer **Send two taps** as a single action. In the handoff memory Nia replies. At the crate today nobody answers. The player lowers the radio. Distinguish saved calls, outgoing check-ins and live replies in text and sound.
- Before the map is found, M opens family and equipment. After the locker, include the partial map and accessible route text. Align the mast within 5 degrees or choose **Align for me** or **Read directions**. All three reveal the orange bus. Add P-3 only when the bus strip is fitted. A bearing points to the last known landmark and never tracks a patrol.

## M04 · Board

Carry → mount on a marked dry lane at least 2.5 m wide → push → coast → brake or stow. A forward press adds 2.5 m/s up to 7.5 m/s. The opening slope sustains the first push through the bend. Brake at 6 m/s² to rest. Down cannot reverse the board. Assisted steering follows the stripe while preserving brake and dismount. Show stairs, deep water and narrow thresholds at least 6 m ahead. Auto-brake and stow at their edge. Walk every route with the board attached.

The optional clock starts at the stripe on a mounted crossing and stops at the finish. Compare unrounded time strictly below 38 seconds. Dismount or recovery ends the attempt with the ordinary crate scene. A declined timer never displays a loss. The finish always unlocks the same story. On metal in Chapter 1, preview the 12 m sound radius before entering. The yellow wheel clicks once per rotation.

## M05 · Air and recovery

Start sealed at 100. Only marked contamination subtracts 4 units per simulation second, once even in overlapping volumes. Exiting stops loss. A clean-air station restores 10/s up to 100. Keep every required exposed walk at or below 10 seconds, including corners. At 40 and 15 on downward crossings, change the segmented gauge, caption breathing and point to clean air. Reset warning eligibility after recharge above the threshold. The prologue ash alert teaches shelter with zero loss.

At zero filter, a flooded fall or **Return to safety**, cancel transient actions, reset patrols and restore the safe position and 100 filter. Do not rewind earned story or repairs. Place the player outside sightlines with a visible next landmark. Count failures by hazard and route separately from voluntary returns.

## M06 · Patrols and sound

At the bus grate, a boot or wheel starts one authored warning. Sweep empty ground, then show a tightening reticle and caption for two seconds. Fire once into the mirror even if Eli ducks. Apply zero damage. Mark the shot complete on impact. A falling shard rings the sign and turns the lens. Resume ordinary rules after the demonstration. Recovery before impact re-arms the scene. Recovery after impact restores the broken mirror.

| State | Entry and behaviour | Exit |
|---|---|---|
| Patrol | Sweep an eight-second loop. Start with a 14 m range and 60° full cone. Draw the moving boundary. | Visible Eli starts lock. Eligible sound starts investigation. |
| Investigate | Turn and visit the last audible impact. Start the distraction window at the sound. | Sight overrides sound. On expiry caption the return and resume patrol. |
| Lock | Require two continuous seconds of sight to exposed head or torso. Use the actor, never the camera. | Solid cover resets the clock immediately. At two seconds fire and clear lock. |
| Protected | A real hit costs 35 filter. Flash the seal and indicate cover. | For three seconds suppress new locks and hits. Then reassess sight. |
| Disabled | Repaired gate shuts down the checkpoint drone. | Permanent for this run. |

Crouching behind solid cover can hide both sight points. Open ground remains exposed. Sound alone cannot start lock. Separate the upper route’s two full-height shelters so a walking player can cross during a clear sweep. The lower channel offers a marked air crossing. A ladder links their safe landings before the caches.

## M07 · Stones

Carry up to three. Refill to three at rubble on the safe side of each encounter. Aim previews a collision-tested arc, first impact, material and audible radius up to 12 m away. Release spends one only on launch. Out-of-range or blocked launches show a shortened arc or refuse the throw. A miss spends one. No projectile damages a drone. Allow passage without a throw.

| Sound | Hearing radius | Investigation |
|---|---|---|
| Metal impact | 15 m | 5 s |
| Concrete impact | 8 m | 3 s |
| Water impact | 5 m | 2 s |
| Riding on metal | 12 m | 3 s on entry, re-arm on exit |

Use distance from impact to drone. A new valid sound can redirect an investigation. Ignore sounds during lock. At the relay place the familiar sign away from the useful route and a drainpipe beyond cover. Let the player apply the rule in a new place.

## M08 · Inventory and gates

| Event | Requires | Commit once |
|---|---|---|
| Leave home | Fan diagnosed, breakfast taken, board carried, collar freed | Seal suit. Retain spanner and Nia’s handset. |
| Depot crossing | Crate exchange, rail, blind, locker and aligned map | Save 0 before voluntary crossing. Hold title for Continue. |
| Bus search | Open grille, inspect missing seat, connect radio in any order | Grille gives brush and strip. Seat gives loom. Fit strip to map. Tune and return handset to belt. Save 1 after all actions. |
| First cache | Either locker or cabinet | Grant fuse and cell together. Set kitTaken. Other cache offers one refill to 100. Leave refill available if full. |
| Relay approach | Complete kit and bus actions | Save 2 at safe cover. Preserve route switches. |
| Repair | Radio, loom, fuse, cell and gate still shut | Spend loom and fuse together. Reserve cell. Open gate, disable guard and reveal suspension notice. |
| Enter lab | Gate open | Save 3. Keep the repaired filter state, cell and family objects. |

A closed gate names the missing step. Both caches consult kitTaken even after repairs. A second repair returns the open state. Only installation at home consumes the brush. Keep the dispatch strip. The repair completes once the player switches the motor on and hears three steady beats. The playtest ends here. In the full chapter resume unfinished bus actions without respawning the brush.

## M09 · Cooperation and the core

Read yesterday’s recording and compare both signatures in either order. Copy the evidence. Ask questions freely. Once both checks are complete, spend the lab emergency pack on the repeater and hear Rehema. Test the cutoff. Only then enable **Lend cell for one test**. Walking away or declining keeps the cell with Eli. Returning restores every check. No conversation can consent on his behalf.

Loan moves the unique cell into the test socket. Replay each clue freely. Activate stations in ascending pulse count without a time limit.

| Station | Clue | Result |
|---|---|---|
| Generator | One low pulse, one bar | Cable lights toward observation. |
| Observation | Two middle tones, two bars | Shutters reveal the ring. |
| Core | Three high tones, three bars | Lock stations and show 2026. |

An error clears sequence progress alone. After two mistakes offer slow replay with numbered captions. A voluntary cutoff before success clears pulses, returns the cell and requires fresh consent. Preserve evidence and repeater power. Success plays Eli’s warning once, cuts power and returns the cell. Prompt two taps home. Rehema’s reply and Eli’s request for the bed end the chapter. Allow read-only transmission replay. Nobody crosses.

## M10 · Session and verification

Display “Progress lasts until you close or reload this tab.” Confirm a new run. Store the latest safe spawn separately from the live inventory, completed beats, map, shot, cache, gate, lab checks, socket and ending flags. Advance spawn monotonically. Until Save 0 use the last safe landing in the [level plan](PROLOGUE_LEVEL_DESIGN.md). After crossing the title but before Save 1, Save 0 returns to the open booth exit with the title already seen. Re-enter directly. Retain any partial bus work. A lab recovery resets partial pulses and keeps an active loan in the socket.

| Test | Expected result |
|---|---|
| Switch C while walking, aiming and coasting. Lose focus mid-throw. | Same forward direction, no phantom throw or timer jump. |
| Skip every memory, replay each and read directions muted. | Every fact once, no live reply at crate, same Save 0. |
| Spend all stones and miss. Hide at 1.9 s. | Safe refill reachable, lock clears, no damage. |
| Walk 10 s in ash channel from full. Read for 20 s midway. | 60 remains. Six seconds at a station restores 100. |
| Collect either kit, recover before Save 2, then revisit both after repair. | Exactly one cell, open gate, no new kit or repeat refill. |
| Try early loan, decline, return, err twice, cut power and retry. | No forced loan. Help offered. Cell always in exactly one place. |
| Trigger recovery twice at each save. Restart explicitly. | Safe spawn each time. Only restart clears the run in the open session. |

Run on desktop and touch, in both cameras, once without sound. Record build, device, frame time, route, assistance, retries and observed failures separately from these targets.
