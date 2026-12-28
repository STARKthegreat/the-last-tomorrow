# THE LAST TOMORROW — Chapter One

A browser survival adventure set in 2230. Play in first person or press **C** to follow Eli.

## V5 • Eli

Eli uses an original Three.js skinned mesh, with a bone hierarchy for the torso, head, arms, legs and boots. Movement speed drives his stride. The character turns toward salvage and bends to retrieve it. Press **X** to crouch or stand. Crouching lowers the camera and Rapier capsule, slows movement and reduces drone detection range. The follow camera shortens when there is a solid obstacle behind Eli.

The checkpoint now spans the street. Find the beacon, salvage, three cells, four data fragments and the card in the yard before restoring the relay. Suit failure keeps your supplies. Saves still last only for the current session.

## Browser regression and screenshots

Use Node 22.12+ and Python 3.10+ with Chromium. From the project root run

```sh
npm ci
npm run build
python -m pip install playwright
python -m playwright install chromium
python tests/gameplay.py
```

The test builds a temporary copy with a fixed-step clock and positions the player at points of interest. It exercises movement, switching cameras, crouching, jumping, salvage, gate collision on both sides of the unlock, puzzle reset and completion. It writes gameplay captures to `screenshots/`. Set `CHROMIUM` for a local browser executable or `SKIP_SHOTS=1` for a faster run. The test does not time a continuous human playthrough. Older build notes below describe earlier versions.

## Run locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. Production build: `npm run build`; preview: `npm run preview`.

## Controls

- **WASD / arrows:** move
- **Mouse:** look (click the game to capture pointer)
- **E:** interact / scavenge
- **Shift:** sprint
- **Space:** jump
- **Touch:** left virtual joystick, drag the right side to look, USE and RUN buttons

## Chapter 01 — The Signal

Explore the ruined research district in 2230. Find Professor Michael's distress signal, collect salvage, a power cell and research data, then reach the underground laboratory. Complete the opening chapter and discover the first Project Eden revelation.

## Technical note on Ashen Engine

The project is deliberately browser-runnable. The official [Ashen Engine](https://ashenengine.com/) describes Ashen Core as a free **Windows 3D filmmaking engine**, not a browser game runtime. Its official repository currently documents Windows x64, compatible graphics and Python 3.14 for its supported setup. Therefore this prototype uses Three.js for the interactive WebGL runtime and procedural placeholder geometry for the first playable pass; it does **not** claim to contain rendered Ashen assets.

The art pipeline is prepared for Ashen-produced reusable assets:
- Export approved props / environment pieces as glTF or GLB where the Ashen workflow supports it.
- Place exports in `public/assets/ashen/`.
- Replace procedural landmark geometry in `src/main.js` with `GLTFLoader` imports.
- Keep browser gameplay, physics, interactions and UI in this project.

See `docs/ASHEN_PIPELINE.md` before importing any Ashen output. Preserve the relevant Ashen notices and CC BY 4.0 attribution for any Ashen-supplied materials used, as applicable to the specific download.

## Current prototype limits

This is a vertical slice, not a finished commercial release. The environment is procedural geometry; character body/hand model, authored Ashen GLBs, voice acting, save slots, full physics/collision, accessibility settings and later chapters remain production tasks. No external account or backend is required.


## Chapter 1 expansion (current iteration)

- Added a third-person follow camera and a simple visible Eli character; press **C** or use the HUD camera button to switch views.
- Corrected the forward vector so **W / Up moves forward** and **S / Down moves backward**.
- Expanded the scavenging route with more scrap, power cells, research data and a security access card.
- Added a transit relay objective that requires the access card plus 12 scrap, 3 power cells and 4 data fragments before the checkpoint opens.
- Added two moving security drones that scan the route and damage suit integrity at close range; getting caught triggers a setback and scrap loss.
- Added a visible scan warning and a suit-integrity meter.
- Added three lab synchronisation nodes after meeting Professor Michael, making the ending a multi-step objective rather than a single interaction.

The project remains a prototype. JavaScript syntax validation passed, but dependency installation timed out in this environment, so a Vite production build and browser/WebGL playtest are still outstanding. The 3D avatar and environment are procedural placeholders; no Ashen-generated assets have been integrated.


## Chapter 1 – gameplay pass (v3)

This pass adds:
- Third-person follow-camera collision shortening so the camera is less likely to clip through nearby geometry.
- Procedural Eli run/walk animation (alternating legs and counter-swinging arms).
- Basic collision volumes for the wrecked bus, overturned truck and checkpoint wall/gate.
- Toxic puddle exposure that drains suit integrity when crossed.
- Drone scans respect solid geometry, allowing cover to break line of sight.
- Temporal-core node sequence puzzle: Generator → Observation → Core. Activating a node out of order resets the sequence.

The player, professor and props are still procedural placeholders. Collision is deliberately lightweight (axis-aligned volumes), and the drone scan uses scene raycasts; these are prototype systems that need tuning against real 3D assets and browser playtesting.


## v4 — Physics and traversal pass

- Added Rapier 3D (`@dimforge/rapier3d-compat`) as the browser physics runtime.
- Player movement now uses a kinematic capsule character controller with sliding, autostep and ground snapping.
- Replaced the broken full-width checkpoint wall with two pillars and a lintel, leaving a central passage.
- The checkpoint gate is a separate physics collider and is removed when the relay is restored.
- Drone failure now respawns at the latest major checkpoint (settlement before relay; research approach after relay).
- The temporal-core sequence reset restores all three node interactables after an incorrect activation.

Run `npm install` before `npm run dev`; Rapier is a new dependency and must be installed. Actual browser playtesting and screenshots are still required before calling this release fully verified.
