# Playtest 02 · Before nightfall

Open **/prologue.html**. The root still runs the earlier Chapter 1 prototype. This build supersedes the P01–P05 review. Session progress clears on reload.

## What to test

Use WASD or arrows, drag to look, E to interact, C to switch views and M for notes. The gold diamond points to the next action. On touch use the left stick, drag elsewhere to look and press the labelled action.

1. Inspect the air filter and ask Rehema at the hatch where to find a spare. Check that the main objective stays visible through the board and suit prompts.
2. Walk, ride or race down the white stripe. A time under 38 seconds changes Eli’s line at the crate. No ride or win is required.
3. Send two taps and lower the set. Walk around the crate to the brass rail. Use the spanner, then follow the painted line across the court.
4. Pull the blind and open the family locker. Move the map slider within five degrees of centre and confirm, or choose automatic alignment or text directions. Enter Depot 7.
5. Open the bus grille. Call Rehema and confirm the ferry trip. Fit the brush at the workbench, then switch the motor on. Listen for three beats and check for clean air. Use the final action to check in with Rehema.

## Time and consequences

The clock starts at 16:00. Six active seconds advance one game minute. Lowering the radio accounts for 45 minutes of the journey. The ferry takes 15. Dialogue and pause panels suspend simulation. At 18:00 the objective changes to reserve power. Late arrival changes the closing line and preserves the repair. Outside ash is a teaching cue. The air readout describes the current location and equipment state.

## Browser regression

After npm ci and npm run build, serve dist on port 8098. With Playwright for Python installed, set CHROMIUM to the browser executable and run the following from the repository root.

~~~sh
python tests/prologue.py
python tests/prologue.py http://localhost:8098/prologue.html --walk
python tests/prologue.py http://localhost:8098/prologue.html --late
~~~

Tests advance simulated frames and suppress drawing between captures. They verify progression, camera switching and mission state. They do not measure real-time performance or human pacing.

## Captures

[Memorial](playtest-02/rail.jpg) · [Court](playtest-02/court.jpg) · [Depot](playtest-02/gate.jpg) · [Repair](playtest-02/restored.jpg)

## Scope

This is a greybox with captioned storyboard memories. The skiff trip is a time cut. The dispatch strip stays in Eli’s notebook for the next build. The relay, drones and laboratory have yet to be integrated into this route.
