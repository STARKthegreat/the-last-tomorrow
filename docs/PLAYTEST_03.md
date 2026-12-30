# Playtest 03 · The silent checkpoint

[Preproduction checklist](PREPRODUCTION.md) · [Mechanics](GAMEPLAY_MECHANICS.md) · [Automated route](../tests/prologue.py)

Start at /prologue.html and complete [the filter repair](PLAYTEST_02.md). Check in with Rehema, then choose **Return to Depot 7**. The start of the yard is a scene cut. This build stops at the opened gate.

## First visit

Try the approach without a walkthrough. Note when you understood the radio message, the first shot and the yellow sweep. Which route did you choose? Did you notice the ladder before reaching the kit? What did you expect the power cell to do?

## Reviewer walkthrough

1. Use E by the yellow aerial and the empty seat. The radio completes the route on the dispatch strip. The seat supplies the loom. Look for Save 1.
2. Step toward the barrier. The opening shot breaks the mirror. Watch the scan disappear when the sign rings. Press F near a patrol or tap **Throw at metal** to repeat the diversion. Rubble offers a refill. A throw is optional.
3. Follow the upper walk on the left or enter the ash channel on the right. Move clear of a scan within two seconds. The ladder interaction near the centre divider changes sides before the caches.
4. Open one yellow kit. Step around it and continue toward the relay. Pause and use **Return to safety** at Save 2 to check the inventory.
5. Cross the last sweep, then use E at the relay. Check that the guard powers down and the cell remains after the funding notice.

## Browser evidence · 30 December 2026

| Opening | First route | Ladder | Kit | Result |
|---|---|---|---|---|
| Timed ride | Upper | No | Locker | Passed |
| Walk | Lower | No | Cabinet | Passed |
| Timed ride, late repair | Upper | To lower | Cabinet | Passed |
| Walk | Lower | To upper | Locker | Passed |

Each run started at home, checked the filter repair, verified full air after the mirror shot, used Save 2 recovery and reached the open gate with the cell retained. The ride runs threw a stone. The walking runs made no throws. These scripted inputs do not establish human comprehension, difficulty or frame rate.

[Radio](playtest-03/yard-bus.jpg) · [Warning](playtest-03/yard-shot.jpg) · [Route choice](playtest-03/walk-yard-fork.jpg) · [Ladder](playtest-03/yard-ladder.jpg) · [Relay](playtest-03/yard-relay.jpg) · [Open gate](playtest-03/yard-open.jpg)

## Reproduce

Build with npm ci and npm run build. Serve dist with Python on port 8098. Set CHROMIUM to a Chrome executable and install Playwright for Python. The script drives browser controls with fixed frame increments, suppressing intermediate WebGL draws. Only direct routes capture images.

~~~sh
python tests/prologue.py http://127.0.0.1:8098/prologue.html
python tests/prologue.py http://127.0.0.1:8098/prologue.html --walk
python tests/prologue.py http://127.0.0.1:8098/prologue.html --late --switch
python tests/prologue.py http://127.0.0.1:8098/prologue.html --walk --switch
~~~

## Known limits

The yard uses a scan footprint, automatic metal targeting and an instant ladder transfer. Cover does not yet perform ray-based occlusion. The map fits through a dialogue action. The approach can be crossed by moving quickly. Save points are in memory for this tab only. The P-3 interior is outside this build.
