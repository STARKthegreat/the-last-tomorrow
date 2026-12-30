# Playtest 04 · The Signal

[Preproduction checklist](PREPRODUCTION.md) · [Game design](GAME_DESIGN.md#chapter-1) · [Mechanics](GAMEPLAY_MECHANICS.md) · [Browser test](../tests/prologue.py)

**Chapter 1 now runs from the failing filter through Eli’s call home.** Start at `/prologue.html` on the preview. The root URL runs the earlier prototype. Use WASD or arrows to move, drag or use IJKL to look, E to interact, C to change view and M for notes. In a choice panel use Tab to focus a specific answer and Enter to select it. Keep the tab open for the whole session.

## Getting to P-3

1. Complete the [repair trip](PLAYTEST_02.md) and check in with Rehema. Choose **Return to Depot 7**.
2. Complete the [radio and relay route](PLAYTEST_03.md) by either path. Dismiss the grant notice and use the lift at the relay.
3. Wait for the inner door. Talk to Micheal or walk past him to the records. The cell stays with Eli until you explicitly lend it.

![Eli and Micheal at the open laboratory entrance](playtest-04/lab-entry.jpg)

## First-player review

Stop reading here for an unaided run. Ask players afterwards what the recording proves, what’s wrong with the paperwork, why Eli agrees to the test and what he asks for at the end. Record where each player hesitated or needed a hint in the checklist. Do not reveal the station order before the first attempt.

## Laboratory walkthrough · Spoilers

**Records.** On the left, replay yesterday’s dispatch recording. On the right, compare the cancelled grant and the later transfer. Save each copy. The order is open.

![The dispatch record and Eli’s discovery](playtest-04/lab-recording.jpg)

**Power.** Use the rooftop repeater and hear Rehema’s confirmation. Test the cutoff across the aisle. Inspect the socket. Keeping the cell, asking more questions or going back into the entry hall does not lose either record. The professor has a separate emergency pack for the repeater.

**The test.** Choose **Lend cell for one test**. Follow the low, middle and high pulses or count the bars. Activate generator, observation and core. Two errors unlock a slow replay. A voluntary cutoff returns the cell and requires a fresh loan. Returning to safety in the lab clears partial pulses and retains any active loan.

![The containment ring after the observation shutters open](playtest-04/lab-ring.jpg)

**Closing call.** After the first anchor and the interruption, return to the repeater. Tap twice or use the single-action alternative. Replay the signal from the ending screen. Nobody steps through the ring.

![The first anchor seen from Eli’s perspective](playtest-04/walk-lab-anchor.jpg)

![The undated transmission](playtest-04/lab-warning.jpg)

![The closing call to Rehema](playtest-04/lab-ending.jpg)

## Browser verification

Run `npm ci`, then `npm run build`. Serve dist with `python -m http.server 8098 --directory dist`. In another terminal with Python Playwright installed and CHROMIUM set to a Chrome executable, run the following.

~~~sh
URL=http://127.0.0.1:8098/prologue.html
python tests/prologue.py "$URL"
python tests/prologue.py "$URL" --walk
python tests/prologue.py "$URL" --late --switch
python tests/prologue.py "$URL" --walk --switch
~~~

Each run starts at the workbench and uses the game controls. No test-only position changes or station unlocks are used. The script advances simulated frames and suppresses intermediate WebGL draws. Screenshots are from rendered browser frames. These tests cannot measure frame rate, real-time pacing, audio quality or player understanding.

| Approach | Yard path | Records | Additional checks | Result |
|---|---|---|---|---|
| Timed ride | Upper | Recording first | Two errors, slow replay, cutoff, second loan, individual taps | Passed |
| Walk | Lower | Ledger first | First-person lab, combined taps | Passed |
| Late repair | Upper to lower | Recording first | Lift recovery, pulse recovery, cutoff and second loan | Passed |
| Walk | Lower to upper | Ledger first | Lift recovery, pulse recovery and combined taps | Passed |

All paths check the early cutoff refusal, exit and return with the cell, final cell recovery, chapter-complete screen, transmission replay and return to the lab.

## Scope

The greybox uses simple geometry, a placeholder professor, captions and synthesized cues. Dialogue and recordings are presented in text. Ferry travel uses a scene cut. The next review covers unaided comprehension, the earlier stealth limitations and physical touch devices. Persistent saves, final acting, art and performance approval remain open.
